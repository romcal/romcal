import { CommonDefinition as Common, Precedences, Inputs } from '@internal/generator';
import { CalendarDef } from '@internal/rite-roman1969/calendar-def';
import { Africa } from '@internal/rite-roman1969/calendars/regions/africa';
import { NorthAfrica } from '@internal/rite-roman1969/calendars/regions/north-africa';

// src:
// - mr_fr_2021_ed3
// - https://en.wikipedia.org/wiki/Regional_Episcopal_Conference_of_North_Africa
// - https://en.wikipedia.org/wiki/Diocese_of_Constantine
export class Algeria_Constantine extends CalendarDef {
  ParentCalendars = [Africa, NorthAfrica];

  inputs: Inputs = {
    james_of_lambaesis_deacon_marian_of_lambaesis_lector_and_companions_martyrs: {
      precedence: Precedences.ProperMemorial_11b,
      commonsDef: Common.Martyrs,
    },
  };
}
