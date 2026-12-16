// Cutaway of a skim coat. The blade and the coating share the same contact line.
// The studio camera projects every tool face and the substrate in world space.
window.scene = function ({renderer, add, concrete, basalt, stone, plaster, ctx, sin, cos, PI, ease, frame, xy, develop, halo}) {
  function polygon(list,fill,edge,width=1) {
    ctx.beginPath();
    for(const p of list)ctx.lineTo(...p);
    ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    if(edge){ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke()}
  }
  function gradient(a,b,colors) {
    const g=ctx.createLinearGradient(...a,...b);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
    return g;
  }
  // Procedural fine mineral grain, fixed to the skim coat as the camera moves.
  const coat=document.createElement('canvas');
  coat.width=1050;coat.height=500;
  const g=coat.getContext('2d');
  const noise=g.createImageData(1050,500);
  let seed=127;
  function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  for(let i=0;i<noise.data.length;i+=4){
    const c=(random()-.5)*18-(random()>.992?21:0);
    noise.data.set([225+c,216+c,201+c,255],i);
  }
  g.putImageData(noise,0,0);
  for(let i=0;i<2450;i++){
    const x=random()*1050,y=random()*500;
    g.fillStyle=random()>.5?'#fffcf421':'#8066440d';
    g.fillRect(x,y,random()*2,.12+random()*54);
  }
  function skim(index, height, opacity) {
    if(height<=0)return;
    const left=-3.78+index*2.52,right=left+2.52;
    const edge=(x,i)=>x+.022*sin(i*.88)+.011*cos(i*2.13)+.026*sin(i*.108);
    const points=[];
    for(let i=0;i<=80;i++)points.push(xy([index===0?left:left-.105,height*i/80,.19]));
    for(let i=80;i>=0;i--)points.push(xy([index===2 ? right : edge(right+.012,i),height*i/80,.19]));
    ctx.save();ctx.globalAlpha=opacity;
    polygon(points,null);
    ctx.clip();
    const [x,y]=xy([-3.86,3.8,.19]), [a,b]=xy([3.86,3.8,.19]), [c,d]=xy([-3.86,-.04,.19]);
    ctx.transform((a-x)/1050,(b-y)/1050,(c-x)/500,(d-y)/500,x,y);
    ctx.drawImage(coat,0,0);
    ctx.fillStyle=gradient([0,415],[960,0],['#64462f42','#6f522f10','#fff5dc36']);
    ctx.fillRect(0,0,1050,500);
    ctx.restore();
  }
  function floatTool(x,y,lift,tilt,phase) {
    // At rest the lower steel lip is in contact with the wet surface.
    function at(u,v,w=0){
      return xy([x+u,y+v*cos(tilt)-w*sin(tilt),.2+lift+v*sin(tilt)+w*cos(tilt)]);
    }
    const quad=(x0,y0,x1,y1,h=0)=>[at(x0,y0,h),at(x1,y0,h),at(x1,y1,h),at(x0,y1,h)];
    const contact=quad(-1.32,0,1.32,1);
    ctx.save();
    ctx.filter='blur('+(4+lift*16)+'px)';
    polygon(contact.map(([u,v],i)=>[u+10+lift*27,v+8+lift*28+(i>1?12:0)]),'#2a190d78');
    ctx.restore();
    // Brushed steel plate with a traveling studio reflection.
    const shine=gradient(at(-1.62,0),at(1.34+.42*sin(phase),.82),
      ['#f6e8cd','#898985','#b6b3aa','#f9f5e9','#d4cdbf','#73716b','#52534e','#b7b1a7','#e8e5d7']);
    polygon(contact.map(([u,v])=>[u,v+2.45]),'#484842','#211e1a',1);
    polygon(contact,shine,'#e4d8c6',1.15);
    ctx.save();ctx.clip();
    for(let i=0;i<58;i++){
      const p=at(-1.37,i/58),q=at(1.33,i/58);
      polygon([p,q],null,i%4?'#faf7de20':'#48382e20',.6);
    }
    ctx.restore();
    // A small wave of compound travels at the steel edge.
    if(lift<.08){
      ctx.save();ctx.globalAlpha=1-lift/.08;
      const ridge=[at(-1.3,0)];
      for(let j=0;j<=96;j++)ridge.push(at(-1.3+j*2.6/96,.038+.009*cos(j*4)+.018*sin(j*.47+phase*2)));
      polygon([...ridge,at(1.3,0)],'#fff9e8','#e5dac9',.64);
      ctx.restore();
    }
    ctx.save();ctx.filter='blur(4px)';
    polygon(quad(-.59,.01,.97,.32,.11),'#24120796');ctx.restore();
    polygon(quad(-.72,.34,.72,.68,.01),'#54483a','#e3d7c8',2);
    polygon(quad(-.71,.38,.72,.69,.045),gradient(at(0,.35),at(0,.73),['#454039','#c9c4b8','#faf7e9','#888379']));
    for(const u of [-.62,.62]) {
      const [a,b]=at(u,.535,.05);
      ctx.fillStyle='#534d44';ctx.beginPath();ctx.ellipse(a,b,4,3.3,0,0,2*PI);ctx.fill();
      ctx.fillStyle='#eee6d4';ctx.beginPath();ctx.ellipse(a-1,b-1,2.4,1.9,0,0,2*PI);ctx.fill();
    }
    for (const u of [-.42,.42]){
      polygon([at(u-.06,.5,.04),at(u+.06,.5,.04),at(u+.06,.5,.5),at(u-.06,.5,.5)],'#635446','#544a40');
      polygon([at(u-.06,.5,.04),at(u-.06,.66,.04),at(u-.06,.66,.48),at(u-.06,.5,.48)],'#c6b99f');
    }
    // Turned beech handle. Thin projected rings define the rounded end caps.
    const shape=[];
    for(let i=0;i<=52;i++){
      const u=i/52*2-1;
      const radius=.145*Math.sqrt(Math.max(0,1-u**12))*(1-.09*cos(u*6));
      const ring=[];
      for(let j=0;j<=28;j++){
        const a=j*PI/14;
        ring.push(at(.82*u,.535+radius*cos(a),.535+radius*sin(a)));
      }
      shape.push(ring);
    }
    for(let i=shape.length-1;i>=1;i--){
      const tone=1+.064*sin(i*1.41)+.024*cos(i*.66);
      for(let j=27;j>=0;j--){
        const k=(j+.5)*PI/14;
        const l=(.72+.46*cos(k-.41)+.12*sin(k))*tone;
        const col='rgb('+[155*l,98*l,47*l].join(',')+')';
        polygon([shape[i-1][j],shape[i][j],shape[i][j+1],shape[i-1][j+1]],col,col,.85);
      }
    }
  }
  return function(t) {
    const phase=t*PI*2/9;
    frame(500,409,87+1.5*sin(phase),-20+4*cos(phase),11+1.1*sin(phase));
    renderer.reset(-.88+.12*sin(phase),.87,.69,0,t);
    add(-3.85,-.13,-.29,7.7,.13,.55,basalt);
    add(-3.8,0,-.24,7.6,3.73,.27,stone);
    add(-3.79,0,.03,7.58,3.71,.15,concrete);
    halo(500,431,378,54,'#0e090780');
    develop();
    const release=ease(t,7.42,8.96);
    let x=-2.52,y=0,lift=0,tilt=0;
    for(let i=0;i<3;i++){
      const start=i*2.4+.12;
      const pass=ease(t,start,start+1.81);
      const travel=ease(t,start+1.78,start+2.42);
      const contact=3.71*pass;
      skim(i,contact,1-release);
      if(t>=start || i===0){
        y=contact*(1-travel);
        x=-2.52+2.52*(i+travel);
        if(i===2){x=2.52-5.04*release;y=contact*(1-release)}
        const reposition=i===2?release:travel;
        lift=.65*sin(PI*reposition);
        tilt=.3+.65*pass+.23*sin(PI*reposition)-.65*reposition;
      }
    }
    // The final broad feathering pass leaves an even surface between strokes.
    const blend=ease(t,6.42,7.27)*(1-release);
    if(blend>0) {
      ctx.save();ctx.globalAlpha=blend;
      polygon([[-3.78,0,.19],[3.78,0,.19],[3.78,3.71,.19],[-3.78,3.71,.19]].map(xy),
        gradient(xy([-3.78,0,.19]),xy([3.78,3.71,.19]),['#c4b8a6','#e1d8c9','#efe4cf']));
      ctx.restore();
    }
    floatTool(x,y,lift,tilt,phase);
  };
};
