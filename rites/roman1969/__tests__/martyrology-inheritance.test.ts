import { France_Lyon_En } from '@dist/rite-roman1969/bundles/france.lyon';
import { NorthAfrica_Fr } from '@dist/rite-roman1969/bundles/north-africa';
import { Romcal } from '@internal/rite-roman1969';

describe('Martyrology inheritance', () => {
  test.each([
    {
      localizedCalendar: France_Lyon_En,
      date: '2025-06-28',
      id: 'irenaeus_of_lyon_bishop',
      previousIds: ['irenaeus_of_lyon_bishop'],
    },
    {
      localizedCalendar: NorthAfrica_Fr,
      date: '2025-03-07',
      id: 'perpetua_of_carthage_and_felicity_of_carthage_martyrs',
      previousIds: ['perpetua_of_carthage_martyr', 'felicity_of_carthage_martyr'],
    },
  ])('keeps the previous IDs when adding companions to $id', async ({ localizedCalendar, date, id, previousIds }) => {
    const calendar = await new Romcal({ localizedCalendar }).generateCalendar(2025);
    const [day] = calendar[date];

    expect(day.id).toBe(id);
    expect(day.martyrology.map((item) => item.id)).toEqual([...previousIds, 'companions_martyrs']);
    expect(day.fromExtendedCalendars).toMatchObject([{ fromCalendarId: 'general_roman', martyrology: previousIds }]);
  });
});
