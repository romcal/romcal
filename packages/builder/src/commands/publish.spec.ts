import { spawn } from 'node:child_process';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { runPublish } from './publish';

jest.mock('node:child_process', () => ({
  spawn: jest.fn(),
}));

const spawnMock = jest.mocked(spawn);

const VERSION = '3.0.0-dev.157';
const PREVIOUS = '3.0.0-dev.156';

type PublishFixture = {
  calendars: string[];
  dryRun: boolean;
  manifest: { outDir: string };
  repoRoot: string;
  riteRoot: string;
};

const writePackage = (dir: string, name: string, version = VERSION): void => {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name, version }));
};

const fakeChild = (code: number, delayMs: number, onClose?: () => void) => {
  const child = Object.assign(new EventEmitter(), {
    stderr: new EventEmitter(),
    stdout: new EventEmitter(),
  });
  setTimeout(() => {
    onClose?.();
    child.emit('close', code);
  }, delayMs);
  return child;
};

const createLog = (): {
  detail: jest.Mock;
  error: jest.Mock;
  group: jest.Mock;
  success: jest.Mock;
  warn: jest.Mock;
} => {
  const log = {
    blank: jest.fn(),
    child: jest.fn(),
    debug: jest.fn(),
    detail: jest.fn(),
    error: jest.fn(),
    group: jest.fn(),
    info: jest.fn(),
    step: jest.fn(),
    success: jest.fn(),
    warn: jest.fn(),
  };
  log.group.mockImplementation((_label: string, fn: (inner: typeof log) => unknown) => fn(log));
  return log;
};

describe('runPublish', () => {
  let dir: string;
  let repoRoot: string;
  let italyDir: string;
  let options: PublishFixture;
  let registry: Map<string, string[] | null>;
  let exit: jest.SpyInstance;
  const originalFetch = global.fetch;
  const originalTokenUrl = process.env.ACTIONS_ID_TOKEN_REQUEST_URL;

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'romcal-publish-'));
    repoRoot = dir;
    const riteRoot = path.join(dir, 'rite');
    const franceDir = path.join(riteRoot, 'dist', 'bundles', 'france');
    italyDir = path.join(riteRoot, 'dist', 'bundles', 'italy');
    writePackage(repoRoot, 'romcal');
    writePackage(franceDir, '@romcal/calendar.france');
    writePackage(italyDir, '@romcal/calendar.italy');
    writePackage(path.join(riteRoot, 'dist', 'bundles', 'germany'), '@romcal/calendar.germany');

    options = {
      calendars: ['France', 'Italy'],
      dryRun: false,
      manifest: { outDir: 'dist' },
      repoRoot,
      riteRoot,
    };

    registry = new Map([
      ['romcal', [PREVIOUS]],
      ['@romcal/calendar.france', [PREVIOUS]],
      ['@romcal/calendar.italy', [PREVIOUS]],
    ]);

    global.fetch = jest.fn(async (input: string | URL | Request) => {
      const url = String(input);
      const name = decodeURIComponent(url.slice(url.lastIndexOf('/') + 1).replace('%2f', '/'));
      const versions = registry.get(name);
      if (versions == null) {
        return { json: async () => ({}), ok: false, status: 404 };
      }
      return {
        json: async () => ({ versions: Object.fromEntries(versions.map((version) => [version, {}])) }),
        ok: true,
        status: 200,
      };
    }) as unknown as typeof fetch;

    spawnMock.mockReset();
    exit = jest.spyOn(process, 'exit').mockImplementation((() => undefined) as never);
    delete process.env.ACTIONS_ID_TOKEN_REQUEST_URL;
  });

  afterEach(() => {
    fs.rmSync(dir, { force: true, recursive: true });
    global.fetch = originalFetch;
    exit.mockRestore();
    if (originalTokenUrl === undefined) delete process.env.ACTIONS_ID_TOKEN_REQUEST_URL;
    else process.env.ACTIONS_ID_TOKEN_REQUEST_URL = originalTokenUrl;
  });

  it('publishes romcal before any calendar package', async () => {
    const events: string[] = [];
    let romcalClosed = false;

    spawnMock.mockImplementation((_command, _args, spawnOptions) => {
      const cwd = String(spawnOptions?.cwd);
      const label = cwd === repoRoot ? 'romcal' : path.basename(cwd);
      events.push(`spawn:${label}`);
      if (label !== 'romcal' && !romcalClosed) events.push('calendar-before-romcal');
      return fakeChild(0, label === 'romcal' ? 40 : 5, () => {
        if (label === 'romcal') romcalClosed = true;
        events.push(`close:${label}`);
      }) as never;
    });

    await runPublish(options as never, { onlyNew: false }, createLog() as never);

    expect(events[0]).toBe('spawn:romcal');
    expect(events).toContain('close:romcal');
    expect(events.indexOf('spawn:france')).toBeGreaterThan(events.indexOf('close:romcal'));
    expect(events.indexOf('spawn:italy')).toBeGreaterThan(events.indexOf('close:romcal'));
    expect(events).not.toContain('calendar-before-romcal');
    expect(spawnMock).toHaveBeenCalledTimes(3);
    expect(exit).not.toHaveBeenCalled();
  });

  it('skips calendar packages when publishing romcal fails', async () => {
    spawnMock.mockImplementation((_command, _args, spawnOptions) => {
      const cwd = String(spawnOptions?.cwd);
      return fakeChild(cwd === repoRoot ? 1 : 0, 0) as never;
    });

    await runPublish(options as never, { onlyNew: false }, createLog() as never);

    expect(spawnMock).toHaveBeenCalledTimes(1);
    expect(spawnMock.mock.calls[0][2]).toEqual(expect.objectContaining({ cwd: repoRoot }));
    expect(exit).toHaveBeenCalledWith(1);
  });

  it('skips versions that are already on the registry when rerunning a partial publish', async () => {
    registry.set('romcal', [PREVIOUS, VERSION]);
    registry.set('@romcal/calendar.france', [PREVIOUS, VERSION]);
    registry.set('@romcal/calendar.italy', [PREVIOUS]);

    spawnMock.mockImplementation(() => fakeChild(0, 0) as never);

    await runPublish(options as never, { onlyNew: false }, createLog() as never);

    expect(spawnMock).toHaveBeenCalledTimes(1);
    expect(spawnMock.mock.calls[0][2]).toEqual(expect.objectContaining({ cwd: italyDir }));
    expect(exit).not.toHaveBeenCalled();
  });
});
