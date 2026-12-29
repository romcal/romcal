import { Romcal } from '@internal/rite-roman1969';

// GILH §133: the four-week psalter cycle restarts on Easter Sunday.
// The Paschal Triduum therefore keeps the psalter week of Holy Week (week 2 in 2026).
describe('Psalter week during the Paschal Triduum', () => {
  test('Holy Week and the Triduum use week 2, Easter Sunday restarts with week 1', async () => {
    const calendar = await new Romcal({ scope: 'liturgical' }).generateCalendar(2026);
    const week = (id: string) =>
      Object.values(calendar)
        .flat()
        .find((d) => d.id === id)?.cycles.psalterWeek;

    expect(week('palm_sunday_of_the_passion_of_the_lord')).toBe('WEEK_2');
    expect(week('holy_thursday')).toBe('WEEK_2');
    expect(week('thursday_of_the_lords_supper')).toBe('WEEK_2');
    expect(week('friday_of_the_passion_of_the_lord')).toBe('WEEK_2');
    expect(week('holy_saturday')).toBe('WEEK_2');
    expect(week('easter_sunday')).toBe('WEEK_1');
  });
});
