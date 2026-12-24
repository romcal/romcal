import {
  CalendarOccurrenceInput,
  Dates,
  PATRON_TITLES,
  PatronTitle,
  LiturgicalDay,
  OccurrenceInput,
  OccurrenceOutcome,
  OccurrenceTransfer,
  Period,
  PRECEDENCES,
  Precedence,
  Precedences,
  PeriodInput,
  Rank,
  Ranks,
  RanksFromPrecedence,
  Rubrics,
  Season,
  SeasonNumbering,
  SeasonNumberingInput,
  asOptionalOccurrence,
  dateDifference,
} from '@internal/generator';

import { Roman1969Vocabulary } from './vocabulary';

/**
 * Rubrics drawn from the *Normae universales de anno liturgico et de Calendario*
 * (Universal Norms on the Liturgical Year and the General Roman Calendar; current
 * English title also *General Norms for the Liturgical Year and the Calendar* —
 * glossary: UNLY / UNLYC / GNLY / GNLYC), promulgated by Paul VI, motu proprio
 * *Mysterii Paschalis* (1969). Primary locus for precedence: n. 59.
 *
 * Lives with this rite, not the engine: the generator only knows the `Rubrics`
 * contract. Wiring `Unly1969Rubrics` onto `Roman1969Rite` is what keeps the seam.
 */

/** @deprecated Prefer {@link Roman1969Vocabulary}; same four 1969 vocab strings. */
export type Unly1969Vocabulary = Roman1969Vocabulary;

/** Easter Sunday sits under the Triduum precedence but is ranked a solemnity. */
const rankOf = (precedence: string, id: string): Rank => {
  if (precedence === Precedences.Triduum_1 && id === 'easter_sunday') return Ranks.Solemnity;
  return RanksFromPrecedence[precedence as keyof typeof RanksFromPrecedence];
};

/**
 * Where a day falls in its season, under the 1969 numbering.
 *
 * Two seasons are not simply counted from their first day. Lent begins on Ash
 * Wednesday, mid-week, and its first full week is numbered 1, so the week count runs
 * one behind. Ordinary Time is interrupted by Lent, the Triduum and Easter Time and
 * resumes afterwards, so the later stretch subtracts the 96 intervening days and
 * takes its week number by counting backwards from the end of the year, which is what
 * makes the last week always the 34th.
 */
const numbering = ({
  date,
  dates,
  declaredDayOfSeason,
  declaredWeekOfSeason,
  endOfSeason,
  seasons,
  startOfSeason,
}: SeasonNumberingInput<Roman1969Vocabulary>): SeasonNumbering => {
  const isLent = seasons.includes(Season.Lent);
  const isLateOrdinaryTime =
    seasons.includes(Season.OrdinaryTime) &&
    date.getTime() >= (dates as unknown as Dates).maryMotherOfTheChurch().getTime();

  let dayOfSeason = declaredDayOfSeason ?? (startOfSeason ? dateDifference(date, startOfSeason) + 1 : NaN);
  if (isLateOrdinaryTime) dayOfSeason -= 96;

  // A declared week is taken as given; only a computed one carries the Lenten shift.
  const weekOfSeasonOffset = isLent ? -1 : 0;
  let weekOfSeason =
    declaredWeekOfSeason ??
    (startOfSeason ? Math.ceil((dayOfSeason + startOfSeason.getUTCDay()) / 7) + weekOfSeasonOffset : NaN);

  if (isLateOrdinaryTime) {
    weekOfSeason = endOfSeason ? Math.ceil(34 - dateDifference(date, endOfSeason) / 7) : NaN;
  }

  return { dayOfSeason, weekOfSeason };
};

/**
 * The periods of a 1969 day of the Proper of Time that depend on the date.
 *
 * Two of them. The second Sunday after Christmas falls on either side of the Epiphany
 * depending on the year, and Ordinary Time is in two stretches, before Lent and after
 * Pentecost, which are told apart by comparing against Pentecost itself.
 */
const periodsOf = ({ date, dates, id, seasons }: PeriodInput<Roman1969Vocabulary>): readonly Period[] => {
  const { epiphany, maryMotherOfGod, pentecostSunday } = dates as unknown as Dates;

  if (id === 'second_sunday_after_christmas') {
    if (date.getTime() >= epiphany().getTime()) return [Period.DaysFromEpiphany];
    if (date.getTime() > maryMotherOfGod().getTime()) return [Period.DaysBeforeEpiphany];
    return [];
  }

  if (seasons[0] === Season.OrdinaryTime) {
    return [date.getTime() < pentecostSunday().getTime() ? Period.EarlyOrdinaryTime : Period.LateOrdinaryTime];
  }

  return [];
};

const precedenceIndex = (precedence: string): number => PRECEDENCES.indexOf(precedence as Precedence);

/**
 * The last precedence listed in nos. 1-8 of the table of liturgical days.
 *
 * src: Universal Norms on the Liturgical Year and the General Roman Calendar (Normae universales de anno
 * liturgico et de calendario), no. 59, approved by Paul VI, motu proprio Mysterii Paschalis, 14 February 1969,
 * https://www.vatican.va/content/paul-vi/en/motu_proprio/documents/hf_p-vi_motu-proprio_19690214_mysterii-paschalis.html
 */
const LAST_PRECEDENCE_OF_NOS_1_TO_8 = precedenceIndex(Precedences.ProperFeast_8f);

/** The date (YYYY-MM-DD) that is some days after (or, if negative, before) a date. */
const shiftDate = (date: string, days: number): string => {
  const shifted = new Date(`${date}T00:00:00Z`);
  shifted.setUTCDate(shifted.getUTCDate() + days);
  return shifted.toISOString().substring(0, 10);
};

/**
 * Whether a day is a Sunday of Advent, Lent or Easter other than Palm Sunday, the Sundays whose
 * solemnities go to the following Monday (UNLY no. 5). Easter Sunday is no. 1 of the table of
 * precedence, not a privileged Sunday.
 *
 * src: Universal Norms on the Liturgical Year and the General Roman Calendar (Normae universales de anno
 * liturgico et de calendario), no. 5, approved by Paul VI, motu proprio Mysterii Paschalis, 14 February 1969,
 * https://www.vatican.va/content/paul-vi/en/motu_proprio/documents/hf_p-vi_motu-proprio_19690214_mysterii-paschalis.html
 */
const isSundayTransferringToMonday = (day: LiturgicalDay<Roman1969Vocabulary>): boolean =>
  day.rank === Ranks.Sunday &&
  day.precedence === Precedences.PrivilegedSunday_2 &&
  day.id !== 'palm_sunday_of_the_passion_of_the_lord';

type TransferSearch = { from: string; direction: 'nearest' | 'preceding' | 'following' };

/**
 * An exception can propose a transfer to the first eligible day. If it assigns a
 * date outright, the celebration competes there by normal precedence instead.
 */
const searchIfBlocked = (
  day: LiturgicalDay<Roman1969Vocabulary>,
  context: CalendarOccurrenceInput<Roman1969Vocabulary>
): TransferSearch | undefined => {
  if (!day.transfer || day.rank !== Ranks.Solemnity || day.isOptional) return;
  const exception = context.exceptionOf(day);
  if (!exception) return;
  const { setDate } = exception;
  const { from } = day.transfer;
  const origin = context.dayOn(from);
  if (!origin) return;

  // A relative Sunday offset proposes Monday. A fixed date that happens to be
  // the same Monday still takes its normal precedence.
  if (exception.ifIsDayOfWeek === 0 && setDate.addDay === 1 && !setDate.dateFn && !setDate.month) {
    if (isSundayTransferringToMonday(origin)) return { from: day.date, direction: 'following' };
    // Pentecost, for instance, is a solemnity. Measure distance from the original Sunday (no. 60).
    if (origin.rank === Ranks.Solemnity && precedenceIndex(origin.precedence) < precedenceIndex(day.precedence)) {
      return { from, direction: 'nearest' };
    }
  }

  if (!origin.periods.includes(Period.HolyWeek) && !origin.periods.includes(Period.EasterOctave)) return;

  // St Joseph takes the first available date before Palm Sunday.
  // https://www.liturgyoffice.org.uk/Calendar/Sunday/OT2Solemnities.shtml
  if (day.id === 'joseph_spouse_of_mary' && setDate.dateFn === 'palmSunday' && setDate.subtractDay === 1) {
    return { from: day.date, direction: 'preceding' };
  }

  // The Monday after the Octave is a candidate, e.g. for the patrons of England and Poland.
  // UNLY no. 60 assigns the Annunciation to that Monday outright.
  if (
    day.id !== 'annunciation_of_the_lord' &&
    setDate.dateFn === 'divineMercySunday' &&
    setDate.addDay === 1
  ) {
    return { from: day.date, direction: 'following' };
  }
};

/**
 * The closest day to a date not listed in nos. 1-8 of the table of precedence, before or after it.
 *
 * UNLY #60 does not say which side is preferred between two days at the same distance: the library prefers
 * the following day. A ruling of the Holy See can say otherwise (see `COINCIDENCES`).
 *
 * UNLY #60 keeps the rule of no. 5: a solemnity impeded by a Sunday of Advent, Lent or Easter (other than
 * Palm Sunday) is transferred to the following Monday. When that Monday is not available, no. 5 says nothing
 * more: the library takes the next available day after it, never a day before the Sunday.
 *
 * src: Universal Norms on the Liturgical Year and the General Roman Calendar (Normae universales de anno
 * liturgico et de calendario), nos. 5 and 60, approved by Paul VI, motu proprio Mysterii Paschalis,
 * 14 February 1969,
 * https://www.vatican.va/content/paul-vi/en/motu_proprio/documents/hf_p-vi_motu-proprio_19690214_mysterii-paschalis.html
 *
 * @param search Starting date and permitted direction of the search
 * @param dayOn The celebration that holds a date
 * @param taken The dates already chosen for another transferred solemnity
 */
const closestAvailableDate = (
  { from, direction }: TransferSearch,
  dayOn: CalendarOccurrenceInput<Roman1969Vocabulary>['dayOn'],
  taken: ReadonlySet<string>
): Pick<OccurrenceTransfer<Roman1969Vocabulary>, 'date' | 'candidateDates'> | undefined => {
  for (let distance = 1; ; distance += 1) {
    const sides = direction === 'nearest' ? [distance, -distance] : [direction === 'preceding' ? -distance : distance];
    const candidates = sides.map((side) => shiftDate(from, side)).map((candidate) => ({
      date: candidate,
      day: dayOn(candidate),
    }));

    // The search has reached the edge of the generated year in every permitted direction.
    if (candidates.every(({ day }) => day === undefined)) return undefined;

    const available = candidates.filter(
      ({ date: candidate, day }) =>
        day !== undefined && !taken.has(candidate) && precedenceIndex(day.precedence) > LAST_PRECEDENCE_OF_NOS_1_TO_8
    );
    // Prefer the later date on a tie, but report both candidates in chronological order.
    const [first, second] = available;
    if (second) return { date: first.date, candidateDates: [second.date, first.date] };
    if (first) return { date: first.date };
  }
};

/** Whether a celebration is the solemnity of a patron: of a nation, a diocese, a city or a religious community. */
const isSolemnityOfAPatron = (day: LiturgicalDay<Roman1969Vocabulary>): boolean =>
  (day.titles as string[]).some((title) => (PATRON_TITLES as string[]).includes(title)) ||
  day.precedence === Precedences.ProperSolemnity_PrincipalPatron_4a ||
  day.precedence === Precedences.ProperSolemnity_TitleOrFounderOrPrimaryPatronOfAReligiousOrg_4d;

/**
 * A ruling of the Holy See on the coincidence of two celebrations, which takes the place of the general
 * rule of UNLY #60 (the closest day) for these two celebrations.
 *
 * List rulings that transfer a celebration here. For a change of rank on the same date,
 * see resolveMemorialCoincidence.
 */
interface Coincidence {
  /** The document that publishes the ruling. */
  readonly source: string;
  /** The ids of the two celebrations that coincide. */
  readonly ids: readonly [string, string];
  /**
   * Which of the two is kept on the date, the other one being transferred to the day before (a negative
   * offset) or after (a positive one).
   */
  readonly settle: (
    first: LiturgicalDay<Roman1969Vocabulary>,
    second: LiturgicalDay<Roman1969Vocabulary>
  ) => { kept: LiturgicalDay<Roman1969Vocabulary>; moved: LiturgicalDay<Roman1969Vocabulary>; offset: number };
}

const COINCIDENCES: readonly Coincidence[] = [
  {
    // The Sacred Heart of Jesus and the Nativity of St John the Baptist (24 June). The ruling was given for 2022
    // only (dispositions of 20 August 2021 on the coincidences of the liturgical year 2021-2022); the norms do not
    // decide, both being no. 3 of the table of liturgical days. It is the only guidance of the Holy See on this
    // case, so it is extrapolated to the later coincidences (2033 and 2044, then 2101):
    //
    // - the Sacred Heart is celebrated on that day, and the Nativity of St John the Baptist is anticipated to the
    //   day before (Thursday 23 June 2022), instead of being transferred to the day after;
    // - where St John the Baptist is the patron of a nation, a diocese, a city or a religious community, the
    //   Nativity of St John the Baptist is celebrated on 24 June and the Sacred Heart the day before (23 June 2022).
    // The Holy See no longer publishes the text online; the bishops' conferences and the dioceses relay it.
    source:
      'Congregation for Divine Worship and the Discipline of the Sacraments, ruling on the coincidences of the ' +
      'liturgical year 2021-2022, as published by the Italian Episcopal Conference (Ufficio liturgico nazionale, ' +
      '20 August 2021): https://liturgico.chiesacattolica.it/calendario-liturgico-2021-2022coincidenze-particolari/ ' +
      '(also published by the dioceses, e.g. Teano-Calvi: ' +
      'https://www.diocesiteanocalvi.it/wp-content/uploads/sites/2/2022/06/2022-06-21-Notifica-ULD-Coincidenze-Anno-Liturgico.pdf)',
    ids: ['most_sacred_heart_of_jesus', 'nativity_of_john_the_baptist'],
    settle: (sacredHeart, baptist) =>
      isSolemnityOfAPatron(baptist)
        ? { kept: baptist, moved: sacredHeart, offset: -1 }
        : { kept: sacredHeart, moved: baptist, offset: -1 },
  },
];

/**
 * Settle the coincidences ruled by the Holy See (see `COINCIDENCES`).
 */
const settleCoincidences = (
  date: string,
  days: readonly LiturgicalDay<Roman1969Vocabulary>[]
): { days: LiturgicalDay<Roman1969Vocabulary>[]; transfers: OccurrenceTransfer<Roman1969Vocabulary>[] } =>
  COINCIDENCES.reduce(
    (acc, { ids, settle }) => {
      const first = acc.days.find((d) => d.id === ids[0]);
      const second = acc.days.find((d) => d.id === ids[1]);
      if (!first || !second) return acc;

      const { kept, moved, offset } = settle(first, second);
      return {
        days: [kept, ...acc.days.filter((d) => d !== kept && d !== moved)],
        transfers: [...acc.transfers, { date: shiftDate(date, offset), day: moved }],
      };
    },
    { days: [...days], transfers: [] as OccurrenceTransfer<Roman1969Vocabulary>[] }
  );

/**
 * A solemnity that a particular calendar keeps on its date when it falls on a Sunday that would impede it
 * (UNLY nos. 5 and 59), by an indult of the Holy See. The Sunday is not celebrated that year, as with any other
 * celebration omitted by UNLY no. 60.
 */
interface SundayException {
  /** The documents that authorise the exception. */
  readonly source: string;
  /** Whether the solemnity is the one the indult is given for, in the calendar of the day. */
  readonly keeps: (solemnity: LiturgicalDay<Roman1969Vocabulary>) => boolean;
  /** Whether the Sunday is one of those the indult covers. */
  readonly over: (sunday: LiturgicalDay<Roman1969Vocabulary>) => boolean;
}

const SUNDAY_EXCEPTIONS: readonly SundayException[] = [
  {
    // Our Lady of Guadalupe in Mexico (12 December) when it is a Sunday of Advent. On 17 January 2013 the
    // Congregation for Divine Worship, "por instrucción del Santo Padre", authorised the Mexican Episcopal
    // Conference to dispense "en todos los años en que acontezca esta coincidencia", and the Conference decreed
    // it on 20 September 2021 for 12 December 2021. The Sunday gives its second reading and its collect (and
    // the intention of its prayer of the faithful) to the Mass of Our Lady, which romcal does not show apart.
    // The text of the decree and the letter of the Congregation are not published online: the exception rests
    // on the press of the Church in Mexico, not on a primary source.
    source:
      'Congregation for Divine Worship and the Discipline of the Sacraments, 17 January 2013 (as reported by ' +
      'Desde la Fe, the weekly of the Archdiocese of Mexico, ' +
      'https://desdelafe.mx/noticias/iglesia-en-mexico/pese-a-ser-domingo-de-adviento-la-virgen-de-guadalupe-celebrara-su-dia/ ' +
      'and by ACI Prensa on the decree of the Mexican Episcopal Conference of 20 September 2021, ' +
      'https://www.aciprensa.com/noticias/89892/mexico-celebrara-a-la-virgen-de-guadalupe-en-el-domingo-de-la-alegria)',
    // Only Mexico gives the solemnity of the principal patron to Our Lady of Guadalupe.
    keeps: (day) =>
      day.id === 'our_lady_of_guadalupe' && day.precedence === Precedences.ProperSolemnity_PrincipalPatron_4a,
    over: (sunday) => sunday.seasons.includes(Season.Advent),
  },
  {
    // St Patrick in Ireland (17 March) when it is a Sunday of Lent, other than Palm Sunday (which UNLY no. 5
    // does not count among the Sundays that impede a solemnity). The Irish bishops asked the Holy See in 2019
    // not to apply the rule, and it agreed; the solemnity was kept on Sunday 17 March 2019 and again on
    // Sunday 17 March 2024, with no mention of a new request. No standing indult is published: the exception
    // rests on third-party reports and on statements of the Irish bishops, not on a decree of the Holy See, and
    // is applied in every year because the Irish calendar is reported to keep it "always", even on a Sunday.
    source:
      'Universalis, St Patrick in Ireland 2019 (the Vatican agreed to the request of the Irish bishops), ' +
      'https://blog.universalis.com/2019/03/13/st-patrick-in-ireland-2019/; ' +
      'Vatican News on the statement of the Irish Catholic Bishops\' Conference, March 2019, ' +
      'https://www.vaticannews.va/en/pope/news/2019-03/irish-bishops-conclude-general-meeting.html; ' +
      'Aleteia, 10 March 2024, ' +
      'https://aleteia.org/2024/03/10/what-happens-when-st-patricks-day-falls-on-a-sunday; ' +
      'Irish Catholic Bishops\' Conference, statement of 6 March 2024, ' +
      'https://www.catholicbishops.ie/2024/03/06/statement-of-the-spring-2024-general-meeting-of-the-irish-catholic-bishops-conference/',
    // Australia, England, Scotland and New Zealand keep the general rule: only the patron of Ireland is told by
    // the title.
    keeps: (day) => day.id === 'patrick_of_ireland_bishop' && day.titles.includes(PatronTitle.PatronOfIreland),
    over: (sunday) => sunday.seasons.includes(Season.Lent),
  },
];

/**
 * Keep a solemnity on its date over a Sunday, where an indult allows it (see `SUNDAY_EXCEPTIONS`).
 */
const keepOverSunday = (
  days: LiturgicalDay<Roman1969Vocabulary>[]
): LiturgicalDay<Roman1969Vocabulary>[] => {
  const [first, ...others] = days;
  if (!first || !isSundayTransferringToMonday(first)) return days;

  const kept = others.find((day) => SUNDAY_EXCEPTIONS.some(({ keeps, over }) => keeps(day) && over(first)));
  return kept ? [kept, ...others.filter((day) => day !== kept)] : days;
};

const resolveMemorialCoincidence = (
  days: LiturgicalDay<Roman1969Vocabulary>[]
): LiturgicalDay<Roman1969Vocabulary>[] => {
  if (days[0]?.rank !== Ranks.Memorial || days[0].isOptional) return days;

  const memorials = days.filter((day) => day.rank === Ranks.Memorial && !day.isOptional);
  if (memorials.length < 2) return days;

  const prevailing = memorials.filter((day) => day.memorialCoincidence === 'prevails');
  const triggers = memorials.filter((day) => day.memorialCoincidence === 'makeAllOptional');
  if (!prevailing.length && !triggers.length) return days;

  const others = days.filter((day) => !memorials.includes(day));
  // Use the identifier only to order equivalent options for display.
  const byId = (a: LiturgicalDay<Roman1969Vocabulary>, b: LiturgicalDay<Roman1969Vocabulary>): number => {
    if (a.id === b.id) return 0;
    return a.id < b.id ? -1 : 1;
  };
  let options: LiturgicalDay<Roman1969Vocabulary>[];
  if (prevailing.length) {
    // The input order can favour allowSimilarRankItems over the table of precedence.
    const best = Math.min(...prevailing.map((day) => precedenceIndex(day.precedence)));
    options = prevailing.filter((day) => precedenceIndex(day.precedence) === best);
    if (options.length === 1) return [...options, ...others];

    // By convention, only the tied winners become optional.
    options.sort(byId);
  } else {
    // List the memorials that call for the change first.
    options = [...triggers.sort(byId), ...memorials.filter((day) => !triggers.includes(day))];
  }

  const weekday = others.find((day) => day.precedence === Precedences.Weekday_13);
  if (!weekday) throw new Error(`Resolving optional memorials on ${days[0].date} requires the weekday.`);

  return [
    weekday,
    ...options.map((day) => asOptionalOccurrence(day, Ranks.OptionalMemorial, Precedences.OptionalMemorial_12)),
    ...others.filter((day) => day !== weekday),
  ];
};

/**
 * Keep / drop when several celebrations land on one date (UNLY nn. 14, 16, 19, 28, 59).
 *
 * Losers are omitted or kept as optionals on the same date, except the solemnities, which
 * are transferred to the closest available day (UNLY #60).
 */
const resolveOccurrences = (
  input: OccurrenceInput<Roman1969Vocabulary> | CalendarOccurrenceInput<Roman1969Vocabulary>
): OccurrenceOutcome<Roman1969Vocabulary> => {
  // A standalone call resolves only the days supplied by the caller.
  const context = 'dayOn' in input && 'exceptionOf' in input ? input : undefined;
  const { date, days } = input;
  const settled: ReturnType<typeof settleCoincidences> = context
    ? settleCoincidences(date, days)
    : { days: [...days], transfers: [] };
  const { transfers } = settled;
  let dates = context ? keepOverSunday(settled.days) : settled.days;

  // Check a proposed destination against the celebration already entitled to it (UNLY no. 60).
  // An incoming candidate must not displace even a lower feast or an equal solemnity.
  const candidates = new Map<LiturgicalDay<Roman1969Vocabulary>, TransferSearch>();
  if (
    context && dates[1] && !dates[1].isOptional &&
    precedenceIndex(dates[1].precedence) <= LAST_PRECEDENCE_OF_NOS_1_TO_8
  ) {
    for (const day of dates) {
      const search = searchIfBlocked(day, context);
      if (search) candidates.set(day, search);
    }
    const holder = dates.find((day) => !day.isOptional && !candidates.has(day));
    if (holder && candidates.has(dates[0]) && precedenceIndex(holder.precedence) <= LAST_PRECEDENCE_OF_NOS_1_TO_8) {
      dates = [holder, ...dates.filter((day) => day !== holder)];
    }
  }

  // Exception the Thursday within the Holy Week, this day contain 2 liturgical days, i.e.:
  //
  // - The weekday of Holy Thursday and the season of Lent is finishing just before the
  //   mass of the Lord’s Supper memorial.
  //   UNLY #28. The forty days of Lent run from Ash Wednesday up to but excluding the Mass of
  //   the Lord’s Supper exclusive.
  //
  // - The Paschal Triduum starts from the mass of the Lord’s Supper memorial.
  //   UNLY #19. The Paschal Triduum of the Passion and Resurrection of the Lord begins with the
  //   evening Mass of the Lord’s Supper, has its centre in the Easter Vigil, and closes with
  //   Vespers (Evening Prayer) of the Sunday of the Resurrection.
  //
  // These 2 liturgical day entities needs to be separated, because they do not have the same
  // metadata: different liturgical colors, seasons, rank, precedence...
  // The mass (Chrismal Mass on Holy Thursday, and the Mass the Lord’s Supper the evening), as
  // well as the liturgy of the hours are also different.
  let thursdayOfTheLordsSupper: LiturgicalDay<Roman1969Vocabulary> | undefined;
  if (dates[0]?.id === 'thursday_of_the_lords_supper') {
    thursdayOfTheLordsSupper = dates.shift();
  }

  // - The first item in the array correspond to the Liturgical Day that take precedence.
  // - When multiple LiturgicalDay objects are output the same day, it means that all other
  //   object after the first LiturgicalDay object in the array are optionals.
  //
  // UNLY #14:
  // Memorials are either obligatory or optional; their observance is integrated into the celebration
  // of the occurring weekday in accordance with the norms set forth in the General Instruction of the Roman
  // Missal and of the Liturgy of the Hours.
  // Obligatory Memorials which fall on weekdays of Lent may only be celebrated as Optional
  // Memorials.
  // If several Optional Memorials are inscribed in the Calendar on the same day, only one may be
  // celebrated, the others being omitted.
  dates = resolveMemorialCoincidence(dates);
  const defaultLiturgicalDay = dates[0];
  if (!defaultLiturgicalDay) {
    return { onDate: thursdayOfTheLordsSupper ? [thursdayOfTheLordsSupper] : [], transfers };
  }

  // UNLY #60: "If several celebrations fall on the same day, the one that holds the highest rank
  // according to the preceding Table of Liturgical Days is observed. But a solemnity impeded by a
  // liturgical day that takes precedence over it should be transferred to the closest day not listed
  // in nos. 1-8 in the table of precedence; the rule of no. 5 remains in effect. Other celebrations
  // are omitted that year."
  // UNLY #5: "the Sundays of Advent, Lent and Easter have precedence over all Feasts of the Lord and
  // over all Solemnities. In fact, Solemnities occurring on these Sundays are transferred to the
  // following Monday unless they occur on Palm Sunday or on Sunday of the Lord's Resurrection."
  // Source: Universal Norms on the Liturgical Year and the General Roman Calendar (Normae universales
  // de anno liturgico et de calendario), nos. 5 and 60, approved by Paul VI, motu proprio Mysterii Paschalis,
  // 14 February 1969, https://www.vatican.va/content/paul-vi/en/motu_proprio/documents/hf_p-vi_motu-proprio_19690214_mysterii-paschalis.html;
  // English text of the current edition: Catholic Bishops' Conference of England and Wales, Liturgy Office,
  // https://www.liturgyoffice.org/Calendar/Info/GNLY.pdf.
  // Without a specific transfer rule or a Sunday under no. 5, search both sides of the date.
  if (context) {
    const impeded = dates.slice(1).filter((d) => d.rank === Ranks.Solemnity && !d.isOptional);
    dates = [defaultLiturgicalDay, ...dates.slice(1).filter((d) => !impeded.includes(d))];

    const taken = new Set(transfers.map((transfer) => transfer.date));
    // A search from the original Sunday must skip the Monday we are resolving.
    taken.add(date);
    const search: TransferSearch = {
      from: date,
      direction: isSundayTransferringToMonday(defaultLiturgicalDay) ? 'following' : 'nearest',
    };
    impeded.forEach((day) => {
      const target = closestAvailableDate(candidates.get(day) ?? search, context.dayOn, taken);
      if (target === undefined) return;
      taken.add(target.date);
      transfers.push({ ...target, day });
    });
  }

  let optionalMemorials: LiturgicalDay<Roman1969Vocabulary>[] = [];

  // If the current day is:
  //
  // - a privileged weekday (UNLY #59 9):
  //     - a weekdays of Advent from December 17 up to and including December 24;
  //     - a days within the Octave of Christmas;
  //     - a weekdays of Lent (except Ash Wednesday and all weekdays of the Holy Week, UNLY #16 a).
  //
  // - a weekday (UNLY #59 13).
  //
  // [1] Output Optional Memorials, which, however, may be celebrated, in the special manner
  //     described in the General Instruction of the Roman Missal (see below, GIRM #355)
  //     and of the Liturgy of the Hours, even on the days listed in UNLY #59 9.
  //
  // [2] If the current day is a privileged weekday (UNLY #59 9),
  //       todo: set a "massIsCelebrated: false" flag on available memorial LiturgicalDay objects.
  //     According to the GIRM #355 (see below), the mass of the optional memorials are not celebrated.
  //     However the memorial can be commemorate, and the Collect may be taken.
  //
  // On Optional Memorials: (GIRM #355)
  // a. On the weekdays of Advent from 17 December to 24 December, on days within
  //    the Octave of the Nativity of the Lord, and on the weekdays of Lent, except Ash
  //    Wednesday and during Holy Week, the Mass texts for the current liturgical day
  //    are used; but the Collect may be taken from a Memorial which happens to be
  //    inscribed in the General Calendar for that day, except on Ash Wednesday and
  //    during Holy Week. On weekdays of Easter Time, Memorials of Saints may rightly
  //    be celebrated in full.
  // b. On weekdays of Advent before 17 December, on weekdays of Christmas Time
  //    from 2 January, and on weekdays of Easter Time, one of the following may be
  //    chosen: either the Mass of the weekday, or the Mass of the Saint or of one of the
  //    Saints whose Memorial is observed, or the Mass of any Saint inscribed in the
  //    Martyrology for that day.
  // c. On weekdays in Ordinary Time, there may be chosen either the Mass of the
  //    weekday, or the Mass of an Optional Memorial which happens to occur on that
  //    day, or the Mass of any Saint inscribed in the Martyrology for that day, or a Mass
  //    for Various Needs, or a Votive Mass.
  if (
    (defaultLiturgicalDay.precedence === Precedences.PrivilegedWeekday_9 ||
      defaultLiturgicalDay.precedence === Precedences.Weekday_13) &&
    !defaultLiturgicalDay.periods.includes(Period.HolyWeek)
  ) {
    optionalMemorials = optionalMemorials.concat(
      dates
        .slice(1)
        .filter(
          (d) =>
            [
              Precedences.GeneralMemorial_10,
              Precedences.ProperMemorial_SecondPatron_11a,
              Precedences.ProperMemorial_11b,
              Precedences.OptionalMemorial_12,
            ].some((p) => p === d.precedence) || d.isOptional
        )
        .map((d) => {
          if (d.isOptional) return d;
          // Standalone callers can supply frozen days or resolve the same input more than once.
          if (!context) return asOptionalOccurrence(d);
          d.isOptional = true;
          return d;
        })
    );
  }

  // If the default liturgical day is marked as allowing similar rank types (allowSimilarRankItems: true),
  // keep the next liturgical(s) day(s) from the list that have also this option enabled,
  // and finally the one that have the same rank type.
  // Note: all sibling items are already sorted by precedence (higher first),
  // so the next items have always the same or a lower precedence type.
  // For example, Toulouse also allows St Anthony of Padua on the memorial of St Aventin.
  if (defaultLiturgicalDay.allowSimilarRankItems && dates.length > 1) {
    const checkNextItems = (d: LiturgicalDay<Roman1969Vocabulary>): boolean =>
      d.rank === defaultLiturgicalDay.rank &&
      d.precedence !== Precedences.OptionalMemorial_12 &&
      !optionalMemorials.map((om) => om.id).includes(d.id);

    const nextAllowingSimilarItems = dates.slice(1).filter((d) => d.allowSimilarRankItems && checkNextItems(d));
    optionalMemorials = [...optionalMemorials, ...nextAllowingSimilarItems];

    const nextItem = dates.slice(1).find((d) => !d.allowSimilarRankItems && checkNextItems(d));
    if (nextItem) optionalMemorials.push(nextItem);
  }

  // Also keep liturgical days marked as optional, whatever their precedence type
  // compared to the default liturgical day:
  // - a higher one, e.g. the dedication of consecrated Churches, an optional solemnity,
  //   when it falls on a Sunday in Ordinary Time (it is always a Sunday in Poland);
  // - a similar or lower one, e.g. the Sunday after Lunar New Year's Day (Hong Kong),
  //   an optional memorial that always falls on a Sunday.
  // Optional days are sorted after the default liturgical day by the calendar engine,
  // whatever their precedence, so they are never the default liturgical day themselves.
  if (dates.length > 1) {
    const optionalDayIds = optionalMemorials.map((d) => d.id);
    optionalMemorials = optionalMemorials.concat(
      dates.slice(1).filter((d) => d.isOptional && !optionalDayIds.includes(d.id))
    );
  }

  return {
    onDate: [
      defaultLiturgicalDay,
      ...optionalMemorials,
      ...(thursdayOfTheLordsSupper ? [thursdayOfTheLordsSupper] : []),
    ],
    transfers,
  };
};

export const Unly1969Rubrics: Rubrics<Roman1969Vocabulary> = {
  source: {
    title: 'Universal Norms on the Liturgical Year and the General Roman Calendar',
    titleLatin: 'Normae universales de anno liturgico et de Calendario',
    year: 1969,
    promulgatedBy: 'Paul VI, motu proprio Mysterii Paschalis',
    abbreviation: 'UNLY',
    primaryLocus: 'n. 59',
  },
  periodsOf,
  precedences: PRECEDENCES,
  // UNLY no. 59: a memorial never takes precedence over a day of a higher category.
  precedenceFirst: true,
  // Only the memorials allow similar rank items (the proper memorial of Saint Aventin on 13 June).
  similarRankItemRanks: [Ranks.Memorial, Ranks.OptionalMemorial],
  rankOf,
  resolveOccurrences,
  seasons: {
    firstSeason: Season.Advent,
    lastSeason: Season.OrdinaryTime,
    numbering,
  },
};
