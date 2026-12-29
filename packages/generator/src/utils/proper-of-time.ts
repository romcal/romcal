import { PROPER_OF_TIME_NAME } from '../constants/general-calendar-names';
import type { LiturgicalDayDef } from '../models/liturgical-day-def';

/**
 * The first input records the original calendar even when a local override
 * leaves every value unchanged and adds nothing to fromExtendedCalendars.
 */
export const isFromProperOfTime = (def: Pick<LiturgicalDayDef, 'fromCalendarId' | 'input'>): boolean =>
  def.fromCalendarId === PROPER_OF_TIME_NAME || def.input?.[0]?.fromCalendarId === PROPER_OF_TIME_NAME;
