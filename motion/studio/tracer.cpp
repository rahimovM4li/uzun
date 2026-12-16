// Orthographic architectural renderer. Compiled into the HyperFrames
// compositions for offline renders only. Coordinates are in metres, Y up.
using uint = unsigned;
struct V {
  float x,y,z;
  float& operator[](int a) { return (&x)[a]; }
  V operator+(V b) const { return {x+b.x,y+b.y,z+b.z}; }
  V operator-(V b) const { return {x-b.x,y-b.y,z-b.z}; }
  V operator*(V b) const { return {x*b.x,y*b.y,z*b.z}; }
  V operator*(float f) const { return {x*f,y*f,z*f}; }
  float dot(V b) const { return x*b.x+y*b.y+z*b.z; }
  V norm() const { return *this*(1.f/__builtin_sqrtf(dot(*this))); }
};
float absf(float f) { return __builtin_fabsf(f); }
float saturate(float f) { return __builtin_fminf(1, __builtin_fmaxf(0,f)); }
float sq(float f) { return f*f; }
V mix(V a,V b,float f){ return a+(b-a)*f; }
constexpr V white{1,1,1};
constexpr int capacity=512;
enum Material { travertine, basalt, oak, bronze, glass, light, water, plaster, concrete, marble, darkwood, oakEnd,
                skim, sage, steel, linen };
struct Box { V lo,hi; int material; float seed; };
struct Node { V lo,hi; int left,right; };
struct Ray {
  V o, inv;
  Ray(V p,V d): o(p),inv{1/d.x,1/d.y,1/d.z}{}
};
struct Hit { float t; int index; };
Box objects[capacity];
Node tree[capacity*2];
int count, nodes;
uint pixels[1600*800];
float noiseTable[512*512];
V sun,view;
float glow,time;
V corner, span;
int interior;

extern "C" float *texture(){ return noiseTable; }
extern "C" void reset(float sunX,float sunY,float sunZ,float emission,float seconds){
  count = nodes = 0;
  interior=0;
  sun=V{sunX,sunY,sunZ}.norm();
  glow=emission;
  time=seconds;
}
// One continuous coating across adjoining wall panels and window openings.
extern "C" void finishes(float x,float y,float z,float w,float h,float d,int room){
  corner={x,y,z};
  span={w,h,d};
  interior=room;
}
extern "C" void add(float x,float y,float z,float w,float h,float d,int mat,float seed){
  if (count>=capacity) __builtin_trap();
  objects[count++]={{x,y,z},{x+w,y+h,z+d},mat,seed};
}
// Split the scene along the longest axis of the bounding volume.
int build(int i,int end) {
  int n=nodes++;
  Node& b=tree[n];
  b.lo=objects[i].lo;
  b.hi=objects[i].hi;
  if (end-i==1) { b.left=-1; b.right=i; return n; }
  for(int j=i+1;j<end;j++)
    for(int k=0;k<3;k++){
      b.lo[k]=__builtin_fminf(b.lo[k],objects[j].lo[k]);
      b.hi[k]=__builtin_fmaxf(b.hi[k],objects[j].hi[k]);
    }
  V size=b.hi-b.lo;
  int k=size.y>size.x?1:0;
  if(size.z>size[k]) k=2;
  float plane=b.lo[k]+b.hi[k];
  int m=i;
  for(int j=i;j<end;j++){
    if(objects[j].lo[k]+objects[j].hi[k]<plane) {
      auto tmp=objects[m]; objects[m]=objects[j]; objects[j]=tmp; m++;
    }
  }
  if(m==i || m==end) m=(i+end)/2;
  b.left=build(i,m);
  b.right=build(m,end);
  return n;
}
template<bool shadow> Hit trace(Ray r, float maxT=1000.f){
  Hit h{maxT,-1};
  int stack[64], sp=1;
  stack[0]=0;
  while(sp){
    Node b=tree[stack[--sp]];
    V a=(b.lo-r.o)*r.inv, c=(b.hi-r.o)*r.inv;
    float near=__builtin_fmaxf(__builtin_fmaxf(__builtin_fminf(a.x,c.x),__builtin_fminf(a.y,c.y)),__builtin_fminf(a.z,c.z));
    float far=__builtin_fminf(__builtin_fminf(__builtin_fmaxf(a.x,c.x),__builtin_fmaxf(a.y,c.y)),__builtin_fmaxf(a.z,c.z));
    if(near>=h.t || far<near || far<0.0001f) continue;
    if(b.left<0){
      if(near<0.0001f) continue;
      if(shadow && objects[b.right].material==glass) continue;
      h={near,b.right};
      if(shadow) return h;
    }else{
      stack[sp++]=b.left;
      stack[sp++]=b.right;
    }
  }
  return h;
}
float tex(int x,int y){return noiseTable[(x&511)+((y&511)<<9)];}
float lerp(float a,float b,float f){ return a+f*(b-a); }
float noise(float x,float y){
  int i=__builtin_floorf(x),j=__builtin_floorf(y);
  float u=x-i,v=y-j;
  return lerp(lerp(tex(i,j),tex(i+1,j),u),lerp(tex(i,j+1),tex(i+1,j+1),u),v);
}
float band(float x,float center,float width){
  float t=saturate(1-absf(x-center)/width);
  return t*t*(3-2*t);
}
V albedo(int mat,V p,V n,float seed){
  if(mat==skim || mat==sage){
    float u=n.x!=0?p.z:p.x,v=p.y;
    float s=n.x!=0?(u-corner.z)/span.z:(u-corner.x)/span.x;
    float fine=noise(u*100,v*100),grain=noise(u*34,v*43);
    float dt=.03f*grain+.018f*fine;
    float y=(1-(v-corner.y)/span.y)*3+dt;
    int row=y<1?0:y<2?1:2;
    float stroke=row+saturate((row==1?1-s:s)+.006f*grain+.003f*fine);
    float covered=saturate((seed-stroke)*175+.5f);
    float paint=saturate((seed-stroke-3)*145+.5f);
    V finish=V{238,227,207};
    if(mat==sage) finish=mix(finish,V{106,142,131},paint);
    finish=finish*(1+fine*.03f+grain*.016f+.06f*band(seed,stroke,.07f));
    if(covered>=1)return finish;
    // Exposed brick, recessed mortar beds, fragments of old mineral plaster.
    float yy=v*3.65f+.035f*grain;
    int course=__builtin_floorf(yy);
    float xx=u*1.58f+.5f*(course&1)+.022f*grain;
    float brick=noise(__builtin_floorf(xx),course);
    float mortar=saturate(9*(.087f-absf(yy-__builtin_floorf(yy+.5f))))+
                 saturate(16*(.045f-absf(xx-__builtin_floorf(xx+.5f))));
    float patch=noise(u*1.2f,v*1.2f)+.23f*noise(u*6,v*6)+.16f*grain;
    V clay=mix(V{143,82,57},V{170,117,82},.5f+.5f*brick);
    V rough=mix(clay,V{210,188,153},saturate(mortar));
    rough=mix(rough,V{163,154,136},saturate((patch+.01f)*7));
    return mix(rough*(1+grain*.19f+fine*.15f+.15f*brick),finish,covered);
  }
  float u=(n.x!=0?p.z:p.x)+seed*31;
  float v=(n.y!=0?p.z:p.y)+seed*17;
  float fleck=noise(u*145,v*145), grain=noise(u*48,v*48);
  if(mat==travertine || mat==marble) {
    float veining=v+u*(mat==marble?.22f:.024f)+.065f*noise(u*.9f,v*1.6f)+.015f*noise(u*3.4f,v*7);
    float strata=noise(u*2,veining*26)*.08f+noise(u*7,veining*90)*.07f;
    float pits=saturate((grain+.35f*fleck-.74f)*3.1f);
    if(mat==marble){
      float vein=noise(u*.56f,veining*2);
      if(seed>19) return V{177,153,129}*(1+strata*.5f+.05f*fleck
          -.29f*band(vein,.27f,.055f)-.15f*band(vein,.15f,.21f)+.23f*band(vein,-.25f,.19f));
      return V{231,219,196}*(1+strata*.42f+.04f*fleck-.14f*band(vein,.25f,.047f)-.09f*band(vein,.15f,.14f));
    }
    return V{215,188,153}*(1+strata+fleck*.055f+grain*.04f-pits*.35f+noise(u*1.4f,v*2)*.07f);
  }
  if(mat==oak || mat==darkwood || mat==oakEnd){
    if(n.y==0 && mat!=oakEnd) { float tmp=u; u=v; v=tmp; }
    float warp=v+.028f*noise(u*.65f,v*4)+.007f*noise(u*2,v*7);
    float ring=noise(u*1.2f,warp*38);
    float value=noise(u*2,warp*142)*.12f+noise(u*4,warp*55)*.17f+ring*.12f+.04f*fleck+noise(seed*13,1)*.12f;
    return (mat==darkwood?V{114,66,34}:V{185,120,67})*(1+value);
  }
  if(mat==concrete || mat==basalt){
    float stone=noise(u*22,v*22), clusters=noise(u*4,v*4);
    float f=1+.1f*fleck+.13f*grain+.07f*stone+.08f*clusters-.24f*band(stone,.67f,.18f);
    return (mat==concrete?V{156,144,129}:V{68,62,54})*f;
  }
  if(mat==bronze) return V{195,138,84}*(1+.05f*fleck);
  if(mat==steel) return V{182,183,181}*(1+.07f*grain);
  if(mat==linen) return V{114,135,118}*(1+.115f*fleck+.16f*grain);
  return V{215,201,181}*(1+.035f*fleck+.022f*grain);
}
V studio(V p,V d){
  float horizon=d.y+.006f*p.y;
  float source=d.x*.72f+d.z*.64f+p.x*.041f+.034f*p.z+sun.x*.63f;
  float f=band(source,.31f,.16f)+.6f*band(source,-.24f,.043f);
  float clouds=noise(source*5,horizon*12)*.15f;
  float tree=saturate((.09f+noise(source*14,0)*.05f-horizon)*50);
  return mix(V{123,151,167}*(1+clouds)+V{195,142,92}*f,V{55,41,26},tree);
}
V shade(Hit h,V o,V d,int bounce){
  V p=o+d*h.t;
  Box obj=objects[h.index];
  int mat=obj.material;
  V l=p-obj.lo,r=obj.hi-p,n{}, bevel{};
  float edge=.008f;
  if(mat==bronze) edge=.004f;
  float dist=1;
  for(int k=0;k<3;k++) {
    float m=__builtin_fminf(l[k],r[k]);
    float sign=l[k]<r[k]?-1:1;
    if(m<dist) { dist=m; n={}; n[k]=sign; }
    bevel[k]=sign*sq(saturate(1-m/edge));
  }
  V normal=(n*.24f+bevel).norm();
  V outside=p+n*.0006f;
  if(mat==light) return V{245,159,80}*(.39f+.96f*glow);
  if(mat==glass){
    V interior={65,39,22};
    // Exterior glazing in the cutaway: sunlit canopy beyond the focal plane.
    if(obj.seed==100) {
      float u=p.x-1.6f*d.x;
      float leaf=noise(u*3,p.y*3)+noise(u*10,p.y*10)*.37f;
      float line=1.77f+.54f*noise(u,1)+.26f*leaf;
      float sky=saturate((p.y-line)*6);
      float sunbeam=band(u,3.8f,1.56f);
      interior=mix(V{81,102,72}*(1+.35f*leaf)+V{57,37,8}*sunbeam,
                   mix(V{255,240,201},V{170,204,217},saturate((p.y-2)*.55f)), sky);
      return interior*(.72f+.21f*sunbeam)+V{35,29,25}*band(p.x-.53f*p.y,-.32f,1.1f);
    }
    if(bounce==0){
      Hit behind=trace<false>(Ray(outside-n*.0016f,d));
      if(behind.index>=0) interior=shade(behind,outside-n*.0016f,d,1);
    }
    float f=1-absf(n.dot(d));
    V reflection=studio(p,d-n*(2*n.dot(d)));
    // An elongated studio softbox travels across the glazing as the camera arcs.
    float stripe=p.x+.47f*p.y+9*d.x-5*sun.x;
    float strip=.23f*band(stripe,1.52f,.24f)+band(stripe,.63f,.73f);
    return interior*V{1,.85f,.67f}*(.36f+glow*.44f)+reflection*(.18f+.53f*f*f)
         + V{67,52,37}*strip;
  }
  if(mat==water){
    float ripple=noise(p.x*7,p.z*46+time*.9f)*.025f+noise(p.x*3,p.z*11-time*.4f)*.04f;
    V ray=V{d.x+ripple,-d.y+ripple,d.z}.norm();
    V reflected=studio(p,ray);
    if(!bounce){
      auto hit=trace<false>(Ray(outside,ray));
      if(hit.index>=0) reflected=shade(hit,outside,ray,1);
    }
    return V{21,43,43}+reflected*(.58f+ripple*1.6f);
  }
  V base=albedo(mat,p,n,obj.seed);
  float diffuse=saturate(normal.dot(sun));
  bool lit=diffuse>0 && trace<true>(Ray(outside,sun)).index<0;
  float occlusion=0;
  // Tangential feeler rays pick up contact shadows in the reveals and below overhangs.
  if(!bounce){
    V tangent=n.y!=0?V{1,0,0}:V{0,1,0};
    V other=n.z!=0?V{1,0,0}:V{0,0,1};
    for (V axis : (V[4]){tangent,tangent*-1,other,other*-1}) {
      auto hit=trace<true>(Ray(outside,axis+n*.24f+V{.0003f,.0002f,.0004f}),.84f);
      occlusion+=sq(1-hit.t/.84f);
    }
  }
  float ambient=.49f+.14f*n.y-.046f*n.x;
  V result=base*(ambient*(1-.185f*occlusion));
  if(interior) {
    result=result+base*(.098f*(1-.13f*occlusion));
    // Warm bounce confined to the actual shelving and pendant positions.
    float wash=interior==1 ? band(p.x,-4.49f,1.3f)*band(p.z,-.81f,2.4f)
      : band(p.x,-3.79f,1.52f)*band(p.y,1.97f,1.05f)
      + (band(p.x,-.95f,1.13f)+band(p.x,.5f,1.13f)+band(p.x,1.95f,1.13f))
        *band(p.z,.62f,1.44f)*band(p.y,1.53f,1.53f);
    result=result+V{94,57,23}*(wash*glow);
  }
  if(lit) result=result+base*V{1.07f,.91f,.72f}*(diffuse*.73f);
  if(bounce && mat!=light) {
    float lamp=band(p.x,4.4f,1.43f)+band(p.x,-2.61f,1.96f);
    result=result+V{112,63,19}*(glow*lamp*(.46f+.47f*band(p.z,-3.6f,2.1f)));
  }
  if(mat==bronze || mat==marble || mat==oak || mat==oakEnd || mat==steel) {
    V reflection=studio(p,d-normal*(2*normal.dot(d)));
    float strip=band(p.x*.109f+p.z*.059f+sun.x*1.75f,-.48f,.27f);
    if(mat==steel) result=result*.86f+reflection*.59f+V{116,109,91}*strip;
    else if(mat==bronze) result=result*.78f+reflection*V{.43f,.28f,.17f}+V{148,116,76}*strip;
    else result=result+reflection*(mat==marble?.095f:.05f)+V{55,44,31}*(strip*(n.y>0?.95f:.38f));
  }
  if(lit) {
    float spec=saturate(normal.dot((sun-d).norm()));
    for(int i=0;i<6;i++) spec*=spec;
    result=result+V{255,201,131}*(spec*(mat==bronze?.89f:.21f));
  }
  return result;
}
uint channel(float c){
  if(c>217) c=255-1444/(c-179);
  return (uint)__builtin_fmaxf(0,c+.5f);
}
extern "C" uint* render(int w,int h,float cx,float cy,float zoom,float sa,float ca,float se,float ce,int samples){
  if (w*h>1600*800 || !count) __builtin_trap();
  build(0,count);
  view={sa*ce,se,ca*ce};
  V right={ca,0,-sa},down={sa*se,-ce,ca*se};
  V start=view*40;
  for(int y=0;y<h;y++)for(int x=0;x<w;x++){
    V color{};
    int hits=0;
    for(int s=0;s<samples;s++){
      float sx=samples==1?.5f:(.125f+.25f*s);
      float sy=samples==1?.5f:(.125f+.25f*((s*3+1)%4));
      V o=start+right*((x+sx-cx)/zoom)+down*((y+sy-cy)/zoom);
      V d=view*-1;
      auto hit=trace<false>(Ray(o,d));
      if(hit.index<0) continue;
      color=color+shade(hit,o,d,0);
      hits++;
    }
    if(!hits){pixels[y*w+x]=0;continue;}
    color=color*(1.f/hits);
    pixels[y*w+x]=channel(color.x)|(channel(color.y)<<8)|(channel(color.z)<<16)|((255*hits/samples)<<24);
  }
  return pixels;
}
