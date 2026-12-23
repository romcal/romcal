import { LiturgicalDay } from '../models/liturgical-day';

import { DatesProvider } from './dates';
import { DateDefException, LiturgicalDayTransfer } from './liturgical-day';
import { LiturgicalSources } from './liturgical-source';
import { Vocabulary } from './vocabulary';

/**
 * Everything a rite needs to number a day within its season.
 *
 * The engine supplies the raw material — where the day falls, which season it is in,
 * where that season begins and ends — and anything a definition declared for itself.
 * What it cannot supply is the arithmetic, because seasons are not all counted the
 * same way even within one rite: 1969 numbers Lent from the week of Ash Wednesday
 * rather than from its first Sunday, and counts late Ordinary Time backwards from the
 * end of the year.
 */
export interface SeasonNumberingInput<V extends Vocabulary = Vocabulary> {
  readonly date: Date;
  readonly dates: DatesProvider;
  readonly endOfSeason?: Date;
  readonly seasons: readonly V['season'][];
  readonly startOfSeason?: Date;
  /** Declared on the definition or inherited from the day it is based on. */
  readonly declaredDayOfSeason?: number;
  readonly declaredWeekOfSeason?: number;
}

export interface SeasonNumbering {
  readonly dayOfSeason: number;
  readonly weekOfSeason: number;
}

/**
 * A day of the Proper of Time, and where it fell, for working out its periods.
 *
 * Periods are the stretches that cut across seasons — the octaves, the days before
 * and after the Epiphany, the two halves of Ordinary Time. Most are settled in the
 * definition itself; the ones here are not, because they depend on where a movable
 * date landed in the year being generated.
 */
export interface PeriodInput<V extends Vocabulary = Vocabulary> {
  readonly date: Date;
  readonly dates: DatesProvider;
  readonly id: string;
  readonly seasons: readonly V['season'][];
}

/** How a rite divides and counts its year. */
export interface SeasonRules<V extends Vocabulary = Vocabulary> {
  /**
   * The seasons the liturgical year opens and closes with, used for the year
   * boundaries reported on every day.
   *
   * Naming them is what lets a rite have a different set of seasons entirely: 1969
   * ends in Ordinary Time, which 1962 does not have at all, ending instead in the
   * Time after Pentecost.
   */
  readonly firstSeason: V['season'];
  readonly lastSeason: V['season'];

  /** Where the day falls within its season. */
  readonly numbering: (input: SeasonNumberingInput<V>) => SeasonNumbering;
}

/**
 * Same-date celebrations already ordered by the rite's precedence list (optional last,
 * similar-rank bias preserved by the calendar before the policy runs).
 */
export interface OccurrenceInput<V extends Vocabulary = Vocabulary> {
  readonly date: string;
  readonly days: readonly LiturgicalDay<V>[];
}

/** Additional information available only while generating a calendar. */
export interface CalendarOccurrenceInput<V extends Vocabulary = Vocabulary> extends OccurrenceInput<V> {
  /** The last matching exception that moved this occurrence to its initial date. */
  readonly exceptionOf: (day: LiturgicalDay<V>) => DateDefException | undefined;

  /**
   * The celebration that holds another date, or `undefined` if the date is outside
   * the generated range or the rite kept no celebration there.
   *
   * A resolved date gives its first kept day. When resolving a date again, the engine
   * ignores its previous outgoing transfers. If one of them held the destination,
   * the engine treats that destination as unresolved.
   *
   * For an unresolved date the engine uses the first day in precedence order, including
   * transfers from other dates. A ruling that would keep a lower-ranked day only takes
   * effect when the rite resolves that date.
   */
  readonly dayOn: (date: string) => LiturgicalDay<V> | undefined;
}

/**
 * A day moved onto another date (e.g. 1962 forward transfer).
 *
 * `date` may be earlier or later than the date being resolved, but not the same: the calendar
 * throws otherwise. A date already resolved is resolved again with the transferred day.
 * A target outside the generated range is dropped.
 *
 * The engine rebuilds `day` onto `date` before the destination is resolved, so the
 * policy there sees that date and its calendar metadata (weekday, season, periods).
 */
export interface OccurrenceTransfer<V extends Vocabulary = Vocabulary> {
  readonly date: string;
  readonly day: LiturgicalDay<V>;
  /** Tied dates at this step. Another transfer may still take the alternative before the calendar settles. */
  readonly candidateDates?: LiturgicalDayTransfer['candidateDates'];
}

/**
 * What the rite keeps when several celebrations land on one date.
 *
 * Cross-date outcomes travel as `transfers`. The engine rebuilds a transferred day
 * onto its destination date, then that day joins the celebrations there before the
 * date is resolved, so the same policy decides whether it wins, stays beside the
 * winner, or moves on again.
 */
export interface OccurrenceOutcome<V extends Vocabulary = Vocabulary> {
  /** Days kept on this date, winner first. */
  readonly onDate: readonly LiturgicalDay<V>[];
  /** Transfers, forward or backward; omit or leave empty when none. */
  readonly transfers?: readonly OccurrenceTransfer<V>[];
}

/**
 * The rules of precedence a rite is celebrated under.
 *
 * The engine knows that some days outrank others and that a date can carry more than
 * one celebration. It does not know which days those are, how many classes there
 * are, or what happens to the ones that lose: those are the rubrics, and they differ
 * between the 1969 reform and the Rubricae of 1960 in ways that no single table can
 * express. A rite supplies this object; the engine asks it.
 *
 * Everything here is data or a pure function of the days on one date and, through
 * `CalendarOccurrenceInput.dayOn`, of what the other dates hold. A day that must move to another date
 * (1962's forward transfer, 1969's closest free date) is expressed by the outcome a
 * policy returns, not by reaching into the calendar.
 *
 * Each revision supplies its own table of precedences and says how that table is read
 * (`precedenceFirst`), so that a revision never depends on the rules of another.
 */
export interface Rubrics<V extends Vocabulary = Vocabulary> {
  /**
   * The document(s) these rubrics implement.
   *
   * Prefer one `LiturgicalSource`; use an array when the object rests on more than one
   * text.
   */
  readonly source: LiturgicalSources;

  /**
   * The precedence values this rite uses, most important first.
   *
   * Order is the whole content: the engine compares two days by their position in
   * this list and never interprets the values themselves. 1969 has the twenty-seven
   * categories of UNLY #59; 1962 has four classes and its commemorations.
   */
  readonly precedences: readonly V['precedence'][];

  /**
   * The rank a day of this precedence carries.
   *
   * Kept separate from the ordering because rank is what gets shown and translated,
   * and the two do not run in step: a 1969 weekday of Holy Week outranks most feasts
   * while still being a weekday.
   *
   * Takes the id as well, for the exceptions every rite turns out to have.
   */
  readonly rankOf: (precedence: V['precedence'], id: string) => V['rank'];

  /** How the year is divided, and how a day is numbered within its season. */
  readonly seasons: SeasonRules<V>;

  /**
   * Compare the precedences of two days of different ranks before `allowSimilarRankItems`, so that a
   * day allowing similar rank items (e.g. a memorial) never takes precedence over a day of a higher
   * rank (UNLY nos. 59 and 60); between two days of the same rank, the one allowing similar rank items
   * still comes first. When false, a day allowing similar rank items is sorted first whatever its
   * precedence, as the engine did before this option existed.
   *
   * Defaults to false for existing rites. Both 1969 (UNLY nos. 59 and 60) and 1962 (Rubricae 1960, §91) set it to true.
   */
  readonly precedenceFirst?: boolean;

  /**
   * With `precedenceFirst`, the ranks whose days can allow similar rank items: between two days of the same one of
   * these ranks (the memorials of 1969), the day allowing them comes first. For any other rank the flag has no
   * effect, because it would order a proper feast before a feast of the Lord that outranks a Sunday that outranks
   * that proper feast. Defaults to none.
   */
  readonly similarRankItemRanks?: readonly V['rank'][];

  /**
   * What to keep on a date when several celebrations occur, and what to transfer.
   *
   * Required: the engine has no default drop policy of its own.
   */
  readonly resolveOccurrences: (input: OccurrenceInput<V>) => OccurrenceOutcome<V>;

  /**
   * Periods to add to a day of the Proper of Time that can only be told from the
   * date it fell on.
   *
   * Prepended to whatever the definition already declares. A rite with no such
   * periods leaves this out.
   */
  readonly periodsOf?: (input: PeriodInput<V>) => readonly V['period'][];
}
