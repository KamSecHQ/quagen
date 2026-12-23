(function(){const r=window.KD_GUNLUK=window.KD_GUNLUK||{},a=String.raw,e=(i,n,l,s)=>{r[i]={ne:n,zaman:l,hata:s}};window.KD_GUNLUK_KAT={Metin:"Yazıları kesmek, birleştirmek, aramak ve düzeltmek.",Sayılar:"Yuvarlamak, bölmek, zar atmak, en büyüğü bulmak.","Listeler ve diziler":"Birden çok değeri sırayla tutmak ve üstünde çalışmak.","Sözlük ve nesne":"Bilgileri adıyla saklamak: Ada'nın yaşı, elmanın fiyatı.","Kontrol akışı":"Programa karar verdirmek ve bir işi tekrarlatmak.",Fonksiyonlar:"Bir işi bir kez yazıp istediğin kadar kullanmak.","Değişkenler ve türler":"Değerleri saklamak ve ne tür olduklarını bilmek.",Hatalar:"Beklenmeyen durumda programın çökmesini önlemek.","Girdi ve çıktı":"Kullanıcıya sormak ve ekrana yazmak.","Nesne yönelimli":"Bilgiyi ve işlemlerini tek kalıpta toplamak.","Zaman ve veri biçimleri":"Tarih, bekleme ve programlar arası veri alışverişi.",Bellek:"Değerlerin nerede durduğunu ve kopya ile adres farkını anlamak.","Web sayfası (HTML)":"Sayfaya bağlantı, resim, liste, tablo ve form koymak.","Görünüm (CSS)":"Renk, yazı, yerleşim ve telefona uyum.","Sayfa etkileşimi (DOM)":"Tıklamaya cevap vermek, sayfayı kodla değiştirmek.","Veritabanı (SQL)":"Tablolardan bilgi istemek, eklemek ve düzeltmek."},e("buyuk-harf","Bir yazıyı baştan sona BÜYÜK harfe çevirir. Elindeki kâğıda dokunmaz; aynı yazının büyük harfli bir kopyasını çıkarıp sana verir. Kopyayı bir yere koymazsan kaybolur.",["Kullanıcı “evet”, “Evet” ya da “EVET” yazsa da aynı cevap sayılsın istiyorsan","Plaka, ürün kodu gibi hep büyük yazılan bilgileri düzeltirken","Başlıkları tek biçimde göstermek için"],{js:[a`let ad = "ada";
ad.toUpperCase();
console.log(ad); // ada`,a`let ad = "ada";
ad = ad.toUpperCase();
console.log(ad); // ADA`,"`toUpperCase()` yeni bir metin üretir, eskisini değiştirmez. Sonucu `ad = …` ile geri koymazsan büyük harfli kopya boşa gider."],py:[a`ad = "ada"
ad.upper()
print(ad)  # ada`,a`ad = "ada"
ad = ad.upper()
print(ad)  # ADA`,"`upper()` yeni bir metin döndürür. `ad` hâlâ eski yazıyı gösterir; değişmesi için sonucu yeniden `ad` adına vermelisin."],c:[a`char s[] = "ada";
s = toupper(s);`,a`char s[] = "ada";
for (int i = 0; s[i]; i++)
    s[i] = toupper((unsigned char)s[i]);`,"`toupper` bütün yazıyı değil, tek bir harfi çevirir. Yazıdaki harfleri sırayla dolaşıp her birini ayrı ayrı çevirirsin."],sql:[a`SELECT * FROM ogrenciler
WHERE UPPER(ad) = 'ada';`,a`SELECT * FROM ogrenciler
WHERE UPPER(ad) = 'ADA';`,"Sol taraf büyütülünce `ADA` olur, sağda küçük harfli `ada` durur; ikisi hiç eşleşmez ve sonuç boş gelir. İki tarafı da aynı biçime getir."],css:[a`h1 { text-transform: upper; }`,a`h1 { text-transform: uppercase; }`,"CSS tanımadığı değeri sessizce atlar; hata da göstermez. Doğru sözcük `uppercase`."]}),e("kucuk-harf","Bir yazıyı baştan sona küçük harfe çevirir. En çok karşılaştırma öncesinde işe yarar: iki yazıyı da küçültürsen “Elma” ile “ELMA” gibi farklar aradan çıkar.",["E-posta adresini kaydetmeden önce","Arama kutusunda büyük-küçük harf fark etmesin istiyorsan","Bir metindeki kelimeleri sayarken “Ev” ile “ev” ayrı sayılmasın diye"],{js:[a`const cevap = "Evet";
if (cevap === "evet") console.log("tamam");`,a`const cevap = "Evet";
if (cevap.toLowerCase() === "evet") console.log("tamam");`,"Bilgisayar için `E` ile `e` iki ayrı harftir; ilk kod hiçbir şey yazmaz. Önce küçült, sonra karşılaştır."],py:[a`cevap = "Evet"
if cevap.lower == "evet":
    print("tamam")`,a`cevap = "Evet"
if cevap.lower() == "evet":
    print("tamam")`,"Parantez olmadan `lower` işlemi yapmaz, yalnızca işlemin kendisini gösterir. Çalışması için `lower()` yazmalısın. Python burada hata vermez, koşul hep yanlış çıkar."],c:[a`char h = 'A';
tolower(h);
printf("%c", h); // A`,a`char h = 'A';
h = tolower((unsigned char)h);
printf("%c", h); // a`,"`tolower` sonucu geri verir, `h`'nin içini değiştirmez. Sonucu yeniden `h`'ye koy."],sql:[a`SELECT * FROM ogrenciler
WHERE sehir = 'ankara';`,a`SELECT * FROM ogrenciler
WHERE LOWER(sehir) = 'ankara';`,"Tabloda `Ankara` yazıyor; `=` işareti büyük-küçük harfe bakar ve hiç satır bulamaz. `LOWER` ile önce aynı biçime getir."]}),e("metin-uzunlugu","Bir yazıda kaç karakter olduğunu sayar. Harfler kadar boşluklar, noktalar ve rakamlar da birer karakterdir: “Ali Can” 7 karakterdir, 6 değil.",["Şifre en az 8 karakter mi diye bakarken","Kullanıcı kutuyu boş mu bıraktı anlamak için","Uzun başlığı “…” ile kısaltmadan önce"],{js:[a`const s = "merhaba";
console.log(s.length());`,a`const s = "merhaba";
console.log(s.length); // 7`,"`length` bir işlem değil, metnin üstünde hazır duran bir bilgidir. Parantez koyunca JavaScript onu çalıştırmaya kalkar ve “is not a function” der."],py:[a`s = "merhaba"
print(s.length)`,a`s = "merhaba"
print(len(s))  # 7`,"Python'da uzunluk `len(...)` ile sorulur; metnin `length` diye bir özelliği yoktur. Bu alışkanlık genelde JavaScript'ten kalır."],c:[a`char s[20] = "abc";
printf("%zu", sizeof(s)); // 20`,a`char s[20] = "abc";
printf("%zu", strlen(s)); // 3`,"`sizeof` kutunun boyutunu söyler: 20 kişilik yer ayırdın. `strlen` içinde kaç harf olduğunu sayar: 3."],sql:[a`SELECT LEN(ad) FROM ogrenciler;`,a`SELECT LENGTH(ad) FROM ogrenciler;`,"Burada kullandığımız SQLite'ta işlemin adı `LENGTH`. `LEN` yalnızca SQL Server'da vardır."]}),e("metin-bolme","Bir yazıyı, senin seçtiğin işaretin olduğu yerlerden keser. “elma,armut,muz” yazısını virgüllerden kesersen elinde üç ayrı kelime kalır. Kestiğin işaret parçaların içinde kalmaz.",["Virgülle ayrılmış bir listeyi tek tek işlemek için","Bir cümleyi kelimelere ayırırken","“25.12.2026” yazısından gün, ay ve yılı çıkarırken"],{js:[a`const [a, b] = "3,4".split(",");
console.log(a + b); // 34`,a`const [a, b] = "3,4".split(",").map(Number);
console.log(a + b); // 7`,"Bölünce eline sayı değil, yazı geçer. İki yazıyı `+` ile toplarsan yan yana yapışır. Önce `Number` ile sayıya çevir."],py:[a`a, b = "3 4".split()
print(a + b)  # 34`,a`a, b = map(int, "3 4".split())
print(a + b)  # 7`,"`split()` hep yazı parçaları verir. Hesap yapacaksan her parçayı `int` ile sayıya çevirmelisin."],c:[a`char *p = strtok(s, ",");
p = strtok(s, ",");`,a`char *p = strtok(s, ",");
p = strtok(NULL, ",");`,"İkinci çağrıda yeniden `s` verirsen baştan başlar ve hep ilk parçayı alırsın. `NULL` vermek “kaldığın yerden devam et” demektir."]}),e("metin-birlestirme","Yazı parçalarını tek bir yazıda toplar. Bunu ipe boncuk dizmek gibi düşün: parçalar sırayla dizilir, aralarına boşluk koymak da sana kalır.",["“Merhaba ” ile kullanıcının adını birleştirirken","Bir listeyi virgülle ayrılmış tek satır yapmak için","Dosya yolu ya da adres oluştururken"],{js:[a`const yas = 20;
console.log("Yaş: " + yas + 1); // Yaş: 201`,a`const yas = 20;
console.log("Yaş: " + (yas + 1)); // Yaş: 21`,'Soldan sağa okunur: önce `"Yaş: " + 20` bir yazı olur, sonra 1 de yazı olarak yapışır. Toplamanın önce yapılması için paranteze al.'],py:[a`yas = 20
print("Yaş: " + yas)`,a`yas = 20
print(f"Yaş: {yas}")  # Yaş: 20`,"Python yazı ile sayıyı `+` ile birleştirmez, `TypeError` verir. f-string kullanırsan sayıyı senin yerine yazıya çevirir."],c:[a`char s[4] = "ali";
strcat(s, " can");`,a`char s[20] = "ali";
strcat(s, " can");`,"`strcat` yeni harfleri aynı kutunun sonuna yazar. Kutu 4 harflikse taşar ve başka bilgilerin üstüne yazar. Kutuyu birleşik yazının sığacağı kadar büyük aç."],sql:[a`SELECT ad + ' - ' + sehir FROM ogrenciler;`,a`SELECT ad || ' - ' || sehir FROM ogrenciler;`,"SQLite'ta `+` yalnızca sayı toplar; yazılar 0 sayılır ve sonuç 0 çıkar. Yazı birleştirmenin işareti iki dik çizgidir: `||`."]}),e("bosluk-temizleme","Yazının başındaki ve sonundaki görünmeyen boşlukları siler, aradakilere dokunmaz. Kullanıcılar farkında olmadan boşluk bırakır; “ali ” ile “ali” gözüne aynı, bilgisayara farklı görünür.",["Formdan gelen adı ya da e-postayı kaydetmeden önce","Kullanıcı yalnızca boşluğa mı bastı anlamak için","Dosyadan okunan satırın sonundaki satır sonu işaretini atarken"],{js:[a`const ad = " ali ";
if (ad === "ali") console.log("bulundu");`,a`const ad = " ali ";
if (ad.trim() === "ali") console.log("bulundu");`,"Baştaki ve sondaki boşluklar da birer karakterdir, bu yüzden iki yazı eşit çıkmaz. Karşılaştırmadan önce `trim()` ile kırp."],py:[a`ad = "  ali  "
ad.strip()
print(len(ad))  # 7`,a`ad = "  ali  "
ad = ad.strip()
print(len(ad))  # 3`,"`strip()` kırpılmış bir kopya verir. Kopyayı yeniden `ad` adına bağlamazsan boşluklar yerinde kalır."],sql:[a`SELECT * FROM ogrenciler
WHERE ad = ' Ada ';`,a`SELECT * FROM ogrenciler
WHERE ad = TRIM(' Ada ');`,"SQL boşlukları da karşılaştırır, bu yüzden `' Ada '` ile `'Ada'` eşleşmez. Dışarıdan gelen değeri `TRIM` ile kırp."]}),e("alt-metin-arama","Bir yazının içinde başka bir yazı var mı diye bakar. Tarayıcıda sayfa içinde arama yapmaya benzer: ya “var” dersin ya da kaçıncı harfte başladığını öğrenirsin.",["E-posta adresinde @ var mı bakarken","Yorumda yasaklı kelime geçiyor mu ararken","Arama kutusuna yazılanı ürün adlarında bulmak için"],{js:[a`if ("elma".indexOf("e")) {
  console.log("var");
}`,a`if ("elma".includes("e")) {
  console.log("var");
}`,"`indexOf` yeri söyler: `e` en başta, yani 0. sırada. 0 ise “hayır” sayılır ve kod “var” yazmaz. Yalnızca var mı diye soruyorsan `includes` kullan."],py:[a`if "elma".find("e"):
    print("var")`,a`if "e" in "elma":
    print("var")`,"`find` yeri söyler ve burada 0 döner; Python 0'ı “yanlış” sayar. “İçinde var mı?” sorusunun yolu `in` sözcüğüdür."],c:[a`if (strstr(s, "can") == 1)
    puts("var");`,a`if (strstr(s, "can") != NULL)
    puts("var");`,"`strstr` evet-hayır değil, bulduğu yerin adresini verir; bulamazsa `NULL` verir. Bu yüzden `NULL` değil mi diye bakarsın."],sql:[a`SELECT * FROM ogrenciler
WHERE ad LIKE 'a';`,a`SELECT * FROM ogrenciler
WHERE ad LIKE '%a%';`,"Yüzde işareti “burada ne olursa olsun” demektir. İşaretsiz `'a'` yalnızca tam olarak “a” olan adı arar."]}),e("metin-degistirme","Yazının içinde bir parçayı bulur, yerine başkasını koyar. Yazı programındaki “Bul ve değiştir” ile aynı iştir; yalnızca sonucu yeni bir yazı olarak verir.",["Telefon numarasındaki boşlukları silmek için (boşluğun yerine hiçbir şey koyarak)","Bir şablondaki {ad} yerine gerçek adı yazarken","Virgüllü ondalığı noktaya çevirirken: 3,5 → 3.5"],{js:[a`console.log("0532 111 22".replace(" ", ""));
// 0532111 22`,a`console.log("0532 111 22".replaceAll(" ", ""));
// 053211122`,"`replace` yalnızca ilk bulduğunu değiştirir ve durur. Hepsi değişsin istiyorsan `replaceAll` kullan."],py:[a`s = "3,5"
s.replace(",", ".")
print(float(s))`,a`s = "3,5"
s = s.replace(",", ".")
print(float(s))  # 3.5`,"Değişen yazı bir kopyadır. `s` hâlâ virgüllü olduğu için `float` hata verir. Kopyayı yeniden `s`'ye ver."],sql:[a`SELECT REPLACE(ad, 'a') FROM ogrenciler;`,a`SELECT REPLACE(ad, 'a', 'e') FROM ogrenciler;`,"`REPLACE` üç bilgi ister: nerede, neyi, neyle. Silmek için de üçüncüyü boş yazı olarak verirsin: `''`."]}),e("alt-metin","Yazıdan bir dilim keser. Sayım 0'dan başlar ve bitiş yeri dilime girmez: 0'dan 3'e kadar dersen 0, 1 ve 2. harfleri alırsın, yani üç harf.",["Kart numarasının yalnızca son 4 hanesini gösterirken","Uzun bir yazının ilk 100 karakterini önizleme yaparken","“2026-12-25” içinden yılı almak için"],{js:[a`const s = "merhaba";
console.log(s.slice(1, 3)); // er (mer değil)`,a`const s = "merhaba";
console.log(s.slice(0, 3)); // mer`,"İlk harf 1. değil 0. sıradadır. 1'den başlarsan ilk harfi kaçırırsın."],py:[a`s = "merhaba"
print(s[0:2])  # me (mer değil)`,a`s = "merhaba"
print(s[0:3])  # mer`,"Bitiş sayısındaki harf dilime girmez. Üç harf istiyorsan 3'te durmalısın: 0, 1, 2."],sql:[a`SELECT SUBSTR(ad, 0, 2) FROM ogrenciler;
-- yalnızca 1 harf gelir`,a`SELECT SUBSTR(ad, 1, 2) FROM ogrenciler;
-- ilk 2 harf`,"SQL öteki dillerden farklıdır: ilk harf 1. sıradadır. 0 yazarsan bir harf boşa gider."]}),e("metin-ters","Yazıyı sondan başa okur: “kitap” → “patik”. Harfler aynı kalır, yalnızca sıraları değişir.",["Bir kelime tersten de aynı mı (kabak, kapak) bakarken","Sayının basamaklarını tersten yazdırırken","Döngü ve sıra numarası çalışmak için: klasik alıştırmadır"],{js:[a`console.log("kitap".reverse());`,a`console.log([..."kitap"].reverse().join("")); // patik`,"`reverse` listelerin işidir, yazıların değil. Önce yazıyı harflerine ayır, listeyi çevir, sonra `join` ile yeniden yapıştır."],py:[a`print(reversed("kitap"))
# <reversed object at ...>`,a`print("kitap"[::-1])  # patik`,"`reversed` yazı değil, sırayla harf veren bir araç döndürür; ekranda tuhaf bir satır görürsün. `[::-1]` “baştan sona, ama geri geri” demektir."],c:[a`int n = strlen(s);
for (int i = 0; i < n; i++) {
    char t = s[i]; s[i] = s[n-1-i]; s[n-1-i] = t;
}`,a`int n = strlen(s);
for (int i = 0; i < n / 2; i++) {
    char t = s[i]; s[i] = s[n-1-i]; s[n-1-i] = t;
}`,"Sona kadar gidersen her çifti iki kez değiştirirsin ve yazı eski hâline döner. Ortaya gelince dur: `n / 2`."]}),e("sayiya-cevirme",'Rakamlarla yazılmış bir yazıyı, hesap yapılabilen gerçek bir sayıya dönüştürür. "5" bir yazıdır, 5 ise sayıdır: ekranda aynı görünürler ama yalnızca ikincisiyle toplama yapılır.',["Kullanıcının yazdığı yaşla hesap yaparken; klavyeden gelen her şey yazıdır","Dosyadan okunan fiyatları toplamadan önce","Adres çubuğundaki sayfa numarasını kullanırken"],{js:[a`const a = "5", b = "3";
console.log(a + b); // 53`,a`const a = Number("5"), b = Number("3");
console.log(a + b); // 8`,"İki yazıyı `+` ile birleştirince yan yana gelirler. Sayı gibi toplansınlar istiyorsan ikisini de önce `Number` ile çevir."],py:[a`yas = input()
print(yas + 1)`,a`yas = int(input())
print(yas + 1)`,'`input()` hep yazı verir; 20 yazsan bile gelen `"20"` yazısıdır. Yazıya 1 eklenemez, Python `TypeError` verir. `int(...)` ile sayıya çevir.'],c:[a`char s[] = "42";
int n = s;`,a`char s[] = "42";
int n = atoi(s);`,"`s` yazının bellekteki adresidir; sayıya koyarsan anlamsız büyük bir sayı çıkar. Harfleri okuyup sayıya çeviren işlem `atoi` ya da hatayı da yakalayan `strtol`'dur."],sql:[a`SELECT '10' > '9'; -- 0 (yanlış)`,a`SELECT CAST('10' AS INTEGER) > CAST('9' AS INTEGER); -- 1 (doğru)`,"Yazılar ilk harflerine göre sıralanır; `1` harfi `9`'dan önce gelir. Büyüklük karşılaştıracaksan önce sayıya çevir."]}),e("bicimli-yazdirma","Sayının ekranda nasıl görüneceğini belirler: virgülden sonra kaç basamak, soldan kaç boşluk. Sayının kendisini değiştirmez, yalnızca üstündeki giysiyi değiştirir.",["Fiyatı hep iki basamakla göstermek için: 12.50","Tabloda sayıları alt alta hizalarken","Saati 09:05 gibi başında sıfırla yazdırırken"],{js:[a`const f = (12.5).toFixed(2);
console.log(f + 1); // 12.501`,a`const f = 12.5;
console.log((f + 1).toFixed(2)); // 13.50`,"`toFixed` sayı değil yazı verir. Hesabı önce bitir, biçimlendirmeyi en sona bırak."],py:[a`x = 3.14159
print("{x:.2f}")  # {x:.2f}`,a`x = 3.14159
print(f"{x:.2f}")  # 3.14`,"Tırnağın önündeki `f` olmadan süslü parantezler düz yazı sayılır. `f` “içindekileri hesapla” demektir."],c:[a`double x = 3.14159;
printf("%d", x);`,a`double x = 3.14159;
printf("%.2f", x); // 3.14`,"`%d` tam sayı bekler, sen ondalıklı veriyorsun; ekrana anlamsız bir sayı gelir. Ondalıklı için `%f`, iki basamak için `%.2f` yaz."]}),e("baslar-mi","Yazının ilk ya da son harflerine bakar. Bütün yazıyı okumadan, yalnızca başlangıcına göz atıp “evet” ya da “hayır” der.",["Dosya .jpg ile mi bitiyor bakarken","Adres https:// ile mi başlıyor anlamak için","Telefon 05 ile mi başlıyor denetlerken"],{js:[a`if ("foto.JPG".endsWith(".jpg"))
  console.log("resim");`,a`if ("foto.JPG".toLowerCase().endsWith(".jpg"))
  console.log("resim");`,"Büyük `JPG` ile küçük `jpg` farklı sayılır. Dosya adları karışık yazılabildiği için önce küçült."],py:[a`print("foto.png".endswith(".jpg", ".png"))`,a`print("foto.png".endswith((".jpg", ".png")))  # True`,"Birkaç seçenek vereceksen hepsini tek parantezde grupla. Ayrı yazarsan Python ikinciyi “kaçıncı harften başlayayım” diye anlar ve hata verir."],c:[a`if (strcmp(s, "https") == 0)
    puts("güvenli");`,a`if (strncmp(s, "https", 5) == 0)
    puts("güvenli");`,"`strcmp` yazının tamamını karşılaştırır; adres daha uzun olduğu için hiç eşleşmez. `strncmp` yalnızca ilk 5 harfe bakar."]}),e("metin-karsilastirma","İki yazı aynı mı, değilse sözlükte hangisi önce gelir, onu söyler. Bilgisayar harflerin sıra numarasına bakar; büyük harfler küçüklerden önce, Türkçe harfler en sonda kalır.",["Girilen şifre ile doğrusunu karşılaştırırken","İsimleri alfabetik sıralamak için","Menüden seçilen seçeneği anlarken"],{js:[a`console.log(["Zeynep", "Çınar", "Ali"].sort());
// Ali, Zeynep, Çınar`,a`console.log(["Zeynep", "Çınar", "Ali"].sort((a, b) => a.localeCompare(b, "tr")));
// Ali, Çınar, Zeynep`,'Düz `sort()` harf numarasına bakar, `Ç` en sona düşer. `localeCompare(..., "tr")` Türk alfabesini kullanır.'],py:[a`print("Ali" == "ali")  # False`,a`print("Ali".lower() == "ali".lower())  # True`,"Büyük ve küçük harf farklı sayılır. Fark etmesin istiyorsan iki tarafı da küçült."],c:[a`if (ad == "ali")
    puts("aynı");`,a`if (strcmp(ad, "ali") == 0)
    puts("aynı");`,"`==` yazıları değil, bellekteki adreslerini karşılaştırır; iki ayrı yazının adresi farklıdır. `strcmp` harflere bakar ve yazılar aynıysa 0 verir."]}),e("karakter-kodu","Bilgisayar harf bilmez, sayı bilir. Her harfin bir numarası vardır: `A` 65'tir, `B` 66. Bu işlemler harften numaraya ve numaradan harfe geçiş yapar.",["Alfabede bir sonraki harfi bulurken","Harfleri kaydırarak basit bir şifre oyunu yaparken","Bir karakter rakam mı, harf mi anlamaya çalışırken"],{js:[a`console.log("A" + 1); // A1`,a`console.log(String.fromCharCode("A".charCodeAt(0) + 1)); // B`,"Yazıya sayı eklersen yan yana yapışırlar. Önce harfin numarasını al, 1 ekle, sonra yeniden harfe çevir."],py:[a`print("A" + 1)`,a`print(chr(ord("A") + 1))  # B`,"`ord` harften numaraya, `chr` numaradan harfe geçer. Harfe doğrudan 1 eklemek `TypeError` verir."],c:[a`char r = '7';
int n = r; // 55`,a`char r = '7';
int n = r - '0'; // 7`,"`'7'` bir harftir ve numarası 55'tir. Rakamlar sırayla numaralandığı için `'0'`'ın numarasını çıkarınca gerçek 7 kalır."]}),e("yuvarlama","Uzun ondalıklı bir sayıyı daha kısa, okunur bir sayıya indirir. Yalnızca en yakına değil; hep aşağı ya da hep yukarı da yuvarlayabilirsin.",["Not ortalamasını iki basamakla göstermek için","“Kaç kutu gerekir?” sorusunda hep yukarı yuvarlarken","Yaşı hesaplarken hep aşağı yuvarlarken"],{js:[a`console.log(Math.round(3.14159, 2)); // 3`,a`console.log(Math.round(3.14159 * 100) / 100); // 3.14`,"`Math.round` ikinci bilgiyi görmezden gelir ve hep tam sayıya yuvarlar. İki basamak için önce 100'le çarp, yuvarla, sonra 100'e böl."],py:[a`print(round(2.5))  # 2`,a`import math
print(math.floor(2.5 + 0.5))  # 3`,"Python tam ortadaki sayıları en yakın çift sayıya yuvarlar: 2.5 → 2, 3.5 → 4. Okuldaki gibi hep yukarı istiyorsan 0.5 ekleyip aşağı yuvarla."],c:[a`double x = 2.7;
int n = x; // 2`,a`double x = 2.7;
int n = (int)round(x); // 3`,"Ondalıklı sayıyı `int`'e koymak yuvarlamaz, virgülden sonrasını atar. Yuvarlamak için `round` kullan."],sql:[a`SELECT AVG(puan) FROM ogrenciler;
-- 81.25`,a`SELECT ROUND(AVG(puan), 1) FROM ogrenciler;
-- 81.3`,"Ortalama kendiliğinden yuvarlanmaz. `ROUND` içindeki ikinci sayı, virgülden sonra kaç basamak kalacağını söyler."]}),e("rastgele-sayi","Zar atmak gibidir: verdiğin aralıktan önceden bilemeyeceğin bir sayı seçer. Aralığın uçları dahil mi değil mi, her dilde farklıdır; hata en çok burada çıkar.",["Zar, sayı tahmin ya da kart oyunu yaparken","Sorulardan birini rastgele seçerken","Deneme için örnek veri üretirken"],{js:[a`const zar = Math.floor(Math.random() * 6);
// 0 ile 5 arası`,a`const zar = Math.floor(Math.random() * 6) + 1;
// 1 ile 6 arası`,"`Math.random()` 0'dan başlar ve 1'e hiç ulaşmaz. 6 ile çarpıp aşağı yuvarlayınca 0–5 çıkar; zar için 1 ekle."],py:[a`import random
zar = random.randrange(1, 6)  # 6 hiç gelmez`,a`import random
zar = random.randint(1, 6)  # 1 ile 6 dahil`,"`randrange` son sayıyı almaz, `randint` alır. Zar için iki ucun da dahil olduğu `randint` gerekir."],c:[a`int zar = rand() % 6 + 1;
// program her açıldığında aynı sayılar`,a`srand(time(NULL)); // main'in başında, bir kez
int zar = rand() % 6 + 1;`,"`rand` hep aynı listeden okur. `srand(time(NULL))` listenin nereden başlayacağını saate göre değiştirir."]}),e("us-karekok","Üs almak bir sayıyı kendisiyle çarpmaktır: 2 üssü 3, yani 2×2×2 = 8. Karekök bunun tersidir: “Hangi sayıyı kendisiyle çarparsam 25 eder?” sorusunun cevabı 5'tir.",["Dairenin ya da karenin alanını hesaplarken","İki nokta arasındaki uzaklığı bulurken","Bileşik faiz ya da katlanarak büyüyen bir şeyi hesaplarken"],{js:[a`console.log(2 ^ 3); // 1`,a`console.log(2 ** 3); // 8`,"`^` işareti burada üs almaz, bitlerle çalışan bambaşka bir iştir ve hata vermeden yanlış sayı üretir. Üs için iki yıldız yaz."],py:[a`print(2 ^ 3)  # 1`,a`print(2 ** 3)  # 8`,"Matematikte üs için `^` kullanılır ama Python'da bu işaret başka bir iştir. Üs almanın işareti `**`."],c:[a`double x = sqrt(25);
// math.h eklenmemiş`,a`#include <math.h>
double x = sqrt(25); // 5.0`,"`sqrt` ve `pow` matematik kitaplığındadır. En üste `#include <math.h>` yaz; bazı bilgisayarlarda derlerken `-lm` de gerekir."]}),e("bolme-kalan","7 elmayı 2 kişiye paylaştırınca herkese 3 düşer, 1 elma artar. Tam bölme 3'ü, kalan işlemi 1'i verir. Bölünüp bölünmediğini anlamanın yolu da kalana bakmaktır.",["Sayı çift mi tek mi bakarken (2'ye bölümünden kalan 0 mı?)","130 dakikayı 2 saat 10 dakikaya çevirirken","Her üçüncü elemanda bir şey yapmak için"],{js:[a`console.log(7 / 2); // 3.5`,a`console.log(Math.floor(7 / 2)); // 3
console.log(7 % 2);             // 1`,"JavaScript'te `/` hep ondalıklı böler. Tam sayı istiyorsan sonucu `Math.floor` ile aşağı yuvarla."],py:[a`print(7 / 2)  # 3.5`,a`print(7 // 2)  # 3
print(7 % 2)   # 1`,"Tek çizgi ondalıklı, çift çizgi tam böler. Tek çizgiyle `6 / 2` bile `3.0` çıkar."],c:[a`double x = 7 / 2; // 3.0`,a`double x = 7 / 2.0; // 3.5`,"İki tam sayıyı bölersen C küsuratı atar; kutunun `double` olması bunu değiştirmez, çünkü bölme önce yapılır. Sayılardan birini ondalıklı yaz."]}),e("en-buyuk","Bir grup değere bakıp en büyüğünü ya da en küçüğünü bulur. Elle yapsan şöyle yaparsın: ilkini aklında tut, sırayla ilerle, daha büyüğünü görünce aklındakini değiştir.",["En yüksek sınav notunu bulurken","En ucuz ürünü ararken","Bir değeri sınırlarken: puan 100'ü geçmesin"],{js:[a`console.log(Math.max([3, 9, 4])); // NaN`,a`console.log(Math.max(...[3, 9, 4])); // 9`,"`Math.max` listeyi değil, tek tek sayıları ister. Üç nokta listeyi açıp sayıları tek tek verir."],py:[a`print(max([]))`,a`print(max([], default=0))  # 0`,"Boş listenin en büyüğü yoktur; Python `ValueError` verir. Liste boş olabilecekse `default` ile ne döneceğini söyle."],c:[a`int enb = 0;
for (int i = 0; i < n; i++)
    if (d[i] > enb) enb = d[i];`,a`int enb = d[0];
for (int i = 1; i < n; i++)
    if (d[i] > enb) enb = d[i];`,"Bütün sayılar eksiyse hiçbiri 0'ı geçemez ve cevap yanlış çıkar. Listenin ilk elemanıyla başla."],sql:[a`SELECT ad FROM ogrenciler
WHERE puan = MAX(puan);`,a`SELECT ad FROM ogrenciler
WHERE puan = (SELECT MAX(puan) FROM ogrenciler);`,"`WHERE` satırlara tek tek bakar, `MAX` ise bütün tabloya. Önce parantez içinde en büyüğü bul, sonra ona eşit olanı seç."]}),e("diziye-ekleme","Alışveriş listesinin sonuna bir satır eklemek gibidir. Çoğu dilde sona eklemek kolaydır; araya ya da başa eklemek ötekilerin yerini kaydırır.",["Kullanıcı girdikçe değerleri biriktirirken","Süzülen sonuçları yeni bir listede toplarken","Sepete ürün eklerken"],{js:[a`let liste = [1, 2];
liste = liste.push(3);
console.log(liste); // 3`,a`const liste = [1, 2];
liste.push(3);
console.log(liste); // [1, 2, 3]`,"`push` listenin kendisini değiştirir ve geriye yeni uzunluğu verir. Sonucu listeye yazarsan elinde liste değil, 3 sayısı kalır."],py:[a`liste = [1, 2]
liste = liste.append(3)
print(liste)  # None`,a`liste = [1, 2]
liste.append(3)
print(liste)  # [1, 2, 3]`,"`append` listeyi yerinde değiştirir ve hiçbir şey döndürmez. Başına `liste =` yazarsan listeni kaybedersin."],c:[a`int d[3] = {1, 2, 3};
d[3] = 4;`,a`int d[10] = {1, 2, 3};
int n = 3;
d[n++] = 4;`,"3 kişilik dizinin yerleri 0, 1 ve 2'dir; `d[3]` dizinin dışıdır ve başka bir bilgiyi bozar. Yeri baştan geniş aç, kaç tanesinin dolu olduğunu `n` ile say."]}),e("diziden-cikarma","Listeden bir eleman siler; arkadakiler öne kayar, yani sıra numaraları değişir. Sıraya göre mi, değere göre mi sileceğini önce kararlaştır.",["Sepetten ürün çıkarırken","Yapılacaklar listesinde biten işi silerken","Kuyruktaki ilk kişiyi alırken"],{js:[a`const l = ["a", "b", "c"];
delete l[1];
console.log(l.length); // 3`,a`const l = ["a", "b", "c"];
l.splice(1, 1);
console.log(l); // ["a", "c"]`,"`delete` içini boşaltır ama yeri bırakır; ortada delik kalır. `splice(1, 1)` “1. sıradan başla, 1 tane çıkar” demektir ve boşluğu kapatır."],py:[a`l = [1, 2, 2, 3]
for x in l:
    if x == 2:
        l.remove(x)
print(l)  # [1, 2, 3]`,a`l = [1, 2, 2, 3]
l = [x for x in l if x != 2]
print(l)  # [1, 3]`,"Üstünde gezdiğin listeden eleman silersen arkadakiler öne kayar ve biri atlanır. Kalacakları seçip yeni liste yapmak daha güvenlidir."]}),e("dizi-uzunlugu","Listede kaç eleman olduğunu söyler. Sayım 1'den, sıra numarası 0'dan başlar; bu yüzden 5 elemanlı listenin son elemanı 4. sıradadır.",["“Sepetinde 3 ürün var” yazarken","Listenin sonuna kadar dönen bir döngü kurarken","Ortalama bulmak için toplamı eleman sayısına bölerken"],{js:[a`const l = [10, 20, 30];
console.log(l[l.length]); // undefined`,a`const l = [10, 20, 30];
console.log(l[l.length - 1]); // 30`,"3 elemanın sıraları 0, 1, 2'dir; 3. sıra boştur. Son eleman her zaman `length - 1`'dedir."],py:[a`l = [10, 20, 30]
print(l[len(l)])`,a`l = [10, 20, 30]
print(l[-1])  # 30`,"Son sıra numarası uzunluktan 1 eksiktir; `l[3]` `IndexError` verir. Python'da sondan ilk eleman için `-1` yazman yeter."],c:[a`int say(int d[]) {
    return sizeof(d) / sizeof(d[0]);
}`,a`int d[] = {10, 20, 30};
int n = sizeof(d) / sizeof(d[0]); // 3
// işleve d ile birlikte n'yi de ver`,"Dizi bir işleve gidince yalnızca adresi gider, kaç elemanlı olduğu bilinmez. Uzunluğu dizinin tanımlandığı yerde hesapla ve ayrıca gönder."],sql:[a`SELECT COUNT(puan) FROM ogrenciler;
-- 4`,a`SELECT COUNT(*) FROM ogrenciler;
-- 5`,"`COUNT(puan)` puanı boş olanları saymaz; Deniz'in puanı yok. Bütün satırları saymak için `COUNT(*)` yaz."]}),e("siralama","Elemanları bir kurala göre dizer: küçükten büyüğe, A'dan Z'ye ya da senin seçtiğin bir özelliğe göre. İşin önemli kısmı “neye göre” sorusunu açıkça söylemektir.",["Puan tablosunu yüksekten düşüğe gösterirken","Ürünleri fiyata göre dizerken","Ortadaki değeri bulmadan önce"],{js:[a`console.log([10, 9, 1].sort()); // [1, 10, 9]`,a`console.log([10, 9, 1].sort((a, b) => a - b)); // [1, 9, 10]`,"Kural vermezsen JavaScript sayıları yazı gibi sıralar; `10`, `9`'dan önce gelir. `(a, b) => a - b` “küçük olan öne” kuralıdır."],py:[a`l = [3, 1, 2]
l = l.sort()
print(l)  # None`,a`l = [3, 1, 2]
l = sorted(l)
print(l)  # [1, 2, 3]`,"`l.sort()` listeyi yerinde sıralar ve bir şey döndürmez. Yeni bir liste istiyorsan `sorted(l)` kullan."],c:[a`int cmp(const void *a, const void *b) {
    return a - b;
}`,a`int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}`,"`qsort` sana sayıları değil adreslerini verir. Önce adresteki sayıyı oku, sonra hangisi büyük onu söyle."],sql:[a`SELECT ad, puan FROM ogrenciler
ORDER BY puan;`,a`SELECT ad, puan FROM ogrenciler
ORDER BY puan DESC;`,"Yön yazmazsan küçükten büyüğe sıralanır; en iyi puan en alta düşer. Büyükten küçüğe için `DESC` ekle."]}),e("donusturme-map","Listenin her elemanına aynı işlemi uygular ve sonuçlardan yeni bir liste yapar. Fabrikadaki bant gibi: üçü girer, üçü çıkar, yalnızca hepsi işlenmiştir.",["Fiyatların hepsine KDV eklerken","Öğrenci listesinden yalnızca adları alırken","Yazı olarak gelen sayıları sayıya çevirirken"],{js:[a`const a = [1, 2].map((x) => { x * 2 });
console.log(a); // [undefined, undefined]`,a`const a = [1, 2].map((x) => x * 2);
console.log(a); // [2, 4]`,"Süslü parantez açarsan sonucu `return` ile kendin vermelisin. Tek işlem için süslü paranteze gerek yok."],py:[a`print(map(str, [1, 2]))
# <map object at ...>`,a`print(list(map(str, [1, 2])))  # ['1', '2']`,"`map` işi hemen yapmaz, istendikçe verir. Hepsini görmek için `list(...)` ile listeye dök ya da `[str(x) for x in l]` yaz."]}),e("suzme-filter","Elek gibidir: listedeki her elemana bir soru sorarsın, “evet” diyenler elekte kalır. Elemanlar değişmez, yalnızca sayıları azalır.",["Yalnızca stokta olan ürünleri gösterirken","50'nin üstünde not alanları seçerken","Boş satırları atarken"],{js:[a`const a = [1, 2, 3].filter((x) => x * 2);
console.log(a); // [1, 2, 3]`,a`const a = [1, 2, 3].filter((x) => x > 1);
console.log(a); // [2, 3]`,"`filter` senden evet-hayır sorusu bekler. `x * 2` bir hesaptır ve 0 olmadıkça “evet” sayılır; hiçbir şey elenmez."],py:[a`l = [1, 2, 3]
a = [x if x > 1 for x in l]`,a`l = [1, 2, 3]
a = [x for x in l if x > 1]
print(a)  # [2, 3]`,"Eleme koşulu en sona yazılır: “her x için, eğer büyükse”. Başa yazarsan Python cümleyi anlamaz ve `SyntaxError` verir."],sql:[a`SELECT * FROM ogrenciler
WHERE puan = NULL;`,a`SELECT * FROM ogrenciler
WHERE puan IS NULL;`,"`NULL` “bilinmiyor” demektir; bilinmeyen bir şey hiçbir şeye eşit sayılmaz. Boş mu diye sormanın yolu `IS NULL`."]}),e("toplama-reduce","Bir listeyi tek bir sonuca indirir. Kumbara gibi düşün: başta boştur, her eleman geldikçe içine eklenir, sonunda elinde tek bir sayı kalır.",["Sepetin toplam tutarını bulurken","Ortalama için notları toplarken","Bütün kelimeleri tek cümlede birleştirirken"],{js:[a`console.log([].reduce((t, x) => t + x));`,a`console.log([].reduce((t, x) => t + x, 0)); // 0`,"Sondaki `0` kumbaranın başlangıç hâlidir. Yazmazsan liste boş olduğunda başlayacak bir değer bulamaz ve hata verir."],py:[a`for x in [1, 2, 3]:
    toplam = 0
    toplam += x
print(toplam)  # 3`,a`toplam = 0
for x in [1, 2, 3]:
    toplam += x
print(toplam)  # 6`,"Kumbarayı döngünün içinde sıfırlarsan her turda boşalır ve yalnızca son eleman kalır. Sıfırlamayı döngüden önce bir kez yap."],c:[a`int toplam;
for (int i = 0; i < n; i++) toplam += d[i];`,a`int toplam = 0;
for (int i = 0; i < n; i++) toplam += d[i];`,"C yeni kutuyu boşaltmaz; içinde eskiden kalma rastgele bir sayı olabilir. Toplamaya başlamadan 0 yaz."],sql:[a`SELECT ad, SUM(puan) FROM ogrenciler;`,a`SELECT sehir, SUM(puan) FROM ogrenciler
GROUP BY sehir;`,"`SUM` bütün satırları tek satıra indirir; yanındaki `ad` rastgele birinden gelir. Neye göre toplanacağını `GROUP BY` ile söyle."]}),e("dizide-arama","Listede aradığın şey var mı, varsa kaçıncı sırada, onu bulur. Bilgisayar da senin gibi yapar: baştan başlar, bulana ya da liste bitene kadar tek tek bakar.",["Bu kullanıcı adı alınmış mı bakarken","Numarası verilen öğrenciyi bulurken","Ürün sepette zaten var mı anlamak için"],{js:[a`const l = [{ id: 1 }, { id: 2 }];
console.log(l.includes({ id: 2 })); // false`,a`const l = [{ id: 1 }, { id: 2 }];
console.log(l.some((x) => x.id === 2)); // true`,"İki nesne içleri aynı olsa da ayrı nesnelerdir, `includes` eşit saymaz. Neye göre aradığını `some` ya da `find` ile söyle."],py:[a`l = ["a", "b"]
print(l.index("z"))`,a`l = ["a", "b"]
if "z" in l:
    print(l.index("z"))
else:
    print("yok")`,"`index` bulamazsa programı `ValueError` ile durdurur. Önce `in` ile var mı diye sor."],c:[a`int yer;
for (int i = 0; i < n; i++)
    if (d[i] == aranan) yer = i;`,a`int yer = -1;
for (int i = 0; i < n; i++)
    if (d[i] == aranan) { yer = i; break; }`,"Bulunamazsa `yer` rastgele bir değerle kalır. Baştan `-1` koy (“yok” anlamında) ve bulunca `break` ile dur."]}),e("tekrarlari-kaldirma","Aynı elemandan birden çok varsa yalnızca birini bırakır. Bunun için genelde “küme” kullanılır: küme, içine aynı şeyi ikinci kez almayan bir torbadır.",["Öğrencilerin hangi şehirlerden geldiğini listelerken","Aynı e-postaya iki kez yazmamak için","Metinde kaç farklı kelime var sayarken"],{js:[a`const s = new Set([1, 1, 2]);
console.log(s.length); // undefined`,a`const s = [...new Set([1, 1, 2])];
console.log(s.length); // 2`,"Küme bir liste değildir; uzunluğu `size` ile sorulur. Liste gibi kullanacaksan üç noktayla yeniden listeye çevir."],py:[a`l = ["b", "a", "b"]
print(list(set(l)))  # sırası belli olmaz`,a`l = ["b", "a", "b"]
print(list(dict.fromkeys(l)))  # ['b', 'a']`,"Küme sırayı tutmaz; aynı kod her çalıştığında farklı sırada verebilir. Sıra önemliyse `dict.fromkeys` ilk görülme sırasını korur."],sql:[a`SELECT DISTINCT ad, sehir FROM ogrenciler;`,a`SELECT DISTINCT sehir FROM ogrenciler;`,"`DISTINCT` bütün sütunlara birlikte bakar. Adlar farklı olduğu için şehirler yine tekrar eder. Yalnızca tekrarını istemediğin sütunu seç."]}),e("dizi-kopyalama","Listenin gerçekten ikinci bir örneğini çıkarır. `b = a` yazmak kopya çıkarmaz; aynı listeye ikinci bir ad takar. İkisinden birini değiştirince öteki de değişmiş görünür.",["Özgün listeyi bozmadan sıralamak istediğinde","“Geri al” için eski hâli saklarken","Listeyi bir işleve verip değişmesini istemediğinde"],{js:[a`const a = [1, 2];
const b = a;
b.push(3);
console.log(a); // [1, 2, 3]`,a`const a = [1, 2];
const b = [...a];
b.push(3);
console.log(a); // [1, 2]`,"`b = a` ikinci bir liste yapmaz, aynı listeye iki ad verir. `[...a]` elemanları yeni bir listeye dizer."],py:[a`a = [1, 2]
b = a
b.append(3)
print(a)  # [1, 2, 3]`,a`a = [1, 2]
b = a.copy()
b.append(3)
print(a)  # [1, 2]`,"Tek liste var, iki adı var. `copy()` ayrı bir liste yapar. Listenin içinde başka listeler varsa `copy.deepcopy` gerekir."],c:[a`int a[3] = {1, 2, 3}, b[3];
b = a;`,a`int a[3] = {1, 2, 3}, b[3];
memcpy(b, a, sizeof(a));`,"C'de bir diziyi `=` ile kopyalayamazsın, derleyici durdurur. `memcpy` içindekileri taşır; `string.h` gerekir."]}),e("dizi-ters","Listenin sırasını çevirir: son eleman başa, ilk eleman sona gelir. Büyükten küçüğe sıralamak değildir; yalnızca elindeki sırayı tersine döndürür.",["Son yorumu en üstte göstermek için","Geri sayım yaparken","Küçükten büyüğe sıralı listeyi ters göstermek için"],{js:[a`const a = [1, 2, 3];
const b = a.reverse();
console.log(a); // [3, 2, 1]`,a`const a = [1, 2, 3];
const b = [...a].reverse();
console.log(a); // [1, 2, 3]`,"`reverse` listenin kendisini çevirir. Eski sıra da gerekiyorsa önce kopyasını çıkar, kopyayı çevir."],py:[a`a = [1, 2, 3]
b = a.reverse()
print(b)  # None`,a`a = [1, 2, 3]
b = a[::-1]
print(b)  # [3, 2, 1]`,"`reverse()` listeyi yerinde çevirir ve bir şey döndürmez. Yeni liste istiyorsan `[::-1]` kullan."],c:[a`for (int i = n; i >= 0; i--)
    printf("%d ", d[i]);`,a`for (int i = n - 1; i >= 0; i--)
    printf("%d ", d[i]);`,"Son elemanın sırası `n` değil `n - 1`'dir. `n`'den başlarsan dizinin dışını okursun."]}),e("anahtar-deger","Telefon rehberi gibidir: ada bakar, numarayı bulursun. Listede “3. sıradaki” dersin, burada “Ada'nınki” dersin. Ada anahtar, numaraya değer denir.",["Bir kişinin adını, yaşını ve şehrini bir arada tutarken","Ürün koduna karşılık fiyatı saklarken","Ayarları adlarıyla saklamak için"],{js:[a`const kisi = { ad: "Ada" };
const alan = "ad";
console.log(kisi.alan); // undefined`,a`const kisi = { ad: "Ada" };
const alan = "ad";
console.log(kisi[alan]); // Ada`,"Noktadan sonra yazdığın sözcük aynen aranır; adı gerçekten “alan” olan bir bilgi yok. Anahtar bir değişkendeyse köşeli parantez kullan."],py:[a`kisi = {"ad": "Ada"}
print(kisi["yas"])`,a`kisi = {"ad": "Ada"}
print(kisi.get("yas", "yok"))  # yok`,"Olmayan anahtarı köşeli parantezle istersen `KeyError` alırsın. `get` bulamazsa senin verdiğin değeri döndürür."],c:[a`struct Kisi { char ad[20]; };
struct Kisi k;
k.ad = "Ada";`,a`struct Kisi { char ad[20]; };
struct Kisi k;
strcpy(k.ad, "Ada");`,"C'de sözlük yoktur, alanları olan `struct` kullanılır. Harf dizisine `=` ile yazı konmaz; harfler `strcpy` ile kopyalanır."]}),e("anahtar-var-mi","Rehberde bu ad yazılı mı diye bakar. Değeri istemeden önce sormak iyidir; olmayan bir şeyi istersen ya hata alırsın ya da boş bir cevap.",["Kelime daha önce sayıldı mı bakarken","Kullanıcı ayarı kaydetmiş mi anlamak için","Gelen veride “telefon” alanı var mı denetlerken"],{js:[a`const stok = { elma: 0 };
if (stok.elma) console.log("listede var");`,a`const stok = { elma: 0 };
if ("elma" in stok) console.log("listede var");`,"Elma listede var ama değeri 0; `if` 0'ı “hayır” sayar. Anahtarın varlığını `in` ile sor."],py:[a`stok = {"elma": 3}
print(3 in stok)  # False`,a`stok = {"elma": 3}
print("elma" in stok)      # True
print(3 in stok.values())  # True`,"`in` sözlükte yalnızca anahtarlara bakar. Değerlerin içinde arıyorsan `values()` ekle."]}),e("nesne-dolasma","Rehberin ilk sayfasından sonuna kadar gidip her adı ve numarasını sırayla okur. Her turda elinde bir çift olur: anahtar ve değeri.",["Bütün ürünleri ve fiyatlarını ekrana yazarken","Toplam stoğu bulmak için değerleri toplarken","Ayarların hepsini listelerken"],{js:[a`const f = { elma: 5 };
for (const [ad, x] of f) console.log(ad, x);`,a`const f = { elma: 5 };
for (const [ad, x] of Object.entries(f)) console.log(ad, x); // elma 5`,"`for…of` listelerde çalışır, düz nesnede “is not iterable” der. `Object.entries` nesneyi çiftlerden oluşan bir listeye çevirir."],py:[a`f = {"elma": 5}
for ad, x in f:
    print(ad, x)`,a`f = {"elma": 5}
for ad, x in f.items():
    print(ad, x)  # elma 5`,"Sözlüğü doğrudan dolaşırsan yalnızca anahtarlar gelir. Anahtar ve değeri birlikte almak için `items()` ekle."]}),e("sayma","Sınıf başkanı seçiminde tahtaya çentik atmak gibidir: her oy geldikçe o adın yanına bir çentik eklersin. Ad ilk kez geliyorsa önce adını yazarsın.",["Metinde en çok geçen kelimeyi bulurken","Anket cevaplarını sayarken","Her şehirden kaç kişi var çıkarırken"],{js:[a`const s = {};
for (const h of "aab") s[h]++;
console.log(s); // { a: NaN, b: NaN }`,a`const s = {};
for (const h of "aab") s[h] = (s[h] || 0) + 1;
console.log(s); // { a: 2, b: 1 }`,"İlk karşılaşmada `s[h]` henüz yoktur; olmayan bir şeye 1 eklenince `NaN` çıkar. `|| 0` “yoksa sıfırdan başla” der."],py:[a`s = {}
for h in "aab":
    s[h] += 1`,a`s = {}
for h in "aab":
    s[h] = s.get(h, 0) + 1
print(s)  # {'a': 2, 'b': 1}`,"Harf ilk kez geldiğinde sözlükte yoktur ve `KeyError` çıkar. `get(h, 0)` yoksa 0 sayar."],sql:[a`SELECT sehir, COUNT(*) FROM ogrenciler;`,a`SELECT sehir, COUNT(*) FROM ogrenciler
GROUP BY sehir;`,"`GROUP BY` olmadan bütün tablo tek grup sayılır ve tek satır gelir. Her şehir için ayrı sayım istediğini böyle söylersin."]}),e("gruplama","Çamaşırları renklerine göre sepetlere ayırmak gibidir. Her eleman kendi sepetine gider; sonunda elinde adları olan birkaç küçük liste kalır.",["Öğrencileri şehirlerine göre ayırırken","Harcamaları aylara göre toplarken","Ürünleri kategorileriyle listelerken"],{js:[a`const g = {};
for (const k of ["ali", "ada"]) g[k[0]].push(k);`,a`const g = {};
for (const k of ["ali", "ada"]) (g[k[0]] ||= []).push(k);
console.log(g); // { a: ["ali", "ada"] }`,"Sepet henüz yokken içine bir şey koyamazsın, hata alırsın. `||= []` “yoksa boş sepet koy” demektir."],py:[a`g = {}
for k in ["ali", "ada"]:
    g[k[0]].append(k)`,a`g = {}
for k in ["ali", "ada"]:
    g.setdefault(k[0], []).append(k)
print(g)  # {'a': ['ali', 'ada']}`,"İlk elemanda sepet henüz yoktur ve `KeyError` gelir. `setdefault` sepet yoksa boş bir liste koyar, varsa olanı verir."],sql:[a`SELECT sehir, AVG(puan) FROM ogrenciler
WHERE AVG(puan) > 80 GROUP BY sehir;`,a`SELECT sehir, AVG(puan) FROM ogrenciler
GROUP BY sehir HAVING AVG(puan) > 80;`,"`WHERE` gruplar oluşmadan önce çalışır, ortalama o sırada belli değildir. Grup sonuçlarını elemek için `HAVING` kullan."]})})();
