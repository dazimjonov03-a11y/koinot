// Jonli suhbat (Gemini Live): mikrofon oqimi, ovozli javob, asboblar chaqiruvi
(root=>{
const MANZIL='wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=';
// to'liq sozlamadan soddasiga qarab uriniladi, ishlagani eslab qolinadi
// t: ovoz tili o'zbekcha deb ko'rsatiladi (aks holda ovoz inglizcha ohangga moslanadi), k: kengaytirilgan ovozlar kutubxonasi, v: ovoz nomi yangi maydonda
const HAMMA=[{m:'gemini-live-1',f:1,t:1,k:1,v:1},{m:'gemini-live-1',f:1,t:1,k:1},{m:'gemini-live-1',f:1,k:1},{m:'gemini-4-live',f:1,t:1,k:1,v:1},{m:'gemini-4-live',f:1,t:1,k:1},{m:'gemini-4-live',f:1,k:1},{m:'gemini-4-live',k:1},{m:'gemini-3.8-live',f:1,t:1},{m:'gemini-3.8-live',f:1},{m:'gemini-3.8-live'},{m:'gemini-3.1-flash-live-preview',e:1}];
const BOSHI={'1':0,'4':3,'3.8':7};
const LIMIT=/quota|exceed|limit|exhaust/i,KALIT=/api.?key|permission|unauth/i;
const ISHCHI=`class M extends AudioWorkletProcessor{constructor(){super();this.b=new Int16Array(1024);this.n=0}process(i){const x=i[0][0];if(x)for(const v of x){this.b[this.n++]=Math.max(-1,Math.min(1,v))*32767;if(this.n===1024){this.port.postMessage(this.b.slice(0));this.n=0}}return true}}registerProcessor('m',M)`;
const xot=(k,v)=>{try{return v===undefined?localStorage.getItem(k):v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
function b64(b){let s='';const u=new Uint8Array(b);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)}
// sinxron tarjima: gapirib turganda, navbat kutmay tarjima qiladigan model (ko'rsatma va asbob qabul qilmaydi)
const SINX='gemini-3.5-live-translate-preview',SYOL=[{m:SINX},{m:SINX,i:1}];
function sozla(o,y,tutqich){if(o.sinxron){const T={inputAudioTranscription:{},outputAudioTranscription:{}};return{setup:{model:'models/'+y.m,generationConfig:{responseModalities:['AUDIO'],...(y.i?{}:T),translationConfig:{targetLanguageCode:o.sinxron,echoTargetLanguage:false}},...(y.i?T:{})}}}const F=o.asboblar.map(a=>y.e?a:{...a,behavior:'BLOCKING'});return{setup:{model:'models/'+y.m,
  generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:y.v&&o.kutub?{voice:o.kutub}:{prebuiltVoiceConfig:{voiceName:y.k&&o.kutub||o.ovoz}},...(y.t&&!o.tilsiz?{languageCode:'uz-UZ'}:{})}},
  systemInstruction:{parts:[{text:typeof o.qoida==='function'?o.qoida():o.qoida}]},...(F.length?{tools:[{functionDeclarations:F}]}:{}),
  inputAudioTranscription:y.f?{languageCodes:o.tillar||['uz'],...(o.lugat.length?{customVocabulary:o.lugat}:{})}:{},outputAudioTranscription:{},realtimeInputConfig:{automaticActivityDetection:{silenceDurationMs:o.pauza||500}},
  ...(y.f?{sessionResumption:tutqich?{handle:tutqich}:{},contextWindowCompression:{slidingWindow:{}}}:{})}}}
// o: kalit, ovoz, qoida, lugat, asboblar, salom, chaqir(nom,args), holat(t), matn(kim,qoshimcha,yangi), tayyor(), tugadi({turi,xabar})
// zaxira internet qidiruvi: ovozi eshittirilmaydigan alohida qisqa ulanish, Google qidiruvi yoqilgan. Javob matni va manbalari olinadi
root.jonliQidir=(kalit,savol)=>{const bir=m=>new Promise((ha,yoq)=>{const w=new WebSocket(MANZIL+encodeURIComponent(kalit));let t='',W=[],nav=Promise.resolve(),b=false;const son=(x,e)=>{if(b)return;b=true;clearTimeout(tm);try{w.close()}catch(q){}e?yoq(e):ha(x)},tm=setTimeout(()=>son(0,new Error(m+': vaqt')),25000);
    w.onopen=()=>w.send(JSON.stringify({setup:{model:'models/'+m,generationConfig:{responseModalities:['AUDIO']},systemInstruction:{parts:[{text:"Har savolda avval Google qidiruvidan foydalan. Faqat topilgan ma'lumotni ayt, sanasi bilan. Topilmasa, shuni ayt."}]},tools:[{googleSearch:{}}],outputAudioTranscription:{}}}));
    w.onclose=e=>son(0,new Error(`${m}: ${e.code} ${String(e.reason||'').slice(0,90)}`));
    w.onmessage=ev=>{nav=nav.then(async()=>{const j=JSON.parse(typeof ev.data==='string'?ev.data:await ev.data.text());if(j.setupComplete){w.send(JSON.stringify({realtimeInput:{text:savol}}));return}const c=j.serverContent;if(!c)return;if(c.outputTranscription)t+=c.outputTranscription.text||'';const g=c.groundingMetadata;if(g)W=W.concat((g.groundingChunks||[]).map(x=>x.web).filter(Boolean));if(c.turnComplete)t.trim()?son({t:t.trim(),W}):son(0,new Error(m+': bo\'sh'))}).catch(()=>{})}});
  return bir('gemini-3.8-live').catch(a=>bir('gemini-live-1').catch(b=>{throw new Error(a.message+'; '+b.message)}))};
root.jonliBoshla=o=>{const YOL=o.sinxron?SYOL:HAMMA.slice(BOSHI[o.model]||0),ESLAT=o.sinxron?'jvYolS':'jvYol5'+(o.model||'1')+(o.kutub?'k':'')+(o.tillar?'t':''),BUGUN=new Date().toDateString();let tirik=true,ws=null,mic=null,inA=null,outA=null,uch=0,MAN=[],yoq=false,bir=false,oxFaol=0,oxGap=0,kut=false,jamiA=0,uY=true,sY=true,aY=true,tutqich='',qayta=0,xayr=false,tez='',yT=0,oxTek=0,tahlil=null,mikK=0,gapT=false,yurak=0,past=null,W=null,F=null,B=new Float32Array(32);
  // ovoz nega chiqmaganini aniqlash: bu gapda yozuv keldimi, ovoz keldimi, qancha chalindi
  let oq={t:0,a:0,x:0};const ovozi=t=>{if(o.ovozi&&!o.sinxron&&!oq.x){oq.x=1;o.ovozi(t)}};
  const eshit=()=>o.holat('ESHITYAPMAN'+tez);
  const jim=()=>{MAN.forEach(s=>{try{s.stop()}catch(e){}});MAN=[];uch=0};
  function tugat(turi,xabar){if(!tirik)return;tirik=false;clearTimeout(yT);clearInterval(yurak);document.removeEventListener('visibilitychange',korin);const w=ws;ws=null;if(w)try{w.close()}catch(e){}jim();if(mic)mic.getTracks().forEach(t=>t.stop());[inA,outA].forEach(a=>{if(a)a.close().catch(()=>{})});o.tugadi({turi,xabar:xabar||'',boshlangan:bir})}
  const korin=()=>{clearTimeout(yT);if(document.hidden&&!o.fonda)yT=setTimeout(()=>tugat('jim','Sahifa yarim daqiqa yopiq turdi, suhbat to\'xtatildi.'),30000)};document.addEventListener('visibilitychange',korin);
  function chal(d){const s=atob(d),n=s.length>>1;if(!n)return;if(outA.state!=='running')outA.resume().catch(()=>{});if(!oq.a++){const v=outA.currentTime;setTimeout(()=>{if(tirik&&outA.currentTime-v<.2)ovozi('karnay')},1500)}const f=new Float32Array(n);for(let i=0;i<n;i++){let v=s.charCodeAt(2*i)|s.charCodeAt(2*i+1)<<8;if(v>32767)v-=65536;f[i]=v/32768}
    const b=outA.createBuffer(1,n,24000);b.copyToChannel(f,0);const q=outA.createBufferSource();q.buffer=b;q.connect(tahlil||outA.destination);uch=Math.max(uch,outA.currentTime+.05);const tz=o.sinxron&&uch-outA.currentTime>3?1.1:1;q.playbackRate.value=tz;q.start(uch);uch+=b.duration/tz;if(aY){aY=false;jamiA=0}jamiA+=b.duration;MAN.push(q);
    q.onended=()=>{MAN=MAN.filter(z=>z!==q);if(!tirik||MAN.length)return;if(xayr)tugat('tamom');else if(yoq){eshit();if(gapT){gapT=false;o.bosh&&o.bosh()}}};
    if(kut){kut=false;const ms=performance.now()-oxGap;if(ms<20000)tez=' · '+(ms/1000).toFixed(1).replace('.',',')+' s'}o.holat('GAPIRYAPMAN')}
  const yubor=x=>{if(ws&&yoq&&ws.readyState===1)ws.send(JSON.stringify(x))};
  function matn(k,t){if(!t)return;const y=k==='u'?uY:sY;if(k==='u')uY=false;else sY=false;o.matn(k,t,y)}
  async function asbob(T){const w=ws,J=await Promise.all((T.functionCalls||[]).map(async c=>{let x;if(c.name==='suhbatni_tugat'){xayr=true;x={natija:'Qisqa xayrlash.'}}else try{x=await o.chaqir(c.name,c.args||{})}catch(e){x={xato:String(e.message||e).slice(0,200)}}return{id:c.id,name:c.name,response:x}}));if(ws===w)yubor({toolResponse:{functionResponses:J}})}
  function ula(i){const y=YOL[i],w=ws=new WebSocket(MANZIL+encodeURIComponent(o.kalit)),qaytdi=!!tutqich;let nav=Promise.resolve();yoq=false;const tm=setTimeout(()=>{if(!yoq&&ws===w)w.close()},9000);
    w.onopen=()=>w.send(JSON.stringify(sozla(o,y,tutqich)));
    w.onclose=e=>{clearTimeout(tm);if(!tirik||ws!==w)return;const s=e.reason||'';
      if(yoq&&!xayr&&!LIMIT.test(s)&&qayta++<8){jim();o.holat('QAYTA ULANYAPMAN');ula(i);return}
      if(yoq){tugat(xayr?'tamom':LIMIT.test(s)?'limit':'uzildi',xayr?'':LIMIT.test(s)?'Jonli suhbat limiti tugadi.':`Aloqa uzildi (${e.code}). ${s.slice(0,160)}`);return}
      if(KALIT.test(s)){tugat('kalit','Gemini kaliti qabul qilinmadi. ⋯ ichida kalitni tekshiring.');return}
      if(qaytdi){tutqich='';ula(i);return}
      if(i+1<YOL.length){ula(i+1);return}xot(ESLAT,null);tugat(LIMIT.test(s)?'limit':'ulanmadi',LIMIT.test(s)?'Jonli suhbat limiti hozircha tugagan.':`Jonli suhbatga ulanib bo'lmadi (${e.code}). ${s.slice(0,160)}`)};
    w.onmessage=ev=>{nav=nav.then(async()=>{let j;try{j=JSON.parse(typeof ev.data==='string'?ev.data:await ev.data.text())}catch(e){return}if(!tirik||ws!==w)return;
      if(j.setupComplete){clearTimeout(tm);yoq=true;xot(ESLAT,i+'|'+BUGUN);oxFaol=performance.now();eshit();if(!bir){bir=true;o.tayyor(y);if(o.salom)yubor({realtimeInput:{text:o.salom}})}else if(!qaytdi&&!o.sinxron)yubor({realtimeInput:{text:'(Aloqa uzilib, qayta ulandi. Salomlashma, jim kutib tur.)'}});return}
      if(j.sessionResumptionUpdate){const u=j.sessionResumptionUpdate;if(u.resumable&&u.newHandle)tutqich=u.newHandle}
      if(j.toolCall){o.holat('QARAYAPMAN');asbob(j.toolCall)}
      const c=j.serverContent;if(!c)return;if(c.interrupted){if(MAN.length&&oq.a){const A=[Math.max(0,jamiA-Math.max(0,uch-outA.currentTime)),jamiA];if(A[0]<1.2&&A[1]>1.5)ovozi('bolindi')}jim();oq={t:0,a:0,x:0};uY=sY=aY=true;eshit()}
      if(c.inputTranscription)matn('siz',c.inputTranscription.text);if(c.outputTranscription)oq.t++,matn('u',c.outputTranscription.text);
      if(o.sinxron&&(c.inputTranscription||c.outputTranscription)){qayta=0;oxFaol=performance.now()}if(c.modelTurn&&!o.jim)(c.modelTurn.parts||[]).forEach(p=>{if(p.inlineData&&/audio/.test(p.inlineData.mimeType||'audio'))o.yig?o.yig(p.inlineData.data):chal(p.inlineData.data)});
      if(c.turnComplete){if(oq.t&&!oq.a)ovozi('kelmadi');oq={t:0,a:0,x:0};uY=sY=aY=true;oxFaol=performance.now();qayta=0;if(xayr&&!MAN.length)tugat('tamom');else if(MAN.length)gapT=true;else if(o.bosh)o.bosh()}}).catch(e=>console.error('jonli',e))}}
  (async()=>{o.holat('ULANYAPMAN');try{outA=new AudioContext({sampleRate:24000});tahlil=outA.createAnalyser();tahlil.fftSize=512;tahlil.smoothingTimeConstant=.3;tahlil.connect(outA.destination);W=new Float32Array(512);F=new Uint8Array(256);outA.resume();const boshla=()=>{const e=(xot(ESLAT)||'').split('|'),b=e[1]===BUGUN?+e[0]||0:0;ula(b<YOL.length?b:0)};
    // faqat o'qiydigan ulanish: mikrofon ochilmaydi
    if(o.mikrofonsiz){yurak=setInterval(()=>{if(o.toxtaymi&&o.toxtaymi())tugat('jim')},1000);boshla();return}
    // oqim: tayyor ovoz manbai (masalan, boshqa oynadagi video), bo'lmasa mikrofon
    const s=o.oqim||await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1}});if(!tirik){s.getTracks().forEach(t=>t.stop());return}mic=s;if(o.oqim)s.getTracks().forEach(t=>t.addEventListener('ended',()=>tugat('jim','Video ovozi uzildi.')));
    inA=new AudioContext({sampleRate:16000});await inA.resume();const u=URL.createObjectURL(new Blob([ISHCHI],{type:'text/javascript'}));await inA.audioWorklet.addModule(u);URL.revokeObjectURL(u);if(!tirik)return;
    const q=inA.createMediaStreamSource(mic),m=new AudioWorkletNode(inA,'m');q.connect(m);m.connect(inA.destination);if(o.oqim){past=inA.createGain();past.gain.value=o.past||0;q.connect(past);past.connect(inA.destination)}
    m.port.onmessage=e=>{if(!tirik)return;let r=0;for(const v of e.data)r+=v*v;r=Math.sqrt(r/1024)/32768;mikK=r;const n=performance.now();if(r>.02&&!MAN.length){oxGap=n;kut=true;oxFaol=n}if(MAN.length)oxFaol=n;yubor({realtimeInput:{audio:{data:b64(e.data.buffer),mimeType:'audio/pcm;rate=16000'}}});
      if(n-oxTek>1000){oxTek=n;if(o.toxtaymi&&o.toxtaymi()){tugat('jim');return}if(yoq&&n-oxFaol>(o.sukut||90000))tugat('jim','Jim qoldingiz, suhbat tugadi.')}};
    boshla()}catch(e){tugat('mikrofon',e.name==='NotAllowedError'?'Mikrofonga ruxsat berilmagan. Manzil qatoridagi belgidan ruxsat bering.':e.name==='NotFoundError'?'Mikrofon topilmadi.':'Xato: '+e.message)}})();
  // qahramonning og'zi uchun: [ovoz kuchi 0..1, og'iz eni -1..1]; u jim bo'lsa, mikrofondagi ovoz kuchi
  const kuch=()=>{if(!tahlil||!MAN.length)return[Math.min(.7,mikK*5),0,null];tahlil.getFloatTimeDomainData(W);let r=0;for(const v of W)r+=v*v;tahlil.getByteFrequencyData(F);let a=0,b=0;for(let i=5;i<19;i++)a+=F[i]/14;for(let i=38;i<75;i++)b+=F[i]/37;for(let i=0;i<32;i++){const x=2+(i*i*.075+i*.6|0);B[i]=Math.max(0,(F[x]+F[x+1]+F[x+2])/3-60)*1.45}return[Math.min(1,Math.sqrt(r/512)*5.5),Math.max(-1,Math.min(1,(b/(a+1)-.55)*2.6)),B]};
  // subtitr ovoz bilan birga yurishi uchun: shu gapning [aytilgan, jami] soniyasi; ovoz tugagan bo'lsa null
  const aytildi=()=>outA&&MAN.length?[Math.max(0,jamiA-Math.max(0,uch-outA.currentTime)),jamiA]:null;
  return{aytildi,kuch,asl:v=>{o.past=v;if(past)past.gain.setTargetAtTime(v,inA.currentTime,.1)},tovush:x=>{o.jim=!x;if(!x)jim()},toxta:()=>tugat('ozim'),matn:t=>{jim();gapT=false;uY=sY=aY=true;kut=true;oxGap=oxFaol=performance.now();yubor({realtimeInput:{text:t}})}}};
})(window);
