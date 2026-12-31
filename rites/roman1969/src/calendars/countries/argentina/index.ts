import { ProperCycles, PatronTitle, Precedences, Inputs, ParticularConfig } from '@internal/generator';
import { CalendarDef } from '@internal/rite-roman1969/calendar-def';
import { Americas } from '@internal/rite-roman1969/calendars/regions/americas';

export class Argentina extends CalendarDef {
  ParentCalendars = [Americas];

  // In 2026 the diocesan calendar of Quilmes, which follows the national calendar, keeps Epiphany
  // on Tuesday 6 January and celebrates the Ascension on Sunday 17 May and Corpus Christi on
  // Sunday 7 June.
  particularConfig: ParticularConfig = {
    epiphanyOnSunday: false, // src: https://obisquil.org.ar/wp-content/uploads/2026/01/Calendario_2026.pdf#page=2
    ascensionOnSunday: true, // src: https://obisquil.org.ar/wp-content/uploads/2026/01/Calendario_2026.pdf#page=6
    corpusChristiOnSunday: true, // src: https://obisquil.org.ar/wp-content/uploads/2026/01/Calendario_2026.pdf#page=7
  };

  inputs: Inputs = {
    // Argentina has four holy days of obligation besides Sundays: 1 January, 15 August, 8 December
    // and 25 December (AICA, the news agency of the Argentine Episcopal Conference, 7 December 2018).
    // Epiphany stays on 6 January without the obligation.
    // src: https://aica.org/noticia-fiestas-en-la-argentina-por-inmaculada-concepcin-de-virgen-mara
    epiphany_of_the_lord: { isHolyDayOfObligation: false },
    joseph_spouse_of_mary: { isHolyDayOfObligation: false },
    peter_and_paul_apostles: { isHolyDayOfObligation: false },
    all_saints: { isHolyDayOfObligation: false },

    laura_vicuna_virgin: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 1, date: 22 },
    },

    our_lady_queen_of_peace: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 1, date: 24 },
    },

    turibius_of_mogrovejo_bishop: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { month: 4, date: 27 },
    },

    our_lady_of_lujan: {
      customLocaleId: 'our_lady_of_lujan_patroness_of_argentina',
      precedence: Precedences.ProperSolemnity_PrincipalPatron_4a,
      dateDef: { month: 5, date: 8 },
      titles: { append: [PatronTitle.PatronessOfArgentina] },
    },

    isidore_the_farmer: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 5, date: 15 },
    },

    luigi_orione_priest: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 5, date: 16 },
    },

    our_lady_of_itati: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 7, date: 9 },
    },

    augustine_zhao_rong_priest_and_companions_martyrs: {
      dateDef: { month: 7, date: 10 },
    },

    our_lady_of_mount_carmel: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 7, date: 16 },
    },

    sharbel_makhluf_priest: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 7, date: 23 },
    },

    francis_solanus_priest: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 7, date: 24 },
    },

    roch_of_montpellier: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 8, date: 16 },
    },

    zepherin_namuncura: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 8, date: 26 },
    },

    rose_of_lima_virgin: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { month: 8, date: 30 },
    },

    our_lady_of_mercy: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 9, date: 24 },
    },

    benedict_of_jesus_valdivielso_saez_religious: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 10, date: 9 },
    },

    our_lady_of_the_pillar: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 10, date: 12 },
    },

    roch_gonzalez_alphonsus_rodriguez_and_john_del_castillo_priests: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 11, date: 17 },
      martyrology: ['roch_gonzalez_priest', 'alphonsus_rodriguez_priest', 'john_del_castillo_priest'],
    },

    elizabeth_of_hungary_religious: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 11, date: 18 },
    },

    our_lady_of_the_valley: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { dateFn: 'divineMercySunday', addDay: 6 },
      properCycle: ProperCycles.ProperOfTime,
    },
  };
}
