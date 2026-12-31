import { ProperCycles, PatronTitle, Precedences, Inputs, ParticularConfig } from '@internal/generator';
import { CalendarDef } from '@internal/rite-roman1969/calendar-def';
import { Europe } from '@internal/rite-roman1969/calendars/regions/europe';

export class Spain extends CalendarDef {
  ParentCalendars = [Europe];

  // Epiphany is a holy day of obligation on 6 January. In 2025 the Ascension was celebrated on
  // Sunday 1 June and Corpus Christi on Sunday 22 June. Some dioceses keep Corpus Christi on its
  // Thursday by local custom; that belongs to their diocesan calendars.
  particularConfig: ParticularConfig = {
    epiphanyOnSunday: false, // src: https://www.archisevilla.org/fiestas-de-precepto-y-movibles-en-2025/
    ascensionOnSunday: true, // src: https://www.archisevilla.org/fiestas-de-precepto-y-movibles-en-2025/
    corpusChristiOnSunday: true, // src: https://www.archisevilla.org/fiestas-de-precepto-y-movibles-en-2025/
  };

  inputs: Inputs = {
    // The holy days of obligation common to all of Spain, besides Sundays, are 1 January,
    // 6 January, 19 March, 25 July (St James), 15 August, 1 November, 8 December and 25 December.
    // Sts Peter and Paul is not one of them.
    // src:
    // - https://www.archisevilla.org/fiestas-de-precepto-y-movibles-en-2025/
    // - https://diocesismalaga.es/conferencia-episcopal-espanola/2013062704/fiestas-de-precepto/
    peter_and_paul_apostles: { isHolyDayOfObligation: false },

    eulogius_of_cordoba_bishop: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 1, date: 9 },
    },

    fructuosus_of_tarragona_bishop_and_augurius_of_tarragona_and_eulogius_of_tarragona_deacons_martyrs: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 1, date: 20 },
      martyrology: ['fructuosus_of_tarragona_bishop', 'augurius_of_tarragona_deacon', 'eulogius_of_tarragona_deacon'],
    },

    vincent_of_saragossa_deacon: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 1, date: 22 },
    },

    ildephonsus_of_toledo_bishop: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 1, date: 23 },
    },

    hermenegild_the_visigoths_martyr: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 4, date: 13 },
    },

    isidore_of_seville_bishop: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { month: 4, date: 26 },
    },

    john_of_avila_priest: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 5, date: 10 },
    },

    isidore_the_farmer: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 5, date: 15 },
    },

    paschal_baylon_religious: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 5, date: 17 },
    },

    joaquina_of_saint_francis_of_assisi_de_vedruna_religious: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 5, date: 22 },
    },

    ferdinand_iii_of_castile: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 5, date: 30 },
    },

    maria_micaela_of_the_blessed_sacrament_desmaisieres_virgin: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 6, date: 15 },
    },

    pelagius_of_cordoba_martyr: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 6, date: 26 },
    },

    our_lady_of_mount_carmel: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 7, date: 16 },
    },

    // src (holy day of obligation):
    // - https://www.archisevilla.org/fiestas-de-precepto-y-movibles-en-2025/
    // - https://diocesismalaga.es/conferencia-episcopal-espanola/2013062704/fiestas-de-precepto/
    james_apostle: {
      customLocaleId: 'james_apostle_patron_of_spain',
      precedence: Precedences.ProperSolemnity_PrincipalPatron_4a,
      titles: { append: [PatronTitle.PatronOfSpain] },
      isHolyDayOfObligation: true,
    },

    ezequiel_moreno_bishop: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 8, date: 19 },
    },

    teresa_of_jesus_jornet_ibars_virgin: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 8, date: 26 },
    },

    francis_borgia_priest: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 10, date: 3 },
    },

    thomas_of_villanova_bishop: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 10, date: 10 },
    },

    mary_soledad_torres_acosta_virgin: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 10, date: 11 },
    },

    our_lady_of_the_pillar: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { month: 10, date: 12 },
    },

    teresa_of_jesus_of_avila_virgin: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { month: 10, date: 15 },
    },

    peter_of_alcantara_priest: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 10, date: 19 },
    },

    // src: https://www.conferenciaepiscopal.es/wp-content/uploads/2024/11/CLP-2024-2025.pdf#page=334
    peter_poveda_and_innocent_of_mary_immaculate_canoura_priests_and_companions_martyrs: {
      precedence: Precedences.GeneralMemorial_10,
      dateDef: { month: 11, date: 6 },
    },

    leander_of_seville_bishop: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 11, date: 13 },
    },

    eulalia_of_merida_virgin: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 12, date: 10 },
    },

    john_of_the_cross_priest: {
      precedence: Precedences.ProperMemorial_11b,
      dateDef: { month: 12, date: 14 },
    },

    our_lord_jesus_christ_the_eternal_high_priest: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { dateFn: 'pentecostSunday', addDay: 4 },
      properCycle: ProperCycles.ProperOfTime,
    },
  };
}
