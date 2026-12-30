import { AsianRussia_En } from '@dist/rite-roman1969/bundles/asian-russia';
import { CzechRepublic_Cs } from '@dist/rite-roman1969/bundles/czech-republic';
import { England_En } from '@dist/rite-roman1969/bundles/england';
import { England_Westminster_En } from '@dist/rite-roman1969/bundles/england.westminster';
import { Europe_En } from '@dist/rite-roman1969/bundles/europe';
import { EuropeanRussia_En } from '@dist/rite-roman1969/bundles/european-russia';
import { France_Fr } from '@dist/rite-roman1969/bundles/france';
import { France_Creteil_Fr } from '@dist/rite-roman1969/bundles/france.creteil';
import { France_Nanterre_Fr } from '@dist/rite-roman1969/bundles/france.nanterre';
import { France_Paris_Fr } from '@dist/rite-roman1969/bundles/france.paris';
import { Germany_En } from '@dist/rite-roman1969/bundles/germany';
import { Hungary_En } from '@dist/rite-roman1969/bundles/hungary';
import { Ireland_En } from '@dist/rite-roman1969/bundles/ireland';
import { Malta_En } from '@dist/rite-roman1969/bundles/malta';
import { Mexico_Es } from '@dist/rite-roman1969/bundles/mexico';
import { Russia_En } from '@dist/rite-roman1969/bundles/russia';
import { Slovakia_Sk } from '@dist/rite-roman1969/bundles/slovakia';
import { Spain_Es } from '@dist/rite-roman1969/bundles/spain';
import { Wales_En } from '@dist/rite-roman1969/bundles/wales';
import { LiturgicalDay, Romcal } from '@internal/rite-roman1969';

const { Ranks, Periods, Precedences, getUtcDateFromString } = Romcal;

describe('Testing national calendar overrides', () => {
  describe('An optional celebration is available to be celebrated, in addition to the weekday', () => {
    let franceDates2021: LiturgicalDay[];
    let generalDates2020: LiturgicalDay[];
    let spainDates2020: LiturgicalDay[];

    beforeAll(async () => {
      franceDates2021 = Object.values(await new Romcal({ localizedCalendar: France_Fr }).generateCalendar(2021)).flat();
      generalDates2020 = Object.values(await new Romcal().generateCalendar(2020)).flat();
      spainDates2020 = Object.values(await new Romcal({ localizedCalendar: Spain_Es }).generateCalendar(2020)).flat();
    });

    test('The optional memory of the Most Holy Name of Jesus is available on the 3th of January, in addition to the weekday', () => {
      const dates = generalDates2020.filter((d) => d.date === '2020-01-03');
      expect(dates.length).toEqual(2);
    });
    test('However, if the 3th of January is a Sunday, the Solemnity of Epiphany of the Lord takes the precedence.', () => {
      const dates = franceDates2021.filter((d) => d.date === '2021-01-03');
      expect(dates.length).toEqual(1);
      expect(dates[0].id).toEqual('epiphany_of_the_lord');
    });
    test('The optional memory of Saint Fructuosus is celebrated on the January 20 in Spain, in addition of Saint Fabian & Saint Sebastian from the general calendar', () => {
      const dates = spainDates2020.filter((d) => d.date === '2020-01-20');
      expect(dates.length).toEqual(4);
    });
    test('When optional celebrations are available, the weekday is the first celebration available', () => {
      const [firstDate] = spainDates2020.filter((d) => d.date === '2020-01-20');
      expect(firstDate.rank).toEqual(Ranks.Weekday);
    });
  });

  describe('A feast defined in a national calendar should replace the same feast defined in the general calendar', () => {
    let year: number;
    let generalDates: LiturgicalDay[];
    let spainDates: LiturgicalDay[];

    beforeAll(async () => {
      year = 2008;
      generalDates = Object.values(await new Romcal().generateCalendar(year)).flat();
      spainDates = Object.values(await new Romcal({ localizedCalendar: Spain_Es }).generateCalendar(year)).flat();
    });

    test('The feast of Saint Isidore of Seville is celebrated on April 4 every year', () => {
      const date = generalDates.filter((d) => d.date === `${year}-04-04` && d.id === 'isidore_of_seville_bishop');
      expect(date.length).toEqual(1);
    });
    test('However, in the national calendar of Spain, this same feast is celebrated on the 26th of April every year', () => {
      const date = spainDates.filter((d) => d.date === `${year}-04-26` && d.id === 'isidore_of_seville_bishop');
      expect(date.length).toEqual(1);
    });
    test('Therefore, national calendar of spain should only have one occurrence of this feast on the 26th of April', () => {
      const occurrences = spainDates.filter((d) => d.id === 'isidore_of_seville_bishop');
      expect(occurrences.length).toEqual(1);
    });
  });

  describe('Extend already defined liturgical day definitions on calendars', () => {
    test('Extend an existing liturgical day definition, does not affect date exceptions rules on the base liturgical day definition', async () => {
      const generalDates = Object.values(await new Romcal().generateCalendar(2023)).flat();
      const generalDate = generalDates.find((d) => d.id === 'joseph_spouse_of_mary');

      const skDates = Object.values(await new Romcal({ localizedCalendar: Slovakia_Sk }).generateCalendar(2023)).flat();
      const skDate = skDates.find((d) => d.id === 'joseph_spouse_of_mary');

      expect(generalDate?.date).toEqual(skDate?.date);
      expect(generalDate?.date).toEqual('2023-03-20'); // Date is moved to the day after in 2023, because of a date rule exception.
      expect(generalDate?.isHolyDayOfObligation).toBeTruthy();
      expect(skDate?.isHolyDayOfObligation).toBeFalsy();
      expect(skDate?.dateExceptions.length).toBeGreaterThan(0);
    });
  });

  describe('The Solemnity of Epiphany of the Lord', () => {
    test('Should always be celebrated on January 6 in Slovakia unless explicitly configured otherwise', async () => {
      const slovakiaDates = Object.values(
        await new Romcal({ localizedCalendar: Slovakia_Sk }).generateCalendar()
      ).flat();
      const epiphanySlovakia = slovakiaDates.find((d) => d.id === 'epiphany_of_the_lord');
      // Should always be Jan 6th in Slovakia
      expect(getUtcDateFromString(epiphanySlovakia!.date).getUTCDate()).toEqual(6);
      expect(getUtcDateFromString(epiphanySlovakia!.date).getUTCMonth()).toEqual(0);
    });
    test('Will fall on Sunday as calculated by the Epiphany of the Lord rubric, when `epiphanyOnSunday` is explicitly configured as `true`', async () => {
      const slovakiaDates = Object.values(
        await new Romcal({
          localizedCalendar: Slovakia_Sk,
          epiphanyOnSunday: true,
        }).generateCalendar(2010)
      ).flat();
      const epiphanySlovakia = slovakiaDates.find((d) => d.id === 'epiphany_of_the_lord');
      expect(getUtcDateFromString(epiphanySlovakia!.date).getUTCDay()).toEqual(0);
      expect(getUtcDateFromString(epiphanySlovakia!.date).getUTCMonth()).toEqual(0);
    });

    test('Bundles without temporal anchor exceptions omit the optional configuration', () => {
      expect(France_Fr.particularConfig).not.toHaveProperty('temporalOverrides');
    });
  });

  describe.each([
    { calendarName: 'England', localizedCalendar: England_En },
    { calendarName: 'Wales', localizedCalendar: Wales_En },
  ])('The Epiphany season in $calendarName', ({ localizedCalendar }) => {
    test('declares the Saturday and Monday transfers in its bundle', () => {
      expect(localizedCalendar.particularConfig.temporalOverrides).toEqual({
        anchorExceptions: {
          epiphany: [
            { when: { dayOfWeek: 'saturday' }, then: { transferTo: 'sunday' } },
            { when: { dayOfWeek: 'monday' }, then: { transferTo: 'sunday' } },
          ],
        },
      });
    });

    test('follows the Saturday transfer and its dependent dates in 2024', async () => {
      const dates = Object.values(await new Romcal({ localizedCalendar }).generateCalendar(2024)).flat();

      expect(dates.find((d) => d.id === 'christmas_time_january_6')?.date).toEqual('2024-01-06');
      expect(dates.find((d) => d.id === 'epiphany_of_the_lord')?.date).toEqual('2024-01-07');
      expect(dates.find((d) => d.id === 'baptism_of_the_lord')?.date).toEqual('2024-01-08');
      expect(dates.find((d) => d.id === 'ordinary_time_1_tuesday')?.date).toEqual('2024-01-09');
    });

    test('follows the Monday transfer and its dependent dates in 2025', async () => {
      const dates = Object.values(await new Romcal({ localizedCalendar }).generateCalendar(2025)).flat();

      expect(dates.find((d) => d.id === 'epiphany_of_the_lord')?.date).toEqual('2025-01-05');
      expect(dates.find((d) => d.id === 'second_sunday_after_christmas')).toBeUndefined();
      expect(
        dates
          .filter((d) => d.id.endsWith('_after_epiphany'))
          .map((d) => d.date)
          .sort()
      ).toEqual(['2025-01-06', '2025-01-07', '2025-01-08', '2025-01-09', '2025-01-10', '2025-01-11']);
      expect(dates.find((d) => d.id === 'baptism_of_the_lord')?.date).toEqual('2025-01-12');
      expect(dates.find((d) => d.id === 'ordinary_time_1_monday')?.date).toEqual('2025-01-13');
    });

    test('keeps a midweek Epiphany unchanged in 2021', async () => {
      const dates = Object.values(await new Romcal({ localizedCalendar }).generateCalendar(2021)).flat();

      expect(dates.find((d) => d.id === 'epiphany_of_the_lord')?.date).toEqual('2021-01-06');
      expect(dates.find((d) => d.id === 'baptism_of_the_lord')?.date).toEqual('2021-01-10');
      expect(dates.find((d) => d.id === 'ordinary_time_1_monday')?.date).toEqual('2021-01-11');
    });
  });

  test('An England child calendar inherits the Epiphany exceptions through its generated bundle', () => {
    const romcal = new Romcal({ localizedCalendar: England_Westminster_En });

    expect(romcal.config.temporalOverrides).toEqual(England_En.particularConfig.temporalOverrides);
    expect(romcal.dates(2024).epiphany().toISOString()).toEqual('2024-01-07T00:00:00.000Z');
  });

  test('Reading and mutating config output does not alter a shared calendar bundle', () => {
    const exposedExceptions = new Romcal({ localizedCalendar: England_En }).config.temporalOverrides?.anchorExceptions
      .epiphany as unknown as unknown[] | undefined;

    exposedExceptions?.splice(0);

    expect(England_En.particularConfig.temporalOverrides?.anchorExceptions.epiphany).toHaveLength(2);
    expect(new Romcal({ localizedCalendar: England_En }).dates(2024).epiphany().toISOString()).toEqual(
      '2024-01-07T00:00:00.000Z'
    );
  });

  describe('Testing the Feast of Saints Cyril and Methodius with locale specific settings', () => {
    test('Should fall on February 14, 2017 in the general calendar', async () => {
      const dates = Object.values(await new Romcal().generateCalendar(2017)).flat();
      const date = dates.find((d) => {
        return d.id === 'cyril_constantine_the_philosopher_monk_and_methodius_michael_of_thessaloniki_bishop';
      });
      expect(date?.date).toEqual('2017-02-14');
    });
    test('Should fall on 5th July 2017 in the national calendar of the Czech Republic', async () => {
      const day = await new Romcal({ localizedCalendar: CzechRepublic_Cs }).getOneLiturgicalDay(
        'cyril_constantine_the_philosopher_monk_and_methodius_michael_of_thessaloniki_bishop',
        { year: 2017 }
      );
      expect(day?.date).toEqual('2017-07-05');
    });
    test('Should fall on 5th July 2017 in the national calendar of Slovakia', async () => {
      const day = await new Romcal({ localizedCalendar: Slovakia_Sk }).getOneLiturgicalDay(
        'cyril_constantine_the_philosopher_monk_and_methodius_michael_of_thessaloniki_bishop',
        { year: 2017 }
      );
      expect(day?.date).toEqual('2017-07-05');
    });
  });

  describe('The feast of the Assumption of the Blessed Virgin Mary in England and Wales', () => {
    describe('If the feast of the Assumption of the Blessed Virgin Mary falls on Saturday on Monday', () => {
      test('It is transferred to Sunday', async () => {
        const wales2009Dates = Object.values(
          await new Romcal({ localizedCalendar: Wales_En }).generateCalendar(2009)
        ).flat();

        const england2009Dates = Object.values(
          await new Romcal({ localizedCalendar: England_En }).generateCalendar(2009)
        ).flat();

        const wales2011Dates = Object.values(
          await new Romcal({ localizedCalendar: Wales_En }).generateCalendar(2011)
        ).flat();

        const england2011Dates = Object.values(
          await new Romcal({ localizedCalendar: England_En }).generateCalendar(2011)
        ).flat();

        const lateOrdinaryTimeDates2009: LiturgicalDay[] = Object.values(await new Romcal().generateCalendar(2009))
          .flat()
          .filter((d) => d.periods.includes(Periods.LateOrdinaryTime));
        const lateOrdinaryTimeDates2011: LiturgicalDay[] = Object.values(await new Romcal().generateCalendar(2011))
          .flat()
          .filter((d) => d.periods.includes(Periods.LateOrdinaryTime));

        const twentiethSundayOfOrdinaryTime2009 = lateOrdinaryTimeDates2009.find(
          (d) => d.id === 'ordinary_time_20_sunday'
        );

        const twentiethSundayOfOrdinaryTime2011 = lateOrdinaryTimeDates2011.find(
          (d) => d.id === 'ordinary_time_20_sunday'
        );

        const walesAssumption2009 = wales2009Dates.find((d) => d.id === 'assumption_of_the_blessed_virgin_mary');
        const englandAssumption2009 = england2009Dates.find((d) => d.id === 'assumption_of_the_blessed_virgin_mary');
        const walesAssumption2011 = wales2011Dates.find((d) => d.id === 'assumption_of_the_blessed_virgin_mary');
        const englandAssumption2011 = england2011Dates.find((d) => d.id === 'assumption_of_the_blessed_virgin_mary');

        expect(
          walesAssumption2009 &&
            twentiethSundayOfOrdinaryTime2009 &&
            walesAssumption2009.date === twentiethSundayOfOrdinaryTime2009.date
        ).toBeTruthy();
        expect(
          englandAssumption2009 &&
            twentiethSundayOfOrdinaryTime2009 &&
            englandAssumption2009.date === twentiethSundayOfOrdinaryTime2009.date
        ).toBeTruthy();
        expect(
          walesAssumption2011 &&
            twentiethSundayOfOrdinaryTime2011 &&
            walesAssumption2011.date === twentiethSundayOfOrdinaryTime2011.date
        ).toBeTruthy();
        expect(
          englandAssumption2011 &&
            twentiethSundayOfOrdinaryTime2011 &&
            englandAssumption2011.date === twentiethSundayOfOrdinaryTime2011.date
        ).toBeTruthy();
      });
    });

    describe('If the feast of the Assumption of the Blessed Virgin Mary falls on Sunday', () => {
      test('It replaces the 20th Sunday of OT', async () => {
        const twentiethSundayOfOrdinaryTime: LiturgicalDay = (await new Romcal().generateCalendar(2010))[
          '2010-08-15'
        ][0];

        expect(twentiethSundayOfOrdinaryTime.id).toEqual('assumption_of_the_blessed_virgin_mary');
      });
    });
  });

  describe('The feast of All Saints in England and Wales', () => {
    test('If All Saints is on Saturday, it will be moved to Sunday (the next day)', async () => {
      // In 2008, 1st of November was on a Saturday
      const englandDates = Object.values(
        await new Romcal({ localizedCalendar: England_En }).generateCalendar(2008)
      ).flat();
      const walesDates = Object.values(await new Romcal({ localizedCalendar: Wales_En }).generateCalendar(2008)).flat();
      // So All Saints should be celebrated on Sunday
      const allSaintsEngland = englandDates.find((d) => d.id === 'all_saints');
      const allSaintsWales = walesDates.find((d) => d.id === 'all_saints');
      expect(getUtcDateFromString(allSaintsEngland!.date).getUTCDay()).toEqual(0);
      expect(getUtcDateFromString(allSaintsWales!.date).getUTCDay()).toEqual(0);
    });

    test('If All Saints is on Monday, it will be moved to the previous Sunday', async () => {
      const englandDates = Object.values(
        await new Romcal({ localizedCalendar: England_En }).generateCalendar(2021)
      ).flat();
      const walesDates = Object.values(await new Romcal({ localizedCalendar: Wales_En }).generateCalendar(2021)).flat();

      expect(englandDates.find((d) => d.id === 'all_saints')?.date).toEqual('2021-10-31');
      expect(walesDates.find((d) => d.id === 'all_saints')?.date).toEqual('2021-10-31');
    });
  });

  describe('The feast of All Souls in England and Wales', () => {
    test('If All Saints is moved to Sunday, All Souls must be on Monday (the next day)', async () => {
      // In 2008, 1st of November was on a Saturday
      const englandDates = Object.values(
        await new Romcal({ localizedCalendar: England_En }).generateCalendar(2008)
      ).flat();
      const walesDates = Object.values(await new Romcal({ localizedCalendar: Wales_En }).generateCalendar(2008)).flat();
      // So All Saints should be celebrated on Sunday
      // and All Souls will be celebrated on Monday
      const allSaintsEngland = englandDates.find((d) => d.id === 'commemoration_of_all_the_faithful_departed');
      const allSaintsWales = walesDates.find((d) => d.id === 'commemoration_of_all_the_faithful_departed');
      expect(getUtcDateFromString(allSaintsEngland!.date).getUTCDay()).toEqual(1);
      expect(getUtcDateFromString(allSaintsWales!.date).getUTCDay()).toEqual(1);
    });

    test('It remains on November 2 when All Saints is transferred to the previous Sunday', async () => {
      const englandDates = Object.values(
        await new Romcal({ localizedCalendar: England_En }).generateCalendar(2021)
      ).flat();
      const walesDates = Object.values(await new Romcal({ localizedCalendar: Wales_En }).generateCalendar(2021)).flat();

      expect(englandDates.find((d) => d.id === 'commemoration_of_all_the_faithful_departed')?.date).toEqual(
        '2021-11-02'
      );
      expect(walesDates.find((d) => d.id === 'commemoration_of_all_the_faithful_departed')?.date).toEqual('2021-11-02');
    });

    test('It is transferred to Monday when All Saints occupies Sunday November 2', async () => {
      const englandDates = Object.values(
        await new Romcal({ localizedCalendar: England_En }).generateCalendar(2025)
      ).flat();
      const walesDates = Object.values(await new Romcal({ localizedCalendar: Wales_En }).generateCalendar(2025)).flat();

      expect(englandDates.find((d) => d.id === 'all_saints')?.date).toEqual('2025-11-02');
      expect(walesDates.find((d) => d.id === 'all_saints')?.date).toEqual('2025-11-02');
      expect(englandDates.find((d) => d.id === 'commemoration_of_all_the_faithful_departed')?.date).toEqual(
        '2025-11-03'
      );
      expect(walesDates.find((d) => d.id === 'commemoration_of_all_the_faithful_departed')?.date).toEqual('2025-11-03');
    });
  });

  describe('Saint Matthias the Apostle', () => {
    test('Feast day falls on the May 14 in the general liturgical calendar', async () => {
      const dates = Object.values(await new Romcal().generateCalendar(2018)).flat();
      const matthiasApostle = dates.find((d) => d.id === 'matthias_apostle');
      expect(matthiasApostle?.date).toEqual('2018-05-14');
    });

    test('Feast day falls on the 24th of February in the national calendar of Germany and Hungary', async () => {
      const germanyDates = Object.values(
        await new Romcal({ localizedCalendar: Germany_En }).generateCalendar(2018)
      ).flat();
      const hungaryDates = Object.values(
        await new Romcal({ localizedCalendar: Hungary_En }).generateCalendar(2018)
      ).flat();

      const matthiasApostleGermany = germanyDates.find((d) => d.id === 'matthias_apostle');
      const matthiasApostleHungary = hungaryDates.find((d) => d.id === 'matthias_apostle');

      expect(matthiasApostleGermany?.date).toEqual('2018-02-24');
      expect(matthiasApostleHungary?.date).toEqual('2018-02-24');
    });

    test('Is a memorial in the German liturgical calendar on AD 2014', async () => {
      const germanyDates = Object.values(
        await new Romcal({ localizedCalendar: Germany_En }).generateCalendar(2014)
      ).flat();
      const matthiasApostleGermany = germanyDates.find((d) => d.id === 'matthias_apostle');
      expect(matthiasApostleGermany?.rank).toEqual(Ranks.Memorial);
    });
  });

  describe('Saint Christopher Magallanes and Companions, Martyrs', () => {
    test('A memorial in Mexico but an optional memorial in the general calendar', async () => {
      const mexicoDates = Object.values(
        await new Romcal({ localizedCalendar: Mexico_Es }).generateCalendar(2019)
      ).flat();
      const dates = Object.values(await new Romcal().generateCalendar(2019)).flat();
      const christopherMagallanesPriestAndCompanionsMartyrs = dates.find(
        (d) => d.id === 'christopher_magallanes_priest_and_companions_martyrs'
      );
      const christopherMagallanesPriestAndCompanionsMartyrsMexico = mexicoDates.find(
        (d) => d.id === 'christopher_magallanes_priest_and_companions_martyrs'
      );
      expect(christopherMagallanesPriestAndCompanionsMartyrs?.precedence).toEqual(Precedences.OptionalMemorial_12);
      expect(christopherMagallanesPriestAndCompanionsMartyrsMexico?.precedence).toEqual(Precedences.ProperMemorial_11b);
    });
  });

  describe('Saint Oliver Plunket', () => {
    test('A memorial in Ireland but an optional memorial in England', async () => {
      const irelandDates = Object.values(
        await new Romcal({ localizedCalendar: Ireland_En }).generateCalendar(2019)
      ).flat();
      const englandDates = Object.values(
        await new Romcal({ localizedCalendar: England_En }).generateCalendar(2019)
      ).flat();
      const oliverPlunketBishopIreland = irelandDates.find((d) => d.id === 'oliver_plunket_bishop');
      const oliverPlunketBishopEngland = englandDates.find((d) => d.id === 'oliver_plunket_bishop');

      expect(oliverPlunketBishopIreland?.precedence).toEqual(Precedences.ProperMemorial_11b);
      expect(oliverPlunketBishopEngland?.precedence).toEqual(Precedences.OptionalMemorial_12);
    });
  });

  describe('Our Lady of Sorrows', () => {
    test('Should be celebrated on the September 15, 2018 as a memorial in the General Calendar', async () => {
      const dates = Object.values(await new Romcal().generateCalendar(2018)).flat();
      const ourLadyOfSorrows = dates.find((d) => d.id === 'our_lady_of_sorrows');
      expect(ourLadyOfSorrows?.rank).toEqual(Ranks.Memorial);
      expect(ourLadyOfSorrows?.date).toEqual('2018-09-15');
    });

    test('Should be celebrated on the 15th of April 2015 as a feast in the national calendar of Malta', async () => {
      const maltaDates = Object.values(await new Romcal({ localizedCalendar: Malta_En }).generateCalendar(2015)).flat();
      const ourLadyOfSorrows = maltaDates.find((d) => d.id === 'our_lady_of_sorrows');
      expect(ourLadyOfSorrows?.rank).toEqual(Ranks.Feast);
      expect(ourLadyOfSorrows?.date).toEqual('2015-04-15');
    });

    test('Should be replaced by the 3rd Sunday of Easter in 2018 in the national calendar of Malta due to precedence', async () => {
      const maltaDates = Object.values(await new Romcal({ localizedCalendar: Malta_En }).generateCalendar(2018)).flat();
      const ourLadyOfSorrows = '2018-04-15';
      const thirdSundayOfEaster = maltaDates.find((d) => d.id === 'easter_time_3_sunday');
      expect(thirdSundayOfEaster!.date).toEqual(ourLadyOfSorrows);
    });

    test('Should be celebrated on the 15th of September 2018 as a solemnity in the national calendar of Slovakia', async () => {
      const slovakiaDates = Object.values(
        await new Romcal({ localizedCalendar: Slovakia_Sk }).generateCalendar(2018)
      ).flat();
      const ourLadyOfSorrowsPatronessOfSlovakia = slovakiaDates.find((d) => d.id === 'our_lady_of_sorrows');
      expect(ourLadyOfSorrowsPatronessOfSlovakia?.precedence).toEqual(Precedences.ProperSolemnity_PrincipalPatron_4a);
      expect(ourLadyOfSorrowsPatronessOfSlovakia?.date === '2018-09-15').toBeTruthy();
    });
  });

  describe('Parent calendar inheritance for Russia and its regions', () => {
    let europeanRussiaDates: LiturgicalDay[];
    let asianRussiaDates: LiturgicalDay[];
    let europeDates: LiturgicalDay[];
    let russiaDates: LiturgicalDay[];

    beforeAll(async () => {
      europeanRussiaDates = Object.values(
        await new Romcal({ localizedCalendar: EuropeanRussia_En }).generateCalendar(2025)
      ).flat();
      asianRussiaDates = Object.values(
        await new Romcal({ localizedCalendar: AsianRussia_En }).generateCalendar(2025)
      ).flat();
      europeDates = Object.values(await new Romcal({ localizedCalendar: Europe_En }).generateCalendar(2025)).flat();
      russiaDates = Object.values(await new Romcal({ localizedCalendar: Russia_En }).generateCalendar(2025)).flat();
    });

    test('"catherine_of_siena_virgin" is present in all calendars, but with the correct precedence according to the calendar hierarchy', () => {
      const inEurope = europeDates.find((d) => d.id === 'catherine_of_siena_virgin');
      const inEuropeanRussia = europeanRussiaDates.find((d) => d.id === 'catherine_of_siena_virgin');
      const inAsianRussia = asianRussiaDates.find((d) => d.id === 'catherine_of_siena_virgin');
      expect(inEurope).toBeTruthy();
      expect(inEuropeanRussia).toBeTruthy();
      expect(inAsianRussia).toBeTruthy();
      expect(inEurope?.precedence).toEqual(Precedences.ProperFeast_PrincipalPatronOfARegion_8c);
      expect(inEuropeanRussia?.precedence).toEqual(Precedences.ProperFeast_PrincipalPatronOfARegion_8c);
      expect(inAsianRussia?.precedence).toEqual(Precedences.GeneralMemorial_10);
    });

    test('"george_matulaitis_bishop" is present in Russia, EuropeanRussia, and AsianRussia', () => {
      const inRussia = russiaDates.some((d) => d.id === 'george_matulaitis_bishop');
      const inEuropeanRussia = europeanRussiaDates.some((d) => d.id === 'george_matulaitis_bishop');
      const inAsianRussia = asianRussiaDates.some((d) => d.id === 'george_matulaitis_bishop');
      expect(inRussia).toBeTruthy();
      expect(inEuropeanRussia).toBeTruthy();
      expect(inAsianRussia).toBeTruthy();
    });
  });

  describe('Parent calendar inheritance for France and its dioceses', () => {
    let generalDates: LiturgicalDay[];
    let franceDates: LiturgicalDay[];
    let franceParisDates: LiturgicalDay[];

    beforeAll(async () => {
      generalDates = Object.values(await new Romcal().generateCalendar(2025)).flat();
      franceDates = Object.values(await new Romcal({ localizedCalendar: France_Fr }).generateCalendar(2025)).flat();
      franceParisDates = Object.values(
        await new Romcal({ localizedCalendar: France_Paris_Fr }).generateCalendar(2025)
      ).flat();
    });

    test('"most_holy_name_of_jesus" is present on January 3 in the general and France calendars', () => {
      const mhnojGeneral = generalDates.find((d) => d.id === 'most_holy_name_of_jesus');
      const mhnojFrance = franceDates.find((d) => d.id === 'most_holy_name_of_jesus');
      expect(mhnojGeneral).toBeTruthy();
      expect(mhnojFrance).toBeTruthy();
      expect(mhnojGeneral?.date).toMatch(/-01-03$/);
      expect(mhnojFrance?.date).toMatch(/-01-03$/);
    });

    test('"most_holy_name_of_jesus" is present on January 4 in the Diocese of Paris calendar (France_Paris)', () => {
      const mhnojParis = franceParisDates.find((d) => d.id === 'most_holy_name_of_jesus');
      expect(mhnojParis).toBeTruthy();
      expect(mhnojParis?.date).toMatch(/-01-04$/);
    });

    test('"denis_of_paris_bishop" is a principal-patron solemnity on October 9 in the Archdiocese of Paris', () => {
      const denis = franceParisDates.find((d) => d.id === 'denis_of_paris_bishop');
      expect(denis).toBeTruthy();
      expect(denis?.date).toMatch(/-10-09$/);
      expect(denis?.rank).toBe(Ranks.Solemnity);
      expect(denis?.precedence).toBe(Precedences.ProperSolemnity_PrincipalPatron_4a);
    });

    test.each([
      ['Créteil', France_Creteil_Fr],
      ['Nanterre', France_Nanterre_Fr],
    ])(
      'Saint Genevieve is on January 3 and the Most Holy Name of Jesus is moved to January 4 in the Diocese of %s',
      async (_diocese, localizedCalendar) => {
        const dates = Object.values(await new Romcal({ localizedCalendar }).generateCalendar(2025)).flat();
        const genevieve = dates.find((d) => d.id === 'genevieve_of_paris_virgin');
        const mostHolyNameOfJesus = dates.find((d) => d.id === 'most_holy_name_of_jesus');

        expect(genevieve?.date).toMatch(/-01-03$/);
        expect(mostHolyNameOfJesus?.date).toMatch(/-01-04$/);
        expect(dates.some((d) => d.id === 'most_holy_name_of_jesus' && d.date.endsWith('-01-03'))).toBeFalsy();
      }
    );

    test('"genevieve_of_paris_virgin" is only present in the France and Diocese of Paris calendars, with correct date and precedence', () => {
      const genevieveGeneral = generalDates.find((d) => d.id === 'genevieve_of_paris_virgin');
      const genevieveFrance = franceDates.find((d) => d.id === 'genevieve_of_paris_virgin');
      const genevieveParis = franceParisDates.find((d) => d.id === 'genevieve_of_paris_virgin');
      expect(genevieveGeneral).toBeFalsy();
      expect(genevieveFrance).toBeTruthy();
      expect(genevieveFrance?.date).toMatch(/-01-03$/);
      expect(genevieveFrance?.precedence).toEqual(Precedences.OptionalMemorial_12);
      expect(genevieveParis).toBeTruthy();
      expect(genevieveParis?.date).toMatch(/-01-03$/);
      expect(genevieveParis?.precedence).toEqual(Precedences.ProperSolemnity_PrincipalPatron_4a);
    });
  });
});
