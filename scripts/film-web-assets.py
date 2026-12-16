"""Encode transparent browser assets from one 30 fps HyperFrames PNG sequence."""
from pathlib import Path
import subprocess
import sys
import tempfile

from PIL import Image

sequence = Path(sys.argv[1])
movie = Path(sys.argv[2])
poster_time = float(sys.argv[3])
paths = sorted(sequence.glob('frame_*.png'))
# Werkstatt combines three 8-second studies with a 12-second handover.
study = len(sys.argv) > 4
if study:
    shot = int(sys.argv[4])
    first = shot * 240
    count = 360 if shot == 3 else 240
    paths = paths[first:first+count]
    if len(paths) != count:
        raise ValueError(f'Incomplete study at {first}')
if not paths:
    raise ValueError(f'No rendered frames in {sequence}')


def encode(target, width=None, crf=29):
    filters = ['-vf', f'scale={width}:-2:flags=lanczos'] if width else []
    subprocess.run([
        'ffmpeg', '-y', '-v', 'error', '-framerate', '30', '-start_number', str(first + 1 if study else 1),
        '-i', str(sequence / 'frame_%06d.png'), *filters, '-frames:v', str(len(paths)), '-an', '-c:v', 'libvpx-vp9',
        '-crf', str(crf), '-b:v', '0', '-pix_fmt', 'yuva420p', '-auto-alt-ref', '0',
        '-row-mt', '1', '-cpu-used', '4', str(target),
    ], check=True)


# Publish only finished encodes. The old film keeps playing during a local render.
with tempfile.TemporaryDirectory(dir=Path(__file__).resolve().parents[1]) as work:
    master = Path(work) / movie.name
    with Image.open(paths[round(poster_time * 30)]) as poster:
        if 'A' not in poster.getbands() or poster.getchannel('A').getextrema() != (0, 255):
            raise ValueError(f'{sequence} does not contain a transparent foreground')
        poster.save(master.with_suffix('.webp'), quality=93, method=6)

    # The brand mark never exceeds 360 CSS pixels, even on desktop.
    if study:
        encode(master, crf=33)
    elif movie.stem == 'signatur':
        encode(master, 864, 31)
    else:
        encode(master)
        encode(master.with_suffix('.mobil.webm'), 960 if movie.stem == 'raumbogen' else 864, 32)

    frames = []
    for path in paths[::2]:
        with Image.open(path) as frame:
            frames.append(frame.convert('RGBA').resize((512, 256) if study else (640, 320), Image.Resampling.LANCZOS))
    durations = [round((i+1)*1000/15) - round(i*1000/15) for i in range(len(frames))]
    frames[0].save(master.with_suffix('.loop.webp'), save_all=True, append_images=frames[1:],
                   duration=durations, loop=0, quality=77, method=4, minimize_size=True)
    for result in Path(work).iterdir():
        result.replace(movie.parent / result.name)
