/* QUAGEN • C finaline hazırlık. Ders kilitleri ve sertifika puanından bağımsızdır. */
(() => {
  "use strict";
  if (KD.lang !== "c") return;
  let notes, questions, loading;
  const { store, esc } = KD;
  const sources = ["Ek pratik", "1. hafta", "2. hafta", "3. hafta", "4. hafta", "6. hafta", "Fonksiyonlar", "Diziler", "Çalışma soruları"];
  const days = [
    ["Bilgisayardan algoritmaya", "Girdi, işlem ve çıktıyı ayır. Karar kutusunun iki yolunu da kâğıt üzerinde izle."],
    ["C ile ilk program", "İşlem önceliğini işaretle. scanf değer okur, yalnızca printf ile yazılanlar çıktıya girer."],
    ["Koşullar ve karşılaştırmalar", "Her koşulun yanına 0 veya 1 yaz. Bir else if zincirinde ilk doğru dalda dur."],
    ["while ve bitiş değerleri", "Sayaç, toplam ve okunan değer için üç sütun aç. Bitiş işaretini toplama katma."],
    ["for, switch ve kısa devre", "Önce koşulu, sonra gövdeyi, en son güncellemeyi izle. switch içinde break yoksa aşağı doğru devam et."],
    ["İç içe döngüler ve çıktı", "Her dış tur için yeni bir satır aç. İç sayacın nerede sıfırlandığını ve satır sonunun yerini bul."],
    ["Hata avı ve karma problemler", "İlk iki turu ve son turu elle yürüt. continue sonrasında sayaç ilerliyor mu?"],
    ["Fonksiyon çağrıları", "Her çağrıda parametrelere aktarılan değerleri yaz. return ile ekrana yazdırma işlemini ayrı izle."],
    ["Özyineleme ve parametreler", "Çağrıları taban duruma kadar alt alta yaz. Sonuçları en içteki çağrıdan başlayarak geri taşı."],
    ["Diziler ve indisler", "Diziyi kutulara çiz. İlk kutuya 0, son kutuya n − 1 yaz. Her atamada yalnız değişen kutuyu güncelle."],
    ["Matrisler, giriş ve dizgeler", "Satır ve sütun indislerini ayrı tut. Dizgenin sonundaki sıfır karakteri strlen sonucuna eklenmez."],
    ["Rastgele sayılar ve ters tarama", "rand() % n için aralık 0 ile n − 1. Tersten yazdırmak dizinin bellekteki sırasını değiştirir mi?"],
    ["Deneme 1 · Temel akış", "10 soruyu yardım almadan çöz. Her doğru 10 puan. Çözümler sınavın sonunda açılır."],
    ["Deneme 2 · Karma final", "10 soruyu yardım almadan çöz. Her doğru 10 puan. Ardından yanlışlarını yeniden dene."]
  ];
  const id = q => q.src + "-" + q.n;
  const label = q => q.src >= 9 ? "Deneme " + (q.src - 8) + " · Soru " + q.n :
    sources[q.src] + (q.src ? " · Slayt " + q.n : "");
  const state = () => store.state.cFinal ||= { marks: {}, exams: {} };
  const mark = q => state().marks[id(q)];
  const group = day => questions.filter(q => q.day === day);
  const progress = list => list.filter(q => mark(q) === 1).length;
  const normalize = s => s.trim().split(/\r?\n/).map(line => line.trim().replace(/[ \t]+/g, " ")).join("\n");
  const correct = (q, s) => normalize(s) === normalize(q.answer);
  const link = (to, text, primary = "") => `<a class="btn ${primary}" href="#c-final${to}">${esc(text)}</a>`;
  const pre = code => `<pre>${KD.hlDoc(code, "c").join("\n")}</pre>`;
  const box = text => `<pre>${esc(text)}</pre>`;
  const meter = (value, total) => `<progress value="${value}" max="${total}" aria-label="İlerleme"></progress>`;
  const source = q => `<small>${esc(label(q))}</small>`;
  const note = n => `<details><summary>${esc(n.title)}</summary>${source(n)}
    <div class="cf-body">${esc(n.body)}</div>
    ${n.image ? `<img src="assets/img/c-final/akis-${n.image}.png" alt="${esc(n.title)}">` : ""}
    ${n.video ? `<a class="btn" rel="noopener" target="_blank" href="https://www.youtube.com/watch?v=${n.video}">Video dersi aç ↗</a>` : ""}
    </details>`;
  const isOutput = q => q.day <= 12 && q.answer && !q.options && q.src !== 5;
  function plan(root) {
    const wrong = questions.filter(q => mark(q) === -1);
    const done = progress(questions);
    const next = questions.find(q => !mark(q));
    const output = questions.filter(isOutput);
    const start = output.find(q => !mark(q)) || output.find(q => mark(q) < 0) || output[0];
    root.innerHTML = `<header><small>C PROGRAMLAMA · 14 GÜN</small><h1>Finale hazırlık</h1>
      <p>Önce kodu elle izle, sonra çıktıyı yaz. Her günün ders notlarını ve sorularını istediğin sırayla açabilirsin.</p>
      <div class="cf-row">${next ? link("/"+next.day+"/"+id(next),"Devam et · "+next.day+". gün","primary") : wrong.length ? "" : "<b>Plan tamamlandı</b>"}
      ${link("/cikti/"+id(start),"Çıktı pratiği · "+progress(output)+"/"+output.length)}
      ${wrong.length ? link("/tekrar","Yanlışlarım ("+wrong.length+")") : ""}
      <strong>${done} / ${questions.length} tamamlandı</strong></div>${meter(done, questions.length)}</header>
      <div class="cf-grid">${days.map(([name],i) => {
        const day=i+1, list=group(day), count=progress(list), exam=state().exams[day];
        return `<a href="#c-final/${day}" class="cf-day"><small>${day}. GÜN · ${day > 12 ? "DENEME" : notes.filter(n=>n.day===day).length+" DERS NOTU"}</small>
          <h2>${name}</h2>${meter(count,list.length)}<span>${count} / ${list.length} alıştırma${exam?.finished ? " · Son puan "+exam.score+"/100" : ""}</span></a>`;
      }).join("")}</div>`;
  }

  function solution(q) {
    return `${q.answer !== undefined ? "<b>"+(q.options ? "Doğru cevap" : "Beklenen çıktı")+"</b>"+box(q.answer) :
      "<b>"+(q.solution ? "Sonuç" : "Olası bir çıktı")+"</b>"+box(q.sample)}
      <p>${esc(q.why)}</p>${q.solution || q.fix ? "<b>Çözüm</b>"+pre(q.solution || q.fix) : ""}
      ${q.src===5 ? "<b>Örnek program</b>"+pre(q.code) : ""}`;
  }
  function workspace(el,q) {
    const full = q.src===5 || q.src===6 || q.src===7 || q.code.includes("main(");
    const program = full ? q.code : '#include <stdio.h>\nint main(void) {\n'+(q.solution || q.code)+'\n}';
    const writing = q.src===5 || !!q.solution;
    el.innerHTML = `<h3>Kodu dene</h3><div class="cf-editor"></div>
      <label>Standart girdi<textarea rows="2" spellcheck="false">${esc(q.stdin || "")}</textarea></label>
      <div class="cf-row"><button class="btn primary">Çalıştır</button><button class="btn">Örneği yükle</button></div>
      <div class="cf-log" role="status"></div>`;
    const [run, load] = el.querySelectorAll("button");
    const input=el.querySelector("textarea"), log=el.querySelector(".cf-log");
    const editor=KD_APP.makeEditor(el.querySelector(".cf-editor"), writing ?
      '#include <stdio.h>\nint main(void) {\n    // Çözümünü yaz\n    return 0;\n}' : program, ()=>{}, ()=>run.click(), "text/x-csrc");
    load.onclick=()=>{editor.set(program); input.value=q.stdin||"";};
    run.onclick=async()=>{
      run.disabled=true;
      try { await KD_APP.runSnippet({lang:"c",code:editor.get(),stdin:input.value+"\n"},log); }
      catch { log.textContent="Program çalıştırılamadı. Bağlantını kontrol edip tekrar dene."; }
      finally { run.disabled=false; }
    };
  }

  function draw(view, part, key) {
    view.innerHTML='<section class="cf"></section>';
    const root=view.firstElementChild;
    const review=part==="tekrar", output=part==="cikti", day=Number(part);
    if (!review && !output && !days[day-1]) return plan(root);
    const list=review ? questions.filter(q=>mark(q)===-1) :
      output ? questions.filter(isOutput) : group(day);
    if (!list.length) return plan(root);
    const exam=!review && !output && day>12;
    const session=exam ? (state().exams[day] ||= {answers:{}}) : null;
    const answered=q=>exam ? Object.hasOwn(session.answers,id(q)) : !!mark(q);
    const q=list.find(x=>id(x)===key) || list.find(x=>!answered(x)) || list[0];
    const pos=list.indexOf(q), base="/"+part;
    const go=x=>base+"/"+id(x);
    const heading=output ? "Çıktı pratiği · "+(pos+1)+" / "+list.length : review ? "Yanlışlarım" : day+". gün · "+days[day-1][0];
    root.innerHTML=`<div class="cf-row">${link("","← Plan")}<small>${esc(heading)}</small></div>`;
    if (session?.finished) {
      root.insertAdjacentHTML("beforeend",`<h1>${session.score} / 100 puan</h1><p>Yanıtlarını karşılaştır. Yanlış yaptığın soruları plandaki Yanlışlarım bölümünden çalışabilirsin.</p>
        <div class="cf-row"><button class="btn primary">Yeniden çöz</button>${day===13 ? link("/14","İkinci deneme") : link("","Plana dön")}</div>
        ${list.map((x,i)=>`<details><summary>${i+1}. soru · ${correct(x,session.answers[id(x)])?"Doğru":"Yanlış"}</summary>
          ${pre(x.code)}<b>Yanıtın</b>${box(session.answers[id(x)]||"Boş")}${solution(x)}</details>`).join("")}`);
      root.querySelector("button").onclick=()=>{
        delete state().exams[day];
        for (const x of list) delete state().marks[id(x)];
        store.save();
        if (key) location.hash="c-final"+base;
        else draw(view,part);
      };
      return;
    }
    const reading=review || output ? [] : notes.filter(n=>n.day===day);
    const title=review ? "Önceki yanıtını görmeden bir kez daha çöz." : days[q.day-1][1];
    const offset=output ? Math.floor(pos/15)*15 : 0;
    const visible=output ? list.slice(offset,offset+15) : list;
    root.insertAdjacentHTML("beforeend",`<p>${title}</p>
      ${reading.length ? `<details class="cf-notes"><summary>Ders notları · ${reading.length} konu</summary>
        <input type="search" placeholder="Bu günün notlarında ara" aria-label="Ders notlarında ara">${reading.map(note).join("")}</details>` : ""}
      <nav aria-label="Sorular">${visible.map((x,i)=>`<a href="#c-final${go(x)}" title="${esc(x.title).replaceAll('"', "&quot;")}"
        class="${x===q?"current":exam ? answered(x)?"ok":"" : mark(x)===1?"ok":mark(x)===-1?"bad":""}">${offset+i+1}</a>`).join("")}</nav>
      <article>${source(q)}${q.label ? " · "+esc(q.label) : ""}<h2>${esc(q.title)}</h2>
      ${q.task ? `<details><summary>Fonksiyonu kendin yaz</summary>${box(q.task)}</details>` : ""}
      ${q.src===5 ? "" : q.code ? pre(q.code) : ""}
      ${q.stdin ? "<b>Girdi</b>"+box(q.stdin) : ""}
      <div class="cf-response"></div><div class="cf-result" aria-live="polite"></div><div class="cf-work"></div></article>`);
    const find=s=>root.querySelector(s);
    if (reading.length) find("input").oninput=e=>{
      const term=e.target.value.toLocaleLowerCase("tr");
      root.querySelectorAll(".cf-notes details").forEach(el=>{el.hidden=!el.textContent.toLocaleLowerCase("tr").includes(term);});
    };
    const response=find(".cf-response"), result=find(".cf-result"), work=find(".cf-work");
    const next=list.slice(pos+1).find(x=>!answered(x)) || list.find(x=>x!==q&&!answered(x)) || list[pos+1];
    function finish(pass) {
      state().marks[id(q)]=pass?1:-1;
      store.save();
      const active=find("nav .current");
      active.className=pass?"ok":"bad";
      const target=review ? list.slice(pos+1).find(x=>mark(x)===-1) || list.find(x=>x!==q) : next;
      result.insertAdjacentHTML("beforeend",`<div class="cf-row">
        ${target ? link(go(target),"Sıradaki soru →","primary") : link("","Plana dön","primary")}
        ${!pass ? '<button class="btn cf-again">Tekrar dene</button>' : ""}</div>`);
      if (!pass) find(".cf-again").onclick=()=>draw(view,part,id(q));
    }
    function check(value) {
      if (exam) {
        session.answers[id(q)]=value;
        const pending=list.find(x=>!answered(x));
        if (!pending) {
          let score=0;
          for (const x of list) {
            const pass=correct(x,session.answers[id(x)]);
            if (pass) score+=10;
            state().marks[id(x)]=pass?1:-1;
          }
          Object.assign(session,{score,finished:true});
        }
        store.save();
        if (!pending) { window.scrollTo(0,0); draw(view,part); }
        else location.hash="c-final"+go(pending);
        return;
      }
      const pass=correct(q,value);
      response.querySelectorAll("button,textarea").forEach(el=>el.disabled=true);
      result.innerHTML=`<h3 class="${pass?"ok":"bad"}">${pass?"Doğru":"Tekrar incele"}</h3>${solution(q)}`;
      finish(pass);
      if (!q.options) workspace(work,q);
    }
    if (q.options) {
      for (const option of q.options) {
        const btn=document.createElement("button");
        btn.className="btn"; btn.textContent=option; btn.onclick=()=>check(option);
        response.append(btn);
      }
    } else if (q.src===5 || q.sample) {
      const random=q.src===7;
      response.innerHTML=`<p>${random?"Sayılar değişebilir. Aralığı, eleman sayısını ve döngünün ne yaptığını açıkla.":"Önce kendi çözümünü oluştur. Örneği açınca adımları karşılaştır."}</p>
        <button class="btn primary">Çözümü incele</button>`;
      if (!random) workspace(work,q);
      find(".cf-response button").onclick=()=>{
        response.innerHTML="";
        result.innerHTML=solution(q)+'<div class="cf-row"><button class="btn primary">Çözdüm</button><button class="btn">Tekrara ekle</button></div>';
        if(random) workspace(work,q);
        const buttons=result.querySelectorAll("button");
        buttons.forEach((btn,i)=>btn.onclick=()=>{buttons.forEach(b=>b.disabled=true);finish(i===0);});
      };
    } else {
      response.innerHTML=`<label>Programın çıktısını yaz<textarea rows="3" spellcheck="false" autocapitalize="off" placeholder="Çıktı…">${esc(session?.answers[id(q)]||"")}</textarea></label>
        <p>Satır sonlarına ve büyük harflere dikkat et. Fazladan yatay boşluklar sayılmaz.</p>
        <div class="cf-row"><button class="btn primary">${exam?"Yanıtı kaydet":"Kontrol et"}</button>
        <button class="btn">${exam?"Boş bırak":"Çözümü göster"}</button></div>`;
      const input=find(".cf-response textarea");
      const [submit,skip]=response.querySelectorAll("button");
      submit.onclick=()=>{if(input.value.trim()) check(input.value); else input.focus();};
      skip.onclick=()=>check("");
    }
  }
  async function open(view, part, key) {
    if (questions) return draw(view,part,key);
    const status = document.createElement("p");
    status.textContent = "Final soruları yükleniyor…";
    view.replaceChildren(status);
    try {
      loading ||= fetch("assets/c-final.json").then(res => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      });
      ({ notes, questions } = await loading);
    } catch {
      loading = null;
      status.textContent = "Dersler yüklenemedi. ";
      const retry = document.createElement("button");
      retry.className = "btn";
      retry.textContent = "Yeniden dene";
      retry.onclick = () => open(view, part, key);
      status.append(retry);
      return;
    }
    if (status.isConnected) draw(view,part,key);
  }
  window.KD_SAYFALAR["c-final"]={ad:"Finale hazırlık",ciz:open};
})();
