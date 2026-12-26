/**
 * Traces rays through two glass tubes, the hooks of the logo, and bends the sky behind them.
 * Textures are read with textureLod: Windows unrolls any loop that uses plain texture(), and
 * compiling this then takes half a minute.
 */
export const vertexShader = `#version 300 es
in vec2 a;
void main(){gl_Position=vec4(a,0,1);}`;

export const fragmentShader = `#version 300 es
precision highp float; out vec4 o;
uniform vec2 uRes; uniform sampler2D uA,uB,uBg; 
uniform mat3 uRot; uniform vec3 uPos,uO1,uO2; uniform vec2 uT; uniform float uZoom,uR;uniform int uSamp; uniform float uGlow; uniform vec3 uE1,uE2,uAb1,uAb2;
mat2 rr(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float fld(sampler2D t,vec2 p){vec2 c=clamp(p,-2.,2.);return textureLod(t,c/4.+.5,0.).r+length(p-c);}
float A(vec3 p){p-=uO1;p.xy*=rr(uT.x);return length(vec2(fld(uA,p.xy),p.z))-uR;}
float B(vec3 p){p-=uO2;p.xy*=rr(uT.y);return length(vec2(fld(uB,-p.xy),p.z))-uR;}
float map(vec3 p){return min(A(p),B(p));}
vec3 nrm(vec3 p){vec2 e=vec2(.016,-.016);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
vec3 env(vec3 d){vec3 c=mix(uE2,uE1,smoothstep(-.7,.8,d.y));
 c+=vec3(1.9)*smoothstep(.80,.93,dot(d,normalize(vec3(-.6,.75,.45))));
 c+=vec3(.9)*smoothstep(.90,.97,dot(d,normalize(vec3(.85,-.25,.4))));
 c+=vec3(.7)*smoothstep(.08,.0,abs(d.y-.42))*smoothstep(.0,.6,d.z);return c;}
vec4 shot(vec2 fc){vec2 uv=(fc*2.-uRes)/uRes.y;float F=3.2;
 vec3 ro0=vec3(0,0,6.4),rd0=normalize(vec3(uv,-F));vec3 ro=(ro0-uPos)*uRot/uZoom,rd=rd0*uRot;
 vec3 T=vec3(1),C=vec3(0);bool hit=false;float cover=1.,px=4./uRes.y/uZoom;float t=0.;vec3 p=ro;
 float b=dot(ro,rd),cc=dot(ro,ro)-13.;if(b*b-cc<0.)return vec4(0);p=ro+rd*max(0.,-b-sqrt(b*b-cc));
 for(int k=0;k<3;k++){bool h=false;float near=9.;vec3 np=p;for(int i=0;i<90;i++){float d=map(p);if(d<.0015){h=true;near=0.;break;}if(d<near){near=d;np=p;}p+=rd*d*.95;if(dot(p,p)>14.&&dot(p,rd)>0.)break;}
  
  // A ray that only just misses counts as part of the edge, which keeps outlines smooth.
  if(!h){if(k>0||near>px)break;p=np;cover=1.-near/px;}
  hit=true;vec3 n=nrm(p);bool isA=A(p)<B(p);
  float f=.035+.965*pow(1.-max(dot(-rd,n),0.),4.5);
  C+=T*f*env(uRot*reflect(rd,n));T*=1.-f*.92;
  rd=refract(rd,n,1./1.26);p-=n*(.012+near);
  for(int q=0;q<3;q++){float L=0.;for(int i=0;i<50;i++){float d=-map(p);if(d<.0015&&i>1)break;d=max(d,.006);p+=rd*d;L+=d;}
   C+=T*uGlow*(isA?vec3(.03,.27,.95):vec3(.16,.22,.42))*(1.-exp(-L*2.2));T*=exp(-(isA?uAb1:uAb2)*L);vec3 m=-nrm(p);vec3 r2=refract(rd,m,1.26);
   if(dot(r2,r2)>.01){C+=T*.05*env(uRot*reflect(rd,m));rd=r2;p-=m*.02;break;}
   rd=reflect(rd,m);p+=m*.015;}
 }
 if(!hit)return vec4(0);
 vec3 w=uRot*rd,wp=uRot*(p*uZoom)+uPos;vec3 bg;
 if(w.z<-.05){float s=(wp.z+1.7)/-w.z;vec3 q=wp+w*s;vec2 u2=q.xy*F/(6.4-q.z);vec2 of=clamp(u2-uv,-1.1,1.1);
  for(int c=0;c<3;c++){vec2 u=(uv+of*(.95+.05*float(c)))*uRes.y/uRes*.5+.5;u.y=1.-u.y;bg[c]=textureLod(uBg,u,1.5)[c];}}
 else bg=env(w)*.8;
 return vec4(min(C+T*bg*1.06,1.)*cover,cover);}
void main(){vec4 s=vec4(0);
 // One call in a loop: several calls would each be compiled in full.
 for(int i=0;i<uSamp;i++){vec2 at=uSamp>1?vec2((float(i)+.5)/float(uSamp),fract(float(i)*.5+.25*float(i/2)+.125))-.5:vec2(0);s+=shot(gl_FragCoord.xy+at);}
 s/=float(uSamp);o=vec4(min(s.rgb,s.a),s.a);}`;
