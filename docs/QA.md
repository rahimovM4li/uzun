# Qualitätsprüfung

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

Der neue Rundbogenfilm spielt ausschließlich in „Aus Ideen wird Wirklichkeit“. Die Rohbauansicht verwendet die eigene axonometrische Modellmontage. HyperFrames meldete für alle vier Kompositionen jeweils null Lintfehler und null Warnungen. Der Rundbogenfilm umfasst 288 Bilder bei 24 Bildern pro Sekunde. Die Fahrt überquert die Türschwelle und die Spitzen beider geöffneten Flügel. Beim Übergang aus dem Innenraum erscheint die Bogenzeichnung. Erstes und letztes Produktionsbild stimmen in allen Farbkanälen und im Alphakanal pixelgenau überein. Geprüft wurden getrennte Videodateien, automatische Wiedergabe, Schleifensprung, Alpha, Pause und Ersatzdarstellung. [Rundbogenfilm](qa/filmstudie-raumbogen.jpg) · [Rohbaumontage](qa/filmstudie-entwurf.jpg) · [Schichtenstudie](qa/filmstudie-schichten.jpg) · [Zeichenstudie](qa/filmstudie-signatur.jpg)

## Betriebsgrenzen

Produktionshosting, tatsächlicher Posteingang, rechtliche Angaben und Rechtefreigaben sind Bestandteil der Kundenfreigabe. Der ausgelieferte Webauftritt besteht aus statischen Dateien. Der npm-Audit der Produktionsabhängigkeiten meldete null Befunde. Im Entwicklungsbaum meldete npm vier moderate Einträge in der SVGO-Selektorkette des Buildwerkzeugs. [Freigabecheckliste](FREIGABE.md)
