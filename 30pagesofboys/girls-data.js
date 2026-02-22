[code from 30pagesofgirls/girls-data.js]
/*
export const GIRLS = [
    // ...existing code from 30pagesofgirls/girls-data.js...
];

export function getGirlBySlug(slug) {
  const key = String(slug || "").trim().toLowerCase();
  return GIRLS.find((g) => g.slug === key) || null;
}

export function listGirls() {
  return GIRLS.slice();
}
