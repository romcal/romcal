const NESTED_NAME = /\$t\(\s*names:([A-Za-z0-9_]+)/g;

/** Name keys referenced by i18next nesting, e.g. `$t(names:holy_thursday)`. */
export const nestedNameKeys = (value: string): string[] => [...value.matchAll(NESTED_NAME)].map((match) => match[1]);

/**
 * Expand a set of name keys with every `$t(names:…)` target reachable from their
 * locale strings. Bundles otherwise drop keys that are only used through nesting.
 */
export const expandNameKeys = (ids: Iterable<string>, names: Record<string, string> | undefined): string[] => {
  const seen = new Set(ids);
  const queue = [...seen];

  while (queue.length > 0) {
    const id = queue.pop();
    if (!id) continue;
    const text = names?.[id];
    if (!text) continue;
    nestedNameKeys(text).forEach((nested) => {
      if (!seen.has(nested)) {
        seen.add(nested);
        queue.push(nested);
      }
    });
  }

  return [...seen];
};
