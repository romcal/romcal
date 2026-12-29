import { Colors } from '../constants/colors';
import { CommonDefinition } from '../constants/commons';
import { ProperCycles } from '../constants/cycles';
import { GENERAL_ROMAN_ID, PROPER_OF_TIME_NAME } from '../constants/general-calendar-names';
import { Title } from '../constants/martyrology-metadata';
import { Precedences } from '../constants/precedences';
import { DateDefException, FullDateDefinition } from '../types/liturgical-day';

import { registerRite } from './active-rite';
import { LiturgicalDayDef } from './liturgical-day-def';

// Loose local types keep the spec independent of the full Vocabulary generics.
type Loose = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const DATE_DEF = { month: 1, date: 1 };
const EXCEPTION: DateDefException = { ifIsDayOfWeek: 1, setDate: { addDay: 1 } };
const ALTERNATIVE: FullDateDefinition = { dateDef: { month: 2, date: 2 } };

const makeConfig = (extra: Loose = {}): Loose => ({
  liturgicalDayDef: {},
  elevatedMemorialIds: [],
  calendarName: 'Other',
  martyrologyCatalog: {},
  rubrics: { rankOf: jest.fn((precedence: string) => `RANK_${precedence}`) },
  i18next: { t: jest.fn((key: string) => `t(${key})`) },
  getSeasonNames: jest.fn(() => ['Season']),
  getLiturgicalColorNames: jest.fn(() => ['Colour']),
  ...extra,
});

const build = (id: string, input: Loose, fromCalendarId = GENERAL_ROMAN_ID, config: Loose = makeConfig()) =>
  new LiturgicalDayDef(id, input as never, fromCalendarId, config as never) as Loose;

const base = (extra: Loose = {}): Loose => ({
  dateDef: DATE_DEF,
  precedence: Precedences.GeneralMemorial_10,
  ...extra,
});

describe('LiturgicalDayDef', () => {
  describe('required properties', () => {
    it('throws when neither the input nor a previous definition has a dateDef', () => {
      expect(() => build('day', { precedence: Precedences.GeneralMemorial_10 })).toThrow(
        "In the 'general_roman' calendar, the property 'dateDef' for 'day' must be defined."
      );
    });

    it('throws when neither the input nor a previous definition has a precedence', () => {
      expect(() => build('day', { dateDef: DATE_DEF })).toThrow(
        "In the 'general_roman' calendar, the property 'precedence' for 'day' must be defined."
      );
    });
  });

  describe('recurring dates', () => {
    const dateDef = { recurring: 'weekly', dayOfWeek: 6, season: 'advent' };

    it('rejects a recurring definition in the Proper of Time, including a local override', () => {
      const config = makeConfig();
      expect(() => build('day', base({ dateDef }), PROPER_OF_TIME_NAME, config)).toThrow('The Proper of Time');
      build('day', base(), PROPER_OF_TIME_NAME, config);
      expect(() => build('day', { dateDef }, 'france', config)).toThrow('The Proper of Time');
    });

    it('checks inherited exceptions when a local calendar changes a single date to a recurrence', () => {
      const config = makeConfig();
      build('day', base({ dateExceptions: [EXCEPTION] }), GENERAL_ROMAN_ID, config);
      expect(() => build('day', { dateDef }, 'france', config)).toThrow('Recurring dates cannot have');
      expect(build('day', { dateDef, dateExceptions: [] }, 'france', config).dateDef).toEqual(dateDef);
    });
  });

  describe('a new definition with minimal input', () => {
    it('fills every property with its default and registers itself', () => {
      const config = makeConfig();
      const input = base();
      const def = build('day', input, GENERAL_ROMAN_ID, config);

      expect(config.liturgicalDayDef['day']).toBe(def);
      expect(def.id).toBe('day');
      expect(def.dateDef).toBe(DATE_DEF);
      expect(def.dateExceptions).toEqual([]);
      expect(def.alternativeTransferDateDefs).toEqual([]);
      expect(def.precedence).toBe(Precedences.GeneralMemorial_10);
      expect(def.rank).toBe(`RANK_${Precedences.GeneralMemorial_10}`);
      expect(config.rubrics.rankOf).toHaveBeenCalledWith(Precedences.GeneralMemorial_10, 'day');
      expect(def.allowSimilarRankItems).toBe(false);
      expect(def.commonsDef).toEqual([]);
      expect(def.isHolyDayOfObligation).toBe(false);
      expect(def.isOptional).toBe(false);
      expect(def.i18nDef).toEqual(['names:day']);
      expect(def.seasons).toEqual([]);
      expect(def.periods).toEqual([]);
      expect(def.calendarMetadata).toEqual({});
      expect(def.martyrology).toEqual([]);
      expect(def.titles).toEqual([]);
      expect(def.colors).toEqual([Colors.White]);
      expect(def.cycles).toEqual({ properCycle: ProperCycles.ProperOfSaints });
      expect(def.fromCalendarId).toBe(GENERAL_ROMAN_ID);
      expect(def.fromExtendedCalendars).toEqual([]);
      expect(def.input).toEqual([{ ...input, fromCalendarId: GENERAL_ROMAN_ID }]);
    });

    it('wraps single values and takes every explicit property from the input', () => {
      const def = build(
        'day',
        base({
          dateExceptions: EXCEPTION,
          alternativeTransferDateDefs: [ALTERNATIVE],
          allowSimilarRankItems: true,
          commonsDef: CommonDefinition.Martyrs,
          isHolyDayOfObligation: true,
          isOptional: true,
          customLocaleId: 'custom',
          colors: Colors.Red,
          properCycle: ProperCycles.ProperOfTime,
        })
      );

      expect(def.dateExceptions).toEqual([EXCEPTION]);
      expect(def.alternativeTransferDateDefs).toEqual([ALTERNATIVE]);
      expect(def.allowSimilarRankItems).toBe(true);
      expect(def.commonsDef).toEqual([CommonDefinition.Martyrs]);
      expect(def.isHolyDayOfObligation).toBe(true);
      expect(def.isOptional).toBe(true);
      expect(def.i18nDef).toEqual(['names:custom']);
      expect(def.colors).toEqual([Colors.Red]);
      expect(def.cycles.properCycle).toBe(ProperCycles.ProperOfTime);
    });

    it('treats an absent alternative transfer date definition as an empty list', () => {
      expect(build('day', base({ alternativeTransferDateDefs: undefined })).alternativeTransferDateDefs).toEqual([]);
    });
  });

  describe('elevated memorials', () => {
    const elevated = (precedence: string, fromCalendarId: string, ids = ['day']) =>
      build('day', base({ precedence }), fromCalendarId, makeConfig({ elevatedMemorialIds: ids })).precedence;

    it('raises an elevated optional memorial of the general calendar to a general memorial', () => {
      expect(elevated(Precedences.OptionalMemorial_12, GENERAL_ROMAN_ID)).toBe(Precedences.GeneralMemorial_10);
    });

    it('raises an elevated optional memorial of another calendar to a proper memorial', () => {
      expect(elevated(Precedences.OptionalMemorial_12, 'france')).toBe(Precedences.ProperMemorial_11b);
    });

    it('leaves an optional memorial that is not elevated unchanged', () => {
      expect(elevated(Precedences.OptionalMemorial_12, GENERAL_ROMAN_ID, [])).toBe(Precedences.OptionalMemorial_12);
    });

    it('leaves an elevated id with another precedence unchanged', () => {
      expect(elevated(Precedences.GeneralMemorial_10, GENERAL_ROMAN_ID)).toBe(Precedences.GeneralMemorial_10);
    });
  });

  describe('a proper of time input', () => {
    it('takes its i18n, seasons, periods and metadata from the input and ignores commons input', () => {
      const def = build(
        'sunday',
        base({
          periods: ['EARLY'],
          seasons: ['ADVENT'],
          i18nDef: ['key', { n: 1 }],
          calendarMetadata: { weekOfSeason: 1 },
          commonsDef: ['ignored'],
          alternativeTransferDateDefs: [{ dateDef: { month: 3, date: 3 } }],
        }),
        PROPER_OF_TIME_NAME
      );

      expect(def.i18nDef).toEqual(['key', { n: 1 }]);
      expect(def.seasons).toEqual(['ADVENT']);
      expect(def.periods).toEqual(['EARLY']);
      expect(def.calendarMetadata).toEqual({ weekOfSeason: 1 });
      expect(def.commonsDef).toEqual([]);
      expect(def.alternativeTransferDateDefs).toEqual([]);
    });

    it('keeps declared coordinates for the same date and clears them for a replacement date', () => {
      const config = makeConfig();
      const calendarMetadata = { dayOfSeason: 8 };
      build('day', base({ periods: [], i18nDef: ['key'], calendarMetadata }), PROPER_OF_TIME_NAME, config);
      const parent = build('day', { dateDef: { ...DATE_DEF } }, 'local', config);
      const child = build('day', { dateDef: { month: 1, date: 2 } }, 'child', config);

      expect(parent.calendarMetadata).toEqual(calendarMetadata);
      expect(parent.fromExtendedCalendars).toEqual([]);
      expect(child.calendarMetadata).toEqual({});
    });

    it('defaults absent seasons and periods to empty lists', () => {
      const def = build('sunday', base({ periods: undefined, i18nDef: ['key'], calendarMetadata: {} }));

      expect(def.seasons).toEqual([]);
      expect(def.periods).toEqual([]);
    });

    it('keeps the commons of a previous definition', () => {
      const config = makeConfig();
      build('sunday', base({ commonsDef: [CommonDefinition.Martyrs] }), GENERAL_ROMAN_ID, config);
      const def = build('sunday', base({ periods: [], i18nDef: ['key'] }), PROPER_OF_TIME_NAME, config);

      expect(def.commonsDef).toEqual([CommonDefinition.Martyrs]);
    });
  });

  describe('inheriting from a previous definition', () => {
    const previousInput = (): Loose =>
      base({
        dateExceptions: [EXCEPTION],
        alternativeTransferDateDefs: [ALTERNATIVE],
        allowSimilarRankItems: true,
        commonsDef: [CommonDefinition.Martyrs],
        isHolyDayOfObligation: true,
        isOptional: true,
        customLocaleId: 'custom',
        colors: [Colors.Red],
        properCycle: ProperCycles.ProperOfTime,
      });

    it('inherits every property that the new input leaves out, except the alternative transfer dates', () => {
      const config = makeConfig();
      const previous = build('day', previousInput(), 'france', config);
      const def = build('day', {}, 'spain', config);

      expect(def.dateDef).toEqual(previous.dateDef);
      expect(def.dateExceptions).toEqual(previous.dateExceptions);
      expect(def.precedence).toBe(previous.precedence);
      expect(def.allowSimilarRankItems).toBe(true);
      expect(def.commonsDef).toEqual(previous.commonsDef);
      expect(def.isHolyDayOfObligation).toBe(true);
      expect(def.isOptional).toBe(true);
      expect(def.i18nDef).toEqual(previous.i18nDef);
      expect(def.colors).toEqual(previous.colors);
      expect(def.cycles.properCycle).toBe(ProperCycles.ProperOfTime);
      // The alternative transfer dates are never inherited, so leaving them out is the only recorded difference.
      expect(def.alternativeTransferDateDefs).toEqual([]);
      expect(def.fromExtendedCalendars).toEqual([
        { alternativeTransferDateDefs: [ALTERNATIVE], fromCalendarId: 'france' },
      ]);
      expect(def.input).toHaveLength(2);
      expect(config.liturgicalDayDef['day']).toBe(def);
    });

    it('inherits the seasons and periods of the previous definition', () => {
      const config = makeConfig();
      build('day', base({ periods: ['EARLY'], seasons: ['ADVENT'], i18nDef: ['key'] }), PROPER_OF_TIME_NAME, config);
      const def = build('day', {}, GENERAL_ROMAN_ID, config);

      expect(def.seasons).toEqual(['ADVENT']);
      expect(def.periods).toEqual(['EARLY']);
    });

    it('records changed fields on the extending definition', () => {
      const config = makeConfig({ martyrologyCatalog: { a: { titles: [Title.Martyr] } } });
      const parent = build('day', { ...previousInput(), martyrology: ['a'] }, 'france', config);
      const previousSnapshot = structuredClone({
        dateDef: parent.dateDef,
        dateExceptions: parent.dateExceptions,
        alternativeTransferDateDefs: parent.alternativeTransferDateDefs,
        precedence: parent.precedence,
        rank: parent.rank,
        commonsDef: parent.commonsDef,
        i18nDef: parent.i18nDef,
        colors: parent.colors,
        titles: parent.titles,
      });

      const child = build(
        'day',
        {
          dateDef: { month: 5, date: 5 },
          dateExceptions: [],
          alternativeTransferDateDefs: [],
          precedence: Precedences.ProperMemorial_11b,
          commonsDef: [CommonDefinition.Bishops],
          isHolyDayOfObligation: false,
          isOptional: false,
          customLocaleId: 'other',
          colors: [Colors.Green],
          properCycle: ProperCycles.ProperOfSaints,
          titles: [Title.Bishop],
        },
        'spain',
        config
      );

      expect(child.fromExtendedCalendars).toEqual([
        {
          ...previousSnapshot,
          isHolyDayOfObligation: true,
          isOptional: true,
          cycles: { properCycle: ProperCycles.ProperOfTime },
          fromCalendarId: 'france',
        },
      ]);
    });

    it('does not record a colour difference for the same colours in another order', () => {
      const config = makeConfig();
      build('day', base({ colors: [Colors.Red, Colors.White] }), 'france', config);
      const def = build('day', { colors: [Colors.White, Colors.Red] }, 'spain', config);

      expect(def.fromExtendedCalendars).toEqual([]);
    });
  });

  describe('year-specific date exceptions', () => {
    it('inherits, replaces or clears the entire list', () => {
      const config = makeConfig();
      const rule = { ifIsYear: 2017, setDate: { month: 2, date: 28 } };
      build('day', base({ dateExceptions: rule }), 'parent', config);

      expect(build('day', {}, 'child', config).dateExceptions).toEqual([rule]);
      expect(build('day', { dateExceptions: EXCEPTION }, 'local', config).dateExceptions).toEqual([EXCEPTION]);
      expect(build('day', { dateExceptions: [] }, 'final', config).dateExceptions).toEqual([]);
    });

    it.each([
      { dateFn: 'easter', subtractDay: 1 },
      { month: 3, lastDayOfWeekInMonth: 0 },
      { month: 3, dayOfWeek: 0, nthWeekInMonth: 2 },
    ])('accepts a year and a date range with target %j', (setDate) => {
      const dateExceptions = {
        ifIsYear: 2017,
        ifIsBetween: { from: DATE_DEF, to: { dateFn: 'easter' }, inclusive: true },
        setDate,
      };
      expect(build('day', base({ dateExceptions })).dateExceptions).toEqual([dateExceptions]);
    });

    it('skips empty slots in an existing list of exceptions', () => {
      const dateExceptions: DateDefException[] = [];
      dateExceptions[1] = EXCEPTION;
      expect(build('day', base({ dateExceptions })).dateExceptions).toStrictEqual(dateExceptions);
    });

    it('treats undefined optional conditions as absent', () => {
      const rule = { ifIsYear: 2017, ifIsDayOfWeek: undefined, setDate: { addDay: 1 } };
      const dateExceptions = [rule, { ...rule, ifIsSameAsDate: DATE_DEF }];
      expect(build('day', base({ dateExceptions })).dateExceptions).toEqual(dateExceptions);
    });

    it.each([{}, [], { month: 2 }, { month: 2, addDay: 1 }])('rejects an incomplete annual target (%j)', (setDate) => {
      const dateExceptions = { ifIsYear: 2017, setDate };
      expect(() => build('day', base({ dateExceptions }))).toThrow(/date exception.*day/);
    });

    it.each(['2017', null, 2017.5, -1, 10000, NaN])('rejects an invalid year (%s)', (ifIsYear) => {
      const dateExceptions = { ifIsYear, setDate: { addDay: 1 } };
      expect(() => build('day', base({ dateExceptions }))).toThrow(/ifIsYear.*day/);
    });

    it.each([
      { ifIsDayOfWeek: 7 },
      { ifIsSameAsDate: { month: 3, lastDayOfWeekInMonth: 7 } },
      { ifIsSameAsDate: { month: 3, dayOfWeek: -1, nthWeekInMonth: 2 } },
      { ifIsWeekday: 1 },
      { ifIsSameAsDate: {} },
      { ifIsBetween: { from: {}, to: DATE_DEF, inclusive: true } },
      { ifIsDayOfWeek: 1, ifIsSameAsDate: DATE_DEF },
    ])('rejects invalid conditions in a year-specific rule (%j)', (condition) => {
      const dateExceptions = { ifIsYear: 2017, ...condition, setDate: { addDay: 1 } };
      expect(() => build('day', base({ dateExceptions }))).toThrow(/date exception.*day/);
    });
  });

  describe('martyrology', () => {
    const catalog = () => ({
      a: { titles: [Title.Martyr] },
      b: { titles: [Title.DoctorOfTheChurch] },
      c: {},
    });

    it('takes the definition id as the martyrology item when it is in the catalog', () => {
      const def = build('a', base(), GENERAL_ROMAN_ID, makeConfig({ martyrologyCatalog: catalog() }));

      expect(def.martyrology).toEqual([{ id: 'a', titles: [Title.Martyr] }]);
      expect(def.titles).toEqual([Title.Martyr]);
      expect(def.colors).toEqual([Colors.Red]);
    });

    it('adds no martyrology item when the id is not in the catalog', () => {
      expect(build('x', base(), GENERAL_ROMAN_ID, makeConfig({ martyrologyCatalog: catalog() })).martyrology).toEqual([]);
    });

    it('accepts ids and redefined pointers, and combines their overrides', () => {
      const def = build(
        'x',
        base({
          martyrology: [
            'b',
            { id: 'a', hideTitles: true, count: 3, titles: [Title.Bishop] },
            { id: 'c', count: 'many', hideTitles: false },
            { id: 'c', count: 'few' as never, hideTitles: 'yes' as never },
          ],
        }),
        GENERAL_ROMAN_ID,
        makeConfig({ martyrologyCatalog: catalog() })
      );

      expect(def.martyrology).toEqual([
        { id: 'b', titles: [Title.DoctorOfTheChurch] },
        { id: 'a', titles: [Title.Bishop], hideTitles: true, count: 3 },
        { id: 'c', count: 'many', hideTitles: false },
      ]);
    });

    it('updates an inherited item without duplicating it or changing its parent', () => {
      const config = makeConfig({ martyrologyCatalog: catalog() });
      const parent = build('x', base({ martyrology: ['a'] }), 'parent', config);
      const child = build('x', { martyrology: [{ id: 'a', count: 2, hideTitles: true }] }, 'child', config);

      expect(child.martyrology).toEqual([{ id: 'a', titles: [Title.Martyr], count: 2, hideTitles: true }]);
      expect(parent.martyrology).toEqual([{ id: 'a', titles: [Title.Martyr] }]);
      expect(child.fromExtendedCalendars).toEqual([]);
    });

    it('records the previous IDs in order at each level of inheritance', () => {
      const config = makeConfig({ martyrologyCatalog: { a: {}, b: {}, c: {} } });
      const parent = build('x', base({ martyrology: ['b'] }), 'parent', config);
      const child = build('x', { martyrology: ['a'] }, 'child', config);
      const grandchild = build('x', { martyrology: ['c'] }, 'grandchild', config);

      expect(parent.martyrology).toEqual([{ id: 'b' }]);
      expect(child.martyrology).toEqual([{ id: 'b' }, { id: 'a' }]);
      expect(parent.fromExtendedCalendars).toEqual([]);
      expect(child.fromExtendedCalendars).toEqual([{ fromCalendarId: 'parent', martyrology: ['b'] }]);
      expect(grandchild.fromExtendedCalendars).toEqual([
        { fromCalendarId: 'parent', martyrology: ['b'] },
        { fromCalendarId: 'child', martyrology: ['b', 'a'] },
      ]);
    });

    it('records an empty list when an extension adds the first item', () => {
      const config = makeConfig({ martyrologyCatalog: catalog() });
      build('x', base(), 'parent', config);
      const child = build('x', { martyrology: ['c'] }, 'child', config);

      expect(child.fromExtendedCalendars).toEqual([{ fromCalendarId: 'parent', martyrology: [] }]);
    });

    it('combines day titles with catalog titles initially and with item overrides in extensions', () => {
      const config = makeConfig({ martyrologyCatalog: catalog() });
      const martyrology = [{ id: 'a', titles: { prepend: [Title.Bishop] } }];
      const parent = build('x', base({ martyrology, titles: { append: [Title.Pope] } }), 'parent', config);
      const child = build('x', { martyrology, titles: { prepend: [Title.DoctorOfTheChurch] } }, 'child', config);

      expect(parent.martyrology[0].titles).toEqual([Title.Martyr, Title.Pope]);
      expect(child.martyrology[0].titles).toEqual([Title.DoctorOfTheChurch, Title.Bishop, Title.Martyr, Title.Pope]);
      expect(child.fromExtendedCalendars).toEqual([{ fromCalendarId: 'parent', titles: [Title.Martyr, Title.Pope] }]);
      expect(config.martyrologyCatalog).toEqual(catalog());
    });

    it('looks up titles by the pointer key when a catalog entry has its own ID', () => {
      const config = makeConfig({ martyrologyCatalog: { a: { id: 'other', titles: [Title.Martyr] } } });
      const martyrology = [{ id: 'a', titles: { append: [Title.Bishop] } }];
      const def = build('x', base({ martyrology }), 'parent', config);

      expect(def.titles).toEqual([Title.Martyr, Title.Bishop]);
    });

    it('falls back to catalog titles when the catalog entry exposes them as a non-enumerable property', () => {
      const entry = Object.defineProperty({}, 'titles', { value: [Title.Martyr] });
      const config = makeConfig({ martyrologyCatalog: { a: entry } });
      build('x', base({ martyrology: ['a'] }), 'parent', config);
      const child = build('x', { titles: { append: [Title.Bishop] } }, 'child', config);

      expect(child.titles).toEqual([Title.Martyr, Title.Bishop]);
    });

    it('ignores a badly referenced item in another calendar', () => {
      const config = makeConfig({ martyrologyCatalog: catalog() });

      expect(build('x', base({ martyrology: ['nope'] }), 'france', config).martyrology).toEqual([]);
    });

    it('ignores a badly referenced item when the catalog is empty', () => {
      const config = makeConfig({ calendarName: GENERAL_ROMAN_ID });

      expect(build('x', base({ martyrology: ['nope'] }), GENERAL_ROMAN_ID, config).martyrology).toEqual([]);
    });
  });

  describe('titles', () => {
    const catalog = () => ({ a: { titles: [Title.Martyr, Title.DoctorOfTheChurch] }, c: {} });
    const withTitles = (titles: Loose, martyrology = ['a'], config = makeConfig({ martyrologyCatalog: catalog() })) =>
      build('x', base({ martyrology, titles }), GENERAL_ROMAN_ID, config);

    it('replaces the titles of every martyrology item with an array', () => {
      const def = withTitles([Title.Bishop], ['a', 'c']);

      expect(def.martyrology.map((item: Loose) => item.titles)).toEqual([[Title.Bishop], [Title.Bishop]]);
      expect(def.titles).toEqual([Title.Bishop]);
    });

    it.each([
      { martyrology: ['a'], titles: 'BISHOP' },
      { martyrology: [{ id: 'a', titles: 'BISHOP' }] },
    ])('clears titles for a malformed title string in an untyped bundle (%j)', (input) => {
      const def = build('x', base(input), GENERAL_ROMAN_ID, makeConfig({ martyrologyCatalog: catalog() }));

      expect(def.titles).toEqual([]);
      expect(def.colors).toEqual([Colors.White]);
    });

    it('prepends and appends to the catalog titles, without duplicates', () => {
      const def = withTitles({ prepend: [Title.Bishop], append: [Title.Bishop, Title.Pope] });

      expect(def.titles).toEqual([Title.Bishop, Title.Martyr, Title.DoctorOfTheChurch, Title.Pope]);
    });

    it('starts from an empty list when the catalog item has no titles', () => {
      expect(withTitles({ append: [Title.Pope] }, ['c']).titles).toEqual([Title.Pope]);
    });

    it('accepts an object with neither prepend nor append', () => {
      expect(withTitles({}).titles).toEqual([Title.Martyr, Title.DoctorOfTheChurch]);
    });

    it('combines onto the titles of a previous definition', () => {
      const config = makeConfig({ martyrologyCatalog: catalog() });
      withTitles([Title.Bishop], ['a'], config);
      const def = build('x', { titles: { append: [Title.Pope] } }, 'spain', config);

      expect(def.titles).toEqual([Title.Bishop, Title.Pope]);
    });

    it('combines the titles given on a pointer with the previous titles', () => {
      const config = makeConfig({ martyrologyCatalog: catalog() });
      build('x', base({ martyrology: ['a'] }), 'france', config);
      const def = build('x', { martyrology: [{ id: 'a', titles: { prepend: [Title.Pope] } }] }, 'spain', config);

      expect(def.titles).toEqual([Title.Pope, Title.Martyr, Title.DoctorOfTheChurch]);
    });

    it('refuses titles when there is no martyrology item to carry them', () => {
      expect(() => withTitles([Title.Bishop], [])).toThrow(
        "In the 'general_roman' calendar, in the LiturgicalDay with the ID 'x', you cannot add titles because there is no martyrology items associated."
      );
    });
  });

  describe('dropping a definition', () => {
    it('removes a previous definition and does not register the dropping one', () => {
      const config = makeConfig();
      build('day', base(), 'france', config);
      build('day', { drop: true }, 'spain', config);

      expect(config.liturgicalDayDef['day']).toBeUndefined();
    });

    it('refuses to drop a definition that does not exist', () => {
      expect(() => build('day', base({ drop: true }), 'spain')).toThrow(
        "In the 'spain' calendar, trying to drop a LiturgicalDay that doesn't exists: 'day'."
      );
    });

    it('refuses to drop a locally extended day of the Proper of Time', () => {
      const config = makeConfig();
      build('day', base({ periods: [], i18nDef: ['key'] }), PROPER_OF_TIME_NAME, config);
      build('day', {}, 'local', config);

      expect(() => build('day', { drop: true }, 'child', config)).toThrow(
        "In the 'child' calendar, you can't drop a LiturgicalDay from the Proper of Time: 'day'."
      );
    });

    it('refuses to drop a definition of the proper of time', () => {
      const config = makeConfig();
      build('day', base({ periods: [], i18nDef: ['key'] }), PROPER_OF_TIME_NAME, config);

      expect(() => build('day', { drop: true }, 'spain', config)).toThrow(
        "In the 'spain' calendar, you can't drop a LiturgicalDay from the Proper of Time: 'day'."
      );
      expect(config.liturgicalDayDef['day']).toBeDefined();
    });
  });

  describe('lazy names', () => {
    it('translates the name once, passing the i18n parameters', () => {
      const config = makeConfig();
      const def = build('day', base({ customLocaleId: 'custom' }), GENERAL_ROMAN_ID, config);

      expect(def.name).toBe('t(names:custom)');
      expect(def.name).toBe('t(names:custom)');
      expect(config.i18next.t).toHaveBeenCalledTimes(1);
    });

    it('translates the rank name once from the lower-cased rank', () => {
      const config = makeConfig();
      const def = build('day', base(), GENERAL_ROMAN_ID, config);
      const rankKey = `ranks:rank_${Precedences.GeneralMemorial_10}`.toLowerCase();

      expect(def.rankName).toBe(`t(${rankKey})`);
      expect(def.rankName).toBe(`t(${rankKey})`);
      expect(config.i18next.t).toHaveBeenCalledTimes(1);
    });

    it('falls back to the translation key when the rank name has no translation', () => {
      const config = makeConfig({
        rubrics: { rankOf: jest.fn(() => undefined) },
        i18next: { t: jest.fn(() => undefined) },
      });

      expect(build('day', base(), GENERAL_ROMAN_ID, config).rankName).toBe('ranks:');
    });

    it('asks the config once for the season names and once for the colour names', () => {
      const config = makeConfig();
      const def = build('day', base(), GENERAL_ROMAN_ID, config);

      expect(def.seasonNames).toEqual(['Season']);
      expect(def.seasonNames).toEqual(['Season']);
      expect(def.colorNames).toEqual(['Colour']);
      expect(def.colorNames).toEqual(['Colour']);
      expect(config.getSeasonNames).toHaveBeenCalledTimes(1);
      expect(config.getLiturgicalColorNames).toHaveBeenCalledTimes(1);
    });
  });

  describe('precedenceToRank', () => {
    it('asks the registered rite for the rank', () => {
      const rankOf = jest.fn(() => 'RANK');
      registerRite({ rubrics: { rankOf } } as never);

      expect(LiturgicalDayDef.precedenceToRank(Precedences.GeneralMemorial_10, 'day')).toBe('RANK');
      expect(rankOf).toHaveBeenCalledWith(Precedences.GeneralMemorial_10, 'day');
    });
  });
});
