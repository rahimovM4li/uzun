# Qualitätsprüfung

## Innenausbau im Bestand vom 16. Dezember 2026

Der lokale Produktionsbuild wurde in Chromium bei 1440 und 572 Pixeln sowie in mobilem WebKit bei 390 Pixeln geprüft. Die Layoutprüfung mit 31 Breiten von 320 bis 1920 Pixeln ergab in beiden Engines keinen horizontalen Überlauf.

- Die neue Titelaufnahme wurde bei Breiten von 320 bis 2560 Pixeln auf den Bildausschnitt geprüft. In Chromium und WebKit wurden das Verschieben beider Bildebenen und die Rückkehr zur Ausgangsposition getestet. Für beide Ebenen genügte ein Download. Bei reduzierter Bewegung blieb das Bild unverändert.
- Einzelnes Titelmotiv ohne Bildwechsel, Direktlink zum Bad, Tastaturbedienung des Vergleichs, Mobilmenü, Vorauswahl aller fünf Leistungen und Pflichtfeldfehler im Anfrageformular geprüft.
- Das Raumfoto öffnet drei Detailausschnitte. Bildmarken, Tastaturwahl und Rückkehr zur Gesamtansicht wurden geprüft. Die NRW-Karte mit den beiden Stadtmarken blendet beim erneuten Scrollen wieder ein. Mit reduzierter Bewegung bleibt die Karte statisch.
- HyperFrames meldete für Raumteilung, Spachtelarbeiten und die vier Szenen der Zusammenarbeit keine Fehler oder Warnungen. Die Raumteilung umfasst 450 Bilder und die Übergabe 360 Bilder bei jeweils 30 Bildern pro Sekunde. Die transparenten Ränder und der Übergang vom letzten zum ersten Bild wurden auch bei den beiden kleineren Filmfassungen geprüft.
- Automatischer Start im sichtbaren Bereich, Pause, Schleife und Anhalten außerhalb des Bildschirms geprüft. In Chromium blieben bei reduzierter Bewegung die Standbilder bis zur Betätigung der Starttaste sichtbar. Bei blockiertem Autoplay liefen animierte WebP-Dateien.

[Einstieg Desktop](qa/innenausbau-1440.jpg) · [Einstieg 572 px](qa/innenausbau-572.jpg) · [Einstieg 390 px](qa/innenausbau-390.jpg) · [NRW-Karte](qa/gelaende-572.jpg) · [Innenausbau](qa/raumteilung-572.jpg) · [Raumdetails](qa/details-572.jpg) · [Küche](qa/uebergabe-572.jpg) · [Spachtelarbeiten](qa/spachteln-390.jpg) · [Badvergleich](qa/dachbad-1440.jpg)

## Frühere Prüfungen vom 12. und 13. Dezember 2026

Die folgenden Messungen und Bildschirmaufnahmen dokumentieren die früheren Versionen vor der Umstellung auf Innenausbau.

Geprüft wurde der lokal ausgelieferte Produktionsbuild am 12. Dezember 2026. Eine Neuinstallation aus dem Lockfile, der statische Build sowie Entwicklungs- und Vorschauserver wurden erfolgreich ausgeführt.

## Browser und Bedienung

| Prüfung | Ergebnis |
| --- | --- |
| Layout | Chromium bei 320, 375, 390, 430, 768, 1024, 1440 und 1920 Pixeln. Dokumentbreite entsprach jeweils der Fensterbreite. |
| Navigation | Hausmarkierung beim Scrollen, Zeigerwechsel, Verlassen der Navigation und Tastaturfokus geprüft. Die Wahl per Eingabetaste führt zum Abschnitt Kontakt. Auf 320 und 390 Pixeln wurden das Öffnen per Touch, der aktuelle Menüpunkt und das Schließen nach Abschnittswahl geprüft. |
| Bilder | Manueller Titelbildwechsel, synchroner Leistungswechsel und native mobile Bildfolge geprüft. Die Projektgalerie unterstützt Vor/Zurück, Pfeiltasten und Wischgesten. |
| Vergleich | Tastatur und Touch verschieben den Bildteiler. Eine Beschreibung erläutert die beiden Blickwinkel. |
| Kontakt | Service-CTA wählt die Leistung vor. Leere Pflichtfelder erzeugen eine fokussierte Fehlerübersicht und feldbezogene Meldungen. Gültige Angaben ergeben einen korrekt adressierten E-Mail-Entwurf. |
| Zustellschnittstelle | Separater lokaler Build mit Test-Endpunkt. HTTP 503 erhielt die Eingaben, HTTP 202 mit bestätigter Annahme führte zur Eingangsbestätigung. Die Prüfung verwendete simulierte Serverantworten. |
| Bewegung | Die vier transparenten Motiongrafiken starten sichtbar automatisch, laufen in Schleife und pausieren außerhalb des Bildschirms. Der erste Seitenaufruf lädt keine Animation. Reduzierte Bewegung, bewusste Wiederaufnahme und die animierte Ersatzdarstellung bei blockiertem Autoplay wurden separat geprüft. |
| Zweite Browserengine | Mobiles WebKit 27.2 bei 390 Pixeln. Menü, Touch-Galerie, Filmwiedergabe, Formularvalidierung und E-Mail-Entwurf funktionierten. |
| Barrierefreiheit | axe-core meldete in den geprüften Zuständen auf Desktop, Mobilgerät, im Mobilmenü und auf der Datenschutzseite keine Verletzungen der geprüften WCAG-A/AA-Regeln. Ohne JavaScript blieben Inhalte, Abschnittslinks und direkte Kontakte erreichbar. |
| Auslieferung | Keine abgefangenen JavaScript-Fehler oder fehlgeschlagenen Ressourcen im Chromium-Prüflauf. Vorschau mit noindex und Crawling-Sperre. Separater Freigabebuild erzeugte die erwarteten kanonischen URLs und die Sitemap. |

## Labormessung

Lighthouse 13.8.0 mit Headless Chromium 152 und den mobilen beziehungsweise Desktop-Standardprofilen. Die Werte stammen aus einzelnen lokalen Durchläufen. Daten echter Besucher stehen erst nach Veröffentlichung zur Verfügung.

| Profil | Leistung | Barrierefreiheit | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobil | 100 | 100 | 100 | 66 | 1,4 s | 0,003 | 10 ms |
| Desktop | 100 | 100 | 100 | 66 | 0,4 s | 0,001 | 0 ms |

Der SEO-Abzug folgt aus der beabsichtigten Indexierungssperre. Ein separater, ungedrosselter Interaktionslauf mit Menü, Galerie, FAQ und Formular ergab im Browser einen INP von 40 ms. Das Messskript lief ausschließlich in der Prüfumgebung. [Messwerte](qa/messwerte.json)

## Visuelle Prüfung

Für die neue Gestaltung wurden vollständige Seitenansichten, Einzelabschnitte und Zwischenstände beim Scrollen verglichen. Die drei lokalen Schriftfamilien wurden im gerenderten Seitentitel und im Lesetext kontrolliert. Der Slogan erhielt mehr Buchstabenabstand. Bei 320 Pixeln wurden Bildsteuerung und beide Handlungslinks innerhalb des Titelrahmens geprüft. Bei 768 Pixeln stehen Slogan und Anfrage unter dem Modell nebeneinander. [Desktopansicht](qa/seite-1440.jpg) · [Mobilansicht](qa/seite-390.jpg)

Auf Mobilgerät und Desktop wurden der Übergang vom Modell zur Zeichnung, die Rückkehr zum Ausgangsbild und die Öffnung des Materialfächers geprüft. In der Projektmappe wurden das Überlagern und Abdunkeln des ersten Fotos, der Direktsprung zum dritten Motiv und das anschließende Öffnen der Bildansicht getestet. Bei reduzierter Bewegung bleiben Bildausschnitte und Modell statisch. [Modell im Übergang](qa/modellzeichnung-1440.jpg) · [Projektmappe beim Scrollen](qa/projektstapel-1440.jpg) · [Galerie](qa/galerie-1440.jpg) · [Formularfehler](qa/formular-fehler-390.jpg)

### Filmprüfung vom 13. Dezember 2026

Die vier HyperFrames-Kompositionen für Entwurf, Rundbogen, Schichten und Signatur bestehen den Laufzeitcheck und das Linting. Die Layoutprüfung meldet beim Rundbogen drei Warnungen zu den Grenzen des Bildausschnitts. Die Bühne ist größer als das abgerundete Sichtfenster. Beide Türflügel verlassen bei der Durchfahrt den Bildausschnitt. Die gerenderten Sequenzen wurden an diesen Stellen visuell geprüft.

Die transparenten WebM-Filme laufen mit 30 Bildern pro Sekunde. Die Modellmontage hat 300 Bilder, der Rundbogen 360, die Materialstudie 270 und die Signatur 150. Die Kamera passiert beide Türflügel und nähert sich dem hinteren Durchgang. Ein zweites Portal rahmt den Innenraum, bevor die Holzflügel schließen. Die sieben WebM-Dateien wurden dekodiert und auf transparente Ecken, sichtbare Motive und den Wechsel vom letzten zum ersten Bild geprüft. Die vier WebP-Schleifen haben dieselbe Dauer wie die Videos.

Im lokalen Produktionsbuild wurden Chromium bei 320, 390 und 1440 Pixeln sowie WebKit bei 390 Pixeln geprüft. Die Schaltflächen bleiben erreichbar. Autoplay, Wiedereinstieg am Schleifenanfang, Pause und Stopp außerhalb des Sichtfelds funktionieren. Bei reduzierter Bewegung bleiben die Standbilder sichtbar, bis die Wiedergabe ausdrücklich gestartet wird. Bei blockiertem Autoplay zeigte Chromium die animierten WebP-Fassungen. Die vier WebM-Dateien summieren sich auf dem Handy auf 5,77 MB und auf dem Desktop auf 13,03 MB. Beim ersten Seitenaufruf wurde kein Film geladen.

[Rundbogenfilm](qa/filmstudie-raumbogen.jpg) · [Rohbaumontage](qa/filmstudie-entwurf.jpg) · [Schichtenstudie](qa/filmstudie-schichten.jpg) · [Zeichenstudie](qa/filmstudie-signatur.jpg)

### Zusammenarbeit, Leistungsbilder und Karte vom 13. Dezember 2026

Das zusätzliche HyperFrames-Projekt `werkstatt` besteht Linting, Laufzeitprüfung und die Layoutprüfung an acht Zeitpunkten. Die vier Filme haben je 192 Bilder bei 30 Bildern pro Sekunde und zusammen 4,90 MB als WebM. Die dekodierten Sequenzen haben transparente Ecken und durchgängige Bewegung. Der Helligkeitsunterschied am Übergang zum ersten Bild liegt bei allen vier Sequenzen innerhalb der Schwankungen der übrigen Bildwechsel.

Im lokalen Produktionsbuild wurden Autoplay, Transparenz, Schleife, manuelle Pause und das Anhalten außerhalb des Sichtfelds in Chromium bei 648 und 1440 Pixeln sowie WebKit bei 390 Pixeln geprüft. Chromium zeigte bei reduzierter Bewegung zunächst die Standbilder und bei blockiertem Autoplay die animierten WebP-Dateien. Die vier neuen Leistungsbilder wurden in beiden Browsern geladen. Die Galerie verwendet weiterhin die ursprünglichen Fotomotive.

Die Positionen von Rheinturm, Dom und Beschriftungen wurden auf Bildschirmen mit 320, 390, 648 und 1440 CSS-Pixeln kontrolliert. Beim Scrollen ändern sich Neigung und Lichteinfall. Die Pause hält die Kartenbewegung und die Lichtimpulse an. Der Link zu den Kartendaten öffnet den passenden Abschnitt im Impressum.

[Werkstattfilme](qa/werkstatt.jpg) · [Zusammenarbeit](qa/zusammenarbeit-648.jpg) · [Leistung Renovierung](qa/renovierung-390.jpg) · [NRW-Karte](qa/einsatzgebiet-648.jpg)

## Betriebsgrenzen

Produktionshosting, tatsächlicher Posteingang, rechtliche Angaben und Rechtefreigaben sind Bestandteil der Kundenfreigabe. Der ausgelieferte Webauftritt besteht aus statischen Dateien. Der npm-Audit der Produktionsabhängigkeiten meldete null Befunde. Im Entwicklungsbaum meldete npm vier moderate Einträge in der SVGO-Selektorkette des Buildwerkzeugs. [Freigabecheckliste](FREIGABE.md)
