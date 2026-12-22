(()=>{const w=["Döngü","Dizi","İşaretçi","Fonksiyon","Özyineleme","Kabarcık sıralaması"];function K(u,d){const s=d.slice(),l=s.length,p=[],i=(n,e,t,o=[],a=["main"])=>p.push({line:n,note:e,vars:t,active:o,a:s.slice(),stack:a.slice()}),c="int a[] = {"+s.join(", ")+"};";let y;if(u===0||u===1){const n=u===0,e=n?s[0]:l;y=[n?"int toplam = 0;":c,"int i = "+(n?1:0)+";",...n?[]:["int toplam = 0;"],"while (i "+(n?"<=":"<")+" "+e+") {","    toplam += "+(n?"i":"a[i]")+";","    i++;","}",'printf("%d", toplam);'];let t=n?1:0,o=0;const a=n?2:3;for(i(a-1,"Toplamı sıfırdan başlat.",{i:t,toplam:o});n?t<=e:t<e;){const r=n?t:s[t],k=n?[]:[t];i(a,"Koşul doğru. Gövdeye gir.",{i:t,toplam:o},k);const $=o+" + "+r+" = "+(o+r);o+=r,i(a+1,$,{i:t,toplam:o},k),t++,i(a+2,"Sayacı bir artır.",{i:t,toplam:o})}i(a,"Koşul yanlış. Gövdeyi atla.",{i:t,toplam:o}),i(y.length-1,"Çıktı → "+o,{i:t,toplam:o})}else if(u===2){y=[c,"int *p = a;","p += "+(l-1)+";","*p += 5;",'printf("%d", a['+(l-1)+"]);"],i(0,"Kutular ardışık int değerlerini temsil ediyor.",{}),i(1,"p ilk elemanın adresini tutuyor.",{p:"&a[0]","*p":s[0]},[0]);const n="&a["+(l-1)+"]";i(2,"İşaretçi "+(l-1)+" eleman ilerledi.",{p:n,"*p":s[l-1]},[l-1]),s[l-1]+=5,i(3,"*p üzerinden yazınca dizinin kendisi değişir.",{p:n,"*p":s[l-1]},[l-1]),i(4,"Çıktı → "+s[l-1],{p:n},[l-1])}else if(u===3||u===4){let o=function(r){if(e.push("f("+r+")"),i(0,"Çağrı için ayrı bir n oluştur.",{x:t,n:r},[],e),n){if(i(1,r<=1?"Taban durumu. 1 döndür.":"Bir alt çağrı gerekli.",{n:r},[],e),r<=1)return e.pop(),1;i(2,"f("+(r-1)+") sonucunu bekle.",{n:r},[],e);const k=o(r-1);return i(2,r+" × "+k+" = "+r*k,{n:r,sonuç:r*k},[],e),e.pop(),r*k}return r+=2,i(1,"Kopya değişti. x aynı kaldı.",{x:t,n:r},[],e),i(2,"n değerini geri gönder.",{x:t,n:r},[],e),e.pop(),r};var m=o;const n=u===4;y=n?["int f(int n) {","    if(n <= 1) return 1;","    return n * f(n-1);","}"]:["int f(int n) {","    n += 2;","    return n;","}"],y.push("int main(void) {","    int x = "+s[0]+";","    int y = f(x);",'    printf("%d %d", x, y);',"}");const e=["main"],t=s[0];i(5,"main içinde x ilk değerini aldı.",{x:t});const a=o(t);i(6,"Çağrı tamamlandı.",{x:t,y:a}),i(7,"Çıktı → "+t+" "+a,{x:t,y:a})}else{y=[c,"for(int i=0; i<"+(l-1)+"; i++)","  for(int j=0; j<"+(l-1)+"-i; j++)","    if(a[j] > a[j+1]) {","      int t=a[j];","      a[j]=a[j+1];","      a[j+1]=t;","    }"],i(0,"Her turda kalan en büyük değer sağa taşınır.",{});for(let n=0;n<l-1;n++)for(let e=0;e<l-1-n;e++){const t=[e,e+1],o=s[e]>s[e+1];if(i(3,o?"Sol daha büyük. Değiştir.":"Sıra doğru, devam et.",{i:n,j:e},t),o){const a=s[e];i(4,"Sol değeri koru.",{i:n,j:e,t:a},t),s[e]=s[e+1],i(5,"Sağ değeri sola yaz.",{i:n,j:e,t:a},[e]),s[e+1]=a,i(6,"Saklanan değeri sağa yaz.",{i:n,j:e,t:a},[e+1])}}i(1,"Sıralama tamamlandı.",{i:l-1})}return{code:y,frames:p}}KD.study.trace=K;const j=[["Döngüyle toplam",`sayilar = [4, 8, 15]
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

console.log(faktoriyel(4));`]]};let f={kod:j[0][1],girdi:""};KD.study.izAc=(u,d="",s="py")=>{f={kod:u,girdi:d,dil:s,basla:!0},location.hash==="#izle"?KD.study.izle(document.querySelector("#view .qs")):location.hash="#izle"};function q(u,d){const s=x[d],l=d==="js";(f.dil||"py")!==d&&(f={kod:s[0][1],girdi:"",dil:d}),u.innerHTML=`<div class="iz-kur"><div class="q-row"><label class="iz-sec">Örnek <select id="iz-ornek"><option value="">Kendi kodum</option>${s.map((n,e)=>`<option value="${e}">${n[0]}</option>`).join("")}</select></label><button class="btn primary" id="iz-basla">Adım adım izle</button><p id="iz-info" role="status"></p></div>
      <div id="iz-kod"></div>
      <details class="iz-girdi" ${l?"hidden":""} ${f.girdi?"open":""}><summary>Girdi</summary><textarea id="iz-stdin" rows="2" spellcheck="false" aria-label="Program girdisi" placeholder="Program okursa: her satır bir girdi"></textarea></details></div><div id="iz-oyna"></div>`;const p=n=>u.querySelector(n),i=p("#iz-info"),c=p("#iz-ornek");c.value=String(s.findIndex(n=>n[1]===f.kod)),c.selectedIndex<0&&(c.value=""),p("#iz-stdin").value=f.girdi;const y=window.KD_APP.makeEditor(p("#iz-kod"),f.kod,n=>{f.kod=n,c.value&&s[c.value][1]!==n&&(c.value="")},()=>m(),l?"javascript":"python");c.onchange=()=>{if(!c.value)return;const n=s[c.value][1];y.set(n),f.kod=n,p("#iz-stdin").value=f.girdi="",m()},p("#iz-stdin").oninput=n=>f.girdi=n.target.value,p("#iz-basla").onclick=()=>m();async function m(){const n=f.kod,e=p("#iz-oyna"),t=p("#iz-basla");if(!t.disabled){if(!n.trim()){i.textContent="Önce biraz kod yaz.";return}t.disabled=!0,i.textContent="Çalışıyor…",e.innerHTML="";try{await KD.study.load("iz");let o,a;if(l){const[z]=await Promise.all([KD.loadBabel(),KD.study.load("iz-js")]),b=window.IZ_JS.program(z,n);b.hata?a={kareler:[],hata:b.hata}:o=await KD.run(b.kod,{wait:b.bekle,timeout:5e3})}else o=await KD.runPy(window.IZ.program(n),{mode:"stdout",stdin:f.girdi,timeout:8e3});if(a||=window.IZ.kareler(n,(o.logs||[]).map(z=>z.text).join(`
`)),!u.isConnected)return;const r=a&&a.hata;if(i.textContent=a?a.kesildi?`İlk ${a.kareler.length} adım gösteriliyor. Döngün hiç bitmiyor olabilir.`:"":o.error||"Kod izlenemedi. Yeniden dene.",r&&(e.innerHTML=`<p class="iz-hata">${r.satir?`<b>${r.satir}. satır.</b> `:""}${KD.esc(l?A(r):KD.pyAcikla(r)).replace(/\n/g,"<br>")}</p>`),!a||!a.kareler.length)return;const k=document.createElement("div");e.prepend(k);const $=n.replace(/\s+$/,"").split(`
`),D=KD.hlDoc?KD.hlDoc($.join(`
`),d):$.map(KD.esc);C(k,a.kareler.length,z=>{const b=a.kareler[z];return`<div class="q-grid iz-sahne"><article><div class="q-code">${D.map((h,v)=>`<span class="${b.satir===v+1?"iz-satir":""}"><b class="iz-no">${v+1}</b>${h||" "}</span>`).join("")}</div></article>
          <article aria-live="polite"><small>ADIM ${z+1} / ${a.kareler.length}</small><h2>${KD.esc(b.not)}</h2>
          <dl class="iz-deg">${b.degiskenler.map(([h,v,g])=>`<div class="${g?"yeni":""}"><dt>${KD.esc(h)}</dt><dd>${KD.esc(v)}</dd></div>`).join("")||"<p>Henüz değişken yok.</p>"}</dl>
          ${b.yigin.length>1?`<h3>Çağrı yığını</h3><ol class="iz-yigin">${b.yigin.map(h=>`<li>${KD.esc(h)}</li>`).join("")}</ol>`:""}
          ${b.cikti?`<h3>Çıktı</h3><pre>${KD.esc(b.cikti)}</pre>`:""}</article></div>`})}catch(o){i.textContent=o.message}finally{t.disabled=!1}}}f.basla&&(f.basla=!1,m())}const S=[[/Cannot (read|set) properties of (undefined|null)/,"Boş (undefined ya da null) bir değerin özelliğine erişmeye çalıştın. O anda değişkenin ne tuttuğuna bir önceki adımdan bak."],[/is not defined/,"Bu ad hiç tanımlanmamış. Yazımını ve tanımlandığı bloğu kontrol et."],[/before initialization/,"Değişkeni let ya da const satırından önce kullandın."],[/is not a function/,"Fonksiyon olmayan bir şeyi parantezle çağırdın."],[/is not iterable/,"Bu değer sırayla gezilemez; dizi ya da metin bekleniyordu."],[/constant variable/,"const ile tanımlanan bir değişkene yeniden atama yaptın. Değişecekse let kullan."],[/call stack/,"Fonksiyon kendini durmadan çağırıyor. Durma koşulunu kontrol et."],[/Unexpected token|Unterminated|expected/i,"Yazım hatası: bu satırda ya da hemen öncesinde bir işaret eksik ya da fazla."]],A=u=>{const d=`${u.tur}: ${u.mesaj}`,s=S.find(([l])=>l.test(d));return s?`${s[1]} (${d})`:d};function C(u,d,s){u.innerHTML=`<div class="q-row iz-kumanda"><button class="btn" id="iz-prev">← Geri</button><button id="iz-play" class="btn">Oynat</button><button id="iz-next" class="btn primary">İleri →</button><input type="range" min="0" max="${d-1}" value="0" aria-label="Adım"></div><div id="iz-stage"></div>`;const l=e=>u.querySelector(e),p=l("#iz-play"),i=l("[type=range]");let c=0,y=null;const m=()=>{clearInterval(y),y=null,p.textContent="Oynat"},n=e=>{c=Math.max(0,Math.min(d-1,e)),i.value=c,l("#iz-prev").disabled=!c,l("#iz-next").disabled=c===d-1,c===d-1&&m(),l("#iz-stage").innerHTML=s(c);const t=l(".iz-satir"),o=t&&t.parentElement;o&&o.scrollHeight>o.clientHeight&&(o.scrollTop=t.offsetTop-o.clientHeight/2)};i.oninput=()=>{m(),n(+i.value)},l("#iz-prev").onclick=()=>{m(),n(c-1)},l("#iz-next").onclick=()=>{m(),n(c+1)},p.onclick=()=>{if(y)return m();c===d-1&&n(0),p.textContent="Duraklat",y=setInterval(()=>u.isConnected?n(c+1):m(),900)},u.onkeydown=e=>{e.target===i||!/^Arrow(Left|Right)$/.test(e.key)||(e.preventDefault(),m(),n(c+(e.key==="ArrowRight"?1:-1)))},n(0)}KD.study.izle=u=>{const d=f.basla?f.dil||"py":KD.lang in x?KD.lang:KD.lang==="c"?"c":"py";u.innerHTML='<h1>Kodu izle</h1><p>Kodun her satırından sonra değişkenlerin ne olduğunu gör.</p><div class="q-row iz-dil" role="group" aria-label="Dil"><button class="btn" data-d="py">Python</button><button class="btn" data-d="js">JavaScript</button><button class="btn" data-d="c">C örnekleri</button></div><div id="iz-govde"></div>';const s=u.querySelector("#iz-govde"),l=p=>{u.querySelectorAll("[data-d]").forEach(c=>c.setAttribute("aria-pressed",c.dataset.d===p)),s.replaceChildren();const i=document.createElement("div");s.append(i),p==="c"?I(i):q(i,p)};u.querySelectorAll("[data-d]").forEach(p=>p.onclick=()=>l(p.dataset.d)),l(d)};function I(u){u.innerHTML=`<div class="q-row"><select aria-label="Örnek">${w.map((a,r)=>`<option value="${r}">${a}</option>`).join("")}</select><input aria-label="Başlangıç değerleri"><button class="btn">Uygula</button></div>
      <p id="iz-info"></p><div class="q-row"><button class="btn" id="iz-prev">← Geri</button><button id="iz-play" class="btn">Oynat</button><button id="iz-next" class="btn primary">İleri →</button><input type="range" min="0" aria-label="Adım"></div><div id="iz-stage"></div>`;const d=a=>u.querySelector(a),s=d("select"),l=d("input"),p=d("[type=range]"),i=d("#iz-play");let c,y,m,n;function e(){clearInterval(c),c=null,i.textContent="Oynat"}function t(a){n=a,p.value=a;const{line:r,note:k,vars:$,active:D,a:z,stack:b}=m.frames[a],h=[1,2,5].includes(y);d("#iz-prev").disabled=!a,a===m.frames.length-1&&e(),d("#iz-next").disabled=a===m.frames.length-1,d("#iz-stage").innerHTML=`<div class="q-grid"><article><h2>Kaynak kod</h2><div class="q-code">${m.code.map((v,g)=>`<span class="${r===g?"q-live":""}">${KD.esc(v)}</span>`).join("")}</div></article>
      <article aria-live="polite"><small>ADIM ${a+1} / ${m.frames.length}</small><h2>${k}</h2>
      <div class="q-row">${Object.entries($).map(([v,g])=>`<div class="q-cell"><small>${v}</small>${KD.esc(g)}</div>`).join("")}</div>
      ${h?`Dizi belleği<div class="q-row">${z.map((v,g)=>`<div class="q-cell ${D.includes(g)?"q-live":""}"><small>a[${g}]</small>${v}</div>`).join("")}</div>`:""}
      Çağrı yığını<div class="q-row">${b.join(" → ")}</div></article></div>
      <details><summary>Yürütme tablosu</summary><div class="q-table"><table><tr><th>Adım</th><th>Satır</th><th>Durum</th></tr>${m.frames.slice(0,a+1).map((v,g)=>`<tr><td>${g+1}</td><td>${v.line+1}</td><td>${KD.esc(Object.entries(v.vars).map(H=>H.join("=")).join(", "))} ${h?v.a.join(" "):""}</td></tr>`).join("")}</table></div></details>`}function o(){e(),y=Number(s.value);const a=[1,2,5].includes(y),r=l.value.trim().split(/[,\s]+/).map(Number);if(d("#iz-info").textContent=a?"2–8 tam sayı gir. Değerler −99 ile 99 arasında olsun.":"1 ile 10 arasında bir tam sayı gir.",!r.every(Number.isInteger)||(a?r.length<2||r.length>8||r.some(k=>Math.abs(k)>99):r.length!==1||r[0]<1||r[0]>10)){d("#iz-info").prepend("Geçersiz giriş. "),l.focus();return}m=K(y,r),p.max=m.frames.length-1,t(0)}d("button").onclick=o,s.onchange=()=>{l.value=[1,2,5].includes(+s.value)?"5, 2, 7, 1":"4",o()},p.oninput=()=>{e(),t(+p.value)},d("#iz-prev").onclick=()=>{e(),t(n-1)},d("#iz-next").onclick=()=>{e(),t(n+1)},i.onclick=()=>{if(c)return e();n===m.frames.length-1&&t(0),i.textContent="Duraklat",c=setInterval(()=>u.isConnected?t(n+1):e(),850)},s.onchange()}})();
