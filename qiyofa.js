/* Nova va Mirrixning ko'rinishi: jim turganda nurli shar, gapirganda chizilgan qahramon.
   Rasm bitta, og'iz, qovoq, qorachiq, qosh, bosh va soch shaderda siljitiladi. Rasmlar original, shu sayt uchun chizilgan. */
(root=>{'use strict';
const I_s=I=>I?I.s:1,sil=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)},sin=Math.sin,BOY=2.7,VER='?v=1';
const RANG={Nova:['95,227,255','190,150,255','255,130,205'],Mirrix:['90,150,255','130,200,255','255,205,120']};RANG.NovaReal=RANG.Nova;
// nuqtalar rasm pikselida (992x992): ustki va pastki qovoq, og'iz chizig'i, og'iz markazi, yuz markazi va iyak
const ODAM={Nova:{u1:[[368,352],[384,342],[400,336],[416,334],[432,338],[445,348],[457,363]],d1:[[368,352],[382,364],[396,372],[411,376],[426,374],[441,370],[457,363]],u2:[[539,363],[550,350],[563,340],[579,335],[596,336],[609,343],[622,354]],d2:[[539,363],[554,370],[571,375],[588,375],[602,371],[613,364],[622,354]],
 m:[[449,486],[462,490],[480,490],[497,492],[515,489],[530,490],[545,485]],o:[497,37,30,23],yuz:[497,390,575],kip:[19,8],qo:[[438,302],[560,300],[0,0]],soch:9,tepa:0,yon:.04},
NovaReal:{u1:[[382,384],[394,373],[402,369],[416,367],[430,370],[444,378],[458,390]],d1:[[382,384],[392,389],[403,393],[416,395],[430,393],[444,391],[458,390]],u2:[[538,387],[550,377],[563,367],[578,364],[592,365],[604,372],[616,380]],d2:[[538,387],[550,389],[564,390],[578,391],[592,389],[604,386],[616,380]],
 m:[[427,546],[447,552],[470,551],[497,554],[522,552],[545,550],[567,543]],o:[497,50,21,29],yuz:[497,430,655],kip:[8,6],qo:[[465,350],[533,348],[2,2]],soch:3.5,tepa:0,yon:.09,rl:1},
Mirrix:{u1:[[356,381],[372,376],[388,374],[404,374],[420,376],[436,384],[451,394]],d1:[[356,381],[371,393],[386,400],[401,402],[416,401],[432,397],[451,394]],u2:[[541,394],[556,383],[571,375],[587,373],[603,373],[619,374],[634,377]],d2:[[541,394],[557,396],[572,398],[587,399],[602,397],[618,390],[634,377]],
 m:[[432,551],[447,554],[470,554],[497,555],[525,553],[548,552],[562,548]],o:[497,48,30,26],yuz:[497,430,660],kip:[13,4],qo:[[455,358],[538,356],[10,10]],soch:3,tepa:.03,yon:.1}};
const OV='attribute vec2 a;varying vec2 p;void main(){p=(a-vec2(.05,.1))/.9*992.;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}',
OF=`precision highp float;varying vec2 p;uniform sampler2D T,K;uniform vec2 U1[7],D1[7],U2[7],D2[7],M[7],kp,gz;uniform vec4 oz,hd,yu;uniform vec3 qs[2];uniform vec4 ge;uniform vec2 c;uniform float rl,bd,t,o,en,re,soch,tepa,yon,qk,vq;uniform vec3 R0;
float pl(vec2 a[7],float x){float y=a[0].y;for(int i=0;i<6;i++){vec2 A=a[i],B=a[i+1];if(x>=A.x)y=mix(A.y,B.y,clamp((x-A.x)/(B.x-A.x),0.,1.));}return y;}
float sh(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(sh(i),sh(i+vec2(1,0)),f.x),mix(sh(i+vec2(0,1)),sh(i+vec2(1,1)),f.x),f.y);}
void koz(inout vec2 q,vec2 U[7],vec2 L[7],float c){float x=q.x;if(x<=U[0].x||x>=U[6].x)return;float u=pl(U,x),l0=pl(L,x),kt=min(1.,(l0-u)/14.)*ge.x*7.,l=l0-kt,n=u+c*(l-u),h=kp.x,tp=u-h-kp.y;
 if(q.y>=l&&q.y<l0+26.){q.y=l0+(q.y-l)*26./(26.+kt);return;}
 if(q.y>n&&q.y<l){float v=(x-U[0].x)/(U[6].x-U[0].x)*2.-1.,w=1.-v*v;q.x-=gz.x*w;q.y=clamp(q.y-gz.y*w,min(pl(U,q.x)+1.,q.y),max(pl(L,q.x)-1.,q.y));}
 else if(q.y<=n&&q.y>n-h)q.y=q.y-n+u;else if(q.y<=n-h&&q.y>tp)q.y=tp+(q.y-tp)*(u-h-tp)/(n-h-tp);}
void main(){vec2 q=p;float cx=yu.x,cy=yu.y,ch=yu.z;
 q=vec2(cx,1100.)+(q-vec2(cx,1100.))/(1.+ge.z);
 float bo=1.-smoothstep(ch-30.,ch+170.,q.y),ta=smoothstep(ch+20.,ch+230.,q.y);
 q.x-=bd*ta*(9.+5.*(q.y-ch)/300.);q.y-=bd*ta*(q.x-cx)*.035;
 q.y+=hd.w*ta*5.+hd.w*2.*bo;q.x+=(q.x-cx)*ta*hd.w*.007;
 float s=texture2D(K,clamp(q/992.,0.,1.)).r,uz=smoothstep(cy-150.,cy+420.,q.y);
 q.x-=s*(ge.y*(8.+44.*uz)+soch*(.6+uz)*(sin(t*1.25+q.y*.011+(q.x<cx?0.:1.6))+.45*sin(t*2.3+q.y*.026+q.x*.01)));q.y-=s*(ge.w*26.*uz+soch*.35*sin(t*1.6+q.x*.013));
 vec2 pv=vec2(cx,ch+60.),r=q-pv;float an=hd.z*bo,ca=cos(an),sa=sin(an);q=pv+vec2(r.x*ca+r.y*sa,-r.x*sa+r.y*ca);
 vec2 e=(q-vec2(cx,cy+10.))/vec2(190.,250.);float d=exp(-dot(e,e)*1.1),e2=exp(-pow(length((q-vec2(cx,cy+55.))/vec2(46.,75.)),2.));
 q.x-=hd.x*(d*24.+e2*7.+bo*5.-(1.-d)*bo*4.);q.y-=hd.y*(d*17.+e2*5.+bo*4.);
 for(int i=0;i<2;i++){vec2 b=(q-qs[i].xy)/vec2(38.,15.);q.y+=(qs[i].z+qk)*exp(-dot(b,b));}
 float ml=pl(M,q.x),jx=(q.x-cx)/95.;q.y-=o*oz.z*.34*exp(-jx*jx)*smoothstep(ml+4.,ml+34.,q.y)*(1.-smoothstep(ch+4.,ch+50.,q.y));
 for(int i=0;i<2;i++){vec2 b=(q-(i==0?M[0]:M[6]))/vec2(24.,20.);q.y+=ge.x*6.*exp(-dot(b,b));}
 vec2 me=(q-vec2(cx,M[3].y))/vec2(75.,34.);q.x=cx+(q.x-cx)*(1.+en*exp(-dot(me,me)));
 koz(q,U1,D1,c.x);koz(q,U2,D2,c.y);
 ml=pl(M,q.x);float w=oz.y*(1.+.12*o),nx=(q.x-oz.x)/w,pr=pow(max(0.,1.-nx*nx),.62),op=o*oz.z*pr,yq=ml-op*.2,pa=ml+op*.8,ich=0.,yy=q.y;
 if(op>.4){float hl=oz.w,jo=ch-14.;
  if(yy>yq&&yy<pa)ich=smoothstep(0.,1.6+rl*2.2,min(yy-yq,pa-yy));
  if(yy<=yq){float a=ml-34.;if(yy>a)q.y=a+(yy-a)*(ml-a)/(yq-a);}
  else if(yy>=pa){float dl=pa-ml;if(yy<pa+hl)q.y=yy-dl;else if(yy<jo)q.y=ml+hl+(yy-pa-hl)*(jo-ml-hl)/(jo-pa-hl);}
  else q.y=ml;}
 vec2 n=q/992.;vec4 C=texture2D(T,clamp(n,0.,1.));if(n.x<0.||n.x>1.||n.y<0.||n.y>1.)C.a=0.;
 float yl=dot(C.rgb,vec3(.3,.5,.2)),bn=fract(t*.13)*2.6-.8,ln=(n.x*.8+n.y*.5)-bn;C.rgb+=C.rgb*texture2D(K,clamp(n,0.,1.)).r*(.75-.6*rl)*exp(-ln*ln*70.);
 float tk=smoothstep(ch+20.,ch+60.,q.y)*max(smoothstep(.45,.9,min(C.g,C.b)-C.r),smoothstep(.3,.6,min(C.r,C.g*1.2)-C.b));C.rgb*=1.+tk*(.15*sin(t*2.-q.y*.02)+vq*1.1);
 C.rgb*=C.a;
 if(ich>0.){float f=(yy-yq)/max(1.,op);vec3 I=mix(vec3(.30,.07,.10),vec3(.17,.03,.06),f);
  float th=min(oz.z*.2,op*.3),ti=1.-smoothstep(th,th+1.6,yy-yq);I=mix(I,vec3(.10,.03,.035),rl*.75);I=mix(I,mix(vec3(.97,.94,.95)*(1.-.25*nx*nx),vec3(.74,.67,.62)*(1.-.75*nx*nx)*(.72+.28*smoothstep(0.,th,yy-yq)),rl),ti*(1.-smoothstep(.62-.12*rl,.86,abs(nx))));
  vec2 tl=vec2(nx/.72,(pa-yy)/max(1.,op*.42));I=mix(I,mix(vec3(.86,.40,.44),vec3(.42,.17,.17),rl),(1.-smoothstep(.75-.35*rl,1.,length(tl)))*(1.-.35*rl));C.rgb=mix(C.rgb,I,ich);}
 n=p/992.;float ch2=ns(p*.02)*.5+ns(p*.07)*.3+ns(p*.3)*.2,k=re*1.62-(1.-n.y)*.32-ch2*.18,al=smoothstep(0.,.06,k),qr=al*(1.-smoothstep(.05,.2,k));
 al*=(1.-smoothstep(.74,.97,n.y+.02*sin(n.x*20.+t)))*smoothstep(0.,max(tepa,.001),q.y/992.)*smoothstep(0.,yon,q.x/992.)*smoothstep(0.,yon,1.-q.x/992.);
 C.rgb*=.988+.012*sin(p.y*.9-t*4.)*(1.-rl);C.rgb+=R0*C.a*(qr*.9+vq*.05*(1.-rl));
 gl_FragColor=C*al;}`,
PV=`attribute vec3 s;attribute vec2 f;attribute vec3 q;attribute float k;uniform float t,o,m,z,D,S,e2;varying vec4 v;uniform vec3 R0,R1,R2;
vec3 rx(vec3 a,float w){float c=cos(w),s=sin(w);return vec3(a.x,a.y*c-a.z*s,a.y*s+a.z*c);}vec3 ry(vec3 a,float w){float c=cos(w),s=sin(w);return vec3(a.x*c+a.z*s,a.y,a.z*c-a.x*s);}vec3 rz(vec3 a,float w){float c=cos(w),s=sin(w);return vec3(a.x*c-a.y*s,a.x*s+a.y*c,a.z);}
void main(){float rn=q.y,e=smoothstep(0.,1.,clamp(m*1.7-rn*.7,0.,1.)),br;vec3 a=s;
 if(k<.5){float to=sin(a.x*9.+t*1.9+sin(a.y*7.-t*1.3)*1.4)*sin(a.y*11.-t*1.6)+.6*sin(a.z*13.+t*2.7);a*=1.+(.03+o*.2)*to+o*.1;a=rx(ry(a,z*.5),.35);br=.3+.5*o;}
 else if(k<1.5){a*=.85+o*1.15+.05*sin(t*3.+rn*9.);a=ry(rx(a,z*1.1),z*1.6);br=.75+o*.6;}
 else if(k<2.5){a=rx(rz(a,.5),z*.9);br=1.05;}else if(k<3.5){a=ry(rz(rx(a,1.25),-.4),z*-.7);br=.9;}else{a=rz(rx(a,1.05+.12*sin(t*.6)),z*.35+1.);br=.8;}
 if(k>1.5)a*=1.+o*.07;
 float pr=3.2/(3.2-a.z),bk=.35+.65*smoothstep(-.7,.6,a.z);vec2 P=mix(a.xy*pr*.92,f/1.35*.9-vec2(0.,.1),e);if(m>0.)P+=normalize(s).xy*sin(e*3.1416)*.18*(rn-.3);gl_Position=vec4(P,0.,1.);
 gl_PointSize=D*mix((k<1.5?1.7:1.9)*pr,2.,e)*clamp(S/460.,.62,1.35);
 vec3 C=q.z<.5?R0:q.z<1.5?R1:R2;if(k>.5&&k<1.5)C=mix(C,vec3(1.),.6);v=vec4(C,mix(br*bk*(.45+.55*rn),q.x,e)*(1.-smoothstep(.62,.95,m)*.95));}`,
YF=`precision highp float;varying vec2 p;uniform sampler2D B;uniform float t,o,z,px,gp,oy,fd;uniform vec3 R0,R1,R2;const float T=6.2831853;
float ln(float r,float a,float w){float u=1.4/px;return smoothstep(w+u,w-u*.4,abs(r-a));}
void main(){vec2 c=(p/992.-.5)*2.;c.y=-c.y;float r=length(c),a=atan(c.y,c.x),h=a/T+.5,u=1.6/px;vec3 C=vec3(0.);if(r>1.){gl_FragColor=vec4(0.);return;}
 C+=mix(R0,vec3(1.),.55)*exp(-r*r*(34.-14.*o))*(.55+.75*o);C+=R1*exp(-r*r*7.)*(.16+.3*o);
 // ichki halqa va aylanuvchi yoylar
 C+=R0*ln(r,.6,.0022)*.55;float s1=fract(h*3.+z*.10),s2=fract(h*2.-z*.07+.2);
 C+=R0*ln(r,.635,.0075)*smoothstep(0.,.02,s1)*smoothstep(.60,.58,s1)*(.75+.5*o);C+=R2*ln(r,.665,.003)*smoothstep(0.,.02,s2)*smoothstep(.36,.34,s2)*.9;
 // o'ylaganda aylanib chopuvchi iz
 float iz=fract(h-z*.22);C+=mix(R0,vec3(1.),.4)*ln(r,.635,.013)*pow(iz,7.)*oy*1.6;
 // shkala
 float n=120.,g=h*n+z*.35,d=abs(fract(g)-.5)/n*T*r,uz=mod(floor(g),10.)<.5?.03:.013;C+=R0*smoothstep(.0022+u,.0022-u*.4,d)*step(.695,r)*step(r,.695+uz)*(uz>.02?.9:.4);
 // ovoz to'lqini: 90 ta ustun, chap va o'ng tomoni bir xil
 float m=90.,k=(floor(h*m)+.5)/m,x=abs(fract(k+.25)*2.-1.),am=texture2D(B,vec2(x*.92+.03,.5)).r,bo=.012+.155*am,dd=abs(fract(h*m)-.5)/m*T*r;
 float us=smoothstep(.0085+u,.0085-u*.4,dd)*smoothstep(.745-u,.745,r)*smoothstep(.745+bo+u,.745+bo,r);C+=mix(R0,R2,clamp((r-.745)/.15,0.,1.))*us*(.45+.9*am);
 // tashqi orbita va ikki kichik yo'ldosh
 C+=R1*ln(r,.945,.0018)*(.28+.5*smoothstep(.55,.6,fract(h+z*.04)));for(int i=0;i<2;i++){float w=z*(i==0?.32:-.21)+float(i)*2.4;vec2 q=c-vec2(cos(w),sin(w))*(i==0?.945:.6);float l=length(q);C+=(i==0?R2:R0)*(smoothstep(.014+u,.014-u,l)+.35*exp(-l*l*900.));}
 // gapirganda tashqariga tarqaluvchi to'lqin
 for(int i=0;i<3;i++){float f=fract(t*.55+float(i)/3.);C+=R0*ln(r,.2+f*.5,.003)*(1.-f)*o*gp*.9;}
 C*=fd;float q=max(C.r,max(C.g,C.b));gl_FragColor=vec4(C,clamp(q*.7+.62*smoothstep(1.,.55,r)*fd,0.,1.));}`,
PF='precision mediump float;varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(v.rgb,.25)*v.a*(1.-smoothstep(.35,1.,d))*1.5;}';
const rasm=q=>new Promise((ok,xato)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=xato;i.src=q});
let tur='yadro',PY,BT,BA=new Uint8Array(32),SPK=new Float32Array(32),faza=0,el,cv,G,PO,PP,B0,N=0,OT={},yuk={},FB={},kim='Nova',hol='tingla',ovoz=null,ishla=false,t=0,songi=0,mor=0,oxGap=-9999,raf=0,S=0,kor=1;
let vol=0,ogz=0,eni=0,yaw=0,pit=0,tilt=0,yV=0,pV=0,tV=0,lag=0,lagY=0,oyaw=0,opit=0,jil=0,yaq=0,tana=0,imo=null,imoN=1,zarb=0,ovol=0,kokN=0,oyk=0,mx=0,my=0,kipT=2,skN=1,nx=0,ny=0,skx=0,sky=0,qosh=0;
const uni=(P,n)=>P.u[n]??(P.u[n]=G.getUniformLocation(P.p,n)),uf=(P,n,...a)=>G['uniform'+a.length+'f'](uni(P,n),...a);
function dastur(v,f){const p=G.createProgram();for(const[k,q]of[[G.VERTEX_SHADER,v],[G.FRAGMENT_SHADER,f]]){const e=G.createShader(k);G.shaderSource(e,q);G.compileShader(e);if(!G.getShaderParameter(e,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(e));G.attachShader(p,e)}G.linkProgram(p);if(!G.getProgramParameter(p,G.LINK_STATUS))throw Error(G.getProgramInfoLog(p));return{p,u:{}}}
let sid=7;const R=()=>(sid=(sid*16807)%2147483647)/2147483647;let SP;
function qur(){el=document.createElement('div');el.id='qf';el.setAttribute('aria-hidden','true');cv=document.createElement('canvas');el.append(cv);document.body.append(el);
  G=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!G)throw Error('webgl');gl()}
function gl(){PO=dastur(OV,OF);PP=dastur(PV,PF);PY=dastur(OV.replace('p=(a-vec2(.05,.1))/.9*992.','p=a*992.'),YF);BT=G.createTexture();G.bindTexture(G.TEXTURE_2D,BT);for(const[a,b]of[[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR]])G.texParameteri(G.TEXTURE_2D,a,b);B0=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,B0);G.bufferData(G.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),G.STATIC_DRAW);
  N=innerWidth<700?12000:26000;SP=new Float32Array(N*9);sid=7;for(let i=0;i<N;i++){const n=R(),w=i/N,k=w<.5?0:w<.62?1:w<.76?2:w<.89?3:4;let P;if(k<2){const y=1-2*R(),r=Math.sqrt(1-y*y),a=R()*6.2832,q=k?.17*Math.pow(R(),.5):.46*(R()<.85?.97+.03*R():.6+.4*R());P=[Math.cos(a)*r*q,y*q,sin(a)*r*q]}else{const a=R()*6.2832,r=[.53,.56,.58][k-2]*(1+(R()-.5)*(R()<.7?.008:.05));P=[Math.cos(a)*r,(R()-.5)*.008,sin(a)*r]}
    SP.set([...P,0,0,0,n,k===3?2:k===4?1:n<.7?0:n<.9?1:2,k],i*9)}
  FB={'':bufer(SP)};G.enable(G.BLEND);G.blendFunc(G.ONE,G.ONE_MINUS_SRC_ALPHA)}
const bufer=d=>{const b=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,b);G.bufferData(G.ARRAY_BUFFER,d,G.STATIC_DRAW);return b};
const tex=im=>{const q=G.createTexture();G.bindTexture(G.TEXTURE_2D,q);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,im);for(const[a,b]of[[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR]])G.texParameteri(G.TEXTURE_2D,a,b);return q};
// rasm kerak bo'lganda yuklanadi; zarralar rasmning yorug' va chekka joylariga yig'iladi
async function yukla(k){if(yuk[k])return;yuk[k]=1;try{const n='qiyofa/'+k.toLowerCase(),[im,mi]=await Promise.all([rasm(n+'.webp'+VER),rasm(n+'_m.png'+VER)]);
    const c=document.createElement('canvas');c.width=c.height=248;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0,248,248);const d=q.getImageData(0,0,248,248).data,yor=(X,Y)=>{const j=(Y*248+X)*4;return(d[j]*.3+d[j+1]*.5+d[j+2]*.2)/255*d[j+3]/255},A=SP.slice();
    for(let i=0;i<N;i++){let X,Y,l=0;for(let j=0;j<40;j++){X=1+R()*245;Y=R()*246;const a=X|0,b=Y|0;l=yor(a,b);if(R()<l*.45+(Math.abs(yor(a+1,b)-yor(a-1,b))+Math.abs(yor(a,b+1)-l))*2)break}A.set([(X/248-.5)*BOY,(.5-Y/248)*BOY,(.12+l*.55)*(1-sil(.72,.98,Y/248))],i*9+3)}
    FB[k]=bufer(A);OT[k]=[tex(im),tex(mi)]}catch(e){yuk[k]=0;console.warn('qiyofa',e)}}
function kadr(n){if(!ishla)return;raf=requestAnimationFrame(kadr);const jim=mor===0;if(n-songi<(jim&&hol==='tingla'?22:12))return;const dt=Math.min(.05,(n-songi)/1000);songi=n;t+=dt;
  const w=el.clientWidth,D=Math.min(devicePixelRatio||1,1.6),px=Math.round(w*D);if(!px)return;if(cv.width!==px){cv.width=cv.height=px;S=w}
  let v=ovoz?ovoz():null;const gap=hol==='gapir';if(!v)v=gap?[Math.abs(sin(t*8.7))*(.55+.45*sin(t*2.1+1))*(sin(t*1.15)>-.82?1:0),0]:[.05,0];
  vol+=(v[0]-vol)*(1-Math.exp(-dt/(v[0]>vol?.04:.12)));if(gap)oxGap=n;
  // gap tugagach to'rt soniya qahramon bo'lib tinglab turadi, keyin sharga qaytadi
  const bor=OT[kim],q=bor&&(tur==='real'||tur==='odam'&&(gap||n-oxGap<4000))&&hol!=='yoq'?1:0;mor+=(q-mor)*Math.min(1,dt*3);if(Math.abs(q-mor)<.004)mor=q;
  if(t>kipT+.2)kipT=t+(Math.random()<.15?.12:2.4+Math.random()*3.4);if(t>skN){skN=t+.5+Math.random()*1.6;nx=(Math.random()-.5)*2.8;ny=(Math.random()-.5)*1.6}skx+=(nx-skx)*Math.min(1,dt*28);sky+=(ny-sky)*Math.min(1,dt*28);
  // imo-ishoralar: boshini qiyshaytirish, yon qarash, bosh irg'ash, yaqinlashish, ko'z qisish
  const tin=hol==='tingla',oy=hol==='oyla';if(t>imoN&&mor>.8){const L=gap?['qiya','yon','irga','irga','yaqin','qosh',...(kim==='Nova'?['qiya','jilmay','qis']:['jilmay'])]:tin?['qiya','irga','jilmay']:['yon'];imo={n:L[Math.random()*L.length|0],t0:t,d:1.1+Math.random()*1.3,s:Math.random()<.5?-1:1};imoN=t+imo.d+(gap?.3:.9)+Math.random()*(gap?1.4:2.4)}
  const I=imo&&t<imo.t0+imo.d?imo:null,ik=I?sil(0,.25,(t-I.t0)/I.d)*(1-sil(.7,1,(t-I.t0)/I.d)):0,im=n=>I&&I.n===n?ik:0;
  // urg'uli bo'g'inda bosh sal silkinadi
  if(gap&&v[0]-ovol>.16&&t>kokN){{const U=ODAM[kim].rl?.4:1;pV+=(.9+v[0]*1.1)*U;yV+=(Math.random()-.5)*2.2*U;tV+=(Math.random()-.5)*.35*U}kokN=t+.32}ovol+=(v[0]-ovol)*Math.min(1,dt*9);
  const nY=sin(t*.71)*.28+sin(t*.43+1)*.3+(gap?sin(t*1.7+2)*.24:0)+mx*.65+im('yon')*I_s(I)*.95+(oy?.55:0),nP=sin(t*.83)*.14+sin(t*.51)*.16+my*.45+(gap?vol*.25:0)+im('irga')*sin((t-(I?I.t0:0))*9)*.75-(oy?.55:0),nT=sin(t*.47)*.022+sin(t*.29+2)*.02+im('qiya')*I_s(I)*.085+im('qis')*.06+nY*.018+(oy?.05:0);
  const rl=ODAM[kim].rl?1:0,U=rl?.5:1,pr=(q,x,V,k,c)=>V+((x-q)*k-V*c)*dt;yV=pr(yaw,nY*U,yV,38,8.5);pV=pr(pit,nP*U,pV,46,9);tV=pr(tilt,nT*U*.9,tV,30,7.5);yaw+=yV*dt;pit+=pV*dt;tilt+=tV*dt;
  // soch va yelka boshdan kechikib ergashadi
  lag+=(yaw+tilt*5-oyaw-lag)*Math.min(1,dt*4);oyaw+=(yaw+tilt*5-oyaw)*Math.min(1,dt*3);lagY+=(pit-opit-lagY)*Math.min(1,dt*4);opit+=(pit-opit)*Math.min(1,dt*3);tana+=(yaw*.8+tilt*6-tana)*Math.min(1,dt*2.2);
  jil+=((1-rl*.55)*Math.max(im('jilmay'),im('qis'),gap?.22:tin&&n-oxGap<2500?.7:.15)-jil)*Math.min(1,dt*5);yaq+=((gap?.02:0)+im('yaqin')*.055+vol*.006*(gap?1:0)-yaq)*Math.min(1,dt*3);
  qosh+=((gap?1.2*Math.max(0,sin(t*.9))+vol*1.6:oy?5:0)+im('qosh')*6+im('irga')*1.5-qosh)*Math.min(1,dt*9);
  G.viewport(0,0,px,px);G.clearColor(0,0,0,0);G.clear(G.COLOR_BUFFER_BIT);const C=RANG[kim].map(c=>c.split(',').map(x=>x/255));
  const re=bor?sil(.5,1,mor):0;if(re>0){const A=ODAM[kim],P=PO,ov=(n,a)=>G.uniform2fv(uni(P,n),a.flat());G.useProgram(P.p);G.bindBuffer(G.ARRAY_BUFFER,B0);for(let i=0;i<4;i++)G.disableVertexAttribArray(i);const l=G.getAttribLocation(P.p,'a');G.enableVertexAttribArray(l);G.vertexAttribPointer(l,2,G.FLOAT,false,0,0);
    const m=gap||vol>.12?Math.min(1,Math.max(0,vol*1.25-.07)):0;ogz+=(m-ogz)*(1-Math.exp(-dt/(m>ogz?.035:.06)));eni+=((gap?v[1]*.14*Math.min(1,ogz*2.5):0)-eni)*Math.min(1,dt*14);const kt=(t-kipT)/.2,kk=kt>0&&kt<1?(kt<.35?sil(0,.35,kt):1-sil(.45,1,kt)):0;
    G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,bor[0]);G.activeTexture(G.TEXTURE1);G.bindTexture(G.TEXTURE_2D,bor[1]);G.activeTexture(G.TEXTURE0);G.uniform1i(uni(P,'T'),0);G.uniform1i(uni(P,'K'),1);
    ov('U1',A.u1);ov('D1',A.d1);ov('U2',A.u2);ov('D2',A.d2);ov('M',A.m);uf(P,'kp',...A.kip);uf(P,'gz',Math.max(-9,Math.min(9,skx+mx*5-(yaw-mx*.65)*3+im('yon')*I_s(I)*7+(oy?6:0))),Math.max(-3.5,Math.min(3.5,sky+my*2+(oy?-3:0))));uf(P,'oz',...A.o);uf(P,'yu',...A.yuz,0);
    uf(P,'hd',yaw,pit,tilt,sin(t*1.45));uf(P,'ge',jil,Math.max(-1,Math.min(1,lag)),yaq,Math.max(-1,Math.min(1,lagY)));uf(P,'bd',tana);uf(P,'rl',rl);G.uniform3fv(uni(P,'qs'),[...A.qo[0],A.qo[2][0],...A.qo[1],A.qo[2][1]]);
    uf(P,'t',t);uf(P,'o',ogz);uf(P,'en',-eni);{const q=Math.max(kk,.03+.04*sin(t*.7)),w=im('qis');uf(P,'c',q,Math.max(q,w>.35?sil(.35,.8,w):0))};uf(P,'re',re);uf(P,'soch',A.soch);uf(P,'tepa',A.tepa);uf(P,'yon',A.yon);uf(P,'qk',qosh);uf(P,'vq',gap?vol*.8:0);uf(P,'R0',...C[0]);G.drawArrays(G.TRIANGLE_STRIP,0,4)}
  // yadro: halqalar holatga qarab tezlashadi, ustunlar ovoz chastotalariga ergashadi
  faza+=dt*(hol==='oyla'?3.4:gap?1.5:.7);{const sp=v[2];for(let i=0;i<32;i++){const w=sp?sp[i]/255:vol*(.45+.55*Math.abs(sin(i*1.7+t*7)*sin(i*.6-t*4.3))),q=Math.max(.03+.03*sin(t*1.6+i*.5),Math.min(1,w*(1+i*.018)));SPK[i]+=(q-SPK[i])*Math.min(1,dt*(q>SPK[i]?30:9));BA[i]=SPK[i]*255}}
  if(mor<1){const P=PY;G.useProgram(P.p);G.bindBuffer(G.ARRAY_BUFFER,B0);for(let i=0;i<4;i++)G.disableVertexAttribArray(i);const l=G.getAttribLocation(P.p,'a');G.enableVertexAttribArray(l);G.vertexAttribPointer(l,2,G.FLOAT,false,0,0);G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,BT);G.texImage2D(G.TEXTURE_2D,0,G.LUMINANCE,32,1,0,G.LUMINANCE,G.UNSIGNED_BYTE,BA);G.uniform1i(uni(P,'B'),0);
    uf(P,'t',t);uf(P,'o',vol);uf(P,'z',faza);uf(P,'px',px/2);uf(P,'gp',gap?1:.35);oyk+=((hol==='oyla'?1:0)-oyk)*Math.min(1,dt*5);uf(P,'oy',oyk);uf(P,'fd',1-sil(0,.45,mor));C.forEach((c,i)=>uf(P,'R'+i,...c));G.drawArrays(G.TRIANGLE_STRIP,0,4)}
  {const P=PP;G.useProgram(P.p);G.bindBuffer(G.ARRAY_BUFFER,FB[kim]||FB['']);[['s',3,0],['f',2,12],['q',3,20],['k',1,32]].forEach(([n,k,b])=>{const l=G.getAttribLocation(P.p,n);G.enableVertexAttribArray(l);G.vertexAttribPointer(l,k,G.FLOAT,false,36,b)});
    uf(P,'t',t);uf(P,'o',vol);uf(P,'m',mor);uf(P,'z',faza);uf(P,'D',D);uf(P,'S',w);C.forEach((c,i)=>uf(P,'R'+i,...c));G.drawArrays(G.POINTS,0,N)}
  el.style.setProperty('--qn',(.2+vol*.4)*(1-mor*.4))}
addEventListener('pointermove',e=>{if(!ishla)return;const b=el.getBoundingClientRect();mx=Math.max(-1,Math.min(1,(e.clientX-b.left-b.width/2)/innerWidth*1.6));my=Math.max(-1,Math.min(1,(e.clientY-b.top-b.height*.4)/innerHeight*1.6))},{passive:true});
root.Qiyofa={
  // f: hozirgi ovoz kuchi va og'iz enini qaytaradi: [0..1, -1..1]; null bo'lsa taxminiy harakat
  och(k,f,x){tur=x==='odam'||x==='real'&&k==='Nova'?x:'yadro';if(tur==='real')k='NovaReal';try{if(!el){qur();cv.addEventListener('webglcontextlost',e=>{e.preventDefault();OT={};yuk={}});cv.addEventListener('webglcontextrestored',()=>{gl();if(tur!=='yadro')yukla(kim)})}}catch(e){console.warn('qiyofa',e);if(el)el.remove();el=null;return false}
    if(kim!==k||!ishla){mor=0;oxGap=-9999}kim=k;ovoz=f;el.style.setProperty('--qr',RANG[k][0]);if(tur!=='yadro')yukla(k);el.classList.toggle('yd',tur==='yadro');if(!ishla){ishla=true;hol='oyla';songi=0;raf=requestAnimationFrame(kadr)}el.classList.add('on');return true},
  holat(h){hol=h},yop(){if(!ishla)return;ishla=false;cancelAnimationFrame(raf);el.classList.remove('on')},ochiq:()=>ishla,sinov:(n)=>{if(n){imo={n,t0:t,d:4,s:1};imoN=t+5}return{yaw,pit,tilt,lag,jil,mor,ogz,vol,hol,eni}}};
})(window);
