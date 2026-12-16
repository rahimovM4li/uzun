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
    frame(473,261,84,24+5*sin(phase),38+3*cos(phase));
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
    frame(500,281,77,33+5*turn,30+2*cos(phase));
    renderer.reset(-.58+.68*sin(phase+.2),1,.8,0,t);
    add(-3.69,-.27,-2.35,7.38,.08,4.7,brass);
    add(-3.65,-.19,-2.31,7.3,.19,4.62,walnut);
    add(-3.55,0,-2.22,7.1,.024,4.44,basalt);
    // The centre-to-centre distance increases before the samples rise.
    const pieces=[];
    for (let i=0;i<4;i++) {
      const raised=ease(t,.46+.32*i,2.46+.33*i)*(1-ease(t,4.12+i*.17,5.72+i*.2));
      const x=-3.29+i*1.65+(i-1.5)*.41*open;
      const z=-1.85+open*(i%2?.24:-.24);
      const y=.035+raised*(i%2?.38:.77);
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
    const scale=(finished ? 53.8 : 51)+1.4*turn;
    const light=finished ? ease(t,8.61,10.03) : 0;
    frame(500,339,scale,30+(finished?7:4)*turn,(finished?21:27)+cos(phase));
    const sunny=sin(phase+.2);
    const reset=finished ? ease(t,10.76,12) : ease(t,4.9,6.4);
    if(reset>0)room(0,phase,finished);
    else halo(496,364,402,129,'#1b110baa');
    renderer.reset(.73+.38*sunny,.85,-.89+.25*sunny,light,t);
    add(-4.95,-.43,-3.11,9.9,.11,6.22,brass);
    add(-4.89,-.32,-3.05,9.78,.32,6.1,basalt);
    if (finished) {
      for(let i=0;i<17;i++)add(-4.78,0,-2.95+i*.347,9.56,.126,.343,plank,4+i);
    } else {
      add(-4.78,0,-2.95,9.56,.076,5.9,concrete);
      for(let row=0; row<16; row++){
        const z=-2.51+row*.34;
        const split = row%2 ? -.99 : 1.29;
        for (const [j,x,w] of [[0,-4.36,split+4.36],[1,split+.008,4.78-split]]){
          const start=row*.22+.14*j;
          const set=ease(t,start,start+.94);
          if(set<=0)continue;
          const h=1-set;
          if(set>.001) add(x,.076+.04*h,z+.02*h,(w-.01)*set,.05,.335,plank,4+row+j);
        }
      }
      const finish=ease(t,3.54,4.94);
      if(finish>0) {
        add(-4.35,.126,-2.525,9.1*finish,.123,.06,plaster);
        add(-4.37,.126,-2.51,.055,.123,5.46*finish,plaster);
      }
    }
    // Each face shares the same stroke across the reveals. The second pass
    // rolls a muted green over the pale skim coat before the joinery arrives.
    const {sage, wallPass, applyFinish}=studio;
    const side=wallPass(t,.29,2.77)+wallPass(t,2.96,5.53);
    const rear=wallPass(t,.13,2.61)+wallPass(t,2.79,5.32);
    if(finished) {
      renderer.finishes(-4.36,.126,-2.52,9.15,4.1,5.47,2);
      applyFinish(t,.29,2.77,-4.36,.126,-2.52,4.1,5.47);
      applyFinish(t,2.96,5.53,-4.36,.126,-2.52,4.1,5.47,true);
    }
    add(-4.79,.126,-2.95,.43,4.1,5.9,finished?sage:plaster,finished?side:0);
    for(const [x,y,w,h,m] of [[-4.36,.126,9.15,.46,stone],[-4.36,.586,2.74,3.64,plaster],
      [3.21,.586,1.58,3.64,stone],[-1.62,3.924,4.83,.302,plaster]]){
      add(x,y,-2.95,w,h,.43,finished?sage:m,finished?rear:0);
    }
    add(-4.79,4.226,-2.95,9.58,.04,.43,brass);
    add(-4.79,4.226,-2.52,.43,.04,5.47,brass);
    add(-1.62,.586,-2.82,4.83,3.338,.02,glass,100);
    add(-1.67,.586,-2.67,4.93,.105,.34,marble);
    for(let i=0;i<5;i++)add(-1.62+i*1.19,.69,-2.78,.064,3.23,.093,basalt);
    for(let i=0;i<8;i++){
      const slat=finished?ease(t,5.04+.087*i,5.89+.087*i):1;
      if(slat>0)add(3.26+i*.193,.13,-2.52,.108,4.09*slat,.1,walnut,i);
    }
    if(finished)fitKitchen(t);
    develop(1-reset);
    if(!finished)return;
    for(let i=0;i<3;i++){
      const [x,y]=xy([-.953+i*1.45,2.94,.8]);
      const lamp=ease(t,8.78+i*.21,9.54+i*.21)*(1-reset);
      halo(x,y+3,36,26,'rgba(255,182,89,'+lamp*.96+')');
      halo(x,y+59,49,54,'rgba(255,187,94,'+lamp*.49+')');
    }
    for(const z of [-1.8,-.52,.74,2]){
      const [u,v]=xy([-3.65,2.39,z]);
      halo(u,v,46,26,'rgba(255,188,109,'+light*.37*(1-reset)+')');
    }
  }

  function fitKitchen(t) {
    const trim=ease(t,5.08,6.39);
    if(trim>0) add(-4.35,.126,-2.525,9.1*trim,.123,.06,plaster);
    // Carcasses seat in sequence along the wall. The stone worktop drops
    // into the finished run and the front panels slide into place.
    for(let i=0;i<6;i++) {
      const z=-2.51+i*.9;
      const base=ease(t,5.44+i*.119,6.19+i*.119);
      const front=ease(t,5.99+i*.119,6.64+i*.119);
      const upper=ease(t,6.25+i*.12,7.15+i*.12);
      if(base>0)add(-4.3,.126,z,1.03,1.09*base,.894,walnut,i);
      if(front>0)add(-3.27+.26*(1-front),.216,z,.1,front,.889,oak,i);
      if(upper>0) {
        add(-4.3,3.91-1.29*upper,z,.83,1.29*upper,.897,plaster,i);
        add(-4.28,3.89-1.29*upper,z,.76,.024,.897,led);
      }
    }
    const slab=ease(t,6.59,7.49);
    if(slab>0){
      add(-4.36,1.214,-2.51,.08,1.12*slab,5.43,marble,24);
      add(-4.3,1.214+.24*(1-slab),-2.52,1.26,.112,5.42*slab,marble,21);
    }
    const tap=ease(t,7.34,7.96);
    if(tap>0){
      add(-3.79,1.325,-1.49,.62,.03,1.13,basalt);
      add(-4.02,1.33,-.94,.075,.5*tap,.072,brass);
      add(-4.02,1.33+.48*tap,-.94,.41*tap,.068,.072,brass);
      add(-4.02+.34*tap,1.33+.364*tap,-.94,.07,.155*tap,.072,brass);
    }
    const island=ease(t,6.43,7.65);
    const top=1.29;
    if(island>0) {
      add(-1.64,.126,-.28,4.47,(top-.126)*island,1.41,walnut);
      for(let i=0;i<33;i++) {
        const f=ease(t,6.79+.023*i,7.363+.023*i);
        if(f>0)add(-1.62+i*.134,.2,1.13,.089,(top-.22)*f,.083,oak,i);
      }
      for(const x of [-1.88,3.0])add(x,.127,-.37,.16,(top-.127)*island,2.02,marble,22);
    }
    const cap=ease(t,7.48,8.32);
    if(cap>0) {
      add(-1.88,top+.38*(1-cap),-.37,5.04*cap,.164,2.02,marble,22);
      add(-1.72,top-.036,1.45,4.72*cap,.035,.07,led);
    }
    // Rail, pendant lights, then three stools moving up to the island.
    const rail=ease(t,7.12,8.04);
    if(rail>0){
      add(-4.29,4.19,.56,7.36*rail,.06,.134,basalt);
      add(3.0,4.19,-2.68,.07,.06,3.27*rail,brass);
    }
    for(let i=0;i<3;i++){
      const x=-1.24+i*1.45;
      const down=ease(t,7.81+i*.17,8.73+i*.17);
      if(down>0) {
        const y=4.2-1.26*down;
        add(x+.27,y,.61,.038,1.29*down,.038,basalt);
        add(x+.11,y,.46,.36,.53*down,.36,brass);
        add(x+.135,y-.043,.49,.314,.043,.30,led);
      }
      const seat=ease(t,7.93+i*.23,8.91+i*.23);
      if(seat>0) {
        const z=2.05+.48*(1-seat);
        for(const dx of [0,.54])for(const dz of [0,.52])add(x+dx,.13,z+dz,.066,.73*seat,.066,basalt);
        add(x,.13+.23*seat,z+.52,.57,.055,.052,brass);
        add(x-.06,.13+.73*seat,z-.08,.73,.144*seat,.72,plaster);
      }
    }
    const tray=ease(t,8.28,9.03);
    if(tray>0){
      add(1.82,top+.165,.35,.72*tray,.066,.57,walnut);
      add(2.03,top+.231,.51,.23,.33*tray,.23,plaster);
    }
  }
  return [drawing, samples, (t,p)=>room(t,p,false), (t,p)=>room(t,p,true)];
};
