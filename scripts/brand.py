from pathlib import Path
out=Path(__file__).resolve().parents[1]/'site/public/marke'
roof='<path d="M1 34 47 7l21 12V8h8v16l18 11H82L47 15 13 34Z"/><path d="M41 23h5v5h-5zm7 0h5v5h-5zm-7 7h5v5h-5zm7 0h5v5h-5z"/>'
u='M0 0h7v16q0 6 7 6t7-6V0h7v16q0 12-14 12T0 16Z'
word=f'<path d="{u}"/><path d="M32 0h27v6L41 21h18v6H31v-6L49 6H32Z"/><path transform="translate(63 0)" d="{u}"/><path d="M96 0h7l17 17V0h7v27h-7L103 10v17h-7Z"/>'
sub='<text x="0" y="41" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="9.5" textLength="127" lengthAdjust="spacing">BAU &amp; AUSBAU</text>'
def svg(file,box,content,fill='#171918'):
 (out/(file+'.svg')).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}" role="img" aria-label="UZUN Bau &amp; Ausbau"><g fill="{fill}">{content}</g></svg>\n')
for name,color in [('dunkel','#171918'),('hell','#F5F1E9')]:
 svg('primaer-'+name,'0 0 145 87',f'<g transform="translate(14 -6) scale(1.24)">{roof}</g><g transform="translate(9 42)">{word}{sub}</g>',color)
 svg('horizontal-'+name,'0 0 215 54',f'<g transform="translate(0 3) scale(.80)">{roof}<path d="M16 37h5v10h55V37h5v15H16z"/></g><g transform="translate(85 7)">{word}{sub}</g>',color)
svg('mobil','0 0 145 87',f'<g transform="translate(14 -6) scale(1.24)">{roof}</g><g transform="translate(9 42)">{word}{sub}</g>','#F5F1E9')
svg('signet','0 0 95 56',roof+'<path d="M16 37h5v10h55V37h5v15H16z"/>')
svg('favicon','0 0 96 96',f'<rect width="96" height="96" fill="#171918"/><g transform="translate(1 17)" fill="#C58B55">{roof}<path d="M16 37h5v10h55V37h5v15H16z"/></g>')
