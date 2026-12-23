(()=>{const O=["Döngü","Dizi","İşaretçi","Fonksiyon","Özyineleme","Kabarcık sıralaması"];function q(o,t){const l=t.slice(),c=l.length,r=[],i=(s,e,a,p=[],d=["main"])=>r.push({line:s,note:e,vars:a,active:p,a:l.slice(),stack:d.slice()}),m="int a[] = {"+l.join(", ")+"};";let u;if(o===0||o===1){const s=o===0,e=s?l[0]:c;u=[s?"int toplam = 0;":m,"int i = "+(s?1:0)+";",...s?[]:["int toplam = 0;"],"while (i "+(s?"<=":"<")+" "+e+") {","    toplam += "+(s?"i":"a[i]")+";","    i++;","}",'printf("%d", toplam);'];let a=s?1:0,p=0;const d=s?2:3;for(i(d-1,"Toplamı sıfırdan başlat.",{i:a,toplam:p});s?a<=e:a<e;){const n=s?a:l[a],y=s?[]:[a];i(d,"Koşul doğru. Gövdeye gir.",{i:a,toplam:p},y);const D=p+" + "+n+" = "+(p+n);p+=n,i(d+1,D,{i:a,toplam:p},y),a++,i(d+2,"Sayacı bir artır.",{i:a,toplam:p})}i(d,"Koşul yanlış. Gövdeyi atla.",{i:a,toplam:p}),i(u.length-1,"Çıktı → "+p,{i:a,toplam:p})}else if(o===2){u=[m,"int *p = a;","p += "+(c-1)+";","*p += 5;",'printf("%d", a['+(c-1)+"]);"],i(0,"Kutular ardışık int değerlerini temsil ediyor.",{}),i(1,"p ilk elemanın adresini tutuyor.",{p:"&a[0]","*p":l[0]},[0]);const s="&a["+(c-1)+"]";i(2,"İşaretçi "+(c-1)+" eleman ilerledi.",{p:s,"*p":l[c-1]},[c-1]),l[c-1]+=5,i(3,"*p üzerinden yazınca dizinin kendisi değişir.",{p:s,"*p":l[c-1]},[c-1]),i(4,"Çıktı → "+l[c-1],{p:s},[c-1])}else if(o===3||o===4){let p=function(n){if(e.push("f("+n+")"),i(0,"Çağrı için ayrı bir n oluştur.",{x:a,n},[],e),s){if(i(1,n<=1?"Taban durumu. 1 döndür.":"Bir alt çağrı gerekli.",{n},[],e),n<=1)return e.pop(),1;i(2,"f("+(n-1)+") sonucunu bekle.",{n},[],e);const y=p(n-1);return i(2,n+" × "+y+" = "+n*y,{n,sonuç:n*y},[],e),e.pop(),n*y}return n+=2,i(1,"Kopya değişti. x aynı kaldı.",{x:a,n},[],e),i(2,"n değerini geri gönder.",{x:a,n},[],e),e.pop(),n};var f=p;const s=o===4;u=s?["int f(int n) {","    if(n <= 1) return 1;","    return n * f(n-1);","}"]:["int f(int n) {","    n += 2;","    return n;","}"],u.push("int main(void) {","    int x = "+l[0]+";","    int y = f(x);",'    printf("%d %d", x, y);',"}");const e=["main"],a=l[0];i(5,"main içinde x ilk değerini aldı.",{x:a});const d=p(a);i(6,"Çağrı tamamlandı.",{x:a,y:d}),i(7,"Çıktı → "+a+" "+d,{x:a,y:d})}else{u=[m,"for(int i=0; i<"+(c-1)+"; i++)","  for(int j=0; j<"+(c-1)+"-i; j++)","    if(a[j] > a[j+1]) {","      int t=a[j];","      a[j]=a[j+1];","      a[j+1]=t;","    }"],i(0,"Her turda kalan en büyük değer sağa taşınır.",{});for(let s=0;s<c-1;s++)for(let e=0;e<c-1-s;e++){const a=[e,e+1],p=l[e]>l[e+1];if(i(3,p?"Sol daha büyük. Değiştir.":"Sıra doğru, devam et.",{i:s,j:e},a),p){const d=l[e];i(4,"Sol değeri koru.",{i:s,j:e,t:d},a),l[e]=l[e+1],i(5,"Sağ değeri sola yaz.",{i:s,j:e,t:d},[e]),l[e+1]=d,i(6,"Saklanan değeri sağa yaz.",{i:s,j:e,t:d},[e+1])}}i(1,"Sıralama tamamlandı.",{i:c-1})}return{code:u,frames:r}}KD.study.trace=q;const T=[["Döngüyle toplam",`sayilar = [4, 8, 15]
toplam = 0
for s in sayilar:
    toplam += s
print(toplam)`],["Koşullar",`notu = 78
if notu >= 85:
    harf = "A"
elif notu >= 70:
    harf = "B"
else:
    harf = "C"
print(harf)`],["Fonksiyon",`def indirim(fiyat, oran):
    tutar = fiyat * oran / 100
    return fiyat - tutar

yeni = indirim(200, 25)
print(yeni)`],["Özyineleme",`def faktoriyel(n):
    if n <= 1:
        return 1
    return n * faktoriyel(n - 1)

print(faktoriyel(4))`],["Liste kopyası",`a = [1, 2]
b = a
c = a.copy()
b.append(3)
print(a, c)`],["Sözlükle sayma",`kelime = "kelebek"
say = {}
for harf in kelime:
    say[harf] = say.get(harf, 0) + 1
print(say)`],["Kabarcık sıralaması",`d = [5, 2, 7, 1]
for i in range(len(d) - 1):
    for j in range(len(d) - 1 - i):
        if d[j] > d[j + 1]:
            d[j], d[j + 1] = d[j + 1], d[j]
print(d)`]],H={py:T,js:[["Döngüyle toplam",`const sayilar = [4, 8, 15];
let toplam = 0;
for (const s of sayilar) {
  toplam += s;
}
console.log(toplam);`],["Koşullar",`const not = 78;
let harf;
if (not >= 85) {
  harf = "A";
} else if (not >= 70) {
  harf = "B";
} else {
  harf = "C";
}
console.log(harf);`],["Fonksiyon",`function indirim(fiyat, oran) {
  const tutar = (fiyat * oran) / 100;
  return fiyat - tutar;
}

const yeni = indirim(200, 25);
console.log(yeni);`],["map ve filter",`const fiyatlar = [40, 120, 75];
const ucuz = fiyatlar.filter((f) => f < 100);
const zamli = ucuz.map((f) => f * 2);
console.log(zamli);`],["Kapanış (closure)",`function sayac() {
  let n = 0;
  return function artir() {
    n++;
    return n;
  };
}

const say = sayac();
say();
console.log(say());`],["Aynı nesne",`const a = { puan: 1 };
const b = a;
const c = { ...a };
b.puan = 5;
console.log(a.puan, c.puan);`],["Özyineleme",`function faktoriyel(n) {
  if (n <= 1) return 1;
  return n * faktoriyel(n - 1);
}

console.log(faktoriyel(4));`]]};let k={kod:T[0][1],girdi:""};KD.study.izAc=(o,t="",l="py")=>{k={kod:o,girdi:t,dil:l,basla:!0},location.hash==="#izle"?KD.study.izle(document.querySelector("#view .qs")):location.hash="#izle"};const C='<section class="iz-nasil"><h2>Nasıl kullanılır?</h2><ol><li><b>Bir örnek seç</b> ya da kendi kodunu kutuya yapıştır.</li><li><b>Adım adım izle’ye bas.</b> Solda çalışan satır işaretlenir, sağda o andaki değişkenler durur.</li><li><b>Sıradaki değeri tahmin et.</b> Yanılırsan değerin nereden geldiği yazar. Tahmin etmek istemezsen İleri’ye bas.</li></ol></section>';function E(o,t){const l=H[t],c=t==="js";(k.dil||"py")!==t&&(k={kod:l[0][1],girdi:"",dil:t}),o.innerHTML=`<div class="iz-kur"><div class="q-row"><label class="iz-sec">Örnek <select id="iz-ornek"><option value="">Kendi kodum</option>${l.map((e,a)=>`<option value="${a}">${e[0]}</option>`).join("")}</select></label><button class="btn primary" id="iz-basla">Adım adım izle</button><button class="btn" id="iz-terminal">Terminalde düzenle</button><p id="iz-info" role="status"></p></div>
      <div id="iz-kod"></div>
      <details class="iz-girdi" ${c?"hidden":""} ${k.girdi?"open":""}><summary>Girdi</summary><textarea id="iz-stdin" rows="2" spellcheck="false" aria-label="Program girdisi" placeholder="Program okursa: her satır bir girdi"></textarea></details></div><p id="iz-soru" class="iz-soru" hidden></p><div id="iz-oyna">${C}</div>`;const r=e=>o.querySelector(e),i=r("#iz-info"),m=r("#iz-ornek");m.value=String(l.findIndex(e=>e[1]===k.kod)),m.selectedIndex<0&&(m.value=""),r("#iz-stdin").value=k.girdi;const u=window.KD_APP.makeEditor(r("#iz-kod"),k.kod,e=>{k.kod=e,m.value&&l[m.value][1]!==e&&(m.value="",f())},()=>s(),c?"javascript":"python"),f=()=>{const e=m.value&&window.KD_KODYER.SORU[l[m.value][0]],a=r("#iz-soru");a.hidden=!e,a.innerHTML=e?`<b>İzlemeden önce tahmin et:</b> ${KD.esc(e)}`:""};f(),r("#iz-terminal").onclick=async()=>{await window.KD_ATOLYE.labYukle(),window.KD_KODYER.terminale({kod:k.kod,dil:t,girdi:k.girdi})},m.onchange=()=>{if(f(),!m.value)return;const e=l[m.value][1];u.set(e),k.kod=e,r("#iz-stdin").value=k.girdi="",s()},r("#iz-stdin").oninput=e=>k.girdi=e.target.value,r("#iz-basla").onclick=()=>s();async function s(){const e=k.kod,a=r("#iz-oyna"),p=r("#iz-basla");if(!p.disabled){if(!e.trim()){i.textContent="Önce biraz kod yaz.";return}p.disabled=!0,i.textContent="Çalışıyor…",a.innerHTML="";try{await KD.study.load("iz");let d,n;if(c){const[z]=await Promise.all([KD.loadBabel(),KD.study.load("iz-js")]),b=window.IZ_JS.program(z,e);b.hata?n={kareler:[],hata:b.hata}:d=await KD.run(b.kod,{wait:b.bekle,timeout:5e3})}else d=await KD.runPy(window.IZ.program(e),{mode:"stdout",stdin:k.girdi,timeout:8e3});if(n||=window.IZ.kareler(e,(d.logs||[]).map(z=>z.text).join(`
`)),!o.isConnected)return;const y=n&&n.hata;i.textContent=n?n.kesildi?`İlk ${n.kareler.length} adım gösteriliyor. Döngün hiç bitmiyor olabilir.`:"":d.error||"Kod izlenemedi. Yeniden dene.",y&&await KD.study.load("hata").catch(()=>{});const D=y&&window.KD_HATA?window.KD_HATA.html({ileti:`${y.tur}: ${y.mesaj}`,kod:e,dil:t,satir:y.satir}):"";if(D?a.innerHTML=`<div class="iz-hata">${D}</div>`:y&&(a.innerHTML=`<p class="iz-hata">${y.satir?`<b>${y.satir}. satır.</b> `:""}${KD.esc(c?B(y):KD.pyAcikla(y)).replace(/\n/g,"<br>")}</p>`),!n||!n.kareler.length)return;const K=document.createElement("div");a.prepend(K);const j=e.replace(/\s+$/,"").split(`
`),A=KD.hlDoc?KD.hlDoc(j.join(`
`),t):j.map(KD.esc);R(K,n.kareler.length,z=>{const b=n.kareler[z];return`<div class="q-grid iz-sahne"><article><div class="q-code">${A.map((g,v)=>`<span class="${b.satir===v+1?"iz-satir":""}"><b class="iz-no">${v+1}</b>${g||" "}</span>`).join("")}</div></article>
          <article aria-live="polite"><small>ADIM ${z+1} / ${n.kareler.length}</small><h2>${KD.esc(b.not)}</h2>
          <dl class="iz-deg">${b.degiskenler.map(([g,v,w])=>`<div class="${w?"yeni":""}"><dt>${KD.esc(g)}</dt><dd>${KD.esc(v)}</dd></div>`).join("")||"<p>Henüz değişken yok.</p>"}</dl>
          ${b.yigin.length>1?`<h3>Çağrı yığını</h3><ol class="iz-yigin">${b.yigin.map(g=>`<li>${KD.esc(g)}</li>`).join("")}</ol>`:""}
          ${b.cikti?`<h3>Çıktı</h3><pre>${KD.esc(b.cikti)}</pre>`:""}</article></div>`},z=>{const b=n.kareler[z],g=n.kareler[z+1],v=b.yigin.length===g.yigin.length&&x(b.degiskenler,g.degiskenler);return v?{ad:v[0],deger:v[1],once:b.degiskenler,kod:j[g.satir-1]||""}:null})}catch(d){i.textContent=d.message}finally{p.disabled=!1}}}k.basla&&(k.basla=!1,s())}const I=[[/Cannot (read|set) properties of (undefined|null)/,"Boş (undefined ya da null) bir değerin özelliğine erişmeye çalıştın. O anda değişkenin ne tuttuğuna bir önceki adımdan bak."],[/is not defined/,"Bu ad hiç tanımlanmamış. Yazımını ve tanımlandığı bloğu kontrol et."],[/before initialization/,"Değişkeni let ya da const satırından önce kullandın."],[/is not a function/,"Fonksiyon olmayan bir şeyi parantezle çağırdın."],[/is not iterable/,"Bu değer sırayla gezilemez; dizi ya da metin bekleniyordu."],[/constant variable/,"const ile tanımlanan bir değişkene yeniden atama yaptın. Değişecekse let kullan."],[/call stack/,"Fonksiyon kendini durmadan çağırıyor. Durma koşulunu kontrol et."],[/Unexpected token|Unterminated|expected/i,"Yazım hatası: bu satırda ya da hemen öncesinde bir işaret eksik ya da fazla."]],B=o=>{const t=`${o.tur}: ${o.mesaj}`,l=I.find(([c])=>c.test(t));return l?`${l[1]} (${t})`:t},x=(o,t)=>{const l=new Map(o.map(([r,i])=>[r,String(i)])),c=t.filter(([r,i])=>l.get(r)!==String(i)&&String(i).length<=40);return c.find(([r])=>l.has(r))||c[0]||null},S=o=>String(o).trim().replace(/\s+/g,"").replace(/["'“”]/g,"").replace(/;$/,""),L=(o,t)=>{const l=S(t)===S(o.deger),c=o.once.find(([u])=>u===o.ad),r=o.once.filter(([u])=>new RegExp("(^|[^\\w$])"+u.replace(/[$*[\]()&]/g,"\\$&")+"($|[^\\w$])").test(o.kod)),i=[`Çalışan satır <code>${KD.esc(o.kod.trim())}</code>.`,r.length?`Bu satırdan önce ${r.map(([u,f])=>`<code>${KD.esc(u)}</code> = <code>${KD.esc(f)}</code>`).join(", ")} idi.`:"",`Satır çalışınca <code>${KD.esc(o.ad)}</code> = <code>${KD.esc(o.deger)}</code> oldu.`].filter(Boolean).join(" "),m=!l&&c&&S(t)===S(c[1])?" Senin yazdığın, satır çalışmadan önceki değer.":"";return{ok:l,html:`<div class="iz-sonuc ${l?"ok":""}"><b>${l?"Doğru bildin.":`Sen “${KD.esc(t.trim())}” dedin, olmadı.`}</b>${m} ${i}</div>`}};KD.study.izTahmin={sorulacak:x,sonuc:L};function M(o,t,l){const c=o.querySelectorAll("article")[1];!t||!c||(c.insertAdjacentHTML("beforeend",`<form class="iz-tahmin"><label>Sıradaki satır <code>${KD.esc(t.kod.trim())}</code> çalışınca <code>${KD.esc(t.ad)}</code> ne olur?<input autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80"></label><button class="btn">Tahminimi dene</button></form>`),c.querySelector("form").onsubmit=r=>{r.preventDefault();const i=c.querySelector("form input").value;i.trim()&&l(L(t,i).html)})}function R(o,t,l,c){o.innerHTML=`<div class="q-row iz-kumanda"><button class="btn" id="iz-prev">← Geri</button><button id="iz-play" class="btn">Oynat</button><button id="iz-next" class="btn primary">İleri →</button><input type="range" min="0" max="${t-1}" value="0" aria-label="Adım"></div><div id="iz-stage"></div>`;const r=a=>o.querySelector(a),i=r("#iz-play"),m=r("[type=range]");let u=0,f=null;const s=()=>{clearInterval(f),f=null,i.textContent="Oynat"},e=(a,p="")=>{u=Math.max(0,Math.min(t-1,a)),m.value=u,r("#iz-prev").disabled=!u,r("#iz-next").disabled=u===t-1,u===t-1&&s(),r("#iz-stage").innerHTML=l(u),p&&r("#iz-stage").querySelectorAll("article")[1].insertAdjacentHTML("afterbegin",p),!f&&u<t-1&&M(r("#iz-stage"),c(u),y=>{e(u+1,y),r(".iz-tahmin input")?.focus({preventScroll:!0})});const d=r(".iz-satir"),n=d&&d.parentElement;n&&n.scrollHeight>n.clientHeight&&(n.scrollTop=d.offsetTop-n.clientHeight/2)};m.oninput=()=>{s(),e(+m.value)},r("#iz-prev").onclick=()=>{s(),e(u-1)},r("#iz-next").onclick=()=>{s(),e(u+1)},i.onclick=()=>{if(f)return s();u===t-1&&e(0),i.textContent="Duraklat",f=setInterval(()=>o.isConnected?e(u+1):s(),900)},o.onkeydown=a=>{a.target.matches("input")||!/^Arrow(Left|Right)$/.test(a.key)||(a.preventDefault(),s(),e(u+(a.key==="ArrowRight"?1:-1)))},e(0)}KD.study.izle=async o=>{if(await KD.study.load("kod-yardim"),!o)return;const t=k.basla?k.dil||"py":KD.lang in H?KD.lang:KD.lang==="c"?"c":"py";o.innerHTML=`${window.KD_KODYER.bas("izle")}<div class="q-row iz-dil" role="group" aria-label="Dil"><button class="btn" data-d="py">Python</button><button class="btn" data-d="js">JavaScript</button><button class="btn" data-d="c">C örnekleri</button></div><div id="iz-govde"></div>`;const l=o.querySelector("#iz-govde"),c=r=>{o.querySelectorAll("[data-d]").forEach(m=>m.setAttribute("aria-pressed",m.dataset.d===r)),l.replaceChildren();const i=document.createElement("div");l.append(i),r==="c"?Y(i):E(i,r)};o.querySelectorAll("[data-d]").forEach(r=>r.onclick=()=>c(r.dataset.d)),c(t)};function Y(o){o.innerHTML=`<div class="q-row"><select aria-label="Örnek">${O.map((d,n)=>`<option value="${n}">${d}</option>`).join("")}</select><input aria-label="Başlangıç değerleri"><button class="btn">Uygula</button></div>
      <p id="iz-info"></p><div class="q-row"><button class="btn" id="iz-prev">← Geri</button><button id="iz-play" class="btn">Oynat</button><button id="iz-next" class="btn primary">İleri →</button><input type="range" min="0" aria-label="Adım"></div><div id="iz-stage"></div>`;const t=d=>o.querySelector(d),l=t("select"),c=t("input"),r=t("[type=range]"),i=t("#iz-play");let m,u,f,s;function e(){clearInterval(m),m=null,i.textContent="Oynat"}function a(d,n=""){s=d,r.value=d;const{line:y,note:D,vars:K,active:j,a:A,stack:z}=f.frames[d],b=[1,2,5].includes(u);t("#iz-prev").disabled=!d,d===f.frames.length-1&&e(),t("#iz-next").disabled=d===f.frames.length-1,t("#iz-stage").innerHTML=`<div class="q-grid"><article><h2>Kaynak kod</h2><div class="q-code">${f.code.map((h,$)=>`<span class="${y===$?"q-live":""}">${KD.esc(h)}</span>`).join("")}</div></article>
      <article aria-live="polite"><small>ADIM ${d+1} / ${f.frames.length}</small><h2>${D}</h2>
      <div class="q-row">${Object.entries(K).map(([h,$])=>`<div class="q-cell"><small>${h}</small>${KD.esc($)}</div>`).join("")}</div>
      ${b?`Dizi belleği<div class="q-row">${A.map((h,$)=>`<div class="q-cell ${j.includes($)?"q-live":""}"><small>a[${$}]</small>${h}</div>`).join("")}</div>`:""}
      Çağrı yığını<div class="q-row">${z.join(" → ")}</div></article></div>
      <details><summary>Yürütme tablosu</summary><div class="q-table"><table><tr><th>Adım</th><th>Satır</th><th>Durum</th></tr>${f.frames.slice(0,d+1).map((h,$)=>`<tr><td>${$+1}</td><td>${h.line+1}</td><td>${KD.esc(Object.entries(h.vars).map(_=>_.join("=")).join(", "))} ${b?h.a.join(" "):""}</td></tr>`).join("")}</table></div></details>`,n&&t("#iz-stage").querySelectorAll("article")[1].insertAdjacentHTML("afterbegin",n);const g=f.frames[d+1];if(m||!g||g.stack.length!==z.length)return;const v=Object.entries(K),w=x(v,Object.entries(g.vars));w&&M(t("#iz-stage"),{ad:w[0],deger:String(w[1]),once:v,kod:f.code[g.line]},h=>{a(d+1,h),t(".iz-tahmin input")?.focus({preventScroll:!0})})}function p(){e(),u=Number(l.value);const d=[1,2,5].includes(u),n=c.value.trim().split(/[,\s]+/).map(Number);if(t("#iz-info").textContent=d?"2–8 tam sayı gir. Değerler −99 ile 99 arasında olsun.":"1 ile 10 arasında bir tam sayı gir.",!n.every(Number.isInteger)||(d?n.length<2||n.length>8||n.some(y=>Math.abs(y)>99):n.length!==1||n[0]<1||n[0]>10)){t("#iz-info").prepend("Geçersiz giriş. "),c.focus();return}f=q(u,n),r.max=f.frames.length-1,a(0)}t("button").onclick=p,l.onchange=()=>{c.value=[1,2,5].includes(+l.value)?"5, 2, 7, 1":"4",p()},r.oninput=()=>{e(),a(+r.value)},t("#iz-prev").onclick=()=>{e(),a(s-1)},t("#iz-next").onclick=()=>{e(),a(s+1)},i.onclick=()=>{if(m)return e();s===f.frames.length-1&&a(0),i.textContent="Duraklat",m=setInterval(()=>o.isConnected?a(s+1):e(),850)},l.onchange()}})();
