import images from "./images.json";

export const company = {
  name: "UZUN Bau & Ausbau",
  phone: "+49 155 68200821",
  tel: "+4915568200821",
  email: "info-uzunbau@web.de",
  founded: "2026-08",
  regions: ["Köln", "Düsseldorf", "Nordrhein-Westfalen"],
  slogan: "Innenausbau im Bestand.",
};
export const seo = {
  title: "Innenausbau & Kernsanierung in NRW | UZUN Bau & Ausbau",
  description:
    "UZUN Bau & Ausbau renoviert Wohnungen und Gewerberäume in Köln, Düsseldorf und ganz NRW. Vom Trockenbau über Spachtel- und Malerarbeiten bis zur Kernsanierung.",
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
  innenraum: "KI-Symbolbild eines Handwerkers im UZUN-Shirt, der eine Wandkante in einem renovierten Altbau prüft",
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

type Service = {
  name: string;
  description: string;
  caption: string;
  motif: string;
} & (
  | { film: "raumteilung" | "spachteln"; title: string }
  | { image: PhotoKey }
);

export const services: Service[] = [
  {
    name: "Innenausbau",
    description:
      "Aus einem großen Wohnraum kann ein separates Arbeitszimmer entstehen. Wir setzen Trockenbauwände und planen die Türöffnung so, dass beide Bereiche gut zugänglich bleiben.",
    film: "raumteilung",
    title: "Rohe Wände werden gespachtelt, Dielen verlegt und ein Arbeitszimmer mit Schiebetür eingerichtet",
    caption: "Innenausbau · 3D-Studie",
    motif: "M3 26V6h26v20H18m-6 0H3m10-20v9h6m-6 0v5m5 6v-6a6 6 0 0 0-6 6",
  },
  {
    name: "Kernsanierung",
    description:
      "Wir entfernen alte Beläge und nicht mehr benötigte Einbauten. Anschließend bereiten wir Wände, Decken und Böden für den neuen Innenausbau vor.",
    image: "leistung-fenster",
    caption: "KI-Visualisierung · Freigelegte Wand",
    motif: "m3 13 13-8 13 8-13 8Zm0 5 13 8 13-8M3 23l13 8 13-8",
  },
  {
    name: "Spachtelarbeiten",
    description:
      "Wir schließen Fugen, gleichen Unebenheiten aus und spachteln bei Bedarf ganze Wand- und Deckenflächen. Nach dem Trocknen schleifen wir die Flächen für den Anstrich.",
    film: "spachteln",
    title: "Eine Glättkelle zieht die Spachtelmasse in überlappenden Bahnen ab",
    caption: "Wand glätten · 3D-Studie",
    motif: "M3 7h26l-4 12H7ZM9 19v3h14v-3m-9 3v5a2 2 0 0 0 4 0v-5",
  },
  {
    name: "Malerarbeiten",
    description:
      "Wir schützen Böden und Türrahmen, grundieren den Untergrund nach Bedarf und streichen Wände und Decken. Bei farbigen Flächen achten wir auf saubere Abschlüsse an Ecken und Kanten.",
    image: "leistung-wand",
    caption: "KI-Visualisierung · Farbkante",
    motif: "M4 5h18v7H4zM22 8h5v9H15v5m-2 0h4v8h-4z",
  },
  {
    name: "Renovierung",
    description:
      "Für eine komplette Wohnung oder einzelne Zimmer kombinieren wir die nötigen Arbeiten. Wir stimmen mit Ihnen ab, was bleiben soll und in welcher Reihenfolge wir die Räume renovieren.",
    image: "leistung-kueche",
    caption: "KI-Visualisierung · Küche im Bestand",
    motif: "M3 10h22l-5-5m9 17H7l5 5M8 15h15",
  },
];
export const projects: { key: PhotoKey; title: string; category: string }[] = [
  { key: "wohnraum", title: "Akzentwand im Wohnraum", category: "Malerarbeiten" },
  { key: "fliese", title: "Fliesen an der Vorwand", category: "Badsanierung" },
  { key: "flur", title: "Durchgehender Boden im Flur", category: "Innenausbau" },
];
export const process = [
  [
    "anfrage",
    "Ein Stift zeichnet die Raumaufteilung",
    "Anfrage",
    "Welche Räume möchten Sie verändern? Beschreiben Sie uns den heutigen Zustand, die ungefähre Fläche und Ihre Wünsche.",
  ],
  [
    "abstimmung",
    "Vier Oberflächen im Musterkasten",
    "Abstimmung",
    "Wir klären, welche Flächen erhalten bleiben, wo neue Wände entstehen und welche Farben und Bodenbeläge zu Ihnen passen.",
  ],
  [
    "umsetzung",
    "Bodenbelag und Sockelleisten werden im bestehenden Raum verlegt",
    "Umsetzung",
    "Wir schützen die Flächen, die erhalten bleiben. Beim Ausbau achten wir besonders auf die Anschlüsse zwischen Wand, Boden und Sockelleiste.",
  ],
  [
    "fertigstellung",
    "Die Wände werden gespachtelt und grün gestrichen. Die Küche wird eingerichtet und die Leuchten gehen an.",
    "Übergabe",
    "Wir gehen mit Ihnen durch die renovierten Räume. Gemeinsam prüfen wir die Oberflächen, die Anschlüsse an Türen und die Übergänge zwischen den Böden.",
  ],
] as const;
export const faq = [
  [
    "Welche Arbeiten übernimmt UZUN?",
    "Wir sind auf den Innenausbau bestehender Wohnungen und Gewerberäume spezialisiert. Dazu gehören Trockenbau, Spachtel- und Malerarbeiten sowie Renovierungen und Kernsanierungen im Innenbereich.",
  ],
  [
    "Kann ich nur eine Wand spachteln oder streichen lassen?",
    "Ja. Nennen Sie uns die ungefähren Maße und beschreiben Sie die Oberfläche. Hilfreich ist auch, ob alte Farbe, Tapete oder Fliesen entfernt werden müssen.",
  ],
  [
    "Was gehört zu einer kompletten Renovierung?",
    "Das hängt vom Zustand der Räume ab. In einer Wohnung kann das zum Beispiel heißen, alte Tapeten zu entfernen, Wände glatt zu spachteln und anschließend die Wände und Decken zu streichen.",
  ],
  [
    "Wie planen wir eine neue Raumaufteilung?",
    "Zeigen Sie uns, wo Türen, Fenster und Heizkörper liegen und wofür Sie den Raum nutzen möchten. Eine einfache Skizze mit Maßen hilft, die Position einer Trennwand und den Zugang zu beiden Bereichen zu besprechen.",
  ],
  [
    "Wo in NRW arbeiten Sie?",
    "Wir renovieren private und gewerblich genutzte Räume in Köln, Düsseldorf und weiteren Orten in Nordrhein-Westfalen. Geben Sie bei der Anfrage bitte den Ort oder die Postleitzahl an.",
  ],
  [
    "Was benötigen Sie für eine erste Einschätzung?",
    "Nennen Sie uns den Ort, die Anzahl und Größe der Räume, die gewünschten Arbeiten und möglichst Ihren Zeitrahmen. Fotos vom jetzigen Zustand können Sie Ihrer E-Mail beifügen.",
  ],
];
