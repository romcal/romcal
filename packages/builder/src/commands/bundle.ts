import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { inspect } from 'node:util';

import {
  BundleInputs,
  Id,
  LiturgicalDayDef,
  LiturgicalDayDefinitions,
  Locale,
  LocaleLiturgicalDayNames,
  MartyrologyCatalog,
  PROPER_OF_TIME_NAME,
  RomcalBundle,
  RomcalConfig,
  RomcalConfigInput,
  RomcalConfigOutput,
  registerBaseCalendar,
  registerRite,
  sanitizeLocaleId,
  toPackageName,
  toPascalCase,
} from '@internal/generator';
import cliProgress from 'cli-progress';
import { rimraf } from 'rimraf';
import { merge } from 'ts-deepmerge';

import { CalendarDefConstructor, ResolvedOptions } from '../types';
import { Logger } from '../utils/logger';
import { expandNameKeys } from '../utils/nested-names';

/**
 * Class helper, used to build the localized calendar bundles.
 */
export class RomcalBuilder {
  readonly #config: RomcalConfig;

  readonly #martyrologyCatalog: MartyrologyCatalog;

  #martyrologyIds: string[] = [];

  constructor(martyrology: MartyrologyCatalog, locale: Locale, particularCalendar?: CalendarDefConstructor) {
    const scope: RomcalConfigInput = { scope: 'liturgical' };
    this.#martyrologyCatalog = martyrology;
    this.#config = new RomcalConfig(scope, martyrology, locale, particularCalendar);
  }

  get martyrologyIds(): string[] {
    return this.#martyrologyIds;
  }

  get config(): RomcalConfigOutput {
    return this.#config.toObject();
  }

  calendarConstructorName(): string {
    const calendarDefs = this.#config.calendarsDef;
    return calendarDefs[calendarDefs.length - 1].constructor.name;
  }

  getCalendarName(): Id {
    const calendarDefs = this.#config.calendarsDef;
    return calendarDefs[calendarDefs.length - 1].calendarName;
  }

  getOutputFilename(): string {
    const calendarDefs = this.#config.calendarsDef;
    const currentCalendarName = toPackageName(calendarDefs[calendarDefs.length - 1].constructor.name);
    return `${currentCalendarName}.${this.#config.localeId}.ts`;
  }

  getAllInputs(): LiturgicalDayDefinitions {
    this.#config.calendarsDef.forEach((cal) => cal.buildAllDefinitions());
    return this.#config.liturgicalDayDef;
  }

  getAllDefinitions(): BundleInputs {
    return Object.values(this.#config.liturgicalDayDef).reduce((obj: BundleInputs, def: LiturgicalDayDef) => {
      if (def.fromCalendarId === PROPER_OF_TIME_NAME) return obj;

      const update: BundleInputs = { ...obj };
      update[def.id] = def.input;

      // Retrieve martyrology IDs
      const martyrologyIds: string[] = this.#martyrologyIds.concat(
        def.input.flatMap(
          (i) =>
            i.martyrology?.flatMap((m) => (typeof m === 'string' ? m : m.id)) ??
            (this.#martyrologyCatalog[def.id] ? [def.id] : [])
        )
      );

      // Remove duplicates and save the martyrology IDs
      this.#martyrologyIds = [...new Set(martyrologyIds)];

      return update;
    }, {});
  }
}

export const RomcalBundler = (options: ResolvedOptions, log: Logger): void => {
  const { dryRun, manifest, riteRoot } = options;
  const bundlesDir = resolve(riteRoot, manifest.tmpDir, 'bundles');

  // The rite's own calendars inherit from its base calendar, which the engine only
  // knows about once the rite registers it. Same for dates / rubrics / Proper of Time.
  registerBaseCalendar(manifest.baseCalendar);
  registerRite(manifest.rite);

  const { locales } = manifest;
  const allCalendars: CalendarDefConstructor[] = options.calendars.map((name) => manifest.calendars[name]);
  const allLocaleIds = [...options.locales];

  if (dryRun) {
    log.step(`would generate calendar bundle files into ${manifest.tmpDir}/bundles/`);
    log.detail(`would generate ${allCalendars.length} calendars in ${allLocaleIds.length} locales`);
    return;
  }

  // Partial runs must keep other calendars' intermediates — packaging later copies
  // their index.d.ts from here. Only wipe the calendars this invocation regenerates.
  for (const calendar of allCalendars) {
    rimraf.sync(resolve(bundlesDir, toPackageName(calendar.name)));
  }
  const isCI = process.env.CI === 'true';

  const gauge = new cliProgress.SingleBar(
    {
      format: '[{bar}] {percentage}% | ETA: {eta}s | {value}/{total} | {filename}',
      hideCursor: true,
      clearOnComplete: true,
    },
    cliProgress.Presets.shades_classic
  );
  // A filtered run builds a subset, but the English locale stays reachable: every
  // other locale is merged over it, and a missing name there is an error.

  log.step(`Generate calendar bundle files into ${manifest.tmpDir}/bundles/`);
  if (!isCI) gauge.start(allCalendars.length * allLocaleIds.length - 1, 0);
  let gaugeCount = 0;

  for (let i = 0; i < allCalendars.length; i += 1) {
    const calendar = allCalendars[i];
    const calVarObj: Record<string, string> = {};
    for (let j = 0; j < allLocaleIds.length; j += 1) {
      const locale = locales[allLocaleIds[j]];

      // Init config
      const isBase = calendar.name === manifest.baseCalendar.name;
      const builder = isBase
        ? new RomcalBuilder(manifest.martyrology, locale)
        : new RomcalBuilder(manifest.martyrology, locale, calendar);

      // Init calendars
      const outputFilenameArr = builder.getOutputFilename().split('.');
      const enclosingDir = outputFilenameArr.slice(0, -2).join('.');
      const filename = outputFilenameArr
        .slice(outputFilenameArr.length - 2)
        .join('.')
        .toLowerCase();
      const calendarConstructorName = builder.calendarConstructorName();
      const calendarName = builder.getCalendarName();

      // Provide CLI feedback
      if (!isCI) {
        gauge.update((gaugeCount += 1), { filename: `${enclosingDir}/${filename}` });
      } else if (j === 0) log.detail(`- ${calendarName}`);

      // Build and get definitions & martyrology items
      const inputs = builder.getAllInputs();
      const definitions = builder.getAllDefinitions();
      const { martyrologyIds } = builder;

      // Merge the current locale with the default English locale
      const mergedLocale = merge(locales.En, locale);

      // Extract required liturgical names, including keys reached only through `$t(names:…)`.
      const celebrationNameIds = Object.values<LiturgicalDayDef>(inputs)
        .filter((def) => def.i18nDef[0].startsWith('names:'))
        .map((def) => def.i18nDef[0].substr(6));
      const names = expandNameKeys(celebrationNameIds, merge(locales.En?.names ?? {}, locale.names ?? {}))
        .reduce((obj: LocaleLiturgicalDayNames, id: string) => {
          const update: LocaleLiturgicalDayNames = { ...obj };
          if (locales.En && !Object.prototype.hasOwnProperty.call(locales.En.names, id)) {
            throw new Error(
              `Locale ID 'names:${id}' is missing in the locale 'en'. Ensure the value is included in the rite's src/locales/en.ts.`
            );
          }
          if (locale.names && Object.prototype.hasOwnProperty.call(locale.names, id)) {
            update[id] = locale.names[id];
          } else if (locales.En.names && Object.prototype.hasOwnProperty.call(locales.En.names, id)) {
            update[id] = locales.En.names[id];
          } else {
            throw new Error(`Locale ID 'names:${id}' is missing in the calendar '${calendar.name}'.`);
          }
          return update;
        }, {});

      // Extract martyrology items
      const martyrology: MartyrologyCatalog = Object.fromEntries(
        Object.entries(manifest.martyrology)
          .filter(([id]) => martyrologyIds.includes(id))
          .map(([id, data]) => [
            id,
            ((): MartyrologyCatalog => {
              // Extract the 'name' property since it's deprecated in the item definition.
              const { name, ...martyrologyData } = data;
              return martyrologyData as MartyrologyCatalog;
            })(),
          ])
      );

      // Create a romcal bundle object
      const bundle = new RomcalBundle({
        calendarName,
        particularConfig: {
          epiphanyOnSunday: builder.config.epiphanyOnSunday,
          ascensionOnSunday: builder.config.ascensionOnSunday,
          corpusChristiOnSunday: builder.config.corpusChristiOnSunday,
          ...(builder.config.temporalOverrides ? { temporalOverrides: builder.config.temporalOverrides } : {}),
        },
        inputs: definitions,
        martyrology,
        i18n: {
          id: sanitizeLocaleId(locale.id),
          colors: mergedLocale.colors,
          months: mergedLocale.months,
          ordinals: mergedLocale.ordinals,
          periods: mergedLocale.periods,
          ranks: mergedLocale.ranks,
          cycles: mergedLocale.cycles,
          seasons: mergedLocale.seasons,
          weekdays: mergedLocale.weekdays,
          names,
        },
      });

      // Prepare the bundled calendars file content.
      const dir = resolve(bundlesDir, enclosingDir);
      const calVarName = `${calendarConstructorName}_${toPascalCase(locale.id)}`;
      calVarObj[locale.id] = calVarName;
      const data = inspect(bundle, false, 99)
        .replace(/^RomcalBundle\s/, '') // Remove object type name
        .replace(/(\n\s*\S+:\sundefined,)/gi, '') // Remove undefined properties
        .replace(/\n\s*(!:seasons|periods)\s:\[],/gi, ''); // Remove empty arrays
      const jsOutput =
        '/* eslint-disable */\n' +
        `import { RomcalBundleObject } from '${manifest.bundleTypeImport}';\n\n` +
        `export const ${calVarName}: RomcalBundleObject = ${data}`;

      // Write the calendar bundle file.
      if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
      writeFileSync(resolve(dir, filename), jsOutput, 'utf-8');

      // Add another calendar bundle file for the IIFE format, that will output the calendar
      // bundle in a global variable, for iife usage.
      // Note: will not be required if this issue is addressed: https://github.com/evanw/esbuild/issues/1182
      const jsIifeOutput = `import { ${calVarName} } from './${locale.id.toLowerCase()}';\nmodule.exports = ${calVarName};\n`;
      const iifeFilename = filename.replace(/\.ts$/, '.iife.ts');
      writeFileSync(resolve(dir, iifeFilename), jsIifeOutput, 'utf-8');
    }

    // Define package name, variable name and package dist.
    const pkgName = toPackageName(calendar.name);
    const dir = resolve(bundlesDir, pkgName);

    /**
     * Write index.ts file within all calendar directories
     */
    const indexImports = Object.entries(calVarObj).reduce((acc, [locale, varName]) => {
      const importFileName = locale.replace(/([A-Z])/g, '-$1').toLowerCase();
      return `${acc}import { ${varName} } from './${importFileName}.js';\n`;
    }, '');
    const indexExports = Object.entries(calVarObj).reduce((acc, [, varName]) => `${acc}    ${varName},\n`, '');
    const indexOutput = `import { RomcalBundleObject } from '${manifest.bundleTypeImport}';\n${indexImports}\nexport {\n${indexExports}};`;
    writeFileSync(resolve(dir, 'index.ts'), indexOutput, 'utf-8');

    /**
     * Write index.d.ts files
     */
    const dtsExports = Object.entries(calVarObj).reduce(
      (acc, [, varName]) => `${acc}export declare const ${varName}: RomcalBundleObject;\n`,
      ''
    );
    const dtsOutput = `import { RomcalBundleObject } from 'romcal';\n\n${dtsExports}`;
    writeFileSync(resolve(dir, 'index.d.ts'), dtsOutput, 'utf-8');
  }

  if (!isCI) gauge.stop();
  log.detail(
    `generated ${allCalendars.length} calendars in ${allLocaleIds.length} locales in ${manifest.tmpDir}/bundles/`
  );
};
