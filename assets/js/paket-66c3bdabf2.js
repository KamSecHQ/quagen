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
/* assets/js/kapi.js */
(function(){"use strict";const a=document.documentElement,n=()=>a.classList.remove("kapi-bekle"),o=()=>{const e=(location.pathname.split("/").pop()||"nextgen.html")+location.search+location.hash;location.replace("hesap.html?sonra="+encodeURIComponent(e)+"#giris")};window.KD_KAPI={durum:"bekliyor"};const t=()=>{const e=window.KD;if(!e||!e.hesap||e.hesapYok)return window.KD_KAPI.durum="acik",n();e.hesap.son&&e.hesap.son()&&n(),e.hesap.ben().then(i=>{if(e.hesapYok)return window.KD_KAPI.durum="acik",n();i?(window.KD_KAPI.durum="uye",n()):(window.KD_KAPI.durum="kapali",o())}).catch(()=>{window.KD_KAPI.durum="kapali",o()})};document.readyState!=="complete"?document.addEventListener("DOMContentLoaded",t):t()})();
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
/* assets/js/c-tarayici.js */
(function(x){const h="https://cdn.jsdelivr.net/npm/@yowasp/clang@22.0.0-git20542-10/gen/bundle.js",v=["-std=c11","-O0","-Wall","-Wextra","-Wno-unused-parameter","-fno-color-diagnostics","-fsanitize=undefined","-fsanitize-trap=undefined","-DKD_TARAYICI=1","-Wl,-z,stack-size=1048576","-lm"],_=`
import { runClang } from ${JSON.stringify(h)};
onmessage = async (e) => {
  const { id, kod, bayraklar } = e.data;
  const dec = new TextDecoder();
  let cikti = "";
  const yaz = (b) => { if (b) cikti += dec.decode(b, { stream: true }); };
  const ilerleme = (x) => postMessage({ id, tip: "ilerleme", done: x.doneLength, total: x.totalLength });
  try {
    const out = await runClang(["clang", ...bayraklar, "main.c", "-o", "program"], { "main.c": kod }, { stdout: yaz, stderr: yaz, fetchProgress: ilerleme });
    const wasm = out.program.slice();
    postMessage({ id, tip: "bitti", ok: true, cikti, wasm }, [wasm.buffer]);
  } catch (err) {
    if (err && typeof err.code === "number") postMessage({ id, tip: "bitti", ok: false, cikti });
    else postMessage({ id, tip: "bitti", hata: String((err && err.message) || err) });
  }
};`,U=`
onmessage = async (e) => {
  const { wasm, stdin, maxCikti } = e.data;
  const enc = new TextEncoder(), dec = new TextDecoder();
  const girdi = enc.encode(stdin || "");
  let gp = 0, out = "", err = "", kesildi = false, mem = null;
  const v = () => new DataView(mem.buffer), u8 = () => new Uint8Array(mem.buffer);
  class Cikis { constructor(c) { this.c = c; } }
  const W = {
    args_sizes_get(c, s) { v().setUint32(c, 1, true); v().setUint32(s, 8, true); return 0; },
    args_get(a, b) { v().setUint32(a, b, true); u8().set(enc.encode("program\\0"), b); return 0; },
    environ_sizes_get(c, s) { v().setUint32(c, 0, true); v().setUint32(s, 0, true); return 0; },
    environ_get() { return 0; },
    fd_write(fd, iovs, n, yazilan) {
      let t = 0; const d = v();
      for (let i = 0; i < n; i++) {
        const p = d.getUint32(iovs + i * 8, true), l = d.getUint32(iovs + i * 8 + 4, true);
        const s = dec.decode(u8().slice(p, p + l));
        if (fd === 1) out += s; else if (fd === 2) err += s; else return 8;
        t += l;
      }
      if (out.length + err.length > maxCikti) { kesildi = true; throw new Cikis(0); }
      d.setUint32(yazilan, t, true); return 0;
    },
    fd_read(fd, iovs, n, okunan) {
      if (fd !== 0) return 8;
      let t = 0; const d = v();
      for (let i = 0; i < n; i++) {
        const p = d.getUint32(iovs + i * 8, true), l = d.getUint32(iovs + i * 8 + 4, true);
        const k = Math.min(l, girdi.length - gp);
        u8().set(girdi.subarray(gp, gp + k), p); gp += k; t += k;
        if (k < l) break;
      }
      d.setUint32(okunan, t, true); return 0;
    },
    fd_fdstat_get(fd, st) {
      if (fd > 2) return 8;
      const d = v(); d.setUint8(st, 2); d.setUint16(st + 2, 0, true);
      d.setBigUint64(st + 8, 0xffffffffffffffffn, true); d.setBigUint64(st + 16, 0xffffffffffffffffn, true); return 0;
    },
    fd_fdstat_set_flags() { return 0; }, fd_close() { return 0; }, fd_seek() { return 70; }, fd_sync() { return 0; },
    fd_prestat_get() { return 8; }, fd_prestat_dir_name() { return 8; }, fd_filestat_get() { return 8; },
    path_open() { return 44; }, sched_yield() { return 0; }, poll_oneoff() { return 52; },
    proc_exit(c) { throw new Cikis(c); },
    clock_time_get(id, _p, t) { v().setBigUint64(t, BigInt(Math.round((id === 0 ? Date.now() : performance.now()) * 1e6)), true); return 0; },
    clock_res_get(_id, r) { v().setBigUint64(r, 1000n, true); return 0; },
    random_get(b, l) { const a = new Uint8Array(l); crypto.getRandomValues(a); u8().set(a, b); return 0; }
  };
  let kod = 0;
  try {
    const mod = await WebAssembly.compile(wasm);
    const imports = {};
    for (const imp of WebAssembly.Module.imports(mod)) {
      if (imp.kind !== "function") continue;
      imports[imp.module] = imports[imp.module] || {};
      imports[imp.module][imp.name] = (imp.module === "wasi_snapshot_preview1" && W[imp.name]) || (() => 52);
    }
    const inst = await WebAssembly.instantiate(mod, imports);
    mem = inst.exports.memory;
    try { inst.exports._start(); } catch (x) { if (x instanceof Cikis) kod = x.c; else throw x; }
    postMessage({ stdout: out, stderr: err, exitCode: kod, truncated: kesildi });
  } catch (x) {
    postMessage({ stdout: out, stderr: err + (err && !err.endsWith("\\n") ? "\\n" : "") + "[wasm] " + ((x && x.message) || x), exitCode: 134, trap: String((x && x.message) || x) });
  }
};`;let s=null,f=null,m=null,C=0;const d=new Map,u=new Set,l={yuklendi:!1,done:0,total:0},p=()=>u.forEach(e=>{try{e(l)}catch{}});function g(){return s||(f=f||URL.createObjectURL(new Blob([_],{type:"text/javascript"})),s=new Worker(f,{type:"module"}),s.onmessage=e=>{const r=e.data,t=d.get(r.id);if(r.tip==="ilerleme"){l.done=r.done,l.total=r.total,p();return}l.yuklendi||(l.yuklendi=!0,p()),t&&(d.delete(r.id),t(r))},s.onerror=e=>{e.preventDefault&&e.preventDefault();for(const[r,t]of d)d.delete(r),t({hata:"C derleyicisi yüklenemedi ("+(e.message||"ağ hatası")+"). İnternet bağlantını kontrol edip tekrar dene."});s.terminate(),s=null},s)}function y(e){return new Promise(r=>{const t=++C,a=setTimeout(()=>{d.has(t)&&(d.delete(t),r({hata:"C derleyicisi zamanında yanıt vermedi. Bağlantı yavaşsa birkaç saniye sonra tekrar dene."}))},l.yuklendi?3e4:24e4);d.set(t,i=>{clearTimeout(a),r(i)}),g().postMessage({id:t,kod:e,bayraklar:v})})}function k(e,r,t=4e3){return new Promise(a=>{m=m||URL.createObjectURL(new Blob([U],{type:"text/javascript"}));const i=new Worker(m),c=o=>{clearTimeout(M),i.terminate(),a(o)},M=setTimeout(()=>c({stdout:"",stderr:"",exitCode:null,timedOut:!0}),t);i.onmessage=o=>c(o.data),i.onerror=o=>{o.preventDefault&&o.preventDefault(),c({stdout:"",stderr:"[wasm] "+(o.message||"çalıştırma hatası"),exitCode:134,trap:o.message})};const w=e.slice();i.postMessage({wasm:w,stdin:r,maxCikti:64e3},[w.buffer])})}function b(e){return String(e).split(/("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\/\*[\s\S]*?\*\/|\/\/[^\n]*)/).map((t,a)=>a%2===1?t[0]==='"'?t.replace(/%([-+ #0]*\d*(?:\.\d+)?)l(?!l)([diouxX])/g,"%$1ll$2"):t:t.replace(/\b(long\s+long|long\s+double)\b|\blong\b/g,(i,c)=>c?i:"long long")).join("")}async function z(e,r){const t=await y(b(e));if(t.hata)return{netError:t.hata};if(!t.ok)return{ok:!1,compile:{ok:!1,output:t.cikti.trim()}};const a=[];for(const i of r)a.push(await k(t.wasm,i.stdin||""));return{ok:!0,compile:{ok:!0,output:t.cikti.trim()},runs:a,tarayici:!0}}let n=null;u.add(e=>{if(!(typeof document>"u")){if(e.yuklendi){n&&(n.style.opacity="0",setTimeout(()=>n&&n.remove(),400),n=null);return}e.total&&(n||(n=document.createElement("div"),n.setAttribute("role","status"),n.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;padding:12px 16px;border-radius:14px;background:var(--surface,#fff);color:var(--ink,#13213a);border:1px solid var(--rule,#dfe3ea);box-shadow:0 12px 32px rgba(0,0,0,.18);font:600 14px/1.4 var(--sans,system-ui);min-width:280px;transition:opacity .3s",n.innerHTML='<div>C derleyicisi hazırlanıyor <span style="font-weight:500;opacity:.7">· yalnızca ilk sefer</span></div><div style="margin-top:8px;height:6px;border-radius:9px;background:var(--sunken,#eceff3);overflow:hidden"><i style="display:block;height:100%;width:0;background:var(--pass,#11805b);transition:width .2s"></i></div>',document.body.append(n)),n.querySelector("i").style.width=Math.round(e.done/e.total*100)+"%")}}),x.cTarayici={derle:y,calistir:k,calistirHepsi:z,lp64:b,durum:l,dinle(e){return u.add(e),()=>u.delete(e)},hazirla(){g()}}})(window.KD);
;
/* assets/js/rehber-veri.js */
(function(){const a=(e,...i)=>String.raw(e,...i).replace(/^\n/,"").replace(/\s+$/,"").replace(/#\{/g,"${"),r={js:{ad:"JavaScript",kisa:"JS",renk:"#f7df1e"},py:{ad:"Python",kisa:"Py",renk:"#4b8bbe"},c:{ad:"C",kisa:"C",renk:"#a8b9cc"},sql:{ad:"SQL",kisa:"SQL",renk:"#e38c00"},html:{ad:"HTML",kisa:"HTML",renk:"#e34c26"},css:{ad:"CSS",kisa:"CSS",renk:"#2965f1"}},n=a`
CREATE TABLE ogrenciler (id INTEGER PRIMARY KEY, ad TEXT, sehir TEXT, puan INTEGER);
INSERT INTO ogrenciler (ad, sehir, puan) VALUES ('Ada', 'İzmir', 90), ('Can', 'Ankara', 72), ('Ece', 'İzmir', 85), ('Bora', 'Van', 78), ('Deniz', 'Ankara', NULL);
CREATE TABLE kurslar (id INTEGER PRIMARY KEY, ad TEXT);
INSERT INTO kurslar (ad) VALUES ('JavaScript'), ('Python'), ('C');
CREATE TABLE kayitlar (ogrenci_id INTEGER, kurs_id INTEGER);
INSERT INTO kayitlar VALUES (1, 1), (1, 2), (2, 2), (3, 3), (4, 1);
`,l=["Metin","Sayılar","Listeler ve diziler","Sözlük ve nesne","Kontrol akışı","Fonksiyonlar","Değişkenler ve türler","Hatalar","Girdi ve çıktı","Nesne yönelimli","Zaman ve veri biçimleri","Bellek","Web sayfası (HTML)","Görünüm (CSS)","Sayfa etkileşimi (DOM)","Veritabanı (SQL)"],t=[{id:"buyuk-harf",baslik:"Metni büyük harfe çevirmek",kategori:"Metin",niyet:["büyük harf","büyük harfe çevir","harfleri büyüt","hepsini büyük yap","uppercase","majuskül","capslock","büyük harfli yazmak"],diller:{js:{ad:"toUpperCase()",sozdizimi:`metin.toUpperCase()
metin.toLocaleUpperCase("tr")`,aciklama:'Metnin tüm harflerini büyük harfe çevrilmiş **yeni** bir metin döndürür; orijinal metin değişmez. Türkçe metinlerde `i → İ` dönüşümü için `toLocaleUpperCase("tr")` kullan.',ornek:a`
const sehir = "izmir";
console.log(sehir.toUpperCase());              // IZMIR (Türkçe değil)
console.log(sehir.toLocaleUpperCase("tr"));    // İZMİR
console.log(sehir);                            // izmir: değişmedi`,not:"Metinler değiştirilemez: `s.toUpperCase()` tek başına bir şey yapmaz, sonucu bir değişkene ata."},py:{ad:"str.upper()",sozdizimi:"metin.upper()",aciklama:"Tüm harfleri büyük olan yeni bir metin döndürür. Yalnızca baş harfi büyütmek için `capitalize()`, her kelimenin baş harfi için `title()`.",ornek:a`
ad = "ada lovelace"
print(ad.upper())        # ADA LOVELACE
print(ad.capitalize())   # Ada lovelace
print(ad.title())        # Ada Lovelace
print("ı".upper(), "i".upper())  # I I  (Türkçe İ değil)`,not:`Python'un upper() fonksiyonu Türkçe kurallarını bilmez: "i".upper() → "I". Türkçe için önce "i" → "İ" değiştirmesi yapılır: s.replace("i", "İ").upper().`},c:{ad:"toupper()",sozdizimi:`#include <ctype.h>
int toupper(int c);`,aciklama:"Tek bir karakteri büyük harfe çevirir. Bütün bir metni çevirmek için karakter karakter döngü kurulur. Yalnızca İngilizce harflerde çalışır.",ornek:a`
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[] = "merhaba quagen";
    for (int i = 0; s[i]; i++)
        s[i] = (char)toupper((unsigned char)s[i]);
    printf("%s\n", s);
    return 0;
}`,not:"char'ı unsigned char'a dönüştürerek ver; negatif değerler tanımsız davranıştır."},sql:{ad:"UPPER()",sozdizimi:"UPPER(sütun)",aciklama:'Sorgu sonucunda metni büyük harfle döndürür; tablodaki veri değişmez. Büyük ve küçük harf karışık yazılmış kayıtları karşılaştırırken işe yarar: iki tarafı da büyütürsen "ada" ile "Ada" eşit sayılır.',ornek:a`
SELECT ad, UPPER(sehir) AS sehir FROM ogrenciler;`},css:{ad:"text-transform: uppercase",sozdizimi:"seçici { text-transform: uppercase; }",aciklama:'Metni yalnızca **görünüşte** büyük harfle gösterir; HTML\'deki metin değişmez (kopyalayınca orijinali gelir). `lang="tr"` verilirse Türkçe kurallar uygulanır.',ornek:a`
<p lang="tr" style="text-transform: uppercase">istanbul, iğdır, izmir</p>
<p style="text-transform: capitalize">her kelimenin baş harfi</p>`,tur:"html"}}},{id:"kucuk-harf",baslik:"Metni küçük harfe çevirmek",kategori:"Metin",niyet:["küçük harf","küçük harfe çevir","harfleri küçült","lowercase","büyük küçük harf duyarsız karşılaştır"],diller:{js:{ad:"toLowerCase()",sozdizimi:`metin.toLowerCase()
metin.toLocaleLowerCase("tr")`,aciklama:"Tüm harfleri küçük olan yeni bir metin döndürür. Büyük/küçük harf duyarsız karşılaştırma için iki tarafı da küçültürsün.",ornek:a`
const giris = "QuAgEn";
console.log(giris.toLowerCase());                 // quagen
console.log("IŞIK".toLocaleLowerCase("tr"));       // ışık
console.log("Ada".toLowerCase() === "ADA".toLowerCase()); // true`},py:{ad:"str.lower()",sozdizimi:`metin.lower()
metin.casefold()`,aciklama:"Küçük harfli yeni metin döndürür. Dil bağımsız karşılaştırma için daha güçlü olan `casefold()` da vardır.",ornek:a`
print("QuAgEn".lower())                 # quagen
print("Ada".lower() == "ADA".lower())   # True`},c:{ad:"tolower()",sozdizimi:`#include <ctype.h>
int tolower(int c);`,aciklama:`Tek bir karakteri küçük harfe çevirir; metin için döngü kurulur. C'de metin, yan yana duran harflerdir; hazır "hepsini küçült" komutu yoktur. Bu yüzden baştan sona gidip her harfi tek tek çevirirsin.`,ornek:a`
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[] = "QUAGEN";
    for (char *p = s; *p; p++) *p = (char)tolower((unsigned char)*p);
    printf("%s\n", s);
    return 0;
}`},sql:{ad:"LOWER()",sozdizimi:"LOWER(sütun)",aciklama:"Metni küçük harfle döndürür. Büyük/küçük harf duyarsız arama için sık kullanılır.",ornek:a`
SELECT ad FROM ogrenciler WHERE LOWER(ad) = 'ada';`}}},{id:"metin-uzunlugu",baslik:"Metnin uzunluğunu bulmak",kategori:"Metin",niyet:["metin uzunluğu","kaç karakter","karakter sayısı","harf sayısı","length","uzunluk"],diller:{js:{ad:"length",sozdizimi:"metin.length",aciklama:"Metindeki UTF-16 kod birimi sayısını verir. Fonksiyon değil özelliktir: parantez yazılmaz.",ornek:a`
console.log("QUAGEN".length);   // 6
console.log("".length);         // 0
console.log([..."😀"].length, "😀".length); // 1 2  (emoji iki birim)`},py:{ad:"len()",sozdizimi:"len(metin)",aciklama:"Metindeki karakter sayısını verir. Aynı fonksiyon listelerde, sözlüklerde ve kümelerde de çalışır.",ornek:a`
print(len("QUAGEN"))   # 6
print(len(""))         # 0
print(len("çğış"))     # 4`},c:{ad:"strlen()",sozdizimi:`#include <string.h>
size_t strlen(const char *s);`,aciklama:"Sondaki '\\0' karakterine kadar olan bayt sayısını verir. Türkçe karakterler UTF-8'de 2 bayt olduğu için harf sayısından büyük çıkabilir.",ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    printf("%zu\n", strlen("QUAGEN"));  /* 6 */
    printf("%zu\n", strlen("ç"));       /* 2: UTF-8'de iki bayt */
    return 0;
}`,not:"strlen her çağrıda metni baştan sayar (O(n)). Döngü koşulunda tekrar tekrar çağırma."},sql:{ad:"LENGTH()",sozdizimi:"LENGTH(sütun)",aciklama:'Metnin karakter sayısını döndürür. Boşluklar da sayılır: "Ada Can" 7 karakterdir.',ornek:a`
SELECT ad, LENGTH(ad) AS uzunluk FROM ogrenciler ORDER BY uzunluk DESC;`}}},{id:"metin-bolme",baslik:"Metni parçalara bölmek",kategori:"Metin",niyet:["metni böl","virgülden ayır","kelimelere ayır","split","parçala","ayraçla ayırmak","boşluktan bölmek","satırlara ayır"],diller:{js:{ad:"split()",sozdizimi:"metin.split(ayraç, sınır?)",aciklama:"Metni ayraçtan böler ve bir dizi döndürür. Ayraç düzenli ifade de olabilir.",ornek:a`
console.log("elma,armut,muz".split(","));        // ["elma", "armut", "muz"]
console.log("  çok   boşluk ".trim().split(/\s+/)); // ["çok", "boşluk"]
console.log("abc".split(""));                    // ["a", "b", "c"]`},py:{ad:"str.split()",sozdizimi:"metin.split(ayraç=None, maxsplit=-1)",aciklama:"Ayraçtan böler, liste döndürür. Ayraç verilmezse tüm boşluk türlerinden böler ve boş parçaları atar.",ornek:a`
print("elma,armut,muz".split(","))     # ['elma', 'armut', 'muz']
print("  çok   boşluk ".split())       # ['çok', 'boşluk']
print("a=b=c".split("=", 1))           # ['a', 'b=c']
print("satır1\nsatır2".splitlines())   # ['satır1', 'satır2']`},c:{ad:"strtok()",sozdizimi:`#include <string.h>
char *strtok(char *s, const char *ayraclar);`,aciklama:"Metni ayraçlardan böler; ilk çağrıda metni, sonrakilerde NULL verirsin. Metni yerinde değiştirir (ayraçlara '\\0' yazar).",ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    char s[] = "elma,armut,muz";
    for (char *p = strtok(s, ","); p; p = strtok(NULL, ","))
        printf("[%s]\n", p);
    return 0;
}`,not:'strtok sabit metinlerde ("..." literal) çalışmaz, çünkü onları değiştirir; char dizisi kullan.'}}},{id:"metin-birlestirme",baslik:"Metinleri birleştirmek",kategori:"Metin",niyet:["metin birleştir","yan yana ekle","listeyi metne çevir","join","concat","string birleştirme","virgülle birleştir"],diller:{js:{ad:"join() / + / şablon metni",sozdizimi:"dizi.join(ayraç)\na + b\n`${a} ${b}`",aciklama:"İki metni + ile ya da şablon metniyle (ters tırnak) birleştirirsin. Bir dizinin elemanlarını aralarına ayraç koyarak birleştirmek için join.",ornek:'const ad = "Ada", soyad = "Lovelace";\nconsole.log(ad + " " + soyad);\nconsole.log(`${ad} ${soyad}`);\nconsole.log(["kod", "yaz", "öğren"].join(" → "));'},py:{ad:"str.join() / + / f-string",sozdizimi:`ayraç.join(liste)
a + b
f"{a} {b}"`,aciklama:"join bir listedeki metinleri birleştirir; liste elemanları metin olmalıdır. Döngü içinde += ile birleştirmek yavaştır; parçaları listede toplayıp en sonda join et.",ornek:a`
ad, soyad = "Ada", "Lovelace"
print(ad + " " + soyad)
print(f"{ad} {soyad}")
print(" → ".join(["kod", "yaz", "öğren"]))
print(", ".join(str(n) for n in [1, 2, 3]))`},c:{ad:"snprintf() / strcat()",sozdizimi:'snprintf(hedef, boyut, "%s %s", a, b);',aciklama:"En güvenli yol snprintf: hedef tamponun boyutunu verir, taşmayı önler. strcat hedefin yeterince büyük olduğunu varsayar.",ornek:a`
#include <stdio.h>

int main(void) {
    char tam[32];
    snprintf(tam, sizeof tam, "%s %s", "Ada", "Lovelace");
    printf("%s\n", tam);
    return 0;
}`},sql:{ad:"|| işleci",sozdizimi:"a || ' ' || b",aciklama:"SQLite'ta metinler || ile birleştirilir (bazı veritabanlarında CONCAT()). Sütunların arasına boşluk kendiliğinden gelmez; istiyorsan ' ' diye ayrıca eklersin. Parçalardan biri NULL ise sonuç da NULL olur.",ornek:a`
SELECT ad || ' (' || sehir || ')' AS etiket FROM ogrenciler;`}}},{id:"bosluk-temizleme",baslik:"Baştaki ve sondaki boşlukları silmek",kategori:"Metin",niyet:["boşlukları sil","boşluk temizle","trim","strip","kenar boşluk","satır sonunu sil"],diller:{js:{ad:"trim()",sozdizimi:`metin.trim()
metin.trimStart()
metin.trimEnd()`,aciklama:"Baştaki ve sondaki boşluk, sekme ve satır sonlarını silinmiş yeni metin döndürür. Aradaki boşluklara dokunmaz.",ornek:a`
const giris = "   ada@quagen.dev \n";
console.log("[" + giris.trim() + "]");`},py:{ad:"str.strip()",sozdizimi:"metin.strip(karakterler=None)",aciklama:"Baştaki ve sondaki boşlukları (ya da verilen karakterleri) siler. lstrip yalnızca baştan, rstrip yalnızca sondan.",ornek:a`
print("[" + "   ada \n".strip() + "]")
print("...quagen!!".strip(".!"))   # quagen`},sql:{ad:"TRIM()",sozdizimi:"TRIM(sütun)",aciklama:'Baştaki ve sondaki boşlukları siler. Kelimelerin arasındaki boşluğa dokunmaz. Formdan gelen " Ada " ile "Ada" eşit sayılmadığı için karşılaştırmadan önce temizlenir.',ornek:a`
SELECT '[' || TRIM('   Ada  ') || ']' AS temiz;`}}},{id:"alt-metin-arama",baslik:"Metinde bir şey geçiyor mu?",kategori:"Metin",niyet:["metinde ara","içeriyor mu","geçiyor mu","kelime var mı","includes","contains","indexof","find","alt metin bul"],diller:{js:{ad:"includes() / indexOf()",sozdizimi:`metin.includes(aranan)
metin.indexOf(aranan)`,aciklama:"includes true/false döndürür. indexOf ilk geçtiği konumu, yoksa -1 döndürür.",ornek:a`
const s = "kod yazarak öğren";
console.log(s.includes("yaz"));   // true
console.log(s.indexOf("öğren"));   // 12
console.log(s.indexOf("python"));  // -1`},py:{ad:"in / str.find()",sozdizimi:`aranan in metin
metin.find(aranan)
metin.count(aranan)`,aciklama:"in True/False verir. find konumu, yoksa -1 döndürür (index ise yoksa hata fırlatır). count kaç kez geçtiğini sayar.",ornek:a`
s = "kod yazarak öğren"
print("yaz" in s)        # True
print(s.find("öğren"))   # 12
print(s.count("a"))      # 3`},c:{ad:"strstr()",sozdizimi:`#include <string.h>
char *strstr(const char *metin, const char *aranan);`,aciklama:"Aranan metnin ilk geçtiği yerin adresini, yoksa NULL döndürür. Konum için adresten metnin başını çıkar.",ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    const char *s = "kod yazarak ogren";
    const char *p = strstr(s, "yaz");
    if (p) printf("bulundu, konum %ld\n", (long)(p - s));
    return 0;
}`},sql:{ad:"LIKE / INSTR()",sozdizimi:"sütun LIKE '%aranan%'",aciklama:`LIKE'ta % herhangi sayıda karakter, _ tek karakter demektir. Yani 'A%' A ile başlayanları, '%a' a ile bitenleri, '%an%' içinde "an" geçenleri bulur. INSTR ise parçanın kaçıncı karakterde başladığını söyler; yoksa 0 verir.`,ornek:a`
SELECT ad FROM ogrenciler WHERE ad LIKE '%e%';`}}},{id:"metin-degistirme",baslik:"Metindeki bir parçayı değiştirmek",kategori:"Metin",niyet:["metin değiştir","kelimeyi değiştir","replace","bul ve değiştir","karakteri sil","yerine koy"],diller:{js:{ad:"replaceAll() / replace()",sozdizimi:`metin.replaceAll(eski, yeni)
metin.replace(/kalıp/g, yeni)`,aciklama:"replace yalnızca İLK eşleşmeyi değiştirir (g bayraklı düzenli ifade hariç). Hepsini değiştirmek için replaceAll.",ornek:a`
const s = "a-b-c";
console.log(s.replace("-", "+"));     // a+b-c
console.log(s.replaceAll("-", "+"));  // a+b+c
console.log("0532 123 45 67".replace(/\s/g, "")); // 05321234567`},py:{ad:"str.replace()",sozdizimi:"metin.replace(eski, yeni, sayi=-1)",aciklama:"Varsayılan olarak TÜM eşleşmeleri değiştirir. Kalıplar için re.sub.",ornek:a`
print("a-b-c".replace("-", "+"))      # a+b+c
print("a-b-c".replace("-", "+", 1))   # a+b-c
import re
print(re.sub(r"\s", "", "0532 123 45 67"))`},sql:{ad:"REPLACE()",sozdizimi:"REPLACE(sütun, eski, yeni)",aciklama:"Metinde aradığın parçanın geçtiği her yeri yenisiyle değiştirir ve sonucu gösterir. Tablodaki kayıt aynı kalır; kalıcı olması için UPDATE yazman gerekir.",ornek:a`
SELECT REPLACE(sehir, 'İzmir', 'IZMIR') FROM ogrenciler;`}}},{id:"alt-metin",baslik:"Metnin bir bölümünü almak",kategori:"Metin",niyet:["metnin bir kısmı","ilk 3 harf","son karakter","substring","slice","dilim","metni kes","kırp"],diller:{js:{ad:"slice() / at()",sozdizimi:`metin.slice(baş, son?)
metin.at(-1)`,aciklama:"slice başlangıçtan bitişe kadar (bitiş hariç) olan bölümü verir. Negatif sayılar sondan sayar.",ornek:a`
const s = "QUAGEN";
console.log(s.slice(0, 3));  // QUA
console.log(s.slice(-2));    // EN
console.log(s.at(-1));       // N`},py:{ad:"dilimleme [baş:son:adım]",sozdizimi:`metin[baş:son]
metin[-1]
metin[::-1]`,aciklama:"Köşeli parantezle dilimlenir; son hariçtir. Sınırların dışına taşan dilim hata vermez.",ornek:a`
s = "QUAGEN"
print(s[0:3])   # QUA
print(s[-2:])   # EN
print(s[::2])   # QAE
print(s[:100])  # QUAGEN`},sql:{ad:"SUBSTR()",sozdizimi:"SUBSTR(sütun, başlangıç, uzunluk)",aciklama:"Metnin içinden bir parça alır: nereden başlayacağını ve kaç karakter alacağını söylersin. SQL'de ilk harfin konumu 1'dir; JavaScript ve Python'daki gibi 0 değil.",ornek:a`
SELECT ad, SUBSTR(ad, 1, 2) AS ilk_iki FROM ogrenciler;`}}},{id:"metin-ters",baslik:"Metni tersine çevirmek",kategori:"Metin",niyet:["metni ters çevir","tersten yaz","reverse string","palindrom","tersine"],diller:{js:{ad:'[...s].reverse().join("")',sozdizimi:'[...metin].reverse().join("")',aciklama:'Metinlerin reverse metodu yoktur: önce karakter dizisine yayılır, ters çevrilir, birleştirilir. Adım adım: [...s] metni harflerine ayırır, reverse() harflerin sırasını çevirir, join("") aralarına bir şey koymadan yeniden tek metin yapar.',ornek:a`
const s = "quagen";
console.log([...s].reverse().join(""));  // negauq`},py:{ad:"s[::-1]",sozdizimi:"metin[::-1]",aciklama:"Adımı -1 olan dilim metni tersine çevirir. Dilim [başlangıç:bitiş:adım] diye okunur. Başlangıç ve bitiş boşsa metnin tamamı alınır; adım -1 olunca sondan başa birer birer gidilir.",ornek:a`
s = "quagen"
print(s[::-1])               # negauq
print(s == s[::-1])          # False: tersinden aynı okunmuyor`},c:{ad:"iki işaretçiyle yerinde",sozdizimi:"takas(s[i], s[n - 1 - i])",aciklama:"Baştan ve sondan gelen iki indeksi ortada buluşana kadar takas edersin. İlk harf ile son harf yer değiştirir, sonra ikinci ile sondan ikinci. Ortaya gelince durursun; devam edersen harfler eski yerine döner.",ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    char s[] = "quagen";
    for (size_t i = 0, j = strlen(s) - 1; i < j; i++, j--) {
        char t = s[i]; s[i] = s[j]; s[j] = t;
    }
    printf("%s\n", s);
    return 0;
}`}}},{id:"sayiya-cevirme",baslik:"Metni sayıya çevirmek",kategori:"Metin",niyet:["metni sayıya çevir","string to int","sayıya dönüştür","parseint","int'e çevir","girdiyi sayı yap","float'a çevir"],diller:{js:{ad:"Number() / parseInt() / parseFloat()",sozdizimi:`Number(metin)
parseInt(metin, 10)
parseFloat(metin)`,aciklama:"Number tüm metnin sayı olmasını ister, değilse NaN verir. parseInt baştaki sayıyı okur ve geri kalanı yok sayar.",ornek:a`
console.log(Number("42"), Number("42px"));   // 42 NaN
console.log(parseInt("42px", 10));          // 42
console.log(parseFloat("3.14"));            // 3.14
console.log(Number.isNaN(Number("abc")));    // true`},py:{ad:"int() / float()",sozdizimi:`int(metin)
float(metin)`,aciklama:'Metin geçerli bir sayı değilse ValueError fırlatır; baştaki ve sondaki boşlukları tolere eder. Neden gerekir: input() her zaman metin verir. "7" + "7" 77 yapar, int("7") + int("7") ise 14.',ornek:a`
print(int("42"), float("3.14"), int(" 7 "))
try:
    int("42px")
except ValueError as e:
    print("hata:", e)`},c:{ad:"strtol() / atoi()",sozdizimi:"long strtol(const char *s, char **son, int taban);",aciklama:"strtol okuduğu yerin sonunu bildirir; böylece hatayı anlayabilirsin. atoi hatayı bildiremez.",ornek:a`
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    char *son;
    long n = strtol("42px", &son, 10);
    printf("%ld, kalan: \"%s\"\n", n, son);
    return 0;
}`},sql:{ad:"CAST()",sozdizimi:"CAST(ifade AS INTEGER)",aciklama:"Değeri başka bir türe dönüştürür. Örneğin '12' bir metindir; CAST('12' AS INTEGER) onu hesap yapılabilen 12 sayısına çevirir.",ornek:a`
SELECT CAST('42' AS INTEGER) + 1 AS sonuc;`}}},{id:"bicimli-yazdirma",baslik:"Sayıyı biçimli yazdırmak (ondalık, hizalama)",kategori:"Metin",niyet:["iki ondalık","virgülden sonra 2 basamak","format","biçimlendir","hizala","para birimi","printf","f-string","tofixed","sıfırla doldur"],diller:{js:{ad:"toFixed() / Intl.NumberFormat / padStart()",sozdizimi:`sayi.toFixed(2)
new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(sayi)`,aciklama:"toFixed ondalık basamak sayısını sabitler ve metin döndürür. Intl yerel biçimi (binlik ayırıcı, para birimi) uygular.",ornek:a`
const fiyat = 1234.5;
console.log(fiyat.toFixed(2));                         // 1234.50
console.log(new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(fiyat));
console.log(String(7).padStart(3, "0"));               // 007`},py:{ad:"f-string biçim belirteçleri",sozdizimi:'f"{x:.2f}"  f"{x:>8}"  f"{x:,}"  f"{n:03d}"',aciklama:'İki noktadan sonra biçim: .2f iki ondalık, > sağa, < sola yaslama, , binlik ayırıcı, 03d sıfırla doldurma. Örneğin f"{3.14159:.2f}" 3.14 yazar. Sayının kendisi değişmez; yalnızca ekranda görünüşü değişir.',ornek:a`
fiyat = 1234.5
print(f"{fiyat:.2f}")        # 1234.50
print(f"{fiyat:,.2f}")       # 1,234.50
print(f"[{'Ada':<6}][{90:>5}]")
print(f"{7:03d}")            # 007
print(f"{0.256:.1%}")        # 25.6%`},c:{ad:"printf biçim belirteçleri",sozdizimi:'printf("%.2f %5d %-8s %03d\\n", ...);',aciklama:"%d tam sayı, %f ondalık, %s metin, %c karakter. Arada genişlik ve hassasiyet: %.2f, %5d (sağa), %-8s (sola), %03d (sıfırla doldur).",ornek:a`
#include <stdio.h>

int main(void) {
    printf("%.2f\n", 1234.5);
    printf("[%-6s][%5d]\n", "Ada", 90);
    printf("%03d\n", 7);
    return 0;
}`}}},{id:"baslar-mi",baslik:"Metin şununla mı başlıyor / bitiyor?",kategori:"Metin",niyet:["ile başlıyor mu","ile bitiyor mu","startswith","endswith","uzantı kontrol","önek","sonek"],diller:{js:{ad:"startsWith() / endsWith()",sozdizimi:`metin.startsWith(önek)
metin.endsWith(sonek)`,aciklama:"startsWith metnin verdiğin parçayla başlayıp başlamadığını, endsWith onunla bitip bitmediğini söyler. Cevap true ya da false olur, yani doğrudan if içinde kullanılır. Büyük ve küçük harf farklı sayılır.",ornek:a`
const dosya = "rapor.pdf";
console.log(dosya.endsWith(".pdf"), dosya.startsWith("rap"));`},py:{ad:"str.startswith() / endswith()",sozdizimi:`metin.startswith(önek)
metin.endswith((".jpg", ".png"))`,aciklama:'startswith metnin verdiğin parçayla başlayıp başlamadığını, endswith onunla bitip bitmediğini söyler. Cevap True ya da False olur. Birden fazla seçeneği parantez içinde verebilirsin: ad.endswith((".jpg", ".png")).',ornek:a`
dosya = "foto.png"
print(dosya.endswith((".jpg", ".png")))   # True
print("https://quagen.dev".startswith("https"))`},c:{ad:"strncmp()",sozdizimi:"strncmp(metin, önek, strlen(önek)) == 0",aciklama:'İlk n karakteri karşılaştırır; 0 eşit demektir. Sonucun 0 olması "fark yok" demektir. Bu yüzden koşula == 0 yazılır; yazmazsan koşul tam tersine çalışır.',ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    const char *url = "https://quagen.dev";
    printf("%d\n", strncmp(url, "https", 5) == 0);
    return 0;
}`}}},{id:"metin-karsilastirma",baslik:"Metinleri karşılaştırmak ve alfabetik sıralamak",kategori:"Metin",niyet:["metin eşit mi","string karşılaştır","alfabetik sırala","strcmp","localecompare","türkçe sıralama"],diller:{js:{ad:"=== / localeCompare()",sozdizimi:`a === b
a.localeCompare(b, "tr")`,aciklama:'Eşitlik için ===. Alfabetik sıralama için localeCompare; "tr" verirsen ç, ğ, ı, ö, ş, ü doğru yere gelir.',ornek:a`
const adlar = ["Zeynep", "Çağla", "Can", "Ömer"];
console.log([...adlar].sort());                                   // ["Can", "Zeynep", "Çağla", "Ömer"]: Ç ve Ö en sona düştü
console.log([...adlar].sort((a, b) => a.localeCompare(b, "tr")));  // ["Can", "Çağla", "Ömer", "Zeynep"]`},py:{ad:"== / sorted()",sozdizimi:`a == b
sorted(liste, key=str.lower)`,aciklama:"== içerik karşılaştırır. Varsayılan sıralama karakter kodlarına göredir; Türkçe harfler sona düşer.",ornek:a`
adlar = ["Zeynep", "Çağla", "Can", "Ömer"]
print(sorted(adlar))
ALFABE = "abcçdefgğhıijklmnoöprsştuüvyz"
print(sorted(adlar, key=lambda s: [ALFABE.find(c) for c in s.lower()]))`},c:{ad:"strcmp()",sozdizimi:"strcmp(a, b)  /* <0, 0, >0 */",aciklama:"== iki metnin ADRESİNİ karşılaştırır, içeriğini değil. İçerik için strcmp: 0 eşit, negatif a önce, pozitif b önce.",ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    char a[] = "kod", b[] = "kod";
    printf("== : %d, strcmp: %d\n", a == b, strcmp(a, b) == 0);
    return 0;
}`}}},{id:"karakter-kodu",baslik:"Karakter ↔ sayı kodu",kategori:"Metin",niyet:["ascii kodu","karakter kodu","harfin sayısı","ord","chr","charcodeat","unicode"],diller:{js:{ad:"charCodeAt() / String.fromCharCode()",sozdizimi:`metin.charCodeAt(i)
String.fromCharCode(kod)
metin.codePointAt(i)`,aciklama:`charCodeAt bir harfin sayı kodunu verir, String.fromCharCode ise koddan harfi. Bilgisayar harfleri sayı olarak saklar: "A" 65'tir, "B" 66. Koda 1 eklemek bu yüzden sonraki harfi verir.`,ornek:a`
console.log("A".charCodeAt(0), String.fromCharCode(66));  // 65 B
console.log("ç".codePointAt(0));                          // 231`},py:{ad:"ord() / chr()",sozdizimi:`ord(karakter)
chr(kod)`,aciklama:`ord karakterin Unicode kodunu, chr koddan karakteri verir. Bilgisayar harfleri sayı olarak saklar: "A" 65'tir, "B" 66. Koda 1 ekleyip chr ile geri çevirirsen sonraki harfi bulursun.`,ornek:a`
print(ord("A"), chr(66))   # 65 B
print(chr(ord("a") + 2))   # c`},c:{ad:"char aritmetiği",sozdizimi:`int kod = c;
char d = 'a' + 2;`,aciklama:"C'de char zaten küçük bir tam sayıdır; doğrudan aritmetik yapılır. Örneğin 'A' + 1, 'B' harfinin kodudur. Rakamı sayıya çevirmek için de '7' - '0' yazılır; rakamların kodları art arda geldiği için sonuç 7 olur.",ornek:a`
#include <stdio.h>

int main(void) {
    printf("%d %c %d\n", 'A', 66, '7' - '0');
    return 0;
}`}}},{id:"yuvarlama",baslik:"Sayıyı yuvarlamak",kategori:"Sayılar",niyet:["yuvarla","aşağı yuvarla","yukarı yuvarla","round","floor","ceil","tam sayıya çevir","kesir kısmını at"],diller:{js:{ad:"Math.round() / floor() / ceil() / trunc()",sozdizimi:`Math.round(x)
Math.floor(x)
Math.ceil(x)
Math.trunc(x)`,aciklama:"round en yakına, floor aşağı, ceil yukarı yuvarlar; trunc ondalık kısmı atar. Ondalık basamakla göstermek için toFixed.",ornek:a`
console.log(Math.round(2.5), Math.floor(2.7), Math.ceil(2.1), Math.trunc(-2.7));
console.log(Math.round(3.14159 * 100) / 100);  // 3.14`},py:{ad:"round() / math.floor() / math.ceil()",sozdizimi:`round(x, basamak=0)
math.floor(x)
math.ceil(x)
int(x)`,aciklama:"round(2.5) → 2: Python 'bankacı yuvarlaması' yapar (eşitlikte çift sayıya). int() ondalık kısmı atar.",ornek:a`
import math
print(round(2.5), round(3.5), round(3.14159, 2))  # 2 4 3.14
print(math.floor(2.7), math.ceil(2.1), int(-2.7))`},c:{ad:"round() / floor() / ceil()",sozdizimi:`#include <math.h>
double round(double x);`,aciklama:"math.h fonksiyonları double döndürür; tam sayı gerekiyorsa dönüştürürsün. round en yakına, floor aşağıya, ceil yukarıya yuvarlar: 2.3 için sırayla 2, 2 ve 3.",ornek:a`
#include <stdio.h>
#include <math.h>

int main(void) {
    printf("%.0f %.0f %.0f\n", round(2.5), floor(2.7), ceil(2.1));
    return 0;
}`},sql:{ad:"ROUND()",sozdizimi:"ROUND(sütun, basamak)",aciklama:"Sayıyı verilen ondalık basamağa yuvarlar. ROUND(3.14159, 2) 3.14 verir. İkinci sayıyı yazmazsan en yakın tam sayıya yuvarlar.",ornek:a`
SELECT ROUND(AVG(puan), 1) AS ortalama FROM ogrenciler;`}}},{id:"rastgele-sayi",baslik:"Rastgele sayı üretmek",kategori:"Sayılar",niyet:["rastgele sayı","random","zar at","rastgele seç","karıştır","shuffle","rasgele"],diller:{js:{ad:"Math.random()",sozdizimi:`Math.random()  // 0 ≤ x < 1
Math.floor(Math.random() * (max - min + 1)) + min`,aciklama:"0 ile 1 arasında (1 hariç) ondalık sayı verir; tam sayı aralığına ölçeklenir. Güvenlik (parola, belirteç) için crypto.getRandomValues kullan.",ornek:a`
const zar = () => Math.floor(Math.random() * 6) + 1;
console.log(zar(), zar(), zar());
const renkler = ["kırmızı", "yeşil", "mavi"];
console.log(renkler[Math.floor(Math.random() * renkler.length)]);`},py:{ad:"random modülü",sozdizimi:`random.randint(a, b)
random.choice(liste)
random.shuffle(liste)
random.random()`,aciklama:"randint iki ucu da dahil eder. Güvenlik için secrets modülü.",ornek:a`
import random
print(random.randint(1, 6))
print(random.choice(["kırmızı", "yeşil", "mavi"]))
l = [1, 2, 3, 4]; random.shuffle(l); print(l)`},c:{ad:"rand() / srand()",sozdizimi:`srand((unsigned)time(NULL));
int x = rand() % 6 + 1;`,aciklama:"rand sözde rastgele sayı üretir; her çalıştırmada farklı olması için srand ile tohumlanır. Tohumlamazsan program her çalıştığında aynı sayılar gelir. Belli bir aralık için kalan işlemi kullanılır: rand() % 6 sonucu 0 ile 5 arasındadır, 1 ekleyince zar olur.",ornek:a`
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void) {
    srand((unsigned)time(NULL));
    printf("zar: %d\n", rand() % 6 + 1);
    return 0;
}`}}},{id:"us-karekok",baslik:"Üs almak ve karekök",kategori:"Sayılar",niyet:["üs al","kuvvet","karesi","karekök","sqrt","pow","üssü"],diller:{js:{ad:"** / Math.sqrt()",sozdizimi:`a ** b
Math.sqrt(x)
Math.pow(a, b)`,aciklama:"** üs işlecidir. Büyük tam sayılar için BigInt: 2n ** 100n.",ornek:a`
console.log(2 ** 10, Math.sqrt(144), Math.cbrt(27));
console.log(2n ** 100n);`},py:{ad:"** / math.sqrt()",sozdizimi:`a ** b
math.sqrt(x)
pow(a, b, mod)`,aciklama:"Python tam sayıları sınırsız büyür. pow'un üçüncü argümanı modüler üs alır.",ornek:a`
import math
print(2 ** 10, math.sqrt(144), 2 ** 100)
print(pow(3, 200, 1000))`},c:{ad:"pow() / sqrt()",sozdizimi:`#include <math.h>
pow(a, b)
sqrt(x)`,aciklama:"C'de üs işleci yoktur: ^ özel veya (XOR) işlecidir! pow double döndürür.",ornek:a`
#include <stdio.h>
#include <math.h>

int main(void) {
    printf("%.0f %.0f %d\n", pow(2, 10), sqrt(144), 2 ^ 10);  /* 2 ^ 10 = 8 (XOR) */
    return 0;
}`,not:"2 ^ 10 C'de 1024 değil 8'dir."}}},{id:"bolme-kalan",baslik:"Tam sayı bölmesi ve kalan",kategori:"Sayılar",niyet:["kalan","mod","tek mi çift mi","bölünüyor mu","tam bölme","modulo","yüzde işareti"],diller:{js:{ad:"% / Math.trunc()",sozdizimi:`a % b
Math.trunc(a / b)`,aciklama:"/ her zaman ondalıklı bölmedir. Tam sayı bölmesi için Math.trunc ya da Math.floor. Negatif sayıda % işareti bölünenin işaretini alır.",ornek:a`
console.log(7 / 2, Math.trunc(7 / 2), 7 % 2);   // 3.5 3 1
console.log(10 % 2 === 0 ? "çift" : "tek");
console.log(-7 % 3);                               // -1`},py:{ad:"// ve %",sozdizimi:`a // b
a % b
divmod(a, b)`,aciklama:"// aşağı yuvarlayan tam sayı bölmesidir. % sonucu bölenin işaretini alır, bu yüzden -7 % 3 = 2.",ornek:a`
print(7 / 2, 7 // 2, 7 % 2)     # 3.5 3 1
print(divmod(17, 5))            # (3, 2)
print(-7 // 2, -7 % 3)          # -4 2`},c:{ad:"/ ve %",sozdizimi:`a / b  /* tam sayılarda tam sayı bölmesi */
a % b`,aciklama:"İki tam sayı bölünürse sonuç tam sayıdır (kesir atılır). Ondalık sonuç için birini double yap.",ornek:a`
#include <stdio.h>

int main(void) {
    printf("%d %d %.1f\n", 7 / 2, 7 % 2, 7 / 2.0);
    return 0;
}`}}},{id:"en-buyuk",baslik:"En büyük ve en küçük değeri bulmak",kategori:"Sayılar",niyet:["en büyük","en küçük","maksimum","minimum","max","min","en yüksek puan","en düşük"],diller:{js:{ad:"Math.max() / Math.min()",sozdizimi:`Math.max(...dizi)
Math.min(a, b)`,aciklama:"Dizi doğrudan verilemez; yayma (...) gerekir. Boş dizide -Infinity döner.",ornek:a`
const puanlar = [72, 90, 85];
console.log(Math.max(...puanlar), Math.min(...puanlar));
const enIyi = [{ ad: "Ada", p: 90 }, { ad: "Can", p: 72 }].reduce((a, b) => (b.p > a.p ? b : a));
console.log(enIyi.ad);`},py:{ad:"max() / min()",sozdizimi:`max(dizi, key=None, default=...)
min(a, b)`,aciklama:"key ile neye göre karşılaştırılacağını söylersin. Boş listede default verilmezse ValueError.",ornek:a`
puanlar = [72, 90, 85]
print(max(puanlar), min(puanlar))
ogr = [("Ada", 90), ("Can", 72)]
print(max(ogr, key=lambda t: t[1])[0])
print(max([], default=0))`},c:{ad:"döngüyle",sozdizimi:"int en = d[0]; for (...) if (d[i] > en) en = d[i];",aciklama:"Standart kütüphanede hazır bir dizi maksimumu yoktur; ilk elemanla başlayıp döngüyle bulunur. Şimdiye kadarki en büyüğü bir değişkende tutarsın; daha büyüğünü görünce onu değiştirirsin. 0 ile başlama: bütün sayılar eksi ise sonuç yanlış çıkar.",ornek:a`
#include <stdio.h>

int main(void) {
    int d[] = {72, 90, 85}, n = 3, en = d[0];
    for (int i = 1; i < n; i++) if (d[i] > en) en = d[i];
    printf("%d\n", en);
    return 0;
}`},sql:{ad:"MAX() / MIN()",sozdizimi:"SELECT MAX(sütun) FROM tablo;",aciklama:"MAX bir sütundaki en büyük, MIN en küçük değeri verir. Bütün satırlara bakıp tek bir sonuç üretirler; boş (NULL) olanları hesaba katmazlar.",ornek:a`
SELECT MAX(puan) AS en_yuksek, MIN(puan) AS en_dusuk FROM ogrenciler;`}}},{id:"diziye-ekleme",baslik:"Listeye / diziye eleman eklemek",kategori:"Listeler ve diziler",niyet:["listeye ekle","diziye ekle","sona ekle","başa ekle","push","append","araya ekle","insert"],diller:{js:{ad:"push() / unshift() / splice()",sozdizimi:`dizi.push(x)
dizi.unshift(x)
dizi.splice(i, 0, x)`,aciklama:"push sona, unshift başa ekler; splice istenen konuma. Hepsi diziyi yerinde değiştirir. Değiştirmeden yeni dizi için [...dizi, x].",ornek:a`
const a = [1, 2];
a.push(3); a.unshift(0); a.splice(2, 0, 1.5);
console.log(a);                 // [0, 1, 1.5, 2, 3]
console.log([...a, 4].length);`},py:{ad:"append() / insert() / extend()",sozdizimi:`liste.append(x)
liste.insert(i, x)
liste.extend(diger)`,aciklama:"append tek eleman ekler; bir listeyi eklersen iç içe liste olur. Birden çok eleman için extend.",ornek:a`
l = [1, 2]
l.append(3); l.insert(0, 0); l.extend([4, 5])
print(l)
l.append([6, 7]); print(l[-1])   # [6, 7]: iç içe`},c:{ad:"realloc()",sozdizimi:"p = realloc(p, yeni_boyut * sizeof *p);",aciklama:"C dizilerinin boyutu sabittir. Büyüyen dizi için bellek malloc ile ayrılır, gerektikçe realloc ile büyütülür.",ornek:a`
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 0, kap = 2, *d = malloc(kap * sizeof *d);
    for (int x = 1; x <= 5; x++) {
        if (n == kap) { kap *= 2; d = realloc(d, kap * sizeof *d); }
        d[n++] = x * x;
    }
    for (int i = 0; i < n; i++) printf("%d ", d[i]);
    printf("\n");
    free(d);
    return 0;
}`,not:"Gerçek kodda realloc sonucunu önce geçici bir değişkene al; NULL dönerse eski blok kaybolmasın."}}},{id:"diziden-cikarma",baslik:"Listeden eleman çıkarmak",kategori:"Listeler ve diziler",niyet:["listeden sil","diziden çıkar","eleman sil","pop","remove","splice","sondakini çıkar"],diller:{js:{ad:"pop() / shift() / splice() / filter()",sozdizimi:`dizi.pop()
dizi.splice(i, 1)
dizi.filter(x => x !== deger)`,aciklama:"pop sondan, shift baştan çıkarır; splice konumdan siler. Değere göre silip yeni dizi almak için filter.",ornek:a`
const a = ["a", "b", "c", "d"];
console.log(a.pop(), a);            // d [a, b, c]
a.splice(1, 1); console.log(a);     // [a, c]
console.log(a.filter((x) => x !== "a"));`},py:{ad:"pop() / remove() / del",sozdizimi:`liste.pop(i=-1)
liste.remove(deger)
del liste[i]`,aciklama:"pop konumdan çıkarıp döndürür; remove değere göre ilk eşleşmeyi siler (yoksa ValueError). Kaçıncı sırada olduğunu biliyorsan pop, değerin kendisini biliyorsan remove kullan. del de konuma göre siler ama sildiğini geri vermez.",ornek:a`
l = ["a", "b", "c", "d"]
print(l.pop(), l)        # d ['a', 'b', 'c']
l.remove("a"); del l[0]
print(l)                  # ['c']
print([x for x in [1, 2, 1] if x != 1])`}}},{id:"dizi-uzunlugu",baslik:"Listenin eleman sayısı",kategori:"Listeler ve diziler",niyet:["kaç eleman","eleman sayısı","dizi uzunluğu","liste boyu","length","len","sizeof","boş mu"],diller:{js:{ad:"length",sozdizimi:"dizi.length",aciklama:"Dizinin eleman sayısı. Boş mu kontrolü: dizi.length === 0.",ornek:a`
const a = [3, 1, 4];
console.log(a.length, a.length === 0);`},py:{ad:"len()",sozdizimi:`len(liste)
if not liste:`,aciklama:"Listede kaç eleman olduğunu verir. Sayma 1'den, sıra numaraları 0'dan başlar: 3 elemanlı listenin son elemanı l[2]'dir. Liste boş mu diye bakmak için genellikle if not liste: yazılır, çünkü boş liste yanlış sayılır.",ornek:a`
l = [3, 1, 4]
print(len(l))
if not []:
    print("boş liste")`},c:{ad:"sizeof(d) / sizeof(d[0])",sozdizimi:"size_t n = sizeof d / sizeof d[0];",aciklama:"Yalnızca dizinin tanımlandığı yerde çalışır. Bir fonksiyona geçen dizi işaretçiye dönüşür; boyutu ayrıca parametre olarak verilir.",ornek:a`
#include <stdio.h>

int main(void) {
    int d[] = {3, 1, 4, 1, 5};
    printf("%zu\n", sizeof d / sizeof d[0]);
    return 0;
}`},sql:{ad:"COUNT()",sozdizimi:"SELECT COUNT(*) FROM tablo;",aciklama:"Satır sayısını verir; COUNT(sütun) NULL olmayanları sayar. COUNT(*) bütün satırları sayar. Bu yüzden puanı boş olan bir öğrenci COUNT(*) içinde vardır, COUNT(puan) içinde yoktur.",ornek:a`
SELECT COUNT(*) AS toplam, COUNT(puan) AS puani_olan FROM ogrenciler;`}}},{id:"siralama",baslik:"Listeyi sıralamak",kategori:"Listeler ve diziler",niyet:["sırala","küçükten büyüğe","büyükten küçüğe","sort","sorted","alfabetik sırala","azalan sıra","puana göre sırala"],diller:{js:{ad:"sort() / toSorted()",sozdizimi:`dizi.sort((a, b) => a - b)
dizi.toSorted(karsilastir)`,aciklama:"sort varsayılan olarak elemanları METİN olarak sıralar: [10, 9, 1] → [1, 10, 9]. Sayılar için karşılaştırıcı şart. sort diziyi yerinde değiştirir; toSorted yeni dizi döndürür.",ornek:a`
const s = [10, 9, 1, 100];
console.log([...s].sort());                  // [1, 10, 100, 9]  dikkat!
console.log([...s].sort((a, b) => a - b));   // [1, 9, 10, 100]
console.log([...s].sort((a, b) => b - a));   // [100, 10, 9, 1]
const k = [{ ad: "Can", p: 72 }, { ad: "Ada", p: 90 }];
console.log(k.toSorted((a, b) => b.p - a.p).map((x) => x.ad));`},py:{ad:"sorted() / list.sort()",sozdizimi:`sorted(dizi, key=None, reverse=False)
liste.sort()`,aciklama:"sorted yeni liste döndürür, sort yerinde sıralar ve None döndürür. key ile ölçüt verilir; çok ölçüt için demet.",ornek:a`
s = [10, 9, 1, 100]
print(sorted(s), sorted(s, reverse=True))
ogr = [("Can", 72), ("Ada", 90), ("Ece", 72)]
print(sorted(ogr, key=lambda t: (-t[1], t[0])))`},c:{ad:"qsort()",sozdizimi:"qsort(dizi, n, sizeof dizi[0], karsilastir);",aciklama:"Her türü sıralayabilen standart fonksiyon; karşılaştırıcı void * alır. qsort elemanların türünü bilmez; hangisinin önce geleceğini ona sen söylersin. Karşılaştırıcı eksi verirse ilki önce gelir, artı verirse sonra gelir, 0 verirse eşittir.",ornek:a`
#include <stdio.h>
#include <stdlib.h>

int artan(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int d[] = {10, 9, 1, 100};
    qsort(d, 4, sizeof d[0], artan);
    for (int i = 0; i < 4; i++) printf("%d ", d[i]);
    printf("\n");
    return 0;
}`},sql:{ad:"ORDER BY",sozdizimi:"SELECT ... ORDER BY sütun ASC|DESC, sütun2;",aciklama:"Sonuç satırlarını sıralar. Birden çok sütun virgülle verilir.",ornek:a`
SELECT ad, puan FROM ogrenciler ORDER BY puan DESC, ad;`}}},{id:"donusturme-map",baslik:"Her elemanı dönüştürmek (map)",kategori:"Listeler ve diziler",niyet:["her elemanı dönüştür","her elemana uygula","map","liste kavraması","hepsini iki katına","dizi dönüştür"],diller:{js:{ad:"map()",sozdizimi:"dizi.map((eleman, i) => yeniDeger)",aciklama:"Her eleman için fonksiyonu çağırıp sonuçlardan yeni bir dizi oluşturur; orijinal değişmez. Eleman sayısı hiç değişmez: 5 fiyat girer, 5 sonuç çıkar. Eleman elemek istiyorsan filter kullanılır.",ornek:a`
const fiyatlar = [10, 25, 40];
console.log(fiyatlar.map((f) => f * 1.2));
console.log(["ada", "can"].map((a) => a[0].toUpperCase() + a.slice(1)));`},py:{ad:"liste kavraması / map()",sozdizimi:`[ifade for x in liste]
list(map(fonksiyon, liste))`,aciklama:"Bir listenin her elemanına aynı işi yapıp yeni bir liste kurar. [x * 2 for x in l] şöyle okunur: l içindeki her x için x * 2 hesapla ve listeye koy. map() de aynı işi yapar ama Python'da genellikle bu yazım tercih edilir.",ornek:a`
fiyatlar = [10, 25, 40]
print([f * 1.2 for f in fiyatlar])
print(list(map(str.title, ["ada", "can"])))`}}},{id:"suzme-filter",baslik:"Koşula uyan elemanları seçmek (filter)",kategori:"Listeler ve diziler",niyet:["süz","filtrele","koşula uyanlar","filter","çift sayıları seç","sadece geçenler","eleme"],diller:{js:{ad:"filter()",sozdizimi:"dizi.filter((eleman) => kosul)",aciklama:"Fonksiyonun true döndürdüğü elemanlardan yeni bir dizi oluşturur. Fonksiyon false döndürürse eleman yeni diziye girmez. Orijinal dizi aynı kalır.",ornek:a`
const puanlar = [45, 90, 72, 30];
console.log(puanlar.filter((p) => p >= 50));
console.log([1, 2, 3, 4, 5, 6].filter((n) => n % 2 === 0));`},py:{ad:"koşullu liste kavraması / filter()",sozdizimi:"[x for x in liste if kosul]",aciklama:"Listeden yalnızca koşula uyan elemanları alır. [x for x in l if x > 0] şöyle okunur: l içindeki her x'e bak, 0'dan büyükse listeye koy. Orijinal liste aynı kalır.",ornek:a`
puanlar = [45, 90, 72, 30]
print([p for p in puanlar if p >= 50])`},sql:{ad:"WHERE",sozdizimi:"SELECT ... FROM tablo WHERE kosul;",aciklama:"Koşula uyan satırları seçer. AND, OR, NOT, IN, BETWEEN, IS NULL ile birleştirilir.",ornek:a`
SELECT ad, puan FROM ogrenciler WHERE puan >= 80 AND sehir = 'İzmir';`}}},{id:"toplama-reduce",baslik:"Elemanları toplamak / tek değere indirgemek",kategori:"Listeler ve diziler",niyet:["topla","toplamını bul","dizi toplamı","sayıların toplamı","sum","reduce","ortalama","hepsini çarp","listenin toplamı"],diller:{js:{ad:"reduce()",sozdizimi:"dizi.reduce((birikim, x) => ..., baslangic)",aciklama:"Diziyi tek bir değere indirger. Başlangıç değerini her zaman ver; boş dizide hata almazsın.",ornek:a`
const s = [3, 4, 5];
const toplam = s.reduce((t, x) => t + x, 0);
console.log(toplam, toplam / s.length);
console.log([].reduce((t, x) => t + x, 0));`},py:{ad:"sum() / math.prod()",sozdizimi:`sum(dizi)
math.prod(dizi)
statistics.mean(dizi)`,aciklama:"Toplama ve çarpım için hazır fonksiyonlar vardır; genel indirgeme için functools.reduce. reduce elemanları soldan sağa ikişer ikişer birleştirir: önce ilk ikisini, sonra çıkan sonuçla üçüncüyü.",ornek:a`
import math, statistics
s = [3, 4, 5]
print(sum(s), math.prod(s), statistics.mean(s))`},c:{ad:"döngüyle",sozdizimi:"long t = 0; for (...) t += d[i];",aciklama:"Bir değişkeni 0 yapıp her elemanı sırayla üstüne eklersin. Başta 0 yazmazsan değişkende rastgele bir değer olur ve sonuç yanlış çıkar. Toplam büyüyebilecekse int yerine long long kullan; int'in tutabileceği sayı sınırlıdır.",ornek:a`
#include <stdio.h>

int main(void) {
    int d[] = {3, 4, 5};
    long t = 0;
    for (int i = 0; i < 3; i++) t += d[i];
    printf("%ld %.2f\n", t, t / 3.0);
    return 0;
}`},sql:{ad:"SUM() / AVG()",sozdizimi:"SELECT SUM(sütun), AVG(sütun) FROM tablo;",aciklama:"SUM bir sütunu toplar, AVG ortalamasını alır. İkisi de boş (NULL) değerleri yok sayar. Ortalamada bu önemlidir: puanı boş olan öğrenci sıfır almış gibi sayılmaz, hesaba hiç girmez.",ornek:a`
SELECT SUM(puan) AS toplam, AVG(puan) AS ortalama FROM ogrenciler;`}}},{id:"dizide-arama",baslik:"Listede eleman aramak",kategori:"Listeler ve diziler",niyet:["listede var mı","dizide ara","bul","find","includes","index","konumunu bul","içinde mi"],diller:{js:{ad:"includes() / indexOf() / find()",sozdizimi:`dizi.includes(x)
dizi.indexOf(x)
dizi.find(e => kosul)`,aciklama:`includes var mı, indexOf konum (yoksa -1), find koşula uyan ilk elemanı (yoksa undefined) verir. Yalnızca "var mı?" diye soruyorsan includes yeter. find ise bir koşulu denemek içindir: puanı 90'dan büyük ilk öğrenci gibi.`,ornek:a`
const a = [5, 8, 13];
console.log(a.includes(8), a.indexOf(13), a.find((x) => x > 6));`},py:{ad:"in / index() / next()",sozdizimi:`x in liste
liste.index(x)
next((e for e in liste if kosul), None)`,aciklama:"in True/False verir. index yoksa ValueError fırlatır. Çok arama yapacaksan kümeye (set) çevir: O(1).",ornek:a`
a = [5, 8, 13]
print(8 in a, a.index(13))
print(next((x for x in a if x > 6), None))`},c:{ad:"döngü / bsearch()",sozdizimi:"for (...) if (d[i] == x) ...",aciklama:"Sırasız dizide döngü (O(n)); sıralı dizide ikili arama (bsearch, O(log n)). Sırasız dizide baştan başlayıp tek tek bakmak zorundasın. Sıralı dizide ortaya bakar, aradığın küçükse sol yarıda, büyükse sağ yarıda devam edersin; 1000 elemanda en fazla 10 kadar bakış yeter.",ornek:a`
#include <stdio.h>

int main(void) {
    int d[] = {5, 8, 13}, x = 8, konum = -1;
    for (int i = 0; i < 3; i++) if (d[i] == x) { konum = i; break; }
    printf("%d\n", konum);
    return 0;
}`}}},{id:"tekrarlari-kaldirma",baslik:"Tekrar eden elemanları kaldırmak",kategori:"Listeler ve diziler",niyet:["tekrarları sil","benzersiz","unique","distinct","aynı olanları kaldır","set","kopyaları kaldır"],diller:{js:{ad:"new Set()",sozdizimi:"[...new Set(dizi)]",aciklama:"Set yalnızca benzersiz değerleri tutar ve ekleme sırasını korur. Set dizi değildir; yeniden dizi yapmak için köşeli paranteze yayarsın: [...new Set(dizi)].",ornek:a`
const a = [3, 1, 3, 2, 1];
console.log([...new Set(a)]);   // [3, 1, 2]`},py:{ad:"set() / dict.fromkeys()",sozdizimi:`set(liste)
list(dict.fromkeys(liste))`,aciklama:"set sırayı korumaz; sırayı korumak için dict.fromkeys. Sözlükte bir anahtar yalnızca bir kez bulunabilir; dict.fromkeys tekrarları bu sayede eler. Sonucu list() ile yeniden listeye çevirirsin.",ornek:a`
a = [3, 1, 3, 2, 1]
print(set(a))
print(list(dict.fromkeys(a)))   # [3, 1, 2]`},sql:{ad:"DISTINCT",sozdizimi:"SELECT DISTINCT sütun FROM tablo;",aciklama:"Sonuçtaki tekrar eden satırları kaldırır. Birden çok sütun yazarsan hepsi birlikte aynı olan satırlar tekrar sayılır. Yani DISTINCT ad, sehir yazınca Ankara'daki Ada ile İzmir'deki Ada ayrı kalır.",ornek:a`
SELECT DISTINCT sehir FROM ogrenciler ORDER BY sehir;`}}},{id:"dizi-kopyalama",baslik:"Listeyi kopyalamak",kategori:"Listeler ve diziler",niyet:["kopyala","kopya oluştur","copy","klonla","derin kopya","deep copy","referans sorunu"],diller:{js:{ad:"[...dizi] / structuredClone()",sozdizimi:`const b = [...a];
const derin = structuredClone(a);`,aciklama:"b = a kopya değildir, aynı diziye ikinci addır. Yayma sığ kopyadır; iç içe nesneler için structuredClone.",ornek:a`
const a = [1, [2, 3]];
const ayni = a, sig = [...a], derin = structuredClone(a);
a[1].push(4);
console.log(ayni === a, sig[1], derin[1]);`},py:{ad:"liste[:] / copy.deepcopy()",sozdizimi:`b = a[:]
b = a.copy()
import copy; copy.deepcopy(a)`,aciklama:"b = a aynı listeye ikinci addır. [:] ve copy() sığ kopyadır; iç içe yapılar için deepcopy.",ornek:a`
import copy
a = [1, [2, 3]]
sig, derin = a[:], copy.deepcopy(a)
a[1].append(4)
print(sig[1], derin[1])`},c:{ad:"memcpy()",sozdizimi:"memcpy(hedef, kaynak, n * sizeof *kaynak);",aciklama:"Bayt bayt kopyalar; hedefin yeterli belleği olmalıdır. İşaretçi atamak (b = a) kopyalamaz.",ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    int a[] = {1, 2, 3}, b[3];
    memcpy(b, a, sizeof a);
    a[0] = 99;
    printf("%d %d\n", a[0], b[0]);
    return 0;
}`}}},{id:"dizi-ters",baslik:"Listeyi tersine çevirmek",kategori:"Listeler ve diziler",niyet:["listeyi tersine çevir","diziyi ters çevir","reverse","sondan başa","ters sıra"],diller:{js:{ad:"reverse() / toReversed()",sozdizimi:`dizi.reverse()
dizi.toReversed()`,aciklama:"reverse diziyi yerinde değiştirir ve aynı diziyi döndürür; toReversed orijinale dokunmadan yeni dizi döndürür. Eski sıraya sonra da ihtiyacın varsa toReversed kullan. reverse'ten sonra eski sıra kaybolur.",ornek:a`
const a = [1, 2, 3];
const b = a.toReversed();
console.log(a, b);
a.reverse();
console.log(a);`},py:{ad:"reverse() / reversed() / [::-1]",sozdizimi:`liste.reverse()
liste[::-1]
reversed(liste)`,aciklama:"reverse yerinde çevirir ve None döndürür; [::-1] yeni liste, reversed tembel bir yineleyici verir. Sık yapılan hata: l = l.reverse() yazınca l'nin içinde liste değil None kalır. Doğrusu yalnızca l.reverse() yazmaktır.",ornek:a`
a = [1, 2, 3]
print(a[::-1], list(reversed(a)), a)
a.reverse()
print(a)`},c:{ad:"iki indeksle yerinde takas",sozdizimi:"for (i = 0, j = n - 1; i < j; i++, j--) takas",aciklama:"Baştan ve sondan gelen elemanları ortada buluşana kadar takas edersin. İlk ile son, ikinci ile sondan ikinci yer değiştirir. Takasta üçüncü bir değişken gerekir; yoksa ilk değerin üstüne yazılır ve kaybolur.",ornek:a`
#include <stdio.h>

int main(void) {
    int d[] = {1, 2, 3, 4};
    for (int i = 0, j = 3; i < j; i++, j--) { int t = d[i]; d[i] = d[j]; d[j] = t; }
    printf("%d %d %d %d\n", d[0], d[1], d[2], d[3]);
    return 0;
}`}}},{id:"anahtar-deger",baslik:"Anahtar-değer çiftleri saklamak (sözlük)",kategori:"Sözlük ve nesne",niyet:["sözlük","anahtar değer","dictionary","map","nesne oluştur","object","hash map","eşleme tablosu"],diller:{js:{ad:"nesne {} / Map",sozdizimi:`const o = { anahtar: deger };
const m = new Map([[anahtar, deger]]);`,aciklama:`Basit kayıtlar için nesne; anahtarları her türden olabilen, sık ekleme/silme yapılan eşlemeler için Map. İkisi de sözlük gibidir: bir ada karşılık bir değer tutar. Nesnede ogr.ad, Map'te m.get("ad") diye okursun.`,ornek:a`
const ogr = { ad: "Ada", puan: 90 };
ogr.sehir = "İzmir";
console.log(ogr.ad, ogr["puan"], Object.keys(ogr));
const m = new Map();
m.set("ada", 90).set("can", 72);
console.log(m.get("ada"), m.size);`},py:{ad:"dict",sozdizimi:`d = {"anahtar": deger}
d["anahtar"]
d.get("anahtar", varsayilan)`,aciklama:"Python'un en çok kullanılan yapısıdır; erişim ortalama O(1). Ekleme sırasını korur.",ornek:a`
ogr = {"ad": "Ada", "puan": 90}
ogr["sehir"] = "İzmir"
print(ogr["ad"], ogr.get("yas", "bilinmiyor"), list(ogr))`},c:{ad:"struct",sozdizimi:"struct Ogrenci { char ad[20]; int puan; };",aciklama:"Alanları derleme anında bilinen kayıtlar için struct. Çalışma anında anahtarla erişim için hash tablosunu kendin yazarsın (QUAGEN C Ders 16).",ornek:a`
#include <stdio.h>

typedef struct { const char *ad; int puan; } Ogrenci;

int main(void) {
    Ogrenci o = { "Ada", 90 };
    printf("%s %d\n", o.ad, o.puan);
    return 0;
}`}}},{id:"anahtar-var-mi",baslik:"Sözlükte anahtar var mı?",kategori:"Sözlük ve nesne",niyet:["anahtar var mı","key var mı","özellik var mı","hasown","in operatörü","keyerror önle"],diller:{js:{ad:"in / Object.hasOwn() / Map.has()",sozdizimi:`"ad" in nesne
Object.hasOwn(nesne, "ad")
map.has(anahtar)`,aciklama:"Olmayan özelliğe erişmek hata değil undefined verir; varlığı kesin anlamak için hasOwn. Güvenli erişim için ?. ve ??.",ornek:a`
const o = { ad: "Ada", puan: 0 };
console.log(Object.hasOwn(o, "puan"), o.yas, o.yas ?? "yok");
console.log(o.adres?.sehir);   // undefined, hata yok`},py:{ad:"in / dict.get()",sozdizimi:`"ad" in d
d.get("ad", varsayilan)`,aciklama:"Olmayan anahtara d[...] ile erişmek KeyError verir. in ile kontrol et ya da get kullan.",ornek:a`
d = {"ad": "Ada", "puan": 0}
print("puan" in d, d.get("yas"), d.get("yas", "yok"))`}}},{id:"nesne-dolasma",baslik:"Sözlüğün tüm anahtar ve değerlerini dolaşmak",kategori:"Sözlük ve nesne",niyet:["sözlüğü dolaş","nesneyi döngüyle gez","items","entries","anahtarları listele","değerleri listele"],diller:{js:{ad:"Object.entries() / for...of",sozdizimi:`for (const [k, v] of Object.entries(nesne))
for (const [k, v] of map)`,aciklama:"Bir nesnenin içindekileri tek tek gezmek için önce diziye çevirirsin. Object.keys adları, Object.values değerleri, Object.entries ikisini birlikte verir. Sonra for...of her turda bir tanesini alır.",ornek:a`
const fiyat = { kalem: 12, defter: 45 };
for (const [urun, f] of Object.entries(fiyat)) console.log(urun, f);
console.log(Object.values(fiyat).reduce((a, b) => a + b, 0));`},py:{ad:"dict.items()",sozdizimi:`for k, v in d.items():
d.keys()  d.values()`,aciklama:"items anahtar-değer çiftlerini verir; doğrudan for k in d anahtarları dolaşır. for k, v in d.items(): yazınca her turda k anahtarı, v değeri alır. Yalnızca değerler gerekiyorsa d.values() var.",ornek:a`
fiyat = {"kalem": 12, "defter": 45}
for urun, f in fiyat.items():
    print(urun, f)
print(sum(fiyat.values()))`}}},{id:"sayma",baslik:"Her elemanın kaç kez geçtiğini saymak",kategori:"Sözlük ve nesne",niyet:["kaç kez geçiyor","say","frekans","sıklık","counter","kelime sayısı","tekrar sayısı","en sık"],diller:{js:{ad:"Map ile sayma",sozdizimi:"sayac.set(x, (sayac.get(x) ?? 0) + 1)",aciklama:'Her eleman için mevcut sayıyı al (yoksa 0), bir artır. "Yoksa 0" kısmı önemlidir: bir kelimeyi ilk kez gördüğünde sayısı henüz yoktur (undefined) ve undefined + 1 sayı vermez.',ornek:a`
const kelimeler = "kod yaz kod oku kod".split(" ");
const sayac = new Map();
for (const k of kelimeler) sayac.set(k, (sayac.get(k) ?? 0) + 1);
console.log([...sayac].sort((a, b) => b[1] - a[1]));`},py:{ad:"collections.Counter",sozdizimi:`Counter(dizi)
Counter(dizi).most_common(n)`,aciklama:'Hazır sayaç; olmayan anahtar için 0 döndürür, en sıkları sıralı verir. Counter("elma") harfleri sayar, Counter(liste) elemanları. En çok geçen 3 tanesi için most_common(3) yazılır.',ornek:a`
from collections import Counter
c = Counter("kod yaz kod oku kod".split())
print(c["kod"], c.most_common(2))`},sql:{ad:"GROUP BY + COUNT()",sozdizimi:"SELECT sütun, COUNT(*) FROM tablo GROUP BY sütun;",aciklama:"Satırları gruplara ayırıp her grubu sayar. Şehre göre gruplarsan sonuçta her şehirden tek satır kalır; yanında da o şehirden kaç kişi olduğu yazar.",ornek:a`
SELECT sehir, COUNT(*) AS kisi FROM ogrenciler GROUP BY sehir ORDER BY kisi DESC;`}}},{id:"gruplama",baslik:"Elemanları bir özelliğe göre gruplamak",kategori:"Sözlük ve nesne",niyet:["grupla","gruplara ayır","kategoriye göre","group by","groupby","şehre göre ayır"],diller:{js:{ad:"Object.groupBy()",sozdizimi:"Object.groupBy(dizi, (e) => anahtar)",aciklama:"Her elemanı fonksiyonun döndürdüğü anahtarın altında toplar (modern tarayıcılar). Fonksiyon şehri döndürürse her şehir bir anahtar olur; karşılığında o şehirdekilerin dizisi durur.",ornek:a`
const ogr = [{ ad: "Ada", sehir: "İzmir" }, { ad: "Can", sehir: "Ankara" }, { ad: "Ece", sehir: "İzmir" }];
const g = Object.groupBy(ogr, (o) => o.sehir);
console.log(Object.fromEntries(Object.entries(g).map(([s, l]) => [s, l.map((o) => o.ad)])));`},py:{ad:"collections.defaultdict",sozdizimi:`g = defaultdict(list)
g[anahtar].append(eleman)`,aciklama:'Olmayan anahtara ilk erişimde boş liste oluşturur. Normal sözlükte olmayan anahtara ekleme yapmak hata verir. Burada "önce anahtar var mı?" diye bakmana gerek kalmaz; doğrudan append yazarsın.',ornek:a`
from collections import defaultdict
ogr = [("Ada", "İzmir"), ("Can", "Ankara"), ("Ece", "İzmir")]
g = defaultdict(list)
for ad, sehir in ogr:
    g[sehir].append(ad)
print(dict(g))`},sql:{ad:"GROUP BY",sozdizimi:"SELECT sütun, TOPLAMA(...) FROM tablo GROUP BY sütun HAVING kosul;",aciklama:`Gruplara ayırıp her grup için toplama fonksiyonu uygular; gruplara koşul HAVING ile verilir. WHERE gruplamadan önce satırları eler, HAVING gruplamadan sonra grupları. "Ortalaması 70'ten yüksek şehirler" için bu yüzden HAVING gerekir.`,ornek:a`
SELECT sehir, ROUND(AVG(puan), 1) AS ort FROM ogrenciler GROUP BY sehir HAVING COUNT(*) > 1;`}}},{id:"kosul",baslik:"Koşula göre karar vermek (if)",kategori:"Kontrol akışı",niyet:["eğer","if","koşul","değilse","else","elif","else if","karar","şart"],diller:{js:{ad:"if / else if / else",sozdizimi:"if (kosul) { ... } else if (kosul2) { ... } else { ... }",aciklama:"Koşul parantez içinde, blok süslü parantez içinde yazılır. Karşılaştırmada === kullan (== tür dönüştürür).",ornek:a`
const puan = 72;
if (puan >= 85) console.log("pekiyi");
else if (puan >= 50) console.log("geçti");
else console.log("kaldı");
console.log(0 == "", 0 === "");   // true false`},py:{ad:"if / elif / else",sozdizimi:`if kosul:
    ...
elif kosul2:
    ...
else:
    ...`,aciklama:"Satır sonunda iki nokta, blok girintiyle. else if yerine elif.",ornek:a`
puan = 72
if puan >= 85:
    print("pekiyi")
elif puan >= 50:
    print("geçti")
else:
    print("kaldı")`},c:{ad:"if / else",sozdizimi:"if (kosul) { ... } else { ... }",aciklama:"C'de 0 yanlış, sıfır olmayan her değer doğrudur. if (x = 5) atama yapar ve her zaman doğrudur: karşılaştırma ==.",ornek:a`
#include <stdio.h>

int main(void) {
    int puan = 72;
    if (puan >= 50) printf("geçti\n");
    else printf("kaldı\n");
    return 0;
}`},sql:{ad:"CASE WHEN",sozdizimi:"CASE WHEN kosul THEN deger ... ELSE deger END",aciklama:"Sorgu içinde koşula göre değer üretir. Yukarıdan aşağıya bakar ve ilk tutan WHEN'in değerini alır. Hiçbiri tutmazsa ELSE'e geçer; ELSE yoksa sonuç NULL olur.",ornek:a`
SELECT ad, CASE WHEN puan >= 85 THEN 'pekiyi' WHEN puan >= 50 THEN 'geçti' ELSE 'yok' END AS durum FROM ogrenciler;`}}},{id:"coklu-secim",baslik:"Bir değere göre çok yönlü seçim (switch)",kategori:"Kontrol akışı",niyet:["switch","case","match","çok seçenek","menü seçimi","değere göre dallan"],diller:{js:{ad:"switch",sozdizimi:"switch (deger) { case 1: ...; break; default: ... }",aciklama:`Tek bir değeri birçok seçenekle karşılaştırır ve eşleşen case'ten çalışmaya başlar. break "burada dur" demektir; unutursan alttaki case'ler de çalışır. Hiçbiri eşleşmezse default çalışır.`,ornek:a`
const gun = 6;
switch (gun) {
  case 6:
  case 7: console.log("hafta sonu"); break;
  default: console.log("hafta içi");
}`},py:{ad:"match / sözlük",sozdizimi:`match deger:
    case 1: ...
    case _: ...`,aciklama:"Python 3.10+ match yapısı; düşme (fall-through) yoktur. Basit eşlemeler için sözlük de kullanılır.",ornek:a`
def gun_turu(gun):
    match gun:
        case 6 | 7:
            return "hafta sonu"
        case _:
            return "hafta içi"
print(gun_turu(6), gun_turu(2))`},c:{ad:"switch",sozdizimi:"switch (x) { case 1: ...; break; default: ...; }",aciklama:`Tek bir değeri birçok seçenekle karşılaştırır ve eşleşen case'ten çalışmaya başlar. break "burada dur" demektir; unutursan alttaki case'ler de çalışır. Yalnızca tam sayı ve karakterlerle çalışır, metin karşılaştıramaz.`,ornek:a`
#include <stdio.h>

int main(void) {
    char op = '*';
    switch (op) {
        case '+': printf("topla\n"); break;
        case '*': printf("çarp\n"); break;
        default: printf("bilinmiyor\n");
    }
    return 0;
}`}}},{id:"for-dongusu",baslik:"Belirli sayıda / her eleman için tekrar (for)",kategori:"Kontrol akışı",niyet:["for döngüsü","tekrarla","n kez","döngü kur","her eleman için","range","1'den 10'a kadar","listeyi gez"],diller:{js:{ad:"for / for...of",sozdizimi:`for (let i = 0; i < n; i++) { ... }
for (const x of dizi) { ... }`,aciklama:"Sayaçlı for, n kez tekrarlar; for...of dizinin elemanlarını verir. for...in nesne anahtarları içindir, dizilerde kullanma.",ornek:a`
for (let i = 1; i <= 3; i++) console.log("tur", i);
for (const [i, meyve] of ["elma", "muz"].entries()) console.log(i, meyve);`},py:{ad:"for / range() / enumerate()",sozdizimi:`for i in range(n):
for x in liste:
for i, x in enumerate(liste):`,aciklama:"Python'da for her zaman bir dizinin elemanlarını dolaşır; sayı için range. Konum da gerekiyorsa enumerate.",ornek:a`
for i in range(1, 4):
    print("tur", i)
for i, meyve in enumerate(["elma", "muz"], 1):
    print(i, meyve)`},c:{ad:"for",sozdizimi:"for (başlangıç; koşul; artış) { ... }",aciklama:"Bir işi belli sayıda yinelemek için kullanılır. Parantezin içinde üç bölüm vardır: nereden başla, ne zamana kadar sür, her turun sonunda ne yap. for (int i = 0; i < 3; i++) üç tur döner ve i sırayla 0, 1, 2 olur.",ornek:a`
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 3; i++) printf("tur %d\n", i);
    return 0;
}`}}},{id:"while-dongusu",baslik:"Koşul sağlandıkça tekrar (while)",kategori:"Kontrol akışı",niyet:["while","koşul doğru oldukça","sonsuz döngü","kullanıcı çıkana kadar","do while","bilinmeyen sayıda tekrar"],diller:{js:{ad:"while / do...while",sozdizimi:`while (kosul) { ... }
do { ... } while (kosul);`,aciklama:"do...while gövdeyi en az bir kez çalıştırır. Koşulu bir gün yanlış yapacak bir değişiklik olmalı.",ornek:a`
let n = 4096, adim = 0;
while (n > 1) { n = n / 2; adim++; }
console.log(adim);`},py:{ad:"while",sozdizimi:`while kosul:
    ...`,aciklama:"Python'da do-while yoktur; while True: ... break kalıbı kullanılır.",ornek:a`
n, adim = 4096, 0
while n > 1:
    n //= 2
    adim += 1
print(adim)`},c:{ad:"while / do...while",sozdizimi:"while (kosul) { ... }",aciklama:"Koşul doğru olduğu sürece tekrarlar; kaç tur döneceğini baştan bilmediğinde kullanılır. while koşula önce bakar, bu yüzden hiç çalışmayabilir. do...while önce işi yapar, sonra bakar; en az bir kez çalışır.",ornek:a`
#include <stdio.h>

int main(void) {
    int n = 4096, adim = 0;
    while (n > 1) { n /= 2; adim++; }
    printf("%d\n", adim);
    return 0;
}`}}},{id:"dongu-kirma",baslik:"Döngüden çıkmak veya turu atlamak",kategori:"Kontrol akışı",niyet:["döngüden çık","break","continue","turu atla","döngüyü durdur","erken çık"],diller:{js:{ad:"break / continue",sozdizimi:`break;
continue;`,aciklama:"break döngüyü tamamen bitirir; continue bu turu bırakıp sonrakine geçer. forEach içinde çalışmazlar; for...of kullan.",ornek:a`
for (const x of [1, 2, 3, 4, 5]) {
  if (x === 2) continue;
  if (x === 4) break;
  console.log(x);
}`},py:{ad:"break / continue / for...else",sozdizimi:`break
continue
for ...:
    ...
else:
    # break olmadıysa`,aciklama:"break döngüden hemen çıkar, continue yalnızca o turu atlar. Döngünün altına yazılan else ise döngü break ile kesilmeden bittiyse çalışır. Aramada işe yarar: bulunca break, hiç bulunamazsa else.",ornek:a`
for x in [1, 3, 5]:
    if x % 2 == 0:
        print("çift bulundu")
        break
else:
    print("hiç çift yok")`},c:{ad:"break / continue",sozdizimi:`break;
continue;`,aciklama:"break döngüden hemen çıkar, continue o turun kalanını atlayıp sonraki tura geçer. İç içe iki döngü varsa break yalnızca içtekinden çıkarır. break ayrıca switch içinde de kullanılır.",ornek:a`
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        if (i == 2) continue;
        if (i == 4) break;
        printf("%d\n", i);
    }
    return 0;
}`}}},{id:"kosullu-ifade",baslik:"Tek satırda koşullu değer (üçlü işleç)",kategori:"Kontrol akışı",niyet:["tek satır if","ternary","üçlü operatör","soru işareti iki nokta","koşullu ifade","x if c else y"],diller:{js:{ad:"kosul ? a : b",sozdizimi:"const x = kosul ? degerA : degerB;",aciklama:"Değer üreten kısa if. İç içe kullanmak okunurluğu düşürür.",ornek:a`
const puan = 72;
console.log(puan >= 50 ? "geçti" : "kaldı");`},py:{ad:"a if kosul else b",sozdizimi:"x = deger_a if kosul else deger_b",aciklama:'İki değerden birini koşula göre seçer. "geçti" if puan >= 50 else "kaldı" şöyle okunur: puan 50 ya da üstüyse "geçti", değilse "kaldı". Diğer dillerden farkı, doğru durumdaki değerin en başa yazılmasıdır.',ornek:a`
puan = 72
print("geçti" if puan >= 50 else "kaldı")`},c:{ad:"kosul ? a : b",sozdizimi:"int x = kosul ? a : b;",aciklama:"İki değerden birini koşula göre seçer. Soru işaretinden önce koşul vardır; doğruysa ilk değer, yanlışsa iki noktadan sonraki değer alınır. Yani a > b ? a : b ikisinden büyüğünü verir.",ornek:a`
#include <stdio.h>

int main(void) {
    int puan = 72;
    printf("%s\n", puan >= 50 ? "geçti" : "kaldı");
    return 0;
}`}}},{id:"fonksiyon",baslik:"Fonksiyon tanımlamak",kategori:"Fonksiyonlar",niyet:["fonksiyon yaz","fonksiyon tanımla","function","def","metot oluştur","kodu tekrar kullan","ok fonksiyonu"],diller:{js:{ad:"function / ok fonksiyonu",sozdizimi:`function ad(p1, p2) { return ...; }
const ad = (p1, p2) => ...;`,aciklama:"Bir işe ad verip istediğin kadar kullanmanı sağlar. İki yazımı vardır: function kare(x) { return x * x; } ve const kare = (x) => x * x. İkincide süslü parantez yoksa sonuç kendiliğinden döner; süslü parantez açarsan return yazman gerekir.",ornek:a`
function kare(x) { return x * x; }
const kup = (x) => x ** 3;
console.log(kare(4), kup(3));`},py:{ad:"def",sozdizimi:`def ad(p1, p2=varsayilan):
    return ...`,aciklama:'Gövde girintiyle yazılır. return yoksa None döner. Belgelemek için gövdenin ilk satırına """açıklama""".',ornek:a`
def kare(x):
    """x'in karesini döndürür."""
    return x * x

print(kare(4), kare.__doc__)`},c:{ad:"dönüş_türü ad(parametreler)",sozdizimi:"int kare(int x) { return x * x; }",aciklama:"Dönüş ve parametre türleri yazılır. Değer döndürmüyorsa void. Kullanmadan önce tanımlanmalı ya da prototipi bildirilmeli.",ornek:a`
#include <stdio.h>

int kare(int x) { return x * x; }

int main(void) {
    printf("%d\n", kare(4));
    return 0;
}`}}},{id:"return",baslik:"return: fonksiyondan değer döndürmek",kategori:"Fonksiyonlar",niyet:["return ne demek","değer döndür","dönüş değeri","return ile print farkı","fonksiyon sonucu","undefined dönüyor","none dönüyor"],diller:{js:{ad:"return",sozdizimi:"return ifade;",aciklama:"Fonksiyonu bitirir ve değeri çağırana verir. console.log ekrana yazar ama değer döndürmez; return yazılmazsa sonuç undefined olur.",ornek:a`
function yaz(x) { console.log(x * 2); }
function don(x) { return x * 2; }
console.log(yaz(3), don(3));   // undefined 6 (ondan önce yaz, 6 yazar)`},py:{ad:"return",sozdizimi:`return ifade
return a, b`,aciklama:"print ekrana yazar, return değeri geri verir. return yoksa fonksiyon None döndürür. Virgülle birden çok değer (demet) döndürülebilir.",ornek:a`
def yaz(x):
    print(x * 2)

def don(x):
    return x * 2

print(yaz(3), don(3))   # None 6 (ondan önce yaz, 6 yazar)`},c:{ad:"return",sozdizimi:"return ifade;",aciklama:"Dönüş türü void değilse her yolda bir değer döndürülmelidir; main'den 0 dönmek 'başarılı' demektir. return görülünce fonksiyon orada biter; altındaki satırlar çalışmaz.",ornek:a`
#include <stdio.h>

int mutlak(int x) {
    if (x < 0) return -x;
    return x;
}

int main(void) {
    printf("%d\n", mutlak(-5));
    return 0;
}`}}},{id:"varsayilan-parametre",baslik:"Varsayılan ve isimli parametreler",kategori:"Fonksiyonlar",niyet:["varsayılan değer","isteğe bağlı parametre","default parameter","isimli argüman","keyword argument","opsiyonel"],diller:{js:{ad:"varsayılan parametre / nesne parametresi",sozdizimi:`function f(a, b = 10) { }
function g({ x = 1, y = 2 } = {}) { }`,aciklama:'Parametreye = ile bir değer yazarsan, çağıran onu vermediğinde o değer kullanılır. Çok seçenek varsa tek bir nesne almak daha okunaklıdır: ac({ renk: "mavi" }) yazınca hangi değerin ne olduğu görünür ve sıra önemsizleşir.',ornek:a`
function selam(ad, selam = "Merhaba") { return selam + ", " + ad; }
function kutu({ en = 10, boy = 5 } = {}) { return en * boy; }
console.log(selam("Ada"), kutu({ boy: 2 }));`},py:{ad:"varsayılan ve isimli argüman",sozdizimi:"def f(a, b=10, *, sadece_isimle=False):",aciklama:"Parametreye = ile bir değer yazarsan, çağıran onu vermediğinde o değer kullanılır. Varsayılan olarak liste ya da sözlük yazma: bir kez oluşturulur ve bütün çağrılar aynısını paylaşır. Yerine None yazıp içeride yenisini oluştur.",ornek:a`
def selam(ad, selam="Merhaba"):
    return f"{selam}, {ad}"
print(selam("Ada"), selam(selam="Selam", ad="Can"))`}}},{id:"anonim-fonksiyon",baslik:"İsimsiz (anonim) fonksiyon",kategori:"Fonksiyonlar",niyet:["lambda","anonim fonksiyon","isimsiz fonksiyon","arrow function","callback","geri çağırma","fonksiyon işaretçisi"],diller:{js:{ad:"ok fonksiyonu",sozdizimi:"(x) => x * 2",aciklama:'Adı olmayan, yazıldığı yerde kullanılan kısa fonksiyondur. Başka bir fonksiyona "her eleman için bunu yap" demek için verilir: [1, 2].map((x) => x * 2). Okun solunda aldığı değer, sağında verdiği sonuç durur.',ornek:a`
const sayilar = [3, 1, 2];
console.log(sayilar.map((x) => x * 2), [...sayilar].sort((a, b) => a - b));`},py:{ad:"lambda",sozdizimi:"lambda x: x * 2",aciklama:`Tek ifadelik isimsiz fonksiyon; genellikle sorted, max, map gibi fonksiyonlara key olarak verilir. lambda k: k[1] şöyle okunur: k'yı al, k[1]'i ver. sorted'a key olarak verince "ikinci değere göre sırala" demiş olursun.`,ornek:a`
ogr = [("Can", 72), ("Ada", 90)]
print(sorted(ogr, key=lambda t: t[1]))`},c:{ad:"fonksiyon işaretçisi",sozdizimi:"int (*f)(int) = kare;",aciklama:"C'de isimsiz fonksiyon yoktur; adı olan bir fonksiyonun adresi aktarılır. Fonksiyonun adını parantezsiz yazınca adresini vermiş olursun. Örneğin qsort'a karşılaştırıcıyı böyle verirsin; qsort onu gerektikçe kendisi çağırır.",ornek:a`
#include <stdio.h>

int ikiKati(int x) { return 2 * x; }

void uygula(int *d, int n, int (*f)(int)) { for (int i = 0; i < n; i++) d[i] = f(d[i]); }

int main(void) {
    int d[] = {1, 2, 3};
    uygula(d, 3, ikiKati);
    printf("%d %d %d\n", d[0], d[1], d[2]);
    return 0;
}`}}},{id:"ozyineleme",baslik:"Özyineleme (fonksiyonun kendini çağırması)",kategori:"Fonksiyonlar",niyet:["özyineleme","recursion","kendini çağıran fonksiyon","rekürsif","faktöriyel","temel durum"],diller:{js:{ad:"özyinelemeli fonksiyon",sozdizimi:"function f(n) { if (temel) return ...; return f(daha küçük); }",aciklama:"Her özyinelemenin bir temel durumu olmalı ve her çağrı ona yaklaşmalı; yoksa yığın taşar (RangeError). Örneğin 3! hesabı 3 * 2!, o da 2 * 1! diye küçülür. 1'e gelince durulur ve sonuçlar geriye doğru çarpılır.",ornek:a`
function faktoriyel(n) { return n <= 1 ? 1 : n * faktoriyel(n - 1); }
console.log(faktoriyel(5));`},py:{ad:"özyinelemeli fonksiyon",sozdizimi:`def f(n):
    if temel: return ...
    return f(daha_kucuk)`,aciklama:"Python'un varsayılan özyineleme sınırı yaklaşık 1000'dir. Tekrarlanan alt problemleri functools.cache ile hızlandır.",ornek:a`
from functools import cache

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))`},c:{ad:"özyinelemeli fonksiyon",sozdizimi:"long f(int n) { if (n <= 1) return 1; return n * f(n - 1); }",aciklama:"Bir fonksiyonun, işin daha küçük hâli için kendini çağırmasıdır. İki şey şarttır: duracağı bir temel durum ve her çağrıda ona yaklaşmak. Durmazsa her çağrı bellekte yer tuttuğu için yer biter ve program çöker (stack overflow).",ornek:a`
#include <stdio.h>

long faktoriyel(int n) { return n <= 1 ? 1 : n * faktoriyel(n - 1); }

int main(void) {
    printf("%ld\n", faktoriyel(10));
    return 0;
}`}}},{id:"degisken",baslik:"Değişken tanımlamak",kategori:"Değişkenler ve türler",niyet:["değişken tanımla","değişken oluştur","let","const","var","atama","variable","değer sakla"],diller:{js:{ad:"let / const",sozdizimi:`let sayac = 0;
const PI = 3.14;`,aciklama:"Değişmeyecekse const, değişecekse let. var eski ve blok kapsamı olmayan bir biçimdir; kullanma.",ornek:a`
const ad = "Ada";
let yas = 30;
yas += 1;
console.log(ad, yas);`},py:{ad:"atama =",sozdizimi:`ad = deger
a, b = 1, 2`,aciklama:"Anahtar kelime ya da tür yazılmaz; ilk atama değişkeni oluşturur. Birden çok değişkene aynı anda atanabilir.",ornek:a`
ad = "Ada"
yas = 30
yas += 1
a, b = 1, 2
a, b = b, a     # takas
print(ad, yas, a, b)`},c:{ad:"tür ad = değer;",sozdizimi:`int yas = 30;
double boy = 1.74;
char harf = 'A';`,aciklama:"Türü yazmak zorunludur ve sonradan değişmez. İlk değer verilmeyen yerel değişkenin içeriği çöptür.",ornek:a`
#include <stdio.h>

int main(void) {
    int yas = 30;
    double boy = 1.74;
    char harf = 'A';
    printf("%d %.2f %c\n", yas, boy, harf);
    return 0;
}`}}},{id:"sabit",baslik:"Sabit (değişmeyen değer) tanımlamak",kategori:"Değişkenler ve türler",niyet:["sabit","constant","const","define","değişmeyen değer","sihirli sayı"],diller:{js:{ad:"const / Object.freeze()",sozdizimi:`const MAKS = 100;
const AYAR = Object.freeze({ ... });`,aciklama:"const değişkenin YENİDEN ATANMASINI engeller; içindeki nesne yine değişebilir. İçeriği de dondurmak için Object.freeze.",ornek:a`
const LISTE = [1, 2];
LISTE.push(3);          // izinli: içerik değişir
console.log(LISTE);
try { LISTE = []; } catch (e) { console.log(e.name); }`},py:{ad:"BÜYÜK_HARF adlandırma",sozdizimi:"MAKS_DENEME = 3",aciklama:"Python'da gerçek sabit yoktur; büyük harfli ad 'değiştirme' sözleşmesidir. Değişmeyen koleksiyon için demet ya da frozenset.",ornek:a`
MAKS_DENEME = 3
GUNLER = ("Pzt", "Sal", "Çar")
print(MAKS_DENEME, GUNLER[0])`},c:{ad:"const / #define / enum",sozdizimi:`const int MAKS = 100;
#define MAKS 100`,aciklama:"const türü olan salt okunur değişkendir; #define derlemeden önce metin değiştirir. Tür denetimi için const tercih edilir.",ornek:a`
#include <stdio.h>
#define KAPASITE 8

int main(void) {
    const double KDV = 0.20;
    int dizi[KAPASITE];
    printf("%zu %.2f\n", sizeof dizi / sizeof dizi[0], KDV);
    return 0;
}`}}},{id:"tur-ogrenme",baslik:"Bir değerin türünü öğrenmek",kategori:"Değişkenler ve türler",niyet:["türü ne","type","typeof","isinstance","dizi mi","sayı mı","veri tipi","tür kontrolü"],diller:{js:{ad:"typeof / Array.isArray()",sozdizimi:`typeof deger
Array.isArray(deger)`,aciklama:`typeof dizi ve null için "object" der; diziyi Array.isArray, null'u === null ile kontrol et. Yani typeof [] sonucu "array" değildir; en sık yapılan hata budur.`,ornek:a`
console.log(typeof 42, typeof "a", typeof true, typeof undefined);
console.log(typeof [], Array.isArray([]), typeof null);`},py:{ad:"type() / isinstance()",sozdizimi:`type(deger)
isinstance(deger, (int, float))`,aciklama:'type(x) değerin türünü verir, isinstance(x, int) ise "x bir int mi?" diye sorar. Koşulda isinstance daha iyidir, çünkü o türden türetilmiş sınıfları da kabul eder. Şaşırtan bir örnek: isinstance(True, int) doğrudur.',ornek:a`
print(type(42).__name__, type("a").__name__, type([]).__name__)
print(isinstance(3.5, (int, float)), isinstance(True, int))`},c:{ad:"sizeof",sozdizimi:"sizeof(tür)",aciklama:"C'de tür derleme anında bellidir; çalışma anında sorgulanmaz. sizeof bir türün bayt boyutunu verir.",ornek:a`
#include <stdio.h>

int main(void) {
    printf("int %zu, double %zu, char %zu\n", sizeof(int), sizeof(double), sizeof(char));
    return 0;
}`}}},{id:"bos-deger",baslik:"Boş değer: null, undefined, None, NULL",kategori:"Değişkenler ve türler",niyet:["null","undefined","none","boş değer","değer yok","null kontrolü","nullish","?? operatörü","is null"],diller:{js:{ad:"null / undefined / ?? / ?.",sozdizimi:`deger ?? varsayilan
nesne?.alan`,aciklama:`undefined 'henüz değer verilmedi', null 'bilerek boş' demektir. ?? yalnızca null/undefined'da varsayılanı kullanır (|| ise 0 ve ""'de de).`,ornek:a`
const ayar = { sayi: 0 };
console.log(ayar.sayi || 10, ayar.sayi ?? 10);   // 10 0
console.log(ayar.kullanici?.ad ?? "misafir");`},py:{ad:"None",sozdizimi:`if x is None:
x = deger if deger is not None else varsayilan`,aciklama:`None "burada değer yok" demektir; 0 ya da boş metin değildir. Bir şey döndürmeyen fonksiyonun sonucu da None'dır. Kontrol ederken x == None değil x is None yazılır, çünkü programda tek bir None vardır.`,ornek:a`
def bul(ad):
    return None
sonuc = bul("x")
print(sonuc is None, sonuc or "bulunamadı")`},c:{ad:"NULL",sozdizimi:"if (p == NULL) { ... }",aciklama:"Hiçbir yeri göstermeyen işaretçi. malloc ve fopen başarısız olunca NULL döner; her zaman kontrol et. NULL'ı okumak programı çökertir.",ornek:a`
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = malloc(sizeof *p);
    if (p == NULL) { printf("bellek yok\n"); return 1; }
    *p = 7; printf("%d\n", *p);
    free(p);
    return 0;
}`},sql:{ad:"NULL / IS NULL / COALESCE",sozdizimi:`WHERE sütun IS NULL
COALESCE(sütun, varsayilan)`,aciklama:`NULL 'bilinmiyor' demektir; = NULL hiçbir zaman doğru olmaz, IS NULL kullanılır. "Bilinmeyen bir şey, bilinmeyen bir şeye eşit mi?" sorusunun cevabı da bilinmez; = bu yüzden işe yaramaz. COALESCE(puan, 0) ise boş olanın yerine 0 koyar.`,ornek:a`
SELECT ad, COALESCE(puan, 0) AS puan FROM ogrenciler WHERE puan IS NULL OR puan > 80;`}}},{id:"hata-yakalama",baslik:"Hataları yakalamak",kategori:"Hatalar",niyet:["hata yakala","try catch","try except","program çökmesin","exception","hata yönetimi","istisna"],diller:{js:{ad:"try / catch / finally",sozdizimi:"try { ... } catch (e) { ... } finally { ... }",aciklama:"Hata nesnesinin name ve message alanları vardır. Asenkron kodda await'i try içine koy.",ornek:a`
try {
  JSON.parse("{bozuk");
} catch (e) {
  console.log("yakalandı:", e.name);
} finally {
  console.log("her durumda çalışır");
}`},py:{ad:"try / except / else / finally",sozdizimi:`try:
    ...
except ValueError as e:
    ...
else:
    ...
finally:
    ...`,aciklama:"Yalnızca beklediğin istisnayı adıyla yakala; çıplak except: tüm hataları yutar. else hata olmazsa çalışır.",ornek:a`
try:
    sayi = int("12a")
except ValueError as e:
    print("geçersiz:", e)
else:
    print("sayı:", sayi)
finally:
    print("bitti")`},c:{ad:"dönüş değeri ve errno",sozdizimi:"if (fonksiyon(...) == HATA) { ... }",aciklama:"C'de istisna yoktur. Fonksiyonlar başarıyı dönüş değeriyle bildirir; her çağrının sonucunu kontrol edersin.",ornek:a`
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>

int main(void) {
    errno = 0;
    char *son;
    long n = strtol("12a", &son, 10);
    if (*son != '\0') printf("geçersiz karakter: %s (okunan %ld)\n", son, n);
    return 0;
}`}}},{id:"hata-firlatma",baslik:"Kendi hatanı fırlatmak",kategori:"Hatalar",niyet:["hata fırlat","throw","raise","kendi hatam","özel hata sınıfı","geçersiz değerde hata ver"],diller:{js:{ad:"throw new Error()",sozdizimi:`throw new Error("mesaj");
class BenimHatam extends Error {}`,aciklama:"Her zaman Error nesnesi fırlat (metin değil): yığın izi taşır. throw görülünce fonksiyon orada durur ve program en yakın catch'e atlar. Yığın izi, hatanın hangi satırda çıktığını gösterir.",ornek:a`
function yasAyarla(y) {
  if (y < 0) throw new RangeError("yaş negatif olamaz");
  return y;
}
try { yasAyarla(-1); } catch (e) { console.log(e.name, e.message); }`},py:{ad:"raise",sozdizimi:`raise ValueError("mesaj")
class BenimHatam(Exception): pass`,aciklama:"Uygun yerleşik istisnayı (ValueError, TypeError, KeyError...) seç ya da Exception'dan türet. raise görülünce fonksiyon orada durur ve program en yakın except'e atlar. Doğru türü seçmek önemlidir; çağıran, except ValueError: yazarak yalnızca o hatayı yakalayabilir.",ornek:a`
class YetersizBakiye(Exception):
    pass

def cek(bakiye, tutar):
    if tutar > bakiye:
        raise YetersizBakiye(f"{tutar} > {bakiye}")
    return bakiye - tutar

try:
    cek(10, 50)
except YetersizBakiye as e:
    print("hata:", e)`}}},{id:"ekrana-yazdirma",baslik:"Ekrana yazdırmak",kategori:"Girdi ve çıktı",niyet:["ekrana yaz","yazdır","print","console.log","printf","çıktı ver","konsola yaz","satır atla"],diller:{js:{ad:"console.log()",sozdizimi:"console.log(deger1, deger2, ...)",aciklama:"Değerleri aralarında boşlukla geliştirici konsoluna yazar. Tablolar için console.table, hatalar için console.error.",ornek:a`
console.log("Merhaba", 42, [1, 2]);
console.table([{ ad: "Ada", puan: 90 }, { ad: "Can", puan: 72 }]);`},py:{ad:"print()",sozdizimi:'print(*degerler, sep=" ", end="\\n")',aciklama:'Verdiğin değerleri ekrana yazar, aralarına birer boşluk koyar ve alt satıra geçer. Aradaki işareti sep, sondakini end değiştirir: print(1, 3, sep=",") 1,3 yazar. print(1, 3) ise 1 3 yazar; virgül yalnızca iki değeri ayırır, ekrana çıkmaz.',ornek:a`
print("Merhaba", 42, [1, 2])
print("a", "b", "c", sep="-")
print("aynı ", end="")
print("satır")`},c:{ad:"printf()",sozdizimi:'printf("biçim\\n", degerler...);',aciklama:"İlk argüman biçim metnidir; %d, %f, %s yer tutucuları sırayla değerlerle doldurulur. Satır sonu için \\n yazılmalı.",ornek:a`
#include <stdio.h>

int main(void) {
    printf("Merhaba %s, %d yaşındasın.\n", "Ada", 30);
    puts("puts satır sonunu kendisi ekler");
    return 0;
}`}}},{id:"kullanicidan-girdi",baslik:"Kullanıcıdan girdi almak",kategori:"Girdi ve çıktı",niyet:["kullanıcıdan al","kullanıcıdan sayı almak","kullanıcıdan veri almak","girdi al","input","klavyeden oku","scanf","prompt","sayı iste","veri girişi"],diller:{js:{ad:"<input> + olay / prompt()",sozdizimi:"const deger = girdi.value;",aciklama:"Web sayfasında girdi bir form alanından okunur. prompt() açılır kutu gösterir ama kullanıcı deneyimi kötüdür.",ornek:a`
<label>Adın <input id="ad" /></label>
<button id="b">Selamla</button>
<p id="cikti"></p>
<script>
  document.getElementById("b").addEventListener("click", () => {
    const ad = document.getElementById("ad").value.trim();
    document.getElementById("cikti").textContent = ad ? "Merhaba " + ad : "Önce adını yaz";
  });
</script>`,tur:"html"},py:{ad:"input()",sozdizimi:`metin = input("Soru: ")
sayi = int(input())`,aciklama:"Bir satır okur ve METİN döndürür; sayı için int()/float() ile dönüştür. QUAGEN'de girdiyi Girdi kutusuna yazarsın.",ornek:a`
ad = input()
yas = int(input())
print(f"Merhaba {ad}, 10 yıl sonra {yas + 10} olacaksın.")`,stdin:`Ada
30
`},c:{ad:"scanf() / fgets()",sozdizimi:`scanf("%d", &sayi);
fgets(tampon, sizeof tampon, stdin);`,aciklama:"scanf'e değişkenin ADRESİNİ (&) verirsin; başarıyla okunan değer sayısını döndürür. Satır okumak için fgets daha güvenlidir.",ornek:a`
#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) == 2) printf("toplam: %d\n", a + b);
    else printf("iki sayı bekleniyordu\n");
    return 0;
}`,stdin:`3 4
`},html:{ad:"<input>",sozdizimi:'<input type="text" name="ad" required />',aciklama:"Form alanı; type ile tür (text, number, email, date, checkbox...) seçilir. Her alana bir <label> bağla.",ornek:a`
<form>
  <label>E-posta <input type="email" required placeholder="ada@ornek.com" /></label>
  <label>Yaş <input type="number" min="0" max="150" /></label>
  <button>Gönder</button>
</form>`}}},{id:"sinif",baslik:"Sınıf (class) tanımlamak",kategori:"Nesne yönelimli",niyet:["sınıf oluştur","class","nesne yönelimli","oop","constructor","yapıcı","init","metot","this","self"],diller:{js:{ad:"class",sozdizimi:`class Ad {
  constructor(x) { this.x = x; }
  metot() { ... }
}`,aciklama:"constructor nesne oluşturulurken çalışır; this oluşturulan nesnedir. # ile başlayan alanlar özeldir.",ornek:a`
class Hesap {
  #bakiye = 0;
  constructor(sahip) { this.sahip = sahip; }
  yatir(t) { this.#bakiye += t; return this; }
  get bakiye() { return this.#bakiye; }
}
const h = new Hesap("Ada").yatir(100).yatir(50);
console.log(h.sahip, h.bakiye);`},py:{ad:"class",sozdizimi:`class Ad:
    def __init__(self, x):
        self.x = x
    def metot(self):
        ...`,aciklama:"__init__ yapıcıdır; self nesnenin kendisidir ve her metodun ilk parametresidir. Yalnızca veri taşıyan sınıflar için @dataclass.",ornek:a`
class Hesap:
    def __init__(self, sahip):
        self.sahip = sahip
        self.bakiye = 0

    def yatir(self, t):
        self.bakiye += t
        return self

h = Hesap("Ada").yatir(100).yatir(50)
print(h.sahip, h.bakiye)`},c:{ad:"struct + fonksiyonlar",sozdizimi:`typedef struct { ... } Tur;
void tur_metot(Tur *t, ...);`,aciklama:"C'de sınıf yoktur; veri struct'ta, davranış struct'a işaretçi alan fonksiyonlarda tutulur. Yani hesap.yatir(50) yerine yatir(&hesap, 50) yazarsın. & işareti asıl hesabı göstermek içindir; koymazsan fonksiyon bir kopyayla çalışır ve asıl hesap değişmez.",ornek:a`
#include <stdio.h>

typedef struct { const char *sahip; long bakiye; } Hesap;

void yatir(Hesap *h, long t) { h->bakiye += t; }

int main(void) {
    Hesap h = { "Ada", 0 };
    yatir(&h, 100); yatir(&h, 50);
    printf("%s %ld\n", h.sahip, h.bakiye);
    return 0;
}`}}},{id:"kalitim",baslik:"Kalıtım (bir sınıftan türetmek)",kategori:"Nesne yönelimli",niyet:["kalıtım","inheritance","extends","türet","alt sınıf","super","üst sınıf","miras"],diller:{js:{ad:"extends / super",sozdizimi:`class Alt extends Ust {
  constructor(...) { super(...); }
}`,aciklama:"Alt sınıf üst sınıfın metotlarını devralır; aynı adlı metot yazarak davranışı değiştirebilir (override). super(...) üst sınıfın kurulumunu çalıştırır. Alt sınıfta constructor yazıyorsan, this kullanmadan önce super'i çağırman gerekir.",ornek:a`
class Hayvan { constructor(ad) { this.ad = ad; } ses() { return "..."; } tanit() { return this.ad + ": " + this.ses(); } }
class Kedi extends Hayvan { ses() { return "miyav"; } }
console.log(new Kedi("Pamuk").tanit());`},py:{ad:"class Alt(Ust) / super()",sozdizimi:`class Alt(Ust):
    def __init__(self, ...):
        super().__init__(...)`,aciklama:"Parantez içinde üst sınıf yazılır. Ortak davranışı paylaşmak için; 'bir ... türüdür' ilişkisi yoksa kalıtım yerine birleştirme (composition) düşün.",ornek:a`
class Hayvan:
    def __init__(self, ad):
        self.ad = ad
    def ses(self):
        return "..."
    def tanit(self):
        return f"{self.ad}: {self.ses()}"

class Kedi(Hayvan):
    def ses(self):
        return "miyav"

print(Kedi("Pamuk").tanit())`}}},{id:"tarih-saat",baslik:"Tarih ve saatle çalışmak",kategori:"Zaman ve veri biçimleri",niyet:["tarih","saat","bugünün tarihi","gün farkı","date","datetime","zaman","kaç gün kaldı","tarih biçimlendir"],diller:{js:{ad:"Date / Intl.DateTimeFormat",sozdizimi:`new Date()
new Date("2026-11-09")
tarih.toLocaleDateString("tr-TR", { ... })`,aciklama:"Aylar 0'dan başlar (Ocak = 0). İki tarih farkı milisaniyedir; güne çevirmek için 86 400 000'e böl.",ornek:a`
const bugun = new Date("2026-11-09");
const yilbasi = new Date("2027-01-01");
console.log(Math.round((yilbasi - bugun) / 864e5), "gün");
console.log(bugun.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));`},py:{ad:"datetime",sozdizimi:`from datetime import date, datetime, timedelta
date.today()
date.fromisoformat("2026-11-09")`,aciklama:"Tarih farkı timedelta'dır; .days ile gün sayısı. strftime ile biçimlendirilir.",ornek:a`
from datetime import date, timedelta
bugun = date(2026, 11, 9)
print((date(2027, 1, 1) - bugun).days, "gün")
print((bugun + timedelta(days=30)).strftime("%d.%m.%Y"))`},c:{ad:"time.h",sozdizimi:`time_t t = time(NULL);
strftime(tampon, n, "%d.%m.%Y", localtime(&t));`,aciklama:"time saniye cinsinden zaman damgası verir; strftime biçimlendirir. Zaman damgası 1 Ocak 1970'ten bu yana geçen saniyedir. Bu sayıyı localtime güne, aya ve saate ayırır; strftime da istediğin biçimde yazar.",ornek:a`
#include <stdio.h>
#include <time.h>

int main(void) {
    char t[32];
    time_t simdi = time(NULL);
    strftime(t, sizeof t, "%d.%m.%Y %H:%M", localtime(&simdi));
    printf("%s\n", t);
    return 0;
}`},sql:{ad:"date() / julianday()",sozdizimi:`date('now')
julianday(a) - julianday(b)`,aciklama:"SQLite tarihleri metin olarak saklar ve date/datetime fonksiyonlarıyla hesaplar. İki tarih arasındaki günü bulmak için julianday kullanılır: her tarihi bir gün sayısına çevirir, sonra çıkarırsın.",ornek:a`
SELECT date('2026-11-09', '+30 days') AS sonra, CAST(julianday('2027-01-01') - julianday('2026-11-09') AS INTEGER) AS gun;`}}},{id:"json",baslik:"JSON okumak ve yazmak",kategori:"Zaman ve veri biçimleri",niyet:["json","json parse","json çevir","stringify","dumps","loads","api verisi","nesneyi metne çevir"],diller:{js:{ad:"JSON.parse() / JSON.stringify()",sozdizimi:`JSON.parse(metin)
JSON.stringify(deger, null, 2)`,aciklama:"parse geçersiz JSON'da SyntaxError fırlatır. stringify'ın üçüncü argümanı girintidir.",ornek:a`
const veri = JSON.parse('{"ad": "Ada", "diller": ["js", "py"]}');
console.log(veri.diller[1]);
console.log(JSON.stringify({ ad: "Can", aktif: true }, null, 2));`},py:{ad:"json.loads() / json.dumps()",sozdizimi:`json.loads(metin)
json.dumps(deger, ensure_ascii=False, indent=2)`,aciklama:"ensure_ascii=False Türkçe karakterleri kaçışsız yazar. Dosya için json.load / json.dump.",ornek:a`
import json
veri = json.loads('{"ad": "Ada", "diller": ["js", "py"], "aktif": true}')
print(veri["aktif"], veri["diller"])
print(json.dumps({"şehir": "İzmir"}, ensure_ascii=False))`}}},{id:"bekleme",baslik:"Beklemek, gecikmeli çalıştırmak ve asenkron kod",kategori:"Zaman ve veri biçimleri",niyet:["bekle","gecikme","settimeout","sleep","async await","promise","asenkron","zamanlayıcı","bir saniye sonra"],diller:{js:{ad:"setTimeout / async–await",sozdizimi:`setTimeout(fonksiyon, ms)
await new Promise((r) => setTimeout(r, ms));`,aciklama:"JavaScript beklerken donmaz: zamanlayıcı süresi dolunca fonksiyonu çağırır. async fonksiyon içinde await ile sırayla yazılmış gibi beklenir.",ornek:a`
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
async function geriSayim() {
  for (let i = 3; i > 0; i--) { console.log(i); await bekle(200); }
  console.log("başla!");
}
geriSayim();`},py:{ad:"time.sleep() / asyncio",sozdizimi:`time.sleep(saniye)
await asyncio.sleep(saniye)`,aciklama:"time.sleep tüm programı durdurur. Aynı anda birçok bekleme için asyncio.",ornek:a`
import time
bas = time.perf_counter()
time.sleep(0.2)
print(f"{time.perf_counter() - bas:.1f} sn geçti")`},c:{ad:"timespec_get() / sleep()",sozdizimi:`timespec_get(&t, TIME_UTC);  /* C11, taşınabilir */
sleep(saniye);              /* POSIX: <unistd.h> */`,aciklama:"Standart C'de bekleme fonksiyonu yoktur; C11'in timespec_get'i ile geçen süre ölçülür. POSIX sistemlerde sleep ve nanosleep programı uyutur.",ornek:a`
#include <stdio.h>
#include <time.h>

static double simdi(void) { struct timespec t; timespec_get(&t, TIME_UTC); return t.tv_sec + t.tv_nsec / 1e9; }

int main(void) {
    double bas = simdi();
    while (simdi() - bas < 0.2) { }   /* 0.2 sn bekle */
    printf("%.1f sn geçti\n", simdi() - bas);
    return 0;
}`}}},{id:"bellek-ayirma",baslik:"Bellek ayırmak ve serbest bırakmak",kategori:"Bellek",niyet:["malloc","free","bellek ayır","dinamik bellek","bellek sızıntısı","memory leak","çöp toplayıcı","heap"],diller:{c:{ad:"malloc() / calloc() / free()",sozdizimi:`T *p = malloc(n * sizeof *p);
...
free(p);`,aciklama:"malloc istenen kadar bayt ayırır (içeriği çöptür), calloc sıfırlar. Her ayrılan blok tam bir kez free edilmelidir; edilmezse sızıntı, iki kez edilirse çökme olur.",ornek:a`
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 5;
    int *d = calloc(n, sizeof *d);
    if (!d) return 1;
    for (int i = 0; i < n; i++) d[i] = i * i;
    printf("%d\n", d[4]);
    free(d);
    d = NULL;
    return 0;
}`,not:"free ettikten sonra işaretçiyi NULL yap; serbest bırakılmış belleğe erişim (use-after-free) en tehlikeli hatalardandır."},js:{ad:"otomatik (çöp toplayıcı)",sozdizimi:"—",aciklama:"JavaScript belleği kendisi yönetir: hiçbir yerden erişilemeyen nesneler çöp toplayıcıyla silinir. Sızıntılar genellikle unutulan olay dinleyicileri ve büyüyen önbelleklerden olur.",ornek:a`
let buyuk = new Array(1e6).fill(0);
console.log(buyuk.length);
buyuk = null;  // artık erişilemez: toplayıcı geri alabilir`},py:{ad:"otomatik (başvuru sayımı)",sozdizimi:"—",aciklama:"Python nesneleri başvuru sayısı sıfıra inince silinir. del bir ADI siler, nesneyi değil.",ornek:a`
import sys
a = [1, 2, 3]
b = a
print(sys.getrefcount(a) - 1)   # 2: a ve b
del a
print(b)`}}},{id:"isaretci",baslik:"İşaretçiler ve başvurular",kategori:"Bellek",niyet:["işaretçi","pointer","adres","& operatörü","yıldız","referans","değer mi referans mı","fonksiyon değişkeni değiştirsin"],diller:{c:{ad:"* ve &",sozdizimi:`int *p = &x;
*p = 5;`,aciklama:"&x x'in adresini verir; *p p'nin gösterdiği yerdeki değerdir. Fonksiyonun çağıranın değişkenini değiştirmesi için adresini alması gerekir.",ornek:a`
#include <stdio.h>

void takas(int *a, int *b) { int t = *a; *a = *b; *b = t; }

int main(void) {
    int x = 1, y = 2;
    takas(&x, &y);
    printf("%d %d\n", x, y);
    return 0;
}`},js:{ad:"başvuru ile paylaşım",sozdizimi:"—",aciklama:"İlkel değerler (sayı, metin) kopyalanır; nesne ve diziler başvuruyla paylaşılır. Fonksiyona verilen nesneyi değiştirmek çağıranın nesnesini de değiştirir.",ornek:a`
function artir(n, nesne) { n++; nesne.n++; }
let sayi = 1; const kutu = { n: 1 };
artir(sayi, kutu);
console.log(sayi, kutu.n);   // 1 2`},py:{ad:"her şey başvuru",sozdizimi:"—",aciklama:"Değişkenler nesnelere verilen adlardır. Değiştirilebilir nesneler (liste, sözlük) fonksiyon içinde değiştirilirse çağıran da görür; sayı ve metin değiştirilemez.",ornek:a`
def ekle(liste):
    liste.append(4)
a = [1, 2, 3]
ekle(a)
print(a, a is a[:])`}}},{id:"baglanti",baslik:"Bağlantı (link) eklemek",kategori:"Web sayfası (HTML)",niyet:["link ekle","bağlantı","a etiketi","href","yeni sekmede aç","sayfaya git"],diller:{html:{ad:"<a href>",sozdizimi:'<a href="adres">metin</a>',aciklama:`href gidilecek adrestir. Yeni sekmede açmak için target="_blank" ve güvenlik için rel="noopener". Bağlantı metni nereye gittiğini anlatmalı ('buraya tıkla' değil).`,ornek:a`
<p><a href="https://developer.mozilla.org/tr/" target="_blank" rel="noopener">MDN belgeleri</a> yeni sekmede açılır.</p>
<p><a href="#alt">Sayfanın altına git</a></p>
<p><a href="mailto:destek@ornek.com">E-posta gönder</a></p>
<h3 id="alt">Alt bölüm</h3>`}}},{id:"resim",baslik:"Resim eklemek",kategori:"Web sayfası (HTML)",niyet:["resim ekle","görsel","img","fotoğraf koy","alt metni","resim boyutu"],diller:{html:{ad:"<img>",sozdizimi:'<img src="adres" alt="açıklama" width="…" height="…" />',aciklama:'alt, görseli göremeyenler (ekran okuyucu, yüklenmeme) için açıklamadır ve zorunlu sayılmalı. width/height sayfanın kaymasını önler; loading="lazy" ekran dışındakileri sonra yükler.',ornek:a`
<img src="https://picsum.photos/seed/quagen/320/180" alt="Rastgele manzara fotoğrafı" width="320" height="180" loading="lazy" />`}}},{id:"html-liste",baslik:"Madde işaretli ve numaralı liste",kategori:"Web sayfası (HTML)",niyet:["liste yap","madde işareti","numaralı liste","ul","ol","li","sıralı liste"],diller:{html:{ad:"<ul> / <ol> / <li>",sozdizimi:`<ul><li>madde</li></ul>
<ol><li>adım</li></ol>`,aciklama:"Sırası önemsiz maddeler için ul, adımlar ve sıralamalar için ol. Her maddeyi li içine yazarsın. ul başlarına nokta, ol sıra numarası koyar; numaraları kendin yazmazsın.",ornek:a`
<h4>Alışveriş</h4>
<ul><li>Süt</li><li>Ekmek</li></ul>
<h4>Kurulum</h4>
<ol><li>İndir</li><li>Kur</li><li>Çalıştır</li></ol>`}}},{id:"html-tablo",baslik:"Tablo oluşturmak",kategori:"Web sayfası (HTML)",niyet:["tablo","table","satır sütun","tr td","veri tablosu"],diller:{html:{ad:"<table>",sozdizimi:"<table><thead><tr><th>…</th></tr></thead><tbody><tr><td>…</td></tr></tbody></table>",aciklama:"Tablo yalnızca tablo verisi içindir, sayfa yerleşimi için değil. Başlık hücreleri th, veri hücreleri td.",ornek:a`
<table border="1" cellpadding="6">
  <caption>Sınav sonuçları</caption>
  <thead><tr><th>Ad</th><th>Puan</th></tr></thead>
  <tbody><tr><td>Ada</td><td>90</td></tr><tr><td>Can</td><td>72</td></tr></tbody>
</table>`}}},{id:"form",baslik:"Form oluşturmak",kategori:"Web sayfası (HTML)",niyet:["form","giriş formu","kayıt formu","buton","gönder","submit","label"],diller:{html:{ad:"<form>",sozdizimi:"<form><label>… <input /></label><button>Gönder</button></form>",aciklama:`Her alanın bir label'ı olmalı. required, type="email", min/max gibi özellikler tarayıcıda doğrulama sağlar.`,ornek:a`
<form onsubmit="event.preventDefault(); this.querySelector('output').textContent = 'Gönderildi: ' + this.eposta.value;">
  <label>E-posta <input name="eposta" type="email" required /></label>
  <label><input type="checkbox" required /> Koşulları kabul ediyorum</label>
  <button>Kayıt ol</button>
  <output></output>
</form>`},js:{ad:"submit olayı",sozdizimi:'form.addEventListener("submit", (e) => { e.preventDefault(); ... });',aciklama:"preventDefault sayfanın yenilenmesini engeller; değerleri FormData ile toplarsın. Tarayıcı form gönderilince sayfayı yeniler ve yazdığın kod sonucu gösteremeden silinir; preventDefault bu yüzden ilk satıra yazılır.",ornek:a`
<form id="f"><input name="ad" placeholder="Ad" /><button>Gönder</button></form>
<p id="o"></p>
<script>
  document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();
    const veri = Object.fromEntries(new FormData(e.target));
    document.getElementById("o").textContent = JSON.stringify(veri);
  });
</script>`,tur:"html"}}},{id:"ortalama",baslik:"Bir öğeyi ortalamak",kategori:"Görünüm (CSS)",niyet:["ortala","ortaya al","yatay ortala","dikey ortala","center","merkeze","div ortalama"],diller:{css:{ad:"flex / grid ile ortalama",sozdizimi:`.kap { display: grid; place-items: center; }
.kap { display: flex; justify-content: center; align-items: center; }`,aciklama:"Kapsayıcıya uygulanır, içindekini ortalar. Grid'de place-items tek satırda iki yönü ortalar. Yalnızca yatay ortalama için margin-inline: auto (genişliği olan blok öğe).",ornek:a`
<style>
  .kap { display: grid; place-items: center; height: 160px; background: #eef2ff; border-radius: 12px; }
  .kutu { padding: 16px 24px; background: #4f46e5; color: white; border-radius: 8px; }
</style>
<div class="kap"><div class="kutu">Tam ortadayım</div></div>`,tur:"html"}}},{id:"izgara",baslik:"Izgara (grid) yerleşimi",kategori:"Görünüm (CSS)",niyet:["grid","ızgara","sütunlara böl","kart düzeni","eşit sütun","yan yana kutular","flexbox"],diller:{css:{ad:"display: grid",sozdizimi:".kap { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; }",aciklama:"repeat(auto-fill, minmax(...)) medya sorgusuz duyarlı bir ızgara verir: ekrana sığdığı kadar sütun. Tek yönlü dizilim için flex.",ornek:a`
<style>
  .izgara { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; }
  .izgara div { background: #fde68a; padding: 18px; border-radius: 8px; text-align: center; }
</style>
<div class="izgara"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div></div>`,tur:"html"}}},{id:"renk",baslik:"Renk ve arka plan vermek",kategori:"Görünüm (CSS)",niyet:["renk ver","arka plan rengi","yazı rengi","background","color","degrade","gradient","hex renk"],diller:{css:{ad:"color / background",sozdizimi:`color: #1f2937;
background: linear-gradient(135deg, #a5b4fc, #fbcfe8);`,aciklama:"color yazı rengidir, background arka plan. Okunabilirlik için yazı ve zemin arasında yeterli kontrast olmalı (en az 4.5:1).",ornek:a`
<div style="background: linear-gradient(135deg, #a5b4fc, #fbcfe8); color: #1e1b4b; padding: 24px; border-radius: 12px; font: 600 18px system-ui;">
  Degrade arka plan, koyu yazı
</div>`,tur:"html"}}},{id:"yazi-tipi",baslik:"Yazı tipi, boyutu ve kalınlığı",kategori:"Görünüm (CSS)",niyet:["yazı tipi","font","yazı boyutu","kalın yaz","font-size","font-weight","satır aralığı"],diller:{css:{ad:"font-family / font-size / font-weight / line-height",sozdizimi:"font: 600 1.125rem/1.6 system-ui, sans-serif;",aciklama:"Boyut için rem kullan (kullanıcının tarayıcı ayarına göre ölçeklenir). Gövde metninde satır yüksekliği 1.5 civarı okunurluğu artırır.",ornek:a`
<p style="font-family: Georgia, serif; font-size: 1.25rem; line-height: 1.6">Okunaklı bir paragraf.</p>
<p style="font: 800 2rem/1.1 system-ui; letter-spacing: -0.02em">Kalın başlık</p>`,tur:"html"}}},{id:"duyarli",baslik:"Ekrana göre değişen tasarım (duyarlı)",kategori:"Görünüm (CSS)",niyet:["mobil uyumlu","duyarlı tasarım","responsive","media query","telefon görünümü","ekran genişliği"],diller:{css:{ad:"@media",sozdizimi:"@media (max-width: 600px) { seçici { ... } }",aciklama:"Belirli ekran koşullarında farklı kurallar uygular. Önce mobil için yazıp geniş ekranlarda (min-width) genişletmek yaygın yaklaşımdır.",ornek:a`
<style>
  .panel { display: flex; gap: 12px; }
  .panel div { flex: 1; padding: 16px; background: #dbeafe; border-radius: 8px; }
  @media (max-width: 500px) { .panel { flex-direction: column; } }
</style>
<div class="panel"><div>Sol</div><div>Sağ</div></div>
<p>Pencereyi daralt: kutular alt alta geçer.</p>`,tur:"html"}}},{id:"animasyon",baslik:"Geçiş ve animasyon",kategori:"Görünüm (CSS)",niyet:["animasyon","geçiş efekti","transition","hover efekti","keyframes","hareket","yumuşak geçiş"],diller:{css:{ad:"transition / @keyframes",sozdizimi:`transition: transform 200ms ease;
@keyframes ad { from { ... } to { ... } }`,aciklama:"transition bir özellik değiştiğinde yumuşak geçiş yapar; @keyframes kendi başına çalışan animasyondur. transform ve opacity'yi canlandır (hızlıdır). Hareket hassasiyeti olanlar için prefers-reduced-motion'a uy.",ornek:a`
<style>
  .btn { padding: 10px 18px; border: 0; border-radius: 10px; background: #111827; color: #fff; transition: transform 180ms ease, box-shadow 180ms ease; }
  .btn:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgb(0 0 0 / .25); }
  .nabiz { width: 14px; height: 14px; border-radius: 50%; background: #22c55e; animation: nabiz 1.2s infinite; }
  @keyframes nabiz { 50% { transform: scale(1.5); opacity: .4; } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
</style>
<button class="btn">Üzerime gel</button> <span class="nabiz" style="display:inline-block"></span>`,tur:"html"}}},{id:"kenar-golge",baslik:"Kenarlık, köşe yuvarlama ve gölge",kategori:"Görünüm (CSS)",niyet:["kenarlık","border","köşeleri yuvarla","yuvarlak köşe","kenarları yuvarlak","daire yap","border-radius","gölge","box-shadow","kart görünümü"],diller:{css:{ad:"border / border-radius / box-shadow",sozdizimi:`border: 1px solid #e5e7eb;
border-radius: 12px;
box-shadow: 0 4px 12px rgb(0 0 0 / .1);`,aciklama:"border kenar çizgisi, border-radius köşe yuvarlaklığı, box-shadow gölge ekler. border-radius: 50% kare bir öğeyi daireye çevirir. Gölgede sayılar sırayla sağa kayma, aşağı kayma ve bulanıklıktır.",ornek:a`
<div style="width: 220px; padding: 16px; border: 1px solid #e5e7eb; border-radius: 14px; box-shadow: 0 10px 24px rgb(15 23 42 / .12); font: 15px system-ui">
  <div style="width: 48px; height: 48px; border-radius: 50%; background: #f59e0b; margin-bottom: 8px"></div>
  Kart bileşeni
</div>`,tur:"html"}}},{id:"oge-secme",baslik:"Sayfadaki bir öğeyi seçmek",kategori:"Sayfa etkileşimi (DOM)",niyet:["öğe seç","elementi bul","queryselector","getelementbyid","dom","butonu seç","html elemanına eriş"],diller:{js:{ad:"querySelector() / querySelectorAll()",sozdizimi:`document.querySelector("css-seçici")
document.querySelectorAll(".sinif")`,aciklama:"CSS seçicisiyle ilk eşleşen öğeyi (yoksa null) ya da hepsini verir. Metni değiştirmek için textContent (innerHTML'e kullanıcı verisi koyma).",ornek:a`
<h3 id="baslik">Eski başlık</h3>
<ul><li class="m">bir</li><li class="m">iki</li></ul>
<script>
  document.querySelector("#baslik").textContent = "Yeni başlık";
  document.querySelectorAll(".m").forEach((li, i) => (li.textContent += " ✓"));
</script>`,tur:"html"}}},{id:"olay-dinleme",baslik:"Tıklama ve diğer olayları dinlemek",kategori:"Sayfa etkileşimi (DOM)",niyet:["tıklanınca","butona tıklama","olay","event","addeventlistener","onclick","klavye olayı","input değişince"],diller:{js:{ad:"addEventListener()",sozdizimi:'oge.addEventListener("click", (e) => { ... });',aciklama:"Bir olay olduğunda çalışacak fonksiyonu bağlar. Sık olaylar: click, input, submit, keydown.",ornek:a`
<button id="b">Tıkla</button> <span id="s">0</span>
<input id="i" placeholder="yaz..." /> <span id="c"></span>
<script>
  let n = 0;
  document.getElementById("b").addEventListener("click", () => (document.getElementById("s").textContent = ++n));
  document.getElementById("i").addEventListener("input", (e) => (document.getElementById("c").textContent = e.target.value.length + " karakter"));
</script>`,tur:"html"}}},{id:"oge-olusturma",baslik:"Sayfaya yeni öğe eklemek",kategori:"Sayfa etkileşimi (DOM)",niyet:["öğe ekle","element oluştur","createelement","append","listeye madde ekle","dinamik html"],diller:{js:{ad:"createElement() / append()",sozdizimi:`const li = document.createElement("li");
li.textContent = metin;
liste.append(li);`,aciklama:"Öğeyi oluştur, içeriğini textContent ile ver, bir ebeveyne ekle. append demeden öğe yalnızca bellekte durur, sayfada görünmez. Kullanıcının yazdığını innerHTML ile değil textContent ile koy; yazdığı şey kod gibi çalışmasın.",ornek:a`
<input id="g" placeholder="Yapılacak iş" /><button id="e">Ekle</button>
<ul id="l"></ul>
<script>
  document.getElementById("e").addEventListener("click", () => {
    const g = document.getElementById("g");
    if (!g.value.trim()) return;
    const li = document.createElement("li");
    li.textContent = g.value.trim();
    document.getElementById("l").append(li);
    g.value = "";
  });
</script>`,tur:"html"}}},{id:"veri-secme",baslik:"Veritabanından veri okumak (SELECT)",kategori:"Veritabanı (SQL)",niyet:["veri çek","select","tablodan oku","sorgu yaz","sütun seç","kayıtları listele"],diller:{sql:{ad:"SELECT … FROM … WHERE … ORDER BY … LIMIT",sozdizimi:"SELECT sütunlar FROM tablo WHERE koşul ORDER BY sütun LIMIT n;",aciklama:"Yalnızca gereken sütunları seç (SELECT * yerine). Yazım sırası: SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.",ornek:a`
SELECT ad, puan FROM ogrenciler WHERE puan IS NOT NULL ORDER BY puan DESC LIMIT 3;`}}},{id:"tablo-birlestirme",baslik:"İki tabloyu birleştirmek (JOIN)",kategori:"Veritabanı (SQL)",niyet:["iki tabloyu birleştir","join","inner join","left join","ilişkili tablo","tabloları bağla"],diller:{sql:{ad:"JOIN",sozdizimi:"SELECT … FROM a JOIN b ON a.id = b.a_id;",aciklama:"INNER JOIN yalnızca iki tarafta eşleşeni, LEFT JOIN soldaki tüm satırları (eşleşme yoksa NULL'la) getirir. Hangi satırların eşleşeceğini ON söyler: öğrencinin id'si ile kayıttaki ogrenci_id aynıysa yan yana gelirler. Hiç kursa yazılmamış öğrenciyi de görmek istiyorsan LEFT JOIN gerekir.",ornek:a`
SELECT o.ad, k.ad AS kurs
FROM ogrenciler o
LEFT JOIN kayitlar r ON r.ogrenci_id = o.id
LEFT JOIN kurslar k ON k.id = r.kurs_id
ORDER BY o.ad;`}}},{id:"veri-ekleme",baslik:"Veri eklemek, güncellemek ve silmek",kategori:"Veritabanı (SQL)",niyet:["veri ekle","insert","update","delete","kaydı güncelle","satır sil","tabloya ekle"],diller:{sql:{ad:"INSERT / UPDATE / DELETE",sozdizimi:`INSERT INTO t (a, b) VALUES (1, 2);
UPDATE t SET a = 1 WHERE id = 3;
DELETE FROM t WHERE id = 3;`,aciklama:"UPDATE ve DELETE'te WHERE'ı unutursan TÜM satırlar etkilenir. Uygulamada değerleri her zaman parametre olarak ver (SQL enjeksiyonu).",ornek:a`
INSERT INTO ogrenciler (ad, sehir, puan) VALUES ('Zeynep', 'Rize', 88);
UPDATE ogrenciler SET puan = puan + 5 WHERE sehir = 'Ankara' AND puan IS NOT NULL;
DELETE FROM ogrenciler WHERE puan IS NULL;
SELECT ad, sehir, puan FROM ogrenciler ORDER BY id;`}}},{id:"tablo-olusturma",baslik:"Tablo oluşturmak",kategori:"Veritabanı (SQL)",niyet:["tablo oluştur","create table","şema","birincil anahtar","primary key","foreign key","kısıt"],diller:{sql:{ad:"CREATE TABLE",sozdizimi:`CREATE TABLE ad (
  id INTEGER PRIMARY KEY,
  sütun TÜR NOT NULL UNIQUE CHECK (...),
  diger_id INTEGER REFERENCES diger(id)
);`,aciklama:"Kısıtlar (NOT NULL, UNIQUE, CHECK, REFERENCES) bozuk verinin girmesini veritabanı düzeyinde engeller. NOT NULL boş bırakılamaz, UNIQUE tekrar edemez, CHECK yazdığın koşula uymak zorunda, REFERENCES başka tabloda bulunmak zorunda demektir.",ornek:a`
CREATE TABLE urunler (
  id INTEGER PRIMARY KEY,
  ad TEXT NOT NULL UNIQUE,
  fiyat REAL NOT NULL CHECK (fiyat > 0)
);
INSERT INTO urunler (ad, fiyat) VALUES ('kalem', 12.5), ('defter', 45);
SELECT * FROM urunler;`}}},{id:"ilk-n",baslik:"İlk n kaydı almak / sayfalama",kategori:"Veritabanı (SQL)",niyet:["ilk 10","limit","sayfalama","pagination","ilk n eleman","top 3","offset"],diller:{sql:{ad:"LIMIT / OFFSET",sozdizimi:"SELECT … ORDER BY … LIMIT n OFFSET atla;",aciklama:"LIMIT'i her zaman ORDER BY ile kullan; yoksa hangi satırların geleceği belirsizdir. OFFSET baştan kaç satır atlanacağını söyler. LIMIT 10 OFFSET 20, 21. satırdan başlayıp 10 satır getirir; sayfa sayfa listeler böyle yapılır.",ornek:a`
SELECT ad, puan FROM ogrenciler ORDER BY puan DESC LIMIT 2 OFFSET 1;`},js:{ad:"slice()",sozdizimi:`dizi.slice(0, n)
dizi.slice((sayfa - 1) * boyut, sayfa * boyut)`,aciklama:"Dizinin bir bölümünü kopyalar. slice(0, 3) ilk üç elemanı verir: 0'dan başlar, 3'e gelmeden durur. slice(-3) son üçünü verir. Orijinal dizi aynı kalır.",ornek:a`
const d = [10, 20, 30, 40, 50];
console.log(d.slice(0, 3), d.slice(2, 4));`},py:{ad:"dilimleme / heapq.nlargest()",sozdizimi:`liste[:n]
heapq.nlargest(n, liste)`,aciklama:"Sıralı listede dilim; sırasız büyük veride en büyük n için heapq daha hızlıdır. l[:3] ilk üç elemanı verir: baştan başlar, 3. sıraya gelmeden durur. En büyük üç taneyi istiyorsan önce sorted(l, reverse=True) gerekir.",ornek:a`
import heapq
d = [40, 10, 50, 20, 30]
print(sorted(d)[:3], heapq.nlargest(2, d))`}}}],o=[["algoritma","algorithm","Bir problemi çözmek için izlenen, sonlu ve kesin adımlar dizisi."],["API","application programming interface","Bir yazılımın başka bir yazılıma sunduğu kullanım arayüzü: hangi fonksiyonlar ya da adresler, hangi girdiyle, ne döndürür."],["argüman","argument","Bir fonksiyon çağrılırken ona verilen gerçek değer. kare(4) çağrısında 4 argümandır.","fonksiyon"],["asenkron","asynchronous","Bir işin bitmesini beklerken programın durmadan başka işlere devam etmesi. JavaScript'te Promise ve async/await.","bekleme"],["birim testi","unit test","Kodun küçük bir parçasının (çoğunlukla tek fonksiyonun) beklenen sonucu verdiğini otomatik denetleyen test. QUAGEN'deki görev testleri birim testleridir."],["Big-O","big O notation","Bir algoritmanın, girdi büyüdükçe süresinin ya da belleğinin nasıl arttığını gösteren gösterim: O(1) sabit, O(n) doğrusal, O(n²) karesel."],["boolean","boolean","Yalnızca iki değeri olan tür: doğru (true/True) ya da yanlış (false/False).","kosul"],["çöp toplayıcı","garbage collector","Artık erişilemeyen nesnelerin belleğini otomatik olarak geri alan mekanizma (JavaScript, Python).","bellek-ayirma"],["derleyici","compiler","Kaynak kodu çalıştırılmadan önce bütünüyle makine koduna çeviren program (C için clang, gcc)."],["değişken","variable","Bir değere verilen ad. Değer değişebilir; ad aynı kalır.","degisken"],["dizi / liste","array / list","Sıralı eleman koleksiyonu; elemanlara 0'dan başlayan indeksle erişilir.","dizi-uzunlugu"],["döngü","loop","Bir kod bloğunun tekrar tekrar çalıştırılması (for, while).","for-dongusu"],["fonksiyon","function","Bir adı olan, girdi (parametre) alıp bir iş yapan ve sonuç döndürebilen kod bloğu.","fonksiyon"],["hata ayıklama","debugging","Programın beklenenden farklı davranmasının nedenini bulup düzeltme süreci."],["indeks","index","Bir dizideki elemanın konum numarası; çoğu dilde ilk eleman 0'dır."],["istisna","exception","Çalışma sırasında oluşan ve normal akışı kesen hata durumu; yakalanabilir (try).","hata-yakalama"],["işaretçi","pointer","Başka bir değişkenin bellek adresini tutan değişken (C).","isaretci"],["JSON","JavaScript Object Notation","Veriyi metin olarak taşımak için yaygın biçim: nesneler, diziler, metin, sayı, true/false, null.","json"],["kalıtım","inheritance","Bir sınıfın başka bir sınıfın özelliklerini ve davranışlarını devralması.","kalitim"],["kapanış","closure","Tanımlandığı ortamdaki değişkenleri hatırlayan fonksiyon; o ortam sona erse bile."],["karmaşıklık","complexity","Bir algoritmanın zaman ya da bellek gereksinimi; genellikle Big-O ile ifade edilir."],["kütüphane","library","Başkalarının yazdığı, kendi programında kullanabileceğin hazır kod topluluğu."],["metot","method","Bir nesneye ya da sınıfa ait fonksiyon: metin.upper() gibi."],["nesne","object","Veriyi (özellikler) ve o veriyle çalışan davranışı (metotlar) bir arada tutan yapı.","sinif"],["null / None","null","'Değer yok' anlamına gelen özel değer.","bos-deger"],["özyineleme","recursion","Bir fonksiyonun problemi küçültüp kendini yeniden çağırması.","ozyineleme"],["parametre","parameter","Fonksiyon tanımında, çağrıldığında alacağı değer için ayrılan ad. def kare(x) tanımında x parametredir.","fonksiyon"],["refaktör","refactoring","Kodun davranışını değiştirmeden yapısını iyileştirmek (okunurluk, tekrar azaltma)."],["sınıf","class","Aynı türden nesneler için kalıp: hangi özelliklere ve metotlara sahip olacaklarını tanımlar.","sinif"],["söz dizimi","syntax","Bir dilin yazım kuralları; uyulmazsa kod hiç çalışmaz (SyntaxError)."],["sözlük","dictionary / map","Anahtarla değere erişilen koleksiyon.","anahtar-deger"],["tanımsız davranış","undefined behavior","C'de standardın sonucunu tanımlamadığı durum (dizi dışına yazmak gibi); program çalışıyor görünse bile yanlıştır."],["tür","type","Bir değerin çeşidi: tam sayı, ondalıklı sayı, metin, liste...","tur-ogrenme"],["yorumlayıcı","interpreter","Kodu satır satır okuyup doğrudan çalıştıran program (Python, tarayıcıdaki JavaScript motoru)."],["yığın (stack)","stack","Son giren ilk çıkar (LIFO) veri yapısı; ayrıca fonksiyon çağrılarının tutulduğu bellek bölgesi."],["kuyruk","queue","İlk giren ilk çıkar (FIFO) veri yapısı."],["hash tablosu","hash table","Anahtarı bir hash fonksiyonuyla konuma çevirerek ortalama O(1) erişim sağlayan yapı; sözlüklerin temeli.","anahtar-deger"],["SQL enjeksiyonu","SQL injection","Kullanıcı girdisinin sorgu metnine doğrudan eklenmesiyle saldırganın kendi SQL'ini çalıştırması. Parametreli sorgularla önlenir.","veri-ekleme"],["DOM","Document Object Model","Tarayıcının HTML sayfasını JavaScript'ten erişilebilen bir nesne ağacı olarak temsil etmesi.","oge-secme"],["git","git","Kodun sürüm geçmişini tutan ve birlikte çalışmayı sağlayan sürüm kontrol sistemi."]].map(([e,i,s,d])=>({id:e.toLocaleLowerCase("tr").replace(/[çğıöşü]/g,k=>({ç:"c",ğ:"g",ı:"i",ö:"o",ş:"s",ü:"u"})[k]).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),terim:e,ing:i,tanim:s,kavram:d||null}));window.KD_REHBER={DILLER:r,KATEGORILER:l,KAVRAMLAR:t,TERIMLER:o,SQL_DB:n}})();
;
/* assets/js/rehber-ara.js */
(function(E){const I={ç:"c",ğ:"g",ı:"i",ö:"o",ş:"s",ü:"u",â:"a",î:"i",û:"u"},p=a=>String(a||"").toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g,o=>I[o]).replace(/[^a-z0-9+#]+/g," ").trim(),b=new Set("istiyorum istiyom isterim istedim istiyoruz nasil nasıl yapmak yapma yaparim yapabilirim yapilir yapiyorum yap yapalim bir ve ile icin ben bunu sunu bunun lazim gerek gerekiyor acaba mi mu misin musun ne nedir neydi demek anlami olarak kodla kodda kodu yazmak yazarim yazilir yaz yazdirmak? de da ki the how to a an of in is what do does i want ornek orneği ornegi soyle bir sey sey seyi olan olarak var midir hangi diye uzerinde icinde bana bize sen biri lutfen kullanilir kullanmak kullanimi kullanma sekli seklinde dilinde dili".split(" "));b.delete("yazdirmak?");const M={javascript:"js",js:"js",node:"js",react:"js",python:"py",py:"py",sql:"sql",sqlite:"sql",html:"html",css:"css"},_=/\b(ne demek|nedir|anlami|anlamı|ne ise yarar|ne işe yarar|tanimi|tanımı)\b/;let h=null;function D(a){const o=a.KAVRAMLAR.map(t=>{const c=[t.baslik,...t.niyet].map(k=>p(k).split(" ").filter(g=>g&&!b.has(g))),R=new Set;for(const k in t.diller){const g=t.diller[k].ad;for(const d of g.split(/[\s/,.()<>=:;*]+/)){const f=p(d).replace(/\s+/g,"");f.length>=2&&R.add(f)}}return{k:t,ifadeler:c,adlar:R}}),l=new Map;for(const t of o)for(const c of new Set(t.ifadeler.flat()))l.set(c,(l.get(c)||0)+1);const u=o.length,n=t=>Math.log(1+u/(l.get(t)||.5)),s=a.TERIMLER.map(t=>({t,kelimeler:p(t.terim+" "+t.ing).split(" ").filter(c=>c&&!b.has(c))}));return h={R:a,belgeler:o,idf:n,terimler:s,n:a.TERIMLER.length},h}function K(a,o){if(a===o)return 1;const l=a.length<o.length?a:o,u=l===a?o:a;if(l.length<4)return 0;let n=0;for(;n<l.length&&l[n]===u[n];)n++;const s=Math.min(5,l.length);return n>=s&&(n===l.length||n>=5)?n===l.length?.9:.75:0}const L=(a,o)=>o.reduce((l,u)=>Math.max(l,K(a,u)),0);function T(a,o={}){const l=o.veri||E.KD_REHBER;(!h||h.R!==l||h.n!==l.TERIMLER.length)&&D(l);const u=p(a);let n=o.dil||null;const s=[],t=u.split(" ").filter(Boolean);for(let i=0;i<t.length;i++){const e=t[i],r=e.replace(/(de|da|te|ta|deki|daki|dan|den|ta|ile)$/,"");if(M[e]||M[r]){n=n||M[e]||M[r];continue}if(e==="c"&&(i===t.length-1||/^(de|da|dilinde|dili|ile|icin|ile)$/.test(t[i+1]||"")||i===0)){n=n||"c";continue}b.has(e)||s.push(e)}const c=_.test(String(a).toLocaleLowerCase("tr")),{belgeler:R,idf:k,terimler:g}=h,d=[];if(s.length){for(const i of R){let e=0;for(const r of i.ifadeler){if(!r.length)continue;let m=0,y=0,j=0;for(const v of r){const S=k(v);j+=S;const A=L(v,s);A&&(m++,y+=S*A)}if(!m)continue;const B=y/j;let w=y*(.5+B);m===r.length&&(w+=4+2*r.length),r.length>1&&(" "+s.join(" ")+" ").includes(" "+r.join(" ")+" ")&&(w+=4),e=Math.max(e,w)+w*.15}for(const r of s)i.adlar.has(r.replace(/\s+/g,""))&&(e+=14);e<=0||(n&&(e+=i.k.diller[n]?3:-6),c&&(e-=1),d.push({tur:"kavram",id:i.k.id,puan:e,kavram:i.k}))}for(const{t:i,kelimeler:e}of g){let r=0;for(const y of e)L(y,s)>=.9&&r++;if(!r)continue;let m=r/e.length*10+(r===e.length?4:0);c&&(m+=8),r===e.length&&s.length<=e.length+1&&(m+=3),d.push({tur:"terim",id:i.id,puan:m,terim:i})}}d.sort((i,e)=>e.puan-i.puan);const f=d[0]?d[0].puan:0,z=d.filter(i=>i.puan>=Math.max(4,f*.35)).slice(0,o.limit||8),q=f?Math.min(1,f/26)*(z[1]?Math.min(1,.55+(f-z[1].puan)/f):1):0;return{dil:n,kelimeler:s,tanimSorusu:c,guven:Math.round(q*100)/100,sonuclar:z}}E.KD_REHBER_ARA=T,E.KD_REHBER_NORM=p})(typeof window<"u"?window:globalThis);
;
/* assets/js/rehber.js */
(function(){const u=window.KD_REHBER,W=window.KD_REHBER_ARA,d=(e,t=document)=>t.querySelector(e),y=(e,t=document)=>[...t.querySelectorAll(e)],o=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),T=matchMedia("(prefers-reduced-motion: reduce)").matches,g=d("#ana"),B=d("#yan"),L=["js","py","c","sql","html","css"],D=e=>u.KAVRAMLAR.find(t=>t.id===e),C=(e,t)=>t.tur||e,V=e=>e==="html"?"html":e==="css"?"css":e==="sql"?"sql":e==="c"?"c":e==="py"?"py":"js",E=(e,t)=>window.KD&&KD.hlDoc?KD.hlDoc(e,V(t)).join(`
`):o(e),$=e=>window.KD&&KD.md?KD.md(e):o(e);let m="tum";try{m=localStorage.getItem("kd-rehber-dil")||"tum"}catch{}m!=="tum"&&!u.DILLER[m]&&(m="tum");let w=null,H=null;KD.hesapYok?(w=!1,H=!1):fetch("/api/health").then(e=>e.json()).then(e=>{w=!!e.ai,H=!!e.c}).catch(()=>{w=!1,H=!1});const A=e=>(window.KD_GUNLUK||{})[e];let q=!1;const O=()=>Promise.all([K("rehber-gunluk"),K("rehber-gunluk2"),K("terim").then(()=>window.KD_TERIM.sozlukEkle())]).catch(()=>{}).then(()=>{q=!0}),x=e=>window.KD_TERIM?window.KD_TERIM.T[e]:null,X=e=>{window.KD_TERIM&&y(e,g).forEach(t=>window.KD_TERIM.isaretle(t,{kap:g}))},ee=e=>e.split(/(?<=[.!?”])\s(?=[A-ZÇĞİÖŞÜ“])/).slice(0,2).join(" "),ae=e=>e.split(/(?<=[.!?”])\s(?=[A-ZÇĞİÖŞÜ“])/)[0];function G(){const e=t=>u.KAVRAMLAR.filter(a=>a.diller[t]).length;d("#dil-sec").innerHTML=[["tum","Tüm diller",u.KAVRAMLAR.length]].concat(L.map(t=>[t,u.DILLER[t].ad,e(t)])).map(([t,a,s])=>`<button role="tab" aria-selected="${m===t}" data-dil="${t}" style="--c:${t==="tum"?"var(--ink)":u.DILLER[t].renk}"><i class="dot"></i>${o(a)}<small>${s}</small></button>`).join(""),y("#dil-sec button").forEach(t=>t.onclick=()=>{m=t.dataset.dil;try{localStorage.setItem("kd-rehber-dil",m)}catch{}G(),z()})}function I(e){const t=u.KAVRAMLAR.filter(l=>m==="tum"||l.diller[m]),a=u.KATEGORILER.map((l,n)=>({kat:l,i:n,ks:t.filter(r=>r.kategori===l)})).filter(l=>l.ks.length),s=e?(D(e)||{}).kategori:null;B.innerHTML=`
      <div class="side-head"><b>${m==="tum"?"Tüm konular":o(u.DILLER[m].ad)}</b><span>${t.length}</span></div>
      ${a.map(l=>`<details ${!e||l.kat===s?"open":""}><summary>${o(l.kat)}<span>${l.ks.length}</span></summary>
        <ul>${l.ks.map(n=>`<li><a href="#/k/${n.id}${m!=="tum"?"/"+m:""}" class="${n.id===e?"on":""}">${o(m!=="tum"&&n.diller[m]?n.diller[m].ad:n.baslik)}</a></li>`).join("")}</ul></details>`).join("")}
      <a class="side-terim" href="#/terimler">Terimler sözlüğü <span>${u.TERIMLER.length}</span></a>`;const i=d(".on",B);i&&i.scrollIntoView({block:"nearest"})}const M=["büyük harf yapmak istiyorum","listeyi büyükten küçüğe sıralamak","iki tabloyu birleştirmek","div'i ortalamak","python'da kullanıcıdan sayı almak","tekrar eden elemanları silmek","return ne demek","c'de bellek ayırmak"];function P(e=""){d("#mini-ara").hidden=!0;const t=u.KAVRAMLAR.reduce((i,l)=>i+Object.keys(l.diller).length,0);g.innerHTML=`
      <section class="hero">
        <p class="kicker">Kütüphane</p>
        <h1>Ne yapmak istediğini <mark>kendi cümlenle</mark> yaz.</h1>
        <p class="lead">Komutun adını bilmene gerek yok. Ne işe yaradığını günlük dille okur, örneği burada çalıştırır, en sık yapılan hatayı yan yana görürsün.</p>
        <form class="big-search" id="ara-form" role="search">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          <input id="ara-girdi" type="search" autocomplete="off" spellcheck="false" aria-label="Ne yapmak istiyorsun?" value="${o(e)}" />
          <span class="ph" id="ph" aria-hidden="true"></span>
          <button class="go">Bul<kbd aria-hidden="true">↵</kbd></button>
        </form>
        <div class="chips">${M.slice(0,6).map((i,l)=>`<button type="button" class="chip" style="--i:${l}" data-q="${o(i)}">${o(i)}</button>`).join("")}</div>
      </section>
      <section id="sonuc" class="sonuc" aria-live="polite"></section>
      <section class="kats rv" id="kats">
        <header class="sec-h"><h2>Konulara göz at</h2><p>${u.KAVRAMLAR.length} konu, ${t} örnek. Merak ettiğin başlıktan başla.</p></header>
        <div class="kat-grid">${u.KATEGORILER.map((i,l)=>{const n=u.KAVRAMLAR.filter(r=>r.kategori===i&&(m==="tum"||r.diller[m]));return n.length?`<a class="kat" href="#/kategori/${l}" style="--i:${l}"><b>${o(i)}</b><small data-kat="${o(i)}">${o((window.KD_GUNLUK_KAT||{})[i]||"")}</small><span class="kat-say">${n.length} konu</span></a>`:""}).join("")}</div>
      </section>`;const a=d("#ara-girdi");te(a),d("#ara-form").onsubmit=i=>{i.preventDefault();const l=a.value.trim();l&&J("#/ara/"+encodeURIComponent(l))};let s;a.oninput=()=>{clearTimeout(s),s=setTimeout(()=>{const i=a.value.trim();history.replaceState(null,"",i?"#/ara/"+encodeURIComponent(i):"#/"),N(i,!1)},160)},a.onkeydown=i=>{const l=y("#sonuc [data-sec]");i.key==="ArrowDown"&&l.length&&(i.preventDefault(),l[0].focus())},y(".chip").forEach(i=>i.onclick=()=>{a.value=i.dataset.q,a.dispatchEvent(new Event("input")),N(i.dataset.q,!0)}),pe(),O().then(()=>y("[data-kat]").forEach(i=>i.textContent=(window.KD_GUNLUK_KAT||{})[i.dataset.kat]||"")),e?N(e,!0):setTimeout(()=>a.focus({preventScroll:!0}),50)}function te(e){const t=d("#ph");if(!t)return;const a=()=>t.style.opacity=e.value?0:1;if(e.addEventListener("input",a),a(),T){t.textContent=M[0];return}let s=0,i=0,l=!1;const n=()=>{if(!document.body.contains(t))return;const r=M[s%M.length];i+=l?-1:1,t.textContent=r.slice(0,i);let p=l?22:48;!l&&i===r.length?(l=!0,p=1600):l&&i===0&&(l=!1,s++,p=320),setTimeout(n,p)};n()}function ie(e,t){return`<div class="eq">${L.filter(a=>e.diller[a]).map(a=>`<a href="#/k/${e.id}/${a}" class="eq-i ${a===t?"on":""}" style="--c:${u.DILLER[a].renk}"><span class="lb">${u.DILLER[a].kisa}</span><code>${o(e.diller[a].ad)}</code></a>`).join("")}</div>`}function N(e,t){const a=d("#sonuc");if(!a)return;if(d("#kats").classList.toggle("dim",!!e),!e){a.innerHTML="";return}const s=W(e,{dil:m!=="tum"?m:void 0}),i=s.sonuclar.filter(c=>c.tur==="kavram"),l=s.sonuclar.filter(c=>c.tur==="terim");if(!s.sonuclar.length){a.innerHTML=`<div class="bos"><b>Bunu henüz tanıyamadım.</b><p>Daha basit kelimelerle dene (ör. “listeyi sırala”, “metni böl”) ya da bir dil belirt (“python'da …”).</p>${Q(e,s)}</div>`,Y(e,s);return}const n=s.sonuclar[0];let r="";if(n.tur==="kavram"){const c=n.kavram,b=s.dil&&c.diller[s.dil]?s.dil:m!=="tum"&&c.diller[m]?m:L.find(S=>c.diller[S]),f=c.diller[b];r=`
        <article class="niyet">
          <header>
            <div><p class="nk">${s.guven>=.6?"Aradığın bu":"En yakın bulduğum bu"} ${s.dil?`· <span class="dil-pill" style="--c:${u.DILLER[s.dil].renk}">${u.DILLER[s.dil].ad}</span>`:""}</p>
            <h2>${o(c.baslik)}</h2></div>
          </header>
          <div class="niyet-body">
            <div class="cevap">
              ${A(c.id)?`<p class="ne">${o(A(c.id).ne)}</p>`:""}
              <p class="cv-ad"><span class="dil-pill" style="--c:${u.DILLER[b].renk}">${u.DILLER[b].ad}</span><code>${o(f.ad)}</code></p>
              <p>${$(f.aciklama)}</p>
              <pre class="code mini"><code>${E(f.sozdizimi,C(b,f))}</code></pre>
              <div class="row"><a class="btn primary" href="#/k/${c.id}/${b}" data-sec>Konuyu aç ve dene →</a><span class="muted small">${o(c.kategori)}</span></div>
            </div>
            <div class="ornek-on"><p class="muted small">Örnek</p><pre class="code" tabindex="0"><code>${E(f.ornek,C(b,f))}</code></pre></div>
          </div>
          <footer><p class="muted small">Diğer dillerde</p>${ie(c,b)}</footer>
        </article>`}else{const c=n.terim;r=`<article class="niyet terim-k"><header><div><p class="nk">Terim</p><h2>${o(c.terim)} <small>${o(c.ing)}</small></h2></div></header><div class="niyet-body"><p class="tanim">${x(c.id)?$(x(c.id).gunluk):o(c.tanim)}</p><a class="btn primary" href="#/terimler/${c.id}" data-sec>Örneğini gör</a> ${c.kavram?`<a class="btn" href="#/k/${c.kavram}" data-sec>İlgili kavram: ${o(D(c.kavram).baslik)} →</a>`:""}</div></article>`}const p=i.filter(c=>c!==n),h=l.filter(c=>c!==n);a.innerHTML=`${r}
      ${p.length?`<div class="diger"><p class="muted small">Bunlardan biri de olabilir</p><ul>${p.map((c,b)=>`<li style="--i:${b}"><a href="#/k/${c.id}${s.dil&&c.kavram.diller[s.dil]?"/"+s.dil:""}" data-sec><b>${o(c.kavram.baslik)}</b><span>${L.filter(f=>c.kavram.diller[f]).map(f=>`<i style="--c:${u.DILLER[f].renk}">${u.DILLER[f].kisa}</i>`).join("")}</span></a></li>`).join("")}</ul></div>`:""}
      ${h.length?`<div class="diger diger-t"><p class="muted small">Terimler</p><ul>${h.map((c,b)=>`<li style="--i:${b}"><a href="#/terimler/${c.id}" data-sec><b>${o(c.terim.terim)}</b><span class="muted">${o(c.terim.tanim)}</span></a></li>`).join("")}</ul></div>`:""}
      ${Q(e,s)}`;const v=y("[data-sec]",a);v.forEach((c,b)=>c.onkeydown=f=>{f.key==="ArrowDown"&&(f.preventDefault(),(v[b+1]||c).focus()),f.key==="ArrowUp"&&(f.preventDefault(),(v[b-1]||d("#ara-girdi")).focus())}),Y(e,s),t&&a.scrollIntoView({behavior:T?"auto":"smooth",block:"start"})}function Q(e,t){return`<div class="ai" id="ai"><div class="ai-h"><span class="ai-ico" aria-hidden="true">✦</span><div><b>Asistana sor</b><p class="muted small" id="ai-not">${w===!1?"Yapay zekâ asistanı şu an kapalı. Yukarıdaki sonuçları Kütüphane'nin kendi araması buldu.":t.guven<.5?"Emin olamadım. Asistan sorunu baştan yorumlayıp örnekli bir cevap yazabilir.":"Daha ayrıntılı açıklama ya da farklı bir örnek istersen."}</p></div>
      <button class="btn" id="ai-sor" ${w===!1?"disabled":""}>Sor</button></div><div class="ai-cevap" id="ai-cevap" hidden></div></div>`}function Y(e,t){const a=d("#ai-sor");a&&(a.onclick=async()=>{const s=d("#ai-cevap");a.disabled=!0,s.hidden=!1,s.innerHTML='<div class="yaziyor"><i></i><i></i><i></i></div>';try{const i=t.sonuclar.filter(r=>r.tur==="kavram").slice(0,6).map(r=>({id:r.id,baslik:r.kavram.baslik,ad:Object.values(r.kavram.diller).map(p=>p.ad).join(" | ")})),l=await fetch("/api/rehber/sor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({soru:e,dil:t.dil||(m!=="tum"?m:null),adaylar:i})}),n=await l.json();if(!l.ok)throw new Error(n.error||"Asistan yanıt veremedi.");s.innerHTML=ne(n.cevap)+(n.kavramlar&&n.kavramlar.length?`<p class="muted small">Kütüphane'de: ${n.kavramlar.filter(D).map(r=>`<a href="#/k/${r}">${o(D(r).baslik)}</a>`).join(", ")}</p>`:"")}catch(i){s.innerHTML=`<p class="hata">${o(i.message)}</p>`,/kapalı/.test(i.message)&&(w=!1)}finally{a.disabled=w===!1}})}function ne(e){return String(e).split(/```(\w*)\n?([\s\S]*?)```/).map((t,a,s)=>{if(a%3===1)return"";if(a%3===2){const i={javascript:"js",js:"js",python:"py",py:"py",c:"c",sql:"sql",html:"html",css:"css"}[s[a-1]]||"js";return`<pre class="code"><code>${E(t.replace(/\n$/,""),i)}</code></pre>`}return t.split(/\n{2,}/).filter(i=>i.trim()).map(i=>`<p>${$(i.trim())}</p>`).join("")}).join("")}let R=null;function se(e,t){const a=D(e);if(!a)return F();d("#mini-ara").hidden=!1;const s=L.filter(k=>a.diller[k]),i=s.includes(t)?t:s.includes(m)?m:s[0],l=a.diller[i],n=C(i,l),r=u.KATEGORILER.indexOf(a.kategori),p=u.KAVRAMLAR.filter(k=>k.kategori===a.kategori),h=p.indexOf(a),v=p[h-1],c=p[h+1],b=A(a.id),f=b&&b.hata[i],S=i==="html"||i==="css"?i:V(i),Z=f&&["js","py","sql"].includes(n)&&!/input\(|prompt\(|localStorage|while|sleep|setTimeout/.test(f[0]+f[1]),ke=n==="py"||n==="c";document.title=`${l.ad} · ${a.baslik} — QUAGEN Kütüphane`,g.innerHTML=`
      <article class="kv">
        <nav class="iz" aria-label="Konum"><a href="#/">Kütüphane</a><span>/</span><a href="#/kategori/${r}">${o(a.kategori)}</a></nav>
        <h1>${o(a.baslik)}</h1>
        <div class="kv-tabs" role="tablist">${s.map(k=>`<a role="tab" aria-selected="${k===i}" href="#/k/${a.id}/${k}" style="--c:${u.DILLER[k].renk}"><i class="dot"></i>${u.DILLER[k].ad}</a>`).join("")}</div>

        ${b?`<section class="kv-ne"><h2>Ne işe yarar?</h2><p>${$(b.ne)}</p><h3>Ne zaman gerekir?</h3><ul>${b.zaman.map(k=>`<li>${$(k)}</li>`).join("")}</ul></section>`:""}

        <section class="kv-yaz">
          <header><h2>${u.DILLER[i].ad} ile nasıl yazılır?</h2><button class="btn ghost" id="kopyala-ad" aria-label="Adı kopyala">Kopyala</button></header>
          <p class="kv-komut"><code>${o(l.ad)}</code></p>
          <pre class="code" tabindex="0"><code>${E(l.sozdizimi,n)}</code></pre>
          <p class="kv-acik">${$(l.aciklama)}</p>
          ${l.not?`<aside class="dikkat"><b>Dikkat</b><p>${$(l.not)}</p></aside>`:""}
        </section>

        ${n==="sql"?oe(re(l.ornek)):""}
        <section class="blok dene">
          <div class="dene-h"><h2>Kendin dene</h2>
            <div class="dene-btn"><button class="btn ghost" id="sifirla">Sıfırla</button><button class="btn primary" id="calistir">Çalıştır <kbd>Ctrl ↵</kbd></button></div></div>
          <div class="ed" id="ed"></div>
          ${ke?`<details class="stdin" ${l.stdin?"open":""}><summary>Programa yazılacak girdi</summary><textarea id="stdin" aria-label="Program girdisi" rows="3" spellcheck="false" placeholder="Programın input() / scanf ile okuyacağı satırlar">${o(l.stdin||"")}</textarea></details>`:""}
          <div class="cikti" id="cikti"><p class="muted small bekleyen">${n==="sql"?"Çalıştırdığın sorgunun sonucu burada görünür.":n==="html"||n==="css"?"":"Kodu değiştirip yeniden çalıştırabilirsin."} ${n==="c"?"C, tarayıcında gerçek clang ile derlenir; ilk seferde derleyici indirilir (~22 MB).":n==="py"?"Python ilk çalıştırmada birkaç saniyede yüklenir.":""}</p></div>
          ${n==="html"?'<div class="onizleme" id="onizleme"></div>':""}
        </section>

        <div id="satirlar"></div>

        ${f?`<section class="kv-hata"><h2>Sık yapılan hata</h2>
          <div class="kv-iki"><div class="yanlis"><b>Böyle yazarsan</b><pre class="code" tabindex="0"><code>${E(f[0],S)}</code></pre><div class="kv-sonuc" data-sonuc="1"></div>${Z?'<button class="btn" data-dene="0">Çalıştır, kendin gör</button>':""}</div>
          <div class="dogru"><b>Böyle yaz</b><pre class="code" tabindex="0"><code>${E(f[1],S)}</code></pre><div class="kv-sonuc" data-sonuc="2"></div>${Z?'<button class="btn" data-dene="1">Çalıştır, kendin gör</button>':""}</div></div>
          <p class="kv-neden"><b>Neden?</b> ${$(f[2])}</p></section>`:""}

        ${s.length>1?`<section class="blok"><h3>Öteki dillerde</h3><table class="esd"><tbody>${s.filter(k=>k!==i).map(k=>`<tr><td><a href="#/k/${a.id}/${k}" class="dil-pill" style="--c:${u.DILLER[k].renk}">${u.DILLER[k].ad}</a></td><td><code>${o(a.diller[k].ad)}</code></td><td class="muted">${$(a.diller[k].aciklama.split(/(?<=\.)\s/)[0])}</td></tr>`).join("")}</tbody></table></section>`:""}

        <nav class="komsu">${v?`<a href="#/k/${v.id}/${v.diller[i]?i:""}"><small>← Önceki</small><b>${o(v.baslik)}</b></a>`:"<span></span>"}${c?`<a class="sag" href="#/k/${c.id}/${c.diller[i]?i:""}"><small>Sonraki →</small><b>${o(c.baslik)}</b></a>`:""}</nav>
      </article>`;const he=n==="html"?"htmlmixed":n==="sql"?"text/x-sqlite":n==="c"?"text/x-csrc":n==="py"?"python":"javascript";if(R=window.CodeMirror?CodeMirror(d("#ed"),{value:l.ornek,mode:he,lineNumbers:!0,theme:"kodera",indentUnit:n==="py"?4:2,tabSize:4,autoCloseBrackets:!0,viewportMargin:1/0,extraKeys:{"Ctrl-Enter":()=>j(),"Cmd-Enter":()=>j(),Tab:k=>k.replaceSelection(" ".repeat(k.getOption("indentUnit")))}}):null,!R){const k=document.createElement("textarea");k.className="ta",k.value=l.ornek,d("#ed").append(k),R={getValue:()=>k.value,setValue:fe=>k.value=fe}}const j=()=>de(n,R.getValue(),d("#stdin")?d("#stdin").value:"");d("#calistir").onclick=j,d("#sifirla").onclick=()=>{R.setValue(l.ornek),d("#cikti").innerHTML='<p class="muted small">Örnek sıfırlandı.</p>'},d("#kopyala-ad").onclick=k=>{navigator.clipboard&&navigator.clipboard.writeText(l.ad.replace(/ \/ .*$/,"")),k.target.textContent="Kopyalandı",setTimeout(()=>k.target.textContent="Kopyala",1200)},y("[data-dene]").forEach(k=>k.onclick=()=>{R.setValue(f[k.dataset.dene]),j(),d(".dene").scrollIntoView({behavior:T?"auto":"smooth",block:"start"})}),n==="html"&&j(),le(l.ornek,n),ce(a.id,i),X(".kv-acik, .kv-neden, .dikkat p"),g.focus({preventScroll:!0}),window.scrollTo({top:0,behavior:"auto"})}const _={},K=e=>_[e]=_[e]||new Promise((t,a)=>{const s=document.createElement("script");s.src=KD.adres(`assets/js/${e}.js`),s.onload=t,s.onerror=()=>{delete _[e],a(new Error(e))},document.head.append(s)});async function le(e,t){const a=d("#satirlar");try{await Promise.all([K("neden"),K("ifade")]),a.isConnected&&(a.innerHTML=window.KD_NEDEN.ornekHtml(e,t,window.KD_IFADE))}catch{}}function re(e){const t=[];for(const a of u.SQL_DB.matchAll(/CREATE TABLE (\w+) \((.+)\);/g)){if(!new RegExp(`\\b${a[1]}\\b`).test(e))continue;const s=a[2].split(",").map(r=>r.trim().split(" ")[0]),i=new RegExp(`INSERT INTO ${a[1]}(?: \\(([^)]*)\\))? VALUES (.+);`).exec(u.SQL_DB),l=i&&i[1]?i[1].split(", "):s,n=i?[...i[2].matchAll(/\(([^)]*)\)/g)].map((r,p)=>{const h=r[1].split(", ").map(v=>v.replace(/^'|'$/g,""));return s.map(v=>l.includes(v)?h[l.indexOf(v)]:String(p+1))}):[];t.push({ad:a[1],bas:s,satir:n})}return t}const oe=e=>`<section class="blok kaynak"><h3>${e.length>1?"Sorgunun baktığı tablolar ve sonuç":e.length?"Sorgunun baktığı tablo ve sonuç":"Sorgunun sonucu"}</h3><div class="kaynak-ic">${e.map(t=>`<div class="tbl" tabindex="0" role="group" aria-label="${t.ad} tablosu"><table><caption>${t.ad}</caption><thead><tr>${t.bas.map(a=>`<th scope="col">${a}</th>`).join("")}</tr></thead><tbody>${t.satir.map(a=>`<tr>${a.map(s=>`<td class="${s==="NULL"?"null":/^\d+$/.test(s)?"num":""}">${o(s)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("")}</div></section>`,U=(e,t,a=50)=>`<div class="tbl"><table>${t?`<caption>${t}</caption>`:""}<thead><tr>${e.columns.map(s=>`<th>${o(s)}</th>`).join("")}</tr></thead><tbody>${e.values.slice(0,a).map(s=>`<tr>${s.map(i=>`<td class="${i===null?"null":typeof i=="number"?"num":""}">${i===null?"NULL":o(i)}</td>`).join("")}</tr>`).join("")}</tbody></table><p class="muted small">${e.values.length>a?`Toplam ${e.values.length} satır; ilk ${a} tanesi burada`:`${e.values.length} satır`}</p></div>`;async function ce(e,t){const a=d("#cikti .bekleyen"),s=d(".kaynak-ic"),i=y("[data-sonuc]");try{await K("rehber-cikti")}catch{return}const l=(window.KD_REHBER_CIKTI[e]||{})[t];if(!l)return;const n=p=>p&&p.columns?U(p,"",6):`<div class="konsol">${o(p)}</div>`;l[0]&&l[0].columns?s&&s.isConnected&&s.insertAdjacentHTML("beforeend",U(l[0],"Sonuç").replace('class="tbl"','class="tbl sonuc" tabindex="0" role="group" aria-label="Sorgunun sonucu"')):l[0]&&a&&a.isConnected&&a.insertAdjacentHTML("beforebegin",n(l[0]));const r=p=>p===!1||p&&p.h;l[1]===l[2]||r(l[1])&&r(l[2])||i.forEach(p=>{const h=l[+p.dataset.sonuc];if(!(!p.isConnected||h===void 0||h===null)){if(h&&h.g){p.innerHTML='<b>Görünümü</b><div class="kv-sayfa" inert></div>',p.lastChild.attachShadow({mode:"open"}).innerHTML=`<style>:host{color:#1a1a1a;background:#fff;font:16px/1.5 system-ui,sans-serif}*{box-sizing:border-box}h1{font-size:24px;margin:0}p{margin:0}ul{margin:0;padding-left:24px}th,td{padding:4px 12px 4px 0;text-align:left}a{color:#0b57d0}input{font:inherit;max-width:100%}</style>${h.g}`;return}p.innerHTML=`<b>Sonuç</b>${h===!1?"<p>Hata verir.</p>":h.h?`<p><b>Hata verir.</b> ${$(h.h)}</p>`:h===""?`<p>${p.dataset.sonuc==="2"?"Hatasız çalışır.":t==="sql"?"Hiç satır gelmez.":"Ekrana bir şey yazılmaz."}</p>`:n(h)}`}})}async function de(e,t,a){const s=d("#cikti");s.classList.remove("in"),s.innerHTML=`<p class="muted small calisiyor">${e==="py"?"Python çalışıyor…":e==="c"?"Derleniyor (clang)…":"Çalışıyor…"}</p>`;let i;try{e==="py"?i=await KD.runPy(t,{stdin:a,timeout:6e3}):e==="c"?i=await KD.runC(t,{stdin:a}):e==="sql"?i=await KD.run(t,{mode:"sql",setup:u.SQL_DB,timeout:15e3}):e==="html"||e==="css"?i=await KD.runWeb({lang:"html",code:t,host:d("#onizleme")}):i=await KD.run(t,{timeout:5e3,wait:/setTimeout|await/.test(t)?1200:300})}catch(r){i={error:String(r.message||r)}}const l=(i.logs||[]).map((r,p)=>`<div class="log ${r.level}" style="--i:${p}">${o(r.text)}</div>`);i.error&&l.push(`<div class="log error">${o(i.error)}</div>`);const n=i.table&&i.table.columns?U(i.table):"";if(s.innerHTML=n+(l.length?`<div class="konsol">${l.join("")}</div>`:n?"":`<p class="muted small">${e==="html"?"Önizleme aşağıda.":"Program çalıştı, çıktı üretmedi."}</p>`),i.error&&e!=="html"&&e!=="css"){const r=s.firstChild;K("hata").then(()=>{s.firstChild===r&&s.insertAdjacentHTML("afterbegin",window.KD_HATA.html({ileti:i.compileError&&i.compileOutput||i.error,kod:t,dil:e,satir:i.line}))},()=>{})}requestAnimationFrame(()=>s.classList.add("in"))}function ue(e){const t=u.KATEGORILER[e];if(!t)return F();d("#mini-ara").hidden=!1;const a=u.KAVRAMLAR.filter(s=>s.kategori===t&&(m==="tum"||s.diller[m]));document.title=`${t} — QUAGEN Kütüphane`,g.innerHTML=`<section class="kat-s"><nav class="iz"><a href="#/">Kütüphane</a><span>/</span></nav><h1>${o(t)}</h1><p class="muted">${o((window.KD_GUNLUK_KAT||{})[t]||"")} ${a.length} konu${m!=="tum"?" · "+u.DILLER[m].ad:""}</p>
      <div class="kart-liste">${a.map((s,i)=>{const l=m!=="tum"&&s.diller[m]?m:L.find(n=>s.diller[n]);return`<a class="kk" style="--i:${i}" href="#/k/${s.id}${m!=="tum"?"/"+m:""}"><b>${o(s.baslik)}</b><code>${o(s.diller[l].ad)}</code><p>${A(s.id)?o(ae(A(s.id).ne)):$(s.diller[l].aciklama.split(/(?<=\.)\s/)[0])}</p><span class="kk-d">${L.filter(n=>s.diller[n]).map(n=>`<i style="--c:${u.DILLER[n].renk}">${u.DILLER[n].kisa}</i>`).join("")}</span></a>`}).join("")}</div></section>`}function me(e){d("#mini-ara").hidden=!1,document.title="Terimler sözlüğü — QUAGEN Kütüphane";const t=[...u.TERIMLER].sort((n,r)=>n.terim.localeCompare(r.terim,"tr")),a=n=>n.terim[0].toLocaleUpperCase("tr"),s=n=>window.KD_REHBER_NORM(n),i=n=>{const r=x(n.id);return`<details class="te" id="t-${n.id}"${n.id===e?" open":""} data-ara="${o(s(n.terim+" "+n.ing+" "+n.tanim))}"><summary><b>${o(n.terim)}</b> <small lang="en">${o(n.ing)}</small><span>${o(r?ee(r.gunluk).replace(/`/g,""):n.tanim)}</span></summary>
      <div class="te-ic">${r?`<p class="te-gun">${$(r.gunluk)}</p><pre class="code" tabindex="0"><code>${r.ornek[0]==="metin"?o(r.ornek[1]):E(r.ornek[1],r.ornek[0])}</code></pre><p><b>Nerede karşına çıkar?</b> ${$(r.nerede)}</p>`:""}<p class="muted"><b>Kitaplardaki tanımı:</b> ${o(n.tanim)}</p>${n.kavram?`<a class="btn" href="#/k/${n.kavram}">Konuyu aç ve dene →</a>`:""}</div></details>`};g.innerHTML=`<section class="terimler"><nav class="iz" aria-label="Konum"><a href="#/">Kütüphane</a><span>/</span></nav>
      <header class="te-bas"><h1>Terimler sözlüğü</h1><p>Derslerde ve yazılım dünyasında sık geçen ${t.length} sözcük, günlük dille. Birine dokun; benzetmesini, örneğini ve nerede karşına çıkacağını gör.</p>
      <input id="te-ara" type="search" autocomplete="off" aria-label="Terimlerde ara" placeholder="Örnek: sunucu" /></header>
      <nav class="te-harfler" aria-label="Harfe git">${[...new Set(t.map(a))].map(n=>`<button type="button" data-harf="${n}">${n}</button>`).join("")}</nav>
      <p class="muted" id="te-say" role="status"></p>
      ${[...new Set(t.map(a))].map(n=>`<section class="te-grup" id="harf-${n}"><h2 class="harf" tabindex="-1">${n}</h2>${t.filter(r=>a(r)===n).map(i).join("")}</section>`).join("")}</section>`,y("[data-harf]",g).forEach(n=>n.onclick=()=>{const r=document.getElementById("harf-"+n.dataset.harf);r.scrollIntoView({behavior:T?"auto":"smooth",block:"start"}),d("h2",r).focus({preventScroll:!0})}),d("#te-ara").oninput=n=>{const r=s(n.target.value.trim());let p=0;y(".te",g).forEach(h=>{h.hidden=!!r&&!h.dataset.ara.includes(r),h.hidden||p++}),y(".te-grup",g).forEach(h=>h.hidden=!d(".te:not([hidden])",h)),d(".te-harfler",g).hidden=!!r,d("#te-say").textContent=r?p?p+" terim bulundu":"Bu sözcük sözlükte yok. Üstteki kutuya ne yapmak istediğini yazarsan konularda ararım.":""};const l=e&&document.getElementById("t-"+e);l?requestAnimationFrame(()=>{l.scrollIntoView({block:"center",behavior:"auto"}),d("summary",l).focus({preventScroll:!0})}):window.scrollTo({top:0,behavior:"auto"})}function F(){g.innerHTML='<section class="bos"><h1>Bu sayfa yok</h1><p><a href="#/">Kütüphane ana sayfasına dön</a></p></section>'}function J(e){location.hash===e?z():location.hash=e}function z(){const e=decodeURIComponent(location.hash.slice(1)||"/"),t=()=>{const a=e.split("/").filter(Boolean);a[0]==="k"?(I(a[1]),se(a[1],a[2])):a[0]==="kategori"?(I(),ue(Number(a[1]))):a[0]==="terimler"?(I(),me(a[1])):a[0]==="ara"?(I(),document.title="QUAGEN Kütüphane",P(a.slice(1).join("/"))):(I(),document.title="QUAGEN Kütüphane",P())};q||!/^\/(k|kategori|ara|terimler)/.test(e)?t():O().then(()=>{decodeURIComponent(location.hash.slice(1)||"/")===e&&t()})}function pe(){const e=new IntersectionObserver(t=>t.forEach(a=>{a.isIntersecting&&(a.target.classList.add("in"),e.unobserve(a.target))}),{threshold:.08});y(".rv").forEach(t=>T?t.classList.add("in"):e.observe(t))}d("#mini-ara").onsubmit=e=>{e.preventDefault();const t=d("#mini-girdi").value.trim();t&&(d("#mini-girdi").value="",J("#/ara/"+encodeURIComponent(t)))},addEventListener("keydown",e=>{const t=/INPUT|TEXTAREA/.test(document.activeElement.tagName)||document.activeElement.closest(".CodeMirror");if(e.key==="/"&&!t||(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();const a=d("#ara-girdi")||d("#mini-girdi");a.focus(),a.select&&a.select()}}),d("#tema").onclick=()=>{const e=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=e;try{const t=JSON.parse(localStorage.getItem("kd-profile")||"{}");t.theme=e,localStorage.setItem("kd-profile",JSON.stringify(t))}catch{}},addEventListener("hashchange",z),G(),z()})();
;
/* assets/js/gecis.js */
(function(){const c=matchMedia("(prefers-reduced-motion: reduce)").matches;try{sessionStorage.getItem("kd-gecis")&&(sessionStorage.removeItem("kd-gecis"),document.documentElement.classList.add("varis"))}catch{}function r(e,t){const i=e.getAttribute("href");if(!i||e.hasAttribute("aria-current")&&/index\.html$|^#$/.test(i)&&!/rehber|pratik/.test(location.pathname)||t.metaKey||t.ctrlKey||t.shiftKey||t.button===1||c||e.classList.contains("js-warp"))return;t.preventDefault();const a=/index\.html/.test(i)||i==="./",n=e.getBoundingClientRect(),s=document.createElement("div");s.className="gecis "+(a?"quagen":"nextgen"),s.style.setProperty("--gx",n.left+n.width/2+"px"),s.style.setProperty("--gy",n.top+n.height/2+"px"),s.innerHTML=`<div class="gecis-ic"><span class="kam-av" aria-hidden="true"><b></b><b></b></span><div class="gecis-ad">${a?"QUAGEN":"NextGen"}</div><div class="gecis-alt">${a?"Tanışma ve bilgi":"Dersler, Pratik, Kütüphane"}</div><div class="gecis-cizgi"><i></i></div></div>`,document.body.append(s),requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add("ac")));try{sessionStorage.setItem("kd-gecis","1")}catch{}setTimeout(()=>location.href=i,320)}document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".dunya a, .quagen-don, .ng-git");t&&r(t,e)}),addEventListener("pageshow",e=>{e.persisted&&document.querySelectorAll(".gecis").forEach(t=>t.remove())})})();
;
/* assets/js/pwa.js */
(function(){"use strict";window.QUAGEN_STATIK&&"serviceWorker"in navigator&&window.isSecureContext&&addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});let e=null;const n=()=>{if(e||!document.body)return;if(!document.getElementById("kd-pwa-stil")){const t=document.createElement("style");t.id="kd-pwa-stil",t.textContent=".kd-cevrimdisi{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:10px;width:max-content;max-width:min(calc(100vw - 32px),420px);box-sizing:border-box;padding:10px 16px;border-radius:980px;background:#1d1d1f;color:#f5f5f7;font:500 13px/1.35 -apple-system,BlinkMacSystemFont,'Inter',sans-serif;box-shadow:0 0 0 1px rgba(210,210,215,.35),0 18px 40px -18px rgba(0,0,0,.6)}.kd-cevrimdisi.kucuk{pointer-events:none;padding:7px 13px;bottom:max(8px,env(safe-area-inset-bottom))}.kd-cevrimdisi i{flex:none;width:8px;height:8px;border-radius:50%;background:#d2d2d7}@media (prefers-reduced-motion:no-preference){.kd-cevrimdisi{animation:kd-cd-gir .25s ease-out}}@keyframes kd-cd-gir{from{opacity:0;transform:translate(-50%,8px)}}",document.head.appendChild(t)}e=document.createElement("div"),e.className="kd-cevrimdisi",e.setAttribute("role","status"),e.innerHTML='<i aria-hidden="true"></i><span>Çevrimdışısın. İlerlemen bu cihazda saklanıyor; bağlanınca eşitlenir.</span>',document.body.appendChild(e);const d=e;setTimeout(()=>{d.lastChild.textContent="Çevrimdışı",d.classList.add("kucuk")},7e3)},a=()=>{e&&(e.remove(),e=null)};addEventListener("offline",n),addEventListener("online",a);const i=()=>{navigator.onLine===!1&&n()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i):i()})();
;