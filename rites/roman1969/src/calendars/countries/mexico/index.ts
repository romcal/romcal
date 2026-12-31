import { ProperCycles, Precedences, Inputs, ParticularConfig } from '@internal/generator';
import { CalendarDef } from '@internal/rite-roman1969/calendar-def';
import { Americas } from '@internal/rite-roman1969/calendars/regions/americas';

export class Mexico extends CalendarDef {
  ParentCalendars = [Americas];

  // The complementary norm of the Mexican Episcopal Conference to canon 1246 § 2 (promulgated in
  // 1994) transfers Epiphany to the Sunday between 2 and 8 January and the Ascension to the
  // following Sunday, and keeps Corpus Christi on the Thursday after Trinity Sunday as a holy day
  // of obligation.
  particularConfig: ParticularConfig = {
    epiphanyOnSunday: true, // src: https://cem.org.mx/wp-content/uploads/2022/04/Normas-CEM-a-luz-del-Nuevo-CDC-2.docx.pdf#page=17
    ascensionOnSunday: true, // src: https://cem.org.mx/wp-content/uploads/2022/04/Normas-CEM-a-luz-del-Nuevo-CDC-2.docx.pdf#page=17
    corpusChristiOnSunday: false, // src: https://cem.org.mx/wp-content/uploads/2022/04/Normas-CEM-a-luz-del-Nuevo-CDC-2.docx.pdf#page=17
  };

  inputs: Inputs = {
    // Besides Sundays, the holy days of obligation in Mexico are 1 January, 12 December (Our Lady
    // of Guadalupe), 25 December and Corpus Christi. The norm states that the Immaculate
    // Conception, St Joseph, Sts Peter and Paul, the Assumption and All Saints are not.
    // src: https://cem.org.mx/wp-content/uploads/2022/04/Normas-CEM-a-luz-del-Nuevo-CDC-2.docx.pdf#page=17
    joseph_spouse_of_mary: { isHolyDayOfObligation: false },
    peter_and_paul_apostles: { isHolyDayOfObligation: false },
    assumption_of_the_blessed_virgin_mary: { isHolyDayOfObligation: false },
    all_saints: { isHolyDayOfObligation: false },
    immaculate_conception_of_the_blessed_virgin_mary: { isHolyDayOfObligation: false },

    philip_of_jesus_de_las_casas_martyr: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { month: 2, date: 5 },
    },

    sebastian_de_aparicio_religious: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 2, date: 25 },
    },

    maria_guadalupe_garcia_zavala_virgin: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 4, date: 27 },
    },

    finding_of_the_holy_cross: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { month: 5, date: 3 },
    },

    philip_and_james_apostles: {
      dateDef: { month: 5, date: 4 },
    },

    isidore_the_farmer: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 5, date: 15 },
    },

    john_nepomucene_priest: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 5, date: 16 },
    },

    christopher_magallanes_priest_and_companions_martyrs: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 5, date: 21 },
    },

    our_lady_of_perpetual_help: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 6, date: 27 },
    },

    our_lady_refuge_of_sinners: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 7, date: 4 },
    },

    mary_of_jesus_in_the_blessed_sacrament_venegas_de_la_torre_virgin: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 7, date: 30 },
    },

    bartholomew_dias_laurel_religious: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 8, date: 16 },
    },

    peter_de_zuniga_and_louis_flores_priests: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 8, date: 16 },
      martyrology: ['peter_de_zuniga_priest', 'louis_flores_priest'],
    },

    junipero_serra_priest: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 8, date: 26 },
    },

    rose_of_lima_virgin: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { month: 8, date: 30 },
    },

    jose_maria_de_yermo_y_parres_priest: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 9, date: 19 },
    },

    our_lady_of_mercy: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 9, date: 24 },
    },

    raphael_guizar_y_valencia_bishop: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { month: 10, date: 24 },
    },

    miguel_agustin_pro_priest: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 11, date: 23 },
    },

    juan_diego_cuauhtlatoatzin: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 12, date: 9 },
    },

    // src (holy day of obligation): https://cem.org.mx/wp-content/uploads/2022/04/Normas-CEM-a-luz-del-Nuevo-CDC-2.docx.pdf#page=17
    our_lady_of_guadalupe: {
      precedence: Precedences.ProperSolemnity_PrincipalPatron_4a,
      isHolyDayOfObligation: true,
    },

    our_lord_jesus_christ_the_eternal_high_priest: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { dateFn: 'pentecostSunday', addDay: 4 },
      properCycle: ProperCycles.ProperOfTime,
    },
  };
}
