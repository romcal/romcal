import { Precedences, Inputs } from '@internal/generator';
import { CalendarDef } from '@internal/rite-roman1969/calendar-def';
import { Europe } from '@internal/rite-roman1969/calendars/regions/europe';

export class Romania extends CalendarDef {
  ParentCalendars = [Europe];

  inputs: Inputs = {
    john_cassian_priest: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 2, date: 28 },
    },

    vladimir_ghika_priest: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 5, date: 16 },
    },
  };
}
