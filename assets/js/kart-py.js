(function(e){"use strict";const r=e.KD_KART=e.KD_KART||{},a=String.raw;Object.assign(r,{py1:[['Klavyeden gelen her şey harf dizisidir; sen 5\'e bassan da gelen `"5"` yazısıdır. Yazıyla hesap yapılmaz, önce sayıya çevirirsin.',a`yas = "20"  # input() böyle verir
print(yas + "1")
print(int(yas) + 1)`,`201
21`],["Başındaki `f`, “süslü parantezlerin içini hesapla” demektir. `f` yazmazsan parantezler ekrana olduğu gibi çıkar.",a`a = 4
print(f"{a + 1}")
print("{a + 1}")`,`5
{a + 1}`],["Yedi elmayı iki kişiye bölersin: `/` “üç buçuk”, `//` “kişi başı üç tam elma” der. Artan elmayı `%` verir. Dikkat: `//` aşağı yuvarlar, −7 // 2 sonucu −4'tür.",a`print(7 / 2, 7 // 2, 7 % 2)`,"3.5 3 1"]],py2:[['Ortak yanları boş ya da sıfır olmalarıdır. Bu yüzden listenin dolu olup olmadığını `if liste:` diye sorabilirsin. `"0"` ise boş değildir, içinde bir karakter vardır.',a`print(bool([]), bool("0"))`,"False True"],["95 alan biri hem 50'den hem 90'dan büyüktür. Önce 50'yi sorarsan “geçti” der ve durur, “pekiyi”ye hiç gelinmez.",a`n = 95
if n >= 50:
    print("geçti")
elif n >= 90:
    print("pekiyi")`,"geçti"],["Python hangi satırın içeride olduğunu boşluğa bakarak anlar. Bir satırı geri çekersen artık koşula bağlı değildir ve her zaman çalışır.",a`if False:
    print("içeride")
print("dışarıda")`,"dışarıda"]],py3:[["Üç sayıyı “buradan başla, şuna gelmeden dur, şu kadar atla” diye oku. Bitişe gelince durduğu için bitişin kendisi hiç yazılmaz.",a`print(list(range(2, 10, 2)))`,"[2, 4, 6, 8]"],["427'yi 10'a bölünce 42 tam çıkar, 7 kalır. Kalan son basamaktır, tam kısım ise son basamağı silinmiş sayıdır. Sayı 0 olana kadar sürdürürsen bütün basamakları gezersin.",a`print(427 % 10, 427 // 10)`,"7 42"],["Kitap okurken `break` kitabı kapatmak, `continue` o sayfayı atlayıp sonrakine geçmektir.",a`for i in range(1, 6):
    if i == 2:
        continue
    if i == 4:
        break
    print(i)`,`1
3`]],py4:[["Fonksiyon bir şey geri vermediyse eline “hiçbir şey” gelir; Python buna `None` der. Beklemediğin bir `None` görürsen önce `return` yazdın mı diye bak.",a`def topla(a, b):
    a + b
print(topla(2, 3))`,"None"],["O liste, fonksiyon ilk okunduğunda bir kez kurulur. Herkes aynı deftere yazar; önceki çağrının yazdığı sonrakinde de görünür.",a`def ekle(x, l=[]):
    l.append(x)
    return l
ekle(1)
print(ekle(2))`,"[1, 2]"],["Virgül iki değeri tek pakette toplar. Karşı tarafta iki ad yazarsan paket kendiliğinden açılır ve sırayla dağılır.",a`def uclar(l):
    return min(l), max(l)
kucuk, buyuk = uclar([4, 1, 9])
print(kucuk, buyuk)`,"1 9"]],py5:[["`sort` rafı düzenler, sana bir şey vermez. `sorted` rafa dokunmaz, düzenlenmiş bir kopya uzatır. `x = liste.sort()` yazarsan `x` boş, yani `None` olur.",a`l = [3, 1, 2]
print(sorted(l), l)
print(l.sort(), l)`,`[1, 2, 3] [3, 1, 2]
None [1, 2, 3]`],["Aynı deftere iki etiket yapıştırmış olursun. Hangisini açıp yazarsan yaz, ikisinde de görünür. `a[:]` ise yeni bir deftere kopya çıkarır.",a`a = [1]
b = a
c = a[:]
b.append(2)
print(a, c)`,"[1, 2] [1]"],["Üç bölüm “baştan, sona, adım” demektir. İlk ikisi boş, yani tamamı; adım −1, yani geriye doğru. Eski liste olduğu gibi kalır.",a`a = [1, 2, 3]
print(a[::-1], a)`,"[3, 2, 1] [1, 2, 3]"]],py6:[['`split(" ")` her boşlukta bir kez keser. İki boşluk yan yanaysa arada hiçbir şey olmayan bir parça kalır. Parantezi boş bırakırsan boşlukların tamamını tek ayraç sayar.',a`s = "a  b"
print(s.split())
print(s.split(" "))`,`['a', 'b']
['a', '', 'b']`],["Metin mühürlü bir kâğıttır, üstüne yazılmaz. `upper` yeni bir kâğıt verir. Onu bir ada koymazsan kaybolur.",a`s = "kod"
s.upper()
print(s)
s = s.upper()
print(s)`,`kod
KOD`],["Araya konacak işaret başa yazılır: “bununla birleştir”. Liste sayı tutuyorsa önce `str` ile yazıya çevirmen gerekir.",a`print("-".join(["a", "b"]))
print(", ".join(str(n) for n in [1, 2]))`,`a-b
1, 2`]],py7:[["Köşeli parantez “mutlaka olmalı” der, yoksa hata verir. `get` “varsa ver, yoksa sorun değil” der. Bilginin olmaması normalse `get`, hataysa köşeli parantez kullan.",a`d = {"elma": 3}
print(d.get("armut"), d.get("armut", 0))`,"None 0"],["Listede aradığını bulana kadar baştan bakarsın. Kümede ise nerede durduğu hesaplanır ve doğrudan oraya gidilir. Çok kez arayacaksan listeyi önce kümeye çevir.",a`kume = {5, 8, 13}
print(8 in kume)`,"True"],["“Bu isimde bir klasör yoksa aç, sonra klasörü bana ver” demektir. Her seferinde var mı diye sormadan içine ekleyebilirsin.",a`g = {}
for ad in ["Ali", "Ayşe", "Can"]:
    g.setdefault(ad[0], []).append(ad)
print(g)`,"{'A': ['Ali', 'Ayşe'], 'C': ['Can']}"]],py8:[["Ortadan oku: “şu listedeki her x için, koşula uyuyorsa, başa yazdığım şeyi koy.” Boş liste açıp döngüyle eklemenin tek satırlık hâlidir.",a`print([x * x for x in [1, 2, 3, 4] if x % 2 == 0])`,"[4, 16]"],["Demetler soldan sağa karşılaştırılır: önce puan, eşitse ad. Küçükten büyüğe sıralandığı için puanın önüne eksi koyarsan en yüksek puan başa gelir.",a`k = [("Can", 80), ("Ada", 80), ("Ece", 95)]
print([a for a, p in sorted(k, key=lambda x: (-x[1], x[0]))])`,"['Ece', 'Ada', 'Can']"],["Bir kez kullanıp atacağın küçük iş için fonksiyona ad vermek istemezsin. `lambda x:` “x'i al” demek, iki noktadan sonrası da geri verilecek sonuçtur.",a`iki = lambda x: x * 2
print(iki(4))`,"8"]],py9:[["`else` “sorun çıkmadıysa”, `finally` “ne olursa olsun” demektir. Hata olunca `except` çalışır, `else` atlanır, `finally` yine çalışır.",a`try:
    n = int("5")
except ValueError:
    print("sayı değil")
else:
    print("tamam")
finally:
    print("bitti")`,`tamam
bitti`],["Bütün alarmları susturmak gibi: beklediğin sorun da, kendi yazım hatan da sessizce geçer. Neyi beklediğini adıyla yaz, gerisi görünsün.",a`try:
    int("abc")
except ValueError:
    print("sayı yaz")`,"sayı yaz"],["Yanlış değerle devam edersen sorun çok sonra, başka bir yerde çıkar. `raise` işi tam orada durdurur ve nedenini söyler.",a`def yas_al(y):
    if y < 0:
        raise ValueError("yaş eksi olamaz")
    return y
try:
    yas_al(-1)
except ValueError as h:
    print(h)`,"yaş eksi olamaz"]],py10:[["Kaç satır geleceğini bilmene gerek yok; `for` satır kaldıkça alır, bitince durur. Her satırın sonunda görünmeyen bir satır sonu vardır, `strip` onu temizler.",a`import sys
for satir in sys.stdin:
    print(satir.strip())`],["İki noktadan sonrası “nasıl yazılsın” bölümüdür: `.2` virgülden sonra iki basamak, `f` ondalık sayı. Yalnızca görünüş değişir, `x` aynı kalır.",a`x = 72.5
print(f"{x:.2f}", x)`,"72.50 72.5"],["Listeyi gezerken yanında bir sayaç tutar; ayrıca `i = i + 1` yazmazsın. Sondaki 1 saymaya 1'den başlatır, yazmazsan 0'dan başlar.",a`for no, ad in enumerate(["Ada", "Ece"], 1):
    print(no, ad)`,`1 Ada
2 Ece`]],py11:[["“Benim” demek gibidir: aynı metot Ada'da çalışınca `self` Ada, Ece'de çalışınca Ece olur. Çağırırken yazmazsın, Python kendisi verir.",a`class Kisi:
    def __init__(self, ad):
        self.ad = ad
    def selam(self):
        return "Ben " + self.ad
print(Kisi("Ada").selam())`,"Ben Ada"],["Sınıfın gövdesindeki liste apartmanın ortak panosudur, herkes aynı panoya yazar. `__init__` içindeki ise her daireye ayrı pano asar.",a`class S:
    notlar = []
a, b = S(), S()
a.notlar.append(90)
print(b.notlar)`,"[90]"],["Metot işini bitirince nesneyi geri uzatır; sen de hemen bir metot daha çağırabilirsin. `return self` olmazsa eline `None` gelir ve ikinci çağrı hata verir.",a`class S:
    n = 1
    def kat(self, k):
        self.n *= k
        return self
print(S().kat(2).kat(3).n)`,"6"]],py12:[["Yazmazsan ekranda `<Nokta object at 0x…>` gibi anlamsız bir şey görürsün. `__repr__` “beni böyle göster” dediğin yerdir. `__str__` de yazılmışsa `print` onu seçer.",a`class Nokta:
    def __init__(self, x): self.x = x
    def __repr__(self): return f"Nokta({self.x})"
print([Nokta(3)])`,"[Nokta(3)]"],["Küme, bir şeyi numarasına (hash) bakarak bulur. Eşit iki nesnenin numarası farklı olsaydı küme aynı şeyi iki kez saklardı. Python bu hatayı önlemek için eski numarayı kaldırır.",a`class N:
    def __init__(self, x): self.x = x
    def __eq__(self, o): return self.x == o.x
    def __hash__(self): return hash(self.x)
print(len({N(1), N(1)}))`,"1"],["Sıralamak için hep aynı soru sorulur: “bu, ötekinden küçük mü?” Bu sorunun cevabını `__lt__` içinde sen yazarsın.",a`class K:
    def __init__(self, n): self.n = n
    def __lt__(self, o): return self.n < o.n
print([k.n for k in sorted([K(3), K(1)])])`,"[1, 3]"]],py13:[["Hiç görülmemiş bir şeyin sayısı sıfırdır; `Counter` da böyle düşünür. Bu yüzden saymadan önce “var mı?” diye sorman gerekmez.",a`from collections import Counter
c = Counter("kek")
print(c["k"], c["z"])`,"2 0"],["Parantezdeki `list`, “olmayan bir ad istenirse boş liste aç” demektir. Dikkat: yalnızca bakmak bile o adı sözlüğe ekler.",a`from collections import defaultdict
d = defaultdict(list)
d["a"].append(1)
print(dict(d))`,"{'a': [1]}"],["Sıranın başındaki çıkınca arkadaki herkes bir adım kayar. `deque` iki ucu da açık bir borudur; baştan almak kimseyi kaydırmaz.",a`from collections import deque
s = deque([1, 2, 3])
print(s.popleft(), list(s))`,"1 [2, 3]"]],py14:[["Çağırmak makineyi kurmaktır, çalıştırmak değil. Her `next` düğmeye bir kez basar: makine bir değer verir ve kaldığı yerde bekler.",a`def u():
    print("başladı")
    yield 1
g = u()
print("çağrıldı")
print(next(g))`,`çağrıldı
başladı
1`],["Köşeli parantez bütün yemekleri baştan pişirip masaya dizer. Yuvarlak parantez sen istedikçe bir tabak getirir. Çok büyük veride ikincisi az yer kaplar; ama yalnızca bir kez gezilir.",a`g = (x * x for x in [1, 2, 3])
print(sum(g), sum(g))`,"14 0"],["“Şunun içindekileri de tek tek ver” demektir. `for x in liste: yield x` yazmanın kısa yoludur.",a`def u():
    yield 0
    yield from [1, 2]
print(list(u()))`,"[0, 1, 2]"]],py15:[["İç fonksiyon, gereken değişkeni çantasına koyup çıkar. Dıştaki çoktan bitmiştir ama çanta yanındadır.",a`def carpan(k):
    def f(x):
        return x * k
    return f
uc = carpan(3)
print(uc(5))`,"15"],["`@` işareti, fonksiyonu bir pakete sarıp aynı adla yerine koyar. Artık o adı çağırınca önce paketin içindeki ek iş çalışır.",a`def bagir(f):
    return lambda: f().upper()
@bagir
def selam():
    return "merhaba"
print(selam())`,"MERHABA"],["Paketlenen fonksiyonun üstünde paketin adı yazar; hata mesajında hangi fonksiyon olduğunu bulamazsın. `wraps` eski adı paketin üstüne yazar.",a`from functools import wraps
def sar(f):
    @wraps(f)
    def g():
        return f()
    return g
@sar
def topla(): return 1
print(topla.__name__)`,"topla"]],py16:[['`"Yılmaz, Ada"` tek bir bilgidir ama içinde virgül var. `split` onu ikiye böler ve bütün sütunlar kayar. `csv` tırnağı tanır.',a`import csv, io
s = '"Yılmaz, Ada",36'
print(len(s.split(",")))
print(next(csv.reader(io.StringIO(s))))`,`3
['Yılmaz, Ada', '36']`],["JSON, dillerin ortak yazışma biçimidir; her dil onu kendi türüne çevirir. Küçük farklara dikkat: JSON'da `true` küçük harfle, Python'da `True` büyük harfle yazılır.",a`import json
print(json.loads('{"tamam": true, "not": null}'))`,"{'tamam': True, 'not': None}"],["Bazı araçlar yalnızca dosya okur. Gerçek dosya açmadan bir yazıyı ona dosya gibi vermek istersen kullanırsın; denemelerde çok işe yarar.",a`import io
f = io.StringIO("a\nb")
print(f.readline().strip())`,"a"]],py17:[["“İçinde geçiyor mu?” için `search`, “bununla mı başlıyor?” için `match`, “tamamı böyle mi?” için `fullmatch`. Telefon ya da posta kodu denetlerken sonuncusu gerekir, yoksa sonundaki fazlalık gözden kaçar.",a`import re
print(bool(re.match(r"\d{3}", "123abc")))
print(bool(re.fullmatch(r"\d{3}", "123abc")))`,`True
False`],["Ters bölü iki yerde de özel anlam taşır. Python onu önce kendisi yorumlarsa `\\b` “geri silme” karakterine dönüşür ve arama hiçbir şey bulamaz.",a`import re
print(re.findall(r"\bkod\b", "kod kodlar"))
print(re.findall("\bkod\b", "kod kodlar"))`,`['kod']
[]`],["Bazen parantezi yalnızca “bunların hepsi birlikte” demek için koyarsın. Sıradan parantezde `findall` sana bütünü değil parantezin içini verir.",a`import re
print(re.findall(r"(ha)+", "haha"))
print(re.findall(r"(?:ha)+", "haha"))`,`['ha']
['haha']`]],py18:[["İki tarihi çıkarınca bir süre çıkar; `.days` o sürenin gün sayısıdır. Ay uzunluklarını ve artık yılı Python kendisi hesaba katar.",a`from datetime import date
print((date(2024, 3, 1) - date(2024, 2, 1)).days)`,"29"],["Alanları bir kez yazarsın; onları içeri alan, ekranda düzgün gösteren ve iki nesneyi karşılaştıran kodu Python yazar. Elle yazınca unutulan alan hataları da kalkar.",a`from dataclasses import dataclass
@dataclass
class N:
    x: int
print(N(1), N(1) == N(1))`,"N(x=1) True"],["Tek bir liste yazsaydın bütün nesneler onu paylaşırdı; Python buna baştan izin vermez. `default_factory` “her nesnede bu tarifle yenisini yap” demektir.",a`from dataclasses import dataclass, field
@dataclass
class S:
    notlar: list = field(default_factory=list)
a, b = S(), S()
a.notlar.append(1)
print(b.notlar)`,"[]"]],py19:[["En küçük hep en üstte durur; gerisi tam sıralı değildir. En büyüğü istiyorsan sayıları eksiyle koyarsın: en büyük, en küçük eksi olur. Çıkarınca işareti geri çevir.",a`import heapq
h = []
for n in [5, 1, 8]:
    heapq.heappush(h, -n)
print(-h[0])`,"8"],["Boy sırasındaki bir diziye yeni gelen nereye girmeli? `bisect_left` o yerin numarasını söyler. Aynı boydakiler varsa onların önünü gösterir.",a`from bisect import bisect_left
print(bisect_left([10, 20, 20, 30], 20))`,"1"],["Önce 1 adım, sonra 2 adım uzaktakilere bakılır. Bu yüzden bir yere ilk varış en kısa yoldur. Görülenleri işaretlemezsen aynı yerlere dönüp durursun.",a`from collections import deque
g = {"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}
u, k = {"a": 0}, deque(["a"])
while k:
    x = k.popleft()
    for y in g[x]:
        if y not in u:
            u[y] = u[x] + 1
            k.append(y)
print(u["d"])`,"2"]],py20:[["Ok, yazının yaslanacağı yönü gösterir; sayı ise ayrılan yerin genişliğidir. Her satıra aynı genişliği verince sütunlar alt alta düzgün durur.",a`print(f"{'Ada':<6}|{95:>4}|")
print(f"{'Mehmet':<6}|{7:>4}|")`,`Ada   |  95|
Mehmet|   7|`],['`DictReader` ilk satırı başlık sayar; sonraki her satırı “başlık: değer” sözlüğü yapar. Böylece `satir["ad"]` diye okursun, sütun sırasını ezberlemezsin. Değerler yazı olarak gelir.',a`import csv, io
girdi = io.StringIO("ad,puan\nAda,95")  # sys.stdin yerine
for satir in csv.DictReader(girdi):
    print(satir["ad"], int(satir["puan"]) + 1)`,"Ada 96"],["Bir milyon kişiden en uzun üçü bulmak için hepsini boy sırasına dizmezsin; elinde üç aday tutar, daha uzunu gelince değiştirirsin.",a`import heapq
print(heapq.nlargest(3, [4, 9, 1, 7, 8]))`,"[9, 8, 7]"]]})})(typeof window<"u"?window:globalThis);
