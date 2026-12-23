import type { LiturgicalDay } from '../models/liturgical-day';
import { Vocabulary } from '../types/vocabulary';

/**
 * Order the celebrations on one date, placing optional celebrations last.
 *
 * src: Universal Norms on the Liturgical Year and the General Roman Calendar (Normae universales de anno
 * liturgico et de calendario), nos. 59 and 60, approved by Paul VI, motu proprio Mysterii Paschalis,
 * 14 February 1969,
 * https://www.vatican.va/content/paul-vi/en/motu_proprio/documents/hf_p-vi_motu-proprio_19690214_mysterii-paschalis.html
 *
 * Within each group, if only one celebration has `allowSimilarRankItems`, it comes first
 * when `precedenceFirst` is false or both celebrations share a rank in `similarRankItemRanks`.
 * Otherwise the rite's table of precedence determines the order.
 *
 * In the 1969 rite this puts the proper memorial of Saint Aventin ahead of the general
 * memorial of Saint Anthony of Padua in Toulouse on 13 June. Applying the same exception
 * to feasts could make the order circular. A feast of the Lord (no. 5) outranks an ordinary
 * Sunday (no. 6), which outranks a proper feast (no. 8). The flag could then put the
 * proper feast ahead of the feast of the Lord.
 *
 * @param precedences The precedence values of the rite, most important first.
 * @param options.precedenceFirst Restrict the priority of `allowSimilarRankItems` to the listed ranks.
 * @param options.similarRankItemRanks Ranks in which the flag affects ordering when `precedenceFirst` is true.
 */
export const compareByPrecedence =
  <V extends Vocabulary = Vocabulary>(
    precedences: readonly V['precedence'][],
    {
      precedenceFirst,
      similarRankItemRanks = [],
    }: { precedenceFirst: boolean; similarRankItemRanks?: readonly V['rank'][] }
  ) =>
    (first: LiturgicalDay<V>, next: LiturgicalDay<V>): number => {
      if (first.isOptional !== next.isOptional) return first.isOptional ? 1 : -1;

      const similar = first.allowSimilarRankItems !== next.allowSimilarRankItems;
      const reordered = !precedenceFirst || (first.rank === next.rank && similarRankItemRanks.includes(first.rank));
      if (similar && reordered) return first.allowSimilarRankItems ? -1 : 1;

      const type1 = precedences.indexOf(first.precedence);
      const type2 = precedences.indexOf(next.precedence);
      if (type1 !== type2) return type1 < type2 ? -1 : 1;
      return 0;
    };
