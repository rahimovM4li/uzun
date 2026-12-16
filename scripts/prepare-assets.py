"""Rebuild local derivatives with Pillow. Customer originals stay outside the web root."""
from pathlib import Path
from PIL import Image, ImageOps, ImageEnhance
import hashlib, json
from collections import defaultdict

root=Path(__file__).resolve().parents[1]
out=root/'site/public/bilder'
out.mkdir(parents=True,exist_ok=True)
selection={
 'innenraum':('artwork/innenraum.png','KI-Symbolbild im Einstieg'),
 'wohnraum':('PXL_20261121_131113240.jpg','Innenausbau, Projektstrecke und Innenraummotiv'),
 'material':('PXL_20261121_130941469.jpg','Oberflächendetail im Materialfächer'),
 'flur':('PXL_20261121_131037160.jpg','Wohnungsflur in der Projektstrecke'),
 'fenster':('IMG-20261115-WA0005.jpg','Rückbau und Sanierung im Bestand'),
 'fliese':('IMG-20261115-WA0000.jpg','Detail der Fliesenverlegung, Werkstatt und Haltung'),
 'bad-vorher':('IMG-20261115-WA0020.jpg','Vorwand und Estrich vor den Fliesenarbeiten'),
 'bad-nachher':('IMG-20261115-WA0014.jpg','Gleicher Raum während der Verlegung'),
 'wand':('PXL_20261121_131107959.jpg','Interaktive Detailansicht mit Farbkante, Fensterlaibung und Sockelleiste'),
 'kueche':('PXL_20261121_130933245.jpg','Renovierung und Bildstrecke')
}
for name in ['wohnraum','kueche','fenster','wand']:
 selection['leistung-'+name]=('artwork/leistungen/'+name+'.png','KI-Visualisierung im Leistungsbereich')
manifest={}
for key,(file,_) in selection.items():
 img=ImageOps.exif_transpose(Image.open(root/file)).convert('RGB')
 if key!='innenraum' and not key.startswith('leistung-'):
  img=ImageEnhance.Color(img).enhance(.94)
  img=ImageEnhance.Contrast(img).enhance(1.035)
 widths=sorted(set(min(w,img.width) for w in ([480,800,1200,1536] if key=='innenraum' or key.startswith('leistung-') else [420,760,1200])))
 for w in widths:
  thumb=img.resize((w,round(img.height*w/img.width)),Image.Resampling.LANCZOS)
  thumb.save(out/f'{key}-{w}.webp',quality=87 if key.startswith('leistung-') else (86 if key=='innenraum' else 84),method=6)
  if key=='innenraum':
   thumb.save(out/f'{key}-{w}.avif',quality=61,speed=6)
 manifest[key]={'width':img.width,'height':img.height,'widths':widths}
 if key=='innenraum':
  ImageOps.fit(img,(1200,630)).save(out/'innenraum-vorschau.jpg',quality=90)
(root/'site/src/data/images.json').write_text(json.dumps(manifest,indent=2)+'\n')
groups=defaultdict(list)
for p in sorted(root.glob('*.jpg'),key=lambda p:(len(p.name),p.name)):
 groups[hashlib.sha256(p.read_bytes()).hexdigest()].append(p)
notes=['# Bildinventar','',f'{sum(map(len,groups.values()))} angelieferte JPEG-Dateien, {len(groups)} unterschiedliche Dateiinhalte. Die Gruppierung beruht auf SHA-256. Die Ausrichtung folgt den EXIF-Daten.','',
'| Original und identische Kopien | Pixel nach Ausrichtung | Sichtung und Verwendung |','| --- | --- | --- |']
# Visual notes for the unused angles in the customer contact sheet.
unused={
 'WA0001':'Fliesenarbeit im engen Hochformat, schräger Blick durch die Tür. Ähnliche Details sind frontaler vorhanden.',
 'WA0002':'Halbhoher Fliesenspiegel mit Fenster und Hocker. Starkes Gegenlicht, Reserve für den Baufortschritt.',
 'WA0003':'Offene Rohrführung im Boden. Aussagekräftiger technischer Zustand, unruhiger Ausschnitt für den Einstieg.',
 'WA0004':'Nahansicht der gefliesten Vorwand und des Fensterraums. Engere Variante des gezeigten Fliesendetails.',
 'WA0007':'Nivellierkeile an der Außenkante, enger Hochformatausschnitt. Detailreserve.',
 'WA0009':'Wanne und Abbruchmaterial. Authentischer Rückbau, keine Zuordnung als fertige Referenz.',
 'WA0010':'Bodenfliesen mit Montagekeilen unter einem Fenster. Alternativer Bauzustand zur sichtbaren Verlegung.',
 'WA0011':'Rohrführung und geöffneter Boden, warmer Farbstich. Nahe Variante zu WA0003.',
 'WA0012':'Gefliester Boden und Vorwand nach Entfernen der Keile. Eingangsperspektive für den verwendeten Vergleich weniger ähnlich.',
 'WA0013':'Offener Bodenausschnitt an der Wand im Querformat. Geeignet für technische Dokumentation.',
 'WA0015':'Beplankte Vorwand mit offenen Anschlüssen. Schräger enger Ausschnitt, dokumentarische Reserve.',
 'WA0016':'Montierte WC-Keramik im Nahbereich. Begrenzter Raumkontext und persönlicher Gegenstand am Bildrand.',
 'WA0017':'Blick durch die Wandöffnung in einen Raum im Rückbau. Dunkler Vordergrund, Raumfolge sichtbar.',
 'WA0019':'Fenster in freigelegter Wand mit sichtbaren Leitungen. Sachliche Dokumentation im Querformat.',
 'WA0021':'Türflucht während des Rückbaus. Enges Bildfeld, geringe Lichttrennung.',
 'WA0022':'Keramik, Installationswand und offene Leitungen. Schmaler Ausschnitt, Bauzustand sichtbar.',
 'WA0023':'Farbige Beplankung mit Installationsöffnungen am Fenster. Technisches Detail mit deutlichem Farbstich.',
 'WA0024':'Vorwand und WC unter dem Dachfenster. Seitlicher Blick, für den Vergleich zu stark versetzt.',
 '130912995':'Wohnraum mit Fenster, Deckenleuchte und dunkler Matte. Dunkler als die ausgewählte Raumperspektive.',
 '130917867':'Zweiter Blick auf Fensterwand und Boden, wenig räumliche Tiefe. Reserve.',
 '131021412':'Bodenachse und Türanschlüsse im Flur. Ähnliche Ansicht zur ausgewählten Fluraufnahme.',
 '131029018':'Flur mit weiteren Türöffnungen und Sprechanlage. Weitere Variante der Raumfolge.',
 '131043821':'Innenraum mit Boden und Bett am rechten Rand. Persönliche Einrichtung, enges Motiv.',
 '131047396':'Innenraum mit Bett, Kleidung und Fensterausblick. Wegen persönlicher Gegenstände zurückgestellt.'
}
for group in sorted(groups.values(),key=lambda g:g[0].name):
 p=group[0]; im=ImageOps.exif_transpose(Image.open(p))
 note=next((v for f,v in selection.values() if f==p.name),None)
 if not note:
  if p.name.startswith('PHOTO'):note='Visitenkarte, Referenz für das vorgeschlagene Firmenzeichen. Druckbild bleibt intern.'
  elif '0025' in p.name:note='Bildschirmaufnahme mit Bedienoberfläche. Ausgeschlossen.'
  else:note=next((v for k,v in unused.items() if k in p.name),'Dokumentarische Reserve.')
 notes.append(f"| {'<br>'.join(x.name for x in group)} | {im.width} × {im.height} | {note} |")
notes+=['','## Redaktionelle Auswahl','',
'Die hochauflösenden Hochformate zeigen fertige Innenräume bei unterschiedlichem Tageslicht. Wohnraum und Flur haben lesbare Raumachsen. Die Küchenansicht enthält private Einrichtungsgegenstände. Die Baustellenbilder sind komprimiert und eignen sich vor allem als Zustands- und Materialdetails. Das Dachbad ist an Dachfenster, Vorwand rechts und Anschlüssen wiederzuerkennen. Der Blickwinkel ändert sich zwischen den Bauständen.','','## Ableitungen und Freigabe','',
'Alle publizierbaren Ableitungen liegen unter site/public/bilder. Sie enthalten keine übernommenen EXIF- oder Standortdaten. Die Bearbeitung der Kundenfotos in der Projektgalerie beschränkt sich auf Ausrichtung, Skalierung, dezente Farb- und Kontrastanpassung und Ausschnitte. Das Material und der Bauzustand bleiben erhalten. Die Auswahl zeigt bei der Sichtprüfung keine erkennbaren Personen, Adressen oder Kennzeichen. Eigentums- und Nutzungsrechte sowie Innenraumansichten und Ausblicke sind vom Auftraggeber freizugeben. Die hochauflösenden Originaldateien bleiben unverändert.\n\nVier Innenraummotive wurden mit ImageGen neu visualisiert. Drei davon begleiten die Leistungen Kernsanierung, Renovierung und Malerarbeiten. Die Wohnraumstudie bleibt in Reserve. Als Referenzen dienten die 760-Pixel-Fassungen von `wohnraum`, `kueche`, `fenster` und `wand`. Die Master liegen unter `artwork/leistungen/`. Abweichungen bei Licht, Perspektive, Einrichtung und Details sind möglich. Die Motive sind als KI-Visualisierungen gekennzeichnet. Die Projektgalerie verwendet weiterhin Kundenfotos.','',
'Das Titelmotiv zeigt einen Handwerker bei der Wandkontrolle im renovierten Altbau. Das Bild wurde mit ImageGen und dem UZUN-Schriftzug als Vorlage für den Textildruck erzeugt. Es ist als KI-Symbolbild gekennzeichnet. Die Person und der abgebildete Raum sind fiktiv. Die Vorlage liegt unter `artwork/innenraum.png`. Die 3D-Modelle der Filme sind illustrative Entwürfe.']
notes += ['','## Materialfächer','','Für die Materialansichten wurden Ausschnitte der Kundenaufnahmen von Boden, Fliese und Wand gewählt. Die Bezeichnung Holzoptik beschreibt das Aussehen der Oberfläche.','','## Weitere Bildquellen','','Das Ausgangsmaterial für den Landesumriss stammt aus dem frei nutzbaren Admin-1-Datensatz von Natural Earth. Die Website enthält einen vereinfachten lokalen SVG-Pfad und zwei Stadtmarken. [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)\n\nDas Relief basiert auf [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) im Terrarium-Format, Stand 16. Dezember 2026. `scripts/terrain.mjs` projiziert die Höhen auf den NRW-Ausschnitt, schattiert und färbt das Relief ein und speichert das Ergebnis lokal als WebP. Europe terrain data produced using Copernicus data and information funded by the European Union – EU-DEM layers. [Datenquellen und Lizenzen](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)\n\nDie sieben SVG-Dateien in `site/public/marke/` bilden den vorgeschlagenen Zeichensatz. Die acht Filmposter sind Einzelbilder der jeweiligen HyperFrames-Komposition. Für die Studien zu Raumteilung, Spachteltechnik, Material und Zusammenarbeit berechnet der lokale Renderer die Geometrie, Materialien und Beleuchtung aus den Szenen in `motion/`. Schriftlizenzen liegen in `site/public/lizenzen/`.']
(root/'docs/BILDINVENTAR.md').write_text('\n'.join(notes)+'\n')
