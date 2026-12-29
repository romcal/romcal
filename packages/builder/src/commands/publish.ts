import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import { toPackageName } from '@internal/generator';

import { ResolvedOptions } from '../types';
import { mapWithConcurrency } from '../utils/concurrency';
import { Logger } from '../utils/logger';

const REGISTRY = 'https://registry.npmjs.org';

const tag = 'dev';

/** Conservative: npm registry writes, not CPU work. */
const PUBLISH_CONCURRENCY = 8;

type Target = {
  /** Directory containing the package.json to publish. */
  dir: string;
  name: string;
  version: string;
};

type PublishResult = { ok: boolean; output: string };

type Outcome =
  | { kind: 'already'; name: string; version: string }
  | { kind: 'failed'; message: string; name: string; output?: string }
  | { kind: 'published'; isNew: boolean; name: string; version: string }
  | { kind: 'skipped-existing' }
  | { kind: 'skipped-new'; name: string };

/**
 * Versions already published on the registry, or `null` when the package doesn't exist yet.
 */
const publishedVersions = async (name: string): Promise<string[] | null> => {
  const response = await fetch(`${REGISTRY}/${name.replace('/', '%2f')}`, {
    headers: { accept: 'application/vnd.npm.install-v1+json' },
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Registry returned HTTP ${response.status} for ${name}`);
  const packument = (await response.json()) as { versions?: Record<string, unknown> };
  return Object.keys(packument.versions ?? {});
};

/**
 * Publish with OIDC (trusted publishing) when the workflow provides an ID token.
 * Token-based publishes rely on setup-node writing `.npmrc` from `NODE_AUTH_TOKEN`
 * via `registry-url`; the npm CLI does not read `NPM_TOKEN`.
 *
 * stdout/stderr are captured so parallel publishes cannot interleave, and
 * `--loglevel=error` drops npm's per-file tarball notices on success.
 */
const publish = (target: Target, dryRun: boolean): Promise<PublishResult> => {
  const args = ['publish', '--access', 'public', '--tag', tag, '--ignore-scripts', '--loglevel', 'error'];
  if (process.env.ACTIONS_ID_TOKEN_REQUEST_URL) args.push('--provenance');
  if (dryRun) args.push('--dry-run');

  return new Promise((resolve) => {
    const child = spawn('npm', args, { cwd: target.dir });
    let stdout = '';
    let stderr = '';
    let settled = false;
    const finish = (result: PublishResult): void => {
      if (settled) return;
      settled = true;
      resolve(result);
    };
    child.stdout?.on('data', (chunk: Buffer | string) => {
      stdout += String(chunk);
    });
    child.stderr?.on('data', (chunk: Buffer | string) => {
      stderr += String(chunk);
    });
    child.on('error', (err) => {
      finish({ ok: false, output: `${stdout}${stderr}${err.message}` });
    });
    child.on('close', (code) => {
      finish({ ok: (code ?? 1) === 0, output: `${stdout}${stderr}` });
    });
  });
};

const publishTarget = async (target: Target, onlyNew: boolean, dryRun: boolean): Promise<Outcome> => {
  let versions: string[] | null;
  try {
    versions = await publishedVersions(target.name);
  } catch (err) {
    return { kind: 'failed', message: (err as Error).message, name: target.name };
  }

  const isNew = versions === null;

  if (onlyNew && !isNew) return { kind: 'skipped-existing' };
  if (isNew && !onlyNew) return { kind: 'skipped-new', name: target.name };

  if (versions?.includes(target.version)) {
    return { kind: 'already', name: target.name, version: target.version };
  }

  const result = await publish(target, dryRun);
  if (result.ok) return { kind: 'published', isNew, name: target.name, version: target.version };
  return { kind: 'failed', message: 'failed to publish', name: target.name, output: result.output };
};

export interface PublishOptions {
  /** Publish only packages that don't exist on the registry yet (first publish of new calendar bundles). */
  readonly onlyNew: boolean;
}

export const runPublish = async (
  options: ResolvedOptions,
  { onlyNew }: PublishOptions,
  log: Logger
): Promise<void> => {
  const { calendars, dryRun, manifest, repoRoot, riteRoot } = options;
  const bundlesBasePath = path.join(riteRoot, manifest.outDir, 'bundles');
  const selectedPkgs = new Set(calendars.map((name) => toPackageName(name)));

  const bundleDirs = fs
    .readdirSync(bundlesBasePath, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => path.join(bundlesBasePath, dirent.name))
    .filter((dir) => selectedPkgs.has(path.basename(dir)));

  const targets: Target[] = [repoRoot, ...bundleDirs].map((dir) => {
    const { name, version } = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf-8'));
    return { dir, name, version };
  });

  // Calendar packages depend on this exact `romcal` version. Publish the library
  // first so a calendar cannot land on the registry before the version it requires.
  const [library, ...calendarTargets] = targets;
  const libraryOutcome = await publishTarget(library, onlyNew, dryRun);
  const calendarOutcomes =
    libraryOutcome.kind === 'failed'
      ? []
      : await mapWithConcurrency(calendarTargets, PUBLISH_CONCURRENCY, (target) => {
          return publishTarget(target, onlyNew, dryRun);
        });
  const outcomes = [libraryOutcome, ...calendarOutcomes];

  let failures = 0;
  let selected = 0;
  const skippedNew: string[] = [];

  log.group(`Publish ${targets.length} package(s)`, (groupLog) => {
    outcomes.forEach((outcome) => {
      if (outcome.kind === 'skipped-existing') return;
      if (outcome.kind === 'skipped-new') {
        skippedNew.push(outcome.name);
        groupLog.warn(`Package "${outcome.name}" is not on the registry yet; skip (run npm run publish:new)`);
        return;
      }
      if (outcome.kind === 'already') {
        groupLog.success(`Package "${outcome.name}" is already published: ${outcome.version} (${tag})`);
        return;
      }
      if (outcome.kind === 'published') {
        selected += 1;
        groupLog.success(
          `Package "${outcome.name}" published: ${outcome.version} (${tag})${outcome.isNew ? ' (new package)' : ''}`
        );
        return;
      }

      selected += 1;
      failures += 1;
      groupLog.error(`Package "${outcome.name}": ${outcome.message}`);
      if (outcome.output?.trim()) {
        outcome.output
          .trim()
          .split('\n')
          .forEach((line) => groupLog.detail(line));
      }
    });
  });

  if (skippedNew.length) {
    log.warn(`${skippedNew.length} new package(s) skipped (not yet on the registry):`);
    skippedNew.forEach((name) => log.detail(name));
    log.detail('First-publish them with npm run publish:new, then npm run trust:sync.');
  }

  if (onlyNew && selected === 0) log.detail('No packages found to publish.');

  if (failures > 0) {
    log.error(`${failures} package(s) failed to publish.`);
    process.exit(1);
  }
};
