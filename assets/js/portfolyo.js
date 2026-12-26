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
