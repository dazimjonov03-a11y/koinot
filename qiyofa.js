/* Nova va Mirrixning ko'rinishi: jim turganda nurli shar, gapirganda chizilgan qahramon.
   Rasm bitta, og'iz, qovoq, qorachiq, qosh, bosh va soch shaderda siljitiladi. Rasmlar original, shu sayt uchun chizilgan. */
(root=>{'use strict';
const sil=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)},sin=Math.sin,BOY=2.7,VER='?v=1';
const RANG={Nova:['95,227,255','190,150,255','255,130,205'],Mirrix:['90,150,255','130,200,255','255,205,120']};
// nuqtalar rasm pikselida (992x992): ustki va pastki qovoq, og'iz chizig'i, og'iz markazi, yuz markazi va iyak
const ODAM={Nova:{u1:[[368,352],[384,342],[400,336],[416,334],[432,338],[445,348],[457,363]],d1:[[368,352],[382,364],[396,372],[411,376],[426,374],[441,370],[457,363]],u2:[[539,363],[550,350],[563,340],[579,335],[596,336],[609,343],[622,354]],d2:[[539,363],[554,370],[571,375],[588,375],[602,371],[613,364],[622,354]],
 m:[[449,486],[462,490],[480,490],[497,492],[515,489],[530,490],[545,485]],o:[497,37,30,23],yuz:[497,390,575],kip:[19,8],qo:[[438,302],[560,300],[0,0]],soch:9,tepa:0,yon:.04},
Mirrix:{u1:[[356,381],[372,376],[388,374],[404,374],[420,376],[436,384],[451,394]],d1:[[356,381],[371,393],[386,400],[401,402],[416,401],[432,397],[451,394]],u2:[[541,394],[556,383],[571,375],[587,373],[603,373],[619,374],[634,377]],d2:[[541,394],[557,396],[572,398],[587,399],[602,397],[618,390],[634,377]],
 m:[[432,551],[447,554],[470,554],[497,555],[525,553],[548,552],[562,548]],o:[497,48,30,26],yuz:[497,430,660],kip:[13,4],qo:[[455,358],[538,356],[10,10]],soch:3,tepa:.03,yon:.1}};
const OV='attribute vec2 a;varying vec2 p;void main(){p=a*992.;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}',
OF=`precision highp float;varying vec2 p;uniform sampler2D T,K;uniform vec2 U1[7],D1[7],U2[7],D2[7],M[7],kp,gz;uniform vec4 oz,hd,yu;uniform vec3 qs[2];uniform float t,o,en,c,re,soch,tepa,yon,qk,vq;uniform vec3 R0;
float pl(vec2 a[7],float x){float y=a[0].y;for(int i=0;i<6;i++){vec2 A=a[i],B=a[i+1];if(x>=A.x)y=mix(A.y,B.y,clamp((x-A.x)/(B.x-A.x),0.,1.));}return y;}
float sh(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(sh(i),sh(i+vec2(1,0)),f.x),mix(sh(i+vec2(0,1)),sh(i+vec2(1,1)),f.x),f.y);}
void koz(inout vec2 q,vec2 U[7],vec2 L[7]){float x=q.x;if(x<=U[0].x||x>=U[6].x)return;float u=pl(U,x),l=pl(L,x),n=u+c*(l-u),h=kp.x,tp=u-h-kp.y;
 if(q.y>n&&q.y<l){float v=(x-U[0].x)/(U[6].x-U[0].x)*2.-1.,w=1.-v*v;q.x-=gz.x*w;q.y=clamp(q.y-gz.y*w,min(pl(U,q.x)+1.,q.y),max(pl(L,q.x)-1.,q.y));}
 else if(q.y<=n&&q.y>n-h)q.y=q.y-n+u;else if(q.y<=n-h&&q.y>tp)q.y=tp+(q.y-tp)*(u-h-tp)/(n-h-tp);}
void main(){vec2 q=p;float cx=yu.x,cy=yu.y,ch=yu.z;
 float bo=1.-smoothstep(ch-20.,ch+190.,q.y);
 q.y+=hd.w*smoothstep(ch,ch+260.,q.y)*3.+hd.w*1.6*bo;
 float s=texture2D(K,q/992.).r;q.x-=soch*s*sin(t*1.25+q.y*.011+(q.x<cx?0.:1.6))+soch*s*.4*sin(t*2.3+q.y*.024);q.y-=soch*.3*s*sin(t*1.6+q.x*.013);
 vec2 pv=vec2(cx,ch+70.),r=q-pv;float an=hd.z*bo,ca=cos(an),sa=sin(an);q=pv+vec2(r.x*ca+r.y*sa,-r.x*sa+r.y*ca);
 vec2 e=(q-vec2(cx,cy))/vec2(150.,190.);float d=exp(-dot(e,e));q.x-=hd.x*(d*13.+bo*5.);q.y-=hd.y*(d*9.+bo*3.);
 for(int i=0;i<2;i++){vec2 b=(q-qs[i].xy)/vec2(38.,15.);q.y+=(qs[i].z+qk)*exp(-dot(b,b));}
 float ml=pl(M,q.x),jx=(q.x-cx)/95.;q.y-=o*oz.z*.34*exp(-jx*jx)*smoothstep(ml+4.,ml+34.,q.y)*(1.-smoothstep(ch+4.,ch+50.,q.y));
 vec2 me=(q-vec2(cx,M[3].y))/vec2(75.,34.);q.x=cx+(q.x-cx)*(1.+en*exp(-dot(me,me)));
 koz(q,U1,D1);koz(q,U2,D2);
 ml=pl(M,q.x);float w=oz.y*(1.+.12*o),nx=(q.x-oz.x)/w,pr=pow(max(0.,1.-nx*nx),.62),op=o*oz.z*pr,yq=ml-op*.2,pa=ml+op*.8,ich=0.,yy=q.y;
 if(op>.4){float hl=oz.w,jo=ch-14.;
  if(yy>yq&&yy<pa)ich=smoothstep(0.,1.6,min(yy-yq,pa-yy));
  if(yy<=yq){float a=ml-34.;if(yy>a)q.y=a+(yy-a)*(ml-a)/(yq-a);}
  else if(yy>=pa){float dl=pa-ml;if(yy<pa+hl)q.y=yy-dl;else if(yy<jo)q.y=ml+hl+(yy-pa-hl)*(jo-ml-hl)/(jo-pa-hl);}
  else q.y=ml;}
 vec4 C=texture2D(T,q/992.);C.rgb*=C.a;
 if(ich>0.){float f=(yy-yq)/max(1.,op);vec3 I=mix(vec3(.30,.07,.10),vec3(.17,.03,.06),f);
  float th=min(oz.z*.2,op*.3),ti=1.-smoothstep(th,th+1.6,yy-yq);I=mix(I,vec3(.97,.94,.95)*(1.-.25*nx*nx),ti*(1.-smoothstep(.62,.86,abs(nx))));
  vec2 tl=vec2(nx/.72,(pa-yy)/max(1.,op*.42));I=mix(I,vec3(.86,.40,.44),1.-smoothstep(.75,1.,length(tl)));C.rgb=mix(C.rgb,I,ich);}
 vec2 n=p/992.;float ch2=ns(p*.02)*.5+ns(p*.07)*.3+ns(p*.3)*.2,k=re*1.5-(1.-n.y)*.32-ch2*.18,al=smoothstep(0.,.06,k),qr=al*(1.-smoothstep(.05,.2,k));
 al*=(1.-smoothstep(.74,.97,n.y+.02*sin(n.x*20.+t)))*smoothstep(0.,max(tepa,.001),n.y)*smoothstep(0.,yon,n.x)*smoothstep(0.,yon,1.-n.x);
 C.rgb*=.988+.012*sin(p.y*.9-t*4.);C.rgb+=R0*C.a*(qr*.9+vq*.05);
 gl_FragColor=C*al;}`,
PV=`attribute vec3 s;attribute vec2 f;attribute vec3 q;uniform float t,o,m,h,D,S;varying vec4 v;uniform vec3 R0,R1,R2;
void main(){float rn=q.y,e=smoothstep(0.,1.,clamp(m*1.7-rn*.7,0.,1.));vec3 a=s;
 float to=sin(a.x*3.2+t*2.6+sin(a.y*2.6-t*1.7)*1.6)*sin(a.y*4.1-t*2.1)+sin(a.z*5.+a.x*2.+t*3.4)*.55;
 a*=(h>.5?.9+.07*sin(a.y*9.+t*6.):.93+.02*sin(t*2.+a.y*3.))+(o*.36+.035)*to;if(h>.5)a.y*=.8;a*=.74;
 float w=h>.5?t*1.5:t*.22,x1=a.x*cos(w)+a.z*sin(w),z1=a.z*cos(w)-a.x*sin(w),y1=a.y*.97-z1*.25,z2=z1*.97+a.y*.25,pr=3.4/(3.4-z2);
 vec2 P=mix(vec2(x1,y1)*pr,f,e)+normalize(s).xy*sin(e*3.1416)*.25*(rn-.3);gl_Position=vec4(P/1.35,0.,1.);
 gl_PointSize=D*2.*mix(pr,1.,e)*clamp(S/520.,.62,1.2);float ys=(.09+.24*(z2+1.)*.5+o*.12)*(rn*.6+.6);
 vec3 C=q.z<.5?R0:q.z<1.5?R1:R2;v=vec4(C,mix(ys,q.x,e)*(1.-smoothstep(.62,.95,m)*.95));}`,
PF='precision mediump float;varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(v.rgb,.25)*v.a*(1.-smoothstep(.35,1.,d))*1.5;}';
const rasm=q=>new Promise((ok,xato)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=xato;i.src=q});
let el,cv,G,PO,PP,B0,N=0,OT={},yuk={},FB={},kim='Nova',hol='tingla',ovoz=null,ishla=false,t=0,songi=0,mor=0,oxGap=-9999,raf=0,S=0,kor=1;
let vol=0,ogz=0,eni=0,yaw=0,pit=0,mx=0,my=0,kipT=2,skN=1,nx=0,ny=0,skx=0,sky=0,qosh=0;
const uni=(P,n)=>P.u[n]??(P.u[n]=G.getUniformLocation(P.p,n)),uf=(P,n,...a)=>G['uniform'+a.length+'f'](uni(P,n),...a);
function dastur(v,f){const p=G.createProgram();for(const[k,q]of[[G.VERTEX_SHADER,v],[G.FRAGMENT_SHADER,f]]){const e=G.createShader(k);G.shaderSource(e,q);G.compileShader(e);if(!G.getShaderParameter(e,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(e));G.attachShader(p,e)}G.linkProgram(p);if(!G.getProgramParameter(p,G.LINK_STATUS))throw Error(G.getProgramInfoLog(p));return{p,u:{}}}
let sid=7;const R=()=>(sid=(sid*16807)%2147483647)/2147483647;let SP;
function qur(){el=document.createElement('div');el.id='qf';el.setAttribute('aria-hidden','true');cv=document.createElement('canvas');el.append(cv);document.body.append(el);
  G=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!G)throw Error('webgl');gl()}
function gl(){PO=dastur(OV,OF);PP=dastur(PV,PF);B0=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,B0);G.bufferData(G.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),G.STATIC_DRAW);
  N=innerWidth<700?12000:26000;SP=new Float32Array(N*8);sid=7;for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.399963,q=i%7===0?.3+.6*R():.93+.13*R()*R(),n=R();SP.set([Math.cos(a)*r*q,y*q,sin(a)*r*q,0,0,0,n,n<.62?0:n<.88?1:2],i*8)}
  FB={'':bufer(SP)};G.enable(G.BLEND);G.blendFunc(G.ONE,G.ONE_MINUS_SRC_ALPHA)}
const bufer=d=>{const b=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,b);G.bufferData(G.ARRAY_BUFFER,d,G.STATIC_DRAW);return b};
const tex=im=>{const q=G.createTexture();G.bindTexture(G.TEXTURE_2D,q);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,im);for(const[a,b]of[[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR]])G.texParameteri(G.TEXTURE_2D,a,b);return q};
// rasm kerak bo'lganda yuklanadi; zarralar rasmning yorug' va chekka joylariga yig'iladi
async function yukla(k){if(yuk[k])return;yuk[k]=1;try{const n='qiyofa/'+k.toLowerCase(),[im,mi]=await Promise.all([rasm(n+'.webp'+VER),rasm(n+'_m.png'+VER)]);
    const c=document.createElement('canvas');c.width=c.height=248;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0,248,248);const d=q.getImageData(0,0,248,248).data,yor=(X,Y)=>{const j=(Y*248+X)*4;return(d[j]*.3+d[j+1]*.5+d[j+2]*.2)/255*d[j+3]/255},A=SP.slice();
    for(let i=0;i<N;i++){let X,Y,l=0;for(let j=0;j<40;j++){X=1+R()*245;Y=R()*246;const a=X|0,b=Y|0;l=yor(a,b);if(R()<l*.45+(Math.abs(yor(a+1,b)-yor(a-1,b))+Math.abs(yor(a,b+1)-l))*2)break}A.set([(X/248-.5)*BOY,(.5-Y/248)*BOY,(.12+l*.55)*(1-sil(.72,.98,Y/248))],i*8+3)}
    FB[k]=bufer(A);OT[k]=[tex(im),tex(mi)]}catch(e){yuk[k]=0;console.warn('qiyofa',e)}}
function kadr(n){if(!ishla)return;raf=requestAnimationFrame(kadr);const jim=mor===0;if(n-songi<(jim?30:12))return;const dt=Math.min(.05,(n-songi)/1000);songi=n;t+=dt;
  const w=el.clientWidth,D=Math.min(devicePixelRatio||1,1.6),px=Math.round(w*D);if(!px)return;if(cv.width!==px){cv.width=cv.height=px;S=w}
  let v=ovoz?ovoz():null;const gap=hol==='gapir';if(!v)v=gap?[Math.abs(sin(t*8.7))*(.55+.45*sin(t*2.1+1))*(sin(t*1.15)>-.82?1:0),0]:[.05,0];
  vol+=(v[0]-vol)*(1-Math.exp(-dt/(v[0]>vol?.04:.12)));if(gap)oxGap=n;
  // gap tugagach to'rt soniya qahramon bo'lib tinglab turadi, keyin sharga qaytadi
  const bor=OT[kim],q=bor&&(gap||n-oxGap<4000)&&hol!=='yoq'?1:0;mor+=(q-mor)*Math.min(1,dt*3);if(Math.abs(q-mor)<.004)mor=q;
  if(t>kipT+.2)kipT=t+(Math.random()<.15?.12:2.4+Math.random()*3.4);if(t>skN){skN=t+.5+Math.random()*1.6;nx=(Math.random()-.5)*2.8;ny=(Math.random()-.5)*1.6}skx+=(nx-skx)*Math.min(1,dt*28);sky+=(ny-sky)*Math.min(1,dt*28);
  yaw+=(sin(t*.93)*.05+sin(t*.37+1)*.09+mx*.32-yaw)*Math.min(1,dt*3);pit+=(sin(t*1.1)*.022+sin(t*.51)*.03+my*.14+(gap?vol*.05:0)-pit)*Math.min(1,dt*3);qosh+=((gap?1.1*Math.max(0,sin(t*.9))+vol*.8:hol==='oyla'?4:0)-qosh)*Math.min(1,dt*4);
  G.viewport(0,0,px,px);G.clearColor(0,0,0,0);G.clear(G.COLOR_BUFFER_BIT);const C=RANG[kim].map(c=>c.split(',').map(x=>x/255));
  const re=bor?sil(.5,1,mor):0;if(re>0){const A=ODAM[kim],P=PO,ov=(n,a)=>G.uniform2fv(uni(P,n),a.flat());G.useProgram(P.p);G.bindBuffer(G.ARRAY_BUFFER,B0);for(let i=0;i<3;i++)G.disableVertexAttribArray(i);const l=G.getAttribLocation(P.p,'a');G.enableVertexAttribArray(l);G.vertexAttribPointer(l,2,G.FLOAT,false,0,0);
    const m=gap||vol>.12?Math.min(1,Math.max(0,vol*1.25-.07)):0;ogz+=(m-ogz)*(1-Math.exp(-dt/(m>ogz?.035:.06)));eni+=((gap?v[1]*.14*Math.min(1,ogz*2.5):0)-eni)*Math.min(1,dt*14);const kt=(t-kipT)/.2,kk=kt>0&&kt<1?(kt<.35?sil(0,.35,kt):1-sil(.45,1,kt)):0;
    G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,bor[0]);G.activeTexture(G.TEXTURE1);G.bindTexture(G.TEXTURE_2D,bor[1]);G.activeTexture(G.TEXTURE0);G.uniform1i(uni(P,'T'),0);G.uniform1i(uni(P,'K'),1);
    ov('U1',A.u1);ov('D1',A.d1);ov('U2',A.u2);ov('D2',A.d2);ov('M',A.m);uf(P,'kp',...A.kip);uf(P,'gz',skx+mx*5+(hol==='oyla'?5:0),sky+my*2+(hol==='oyla'?-3:0));uf(P,'oz',...A.o);uf(P,'yu',...A.yuz,0);
    uf(P,'hd',yaw*4.2,pit*7,sin(t*.61)*.014+yaw*.05+(hol==='oyla'?.03:hol==='tingla'?-.022:0),sin(t*1.45));G.uniform3fv(uni(P,'qs'),[...A.qo[0],A.qo[2][0],...A.qo[1],A.qo[2][1]]);
    uf(P,'t',t);uf(P,'o',ogz);uf(P,'en',-eni);uf(P,'c',Math.max(kk,.05+.05*sin(t*.7)));uf(P,'re',re);uf(P,'soch',A.soch);uf(P,'tepa',A.tepa);uf(P,'yon',A.yon);uf(P,'qk',qosh);uf(P,'vq',gap?vol*.8:0);uf(P,'R0',...C[0]);G.drawArrays(G.TRIANGLE_STRIP,0,4)}
  {const P=PP;G.useProgram(P.p);G.bindBuffer(G.ARRAY_BUFFER,FB[kim]||FB['']);[['s',3,0],['f',2,12],['q',3,20]].forEach(([n,k,b])=>{const l=G.getAttribLocation(P.p,n);G.enableVertexAttribArray(l);G.vertexAttribPointer(l,k,G.FLOAT,false,32,b)});
    uf(P,'t',t);uf(P,'o',vol);uf(P,'m',mor);uf(P,'h',hol==='oyla'?1:0);uf(P,'D',D);uf(P,'S',w);C.forEach((c,i)=>uf(P,'R'+i,...c));G.drawArrays(G.POINTS,0,N)}
  el.style.setProperty('--qn',(.34+vol*.5)*(1-mor*.6))}
addEventListener('pointermove',e=>{if(!ishla)return;const b=el.getBoundingClientRect();mx=Math.max(-1,Math.min(1,(e.clientX-b.left-b.width/2)/innerWidth*1.6));my=Math.max(-1,Math.min(1,(e.clientY-b.top-b.height*.4)/innerHeight*1.6))},{passive:true});
root.Qiyofa={
  // f: hozirgi ovoz kuchi va og'iz enini qaytaradi: [0..1, -1..1]; null bo'lsa taxminiy harakat
  och(k,f){try{if(!el){qur();cv.addEventListener('webglcontextlost',e=>{e.preventDefault();OT={};yuk={}});cv.addEventListener('webglcontextrestored',()=>{gl();yukla(kim)})}}catch(e){console.warn('qiyofa',e);if(el)el.remove();el=null;return false}
    if(kim!==k||!ishla){mor=0;oxGap=-9999}kim=k;ovoz=f;el.style.setProperty('--qr',RANG[k][0]);yukla(k);if(!ishla){ishla=true;hol='oyla';songi=0;raf=requestAnimationFrame(kadr)}el.classList.add('on');return true},
  holat(h){hol=h},yop(){if(!ishla)return;ishla=false;cancelAnimationFrame(raf);el.classList.remove('on')},ochiq:()=>ishla,sinov:()=>({mor,ogz,vol,hol,eni})};
})(window);
