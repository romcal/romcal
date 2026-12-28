import { Argentina_Es } from '@dist/rite-roman1969/bundles/argentina';
import { Romcal } from '@internal/rite-roman1969';

describe('Argentina calendar', () => {
  // Diocesan calendar of Quilmes for 2026:
  // https://obisquil.org.ar/wp-content/uploads/2026/01/Calendario_2026.pdf
  test('keeps Epiphany on 6 January and transfers the Ascension and Corpus Christi to Sunday', async () => {
    const calendar = await new Romcal({ localizedCalendar: Argentina_Es }).generateCalendar(2026);

    expect(calendar['2026-01-06'][0]).toMatchObject({ id: 'epiphany_of_the_lord' });
    expect(calendar['2026-05-17'][0]).toMatchObject({ id: 'ascension_of_the_lord' });
    expect(calendar['2026-06-07'][0]).toMatchObject({ id: 'most_holy_body_and_blood_of_christ' });
  });

  // AICA, 7 December 2018:
  // https://aica.org/noticia-fiestas-en-la-argentina-por-inmaculada-concepcin-de-virgen-mara
  test('keeps the four Argentine holy days of obligation', async () => {
    const calendar2026 = await new Romcal({ localizedCalendar: Argentina_Es }).generateCalendar(2026);
    const calendar2027 = await new Romcal({ localizedCalendar: Argentina_Es }).generateCalendar(2027);

    expect(calendar2027['2027-01-01'][0]).toMatchObject({ id: 'mary_mother_of_god', isHolyDayOfObligation: true });
    expect(calendar2026['2026-08-15'][0]).toMatchObject({
      id: 'assumption_of_the_blessed_virgin_mary',
      isHolyDayOfObligation: true,
    });
    expect(calendar2027['2027-12-08'][0]).toMatchObject({
      id: 'immaculate_conception_of_the_blessed_virgin_mary',
      isHolyDayOfObligation: true,
    });
    expect(calendar2027['2027-12-25'][0]).toMatchObject({ id: 'nativity_of_the_lord', isHolyDayOfObligation: true });
  });

  test('has no obligation on the other universal holy days', async () => {
    const calendar = await new Romcal({ localizedCalendar: Argentina_Es }).generateCalendar(2027);

    expect(calendar['2027-01-06'][0]).toMatchObject({ id: 'epiphany_of_the_lord', isHolyDayOfObligation: false });
    expect(calendar['2027-03-19'][0]).toMatchObject({ id: 'joseph_spouse_of_mary', isHolyDayOfObligation: false });
    expect(calendar['2027-06-29'][0]).toMatchObject({ id: 'peter_and_paul_apostles', isHolyDayOfObligation: false });
    expect(calendar['2027-11-01'][0]).toMatchObject({ id: 'all_saints', isHolyDayOfObligation: false });
  });
});
