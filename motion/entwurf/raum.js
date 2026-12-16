// A single room in an existing apartment. Keep both windows and the shell
// registered through all trades and through the dissolve at the loop point.
window.scene = function ({renderer, add:box, stone, basalt, oak, brass, glass, led, plaster,
    concrete, marble, walnut, plank, skim, linen, wallPass, applyFinish,
    sin, cos, PI, ease, frame, xy, develop, halo}) {
  function shell(t) {
    renderer.finishes(-5.09,0,-2.4,10.39,3.38,5.02,1);
    const side=wallPass(t,.49,3.98);
    const back=wallPass(t,.29,3.37);
    box(-5.3,-.24,-2.62,10.6,.126,5.24,basalt);
    box(-5.3,-.114,-2.62,10.6,.056,5.24,concrete);
    box(-5.3,-.058,-2.62,.21,3.438,5.24,skim,side);
    box(-5.09,-.058,-2.62,10.39,.668,.22,skim,back);
    box(-5.09,2.93,-2.62,10.39,.45,.22,skim,back);
    for(const [x,w] of [[-5.09,1.02],[-1.28,2.56],[4.07,1.23]]) box(x,.61,-2.62,w,2.32,.22,skim,back);
    for(const x of [-4.07,1.28]){
      box(x,.61,-2.56,2.79,2.32,.018,glass,100);
      for(let j=0;j<4;j++)box(x+j*.91,.61,-2.51,.06,2.32,.092,basalt);
      for(const y of [.61,2.46,2.865])box(x,y,-2.51,2.79,.059,.093,basalt);
      box(x-.06,.575,-2.45,2.91,.083,.32,marble);
      const radiator=ease(t,6.51,7.36);
      if(radiator>.001) {
        box(x+.16,.11,-2.38,2.47*radiator,.36,.078,plaster);
        for(let j=0;j<26;j++)box(x+.19+j*.092*radiator,.13,-2.3,.063*radiator,.32,.022,plaster);
      }
    }
    applyFinish(t,.49,3.98,-5.09,0,-2.4,3.38,5.02);
  }

  function floor(t) {
    // Each run has staggered joints. The leading edge moves along the board,
    // then the board seats on the screed before the next row reaches it.
    for(let i=0;i<19;i++) {
      const z=-2.4+i*.2642, join=-3.8+(i*3.67)%7.6;
      for(const [x,w,j] of [[-5.09,5.09+join,0],[join+.006,5.294-join,1]]) {
        const a=3.48+i*.137+.26*j;
        const f=ease(t,a,a+.73);
        if(f>.001)box(x,-.058+.126*(1-f),z+.025*(1-f),w*f,.058,.259,plank,i+20*j);
      }
    }
    const skirting=ease(t,6.39,7.57);
    if(skirting>.001) {
      box(-5.09,0,-2.405,10.39*skirting,.092,.03,oak);
      box(-5.09,0,-2.375,.034,.092,4.995*skirting,oak);
    }
  }

  function furnish(t) {
    // Installation in the study, then loose furniture in the living area.
    const bookcase=ease(t,8.04,9.42);
    if(bookcase>0) {
      box(-5.05,0,-2.36,.41,3.26*bookcase,3.12,walnut);
      for(const [j,y] of [.09,.93,1.73,2.47,3.24].entries()) {
        const f=ease(t,8.28+j*.18,9.15+j*.18);
        if(f<=0)continue;
        box(-4.65,y,-2.36,.24,.055,3.12*f,oak);
        if(j>0)box(-4.46,y-.024,-2.36,.035,.024,3.12*f,led);
      }
      for(const z of [-2.36,-.84,.72])box(-4.68,0,z,.26,3.29*bookcase,.041,oak);
      for(const [z,y] of [[-2.27,1.785],[-.5,2.525],[.12,.985],[-1.67,2.525]]) {
        for(let i=0;i<6;i++) {
          const f=ease(t,9.94+i*.06,10.47+i*.06);
          if(f>0)box(-4.64,y,z+.094*i,.21,(.32+.1*sin(i*8))*f,.085,[plaster,stone,basalt,linen][i%4],i);
        }
      }
    }
    const desk=ease(t,9.06,9.99);
    if(desk>0) {
      for (const x of [-4.35,-1.7]) box(x,0,-2.24,.095,.87*desk,.71,walnut);
      box(-4.39,.869*desk,-2.29,2.96,.098*desk,.84,oak);
    }
    const screen=ease(t,9.95,10.74);
    if(screen>0) {
      box(-3.31,.97,-1.97,.94,.055,.46,basalt);
      box(-3.29,1.02,-1.976,.91,.57*screen,.038,basalt);
    }
    const chair=ease(t,9.85,10.98);
    if(chair>0) {
      const dz=.86*(1-chair);
      for(const x of [-3.23,-2.56]) for(const z of [-1.33,-.77])box(x,0,z+dz,.065,.51*chair,.063,walnut);
      box(-3.24,.51*chair,-1.34+dz,.77,.13*chair,.69,stone);
      box(-3.24,.62*chair,-.69+dz,.77,.53*chair,.076,oak);
    }
    const rug=ease(t,8.26,9.65);
    if(rug>0) {
      box(.97,.005,-1.19,3.34,.028,2.97*rug,stone);
      for(const z of [-1.09,1.66])box(1.05,.034,-1.19+(z+1.19)*rug,3.16,.004,.03,walnut);
    }
    const sofa=ease(t,9.16,10.17);
    if(sofa>0) {
      box(3.88,.038,-1.48,1.11,.29*sofa,3*sofa,walnut);
      box(4.84,.32*sofa,-1.48,.21,.74*sofa,3*sofa,stone);
      for(let i=0;i<3;i++){
        const f=ease(t,9.69+i*.19,10.49+i*.19);
        if(f<=0)continue;
        const z=-1.36+i*.92;
        box(3.84,.334,z,.97,.244*f,.9,plaster,i);
        box(4.6,.334+.244*f,z,.23,.55*f,.898,plaster,i);
        if(i!==1)box(4.36,.334+.244*f,z+.11,.23,.461*f,.63,linen,i);
      }
      for(const z of [-1.5,1.38])box(3.82,.33*sofa,z,1.15,.42*sofa,.15,stone);
    }
    const table=ease(t,10.17,11.22);
    if(table>0) {
      for(const z of [-.61,.62])box(1.96,.032,z,.89,.41*table,.13,walnut);
      box(1.8,.032+.406*table,-.79,1.21,.087*table,1.7,marble,24);
    }
    const books=ease(t,11,11.68);
    if(books>0){
      box(2.24,.53,.09,.46,.046*books,.53,walnut);
      box(2.21,.53+.05*books,.11,.44,.038*books,.52,plaster);
    }
    const lamp=ease(t,10.19,11.48);
    if(lamp>0){
      box(4.26,.005,-2.12,.42,.065,.42,basalt);
      box(4.44,.062,-1.94,.04,1.86*lamp,.04,brass);
      box(4.16,1.86*lamp,-2.19,.61,.41*lamp,.58,stone);
      box(4.2,1.84*lamp,-2.15,.53,.04*lamp,.5,led);
    }
  }
  function dividingWall(t) {
    // Twin C studs, track, staggered board faces, oak jambs and sliding door.
    const clock=t;
    t=(t-4.45)*1.44;
    const inset=ease(t,.35,1.65);
    if(inset<=0) return;
    for(const [z,w] of [[-2.39,2.41],[1.38,1.24]])box(-.08,.005,z,.16,.029,w*inset,basalt);
    for(let k=0;k<8;k++) {
      const z=[-2.38,-1.804,-1.228,-.652,-.08,1.38,1.94,2.51][k];
      const h=3.33*ease(t,.74+k*.14,2.3+k*.14);
      if(h>.012) {
        box(-.074,.023,z,.148,h,.019,basalt);
        for (const x of [-.074,.055]) box(x,.023,z,.019,h,.074,basalt);
      }
    }
    const header=ease(t,2.04,3.41);
    if(header>0){
      box(-.087,3.337,-2.395,.174,.043,5.01*header,basalt);
      box(-.078,2.51,-.04,.156,.064,1.47*header,basalt);
    }
    for (const x of [-.113,.081]){
      for (const [k,z,w,y] of [[0,-2.395,1.202,0],[1,-1.19,1.205,0],[2,.018,1.36,2.496],[3,1.381,1.237,0]]) {
        const a=3.1+.36*k+(x>0?.46:0);
        const f=ease(t,a,a+1.4);
        if(f>.001)box(x,y,z,.032,(3.38-y)*f,w,plaster);
      }
    }
    const reveal=ease(t,5.21,6.51);
    if(reveal<=0)return;
    for(const z of [.008,1.318])box(-.135,0,z,.27,2.51*reveal,.064,oak);
    box(-.14,2.45,.008,.28,.086,1.37*reveal,oak);
    box(-.121,0,2.574,.242,3.38*reveal,.05,oak);
    for(const [z,w] of [[-2.38,2.38],[1.38,1.2]])box(.114,.004,z,.035,.086,w*reveal,oak);
    const slide=ease(clock,10.91,13.19);
    box(.12,2.53,-1.43,.123,.1,2.93*reveal,walnut);
    const z=-1.38+1.35*slide;
    box(.166,.025,z,.085,2.498,1.43*reveal,oak,4);
    for(let i=0;i<12;i++)box(.25,.025,z+i*.119*reveal,.028,2.498,.055*reveal,walnut,i);
    box(.28,.99,z+1.22*reveal,.045,.41,.051,brass);
  }

  return function(t) {
    const p=t*PI*2/15;
    frame(500,341,61.6+1.1*sin(p),30+6*sin(p-.1),23.5+1.7*cos(p));
    const reset=ease(t,13.42,14.98);
    const light=ease(t,10.85,12.67);
    function draw(s,alpha) {
      renderer.reset(.56+.31*sin(p),.93,-.9+.14*cos(p),s?light:0,s);
      shell(s);
      floor(s);
      dividingWall(s);
      furnish(s);
      develop(alpha);
    }
    halo(503,372,428,122,'#120d09a6');
    if(reset>0)draw(0,1);
    if(reset<1)draw(t,1-reset);
    if(light>0) {
      const [x,y]=xy([4.46,1.84,-1.91]);
      halo(x,y+5,62,54,'rgba(255,186,93,'+.72*light*(1-reset)+')');
      for(const h of [.88,1.68,2.42,3.18]) {
        const [u,v]=xy([-4.4,h,-.83]);
        halo(u,v+5,76,23,'rgba(255,179,76,'+.33*light*(1-reset)+')');
      }
    }
  };
};
