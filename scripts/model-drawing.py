"""Build the registered drawing layer from the generated study, in its original projection."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageOps

root = Path(__file__).resolve().parents[1]
src = Image.open(root / 'artwork/modellstudie.png').convert('RGB')
width, height = src.size
luminance = src.convert('L').filter(ImageFilter.MedianFilter(3))
edges = luminance.filter(ImageFilter.FIND_EDGES)
edges = edges.point(lambda value: min(255, max(0, (value-7)*4)))
# Preserve highlights in the shaded faces. Shared pixel coordinates keep the wipe aligned.
wash = ImageOps.colorize(luminance, '#161b19', '#34403a')
linework = Image.new('RGB', src.size, '#edc69f')
drawing = Image.composite(linework, wash, edges)
guides = Image.new('RGBA', src.size)
pen = ImageDraw.Draw(guides)
for x in range(0, width, 64):
    pen.line((x, 0, x, height), fill=(191, 170, 134, 24), width=1)
for y in range(0, height, 64):
    pen.line((0, y, width, y), fill=(191, 170, 134, 24), width=1)
# Extend three visible axes of the plinth and the roof fascia.
for a, b in [((261, 298), (1385, 194)), ((319, 281), (1098, 460)), ((170, 828), (1444, 478))]:
    pen.line((a, b), fill=(225, 185, 140, 80), width=1)
drawing = Image.alpha_composite(drawing.convert('RGBA'), guides).convert('RGB')
drawing.resize((1200, 800), Image.Resampling.LANCZOS).save(root / 'site/public/bilder/modellzeichnung.webp', quality=82, method=6)
