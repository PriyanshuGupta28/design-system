import { allComponents, BASE_KEYWORDS, blueprintSeo, componentSeo } from "../../_config/seo";
import type { RegistryIndexItem } from "../registry";

export interface SearchHit {
  kind: "component" | "blueprint";
  name: string;
  /** Component group or blueprint category. */
  group: string;
  summary: string;
  score: number;
}

/** Words in most queries that say nothing about which item is meant. */
const STOP_WORDS = new Set([
  "a", "an", "and", "the", "with", "for", "of", "to", "in", "on", "or", "that",
  "react", "component", "ui", "tailwind", "vane", "example", "blueprint",
]);

const words = (text: string) =>
  (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).map((word) => (word.length > 3 ? word.replace(/s$/, "") : word));

const keywords = (all: readonly string[]) => all.filter((word) => !(BASE_KEYWORDS as readonly string[]).includes(word));

/** [text, weight]: how much a match in this text counts. */
type WeightedField = readonly [text: string, weight: number];

/**
 * Each query word counts for its best field plus a quarter of the others it is
 * in, so "password input" puts an input blueprint above an alert that happens to
 * contain one. The sum is scaled by how many of the words matched.
 */
function score(query: readonly string[], fields: readonly WeightedField[]): number {
  const index = fields.map(([text, weight]) => [new Set(words(text)), weight] as const);
  let sum = 0;
  let matched = 0;
  for (const word of query) {
    let best = 0;
    let total = 0;
    for (const [set, weight] of index) {
      // "auto" finds "autocomplete", at half the weight.
      const prefix = word.length > 3 && [...set].some((other) => other.startsWith(word));
      const points = set.has(word) ? weight : prefix ? weight / 2 : 0;
      best = Math.max(best, points);
      total += points;
    }
    sum += best + (total - best) / 4;
    if (best) matched += 1;
  }
  return query.length ? sum * (matched / query.length) : 0;
}

export function searchComponents(query: string): SearchHit[] {
  const terms = words(query).filter((word) => !STOP_WORDS.has(word));
  return allComponents()
    .map((item): SearchHit => ({
      kind: "component",
      name: item.slug,
      group: item.group,
      summary: item.summary,
      score: score(terms, [
        [item.title, 10],
        [keywords(componentSeo(item.slug).keywords).join(" "), 6],
        [item.summary, 3],
      ]),
    }))
    .filter((hit) => hit.score > 0);
}

/** Every blueprint of a category when `query` is empty. */
export function searchBlueprints(items: readonly RegistryIndexItem[], query: string, category?: string): SearchHit[] {
  const terms = words(query).filter((word) => !STOP_WORDS.has(word));
  return items.flatMap((item): SearchHit[] => {
    const group = item.categories?.[0];
    if (!item.meta || !group || (category && group !== category)) return [];
    const hitScore = score(terms, [
      [group, 5],
      [item.meta.text, 5],
      [item.meta.uses.join(" "), 5],
      [keywords(blueprintSeo(group)?.keywords ?? []).join(" "), 2],
    ]);
    if (terms.length > 0 && hitScore === 0) return [];
    const { uses, text } = item.meta;
    return [
      {
        kind: "blueprint",
        name: item.name,
        group,
        summary: [uses.length ? `Uses ${uses.join(", ")}.` : "", text ? `Shows: ${text}` : ""].filter(Boolean).join(" "),
        score: hitScore,
      },
    ];
  });
}
