/* Nova va Mirrixning ko'rinishi: jim turganda nurli shar, gapirganda chizilgan qahramon.
   Rasm bitta, og'iz, qovoq, qorachiq, qosh, bosh va soch shaderda siljitiladi. Rasmlar original, shu sayt uchun chizilgan. */
(root=>{'use strict';
const I_s=I=>I?I.s:1,sil=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)},sin=Math.sin,BOY=2.7,VER='?v=2';
const RANG={Nova:['95,227,255','190,150,255','255,130,205'],Mirrix:['90,150,255','130,200,255','255,205,120']};RANG.NovaReal=RANG.NovaNur=RANG.Nova;
// nuqtalar rasm pikselida (992x992): ustki va pastki qovoq, og'iz chizig'i, og'iz markazi, yuz markazi va iyak
const ODAM={Nova:{u1:[[368,352],[384,342],[400,336],[416,334],[432,338],[445,348],[457,363]],d1:[[368,352],[382,364],[396,372],[411,376],[426,374],[441,370],[457,363]],u2:[[539,363],[550,350],[563,340],[579,335],[596,336],[609,343],[622,354]],d2:[[539,363],[554,370],[571,375],[588,375],[602,371],[613,364],[622,354]],
 m:[[449,486],[462,490],[480,490],[497,492],[515,489],[530,490],[545,485]],o:[497,37,30,23],yuz:[497,390,575],kip:[19,8],qo:[[438,302],[560,300],[0,0]],soch:9,tepa:0,yon:.04},
NovaReal:{u1:[[382,384],[394,373],[402,369],[416,367],[430,370],[444,378],[458,390]],d1:[[382,384],[392,389],[403,393],[416,395],[430,393],[444,391],[458,390]],u2:[[538,387],[550,377],[563,367],[578,364],[592,365],[604,372],[616,380]],d2:[[538,387],[550,389],[564,390],[578,391],[592,389],[604,386],[616,380]],
 m:[[427,546],[447,552],[470,551],[497,554],[522,552],[545,550],[567,543]],o:[497,50,21,29],yuz:[497,430,655],kip:[8,6],qo:[[465,350],[533,348],[2,2]],soch:3.5,tepa:0,yon:.09,rl:1},
Mirrix:{u1:[[356,381],[372,376],[388,374],[404,374],[420,376],[436,384],[451,394]],d1:[[356,381],[371,393],[386,400],[401,402],[416,401],[432,397],[451,394]],u2:[[541,394],[556,383],[571,375],[587,373],[603,373],[619,374],[634,377]],d2:[[541,394],[557,396],[572,398],[587,399],[602,397],[618,390],[634,377]],
 m:[[432,551],[447,554],[470,554],[497,555],[525,553],[548,552],[562,548]],o:[497,48,30,26],yuz:[497,430,660],kip:[13,4],qo:[[455,358],[538,356],[10,10]],soch:3,tepa:.03,yon:.1}};
const OV='attribute vec2 a;varying vec2 p;void main(){p=(a-vec2(.05,.1))/.9*992.;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}',
OF=`precision highp float;varying vec2 p;uniform sampler2D T,K;uniform vec2 U1[7],D1[7],U2[7],D2[7],M[7],kp,gz;uniform vec4 oz,hd,yu;uniform vec3 qs[2];uniform vec4 ge;uniform vec2 c;uniform float nr,ka,zo,rl,bd,t,o,en,re,soch,tepa,yon,qk,vq;uniform vec3 R0;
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
 if(nr>.5){float iz=n.y*9.+n.x*2.5+ns(n*7.)*2.2,ti=.95+1.05*pow(.5+.5*sin(iz-t*2.1),4.)+vq*1.5*pow(.5+.5*sin(iz*1.7-t*7.),2.);C.rgb*=ti;float ku=max(0.,-ka),iq=max(0.,ka);C.rgb=mix(C.rgb,vec3(dot(C.rgb,vec3(.3,.4,.3)))*vec3(.45,.72,1.25),ku*.75);C.rgb=mix(C.rgb,C.rgb*vec3(1.12,1.02,.72)+vec3(.05,.02,0.),iq*.55);C.rgb+=vec3(1.,.72,.28)*zo*.35*(.5+.5*sin(t*2.6))*C.rgb.g;}
 C.rgb*=C.a;
 if(ich>0.&&nr>.5)C.rgb*=1.-ich;if(ich>0.&&nr<.5){float f=(yy-yq)/max(1.,op);vec3 I=mix(vec3(.30,.07,.10),vec3(.17,.03,.06),f);
  float th=min(oz.z*.2,op*.3),ti=1.-smoothstep(th,th+1.6,yy-yq);I=mix(I,vec3(.10,.03,.035),rl*.75);I=mix(I,mix(vec3(.97,.94,.95)*(1.-.25*nx*nx),vec3(.74,.67,.62)*(1.-.75*nx*nx)*(.72+.28*smoothstep(0.,th,yy-yq)),rl),ti*(1.-smoothstep(.62-.12*rl,.86,abs(nx))));
  vec2 tl=vec2(nx/.72,(pa-yy)/max(1.,op*.42));I=mix(I,mix(vec3(.86,.40,.44),vec3(.42,.17,.17),rl),(1.-smoothstep(.75-.35*rl,1.,length(tl)))*(1.-.35*rl));C.rgb=mix(C.rgb,I,ich);}
 n=p/992.;float ch2=ns(p*.02)*.5+ns(p*.07)*.3+ns(p*.3)*.2,k=re*1.62-(1.-n.y)*.32-ch2*.18,al=smoothstep(0.,.06,k),qr=al*(1.-smoothstep(.05,.2,k));
 al*=(1.-smoothstep(.74,.97,n.y+.02*sin(n.x*20.+t)))*smoothstep(0.,max(tepa,.001),q.y/992.)*smoothstep(0.,yon,q.x/992.)*smoothstep(0.,yon,1.-q.x/992.);
 C.rgb*=.988+.012*sin(p.y*.9-t*4.)*(1.-rl);C.rgb+=R0*C.a*(qr*.9+vq*.05*(1.-rl));
 gl_FragColor=C*al;}`,
PV=`attribute vec3 s;attribute vec2 f;attribute vec3 q;attribute float k;uniform float t,o,m,z,D,S,e2;varying vec4 v;uniform vec3 R0,R1,R2;
vec3 rx(vec3 a,float w){float c=cos(w),s=sin(w);return vec3(a.x,a.y*c-a.z*s,a.y*s+a.z*c);}vec3 ry(vec3 a,float w){float c=cos(w),s=sin(w);return vec3(a.x*c+a.z*s,a.y,a.z*c-a.x*s);}vec3 rz(vec3 a,float w){float c=cos(w),s=sin(w);return vec3(a.x*c-a.y*s,a.x*s+a.y*c,a.z);}
void main(){float rn=q.y,e=smoothstep(0.,1.,clamp(m*1.7-rn*.7,0.,1.)),br;vec3 a=s;
 float kt=0.;
 if(k<1.5){a*=.85+o*1.15+.05*sin(t*3.+rn*9.);a=ry(rx(a,z*1.1),z*1.6);br=.75+o*.6;}
 // Nova: ochilib-yopiladigan gul va uning atrofida oqayotgan ipak tasmalar
 else if(k<5.5){float u=s.x,w=s.y,l=s.z,g=.55+.45*abs(cos(u*2.5+l*1.05)),r=(.27+.135*l)*w*g*(1.+o*.42+.05*sin(t*1.3+l*2.));float u2=u+z*(.10-.07*l)+.18*sin(w*3.+t*.9);
  a=vec3(cos(u2)*r,.34*w*w*(1.25-l*.5)*(1.-o*.55)-.08+.018*sin(u*6.+t*2.2+l),sin(u2)*r);a=rz(rx(a,1.12+.13*sin(t*.55)),.12*sin(t*.4));br=.30+1.25*pow(w,4.)+.25*o;}
 else if(k<6.5){float u=s.x,l=s.y,r=.575+.022*l+(.03+.07*o)*sin(u*(3.+l)+t*(1.1+l*.35)+l*2.1)+s.z*.012;a=vec3(cos(u+z*.12)*r,sin(u+z*.12)*r,.16*sin(u*2.+t*.9+l*1.7));br=.42+.5*pow(.5+.5*sin(u*2.-t*1.4+l*2.),2.);}
 // Mirrix: qirrali kristall, ichida teskari aylanuvchi kichigi, atrofida uchta tekis orbita
 else if(k<7.5){a=ry(rx(a*(1.+o*.13),.35+z*.23),z*.42);br=.62+.45*o;kt=1.;}
 else if(k<8.5){a=rx(rz(a*(1.+o*.5),z*-.55),z*-.8);br=1.;kt=1.;}
 else{float l=s.y,u=s.x+z*(.35-.16*l)*(l>.5&&l<1.5?-1.:1.),r=.56+.012*s.z;a=vec3(cos(u)*r,0.,sin(u)*r);a=rz(a,1.0472*l+.26);a=rx(a,.42);br=.75*pow(fract(s.x/6.2832),1.6)+.12;}
 float pr=3.2/(3.2-a.z),bk=.35+.65*smoothstep(-.7,.6,a.z);vec2 P=mix(a.xy*pr*.92,f/1.35*.9-vec2(0.,.1),e);if(m>0.)P+=normalize(s).xy*sin(e*3.1416)*.18*(rn-.3);gl_Position=vec4(P,0.,1.);
 gl_PointSize=D*mix((k<1.5?1.7:k<5.5?1.75:1.95)*pr,2.,e)*clamp(S/460.,.62,1.35);
 vec3 C=q.z<.5?R0:q.z<1.5?R1:R2;if(k>.5&&k<1.5)C=mix(C,vec3(1.),.6);v=vec4(C,mix(br*bk*(kt>.5?.75+.25*rn:.45+.55*rn),q.x,e)*(1.-smoothstep(.62,.95,m)*.95));}`,
YN=`precision highp float;varying vec2 p;uniform sampler2D B;uniform float t,o,z,px,gp,oy,fd,ka,zo;uniform vec3 R0,R1,R2;const float T=6.2831853;
float ln(float r,float a,float w){float u=1.4/px;return smoothstep(w+u,w-u*.4,abs(r-a));}
void main(){vec2 c=(p/992.-.5)*2.;c.y=-c.y;float r=length(c),a=atan(c.y,c.x),h=a/T+.5,u=1.6/px;vec3 C=vec3(0.);if(r>1.){gl_FragColor=vec4(0.);return;}
 C+=mix(R2,vec3(1.),.6)*exp(-r*r*(40.-16.*o))*(.5+.7*o);C+=mix(R1,R2,.5)*exp(-r*r*6.)*(.18+.3*o);C+=R0*exp(-pow((r-.62)*5.,2.))*.05;
 // ovoz to'lqini ipak tolalar bo'lib tebranadi
 float x=abs(fract(h+.25)*2.-1.),am=texture2D(B,vec2(x*.9+.03,.5)).r;
 for(int i=0;i<7;i++){float f=float(i),q=f/6.,y2=1.-abs(1.-(x*.85+q*.3)),am2=(texture2D(B,vec2(y2*.9+.03,.5)).r+texture2D(B,vec2(y2*.9+.055,.5)).r+texture2D(B,vec2(y2*.9+.08,.5)).r)/3.,rr=.755+.012*f*(.4+oy*.3)+(.012+.105*am2)*sin(a*(4.+mod(f,3.))+t*(1.1+.33*f)*(mod(f,2.)<.5?1.:-1.)+f*1.7)+.03*am,d=abs(r-rr),ip=smoothstep(.0022+u,.0,d)+.0035/(d+.012)*.42;
  C+=mix(mix(R0,R1,min(1.,q*2.)),R2,max(0.,q*2.-1.))*ip*(.20+.55*am2+.12*sin(a*2.+t*.8+f))*smoothstep(1.,.93,r);}
 // o'ylaganda yulduz changi aylanib o'tadi
 float iz=fract(h-z*.2);C+=mix(R2,vec3(1.),.5)*exp(-pow((r-.665)*42.,2.))*pow(iz,6.)*smoothstep(1.,.985,iz)*oy*1.5;
 // mayda uchqunlar
 for(int i=0;i<9;i++){float f=float(i),w=f*2.399+z*(.10+.03*mod(f,4.)),rr=.70+.23*fract(f*.618)+.02*sin(t*1.3+f*3.);vec2 q=c-vec2(cos(w),sin(w))*rr;float l=length(q),y=.35+.65*pow(.5+.5*sin(t*(1.4+f*.21)+f*5.),3.);C+=mix(R2,vec3(1.),.45)*(smoothstep(.007+u,.002,l)+.16*exp(-l*l*2600.))*y;}
 for(int i=0;i<3;i++){float f=fract(t*.42+float(i)/3.),rr=.18+f*.5+.018*sin(a*5.+t*2.+float(i)*2.);C+=R2*exp(-pow((r-rr)*70.,2.))*(1.-f)*o*gp*.8;}
 C*=fd;float q=max(C.r,max(C.g,C.b));gl_FragColor=vec4(C,clamp(q*.7+.62*smoothstep(1.,.55,r)*fd,0.,1.));}`,
YM=`precision highp float;varying vec2 p;uniform sampler2D B;uniform float t,o,z,px,gp,oy,fd,ka,zo;uniform vec3 R0,R1,R2;const float T=6.2831853;
float ln(float r,float a,float w){float u=1.4/px;return smoothstep(w+u,w-u*.4,abs(r-a));}
float kp(vec2 c,float n,float w){float a=atan(c.y,c.x)+w,s=T/n;return cos(floor(.5+a/s)*s-a)*length(c);}
void main(){vec2 c=(p/992.-.5)*2.;c.y=-c.y;float r=length(c),a=atan(c.y,c.x),h=a/T+.5,u=1.6/px;vec3 C=vec3(0.);if(r>1.){gl_FragColor=vec4(0.);return;}
 C+=mix(R0,vec3(1.),.55)*exp(-r*r*(52.-20.*o))*(.6+.7*o);C+=R0*exp(-r*r*7.5)*(.15+.27*o);
 // olti burchakli ramkalar
 float g1=kp(c,6.,z*.09),s1=fract(h*6.+z*.09/T*6.);C+=R0*ln(g1,.60,.0024)*.7;C+=R2*ln(g1,.635,.007)*step(.30,s1)*step(s1,.70)*(.85+.4*o);
 float g2=kp(c,6.,-z*.05+.5236);C+=R1*ln(g2,.655,.0016)*.35;
 // aniq shkala
 float n=72.,q0=h*n,d=abs(fract(q0)-.5)/n*T*r,uz=mod(floor(q0),6.)<.5?.032:.014;C+=R1*smoothstep(.0022+u,.0022-u*.4,d)*step(.728,r)*step(r,.728+uz)*(uz>.02?1.:.45);
 // ovoz: 48 ustun, har biri g'ishtchalardan
 float m=48.,k=(floor(h*m)+.5)/m,x=abs(fract(k+.25)*2.-1.),am=texture2D(B,vec2(x*.92+.03,.5)).r,dd=abs(fract(h*m)-.5)/m*T*r,ro=(r-.785)/.0235,gi=floor(ro),soni=1.+floor(am*6.5);
 float us=smoothstep(.034+u,.034-u*.4,dd)*step(0.,ro)*step(gi,5.5)*smoothstep(.10,.16,fract(ro))*smoothstep(.90,.84,fract(ro));C+=us*(gi<soni?mix(R0,R2,smoothstep(1.,5.,gi))*(.75+.5*am):R0*.07);
 // tashqi yoylar va nishon belgilar
 float s2=fract(h*4.+.5-z*.03);C+=R0*ln(r,.955,.0035)*step(.12,s2)*step(s2,.88)*.75;C+=R2*ln(r,.975,.0016)*step(.40,s2)*step(s2,.60);
 for(int i=0;i<4;i++){float w=float(i)*T/4.-z*.03*T/4.;vec2 e=vec2(cos(w),sin(w)),b=vec2(dot(c,e),dot(c,vec2(-e.y,e.x)));float v=(b.x-.925);C+=R2*step(0.,v)*step(v,.034)*smoothstep(u,-u,abs(b.y)-v*.62)*.95;}
 C+=vec3(1.,.78,.36)*zo*(ln(r,.915,.004)*(.4+.6*pow(.5+.5*sin(t*2.6),2.))+exp(-r*r*40.)*.25*(.5+.5*sin(t*2.6)));
 // o'ylaganda radar nuri
 float iz=fract(h-z*.2);C+=mix(R0,vec3(1.),.25)*pow(iz,9.)*oy*(.38*smoothstep(.6,.5,r)*step(.12,r)+1.3*ln(r,.70,.008));
 for(int i=0;i<3;i++){float f=fract(t*.6+float(i)/3.),gg=kp(c,6.,z*.09);C+=R0*ln(gg,.16+f*.44,.0035)*(1.-f)*o*gp;}
 C*=fd;float q=max(C.r,max(C.g,C.b));gl_FragColor=vec4(C,clamp(q*.7+.62*smoothstep(1.,.55,r)*fd,0.,1.));}`,
NA=`precision highp float;varying vec2 p;uniform sampler2D B;uniform float t,o,z,px,gp,oy,fd,ka,zo;uniform vec3 R0,R1,R2;const float T=6.2831853;
float sp(float x){x=1.-abs(1.-x);return(texture2D(B,vec2(x*.88+.03,.5)).r+texture2D(B,vec2(x*.88+.06,.5)).r+texture2D(B,vec2(x*.88+.09,.5)).r)/3.;}
const vec3 PU=vec3(1.,.42,.72),SH=vec3(1.,.72,.62),BI=vec3(.56,.36,1.),MO=vec3(.36,.82,1.),OQ=vec3(1.,.96,.98);
// C ustiga c rangni a zichlik bilan qo'yadi
void ust(inout vec4 C,vec3 c,float a){C=vec4(mix(C.rgb,c,a),C.a+(1.-C.a)*a);}
vec3 kam(float x){return .5+.5*cos(T*(x+vec3(0.,.33,.62)));}
void main(){vec2 c=(p/992.-.5)*2.;c.y=-c.y;float r=length(c),a=atan(c.y,c.x),h=a/T+.5,u=1.8/px;if(r>1.){gl_FragColor=vec4(0.);return;}vec4 C=vec4(0.);vec3 G=vec3(0.);float x=abs(fract(h+.25)*2.-1.);

 float am=sp(x),Rr=.60+.025*sin(t*.9)*.4+.05*o+(.008+.055*o)*(sin(a*3.+t*1.7)*.6+sin(a*5.-t*2.3)*.4)+.05*am*o,q=r/Rr;
 G+=mix(BI,PU,.5+.5*sin(a+t*.4))*(.30+.55*o)*exp(-max(0.,r-Rr)*(9.-3.5*o))*smoothstep(Rr-.03,Rr+.01,r);
 if(q<1.02){vec2 n=c/Rr;float zz=sqrt(max(0.,1.-min(1.,q*q)));
  // ipak burmalari: koordinata qayta-qayta egiladi
  vec2 w=n*(1.25-.35*zz)+vec2(.2*sin(z*.3),.2*cos(z*.23));float tt=z*.55;
  for(int i=1;i<6;i++){float f=float(i);w.x+=.62/f*sin(f*1.55*w.y+tt*.9+f*1.3);w.y+=.62/f*cos(f*1.40*w.x+tt*.7+f*2.1);}
  float m1=.5+.5*sin(w.x*1.7+w.y*.9),m2=.5+.5*sin(w.y*1.9-w.x*.6+1.2),fo=sin(w.x*2.3+w.y*2.),ri=pow(1.-abs(fo),7.),so=smoothstep(-.2,-1.,fo);
  vec3 k=mix(BI*.62,PU,m1);k=mix(k,MO,m2*m2*.62);k=mix(k,SH,pow(m1*(1.-m2),1.5)*.9);k*=.50+.62*m1+.25*zz;k=mix(k,k*vec3(.62,.40,.78),so*.8);k+=OQ*ri*(.42+.25*o);
  k+=mix(PU,OQ,.55)*exp(-q*q*(8.-3.*o))*(.10+.42*o);
  k=mix(k,k.bgr*vec3(.55,.75,1.05),max(0.,-ka)*.6);k=mix(k,k*vec3(1.12,1.,.80)+vec3(.06,.02,0.),max(0.,ka)*.5);float fr=pow(1.-zz,2.6);k=mix(k,kam(a/T*1.+q*.6+t*.05)*.55+vec3(.5,.32,.62),fr*.72);k+=OQ*pow(fr,4.)*.55;
  // shisha yaltirashi
  vec2 b=n-vec2(-.36,.50);b=vec2(b.x*.82+b.y*.57,-b.x*.57+b.y*.82);k+=OQ*.62*smoothstep(1.,.0,length(b/vec2(.40,.17)));vec2 b2=n-vec2(.42,-.62);k+=mix(MO,OQ,.4)*.28*smoothstep(1.,0.,length(b2/vec2(.34,.15)));
  k=mix(vec3(dot(k,vec3(.33))),k,1.55);k=max(k,vec3(0.));k/=max(1.,max(k.r,max(k.g,k.b)));ust(C,min(k,vec3(1.)),smoothstep(Rr+u,Rr-u,r));}
 for(int i=0;i<3;i++){float f=float(i),ra=.76+.028*f+(.006+.085*sp(x*.9+f*.2))*sin(a*(4.+f)+t*(1.5+.4*f)*(mod(f,2.)<.5?1.:-1.)+f*2.),d=abs(r-ra);G+=mix(i==0?PU:i==1?BI:MO,OQ,.25)*(smoothstep(.0028+u,0.,d)*.75+.0032/(d+.012)*.5)*(.35+.65*o+.15*sin(a*2.+t+f));}
 {float iz=fract(h-z*.2);G+=mix(PU,OQ,.6)*exp(-pow((r-.76)*46.,2.))*pow(iz,7.)*smoothstep(1.,.985,iz)*oy*1.6;}
 {float zr=.965,py=.5+.5*sin(t*2.6);G+=vec3(1.,.78,.36)*zo*(smoothstep(.0035+u,0.,abs(r-zr))*(.45+.55*py)+.35*exp(-pow((r-zr)*30.,2.))*py);}
 for(int i=0;i<8;i++){float f=float(i),w=f*2.399+z*(.08+.02*mod(f,3.)),rr=.80+.13*fract(f*.618);vec2 q=c-vec2(cos(w),sin(w))*rr;float y=pow(.5+.5*sin(t*(1.1+f*.17)+f*4.),4.),l=length(q);G+=mix(vec3(1.),kam(f*.17),.3)*y*(.0016/(l+.004)+.00004/(abs(q.x)*abs(q.y)+.00018)*exp(-l*l*500.))*.9;}
 G*=1.-smoothstep(.90,1.,r);vec3 K=C.rgb*C.a+G;K*=fd;gl_FragColor=vec4(K,clamp(max(C.a,max(G.r,max(G.g,G.b))*.7)*fd,0.,1.));}`,
NB=`precision highp float;varying vec2 p;uniform sampler2D B;uniform float t,o,z,px,gp,oy,fd,ka,zo;uniform vec3 R0,R1,R2;const float T=6.2831853;
float sp(float x){x=1.-abs(1.-x);return(texture2D(B,vec2(x*.88+.03,.5)).r+texture2D(B,vec2(x*.88+.06,.5)).r+texture2D(B,vec2(x*.88+.09,.5)).r)/3.;}
const vec3 PU=vec3(1.,.42,.72),SH=vec3(1.,.72,.62),BI=vec3(.56,.36,1.),MO=vec3(.36,.82,1.),OQ=vec3(1.,.96,.98);
// C ustiga c rangni a zichlik bilan qo'yadi
void ust(inout vec4 C,vec3 c,float a){C=vec4(mix(C.rgb,c,a),C.a+(1.-C.a)*a);}
vec3 kam(float x){return .5+.5*cos(T*(x+vec3(0.,.33,.62)));}

// bitta gulbarg: q.x o'q bo'ylab 0..1, q.y ko'ndalang
void barg(inout vec4 C,vec2 c,float n,float bu,float L,float W,vec3 ich,vec3 uch,float ko,float u){float s=T/n,a=atan(c.y,c.x)-bu,k=floor(a/s+.5)*s+bu,e=cos(k),f=sin(k);vec2 q=vec2(c.x*e+c.y*f,-c.x*f+c.y*e);float X=q.x/L;if(X<0.||X>1.)return;
 float w=W*pow(max(0.,sin(3.14159*pow(X,.80))),.78)*(1.-.10*X),d=abs(q.y)-w;float al=smoothstep(u,-u,d);if(al<=0.)return;float y=q.y/max(w,.001);
 vec3 k2=mix(ich,uch,smoothstep(.12,.95,X));k2*=.58+.36*(1.-y*y)+.18*y;k2+=OQ*.40*pow(abs(y),7.)*smoothstep(.12,.7,X);k2+=OQ*.13*exp(-y*y*60.)*smoothstep(.1,.5,X)*(1.-X);k2+=OQ*.16*smoothstep(.80,1.,X);k2+=kam(X*.8+y*.25+t*.06)*.10;k2*=mix(.30,1.,smoothstep(.0,.62,X));
 float so=smoothstep(.09,0.,d);C.rgb*=1.;ust(C,min(k2,vec3(1.)),al*ko);}
void main(){vec2 c=(p/992.-.5)*2.;c.y=-c.y;float r=length(c),a=atan(c.y,c.x),h=a/T+.5,u=1.8/px;if(r>1.){gl_FragColor=vec4(0.);return;}vec4 C=vec4(0.);vec3 G=vec3(0.);float x=abs(fract(h+.25)*2.-1.);

 float ku=max(0.,-ka),iq=max(0.,ka),och=.92+.05*sin(t*.8)+.16*o-.22*ku+.05*iq,v=z*.09;G+=mix(BI,PU,.4)*exp(-r*r*3.4)*(.22+.42*o);
 for(int i=0;i<2;i++){float f=float(i),ra=.815+.035*f+(.006+.07*sp(x*.9+f*.25))*sin(a*(5.+f)+t*(1.4+.5*f)*(i==0?1.:-1.)),d=abs(r-ra);G+=mix(i==0?PU:MO,OQ,.3)*(smoothstep(.0026+u,0.,d)*.7+.003/(d+.012)*.45)*(.4+.6*o);}
 barg(C,c,9.,v*.6,.74*och,.165,vec3(.30,.20,.72),vec3(.46,.72,1.),.80,u);
 barg(C,c,9.,v*.6+T/18.,.66*och,.165,vec3(.42,.20,.80),vec3(.72,.56,1.),.88,u);
 barg(C,c,8.,-v*.5+.2,.54*och,.155,vec3(.50,.08,.56),vec3(.96,.40,.74),.94,u);
 barg(C,c,8.,-v*.5+.2+T/16.,.44*och,.135,vec3(.62,.08,.46),vec3(1.,.52,.76),.95,u);
 barg(C,c,6.,v+.4,.325*och,.115,vec3(.76,.14,.40),vec3(1.,.68,.78),.97,u);barg(C,c,6.,v+.4+T/12.,.225*och,.085,vec3(.86,.26,.38),vec3(1.,.82,.80),.98,u);
 C.rgb=mix(C.rgb,vec3(dot(C.rgb,vec3(.30,.40,.30)))*vec3(.50,.72,1.22),ku*.72);C.rgb*=1.-.12*ku;C.rgb=mix(C.rgb,C.rgb*vec3(1.08,1.02,.86)+vec3(.05,.025,0.),iq*.6);G+=vec3(1.,.72,.25)*zo*exp(-r*r*70.)*(.35+.35*sin(t*3.));
 G+=vec3(1.,.86,.66)*exp(-r*r*(230.-120.*o))*(.62+.35*o)+PU*exp(-r*r*16.)*(.05+.24*o);
 for(int i=0;i<16;i++){float f=float(i),w=f*2.399+v*2.,rr=.022+.0058*f;vec2 q=c-vec2(cos(w),sin(w))*rr*(1.+o*.6);G+=vec3(1.,.90,.62)*smoothstep(.0085+u,.002,length(q))*.75;}
 for(int i=0;i<3;i++){float f=fract(t*.45+float(i)/3.);G+=mix(PU,OQ,.4)*exp(-pow((r-.2-f*.55)*55.,2.))*(1.-f)*o*gp*.45;}
 {float iz=fract(h-z*.2);G+=mix(PU,OQ,.6)*exp(-pow((r-.83)*46.,2.))*pow(iz,7.)*smoothstep(1.,.985,iz)*oy*1.5;}
 {float zr=.965,py=.5+.5*sin(t*2.6);G+=vec3(1.,.78,.36)*zo*(smoothstep(.0035+u,0.,abs(r-zr))*(.45+.55*py)+.35*exp(-pow((r-zr)*30.,2.))*py);}
 for(int i=0;i<8;i++){float f=float(i),w=f*2.399+z*(.08+.02*mod(f,3.)),rr=.80+.13*fract(f*.618);vec2 q=c-vec2(cos(w),sin(w))*rr;float y=pow(.5+.5*sin(t*(1.1+f*.17)+f*4.),4.),l=length(q);G+=mix(vec3(1.),kam(f*.17),.3)*y*(.0016/(l+.004)+.00004/(abs(q.x)*abs(q.y)+.00018)*exp(-l*l*500.))*.9;}
 G*=1.-smoothstep(.90,1.,r);vec3 K=C.rgb*C.a+G;K*=fd;gl_FragColor=vec4(K,clamp(max(C.a,max(G.r,max(G.g,G.b))*.7)*fd,0.,1.));}`,
NC=`precision highp float;varying vec2 p;uniform sampler2D B;uniform float t,o,z,px,gp,oy,fd,ka,zo;uniform vec3 R0,R1,R2;const float T=6.2831853;
float sp(float x){x=1.-abs(1.-x);return(texture2D(B,vec2(x*.88+.03,.5)).r+texture2D(B,vec2(x*.88+.06,.5)).r+texture2D(B,vec2(x*.88+.09,.5)).r)/3.;}
const vec3 PU=vec3(1.,.42,.72),SH=vec3(1.,.72,.62),BI=vec3(.56,.36,1.),MO=vec3(.36,.82,1.),OQ=vec3(1.,.96,.98);
// C ustiga c rangni a zichlik bilan qo'yadi
void ust(inout vec4 C,vec3 c,float a){C=vec4(mix(C.rgb,c,a),C.a+(1.-C.a)*a);}
vec3 kam(float x){return .5+.5*cos(T*(x+vec3(0.,.33,.62)));}
void main(){vec2 c=(p/992.-.5)*2.;c.y=-c.y;float r=length(c),a=atan(c.y,c.x),h=a/T+.5,u=1.8/px;if(r>1.){gl_FragColor=vec4(0.);return;}vec4 C=vec4(0.);vec3 G=vec3(0.);float x=abs(fract(h+.25)*2.-1.);

 G+=mix(PU,OQ,.55)*exp(-r*r*(46.-26.*o))*(.8+.7*o)+mix(BI,PU,.6)*exp(-r*r*7.)*(.24+.5*o);
 // buralib oqadigan ipak tasmalar: eni nolga tushgan joyda tasma o'girilib, orqa rangini ko'rsatadi
 for(int i=0;i<6;i++){float f=float(i),k=2.+mod(f,3.),s=mod(f,2.)<.5?1.:-1.,am=sp(x*.8+f*.17),ra=.50+.035*(f-2.5)+(.07+.05*o)*sin(a*k+s*z*.45+f*1.9)+.03*sin(a*(k+3.)-s*z*.3+f),bu=sin(a*(1.+mod(f,2.))+s*z*.5+f*1.1+.6*sin(a+z*.2)),w=(.075+.10*am*(.4+o))*bu,y=(r-ra)/(abs(w)+.004);
  if(abs(y)<1.15){vec3 A=i==0?PU:i==1?MO:i==2?BI:i==3?mix(SH,PU,.35):i==4?PU:BI,Z=i==0?BI:i==1?BI*.8:i==2?PU:i==3?PU:i==4?MO:SH;vec3 k2=bu>0.?A:mix(Z,PU,.25)*.86;float sh=.62+.40*pow(.5+.5*sin(y*1.9+a*k+s*z*.7+f),1.6);k2*=sh;k2+=OQ*.75*pow(max(0.,1.-abs(y-.35*sin(a*2.+f+t*.4))),9.);k2+=OQ*.35*smoothstep(.80,1.,abs(y));float e=u/(abs(w)+.004);ust(C,min(k2,vec3(1.)),smoothstep(1.+e,1.-e,abs(y))*.84);}}
 C.rgb=mix(C.rgb,C.bgr*vec3(.6,.75,1.05),max(0.,-ka)*.55);C.rgb=mix(C.rgb,C.rgb*vec3(1.1,1.02,.82)+vec3(.04,.02,0.),max(0.,ka)*.5);
 for(int i=0;i<2;i++){float f=float(i),ra=.845+.03*f+(.005+.075*sp(x*.9+f*.25))*sin(a*(5.+f)+t*(1.4+.5*f)*(i==0?1.:-1.)),d=abs(r-ra);G+=mix(i==0?PU:MO,OQ,.3)*(smoothstep(.0026+u,0.,d)*.7+.003/(d+.012)*.45)*(.35+.65*o);}
 {float iz=fract(h-z*.2);G+=mix(PU,OQ,.6)*exp(-pow((r-.855)*46.,2.))*pow(iz,7.)*smoothstep(1.,.985,iz)*oy*1.5;}
 {float zr=.965,py=.5+.5*sin(t*2.6);G+=vec3(1.,.78,.36)*zo*(smoothstep(.0035+u,0.,abs(r-zr))*(.45+.55*py)+.35*exp(-pow((r-zr)*30.,2.))*py);}
 for(int i=0;i<8;i++){float f=float(i),w=f*2.399+z*(.08+.02*mod(f,3.)),rr=.80+.13*fract(f*.618);vec2 q=c-vec2(cos(w),sin(w))*rr;float y=pow(.5+.5*sin(t*(1.1+f*.17)+f*4.),4.),l=length(q);G+=mix(vec3(1.),kam(f*.17),.3)*y*(.0016/(l+.004)+.00004/(abs(q.x)*abs(q.y)+.00018)*exp(-l*l*500.))*.9;}
 G*=1.-smoothstep(.90,1.,r);vec3 K=C.rgb*C.a+G;K*=fd;gl_FragColor=vec4(K,clamp(max(C.a,max(G.r,max(G.g,G.b))*.7)*fd,0.,1.));}`,
ND=`precision highp float;varying vec2 p;uniform sampler2D B;uniform float t,o,z,px,gp,oy,fd,ka,zo;uniform vec3 R0,R1,R2;const float T=6.2831853;
float sp(float x){x=1.-abs(1.-x);return(texture2D(B,vec2(x*.88+.03,.5)).r+texture2D(B,vec2(x*.88+.06,.5)).r+texture2D(B,vec2(x*.88+.09,.5)).r)/3.;}
const vec3 PU=vec3(1.,.42,.72),SH=vec3(1.,.72,.62),BI=vec3(.56,.36,1.),MO=vec3(.36,.82,1.),OQ=vec3(1.,.96,.98);
// C ustiga c rangni a zichlik bilan qo'yadi
void ust(inout vec4 C,vec3 c,float a){C=vec4(mix(C.rgb,c,a),C.a+(1.-C.a)*a);}
vec3 kam(float x){return .5+.5*cos(T*(x+vec3(0.,.33,.62)));}
float h3(vec3 q){q=fract(q*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 q){return n3(q)*.52+n3(q*2.1+3.7)*.27+n3(q*4.3+9.1)*.14+n3(q*8.7+1.3)*.07;}
vec3 olov(float x,float i){vec3 w=mix(vec3(.30,.02,.20),vec3(1.,.20,.50),smoothstep(0.,.42,x));w=mix(w,vec3(1.,.62,.34),smoothstep(.36,.70,x));w=mix(w,vec3(1.,.95,.84),smoothstep(.66,1.,x));
 vec3 s=mix(vec3(.05,.04,.28),vec3(.34,.24,.95),smoothstep(0.,.42,x));s=mix(s,vec3(.42,.70,1.),smoothstep(.36,.72,x));s=mix(s,vec3(.92,.97,1.),smoothstep(.68,1.,x));return mix(s,w,i);}
void main(){vec2 c=(p/992.-.5)*2.;c.y=-c.y;float r=length(c),a=atan(c.y,c.x),h=a/T+.5,u=1.8/px;if(r>1.){gl_FragColor=vec4(0.);return;}vec4 C=vec4(0.);vec3 G=vec3(0.);float x=abs(fract(h+.25)*2.-1.);
 float is=smoothstep(-.60,-.05,ka),kuch=.82+.28*max(0.,ka)-.18*max(0.,-ka),Rr=.43+.012*sin(t*1.1)+.05*o,q=r/Rr;
 // nur toji: ovoz chastotalariga qarab cho'ziladi
 {float e=max(0.,r-Rr*.97),f1=fb(vec3(cos(a),sin(a),0.)*2.6+vec3(0.,0.,r*2.4-t*.55)),f2=n3(vec3(cos(a)*9.,sin(a)*9.,t*.35)),f3=n3(vec3(cos(a)*22.,sin(a)*22.,t*.6-r*2.)),len=(.075+.12*f1+(.10+.36*o)*sp(x)*(.35+f2)+.05*o)*kuch,I=exp(-e/len)*(.35+.75*f1+.55*f2*f2+.35*f3*f3)*smoothstep(Rr*.93,Rr,r);G+=olov(clamp(.24+.52*I,0.,1.),is)*I*.92*kuch*(1.-smoothstep(.62,.98,r)*.85);}
 // to'rt nurli chaqnash
 {float s=(.20+.9*o)*kuch,g=exp(-abs(c.y)*(95.-35.*o))*exp(-abs(c.x)*(4.6-2.2*o))+exp(-abs(c.x)*(95.-35.*o))*exp(-abs(c.y)*(4.6-2.2*o));G+=olov(.86,is)*g*s*(1.-smoothstep(.75,1.,r));}
 if(q<1.02){vec2 n=c/Rr;float zz=sqrt(max(0.,1.-min(1.,q*q))),w=z*.22,cw=cos(w),sw=sin(w);vec3 m=vec3(n.x*cw+zz*sw,n.y,zz*cw-n.x*sw);float f0=fb(m*2.2+vec3(0.,t*.10,t*.07)),f1=fb(m*3.1+f0*1.9+vec3(t*.09,0.,-t*.12)),yo=pow(1.-abs(2.*fb(m*2.4+f1*1.2-t*.05)-1.),6.);
  float v=.06+.98*f1+.20*yo+.30*o-.10*max(0.,-ka)+.30*pow(1.-zz,2.2);v=smoothstep(.22,1.02,v);vec3 k=olov(v,is);k+=olov(.95,is)*yo*(.30+.3*o)+olov(.78,is)*pow(1.-zz,3.)*.85;k*=.94+.12*sin(t*.7);ust(C,min(k*kuch+vec3(.03),vec3(1.)),smoothstep(Rr+u,Rr-u,r));}
 // chekkadan otilib chiqadigan olov yoylari
 for(int i=0;i<4;i++){float f=float(i),w=f*1.7+.6+z*.05+floor(t*.11+f*.27)*2.4,yo=fract(t*.11+f*.27),ku2=sin(yo*3.1416)*(.7+.9*o)*kuch;vec2 b=c-vec2(cos(w),sin(w))*Rr*1.0;float l=length(b),ra=.075+.035*mod(f,2.)+.02*yo;G+=olov(.66,is)*(smoothstep(.007+u,0.,abs(l-ra+.012*sin(a*18.+t*2.+f)))*.9+.0022/(abs(l-ra)+.012))*ku2*smoothstep(Rr*.98,Rr*1.04,r);}
 for(int i=0;i<2;i++){float f=float(i),ra=.86+.03*f+(.004+.05*sp(x*.9+f*.25))*sin(a*(5.+f)+t*(1.3+.4*f)*(i==0?1.:-1.)),d=abs(r-ra);G+=olov(i==0?.55:.8,is)*(smoothstep(.0022+u,0.,d)*.5+.0025/(d+.012)*.35)*(.30+.6*o);}
 {float iz=fract(h-z*.2);G+=olov(.9,is)*exp(-pow((r-.875)*46.,2.))*pow(iz,7.)*smoothstep(1.,.985,iz)*oy*1.6;}
 {float zr=.965,py=.5+.5*sin(t*2.6);G+=vec3(1.,.78,.36)*zo*(smoothstep(.0035+u,0.,abs(r-zr))*(.45+.55*py)+.35*exp(-pow((r-zr)*30.,2.))*py);}
 for(int i=0;i<8;i++){float f=float(i),w=f*2.399+z*(.08+.02*mod(f,3.)),rr=.80+.13*fract(f*.618);vec2 q=c-vec2(cos(w),sin(w))*rr;float y=pow(.5+.5*sin(t*(1.1+f*.17)+f*4.),4.),l=length(q);G+=mix(vec3(1.),kam(f*.17),.3)*y*(.0016/(l+.004)+.00004/(abs(q.x)*abs(q.y)+.00018)*exp(-l*l*500.))*.9;}
 G*=1.-smoothstep(.90,1.,r);vec3 K=C.rgb*C.a+G;K*=fd;gl_FragColor=vec4(K,clamp(max(C.a,max(G.r,max(G.g,G.b))*.7)*fd,0.,1.));}`,
NE=`precision highp float;varying vec2 p;uniform sampler2D B;uniform float t,o,z,px,gp,oy,fd,ka,zo;uniform vec3 R0,R1,R2;const float T=6.2831853;
float sp(float x){x=1.-abs(1.-x);return(texture2D(B,vec2(x*.88+.03,.5)).r+texture2D(B,vec2(x*.88+.06,.5)).r+texture2D(B,vec2(x*.88+.09,.5)).r)/3.;}
const vec3 PU=vec3(1.,.42,.72),SH=vec3(1.,.72,.62),BI=vec3(.56,.36,1.),MO=vec3(.36,.82,1.),OQ=vec3(1.,.96,.98);
// C ustiga c rangni a zichlik bilan qo'yadi
void ust(inout vec4 C,vec3 c,float a){C=vec4(mix(C.rgb,c,a),C.a+(1.-C.a)*a);}
vec3 kam(float x){return .5+.5*cos(T*(x+vec3(0.,.33,.62)));}
void main(){vec2 c=(p/992.-.5)*2.;c.y=-c.y;float r=length(c),a=atan(c.y,c.x),h=a/T+.5,u=1.8/px;if(r>1.){gl_FragColor=vec4(0.);return;}vec4 C=vec4(0.);vec3 G=vec3(0.);float x=abs(fract(h+.25)*2.-1.);
 float iq=max(0.,ka),ku=max(0.,-ka),ur=sin(t*1.25+.6*sin(t*1.25)),pu=.5+.5*ur,y0=.22+.03*sin(t*1.25-1.1),W=.44-.055*pu+.03*o,H=.40+.05*pu+.02*o;vec2 b=vec2(c.x-.03*sin(t*.5),c.y-y0);
 vec3 A=mix(PU,vec3(1.,.62,.48),iq*.6),D=mix(BI,vec3(.25,.35,1.),ku);A=mix(A,vec3(.42,.45,1.),ku*.75);
 G+=mix(D,A,.4)*exp(-dot(c-vec2(0.,.18),c-vec2(0.,.18))*4.2)*(.26+.5*o);
 // ingichka paypaslagichlar
 for(int i=0;i<13;i++){float f=float(i),k=f/12.*2.-1.,y=-b.y;if(y<-.02)continue;float X=k*W*.90*(1.-.15*y)+(.014+.05*y+.05*o*sp(abs(k)+y*.4))*sin(y*(7.+mod(f,3.))-t*(1.7+.12*f)+f*1.3)+.05*y*sin(t*.6+f),d=abs(b.x-X),L=.62+.22*sin(f*2.3),al=smoothstep(L,L*.25,y)*smoothstep(-.02,.03,y);G+=mix(mix(A,MO,.5+.5*sin(f*1.9)),OQ,.2)*(smoothstep(.0032+u,0.,d)*.8+.0016/(d+.008)*.6)*al*(.45+.8*o+.35*pow(.5+.5*sin(y*16.+t*4.+f),6.));}
 // to'rtta ipakdek qo'l
 for(int i=0;i<4;i++){float f=float(i),k=(f-1.5)*.105,y=-b.y;if(y<-.05)continue;float X=k*(1.+y*.6)+(.03+.075*y)*sin(y*6.-t*1.5+f*1.7),w=(.040+.018*sin(y*24.-t*3.+f*2.))*(1.-y*.95),d=(b.x-X)/max(w,.004),al=smoothstep(.78,.18,y)*smoothstep(-.05,.02,y);if(abs(d)<1.2){vec3 k2=mix(A,D,.5+.5*d)*(.62+.4*sin(y*24.-t*3.+f*2.+d*2.));k2+=OQ*.45*pow(abs(d),6.);ust(C,min(max(k2,vec3(0.)),vec3(1.)),smoothstep(1.+u/w,.8,abs(d))*al*.62);}}
 // gumbaz
 float e=b.y>0.?length(vec2(b.x/W,b.y/H)):10.,et=.032*sin(b.x/W*13.+.4*sin(t))*(1.-.3*pu),pa=b.y+.05*(1.-b.x*b.x/(W*W))-et*.6;if(b.y<=0.)e=abs(b.x)/W+max(0.,-pa)*22.;
 if(e<1.03){float dd=smoothstep(1.+u*2.2,1.-u*2.2,e),v=clamp(b.y/H,0.,1.),nx=b.x/(W*sqrt(max(.02,1.-v*v*.98)));vec3 k=mix(A,D,smoothstep(.1,1.,v))*(.50+.35*v);k+=mix(MO,OQ,.35)*pow(clamp(e,0.,1.),9.)*.85;k+=mix(A,OQ,.45)*pow(.5+.5*cos(nx*17.),10.)*.30*(1.-v*.7);k+=kam(v*.7+nx*.2+t*.05)*.10;
  // ichidagi nurli gulbarg
  for(int i=0;i<4;i++){float f=float(i);vec2 m=b-vec2((f-1.5)*.125,.135+.02*cos(f*3.14));float l=abs(length(m*vec2(1.,1.25))-.052);k+=mix(A,OQ,.55)*(smoothstep(.013,.0,l)*.75+.25*exp(-dot(m,m)*260.))*(.7+.9*o);}
  k+=A*o*.45*exp(-dot(b,b)*9.);vec2 g=(b-vec2(-.15,.27)*vec2(W/.44,H/.4));g=vec2(g.x*.85+g.y*.52,-g.x*.52+g.y*.85);k+=OQ*.55*smoothstep(1.,0.,length(g/vec2(.15,.045)));
  ust(C,min(k,vec3(1.)),dd*(.66+.30*pow(clamp(e,0.,1.),5.)));}
 for(int i=0;i<14;i++){float f=float(i),y=fract(f*.37+t*(.035+.012*mod(f,4.)))*1.8-.9,X=sin(f*4.7)*.62+.03*sin(t*.9+f*2.);vec2 q=c-vec2(X,y);float l=length(q),rr=.007+.006*fract(f*.71);G+=mix(MO,OQ,.4)*(smoothstep(.0025+u,0.,abs(l-rr))*.6+.0006/(l+.006))*(1.-smoothstep(.6,.9,abs(y)));}
 {float iz=fract(h-z*.2);G+=mix(A,OQ,.6)*exp(-pow((r-.90)*46.,2.))*pow(iz,7.)*smoothstep(1.,.985,iz)*oy*1.5;}G+=mix(D,A,.5)*(smoothstep(.0022+u,0.,abs(r-.90-.03*sp(x)*sin(a*5.+t*1.6)))*.55)*(.4+.6*o);
 {float zr=.965,py=.5+.5*sin(t*2.6);G+=vec3(1.,.78,.36)*zo*(smoothstep(.0035+u,0.,abs(r-zr))*(.45+.55*py)+.35*exp(-pow((r-zr)*30.,2.))*py);}
 for(int i=0;i<8;i++){float f=float(i),w=f*2.399+z*(.08+.02*mod(f,3.)),rr=.80+.13*fract(f*.618);vec2 q=c-vec2(cos(w),sin(w))*rr;float y=pow(.5+.5*sin(t*(1.1+f*.17)+f*4.),4.),l=length(q);G+=mix(vec3(1.),kam(f*.17),.3)*y*(.0016/(l+.004)+.00004/(abs(q.x)*abs(q.y)+.00018)*exp(-l*l*500.))*.9;}
 G*=1.-smoothstep(.90,1.,r);vec3 K=C.rgb*C.a+G;K*=fd;gl_FragColor=vec4(K,clamp(max(C.a,max(G.r,max(G.g,G.b))*.7)*fd,0.,1.));}`,
PF='precision mediump float;varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(v.rgb,.25)*v.a*(1.-smoothstep(.35,1.,d))*1.5;}';
const rasm=q=>new Promise((ok,xato)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=xato;i.src=q});
let tur='yadro',PY,BT,BA=new Uint8Array(32),SPK=new Float32Array(32),faza=0,el,cv,G,PO,PP,B0,N=0,OT={},yuk={},FB={},kim='Nova',hol='tingla',ovoz=null,ishla=false,t=0,songi=0,mor=0,oxGap=-9999,raf=0,S=0,kor=1;
let vol=0,ogz=0,eni=0,yaw=0,pit=0,tilt=0,yV=0,pV=0,tV=0,lag=0,lagY=0,oyaw=0,opit=0,jil=0,yaq=0,tana=0,imo=null,imoN=1,zarb=0,ovol=0,kokN=0,oyk=0,c2=null,mx=0,my=0,kipT=2,skN=1,nx=0,ny=0,skx=0,sky=0,qosh=0;
// Mirrixning yana ikki ko'rinishi: turbina va neyron tarmoq (2D chiziladi)
const CH2=(()=>{const T=Math.PI*2,{cos,abs,sqrt,pow,min,hypot}=Math,KO='90,150,255',OQ='255,255,255',OL='255,205,120',YK='130,200,255';let t=0,v=0,z=0,hol='tingla';const am=i=>SPK[Math.min(31,Math.abs(i)|0)];let sd=5;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const nq=(c,x,y,s,r,a)=>{c.fillStyle=`rgba(${r},${a})`;c.fillRect(x-s/2,y-s/2,s,s)},nur=(c,x,y,q,r,a)=>{const g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,`rgba(${r},${a})`);g.addColorStop(.3,`rgba(${r},${a*.4})`);g.addColorStop(1,`rgba(${r},0)`);c.fillStyle=g;c.fillRect(x-q,y-q,q*2,q*2)},yol=(c,P,w,r,a,yop)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));if(yop)c.closePath();c.lineWidth=w;c.strokeStyle=`rgba(${r},${a})`;c.stroke()},yoy=(c,r,a,b,w,q,o)=>{c.beginPath();c.arc(0,0,r,a,b);c.lineWidth=w;c.strokeStyle=`rgba(${q},${o})`;c.stroke()};

function turbina(c){nur(c,0,0,.8,KO,.22+v*.4);c.save();c.rotate(z*.5);for(let i=0;i<18;i++){c.save();c.rotate(i/18*T);const g=c.createLinearGradient(.2,0,.56,.1);g.addColorStop(0,`rgba(${OQ},${.5+v*.5})`);g.addColorStop(.4,`rgba(${KO},.65)`);g.addColorStop(1,`rgba(${KO},.10)`);c.fillStyle=g;c.beginPath();c.moveTo(.2,0);c.quadraticCurveTo(.4,-.03,.56,.10);c.lineTo(.53,.185);c.quadraticCurveTo(.36,.045,.19,.05);c.fill();c.lineWidth=.005;c.strokeStyle=`rgba(${YK},.8)`;c.stroke();c.restore()}c.restore();
  nur(c,0,0,.26+v*.14,OQ,.95);yoy(c,.175,0,T,.012,OL,1);yoy(c,.60,0,T,.018,KO,.55);c.save();c.rotate(-z*.25);for(let i=0;i<8;i++){yoy(c,.66,i/8*T,i/8*T+.5,.045,OL,.25+.75*am(i*3)+(hol==='oyla'?.5*pow(.5+.5*sin(t*6-i*.8),4):0))}c.restore();
  for(let i=0;i<60;i++){const a=i/60*T,m=am(min(i,60-i)),q=.73;yol(c,[[cos(a)*q,sin(a)*q],[cos(a)*(q+.015+m*.16),sin(a)*(q+.015+m*.16)]],.014,YK,.35+.65*m)}yoy(c,.94,z*.15,z*.15+4.4,.007,KO,.8);yoy(c,.94,z*.15+4.7,z*.15+5.6,.014,OL,.9)}
const NE=[...Array(110)].map((_,i)=>{const y=1-2*(i+.5)/110,q=sqrt(1-y*y),a=i*2.399963,k=i%5===0?.45+.3*R():.9+.1*R();return[cos(a)*q*k,y*k,sin(a)*q*k]}),NB=[];NE.forEach((a,i)=>NE.map((b,j)=>[hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),j]).filter(q=>q[1]!==i).sort((p,q)=>p[0]-q[0]).slice(0,4).forEach(q=>{if(!NB.some(e=>e[0]===q[1]&&e[1]===i))NB.push([i,q[1],R()])}));
function neyron(c){nur(c,0,0,.85,KO,.2+v*.35);const w=z*.32,P=NE.map(([x,y,Z])=>{const a=x*cos(w)+Z*sin(w),b=Z*cos(w)-x*sin(w),y2=y*.95-b*.3,d=b*.95+y*.3,p=2.8/(2.8-d);return[a*p*.6*(1+v*.08),y2*p*.6*(1+v*.08),d]});
  for(const[i,j,n]of NB){const a=P[i],b=P[j],d=(a[2]+b[2])/2,s=.18+.42*(d+1)/2;yol(c,[a,b],.005,KO,s);const tez=hol==='gapir'?1.1:hol==='oyla'?1.7:.35,f=(t*tez*(.6+n)+n*7)%1;if(n<(hol==='tingla'?.3:.85)){const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;nq(c,x,y,.016,n<.3?OL:OQ,(.35+.65*(d+1)/2)*(.5+v*.8))}}
  P.forEach((p,i)=>{const k=(p[2]+1)/2,f=am(i%30);nur(c,p[0],p[1],.03+.05*f+.02*k,i%7===0?OL:YK,.35+.6*k);nq(c,p[0],p[1],.012+.008*k,OQ,.35+.6*k)});
  for(let i=0;i<64;i++){const a=i/64*T-T/4,m=am(min(i,64-i)),q=.82;nq(c,cos(a)*q,sin(a)*q,.012+.02*m,i%8?YK:OL,.35+.6*m)}yoy(c,.92,-z*.12,-z*.12+2.6,.007,KO,.85);yoy(c,.92,-z*.12+3,-z*.12+3.6,.014,OL,.9)}
const F={turbina,neyron};return(c,n,w,a,b,d,h)=>{t=a;v=b;z=d;hol=h;const x=c.getContext('2d');if(c.width!==w)c.width=c.height=w;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,w,w);const g=x.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);g.addColorStop(0,'rgba(2,5,14,.72)');g.addColorStop(.7,'rgba(2,5,14,.55)');g.addColorStop(1,'rgba(2,5,14,0)');x.fillStyle=g;x.fillRect(0,0,w,w);x.setTransform(w/2,0,0,w/2,w/2,w/2);x.globalCompositeOperation='lighter';x.lineCap='round';F[n](x)}})();
ODAM.NovaNur={...ODAM.Nova,rl:.55,nr:1,soch:12,tepa:.022};let kay=0,kayN=0,zon=0,zonN=0;
const uni=(P,n)=>P.u[n]??(P.u[n]=G.getUniformLocation(P.p,n)),uf=(P,n,...a)=>G['uniform'+a.length+'f'](uni(P,n),...a);
function dastur(v,f){const p=G.createProgram();for(const[k,q]of[[G.VERTEX_SHADER,v],[G.FRAGMENT_SHADER,f]]){const e=G.createShader(k);G.shaderSource(e,q);G.compileShader(e);if(!G.getShaderParameter(e,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(e));G.attachShader(p,e)}G.linkProgram(p);if(!G.getProgramParameter(p,G.LINK_STATUS))throw Error(G.getProgramInfoLog(p));return{p,u:{}}}
let sid=7;const R=()=>(sid=(sid*16807)%2147483647)/2147483647;let SP;const iki=()=>tur==='turbina'||tur==='neyron',silliq=()=>kim==='Nova'&&/^(ipak|nilufar|tasma|yulduz|meduza)$/.test(tur),dz=()=>kim==='Mirrix'?'M':'N';
// zarralar joyi: Nova uchun gul va tasmalar, Mirrix uchun ikosaedr qirralari, oktaedr va orbitalar
function zarra(qiz){sid=7;const A=new Float32Array(N*9),F=(1+Math.sqrt(5))/2,V=[];for(const a of[-1,1])for(const b of[-F,F])V.push([0,a,b],[a,b,0],[b,0,a]);const E=(W,l)=>{const q=[];W.forEach((a,i)=>W.forEach((b,j)=>{if(j>i&&Math.abs(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])-l)<.01)q.push([a,b])}));return q},I=E(V,2),W=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],K=E(W,Math.SQRT2);
  for(let i=0;i<N;i++){const n=R(),w=i/N;let P,k,c;
    if(w<.13){const y=1-2*R(),r=Math.sqrt(1-y*y),a=R()*6.2832,q=.16*Math.pow(R(),.5);P=[Math.cos(a)*r*q,y*q,sin(a)*r*q];k=1;c=qiz?(n<.5?2:1):n<.75?0:1}
    else if(qiz){if(w<.74){const l=R()<.25?0:R()<.45?1:2;P=[R()*6.2832,Math.pow(R(),.42),l];k=5;c=l===0?2:l===1?(n<.6?2:1):n<.5?1:0}else{const l=R()*4|0;P=[R()*6.2832,l,(R()-.5)*(R()<.7?.5:3)];k=6;c=l%3}}
    else if(w<.60){const e=I[R()*I.length|0],q=R()<.16?(R()<.5?R()*.05:1-R()*.05):R(),m=.52/Math.hypot(1,F),j=()=>(R()-.5)*.006;P=[0,1,2].map(d=>(e[0][d]+(e[1][d]-e[0][d])*q)*m+j());k=7;c=q<.06||q>.94?2:n<.8?0:1}
    else if(w<.76){const e=K[R()*K.length|0],q=R();P=[0,1,2].map(d=>(e[0][d]+(e[1][d]-e[0][d])*q)*.25+(R()-.5)*.005);k=8;c=2}
    else{P=[R()*6.2832,R()*3|0,(R()-.5)*(R()<.8?.6:3)];k=9;c=P[1]===1?2:n<.7?0:1}
    A.set([...P,0,0,0,n,c,k],i*9)}return A}
function qur(){el=document.createElement('div');el.id='qf';el.setAttribute('aria-hidden','true');cv=document.createElement('canvas');c2=document.createElement('canvas');c2.style.display='none';el.append(cv,c2);document.body.append(el);
  G=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!G)throw Error('webgl');gl()}
function gl(){PO=dastur(OV,OF);PP=dastur(PV,PF);{const v=OV.replace('p=(a-vec2(.05,.1))/.9*992.','p=a*992.');PY={N:dastur(v,YN),M:dastur(v,YM),ipak:dastur(v,NA),nilufar:dastur(v,NB),tasma:dastur(v,NC),yulduz:dastur(v,ND),meduza:dastur(v,NE)}}BT=G.createTexture();G.bindTexture(G.TEXTURE_2D,BT);for(const[a,b]of[[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR]])G.texParameteri(G.TEXTURE_2D,a,b);B0=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,B0);G.bufferData(G.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),G.STATIC_DRAW);
  N=innerWidth<700?12000:26000;SP={N:zarra(true),M:zarra(false)};FB={'N':bufer(SP.N),'M':bufer(SP.M)};G.enable(G.BLEND);G.blendFunc(G.ONE,G.ONE_MINUS_SRC_ALPHA)}
const bufer=d=>{const b=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,b);G.bufferData(G.ARRAY_BUFFER,d,G.STATIC_DRAW);return b};
const tex=im=>{const q=G.createTexture();G.bindTexture(G.TEXTURE_2D,q);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,im);for(const[a,b]of[[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR]])G.texParameteri(G.TEXTURE_2D,a,b);return q};
// rasm kerak bo'lganda yuklanadi; zarralar rasmning yorug' va chekka joylariga yig'iladi
async function yukla(k){if(yuk[k])return;yuk[k]=1;try{const n='qiyofa/'+k.toLowerCase(),[im,mi]=await Promise.all([rasm(n+'.webp'+VER),rasm(n+'_m.png'+VER)]);
    const c=document.createElement('canvas');c.width=c.height=248;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0,248,248);const d=q.getImageData(0,0,248,248).data,yor=(X,Y)=>{const j=(Y*248+X)*4;return(d[j]*.3+d[j+1]*.5+d[j+2]*.2)/255*d[j+3]/255},A=(k==='Mirrix'?SP.M:SP.N).slice();
    for(let i=0;i<N;i++){let X,Y,l=0;for(let j=0;j<40;j++){X=1+R()*245;Y=R()*246;const a=X|0,b=Y|0;l=yor(a,b);if(R()<l*.45+(Math.abs(yor(a+1,b)-yor(a-1,b))+Math.abs(yor(a,b+1)-l))*2)break}A.set([(X/248-.5)*BOY,(.5-Y/248)*BOY,(.12+l*.55)*(1-sil(.72,.98,Y/248))],i*9+3)}
    FB[k]=bufer(A);OT[k]=[tex(im),tex(mi)]}catch(e){yuk[k]=0;console.warn('qiyofa',e)}}
function kadr(n){if(!ishla)return;raf=requestAnimationFrame(kadr);const jim=mor===0;if(n-songi<(jim&&hol==='tingla'?22:12))return;const dt=Math.min(.05,(n-songi)/1000);songi=n;t+=dt;
  const w=el.clientWidth,D=Math.min(devicePixelRatio||1,1.6),px=Math.round(w*D);if(!px)return;if(cv.width!==px){cv.width=cv.height=px;S=w}
  let v=ovoz?ovoz():null;const gap=hol==='gapir';if(!v)v=gap?[Math.abs(sin(t*8.7))*(.55+.45*sin(t*2.1+1))*(sin(t*1.15)>-.82?1:0),0]:[.05,0];
  vol+=(v[0]-vol)*(1-Math.exp(-dt/(v[0]>vol?.04:.12)));if(gap)oxGap=n;
  // gap tugagach to'rt soniya qahramon bo'lib tinglab turadi, keyin sharga qaytadi
  const bor=OT[kim],q=bor&&(tur==='real'||tur==='nur'||tur==='odam'&&(gap||n-oxGap<4000))&&hol!=='yoq'?1:0;mor+=(q-mor)*Math.min(1,dt*3);if(Math.abs(q-mor)<.004)mor=q;
  if(t>kipT+.2)kipT=t+(Math.random()<.15?.12:2.4+Math.random()*3.4);if(t>skN){skN=t+.5+Math.random()*1.6;nx=(Math.random()-.5)*2.8;ny=(Math.random()-.5)*1.6}skx+=(nx-skx)*Math.min(1,dt*28);sky+=(ny-sky)*Math.min(1,dt*28);
  // imo-ishoralar: boshini qiyshaytirish, yon qarash, bosh irg'ash, yaqinlashish, ko'z qisish
  const tin=hol==='tingla',oy=hol==='oyla';if(t>imoN&&mor>.8){const L=gap?['qiya','yon','irga','irga','yaqin','qosh',...(kim==='Nova'?['qiya','jilmay','qis']:['jilmay'])]:tin?['qiya','irga','jilmay']:['yon'];imo={n:L[Math.random()*L.length|0],t0:t,d:1.1+Math.random()*1.3,s:Math.random()<.5?-1:1};imoN=t+imo.d+(gap?.3:.9)+Math.random()*(gap?1.4:2.4)}
  const I=imo&&t<imo.t0+imo.d?imo:null,ik=I?sil(0,.25,(t-I.t0)/I.d)*(1-sil(.7,1,(t-I.t0)/I.d)):0,im=n=>I&&I.n===n?ik:0;
  // urg'uli bo'g'inda bosh sal silkinadi
  if(gap&&v[0]-ovol>.16&&t>kokN){{const U=ODAM[kim].rl?.4:1;pV+=(.9+v[0]*1.1)*U;yV+=(Math.random()-.5)*2.2*U;tV+=(Math.random()-.5)*.35*U}kokN=t+.32}ovol+=(v[0]-ovol)*Math.min(1,dt*9);
  const nY=sin(t*.71)*.28+sin(t*.43+1)*.3+(gap?sin(t*1.7+2)*.24:0)+mx*.65+im('yon')*I_s(I)*.95+(oy?.55:0),nP=sin(t*.83)*.14+sin(t*.51)*.16+my*.45+(gap?vol*.25:0)+im('irga')*sin((t-(I?I.t0:0))*9)*.75-(oy?.55:0),nT=sin(t*.47)*.022+sin(t*.29+2)*.02+im('qiya')*I_s(I)*.085+im('qis')*.06+nY*.018+(oy?.05:0);
  const rl=ODAM[kim].rl||0,U=1-rl*.5,pr=(q,x,V,k,c)=>V+((x-q)*k-V*c)*dt;yV=pr(yaw,nY*U,yV,38,8.5);pV=pr(pit,nP*U,pV,46,9);tV=pr(tilt,nT*U*.9,tV,30,7.5);yaw+=yV*dt;pit+=pV*dt;tilt+=tV*dt;
  // soch va yelka boshdan kechikib ergashadi
  lag+=(yaw+tilt*5-oyaw-lag)*Math.min(1,dt*4);oyaw+=(yaw+tilt*5-oyaw)*Math.min(1,dt*3);lagY+=(pit-opit-lagY)*Math.min(1,dt*4);opit+=(pit-opit)*Math.min(1,dt*3);tana+=(yaw*.8+tilt*6-tana)*Math.min(1,dt*2.2);
  jil+=((1-rl*.55)*Math.max(im('jilmay'),im('qis'),gap?.22:tin&&n-oxGap<2500?.7:.15)-jil)*Math.min(1,dt*5);yaq+=((gap?.02:0)+im('yaqin')*.055+vol*.006*(gap?1:0)-yaq)*Math.min(1,dt*3);
  qosh+=((gap?1.2*Math.max(0,sin(t*.9))+vol*1.6:oy?5:0)+im('qosh')*6+im('irga')*1.5-qosh)*Math.min(1,dt*9);
  G.viewport(0,0,px,px);G.clearColor(0,0,0,0);G.clear(G.COLOR_BUFFER_BIT);kay+=(kayN-kay)*Math.min(1,dt*1.5);zon+=(zonN-zon)*Math.min(1,dt*1.5);const C=RANG[kim].map(c=>c.split(',').map(x=>x/255));if(kim==='Mirrix'){const y=Math.max(0,kay),q=Math.max(0,-kay),ar=(i,b,f)=>{C[i]=C[i].map((v,j)=>v+(b[j]-v)*f)};ar(0,[.36,.74,1],y*.6);ar(2,[1,.80,.30],y*.7);ar(0,[.40,.36,.86],q*.7);ar(1,[.50,.55,.86],q*.7);ar(2,[.66,.62,1],q*.85)}
  const re=bor?sil(.5,1,mor):0;if(re>0){const A=ODAM[kim],P=PO,ov=(n,a)=>G.uniform2fv(uni(P,n),a.flat());G.useProgram(P.p);G.bindBuffer(G.ARRAY_BUFFER,B0);for(let i=0;i<4;i++)G.disableVertexAttribArray(i);const l=G.getAttribLocation(P.p,'a');G.enableVertexAttribArray(l);G.vertexAttribPointer(l,2,G.FLOAT,false,0,0);
    const m=gap||vol>.12?Math.min(1,Math.max(0,vol*1.25-.07)):0;ogz+=(m-ogz)*(1-Math.exp(-dt/(m>ogz?.035:.06)));eni+=((gap?v[1]*.14*Math.min(1,ogz*2.5):0)-eni)*Math.min(1,dt*14);const kt=(t-kipT)/.2,kk=kt>0&&kt<1?(kt<.35?sil(0,.35,kt):1-sil(.45,1,kt)):0;
    G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,bor[0]);G.activeTexture(G.TEXTURE1);G.bindTexture(G.TEXTURE_2D,bor[1]);G.activeTexture(G.TEXTURE0);G.uniform1i(uni(P,'T'),0);G.uniform1i(uni(P,'K'),1);
    ov('U1',A.u1);ov('D1',A.d1);ov('U2',A.u2);ov('D2',A.d2);ov('M',A.m);uf(P,'kp',...A.kip);uf(P,'gz',Math.max(-9,Math.min(9,skx+mx*5-(yaw-mx*.65)*3+im('yon')*I_s(I)*7+(oy?6:0))),Math.max(-3.5,Math.min(3.5,sky+my*2+(oy?-3:0))));uf(P,'oz',...A.o);uf(P,'yu',...A.yuz,0);
    uf(P,'hd',yaw,pit,tilt,sin(t*1.45));uf(P,'ge',jil,Math.max(-1,Math.min(1,lag)),yaq,Math.max(-1,Math.min(1,lagY)));uf(P,'bd',tana);uf(P,'rl',ODAM[kim].nr?0:rl);uf(P,'nr',ODAM[kim].nr||0);uf(P,'ka',kay);uf(P,'zo',zon);G.uniform3fv(uni(P,'qs'),[...A.qo[0],A.qo[2][0],...A.qo[1],A.qo[2][1]]);
    uf(P,'t',t);uf(P,'o',ogz);uf(P,'en',-eni);{const q=Math.max(kk,.03+.04*sin(t*.7)),w=im('qis');uf(P,'c',q,Math.max(q,w>.35?sil(.35,.8,w):0))};uf(P,'re',re);uf(P,'soch',A.soch);uf(P,'tepa',A.tepa);uf(P,'yon',A.yon);uf(P,'qk',qosh);uf(P,'vq',gap?vol*.8:0);uf(P,'R0',...C[0]);G.drawArrays(G.TRIANGLE_STRIP,0,4)}
  // yadro: halqalar holatga qarab tezlashadi, ustunlar ovoz chastotalariga ergashadi
  faza+=dt*(hol==='oyla'?3.4:gap?1.5:.7);{const sp=v[2];for(let i=0;i<32;i++){const w=sp?sp[i]/255:vol*(.45+.55*Math.abs(sin(i*1.7+t*7)*sin(i*.6-t*4.3))),q=Math.max(.03+.03*sin(t*1.6+i*.5),Math.min(1,w*(1+i*.018)));SPK[i]+=(q-SPK[i])*Math.min(1,dt*(q>SPK[i]?30:9));BA[i]=SPK[i]*255}}
  if(iki()){CH2(c2,tur,Math.round(w*Math.min(D,1.5)),t,vol,faza,hol);el.style.setProperty('--qn',.2+vol*.4);return}
  if(mor<1){const P=PY[silliq()?tur:dz()];G.useProgram(P.p);G.bindBuffer(G.ARRAY_BUFFER,B0);for(let i=0;i<4;i++)G.disableVertexAttribArray(i);const l=G.getAttribLocation(P.p,'a');G.enableVertexAttribArray(l);G.vertexAttribPointer(l,2,G.FLOAT,false,0,0);G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,BT);G.texImage2D(G.TEXTURE_2D,0,G.LUMINANCE,32,1,0,G.LUMINANCE,G.UNSIGNED_BYTE,BA);G.uniform1i(uni(P,'B'),0);
    uf(P,'t',t);uf(P,'o',vol);uf(P,'z',faza);uf(P,'px',px/2);uf(P,'gp',gap?1:.35);oyk+=((hol==='oyla'?1:0)-oyk)*Math.min(1,dt*5);uf(P,'oy',oyk);uf(P,'fd',1-sil(0,.45,mor));uf(P,'ka',kay);uf(P,'zo',zon);C.forEach((c,i)=>uf(P,'R'+i,...c));G.drawArrays(G.TRIANGLE_STRIP,0,4)}
  if(!silliq()){const P=PP;G.useProgram(P.p);G.bindBuffer(G.ARRAY_BUFFER,FB[kim]||FB[dz()]);[['s',3,0],['f',2,12],['q',3,20],['k',1,32]].forEach(([n,k,b])=>{const l=G.getAttribLocation(P.p,n);G.enableVertexAttribArray(l);G.vertexAttribPointer(l,k,G.FLOAT,false,36,b)});
    uf(P,'t',t);uf(P,'o',vol);uf(P,'m',mor);uf(P,'z',faza);uf(P,'D',D);uf(P,'S',w);C.forEach((c,i)=>uf(P,'R'+i,...c));G.drawArrays(G.POINTS,0,N)}
  el.style.setProperty('--qn',(.2+vol*.4)*(1-mor*.4))}
addEventListener('pointermove',e=>{if(!ishla)return;const b=el.getBoundingClientRect();mx=Math.max(-1,Math.min(1,(e.clientX-b.left-b.width/2)/innerWidth*1.6));my=Math.max(-1,Math.min(1,(e.clientY-b.top-b.height*.4)/innerHeight*1.6))},{passive:true});
root.Qiyofa={
  // f: hozirgi ovoz kuchi va og'iz enini qaytaradi: [0..1, -1..1]; null bo'lsa taxminiy harakat
  och(k,f,x){tur=x==='odam'||(x==='real'||x==='nur')&&k==='Nova'||(x==='turbina'||x==='neyron')&&k==='Mirrix'||/^(ipak|nilufar|tasma|yulduz|meduza)$/.test(x)&&k==='Nova'?x:'yadro';if(tur==='real')k='NovaReal';if(tur==='nur')k='NovaNur';try{if(!el){qur();cv.addEventListener('webglcontextlost',e=>{e.preventDefault();OT={};yuk={}});cv.addEventListener('webglcontextrestored',()=>{gl();if(tur==='odam'||tur==='real'||tur==='nur')yukla(kim)})}}catch(e){console.warn('qiyofa',e);if(el)el.remove();el=null;return false}
    if(kim!==k||!ishla){mor=0;oxGap=-9999}kim=k;ovoz=f;el.style.setProperty('--qr',RANG[k][0]);const rs=tur==='odam'||tur==='real'||tur==='nur';if(rs)yukla(k);cv.style.display=iki()?'none':'';c2.style.display=iki()?'':'none';el.classList.toggle('yd',!rs);if(!ishla){ishla=true;hol='oyla';songi=0;raf=requestAnimationFrame(kadr)}el.classList.add('on');return true},
  // kayfiyat: portfelning bugungi o'zgarishi -1..1, zona: xarid zonasiga yaqin aksiya bormi
  kayfiyat(k,q){kayN=Math.max(-1,Math.min(1,+k||0));zonN=q?1:0},holat(h){hol=h},yop(){if(!ishla)return;ishla=false;cancelAnimationFrame(raf);el.classList.remove('on')},ochiq:()=>ishla,sinov:(n)=>{if(n){imo={n,t0:t,d:4,s:1};imoN=t+5}return{yaw,pit,tilt,lag,jil,mor,ogz,vol,hol,eni}}};
})(window);
