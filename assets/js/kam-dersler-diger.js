(function(){const a=window.KAM_DERSLER=window.KAM_DERSLER||{};a.py1=[["k","Hoş geldin. Python'da ilk işimiz ekrana bir şey yazdırmak. Tek satır yeter."],["kod",'print("Merhaba!")'],["v",[1],"`print` ekrana yazar. Yazdırmak istediğin metni parantezin içine, **tırnak** arasına koyarsın. Tırnak, “bu bir metin, komut değil” demektir."],["k","Çalıştırıyorum."],["calis"],["sor","Tırnakları silip `print(Merhaba!)` yazsaydım ne olurdu?",["Yine Merhaba! yazardı","Hata verirdi","Boş satır yazardı"],1,"Evet. Tırnak olmayınca Python `Merhaba` adında bir şey arar, bulamaz ve hata verir.","Hata verirdi. Tırnak olmayınca Python onu metin değil, bir ad sanar; öyle bir ad tanımlı olmadığı için durur."],["k","Şimdi yeni bir fikir: **değişken**. Bir değere ad vermek demek. Adı bir kez verirsin, sonra o adı istediğin yerde kullanırsın."],["kod",`ad = "Deniz"
print(ad)`],["v",[1],'Okunuşu: “`ad` diye bir kutu aç, içine `"Deniz"` koy.” Eşittir işareti burada “eşit mi?” diye sormaz; **koy** demektir.'],["v",[2],"Dikkat: `ad` tırnaksız. Tırnaksız yazınca Python kutunun **içindekini** yazdırır."],["calis"],["sen","Tırnaklı yazsam ne olur?","Devam"],["k",'`print("ad")` yazsaydın ekranda harfi harfine `ad` görürdün. Tırnak içi her zaman olduğu gibi çıkar. Bu farkı aklında tut; ilk haftaların en sık hatası bu.'],["k","Değişkenler sayı da tutar. Sayıları tırnaksız yazarsın."],["kod",`ad = "Deniz"
yas = 19
print(ad)
print(yas)
print(yas + 5)`],["v",[2],"`yas` bir tam sayı. Tırnak yok, çünkü onunla hesap yapacağız."],["v",[5],"Python önce `yas + 5` işlemini yapar, sonra sonucu yazdırır. `yas` değişmez; yalnızca hesaplanıp gösterilir."],["calis"],["sor",'`yas = "19"` diye tırnakla yazsaydım `yas + 5` çalışır mıydı?',["Evet, 24 verirdi","Hayır, hata verirdi"],1,'Doğru. `"19"` bir metindir; metinle sayı toplanmaz. Sayı ile metin arasındaki fark Python\'da önemlidir.','Çalışmazdı. Tırnak içindeki `"19"` bir metindir, sayı değil; Python metinle sayıyı toplamayı reddeder.'],["k","Son parça: metinle değişkeni aynı cümlede birleştirmek. Bunun en rahat yolu **f-string**."],["kod",`ad = "Deniz"
yas = 19
print(f"{ad} {yas} yaşında.")
print(f"5 yıl sonra {yas + 5} olacak.")`],["v",[3],"Tırnaktan önce bir `f` var. Bu, “süslü parantezlerin içini hesapla ve yerine koy” demek. `{ad}` yerine Deniz, `{yas}` yerine 19 gelir."],["v",[4],"Süslü parantezin içine işlem de yazabilirsin. `{yas + 5}` önce hesaplanır."],["calis"],["sor","Baştaki `f` harfini unutursam ekranda ne görürüm?",["Deniz 19 yaşında.","{ad} {yas} yaşında.","Hata"],1,"Evet. `f` olmayınca süslü parantezler sıradan karakter olur ve olduğu gibi yazılır. Hata vermez, o yüzden fark etmesi zordur.","`{ad} {yas} yaşında.` görürsün. `f` olmadan Python süslü parantezlere dokunmaz; hata da vermez, bu yüzden gözden kaçar."],["k",'Bugünlük dört şey: `print` yazar, tırnak metin demektir, `=` kutuya koyar, `f"...{ad}..."` kutudakini cümleye yerleştirir. Şimdi bu satırları birkaç kez yazıp aklına yerleştireceğiz.']],a.py2=[["k","Geçen derste program her satırı sırayla çalıştırdı. Bugün programa **karar verdireceğiz**: bir şey doğruysa şunu yap, değilse bunu."],["kod",`yas = 15
if yas < 18:
    print("Öğrenci bileti")`],["v",[2],"`if` “eğer” demek. Ardından bir **koşul** gelir: `yas < 18`. Satır iki noktayla biter."],["v",[3],"Bu satır dört boşluk **içeride**. Python'da girinti süs değildir; “bu satır `if`'e bağlı” demektir. Koşul doğruysa çalışır."],["calis"],["sor","`yas` 30 olsaydı ekranda ne görürdün?",["Öğrenci bileti","Hiçbir şey","Hata"],1,"Evet. Koşul yanlış olunca içerideki satır atlanır; program sessizce biter.","Hiçbir şey. 30 < 18 yanlıştır, bu yüzden içerideki satır atlanır. Hata da olmaz."],["k","Koşul yanlışken de bir şey yapmak istersen `else` eklersin: “değilse”."],["kod",`yas = 15
if yas < 18:
    print("Öğrenci bileti")
else:
    print("Tam bilet")`],["v",[4],"`else` koşul almaz; `if` tutmadıysa çalışır. O da iki noktayla biter ve `if` ile **aynı hizadadır**."],["calis"],["sen","İkiden fazla seçenek olursa?","Devam"],["k","Araya `elif` girer: “değilse, eğer”. Python koşulları yukarıdan aşağı dener ve **ilk tutanı** çalıştırır; gerisine bakmaz."],["kod",`yas = 15
if yas < 7:
    fiyat = 0
elif yas < 18:
    fiyat = 20
else:
    fiyat = 40
print(f"Bilet: {fiyat} TL")`],["v",[2,3],"Yedi yaşından küçükse ücretsiz."],["v",[4,5],"Buraya ancak ilk koşul tutmadıysa gelinir. Yaş zaten 7 ya da daha büyüktür; yalnızca 18'den küçük mü diye bakmak yeter."],["v",[8],"Bu satır girintisiz. Hangi dal çalışırsa çalışsın, en sonda bu satır çalışır."],["calis"],["sor","`yas` 5 olsaydı hem `yas < 7` hem `yas < 18` doğru olurdu. Fiyat kaç çıkardı?",["0","20","Önce 0, sonra 20"],0,"Doğru. İlk tutan dal çalışır ve zincir orada biter; `elif`'e hiç bakılmaz.","0 çıkardı. Python ilk tutan dalı çalıştırır ve zinciri bırakır; ikinci koşul doğru olsa da ona bakmaz."],["k","İki koşulu birleştirmek için üç sözcük var. `and`: ikisi de doğru olmalı. `or`: biri yeter. `not`: tersine çevirir."],["kod",`yas = 25
ogrenci = True
if yas < 18 or ogrenci:
    print("İndirimli")
if yas >= 18 and not ogrenci:
    print("Tam")`],["v",[2],"`True` ve `False` doğruluk değerleridir. Baş harfleri büyük yazılır ve tırnak almazlar."],["v",[3],"Yaş 18'den küçük değil, ama öğrenci. `or` için biri yeter: koşul doğru."],["v",[5],"`not ogrenci` “öğrenci değilse” demek. `and` ikisini de ister; öğrenci olduğu için bu koşul yanlış."],["calis"],["sor","`ogrenci = False` olsaydı ekranda ne yazardı?",["İndirimli","Tam","İkisi de"],1,"Evet. İlk koşulun iki yanı da yanlış olur; ikinci koşulun iki yanı da doğru.","Tam yazardı. 25 yaşında ve öğrenci değil: `or`'un iki yanı da yanlış, `and`'in iki yanı da doğru olur."],["k","Bir değer tek başına da koşul olabilir. Boş metin, `0` ve boş liste **yanlış** sayılır; geri kalan her şey doğru."],["kod",`ad = ""
if ad:
    print("Merhaba", ad)
else:
    print("Ad boş")`],["v",[2],"`if ad:` “`ad` dolu mu?” diye sormanın kısa yolu. Boş olduğu için `else` çalışacak."],["calis"],["k","Son iki ayrıntı. Eşitlik `==` ile sorulur; tek `=` kutuya koymaktı. Bir sayının ötekine tam bölünüp bölünmediğine de `%` (kalan) ile bakılır."],["kod",`sayi = 12
if sayi % 2 == 0:
    print("çift")
else:
    print("tek")
if 10 <= sayi < 20:
    print("10 ile 20 arasında")`],["v",[2],"`sayi % 2` ikiye bölümden **kalanı** verir. Kalan 0 ise sayı çifttir."],["v",[6],"Python'a özgü bir kolaylık: matematikteki gibi zincir yazabilirsin. Okunuşu: “`sayi` 10 ile 20 arasında mı?”"],["calis"],["sor","İkinci satırı `if sayi % 2 = 0:` diye tek eşittirle yazsaydım?",["Yine çalışırdı","Hata verirdi"],1,"Evet. Tek `=` bir şeyi kutuya koyar, soru sormaz; `if` içinde Python bunu kabul etmez.","Hata verirdi. Tek `=` atamadır; “eşit mi?” diye sormak için `==` gerekir."],["k","Bugünlük: `if`, `elif`, `else` karar verir; girinti neyin neye bağlı olduğunu söyler; `and`, `or`, `not` koşulları birleştirir. Görevlerde sıra önemli olacak: en özel koşulu en üste yaz."]],a.py3=[["k","Aynı işi on kez yapmak için on satır yazmayız. **Döngü** bir bloğu tekrar tekrar çalıştırır. İlki `for`."],["kod",`for i in range(3):
    print("Merhaba", i)`],["v",[1],"`range(3)` sırayla 0, 1, 2 sayılarını verir. Üç sayı var ama **0'dan başlar**, 3 dahil değildir. `i` her turda sıradaki sayıyı tutar."],["v",[2],"Girintili satır döngünün gövdesidir; her turda bir kez çalışır."],["calis"],["sor","`range(5)` hangi sayıları verir?",["1, 2, 3, 4, 5","0, 1, 2, 3, 4","0, 1, 2, 3, 4, 5"],1,"Evet. Beş sayı, 0'dan başlar, 5 dahil değil.","0, 1, 2, 3, 4. `range(n)` her zaman 0'dan başlar ve n'yi içermez; yine de tam n tane sayı verir."],["k","`range`'e başlangıç ve adım da verilebilir: `range(baş, son, adım)`. Son yine dahil değildir."],["kod",`toplam = 0
for i in range(1, 6):
    toplam += i
print("toplam:", toplam)
for i in range(10, 0, -3):
    print(i)`],["v",[1],"Sonucu biriktireceğimiz kutu. Döngüden **önce** hazırlanır."],["v",[2,3],"`range(1, 6)` 1'den 5'e kadar sayar. `toplam += i`, `toplam = toplam + i` yazmanın kısasıdır."],["v",[5],"Adım eksi olursa geriye sayar: 10, 7, 4, 1."],["calis"],["sen","Kaç tur döneceğini bilmiyorsam?","Devam"],["k","O zaman `while`: koşul doğru **oldukça** döner. Bir sayının basamaklarını tek tek almak buna iyi bir örnek."],["kod",`n = 4096
basamak = 0
while n > 0:
    son = n % 10
    print("son basamak:", son)
    n = n // 10
    basamak += 1
print(basamak, "tur döndü")`],["v",[4],"`% 10` son basamağı verir: 4096 % 10 = 6."],["v",[6],"`//` tam bölmedir, kesri atar: 4096 // 10 = 409. Yani son basamağı siler. Bu satır olmasaydı `n` hiç değişmez, döngü **sonsuza** giderdi."],["calis"],["sor","Bu döngü ne zaman durur?",["n 10'dan küçük olunca","n 0 olunca","Her zaman 4 tur sonra"],1,"Evet. Her turda bir basamak silinir; sonunda `n` 0 olur ve `n > 0` yanlışa döner.","`n` 0 olunca. Koşul `n > 0`; her turda bir basamak silinir ve son basamak da gidince `n` 0 kalır."],["k","Son iki araç döngünün akışını değiştirir. `break` döngüden hemen çıkar. `continue` bu turun kalanını atlar ve sıradaki tura geçer."],["kod",`for i in range(1, 10):
    if i % 2 == 0:
        continue
    if i > 6:
        break
    print(i)`],["v",[2,3],"Sayı çiftse bu turu atla; aşağıdaki satırlara inilmez."],["v",[4,5],"Altıyı geçince döngüyü tamamen bitir."],["calis"],["sor","Ekrana hangi sayılar yazıldı?",["1 3 5","1 3 5 7 9","2 4 6"],0,"Doğru. Çiftler `continue` ile atlandı, 7'ye gelince `break` döngüyü bitirdi.","1, 3 ve 5. Çift sayılar `continue` ile atlanır; 7'ye gelince `i > 6` doğru olur ve `break` döngüyü bitirir."],["k","Bugünlük: tur sayısını biliyorsan `for` ve `range`, bilmiyorsan `while`. `while` içinde koşulu değiştiren bir satır mutlaka olmalı. `%` kalanı, `//` tam bölümü verir."]],a.py4=[["k","Aynı birkaç satırı programın üç yerinde yazıyorsan onlara bir ad verip tek yerde toplamanın zamanı gelmiştir. Buna **fonksiyon** denir."],["kod",`def kare(x):
    return x * x

print(kare(4))
print(kare(7))`],["v",[1],"`def` “tanımla” demek. `kare` fonksiyonun adı, `x` ise dışarıdan alacağı değer: **parametre**."],["v",[2],"`return` sonucu çağırana **geri verir**. Fonksiyon bu satırda biter."],["v",[4],"Çağırmak için adını yazar, parantez içinde değeri verirsin. `kare(4)` yazan yere 16 gelir."],["calis"],["sor","İkinci satır `print(x * x)` olsaydı `sonuc = kare(4)` ne tutardı?",["16","None","Hata"],1,"Evet. `print` ekrana yazar ama geri vermez. `return` olmayan fonksiyon `None`, yani “değer yok” döndürür.","`None` tutardı. `print` yalnızca ekrana yazar; sonucu başka yerde kullanacaksan `return` ile geri vermen gerekir."],["k","Parametrelere **varsayılan değer** verilebilir. Çağıran o değeri yazmazsa varsayılan kullanılır."],["kod",`def selamla(ad, selam="Merhaba"):
    return f"{selam}, {ad}!"

print(selamla("Ada"))
print(selamla("Linus", "Selam"))
print(selamla("Deniz", selam="Günaydın"))`],["v",[1],'`selam="Merhaba"`: ikinci değer verilmezse “Merhaba” olur.'],["v",[5],"İki değer verince ikincisi sırayla ikinci parametreye gider."],["v",[6],"Parametreyi **adıyla** da verebilirsin. Çok parametreli fonksiyonlarda neyin ne olduğu böyle daha açık okunur."],["calis"],["sen","Bir fonksiyon iki sonuç döndürebilir mi?","Devam"],["k","Evet: aralarına virgül koyarsın. Python onları tek pakette (**demet**) geri verir; sen de karşılığında iki ad yazarsın."],["kod",`def istatistik(sayilar):
    toplam = sum(sayilar)
    return toplam, toplam / len(sayilar)

t, ort = istatistik([4, 8, 6])
print("toplam:", t)
print("ortalama:", ort)`],["v",[2],"`sum` listedeki sayıları toplar, `len` kaç tane olduğunu verir. İkisi de Python'un hazır fonksiyonlarıdır."],["v",[3],"Virgülle ayrılmış iki değer birlikte geri dönüyor."],["v",[5],"Soldaki iki ad, dönen iki değeri sırayla alır: `t` toplamı, `ort` ortalamayı."],["calis"],["sor","`sonuc = istatistik([4, 8, 6])` yazsaydım `sonuc` ne olurdu?",["18","(18, 6.0)","Hata"],1,"Evet. Tek ad yazarsan paketin tamamını alırsın: iki değerli bir demet.","`(18, 6.0)` olurdu. Tek ada atayınca Python iki değeri paket hâlinde verir; ayırmak için solda iki ad yazarsın."],["k","Son olarak bir tuzak. Varsayılan değer fonksiyon **tanımlanırken bir kez** oluşturulur. Liste gibi değişebilen bir şeyi varsayılan yaparsan çağrılar onu paylaşır."],["kod",`def ekle(x, liste=None):
    if liste is None:
        liste = []
    liste.append(x)
    return liste

print(ekle(1))
print(ekle(2))`],["v",[1],"`liste=[]` yazmak yerine `None` yazdık. `None` “değer yok” demektir."],["v",[2,3],"Liste verilmediyse **her çağrıda yeni** bir boş liste açılır."],["calis"],["sor","İlk satır `def ekle(x, liste=[]):` olsaydı ikinci `print` ne yazardı?",["[2]","[1, 2]","Hata"],1,"Evet. Aynı liste iki çağrıda da kullanılır; birincinin eklediği 1 hâlâ içindedir.","`[1, 2]` yazardı. Varsayılan liste bir kez oluşturulur ve her çağrıda aynısı kullanılır; ilk çağrının eklediği 1 içinde kalır."],["k","Bugünlük: `def` tanımlar, `return` geri verir, varsayılan değer çağrıyı kısaltır, virgülle iki sonuç dönebilir. Değişebilen varsayılan için `None` kullan."]],a.p1=[["k","Hoş geldin. JavaScript'te ilk işimiz ekrana bir şey yazdırmak."],["kod",'console.log("Merhaba!");'],["v",[1],"`console.log` parantezin içindekini yazar. Metinler **tırnak** arasına girer. Sondaki noktalı virgül “bu komut bitti” demek."],["calis"],["k","Şimdi **değişken**: bir değere ad vermek. JavaScript'te bunun için iki sözcük var. Önce `const`."],["kod",`const isim = "Deniz";
console.log(isim);`],["v",[1],'Okunuşu: “`isim` diye bir ad oluştur, değeri `"Deniz"` olsun.” `const`, bu adın değerinin **bir daha değişmeyeceğini** söyler.'],["v",[2],"`isim` tırnaksız yazıldı. Tırnaksız yazınca JavaScript adın **tuttuğu değeri** yazdırır."],["calis"],["sor",'`console.log("isim")` yazsaydım ekranda ne görürdüm?',["Deniz","isim","Hata"],1,"Evet. Tırnak içi olduğu gibi yazılır; JavaScript onu bir ad olarak görmez.","`isim` görürdün. Tırnak içindeki her şey metindir ve olduğu gibi çıkar."],["k","Değeri sonradan değişecek şeyler için `let` kullanılır. Yaş böyle bir şey."],["kod",`const isim = "Deniz";
let yas = 21;
console.log(yas);
yas = yas + 1;
console.log(yas);`],["v",[2],"`let` ile tanımladık, çünkü birazdan değiştireceğiz. Sayılar tırnaksız yazılır."],["v",[4],"Bu satır matematikteki gibi okunmaz. Önce **sağ taraf** hesaplanır: 21 + 1 = 22. Sonra sonuç `yas` adına konur. Başında `let` yok, çünkü ad zaten var; yalnızca değeri değişiyor."],["calis"],["sor",'`yas` yerine `isim = "Ali";` yazıp `isim`\'i değiştirmeye çalışsaydım?',["Ali olurdu","Hata verirdi"],1,"Doğru. `const` ile tanımlanan ad yeniden atanamaz; JavaScript durur ve hata verir.","Hata verirdi. `isim` `const` ile tanımlı; değeri değiştirilemez. Değişecek şeyler için `let` kullanırız."],["sen","Hangisini ne zaman kullanayım?","Devam"],["k","Basit bir kural: önce `const` yaz. Değeri değiştirmen gerekirse o zaman `let`'e çevir. Böylece yanlışlıkla değiştirdiğin şeyleri JavaScript sana söyler."],["k","Son parça: metinle değişkeni aynı cümlede birleştirmek."],["kod",'const isim = "Deniz";\nlet yas = 21;\nconst mesaj = `${isim} ${yas} yaşında`;\nconsole.log(mesaj);\nconsole.log(typeof yas);'],["v",[3],"Bu kez tırnak değil, **ters tırnak** (`` ` ``) kullandık. Ters tırnak içinde `${...}` yazarsan JavaScript içini hesaplayıp yerine koyar."],["v",[5],"`typeof` bir değerin türünü söyler. `yas` bir sayı olduğu için `number` yazacak. Metinler `string` olur."],["calis"],["sor","Üçüncü satırda ters tırnak yerine normal tırnak kullansaydım?",["Aynı çıktı","${isim} ${yas} yaşında yazardı","Hata verirdi"],1,"Evet. Normal tırnakta `${...}` sıradan karakterdir; olduğu gibi yazılır ve hata da vermez.","`${isim} ${yas} yaşında` yazardı. Yerine koyma yalnızca ters tırnakta çalışır; normal tırnakta hata vermeden olduğu gibi çıkar."],["k","Bugünlük dört şey: `console.log` yazar, `const` değişmeyen ada, `let` değişecek ada, ters tırnak ve `${}` kutudakini cümleye yerleştirmeye. Şimdi bu satırları birkaç kez yazacağız."]],a.p2=[["k","Geçen derste değerleri adlara koyduk. Bugün program **karar verecek**: bir şey doğruysa şunu yap, değilse bunu."],["kod",`const yas = 15;
if (yas < 18) {
  console.log("Öğrenci bileti");
}`],["v",[2],"`if` “eğer” demek. Koşul **parantez** içinde yazılır: `yas < 18`."],["v",[3],"Koşul doğruysa çalışacak satırlar **süslü parantezlerin** arasına girer."],["calis"],["sor","`yas` 30 olsaydı ekranda ne görürdün?",["Öğrenci bileti","Hiçbir şey","Hata"],1,"Evet. Koşul yanlış olunca süslü parantezin içi atlanır; program sessizce biter.","Hiçbir şey. 30 < 18 yanlıştır, bu yüzden içerideki satır atlanır. Hata da olmaz."],["k","Koşul yanlışken de bir şey yapmak istersen `else` eklersin: “değilse”."],["kod",`const yas = 15;
if (yas < 18) {
  console.log("Öğrenci bileti");
} else {
  console.log("Tam bilet");
}`],["v",[4],"`else` koşul almaz; `if` tutmadıysa onun süslü parantezi çalışır."],["calis"],["sen","İkiden fazla seçenek olursa?","Devam"],["k","Araya `else if` girer: “değilse, eğer”. JavaScript koşulları yukarıdan aşağı dener ve **ilk tutanı** çalıştırır; gerisine bakmaz."],["kod",`const yas = 15;
let fiyat;
if (yas < 12) {
  fiyat = 50;
} else if (yas >= 65) {
  fiyat = 60;
} else {
  fiyat = 100;
}
console.log(\`Bilet: \${fiyat} TL\`);`],["v",[2],"`let fiyat;` adı oluşturur ama henüz değer koymaz. Değeri aşağıdaki dallardan biri verecek; değişeceği için `let`."],["v",[3,4],"On iki yaşından küçükse 50."],["v",[5,6],"Buraya ancak ilk koşul tutmadıysa gelinir. `>=` “büyük ya da eşit” demek."],["v",[10],"Bu satır dalların dışında. Hangi dal çalışırsa çalışsın, en sonda bu çalışır."],["calis"],["sor","`yas` 70 olsaydı fiyat kaç çıkardı?",["50","60","100"],1,"Doğru. İlk koşul tutmaz, ikincisi tutar; zincir orada biter.","60 çıkardı. 70 < 12 yanlış, 70 >= 65 doğru: ikinci dal çalışır ve `else`'e hiç gelinmez."],["k","Eşitlik sorarken dikkat: JavaScript'te iki işaret var. `===` hem değere hem **türe** bakar. `==` türleri kendince çevirir ve şaşırtır. Her zaman `===` kullan."],["kod",`console.log(5 === 5);
console.log(5 === "5");
console.log(5 == "5");
console.log(7 % 2);
console.log(8 % 2 === 0);`],["v",[2],'Sayı olan 5 ile metin olan `"5"` aynı türde değil: `false`.'],["v",[3],"`==` metni sayıya çevirip karşılaştırır: `true`. Bu tür sürprizler yüzünden kullanmıyoruz."],["v",[4],"`%` bölümden **kalanı** verir. 7'yi 2'ye bölünce 1 kalır."],["v",[5],"Kalan 0 ise sayı tam bölünüyor demektir. Bir sayının çift olup olmadığı böyle sorulur."],["calis"],["sor","`10 % 5 === 0` ne verir?",["true","false","2"],0,"Evet. 10, 5'e tam bölünür; kalan 0'dır ve `0 === 0` doğrudur.","`true` verir. Önce `10 % 5` hesaplanır: kalan 0. Sonra `0 === 0` sorulur ve bu doğrudur."],["k","İki koşulu birleştirmek için üç işaret var. `&&` “ve”: ikisi de doğru olmalı. `||` “veya”: biri yeter. `!` tersine çevirir."],["kod",`const yas = 25;
const ogrenci = true;
if (yas < 18 || ogrenci) {
  console.log("İndirimli");
}
if (yas >= 18 && !ogrenci) {
  console.log("Tam");
}`],["v",[2],"`true` ve `false` doğruluk değerleridir. Küçük harfle ve tırnaksız yazılırlar."],["v",[3],"Yaş 18'den küçük değil, ama öğrenci. `||` için biri yeter: koşul doğru."],["v",[6],"`!ogrenci` “öğrenci değilse” demek. `&&` ikisini de ister; öğrenci olduğu için bu koşul yanlış."],["calis"],["sor","`ogrenci` `false` olsaydı ekranda ne yazardı?",["İndirimli","Tam","İkisi de"],1,"Evet. İlk koşulun iki yanı da yanlış olur; ikinci koşulun iki yanı da doğru.","Tam yazardı. 25 yaşında ve öğrenci değil: `||`'nin iki yanı da yanlış, `&&`'nin iki yanı da doğru olur."],["k","Görevlerde bu kararları bir **fonksiyonun** içine koyacaksın. Fonksiyon, ad verilmiş bir kod parçasıdır: bir değer alır, bir sonuç **döndürür**."],["kod",`function biletFiyati(yas) {
  if (yas < 12) {
    return 50;
  } else if (yas >= 65) {
    return 60;
  }
  return 100;
}
console.log(biletFiyati(8));
console.log(biletFiyati(30));`],["v",[1],"`function` bir fonksiyon tanımlar. `biletFiyati` onun adı, `yas` ise çağıranın vereceği değer: **parametre**."],["v",[3],"`return` sonucu geri verir ve fonksiyon **orada biter**."],["v",[7],"Buraya ancak yukarıdaki iki `return` çalışmadıysa gelinir. Bu yüzden son `else`'i yazmaya gerek kalmadı."],["v",[9],"Çağırmak için adını yazar, parantez içinde değeri verirsin. `biletFiyati(8)` yazan yere 50 gelir."],["calis"],["sor","`biletFiyati(70)` ne döndürür?",["50","60","100"],1,"Evet. İkinci koşul tutar, `return 60` çalışır ve fonksiyon orada biter.","60 döndürür. 70 < 12 yanlış, 70 >= 65 doğru; `return 60` çalışınca fonksiyon biter, son satıra gelinmez."],["k","Bugünlük: `if`, `else if`, `else` karar verir; `===` eşitliği, `%` kalanı sorar; `&&`, `||`, `!` koşulları birleştirir. Görevlerde sıra önemli olacak: en özel koşulu en üste yaz."]],a.p3=[["k","Aynı satırı on kez yazmak yerine bilgisayara “on kez yap” deriz. Buna **döngü** denir. İlki `for`."],["kod",`for (let i = 1; i <= 3; i++) {
  console.log("Tur", i);
}`],["v",[1],"Parantezin içinde noktalı virgülle ayrılmış üç parça var. İlki `let i = 1`: sayaç 1'den başlar."],["v",[1],"İkincisi `i <= 3`: bu doğru oldukça döngü döner. Üçüncüsü `i++`: her turun sonunda sayacı bir artırır."],["v",[2],"Süslü parantezin içi döngünün gövdesidir; her turda bir kez çalışır."],["calis"],["sor","`i <= 3` yerine `i < 3` yazsaydım kaç tur dönerdi?",["2","3","4"],0,"Evet. 3 artık dahil değil. Bu “bir eksik, bir fazla” hatası döngülerde en sık yapılan hatadır.","2 tur dönerdi: 1 ve 2. `<` sınırı dışarıda bırakır. Döngü yazarken sınırın dahil olup olmadığına hep iki kez bak."],["k","Döngüler çoğu zaman bir sonucu **biriktirir**: önce bir kutu hazırlarsın, her turda içine eklersin."],["kod",`let toplam = 0;
for (let i = 1; i <= 5; i++) {
  toplam = toplam + i;
}
console.log(toplam);`],["v",[1],"Kutu döngüden **önce** hazırlanır. Değişeceği için `let`."],["v",[3],"Önce sağ taraf hesaplanır: eski toplam artı `i`. Sonuç yeniden `toplam` adına konur."],["v",[5],"Bu satır döngünün dışında; bütün turlar bitince bir kez çalışır."],["calis"],["sor","İlk satır `let toplam = 10;` olsaydı ekranda ne yazardı?",["15","25","10"],1,"Doğru. Döngü yine 15 ekler; kutu 10'dan başladığı için sonuç 25 olur.","25 yazardı. Döngü 1'den 5'e kadar toplam 15 ekler; kutu 0 yerine 10'dan başlarsa sonuç 10 + 15 olur."],["k","Çarparak biriktirirken kutu 1'den başlar. 0'dan başlasaydı ne ile çarparsan çarp sonuç hep 0 kalırdı."],["kod",`let sonuc = 1;
for (let i = 1; i <= 5; i++) {
  sonuc = sonuc * i;
}
console.log(sonuc);`],["v",[3],"Her turda eski sonuç sıradaki sayıyla çarpılır: 1, 2, 6, 24, 120."],["calis"],["sen","Kaç tur döneceğini bilmiyorsam?","Devam"],["k","O zaman `while`: koşul doğru **oldukça** döner. Bir sayının kaç basamaklı olduğunu saymak buna iyi bir örnek."],["kod",`let n = 4096;
let basamak = 0;
while (n > 0) {
  n = Math.floor(n / 10);
  basamak = basamak + 1;
}
console.log(basamak);`],["v",[3],"`while` yalnızca koşul alır. Sayaç ve artırma yok; onları sen yönetirsin."],["v",[4],"`n / 10` 409.6 verir; `Math.floor` kesri atar: 409. Yani son basamak silinir. Bu satır olmasaydı `n` hiç değişmez, döngü **sonsuza** giderdi."],["calis"],["sor","Bu döngü ne zaman durur?",["n 10'dan küçük olunca","n 0 olunca","Her zaman 4 tur sonra"],1,"Evet. Her turda bir basamak silinir; sonunda `n` 0 olur ve `n > 0` yanlışa döner.","`n` 0 olunca. Koşul `n > 0`; her turda bir basamak silinir ve son basamak da gidince `n` 0 kalır."],["k","Bugünlük: tur sayısını biliyorsan `for`, bilmiyorsan `while`. Biriktirici döngüden önce hazırlanır. Sınırı yazarken `<` mi `<=` mi diye iki kez bak."]],a.p4=[["k","Fonksiyon yazmayı gördün. Bugün iki yeni şey var: daha kısa bir yazım ve bir adın **nerede geçerli** olduğu."],["kod",`function topla(a, b) {
  return a + b;
}
const toplaOk = (a, b) => a + b;
console.log(topla(2, 3));
console.log(toplaOk(2, 3));`],["v",[1],"Bildiğin yazım: `function`, ad, parametreler, süslü parantez, `return`."],["v",[4],"Aynı fonksiyonun **ok** yazımı. `=>` işaretinin solunda parametreler, sağında sonuç var. Tek ifade olunca `return` ve süslü parantez yazılmaz."],["calis"],["sor","`const iki = (x) => x * 2;` tanımından sonra `iki(5)` ne verir?",["5","10","Hata"],1,"Evet. Okun sağındaki ifade hesaplanır ve kendiliğinden geri döner.","10 verir. Ok yazımında sağdaki ifadenin sonucu, `return` yazmasan da geri döner."],["k","Gövde birden fazla satırsa süslü parantez geri gelir ve `return`'ü kendin yazarsın."],["kod",`const mutlak = (x) => {
  if (x < 0) {
    return -x;
  }
  return x;
};
console.log(mutlak(-7));
console.log(mutlak(4));`],["v",[1],"Okun sağında süslü parantez açıldı: artık bu bir gövde, tek ifade değil."],["v",[3],"Gövdede sonucu geri vermek için `return` şart."],["calis"],["sor","`const f = (x) => { x * 2; };` yazıp `return`'ü unutursam `f(5)` ne verir?",["10","undefined","Hata"],1,"Evet. Süslü parantez varken `return` yoksa fonksiyon hiçbir şey döndürmez; bunun adı `undefined`.","`undefined` verir. Süslü parantez açtığın an kendiliğinden geri dönme biter; `return` yazmazsan sonuç kaybolur."],["k","Şimdi **kapsam**. Bir fonksiyonun içinde tanımlanan ad yalnızca o fonksiyonun içinde yaşar; dışarıdan görünmez."],["kod",`const selam = "İyi günler";
function karsila(ad) {
  const mesaj = \`\${selam}, \${ad}\`;
  return mesaj;
}
console.log(karsila("Deniz"));
console.log(typeof mesaj);`],["v",[1],"`selam` en dışarıda tanımlı; her yerden görünür."],["v",[3],"İçeriden dışarıdaki `selam` kullanılabiliyor. `mesaj` ise burada, fonksiyonun içinde doğdu."],["v",[7],"Dışarıda `mesaj` diye bir ad yok. `typeof`, olmayan bir ad için `undefined` der; doğrudan `console.log(mesaj)` yazsaydım program hata verip dururdu."],["calis"],["sen","İçerideki ad dışarı hiç çıkamaz mı?","Devam"],["k","Çıkamaz, ama içeride tanımlanan bir **fonksiyon** onu hatırlar. Fonksiyon, doğduğu yerdeki adları yanında taşır. Buna **closure** denir."],["kod",`const carpanYap = (k) => {
  return (x) => x * k;
};
const ikiKat = carpanYap(2);
const ucKat = carpanYap(3);
console.log(ikiKat(5));
console.log(ucKat(5));`],["v",[2],"Dönen şey bir sayı değil, bir **fonksiyon**. O fonksiyon da içinde `k`'yi kullanıyor."],["v",[4],"`carpanYap(2)` çalışıp bitti. Yine de döndürdüğü fonksiyon `k`'nin 2 olduğunu hatırlıyor."],["v",[5],"Her çağrı kendi `k`'sini taşır. `ucKat`'ın `k`'si 3; `ikiKat`'ınkine karışmaz."],["calis"],["sor","`const onKat = carpanYap(10);` yazsam `onKat(4)` ne verir?",["14","40","Hata"],1,"Evet. `onKat`, `k`'nin 10 olduğu bir fonksiyon; 4'ü 10 ile çarpar.","40 verir. `carpanYap(10)`, `k`'si 10 olan yeni bir fonksiyon döndürür; o da aldığı 4'ü 10 ile çarpar."],["k","Bugünlük: ok yazımı kısadır, süslü parantez açarsan `return` yazarsın; içerideki ad dışarıdan görünmez; içeride doğan fonksiyon o adı hatırlar."]],a.p5=[["k","Şimdiye kadar her ad tek bir değer tuttu. **Dizi**, birçok değeri sırayla tutan tek bir addır."],["kod",`const meyveler = ["elma", "armut", "kiraz"];
console.log(meyveler[0]);
console.log(meyveler[2]);
console.log(meyveler.length);`],["v",[1],"Dizi köşeli parantezle yazılır; elemanlar virgülle ayrılır."],["v",[2],"Elemanlara sıra numarasıyla ulaşılır ve numaralar **0'dan başlar**. İlk eleman `[0]`."],["v",[4],"`length` kaç eleman olduğunu söyler: 3. Son elemanın numarası her zaman `length - 1`'dir."],["calis"],["sor","`meyveler[3]` ne verir?",["kiraz","undefined","Hata"],1,"Evet. Numaralar 0, 1, 2; 3 numaralı eleman yok. JavaScript hata vermez, `undefined` der.","`undefined` verir. Üç elemanın numaraları 0, 1 ve 2'dir; 3 dizinin dışında kalır. Hata vermediği için fark etmesi zordur."],["k","Dizinin sonuna `push` ile eklenir, sondan `pop` ile alınır."],["kod",`const liste = [10, 20];
liste.push(30);
console.log(liste);
const son = liste.pop();
console.log(son);
console.log(liste.length);`],["v",[1],"`const` olduğu hâlde içeriği değişecek. `const`'un sabitlediği şey adın **hangi diziyi** gösterdiğidir, dizinin içi değil."],["v",[2],"`push` sona ekler: dizi `[10, 20, 30]` olur."],["v",[4],"`pop` son elemanı diziden çıkarır ve **geri verir**. Onu `son` adına koyduk."],["calis"],["sor","Bir kez daha `liste.pop()` çağırsam dizide ne kalır?",["[10]","[10, 20]","[]"],0,"Evet. `pop` her çağrıda sondaki elemanı götürür; bu kez 20 gider.","`[10]` kalır. İlk `pop` 30'u almıştı; ikincisi sondaki 20'yi alır."],["k","Dizinin her elemanını sırayla gezmek için `for...of` kullanılır."],["kod",`const sayilar = [3, -1, 7, -4, 0];
let adet = 0;
for (const s of sayilar) {
  if (s > 0) {
    adet = adet + 1;
  }
}
console.log(adet);`],["v",[3],"`s` her turda sıradaki elemanı tutar: önce 3, sonra -1, sonra 7... Numarayla uğraşmazsın."],["v",[4,5],"Eleman sıfırdan büyükse sayacı bir artır."],["calis"],["sen","Saymak yerine yeni bir dizi üretmek istersem?","Devam"],["k","Boş bir diziyle başlar, uygun elemanları `push` ile eklersin. Biriktirici bu kez bir sayı değil, bir dizi."],["kod",`const sayilar = [3, -1, 7, -4, 0];
const pozitifler = [];
for (const s of sayilar) {
  if (s > 0) {
    pozitifler.push(s);
  }
}
console.log(pozitifler);`],["v",[2],"`[]` boş dizidir. Döngüden **önce** hazırlanır."],["v",[5],"Koşulu geçen eleman yeni dizinin sonuna eklenir. Asıl dizi `sayilar` hiç değişmez."],["calis"],["sor","Sonuçta 0 neden yok?",["0 pozitif değil; `s > 0` yanlış","`push` sıfırı eklemez","Döngü son elemana gelmeden biter"],0,"Evet. 0, 0'dan büyük değildir. Sıfırı da isteseydin koşulu `s >= 0` yazardın.","Çünkü `0 > 0` yanlıştır. `push` her değeri ekler ve döngü son elemana kadar gider; elenmesinin tek sebebi koşul."],["k","Bugünlük: dizi sıralı bir değer listesidir, numaralar 0'dan başlar, `length` uzunluğu verir, `push` ve `pop` sondan ekler ve alır, `for...of` hepsini gezer."]]})();
