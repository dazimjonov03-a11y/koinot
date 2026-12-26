// Soliq yangiliklari: robot yig'gan ro'yxatdan so'ralganini tanlaydi (tarmoqqa chiqmaydi)
(root=>{
const MAV={qqs:/qqs|ndc|ндс|qiymat/,faktura:/faktura|ehf|didox|ikpu|mxik|фактур/,oylik:/oylik|maosh|ish haq|daromad|ijtimoiy|xodim|ndfl|jshds/,hisobot:/hisobot|muddat|topshir|kalendar|reja|qachon/,jarima:/jarima|penya|tekshiruv|blok/,aldov:/aldov|firib|soxta/,ijara:/ijara/,foyda:/foyda|stavka|imtiyoz|kodeks/,aylanma:/aylanma|yatt|o'zini o'zi/,kassa:/kassa|chek|kkm/};
root.soliqTanla=(D,mavzu)=>{const R=D&&Array.isArray(D.R)?D.R:[],s=String(mavzu||'').toLowerCase().replace(/[‘’ʻʼ`]/g,"'");if(!R.length)return{xato:"Soliq yangiliklari hali yig'ilmagan, robot keyingi yangilanishda olib keladi."};
  const T=Object.keys(MAV).filter(k=>MAV[k].test(s)),chek=new Date(Date.now()-21*864e5).toISOString().slice(0,10);let L=T.length?R.filter(q=>q.b>-3&&T.some(t=>(q.t||[]).includes(t))):R.filter(q=>q.b>0&&q.v>=chek);
  // tartibni robot qo'ygan (p): yaqin muddat, firibgarlik, QQS-faktura-oylik, qolgani. Muddati o'tgani tushib qoladi
  const bugun=new Date(Date.now()+5*36e5).toISOString().slice(0,10),p=q=>q.mud&&q.mud<bugun?0:q.p??q.b;if(L.some(q=>q.b>0))L=L.filter(q=>q.b>0);
  L=L.filter(q=>!(q.mud&&q.mud<bugun)).sort((a,b)=>p(b)-p(a)||(a.v<b.v?1:-1)).slice(0,5);
  return L.length?{L,vaqt:D.vaqt}:{topilmadi:`Oxirgi ikki oyda bu mavzuda yangilik topilmadi.`,vaqt:D.vaqt}};
root.soliqAsbob={name:'soliq_yangilik',description:"Robot har kuni yig'adigan O'zbekiston soliq va buxgalteriya yangiliklari. Egasi soliqda nima yangilik, muddat, QQS, faktura, oylik solig'i, jarima, imtiyoz haqida so'rasa chaqiriladi. Ro'yxat havolalari bilan ekranda chiqadi.",parameters:{type:'object',properties:{mavzu:{type:'string',description:"qqs, faktura, oylik, hisobot, jarima, aldov, ijara, foyda, aylanma, kassa. Umumiy so'ralsa bo'sh"}}}};
})(typeof window==='undefined'?globalThis:window);
