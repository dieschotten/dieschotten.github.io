// Gemeinsame Einstellungen für alle Nachlesen in diesem Ordner.
// Die Adresse bleibt wie auf der alten Website: /hg2025/ für Sommer-Games, /wg2003/ für Winter-Games.
export default {
  layout: "layouts/nachlese.njk",
  eleventyComputed: {
    title: (data) => data.titel,
    permalink: (data) => `/${data.art === "winter" ? "wg" : "hg"}${data.jahr}/`,
  },
};
