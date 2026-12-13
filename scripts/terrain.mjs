/**
 * Compile shaded relief for the local Natural Earth outline. No tile server
 * is contacted from the browser. Sources and attribution in BILDINVENTAR.md.
 * Usage: node scripts/terrain.mjs (network needed only to rebuild the relief).
 */
import sharp from "sharp";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const run = promisify(execFile);
const size = 1040, zoom = 9, resolution = 256 * 2 ** zoom;
// Same local equirectangular coordinates as the SVG. Match its projected
// extent and city control points to geographic degrees.
function pixel(x, y) {
  const lon = 6.775 + (x / 2 - 146) / 118.75;
  const lat = (51.227 - (y / 2 - 277) / 188.5) * Math.PI / 180;
  return [
    (lon + 180) / 360 * resolution,
    (1 - Math.asinh(Math.tan(lat)) / Math.PI) / 2 * resolution,
  ];
}
const [left, top] = pixel(0,0), [right,bottom] = pixel(size,size);
const heights = new Map();
for (let y = Math.floor(top/256); y <= Math.floor(bottom/256); y++) {
  const row = [];
  for (let x = Math.floor(left/256); x <= Math.floor(right/256); x++) {
    row.push((async () => {
      const url = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${zoom}/${x}/${y}.png`;
      const { stdout } = await run("curl", ["-fsSL", "--retry", "3", url], { encoding:"buffer" });
      const tile = await sharp(stdout).removeAlpha().raw().toBuffer();
      const decode = new Float32Array(256*256);
      for (let i=0;i<decode.length;i++) {
        decode[i]=tile[3*i]*256+tile[3*i+1]+tile[3*i+2]/256-32768;
      }
      heights.set(x+":"+y, decode);
    })());
  }
  await Promise.all(row);
}
const data=new Float32Array(size*size);
for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const [u,v]=pixel(x,y);
  const a=Math.floor(u), b=Math.floor(v);
  data[y*size+x]=heights.get((a>>8)+":"+(b>>8))[(b%256)*256+a%256];
}
const rgb=Buffer.alloc(size*size*3);
for (let i=0;i<data.length;i++) {
  const h=data[i];
  const dx=(data[i+1]-data[i-1])*.016, dy=(data[i+size]-data[i-size])*.016;
  const sun=(.88*dx+.66*dy+.41)/Math.sqrt(1+dx*dx+dy*dy);
  const high=Math.min(1,Math.max(0,h/765));
  const shade=(sun-.41)*.71;
  const line=Math.abs(h/90-Math.round(h/90))<.035 && h>87 ? 10 : 0;
  const values=[59+110*high+shade*121+line,103+62*high+shade*110+line,89+33*high+shade*82+line*.7];
  for(let j=0;j<3;j++)rgb[3*i+j]=Math.min(255,Math.max(0,values[j]));
}
await sharp(rgb,{raw:{width:size,height:size,channels:3}})
  .webp({quality:90,effort:6})
  .toFile(fileURLToPath(new URL('../site/public/bilder/nrw-relief.webp',import.meta.url)));
