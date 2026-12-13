import images from "./images.json";

export const company = {
  name: "UZUN Bau & Ausbau",
  phone: "+49 155 68200821",
  tel: "+4915568200821",
  email: "info-uzunbau@web.de",
  founded: "2026-08",
  regions: ["Köln", "Düsseldorf", "Nordrhein-Westfalen"],
  slogan: "Wir bauen Ihre Ideen.",
};
export const seo = {
  title: "UZUN Bau & Ausbau | Rohbau, Innenausbau & Sanierung in NRW",
  description:
    "UZUN Bau & Ausbau – Rohbau, Innenausbau, Renovierung, Sanierung und Malerarbeiten in Köln, Düsseldorf und NRW. Jetzt Bauvorhaben anfragen.",
  origin: (import.meta.env.PUBLIC_SITE_URL || "").replace(/\/$/, ""),
  indexed:
    import.meta.env.PUBLIC_INDEXING === "true" &&
    Boolean(import.meta.env.PUBLIC_SITE_URL),
};
export const navigation = [
  ["Leistungen", "leistungen"],
  ["Projekte", "projekte"],
  ["Über uns", "ueber-uns"],
  ["Kontakt", "kontakt"],
];
export type PhotoKey = keyof typeof images;
export const alt: Record<PhotoKey, string> = {
  "leistung-wohnraum": "KI-Visualisierung eines hellen Wohnraums mit Boden in Holzoptik und gestreifter Akzentwand",
  "leistung-kueche": "KI-Visualisierung einer Küche mit weißen Fronten, Holztür und durchgehendem Boden",
  "leistung-fenster": "KI-Visualisierung einer freigelegten Wand mit Spuren von Fliesenkleber am offenen Fenster",
  "leistung-wand": "KI-Visualisierung einer graublauen Wand mit zwei schmalen Farbstreifen im Streiflicht",
  modellstudie: "Architekturmodell eines hellen zweigeschossigen Hauses mit Holzlamellen auf einem Bronzesockel",
  fassade:
    "Architekturstudie einer auskragenden Sichtbetonfassade mit zurückgesetzten Fenstern im Abendlicht",
  wohnraum:
    "Heller Wohnraum mit holzfarbenem Boden und einem Fenster neben einer Wandnische",
  material: "Nahaufnahme der Bodenstruktur entlang der weißen Küchenfront",
  flur: "Durchgehender Boden im Flur mit mehreren Türöffnungen",
  fenster: "Freigelegte Wandflächen und Fensteröffnung während des Rückbaus",
  fliese:
    "Graue Wandfliesen mit roten Nivellierkeilen und offenen Wasseranschlüssen",
  "bad-vorher": "Bad unter dem Dachfenster mit freiem Boden und grüner Vorwand",
  "bad-nachher":
    "Derselbe Raum mit grauen Wand- und Bodenfliesen während der Verlegung",
  wand: "Helle Wandflächen und abgesetzte Nische im Wohnraum",
  kueche: "Küchenbereich mit hellen Fronten, Holztür und durchgehendem Boden",
};
export function photo(key: PhotoKey) {
  const { width, height, widths } = images[key];
  const url = (w: number) => "/bilder/" + key + "-" + w + ".webp";
  return {
    src: url(widths[widths.length - 1]),
    srcset: widths.map((w) => url(w) + " " + w + "w").join(", "),
    width,
    height,
    alt: alt[key],
  };
}
export const heroSlides: { key: PhotoKey; title: string; kind: string }[] = [
  { key: "modellstudie", title: "Das Modell", kind: "Modellvisualisierung" },
  { key: "fassade", title: "Die Fassade", kind: "Architekturstudie" },
];
export const services: {
  name: string;
  description: string;
  image: PhotoKey | "modell";
  caption: string;
  motif: string;
}[] = [
  {
    name: "Rohbau",
    description:
      "Die Grundlage für Ihr Bauvorhaben. Wir setzen die bauliche Struktur um und stimmen die Ausführung auf die Anforderungen Ihres Projekts ab.",
    image: "modell",
    caption: "Tragwerk · schematische Darstellung",
    motif:
      "M3 22 17 14 29 21 15 29ZM3 22v-9l14-8 12 7v9M3 13l12 8 14-9M15 21v8",
  },
  {
    name: "Innenausbau",
    description:
      "Vom Raumzuschnitt bis zur Oberfläche gestalten wir Innenräume, die zu Ihrem Alltag und Ihrer Nutzung passen.",
    image: "leistung-wohnraum",
    caption: "KI-Visualisierung · Wand und Boden",
    motif: "M4 28V5h24v23H4ZM4 5l8 7h10l6-7M12 12v10l-8 6m8-6h10l6 6m-6-16v10",
  },
  {
    name: "Renovierung",
    description:
      "Neue Oberflächen geben bestehenden Räumen einen anderen Charakter. Wir modernisieren Ihre Wohn- und Gewerbeflächen nach Ihren Wünschen.",
    image: "leistung-kueche",
    caption: "KI-Visualisierung · Küche im Bestand",
    motif: "M3 10h22l-5-5m9 17H7l5 5M8 15h15",
  },
  {
    name: "Sanierung",
    description:
      "Wir betrachten die vorhandene Bausubstanz und besprechen mit Ihnen, welche Arbeiten Ihre Räume für die weitere Nutzung brauchen.",
    image: "leistung-fenster",
    caption: "KI-Visualisierung · Freigelegter Untergrund",
    motif: "m3 13 13-8 13 8-13 8Zm0 5 13 8 13-8M3 23l13 8 13-8",
  },
  {
    name: "Malerarbeiten",
    description:
      "Saubere Oberflächen und aufeinander abgestimmte Farben geben Ihren Innenräumen ein stimmiges Gesamtbild.",
    image: "leistung-wand",
    caption: "KI-Visualisierung · Farbkante im Streiflicht",
    motif: "M4 5h18v7H4zM22 8h5v9H15v5m-2 0h4v8h-4z",
  },
];
export const projects: { key: PhotoKey; title: string; category: string }[] = [
  { key: "wohnraum", title: "Raum im Tageslicht", category: "Innenausbau" },
  { key: "fliese", title: "Fliese für Fliese", category: "Sanierung" },
  { key: "flur", title: "Übergänge im Bestand", category: "Renovierung" },
];
export const process = [
  [
    "anfrage",
    "Ein Stift zeichnet den Grundriss",
    "Anfrage",
    "Sie erzählen uns von Ihrem Vorhaben, Ihren Wünschen und den wichtigsten Rahmenbedingungen.",
  ],
  [
    "abstimmung",
    "Vier Materialmuster heben sich aus dem Musterkasten",
    "Abstimmung",
    "Gemeinsam besprechen wir die Anforderungen und legen die nächsten Schritte fest.",
  ],
  [
    "umsetzung",
    "Ein Raummodell entsteht Stein für Stein",
    "Umsetzung",
    "Wir führen die vereinbarten Arbeiten nach der gemeinsam abgestimmten Planung aus.",
  ],
  [
    "fertigstellung",
    "Küchenausbau und Beleuchtung im fertigen Modell",
    "Fertigstellung",
    "Wir schauen uns das Ergebnis gemeinsam an und klären die noch offenen Punkte.",
  ],
] as const;
export const faq = [
  [
    "Welche Leistungen bietet UZUN Bau & Ausbau an?",
    "Unser Angebot umfasst Rohbau, Innenausbau, Renovierung, Sanierung und Malerarbeiten. Den Umfang besprechen wir anhand Ihres Vorhabens.",
  ],
  [
    "In welchen Regionen sind Sie tätig?",
    "Wir arbeiten in Köln, Düsseldorf und in weiteren Orten in Nordrhein-Westfalen. Nennen Sie uns bei der Anfrage bitte den Projektort.",
  ],
  [
    "Kann ich einzelne Renovierungsarbeiten anfragen?",
    "Ja. Beschreiben Sie uns den Raum und die gewünschten Arbeiten. Gemeinsam klären wir den passenden Umfang.",
  ],
  [
    "Wie kann ich ein Bauvorhaben anfragen?",
    "Rufen Sie uns an oder schreiben Sie uns eine E-Mail. Das Projektformular hilft Ihnen, die wichtigsten Angaben zusammenzustellen.",
  ],
  [
    "Arbeiten Sie auch für Gewerbekunden?",
    "Ja. Neben privaten Eigentümern können auch Unternehmen, Hausverwaltungen und Bauträger ein Projekt anfragen.",
  ],
  [
    "Was benötigen Sie für eine erste Einschätzung?",
    "Hilfreich sind der Ort, die gewünschte Leistung, der aktuelle Zustand und der ungefähre Umfang. Einen gewünschten Zeitraum können Sie ebenfalls nennen.",
  ],
];
