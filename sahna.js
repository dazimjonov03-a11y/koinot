// Yordamchilar oynasining foni: tungi suv. Tanlangan chiroq ufq ustida, aksi suvda; ikkinchisi uzoqda kutib turadi
(root=>{
const TEL=matchMedia('(pointer:coarse)').matches,TINCH=matchMedia('(prefers-reduced-motion:reduce)').matches;
const RANG=[[255,190,110],[120,195,255]],XAVF=[null,[90,235,150],[255,185,70],[255,90,66]];
const tas=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
// chiz(n,{manba,joy,k,kim,xavf,ikki}): manba chiroq tuvali, joy uning oynadagi o'rni. Uzoqdagi chiroqning o'rnini qaytaradi
root.sahnaYasa=cv=>{const c=cv.getContext('2d');if(!c)return null;let ox=0,t=0,W=0,H=0,K=1,osm=null,osmK='',kim0=-1,v=0,A=null,B=null,hz=0,ohang=0;
  const nur=(x,y,r,q,a)=>{if(r<=0||a<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${q},${a})`);g.addColorStop(.35,`rgba(${q},${a*.35})`);g.addColorStop(1,`rgba(${q},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
  // osmon va suv: faqat o'lcham o'zgarganda qayta chiziladi
  function osmon(){const o=document.createElement('canvas');o.width=Math.max(1,W);o.height=Math.max(1,H);const x=o.getContext('2d'),g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#04060f');g.addColorStop(1,'#0b1326');x.fillStyle=g;x.fillRect(0,0,W,H);const n=Math.min(170,Math.round(W*H/7000));for(let i=0;i<n;i++){const s=tas(i+700);x.globalAlpha=.12+.55*s*s;x.fillStyle=tas(i+90)>.7?'#ffe3bd':'#dce9ff';const r=.4+1.0*s;x.beginPath();x.arc(tas(i)*W,tas(i+300)*H,r,0,7);x.fill()}osm=o}
  return(n,o)=>{if(n-ox<(TEL?44:30))return B;const dt=Math.min(.08,(n-ox)/1000);ox=n;t+=dt*(TINCH?.15:1);const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return B;const kk=Math.min(devicePixelRatio||1,1.5);if(cv.width!==Math.round(w*kk)||cv.height!==Math.round(h*kk)){cv.width=Math.round(w*kk);cv.height=Math.round(h*kk)}W=w;H=h;K=kk;const ok=w+'x'+h;if(ok!==osmK){osmK=ok;osmon()}
    v+=(o.k-v)*(1-Math.exp(-dt/(o.k>v?.06:.18)));const J=o.joy,mx=J.x+J.s/2,my=J.y+J.s/2,uz=J.y+J.s*.94,fx=o.kim?W/2-Math.min(W*.37,330):W/2+Math.min(W*.37,330);
    if(!A||TINCH){A={x:mx,y:my,s:J.s};hz=uz;B={x:fx,y:uz}}
    // almashganda ikkalasi joyini almashtiradi: uzoqdagisi suzib keladi, yaqindagisi uzoqlashadi
    if(kim0>=0&&kim0!==o.kim&&!TINCH){const q={x:A.x,y:A.y};A={x:B.x,y:B.y-6,s:22};B={x:q.x,y:B.y}}kim0=o.kim;
    const e=1-Math.exp(-dt*4.2);A.x+=(mx-A.x)*e;A.y+=(my-A.y)*e;A.s+=(J.s-A.s)*e;hz+=(uz-hz)*e;B.x+=(fx-B.x)*e;B.y=hz;ohang+=(o.kim-ohang)*e;
    const q0=RANG[0].map((a,i)=>Math.round(a+(RANG[1][i]-a)*ohang)),q=o.xavf?XAVF[o.xavf]:q0,q1=RANG[o.kim?0:1];
    c.setTransform(K,0,0,K,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.drawImage(osm,0,0);
    // ufqdagi shafaq
    c.save();c.beginPath();c.rect(0,0,W,hz);c.clip();c.globalCompositeOperation='lighter';c.save();c.translate(A.x,hz);c.scale(1,.42);nur(0,0,Math.max(W*.62,320),q,.30+.12*v);c.restore();nur(A.x,A.y,A.s*(1.25+.3*v),q,.16+.16*v);c.restore();
    // suv
    c.globalCompositeOperation='source-over';const g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#0a1222');g.addColorStop(.3,'#070c18');g.addColorStop(1,'#04060d');c.fillStyle=g;c.fillRect(0,hz,W,H-hz);
    c.globalCompositeOperation='lighter';c.save();c.beginPath();c.rect(0,hz,W,H-hz);c.clip();c.save();c.translate(A.x,hz);c.scale(1,.55);nur(0,0,Math.max(W*.45,260),q,.20+.12*v);c.restore();
    // chiroqning suvdagi aksi: ag'darilgan tasmalar, pastga tushgan sari tarqaladi
    const M=o.manba;if(M&&M.width&&A.s>8){const N=TEL?18:30,sh=M.height/N,uzn=A.s*1.35,dh=uzn/N;for(let i=0;i<N;i++){const p=i/N,sy=M.height-(i+1)*sh,x=Math.sin(t*1.7+i*.62)*(1.5+9*p)*(.6+2.4*v)+Math.sin(t*.9+i*1.9)*4*p,en=A.s*(1+.18*p);c.globalAlpha=.44*(1-p)*(1-p*.4);c.drawImage(M,0,sy,M.width,sh,A.x-en/2+x,hz+i*dh,en,dh+.6)}}
    // yaltirashlar: nur yo'lagi bo'ylab qisqa chiziqlar
    c.lineCap='round';const Y=TEL?34:64;for(let i=0;i<Y;i++){const p=tas(i+40),y=hz+3+Math.pow(p,1.5)*(H-hz)*.9,yo=(y-hz)/(H-hz),en=(16+70*yo)*(.4+tas(i+7)),x=A.x+(tas(i+17)-.5)*(A.s*.9+W*.42*yo)+Math.sin(t*(.5+tas(i))+i)*8,m=Math.pow(.5+.5*Math.sin(t*(1.1+1.4*tas(i+3))+i*2.4),3);c.globalAlpha=m*(.42-.30*yo)*(1+1.3*v);c.strokeStyle=`rgb(${q})`;c.lineWidth=.8+1.3*yo;c.beginPath();c.moveTo(x-en/2,y);c.lineTo(x+en/2,y);c.stroke()}
    // uzoqdagi chiroqning suvdagi izi
    if(o.ikki){c.strokeStyle=`rgb(${q1})`;for(let i=0;i<7;i++){const en=(11-i)*(.7+.3*Math.sin(t*2+i*1.4)),x=B.x+Math.sin(t*1.6+i)*1.6;c.globalAlpha=.5*(1-i/7);c.lineWidth=1.3;c.beginPath();c.moveTo(x-en/2,hz+3+i*4.2);c.lineTo(x+en/2,hz+3+i*4.2);c.stroke()}}c.restore();
    // ufq chizig'i
    const l=c.createLinearGradient(0,0,W,0),o1=Math.max(.02,Math.min(.98,A.x/W));l.addColorStop(0,`rgba(${q},.05)`);l.addColorStop(o1,`rgba(${q},.62)`);l.addColorStop(1,`rgba(${q},.05)`);c.globalAlpha=1;c.fillStyle=l;c.fillRect(0,hz-.6,W,1.2);
    if(o.ikki){const y=hz-9,pu=.85+.15*Math.sin(t*1.8);if(!o.kim){const a=Math.sin(t*.45)*.9;for(const s of[1,-1]){const L=60,g2=c.createLinearGradient(B.x,y,B.x+s*L,y+a*14);g2.addColorStop(0,`rgba(${q1},.40)`);g2.addColorStop(1,`rgba(${q1},0)`);c.fillStyle=g2;c.beginPath();c.moveTo(B.x,y);c.lineTo(B.x+s*L,y+a*14*s-7);c.lineTo(B.x+s*L,y+a*14*s+5);c.fill()}}nur(B.x,y,30*pu,q1,.55);nur(B.x,y,7,[255,255,255],1)}
    if(M&&M.width){c.globalAlpha=1;c.drawImage(M,A.x-A.s/2,A.y-A.s/2,A.s,A.s)}
    c.globalCompositeOperation='source-over';c.globalAlpha=1;return B}};
})(window);
