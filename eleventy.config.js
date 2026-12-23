// Konfiguration der Website der Kärntner Schotten (Eleventy 3)
// Inhalte liegen in src/ – Texte und Daten werden über Pages CMS gepflegt.
import { load as yamlLoad } from "js-yaml";
import { HtmlBasePlugin } from "@11ty/eleventy";

const MONATE = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli",
  "August", "September", "Oktober", "November", "Dezember"];

function toDate(value) {
  if (!value) return null;
  if (value instanceof Date) return value;
  const d = new Date(String(value));
  return isNaN(d) ? null : d;
}

export default function (eleventyConfig) {
  eleventyConfig.addDataExtension("yml,yaml", (contents) => yamlLoad(contents));

  // Unterordner-Adresse für die Vorschau auf github.io, später "/" auf dieschotten.com
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });

  // Datum als "26. September 2026"
  eleventyConfig.addFilter("datumLang", (value) => {
    const d = toDate(value);
    if (!d) return value || "";
    return `${d.getUTCDate()}. ${MONATE[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  });
  eleventyConfig.addFilter("tag", (value) => { const d = toDate(value); return d ? d.getUTCDate() : ""; });
  eleventyConfig.addFilter("monat", (value) => { const d = toDate(value); return d ? MONATE[d.getUTCMonth()] : ""; });
  eleventyConfig.addFilter("jahr", (value) => { const d = toDate(value); return d ? d.getUTCFullYear() : ""; });
  eleventyConfig.addFilter("isoDatum", (value) => { const d = toDate(value); return d ? d.toISOString().slice(0, 10) : ""; });

  // Termine: nur kommende (oder ohne festes Datum), nach Datum sortiert.
  // Ist "datum_text" ausgefüllt, gilt der Termin als noch ohne festen Tag –
  // Pages CMS setzt bei leerem Datumsfeld sonst automatisch das heutige Datum ein.
  eleventyConfig.addFilter("kommende", (termine) => {
    const heute = new Date(); heute.setUTCHours(0, 0, 0, 0);
    return (termine || [])
      .map((t) => (t.datum_text ? { ...t, datum: null } : t))
      .filter((t) => t.sichtbar !== false)
      .filter((t) => { const d = toDate(t.datum); return !d || d >= heute; })
      .sort((a, b) => {
        const da = toDate(a.datum), db = toDate(b.datum);
        if (!da) return 1; if (!db) return -1; return da - db;
      });
  });

  // Termine einer Art, z. B. termine | kommende | nurArt("games")
  eleventyConfig.addFilter("nurArt", (termine, art) => (termine || []).filter((t) => t.art === art));

  eleventyConfig.addFilter("istVergangen", (value) => {
    const d = toDate(value); if (!d) return false;
    const heute = new Date(); heute.setUTCHours(0, 0, 0, 0);
    return d < heute;
  });

  // Vorherige/nächste Nachlese zum Blättern
  eleventyConfig.addFilter("nachbarn", (alle, url) => {
    const i = (alle || []).findIndex((n) => n.url === url);
    return { aelter: i >= 0 ? alle[i + 1] : null, neuer: i > 0 ? alle[i - 1] : null };
  });

  // Nachlesen: neueste zuerst; Winter-Games nach den Sommer-Games desselben Jahres
  eleventyConfig.addCollection("nachlesen", (api) =>
    api.getFilteredByGlob("src/hg/*.md").sort((a, b) =>
      (b.data.jahr - a.data.jahr) || ((a.data.art === "winter") - (b.data.art === "winter"))));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
