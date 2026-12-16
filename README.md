# UZUN Bau & Ausbau

Private, deutschsprachige Website für einen Fachbetrieb für Innenausbau und Renovierung in Nordrhein-Westfalen. Astro erzeugt statisches HTML. Schriften, Bilder, Filme und Karte liegen lokal. Der öffentliche Build enthält ausschließlich die aufbereiteten Dateien aus dem Website-Verzeichnis.

## Starten

Vom Projektstamm aus ausführen. Empfohlen sind Node.js 22.24 und npm 10 oder neuer. Das Projekt bindet Node 22.24 zusätzlich für seine npm-Skripte, damit der Build auf dem vorhandenen Entwicklungsrechner reproduzierbar läuft.

```sh
npm ci
npm run dev
```

Die Konsole zeigt die lokale URL. Für den geprüften Produktionsbuild:

```sh
npm run build
npm run preview -- --port 4321
```

In einer Agenten-Umgebung kann Astro den Server im Hintergrund starten. Mit `npm run dev -- stop` beziehungsweise `npm run preview -- stop` lässt sich der jeweilige Hintergrundserver beenden. Im Vordergrund beendet Strg+C den Prozess.

## Pflege

| Pfad | Inhalt |
| --- | --- |
| `site/src/data/site.ts` | Unternehmensdaten, Kontakte, Navigation, Leistungsbeschreibungen, Bilder, Projekte, FAQ und SEO |
| `site/src/components/` | Inhalt und Markup für die einzelnen Abschnitte |
| `site/src/styles/` | Gestaltungstokens, Layout, Bewegung und Breakpoints |
| `site/src/scripts/` | Galerie, Formulardialog, Validierung, Vergleich und Scrollverhalten |
| `site/public/marke/` | SVG-Logos, vorgeschlagene Modernisierung |
| `site/public/bilder/` und `site/public/film/` | Auslieferungsfertige Medien |
| `motion/` | Fünf aktive HyperFrames-Projekte für acht Filme mit lokalen GSAP-Dateien |
| `artwork/` | Bildvorlagen für Einstieg, Leistungsbereich und Innenraumfilme |
| `docs/qa/` | Bildschirmaufnahmen der lokalen Browserprüfung |

Die JPEG-Dateien im Projektstamm bleiben unveränderte Kundenoriginale. Das Bildskript erzeugt die Webvarianten, ihren Größenindex und das Bildinventar. Es benötigt Python 3 und Pillow mit WebP- und AVIF-Unterstützung.

```sh
python3 scripts/prepare-assets.py
python3 scripts/brand.py
```

Das KI-Symbolbild im Einstieg liegt unter `artwork/innenraum.png`. Bei einem Motivwechsel die Maske des Durchgangs in `site/src/styles/atelier.css` anpassen. Die Leistungsbilder liegen unter `artwork/leistungen/`. Projektgalerie, interaktive Raumdetails und Badvergleich verwenden Aufnahmen des Betriebs. Die Kartendaten liegen lokal vor. Mit Netzwerkzugang, curl und Sharp erzeugt `node scripts/terrain.mjs` das Relief.

## Filmproduktion

Jedes HyperFrames-Projekt hat einen pausierten, frei ansteuerbaren GSAP-Zeitstrahl in seiner `index.html`. Die Zeit in Sekunden gehört zur Komposition. Sichtbare Grafiken starten stumm und laufen in einer Schleife. Außerhalb des Sichtfelds pausieren sie. Bei aktivierter Bewegungsreduktion zeigt die Seite zunächst ein transparentes Standbild. Die Bildwechsel im Leistungsabschnitt werden separat anhand der Scrollposition gesteuert.

| Projekt | Dauer | Einsatz |
| --- | --- | --- |
| `motion/entwurf/` | 15 s | Rohe Wände werden gespachtelt und Dielen verlegt. Eine Trennwand teilt den Raum, anschließend kommen Einrichtung und Licht hinzu. Die Datei heißt `raumteilung.webm`. |
| `motion/spachteln/` | 9 s | Eine Glättkelle verteilt die Spachtelmasse in überlappenden Bahnen auf der Wand. |
| `motion/schichten/` | 9 s | Vier Schichten mit gestaffelt bewegten Holzleisten und mitlaufenden Beschriftungen |
| `motion/signatur/` | 5 s | Aus den Konturen des Logos setzen sich Dach und Schriftzug zusammen. |
| `motion/werkstatt/` | 3 × 8 s + 12 s | Grundriss, Materialmuster, Boden im Innenraum und Ausbau der Küche für die vier Schritte der Zusammenarbeit |

Die vier Werkstattfilme teilen sich eine Zeitleiste. `motion/werkstatt/studies.js` enthält ihre Geometrie und Bewegung. Die Geometrie für Raumteilung und Spachtelarbeiten entsteht in der jeweiligen `raum.js`. Die früher verwendete Komposition `motion/raumbogen/` ist als Quelle archiviert. Sie ist vom Standardrender und von der Website ausgenommen.

Das gemeinsame Raytracing für Raumteilung, Spachtelarbeiten, Schichten und Werkstatt liegt unter `motion/studio/`. Nach Änderungen an `tracer.cpp` oder `scene.js` erzeugt `python3 motion/author.py` die vier lokalen `studio.js`-Dateien neu. Nur dieser optionale Schritt benötigt das Python-Paket `ziglang==0.14.1`. Das WebAssembly-Modul wird ausschließlich bei der Filmproduktion ausgeführt.

Das Renderskript validiert die Projekte und rendert mit HyperFrames 0.8.34 transparente PNG-Sequenzen mit 30 Bildern pro Sekunde. FFmpeg codiert daraus VP9-WebM mit Alphakanal. Für Raumteilung, Spachtelarbeiten und Schichten lädt die Seite bis 700 Pixel eine kleinere Fassung. Die Signatur und die vier Werkstattfilme haben jeweils eine gemeinsame Fassung für alle Bildschirmbreiten. Pillow erzeugt das transparente Standbild und eine animierte WebP-Fassung mit 15 Bildern pro Sekunde für Browser, die transparentes Video oder automatische Wiedergabe einschränken. Benötigt werden Node, der HyperFrames-Chromiumbrowser, FFmpeg mit libvpx-vp9 und eine Python-Umgebung mit Pillow.

```sh
npx --yes hyperframes@0.8.34 preview motion/entwurf
./scripts/render-motion.sh
npm run build
```

`HYPERFRAMES_BIN` kann auf eine bereits vorhandene CLI zeigen. Mit `./scripts/render-motion.sh entwurf` lässt sich der Innenausbau einzeln rendern. `./scripts/render-motion.sh entwurf spachteln werkstatt` erzeugt die sechs Filme für die Leistungen und die Zusammenarbeit einschließlich Standbildern und WebP-Schleifen. Die fertigen Medien sind enthalten. Die Arbeitsweise folgt der [offiziellen HyperFrames-Dokumentation](https://hyperframes.heygen.com/).

## Anfragen

Ohne Endpunkt validiert das Formular lokal. Es erzeugt einen `mailto:`-Entwurf mit Leistung, Ort und Kontaktdaten. Der Nutzer öffnet das E-Mail-Programm und versendet die Nachricht selbst. Während der Formularbearbeitung findet keine Übertragung statt. Telefon und E-Mail sind direkt erreichbar.

Für den Produktionsanschluss `site/.env.example` nach `site/.env` kopieren. `PUBLIC_INQUIRY_ENDPOINT` erwartet einen relativen Pfad auf demselben Host, beispielsweise `/api/anfrage`. Der Host muss diesen Pfad an einen eigenen Server oder eine Funktion weiterleiten. Den Zugang zum Maildienst ausschließlich auf dem Server hinterlegen.

Der Client sendet JSON per POST mit den Zeichenketten `name`, `email`, `phone`, `customer`, `service`, `location`, `description` und dem booleschen Feld `privacy`. Der Endpunkt muss eingehende Felder selbst prüfen, Größen begrenzen und die Anfrage erst nach tatsächlicher Annahme mit HTTP 2xx und `{"accepted":true}` bestätigen. Geeignete Annahme ist beispielsweise die dauerhafte Einreihung zur Zustellung. Andere Antworten und Zeitüberschreitungen lassen alle Eingaben für die weitere Klärung stehen. Der Client verhindert parallele Übermittlungen im selben Formular.

## Freigegebene Veröffentlichung

Zur Auslieferung genügt ein statischer HTTPS-Host mit Unterstützung für Verzeichnisindexseiten. Ausschließlich den **Inhalt von `site/dist/`** auf den Host übertragen. Ein externer Vorschauserver braucht Zugriffsschutz, wenn der Inhalt privat bleiben soll. Suchmaschinenanweisungen sind davon unabhängig.

`PUBLIC_SITE_URL` bezeichnet den vollständigen HTTPS-Ursprung der endgültigen Domain. Erst mit dieser Angabe und `PUBLIC_INDEXING=true` erstellt der Build eine befüllte Sitemap und gibt die Indizierung frei. Die Demo liefert `noindex`, eine gesperrte robots.txt und eine leere Sitemap. Jede Änderung dieser Variablen erfordert einen neuen Build.

## Übergabe

- [Designsystem](DESIGN.md)
- [Bildinventar](docs/BILDINVENTAR.md)
- [Qualitätsprüfung](docs/QA.md)
- [Freigabe vor Veröffentlichung](docs/FREIGABE.md)
