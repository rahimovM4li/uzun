// HyperFrames may preload this file before the scene DOM exists.
window.createStudio = function () {
  // The same projection drives the raytraced geometry and the technical ink pass.
  const renderer = new WebAssembly.Instance(new WebAssembly.Module(
    Uint8Array.from(atob('TRACE_MODULE'), byte => byte.charCodeAt(0))
  )).exports;
  function add(x,y,z,w,h,d,m,seed=0) { renderer.add(x,y,z,w,h,d,m,seed); }
  const stone = 0, basalt = 1, oak = 2, brass = 3, glass = 4, led = 5, pool = 6,
    plaster = 7, concrete = 8, marble = 9, walnut = 10, plank = 11;
  const canvas = document.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const plate = document.createElement('canvas');
  const width = plate.width = canvas.width, height = plate.height = canvas.height;
  const scale = width / 1000;
  const buffer = plate.getContext('2d');
  const noise = new Float32Array(renderer.memory.buffer, renderer.texture(), 512*512);
  let state = 0x85e33c;
  for (let i=0; i<noise.length; ++i) {
    state = (Math.imul(1664525,state)+1013904223)>>>0;
    noise[i] = state / 2147483648 - 1;
  }
  const {sin,cos,PI} = Math;
  const clamp = x => Math.max(0, Math.min(1,x));
  function ease(t,start,end) {
    const x = clamp((t-start)/(end-start));
    return x*x*x*(x*(x*6-15)+10);
  }
  let camera;
  function frame(x,y,zoom,azimuth,elevation) {
    const a=azimuth*PI/180, e=elevation*PI/180;
    camera = [scale*x,scale*y,scale*zoom,sin(a),cos(a),sin(e),cos(e)];
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.clearRect(0,0,1000,500);
    ctx.lineJoin='round';
    ctx.lineCap='round';
  }
  function xy([x,y,z]) {
    const [u,v,k,sa,ca,se,ce]=camera;
    return [(u+k*(ca*x-sa*z))/scale,(v+k*((sa*x+ca*z)*se-ce*y))/scale];
  }
  function develop(alpha=1) {
    const ptr=renderer.render(width,height,...camera,4);
    const bytes=new Uint8ClampedArray(renderer.memory.buffer,ptr,width*height*4);
    buffer.putImageData(new ImageData(bytes,width,height),0,0);
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.drawImage(plate,0,0,1000,500);
    ctx.restore();
  }
  function halo(x,y,rx,ry,color) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(rx,ry);
    const g=ctx.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,color);
    g.addColorStop(1,'transparent');
    ctx.fillStyle=g;
    ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }
  function line(points,color,weight=1,amount=1) {
    if(amount<=0) return;
    let length=0;
    for(let i=1;i<points.length;i++){
      length+=Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]);
    }
    ctx.save();
    if(amount<1) ctx.setLineDash([amount*length,length+2]);
    ctx.beginPath();
    points.forEach(([x,y])=>ctx.lineTo(x,y));
    ctx.strokeStyle=color;
    ctx.lineWidth=weight;
    ctx.stroke();
    ctx.restore();
  }
  function timeline(duration,paint) {
    let last=-1;
    const clock={seconds:0};
    function draw(){
      const t=clock.seconds;
      if(last===t) return;
      last=t;
      paint(t);
    }
    draw();
    return gsap.timeline({paused:true}).to(clock,{
      seconds:duration,duration,ease:'none',onUpdate:draw
    });
  }
  return { renderer, add, stone, basalt, oak, brass, glass, led, pool, plaster, concrete, marble, walnut, plank, ctx, sin, cos, PI, ease, frame, xy, develop, halo, line, timeline };
};
