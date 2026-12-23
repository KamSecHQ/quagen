/* assets/js/engine.js */
window.KD=window.KD||{},function(r){r.statik=!!window.QUAGEN_STATIK,r.bulut=!!window.QUAGEN_BULUT_HAZIR,r.adres=o=>o+(window.QUAGEN_SURUM?"?v="+window.QUAGEN_SURUM:""),r.hesapYok=r.statik&&!r.bulut,r.portfoyUrl=o=>r.statik?new URL("portfolyo.html?u="+encodeURIComponent(o),location.href).href:location.origin+"/p/"+encodeURIComponent(o),r.LANGS=[{id:"js",ad:"JavaScript",kisa:"JS",aciklama:"Web'in dili. Tarayıcıdan sunucuya, React'ten algoritmalara beş parkur.",key:"kd-nextgen-v1"},{id:"c",ad:"C",kisa:"C",aciklama:"Bilgisayarın nasıl çalıştığını öğreten dil: bellek, işaretçiler, derleyici.",key:"kd-nextgen-c"},{id:"py",ad:"Python",kisa:"Py",aciklama:"Okunaklı ve çok yönlü: otomasyon, veri işleme ve yapay zekânın dili. Tarayıcında gerçek Python 3.12.",key:"kd-nextgen-py"}],r.paths=[...r.LANGS,{id:"linux",ad:"Linux",kisa:">_",key:"kd-nextgen-linux",aciklama:"Terminal, dosyalar, Bash ve sistem yönetimi. Tüm dillerden bağımsız tek eğitim yolu."}];const h=r.LANGS.map(o=>o.id);let y=null;const v=h.includes(window.KD_FORCE_LANG)?window.KD_FORCE_LANG:null;try{y=v||new URLSearchParams(location.search).get("dil")}catch{}const u=!v&&y==="linux"&&/nextgen\.html$/.test(location.pathname);if(!h.includes(y))try{y=localStorage.getItem("kd-lang")}catch{}if(h.includes(y)||(y="js"),u&&(y="linux"),!v&&!u)try{localStorage.setItem("kd-lang",y)}catch{}r.lang=y,r.langInfo=(o=y)=>r.paths.find(m=>m.id===o);const k=o=>!!o&&typeof o=="object"&&!Array.isArray(o),g=o=>{try{const m=JSON.parse(localStorage.getItem(o)||"null");return k(m)?m:null}catch{return null}};r.readLangState=o=>{const m=r.langInfo(o).key;let i=null;try{i=localStorage.getItem(m)}catch{}return g(m)||(i?g(m+"-yedek"):null)},r.readProfile=()=>g("kd-profile")||{},r.kayitlariSil=()=>{for(const o of r.paths)for(const m of["","-yedek","-bozuk"])localStorage.removeItem(o.key+m)},r.kayitOnar=(o,m)=>{const i=Object.assign({},m,k(o)?o:{});for(const d of Object.keys(m)){const p=m[d];p!==null&&(Array.isArray(p)?!Array.isArray(i[d]):k(p)?!k(i[d]):typeof p=="number"?!Number.isFinite(i[d]):typeof i[d]!=typeof p)&&(i[d]=p)}return i.phases=Object.fromEntries(Object.entries(i.phases).filter(([,d])=>k(d)).map(([d,p])=>{const E=Object.assign({predict:null,viewed:!1},p);for(const j of["passed","attempts","hintsUsed","explain"])k(E[j])||(E[j]={});return[d,E]})),i.cards=Object.fromEntries(Object.entries(i.cards).filter(([,d])=>k(d))),i.daily=Object.fromEntries(Object.entries(i.daily).filter(([,d])=>Number.isFinite(d))),Number.isFinite(i.streak.count)||(i.streak=Object.assign({},i.streak,{count:0})),i}}(window.KD),function(r){const h=r.langInfo().key,y=["name","theme","font"],v=()=>({xp:0,streak:{count:0,last:null,best:0},phases:{},cards:{},code:{},mix:0,daily:{},stats:{reviews:0,hintless:0},badges:{},skills:{},calib:[],placed:{},placement:null,prefs:{name:"",goal:50,theme:"system",font:14,level:"",onboarded:!1}}),u=h+"-yedek",k=h+"-bozuk",g=e=>{try{return localStorage.getItem(e)}catch{return null}};let o,m="";{const e=g(h),n=r.readLangState(r.lang);let a=!e;try{const l=JSON.parse(e);a=a||!!l&&typeof l=="object"&&!Array.isArray(l)}catch{}if(o=r.kayitOnar(n,v()),a){if(o.updatedAt&&e!==g(u))try{localStorage.setItem(u,e)}catch{}}else{m=n?"yedekten":"sifirdan";try{localStorage.setItem(k,e)}catch{}}}const i=(e=new Date)=>e.toLocaleDateString("sv");function d(e){try{(!e?.sessiz||!o.updatedAt)&&(o.updatedAt=Date.now());const n=JSON.stringify(o);try{localStorage.setItem(h,n)}catch{localStorage.removeItem(k),localStorage.removeItem(u),localStorage.setItem(h,n)}r.kayitHatasi=!1;const a=r.readProfile();for(const l of y)a[l]=o.prefs[l];r.lang!=="linux"&&(a.lastLang=r.lang),localStorage.setItem("kd-profile",JSON.stringify(a))}catch{r.kayitHatasi||(r.kayitHatasi=!0,r.onKayitHatasi&&r.onKayitHatasi())}!(e&&e.sessiz)&&r.onSave&&r.onSave()}function p(e){return o.phases[e]||(o.phases[e]={predict:null,viewed:!1,passed:{},attempts:{},hintsUsed:{},explain:{}})}function E(e){const n=i(),a=new Date;return a.setDate(a.getDate()-2),!!o.prefs.protect&&e.last===i(a)&&e.count>=3&&(!e.used||Date.parse(n)-Date.parse(e.used)>=7*864e5)}const j=(e=o.streak)=>e&&(e.last===i()||e.last===i(new Date(Date.now()-864e5))||E(e))&&e.count||0;function t(){const e=i(),n=o.streak;if(n.last===e)return;const a=i(new Date(Date.now()-864e5)),l=E(n);l&&(n.used=e),n.count=n.last===a||l?n.count+1:1,n.last=e,n.best=Math.max(n.best||0,n.count)}function x(e){o.xp+=e,t();const n=i();o.daily[n]=(o.daily[n]||0)+e,d(),r.emit&&r.emit("xp",e)}const s=v();for(const e of["daily","stats","badges","prefs","skills","placed"])o[e]=Object.assign({},s[e],o[e]||{});Array.isArray(o.calib)||(o.calib=[]);const c=r.readProfile();for(const e of y)c[e]!==void 0&&c[e]!==""&&(o.prefs[e]=c[e]);o.streak=Object.assign({best:0},o.streak),o.streak.best=Math.max(o.streak.best||0,o.streak.count||0),r.store={get state(){return o},onarim:m,save:d,phase:p,addXP:x,day:i,seri:j,replace(e,n){o=r.kayitOnar(e,v());const a=r.readProfile();for(const l of y)a[l]!==void 0&&a[l]!==""&&(o.prefs[l]=a[l]);d(n)},reset(){try{localStorage.removeItem(u),localStorage.removeItem(k)}catch{}const e=o.prefs;o=v(),o.resetAt=Date.now(),o.prefs=e,d()}}}(window.KD),function(r){const h="kd-hesap-sahibi",y="kd-son-kullanici",v=function(e){try{if(!arguments.length){const n=JSON.parse(localStorage.getItem(y)||"null");return n&&n.id?n:null}e?localStorage.setItem(y,JSON.stringify(e)):localStorage.removeItem(y)}catch{}return null},u=e=>e.json().catch(()=>({})),k=(e,n="GET",a)=>fetch(e,{method:n,credentials:"same-origin",headers:a?{"Content-Type":"application/json"}:{},body:a?JSON.stringify(a):void 0});r.mergeLinux=function(n,a){if(!n?.linuxLab?.version)return a;if(!a?.linuxLab?.version)return n;const[l,f]=n.updatedAt>a.updatedAt?[a,n]:[n,a],b=l.linuxLab,w=f.linuxLab,S={...b,...w,repairs:{...b.repairs,...w.repairs},done:{...b.done,...w.done},earned:{...b.earned,...w.earned},mistakes:{...b.mistakes,...w.mistakes},review:{},reviewAt:{},resume:{},resetAt:{}};for(const A of new Set([...Object.keys(b.resume||{}),...Object.keys(w.resume||{})])){const L=b.resetAt?.[A]||0,z=w.resetAt?.[A]||0;(L||z)&&(S.resetAt[A]=Math.max(L,z)),S.resume[A]=S.done[A]?0:Math.max(L>=z&&b.resume?.[A]||0,z>=L&&w.resume?.[A]||0)}for(const A of new Set([...Object.keys(b.review||{}),...Object.keys(w.review||{}),...Object.keys(b.reviewAt||{}),...Object.keys(w.reviewAt||{})])){const L=b.reviewAt?.[A]||0,z=w.reviewAt?.[A]||0;(L||z)&&(S.reviewAt[A]=Math.max(L,z)),(L||z?(L>z?b:w).review?.[A]:b.review?.[A]||w.review?.[A])&&(S.review[A]=!0)}for(const A of["exam","previousExam"])(b[A]?.score??-1)>(w[A]?.score??-1)&&(S[A]=b[A]);(b.bestPrediction!=null||w.bestPrediction!=null)&&(S.bestPrediction=Math.max(b.bestPrediction||0,w.bestPrediction||0));const _={...l.daily,...f.daily};for(const A of Object.keys(_))_[A]=Math.max(l.daily?.[A]||0,f.daily?.[A]||0);const O=r.mergeLabs(l.lab,f.lab);return{...f,daily:_,lab:O,linuxLab:S,xp:5*Object.keys(S.earned).length}};const g=new Map;async function o(e,n){const a=t.kullanici.id+"/"+e,l=await k("/api/ilerleme/"+e,"PUT",{durum:n,base:g.get(a)});if(l.ok){const f=await u(l);f.guncelleme&&g.set(a,f.guncelleme)}return l}const m=e=>JSON.stringify(e,(n,a)=>a&&typeof a=="object"&&!Array.isArray(a)?Object.fromEntries(Object.entries(a).sort(([l],[f])=>l.localeCompare(f))):a),i=(e,n)=>Object.keys({...e,...n}),d=(e,n,a)=>Object.fromEntries(i(e,n).map(l=>[l,a(e?.[l],n?.[l],l)])),p=(e,n)=>Math.max(e||0,n||0);function E(e=[],n=[],a=500){return[...new Map([...e,...n].map(f=>[f.id||m(f),f])).values()].sort((f,b)=>String(f.date||"").localeCompare(String(b.date||""))||(f.at||0)-(b.at||0)||m(f).localeCompare(m(b))).slice(-a)}r.mergeLabs=(e,n)=>d(e,n,(a={},l={})=>{const f=(a.resetAt||0)>(l.resetAt||0)?a:l,b=(a.resetAt||0)===(l.resetAt||0);return{...f,adim:b?p(a.adim,l.adim):f.adim||0,bitti:!!(b?a.bitti||l.bitti:f.bitti),kazanildi:!!(a.kazanildi||l.kazanildi),...a.tarih||l.tarih?{tarih:[a.tarih,l.tarih].filter(Boolean).sort()[0]}:{}}}),r.mergeProgress=function(e,n){if(!e||!n)return e||n;if((e.updatedAt||0)>(n.updatedAt||0)&&([e,n]=[n,e]),(n.resetAt||0)!==(e.resetAt||0))return(n.resetAt||0)>(e.resetAt||0)?n:e;const a={...e,...n,xp:p(e.xp,n.xp),daily:d(e.daily,n.daily,p)};for(const l of["cards","badges","skills","code","placed"])(e[l]||n[l])&&(a[l]={...e[l],...n[l]});if(a.phases=d(e.phases,n.phases,(l={},f={})=>({...l,...f,viewed:!!(l.viewed||f.viewed),passed:{...l.passed,...f.passed},attempts:d(l.attempts,f.attempts,p),hintsUsed:{...l.hintsUsed,...f.hintsUsed},explain:{...l.explain,...f.explain}})),(e.lab||n.lab)&&(a.lab=r.mergeLabs(e.lab,n.lab)),e.study||n.study){const l=e.study||{},f=n.study||{},b=d(l.points,f.points,p),w=S=>Object.values(S||{}).reduce((_,O)=>_+O,0);a.xp=p((e.xp||0)-w(l.points),(n.xp||0)-w(f.points))+w(b),a.study={...l,...f,earned:{...l.earned,...f.earned},points:b,events:E(l.events,f.events),history:E(l.history,f.history,100)}}if(e.cFinal||n.cFinal){const l=e.cFinal||{},f=n.cFinal||{},b=a.cFinal={...l,...f,markAt:d(l.markAt,f.markAt,p),marks:d(l.marks,f.marks,(w,S,_)=>(l.markAt?.[_]||0)>(f.markAt?.[_]||0)?w:S??w),exams:d(l.exams,f.exams,(w,S)=>!w||!S?w||S:(w.started||0)!==(S.started||0)?(w.started||0)>(S.started||0)?w:S:w.finished?w:S.finished?S:{...w,...S,answers:{...w.answers,...S.answers}}),rounds:E(l.rounds,f.rounds,20),archive:E(l.archive,f.archive,30)};b.round&&b.rounds.some(w=>w.at===b.round.at)&&delete b.round,(l.lab||f.lab)&&(b.lab={...l.lab,...f.lab,...Object.fromEntries(["review","stars","notes","errors"].map(w=>[w,{...l.lab?.[w],...f.lab?.[w]}]))})}return a};const j=new Set,t={kullanici:null,portfoy:null,durum:"yerel",dinle(e){return j.add(e),()=>j.delete(e)},yay(){j.forEach(e=>{try{e(t)}catch{}})},cevrimdisi:!1,son:()=>{try{return r.bulut&&!localStorage.getItem("quagen-oturum")?null:v()||null}catch{return null}},async ben(){if(r.hesapYok)return t.kullanici=null,t.yay(),null;let e=!1;try{let n=0;const a=await Promise.race([k("/api/auth/ben"),new Promise((l,f)=>{n=setTimeout(()=>f(new Error("zaman aşımı")),6e3)})]).finally(()=>clearTimeout(n));if(a.ok){const l=await u(a);t.kullanici=l.kullanici,t.portfoy=l.portfoy||null}else t.kullanici=null,e=a.status===0||a.status>=500}catch{t.kullanici=null,e=!0}return t.kullanici?v(t.kullanici):e?t.kullanici=v():v(null),t.cevrimdisi=e&&!!t.kullanici,t.cevrimdisi&&(t.durum="cevrimdisi"),t.yay(),t.kullanici},async kayit(e){if(r.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const n=await k("/api/auth/kayit","POST",e),a=await u(n);if(!n.ok)throw Object.assign(new Error(a.error||"Kayıt başarısız."),{alanlar:a.alanlar||{},status:n.status});return t.kullanici=a.kullanici,t.yay(),a.kullanici},async giris(e){if(r.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const n=await k("/api/auth/giris","POST",e),a=await u(n);if(!n.ok)throw Object.assign(new Error(a.error||"Giriş başarısız."),{status:n.status});return t.kullanici=a.kullanici,t.yay(),a.kullanici},async cikis(){if(v(null),clearTimeout(t.zamanlayici),await t.esitle(),t.durum!=="esitlendi")return window.alert("İlerlemen henüz gönderilemedi. Kayıtların bu cihazda kaldı. Bağlantını kontrol edip çıkışı yeniden dene."),!1;try{if(!(await k("/api/auth/cikis","POST",{})).ok)throw new Error}catch{return window.alert("Çıkış yapılamadı. Tekrar dene."),!1}try{r.kayitlariSil(),localStorage.removeItem(h)}catch{}return t.kullanici=null,t.yay(),!0},async esitle(e=!0){if(!t.kullanici||t.cevrimdisi)return t.durum="cevrimdisi",!1;t.durum="esitleniyor",t.yay();let n=null;try{n=localStorage.getItem(h)}catch{}if(n&&n!==t.kullanici.id){r.store.replace({},{sessiz:!0});try{r.kayitlariSil()}catch{}}try{localStorage.setItem(h,t.kullanici.id)}catch{}try{const a=await k("/api/ilerleme");if(!a.ok)throw new Error;const l=(await u(a)).ilerleme||{};let f=!1;for(const b of r.paths){g.set(t.kullanici.id+"/"+b.id,l[b.id]?.guncelleme||0);const w=r.readLangState(b.id),S=l[b.id]&&l[b.id].durum;if(!w&&!S)continue;const _=b.id==="linux"?r.mergeLinux(w,S):r.mergeProgress(w,S);if(_&&(m(_)!==m(w)&&(b.id===r.lang?(r.store.replace(_,{sessiz:!0}),f=!0):localStorage.setItem(b.key,JSON.stringify(_))),m(_)!==m(S))){const O=await o(b.id,_);if(e&&O.status===409)return t.esitle(!1);if(!O.ok)throw new Error("Kayıt bekliyor")}}return t.durum="esitlendi",t.yay(),f}catch{return t.durum="hata",t.yay(),!1}},zamanlayici:null,planla(){t.kullanici&&(clearTimeout(t.zamanlayici),t.durum="esitleniyor",t.yay(),t.zamanlayici=setTimeout(()=>t.yukleSimdi().catch(()=>{t.durum="hata",t.yay()}),r.lang==="linux"?350:1500))},async yukleSimdi(){if(!t.kullanici||!r.store)return;clearTimeout(t.zamanlayici),t.zamanlayici=null;let e;if(!g.has(t.kullanici.id+"/"+r.lang))return r.store.save({sessiz:!0}),t.esitle();try{if(e=await o(r.lang,r.store.state),e.status===409)return t.esitle()}catch{e={ok:!1,status:0}}!e.ok&&(e.status===0||e.status>=500)&&typeof navigator<"u"&&navigator.onLine===!1?(t.cevrimdisi=!0,t.durum="cevrimdisi"):(t.cevrimdisi=!1,t.durum=e.ok?"esitlendi":"hata",e.status===409&&window.KD_APP?.toast("Başka cihazda değişiklik var. Hesap merkezinden eşitle.")),t.yay()},async portfoyKaydet(e){const n=await k("/api/portfoy","PUT",e),a=await u(n);if(!n.ok)throw new Error(a.error||"Portföy kaydedilemedi.");return t.portfoy=a.portfoy,t.yay(),a.portfoy},verim(){const e={};for(const n of r.paths){const a=r.store&&n.id===r.lang?r.store.state:r.readLangState(n.id);a&&(e[n.id]=a)}return{tur:"quagen-verim",surum:1,tarih:new Date().toISOString(),hesap:t.kullanici||null,portfoy:t.portfoy||null,profil:r.readProfile(),ilerleme:e}},verimiYukle(e){const n=f=>!!f&&typeof f=="object"&&!Array.isArray(f);if(!n(e))throw new Error("Dosya okunamadı.");const a=e.tur==="quagen-verim"?e.ilerleme:"phases"in e?{[r.lang]:e}:null,l=n(a)?r.paths.filter(f=>n(a[f.id])&&n(a[f.id].phases)):[];if(!l.length)throw new Error("Bu dosyada QUAGEN ilerlemesi yok.");for(const f of l){const b=Object.assign({},a[f.id],{updatedAt:Date.now()});f.id===r.lang?r.store.replace(b):localStorage.setItem(f.key,JSON.stringify(b))}return l.map(f=>f.id)},async hesapSil(e){const n=await k("/api/hesap","DELETE",{parola:e}),a=await u(n);if(!n.ok)throw new Error(a.error||"Hesap silinemedi.");clearTimeout(t.zamanlayici),t.zamanlayici=null,t.portfoy=null;try{r.kayitlariSil(),localStorage.removeItem(h);for(const l of Object.keys(localStorage))/^(kd-|quagen-)/.test(l)&&localStorage.removeItem(l)}catch{}v(null),t.kullanici=null,t.yay()}};r.hesap=t,r.onSave=()=>t.planla();const x=()=>{if(t.kullanici&&t.durum==="esitleniyor"&&r.store)try{clearTimeout(t.zamanlayici);const e=JSON.stringify({durum:r.store.state,base:g.get(t.kullanici.id+"/"+r.lang)??0});fetch("/api/ilerleme/"+r.lang,{method:"PUT",keepalive:(typeof TextEncoder=="function"?new TextEncoder().encode(e).length:e.length)<=6e4,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:e}).then(async n=>{if(!n.ok)return;const a=await u(n);a.guncelleme&&t.kullanici&&g.set(t.kullanici.id+"/"+r.lang,a.guncelleme)}).catch(()=>{})}catch{}};let s=0;addEventListener("online",c);function c(){!t.kullanici||r.hesapYok||t.ben().then(e=>{if(e&&!t.cevrimdisi)return r.store.save({sessiz:!0}),t.esitle()}).catch(()=>{})}t.dinle(()=>{clearTimeout(s),t.cevrimdisi&&typeof navigator<"u"&&navigator.onLine&&(s=setTimeout(c,2e4),s&&s.unref&&s.unref())}),addEventListener("pagehide",x),addEventListener("visibilitychange",()=>{typeof document<"u"&&document.visibilityState==="hidden"&&x()})}(window.KD),function(r){const h=r.store,y=[.4872,1.4003,3.7145,13.8206,5.1618,1.2298,.8975,.031,1.6474,.1367,1.0461,2.1072,.0793,.3246,1.587,.2272,2.8755],v=-.5,u=19/81,k=.9,g=864e5,o=6e4,m={0:1,3:2,4:3,5:4},i=s=>Math.min(10,Math.max(1,s)),d=(s,c)=>Math.pow(1+u*s/c,v),p=s=>i(y[4]-(s-3)*y[5]),E=s=>Math.min(36500,Math.max(1,Math.round(s/u*(Math.pow(k,1/v)-1))));function j(s){if(!s||s.s!==void 0)return s;const c={s:null,d:null,last:null,due:s.due||Date.now(),reps:s.reps||0,lapses:0};return s.reps>0&&s.interval>0&&(c.s=s.interval,c.d=i(11-(s.ease-1.3)*5),c.last=c.due-s.interval*g),c}function t(s,c,e=Date.now()){const n=m[c]||3,a=Object.assign({},s);if(!a.s)a.s=y[n-1],a.d=p(n);else{const l=Math.max(0,(e-(a.last||e))/g),f=d(l,a.s);a.d=i(y[7]*p(3)+(1-y[7])*(a.d-y[6]*(n-3))),n===1?(a.s=Math.max(.1,y[11]*Math.pow(a.d,-y[12])*(Math.pow(a.s+1,y[13])-1)*Math.exp(y[14]*(1-f))),a.lapses=(a.lapses||0)+1):a.s=a.s*(Math.exp(y[8])*(11-a.d)*Math.pow(a.s,-y[9])*(Math.exp(y[10]*(1-f))-1)*(n===2?y[15]:1)*(n===4?y[16]:1)+1)}return a.reps=(a.reps||0)+1,a.last=e,a.due=n===1?e+10*o:e+E(a.s)*g,a}const x=s=>{const c=s/o;if(c<60)return Math.round(c)+" dk";const e=s/g;return e<30?Math.round(e)+" gün":e<365?Math.round(e/30)+" ay":(e/365).toFixed(1)+" yıl"};for(const s in h.state.cards)h.state.cards[s]=j(h.state.cards[s]);r.srs={enroll(s){let c=!1;s.forEach(e=>{h.state.cards[e]||(h.state.cards[e]={s:null,d:null,last:null,due:Date.now(),reps:0,lapses:0},c=!0)}),c&&h.save()},review(s,c){const e=t(j(h.state.cards[s])||{s:null,reps:0},c);return h.state.cards[s]=e,h.save(),e},preview(s){const c=j(h.state.cards[s])||{s:null},e=Date.now();return Object.fromEntries([0,3,4,5].map(n=>[n,x(t(c,n,e).due-e)]))},retrievability(s){const c=h.state.cards[s];return!c||!c.s||!c.last?null:d((Date.now()-c.last)/g,c.s)},due(s){const c=Date.now();return s.filter(e=>h.state.cards[e.id]&&h.state.cards[e.id].due<=c)},upcoming(s=7){const c=Array(s).fill(0),e=new Date;e.setHours(0,0,0,0);for(const n in h.state.cards){const a=Math.floor((h.state.cards[n].due-e)/g);a>=0&&a<s?c[a]++:a<0&&c[0]++}return c}}}(window.KD),function(r){const h=r.store,y={L0:.15,T:.12,S:.1,G:.2},v=u=>Math.min(.999,Math.max(.001,u));r.bkt={MASTERY:.95,get(u){const k=h.state.skills[u];return k??null},observe(u,k,g=1){let o=h.state.skills[u]==null?y.L0:v(h.state.skills[u]);const m=y.S,i=Math.min(.45,y.G+(1-g)*.25),d=k?o*(1-m)/(o*(1-m)+(1-o)*i):o*m/(o*m+(1-o)*(1-i));return o=d+(1-d)*y.T,h.state.skills[u]=v(Math.round(o*1e3)/1e3),h.save(),o},prior(u,k){h.state.skills[u]=Math.max(h.state.skills[u]||0,k),h.save()}},r.calib={record(u,k){h.state.calib.push({c:u,ok:!!k,t:Date.now()}),h.state.calib.length>400&&h.state.calib.shift(),h.save()},summary(){const u=h.state.calib;if(!u.length)return null;const k=u.reduce((i,d)=>i+Math.pow(d.c-(d.ok?1:0),2),0)/u.length,g=[.3,.6,.9].map(i=>{const d=u.filter(p=>p.c===i);return{c:i,n:d.length,rate:d.length?d.filter(p=>p.ok).length/d.length:null}}),o=u.reduce((i,d)=>i+d.c,0)/u.length,m=u.filter(i=>i.ok).length/u.length;return{n:u.length,brier:k,buckets:g,bias:o-m}}}}(window.KD),function(r){r.TABLO_SRC="console.table=function(v){if(v===null||typeof v!=='object')return console.log(v);var ks=Object.keys(v),bas=[],tek=false,nes=function(x){return x!==null&&typeof x==='object'},yaz=function(x){return x===undefined?'':typeof x==='string'?x:fmt(x)};ks.forEach(function(k){if(nes(v[k]))Object.keys(v[k]).forEach(function(s){if(bas.indexOf(s)<0)bas.push(s)});else tek=true});var l=[['(index)'].concat(bas,tek?['Values']:[])].concat(ks.map(function(k){return[k].concat(bas.map(function(s){return nes(v[k])?yaz(v[k][s]):''}),tek?[nes(v[k])?'':yaz(v[k])]:[])})),en=l[0].map(function(_,i){return Math.max.apply(null,l.map(function(r){return Array.from(r[i]).length}))}),cizgi=function(a,b,c){return a+en.map(function(n){return'─'.repeat(n+2)}).join(b)+c},s=l.map(function(r){return'│'+r.map(function(x,i){return' '+x+' '.repeat(en[i]-Array.from(x).length)+' '}).join('│')+'│'});s.splice(1,0,cizgi('├','┼','┤'));console.log([cizgi('┌','┬','┐')].concat(s,[cizgi('└','┴','┘')]).join(String.fromCharCode(10)))};";const h=`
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
${r.TABLO_SRC}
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
};`;let y=null;r.run=function(v,u={}){return new Promise(k=>{y||(y=URL.createObjectURL(new Blob([h],{type:"text/javascript"})));const g=new Worker(y),o=[],m=u.timeout||3e3,i=setTimeout(()=>{g.terminate(),k({logs:o,timeout:!0,error:"Zaman aşımı: kod "+m/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"})},m);g.onmessage=d=>{const p=d.data;if(p.type==="log"){o.push(p),u.onLog&&u.onLog(p);return}clearTimeout(i),g.terminate(),k(Object.assign({logs:o},p))},g.onerror=d=>{d.preventDefault(),clearTimeout(i),g.terminate(),k({logs:o,error:d.message})},g.postMessage({code:v,fn:u.fn,tests:u.tests,wait:u.wait,mode:u.mode,setup:u.setup,db:u.db})})}}(window.KD),function(r){const h="body{margin:16px;font:15px/1.5 system-ui,-apple-system,sans-serif;color:#121110;background:#fff}",y=`{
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
  }`,v="https://unpkg.com/react@18.3.1/umd/react.development.js",u="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js",k="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js";let g=null;r.loadBabel=()=>g||(g=new Promise((s,c)=>{if(window.Babel)return s(window.Babel);const e=document.createElement("script");e.src=k,e.onload=()=>s(window.Babel),e.onerror=()=>{g=null,c(new Error("JSX derleyicisi yüklenemedi. İnternet bağlantını kontrol et."))},document.head.appendChild(e)})),r.compileJsx=async s=>{const c=await r.loadBabel(),e=s.replace(/^[ \t]*import\b[^\n]*$/gm,"").replace(/^([ \t]*)export\s+default\s+(?=(function|class)\b)/gm,"$1").replace(/^([ \t]*)export\s+default\s+[A-Za-z_$][\w$]*\s*;?[ \t]*$/gm,"").replace(/^([ \t]*)export\s+(?=(function|const|let|class)\b)/gm,"$1");try{return{code:c.transform(e,{presets:[["react",{runtime:"classic"}]],retainLines:!0,sourceType:"script",filename:"App.jsx"}).code}}catch(n){return{error:"SyntaxError: "+String(n.message||n).split(`
`)[0].replace(/^.*?App\.jsx:\s*/,"").replace(/\s*\(\d+:\d+\)\s*$/,""),line:n.loc?n.loc.line:null}}};const o=`<script>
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
</script>`,i="Zaman aşımı: döngü bitmiyor. Sonsuz döngü olabilir mi?",d='if(++window.__kdL>3e6)throw new Error("'+i+'");',p='(++window.__kdL>3e6&&(function(){throw new Error("'+i+'");})())',E=s=>String(s).replace(/\b(?:(?:for|while)\s*\(((?:[^()]|\([^()]*\))*)\)|do)\s*\{/g,c=>c+d).replace(/\bwhile\s*\(((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(c,e)=>`while((${p},(${e.trim()||"false"})))`).replace(/\bfor\s*\(([^;()]*);([^;()]*);((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(c,e,n,a)=>`for(${e};(${p},${n.trim()?"("+n+")":"true"});${a})`);r.guardLoop=E;const j=s=>String(s).replace(/<\/script/gi,"<\\/script");function t(s){return`<script>(function(){
var ID=${JSON.stringify(s)};
function send(m){m.kdRun=ID;parent.postMessage(m,"*");}
function fmt(v){try{if(typeof v==="string")return JSON.stringify(v);if(v===undefined)return"undefined";if(typeof v==="number"&&isNaN(v))return"NaN";if(typeof v==="function")return"[Function "+(v.name||"anonim")+"]";if(v instanceof Element)return"<"+v.tagName.toLowerCase()+">";if(v instanceof Promise)return"Promise {…}";if(v instanceof Error)return v.name+": "+v.message;return JSON.stringify(v);}catch(e){return String(v);}}
window.__kdLogs=[];
["log","info","warn","error"].forEach(function(k){console[k]=function(){var a=[].slice.call(arguments);if(typeof a[0]==="string"&&a[0].indexOf("%")>-1){var f=a.shift();f=f.replace(/%[sdoOc]/g,function(t){if(!a.length)return t;var v=a.shift();return t==="%c"?"":String(v);});a.unshift(f);}var text=a.map(function(x){return typeof x==="string"?x:fmt(x);}).join(" ");window.__kdLogs.push({level:k,text:text});send({type:"log",level:k,text:text});};});${r.TABLO_SRC}
addEventListener("error",function(e){send({type:"error",error:(e.error&&e.error.name?e.error.name+": ":"")+String(e.message).replace(/^Uncaught (\\w+: )?/,""),line:e.lineno});});
addEventListener("unhandledrejection",function(e){send({type:"log",level:"error",text:"Yakalanmamış Promise hatası: "+(e.reason&&e.reason.message||e.reason)});});
addEventListener("submit",function(e){if(!e.defaultPrevented){e.preventDefault();window.__kdNoPrevent=true;console.warn("Form gönderildi ve sayfa yenilenecekti! e.preventDefault() unuttun mu?");}});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&!e.defaultPrevented){e.preventDefault();}});
/* Zamanlayıcı kısıtlamasından (arka plan sekmesi) etkilenmeyen bekleme: MessageChannel ile olay döngüsüne yol ver */
var __mc=new MessageChannel(),__q=[];__mc.port1.onmessage=function(){var f=__q.shift();if(f)f();};
function __yield(){return new Promise(function(r){__q.push(r);__mc.port2.postMessage(0);});}
window.__kdWait=function(ms){var end=performance.now()+ms;function loop(){return performance.now()>=end?Promise.resolve():__yield().then(loop);}return loop();};
var DB=${y};
function FakeResponse(body,status,url){this.status=status;this.ok=status>=200&&status<300;this.statusText=status===200?"OK":"Not Found";this.url=url;this.headers={get:function(h){return /content-type/i.test(h)?"application/json":null;}};this._b=body;this.bodyUsed=false;}
FakeResponse.prototype.text=function(){this.bodyUsed=true;return Promise.resolve(this._b);};
FakeResponse.prototype.json=function(){this.bodyUsed=true;var b=this._b;return new Promise(function(ok,no){try{ok(JSON.parse(b));}catch(e){no(e);}});};
FakeResponse.prototype.clone=function(){return new FakeResponse(this._b,this.status,this.url);};
window.fetch=function(url){return new Promise(function(r){window.__kdWait(40).then(function(){var u=String(url).replace(/^https?:\\/\\/[^/]+/,"").split("?")[0];var hit=DB[u];r(new FakeResponse(JSON.stringify(hit!==undefined?hit:{hata:"Bulunamadı"}),hit!==undefined?200:404,String(url)));});});};
window.__kdL=0;window.__kdSend=send;window.__kdFmt=fmt;
})();</script>`}function x(s){return`<script>(async function(){
await window.__kdWait(80);
for(var son=performance.now()+2500;performance.now()<son&&!document.documentElement.offsetWidth;)await window.__kdWait(25);
var send=window.__kdSend,fmt=window.__kdFmt;
function eq(a,b){if(Object.is(a,b))return true;if(typeof a!=="object"||typeof b!=="object"||!a||!b)return false;if(Array.isArray(a)!==Array.isArray(b))return false;var ka=Object.keys(a),kb=Object.keys(b);return ka.length===kb.length&&ka.every(function(k){return eq(a[k],b[k]);});}
var tests=${j(JSON.stringify(s||null))};
if(!tests){await window.__kdWait(400);send({type:"done"});return;}
var results=[];
for(var i=0;i<tests.length;i++){var t=tests[i];
  try{var v=(0,eval)(t.check);v=await v;results.push({label:t.label,pass:eq(v,t.expected),got:fmt(v),expected:fmt(t.expected)});}
  catch(err){results.push({label:t.label,pass:false,got:(err&&err.name)+": "+(err&&err.message),expected:fmt(t.expected),error:true});}
}
send({type:"done",results:results});
})();</script>`}r.runWeb=async function(s){let c=null;if(s.lang==="jsx"){try{c=await r.compileJsx(s.code)}catch(e){c={error:e.message}}if(c.error){if(s.host){const e=document.createElement("pre");e.className="preview-error",e.textContent=c.error+(c.line?`
(`+c.line+". satır)":""),s.host.replaceChildren(e)}return{logs:[{level:"error",text:c.error}],error:c.error,line:c.line}}}return new Promise(e=>{const n=Math.random().toString(36).slice(2);let a=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${h}</style>`,l="",f=0;s.lang==="css"?(a+=`<style>${s.code}</style>`,l=s.scaffold||""):s.lang==="html"?l=s.code:s.lang==="jsx"?l=s.scaffold||'<div id="root"></div>':l=s.scaffold||"",s.lang==="jsx"&&(a+=`<script src="${v}"></script><script src="${u}"></script>`);let b=a+t(n)+(s.lang==="jsx"?o:"")+`</head><body>
`+l+`
`;(s.lang==="js"||s.lang==="jsx")&&(b+=`<script>
`,f=b.split(`
`).length,b+=j(E(c?c.code:s.code))+`
</script>
`,s.lang==="jsx"&&(b+=m)),b+=x(s.tests)+"</body></html>";let w=s.host;w||(w=document.getElementById("kd-offscreen")||Object.assign(document.body.appendChild(document.createElement("div")),{id:"kd-offscreen"}),w.style.cssText="position:fixed;left:-10000px;top:0;width:800px;height:600px;");const S=document.createElement("iframe");S.setAttribute("sandbox","allow-scripts allow-forms"),S.title="Önizleme",S.className="preview-frame",w.replaceChildren(S);const _=[];let O=null,A=null,L=!1;const z=T=>{L||(L=!0,clearTimeout(R),removeEventListener("message",N),e(Object.assign({logs:_,error:O,line:A},T)))},N=T=>{const M=T.data;if(!(T.source!==S.contentWindow||!M||M.kdRun!==n)){if(M.type==="log"){_.push(M);return}if(M.type==="error"){_.push({level:"error",text:M.error}),O||(O=M.error,(s.lang==="js"||s.lang==="jsx")&&M.line>=f&&(A=M.line-f+1));return}M.type==="done"&&z({results:M.results})}},R=setTimeout(()=>z({timeout:!0,error:O||"Zaman aşımı: sayfa yanıt vermedi. Sonsuz döngü olabilir mi?"}),s.lang==="jsx"?9e3:5e3);addEventListener("message",N),S.srcdoc=b})}}(window.KD),function(r){const h=['#line 1 "quagen_on.h"',"#include <stdio.h>","#include <stdlib.h>","#include <string.h>","#include <stdbool.h>","#include <stdint.h>","#include <math.h>","#include <ctype.h>","#include <stdarg.h>","static long kd_ayrilan = 0;","static inline const char *kd_yaz(const char *b, ...) { static char m[400]; va_list a; va_start(a, b); vsnprintf(m, sizeof m, b, a); va_end(a); return m; }","#ifdef KD_TARAYICI","#define KD_BAS 16","#define KD_CANLI 0x51A6E7u","#define KD_OLU 0xDEADF0u",'static void kd_dur(const char *tur, void *p) { fprintf(stderr, "QUAGEN bellek denetimi: %s (%p)\\n", tur, p); abort(); }',"static void kd_kontrol(void *p) { unsigned char *b = (unsigned char *)p - KD_BAS; unsigned m = *(unsigned *)(b + 8);",'  if (m == KD_OLU) kd_dur("double-free: ayni bellek iki kez free edildi", p);','  if (m != KD_CANLI) kd_dur("bad-free: malloc ile alinmamis bir adres", p);','  size_t n = *(size_t *)b; for (int i = 0; i < 8; i++) if (b[KD_BAS + n + i] != 0xFD) kd_dur("heap-buffer-overflow: ayrilan blogun sonundan tasildi", p); }',"static void *kd_malloc(size_t n) { unsigned char *b = malloc(KD_BAS + n + 8); if (!b) return NULL;","  *(size_t *)b = n; *(unsigned *)(b + 8) = KD_CANLI; memset(b + KD_BAS, 0xBE, n); memset(b + KD_BAS + n, 0xFD, 8); kd_ayrilan++; return b + KD_BAS; }","static void *kd_calloc(size_t a, size_t c) { if (c && a > (size_t)-1 / c) return NULL; void *p = kd_malloc(a * c); if (p) memset(p, 0, a * c); return p; }","static void kd_free(void *p) { if (!p) return; kd_kontrol(p); unsigned char *b = (unsigned char *)p - KD_BAS;","  *(unsigned *)(b + 8) = KD_OLU; memset(p, 0xDD, *(size_t *)b); kd_ayrilan--; }","static void *kd_realloc(void *p, size_t n) { if (!p) return kd_malloc(n); kd_kontrol(p); size_t eski = *(size_t *)((unsigned char *)p - KD_BAS);","  void *q = kd_malloc(n); if (!q) return NULL; memcpy(q, p, eski < n ? eski : n); kd_free(p); return q; }","#else","static inline void *kd_malloc(size_t n) { void *p = malloc(n); if (p) kd_ayrilan++; return p; }","static inline void *kd_calloc(size_t a, size_t b) { void *p = calloc(a, b); if (p) kd_ayrilan++; return p; }","static inline void *kd_realloc(void *p, size_t n) { void *q = realloc(p, n); if (!p && q) kd_ayrilan++; return q; }","static inline void kd_free(void *p) { if (p) kd_ayrilan--; free(p); }","#endif","#define malloc kd_malloc","#define calloc kd_calloc","#define realloc kd_realloc","#define free kd_free",'#line 1 "main.c"'].join(`
`)+`
`,y={int:t=>`printf("\\n@@KD%d@@%d\\n", __i, (int)(${t}));`,long:t=>`printf("\\n@@KD%d@@%ld\\n", __i, (long)(${t}));`,size:t=>`printf("\\n@@KD%d@@%zu\\n", __i, (size_t)(${t}));`,double:t=>`printf("\\n@@KD%d@@%.9g\\n", __i, (double)(${t}));`,char:t=>`printf("\\n@@KD%d@@%c\\n", __i, (char)(${t}));`,bool:t=>`printf("\\n@@KD%d@@%d\\n", __i, (${t}) ? 1 : 0);`,str:t=>`{ const char *kd_s = (${t}); printf("\\n@@KD%d@@%s\\n", __i, kd_s ? kd_s : "(null)"); }`};y.yaz=t=>y.str(`kd_yaz(${t})`);function v(t){return`
#line 1 "quagen_test.c"
int main(void) {
  setvbuf(stdout, NULL, _IONBF, 0);
${t.map((s,c)=>s.expr?`  { int __i = ${c}; ${s.setup||""}
    ${y[s.type||"int"](s.expr)} }`:"").join(`
`)}
  return 0;
}
`}const u=(t,x)=>x==="str"?JSON.stringify(t):x==="char"?"'"+t+"'":String(t),k=t=>String(t).replace(/\r/g,"").split(`
`).map(x=>x.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,""),g=[[/heap-buffer-overflow/,"Ayrılan bellek bloğunun dışına erişildi: dizi sınırını aştın ya da metnin sonundaki '\\0' için yer ayırmadın."],[/stack-buffer-overflow/,"Yığındaki bir dizinin sınırı aşıldı: indeks 0 ile n − 1 arasında olmalı."],[/global-buffer-overflow/,"Global bir dizinin sınırı aşıldı."],[/heap-use-after-free/,"free edilmiş belleği kullandın. free'den sonra o işaretçiyle işin bitmiş olmalı."],[/double-free/,"Aynı bellek iki kez free edildi."],[/attempting free on address which was not malloc|bad-free/,"malloc ile alınmamış bir adres free edildi."],[/stack-overflow/,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/SEGV|segmentation|null pointer|address 0x0+\b/i,"Geçersiz bir adrese erişildi: NULL ya da başlatılmamış bir işaretçi kullanılıyor olabilir."],[/signed integer overflow/,"İşaretli tam sayı taştı: sonuç türün sınırını aştı. Daha geniş bir tür (long) gerekebilir."],[/division by zero/,"Sıfıra bölme yapıldı."],[/index .* out of bounds/,"Dizi indeksi sınırların dışında."],[/shift exponent/,"Geçersiz bit kaydırma miktarı."],[/load of null pointer|member access within null pointer/,"NULL işaretçi üzerinden okuma yapıldı."],[/memory access out of bounds/,"Belleğin geçersiz bir yerine erişildi: dizi sınırı dışı, NULL ya da başlatılmamış bir işaretçi olabilir."],[/call stack|Maximum call stack|stack exhausted/i,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/integer divide by zero|divide by zero/,"Sıfıra bölme yapıldı."],[/integer overflow/,"Tam sayı taşması (ya da INT_MIN / -1) oluştu."],[/\[wasm\] unreachable/,"Program tanımsız bir duruma ulaştı ve durduruldu: işaretli tam sayı taşması, dizi sınırı dışına erişim ya da abort() olabilir. Hata satırını bulmak için değişkenlerin değerlerini printf ile yazdır."]];function o(t){if(!t)return null;if(t.timedOut)return{text:"Program 4 saniyede bitmedi. Döngünün bitiş koşulunu ya da özyinelemenin temel durumunu kontrol et.",line:null};const x=t.stderr||"";if(!x&&t.exitCode===0)return null;const s=x.match(/main\.c:(\d+)/),c=s?Number(s[1]):null,e=g.find(([a])=>a.test(x)),n=(x.match(/SUMMARY: [^\n]+/)||x.match(/runtime error: [^\n]+/)||[""])[0];return e?{text:e[1]+(c?` (main.c, ${c}. satır)`:""),line:c,raw:n}:t.signal?{text:`Program ${t.signal} sinyaliyle sonlandı.`,line:c,raw:n}:t.exitCode!==0&&x?{text:"Program hata ile bitti.",line:c,raw:n||x.split(`
`)[0]}:null}r.explainCrash=o;function m(t){const x=String(t||"").split(`
`),s=x.find(n=>/main\.c:\d+:\d+: error/.test(n))||x.find(n=>/error/.test(n))||x[0]||"",c=s.match(/main\.c:(\d+):\d+: (?:fatal )?error: (.*)/),e=x.filter(n=>/main\.c:\d+:\d+: warning/.test(n));return{line:c?Number(c[1]):null,msg:c?c[2]:s,warnings:e}}r.cCompileInfo=m;let i=null;const d=()=>i||(i=fetch("/api/c/token",{cache:"no-store"}).then(t=>{if(!t.ok)throw new Error;return t.json()}).then(t=>t.token).catch(t=>{throw i=null,t})),p=(t,x)=>r.cTarayici?r.cTarayici.calistirHepsi(t,x):Promise.resolve({netError:"C derleyicisi yüklenemedi."});async function E(t,x){if(r.statik)return p(t,x);let s;try{s=await d()}catch{return p(t,x)}try{let c=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":s},body:JSON.stringify({code:t,runs:x})});c.status===403&&(i=null,s=await d(),c=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":s},body:JSON.stringify({code:t,runs:x})}));const e=await c.json();return c.ok?e:{netError:e.error||"C çalıştırıcı hata verdi ("+c.status+")."}}catch{return{netError:"C çalıştırıcıya ulaşılamadı. Sunucuyu node server.js ile başlattığından emin ol."}}}r.runC=async function(t,x={}){const s=x.mode||"fn",c=x.tests||null,e=[],n=/\bmain\s*\(/.test(t);let a,l;if(s==="stdout"||!c&&n)a=h+t,l=c?c.filter(_=>!_.codeMatch&&!_.codeNot).map(_=>({stdin:_.stdin||""})):[{stdin:x.stdin||""}];else{const _=c?c.filter(O=>O.expr):[];a=h+t+(c?v(_):`
int main(void) { return 0; }
`),l=[{stdin:""}]}const f=await E(a,l);if(f.netError)return{logs:e,error:f.netError};const b=m(f.compile&&f.compile.output);if(b.warnings.forEach(_=>e.push({level:"warn",text:_.replace(/^.*?main\.c:/,"main.c:")})),!f.compile.ok)return{logs:e,error:"Derleme hatası: "+b.msg,line:b.line,compileOutput:f.compile.output,compileError:!0};const w=_=>o(_);if(!c){const _=f.runs[0];_.stdout&&_.stdout.replace(/\n$/,"").split(`
`).forEach(A=>e.push({level:"log",text:A}));const O=w(_);return O?{logs:e,error:O.text+(O.raw?`
`+O.raw:""),line:O.line}:(!_.stdout&&!n&&e.push({level:"log",text:"Derleme başarılı"+(b.warnings.length?", uyarıları oku.":", uyarı yok.")+" Bu görevde main yok; kodunu testler çağırır."}),{logs:e})}const S=[];if(s==="stdout"){let _=0;for(const O of c){if(O.codeMatch||O.codeNot){S.push(j(O,t));continue}const A=f.runs[_++],L=w(A),z=k(A.stdout),N=k(O.stdout),R=!L&&(O.contains?z.includes(k(O.contains)):z===N);S.push({label:O.label,pass:R,got:L?L.text:JSON.stringify(z),expected:JSON.stringify(O.contains?"…"+k(O.contains)+"…":N),crash:L,line:L&&L.line})}}else{const _=f.runs[0],O={};String(_.stdout).replace(/@@KD(\d+)@@([^\n]*)/g,(N,R,T)=>(O[R]=T,N));const A=String(_.stdout).replace(/\n?@@KD\d+@@[^\n]*\n?/g,`
`).trim();A&&A.split(`
`).forEach(N=>e.push({level:"log",text:N}));const L=w(_);let z=0;for(const N of c){if(N.codeMatch||N.codeNot){S.push(j(N,t));continue}const R=String(z++);if(!(R in O)){S.push({label:N.label,pass:!1,got:L?L.text:"Bu teste gelinemedi.",expected:u(N.expected,N.type),crash:L,line:L&&L.line,error:!0});continue}const T=O[R];let M;N.type==="double"?M=Math.abs(parseFloat(T)-N.expected)<=1e-6*Math.max(1,Math.abs(N.expected)):N.type==="bool"?M=T===(N.expected?"1":"0"):M=T===String(N.expected);const C=N.type==="bool"?String(T==="1"):N.type==="str"?JSON.stringify(T):N.type==="char"?"'"+T+"'":T;S.push({label:N.label,pass:M,got:C,expected:u(N.expected,N.type)})}L&&e.push({level:"error",text:L.text+(L.raw?`
`+L.raw:"")})}return{logs:e,results:S,line:(S.find(_=>_.line)||{}).line}};function j(t,x){const s=x.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,""),c=t.codeMatch?new RegExp(t.codeMatch).test(s):!new RegExp(t.codeNot).test(s);return{label:t.label,pass:c,got:c?"uygun":t.codeMatch?"bulunamadı":"kullanılmış",expected:t.codeHint||(t.codeMatch?"kodda olmalı":"kullanılmamalı")}}}(window.KD),function(r){let h=null;r.tutor={async available(){if(h!==null)return h;if(r.hesapYok)return h=!1;try{const y=await fetch("/api/health",{cache:"no-store"});h=y.ok?!!(await y.json()).ai:!1}catch{h=!1}return h},dersBaglami(y){const v=(window.KD_CURRICULUM||[]).filter(i=>(i.language||"js")===(y?y.language||"js":r.lang));if(!v.length)return null;const u=window.KD_APP,k=y||u&&u.mastery&&v.find(i=>u.mastery(i)<.66)||v[u&&u.mastery?v.length-1:0],g=[];let o=0;for(const i of v.filter(d=>d.no<k.no).sort((d,p)=>p.no-d.no)){const d=(i.concepts||[]).join(", ");if(o+d.length+3>1e3)break;g.unshift(d),o+=d.length+3}const m=((window.KAM_DERSLER||{})[k.id]||[]).filter(i=>i[0]==="kod").pop();return{baslik:`Ders ${k.no}: ${k.title}`,hedef:k.goal,kavramlar:(k.concepts||[]).join(", "),ogretilenler:g.join(" | "),ornek:y?String(m?m[1]:k.example&&k.example.code||"").slice(0,900):""}},diagnose(y,v){const u=[],k=y.error||"";if(y.timeout?u.push("Kodun bitmedi. Döngünün koşulu bir gün yanlış oluyor mu? Sayaç değişkenini artırıyor musun?"):/SyntaxError/.test(k)?u.push("Söz dizimi hatası"+(y.line?" ("+y.line+". satır civarı)":"")+": parantez, süslü parantez ve tırnakların eşleştiğini kontrol et. Mesaj: "+k):k&&u.push("Kod çalışırken hata oluştu: "+k),v&&v.lang==="c"&&y.compileError){const p=String(y.error),E=/undeclared identifier|use of undeclared/.test(p)?"Tanımlanmamış bir isim kullanıyorsun: yazımı ve değişkenin hangi blokta tanımlandığını kontrol et.":/implicit declaration of function/.test(p)?"Derleyici bu fonksiyonu tanımıyor: ilgili #include eksik olabilir ya da fonksiyonu kullanmadan önce tanımlamadın.":/expected ';'/.test(p)?"Bir ifadenin sonunda noktalı virgül eksik.":/redefinition of 'main'|redefinition/.test(p)?"Aynı isim iki kez tanımlanmış. Bu görevde main yazmana gerek yok; testler kendi main'ini ekler.":/incompatible (pointer|integer)/.test(p)?"Tür uyuşmazlığı: işaretçi ile değeri karıştırıyor olabilirsin (& ve * kullanımını kontrol et).":/expression is not assignable/.test(p)?"Atanamayan bir şeye değer atıyorsun. Karşılaştırma için == kullanılır.":/expected expression|expected '\)'|expected '}'/.test(p)?"Söz dizimi hatası: parantez ve süslü parantezlerin eşleştiğini kontrol et.":null;E&&u.splice(0,u.length,E+" Derleyici: "+p)}const g=(y.results||[]).find(p=>p.crash);if(g)return u.push(g.crash.text+(g.crash.raw?" Sanitizer raporu: "+g.crash.raw.replace(/^SUMMARY: /,""):"")),u;const o=y.results||[];if(!o.length)return u;const m=o.filter(p=>!p.pass);if(!m.length)return u;const i=m[0];/no such (table|column)/.test(i.got)?u.push("Veritabanında böyle bir tablo ya da sütun yok: "+i.got.replace(/^SQL hatası: /,"")+". Şemaya bak ve yazımı kontrol et."):/syntax error/.test(i.got)?u.push("SQL söz dizimi hatası: "+i.got.replace(/^SQL hatası: /,"")+". Anahtar kelimelerin sırası SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT olmalı."):i.slow?u.push("Sonucun doğru ama yavaş: "+i.ms+" ms. İç içe döngü, döngü içinde includes/indexOf ya da gereksiz sıralama var mı? Set, Map veya iki işaretçiyle tek geçişe indirmeyi dene."):/bulunamadı/.test(i.got)?u.push("Fonksiyon adı tam olarak `"+v.fn+"` olmalı. Büyük/küçük harf ve Türkçe karakterlere dikkat."):/is not defined/.test(i.got)?u.push("Tanımlanmamış bir isim kullanıyorsun: "+i.got.replace(/^ReferenceError: /,"")+". Yazım hatası olabilir mi?"):/is not a function/.test(i.got)?u.push("Fonksiyon olmayan bir şeyi çağırıyorsun: "+i.got+". Metot adını doğru yazdın mı?"):/Cannot read prop/.test(i.got)?u.push("undefined/null bir değerin özelliğine erişiliyor. Bu değişken o anda ne içeriyor? console.log ile bak."):v&&v.lang==="py"&&i.got==="None"&&i.expected!=="None"?u.push("Fonksiyonun None döndürüyor. `return` yazmayı unuttun mu? print() ekrana yazar, return değeri geri verir; ikisi aynı şey değildir."):v&&v.lang==="py"&&i.error?u.push(i.got):i.got==="undefined"&&i.expected!=="undefined"?u.push("Fonksiyonun hiçbir şey döndürmüyor (undefined). `return` yazmayı unuttun mu? console.log ile return aynı şey değildir."):i.got==="NaN"?u.push("Sonuç NaN: bir sayıya undefined ya da metin karışıyor olabilir. Döngü sınırlarını ve boş girdiyi kontrol et."):i.got==="Promise {…}"&&u.push("Sonuç bir Promise. Değerine ulaşmak için await kullanmalısın.");let d=null;if(v&&v.lang==="sql")try{const p=JSON.parse(i.expected),E=JSON.parse(i.got);if(Array.isArray(p)&&Array.isArray(E)){const j=p[0]?p[0].length:0,t=E[0]?E[0].length:0;E.length!==p.length?d="Satır sayısı tutmuyor: "+p.length+" satır bekleniyor, sorgun "+E.length+" satır döndürdü. "+(E.length>p.length?"Süzme koşulun (WHERE/HAVING) eksik ya da fazla geniş olabilir.":"Koşulun fazla dar ya da JOIN türü yanlış olabilir."):t!==j?d="Sütun sayısı tutmuyor: "+j+" sütun bekleniyor, sorgun "+t+" sütun döndürdü. SELECT listesini kontrol et.":JSON.stringify(p.slice().sort())===JSON.stringify(E.slice().sort())?d="Satırlar doğru ama sıraları farklı. ORDER BY'ı kontrol et.":d="Satır ve sütun sayısı doğru ama değerler farklı. Sonuç tablosunu Konsol sekmesinde beklenenle karşılaştır."}}catch{}return d&&(u.not=d),u.push(o.length-m.length+"/"+o.length+" test geçti. "+(d?"İlk başarısız test ("+i.label+"): "+d:"İlk başarısız test: "+i.label+" → beklenen "+i.expected+", senin sonucun "+i.got+".")),u},async ask(y){const v=await fetch("/api/tutor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(y)});if(!v.ok)throw new Error("Mentor şu an yanıt veremiyor ("+v.status+")");return(await v.json()).reply}}}(window.KD),function(r){const h=g=>String(g).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");r.esc=h;const y=/(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|of|in|new|async|await|try|catch|finally|throw|typeof|instanceof)\b|\b(true|false|null|undefined|NaN)\b|\b(\d+(?:\.\d+)?)\b/g;r.hl=g=>h(g).replace(y,(o,m,i,d,p,E)=>m?'<i class="t-c">'+m+"</i>":i?'<i class="t-s">'+i+"</i>":d?'<i class="t-k">'+d+"</i>":p?'<i class="t-l">'+p+"</i>":'<i class="t-n">'+E+"</i>");const v=/(&lt;!--.*?--&gt;)|(&lt;\/?[a-zA-Z][\w-]*)|("[^"]*")|(\s[a-zA-Z_:@-]+)(?==)|(\/?&gt;)/g;r.hlHtml=g=>h(g).replace(v,(o,m,i,d,p,E)=>m?'<i class="t-c">'+m+"</i>":i?'<i class="t-k">'+i+"</i>":d?'<i class="t-s">'+d+"</i>":p?'<i class="t-l">'+p+"</i>":'<i class="t-k">'+E+"</i>"),r.hlCss=g=>h(g).replace(/(\/\*.*?\*\/)|([\w-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|fr|rem|em|%|s)?\b)/g,(o,m,i,d)=>m?'<i class="t-c">'+m+"</i>":i?'<i class="t-l">'+i+"</i>":'<i class="t-n">'+d+"</i>"),r.hlDoc=(g,o)=>{if(o==="css")return g.split(`
`).map(r.hlCss);if(o==="sql")return g.split(`
`).map(r.hlSql);if(o==="c")return g.split(`
`).map(r.hlC);if(o==="jsx")return g.split(`
`).map(i=>r.hl(i).replace(/(&lt;\/?)([A-Za-z][\w.]*)/g,'$1<i class="t-tag">$2</i>').replace(/\/?&gt;/g,'<i class="t-tag">$&</i>'));if(o!=="html")return g.split(`
`).map(r.hl);let m="html";return g.split(`
`).map(i=>m==="html"&&/<script\b/i.test(i)&&!/<\/script>/i.test(i)?(m="js",r.hlHtml(i)):m==="html"&&/<style\b/i.test(i)&&!/<\/style>/i.test(i)?(m="css",r.hlHtml(i)):m!=="html"&&/<\/(script|style)>/i.test(i)?(m="html",r.hlHtml(i)):m==="js"?r.hl(i):m==="css"?r.hlCss(i):r.hlHtml(i))};const u=/(--.*$)|('(?:[^']|'')*')|\b(SELECT|FROM|WHERE|AND|OR|NOT|NULL|IS|IN|AS|ON|JOIN|LEFT|INNER|OUTER|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|ASC|DESC|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|PRIMARY|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|BEGIN|COMMIT|ROLLBACK|TRANSACTION|BETWEEN|LIKE|CASE|WHEN|THEN|ELSE|END|EXPLAIN|QUERY|PLAN|INTEGER|TEXT|REAL|DROP|ALTER|ADD|COLUMN|IF|EXISTS)\b|\b(\d+(?:\.\d+)?)\b/gi;r.hlSql=g=>h(g).replace(u,(o,m,i,d,p)=>m?'<i class="t-c">'+m+"</i>":i?'<i class="t-s">'+i+"</i>":d?'<i class="t-k">'+d+"</i>":'<i class="t-n">'+p+"</i>");const k=/(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(^\s*#\s*\w+.*$)|\b(int|long|short|char|double|float|void|unsigned|signed|const|static|struct|typedef|enum|union|return|if|else|for|while|do|switch|case|default|break|continue|sizeof|size_t|bool|true|false|NULL)\b|\b(\d+(?:\.\d+)?[uUlLfF]*)\b/g;r.hlC=g=>h(g).replace(k,(o,m,i,d,p,E)=>m?'<i class="t-c">'+m+"</i>":i?'<i class="t-s">'+i+"</i>":d?'<i class="t-l">'+d+"</i>":p?'<i class="t-k">'+p+"</i>":'<i class="t-n">'+E+"</i>"),r.degerYaz=(g,o)=>{if(g===void 0)return"";if(o!=="py")return JSON.stringify(g);const m=i=>i===null?"None":i===!0?"True":i===!1?"False":Array.isArray(i)?"["+i.map(m).join(", ")+"]":typeof i=="object"?"{"+Object.entries(i).map(([d,p])=>JSON.stringify(d)+": "+m(p)).join(", ")+"}":JSON.stringify(i);return m(g)},r.md=g=>h(g).replace(/`` (.+?) ``/g,(o,m)=>"<code>"+m.replace(/`/g,"&#96;")+"</code>").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>")}(window.KD);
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
(function(){const D=(t,l=document)=>l.querySelector(t),o=(t,l=document)=>[...l.querySelectorAll(t)],i=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),$=matchMedia("(prefers-reduced-motion: reduce)").matches,d=D("#pf"),k=(location.pathname.match(/^\/p\/([a-z0-9_-]{3,24})/)||[])[1]||new URLSearchParams(location.search).get("u"),L=t=>String(t||"K").trim().split(/\s+/).map(l=>l[0]).slice(0,2).join("").toLocaleUpperCase("tr");function S(t,l){const c=2*Math.PI*44;return`<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="ring-bg"/><circle cx="50" cy="50" r="44" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-hedef="${c*(1-t)}" style="--d:${l*120}ms"/></svg>`}const w=t=>i(t).split("").map((l,n)=>l===" "?" ":`<span class="ch" style="--i:${n}">${l}</span>`).join("");function A(){document.title="Portföy — QUAGEN",d.innerHTML=`<section class="empty reveal in"><h1>Portföyün burada yayınlanır</h1><p>Geçtiğin görevlerden seçtiklerin, belgelerin ve beceri haritan tek sayfada toplanır. Hesabınla giriş yap, Profil sayfasından portföyünü aç; sana paylaşabileceğin bir adres verilir.</p><a class="btn" href="${KD.statik?"nextgen.html#profil":"/nextgen.html#profil"}">Profilime git</a></section>`}function f(t){document.title="Portföy bulunamadı — QUAGEN",d.innerHTML=`<section class="empty reveal in"><p class="big-404">404</p><h1>${i(t)}</h1><p>Kullanıcı adını kontrol et. Portföy sahibi onu gizlemiş de olabilir.</p><a class="btn" href="${KD.statik?"index.html":"/index.html"}">QUAGEN'e git</a></section>`}async function E(){if(!k)return A();let t;try{const a=await fetch("/api/portfoy/"+encodeURIComponent(k));if(!a.ok)return f("Bu portföy bulunamadı ya da gizli.");t=(await a.json()).portfoy}catch{return f("Portföy yüklenemedi.")}const l=t.ad||"@"+t.kullaniciAdi;document.title=`${l} — QUAGEN portföyü`;const n=t.ozet&&t.ozet.diller||[],c=n.reduce((a,e)=>a+(e.gecilen||0),0),M=n.reduce((a,e)=>a+(e.xp||0),0),P=Math.max(0,...n.map(a=>a.enUzunSeri||0)),u=n.flatMap(a=>(a.parkurlar||[]).filter(e=>e.toplam&&e.gecilen===e.toplam).map(e=>({dil:a.ad,ad:e.ad,alt:"tüm görevler testlerle doğrulandı"}))).concat((t.ozet&&t.ozet.yollar||[]).filter(a=>a.toplam&&a.gecilen===a.toplam).map(a=>({dil:"Lab",ad:a.ad,alt:Number(a.toplam)+" uygulamalı lab"}))),m=t.baglantilar||{},r=t.ozet&&t.ozet.hakkinda||{},g=a=>i(String(a||"").slice(0,120)),h=[r.okul,r.bolum,r.sinif].filter(Boolean).map(g).join(" · "),v=String(r.ilgi||"").split(",").map(a=>a.trim()).filter(Boolean).slice(0,8),H=[["GitHub",m.github],["LinkedIn",m.linkedin],["Web",m.web]].filter(a=>a[1]);d.innerHTML=`
      <section class="hero">
        <div class="hero-av" aria-hidden="true"><span>${i(L(t.ad||t.kullaniciAdi))}</span></div>
        <div class="hero-txt">
          <p class="handle">@${i(t.kullaniciAdi)}${t.konum?` · ${i(t.konum)}`:""}</p>
          <h1 class="name" aria-label="${i(l)}">${w(l)}</h1>
          ${t.baslik?`<p class="headline">${i(t.baslik)}</p>`:""}
          ${t.bio?`<p class="bio">${i(t.bio)}</p>`:""}
          ${h||r.durum||v.length?`<dl class="kimlik">${h?`<div><dt>Okul</dt><dd>${h}</dd></div>`:""}${r.durum?`<div><dt>Durum</dt><dd>${g(r.durum)}</dd></div>`:""}${v.length?`<div><dt>İlgi alanları</dt><dd class="ilgi">${v.map(a=>`<span>${g(a)}</span>`).join("")}</dd></div>`:""}</dl>`:""}
          <div class="links">${H.map(([a,e])=>`<a href="${i(e)}" target="_blank" rel="noopener nofollow">${a}</a>`).join("")}${isNaN(new Date(t.uyelik))?"":`<span class="since">${new Date(t.uyelik).toLocaleDateString("tr-TR",{month:"long",year:"numeric"})} tarihinden beri QUAGEN'de</span>`}</div>
        </div>
      </section>

      <section class="stats reveal">
        <div><b data-count="${c}">0</b><span>testli görev geçti</span></div>
        <div><b data-count="${n.length}">0</b><span>dil</span></div>
        <div><b data-count="${u.length}">0</b><span>sertifika</span></div>
        <div><b data-count="${M}">0</b><span>XP</span></div>
        <div><b data-count="${P}">0</b><span>gün en uzun seri</span></div>
      </section>

      ${n.length?`<section class="sec reveal"><h2>Diller ve parkurlar</h2>
        <div class="langs">${n.map((a,e)=>`
          <article class="lang">
            <div class="lang-ring">${S(a.toplam?a.gecilen/a.toplam:0,e)}<div class="lr-in"><b>${a.toplam?Math.round(a.gecilen/a.toplam*100):0}%</b><span>${i(a.ad)}</span></div></div>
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
        </article>`).join("")}</div></section>`:""}`,o(".code-toggle").forEach(a=>a.addEventListener("click",()=>{const e=a.nextElementSibling,s=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",!s),a.textContent=s?"Kodu göster":"Kodu gizle",e.style.maxHeight=s?"0px":e.scrollHeight+"px",e.classList.toggle("open",!s)}));const b=a=>{const e=Number(a.dataset.count)||0;if($||!e){a.textContent=e.toLocaleString("tr-TR");return}const s=performance.now(),p=900,j=U=>{const z=Math.min(1,(U-s)/p);a.textContent=Math.round(e*(1-Math.pow(1-z,3))).toLocaleString("tr-TR"),z<1&&requestAnimationFrame(j)};requestAnimationFrame(j)},y=new IntersectionObserver(a=>a.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),o("[data-count]",e.target).forEach(b),o(".ring-fg",e.target).forEach(s=>s.style.strokeDashoffset=s.dataset.hedef),y.unobserve(e.target))}),{threshold:.15});o(".reveal").forEach(a=>$?(a.classList.add("in"),o("[data-count]",a).forEach(b),o(".ring-fg",a).forEach(e=>e.style.strokeDashoffset=e.dataset.hedef)):y.observe(a)),requestAnimationFrame(()=>d.classList.add("ready"))}E()})();
;
/* assets/js/pwa.js */
(function(){"use strict";window.QUAGEN_STATIK&&"serviceWorker"in navigator&&window.isSecureContext&&addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});let e=null;const n=()=>{if(!(e||!document.body)){if(!document.getElementById("kd-pwa-stil")){const t=document.createElement("style");t.id="kd-pwa-stil",t.textContent=".kd-cevrimdisi{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:10px;max-width:calc(100vw - 32px);padding:10px 16px;border-radius:980px;background:#1d1d1f;color:#f5f5f7;font:500 13px/1.35 -apple-system,BlinkMacSystemFont,'Inter',sans-serif;box-shadow:0 0 0 1px rgba(210,210,215,.35),0 18px 40px -18px rgba(0,0,0,.6)}.kd-cevrimdisi i{flex:none;width:8px;height:8px;border-radius:50%;background:#d2d2d7}@media (prefers-reduced-motion:no-preference){.kd-cevrimdisi{animation:kd-cd-gir .25s ease-out}}@keyframes kd-cd-gir{from{opacity:0;transform:translate(-50%,8px)}}",document.head.appendChild(t)}e=document.createElement("div"),e.className="kd-cevrimdisi",e.setAttribute("role","status"),e.innerHTML='<i aria-hidden="true"></i><span>Çevrimdışısın. İlerlemen bu cihazda saklanıyor; bağlanınca eşitlenir.</span>',document.body.appendChild(e)}},d=()=>{e&&(e.remove(),e=null)};addEventListener("offline",n),addEventListener("online",d);const i=()=>{navigator.onLine===!1&&n()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i):i()})();
;