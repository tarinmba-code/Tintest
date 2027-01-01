/*! Effects: a reduced build of "00GameDevs VFX Library" (venom-stream, charged-beam, shockwave, ice-shatter, meteor-strike), https://github.com/00vchannel/00GameDevs-VFX-Library
MIT License

Copyright (c) 2026 00GameDevs (@00vchannel)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
import*as Qt from"three";var Jt=(function(Ne,t){Object.defineProperty(Ne,Symbol.toStringTag,{value:"Module"});var Ft=Object.create,bt=Object.defineProperty,_t=Object.getOwnPropertyDescriptor,It=Object.getOwnPropertyNames,Vt=Object.getPrototypeOf,Ct=Object.prototype.hasOwnProperty,Lt=(e,f,h,w)=>{if(f&&typeof f=="object"||typeof f=="function")for(var le=It(f),K=0,B=le.length,z;K<B;K++)z=le[K],!Ct.call(e,z)&&z!==h&&bt(e,z,{get:(x=>f[x]).bind(null,z),enumerable:!(w=_t(f,z))||w.enumerable});return e},Bt=(e,f,h)=>(h=e!=null?Ft(Vt(e)):{},Lt(f||!e||!e.__esModule||!Ct.call(e,"default")?bt(h,"default",{value:e,enumerable:!0}):h,e));t=Bt(t,1);function St(e,f){}function Ut(e,f){}function Gt(e){}function dt({THREE:e,spec:f,cap:h,uniforms:w,animated:le,mesh:K,instanced:B,shader:z,noise:x,output:M}){if(f.id!=="fire-explosion"||f.renderStyle!=="toon")return!1;let P=(f.seed??119431)>>>0;const G=()=>(P=Math.imul(P,1664525)+1013904223>>>0,P/4294967296),R=`
float hash3(vec3 p){p=fract(p*.3183099+vec3(.11,.17,.23));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float field3(vec3 p){
vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float turbulence(vec3 p){return field3(p)*.64+field3(p*2.03+5.1)*.26+field3(p*4.01-2.7)*.10;}
vec3 hotColor(vec3 base,float heat){
vec3 flame=min(base*(1.2+max(0.0,heat)*3.0),vec3(1.0));
return mix(flame,vec3(1.0,.97,.85),smoothstep(.75,1.10,heat));
}
`;function q(L){}function qe(L){}function Te(L,ye,ue,Ue=!1){}const Me=[],te=[],E=[],Be=[],H=[],Ae=[],be=new e.SphereGeometry(1,24,18);for(let L=0;L<18;L++){const ye=L<8,ue=L<15,Ue=L*2.399963+G()*.35,Ee=ye?1.12+G()*.2:ue?.75+G()*.25:.35,Je=ye?.61+G()*.13:ue?1.22+G()*.18:1.75+G()*.2,Ze=ye?.69+G()*.18:ue?.65+G()*.18:.65+G()*.15,He=[Math.cos(Ue)*Ee,Je,Math.sin(Ue)*Ee,Ze],Fe=[G(),G(),G(),L],et=Me.length/3;Ae.push(He);for(let _e=0;_e<be.attributes.position.count;_e++)Me.push(...be.attributes.position.array.slice(_e*3,_e*3+3)),te.push(...be.attributes.normal.array.slice(_e*3,_e*3+3)),E.push(...He),Be.push(...Fe);for(const _e of be.index.array)H.push(et+_e)}be.dispose();const ce=new e.BufferGeometry;for(const[L,ye,ue]of[["position",Me,3],["normal",te,3],["aLobe",E,4],["aSeed",Be,4]])ce.setAttribute(L,new e.Float32BufferAttribute(ye,ue));ce.setIndex(H);const oe=K(ce,(z(`
uniform float uTime;uniform vec3 uColor;
varying vec3 vLocal,vNormal,vView;varying float vHeight,vSeed;
${R}
void main(){
if(uTime<=0.0||uTime>=1.95)discard;
vec3 flow=vLocal*2.5+vec3(vSeed*19.0,-uTime*.95,0.0);
float broad=turbulence(flow),grain=field3(flow*3.4);
float burn=smoothstep(.45,2.10,uTime)*.95+(1.0-smoothstep(.0,3.2,vHeight))*.40;
if(broad+.19<burn)discard;
vec3 n=normalize(vNormal),view=normalize(-vView);
float rim=pow(1.0-max(0.0,dot(n,view)),2.4);
float heat=1.20-uTime*1.9+(vHeight-1.2)*.30+rim*.65+(broad-.5)*.25+vSeed*.05;
heat-=sin(clamp((uTime-.15)/.80,0.0,1.0)*3.141593)*.12;
float flame=smoothstep(.32,.68,heat);
float light=.45+.55*max(0.0,dot(n,normalize(vec3(-.35,.8,.5))));
vec3 soot=mix(vec3(.003,.0035,.005),vec3(.022,.023,.028),light*(.65+broad*.35));
soot*=.86+grain*.16*uDetail;
vec3 color=mix(soot,hotColor(uColor,heat),flame);
color=mix(color,vec3(1.0,.98,.88),smoothstep(.96,1.23,heat));
float edge=(1.0-smoothstep(.0,.045,broad+.19-burn))*step(.60,uTime)*(1.0-smoothstep(.65,1.05,uTime));
color=mix(color,hotColor(uColor,.55),edge*.6);
gl_FragColor=vec4(color,1.0);${M}
}`,`
uniform float uTime;attribute vec4 aLobe,aSeed;
varying vec3 vLocal,vNormal,vView;varying float vHeight,vSeed;
${R}
vec3 lobeSurface(vec3 point,float t,vec4 seed,mat3 roll){
float wrinkle=turbulence(point*2.5+seed.x*19.0+vec3(0.0,-t*.95,0.0));
vec3 local=roll*point,shape=local*vec3(1.05,.88,1.0);
shape.x+=local.y*local.y*(seed.y-.5)*.35;
return shape*(.60+wrinkle*.88);
}
void main(){
float t=uTime,launch=1.0-exp(-t*56.0),spread=1.0-exp(-t*32.0);
float turn=t*(.65+aSeed.x*.55)*(aSeed.z>.5?1.0:-1.0),c=cos(turn),s=sin(turn);
mat3 roll=mat3(c,s,0.0,-s,c,0.0,0.0,0.0,1.0);
vLocal=position;vSeed=aSeed.x;
float swell=(.78+launch*.22)*(1.0+min(t,.9)*.19);
vec3 center=aLobe.xyz*vec3(spread,launch,spread);
center.xz*=1.0+min(t,.9)*.12;
center.y+=max(0.0,t-.3)*(.48+aSeed.y*.4);
vec3 surface=lobeSurface(position,t,aSeed,roll);
vec3 tangent=normalize(cross(normal,abs(normal.y)>.99?vec3(1,0,0):vec3(0,1,0))),bitangent=cross(normal,tangent);
vec3 dx=lobeSurface(normalize(position+tangent*.012),t,aSeed,roll)-surface;
vec3 dy=lobeSurface(normalize(position+bitangent*.012),t,aSeed,roll)-surface;
vec3 p=center+surface*aLobe.w*swell;
p.y=max(.025,p.y);vHeight=p.y;p*=uSize;p.y-=1.35;
vec4 mv=modelViewMatrix*vec4(p,1.0);vView=mv.xyz;vNormal=normalMatrix*normalize(cross(dx,dy));
gl_Position=projectionMatrix*mv;
}`,{},!1),void 0),1);oe.name="fire-explosion-billowing-volume";const xe=(z(`
uniform float uTime;uniform vec3 uColor;varying vec2 vUv;varying float vHeat,vWide;
void main(){
float d=length((vUv-.5)*2.0);
float fade=smoothstep(.0,.018,uTime)*smoothstep(.0,.7,vHeat);
float alpha=exp(-d*d*mix(5.5,4.8,vWide))*(1.0-smoothstep(.72,1.0,d))*fade*mix(.22,.36,vWide);
if(alpha<.001)discard;
gl_FragColor=vec4(min(uColor*2.8,vec3(1.0)),alpha);${M}
}`,`
uniform float uTime;attribute vec4 aLobe,aSeed;varying vec2 vUv;varying float vHeat,vWide;
void main(){
vUv=uv;float t=uTime,launch=1.0-exp(-t*56.0);vWide=step(17.5,aSeed.x);
vec3 center=aLobe.xyz*vec3(1.0-exp(-t*32.0),launch,1.0-exp(-t*32.0));
center.xz*=1.0+min(t,.9)*.12;center.y+=max(0.0,t-.3)*.65;
center*=uSize;center.y-=1.35;
vec4 mv=modelViewMatrix*vec4(center,1.0);
float radius=aLobe.w*(1.0+min(t,.9)*.19)*launch;
mv.z+=radius*.62*uSize*length(modelMatrix[1].xyz);
mv.xy+=(uv-.5)*radius*3.6*uSize*length(modelMatrix[1].xyz);
vHeat=1.0-t*1.8+(aLobe.y-1.2)*.18;
gl_Position=projectionMatrix*mv;
}`,{},!0),void 0),F=void 0,fe=[];for(const L of[...Ae,[0,1.15,0,1.9]])for(let ye=0;ye<4;ye++)fe.push(...L);F.setAttribute("aLobe",new e.Float32BufferAttribute(fe,4));const Z=K(F,xe,3);Z.name="fire-explosion-local-glow";const O=z(`
uniform float uTime;uniform vec3 uColor;varying vec2 vUv;varying vec4 vSeed;
${R}${x}
void main(){
float kind=vSeed.x,t=uTime,alpha;vec3 color;
if(kind<.5){
vec2 p=(vUv-.5)*2.0;float r=length(p);
float dist=r+(noise2(p*3.5)-.5)*.24;
vec2 cells=p*3.0,cell=floor(cells),f=fract(cells);
float first=10.0,second=10.0;
for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
vec2 at=vec2(float(x),float(y)),id=cell+at;
vec2 jitter=vec2(hash3(vec3(id,1.0)),hash3(vec3(id,2.0)))*.7+.15;
float d=length(at+jitter-f);
if(d<first){second=first;first=d;}else if(d<second)second=d;
}
float lava=(1.0-smoothstep(.025,.11,second-first))*(1.0-smoothstep(.3,1.0,dist));
float heat=1.0-smoothstep(.65,2.8,t);
color=mix(vec3(.012,.010,.009),hotColor(uColor,.6),lava*heat);
alpha=(1.0-smoothstep(.7,1.0,dist))*(1.0-smoothstep(2.25,2.8,t))*.85;
}else if(kind<2.5){
float edge=sin(vUv.y*3.141593);
float rough=noise2(vec2(vUv.x*24.0-kind*9.0,vUv.y*6.0-t*.4));
float fade=1.0-smoothstep(.45,1.05,t);
alpha=smoothstep(.0,.22,edge)*(.45+rough*.40)*fade*smoothstep(.0,.035,t);
if(rough+.15<smoothstep(.30,1.4,t)*.6)discard;
color=mix(vec3(.23,.24,.26),hotColor(uColor,.65),1.0-smoothstep(.30,.68,t));
}else{
float rip=noise2(vec2(vUv.x*18.0-kind*7.0,vUv.y*2.0-t*1.8));
if(rip<.20)discard;
alpha=sin(vUv.y*3.141593)*.85*smoothstep(.0,.035,t)*(1.0-smoothstep(.22,.56,t));
color=hotColor(uColor,.85);
}
if(alpha<.005)discard;gl_FragColor=vec4(color,alpha);${M}
}`,`
uniform float uTime;attribute vec4 aSeed;varying vec2 vUv;varying vec4 vSeed;
void main(){
vUv=uv;vSeed=aSeed;vec3 p;
if(aSeed.x<.5)p=vec3((uv.x-.5)*3.35,.022,(uv.y-.5)*3.35);
else if(aSeed.x<2.5){
float t=uTime,angle=uv.x*6.283185;
float wave=sin(angle*9.0+t*2.0+aSeed.x)*.14+sin(angle*17.0-.7+aSeed.x)*.08+sin(angle*5.0)*.10;
float radius=(1.0-exp(-t*13.0))*(1.70+aSeed.x*.46)+min(t,1.5)*.62;
radius+=(uv.y-.5)*(.32+aSeed.x*.15)+wave;
p=vec3(cos(angle)*radius,.04+sin(uv.y*3.141593)*.025,sin(angle)*radius);
}else{
float t=uTime,angle=uv.x*6.283185+t*2.6;
float r=(1.0-exp(-t*48.0))*(2.12-(aSeed.x-3.0)*.42)+t*.28;
r+=sin(angle*7.0+aSeed.x)*.045+sin(angle*13.0)*.035;
p=vec3(cos(angle)*r,.55+(aSeed.x-3.0)*.88+sin(angle*3.0+t*3.0)*.08+(uv.y-.5)*.12,sin(angle)*r);
}
p*=uSize;p.y-=1.35;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
}`,{},!1);O.forceSinglePass=!0;const J=K(void 0,O,2);J.name="fire-explosion-pressure-and-scorch";const N=z(`
uniform float uTime;uniform vec3 uColor;varying vec2 vUv;varying vec4 vSeed;
${R}
void main(){
float alpha=smoothstep(.0,.025,uTime)*(1.0-smoothstep(.55,1.70,uTime));
float head=smoothstep(.94,.98,vUv.x),heat=max(head,1.0-smoothstep(.08,.27,uTime));
alpha*=mix(.28,.95,heat)*smoothstep(.0,.20,vUv.x);
if(alpha<.005)discard;
gl_FragColor=vec4(mix(vec3(.19,.19,.20),hotColor(uColor,.70),heat),alpha);${M}
}`,`
uniform float uTime;attribute vec4 aSeed;varying vec2 vUv;varying vec4 vSeed;
vec3 path(float age,vec4 seed){
float angle=seed.x*2.399963+seed.y*.8;
float travel=(1.0-exp(-age*8.0))*(2.5+seed.z*.8);
float lift=(1.0-exp(-age*10.0))*(1.4+seed.w*2.6)-age*age*2.8;
vec3 p=vec3(cos(angle)*travel,max(.055,lift+.35),sin(angle)*travel);
float curl=sin(age*15.0+seed.y*13.0)*age*.12;
p+=vec3(-sin(angle)*curl,cos(age*11.0+seed.z*9.0)*age*.06,cos(angle)*curl);
return p;
}
void main(){
vUv=uv;vSeed=aSeed;
float t=max(0.0,uTime-aSeed.y*.025),tail=max(0.0,t-.5),age=mix(tail,t,uv.x);
vec3 p=path(age,aSeed),direction=normalize(path(age+.002,aSeed)-p);
vec3 side=normalize(cross(direction,vec3(0.0,1.0,.01))),up=cross(side,direction);
float width=mix(.020,.055,smoothstep(.95,1.0,uv.x))*(.5+sin(uv.x*3.141593)*.5);
p+=(side*cos(uv.y*6.283185)+up*sin(uv.y*6.283185))*width;
p*=uSize;p.y-=1.35;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
}`,{},!1);N.forceSinglePass=!0;const j=K(void 0,N,2);j.name="fire-explosion-ballistic-trails";const pe=(z(`
uniform vec3 uColor;varying vec2 vUv;varying float vFade,vSeed;
${R}
void main(){
vec2 p=(vUv-.5)*2.0;float d=abs(p.x)+abs(p.y);
float core=1.0-smoothstep(.08,.48,d),halo=exp(-d*d*4.0)*(1.0-smoothstep(.7,1.0,d));
float alpha=(core+halo*.45)*vFade;
if(alpha<.005)discard;
gl_FragColor=vec4(mix(hotColor(uColor,.65),vec3(1.0,.98,.87),core),alpha);${M}
}`,`
attribute vec4 seed;uniform float uTime;varying vec2 vUv;varying float vFade,vSeed;
void main(){
vUv=uv;vSeed=seed.w;float t=max(0.0,uTime-seed.y*.08);
float angle=seed.x*6.283185,travel=(1.0-exp(-t*12.0))*(1.2+seed.z*2.3);
vec3 p=vec3(cos(angle)*travel,max(.04,(1.0-exp(-t*8.0))*(.25+seed.w*1.7)-t*t*1.4),sin(angle)*travel);
vec3 velocity=vec3(cos(angle)*exp(-t*5.0),.4+seed.w-t*2.0,sin(angle)*exp(-t*5.0));
vec2 axis=(modelViewMatrix*vec4(velocity,0.0)).xy;
float len=length(axis);axis=len>.0001?axis/len:vec2(1,0);
vec2 side=vec2(-axis.y,axis.x);
p*=uSize;p.y-=1.35;vec4 mv=modelViewMatrix*vec4(p,1.0);
float streakLength=(.18+seed.z*.38)*(1.0-smoothstep(.12,.55,t))+.09;
float width=.08+seed.w*.07;
mv.xy+=(axis*position.x*streakLength+side*position.y*width)*uSize*length(modelMatrix[1].xyz);
vFade=smoothstep(.0,.015,t)*(1.0-smoothstep(.40,1.4+seed.w*.6,t));
gl_Position=projectionMatrix*mv;
}`,{},!0),void 0),ze=B(new e.PlaneGeometry(1,1),h,1,pe,3);return ze.name="fire-explosion-embers",le.push(()=>{const L=w.uTime.value;oe.visible=L>0&&L<1.95,Z.visible=L>0&&L<.68,J.visible=L>0&&L<2.8,j.visible=L>0&&L<1.7,ze.visible=L>0&&L<2.1,J.geometry.setDrawRange(0,6+(L<.56?4:L<1.05?2:0)*128*4*6)}),!0}function ht({THREE:e,spec:f,cap:h,uniforms:w,animated:le,mesh:K,instanced:B,shader:z,output:x,variation:M}){if(f.id!=="billowing-airburst")return!1;const P=3,G=.5;let R=(f.seed??829648)>>>0;const q=()=>(R=Math.imul(R,1664525)+1013904223>>>0,R/4294967296),qe=`
float hash3(vec3 p){p=fract(p*.3183099+vec3(.11,.17,.23));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float billow(vec3 p){return noise3(p)*.65+noise3(p*2.07+7.3)*.25+noise3(p*4.11-3.1)*.10;}
float flameHeat(float age,float pattern){
return 1.0-smoothstep(.26,.59,age*1.4+(.5-pattern)*.24);
}
vec3 heatColor(vec3 base,float heat){
vec3 ember=base*vec3(.60,.025,.012);
vec3 flame=mix(ember,base*vec3(1.05,.13,.06),smoothstep(.18,.72,heat));
return mix(flame,vec3(1.0,.16,.025),smoothstep(.86,1.18,heat));
}
`,Te=Array.from({length:6},()=>new e.Vector4),Me=Array.from({length:6},()=>new e.Vector4),te=new e.Vector3,E={uJetPaths:{value:Te},uJetBends:{value:Me},uBurstOffset:{value:te}};M.reset=()=>{let U=(M.seed^f.seed)>>>0;const I=()=>(U=Math.imul(U,1664525)+1013904223>>>0,U/4294967296);for(let ne=0;ne<6;ne++){let Ce,Xe,Qe,$e=!1;for(let ke=0;ke<64&&!$e;ke++){Xe=I()*1.84-.92;const je=I()*Math.PI*2,Re=Math.sqrt(1-Xe*Xe);Ce=Math.cos(je)*Re,Qe=Math.sin(je)*Re,$e=Te.slice(0,ne).every(We=>Ce*We.x+Xe*We.y+Qe*We.z<.78)}if(!$e){let ke=1/0;for(let je=0;je<192;je++){const Re=1-2*(je+.5)/192,We=je*2.399963,Oe=Math.sqrt(1-Re*Re),ot=Math.cos(We)*Oe,lt=Math.sin(We)*Oe;let ct=-1;for(let re=0;re<ne;re++)ct=Math.max(ct,ot*Te[re].x+Re*Te[re].y+lt*Te[re].z);ct<ke&&(ke=ct,Ce=ot,Xe=Re,Qe=lt)}}Te[ne].set(Ce,Xe,Qe,3.4+I()*1.2),Me[ne].set((I()-.5)*.8,(I()-.5)*.65,I()*.035,.82+I()*.3)}te.set(I()*19,I()*19,I()*19)},M.reset();const Be=(f.seed??829648)>>>0;let H=ht.geometryTemplate;(!H||H.THREE!==e||H.seed!==Be)&&(H={THREE:e,seed:Be,lobes:[],samples:[],states:[]},ht.geometryTemplate=H);const Ae=[];function be(U){}const ce=`
void lobeMotion(float t,out vec3 center,out float swell,out float age){
age=t;
if(aData.y>=0.0){
vec4 path=uJetPaths[int(aData.y)],bend=uJetBends[int(aData.y)];
float u=aData.z;age=max(0.0,t-.025-bend.z-u*.11);
float travel=(1.0-exp(-max(0.0,t-.045)*6.5))*path.w;
vec3 d=path.xyz,side=normalize(cross(d,vec3(.13,1.0,.07))),up=normalize(cross(side,d));
center=d*(.65+travel*u);
center+=side*(sin(u*3.141593)*bend.x+aLobe.y)+up*(sin(u*3.7)*bend.y+aLobe.z);
float drift=max(0.0,t-.65);
center+=side*(aData.x-.5)*drift*.32+up*(aData.w-.5)*drift*.22;
center.y+=drift*(.12+.14*u);
swell=(1.0-exp(-age*30.0))*(1.0+min(t,.8)*.36)*bend.w;
}else{
float launch=1.0-exp(-t*19.0);
float c=cos(t*.23),s=sin(t*.23);
center=vec3(c*aLobe.x+s*aLobe.z,aLobe.y,-s*aLobe.x+c*aLobe.z)*launch;
center*=1.0+min(t,.65)*.27;
center.y+=max(0.0,t-.55)*(.14+aData.w*.16);
center+=normalize(aLobe.xyz+vec3(.001))*smoothstep(.8,2.0,t)*.23;
swell=launch*(1.0+min(t,.6)*.22);
}
}
`,oe=`
uniform float uTime,uDetail,uQuantity;
attribute vec4 aLobe,aData;
uniform vec4 uJetPaths[6],uJetBends[6];uniform vec3 uBurstOffset;
varying vec3 vSurface,vNormal,vView;varying float vSeed,vJet,vAlong,vAge;
${qe}
${ce}
vec3 surface(vec3 p,float t){
float turn=t*(.52+aData.w*.40),c=cos(turn),s=sin(turn);
vec3 r=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
float rolling=sin(r.x*3.1+t*.8+aData.x*6.0)*sin(r.y*3.4-t*.6+aData.w*5.0)*sin(r.z*2.6+t*.5);
float broad=noise3(r*2.1+uBurstOffset+vec3(0,-t*.25,0));
float curls=pow(.5+.5*sin(r.x*5.0+t*.55+aData.x*7.0)*cos(r.y*4.0-t*.45)*sin(r.z*4.5+t*.3),2.0);
float shape=1.0+rolling*(.08+.045*uDetail)+(broad-.5)*.14+curls*(.13+.055*uDetail);
return r*shape;
}
void main(){
float t=uTime;vSeed=aData.x;vJet=aData.y;vAlong=aData.z;vAge=t;
vec3 p=surface(position,t);
vec3 tangent=normalize(cross(normal,abs(normal.y)>.98?vec3(1,0,0):vec3(0,1,0))),bitangent=cross(normal,tangent);
vec3 dx=surface(normalize(position+tangent*.012),t)-p;
vec3 dy=surface(normalize(position+bitangent*.012),t)-p;
vec3 center;float swell,age;lobeMotion(t,center,swell,age);vAge=age;
vec3 localNormal=normalize(cross(dx,dy));
#if AIRBURST_JETS == 1
vec3 d=uJetPaths[int(aData.y)].xyz;p=d*dot(p,d)*1.24+(p-d*dot(p,d));
localNormal-=d*dot(localNormal,d)*(1.0-1.0/1.24);
#else
p*=vec3(1.08,.94,1.0);localNormal/=vec3(1.08,.94,1.0);
#endif
p=center+p*aLobe.w*swell;
vSurface=p;vNormal=normalize(normalMatrix*normalize(localNormal));
vec4 mv=modelViewMatrix*vec4(p*uSize,1.0);vView=mv.xyz;
gl_Position=projectionMatrix*mv;
}
`,xe=`
uniform float uTime,uQuantity;uniform vec3 uColor,uBurstOffset;
varying vec3 vSurface,vNormal,vView;varying float vSeed,vJet,vAlong,vAge;
${qe}
void main(){
if(uTime<=0.0||uTime>=2.4)discard;
#if AIRBURST_JETS == 1
if(vJet>=uQuantity||vAge<=.001)discard;
#endif
float t=uTime;
vec3 flow=vSurface*1.65+uBurstOffset+vec3(0,-t*.36,t*.12);
float broad=billow(flow),fine=noise3(flow*3.0);
float localTime=t-vSeed*.14-vAlong*.08;
float erosion=smoothstep(.72,2.16,localTime);
float matter=broad*.72+fine*.12+.22;
float edge=matter-erosion;
float coverage=smoothstep(-.035,.065,edge);
coverage*=1.0-smoothstep(1.8,2.4,t);
if(coverage<.48)discard;
vec3 n=normalize(vNormal),view=normalize(-vView);
vec3 light=normalize(mat3(viewMatrix)*vec3(-.45,.8,.45));
float diffuse=max(0.0,dot(n,light));
float rim=pow(1.0-max(0.0,dot(n,view)),1.65);
float heatAge=t;
#if AIRBURST_JETS == 1
heatAge=t-vAlong*.157;
#endif
float burn=flameHeat(heatAge,broad);
float hot=burn*(.78+(broad-.5)*1.0+rim*.17);
float whiteHot=pow(smoothstep(.84,1.10,hot),2.2);
vec3 soot=mix(vec3(.002,.0025,.004),vec3(.022,.025,.033),pow(diffuse,1.1));
soot*=.80+broad*.30;
vec3 warmSurface=heatColor(uColor,.24+hot*.52)*(.8+burn*1.6)*(.30+.70*diffuse)*${G.toFixed(1)};
vec3 hotEmission=vec3(1.0,.46,.075)*(1.0+burn*${P.toFixed(1)})*${G.toFixed(1)};
vec3 thermalMix=vec3(whiteHot,whiteHot,pow(whiteHot,2.0));
vec3 fire=mix(vec3(1.0)-exp(-warmSurface),vec3(1.0)-exp(-hotEmission),thermalMix);
vec3 color=mix(soot,fire,smoothstep(.20,.72,burn));
float residual=(1.0-smoothstep(.40,1.08,heatAge*1.4))*(1.0-burn);
float seams=pow(smoothstep(.35,.72,broad),1.35);
float hotEdges=(rim*1.35+pow(max(0.0,broad-.48)*2.0,3.0)*.45)*seams;
vec3 edgeLight=heatColor(uColor,.60+hotEdges*.20)*hotEdges*residual*${(P*G).toFixed(1)};
color+=(vec3(1.0)-color)*(vec3(1.0)-exp(-edgeLight));
gl_FragColor=vec4(color,1.0);${x}
}
`;function F(U){}const fe=K(void 0,void 0,1);fe.name="airburst-core";const Z=K(void 0,void 0,1);Z.name="airburst-jets";const O=[],J=[],N=[],j=[],pe=[];for(const{lobe:U,data:I}of Ae){const ne=O.length/3;for(const[Ce,Xe]of[[-1,-1],[1,-1],[-1,1],[1,1]])O.push(Ce,Xe,0),J.push((Ce+1)/2,(Xe+1)/2),N.push(...U),j.push(...I);pe.push(ne,ne+1,ne+2,ne+2,ne+1,ne+3)}const ze=new e.BufferGeometry;for(const[U,I,ne]of[["position",O,3],["uv",J,2],["aLobe",N,4],["aData",j,4]])ze.setAttribute(U,new e.Float32BufferAttribute(I,ne));ze.setIndex(pe),ze.userData.coreIndexCount=Ae.filter(U=>U.data[1]<0).length*6,ze.userData.jetIndexCount=Ae.filter(U=>U.data[1]===0).length*6;const L=z(`
uniform vec3 uColor;varying vec2 vUv;varying float vHeat,vJet,vHot;
void main(){
float r=length((vUv-.5)*2.0);
if(r>=1.0)discard; 
float softHalo=exp(-r*r*5.0)*.6+exp(-r*r*2.0)*.4;
float alpha=softHalo*(1.0-smoothstep(.65,1.0,r));
alpha*=vHeat*(vJet>=0.0?.085:.065)*${(P*G).toFixed(1)};
if(alpha<.002)discard;
vec3 tint=uColor*vec3(.72,.12,.06);
tint=mix(tint,vec3(.85,.045,.008),vHot*exp(-r*r*8.0)*.12);
gl_FragColor=vec4(tint,alpha);${x}
}`,`
uniform float uTime,uQuantity;uniform vec4 uJetPaths[6],uJetBends[6];uniform vec3 uBurstOffset;
attribute vec4 aLobe,aData;varying vec2 vUv;varying float vHeat,vJet,vHot;
${qe}
${ce}
void main(){
vUv=uv;vJet=aData.y;vec3 center;float swell,age;lobeMotion(uTime,center,swell,age);
float heatAge=uTime-(aData.y>=0.0?aData.z*.157:0.0);
float pattern=billow(center*1.65+uBurstOffset+vec3(0,-uTime*.36,uTime*.12));
vHot=flameHeat(heatAge,pattern);
float cooling=1.0-smoothstep(.40,1.08,heatAge*1.4);
vHeat=(1.0-exp(-age*30.0))*(vHot+cooling*(1.0-vHot)*.30);
if(aData.y>=uQuantity||age<=0.0)vHeat=0.0;
if(vHeat*(vJet>=0.0?.085:.065)*${(P*G).toFixed(1)}<.00199){gl_Position=vec4(2,2,2,1);return;}
float bodyRadius=aLobe.w*swell*1.2;
float radius=bodyRadius+(aData.y>=0.0?1.05:1.8)*min(1.0,swell);
vec4 mv=modelViewMatrix*vec4(center*uSize,1.0);
float scale=length(modelMatrix[1].xyz)*uSize;
mv.xy+=position.xy*radius*scale;
gl_Position=projectionMatrix*mv;
}`,E,!0);L.blending=e.AdditiveBlending,L.forceSinglePass=!0,L.transparent=!1,L.depthTest=!0,L.depthWrite=!1;const ye=K(ze,L,0);ye.name="airburst-glow";const ue=()=>{const U=Math.round(w.uQuantity.value);Z.geometry.setDrawRange(0,Z.geometry.userData.jetIndexCount*U),ze.setDrawRange(0,ze.userData.coreIndexCount+ze.userData.jetIndexCount*U)};Z.onBeforeRender=ue,ye.onBeforeRender=ue;const Ue=z(`uniform float uTime;uniform vec3 uColor;varying vec2 vLocal;
void main(){
float t=uTime,r=length(vLocal);
float burst=smoothstep(0.0,.012,t)*(1.0-smoothstep(.028,.090,t));
float disk=exp(-pow(r/1.13,6.0));
float halo=exp(-r*r*.8)*.16;
float alpha=(disk+halo)*burst;
if(alpha<.002)discard;
vec3 color=mix(mix(uColor,vec3(1.0,.63,.18),.7),vec3(1.0,.88,.56),disk);
gl_FragColor=vec4(color*1.65*${G.toFixed(1)},clamp(alpha,0.0,1.0));${x}
}`,`varying vec2 vLocal;void main(){
vLocal=position.xy*vec2(6.4,4.4);
float scale=length(modelMatrix[1].xyz)*uSize;
vec4 mv=modelViewMatrix*vec4(0,0,0,1);mv.z+=1.35*scale;
mv.xy+=vLocal*scale;gl_Position=projectionMatrix*mv;
}`,{},!0);Ue.blending=e.AdditiveBlending,Ue.forceSinglePass=!0;const Ee=K(new e.PlaneGeometry(1,1),Ue,4);Ee.name="airburst-flash";const Je=z(`uniform float uTime;uniform vec3 uBurstOffset;varying vec2 vWave;
void main(){
float r=length(vWave);if(r<.70||r>1.02)discard;
float a=atan(vWave.y,vWave.x);
float contour=.88+sin(a*11.0+uBurstOffset.x)*.042+sin(a*19.0+uBurstOffset.y)*.021+sin(a*5.0+uBurstOffset.z)*.027;
float width=(.027+.008*sin(a*7.0+uBurstOffset.y))/1.5;
float band=1.0-smoothstep(width*.4,width,abs(r-contour));
float life=smoothstep(.035,.055,uTime)*(1.0-smoothstep(.045,.250,uTime));
float alpha=band*life*.50;
if(alpha<.003)discard;
gl_FragColor=vec4(vec3(.27,.29,.34),alpha);${x}
}`,`uniform float uTime;varying vec2 vWave;
void main(){
float t=max(0.0,uTime-.035),radius=1.5*min(5.8,.58+t*28.0);
vWave=position.xy*2.0;vec4 mv=modelViewMatrix*vec4(0,0,0,1);
mv.xy+=vWave*radius*uSize*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;
}`,E,!1);Je.forceSinglePass=!0;const Ze=K(new e.PlaneGeometry(1,1),Je,2);Ze.name="airburst-shockwave";const He=[],Fe=[],et=[],_e=[];for(let U=0;U<2;U++){const I=He.length/3;for(let ne=0;ne<=96;ne++)for(let Ce=0;Ce<2;Ce++)He.push(0,0,0),Fe.push(ne/96,Ce),et.push(U);for(let ne=0;ne<96;ne++){const Ce=I+ne*2;_e.push(Ce,Ce+2,Ce+1,Ce+1,Ce+2,Ce+3)}}const tt=new e.BufferGeometry;tt.setAttribute("position",new e.Float32BufferAttribute(He,3)),tt.setAttribute("uv",new e.Float32BufferAttribute(Fe,2)),tt.setAttribute("aArc",new e.Float32BufferAttribute(et,1)),tt.setIndex(_e);const nt=z(`
uniform float uTime;uniform vec3 uColor,uBurstOffset;varying vec2 vUv;varying float vArc;
${qe}
void main(){
float t=uTime-vArc*.035;
float folds=noise3(vec3(vUv.x*15.0,vUv.y*1.9,uTime*1.8)+uBurstOffset+vArc*5.0);
float tear=smoothstep(mix(.58,.34,vArc),mix(1.06,.85,vArc),t);
float matter=folds*.65+sin(vUv.x*3.141593)*.35;
float coverage=smoothstep(tear-.05,tear+.065,matter);
float edge=abs(vUv.y-.5)*2.0;
float alpha=(1.0-smoothstep(.62,1.0,edge))*pow(max(0.0,sin(vUv.x*3.141593)),.42)*coverage;
alpha*=smoothstep(.055,.15,t)*(1.0-smoothstep(.75,1.08,t));
if(alpha<.005)discard;
float crease=pow(.5+.5*sin(vUv.x*33.0-uTime*7.0+vArc*4.0),2.0);
vec3 tint=uColor*vec3(1.0,.16,.08);
tint=mix(tint,vec3(1.0,.20,.025),crease*.30*(1.0-smoothstep(.15,.48,uTime)));
gl_FragColor=vec4(tint*(1.25+folds*.65)*(1.0-vArc*.18)*${G.toFixed(1)},alpha);${x}
}`,`
uniform float uTime;uniform vec3 uBurstOffset;attribute float aArc;varying vec2 vUv;varying float vArc;
vec3 ribbon(float u,float t){
float phase=aArc*3.8+uBurstOffset.x*.11;
float angle=u*(3.35-aArc*.45)+aArc*2.6+t*.55;
float launch=1.0-exp(-max(0.0,t-.035)*24.0);
float r=(2.02+aArc*.16+.20*sin(u*13.0-t*3.4+phase)+.10*sin(u*29.0+t*5.0))*launch;
vec3 p=vec3(cos(angle)*r,sin(u*9.0-t*3.8+phase)*.30+sin(u*19.0+t*4.0)*.11,sin(angle)*r);
float tilt=.35+aArc*.86;float y=p.y*cos(tilt)-p.z*sin(tilt);p.z=p.y*sin(tilt)+p.z*cos(tilt);p.y=y;
p.y+=aArc*.16-(1.0-aArc)*(u-.5)*.85;return p;
}
void main(){
vUv=uv;vArc=aArc;float t=max(0.0,uTime-aArc*.035);
vec4 mv=modelViewMatrix*vec4(ribbon(uv.x,t)*uSize,1.0);
vec4 next=modelViewMatrix*vec4(ribbon(uv.x+.004,t)*uSize,1.0);
vec2 tangent=next.xy-mv.xy;tangent=length(tangent)>.0001?normalize(tangent):vec2(1,0);
float width=(.10+.34*pow(max(0.0,sin(uv.x*3.141593)),.7))*(.68+.32*sin(uv.x*23.0-t*6.0+aArc));
width*=1.0-smoothstep(.5,1.0,t)*.55;
float twist=uv.x*10.0-t*4.0+aArc*.9;width*=(.65+.35*sin(twist))*mix(1.0,.24,aArc);
mv.z+=(uv.y-.5)*width*sin(twist)*uSize*length(modelMatrix[1].xyz);
mv.xy+=vec2(-tangent.y,tangent.x)*(uv.y-.5)*width*uSize*length(modelMatrix[1].xyz);
gl_Position=projectionMatrix*mv;
}`,E,!1);nt.forceSinglePass=!0;const X=K(tt,nt,3);X.name="airburst-arcs";const at=[],rt=[],ie=[],he=[];for(let U=0;U<=28;U++)for(let I=0;I<2;I++)at.push(0,0,0),rt.push(U/28,I),ie.push(0);for(let U=0;U<28;U++){const I=U*2;he.push(I,I+2,I+1,I+1,I+2,I+3)}const Ye=at.length/3;for(const[U,I]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])at.push(U,I,0),rt.push(U+.5,I+.5),ie.push(1);he.push(Ye,Ye+1,Ye+2,Ye+2,Ye+1,Ye+3);const de=new e.BufferGeometry;de.setAttribute("position",new e.Float32BufferAttribute(at,3)),de.setAttribute("uv",new e.Float32BufferAttribute(rt,2)),de.setAttribute("aPart",new e.Float32BufferAttribute(ie,1)),de.setIndex(he);const Ke=z(`
uniform vec3 uColor;varying vec2 vUv;varying float vFade,vPart,vLong;
void main(){
float alpha;vec3 color;vec3 particleColor=uColor;
if(vPart>.5){
float r=length((vUv-.5)*2.0);
float core=exp(-r*r*28.0),halo=exp(-r*r*4.0)*(1.0-smoothstep(.65,1.0,r));
alpha=(core*.98+halo*.48)*vFade;
color=particleColor*(.5*${P.toFixed(1)});
}else{
if(vLong<.5)discard;
float edge=abs(vUv.y-.5)*2.0;
alpha=exp(-edge*edge*3.5)*smoothstep(0.0,.16,vUv.x)*(.35+.50*vUv.x)*vFade;
color=mix(vec3(.24,.20,.23),particleColor,pow(vUv.x,10.0));
}
if(alpha<.003)discard;
gl_FragColor=vec4(color,alpha);${x}
}`,`
attribute vec4 seed;attribute float aPart;uniform float uTime;uniform vec3 uBurstOffset;
varying vec2 vUv;varying float vFade,vPart,vLong;
vec3 emberPath(float age,float isLong){
float launchAngle=seed.x*6.283185+uBurstOffset.x*.17;
float launchY=seed.y*1.82-.91;
float horizontal=sqrt(max(0.0,1.0-launchY*launchY));
vec3 launchDirection=vec3(cos(launchAngle)*horizontal,launchY,sin(launchAngle)*horizontal);
float outwardDistance=(1.0-exp(-age*mix(3.8,2.5,isLong)))*mix(2.7+seed.z*2.0,5.15+seed.w*.15,isLong);
float gravityDrop=age*age*(1.1+seed.w*.2);
return launchDirection*(.12+outwardDistance)-vec3(0,gravityDrop,0);
}
void main(){
vUv=uv;vPart=aPart;vLong=step(.90,seed.z);
if(aPart<.5&&vLong<.5){vFade=0.0;gl_Position=vec4(2,2,2,1);return;}
float age=max(0.0,uTime-.015-seed.w*.11);
float life=mix(.55+seed.w*.5,1.38+seed.w*.28,vLong);
vFade=smoothstep(0.0,.025,age)*(1.0-smoothstep(life*.54,life,age));
vFade*=.88+.12*sin(age*(18.0+seed.y*15.0)+seed.x*11.0);
float sampleAge=age;
if(aPart<.5){sampleAge=max(0.0,age-(1.0-uv.x)*(.48+seed.w*.28));vFade*=smoothstep(0.0,.055,sampleAge)*vLong;}
vec4 mv=modelViewMatrix*vec4(emberPath(sampleAge,vLong)*uSize,1.0);
vec4 next=modelViewMatrix*vec4(emberPath(sampleAge+.008,vLong)*uSize,1.0);
float scale=uSize*length(modelMatrix[1].xyz);
vec4 clip=projectionMatrix*mv,nextClip=projectionMatrix*next;
vec2 projectedDelta=(nextClip.xy/max(nextClip.w,.0001)-clip.xy/max(clip.w,.0001))/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
float projectedSpeed=length(projectedDelta)*max(-mv.z,.0001)/max(.008*scale,.0001);
float directionWeight=smoothstep(.02,.20,projectedSpeed);
vec2 tangent=length(projectedDelta)>.000001?normalize(projectedDelta):vec2(1,0);
vec2 side=vec2(-tangent.y,tangent.x);
if(aPart>.5){
float diameter=1.5*mix(.105+seed.w*.075,.36+seed.w*.12,vLong);
float streak=1.0+(1.0-vLong)*(1.0-smoothstep(.025,.22,age))*1.7*directionWeight;
mv.xy+=(tangent*position.x*diameter*streak+side*position.y*diameter)*scale;
}else{
float width=1.5*(.045+seed.w*.035)*(.25+.75*uv.x);
mv.xy+=side*(uv.y-.5)*width*scale*directionWeight;
}
gl_Position=projectionMatrix*mv;
}`,E,!1);Ke.forceSinglePass=!0;const st=B(de,h,1,Ke,4);return st.name="airburst-embers",le.push(()=>{const U=Math.round(w.uTime.value*1e8)/1e8;ue(),fe.visible=U>0&&U<2.11,Z.visible=U>0&&U<2.11,ye.visible=U>0&&U<1.3,Ee.visible=U>0&&U<.09,Ze.visible=U>.035&&U<.25,X.visible=U>.055&&U<1.1,st.visible=U>.015&&U<1.8}),!0}const k=Object.freeze({plasmaLife:.14,ejectionLife:.5,glintLife:.5,flareLife:.075,pressureLife:1,compressionStart:3.47,compressionScale:.65/3,coreFlashLife:.06,duration:5.15,lowerRadius:2.3,upperRadius:6.21,baseY:.04,height:4.4,centerY:2.24,chains:12,maxLinks:48,chainStart:.45,chainEnd:.85,chainBend:1.05,chainSettle:.4,orbStart:1.15,burst:3.65,settle:.036,attack:.012,overshoot:1.1,restRadius:.2,blastRadius:4.2,blastExpand:.08,breakTravel:.12,orbWarp:.125,blastPieces:252,blastLife:1.3,warpLife:1.5,warpCycles:10,warpPower:.495,warpRadius:4.2,waveRadius:10.6,waveWidth:4.3,waveExpand:.8,waveLife:.8,waveHeight:.18,arcGroups:6,arcLife:.16,fragmentScale:.5,fragmentImpulse:6.4,fragmentSpread:.6,auraTrail:.56,inkTrail:.84,auraCount:16,inkCount:12,inkMinRadius:7.8,inkRadius:10.1,inkCoreRadius:.72,inkTurnsMin:1,inkTurnsMax:2,inkLead:.18,inkPullLead:.28,fieldArcs:36,fieldLife:1.3}),gt=[[1.35,.38],[1.85,.58],[2.3,.8],[2.7,1.02],[3.05,1.24],[3.35,1.45]],ft=Object.freeze(gt.flatMap(([e,f],h)=>Array.from({length:5},(w,le)=>Object.freeze([e+((gt[h+1]?.[0]??3.65)-e)*le/5,(gt[h-1]?.[1]??.2)+(f-(gt[h-1]?.[1]??.2))*(le+1)/5])))),zt=e=>Math.max(0,Math.min(1,e)),mt=(e,f,h)=>{const w=zt((h-e)/(f-e));return w*w*(3-2*w)};function Ot(e,f,h={}){}function Et(e,f={}){}function $t(e,f,h={}){}function Wt(e){}function Nt(e,f,h,w=[0,0,0]){}function Ht(e,f){}function Yt(e){}const qt=Object.freeze([[[-.5,-.8,-.5,.8],[-.5,.8,.5,.8],[-.5,.15,.35,.15],[.35,.15,.35,-.3]],[[-.5,.8,.5,.8],[.5,.8,-.4,0],[-.4,0,.45,-.15],[.45,-.15,-.4,-.8]],[[0,-.8,0,.75],[-.55,.45,0,.1],[.55,.65,0,.1],[-.55,.45,-.55,.8]],[[-.55,-.35,0,.8],[0,.8,.55,-.35],[.55,-.35,-.55,-.35],[0,-.35,0,-.8]],[[-.5,-.7,-.5,.1],[-.5,.1,.05,.7],[0,-.7,0,0],[0,0,.55,.6]],[[-.45,.8,.35,.35],[.35,.35,-.35,-.1],[-.35,-.1,.45,-.8]],[[-.55,-.8,.55,-.8],[.55,-.8,.55,.75],[.55,.75,-.5,.75],[-.5,.75,-.5,-.3],[-.5,-.3,.15,-.3],[.15,-.3,.15,.25]],[[0,.8,.5,.2],[.5,.2,0,-.4],[0,-.4,-.5,.2],[-.5,.2,0,.8],[0,-.4,.3,-.8]],[[-.5,.6,.05,0],[.05,0,-.5,-.6],[-.5,-.6,-.5,.6],[.05,0,.55,.6],[.55,.6,.55,-.6],[.55,-.6,.05,0]],[[-.45,-.8,-.45,.8],[.45,-.8,.45,.8],[-.45,.5,.45,.5],[-.45,0,.45,0],[-.45,-.5,.45,-.5]],[[-.55,-.6,-.35,.8],[-.2,-.7,0,.7],[.15,-.8,.35,.6],[.5,-.8,.6,.5]],[[-.55,.7,.55,.7],[.55,.7,0,.1],[0,.1,-.55,.7],[0,.1,0,-.8],[-.4,-.35,0,-.6]],[[-.5,.8,-.5,-.65],[-.5,-.65,.35,-.65],[.35,-.65,.35,.1],[.35,.1,-.05,.1],[-.05,.1,-.05,.55]],[[-.5,-.8,-.5,.8],[-.5,.8,.4,.5],[.4,.5,-.5,.1],[-.5,.1,.55,-.8]],[[-.55,.8,-.1,.45],[-.1,.45,-.5,.05],[-.5,.05,-.1,-.45],[.05,.45,.5,.05],[.5,.05,.1,-.45],[.1,-.45,.55,-.8]],[[0,.8,-.5,.35],[-.5,.35,0,-.1],[0,-.1,.5,.35],[.5,.35,0,.8],[0,-.1,0,-.8],[-.4,-.5,.4,-.5]],[[-.5,-.8,.5,.8],[-.5,.8,.5,-.8],[-.5,.8,-.5,.35],[.5,-.8,.5,-.35]],[[-.5,.65,.5,.65],[.5,.65,.1,.1],[.1,.1,.5,-.65],[.5,-.65,-.5,-.65],[-.5,-.65,-.1,-.1],[-.1,-.1,-.5,.65]],[[0,.8,0,-.8],[-.55,.45,0,.1],[.55,.45,0,.1],[-.55,-.2,0,-.55],[.55,-.2,0,-.55]],[[-.5,.8,.1,.8],[.1,.8,.5,.35],[.5,.35,-.4,.35],[-.4,.35,-.4,-.35],[-.4,-.35,.4,-.35],[.4,-.35,.4,-.8]],[[-.5,.75,-.1,.75],[-.1,.75,.4,.15],[.4,.15,0,-.65],[0,-.65,-.5,-.65],[-.5,-.65,-.5,.1],[-.5,.1,.4,.15]],[[-.5,.8,.45,.35],[.45,.35,-.5,-.1],[-.5,-.1,.45,-.55],[-.5,-.55,.1,-.8]],[[-.5,-.8,-.5,.4],[-.5,.4,0,.8],[0,.8,.5,.4],[.5,.4,.5,-.8],[0,-.5,0,.35],[-.5,-.1,.5,-.1]],[[-.55,.7,.55,.7],[-.55,.2,.55,.2],[-.55,-.3,.55,-.3],[-.55,-.8,.55,-.8],[.35,-.8,-.1,-.3]]].map(e=>Object.freeze(e.map(f=>Object.freeze(f)))));function jt({THREE:e,spec:f,cap:h,uniforms:w,materials:le,animated:K,mesh:B,instanced:z,shader:x,output:M}){if(f.id!=="darkchain-detonation")return!1;const P=(f.seed,void 0),G={},R=[],q={uJetTravel:{value:0},uJetFade:{value:1},uWarpKick:{value:0},uWarpFade:{value:0},uChainTension:{value:1},uFlow:{value:0},uOrbRadius:{value:0},uBeat:{value:0},uOrbAlive:{value:0},uBlastRadius:{value:ft.at(-1)[1]},uWaveRadius:{value:ft.at(-1)[1]}},qe=Object.entries(k).map(([r,v])=>`const float DC_${r}=${Number(v).toFixed(6)};`).join(`
`),Te=ft.at(-1)[1],Me=`const float DC_coreReleaseRadius=${(k.burst,void 0).radius.toFixed(6)};const float DC_releaseRadius=${Te.toFixed(6)};uniform float uJetTravel,uJetFade,uWarpKick,uWarpFade,uTime,uChainTension,uFlow,uOrbRadius,uBeat,uOrbAlive,uBlastRadius,uWaveRadius;const float TAU=6.28318530718;${qe}
float hash21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise21(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+1.0),f.x),f.y);}
float mist(vec2 p){return noise21(p)*.57+noise21(p*2.07+3.1)*.29+noise21(p*4.13-1.7)*.14;}
float charge(){return smoothstep(DC_orbStart,DC_burst,uTime);}
float hash31(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);}
`,te=(r,v,b=!0,W={})=>{const se=x(Me+`uniform vec3 uColor;
`+r,Me+v,{...q,...W},b);return se.userData.ownLifecycle=!0,se.forceSinglePass=!0,se},E=(r,v,b,W,se,me)=>{const Ge=B(r,v,W);return Ge.name=b,R.push({object:Ge,start:se,end:me}),Ge};function Be(r,v,b){}const H=`varying vec2 vDisk;uniform float uTier;
void main(){vDisk=position.xy;float t=clamp(uTime/DC_chainStart,0.0,1.0),pop=1.0-pow(1.0-t,3.0)+sin(t*3.14159265)*.18;vec3 p=vec3(position.x*mix(DC_lowerRadius,DC_upperRadius,uTier)*pop,DC_baseY+uTier*DC_height,position.y*mix(DC_lowerRadius,DC_upperRadius,uTier)*pop);gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);}`,Ae=new Float32Array(768);for(let r=0;r<24;r++)for(let v=0;v<8;v++)Ae.set(qt[r][v]??[4,4,4,4],(r*8+v)*4);const be=`varying vec2 vDisk;uniform float uTier;uniform vec4 uGlyphs[192];
vec2 line(float d,float w){float aa=max(fwidth(d),.001),distance=abs(d);return vec2(1.0-smoothstep(w,w+aa,distance),exp(-pow(distance/(w*3.4+aa*1.5),1.5)));}
vec2 segment(vec2 p,vec2 a,vec2 b,float width){vec2 v=b-a;return line(length(p-a-v*clamp(dot(p-a,v)/max(dot(v,v),.000001),0.0,1.0)),width);}
vec2 magicLetter(vec2 p,float glyph){vec2 ink=vec2(0);for(int i=0;i<8;i++){vec4 stroke=uGlyphs[int(glyph)*8+i];ink=max(ink,segment(p,stroke.xy,stroke.zw,.065));}return ink;}
void main(){float r=length(vDisk),a=atan(vDisk.y,vDisk.x),turn=uTime*.44*(uTier*2.0-1.0);
vec2 edge=line(r-.965,.0035)+line(r-.935,.0025)*.8;
vec2 frame=line(r-.84,.0025),hub=line(r-.23,.0025)+line(r-.205,.0018)*.7,glyphs=vec2(0),ornament=line(r-.30,.0015)+line(r-.545,.0015)+line(r-.615,.0015);
for(int i=0;i<3;i++){
float angle=1.57079633+float(i)*TAU/3.0,next=angle+TAU/3.0;
vec2 axis=vec2(cos(angle),sin(angle)),other=vec2(cos(next),sin(next)),vertex=axis*.84,node=axis*.42;
frame=max(frame,segment(vDisk,vertex,other*.84,.0025));
frame=max(frame,segment(vDisk,axis*.23,vertex,.002));
float corner=length(vDisk-vertex);frame=max(frame,(line(corner-.34,.002)+line(corner-.395,.002))*(1.0-smoothstep(.838,.845,r)));
float small=length(vDisk-node);hub=max(hub,line(small-.115,.003));ornament=max(ornament,line(small-.095,.0015));
float ticksAround=atan(vDisk.y-vertex.y,vDisk.x-vertex.x);ornament=max(ornament,line(sin(ticksAround*24.0),.07)*smoothstep(.348,.353,corner)*(1.0-smoothstep(.381,.387,corner))*(1.0-smoothstep(.838,.845,r)));
vec2 q=vDisk-node;float rotation=angle+turn;q=mat2(cos(rotation),-sin(rotation),sin(rotation),cos(rotation))*q;
vec2 symbol=line(length(q-vec2(.012,0))-.035,.004)*(1.0-smoothstep(.05,.055,q.x));
symbol=max(symbol,segment(q,vec2(-.018,-.025),vec2(-.05,-.065),.004));symbol=max(symbol,segment(q,vec2(-.01,.03),vec2(-.045,.065),.004));symbol=max(symbol,segment(q,vec2(.04,0),vec2(.073,0),.004));glyphs=max(glyphs,symbol);
hub=max(hub,segment(vDisk,-axis*.195,axis*.195,.0018));
}
float letterPosition=fract((a+turn*.35)/TAU+.5)*60.0,letterIndex=floor(letterPosition);
float glyph=mod(letterIndex*7.0+floor(letterIndex/24.0)*5.0+uTier*11.0,24.0);
vec2 runes=vec2(0);if(abs(r-.885)<.045)runes=magicLetter(vec2((fract(letterPosition)-.5)*2.0,(r-.885)/.035),glyph);
vec2 ticks=line(sin(a*48.0),.08)*smoothstep(.242,.245,r)*(1.0-smoothstep(.258,.261,r));
for(int i=0;i<6;i++){
float angle=(float(i)+.5)*TAU/6.0;vec2 axis=vec2(cos(angle),sin(angle)),side=vec2(-axis.y,axis.x),local=vec2(dot(vDisk,axis)-.63,dot(vDisk,side));
ornament=max(ornament,line(abs(local.x)+abs(local.y)-.032,.0018));
ornament=max(ornament,segment(vDisk,axis*.667,axis*.79,.0014));
ornament=max(ornament,line(length(vDisk-axis*.79)-.012,.0017));
}
float innerPosition=((a-turn*.35)/TAU+.5)*48.0,innerIndex=floor(innerPosition);vec2 script=vec2(0);
if(abs(r-.579)<.027)script=magicLetter(vec2((fract(innerPosition)-.5)*2.0,(r-.579)/.019),mod(innerIndex*11.0+floor(innerIndex/24.0)*7.0+uTier*5.0+240.0,24.0));
ornament=max(ornament,script*.8);
vec2 ink=edge*.8+frame*.60+hub*.65+glyphs*.80+runes*.42+(ticks*.35+ornament*.45)*min(uDetail,1.25);
float life=smoothstep(0.0,.18,uTime)*(1.0-smoothstep(DC_burst+.08,DC_burst+.60,uTime))*smoothstep(-.04,.12,uTime/.35-fract(a/TAU+.5)*.35);
float dim=1.0-smoothstep(DC_orbStart,DC_orbStart+.35,uTime)*.35;
float core=smoothstep(.08,.30,ink.x),halo=clamp(ink.y*.8-ink.x*.45,0.0,1.0)*dim;
float alpha=max(core,halo*.85)*life;if(r>1.0||alpha<.002)discard;
float hue=smoothstep(-.75,.75,dot(vDisk,vec2(.8,.6)));
vec3 black=vec3(.00012,.00008,.0002),corona=mix(vec3(1.0,.002,.035),uColor,hue)*(.90+uBeat*.14);
gl_FragColor=vec4(mix(corona,black,core),alpha);${M}}`;for(let r=0;r<2;r++)E(new e.PlaneGeometry(2,2),te(be,H,!1,{uTier:{value:r},uGlyphs:{value:Ae}}),"darkchain-sigil-"+r,1,0,k.burst+.6);const ce=k.chains*k.maxLinks,oe={aLink:[new Float32Array(ce*4),4],aBreak:[new Float32Array(ce*4),4],aStart:[new Float32Array(ce*4),4],aEnd:[new Float32Array(ce*3),3],aShock:[new Float32Array(ce*3),3]};let xe=0;for(const r of P)for(let v=0;v<r.fragments.length;v++){const b=r.fragments[v];for(let W=b.first;W<b.first+b.count;W++,xe++)oe.aLink[0].set([r.parameters[W],W,r.pitch/.18,r.angle],xe*4),oe.aBreak[0].set([b.center,v,r.phase,b.scale],xe*4),oe.aStart[0].set([...r.start,r.phase],xe*4),oe.aEnd[0].set(r.end,xe*3),oe.aShock[0].set([r.impactU,r.impactTime,Math.max(r.impactU,1-r.impactU)],xe*3)}const F=(new e.PlaneGeometry(1,1),void 0);F.userData.darkchainLayout=P;const fe=`attribute vec4 aLink,aStart,aBreak;attribute vec3 aEnd,aShock;uniform float uHalo;varying float vAlive,vAlong,vFlight;varying vec2 vLink;
vec3 path(float u){float tension=uChainTension;if(abs(tension)<.00001)return mix(aStart.xyz,aEnd,u);vec3 radial=vec3(cos(aLink.w),0,sin(aLink.w)),side=vec3(-sin(aLink.w),0,cos(aLink.w));return mix(aStart.xyz,aEnd,u)+(radial*sin(u*3.14159265)*DC_chainBend+side*sin(u*TAU)*.16)*tension;}
vec3 spinFragment(vec3 v,vec3 axis,float angle){return v*cos(angle)+cross(axis,v)*sin(angle)+axis*dot(axis,v)*(1.0-cos(angle));}
void main(){float u=aLink.x;vAlong=u;vLink=position.xy*vec2(.29,.41);
float reach=mix(-.025,1.025,smoothstep(DC_chainStart,DC_chainEnd,uTime)),grow=smoothstep(u-.02,u+.02,reach)*step(DC_chainStart,uTime);
vec3 center=path(u),delta=path(min(1.0,u+.002))-path(max(0.0,u-.002)),up=normalize(delta);
float stretch=length(delta)/((min(1.0,u+.002)-max(0.0,u-.002))*length(aEnd-aStart.xyz));
vec3 chunk=path(aBreak.x),radial=chunk-vec3(0,DC_centerY,0);float hitTime=aShock.y+abs(aBreak.x-aShock.x)/aShock.z*DC_breakTravel;vFlight=uTime-hitTime;
float flight=max(0.0,vFlight),seed=fract(sin(aBreak.y*17.1+aBreak.z*31.7)*437.31),spin=flight*(4.0+seed*5.0),fragmentScale=mix(1.0,aBreak.w*DC_fragmentScale,smoothstep(0.0,.08,flight));
vec3 axis=normalize(vec3(cos(seed*TAU),.35,sin(seed*TAU)));
vec3 p=chunk+spinFragment((center-chunk)*fragmentScale,axis,spin)+normalize(radial)*((DC_fragmentImpulse+seed*DC_fragmentSpread)/sqrt(aBreak.w))*(1.0-exp(-flight*2.2))/2.2+vec3(0,-1.4*flight*flight,0);
vec4 mv=modelViewMatrix*vec4(p*uSize,1.0);vec3 direction=(modelViewMatrix*vec4(spinFragment(up,axis,spin),0)).xyz;
float perspective=1.0-step(.5,projectionMatrix[3][3]);vec2 projected=direction.xy-mv.xy*(direction.z/mv.z)*perspective;
vec2 heading=normalize(projected+vec2(.000001,0)),across=vec2(heading.y,-heading.x);
float foreshorten=clamp(length(projected)/max(length(direction),.000001),.22,1.0),narrow=mix(1.0,.58,mod(aLink.y,2.0));
float scale=uSize*length(modelViewMatrix[0].xyz)*aLink.z*fragmentScale*grow;
mv.xy+=(across*vLink.x*narrow+heading*vLink.y*stretch*foreshorten)*scale;
vAlive=grow*(1.0-smoothstep(4.35,4.98,uTime));gl_Position=projectionMatrix*mv;
}`,Z=`uniform float uHalo;varying float vAlive,vAlong,vFlight;varying vec2 vLink;
void main(){if(vAlive<.005)discard;vec2 radii=vec2(.078,.1209),q=vLink/radii;float r=length(q);
float d=(r-1.0)*r/max(length(vLink/(radii*radii)),.00001),aa=max(fwidth(d),.0005);
float body=1.0-smoothstep(.017,.019+aa,abs(d));
float running=1.0-step(DC_burst,uTime),head=fract(uFlow*.8),band=exp(-pow((vAlong-head)*22.0,2.0));
float hit=step(0.0,vFlight)*(1.0-smoothstep(.008,.046,vFlight)),hot=band*(.02+uBeat*.02)*running+hit*.12;
if(uHalo<.5){if(r<.001||hash21(gl_FragCoord.xy)>body*vAlive)discard;
float light=.2+.8*max(0.0,dot(normalize(q),normalize(vec2(-.3,.8))));
vec3 color=vec3(.00035)+vec3(.0008)*light+vec3(.0015)*hit;
gl_FragColor=vec4(color,1.0);
}else{float cardFade=(1.0-smoothstep(.125,.145,abs(vLink.x)))*(1.0-smoothstep(.180,.205,abs(vLink.y)));
float halo=exp(-pow(abs(d)/.040,2.0))*(1.0-body)*cardFade,alpha=halo*(.72+hot*.35)*vAlive*(.75+.25*min(uDetail,1.5));
if(r<.001||alpha<.003)discard;gl_FragColor=vec4(uColor,alpha);
}
${M}
}`;for(let r=0;r<2;r++){const v=te(Z,fe,r===1,{uHalo:{value:r}});v.side=e.FrontSide,r||(v.transparent=!1,v.depthWrite=!0),E(F,v,r?"darkchain-chain-glow":"darkchain-chain-body",r?3:0,k.chainStart,5)}const O=new Float32Array(P.length*2*4),J=new Float32Array(P.length*2);P.forEach((r,v)=>{O.set([...r.start,0],v*8),O.set([...r.end,1],v*8+4),J[v*2]=(r.fragments[0].center,void 0),J[v*2+1]=(r.fragments.at(-1).center,void 0)}),E((new e.PlaneGeometry(1,1),P.length*2,void 0),te(`varying vec2 vUv;varying float vArrival,vRelease;void main(){vec2 p=(vUv-.5)*2.0;float r=length(p),a=atan(p.y,p.x),ring=exp(-pow((r-.62)*18.0,2.0)),rays=pow(.5+.5*cos(a*6.0),12.0)*exp(-pow((r-.76)*10.0,2.0));float alpha=(ring*.7+rays*.4+exp(-r*r*9.0)*.25)*smoothstep(vArrival,vArrival+.12,uTime)*(1.0-smoothstep(vRelease,vRelease+.08,uTime))*(.55+step(vRelease,uTime)*.45);if(alpha<.003)discard;gl_FragColor=vec4(mix(uColor,vec3(.8,.62,1),ring*.25),alpha);${M}}`,"attribute vec4 aAnchor;attribute float aRelease;varying vec2 vUv;varying float vArrival,vRelease;void main(){vUv=uv;vRelease=aRelease;vArrival=mix(DC_chainStart,DC_chainEnd-.02,aAnchor.w);vec3 p=aAnchor.xyz+vec3(position.x*.4,.007,position.y*.4);gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);}"),"darkchain-root-seals",3,k.chainStart,k.burst+k.blastExpand+k.breakTravel+.08);const N=new e.SphereGeometry(1,96,40),j=te(`varying vec3 vLocal,vNormal,vView;
void main(){if(uOrbAlive<.003)discard;vec3 p=normalize(vLocal);float energyTime=max(0.0,uTime-DC_orbStart),turn=-energyTime*.90;
p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;
float tilt=sin(energyTime*1.4)*.28;p.yz=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*p.yz;
vec3 churn=vec3(sin(p.y*3.1+energyTime*2.1),sin(p.z*2.7-energyTime*1.7),cos(p.x*3.4+energyTime*1.9))*.24;
float field=noise3(p*2.35+churn+vec3(.4+energyTime*.16,energyTime*.32,1.7-energyTime*.21)),fine=noise3(p*4.3-churn*.7+vec3(6.2,1.3+energyTime*.23,-energyTime*.28));
field+=(fine-.5)*.07;float aa=max(fwidth(field),.0015),boundary=abs(field-.515);
float membrane=smoothstep(.36,.405,field)*(1.0-smoothstep(.505,.52,field));
float edge=1.0-smoothstep(.003,.009+aa,boundary);
float diffusion=exp(-boundary*38.0),pulse=.72+uBeat*.38;
float hue=smoothstep(-.7,.7,p.x*.7+p.y*.4+sin(uFlow*.3)*.25);
vec3 violet=uColor,crimson=vec3(1.0,.002,.035),energy=mix(crimson,violet,hue);
vec3 color=vec3(.0008,.0003,.002)+uColor*.006;
color+=energy*(membrane*.19+diffusion*.34)*pulse;
color+=energy*1.35*edge*(1.05+uBeat*.55);
float folded=dot(p,vec3(.7,.45,.4))+.21*abs(p.y*3.0-.4)-.19*abs(p.z*4.0+.7)-.12;
float fissure=(1.0-smoothstep(.002,.006+fwidth(folded),abs(folded)))*smoothstep(.56,.68,fine);
color+=mix(energy,vec3(1,.30,.38),.15)*fissure*(.10+uBeat*.4)*min(uDetail,1.25);
vec3 surface=normalize(vLocal);float facing=abs(dot(normalize(vNormal),normalize(vView)));
float outlineWave=sin(dot(surface,vec3(5.0,7.0,-4.0))-energyTime*6.0)+.35*sin(dot(surface,vec3(-8.0,3.0,6.0))+energyTime*9.0);
float width=clamp(.52+outlineWave*.475,.20,.78),band=1.0-smoothstep(width-.09,width+.035,facing);
color=mix(color,vec3(.00010,.00006,.00016),band);
if(hash21(gl_FragCoord.xy)>uOrbAlive)discard;gl_FragColor=vec4(color,1);${M}}`,"varying vec3 vLocal,vNormal,vView;void main(){vLocal=position;float warp=1.0+DC_orbWarp*sin(position.y*7.0+uFlow*2.0)*sin(position.x*5.0-position.z*4.0);vec3 p=position*uOrbRadius*warp+vec3(0,DC_centerY,0);vec4 mv=modelViewMatrix*vec4(p*uSize,1);vNormal=normalize(normalMatrix*normal);vView=-mv.xyz;gl_Position=projectionMatrix*mv;}",!1);j.side=e.FrontSide,j.transparent=!1,j.depthWrite=!0,E(N,j,"darkchain-orb-body",0,k.orbStart,k.burst);const pe=te(`varying vec2 vHalo;void main(){float r=length(vHalo)*1.45;
if(uTime>=DC_burst){float age=uTime-DC_burst,fade=1.0-smoothstep(.008,DC_coreFlashLife,age),light=exp(-r*r*5.5)*(1.0-smoothstep(.65,1.2,r));if(light*fade<.003)discard;vec3 corona=mix(vec3(.8,.001,.06),uColor,smoothstep(.12,.85,r));vec3 hot=mix(corona,vec3(1.0,.42,.68),1.0-smoothstep(.08,.36,r));gl_FragColor=vec4(hot*8.0,light*fade*.95);${M} return;}if(uOrbAlive<.003||r>1.45)discard;float glow=exp(-pow((r-.98)/.20,2.0))*(1.0-smoothstep(1.18,1.45,r));float alpha=glow*(.52+uBeat*.18)*uOrbAlive*(.8+.2*min(uDetail,1.5));if(alpha<.003)discard;gl_FragColor=vec4(uColor,alpha);${M}}`,"varying vec2 vHalo;void main(){vHalo=uv*2.0-1.0;vec4 center=modelViewMatrix*vec4(vec3(0,DC_centerY,0)*uSize,1);center.xy+=position.xy*(uTime>=DC_burst?DC_releaseRadius:uOrbRadius)*2.9*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*center;}",!0);pe.side=e.FrontSide,E(new e.PlaneGeometry(1,1),pe,"darkchain-orb-halo",2,k.orbStart,k.burst+k.coreFlashLife);const ze=new Float32Array(24),L=new Float32Array(24),ye={};for(let r=0;r<6;r++)for(let v=0;v<2;v++)ze.set([r,v],(r*2+v)*2);E((new e.PlaneGeometry(1,1,12,1),void 0),te(`varying vec2 vUv;varying float vAlpha,vFlash,vFork;
void main(){float q=abs(vUv.y*2.0-1.0),tip=smoothstep(0.0,.06,vUv.x)*(1.0-smoothstep(.83,1.0,vUv.x));
float alpha=(1.0-smoothstep(.42,1.0,q))*tip*vAlpha*mix(1.0,.7,vFork);if(alpha<.003)discard;
vec3 color=mix(uColor,vec3(.94,.83,1),(.46+vFlash*.4)*(1.0-smoothstep(.12,.65,q)));
gl_FragColor=vec4(color*(1.0+vFlash*.35),alpha);${M}}`,`attribute vec2 aArc;uniform vec4 uArcs[6];uniform float uArcSeed;varying vec2 vUv;varying float vAlpha,vFlash,vFork;
vec3 arcPoint(float u,float event,float fork){
float seed=uArcSeed+aArc.x*19.0+event*13.0,longitude=aArc.x*TAU/6.0+hash21(vec2(seed,1))*.75,latitude=(hash21(vec2(seed,2))-.5)*1.65;
vec3 axis=vec3(cos(longitude)*cos(latitude),sin(latitude),sin(longitude)*cos(latitude)),side=normalize(cross(axis,vec3(0,1,0))),up=cross(side,axis);
float tilt=hash21(vec2(seed,3))*TAU;vec3 along=side*cos(tilt)+up*sin(tilt),across=cross(along,axis);
float v=mix(u,.5+u*.36,fork),k=v*12.0,index=floor(k),jitter=mix(hash21(vec2(seed,index)),hash21(vec2(seed,index+1.0)),fract(k))-.5;
return normalize(axis+along*((v-.5)*1.40)+across*(jitter*.32*sin(v*3.14159265)+fork*u*.46));
}
void main(){vUv=uv;vec4 state=uArcs[int(aArc.x)];vAlpha=state.x;vFlash=state.z;vFork=aArc.y;
if(vAlpha<.001){gl_Position=vec4(0,0,2,1);return;}
float b=max(0.0,uTime-DC_burst),radius=uOrbRadius*(1.035+smoothstep(0.0,.16,b)*.58);
vec3 center=vec3(0,DC_centerY,0);
vec4 mv=modelViewMatrix*vec4((arcPoint(uv.x,state.y,aArc.y)*radius+center)*uSize,1),a=modelViewMatrix*vec4((arcPoint(min(1.0,uv.x+.005),state.y,aArc.y)*radius+center)*uSize,1),z=modelViewMatrix*vec4((arcPoint(max(0.0,uv.x-.005),state.y,aArc.y)*radius+center)*uSize,1);
vec2 tangent=normalize(a.xy-z.xy+vec2(.00001,0));float width=mix(.052,.024,aArc.y)*(.8+state.z*.7);
mv.xy+=vec2(-tangent.y,tangent.x)*position.y*width*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mv;
}`,!0,{uArcs:{value:L},uArcSeed:{value:(f.seed>>>0)%4093}}),"darkchain-orb-arcs",4,k.orbStart,k.burst+k.arcLife);const ue=new Float32Array(k.fieldArcs*4),Ue=new Float32Array(k.fieldArcs*4),Ee={};for(let r=0;r<k.fieldArcs;r++)for(let v=0;v<2;v++)ue.set([r,v],(r*2+v)*2);E((new e.PlaneGeometry(1,1,20,1),k.fieldArcs*2,void 0),te(`varying vec2 vUv;varying float vAlpha,vFieldRed;
void main(){float q=abs(vUv.y*2.0-1.0),tip=mix(.7,1.0,smoothstep(0.0,.08,vUv.x)*(1.0-smoothstep(.92,1.0,vUv.x)));
float core=1.0-smoothstep(.28,.36,q),edge=exp(-pow((q-.43)*15.0,2.0)),corona=exp(-q*q*3.5);
float alpha=max(core,max(edge,corona*.55))*vAlpha*tip;if(alpha<.005)discard;
vec3 coronaColor=mix(mix(uColor,vec3(.67,.12,1),.25),vec3(.35,.0007,.01225),vFieldRed);
vec3 color=mix(coronaColor*(.45+edge*.95),vec3(.0002,.0001,.0004),core);
gl_FragColor=vec4(color,alpha);${M}}`,`attribute vec2 aField;uniform vec4 uField[36];uniform float uFieldSeed;varying vec2 vUv;varying float vAlpha,vFieldRed;
vec3 fieldPoint(float u,float event,float fork){
vec3 point=vec3(0.0);
float seed=uFieldSeed+aField.x*31.7+event*17.3,angle=(aField.x+.5)*TAU/DC_fieldArcs+(hash21(vec2(seed,1))-.5)*.36;
if(uTime>=DC_burst){
float latitude=1.0-2.0*(aField.x+.5)/DC_fieldArcs,longitude=aField.x*2.39996323;
vec3 direction=vec3(cos(longitude)*sqrt(1.0-latitude*latitude),latitude,sin(longitude)*sqrt(1.0-latitude*latitude));
vec3 side=normalize(cross(direction,vec3(0,1,0))),up=cross(side,direction);
float v=mix(u,.38+u*.52,fork),k=v*6.0,j=floor(k),age=max(0.0,uTime-DC_burst);
float jitter=mix(hash21(vec2(seed,j)),hash21(vec2(seed,j+1.0)),fract(k))-.5;
float distance=3.1+hash21(vec2(aField.x,uFieldSeed)) *2.05,reach=mix(1.6,distance,1.0-pow(1.0-clamp(age/.10,0.0,1.0),3.0));
float tilt=hash21(vec2(seed,8))*TAU;vec3 along=normalize(side*cos(tilt)+up*sin(tilt)+direction*.25),across=cross(direction,along);
float span=.48+hash21(vec2(seed,9))*.62;
point=vec3(0,DC_centerY,0)+direction*reach+along*((v-.5)*span)+across*(jitter*.24+fork*u*.22);
}else{
float v=mix(u,.35+u*.38,fork),k=v*20.0,j=floor(k);
float jag=mix(hash21(vec2(seed,j)),hash21(vec2(seed,j+1.0)),fract(k))-.5;
float bend=sin(v*3.14159265),r=DC_lowerRadius*mix(sqrt(.015+hash21(vec2(seed,2))*.88),sqrt(.015+hash21(vec2(seed,3))*.88),v);
angle+=v*(hash21(vec2(seed,4))-.5)*1.1+jag*.38*bend+fork*u*.38;
point=vec3(cos(angle)*r,DC_baseY+v*DC_height,sin(angle)*r);
}return point;
}
void main(){vUv=uv;vec4 state=uField[int(aField.x)];vAlpha=state.x;vFieldRed=step(DC_burst,uTime)*step(.5,hash21(vec2(aField.x,uFieldSeed+47.0)));
if(vAlpha<.001){gl_Position=vec4(0,0,2,1);return;}
vec4 mv=modelViewMatrix*vec4(fieldPoint(uv.x,state.y,aField.y)*uSize,1);
vec4 ahead=modelViewMatrix*vec4(fieldPoint(min(1.0,uv.x+.002),state.y,aField.y)*uSize,1),behind=modelViewMatrix*vec4(fieldPoint(max(0.0,uv.x-.002),state.y,aField.y)*uSize,1);
vec3 velocity=ahead.xyz-behind.xyz;float perspective=1.0-step(.5,projectionMatrix[3][3]);vec2 tangent=normalize(velocity.xy-mv.xy*(velocity.z/mv.z)*perspective+vec2(.00001,0));
float width=mix(.11,.055,aField.y)*(.85+hash21(vec2(aField.x,state.y))*.35)*(1.0+step(DC_burst,uTime)*.25);
mv.xy+=vec2(-tangent.y,tangent.x)*position.y*width*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mv;
}`,!1,{uField:{value:Ue},uFieldSeed:{value:(f.seed>>>0)%4093}}),"darkchain-field-lightning",4,.65,k.burst+k.fieldLife);const Je=`vec3 inkBrush(vec2 uv,float seed,float travel){
float u=uv.x,q=uv.y*2.0-1.0;
float grain=noise21(vec2(u*17.0-travel,seed*27.0));
float profile=pow(max(0.0,sin(u*3.14159265)),.82)*(.84-u*.18);
float edge=profile*(.91+grain*.07),aa=max(fwidth(q)*1.2,.012);
float body=1.0-smoothstep(edge-aa,edge+aa,abs(q));
float hairs=noise21(vec2(u*2.0-travel*.15,q*31.0+seed*39.0));
float dry=smoothstep(.42,.72,hairs)*smoothstep(.04,.28,u)*smoothstep(.02,.20,abs(q));
body*=1.0-dry*.08*min(uDetail,1.0);
float rim=(1.0-smoothstep(.012,.065,abs(q-edge*.88)))*smoothstep(.36,.68,grain);
return vec3(body,dry,rim);
}`,Ze=`
float inkProgress(float time,float start){float q=(min(time,DC_burst)-start)/(DC_burst-start);return DC_inkPullLead*q+(1.0-DC_inkPullLead)*pow(max(0.0,q),2.0);}
float inkTime(float progress,float start){float a=1.0-DC_inkPullLead,q=progress<0.0?progress/DC_inkPullLead:(-DC_inkPullLead+sqrt(DC_inkPullLead*DC_inkPullLead+4.0*a*progress))/(2.0*a);return start+q*(DC_burst-start);}
vec3 inkPoint(float sampleTime,vec4 seed,float start){
float q=clamp((sampleTime-start)/(DC_burst-start),0.0,1.0),pull=clamp(inkProgress(sampleTime,start),0.0,1.0);
float budget=mix(DC_inkTurnsMin,DC_inkTurnsMax,seed.z),turns=DC_inkLead*q+(budget-DC_inkLead)*q*q,angle=seed.x*TAU+TAU*turns;
float r=mix(mix(DC_inkMinRadius,DC_inkRadius,seed.w),DC_inkCoreRadius,pull);
float baseLatitude=(seed.y*2.0-1.0)*.96,tilt=.2+seed.w*.25;
float latitude=baseLatitude*cos(tilt)+sqrt(1.0-baseLatitude*baseLatitude)*sin(tilt)*sin(angle+seed.z*TAU);
float side=sqrt(max(0.0,1.0-latitude*latitude));
vec3 direction=vec3(cos(angle)*side,latitude,sin(angle)*side);
vec3 center=vec3(0,DC_centerY,0),p=center+direction*r;
return p+normalize(p-center)*(1.0-exp(-max(0.0,sampleTime-DC_burst)*18.0))*.85;
}
vec4 inkTrail(vec4 seed,float start,float span,float width,out float valid,out vec2 coreOffset){
float turnBudget=mix(DC_inkTurnsMin,DC_inkTurnsMax,seed.z);
float headQ=clamp((uTime-start)/(DC_burst-start),0.0,1.0),headTurn=DC_inkLead*headQ+(turnBudget-DC_inkLead)*headQ*headQ;
float tailTurn=max(0.0,headTurn-.30),a=turnBudget-DC_inkLead;
float tailQ=(-DC_inkLead+sqrt(DC_inkLead*DC_inkLead+4.0*a*tailTurn))/(2.0*a);
float headProgress=inkProgress(uTime,start),minimumProgress=DC_inkPullLead*tailQ+(1.0-DC_inkPullLead)*tailQ*tailQ;
float tailProgress=max(minimumProgress,headProgress-span*.75*min(1.0,.85/turnBudget));
float progress=mix(tailProgress,headProgress,uv.x);
float sampleTime=inkTime(progress,start)+max(0.0,uTime-DC_burst);valid=1.0;
vec4 mv=modelViewMatrix*vec4(inkPoint(sampleTime,seed,start)*uSize,1);
vec4 next=modelViewMatrix*vec4(inkPoint(sampleTime+.002,seed,start)*uSize,1);
vec4 prior=modelViewMatrix*vec4(inkPoint(sampleTime-.002,seed,start)*uSize,1);
float perspective=1.0-step(.5,projectionMatrix[3][3]);
vec3 velocity=next.xyz-prior.xyz;vec2 tangent=normalize(velocity.xy-mv.xy*(velocity.z/mv.z)*perspective+vec2(.00001,0));
mv.xy+=vec2(-tangent.y,tangent.x)*position.y*width*uSize*length(modelViewMatrix[0].xyz);
vec4 core=modelViewMatrix*vec4(0,DC_centerY*uSize,0,1);
coreOffset=(mv.xy-core.xy*(mv.z/core.z))/(mix(.3,1.45,charge())*uSize*length(modelViewMatrix[0].xyz));
return mv;
}
`;function He(r,v){}E((new e.PlaneGeometry(1,1,24,1),k.auraCount,k.auraCount,void 0),te(Je+`varying vec2 vUv,vCoreOffset;varying float vSeed,vValid;
void main(){vec3 brush=inkBrush(vUv,vSeed,uTime*.6);float b=max(0.0,uTime-DC_burst);
float life=smoothstep(.32,.65,uTime)*(1.0-smoothstep(.04,.24,b))*(.60+.40*charge());
float gap=smoothstep(.85,1.10,length(vCoreOffset)),alpha=brush.x*life*gap*vValid*.98;if(alpha<.003)discard;
float flash=step(DC_burst,uTime)*(1.0-smoothstep(.008,.065,b));
vec3 tint=mix(vec3(1.0,.003,.012),uColor,smoothstep(.25,.75,fract(vSeed*3.17)));
float pigment=smoothstep(.16,.48,vSeed)*smoothstep(.06,.78,vUv.x);
vec3 ink=mix(vec3(.00015,.0001,.0003),tint*.045,pigment);
vec3 edge=tint*brush.z*(.035+flash*.10)*min(uDetail,1.5);
gl_FragColor=vec4(ink+edge,alpha);${M}}`,Ze+`attribute vec4 aAura;varying vec2 vUv,vCoreOffset;varying float vSeed,vValid;
void main(){vUv=uv;vSeed=aAura.z;vec4 mv=inkTrail(aAura,.32,DC_auraTrail,.065+aAura.w*.025,vValid,vCoreOffset);gl_Position=projectionMatrix*mv;}`,!1),"darkchain-black-aura",2,.32,k.burst+.24),E((new e.PlaneGeometry(1,1,32,1),k.inkCount,k.inkCount,void 0),te(Je+`varying vec2 vUv,vCoreOffset;varying float vSeed,vValid;
void main(){vec3 brush=inkBrush(vUv,vSeed,uTime*.9);float b=max(0.0,uTime-DC_burst);
float life=smoothstep(.65,1.15,uTime)*(1.0-smoothstep(.025,.16,b))*(.60+.40*charge());
float alpha=brush.x*.98*life*vValid*smoothstep(.82,1.02,length(vCoreOffset));if(alpha<.003)discard;
float flash=step(DC_burst,uTime)*(1.0-smoothstep(.01,.07,b));
vec3 tint=mix(vec3(1.0,.003,.012),uColor,smoothstep(.25,.75,fract(vSeed*3.17)));
float pigment=smoothstep(.16,.48,vSeed)*smoothstep(.06,.78,vUv.x);
vec3 ink=mix(vec3(.00015,.0001,.0003),tint*.045,pigment);
vec3 edge=tint*brush.z*(.04+pow(vUv.x,3.0)*.06+flash*.12)*min(uDetail,1.5);
gl_FragColor=vec4(ink+edge,alpha);${M}}`,Ze+`attribute vec4 aStream;varying vec2 vUv,vCoreOffset;varying float vSeed,vValid;
void main(){vUv=uv;vSeed=aStream.z;vec4 mv=inkTrail(aStream,.65,DC_inkTrail,.08+aStream.w*.03,vValid,vCoreOffset);gl_Position=projectionMatrix*mv;}`,!1),"darkchain-inward-ribbons",2,.65,k.burst+.16);const Fe=`varying vec2 vUv;varying float vAlpha,vSeed,vHot;
void main(){vec2 p=(vUv*2.0-1.0)*2.2;float shape=abs(p.x)+abs(p.y);
float core=1.0-smoothstep(.82,1.0,shape);
float halo=exp(-shape*shape*.52)*(1.0-smoothstep(1.65,2.15,shape));
float alpha=max(core,halo*.98)*vAlpha;if(alpha<.003)discard;
vec3 corona=mix(uColor,vec3(1.0,.002,.035),step(.65,vSeed));
vec3 color=mix(corona*(1.65+vHot*.45),vec3(.00010,.00006,.00016),core);gl_FragColor=vec4(color,alpha);${M}}`,et=z(new e.PlaneGeometry(1,1),Math.round(h*2/3),2/3,te(Fe,`attribute vec4 seed;varying vec2 vUv;varying float vAlpha,vSeed,vHot;
void main(){vUv=uv;vSeed=seed.z;float q=fract(max(0.0,uTime-DC_orbStart)*.55+charge()*charge()*.35+seed.x),a=seed.y*TAU+(1.0-q)*2.4,r=mix(3.5,.08,pow(q,.8));vec3 p=vec3(cos(a)*r,DC_centerY+(seed.w-.5)*3.7*(1.0-q),sin(a)*r);vHot=(.2+charge()*.5)*pow(q,3.0);vAlpha=smoothstep(DC_orbStart,1.4,uTime)*smoothstep(0.0,.12,q)*(1.0-smoothstep(.88,1.0,q))*.8;vec4 mv=modelViewMatrix*vec4(p*uSize,1);float size=(.035+seed.z*.065)*2.2;float dr=-3.42*.8*pow(max(q,.001),-.2);vec3 velocity=vec3(cos(a)*dr+sin(a)*r*2.4,-(seed.w-.5)*3.7,sin(a)*dr-cos(a)*r*2.4);vec3 viewVelocity=(modelViewMatrix*vec4(velocity*uSize,0)).xyz;float perspective=1.0-step(.5,projectionMatrix[3][3]);vec2 heading=normalize(viewVelocity.xy-mv.xy*(viewVelocity.z/mv.z)*perspective+vec2(.00001,0)),side=vec2(-heading.y,heading.x);mv.xy+=(side*position.x*.6+heading*position.y*1.6)*size*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mv;}`,!1),5);et.name="darkchain-inward-particles",R.push({object:et,start:k.orbStart,end:k.burst});const _e=`varying vec2 vUv;varying float vAlpha,vSeed,vHot;
void main(){vec2 p=vUv*2.0-1.0;float shape=abs(p.x)+abs(p.y),core=1.0-smoothstep(.68,.76,shape);
float halo=exp(-shape*shape*2.1)*(1.0-smoothstep(1.55,1.9,shape)),alpha=max(core,halo*.90)*vAlpha;if(alpha<.003)discard;
vec3 corona=mix(uColor,vec3(1.0,.002,.035),step(.5,vSeed));
vec3 color=mix(corona*(1.35+vHot*.30),vec3(.00010,.00006,.00016),core);
gl_FragColor=vec4(color,alpha);${M}}`,tt=z(new e.PlaneGeometry(1,1),Math.round(h/3),1/3,te(_e,`attribute vec4 seed;varying vec2 vUv;varying float vAlpha,vSeed,vHot;
void main(){vUv=uv;vSeed=seed.z;float b=max(0.0,uTime-DC_burst),radius=DC_releaseRadius+(2.6+seed.x*.4)*(1.0-exp(-b*3.2));vec3 direction=normalize(vec3(cos(seed.y*TAU),seed.w*1.7-.85,sin(seed.y*TAU)));vec3 p=vec3(0,DC_centerY,0)+direction*radius;p.y-=b*b*.45;vAlpha=smoothstep(0.0,.035,b)*(1.0-smoothstep(.35,1.15,b));vHot=(1.0-smoothstep(.05,.65,b))*.85;vec4 mv=modelViewMatrix*vec4(p*uSize,1);vec3 velocity=direction*(2.6+seed.x*.4)*3.2*exp(-b*3.2)+vec3(0,-b*.9,0);vec3 viewVelocity=(modelViewMatrix*vec4(velocity*uSize,0)).xyz;float perspective=1.0-step(.5,projectionMatrix[3][3]);vec2 heading=normalize(viewVelocity.xy-mv.xy*(viewVelocity.z/mv.z)*perspective+vec2(.00001,0)),side=vec2(-heading.y,heading.x);mv.xy+=(side*position.x*.7+heading*position.y*1.8*(.9+.3*seed.x))*(.06+seed.z*.15)*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mv;}`,!1),5);tt.name="darkchain-debris",R.push({object:tt,start:k.burst,end:5});const nt=new e.PlaneGeometry(1,1,1,32),X=new Float32Array(k.blastPieces*4),at=new Float32Array(k.blastPieces*4),rt=new Float32Array(k.blastPieces);for(let r=0;r<k.blastPieces;r++){const v=r*17%29/29,b=1-2*(r+.5)/k.blastPieces,W=r*2.399963229728653+f.seed*.001,se=Math.sqrt(1-b*b);X.set([Math.cos(W)*se,b,Math.sin(W)*se,v],r*4);const me=r%28%5===0;rt[r]=me?1:.35+v*.15,at.set([(me?3.4+v*.3:2+v*.7)*.2,(me?.38+v*.06:.12+v*.06)*.25,r*1.73,(r%2?1:-1)*(.8+v)],r*4)}const ie=(k.blastPieces,void 0),he=`attribute vec4 aBurst,aShape;attribute float aStrength;varying vec2 vUv;varying float vSeed,vStrength;
void main(){float t=max(0.0,uTime-DC_burst),u=uv.y;vUv=uv;vSeed=aBurst.w;vStrength=aStrength;
float shrink=.45+.55*uJetFade,stretch=1.0+.16*smoothstep(0.0,.035,t);
float head=uBlastRadius*mix(.84,1.0,aBurst.w)+uJetTravel;
float jetLength=min(aShape.x*stretch,head-.12)*shrink;
vec3 axis=aBurst.xyz,side=normalize(cross(axis,abs(axis.y)>.9?vec3(1,0,0):vec3(0,1,0))),up=cross(side,axis);
float bend=sin(u*3.14159265),wave=u*8.0-t*38.0+aShape.z;
vec3 p=axis*(head-(1.0-u)*jetLength)+side*sin(wave)*bend*(.045+aBurst.w*.045)*shrink+up*sin(wave*.67+aShape.w)*bend*.035*shrink+vec3(0,DC_centerY,0);
vec4 mv=modelViewMatrix*vec4(p*uSize,1.0);vec2 direction=(modelViewMatrix*vec4(axis,0)).xy,screenSide=normalize(vec2(-direction.y,direction.x)+vec2(.00001,0));
float profile=pow(max(0.0,sin(u*3.14159265)),.65)*(1.0-u*.72);
mv.xy+=screenSide*position.x*aShape.y*profile*shrink*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mv;}
`,Ye=`uniform float uBlastLayer;varying vec2 vUv;varying float vSeed,vStrength;
void main(){float t=uTime-DC_burst,u=vUv.y,q=(vUv.x-.5)*2.0,flash=1.0-smoothstep(.006,.035,t),life=uJetFade;
float flow=mist(vec2(u*13.0-t*30.0,vSeed*19.0)),edgeLimit=.78+flow*.20;
float coverage=1.0-smoothstep(edgeLimit-.15,edgeLimit,abs(q));
float slit=(1.0-smoothstep(.025,.10,abs(q+.24)))*smoothstep(.48,.76,flow)*smoothstep(.025,.08,t);
float alpha=coverage*(1.0-slit*.82)*life*smoothstep(0.0,.055,u)*vStrength;if(alpha<.003)discard;
float fray=exp(-pow((q-edgeLimit+.075)*25.0,2.0))*smoothstep(.38,.67,flow);
float thread=(1.0-smoothstep(.025,.09,abs(q+sin(u*7.0-t*40.0+vSeed*6.0)*.34)))*flow;
vec3 ink=vec3(.0003,.0001,.0007)+uColor*(.001+flow*.002);
vec3 edgeColor=mix(uColor,vec3(.75,.001,.045),step(.78,vSeed)*.8);
vec3 glow=mix(edgeColor,vec3(.94,.80,1),flash*.75);
if(uBlastLayer>.5)alpha*=fray*.30+thread*.07*min(uDetail,1.5)+flash*.72*smoothstep(.25,.80,u);
if(alpha<.003)discard;gl_FragColor=vec4(uBlastLayer<.5?ink:glow,alpha);${M}}
`;for(let r=0;r<2;r++){const v=te(Ye,he,r===1,{uBlastLayer:{value:r}});v.side=e.DoubleSide,E(ie,v,r?"darkchain-blast":"darkchain-blast-ink",r?6:4,k.burst,k.burst+k.blastLife)}const de=new Float32Array(16),Ke=new Float32Array(16),st=[[.42,.15,-.55],[-.72,1.82,.32],[1.14,3.75,-.28],[-.24,5.16,1.03]];for(let r=0;r<4;r++){de.set([r%2?.12:-.15,e.MathUtils.degToRad([128,106,140,116][r]),e.MathUtils.degToRad([30,23,35,26][r]),r*.006],r*4);const v=new e.Quaternion().setFromEuler(new e.Euler(...st[r]));Ke.set([v.x,v.y,v.z,v.w],r*4)}const U=(new e.PlaneGeometry(1,1,32,8),void 0),I=`attribute vec4 aPressureShape,aPressureRotation;uniform float uPressureGlow;
varying vec2 vPressureUV;varying vec3 vPressureLocal;varying float vPressureAge;
float pressureRadius(float t){
if(t<.08){float q=clamp(t/.08,0.0,1.0);return mix(DC_coreReleaseRadius,4.2,1.0-pow(1.0-q,3.0));}
float q=clamp((t-.08)/(DC_pressureLife-.08),0.0,1.0);return 4.2+.4*(1.0-(1.0-q)*(1.0-q));
}
vec3 pressureRotate(vec3 p,vec4 q){return p+2.0*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
void main(){float globalAge=uTime-DC_burst,age=max(0.0,globalAge-aPressureShape.w);
float radius=pressureRadius(age),catchup=smoothstep(.045,DC_pressureLife*.92,age);
float inner=mix(DC_coreReleaseRadius*.28,radius-.10,catchup),u=uv.x,v=uv.y;
float angle=(u-.5)*aPressureShape.y+aPressureShape.x;
float latitude=(v-.5)*aPressureShape.z;
float r=mix(inner,radius,v);
vec3 direction=vec3(cos(angle)*cos(latitude),sin(latitude),sin(angle)*cos(latitude));
vec3 local=pressureRotate(direction*r,aPressureRotation);
vPressureUV=uv;vPressureLocal=local;vPressureAge=globalAge-aPressureShape.w;
if(uPressureGlow>.5)local=pressureRotate(direction*(r+(v-.5)*.08),aPressureRotation);
gl_Position=projectionMatrix*modelViewMatrix*vec4((local*1.12+vec3(0,DC_centerY,0))*uSize,1.0);}
`,ne=`uniform float uPressureGlow;
varying vec2 vPressureUV;varying vec3 vPressureLocal;varying float vPressureAge;
void main(){float globalAge=uTime-DC_burst,t=vPressureAge;if(t<0.0||globalAge>=DC_pressureLife)discard;
float u=vPressureUV.x,v=vPressureUV.y;
vec3 flow=vPressureLocal*exp(-t*1.3);
float coarse=noise3(flow*1.05),grain=noise3(flow*3.1);
float erosion=smoothstep(.30,DC_pressureLife,globalAge);
float holes=smoothstep(.31+erosion*.48,.53+erosion*.43,coarse*.8+grain*.2);
float sideGrain=noise3(vec3(u*7.0,v*.8-t*3.0,2.7));
float sideCut=.08+(1.0-v)*.10+(grain-.5)*.12;
float ends=smoothstep(sideCut,sideCut+.13,u)*(1.0-smoothstep(1.0-sideCut-.16,1.0-sideCut,u));
ends*=smoothstep(.24,.55,sideGrain)*(1.0-smoothstep(.90+(grain-.5)*.10,1.0,v));
float rim=.88+(grain-.5)*.10;
float crest=exp(-pow((v-rim)/.065,2.0));
float surface=smoothstep(0.0,.16,v)*(1.0-smoothstep(.84,1.0,v));
float fade=pow(1.0-smoothstep(.18,DC_pressureLife,globalAge),1.15);
float alpha=surface*.88*ends*holes*fade;
vec3 energy=mix(uColor,vec3(.95,.002,.055),smoothstep(.25,.75,coarse));
energy=pow(energy/max(max(energy.r,energy.g),max(energy.b,.001)),vec3(1.3));
vec3 color=vec3(.00018,.00008,.00024);
if(uPressureGlow>.5){alpha=crest*.35*ends*holes*fade*smoothstep(.65,.78,v)*(1.0-smoothstep(.92,1.0,v));color=energy*2.25;}
if(alpha<.003)discard;gl_FragColor=vec4(color,alpha);${M}}
`;E(U,te(ne,I,!1,{uPressureGlow:{value:0}}),"darkchain-energy-surface",5,k.burst,k.burst+k.pressureLife),E(U,te(ne,I,!0,{uPressureGlow:{value:1}}),"darkchain-energy-surface-glow",6,k.burst,k.burst+k.pressureLife);const Ce=new Float32Array(128),Xe=new Float32Array(128);for(let r=0;r<32;r++){const v=(f.seed+r*43)%127/127,b=1-2*(r+.5)/32,W=r*2.39996323+v*.24,se=Math.sqrt(1-b*b);Ce.set([Math.cos(W)*se,b,Math.sin(W)*se,2.7+v*2],r*4),Xe.set([v,r%5===0?.46:.1+v*.09,r%3*.004,r%5===0?1:.65],r*4)}E((new e.PlaneGeometry(1,1,12,1),void 0),te(`varying vec2 vEject;varying vec4 vEjectSeed;varying float vEjectAge;
void main(){float age=(uTime-DC_burst)/DC_ejectionLife,t=vEjectAge;if(t<0.0||age>=1.0)discard;
float u=vEject.x,v=(vEject.y-.5)*2.0;
float grain=noise3(vec3(u*6.0-t*18.0,v*2.0,vEjectSeed.x*17.0));
float width=.14+.12*grain;
float filament=1.0-smoothstep(width*.3,width,abs(v));
float glow=exp(-v*v*9.0)*.35+exp(-v*v*4.0)*.35*(1.0-smoothstep(.15,.65,u));
float ends=smoothstep(0.0,.05,u)*(1.0-smoothstep(.80,1.0,u));
float breaks=smoothstep(.13+smoothstep(.45,1.0,age)*.65,.36+smoothstep(.45,1.0,age)*.65,grain);
float fade=pow(1.0-clamp(age,0.0,1.0),2.0),heat=1.0-smoothstep(.025,.095,age);
vec3 energy=mix(uColor,vec3(1.0,.001,.055),vEjectSeed.x);
vec3 color=mix(energy*2.4,vec3(1.0,.55,.76)*3.0,filament*heat*(1.0-u)*(1.0-u));
float separate=smoothstep(.18,.45,age),sparks=0.0;
for(int j=0;j<4;j++){
float seed=hash21(vec2(vEjectSeed.x*53.0,float(j)+11.0));
float scatter=hash21(vec2(vEjectSeed.x*71.0,float(j)+29.0));
float sizeSeed=hash21(vec2(vEjectSeed.x*97.0,float(j)+47.0));
float released=max(0.0,age-(.18+sizeSeed*.09));
float drift=1.0-exp(-released*(3.0+scatter*3.0));
float center=.045+seed*.19+drift*(scatter-.4)*.09;
float lateral=(scatter*2.0-1.0)*.66*drift;
float halfLength=mix(.038,.008+.017*sizeSeed,separate),halfWidth=.075+sizeSeed*.13;
vec2 spark=vec2((u-center)/halfLength,(v-lateral)/halfWidth);
float solid=1.0-smoothstep(.15,1.0,length(spark));
float halo=exp(-dot(spark,spark)*.85)*.55;
sparks+=(solid+halo)*(.65+sizeSeed*.55)*smoothstep(0.0,.055,released);
}
float line=(filament+glow)*breaks;
float tailOnly=1.0-smoothstep(.27,.42,u);
float alpha=mix(line,sparks,separate*tailOnly)*ends*fade*vEjectSeed.w;
if(alpha<.003)discard;gl_FragColor=vec4(color,alpha);${M}}
`,`attribute vec4 aEjectDirection,aEjectSeed;
varying vec2 vEject;varying vec4 vEjectSeed;varying float vEjectAge;
void main(){float age=(uTime-DC_burst)/DC_ejectionLife-aEjectSeed.z,t=max(age,0.0),u=uv.x;
float tip=1.0+aEjectDirection.w*(1.0-exp(-t*34.0));
float root=tip*smoothstep(.15,1.0,t),r=mix(root,tip,u);
vec3 local=aEjectDirection.xyz*r;
vec4 mv=modelViewMatrix*vec4((local+vec3(0,DC_centerY,0))*uSize,1.0);
vec3 velocity=mat3(modelViewMatrix)*aEjectDirection.xyz;
float projectedLength=length(velocity.xy);
vec2 across=projectedLength>.001?vec2(-velocity.y,velocity.x)/projectedLength:vec2(1,0);
float envelope=.28+.72*pow(max(0.0,sin(u*3.14159265)),.65);
float width=aEjectSeed.y*envelope*(1.0-.55*smoothstep(.04,1.0,t));
mv.xy+=across*(uv.y-.5)*width*4.0*uSize*length(modelViewMatrix[0].xyz);
vEject=uv;vEjectSeed=aEjectSeed;vEjectAge=age;gl_Position=projectionMatrix*mv;}
`,!0),"darkchain-core-ejection",6,k.burst,k.burst+k.ejectionLife);const Qe=te(`varying vec3 vPlasmaLocal,vPlasmaNormal,vPlasmaView;
void main(){float t=uTime-DC_burst;if(t<0.0||t>=DC_plasmaLife)discard;
vec3 flow=vPlasmaLocal*(1.7-t*5.0);
float coarse=noise3(flow),grain=noise3(flow*2.1+vec3(t*12.0,0,0));
float tear=smoothstep(.035,DC_plasmaLife,t),field=coarse*.75+grain*.25;
float coverage=1.0-smoothstep(field-.06,field+.06,tear);
float fade=1.0-smoothstep(.075,DC_plasmaLife,t);
float facing=abs(dot(normalize(vPlasmaNormal),normalize(vPlasmaView)));
float fissure=1.0-smoothstep(.025,.11,abs(field-.52));
float heat=1.0-smoothstep(.015,.055,t);
float rim=pow(1.0-facing,.65);
vec3 red=vec3(.95,.002,.045),violet=uColor*1.35;
vec3 energy=mix(vec3(.035,.0005,.085),red,smoothstep(.04,.46,rim));
energy=mix(energy,violet,smoothstep(.28,.60,rim));
vec3 color=energy*(.65+.55*smoothstep(.25,.75,field));
color=mix(color,vec3(2.8,1.1,1.6),heat*pow(facing,10.0)*.85);
color+=energy*fissure*(1.0-heat)*.45;
float projectedRadius=sqrt(max(0.0,1.0-facing*facing))*1.14;
float radialOpacity=smoothstep(.55,.82,projectedRadius)*(1.0-smoothstep(.80,1.08,projectedRadius));
float corona=exp(-pow((projectedRadius-.88)/.16,2.0))*smoothstep(.56,.74,projectedRadius)*(1.0-smoothstep(.92,1.12,projectedRadius));
float alpha=coverage*fade*(radialOpacity*.52+corona*.22);
color+=mix(red,violet,smoothstep(.68,.90,projectedRadius))*corona*.65;
if(alpha<.003)discard;
gl_FragColor=vec4(color,alpha);${M}}
`,`varying vec3 vPlasmaLocal,vPlasmaNormal,vPlasmaView;
void main(){float t=max(0.0,uTime-DC_burst),q=clamp(t/.055,0.0,1.0);
float radius=mix(DC_coreReleaseRadius*.92,2.15,1.0-pow(1.0-q,3.0));
vec3 n=normalize(position);float grain=noise3(n*3.3+vec3(t*9.0,0,-t*7.0));
float lobes=sin(n.x*8.0+n.y*3.0)*sin(n.z*7.0-n.y*5.0);
vec3 local=n*radius*(.88+grain*.23+lobes*.08);
vec4 mv=modelViewMatrix*vec4((local*1.14+vec3(0,DC_centerY,0))*uSize,1.0);
vPlasmaLocal=local;vPlasmaNormal=normalize(normalMatrix*normal);vPlasmaView=-mv.xyz;
gl_Position=projectionMatrix*mv;}
`,!1);Qe.side=e.FrontSide,E(new e.SphereGeometry(1,24,16),Qe,"darkchain-release-plasma",3,k.burst,k.burst+k.plasmaLife);const $e=new Float32Array(80);for(let r=0;r<20;r++)$e.set([r,(f.seed+r*31)%113/113,(f.seed+r*67)%127/127,(f.seed+r*17)%97/97],r*4);E((new e.PlaneGeometry(1,1),void 0),te(`varying vec2 vGlintUV;varying vec4 vGlintSeed;varying float vGlintAlpha;
void main(){vec2 p=abs(vGlintUV*2.0-1.0);float shape;
if(vGlintSeed.x<2.0){float along=vGlintSeed.x<.5?p.x:p.y,across=vGlintSeed.x<.5?p.y:p.x;float taper=.012+.48*pow(1.0-along,2.8);shape=exp(-pow(across/taper,2.0)*3.0)*pow(1.0-along,1.4);}
else shape=exp(-p.x*28.0-p.y*3.0)+exp(-p.y*28.0-p.x*3.0)+exp(-dot(p,p)*18.0)*.35;
float alpha=shape*vGlintAlpha;if(alpha<.003)discard;
vec3 color=mix(uColor,vec3(1.0,.005,.06),vGlintSeed.y)*2.2;
color=mix(color,vec3(2.5,1.2,1.8),exp(-dot(p,p)*16.0)*.85);
if(vGlintSeed.x<2.0)color*=5.4;gl_FragColor=vec4(color,alpha);${M}}
`,`attribute vec4 aGlint;varying vec2 vGlintUV;varying vec4 vGlintSeed;varying float vGlintAlpha;
void main(){float t=uTime-DC_burst;vGlintUV=uv;vGlintSeed=aGlint;vec3 local=vec3(0);float span,width;
if(aGlint.x<2.0){float life=1.0-smoothstep(.015,DC_flareLife,t);vGlintAlpha=life;span=mix(4.0,12.5,1.0-exp(-max(t,0.0)*70.0));width=1.2;}
else{float delay=.045+aGlint.y*.07,age=max(0.0,t-delay),y=1.0-2.0*(aGlint.x-1.5)/18.0,angle=aGlint.x*2.39996323+aGlint.y;
vec3 dir=vec3(cos(angle)*sqrt(max(0.0,1.0-y*y)),y,sin(angle)*sqrt(max(0.0,1.0-y*y)));
float travel=1.0-exp(-age*10.0);local=dir*mix(1.8,3.6+aGlint.z*2.6,travel);
float flicker=pow(max(0.0,sin(age*(28.0+aGlint.w*30.0)+1.0)),4.0);
vGlintAlpha=step(delay,t)*(1.0-smoothstep(.23,DC_glintLife,t))*(.18+.82*flicker);
span=(.13+aGlint.z*.21)*(1.0-age*.6);width=span;}
vec4 mv=modelViewMatrix*vec4((local+vec3(0,DC_centerY,0))*uSize,1.0);
vec2 p=position.xy;if(aGlint.x<2.0){if(aGlint.x<.5)p*=vec2(span,width);else p*=vec2(width,span*.76);}else p*=span;
mv.xy+=p*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mv;}
`,!0),"darkchain-impact-glints",7,k.burst,k.burst+Math.max(k.glintLife,k.flareLife)),E((new e.PlaneGeometry(1,1),void 0),te(`varying vec2 vSmokeUV,vSmokeOffset;varying float vSmokeSeed,vSmokeAge;
void main(){float age=vSmokeAge;if(age<.06||uTime>=DC_duration)discard;
vec2 p=vSmokeUV*2.0-1.0;float radial=length(p);
float cloud=mist(p*2.4+vec2(vSmokeSeed*31.0-age*.38,age*.28));
float billow=1.0-smoothstep(.28+cloud*.24,.86+cloud*.10,radial);
float texture=.35+.65*smoothstep(.20,.75,cloud);
float life=smoothstep(.06,.32,age)*pow(1.0-smoothstep(.62,DC_duration-DC_burst,age),.65);
float centerGap=.10+.90*smoothstep(.8,2.3,length(vSmokeOffset));
float alpha=billow*texture*life*centerGap*.34;if(alpha<.003)discard;
vec3 black=vec3(.00025,.00012,.00035),red=vec3(.075,.0007,.004),purple=vec3(.027,.0007,.065);
vec3 pigment=vSmokeSeed<.34?black:(vSmokeSeed<.67?red:purple);
vec3 color=mix(black,pigment,smoothstep(.18,.72,cloud));
gl_FragColor=vec4(color,alpha);${M}}
`,`attribute vec4 aSmoke;varying vec2 vSmokeUV,vSmokeOffset;varying float vSmokeSeed,vSmokeAge;
void main(){float age=uTime-DC_burst;vSmokeAge=age;vSmokeSeed=aSmoke.z;vSmokeUV=uv;
float q=clamp(age/(DC_duration-DC_burst),0.0,1.0),travel=1.0-pow(1.0-q,3.0);
float angle=aSmoke.x*TAU,latitude=(aSmoke.y*2.0-1.0)*.85,side=sqrt(1.0-latitude*latitude);
vec3 direction=vec3(cos(angle)*side,latitude,sin(angle)*side);
vec3 p=vec3(0,DC_centerY,0)+direction*mix(1.9,4.1,travel);p.y+=q*(.25+aSmoke.w*.5);
vec4 mv=modelViewMatrix*vec4(p*uSize,1.0),center=modelViewMatrix*vec4(0,DC_centerY*uSize,0,1);
float span=mix(1.6,2.8,travel)*(.75+aSmoke.w*.45),scale=uSize*length(modelViewMatrix[0].xyz);
vec2 card=position.xy;float turn=aSmoke.z*TAU+age*(aSmoke.w-.5)*.45;
card=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*card;
mv.xy+=card*span*scale;
vSmokeOffset=(mv.xy-center.xy*(mv.z/center.z))/max(scale,.0001);
gl_Position=projectionMatrix*mv;}
`,!1),"darkchain-after-smoke",3,k.burst+.06,k.duration);const ke=new e.MeshPhysicalMaterial({transmission:1,roughness:0,metalness:0,transparent:!0,depthWrite:!1,depthTest:!0,side:e.FrontSide});ke.uniforms={...w,...q},ke.userData.ownLifecycle=!0,ke.forceSinglePass=!0,ke.vertexShader=Me+`uniform float uSize;varying vec2 vLens;varying vec4 vScreen,vCenter;
void main(){vLens=position.xy*2.0;vec4 center=modelViewMatrix*vec4(0,DC_centerY*uSize,0,1);vCenter=projectionMatrix*center;
float scale=uSize*length(modelViewMatrix[0].xyz);center.xy+=position.xy*(DC_warpRadius*2.0)*scale;vScreen=projectionMatrix*center;gl_Position=vScreen;}`,ke.fragmentShader=Me+`varying vec2 vLens;varying vec4 vScreen,vCenter;uniform sampler2D transmissionSamplerMap;uniform vec2 transmissionSamplerSize;
void main(){float r=length(vLens);if(r>=1.0)discard;
vec2 uv=vScreen.xy/vScreen.w*.5+.5,center=vCenter.xy/vCenter.w*.5+.5;
float feather=1.0-smoothstep(.08,1.0,r);vec2 delta=(uv-center)*uWarpKick*DC_warpPower*feather;
vec2 inset=.5/max(transmissionSamplerSize,vec2(1));vec3 sceneColor=texture2D(transmissionSamplerMap,clamp(uv+delta,inset,1.0-inset)).rgb;
float coverage=feather*feather*uWarpFade*smoothstep(0.0,.12,abs(uWarpKick));
gl_FragColor=vec4(sceneColor,coverage);`+M+" }",ke.onBeforeCompile=r=>{Object.assign(r.uniforms,ke.uniforms),r.vertexShader=ke.vertexShader,r.fragmentShader=ke.fragmentShader,ke.userData.transmissionUniforms=r.uniforms},ke.customProgramCacheKey=()=>ke.vertexShader+`
`+ke.fragmentShader,le.add(ke),E(new e.PlaneGeometry(1,1),ke,"darkchain-impact-refraction",0,k.burst,k.burst+k.warpLife);const je=[],Re=[],We=[],Oe=[[0,-.5],[0,.5],[.24,.5],[1,0],[.24,-.5],[0,-.5]],ot=160;for(let r=0;r<=ot;r++){const v=r/ot*Math.PI*2;for(const[b,W]of Oe){const se=k.waveRadius-k.waveWidth*(1-b);je.push(Math.cos(v)*se,k.centerY+W*k.waveHeight,Math.sin(v)*se),Re.push(b,W)}}for(let r=0;r<ot;r++)for(let v=0;v<Oe.length-1;v++){const b=r*Oe.length+v,W=b+Oe.length;We.push(b,W,b+1,W,W+1,b+1)}const lt=new e.BufferGeometry;lt.setAttribute("position",new e.Float32BufferAttribute(je,3)),lt.setAttribute("uv",new e.Float32BufferAttribute(Re,2)),lt.setIndex(We);const ct=E(lt,te(`varying float vAcross,vHeight;varying vec2 vRing;
void main(){float t=max(0.0,uTime-DC_burst),life=1.0-smoothstep(.08,DC_waveLife,t);
float across=clamp(vAcross,0.0,1.0);vec2 direction=normalize(vRing);
float grain=noise3(vec3(direction*18.0,across*4.0-t*.5)),bristles=noise3(vec3(direction*110.0,across*.85));
float brush=.68+.32*smoothstep(.20,.72,grain),dry=smoothstep(.42,.70,bristles);
float tears=noise3(vec3(direction*6.0,1.7)),edge=.57+.27*noise3(vec3(direction*16.0,2.3))+.16*bristles;
float broken=smoothstep(.31,.49,tears)*(1.0-smoothstep(edge-.025,edge,across));
float pressure=pow(smoothstep(0.0,.82,across),.75),trailingFade=smoothstep(0.0,.24,across),rimFade=broken;
float inkOpacity=(.65+pressure*.33)*brush*(1.0-dry*.32)*trailingFade*rimFade;
vec3 color=vec3(.0002,.0001,.0004);
if(life*inkOpacity<.003)discard;gl_FragColor=vec4(color,life*inkOpacity);${M}}`,`varying float vAcross,vHeight;varying vec2 vRing;
void main(){float t=max(0.0,uTime-DC_burst),shrink=1.0-smoothstep(.32,DC_waveLife,t);vAcross=uv.x;vHeight=uv.y;
float width=min(uWaveRadius*.8,DC_waveWidth)*shrink,r=uWaveRadius-width*(1.0-uv.x);vec2 direction=normalize(position.xz);vRing=direction;
vec3 p=vec3(direction.x*r,DC_centerY+uv.y*DC_waveHeight*shrink,direction.y*r);
gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);}`,!1),"darkchain-shock-ring",7,k.burst,k.burst+k.waveLife);ct.material.side=e.FrontSide;const re={aGround0:[[],3],aGround1:[[],3],aGround2:[[],3],aGroundTiming:[[],4]};let Ie=(f.seed>>>0^6527681)>>>0;const pt=()=>(Ie=Math.imul(Ie,1664525)+1013904223>>>0,Ie/4294967296),yt=Array.from({length:6},(r,v)=>{const b=v*Math.PI/3,W=8,se=.75+pt()*.35,me=.15;return{start:[Math.cos(b)*W,me,Math.sin(b)*W],low:[Math.cos(b+se)*W*.86,me,Math.sin(b+se)*W*.86],high:[Math.cos(b+se*1.35)*1.2,me,Math.sin(b+se*1.35)*1.2],duration:1.15+pt()*.3}});for(const r of yt)re.aGround0[0].push(...r.start),re.aGround1[0].push(...r.low),re.aGround2[0].push(...r.high),re.aGroundTiming[0].push(0,r.duration,r.duration,.65+pt()*.35);for(const r of Object.values(re))r[0]=new Float32Array(r[0]);const Mt=(new e.PlaneGeometry(1,1),void 0);Mt.userData.groundPaths=yt;const wt=Math.max(...yt.map(r=>r.duration))/.325,_=`vec3 smokePoint(float age){float t=clamp(age,0.0,1.0),ground=clamp(t/.60,0.0,1.0);
float p=ground*ground*(3.0-2.0*ground),q=1.0-p;
vec3 point=q*q*q*aGround0+3.0*q*q*p*aGround1+3.0*q*p*p*aGround2+p*p*p*vec3(0,DC_centerY,0);
point.y=mix(aGround0.y,DC_centerY,smoothstep(.60,1.0,t));return point;}`,$=`attribute vec3 aGround0,aGround1,aGround2;attribute vec4 aGroundTiming;
varying vec2 vGroundUv,vGroundOffset;varying float vGroundFade,vGroundSeed;
${_}
void main(){float clock=uTime*.325,elapsed=clock-aGroundTiming.x;
float progress=clamp(elapsed/aGroundTiming.z,0.0,1.0);
vec3 center=smokePoint(progress);
float absorb=1.0-smoothstep(.86,1.0,progress);
float width=(2.145+aGroundTiming.w*.91)*(.65+.35*sin(progress*3.14159))*mix(.2,1.0,absorb);
vGroundFade=step(0.0,elapsed)*smoothstep(0.0,.13,progress)*absorb*(1.0-smoothstep(DC_burst,DC_burst+.6,uTime));
vec4 viewCenter=modelViewMatrix*vec4(center*uSize,1.0);
vec4 viewCore=modelViewMatrix*vec4(0,DC_centerY*uSize,0,1);
float scale=uSize*length(modelViewMatrix[0].xyz);
float angle=aGroundTiming.w*6.28318+clock*.32;
vec2 card=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*position.xy*width;
vGroundOffset=(viewCenter.xy-viewCore.xy)/max(scale,.001)+card;
viewCenter.xy+=card*scale;gl_Position=projectionMatrix*viewCenter;
vGroundUv=uv;vGroundSeed=aGroundTiming.w;}`,De=`varying vec2 vGroundUv,vGroundOffset;varying float vGroundFade,vGroundSeed;
void main(){vec2 q=vGroundUv*2.0-1.0;
float noise=mist(q*2.2+vec2(vGroundSeed*17.0,-uTime*.48));
float soft=1.0-smoothstep(.30,1.0,length(q)+.14*(noise-.5));
soft*=1.0-smoothstep(.88,1.0,max(abs(q.x),abs(q.y)));
float cloud=mix(.68,1.0,smoothstep(.18,.72,noise)*clamp(uDetail,0.0,1.0));
float clearCore=.24+.76*smoothstep(.35,1.25,length(vGroundOffset));
float alpha=soft*cloud*vGroundFade*clearCore*.40;if(alpha<.002)discard;
float edge=smoothstep(.10,.78,1.0-soft);
float redBlend=smoothstep(.28,.72,.5+.4*sin(q.x*1.7+q.y*.7+vGroundSeed*6.28318)+.1*(noise-.5));
vec3 edgePigment=mix(vec3(.018,.0005,.030),vec3(.030,.0004,.003),redBlend);
vec3 pigment=edgePigment*edge;
gl_FragColor=vec4(pigment,alpha);${M}}`;E(Mt,te(De,$,!1),"darkchain-ground-smoke",2,0,wt);const Se=[],ge=[],we=[],Ve=[];for(let r=0;r<8;r++){const v=r*4;for(const[b,W,se,me]of[[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,.5,0,1]])Se.push(b,W,0),ge.push(se,me),we.push(r/7);Ve.push(v,v+1,v+2,v,v+2,v+3)}const Q=new e.BufferGeometry;Q.setIndex(Ve),Q.setAttribute("position",new e.Float32BufferAttribute(Se,3)),Q.setAttribute("uv",new e.Float32BufferAttribute(ge,2)),Q.setAttribute("aTrailSample",new e.Float32BufferAttribute(we,1));const C=void 0,ae=`attribute vec3 aGround0,aGround1,aGround2;attribute vec4 aGroundTiming;attribute float aTrailSample;
varying vec2 vGroundUv,vGroundOffset;varying float vGroundFade,vGroundSeed;
${_}
void main(){float clock=uTime*.325,head=(clock-aGroundTiming.x)/aGroundTiming.z;
float lag=(1.0-aTrailSample)*.23,age=head-lag;
vec4 center=modelViewMatrix*vec4(smokePoint(age)*uSize,1);
float absorb=1.0-smoothstep(.86,1.0,age),headAge=clamp(head,0.0,1.0);
float width=(2.145+aGroundTiming.w*.91)*.8*(.65+.35*sin(headAge*3.14159))*mix(.2,1.0,1.0-smoothstep(.86,1.0,headAge));
float scale=uSize*length(modelViewMatrix[0].xyz);
float angle=aGroundTiming.w*6.28318+aTrailSample*1.7+clock*.32;
vec2 offset=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*position.xy*width;
vec4 core=modelViewMatrix*vec4(0,DC_centerY*uSize,0,1);
vGroundOffset=(center.xy-core.xy)/max(scale,.001)+offset;
center.xy+=offset*scale;gl_Position=projectionMatrix*center;
vGroundUv=uv;vGroundSeed=aGroundTiming.w;
float tailFade=smoothstep(0.0,.30,aTrailSample)*(1.0-smoothstep(.85,1.0,aTrailSample));
vGroundFade=smoothstep(0.0,.13,age)*absorb*smoothstep(0.0,.10,head)*tailFade*(1.0-smoothstep(DC_duration-.4,DC_duration,uTime));
}`;return E(C,te(De.replace("vGroundFade*clearCore*.40","vGroundFade*clearCore*.26"),ae,!1),"darkchain-smoke-tails",1,0,Math.min(k.duration,wt+1.04)),K.push(()=>{const r=Math.round(w.uTime.value*1e6)/1e6;q.uJetTravel.value=G.jetTravel,q.uJetFade.value=G.jetFade,q.uWarpKick.value=G.warpKick,q.uWarpFade.value=G.warpFade,q.uChainTension.value=void 0,q.uFlow.value=G.flow,q.uOrbRadius.value=G.radius,q.uBeat.value=G.beat,q.uOrbAlive.value=G.orbAlive,q.uBlastRadius.value=G.blastRadius,q.uWaveRadius.value=G.waveRadius;for(let v=0;v<k.arcGroups;v++)L[v*4]=ye.alpha,L[v*4+1]=ye.event,L[v*4+2]=ye.flash,L[v*4+3]=ye.age;for(let v=0;v<k.fieldArcs;v++)Ue[v*4]=Ee.alpha,Ue[v*4+1]=Ee.event,Ue[v*4+2]=Ee.age,Ue[v*4+3]=Ee.duration;for(const v of R)v.object.visible=r>=v.start&&r<v.end}),!0}const xt=Object.freeze({duration:7.5,groundDuration:3,risingLifetime:1.95,waves:3,waveGap:1.1,stagger:.4,flight:.35,hold:.75,dissolve:.75,tail:.35,maxQuantity:12,pitch:.265,maxLinks:72,height:6,radius:3});function Kt(e){}function Xt(e,f,h,w,le,K){}function ve(e,f=8,h=1){}function kt({THREE:e,spec:f,cap:h,uniforms:w,geometries:le,animated:K,mesh:B,instanced:z,shader:x,output:M}){if(f.id!=="golden-chain-rain")return!1;const P=xt.waves*xt.maxQuantity,G=P*xt.maxLinks,R=(f.seed,void 0),q=(f.seed,xt.maxQuantity,void 0);function qe(){}function Te(re,Ie){}const Me=void 0;Me.setAttribute("aLink",new e.InstancedBufferAttribute(new Float32Array(G*4),4)),Me.userData.goldenChainLayout=q;const te=(new e.PlaneGeometry(.32,.48),void 0);te.setAttribute("aLink",new e.InstancedBufferAttribute(new Float32Array(G*4),4)),te.userData.goldenChainLayout=q,le.add(te);const E=`
float gcPenetration(float age){float t=clamp((age-.35)/.08,0.0,1.0);return .32*(1.0-pow(1.0-t,3.0));}
float gcTipDistance(float age,float span){return pow(clamp(age/.35,0.0,1.0),1.5)*span+gcPenetration(age);}
`,Be=`${E}
varying vec2 vChainClip;
attribute vec3 aStart,aEnd;attribute vec2 aTime;attribute vec4 aLink;
uniform float uTime;
varying vec3 vNormal,vViewPosition,vLocal;varying vec2 vRingUv;
varying float vAge,vRoute,vDissolve,vAlive,vSeed;
#ifdef GC_SPRITE
varying vec2 vSpritePlane;varying vec2 vSpriteHeading;varying float vSpriteWidth;
#endif
void main(){
float age=uTime-aTime.x,travel=pow(clamp(age/.35,0.0,1.0),1.5);
vec3 delta=aEnd-aStart;float span=length(delta);vec3 forward=delta/span;
vec3 right=normalize(cross(forward,vec3(0,1,0))),side=normalize(cross(right,forward));
float tipDistance=gcTipDistance(age,span),headSetback=.83;
float distance=tipDistance-headSetback-aLink.x*aLink.z;
float route=clamp(distance/span,0.0,1.0),impact=max(0.0,age-.35);
float bend=.085*(1.0-travel)+.72*exp(-impact*17.0)*sin(impact*52.0)*step(.35,age);
bend*=min(aLink.x*.5,1.0); 
vec3 tangent=normalize(forward+right*(bend*3.14159265/span*cos(route*3.14159265)));
vec3 across=normalize(cross(tangent,side));
float turn=mod(aLink.x,2.0)*1.57079632679;
vec3 p=position,n=normal;
#ifdef GC_HALO
p+=normal*.023;
#endif
p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;
n.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*n.xz;
vec3 center=aStart+forward*distance+right*sin(route*3.14159265)*bend;
#ifdef GC_SPRITE
vec4 view=modelViewMatrix*vec4(center*uSize,1.0);
vec3 direction=mat3(modelViewMatrix)*tangent;
vec2 projected=direction.xy;
if(!isOrthographic)projected-=view.xy*(direction.z/min(view.z,-.00001));
float projectedLength=length(projected)/max(length(direction),.00001);
vec2 heading=projected/max(length(projected),.00001);
if(heading.y<0.0)heading=-heading;
heading=normalize(mix(vec2(0,1),heading,smoothstep(.005,.08,projectedLength)));
if(dot(projected,heading)<0.0)heading=-heading;
vec2 lateral=vec2(heading.y,-heading.x);
float width=mix(1.0,.48,mod(aLink.x,2.0));
vec3 lateralView=vec3(lateral,0),headingView=vec3(heading,0);
vec3 lateralLocal=normalize(vec3(dot(normalMatrix[0],lateralView),dot(normalMatrix[1],lateralView),dot(normalMatrix[2],lateralView)));
vec3 headingLocal=normalize(vec3(dot(normalMatrix[0],headingView),dot(normalMatrix[1],headingView),dot(normalMatrix[2],headingView)));
vec3 lengthAxis=normalize(tangent+headingLocal*.08*(1.0-smoothstep(0.0,.08,projectedLength)));
vec3 local=center+lengthAxis*position.y+lateralLocal*position.x*width;
local+=normalize(cross(lateralLocal,lengthAxis))*(mod(aLink.x,2.0)-.5)*.0015;
view=modelViewMatrix*vec4(local*uSize,1.0);
vSpritePlane=position.xy;vSpriteHeading=heading;vSpriteWidth=width;
vLocal=local;vNormal=vec3(0,0,1);vViewPosition=-view.xyz;
#else
vec3 local=center+across*p.x+tangent*p.y+side*p.z;
vLocal=local;vNormal=normalize(normalMatrix*(across*n.x+tangent*n.y+side*n.z));
vec4 view=modelViewMatrix*vec4(local*uSize,1.0);vViewPosition=-view.xyz;
#endif
float axial=dot(vLocal-aStart,forward);
vChainClip=vec2(axial,tipDistance-.64-axial);
vAge=age;vRoute=route;vDissolve=clamp((age-1.10)/.75,0.0,1.0);vSeed=aLink.w;vRingUv=uv;
vAlive=step(0.0,age)*(1.0-step(1.85,age));
gl_Position=projectionMatrix*view;
}`,H=`
#ifndef GC_ARROW
varying vec2 vChainClip;
#endif
uniform vec3 uColor;
uniform float uTextureDensity;
varying vec3 vNormal,vViewPosition,vLocal;varying vec2 vRingUv;
varying float vAge,vRoute,vDissolve,vAlive,vSeed;
#ifdef GC_SPRITE
varying vec2 vSpritePlane;varying vec2 vSpriteHeading;varying float vSpriteWidth;
#endif
#ifdef GC_ARROW
varying float vSourceDistance;varying vec3 vArrowSurface;
#endif
float gcHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float gcLiquidHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float gcLiquidNoise(vec3 p){
vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
return mix(mix(mix(gcLiquidHash(i),gcLiquidHash(i+vec3(1,0,0)),f.x),mix(gcLiquidHash(i+vec3(0,1,0)),gcLiquidHash(i+vec3(1,1,0)),f.x),f.y),
mix(mix(gcLiquidHash(i+vec3(0,0,1)),gcLiquidHash(i+vec3(1,0,1)),f.x),mix(gcLiquidHash(i+vec3(0,1,1)),gcLiquidHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
void main(){
if(vAlive<.5||vLocal.y<0.0)discard;
#ifndef GC_ARROW
if(min(vChainClip.x,vChainClip.y)<0.0)discard;
#endif
vec2 ringUv=vRingUv;vec3 surfaceNormal=vNormal;float spriteHalo=1.0;
#ifdef GC_SPRITE
vec2 ellipse=vSpritePlane/vec2(.095,.17);
float ellipseRadius=length(ellipse);
vec2 radial=ellipse/max(ellipseRadius,.00001);
float tubeDistance=(ellipseRadius-1.0)/max(length(radial/vec2(.095,.17)),.00001);
float tube=clamp(tubeDistance/.031,-1.0,1.0);
#ifdef GC_HALO
if(abs(tubeDistance)<.031||abs(tubeDistance)>.054)discard;
spriteHalo=1.0-smoothstep(.031,.054,abs(tubeDistance));
#else
if(abs(tubeDistance)>.031)discard;
#endif
ringUv=vec2(fract(atan(ellipse.y,ellipse.x)/6.283185),acos(tube)/6.283185);
vec2 radialNormal=normalize(radial/vec2(.095*vSpriteWidth,.17));
vec2 lateral=vec2(vSpriteHeading.y,-vSpriteHeading.x);
surfaceNormal=vec3((lateral*radialNormal.x+vSpriteHeading*radialNormal.y)*tube,sqrt(max(0.0,1.0-tube*tube)));
#endif
#ifdef GC_ARROW
if(vSourceDistance<0.0)discard;
#endif
float grain=gcHash(floor(ringUv*vec2(24.0,6.0))+vSeed*83.0);
float threshold=vRoute*.78+grain*.22;
if(vDissolve>threshold)discard;
float edge=step(.001,vDissolve)*(1.0-smoothstep(0.0,.045,threshold-vDissolve));
#ifdef GC_HALO
gl_FragColor=vec4(uColor*1.10,(.035+edge*.18)*uDetail*spriteHalo);
#else
vec3 n=normalize(surfaceNormal),viewDirection=isOrthographic?vec3(0,0,1):normalize(vViewPosition),light=normalize(vec3(-.35,.8,.65));
float diffuse=clamp(dot(n,light)*.65+.35,0.0,1.0);
float shine=pow(max(0.0,dot(n,normalize(light+viewDirection))),38.0);
vec3 gold=mix(uColor*vec3(.075,.065,.025),uColor*vec3(.32,.28,.12),smoothstep(.13,.82,diffuse));
gold+=uColor*shine*.22;
#ifdef GC_ARROW
vec3 liquid=vArrowSurface*13.5*.65*uTextureDensity;
#else
vec2 angle=ringUv*6.283185;
float radius=2.2+.45*cos(angle.y);
vec3 liquid=vec3(cos(angle.x)*radius,sin(angle.x)*radius,.45*sin(angle.y))*.65*uTextureDensity;
#endif
liquid+=vec3(-vAge*.58*uTextureDensity,vSeed*3.7,vAge*.26*uTextureDensity);
vec3 warp=vec3(gcLiquidNoise(liquid*.73+vec3(0,0,vAge*.16)),
gcLiquidNoise(liquid*.73+vec3(13.7,5.2,-vAge*.19)),gcLiquidNoise(liquid*.73+vec3(2.4,19.1,8.3)));
float field=gcLiquidNoise(liquid+warp*2.1)*.88+gcLiquidNoise(liquid*2.07+warp)*.12;
float stream=pow(.5+.5*sin(field*36.0),5.0);
float filament=pow(.5+.5*sin(field*72.0+warp.x*2.0),12.0);
float water=(stream*1.38+filament*.34)*(.6+.4*diffuse)*min(uDetail,1.4);
gold+=uColor*vec3(.90,.80,.40)*water;
float impact=exp(-max(0.0,vAge-.35)*18.0)*step(.35,vAge);
gold+=uColor*impact*.08;
gold+=mix(uColor,vec3(1.0,.97,.85),.4)*edge*.85*min(uDetail,1.3);
gl_FragColor=vec4(gold,1.0);
#endif
${M}
}`,Ae=x(H,Be,{},!1);Ae.transparent=!1,Ae.depthWrite=!0,Ae.side=e.FrontSide,Ae.userData.ownLifecycle=!0;const be=B(Me,Ae,1);be.name="golden-chain-body";const ce=x(H,Be,{},!0,{GC_HALO:1});ce.side=e.BackSide,ce.userData.ownLifecycle=!0;const oe=B(Me,ce,2);oe.name="golden-chain-halo";const xe=x(H,Be,{},!1,{GC_SPRITE:1});xe.transparent=!1,xe.depthWrite=!0,xe.side=e.FrontSide,xe.userData.ownLifecycle=!0;const F=x(H,Be,{},!0,{GC_SPRITE:1,GC_HALO:1});F.side=e.FrontSide,F.userData.ownLifecycle=!0;const fe=(new e.PlaneGeometry(2,2),void 0),Z=`attribute vec3 aStart,aEnd;attribute vec2 aTime;uniform float uTime;
varying vec2 vRipple;varying float vAge,vFade,vSeed;
void main(){
float age=uTime-aTime.x,localAge=age;
vFade=smoothstep(0.0,.085,localAge)*(1.0-smoothstep(1.10,1.55,age));
float open=1.0-pow(1.0-clamp(localAge/.16,0.0,1.0),3.0);
float radius=.82*(.45+.55*open);
vec3 forward=normalize(aEnd-aStart),right=normalize(cross(forward,vec3(0,1,0))),side=normalize(cross(right,forward));
vec3 across=right,up=side,center=aStart;
float extent=1.0;
#ifdef GC_RIPPLE_GLOW
extent=1.9;
vec3 planeNormal=normalize(cross(across,up));
vec3 viewNormal=mat3(modelViewMatrix)*planeNormal;
vec3 viewCenter=(modelViewMatrix*vec4(center*uSize,1.0)).xyz;
center+=planeNormal*.004*sign(dot(viewNormal,-viewCenter));
#endif
#ifdef GC_RIPPLE_FEATHER
extent=1.2;
#endif
radius*=mix(.48,1.0,sqrt(smoothstep(0.0,.085,localAge)));
vec3 p=center+(across*position.x+up*position.y)*radius*extent;
vRipple=position.xy*extent;vAge=localAge;vSeed=aTime.y;
gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
}`,O=`
float grHash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float grNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
return mix(mix(grHash(i),grHash(i+vec2(1,0)),f.x),mix(grHash(i+vec2(0,1)),grHash(i+vec2(1,1)),f.x),f.y);}
`,J=`uniform vec3 uColor;${O}
varying vec2 vRipple;varying float vAge,vFade,vSeed;
void main(){
if(vFade<=0.0)discard;
vec2 q=vRipple,drift=vec2(vAge*.23,-vAge*.17)+vSeed*17.0;
float r=length(q),flow=grNoise(q*7.0+drift),fine=grNoise(q*23.0-drift*.8);
float warped=r+(flow-.5)*.045+(fine-.5)*.012;
float phase=warped*52.0-vAge*8.5+sin(atan(q.y,q.x)*2.0+r*13.0-vAge*1.7)*.3;
float crest=pow(.5+.5*cos(phase),5.5);
float softCrest=pow(.5+.5*cos(phase),1.6);
float threads=pow(.5+.5*cos(warped*91.0-vAge*6.4+flow*3.0),14.0);
float broken=smoothstep(.18,.80,grNoise(q*vec2(11.0,16.0)+drift*.45));
float edge=.64+(flow-.5)*.025;
float alpha=1.0;
#ifdef GC_RIPPLE_FEATHER
if((vAge<=1.10&&r<edge-.005)||r>1.16)discard;
alpha=(1.0-smoothstep(edge,1.16,r))*(vAge>1.10?vFade:1.0);
#else
if(r>edge||vAge>1.10)discard;
#endif
vec2 hot=(q+vec2(.075,-.02))*vec2(1.7,1.0);
float core=exp(-dot(hot,hot)*26.0);
float reflection=exp(-pow((q.x+.10)*8.0,2.0)-pow(q.y*2.4,2.0))*.35;
vec3 trough=uColor*vec3(.40,.43,.48)*(.75+flow*.5);
vec3 waveColor=mix(uColor,vec3(1.0,.94,.73),.72);
float waves=(crest*1.02+softCrest*.22+threads*.14*min(uDetail,1.4))*(.18+broken*.82);
vec3 gold=trough+waveColor*waves;
gold+=vec3(1.0,.96,.79)*(core*4.0+reflection*1.4);
gl_FragColor=vec4(gold*(.8+.2*vFade),alpha);${M}
}`,N=x(J,Z,{},!1);N.transparent=!1,N.depthWrite=!0,N.userData.ownLifecycle=!0;const j=x(`uniform vec3 uColor;${O}
varying vec2 vRipple;varying float vAge,vFade,vSeed;
void main(){
float r=length(vRipple);if(vFade<=0.0||r>=1.9)discard;
float mist=grNoise(vRipple*4.2+vec2(vAge*.17,-vAge*.13)+vSeed*11.0);
float haze=.7+.3*mist;
float bloom=exp(-r*r*1.05)*.54+exp(-r*r*5.0)*.18;
float bloomSpread=.22+.78*smoothstep(.28,1.10,r);
float alpha=bloom*haze*bloomSpread*(1.0-smoothstep(1.35,1.9,r))*vFade*(.8+.2*min(uDetail,1.5));
if(alpha<.002)discard;
vec3 color=mix(uColor,vec3(1.0,.88,.55),.25)*1.8;
gl_FragColor=vec4(color,alpha);${M}
}`,Z,{},!0,{GC_RIPPLE_GLOW:1});j.userData.ownLifecycle=!0;const pe=[];function ze(){}const L=void 0,ye=`
vec2 gcCrackPoint(vec2 q,float seed){
float radius=length(q),angle=seed*6.283185;
q*=.88+.12*sin((radius>0.0?atan(q.y,q.x):0.0)*3.0+seed*37.0+radius*4.0);
return mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;
}
`,ue=x(`uniform vec3 uColor;varying vec2 vCrack;varying float vAge;
void main(){
float reveal=smoothstep(vCrack.y*.15,vCrack.y*.15+.03,vAge-.35);
float fade=1.0-smoothstep(3.05,3.35,vAge); 
float edge=1.0-smoothstep(.72,1.0,abs(vCrack.x));
float alpha=reveal*fade*edge;if(alpha<.004)discard;
float core=1.0-smoothstep(.08,.72,abs(vCrack.x));
vec3 color=mix(uColor*vec3(1.0,.72,.12),mix(uColor,vec3(1.0,.92,.44),.35)*1.5,core);
gl_FragColor=vec4(color,alpha);${M}
}`,`${ye}attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;varying vec2 vCrack;varying float vAge;
void main(){
vec2 q=gcCrackPoint(position.xz,aTime.y);
vec3 p=aEnd+vec3(q.x,position.y,q.y);vCrack=uv;vAge=uTime-aTime.x;
gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
}`,{},!1);ue.userData.ownLifecycle=!0;const Ue=B(L,ue,0);Ue.name="golden-chain-ground-cracks";const Ee=`${E}
attribute vec4 seed;attribute float aArrow;attribute vec3 aStart,aEnd;attribute vec2 aTime;
uniform float uTime;varying vec2 vUv;varying float vFade,vHeat,vGround;
void main(){
vec3 delta=aEnd-aStart;float span=length(delta);
vec3 axis=delta/span,right=normalize(cross(axis,vec3(0,1,0))),side=normalize(cross(right,axis));
float settledTip=gcTipDistance(1.10,span),tail=settledTip-.64;
float distance=mix(tail*(.02+seed.y*.96),settledTip-.64+seed.y*.30,aArrow);
float route=clamp(distance/span,0.0,1.0);
float age=uTime-aTime.x-1.10-(route*.78+seed.z*.22)*.75;
float angle=seed.w*6.28318;vec3 radial=right*cos(angle)+side*sin(angle);
vec3 velocity=radial*(.7+seed.z*.7)+vec3(0,.45+seed.w*.5,0);
float drift=max(age,0.0);
vec3 p=aStart+axis*distance+radial*mix(.105,.22*(1.0-seed.y*.47),aArrow)+velocity*drift;
p.y-=1.4*drift*drift;vGround=p.y;
float scale=(.085+seed.w*.065)*(1.0-smoothstep(.12,.35,age));
vFade=step(0.0,age)*(1.0-smoothstep(.08,.35,age));vHeat=1.0-clamp(age/.35,0.0,1.0);
vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
float spin=seed.x*6.28318+drift*(seed.z-.5)*15.0;
vec2 direction=vec2(cos(spin),sin(spin));
float parentScale=length(modelViewMatrix[0].xyz);
vec2 offset=(direction*position.x*1.5+vec2(-direction.y,direction.x)*position.y*.58)*scale;
vec3 localOffset=vec3(dot(normalMatrix[0],vec3(offset,0)),dot(normalMatrix[1],vec3(offset,0)),dot(normalMatrix[2],vec3(offset,0)))*parentScale;
vGround+=localOffset.y;
view.xy+=offset*uSize*parentScale;vUv=uv;gl_Position=projectionMatrix*view;
}`,Je=`uniform vec3 uColor;varying vec2 vUv;varying float vFade,vHeat,vGround;
void main(){
if(vGround<0.0)discard;
vec2 q=vUv*2.0-1.0;
float edge=max(max(-q.y-.55,q.x*.92+q.y*.5-.30),-q.x*.75+q.y*.55-.34);
float chip=1.0-smoothstep(-.045,.025,edge);
float halo=exp(-pow(max(edge,0.0)*9.0,2.0))*.27*(1.0-smoothstep(.45,1.0,length(q)));
float alpha=(chip*.85+halo)*vFade*min(1.0,uDetail);if(alpha<.004)discard;
vec3 gold=uColor*(.85+vUv.y*.7)+vec3(.45,.34,.10)*exp(-abs(edge)*60.0)*vHeat;
gl_FragColor=vec4(gold,alpha);${M}}`,Ze=x(Je,Ee,{},!0);Ze.userData.ownLifecycle=!0;const He=z(new e.PlaneGeometry(1,1),h,.5,Ze,4);He.name="golden-chain-dissolve-motes";const Fe=B(fe,N,2);Fe.name="golden-chain-endpoint-ripples";const et=B(fe,j,3);et.name="golden-chain-endpoint-bloom";const _e=new e.ConeGeometry(.22,.64,4,1),tt=_e.toNonIndexed();_e.dispose(),tt.computeVertexNormals();const nt=void 0,X=x(H,`${E}
attribute vec3 aStart,aEnd;attribute vec2 aTime;uniform float uTime;
varying vec3 vNormal,vViewPosition,vLocal,vArrowSurface;varying vec2 vRingUv;
varying float vAge,vRoute,vDissolve,vAlive,vSeed,vSourceDistance;
void main(){
float age=uTime-aTime.x;
vec3 delta=aEnd-aStart;float span=length(delta);vec3 forward=delta/span;
vec3 right=normalize(cross(forward,vec3(0,1,0))),side=normalize(cross(right,forward));
vec3 local=aStart+forward*(gcTipDistance(age,span)-.32+position.y)+right*position.x+side*position.z;
vLocal=local;vNormal=normalize(normalMatrix*(forward*normal.y+right*normal.x+side*normal.z));
vec4 view=modelViewMatrix*vec4(local*uSize,1.0);vViewPosition=-view.xyz;
vArrowSurface=position;vRingUv=uv;vAge=age;vRoute=clamp(dot(local-aStart,forward)/span,0.0,1.0);vDissolve=clamp((age-1.10)/.75,0.0,1.0);vSeed=aTime.y;
vSourceDistance=gcTipDistance(age,span)-.32+position.y;
vAlive=step(0.0,age)*(1.0-step(1.85,age));
gl_Position=projectionMatrix*view;
}`,{},!1,{GC_ARROW:1});X.transparent=!1,X.depthWrite=!0,X.side=e.FrontSide,X.userData.ownLifecycle=!0;const at=B(nt,X,1);at.name="golden-chain-arrowheads";const rt=x(J,Z,{},!1,{GC_RIPPLE_FEATHER:1});rt.userData.ownLifecycle=!0;const ie=B(fe,rt,2);ie.name="golden-chain-endpoint-feather";const he=x(Je,`${ye}
attribute vec4 seed;attribute vec3 aEnd,aCrackA,aCrackB;attribute vec2 aTime;uniform float uTime;
varying vec2 vUv;varying float vFade,vHeat,vGround;
void main(){
float along=.15+seed.x*.70;
vec2 q=mix(gcCrackPoint(aCrackA.xy,aTime.y),gcCrackPoint(aCrackB.xy,aTime.y),along);
float reveal=mix(aCrackA.z,aCrackB.z,along)*.15+.03;
float contactAge=uTime-aTime.x-.35;
float delay=reveal+seed.z*.42,elapsed=contactAge-delay;
float cycle=min(floor(max(elapsed,0.0)/1.95),floor((3.0-delay-.0001)/1.95));
float age=elapsed-cycle*1.95,drift=max(age,0.0);
float angle=seed.w*6.283185;
vec3 p=aEnd+vec3(q.x,.012,q.y)+vec3(cos(angle)*.14,(.48+seed.y*.38)*2.0,sin(angle)*.14)*drift*.25;
p.y+=.13*drift*drift*2.0*.25;
vFade=step(0.0,elapsed)*smoothstep(0.0,.105,age)*(1.0-smoothstep(1.6,1.95,age));
vHeat=1.0;
float scale=.035+seed.y*.045,spin=angle+drift*(seed.x-.5)*5.0;
vec2 direction=vec2(cos(spin),sin(spin));
vec2 offset=(direction*position.x*1.5+vec2(-direction.y,direction.x)*position.y*.58)*scale;
float parentScale=length(modelViewMatrix[0].xyz);
vec3 localOffset=vec3(dot(normalMatrix[0],vec3(offset,0)),dot(normalMatrix[1],vec3(offset,0)),dot(normalMatrix[2],vec3(offset,0)))*parentScale;
vGround=p.y+localOffset.y;vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
view.xy+=offset*uSize*parentScale;vUv=uv;gl_Position=projectionMatrix*view;
}`,{},!0);he.userData.ownLifecycle=!0;const Ye=Math.round(h*.3)*8,de=z(new e.PlaneGeometry(1,1),Ye,.3,he,4);de.geometry.userData.goldenChainCrackChips=!0,de.name="golden-chain-crack-chips";for(const re of["aCrackA","aCrackB"])de.geometry.setAttribute(re,new e.InstancedBufferAttribute(new Float32Array(Ye*3),3));for(let re=0;re<Ye;re++){const Ie=pe[Math.min(pe.length-1,Math.floor(de.geometry.attributes.seed.getY(re)*pe.length))];de.geometry.attributes.aCrackA.setXYZ(re,Ie.a[0],Ie.a[1],Ie.r0),de.geometry.attributes.aCrackB.setXYZ(re,Ie.b[0],Ie.b[1],Ie.r1)}const Ke=[],st=[],U=[];for(const re of pe)for(const Ie of[[-1,-1],[1,-1],[-1,1],[-1,1],[1,-1],[1,1]])Ke.push(Ie[0],Ie[1],0),st.push(re.a[0],re.a[1],re.r0),U.push(re.b[0],re.b[1],re.r1);const I=new e.BufferGeometry;I.setAttribute("position",new e.Float32BufferAttribute(Ke,3)),I.setAttribute("aCrackA",new e.Float32BufferAttribute(st,3)),I.setAttribute("aCrackB",new e.Float32BufferAttribute(U,3));const ne=void 0,Ce=x(`uniform float uCrackBloom,uCrackBloomSpread;uniform vec3 uColor;varying vec2 vGlow;varying vec2 vReveal;
varying float vAge,vLength;
void main(){
float along=clamp((vGlow.x+vLength*.5)/max(vLength,.0001),0.0,1.0);
float progress=mix(vReveal.x,vReveal.y,along);
float reveal=smoothstep(progress*.15,progress*.15+.03,vAge-.35);
float fade=1.0-smoothstep(3.05,3.35,vAge); 
float distance=length(vec2(max(abs(vGlow.x)-vLength*.5,0.0),vGlow.y))/uCrackBloomSpread;
float glow=(exp(-distance*distance/ .0036)*.46+exp(-distance*distance/ .0144)*.24);
float alpha=glow*(1.0-smoothstep(.13,.20,distance))*reveal*fade*uCrackBloom;
if(alpha<.001)discard;
gl_FragColor=vec4(uColor*vec3(2.3,1.8,.65),alpha);${M}
}`,`${ye}
attribute vec3 aEnd,aCrackA,aCrackB;attribute vec2 aTime;uniform float uTime,uCrackBloomSpread;
varying vec2 vGlow,vReveal;varying float vAge,vLength;
void main(){
vec2 a=gcCrackPoint(aCrackA.xy,aTime.y),b=gcCrackPoint(aCrackB.xy,aTime.y),delta=b-a;
float lengthAB=length(delta);vec2 direction=delta/max(lengthAB,.0001),across=vec2(-direction.y,direction.x);
float reach=.20*uCrackBloomSpread;
vGlow=position.xy*vec2(lengthAB*.5+reach,reach);vLength=lengthAB;vReveal=vec2(aCrackA.z,aCrackB.z);vAge=uTime-aTime.x;
vec2 q=(a+b)*.5+direction*vGlow.x+across*vGlow.y;
vec3 p=aEnd+vec3(q.x,.014,q.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
}`,{},!0);Ce.userData.ownLifecycle=!0;const Xe=B(ne,Ce,-1);Xe.name="golden-chain-crack-bloom",He.geometry.setAttribute("aArrow",new e.InstancedBufferAttribute(new Float32Array(h),1));const Qe=x(Je.replace("gl_FragColor=vec4(gold,alpha);","float facet=smoothstep(-.025,.025,q.x+q.y*.32); gold=uColor*mix(.38,1.55,facet)+uColor*.35*vHeat*exp(-abs(edge)*40.0); gl_FragColor=vec4(gold,alpha);"),`
attribute vec4 seed;attribute vec3 aEnd;attribute vec2 aTime;
uniform float uTime;varying vec2 vUv;varying float vFade,vHeat,vGround;
void main(){
float age=uTime-aTime.x-.35-seed.w*.025,t=max(age,0.0);
float angle=seed.x*6.283185,apex=mix(.30,.50,seed.y),gravity=12.0;
float vy=sqrt(2.0*gravity*apex),land=(vy+sqrt(vy*vy+2.0*gravity*.025))/gravity;
float radius=mix(.60,1.30,seed.z),progress=(1.0-exp(-3.0*t))/(1.0-exp(-3.0*land));
vec3 p=aEnd+vec3(cos(angle)*radius*progress,.025+vy*t-.5*gravity*t*t,sin(angle)*radius*progress);
vFade=step(0.0,age)*(1.0-smoothstep(land-.07,land,age))*(1.0-step(.65,age));
vHeat=1.0-clamp(t/.30,0.0,1.0);vUv=uv;
float spin=angle+t*mix(8.0,17.0,seed.z),flip=mix(.4,1.0,abs(cos(t*11.0+angle)));
float scale=mix(.04,.08,seed.y)/.58;
vec2 direction=vec2(cos(spin),sin(spin));
vec2 offset=(direction*position.y+vec2(-direction.y,direction.x)*position.x*.72*flip)*scale;
float parentScale=length(modelViewMatrix[0].xyz);
vec3 localOffset=vec3(dot(normalMatrix[0],vec3(offset,0)),dot(normalMatrix[1],vec3(offset,0)),dot(normalMatrix[2],vec3(offset,0)))*parentScale;
vGround=p.y+localOffset.y;vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
view.xy+=offset*uSize*parentScale;gl_Position=projectionMatrix*view;
}`,{},!1);Qe.userData.ownLifecycle=!0;const $e=z(new e.PlaneGeometry(1,1),P*24,0,Qe,4);$e.name="golden-chain-impact-chips",$e.geometry.userData.goldenChainImpactChips=!0;const ke=[He.geometry,de.geometry,$e.geometry];for(const re of ke){const Ie=re.attributes.seed.count;re.setAttribute("aStart",new e.InstancedBufferAttribute(new Float32Array(Ie*3),3)),re.setAttribute("aEnd",new e.InstancedBufferAttribute(new Float32Array(Ie*3),3)),re.setAttribute("aTime",new e.InstancedBufferAttribute(new Float32Array(Ie*2),2))}function je(re,Ie,pt){}function Re(re){}let We=-1,Oe=-1;function ot(){}let lt;function ct(){}return K.push(ct),!0}const Y=Object.freeze({duration:6.5,defaultQuantity:64,maxQuantity:128,radius:3,height:6.5,rainStart:1.17,flight:.085,landingSparkLife:.29,hold:2.5,dissolve:.7,detonateAt:5.125,sigilRelease:.52,burstLife:.85,shardLife:.975,spreadWindow:1.43,groundHold:3,groundFade:.4,arrowLength:1.24,arrowHeadLength:.34*(2/3),penetration:.055}),ee=e=>{const f=String(e);return f.includes(".")?f:f+".0"};function a(e){}function A(e,f,h,w,le){}function l(e,f=Y.defaultQuantity,h=1){}function s({THREE:e,spec:f,cap:h,uniforms:w,geometries:le,animated:K,mesh:B,instanced:z,shader:x,output:M}){if(f.id!=="arcane-arrow-rain")return!1;const P={uInlay:{value:new e.Color}},G=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),R=Y.maxQuantity,q=(f.seed,void 0),qe=(f.seed,void 0),Te=`
float arPenetration(float age){float t=clamp((age-${ee(Y.flight)})/0.08,0.0,1.0);return ${ee(Y.penetration)}*(1.0-pow(1.0-t,3.0));}
float arTipDistance(float age,float span){return pow(clamp(age/${ee(Y.flight)},0.0,1.0),1.6)*span+arPenetration(age);}
`;function Me(Q,C){}function te(){}const E=void 0,Be=`${Te}
attribute vec3 aStart,aEnd;attribute vec2 aTime;attribute float aPartId;uniform float uTime;
varying vec3 vNormal,vViewPosition,vLocal;varying float vAge,vAlive,vSeed,vHeat,vPart;
void main(){
float age=uTime-aTime.x;
vec3 delta=aEnd-aStart;float span=length(delta);vec3 forward=delta/span;
vec3 right=normalize(cross(forward,vec3(0.0,1.0,0.0)));
if(length(right)<0.001)right=vec3(1.0,0.0,0.0);
vec3 side=normalize(cross(right,forward));
float tip=arTipDistance(age,span);
float contactOffset=-${ee(Y.arrowHeadLength)}*forward.y;
vec3 local=aStart+forward*tip+right*position.x+forward*(-position.y)+side*position.z+vec3(0.0,contactOffset,0.0);
vLocal=local;vPart=aPartId;
vNormal=normalize(normalMatrix*(right*normal.x+forward*(-normal.y)+side*normal.z));
vec4 view=modelViewMatrix*vec4(local*uSize,1.0);vViewPosition=-view.xyz;
vAge=age;vSeed=aTime.y;
vHeat=1.0-clamp(age/${ee(Y.flight)},0.0,1.0);
vAlive=step(0.0,age);
gl_Position=projectionMatrix*view;
}`,H=x(`
uniform vec3 uColor,uInlay;
varying vec3 vNormal,vViewPosition,vLocal;varying float vAge,vAlive,vSeed,vHeat,vPart;
void main(){
if(vAlive<0.5||vLocal.y<0.0)discard;
vec3 n=normalize(vNormal);
vec3 viewDirection=isOrthographic?vec3(0.0,0.0,1.0):normalize(vViewPosition);
vec3 light=normalize(vec3(-0.35,0.8,0.65));
float diffuse=clamp(dot(n,light)*0.65+0.35,0.0,1.0);
float shine=pow(max(0.0,dot(n,normalize(light+viewDirection))),38.0);
vec3 body=uColor*mix(0.20,0.76,smoothstep(0.13,0.82,diffuse));
body+=uColor*shine*0.30;
float flow=0.5+0.5*sin(vLocal.y*26.0-vAge*9.0+vSeed*6.283185);
body+=uColor*pow(flow,5.0)*0.35*min(uDetail,1.4);
float rim=pow(1.0-abs(dot(n,viewDirection)),2.0);
body+=uColor*1.2*rim*0.8;
float tipHeat=exp(-max(0.0,vLocal.y)*6.0)*vHeat;
body+=uColor*tipHeat*1.3;
float embedded=1.0-vHeat;
float pulse=0.75+0.25*sin(vAge*3.0+vSeed*6.283185);
body+=uColor*embedded*0.55*pulse;
float band=smoothstep(.31,.43,diffuse);
vec3 shaft=body*.72;
vec3 head=uInlay*(.24+.50*band+.28*rim+.34*shine+.44*vHeat);
vec3 trim=uInlay*(.42+.30*band+.18*rim+.25*shine);
body=vPart<.5?shaft:(vPart<1.5?head:trim);
gl_FragColor=vec4(body/max(.8,max(body.r,max(body.g,body.b))),1.0);
${M}
}`,Be,P,!1);H.transparent=!1,H.depthWrite=!0,H.side=e.DoubleSide,H.userData.ownLifecycle=!0;const Ae=B(E,H,1);Ae.name="arcane-arrow-bodies";const be=(new e.PlaneGeometry(1,1),void 0),ce=`${Te}
attribute vec3 aStart,aEnd;attribute vec2 aTime;uniform float uTime;
varying vec2 vUv;varying float vFade;
void main(){
float age=uTime-aTime.x;
vec3 delta=aEnd-aStart;float span=length(delta);vec3 forward=delta/span;
float tip=arTipDistance(age,span);
vec3 center=aStart+forward*tip;
vec4 view=modelViewMatrix*vec4(center*uSize,1.0);
float scale=0.34*(1.0-smoothstep(${ee(Y.flight)},${ee(Y.flight)}+0.1,age));
view.xy+=position.xy*scale*uSize*length(modelViewMatrix[0].xyz);
vUv=uv;
vFade=step(0.0,age)*(1.0-smoothstep(${ee(Y.flight)},${ee(Y.flight)}+0.1,age));
gl_Position=vFade<=0.0?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
}`,oe=x(`
uniform vec3 uInlay;varying vec2 vUv;varying float vFade;
void main(){
if(vFade<=0.0)discard;
vec2 q=vUv*2.0-1.0;float r=length(q);
float core=exp(-r*r*26.0);
float halo=exp(-r*r*6.0)*0.5;
float alpha=(core+halo)*vFade;
if(alpha<0.004)discard;
vec3 color=uInlay*(.7+.3*core);
gl_FragColor=vec4(color*2.0,alpha);
${M}
}`,ce,P,!0);oe.userData.ownLifecycle=!0;const xe=B(be,oe,3);xe.name="arcane-arrow-tip-cores";const F=(new e.PlaneGeometry(2,2),void 0),fe=`
attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;
varying vec2 vP;varying float vT,vSeed;
void main(){
float age=uTime-aTime.x-${ee(Y.flight)};
vT=clamp(age/${ee(Y.landingSparkLife)},0.0,1.0);vSeed=aTime.y;
vP=vec2(position.x,position.y*.66+.48);
vec4 view=modelViewMatrix*vec4(aEnd*uSize,1.0);
view.xy+=vP*1.05*uSize*length(modelViewMatrix[0].xyz);
gl_Position=(age<0.0||vT>=1.0)?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
}`,Z=x(`
uniform vec3 uColor,uInlay;varying vec2 vP;varying float vT,vSeed;
void main(){
float sparks=0.0;
for(int j=0;j<7;j++){
float i=float(j),h=fract(sin(i*17.17+vSeed*8.91)*4375.3);
float a=.25+(i+.55*h)*.395;
vec2 vel=vec2(cos(a),sin(a))*(.58+.36*h);
vec2 center=vel*(1.0-pow(1.0-vT,2.2));
vec2 axis=normalize(vel);
vec2 d=vP-center;float along=dot(d,axis),across=abs(dot(d,vec2(-axis.y,axis.x)));
float shape=abs(along)/.145+across/(.012+.014*h);
sparks=max(sparks,1.0-smoothstep(.68,1.08,shape));
}
float alpha=sparks*(1.0-smoothstep(.48,1.0,vT));
if(alpha<.012)discard;
gl_FragColor=vec4(mix(uColor,uInlay,.85)*1.65,alpha);
${M}
}`,fe,P,!0);Z.userData.ownLifecycle=!0;const O=B(F,Z,3);O.name="arcane-arrow-contact-sparks";function J(){}const N=void 0,j=`
vec2 arCrackPoint(vec2 q,float seed){
float radius=length(q),angle=seed*6.283185;
q*=0.88+0.12*sin((radius>0.0?atan(q.y,q.x):0.0)*3.0+seed*37.0+radius*4.0);
return mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;
}`,pe=`${j}
attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;
varying vec2 vCrack;varying float vAge;
void main(){
vec2 q=arCrackPoint(position.xz,aTime.y);
vec3 p=aEnd+vec3(q.x,position.y,q.y);
vCrack=uv;vAge=uTime-aTime.x;
gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
}`,ze=x(`
uniform vec3 uColor;varying vec2 vCrack;varying float vAge;
void main(){
float reveal=smoothstep(vCrack.y*0.15,vCrack.y*0.15+0.03,vAge-${ee(Y.flight)});
float fade=1.0-smoothstep(${ee(Y.flight)}+${ee(Y.groundHold)},${ee(Y.flight)}+${ee(Y.groundHold)}+${ee(Y.groundFade)},vAge);
float edge=1.0-smoothstep(0.72,1.0,abs(vCrack.x));
float alpha=reveal*fade*edge;
if(alpha<0.004)discard;
float core=1.0-smoothstep(0.08,0.72,abs(vCrack.x));
vec3 color=uColor*mix(.75,1.5,core);
gl_FragColor=vec4(color,alpha);
${M}
}`,pe,{},!0);ze.userData.ownLifecycle=!0;const L=B(N,ze,0);L.name="arcane-arrow-ground-cracks";const ye=`${j}
attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;
varying vec2 vGlow;varying float vAge;
void main(){
vec2 q=arCrackPoint(position.xz*1.6,aTime.y);
vec3 p=aEnd+vec3(q.x,0.014,q.y);
vGlow=uv;vAge=uTime-aTime.x;
gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
}`,ue=x(`
uniform vec3 uColor;varying vec2 vGlow;varying float vAge;
void main(){
float reveal=smoothstep(vGlow.y*0.15,vGlow.y*0.15+0.03,vAge-${ee(Y.flight)});
float fade=1.0-smoothstep(${ee(Y.flight)}+${ee(Y.groundHold)},${ee(Y.flight)}+${ee(Y.groundHold)}+${ee(Y.groundFade)},vAge);
float band=exp(-pow(abs(vGlow.x)*2.2,2.0));
float alpha=band*reveal*fade*0.35*min(uDetail,1.5);
if(alpha<0.002)discard;
gl_FragColor=vec4(uColor*1.65,alpha);
${M}
}`,ye,{},!0);ue.userData.ownLifecycle=!0;const Ue=B(N,ue,-1);Ue.name="arcane-arrow-crack-glow";const Ee=(new e.PlaneGeometry(1,1),void 0),Je=`
attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;
varying vec2 vUv;varying float vFade;
void main(){
float age=uTime-aTime.x-${ee(Y.flight)};
float appear=smoothstep(0.0,0.08,age);
float fade=1.0-smoothstep(${ee(Y.hold)}+${ee(Y.dissolve)}+0.6,${ee(Y.hold)}+${ee(Y.dissolve)}+1.0,age);
vec3 p=aEnd+vec3(0.0,0.02,0.0);
vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
float scale=0.30;
view.xy+=position.xy*scale*uSize*length(modelViewMatrix[0].xyz);
vUv=uv;vFade=appear*fade;
gl_Position=vFade<=0.0?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
}`,Ze=x(`
uniform vec3 uColor;varying vec2 vUv;varying float vFade;
void main(){
if(vFade<=0.0)discard;
vec2 q=vUv*2.0-1.0;float r=length(q);
float core=exp(-r*r*20.0);
float halo=exp(-r*r*5.0)*0.4;
float alpha=(core+halo)*vFade*0.8;
if(alpha<0.004)discard;
vec3 color=uColor*(.7+.3*core);
gl_FragColor=vec4(color*1.3,alpha);
${M}
}`,Je,{},!0);Ze.userData.ownLifecycle=!0;const He=B(Ee,Ze,0);He.name="arcane-arrow-socket-glow";const Fe=`
attribute vec4 seed;attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;
varying vec2 vUv;varying float vFade;
void main(){
float contact=uTime-aTime.x-${ee(Y.flight)};
float delay=seed.z*0.5;
float life=1.4;
float elapsed=contact-delay;
float cycle=floor(max(elapsed,0.0)/life);
float age=elapsed-cycle*life;
float drift=max(age,0.0);
float angle=seed.w*6.283185;
vec3 p=aEnd+vec3(cos(angle)*0.12,0.05+drift*(0.5+seed.y*0.4),sin(angle)*0.12);
vFade=step(0.0,elapsed)*smoothstep(0.0,0.15,age)*(1.0-smoothstep(1.0,1.4,age));
float scale=0.05+seed.y*0.04;
vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
view.xy+=position.xy*scale*uSize*length(modelViewMatrix[0].xyz);
vUv=uv;gl_Position=vFade<=0.0?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
}`,et=x(`
uniform vec3 uColor;varying vec2 vUv;varying float vFade;
void main(){
if(vFade<=0.0)discard;
vec2 q=vUv*2.0-1.0;float r=length(q);
float alpha=exp(-r*r*8.0)*vFade*min(uDetail,1.4);
if(alpha<0.004)discard;
gl_FragColor=vec4(uColor*1.4,alpha);
${M}
}`,Fe,{},!0);et.userData.ownLifecycle=!0;const _e=z(new e.PlaneGeometry(1,1),h,.5,et,4);_e.name="arcane-arrow-rising-motes";const tt=`
attribute vec4 seed;attribute vec3 aStart,aEnd;attribute vec2 aTime;uniform float uTime;
varying vec2 vUv;varying float vFade;
void main(){
float age=uTime-aTime.x-seed.z*0.3;
vec3 delta=aEnd-aStart;float span=length(delta);vec3 forward=delta/span;
vec3 right=normalize(cross(forward,vec3(0.0,1.0,0.0)));
if(length(right)<0.001)right=vec3(1.0,0.0,0.0);
vec3 side=normalize(cross(right,forward));
float travel=pow(clamp(age/${ee(Y.flight)},0.0,1.0),1.6);
float offset=(seed.y-0.5)*0.3;
vec3 center=aStart+forward*(travel*span)+right*offset+side*(seed.w-0.5)*0.3;
vec4 view=modelViewMatrix*vec4(center*uSize,1.0);
vec3 dirView=mat3(modelViewMatrix)*forward;
vec2 heading=length(dirView.xy)>0.0001?normalize(dirView.xy):vec2(0.0,1.0);
vec2 lateral=vec2(heading.y,-heading.x);
float scale=0.16;
view.xy+=(lateral*position.x*0.3+heading*position.y)*scale*uSize*length(modelViewMatrix[0].xyz);
vUv=uv;
vFade=step(0.0,age)*(1.0-smoothstep(${ee(Y.flight)}*0.7,${ee(Y.flight)},age));
gl_Position=vFade<=0.0?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
}`,nt=x(`
uniform vec3 uColor;varying vec2 vUv;varying float vFade;
void main(){
if(vFade<=0.0)discard;
float across=abs(vUv.x*2.0-1.0);
float along=1.0-vUv.y;
float alpha=exp(-across*across*14.0)*pow(along,1.5)*vFade*min(uDetail,1.4);
if(alpha<0.004)discard;
gl_FragColor=vec4(uColor*(.8+.2*along)*1.4,alpha);
${M}
}`,tt,{},!0);nt.userData.ownLifecycle=!0;const X=z(new e.PlaneGeometry(1,1),h,.3,nt,4);X.name="arcane-arrow-falling-sparks";const at=new e.InstancedBufferGeometry().copy(new e.PlaneGeometry(2,2));at.setAttribute("aCardinal",new e.InstancedBufferAttribute(new Float32Array([1,0,-1,0,0,1,0,-1]),2));const rt={value:0},ie=`
uniform float uTime,uFusionClock;attribute vec2 aCardinal;
varying vec2 vUv;varying float vFade;
void main(){
float approach=1.0-smoothstep(.05,.78,uFusionClock);
float radius=3.65*1.23*mix(.30,1.0,smoothstep(.55,1.0,uFusionClock));
float release=smoothstep(${ee(Y.detonateAt)},${ee(Y.detonateAt+Y.sigilRelease)},uTime);
vec2 xz=aCardinal*3.10*approach+position.xy*radius*(1.0+.38*release);
float secondary=smoothstep(0.0,.25,approach);
vFade=(1.0-release)*(aCardinal.x>.5?1.0:secondary);
vUv=position.xy;
gl_Position=projectionMatrix*modelViewMatrix*vec4(vec3(xz.x,.015,xz.y)*uSize,1.0);
}`,he=x(`
uniform vec3 uColor,uInlay;uniform float uTime;varying vec2 vUv;varying float vFade;
float segment(vec2 p,vec2 a,vec2 b){
vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.0,1.0));
}
float crest(vec2 uv){
vec2 f=abs(uv);
vec2 k=vec2(max(f.x,f.y),min(f.x,f.y));
float hub=abs(k.x+k.y-.120)*.7071-.011;
float blade=max(max((.124-k.x)*.62+k.y*.78,
(k.x-.444)*.19+k.y*.98),-k.x);
float slit=max((.177-k.x)*.45+k.y*.89,(k.x-.348)*.14+k.y*.99);
blade=max(blade,-slit);
float arc=max(abs(length(k)-.274)-.008,max(.078-k.y,k.y-.154));
float shard=abs(k.x+k.y-.316)+2.8*(k.x-k.y)-.052;
return min(min(hub,blade),min(arc,shard));
}
void main(){
float r=length(vUv);
if(r>0.997)discard;
float d,accent;
if(r<0.50){
d=crest(vUv);accent=1.0;
}else{
float a=atan(vUv.y,vUv.x), turn=6.2831853;
d=min(abs(r-.706)-.006,abs(r-.814)-.009);
d=min(d,abs(r-.864)-.006);
d=min(d,abs(r-(.757+.029*sin(12.0*a)))-.004);
d=min(d,abs(r-(.757-.029*sin(12.0*a)))-.004);
float glyphAngle=mod(a+turn/96.0,turn/48.0)-turn/96.0;
vec2 g=vec2(r*sin(glyphAngle),r-.838);
d=min(d,segment(g,vec2(-.022,-.013),vec2(.002,.012))-.0045);
d=min(d,segment(g,vec2(.002,.012),vec2(.021,-.002))-.0045);
float sector=floor(a/(turn/16.0)+.5);
float phi=a-sector*(turn/16.0);
float major=1.0-step(.1,mod(sector,4.0));
float medium=1.0-step(.1,mod(sector,2.0));
vec2 k=vec2(r*cos(phi),abs(r*sin(phi)));
float tip=.882+.045*medium+.058*major, root=.707-.063*medium-.095*major;
float crown=segment(k,vec2(root,0),vec2(.777,.052+.022*major));
crown=min(crown,segment(k,vec2(.777,.052+.022*major),vec2(tip,0)));
crown=min(crown,segment(k,vec2(root+.048,0),vec2(.795,.029)));
crown=min(crown,segment(k,vec2(.795,.029),vec2(tip-.035,0)));
float barb=segment(k,vec2(.78,.039),vec2(.852,.075));
barb=min(barb,segment(k,vec2(.852,.075),vec2(.818,.021)));
crown=min(crown,barb+.10*(1.0-medium))-.009;
float ornament=1.0-smoothstep(0.0,.022,crown);
d=min(d,crown);
accent=ornament*major;
}
float aa=max(.001,.52*fwidth(d)),ink=1.0-smoothstep(-aa,aa,d);
float glow=.30*exp(-max(d,0.0)*100.0);
vec3 tint=mix(uColor*.78,uInlay,accent);
float alpha=max(ink,glow)*vFade*min(uDetail,1.4);
if(alpha<.005)discard;
gl_FragColor=vec4(tint*(.90+.10*ink),alpha);
${M}
}`,ie,{...P,uFusionClock:rt},!0);he.userData.ownLifecycle=!0;const Ye=B(at,he,0);Ye.name="arcane-arrow-casting-sigil";const de=x(`
uniform vec3 uColor;varying vec2 vUv;varying float vFade;
void main(){
if(vFade<=0.0)discard;
vec2 q=vUv*2.0-1.0;float r=length(q);
float alpha=exp(-r*r*7.0)*vFade*0.5*min(uDetail,1.4);
if(alpha<0.004)discard;
gl_FragColor=vec4(uColor*1.2,alpha);
${M}
}`,`
attribute vec4 seed;uniform float uTime;
varying vec2 vUv;varying float vFade;
void main(){
float angle=seed.x*6.283185+uTime*0.1;
float radius=0.5+seed.y*2.8;
float y=0.3+seed.z*4.5+sin(uTime*0.5+seed.w*6.283185)*0.2;
vec3 p=vec3(cos(angle)*radius,y,sin(angle)*radius);
float appear=smoothstep(0.0,0.4,uTime);
float fade=1.0-smoothstep(3.6,4.4,uTime);
vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
float scale=0.04+seed.w*0.03;
view.xy+=position.xy*scale*uSize*length(modelViewMatrix[0].xyz);
vUv=uv;vFade=appear*fade*(0.4+0.6*sin(uTime*2.0+seed.x*20.0)*0.5+0.3);
gl_Position=vFade<=0.0?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
}`,{},!0);de.userData.ownLifecycle=!0;const Ke=z(new e.PlaneGeometry(1,1),h,.2,de,4);Ke.name="arcane-arrow-ambient-dust";const st=`
attribute vec4 seed;attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;
varying vec2 vUv;varying float vFade,vHeat;
void main(){
float age=uTime-${ee(Y.detonateAt)};
float t=max(age,0.0);
float angle=seed.x*6.283185;
float radius=mix(0.8,1.9,seed.y);
float progress=(1.0-exp(-3.0*t))/(1.0-exp(-3.0*0.5));
vec3 p=aEnd+vec3(cos(angle)*radius*progress,0.16+(1.7+3.0*seed.z)*t-4.0*t*t,sin(angle)*radius*progress);
vFade=step(0.0,age)*(1.0-smoothstep(0.35,0.5,age));
vHeat=1.0-clamp(t/0.3,0.0,1.0);
float scale=mix(0.09,0.20,seed.y);
float spin=angle+t*mix(8.0,17.0,seed.z);
vec2 direction=vec2(cos(spin),sin(spin));
vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
vec2 offset=(direction*position.y+vec2(-direction.y,direction.x)*position.x*0.7)*scale;
view.xy+=offset*uSize*length(modelViewMatrix[0].xyz);
vUv=uv;gl_Position=vFade<=0.0?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
}`,U={uSalvoColor:{value:new e.Color}},I=new e.Color(f.color),ne=new e.Color(-1,-1,-1),Ce={h:0,s:0,l:0};function Xe(){}const Qe=x(`
uniform vec3 uSalvoColor;varying vec2 vUv;varying float vFade,vHeat;
void main(){
if(vFade<=0.0)discard;
vec2 q=vUv*2.0-1.0;
float edge=max(max(-q.y-0.55,q.x*0.92+q.y*0.5-0.30),-q.x*0.75+q.y*0.55-0.34);
float chip=1.0-smoothstep(-0.045,0.025,edge);
float alpha=chip*0.85*vFade*min(uDetail,1.4);
if(alpha<0.004)discard;
vec3 color=mix(uSalvoColor,vec3(1.0),vHeat*smoothstep(.12,.72,vUv.y))*(0.60+0.24*vUv.y+0.16*exp(-abs(edge)*60.0)*vHeat);
gl_FragColor=vec4(color,alpha);
${M}
}`,st,U,!1);Qe.toneMapped=!1,Qe.userData.ownLifecycle=!0;const $e=z(new e.PlaneGeometry(1,1),R*8,0,Qe,4);$e.name="arcane-arrow-erosion-chips",$e.geometry.userData.arcaneArrowChips=!0;const ke=x(`
uniform vec3 uSalvoColor;varying vec2 vP;varying float vT;
void main(){
float r=length(vP);
if(r>.98)discard;
float front=.31+.62*(1.0-pow(1.0-vT,2.4));
float a=atan(vP.y,vP.x+.00001);
front+=.018*sin(6.0*a-7.0*vT)+.008*sin(13.0*a+5.0*vT);
float d=abs(r-front);
float ring=1.0-smoothstep(.009,.028,d);
float echo=1.0-smoothstep(.005,.018,abs(r-front+.080));
float gate=smoothstep(-.82,-.32,cos(5.0*a-5.8*vT)+.32*cos(9.0*a+2.7*vT));
float alpha=(ring*gate+.6*echo*smoothstep(-.4,.4,cos(12.0*a+5.0*vT))+.45*exp(-48.0*d)*gate)*(1.0-vT);
if(alpha<.005)discard;
gl_FragColor=vec4(mix(uSalvoColor,vec3(1.0),echo*(1.0-smoothstep(.03,.24,vT)))*(.68+.32*ring),clamp(alpha,0.0,1.0));
${M}
}`,`
uniform float uTime; uniform float uSpread; varying vec2 vP;varying float vT;
void main(){vP=position.xy;vT=clamp((uTime-${ee(Y.detonateAt)})/${ee(Y.burstLife)},0.0,1.0);
vec2 xz=vP*(1.8+3.2*uSpread);
gl_Position=projectionMatrix*modelViewMatrix*vec4(vec3(xz.x,.025,xz.y)*uSize,1.0);}
`,U,!1);ke.toneMapped=!1,ke.userData.ownLifecycle=!0;const je=B(new e.PlaneGeometry(2,2),ke,1);je.name="arcane-arrow-release-wave";const Re=new e.BufferGeometry,We=[],Oe=[],ot=[];for(let Q=0;Q<4;Q++){const C=Q*4;We.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0),Oe.push(Q,Q,Q,Q),ot.push(C,C+1,C+2,C,C+2,C+3)}Re.setIndex(ot),Re.setAttribute("position",new e.Float32BufferAttribute(We,3)),Re.setAttribute("aRole",new e.Float32BufferAttribute(Oe,1));const lt=void 0,ct=x(`
uniform vec3 uSalvoColor,uInlay;
varying vec2 vP;
varying float vAge,vSeed,vRole,vNeedleRelease;
void main(){
vec2 p=vP;
float t=vAge, s=vSeed, alpha; vec3 color;
if(vRole<.5){
float a=.785398+(s-.5)*.12;
vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
vec2 k=abs(q);
float longArm=k.x/.96+k.y/.105, shortArm=k.y/.81+k.x/.115;
float star=min(longArm,shortArm);
float ink=1.-smoothstep(.88,1.02,star);
float filament=1.-smoothstep(.26,.69,star);
float r=length(p);
float white=max(filament*.88,1.-smoothstep(.055,.19,r))*(1.-.73*smoothstep(.035,.17,t));
float halo=.46*exp(-11.*r*r)*(1.-smoothstep(.52,.90,r));
float bloom=.36*exp(-2.2*star);
alpha=max(ink,max(halo,bloom))*(1.-smoothstep(.21,.49,t));
color=mix(mix(uSalvoColor,uInlay,ink),vec3(1.),white);
}else{
float ember=step(2.5,vRole);
float y=p.y*.5+.5;
float plume=(.05+.72*pow(y,2.5))*(1.-smoothstep(.73,1.,y));
float needle=min(y/.70,(1.-y)/.30);
float d=abs(p.x)/max(.012,mix(needle,plume,ember));
float edge=1.-smoothstep(.65,1.1,d);
float glow=(1.-smoothstep(.4,2.6,d))*.34;
float remaining=1.-vNeedleRelease;
float fade=mix(remaining*remaining,1.-smoothstep(.48,.83+.145*s,t),ember)*smoothstep(0.,.14,y);
float spine=(1.-smoothstep(.05,.4,d))*smoothstep(.25,.88,y);
float gold=max(ember,clamp(.24+.73*y-.65*t+.25*spine,0.,1.));
color=mix(uSalvoColor,uInlay,gold);
color=mix(color,vec3(1.),spine*.60*(1.-smoothstep(.02,.3,t)));
alpha=max(edge,glow)*fade*mix(smoothstep(0.,.022,t),smoothstep(.018,.078,t),ember);
}
if(alpha<.004)discard;
gl_FragColor=vec4(color,alpha);
${M}
}`,`
attribute float aRole;attribute vec3 aEnd;attribute vec2 aTime;
uniform float uTime,uQuantity;
varying vec2 vP;varying float vAge,vSeed,vRole,vNeedleRelease;
void main(){
float t=max(0.,uTime-${ee(Y.detonateAt)}), s=aTime.y;
vNeedleRelease=clamp((t-.045)/(.40+.10*s),0.,1.);
float rim=clamp((aTime.x-${ee(Y.rainStart)})/${ee(Y.spreadWindow)},0.,1.);
vec3 center=aEnd+vec3(0.,.42,0.);
float factor=mix(1.12,.78,smoothstep(40.,128.,uQuantity));
vec2 axis=vec2(0.,1.), sz;
if(aRole<.5){
float turn=.28*clamp(t/.49,0.,1.);
axis=vec2(-sin(turn),cos(turn));
sz=vec2(mix(.73,1.02,s)*factor*(1.+.38*smoothstep(0.,.095,t)));
}else{
float a=atan(aEnd.z,aEnd.x+.00001)+(aRole<1.5?0.:aRole<2.5?(.42+.26*s):(-.47+.19*s));
float lift=aRole<1.5?.34+.44*s:aRole<2.5?.96+.60*s:.65+.7*s;
vec3 dir=vec3(cos(a),lift,sin(a));
bool spark=aRole<2.5;
float travel=(spark?1.15*(1.-exp(-10.5*t)):1.-exp(-4.2*t))*mix(.70,2.25,rim)*(.75+.45*s);
float len=mix(.40,1.40,rim)*(.75+.38*s)*(aRole<1.5?1.:aRole<2.5?.62:.15);
len*=spark?1.42*(1.-.78*vNeedleRelease):1.-.68*smoothstep(.14,.7,t);
center+=dir*(travel+.33*len);
vec2 proj=(mat3(modelViewMatrix)*dir).xy;
axis=length(proj)>.002?normalize(proj):vec2(0.,1.);
sz=vec2((spark?.095:.062)*factor,len*factor);
}
vRole=aRole;vP=position.xy;vAge=t;vSeed=s;
vec4 view=modelViewMatrix*vec4(center*uSize,1.);
view.xy+=(axis*sz.y*position.y+vec2(axis.y,-axis.x)*sz.x*position.x)*uSize*length(modelViewMatrix[0].xyz);
gl_Position=projectionMatrix*view;
}`,{...U,...P},!1);ct.toneMapped=!1,ct.userData.ownLifecycle=!0;const re=B(lt,ct,3);re.name="arcane-arrow-expiry-bursts";const Ie=[_e.geometry,X.geometry,Ke.geometry,$e.geometry];for(const Q of Ie){const C=Q.attributes.seed.count;Q.setAttribute("aStart",new e.InstancedBufferAttribute(new Float32Array(C*3),3)),Q.setAttribute("aEnd",new e.InstancedBufferAttribute(new Float32Array(C*3),3)),Q.setAttribute("aTime",new e.InstancedBufferAttribute(new Float32Array(C*2),2))}function pt(Q,C,ae){}function yt(Q){}let Mt=1/0,wt=0,_=-1,$=-1;function De(){}const Se=[{key:"bodies",mesh:Ae,zh:"\u80FD\u91CF\u7BAD\u5BE6\u9AD4",en:"Energy arrow bodies",desc:"\u7D2B\u8272\u7BAD\u8EAB\u3001\u91D1\u9EC3\u7BAD\u982D\u8207\u4E09\u7247\u5C3E\u7FFC\uFF1B\u6DFA\u63D2\u5730\u9762\u5F8C\u4E00\u540C\u70B8\u958B\u3002"},{key:"cores",mesh:xe,zh:"\u7BAD\u5C16\u71B1\u6838",en:"Arrow-tip hot cores",desc:"\u7BAD\u5C16\u7684\u767D\u71B1\u4EAE\u9EDE\uFF0C\u98DB\u884C\u6642\u6700\u9192\u76EE\u3002"},{key:"contactSparks",mesh:O,zh:"\u843D\u5730\u5C16\u8292",en:"Landing spikes",desc:"\u7BAD\u843D\u5730\u6642\u5411\u4E0A\u3001\u5411\u5916\u5F48\u51FA\u4E03\u9053\u5C16\u8292\uFF0C\u4FDD\u6301\u671D\u5411\u4E26\u6DE1\u51FA\u3002"},{key:"cracks",mesh:L,zh:"\u5730\u9762\u80FD\u91CF\u88C2\u7D0B",en:"Ground energy cracks",desc:"\u7531\u4E2D\u5FC3\u5411\u5916\u9023\u63A5\u751F\u9577\u7684\u5206\u652F\u88C2\u7D0B\u7DB2\u7D61\u3002"},{key:"crackGlow",mesh:Ue,zh:"\u88C2\u7D0B\u67D4\u5149",en:"Crack soft glow",desc:"\u88C2\u7D0B\u5468\u570D\u7684\u67D4\u548C\u5149\u5E36\u3002"},{key:"sockets",mesh:He,zh:"\u63D2\u5730\u5149\u9EDE",en:"Embedded socket glow",desc:"\u7BAD\u63D2\u5730\u8655\u6301\u7E8C\u767C\u4EAE\u7684\u5149\u9EDE\u3002"},{key:"motes",mesh:_e,zh:"\u4E0A\u6D6E\u5FAE\u5149",en:"Rising motes",desc:"\u5F9E\u843D\u9EDE\u7DE9\u7DE9\u4E0A\u5347\u7684\u80FD\u91CF\u5FAE\u5149\u3002"},{key:"sparks",mesh:X,zh:"\u4E0B\u843D\u706B\u82B1",en:"Falling sparks",desc:"\u8DDF\u96A8\u7BAD\u96E8\u4E0B\u843D\u7684\u7D30\u788E\u706B\u82B1\u3002"},{key:"sigil",mesh:Ye,zh:"\u65BD\u653E\u7B26\u6587\u74B0",en:"Casting sigil",desc:"\u56DB\u5EA7\u523B\u7D0B\u6CD5\u9663\u7531\u5DE6\u53F3\u524D\u5F8C\u6536\u650F\uFF0C\u5408\u70BA\u4E2D\u592E\u7BAD\u661F\u3002"},{key:"dust",mesh:Ke,zh:"\u6C1B\u570D\u5875\u5149",en:"Ambient dust",desc:"\u9AD4\u7A4D\u4E2D\u7DE9\u6162\u98C4\u6D6E\u7684\u5967\u8853\u5875\u5149\u3002"},{key:"bursts",mesh:re,zh:"\u7BAD\u9663\u9F4A\u7206\u8207\u98DB\u7FBD",en:"Cross-star salvo and flying fletches",desc:"\u6BCF\u500B\u7BAD\u4F4D\u7684\u56DB\u8292\u661F\u8F15\u8F49\u5F8C\u6DE1\u53BB\uFF0C\u91D1\u8272\u5C16\u8292\u6CBF\u76F4\u7DDA\u5C04\u5411\u5916\u5074\uFF0C\u7559\u4E0B\u9EDE\u9EDE\u9918\u71FC\u3002"},{key:"chips",mesh:$e,zh:"\u4FB5\u8755\u788E\u5C51",en:"Erosion chips",desc:"\u7BAD\u6D88\u6563\u6642\u62CB\u51FA\u7684\u92B3\u5229\u788E\u7247\u3002"},{key:"wave",mesh:je,zh:"\u7D42\u7D50\u9707\u6CE2",en:"Final shockwave",desc:"\u5206\u6BB5\u7D2B\u5149\u9023\u6210\u5E36\u7F3A\u53E3\u7684\u9707\u6CE2\uFF0C\u6383\u904E\u6700\u5916\u5708\u7684\u7BAD\u4F4D\u3002"}],ge=new Map(Se.map(Q=>[Q.key,!0]));function we(){}const Ve={list:0,setEnabled:0,solo:0,showAll:0,hideAll:0,reset:0};return Ae.parent.userData.arcaneLayers=Ve,K.push(we),!0}function g(e){const{THREE:f,kind:h,variant:w,cap:le,mesh:K,instanced:B,shader:z,output:x}=e,M=`${h}:${w}`,P=["6:0","3:8","7:0","7:1","8:0","1:5","3:9","3:10","1:6",null,"6:1"].indexOf(M);if(P<0)return!1;const G=Math.PI*2,R=[],q=(oe,xe=[0,0,0],F=[0,0,0,0],fe=-1)=>{oe.translate(...xe),R.push({geometry:oe,center:xe,data:F,unit:fe})};function qe(oe=R){const xe=[],F=[],fe=[],Z=[],O=[],J=[];for(const j of oe){const pe=j.geometry.index?j.geometry.toNonIndexed():j.geometry,ze=pe.attributes.position,L=pe.attributes.normal,ye=pe.attributes.uv;for(let ue=0;ue<ze.count;ue++)xe.push(ze.getX(ue),ze.getY(ue),ze.getZ(ue)),F.push(L.getX(ue),L.getY(ue),L.getZ(ue)),fe.push(ye?.getX(ue)??0,ye?.getY(ue)??0),Z.push(...j.center),O.push(...j.data),J.push(j.unit??-1);pe!==j.geometry&&pe.dispose(),j.geometry.dispose()}const N=new f.BufferGeometry;return N.setAttribute("position",new f.Float32BufferAttribute(xe,3)),N.setAttribute("normal",new f.Float32BufferAttribute(F,3)),N.setAttribute("uv",new f.Float32BufferAttribute(fe,2)),N.setAttribute("aCenter",new f.Float32BufferAttribute(Z,3)),N.setAttribute("aData",new f.Float32BufferAttribute(O,4)),N.setAttribute("aUnit",new f.Float32BufferAttribute(J,1)),N}function Te(oe,xe,F){}function Me(oe,xe,F,fe,Z,O,J=32,N=!1){}function te(oe,xe,F=.025,fe=5){}const E=`
uniform float uTime,uLifeStart,uLifeEnd,uLifeOrigin,uStopTime,uEndDuration,uStretch,uQuantity,uSpread;
float sat(float a){return clamp(a,0.0,1.0);}
float ease(float a){a=sat(a);return 1.0-pow(1.0-a,3.0);}
float fadeEnd(){return 1.0-smoothstep(.58,1.0,uLifeEnd);}
float grow(){return smoothstep(0.0,1.0,uLifeStart);}
mat2 turn(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
float rand(float n){return fract(sin(n*127.1+311.7)*43758.5453);}
`;function Be(oe,xe="",F=!1){const fe=`${E}
attribute vec3 aCenter;attribute vec4 aData;attribute float aUnit;
varying vec2 vUv;varying vec3 vN,vP;varying float vAlpha,vTone,vPart;
void main(){
vec3 p=position,c=aCenter,q=p-c;vec3 n=normal;
vUv=uv;vAlpha=1.0;vTone=aData.w;vPart=aData.x;
${oe}
vP=p;vN=normalize(normalMatrix*n);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
}`,Z=`${E}
uniform float uSize;uniform vec3 uColor;varying vec2 vUv;varying vec3 vN,vP;varying float vAlpha,vTone,vPart;
void main(){
float light=dot(normalize(vN),normalize(mat3(viewMatrix)*vec3(-.4,.8,.55)))*.5+.5;
float shade=mix(.28,.82,smoothstep(.38,.41,light));shade=mix(shade,1.16,smoothstep(.7,.73,light));
vec3 color=mix(uColor*shade,mix(uColor,vec3(1.0),.7),clamp(vTone,0.0,1.0));
if(vTone<0.0)color=mix(uColor*.13,vec3(.10,.12,.14),.65)*(.65+shade*.4);
float alpha=vAlpha;
${xe}
if(alpha<.003)discard;
gl_FragColor=vec4(color,clamp(alpha,0.0,1.0));${x}
}`,O=z(Z,fe,{},F);return O.userData.ownLifecycle=!0,O}function H(oe,xe="",F="utility-body",fe=R,Z=!1){const O=K(qe(fe),Be(oe,xe,Z),1);return O.name=F,O}if(P!==0){if(P!==1){if(!(P===2||P===3)){if(P!==4){if((P===5||P===8)&&P!==5){let oe=function(){const F=[],fe=[],Z=[];for(let N=0;N<=8;N++){const j=N/8,pe=[],ze=.17*Math.pow(1-j,.72)+.006,L=.065*(1-j)+.004;for(let ye=0;ye<6;ye++){const ue=ye*G/6;pe.push([j,Math.cos(ue)*ze,Math.sin(ue)*L])}Z.push(pe)}const O=(N,j,pe)=>{F.push(...N,...j,...pe),fe.push(N[0],N[1]+.5,j[0],j[1]+.5,pe[0],pe[1]+.5)};for(let N=0;N<8;N++)for(let j=0;j<6;j++){const pe=(j+1)%6;O(Z[N][j],Z[N+1][j],Z[N+1][pe]),O(Z[N][j],Z[N+1][pe],Z[N][pe])}for(let N=0;N<6;N++){const j=(N+1)%6;O([0,0,0],Z[0][j],Z[0][N]),O([1,0,0],Z[8][N],Z[8][j])}const J=new f.BufferGeometry;return J.setAttribute("position",new f.Float32BufferAttribute(F,3)),J.setAttribute("uv",new f.Float32BufferAttribute(fe,2)),J.computeVertexNormals(),J};for(let F=0;F<16;F++){const fe=(F/8+Math.sin(F*2.3)*.018+1)%1;q(new f.SphereGeometry(1,10,7),[0,0,0],[fe,F*2.37,0,.14+F%3*.035])}for(let F=0;F<5;F++){const fe=new f.SphereGeometry(1,7,5);fe.scale(.09,.065,.065),q(fe,[0,0,0],[F/5+.03,F*2.19,2,.26])}const xe=[-.4,.65,1.8,3.05,4.65];for(let F=0;F<5;F++){const fe=(F*.213+.07)%1,Z=xe[F];q(oe(),[0,0,0],[fe,Z,1,.24]);const O=new f.SphereGeometry(1,8,6);O.scale(.1+F%2*.025,.12+F%3*.018,.1+F%2*.025),q(O,[0,0,0],[fe,Z,3,.36])}H(`
if(aData.z<.5){
float index=floor(aData.y/2.37+.5);
float offset=uQuantity==8.0?aData.x:fract(aData.x+index*(1.0/uQuantity-1.0/8.0));
float travel=.25,cycle=uTime/travel+offset,phase=fract(cycle),birth=(floor(cycle)-offset)*travel;
float live=step(0.0,birth)*(uStopTime<0.0?1.0:1.0-step(uStopTime+.00001,birth));
float bulb=smoothstep(-1.0,.35,q.x),envelope=pow(max(0.0,sin(phase*3.14159)),.28);
float radius=(.075+phase*.24)*(.87+.13*sin(aData.y))*envelope;
float neck=.25+.75*bulb,irregular=1.0+.095*sin(q.x*5.0+aData.y+phase*3.0);
float length=min(.43+.07*rand(aData.y),min(phase,1.0-phase)*4.55);
p.x=-2.4+phase*4.8+q.x*length;
p.y=q.y*radius*neck*irregular+sin(phase*5.0+aData.y)*.045*envelope;
p.z=q.z*radius*neck*irregular+cos(phase*6.0+aData.y)*.035*envelope;
vAlpha=live*smoothstep(0.0,.045,phase)*(1.0-smoothstep(.95,1.0,phase))*fadeEnd()*step(index+.5,uQuantity);
}else if(aData.z>1.5&&aData.z<2.5){
float travel=.25,cycle=uTime/travel+aData.x,phase=fract(cycle),birth=(floor(cycle)-aData.x)*travel;
float live=step(0.0,birth)*(uStopTime<0.0?1.0:1.0-step(uStopTime+.00001,birth));
p.x=-2.4+phase*4.8+q.x*min(1.0,phase*12.0)*min(1.0,(1.0-phase)*12.0);
float radial=(.12+phase*.38)*sin(phase*3.14159);
p.y=q.y+cos(aData.y)*radial-.10*phase*phase;p.z=q.z+sin(aData.y)*radial;
vAlpha=live*smoothstep(.02,.10,phase)*(1.0-smoothstep(.84,1.0,phase))*fadeEnd();
}else if(aData.z<1.5){
float period=.38,cycle=(uTime-.25)/period+aData.x,phase=fract(cycle);
float source=(floor(cycle)-aData.x)*period;
float live=step(0.0,source)*(uStopTime<0.0?1.0:1.0-step(uStopTime+.00001,source));
float h=q.x,extend=ease(phase/.40),retreat=smoothstep(.43,.82,phase);
float reach=.59+.16*rand(aData.y),radial=.13+reach*h*extend;
float width=1.0-retreat*.68;
float bow=.13*sin(h*3.14159)-.23*h*h;
p.x=2.30+(bow+q.z)*uSize/max(uStretch,.001);
p.y=cos(aData.y)*radial-q.y*width*sin(aData.y);
p.z=sin(aData.y)*radial+q.y*width*cos(aData.y);
n=normalize(vec3(normal.z,normal.y*cos(aData.y)-normal.x*sin(aData.y),normal.y*sin(aData.y)+normal.x*cos(aData.y)));
float rootRetreat=smoothstep(-.06,.06,h-retreat*1.16);
vAlpha=live*smoothstep(0.0,.08,phase)*(1.0-smoothstep(.67,.83,phase))*rootRetreat*(1.0-smoothstep(.78,1.0,uLifeEnd));
}else{
float period=.38,cycle=(uTime-.36)/period+aData.x,phase=fract(cycle),age=phase*period;
float source=(floor(cycle)-aData.x)*period;
float live=step(0.0,source)*(uStopTime<0.0?1.0:1.0-step(uStopTime+.00001,source));
float reach=.59+.16*rand(aData.y),radial=.13+reach+age*(.90+.20*rand(aData.y+1.0));
p.x=2.07+(q.x+age*.22)*uSize/max(uStretch,.001);
p.y=q.y+cos(aData.y)*radial+.20*age-6.0*age*age;
p.z=q.z+sin(aData.y)*radial;
vAlpha=live*smoothstep(0.0,.018,age)*(1.0-smoothstep(.20,.30,age))*(1.0-smoothstep(.94,1.0,uLifeEnd));
}
p.yz*=uSize;
`,`
float streak=.5+.5*sin(vP.x*(7.0+uDetail*5.0)+vP.y*8.0-uTime*8.0);
color=mix(color,mix(uColor,vec3(.93,1.0,.35),.52),smoothstep(.67,.86,streak)*.26);
`)}}}}}const Ae=`${E}
attribute vec4 seed;varying vec3 vN;varying float vAlpha,vTone;
void main(){
vec3 p=vec3(0.0);float size=.009+seed.w*.016;float a=seed.x*6.283185;
float t=uTime,age=0.0;vAlpha=1.0;vTone=seed.w;
#if UTILITY == 0
float f=sat(t/.65);float spread=ease(f/.7);float angle=-1.7+seed.x*2.7+spread*.9;
p=vec3(cos(angle)*(1.15+seed.z*1.2),.1+(seed.y-.5)*.5,sin(angle)*(1.15+seed.z*1.2));
p*=uSize;vAlpha=smoothstep(.02,.13,f)*(1.0-smoothstep(.25+seed.y*.3,1.0,f));size*=1.0-f*.6;
#elif UTILITY == 1
float x=-2.2+seed.x*4.4;age=t-(.1+seed.x*.62);
p=vec3(x,.05+max(0.0,age)*(1.3+seed.y)-max(0.0,age)*max(0.0,age)*2.2,sin(seed.x*27.0)*.20+(seed.z-.5)*age*.8);
p.yz*=uSize;vAlpha=smoothstep(0.0,.08,age)*(1.0-smoothstep(.3,.85,age))*(1.0-smoothstep(1.5,1.8,t));
#elif UTILITY == 2 || UTILITY == 4
float f=fract(seed.y+t*.30);float radial=1.1+seed.z*.28;
#if UTILITY == 2
p=vec3(.7+seed.z*.1,.9+cos(a)*radial,sin(a)*radial);
#elif UTILITY == 4
p=vec3((seed.z-.5)*.25,1.45+cos(a)*1.4,sin(a)*1.04);
#endif
p*=uSize;vAlpha=sin(f*3.14159)*grow()*fadeEnd()*(1.0-uLifeEnd)*.7;
#elif UTILITY == 3
float f=sat(t/.55);float r=.15+ease(f)*(.45+seed.y*.9);
p=vec3(.6+f*seed.z,.9+cos(a)*r,sin(a)*r);p*=uSize;
vAlpha=smoothstep(0.0,.07,f)*(1.0-smoothstep(.25+seed.z*.25,1.0,f));
#elif UTILITY == 5 || UTILITY == 8
float travel=.62,cycle=t/travel+seed.y,f=fract(cycle),birth=(floor(cycle)-seed.y)*travel;
float live=step(0.0,birth)*(uStopTime<0.0?1.0:1.0-step(uStopTime+.00001,birth));
#if UTILITY == 5
float path=1.0-f,lane=floor(seed.z*3.0)*2.0944;p.x=2.4-f*4.8;p.y=sin(path*3.0+lane)*sin(f*3.14159)*.34;p.z=cos(path*3.0+lane)*sin(f*3.14159)*.34;size*=.6;
#else
p.x=-2.4+f*4.8;p.y=cos(a)*(.08+f*.46)*seed.z;p.z=sin(a)*(.08+f*.46)*seed.z;size*=1.2;
#endif
p.yz*=uSize;vAlpha=live*smoothstep(0.0,.08,f)*(1.0-smoothstep(.78,1.0,f))*fadeEnd();
#elif UTILITY == 6
float f=sat(t/2.2);float rise=ease((f-seed.y*.22)/.7),r=(.2+seed.z*.9)*sin(rise*2.1);
p=vec3(cos(a+rise)*r,rise*(1.5+seed.y*1.2),sin(a+rise)*r)*uSize;
vAlpha=smoothstep(seed.y*.15,seed.y*.15+.13,f)*(1.0-smoothstep(.48+seed.z*.15,1.0,f));
#elif UTILITY == 7
float cell=floor(seed.x*max(9.0,uQuantity)),phi=cell*2.39996,r=cell<.5?0.0:.55+.8*mod(cell,3.0)/2.0;
age=t-(.43+cell/uQuantity*1.05);float f=sat(age/.55);
p=vec3(cos(phi)*r,0.0,sin(phi)*r)+vec3(cos(a)*f*.65,sin(f*3.14159)*(.2+seed.y*.5),sin(a)*f*.65)*uSize;
p.xz+=(uSpread-1.0)*vec2(cos(phi)*r,sin(phi)*r);
vAlpha=smoothstep(0.0,.03,age)*(1.0-smoothstep(.2,.55,age))*step(cell+.5,uQuantity);
#endif
vAlpha*=smoothstep(.42,.90,seed.w);
#if UTILITY == 2 || UTILITY == 4
size*=.52;vAlpha*=.38;
#elif UTILITY == 5
vAlpha*=.45;
#elif UTILITY == 8
vAlpha*=.55;
#endif
vec3 q=position*size*uSize;
#if UTILITY == 0
q.x*=3.2;q.y*=.35;q.z*=.65;q.xz=turn(-1.7+seed.x*2.7+ease(sat(uTime/.65)/.7)*.9+1.5708)*q.xz;
#elif UTILITY == 1
q.xz*=.55;q.y*=2.2;
#elif UTILITY == 3 || UTILITY == 7
q.y*=2.0;
#elif UTILITY == 6
q.xz*=.6;q.y*=1.6;
#endif
#if UTILITY == 5 || UTILITY == 8
q.x/=max(uStretch,.001);
#endif
p+=q;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
}`,be=z(`uniform vec3 uColor;varying vec3 vN;varying float vAlpha,vTone;
void main(){if(vAlpha<.003)discard;float light=dot(normalize(vN),normalize(vec3(-.4,.8,.55)))*.5+.5;
vec3 color=mix(uColor*.65,mix(uColor,vec3(1.0),.65),step(.48,light));
gl_FragColor=vec4(color,vAlpha*.82);${x}}
`,Ae,{},!1,{UTILITY:P});be.userData.ownLifecycle=!0;const ce=B(new f.TetrahedronGeometry(1,0),le,1,be,2);return ce.name="utility-detail-particles",!0}function D(){}function S(){}function y(e){const{THREE:f,kind:h,variant:w,instanced:le,shader:K,output:B}=e;if(h!==10||w!==0)return!1;function z(P){}const x=`
attribute vec4 seed;
uniform float uTime, uLifeStart, uLifeEnd;
varying vec2 vUv;
varying float vShade, vSeed, vPetal, vGrowth;
${void 0}
void main() {
vUv = uv; vSeed = seed.w; vPetal = 0.0;
vGrowth = smoothstep(0.0, 1.0, uLifeStart) * (1.0 - smoothstep(0.0, 1.0, uLifeEnd));
vec2 root = (seed.xy * 2.0 - 1.0) * 1.85;
root *= sqrt(1.0 - .27 * root.yx * root.yx / 3.4225);
float id = position.z, h = position.y;
float angle = seed.w * 6.283185 + id * 2.39996;
vec2 along = vec2(cos(angle), sin(angle));
vec2 across = vec2(-along.y, along.x);
vec3 p;
float patchTone = .5 + .5 * sin(root.x * 2.3 + sin(root.y * 1.8) * 1.4);
#if FLOWERS == 1
float height = .48 + seed.z * .45;
vec2 wind = windAt(root, seed.w * 6.283185);
if (id < .5) {
p = vec3(across.x * position.x * .009, h * height, across.y * position.x * .009);
p.xz += wind * h * h;
} else {
vPetal = 1.0;
float a = (id - 1.0) * 1.256637 + seed.w * 6.283185;
vec2 radial = vec2(cos(a), sin(a)), tangent = vec2(-radial.y, radial.x);
float lengthPetal = .12 + grassHash(id + seed.z * 91.0) * .085;
vec2 petal = radial * (.012 + h * lengthPetal) + tangent * position.x * (.045 + seed.z * .025);
p = vec3(petal.x, height + .018 + h * .035 + dot(petal, across) * .65, petal.y);
p.xz += wind;
}
vShade = .4 + seed.z * .3;
#else
float shape = grassHash(seed.z * 103.0 + id * 7.0);
float height = (.30 + pow(seed.z, .7) * .82) * (.72 + shape * .38);
float width = (.065 + grassHash(seed.w * 53.0 + id) * .10) * mix(1.25, .72, seed.z);
float taper = .22 + .78 * pow(max(0.0, sin(h * 2.85 + .23)), .72);
float lean = (.12 + shape * .27) * h * h;
vec2 leaf = across * position.x * width * taper + along * lean;
leaf += windAt(root, seed.w * 6.283185 + id * .23) * h * h;
p = vec3(leaf.x, h * height - lean * .16, leaf.y);
vShade = .12 + patchTone * .35 + shape * .28 + seed.z * .05;
#endif
p *= uSize * vGrowth;
p.xz += root;
gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,M=`
${void 0}
uniform vec3 uColor;
varying vec2 vUv;
varying float vShade, vSeed, vPetal, vGrowth;
void main() {
if (vGrowth < .002) discard;
float x = vUv.x * 2.0 - 1.0, h = vUv.y;
vec3 color;
if (vPetal > .5) {
float edge = .74 + .09 * sin(h * 19.0 + vSeed * 17.0);
float cap = pow(abs((h - .46) / .57), 4.0);
if (x*x + cap > edge) discard;
color = mix(vec3(.69,.74,.70), vec3(.86,.89,.82), step(.43, vShade + x * .09));
} else {
#if FLOWERS == 0
float streak = brushStreak(h, vSeed);
float rim = .89 + streak * .028 * uDetail;
float tip = 1.0 - smoothstep(.70, 1.03, h);
if (abs(x + .12 * sin(h * 5.0 + vSeed * 9.0)) > rim * tip) discard;
float notch = step(.94, sin(h * 21.0 + vSeed * 47.0)) * .065 * uDetail;
if (abs(x) > rim * tip - notch && h > .2) discard;
#endif
float light = vShade + h * .16;
color = mix(uColor * .37, uColor * .77, step(.36, light));
color = mix(color, uColor * 1.13, step(.57, light));
color = mix(color, mix(uColor, vec3(.70,.70,.22), .55), step(.76, light));
float stroke = step(.64, sin(h * 10.0 + vSeed * 37.0 + x * 2.3));
color *= 1.0 + (stroke - .5) * .10 * uDetail;
}
gl_FragColor = vec4(color, 1.0);
${B}
}
`;for(const P of[!1,!0]){const G=K(M,x,{},!1,{FLOWERS:P?1:0});G.transparent=!1,G.depthWrite=!0,G.userData.ownLifecycle=!0;const R=le(void 0,P?32:480,P?1/16:15/16,G,0);R.name=P?"grass-white-flowers":"grass-brush-clumps"}return!0}function u({THREE:e,spec:f,cap:h,uniforms:w,lifeUniforms:le,materials:K,mesh:B,instanced:z,shader:x,output:M}){if(f.id!=="spatial-sweep")return!1;const P=`uniform float uTime;
varying vec2 vSweep;varying vec4 vScreen;varying vec2 vTangent,vRadial;varying float vSeed;
#if SPATIAL_LAYER == 3
attribute vec4 seed;
#endif
void main(){
float head=mix(.012,1.0,smoothstep(.08,.32,uTime)),tail=smoothstep(.42,.85,uTime);
float x=uv.x,along=mix(tail,head,x);
float taper=max(pow(max(0.0,sin(x*3.14159265)),.45),smoothstep(.72,.96,x));
float angle=-2.35+along*5.235987756,radius=3.0;
vSeed=0.0;
#if SPATIAL_LAYER == 0
radius-=(1.0-uv.y)*1.6*taper;
#elif SPATIAL_LAYER == 1
radius+=(uv.y-.5)*.32*taper;
#elif SPATIAL_LAYER == 2
radius+=(uv.y-.5)*.040*taper;
#else
vSeed=seed.x;radius-=(.12+seed.x*1.22)*taper;
radius+=(uv.y-.5)*(.010+seed.y*.012)*taper;
radius+=sin(along*22.0+seed.z*6.283-uTime*12.0)*.009*taper;
#endif
vec3 radial=vec3(cos(angle),0.0,sin(angle)),tangent=vec3(-sin(angle),0.0,cos(angle));
vec3 p=radial*radius+vec3(0,1,0);
vSweep=uv;
vScreen=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
vec4 tangentClip=projectionMatrix*modelViewMatrix*vec4((p+tangent*.65)*uSize,1.0);
vec4 radialClip=projectionMatrix*modelViewMatrix*vec4((p+radial*.24)*uSize,1.0);
vTangent=(tangentClip.xy/tangentClip.w-vScreen.xy/vScreen.w)*.5;
vRadial=(radialClip.xy/radialClip.w-vScreen.xy/vScreen.w)*.5;
gl_Position=vScreen;
}`,G=`uniform float uTime;varying vec2 vSweep;varying vec4 vScreen;
varying vec2 vTangent,vRadial;varying float vSeed;
float sweepFade(){return smoothstep(.0,.04,uTime)*(1.0-smoothstep(.58,.85,uTime));}
float sweepEnds(){return smoothstep(.0,.035,vSweep.x)*(1.0-smoothstep(.985,1.0,vSweep.x));}
`,R=`uniform float uDetail;${G}
uniform sampler2D transmissionSamplerMap;uniform vec2 transmissionSamplerSize;
void main(){
#ifdef FLIP_SIDED
if(uDetail>=0.0)discard;
gl_FragColor=vec4(0.0);
#else
float fade=sweepFade(),ends=sweepEnds(),x=vSweep.x,y=vSweep.y;
float feather=smoothstep(.0,.13,y)*(1.0-smoothstep(.90,1.0,y));
float coverage=fade*ends*feather;
if(coverage<.002||vScreen.w<=0.0)discard;
vec2 uv=vScreen.xy/vScreen.w*.5+.5;
float band=sin(y*66.0+sin(x*13.0-uTime*8.0)*1.25-uTime*19.0);
float fine=sin(y*157.0+x*17.0-uTime*33.0)*.12;
float shear=(.20+.80*smoothstep(.0,.95,x))*(.50+.50*band+fine);
vec2 delta=(vTangent*(.20+shear*.95)+vRadial*(band*.32+fine))*uDetail*coverage;
vec2 resolution=max(transmissionSamplerSize,vec2(1.0)),inset=.5/resolution;
float edge=max(0.0,min(min(uv.x-inset.x,1.0-inset.x-uv.x),min(uv.y-inset.y,1.0-inset.y-uv.y)));
delta*=smoothstep(.0,max(.04,length(delta)*1.35),edge);
vec3 background=texture2D(transmissionSamplerMap,clamp(uv+delta,inset,1.0-inset)).rgb;
gl_FragColor=vec4(background,coverage);${M}
#endif
}`,q=new e.MeshPhysicalMaterial({transmission:1,roughness:0,metalness:0,transparent:!0,depthWrite:!1,depthTest:!0,side:e.DoubleSide});q.forceSinglePass=!0,q.uniforms={...w,...le},q.defines={...q.defines,SPATIAL_LAYER:0},q.vertexShader=`uniform float uSize;
`+P,q.fragmentShader=R,q.onBeforeCompile=Te=>{Object.assign(Te.uniforms,q.uniforms),Te.vertexShader=q.vertexShader,Te.fragmentShader=q.fragmentShader,q.userData.transmissionUniforms=Te.uniforms},q.customProgramCacheKey=()=>q.vertexShader+`
`+q.fragmentShader,q.userData.ownLifecycle=!0,K.add(q),B(new e.PlaneGeometry(1,1,192,8),q,1).name="spatial-sweep-refraction";const qe=`uniform vec3 uColor;${G}
void main(){
float x=vSweep.x,y=vSweep.y,d=abs(y-.5)*2.0;
float intensity=mix(.08,1.0,smoothstep(.05,.92,x));
float alpha;vec3 color=uColor;
#if SPATIAL_LAYER == 1
alpha=exp(-d*d*7.0)*(1.0-smoothstep(.7,1.0,d))*.18*uDetail*intensity;
#elif SPATIAL_LAYER == 2
alpha=(1.0-smoothstep(.05,1.0,d))*.98*intensity;
color=mix(uColor,vec3(1.0),.72);
#else
float stream=smoothstep(.04+vSeed*.2,.35+vSeed*.2,x)*(1.0-smoothstep(.78,1.0,x));
alpha=(1.0-smoothstep(.0,1.0,d))*stream*.09*uDetail;
#endif
alpha*=sweepFade()*sweepEnds();if(alpha<.002)discard;
gl_FragColor=vec4(color,alpha);${M}
}`;for(const[Te,Me]of[[1,"halo"],[2,"edge"]])B(new e.PlaneGeometry(1,1,192,1),x(qe,P,{},!0,{SPATIAL_LAYER:Te}),Te+1).name="spatial-sweep-"+Me;return z(new e.PlaneGeometry(1,1,192,1),h,1,x(qe,P,{},!0,{SPATIAL_LAYER:3}),3).name="spatial-sweep-streaks",!0}function p({THREE:e,spec:f,cap:h,mesh:w,instanced:le,shader:K,output:B}){if(f.id!=="azure-sweep")return!1;const z=`
uniform float uTime;
varying vec2 vSweep;
varying float vTaper,vSeed;
float sweepHead(){return mix(.012,1.0,smoothstep(.08,.32,uTime));}
float sweepTail(){return smoothstep(.42,.85,uTime);}
float sweepTaper(float x){return pow(max(0.0,sin(x*3.14159265)),.45);}
#if SWEEP_LAYER == 3
attribute vec4 seed;
#endif
void main(){
float tail=sweepTail(),head=sweepHead(),x=uv.x;
float along=mix(tail,head,x),taper=sweepTaper(x);
float angle=-2.35+along*5.235987756;
float radius=3.0;
vSeed=0.0;
#if SWEEP_LAYER == 0
radius-=(1.0-uv.y)*.9*taper;
#elif SWEEP_LAYER == 1
radius+=(uv.y-.5)*.48*taper;
#elif SWEEP_LAYER == 2
radius+=(uv.y-.5)*.056*taper;
#else
vSeed=seed.x;
radius-=(.09+seed.x*.68)*taper;
radius+=(uv.y-.5)*(.012+seed.y*.018)*taper;
radius+=sin(along*19.0+seed.z*6.283-uTime*4.0)*.012*taper;
#endif
vec3 p=vec3(cos(angle)*radius,1.0,sin(angle)*radius);
#if SWEEP_LAYER == 0
p.y+=sin(x*3.14159265)*(1.0-uv.y)*.045;
#elif SWEEP_LAYER == 3
p.y+=.025;
#endif
vSweep=vec2(x,uv.y);vTaper=taper;
gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
}
`,x=`uniform float uTime;uniform vec3 uColor;
varying vec2 vSweep;varying float vTaper,vSeed;
void main(){
float x=vSweep.x,y=vSweep.y;
float fade=smoothstep(0.0,.04,uTime)*(1.0-smoothstep(.58,.85,uTime));
float ends=smoothstep(0.0,.035,x)*(1.0-smoothstep(.985,1.0,x));
float alpha=0.0;vec3 color=uColor;
#if SWEEP_LAYER == 0
float flow=y*49.0+x*8.0-uTime*5.0+sin(x*14.0)*.45;
float grain=pow(.5+.5*sin(flow),10.0)*(1.0-smoothstep(.6,2.0,fwidth(flow)));
float edge=smoothstep(0.0,.9,y);
alpha=(.08+.35*edge+grain*.12*uDetail)*smoothstep(0.0,.22,y);
color=mix(uColor*.68,uColor*1.1,edge);
#elif SWEEP_LAYER == 1
float d=abs(y-.5)*2.0;
alpha=exp(-d*d*6.0)*(1.0-smoothstep(.72,1.0,d))*.34*uDetail;
color=mix(uColor,vec3(.28,.85,1.0),.18);
#elif SWEEP_LAYER == 2
float d=abs(y-.5)*2.0;
alpha=(1.0-smoothstep(.12,1.0,d))*.98;
color=mix(uColor,vec3(.85,1.0,1.0),.80);
#else
float ribbon=1.0-smoothstep(.1,1.0,abs(y-.5)*2.0);
float stream=smoothstep(.02+vSeed*.12,.25+vSeed*.12,x)*(1.0-smoothstep(.72+vSeed*.15,1.0,x));
alpha=ribbon*stream*(.26+.16*uDetail);
color=mix(uColor,vec3(.3,.8,1.0),.28);
#endif
alpha*=fade*ends;
if(alpha<.002)discard;
gl_FragColor=vec4(color,alpha);${B}
}
`;for(const[P,G,R]of[[0,"blade",1],[1,"halo",2],[2,"edge",4]]){const q=K(x,z,{},P!==0,{SWEEP_LAYER:P});q.userData.ownLifecycle=!0,w(new e.PlaneGeometry(1,1,192,1),q,R).name="azure-sweep-"+G}const M=K(x,z,{},!0,{SWEEP_LAYER:3});return M.userData.ownLifecycle=!0,le(new e.PlaneGeometry(1,1,192,1),h,1,M,3).name="azure-sweep-streaks",!0}function i(e){const{THREE:f,kind:h,variant:w,uniforms:le,lifeUniforms:K,materials:B,mesh:z,instanced:x,shader:M,output:P,cap:G}=e;if(h!==2||w!==9)return!1;const R=`
uniform float uTime,uLifeStart,uLifeEnd;
float bhGrowth(){return smoothstep(0.0,1.0,uLifeStart)*(1.0-smoothstep(.05,1.0,uLifeEnd));}
float bhFade(){return smoothstep(0.0,.28,uLifeStart)*(1.0-smoothstep(.6,1.0,uLifeEnd));}
vec3 bhCenter(){return vec3(0.0,1.5,0.0)*uSize;}
`,q=`
float bhHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float bhNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
return mix(mix(bhHash(i),bhHash(i+vec2(1,0)),f.x),mix(bhHash(i+vec2(0,1)),bhHash(i+vec2(1,1)),f.x),f.y);}
float bhFbm(vec2 p){return bhNoise(p)*.57+bhNoise(p*2.03+17.0)*.28+bhNoise(p*4.11-9.0)*.15;}
vec3 bhSpectrum(float t){return .5+.5*cos(6.283185*t+vec3(0.0,2.1,4.2));}
`,qe=`
vec2 bhBackgroundOffset(vec2 uv,vec2 direction,float r,float spiral,float noise,vec2 radius,vec2 inset){
const float BH_BACKGROUND_DISTORTION=5.0;
vec2 tangent=vec2(-direction.y,direction.x);
float bend=.48*pow(1.0-r,2.0)/max(r,.24);
float shear=.045*sin(spiral*2.0+(noise-.5)*2.0)*pow(1.0-r,1.5);
vec2 delta=(-direction*min(bend,.70)+tangent*shear)*BH_BACKGROUND_DISTORTION*radius*uDetail;
float edge=max(0.0,min(min(uv.x-inset.x,1.0-inset.x-uv.x),min(uv.y-inset.y,1.0-inset.y-uv.y)));
return delta*smoothstep(0.0,max(.015,length(delta)*1.25),edge);
}
`,Te=`
float bhHaloShape(float angle){
float shapeNoise=bhFbm(vec2(cos(angle-uTime*.16),sin(angle-uTime*.16))*3.0);
return .045*sin(angle*3.0-uTime*.32)+.008*sin(angle*5.0+uTime*.23)+.005*(shapeNoise-.5);
}
vec2 bhJoinPoint(float t,vec2 end){
vec2 a=vec2(.97,.0),b=vec2(.77,.0),c=end+vec2(.16,-.18);
float u=1.0-t;
return u*u*u*a+3.0*u*u*t*b+3.0*u*t*t*c+t*t*t*end;
}
float bhJunction(vec2 q,float overhead){
if(q.y<-.04||abs(q.x)<.30||overhead>=.999)return 0.0;
float angle=q.x>0.0?.82:3.141593-.82;
vec2 end=vec2(abs(cos(angle)),sin(angle))*.58*(1.0+bhHaloShape(angle));
vec2 p=vec2(abs(q.x),q.y),last=bhJoinPoint(0.0,end);
float distance=10.0,along=0.0;
for(int i=1;i<=12;i++){
float t=float(i)/12.0;vec2 next=bhJoinPoint(t,end),d=next-last;
float h=clamp(dot(p-last,d)/max(dot(d,d),.000001),0.0,1.0);
float candidate=length(p-last-d*h);
if(candidate<distance){distance=candidate;along=(float(i)-1.0+h)/12.0;}
last=next;
}
float width=mix(.018,.012,along),aa=max(fwidth(q.x),fwidth(q.y));
float mask=1.0-smoothstep(width*.35,width+aa,distance);
mask*=smoothstep(0.0,.12,along)*(1.0-smoothstep(.80,1.0,along));
return mask*(.55+.45*pow(.5+.5*sin(along*24.0-uTime*1.2),2.0))*(1.0-overhead);
}
`,Me=`
vec3 bhStrokeSeed(vec2 p){
vec3 h=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
h+=dot(h,h.yxz+33.33);
return fract((h.xxy+h.yzz)*h.zyx);
}
vec3 bhBrushPaint(float r,float angle,float inner,float mask){
float t=uTime*1.5;
const float radialDensity=13.0;
float flowRadius=r+t*.032;
vec2 p=vec2((angle+log(flowRadius+.14)*1.6+t*mix(.8,-.8,inner))*16.0/6.283185,flowRadius*radialDensity);
float pixel=max(length(vec2(dFdx(p.y),dFdy(p.y)))/radialDensity,.0003);
if(mask<=0.0 && pixel<.005)return vec3(0.0);
float wash=0.0,shade=0.0,scratch=0.0;
for(int layer=0;layer<5;layer++){
float field=float(layer);
vec2 fieldPosition=p+vec2(field*1.37,field*.417);
vec2 cell=floor(fieldPosition),local=fract(fieldPosition);
for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
vec2 offset=vec2(float(x),float(y));
vec2 id=cell+offset;id.x=mod(id.x,16.0);
id+=vec2(field*19.0,field*43.0);
vec3 seed=bhStrokeSeed(id),shape=bhStrokeSeed(id+vec2(37.0,71.0));
if(shape.z<.28)continue;
vec2 d=local-offset-seed.xy;
float halfLength=mix(.07,.94,shape.x*shape.x);
float u=d.x/halfLength;
if(abs(u)>1.0)continue;
float direction=mix(-1.0,1.0,inner);
float pitch=-direction*mix(.009,.015,shape.y);
float cross=d.y/radialDensity-d.x*pitch;
if(abs(cross)>.006+pixel*.5)continue;
float alongFlow=u*direction;
float taper=pow(max(0.0,1.0-abs(u)),.65)*(1.0-.35*max(0.0,alongFlow));
float width=mix(.0022,.006,seed.z*seed.z)*taper;
float grain=.82+.18*sin(u*16.0+shape.y*23.0)*sin(u*7.0+seed.z*31.0);
float edge=abs(cross)-width*grain;
float coverage=(1.0-smoothstep(-pixel*.5,pixel*.5,edge))*step(abs(u),1.0);
coverage*=step(.28,shape.z);
float split=abs(cross-width*.34)-width*.11;
float dryGap=mix(1.0,smoothstep(-pixel*.22,pixel*.22,split),step(.68,seed.x));
coverage*=dryGap;
float pigment=.15+.55*seed.z+.12*sin(u*4.0+seed.x*9.0);
if(coverage>wash){wash=coverage;shade=pigment;}
scratch=max(scratch,coverage*step(.78,seed.y));
}
}
return vec3(wash,shade,scratch);
}
`,te=`${R}${q}
varying vec2 vDisk;varying vec3 vPoint,vCenter;
varying vec4 vDiskScreen,vDiskCenterClip;varying vec2 vDiskRadius;
void main(){
vDisk=position.xy;float scale=uSize*max(.0001,bhGrowth());
float r=length(position.xy),a=atan(position.y,position.x),spin=uTime*.72;
vec2 flow=vec2(cos(a-spin/(r+.25)),sin(a-spin/(r+.25)))*r;
float n=bhFbm(flow*2.7);
float ringShape=.045*sin(a*3.0-uTime*.32)+.025*sin(a*5.0+uTime*.23)+.015*(n-.5);
float radius=r*(1.0+ringShape);
float twist=.10*sin(a*3.0+r*1.8-uTime*.35)/(r+.3);
vec2 disk=vec2(cos(a+twist),sin(a+twist))*radius;
float thickness=position.z*(.34+.08*n);
float lift=.06*sin(a*3.0-r*2.0+uTime*.32)*smoothstep(.7,1.7,r);
float height=(thickness+lift)*.125;
vec3 q=vec3(disk.x,height,disk.y)*scale;
vPoint=(modelViewMatrix*vec4(bhCenter()+q,1.0)).xyz;
vCenter=(modelViewMatrix*vec4(bhCenter(),1.0)).xyz;
gl_Position=projectionMatrix*vec4(vPoint,1.0);
vDiskScreen=gl_Position;vDiskCenterClip=projectionMatrix*vec4(vCenter,1.0);
float projectedRadius=2.15*scale*length(modelViewMatrix[0].xyz)/max(.01,-vCenter.z);
vDiskRadius=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*projectedRadius*.5;
}`,E=`uniform float uSize;${R}${q}${Me}
uniform vec3 uColor;varying vec2 vDisk;varying vec3 vPoint,vCenter;
void main(){
float nearSide=dot(vPoint-vCenter,normalize(-vCenter));
float frontWeight=smoothstep(-.45*uSize,.45*uSize,nearSide);
#if BH_FRONT == 1
float layerWeight=frontWeight;
#else
float layerWeight=1.0-frontWeight;
#endif
if(layerWeight<.0001)discard;
float r=length(vDisk),a=atan(vDisk.y,vDisk.x),spin=uTime*.9;
float advected=a+log(r+.12)*2.4+spin;
vec2 flow=vec2(cos(advected),sin(advected))*vec2(3.0,3.0);
float n=bhFbm(flow+vec2(r*4.0+uTime*1.15,r*1.5)),large=bhFbm(flow*.55+r);
float warped=r+5.0*((n-.5)*.055+sin(a*5.0-r*3.0+spin)*.016);
float phase=advected*3.0+(n-.5)*3.0;
float bands=pow(.5+.5*sin(phase),2.5);
float fine=smoothstep(.38,.64,n);
float envelope=smoothstep(.65,.88,r)*(1.0-smoothstep(2.05+large*.3,2.65,r));
float torn=smoothstep(.12,.65,n)*(.3+.7*large);
float hot=bands*(.55+.45*n);
vec3 spectrum=bhSpectrum(warped*1.8+large*.7);
vec3 color=mix(vec3(.02,.10,.9),spectrum*1.8,.7);
color=mix(color,uColor,.18);
color=mix(color,vec3(1.0,.97,.94)*2.8,smoothstep(.32,.82,hot));
vec3 brush=bhBrushPaint(r/2.15,a,0.0,1.0);
float ink=brush.z;
float outerWeight=smoothstep(.68,.88,r);
color*=mix(.55,1.0,step(.48,hot));
float alpha=envelope*(.24+bands*.88+fine*.16)*torn*bhFade();
if(alpha<.002)discard;
float inkCoverage=ink*outerWeight*envelope*bhFade()*.98;
vec3 emission=color*2.4*uDetail*min(1.0,alpha)*(1.0-ink*outerWeight);
emission/=1.0+max(emission.r,max(emission.g,emission.b))*1.2;
float wash=brush.x*outerWeight*envelope*bhFade();
vec3 pigment=mix(vec3(.008,.018,.055),mix(spectrum*.32,vec3(.08,.25,.40),.55),brush.y);
emission=mix(emission,pigment*(.75+.25*uDetail),wash)*(1.0-ink*outerWeight);
inkCoverage=max(inkCoverage,wash*.98);
emission*=layerWeight;inkCoverage*=layerWeight;
gl_FragColor=vec4(emission+vec3(.002,.004,.012)*inkCoverage,inkCoverage);${P}
}`,Be=new f.TorusGeometry(1.65,1,12,160);for(const ce of[0,1]){const oe=M(E,te,{},!0,{BH_FRONT:ce});oe.transparent=!!ce,oe.side=f.FrontSide,oe.userData.ownLifecycle=!0,oe.blending=f.CustomBlending,oe.blendEquation=f.AddEquation,oe.blendSrc=f.OneFactor,oe.blendDst=f.OneMinusSrcAlphaFactor,z(ce?Be.clone():Be,oe,ce?3:0).name=ce?"black-hole-front-disk":"black-hole-rear-disk"}const H=new f.MeshPhysicalMaterial({transmission:1,roughness:0,metalness:0,transparent:!0,depthWrite:!1,side:f.FrontSide});H.uniforms={...le,...K},H.vertexShader=`uniform float uSize;${R}
varying vec4 vScreen,vCenterClip;varying vec2 vRadius;varying float vLensInclination;
void main(){
float radius=2.15*uSize*max(.0001,bhGrowth());
vec4 center=modelViewMatrix*vec4(bhCenter(),1.0);
vec4 p=modelViewMatrix*vec4(bhCenter()+position*radius,1.0);
vLensInclination=abs(dot(normalize(-center.xyz),normalize(modelViewMatrix[1].xyz)));
vCenterClip=projectionMatrix*center;
float worldScale=length(modelViewMatrix[0].xyz);
float projectedRadius=radius*worldScale/max(.01,-center.z);
vRadius=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*projectedRadius*.5;
gl_Position=projectionMatrix*p;vScreen=gl_Position;
}`,H.fragmentShader=`uniform float uSize,uDetail;${R}${q}${Me}${qe}${Te}
uniform vec3 uColor;uniform sampler2D transmissionSamplerMap;uniform vec2 transmissionSamplerSize;
varying vec4 vScreen,vCenterClip;varying vec2 vRadius;varying float vLensInclination;
void main(){
float fade=bhFade();if(fade<.001||vCenterClip.w<=0.0)discard;
vec2 uv=vScreen.xy/vScreen.w*.5+.5,center=vCenterClip.xy/vCenterClip.w*.5+.5;
vec2 radius=max(abs(vRadius),vec2(.00001));vec2 q=(uv-center)/radius;
float r=length(q);if(r>=1.0)discard;
float angle=atan(q.y,q.x),spin=uTime*.8;
vec2 direction=q/max(r,.0001);
float spiral=angle+2.6*log(r+.13)+spin;
vec2 flow=vec2(cos(spiral),sin(spiral));
float n=bhFbm(flow*4.0+vec2(r*8.0+uTime*.9,r*3.0));
float large=bhFbm(vec2(cos(angle-spin*.4),sin(angle-spin*.4))*3.0);
float ringShape=bhHaloShape(angle);
float warped=r/(1.0+ringShape);
vec2 inset=.5/max(transmissionSamplerSize,vec2(1.0));
vec2 delta=bhBackgroundOffset(uv,direction,r,spiral,n,radius,inset);
vec3 background=texture2D(transmissionSamplerMap,clamp(uv+delta,inset,1.0-inset)).rgb;
float aa=max(fwidth(r),.0005),horizon=1.0-smoothstep(.275-aa,.275+aa,r);
vec3 color=mix(background,vec3(0.0),horizon);
float stream=pow(.5+.5*sin(spiral*3.0+(n-.5)*2.6),3.0);
float corona=exp(-pow((warped-.50)/(.065+large*.02),2.0));
float filaments=.65+.35*stream;
float continuity=.55+.45*stream;
float inner=exp(-pow((warped-.35)/.016,2.0))*continuity;
float fringe=exp(-pow((warped-.58)/.055,2.0))*continuity;
vec3 cool=vec3(.018,.075,1.0),spectrum=bhSpectrum(warped*9.0+large*.8+n*.4);
vec3 energy=vec3(1.0,.98,.96)*corona*filaments*continuity*(1.4+large);
energy+=spectrum*fringe*1.9;
energy+=cool*(exp(-abs(warped-.51)*8.0)*.38+exp(-abs(warped-.30)*38.0)*.24)*(.4+.6*stream);
energy+=mix(uColor,vec3(1.0),.8)*inner*1.6;
float stableRim=exp(-pow((r-.284)/max(.0018,aa*.65),2.0));
const float BH_COLOR_JOIN=1.0;
float junction=bhJunction(q,smoothstep(.40,.92,vLensInclination))*BH_COLOR_JOIN;
vec3 joiningLight=mix(spectrum,uColor,.08)*junction*1.1;
vec3 glow=(energy+joiningLight)*uDetail;
glow/=1.0+max(glow.r,max(glow.g,glow.b))*1.2;
color+=glow*smoothstep(.287,.32,r);
color+=mix(uColor,vec3(1.0),.8)*stableRim*1.3*uDetail*(1.0-horizon);
float brushZone=smoothstep(.30,.34,r)*(1.0-smoothstep(.60,.68,warped));
vec3 haloBrush=bhBrushPaint(r,angle,1.0,brushZone);
vec3 pigment=mix(vec3(.008,.018,.055),mix(spectrum*.32,vec3(.08,.25,.40),.55),haloBrush.y);
color=mix(color,pigment*(.75+.25*uDetail),haloBrush.x*brushZone);
float innerInk=haloBrush.z*brushZone;
color=mix(color,vec3(.002,.004,.012),innerInk*.98);
float alpha=fade*(1.0-smoothstep(.91,1.0,r));
gl_FragColor=vec4(color,alpha);${P}
}`,H.onBeforeCompile=ce=>{Object.assign(ce.uniforms,H.uniforms),ce.vertexShader=H.vertexShader,ce.fragmentShader=H.fragmentShader,H.userData.transmissionUniforms=ce.uniforms},H.customProgramCacheKey=()=>H.vertexShader+`
`+H.fragmentShader,H.userData.ownLifecycle=!0,B.add(H),z(new f.SphereGeometry(1,64,40),H,1).name="black-hole-lens";const Ae=M(`uniform float uSize;${R}
uniform vec3 uColor;varying vec2 vUv;varying float vAlpha;
varying vec4 vParticleScreen,vParticleCenter;varying vec2 vParticleRadius;
void main(){vec2 q=vUv*2.0-1.0;float glow=exp(-dot(q,q)*5.0)*(1.0-smoothstep(.5,1.0,length(q)));
vec2 screen=vParticleScreen.xy/vParticleScreen.w*.5+.5;
vec2 center=vParticleCenter.xy/vParticleCenter.w*.5+.5;
float coreRadius=length((screen-center)/max(abs(vParticleRadius),vec2(.00001)));
float alpha=min(1.0,glow*2.0)*vAlpha*smoothstep(.285,.31,coreRadius);if(alpha<.002)discard;
gl_FragColor=vec4(vec3(1.6)*uDetail,alpha);${P}
}`,`${R}
attribute vec4 seed;varying vec2 vUv;varying float vAlpha;
varying vec4 vParticleScreen,vParticleCenter;varying vec2 vParticleRadius;
vec3 bhParticlePath(float age,vec3 right,vec3 toward,float overhead){
float a=age*6.283185;
float r=mix(2.65+seed.y*.30,.38,smoothstep(.48,1.0,age));
float rear=max(0.0,sin(a));
float hemisphere=seed.z<.5?-1.0:1.0;
float lift=pow(rear,1.35)*r*.52*hemisphere;
float depth=-sin(a)*r*mix(1.0,.18,smoothstep(0.0,.35,rear));
vec3 arch=right*(-cos(a)*r*mix(1.0,.72,smoothstep(0.0,.75,rear)))+toward*depth+vec3(0.0,lift+(seed.z-.5)*.07*(1.0-age),0.0);
float rimRadius=2.45+seed.y*.15;
vec3 rim=right*(-cos(a)*rimRadius)+toward*(-sin(a)*rimRadius)+vec3(0.0,(seed.z-.5)*.025,0.0);
return mix(arch,rim,overhead);
}
void main(){
float age=fract(seed.x+uTime*(.11+seed.w*.04));
float scale=uSize*max(.0001,bhGrowth());
vec3 eye=-modelViewMatrix[3].xyz;
vec3 localEye=vec3(dot(eye,modelViewMatrix[0].xyz)/dot(modelViewMatrix[0].xyz,modelViewMatrix[0].xyz),
dot(eye,modelViewMatrix[1].xyz)/dot(modelViewMatrix[1].xyz,modelViewMatrix[1].xyz),
dot(eye,modelViewMatrix[2].xyz)/dot(modelViewMatrix[2].xyz,modelViewMatrix[2].xyz));
vec3 viewOffset=localEye-bhCenter();
float overhead=smoothstep(.40,.92,abs(viewOffset.y)/max(length(viewOffset),.0001));
vec3 right=vec3(modelViewMatrix[0].x/dot(modelViewMatrix[0].xyz,modelViewMatrix[0].xyz),0.0,
modelViewMatrix[2].x/dot(modelViewMatrix[2].xyz,modelViewMatrix[2].xyz));
right=length(right)>.0001?normalize(right):vec3(1.0,0.0,0.0);
vec3 toward=vec3(-right.z,0.0,right.x);
vec3 q=bhParticlePath(age,right,toward,overhead);
vec3 tangent=bhParticlePath(min(.9999,age+.001),right,toward,overhead)-bhParticlePath(max(0.0,age-.001),right,toward,overhead);
vec4 mv=modelViewMatrix*vec4(bhCenter()+q*scale,1.0);
vec2 along=normalize((modelViewMatrix*vec4(tangent,0.0)).xy+vec2(.00001));
mv.xy+=(along*position.x*(.035+.125*seed.w)+vec2(-along.y,along.x)*position.y*.007)*scale*length(modelViewMatrix[0].xyz);
vUv=uv;vAlpha=smoothstep(0.0,.07,age)*(1.0-smoothstep(.94,1.0,age))*bhFade();
gl_Position=projectionMatrix*mv;vParticleScreen=gl_Position;
vec4 center=modelViewMatrix*vec4(bhCenter(),1.0);vParticleCenter=projectionMatrix*center;
float projectedRadius=2.15*scale*length(modelViewMatrix[0].xyz)/max(.01,-center.z);
vParticleRadius=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*projectedRadius*.5;
}`,{},!0);Ae.transparent=!0,Ae.userData.ownLifecycle=!0,x(new f.PlaneGeometry(1,1),G,1,Ae,4).name="black-hole-infall";const be=new f.MeshPhysicalMaterial({transmission:1,roughness:0,metalness:0,transparent:!0,depthWrite:!1,side:f.FrontSide});return be.uniforms={...le,...K},be.vertexShader=`uniform float uSize;${R}
varying vec3 vLensPoint,vLensEye;
varying vec4 vDiskScreen,vDiskCenterClip;varying vec2 vDiskRadius;
void main(){
const vec3 axes=vec3(3.05,.58,3.05);
float scale=uSize*max(.0001,bhGrowth());
vec3 eye=-modelViewMatrix[3].xyz;
vec3 localEye=vec3(dot(eye,modelViewMatrix[0].xyz)/dot(modelViewMatrix[0].xyz,modelViewMatrix[0].xyz),
dot(eye,modelViewMatrix[1].xyz)/dot(modelViewMatrix[1].xyz,modelViewMatrix[1].xyz),
dot(eye,modelViewMatrix[2].xyz)/dot(modelViewMatrix[2].xyz,modelViewMatrix[2].xyz));
vLensPoint=position/axes;vLensEye=(localEye-bhCenter())/(axes*scale);
vec4 center=modelViewMatrix*vec4(bhCenter(),1.0);
gl_Position=projectionMatrix*modelViewMatrix*vec4(bhCenter()+position*scale,1.0);
vDiskScreen=gl_Position;vDiskCenterClip=projectionMatrix*center;
float projectedRadius=2.15*scale*length(modelViewMatrix[0].xyz)/max(.01,-center.z);
vDiskRadius=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*projectedRadius*.5;
}`,be.fragmentShader=`uniform float uSize,uDetail;${R}${q}${qe}
uniform sampler2D transmissionSamplerMap;uniform vec2 transmissionSamplerSize;
varying vec3 vLensPoint,vLensEye;varying vec4 vDiskScreen,vDiskCenterClip;varying vec2 vDiskRadius;
void main(){
float fade=bhFade();if(fade<.001||vDiskCenterClip.w<=0.0)discard;
vec3 ray=normalize(vLensPoint-vLensEye);
float r=clamp(length(cross(vLensPoint,ray)),0.0,1.0);
float coverage=(1.0-smoothstep(.96,1.0,r))*fade;
if(coverage<.001)discard;
vec2 uv=vDiskScreen.xy/vDiskScreen.w*.5+.5;
vec2 center=vDiskCenterClip.xy/vDiskCenterClip.w*.5+.5;
vec2 radius=max(abs(vDiskRadius),vec2(.00001));
vec2 q=(uv-center)/radius,direction=q/max(length(q),.0001);
float angle=atan(q.y,q.x);
float spiral=angle+2.6*log(r+.13)+uTime*.8;
float noise=bhFbm(vec2(cos(spiral),sin(spiral))*4.0+vec2(r*8.0+uTime*.9,r*3.0));
float fieldDistance=mix(.25,.80,r*r);
vec2 inset=.5/max(transmissionSamplerSize,vec2(1.0));
vec2 delta=bhBackgroundOffset(uv,direction,fieldDistance,spiral,noise,radius,inset)*.5*(1.0-smoothstep(.85,1.0,r));
vec3 background=texture2D(transmissionSamplerMap,clamp(uv+delta,inset,1.0-inset)).rgb;
gl_FragColor=vec4(background,coverage);${P}
}`,be.onBeforeCompile=ce=>{Object.assign(ce.uniforms,be.uniforms),ce.vertexShader=be.vertexShader,ce.fragmentShader=be.fragmentShader,be.userData.transmissionUniforms=ce.uniforms},be.customProgramCacheKey=()=>be.vertexShader+`
`+be.fragmentShader,be.userData.ownLifecycle=!0,B.add(be),z(new f.SphereGeometry(1,96,48).scale(3.05,.58,3.05),be,0).name="black-hole-outer-lens",!0}function o(e,f={}){const h=e.kind,w=e.variant,le={"0:3":3,"1:1":4,"1:3":6,"3:1":12,"3:3":9,"3:4":5,"2:4":9,"2:5":3,"2:6":4,"2:7":3,"3:7":10,"2:8":7,"3:8":13,"7:0":7,"7:1":4,"1:5":9,"3:9":14,"3:10":9,"1:6":8}[`${h}:${w}`]??1,K=e.renderStyle==="toon"&&(h===3||h===4),B=e.id==="golden-chain-rain"?512:Math.min(h===5?128:1024,Math.max(1,e.maxParticles)),z=new t.Group;z.name=e.id;let x={...e.id==="golden-chain-rain"?{spriteChains:!0}:{},color:e.color,size:e.sizeRange?.default??1,density:e.defaultDensity??.5,speed:1,detail:e.detailRange?.default??1,...e.quantity?{quantity:e.quantity.default}:{},...e.spread?{spread:e.spread.default}:{},...e.crackBloomSpread?{crackBloomSpread:e.crackBloomSpread.default}:{},...e.crackBloom?{crackBloom:e.crackBloom.default}:{},...e.textureDensity?{textureDensity:e.textureDensity.default}:{},...e.panelCount?{panelCount:e.panelCount.default}:{},...f},M=0,P=!1,G=0,R=null,q=0;const qe=new t.Vector3(1,0,0),Te=new t.Vector3(1,0,0),Me=new t.Vector3,te=new Set,E=new Set,Be=[],H=[],Ae=e.id==="billowing-airburst"?0:null,be=[],ce=[],oe=[];function xe(_,$="xyz",De=0){}const F={uTime:{value:0},uColor:{value:new t.Color},uCrackBloomSpread:{value:e.crackBloomSpread?.default??1},uCrackBloom:{value:e.crackBloom?.default??.15},uSpriteChains:{value:0},uTextureDensity:{value:e.textureDensity?.default??1},uPanelCount:{value:e.panelCount?.default??0},uQuantity:{value:le},uSpread:{value:1},uStretch:{value:1},uSize:{value:1},uDetail:{value:1},uDensity:{value:.5}},fe={0:[.35,.8],1:[w===2?1.6:.4,.6],2:[.7,1],4:[1.1,1.4],5:[.5,1.2]},Z=e.burst?[e.duration*.1,e.duration*.45]:fe[h]??[.3,.8],O={start:Math.max(.001,Number(e.lifecycle?.start)||Z[0]),end:Math.max(.001,Number(e.lifecycle?.end)||Z[1])};Number.isFinite(e.lifecycle?.hitEnd)&&e.lifecycle.hitEnd>0&&(O.hitEnd=e.lifecycle.hitEnd);let J="starting",N=0,j=-1,pe=1,ze=!1;const L={uLifeStage:{value:0},uLifeStart:{value:0},uLifeEnd:{value:0},uLifeOrigin:{value:1},uStopTime:{value:-1},uEndDuration:{value:O.end},uImpact:{value:0},uImpactAge:{value:0},uImpactProgress:{value:0},uEmitterTime:{value:0}},ye=new t.Matrix4,ue=new t.Matrix4;let Ue=-1,Ee=null;const Je=`
uniform float uLifeStage,uLifeStart,uLifeEnd,uLifeOrigin;
uniform mat4 uClipToGroup,uGroupToClip;
varying vec3 vStagePosition;varying float vStagePart;
vec3 stageShape(vec3 p,float s,float e,float part){
float grow=s*s*(3.0-2.0*s),curl=(1.0-grow);
#if KIND == 0
float tail=1.0-smoothstep(-1.4,.25,p.x);
#if VARIANT == 0
p.yz*=mix(.22,1.0,grow);p.x=mix(p.x*.38-.16,p.x,grow);
p.y+=sin(p.x*4.5+s*7.0)*curl*.15;
#elif VARIANT == 1
p.x*=mix(1.3,1.0,grow);p.yz*=mix(.08,1.0,grow);
#elif VARIANT == 2 || VARIANT == 4
float assemble=ceil((atan(p.z,p.y)+3.14159)*3.0)*.028;
p.yz*=1.0+curl*(.8+assemble);p.x-=curl*(.2+assemble);
#elif VARIANT == 3
p.yz*=1.0+curl*.8;p.x+=sin(p.y*7.0)*curl*.4;
#elif VARIANT == 5
p.z+=sin(p.x*4.0)*curl*.75;p.x-=curl*.5;
#else
p.yz*=1.0+curl*.85;float turn=curl*2.4;
p.yz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.yz;
#endif
p.x-=e*tail*1.6;p.yz*=1.0-e*.75;
#elif KIND == 1
p.yz*=mix(.35,1.0,grow)*(1.0-e*.7);
#elif KIND == 2
float r=length(p.xz),a=atan(p.z,p.x);
float cell=floor((a+3.14159)*3.0);float stagger=smoothstep(.04+fract(part*.37+cell*.13)*.2,.9,e);
#if VARIANT == 0
p.y+=curl*(.15+sin(a*5.0)*.08);float returnTime=smoothstep(.0,.72,e);float turn=returnTime*.8;p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;p.xz*=1.0-returnTime*.95;p.y=mix(p.y,.06,returnTime)+sin(returnTime*3.14159)*.32;
#elif VARIANT == 1
p.y*=grow*(1.0-stagger*.8);p.y+=sin(stagger*3.14159)*.16;p.xz*=1.0+stagger*.1;
#elif VARIANT == 2
vec2 cellCenter=(floor(p.xz*2.5)+.5)/2.5;vec2 local=p.xz-cellCenter;float tumble=stagger*(1.0+fract(cell*.71)*2.0);p.xz=cellCenter*(1.0+stagger*.65)+local*cos(tumble);p.y+=local.x*sin(tumble)+sin(stagger*3.14159)*(.25+fract(cell*.71)*.45)-stagger*stagger*.35;p.xz*=mix(.7,1.0,grow);
#elif VARIANT == 3
p.y*=grow;float release=smoothstep(fract(cell*.37)*.2,.72,e);p*=1.0+release*.4;p.y+=release*(.12+max(0.0,p.y)*.4);
#elif VARIANT == 4
p.y*=grow;p.xz*=1.0+stagger*.32;p.y-=stagger*stagger*max(0.0,p.y)*.9;p.x+=sin(part*3.1)*stagger*.18;
#elif VARIANT == 5
p.y*=grow;float release=smoothstep(.02+fract(part*.31)*.2,.72,e);float loosen=release*(.4+max(0.0,p.y)*.7);p.xz+=vec2(cos(part*2.4),sin(part*2.4))*loosen;p.y+=sin(release*3.14159)*.28-release*release*.55;
#elif VARIANT == 6
float height=max(0.0,p.y);float retract=smoothstep(.0,.9,e);float bend=retract*height*2.1;float turn=curl*2.7+retract*.4;
p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;p.xz*=1.0-retract*.3;p.xz+=vec2(cos(a),sin(a))*(cos(bend)-1.0)*height*.45;
p.y=grow*(height*cos(bend)*(1.0-retract*.5)+min(p.y,0.0));
#elif VARIANT == 7
float slide=smoothstep(.04+(.5+.5*sin(a*3.0))*.25,.9,e);p.y*=grow*(1.0-slide);p.y+=sin(slide*3.14159)*(.08+.06*sin(a*2.0));p.xz*=1.0-slide*.83;
#else
float pop=smoothstep(.08+fract(part*.41)*.25,.65+fract(part*.41)*.25,e);p.y*=grow*(1.0-pop*.85);p.xz*=mix(.55,1.0,grow)*(1.0+sin(pop*3.14159)*.65);
#endif
#elif KIND == 3
float radius=length(p.xz),angle=atan(p.z,p.x);
#if VARIANT == 2
float crest=sin(radius*5.0-e*5.0+sin(angle*5.0));p.y+=crest*sin(e*3.14159)*.18;p.xz*=1.0+e*.12;
#elif VARIANT == 4
float h=max(0.0,p.y+1.3);p.z+=sin(h*4.0-e*6.0)*e*.4;p.y+=cos(h*3.5-e*5.0)*e*.24;p.x*=1.0+e*.2;
#elif VARIANT == 5
p.x+=sin(p.y*25.0+floor(e*17.0))*e*.07;p.z+=sin(p.y*18.0-floor(e*13.0))*e*.06;
#elif VARIANT == 6
float h=max(0.0,p.y+1.3);float roll=e*3.8+radius*2.0;p.y+=sin(roll)*h*.7;p.xz*=1.0+sin(roll)*h*.15;
#elif VARIANT == 7
float ray=length(p);p*=1.0-e*.22;p.y+=sin(ray*7.0+e*8.0)*e*.04;
#endif
#elif KIND == 4
float h=clamp((p.y+1.4)/3.4,0.0,1.0);
float gather=curl*(1.0-smoothstep(0.0,.6,e));
p.y=-1.4+(p.y+1.4)*(1.0+gather*.10);
float turn=gather*(1.0-h)*.55-e*.45;p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;p.xz*=1.0+gather*.45+e*.18;
#if VARIANT == 1
p.y=max(-1.38,p.y-e*e*h*.7);
#endif
#elif KIND == 5
#if VARIANT == 1
p.xz*=mix(.18,1.0,grow)*(1.0+e*.18);
#else
p.y=-1.4+(p.y+1.4)*mix(.2,1.0,grow);
#endif
#endif
return p;
}
`,Ze=`
uniform float uLifeStage,uLifeStart,uLifeEnd,uLifeOrigin,uImpact;
varying vec3 vStagePosition;varying float vStagePart;
float phaseCoverage(vec3 p){
float s=uLifeStart,e=uLifeEnd;
float a=atan(p.z,p.x),r=length(p.xz);
float start=1.0,end=1.0;
#if KIND == 0
#if VARIANT == 0
float curl=sin(p.x*6.0+p.y*5.0+s*9.0)*.06;
start=smoothstep(0.0,.18,s)*smoothstep(-.12,.12,s-(.15+clamp(-p.x,0.0,3.0)*.2+curl));
#elif VARIANT == 1
start=smoothstep(.0,.12,s)*smoothstep(-.1,.1,s-abs(p.x)*.24);
#elif VARIANT == 2 || VARIANT == 4
start=smoothstep(-.08,.08,s-(.12+fract(atan(p.z,p.y)*1.7)*.56));
#elif VARIANT == 3
start=smoothstep(-.12,.12,s-(.1+fract(p.x*.8+p.y)*.55));
#elif VARIANT == 5
start=smoothstep(-.13,.13,s-(.15+clamp(-p.x,0.0,2.0)*.25));
#else
start=smoothstep(-.13,.13,s-(.1+fract(atan(p.z,p.y)*.5-p.x*.3)*.6));
#endif
end=1.0-smoothstep(0.0,uImpact>.5?.28:.9,e);
#elif KIND == 1
float x=clamp((p.x+2.4)/4.8,0.0,1.0);
start=smoothstep(-.08,.08,s*1.16-.08-x);
end=smoothstep(-.14,.05,x-e*1.22+.12)*(1.0-smoothstep(.78,1.0,e));
#elif KIND == 2
float pattern=0.0;
#if VARIANT == 0
pattern=.1+r*.25+sin(a*5.0)*.08;
#elif VARIANT == 1
pattern=.12+fract(a/6.28318*5.0)*.22+r*.2;
#elif VARIANT == 2
pattern=.1+r*.25+abs(sin(a*3.0))*.1;
#elif VARIANT == 3
pattern=.12+max(abs(p.x),abs(p.z))*.27+max(0.0,p.y)*.18;
#elif VARIANT == 4
pattern=.1+fract(floor(p.x*3.0)+floor(p.z*3.0)*.38)*.35+max(0.0,p.y)*.2;
#elif VARIANT == 5
pattern=.14+fract(a/6.28318*3.0)*.3+max(0.0,p.y)*.2;
#elif VARIANT == 6
pattern=.08+r*.18+max(0.0,p.y)*.25;
#elif VARIANT == 7
pattern=.1+(1.7-r)*.25+abs(sin(a*1.5))*.12;
#else
pattern=.12+r*.2+sin(a*3.0)*.1;
#endif
pattern=clamp(pattern,.08,.75);
start=smoothstep(-.08,.08,s-pattern);
end=1.0-smoothstep(-.12,.12,e-(.18+pattern*.75));
#if VARIANT == 0
end=1.0-smoothstep(.64,.98,e);
#elif VARIANT == 5 || VARIANT == 6 || VARIANT == 7
end=1.0-smoothstep(.55,.98,e);
#endif
if(e>0.0){
#if VARIANT == 1
float ash=.5+.5*sin(p.x*31.0+p.z*23.0+sin(p.x*17.0)*3.0);end*=smoothstep(e*.7-.1,e*.7+.12,ash);
#elif VARIANT == 3
float sector=fract(a*1.4324);float gap=smoothstep(.03,.38,e)*.22;end*=smoothstep(gap,gap+.025,sector)*(1.0-smoothstep(1.0-gap-.025,1.0-gap,sector));
#elif VARIANT == 2 || VARIANT == 4
vec2 tile=abs(fract(p.xz*2.5)-.5);float crack=max(tile.x,tile.y);end*=1.0-smoothstep(.5-e*.25,.51-e*.25,crack);
#elif VARIANT == 7
float grain=.5+.5*sin(p.x*19.0+sin(p.z*15.0)*2.0);end*=mix(1.0,smoothstep(e*.65-.12,e*.65+.15,grain),smoothstep(.5,.9,e));
#elif VARIANT == 8
float pop=smoothstep(.08+fract(vStagePart*.41)*.25,.65+fract(vStagePart*.41)*.25,e);end*=1.0-smoothstep(.015,.08,max(0.0,p.y)-(.9-pop*1.5));
#endif
}
#elif KIND == 3
if(e>0.0){
#if VARIANT == 2
float breakUp=.5+.5*sin(a*7.0+sin(a*3.0)+p.y*5.0);end=smoothstep(e*.6-.1,e*.6+.12,breakUp);
#elif VARIANT == 4
float flame=.5+.5*sin(p.x*7.0+sin(p.y*5.0-e*9.0)*2.0+p.z*3.0);end=smoothstep(e*.82-.08,e*.82+.09,flame);
#elif VARIANT == 5
float segment=floor(p.y*3.0);float discharge=.5+.5*sin(segment*4.7+floor(e*13.0)*2.9);end=mix(smoothstep(.32,.55,discharge)*(1.0-smoothstep(.1,.55,e)),1.0,1.0-smoothstep(-.9,-.3,p.y));
#elif VARIANT == 6
float foam=.5+.5*sin(a*11.0+sin(p.y*9.0+e*8.0)+r*4.0);end=smoothstep(e*.88-.08,e*.88+.12,foam);
#elif VARIANT == 7
float ray=length(p);float streak=.5+.5*sin(a*9.0+floor(e*9.0)*2.4);end=1.0-smoothstep((1.0-e)*3.0+.2,(1.0-e)*3.0+.5,ray);end*=mix(.2,1.0,streak);
#endif
}
#elif KIND == 4
float h=clamp((p.y+1.4)/3.4,0.0,1.0);
start=smoothstep(0.0,.13,s);
end=1.0-smoothstep(.45,1.0,e);
#elif KIND == 5
start=smoothstep(.0,.25,s);
end=1.0-smoothstep(.35,1.0,e);
#endif
return start*end;
}
`;function He(){if(!(e.burst&&!(h===3&&w===2))){for(const _ of E){if(_.userData.ownLifecycle)continue;h===0&&!_.transparent&&oe.push(_);const $=_.vertexShader.includes("attribute float aPhase")?"aPhase":_.vertexShader.includes("attribute vec4 seed")?"seed.x*37.0":"0.0";h===2&&[0,2,3,5,6,7,8].includes(w);const De=_.vertexShader.replace(/void\s+main\s*\(\s*\)/,"void steadyMain()"),Se=_.fragmentShader.replace(/void\s+main\s*\(\s*\)/,"void steadyMain()");_.uniforms={..._.uniforms,...L,uClipToGroup:{value:ye},uGroupToClip:{value:ue}},_.vertexShader=Je+De+`
void main(){steadyMain();vStagePosition=vec3(0.0);vStagePart=${$};if(uLifeStage==1.0)return;
vec4 p=uClipToGroup*gl_Position;p/=p.w;vStagePosition=p.xyz;
gl_Position=uGroupToClip*vec4(stageShape(p.xyz,uLifeStart,uLifeEnd,vStagePart),1.0);
}`,_.fragmentShader=Ze+Se+`
void main(){steadyMain();if(uLifeStage==1.0)return;
float coverage=phaseCoverage(vStagePosition);
if(coverage<.004)discard;gl_FragColor.a*=coverage;
#if KIND == 1 && VARIANT == 4
float radius=length(vStagePosition.yz);float core=1.0-smoothstep(.04,.22,radius);float atEnd=smoothstep(1.65,2.05,abs(vStagePosition.x));
float petal=floor((atan(vStagePosition.z,vStagePosition.y)+3.14159)*.955);float release=smoothstep(.15+fract(petal*.381)*.3,.85,uLifeEnd);
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.0,.97,.81),core*.75);
gl_FragColor.a*=mix(.55+.45*core,1.0-release,atEnd);
gl_FragColor.a*=1.0-atEnd*smoothstep(.35,.9,uLifeEnd)*smoothstep(.05,.55,radius);
#elif KIND == 2 && VARIANT == 1
gl_FragColor.rgb*=1.0-uLifeEnd*.75;
#elif KIND == 4 && VARIANT == 2
gl_FragColor.rgb*=1.0-uLifeEnd*.6;
#elif KIND == 3 && VARIANT == 6
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.8,.94,1.0),uLifeEnd*.65);
#endif
}`}for(const _ of z.children)_.onBeforeRender=($,De,Se)=>{J!=="active"&&((Ue!==$.info.render.frame||Ee!==Se)&&(ue.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse).multiply(z.matrixWorld),ye.copy(ue).invert(),Ue=$.info.render.frame,Ee=Se),_.material.uniformsNeedUpdate=!0)}}}const Fe=`
float hash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise2(vec2 p) {
vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
}
float fbm(vec2 p) { return noise2(p)*0.57+noise2(p*2.07+3.1)*0.29+noise2(p*4.13-1.7)*0.14; }
float band(float x,float width) { return 1.0-smoothstep(width,width+0.004,abs(x)); }
#define PI 3.14159265359
`,et=`
float toonStep(float edge,float x){float aa=max(fwidth(x),.008);return smoothstep(edge-aa,edge+aa,x);}
vec3 toonShade(vec3 tint,float light){
vec3 c=mix(tint*.28,tint*1.08,toonStep(.40,light));
return mix(c,mix(tint,vec3(1.0),.53)*1.15,toonStep(.69,light));
}
`,_e=`
vec3 noiseGradient(vec2 p){
vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f),du=6.0*f*(1.0-f);
float a=hash(i),b=hash(i+vec2(1,0)),c=hash(i+vec2(0,1)),d=hash(i+vec2(1,1));
return vec3(mix(mix(a,b,u.x),mix(c,d,u.x),u.y),du.x*mix(b-a,d-c,u.y),du.y*mix(c-a,d-b,u.x));
}
vec3 curlFlow(vec3 p,float t){
vec3 ax=noiseGradient(p.yz+vec2(7.3-t*0.22,1.7+t*0.11));
vec3 ay=noiseGradient(p.zx+vec2(13.1+t*0.13,5.4-t*0.19));
vec3 az=noiseGradient(p.xy+vec2(2.9-t*0.16,17.2+t*0.14));
return vec3(az.z-ay.y,ax.z-az.y,ay.z-ax.y)*0.65;
}
`,tt=`
vec3 flameErosion(vec2 uv,float t,float seed){
vec2 p=vec2(uv.x+uv.y*0.65,uv.y);
float warp=noise2(p*vec2(3.1,2.7)+vec2(seed,t*-0.31));
p.x+=(warp-0.5)*0.6;
float broad=noise2(p*vec2(4.0,2.2)+vec2(seed*3.7,-t*0.85));
float fine=noise2(p*vec2(10.5,5.0)+vec2(seed*7.1,-t*1.35));
float erosion=broad*0.72+fine*0.28;
float interior=1.0-abs(uv.x*2.0-1.0);
float shape=interior-(1.0-erosion)*0.67;
float aa=max(fwidth(shape)*0.8,0.018);
float mask=smoothstep(-aa,aa+0.07,shape);
float heat=clamp(shape*0.9+broad*0.25,0.0,1.0);
float edge=exp(-abs(shape)*24.0)*smoothstep(0.28,0.58,erosion);
return vec3(mask,heat,edge);
}
vec3 flameColor(vec3 tint,float heat){
vec3 c=mix(tint*0.065,tint*1.35,smoothstep(0.06,0.48,heat));
return mix(c,tint*1.6+vec3(1.0,0.85,0.50),smoothstep(0.48,0.84,heat));
}
`,nt=`
vec2 smokeOptics(vec2 q,vec2 densityGradient,float density,vec3 lightDir){
float dome=sqrt(max(0.015,1.0-dot(q,q)));
vec3 n=normalize(vec3(q-densityGradient*0.13,dome));
float wrap=clamp(dot(n,lightDir)*0.7+0.3,0.0,1.0);
float thickness=dome*(0.3+density*1.1);
float transmission=exp(-thickness*1.7);
float rim=pow(1.0-dome,2.0)*wrap*0.20;
return vec2((0.16+wrap*0.70)*mix(0.55,1.0,transmission)+rim,1.0-exp(-thickness*1.8));
}
`,X=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  `,at=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`,rt=`
float styleStep(float edge,float value){float aa=max(fwidth(value),.012);return smoothstep(edge-aa,edge+aa,value);}
vec3 styleColor(vec3 tint,float light){
vec3 c=mix(tint*.22,tint*.72,styleStep(.38,light));
return mix(c,mix(tint,vec3(1.0),.38)*1.04,styleStep(.70,light));
}
vec3 styleHeat(vec3 tint,float heat){
vec3 c=mix(tint*.24,tint*1.05,styleStep(.38,heat));
return mix(c,mix(tint,vec3(1.0,.88,.51),.62),styleStep(.70,heat));
}
`;function ie(_,$=at,De={},Se=!0,ge={}){const we=new t.ShaderMaterial({uniforms:{...F,...L,...De},defines:{KIND:h,VARIANT:w,TOON:K?1:0,...ge},vertexShader:`uniform float uSize;
`+$,fragmentShader:`uniform float uDetail;
`+(K?rt:"")+_,transparent:!0,depthWrite:!1,side:t.DoubleSide,blending:Se&&!K?t.AdditiveBlending:t.NormalBlending});return E.add(we),we}function he(_,$,De=1){te.add(_);const Se=new t.Mesh(_,$);return Se.frustumCulled=!1,Se.renderOrder=De,z.add(Se),Se}function Ye(_){}function de(_,$,De,Se,ge=1){const we=new t.InstancedBufferGeometry;_.index&&we.setIndex(_.index.clone());for(const C of Object.keys(_.attributes))we.setAttribute(C,_.attributes[C].clone());_.dispose();const Ve=new Float32Array($*4);let Q=(e.seed??((e.index??0)+1)*9187)+Be.length*311;for(let C=0;C<Ve.length;C++)Q=Q*1664525+1013904223>>>0,Ve[C]=Q/4294967296;return we.setAttribute("seed",new t.InstancedBufferAttribute(Ve,4)),Be.push({geometry:we,weight:De,maximum:$}),he(we,Se,ge)}const Ke=`
attribute vec4 seed;
uniform float uStopTime,uEndDuration,uQuantity,uSpread;
uniform float uTime;
uniform float uStretch;
varying vec2 vUv;
varying float vAlpha;
varying float vSeed;
varying float vLife;
varying float vLight;
${Fe}
${_e}
varying vec3 vKeyLight;
void main(){
vKeyLight=normalize(mat3(viewMatrix)*vec3(-0.45,0.8,0.55));
vUv=uv;vSeed=seed.w;vLight=1.0;
float t=uTime,a=seed.x*PI*2.0,r=sqrt(seed.z);
float life=fract(seed.y+t*0.35);
vec3 p=vec3(0.0);vec2 shape=vec2(1.0);
float size=0.05+seed.w*0.06;
vAlpha=0.8;vLife=life;
#if CLOUD == 1
#if KIND == 3
float age=clamp(t/2.8,0.0,1.0);
float rise=1.0-exp(-t*4.0);
float crown=step(0.35,seed.y);
float expansion=(0.25+rise*1.2)*(0.25+seed.z*0.75);
p=vec3(cos(a)*expansion*crown,-1.36+rise*(0.5+seed.y*2.45)+age*0.3,sin(a)*expansion*crown);
p.xz+=vec2(sin(t*1.5+a),cos(t*1.7+a))*age*0.25;
size=(0.3+rise*0.85)*(0.6+seed.w*0.7);
vAlpha=smoothstep(0.02,0.18,t)*pow(1.0-age,1.2)*0.72;
vLife=age;vLight=max(0.0,1.0-t*0.65)*(1.0-crown*seed.y*0.5);
#if VARIANT == 1
p=vec3(cos(a)*r*(0.3+age*1.5),-1.3+rise*(seed.y*0.6)+age*0.4,sin(a)*r*(0.3+age*1.5));size*=0.6;vAlpha*=0.28;
#if TOON == 1
float expand=smoothstep(.02,.34,t);p=vec3(cos(a)*r*expand*2.2,-1.24+seed.y*.35*expand,sin(a)*r*expand*2.2);p.y=-1.2+(p.y+1.2)*uSize;p.xz*=uSize;
size=.6+seed.w*.8;shape=vec2(1.4,.65);vAlpha=smoothstep(.01,.13,t)*(1.0-smoothstep(.3,.85,t))*.12;
#endif
#elif VARIANT == 2
float front=(1.0-exp(-t*2.3))*2.55;float scatter=front*(0.35+seed.z*0.7);p=vec3(cos(a)*scatter,-1.35+sin(age*PI)*(0.12+seed.y*0.40),sin(a)*scatter);size*=0.65;shape=vec2(1.7,0.65);vAlpha*=0.42;
#elif VARIANT == 3
p.xz*=1.5;p.y=-1.3+age*0.6+seed.y*0.35;size*=0.75;vAlpha*=0.55;
#endif
#else
float h=uStopTime<0.0?fract(seed.y+t*0.15):min(1.0,fract(seed.y+uStopTime*0.15)+(t-uStopTime)/uEndDuration);
float spread=0.18+pow(h,0.8)*0.7;
p=vec3(cos(a+h*4.0)*r*spread+sin(h*5.0+t*0.4)*0.25,h*3.5-1.4,sin(a+h*4.0)*r*spread);
size=(0.48+h*0.95)*(0.75+seed.w*0.45);
vAlpha=sin(h*PI)*0.5;vLife=h;
#if VARIANT == 1
p=vec3(cos(a+t*0.08)*r*2.0,-1.12+seed.y*0.45,sin(a+t*0.08)*r*1.6);
size=0.9+seed.w*1.0;shape=vec2(1.5,0.6);vAlpha=0.23;vLife=seed.y;
#elif VARIANT == 2
h=uStopTime<0.0?fract(seed.y+t*0.48):min(1.0,fract(seed.y+uStopTime*0.48)+(t-uStopTime)/uEndDuration);
p=vec3(cos(a+h*7.0)*h*h*0.85,h*3.6-1.4,sin(a+h*7.0)*h*h*0.65);
size=0.18+h*0.9;shape=vec2(1.0,1.25);vAlpha=sin(h*PI)*0.34;vLife=h;
#elif VARIANT == 3
float age=clamp(t/3.5,0.0,1.0),expand=1.0-exp(-t*3.2);
p=vec3(cos(a)*r*expand*1.55,-0.8+seed.y*expand*1.6+age*0.6,sin(a)*r*expand*1.55);
size=(0.3+expand*0.85)*(0.6+seed.w*0.6);
vAlpha=smoothstep(0.0,0.15,t)*pow(1.0-age,1.5)*0.6;vLife=age;
#endif
#endif
#else
#if KIND == 0
life=fract(seed.y+t*0.65);
p=vec3(0.85-life*3.6,sin(a)*r*(0.05+life*0.38),cos(a)*r*(0.05+life*0.38));
size=0.04+seed.w*0.1;vAlpha=pow(1.0-life,1.5);shape=vec2(2.6,0.6);
#if VARIANT == 0
p=vec3(0.65-life*(2.8+seed.z*0.7),sin(a)*r*(0.16+life*0.50),cos(a)*r*(0.16+life*0.50));p.y+=sin(life*9.0-t*5.0+a)*life*0.24;size=0.018+seed.w*0.052;vAlpha=sin(life*PI)*pow(1.0-life,1.2)*0.65;shape=vec2(2.3,0.45);
#elif VARIANT == 1
p.yz*=0.9;shape=vec2(4.8,0.3);p.yz+=vec2(cos(a),sin(a))*sin(life*PI)*0.14;vAlpha*=0.2+0.8*step(0.45,sin(life*24.0+t*12.0+seed.z*9.0));
#elif VARIANT == 2
shape=vec2(2.2,0.6);p.yz*=1.25;p.y-=life*life*0.4;size*=0.42;vAlpha*=0.35+0.35*pow(max(0.0,sin(t*4.0+seed.z*31.0)),6.0);
#else
float spiral=life*12.0-t*3.0+(uQuantity==3.0?floor(seed.x*3.0)*2.094:floor(seed.x*uQuantity)*6.283185307/uQuantity);
p.yz=vec2(cos(spiral),sin(spiral))*((0.26*mix(uSize,1.0,smoothstep(0.0,0.35,life))+life*0.16)*uSpread)+p.yz*0.07;
shape=vec2(2.0,0.6);
#endif
#elif KIND == 1
float phase=fract(seed.y+t*1.7);
if(seed.x<0.26){
p=vec3(-2.4+phase*0.45/uStretch,cos(a)*phase*0.4,sin(a)*phase*0.4);
vAlpha=1.0-phase;size=0.04;shape=vec2(2.0,0.65);
}else if(seed.x>0.58){
float spread=phase*(0.3+seed.z*0.8);
p=vec3(2.4-phase*(0.2+seed.w*0.65)/uStretch,cos(a)*spread,sin(a)*spread);
vAlpha=pow(1.0-phase,1.3);shape=vec2(1.0,3.0);size=0.025+seed.w*0.045;
}else{
p=vec3((phase-0.5)*4.8,cos(a+t*4.0)*0.12*r,sin(a+t*4.0)*0.12*r);
vAlpha=0.6;shape=vec2(2.7,0.5);
}
#if VARIANT == 2
float cycle=t,charge=min(cycle/1.52,1.0),release=smoothstep(1.52,1.60,cycle);
if(seed.x<0.58){float incoming=fract(seed.y+t*(0.45+charge*0.6));float radius=(1.0-incoming)*(0.35+seed.z*0.75);float angle=a-t*2.0;p=vec3(-2.4-(1.0-incoming)*0.7/uStretch,cos(angle)*radius*uSize,sin(angle)*radius*uSize);vAlpha=sin(incoming*PI)*(0.25+charge*0.75)*(1.0-release*0.4);shape=vec2(2.2,0.5);}
else{vAlpha*=release;size*=0.7+release*0.6;p.yz*=1.0+release*0.35;}
#elif VARIANT == 3
float end=seed.x<.32?-1.0:1.0;
phase=fract(seed.y+t*(1.1+seed.w*.8));
float travel=phase*(.45+seed.z*.75)*uSize;
p=vec3(end*2.4-end*travel*.28/uStretch,cos(a)*travel,sin(a)*travel);
size=(.025+seed.z*.045)*uSize;shape=vec2(.38,4.2);
vAlpha=pow(1.0-phase,2.0)*smoothstep(.0,.055,phase)*(1.0-step(.10,seed.w));
#endif
#elif KIND == 2
float spin=a+t*0.15;
p=vec3(cos(spin)*r*1.85,life*1.4,sin(spin)*r*1.85);
vAlpha=sin(life*PI)*0.55;size=0.04+seed.w*0.055;
#if VARIANT == 1
p.y=life*(0.3+r*0.7);p.xz+=vec2(sin(t*2.0+a),cos(t*2.3+a))*life*0.12;shape=vec2(0.8,3.6);size=0.07+seed.w*0.10;
#elif VARIANT == 2
p.y=0.08+life*0.4;p.xz*=0.88+0.12*sin(life*PI);shape=vec2(1.0);vAlpha*=0.5+0.5*pow(max(0.0,sin(t*2.0+seed.z*29.0)),4.0);
#elif VARIANT == 3
p=vec3(cos(spin)*sin(seed.y*PI*0.5),cos(seed.y*PI*0.5),sin(spin)*sin(seed.y*PI*0.5))*1.85;
vAlpha=0.25+0.2*sin(t*2.0+seed.z*6.0);
#endif
#elif KIND == 3
float age=clamp(t/2.8,0.0,1.0);
float dt=max(0.0,t-seed.w*0.1);
float speed=0.4+seed.z*1.6;
p=vec3(cos(a)*speed*dt,-1.35+(2.5+seed.y*3.3)*dt-2.5*dt*dt,sin(a)*speed*dt);
p.y=max(-1.36,p.y);vAlpha=pow(1.0-age,1.7)*0.65;size=0.018+seed.w*0.045;shape=vec2(0.6,2.5);
#if VARIANT == 1
float ray=floor(seed.x*8.0)/8.0*PI*2.0;p=vec3(cos(ray)*dt*speed*0.8,-1.35+dt*(3.0+seed.y*3.5),sin(ray)*dt*speed*0.8);shape=vec2(0.3,6.0);vAlpha*=1.0-smoothstep(0.35,1.25,t);
#if TOON == 1
vec3 discharge=normalize(vec3(cos(a),.6+seed.y*1.8,sin(a)));
p=discharge*(.15+(1.0-exp(-dt*4.0))*(.8+seed.z*2.4))*uSize;p.y-=1.2;vAlpha*=1.0-step(.16,seed.w);
shape=vec2(3.2,.3);size*=uSize;vAlpha*=smoothstep(.06,.13,t);
#endif
#elif VARIANT == 2
p.xz*=1.7;p.y=-1.35+(1.2+seed.y*2.2)*dt-2.5*dt*dt;p.y=max(-1.36,p.y);size*=0.8;shape=vec2(1.0);vAlpha*=0.4;
#elif VARIANT == 3
size*=0.85;shape=vec2(0.7,1.8);
#endif
#elif KIND == 4
float h=uStopTime<0.0?fract(seed.y+t*.3):min(1.0,fract(seed.y+uStopTime*.3)+(t-uStopTime)*.55),spin=h*9.6-t*5.28+a;
float radius=0.09+pow(h,1.45)*1.05+pow(h,4.0)*0.65;
#if TOON == 1
radius+=.22*(1.0-smoothstep(.08,.55,h));
#endif
p=vec3(cos(spin)*radius,h*3.6-1.4,sin(spin)*radius);
p.x+=sin(h*2.6+t*0.5)*h*0.35;
size=0.025+seed.w*0.04;shape=vec2(4.0,0.45);vAlpha=sin(h*PI)*0.5;
#if VARIANT == 0
shape=vec2(7.0,0.23);size*=0.8;vAlpha*=0.65;
#elif VARIANT == 1
radius+=seed.z*0.4;p.xz=vec2(cos(spin),sin(spin))*radius;size=0.012+seed.w*0.035;shape=vec2(1.0,0.8);vAlpha*=0.75;
#elif VARIANT == 2
spin=a-t*2.4;float drift=pow(h,3.0)*(0.3+seed.z*0.8);p=vec3(cos(spin)*(radius+drift),h*3.8-1.4,sin(spin)*(radius+drift));size=0.016+seed.w*0.04;shape=vec2(0.8,2.7);vAlpha=sin(h*PI)*(0.45+0.45*sin(t*13.0+seed.z*19.0));
#else
h=floor(seed.y*6.0)/6.0+0.08;spin=a-t*2.4;radius=0.15+pow(h,1.2)*1.8;p=vec3(cos(spin)*radius,h*3.5-1.4+sin(spin*3.0)*0.07,sin(spin)*radius);size=0.018+seed.w*0.03;shape=vec2(1.0);vAlpha=0.25+pow(max(0.0,sin(seed.z*20.0+t*3.0)),4.0)*0.6;
#endif
#endif
#endif
#if KIND == 4 || KIND == 5
vec3 field=curlFlow(vec3(p.x,p.y+1.4,p.z)*1.1,t);
p+=field*(KIND==4?0.12:0.16)*smoothstep(0.0,0.25,p.y+1.4);
#endif
#if CLOUD == 1
size*=uSize;
#endif
#if KIND == 4
p.xz*=uSize;p.y=(p.y+1.4)*uSize-1.4;
#endif
vLife=clamp(vLife,0.0,1.0);
vec4 mv=modelViewMatrix*vec4(p,1.0);
float scale=length(modelMatrix[1].xyz);
#if KIND == 0 && VARIANT == 2
float spin=t*(1.0+seed.z*3.0)+a;vec3 shard=position*vec3(2.0,.55,.65)*size;
shard.xy=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*shard.xy;
mv=modelViewMatrix*vec4(p+shard,1.0);
#elif TOON == 1 && KIND == 3 && VARIANT == 1 && CLOUD == 0
vec3 direction=normalize(vec3(cos(a),.6+seed.y*1.8,sin(a)));
vec2 along=normalize((modelViewMatrix*vec4(direction,0.0)).xy+vec2(.0001));
mv.xy+=(along*position.x*shape.x+vec2(-along.y,along.x)*position.y*shape.y)*size*scale;
#elif KIND == 4
vec2 tangent=normalize((modelViewMatrix*vec4(-sin(spin),0.1,cos(spin),0.0)).xy);vec2 crossFlow=vec2(-tangent.y,tangent.x);
mv.xy+=(tangent*position.x*shape.x+crossFlow*position.y*shape.y)*size*scale;
#else
mv.xy+=position.xy*size*shape*scale;
#endif
gl_Position=projectionMatrix*mv;
}
`,st=`
uniform vec3 uColor;uniform float uTime;
varying vec2 vUv;varying float vAlpha;varying float vSeed;varying float vLife;varying float vLight;
${Fe}${_e}${nt}${tt}
${h===0?et:""}
varying vec3 vKeyLight;
void main(){
vec2 q=vUv*2.0-1.0;float d=length(q);
#if !(KIND == 0 && VARIANT == 2)
if(d>1.0)discard;
#endif
float alpha=exp(-d*d*5.0)*(1.0-smoothstep(0.65,1.0,d));
vec3 color=mix(uColor,vec3(1.0),pow(1.0-d,8.0)*0.35);
#if CLOUD == 1
vec2 original=q;
float angle=vSeed*6.28+uTime*0.18;
mat2 rotation=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));q=rotation*q;
vec3 coarse=noiseGradient(q*2.8+vec2(vSeed*17.0,-uTime*0.18));
#if TOON == 1
vec3 fine=coarse;
#else
vec3 fine=noiseGradient(q*5.7+vec2(vSeed*31.0,-uTime*0.31));
#endif
float n=coarse.x*0.72+fine.x*0.28;
vec2 gradient=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*(coarse.yz*2.8*0.72+fine.yz*5.7*0.28);
float puff=1.0-smoothstep(0.43,1.0,d+(n-0.5)*0.43);
float body=smoothstep(0.14,0.76,n+(1.0-d)*0.55);
vec2 optics=smokeOptics(original,gradient,n,vKeyLight);
float light=optics.x;
color=uColor*light*1.15;
alpha=puff*body*optics.y*1.35;
#if KIND == 3
float hot=vLight*(0.4+body*0.6);
#if VARIANT == 0
color=mix(uColor*(0.06+light*0.13),uColor*(1.8+hot*2.4)+vec3(pow(hot,3.0)*0.8),smoothstep(0.10,0.65,hot));
#elif VARIANT == 1
color=mix(uColor*0.35,uColor*1.7,hot);
#elif VARIANT == 2
color=uColor*(0.10+light*0.85);
#else
color=uColor*(0.18+light*0.95);
#endif
#else
#if VARIANT == 2
color=uColor*(0.40+light*0.65);
#endif
#endif
#if TOON == 1
color=styleColor(uColor,.20+light*.65+n*.18);
alpha=(1.0-smoothstep(.68,.98,d+(n-.5)*.35))*smoothstep(.18,.42,n+(1.0-d)*.35)*.82;
#if VARIANT == 0
color=mix(styleColor(uColor*.28,light),styleHeat(uColor,hot*.65+n*.3),smoothstep(.10,.65,hot));
#if KIND == 3
color=mix(vec3(.04,.05,.065),vec3(.20,.22,.25),clamp(light,0.0,1.0));
#endif
#elif VARIANT == 1
alpha=exp(-d*d*5.0)*(1.0-smoothstep(.7,1.0,d));color=uColor*(.6+body*.4);
#endif
#endif
#elif KIND == 2
#if VARIANT == 0
float crossShape=min(max(abs(q.x)-0.20,abs(q.y)-0.66),max(abs(q.x)-0.66,abs(q.y)-0.20));
alpha=1.0-smoothstep(-0.02,0.08,crossShape);color=uColor*1.2;
#elif VARIANT == 1
vec3 burn=flameErosion(vec2(vUv.x,vUv.y*1.3),uTime*1.8,vSeed*9.0);
alpha=burn.x*pow(max(0.0,1.0-vUv.y),0.7)*smoothstep(0.0,0.2,vUv.y);color=flameColor(uColor,burn.y*0.7+(1.0-vUv.y)*0.3);
#elif VARIANT == 2
float a=atan(q.y,q.x);float spoke=pow(abs(cos(a*3.0)),28.0);
alpha=(spoke*(1.0-smoothstep(0.4,0.85,d))+exp(-d*d*45.0))*0.85;
#else
alpha=band(max(abs(q.x),abs(q.y))-0.52,0.07);color=uColor*1.3;
#endif
#elif KIND == 0 && VARIANT == 3
alpha=band(abs(q.x)+abs(q.y)-0.64,0.05)+exp(-d*d*35.0)*0.4;
#elif KIND == 0 && VARIANT == 2
alpha=0.8;color*=0.35+0.65*vUv.y;
#elif (KIND == 3 && VARIANT == 3) || (KIND == 4 && VARIANT == 3)
alpha=1.0-smoothstep(0.7,1.0,abs(q.x)+abs(q.y));
color*=0.7+step(q.x,0.0)*0.5;
#endif
#if KIND == 0
color=toonShade(uColor,.46+(1.0-d)*.4);
#endif
#if TOON == 1 && CLOUD == 0
color=styleColor(uColor,.28+(1.0-d)*.5+vLight*.1);
#if KIND == 3 && VARIANT == 1
alpha=exp(-q.y*q.y*35.0)*(1.0-smoothstep(.6,1.0,abs(q.x)));color=uColor*1.3+vec3(pow(1.0-d,3.0)*1.4);
#elif KIND == 4 && VARIANT == 1
color=styleColor(uColor*.55,.3+vSeed*.5);
#elif (KIND == 3 && VARIANT == 0) || (KIND == 4 && VARIANT == 2)
color=styleHeat(uColor,.50+(1.0-d)*.35);
#endif
#endif
gl_FragColor=vec4(color,alpha*vAlpha*uDetail);
${X}
}
`;function U(){}if(!(ht({THREE:t,spec:e,cap:B,uniforms:F,animated:H,mesh:he,instanced:de,shader:ie,output:X,variation:Ae})||dt({THREE:t,spec:e,cap:B,uniforms:F,animated:H,mesh:he,instanced:de,shader:ie,noise:Fe,output:X})||jt({THREE:t,spec:e,cap:B,uniforms:F,materials:E,animated:H,mesh:he,instanced:de,shader:ie,output:X})||kt({THREE:t,spec:e,cap:B,uniforms:F,geometries:te,materials:E,animated:H,mesh:he,instanced:de,shader:ie,output:X})||s({THREE:t,spec:e,cap:B,uniforms:F,geometries:te,animated:H,mesh:he,instanced:de,shader:ie,output:X})||u({THREE:t,spec:e,cap:B,uniforms:F,lifeUniforms:L,materials:E,mesh:he,instanced:de,shader:ie,output:X})||p({THREE:t,spec:e,cap:B,mesh:he,instanced:de,shader:ie,output:X})||i({THREE:t,kind:h,variant:w,cap:B,uniforms:F,lifeUniforms:L,materials:E,mesh:he,instanced:de,shader:ie,output:X})||y({THREE:t,kind:h,variant:w,instanced:de,shader:ie,output:X})||g({THREE:t,spec:e,kind:h,variant:w,cap:B,group:z,uniforms:F,lifeUniforms:L,geometries:te,materials:E,allocations:Be,animated:H,mesh:he,instanced:de,corePart:xe,shader:ie,noise:Fe,output:X})))if(w>=4);else{let _=function(De,Se,ge){const we=ie(`
uniform vec3 uColor;uniform float uTime;uniform float uRole;
varying vec2 vUv;${Fe}
void main(){
vec2 p=vUv*2.0-1.0;float r=length(p),a=atan(p.y,p.x);
float rays=pow(abs(sin(a*(uRole<0.5?6.0:9.0)+uTime*2.0)),20.0);
float halo=exp(-r*r*7.5)*0.5;
float core=exp(-r*r*75.0);
float crown=band(r-(0.38+sin(uTime*9.0)*0.025),0.012)*(0.4+0.6*pow(abs(sin(a*8.0-uTime*3.0)),4.0));
float alpha=(halo+core*0.8+rays*exp(-r*5.0)*0.7+crown*0.4)*(1.0-smoothstep(0.8,1.0,r));
#if KIND == 1
#if VARIANT == 0
float aperture=band(r-0.34,0.022)*(0.45+0.55*pow(abs(cos(a*3.0-uTime*1.4)),8.0));
float splash=pow(max(0.0,cos(a*7.0+sin(a*11.0+uTime*6.0))),14.0)*exp(-r*4.2);
alpha=core+halo*0.65+(uRole<0.5?aperture:splash)*0.7;
#elif VARIANT == 1
float cycle=fract(uTime*1.2-uRole*0.38);
alpha=core*0.6+halo*0.35+band(r-cycle*0.85,0.026)*(1.0-cycle)*0.85;
alpha+=pow(max(0.0,cos(a*4.0-uTime)),18.0)*exp(-r*5.0)*0.35;
#elif VARIANT == 2
float phase=uTime,release=smoothstep(1.52,1.60,phase),impact=smoothstep(1.61,1.65,phase);
if(uRole<0.5){
float intake=fract(r*2.5+phase*1.1);
float iris=pow(max(0.0,cos(a*5.0-r*9.0+phase*2.5)),12.0);
alpha=(core*1.2+halo*0.65+iris*exp(-r*3.5)*0.65+band(intake-0.5,0.055)*(1.0-r)*0.25)*(0.1+min(phase/1.52,1.0));
}else{
float turbulence=noise2(p*7.0+vec2(phase*2.0,-phase*3.0));
float corona=exp(-pow((r-0.28-(turbulence-0.5)*0.14)*12.0,2.0));
float shock=fract(max(0.0,phase-1.62)*1.7);
alpha=(core*1.5+halo*0.5+corona*0.5+band(r-shock*0.88,0.026)*sin(shock*PI)*0.65)*impact;
}
#else
float jitter=noise2(vec2(cos(a),sin(a))*7.0+floor(uTime*18.0));
float forks=pow(max(0.0,cos(a*(uRole<0.5?5.0:11.0)+jitter*4.0)),24.0);
core=exp(-r*r*100.0);
halo=exp(-r*r*5.5);
float streak=exp(-p.y*p.y*1100.0)*exp(-abs(p.x)*5.0);
alpha=core+halo*.42+forks*exp(-r*9.0)*.55+streak*.18;
#endif
alpha*=1.0-smoothstep(0.85,1.0,r);
#endif
vec3 color=uColor*(1.1+core)+vec3(core*0.45);
#if KIND == 1 && VARIANT == 3
color=uColor*(.9+core)+vec3(core*1.7);
#endif
gl_FragColor=vec4(color,alpha*(0.88+sin(uTime*17.0)*0.12)*uDetail);${X}
}`,$,{uRole:{value:ge}}),Ve=he(new t.PlaneGeometry(Se,Se),we,4);return Ve.position.x=De,Ve};h===5?de(new t.PlaneGeometry(1,1),B,1,ie(st,Ke,{},!1,{CLOUD:1}),0):(de(h===0&&w===2?new t.OctahedronGeometry(.7):new t.PlaneGeometry(1,1),B,h===3?.86:1,ie(st,Ke,{},!0,{CLOUD:0}),3),h===3&&de(new t.PlaneGeometry(1,1),Math.min(w===0?116:128,Math.ceil(B*.14)),.14,ie(st,Ke,{},!1,{CLOUD:1}),0));const $="varying vec2 vUv;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(0.0,0.0,0.0,1.0);mv.xy+=position.xy*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;}";if(h===1){let De=function(ge,we,Ve=0){};_(-2.4,w===2?2.1:w===3?1.8:1,0),_(2.4,w===2?2.6:w===3?2.5:1.4,1);const Se=`varying vec2 vUv;varying float vArcFade;uniform vec3 uColor;
void main(){float edge=abs(vUv.y*2.0-1.0),core=exp(-edge*edge*130.0),sheath=exp(-edge*edge*26.0),halo=exp(-edge*edge*5.0);
float alpha=(core+sheath*.5+halo*.23)*(1.0-smoothstep(.75,1.0,edge))*vArcFade;
gl_FragColor=vec4(uColor*(.9+sheath*.65)+vec3(core*1.8),alpha);${X}}`;if(w<2,w===2){const ge=[],we=[],Ve=[];for(let ae=0;ae<5;ae++){const r=ge.length/3;for(let v=0;v<=64;v++)for(let b=0;b<2;b++)ge.push(v/64,b*2-1,ae),we.push(v/64,b);for(let v=0;v<64;v++){const b=r+v*2;Ve.push(b,b+1,b+2,b+1,b+3,b+2)}}const Q=new t.BufferGeometry;Q.setAttribute("position",new t.Float32BufferAttribute(ge,3)),Q.setAttribute("uv",new t.Float32BufferAttribute(we,2)),Q.setIndex(Ve),he(Q,ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vBlade;${Fe}
void main(){float phase=uTime,h=vUv.x,edge=abs(vUv.y*2.0-1.0);float release=smoothstep(1.52,1.60,phase);
float head=clamp((phase-1.52)*10.0,0.0,1.08);float gate=1.0-smoothstep(head-0.035,head,h);
float fiber=0.6+0.4*noise2(vec2(h*24.0-uTime*25.0,edge*5.0+vBlade));float core=exp(-edge*edge*24.0);
float a=(1.0-smoothstep(0.55,1.0,edge))*fiber*release*gate;
if(vBlade<0.5)a=max(a,exp(-edge*edge*90.0)*0.09);
gl_FragColor=vec4(uColor*(1.5+core*0.5)+vec3(core*0.65),a*(vBlade<0.5?0.95:0.5));${X}}`,`uniform float uTime;varying vec2 vUv;varying float vBlade;
void main(){vUv=uv;float h=position.x,id=position.z;vBlade=id;float phase=uTime;float release=smoothstep(1.52,1.60,phase);
float a=id*1.256637+uTime*0.25;float profile=pow(max(0.0,sin(h*3.14159)),0.55);float diamonds=pow(abs(sin(h*12.56637-phase*3.0)),3.0);
float width=(id<0.5?0.035:0.05+profile*(0.12+diamonds*0.14))*uSize;
if(id>0.5)width*=release;float bend=sin(h*15.0-id+uTime*9.0)*0.035*profile*release*uSize;
vec3 p=vec3(h*4.8-2.4,cos(a)*(position.y*width+bend),sin(a)*(position.y*width+bend));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`),3);const C=ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vFade;void main(){float edge=abs(vUv.y*2.0-1.0);float core=exp(-edge*edge*16.0);gl_FragColor=vec4(uColor*1.8+vec3(core*0.35),core*vFade*uDetail);${X}}`,`attribute vec4 seed;uniform float uTime;uniform float uStretch;varying vec2 vUv;varying float vFade;
void main(){vUv=uv;float phase=uTime,h=uv.x;float charge=min(phase/1.52,1.0);float a=seed.x*6.28318-h*2.6-uTime*2.1;
float r=(1.0-h)*(0.35+charge*0.65);vec3 p=vec3(-2.4-(1.0-h)*(0.3+seed.y*0.55)/uStretch,cos(a)*r*uSize,sin(a)*r*uSize);
p.yz+=vec2(cos(a),sin(a))*position.y*0.028*uSize;
vFade=sin(h*3.14159)*(0.15+charge*0.8)*(1.0-smoothstep(1.55,1.75,phase)*0.40);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`);de(new t.PlaneGeometry(1,1,32,1),7,.016,C,3)}for(const ge of[-1,1]){const we=ie(`uniform vec3 uColor;uniform float uTime;uniform float uEnd;varying vec2 vUv;${Fe}
void main(){vec2 p=vUv*2.0-1.0;float r=length(p),a=atan(p.y,p.x);float alpha;
#if VARIANT == 0
alpha=band(r-0.58,0.018)+band(r-0.76,0.008)*step(0.65,sin(a*8.0-uTime));
#elif VARIANT == 1
float wave=fract(uTime*1.2);alpha=band(r-wave*0.92,0.024)*(1.0-wave)+band(r-0.3,0.018);
#elif VARIANT == 2
float phase=uTime,charge=min(phase/1.52,1.0),release=smoothstep(1.61,1.65,phase);
if(uEnd<0.0){float iris=pow(max(0.0,cos(a*5.0-r*6.0-uTime*2.5)),10.0);alpha=(band(r-0.48,0.016)+iris*band(r-0.64,0.09))*charge+exp(-r*r*18.0)*(0.1+charge*0.6);}
else{float pulse=fract(max(0.0,phase-1.62)*1.7);alpha=(band(r-0.48,0.02)*0.65+band(r-pulse*0.94,0.035)*(1.0-pulse)+pow(max(0.0,cos(a*9.0+uTime*5.0)),12.0)*exp(-r*4.0))*release;}
#else
float n=noise2(vec2(a*12.0,floor(uTime*16.0)));alpha=band(r-0.55-n*0.18,0.018)+pow(max(0.0,sin(a*11.0+uTime*5.0)),32.0)*exp(-r*2.0)*0.5;
#endif
gl_FragColor=vec4(uColor*1.4,alpha*0.8*uDetail);${X}}`,at,{uEnd:{value:ge}}),Ve=he(new t.PlaneGeometry(ge<0?1:1.3,ge<0?1:1.3),we,2);Ve.rotation.y=Math.PI/2,Ve.position.x=ge*2.4}}if(h===3){if(w===2){const ae=[],r=[],v=[];for(let Ge=0;Ge<7;Ge++){const Pe=ae.length/3;for(const[Le,vt]of[[0,0],[1,0],[0,1],[1,1]])ae.push(Le-.5,vt-.5,Ge),r.push(Le,vt);v.push(Pe,Pe+1,Pe+2,Pe+2,Pe+1,Pe+3)}const b=new t.BufferGeometry;b.setAttribute("position",new t.Float32BufferAttribute(ae,3)),b.setAttribute("uv",new t.Float32BufferAttribute(r,2)),b.setIndex(v);const W=he(b,ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vFade,vSeed;varying vec3 vKeyLight;${Fe}${_e}${nt}
void main(){vec2 q=vUv*2.0-1.0;float turn=uTime*(.9+fract(vSeed*.37)) +vSeed*2.4;q=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*q;
vec3 n=noiseGradient(q*2.6+vec2(vSeed*17.0,-uTime*.65));float d=length(q)+(n.x-.5)*.30;vec2 optics=smokeOptics(q,n.yz*2.6,n.x,vKeyLight);
float a=(1.0-smoothstep(.68,.96,d))*smoothstep(.13,.40,n.x)*vFade;
vec3 c=uColor*(.12+optics.x*.4);
#if TOON == 1
c=styleColor(uColor*.52,.16+optics.x*.55+n.x*.18);
#endif
gl_FragColor=vec4(c,a*.86);${X}
}`,`uniform float uTime;varying vec2 vUv;varying float vFade,vSeed;varying vec3 vKeyLight;
void main(){vUv=uv;float id=position.z;vSeed=id;float seed=fract(id*.618034),t=max(.0,uTime-seed*.14);
float a=id*2.39996-t*.25,grow=1.0-exp(-t*6.0),roll=t*(1.5+seed*.4);
float r=.16+grow*(1.05+seed*.45)+t*.28;
vec3 p=vec3(cos(a)*r,-1.35+(sin(min(roll,3.14159))*.58+.08)*grow,sin(a)*r);p.y=-1.35+(p.y+1.35)*uSize;p.xz*=uSize;
vec4 mv=modelViewMatrix*vec4(p,1.0);mv.xy+=position.xy*vec2(1.15+seed*.5,.85+seed*.3)*grow*(1.0+t*.25)*uSize*length(modelMatrix[1].xyz);
vFade=smoothstep(.0,.08,t)*(1.0-smoothstep(.80+seed*.25,1.65+seed*.2,t));vKeyLight=normalize(mat3(viewMatrix)*vec3(-.45,.8,.55));gl_Position=projectionMatrix*mv;
}`,{},!1),1);W.material.userData.ownLifecycle=!0;const se=ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vFade;varying float vSeed;${Fe}
void main(){vec2 q=vUv*2.0-1.0;float n=fbm(vec2(q.x*3.0+vSeed*15.0,q.y*4.0-uTime));float width=(0.3+vUv.y*0.5)*(0.55+n*0.6);float a=(1.0-smoothstep(width*0.5,width,abs(q.x)))*sin(vUv.y*PI)*smoothstep(0.22,0.62,n);vec3 c=uColor*(.13+n*.34);
#if TOON == 1
c=styleColor(uColor*.7,.20+n*.70);a=(1.0-smoothstep(width*.75,width,abs(q.x)))*sin(vUv.y*PI)*smoothstep(.22,.42,n);
#endif
gl_FragColor=vec4(c,a*vFade*.42);${X}}`,`attribute vec4 seed;uniform float uTime;varying vec2 vUv;varying float vFade;varying float vSeed;
void main(){vUv=uv;vSeed=seed.w;float t=uTime,dt=max(0.0,t-seed.w*0.10),a=seed.x*6.28318;float rise=1.0-exp(-dt*8.0),h=uv.y;
float r=h*rise*(0.35+seed.z*1.0)+dt*0.2;vec3 p=vec3(cos(a)*r,h*rise*(.7+seed.y*1.0)-h*dt*dt*0.75,sin(a)*r);
p*=uSize;p.y-=1.34;vec4 mv=modelViewMatrix*vec4(p,1.0);mv.x+=position.x*(0.16+h*0.75)*rise*uSize*length(modelMatrix[1].xyz);
vFade=smoothstep(0.01,0.10,dt)*(1.0-smoothstep(0.25+seed.y*0.15,1.2,dt));gl_Position=projectionMatrix*mv;}`,{},!1,{CLOUD:1});de(new t.PlaneGeometry(1,1,1,12),18,.045,se,2);const me=ie(`uniform vec3 uColor;varying float vFade;varying vec3 vN;void main(){float l=0.3+max(0.0,dot(normalize(vN),normalize(vec3(-0.5,0.8,0.3))));vec3 c=uColor*l*.25;
#if TOON == 1
c=styleColor(uColor*.35,l*.65);
#endif
gl_FragColor=vec4(c,vFade*uDetail);${X}}`,`attribute vec4 seed;uniform float uTime;varying float vFade;varying vec3 vN;
void main(){float t=uTime,a=seed.x*6.28318;vec3 p=position*vec3(1.3,0.4,0.8)*(0.4+seed.w);float spin=a+t*7.0;mat2 rot=mat2(cos(spin),-sin(spin),sin(spin),cos(spin));p.xy=rot*p.xy;vec3 n=normal;n.xy=rot*n.xy;vN=normalMatrix*n;
p+=vec3(cos(a)*t*(0.8+seed.z),max(0.02,(1.8+seed.y*1.8)*t-3.0*t*t),sin(a)*t*(0.8+seed.z));p*=uSize;p.y-=1.35;vFade=smoothstep(0.0,0.05,t)*(1.0-smoothstep(0.55,1.5,t));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,{},!1);de(new t.TetrahedronGeometry(.075),28,.055,me,3)}if(w===3){const ae=[],r=[],v=[],b=[];for(let me=0;me<18;me++){const Ge=me<9?me/9:(me-9+.5)/9,Pe=Ge*Math.PI*2,Le=me===0?0:.25+me%3*.12,vt=1.3+me%4*.35,it=[Math.cos(Pe)*Le,0,Math.sin(Pe)*Le],ut=[[0,-.12,0],[.19,.4,0],[0,.4,.19],[-.19,.4,0],[0,.4,-.19],[Math.cos(Pe)*.35,vt,Math.sin(Pe)*.35]];for(const At of[[0,2,1],[0,3,2],[0,4,3],[0,1,4],[5,1,2],[5,2,3],[5,3,4],[5,4,1]])for(const Dt of At)ae.push(...ut[Dt]),r.push(...it),v.push(Ge),b.push(me)}const W=new t.BufferGeometry;W.setAttribute("position",new t.Float32BufferAttribute(ae,3)),W.setAttribute("aCenter",new t.Float32BufferAttribute(r,3)),W.setAttribute("aSeed",new t.Float32BufferAttribute(v,1)),W.setAttribute("aUnit",new t.Float32BufferAttribute(b,1)),W.computeVertexNormals();const se=ie(`uniform vec3 uColor;uniform float uTime;varying vec3 vN;varying vec3 vCrystal;varying float vFade;${Fe}
void main(){float light=0.3+max(dot(normalize(vN),normalize(vec3(-0.6,0.8,0.3))),0.0);
float n=noise2(vCrystal.xy*8.0+vCrystal.z*5.0);float crack=1.0-smoothstep(0.03,0.12,abs(sin(vCrystal.y*17.0+vCrystal.x*23.0+n*4.0)));
#if TOON == 1
crack=1.0-smoothstep(.04,.13,abs(sin(vCrystal.y*7.0+vCrystal.x*9.0+n)));
#endif
float fracture=smoothstep(0.10,0.35,uTime)*crack;float dissolve=smoothstep(0.0,0.14,n-(uTime-0.8)*0.65);
vec3 c=uColor*(0.3+light*0.6+fracture*0.8)+vec3(pow(light,6.0)*0.3);
#if TOON == 1
c=styleColor(uColor,.14+light*.55+fracture*.22);
#endif
gl_FragColor=vec4(c,vFade*dissolve);${X}}`,`attribute vec3 aCenter;attribute float aSeed,aUnit;uniform float uTime,uQuantity;varying vec3 vN;varying vec3 vCrystal;varying float vFade;
void main(){vCrystal=position;float t=uTime,growth=smoothstep(0.0,0.16,t),flight=max(0.0,t-0.24);vec3 p=position*growth*uSize;float a=aSeed*6.28318;float spin=flight*(aSeed-0.5)*2.0;mat2 rot=mat2(cos(spin),-sin(spin),sin(spin),cos(spin));p.xy=rot*p.xy;vec3 n=normal;n.xy=rot*n.xy;vN=normalMatrix*n;
p+=aCenter+vec3(cos(a)*flight*1.5,-1.35+flight*(1.3+aSeed)-flight*flight*2.0,sin(a)*flight*1.5);vFade=(1.0-smoothstep(0.8,1.7,t))*step(aUnit,uQuantity-.5);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,{},!1);he(W,se,2).name="ice-shatter-crystals"}if(w===3){const ae=ie(`uniform vec3 uColor;varying float vFade;varying vec3 vN;void main(){float light=0.35+max(dot(normalize(vN),normalize(vec3(-0.6,0.8,0.4))),0.0);vec3 c=uColor*(.7+light);
#if TOON == 1
c=styleColor(uColor,light*.7);
#endif
gl_FragColor=vec4(c,vFade*uDetail);${X}}`,`
attribute vec4 seed;uniform float uTime;varying float vFade;varying vec3 vN;
void main(){float t=uTime,a=seed.x*6.28318;float dt=max(0.0,t-seed.w*0.1);float speed=0.5+seed.z*1.4;vec3 c=vec3(cos(a)*dt*speed,max(-1.32,-1.32+(2.0+seed.y*3.8)*dt-2.4*dt*dt),sin(a)*dt*speed);vec3 p=position;p.y*=2.2;float spin=a+t*2.0;mat2 rot=mat2(cos(spin),-sin(spin),sin(spin),cos(spin));p.xy=rot*p.xy;p*=0.6+seed.z;vN=normalMatrix*normal;vFade=pow(max(0.0,1.0-t/2.8),1.3);gl_Position=projectionMatrix*modelViewMatrix*vec4(c+p,1.0);}
`,{},!1);de(new t.OctahedronGeometry(.12),Math.ceil(B*.08),.08,ae,2)}const De=[],Se=[],ge=[];for(let ae=0;ae<10;ae++){const r=De.length/3;for(let v=0;v<=16;v++)for(let b=0;b<2;b++)De.push(b*2-1,v/16,ae/10*2*Math.PI),Se.push(b,v/16);for(let v=0;v<16;v++){const b=r+v*2;ge.push(b,b+1,b+2,b+1,b+3,b+2)}}const we=new t.BufferGeometry;we.setAttribute("position",new t.Float32BufferAttribute(De,3)),we.setAttribute("uv",new t.Float32BufferAttribute(Se,2)),we.setIndex(ge);const Ve=ie(`
uniform vec3 uColor;uniform float uTime;varying vec2 vUv;${Fe}
void main(){float t=uTime;float side=1.0-smoothstep(0.1,1.0,abs(vUv.x*2.0-1.0));float n=fbm(vec2(vUv.x*4.0,vUv.y*8.0-t*4.0));float mask=smoothstep(0.2,0.75,n+side*0.3);float life=smoothstep(0.0,0.1,t)*(1.0-smoothstep(0.15,0.75,t));vec3 c=uColor*1.5;
#if TOON == 1
c=styleHeat(uColor,.25+n*.6);mask=smoothstep(.32,.46,n+side*.3);
#endif
gl_FragColor=vec4(c,side*mask*life*(1.0-vUv.y)*0.6);${X}}
`,`
uniform float uTime;varying vec2 vUv;
void main(){vUv=uv;float t=uTime,h=position.y,a=position.z;float growth=1.0-exp(-t*7.0);float height=2.0+sin(a*7.1)*0.7;float rad=h*growth*(0.55+sin(a*4.0)*0.18);
vec3 p=vec3(cos(a)*rad,-1.35+h*height*growth,sin(a)*rad);float width=(1.0-h)*0.35*growth;
p.xz+=vec2(-sin(a),cos(a))*position.x*width;p.y-=max(0.0,t-0.5)*h*0.6;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}
`,{},w!==2);w===0?(he(we,Ve,2),void 0):we.dispose();const Q=ie(`
uniform vec3 uColor;uniform float uTime;varying vec2 vUv;${Fe}
void main(){vec2 p=vUv*2.0-1.0;float r=length(p),t=uTime;float radius=(1.0-exp(-t*3.5))*0.82;float wave=exp(-pow((r-radius)*45.0,2.0));float dust=exp(-pow((r-radius+0.07)*14.0,2.0))*fbm(p*8.0)*0.45;float fade=pow(max(0.0,1.0-t/2.4),2.0);float alpha=(wave*0.7+dust)*fade;
#if VARIANT == 0
alpha*=0.22;
#elif VARIANT == 1
alpha=(wave*.22+dust*.28+exp(-r*r*12.0)*.18)*smoothstep(.0,.08,t)*(1.0-smoothstep(.32,.8,t));
#elif VARIANT == 2
float corrugation=noise2(p*14.0);float compress=pow(max(0.0,cos((r-radius)*110.0+corrugation*2.0)),12.0);
float wake=exp(-pow((r-radius+0.055)*20.0,2.0));alpha=(wave*0.24+compress*wake*0.20)*fade*(1.0-smoothstep(0.4,1.1,t));
#else
float a=atan(p.y,p.x);alpha=(wave*0.35+band(r-radius*0.55,0.004)*step(0.1,cos(a*12.0)))*fade;
#endif
vec3 c=uColor*(.7+wave);
#if TOON == 1
c=styleColor(uColor,.35+wave*.5);
#if VARIANT == 1
c=pow(uColor,vec3(.55))*vec3(.65,1.4,1.0)+vec3(wave*.2);
#endif
#endif
gl_FragColor=vec4(c,alpha);${X}}
`),C=he(new t.PlaneGeometry(7,7),Q,2);C.rotation.x=-Math.PI/2,C.position.y=-1.36}}let I=null,ne=null,Ce=null;const Xe=h===0&&w===0?z.children.slice():[];function Qe(){if(h!==0)return;if(w===0){let C=function(it,ut,At){};const ae=[],r=[],v=[],b=[];C(0,6,12);for(let it=1;it<=9;it++)C(it,4,4);for(let it=10;it<=15;it++)C(it,32,4);const W=new t.BufferGeometry;W.setAttribute("position",new t.Float32BufferAttribute(ae,3)),W.setAttribute("uv",new t.Float32BufferAttribute(r,2)),W.setAttribute("aPart",new t.Float32BufferAttribute(v,1)),W.setIndex(b);const se={uImpactUp:{value:new t.Vector3(0,1,0)},uImpactSurface:{value:0},uImpactPlaneNormal:{value:new t.Vector3(1,0,0)}};I=he(W,ie(`uniform vec3 uColor;uniform float uImpactProgress,uImpactSurface;varying vec2 vUv;varying float vPart,vSurface;
void main(){float t=uImpactProgress*2.0;if(uImpactSurface>.5&&vSurface<-.012)discard;
float heat,alpha;
if(vPart<.5){heat=.96;alpha=1.0-smoothstep(.075,.15,t);}
else if(vPart<9.5){heat=(1.0-vUv.x)*.8+.14+sin(vUv.y*6.283185)*.06;alpha=(1.0-smoothstep(.085,.20,t))*smoothstep(0.0,.015,t);}
else{heat=.35+.55*sin(vUv.x*3.141593);alpha=smoothstep(.045,.09,t)*(1.0-smoothstep(.42,.72,t));}
vec3 c=mix(uColor*.55,mix(uColor,vec3(1.0,.68,.16),.8),smoothstep(.05,.55,heat));
c=mix(c,vec3(1.0,.96,.76),smoothstep(.50,.95,heat));
if(vPart>9.5){float rim=pow(abs(sin(vUv.y*6.283185)),6.0);c=mix(uColor*vec3(1.0,.48,.12),vec3(1.0,.68,.18),rim*.65);if(vPart>12.5){alpha*=.16;c=uColor;}}
if(alpha<.005)discard;gl_FragColor=vec4(c,alpha);${X}}
`,`attribute float aPart;uniform float uImpactProgress,uLifeOrigin;uniform vec3 uImpactPlaneNormal;
varying vec2 vUv;varying float vPart,vSurface;
void main(){float t=uImpactProgress*2.0,h=uv.x,a=uv.y*6.283185;vec3 p;
float grow=1.0-exp(-t*34.0),recoil=.05+max(t-.015,0.0)*1.2;
if(aPart<.5){float theta=h*3.141593;float radius=(.10+.25*grow)*(1.0-smoothstep(.07,.17,t));
p=vec3(recoil,0,0)+vec3(cos(theta)*.7,sin(theta)*cos(a),sin(theta)*sin(a))*radius;
}else if(aPart<9.5){
float seed=fract(sin(aPart*17.13+2.8)*4375.3),angle=aPart*2.399963+seed*.4;
vec3 ray=normalize(vec3(.18+seed*.45,cos(angle),sin(angle))),side=normalize(cross(ray,vec3(1,0,0))),up=cross(ray,side);
float reach=(.85+seed*.8)*grow,retire=1.0-smoothstep(.085,.20,t);
float width=sin(pow(h,.7)*3.141593)*(.10+seed*.035)*retire;
p=vec3(recoil,0,0)+ray*(h*reach)+side*sin(h*3.141593)*.035*sin(aPart+t*14.0);
p+=(side*cos(a)+up*sin(a))*width;
}else{
float id=mod(aPart-10.0,3.0),open=1.0-exp(-max(t-.045,0.0)*24.0);
float span=(id<.5?1.8:id<1.5?1.25:1.05)*(1.0-smoothstep(.25,.70,t));
float angle=(id<.5?-.85:id<1.5?2.65:2.72)+t*.26+h*span;
float radius=(.32+.75*open+max(t-.1,0.0)*.13)*(id<.5?1.0:id<1.5?.94:1.05);
float thickness=(.022+.028*sin(h*3.141593))*(1.0-smoothstep(.45,.72,t))*(aPart>12.5?2.2:1.0);
p=vec3(recoil+.035*sin(angle*2.0+id),cos(angle)*radius,sin(angle)*radius);
p+=vec3(sin(a),cos(a)*cos(angle),cos(a)*sin(angle))*thickness;
}
vUv=uv;vPart=aPart;vSurface=dot(p,uImpactPlaneNormal);
gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize*(.35+.65*uLifeOrigin),1.0);
}`,se,!1),5),I.name="lifecycle-impact",I.visible=!1,I.material.forceSinglePass=!0;const me=[],Ge=[],Pe=[],Le=[];for(let it=0;it<17;it++){const ut=Pe.length;for(const[At,Dt]of[[0,0],[1,0],[0,1],[1,1]])me.push(At-.5,Dt-.5,0),Ge.push(At,Dt),Pe.push(it);Le.push(ut,ut+1,ut+2,ut+1,ut+3,ut+2)}const vt=new t.BufferGeometry;vt.setAttribute("position",new t.Float32BufferAttribute(me,3)),vt.setAttribute("uv",new t.Float32BufferAttribute(Ge,2)),vt.setAttribute("aPart",new t.Float32BufferAttribute(Pe,1)),vt.setIndex(Le),Ce=he(vt,ie(`uniform vec3 uColor;uniform float uImpactProgress,uDensity,uImpactSurface;varying vec2 vUv;varying float vPart,vSurface;
${Fe}
float segmentDistance(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/max(dot(v,v),.00001),0.0,1.0));}
void main(){float t=uImpactProgress*2.0,seed=fract(sin(vPart*17.13+2.8)*4375.3);vec2 q=vUv*2.0-1.0;float alpha;vec3 c;
if(vPart>15.5){
if(uImpactSurface<.5)discard;
float r=length(q),mainLine=10.0,twig=10.0;
for(int i=0;i<7;i++){
float id=float(i),rnd=fract(sin(id*17.13+4.1)*4375.3),angle=id*.897598+(rnd-.5)*.38;
vec2 d=vec2(cos(angle),sin(angle)),side=vec2(-d.y,d.x);
vec2 a=d*.045,b=d*(.22+rnd*.08)+side*(rnd-.5)*.12,c=d*(.43+rnd*.09)-side*(rnd-.5)*.14,end=d*(.61+rnd*.21)+side*(rnd-.5)*.20;
mainLine=min(mainLine,min(segmentDistance(q,a,b),min(segmentDistance(q,b,c),segmentDistance(q,c,end))));
vec2 fork=c+side*(.16+rnd*.09)+d*.09;
twig=min(twig,min(segmentDistance(q,b,b-side*.18+d*.15),segmentDistance(q,c,fork)));
twig=min(twig,segmentDistance(q,fork,fork+d*.12-side*.07));
}
float width=mix(.019,.006,smoothstep(.05,.8,r));
float line=1.0-smoothstep(width*.45,width,mainLine);
line=max(line,(1.0-smoothstep(.003,.008,twig))*.7);
float glow=exp(-min(mainLine,twig)*45.0)*.28;
float mask=(1.0-smoothstep(.70,.88,r))*smoothstep(.015,.06,r);
float cooling=smoothstep(1.1,2.0,t),retire=1.0-smoothstep(1.35+r*.22,2.0,t);
float reveal=smoothstep(r*.09,r*.09+.035,t);
alpha=(line+glow)*mask*reveal*retire;
float heat=line*(1.0-cooling)*(.65+.35*(1.0-r));
c=mix(uColor*vec3(.40,.10,.03),vec3(1.0,.56,.10),heat);
c=mix(c,vec3(1.0,.86,.40),pow(heat,4.0));
}else if(vPart<4.0){float f=noise2(q*3.0+vec2(vPart*3.1,-t*.35));float r=length(q)+(f-.5)*.28;
alpha=(1.0-smoothstep(.4,.95,r))*smoothstep(.14,.30,t)*(1.0-smoothstep(.5,1.2,t))*.12;
c=mix(vec3(.09,.06,.04),vec3(.24,.17,.11),f);
}else{float enabled=1.0-step(floor(3.0+clamp(uDensity,0.0,1.0)*9.0),vPart-4.0);
alpha=(1.0-smoothstep(.15,1.0,abs(q.x)))*sin(vUv.y*3.141593)*smoothstep(.015,.045,t)*(1.0-smoothstep(.20+seed*.25,.40+seed*.40,t))*enabled;
c=mix(uColor*.65,vec3(1.0,.90,.55),vUv.y);
}
if(vPart<15.5)alpha*=mix(1.0,smoothstep(-.02,.06,vSurface),uImpactSurface);
if(alpha<.005)discard;gl_FragColor=vec4(c,alpha);${X}}`,`attribute float aPart;uniform float uImpactProgress,uLifeOrigin;uniform vec3 uImpactUp,uImpactPlaneNormal;varying vec2 vUv;varying float vPart,vSurface;
void main(){float t=uImpactProgress*2.0,seed=fract(sin(aPart*17.13+2.8)*4375.3),angle=aPart*2.399963;vec3 ray=normalize(vec3(.35+seed*.5,cos(angle),sin(angle)));
vPart=aPart;vUv=uv;float scale=uSize*(.35+.65*uLifeOrigin);
if(aPart>15.5){vec3 n=normalize(uImpactPlaneNormal),helper=abs(n.y)<.9?vec3(0,1,0):vec3(0,0,1);
vec3 right=normalize(cross(helper,n)),up=cross(n,right);vec3 pos=(right*position.x+up*position.y)*1.8+n*.012;
vSurface=0.0;gl_Position=projectionMatrix*modelViewMatrix*vec4(pos*scale,1.0);
}else{vec3 center;vec2 offset;
if(aPart<4.0){center=vec3(.18,0,0)+ray*(.25+t*.25)+uImpactUp*max(t-.35,0.0)*.18;offset=position.xy*(.45+seed*.15+t*.20);}
else{float age=max(0.0,t-.015);center=vec3(.08,0,0)+ray*(.12+age*(4.0+seed*2.5)/(1.0+age*2.0))-uImpactUp*age*age*.45;offset=position.xy*vec2(.018+seed*.014,.12+seed*.10);}
vSurface=dot(center,uImpactPlaneNormal);vec4 mv=modelViewMatrix*vec4(center*scale,1.0);
vec3 motion=(modelViewMatrix*vec4(ray,0.0)).xyz;vec2 along=length(motion.xy)>.001?normalize(motion.xy):vec2(0,1),across=vec2(along.y,-along.x);
mv.xy+=(aPart<4.0?offset:across*offset.x+along*offset.y)*scale*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;
}}`,se,!1),6),Ce.name="lifecycle-impact-wisps",Ce.visible=!1,Ce.material.forceSinglePass=!0,ne=he(new t.PlaneGeometry(3.2,3.2),ie(`uniform vec3 uColor;uniform float uImpactProgress;varying vec2 vUv;
void main(){vec2 q=vUv*2.0-1.0;float t=uImpactProgress*2.0,r=dot(q,q);
float flash=exp(-r*32.0)*(1.0-smoothstep(.055,.11,t));
float halo=exp(-r*5.8)*(1.0-smoothstep(.06,.20,t))*.28;
vec3 c=mix(uColor,vec3(1.0,.94,.73),flash);gl_FragColor=vec4(c,flash*.95+halo);${X}}`,`uniform float uImpactProgress,uLifeOrigin;varying vec2 vUv;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(0,0,0,1);
mv.xy+=position.xy*uSize*(.35+.65*uLifeOrigin)*(.5+(1.0-exp(-uImpactProgress*68.0))*.5)*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;}`),7),ne.name="lifecycle-contact-glow",ne.visible=!1,ne.material.forceSinglePass=!0;return}if(w===1){const C=[],ae=[],r=[],v=[];for(let se=0;se<30;se++){const me=se<12?6:se<24?3:1,Ge=C.length/3;for(let Pe=0;Pe<=me;Pe++)for(let Le=0;Le<2;Le++)C.push(Pe/me,Le*2-1,0),ae.push(Pe/me,Le),r.push(se);for(let Pe=0;Pe<me;Pe++){const Le=Ge+Pe*2;v.push(Le,Le+1,Le+2,Le+1,Le+3,Le+2)}}const b=new t.BufferGeometry;b.setAttribute("position",new t.Float32BufferAttribute(C,3)),b.setAttribute("uv",new t.Float32BufferAttribute(ae,2)),b.setAttribute("aPart",new t.Float32BufferAttribute(r,1)),b.setIndex(v);const W=`attribute float aPart;uniform float uLifeEnd,uLifeOrigin;varying vec2 vUv;varying float vFade;${Fe}
vec3 bolt(float h,float id,float age){float a=id*2.399963,l=.8+hash(vec2(id,3.0))*.8;
float cell=h*6.0,tick=floor(age*24.0+id*.31),j=mix(hash(vec2(floor(cell)+id*13.0,tick)),hash(vec2(floor(cell)+1.0+id*13.0,tick)),fract(cell))-.5;
float r=h*l;vec2 radial=vec2(cos(a),sin(a)),side=vec2(-sin(a),cos(a));
return vec3(.025+h*(.12+hash(vec2(id,5.0))*.35),radial*r+side*j*.48*sin(h*PI));}
vec3 pointAt(float h,float part,float age){float id=mod(part,12.0),growth=smoothstep(0.0,.08,age);
if(part<12.0)return bolt(h*growth,id,age);
if(part<24.0){float root=.42+mod(id,3.0)*.09,a=id*2.399963+.65;return bolt(root*growth,id,age)+vec3(h*.12,cos(a)*h*.58,sin(a)*h*.58)*growth;}
float a=(part-24.0)*2.399963+.4,r=.15+age*3.5+h*.3;return vec3(.08+age*.4,cos(a)*r,sin(a)*r);}
void main(){vUv=uv;float age=uLifeEnd*.8,id=mod(aPart,12.0),scale=uSize*(.35+.65*uLifeOrigin),h=position.x;
vec4 mv=modelViewMatrix*vec4(pointAt(h,aPart,age)*scale,1.0);
vec4 a=modelViewMatrix*vec4(pointAt(max(0.0,h-.004),aPart,age)*scale,1.0),b=modelViewMatrix*vec4(pointAt(min(1.0,h+.004),aPart,age)*scale,1.0);
vec2 delta=b.xy-a.xy,side=length(delta)<.00001?vec2(0,1):normalize(vec2(-delta.y,delta.x));
float width=(id<3.0?.22:.105)*(1.0-h*.8);if(aPart>=12.0)width*=.48;if(aPart>=24.0)width=.045*sin(h*PI)+.008;
mv.xy+=side*position.y*width*scale*length(modelMatrix[1].xyz);
float end=.42+hash(vec2(id,7.0))*.34;
vFade=smoothstep(0.0,.016,age)*(1.0-smoothstep(.35,end,age));
if(aPart>=12.0)vFade*=.35+.65*step(.35,hash(vec2(id,floor(age*25.0+id))));
if(aPart>=24.0)vFade*=1.0-smoothstep(.12,.36,age);
gl_Position=projectionMatrix*mv;}`;I=he(b,ie(`uniform vec3 uColor;varying vec2 vUv;varying float vFade;void main(){float d=abs(vUv.y*2.0-1.0),core=1.0-smoothstep(.12,.27,d),edge=exp(-d*d*13.0),halo=exp(-d*d*4.0);
vec3 blue=pow(uColor,vec3(2.2))*vec3(.12,.65,2.2),c=mix(blue,vec3(.8,.96,1.0)*1.5,core);
float alpha=max(core,edge*.65+halo*.3)*(1.0-smoothstep(.75,1.0,d))*vFade;
gl_FragColor=vec4(c,alpha);${X}}`,W,{},!0),5),I.name="lifecycle-impact",I.visible=!1,I.material.side=t.DoubleSide,I.material.depthWrite=!1,ne=he(new t.PlaneGeometry(2.4,2.4),ie(`uniform vec3 uColor;uniform float uLifeEnd;varying vec2 vUv;void main(){vec2 q=vUv*2.0-1.0;float age=uLifeEnd*.8,r=length(q),a=atan(q.y,q.x);
float core=exp(-r*r*100.0),sheath=exp(-r*r*24.0),halo=exp(-r*r*5.0),spikes=pow(abs(cos(a*3.0+sin(a*5.0)*.4)),28.0)*exp(-r*7.0);
float fade=smoothstep(0.0,.012,age)*(1.0-smoothstep(.06,.22,age));
vec3 blue=pow(uColor,vec3(2.2))*vec3(.1,.65,2.2);gl_FragColor=vec4(mix(blue,vec3(.8,.97,1.0)*1.7,clamp(core+sheath,0.0,1.0)),(core+sheath*.6+halo*.3+spikes*.4)*fade);${X}}`,"uniform float uLifeEnd,uLifeOrigin;varying vec2 vUv;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(0,0,0,1);mv.xy+=position.xy*uSize*(.35+.65*uLifeOrigin)*(.65+smoothstep(0.0,.1,uLifeEnd)*.35)*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;}"),4),ne.name="lifecycle-contact-glow",ne.visible=!1;return}const _=[],$=[],De=[],Se=[],ge=[];function we(C,ae,r,v,b){}function Ve(C,ae,r,v){}if(w===1)for(let C=0;C<12;C++){const ae=C*2.39996,r=.6+C%4*.18;}else if(w===2)for(let C=0;C<13;C++){const ae=C*2.39996,r=.15+C*7%13/13*.45;.08+C*5%13/13*.7,Math.cos(ae)*r,Math.sin(ae)*r,.28+C%4*.12,.09+C%3*.018}else if(w===3)for(let C=0;C<7;C++){const ae=C*2.39996,r=.3+C%3*.13,v=[C%3*.33,Math.cos(ae)*r,Math.sin(ae)*r],b=new t.Quaternion().setFromEuler(new t.Euler(C*.63,C*.77,C*.4)),W=[[[-.15,-.2],[-.15,.2]],[[-.15,.12],[.13,-.02]],[[-.15,-.08],[.1,-.2]]];C%2===0&&W.push([[.1,-.2],[.1,.12]]);for(const[se,me]of W);}else if(w===4)for(let C=0;C<7;C++).08+C%3*.22,Math.cos(C*.897)*.5,Math.sin(C*.897)*.5;else if(w===5)for(let C=0;C<3;C++);else for(let C=0;C<8;C++);const Q=new t.BufferGeometry;Q.setAttribute("position",new t.Float32BufferAttribute(_,3)),Q.setAttribute("uv",new t.Float32BufferAttribute(ge,2)),Q.setAttribute("aCenter",new t.Float32BufferAttribute($,3)),Q.setAttribute("aPart",new t.Float32BufferAttribute(De,1)),Q.setIndex(Se),Q.computeVertexNormals(),I=he(Q,ie(`uniform vec3 uColor;uniform float uLifeEnd;varying vec3 vP;varying vec3 vImpactNormal;varying vec2 vFlow;varying float vPart;${Fe}${_e}${nt}${et}
void main(){float t=uLifeEnd;float fade=smoothstep(.0,.07,t)*(1.0-smoothstep(.52,1.0,t));
vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));
float light=.35+abs(dot(n,normalize(vec3(.7,1,.5))))*.45;float mask=1.0;
#if VARIANT == 1
float charge=.5+.5*sin(vPart*4.7+floor(t*16.0)*2.1);mask=mix(.2,1.0,smoothstep(.15,.45,charge));mask*=1.0-smoothstep(.35+mod(vPart,3.0)*.13,.6+mod(vPart,3.0)*.13,t);light=mod(vPart,3.0)<.5?.82:.57;
#elif VARIANT == 3
mask=1.0-smoothstep(.5,.9,t+vPart*.025);light=.65;
#elif VARIANT == 5
mask=1.0-smoothstep(.22,.85,t+vPart*.09);light=.2+light*.55;
#elif VARIANT == 6
float flow=noise2(vec2(vFlow.x*8.0-t*5.0,vPart*2.3));mask=smoothstep(t*.6-.15,t*.6+.10,flow)*sin(vFlow.x*PI);fade*=1.0-smoothstep(.45,.96,t+vPart*.018);light=.35+.35*abs(dot(n,normalize(vec3(.4,.8,.5))))+.16*pow(vFlow.x,.6);
#endif
if(mask*fade<.006)discard;
vec3 c=toonShade(uColor,light);
gl_FragColor=vec4(c,mask*fade);${X}
}`,`attribute vec3 aCenter;attribute float aPart;uniform float uLifeEnd,uLifeOrigin;varying vec3 vP;varying vec3 vImpactNormal;varying vec2 vFlow;varying float vPart;
void main(){vFlow=uv;vImpactNormal=normal;float t=uLifeEnd;float open=1.0-exp(-t*7.0);vec3 p=position;vPart=aPart;
#if VARIANT == 1
p*=.12+open*1.35;p.x+=sin(floor(t*22.0)+aPart*3.0)*.035;
#elif VARIANT == 2 || VARIANT == 4
p-=aCenter;float spin=t*(1.5+mod(aPart,3.0));p.yz=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*p.yz;
p.xz=mat2(cos(spin*.7),-sin(spin*.7),sin(spin*.7),cos(spin*.7))*p.xz;p+=aCenter*(.25+open*2.0);p.x+=t*(.2+mod(aPart,4.0)*.25);p.y-=t*t*.7;
#elif VARIANT == 3
p-=aCenter;p*=.25+sin(t*3.14159)*.8;p+=aCenter*(.2+open*2.0);p.x+=t*.5;
#elif VARIANT == 5
float spin=t*1.4;p.yz=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*p.yz;p*=.35+open*1.1;p.x+=t*1.3;p.z+=(t-.35)*(1.1+aPart*.3);
#else
float age=max(0.0,t-aPart*.025),h=uv.x,spin=aPart*2.399963-age*(4.0+mod(aPart,3.0))+h*2.7;
float pulse=sin(h*3.14159265),head=age*(3.4+mod(aPart,3.0)*.35);
float radius=(.05+age*.95)*(.5+pulse*.5)*( .7+mod(aPart,3.0)*.17);
float width=(.015+pulse*.07)*(1.0-smoothstep(.45,.95,age)),tube=uv.y*6.2831853;
p=vec3(.04+head+h*(.35+age*.7)+cos(tube)*width,cos(spin)*(radius+sin(tube)*width),sin(spin)*(radius+sin(tube)*width));
#endif
p*=uSize*(.35+.65*uLifeOrigin);vP=p;
gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
}`,{},!1),5),I.name="lifecycle-impact",I.visible=!1,ne=he(new t.PlaneGeometry(1.8,1.8),ie(`uniform vec3 uColor;uniform float uLifeEnd;varying vec2 vUv;
void main(){vec2 q=vUv*2.0-1.0;float t=uLifeEnd;float a=exp(-dot(q,q)*5.5)*(1.0-smoothstep(.0,.28,t))*smoothstep(.0,.025,t)*.24;
gl_FragColor=vec4(uColor,a);${X}}`,`uniform float uLifeEnd;varying vec2 vUv;
void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(0,0,0,1);mv.xy+=position.xy*uSize*(.5+uLifeEnd*2.0);gl_Position=projectionMatrix*mv;}`),4),ne.name="lifecycle-contact-glow",ne.visible=!1}He(),Qe();function $e(_={}){if(P)return;if(x={...x,..._},e.quantity){const ge=e.quantity;x.quantity=Number.isFinite(x.quantity)?t.MathUtils.clamp(Math.round(x.quantity),ge.min,ge.max):ge.default}else delete x.quantity;F.uQuantity.value=x.quantity??le,e.panelCount||delete x.panelCount,F.uPanelCount.value=x.panelCount??0,e.spread||delete x.spread,F.uSpread.value=x.spread??1,e.crackBloomSpread||delete x.crackBloomSpread,F.uCrackBloomSpread.value=x.crackBloomSpread??1,e.crackBloom||delete x.crackBloom,F.uCrackBloom.value=x.crackBloom??1,e.textureDensity||delete x.textureDensity,F.uTextureDensity.value=x.textureDensity??1,e.id==="golden-chain-rain"?x.spriteChains=typeof x.spriteChains=="boolean"?x.spriteChains:!0:delete x.spriteChains,F.uSpriteChains.value=x.spriteChains?1:0,x.size=e.sizeRange?0:t.MathUtils.clamp(Number(x.size)||1,.25,2),x.density=t.MathUtils.clamp(Number(x.density)||.125,.125,1),/^#[0-9a-f]{6}$/i.test(x.color)||(x.color=e.color),F.uColor.value.set(x.color);const $=Math.max(1,Math.round(B*x.density)),De=h===3&&w===2?7:h===3&&(w===4||w===6)?12:h===4&&K&&w===1?22:0;let Se=$-De;q=De;for(let ge=Be.length-1;ge>=0;ge--){const we=Be[ge];e.id==="golden-chain-rain"&&we.geometry.userData.goldenChainImpactChips;const Ve=ge===0?Se:Math.min(we.maximum,Math.round($*we.weight)),Q=e.id==="golden-chain-rain"&&we.geometry.userData.goldenChainCrackChips?Ve*8:Ve;we.geometry.instanceCount=Q,Se-=Ve,q+=Q}x.speed=t.MathUtils.clamp(Number(x.speed)||1,.25,2),x.detail=e.detailRange?0:t.MathUtils.clamp(Number(x.detail)||.25,.25,2),F.uSize.value=x.size,F.uDetail.value=x.detail,F.uDensity.value=x.density;for(const ge of be);if(R&&ke(),e.id==="golden-chain-rain"||e.id==="arcane-arrow-rain")for(const ge of H)ge();je()}function ke(){Me.subVectors(R.end,R.start);const _=Me.length();z.position.copy(R.start).add(R.end).multiplyScalar(.5),_>0&&z.quaternion.setFromUnitVectors(Te,Me.normalize()),z.scale.set(_/4.8,1,1),F.uStretch.value=Math.max(.001,_/4.8),z.visible=_>0}function je(){e.burst?J=M+1e-9>=e.duration?"finished":M+1e-9>=e.duration-O.end?"ending":M+1e-9>=O.start?"active":"starting":j>=0?J=N+1e-9>=(ze?O.hitEnd??O.end:O.end)?"finished":"ending":J=M+1e-9>=O.start?"active":"starting";const _=j>=0?pe:Math.min(1,M/O.start);L.uEmitterTime.value=j>=0?j:M,L.uLifeStart.value=_,L.uLifeEnd.value=e.burst?Math.max(0,Math.min(1,(M-(e.duration-O.end))/O.end)):j>=0?Math.min(1,N/O.end):0,L.uLifeStage.value=J==="active"?1:J==="starting"?0:2,L.uImpactAge.value=N,L.uImpactProgress.value=Math.min(1,N/(O.hitEnd??O.end)),L.uLifeOrigin.value=pe,L.uStopTime.value=j,L.uImpact.value=ze?1:0;for(const $ of oe);for(const $ of ce)$.geometry.setDrawRange(J==="active"?0:$.steady,J==="active"?$.steady:$.transition);z.visible=J!=="finished"&&(!R||R.start.distanceToSquared(R.end)>0)}function Re(){P||J==="ending"||J==="finished"||e.burst||(pe=Math.min(1,M/O.start),j=M,N=0,je())}const We=new t.Vector3,Oe=new t.Vector3,ot=new t.Matrix4,lt=new t.Matrix3;function ct(_){}function re(_,$){if(!(h!==0||P||J==="ending"||J==="finished")&&!(_&&(!Number.isFinite(_.x)||!Number.isFinite(_.y)||!Number.isFinite(_.z)))){if(I.position,_&&(We.copy(_),z.parent&&(z.parent.updateWorldMatrix(!0,!1),z.parent.worldToLocal(We)),Me.copy(I.position).multiply(z.scale).applyQuaternion(z.quaternion),z.position.copy(We).sub(Me)),ne.position.copy(I.position),z.updateWorldMatrix(!0,!1),ot.copy(z.matrixWorld).invert(),$?Oe.copy($):Oe.copy(Te).transformDirection(z.matrixWorld).negate(),(!Number.isFinite(Oe.lengthSq())||Oe.lengthSq()<1e-10)&&Oe.copy(Te).transformDirection(z.matrixWorld).negate(),Oe.transformDirection(ot),I.quaternion.setFromUnitVectors(Te,w===0?Me.set(-1,0,0):Oe),w===0){const De=$&&Number.isFinite($.x)&&Number.isFinite($.y)&&Number.isFinite($.z)&&$.x*$.x+$.y*$.y+$.z*$.z>1e-10;Ce.position.copy(I.position),Ce.quaternion.copy(I.quaternion),I.material.uniforms.uImpactSurface.value=De?1:0,I.updateWorldMatrix(!0,!1),ot.copy(I.matrixWorld).invert(),I.material.uniforms.uImpactUp.value.set(0,1,0).transformDirection(ot),De&&(lt.setFromMatrix4(I.matrixWorld).transpose(),I.material.uniforms.uImpactPlaneNormal.value.copy($).applyMatrix3(lt).normalize())}ze=!0,Re()}}function Ie(_){if(P||!Number.isFinite(_)||_<0||J==="finished")return;const $=_*x.speed;M=e.id==="billowing-airburst"?Math.min(e.duration,M+$):M+$,F.uTime.value=M,j>=0&&(N+=$),h===0&&G&&j<0&&z.position.addScaledVector(qe,_*G);for(const De of H)De();je()}function pt(_={}){P||(M=0,N=0,j=-1,ze=!1,pe=1,J="starting",F.uTime.value=0,je(),Ie(0))}function yt(_,$){}function Mt(){if(!P){P=!0,J="finished",z.visible=!1,z.removeFromParent();for(const _ of te)_.dispose();for(const _ of E)_.dispose();te.clear(),E.clear(),z.clear()}}$e(x),Ie(0);const wt={group:z,update:Ie,setOptions:$e,reset:pt,dispose:Mt,stop:Re,hit:re,...Ae?{prewarm:yt}:{},get variationSeed(){return Ae?.seed},get settings(){return{...x}},get particleCount(){return q},get elapsed(){return M},get phase(){return J},get finished(){return J==="finished"},get lifecycle(){return{...O}},setDirection(_,$=4){},setEndpoints(_,$){h!==1||P||J==="ending"||J==="finished"||(R={start:_.clone(),end:$.clone()},ke())}};return e.id==="fireball"?void 0:wt}function n(e,f,h={}){}function c(e){return 1.7*e}function m(e,f,h={}){}function d(e,f,h={}){}const T=Object.freeze({"sacred-relic-descent":n,"electric-magic-arrow-strike":m,"weapon-smear":d,"spatial-smear":d});function V(e,f={}){const h=T[e.id];return h?h(t,e,f):o(e,f)}return Ne.createEffect=V,Ne})({},Qt),Tt=Jt.createEffect,Zt={id:"venom-stream",quantity:{min:1,max:16,default:8,label:"\u6BCF\u8F2A\u6DB2\u5718",unit:"\u5718",help:"\u6BCF\u8F2A\u5674\u51FA\u7684\u4E3B\u8981\u6DB2\u5718\u6578\u91CF\uFF1B\u96F6\u661F\u6DB2\u6EF4\u8207\u672B\u7AEF\u6FFA\u8755\u4FDD\u7559\uFF0C\u4E0D\u7B49\u65BC\u540C\u6642\u53EF\u898B\u6578\u3002"},lifecycle:{start:.25,end:.7},name:"\u6FFA\u8755\u6BD2\u6D41",english:"Corrosive Venom Jet",category:"beam",color:"#acdc6f",description:"\u6BD2\u6DB2\u5F80\u76EE\u6A19\u5674\u53BB\uFF0C\u9014\u4E2D\u6FFA\u51FA\u6C34\u6EF4\uFF0C\u505C\u6B62\u5F8C\u5269\u4E0B\u7684\u6BD2\u6DB2\u6703\u6D41\u5B8C\u3002",tags:"\u5674\u6D41 \u6BD2\u6DB2 \u8150\u8755 \u5287\u6BD2 Poison \u5287\u6BD2\u5674\u6D41 Venom stream",maxParticles:512,kind:1,variant:6,duration:5,burst:!1,seed:422602,schools:["poison"],previewTime:1.2,thumbnailTime:1.2},ea={speed:1,detail:1,color:"#acdc6f",size:1,density:.5,quantity:8};function ta(Ne={}){return Tt(Zt,{...ea,...Ne})}var aa={id:"charged-beam",lifecycle:{start:1.6,end:.6},name:"\u84C4\u80FD\u5149\u70AE",english:"Charged Light Cannon",category:"beam",color:"#f6c76c",description:"\u5148\u805A\u8D77\u4EAE\u5149\u518D\u6301\u7E8C\u767C\u5C04\uFF0C\u6253\u4E2D\u7684\u5730\u65B9\u4E0D\u65B7\u5674\u51FA\u4EAE\u5149\u8207\u5149\u5708\u3002",tags:"\u96F7\u5C04 \u84C4\u529B \u5927\u62DB \u79D1\u5E7B \u84C4\u529B\u5149\u675F Charged beam",maxParticles:768,kind:1,variant:2,duration:5,burst:!1,seed:64309},oa={speed:1,detail:1,color:"#f6c76c",size:1,density:.5};function ia(Ne={}){return Tt(aa,{...oa,...Ne})}var na={id:"shockwave",lifecycle:{start:.27999999999999997,end:1.26},name:"\u63DA\u5875\u9707\u6CE2",english:"Dust-Raising Shockwave",category:"burst",color:"#f0cf9d",description:"\u4E00\u5708\u5875\u571F\u5411\u5916\u885D\uFF0C\u6372\u8D77\u5927\u7247\u7070\u5875\uFF0C\u5C0F\u77F3\u982D\u518D\u843D\u56DE\u5730\u9762\u3002",tags:"\u885D\u64CA \u5730\u9762 \u7206\u70B8 \u7BC4\u570D \u5361\u901A \u8CFD\u7490\u7490 \u885D\u64CA\u6CE2 Shockwave",maxParticles:512,kind:3,variant:2,duration:2.8,burst:!0,seed:137805,renderStyle:"toon"},ra={speed:1,detail:1,color:"#f0cf9d",size:1,density:.5};function sa(Ne={}){return Tt(na,{...ra,...Ne})}var la={id:"ice-shatter",quantity:{min:1,max:18,default:9,label:"\u4E3B\u6676\u7247\u6578\u91CF",unit:"\u679A",help:"\u5411\u5916\u7206\u6563\u7684\u5927\u6676\u7247\u6578\u91CF\uFF1B\u5C0F\u51B0\u5C51\u4ECD\u7531\u7C92\u5B50\u5BC6\u5EA6\u63A7\u5236\u3002"},lifecycle:{start:.27999999999999997,end:1.26},name:"\u88C2\u6676\u971C\u7206",english:"Shattering Frostburst",category:"burst",color:"#b8e5ff",description:"\u51B0\u67F1\u5148\u4EAE\u8D77\u88C2\u7D0B\uFF0C\u518D\u70B8\u6210\u4E00\u584A\u584A\u98DB\u6563\u7684\u5C0F\u51B0\u6676\u3002",tags:"\u51B0 \u788E\u7247 \u7834\u788E \u547D\u4E2D \u5361\u901A \u8CFD\u7490\u7490 \u51B0\u6676\u788E\u88C2 Ice shatter",maxParticles:768,kind:3,variant:3,duration:2.8,burst:!0,seed:146992,renderStyle:"toon",schools:["ice"]},ca={speed:1,detail:1,color:"#b8e5ff",size:1,density:.5,quantity:9};function va(Ne={}){return Tt(la,{...ca,...Ne})}import*as fa from"three";var Pt=(function(Ne,t){Object.defineProperty(Ne,Symbol.toStringTag,{value:"Module"});var Ft=Object.create,bt=Object.defineProperty,_t=Object.getOwnPropertyDescriptor,It=Object.getOwnPropertyNames,Vt=Object.getPrototypeOf,Ct=Object.prototype.hasOwnProperty,Lt=(a,A,l,s)=>{if(A&&typeof A=="object"||typeof A=="function")for(var g=It(A),D=0,S=g.length,y;D<S;D++)y=g[D],!Ct.call(a,y)&&y!==l&&bt(a,y,{get:(u=>A[u]).bind(null,y),enumerable:!(s=_t(A,y))||s.enumerable});return a},Bt=(a,A,l)=>(l=a!=null?Ft(Vt(a)):{},Lt(A||!a||!a.__esModule||!Ct.call(a,"default")?bt(l,"default",{value:a,enumerable:!0}):l,a));t=Bt(t,1);const St=Object.freeze({duration:4.8,impactTime:1,maxParticles:483}),Ut=60,Gt=a=>typeof document>"u"?new t.Texture:a();let dt=null,ht=0;function k(){if(!dt){const a=Gt(Ot);try{dt={rune:a,crater:Gt(Et)}}catch{}}return ht++,dt}function gt(){--ht===0&&(dt.rune.dispose(),dt.crater.dispose(),dt=null)}function ft(a){let A=a>>>0;return function(){A|=0,A=A+1831565813|0;let l=Math.imul(A^A>>>15,1|A);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296}}function zt(a,A=1e-4){const l=a.attributes.position,s=a.attributes.uv,g=1/A,D=[],S=s?[]:null,y=[],u=new Map,p=a.index?a.index.count:l.count,i=a.index?n=>a.index.getX(n):n=>n;for(let n=0;n<p;n++){const c=i(n),m=l.getX(c),d=l.getY(c),T=l.getZ(c),V=`${Math.round(m*g)}_${Math.round(d*g)}_${Math.round(T*g)}`;let e=u.get(V);e===void 0&&(e=D.length/3,u.set(V,e),D.push(m,d,T),s&&S.push(s.getX(c),s.getY(c))),y.push(e)}const o=new t.BufferGeometry;return o.setAttribute("position",new t.Float32BufferAttribute(D,3)),S&&o.setAttribute("uv",new t.Float32BufferAttribute(S,2)),o.setIndex(y),a.dispose(),o}function mt(a,A=new t.Vector3(0,0,0)){const l=a.attributes.position,s=a.index,g=new t.Vector3,D=new t.Vector3,S=new t.Vector3,y=new t.Vector3,u=new t.Vector3,p=new t.Vector3,i=new t.Vector3;if(s){const o=s.array;for(let n=0;n<o.length;n+=3){const c=o[n],m=o[n+1],d=o[n+2];g.fromBufferAttribute(l,c),D.fromBufferAttribute(l,m),S.fromBufferAttribute(l,d),y.subVectors(D,g),u.subVectors(S,g),p.crossVectors(y,u),i.addVectors(g,D).add(S).multiplyScalar(1/3).sub(A),p.dot(i)<0&&(o[n+1]=d,o[n+2]=m)}s.needsUpdate=!0}else{for(let o=0;o<l.count;o+=3)g.fromBufferAttribute(l,o),D.fromBufferAttribute(l,o+1),S.fromBufferAttribute(l,o+2),y.subVectors(D,g),u.subVectors(S,g),p.crossVectors(y,u),i.addVectors(g,D).add(S).multiplyScalar(1/3).sub(A),p.dot(i)<0;l.needsUpdate=!0}return a.computeVertexNormals(),a}function Ot(){const l=document.createElement("canvas");l.width=1024,l.height=1024;const s=l.getContext("2d");if(!s)throw new Error("Meteor Strike requires a 2D canvas to create its rune texture");s.clearRect(0,0,1024,1024),s.save(),s.translate(512,512);const g=s.createRadialGradient(0,0,20,0,0,512*.94);g.addColorStop(0,"rgba(255, 190, 90, 0.20)"),g.addColorStop(.55,"rgba(255, 85, 30, 0.14)"),g.addColorStop(.86,"rgba(255, 65, 25, 0.08)"),g.addColorStop(1,"rgba(0, 0, 0, 0.0)"),s.fillStyle=g,s.beginPath(),s.arc(0,0,512*.94,0,Math.PI*2),s.fill();const D=[{r:512*.9,w:6,a:.95},{r:512*.84,w:2.5,a:.72},{r:512*.68,w:4.5,a:.9},{r:512*.62,w:2,a:.65},{r:512*.36,w:3.5,a:.85}];for(const y of D)s.strokeStyle=`rgba(255, 225, 160, ${y.a})`,s.lineWidth=y.w,s.beginPath(),s.arc(0,0,y.r,0,Math.PI*2),s.stroke();s.strokeStyle="rgba(255, 175, 95, 0.78)",s.lineWidth=3;for(let y=0;y<2;y++){s.beginPath();for(let u=0;u<=6;u++){const p=u/6*Math.PI*2+y*Math.PI/6,i=Math.cos(p)*512*.68,o=Math.sin(p)*512*.68;u===0?s.moveTo(i,o):s.lineTo(i,o)}s.stroke()}for(let y=0;y<48;y++){const u=y/48*Math.PI*2,p=y%4===0,i=512*(p?.69:.73),o=512*(p?.83:.8);s.strokeStyle=p?"rgba(255, 240, 195, 0.95)":"rgba(255, 160, 85, 0.65)",s.lineWidth=p?4.5:2.2,s.beginPath(),s.moveTo(Math.cos(u)*i,Math.sin(u)*i),s.lineTo(Math.cos(u)*o,Math.sin(u)*o),s.stroke()}for(let y=0;y<8;y++){const u=y/8*Math.PI*2;s.save(),s.rotate(u),s.fillStyle="rgba(255, 232, 175, 0.92)",s.beginPath(),s.moveTo(512*.44,0),s.lineTo(512*.56,-12),s.lineTo(512*.52,0),s.lineTo(512*.56,12),s.closePath(),s.fill(),s.restore()}s.restore();const S=new t.CanvasTexture(l);return S.anisotropy=8,S.needsUpdate=!0,S}function Et(){const l=document.createElement("canvas");l.width=2048,l.height=2048;const s=l.getContext("2d");if(!s)throw new Error("Meteor Strike requires a 2D canvas to create its crater texture");const g=ft(991123);s.fillStyle="rgb(0,0,0)",s.fillRect(0,0,2048,2048);const D=s.createRadialGradient(1024,1024,20,1024,1024,1024*.94);D.addColorStop(0,"rgba(0, 145, 255, 1)"),D.addColorStop(.24,"rgba(0, 175, 240, 1)"),D.addColorStop(.52,"rgba(0, 195, 205, 1)"),D.addColorStop(.78,"rgba(0, 140, 115, 1)"),D.addColorStop(.95,"rgba(0, 0, 0, 1)"),s.fillStyle=D,s.fillRect(0,0,2048,2048),s.save(),s.translate(1024,1024);for(let p=0;p<120;p++){const i=p/120*Math.PI*2+(g()-.5)*.12;s.strokeStyle=`rgba(0, ${120+Math.floor(g()*130)}, 0, 0.52)`,s.lineWidth=3+g()*12,s.beginPath(),s.moveTo(Math.cos(i)*(40+g()*140),Math.sin(i)*(40+g()*140)),s.lineTo(Math.cos(i+.05)*(360+g()*540),Math.sin(i+.05)*(360+g()*540)),s.stroke()}for(let p=0;p<280;p++){const i=g()*Math.PI*2,o=Math.sqrt(g())*1024*.88,n=12+g()*44;s.fillStyle=`rgba(0, ${95+Math.floor(g()*155)}, 0, 0.25)`,s.beginPath(),s.arc(Math.cos(i)*o,Math.sin(i)*o,n,0,Math.PI*2),s.fill()}const S=(p,i,o,n,c,m)=>{if(m<=0||n<22)return;let d=p,T=i,V=o;const e=9+Math.floor(g()*6),f=n/e;s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(d,T);for(let h=0;h<e;h++)if(V+=(g()-.5)*.56,d+=Math.cos(V)*f,T+=Math.sin(V)*f,s.lineTo(d,T),h>=1&&h<e-1&&g()<.45&&m>1){const w=g()>.5?1:-1;S(d,T,V+w*(.4+g()*.38),n*(.44+g()*.16),Math.max(.95,c*.54),m-1)}s.strokeStyle="rgba(185, 0, 0, 0.34)",s.lineWidth=c*2.05,s.stroke(),s.strokeStyle="rgba(255, 0, 0, 0.98)",s.lineWidth=c,s.stroke()};for(let p=0;p<24;p++){const i=p/24*Math.PI*2+(g()-.5)*.18,o=6+g()*22,n=p%2===0;S(Math.cos(i)*o,Math.sin(i)*o,i,n?580+g()*310:290+g()*250,n?2.15+g()*1.25:1.25+g()*.8,n?3:2)}const y=(p,i,o)=>{s.beginPath();const n=128;for(let c=0;c<=n;c++){const m=c/n*Math.PI*2,d=Math.sin(m*11)*o+Math.cos(m*23+p)*(o*.45),T=Math.cos(m)*(p+d),V=Math.sin(m)*(p+d);c===0?s.moveTo(T,V):s.lineTo(T,V)}s.strokeStyle="rgba(185, 0, 0, 0.30)",s.lineWidth=i*2,s.stroke(),s.strokeStyle="rgba(255, 0, 0, 0.88)",s.lineWidth=i,s.stroke()};y(135,1.85,14),y(315,1.35,22),s.restore();const u=new t.CanvasTexture(l);return u.anisotropy=8,u.needsUpdate=!0,u}function $t(a=2.15){const A=zt(new t.IcosahedronGeometry(a,4)),l=A.attributes.position,s=ft(40499),g=14,D=[],S=Math.PI*(3-Math.sqrt(5));for(let o=0;o<g;o++){const n=1-o/13*2,c=Math.sqrt(Math.max(0,1-n*n)),m=S*o,d=new t.Vector3(Math.cos(m)*c+(s()-.5)*.34,n+(s()-.5)*.34,Math.sin(m)*c+(s()-.5)*.34).normalize();D.push({dir:d,height:.96+s()*.16,bevel:.1+s()*.12,shade:s()})}const y=[];for(let o=0;o<4;o++)y.push({dir:new t.Vector3(s()*2-1,s()*2-1,s()*2-1).normalize(),rad:.36+s()*.2,depth:.1+s()*.08});const u=new Float32Array(l.count*2),p=new t.Vector3,i=new t.Vector3;for(let o=0;o<l.count;o++){p.fromBufferAttribute(l,o),i.copy(p).normalize();let n=99,c=99,m=0;for(let B=0;B<g;B++){const z=i.distanceTo(D[B].dir);z<n?(c=n,n=z,m=B):z<c&&(c=z)}const d=D[m],T=c-n,V=Math.max(0,Math.min(1,1-T/.145)),e=V*V*(3-2*V),f=Math.max(.55,i.dot(d.dir)),h=1/Math.pow(f,.34)*.92,w=(Math.abs(Math.sin(i.x*4.7+i.y*3.1-i.z*2.4))-.5)*.085+(Math.abs(Math.cos(i.y*6.3-i.z*5.2+i.x*3.8))-.5)*.052;let le=0;for(let B=0;B<y.length;B++){const z=y[B],x=i.distanceTo(z.dir)/z.rad;if(x<1.25)if(x<1)le-=Math.cos(x*Math.PI*.5)*z.depth;else{const M=(x-1)/.25;le+=Math.sin(M*Math.PI)*z.depth*.26}}let K=d.height*(.78+.22*h)+w+le-e*.21;K=Math.max(.68,Math.min(1.24,K)),p.set(i.x*a*K*1.05,i.y*a*K*1.09,i.z*a*K*.95),l.setXYZ(o,p.x,p.y,p.z),u[o*2]=e,u[o*2+1]=d.shade}return l.needsUpdate=!0,A.setAttribute("aRockData",new t.BufferAttribute(u,2)),mt(A)}function Wt(){const a=[];for(let g=0;g<=16;g++){const D=g/16,S=-2.15+D*3.25,y=3.05-Math.pow(D,1.55)*1.12;a.push(new t.Vector2(y,S))}const l=new t.LatheGeometry(a,40),s=l.attributes.uv;for(let g=0;g<s.count;g++)s.setY(g,1-s.getY(g));return l.computeVertexNormals(),l}function Nt(a=1,A=2,l=42,s=.28){const g=new t.IcosahedronGeometry(a,A),D=g.attributes.position,S=new t.Vector3,y=new t.Vector3,u=ft(l*7919>>>0),p=[];for(let c=0;c<7;c++)p.push({dir:new t.Vector3(u()*2-1,u()*2-1,u()*2-1).normalize(),freq:1.5+u()*2.2,phase:u()*Math.PI*2,amp:(u()>.45?1:-1)*(.28+u()*.44)});const i=.9+u()*.22,o=.88+u()*.24,n=.9+u()*.22;for(let c=0;c<D.count;c++){S.fromBufferAttribute(D,c),y.copy(S).normalize();let m=0;for(let T=0;T<p.length;T++){const V=p[T],e=y.dot(V.dir);m+=Math.sin(e*V.freq+V.phase)*V.amp*.3,e>.35&&(m+=(e-.35)*V.amp*.52)}const d=Math.max(.7,Math.min(1.32,1+m*s));S.set(S.x*d*i,S.y*d*o,S.z*d*n),D.setXYZ(c,S.x,S.y,S.z)}return D.needsUpdate=!0,mt(g)}function Ht(a=1,A=3,l=314,s=.14){const g=zt(new t.IcosahedronGeometry(a,A)),D=g.attributes.position,S=new t.Vector3,y=l*1.13,u=l*2.37;for(let p=0;p<D.count;p++){S.fromBufferAttribute(D,p);const i=Math.sin(S.x*2.4+y)*Math.cos(S.y*2.2+u)+.45*Math.sin(S.z*3.8-y)*Math.cos(S.x*3.2+S.y*2.7);S.multiplyScalar(1+i*s*.55),D.setXYZ(p,S.x,S.y,S.z)}return D.needsUpdate=!0,mt(g)}function Yt(a=2.25,A=14.2){const g=[],D=[],S=[];for(let p=0;p<=24;p++){const i=p/24,o=-.6-i*A,n=(1-Math.pow(i,1.28))*(.86+.34*Math.sin(Math.min(1,i*2.4)*Math.PI*.5)),c=Math.max(.06,a*n),m=.16*Math.sin(i*Math.PI)*(1-i*.3);for(let d=0;d<=48;d++){const T=d/48,V=T*Math.PI*2,e=c*(1+m*Math.cos(V*6+i*4.2));g.push(Math.cos(V)*e,o,Math.sin(V)*e),D.push(T,i)}}const y=49;for(let p=0;p<24;p++)for(let i=0;i<48;i++){const o=p*y+i,n=o+1,c=o+y,m=c+1;S.push(o,n,c),S.push(n,m,c)}const u=new t.BufferGeometry;return u.setAttribute("position",new t.Float32BufferAttribute(g,3)),u.setAttribute("uv",new t.Float32BufferAttribute(D,2)),u.setIndex(S),u.computeVertexNormals(),u}function qt(a=2.45,A=15.8){const g=[],D=[],S=[];let y=0;for(let p=0;p<3;p++){const i=p/3*Math.PI*2,o=1.55+p%2*.25;for(let n=0;n<=36;n++){const c=n/36,m=-.85-c*A,d=i+c*Math.PI*2*o,T=a*(1-c*.78)+Math.sin(c*Math.PI)*.45,V=.48*Math.sin(c*Math.PI)*(1-c*.28),e=Math.cos(d)*T,f=Math.sin(d)*T,h=-Math.sin(d)*.65+Math.cos(d)*.45,w=Math.cos(d)*.65+Math.sin(d)*.45;g.push(e-h*V,m+V*.55,f-w*V,e+h*V,m-V*.55,f+w*V),D.push(0,c,1,c)}for(let n=0;n<36;n++){const c=y+n*2,m=c+1,d=c+2,T=c+3;S.push(c,d,m),S.push(m,d,T)}y+=74}const u=new t.BufferGeometry;return u.setAttribute("position",new t.Float32BufferAttribute(g,3)),u.setAttribute("uv",new t.Float32BufferAttribute(D,2)),u.setIndex(S),u.computeVertexNormals(),u}function jt(){const a=[],A=[],l=(y,u,p,i)=>{const o=a.length/3,n=u.clone().multiplyScalar(i),c=p.clone().multiplyScalar(i),m=u.clone().multiplyScalar(-i),d=p.clone().multiplyScalar(-i);a.push(y.x,y.y,y.z,n.x,n.y,n.z,c.x,c.y,c.z,m.x,m.y,m.z,d.x,d.y,d.z),A.push(o,o+1,o+2,o,o+2,o+3,o,o+3,o+4,o,o+4,o+1)},s=new t.Vector3(1,0,0),g=new t.Vector3(0,1,0),D=new t.Vector3(0,0,1);l(new t.Vector3(0,1.85,0),s,D,.22),l(new t.Vector3(0,-1.85,0),s,D,.22),l(new t.Vector3(1.55,0,0),g,D,.2),l(new t.Vector3(-1.55,0,0),g,D,.2),l(new t.Vector3(0,0,.65),s,g,.2),l(new t.Vector3(0,0,-.65),s,g,.2);const S=new t.BufferGeometry;return S.setAttribute("position",new t.Float32BufferAttribute(a,3)),S.setIndex(A),mt(S)}function xt(){const a=new t.BoxGeometry(1.45,1.95,.56,3,4,2),A=a.attributes.position,l=new t.Vector3;for(let s=0;s<A.count;s++){l.fromBufferAttribute(A,s);const g=(l.y+.975)/1.95,D=1-g*.42,S=1-g*.34;l.x*=D,l.z*=S;const y=Math.sin(l.x*5.2+l.y*3.7)*.14+Math.cos(l.y*6.3-l.z*4.5)*.1;l.x+=y*.55,l.z+=y*.45,g>.72&&(l.y+=Math.sin(l.x*4.8)*.26),A.setXYZ(s,l.x,l.y,l.z)}return A.needsUpdate=!0,mt(a),a.translate(0,.78,0),a}function Kt(){const a=new t.ConeGeometry(.42,3.6,5,1,!1);return mt(a),a.translate(0,1.8,0),a}function Xt(){const a=[2.6,5.2,8],A=[6.2,5,3.8],l=[],s=[],g=[],D=[];let S=0;for(let u=0;u<a.length;u++){const p=new t.CylinderGeometry(a[u]*1.18,a[u],A[u],36,10,!0);p.translate(0,A[u]*.5+.15,0);const i=p.attributes.position,o=p.attributes.normal,n=p.attributes.uv,c=p.index;for(let m=0;m<i.count;m++)l.push(i.getX(m),i.getY(m),i.getZ(m)),s.push(o.getX(m),o.getY(m),o.getZ(m)),g.push(n.getX(m),n.getY(m));for(let m=0;m<c.count;m++)D.push(c.getX(m)+S);S+=i.count,p.dispose()}const y=new t.BufferGeometry;return y.setAttribute("position",new t.Float32BufferAttribute(l,3)),y.setAttribute("normal",new t.Float32BufferAttribute(s,3)),y.setAttribute("uv",new t.Float32BufferAttribute(g,2)),y.setIndex(D),y}const ve={runeVert:`
varying vec2 vUv;
void main() {
vUv = uv;
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,runeFrag:`
uniform sampler2D uMap;
uniform float uTime;
uniform float uOpacity;
uniform float uPulse;
uniform vec3 uColorBright;
uniform vec3 uColorMid;
uniform vec3 uColorCore;
varying vec2 vUv;
void main() {
vec2 p = vUv * 2.0 - 1.0;
float r = length(p);
if (r > 0.99) discard;
vec4 tex = texture2D(uMap, vUv);
if (tex.a < 0.02) discard;
float sweep = 0.85 + 0.15 * sin(uTime * 8.0 - r * 10.0);
float hot = clamp(tex.r * sweep + uPulse * 0.45, 0.0, 1.2);
vec3 col = mix(uColorMid * 0.88, uColorBright * 0.95, smoothstep(0.25, 0.72, hot));
col = mix(col, uColorCore * 1.04, smoothstep(0.75, 1.05, hot));
float alpha = tex.a * uOpacity * smoothstep(0.99, 0.92, r);
if (alpha < 0.015) discard;
gl_FragColor = vec4(col, alpha);
}
`,meteorVert:`
attribute vec2 aRockData; 
varying vec3 vNormalW;
varying vec3 vLocalPos;
varying vec3 vViewDir;
varying vec2 vRockData;
void main() {
vLocalPos = position;
vRockData = aRockData;
vec4 wp = modelMatrix * vec4(position, 1.0);
vNormalW = normalize(mat3(modelMatrix) * normal);
vViewDir = normalize(cameraPosition - wp.xyz);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,meteorFrag:`
uniform float uTime;
uniform vec3 uFlightDir;
uniform vec3 uColorCore;
uniform vec3 uColorBright;
uniform vec3 uColorMid;
uniform vec3 uColorRock;
uniform vec3 uColorInk;
varying vec3 vNormalW;
varying vec3 vLocalPos;
varying vec3 vViewDir;
varying vec2 vRockData;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
vec3 N = normalize(vNormalW);
vec3 V = normalize(vViewDir);
vec3 L = normalize(vec3(0.48, 0.84, 0.42));
vec3 F = normalize(uFlightDir);
float ndotl = dot(N, L);
float celShadow = step(-0.12, ndotl);
float celLit = step(0.42, ndotl);
float plateTone = 0.84 + vRockData.y * 0.28;
float grain = fbm3(vLocalPos * 3.1 + vec3(2.4, 5.1, 1.3));
float strata = step(0.56, grain) * 0.14;
vec3 rockDark = uColorInk * 0.72;
vec3 rockMid  = uColorRock * 0.82 * plateTone;
vec3 rockHi   = (uColorRock * 1.24 + vec3(0.08, 0.05, 0.07)) * plateTone;
vec3 rockCol  = mix(rockDark, rockMid, celShadow);
rockCol       = mix(rockCol, rockHi, celLit * (0.75 + strata));
float noseFace = smoothstep(-0.15, 0.90, dot(N, F));
float fresnel = pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 2.2);
rockCol = mix(rockCol, uColorMid * 0.68, noseFace * (0.22 + fresnel * 0.42));
float creviceGeo = vRockData.x;
float crackNoise = fbm3(vLocalPos * 2.6 + vec3(uTime * 0.45, -uTime * 0.75, 0.0));
float pulse = 0.88 + 0.12 * sin(uTime * 10.0 + vLocalPos.y * 2.8 + vLocalPos.x * 2.1);
float magma = clamp((creviceGeo * 1.18 + (crackNoise - 0.46) * 0.34 + noseFace * creviceGeo * 0.28) * pulse, 0.0, 1.3);
vec3 col = rockCol;
col = mix(col, uColorMid * 0.92, step(0.32, magma));
col = mix(col, uColorBright * 0.98, step(0.56, magma));
col = mix(col, uColorCore * 1.08, step(0.84, magma));
float noseRim = smoothstep(0.45, 0.82, fresnel) * smoothstep(0.10, 0.85, noseFace);
col = mix(col, uColorBright * 1.02, noseRim * 0.75);
col = mix(col, uColorCore * 1.05, smoothstep(0.72, 0.92, fresnel) * noseFace * 0.55);
gl_FragColor = vec4(col, 1.0);
}
`,meteorOutlineVert:`
uniform float uOutlineWidth;
varying vec3 vNormalW;
void main() {
vec3 pos = position + normal * uOutlineWidth;
vec4 wp = modelMatrix * vec4(pos, 1.0);
vNormalW = normalize(mat3(modelMatrix) * normal);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,meteorOutlineFrag:`
uniform vec3 uFlightDir;
uniform vec3 uColorInk;
uniform vec3 uColorMid;
varying vec3 vNormalW;
void main() {
float nose = smoothstep(0.15, 0.90, dot(normalize(vNormalW), normalize(uFlightDir)));
vec3 col = mix(uColorInk * 0.34, uColorMid * 0.78, nose * 0.65);
gl_FragColor = vec4(col, 1.0);
}
`,bowShockVert:`
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
vUv = uv;
vec3 pos = position;
float flutter = (ridgeFbm3(vec3(pos.x * 1.4, pos.y * 1.1 - uTime * 14.0, pos.z * 1.4)) - 0.5) * 0.24 * uv.y;
pos += normal * flutter;
vec4 wp = modelMatrix * vec4(pos, 1.0);
vNormalW = normalize(mat3(modelMatrix) * normal);
vViewDir = normalize(cameraPosition - wp.xyz);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,bowShockFrag:`
uniform float uTime;
uniform vec3 uColorCore;
uniform vec3 uColorBright;
uniform vec3 uColorMid;
uniform vec3 uColorInk;
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
float streak = ridgeFbm3(vec3(vUv.x * 10.0, vUv.y * 3.4 - uTime * 13.0, uTime * 1.8));
float frontBand = smoothstep(0.18, 0.0, vUv.y) * 0.55;
float mask = (1.0 - vUv.y * 1.18) + (streak - 0.45) * 0.72 + frontBand;
float arcGaps = sin(vUv.x * 25.1327 + streak * 3.5) * 0.5 + 0.5;
mask -= (1.0 - arcGaps) * 0.36 * smoothstep(0.06, 0.45, vUv.y);
if (mask < 0.44) discard;
vec3 N = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
float rim = pow(max(1.0 - abs(dot(N, normalize(vViewDir))), 0.0001), 1.6);
vec3 col = uColorMid * 0.90;
col = mix(col, uColorBright * 0.96, step(0.56, mask));
col = mix(col, uColorCore * 1.05, step(0.84, mask + frontBand * 0.45 + rim * 0.15));
col = mix(col, uColorInk * 0.45, smoothstep(0.49, 0.44, mask) * 0.80);
if (!gl_FrontFacing) col *= 0.78;
gl_FragColor = vec4(col, 1.0);
}
`,machConeVert:`
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
vUv = uv;
vec3 pos = position;
float n = ridgeFbm3(vec3(pos.x * 1.05, pos.y * 0.42 - uTime * 11.5, pos.z * 1.05)) - 0.5;
pos += normal * (n * 0.48 * smoothstep(0.02, 0.75, uv.y));
float whip = uv.y * uv.y * 0.72;
pos.x += sin(uv.y * 5.5 - uTime * 14.0) * whip;
pos.z += cos(uv.y * 4.8 - uTime * 12.5) * whip;
vec4 wp = modelMatrix * vec4(pos, 1.0);
vNormalW = normalize(mat3(modelMatrix) * normal);
vViewDir = normalize(cameraPosition - wp.xyz);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,machConeFrag:`
uniform float uTime;
uniform vec3 uColorCore;
uniform vec3 uColorBright;
uniform vec3 uColorMid;
uniform vec3 uColorInk;
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
vec2 flow = vec2(vUv.x * 6.0 + vUv.y * 1.2, vUv.y * 4.4 - uTime * 10.5);
float n1 = ridgeFbm3(vec3(flow, uTime * 1.4));
float n2 = fbm3(vec3(vUv.x * 12.0, vUv.y * 6.0 - uTime * 14.0, 2.3));
float tongues = sin(vUv.x * 37.6991 + n1 * 5.0) * 0.5 + 0.5;
float erode = (1.0 - vUv.y * 1.16) + (n1 - 0.48) * 0.72 + (tongues - 0.5) * 0.34 * smoothstep(0.04, 0.55, vUv.y);
float hole = smoothstep(0.30, 0.72, vUv.y) * smoothstep(0.58, 0.78, n2) * 0.36;
erode -= hole;
if (erode < 0.36) discard;
vec3 N = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
float ndotv = abs(dot(N, normalize(vViewDir)));
vec3 col = uColorInk * 0.50;
col = mix(col, uColorMid * 0.90, step(0.41, erode));
col = mix(col, uColorBright * 0.95, step(0.62, erode + ndotv * 0.14));
float hotCore = smoothstep(0.28, 0.0, vUv.y) * 0.52 + erode * 0.42 + ndotv * 0.16;
col = mix(col, uColorCore * 1.00, step(0.92, hotCore));
col = mix(col, uColorInk * 0.42, smoothstep(0.42, 0.36, erode) * 0.85);
if (!gl_FrontFacing) col *= 0.74;
gl_FragColor = vec4(col, 1.0);
}
`,fireRibbonVert:`
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
vUv = uv;
vec3 pos = position;
float wave = sin(uv.y * 8.5 - uTime * 15.0) * 0.24 * uv.y;
pos.x += wave;
pos.z += cos(uv.y * 7.2 - uTime * 13.5) * 0.24 * uv.y;
vec4 wp = modelMatrix * vec4(pos, 1.0);
vNormalW = normalize(mat3(modelMatrix) * normal);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,fireRibbonFrag:`
uniform float uTime;
uniform vec3 uColorCore;
uniform vec3 uColorBright;
uniform vec3 uColorMid;
uniform vec3 uColorInk;
varying vec2 vUv;
varying vec3 vNormalW;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
float edge = 1.0 - abs(vUv.x * 2.0 - 1.0);
float streak = ridgeFbm3(vec3(vUv.x * 3.0, vUv.y * 6.5 - uTime * 13.0, uTime * 0.8));
float mask = edge * 0.85 + streak * 0.48 - vUv.y * 0.55;
if (mask < 0.36) discard;
vec3 col = uColorInk * 0.48;
col = mix(col, uColorMid * 0.90, step(0.41, mask));
col = mix(col, uColorBright * 0.96, step(0.62, mask));
col = mix(col, uColorCore * 1.02, step(0.88, mask + (1.0 - vUv.y) * 0.22));
if (!gl_FrontFacing) col *= 0.84;
col = min(col, vec3(0.96));
gl_FragColor = vec4(col, 1.0);
}
`,plasmaDomeVert:`
uniform float uTime;
uniform float uDissolve;
varying vec3 vNormalW;
varying vec3 vLocalPos;
varying vec3 vViewDir;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
vLocalPos = position;
float disp = (ridgeFbm3(position * 2.6 + vec3(0.0, -uTime * 3.0, 0.0)) - 0.5) * 0.22;
vec3 pos = position + normal * disp;
vec4 wp = modelMatrix * vec4(pos, 1.0);
vNormalW = normalize(mat3(modelMatrix) * normal);
vViewDir = normalize(cameraPosition - wp.xyz);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,plasmaDomeFrag:`
uniform float uTime;
uniform float uDissolve;
uniform float uPeak;
uniform vec3 uColorCore;
uniform vec3 uColorBright;
uniform vec3 uColorMid;
uniform vec3 uColorInk;
varying vec3 vNormalW;
varying vec3 vLocalPos;
varying vec3 vViewDir;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
vec2 cellUv = vec2(atan(vLocalPos.z, vLocalPos.x) * 3.2, vLocalPos.y * 5.0 - uTime * 1.5);
float vEdge = voronoiEdge(cellUv);
float n = fbm3(vLocalPos * 2.4 + vec3(0.0, -uTime * 2.2, 0.0));
float cut = (n * 0.75 + smoothstep(0.0, 0.25, vEdge) * 0.25) - uDissolve;
if (cut < 0.0 || vLocalPos.y < -0.01) discard;
vec3 N = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
vec3 V = normalize(vViewDir);
float ndotv = abs(dot(N, V));
float fresnel = pow(max(1.0 - ndotv, 0.0001), 2.0);
float crackGlow = smoothstep(0.14, 0.02, vEdge);
float coreBand = ndotv * 0.62 + crackGlow * 0.42 + cut * 0.28;
vec3 col = uColorMid * 0.84;
col = mix(col, uColorBright * 0.88, step(0.36, coreBand));
col = mix(col, uColorCore * (0.94 + uPeak * 0.14), step(0.66, coreBand));
col = mix(col, uColorInk * 0.55, smoothstep(0.58, 0.76, fresnel) * 0.86);
if (!gl_FrontFacing) col *= 0.78;
gl_FragColor = vec4(col, 1.0);
}
`,skyPillarVert:`
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
void main() {
vUv = uv;
vec4 wp = modelMatrix * vec4(position, 1.0);
vNormalW = normalize(mat3(modelMatrix) * normal);
vViewDir = normalize(cameraPosition - wp.xyz);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,skyPillarFrag:`
uniform float uTime;
uniform float uDissolve;
uniform vec3 uColorCore;
uniform vec3 uColorBright;
uniform vec3 uColorMid;
uniform vec3 uColorInk;
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
float streak = ridgeFbm3(vec3(vUv.x * 9.0, vUv.y * 2.8 - uTime * 6.0, uTime * 0.7));
float bands = sin(vUv.y * 22.0 - uTime * 18.0) * 0.5 + 0.5;
float vertFade = smoothstep(0.0, 0.07, vUv.y) * smoothstep(1.0, 0.55, vUv.y);
vec3 N = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
float facing = abs(dot(N, normalize(vViewDir)));
float mask = (streak * 0.74 + bands * 0.26) * vertFade * smoothstep(0.06, 0.42, facing) - uDissolve * 0.86;
if (mask < 0.14) discard;
vec3 col = uColorInk * 0.65;
col = mix(col, uColorMid * 0.84, step(0.18, mask));
col = mix(col, uColorBright * 0.90, step(0.36, mask));
col = mix(col, uColorCore * 1.04, step(0.62, mask + facing * 0.14));
if (!gl_FrontFacing) col *= 0.80;
gl_FragColor = vec4(col, 1.0);
}
`,shockwaveVert:`
varying vec2 vUv;
void main() {
vUv = uv;
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,shockwaveFrag:`
uniform float uTime;
uniform float uProgress;
uniform float uThickness;
uniform float uOpacity;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorInk;
varying vec2 vUv;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
vec2 p = vUv * 2.0 - 1.0;
float r = length(p);
if (r > 0.99) discard;
float ang = atan(p.y, p.x);
float jag = (noise2(vec2(ang * 5.0 + uTime * 2.0, r * 6.0)) - 0.5) * 0.06;
float radius = mix(0.08, 0.94, uProgress);
float dist = abs((r + jag) - radius);
float ring = smoothstep(uThickness, uThickness * 0.28, dist);
if (ring < 0.05) discard;
vec3 col = mix(uColorInk * 0.55, uColorB * 0.86, step(0.22, ring));
col = mix(col, uColorA * 0.96, step(0.62, ring));
float alpha = ring * uOpacity * smoothstep(0.99, 0.86, r);
if (alpha < 0.02) discard;
gl_FragColor = vec4(col, alpha);
}
`,machCollarVert:`
uniform float uTime;
varying vec3 vNormalW;
varying vec3 vLocalPos;
varying vec3 vViewDir;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
vLocalPos = position;
float n = (ridgeFbm3(position * 2.2 + vec3(0.0, uTime * 2.4, 0.0)) - 0.5) * 0.07;
vec3 pos = position + normal * n;
vec4 wp = modelMatrix * vec4(pos, 1.0);
vNormalW = normalize(mat3(modelMatrix) * normal);
vViewDir = normalize(cameraPosition - wp.xyz);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,machCollarFrag:`
uniform float uTime;
uniform float uDissolve;
uniform vec3 uColorAirWhite;
uniform vec3 uColorAirShadow;
uniform vec3 uColorBright;
uniform vec3 uColorInk;
varying vec3 vNormalW;
varying vec3 vLocalPos;
varying vec3 vViewDir;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
float erode = ridgeFbm3(vLocalPos * 1.45 + vec3(0.0, uTime * 1.2, 0.0));
if (erode < uDissolve) discard;
vec3 N = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
vec3 V = normalize(vViewDir);
vec3 L = normalize(vec3(0.45, 0.85, 0.40));
float ndotl = dot(N, L);
float cel = step(-0.08, ndotl) * 0.65 + step(0.40, ndotl) * 0.35;
float underFire = smoothstep(0.18, -0.52, N.y);
float rim = smoothstep(0.54, 0.72, pow(max(1.0 - abs(dot(N, V)), 0.0001), 2.0));
vec3 col = mix(uColorAirShadow * 0.84, uColorAirWhite * 0.88, cel);
col = mix(col, uColorBright * 0.84, underFire * 0.36);
col = mix(col, uColorInk * 0.50, rim * 0.76);
if (!gl_FrontFacing) col *= 0.82;
col = min(col, vec3(0.88));
gl_FragColor = vec4(col, 1.0);
}
`,toonCloudVert:`
attribute vec4 aCloudParams; 
uniform float uTime;
varying vec3 vNormalW;
varying vec3 vLocalPos;
varying vec3 vViewDir;
varying vec4 vParams;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
vParams = aCloudParams;
float seed = aCloudParams.z;
float n = ridgeFbm3(position * 1.65 + vec3(seed * 1.7, -uTime * 1.35, seed * 0.9));
vec3 displaced = position + normal * ((n - 0.42) * 0.42);
vLocalPos = displaced;
vec4 wp = modelMatrix * instanceMatrix * vec4(displaced, 1.0);
mat3 instNMat = mat3(modelMatrix) * mat3(instanceMatrix);
vNormalW = normalize(instNMat * normal);
vViewDir = normalize(cameraPosition - wp.xyz);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,toonCloudFrag:`
uniform float uTime;
uniform vec3 uColorCore;
uniform vec3 uColorBright;
uniform vec3 uColorMid;
uniform vec3 uColorInk;
uniform vec3 uColorSmokeMid;
uniform vec3 uColorSmokeDark;
uniform vec3 uColorDustLight;
uniform vec3 uColorDustDark;
varying vec3 vNormalW;
varying vec3 vLocalPos;
varying vec3 vViewDir;
varying vec4 vParams;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
float heat = vParams.x;
float dissolve = vParams.y;
float seed = vParams.z;
float isDust = vParams.w;
float erodeNoise = ridgeFbm3(vLocalPos * 2.05 + vec3(seed * 0.5, -uTime * 0.85, seed * 0.3));
if (dissolve > 0.01 && erodeNoise < dissolve) discard;
vec3 N = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
vec3 V = normalize(vViewDir);
vec3 L = normalize(vec3(0.50, 0.82, 0.38));
float ndotl = dot(N, L);
float celLight = step(-0.14, ndotl) * 0.55 + step(0.36, ndotl) * 0.45;
float underBounce = smoothstep(0.15, -0.60, N.y);
float ndotv = abs(dot(N, V));
float inkRim = smoothstep(0.52, 0.72, pow(max(1.0 - ndotv, 0.0001), 2.0)) * smoothstep(0.35, -0.35, ndotl);
vec3 col;
if (isDust > 0.5) {
col = mix(uColorDustDark * 0.78, uColorDustLight * 0.84, celLight);
col = mix(col, uColorMid * 0.75, underBounce * heat * 0.45);
} else {
vec3 smokeBase = mix(uColorSmokeDark * 0.78, uColorSmokeMid * 0.84, celLight);
vec3 fireBand = mix(uColorMid * 0.84, uColorBright * 0.88, step(0.45, celLight + underBounce * 0.45));
fireBand = mix(fireBand, uColorCore * 0.92, step(0.84, heat + celLight * 0.25));
float fireMask = smoothstep(0.18, 0.78, heat + underBounce * 0.42 * heat);
col = mix(smokeBase, fireBand, fireMask);
col = mix(col, uColorBright * 0.86, underBounce * heat * 0.55);
}
col = mix(col, uColorInk * 0.45, inkRim * 0.86);
if (!gl_FrontFacing) col *= 0.78;
col = min(col, vec3(0.88));
gl_FragColor = vec4(col, 1.0);
}
`,rockInstVert:`
attribute float aHeat;
varying vec3 vNormalW;
varying vec3 vViewDir;
varying float vHeat;
void main() {
vHeat = aHeat;
vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
vViewDir = normalize(cameraPosition - wp.xyz);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,rockInstFrag:`
uniform vec3 uColorRock;
uniform vec3 uColorBright;
uniform vec3 uColorMid;
uniform vec3 uColorInk;
varying vec3 vNormalW;
varying vec3 vViewDir;
varying float vHeat;
void main() {
vec3 N = normalize(vNormalW);
vec3 V = normalize(vViewDir);
vec3 L = normalize(vec3(0.50, 0.82, 0.42));
float ndotl = dot(N, L);
float cel = step(-0.10, ndotl) * 0.62 + step(0.42, ndotl) * 0.38;
float underGlow = smoothstep(0.18, -0.58, N.y) * vHeat;
float rim = smoothstep(0.60, 0.80, pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 2.1));
vec3 col = mix(uColorRock * 0.36, uColorRock * 0.88, cel);
col = mix(col, uColorMid * 0.88, step(0.18, underGlow));
col = mix(col, uColorBright * 0.94, step(0.54, underGlow));
col = mix(col, uColorInk * 0.48, rim * 0.80);
gl_FragColor = vec4(col, 1.0);
}
`,starSpikeVert:`
attribute float aFlash;
varying vec3 vNormalW;
varying vec3 vViewDir;
varying float vFlash;
void main() {
vFlash = aFlash;
vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
vViewDir = normalize(cameraPosition - wp.xyz);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,starSpikeFrag:`
uniform vec3 uColorCore;
uniform vec3 uColorBright;
uniform vec3 uColorMid;
uniform vec3 uColorInk;
varying vec3 vNormalW;
varying vec3 vViewDir;
varying float vFlash;
void main() {
vec3 N = normalize(vNormalW);
vec3 V = normalize(vViewDir);
float ndotv = max(dot(N, V), 0.0);
float rim = smoothstep(0.55, 0.80, pow(max(1.0 - ndotv, 0.0001), 2.0));
vec3 col = mix(uColorMid * 0.88, uColorBright * 0.95, step(0.28, ndotv));
col = mix(col, uColorCore * (0.98 + vFlash * 0.10), step(0.52, ndotv + vFlash * 0.25));
col = mix(col, uColorInk * 0.55, rim * 0.72);
gl_FragColor = vec4(col, 1.0);
}
`,craterVert:`
varying vec2 vUv;
void main() {
vUv = uv;
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,craterFrag:`
uniform sampler2D uCraterMap;
uniform float uTime;
uniform float uHeat;
uniform float uAppear;
uniform float uDissolve;
uniform vec3 uColorCore;
uniform vec3 uColorBright;
uniform vec3 uColorMid;
uniform vec3 uColorRock;
uniform vec3 uColorInk;
varying vec2 vUv;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
vec2 p = vUv * 2.0 - 1.0;
float r = length(p);
if (r > 0.99) discard;
vec3 data = texture2D(uCraterMap, vUv).rgb;
float crackHeat = data.r;
float rockTex   = data.g;
float scorch    = data.b;
float appearEdge = uAppear * 1.12;
if (r > appearEdge) discard;
float radialMask = smoothstep(0.99, 0.84, r);
float baseCoverage = scorch * 0.82 + crackHeat * 1.15;
if (baseCoverage < 0.07) discard;
float nLow  = noise2(vUv * 11.0 + vec2(1.7, 3.1));
float nHigh = noise2(vUv * 28.0 - vec2(4.3, 2.2));
float dissolveNoise = nLow * 0.52 + nHigh * 0.28 + rockTex * 0.20;
float radialStay = (1.0 - r) * 0.36;
float crackStay = smoothstep(0.18, 0.72, crackHeat) * 0.20;
float dissolveField = clamp(dissolveNoise * 0.62 + radialStay + crackStay, 0.0, 1.0);
float cutDelta = dissolveField - uDissolve * 1.08;
if (uDissolve > 0.001 && cutDelta < 0.0) discard;
float crackErode = smoothstep(uDissolve * 0.92, uDissolve * 0.92 + 0.14, nHigh * 0.55 + nLow * 0.25 + (1.0 - r) * 0.35);
float breathe = 0.86 + 0.14 * sin(uTime * 5.0 - r * 9.0 + rockTex * 4.5);
float lava = clamp(crackHeat * (0.24 + uHeat * 1.08) * breathe * crackErode, 0.0, 1.25);
vec3 col = mix(uColorRock * 0.32, uColorRock * 0.76, step(0.46, rockTex));
col = mix(col, uColorMid * 0.86, step(0.22, lava));
col = mix(col, uColorBright * 0.92, step(0.48, lava));
col = mix(col, uColorCore * 1.04, step(0.84, lava));
if (uDissolve > 0.001) {
float rimMask = smoothstep(0.065, 0.0, cutDelta);
vec3 rimCol = mix(uColorInk * 0.55, uColorBright * 0.88, smoothstep(0.15, 0.55, crackHeat + uHeat * 0.35));
col = mix(col, rimCol, rimMask * 0.85);
}
float edgeSoft = smoothstep(0.0, 0.025, cutDelta + (1.0 - step(0.001, uDissolve)));
float alpha = smoothstep(0.06, 0.22, baseCoverage) * radialMask * edgeSoft;
if (alpha < 0.02) discard;
gl_FragColor = vec4(col, alpha);
}
`,heatHazeVert:`
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
void main() {
vUv = uv;
vec3 pos = position;
float wave = sin(uv.y * 14.0 - uTime * 6.5 + uv.x * 12.5663706) * 0.18 * uv.y;
pos.x += wave;
pos.z += cos(uv.y * 11.0 - uTime * 5.2 + uv.x * 6.2831853) * 0.16 * uv.y;
vec4 wp = modelMatrix * vec4(pos, 1.0);
vNormalW = normalize(mat3(modelMatrix) * normal);
vViewDir = normalize(cameraPosition - wp.xyz);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,heatHazeFrag:`
uniform float uTime;
uniform float uIntensity;
uniform vec3 uColorHeat;
uniform vec3 uColorCore;
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
float hash21(vec2 p) {
p = fract(p * vec2(123.34, 456.21));
p += dot(p, p + 45.32);
return fract(p.x * p.y);
}
float noise2(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
float a = hash21(i);
float b = hash21(i + vec2(1.0, 0.0));
float c = hash21(i + vec2(0.0, 1.0));
float d = hash21(i + vec2(1.0, 1.0));
return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float hash31(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.yzx + 33.33);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
float nx00 = mix(n000, n100, u.x);
float nx10 = mix(n010, n110, u.x);
float nx01 = mix(n001, n101, u.x);
float nx11 = mix(n011, n111, u.x);
float nxy0 = mix(nx00, nx10, u.y);
float nxy1 = mix(nx01, nx11, u.y);
return mix(nxy0, nxy1, u.z);
}
float fbm3(vec3 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 3; i++) {
v += a * noise3(p);
p = p * 2.04 + vec3(17.1, 31.7, 11.3);
a *= 0.5;
}
return v;
}
float ridgeFbm3(vec3 p) {
float v = 0.0;
float a = 0.55;
for (int i = 0; i < 3; i++) {
float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
v += a * n * n;
p = p * 2.08 + vec3(13.7, 29.3, 7.9);
a *= 0.48;
}
return v;
}
float voronoiEdge(vec2 x) {
vec2 n = floor(x);
vec2 f = fract(x);
float md1 = 8.0;
float md2 = 8.0;
for (int j = -1; j <= 1; j++) {
for (int i = -1; i <= 1; i++) {
vec2 g = vec2(float(i), float(j));
vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));
vec2 r = g + o - f;
float d = dot(r, r);
if (d < md1) {
md2 = md1;
md1 = d;
} else if (d < md2) {
md2 = d;
}
}
}
return sqrt(md2) - sqrt(md1);
}
void main() {
float ripple = sin(vUv.y * 22.0 - uTime * 9.5 + noise2(vec2(vUv.x * 8.0, vUv.y * 4.0 - uTime * 2.0)) * 4.5);
float band = smoothstep(0.45, 0.92, ripple);
float vFade = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
float grazing = smoothstep(0.05, 0.55, max(dot(normalize(vNormalW), normalize(vViewDir)), 0.0));
float alpha = band * vFade * grazing * uIntensity * 0.30;
if (alpha < 0.015) discard;
vec3 col = mix(uColorHeat, uColorCore * 0.92, band * 0.45);
gl_FragColor = vec4(col, alpha);
}
`,accentStreakVert:`
attribute float aAlpha;
attribute vec3 aColor;
varying float vAlpha;
varying vec3 vColor;
void main() {
vAlpha = aAlpha;
vColor = aColor;
vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
gl_Position = projectionMatrix * viewMatrix * wp;
}
`,accentStreakFrag:`
varying float vAlpha;
varying vec3 vColor;
void main() {
if (vAlpha < 0.01) discard;
gl_FragColor = vec4(vColor * vAlpha, vAlpha);
}
`};var kt=class{constructor(a,A={}){this.scene=a,this.root=new t.Group,this.root.name="MeteorStrikeVFX_Root",this.duration=St.duration,this.impactTime=St.impactTime,this.time=0,this.playing=!0,this.loop=!0,this.speed=1,this.startPos=A.startPos?A.startPos.clone():new t.Vector3(-15,34,-11),this.targetPos=A.targetPos?A.targetPos.clone():new t.Vector3(0,0,0),this.flightDir=new t.Vector3().subVectors(this.targetPos,this.startPos).normalize(),this._mat4=new t.Matrix4,this._pos=new t.Vector3,this._quat=new t.Quaternion,this._scale=new t.Vector3,this._euler=new t.Euler,this._up=new t.Vector3(0,1,0),this._dir=new t.Vector3,this._zeroMat=new t.Matrix4().makeScale(0,0,0),this._geometries=[],this._materials=[],this._textures=k(),this.uColors={core:{value:new t.Color(16774340)},bright:{value:new t.Color(16751150)},mid:{value:new t.Color(15088418)},ink:{value:new t.Color(2626342)},rock:{value:new t.Color(3813947)},smokeMid:{value:new t.Color(5982814)},smokeDark:{value:new t.Color(2497836)},dustLight:{value:new t.Color(11967620)},dustDark:{value:new t.Color(5390906)},airWhite:{value:new t.Color(16054271)},airShadow:{value:new t.Color(8952251)},heatHaze:{value:new t.Color(16757852)}},this.envDarkness=0;try{this._buildStage1Targeting(),this._buildStage2Meteor(),this._buildStage3ExplosionMeshes(),this._buildStage5CraterAndHeat(),this._buildInstancedSystems(),this.seek(0),this.scene.add(this.root)}catch{}}_trackGeo(a){return this._geometries.push(a),a}_trackMat(a){return this._materials.push(a),a}_buildStage1Targeting(){const a=this._textures.rune,A=this._trackGeo(new t.CircleGeometry(10.8,72));A.rotateX(-Math.PI/2),this.runeOuterMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.runeVert,fragmentShader:ve.runeFrag,uniforms:{uMap:{value:a},uTime:{value:0},uOpacity:{value:0},uPulse:{value:0},uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorCore:this.uColors.core},transparent:!0,depthWrite:!1,blending:t.NormalBlending,side:t.FrontSide})),this.runeOuterMesh=new t.Mesh(A,this.runeOuterMat),this.runeOuterMesh.position.y=.045,this.runeOuterMesh.renderOrder=2,this.root.add(this.runeOuterMesh);const l=this._trackGeo(new t.CircleGeometry(6.2,64));l.rotateX(-Math.PI/2),this.runeInnerMat=this._trackMat(this.runeOuterMat.clone()),this.runeInnerMat.uniforms={uMap:{value:a},uTime:{value:0},uOpacity:{value:0},uPulse:{value:0},uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorCore:this.uColors.core},this.runeInnerMesh=new t.Mesh(l,this.runeInnerMat),this.runeInnerMesh.position.y=.06,this.runeInnerMesh.renderOrder=3,this.root.add(this.runeInnerMesh)}_buildStage2Meteor(){this.meteorGroup=new t.Group,this.root.add(this.meteorGroup);const a=this._trackGeo($t(2.15));this.meteorMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.meteorVert,fragmentShader:ve.meteorFrag,uniforms:{uTime:{value:0},uFlightDir:{value:this.flightDir.clone()},uColorCore:this.uColors.core,uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorRock:this.uColors.rock,uColorInk:this.uColors.ink},side:t.FrontSide})),this.meteorCoreMesh=new t.Mesh(a,this.meteorMat),this.meteorGroup.add(this.meteorCoreMesh),this.meteorOutlineMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.meteorOutlineVert,fragmentShader:ve.meteorOutlineFrag,uniforms:{uOutlineWidth:{value:.085},uFlightDir:{value:this.flightDir.clone()},uColorInk:this.uColors.ink,uColorMid:this.uColors.mid},side:t.BackSide,depthWrite:!0})),this.meteorOutlineMesh=new t.Mesh(a,this.meteorOutlineMat),this.meteorCoreMesh.add(this.meteorOutlineMesh),this.meteorAeroGroup=new t.Group,this.meteorAeroGroup.quaternion.setFromUnitVectors(this._up,this.flightDir),this.meteorGroup.add(this.meteorAeroGroup);const A=this._trackGeo(Wt());this.bowShockMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.bowShockVert,fragmentShader:ve.bowShockFrag,uniforms:{uTime:{value:0},uColorCore:this.uColors.core,uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorInk:this.uColors.ink},transparent:!1,depthWrite:!0,blending:t.NormalBlending,side:t.DoubleSide})),this.bowShockMesh=new t.Mesh(A,this.bowShockMat),this.meteorAeroGroup.add(this.bowShockMesh);const l=this._trackGeo(Yt(2.25,14.2));this.machConeMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.machConeVert,fragmentShader:ve.machConeFrag,uniforms:{uTime:{value:0},uColorCore:this.uColors.core,uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorInk:this.uColors.ink},transparent:!1,depthWrite:!0,blending:t.NormalBlending,side:t.DoubleSide})),this.machConeMesh=new t.Mesh(l,this.machConeMat),this.meteorAeroGroup.add(this.machConeMesh);const s=this._trackGeo(qt(2.45,15.8));this.fireRibbonMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.fireRibbonVert,fragmentShader:ve.fireRibbonFrag,uniforms:{uTime:{value:0},uColorCore:this.uColors.core,uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorInk:this.uColors.ink},transparent:!1,depthWrite:!0,blending:t.NormalBlending,side:t.DoubleSide})),this.fireRibbonMesh=new t.Mesh(s,this.fireRibbonMat),this.meteorAeroGroup.add(this.fireRibbonMesh),this.meteorShardCount=7;const g=this._trackGeo(Nt(.36,1,888,.36)),D=new Float32Array(this.meteorShardCount);D.fill(.9),g.setAttribute("aHeat",new t.InstancedBufferAttribute(D,1)),this.meteorShardMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.rockInstVert,fragmentShader:ve.rockInstFrag,uniforms:{uColorRock:this.uColors.rock,uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorInk:this.uColors.ink},side:t.FrontSide})),this.meteorShardsInstanced=new t.InstancedMesh(g,this.meteorShardMat,this.meteorShardCount),this.meteorShardsInstanced.frustumCulled=!1,this.meteorAeroGroup.add(this.meteorShardsInstanced);const S=ft(60123);this.meteorShardSeeds=[];for(let y=0;y<this.meteorShardCount;y++)this.meteorShardSeeds.push({ang:y/this.meteorShardCount*Math.PI*2+(S()-.5)*.4,rad:2.35+S()*1.45,yOff:-1.45-S()*4.8,scale:.55+S()*.85,orbitSpeed:(S()>.5?1:-1)*(1.8+S()*2.4),spinX:(S()-.5)*8,spinY:(S()-.5)*8,spinZ:(S()-.5)*8})}_buildStage3ExplosionMeshes(){this.blastGroup=new t.Group,this.root.add(this.blastGroup);const a=this._trackGeo(new t.SphereGeometry(1,36,22,0,Math.PI*2,0,Math.PI*.54));this.plasmaDomeMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.plasmaDomeVert,fragmentShader:ve.plasmaDomeFrag,uniforms:{uTime:{value:0},uDissolve:{value:0},uPeak:{value:1},uColorCore:this.uColors.core,uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorInk:this.uColors.ink},transparent:!1,depthWrite:!0,blending:t.NormalBlending,side:t.DoubleSide})),this.plasmaDomeMesh=new t.Mesh(a,this.plasmaDomeMat),this.plasmaDomeMesh.renderOrder=6,this.blastGroup.add(this.plasmaDomeMesh);const A=this._trackGeo(new t.CylinderGeometry(2.7,1.45,34,32,10,!0));A.translate(0,17,0),this.skyPillarMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.skyPillarVert,fragmentShader:ve.skyPillarFrag,uniforms:{uTime:{value:0},uDissolve:{value:0},uColorCore:this.uColors.core,uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorInk:this.uColors.ink},transparent:!1,depthWrite:!0,blending:t.NormalBlending,side:t.DoubleSide})),this.skyPillarMesh=new t.Mesh(A,this.skyPillarMat),this.skyPillarMesh.renderOrder=5,this.blastGroup.add(this.skyPillarMesh);const l=this._trackGeo(new t.CircleGeometry(21,96));l.rotateX(-Math.PI/2),this.shockOuterMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.shockwaveVert,fragmentShader:ve.shockwaveFrag,uniforms:{uTime:{value:0},uProgress:{value:0},uThickness:{value:.11},uOpacity:{value:0},uColorA:this.uColors.core,uColorB:this.uColors.bright,uColorInk:this.uColors.ink},transparent:!0,depthWrite:!1,blending:t.NormalBlending,side:t.FrontSide})),this.shockOuterMesh=new t.Mesh(l,this.shockOuterMat),this.shockOuterMesh.position.y=.075,this.shockOuterMesh.renderOrder=4,this.blastGroup.add(this.shockOuterMesh);const s=this._trackGeo(new t.CircleGeometry(14.5,80));s.rotateX(-Math.PI/2),this.shockInnerMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.shockwaveVert,fragmentShader:ve.shockwaveFrag,uniforms:{uTime:{value:0},uProgress:{value:0},uThickness:{value:.07},uOpacity:{value:0},uColorA:this.uColors.core,uColorB:this.uColors.mid,uColorInk:this.uColors.ink},transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,side:t.FrontSide})),this.shockInnerMesh=new t.Mesh(s,this.shockInnerMat),this.shockInnerMesh.position.y=.095,this.shockInnerMesh.renderOrder=5,this.blastGroup.add(this.shockInnerMesh);const g=this._trackGeo(new t.TorusGeometry(1,.14,16,64));g.rotateX(Math.PI/2),this.machCollarMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.machCollarVert,fragmentShader:ve.machCollarFrag,uniforms:{uTime:{value:0},uDissolve:{value:0},uColorAirWhite:this.uColors.airWhite,uColorAirShadow:this.uColors.airShadow,uColorBright:this.uColors.bright,uColorInk:this.uColors.ink},transparent:!1,depthWrite:!0,blending:t.NormalBlending,side:t.DoubleSide})),this.machCollarMesh=new t.Mesh(g,this.machCollarMat),this.machCollarMesh.position.y=.16,this.machCollarMesh.renderOrder=6,this.blastGroup.add(this.machCollarMesh)}_buildStage5CraterAndHeat(){const a=this._textures.crater,A=this._trackGeo(new t.CircleGeometry(12.8,96));A.rotateX(-Math.PI/2),this.craterMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.craterVert,fragmentShader:ve.craterFrag,uniforms:{uCraterMap:{value:a},uTime:{value:0},uHeat:{value:1},uAppear:{value:1},uDissolve:{value:0},uColorCore:this.uColors.core,uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorRock:this.uColors.rock,uColorInk:this.uColors.ink},transparent:!0,depthWrite:!1,blending:t.NormalBlending,side:t.FrontSide})),this.craterMesh=new t.Mesh(A,this.craterMat),this.craterMesh.position.y=.025,this.craterMesh.renderOrder=1,this.root.add(this.craterMesh);const l=this._trackGeo(Xt());this.heatHazeMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.heatHazeVert,fragmentShader:ve.heatHazeFrag,uniforms:{uTime:{value:0},uIntensity:{value:0},uColorHeat:this.uColors.heatHaze,uColorCore:this.uColors.core},transparent:!0,depthWrite:!1,blending:t.NormalBlending,side:t.FrontSide})),this.heatHazeMesh=new t.Mesh(l,this.heatHazeMat),this.heatHazeMesh.renderOrder=7,this.root.add(this.heatHazeMesh)}_buildInstancedSystems(){const a=ft(772026);this.cloudCount=192;const A=this._trackGeo(Ht(1,3,314,.14));this.cloudParamsArray=new Float32Array(this.cloudCount*4),this.cloudParamsAttr=new t.InstancedBufferAttribute(this.cloudParamsArray,4),A.setAttribute("aCloudParams",this.cloudParamsAttr),this.toonCloudMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.toonCloudVert,fragmentShader:ve.toonCloudFrag,uniforms:{uTime:{value:0},uColorCore:this.uColors.core,uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorInk:this.uColors.ink,uColorSmokeMid:this.uColors.smokeMid,uColorSmokeDark:this.uColors.smokeDark,uColorDustLight:this.uColors.dustLight,uColorDustDark:this.uColors.dustDark},transparent:!1,depthWrite:!0,blending:t.NormalBlending,side:t.DoubleSide})),this.cloudInstanced=new t.InstancedMesh(A,this.toonCloudMat,this.cloudCount),this.cloudInstanced.frustumCulled=!1,this.root.add(this.cloudInstanced),this.trailSeeds=[];for(let u=0;u<30;u++)this.trailSeeds.push({u:u/30,ang:a()*Math.PI*2,radial:.4+a()*1.4,baseScale:.75+a()*1.15,seed:a()*20,rotSpeed:(a()-.5)*3.5});this.ringSmokeSeeds=[];for(let u=0;u<46;u++){const p=u/46*Math.PI*2+(a()-.5)*.14;this.ringSmokeSeeds.push({ang:p,speed:8.5+a()*6.5,baseScale:1.45+a()*1.65,lift:.8+a()*2.4,delay:a()*.1,seed:a()*30})}this.mushroomSeeds=[];for(let u=0;u<52;u++){const p=u>=18;this.mushroomSeeds.push({isCap:p,ang:a()*Math.PI*2,capRadius:p?1.8+a()*5.8:.5+a()*1.8,heightTarget:p?9.5+a()*6.2:1.5+u/18*9,baseScale:p?1.9+a()*2.1:1.35+a()*1.1,delay:p?.04+a()*.18:a()*.14,seed:a()*40})}this.residualSmokeSeeds=[];for(let u=0;u<28;u++){const p=a()*Math.PI*2,i=1+a()*8.2;this.residualSmokeSeeds.push({x:Math.cos(p)*i,z:Math.sin(p)*i,phase:a(),speed:1.2+a()*1.4,driftX:(a()-.5)*1.4,driftZ:(a()-.5)*1.4,baseScale:.75+a()*1.05,seed:a()*50})}this.slabCount=28;const l=this._trackGeo(xt());this.slabHeatArray=new Float32Array(this.slabCount),this.slabHeatAttr=new t.InstancedBufferAttribute(this.slabHeatArray,1),l.setAttribute("aHeat",this.slabHeatAttr),this.rockInstMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.rockInstVert,fragmentShader:ve.rockInstFrag,uniforms:{uColorRock:this.uColors.rock,uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorInk:this.uColors.ink},side:t.FrontSide})),this.slabInstanced=new t.InstancedMesh(l,this.rockInstMat,this.slabCount),this.slabInstanced.frustumCulled=!1,this.root.add(this.slabInstanced),this.slabSeeds=[];for(let u=0;u<this.slabCount;u++){const p=u/this.slabCount*Math.PI*2+(a()-.5)*.14;this.slabSeeds.push({ang:p,radius:7.4+a()*2.5,sx:.9+a()*.9,sy:.85+a()*1.15,sz:.8+a()*.8,tilt:.42+a()*.42,delay:a()*.09})}const s=this.impactTime+Math.min(...this.slabSeeds.map(u=>u.delay));this.rotationSwitchTime=(Math.floor(s*Ut)+2)/Ut,this.debrisCount=36;const g=this._trackGeo(Nt(.45,1,555,.34));this.debrisHeatArray=new Float32Array(this.debrisCount),this.debrisHeatAttr=new t.InstancedBufferAttribute(this.debrisHeatArray,1),g.setAttribute("aHeat",this.debrisHeatAttr),this.debrisInstanced=new t.InstancedMesh(g,this.rockInstMat,this.debrisCount),this.debrisInstanced.frustumCulled=!1,this.root.add(this.debrisInstanced),this.debrisSeeds=[];for(let u=0;u<this.debrisCount;u++){const p=a()*Math.PI*2,i=6.5+a()*11.5,o=12+a()*12.5,n=24.5,c=2*o/n;this.debrisSeeds.push({ang:p,r0:1+a()*2.8,rSpeed:i,vY:o,g:n,tLand:c,delay:a()*.08,scale:.45+a()*1.1,spinX:(a()-.5)*14,spinY:(a()-.5)*14,spinZ:(a()-.5)*14,dustScale:.85+a()*.85,seed:a()*80})}this.starCount=18;const D=this._trackGeo(jt());this.starFlashArray=new Float32Array(this.starCount),this.starFlashAttr=new t.InstancedBufferAttribute(this.starFlashArray,1),D.setAttribute("aFlash",this.starFlashAttr),this.starSpikeMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.starSpikeVert,fragmentShader:ve.starSpikeFrag,uniforms:{uColorCore:this.uColors.core,uColorBright:this.uColors.bright,uColorMid:this.uColors.mid,uColorInk:this.uColors.ink},side:t.FrontSide})),this.starInstanced=new t.InstancedMesh(D,this.starSpikeMat,this.starCount),this.starInstanced.frustumCulled=!1,this.root.add(this.starInstanced),this.starSeeds=[];for(let u=0;u<this.starCount;u++){const p=u/this.starCount*Math.PI*2+(a()-.5)*.25;this.starSeeds.push({ang:p,rStart:2+a()*3.5,rEnd:7.5+a()*9.5,yStart:1+a()*3,yEnd:3.5+a()*9.5,delay:a()*.14,life:.26+a()*.22,scale:.75+a()*1.25,rotZ:(a()-.5)*.8})}this.spikeCount=24;const S=this._trackGeo(Kt());this.spikeFlashArray=new Float32Array(this.spikeCount),this.spikeFlashAttr=new t.InstancedBufferAttribute(this.spikeFlashArray,1),S.setAttribute("aFlash",this.spikeFlashAttr),this.spikeInstanced=new t.InstancedMesh(S,this.starSpikeMat,this.spikeCount),this.spikeInstanced.frustumCulled=!1,this.root.add(this.spikeInstanced),this.spikeSeeds=[];for(let u=0;u<this.spikeCount;u++){const p=u/this.spikeCount*Math.PI*2+(a()-.5)*.2,i=.22+a()*.92,o=new t.Vector3(Math.cos(p)*Math.cos(i),Math.sin(i),Math.sin(p)*Math.cos(i)).normalize();this.spikeSeeds.push({dir:o,maxLen:2.2+a()*2.4,width:.65+a()*.85,delay:a()*.07,life:.34+a()*.2})}this.accentCount=178;const y=this._trackGeo(new t.BoxGeometry(.08,1,.08));this.accentAlphaArray=new Float32Array(this.accentCount),this.accentColorArray=new Float32Array(this.accentCount*3),this.accentAlphaAttr=new t.InstancedBufferAttribute(this.accentAlphaArray,1),this.accentColorAttr=new t.InstancedBufferAttribute(this.accentColorArray,3),y.setAttribute("aAlpha",this.accentAlphaAttr),y.setAttribute("aColor",this.accentColorAttr),this.accentMat=this._trackMat(new t.ShaderMaterial({vertexShader:ve.accentStreakVert,fragmentShader:ve.accentStreakFrag,transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,side:t.FrontSide})),this.accentInstanced=new t.InstancedMesh(y,this.accentMat,this.accentCount),this.accentInstanced.frustumCulled=!1,this.root.add(this.accentInstanced),this.suctionSeeds=[];for(let u=0;u<48;u++){const p=a()*Math.PI*2,i=.05+a()*.65;this.suctionSeeds.push({dir:new t.Vector3(Math.cos(p)*Math.cos(i),Math.sin(i),Math.sin(p)*Math.cos(i)).normalize(),dist:9+a()*9,phase:a(),len:1.4+a()*2.2})}this.speedLineSeeds=[];for(let u=0;u<40;u++)this.speedLineSeeds.push({ang:a()*Math.PI*2,rad:1.4+a()*3.4,offset:(a()-.5)*14,len:2.2+a()*4,speed:1.2+a()*.8});this.emberSeeds=[];for(let u=0;u<90;u++){const p=a()*Math.PI*2;this.emberSeeds.push({ang:p,r0:.6+a()*8.8,riseSpeed:2+a()*4.2,swirl:(a()-.5)*2.6,phase:a(),size:.14+a()*.24,isHot:a()>.35})}}play(){this.playing=!0}pause(){this.playing=!1}replay(){}seek(a){this.time=Math.max(0,Math.min(this.duration,a)),this._evaluate()}update(a){}getStageInfo(){}_setCloudInstance(a,A,l,s,g,D,S,y,u,p,i,o,n,c){this._pos.set(A,l,s),this._euler.set(g,D,S),this._quat.setFromEuler(this._euler),this._scale.set(y,u,p),this._mat4.compose(this._pos,this._quat,this._scale),this.cloudInstanced.setMatrixAt(a,this._mat4);const m=a*4;this.cloudParamsArray[m]=i,this.cloudParamsArray[m+1]=o,this.cloudParamsArray[m+2]=n,this.cloudParamsArray[m+3]=c}_hideCloudInstance(a){this.cloudInstanced.setMatrixAt(a,this._zeroMat),this.cloudParamsArray[a*4+1]=1}_setAccentInstance(a,A,l,s,g,D,S,y,u){if(D<=.01){this.accentInstanced.setMatrixAt(a,this._zeroMat),this.accentAlphaArray[a]=0;return}this._quat.setFromUnitVectors(this._up,l),this._scale.set(s,g,s),this._mat4.compose(A,this._quat,this._scale),this.accentInstanced.setMatrixAt(a,this._mat4),this.accentAlphaArray[a]=D;const p=a*3;this.accentColorArray[p]=S,this.accentColorArray[p+1]=y,this.accentColorArray[p+2]=u}_evaluate(){const a=this.time,A=this.impactTime,l=a-A;if(this._euler.order=a>=this.rotationSwitchTime?"YXZ":"XYZ",a>=.8&&a<A){const i=(a-.8)/.2;this.envDarkness=Math.pow(i,1.8)*.56}else l>=0&&l<.35?this.envDarkness=(1-l/.35)*.42:this.envDarkness=0;const s=a<1.08;if(this.runeOuterMesh.visible=s,this.runeInnerMesh.visible=s,s){const i=Math.min(1,a/.22),o=a>.84?Math.min(1,(a-.84)/.16):0,n=1-o*.76,c=a>1?Math.max(0,1-(a-1)/.08):1,m=(.45+.55*(1-Math.pow(1-i,3)))*n,d=(.35+.65*i)*(1-o*.82);this.runeOuterMesh.scale.setScalar(Math.max(.001,m)),this.runeOuterMesh.rotation.y=a*(.9+o*4.5),this.runeOuterMat.uniforms.uTime.value=a,this.runeOuterMat.uniforms.uOpacity.value=i*c*.92,this.runeOuterMat.uniforms.uPulse.value=o,this.runeInnerMesh.scale.setScalar(Math.max(.001,d)),this.runeInnerMesh.rotation.y=-a*(1.6+o*6),this.runeInnerMat.uniforms.uTime.value=a,this.runeInnerMat.uniforms.uOpacity.value=i*c*.96,this.runeInnerMat.uniforms.uPulse.value=o}const g=a<1.015;if(this.meteorGroup.visible=g,g){const i=Math.min(1,a/A),o=Math.pow(i,2.05);this.meteorGroup.position.lerpVectors(this.startPos,this.targetPos,o);const n=Math.min(1,a/.14);this.meteorGroup.scale.setScalar(Math.max(.001,n)),this.meteorCoreMesh.rotation.set(a*1.85,a*2.45,a*1.35),this.meteorMat.uniforms.uTime.value=a,this.bowShockMat.uniforms.uTime.value=a,this.bowShockMesh.rotation.y=-a*3.8;const c=1+Math.sin(a*42)*.025;this.bowShockMesh.scale.set(c,1,c),this.machConeMat.uniforms.uTime.value=a,this.machConeMesh.rotation.y=a*2.6,this.fireRibbonMat.uniforms.uTime.value=a,this.fireRibbonMesh.rotation.y=-a*7.2;for(let m=0;m<this.meteorShardCount;m++){const d=this.meteorShardSeeds[m],T=d.ang+a*d.orbitSpeed,V=Math.sin(a*7+m*1.7)*.35;this._pos.set(Math.cos(T)*d.rad,d.yOff+V,Math.sin(T)*d.rad),this._euler.set(a*d.spinX,a*d.spinY,a*d.spinZ),this._quat.setFromEuler(this._euler),this._scale.setScalar(d.scale),this._mat4.compose(this._pos,this._quat,this._scale),this.meteorShardsInstanced.setMatrixAt(m,this._mat4)}this.meteorShardsInstanced.instanceMatrix.needsUpdate=!0}if(this.blastGroup.visible=l>=0&&l<1.55,this.blastGroup.visible){const i=l/.68;if(this.plasmaDomeMesh.visible=i<1,this.plasmaDomeMesh.visible){const d=1-Math.pow(1-Math.min(1,i*1.45),3),T=1.6+d*8.6,V=(1.4+d*6.8)*(1-Math.max(0,i-.55)*.35);this.plasmaDomeMesh.scale.set(T,V,T),this.plasmaDomeMat.uniforms.uTime.value=a,this.plasmaDomeMat.uniforms.uDissolve.value=Math.max(0,(i-.25)/.75),this.plasmaDomeMat.uniforms.uPeak.value=Math.max(0,1-i*2.2)}const o=l/.56;if(this.skyPillarMesh.visible=o<1,this.skyPillarMesh.visible){const d=Math.sin(Math.min(1,o)*Math.PI*.55)*1.65*(1-o*.45),T=.35+Math.min(1,o*3.2)*.95;this.skyPillarMesh.scale.set(Math.max(.05,d),T,Math.max(.05,d)),this.skyPillarMesh.rotation.y=l*3.2,this.skyPillarMat.uniforms.uTime.value=a,this.skyPillarMat.uniforms.uDissolve.value=Math.max(0,(o-.2)/.8)}const n=l/.78;if(this.shockOuterMesh.visible=n<1,this.shockOuterMesh.visible){const d=1-Math.pow(1-n,3);this.shockOuterMat.uniforms.uTime.value=a,this.shockOuterMat.uniforms.uProgress.value=d,this.shockOuterMat.uniforms.uOpacity.value=Math.pow(1-n,1.35)*.92}const c=(l-.04)/.58;if(this.shockInnerMesh.visible=c>0&&c<1,this.shockInnerMesh.visible){const d=1-Math.pow(1-c,2.6);this.shockInnerMat.uniforms.uTime.value=a,this.shockInnerMat.uniforms.uProgress.value=d,this.shockInnerMat.uniforms.uOpacity.value=Math.pow(1-c,1.5)*.62}const m=l/.82;if(this.machCollarMesh.visible=m<1,this.machCollarMesh.visible){const d=2.4+(1-Math.pow(1-m,3.2))*17.5,T=Math.max(.15,(1-m*.65)*1.45);this.machCollarMesh.scale.set(d,T,d),this.machCollarMesh.rotation.y=l*1.1,this.machCollarMat.uniforms.uTime.value=a,this.machCollarMat.uniforms.uDissolve.value=Math.max(0,(m-.28)/.72)*.95}}if(l>=0){const i=Math.exp(-l*.55),o=a>3.55?Math.min(1,(a-3.55)/1.25):0;this.craterMesh.visible=o<.995;const n=Math.min(1,l/.16);this.craterMesh.scale.setScalar(Math.max(.001,.58+.42*(1-Math.pow(1-n,3)))),this.craterMat.uniforms.uTime.value=a,this.craterMat.uniforms.uHeat.value=i,this.craterMat.uniforms.uAppear.value=n,this.craterMat.uniforms.uDissolve.value=o;const c=Math.min(1,Math.max(0,(l-.35)/.45))*(a>3.85?Math.max(0,1-(a-3.85)/.9):1)*(.45+i*.55);this.heatHazeMesh.visible=c>.01,this.heatHazeMat.uniforms.uTime.value=a,this.heatHazeMat.uniforms.uIntensity.value=c}else this.craterMesh.visible=!1,this.heatHazeMesh.visible=!1;this.toonCloudMat.uniforms.uTime.value=a;for(let i=0;i<30;i++){const o=this.trailSeeds[i];if(a<1.48){const n=Math.min(1,a/A),c=o.u*.96;if(n>=c){const m=a-Math.pow(c,.48780487804878053)*A,d=.56;if(m>=0&&m<d){const T=m/d,V=this._pos.lerpVectors(this.startPos,this.targetPos,c),e=o.radial*(.6+T*1.4),f=V.x+Math.cos(o.ang+m*2)*e,h=V.y+T*1.6,w=V.z+Math.sin(o.ang+m*2)*e,le=o.baseScale*(.55+T*1.15),K=Math.max(0,1-T*1.35),B=Math.max(0,(T-.35)/.65)*.98;this._setCloudInstance(i,f,h,w,m*o.rotSpeed,o.ang,m*1.4,le,le,le,K,B,o.seed,0)}else this._hideCloudInstance(i)}else this._hideCloudInstance(i)}else this._hideCloudInstance(i)}for(let i=0;i<46;i++){const o=30+i,n=this.ringSmokeSeeds[i],c=l-n.delay,m=1.65;if(c>0&&c<m){const d=c/m,T=1-Math.pow(1-d,2.6),V=2.6+T*n.speed*1.18,e=.6+Math.sin(Math.min(1,d*1.4)*Math.PI*.62)*n.lift+d*.9,f=n.baseScale*(.42+T*1.05),h=Math.max(0,1-d*1.85),w=Math.max(0,(d-.38)/.62)*.98;this._setCloudInstance(o,Math.cos(n.ang)*V,e,Math.sin(n.ang)*V,d*2.2,n.ang,d*1.5,f*1.15,f*.85,f*1.15,h,w,n.seed,0)}else this._hideCloudInstance(o)}for(let i=0;i<52;i++){const o=76+i,n=this.mushroomSeeds[i],c=l-n.delay,m=2.45;if(c>0&&c<m){const d=c/m,T=1-Math.pow(1-d,2.3),V=n.isCap?n.capRadius*(.28+T*1.05):n.capRadius*(.75+d*.45),e=.9+T*n.heightTarget,f=n.baseScale*(.38+T*.95),h=Math.max(0,(1-d*1.55)*(n.isCap?.95:1)),w=Math.max(0,(d-.42)/.58)*.98;this._setCloudInstance(o,Math.cos(n.ang+d*.45)*V,e,Math.sin(n.ang+d*.45)*V,d*1.6,n.ang,d*1.2,f,f*(n.isCap?.82:1.08),f,h,w,n.seed,0)}else this._hideCloudInstance(o)}for(let i=0;i<this.debrisCount;i++){const o=128+i,n=this.debrisSeeds[i],c=l-(n.delay+n.tLand),m=.88;if(c>0&&c<m){const d=c/m,T=1-Math.pow(1-d,2.4),V=n.r0+n.rSpeed*n.tLand,e=Math.cos(n.ang)*(V+T*1.1),f=Math.sin(n.ang)*(V+T*1.1),h=.25+T*1.45,w=n.dustScale*(.35+T*1.05),le=Math.max(0,(d-.28)/.72)*.98;this._setCloudInstance(o,e,h,f,d*2.5,n.ang,d*1.8,w*1.2,w*.78,w*1.2,.25,le,n.seed,1)}else this._hideCloudInstance(o)}const D=l>.65&&a<4.78,S=a>3.7?Math.min(1,(a-3.7)/1.05):0;for(let i=0;i<28;i++){const o=164+i;if(D){const n=this.residualSmokeSeeds[i],c=(l*.42+n.phase)%1,m=.3+c*6.4,d=n.x+n.driftX*c,T=n.z+n.driftZ*c,V=n.baseScale*(.45+Math.sin(c*Math.PI)*.85),e=Math.max(Math.max(0,(c-.55)/.45),S)*.98;e<.96?this._setCloudInstance(o,d,m,T,c*2,n.seed,c*1.4,V,V,V,.12*(1-c),e,n.seed,0):this._hideCloudInstance(o)}else this._hideCloudInstance(o)}this.cloudInstanced.instanceMatrix.needsUpdate=!0,this.cloudParamsAttr.needsUpdate=!0;const y=a>3.75?Math.min(1,(a-3.75)/1):0,u=l>=0?Math.exp(-l*.65):0;for(let i=0;i<this.slabCount;i++){const o=this.slabSeeds[i],n=l-o.delay;if(n>0&&y<.99){const c=Math.min(1,n/.14),m=c<1?1+Math.sin(c*Math.PI)*.24:1,d=y*y*2.6,T=1-y*.82,V=Math.cos(o.ang)*o.radius,e=Math.sin(o.ang)*o.radius,f=-.35+c*.35-d;this._pos.set(V,f,e),this._euler.set(0,-o.ang+Math.PI*.5,0,"YXZ"),this._euler.x=-o.tilt*c,this._quat.setFromEuler(this._euler),this._scale.set(o.sx*T,o.sy*c*m*T,o.sz*T),this._mat4.compose(this._pos,this._quat,this._scale),this.slabInstanced.setMatrixAt(i,this._mat4),this.slabHeatArray[i]=u}else this.slabInstanced.setMatrixAt(i,this._zeroMat),this.slabHeatArray[i]=0}this.slabInstanced.instanceMatrix.needsUpdate=!0,this.slabHeatAttr.needsUpdate=!0;for(let i=0;i<this.debrisCount;i++){const o=this.debrisSeeds[i],n=l-o.delay,c=o.tLand+1.15;if(n>0&&n<c){let m,d,T=1;if(n<o.tLand){const e=n/o.tLand,f=4*e*(1-e),h=o.vY*o.vY/(2*o.g);m=Math.max(.15,h*Math.pow(f,.86)),d=o.r0+o.rSpeed*n}else{const e=n-o.tLand,f=.55;if(e<f){const h=e/f;m=.16+Math.sin(h*Math.PI)*(o.vY*.14),d=o.r0+o.rSpeed*o.tLand+o.rSpeed*.35*e,T=.55}else m=.16,d=o.r0+o.rSpeed*o.tLand+o.rSpeed*.35*f,T=0}const V=n>c-.38?Math.max(.001,(c-n)/.38):1;this._pos.set(Math.cos(o.ang)*d,m,Math.sin(o.ang)*d),this._euler.set(n*o.spinX*T,n*o.spinY*T,n*o.spinZ*T),this._quat.setFromEuler(this._euler),this._scale.setScalar(o.scale*V),this._mat4.compose(this._pos,this._quat,this._scale),this.debrisInstanced.setMatrixAt(i,this._mat4),this.debrisHeatArray[i]=Math.max(0,1-n*.9)}else this.debrisInstanced.setMatrixAt(i,this._zeroMat),this.debrisHeatArray[i]=0}this.debrisInstanced.instanceMatrix.needsUpdate=!0,this.debrisHeatAttr.needsUpdate=!0;for(let i=0;i<this.starCount;i++){const o=this.starSeeds[i],n=l-o.delay;if(n>0&&n<o.life){const c=n/o.life,m=Math.sin(c*Math.PI),d=o.rStart+(o.rEnd-o.rStart)*(1-Math.pow(1-c,2.4)),T=o.yStart+(o.yEnd-o.yStart)*(1-Math.pow(1-c,2));this._pos.set(Math.cos(o.ang)*d,T,Math.sin(o.ang)*d),this._euler.set(0,-o.ang+Math.PI*.5,o.rotZ+c*.6),this._quat.setFromEuler(this._euler);const V=o.scale*Math.pow(m,.72);this._scale.setScalar(Math.max(.001,V)),this._mat4.compose(this._pos,this._quat,this._scale),this.starInstanced.setMatrixAt(i,this._mat4),this.starFlashArray[i]=m}else this.starInstanced.setMatrixAt(i,this._zeroMat),this.starFlashArray[i]=0}this.starInstanced.instanceMatrix.needsUpdate=!0,this.starFlashAttr.needsUpdate=!0;for(let i=0;i<this.spikeCount;i++){const o=this.spikeSeeds[i],n=l-o.delay;if(n>0&&n<o.life){const c=n/o.life,m=1-Math.pow(1-c,3),d=Math.max(.001,1-Math.pow(c,1.8));this._pos.copy(o.dir).multiplyScalar(1.2+m*3.8),this._quat.setFromUnitVectors(this._up,o.dir),this._scale.set(o.width*d,o.maxLen*(.4+m*.9)*d,o.width*d),this._mat4.compose(this._pos,this._quat,this._scale),this.spikeInstanced.setMatrixAt(i,this._mat4),this.spikeFlashArray[i]=1-c}else this.spikeInstanced.setMatrixAt(i,this._zeroMat),this.spikeFlashArray[i]=0}this.spikeInstanced.instanceMatrix.needsUpdate=!0,this.spikeFlashAttr.needsUpdate=!0;for(let i=0;i<48;i++){const o=this.suctionSeeds[i];if(a>=.78&&a<A){const n=(a-.78)/.22,c=(n*1.45+o.phase)%1,m=o.dist*(1-c);this._pos.copy(o.dir).multiplyScalar(m),this._pos.y+=.3,this._dir.copy(o.dir).negate();const d=Math.sin(c*Math.PI)*n*.78;this._setAccentInstance(i,this._pos,this._dir,.55,o.len*(.6+n*.9),d,1,.78,.45)}else this._setAccentInstance(i,this._pos,this._up,0,0,0,0,0,0)}for(let i=0;i<40;i++){const o=48+i,n=this.speedLineSeeds[i];if(a<A){const c=a/A,m=Math.pow(c,2.05),d=this._pos.lerpVectors(this.startPos,this.targetPos,m),T=(a*5.2*n.speed+n.offset)%12-6,V=Math.cos(n.ang)*n.rad,e=Math.sin(n.ang)*n.rad;d.x+=V-this.flightDir.x*T,d.y+=e*.4-this.flightDir.y*T,d.z+=e-this.flightDir.z*T;const f=Math.min(1,a/.15)*.52;this._setAccentInstance(o,d,this.flightDir,.42,n.len,f,1,.74,.36)}else this._setAccentInstance(o,this._pos,this._up,0,0,0,0,0,0)}const p=a>4?Math.max(0,1-(a-4)/.78):1;for(let i=0;i<90;i++){const o=88+i,n=this.emberSeeds[i];if(l>=0&&p>.01){const c=(l*.48+n.phase)%1,m=n.ang+c*n.swirl*3,d=n.r0*(.85+c*.35),T=.25+c*n.riseSpeed*3.2;this._pos.set(Math.cos(m)*d,T,Math.sin(m)*d),this._dir.set(-Math.sin(m)*.25,1,Math.cos(m)*.25).normalize();const V=Math.sin(c*Math.PI)*p*.85;n.isHot?this._setAccentInstance(o,this._pos,this._dir,n.size*5,n.size*2.2,V,1,.85,.42):this._setAccentInstance(o,this._pos,this._dir,n.size*4.5,n.size*1.9,V,.98,.42,.16)}else this._setAccentInstance(o,this._pos,this._up,0,0,0,0,0,0)}this.accentInstanced.instanceMatrix.needsUpdate=!0,this.accentAlphaAttr.needsUpdate=!0,this.accentColorAttr.needsUpdate=!0}dispose(){if(this._textures){this.root.removeFromParent(),this.root.traverse(a=>{a.isInstancedMesh&&a.dispose()}),this.root.clear();for(const a of this._geometries)a.dispose();for(const a of this._materials)a.dispose();gt(),this._geometries.length=0,this._materials.length=0,this._textures=null}}};const Rt=a=>typeof a=="number"&&Number.isFinite(a)?t.MathUtils.clamp(a,.25,2):1;function Y(a={}){return{size:Rt(a.size),speed:Rt(a.speed)}}function ee(a,A={}){const l=new t.Group;l.name=a.id;const{duration:s,maxParticles:g}=St,D={start:.2,end:2,...a.lifecycle};let S=Y(A),y=null,u=0,p=!1;l.scale.setScalar(S.size);function i(n){if(p||!Number.isFinite(n))return;const c=t.MathUtils.clamp(n,0,s);c>0&&c<s?(y??=new kt(l),y.seek(c),y.root.visible=!0):y&&(y.root.visible=!1),u=c,l.visible=u<s}function o(n,c,m=l.parent?.isScene?l.parent:void 0){}return{group:l,lifecycle:D,duration:s,particleCount:g,get settings(){return S},get elapsed(){return u},get phase(){return this.finished?"finished":u<D.start?"starting":u>=s-D.end?"ending":"active"},get finished(){return p||u>=s},seek:i,prewarm:o,update(n){!this.finished&&Number.isFinite(n)&&n>0&&i(u+n*S.speed)},reset(){i(0)},setOptions(n={}){p||(S=Y({...S,...n}),l.scale.setScalar(S.size))},dispose(){p||(p=!0,l.visible=!1,l.removeFromParent(),y?.dispose(),y=null)}}}return Ne.METEOR_STRIKE=St,Ne.MeteorStrikeVFX=kt,Ne.createMeteorStrikeEffect=ee,Ne.normalizeMeteorStrikeOptions=Y,Ne})({},fa),ha=Pt.METEOR_STRIKE,ga=Pt.MeteorStrikeVFX,ua=Pt.createMeteorStrikeEffect,xa=Pt.normalizeMeteorStrikeOptions,da={size:1,speed:1};function ma(Ne={}){return ua({id:"meteor-strike",lifecycle:{start:.2,end:2}},{...da,...Ne})}var pa={venom:ta,charged:ia,shockwave:sa,ice:va,meteor:ma};export{pa as VFXLIB};
