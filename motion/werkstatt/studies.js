// One plan and the same open corner, from the first line to the last fitting.
window.createStudies = function (studio) {
  const { renderer, add, stone, basalt, oak, brass, glass, led, plaster,
    concrete, marble, walnut, plank, ctx, sin, cos, PI, ease, frame,
    xy, develop, halo, line } = studio;

  function segment(a, b, color, weight) {
    line([xy(a), xy(b)], color, weight);
  }

  // A machined brass lead holder. Its tip stays locked to the projected path
  // as the camera travels and its shadow length changes when it lifts.
  function pencil(tip, angle, lift) {
    const [u,v] = xy(tip);
    const length = 225;
    ctx.save();
    ctx.translate(u, v - lift);
    ctx.rotate(angle);
    const gradient = (stops) => {
      const g = ctx.createLinearGradient(0,-9,0,9);
      stops.forEach(([p,c]) => g.addColorStop(p,c));
      return g;
    };
    const brassFinish = gradient([[0,'#644323'],[.09,'#f3c07d'],[.19,'#fff2c7'],
      [.36,'#d3924b'],[.46,'#82501d'],[.77,'#432a17'],[.97,'#c5975d'],[1,'#482b13']]);
    ctx.save();
    ctx.translate(-18,20 + lift);
    ctx.scale(.96,.75);
    ctx.filter='blur(8px)';
    ctx.fillStyle='#45280765';
    ctx.fillRect(22,-10,length,20);
    ctx.restore();
    ctx.fillStyle='#181a19';
    ctx.fillRect(0,-1.7,14,3.4);
    ctx.beginPath();
    ctx.moveTo(9,-2.5);
    ctx.lineTo(32,-9);ctx.lineTo(32,9);ctx.lineTo(9,2.5);
    ctx.fillStyle=brassFinish;ctx.fill();
    ctx.fillStyle=gradient([[0,'#10100e'],[.16,'#73756b'],[.22,'#4a4b41'],
      [.4,'#272a24'],[.8,'#0e0e0c'],[1,'#4e4c40']]);
    ctx.fillRect(31,-9,length-30,18);
    ctx.fillStyle=brassFinish;
    for(const [x,w] of [[31,52],[86,2],[165,3],[202,20],[225,9]]) {
      ctx.fillRect(x,-9,w,18);
    }
    ctx.fillRect(229,-6,16,12);
    ctx.fillRect(159,-12,56,4);
    for(let i=0;i<19;i++) {
      ctx.fillStyle='#30170888';ctx.fillRect(35+i*2.35,-8,1,16);
    }
    halo(185,-9,21,6,'#ffe3addb');
    ctx.restore();
  }

  function drawing(t, phase) {
    frame(473,250,84,24+5*sin(phase),38+3*cos(phase));
    renderer.reset(-.54+.35*sin(phase),1,.4,0,t);
    add(-3.74,-.21,-2.47,7.48,.06,4.94,brass);
    add(-3.71,-.15,-2.44,7.42,.15,4.88,basalt);
    for(let i=0;i<4;i++){
      const d=.025*sin(i*2);
      add(-3.52+d,i*.018,-2.29-d,7.04,.018,4.58,plaster,i);
    }
    for (const x of [-2.7,2.7]) {
      add(x,-.06,-2.46,.38,.21,.38,brass);
      add(x+.05,.15,-2.44,.28,.05,.22,basalt);
    }
    halo(466,307,419,182,'#241208ac');
    develop();
    const point=(x,z)=>[x,.074,z];
    const path=(pairs, color, weight, pct=1)=>
      line(pairs.map(([x,z])=>xy(point(x,z))),color,weight,pct);
    const hair='#89775c';
    path([[-3.29,-2.04],[3.29,-2.04],[3.29,2.03],[-3.29,2.03],[-3.29,-2.04]],hair,1.3);
    for(const z of [-1.4,1.33]){
      path([[-3.14,z],[3.14,z]],hair,1);
      path([[2.66,z-.06],[2.8,z+.06]],hair,2);
    }
    for(const x of [-2.35,2.35]){
      path([[x,-1.79],[x,1.8]],hair,1);
      path([[x-.07,1.59],[x+.07,1.73]],hair,2);
    }
    path([[-2.8,1.66],[2.8,1.66]],hair,1.13);
    path([[2.73,-1.72],[2.73,1.57]],hair,1.13);
    for (let i=0;i<10;i++) path([[-3.1+i*.12,1.83],[-3.04+i*.12,1.83]],'#62523f',3);
    const ink='#262825';
    const perimeter=[[-.8,1.33],[-2.35,1.33],[-2.35,-1.4],[2.35,-1.4],[2.35,1.33],[.14,1.33]];
    const legs=[1.55,2.73,4.7,2.73,2.21];
    const progress=.14+.86*ease(t,.08,4.31)*(1-ease(t,5.08,6.4));
    let distance=progress*13.92;
    let tip=perimeter[0];
    for(let i=0;i<legs.length;i++){
      const [x,z]=perimeter[i], [u,v]=perimeter[i+1];
      const f=Math.min(1,distance/legs[i]);
      tip=[x+(u-x)*f,z+(v-z)*f];
      path([[x,z],tip],ink,7.4);
      if(f<1) break;
      distance-=legs[i];
    }
    const detail=ease(t,2.18,4.74)*(1-ease(t,5.1,5.96));
    path([[.26,-1.39],[.26,.24],[2.35,.24]],ink,4,detail);
    path([[.26,1.32],[.26,.97]],ink,4,detail);
    path([[-.8,1.33],[-.8,.4],...Array.from({length:24},(_,j)=>
      [-.8+.93*sin(j*PI/46),1.33-.93*cos(j*PI/46)])],ink,2.4,detail);
    for (const [x,z,w,d] of [[-2.1,-1.18,.78,1.68],[-.93,-1.16,.93,.43],
      [-.95,-.38,.67,.53],[.48,-1.19,1.52,1.16]]) {
      path([[x,z],[x+w,z],[x+w,z+d],[x,z+d],[x,z]],'#79654d',2.2,detail);
    }
    for(const x of [-1.65,.78]) path([[x,-1.4],[x+1.05,-1.4]],'#b87835',8,detail);
    const lift=ease(t,4.32,4.96)*(1-ease(t,5.75,6.4));
    pencil(point(tip[0]+lift*.64,tip[1]-.06*lift),-.39+.14*sin(phase),lift*29);
  }

  function samples(t, phase) {
    const open=ease(t,.28,2.88)*(1-ease(t,4.4,6.38));
    const turn=sin(phase-.95);
    frame(500,281,77,33+12*turn,30+4*cos(phase));
    renderer.reset(-.58+.68*sin(phase+.2),1,.8,0,t);
    add(-3.69,-.27,-2.35,7.38,.08,4.7,brass);
    add(-3.65,-.19,-2.31,7.3,.19,4.62,walnut);
    add(-3.55,0,-2.22,7.1,.024,4.44,basalt);
    // The centre-to-centre distance increases before the samples rise.
    const pieces=[];
    for (let i=0;i<4;i++) {
      const raised=ease(t,.46+.32*i,2.46+.33*i)*(1-ease(t,4.12+i*.17,5.72+i*.2));
      const x=-3.29+i*1.65+(i-1.5)*.51*open;
      const z=-1.85+open*(i%2?.24:-.24);
      const y=.035+raised*(i%2?.51:1.04);
      add(x,y,z,1.6,.1,3.7,brass,i);
      if(i===1){
        add(x,y+.1,z,1.6,.12,3.7,walnut,3);
        for(let j=0;j<9;j++){
          add(x+.02+j*.178,y+.22,z,.12,.19,3.7,plank,3+j);
        }
      } else {
        add(x,y+.1,z,1.6,.32,3.7,[stone,walnut,marble,basalt][i],i===2?24:i);
      }
      pieces.push([x,y,z]);
    }
    halo(470,330,435,164,'#09110dbd');
    develop();
    for(const [x,y,z] of pieces){
      for(const front of [x+.12,x+1.48]){
        segment([front,y+.421,z+3.46],[front,y+.421,z+3.28],'#ffd599cc',1.45);
      }
      const [u,v]=xy([x+.81,y+.068,z+3.7]);
      halo(u,v,65,13,'rgba(255,215,146,'+.4*open+')');
    }
  }
  function room(t, phase, finished) {
    const turn=sin(phase-.73);
    const scale=53.8+1.6*turn;
    const light=ease(t,.25,3.55)*(1-ease(t,4.57,6.4));
    frame(500,339,scale,34+10*turn,20.5+2*cos(phase));
    const sunny=sin(phase+.2);
    renderer.reset(.73+.38*sunny,.85,finished?-.89+.46*sunny:.44,light,t);
    add(-4.95,-.43,-3.11,9.9,.11,6.22,brass);
    add(-4.89,-.32,-3.05,9.78,.32,6.1,basalt);
    const arrive=(start,dur=1.6)=>ease(t,start,start+dur)*(1-ease(t,4.36+.14*start,6.4));
    if(!finished){
      for(let j=0;j<4;j++)for(let i=0;i<5;i++){
        const drop=arrive(.08*(i+j),1.04);
        add(-4.78+i*1.912,.02*(1-drop),-2.95+j*1.48,1.9,.126,1.465,concrete,2*j+i);
      }
      // Alternate the masonry bond, cut the courses around the opening
      // and leave a continuous lintel until the copper cap lands.
      function row(from,to,course,left) {
        let start=from, j=0;
        while(start<to-.01){
          const end=Math.min(to,start+(!j && course%2?.62:1.28));
          const begin=.095*j+course*.31+(left?0:.18);
          const f=ease(t,begin,begin+1.07)*(1-ease(t,5.51-.16*course,6.39-.13*course));
          const base=.13+course*.476;
          const show=course===0?1:f;
          if(show>.002){
            const h=.456*show;
            const y=.13+(base-.13)*ease(t,course*.265,course*.265+1.15);
            if(left) add(-4.79,y,start,.43,h,end-start-.016,stone,j+.3*course);
            else add(start,y,-2.95,end-start-.016,h,.43,stone,j+.3*course);
          }
          start=end;j++;
        }
      }
      for(let level=0;level<8;level++){
        row(-2.95,2.95,level,true);
        if(level===0) row(-4.36,4.79,level,false);
        else {
          row(-4.36,-1.62,level,false);
          row(3.21,4.79,level,false);
        }
      }
      const lintel=ease(t,3.01,4.27)*(1-ease(t,4.25,4.94));
      if(lintel>.002){
        add(-4.79,3.924,-2.95,9.58*lintel,.29,.43,concrete);
        add(-4.79,3.924,-2.51,.43,.29,5.46*lintel,concrete);
        add(-4.79,4.214,-2.95,9.58*lintel,.04,.43,brass);
      }
      halo(496,364,402,129,'#1b110baa');
      develop();
      const plan=1-lintel;
      for(const [x,z] of [[-4.8,2.94],[-4.8,-2.95],[4.8,-2.95],[-1.62,-2.5],[3.21,-2.5]]){
        segment([x,.11,z],[x,4.25,z],'rgba(255,230,177,'+plan*.92+')',1.8);
      }
      line([[-4.8,4.25,2.94],[-4.8,4.25,-2.95],[4.8,4.25,-2.95]].map(xy),'rgba(255,218,162,'+plan+')',2.4);
      const h=.2+3.75*arrive(.18,3.4);
      const [x,y]=xy([-1.62,h,-2.5]);
      halo(x,y,46,26,'rgba(255,184,100,'+plan*.87+')');
      return;
    }
    // The final scene uses the same window and slab as the masonry view.
    for(let i=0;i<17;i++)add(-4.78,0,-2.95+i*.347,9.56,.126,.343,plank,4+i);
    add(-4.79,.126,-2.95,.43,4.1,5.9,plaster);
    add(-4.36,.126,-2.95,9.15,.46,.43,stone);
    add(-4.36,.586,-2.95,2.74,3.64,.43,plaster);
    add(3.21,.586,-2.95,1.58,3.64,.43,stone);
    add(-1.62,3.924,-2.95,4.83,.302,.43,plaster);
    add(-4.79,4.226,-2.95,9.58,.04,.43,brass);
    add(-4.79,4.226,-2.52,.43,.04,5.47,brass);
    // Recessed gallery window with sill and fine bronze mullions.
    add(-1.62,.586,-2.82,4.83,3.338,.02,glass,100);
    add(-1.67,.586,-2.67,4.93,.105,.34,marble);
    for(let i=0;i<5;i++)add(-1.62+i*1.19,.69,-2.78,.064,3.23,.093,basalt);
    for(let i=0;i<8;i++)add(3.26+i*.193,.13,-2.52,.108,4.09,.1,walnut,i);
    // Cabinetry with open niche, under-cabinet lights and bookmatched splashback.
    add(-4.36,.126,-2.51,.08,4.08,5.43,marble,24);
    for(let i=0;i<6;i++){
      const open=arrive(i*.11+.08,1.55);
      const z=-2.51+i*.9;
      add(-4.3,.126,z,1.03,1.09,.894,walnut,i);
      add(-3.27,.216,z,.1,1.0,.889,oak,i);
      add(-4.3,4.22-1.6*open,z,.83,1.605*open+.001,.897,plaster,i);
      if(open>.01) add(-4.28,4.2-1.6*open,z,.76,.024,.897,led);
    }
    add(-4.3,1.214,-2.52,1.26,.112,5.42,marble,21);
    add(-3.79,1.325,-1.49,.62,.03,1.13,basalt);
    add(-4.02,1.33,-.94,.075,.5,.072,brass);
    add(-4.02,1.81,-.94,.41,.068,.072,brass);
    add(-3.68,1.694,-.94,.07,.155,.072,brass);
    const central=arrive(.14,1.65);
    const top=.99+.3*central;
    add(-1.64,.126,-.28,4.47,top-.126,1.41,walnut);
    for(let i=0;i<33;i++)add(-1.62+i*.134,.2,1.13,.089,top-.22,.083,oak,i);
    add(-1.88,top,-.37,5.04,.164,2.02,marble,22);
    add(3.0,.127,-.37,.16,top-.127,2.02,marble,22);
    add(-1.88,.127,-.37,.16,top-.127,2.02,marble,22);
    add(-1.72,top-.036,1.45,4.72,.035,.07,led);
    // Stools pull up one at a time, then three brass pendants lower from the rail.
    for(let i=0;i<3;i++){
      const x=-1.24+i*1.45, f=arrive(.64+.27*i,1.58);
      const z=1.39+f*.66;
      for(const dx of [0,.54])for(const dz of [0,.52])add(x+dx,.13,z+dz,.066,.73,.066,basalt);
      add(x,.36,z+.52,.57,.055,.052,brass);
      add(x-.06,.86,z-.08,.73,.144,.72,plaster);
      const drop=arrive(1.47+.31*i,1.6);
      if(drop>.003){
        const y=4.23-1.29*drop;
        add(x+.27,y,.61,.038,1.29*drop,.038,basalt);
        add(x+.11,y,.46,.36,.53*drop,.36,brass);
        add(x+.135,y-.043*drop,.49,.314,.043*drop,.30,led);
      }
    }
    // A slim suspended rail bridges the open model.
    add(-4.29,4.19,.56,7.36,.06,.134,basalt);
    add(3.0,4.19,-2.68,.07,.06,3.27,brass);
    add(1.82,top+.165,.35,.72,.066,.57,walnut);
    add(2.03,top+.231,.51,.23,.33,.23,plaster);
    halo(496,364,402,129,'#1b110baa');
    develop();
    for(let i=0;i<3;i++){
      const drop=arrive(1.47+.31*i,1.6);
      const [x,y]=xy([-.953+i*1.45,4.23-1.29*drop,.8]);
      halo(x,y+3,36,26,'rgba(255,180,80,'+light*drop*.84+')');
      halo(x,y+59,49,54,'rgba(255,187,94,'+light*drop*.31+')');
    }
    const [u,v]=xy([2.4,2.23,-2.68]);
    halo(u,v,149,130,'rgba(255,217,145,'+(.35+.16*sunny)+')');
  }
  return [drawing, samples, (t,p)=>room(t,p,false), (t,p)=>room(t,p,true)];
};
