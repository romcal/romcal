import { Precedences, Inputs } from '@internal/generator';
import { CalendarDef } from '@internal/rite-roman1969/calendar-def';
import { Europe } from '@internal/rite-roman1969/calendars/regions/europe';

export class Slovenia extends CalendarDef {
  ParentCalendars = [Europe];

  inputs: Inputs = {
    john_nepomucene_priest: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 5, date: 16 },
    },
  };
}
