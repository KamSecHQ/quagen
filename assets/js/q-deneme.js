(()=>{const{study:v,store:h,esc:y}=KD,x=["Döngü","Koşul","Dizi","Fonksiyon","İç içe döngü"];function w(k,p){let $=k+p*104729>>>0;const m=e=>($=Math.imul($,1664525)+1013904223>>>0,($>>>8)%e),a=1+m(7),r=2+m(4),i=1+m(5),d=(p+k)%5;let l=a,u,g="",f=[],t;if(d===0){u=`int x = ${a};
for (int i=1; i<=${r}; ++i)
    x += i * ${i};`;for(let e=1;e<=r;e++)f.push([e,l+" + "+e+" × "+i,l+=e*i]);t="Son turda i üst sınıra eşit olur. Önce çarp, sonra toplamı güncelle."}else if(d===1)u=`int x = ${a};
if (x % ${r} == 0) x += ${i};
else x *= ${r};`,f=[[1,a+" % "+r,a%r],[2,a%r?a+" × "+r:a+" + "+i,l=a%r?a*r:a+i]],t="Kalan sıfırsa ilk dal çalışır. Aksi durumda yalnızca else çalışır.";else if(d===2){const e=[a,r,i,a+i,r+i],o=m(2);u=`int d[] = {${e.join(", ")}};
int x = 0;
for (int i=${o}; i<5; i+=2)
    x += d[i];`,l=0;for(let n=o;n<5;n+=2)f.push([n,l+" + d["+n+"] = "+l+" + "+e[n],l+=e[n]]);t="İlk indis 0. i ikişer arttığı için yalnızca seçilen hücreler toplanır."}else if(d===3)g=`int f(int n) { return n * ${i} + ${r}; }
`,u=`int x = ${a};
x = f(x) - f(1);`,f=[["f(x)",a+" × "+i+" + "+r,a*i+r],["f(1)","1 × "+i+" + "+r,i+r],["x",a*i+r+" − "+(i+r),l=(a-1)*i]],t="İki çağrının dönüş değerlerini ayrı hesapla. Sonra farkı x değişkenine ata.";else{u=`int x = ${a};
for (int i=1; i<=${r}; i++)
    for (int j=0; j<i; j++)
        x += ${i};`;for(let e=1;e<=r;e++)f.push([e,l+" + "+e+" × "+i,l+=e*i]);t="Her dış turda j yeniden sıfırdan başlar. İç gövde i kez çalışır."}return{topic:x[d],code:`#include <stdio.h>
${g}int main(void) {
    ${u.replaceAll(`
`,`
    `)}
    printf("%d", x);
    return 0;
}`,answer:String(l),rows:f,rule:t}}v.cVariant=w,v.tour=k=>{const p=h.state.cFinal||={marks:{},exams:{}},$=()=>p.rounds||[],m=(t,e)=>w(t.seed,e),a=(t,e)=>t.answers[e]===m(t,e).answer,r=(t,e)=>`<button type="button" class="btn primary" id="${t}">${e}</button>`,i='<a href="#c-final">← Final merkezi</a>',d=t=>k.querySelector(t);function l(t){const e=Date.now();p.round={seed:e%1e8,at:e,until:t?e+6e5:0,answers:[],pos:0},h.save(),f()}function u(t){if(p.round!==t)return;const e=Array.from({length:10},(n,s)=>a(t,s)?10:0).reduce((n,s)=>n+s),o={...t,score:e,date:h.day(),elapsed:Math.floor((Math.min(Date.now(),t.until||1/0)-t.at)/1e3)};p.rounds=[...$(),o].slice(-20),delete p.round;for(let n=0;n<10;n++)v.record(m(t,n).topic,a(t,n),"tur",String(t.seed)+"-"+n);v.history(e,"C · Çıktı turu"),h.save(),g(o)}function g(t){const e=$().filter(o=>o.at<t.at&&!!o.until==!!t.until).at(-1);k.innerHTML=i+`<section class="qa-card"><small>${t.until?"SÜRELİ":"SERBEST"} · ${t.elapsed} sn</small>
      <h1>${t.score} / 100</h1><p>${e?"Bir önceki aynı tür denemen "+e.score+" puandı. ":""}Her doğru 10 puan. Adımları görmek için soruyu aç.</p>
      <div class="cf-row">${r("again","Yeni deneme")} <a class="btn" href="#c-lab">Çıktı laboratuvarı</a></div>
      ${x.map(o=>{const n=t.answers.filter((s,b)=>m(t,b).topic===o&&a(t,b)).length;return`<p>${o} · ${n}/2 <progress aria-label="${o}" value="${n}" max="2"></progress></p>`}).join("")}
      ${Array.from({length:10},(o,n)=>{const s=m(t,n);return`<details><summary>${n+1}. ${s.topic} · ${a(t,n)?"Doğru":"Tekrar et"}</summary>
      <pre>${y(s.code)}</pre><p>Yanıtın <b>${y(t.answers[n]||"Boş")}</b> · Çıktı <b>${s.answer}</b></p><p>${s.rule}</p>
      <table><thead><tr><th>Adım</th><th>İşlem</th><th>Değer</th></tr></thead><tbody>${s.rows.map(b=>"<tr>"+b.map(S=>"<td>"+y(String(S))+"</td>").join("")+"</tr>").join("")}</tbody></table></details>`}).join("")}</section>`,d("#again").onclick=f}function f(){const t=p.round;if(!t){k.innerHTML=i+`<article class="qa-card"><small>C · ÇIKTI SINAVI</small><h1>10 soruda kendini sına</h1>
        <p>Beş konudan ikişer program. Sayılar her turda değişir. Yanıt olarak tek sayı yaz. Çözümler tur sonunda açılır. Süreli turda sayfadan ayrılsan da saat işler.</p>
        <div class="cf-row">${r("timed","10 dakika başlat")}${r("free","Süresiz çöz")}</div>
        ${$().length?"<h2>Önceki turlar</h2>":""}${$().map((c,z)=>`<button class="btn" data-round="${z}">${y(c.date)} · ${c.until?"Süreli":"Serbest"} · ${c.score}/100</button>`).reverse().join(" ")}</article>`,d("#timed").onclick=()=>l(!0),d("#free").onclick=()=>l(!1),k.querySelectorAll("[data-round]").forEach(c=>c.onclick=()=>g($()[c.dataset.round]));return}if(t.until&&t.until<=Date.now())return u(t);const e=t.pos,o=m(t,e);k.innerHTML=i+`<form class="qa-card"><div class="cf-row"><strong>Soru ${e+1} / 10</strong><b role="timer"></b></div>
      <progress value="${e}" max="10" aria-label="Tamamlanan soru"></progress><h2>Program ne yazdırır?</h2><pre>${y(o.code)}</pre>
      <label>Çıktı<input maxlength="10" inputmode="numeric" autocomplete="off" pattern="[0-9]*"></label>
      <div class="cf-row"><button class="btn primary">${e===9?"Sınavı bitir":"Yanıtı kaydet"}</button><button type="button" class="btn" id="skip">Boş bırak</button></div></form>`;const n=d("form"),s=d("input"),b=d("[role=timer]");s.focus({preventScroll:!0});function S(){if(!n.isConnected||p.round!==t)return;if(!t.until){b.textContent="Süresiz";return}const c=Math.ceil((t.until-Date.now())/1e3);if(c<=0)return u(t);b.textContent=Math.floor(c/60)+":"+String(c%60).padStart(2,"0"),setTimeout(S,500)}function j(c){if(t.until&&Date.now()>=t.until||(t.answers[e]=c,t.pos++,t.pos===10))return u(t);h.save(),f()}n.onsubmit=c=>{c.preventDefault(),s.value?j(s.value):s.focus()},d("#skip").onclick=()=>j(""),S()}f()}})();
