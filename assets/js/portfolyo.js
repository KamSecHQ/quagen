(function(){const b=(s,l=document)=>l.querySelector(s),o=(s,l=document)=>[...l.querySelectorAll(s)],i=s=>String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),g=matchMedia("(prefers-reduced-motion: reduce)").matches,d=b("#pf"),h=(location.pathname.match(/^\/p\/([a-z0-9_-]{3,24})/)||[])[1]||new URLSearchParams(location.search).get("u"),y=s=>String(s||"K").trim().split(/\s+/).map(l=>l[0]).slice(0,2).join("").toLocaleUpperCase("tr");function j(s,l){const r=2*Math.PI*44;return`<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="ring-bg"/><circle cx="50" cy="50" r="44" class="ring-fg" stroke-dasharray="${r}" stroke-dashoffset="${r}" data-hedef="${r*(1-s)}" style="--d:${l*120}ms"/></svg>`}const L=s=>i(s).split("").map((l,n)=>l===" "?" ":`<span class="ch" style="--i:${n}">${l}</span>`).join("");function p(s){document.title="Portföy bulunamadı — QUAGEN",d.innerHTML=`<section class="empty reveal in"><p class="big-404">404</p><h1>${i(s)}</h1><p>Kullanıcı adını kontrol et. Portföy sahibi onu gizlemiş de olabilir.</p><a class="btn" href="${KD.statik?"index.html":"/index.html"}">QUAGEN'e git</a></section>`}async function S(){if(!h)return p("Bu portföy bulunamadı.");let s;try{const a=await fetch("/api/portfoy/"+encodeURIComponent(h));if(!a.ok)return p("Bu portföy bulunamadı ya da gizli.");s=(await a.json()).portfoy}catch{return p("Portföy yüklenemedi.")}const l=s.ad||"@"+s.kullaniciAdi;document.title=`${l} — QUAGEN portföyü`;const n=s.ozet&&s.ozet.diller||[],r=n.reduce((a,e)=>a+(e.gecilen||0),0),z=n.reduce((a,e)=>a+(e.xp||0),0),D=Math.max(0,...n.map(a=>a.enUzunSeri||0)),u=n.flatMap(a=>(a.parkurlar||[]).filter(e=>e.toplam&&e.gecilen===e.toplam).map(e=>({dil:a.ad,ad:e.ad,alt:"tüm görevler testlerle doğrulandı"}))).concat((s.ozet&&s.ozet.yollar||[]).filter(a=>a.toplam&&a.gecilen===a.toplam).map(a=>({dil:"Lab",ad:a.ad,alt:Number(a.toplam)+" uygulamalı lab"}))),m=s.baglantilar||{},w=[["GitHub",m.github],["LinkedIn",m.linkedin],["Web",m.web]].filter(a=>a[1]);d.innerHTML=`
      <section class="hero">
        <div class="hero-av" aria-hidden="true"><span>${i(y(s.ad||s.kullaniciAdi))}</span></div>
        <div class="hero-txt">
          <p class="handle">@${i(s.kullaniciAdi)}${s.konum?` · ${i(s.konum)}`:""}</p>
          <h1 class="name" aria-label="${i(l)}">${L(l)}</h1>
          ${s.baslik?`<p class="headline">${i(s.baslik)}</p>`:""}
          ${s.bio?`<p class="bio">${i(s.bio)}</p>`:""}
          <div class="links">${w.map(([a,e])=>`<a href="${i(e)}" target="_blank" rel="noopener nofollow">${a}</a>`).join("")}<span class="since">QUAGEN'de ${new Date(s.uyelik).toLocaleDateString("tr-TR",{month:"long",year:"numeric"})}'den beri</span></div>
        </div>
      </section>

      <section class="stats reveal">
        <div><b data-count="${r}">0</b><span>testli görev geçti</span></div>
        <div><b data-count="${n.length}">0</b><span>dil</span></div>
        <div><b data-count="${u.length}">0</b><span>sertifika</span></div>
        <div><b data-count="${z}">0</b><span>XP</span></div>
        <div><b data-count="${D}">0</b><span>gün en uzun seri</span></div>
      </section>

      ${n.length?`<section class="sec reveal"><h2>Diller ve parkurlar</h2>
        <div class="langs">${n.map((a,e)=>`
          <article class="lang">
            <div class="lang-ring">${j(a.toplam?a.gecilen/a.toplam:0,e)}<div class="lr-in"><b>${a.toplam?Math.round(a.gecilen/a.toplam*100):0}%</b><span>${i(a.ad)}</span></div></div>
            <ul class="tracks">${(a.parkurlar||[]).map(t=>`<li class="${t.toplam&&t.gecilen===t.toplam?"done":""}"><span>${i(t.ad)}</span><span class="tm"><i style="--w:${t.toplam?t.gecilen/t.toplam*100:0}%"></i></span><small>${t.gecilen}/${t.toplam}</small></li>`).join("")}</ul>
          </article>`).join("")}</div></section>`:""}

      ${u.length?`<section class="sec reveal"><h2>Sertifikalar</h2><div class="certs">${u.map(a=>`<div class="cert"><span class="seal" aria-hidden="true"></span><b>${i(a.ad)}</b><small>${i(a.dil)} · ${i(a.alt)}</small></div>`).join("")}</div></section>`:""}

      ${n.some(a=>(a.beceriler||[]).some(e=>e.v!=null))?`<section class="sec reveal"><h2>Beceri haritası</h2><p class="muted">Her kare bir konu. Renk, Bayesçi bilgi takibiyle tahmin edilen hâkimiyet düzeyi.</p>
        ${n.map(a=>`<div class="skills"><span class="sk-t">${i(a.ad)}</span><div class="sk-cells">${(a.beceriler||[]).map((e,t)=>`<span class="sk lv-${e.v==null?0:e.v<40?1:e.v<70?2:e.v<95?3:4}" style="--i:${t}" title="${i(e.ad)}${e.v==null?"":" · %"+e.v}">${e.no}</span>`).join("")}</div></div>`).join("")}
        <div class="sk-legend"><span><i class="lv-1"></i>Başlangıç</span><span><i class="lv-2"></i>Gelişiyor</span><span><i class="lv-3"></i>Yakın</span><span><i class="lv-4"></i>Hâkim</span></div></section>`:""}

      ${(s.projeler||[]).length?`<section class="sec reveal"><h2>Öne çıkan çözümler</h2><div class="projects">${s.projeler.map((a,e)=>`
        <article class="proj" style="--i:${e}">
          <div class="proj-top"><span class="tag">${i(a.dil==="c"?"C":a.dil==="py"?"Python":a.kodDili==="jsx"?"React":a.kodDili==="sql"?"SQL":a.kodDili==="html"?"HTML":a.kodDili==="css"?"CSS":"JavaScript")}</span><span class="ok">Testleri geçti</span></div>
          <h3>${i(a.baslik)}</h3>
          <p class="muted small">${i(a.faz)}</p>
          ${a.not?`<p class="note">${i(a.not)}</p>`:""}
          <button class="code-toggle" aria-expanded="false">Kodu göster</button>
          <div class="code-wrap"><pre class="code">${KD.hlDoc(a.kod,a.kodDili==="jsx"?"jsx":a.kodDili).map((t,c)=>`<span class="ln" style="--n:${c}"><i class="n">${c+1}</i>${t||" "}</span>`).join("")}</pre></div>
        </article>`).join("")}</div></section>`:""}`,o(".code-toggle").forEach(a=>a.addEventListener("click",()=>{const e=a.nextElementSibling,t=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",!t),a.textContent=t?"Kodu göster":"Kodu gizle",e.style.maxHeight=t?"0px":e.scrollHeight+"px",e.classList.toggle("open",!t)}));const v=a=>{const e=Number(a.dataset.count)||0;if(g||!e){a.textContent=e.toLocaleString("tr-TR");return}const t=performance.now(),c=900,k=A=>{const f=Math.min(1,(A-t)/c);a.textContent=Math.round(e*(1-Math.pow(1-f,3))).toLocaleString("tr-TR"),f<1&&requestAnimationFrame(k)};requestAnimationFrame(k)},$=new IntersectionObserver(a=>a.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),o("[data-count]",e.target).forEach(v),o(".ring-fg",e.target).forEach(t=>t.style.strokeDashoffset=t.dataset.hedef),$.unobserve(e.target))}),{threshold:.15});o(".reveal").forEach(a=>g?(a.classList.add("in"),o("[data-count]",a).forEach(v),o(".ring-fg",a).forEach(e=>e.style.strokeDashoffset=e.dataset.hedef)):$.observe(a)),requestAnimationFrame(()=>d.classList.add("ready"))}S()})();
