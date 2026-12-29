import { CalendarDef } from '@internal/rite-roman1969/calendar-def';
import { Europe } from '@internal/rite-roman1969/calendars/regions/europe';

import { Russia } from '.';

export class EuropeanRussia extends CalendarDef {
  ParentCalendars = [Europe, Russia];
}
