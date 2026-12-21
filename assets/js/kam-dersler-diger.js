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
print(ekle(2))`],["v",[1],"`liste=[]` yazmak yerine `None` yazdık. `None` “değer yok” demektir."],["v",[2,3],"Liste verilmediyse **her çağrıda yeni** bir boş liste açılır."],["calis"],["sor","İlk satır `def ekle(x, liste=[]):` olsaydı ikinci `print` ne yazardı?",["[2]","[1, 2]","Hata"],1,"Evet. Aynı liste iki çağrıda da kullanılır; birincinin eklediği 1 hâlâ içindedir.","`[1, 2]` yazardı. Varsayılan liste bir kez oluşturulur ve her çağrıda aynısı kullanılır; ilk çağrının eklediği 1 içinde kalır."],["k","Bugünlük: `def` tanımlar, `return` geri verir, varsayılan değer çağrıyı kısaltır, virgülle iki sonuç dönebilir. Değişebilen varsayılan için `None` kullan."]],a.py5=[["k","Şimdiye kadar her ad tek bir değer tuttu. **Liste**, birçok değeri sırayla tutan tek bir addır."],["kod",`notlar = [70, 85, 92, 64]
print(notlar[0])
print(notlar[-1])
print(len(notlar))`],["v",[1],"Liste köşeli parantezle yazılır, elemanlar virgülle ayrılır."],["v",[2],"Elemanlara sıra numarasıyla (**indeks**) ulaşılır ve numaralar **0'dan** başlar. İlk eleman `notlar[0]`."],["v",[3],"Eksi indeks sondan sayar: `-1` son eleman, `-2` sondan ikinci. Uzunluğu bilmeden sona ulaşmanın en kısa yolu."],["v",[4],"`len` kaç eleman olduğunu verir: 4. Son geçerli indeks her zaman `len - 1`'dir."],["calis"],["sor","`notlar[4]` ne verir?",["64","IndexError hatası","None"],1,"Evet. İndeksler 0, 1, 2, 3; 4 listenin dışında kalır ve Python hata verir.","Hata verir: IndexError. Dört elemanın indeksleri 0–3'tür. Python, JavaScript gibi sessizce `undefined` demez; durur."],["k","Bir listenin bir **parçasını** almak için dilim kullanılır: `liste[baş:son]`. Baştaki dahil, sondaki **hariç**."],["kod",`harfler = ["a", "b", "c", "d", "e", "f"]
print(harfler[1:4])
print(harfler[:2])
print(harfler[3:])
print(harfler[::2])
print(harfler[::-1])`],["v",[2],"1, 2 ve 3 numaralı elemanlar: `['b', 'c', 'd']`. 4 dahil değil."],["v",[3,4],"Baş yazılmazsa en baştan, son yazılmazsa sonuna kadar alınır."],["v",[5],"Üçüncü sayı **adım**dır: ikişer atlar, `['a', 'c', 'e']`."],["v",[6],"Eksi adım tersten gider. `[::-1]` listenin ters çevrilmiş bir kopyasını verir."],["calis"],["sor","`harfler[2:3]` ne verir?",["'c'","['c']","['c', 'd']"],1,"Evet. Dilim her zaman **liste** döndürür; burada tek elemanlı bir liste.","`['c']` verir. 2 dahil, 3 hariç: tek eleman. Dilim tek eleman bile alsa sonuç listedir; `harfler[2]` ise yalnızca `'c'` verirdi."],["k","Listeler değiştirilebilir: eleman eklenir, çıkarılır, yerine yenisi konur."],["kod",`sepet = ["elma", "armut"]
sepet.append("kiraz")
sepet.insert(0, "muz")
sepet[2] = "ayva"
cikan = sepet.pop()
print(sepet)
print(cikan)`],["v",[2],"`append` sona ekler."],["v",[3],"`insert(0, ...)` verilen indekse ekler; ötekiler bir kaydırılır. Liste artık `['muz', 'elma', 'armut', 'kiraz']`."],["v",[4],"Atama ile bir eleman değişir: 2 numara `armut` idi, `ayva` oldu."],["v",[5],"`pop()` son elemanı çıkarır ve **geri verir**; onu `cikan` adına koyduk."],["calis"],["sen","Sıralamak için ne kullanırım?","Devam"],["k","İki yol var ve farkları sınavların favorisi: `sort` listenin **kendisini** sıralar ve `None` döndürür; `sorted` yeni, sıralı bir liste verir, asıl liste aynı kalır."],["kod",`sayilar = [5, 2, 9, 1]
yeni = sorted(sayilar)
print(sayilar, yeni)
sonuc = sayilar.sort()
print(sayilar, sonuc)
print(sorted(sayilar, reverse=True))`],["v",[2,3],"`sorted` kopya üretir: `sayilar` hâlâ karışık, `yeni` sıralı."],["v",[4,5],"`sort` yerinde sıralar. Dönen değer `None`; bu yüzden `sonuc` `None` yazar."],["v",[6],"`reverse=True` büyükten küçüğe sıralar."],["calis"],["sor","`liste = liste.sort()` yazan biri neyle karşılaşır?",["Sıralı liste","liste artık None olur","Hata"],1,"Evet. `sort` `None` döndürür ve bu değer `liste` adına yazılır; liste kaybolur.","`liste` `None` olur. `sort` listeyi yerinde sıralar ama sonuç olarak `None` döndürür; atama listeyi kaybettirir."],["k","Son ve en önemli fikir: `b = a` yazmak listeyi **kopyalamaz**. İki ad aynı listeyi gösterir."],["kod",`a = [1, 2, 3]
b = a
c = a.copy()
b.append(4)
print(a)
print(c)`],["v",[2],"`b` yeni bir liste değil; aynı listeye ikinci bir ad."],["v",[3],"`copy()` (ya da `a[:]`) gerçekten yeni bir liste üretir."],["v",[4,5],"`b`'ye ekleyince `a` da değişir, çünkü ikisi aynı liste: `[1, 2, 3, 4]`."],["calis"],["sor","`c` neden `[1, 2, 3]` kaldı?",["copy ayrı bir liste oluşturdu","append yalnızca b'yi değiştirir","c, a'dan önce tanımlandı"],0,"Evet. `c` kendi listesine sahip; `a` ile `b`'nin paylaştığı listeye bağlı değil.","Çünkü `copy()` ayrı bir liste oluşturdu. `append` aslında `a` ile `b`'nin ortak listesini değiştirdi; `c` o listeden bağımsız."],["k","Bugünlük: indeks 0'dan başlar, `-1` sondan; dilim `[baş:son:adım]` ve son hariç; `append`, `insert`, `pop` listeyi değiştirir; `sort` yerinde, `sorted` kopya; `b = a` kopya değildir."]],a.py6=[["k","Metinler (string) de bir dizi gibidir: harflerin sırası. Listede öğrendiğin indeks ve dilim burada da çalışır."],["kod",`kelime = "Python"
print(kelime[0], kelime[-1])
print(kelime[0:3])
print(kelime[::-1])
print(len(kelime))`],["v",[2],"İlk harf `P`, son harf `n`."],["v",[3],"İlk üç harf: `Pyt`. Son indeks yine hariç."],["v",[4],"Tersten: `nohtyP`. Palindrom kontrolünün çekirdeği bu satır."],["calis"],["sen","Yani metin de bir liste mi?","Devam"],["k","Listeden önemli bir farkı var: metin **değiştirilemez**. Bir harfin yerine başka harf koyamazsın."],["kod",`ad = "kedi"
try:
    ad[0] = "K"
except TypeError as h:
    print("Hata:", h)
yeni = "K" + ad[1:]
print(yeni, ad)`],["v",[3],"Bu satır hata verir. `try` ile hatayı yakalayıp mesajını yazdırıyoruz (bu yapıyı 9. derste ayrıntılı göreceğiz)."],["v",[6],"Doğru yol: parçalardan **yeni** bir metin kurmak. `ad` hiç değişmez."],["calis"],["sor","`ad.upper()` çağırınca `ad` değişir mi?",["Evet, büyük harf olur","Hayır, büyük harfli yeni bir metin döner"],1,"Evet. Metin metotları asıl metni değiştiremez; sonucu yeni metin olarak verir. Saklamak istersen `ad = ad.upper()` yazarsın.","Değişmez. Metinler değiştirilemez; `upper` büyük harfli **yeni** bir metin döndürür. Sonucu bir ada atamazsan kaybolur."],["k","Günlük işlerin çoğu birkaç metotla yapılır."],["kod",`girdi = "   Merhaba Dünya   "
temiz = girdi.strip()
print("[" + temiz + "]")
print(temiz.lower())
print(temiz.upper())
print(temiz.replace("Dünya", "Python"))
print("Dünya" in temiz, "dünya" in temiz)`],["v",[2],"`strip` baştaki ve sondaki boşlukları atar. Kullanıcı girdisinde ilk yapılacak iş budur."],["v",[4,5],"`lower` küçük, `upper` büyük harfe çevirir."],["v",[6],"`replace(eski, yeni)` geçtiği her yeri değiştirir."],["v",[7],"`in` metnin içinde geçiyor mu diye bakar. Büyük–küçük harfe duyarlıdır: ikincisi `False`."],["calis"],["sen","Bir cümleyi kelimelere nasıl ayırırım?","Devam"],["k","`split` metni parçalara bölüp **liste** verir; `join` ise listeyi tek metinde birleştirir. Biri ötekinin tersidir."],["kod",`cumle = "bugün hava çok güzel"
kelimeler = cumle.split()
print(kelimeler)
print(len(kelimeler))
print("-".join(kelimeler))
tarih = "2026-12-21"
yil, ay, gun = tarih.split("-")
print(gun, ay, yil)`],["v",[2],"Ayraç verilmezse boşluklardan böler (art arda birkaç boşluk da tek sayılır)."],["v",[5],'`join` ayraç metninin metodudur: `"-".join(liste)` elemanların arasına `-` koyar.'],["v",[7],"Ayraç verilebilir. Üç parça çıktığı için üç ada tek satırda dağıtılır."],["calis"],["sor",'`" ".join(["a", 1, "b"])` çalışır mı?',["Evet: a 1 b","Hayır, TypeError"],1,"Evet. `join` yalnızca metinleri birleştirir; içinde sayı varsa hata verir. Önce `str()` ile çevirmek gerekir.","Çalışmaz: TypeError. `join` elemanların hepsinin metin olmasını ister; 1 bir sayı."],["k","Metni harf harf gezmek için `for` kullanılır. Bir harfin sesli olup olmadığını `in` ile sorabilirsin."],["kod",`metin = "Programlama"
sesli = 0
for harf in metin.lower():
    if harf in "aeıioöuü":
        sesli += 1
print(sesli)`],["v",[3],"`lower` önce çağrılır ki büyük `P` gibi harfler de aynı biçimde karşılaştırılsın."],["v",[4],"Harf, sesli harflerin oluşturduğu metnin içinde geçiyorsa sayılır."],["calis"],["sor",'`lower()` yazılmasaydı "Ali" için sesli sayısı kaç çıkardı?',["2","1","3"],1,"Evet. Büyük `A`, küçük harflerden oluşan listede yok; yalnızca `i` sayılır.",'1 çıkardı. `A` büyük harf ve `"aeıioöuü"` içinde geçmiyor; yalnızca `i` sayılır.'],["k","Bugünlük: metin harf dizisidir, indeks ve dilim çalışır; değiştirilemez, metotlar yeni metin döndürür; `strip`, `lower`, `replace`, `in`; `split` böler, `join` birleştirir."]],a.py7=[["k","Listede bir değere sırasıyla ulaşırsın. Bazen sıra değil **ad** önemlidir: bir öğrencinin notu, bir ürünün fiyatı. Bunun için **sözlük** (dict) var."],["kod",`fiyat = {"elma": 12, "armut": 15}
print(fiyat["elma"])
fiyat["kiraz"] = 40
fiyat["elma"] = 14
print(fiyat)
print(len(fiyat))`],["v",[1],"Süslü parantez, `anahtar: değer` çiftleri. Anahtarlar benzersizdir."],["v",[2],"Değere anahtarla ulaşılır: 12."],["v",[3],"Olmayan bir anahtara atama yapmak yeni çift **ekler**."],["v",[4],"Var olan anahtara atama değeri **günceller**; ikinci bir `elma` oluşmaz."],["calis"],["sor",'`fiyat["muz"]` ne yapar?',["None döner","KeyError hatası verir","0 döner"],1,"Evet. Sözlükte olmayan anahtarı köşeli parantezle istemek hata verir.","KeyError hatası verir. Köşeli parantez, anahtarın kesin var olduğunu varsayar."],["k","Anahtar olmayabilirse `get` kullanılır: anahtar yoksa hata yerine senin verdiğin yedek değeri döndürür."],["kod",`stok = {"kalem": 5}
print(stok.get("kalem", 0))
print(stok.get("silgi", 0))
print("silgi" in stok)
for urun, adet in {"a": 1, "b": 2}.items():
    print(urun, adet)`],["v",[3],"`silgi` yok; hata yerine 0 döner."],["v",[4],"`in` sözlükte **anahtarlara** bakar."],["v",[5,6],"`items()` anahtar–değer çiftlerini verir; döngüde iki ada dağıtılır."],["calis"],["sen","Bir metindeki kelimeleri nasıl sayarım?","Devam"],["k","Bu, sözlüğün en klasik işi: **sayma kalıbı**. Her kelime için sayacı `get(kelime, 0) + 1` yaparsın."],["kod",`metin = "bir iki bir üç iki bir"
sayac = {}
for k in metin.split():
    sayac[k] = sayac.get(k, 0) + 1
print(sayac)
en_cok = max(sayac, key=sayac.get)
print(en_cok, sayac[en_cok])`],["v",[2],"Boş sözlükle başlarız."],["v",[4],"Kelime ilk kez görülüyorsa `get` 0 verir, 1 yazılır; sonra her görülüşte bir artar."],["v",[6],"`max` sözlükte anahtarlar arasında arar; `key=sayac.get` “değere göre karşılaştır” demektir."],["calis"],["sor","4. satır `sayac[k] = sayac[k] + 1` olsaydı ne olurdu?",["Aynı sonuç","İlk kelimede KeyError"],1,"Evet. İlk görülen kelime sözlükte henüz yok; köşeli parantezle okumak hata verir.",'İlk kelimede KeyError olurdu. `sayac` boşken `sayac["bir"]` okunamaz; `get(k, 0)` bu yüzden kullanılır.'],["k","Gruplamak için de benzer bir kalıp var: `setdefault(anahtar, [])` anahtar yoksa boş liste koyar ve o listeyi verir."],["kod",`isimler = ["Ali", "Ayşe", "Berk", "Can", "Bora"]
gruplar = {}
for ad in isimler:
    gruplar.setdefault(ad[0], []).append(ad)
print(gruplar)`],["v",[4],"İlk harf anahtar olur. Anahtar ilk kez görülüyorsa boş liste açılır; her durumda ad o listeye eklenir."],["calis"],["sen","Tekrarları atmanın yolu var mı?","Devam"],["k","Son yapı **küme** (set): sırası olmayan, **tekrarsız** elemanlar. Tekrarları atmak ve iki topluluğu karşılaştırmak için birebirdir."],["kod",`a = {"Ali", "Ayşe", "Can"}
b = {"Can", "Deniz", "Ali"}
print(sorted(a & b))
print(sorted(a | b))
print(sorted(a - b))
print(len(set([1, 2, 2, 3, 3, 3])))`],["v",[3],"`&` kesişim: ikisinde de olanlar."],["v",[4],"`|` birleşim: herhangi birinde olanlar, tekrarsız."],["v",[5],"`-` fark: `a`'da olup `b`'de olmayanlar."],["v",[6],"`set` tekrarları atar: 3 farklı değer kalır. Kümelerin sırası olmadığı için yazdırırken `sorted` kullandık."],["calis"],["sor","`{1, 2, 3}[0]` çalışır mı?",["Evet, 1 verir","Hayır, kümelerin indeksi yoktur"],1,"Evet. Kümede sıra yoktur, bu yüzden indeksle erişilemez; `in` ile üyelik sorulur.","Çalışmaz. Kümelerin sırası yoktur, indeks de yoktur. Bir elemanı sormak için `1 in kume` yazılır."],["k","Bugünlük: sözlük anahtarla erişir, `get` yedek değer verir, `items` çiftleri gezer; sayma `get(k, 0) + 1`, gruplama `setdefault`; küme tekrarsızdır ve `&`, `|`, `-` ile karşılaştırılır."]],a.py8=[["k","Çok sık yazdığımız bir kalıp var: boş liste aç, döngüyle gez, her elemanı dönüştürüp ekle. Python bunu tek satırda yazmana izin verir: **liste kavraması**."],["kod",`kareler = []
for x in range(1, 6):
    kareler.append(x * x)
print(kareler)

kareler2 = [x * x for x in range(1, 6)]
print(kareler2)`],["v",[1,2,3],"Bildiğin yol: biriktirici liste ve döngü."],["v",[6],"Aynı iş tek ifadede. Okunuşu: “1'den 5'e her `x` için `x * x`.” Önce ne üretileceği, sonra döngü yazılır."],["calis"],["sen","Bazı elemanları atlamak istersem?","Devam"],["k","Sona bir `if` eklersen yalnızca koşulu geçen elemanlar alınır: **süzme**."],["kod",`sayilar = [3, -1, 8, 0, -5, 6]
pozitif = [s for s in sayilar if s > 0]
print(pozitif)
isaret = ["+" if s > 0 else "-" for s in sayilar if s != 0]
print(isaret)`],["v",[2],"Sondaki `if` süzgeçtir: yalnızca pozitifler girer."],["v",[4],"Baştaki `a if koşul else b` ise süzmez, **dönüştürür**: her eleman için iki değerden birini seçer. Burada ikisi birlikte kullanıldı: 0 atıldı, kalanlar işarete çevrildi."],["calis"],["sor","`[x for x in range(10) if x % 3 == 0]` ne verir?",["[3, 6, 9]","[0, 3, 6, 9]","[0, 1, 2]"],1,"Evet. 0 da 3'e tam bölünür (kalanı 0).","`[0, 3, 6, 9]`. `range(10)` 0'dan başlar ve 0 % 3 == 0 doğrudur."],["k","Aynı fikir sözlüklerde de var: **sözlük kavraması** `{anahtar: değer for ...}`."],["kod",`adlar = ["ada", "linus", "grace"]
uzunluk = {ad: len(ad) for ad in adlar}
print(uzunluk)
ters = {v: k for k, v in {"a": 1, "b": 2}.items()}
print(ters)`],["v",[2],"Her ad anahtar, uzunluğu değer."],["v",[4],"`items` ile gezilip anahtar ve değer yer değiştirildi: sözlüğü ters çevirmenin kısa yolu."],["calis"],["sen","lambda ne işe yarıyor?","Devam"],["k","`lambda` adı olmayan, tek ifadelik küçük bir fonksiyondur. En çok, başka bir fonksiyona “neye göre” bilgisini vermek için kullanılır."],["kod",`kare = lambda x: x * x
print(kare(7))

def kare2(x):
    return x * x
print(kare2(7))`],["v",[1],"`lambda x: x * x` — `x` alır, `x * x` döndürür. `return` yazılmaz; ifadenin sonucu kendiliğinden döner."],["v",[4,5],"Birebir aynı iş `def` ile. Uzun ya da birden çok satırlı işler için `def` daha okunaklıdır."],["calis"],["sen","Peki lambda en çok nerede kullanılıyor?","Devam"],["k","`sorted` ve `max` gibi fonksiyonlara `key=` ile her elemandan karşılaştırılacak değeri çıkaran bir fonksiyon verirsin. Sıralama tabloları böyle yapılır."],["kod",`ogrenciler = [("Ali", 72), ("Ayşe", 95), ("Can", 72), ("Deniz", 88)]
nota_gore = sorted(ogrenciler, key=lambda o: o[1], reverse=True)
print(nota_gore)
tablo = sorted(ogrenciler, key=lambda o: (-o[1], o[0]))
for sira, (ad, puan) in enumerate(tablo, start=1):
    print(sira, ad, puan)
print(max(ogrenciler, key=lambda o: o[1])[0])`],["v",[2],"Her öğrencinin `o[1]`, yani notu karşılaştırılır; `reverse=True` büyükten küçüğe."],["v",[4],"Anahtar bir demet olabilir: önce nota göre (eksi işaretiyle büyükten küçüğe), not eşitse ada göre (alfabetik)."],["v",[5],"`enumerate` her elemanla birlikte sıra numarasını verir; `start=1` 1'den başlatır."],["v",[7],"`max` da `key` alır: en yüksek nota sahip öğrencinin adı."],["calis"],["sor","`sorted(kelimeler, key=len)` neye göre sıralar?",["Alfabeye göre","Kelime uzunluğuna göre","Hata verir"],1,"Evet. `key=len` her kelime için `len(kelime)` hesaplar ve bu sayılara göre sıralar. Fonksiyonun **adı** verilir, çağrılmaz: `len()` değil `len`.","Uzunluğa göre sıralar. `key` her eleman için çağrılacak fonksiyonu ister; `len` verilince kısa kelimeler öne gelir."],["k","Bugünlük: `[ifade for x in liste if koşul]` dönüştürür ve süzer; `{k: v for ...}` sözlük üretir; `lambda` tek ifadelik fonksiyondur; `sorted`, `max` ve `min` `key=` ile neye göre karşılaştıracağını öğrenir."]],a.py9=[["k","Program her zaman düzgün veri almaz: kullanıcı sayı yerine harf yazar, dosya yoktur, bir sayı sıfıra bölünür. Python bu durumlarda **istisna** fırlatır ve program durur. Bugün durmamayı öğreneceğiz."],["kod",`print(int("42") + 1)
try:
    print(int("kırk iki"))
except ValueError:
    print("Bu bir sayı değil")
print("Program devam ediyor")`],["v",[1],"Metin sayıya çevrilebiliyorsa sorun yok: 43."],["v",[2,3],"Riskli satır `try` bloğunun içine konur."],["v",[4,5],"O satır `ValueError` fırlatırsa program durmaz; `except` bloğu çalışır."],["v",[6],"Hata yakalandığı için program kaldığı yerden devam eder."],["calis"],["sor","`try` olmasaydı son satır yazılır mıydı?",["Evet","Hayır, program 3. satırda dururdu"],1,"Evet. Yakalanmayan istisna programı bitirir; altındaki hiçbir satır çalışmaz.","Hayır. Yakalanmayan bir istisna programı o satırda sonlandırır; sonrası hiç çalışmaz."],["k","Farklı hatalar farklı adlar taşır. Hangisini beklediğini yazarsan her birine ayrı tepki verebilirsin."],["kod",`def bol(a, b):
    try:
        return int(a) / int(b)
    except ValueError:
        return "sayı değil"
    except ZeroDivisionError:
        return "sıfıra bölünmez"

print(bol("10", "4"))
print(bol("10", "x"))
print(bol("10", "0"))`],["v",[4,5],"Çevirme başarısız olursa `ValueError`."],["v",[6,7],"Bölen 0 ise `ZeroDivisionError`. Python yukarıdan aşağı ilk uyan `except`'i seçer."],["calis"],["sor","Neden yalnızca `except:` (adsız) yazıp her şeyi yakalamak kötü bir fikir?",["Daha yavaş çalışır","Beklemediğin hataları da gizler","Python buna izin vermez"],1,"Evet. Yazım hatası gibi gerçek bir hatan da sessizce yutulur ve bulması zorlaşır. Beklediğin istisnayı adıyla yakala.","Beklemediğin hataları da gizler. Adsız `except` bir yazım hatasını bile yutar; programın yanlış çalışır ama nedenini göremezsin."],["k","`try` bloğunun iki yardımcısı daha var: `else` hata **olmazsa**, `finally` **her durumda** çalışır."],["kod",`for girdi in ["8", "sekiz"]:
    try:
        sayi = int(girdi)
    except ValueError:
        print(girdi, "-> hatalı")
    else:
        print(girdi, "-> karesi", sayi * sayi)
    finally:
        print("  denetlendi")`],["v",[6,7],"`else` yalnızca `try` hatasız biterse çalışır. Asıl işi buraya koymak, `try` bloğunu yalnızca riskli satırla sınırlı tutar."],["v",[8,9],"`finally` hata olsa da olmasa da çalışır: dosya kapatmak gibi temizlik işleri buraya yazılır."],["calis"],["sen","Ben de hata fırlatabilir miyim?","Devam"],["k","Evet: `raise`. Fonksiyonun kabul edemeyeceği bir değer geldiğinde sessizce yanlış sonuç döndürmek yerine açıkça hata fırlatırsın."],["kod",`def yas_dogrula(yas):
    if not isinstance(yas, int):
        raise TypeError("yaş tam sayı olmalı")
    if yas < 0 or yas > 150:
        raise ValueError(f"geçersiz yaş: {yas}")
    return yas

for deger in [30, -4, "on"]:
    try:
        print("tamam:", yas_dogrula(deger))
    except (TypeError, ValueError) as h:
        print(type(h).__name__, "-", h)`],["v",[2,3],"`isinstance` tipi denetler; tam sayı değilse `TypeError` fırlatılır."],["v",[4,5],"Değer aralık dışındaysa `ValueError`. Mesaj, neyin yanlış olduğunu söylemeli."],["v",[11],"Birden çok istisna bir demetle birlikte yakalanabilir. `as h` hata nesnesine ad verir."],["v",[12],"`type(h).__name__` hatanın adını, `h` ise mesajını verir."],["calis"],["sor","Python'da yaygın “EAFP” yaklaşımı ne der?",["Önce her şeyi kontrol et, sonra yap","Önce dene, olmazsa hatayı yakala"],1,"Evet: “İzin istemektense özür dilemek kolaydır.” Örneğin anahtar var mı diye bakmak yerine doğrudan okuyup `KeyError` yakalanır.","Önce dene, olmazsa yakala. Python'da `try` ucuzdur; olası her durumu önceden denetlemek yerine işi yapıp beklenen istisnayı yakalamak daha yaygındır."],["k","Bugünlük: riskli satır `try`'a; beklediğin istisna adıyla `except`'e; `else` başarıda, `finally` her durumda çalışır; kabul edemediğin değerde `raise`."]],a.py10=[["k","Son derste öğrendiklerini birleştirip gerçek bir program yazacağız: satır satır komut okuyan, durumunu hatırlayan ve düzgün rapor basan bir yapılacaklar listesi."],["kod",`import sys

for satir in sys.stdin:
    satir = satir.strip()
    if not satir:
        continue
    print("okundu:", satir)`],["v",[1],"`sys` modülü programın dış dünyayla bağlantısını verir."],["v",[3],"`sys.stdin` girdinin tamamıdır. Üzerinde `for` dönünce her turda bir **satır** gelir, girdi bitince döngü biter."],["v",[4,5,6],"Satır sonu `strip` ile atılır; boş satırlar atlanır."],["calis",`merhaba

dünya`],["sor","`strip()` yazılmasaydı ne değişirdi?",["Hiçbir şey","Her satırın sonunda \\n kalırdı","Program hata verirdi"],1,'Evet. Okunan her satır `\\n` ile biter; `strip` yazılmazsa karşılaştırmalar (`== "bitir"` gibi) tutmaz.','Her satırın sonunda `\\n` kalırdı. Bu görünmez karakter yüzünden `satir == "bitir"` gibi karşılaştırmalar hep yanlış çıkar.'],["k","İkinci adım: satırı **komut** ve **argüman** diye ayırmak. `split(maxsplit=1)` ilk boşluktan böler; görev metnindeki diğer boşluklar korunur."],["kod",`def ayristir(satir):
    parcalar = satir.split(maxsplit=1)
    komut = parcalar[0].lower()
    arguman = parcalar[1] if len(parcalar) > 1 else ""
    return komut, arguman

print(ayristir("ekle Süt al"))
print(ayristir("LISTE"))`],["v",[2],'En fazla bir kez böler: `["ekle", "Süt al"]`.'],["v",[3],"Komut küçük harfe çevrilir; kullanıcı `LISTE` de yazsa çalışsın."],["v",[4],"Argüman yoksa boş metin. Bu satır olmasaydı `parcalar[1]` IndexError verirdi."],["calis"],["sen","Komutları ayırdık, şimdi ne yapacağız?","Devam"],["k","Şimdi program **durum** tutacak: görevler bir listede yaşayacak, her komut o listeyi değiştirecek ya da okuyacak. Hatalı komutlar programı çökertmeyecek."],["kod",`import sys

gorevler = []
for satir in sys.stdin:
    satir = satir.strip()
    if not satir:
        continue
    komut, _, arguman = satir.partition(" ")
    if komut == "ekle":
        gorevler.append({"ad": arguman, "bitti": False})
    elif komut == "bitir":
        try:
            gorevler[int(arguman) - 1]["bitti"] = True
        except (ValueError, IndexError):
            print("Geçersiz numara:", arguman)
    elif komut == "liste":
        for no, g in enumerate(gorevler, start=1):
            isaret = "x" if g["bitti"] else " "
            print(f"{no:>2}. [{isaret}] {g['ad']}")
    else:
        print("Bilinmeyen komut:", komut)`],["v",[3],"Durum: her görev bir sözlük, hepsi bir listede."],["v",[8],'`partition(" ")` ilk boşluktan üçe böler: komut, boşluk, kalan. Boşluk yoksa kalan boş metin olur.'],["v",[12,13,14,15],"Kullanıcı numara yerine harf (ValueError) ya da olmayan bir numara (IndexError) yazabilir. İkisi de yakalanır, program devam eder."],["v",[17,18,19],"`enumerate(start=1)` 1'den numaralar. `{no:>2}` numarayı 2 karakterlik alana sağa yaslar; liste uzayınca hizalar bozulmaz."],["calis",`ekle Süt al
ekle Rapor yaz
bitir 1
bitir 7
sil 2
liste`],["sor","`bitir 1` neden 0 numaralı görevi işaretliyor?",["Kullanıcı 1'den sayar, liste 0'dan","Hata; 1 numaralı görevi işaretlemeli"],0,"Evet. Kullanıcıya 1'den başlayan numaralar gösterdik; listeye erişirken 1 çıkarmamız gerekir.","Kullanıcı 1'den sayar, liste indeksi 0'dan başlar. Ekranda gösterilen numarayla listedeki yer arasında bu bir farkı her zaman sen kapatırsın."],["k","Son dokunuş: biçimli bir özet. f-string'in biçim kısmı sayıları hizalar ve ondalık basamağı sınırlar."],["kod",`notlar = {"Ada": 91.5, "Linus": 78, "Grace": 84.6}
print(f"{'Ad':<8}{'Not':>7}")
for ad, n in sorted(notlar.items(), key=lambda x: -x[1]):
    print(f"{ad:<8}{n:>7.1f}")
ort = sum(notlar.values()) / len(notlar)
print(f"{'Ort.':<8}{ort:>7.2f}")`],["v",[2],"`<8` 8 karakterlik alana sola, `>7` 7 karakterlik alana sağa yaslar."],["v",[4],"`.1f` virgülden sonra tek basamak. Sayılar sağa yaslanınca ondalık noktaları alt alta gelir."],["calis"],["k","Tebrikler, Python'un temel yolunu bitirdin. Bugün birleştirdiklerin: `sys.stdin` ile satır satır okuma, `split`/`partition` ile ayrıştırma, liste ve sözlükle durum, `try` ile sağlamlık, f-string ile düzenli çıktı."]],a.p1=[["k","Hoş geldin. JavaScript'te ilk işimiz ekrana bir şey yazdırmak."],["kod",'console.log("Merhaba!");'],["v",[1],"`console.log` parantezin içindekini yazar. Metinler **tırnak** arasına girer. Sondaki noktalı virgül “bu komut bitti” demek."],["calis"],["k","Şimdi **değişken**: bir değere ad vermek. JavaScript'te bunun için iki sözcük var. Önce `const`."],["kod",`const isim = "Deniz";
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
console.log(pozitifler);`],["v",[2],"`[]` boş dizidir. Döngüden **önce** hazırlanır."],["v",[5],"Koşulu geçen eleman yeni dizinin sonuna eklenir. Asıl dizi `sayilar` hiç değişmez."],["calis"],["sor","Sonuçta 0 neden yok?",["0 pozitif değil; `s > 0` yanlış","`push` sıfırı eklemez","Döngü son elemana gelmeden biter"],0,"Evet. 0, 0'dan büyük değildir. Sıfırı da isteseydin koşulu `s >= 0` yazardın.","Çünkü `0 > 0` yanlıştır. `push` her değeri ekler ve döngü son elemana kadar gider; elenmesinin tek sebebi koşul."],["k","Bugünlük: dizi sıralı bir değer listesidir, numaralar 0'dan başlar, `length` uzunluğu verir, `push` ve `pop` sondan ekler ve alır, `for...of` hepsini gezer."]],a.p6=[["k","Dizi değerleri **sırayla** tutar. Bir kişinin adı, yaşı ve şehri gibi birbirine ait ama farklı anlamdaki değerler için **nesne** kullanılır: her değerin bir adı (anahtarı) vardır."],["kod",`const kisi = { ad: "Ada", yas: 36, sehir: "Londra" };
console.log(kisi.ad);
console.log(kisi["yas"]);
kisi.yas = 37;
kisi.meslek = "matematikçi";
console.log(kisi);`],["v",[1],"Süslü parantez, `anahtar: değer` çiftleri, aralarında virgül."],["v",[2,3],'Değere iki yoldan ulaşılır: nokta (`kisi.ad`) ya da köşeli parantez (`kisi["yas"]`).'],["v",[4],"Var olan anahtara atama değeri **günceller**."],["v",[5],"Olmayan bir anahtara atama yeni bir çift **ekler**."],["calis"],["sor","`kisi.telefon` ne verir?",["Hata","undefined","null"],1,"Evet. Nesnede olmayan anahtar hata vermez, `undefined` döner. Yazım hatalarını bu yüzden geç fark edersin.","`undefined` verir. JavaScript olmayan anahtarda durmaz; yalnızca “tanımlı değil” der."],["k","Köşeli parantez, anahtarın adı bir **değişkende** tutulduğunda zorunludur. Nokta, yazdığın kelimeyi harfi harfine anahtar sanır."],["kod",`const stok = { elma: 3, armut: 0 };
const urun = "elma";
console.log(stok[urun]);
console.log(stok.urun);
for (const ad of Object.keys(stok)) {
  console.log(ad, stok[ad]);
}`],["v",[3],'`stok[urun]` önce `urun` değişkenini okur ("elma"), sonra o anahtara bakar: 3.'],["v",[4],'`stok.urun` ise `"urun"` adında bir anahtar arar; yok, `undefined`.'],["v",[5,6],"`Object.keys` anahtarları dizi olarak verir. Döngüde her anahtarın değerine köşeli parantezle ulaşılır."],["calis"],["sen","Bir metindeki harfleri nasıl sayarım?","Devam"],["k","Nesneyi sayaç olarak kullanırsın: anahtar harf, değer kaç kez geçtiği. Anahtar henüz yoksa 0'dan başlatmak için `|| 0` yazılır."],["kod",`function frekans(metin) {
  const sayac = {};
  for (const h of metin) {
    sayac[h] = (sayac[h] || 0) + 1;
  }
  return sayac;
}
console.log(frekans("kayak"));`],["v",[2],"Boş nesneyle başlarız."],["v",[4],"İlk görülüşte `sayac[h]` `undefined` olur; `undefined || 0` 0 verir. Sonra bir eklenir."],["calis"],["sor","4. satır `sayac[h] = sayac[h] + 1` olsaydı ilk harf için ne yazılırdı?",["1","NaN","Hata"],1,"Evet. `undefined + 1` sayı değildir: `NaN`. Sonraki bütün eklemeler de `NaN` kalır.","`NaN` yazılırdı. `undefined` ile bir sayı toplanınca “sayı değil” çıkar ve bu değer bir daha düzelmez."],["k","Son ve en önemli fikir: nesneler **referansla** tutulur. `b = a` yazmak kopya üretmez; iki ad aynı nesneyi gösterir."],["kod",`const a = { puan: 10 };
const b = a;
const c = { ...a };
b.puan = 99;
console.log(a.puan, b.puan, c.puan);
const d = { ...a, puan: 0, seviye: 2 };
console.log(d);`],["v",[2],"`b`, `a`'nın gösterdiği **aynı** nesneyi gösterir."],["v",[3],"Yayma (`...`) bütün çiftleri **yeni** bir nesneye kopyalar."],["v",[4,5],"`b` üzerinden değişiklik `a`'da da görünür: 99 99 10."],["v",[6],"Yaymadan sonra yazılan çiftler kopyanın değerlerini ezer ya da yeni anahtar ekler."],["calis"],["sor","`const` ile tanımlanan bir nesnenin içi neden değiştirilebiliyor?",["const yalnızca adın başka nesneye bağlanmasını engeller","const nesnelerde çalışmaz","Bu bir hatadır"],0,"Evet. `kisi = {}` hata verir, ama `kisi.yas = 37` serbesttir. `const` adı sabitler, nesnenin içini değil.","`const`, adın başka bir nesneye bağlanmasını engeller; nesnenin içeriğini dondurmaz. `a = {}` hata verirdi, `a.puan = 5` vermez."],["k","Bugünlük: nesne `anahtar: değer` çiftleridir; nokta ve köşeli parantez; anahtar değişkendeyse köşeli parantez; `Object.keys` ile gezme; sayaç için `(x || 0) + 1`; `b = a` kopya değil, `{ ...a }` kopyadır."]],a.p7=[["k","Diziyle yaptığın işlerin çoğu üç kalıptan biridir: her elemanı **dönüştürmek**, bazılarını **seçmek**, hepsini tek bir değere **indirgemek**. Her birinin hazır bir metodu var."],["kod",`const sayilar = [1, 2, 3, 4];
const kareler = [];
for (const s of sayilar) {
  kareler.push(s * s);
}
console.log(kareler);
console.log(sayilar.map(s => s * s));`],["v",[2,3,4,5],"Bildiğin yol: boş dizi, döngü, `push`."],["v",[7],"`map` aynı işi tek satırda yapar: her eleman için verdiğin fonksiyonu çağırır ve dönen değerlerden **yeni** bir dizi kurar."],["calis"],["k","`s => s * s` bir **ok fonksiyonu**dur: `s` alır, `s * s` döndürür. Tek ifadeli ok fonksiyonunda `return` yazılmaz."],["sor","`map` sonrası `sayilar` dizisi değişir mi?",["Evet, kareler olur","Hayır, yeni bir dizi döner"],1,"Evet. `map`, `filter` ve `reduce` asıl diziyi değiştirmez; sonucu yeni değer olarak verir.","Değişmez. `map` yeni bir dizi döndürür; asıl dizi olduğu gibi kalır. Sonucu saklamak istiyorsan bir değişkene atarsın."],["k","`filter` fonksiyonun `true` döndürdüğü elemanları **tutar**, ötekileri atar."],["kod",`const kisiler = [
  { ad: "Ada", yas: 17 },
  { ad: "Can", yas: 22 },
  { ad: "Ece", yas: 30 }
];
const yetiskin = kisiler.filter(k => k.yas >= 18);
console.log(yetiskin.length);
console.log(yetiskin.map(k => k.ad));`],["v",[1,2,3,4,5],"Gerçek uygulamalarda veri hep böyle gelir: nesnelerden oluşan bir dizi."],["v",[6],"Koşul doğruysa eleman kalır. Sonuç iki nesneli yeni bir dizi."],["v",[8],'Ardından `map` ile her nesneden yalnızca adı alıyoruz: `["Can", "Ece"]`.'],["calis"],["sen","reduce'u hiç anlayamadım.","Devam"],["k","`reduce` bir **biriktiriciyle** çalışır, tıpkı döngüdeki `toplam = 0` gibi. Her elemanda biriktiricinin yeni değerini döndürürsün; en sonda biriktirici sonuç olur."],["kod",`const fiyatlar = [20, 45, 300];
const toplam = fiyatlar.reduce((acc, f) => acc + f, 0);
console.log(toplam);
const enBuyuk = fiyatlar.reduce((acc, f) => (f > acc ? f : acc), fiyatlar[0]);
console.log(enBuyuk);`],["v",[2],"Sondaki `0` biriktiricinin başlangıç değeridir. Turlar: acc = 0 → 20 → 65 → 365."],["v",[4],"Aynı kalıpla en büyük bulunur: her turda büyük olan biriktiricide kalır. Başlangıç değeri ilk eleman."],["calis"],["sor","`[].reduce((a, b) => a + b)` (başlangıç değeri yok) ne yapar?",["0 döner","Hata verir","undefined döner"],1,"Evet. Boş dizide başlangıç değeri yoksa `reduce` hata fırlatır. Başlangıç değerini her zaman yaz.","Hata verir. Başlangıç değeri verilmezse `reduce` ilk elemanı kullanır; boş dizide ilk eleman olmadığı için TypeError fırlatır."],["k","Asıl güç **zincirleme**de: her metot yeni bir dizi döndürdüğü için arka arkaya yazılır ve yukarıdan aşağı bir tarif gibi okunur."],["kod",`const siparisler = [
  { urun: "kalem", tutar: 20, odendi: true },
  { urun: "defter", tutar: 45, odendi: false },
  { urun: "çanta", tutar: 300, odendi: true }
];
const odenen = siparisler
  .filter(s => s.odendi)
  .map(s => s.tutar)
  .reduce((acc, t) => acc + t, 0);
console.log(odenen);`],["v",[7],"Ödenmiş siparişleri seç: kalem ve çanta."],["v",[8],"Her siparişi tutarına dönüştür: `[20, 300]`."],["v",[9],"Topla: 320."],["calis"],["sor","`.map` ile `.filter` sırasını değiştirsem (`map(s => s.tutar).filter(s => s.odendi)`) ne olur?",["Aynı sonuç","Sonuç 0 olur"],1,"Evet. `map` sonrası elimizde yalnızca sayılar kalır; sayıların `odendi` özelliği yoktur (`undefined`), filtre hepsini atar.","0 olur. `map`'ten sonra dizide yalnızca sayılar var; `20.odendi` `undefined`'dır ve filtre her elemanı atar. Sıra, hangi bilginin elinde kaldığını belirler."],["k","Bugünlük: `map` dönüştürür, `filter` seçer, `reduce` biriktirir; üçü de yeni değer döndürür ve asıl diziyi değiştirmez; zincirde her adımın elinde ne kaldığını düşün."]],a.p8=[["k","Bugün iki şey öğreneceğiz: metinlerle çalışmanın araçları ve daha önemlisi, bir problemi küçük adımlara bölmek."],["kod",`const s = "  Merhaba Dünya  ";
console.log("[" + s.trim() + "]");
console.log(s.trim().toLowerCase());
console.log(s.includes("Dünya"));
console.log(s.trim().length);
console.log(s.trim()[0], s.trim().at(-1));`],["v",[2],"`trim` baştaki ve sondaki boşlukları atar."],["v",[3],"`toLowerCase` küçük harfe çevirir. Metotlar zincirlenebilir: önce kırp, sonra küçült."],["v",[4],"`includes` metnin içinde geçiyor mu diye bakar."],["v",[6],"Harflere indeksle ulaşılır; `at(-1)` sondan birinci harfi verir."],["calis"],["sor","`s.toUpperCase()` çağrısı `s`'yi değiştirir mi?",["Evet","Hayır, yeni metin döndürür"],1,"Evet. JavaScript'te metinler değiştirilemez; bütün metin metotları yeni metin döndürür.","Değiştirmez. Metinler değiştirilemez; `toUpperCase` büyük harfli yeni bir metin verir, `s` olduğu gibi kalır."],["k","`split` metni diziye böler, `join` diziyi metne birleştirir. Bu ikisi arasında dizi metotlarının hepsi kullanılabilir."],["kod",`const cumle = "bugün   hava çok güzel";
const kelimeler = cumle.split(/\\s+/);
console.log(kelimeler.length);
const basHarf = kelimeler.map(k => k[0].toUpperCase() + k.slice(1));
console.log(basHarf.join(" "));
console.log("kayak".split("").reverse().join(""));`],["v",[2],'`/\\s+/` “bir veya daha fazla boşluk” demektir; art arda üç boşluk boş kelime üretmez. `split(" ")` yazsaydık boş metinler çıkardı.'],["v",[4],"Her kelimenin ilk harfi büyütülür, `slice(1)` kalanını ekler."],["v",[6],"Ters çevirmenin JavaScript yolu: harflere böl, diziyi ters çevir, yeniden birleştir."],["calis"],["sen","Bir problemi adımlara nasıl bölerim?","Devam"],["k","Dört soru: Ne girer, ne çıkar? Girdiyi hangi parçalara bölerim? Bildiğim hangi kalıp işe yarar (sayaç, en büyük, süzme)? **Uç durumlar** neler: boş metin, büyük harf, fazla boşluk?"],["k","Örnek: “Bir cümle palindrom mu?” Girdi metin, çıktı `true`/`false`. Adımlar: küçült, harf olmayanları at, ters çevir, karşılaştır."],["kod",`function palindromMu(metin) {
  const temiz = metin
    .toLowerCase()
    .split("")
    .filter(h => h !== " " && h !== ",")
    .join("");
  const ters = temiz.split("").reverse().join("");
  return temiz.length > 0 && temiz === ters;
}
console.log(palindromMu("Kayak"));
console.log(palindromMu("Ey Edip, Adana'da pide ye"));
console.log(palindromMu("kod"));
console.log(palindromMu(""));`],["v",[3],"Büyük–küçük harf farkı karşılaştırmayı bozmasın diye önce küçültülür."],["v",[4,5,6],"Harflere bölünür, boşluk ve virgül atılır, yeniden birleştirilir."],["v",[8],"Uç durum: boş metin palindrom sayılmasın diye uzunluk da denetlenir."],["calis"],["sor","İkinci cümle neden `false` çıktı?",["Kesme işareti (') temizlenmedi","Cümle palindrom değil","toLowerCase Türkçe harfleri bozdu"],0,"Evet. `'` filtrede atılmadığı için ters metinde farklı yere düşüyor. Uç durumları denemek böyle hataları ortaya çıkarır.","Kesme işareti (') temizlenmediği için. Filtre yalnızca boşluk ve virgülü atıyor; düzeltmek için harf olmayan her şeyi atmak gerekir. İşte uç durum denemenin değeri."],["k","Bugünlük: `trim`, `toLowerCase`, `includes`, `slice`; `split` ile diziye, `join` ile metne; metinler değiştirilemez. Problemi girdi–çıktı, parçalar, bilinen kalıp ve uç durumlar diye dörde böl."]],a.p9=[["k","Hata, programcının düşmanı değil, en dürüst geri bildirimidir. Bugün hata mesajını okumayı, hatayı yakalamayı ve hatalı kodu sistemli biçimde düzeltmeyi öğreneceğiz."],["kod",`try {
  const kisi = null;
  console.log(kisi.ad);
} catch (hata) {
  console.log(hata.name);
  console.log(hata.message);
}
console.log("program devam ediyor");`],["v",[1,3],"Hata verebilecek satır `try` bloğuna konur. `null` bir nesnenin özelliği okunamaz."],["v",[4],"Hata olursa program durmaz; `catch` bloğu çalışır ve hata nesnesini `hata` adıyla alır."],["v",[5,6],"`name` hatanın türünü (`TypeError`), `message` ne olduğunu söyler. Mesaj genellikle sorunun yerini tarif eder: “null'un `ad` özelliği okunamıyor.”"],["calis"],["sor","Hata mesajını okurken ilk neye bakmalısın?",["Hatanın türüne ve hangi değerin sorun çıkardığına","Sadece satır numarasına","Hiçbir şeye; kodu baştan yaz"],0,"Evet. Tür ve mesaj, “ne oldu?” sorusunu cevaplar; satır numarası “nerede?” sorusunu.","Türüne ve mesajına. `TypeError: Cannot read properties of null` mesajı “bir değer beklediğin yerde null var” der; satır numarası ise nerede olduğunu."],["k","Kendi fonksiyonun kabul edemeyeceği bir değer alırsa sessizce yanlış sonuç döndürmek yerine `throw` ile hata fırlatır."],["kod",`function guvenliBol(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("İki sayı gerekli");
  }
  if (b === 0) {
    throw new RangeError("Sıfıra bölünemez");
  }
  return a / b;
}
for (const [a, b] of [[10, 4], [1, 0], ["3", 1]]) {
  try {
    console.log(guvenliBol(a, b));
  } catch (h) {
    console.log(h.name + ": " + h.message);
  }
}`],["v",[2,3],"Tip denetimi: sayı değilse `TypeError`."],["v",[5,6],"JavaScript'te `1 / 0` hata vermez, `Infinity` döner. Bunu istemediğimiz için kendimiz hata fırlatıyoruz."],["v",[10,11,12,13,14,15],"Her çağrı ayrı `try` içinde: bir çağrının hatası diğerlerini durdurmaz."],["calis"],["sen","Hata olsa da olmasa da çalışan bir şey var mı?","Devam"],["k","`finally` hata olsa da olmasa da çalışır. Yükleniyor göstergesini kapatmak, bağlantıyı kapatmak gibi temizlik işleri oraya yazılır."],["kod",`function jsonOku(metin) {
  try {
    return JSON.parse(metin);
  } catch {
    return null;
  } finally {
    console.log("denendi:", metin);
  }
}
console.log(jsonOku('{"a": 1}'));
console.log(jsonOku("{bozuk"));`],["v",[3],"`JSON.parse` geçersiz metinde `SyntaxError` fırlatır."],["v",[4,5],"Hata nesnesine ihtiyacın yoksa `catch` parantezsiz yazılabilir."],["v",[6,7],"`return` olsa bile `finally` önce çalışır; bu yüzden “denendi” satırı sonuçtan **önce** yazılır."],["calis"],["sen","Hata vermeyen ama yanlış sonuç veren kodu nasıl düzeltirim?","Devam"],["k","En zor hatalar bunlardır. Yöntem: 1) hatayı **küçük bir girdiyle** tekrarla, 2) beklenen sonucu elle hesapla, 3) ara değerleri `console.log` ile yazdırıp beklentinden ilk saptığı yeri bul, 4) yalnızca orayı düzelt."],["kod",`function ortalama(dizi) {
  let toplam = 0;
  for (let i = 1; i < dizi.length; i++) {
    toplam += dizi[i];
    console.log("i =", i, "toplam =", toplam);
  }
  return toplam / dizi.length;
}
console.log(ortalama([2, 4, 6]));`],["v",[9],"Küçük bir girdi: beklenen ortalama 4."],["v",[5],"Ara değerleri yazdırıyoruz. Çıktıda toplamın 4'ten başladığını göreceksin: ilk eleman hiç eklenmemiş."],["calis"],["sor","Hata hangi satırda ve düzeltme ne?",["3. satır: `let i = 0` olmalı","7. satır: `dizi.length - 1` olmalı","2. satır: `toplam = 1` olmalı"],0,"Evet. Döngü 1'den başladığı için `dizi[0]` atlanıyor. Düzeltince toplam 12, ortalama 4 olur.","3. satır. İndeksler 0'dan başlar; `i = 1` ilk elemanı atlar. Ara çıktıda toplamın 4'ten başlaması bunu gösteriyordu."],["k","Bugünlük: riskli kod `try`'a, hata `catch`'e; `name` ve `message`'ı oku; kabul edemediğin girdide `throw`; temizlik `finally`'de. Yanlış sonuçta: küçük girdi, elle beklenti, ara çıktı, tek düzeltme."]],a.p10=[["k","Bazı işler zaman alır: sunucudan veri gelmesi, bir zamanlayıcı. JavaScript bunları **beklemeden** başlatır ve sonraki satıra geçer. Önce bu davranışı görelim."],["kod",`console.log("1: başla");
setTimeout(() => console.log("3: zamanlayıcı"), 0);
console.log("2: bitir");`],["v",[2],"`setTimeout` verilen fonksiyonu **sonra** çalıştırmak üzere sıraya koyar. Süre 0 olsa bile sıranın sonuna eklenir."],["v",[3],"JavaScript beklemez; bu satır zamanlayıcıdan önce çalışır."],["calis"],["sor","Çıktının sırası neden 1, 2, 3?",["setTimeout 0 ms'de bile hemen çalışmaz","console.log yavaştır","Rastgele bir sıradır"],0,"Evet. Zamanlanan iş, o anki kodun tamamı bittikten sonra **olay döngüsü** tarafından çalıştırılır.","Çünkü zamanlanan fonksiyon, o anda çalışan kodun hepsi bittikten sonra sıraya girer. Buna olay döngüsü (event loop) denir; sıra her zaman aynıdır."],["k","Zaman alan bir işin sonucunu taşımanın modern yolu **Promise**'tir: “ileride bir değer vereceğim” sözü. Söz ya yerine getirilir (`resolve`) ya da bozulur (`reject`)."],["kod",`function bekle(ms, deger) {
  return new Promise(resolve => {
    setTimeout(() => resolve(deger), ms);
  });
}
bekle(20, "veri geldi").then(sonuc => {
  console.log(sonuc);
});
console.log("istek gönderildi");`],["v",[2,3],"Promise kurulurken `resolve` fonksiyonu verilir. 20 ms sonra `resolve(deger)` çağrılır ve söz yerine gelir."],["v",[6,7,8],"`then` sonucu bekler: söz yerine gelince verdiğin fonksiyon sonuçla çağrılır."],["v",[9],"Bu satır beklemez; önce o yazılır."],["calis"],["sen","then'ler iç içe girince okumak zorlaşıyor.","Devam"],["k","Bu yüzden `async` / `await` var. `async` bir fonksiyonun içinde `await` sözü yerine gelene kadar **o fonksiyonu** bekletir; kod yukarıdan aşağı, sıradan kod gibi okunur."],["kod",`function kullaniciGetir(id) {
  return new Promise(resolve => {
    setTimeout(() => resolve({ id, ad: "Deniz" }), 20);
  });
}
async function main() {
  console.log("yükleniyor...");
  const k = await kullaniciGetir(7);
  console.log("geldi:", k.ad);
  return k.id;
}
main().then(id => console.log("bitti, id =", id));`],["v",[6],"`async` fonksiyon her zaman bir Promise döndürür."],["v",[8],"`await` sözü bekler ve sonucu doğrudan verir; `then` yazmaya gerek kalmaz."],["v",[12],"`main` bir Promise döndürdüğü için dışarıdan `then` ile sonucunu alabiliriz."],["calis"],["sor","`await` yazmayı unutursam `k.ad` ne verir?",["Deniz","undefined","Hata vermeden bekler"],1,"Evet. `await` olmadan `k` nesnenin kendisi değil, henüz bekleyen bir Promise olur; Promise'in `ad` özelliği yoktur.","`undefined` verir. `await` olmadan `k` bir Promise'tir, kullanıcı nesnesi değil. En sık asenkron hatası budur."],["k","Hatalar asenkron kodda da `try/catch` ile yakalanır. Birbirinden bağımsız işleri tek tek beklemek yerine `Promise.all` ile **aynı anda** başlatırsın."],["kod",`const gecikme = (ms, deger, hata) => new Promise((resolve, reject) =>
  setTimeout(() => (hata ? reject(new Error(hata)) : resolve(deger)), ms));

async function main() {
  const sonuclar = await Promise.all([gecikme(30, 1), gecikme(10, 2), gecikme(20, 3)]);
  console.log(sonuclar, sonuclar.reduce((a, b) => a + b, 0));
  try {
    await gecikme(10, null, "sunucu yanıt vermedi");
  } catch (h) {
    console.log("Yakalandı:", h.message);
  }
}
main();`],["v",[1,2],"Verilen sürede ya değerle yerine gelen ya da hatayla bozulan küçük bir yardımcı."],["v",[5],"Üç iş aynı anda başlar; toplam bekleme en uzunu kadardır (30 ms), toplamı (60 ms) değil. Sonuçlar bitiş sırasına göre değil, **verildikleri sırayla** gelir."],["v",[7,8,9,10,11],"Bozulan söz `await` satırında hata fırlatır; `try/catch` onu sıradan bir hata gibi yakalar."],["calis"],["sor","`Promise.all` içindeki işlerden biri hata verirse ne olur?",["Diğerlerinin sonuçları döner","Bütün Promise.all hatayla biter"],1,"Evet. Tek bir bozulma bütün `Promise.all`'u bozar. Hepsinin sonucunu ayrı ayrı istiyorsan `Promise.allSettled` kullanılır.","Bütün `Promise.all` hatayla biter. İçlerinden biri reddedilince sonuç dizisi gelmez; her işin sonucunu ayrı görmek için `Promise.allSettled` vardır."],["k","Tebrikler, JavaScript temellerini bitirdin. Bugünlük: zaman alan işler beklenmeden sıraya konur; Promise ileride gelecek değerdir; `async/await` onu sıradan kod gibi yazdırır; hatalar `try/catch`'le, bağımsız işler `Promise.all` ile."]]})();
