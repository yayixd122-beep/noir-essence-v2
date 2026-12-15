import { FAMILIES, GENDERS, HOUSES, type Product } from "./products";

export function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function haystack(p: Product) {
  return normalize(
    [
      p.name,
      p.brand,
      p.concentration,
      FAMILIES[p.family].label,
      GENDERS[p.gender],
      HOUSES[p.house],
      ...p.notes.top,
      ...p.notes.heart,
      ...p.notes.base,
      ...p.accords.map((a) => a.name),
    ].join(" "),
  );
}

/** Token search with simple ranking: name/brand hits weigh more than notes. */
export function searchProducts(list: Product[], query: string) {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return list;
  return list
    .map((p) => {
      const hay = haystack(p);
      const title = normalize(`${p.name} ${p.brand}`);
      let score = 0;
      for (const t of tokens) {
        if (!hay.includes(t)) return { p, score: -1 };
        score += title.includes(t) ? 5 : 1;
      }
      return { p, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.p);
}
