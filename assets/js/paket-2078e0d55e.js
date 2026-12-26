/* assets/js/engine.js */
window.KD=window.KD||{},function(n){n.statik=!!window.QUAGEN_STATIK,n.bulut=!!window.QUAGEN_BULUT_HAZIR,n.adres=o=>o+(window.QUAGEN_SURUM?"?v="+window.QUAGEN_SURUM:""),n.hesapYok=n.statik&&!n.bulut,n.portfoyUrl=o=>n.statik?new URL("portfolyo.html?u="+encodeURIComponent(o),location.href).href:location.origin+"/p/"+encodeURIComponent(o),n.LANGS=[{id:"js",ad:"JavaScript",kisa:"JS",aciklama:"Web'in dili. Tarayıcıdan sunucuya, React'ten algoritmalara beş parkur.",key:"kd-nextgen-v1"},{id:"c",ad:"C",kisa:"C",aciklama:"Bilgisayarın nasıl çalıştığını öğreten dil: bellek, işaretçiler, derleyici.",key:"kd-nextgen-c"},{id:"py",ad:"Python",kisa:"Py",aciklama:"Okunaklı ve çok yönlü: otomasyon, veri işleme ve yapay zekânın dili. Tarayıcında gerçek Python 3.12.",key:"kd-nextgen-py"}],n.paths=[...n.LANGS,{id:"linux",ad:"Linux",kisa:">_",key:"kd-nextgen-linux",aciklama:"Terminal, dosyalar, Bash ve sistem yönetimi. Tüm dillerden bağımsız tek eğitim yolu."}];const v=n.LANGS.map(o=>o.id);let k=null;const x=v.includes(window.KD_FORCE_LANG)?window.KD_FORCE_LANG:null;try{k=x||new URLSearchParams(location.search).get("dil")}catch{}const u=!x&&k==="linux"&&/nextgen\.html$/.test(location.pathname);if(!v.includes(k))try{k=localStorage.getItem("kd-lang")}catch{}if(v.includes(k)||(k="js"),u&&(k="linux"),!x&&!u)try{localStorage.setItem("kd-lang",k)}catch{}n.lang=k,n.langInfo=(o=k)=>n.paths.find(m=>m.id===o);const _=o=>!!o&&typeof o=="object"&&!Array.isArray(o),b=o=>{try{const m=JSON.parse(localStorage.getItem(o)||"null");return _(m)?m:null}catch{return null}};n.readLangState=o=>{const m=n.langInfo(o).key;let a=null;try{a=localStorage.getItem(m)}catch{}return b(m)||(a?b(m+"-yedek"):null)},n.readProfile=()=>b("kd-profile")||{},n.kayitlariSil=()=>{for(const o of n.paths)for(const m of["","-yedek","-bozuk"])localStorage.removeItem(o.key+m);localStorage.removeItem("quagen-mat")},n.kayitOnar=(o,m)=>{const a=Object.assign({},m,_(o)?o:{});for(const d of Object.keys(m)){const g=m[d];g!==null&&(Array.isArray(g)?!Array.isArray(a[d]):_(g)?!_(a[d]):typeof g=="number"?!Number.isFinite(a[d]):typeof a[d]!=typeof g)&&(a[d]=g)}return a.phases=Object.fromEntries(Object.entries(a.phases).filter(([,d])=>_(d)).map(([d,g])=>{const O=Object.assign({predict:null,viewed:!1},g);for(const z of["passed","attempts","hintsUsed","explain"])_(O[z])||(O[z]={});return[d,O]})),a.cards=Object.fromEntries(Object.entries(a.cards).filter(([,d])=>_(d))),a.daily=Object.fromEntries(Object.entries(a.daily).filter(([,d])=>Number.isFinite(d))),Number.isFinite(a.streak.count)||(a.streak=Object.assign({},a.streak,{count:0})),a}}(window.KD),function(n){const v=n.langInfo().key,k=["name","theme","font"],x=()=>({xp:0,streak:{count:0,last:null,best:0},phases:{},cards:{},code:{},mix:0,daily:{},stats:{reviews:0,hintless:0},badges:{},skills:{},calib:[],placed:{},placement:null,prefs:{name:"",goal:50,theme:"system",font:14,level:"",onboarded:!1}}),u=v+"-yedek",_=v+"-bozuk",b=i=>{try{return localStorage.getItem(i)}catch{return null}};let o,m="";{const i=b(v),w=n.readLangState(n.lang);let t=!i;try{const r=JSON.parse(i);t=t||!!r&&typeof r=="object"&&!Array.isArray(r)}catch{}if(o=n.kayitOnar(w,x()),t){if(o.updatedAt&&i!==b(u))try{localStorage.setItem(u,i)}catch{}}else{m=w?"yedekten":"sifirdan";try{localStorage.setItem(_,i)}catch{}}}const a=(i=new Date)=>i.toLocaleDateString("sv");function d(i){try{(!i?.sessiz||!o.updatedAt)&&(o.updatedAt=Date.now());const w=JSON.stringify(o);try{localStorage.setItem(v,w)}catch{localStorage.removeItem(_),localStorage.removeItem(u),localStorage.setItem(v,w)}n.kayitHatasi=!1;const t=n.readProfile();for(const r of k)t[r]=o.prefs[r];n.lang!=="linux"&&(t.lastLang=n.lang),localStorage.setItem("kd-profile",JSON.stringify(t))}catch{n.kayitHatasi||(n.kayitHatasi=!0,n.onKayitHatasi&&n.onKayitHatasi())}!(i&&i.sessiz)&&n.onSave&&n.onSave()}function g(i){return o.phases[i]||(o.phases[i]={predict:null,viewed:!1,passed:{},attempts:{},hintsUsed:{},explain:{}})}function O(i){const w=a(),t=new Date;return t.setDate(t.getDate()-2),!!o.prefs.protect&&i.last===a(t)&&i.count>=3&&(!i.used||Date.parse(w)-Date.parse(i.used)>=7*864e5)}const z=(i=o.streak)=>i&&(i.last===a()||i.last===a(new Date(Date.now()-864e5))||O(i))&&i.count||0;function h(){const i=a(),w=o.streak;if(w.last===i)return;const t=a(new Date(Date.now()-864e5)),r=O(w);r&&(w.used=i),w.count=w.last===t||r?w.count+1:1,w.last=i,w.best=Math.max(w.best||0,w.count)}function E(i){o.xp+=i,h();const w=a();o.daily[w]=(o.daily[w]||0)+i,d(),n.emit&&n.emit("xp",i)}const e=x();for(const i of["daily","stats","badges","prefs","skills","placed"])o[i]=Object.assign({},e[i],o[i]||{});Array.isArray(o.calib)||(o.calib=[]);const l=n.readProfile();for(const i of k)l[i]!==void 0&&l[i]!==""&&(o.prefs[i]=l[i]);o.streak=Object.assign({best:0},o.streak),o.streak.best=Math.max(o.streak.best||0,o.streak.count||0),n.store={get state(){return o},onarim:m,save:d,phase:g,addXP:E,day:a,seri:z,replace(i,w){o=n.kayitOnar(i,x());const t=n.readProfile();for(const r of k)t[r]!==void 0&&t[r]!==""&&(o.prefs[r]=t[r]);d(w)},reset(){try{localStorage.removeItem(u),localStorage.removeItem(_)}catch{}const{prefs:i,mat:w}=o;o=x(),o.resetAt=Date.now(),o.prefs=i,w&&(o.mat=w),d()}}}(window.KD),function(n){const v="kd-hesap-sahibi",k="kd-son-kullanici",x=function(t){try{if(!arguments.length){const r=JSON.parse(localStorage.getItem(k)||"null");return r&&r.id?r:null}t?localStorage.setItem(k,JSON.stringify(t)):localStorage.removeItem(k)}catch{}return null},u=t=>t.json().catch(()=>({})),_=(t,r="GET",s)=>fetch(t,{method:r,credentials:"same-origin",headers:s?{"Content-Type":"application/json"}:{},body:s?JSON.stringify(s):void 0});n.mergeLinux=function(r,s){if(!r?.linuxLab?.version)return s;if(!s?.linuxLab?.version)return r;const[c,y]=r.updatedAt>s.updatedAt?[s,r]:[r,s],p=c.linuxLab,f=y.linuxLab,S={...p,...f,repairs:{...p.repairs,...f.repairs},done:{...p.done,...f.done},earned:{...p.earned,...f.earned},mistakes:{...p.mistakes,...f.mistakes},review:{},reviewAt:{},resume:{},resetAt:{}};for(const L of new Set([...Object.keys(p.resume||{}),...Object.keys(f.resume||{})])){const A=p.resetAt?.[L]||0,M=f.resetAt?.[L]||0;(A||M)&&(S.resetAt[L]=Math.max(A,M)),S.resume[L]=S.done[L]?0:Math.max(A>=M&&p.resume?.[L]||0,M>=A&&f.resume?.[L]||0)}for(const L of new Set([...Object.keys(p.review||{}),...Object.keys(f.review||{}),...Object.keys(p.reviewAt||{}),...Object.keys(f.reviewAt||{})])){const A=p.reviewAt?.[L]||0,M=f.reviewAt?.[L]||0;(A||M)&&(S.reviewAt[L]=Math.max(A,M)),(A||M?(A>M?p:f).review?.[L]:p.review?.[L]||f.review?.[L])&&(S.review[L]=!0)}for(const L of["exam","previousExam"])(p[L]?.score??-1)>(f[L]?.score??-1)&&(S[L]=p[L]);(p.bestPrediction!=null||f.bestPrediction!=null)&&(S.bestPrediction=Math.max(p.bestPrediction||0,f.bestPrediction||0));const j={...c.daily,...y.daily};for(const L of Object.keys(j))j[L]=Math.max(c.daily?.[L]||0,y.daily?.[L]||0);const N=n.mergeLabs(c.lab,y.lab);return{...y,daily:j,lab:N,linuxLab:S,xp:5*Object.keys(S.earned).length}};const b=new Map;async function o(t,r){const s=e.kullanici.id+"/"+t,c=await _("/api/ilerleme/"+t,"PUT",{durum:r,base:b.get(s)});if(c.ok){const y=await u(c);y.guncelleme&&b.set(s,y.guncelleme)}return c}const m=t=>JSON.stringify(t,(r,s)=>s&&typeof s=="object"&&!Array.isArray(s)?Object.fromEntries(Object.entries(s).sort(([c],[y])=>c.localeCompare(y))):s),a=(t,r)=>Object.keys({...t,...r}),d=(t,r,s)=>Object.fromEntries(a(t,r).map(c=>[c,s(t?.[c],r?.[c],c)])),g=(t,r)=>Math.max(t||0,r||0);function O(t=[],r=[],s=500){return[...new Map([...t,...r].map(y=>[y.id||m(y),y])).values()].sort((y,p)=>String(y.date||"").localeCompare(String(p.date||""))||(y.at||0)-(p.at||0)||m(y).localeCompare(m(p))).slice(-s)}n.mergeLabs=(t,r)=>d(t,r,(s={},c={})=>{const y=(s.resetAt||0)>(c.resetAt||0)?s:c,p=(s.resetAt||0)===(c.resetAt||0);return{...y,adim:p?g(s.adim,c.adim):y.adim||0,bitti:!!(p?s.bitti||c.bitti:y.bitti),kazanildi:!!(s.kazanildi||c.kazanildi),...s.tarih||c.tarih?{tarih:[s.tarih,c.tarih].filter(Boolean).sort()[0]}:{}}}),n.mergeMat=function(t,r){const s=p=>p&&typeof p=="object"&&!Array.isArray(p)?p:{};t=s(t),r=s(r);const c={},y=(r.provaAn||0)>(t.provaAn||0)?r:t;for(const p of a(t,r)){if(p.startsWith("prova")){p in y&&(c[p]=y[p]);continue}const f=s(t[p]),S=s(r[p]);if(p==="takil"){c[p]=d(f,S,(j,N)=>(N?.n||0)>(j?.n||0)?N:j||N);continue}c[p]={adim:{...s(f.adim),...s(S.adim)},dogru:{...s(f.dogru),...s(S.dogru)}},(f.tekrar||S.tekrar)&&(c[p].tekrar=d(s(f.tekrar),s(S.tekrar),(j,N)=>(N?.n||0)>(j?.n||0)?N:j||N)),(f.puan!=null||S.puan!=null)&&(c[p].puan=g(f.puan,S.puan))}return c};const z=t=>{let r=null;try{r=JSON.parse(localStorage.getItem("quagen-mat")||"null")}catch{}return r&&Object.keys(r).length?{...t,mat:n.mergeMat(r,t?.mat)}:t};n.mergeProgress=function(t,r){const s=h(t,r);return s&&(t?.mat||r?.mat)?{...s,mat:n.mergeMat(t?.mat,r?.mat)}:s};function h(t,r){if(!t||!r)return t||r;if((t.updatedAt||0)>(r.updatedAt||0)&&([t,r]=[r,t]),(r.resetAt||0)!==(t.resetAt||0))return(r.resetAt||0)>(t.resetAt||0)?r:t;const s={...t,...r,xp:g(t.xp,r.xp),daily:d(t.daily,r.daily,g)};for(const c of["cards","badges","skills","code","placed"])(t[c]||r[c])&&(s[c]={...t[c],...r[c]});if(s.phases=d(t.phases,r.phases,(c={},y={})=>({...c,...y,viewed:!!(c.viewed||y.viewed),passed:{...c.passed,...y.passed},attempts:d(c.attempts,y.attempts,g),hintsUsed:{...c.hintsUsed,...y.hintsUsed},explain:{...c.explain,...y.explain}})),(t.lab||r.lab)&&(s.lab=n.mergeLabs(t.lab,r.lab)),t.study||r.study){const c=t.study||{},y=r.study||{},p=d(c.points,y.points,g),f=S=>Object.values(S||{}).reduce((j,N)=>j+N,0);s.xp=g((t.xp||0)-f(c.points),(r.xp||0)-f(y.points))+f(p),s.study={...c,...y,earned:{...c.earned,...y.earned},points:p,events:O(c.events,y.events),history:O(c.history,y.history,100)}}if(t.cFinal||r.cFinal){const c=t.cFinal||{},y=r.cFinal||{},p=s.cFinal={...c,...y,markAt:d(c.markAt,y.markAt,g),marks:d(c.marks,y.marks,(f,S,j)=>(c.markAt?.[j]||0)>(y.markAt?.[j]||0)?f:S??f),exams:d(c.exams,y.exams,(f,S)=>!f||!S?f||S:(f.started||0)!==(S.started||0)?(f.started||0)>(S.started||0)?f:S:f.finished?f:S.finished?S:{...f,...S,answers:{...f.answers,...S.answers}}),rounds:O(c.rounds,y.rounds,20),archive:O(c.archive,y.archive,30)};p.round&&p.rounds.some(f=>f.at===p.round.at)&&delete p.round,(c.lab||y.lab)&&(p.lab={...c.lab,...y.lab,...Object.fromEntries(["review","stars","notes","errors"].map(f=>[f,{...c.lab?.[f],...y.lab?.[f]}]))})}return s}const E=new Set,e={kullanici:null,portfoy:null,durum:"yerel",dinle(t){return E.add(t),()=>E.delete(t)},yay(){E.forEach(t=>{try{t(e)}catch{}})},cevrimdisi:!1,son:()=>{try{return n.bulut&&!localStorage.getItem("quagen-oturum")?null:x()||null}catch{return null}},async ben(){if(n.hesapYok)return e.kullanici=null,e.yay(),null;let t=!1;try{let r=0;const s=await Promise.race([_("/api/auth/ben"),new Promise((c,y)=>{r=setTimeout(()=>y(new Error("zaman aşımı")),6e3)})]).finally(()=>clearTimeout(r));if(s.ok){const c=await u(s);e.kullanici=c.kullanici,e.portfoy=c.portfoy||null}else e.kullanici=null,t=s.status===0||s.status>=500}catch{e.kullanici=null,t=!0}return e.kullanici?x(e.kullanici):t?e.kullanici=x():x(null),e.cevrimdisi=t&&!!e.kullanici,e.cevrimdisi&&(e.durum="cevrimdisi"),e.yay(),e.kullanici},async kayit(t){if(n.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const r=await _("/api/auth/kayit","POST",t),s=await u(r);if(!r.ok)throw Object.assign(new Error(s.error||"Kayıt başarısız."),{alanlar:s.alanlar||{},status:r.status});return e.kullanici=s.kullanici,e.yay(),s.kullanici},async giris(t){if(n.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const r=await _("/api/auth/giris","POST",t),s=await u(r);if(!r.ok)throw Object.assign(new Error(s.error||"Giriş başarısız."),{status:r.status});return e.kullanici=s.kullanici,e.yay(),s.kullanici},async cikis(){if(x(null),clearTimeout(e.zamanlayici),await e.esitle(),e.durum!=="esitlendi")return window.alert("İlerlemen henüz gönderilemedi. Kayıtların bu cihazda kaldı. Bağlantını kontrol edip çıkışı yeniden dene."),!1;try{if(!(await _("/api/auth/cikis","POST",{})).ok)throw new Error}catch{return window.alert("Çıkış yapılamadı. Tekrar dene."),!1}try{n.kayitlariSil(),localStorage.removeItem(v)}catch{}return e.kullanici=null,e.yay(),!0},async esitle(t=!0){if(!e.kullanici||e.cevrimdisi)return e.durum="cevrimdisi",!1;e.durum="esitleniyor",e.yay();let r=null;try{r=localStorage.getItem(v)}catch{}if(r&&r!==e.kullanici.id){n.store.replace({},{sessiz:!0});try{n.kayitlariSil()}catch{}}try{localStorage.setItem(v,e.kullanici.id)}catch{}try{const s=await _("/api/ilerleme");if(!s.ok)throw new Error;const c=(await u(s)).ilerleme||{};let y=!1;for(const p of n.paths){b.set(e.kullanici.id+"/"+p.id,c[p.id]?.guncelleme||0);const f=n.readLangState(p.id),S=c[p.id]&&c[p.id].durum;if(!f&&!S&&!(p.id==="js"&&z(null)))continue;const j=p.id==="linux"?n.mergeLinux(f,S):n.mergeProgress(p.id==="js"?z(f):f,S);if(j&&(m(j)!==m(f)&&(p.id===n.lang?(n.store.replace(j,{sessiz:!0}),y=!0):localStorage.setItem(p.key,JSON.stringify(j))),m(j)!==m(S))){const N=await o(p.id,j);if(t&&N.status===409)return e.esitle(!1);if(!N.ok)throw new Error("Kayıt bekliyor")}}return e.durum="esitlendi",e.yay(),y}catch{return e.durum="hata",e.yay(),!1}},zamanlayici:null,planla(){e.kullanici&&(clearTimeout(e.zamanlayici),e.durum="esitleniyor",e.yay(),e.zamanlayici=setTimeout(()=>e.yukleSimdi().catch(()=>{e.durum="hata",e.yay()}),n.lang==="linux"?350:1500))},async yukleSimdi(){if(!e.kullanici||!n.store)return;clearTimeout(e.zamanlayici),e.zamanlayici=null;let t;if(!b.has(e.kullanici.id+"/"+n.lang))return n.store.save({sessiz:!0}),e.esitle();try{if(t=await o(n.lang,n.store.state),t.status===409)return e.esitle()}catch{t={ok:!1,status:0}}!t.ok&&(t.status===0||t.status>=500)&&typeof navigator<"u"&&navigator.onLine===!1?(e.cevrimdisi=!0,e.durum="cevrimdisi"):(e.cevrimdisi=!1,e.durum=t.ok?"esitlendi":"hata",t.status===409&&window.KD_APP?.toast("Başka cihazda değişiklik var. Hesap merkezinden eşitle.")),e.yay()},async portfoyKaydet(t){const r=await _("/api/portfoy","PUT",t),s=await u(r);if(!r.ok)throw new Error(s.error||"Portföy kaydedilemedi.");return e.portfoy=s.portfoy,e.yay(),s.portfoy},verim(){const t={};for(const r of n.paths){const s=n.store&&r.id===n.lang?n.store.state:n.readLangState(r.id);s&&(t[r.id]=s)}return{tur:"quagen-verim",surum:1,tarih:new Date().toISOString(),hesap:e.kullanici||null,portfoy:e.portfoy||null,profil:n.readProfile(),ilerleme:t}},verimiYukle(t){const r=y=>!!y&&typeof y=="object"&&!Array.isArray(y);if(!r(t))throw new Error("Dosya okunamadı.");const s=t.tur==="quagen-verim"?t.ilerleme:"phases"in t?{[n.lang]:t}:null,c=r(s)?n.paths.filter(y=>r(s[y.id])&&r(s[y.id].phases)):[];if(!c.length)throw new Error("Bu dosyada QUAGEN ilerlemesi yok.");for(const y of c){const p=Object.assign({},s[y.id],{updatedAt:Date.now()});y.id===n.lang?n.store.replace(p):localStorage.setItem(y.key,JSON.stringify(p))}return c.map(y=>y.id)},async hesapSil(t){const r=await _("/api/hesap","DELETE",{parola:t}),s=await u(r);if(!r.ok)throw new Error(s.error||"Hesap silinemedi.");clearTimeout(e.zamanlayici),e.zamanlayici=null,e.portfoy=null;try{n.kayitlariSil(),localStorage.removeItem(v);for(const c of Object.keys(localStorage))/^(kd-|quagen-)/.test(c)&&localStorage.removeItem(c)}catch{}x(null),e.kullanici=null,e.yay()}};n.hesap=e,n.onSave=()=>e.planla();const l=()=>{if(e.kullanici&&e.durum==="esitleniyor"&&n.store)try{clearTimeout(e.zamanlayici);const t=JSON.stringify({durum:n.store.state,base:b.get(e.kullanici.id+"/"+n.lang)??0});fetch("/api/ilerleme/"+n.lang,{method:"PUT",keepalive:(typeof TextEncoder=="function"?new TextEncoder().encode(t).length:t.length)<=6e4,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:t}).then(async r=>{if(!r.ok)return;const s=await u(r);s.guncelleme&&e.kullanici&&b.set(e.kullanici.id+"/"+n.lang,s.guncelleme)}).catch(()=>{})}catch{}};let i=0;addEventListener("online",w);function w(){!e.kullanici||n.hesapYok||e.ben().then(t=>{if(t&&!e.cevrimdisi)return n.store.save({sessiz:!0}),e.esitle()}).catch(()=>{})}e.dinle(()=>{clearTimeout(i),e.cevrimdisi&&typeof navigator<"u"&&navigator.onLine&&(i=setTimeout(w,2e4),i&&i.unref&&i.unref())}),addEventListener("pagehide",l),addEventListener("visibilitychange",()=>{typeof document<"u"&&document.visibilityState==="hidden"&&l()})}(window.KD),function(n){const v=n.store,k=[.4872,1.4003,3.7145,13.8206,5.1618,1.2298,.8975,.031,1.6474,.1367,1.0461,2.1072,.0793,.3246,1.587,.2272,2.8755],x=-.5,u=19/81,_=.9,b=864e5,o=6e4,m={0:1,3:2,4:3,5:4},a=e=>Math.min(10,Math.max(1,e)),d=(e,l)=>Math.pow(1+u*e/l,x),g=e=>a(k[4]-(e-3)*k[5]),O=e=>Math.min(36500,Math.max(1,Math.round(e/u*(Math.pow(_,1/x)-1))));function z(e){if(!e||e.s!==void 0)return e;const l={s:null,d:null,last:null,due:e.due||Date.now(),reps:e.reps||0,lapses:0};return e.reps>0&&e.interval>0&&(l.s=e.interval,l.d=a(11-(e.ease-1.3)*5),l.last=l.due-e.interval*b),l}function h(e,l,i=Date.now()){const w=m[l]||3,t=Object.assign({},e);if(!t.s)t.s=k[w-1],t.d=g(w);else{const r=Math.max(0,(i-(t.last||i))/b),s=d(r,t.s);t.d=a(k[7]*g(3)+(1-k[7])*(t.d-k[6]*(w-3))),w===1?(t.s=Math.max(.1,k[11]*Math.pow(t.d,-k[12])*(Math.pow(t.s+1,k[13])-1)*Math.exp(k[14]*(1-s))),t.lapses=(t.lapses||0)+1):t.s=t.s*(Math.exp(k[8])*(11-t.d)*Math.pow(t.s,-k[9])*(Math.exp(k[10]*(1-s))-1)*(w===2?k[15]:1)*(w===4?k[16]:1)+1)}return t.reps=(t.reps||0)+1,t.last=i,t.due=w===1?i+10*o:i+O(t.s)*b,t}const E=e=>{const l=e/o;if(l<60)return Math.round(l)+" dk";const i=e/b;return i<30?Math.round(i)+" gün":i<365?Math.round(i/30)+" ay":(i/365).toFixed(1)+" yıl"};for(const e in v.state.cards)v.state.cards[e]=z(v.state.cards[e]);n.srs={enroll(e){let l=!1;e.forEach(i=>{v.state.cards[i]||(v.state.cards[i]={s:null,d:null,last:null,due:Date.now(),reps:0,lapses:0},l=!0)}),l&&v.save()},review(e,l){const i=h(z(v.state.cards[e])||{s:null,reps:0},l);return v.state.cards[e]=i,v.save(),i},preview(e){const l=z(v.state.cards[e])||{s:null},i=Date.now();return Object.fromEntries([0,3,4,5].map(w=>[w,E(h(l,w,i).due-i)]))},retrievability(e){const l=v.state.cards[e];return!l||!l.s||!l.last?null:d((Date.now()-l.last)/b,l.s)},due(e){const l=Date.now();return e.filter(i=>v.state.cards[i.id]&&v.state.cards[i.id].due<=l)},upcoming(e=7){const l=Array(e).fill(0),i=new Date;i.setHours(0,0,0,0);for(const w in v.state.cards){const t=Math.floor((v.state.cards[w].due-i)/b);t>=0&&t<e?l[t]++:t<0&&l[0]++}return l}}}(window.KD),function(n){const v=n.store,k={L0:.15,T:.12,S:.1,G:.2},x=u=>Math.min(.999,Math.max(.001,u));n.bkt={MASTERY:.95,get(u){const _=v.state.skills[u];return _??null},observe(u,_,b=1){let o=v.state.skills[u]==null?k.L0:x(v.state.skills[u]);const m=k.S,a=Math.min(.45,k.G+(1-b)*.25),d=_?o*(1-m)/(o*(1-m)+(1-o)*a):o*m/(o*m+(1-o)*(1-a));return o=d+(1-d)*k.T,v.state.skills[u]=x(Math.round(o*1e3)/1e3),v.save(),o},prior(u,_){v.state.skills[u]=Math.max(v.state.skills[u]||0,_),v.save()}},n.calib={record(u,_){v.state.calib.push({c:u,ok:!!_,t:Date.now()}),v.state.calib.length>400&&v.state.calib.shift(),v.save()},summary(){const u=v.state.calib;if(!u.length)return null;const _=u.reduce((a,d)=>a+Math.pow(d.c-(d.ok?1:0),2),0)/u.length,b=[.3,.6,.9].map(a=>{const d=u.filter(g=>g.c===a);return{c:a,n:d.length,rate:d.length?d.filter(g=>g.ok).length/d.length:null}}),o=u.reduce((a,d)=>a+d.c,0)/u.length,m=u.filter(a=>a.ok).length/u.length;return{n:u.length,brier:_,buckets:b,bias:o-m}}}}(window.KD),function(n){n.TABLO_SRC="console.table=function(v){if(v===null||typeof v!=='object')return console.log(v);var ks=Object.keys(v),bas=[],tek=false,nes=function(x){return x!==null&&typeof x==='object'},yaz=function(x){return x===undefined?'':typeof x==='string'?x:fmt(x)};ks.forEach(function(k){if(nes(v[k]))Object.keys(v[k]).forEach(function(s){if(bas.indexOf(s)<0)bas.push(s)});else tek=true});var l=[['(index)'].concat(bas,tek?['Values']:[])].concat(ks.map(function(k){return[k].concat(bas.map(function(s){return nes(v[k])?yaz(v[k][s]):''}),tek?[nes(v[k])?'':yaz(v[k])]:[])})),en=l[0].map(function(_,i){return Math.max.apply(null,l.map(function(r){return Array.from(r[i]).length}))}),cizgi=function(a,b,c){return a+en.map(function(n){return'─'.repeat(n+2)}).join(b)+c},s=l.map(function(r){return'│'+r.map(function(x,i){return' '+x+' '.repeat(en[i]-Array.from(x).length)+' '}).join('│')+'│'});s.splice(1,0,cizgi('├','┼','┤'));console.log([cizgi('┌','┬','┐')].concat(s,[cizgi('└','┴','┘')]).join(String.fromCharCode(10)))};";const v=`
const fmt = (v) => {
  try {
    if (typeof v === "string") return JSON.stringify(v);
    if (typeof v === "function") return "[Function " + (v.name || "anonim") + "]";
    if (v === undefined) return "undefined";
    if (typeof v === "number" && isNaN(v)) return "NaN";
    if (v instanceof Promise) return "Promise {…}";
    if (v instanceof Error) return v.name + ": " + v.message;
    return JSON.stringify(v);
  } catch (e) { return String(v); }
};
const logFmt = (v) => typeof v === "string" ? v : fmt(v);
["log", "info", "warn", "error"].forEach((k) => {
  console[k] = (...a) => postMessage({ type: "log", level: k, text: a.map(logFmt).join(" ") });
});
${n.TABLO_SRC}
function eq(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => eq(a[k], b[k]));
}
const lineOf = (err) => {
  const m = String(err && err.stack || "").match(/<anonymous>:(\\d+):\\d+/);
  return m ? Math.max(1, Number(m[1]) - 2) : null;
};
const SQL_BASE = "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/";
let SQLP = null;
function sqlReady() {
  if (!SQLP) { importScripts(SQL_BASE + "sql-wasm.js"); SQLP = initSqlJs({ locateFile: (f) => SQL_BASE + f }); }
  return SQLP;
}
const lastSet = (r) => (r && r.length ? r[r.length - 1] : { columns: [], values: [] });
const rowKey = (r) => JSON.stringify(r);
const byKey = (a, b) => (rowKey(a) < rowKey(b) ? -1 : rowKey(a) > rowKey(b) ? 1 : 0);
async function runSql(d) {
  let SQL;
  try { SQL = await sqlReady(); } catch (err) { postMessage({ type: "done", error: "SQLite yüklenemedi. İnternet bağlantını kontrol et." }); return; }
  const fresh = () => { const db = new SQL.Database(); if (d.setup) db.run(d.setup); return db; };
  let table = null;
  try { const db = fresh(); table = lastSet(db.exec(d.code)); db.close(); }
  catch (err) { postMessage({ type: "done", error: "SQL hatası: " + err.message }); return; }
  if (!d.tests) { postMessage({ type: "done", table }); return; }
  const results = [];
  for (const t of d.tests) {
    const label = t.label;
    try {
      if (t.codeMatch) { const ok = new RegExp(t.codeMatch, "i").test(d.code); results.push({ label, pass: ok, got: ok ? "var" : "yok", expected: t.codeHint || "kodda bulunmalı" }); continue; }
      const db = fresh();
      let set = lastSet(db.exec(d.code));
      if (t.fails) { let failed = false; try { db.exec(t.fails); } catch (e2) { failed = true; } db.close(); results.push({ label, pass: failed, got: failed ? "reddedildi" : "kabul edildi", expected: "veritabanı reddetmeli" }); continue; }
      if (t.verify) set = lastSet(db.exec(t.verify));
      db.close();
      const rows = set.values;
      if (t.contains) { const ok = JSON.stringify(rows).includes(t.contains); results.push({ label, pass: ok, got: fmt(rows), expected: "'" + t.contains + "' içermeli" }); continue; }
      const pass = t.unordered ? eq(rows.slice().sort(byKey), t.expected.slice().sort(byKey)) : eq(rows, t.expected);
      results.push({ label, pass, got: fmt(rows), expected: fmt(t.expected) });
    } catch (err) {
      results.push({ label, pass: false, got: "SQL hatası: " + err.message, expected: fmt(t.expected), error: true });
    }
  }
  postMessage({ type: "done", results, table });
}
onmessage = async (e) => {
  const { code, fn, tests, wait } = e.data;
  if (e.data.mode === "sql") return runSql(e.data);
  if (e.data.db) {
    try {
      const SQL = await sqlReady();
      const db = new SQL.Database(); db.run(e.data.db);
      self.db = db;
      self.sorgu = (q, p) => { const st = db.prepare(q); if (p) st.bind(p); const out = []; while (st.step()) out.push(st.getAsObject()); st.free(); return out; };
      self.calistir = (q, p) => { db.run(q, p); const degisen = db.getRowsModified(); return { degisen, sonId: self.sorgu("SELECT last_insert_rowid() AS id")[0].id }; };
    } catch (err) { postMessage({ type: "done", error: "SQLite yüklenemedi. İnternet bağlantını kontrol et." }); return; }
  }
  let scope;
  try {
    scope = new Function(code + "\\n;return function (__x) { return eval(__x); };")();
  } catch (err) {
    postMessage({ type: "done", error: err.name + ": " + err.message, line: lineOf(err) });
    return;
  }
  if (!tests) {
    await new Promise((r) => setTimeout(r, wait || 700));
    postMessage({ type: "done" });
    return;
  }
  const results = [];
  for (const t of tests) {
    const label = t.label || (fn + "(" + (t.args || []).map(fmt).join(", ") + ")");
    try {
      let val;
      if (t.setup) scope(t.setup);
      const t0 = performance.now();
      if (t.expr) val = scope(t.expr);
      else {
        const f = scope("typeof " + fn + " !== 'undefined' ? " + fn + " : undefined");
        if (typeof f !== "function") throw new ReferenceError("'" + fn + "' adında bir fonksiyon bulunamadı");
        val = f(...structuredClone(t.args || []));
      }
      val = await val;
      const ms = performance.now() - t0;
      if ("throws" in t) { results.push({ label, pass: false, got: fmt(val), expected: "hata fırlatmalı → " + t.throws }); continue; }
      const dogru = eq(val, t.expected);
      if (t.maxMs && dogru && ms > t.maxMs) { results.push({ label, pass: false, slow: true, ms: Math.round(ms), got: "doğru sonuç, ama " + Math.round(ms) + " ms sürdü", expected: "en fazla " + t.maxMs + " ms" }); continue; }
      results.push({ label, pass: dogru, got: fmt(val), expected: fmt(t.expected), ms: t.maxMs ? Math.round(ms) : undefined });
    } catch (err) {
      if ("throws" in t) {
        const ok = t.throws === true || (err && err.message === t.throws);
        results.push({ label, pass: ok, got: "Hata: " + (err && err.message), expected: "hata → " + t.throws });
      } else {
        results.push({ label, pass: false, got: (err && err.name) + ": " + (err && err.message), expected: fmt(t.expected), error: true, line: lineOf(err) });
      }
    }
  }
  postMessage({ type: "done", results });
};`;let k=null;n.run=function(x,u={}){return new Promise(_=>{k||(k=URL.createObjectURL(new Blob([v],{type:"text/javascript"})));const b=new Worker(k),o=[],m=u.timeout||3e3,a=setTimeout(()=>{b.terminate(),_({logs:o,timeout:!0,error:"Zaman aşımı: kod "+m/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"})},m);b.onmessage=d=>{const g=d.data;if(g.type==="log"){o.push(g),u.onLog&&u.onLog(g);return}clearTimeout(a),b.terminate(),_(Object.assign({logs:o},g))},b.onerror=d=>{d.preventDefault(),clearTimeout(a),b.terminate(),_({logs:o,error:d.message})},b.postMessage({code:x,fn:u.fn,tests:u.tests,wait:u.wait,mode:u.mode,setup:u.setup,db:u.db})})}}(window.KD),function(n){const v="body{margin:16px;font:15px/1.5 system-ui,-apple-system,sans-serif;color:#121110;background:#fff}",k=`{
    "/api/kurslar": [{ "id": 1, "ad": "JavaScript", "sure": 10 }, { "id": 2, "ad": "CSS", "sure": 6 }, { "id": 3, "ad": "React", "sure": 12 }],
    "/api/kullanici/1": { "id": 1, "ad": "Deniz", "rol": "öğrenci" },
    "/api/kullanici/2": { "id": 2, "ad": "Ece", "rol": "mentor" },
    "/api/katalog": [
      { "id": 1, "ad": "React", "sure": 12, "seviye": "orta" },
      { "id": 2, "ad": "CSS", "sure": 6, "seviye": "başlangıç" },
      { "id": 3, "ad": "Node.js", "sure": 14, "seviye": "orta" },
      { "id": 4, "ad": "HTML", "sure": 4, "seviye": "başlangıç" },
      { "id": 5, "ad": "TypeScript", "sure": 8, "seviye": "ileri" }
    ]
  }`,x="https://unpkg.com/react@18.3.1/umd/react.development.js",u="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js",_="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js";let b=null;n.loadBabel=()=>b||(b=new Promise((e,l)=>{if(window.Babel)return e(window.Babel);const i=document.createElement("script");i.src=_,i.onload=()=>e(window.Babel),i.onerror=()=>{b=null,l(new Error("JSX derleyicisi yüklenemedi. İnternet bağlantını kontrol et."))},document.head.appendChild(i)})),n.compileJsx=async e=>{const l=await n.loadBabel(),i=e.replace(/^[ \t]*import\b[^\n]*$/gm,"").replace(/^([ \t]*)export\s+default\s+(?=(function|class)\b)/gm,"$1").replace(/^([ \t]*)export\s+default\s+[A-Za-z_$][\w$]*\s*;?[ \t]*$/gm,"").replace(/^([ \t]*)export\s+(?=(function|const|let|class)\b)/gm,"$1");try{return{code:l.transform(i,{presets:[["react",{runtime:"classic"}]],retainLines:!0,sourceType:"script",filename:"App.jsx"}).code}}catch(w){return{error:"SyntaxError: "+String(w.message||w).split(`
`)[0].replace(/^.*?App\.jsx:\s*/,"").replace(/\s*\(\d+:\d+\)\s*$/,""),line:w.loc?w.loc.line:null}}};const o=`<script>
Object.assign(window, { useState: React.useState, useEffect: React.useEffect, useRef: React.useRef, useMemo: React.useMemo, useCallback: React.useCallback, useReducer: React.useReducer, useContext: React.useContext, createContext: React.createContext, Fragment: React.Fragment });
window.kd = {
  $: function (s) { return document.querySelector(s); },
  $$: function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); },
  text: function (s) { var e = document.querySelector(s); return e ? e.textContent : null; },
  tick: function (ms) { return window.__kdWait(ms == null ? 30 : ms); },
  click: function (s) { var e = typeof s === "string" ? document.querySelector(s) : s; if (!e) throw new Error("Öğe bulunamadı: " + s); e.click(); return kd.tick(); },
  type: function (s, v) {
    var e = typeof s === "string" ? document.querySelector(s) : s; if (!e) throw new Error("Öğe bulunamadı: " + s);
    var P = e.tagName === "TEXTAREA" ? HTMLTextAreaElement : e.tagName === "SELECT" ? HTMLSelectElement : HTMLInputElement;
    Object.getOwnPropertyDescriptor(P.prototype, "value").set.call(e, v);
    e.dispatchEvent(new Event(e.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
    return kd.tick();
  },
  submit: function (s) { var f = document.querySelector(s); if (!f) throw new Error("Form bulunamadı: " + s); f.requestSubmit(); return kd.tick(); },
  mount: function (C, props) {
    var d = document.createElement("div"); d.className = "kd-test"; d.hidden = true; document.body.appendChild(d);
    var r = ReactDOM.createRoot(d);
    ReactDOM.flushSync(function () { r.render(React.createElement(C, props || {})); });
    d.rerender = function (p) { ReactDOM.flushSync(function () { r.render(React.createElement(C, p || {})); }); };
    return d;
  },
  hook: function (fn) { var out = {}; function H() { out.current = fn(); return null; } kd.mount(H); return out; },
  get errs() { return window.__kdLogs.filter(function (l) { return l.level === "error" || l.level === "warn"; }).map(function (l) { return l.text; }); }
};
</script>`,m=`<script>
try {
  var __r = document.getElementById("root");
  if (__r && !__r.hasChildNodes() && typeof App === "function") {
    var __root = ReactDOM.createRoot(__r);
    ReactDOM.flushSync(function () { __root.render(React.createElement(App)); });
  }
} catch (e) { window.__kdSend({ type: "error", error: (e && e.name ? e.name + ": " : "") + (e && e.message || e) }); }
</script>`,a="Zaman aşımı: döngü bitmiyor. Sonsuz döngü olabilir mi?",d='if(++window.__kdL>3e6)throw new Error("'+a+'");',g='(++window.__kdL>3e6&&(function(){throw new Error("'+a+'");})())',O=e=>String(e).replace(/\b(?:(?:for|while)\s*\(((?:[^()]|\([^()]*\))*)\)|do)\s*\{/g,l=>l+d).replace(/\bwhile\s*\(((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(l,i)=>`while((${g},(${i.trim()||"false"})))`).replace(/\bfor\s*\(([^;()]*);([^;()]*);((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(l,i,w,t)=>`for(${i};(${g},${w.trim()?"("+w+")":"true"});${t})`);n.guardLoop=O;const z=e=>String(e).replace(/<\/script/gi,"<\\/script");function h(e){return`<script>(function(){
var ID=${JSON.stringify(e)};
function send(m){m.kdRun=ID;parent.postMessage(m,"*");}
function fmt(v){try{if(typeof v==="string")return JSON.stringify(v);if(v===undefined)return"undefined";if(typeof v==="number"&&isNaN(v))return"NaN";if(typeof v==="function")return"[Function "+(v.name||"anonim")+"]";if(v instanceof Element)return"<"+v.tagName.toLowerCase()+">";if(v instanceof Promise)return"Promise {…}";if(v instanceof Error)return v.name+": "+v.message;return JSON.stringify(v);}catch(e){return String(v);}}
window.__kdLogs=[];
["log","info","warn","error"].forEach(function(k){console[k]=function(){var a=[].slice.call(arguments);if(typeof a[0]==="string"&&a[0].indexOf("%")>-1){var f=a.shift();f=f.replace(/%[sdoOc]/g,function(t){if(!a.length)return t;var v=a.shift();return t==="%c"?"":String(v);});a.unshift(f);}var text=a.map(function(x){return typeof x==="string"?x:fmt(x);}).join(" ");window.__kdLogs.push({level:k,text:text});send({type:"log",level:k,text:text});};});${n.TABLO_SRC}
addEventListener("error",function(e){send({type:"error",error:(e.error&&e.error.name?e.error.name+": ":"")+String(e.message).replace(/^Uncaught (\\w+: )?/,""),line:e.lineno});});
addEventListener("unhandledrejection",function(e){send({type:"log",level:"error",text:"Yakalanmamış Promise hatası: "+(e.reason&&e.reason.message||e.reason)});});
addEventListener("submit",function(e){if(!e.defaultPrevented){e.preventDefault();window.__kdNoPrevent=true;console.warn("Form gönderildi ve sayfa yenilenecekti! e.preventDefault() unuttun mu?");}});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&!e.defaultPrevented){e.preventDefault();}});
/* Zamanlayıcı kısıtlamasından (arka plan sekmesi) etkilenmeyen bekleme: MessageChannel ile olay döngüsüne yol ver */
var __mc=new MessageChannel(),__q=[];__mc.port1.onmessage=function(){var f=__q.shift();if(f)f();};
function __yield(){return new Promise(function(r){__q.push(r);__mc.port2.postMessage(0);});}
window.__kdWait=function(ms){var end=performance.now()+ms;function loop(){return performance.now()>=end?Promise.resolve():__yield().then(loop);}return loop();};
var DB=${k};
function FakeResponse(body,status,url){this.status=status;this.ok=status>=200&&status<300;this.statusText=status===200?"OK":"Not Found";this.url=url;this.headers={get:function(h){return /content-type/i.test(h)?"application/json":null;}};this._b=body;this.bodyUsed=false;}
FakeResponse.prototype.text=function(){this.bodyUsed=true;return Promise.resolve(this._b);};
FakeResponse.prototype.json=function(){this.bodyUsed=true;var b=this._b;return new Promise(function(ok,no){try{ok(JSON.parse(b));}catch(e){no(e);}});};
FakeResponse.prototype.clone=function(){return new FakeResponse(this._b,this.status,this.url);};
window.fetch=function(url){return new Promise(function(r){window.__kdWait(40).then(function(){var u=String(url).replace(/^https?:\\/\\/[^/]+/,"").split("?")[0];var hit=DB[u];r(new FakeResponse(JSON.stringify(hit!==undefined?hit:{hata:"Bulunamadı"}),hit!==undefined?200:404,String(url)));});});};
window.__kdL=0;window.__kdSend=send;window.__kdFmt=fmt;
})();</script>`}function E(e){return`<script>(async function(){
await window.__kdWait(80);
for(var son=performance.now()+2500;performance.now()<son&&!document.documentElement.offsetWidth;)await window.__kdWait(25);
var send=window.__kdSend,fmt=window.__kdFmt;
function eq(a,b){if(Object.is(a,b))return true;if(typeof a!=="object"||typeof b!=="object"||!a||!b)return false;if(Array.isArray(a)!==Array.isArray(b))return false;var ka=Object.keys(a),kb=Object.keys(b);return ka.length===kb.length&&ka.every(function(k){return eq(a[k],b[k]);});}
var tests=${z(JSON.stringify(e||null))};
if(!tests){await window.__kdWait(400);send({type:"done"});return;}
var results=[];
for(var i=0;i<tests.length;i++){var t=tests[i];
  try{var v=(0,eval)(t.check);v=await v;results.push({label:t.label,pass:eq(v,t.expected),got:fmt(v),expected:fmt(t.expected)});}
  catch(err){results.push({label:t.label,pass:false,got:(err&&err.name)+": "+(err&&err.message),expected:fmt(t.expected),error:true});}
}
send({type:"done",results:results});
})();</script>`}n.runWeb=async function(e){let l=null;if(e.lang==="jsx"){try{l=await n.compileJsx(e.code)}catch(i){l={error:i.message}}if(l.error){if(e.host){const i=document.createElement("pre");i.className="preview-error",i.textContent=l.error+(l.line?`
(`+l.line+". satır)":""),e.host.replaceChildren(i)}return{logs:[{level:"error",text:l.error}],error:l.error,line:l.line}}}return new Promise(i=>{const w=Math.random().toString(36).slice(2);let t=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${v}</style>`,r="",s=0;e.lang==="css"?(t+=`<style>${e.code}</style>`,r=e.scaffold||""):e.lang==="html"?r=e.code:e.lang==="jsx"?r=e.scaffold||'<div id="root"></div>':r=e.scaffold||"",e.lang==="jsx"&&(t+=`<script src="${x}"></script><script src="${u}"></script>`);let c=t+h(w)+(e.lang==="jsx"?o:"")+`</head><body>
`+r+`
`;(e.lang==="js"||e.lang==="jsx")&&(c+=`<script>
`,s=c.split(`
`).length,c+=z(O(l?l.code:e.code))+`
</script>
`,e.lang==="jsx"&&(c+=m)),c+=E(e.tests)+"</body></html>";let y=e.host;y||(y=document.getElementById("kd-offscreen")||Object.assign(document.body.appendChild(document.createElement("div")),{id:"kd-offscreen"}),y.style.cssText="position:fixed;left:-10000px;top:0;width:800px;height:600px;");const p=document.createElement("iframe");p.setAttribute("sandbox","allow-scripts allow-forms"),p.title="Önizleme",p.className="preview-frame",y.replaceChildren(p);const f=[];let S=null,j=null,N=!1;const L=R=>{N||(N=!0,clearTimeout(M),removeEventListener("message",A),i(Object.assign({logs:f,error:S,line:j},R)))},A=R=>{const T=R.data;if(!(R.source!==p.contentWindow||!T||T.kdRun!==w)){if(T.type==="log"){f.push(T);return}if(T.type==="error"){f.push({level:"error",text:T.error}),S||(S=T.error,(e.lang==="js"||e.lang==="jsx")&&T.line>=s&&(j=T.line-s+1));return}T.type==="done"&&L({results:T.results})}},M=setTimeout(()=>L({timeout:!0,error:S||"Zaman aşımı: sayfa yanıt vermedi. Sonsuz döngü olabilir mi?"}),e.lang==="jsx"?9e3:5e3);addEventListener("message",A),p.srcdoc=c})}}(window.KD),function(n){const v=['#line 1 "quagen_on.h"',"#include <stdio.h>","#include <stdlib.h>","#include <string.h>","#include <stdbool.h>","#include <stdint.h>","#include <math.h>","#include <ctype.h>","#include <stdarg.h>","static long kd_ayrilan = 0;","static inline const char *kd_yaz(const char *b, ...) { static char m[400]; va_list a; va_start(a, b); vsnprintf(m, sizeof m, b, a); va_end(a); return m; }","#ifdef KD_TARAYICI","#define KD_BAS 16","#define KD_CANLI 0x51A6E7u","#define KD_OLU 0xDEADF0u",'static void kd_dur(const char *tur, void *p) { fprintf(stderr, "QUAGEN bellek denetimi: %s (%p)\\n", tur, p); abort(); }',"static void kd_kontrol(void *p) { unsigned char *b = (unsigned char *)p - KD_BAS; unsigned m = *(unsigned *)(b + 8);",'  if (m == KD_OLU) kd_dur("double-free: ayni bellek iki kez free edildi", p);','  if (m != KD_CANLI) kd_dur("bad-free: malloc ile alinmamis bir adres", p);','  size_t n = *(size_t *)b; for (int i = 0; i < 8; i++) if (b[KD_BAS + n + i] != 0xFD) kd_dur("heap-buffer-overflow: ayrilan blogun sonundan tasildi", p); }',"static void *kd_malloc(size_t n) { unsigned char *b = malloc(KD_BAS + n + 8); if (!b) return NULL;","  *(size_t *)b = n; *(unsigned *)(b + 8) = KD_CANLI; memset(b + KD_BAS, 0xBE, n); memset(b + KD_BAS + n, 0xFD, 8); kd_ayrilan++; return b + KD_BAS; }","static void *kd_calloc(size_t a, size_t c) { if (c && a > (size_t)-1 / c) return NULL; void *p = kd_malloc(a * c); if (p) memset(p, 0, a * c); return p; }","static void kd_free(void *p) { if (!p) return; kd_kontrol(p); unsigned char *b = (unsigned char *)p - KD_BAS;","  *(unsigned *)(b + 8) = KD_OLU; memset(p, 0xDD, *(size_t *)b); kd_ayrilan--; }","static void *kd_realloc(void *p, size_t n) { if (!p) return kd_malloc(n); kd_kontrol(p); size_t eski = *(size_t *)((unsigned char *)p - KD_BAS);","  void *q = kd_malloc(n); if (!q) return NULL; memcpy(q, p, eski < n ? eski : n); kd_free(p); return q; }","#else","static inline void *kd_malloc(size_t n) { void *p = malloc(n); if (p) kd_ayrilan++; return p; }","static inline void *kd_calloc(size_t a, size_t b) { void *p = calloc(a, b); if (p) kd_ayrilan++; return p; }","static inline void *kd_realloc(void *p, size_t n) { void *q = realloc(p, n); if (!p && q) kd_ayrilan++; return q; }","static inline void kd_free(void *p) { if (p) kd_ayrilan--; free(p); }","#endif","#define malloc kd_malloc","#define calloc kd_calloc","#define realloc kd_realloc","#define free kd_free",'#line 1 "main.c"'].join(`
`)+`
`,k={int:h=>`printf("\\n@@KD%d@@%d\\n", __i, (int)(${h}));`,long:h=>`printf("\\n@@KD%d@@%ld\\n", __i, (long)(${h}));`,size:h=>`printf("\\n@@KD%d@@%zu\\n", __i, (size_t)(${h}));`,double:h=>`printf("\\n@@KD%d@@%.9g\\n", __i, (double)(${h}));`,char:h=>`printf("\\n@@KD%d@@%c\\n", __i, (char)(${h}));`,bool:h=>`printf("\\n@@KD%d@@%d\\n", __i, (${h}) ? 1 : 0);`,str:h=>`{ const char *kd_s = (${h}); printf("\\n@@KD%d@@%s\\n", __i, kd_s ? kd_s : "(null)"); }`};k.yaz=h=>k.str(`kd_yaz(${h})`);function x(h){return`
#line 1 "quagen_test.c"
int main(void) {
  setvbuf(stdout, NULL, _IONBF, 0);
${h.map((e,l)=>e.expr?`  { int __i = ${l}; ${e.setup||""}
    ${k[e.type||"int"](e.expr)} }`:"").join(`
`)}
  return 0;
}
`}const u=(h,E)=>E==="str"?JSON.stringify(h):E==="char"?"'"+h+"'":String(h),_=h=>String(h).replace(/\r/g,"").split(`
`).map(E=>E.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,""),b=[[/heap-buffer-overflow/,"Ayrılan bellek bloğunun dışına erişildi: dizi sınırını aştın ya da metnin sonundaki '\\0' için yer ayırmadın."],[/stack-buffer-overflow/,"Yığındaki bir dizinin sınırı aşıldı: indeks 0 ile n − 1 arasında olmalı."],[/global-buffer-overflow/,"Global bir dizinin sınırı aşıldı."],[/heap-use-after-free/,"free edilmiş belleği kullandın. free'den sonra o işaretçiyle işin bitmiş olmalı."],[/double-free/,"Aynı bellek iki kez free edildi."],[/attempting free on address which was not malloc|bad-free/,"malloc ile alınmamış bir adres free edildi."],[/stack-overflow/,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/SEGV|segmentation|null pointer|address 0x0+\b/i,"Geçersiz bir adrese erişildi: NULL ya da başlatılmamış bir işaretçi kullanılıyor olabilir."],[/signed integer overflow/,"İşaretli tam sayı taştı: sonuç türün sınırını aştı. Daha geniş bir tür (long) gerekebilir."],[/division by zero/,"Sıfıra bölme yapıldı."],[/index .* out of bounds/,"Dizi indeksi sınırların dışında."],[/shift exponent/,"Geçersiz bit kaydırma miktarı."],[/load of null pointer|member access within null pointer/,"NULL işaretçi üzerinden okuma yapıldı."],[/memory access out of bounds/,"Belleğin geçersiz bir yerine erişildi: dizi sınırı dışı, NULL ya da başlatılmamış bir işaretçi olabilir."],[/call stack|Maximum call stack|stack exhausted/i,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/integer divide by zero|divide by zero/,"Sıfıra bölme yapıldı."],[/integer overflow/,"Tam sayı taşması (ya da INT_MIN / -1) oluştu."],[/\[wasm\] unreachable/,"Program tanımsız bir duruma ulaştı ve durduruldu: işaretli tam sayı taşması, dizi sınırı dışına erişim ya da abort() olabilir. Hata satırını bulmak için değişkenlerin değerlerini printf ile yazdır."]];function o(h){if(!h)return null;if(h.timedOut)return{text:"Program 4 saniyede bitmedi. Döngünün bitiş koşulunu ya da özyinelemenin temel durumunu kontrol et.",line:null};const E=h.stderr||"";if(!E&&h.exitCode===0)return null;const e=E.match(/main\.c:(\d+)/),l=e?Number(e[1]):null,i=b.find(([t])=>t.test(E)),w=(E.match(/SUMMARY: [^\n]+/)||E.match(/runtime error: [^\n]+/)||[""])[0];return i?{text:i[1]+(l?` (main.c, ${l}. satır)`:""),line:l,raw:w}:h.signal?{text:`Program ${h.signal} sinyaliyle sonlandı.`,line:l,raw:w}:h.exitCode!==0&&E?{text:"Program hata ile bitti.",line:l,raw:w||E.split(`
`)[0]}:null}n.explainCrash=o;function m(h){const E=String(h||"").split(`
`),e=E.find(w=>/main\.c:\d+:\d+: error/.test(w))||E.find(w=>/error/.test(w))||E[0]||"",l=e.match(/main\.c:(\d+):\d+: (?:fatal )?error: (.*)/),i=E.filter(w=>/main\.c:\d+:\d+: warning/.test(w));return{line:l?Number(l[1]):null,msg:l?l[2]:e,warnings:i}}n.cCompileInfo=m;let a=null;const d=()=>a||(a=fetch("/api/c/token",{cache:"no-store"}).then(h=>{if(!h.ok)throw new Error;return h.json()}).then(h=>h.token).catch(h=>{throw a=null,h})),g=(h,E)=>n.cTarayici?n.cTarayici.calistirHepsi(h,E):Promise.resolve({netError:"C derleyicisi yüklenemedi."});async function O(h,E){if(n.statik)return g(h,E);let e;try{e=await d()}catch{return g(h,E)}try{let l=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":e},body:JSON.stringify({code:h,runs:E})});l.status===403&&(a=null,e=await d(),l=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":e},body:JSON.stringify({code:h,runs:E})}));const i=await l.json();return l.ok?i:{netError:i.error||"C çalıştırıcı hata verdi ("+l.status+")."}}catch{return{netError:"C çalıştırıcıya ulaşılamadı. Sunucuyu node server.js ile başlattığından emin ol."}}}n.runC=async function(h,E={}){const e=E.mode||"fn",l=E.tests||null,i=[],w=/\bmain\s*\(/.test(h);let t,r;if(e==="stdout"||!l&&w)t=v+h,r=l?l.filter(f=>!f.codeMatch&&!f.codeNot).map(f=>({stdin:f.stdin||""})):[{stdin:E.stdin||""}];else{const f=l?l.filter(S=>S.expr):[];t=v+h+(l?x(f):`
int main(void) { return 0; }
`),r=[{stdin:""}]}const s=await O(t,r);if(s.netError)return{logs:i,error:s.netError};const c=m(s.compile&&s.compile.output);if(c.warnings.forEach(f=>i.push({level:"warn",text:f.replace(/^.*?main\.c:/,"main.c:")})),!s.compile.ok)return{logs:i,error:"Derleme hatası: "+c.msg,line:c.line,compileOutput:s.compile.output,compileError:!0};const y=f=>o(f);if(!l){const f=s.runs[0];f.stdout&&f.stdout.replace(/\n$/,"").split(`
`).forEach(j=>i.push({level:"log",text:j}));const S=y(f);return S?{logs:i,error:S.text+(S.raw?`
`+S.raw:""),line:S.line}:(!f.stdout&&!w&&i.push({level:"log",text:"Derleme başarılı"+(c.warnings.length?", uyarıları oku.":", uyarı yok.")+" Bu görevde main yok; kodunu testler çağırır."}),{logs:i})}const p=[];if(e==="stdout"){let f=0;for(const S of l){if(S.codeMatch||S.codeNot){p.push(z(S,h));continue}const j=s.runs[f++],N=y(j),L=_(j.stdout),A=_(S.stdout),M=!N&&(S.contains?L.includes(_(S.contains)):L===A);p.push({label:S.label,pass:M,got:N?N.text:JSON.stringify(L),expected:JSON.stringify(S.contains?"…"+_(S.contains)+"…":A),crash:N,line:N&&N.line})}}else{const f=s.runs[0],S={};String(f.stdout).replace(/@@KD(\d+)@@([^\n]*)/g,(A,M,R)=>(S[M]=R,A));const j=String(f.stdout).replace(/\n?@@KD\d+@@[^\n]*\n?/g,`
`).trim();j&&j.split(`
`).forEach(A=>i.push({level:"log",text:A}));const N=y(f);let L=0;for(const A of l){if(A.codeMatch||A.codeNot){p.push(z(A,h));continue}const M=String(L++);if(!(M in S)){p.push({label:A.label,pass:!1,got:N?N.text:"Bu teste gelinemedi.",expected:u(A.expected,A.type),crash:N,line:N&&N.line,error:!0});continue}const R=S[M];let T;A.type==="double"?T=Math.abs(parseFloat(R)-A.expected)<=1e-6*Math.max(1,Math.abs(A.expected)):A.type==="bool"?T=R===(A.expected?"1":"0"):T=R===String(A.expected);const C=A.type==="bool"?String(R==="1"):A.type==="str"?JSON.stringify(R):A.type==="char"?"'"+R+"'":R;p.push({label:A.label,pass:T,got:C,expected:u(A.expected,A.type)})}N&&i.push({level:"error",text:N.text+(N.raw?`
`+N.raw:"")})}return{logs:i,results:p,line:(p.find(f=>f.line)||{}).line}};function z(h,E){const e=E.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,""),l=h.codeMatch?new RegExp(h.codeMatch).test(e):!new RegExp(h.codeNot).test(e);return{label:h.label,pass:l,got:l?"uygun":h.codeMatch?"bulunamadı":"kullanılmış",expected:h.codeHint||(h.codeMatch?"kodda olmalı":"kullanılmamalı")}}}(window.KD),function(n){let v=null;n.tutor={async available(){if(v!==null)return v;if(n.hesapYok)return v=!1;try{const k=await fetch("/api/health",{cache:"no-store"});v=k.ok?!!(await k.json()).ai:!1}catch{v=!1}return v},dersBaglami(k){const x=(window.KD_CURRICULUM||[]).filter(a=>(a.language||"js")===(k?k.language||"js":n.lang));if(!x.length)return null;const u=window.KD_APP,_=k||u&&u.mastery&&x.find(a=>u.mastery(a)<.66)||x[u&&u.mastery?x.length-1:0],b=[];let o=0;for(const a of x.filter(d=>d.no<_.no).sort((d,g)=>g.no-d.no)){const d=(a.concepts||[]).join(", ");if(o+d.length+3>1e3)break;b.unshift(d),o+=d.length+3}const m=((window.KAM_DERSLER||{})[_.id]||[]).filter(a=>a[0]==="kod").pop();return{baslik:`Ders ${_.no}: ${_.title}`,hedef:_.goal,kavramlar:(_.concepts||[]).join(", "),ogretilenler:b.join(" | "),ornek:k?String(m?m[1]:_.example&&_.example.code||"").slice(0,900):""}},diagnose(k,x){const u=[],_=k.error||"";if(k.timeout?u.push("Kodun bitmedi. Döngünün koşulu bir gün yanlış oluyor mu? Sayaç değişkenini artırıyor musun?"):/SyntaxError/.test(_)?u.push("Söz dizimi hatası"+(k.line?" ("+k.line+". satır civarı)":"")+": parantez, süslü parantez ve tırnakların eşleştiğini kontrol et. Mesaj: "+_):_&&u.push("Kod çalışırken hata oluştu: "+_),x&&x.lang==="c"&&k.compileError){const g=String(k.error),O=/undeclared identifier|use of undeclared/.test(g)?"Tanımlanmamış bir isim kullanıyorsun: yazımı ve değişkenin hangi blokta tanımlandığını kontrol et.":/implicit declaration of function/.test(g)?"Derleyici bu fonksiyonu tanımıyor: ilgili #include eksik olabilir ya da fonksiyonu kullanmadan önce tanımlamadın.":/expected ';'/.test(g)?"Bir ifadenin sonunda noktalı virgül eksik.":/redefinition of 'main'|redefinition/.test(g)?"Aynı isim iki kez tanımlanmış. Bu görevde main yazmana gerek yok; testler kendi main'ini ekler.":/incompatible (pointer|integer)/.test(g)?"Tür uyuşmazlığı: işaretçi ile değeri karıştırıyor olabilirsin (& ve * kullanımını kontrol et).":/expression is not assignable/.test(g)?"Atanamayan bir şeye değer atıyorsun. Karşılaştırma için == kullanılır.":/expected expression|expected '\)'|expected '}'/.test(g)?"Söz dizimi hatası: parantez ve süslü parantezlerin eşleştiğini kontrol et.":null;O&&u.splice(0,u.length,O+" Derleyici: "+g)}const b=(k.results||[]).find(g=>g.crash);if(b)return u.push(b.crash.text+(b.crash.raw?" Sanitizer raporu: "+b.crash.raw.replace(/^SUMMARY: /,""):"")),u;const o=k.results||[];if(!o.length)return u;const m=o.filter(g=>!g.pass);if(!m.length)return u;const a=m[0];/no such (table|column)/.test(a.got)?u.push("Veritabanında böyle bir tablo ya da sütun yok: "+a.got.replace(/^SQL hatası: /,"")+". Şemaya bak ve yazımı kontrol et."):/syntax error/.test(a.got)?u.push("SQL söz dizimi hatası: "+a.got.replace(/^SQL hatası: /,"")+". Anahtar kelimelerin sırası SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT olmalı."):a.slow?u.push("Sonucun doğru ama yavaş: "+a.ms+" ms. İç içe döngü, döngü içinde includes/indexOf ya da gereksiz sıralama var mı? Set, Map veya iki işaretçiyle tek geçişe indirmeyi dene."):/bulunamadı/.test(a.got)?u.push("Fonksiyon adı tam olarak `"+x.fn+"` olmalı. Büyük/küçük harf ve Türkçe karakterlere dikkat."):/is not defined/.test(a.got)?u.push("Tanımlanmamış bir isim kullanıyorsun: "+a.got.replace(/^ReferenceError: /,"")+". Yazım hatası olabilir mi?"):/is not a function/.test(a.got)?u.push("Fonksiyon olmayan bir şeyi çağırıyorsun: "+a.got+". Metot adını doğru yazdın mı?"):/Cannot read prop/.test(a.got)?u.push("undefined/null bir değerin özelliğine erişiliyor. Bu değişken o anda ne içeriyor? console.log ile bak."):x&&x.lang==="py"&&a.got==="None"&&a.expected!=="None"?u.push("Fonksiyonun None döndürüyor. `return` yazmayı unuttun mu? print() ekrana yazar, return değeri geri verir; ikisi aynı şey değildir."):x&&x.lang==="py"&&a.error?u.push(a.got):a.got==="undefined"&&a.expected!=="undefined"?u.push("Fonksiyonun hiçbir şey döndürmüyor (undefined). `return` yazmayı unuttun mu? console.log ile return aynı şey değildir."):a.got==="NaN"?u.push("Sonuç NaN: bir sayıya undefined ya da metin karışıyor olabilir. Döngü sınırlarını ve boş girdiyi kontrol et."):a.got==="Promise {…}"&&u.push("Sonuç bir Promise. Değerine ulaşmak için await kullanmalısın.");let d=null;if(x&&x.lang==="sql")try{const g=JSON.parse(a.expected),O=JSON.parse(a.got);if(Array.isArray(g)&&Array.isArray(O)){const z=g[0]?g[0].length:0,h=O[0]?O[0].length:0;O.length!==g.length?d="Satır sayısı tutmuyor: "+g.length+" satır bekleniyor, sorgun "+O.length+" satır döndürdü. "+(O.length>g.length?"Süzme koşulun (WHERE/HAVING) eksik ya da fazla geniş olabilir.":"Koşulun fazla dar ya da JOIN türü yanlış olabilir."):h!==z?d="Sütun sayısı tutmuyor: "+z+" sütun bekleniyor, sorgun "+h+" sütun döndürdü. SELECT listesini kontrol et.":JSON.stringify(g.slice().sort())===JSON.stringify(O.slice().sort())?d="Satırlar doğru ama sıraları farklı. ORDER BY'ı kontrol et.":d="Satır ve sütun sayısı doğru ama değerler farklı. Sonuç tablosunu Konsol sekmesinde beklenenle karşılaştır."}}catch{}return d&&(u.not=d),u.push(o.length-m.length+"/"+o.length+" test geçti. "+(d?"İlk başarısız test ("+a.label+"): "+d:"İlk başarısız test: "+a.label+" → beklenen "+a.expected+", senin sonucun "+a.got+".")),u},async ask(k){const x=await fetch("/api/tutor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(k)});if(!x.ok)throw new Error("Mentor şu an yanıt veremiyor ("+x.status+")");return(await x.json()).reply}}}(window.KD),function(n){const v=b=>String(b).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");n.esc=v;const k=/(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|of|in|new|async|await|try|catch|finally|throw|typeof|instanceof)\b|\b(true|false|null|undefined|NaN)\b|\b(\d+(?:\.\d+)?)\b/g;n.hl=b=>v(b).replace(k,(o,m,a,d,g,O)=>m?'<i class="t-c">'+m+"</i>":a?'<i class="t-s">'+a+"</i>":d?'<i class="t-k">'+d+"</i>":g?'<i class="t-l">'+g+"</i>":'<i class="t-n">'+O+"</i>");const x=/(&lt;!--.*?--&gt;)|(&lt;\/?[a-zA-Z][\w-]*)|("[^"]*")|(\s[a-zA-Z_:@-]+)(?==)|(\/?&gt;)/g;n.hlHtml=b=>v(b).replace(x,(o,m,a,d,g,O)=>m?'<i class="t-c">'+m+"</i>":a?'<i class="t-k">'+a+"</i>":d?'<i class="t-s">'+d+"</i>":g?'<i class="t-l">'+g+"</i>":'<i class="t-k">'+O+"</i>"),n.hlCss=b=>v(b).replace(/(\/\*.*?\*\/)|([\w-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|fr|rem|em|%|s)?\b)/g,(o,m,a,d)=>m?'<i class="t-c">'+m+"</i>":a?'<i class="t-l">'+a+"</i>":'<i class="t-n">'+d+"</i>"),n.hlDoc=(b,o)=>{if(o==="css")return b.split(`
`).map(n.hlCss);if(o==="sql")return b.split(`
`).map(n.hlSql);if(o==="c")return b.split(`
`).map(n.hlC);if(o==="jsx")return b.split(`
`).map(a=>n.hl(a).replace(/(&lt;\/?)([A-Za-z][\w.]*)/g,'$1<i class="t-tag">$2</i>').replace(/\/?&gt;/g,'<i class="t-tag">$&</i>'));if(o!=="html")return b.split(`
`).map(n.hl);let m="html";return b.split(`
`).map(a=>m==="html"&&/<script\b/i.test(a)&&!/<\/script>/i.test(a)?(m="js",n.hlHtml(a)):m==="html"&&/<style\b/i.test(a)&&!/<\/style>/i.test(a)?(m="css",n.hlHtml(a)):m!=="html"&&/<\/(script|style)>/i.test(a)?(m="html",n.hlHtml(a)):m==="js"?n.hl(a):m==="css"?n.hlCss(a):n.hlHtml(a))};const u=/(--.*$)|('(?:[^']|'')*')|\b(SELECT|FROM|WHERE|AND|OR|NOT|NULL|IS|IN|AS|ON|JOIN|LEFT|INNER|OUTER|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|ASC|DESC|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|PRIMARY|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|BEGIN|COMMIT|ROLLBACK|TRANSACTION|BETWEEN|LIKE|CASE|WHEN|THEN|ELSE|END|EXPLAIN|QUERY|PLAN|INTEGER|TEXT|REAL|DROP|ALTER|ADD|COLUMN|IF|EXISTS)\b|\b(\d+(?:\.\d+)?)\b/gi;n.hlSql=b=>v(b).replace(u,(o,m,a,d,g)=>m?'<i class="t-c">'+m+"</i>":a?'<i class="t-s">'+a+"</i>":d?'<i class="t-k">'+d+"</i>":'<i class="t-n">'+g+"</i>");const _=/(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(^\s*#\s*\w+.*$)|\b(int|long|short|char|double|float|void|unsigned|signed|const|static|struct|typedef|enum|union|return|if|else|for|while|do|switch|case|default|break|continue|sizeof|size_t|bool|true|false|NULL)\b|\b(\d+(?:\.\d+)?[uUlLfF]*)\b/g;n.hlC=b=>v(b).replace(_,(o,m,a,d,g,O)=>m?'<i class="t-c">'+m+"</i>":a?'<i class="t-s">'+a+"</i>":d?'<i class="t-l">'+d+"</i>":g?'<i class="t-k">'+g+"</i>":'<i class="t-n">'+O+"</i>"),n.degerYaz=(b,o)=>{if(b===void 0)return"";if(o!=="py")return JSON.stringify(b);const m=a=>a===null?"None":a===!0?"True":a===!1?"False":Array.isArray(a)?"["+a.map(m).join(", ")+"]":typeof a=="object"?"{"+Object.entries(a).map(([d,g])=>JSON.stringify(d)+": "+m(g)).join(", ")+"}":JSON.stringify(a);return m(b)},n.md=b=>v(b).replace(/`` (.+?) ``/g,(o,m)=>"<code>"+m.replace(/`/g,"&#96;")+"</code>").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>")}(window.KD);
;
/* assets/js/python.js */
(function(c){const h="https://cdn.jsdelivr.net/pyodide/v"+"0.26.4"+"/full/",S=String.raw`
import sys, io, json, math, traceback

def _iz(e):
    satir = None
    if isinstance(e, SyntaxError) and getattr(e, "filename", None) == "main.py":
        satir = e.lineno
    for fr in traceback.extract_tb(e.__traceback__):
        if fr.filename == "main.py":
            satir = fr.lineno
    return {"tur": type(e).__name__, "mesaj": str(e), "satir": satir}

def _calis(stdin, f):
    eski_in, eski_out = sys.stdin, sys.stdout
    sys.stdin = io.StringIO(stdin)
    tampon = io.StringIO()
    sys.stdout = tampon
    deger, hata = None, None
    try:
        deger = f()
    except SystemExit:
        pass
    except BaseException as e:
        hata = _iz(e)
    finally:
        sys.stdin, sys.stdout = eski_in, eski_out
    return deger, tampon.getvalue()[:60000], hata

def _norm(v):
    if isinstance(v, (list, tuple)):
        return [_norm(x) for x in v]
    if isinstance(v, (set, frozenset)):
        xs = [_norm(x) for x in v]
        try:
            return sorted(xs)
        except TypeError:
            return xs
    if isinstance(v, dict):
        return {(k if isinstance(k, str) else str(k)): _norm(x) for k, x in v.items()}
    return v

def _sayi(x):
    return isinstance(x, (int, float)) and not isinstance(x, bool)

def _esit(a, b):
    if _sayi(a) and _sayi(b):
        return a == b or math.isclose(a, b, rel_tol=1e-9, abs_tol=1e-9)
    if isinstance(a, bool) or isinstance(b, bool):
        return type(a) is type(b) and a == b
    if isinstance(a, list) and isinstance(b, list):
        return len(a) == len(b) and all(_esit(x, y) for x, y in zip(a, b))
    if isinstance(a, dict) and isinstance(b, dict):
        return a.keys() == b.keys() and all(_esit(a[k], b[k]) for k in a)
    return type(a) is type(b) and a == b

def _goster(v):
    try:
        s = repr(v)
    except Exception:
        s = "<gösterilemedi>"
    return s if len(s) <= 400 else s[:400] + "…"

def kd_run(istek_json):
    istek = json.loads(istek_json)
    kod = istek.get("code", "")
    mod = istek.get("mode", "fn")
    testler = istek.get("tests")
    try:
        derl = compile(kod, "main.py", "exec")
    except SyntaxError as e:
        return json.dumps({"derleme": _iz(e)})
    sys.setrecursionlimit(1500)

    if not testler or mod == "stdout":
        girdiler = [t.get("stdin", "") for t in testler] if testler else [istek.get("stdin", "")]
        kosular = []
        for g in girdiler:
            ns = {"__name__": "__main__"}
            _, cikti, hata = _calis(g, lambda: exec(derl, ns))
            kosular.append({"stdout": cikti, "hata": hata})
        return json.dumps({"kosular": kosular})

    sonuclar, ilk_cikti = [], None
    for t in testler:
        etiket = t.get("label", t.get("expr", ""))
        ns = {"__name__": "kodera_test"}
        _, cikti, hata = _calis("", lambda: exec(derl, ns))
        if ilk_cikti is None:
            ilk_cikti = cikti
        if hata:
            sonuclar.append({"label": etiket, "pass": False, "hata": hata})
            continue
        if t.get("setup"):
            _, _, hata = _calis("", lambda: exec(compile(t["setup"], "test", "exec"), ns))
            if hata:
                sonuclar.append({"label": etiket, "pass": False, "hata": hata})
                continue
        ifade = compile(t["expr"], "test", "eval")
        deger, _, hata = _calis("", lambda: eval(ifade, ns))
        if "throws" in t:
            beklenen = t["throws"]
            ok = bool(hata) and (beklenen is True or hata["tur"] == beklenen)
            sonuclar.append({"label": etiket, "pass": ok,
                             "got": (hata["tur"] + ": " + hata["mesaj"]) if hata else "hata yok, sonuç " + _goster(deger),
                             "expected": (beklenen if isinstance(beklenen, str) else "bir hata") + " fırlatmalı"})
            continue
        if hata:
            sonuclar.append({"label": etiket, "pass": False, "hata": hata, "expected": _goster(t.get("expected"))})
            continue
        beklenen = t.get("expected")
        sonuclar.append({"label": etiket, "pass": _esit(_norm(deger), beklenen), "got": _goster(deger), "expected": _goster(beklenen)})
    return json.dumps({"sonuclar": sonuclar, "cikti": ilk_cikti or ""})
`,z=`
let pyP = null;
function hazir() {
  if (!pyP) {
    importScripts(${JSON.stringify(h)} + "pyodide.js");
    pyP = loadPyodide({ indexURL: ${JSON.stringify(h)} }).then((py) => { py.runPython(${JSON.stringify(S)}); return py; });
  }
  return pyP;
}
onmessage = async (e) => {
  let py;
  try { py = await hazir(); } catch (err) { postMessage({ tip: "bitti", yukleme: String(err && err.message || err) }); return; }
  postMessage({ tip: "basladi" });
  try {
    const f = py.globals.get("kd_run");
    const out = f(JSON.stringify(e.data));
    f.destroy();
    postMessage(Object.assign({ tip: "bitti" }, JSON.parse(out)));
  } catch (err) { postMessage({ tip: "bitti", ic: String(err && err.message || err) }); }
};`,N={NameError:e=>{const t=(e.match(/'([^']+)'/)||[])[1];return(t?"`"+t+"`":"Bu isim")+" tanımlı değil. Yazımı (büyük/küçük harf) kontrol et ya da kullanmadan önce tanımla."},UnboundLocalError:()=>"Fonksiyonun içinde bu değişkene değer atadığın için Python onu yerel sayıyor, ama atamadan önce okuyorsun.",TypeError:e=>/unsupported operand|can only concatenate|must be str/.test(e)?"Uyumsuz türleri birleştiriyorsun (ör. metin + sayı). Gerekirse str() ya da int() ile dönüştür.":/not callable/.test(e)?"Fonksiyon olmayan bir şeyi çağırıyorsun. Bir değişkene fonksiyonla aynı adı vermiş olabilir misin?":/argument/.test(e)?"Fonksiyonu yanlış sayıda ya da yanlış adlı argümanla çağırıyorsun.":/not subscriptable/.test(e)?"İndekslenemeyen bir değere [ ] ile erişiyorsun (ör. None ya da sayı).":/not iterable/.test(e)?"Üzerinde döngü kurulamayan bir değeri dolaşmaya çalışıyorsun.":"Bir işlem yanlış türde değerle yapılıyor.",ValueError:e=>/invalid literal for int/.test(e)?"int() sayıya çevrilemeyen bir metin aldı. Girdide boşluk ya da harf olabilir mi? strip() dene.":"Doğru türde ama geçersiz bir değer.",IndexError:()=>"Liste dışına çıktın. Geçerli indeksler 0 ile len(liste) − 1 arasındadır; boş liste olabilir mi?",KeyError:e=>"Sözlükte "+e+" anahtarı yok. `in` ile kontrol et ya da .get(anahtar, varsayılan) kullan.",ZeroDivisionError:()=>"Sıfıra bölme. Bölmeden önce paydanın 0 olup olmadığını kontrol et.",AttributeError:e=>/NoneType/.test(e)?"None değerinin bir özelliğine erişiyorsun. Bir fonksiyon return etmeyi unutmuş olabilir (ör. list.sort() None döndürür).":"Bu nesnede böyle bir özellik ya da metot yok. Adını ve türünü kontrol et.",IndentationError:()=>"Girinti hatası. Python'da bloklar girintiyle belirlenir: aynı bloktaki satırlar aynı miktarda (4 boşluk) içeride olmalı; iki noktadan (:) sonra girinti gelir.",TabError:()=>"Sekme ve boşluk karışmış. Girintide yalnızca boşluk kullan.",SyntaxError:e=>/expected ':'/.test(e)?"if, for, while, def ve class satırlarının sonunda iki nokta (:) olmalı.":/never closed|unterminated|EOF/.test(e)?"Açılan bir parantez ya da tırnak kapanmamış.":/invalid syntax. Maybe you meant '==' /.test(e)?"Karşılaştırma için == kullanılır; = atamadır.":"Söz dizimi hatası: parantezleri, tırnakları ve iki noktaları kontrol et.",RecursionError:()=>"Özyineleme durmuyor. Temel durumun var mı ve her çağrı ona yaklaşıyor mu?",EOFError:()=>"input() okuyacak girdi bulamadı. Programına girdi vermek için çıktı panelindeki Girdi kutusunu kullan.",ModuleNotFoundError:()=>"Bu modül tarayıcıdaki Python'da yok. Standart kütüphane modüllerini kullan.",AssertionError:()=>"Bir assert koşulu sağlanmadı.",StopIteration:()=>"Biten bir yineleyiciden next() ile değer istendi.",OverflowError:()=>"Sayı çok büyük (genellikle ondalıklı sayılarda).",MemoryError:()=>"Bellek yetmedi: çok büyük bir liste ya da sonsuz büyüyen bir yapı olabilir."};c.pyAcikla=e=>{if(!e)return"";const t=N[e.tur];return(t?t(e.mesaj||"")+" ":"")+"("+e.tur+(e.mesaj?": "+e.mesaj:"")+(e.satir?", "+e.satir+". satır":"")+")"};let f=!1,y=null,b=null,_=Promise.resolve();function P(){return b||(b=URL.createObjectURL(new Blob([z],{type:"text/javascript"}))),y=new Worker(b),y}const k=e=>String(e??"").replace(/\r/g,"").split(`
`).map(t=>t.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,"");function x(e,t){const o=t.replace(/#.*$/gm,""),a=e.codeMatch?new RegExp(e.codeMatch).test(o):!new RegExp(e.codeNot).test(o);return{label:e.label,pass:a,got:a?"uygun":e.codeMatch?"bulunamadı":"kullanılmış",expected:e.codeHint||(e.codeMatch?"kodda olmalı":"kullanılmamalı")}}function w(e,t){return new Promise(o=>{const a=y||P();let m=setTimeout(()=>r({yuklemeZamanAsimi:!0}),9e4);const s=f?0:setTimeout(()=>{f=!0,window.KD_APP?.toast?.("Python aracı iniyor. İlk çalıştırma internetine göre yarım dakika sürebilir; sonrakiler hemen olur.","",7e3)},3e3);function r(l){clearTimeout(m),clearTimeout(s),a.onmessage=null,(l.zamanAsimi||l.yuklemeZamanAsimi)&&(a.terminate(),y===a&&(y=null)),o(l)}a.onmessage=l=>{if(l.data.tip==="basladi"){f=!0,clearTimeout(s),clearTimeout(m),m=setTimeout(()=>r({zamanAsimi:!0}),t);return}r(l.data)},a.onerror=l=>{l.preventDefault&&l.preventDefault(),a.terminate(),y===a&&(y=null),r({ic:l.message||"Python çalıştırıcı hatası"})},a.postMessage(e)})}c.pyHazirla=()=>{y||c.runPy("pass",{mode:"stdout"})},c.runPy=function(e,t={}){const o=_.then(()=>A(e,t));return _=o.catch(()=>{}),o};async function A(e,t){const o=t.mode||"fn",a=t.tests||null,m=a?a.filter(n=>!n.codeMatch&&!n.codeNot):null,s=[],r=await w({code:e,mode:o,tests:m,stdin:t.stdin||""},t.timeout||5e3);if(r.yukleme||r.yuklemeZamanAsimi)return{logs:s,error:"Python yüklenemedi. İnternet bağlantını kontrol et ve tekrar dene."};if(r.zamanAsimi)return{logs:s,timeout:!0,error:"Zaman aşımı: kod "+(t.timeout||5e3)/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"};if(r.ic)return{logs:s,error:"Python çalıştırıcı hatası: "+r.ic};if(r.derleme)return{logs:s,error:c.pyAcikla(r.derleme),line:r.derleme.satir,compileError:!0};const l=n=>k(n).split(`
`).filter((d,i,u)=>d||i<u.length-1);if(!a||o==="stdout"){if(!a){const i=r.kosular[0];return i.stdout&&l(i.stdout).forEach(u=>s.push({level:"log",text:u})),i.hata?{logs:s,error:c.pyAcikla(i.hata),line:i.hata.satir}:{logs:s}}const n=[];let d=0;for(const i of a){if(i.codeMatch||i.codeNot){n.push(x(i,e));continue}const u=r.kosular[d++],g=k(u.stdout),E=k(i.stdout),R=!u.hata&&(i.contains?g.includes(k(i.contains)):g===E);n.push({label:i.label,pass:R,got:u.hata?c.pyAcikla(u.hata):JSON.stringify(g),expected:JSON.stringify(i.contains?"…"+k(i.contains)+"…":E),error:!!u.hata,line:u.hata&&u.hata.satir})}return{logs:s,results:n,line:(n.find(i=>i.line)||{}).line}}r.cikti&&l(r.cikti).forEach(n=>s.push({level:"log",text:n}));const p=[];let O=0;for(const n of a){if(n.codeMatch||n.codeNot){p.push(x(n,e));continue}const d=r.sonuclar[O++];d.hata?p.push({label:d.label,pass:!1,got:c.pyAcikla(d.hata),expected:d.expected||"",error:!0,line:d.hata.satir}):p.push({label:d.label,pass:d.pass,got:d.got,expected:d.expected})}return{logs:s,results:p,line:(p.find(n=>n.line)||{}).line}}const j=/(#.*$)|("""[^]*?"""|'''[^]*?'''|[rbfRBF]?"(?:[^"\\]|\\.)*"|[rbfRBF]?'(?:[^'\\]|\\.)*')|(@[\w.]+)|\b(def|class|return|if|elif|else|for|while|in|not|and|or|is|None|True|False|import|from|as|try|except|finally|raise|with|lambda|yield|pass|break|continue|global|nonlocal|assert|del|async|await|match|case)\b|\b(print|len|range|int|str|float|list|dict|set|tuple|sum|min|max|sorted|enumerate|zip|map|filter|input|abs|round|isinstance|open|any|all|reversed|type|bool|self)\b|\b(\d+(?:\.\d+)?)\b/g,M=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");c.hlPy=e=>M(e).replace(j,(t,o,a,m,s,r,l)=>o?'<i class="t-c">'+o+"</i>":a?'<i class="t-s">'+a+"</i>":m?'<i class="t-l">'+m+"</i>":s?'<i class="t-k">'+s+"</i>":r?'<i class="t-l">'+r+"</i>":'<i class="t-n">'+l+"</i>");const v=c.hlDoc;v&&(c.hlDoc=(e,t)=>t==="py"?e.split(`
`).map(c.hlPy):v(e,t))})(window.KD);
;
/* assets/js/portfolyo.js */
(function(){const z=(t,l=document)=>l.querySelector(t),c=(t,l=document)=>[...l.querySelectorAll(t)],i=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),v=matchMedia("(prefers-reduced-motion: reduce)").matches,d=z("#pf"),k=(location.pathname.match(/^\/p\/([a-z0-9_-]{3,24})/)||[])[1]||new URLSearchParams(location.search).get("u"),D=t=>String(t||"K").trim().split(/\s+/).map(l=>l[0]).slice(0,2).join("").toLocaleUpperCase("tr");function L(t,l){const r=2*Math.PI*44;return`<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="ring-bg"/><circle cx="50" cy="50" r="44" class="ring-fg" stroke-dasharray="${r}" stroke-dashoffset="${r}" data-hedef="${r*(1-t)}" style="--d:${l*120}ms"/></svg>`}const w=t=>{let l=0;return String(t).trim().split(/\s+/).map(n=>`<span class="kel">${[...n].map(r=>`<span class="ch" style="--i:${l++}">${i(r)}</span>`).join("")}</span>`).join(" ")};function A(){document.title="Portföy — QUAGEN",d.innerHTML=`<section class="empty reveal in"><h1>Portföyün burada yayınlanır</h1><p>Geçtiğin görevlerden seçtiklerin, belgelerin ve beceri haritan tek sayfada toplanır. Hesabınla giriş yap, Profil sayfasından portföyünü aç; sana paylaşabileceğin bir adres verilir.</p><a class="btn" href="${KD.statik?"nextgen.html#profil":"/nextgen.html#profil"}">Profilime git</a></section>`}function f(t){document.title="Portföy bulunamadı — QUAGEN",d.innerHTML=`<section class="empty reveal in"><p class="big-404">404</p><h1>${i(t)}</h1><p>Kullanıcı adını kontrol et. Portföy sahibi onu gizlemiş de olabilir.</p><a class="btn" href="${KD.statik?"index.html":"/index.html"}">QUAGEN'e git</a></section>`}async function E(){if(!k)return A();let t;try{const a=await fetch("/api/portfoy/"+encodeURIComponent(k));if(!a.ok)return f("Bu portföy bulunamadı ya da gizli.");t=(await a.json()).portfoy}catch{return f("Portföy yüklenemedi.")}const l=t.ad||"@"+t.kullaniciAdi;document.title=`${l} — QUAGEN portföyü`;const n=t.ozet&&t.ozet.diller||[],r=n.reduce((a,e)=>a+(e.gecilen||0),0),M=n.reduce((a,e)=>a+(e.xp||0),0),P=Math.max(0,...n.map(a=>a.enUzunSeri||0)),u=n.flatMap(a=>(a.parkurlar||[]).filter(e=>e.toplam&&e.gecilen===e.toplam).map(e=>({dil:a.ad,ad:e.ad,alt:"tüm görevler testlerle doğrulandı"}))).concat((t.ozet&&t.ozet.yollar||[]).filter(a=>a.toplam&&a.gecilen===a.toplam).map(a=>({dil:"Lab",ad:a.ad,alt:Number(a.toplam)+" uygulamalı lab"}))),m=t.baglantilar||{},o=t.ozet&&t.ozet.hakkinda||{},g=a=>i(String(a||"").slice(0,120)),h=[o.okul,o.bolum,o.sinif].filter(Boolean).map(g).join(" · "),$=String(o.ilgi||"").split(",").map(a=>a.trim()).filter(Boolean).slice(0,8),H=[["GitHub",m.github],["LinkedIn",m.linkedin],["Web",m.web]].filter(a=>a[1]);d.innerHTML=`
      <section class="hero">
        <div class="hero-av" aria-hidden="true"><span>${i(D(t.ad||t.kullaniciAdi))}</span></div>
        <div class="hero-txt">
          <p class="handle">@${i(t.kullaniciAdi)}${t.konum?` · ${i(t.konum)}`:""}</p>
          <h1 class="name" style="--harf:${Math.max(6,...l.split(/\s+/).map(a=>a.length))}" aria-label="${i(l)}">${w(l)}</h1>
          ${t.baslik?`<p class="headline">${i(t.baslik)}</p>`:""}
          ${t.bio?`<p class="bio">${i(t.bio)}</p>`:""}
          ${h||o.durum||$.length?`<dl class="kimlik">${h?`<div><dt>Okul</dt><dd>${h}</dd></div>`:""}${o.durum?`<div><dt>Durum</dt><dd>${g(o.durum)}</dd></div>`:""}${$.length?`<div><dt>İlgi alanları</dt><dd class="ilgi">${$.map(a=>`<span>${g(a)}</span>`).join("")}</dd></div>`:""}</dl>`:""}
          <div class="links">${H.map(([a,e])=>`<a href="${i(e)}" target="_blank" rel="noopener nofollow">${a}</a>`).join("")}${isNaN(new Date(t.uyelik))?"":`<span class="since">${new Date(t.uyelik).toLocaleDateString("tr-TR",{month:"long",year:"numeric"})} tarihinden beri QUAGEN'de</span>`}</div>
        </div>
      </section>

      <section class="stats reveal">
        <div><b data-count="${r}">0</b><span>testli görev geçti</span></div>
        <div><b data-count="${n.length}">0</b><span>dil</span></div>
        <div><b data-count="${u.length}">0</b><span>sertifika</span></div>
        <div><b data-count="${M}">0</b><span>XP</span></div>
        <div><b data-count="${P}">0</b><span>gün en uzun seri</span></div>
      </section>

      ${n.length?`<section class="sec reveal"><h2>Diller ve parkurlar</h2>
        <div class="langs">${n.map((a,e)=>`
          <article class="lang">
            <div class="lang-ring">${L(a.toplam?a.gecilen/a.toplam:0,e)}<div class="lr-in"><b>${a.toplam?Math.round(a.gecilen/a.toplam*100):0}%</b><span>${i(a.ad)}</span></div></div>
            <ul class="tracks">${(a.parkurlar||[]).map(s=>`<li class="${s.toplam&&s.gecilen===s.toplam?"done":""}"><span>${i(s.ad)}</span><span class="tm"><i style="--w:${s.toplam?s.gecilen/s.toplam*100:0}%"></i></span><small>${s.gecilen}/${s.toplam}</small></li>`).join("")}</ul>
          </article>`).join("")}</div></section>`:""}

      ${u.length?`<section class="sec reveal"><h2>Sertifikalar</h2><div class="certs">${u.map(a=>`<div class="cert"><span class="seal" aria-hidden="true"></span><b>${i(a.ad)}</b><small>${i(a.dil)} · ${i(a.alt)}</small></div>`).join("")}</div></section>`:""}

      ${n.some(a=>(a.beceriler||[]).some(e=>e.v!=null))?`<section class="sec reveal"><h2>Beceri haritası</h2><p class="muted">Her kare bir konu. Kare zeminden ne kadar ayrılıyorsa konu o kadar iyi oturmuş demektir.</p>
        ${n.map(a=>`<div class="skills"><span class="sk-t">${i(a.ad)}</span><div class="sk-cells">${(a.beceriler||[]).map((e,s)=>`<span class="sk lv-${e.v==null?0:e.v<40?1:e.v<70?2:e.v<95?3:4}" style="--i:${s}" title="${i(e.ad)}${e.v==null?"":" · %"+e.v}">${e.no}</span>`).join("")}</div></div>`).join("")}
        <div class="sk-legend"><span><i class="lv-1"></i>Başlangıç</span><span><i class="lv-2"></i>Gelişiyor</span><span><i class="lv-3"></i>Yakın</span><span><i class="lv-4"></i>Hâkim</span></div></section>`:""}

      ${(t.projeler||[]).length?`<section class="sec reveal"><h2>Öne çıkan çözümler</h2><div class="projects">${t.projeler.map((a,e)=>`
        <article class="proj" style="--i:${e}">
          <div class="proj-top"><span class="tag">${i(a.dil==="c"?"C":a.dil==="py"?"Python":a.kodDili==="jsx"?"React":a.kodDili==="sql"?"SQL":a.kodDili==="html"?"HTML":a.kodDili==="css"?"CSS":"JavaScript")}</span><span class="ok">Testleri geçti</span></div>
          <h3>${i(a.baslik)}</h3>
          <p class="muted small">${i(a.faz)}</p>
          ${a.not?`<p class="note">${i(a.not)}</p>`:""}
          <button class="code-toggle" aria-expanded="false">Kodu göster</button>
          <div class="code-wrap"><pre class="code">${KD.hlDoc(a.kod,a.kodDili==="jsx"?"jsx":a.kodDili).map((s,p)=>`<span class="ln" style="--n:${p}"><i class="n">${p+1}</i>${s||" "}</span>`).join("")}</pre></div>
        </article>`).join("")}</div></section>`:""}`,c(".code-toggle").forEach(a=>a.addEventListener("click",()=>{const e=a.nextElementSibling,s=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",!s),a.textContent=s?"Kodu göster":"Kodu gizle",e.style.maxHeight=s?"0px":e.scrollHeight+"px",e.classList.toggle("open",!s)}));const b=a=>{const e=Number(a.dataset.count)||0;if(v||!e){a.textContent=e.toLocaleString("tr-TR");return}const s=performance.now(),p=900,j=U=>{const S=Math.min(1,(U-s)/p);a.textContent=Math.round(e*(1-Math.pow(1-S,3))).toLocaleString("tr-TR"),S<1&&requestAnimationFrame(j)};requestAnimationFrame(j)},y=new IntersectionObserver(a=>a.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),c("[data-count]",e.target).forEach(b),c(".ring-fg",e.target).forEach(s=>s.style.strokeDashoffset=s.dataset.hedef),y.unobserve(e.target))}),{threshold:.15});c(".reveal").forEach(a=>v?(a.classList.add("in"),c("[data-count]",a).forEach(b),c(".ring-fg",a).forEach(e=>e.style.strokeDashoffset=e.dataset.hedef)):y.observe(a)),requestAnimationFrame(()=>d.classList.add("ready"))}E()})();
;
/* assets/js/pwa.js */
(function(){"use strict";window.QUAGEN_STATIK&&"serviceWorker"in navigator&&window.isSecureContext&&addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});let e=null;const n=()=>{if(e||!document.body)return;if(!document.getElementById("kd-pwa-stil")){const t=document.createElement("style");t.id="kd-pwa-stil",t.textContent=".kd-cevrimdisi{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:10px;width:max-content;max-width:min(calc(100vw - 32px),420px);box-sizing:border-box;padding:10px 16px;border-radius:980px;background:#1d1d1f;color:#f5f5f7;font:500 13px/1.35 -apple-system,BlinkMacSystemFont,'Inter',sans-serif;box-shadow:0 0 0 1px rgba(210,210,215,.35),0 18px 40px -18px rgba(0,0,0,.6)}.kd-cevrimdisi.kucuk{pointer-events:none;padding:7px 13px;bottom:max(8px,env(safe-area-inset-bottom))}.kd-cevrimdisi i{flex:none;width:8px;height:8px;border-radius:50%;background:#d2d2d7}@media (prefers-reduced-motion:no-preference){.kd-cevrimdisi{animation:kd-cd-gir .25s ease-out}}@keyframes kd-cd-gir{from{opacity:0;transform:translate(-50%,8px)}}",document.head.appendChild(t)}e=document.createElement("div"),e.className="kd-cevrimdisi",e.setAttribute("role","status"),e.innerHTML='<i aria-hidden="true"></i><span>Çevrimdışısın. İlerlemen bu cihazda saklanıyor; bağlanınca eşitlenir.</span>',document.body.appendChild(e);const d=e;setTimeout(()=>{d.lastChild.textContent="Çevrimdışı",d.classList.add("kucuk")},7e3)},a=()=>{e&&(e.remove(),e=null)};addEventListener("offline",n),addEventListener("online",a);const i=()=>{navigator.onLine===!1&&n()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i):i()})();
;