// HyperFrames may preload this file before the scene DOM exists.
window.createPortal = function () {
  // Build full-height fluted oak from fixed knots and irregular fibres.
  // Lighting moves on top of the grain so the wood never swims.
  function oakTexture(seed) {
    const board = document.createElement('canvas');
    board.width=720;
    board.height=960;
    const wood=board.getContext('2d');
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<24;i++){
      const x=i*30;
      const tone=48+random()*11;
      const g=wood.createLinearGradient(x,0,x+30,0);
      for(const [offset,value] of [[0,.23],[.08,.46],[.13,1.12],[.2,.92],[.7,.75],[.79,.65],[.9,.26],[1,.19]]){
        g.addColorStop(offset,'hsl(27 55% '+(tone*value)+'%)');
      }
      wood.fillStyle=g;
      wood.fillRect(x,0,30,960);
      for(let j=0;j<175;j++){
        const start=x+random()*30;
        const y=random()*1300-335;
        const span=90+random()*640;
        wood.strokeStyle=random()>.36?'#210a043b':'#ffce8230';
        wood.lineWidth=random()*1.8;
        wood.beginPath();
        wood.moveTo(start,y);
        wood.bezierCurveTo(start+random()*6-3,y+span*.43,start+random()*5-3,y+span*.57,start,y+span);
        wood.stroke();
      }
    }
    return 'url('+board.toDataURL()+')';
  }
  const leftLeaf=document.querySelector('.leaf-left');
  const rightLeaf=document.querySelector('.leaf-right');
  leftLeaf.style.setProperty('--oak',oakTexture(372));
  rightLeaf.style.setProperty('--oak',oakTexture(941));

  const canvas=document.querySelector('.room');
  const ctx=canvas.getContext('2d');
  const ratio=canvas.width/1000;
  const photo=document.querySelector('#room-texture');
  const foreground=document.querySelectorAll('.world');
  const doorMask=document.querySelector('.door-mask');
  const projectedOpening=document.querySelector('#projected-opening');
  const view={travel:0,drift:0,opening:0,other:0,returnZ:690,light:0,time:0};
  const focal=760, threshold=760, backWall=3410;
  const axisX=490, horizon=183;
  const imageLeft=63, imageTop=-41, imageWidth=874, imageHeight=imageWidth*2/3;
  const floorLine=imageTop+imageHeight*.73;
  const floorHeight=(floorLine-horizon)*backWall/focal;
  const arch=new Path2D('M204 445V278A296 231 0 0 1 796 278V445Z');
  const tau=2*Math.PI;
  function halo(x,y,w,h,alpha) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(w,h);
    const g=ctx.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,'rgba(255,221,157,'+alpha+')');
    g.addColorStop(1,'#ffb45c00');
    ctx.fillStyle=g;
    ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }

  function paint() {
    const t=view.time,z=view.travel;
    const phase=t*tau/12;
    const eyeX=-85*z/1500-531*view.drift;
    const eyeY=-11*Math.sin(z/1500*Math.PI)+18*view.drift;
    const returning=t>=7.36;
    // The eye clears the hinges at 760 and the open leaf tips at 1057.
    // A second portal frames the uninterrupted tracking shot on the way out.
    const portalZ=returning?view.returnZ:z;
    const portalX=returning?0:eyeX;
    const portalY=returning?0:eyeY;
    for(const plane of foreground){
      plane.style.transform='translate3d('+ -portalX+'px,'+ -portalY+'px,'+portalZ+'px)';
      plane.style.visibility=portalZ>1080?'hidden':'visible';
    }
    for(const [leaf,angle,dir] of [[leftLeaf,view.opening,1],[rightLeaf,view.other,-1]]){
      leaf.style.transform='rotateY('+(angle*dir)+'deg)';
      leaf.style.setProperty('--glide',(71.7*dir*Math.cos(angle*Math.PI/180)+41*Math.sin(phase+.21)+angle*.56)+'px');
      leaf.style.setProperty('--shade',.48+.42*Math.sin(angle*Math.PI/180));
      leaf.style.filter='brightness('+(1-.32*Math.sin(angle*Math.PI/180)**2)+')';
      leaf.style.setProperty('--spark',(43+34*Math.sin(phase*2+dir*.42))+'%');
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,1000,500);
    if(!photo.complete || !photo.naturalWidth) return;
    ctx.save();
    if(portalZ<threshold-4){
      const k=threshold/(threshold-portalZ);
      const tx=axisX*(1-k)-portalX*k,ty=horizon*(1-k)-portalY*k;
      projectedOpening.setAttribute('transform','matrix('+[k,0,0,k,tx,ty].join(' ')+')');
      doorMask.style.clipPath='url(#leaf-opening)';
      ctx.transform(k,0,0,k,tx,ty);
      ctx.clip(arch);
      ctx.setTransform(ratio,0,0,ratio,0,0);
    } else doorMask.style.clipPath='none';
    const s=backWall/(backWall-z);
    const left=axisX+(imageLeft-axisX)*s-eyeX*focal/(backWall-z);
    const top=horizon+(imageTop-horizon)*s-eyeY*focal/(backWall-z);
    const w=imageWidth*s,h=imageHeight*s;
    ctx.drawImage(photo,left,top,w,h);

    // Project the floor separately. One screen row per destination pixel
    // keeps the rail shadows continuous at the moving wall/floor seam.
    const seam=horizon+focal*(floorHeight-eyeY)/(backWall-z);
    function sourceY(y) {
      const depth=z+focal*(floorHeight-eyeY)/(y-horizon);
      return (horizon+focal*floorHeight/depth-imageTop)*photo.naturalHeight/imageHeight;
    }
    for(let row=Math.max(0,Math.floor(seam*ratio));row<canvas.height;row++){
      const y=row/ratio;
      const depth=z+focal*(floorHeight-eyeY)/(y+.5/ratio-horizon);
      const factor=depth/(depth-z);
      const x=axisX+(imageLeft-axisX)*factor-eyeX*focal/(depth-z);
      const from=sourceY(y),to=sourceY(y+1/ratio);
      ctx.drawImage(photo,0,from,photo.naturalWidth,to-from,x,y,imageWidth*factor,1/ratio);
    }
    // Shadow cast by each open leaf recedes across the threshold.
    const shadow=Math.max(0,1-portalZ/416);
    if(shadow>0){
      const offset=(1-Math.min(1,view.opening/90))*235;
      const shade=ctx.createLinearGradient(175,0,825,0);
      for(const [p,a] of [[0,.83],[.11,.48],[.35,.04],[.65,.03],[.9,.43],[1,.8]]){
        shade.addColorStop(p,'rgba(40,18,4,'+a*shadow+')');
      }
      ctx.fillStyle=shade;
      ctx.fillRect(0,0,1000,500);
      ctx.fillStyle='rgba(40,18,4,'+(returning?0:.32*shadow)+')';
      for(const sign of [-1,1]){
        ctx.beginPath();
        ctx.moveTo(500+sign*304,446);
        ctx.lineTo(500+sign*(211-offset),375);
        ctx.lineTo(500+sign*(205-offset),384);
        ctx.lineTo(500+sign*269,449);
        ctx.fill();
      }
    }
    // Warm shafts grazing the wall, and a small field of dust at varying depths.
    ctx.globalCompositeOperation='screen';
    const sun=left+.817*w;
    halo(sun,top+.443*h,.23*w,.24*h,.18*view.light);
    halo(left+.35*w,top+.4*h,.093*w,.16*h,.21*view.light);
    const shaft=ctx.createLinearGradient(sun-126,top+.3*h,sun+19,top+.3*h+280);
    shaft.addColorStop(0,'#ffd39900');
    shaft.addColorStop(.41,'rgba(255,222,168,'+.095*view.light+')');
    shaft.addColorStop(.55,'rgba(255,230,187,'+.016*view.light+')');
    shaft.addColorStop(.7,'rgba(255,227,175,'+.084*view.light+')');
    shaft.addColorStop(1,'#ffd39900');
    ctx.fillStyle=shaft;
    ctx.fillRect(0,0,1000,500);
    for(let i=0;i<67;i++){
      const depth=2080+(i*431%1450);
      const k=depth/(depth-z);
      const x=axisX+((i*71%616)-289+8*Math.sin(.53*t+i))*k-eyeX*focal/(depth-z);
      const y=horizon+((i*113%267)-90-3.1*t+5*Math.sin(.74*t+i))*k;
      const r=(.32+.25*(i%3))*k;
      const glint=(.52+.47*Math.sin(i+1.23*t))*view.light;
      ctx.fillStyle='rgba(255,227,174,'+glint*.65+')';
      ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
      if(i%4===0)halo(x,y,5*r,5*r,glint*.29);
    }
    ctx.restore();
  }
  photo.addEventListener('load',paint);
  paint();
  return { view, paint };
};
