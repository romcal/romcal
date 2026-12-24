import { Colors } from '../constants/colors';
import { Precedences } from '../constants/precedences';

import { ProperOfTime } from './proper-of-time';

// Loose local types keep the spec independent of the full Vocabulary generics.
type Loose = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

// The Proper of Time builds real `LiturgicalDayDef` objects, so the fake config only has to answer
// what that class asks of it.
const makeConfig = (scope: string, extra: Loose = {}): Loose => ({
  scope,
  dates: { stub: true },
  liturgicalDayDef: {},
  elevatedMemorialIds: [],
  calendarName: 'Other',
  martyrologyCatalog: {},
  rubrics: { rankOf: jest.fn((precedence: string) => `RANK_${precedence}`) },
  ...extra,
});

const properOfTime = (config: Loose) => new ProperOfTime(config as never);

const defsOf = (config: Loose): Record<string, Loose> => config.liturgicalDayDef;

const ids = (config: Loose): string[] => Object.keys(defsOf(config));

const buildWith = (scope: string, method: (proper: ProperOfTime) => void): Loose => {
  const config = makeConfig(scope);
  method(properOfTime(config));
  return config;
};

describe('ProperOfTime', () => {
  describe('lent', () => {
    it('defines Ash Wednesday, its days, the weeks of Lent, Palm Sunday and Holy Week', () => {
      const config = buildWith('liturgical', (p) => p.lent());
      const defs = defsOf(config);

      expect(ids(config)).toHaveLength(44);
      expect(defs['ash_wednesday'].precedence).toBe(Precedences.AshWednesday_2);
      expect(ids(config).filter((id) => id.endsWith('_after_ash_wednesday'))).toHaveLength(3);
      expect(defs['lent_1_sunday'].isHolyDayOfObligation).toBe(true);
      expect(defs['lent_1_sunday'].i18nDef).toEqual(['seasons:lent.sunday', { week: 1 }]);
      expect(defs['lent_4_sunday'].colors).toEqual([Colors.Rose, Colors.Purple]);
      expect(defs['lent_5_saturday'].precedence).toBe(Precedences.PrivilegedWeekday_9);
      expect(defs['lent_5_saturday'].i18nDef).toEqual(['seasons:lent.weekday', { week: 5, dow: 6 }]);
      expect(defs['palm_sunday_of_the_passion_of_the_lord'].colors).toEqual([Colors.Red]);
      expect(defs['holy_monday'].precedence).toBe(Precedences.WeekdayOfHolyWeek_2);
      expect(defs['holy_thursday'].dateDef).toEqual({ dateFn: 'palmSunday', addDay: 4, yearOffset: 0 });
    });
  });
});
