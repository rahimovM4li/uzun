from pathlib import Path
def project(x,y,z):
 return (565+x*.91-y*.8,313+x*.34+y*.45-z)
def coords(pts):
 return ' '.join('%.2f,%.2f'%project(*p) for p in pts)
def panel(pts,color):
 return f'<polygon points="{coords(pts)}" fill="{color}"/>'
def block(x,y,z,w,d,h,colors,cl=''):
 X=x+w;Y=y+d;Z=z+h
 return f'<g class="{cl}" stroke="#292622" stroke-width="1">'+panel([(x,Y,z),(X,Y,z),(X,Y,Z),(x,Y,Z)],colors[1])+panel([(X,y,z),(X,Y,z),(X,Y,Z),(X,y,Z)],colors[2])+panel([(x,y,Z),(X,y,Z),(X,Y,Z),(x,Y,Z)],colors[0])+'</g>'
def line(points,cl=''):
 return f'<polyline class="{cl}" points="{coords(points)}" fill="none" stroke="#cc9c6f" stroke-width="1.6"/>'
stone=['#ded2ba','#a59882','#847766']; wood=['url(#wood)','#a36c41','#815632']; glass=['#777c73','#595e56','#383f3d']; concrete=['url(#stone)','#9a9489','#716e64']
def arch():
 parts=[block(-125,-95,-20,280,190,20,concrete,'slab'),block(-109,-75,0,241,16,104,stone,'wall'),block(-118,-62,0,18,140,104,stone,'wall'),block(-98,44,0,218,10,101,glass,'wall')]
 for x in range(-95,116,26): parts.append(block(x,52,0,3,3,101,wood,'mullion'))
 parts.append(block(122,-66,0,11,145,105,wood,'wall'))
 for y in range(-64,74,7): parts.append(block(131,y,0,4,3,102,wood,'mullion'))
 parts.append(block(-138,-87,102,299,183,17,concrete,'slab'))
 parts.append(block(-115,-73,119,235,135,67,stone,'upper'))
 parts.append(block(-121,57,120,204,6,56,glass,'upper'))
 for x in range(-118,85,29):parts.append(block(x,63,120,3,3,56,wood,'upper'))
 parts.append(block(-139,-85,181,292,170,13,concrete,'roof'))
 return ''.join(parts)
grid=''.join(line([(-290,i,-22),(300,i,-22)])+line([(i,-245,-22),(i,245,-22)]) for i in range(-240,260,35))
plan=''.join(line([(-145,-93,z),(161,-93,z),(161,96,z),(-145,96,z),(-145,-93,z)],'trace') for z in [0,103,195])+''.join(line([(x,y,-22),(x,y,210)],'trace') for x in [-145,161] for y in [-93,96])
defs='<defs><pattern id="wood" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><rect width="9" height="9" fill="#b68e64"/><path d="M0 0V9M5 0V9" stroke="#8c643e" stroke-width=".7"/></pattern><pattern id="stone" width="13" height="17" patternUnits="userSpaceOnUse"><rect width="13" height="17" fill="#c6bdab"/><path d="m2 3 2 1m5 7 1-1" stroke="#a49b88" stroke-width="1"/></pattern></defs>'
model=arch()
def stage(art, view_box):
 return f'<svg viewBox="{view_box}" width="1000" height="500" aria-hidden="true">{defs}{art}</svg>'

def write(key,dur,art,js):
 path=Path('motion')/key/'index.html'
 path.write_text(f'''<!doctype html><html lang="de"><head><meta charset="utf-8"><title>UZUN · {key}</title><script src="gsap.min.js"></script>
<style>
*{{box-sizing:border-box}}html,body{{margin:0;width:100%;height:100%;background:transparent}}main{{position:relative;width:1000px;height:500px;overflow:hidden;background:transparent}}
main>svg{{position:absolute;inset:0}}.trace{{stroke-dasharray:1250;stroke-dashoffset:0}}.motto{{font:27px Arial,sans-serif;fill:#f5f1e9;letter-spacing:-.7px}}
</style></head><body><main data-composition-id="{key}" data-start="0" data-width="1000" data-height="500" data-duration="{dur}">{art}</main>
<script>const tl=gsap.timeline({{paused:true,defaults:{{ease:'power2.inOut'}}}});{js}
window.__timelines=window.__timelines||{{}};window.__timelines['{key}']=tl;</script></body></html>''')

# The facade photograph appears as a material detail of the model, with the page visible around both.
detail = '''<defs><clipPath id="detail-window"><circle cx="822" cy="142" r="96"/></clipPath></defs>
<g class="detail"><path d="M578 207l98 -65h50" fill="none" stroke="#99643e" stroke-width="2"/>
<circle cx="578" cy="207" r="4" fill="#99643e"/><image href="studie.webp" x="726" y="46" width="192" height="192" preserveAspectRatio="xMidYMid slice" clip-path="url(#detail-window)"/>
<circle cx="822" cy="142" r="97" fill="none" stroke="#926b4f" stroke-width="1.5"/></g>'''
footprint = '<g opacity=".23">'+grid+'</g>'
building = '<g class="building">'+footprint+'<g class="model">'+model+'</g>'+plan+'</g>'
write('entwurf',10,stage(building+detail,'165 17 835 450'),"""
tl.from('.trace',{strokeDashoffset:1250,stagger:.07,duration:1.7},0)
.from('.slab',{y:-45,opacity:0,stagger:1.55,duration:1},1.45)
.from('.wall',{y:-42,opacity:0,stagger:.13,duration:1.12},2.1)
.from('.mullion',{opacity:0,stagger:.03,duration:.65},2.92)
.from('.upper',{y:-35,opacity:0,stagger:.05,duration:1},4)
.from('.roof',{y:-58,opacity:0,duration:1.1},4.75)
.to('.trace',{opacity:.22,duration:1.1},4.7)
.to('.building',{x:-120,duration:1.2},6.15)
.from('.detail',{opacity:0,duration:1.15},6.4)
.to('.detail',{opacity:0,duration:.65},8.68)
.to('.building',{x:0,duration:1},8.85)
.to('.model,.trace',{opacity:0,duration:.9},9.1);
""")
layers=''.join(block(-100,-75,z,238,154,th,c,f'layer layer{i}') for i,(z,th,c) in enumerate([(0,23,concrete),(63,13,stone),(119,8,wood),(171,6,['#efdfc0','#d3c3a7','#aa9a81'])]))
labels=''.join(f'<g class="call"><path d="M{620+i*5} {y}h75l23 -15h28" fill="none" stroke="#b48b66"/><text x="755" y="{y-11}" fill="#4b392c" font-family="Arial,sans-serif" font-size="18">{t}</text></g>' for i,(y,t) in enumerate([(360,'Tragplatte'),(293,'Ausgleich'),(241,'Holz'),(187,'Oberfläche')]))
write('schichten',8,stage(footprint+layers+labels,'220 63 730 365'),"""
tl.from('.layer0',{opacity:0,y:18,duration:.7},0)
.from('.layer1',{y:48,opacity:0,duration:1.2},.55)
.from('.layer2',{y:100,opacity:0,duration:1.55},.78)
.from('.layer3',{y:151,opacity:0,duration:1.7},1)
.from('.call',{x:14,opacity:0,stagger:.25,duration:.65},2.4)
.to('.call',{opacity:0,duration:.75},5.65)
.to('.layer1',{y:40,duration:1.25},6.1)
.to('.layer2',{y:83,duration:1.35},6.15)
.to('.layer3',{y:127,duration:1.25},6.02)
.to('.layer',{opacity:0,duration:.65},7.35);
""")
signature = '<g stroke="#c58b55" fill="none"><path class="guide trace" d="M95 335 500 100l415 240M90 208h820M500 78v300"/></g><image class="signature" x="355" y="67" width="290" height="195" href="marke.svg"/><text class="motto" x="500" y="312" text-anchor="middle">Wir bauen Ihre Ideen.</text>'
write('signatur',4,stage(signature,'75 -18 850 425'),"""
tl.from('.guide',{strokeDashoffset:1250,duration:1.25},0)
.from('.signature',{clipPath:'inset(0 100% 0 0)',duration:1.25},.7)
.to('.guide',{opacity:.15,duration:.9},1.3)
.from('.motto',{y:12,opacity:0,duration:.8},1.7)
.to('.guide,.signature,.motto',{opacity:0,duration:.5},3.5);
""")
