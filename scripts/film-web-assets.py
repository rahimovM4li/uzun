"""Encode transparent browser assets from one 24 fps HyperFrames PNG sequence."""
from pathlib import Path
import subprocess
import sys

from PIL import Image

sequence = Path(sys.argv[1])
movie = Path(sys.argv[2])
poster_time = float(sys.argv[3])
paths = sorted(sequence.glob('frame_*.png'))
if not paths:
    raise ValueError(f'No rendered frames in {sequence}')

with Image.open(paths[round(poster_time * 24)]) as poster:
    if 'A' not in poster.getbands() or poster.getchannel('A').getextrema() != (0, 255):
        raise ValueError(f'{sequence} does not contain a transparent foreground')
    poster.save(movie.with_suffix('.webp'), quality=88, method=6)

subprocess.run([
    'ffmpeg', '-y', '-v', 'error', '-framerate', '24', '-start_number', '1',
    '-i', str(sequence / 'frame_%06d.png'), '-an', '-c:v', 'libvpx-vp9',
    '-crf', '35', '-b:v', '0', '-pix_fmt', 'yuva420p', '-auto-alt-ref', '0',
    '-row-mt', '1', '-cpu-used', '4', str(movie),
], check=True)

# Render the alternate animation from clean frames so static lines compress efficiently.
frames = []
for path in paths[::2]:
    with Image.open(path) as frame:
        frames.append(frame.convert('RGBA').resize((540, 270), Image.Resampling.LANCZOS))
durations = [round((i+1)*1000/12) - round(i*1000/12) for i in range(len(frames))]
frames[0].save(movie.with_suffix('.loop.webp'), save_all=True, append_images=frames[1:],
               duration=durations, loop=0, quality=71, method=4, minimize_size=True)
