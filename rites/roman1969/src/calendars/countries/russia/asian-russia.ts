import { CalendarDef } from '@internal/rite-roman1969/calendar-def';
import { Asia } from '@internal/rite-roman1969/calendars/regions/asia';

import { Russia } from '.';

export class AsianRussia extends CalendarDef {
  ParentCalendars = [Asia, Russia];
}
