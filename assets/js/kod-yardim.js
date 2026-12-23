(function(){const d={terminal:["Terminal","#terminal","Aklına geleni tek dosyada hızlıca dene. Programın büyüyüp birkaç dosyaya bölünecekse Kod stüdyosuna geç."],kod:["Kod stüdyosu","#kod","Birkaç dosyadan oluşan programlar burada yazılır. Tek dosyalık küçük bir deneme için Terminal daha hızlıdır."],izle:["Kodu izle","#izle","Program satır satır yürür; her satırdan sonra değişkenlerin ne olduğunu görürsün. Sonucun neden öyle çıktığını anlamadığında burayı kullan."]},i=(n,e,a,r,l,o="")=>({ad:n,soz:e,dene:a,kod:r,cikti:l,girdi:o}),y={py:[i("Merhaba","Bir adı değişkende tutar ve cümlenin içinde yazar.","Tırnak içindeki dünya yerine kendi adını yaz.",`ad = "dünya"
print(f"Merhaba, {ad}!")
`,"Merhaba, dünya!"),i("Kullanıcıdan bilgi almak","Girdi kutusundaki ilk satırı ad, ikinci satırı yaş olarak okur.","Girdi kutusundaki yaşı değiştir. Sonra int( ) kısmını silip ne olduğuna bak.",`ad = input()
yas = int(input())
print(f"{ad}, on yıl sonra {yas + 10} yaşında olacaksın.")
`,"Deniz, on yıl sonra 29 yaşında olacaksın.",`Deniz
19`),i("Döngüyle toplam","1'den 4'e kadar olan sayıları tek tek toplar.","range içindeki 5'i 11 yap. Sonuç neden 55 oluyor?",`toplam = 0
for i in range(1, 5):
    toplam += i
print(toplam)`,"10"),i("Koşulla karar vermek","Sıcaklığa bakıp üç cümleden birini yazar.","Sıcaklığı 8 yap, sonra 30 yap. Her seferinde hangi satır çalışıyor?",`sicaklik = 18
if sicaklik < 10:
    print("Mont giy")
elif sicaklik < 25:
    print("Ceket yeter")
else:
    print("Tişört giy")
`,"Ceket yeter"),i("Listede en büyüğü bulmak","İlk sayıyı en büyük sayar, sonra her sayıyla karşılaştırır.","Büyüktür işaretini küçüktür yap. Şimdi neyi buluyor?",`sayilar = [12, 45, 7, 31]
en_buyuk = sayilar[0]
for s in sayilar:
    if s > en_buyuk:
        en_buyuk = s
print(en_buyuk)
`,"45")],js:[i("Merhaba","Bir adı değişkende tutar ve cümlenin içinde yazar.","Tırnak içindeki dünya yerine kendi adını yaz.",'const ad = "dünya";\nconsole.log(`Merhaba, ${ad}!`);\n',"Merhaba, dünya!"),i("Döngüyle toplam","1'den 4'e kadar olan sayıları tek tek toplar.","4'ü 10 yap. Sonuç neden 55 oluyor?",`let toplam = 0;
for (let i = 1; i <= 4; i++) {
  toplam += i;
}
console.log(toplam);`,"10"),i("Koşulla karar vermek","Sıcaklığa bakıp üç cümleden birini yazar.","Sıcaklığı 8 yap, sonra 30 yap. Her seferinde hangi satır çalışıyor?",`const sicaklik = 18;
if (sicaklik < 10) {
  console.log("Mont giy");
} else if (sicaklik < 25) {
  console.log("Ceket yeter");
} else {
  console.log("Tişört giy");
}
`,"Ceket yeter"),i("Dizide en büyüğü bulmak","İlk sayıyı en büyük sayar, sonra her sayıyla karşılaştırır.","Büyüktür işaretini küçüktür yap. Şimdi neyi buluyor?",`const sayilar = [12, 45, 7, 31];
let enBuyuk = sayilar[0];
for (const s of sayilar) {
  if (s > enBuyuk) enBuyuk = s;
}
console.log(enBuyuk);
`,"45"),i("Fonksiyon yazmak","Fiyattan indirimi düşen bir fonksiyonu iki kez çağırır.","Üçüncü bir çağrı ekle: 80 liralık üründe yüzde 50 indirim.",`function indirimli(fiyat, yuzde) {
  return fiyat - (fiyat * yuzde) / 100;
}
console.log(indirimli(200, 25));
console.log(indirimli(150, 10));
`,`150
135`)],c:[i("Merhaba","Ekrana tek satır yazan en küçük C programı.","Tırnak içindeki dünya yerine kendi adını yaz. Sondaki \\n satırı bitirir, onu silme.",`#include <stdio.h>

int main(void) {
    printf("Merhaba, dünya!\\n");
    return 0;
}
`,"Merhaba, dünya!"),i("Kullanıcıdan sayı almak","Girdi kutusundaki iki sayıyı okur ve toplar.","Girdi kutusundaki sayıları değiştir. Sonra toplama yerine çarpma yap.",`#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d + %d = %d\\n", a, b, a + b);
    return 0;
}
`,"12 + 30 = 42","12 30"),i("Döngüyle toplam","1'den 4'e kadar olan sayıları tek tek toplar.","4'ü 10 yap. Sonuç neden 55 oluyor?",`#include <stdio.h>
int main(void) {
  int toplam = 0;
  for (int i = 1; i <= 4; i++) {
    toplam += i;
  }
  printf("%d\\n", toplam);
  return 0;
}`,"10"),i("Bölme ve kalan","7 ile 4'ü önce böler, sonra bölümden kalanı bulur.","7'yi 7.0 yapıp %d yerine %.2f yaz. Neden artık 1.75 çıkıyor?",`#include <stdio.h>

int main(void) {
    printf("%d\\n", 7 / 4);
    printf("%d\\n", 7 % 4);
    return 0;
}
`,`1
3`),i("Dizide en büyüğü bulmak","İlk sayıyı en büyük sayar, sonra her sayıyla karşılaştırır.","Büyüktür işaretini küçüktür yap. Şimdi neyi buluyor?",`#include <stdio.h>

int main(void) {
    int sayilar[] = {12, 45, 7, 31};
    int en_buyuk = sayilar[0];
    for (int i = 1; i < 4; i++) {
        if (sayilar[i] > en_buyuk) en_buyuk = sayilar[i];
    }
    printf("%d\\n", en_buyuk);
    return 0;
}
`,"45")]},b={py:{name:"İki dosyalı örnek",files:[{name:"main.py",text:`from hesap import ortalama

notlar = [70, 85, 91]
print(ortalama(notlar))
`},{name:"hesap.py",text:`def ortalama(sayilar):
    return sum(sayilar) / len(sayilar)
`}]},js:{name:"İki dosyalı örnek",files:[{name:"main.js",text:`import { ortalama } from "./hesap.js";

const notlar = [70, 85, 91];
console.log(ortalama(notlar));
`},{name:"hesap.js",text:`export function ortalama(sayilar) {
  let toplam = 0;
  for (const s of sayilar) toplam += s;
  return toplam / sayilar.length;
}
`}]},c:{name:"İki dosyalı örnek",files:[{name:"main.c",text:`#include <stdio.h>
#include "hesap.h"

int main(void) {
    int notlar[] = {70, 85, 91};
    printf("%.1f\\n", ortalama(notlar, 3));
    return 0;
}
`},{name:"hesap.h",text:`double ortalama(int sayilar[], int n);
`},{name:"hesap.c",text:`#include "hesap.h"

double ortalama(int sayilar[], int n) {
    int toplam = 0;
    for (int i = 0; i < n; i++) toplam += sayilar[i];
    return (double)toplam / n;
}
`}]}},f={"Döngüyle toplam":"Döngü ikinci kez döndüğünde toplam kaç olur?",Koşullar:"78 için hangi harf yazılır? Hangi satırlar hiç çalışmaz?",Fonksiyon:"Fonksiyonun içindeki tutar kaç olur? Fonksiyon bitince tutar hâlâ görünür mü?",Özyineleme:"Fonksiyon kendini kaç kez çağırır? İlk hangi çağrı biter?","Liste kopyası":"b listesine 3 eklenince a da değişir mi, c de değişir mi?","Sözlükle sayma":"Kelime bitince e harfinin yanında kaç yazar?","Kabarcık sıralaması":"İlk turun sonunda hangi sayı en sağa geçmiş olur?","map ve filter":"ucuz dizisinde kaç sayı kalır?","Kapanış (closure)":"say iki kez çağrılınca n sıfırdan mı başlar, kaldığı yerden mi sürer?","Aynı nesne":"b.puan değişince a.puan da değişir mi, c.puan da değişir mi?"},k=n=>String(n||"").trim(),p=(n,e)=>(y[e]||[]).find(a=>k(a.kod)===k(n))||null,c=(n,e,a)=>n.find(r=>k(a(r))===k(e))||null,t=window.KD_KODYER={YER:d,ORNEK:y,PROJE:b,SORU:f,bul:p,ayni:c};typeof module<"u"&&(module.exports=t);const s=window.KD;if(!s||!s.study)return;const u=s.esc;t.bas=n=>`<header class="ky-bas"><div><h1>${d[n][0]}</h1><p>${d[n][2]}</p></div>
    <nav class="ky-yer" aria-label="Kod yazma sayfaları">${Object.entries(d).map(([e,a])=>`<a href="${a[1]}"${e===n?' aria-current="page"':""}>${a[0]}</a>`).join("")}</nav></header>`,t.once=(n,e)=>{const a=p(n,e);return a?`<div class="ky-once"><p><b>Bu program hazır, Çalıştır'a bas.</b> ${u(a.soz)}</p><p><b>Sonra şunu dene:</b> ${u(a.dene)}</p></div>`:""},t.ornekler=(n,e,a)=>y[n]?`<details class="ky-ornek"${e?" open":""}><summary>Hazır örnekle başla</summary><p>${a}</p><ul>${y[n].map((r,l)=>`<li><button type="button" data-ornek="${l}"><b>${u(r.ad)}</b><span>${u(r.soz)}</span></button></li>`).join("")}</ul></details>`:"",t.studyoya=(n,e,a)=>{const r=s.study,l=r.state().projectsV2??=[];let o=c(l.filter(m=>m.files.length===1),e,m=>m.files[0].text);if(!o){if(l.length>=12)return window.KD_APP.toast("Kod stüdyosunda en fazla 12 proje olabilir. Önce kullanmadığın bir projeyi yeniden düzenle.");o={name:n.replace(/\.\w+$/,"").slice(0,48)||"Proje",files:[{name:"main."+a,text:e}]},l.push(o)}r.kodAcik=o,s.store.save(),location.hash="#kod"},t.terminale=n=>{window.KD_ATOLYE.dosyaAc(n),location.hash="#terminal"}})();
