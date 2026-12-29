import { ProperCycles, PatronTitle, Title, Precedences, Inputs, ParticularConfig } from '@internal/generator';
import { CalendarDef } from '@internal/rite-roman1969/calendar-def';

export class Australia extends CalendarDef {
  // In Australia, the only holy days of obligation besides Sundays are Christmas and the Assumption
  // (Australian Catholic Bishops Conference, May 2001). Where the Epiphany, the Ascension and the Most Holy Body
  // and Blood of Christ are not holy days of obligation, they are assigned to a Sunday (GNLY 7).
  // src:
  // - https://brisbanecatholic.org.au/life/holy-days-of-obligation/
  // - General Norms for the Liturgical Year and the Calendar (1969), no. 7:
  //   https://www.catholicculture.org/culture/library/view.cfm?id=10842
  particularConfig: ParticularConfig = {
    epiphanyOnSunday: true,
    ascensionOnSunday: true,
    corpusChristiOnSunday: true,
  };

  inputs: Inputs = {
    patrick_of_ireland_bishop: {
      precedence: Precedences.ProperSolemnity_PrincipalPatron_4a,
      dateDef: { month: 3, date: 17 },
    },

    louis_grignion_de_montfort_priest: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 4, date: 27 },
    },

    peter_chanel_priest: {
      customLocaleId: 'peter_chanel_priest_patron_of_oceania',
      precedence: Precedences.ProperMemorial_11b,
      martyrology: ['peter_chanel_priest'],
      titles: [Title.ProtoMartyrOfOceania, PatronTitle.PatronOfOceania],
    },

    our_lady_help_of_christians: {
      precedence: Precedences.ProperSolemnity_PrincipalPatron_4a,
      dateDef: { month: 5, date: 24 },
      // A solemnity impeded by a liturgical day that takes precedence over it is transferred to the closest day
      // not listed under nos. 1-8 of the Table of Liturgical Days (GNLY 60). When 24 May is a Sunday, it is always
      // a Sunday of Easter, the Ascension, Pentecost, the Most Holy Trinity or the Most Holy Body and Blood of Christ,
      // so the closest such day is the Monday.
      // src: General Norms for the Liturgical Year and the Calendar (1969), no. 60:
      // https://www.catholicculture.org/culture/library/view.cfm?id=10842
      dateExceptions: {
        ifIsDayOfWeek: 0, // if is a Sunday
        setDate: { addDay: 1 },
      },
    },

    peter_to_rot_martyr: {
      precedence: Precedences.OptionalMemorial_12,
      dateDef: { month: 7, date: 7 },
    },

    mary_of_the_cross_mackillop_virgin: {
      precedence: Precedences.ProperSolemnity_PrincipalPatron_4a,
      dateDef: { month: 8, date: 8 },
    },

    our_lord_jesus_christ_the_eternal_high_priest: {
      precedence: Precedences.ProperFeast_8f,
      dateDef: { dateFn: 'pentecostSunday', addDay: 4 },
      properCycle: ProperCycles.ProperOfTime,
    },
  };
}
