import { expandNameKeys, nestedNameKeys } from './nested-names';

describe('nestedNameKeys', () => {
  it('reads $t(names:…) targets and ignores other namespaces', () => {
    expect(nestedNameKeys('$t(names:holy_thursday), in Cena Domini')).toEqual(['holy_thursday']);
    expect(nestedNameKeys('$t(weekdays:1, capitalize)')).toEqual([]);
  });
});

describe('expandNameKeys', () => {
  it('adds nested name keys, including a second hop', () => {
    expect(
      expandNameKeys(['thursday_of_the_lords_supper'], {
        holy_thursday: '$t(names:triduum_thursday)',
        thursday_of_the_lords_supper: '$t(names:holy_thursday)',
        triduum_thursday: 'Holy Thursday',
      }).sort()
    ).toEqual(['holy_thursday', 'thursday_of_the_lords_supper', 'triduum_thursday']);
  });
});
