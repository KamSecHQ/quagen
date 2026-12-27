/* assets/js/engine.js */
window.KD=window.KD||{},function(n){n.statik=!!window.QUAGEN_STATIK,n.bulut=!!window.QUAGEN_BULUT_HAZIR,n.adres=s=>s+(window.QUAGEN_SURUM?"?v="+window.QUAGEN_SURUM:""),n.hesapYok=n.statik&&!n.bulut,n.portfoyUrl=s=>n.statik?new URL("portfolyo.html?u="+encodeURIComponent(s),location.href).href:location.origin+"/p/"+encodeURIComponent(s),n.LANGS=[{id:"js",ad:"JavaScript",kisa:"JS",aciklama:"Web'in dili. Tarayıcıdan sunucuya, React'ten algoritmalara beş parkur.",key:"kd-nextgen-v1"},{id:"c",ad:"C",kisa:"C",aciklama:"Bilgisayarın nasıl çalıştığını öğreten dil: bellek, işaretçiler, derleyici.",key:"kd-nextgen-c"},{id:"py",ad:"Python",kisa:"Py",aciklama:"Okunaklı ve çok yönlü: otomasyon, veri işleme ve yapay zekânın dili. Tarayıcında gerçek Python 3.12.",key:"kd-nextgen-py"}],n.paths=[...n.LANGS,{id:"linux",ad:"Linux",kisa:">_",key:"kd-nextgen-linux",aciklama:"Terminal, dosyalar, Bash ve sistem yönetimi. Tüm dillerden bağımsız tek eğitim yolu."}];const v=n.LANGS.map(s=>s.id);let b=null;const x=v.includes(window.KD_FORCE_LANG)?window.KD_FORCE_LANG:null;try{b=x||new URLSearchParams(location.search).get("dil")}catch{}const d=!x&&b==="linux"&&/nextgen\.html$/.test(location.pathname);if(!v.includes(b))try{b=localStorage.getItem("kd-lang")}catch{}if(v.includes(b)||(b="js"),d&&(b="linux"),!x&&!d)try{localStorage.setItem("kd-lang",b)}catch{}n.lang=b,n.langInfo=(s=b)=>n.paths.find(f=>f.id===s);const _=s=>!!s&&typeof s=="object"&&!Array.isArray(s),h=s=>{try{const f=JSON.parse(localStorage.getItem(s)||"null");return _(f)?f:null}catch{return null}};n.readLangState=s=>{const f=n.langInfo(s).key;let r=null;try{r=localStorage.getItem(f)}catch{}return h(f)||(r?h(f+"-yedek"):null)},n.readProfile=()=>h("kd-profile")||{},n.kayitlariSil=()=>{for(const s of n.paths)for(const f of["","-yedek","-bozuk"])localStorage.removeItem(s.key+f);localStorage.removeItem("quagen-mat"),localStorage.removeItem("quagen-mat-tur"),localStorage.removeItem("quagen-mat-yer")},n.kayitOnar=(s,f)=>{const r=Object.assign({},f,_(s)?s:{});for(const l of Object.keys(f)){const y=f[l];y!==null&&(Array.isArray(y)?!Array.isArray(r[l]):_(y)?!_(r[l]):typeof y=="number"?!Number.isFinite(r[l]):typeof r[l]!=typeof y)&&(r[l]=y)}return r.phases=Object.fromEntries(Object.entries(r.phases).filter(([,l])=>_(l)).map(([l,y])=>{const O=Object.assign({predict:null,viewed:!1},y);for(const M of["passed","attempts","hintsUsed","explain"])_(O[M])||(O[M]={});return[l,O]})),r.cards=Object.fromEntries(Object.entries(r.cards).filter(([,l])=>_(l))),r.daily=Object.fromEntries(Object.entries(r.daily).filter(([,l])=>Number.isFinite(l))),Number.isFinite(r.streak.count)||(r.streak=Object.assign({},r.streak,{count:0})),r}}(window.KD),function(n){const v=n.langInfo().key,b=["name","theme","font"],x=()=>({xp:0,streak:{count:0,last:null,best:0},phases:{},cards:{},code:{},mix:0,daily:{},stats:{reviews:0,hintless:0},badges:{},skills:{},calib:[],placed:{},placement:null,prefs:{name:"",goal:50,theme:"system",font:14,level:"",onboarded:!1}}),d=v+"-yedek",_=v+"-bozuk",h=i=>{try{return localStorage.getItem(i)}catch{return null}};let s,f="";{const i=h(v),w=n.readLangState(n.lang);let t=!i;try{const a=JSON.parse(i);t=t||!!a&&typeof a=="object"&&!Array.isArray(a)}catch{}if(s=n.kayitOnar(w,x()),t){if(s.updatedAt&&i!==h(d))try{localStorage.setItem(d,i)}catch{}}else{f=w?"yedekten":"sifirdan";try{localStorage.setItem(_,i)}catch{}}}const r=(i=new Date)=>i.toLocaleDateString("sv");function l(i){try{(!i?.sessiz||!s.updatedAt)&&(s.updatedAt=Date.now());const w=JSON.stringify(s);try{localStorage.setItem(v,w)}catch{localStorage.removeItem(_),localStorage.removeItem(d),localStorage.setItem(v,w)}n.kayitHatasi=!1;const t=n.readProfile();for(const a of b)t[a]=s.prefs[a];n.lang!=="linux"&&(t.lastLang=n.lang),localStorage.setItem("kd-profile",JSON.stringify(t))}catch{n.kayitHatasi||(n.kayitHatasi=!0,n.onKayitHatasi&&n.onKayitHatasi())}!(i&&i.sessiz)&&n.onSave&&n.onSave()}function y(i){return s.phases[i]||(s.phases[i]={predict:null,viewed:!1,passed:{},attempts:{},hintsUsed:{},explain:{}})}function O(i){const w=r(),t=new Date;return t.setDate(t.getDate()-2),!!s.prefs.protect&&i.last===r(t)&&i.count>=3&&(!i.used||Date.parse(w)-Date.parse(i.used)>=7*864e5)}const M=(i=s.streak)=>i&&(i.last===r()||i.last===r(new Date(Date.now()-864e5))||O(i))&&i.count||0;function k(){const i=r(),w=s.streak;if(w.last===i)return;const t=r(new Date(Date.now()-864e5)),a=O(w);a&&(w.used=i),w.count=w.last===t||a?w.count+1:1,w.last=i,w.best=Math.max(w.best||0,w.count)}function E(i){s.xp+=i,k();const w=r();s.daily[w]=(s.daily[w]||0)+i,l(),n.emit&&n.emit("xp",i)}const e=x();for(const i of["daily","stats","badges","prefs","skills","placed"])s[i]=Object.assign({},e[i],s[i]||{});Array.isArray(s.calib)||(s.calib=[]);const c=n.readProfile();for(const i of b)c[i]!==void 0&&c[i]!==""&&(s.prefs[i]=c[i]);s.streak=Object.assign({best:0},s.streak),s.streak.best=Math.max(s.streak.best||0,s.streak.count||0),n.store={get state(){return s},onarim:f,save:l,phase:y,addXP:E,day:r,seri:M,replace(i,w){s=n.kayitOnar(i,x());const t=n.readProfile();for(const a of b)t[a]!==void 0&&t[a]!==""&&(s.prefs[a]=t[a]);l(w)},reset(){try{localStorage.removeItem(d),localStorage.removeItem(_)}catch{}const{prefs:i,mat:w}=s;s=x(),s.resetAt=Date.now(),s.prefs=i,w&&(s.mat=w),l()}}}(window.KD),function(n){const v="kd-hesap-sahibi",b="kd-son-kullanici",x=function(t){try{if(!arguments.length){const a=JSON.parse(localStorage.getItem(b)||"null");return a&&a.id?a:null}t?localStorage.setItem(b,JSON.stringify(t)):localStorage.removeItem(b)}catch{}return null},d=t=>t.json().catch(()=>({})),_=(t,a="GET",o)=>fetch(t,{method:a,credentials:"same-origin",headers:o?{"Content-Type":"application/json"}:{},body:o?JSON.stringify(o):void 0});n.mergeLinux=function(a,o){if(!a?.linuxLab?.version)return o;if(!o?.linuxLab?.version)return a;const[u,g]=a.updatedAt>o.updatedAt?[o,a]:[a,o],p=u.linuxLab,m=g.linuxLab,S={...p,...m,repairs:{...p.repairs,...m.repairs},done:{...p.done,...m.done},earned:{...p.earned,...m.earned},mistakes:{...p.mistakes,...m.mistakes},review:{},reviewAt:{},resume:{},resetAt:{}};for(const L of new Set([...Object.keys(p.resume||{}),...Object.keys(m.resume||{})])){const A=p.resetAt?.[L]||0,z=m.resetAt?.[L]||0;(A||z)&&(S.resetAt[L]=Math.max(A,z)),S.resume[L]=S.done[L]?0:Math.max(A>=z&&p.resume?.[L]||0,z>=A&&m.resume?.[L]||0)}for(const L of new Set([...Object.keys(p.review||{}),...Object.keys(m.review||{}),...Object.keys(p.reviewAt||{}),...Object.keys(m.reviewAt||{})])){const A=p.reviewAt?.[L]||0,z=m.reviewAt?.[L]||0;(A||z)&&(S.reviewAt[L]=Math.max(A,z)),(A||z?(A>z?p:m).review?.[L]:p.review?.[L]||m.review?.[L])&&(S.review[L]=!0)}for(const L of["exam","previousExam"])(p[L]?.score??-1)>(m[L]?.score??-1)&&(S[L]=p[L]);(p.bestPrediction!=null||m.bestPrediction!=null)&&(S.bestPrediction=Math.max(p.bestPrediction||0,m.bestPrediction||0));const j={...u.daily,...g.daily};for(const L of Object.keys(j))j[L]=Math.max(u.daily?.[L]||0,g.daily?.[L]||0);const N=n.mergeLabs(u.lab,g.lab);return{...g,daily:j,lab:N,linuxLab:S,xp:5*Object.keys(S.earned).length}};const h=new Map;async function s(t,a){const o=e.kullanici.id+"/"+t,u=await _("/api/ilerleme/"+t,"PUT",{durum:a,base:h.get(o)});if(u.ok){const g=await d(u);g.guncelleme&&h.set(o,g.guncelleme)}return u}const f=t=>JSON.stringify(t,(a,o)=>o&&typeof o=="object"&&!Array.isArray(o)?Object.fromEntries(Object.entries(o).sort(([u],[g])=>u.localeCompare(g))):o),r=(t,a)=>Object.keys({...t,...a}),l=(t,a,o)=>Object.fromEntries(r(t,a).map(u=>[u,o(t?.[u],a?.[u],u)])),y=(t,a)=>Math.max(t||0,a||0);function O(t=[],a=[],o=500){return[...new Map([...t,...a].map(g=>[g.id||f(g),g])).values()].sort((g,p)=>String(g.date||"").localeCompare(String(p.date||""))||(g.at||0)-(p.at||0)||f(g).localeCompare(f(p))).slice(-o)}n.mergeLabs=(t,a)=>l(t,a,(o={},u={})=>{const g=(o.resetAt||0)>(u.resetAt||0)?o:u,p=(o.resetAt||0)===(u.resetAt||0);return{...g,adim:p?y(o.adim,u.adim):g.adim||0,bitti:!!(p?o.bitti||u.bitti:g.bitti),kazanildi:!!(o.kazanildi||u.kazanildi),...o.tarih||u.tarih?{tarih:[o.tarih,u.tarih].filter(Boolean).sort()[0]}:{}}}),n.mergeMat=function(t,a){const o=p=>p&&typeof p=="object"&&!Array.isArray(p)?p:{};t=o(t),a=o(a);const u={},g=(a.provaAn||0)>(t.provaAn||0)?a:t;for(const p of r(t,a)){if(p.startsWith("prova")){p in g&&(u[p]=g[p]);continue}const m=o(t[p]),S=o(a[p]);if(p==="takil"){u[p]=l(m,S,(j,N)=>(N?.n||0)>(j?.n||0)?N:j||N);continue}u[p]={adim:{...o(m.adim),...o(S.adim)},dogru:{...o(m.dogru),...o(S.dogru)}},(m.tekrar||S.tekrar)&&(u[p].tekrar=l(o(m.tekrar),o(S.tekrar),(j,N)=>(N?.n||0)>(j?.n||0)?N:j||N)),(m.puan!=null||S.puan!=null)&&(u[p].puan=y(m.puan,S.puan))}return u};const M=t=>{let a=null;try{a=JSON.parse(localStorage.getItem("quagen-mat")||"null")}catch{}return a&&Object.keys(a).length?{...t,mat:n.mergeMat(a,t?.mat)}:t};n.mergeProgress=function(t,a){const o=k(t,a);return o&&(t?.mat||a?.mat)?{...o,mat:n.mergeMat(t?.mat,a?.mat)}:o};function k(t,a){if(!t||!a)return t||a;if((t.updatedAt||0)>(a.updatedAt||0)&&([t,a]=[a,t]),(a.resetAt||0)!==(t.resetAt||0))return(a.resetAt||0)>(t.resetAt||0)?a:t;const o={...t,...a,xp:y(t.xp,a.xp),daily:l(t.daily,a.daily,y)};for(const u of["cards","badges","skills","code","placed"])(t[u]||a[u])&&(o[u]={...t[u],...a[u]});if(o.phases=l(t.phases,a.phases,(u={},g={})=>({...u,...g,viewed:!!(u.viewed||g.viewed),passed:{...u.passed,...g.passed},attempts:l(u.attempts,g.attempts,y),hintsUsed:{...u.hintsUsed,...g.hintsUsed},explain:{...u.explain,...g.explain}})),(t.lab||a.lab)&&(o.lab=n.mergeLabs(t.lab,a.lab)),t.study||a.study){const u=t.study||{},g=a.study||{},p=l(u.points,g.points,y),m=S=>Object.values(S||{}).reduce((j,N)=>j+N,0);o.xp=y((t.xp||0)-m(u.points),(a.xp||0)-m(g.points))+m(p),o.study={...u,...g,earned:{...u.earned,...g.earned},points:p,events:O(u.events,g.events),history:O(u.history,g.history,100)}}if(t.cFinal||a.cFinal){const u=t.cFinal||{},g=a.cFinal||{},p=o.cFinal={...u,...g,markAt:l(u.markAt,g.markAt,y),marks:l(u.marks,g.marks,(m,S,j)=>(u.markAt?.[j]||0)>(g.markAt?.[j]||0)?m:S??m),exams:l(u.exams,g.exams,(m,S)=>!m||!S?m||S:(m.started||0)!==(S.started||0)?(m.started||0)>(S.started||0)?m:S:m.finished?m:S.finished?S:{...m,...S,answers:{...m.answers,...S.answers}}),rounds:O(u.rounds,g.rounds,20),archive:O(u.archive,g.archive,30)};p.round&&p.rounds.some(m=>m.at===p.round.at)&&delete p.round,(u.lab||g.lab)&&(p.lab={...u.lab,...g.lab,...Object.fromEntries(["review","stars","notes","errors"].map(m=>[m,{...u.lab?.[m],...g.lab?.[m]}]))})}return o}const E=new Set,e={kullanici:null,portfoy:null,durum:"yerel",dinle(t){return E.add(t),()=>E.delete(t)},yay(){E.forEach(t=>{try{t(e)}catch{}})},cevrimdisi:!1,son:()=>{try{return n.bulut&&!localStorage.getItem("quagen-oturum")?null:x()||null}catch{return null}},async ben(){if(n.hesapYok)return e.kullanici=null,e.yay(),null;let t=!1;try{let a=0;const o=await Promise.race([_("/api/auth/ben"),new Promise((u,g)=>{a=setTimeout(()=>g(new Error("zaman aşımı")),6e3)})]).finally(()=>clearTimeout(a));if(o.ok){const u=await d(o);e.kullanici=u.kullanici,e.portfoy=u.portfoy||null}else e.kullanici=null,t=o.status===0||o.status>=500}catch{e.kullanici=null,t=!0}return e.kullanici?x(e.kullanici):t?e.kullanici=x():x(null),e.cevrimdisi=t&&!!e.kullanici,e.cevrimdisi&&(e.durum="cevrimdisi"),e.yay(),e.kullanici},async kayit(t){if(n.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const a=await _("/api/auth/kayit","POST",t),o=await d(a);if(!a.ok)throw Object.assign(new Error(o.error||"Kayıt başarısız."),{alanlar:o.alanlar||{},status:a.status});return e.kullanici=o.kullanici,e.yay(),o.kullanici},async giris(t){if(n.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const a=await _("/api/auth/giris","POST",t),o=await d(a);if(!a.ok)throw Object.assign(new Error(o.error||"Giriş başarısız."),{status:a.status});return e.kullanici=o.kullanici,e.yay(),o.kullanici},async cikis(){if(x(null),clearTimeout(e.zamanlayici),await e.esitle(),e.durum!=="esitlendi")return window.alert("İlerlemen henüz gönderilemedi. Kayıtların bu cihazda kaldı. Bağlantını kontrol edip çıkışı yeniden dene."),!1;try{if(!(await _("/api/auth/cikis","POST",{})).ok)throw new Error}catch{return window.alert("Çıkış yapılamadı. Tekrar dene."),!1}try{n.kayitlariSil(),localStorage.removeItem(v)}catch{}return e.kullanici=null,e.yay(),!0},async esitle(t=!0){if(!e.kullanici||e.cevrimdisi)return e.durum="cevrimdisi",!1;e.durum="esitleniyor",e.yay();let a=null;try{a=localStorage.getItem(v)}catch{}if(a&&a!==e.kullanici.id){n.store.replace({},{sessiz:!0});try{n.kayitlariSil()}catch{}}try{localStorage.setItem(v,e.kullanici.id)}catch{}try{const o=await _("/api/ilerleme");if(!o.ok)throw new Error;const u=(await d(o)).ilerleme||{};let g=!1;for(const p of n.paths){h.set(e.kullanici.id+"/"+p.id,u[p.id]?.guncelleme||0);const m=n.readLangState(p.id),S=u[p.id]&&u[p.id].durum;if(!m&&!S&&!(p.id==="js"&&M(null)))continue;const j=p.id==="linux"?n.mergeLinux(m,S):n.mergeProgress(p.id==="js"?M(m):m,S);if(j&&(f(j)!==f(m)&&(p.id===n.lang?(n.store.replace(j,{sessiz:!0}),g=!0):localStorage.setItem(p.key,JSON.stringify(j))),f(j)!==f(S))){const N=await s(p.id,j);if(t&&N.status===409)return e.esitle(!1);if(!N.ok)throw new Error("Kayıt bekliyor")}}return e.durum="esitlendi",e.yay(),g}catch{return e.durum="hata",e.yay(),!1}},zamanlayici:null,planla(){e.kullanici&&(clearTimeout(e.zamanlayici),e.durum="esitleniyor",e.yay(),e.zamanlayici=setTimeout(()=>e.yukleSimdi().catch(()=>{e.durum="hata",e.yay()}),n.lang==="linux"?350:1500))},async yukleSimdi(){if(!e.kullanici||!n.store)return;clearTimeout(e.zamanlayici),e.zamanlayici=null;let t;if(!h.has(e.kullanici.id+"/"+n.lang))return n.store.save({sessiz:!0}),e.esitle();try{if(t=await s(n.lang,n.store.state),t.status===409)return e.esitle()}catch{t={ok:!1,status:0}}!t.ok&&(t.status===0||t.status>=500)&&typeof navigator<"u"&&navigator.onLine===!1?(e.cevrimdisi=!0,e.durum="cevrimdisi"):(e.cevrimdisi=!1,e.durum=t.ok?"esitlendi":"hata",t.status===409&&window.KD_APP?.toast("Başka cihazda değişiklik var. Hesap merkezinden eşitle.")),e.yay()},async portfoyKaydet(t){const a=await _("/api/portfoy","PUT",t),o=await d(a);if(!a.ok)throw new Error(o.error||"Portföy kaydedilemedi.");return e.portfoy=o.portfoy,e.yay(),o.portfoy},verim(){const t={};for(const a of n.paths){const o=n.store&&a.id===n.lang?n.store.state:n.readLangState(a.id);o&&(t[a.id]=o)}return{tur:"quagen-verim",surum:1,tarih:new Date().toISOString(),hesap:e.kullanici||null,portfoy:e.portfoy||null,profil:n.readProfile(),ilerleme:t}},verimiYukle(t){const a=g=>!!g&&typeof g=="object"&&!Array.isArray(g);if(!a(t))throw new Error("Dosya okunamadı.");const o=t.tur==="quagen-verim"?t.ilerleme:"phases"in t?{[n.lang]:t}:null,u=a(o)?n.paths.filter(g=>a(o[g.id])&&a(o[g.id].phases)):[];if(!u.length)throw new Error("Bu dosyada QUAGEN ilerlemesi yok.");for(const g of u){const p=Object.assign({},o[g.id],{updatedAt:Date.now()});g.id===n.lang?n.store.replace(p):localStorage.setItem(g.key,JSON.stringify(p))}return u.map(g=>g.id)},async hesapSil(t){const a=await _("/api/hesap","DELETE",{parola:t}),o=await d(a);if(!a.ok)throw new Error(o.error||"Hesap silinemedi.");clearTimeout(e.zamanlayici),e.zamanlayici=null,e.portfoy=null;try{n.kayitlariSil(),localStorage.removeItem(v);for(const u of Object.keys(localStorage))/^(kd-|quagen-)/.test(u)&&localStorage.removeItem(u)}catch{}x(null),e.kullanici=null,e.yay()}};n.hesap=e,n.onSave=()=>e.planla();const c=()=>{if(e.kullanici&&e.durum==="esitleniyor"&&n.store)try{clearTimeout(e.zamanlayici);const t=JSON.stringify({durum:n.store.state,base:h.get(e.kullanici.id+"/"+n.lang)??0});fetch("/api/ilerleme/"+n.lang,{method:"PUT",keepalive:(typeof TextEncoder=="function"?new TextEncoder().encode(t).length:t.length)<=6e4,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:t}).then(async a=>{if(!a.ok)return;const o=await d(a);o.guncelleme&&e.kullanici&&h.set(e.kullanici.id+"/"+n.lang,o.guncelleme)}).catch(()=>{})}catch{}};let i=0;addEventListener("online",w);function w(){!e.kullanici||n.hesapYok||e.ben().then(t=>{if(t&&!e.cevrimdisi)return n.store.save({sessiz:!0}),e.esitle()}).catch(()=>{})}e.dinle(()=>{clearTimeout(i),e.cevrimdisi&&typeof navigator<"u"&&navigator.onLine&&(i=setTimeout(w,2e4),i&&i.unref&&i.unref())}),addEventListener("pagehide",c),addEventListener("visibilitychange",()=>{typeof document<"u"&&document.visibilityState==="hidden"&&c()})}(window.KD),function(n){const v=n.store,b=[.4872,1.4003,3.7145,13.8206,5.1618,1.2298,.8975,.031,1.6474,.1367,1.0461,2.1072,.0793,.3246,1.587,.2272,2.8755],x=-.5,d=19/81,_=.9,h=864e5,s=6e4,f={0:1,3:2,4:3,5:4},r=e=>Math.min(10,Math.max(1,e)),l=(e,c)=>Math.pow(1+d*e/c,x),y=e=>r(b[4]-(e-3)*b[5]),O=e=>Math.min(36500,Math.max(1,Math.round(e/d*(Math.pow(_,1/x)-1))));function M(e){if(!e||e.s!==void 0)return e;const c={s:null,d:null,last:null,due:e.due||Date.now(),reps:e.reps||0,lapses:0};return e.reps>0&&e.interval>0&&(c.s=e.interval,c.d=r(11-(e.ease-1.3)*5),c.last=c.due-e.interval*h),c}function k(e,c,i=Date.now()){const w=f[c]||3,t=Object.assign({},e);if(!t.s)t.s=b[w-1],t.d=y(w);else{const a=Math.max(0,(i-(t.last||i))/h),o=l(a,t.s);t.d=r(b[7]*y(3)+(1-b[7])*(t.d-b[6]*(w-3))),w===1?(t.s=Math.max(.1,b[11]*Math.pow(t.d,-b[12])*(Math.pow(t.s+1,b[13])-1)*Math.exp(b[14]*(1-o))),t.lapses=(t.lapses||0)+1):t.s=t.s*(Math.exp(b[8])*(11-t.d)*Math.pow(t.s,-b[9])*(Math.exp(b[10]*(1-o))-1)*(w===2?b[15]:1)*(w===4?b[16]:1)+1)}return t.reps=(t.reps||0)+1,t.last=i,t.due=w===1?i+10*s:i+O(t.s)*h,t}const E=e=>{const c=e/s;if(c<60)return Math.round(c)+" dk";const i=e/h;return i<30?Math.round(i)+" gün":i<365?Math.round(i/30)+" ay":(i/365).toFixed(1)+" yıl"};for(const e in v.state.cards)v.state.cards[e]=M(v.state.cards[e]);n.srs={enroll(e){let c=!1;e.forEach(i=>{v.state.cards[i]||(v.state.cards[i]={s:null,d:null,last:null,due:Date.now(),reps:0,lapses:0},c=!0)}),c&&v.save()},review(e,c){const i=k(M(v.state.cards[e])||{s:null,reps:0},c);return v.state.cards[e]=i,v.save(),i},preview(e){const c=M(v.state.cards[e])||{s:null},i=Date.now();return Object.fromEntries([0,3,4,5].map(w=>[w,E(k(c,w,i).due-i)]))},retrievability(e){const c=v.state.cards[e];return!c||!c.s||!c.last?null:l((Date.now()-c.last)/h,c.s)},due(e){const c=Date.now();return e.filter(i=>v.state.cards[i.id]&&v.state.cards[i.id].due<=c)},upcoming(e=7){const c=Array(e).fill(0),i=new Date;i.setHours(0,0,0,0);for(const w in v.state.cards){const t=Math.floor((v.state.cards[w].due-i)/h);t>=0&&t<e?c[t]++:t<0&&c[0]++}return c}}}(window.KD),function(n){const v=n.store,b={L0:.15,T:.12,S:.1,G:.2},x=d=>Math.min(.999,Math.max(.001,d));n.bkt={MASTERY:.95,get(d){const _=v.state.skills[d];return _??null},observe(d,_,h=1){let s=v.state.skills[d]==null?b.L0:x(v.state.skills[d]);const f=b.S,r=Math.min(.45,b.G+(1-h)*.25),l=_?s*(1-f)/(s*(1-f)+(1-s)*r):s*f/(s*f+(1-s)*(1-r));return s=l+(1-l)*b.T,v.state.skills[d]=x(Math.round(s*1e3)/1e3),v.save(),s},prior(d,_){v.state.skills[d]=Math.max(v.state.skills[d]||0,_),v.save()}},n.calib={record(d,_){v.state.calib.push({c:d,ok:!!_,t:Date.now()}),v.state.calib.length>400&&v.state.calib.shift(),v.save()},summary(){const d=v.state.calib;if(!d.length)return null;const _=d.reduce((r,l)=>r+Math.pow(l.c-(l.ok?1:0),2),0)/d.length,h=[.3,.6,.9].map(r=>{const l=d.filter(y=>y.c===r);return{c:r,n:l.length,rate:l.length?l.filter(y=>y.ok).length/l.length:null}}),s=d.reduce((r,l)=>r+l.c,0)/d.length,f=d.filter(r=>r.ok).length/d.length;return{n:d.length,brier:_,buckets:h,bias:s-f}}}}(window.KD),function(n){n.TABLO_SRC="console.table=function(v){if(v===null||typeof v!=='object')return console.log(v);var ks=Object.keys(v),bas=[],tek=false,nes=function(x){return x!==null&&typeof x==='object'},yaz=function(x){return x===undefined?'':typeof x==='string'?x:fmt(x)};ks.forEach(function(k){if(nes(v[k]))Object.keys(v[k]).forEach(function(s){if(bas.indexOf(s)<0)bas.push(s)});else tek=true});var l=[['(index)'].concat(bas,tek?['Values']:[])].concat(ks.map(function(k){return[k].concat(bas.map(function(s){return nes(v[k])?yaz(v[k][s]):''}),tek?[nes(v[k])?'':yaz(v[k])]:[])})),en=l[0].map(function(_,i){return Math.max.apply(null,l.map(function(r){return Array.from(r[i]).length}))}),cizgi=function(a,b,c){return a+en.map(function(n){return'─'.repeat(n+2)}).join(b)+c},s=l.map(function(r){return'│'+r.map(function(x,i){return' '+x+' '.repeat(en[i]-Array.from(x).length)+' '}).join('│')+'│'});s.splice(1,0,cizgi('├','┼','┤'));console.log([cizgi('┌','┬','┐')].concat(s,[cizgi('└','┴','┘')]).join(String.fromCharCode(10)))};";const v=`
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
};`;let b=null;n.run=function(x,d={}){return new Promise(_=>{b||(b=URL.createObjectURL(new Blob([v],{type:"text/javascript"})));const h=new Worker(b),s=[],f=d.timeout||3e3,r=setTimeout(()=>{h.terminate(),_({logs:s,timeout:!0,error:"Zaman aşımı: kod "+f/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"})},f);h.onmessage=l=>{const y=l.data;if(y.type==="log"){s.push(y),d.onLog&&d.onLog(y);return}clearTimeout(r),h.terminate(),_(Object.assign({logs:s},y))},h.onerror=l=>{l.preventDefault(),clearTimeout(r),h.terminate(),_({logs:s,error:l.message})},h.postMessage({code:x,fn:d.fn,tests:d.tests,wait:d.wait,mode:d.mode,setup:d.setup,db:d.db})})}}(window.KD),function(n){const v="body{margin:16px;font:15px/1.5 system-ui,-apple-system,sans-serif;color:#121110;background:#fff}",b=`{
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
  }`,x="https://unpkg.com/react@18.3.1/umd/react.development.js",d="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js",_="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js";let h=null;n.loadBabel=()=>h||(h=new Promise((e,c)=>{if(window.Babel)return e(window.Babel);const i=document.createElement("script");i.src=_,i.onload=()=>e(window.Babel),i.onerror=()=>{h=null,c(new Error("JSX derleyicisi yüklenemedi. İnternet bağlantını kontrol et."))},document.head.appendChild(i)})),n.compileJsx=async e=>{const c=await n.loadBabel(),i=e.replace(/^[ \t]*import\b[^\n]*$/gm,"").replace(/^([ \t]*)export\s+default\s+(?=(function|class)\b)/gm,"$1").replace(/^([ \t]*)export\s+default\s+[A-Za-z_$][\w$]*\s*;?[ \t]*$/gm,"").replace(/^([ \t]*)export\s+(?=(function|const|let|class)\b)/gm,"$1");try{return{code:c.transform(i,{presets:[["react",{runtime:"classic"}]],retainLines:!0,sourceType:"script",filename:"App.jsx"}).code}}catch(w){return{error:"SyntaxError: "+String(w.message||w).split(`
`)[0].replace(/^.*?App\.jsx:\s*/,"").replace(/\s*\(\d+:\d+\)\s*$/,""),line:w.loc?w.loc.line:null}}};const s=`<script>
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
</script>`,f=`<script>
try {
  var __r = document.getElementById("root");
  if (__r && !__r.hasChildNodes() && typeof App === "function") {
    var __root = ReactDOM.createRoot(__r);
    ReactDOM.flushSync(function () { __root.render(React.createElement(App)); });
  }
} catch (e) { window.__kdSend({ type: "error", error: (e && e.name ? e.name + ": " : "") + (e && e.message || e) }); }
</script>`,r="Zaman aşımı: döngü bitmiyor. Sonsuz döngü olabilir mi?",l='if(++window.__kdL>3e6)throw new Error("'+r+'");',y='(++window.__kdL>3e6&&(function(){throw new Error("'+r+'");})())',O=e=>String(e).replace(/\b(?:(?:for|while)\s*\(((?:[^()]|\([^()]*\))*)\)|do)\s*\{/g,c=>c+l).replace(/\bwhile\s*\(((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(c,i)=>`while((${y},(${i.trim()||"false"})))`).replace(/\bfor\s*\(([^;()]*);([^;()]*);((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(c,i,w,t)=>`for(${i};(${y},${w.trim()?"("+w+")":"true"});${t})`);n.guardLoop=O;const M=e=>String(e).replace(/<\/script/gi,"<\\/script");function k(e){return`<script>(function(){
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
var DB=${b};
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
var tests=${M(JSON.stringify(e||null))};
if(!tests){await window.__kdWait(400);send({type:"done"});return;}
var results=[];
for(var i=0;i<tests.length;i++){var t=tests[i];
  try{var v=(0,eval)(t.check);v=await v;results.push({label:t.label,pass:eq(v,t.expected),got:fmt(v),expected:fmt(t.expected)});}
  catch(err){results.push({label:t.label,pass:false,got:(err&&err.name)+": "+(err&&err.message),expected:fmt(t.expected),error:true});}
}
send({type:"done",results:results});
})();</script>`}n.runWeb=async function(e){let c=null;if(e.lang==="jsx"){try{c=await n.compileJsx(e.code)}catch(i){c={error:i.message}}if(c.error){if(e.host){const i=document.createElement("pre");i.className="preview-error",i.textContent=c.error+(c.line?`
(`+c.line+". satır)":""),e.host.replaceChildren(i)}return{logs:[{level:"error",text:c.error}],error:c.error,line:c.line}}}return new Promise(i=>{const w=Math.random().toString(36).slice(2);let t=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${v}</style>`,a="",o=0;e.lang==="css"?(t+=`<style>${e.code}</style>`,a=e.scaffold||""):e.lang==="html"?a=e.code:e.lang==="jsx"?a=e.scaffold||'<div id="root"></div>':a=e.scaffold||"",e.lang==="jsx"&&(t+=`<script src="${x}"></script><script src="${d}"></script>`);let u=t+k(w)+(e.lang==="jsx"?s:"")+`</head><body>
`+a+`
`;(e.lang==="js"||e.lang==="jsx")&&(u+=`<script>
`,o=u.split(`
`).length,u+=M(O(c?c.code:e.code))+`
</script>
`,e.lang==="jsx"&&(u+=f)),u+=E(e.tests)+"</body></html>";let g=e.host;g||(g=document.getElementById("kd-offscreen")||Object.assign(document.body.appendChild(document.createElement("div")),{id:"kd-offscreen"}),g.style.cssText="position:fixed;left:-10000px;top:0;width:800px;height:600px;");const p=document.createElement("iframe");p.setAttribute("sandbox","allow-scripts allow-forms"),p.title="Önizleme",p.className="preview-frame",g.replaceChildren(p);const m=[];let S=null,j=null,N=!1;const L=R=>{N||(N=!0,clearTimeout(z),removeEventListener("message",A),i(Object.assign({logs:m,error:S,line:j},R)))},A=R=>{const T=R.data;if(!(R.source!==p.contentWindow||!T||T.kdRun!==w)){if(T.type==="log"){m.push(T);return}if(T.type==="error"){m.push({level:"error",text:T.error}),S||(S=T.error,(e.lang==="js"||e.lang==="jsx")&&T.line>=o&&(j=T.line-o+1));return}T.type==="done"&&L({results:T.results})}},z=setTimeout(()=>L({timeout:!0,error:S||"Zaman aşımı: sayfa yanıt vermedi. Sonsuz döngü olabilir mi?"}),e.lang==="jsx"?9e3:5e3);addEventListener("message",A),p.srcdoc=u})}}(window.KD),function(n){const v=['#line 1 "quagen_on.h"',"#include <stdio.h>","#include <stdlib.h>","#include <string.h>","#include <stdbool.h>","#include <stdint.h>","#include <math.h>","#include <ctype.h>","#include <stdarg.h>","static long kd_ayrilan = 0;","static inline const char *kd_yaz(const char *b, ...) { static char m[400]; va_list a; va_start(a, b); vsnprintf(m, sizeof m, b, a); va_end(a); return m; }","#ifdef KD_TARAYICI","#define KD_BAS 16","#define KD_CANLI 0x51A6E7u","#define KD_OLU 0xDEADF0u",'static void kd_dur(const char *tur, void *p) { fprintf(stderr, "QUAGEN bellek denetimi: %s (%p)\\n", tur, p); abort(); }',"static void kd_kontrol(void *p) { unsigned char *b = (unsigned char *)p - KD_BAS; unsigned m = *(unsigned *)(b + 8);",'  if (m == KD_OLU) kd_dur("double-free: ayni bellek iki kez free edildi", p);','  if (m != KD_CANLI) kd_dur("bad-free: malloc ile alinmamis bir adres", p);','  size_t n = *(size_t *)b; for (int i = 0; i < 8; i++) if (b[KD_BAS + n + i] != 0xFD) kd_dur("heap-buffer-overflow: ayrilan blogun sonundan tasildi", p); }',"static void *kd_malloc(size_t n) { unsigned char *b = malloc(KD_BAS + n + 8); if (!b) return NULL;","  *(size_t *)b = n; *(unsigned *)(b + 8) = KD_CANLI; memset(b + KD_BAS, 0xBE, n); memset(b + KD_BAS + n, 0xFD, 8); kd_ayrilan++; return b + KD_BAS; }","static void *kd_calloc(size_t a, size_t c) { if (c && a > (size_t)-1 / c) return NULL; void *p = kd_malloc(a * c); if (p) memset(p, 0, a * c); return p; }","static void kd_free(void *p) { if (!p) return; kd_kontrol(p); unsigned char *b = (unsigned char *)p - KD_BAS;","  *(unsigned *)(b + 8) = KD_OLU; memset(p, 0xDD, *(size_t *)b); kd_ayrilan--; }","static void *kd_realloc(void *p, size_t n) { if (!p) return kd_malloc(n); kd_kontrol(p); size_t eski = *(size_t *)((unsigned char *)p - KD_BAS);","  void *q = kd_malloc(n); if (!q) return NULL; memcpy(q, p, eski < n ? eski : n); kd_free(p); return q; }","#else","static inline void *kd_malloc(size_t n) { void *p = malloc(n); if (p) kd_ayrilan++; return p; }","static inline void *kd_calloc(size_t a, size_t b) { void *p = calloc(a, b); if (p) kd_ayrilan++; return p; }","static inline void *kd_realloc(void *p, size_t n) { void *q = realloc(p, n); if (!p && q) kd_ayrilan++; return q; }","static inline void kd_free(void *p) { if (p) kd_ayrilan--; free(p); }","#endif","#define malloc kd_malloc","#define calloc kd_calloc","#define realloc kd_realloc","#define free kd_free",'#line 1 "main.c"'].join(`
`)+`
`,b={int:k=>`printf("\\n@@KD%d@@%d\\n", __i, (int)(${k}));`,long:k=>`printf("\\n@@KD%d@@%ld\\n", __i, (long)(${k}));`,size:k=>`printf("\\n@@KD%d@@%zu\\n", __i, (size_t)(${k}));`,double:k=>`printf("\\n@@KD%d@@%.9g\\n", __i, (double)(${k}));`,char:k=>`printf("\\n@@KD%d@@%c\\n", __i, (char)(${k}));`,bool:k=>`printf("\\n@@KD%d@@%d\\n", __i, (${k}) ? 1 : 0);`,str:k=>`{ const char *kd_s = (${k}); printf("\\n@@KD%d@@%s\\n", __i, kd_s ? kd_s : "(null)"); }`};b.yaz=k=>b.str(`kd_yaz(${k})`);function x(k){return`
#line 1 "quagen_test.c"
int main(void) {
  setvbuf(stdout, NULL, _IONBF, 0);
${k.map((e,c)=>e.expr?`  { int __i = ${c}; ${e.setup||""}
    ${b[e.type||"int"](e.expr)} }`:"").join(`
`)}
  return 0;
}
`}const d=(k,E)=>E==="str"?JSON.stringify(k):E==="char"?"'"+k+"'":String(k),_=k=>String(k).replace(/\r/g,"").split(`
`).map(E=>E.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,""),h=[[/heap-buffer-overflow/,"Ayrılan bellek bloğunun dışına erişildi: dizi sınırını aştın ya da metnin sonundaki '\\0' için yer ayırmadın."],[/stack-buffer-overflow/,"Yığındaki bir dizinin sınırı aşıldı: indeks 0 ile n − 1 arasında olmalı."],[/global-buffer-overflow/,"Global bir dizinin sınırı aşıldı."],[/heap-use-after-free/,"free edilmiş belleği kullandın. free'den sonra o işaretçiyle işin bitmiş olmalı."],[/double-free/,"Aynı bellek iki kez free edildi."],[/attempting free on address which was not malloc|bad-free/,"malloc ile alınmamış bir adres free edildi."],[/stack-overflow/,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/SEGV|segmentation|null pointer|address 0x0+\b/i,"Geçersiz bir adrese erişildi: NULL ya da başlatılmamış bir işaretçi kullanılıyor olabilir."],[/signed integer overflow/,"İşaretli tam sayı taştı: sonuç türün sınırını aştı. Daha geniş bir tür (long) gerekebilir."],[/division by zero/,"Sıfıra bölme yapıldı."],[/index .* out of bounds/,"Dizi indeksi sınırların dışında."],[/shift exponent/,"Geçersiz bit kaydırma miktarı."],[/load of null pointer|member access within null pointer/,"NULL işaretçi üzerinden okuma yapıldı."],[/memory access out of bounds/,"Belleğin geçersiz bir yerine erişildi: dizi sınırı dışı, NULL ya da başlatılmamış bir işaretçi olabilir."],[/call stack|Maximum call stack|stack exhausted/i,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/integer divide by zero|divide by zero/,"Sıfıra bölme yapıldı."],[/integer overflow/,"Tam sayı taşması (ya da INT_MIN / -1) oluştu."],[/\[wasm\] unreachable/,"Program tanımsız bir duruma ulaştı ve durduruldu: işaretli tam sayı taşması, dizi sınırı dışına erişim ya da abort() olabilir. Hata satırını bulmak için değişkenlerin değerlerini printf ile yazdır."]];function s(k){if(!k)return null;if(k.timedOut)return{text:"Program 4 saniyede bitmedi. Döngünün bitiş koşulunu ya da özyinelemenin temel durumunu kontrol et.",line:null};const E=k.stderr||"";if(!E&&k.exitCode===0)return null;const e=E.match(/main\.c:(\d+)/),c=e?Number(e[1]):null,i=h.find(([t])=>t.test(E)),w=(E.match(/SUMMARY: [^\n]+/)||E.match(/runtime error: [^\n]+/)||[""])[0];return i?{text:i[1]+(c?` (main.c, ${c}. satır)`:""),line:c,raw:w}:k.signal?{text:`Program ${k.signal} sinyaliyle sonlandı.`,line:c,raw:w}:k.exitCode!==0&&E?{text:"Program hata ile bitti.",line:c,raw:w||E.split(`
`)[0]}:null}n.explainCrash=s;function f(k){const E=String(k||"").split(`
`),e=E.find(w=>/main\.c:\d+:\d+: error/.test(w))||E.find(w=>/error/.test(w))||E[0]||"",c=e.match(/main\.c:(\d+):\d+: (?:fatal )?error: (.*)/),i=E.filter(w=>/main\.c:\d+:\d+: warning/.test(w));return{line:c?Number(c[1]):null,msg:c?c[2]:e,warnings:i}}n.cCompileInfo=f;let r=null;const l=()=>r||(r=fetch("/api/c/token",{cache:"no-store"}).then(k=>{if(!k.ok)throw new Error;return k.json()}).then(k=>k.token).catch(k=>{throw r=null,k})),y=(k,E)=>n.cTarayici?n.cTarayici.calistirHepsi(k,E):Promise.resolve({netError:"C derleyicisi yüklenemedi."});async function O(k,E){if(n.statik)return y(k,E);let e;try{e=await l()}catch{return y(k,E)}try{let c=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":e},body:JSON.stringify({code:k,runs:E})});c.status===403&&(r=null,e=await l(),c=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":e},body:JSON.stringify({code:k,runs:E})}));const i=await c.json();return c.ok?i:{netError:i.error||"C çalıştırıcı hata verdi ("+c.status+")."}}catch{return{netError:"C çalıştırıcıya ulaşılamadı. Sunucuyu node server.js ile başlattığından emin ol."}}}n.runC=async function(k,E={}){const e=E.mode||"fn",c=E.tests||null,i=[],w=/\bmain\s*\(/.test(k);let t,a;if(e==="stdout"||!c&&w)t=v+k,a=c?c.filter(m=>!m.codeMatch&&!m.codeNot).map(m=>({stdin:m.stdin||""})):[{stdin:E.stdin||""}];else{const m=c?c.filter(S=>S.expr):[];t=v+k+(c?x(m):`
int main(void) { return 0; }
`),a=[{stdin:""}]}const o=await O(t,a);if(o.netError)return{logs:i,error:o.netError};const u=f(o.compile&&o.compile.output);if(u.warnings.forEach(m=>i.push({level:"warn",text:m.replace(/^.*?main\.c:/,"main.c:")})),!o.compile.ok)return{logs:i,error:"Derleme hatası: "+u.msg,line:u.line,compileOutput:o.compile.output,compileError:!0};const g=m=>s(m);if(!c){const m=o.runs[0];m.stdout&&m.stdout.replace(/\n$/,"").split(`
`).forEach(j=>i.push({level:"log",text:j}));const S=g(m);return S?{logs:i,error:S.text+(S.raw?`
`+S.raw:""),line:S.line}:(!m.stdout&&!w&&i.push({level:"log",text:"Derleme başarılı"+(u.warnings.length?", uyarıları oku.":", uyarı yok.")+" Bu görevde main yok; kodunu testler çağırır."}),{logs:i})}const p=[];if(e==="stdout"){let m=0;for(const S of c){if(S.codeMatch||S.codeNot){p.push(M(S,k));continue}const j=o.runs[m++],N=g(j),L=_(j.stdout),A=_(S.stdout),z=!N&&(S.contains?L.includes(_(S.contains)):L===A);p.push({label:S.label,pass:z,got:N?N.text:JSON.stringify(L),expected:JSON.stringify(S.contains?"…"+_(S.contains)+"…":A),crash:N,line:N&&N.line})}}else{const m=o.runs[0],S={};String(m.stdout).replace(/@@KD(\d+)@@([^\n]*)/g,(A,z,R)=>(S[z]=R,A));const j=String(m.stdout).replace(/\n?@@KD\d+@@[^\n]*\n?/g,`
`).trim();j&&j.split(`
`).forEach(A=>i.push({level:"log",text:A}));const N=g(m);let L=0;for(const A of c){if(A.codeMatch||A.codeNot){p.push(M(A,k));continue}const z=String(L++);if(!(z in S)){p.push({label:A.label,pass:!1,got:N?N.text:"Bu teste gelinemedi.",expected:d(A.expected,A.type),crash:N,line:N&&N.line,error:!0});continue}const R=S[z];let T;A.type==="double"?T=Math.abs(parseFloat(R)-A.expected)<=1e-6*Math.max(1,Math.abs(A.expected)):A.type==="bool"?T=R===(A.expected?"1":"0"):T=R===String(A.expected);const C=A.type==="bool"?String(R==="1"):A.type==="str"?JSON.stringify(R):A.type==="char"?"'"+R+"'":R;p.push({label:A.label,pass:T,got:C,expected:d(A.expected,A.type)})}N&&i.push({level:"error",text:N.text+(N.raw?`
`+N.raw:"")})}return{logs:i,results:p,line:(p.find(m=>m.line)||{}).line}};function M(k,E){const e=E.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,""),c=k.codeMatch?new RegExp(k.codeMatch).test(e):!new RegExp(k.codeNot).test(e);return{label:k.label,pass:c,got:c?"uygun":k.codeMatch?"bulunamadı":"kullanılmış",expected:k.codeHint||(k.codeMatch?"kodda olmalı":"kullanılmamalı")}}}(window.KD),function(n){let v=null;n.tutor={async available(){if(v!==null)return v;if(n.hesapYok)return v=!1;try{const b=await fetch("/api/health",{cache:"no-store"});v=b.ok?!!(await b.json()).ai:!1}catch{v=!1}return v},dersBaglami(b){const x=(window.KD_CURRICULUM||[]).filter(r=>(r.language||"js")===(b?b.language||"js":n.lang));if(!x.length)return null;const d=window.KD_APP,_=b||d&&d.mastery&&x.find(r=>d.mastery(r)<.66)||x[d&&d.mastery?x.length-1:0],h=[];let s=0;for(const r of x.filter(l=>l.no<_.no).sort((l,y)=>y.no-l.no)){const l=(r.concepts||[]).join(", ");if(s+l.length+3>1e3)break;h.unshift(l),s+=l.length+3}const f=((window.KAM_DERSLER||{})[_.id]||[]).filter(r=>r[0]==="kod").pop();return{baslik:`Ders ${_.no}: ${_.title}`,hedef:_.goal,kavramlar:(_.concepts||[]).join(", "),ogretilenler:h.join(" | "),ornek:b?String(f?f[1]:_.example&&_.example.code||"").slice(0,900):""}},diagnose(b,x){const d=[],_=b.error||"";if(b.timeout?d.push("Kodun bitmedi. Döngünün koşulu bir gün yanlış oluyor mu? Sayaç değişkenini artırıyor musun?"):/SyntaxError/.test(_)?d.push("Söz dizimi hatası"+(b.line?" ("+b.line+". satır civarı)":"")+": parantez, süslü parantez ve tırnakların eşleştiğini kontrol et. Mesaj: "+_):_&&d.push("Kod çalışırken hata oluştu: "+_),x&&x.lang==="c"&&b.compileError){const y=String(b.error),O=/undeclared identifier|use of undeclared/.test(y)?"Tanımlanmamış bir isim kullanıyorsun: yazımı ve değişkenin hangi blokta tanımlandığını kontrol et.":/implicit declaration of function/.test(y)?"Derleyici bu fonksiyonu tanımıyor: ilgili #include eksik olabilir ya da fonksiyonu kullanmadan önce tanımlamadın.":/expected ';'/.test(y)?"Bir ifadenin sonunda noktalı virgül eksik.":/redefinition of 'main'|redefinition/.test(y)?"Aynı isim iki kez tanımlanmış. Bu görevde main yazmana gerek yok; testler kendi main'ini ekler.":/incompatible (pointer|integer)/.test(y)?"Tür uyuşmazlığı: işaretçi ile değeri karıştırıyor olabilirsin (& ve * kullanımını kontrol et).":/expression is not assignable/.test(y)?"Atanamayan bir şeye değer atıyorsun. Karşılaştırma için == kullanılır.":/expected expression|expected '\)'|expected '}'/.test(y)?"Söz dizimi hatası: parantez ve süslü parantezlerin eşleştiğini kontrol et.":null;O&&d.splice(0,d.length,O+" Derleyici: "+y)}const h=(b.results||[]).find(y=>y.crash);if(h)return d.push(h.crash.text+(h.crash.raw?" Sanitizer raporu: "+h.crash.raw.replace(/^SUMMARY: /,""):"")),d;const s=b.results||[];if(!s.length)return d;const f=s.filter(y=>!y.pass);if(!f.length)return d;const r=f[0];/no such (table|column)/.test(r.got)?d.push("Veritabanında böyle bir tablo ya da sütun yok: "+r.got.replace(/^SQL hatası: /,"")+". Şemaya bak ve yazımı kontrol et."):/syntax error/.test(r.got)?d.push("SQL söz dizimi hatası: "+r.got.replace(/^SQL hatası: /,"")+". Anahtar kelimelerin sırası SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT olmalı."):r.slow?d.push("Sonucun doğru ama yavaş: "+r.ms+" ms. İç içe döngü, döngü içinde includes/indexOf ya da gereksiz sıralama var mı? Set, Map veya iki işaretçiyle tek geçişe indirmeyi dene."):/bulunamadı/.test(r.got)?d.push("Fonksiyon adı tam olarak `"+x.fn+"` olmalı. Büyük/küçük harf ve Türkçe karakterlere dikkat."):/is not defined/.test(r.got)?d.push("Tanımlanmamış bir isim kullanıyorsun: "+r.got.replace(/^ReferenceError: /,"")+". Yazım hatası olabilir mi?"):/is not a function/.test(r.got)?d.push("Fonksiyon olmayan bir şeyi çağırıyorsun: "+r.got+". Metot adını doğru yazdın mı?"):/Cannot read prop/.test(r.got)?d.push("undefined/null bir değerin özelliğine erişiliyor. Bu değişken o anda ne içeriyor? console.log ile bak."):x&&x.lang==="py"&&r.got==="None"&&r.expected!=="None"?d.push("Fonksiyonun None döndürüyor. `return` yazmayı unuttun mu? print() ekrana yazar, return değeri geri verir; ikisi aynı şey değildir."):x&&x.lang==="py"&&r.error?d.push(r.got):r.got==="undefined"&&r.expected!=="undefined"?d.push("Fonksiyonun hiçbir şey döndürmüyor (undefined). `return` yazmayı unuttun mu? console.log ile return aynı şey değildir."):r.got==="NaN"?d.push("Sonuç NaN: bir sayıya undefined ya da metin karışıyor olabilir. Döngü sınırlarını ve boş girdiyi kontrol et."):r.got==="Promise {…}"&&d.push("Sonuç bir Promise. Değerine ulaşmak için await kullanmalısın.");let l=null;if(x&&x.lang==="sql")try{const y=JSON.parse(r.expected),O=JSON.parse(r.got);if(Array.isArray(y)&&Array.isArray(O)){const M=y[0]?y[0].length:0,k=O[0]?O[0].length:0;O.length!==y.length?l="Satır sayısı tutmuyor: "+y.length+" satır bekleniyor, sorgun "+O.length+" satır döndürdü. "+(O.length>y.length?"Süzme koşulun (WHERE/HAVING) eksik ya da fazla geniş olabilir.":"Koşulun fazla dar ya da JOIN türü yanlış olabilir."):k!==M?l="Sütun sayısı tutmuyor: "+M+" sütun bekleniyor, sorgun "+k+" sütun döndürdü. SELECT listesini kontrol et.":JSON.stringify(y.slice().sort())===JSON.stringify(O.slice().sort())?l="Satırlar doğru ama sıraları farklı. ORDER BY'ı kontrol et.":l="Satır ve sütun sayısı doğru ama değerler farklı. Sonuç tablosunu Konsol sekmesinde beklenenle karşılaştır."}}catch{}return l&&(d.not=l),d.push(s.length-f.length+"/"+s.length+" test geçti. "+(l?"İlk başarısız test ("+r.label+"): "+l:"İlk başarısız test: "+r.label+" → beklenen "+r.expected+", senin sonucun "+r.got+".")),d},async ask(b){const x=await fetch("/api/tutor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});if(!x.ok)throw new Error("Mentor şu an yanıt veremiyor ("+x.status+")");return(await x.json()).reply}}}(window.KD),function(n){const v=h=>String(h).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");n.esc=v;const b=/(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|of|in|new|async|await|try|catch|finally|throw|typeof|instanceof)\b|\b(true|false|null|undefined|NaN)\b|\b(\d+(?:\.\d+)?)\b/g;n.hl=h=>v(h).replace(b,(s,f,r,l,y,O)=>f?'<i class="t-c">'+f+"</i>":r?'<i class="t-s">'+r+"</i>":l?'<i class="t-k">'+l+"</i>":y?'<i class="t-l">'+y+"</i>":'<i class="t-n">'+O+"</i>");const x=/(&lt;!--.*?--&gt;)|(&lt;\/?[a-zA-Z][\w-]*)|("[^"]*")|(\s[a-zA-Z_:@-]+)(?==)|(\/?&gt;)/g;n.hlHtml=h=>v(h).replace(x,(s,f,r,l,y,O)=>f?'<i class="t-c">'+f+"</i>":r?'<i class="t-k">'+r+"</i>":l?'<i class="t-s">'+l+"</i>":y?'<i class="t-l">'+y+"</i>":'<i class="t-k">'+O+"</i>"),n.hlCss=h=>v(h).replace(/(\/\*.*?\*\/)|([\w-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|fr|rem|em|%|s)?\b)/g,(s,f,r,l)=>f?'<i class="t-c">'+f+"</i>":r?'<i class="t-l">'+r+"</i>":'<i class="t-n">'+l+"</i>"),n.hlDoc=(h,s)=>{if(s==="css")return h.split(`
`).map(n.hlCss);if(s==="sql")return h.split(`
`).map(n.hlSql);if(s==="c")return h.split(`
`).map(n.hlC);if(s==="jsx")return h.split(`
`).map(r=>n.hl(r).replace(/(&lt;\/?)([A-Za-z][\w.]*)/g,'$1<i class="t-tag">$2</i>').replace(/\/?&gt;/g,'<i class="t-tag">$&</i>'));if(s!=="html")return h.split(`
`).map(n.hl);let f="html";return h.split(`
`).map(r=>f==="html"&&/<script\b/i.test(r)&&!/<\/script>/i.test(r)?(f="js",n.hlHtml(r)):f==="html"&&/<style\b/i.test(r)&&!/<\/style>/i.test(r)?(f="css",n.hlHtml(r)):f!=="html"&&/<\/(script|style)>/i.test(r)?(f="html",n.hlHtml(r)):f==="js"?n.hl(r):f==="css"?n.hlCss(r):n.hlHtml(r))};const d=/(--.*$)|('(?:[^']|'')*')|\b(SELECT|FROM|WHERE|AND|OR|NOT|NULL|IS|IN|AS|ON|JOIN|LEFT|INNER|OUTER|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|ASC|DESC|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|PRIMARY|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|BEGIN|COMMIT|ROLLBACK|TRANSACTION|BETWEEN|LIKE|CASE|WHEN|THEN|ELSE|END|EXPLAIN|QUERY|PLAN|INTEGER|TEXT|REAL|DROP|ALTER|ADD|COLUMN|IF|EXISTS)\b|\b(\d+(?:\.\d+)?)\b/gi;n.hlSql=h=>v(h).replace(d,(s,f,r,l,y)=>f?'<i class="t-c">'+f+"</i>":r?'<i class="t-s">'+r+"</i>":l?'<i class="t-k">'+l+"</i>":'<i class="t-n">'+y+"</i>");const _=/(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(^\s*#\s*\w+.*$)|\b(int|long|short|char|double|float|void|unsigned|signed|const|static|struct|typedef|enum|union|return|if|else|for|while|do|switch|case|default|break|continue|sizeof|size_t|bool|true|false|NULL)\b|\b(\d+(?:\.\d+)?[uUlLfF]*)\b/g;n.hlC=h=>v(h).replace(_,(s,f,r,l,y,O)=>f?'<i class="t-c">'+f+"</i>":r?'<i class="t-s">'+r+"</i>":l?'<i class="t-l">'+l+"</i>":y?'<i class="t-k">'+y+"</i>":'<i class="t-n">'+O+"</i>"),n.degerYaz=(h,s)=>{if(h===void 0)return"";if(s!=="py")return JSON.stringify(h);const f=r=>r===null?"None":r===!0?"True":r===!1?"False":Array.isArray(r)?"["+r.map(f).join(", ")+"]":typeof r=="object"?"{"+Object.entries(r).map(([l,y])=>JSON.stringify(l)+": "+f(y)).join(", ")+"}":JSON.stringify(r);return f(h)},n.goster=h=>{if(!h||!h.isConnected)return;const s=h.getBoundingClientRect(),f=(window.visualViewport?visualViewport.height:innerHeight)-(innerWidth<=800?70:0),r=72,l=s.bottom>f-12||innerWidth<=800&&s.top>f*.6,y=s.top<r&&s.bottom<f*.4?s.top-r:l?s.top-Math.max(r,Math.min(f*.4,f-16-s.height)):0;(l?y>2:y<-2)&&scrollBy({top:y,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},n.md=h=>v(h).replace(/`` (.+?) ``/g,(s,f)=>"<code>"+f.replace(/`/g,"&#96;")+"</code>").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>")}(window.KD);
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