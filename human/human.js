// 真人比例 3D 示范：MakeHuman 人物（CC0），关键姿势 + 反向运动学
window.HM=(()=>{
const T=window.THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),va=a=>V(a[0],a[1],a[2]),Q=()=>new T.Quaternion(),D=Math.PI/180;
const lerp=(a,b,k)=>typeof a==='number'?a+(b-a)*k:Array.isArray(a)?a.map((x,i)=>lerp(x,b[i],k)):a&&typeof a==='object'?Object.fromEntries(Object.keys(a).map(n=>[n,n in b?lerp(a[n],b[n],k):a[n]])):a;
// ---- 姿势 ----  x 左  y 上  z 前，单位米
const FT=(x=.1,z=0,o={})=>({f:[x,.064,z],p:0,t:0,y:8,k:[.12,0,1],...o});
const mx=v=>[-v[0],v[1],v[2]],mL=l=>({...l,f:mx(l.f),y:-l.y,k:mx(l.k)}),mA=a=>Object.fromEntries(Object.entries(a).map(([k,v])=>[k,Array.isArray(v)?mx(v):v]));
const REST={u:[.14,-1,.02],v:[.1,-1,.14],e:[.25,0,-1]};
function P(o){const p={h:[0,.832,0],r:[0,0,0],s:[0,0,0],n:[0,0,0],...o};p.L=o.L||FT();p.R=o.R||mL(o.L&&!o.R?o.L:FT());p.a=o.a||REST;p.b=o.b||mA(p.a);return p}
const mir=p=>({...p,h:mx(p.h),r:[p.r[0],-p.r[1],-p.r[2]],s:[p.s[0],-p.s[1],-p.s[2]],n:[p.n[0],-p.n[1],-p.n[2]],L:mL(p.R),R:mL(p.L),a:mA(p.b),b:mA(p.a)});
const FLAT={d:[.05,0,1],w:[0,-1,0]},SH=.37,HJ=.041,TH=.353,SN=.39,ARM=.432;
function plank(sy,o={}){const ay=.145,z0=-.62,D1=SH+HJ+TH+SN-.006,pz=z0+Math.sqrt(D1*D1-(sy-ay)**2);return P({h:[0,sy,pz],at:1,r:[90-Math.asin((sy-ay)/D1)/D,0,0],n:[-18,0,0],L:{f:[.085,ay,z0],p:72,t:0,y:0,k:[0,-1,.2]},...o})}
const PZ=plank(.455).h[2],hand=(x,z,e=[.6,.1,-1])=>({h:[x,.041,z],e,...FLAT});
const kp=(sy,o)=>{const D1=SH+HJ+TH-.004,ky=.062;return P({h:[0,sy,Math.sqrt(D1*D1-(sy-ky)**2)],at:1,r:[90-Math.asin((sy-ky)/D1)/D,0,0],n:[-18,0,0],L:{f:[.09,.25,-.33],p:140,t:140,y:0,k:[0,-1,.1]},a:o})};
const KZ=kp(.455,hand(.2,0)).h[2];
const knl=(z=-.41,x=.09)=>({f:[x,.066,z],p:168,t:172,y:0,k:[0,-1,.15]});
const EAR={g:[.125,.075,-.005],e:[1,-.05,.25],d:[-.45,.55,-.75],w:[-1,-.1,-.1]};
const HIPS={u:[.62,-.75,-.38],v:[-.62,-.42,.5],e:[1,0,-1]};
const run=(ky,kz,hy)=>P({h:[0,hy,0],r:[4,0,0],L:{f:[.085,ky,kz],p:18,t:18,y:3,k:[.05,.2,1]},R:mL(FT(.085,0,{f:[.085,.07,0],p:hy>.835?12:0})),a:{u:[.12,-.9,-.45],v:[.05,-.25,1],e:[.1,0,-1]},b:{u:[-.12,-.8,.5],v:[.12,.5,.85],e:[-.1,-1,-.3]}});
const S0=P({}),UPA={u:[.24,1,.22],v:[.1,1,.1],e:[.6,0,-1]};
const QUAD=o=>P({h:[0,.432,-.02],r:[82,0,0],n:[-22,0,0],L:knl(),a:hand(.16,.36,[.2,0,-1]),...o});
const SUP=o=>P({h:[0,.1,0],r:[-90,0,0],L:FT(.1,.40,{k:[.05,1,.2]}),a:{u:[.35,-.12,1],v:[.12,-.02,1],e:[1,.2,0],...FLAT},...o});
const LUN=P({h:[0,.5,.37],r:[6,0,0],L:FT(.1,.76,{y:0}),R:mL({f:[.09,.135,0],p:62,t:0,y:0,k:[0,-1,.6]}),a:HIPS});
const SQ=o=>P({h:[0,.49,-.2],r:[36,0,0],s:[-4,0,0],n:[-16,0,0],L:FT(.15,0,{y:16,k:[.4,0,1]}),a:{u:[.12,.02,1],v:[-.05,.02,1],e:[.6,-.8,0],d:[0,0,1],w:[0,-1,0]},...o});
const ST2=P({L:FT(.15,0,{y:16}),h:[0,.826,0],a:{u:[.14,-1,.25],v:[.02,-1,.4],e:[.6,-.8,-.5],d:[0,-1,.3],w:[-.3,0,-1]}});
const circ=[[0,.2],[.2,0],[0,-.2],[-.2,0]].map(([y,z])=>P({a:{u:[1,y,z],v:[1,y*1.1,z*1.1],e:[0,-.3,-1]}}));
const DB=SUP({L:{f:[.09,.47,.42],p:-60,t:-60,y:0,k:[0,1,.1]},a:{u:[.06,1,.02],v:[.02,1,.02],e:[1,0,0]}});
const DOWN=P({h:[0,.33,-.12],r:[62,0,0],s:[28,0,0],n:[-15,0,0],L:FT(.15,0,{f:[.15,.095,0],p:22,k:[.45,0,1]}),a:hand(.12,.36,[.8,0,-1])});
const POSE={
circle:{f:1,k:circ,lin:1},
jack:{f:1,p:[S0,P({h:[0,.79,0],L:FT(.34,0,{y:14,k:[.4,0,1]}),a:{u:[.62,1,.05],v:[.12,1,0],e:[.8,0,-1]}})],hop:.05},
high:{k:[run(.43,.2,.84),P({h:[0,.838,0],r:[4,0,0],a:{u:[.12,-1,0],v:[.05,.1,1],e:[0,0,-1]}}),mir(run(.43,.2,.84)),P({h:[0,.838,0],r:[4,0,0],a:{u:[.12,-1,0],v:[.05,.1,1],e:[0,0,-1]}})]},
march:{k:[run(.3,.16,.832),P({a:{u:[.12,-1,0],v:[.05,-.2,1],e:[0,0,-1]}}),mir(run(.3,.16,.832)),P({a:{u:[.12,-1,0],v:[.05,-.2,1],e:[0,0,-1]}})]},
rope:{f:1,p:[P({h:[0,.805,0],a:{u:[.28,-1,-.12],v:[.6,-.5,.7],e:[0,0,-1]}}),P({h:[0,.905,0],L:FT(.09,0,{f:[.09,.165,0],p:32,t:32}),a:{u:[.28,-1,-.08],v:[.6,-.3,.75],e:[0,0,-1]}})]},
mountain:{p:[plank(.455,{a:hand(.17,PZ,[.2,0,-1]),L:{f:[.075,.2,-.02],p:62,t:40,y:0,k:[0,-.4,1]},R:mL(plank(.455).L)}),0]},
burpee:{q:1,k:[S0,DOWN,plank(.455,{a:hand(.17,PZ,[.2,0,-1])}),DOWN,P({h:[0,.98,0],L:FT(.1,0,{f:[.1,.215,-.02],p:40,t:40}),a:UPA})],sh:PZ-.36},
squat:{p:[ST2,SQ()]},
lunge:{p:[P({a:HIPS}),LUN],lift:.07},
pushup:{p:[plank(.455,{a:hand(.24,PZ,[.9,.2,-1])}),plank(.215,{a:hand(.24,PZ,[.9,.2,-1])})]},
kneepush:{p:[kp(.455,hand(.24,KZ,[.9,.2,-1])),kp(.215,hand(.24,KZ,[.9,.2,-1]))]},
bridge:{p:[SUP({h:[0,.1,-.37],at:1}),SUP({h:[0,.1,-.37],at:1,r:[-124,0,0],n:[30,0,0]})]},
wall:{p:[P({h:[0,.485,0],L:FT(.1,.36),a:{u:[.18,-1,.3],v:[-.14,-.42,1],e:[1,0,-.6],d:[0,-.15,1],w:[0,-1,0]}}),P({h:[0,.48,0],s:[-2,0,0],L:FT(.1,.36),a:{u:[.18,-1,.3],v:[-.14,-.42,1],e:[1,0,-.6],d:[0,-.15,1],w:[0,-1,0]}})],wall:-.115},
plank:{p:[.302,.309].map(y=>plank(y,{a:{u:[.1,-1,.02],v:[-.12,-.04,1],e:[.1,0,-1],d:[0,0,1],w:[0,-1,0]}}))},
crunch:{p:[SUP({a:EAR,n:[8,0,0]}),SUP({a:EAR,s:[48,0,0],n:[22,0,0]})]},
birddog:{p:[QUAD(),QUAD({R:mL({f:[.09,.44,-.77],p:150,t:150,y:0,k:[0,-1,.1]}),a:{h:[.16,.49,.79],e:[.5,-1,0],d:[0,.05,1],w:[-.8,-.5,0]}})]},
deadbug:{p:[DB,{...DB,R:mL({f:[.09,.15,.77],p:-62,t:-62,y:0,k:[0,1,.1]}),a:{u:[.12,.3,-1],v:[.02,.2,-1],e:[1,0,0]}}]},
superman:{p:[P({h:[0,.115,0],r:[90,0,0],n:[-12,0,0],L:{f:[.1,.075,-.775],p:160,t:165,y:0,k:[0,-1,0]},a:{u:[.38,-.12,1],v:[.05,-.04,1],e:[1,0,0],...FLAT}}),P({h:[0,.115,0],r:[84,0,0],s:[-34,0,0],n:[-14,0,0],L:{f:[.1,.27,-.745],p:155,t:158,y:0,k:[0,-1,0]},a:{u:[.38,.3,1],v:[.05,.36,1],e:[1,0,0],...FLAT}})]},
catcow:{p:[QUAD({r:[93,0,0],s:[-26,0,0],n:[-30,0,0]}),QUAD({h:[0,.435,-.02],r:[62,0,0],s:[58,0,0],n:[38,0,0]})]},
child:{p:[0,2].map(d=>P({h:[0,.25,-.30],r:[78,0,0],s:[24+d,0,0],n:[6,0,0],L:{f:[.1,.07,-.4],p:172,t:174,y:0,k:[.35,-.4,1]},a:hand(.17,.44,[.6,.4,0])}))},
fold:{p:[P({a:{u:[.16,1,.3],v:[.04,1,.2],e:[.6,0,-1]}}),P({h:[0,.825,-.09],r:[82,0,0],s:[56,0,0],n:[18,0,0],a:{u:[.1,-1,.3],v:[0,-1,.15],e:[.5,0,-1]}})]},
side:{f:1,p:[P({a:{u:[.22,1,.02],v:[-.08,1,0],e:[1,0,-.3],c:1}}),P({h:[-.04,.83,0],r:[0,4,0],s:[0,34,0],n:[0,8,0],a:{u:[.22,1,.02],v:[-.08,1,0],e:[1,0,-.3],c:1}})]},
stepjack:{f:1,p:[S0,P({h:[-.06,.82,0],L:FT(.36,0,{f:[.36,.085,0],p:18,y:14}),a:{u:[1,.45,.05],v:[.35,1,0],e:[.5,-1,0]}})]},
kneeelbow:{p:[P({a:EAR}),P({h:[0,.832,0],r:[0,0,0],s:[34,0,30],n:[8,0,0],L:{f:[.05,.47,.15],p:20,t:20,y:0,k:[-.1,.3,1]},R:mL(FT(.07)),a:EAR})]},
quadst:{p:[0,.03].map(d=>P({h:[0,.832,0],L:{f:[.095,.545+d,-.225-d],p:142,t:142,y:0,k:[0,-1,.25]},R:mL(FT(.05)),a:{h:[.115,.615+d,-.24-d],e:[.5,0,-1],d:[-.1,-1,-.2],w:[-.3,0,1]},b:{u:[-1,-.12,.15],v:[-1,.1,.25],e:[0,-1,-.3]}}))},
hipst:{p:[0,.07].map(d=>P({h:[0,.45-d*.3,d-.02],r:[2,0,0],L:FT(.1,.33,{y:0}),R:mL({f:[.09,.068,-.53],p:168,t:172,y:0,k:[0,-1,.2]}),a:{h:[.075,.5,.27],e:[1,-.2,-.4],d:[-.35,-.2,1],w:[0,-1,.1]}}))}};
POSE.mountain.p[1]=mir(POSE.mountain.p[0]);
// ---- 骨架求解 ----
let B,rest,data,parts=[],group;const RP={};
const frame=(d,r)=>{const y=d.clone().normalize(),z=r.clone().addScaledVector(y,-r.dot(y));if(z.lengthSq()<1e-8)z.set(y.y,-y.x,0).addScaledVector(y,0);z.normalize();const x=V().crossVectors(y,z);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))};
const eul=(a,s,t)=>Q().setFromEuler(new T.Euler(a*D,t*D,-s*D,'YXZ'));
function initRest(){const p=n=>RP[n],r=rest={};
  for(const s of['Left','Right']){const S=p(s+'Arm'),E=p(s+'ForeArm'),H=p(s+'Hand'),pole=E.clone().sub(S.clone().add(H).multiplyScalar(.5)),fd=p(s+'HandMiddle1').clone().sub(H),n=V().crossVectors(p(s+'HandIndex1').clone().sub(H),p(s+'HandPinky1').clone().sub(H));if(n.y>0)n.negate();
    r[s]={up:frame(E.clone().sub(S),pole).invert(),fo:frame(H.clone().sub(E),pole).invert(),ha:frame(fd,n).invert(),lu:E.distanceTo(S),lf:H.distanceTo(E),ax:H.clone().sub(E).normalize(),curl:V().crossVectors(fd.clone().normalize(),n.clone().normalize()).normalize(),
      th:frame(p(s+'Leg').clone().sub(p(s+'UpLeg')),V(0,0,1)).invert(),sn:frame(p(s+'Foot').clone().sub(p(s+'Leg')),V(0,0,1)).invert(),lt:p(s+'Leg').distanceTo(p(s+'UpLeg')),ls:p(s+'Foot').distanceTo(p(s+'Leg'))}}}
const off=(a,b)=>RP[b].clone().sub(RP[a]);
function ik(A,C,l1,l2,pole){const d=C.clone().sub(A),L=Math.min(d.length(),(l1+l2)*.9995);d.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),n=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();return [A.clone().addScaledVector(d,x).addScaledVector(n,h),A.clone().addScaledVector(d,L),n]}
function solve(p){const W={},r=eul(p.r[0],p.r[1],p.r[2]);W.Hips=r;
  const f=[.3,.35,.35];let q=r.clone();['Spine','Spine1','Spine2'].forEach((n,i)=>{q=q.clone().multiply(eul(p.s[0]*f[i],p.s[1]*f[i],p.s[2]*f[i]));W[n]=q});
  W.Neck=q.clone().multiply(eul(p.n[0]*.5,p.n[1]*.5,p.n[2]*.5));W.Head=W.Neck.clone().multiply(eul(p.n[0]*.5,p.n[1]*.5,p.n[2]*.5));
  const pos={Hips:V()},put=(n,par)=>pos[n]=pos[par].clone().add(off(par,n).applyQuaternion(W[par]));put('Spine','Hips');put('Spine1','Spine');put('Spine2','Spine1');put('Neck','Spine2');put('Head','Neck');
  let root=va(p.h);if(p.at){const m=RP.LeftArm.clone().add(RP.RightArm).multiplyScalar(.5).sub(RP.Spine2).applyQuaternion(W.Spine2).add(pos.Spine2);root.sub(m)}
  for(const n in pos)pos[n].add(root);
  const chest=W.Spine2;
  for(let [s,a,sg] of [['Left',p.a,1],['Right',p.b,-1]]){const R=rest[s];if(a.g){const hr=v=>va(v).applyQuaternion(W.Head).toArray();a={h:va(a.g).applyQuaternion(W.Head).add(pos.Head).toArray(),e:va(a.e).applyQuaternion(chest).toArray(),d:hr(a.d),w:hr(a.w)}}const c=v=>{const x=va(v);return a.c?x.applyQuaternion(chest):x};
    put(s+'Shoulder','Spine2');const S0=pos[s+'Shoulder'].clone().add(off(s+'Shoulder',s+'Arm').applyQuaternion(chest));
    const dir=(a.h?va(a.h).sub(S0):c(a.u)).normalize().applyQuaternion(chest.clone().invert());
    const lift=Math.max(0,Math.min(1,(dir.y+.25)/1.25))*26,pro=Math.max(-8,Math.min(14,dir.z*14));
    W[s+'Shoulder']=chest.clone().multiply(Q().setFromEuler(new T.Euler(0,-sg*pro*D,sg*lift*D)));
    const S=put(s+'Arm',s+'Shoulder');let E,H,n=c(a.e);
    if(a.h)[E,H,n]=ik(S,va(a.h),R.lu,R.lf,n);else{const u=c(a.u).normalize(),v=c(a.v).normalize();E=S.clone().addScaledVector(u,R.lu);H=E.clone().addScaledVector(v,R.lf);const m=u.clone().sub(v),k=Math.min(1,Math.max(0,(m.length()-.12)/.3));n=n.normalize().multiplyScalar(1-k).addScaledVector(m.normalize(),k)}
    pos[s+'ForeArm']=E;pos[s+'Hand']=H;W[s+'Arm']=frame(E.clone().sub(S),n).multiply(R.up);let fw=frame(H.clone().sub(E),n).multiply(R.fo);
    if(a.d){const hq=frame(va(a.d),va(a.w)).multiply(R.ha),l=fw.clone().invert().multiply(hq),d=l.x*R.ax.x+l.y*R.ax.y+l.z*R.ax.z;let an=2*Math.atan2(d,l.w);if(an>Math.PI)an-=2*Math.PI;if(an<-Math.PI)an+=2*Math.PI;fw.multiply(Q().setFromAxisAngle(R.ax,an*.55));W[s+'Hand']=hq}else W[s+'Hand']=fw.clone();
    W[s+'ForeArm']=fw;const cu=a.d?0:.28;for(const g of['Index','Middle','Ring','Pinky']){let w=W[s+'Hand'];for(let i=1;i<4;i++){w=w.clone().multiply(Q().setFromAxisAngle(R.curl,(a.d?-.02:cu)*(i>1?1.3:.8)));W[s+'Hand'+g+i]=w}}}
  for(const [s,l] of [['Left',p.L],['Right',p.R]]){const R=rest[s],H=put(s+'UpLeg','Hips'),[K,F,n]=ik(H,va(l.f),R.lt,R.ls,va(l.k));pos[s+'Leg']=K;pos[s+'Foot']=F;
    W[s+'UpLeg']=frame(K.clone().sub(H),n).multiply(R.th);W[s+'Leg']=frame(F.clone().sub(K),n).multiply(R.sn);W[s+'Foot']=eul(l.p,0,l.y);W[s+'ToeBase']=eul(l.t,0,l.y)}
  return {root,W}}
function apply(s){for(const n in B){const b=B[n];if(b.parent&&b.parent.isBone){const pw=s.W[b.parent.name]||b.parent.wq,w=s.W[n]||pw;b.wq=w;b.quaternion.copy(pw).invert().multiply(w)}else{b.wq=s.W[n];b.quaternion.copy(s.W[n])}}B.Hips.position.copy(s.root)}
const ease=x=>(1-Math.cos(x*Math.PI))/2;
function sample(id,u,flip){const e=POSE[id];
  if(e.k){const n=e.k.length,v=u*n,i=((Math.floor(v)%n)+n)%n,x=v-Math.floor(v),A=e.k[i],C=e.k[(i+1)%n],k=e.lin?x:ease(x);
    if(!e.q)return solve(lerp(A,C,k));const a=solve(A),b=solve(C),W={};const sh=j=>j===2?-e.sh:0;a.root.z+=sh(i);b.root.z+=sh((i+1)%n);for(const m in a.W)W[m]=a.W[m].clone().slerp(b.W[m],k);return {root:a.root.lerp(b.root,k),W}}
  const k=(1-Math.cos(u*Math.PI*2))/2;let p=lerp(e.p[0],e.p[1],k);const h=Math.sin(k*Math.PI);if(e.hop){p.h[1]+=e.hop*h;for(const l of[p.L,p.R]){l.f[1]+=e.hop*h;l.p+=22*h;l.t+=22*h}}if(e.lift)p.L.f[1]+=e.lift*h;
  return solve(flip?mir(p):p)}
// ---- 部位着色 ----
const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
function regions(p,n,w){const [x,y,z]=p,ax=Math.abs(x),arm=w.arm,leg=w.leg,tr=Math.max(0,1-arm-leg),fr=sm(-.25,.35,n[2]),bk=1-fr;return {
  chest:tr*fr*sm(1.05,1.09,y)*(1-sm(1.2,1.24,y))*(1-sm(.14,.17,ax)),core:tr*sm(-.55,.1,n[2])*sm(.84,.88,y)*(1-sm(1.03,1.07,y)),back:tr*bk*sm(.93,.99,y)*(1-sm(1.24,1.28,y)),
  shoulder:sm(.10,.135,ax)*sm(1.12,1.15,y+(ax-.15)*.6)*(1-sm(.205,.235,ax)),arms:arm*sm(.19,.22,ax)*(1-w.hand),
  glute:bk*sm(.70,.74,y)*(1-sm(.88,.92,y))*(1-arm),quad:leg*fr*sm(.47,.53,y)*(1-sm(.76,.81,y)),ham:leg*bk*sm(.47,.53,y)*(1-sm(.68,.73,y)),calf:leg*sm(.17,.22,y)*(1-sm(.41,.45,y))*(1-sm(.1,.7,n[2])*.75)}}
const dec=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<u.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
const pulse={value:0};
async function build(base,tex){
  data=await (await fetch(base+'human.json')).json();group=new T.Group();B={};const list=data.bones.map(([n,p,h])=>{const b=new T.Bone();b.name=n;RP[n]=va(h);B[n]=b;return b});
  data.bones.forEach(([n,p,h],i)=>{if(p>=0){list[p].add(list[i]);list[i].position.copy(RP[n]).sub(RP[data.bones[p][0]])}else{list[i].position.copy(RP[n]);group.add(list[i])}});initRest();group.updateMatrixWorld(true);const sk=new T.Skeleton(list);
  const L=new T.TextureLoader(),tx=Object.fromEntries(await Promise.all(['skin','cloth','hair','shoe','eyes','brow','lash'].map(async n=>{const t=await L.loadAsync(base+tex+n+'.webp');t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return [n,t]})));
  const names=data.bones.map(b=>b[0]);
  for(const q of data.parts){const g=new T.BufferGeometry(),P0=dec(q.P,Uint16Array),n=P0.length/3,P1=new Float32Array(n*3);for(let i=0;i<n*3;i++)P1[i]=P0[i]*q.sc[i%3]+q.lo[i%3];
    const N=dec(q.N,Int8Array),J=dec(q.J,Uint8Array),W=dec(q.W,Uint8Array);g.setAttribute('position',new T.BufferAttribute(P1,3));g.setAttribute('normal',new T.BufferAttribute(N,3,true));g.setAttribute('uv',new T.BufferAttribute(dec(q.U,Uint16Array),2,true));g.setAttribute('skinIndex',new T.BufferAttribute(J,4));g.setAttribute('skinWeight',new T.BufferAttribute(W,4,true));g.setIndex(new T.BufferAttribute(dec(q.I,Uint16Array),1));
    const m=new T.MeshStandardMaterial({map:tx[q.m],roughness:{skin:.6,cloth:.82,hair:.5,shoe:.7,eyes:.18,brow:.9,lash:.9}[q.m]});let reg=null;
    if(q.m==='hair'){m.alphaTest=.42;m.side=T.DoubleSide;m.color.set('#6e5241')}else if(q.m==='brow'||q.m==='lash'){m.transparent=true;m.depthWrite=false;m.color.set('#2c201a');if(q.m==='lash')m.side=T.DoubleSide}else if(q.m==='cloth')m.side=T.DoubleSide;
    if(q.m==='skin'||q.m==='cloth'){reg=[];for(let i=0;i<n;i++){const w={arm:0,leg:0,hand:0};for(let k=0;k<4;k++){const b=names[J[i*4+k]],v=W[i*4+k]/255;if(/Arm|Hand/.test(b))w.arm+=v;if(/Hand/.test(b))w.hand+=v;if(/Leg|Foot|Toe/.test(b))w.leg+=v}if(P1[i*3+1]<.84&&w.arm<.1)w.leg=Math.max(w.leg,1-sm(.76,.84,P1[i*3+1]));reg.push(regions([P1[i*3],P1[i*3+1],P1[i*3+2]],[N[i*3]/127,N[i*3+1]/127,N[i*3+2]/127],w))}
      g.setAttribute('hl',new T.BufferAttribute(new Float32Array(n*2),2));m.onBeforeCompile=s=>{s.uniforms.pu=pulse;s.vertexShader='attribute vec2 hl;varying vec2 vHl;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvHl=hl;');s.fragmentShader='uniform float pu;varying vec2 vHl;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{float l=dot(diffuseColor.rgb,vec3(.35,.5,.15));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.27,.0)*(.5+.34*l),vHl.y*.86);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.02,.01)*(.55+.3*l),vHl.x*(.8+.12*pu));}')}}
    const o=new T.SkinnedMesh(g,m);o.frustumCulled=false;o.castShadow=q.m!=='lash'&&q.m!=='brow';o.bind(sk,new T.Matrix4());if(q.m==='lash')o.renderOrder=2;group.add(o);parts.push({o,reg,m:q.m})}
  return group}
function paint(e,on){for(const p of parts)if(p.reg){const a=p.o.geometry.attributes.hl;p.reg.forEach((r,i)=>{let x=0,y=0;if(on){for(const k of e.m)x=Math.max(x,r[k]||0);for(const k of e.s)y=Math.max(y,r[k]||0)}a.array[i*2]=x;a.array[i*2+1]=y});a.needsUpdate=true}}
// ---- 画面 ----
let r,sc,cam,mat,wall,cur=null,fr=null,yaw=0,pit=0,moved=0,box=null,ro;const v3=V();
const FLOOR=new Set(['mountain','burpee','pushup','kneepush','bridge','plank','crunch','birddog','deadbug','superman','catcow','child','hipst']);
function setup(shadow=true){r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:!shadow});r.setPixelRatio(shadow?Math.min(devicePixelRatio||1,2):1);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.shadowMap.enabled=shadow;r.shadowMap.type=T.PCFSoftShadowMap;
  sc=new T.Scene();cam=new T.PerspectiveCamera(24,1,.1,40);sc.add(new T.HemisphereLight(0xffffff,0xcbbfae,1.9));const k=new T.DirectionalLight(0xfff4e6,2.6);k.position.set(-1.6,4,2.4);k.castShadow=true;k.shadow.mapSize.set(1024,1024);k.shadow.bias=-.0006;k.shadow.normalBias=.02;Object.assign(k.shadow.camera,{left:-1.6,right:1.6,top:1.8,bottom:-1.6,near:.5,far:8});sc.add(k);const e=new T.DirectionalLight(0xd8e6ff,1.2);e.position.set(2,2,-3);sc.add(e);
  const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');x.fillStyle='#7fc4b4';x.beginPath();x.roundRect(0,0,128,256,12);x.fill();x.strokeStyle='#a5dccf';x.lineWidth=3;x.strokeRect(9,9,110,238);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  mat=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.95}));mat.rotation.x=-Math.PI/2;mat.position.y=-.016;sc.add(mat);const sh=new T.Mesh(new T.PlaneGeometry(6,6),new T.ShadowMaterial({opacity:.2}));sh.rotation.x=-Math.PI/2;sh.position.y=-.014;sh.receiveShadow=true;sh.material.depthWrite=false;sh.renderOrder=-1;mat.renderOrder=-2;sc.add(sh);
  wall=new T.Mesh(new T.BoxGeometry(1.3,1.45,.03),new T.MeshStandardMaterial({color:0xe9dcc6,roughness:1}));wall.position.set(0,.71,-.13);wall.receiveShadow=true;sc.add(wall);sc.add(group);
  ro=new ResizeObserver(size);const el=r.domElement;let d=null;el.style.cssText='position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y';
  el.addEventListener('pointerdown',e=>{d=[e.clientX,e.clientY];moved=0});addEventListener('pointermove',e=>{if(!d)return;const X=e.clientX-d[0],Y=e.clientY-d[1];moved+=Math.abs(X)+Math.abs(Y);yaw-=X*.011;pit=Math.max(-.05,Math.min(1.1,pit+Y*.005));d=[e.clientX,e.clientY]});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>d=null);el.addEventListener('dblclick',home)}
const home=()=>{yaw=(POSE[cur].f?0:-56)*D;pit=.13};
function size(){if(!box)return;const w=box.clientWidth,h=box.clientHeight;if(w&&h){r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}}
function show(e,hl){cur=e.id;paint(e,hl);home();const lo=[9,9,9],hi=[-9,-9,-9];
  for(let i=0;i<12;i++)for(const f of e.alt||e.uni?[0,1]:[0]){apply(sample(cur,i/12,f));group.updateMatrixWorld(true);for(const n of['Head','LeftHandMiddle3','RightHandMiddle3','LeftToeBase','RightToeBase','LeftFoot','RightFoot','LeftLeg','RightLeg','Hips','Spine2','LeftForeArm','RightForeArm']){B[n].getWorldPosition(v3).toArray().forEach((x,k)=>{const p=n==='Head'?(k===1?.17:.12):n==='Hips'||n==='Spine2'?.12:.05;lo[k]=Math.min(lo[k],x-p);hi[k]=Math.max(hi[k],x+p)})}}
  lo[1]=-.02;fr={lo,hi};mat.visible=FLOOR.has(cur);if(mat.visible){mat.scale.set(.74,Math.max(1.75,hi[2]-lo[2]+.12),1);mat.position.z=(lo[2]+hi[2])/2}wall.visible=cur==='wall'}
function mount(b,e,hl){if(box&&box!==b)ro.unobserve(box);box=b;b.appendChild(r.domElement);ro.observe(b);show(e,hl);size()}
function draw(u,flip,t){apply(sample(cur,u,flip));pulse.value=.5+.5*Math.sin(t*4);
  const {lo,hi}=fr,cx=(lo[0]+hi[0])/2,cy=(lo[1]+hi[1])/2,cz=(lo[2]+hi[2])/2,cp=Math.cos(pit),fw=[-Math.sin(yaw)*cp,-Math.sin(pit),-Math.cos(yaw)*cp],rt=[Math.cos(yaw),0,-Math.sin(yaw)],up=[-Math.sin(yaw)*Math.sin(pit),cp,-Math.cos(yaw)*Math.sin(pit)],tv=Math.tan(12*D),th=tv*cam.aspect;let ds=0;
  for(let i=0;i<8;i++){const p=[(i&1?hi[0]:lo[0])-cx,(i&2?hi[1]:lo[1])-cy,(i&4?hi[2]:lo[2])-cz],dt=(a)=>p[0]*a[0]+p[1]*a[1]+p[2]*a[2];ds=Math.max(ds,Math.abs(dt(rt))/th-dt(fw),Math.abs(dt(up))/tv-dt(fw))}ds*=1.03;
  cam.position.set(cx-fw[0]*ds,cy-fw[1]*ds,cz-fw[2]*ds);cam.lookAt(cx,cy,cz);r.render(sc,cam)}
return {build,setup,mount,draw,show,size,POSE,get box(){return box},get cur(){return cur},get moved(){return moved},get r(){return r},get cam(){return cam}}})();
