import { ProperCycles, Precedences, Inputs } from '@internal/generator';
import { CalendarDef } from '@internal/rite-roman1969/calendar-def';
import { Europe } from '@internal/rite-roman1969/calendars/regions/europe';

export class Sweden extends CalendarDef {
  ParentCalendars = [Europe];

  inputs: Inputs = {
    elizabeth_hesselblad_religious: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 6, date: 4 },
    },

    our_lord_jesus_christ_the_eternal_high_priest: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { dateFn: 'pentecostSunday', addDay: 4 },
      properCycle: ProperCycles.ProperOfTime,
    },
  };
}
