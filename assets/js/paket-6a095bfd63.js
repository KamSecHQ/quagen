/* assets/js/engine.js */
window.KD=window.KD||{},function(a){a.statik=!!window.QUAGEN_STATIK,a.bulut=!!window.QUAGEN_BULUT_HAZIR,a.hesapYok=a.statik&&!a.bulut,a.portfoyUrl=l=>a.statik?new URL("portfolyo.html?u="+encodeURIComponent(l),location.href).href:location.origin+"/p/"+encodeURIComponent(l),a.LANGS=[{id:"js",ad:"JavaScript",kisa:"JS",aciklama:"Web'in dili. Tarayıcıdan sunucuya, React'ten algoritmalara beş parkur.",key:"kd-nextgen-v1"},{id:"c",ad:"C",kisa:"C",aciklama:"Bilgisayarın nasıl çalıştığını öğreten dil: bellek, işaretçiler, derleyici.",key:"kd-nextgen-c"},{id:"py",ad:"Python",kisa:"Py",aciklama:"Okunaklı ve çok yönlü: otomasyon, veri işleme ve yapay zekânın dili. Tarayıcında gerçek Python 3.12.",key:"kd-nextgen-py"}],a.paths=[...a.LANGS,{id:"linux",ad:"Linux",kisa:">_",key:"kd-nextgen-linux",aciklama:"Terminal, dosyalar, Bash ve sistem yönetimi. Tüm dillerden bağımsız tek eğitim yolu."}];const p=a.LANGS.map(l=>l.id);let m=null;const w=p.includes(window.KD_FORCE_LANG)?window.KD_FORCE_LANG:null;try{m=w||new URLSearchParams(location.search).get("dil")}catch{}const c=!w&&m==="linux"&&/nextgen\.html$/.test(location.pathname);if(!p.includes(m))try{m=localStorage.getItem("kd-lang")}catch{}if(p.includes(m)||(m="js"),c&&(m="linux"),!w&&!c)try{localStorage.setItem("kd-lang",m)}catch{}a.lang=m,a.langInfo=(l=m)=>a.paths.find(d=>d.id===l);const g=l=>!!l&&typeof l=="object"&&!Array.isArray(l),y=l=>{try{const d=JSON.parse(localStorage.getItem(l)||"null");return g(d)?d:null}catch{return null}};a.readLangState=l=>{const d=a.langInfo(l).key;let s=null;try{s=localStorage.getItem(d)}catch{}return y(d)||(s?y(d+"-yedek"):null)},a.readProfile=()=>y("kd-profile")||{},a.kayitlariSil=()=>{for(const l of a.paths)for(const d of["","-yedek","-bozuk"])localStorage.removeItem(l.key+d)},a.kayitOnar=(l,d)=>{const s=Object.assign({},d,g(l)?l:{});for(const u of Object.keys(d)){const f=d[u];f!==null&&(Array.isArray(f)?!Array.isArray(s[u]):g(f)?!g(s[u]):typeof f=="number"?!Number.isFinite(s[u]):typeof s[u]!=typeof f)&&(s[u]=f)}return s.phases=Object.fromEntries(Object.entries(s.phases).filter(([,u])=>g(u)).map(([u,f])=>{const _=Object.assign({predict:null,viewed:!1},f);for(const O of["passed","attempts","hintsUsed","explain"])g(_[O])||(_[O]={});return[u,_]})),s.cards=Object.fromEntries(Object.entries(s.cards).filter(([,u])=>g(u))),s.daily=Object.fromEntries(Object.entries(s.daily).filter(([,u])=>Number.isFinite(u))),Number.isFinite(s.streak.count)||(s.streak=Object.assign({},s.streak,{count:0})),s}}(window.KD),function(a){const p=a.langInfo().key,m=["name","theme","font"],w=()=>({xp:0,streak:{count:0,last:null,best:0},phases:{},cards:{},code:{},mix:0,daily:{},stats:{reviews:0,hintless:0},badges:{},skills:{},calib:[],placed:{},placement:null,prefs:{name:"",goal:50,theme:"system",font:14,level:"",onboarded:!1}}),c=p+"-yedek",g=p+"-bozuk",y=e=>{try{return localStorage.getItem(e)}catch{return null}};let l,d="";{const e=y(p),t=a.readLangState(a.lang);let n=!e;try{const i=JSON.parse(e);n=n||!!i&&typeof i=="object"&&!Array.isArray(i)}catch{}if(l=a.kayitOnar(t,w()),n){if(l.updatedAt&&e!==y(c))try{localStorage.setItem(c,e)}catch{}}else{d=t?"yedekten":"sifirdan";try{localStorage.setItem(g,e)}catch{}}}const s=(e=new Date)=>e.toLocaleDateString("sv");function u(e){try{(!e?.sessiz||!l.updatedAt)&&(l.updatedAt=Date.now());const t=JSON.stringify(l);try{localStorage.setItem(p,t)}catch{localStorage.removeItem(g),localStorage.removeItem(c),localStorage.setItem(p,t)}a.kayitHatasi=!1;const n=a.readProfile();for(const i of m)n[i]=l.prefs[i];a.lang!=="linux"&&(n.lastLang=a.lang),localStorage.setItem("kd-profile",JSON.stringify(n))}catch{a.kayitHatasi||(a.kayitHatasi=!0,a.onKayitHatasi&&a.onKayitHatasi())}!(e&&e.sessiz)&&a.onSave&&a.onSave()}function f(e){return l.phases[e]||(l.phases[e]={predict:null,viewed:!1,passed:{},attempts:{},hintsUsed:{},explain:{}})}function _(){const e=s(),t=l.streak;if(t.last===e)return;const n=s(new Date(Date.now()-864e5)),i=new Date;i.setDate(i.getDate()-2);const o=l.prefs.protect&&t.last===s(i)&&t.count>=3&&(!t.used||Date.parse(e)-Date.parse(t.used)>=7*864e5);o&&(t.used=e),t.count=t.last===n||o?t.count+1:1,t.last=e,t.best=Math.max(t.best||0,t.count)}function O(e){l.xp+=e,_();const t=s();l.daily[t]=(l.daily[t]||0)+e,u(),a.emit&&a.emit("xp",e)}const r=w();for(const e of["daily","stats","badges","prefs","skills","placed"])l[e]=Object.assign({},r[e],l[e]||{});Array.isArray(l.calib)||(l.calib=[]);const v=a.readProfile();for(const e of m)v[e]!==void 0&&v[e]!==""&&(l.prefs[e]=v[e]);l.streak=Object.assign({best:0},l.streak),l.streak.best=Math.max(l.streak.best||0,l.streak.count||0),a.store={get state(){return l},onarim:d,save:u,phase:f,addXP:O,day:s,replace(e,t){l=a.kayitOnar(e,w());const n=a.readProfile();for(const i of m)n[i]!==void 0&&n[i]!==""&&(l.prefs[i]=n[i]);u(t)},reset(){try{localStorage.removeItem(c),localStorage.removeItem(g)}catch{}const e=l.prefs;l=w(),l.resetAt=Date.now(),l.prefs=e,u()}}}(window.KD),function(a){const p="kd-hesap-sahibi",m="kd-son-kullanici",w=function(e){try{if(!arguments.length){const t=JSON.parse(localStorage.getItem(m)||"null");return t&&t.id?t:null}e?localStorage.setItem(m,JSON.stringify(e)):localStorage.removeItem(m)}catch{}return null},c=e=>e.json().catch(()=>({})),g=(e,t="GET",n)=>fetch(e,{method:t,credentials:"same-origin",headers:n?{"Content-Type":"application/json"}:{},body:n?JSON.stringify(n):void 0});a.mergeLinux=function(t,n){if(!t?.linuxLab?.version)return n;if(!n?.linuxLab?.version)return t;const[i,o]=t.updatedAt>n.updatedAt?[n,t]:[t,n],k=i.linuxLab,h=o.linuxLab,S={...k,...h,repairs:{...k.repairs,...h.repairs},done:{...k.done,...h.done},earned:{...k.earned,...h.earned},mistakes:{...k.mistakes,...h.mistakes},review:{},reviewAt:{},resume:{},resetAt:{}};for(const b of new Set([...Object.keys(k.resume||{}),...Object.keys(h.resume||{})])){const x=k.resetAt?.[b]||0,N=h.resetAt?.[b]||0;(x||N)&&(S.resetAt[b]=Math.max(x,N)),S.resume[b]=S.done[b]?0:Math.max(x>=N&&k.resume?.[b]||0,N>=x&&h.resume?.[b]||0)}for(const b of new Set([...Object.keys(k.review||{}),...Object.keys(h.review||{}),...Object.keys(k.reviewAt||{}),...Object.keys(h.reviewAt||{})])){const x=k.reviewAt?.[b]||0,N=h.reviewAt?.[b]||0;(x||N)&&(S.reviewAt[b]=Math.max(x,N)),(x||N?(x>N?k:h).review?.[b]:k.review?.[b]||h.review?.[b])&&(S.review[b]=!0)}for(const b of["exam","previousExam"])(k[b]?.score??-1)>(h[b]?.score??-1)&&(S[b]=k[b]);(k.bestPrediction!=null||h.bestPrediction!=null)&&(S.bestPrediction=Math.max(k.bestPrediction||0,h.bestPrediction||0));const A={...i.daily,...o.daily};for(const b of Object.keys(A))A[b]=Math.max(i.daily?.[b]||0,o.daily?.[b]||0);const L=a.mergeLabs(i.lab,o.lab);return{...o,daily:A,lab:L,linuxLab:S,xp:5*Object.keys(S.earned).length}};const y=new Map;async function l(e,t){const n=r.kullanici.id+"/"+e,i=await g("/api/ilerleme/"+e,"PUT",{durum:t,base:y.get(n)});if(i.ok){const o=await c(i);o.guncelleme&&y.set(n,o.guncelleme)}return i}const d=e=>JSON.stringify(e,(t,n)=>n&&typeof n=="object"&&!Array.isArray(n)?Object.fromEntries(Object.entries(n).sort(([i],[o])=>i.localeCompare(o))):n),s=(e,t)=>Object.keys({...e,...t}),u=(e,t,n)=>Object.fromEntries(s(e,t).map(i=>[i,n(e?.[i],t?.[i],i)])),f=(e,t)=>Math.max(e||0,t||0);function _(e=[],t=[],n=500){return[...new Map([...e,...t].map(o=>[o.id||d(o),o])).values()].sort((o,k)=>String(o.date||"").localeCompare(String(k.date||""))||(o.at||0)-(k.at||0)||d(o).localeCompare(d(k))).slice(-n)}a.mergeLabs=(e,t)=>u(e,t,(n={},i={})=>{const o=(n.resetAt||0)>(i.resetAt||0)?n:i,k=(n.resetAt||0)===(i.resetAt||0);return{...o,adim:k?f(n.adim,i.adim):o.adim||0,bitti:!!(k?n.bitti||i.bitti:o.bitti),kazanildi:!!(n.kazanildi||i.kazanildi),...n.tarih||i.tarih?{tarih:[n.tarih,i.tarih].filter(Boolean).sort()[0]}:{}}}),a.mergeProgress=function(e,t){if(!e||!t)return e||t;if((e.updatedAt||0)>(t.updatedAt||0)&&([e,t]=[t,e]),(t.resetAt||0)!==(e.resetAt||0))return(t.resetAt||0)>(e.resetAt||0)?t:e;const n={...e,...t,xp:f(e.xp,t.xp),daily:u(e.daily,t.daily,f)};for(const i of["cards","badges","skills","code","placed"])(e[i]||t[i])&&(n[i]={...e[i],...t[i]});if(n.phases=u(e.phases,t.phases,(i={},o={})=>({...i,...o,viewed:!!(i.viewed||o.viewed),passed:{...i.passed,...o.passed},attempts:u(i.attempts,o.attempts,f),hintsUsed:{...i.hintsUsed,...o.hintsUsed},explain:{...i.explain,...o.explain}})),(e.lab||t.lab)&&(n.lab=a.mergeLabs(e.lab,t.lab)),e.study||t.study){const i=e.study||{},o=t.study||{},k=u(i.points,o.points,f),h=S=>Object.values(S||{}).reduce((A,L)=>A+L,0);n.xp=f((e.xp||0)-h(i.points),(t.xp||0)-h(o.points))+h(k),n.study={...i,...o,earned:{...i.earned,...o.earned},points:k,events:_(i.events,o.events),history:_(i.history,o.history,100)}}if(e.cFinal||t.cFinal){const i=e.cFinal||{},o=t.cFinal||{},k=n.cFinal={...i,...o,markAt:u(i.markAt,o.markAt,f),marks:u(i.marks,o.marks,(h,S,A)=>(i.markAt?.[A]||0)>(o.markAt?.[A]||0)?h:S??h),exams:u(i.exams,o.exams,(h,S)=>!h||!S?h||S:(h.started||0)!==(S.started||0)?(h.started||0)>(S.started||0)?h:S:h.finished?h:S.finished?S:{...h,...S,answers:{...h.answers,...S.answers}}),rounds:_(i.rounds,o.rounds,20),archive:_(i.archive,o.archive,30)};k.round&&k.rounds.some(h=>h.at===k.round.at)&&delete k.round,(i.lab||o.lab)&&(k.lab={...i.lab,...o.lab,...Object.fromEntries(["review","stars","notes","errors"].map(h=>[h,{...i.lab?.[h],...o.lab?.[h]}]))})}return n};const O=new Set,r={kullanici:null,portfoy:null,durum:"yerel",dinle(e){return O.add(e),()=>O.delete(e)},yay(){O.forEach(e=>{try{e(r)}catch{}})},cevrimdisi:!1,async ben(){if(a.hesapYok)return r.kullanici=null,r.yay(),null;let e=!1;try{const t=await g("/api/auth/ben");if(t.ok){const n=await c(t);r.kullanici=n.kullanici,r.portfoy=n.portfoy||null}else r.kullanici=null,e=t.status===0||t.status>=500}catch{r.kullanici=null,e=!0}return r.kullanici?w(r.kullanici):e?r.kullanici=w():w(null),r.cevrimdisi=e&&!!r.kullanici,r.cevrimdisi&&(r.durum="cevrimdisi"),r.yay(),r.kullanici},async kayit(e){if(a.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const t=await g("/api/auth/kayit","POST",e),n=await c(t);if(!t.ok)throw Object.assign(new Error(n.error||"Kayıt başarısız."),{alanlar:n.alanlar||{},status:t.status});return r.kullanici=n.kullanici,r.yay(),n.kullanici},async giris(e){if(a.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const t=await g("/api/auth/giris","POST",e),n=await c(t);if(!t.ok)throw Object.assign(new Error(n.error||"Giriş başarısız."),{status:t.status});return r.kullanici=n.kullanici,r.yay(),n.kullanici},async cikis(){if(w(null),clearTimeout(r.zamanlayici),await r.esitle(),r.durum!=="esitlendi")return window.alert("İlerlemen henüz gönderilemedi. Kayıtların bu cihazda kaldı. Bağlantını kontrol edip çıkışı yeniden dene."),!1;try{if(!(await g("/api/auth/cikis","POST",{})).ok)throw new Error}catch{return window.alert("Çıkış yapılamadı. Tekrar dene."),!1}try{a.kayitlariSil(),localStorage.removeItem(p)}catch{}return r.kullanici=null,r.yay(),!0},async esitle(e=!0){if(!r.kullanici||r.cevrimdisi)return r.durum="cevrimdisi",!1;r.durum="esitleniyor",r.yay();let t=null;try{t=localStorage.getItem(p)}catch{}if(t&&t!==r.kullanici.id){a.store.replace({},{sessiz:!0});try{a.kayitlariSil()}catch{}}try{localStorage.setItem(p,r.kullanici.id)}catch{}try{const n=await g("/api/ilerleme");if(!n.ok)throw new Error;const i=(await c(n)).ilerleme||{};let o=!1;for(const k of a.paths){y.set(r.kullanici.id+"/"+k.id,i[k.id]?.guncelleme||0);const h=a.readLangState(k.id),S=i[k.id]&&i[k.id].durum;if(!h&&!S)continue;const A=k.id==="linux"?a.mergeLinux(h,S):a.mergeProgress(h,S);if(A&&(d(A)!==d(h)&&(k.id===a.lang?(a.store.replace(A,{sessiz:!0}),o=!0):localStorage.setItem(k.key,JSON.stringify(A))),d(A)!==d(S))){const L=await l(k.id,A);if(e&&L.status===409)return r.esitle(!1);if(!L.ok)throw new Error("Kayıt bekliyor")}}return r.durum="esitlendi",r.yay(),o}catch{return r.durum="hata",r.yay(),!1}},zamanlayici:null,planla(){r.kullanici&&(clearTimeout(r.zamanlayici),r.durum="esitleniyor",r.yay(),r.zamanlayici=setTimeout(()=>r.yukleSimdi().catch(()=>{r.durum="hata",r.yay()}),a.lang==="linux"?350:1500))},async yukleSimdi(){if(!r.kullanici||!a.store)return;clearTimeout(r.zamanlayici),r.zamanlayici=null;let e;if(!y.has(r.kullanici.id+"/"+a.lang))return a.store.save({sessiz:!0}),r.esitle();try{if(e=await l(a.lang,a.store.state),e.status===409)return r.esitle()}catch{e={ok:!1,status:0}}!e.ok&&(e.status===0||e.status>=500)&&typeof navigator<"u"&&navigator.onLine===!1?(r.cevrimdisi=!0,r.durum="cevrimdisi"):(r.cevrimdisi=!1,r.durum=e.ok?"esitlendi":"hata",e.status===409&&window.KD_APP?.toast("Başka cihazda değişiklik var. Hesap merkezinden eşitle.")),r.yay()},async portfoyKaydet(e){const t=await g("/api/portfoy","PUT",e),n=await c(t);if(!t.ok)throw new Error(n.error||"Portföy kaydedilemedi.");return r.portfoy=n.portfoy,r.yay(),n.portfoy},verim(){const e={};for(const t of a.paths){const n=a.store&&t.id===a.lang?a.store.state:a.readLangState(t.id);n&&(e[t.id]=n)}return{tur:"quagen-verim",surum:1,tarih:new Date().toISOString(),hesap:r.kullanici||null,portfoy:r.portfoy||null,profil:a.readProfile(),ilerleme:e}},verimiYukle(e){const t=o=>!!o&&typeof o=="object"&&!Array.isArray(o);if(!t(e))throw new Error("Dosya okunamadı.");const n=e.tur==="quagen-verim"?e.ilerleme:"phases"in e?{[a.lang]:e}:null,i=t(n)?a.paths.filter(o=>t(n[o.id])&&t(n[o.id].phases)):[];if(!i.length)throw new Error("Bu dosyada QUAGEN ilerlemesi yok.");for(const o of i){const k=Object.assign({},n[o.id],{updatedAt:Date.now()});o.id===a.lang?a.store.replace(k):localStorage.setItem(o.key,JSON.stringify(k))}return i.map(o=>o.id)},async hesapSil(e){const t=await g("/api/hesap","DELETE",{parola:e}),n=await c(t);if(!t.ok)throw new Error(n.error||"Hesap silinemedi.");clearTimeout(r.zamanlayici),r.zamanlayici=null,r.portfoy=null;try{a.kayitlariSil(),localStorage.removeItem(p);for(const i of Object.keys(localStorage))/^(kd-|quagen-)/.test(i)&&localStorage.removeItem(i)}catch{}w(null),r.kullanici=null,r.yay()}};a.hesap=r,a.onSave=()=>r.planla();const v=()=>{if(r.kullanici&&r.durum==="esitleniyor"&&a.store)try{clearTimeout(r.zamanlayici);const e=JSON.stringify({durum:a.store.state,base:y.get(r.kullanici.id+"/"+a.lang)??0});fetch("/api/ilerleme/"+a.lang,{method:"PUT",keepalive:(typeof TextEncoder=="function"?new TextEncoder().encode(e).length:e.length)<=6e4,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:e}).then(async t=>{if(!t.ok)return;const n=await c(t);n.guncelleme&&r.kullanici&&y.set(r.kullanici.id+"/"+a.lang,n.guncelleme)}).catch(()=>{})}catch{}};addEventListener("online",()=>{!r.kullanici||a.hesapYok||r.ben().then(e=>{if(e&&!r.cevrimdisi)return a.store.save({sessiz:!0}),r.esitle()}).catch(()=>{})}),addEventListener("pagehide",v),addEventListener("visibilitychange",()=>{typeof document<"u"&&document.visibilityState==="hidden"&&v()})}(window.KD),function(a){const p=a.store,m=[.4872,1.4003,3.7145,13.8206,5.1618,1.2298,.8975,.031,1.6474,.1367,1.0461,2.1072,.0793,.3246,1.587,.2272,2.8755],w=-.5,c=19/81,g=.9,y=864e5,l=6e4,d={0:1,3:2,4:3,5:4},s=e=>Math.min(10,Math.max(1,e)),u=(e,t)=>Math.pow(1+c*e/t,w),f=e=>s(m[4]-(e-3)*m[5]),_=e=>Math.min(36500,Math.max(1,Math.round(e/c*(Math.pow(g,1/w)-1))));function O(e){if(!e||e.s!==void 0)return e;const t={s:null,d:null,last:null,due:e.due||Date.now(),reps:e.reps||0,lapses:0};return e.reps>0&&e.interval>0&&(t.s=e.interval,t.d=s(11-(e.ease-1.3)*5),t.last=t.due-e.interval*y),t}function r(e,t,n=Date.now()){const i=d[t]||3,o=Object.assign({},e);if(!o.s)o.s=m[i-1],o.d=f(i);else{const k=Math.max(0,(n-(o.last||n))/y),h=u(k,o.s);o.d=s(m[7]*f(3)+(1-m[7])*(o.d-m[6]*(i-3))),i===1?(o.s=Math.max(.1,m[11]*Math.pow(o.d,-m[12])*(Math.pow(o.s+1,m[13])-1)*Math.exp(m[14]*(1-h))),o.lapses=(o.lapses||0)+1):o.s=o.s*(Math.exp(m[8])*(11-o.d)*Math.pow(o.s,-m[9])*(Math.exp(m[10]*(1-h))-1)*(i===2?m[15]:1)*(i===4?m[16]:1)+1)}return o.reps=(o.reps||0)+1,o.last=n,o.due=i===1?n+10*l:n+_(o.s)*y,o}const v=e=>{const t=e/l;if(t<60)return Math.round(t)+" dk";const n=e/y;return n<30?Math.round(n)+" gün":n<365?Math.round(n/30)+" ay":(n/365).toFixed(1)+" yıl"};for(const e in p.state.cards)p.state.cards[e]=O(p.state.cards[e]);a.srs={enroll(e){let t=!1;e.forEach(n=>{p.state.cards[n]||(p.state.cards[n]={s:null,d:null,last:null,due:Date.now(),reps:0,lapses:0},t=!0)}),t&&p.save()},review(e,t){const n=r(O(p.state.cards[e])||{s:null,reps:0},t);return p.state.cards[e]=n,p.save(),n},preview(e){const t=O(p.state.cards[e])||{s:null},n=Date.now();return Object.fromEntries([0,3,4,5].map(i=>[i,v(r(t,i,n).due-n)]))},retrievability(e){const t=p.state.cards[e];return!t||!t.s||!t.last?null:u((Date.now()-t.last)/y,t.s)},due(e){const t=Date.now();return e.filter(n=>p.state.cards[n.id]&&p.state.cards[n.id].due<=t)},upcoming(e=7){const t=Array(e).fill(0),n=new Date;n.setHours(0,0,0,0);for(const i in p.state.cards){const o=Math.floor((p.state.cards[i].due-n)/y);o>=0&&o<e?t[o]++:o<0&&t[0]++}return t}}}(window.KD),function(a){const p=a.store,m={L0:.15,T:.12,S:.1,G:.2},w=c=>Math.min(.999,Math.max(.001,c));a.bkt={MASTERY:.95,get(c){const g=p.state.skills[c];return g??null},observe(c,g,y=1){let l=p.state.skills[c]==null?m.L0:w(p.state.skills[c]);const d=m.S,s=Math.min(.45,m.G+(1-y)*.25),u=g?l*(1-d)/(l*(1-d)+(1-l)*s):l*d/(l*d+(1-l)*(1-s));return l=u+(1-u)*m.T,p.state.skills[c]=w(Math.round(l*1e3)/1e3),p.save(),l},prior(c,g){p.state.skills[c]=Math.max(p.state.skills[c]||0,g),p.save()}},a.calib={record(c,g){p.state.calib.push({c,ok:!!g,t:Date.now()}),p.state.calib.length>400&&p.state.calib.shift(),p.save()},summary(){const c=p.state.calib;if(!c.length)return null;const g=c.reduce((s,u)=>s+Math.pow(u.c-(u.ok?1:0),2),0)/c.length,y=[.3,.6,.9].map(s=>{const u=c.filter(f=>f.c===s);return{c:s,n:u.length,rate:u.length?u.filter(f=>f.ok).length/u.length:null}}),l=c.reduce((s,u)=>s+u.c,0)/c.length,d=c.filter(s=>s.ok).length/c.length;return{n:c.length,brier:g,buckets:y,bias:l-d}}}}(window.KD),function(a){const p=`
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
};`;let m=null;a.run=function(w,c={}){return new Promise(g=>{m||(m=URL.createObjectURL(new Blob([p],{type:"text/javascript"})));const y=new Worker(m),l=[],d=c.timeout||3e3,s=setTimeout(()=>{y.terminate(),g({logs:l,timeout:!0,error:"Zaman aşımı: kod "+d/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"})},d);y.onmessage=u=>{const f=u.data;if(f.type==="log"){l.push(f),c.onLog&&c.onLog(f);return}clearTimeout(s),y.terminate(),g(Object.assign({logs:l},f))},y.onerror=u=>{u.preventDefault(),clearTimeout(s),y.terminate(),g({logs:l,error:u.message})},y.postMessage({code:w,fn:c.fn,tests:c.tests,wait:c.wait,mode:c.mode,setup:c.setup,db:c.db})})}}(window.KD),function(a){const p="body{margin:16px;font:15px/1.5 system-ui,-apple-system,sans-serif;color:#121110;background:#fff}",m=`{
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
  }`,w="https://unpkg.com/react@18.3.1/umd/react.development.js",c="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js",g="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js";let y=null;a.loadBabel=()=>y||(y=new Promise((e,t)=>{if(window.Babel)return e(window.Babel);const n=document.createElement("script");n.src=g,n.onload=()=>e(window.Babel),n.onerror=()=>{y=null,t(new Error("JSX derleyicisi yüklenemedi. İnternet bağlantını kontrol et."))},document.head.appendChild(n)})),a.compileJsx=async e=>{const t=await a.loadBabel(),n=e.replace(/^[ \t]*import\b[^\n]*$/gm,"").replace(/^([ \t]*)export\s+default\s+(?=(function|class)\b)/gm,"$1").replace(/^([ \t]*)export\s+default\s+[A-Za-z_$][\w$]*\s*;?[ \t]*$/gm,"").replace(/^([ \t]*)export\s+(?=(function|const|let|class)\b)/gm,"$1");try{return{code:t.transform(n,{presets:[["react",{runtime:"classic"}]],retainLines:!0,sourceType:"script",filename:"App.jsx"}).code}}catch(i){return{error:"SyntaxError: "+String(i.message||i).split(`
`)[0].replace(/^.*?App\.jsx:\s*/,"").replace(/\s*\(\d+:\d+\)\s*$/,""),line:i.loc?i.loc.line:null}}};const l=`<script>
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
</script>`,d=`<script>
try {
  var __r = document.getElementById("root");
  if (__r && !__r.hasChildNodes() && typeof App === "function") {
    var __root = ReactDOM.createRoot(__r);
    ReactDOM.flushSync(function () { __root.render(React.createElement(App)); });
  }
} catch (e) { window.__kdSend({ type: "error", error: (e && e.name ? e.name + ": " : "") + (e && e.message || e) }); }
</script>`,s="Zaman aşımı: döngü bitmiyor. Sonsuz döngü olabilir mi?",u='if(++window.__kdL>3e6)throw new Error("'+s+'");',f='(++window.__kdL>3e6&&(function(){throw new Error("'+s+'");})())',_=e=>String(e).replace(/\b(?:(?:for|while)\s*\(((?:[^()]|\([^()]*\))*)\)|do)\s*\{/g,t=>t+u).replace(/\bwhile\s*\(((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(t,n)=>`while((${f},(${n.trim()||"false"})))`).replace(/\bfor\s*\(([^;()]*);([^;()]*);((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(t,n,i,o)=>`for(${n};(${f},${i.trim()?"("+i+")":"true"});${o})`);a.guardLoop=_;const O=e=>String(e).replace(/<\/script/gi,"<\\/script");function r(e){return`<script>(function(){
var ID=${JSON.stringify(e)};
function send(m){m.kdRun=ID;parent.postMessage(m,"*");}
function fmt(v){try{if(typeof v==="string")return JSON.stringify(v);if(v===undefined)return"undefined";if(typeof v==="number"&&isNaN(v))return"NaN";if(typeof v==="function")return"[Function "+(v.name||"anonim")+"]";if(v instanceof Element)return"<"+v.tagName.toLowerCase()+">";if(v instanceof Promise)return"Promise {…}";if(v instanceof Error)return v.name+": "+v.message;return JSON.stringify(v);}catch(e){return String(v);}}
window.__kdLogs=[];
["log","info","warn","error"].forEach(function(k){console[k]=function(){var a=[].slice.call(arguments);if(typeof a[0]==="string"&&a[0].indexOf("%")>-1){var f=a.shift();f=f.replace(/%[sdoOc]/g,function(t){if(!a.length)return t;var v=a.shift();return t==="%c"?"":String(v);});a.unshift(f);}var text=a.map(function(x){return typeof x==="string"?x:fmt(x);}).join(" ");window.__kdLogs.push({level:k,text:text});send({type:"log",level:k,text:text});};});
addEventListener("error",function(e){send({type:"error",error:(e.error&&e.error.name?e.error.name+": ":"")+String(e.message).replace(/^Uncaught (\\w+: )?/,""),line:e.lineno});});
addEventListener("unhandledrejection",function(e){send({type:"log",level:"error",text:"Yakalanmamış Promise hatası: "+(e.reason&&e.reason.message||e.reason)});});
addEventListener("submit",function(e){if(!e.defaultPrevented){e.preventDefault();window.__kdNoPrevent=true;console.warn("Form gönderildi ve sayfa yenilenecekti! e.preventDefault() unuttun mu?");}});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&!e.defaultPrevented){e.preventDefault();}});
/* Zamanlayıcı kısıtlamasından (arka plan sekmesi) etkilenmeyen bekleme: MessageChannel ile olay döngüsüne yol ver */
var __mc=new MessageChannel(),__q=[];__mc.port1.onmessage=function(){var f=__q.shift();if(f)f();};
function __yield(){return new Promise(function(r){__q.push(r);__mc.port2.postMessage(0);});}
window.__kdWait=function(ms){var end=performance.now()+ms;function loop(){return performance.now()>=end?Promise.resolve():__yield().then(loop);}return loop();};
var DB=${m};
function FakeResponse(body,status,url){this.status=status;this.ok=status>=200&&status<300;this.statusText=status===200?"OK":"Not Found";this.url=url;this.headers={get:function(h){return /content-type/i.test(h)?"application/json":null;}};this._b=body;this.bodyUsed=false;}
FakeResponse.prototype.text=function(){this.bodyUsed=true;return Promise.resolve(this._b);};
FakeResponse.prototype.json=function(){this.bodyUsed=true;var b=this._b;return new Promise(function(ok,no){try{ok(JSON.parse(b));}catch(e){no(e);}});};
FakeResponse.prototype.clone=function(){return new FakeResponse(this._b,this.status,this.url);};
window.fetch=function(url){return new Promise(function(r){window.__kdWait(40).then(function(){var u=String(url).replace(/^https?:\\/\\/[^/]+/,"").split("?")[0];var hit=DB[u];r(new FakeResponse(JSON.stringify(hit!==undefined?hit:{hata:"Bulunamadı"}),hit!==undefined?200:404,String(url)));});});};
window.__kdL=0;window.__kdSend=send;window.__kdFmt=fmt;
})();</script>`}function v(e){return`<script>(async function(){
await window.__kdWait(80);
var send=window.__kdSend,fmt=window.__kdFmt;
function eq(a,b){if(Object.is(a,b))return true;if(typeof a!=="object"||typeof b!=="object"||!a||!b)return false;if(Array.isArray(a)!==Array.isArray(b))return false;var ka=Object.keys(a),kb=Object.keys(b);return ka.length===kb.length&&ka.every(function(k){return eq(a[k],b[k]);});}
var tests=${O(JSON.stringify(e||null))};
if(!tests){await window.__kdWait(400);send({type:"done"});return;}
var results=[];
for(var i=0;i<tests.length;i++){var t=tests[i];
  try{var v=(0,eval)(t.check);v=await v;results.push({label:t.label,pass:eq(v,t.expected),got:fmt(v),expected:fmt(t.expected)});}
  catch(err){results.push({label:t.label,pass:false,got:(err&&err.name)+": "+(err&&err.message),expected:fmt(t.expected),error:true});}
}
send({type:"done",results:results});
})();</script>`}a.runWeb=async function(e){let t=null;if(e.lang==="jsx"){try{t=await a.compileJsx(e.code)}catch(n){t={error:n.message}}if(t.error){if(e.host){const n=document.createElement("pre");n.className="preview-error",n.textContent=t.error+(t.line?`
(`+t.line+". satır)":""),e.host.replaceChildren(n)}return{logs:[{level:"error",text:t.error}],error:t.error,line:t.line}}}return new Promise(n=>{const i=Math.random().toString(36).slice(2);let o=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${p}</style>`,k="",h=0;e.lang==="css"?(o+=`<style>${e.code}</style>`,k=e.scaffold||""):e.lang==="html"?k=e.code:e.lang==="jsx"?k=e.scaffold||'<div id="root"></div>':k=e.scaffold||"",e.lang==="jsx"&&(o+=`<script src="${w}"></script><script src="${c}"></script>`);let S=o+r(i)+(e.lang==="jsx"?l:"")+`</head><body>
`+k+`
`;(e.lang==="js"||e.lang==="jsx")&&(S+=`<script>
`,h=S.split(`
`).length,S+=O(_(t?t.code:e.code))+`
</script>
`,e.lang==="jsx"&&(S+=d)),S+=v(e.tests)+"</body></html>";let A=e.host;A||(A=document.getElementById("kd-offscreen")||Object.assign(document.body.appendChild(document.createElement("div")),{id:"kd-offscreen"}),A.style.cssText="position:fixed;left:-10000px;top:0;width:800px;height:600px;");const L=document.createElement("iframe");L.setAttribute("sandbox","allow-scripts allow-forms"),L.title="Önizleme",L.className="preview-frame",A.replaceChildren(L);const b=[];let x=null,N=null,M=!1;const T=R=>{M||(M=!0,clearTimeout(z),removeEventListener("message",E),n(Object.assign({logs:b,error:x,line:N},R)))},E=R=>{const j=R.data;if(!(R.source!==L.contentWindow||!j||j.kdRun!==i)){if(j.type==="log"){b.push(j);return}if(j.type==="error"){b.push({level:"error",text:j.error}),x||(x=j.error,(e.lang==="js"||e.lang==="jsx")&&j.line>=h&&(N=j.line-h+1));return}j.type==="done"&&T({results:j.results})}},z=setTimeout(()=>T({timeout:!0,error:x||"Zaman aşımı: sayfa yanıt vermedi. Sonsuz döngü olabilir mi?"}),e.lang==="jsx"?9e3:5e3);addEventListener("message",E),L.srcdoc=S})}}(window.KD),function(a){const p=['#line 1 "quagen_on.h"',"#include <stdio.h>","#include <stdlib.h>","#include <string.h>","#include <stdbool.h>","#include <stdint.h>","#include <math.h>","#include <ctype.h>","static long kd_ayrilan = 0;","#ifdef KD_TARAYICI","#define KD_BAS 16","#define KD_CANLI 0x51A6E7u","#define KD_OLU 0xDEADF0u",'static void kd_dur(const char *tur, void *p) { fprintf(stderr, "QUAGEN bellek denetimi: %s (%p)\\n", tur, p); abort(); }',"static void kd_kontrol(void *p) { unsigned char *b = (unsigned char *)p - KD_BAS; unsigned m = *(unsigned *)(b + 8);",'  if (m == KD_OLU) kd_dur("double-free: ayni bellek iki kez free edildi", p);','  if (m != KD_CANLI) kd_dur("bad-free: malloc ile alinmamis bir adres", p);','  size_t n = *(size_t *)b; for (int i = 0; i < 8; i++) if (b[KD_BAS + n + i] != 0xFD) kd_dur("heap-buffer-overflow: ayrilan blogun sonundan tasildi", p); }',"static void *kd_malloc(size_t n) { unsigned char *b = malloc(KD_BAS + n + 8); if (!b) return NULL;","  *(size_t *)b = n; *(unsigned *)(b + 8) = KD_CANLI; memset(b + KD_BAS, 0xBE, n); memset(b + KD_BAS + n, 0xFD, 8); kd_ayrilan++; return b + KD_BAS; }","static void *kd_calloc(size_t a, size_t c) { if (c && a > (size_t)-1 / c) return NULL; void *p = kd_malloc(a * c); if (p) memset(p, 0, a * c); return p; }","static void kd_free(void *p) { if (!p) return; kd_kontrol(p); unsigned char *b = (unsigned char *)p - KD_BAS;","  *(unsigned *)(b + 8) = KD_OLU; memset(p, 0xDD, *(size_t *)b); kd_ayrilan--; }","static void *kd_realloc(void *p, size_t n) { if (!p) return kd_malloc(n); kd_kontrol(p); size_t eski = *(size_t *)((unsigned char *)p - KD_BAS);","  void *q = kd_malloc(n); if (!q) return NULL; memcpy(q, p, eski < n ? eski : n); kd_free(p); return q; }","#else","static inline void *kd_malloc(size_t n) { void *p = malloc(n); if (p) kd_ayrilan++; return p; }","static inline void *kd_calloc(size_t a, size_t b) { void *p = calloc(a, b); if (p) kd_ayrilan++; return p; }","static inline void *kd_realloc(void *p, size_t n) { void *q = realloc(p, n); if (!p && q) kd_ayrilan++; return q; }","static inline void kd_free(void *p) { if (p) kd_ayrilan--; free(p); }","#endif","#define malloc kd_malloc","#define calloc kd_calloc","#define realloc kd_realloc","#define free kd_free",'#line 1 "main.c"'].join(`
`)+`
`,m={int:r=>`printf("\\n@@KD%d@@%d\\n", __i, (int)(${r}));`,long:r=>`printf("\\n@@KD%d@@%ld\\n", __i, (long)(${r}));`,size:r=>`printf("\\n@@KD%d@@%zu\\n", __i, (size_t)(${r}));`,double:r=>`printf("\\n@@KD%d@@%.9g\\n", __i, (double)(${r}));`,char:r=>`printf("\\n@@KD%d@@%c\\n", __i, (char)(${r}));`,bool:r=>`printf("\\n@@KD%d@@%d\\n", __i, (${r}) ? 1 : 0);`,str:r=>`{ const char *kd_s = (${r}); printf("\\n@@KD%d@@%s\\n", __i, kd_s ? kd_s : "(null)"); }`};function w(r){return`
#line 1 "quagen_test.c"
int main(void) {
  setvbuf(stdout, NULL, _IONBF, 0);
${r.map((e,t)=>e.expr?`  { int __i = ${t}; ${e.setup||""}
    ${m[e.type||"int"](e.expr)} }`:"").join(`
`)}
  return 0;
}
`}const c=(r,v)=>v==="str"?JSON.stringify(r):v==="char"?"'"+r+"'":String(r),g=r=>String(r).replace(/\r/g,"").split(`
`).map(v=>v.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,""),y=[[/heap-buffer-overflow/,"Ayrılan bellek bloğunun dışına erişildi: dizi sınırını aştın ya da metnin sonundaki '\\0' için yer ayırmadın."],[/stack-buffer-overflow/,"Yığındaki bir dizinin sınırı aşıldı: indeks 0 ile n − 1 arasında olmalı."],[/global-buffer-overflow/,"Global bir dizinin sınırı aşıldı."],[/heap-use-after-free/,"free edilmiş belleği kullandın. free'den sonra o işaretçiyle işin bitmiş olmalı."],[/double-free/,"Aynı bellek iki kez free edildi."],[/attempting free on address which was not malloc|bad-free/,"malloc ile alınmamış bir adres free edildi."],[/stack-overflow/,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/SEGV|segmentation|null pointer|address 0x0+\b/i,"Geçersiz bir adrese erişildi: NULL ya da başlatılmamış bir işaretçi kullanılıyor olabilir."],[/signed integer overflow/,"İşaretli tam sayı taştı: sonuç türün sınırını aştı. Daha geniş bir tür (long) gerekebilir."],[/division by zero/,"Sıfıra bölme yapıldı."],[/index .* out of bounds/,"Dizi indeksi sınırların dışında."],[/shift exponent/,"Geçersiz bit kaydırma miktarı."],[/load of null pointer|member access within null pointer/,"NULL işaretçi üzerinden okuma yapıldı."],[/memory access out of bounds/,"Belleğin geçersiz bir yerine erişildi: dizi sınırı dışı, NULL ya da başlatılmamış bir işaretçi olabilir."],[/call stack|Maximum call stack|stack exhausted/i,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/integer divide by zero|divide by zero/,"Sıfıra bölme yapıldı."],[/integer overflow/,"Tam sayı taşması (ya da INT_MIN / -1) oluştu."],[/\[wasm\] unreachable/,"Program tanımsız bir duruma ulaştı ve durduruldu: işaretli tam sayı taşması, dizi sınırı dışına erişim ya da abort() olabilir. Hata satırını bulmak için değişkenlerin değerlerini printf ile yazdır."]];function l(r){if(!r)return null;if(r.timedOut)return{text:"Program 4 saniyede bitmedi. Döngünün bitiş koşulunu ya da özyinelemenin temel durumunu kontrol et.",line:null};const v=r.stderr||"";if(!v&&r.exitCode===0)return null;const e=v.match(/main\.c:(\d+)/),t=e?Number(e[1]):null,n=y.find(([o])=>o.test(v)),i=(v.match(/SUMMARY: [^\n]+/)||v.match(/runtime error: [^\n]+/)||[""])[0];return n?{text:n[1]+(t?` (main.c, ${t}. satır)`:""),line:t,raw:i}:r.signal?{text:`Program ${r.signal} sinyaliyle sonlandı.`,line:t,raw:i}:r.exitCode!==0&&v?{text:"Program hata ile bitti.",line:t,raw:i||v.split(`
`)[0]}:null}a.explainCrash=l;function d(r){const v=String(r||"").split(`
`),e=v.find(i=>/main\.c:\d+:\d+: error/.test(i))||v.find(i=>/error/.test(i))||v[0]||"",t=e.match(/main\.c:(\d+):\d+: (?:fatal )?error: (.*)/),n=v.filter(i=>/main\.c:\d+:\d+: warning/.test(i));return{line:t?Number(t[1]):null,msg:t?t[2]:e,warnings:n}}a.cCompileInfo=d;let s=null;const u=()=>s||(s=fetch("/api/c/token",{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error;return r.json()}).then(r=>r.token).catch(r=>{throw s=null,r})),f=(r,v)=>a.cTarayici?a.cTarayici.calistirHepsi(r,v):Promise.resolve({netError:"C derleyicisi yüklenemedi."});async function _(r,v){if(a.statik)return f(r,v);let e;try{e=await u()}catch{return f(r,v)}try{let t=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":e},body:JSON.stringify({code:r,runs:v})});t.status===403&&(s=null,e=await u(),t=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":e},body:JSON.stringify({code:r,runs:v})}));const n=await t.json();return t.ok?n:{netError:n.error||"C çalıştırıcı hata verdi ("+t.status+")."}}catch{return{netError:"C çalıştırıcıya ulaşılamadı. Sunucuyu node server.js ile başlattığından emin ol."}}}a.runC=async function(r,v={}){const e=v.mode||"fn",t=v.tests||null,n=[],i=/\bmain\s*\(/.test(r);let o,k;if(e==="stdout"||!t&&i)o=p+r,k=t?t.filter(b=>!b.codeMatch&&!b.codeNot).map(b=>({stdin:b.stdin||""})):[{stdin:v.stdin||""}];else{const b=t?t.filter(x=>x.expr):[];o=p+r+(t?w(b):`
int main(void) { return 0; }
`),k=[{stdin:""}]}const h=await _(o,k);if(h.netError)return{logs:n,error:h.netError};const S=d(h.compile&&h.compile.output);if(S.warnings.forEach(b=>n.push({level:"warn",text:b.replace(/^.*?main\.c:/,"main.c:")})),!h.compile.ok)return{logs:n,error:"Derleme hatası: "+S.msg,line:S.line,compileOutput:h.compile.output,compileError:!0};const A=b=>l(b);if(!t){const b=h.runs[0];b.stdout&&b.stdout.replace(/\n$/,"").split(`
`).forEach(N=>n.push({level:"log",text:N}));const x=A(b);return x?{logs:n,error:x.text+(x.raw?`
`+x.raw:""),line:x.line}:(!b.stdout&&!i&&n.push({level:"log",text:"Derleme başarılı"+(S.warnings.length?", uyarıları oku.":", uyarı yok.")+" Bu görevde main yok; kodunu testler çağırır."}),{logs:n})}const L=[];if(e==="stdout"){let b=0;for(const x of t){if(x.codeMatch||x.codeNot){L.push(O(x,r));continue}const N=h.runs[b++],M=A(N),T=g(N.stdout),E=g(x.stdout),z=!M&&(x.contains?T.includes(g(x.contains)):T===E);L.push({label:x.label,pass:z,got:M?M.text:JSON.stringify(T),expected:JSON.stringify(x.contains?"…"+g(x.contains)+"…":E),crash:M,line:M&&M.line})}}else{const b=h.runs[0],x={};String(b.stdout).replace(/@@KD(\d+)@@([^\n]*)/g,(E,z,R)=>(x[z]=R,E));const N=String(b.stdout).replace(/\n?@@KD\d+@@[^\n]*\n?/g,`
`).trim();N&&N.split(`
`).forEach(E=>n.push({level:"log",text:E}));const M=A(b);let T=0;for(const E of t){if(E.codeMatch||E.codeNot){L.push(O(E,r));continue}const z=String(T++);if(!(z in x)){L.push({label:E.label,pass:!1,got:M?M.text:"Bu teste gelinemedi.",expected:c(E.expected,E.type),crash:M,line:M&&M.line,error:!0});continue}const R=x[z];let j;E.type==="double"?j=Math.abs(parseFloat(R)-E.expected)<=1e-6*Math.max(1,Math.abs(E.expected)):E.type==="bool"?j=R===(E.expected?"1":"0"):j=R===String(E.expected);const C=E.type==="bool"?String(R==="1"):E.type==="str"?JSON.stringify(R):E.type==="char"?"'"+R+"'":R;L.push({label:E.label,pass:j,got:C,expected:c(E.expected,E.type)})}M&&n.push({level:"error",text:M.text+(M.raw?`
`+M.raw:"")})}return{logs:n,results:L,line:(L.find(b=>b.line)||{}).line}};function O(r,v){const e=v.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,""),t=r.codeMatch?new RegExp(r.codeMatch).test(e):!new RegExp(r.codeNot).test(e);return{label:r.label,pass:t,got:t?"uygun":r.codeMatch?"bulunamadı":"kullanılmış",expected:r.codeHint||(r.codeMatch?"kodda olmalı":"kullanılmamalı")}}}(window.KD),function(a){let p=null;a.tutor={async available(){if(p!==null)return p;if(a.hesapYok)return p=!1;try{const m=await fetch("/api/health",{cache:"no-store"});p=m.ok?!!(await m.json()).ai:!1}catch{p=!1}return p},dersBaglami(m){const w=(window.KD_CURRICULUM||[]).filter(s=>(s.language||"js")===(m?m.language||"js":a.lang));if(!w.length)return null;const c=window.KD_APP,g=m||c&&c.mastery&&w.find(s=>c.mastery(s)<.66)||w[c&&c.mastery?w.length-1:0],y=[];let l=0;for(const s of w.filter(u=>u.no<g.no).sort((u,f)=>f.no-u.no)){const u=(s.concepts||[]).join(", ");if(l+u.length+3>1e3)break;y.unshift(u),l+=u.length+3}const d=((window.KAM_DERSLER||{})[g.id]||[]).filter(s=>s[0]==="kod").pop();return{baslik:`Ders ${g.no}: ${g.title}`,hedef:g.goal,kavramlar:(g.concepts||[]).join(", "),ogretilenler:y.join(" | "),ornek:m?String(d?d[1]:g.example&&g.example.code||"").slice(0,900):""}},diagnose(m,w){const c=[],g=m.error||"";if(m.timeout?c.push("Kodun bitmedi. Döngünün koşulu bir gün yanlış oluyor mu? Sayaç değişkenini artırıyor musun?"):/SyntaxError/.test(g)?c.push("Söz dizimi hatası"+(m.line?" ("+m.line+". satır civarı)":"")+": parantez, süslü parantez ve tırnakların eşleştiğini kontrol et. Mesaj: "+g):g&&c.push("Kod çalışırken hata oluştu: "+g),w&&w.lang==="c"&&m.compileError){const f=String(m.error),_=/undeclared identifier|use of undeclared/.test(f)?"Tanımlanmamış bir isim kullanıyorsun: yazımı ve değişkenin hangi blokta tanımlandığını kontrol et.":/implicit declaration of function/.test(f)?"Derleyici bu fonksiyonu tanımıyor: ilgili #include eksik olabilir ya da fonksiyonu kullanmadan önce tanımlamadın.":/expected ';'/.test(f)?"Bir ifadenin sonunda noktalı virgül eksik.":/redefinition of 'main'|redefinition/.test(f)?"Aynı isim iki kez tanımlanmış. Bu görevde main yazmana gerek yok; testler kendi main'ini ekler.":/incompatible (pointer|integer)/.test(f)?"Tür uyuşmazlığı: işaretçi ile değeri karıştırıyor olabilirsin (& ve * kullanımını kontrol et).":/expression is not assignable/.test(f)?"Atanamayan bir şeye değer atıyorsun. Karşılaştırma için == kullanılır.":/expected expression|expected '\)'|expected '}'/.test(f)?"Söz dizimi hatası: parantez ve süslü parantezlerin eşleştiğini kontrol et.":null;_&&c.splice(0,c.length,_+" Derleyici: "+f)}const y=(m.results||[]).find(f=>f.crash);if(y)return c.push(y.crash.text+(y.crash.raw?" Sanitizer raporu: "+y.crash.raw.replace(/^SUMMARY: /,""):"")),c;const l=m.results||[];if(!l.length)return c;const d=l.filter(f=>!f.pass);if(!d.length)return c;const s=d[0];/no such (table|column)/.test(s.got)?c.push("Veritabanında böyle bir tablo ya da sütun yok: "+s.got.replace(/^SQL hatası: /,"")+". Şemaya bak ve yazımı kontrol et."):/syntax error/.test(s.got)?c.push("SQL söz dizimi hatası: "+s.got.replace(/^SQL hatası: /,"")+". Anahtar kelimelerin sırası SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT olmalı."):s.slow?c.push("Sonucun doğru ama yavaş: "+s.ms+" ms. İç içe döngü, döngü içinde includes/indexOf ya da gereksiz sıralama var mı? Set, Map veya iki işaretçiyle tek geçişe indirmeyi dene."):/bulunamadı/.test(s.got)?c.push("Fonksiyon adı tam olarak `"+w.fn+"` olmalı. Büyük/küçük harf ve Türkçe karakterlere dikkat."):/is not defined/.test(s.got)?c.push("Tanımlanmamış bir isim kullanıyorsun: "+s.got.replace(/^ReferenceError: /,"")+". Yazım hatası olabilir mi?"):/is not a function/.test(s.got)?c.push("Fonksiyon olmayan bir şeyi çağırıyorsun: "+s.got+". Metot adını doğru yazdın mı?"):/Cannot read prop/.test(s.got)?c.push("undefined/null bir değerin özelliğine erişiliyor. Bu değişken o anda ne içeriyor? console.log ile bak."):w&&w.lang==="py"&&s.got==="None"&&s.expected!=="None"?c.push("Fonksiyonun None döndürüyor. `return` yazmayı unuttun mu? print() ekrana yazar, return değeri geri verir; ikisi aynı şey değildir."):w&&w.lang==="py"&&s.error?c.push(s.got):s.got==="undefined"&&s.expected!=="undefined"?c.push("Fonksiyonun hiçbir şey döndürmüyor (undefined). `return` yazmayı unuttun mu? console.log ile return aynı şey değildir."):s.got==="NaN"?c.push("Sonuç NaN: bir sayıya undefined ya da metin karışıyor olabilir. Döngü sınırlarını ve boş girdiyi kontrol et."):s.got==="Promise {…}"&&c.push("Sonuç bir Promise. Değerine ulaşmak için await kullanmalısın.");let u=null;if(w&&w.lang==="sql")try{const f=JSON.parse(s.expected),_=JSON.parse(s.got);if(Array.isArray(f)&&Array.isArray(_)){const O=f[0]?f[0].length:0,r=_[0]?_[0].length:0;_.length!==f.length?u="Satır sayısı tutmuyor: "+f.length+" satır bekleniyor, sorgun "+_.length+" satır döndürdü. "+(_.length>f.length?"Süzme koşulun (WHERE/HAVING) eksik ya da fazla geniş olabilir.":"Koşulun fazla dar ya da JOIN türü yanlış olabilir."):r!==O?u="Sütun sayısı tutmuyor: "+O+" sütun bekleniyor, sorgun "+r+" sütun döndürdü. SELECT listesini kontrol et.":JSON.stringify(f.slice().sort())===JSON.stringify(_.slice().sort())?u="Satırlar doğru ama sıraları farklı. ORDER BY'ı kontrol et.":u="Satır ve sütun sayısı doğru ama değerler farklı. Sonuç tablosunu Konsol sekmesinde beklenenle karşılaştır."}}catch{}return c.push(l.length-d.length+"/"+l.length+" test geçti. "+(u?"İlk başarısız test ("+s.label+"): "+u:"İlk başarısız test: "+s.label+" → beklenen "+s.expected+", senin sonucun "+s.got+".")),c},async ask(m){const w=await fetch("/api/tutor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)});if(!w.ok)throw new Error("Mentor şu an yanıt veremiyor ("+w.status+")");return(await w.json()).reply}}}(window.KD),function(a){const p=y=>String(y).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");a.esc=p;const m=/(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|of|in|new|async|await|try|catch|finally|throw|typeof|instanceof)\b|\b(true|false|null|undefined|NaN)\b|\b(\d+(?:\.\d+)?)\b/g;a.hl=y=>p(y).replace(m,(l,d,s,u,f,_)=>d?'<i class="t-c">'+d+"</i>":s?'<i class="t-s">'+s+"</i>":u?'<i class="t-k">'+u+"</i>":f?'<i class="t-l">'+f+"</i>":'<i class="t-n">'+_+"</i>");const w=/(&lt;!--.*?--&gt;)|(&lt;\/?[a-zA-Z][\w-]*)|("[^"]*")|(\s[a-zA-Z_:@-]+)(?==)|(\/?&gt;)/g;a.hlHtml=y=>p(y).replace(w,(l,d,s,u,f,_)=>d?'<i class="t-c">'+d+"</i>":s?'<i class="t-k">'+s+"</i>":u?'<i class="t-s">'+u+"</i>":f?'<i class="t-l">'+f+"</i>":'<i class="t-k">'+_+"</i>"),a.hlCss=y=>p(y).replace(/(\/\*.*?\*\/)|([\w-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|fr|rem|em|%|s)?\b)/g,(l,d,s,u)=>d?'<i class="t-c">'+d+"</i>":s?'<i class="t-l">'+s+"</i>":'<i class="t-n">'+u+"</i>"),a.hlDoc=(y,l)=>{if(l==="css")return y.split(`
`).map(a.hlCss);if(l==="sql")return y.split(`
`).map(a.hlSql);if(l==="c")return y.split(`
`).map(a.hlC);if(l==="jsx")return y.split(`
`).map(s=>a.hl(s).replace(/(&lt;\/?)([A-Za-z][\w.]*)/g,'$1<i class="t-tag">$2</i>').replace(/\/?&gt;/g,'<i class="t-tag">$&</i>'));if(l!=="html")return y.split(`
`).map(a.hl);let d="html";return y.split(`
`).map(s=>d==="html"&&/<script\b/i.test(s)&&!/<\/script>/i.test(s)?(d="js",a.hlHtml(s)):d==="html"&&/<style\b/i.test(s)&&!/<\/style>/i.test(s)?(d="css",a.hlHtml(s)):d!=="html"&&/<\/(script|style)>/i.test(s)?(d="html",a.hlHtml(s)):d==="js"?a.hl(s):d==="css"?a.hlCss(s):a.hlHtml(s))};const c=/(--.*$)|('(?:[^']|'')*')|\b(SELECT|FROM|WHERE|AND|OR|NOT|NULL|IS|IN|AS|ON|JOIN|LEFT|INNER|OUTER|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|ASC|DESC|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|PRIMARY|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|BEGIN|COMMIT|ROLLBACK|TRANSACTION|BETWEEN|LIKE|CASE|WHEN|THEN|ELSE|END|EXPLAIN|QUERY|PLAN|INTEGER|TEXT|REAL|DROP|ALTER|ADD|COLUMN|IF|EXISTS)\b|\b(\d+(?:\.\d+)?)\b/gi;a.hlSql=y=>p(y).replace(c,(l,d,s,u,f)=>d?'<i class="t-c">'+d+"</i>":s?'<i class="t-s">'+s+"</i>":u?'<i class="t-k">'+u+"</i>":'<i class="t-n">'+f+"</i>");const g=/(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(^\s*#\s*\w+.*$)|\b(int|long|short|char|double|float|void|unsigned|signed|const|static|struct|typedef|enum|union|return|if|else|for|while|do|switch|case|default|break|continue|sizeof|size_t|bool|true|false|NULL)\b|\b(\d+(?:\.\d+)?[uUlLfF]*)\b/g;a.hlC=y=>p(y).replace(g,(l,d,s,u,f,_)=>d?'<i class="t-c">'+d+"</i>":s?'<i class="t-s">'+s+"</i>":u?'<i class="t-l">'+u+"</i>":f?'<i class="t-k">'+f+"</i>":'<i class="t-n">'+_+"</i>"),a.md=y=>p(y).replace(/`` (.+?) ``/g,(l,d)=>"<code>"+d.replace(/`/g,"&#96;")+"</code>").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>")}(window.KD);
;
/* assets/js/python.js */
(function(d){const g="https://cdn.jsdelivr.net/pyodide/v"+"0.26.4"+"/full/",z=String.raw`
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
`,N=`
let pyP = null;
function hazir() {
  if (!pyP) {
    importScripts(${JSON.stringify(g)} + "pyodide.js");
    pyP = loadPyodide({ indexURL: ${JSON.stringify(g)} }).then((py) => { py.runPython(${JSON.stringify(z)}); return py; });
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
};`,w={NameError:e=>{const a=(e.match(/'([^']+)'/)||[])[1];return(a?"`"+a+"`":"Bu isim")+" tanımlı değil. Yazımı (büyük/küçük harf) kontrol et ya da kullanmadan önce tanımla."},UnboundLocalError:()=>"Fonksiyonun içinde bu değişkene değer atadığın için Python onu yerel sayıyor, ama atamadan önce okuyorsun.",TypeError:e=>/unsupported operand|can only concatenate|must be str/.test(e)?"Uyumsuz türleri birleştiriyorsun (ör. metin + sayı). Gerekirse str() ya da int() ile dönüştür.":/not callable/.test(e)?"Fonksiyon olmayan bir şeyi çağırıyorsun. Bir değişkene fonksiyonla aynı adı vermiş olabilir misin?":/argument/.test(e)?"Fonksiyonu yanlış sayıda ya da yanlış adlı argümanla çağırıyorsun.":/not subscriptable/.test(e)?"İndekslenemeyen bir değere [ ] ile erişiyorsun (ör. None ya da sayı).":/not iterable/.test(e)?"Üzerinde döngü kurulamayan bir değeri dolaşmaya çalışıyorsun.":"Bir işlem yanlış türde değerle yapılıyor.",ValueError:e=>/invalid literal for int/.test(e)?"int() sayıya çevrilemeyen bir metin aldı. Girdide boşluk ya da harf olabilir mi? strip() dene.":"Doğru türde ama geçersiz bir değer.",IndexError:()=>"Liste dışına çıktın. Geçerli indeksler 0 ile len(liste) − 1 arasındadır; boş liste olabilir mi?",KeyError:e=>"Sözlükte "+e+" anahtarı yok. `in` ile kontrol et ya da .get(anahtar, varsayılan) kullan.",ZeroDivisionError:()=>"Sıfıra bölme. Bölmeden önce paydanın 0 olup olmadığını kontrol et.",AttributeError:e=>/NoneType/.test(e)?"None değerinin bir özelliğine erişiyorsun. Bir fonksiyon return etmeyi unutmuş olabilir (ör. list.sort() None döndürür).":"Bu nesnede böyle bir özellik ya da metot yok. Adını ve türünü kontrol et.",IndentationError:()=>"Girinti hatası. Python'da bloklar girintiyle belirlenir: aynı bloktaki satırlar aynı miktarda (4 boşluk) içeride olmalı; iki noktadan (:) sonra girinti gelir.",TabError:()=>"Sekme ve boşluk karışmış. Girintide yalnızca boşluk kullan.",SyntaxError:e=>/expected ':'/.test(e)?"if, for, while, def ve class satırlarının sonunda iki nokta (:) olmalı.":/never closed|unterminated|EOF/.test(e)?"Açılan bir parantez ya da tırnak kapanmamış.":/invalid syntax. Maybe you meant '==' /.test(e)?"Karşılaştırma için == kullanılır; = atamadır.":"Söz dizimi hatası: parantezleri, tırnakları ve iki noktaları kontrol et.",RecursionError:()=>"Özyineleme durmuyor. Temel durumun var mı ve her çağrı ona yaklaşıyor mu?",EOFError:()=>"input() okuyacak girdi bulamadı. Programına girdi vermek için çıktı panelindeki Girdi kutusunu kullan.",ModuleNotFoundError:()=>"Bu modül tarayıcıdaki Python'da yok. Standart kütüphane modüllerini kullan.",AssertionError:()=>"Bir assert koşulu sağlanmadı.",StopIteration:()=>"Biten bir yineleyiciden next() ile değer istendi.",OverflowError:()=>"Sayı çok büyük (genellikle ondalıklı sayılarda).",MemoryError:()=>"Bellek yetmedi: çok büyük bir liste ya da sonsuz büyüyen bir yapı olabilir."};d.pyAcikla=e=>{if(!e)return"";const a=w[e.tur];return(a?a(e.mesaj||"")+" ":"")+"("+e.tur+(e.mesaj?": "+e.mesaj:"")+(e.satir?", "+e.satir+". satır":"")+")"};let u=null,f=null,h=Promise.resolve();function _(){return f||(f=URL.createObjectURL(new Blob([N],{type:"text/javascript"}))),u=new Worker(f),u}const m=e=>String(e??"").replace(/\r/g,"").split(`
`).map(a=>a.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,"");function x(e,a){const l=a.replace(/#.*$/gm,""),n=e.codeMatch?new RegExp(e.codeMatch).test(l):!new RegExp(e.codeNot).test(l);return{label:e.label,pass:n,got:n?"uygun":e.codeMatch?"bulunamadı":"kullanılmış",expected:e.codeHint||(e.codeMatch?"kodda olmalı":"kullanılmamalı")}}function v(e,a){return new Promise(l=>{const n=u||_();let y=setTimeout(()=>r({yuklemeZamanAsimi:!0}),9e4);function r(t){clearTimeout(y),n.onmessage=null,(t.zamanAsimi||t.yuklemeZamanAsimi)&&(n.terminate(),u===n&&(u=null)),l(t)}n.onmessage=t=>{if(t.data.tip==="basladi"){clearTimeout(y),y=setTimeout(()=>r({zamanAsimi:!0}),a);return}r(t.data)},n.onerror=t=>{t.preventDefault&&t.preventDefault(),n.terminate(),u===n&&(u=null),r({ic:t.message||"Python çalıştırıcı hatası"})},n.postMessage(e)})}d.pyHazirla=()=>{u||(_(),v({code:"pass",mode:"stdout",tests:null},5e3))},d.runPy=function(e,a={}){const l=h.then(()=>P(e,a));return h=l.catch(()=>{}),l};async function P(e,a){const l=a.mode||"fn",n=a.tests||null,y=n?n.filter(s=>!s.codeMatch&&!s.codeNot):null,r=[],t=await v({code:e,mode:l,tests:y,stdin:a.stdin||""},a.timeout||5e3);if(t.yukleme||t.yuklemeZamanAsimi)return{logs:r,error:"Python yüklenemedi. İnternet bağlantını kontrol et ve tekrar dene."};if(t.zamanAsimi)return{logs:r,timeout:!0,error:"Zaman aşımı: kod "+(a.timeout||5e3)/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"};if(t.ic)return{logs:r,error:"Python çalıştırıcı hatası: "+t.ic};if(t.derleme)return{logs:r,error:d.pyAcikla(t.derleme),line:t.derleme.satir,compileError:!0};const p=s=>m(s).split(`
`).filter((o,i,c)=>o||i<c.length-1);if(!n||l==="stdout"){if(!n){const i=t.kosular[0];return i.stdout&&p(i.stdout).forEach(c=>r.push({level:"log",text:c})),i.hata?{logs:r,error:d.pyAcikla(i.hata),line:i.hata.satir}:{logs:r}}const s=[];let o=0;for(const i of n){if(i.codeMatch||i.codeNot){s.push(x(i,e));continue}const c=t.kosular[o++],b=m(c.stdout),S=m(i.stdout),O=!c.hata&&(i.contains?b.includes(m(i.contains)):b===S);s.push({label:i.label,pass:O,got:c.hata?d.pyAcikla(c.hata):JSON.stringify(b),expected:JSON.stringify(i.contains?"…"+m(i.contains)+"…":S),error:!!c.hata,line:c.hata&&c.hata.satir})}return{logs:r,results:s,line:(s.find(i=>i.line)||{}).line}}t.cikti&&p(t.cikti).forEach(s=>r.push({level:"log",text:s}));const k=[];let M=0;for(const s of n){if(s.codeMatch||s.codeNot){k.push(x(s,e));continue}const o=t.sonuclar[M++];o.hata?k.push({label:o.label,pass:!1,got:d.pyAcikla(o.hata),expected:o.expected||"",error:!0,line:o.hata.satir}):k.push({label:o.label,pass:o.pass,got:o.got,expected:o.expected})}return{logs:r,results:k,line:(k.find(s=>s.line)||{}).line}}const j=/(#.*$)|("""[^]*?"""|'''[^]*?'''|[rbfRBF]?"(?:[^"\\]|\\.)*"|[rbfRBF]?'(?:[^'\\]|\\.)*')|(@[\w.]+)|\b(def|class|return|if|elif|else|for|while|in|not|and|or|is|None|True|False|import|from|as|try|except|finally|raise|with|lambda|yield|pass|break|continue|global|nonlocal|assert|del|async|await|match|case)\b|\b(print|len|range|int|str|float|list|dict|set|tuple|sum|min|max|sorted|enumerate|zip|map|filter|input|abs|round|isinstance|open|any|all|reversed|type|bool|self)\b|\b(\d+(?:\.\d+)?)\b/g,A=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");d.hlPy=e=>A(e).replace(j,(a,l,n,y,r,t,p)=>l?'<i class="t-c">'+l+"</i>":n?'<i class="t-s">'+n+"</i>":y?'<i class="t-l">'+y+"</i>":r?'<i class="t-k">'+r+"</i>":t?'<i class="t-l">'+t+"</i>":'<i class="t-n">'+p+"</i>");const E=d.hlDoc;E&&(d.hlDoc=(e,a)=>a==="py"?e.split(`
`).map(d.hlPy):E(e,a))})(window.KD);
;
/* assets/js/portfolyo.js */
(function(){const b=(s,n=document)=>n.querySelector(s),r=(s,n=document)=>[...n.querySelectorAll(s)],i=s=>String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),u=matchMedia("(prefers-reduced-motion: reduce)").matches,c=b("#pf"),g=(location.pathname.match(/^\/p\/([a-z0-9_-]{3,24})/)||[])[1]||new URLSearchParams(location.search).get("u"),y=s=>String(s||"K").trim().split(/\s+/).map(n=>n[0]).slice(0,2).join("").toLocaleUpperCase("tr");function j(s,n){const o=2*Math.PI*44;return`<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="ring-bg"/><circle cx="50" cy="50" r="44" class="ring-fg" stroke-dasharray="${o}" stroke-dashoffset="${o}" data-hedef="${o*(1-s)}" style="--d:${n*120}ms"/></svg>`}const L=s=>i(s).split("").map((n,l)=>n===" "?" ":`<span class="ch" style="--i:${l}">${n}</span>`).join("");function D(){document.title="Portföy — QUAGEN",c.innerHTML=`<section class="empty reveal in"><h1>Portföyün burada yayınlanır</h1><p>Geçtiğin görevlerden seçtiklerin, belgelerin ve beceri haritan tek sayfada toplanır. Hesabınla giriş yap, Profil sayfasından portföyünü aç; sana paylaşabileceğin bir adres verilir.</p><a class="btn" href="${KD.statik?"nextgen.html#profil":"/nextgen.html#profil"}">Profilime git</a></section>`}function h(s){document.title="Portföy bulunamadı — QUAGEN",c.innerHTML=`<section class="empty reveal in"><p class="big-404">404</p><h1>${i(s)}</h1><p>Kullanıcı adını kontrol et. Portföy sahibi onu gizlemiş de olabilir.</p><a class="btn" href="${KD.statik?"index.html":"/index.html"}">QUAGEN'e git</a></section>`}async function S(){if(!g)return D();let s;try{const a=await fetch("/api/portfoy/"+encodeURIComponent(g));if(!a.ok)return h("Bu portföy bulunamadı ya da gizli.");s=(await a.json()).portfoy}catch{return h("Portföy yüklenemedi.")}const n=s.ad||"@"+s.kullaniciAdi;document.title=`${n} — QUAGEN portföyü`;const l=s.ozet&&s.ozet.diller||[],o=l.reduce((a,e)=>a+(e.gecilen||0),0),z=l.reduce((a,e)=>a+(e.xp||0),0),A=Math.max(0,...l.map(a=>a.enUzunSeri||0)),p=l.flatMap(a=>(a.parkurlar||[]).filter(e=>e.toplam&&e.gecilen===e.toplam).map(e=>({dil:a.ad,ad:e.ad,alt:"tüm görevler testlerle doğrulandı"}))).concat((s.ozet&&s.ozet.yollar||[]).filter(a=>a.toplam&&a.gecilen===a.toplam).map(a=>({dil:"Lab",ad:a.ad,alt:Number(a.toplam)+" uygulamalı lab"}))),m=s.baglantilar||{},E=[["GitHub",m.github],["LinkedIn",m.linkedin],["Web",m.web]].filter(a=>a[1]);c.innerHTML=`
      <section class="hero">
        <div class="hero-av" aria-hidden="true"><span>${i(y(s.ad||s.kullaniciAdi))}</span></div>
        <div class="hero-txt">
          <p class="handle">@${i(s.kullaniciAdi)}${s.konum?` · ${i(s.konum)}`:""}</p>
          <h1 class="name" aria-label="${i(n)}">${L(n)}</h1>
          ${s.baslik?`<p class="headline">${i(s.baslik)}</p>`:""}
          ${s.bio?`<p class="bio">${i(s.bio)}</p>`:""}
          <div class="links">${E.map(([a,e])=>`<a href="${i(e)}" target="_blank" rel="noopener nofollow">${a}</a>`).join("")}<span class="since">QUAGEN'de ${new Date(s.uyelik).toLocaleDateString("tr-TR",{month:"long",year:"numeric"})}'den beri</span></div>
        </div>
      </section>

      <section class="stats reveal">
        <div><b data-count="${o}">0</b><span>testli görev geçti</span></div>
        <div><b data-count="${l.length}">0</b><span>dil</span></div>
        <div><b data-count="${p.length}">0</b><span>sertifika</span></div>
        <div><b data-count="${z}">0</b><span>XP</span></div>
        <div><b data-count="${A}">0</b><span>gün en uzun seri</span></div>
      </section>

      ${l.length?`<section class="sec reveal"><h2>Diller ve parkurlar</h2>
        <div class="langs">${l.map((a,e)=>`
          <article class="lang">
            <div class="lang-ring">${j(a.toplam?a.gecilen/a.toplam:0,e)}<div class="lr-in"><b>${a.toplam?Math.round(a.gecilen/a.toplam*100):0}%</b><span>${i(a.ad)}</span></div></div>
            <ul class="tracks">${(a.parkurlar||[]).map(t=>`<li class="${t.toplam&&t.gecilen===t.toplam?"done":""}"><span>${i(t.ad)}</span><span class="tm"><i style="--w:${t.toplam?t.gecilen/t.toplam*100:0}%"></i></span><small>${t.gecilen}/${t.toplam}</small></li>`).join("")}</ul>
          </article>`).join("")}</div></section>`:""}

      ${p.length?`<section class="sec reveal"><h2>Sertifikalar</h2><div class="certs">${p.map(a=>`<div class="cert"><span class="seal" aria-hidden="true"></span><b>${i(a.ad)}</b><small>${i(a.dil)} · ${i(a.alt)}</small></div>`).join("")}</div></section>`:""}

      ${l.some(a=>(a.beceriler||[]).some(e=>e.v!=null))?`<section class="sec reveal"><h2>Beceri haritası</h2><p class="muted">Her kare bir konu. Renk, Bayesçi bilgi takibiyle tahmin edilen hâkimiyet düzeyi.</p>
        ${l.map(a=>`<div class="skills"><span class="sk-t">${i(a.ad)}</span><div class="sk-cells">${(a.beceriler||[]).map((e,t)=>`<span class="sk lv-${e.v==null?0:e.v<40?1:e.v<70?2:e.v<95?3:4}" style="--i:${t}" title="${i(e.ad)}${e.v==null?"":" · %"+e.v}">${e.no}</span>`).join("")}</div></div>`).join("")}
        <div class="sk-legend"><span><i class="lv-1"></i>Başlangıç</span><span><i class="lv-2"></i>Gelişiyor</span><span><i class="lv-3"></i>Yakın</span><span><i class="lv-4"></i>Hâkim</span></div></section>`:""}

      ${(s.projeler||[]).length?`<section class="sec reveal"><h2>Öne çıkan çözümler</h2><div class="projects">${s.projeler.map((a,e)=>`
        <article class="proj" style="--i:${e}">
          <div class="proj-top"><span class="tag">${i(a.dil==="c"?"C":a.dil==="py"?"Python":a.kodDili==="jsx"?"React":a.kodDili==="sql"?"SQL":a.kodDili==="html"?"HTML":a.kodDili==="css"?"CSS":"JavaScript")}</span><span class="ok">Testleri geçti</span></div>
          <h3>${i(a.baslik)}</h3>
          <p class="muted small">${i(a.faz)}</p>
          ${a.not?`<p class="note">${i(a.not)}</p>`:""}
          <button class="code-toggle" aria-expanded="false">Kodu göster</button>
          <div class="code-wrap"><pre class="code">${KD.hlDoc(a.kod,a.kodDili==="jsx"?"jsx":a.kodDili).map((t,d)=>`<span class="ln" style="--n:${d}"><i class="n">${d+1}</i>${t||" "}</span>`).join("")}</pre></div>
        </article>`).join("")}</div></section>`:""}`,r(".code-toggle").forEach(a=>a.addEventListener("click",()=>{const e=a.nextElementSibling,t=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",!t),a.textContent=t?"Kodu göster":"Kodu gizle",e.style.maxHeight=t?"0px":e.scrollHeight+"px",e.classList.toggle("open",!t)}));const v=a=>{const e=Number(a.dataset.count)||0;if(u||!e){a.textContent=e.toLocaleString("tr-TR");return}const t=performance.now(),d=900,f=w=>{const k=Math.min(1,(w-t)/d);a.textContent=Math.round(e*(1-Math.pow(1-k,3))).toLocaleString("tr-TR"),k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)},$=new IntersectionObserver(a=>a.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),r("[data-count]",e.target).forEach(v),r(".ring-fg",e.target).forEach(t=>t.style.strokeDashoffset=t.dataset.hedef),$.unobserve(e.target))}),{threshold:.15});r(".reveal").forEach(a=>u?(a.classList.add("in"),r("[data-count]",a).forEach(v),r(".ring-fg",a).forEach(e=>e.style.strokeDashoffset=e.dataset.hedef)):$.observe(a)),requestAnimationFrame(()=>c.classList.add("ready"))}S()})();
;
/* assets/js/pwa.js */
(function(){"use strict";window.QUAGEN_STATIK&&"serviceWorker"in navigator&&window.isSecureContext&&addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});let e=null;const n=()=>{if(!(e||!document.body)){if(!document.getElementById("kd-pwa-stil")){const t=document.createElement("style");t.id="kd-pwa-stil",t.textContent=".kd-cevrimdisi{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:10px;max-width:calc(100vw - 32px);padding:10px 16px;border-radius:980px;background:#0b1530;color:#f5f1e6;font:500 13px/1.35 -apple-system,BlinkMacSystemFont,'Inter',sans-serif;box-shadow:0 0 0 1px rgba(212,178,106,.35),0 18px 40px -18px rgba(0,0,0,.6)}.kd-cevrimdisi i{flex:none;width:8px;height:8px;border-radius:50%;background:#d4b26a}@media (prefers-reduced-motion:no-preference){.kd-cevrimdisi{animation:kd-cd-gir .25s ease-out}}@keyframes kd-cd-gir{from{opacity:0;transform:translate(-50%,8px)}}",document.head.appendChild(t)}e=document.createElement("div"),e.className="kd-cevrimdisi",e.setAttribute("role","status"),e.innerHTML='<i aria-hidden="true"></i><span>Çevrimdışısın. İlerlemen bu cihazda saklanıyor; bağlanınca eşitlenir.</span>',document.body.appendChild(e)}},a=()=>{e&&(e.remove(),e=null)};addEventListener("offline",n),addEventListener("online",a);const i=()=>{navigator.onLine===!1&&n()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i):i()})();
;