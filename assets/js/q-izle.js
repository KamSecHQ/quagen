(()=>{const A=["Döngü","Dizi","İşaretçi","Fonksiyon","Özyineleme","Kabarcık sıralaması"];function w(u,o){const l=o.slice(),r=l.length,p=[],t=(e,n,i,c=[],s=["main"])=>p.push({line:e,note:n,vars:i,active:c,a:l.slice(),stack:s.slice()}),d="int a[] = {"+l.join(", ")+"};";let b;if(u===0||u===1){const e=u===0,n=e?l[0]:r;b=[e?"int toplam = 0;":d,"int i = "+(e?1:0)+";",...e?[]:["int toplam = 0;"],"while (i "+(e?"<=":"<")+" "+n+") {","    toplam += "+(e?"i":"a[i]")+";","    i++;","}",'printf("%d", toplam);'];let i=e?1:0,c=0;const s=e?2:3;for(t(s-1,"Toplamı sıfırdan başlat.",{i,toplam:c});e?i<=n:i<n;){const a=e?i:l[i],y=e?[]:[i];t(s,"Koşul doğru. Gövdeye gir.",{i,toplam:c},y);const g=c+" + "+a+" = "+(c+a);c+=a,t(s+1,g,{i,toplam:c},y),i++,t(s+2,"Sayacı bir artır.",{i,toplam:c})}t(s,"Koşul yanlış. Gövdeyi atla.",{i,toplam:c}),t(b.length-1,"Çıktı → "+c,{i,toplam:c})}else if(u===2){b=[d,"int *p = a;","p += "+(r-1)+";","*p += 5;",'printf("%d", a['+(r-1)+"]);"],t(0,"Kutular ardışık int değerlerini temsil ediyor.",{}),t(1,"p ilk elemanın adresini tutuyor.",{p:"&a[0]","*p":l[0]},[0]);const e="&a["+(r-1)+"]";t(2,"İşaretçi "+(r-1)+" eleman ilerledi.",{p:e,"*p":l[r-1]},[r-1]),l[r-1]+=5,t(3,"*p üzerinden yazınca dizinin kendisi değişir.",{p:e,"*p":l[r-1]},[r-1]),t(4,"Çıktı → "+l[r-1],{p:e},[r-1])}else if(u===3||u===4){let c=function(a){if(n.push("f("+a+")"),t(0,"Çağrı için ayrı bir n oluştur.",{x:i,n:a},[],n),e){if(t(1,a<=1?"Taban durumu. 1 döndür.":"Bir alt çağrı gerekli.",{n:a},[],n),a<=1)return n.pop(),1;t(2,"f("+(a-1)+") sonucunu bekle.",{n:a},[],n);const y=c(a-1);return t(2,a+" × "+y+" = "+a*y,{n:a,sonuç:a*y},[],n),n.pop(),a*y}return a+=2,t(1,"Kopya değişti. x aynı kaldı.",{x:i,n:a},[],n),t(2,"n değerini geri gönder.",{x:i,n:a},[],n),n.pop(),a};var m=c;const e=u===4;b=e?["int f(int n) {","    if(n <= 1) return 1;","    return n * f(n-1);","}"]:["int f(int n) {","    n += 2;","    return n;","}"],b.push("int main(void) {","    int x = "+l[0]+";","    int y = f(x);",'    printf("%d %d", x, y);',"}");const n=["main"],i=l[0];t(5,"main içinde x ilk değerini aldı.",{x:i});const s=c(i);t(6,"Çağrı tamamlandı.",{x:i,y:s}),t(7,"Çıktı → "+i+" "+s,{x:i,y:s})}else{b=[d,"for(int i=0; i<"+(r-1)+"; i++)","  for(int j=0; j<"+(r-1)+"-i; j++)","    if(a[j] > a[j+1]) {","      int t=a[j];","      a[j]=a[j+1];","      a[j+1]=t;","    }"],t(0,"Her turda kalan en büyük değer sağa taşınır.",{});for(let e=0;e<r-1;e++)for(let n=0;n<r-1-e;n++){const i=[n,n+1],c=l[n]>l[n+1];if(t(3,c?"Sol daha büyük. Değiştir.":"Sıra doğru, devam et.",{i:e,j:n},i),c){const s=l[n];t(4,"Sol değeri koru.",{i:e,j:n,t:s},i),l[n]=l[n+1],t(5,"Sağ değeri sola yaz.",{i:e,j:n,t:s},[n]),l[n+1]=s,t(6,"Saklanan değeri sağa yaz.",{i:e,j:n,t:s},[n+1])}}t(1,"Sıralama tamamlandı.",{i:r-1})}return{code:b,frames:p}}KD.study.trace=w;const j=[["Döngüyle toplam",`sayilar = [4, 8, 15]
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
print(d)`]],x={py:j,js:[["Döngüyle toplam",`const sayilar = [4, 8, 15];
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

console.log(faktoriyel(4));`]]};let k={kod:j[0][1],girdi:""};KD.study.izAc=(u,o="",l="py")=>{k={kod:u,girdi:o,dil:l,basla:!0},location.hash==="#izle"?KD.study.izle(document.querySelector("#view .qs")):location.hash="#izle"};const q='<section class="iz-nasil"><h2>Nasıl kullanılır?</h2><ol><li><b>Bir örnek seç</b> ya da kendi kodunu kutuya yapıştır.</li><li><b>Adım adım izle’ye bas.</b> Solda çalışan satır işaretlenir, sağda o andaki değişkenler durur.</li><li><b>İleri’ye bas</b> ve bir sonraki satırda neyin değişeceğini önce sen tahmin et.</li></ol></section>';function S(u,o){const l=x[o],r=o==="js";(k.dil||"py")!==o&&(k={kod:l[0][1],girdi:"",dil:o}),u.innerHTML=`<div class="iz-kur"><div class="q-row"><label class="iz-sec">Örnek <select id="iz-ornek"><option value="">Kendi kodum</option>${l.map((n,i)=>`<option value="${i}">${n[0]}</option>`).join("")}</select></label><button class="btn primary" id="iz-basla">Adım adım izle</button><button class="btn" id="iz-terminal">Terminalde düzenle</button><p id="iz-info" role="status"></p></div>
      <div id="iz-kod"></div>
      <details class="iz-girdi" ${r?"hidden":""} ${k.girdi?"open":""}><summary>Girdi</summary><textarea id="iz-stdin" rows="2" spellcheck="false" aria-label="Program girdisi" placeholder="Program okursa: her satır bir girdi"></textarea></details></div><p id="iz-soru" class="iz-soru" hidden></p><div id="iz-oyna">${q}</div>`;const p=n=>u.querySelector(n),t=p("#iz-info"),d=p("#iz-ornek");d.value=String(l.findIndex(n=>n[1]===k.kod)),d.selectedIndex<0&&(d.value=""),p("#iz-stdin").value=k.girdi;const b=window.KD_APP.makeEditor(p("#iz-kod"),k.kod,n=>{k.kod=n,d.value&&l[d.value][1]!==n&&(d.value="",m())},()=>e(),r?"javascript":"python"),m=()=>{const n=d.value&&window.KD_KODYER.SORU[l[d.value][0]],i=p("#iz-soru");i.hidden=!n,i.innerHTML=n?`<b>İzlemeden önce tahmin et:</b> ${KD.esc(n)}`:""};m(),p("#iz-terminal").onclick=async()=>{await window.KD_ATOLYE.labYukle(),window.KD_KODYER.terminale({kod:k.kod,dil:o,girdi:k.girdi})},d.onchange=()=>{if(m(),!d.value)return;const n=l[d.value][1];b.set(n),k.kod=n,p("#iz-stdin").value=k.girdi="",e()},p("#iz-stdin").oninput=n=>k.girdi=n.target.value,p("#iz-basla").onclick=()=>e();async function e(){const n=k.kod,i=p("#iz-oyna"),c=p("#iz-basla");if(!c.disabled){if(!n.trim()){t.textContent="Önce biraz kod yaz.";return}c.disabled=!0,t.textContent="Çalışıyor…",i.innerHTML="";try{await KD.study.load("iz");let s,a;if(r){const[z]=await Promise.all([KD.loadBabel(),KD.study.load("iz-js")]),f=window.IZ_JS.program(z,n);f.hata?a={kareler:[],hata:f.hata}:s=await KD.run(f.kod,{wait:f.bekle,timeout:5e3})}else s=await KD.runPy(window.IZ.program(n),{mode:"stdout",stdin:k.girdi,timeout:8e3});if(a||=window.IZ.kareler(n,(s.logs||[]).map(z=>z.text).join(`
`)),!u.isConnected)return;const y=a&&a.hata;t.textContent=a?a.kesildi?`İlk ${a.kareler.length} adım gösteriliyor. Döngün hiç bitmiyor olabilir.`:"":s.error||"Kod izlenemedi. Yeniden dene.",y&&await KD.study.load("hata").catch(()=>{});const g=y&&window.KD_HATA?window.KD_HATA.html({ileti:`${y.tur}: ${y.mesaj}`,kod:n,dil:o,satir:y.satir}):"";if(g?i.innerHTML=`<div class="iz-hata">${g}</div>`:y&&(i.innerHTML=`<p class="iz-hata">${y.satir?`<b>${y.satir}. satır.</b> `:""}${KD.esc(r?H(y):KD.pyAcikla(y)).replace(/\n/g,"<br>")}</p>`),!a||!a.kareler.length)return;const $=document.createElement("div");i.prepend($);const D=n.replace(/\s+$/,"").split(`
`),K=KD.hlDoc?KD.hlDoc(D.join(`
`),o):D.map(KD.esc);C($,a.kareler.length,z=>{const f=a.kareler[z];return`<div class="q-grid iz-sahne"><article><div class="q-code">${K.map((v,h)=>`<span class="${f.satir===h+1?"iz-satir":""}"><b class="iz-no">${h+1}</b>${v||" "}</span>`).join("")}</div></article>
          <article aria-live="polite"><small>ADIM ${z+1} / ${a.kareler.length}</small><h2>${KD.esc(f.not)}</h2>
          <dl class="iz-deg">${f.degiskenler.map(([v,h,L])=>`<div class="${L?"yeni":""}"><dt>${KD.esc(v)}</dt><dd>${KD.esc(h)}</dd></div>`).join("")||"<p>Henüz değişken yok.</p>"}</dl>
          ${f.yigin.length>1?`<h3>Çağrı yığını</h3><ol class="iz-yigin">${f.yigin.map(v=>`<li>${KD.esc(v)}</li>`).join("")}</ol>`:""}
          ${f.cikti?`<h3>Çıktı</h3><pre>${KD.esc(f.cikti)}</pre>`:""}</article></div>`})}catch(s){t.textContent=s.message}finally{c.disabled=!1}}}k.basla&&(k.basla=!1,e())}const T=[[/Cannot (read|set) properties of (undefined|null)/,"Boş (undefined ya da null) bir değerin özelliğine erişmeye çalıştın. O anda değişkenin ne tuttuğuna bir önceki adımdan bak."],[/is not defined/,"Bu ad hiç tanımlanmamış. Yazımını ve tanımlandığı bloğu kontrol et."],[/before initialization/,"Değişkeni let ya da const satırından önce kullandın."],[/is not a function/,"Fonksiyon olmayan bir şeyi parantezle çağırdın."],[/is not iterable/,"Bu değer sırayla gezilemez; dizi ya da metin bekleniyordu."],[/constant variable/,"const ile tanımlanan bir değişkene yeniden atama yaptın. Değişecekse let kullan."],[/call stack/,"Fonksiyon kendini durmadan çağırıyor. Durma koşulunu kontrol et."],[/Unexpected token|Unterminated|expected/i,"Yazım hatası: bu satırda ya da hemen öncesinde bir işaret eksik ya da fazla."]],H=u=>{const o=`${u.tur}: ${u.mesaj}`,l=T.find(([r])=>r.test(o));return l?`${l[1]} (${o})`:o};function C(u,o,l){u.innerHTML=`<div class="q-row iz-kumanda"><button class="btn" id="iz-prev">← Geri</button><button id="iz-play" class="btn">Oynat</button><button id="iz-next" class="btn primary">İleri →</button><input type="range" min="0" max="${o-1}" value="0" aria-label="Adım"></div><div id="iz-stage"></div>`;const r=n=>u.querySelector(n),p=r("#iz-play"),t=r("[type=range]");let d=0,b=null;const m=()=>{clearInterval(b),b=null,p.textContent="Oynat"},e=n=>{d=Math.max(0,Math.min(o-1,n)),t.value=d,r("#iz-prev").disabled=!d,r("#iz-next").disabled=d===o-1,d===o-1&&m(),r("#iz-stage").innerHTML=l(d);const i=r(".iz-satir"),c=i&&i.parentElement;c&&c.scrollHeight>c.clientHeight&&(c.scrollTop=i.offsetTop-c.clientHeight/2)};t.oninput=()=>{m(),e(+t.value)},r("#iz-prev").onclick=()=>{m(),e(d-1)},r("#iz-next").onclick=()=>{m(),e(d+1)},p.onclick=()=>{if(b)return m();d===o-1&&e(0),p.textContent="Duraklat",b=setInterval(()=>u.isConnected?e(d+1):m(),900)},u.onkeydown=n=>{n.target===t||!/^Arrow(Left|Right)$/.test(n.key)||(n.preventDefault(),m(),e(d+(n.key==="ArrowRight"?1:-1)))},e(0)}KD.study.izle=async u=>{if(await KD.study.load("kod-yardim"),!u)return;const o=k.basla?k.dil||"py":KD.lang in x?KD.lang:KD.lang==="c"?"c":"py";u.innerHTML=`${window.KD_KODYER.bas("izle")}<div class="q-row iz-dil" role="group" aria-label="Dil"><button class="btn" data-d="py">Python</button><button class="btn" data-d="js">JavaScript</button><button class="btn" data-d="c">C örnekleri</button></div><div id="iz-govde"></div>`;const l=u.querySelector("#iz-govde"),r=p=>{u.querySelectorAll("[data-d]").forEach(d=>d.setAttribute("aria-pressed",d.dataset.d===p)),l.replaceChildren();const t=document.createElement("div");l.append(t),p==="c"?I(t):S(t,p)};u.querySelectorAll("[data-d]").forEach(p=>p.onclick=()=>r(p.dataset.d)),r(o)};function I(u){u.innerHTML=`<div class="q-row"><select aria-label="Örnek">${A.map((s,a)=>`<option value="${a}">${s}</option>`).join("")}</select><input aria-label="Başlangıç değerleri"><button class="btn">Uygula</button></div>
      <p id="iz-info"></p><div class="q-row"><button class="btn" id="iz-prev">← Geri</button><button id="iz-play" class="btn">Oynat</button><button id="iz-next" class="btn primary">İleri →</button><input type="range" min="0" aria-label="Adım"></div><div id="iz-stage"></div>`;const o=s=>u.querySelector(s),l=o("select"),r=o("input"),p=o("[type=range]"),t=o("#iz-play");let d,b,m,e;function n(){clearInterval(d),d=null,t.textContent="Oynat"}function i(s){e=s,p.value=s;const{line:a,note:y,vars:g,active:$,a:D,stack:K}=m.frames[s],z=[1,2,5].includes(b);o("#iz-prev").disabled=!s,s===m.frames.length-1&&n(),o("#iz-next").disabled=s===m.frames.length-1,o("#iz-stage").innerHTML=`<div class="q-grid"><article><h2>Kaynak kod</h2><div class="q-code">${m.code.map((f,v)=>`<span class="${a===v?"q-live":""}">${KD.esc(f)}</span>`).join("")}</div></article>
      <article aria-live="polite"><small>ADIM ${s+1} / ${m.frames.length}</small><h2>${y}</h2>
      <div class="q-row">${Object.entries(g).map(([f,v])=>`<div class="q-cell"><small>${f}</small>${KD.esc(v)}</div>`).join("")}</div>
      ${z?`Dizi belleği<div class="q-row">${D.map((f,v)=>`<div class="q-cell ${$.includes(v)?"q-live":""}"><small>a[${v}]</small>${f}</div>`).join("")}</div>`:""}
      Çağrı yığını<div class="q-row">${K.join(" → ")}</div></article></div>
      <details><summary>Yürütme tablosu</summary><div class="q-table"><table><tr><th>Adım</th><th>Satır</th><th>Durum</th></tr>${m.frames.slice(0,s+1).map((f,v)=>`<tr><td>${v+1}</td><td>${f.line+1}</td><td>${KD.esc(Object.entries(f.vars).map(h=>h.join("=")).join(", "))} ${z?f.a.join(" "):""}</td></tr>`).join("")}</table></div></details>`}function c(){n(),b=Number(l.value);const s=[1,2,5].includes(b),a=r.value.trim().split(/[,\s]+/).map(Number);if(o("#iz-info").textContent=s?"2–8 tam sayı gir. Değerler −99 ile 99 arasında olsun.":"1 ile 10 arasında bir tam sayı gir.",!a.every(Number.isInteger)||(s?a.length<2||a.length>8||a.some(y=>Math.abs(y)>99):a.length!==1||a[0]<1||a[0]>10)){o("#iz-info").prepend("Geçersiz giriş. "),r.focus();return}m=w(b,a),p.max=m.frames.length-1,i(0)}o("button").onclick=c,l.onchange=()=>{r.value=[1,2,5].includes(+l.value)?"5, 2, 7, 1":"4",c()},p.oninput=()=>{n(),i(+p.value)},o("#iz-prev").onclick=()=>{n(),i(e-1)},o("#iz-next").onclick=()=>{n(),i(e+1)},t.onclick=()=>{if(d)return n();e===m.frames.length-1&&i(0),t.textContent="Duraklat",d=setInterval(()=>u.isConnected?i(e+1):n(),850)},l.onchange()}})();
