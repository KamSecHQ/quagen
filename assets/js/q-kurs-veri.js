(function(e){const a=String.raw;e.kursVeri=[{dil:"cpp",calisir:!1,komut:"g++ -std=c++17 main.cpp -o program && ./program",dersler:[{ne:["Bir haftanın harcamalarını saklayacaksın ama kaç tane olacağını bilmiyorsun. Sıradan dizi (`int a[7]`) boyunu baştan ister ve sonra büyümez. `std::vector` ise eleman ekledikçe kendiliğinden büyüyen bir listedir.","Elemanlar sıra numarasıyla okunur ve numara **sıfırdan** başlar. Bunun nedeni şu: numara, baştan kaç adım ilerleyeceğini söyler. İlk elemana ulaşmak için hiç ilerlemezsin, o yüzden numarası 0'dır.","Bir elemanı `v[1]` ya da `v.at(1)` ile okursun. Fark, olmayan bir sırayı istediğinde ortaya çıkar: `at` programı açık bir hatayla durdurur, `[]` ise hiçbir şey söylemeden anlamsız bir değer verebilir. Öğrenirken `at` daha güvenlidir."],ornek:a`#include <iostream>
#include <vector>

int main() {
    std::vector<int> gider{40, 70};
    gider.push_back(25);
    std::cout << gider.at(0) << "\n";
    std::cout << gider.size() << "\n";
}`,cikti:`40
3`,adim:[["std::vector<int> gider{40, 70};","İçinde tam sayı tutan bir liste kurulur. Şu an iki eleman var: 0. sırada 40, 1. sırada 70."],["gider.push_back(25);","25 listenin sonuna eklenir. Liste artık 40, 70, 25 oldu; 25'in sırası 2."],["gider.at(0)","Sıfırıncı sıradaki eleman okunur: 40."],["gider.size()","Eleman sayısını verir: 3. Son elemanın sırası ise 2'dir, yani her zaman `size() - 1`."]],hata:["`v.at(v.size())` son elemanı vermez. Üç elemanlı listede sıralar 0, 1, 2'dir; 3 numaralı eleman yoktur ve program hata verip durur. Son eleman için `v.at(v.size() - 1)` ya da `v.back()` yaz."],neden:["Liste `{4,7}` ile kurulur. İçinde iki eleman var: önce 4, sonra 7.","`push_back(2)` yeni elemanı **sona** ekler. Liste 4, 7, 2 olur; öndekilerin yeri değişmez.","`v.at(1)` “1 numaralı sırada duran değeri ver” demektir.","Numaralar 0'dan başlar: 0 numarada 4 var, 1 numara baştan **ikinci** elemandır.","İkinci eleman 7."],yanlis:{4:"4, 0 numaralı eleman. Sıra numarası 1'den değil 0'dan başlar; `at(1)` ikinci elemanı ister.",2:"2 sona eklendi, sırası 2 oldu. `at(1)` ortadaki elemanı ister.",1:"1, elemanın kendisi değil sıra numarası. O sırada duran değeri yaz."},soru:{k:`std::vector<int> v{5, 8, 3};
v.push_back(9);
std::cout << v.size() << v.back();`,s:"Ekranda yan yana ne görünür?",c:"49",y:{39:"`push_back` bir eleman daha ekledi; artık üç değil dört eleman var.","4 9":"Değerler doğru. Ama arada boşluk yazdıran bir şey yok, o yüzden bitişik çıkar: 49.",43:"`back()` son elemanı verir. Son eleman artık 3 değil, sonradan eklenen 9."},n:["İlk satırda liste kuruldu: 5, 8, 3. İçinde üç eleman var.","`push_back(9)` listenin **sonuna** bir eleman ekler. Liste artık 5, 8, 3, 9.","`v.size()` kaç eleman olduğunu, `v.back()` ise en sondaki elemanı verir.",'`<<` yalnızca verdiğini yazar, araya kendiliğinden boşluk koymaz. Boşluk isteseydin `<< " " <<` yazman gerekirdi.',"Önce eleman sayısı 4, hemen yanına son eleman 9 yazılır: 49."]},yap:{istek:"Not listesine 90 ekle, sonra kaç not olduğunu yazdır.",bas:a`#include <iostream>
#include <vector>

int main() {
    std::vector<int> notlar{70, 85};
    // 1) sona 90 ekle
    // 2) eleman sayısını yazdır
}`,coz:a`#include <iostream>
#include <vector>

int main() {
    std::vector<int> notlar{70, 85};
    notlar.push_back(90);
    std::cout << notlar.size();
}`,cikti:"3",kontrol:[[/notlar\.push_back\(90\);/,"Listeye 90 eklenmiyor. Sona ekleme satırı: listenin adı, nokta, `push_back`, parantez içinde değer ve noktalı virgül.",["Bu satır olmadan liste 70 ve 85 ile kalır; sayısı 3 değil 2 çıkar.","`push_back` yeni elemanı sona koyar ve listeyi kendisi büyütür. Yer ayırman gerekmez."]],[/cout<<notlar\.size\(\)/,"Eleman sayısı yazdırılmıyor. `std::cout <<` ile listenin `size()` sonucunu yazdır.",["Listeye eklemek ekranda bir şey göstermez. Program sessizce biter.","`size()` sayıyı bulur, `std::cout <<` ekrana yazar. İkisi ayrı iş."]]],ipucu:"Ekleme `notlar.push_back(...)`, sayma `notlar.size()`. İkisi de listenin adından sonra nokta ile çağrılır."}},{ne:["Bir değişkeni fonksiyona verdiğinde C++ onun **kopyasını** çıkarır. Fonksiyon kopyayı değiştirir, seninki olduğu gibi kalır. Bazen istediğin budur, bazen de asıl değişkenin değişmesini istersin.","Referans, var olan bir değişkene takılan ikinci addır. `int& r = x;` yazınca yeni bir kutu oluşmaz; `r` ve `x` aynı kutunun iki adıdır. Birini değiştirirsen diğerinden de yeni değeri okursun.","`&` işareti türün yanına yazılır. Fonksiyonda `void ekle(int& a)` dersen fonksiyon asıl değişkenle çalışır. `void ekle(int a)` dersen kopyasıyla çalışır. Bütün fark bu tek işarettir."],ornek:a`#include <iostream>

void kopyayaEkle(int a) { a += 10; }
void aslinaEkle(int& a) { a += 10; }

int main() {
    int puan = 50;
    kopyayaEkle(puan);
    std::cout << puan << "\n";
    aslinaEkle(puan);
    std::cout << puan << "\n";
}`,cikti:`50
60`,adim:[["void kopyayaEkle(int a)","`&` yok: `a`, gelen değerin kopyasıdır."],["kopyayaEkle(puan);","Kopya 60 olur ve fonksiyon bitince silinir. `puan` hâlâ 50, ekrana 50 yazılır."],["void aslinaEkle(int& a)","`&` var: `a`, `puan` değişkeninin ikinci adıdır."],["aslinaEkle(puan);","`a += 10` doğrudan `puan`ı değiştirir. Ekrana 60 yazılır."]],hata:["`int& r;` tek başına yazılamaz. Referans bir şeyin ikinci adıdır; ortada asıl değişken yokken ikinci ad da olmaz. Her zaman `int& r = x;` gibi bir değişkene bağlayarak başlat."],neden:["`int x=4;` x adında bir kutu açar ve içine 4 koyar.","`int& r=x;` satırındaki `&` “yeni kutu açma” demektir. r, x kutusunun ikinci adıdır.","`r*=3` “r'yi 3 ile çarp, sonucu yine r'ye koy” demektir.","r ile x aynı kutu olduğu için değişen x'tir.","Kutuda 4 vardı: 4 × 3 = 12."],yanlis:{4:"4 kalması için r'nin kopya olması gerekirdi. `int&` kopya çıkarmaz, r değişince x de değişir.",7:"`*=` toplama değil çarpma yapar: 4 × 3.",3:"3 çarpanın kendisi. Kutudaki 4, 3 ile çarpılır."},soru:{k:`int a = 5;
int b = a;
int& c = a;
b = 1;
c = 9;`,s:"En sonda a kaç olur?",c:"9",y:{5:"`c` a'nın ikinci adı. `c = 9` yazmak a'ya 9 yazmaktır.",1:"`b` kopyadır (`&` yok). `b = 1` a'yı etkilemez."},n:["`int b = a;` satırında `&` yok. b, a'nın o anki değerini alan **ayrı** bir kutudur.","`int& c = a;` satırında `&` var. c yeni bir kutu değildir, a kutusunun ikinci adıdır.","`b = 1` yalnızca b kutusunu değiştirir. a'da hâlâ 5 durur.","`c = 9` c'nin gösterdiği kutuya, yani a'ya yazar. a artık 9."]},yap:{istek:"`ikiKat` fonksiyonu verilen değişkenin kendisini iki katına çıkarsın. Şu an kopyayı değiştirdiği için ekrana 7 yazılıyor; 14 yazılmalı.",bas:a`#include <iostream>

void ikiKat(int a) {
    a = a * 2;
}

int main() {
    int sayi = 7;
    ikiKat(sayi);
    std::cout << sayi;
}`,coz:a`#include <iostream>

void ikiKat(int& a) {
    a = a * 2;
}

int main() {
    int sayi = 7;
    ikiKat(sayi);
    std::cout << sayi;
}`,cikti:"14",kontrol:[[/voidikiKat\(int&a\)/,"Fonksiyon hâlâ kopyayla çalışıyor. Parametrenin türüne, `int` sözcüğünün hemen ardına tek bir işaret eklemen gerekiyor.",["Şu an `a`, `sayi` değişkeninin **kopyası**. Kopya 14 olur ve işlev bitince silinir; `sayi` 7 kalır.","`&` işareti “kopya alma, aynı kutuyu kullan” demektir. O zaman `a` değişince `sayi` da değişir."]],[/ikiKat\(sayi\);/,"Fonksiyon `main` içinde çağrılmalı: `ikiKat(sayi);`",["Bir işlevi yazmak onu çalıştırmaz; tarif gibi bekler.","`ikiKat(sayi);` satırı olmadan `sayi` hiç değişmez ve ekranda 7 görürsün."]]],ipucu:"Değişecek tek yer parantezin içi: `int a`. Örnekteki iki fonksiyonun başını yan yana karşılaştır."}},{ne:["Bir listeyi toplamak, sıralamak, içinde arama yapmak her programda lazım olur. C++ bunları hazır verir: `std::sort` sıralar, `std::find` arar, `std::accumulate` toplar.","Hepsi aynı biçimde çalışır: nereden başlayacağını ve nerede duracağını söylersin. `v.begin()` ilk elemanın yeridir. `v.end()` ise son elemanın **bir sonrasıdır**; orada eleman yoktur, yalnızca “buraya gelince dur” işaretidir.","`accumulate` üçüncü bir değer daha ister: toplamaya kaçtan başlayacağı. Genelde 0 verilir. 100 verirsen sonuç, elemanların toplamından 100 fazla çıkar."],ornek:a`#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> v{30, 10, 20};
    std::sort(v.begin(), v.end());
    int toplam = std::accumulate(v.begin(), v.end(), 0);
    std::cout << v.at(0) << " " << toplam;
}`,cikti:"10 60",adim:[["#include <algorithm>","`sort` bu dosyadan gelir. `accumulate` ise `<numeric>` içindedir; unutursan derleyici onu tanımaz."],["std::sort(v.begin(), v.end());","Liste küçükten büyüğe dizilir: 10, 20, 30. Listenin kendisi değişir."],["std::accumulate(v.begin(), v.end(), 0)","0'dan başlar: 0+10=10, 10+20=30, 30+30=60."],["v.at(0)","Sıralamadan sonra ilk eleman en küçük olandır: 10."]],hata:["Ondalıklı sayıları `accumulate(..., 0)` ile toplarsan kesirli kısımlar kaybolur, çünkü 0 bir tam sayıdır ve toplam da tam sayı olarak tutulur. `0.0` yaz."],neden:["`accumulate` elemanları tek tek ekleyerek toplar. Üçüncü değer toplamanın **başlangıcıdır**: burada 5.","İlk eleman eklenir: 5 + 4 = 9.","İkinci eleman eklenir: 9 + 7 = 16.","`v.end()` son elemandan **sonrasını** gösterir; yani sondaki 2 de toplanır.","16 + 2 = 18."],yanlis:{13:"Elemanların toplamı 13. Ama toplama 0'dan değil 5'ten başlıyor.",16:"Son eleman olan 2'yi atladın. `end()` son elemandan sonrasını gösterir, yani 2 de dâhildir.",5:"5 yalnızca başlangıç değeri; üstüne elemanlar eklenir."},soru:{k:`std::vector<int> v{8, 3, 5};
std::sort(v.begin(), v.end());
std::cout << v.at(1);`,s:"Ekrana ne yazılır?",c:"5",y:{3:"3 sıralamadan önce 1 numaradaydı. `sort` listeyi değiştirdi: 3, 5, 8.",8:"8 en büyük olduğu için sona, 2 numaraya gitti."},n:["Liste başta 8, 3, 5 sırasında.","`std::sort` baştan sona küçükten büyüğe dizer ve listenin **kendisini** değiştirir.","Yeni sırayı kendin yaz: en küçük başa, en büyük sona gelir.","`v.at(1)` 1 numaralı elemanı ister. Numaralar 0'dan başladığı için bu, baştan **ikinci** elemandır.","Sıralı liste 3, 5, 8. İkinci eleman 5."]},yap:{istek:"Harcamaların toplamını `toplam` değişkenine hesapla. Döngü yazma, hazır `std::accumulate` fonksiyonunu kullan.",bas:a`#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> gider{40, 25, 60};
    int toplam = 0; // burayı değiştir
    std::cout << toplam;
}`,coz:a`#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> gider{40, 25, 60};
    int toplam = std::accumulate(gider.begin(), gider.end(), 0);
    std::cout << toplam;
}`,cikti:"125",kontrol:[[/accumulate\(/,"`std::accumulate` kullanılmamış. `toplam =` işaretinden sonra onu çağır.",["`toplam` 0 verilmiş ve kimse değiştirmiyor; ekranda 0 görürsün.","`std::accumulate` baştan sona gidip elemanları birbirine ekleyen hazır işlevdir. Döngüyü senin yerine o yazar."]],[/accumulate\(gider\.begin\(\),gider\.end\(\),/,"Hangi aralığın toplanacağını söyle: önce `gider.begin()`, sonra `gider.end()`.",["İşlev hangi listenin toplanacağını kendiliğinden bilemez; ona başlangıcı ve bitişi vermelisin.","`begin()` ilk elemanı, `end()` sonuncudan bir sonrasını gösterir. İkisi arasında bütün liste vardır."]],[/accumulate\(gider\.begin\(\),gider\.end\(\),0\);/,"Üçüncü değer başlangıçtır. Toplama 0'dan başlamalı; satır `);` ile bitmeli.",["Toplama bir sayının **üstüne** yapılır. 0 dersen sonuç yalnızca elemanların toplamıdır: 40 + 25 + 60 = 125.","Başka bir sayı yazarsan sonuç o kadar kayar."]]],ipucu:"Üç şey verilir: başlangıç yeri, bitiş yeri, toplamanın başlayacağı sayı."}}],proje:{amac:"Günlük harcamaları tutan, toplamı ve ortalamayı hesaplayan, ortalamanın üstündeki günleri gösteren küçük bir program yazacaksın. Üç derste öğrendiklerinin hepsi bunun içinde.",fark:{"Toplam: 500\nOrtalama: 100\nGün 1: 120\nGün 3: 200":["Harcamalar doğru, gün numaraları bir eksik. Liste numaraları 0'dan başlar, insanlar günleri 1'den sayar.","Ekrana yazarken numaraya bir ekle: `i + 1`. Listeden okurken `i` olarak kalsın."],"Toplam: 500\nOrtalama: 100\nGün 1: 40\nGün 3: 60\nGün 5: 80":["Ortalamanın **altındaki** günler çıktı; karşılaştırma ters.","İstenen, ortalamayı aşan günler: harcama `>` ortalama."]},adimlar:["Beş günün harcamasını bir `std::vector<int>` içine koy: 40, 120, 60, 200, 80.","`std::accumulate` ile toplamı bul ve yazdır: 500.","Toplamı `gider.size()` değerine böl, ortalamayı yazdır: 100.","Bir `for` döngüsüyle günleri gez. Ortalamadan büyük olanların gün numarasını yazdır. İnsanlar 1'den sayar, o yüzden `i + 1` yaz."],bas:a`#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> gider{40, 120, 60, 200, 80};
    // toplamı bul ve yazdır
    // ortalamayı bul ve yazdır
    // ortalamanın üstündeki günleri yazdır
}`,coz:a`#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> gider{40, 120, 60, 200, 80};
    int toplam = std::accumulate(gider.begin(), gider.end(), 0);
    int ortalama = toplam / static_cast<int>(gider.size());
    std::cout << "Toplam: " << toplam << "\n";
    std::cout << "Ortalama: " << ortalama << "\n";
    for (std::size_t i = 0; i < gider.size(); i++) {
        if (gider.at(i) > ortalama) {
            std::cout << "Gün " << i + 1 << ": " << gider.at(i) << "\n";
        }
    }
}`,cikti:`Toplam: 500
Ortalama: 100
Gün 2: 120
Gün 4: 200`}},{dil:"java",calisir:!1,komut:"java Main.java",dersler:[{ne:["Aynı türden birkaç değeri tek ad altında tutmak için dizi kullanırsın. `int[] a = {6, 3, 8};` üç tam sayılık bir dizidir. Boyu kurulduğu anda belli olur ve sonradan değişmez.","Elemanlar 0'dan başlayan sıra numarasıyla okunur: `a[0]` ilk, `a[1]` ikinci elemandır. `a.length` ise eleman **sayısını** verir.","Sayı ile sıra numarasını karıştırmak en sık yapılan hatadır. Üç eleman varsa numaralar 0, 1, 2'dir. Yani son elemanın numarası her zaman `length - 1` olur."],ornek:a`public class Main {
    public static void main(String[] args) {
        int[] puan = {60, 85, 40};
        System.out.println(puan.length);
        puan[2] = 75;
        for (int i = 0; i < puan.length; i++) {
            System.out.println(i + ": " + puan[i]);
        }
    }
}`,cikti:`3
0: 60
1: 85
2: 75`,adim:[["int[] puan = {60, 85, 40};","Üç elemanlı dizi kurulur. Numaralar: 0→60, 1→85, 2→40."],["puan.length","Eleman sayısı: 3. Parantez yok, çünkü `length` dizide bir fonksiyon değil, özelliktir."],["puan[2] = 75;","2 numaralı elemanın yeni değeri 75 olur. 40 artık yok."],["i < puan.length","Döngü 0, 1, 2 için çalışır; `i` 3 olunca durur. `<=` yazsaydık olmayan `puan[3]` istenirdi."]],hata:["`a[a.length]` yazarsan program `ArrayIndexOutOfBoundsException` ile durur. Anlamı: “dizinin sınırı dışında bir numara istedin”. Eksik olan `- 1`."],neden:["Dizide üç eleman var: 6, 3 ve 8. `a.length` eleman sayısını verir: 3.","Köşeli ayracın içi önce hesaplanır: `a.length-1`, yani 3 − 1 = 2.","Şimdi soru `a[2]` oldu: 2 numaralı eleman hangisi?","Numaralar 0'dan başlar: 6'nın numarası 0, 3'ün numarası 1.","2 numarada son eleman durur: 8. `length-1` bu yüzden her zaman son elemanı verir."],yanlis:{3:"3 hem eleman sayısı hem de 1 numaralı eleman. İstenen `a[2]`; saymaya 0'dan başla.",2:"2, elemanın numarası. O numarada duran değeri yaz.",6:"6 ilk eleman, numarası 0."},soru:{k:`int[] a = {5, 9, 4, 7};
a[1] = a[3];
System.out.println(a[1] + a[2]);`,s:"Ekrana ne yazılır?",c:"11",y:{13:"`a[1]` artık 9 değil. İkinci satır oraya `a[3]` değerini, yani 7'yi koydu.",12:"Numaralar 0'dan başlar: `a[2]` üçüncü eleman olan 4'tür."},n:["Numaralar 0'dan başlar: `a[0]` 5, `a[1]` 9, `a[2]` 4, `a[3]` 7.","`a[1] = a[3]` sağdakini okur, soldakine yazar. 1 numaralı kutudaki 9 gider, yerine 7 gelir.","Dizi artık 5, 7, 4, 7. `a[3]` değişmedi, çünkü ondan yalnızca okundu.","`a[1] + a[2]` yeni değerleri toplar: 7 + 4 = 11."]},yap:{istek:"Dizinin son elemanını yazdır. Dizinin boyu değişse de doğru çalışmalı, bu yüzden numarayı elle yazma.",bas:a`public class Main {
    public static void main(String[] args) {
        int[] sicaklik = {18, 21, 25, 19};
        // son elemanı yazdır
    }
}`,coz:a`public class Main {
    public static void main(String[] args) {
        int[] sicaklik = {18, 21, 25, 19};
        System.out.println(sicaklik[sicaklik.length - 1]);
    }
}`,cikti:"19",kontrol:[[/System\.out\.println\(/,"Ekrana yazdıran satır yok. `System.out.println(...)` kullan.",["Bir değeri bulmak onu göstermez.","`System.out.println(...)` parantezinin içindekini ekrana yazar, sonra alt satıra geçer."]],[/sicaklik\[sicaklik\.length-1\]/,"Son elemanın numarasını dizinin boyundan bul: boy eksi bir. Köşeli parantezin içine bu hesabı yaz.",["Dört eleman var ama numaralar 0'dan başladığı için sonuncusu 3 numara. Boy eksi bir bu yüzden doğru.","Elle 3 yazsan bugün çalışır; diziye bir gün daha eklenince yanlış elemanı gösterir. `sicaklik[sicaklik.length]` ise dizinin dışına çıkar ve program hata verir."]],[/println\(sicaklik\[sicaklik\.length-1\]\);/,"Son elemanı `println` parantezinin içine koy ve satırı `;` ile bitir.",["Doğru elemanı buldun, şimdi yazdırılması gerekiyor.","`println` yalnızca kendi parantezinin içindekini yazar."]]],ipucu:"`sicaklik[ ? ]` içindeki soru işaretinin yerine `sicaklik.length` ile yapılan bir çıkarma gelecek."}},{ne:["Java'da `int` gibi basit değerler değişkenin içinde durur. Diziler ve nesneler ise bellekte bir yerde durur; değişken yalnızca onun **adresini** tutar.","Bu yüzden `b = a` yazınca dizi kopyalanmaz, adres kopyalanır. Aynı evin iki anahtarı gibi düşün: biri içeride bir şeyi değiştirirse, öbür anahtarla giren de değişikliği görür.","Kendi türünü `class` ile tanımlarsın. Sınıf bir kalıptır, `new` ile o kalıptan nesne üretirsin. Her `new` yeni bir ev demektir."],ornek:a`public class Main {
    static class Kitap {
        String ad;
        boolean rafta = true;
        Kitap(String ad) { this.ad = ad; }
    }

    public static void main(String[] args) {
        Kitap a = new Kitap("Nutuk");
        Kitap b = a;
        Kitap c = new Kitap("Nutuk");
        b.rafta = false;
        System.out.println(a.rafta);
        System.out.println(c.rafta);
    }
}`,cikti:`false
true`,adim:[["Kitap(String ad) { this.ad = ad; }","Nesne kurulurken çalışır. `this.ad` nesnenin alanı, sağdaki `ad` dışarıdan gelen değerdir."],["Kitap b = a;","Yeni kitap oluşmaz. `b`, `a` ile aynı kitabı gösterir."],['Kitap c = new Kitap("Nutuk");',"`new` var: adı aynı olsa da bu ayrı bir kitaptır."],["b.rafta = false;","`a` ile `b` aynı kitap olduğu için `a.rafta` da false okunur. `c` ayrı olduğundan true kalır."]],hata:['İki metni `==` ile karşılaştırma. `==` “aynı nesne mi” diye sorar, içeriğe bakmaz. İçeriği karşılaştırmak için `ad.equals("Nutuk")` yaz.'],neden:["`int[] a={3};` tek elemanlı bir dizi kurar. a bu dizinin **yerini** bilir.","`int[] b=a;` diziyi çoğaltmaz, yalnızca yerini kopyalar. İki ad, tek dizi.","`b[0]++` dizinin ilk elemanını bir artırır.","a da aynı diziye baktığı için değişikliği görür.","3 bir artınca 4 olur; `a[0]` 4 okunur."],yanlis:{3:"3 kalması için b'nin ayrı bir dizi olması gerekirdi. `b=a` diziyi değil adresini kopyalar.",1:"`++` değeri 1 yapmaz, 1 artırır: 3 → 4."},soru:{k:`int x = 3;
int y = x;
y++;
System.out.println(x);`,s:"Ekrana ne yazılır?",c:"3",y:{4:"Bu kez dizi değil `int` var. `int` değeri kopyalanır; y'yi artırmak x'i değiştirmez."},n:["`int` basit bir sayıdır. `int y = x;` x'in içindeki sayıyı y'ye **kopyalar**.","Artık iki ayrı kutu var ve ikisinde de aynı sayı duruyor.","`y++` yalnızca y kutusunu bir artırır. Dizilerde iki ad aynı diziyi gösterebilirdi; `int` için böyle bir ortaklık yoktur.","`println(x)` x'i yazar. Ona kimse dokunmadı: 3."]},yap:{istek:"`oduncVer` metodunu tamamla. Kitap raftaysa onu raftan çıkar ve `true` döndür. Rafta değilse hiçbir şeyi değiştirmeden `false` döndür.",bas:a`public class Main {
    static class Kitap {
        boolean rafta = true;

        boolean oduncVer() {
            // burayı tamamla
            return false;
        }
    }

    public static void main(String[] args) {
        Kitap k = new Kitap();
        System.out.println(k.oduncVer());
        System.out.println(k.oduncVer());
    }
}`,coz:a`public class Main {
    static class Kitap {
        boolean rafta = true;

        boolean oduncVer() {
            if (rafta) {
                rafta = false;
                return true;
            }
            return false;
        }
    }

    public static void main(String[] args) {
        Kitap k = new Kitap();
        System.out.println(k.oduncVer());
        System.out.println(k.oduncVer());
    }
}`,cikti:`true
false`,kontrol:[[/if\((this\.)?(!)?rafta(==(true|false))?\)/,"Önce kitabın rafta olup olmadığına bakmalısın: `if (rafta)`.",["Kitabın rafta olup olmadığını sormadan karar veremezsin: aynı kitap iki kişiye birden verilebilir.","`if (rafta)` içindekiler yalnızca kitap raftayken çalışır."]],[/[;{}](this\.)?rafta=false;/,"Ödünç verilen kitap raftan çıkmalı: `rafta` alanını `false` yap.",["Bu satır olmadan kitap ödünç verilse de rafta görünür. İkinci denemede de `true` çıkar, oysa `false` bekleniyor.","Nesne, kendi durumunu değiştirerek olanı hatırlar."]],[/returntrue;/,"İşlem başarılı olduğunda `true` döndürülmeli.",["Metot hep `false` döndürürse çağıran kişi işlemin başarılı olduğunu anlayamaz.","`true` döndüren satır `if` bloğunun içinde, raftan çıkarmanın hemen ardında durmalı: `return` metodu orada bitirir."]],[/returnfalse;/,"Kitap rafta değilse `false` döndürülmeli.",["Metot her durumda bir cevap vermeli. Kitap rafta değilken cevap yoksa Java programı derlemez.","Bu satır `if` bloğunun **dışında**, en sonda durur."]]],ipucu:"Koşulun içinde iki iş var: önce `rafta` değişir, sonra sonuç döner. `return` metodu bitirir, ondan sonraki satır çalışmaz."}},{ne:["Bir listeden bazı elemanları seçip saymak ya da dönüştürmek istediğinde döngü yazabilirsin. Akış (`stream`) aynı işi daha kısa ve okunur yazmanın yoludur.","Akışı bir üretim bandı gibi düşün. `filter` banttan yalnızca koşulu sağlayanları geçirir. `map` geçen her elemanı başka bir şeye çevirir. Sondaki `count`, `sum` ya da `toList` sonucu toplar.","`x -> x > 4` kısa yazılmış bir fonksiyondur: “x verildiğinde, x 4'ten büyük mü diye bak”. Okun solu gelen eleman, sağı ne yapılacağıdır. Bant, sondaki işlem istenene kadar hiç çalışmaz."],ornek:a`import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> fiyat = List.of(10, 25, 40, 5);
        long pahali = fiyat.stream().filter(x -> x > 20).count();
        int toplam = fiyat.stream().filter(x -> x > 20).mapToInt(x -> x * 2).sum();
        System.out.println(pahali);
        System.out.println(toplam);
    }
}`,cikti:`2
130`,adim:[[".filter(x -> x > 20)","10 geçmez, 25 geçer, 40 geçer, 5 geçmez. Bantta 25 ve 40 kalır."],[".count()","Geçenleri sayar: 2. Sonuç `long` türündedir."],[".mapToInt(x -> x * 2)","25 → 50, 40 → 80 olur."],[".sum()","50 + 80 = 130."]],hata:["`filter` listenin kendisini değiştirmez. `fiyat` hâlâ dört elemanlıdır. Süzülmüş hâli kullanmak istiyorsan sonucu bir değişkene ata."],neden:["`filter(x -> x>4)` her elemana aynı soruyu sorar: 4'ten büyük mü?","1 küçük, elenir. 4 de elenir: bir sayı kendisinden büyük değildir. Eşiti de istesek `>=` yazardık.","5 ve 8 geçer.","`count()` geçenleri toplamaz, **kaç tane** olduklarını sayar.","Geçen eleman sayısı 2."],yanlis:{3:"4'ü de saydın. `>` “büyük” demektir, eşit olan geçmez. Eşiti de istesek `>=` yazardık.",13:"Elemanları topladın. `count` toplamaz, kaç tane olduğunu sayar.",4:"4 listenin tamamı. `filter` bir kısmını eledi."},soru:{k:`List.of(2, 3, 4).stream()
    .filter(x -> x % 2 == 0)
    .mapToInt(x -> x * 10)
    .sum();`,s:"Sonuç kaçtır?",c:"60",y:{90:"3'ü de aldın. `x % 2 == 0` yalnızca çift sayıları geçirir.",6:"Geçenleri topladın ama `mapToInt` her birini önce 10 ile çarpıyor.",2:"2 geçen eleman sayısı. Sondaki işlem `sum`, yani toplama."},n:["`filter` bir elek gibidir: koşula uyanlar geçer. `x % 2 == 0`, “ikiye bölününce kalan 0”, yani çift sayı demektir.","2 ve 4 çift olduğu için geçer, 3 elenir.","`mapToInt(x -> x * 10)` geçenlerin her birini 10 ile çarpar: 20 ve 40.","`sum()` kalanları toplar: 20 + 40 = 60."]},yap:{istek:"18 yaş ve üstündeki kişileri say. 18 yaşındakiler de sayılmalı.",bas:a`import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> yaslar = List.of(15, 18, 22, 17, 30);
        long yetiskin = 0; // burayı değiştir
        System.out.println(yetiskin);
    }
}`,coz:a`import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> yaslar = List.of(15, 18, 22, 17, 30);
        long yetiskin = yaslar.stream().filter(y -> y >= 18).count();
        System.out.println(yetiskin);
    }
}`,cikti:"3",kontrol:[[/yaslar\.stream\(\)/,"Önce listeden akış aç: `yaslar.stream()`.",["Şu an `yetiskin` 0 verilmiş; liste hiç okunmuyor.","Akış, listenin elemanlarını sırayla bir banda koyar. `filter` ve `count` bu bandın üstünde çalışır."]],[/\.filter\(\(?(\w+)\)?->(\1>=18|\1>17|18<=\1)\)/,"Koşulu kontrol et. `filter` içinde “18 ya da daha büyük” demelisin; `> 18` yazarsan 18 yaşındakiler elenir.",["`filter` her yaşa koşulu sorar; “evet” olanlar geçer, “hayır” olanlar elenir.","`>` “büyük” demektir, eşiti almaz. `>=` “büyük ya da eşit” demektir, 18 de geçer."]],[/\.count\(\);/,"Sonunda geçenleri saydır: `.count();`",["Süzgeç sana sayı değil, geçen elemanların akışını verir. Onu `long` türündeki bir sayıya koyamazsın.","`count()` akışı bitirir ve kaç eleman geçtiğini söyler: 18, 22 ve 30, yani 3."]]],ipucu:"Üç parça nokta ile art arda gelir: akışı aç, süz, say."}}],proje:{amac:"Kitap ödünç verip geri alan, rafta olmayan kitabı reddeden küçük bir kütüphane yazacaksın. Bu, nesneleri gerçek bir işte kullanmanın en kısa yolu.",fark:{"true\ntrue\n2\n2":["Aynı kitap iki kez ödünç verildi: ikinci deneme de `true` dedi.","Kitap verilince `rafta` alanı değişmiyor, bu yüzden hep raftaymış gibi görünüyor.","`true` döndürmeden hemen önce `rafta = false;` yaz."],"true\nfalse\n1\n1":["İlk üç satır doğru. Son satırda raftaki kitap sayısı 2 olmalıydı, 1 kaldı.","Kitap geri alındı ama rafa dönmedi: `iadeAl` içinde `rafta = true;` olmalı."],"true\nfalse\n1\n0":["Ödünç verme doğru çalışıyor. Son iki satırda **dışarıdaki** kitapları saymışsın.","`!` koşulu ters çevirir. Raftakiler için koşul yalnızca `k.rafta` olmalı."],"false\nfalse\n2\n2":["Raftaki kitap verilmedi: ilk deneme de `false` dedi.","Koşul ters. Kitap rafta **değilse** `false` dönmeli; `!` işareti “değil” demektir."]},adimlar:["`Kitap` sınıfında `ad` ve `rafta` alanları olsun. Yeni kitap rafta başlar.","`oduncVer` raftaysa kitabı verir ve `true` döner, değilse `false` döner.","`iadeAl` kitabı yeniden rafa koyar.","`main` içinde iki kitap kur. Birini ver, aynısını yeniden vermeyi dene, geri al, sonra raftakileri akışla say."],bas:a`import java.util.List;

public class Main {
    static class Kitap {
        String ad;
        boolean rafta = true;
        Kitap(String ad) { this.ad = ad; }
        // oduncVer ve iadeAl metotlarını yaz
    }

    public static void main(String[] args) {
        Kitap a = new Kitap("Algoritmalar");
        Kitap b = new Kitap("Java");
        // a'yı iki kez ödünç vermeyi dene, sonuçları yazdır
        // raftaki kitap sayısını yazdır
        // a'yı geri al, raftaki kitap sayısını yeniden yazdır
    }
}`,coz:a`import java.util.List;

public class Main {
    static class Kitap {
        String ad;
        boolean rafta = true;
        Kitap(String ad) { this.ad = ad; }

        boolean oduncVer() {
            if (!rafta) return false;
            rafta = false;
            return true;
        }

        void iadeAl() { rafta = true; }
    }

    static long raftakiler(List<Kitap> kitaplar) {
        return kitaplar.stream().filter(k -> k.rafta).count();
    }

    public static void main(String[] args) {
        Kitap a = new Kitap("Algoritmalar");
        Kitap b = new Kitap("Java");
        List<Kitap> kitaplar = List.of(a, b);
        System.out.println(a.oduncVer());
        System.out.println(a.oduncVer());
        System.out.println(raftakiler(kitaplar));
        a.iadeAl();
        System.out.println(raftakiler(kitaplar));
    }
}`,cikti:`true
false
1
2`}},{dil:"js",calisir:!0,dersler:[{ne:["Üst üste dizilmiş tabakları düşün. Yeni tabağı en üste koyarsın, alırken de en üstten alırsın. Yığın (stack) tam olarak budur: **son giren ilk çıkar**.","İki işlemi vardır. `push` en üste bir değer koyar. `pop` en üsttekini alır ve yığından çıkarır. Ortadakine ya da en alttakine doğrudan ulaşamazsın; önce üsttekileri kaldırman gerekir.","Bir yazı programında “geri al” böyle çalışır. Her değişiklik yığına konur. Geri al dediğinde en son yaptığın değişiklik çıkar, çünkü en üstte o vardır. Tarayıcının “geri” düğmesi de aynı fikri kullanır."],ornek:a`const gecmis = [];
gecmis.push("başlık yazıldı");
gecmis.push("resim eklendi");
gecmis.push("renk değişti");

const geriAlinan = gecmis.pop();
console.log(geriAlinan);
console.log(gecmis.length);`,cikti:`renk değişti
2`,adim:[["const gecmis = [];","Boş bir yığın. JavaScript'te ayrı bir yığın türü yoktur; dizi, `push` ve `pop` ile yığın gibi kullanılır."],['gecmis.push("renk değişti");',"Üç `push` sonunda en üstte “renk değişti” durur."],["gecmis.pop();","En üstteki alınır **ve** yığından silinir. Verdiği değer `geriAlinan` içine konur."],["gecmis.length","Üç değerden biri çıktı, geriye 2 kaldı."]],hata:["`pop` yalnızca bakmaz, siler. Silmeden en üstteki değeri görmek istiyorsan `gecmis[gecmis.length - 1]` yaz.","Boş yığında `pop` hata vermez, `undefined` verir. Bu yüzden önce `length > 0` diye bakmak iyi bir alışkanlıktır."],neden:["Yığın üst üste konan tabaklar gibidir: hem koyma hem alma **en üstten** yapılır.","`push(3)` ilk tabağı koyar. Yığında yalnızca 3 var.","İkinci `push` yeni değeri 3'ün üstüne koyar. 3 altta kalır.","`pop()` en üstteki tabağı alır, yani en son konanı.","En son konan 7'ydi. 3 yığında kalır."],yanlis:{3:"3 ilk girendi, altta kaldı. Yığından önce son giren çıkar. İlk girenin ilk çıktığı yapı kuyruktur (sıra beklemek gibi).",10:"Değerler toplanmaz; yalnızca en üstteki alınır."},soru:{k:"push(1) → push(2) → pop() → push(5) → push(6) → pop()",s:"Yığının en üstünde hangi değer kalır?",c:"5",y:{6:"Son `pop` 6'yı çıkardı. Onun altındakine bak.",1:"1 en altta. Üstünde bir değer daha var.",2:"2 ilk `pop` ile çıktı."},n:["Yığın üst üste konan tabaklar gibidir: `push` en üste koyar, `pop` en üsttekini alır.","1 ve 2 konur, `pop` en üstteki 2'yi alır. Geriye yalnızca 1 kalır.","Üstüne iki değer daha konur. Alttan üste sıra: 1, 5, 6.","Son `pop` en üstteki 6'yı alır. En üstte artık 5 var."]},yap:{fark:{"a b c d":["Liste olduğu gibi yazıldı: yığından henüz hiçbir şey çıkmadı.","Son iki değişiklik `c` ve `d`. En üsttekini çıkaran işlemi yazdırma satırından **önce** iki kez kullan."],"a b c":["Bir kez çıkardın: en üstteki `d` gitti.","`pop()` her seferinde yalnızca **bir** eleman alır. İki değişikliği geri almak için iki kez gerekir."],a:["Bir tane fazla çıkardın: `d`, `c`, ardından `b` de gitti.","Geri alınacak değişiklik sayısı iki."],"c d":["`a` ve `b` gitti, yani listenin **başından** çıkardın. `shift()` böyle çalışır.","Yığında son giren ilk çıkar; sondan alan işlem `pop()`."]},istek:"Son iki değişikliği geri al ve geriye kalan geçmişi yazdır.",bas:a`const gecmis = ["a", "b", "c", "d"];
// son iki değişikliği yığından çıkar

console.log(gecmis.join(" "));`,coz:a`const gecmis = ["a", "b", "c", "d"];
gecmis.pop();
gecmis.pop();

console.log(gecmis.join(" "));`,cikti:"a b",kontrol:[[/gecmis\.pop\(\)/,"En üsttekini çıkaran işlemi kullan: `gecmis.pop()`."]],ipucu:"Bir `pop` bir değer çıkarır. İki değişiklik için iki kez gerekir."}},{ne:["Kalın bir sözlükte “masa” sözcüğünü ararken ilk sayfadan başlamazsın. Ortadan açarsın. Açtığın yerde “kalem” varsa “masa” daha ileridedir; artık kitabın ilk yarısına hiç bakmana gerek kalmaz. İkili arama budur.","Kural şu: ortadaki değere bak. Aradığın oysa bitti. Aradığın daha büyükse sağ yarıya, daha küçükse sol yarıya geç. Sonra kalan parçada aynısını yap.","Her bakışta aday sayısı yarıya iner. Bu yüzden çok hızlıdır: 1000 elemanlı bir listede en fazla 10 bakış yeter. Tek tek arasan 1000 bakış gerekebilirdi.","Tek şartı var: liste **sıralı** olmalı. Sıralı değilse “büyükse sağdadır” diyemezsin ve yanlış yarıyı elersin."],ornek:a`const liste = [3, 9, 14, 20, 27, 31, 45];
const hedef = 27;
let bas = 0, son = liste.length - 1;

while (bas <= son) {
  const orta = Math.floor((bas + son) / 2);
  console.log("bakılan:", liste[orta]);
  if (liste[orta] === hedef) { console.log("bulundu, sıra", orta); break; }
  if (liste[orta] < hedef) bas = orta + 1;
  else son = orta - 1;
}`,cikti:`bakılan: 20
bakılan: 31
bakılan: 27
bulundu, sıra 4`,adim:[["let bas = 0, son = liste.length - 1;","Arama alanının iki ucu. Başta listenin tamamı: 0 ile 6 arası."],["Math.floor((bas + son) / 2)","Ortadaki sıra: (0 + 6) / 2 = 3. `liste[3]` 20'dir. Sonuç kesirli çıkarsa `floor` aşağı yuvarlar."],["if (liste[orta] < hedef) bas = orta + 1;","20, 27'den küçük. 20 ve solundakiler elenir; alan 4 ile 6 arası olur."],["else son = orta - 1;","Yeni orta (4 + 6) / 2 = 5, değeri 31. 27'den büyük olduğu için sağ elenir; geriye yalnızca 4. sıra kalır."],["liste[orta] === hedef","4. sırada 27 var. Yedi elemanda üç bakışla bulundu."]],hata:["`bas = orta` yazıp `+ 1` koymazsan arama alanı bazen hiç küçülmez ve döngü sonsuza kadar döner. Ortaya zaten baktın, onu da dışarıda bırak."],neden:["Listede 7 eleman var. Sıra numaraları 0'dan 6'ya kadar gider.","İkili arama baştan değil **ortadan** başlar. Ortadaki sıra: (0 + 6) / 2 = 3.","Soru sıra numarasını değil, o sırada duran değeri istiyor. Baştan say: 0 numarada 2, 1 numarada 4, 2 numarada 6.","Sıradaki eleman 3 numaradır: 8. Hedef 12 ondan büyük olduğu için arama sağ yarıda sürer."],yanlis:{12:"12 aradığın değer. İlk bakışta hemen ona gidilmez; önce ortadaki değere bakılır.",3:"3, ortadaki elemanın sıra numarası. Soru o sırada duran değeri istiyor.",4:"4 ortadaki eleman değil. Yedi elemanın ortası, iki yanında üçer eleman kalan elemandır.",2:"2 listenin başı. Baştan başlamak doğrusal aramadır; ikili arama ortadan başlar.",7:"7 eleman sayısı. Ortada duran değeri yaz.",6:"6'nın solunda iki, sağında dört eleman var; tam orta değil."},soru:{k:"[2,4,6,8,10,12,14] · hedef 5",s:"8'e bakıldı. Sırada hangi değere bakılır?",c:"4",y:{12:"5, 8'den küçük. Sağ yarı elenir, arama solda sürer.",6:"Sol yarıda 2, 4, 6 kaldı. Bunların ortasına bak.",2:"Kalan parçanın başına değil ortasına bakılır.",5:"5 listede yok. Bakılan değer listedeki bir eleman olmalı."},n:["Liste sıralı ve aranan sayı 5. Ortadaki 8 ile karşılaştırılır.","5, 8'den küçük. 8'in kendisi ve sağındaki her şey daha büyük olduğu için elenir.","Geriye sol yarı kalır: üç sayı. İkili arama yine bu parçanın **ortasına** bakar.","Kalan parça 2, 4, 6. Ortasında 4 var."]},yap:{fark:{"-1\n-1\n-1":["Üç aramada da “bulunamadı” çıktı, oysa 12 ve 2 listede var. Demek ki arama doğru yarıya geçemiyor.","İki olası neden: döngünün içindeki `return -1` hâlâ duruyor ve ilk turda aramayı bitiriyor; ya da yönler ters.","Ortadaki değer küçükse aranan **sağdadır** (`bas` ilerler), büyükse **soldadır** (`son` geriler)."],"12\n2\n-1":["Değerin kendisini döndürdün: 12 ve 2.","İstenen, değerin listede **kaçıncı sırada** durduğu. O bilgi `orta` içinde; `liste[orta]` o sıradaki değerdir."]},istek:"İkili aramayı tamamla. Ortadaki değer hedeften küçükse arama alanının başını, büyükse sonunu taşı. Program hedefin sırasını yazdırmalı.",bas:a`function ara(liste, hedef) {
  let bas = 0, son = liste.length - 1;
  while (bas <= son) {
    const orta = Math.floor((bas + son) / 2);
    if (liste[orta] === hedef) return orta;
    // liste[orta] küçükse bas'ı, büyükse son'u taşı

    return -1; // bu satırı sil
  }
  return -1;
}

console.log(ara([2, 4, 6, 8, 10, 12, 14], 12));
console.log(ara([2, 4, 6, 8, 10, 12, 14], 2));
console.log(ara([2, 4, 6, 8, 10, 12, 14], 5));`,coz:a`function ara(liste, hedef) {
  let bas = 0, son = liste.length - 1;
  while (bas <= son) {
    const orta = Math.floor((bas + son) / 2);
    if (liste[orta] === hedef) return orta;
    if (liste[orta] < hedef) bas = orta + 1;
    else son = orta - 1;
  }
  return -1;
}

console.log(ara([2, 4, 6, 8, 10, 12, 14], 12));
console.log(ara([2, 4, 6, 8, 10, 12, 14], 2));
console.log(ara([2, 4, 6, 8, 10, 12, 14], 5));`,cikti:`5
0
-1`,kontrol:[[/bas=(orta\+1|1\+orta)/,"Ortadaki değer küçükse aranan sağdadır. Başlangıcı ortanın bir sağına taşı: `bas = orta + 1`."],[/son=orta-1/,"Ortadaki değer büyükse aranan soldadır. Sonu ortanın bir soluna taşı: `son = orta - 1`."]],ipucu:"İki satır yazacaksın: bir `if`, bir `else`. Sonra döngünün içindeki `return -1` satırını sil; yoksa ilk bakıştan sonra arama biter."}},{ne:["İki program aynı sonucu veriyorsa hangisi daha iyi? Saniye tutmak yanıltır; hızlı bilgisayarda ikisi de hızlı görünür. Onun yerine şunu sorarız: veri büyüdükçe **yapılan iş** nasıl büyüyor?","Tek döngü n elemanı bir kez gezer: 10 eleman 10 iş, 1000 eleman 1000 iş. Buna O(n) denir. İç içe iki döngüde ise dıştaki her adım için içteki baştan sona döner: 10 × 10 = 100 iş, 1000 × 1000 = 1.000.000 iş. Buna O(n²) denir.","İkili aramada iş, listeyi kaç kez ikiye bölebildiğin kadardır: 1000 eleman için yaklaşık 10. Buna O(log n) denir. Bu yüzden büyük veride doğru yöntemi seçmek, hızlı bilgisayar almaktan daha çok işe yarar."],ornek:a`function say(n) {
  let tek = 0, ic = 0;
  for (let i = 0; i < n; i++) tek++;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) ic++;
  console.log(n, tek, ic);
}
say(10);
say(20);`,cikti:`10 10 100
20 20 400`,adim:[["for (let i = 0; i < n; i++) tek++;","n kez çalışır. n iki katına çıkınca iş de iki katına çıkar: 10 → 20."],["for (let j = 0; j < n; j++) ic++;","Dıştaki döngünün **her** adımında baştan sona döner: n × n."],["say(20);","n iki katına çıktı ama iç içe döngünün işi dört katına çıktı: 100 → 400."]],hata:["Art arda duran iki döngü çarpılmaz, toplanır. Biri biter, sonra öbürü başlar: n + n. Çarpma yalnızca biri diğerinin **içindeyse** olur."],neden:["Dıştaki döngü `range(8)` ile 8 tur atar.","İçteki döngü dıştakinin **içinde**. Dıştaki her turda baştan başlar ve o da 8 tur atar.","Yani birinci turda 8 çağrı, ikinci turda yine 8 çağrı… Bu 8 kez tekrarlanır.","İç içe döngüler çarpılır: 8 × 8 = 64."],yanlis:{16:"8 + 8 yaptın. Döngüler art arda değil iç içe; içteki, dıştakinin her adımında yeniden baştan döner.",8:"Yalnızca bir döngüyü saydın. İçteki 8 dönüş, dıştaki 8 adımın her birinde tekrarlanır.",49:"`range(8)` 0'dan 7'ye gider ama bu 8 sayıdır, 7 değil."},soru:{k:`for i in range(5):
    islem()
for j in range(5):
    islem()`,s:"islem kaç kez çağrılır?",c:"10",y:{25:"Bu iki döngü iç içe değil, alt alta. İkinci döngünün girintisine bak: birincinin içinde değil."},n:["`range(5)` beş tur demektir. Her turda döngünün içindeki `islem()` bir kez çağrılır.","Birinci döngü tamamen biter: 5 çağrı.","İkinci `for` girintisiz, birincinin **altında**. Bu yüzden birinci bitince bir kez başlar, onun her turunda değil.","Alt alta döngüler toplanır: 5 + 5 = 10. İç içe olsalardı çarpılır, 25 olurdu."]},yap:{fark:{"false\nfalse":["İlk listede 7 iki kez var ama işlev bunu fark etmedi.","İşlev “daha önce gördüm mü?” diye kümeye bakar. Kümeye hiçbir şey eklenmezse cevap hep hayırdır.","Döngünün içinde erken yazılmış bir `return false` da aynı sonucu verir: yalnızca ilk sayıya bakılır."],"true\ntrue":["İkinci listede tekrar yok ama işlev “var” dedi.","Büyük olasılıkla sayıyı önce kümeye **ekleyip** sonra soruyorsun; o zaman her sayı kendini bulur.","Sıra şöyle olmalı: önce sor, yoksa ekle."]},istek:"Listede aynı sayıdan iki tane olup olmadığını **tek döngüyle** bul. Gördüğün sayıları `gorulen` kümesine ekle; bir sayı kümede zaten varsa tekrar ediyordur.",bas:a`function tekrarVar(liste) {
  const gorulen = new Set();
  for (const x of liste) {
    // x daha önce görüldüyse true döndür
    // görülmediyse kümeye ekle
  }
  return false;
}

console.log(tekrarVar([4, 7, 2, 7]));
console.log(tekrarVar([4, 7, 2, 9]));`,coz:a`function tekrarVar(liste) {
  const gorulen = new Set();
  for (const x of liste) {
    if (gorulen.has(x)) return true;
    gorulen.add(x);
  }
  return false;
}

console.log(tekrarVar([4, 7, 2, 7]));
console.log(tekrarVar([4, 7, 2, 9]));`,cikti:`true
false`,kontrol:[[/gorulen\.has\(x\)/,"Sayının daha önce görülüp görülmediğini sor: `gorulen.has(x)`."],[/gorulen\.add\(x\)/,"Görülmeyen sayıyı kümeye ekle: `gorulen.add(x)`. Eklemezsen küme hep boş kalır."]],ipucu:"Sıra önemli: önce “var mı” diye sor, sonra ekle. Önce eklersen her sayı kendini görmüş olur."}}],proje:{amac:"Aynı listede iki arama yöntemini yarıştıracaksın: tek tek arama ve ikili arama. İkisi de kaç kez baktığını sayacak. Sonunda ikili aramanın neden tercih edildiğini kendi sayılarınla göreceksin.",fark:{"12 | tek tek: -1, 0 | ikili: -1, 0\n5 | tek tek: -1, 0 | ikili: -1, 0\n7 | tek tek: -1, 0 | ikili: -1, 0":["Hiç bakış yapılmadı: adımlar 0, sıralar -1. İki işlev de henüz boş.","Önce `dogrusal` ile başla: listeyi baştan gez, her bakışta `adim` bir artsın, bulunca sırayı ve adımı döndür."],"12 | tek tek: 5, 5 | ikili: 5, 2\n5 | tek tek: -1, 7 | ikili: -1, 3\n7 | tek tek: 0, 0 | ikili: 0, 1":["Tek tek aramada bulunan değerlerin adımı bir eksik.","Bulduğun elemana da baktın, o da bir bakıştır. `adim++` karşılaştırmadan **önce** gelmeli."],"12 | tek tek: 5, 6 | ikili: 5, 1\n5 | tek tek: -1, 7 | ikili: -1, 3\n7 | tek tek: 0, 1 | ikili: 0, 0":["İkili aramada bulunan değerlerin adımı bir eksik.","Ortadaki değere bakmak da bir adımdır, aradığın o olsa bile. `adim++` karşılaştırmadan **önce** gelmeli."],"12 | tek tek: 5, 6 | ikili: 5, 2\n5 | tek tek: -1, 7 | ikili: -1, 2\n7 | tek tek: 0, 1 | ikili: -1, 0":["Tek elemanlı listede ikili arama hiç bakmadı ve 7'yi bulamadı.","Tek eleman kalınca `bas` ile `son` eşittir. Döngü o durumda da dönmeli: `bas <= son`."]},adimlar:["`dogrusal` listeyi baştan gezsin, her bakışta `adim` değerini artırsın.","`ikili` arama alanını yarıya indirsin, o da her bakışta `adim` değerini artırsın.","İkisi de `[sıra, adım]` döndürsün; bulamazsa sıra -1 olsun.","Üç durumu dene: listede olan değer, listede olmayan değer, tek elemanlı liste."],bas:a`function dogrusal(liste, hedef) {
  let adim = 0;
  // listeyi baştan gez, her bakışta adim artsın
  return [-1, adim];
}

function ikili(liste, hedef) {
  let adim = 0, bas = 0, son = liste.length - 1;
  // alanı yarıya indir, her bakışta adim artsın
  return [-1, adim];
}

const liste = [2, 4, 6, 8, 10, 12, 14];
for (const [l, h] of [[liste, 12], [liste, 5], [[7], 7]]) {
  console.log(h, "| tek tek:", dogrusal(l, h).join(", "), "| ikili:", ikili(l, h).join(", "));
}`,coz:a`function dogrusal(liste, hedef) {
  let adim = 0;
  for (let i = 0; i < liste.length; i++) {
    adim++;
    if (liste[i] === hedef) return [i, adim];
  }
  return [-1, adim];
}

function ikili(liste, hedef) {
  let adim = 0, bas = 0, son = liste.length - 1;
  while (bas <= son) {
    const orta = Math.floor((bas + son) / 2);
    adim++;
    if (liste[orta] === hedef) return [orta, adim];
    if (liste[orta] < hedef) bas = orta + 1;
    else son = orta - 1;
  }
  return [-1, adim];
}

const liste = [2, 4, 6, 8, 10, 12, 14];
for (const [l, h] of [[liste, 12], [liste, 5], [[7], 7]]) {
  console.log(h, "| tek tek:", dogrusal(l, h).join(", "), "| ikili:", ikili(l, h).join(", "));
}`,cikti:`12 | tek tek: 5, 6 | ikili: 5, 2
5 | tek tek: -1, 7 | ikili: -1, 3
7 | tek tek: 0, 1 | ikili: 0, 1`}},{dil:"sql",calisir:!0,kurulum:`CREATE TABLE urun (id INTEGER, ad TEXT, kategori TEXT, fiyat INTEGER);
INSERT INTO urun VALUES (1,'Kalem','Kırtasiye',10),(2,'Defter','Kırtasiye',40),(3,'Kupa','Mutfak',90),(4,'Tabak','Mutfak',60);
CREATE TABLE satis (urun INTEGER, adet INTEGER);
INSERT INTO satis VALUES (1,5),(1,3),(2,2),(3,1);`,tablolar:`urun
id | ad     | kategori  | fiyat
1  | Kalem  | Kırtasiye | 10
2  | Defter | Kırtasiye | 40
3  | Kupa   | Mutfak    | 90
4  | Tabak  | Mutfak    | 60

satis
urun | adet
1    | 5
1    | 3
2    | 2
3    | 1`,dersler:[{ne:["Veritabanındaki tablo, satırları ve sütunları olan bir çizelgedir. SQL ile ona soru sorarsın: hangi sütunları istediğini `SELECT`, hangi tablodan istediğini `FROM` ile söylersin.","Milyonlarca satırın hepsini istemezsin. `WHERE` her satıra bir soru sorar; cevabı “evet” olan satırlar kalır, diğerleri sonuca hiç girmez.","Kalan satırları tek sayıya indirmek için `COUNT(*)` kullanılır: “kaç satır kaldı?”. Süzme önce, sayma sonra yapılır. Yani `COUNT` yalnızca `WHERE` koşulunu geçenleri sayar."],ornek:`SELECT ad, fiyat
FROM urun
WHERE fiyat >= 40
ORDER BY fiyat;`,cikti:`Defter | 40
Tabak | 60
Kupa | 90`,adim:[["FROM urun","Önce tablo alınır: dört ürün."],["WHERE fiyat >= 40","10 geçmez. 40 geçer, çünkü `>=` eşit olanı da alır. 90 ve 60 da geçer."],["SELECT ad, fiyat","Kalan satırlardan yalnızca bu iki sütun gösterilir."],["ORDER BY fiyat","Sonuç fiyata göre küçükten büyüğe dizilir. Yazmazsan sıralama garanti değildir."]],hata:["Metin değerleri tek tırnak ister: `WHERE kategori = 'Mutfak'`. Tırnaksız yazarsan SQL onu bir sütun adı sanır ve “böyle bir sütun yok” der."],neden:["`WHERE fiyat >= 5` her satıra sorar: fiyatın 5 ya da daha büyük mü?","Fiyatı 3 olan satır elenir.","`>=` eşit olanı da alır, bu yüzden 5 geçer. 7 de geçer.","`COUNT(*)` fiyatları toplamaz, kalan **satırları** sayar.","5 ve 7 kaldı: 2 satır."],yanlis:{1:"5'i dışarıda bıraktın. `>=` “büyük ya da eşit” demektir; yalnızca `>` yazsaydı 1 olurdu.",3:"3 tablodaki bütün satırlar. `WHERE` 3 fiyatlı olanı eledi.",12:"5 ve 7'yi topladın. `COUNT` toplamaz, satır sayar. Toplama `SUM(fiyat)` ile yapılır."},soru:{k:`SELECT ad FROM urun
WHERE kategori = 'Mutfak' AND fiyat < 70;`,s:"Yukarıdaki urun tablosunda hangi ürün gelir?",c:"tabak",y:{kupa:"Kupa mutfak ürünü ama fiyatı 90, yani 70'ten küçük değil. `AND` iki koşulun ikisini de ister.",kalem:"Kalem ucuz ama kategorisi Kırtasiye. `AND` iki koşulun ikisini de ister."},n:["`WHERE` her satıra tek tek bakar, koşula uymayanı eler.","İlk koşul `kategori = 'Mutfak'`. Kırtasiye ürünleri elenir, iki mutfak ürünü kalır.","`AND` “ikisi birden” demektir. Kalanların fiyatı ayrıca 70'ten küçük olmalı.","Kupa 90, bu yüzden elenir. Fiyatı 60 olan Tabak kalır."]},yap:{fark:{"Kalem | 10\nDefter | 40":["Doğru ürünler geldi, sıra ters: ucuzdan pahalıya dizilmiş.","`ORDER BY fiyat` tek başına küçükten büyüğe sıralar. Büyükten küçüğe istiyorsan sonuna `DESC` ekle."]},istek:"Kırtasiye kategorisindeki ürünlerin adını ve fiyatını getir. Pahalı olan üstte olsun.",bas:`SELECT ad, fiyat
FROM urun;`,coz:`SELECT ad, fiyat
FROM urun
WHERE kategori = 'Kırtasiye'
ORDER BY fiyat DESC;`,cikti:`Defter | 40
Kalem | 10`,kontrol:[[/where/i,"Kategoriye göre süzen satır yok. `FROM urun` satırından sonra `WHERE` ekle."],[/orderby/i,"Sıralama yok. Sorgunun sonuna `ORDER BY fiyat DESC` ekle; `DESC` büyükten küçüğe demektir."]],ipucu:"Sıra hep aynıdır: SELECT, FROM, WHERE, ORDER BY. Noktalı virgül en sonda bir kez yazılır."}},{ne:["“Her kategoriden kaç tane satıldı?” sorusunun cevabı tek sayı değildir; her kategori için ayrı bir sayıdır. `GROUP BY` bunu yapar.","Aynı değeri taşıyan satırları bir araya toplar ve her toplulukta **tek bir satır** bırakır. `SUM`, `COUNT`, `AVG` o topluluğun içinde hesaplanır. Oy pusulalarını partilere göre ayırıp her yığını saymak gibi.","Grupların kendisini süzmek istersen `WHERE` yetmez, çünkü o gruplamadan önce çalışır ve toplamı henüz bilmez. Gruplar oluştuktan sonra süzmek için `HAVING` yazılır."],ornek:`SELECT urun, SUM(adet) AS toplam
FROM satis
GROUP BY urun
HAVING SUM(adet) >= 2
ORDER BY toplam DESC;`,cikti:`1 | 8
2 | 2`,adim:[["GROUP BY urun","Dört satış satırı üç gruba ayrılır: ürün 1 (5 ve 3), ürün 2 (2), ürün 3 (1)."],["SUM(adet) AS toplam","Her grubun içinde toplanır: 8, 2, 1. `AS toplam` sonuç sütununa ad verir."],["HAVING SUM(adet) >= 2","Toplamı 1 olan grup elenir."],["ORDER BY toplam DESC","Büyük toplam üste gelir."]],hata:["`WHERE SUM(adet) > 2` hata verir. `WHERE` satırlara tek tek bakar, o anda ortada toplam yoktur. Toplama göre süzmek `HAVING` işidir."],neden:["Tabloda üç satış var. Kategorileri A, A ve B.","`GROUP BY kategori` aynı kategorideki satırları tek satırda birleştirir.","A'lar bir araya gelir, B tek başına kalır.","Sonuçta her **farklı** kategori için bir satır olur: A ve B, toplam 2."],yanlis:{3:"3 gruplamadan önceki satır sayısı. İki A tek satırda birleşti.",1:"Tek satır, hiç gruplama olmasaydı gelirdi. Burada A ve B ayrı ayrı döner."},soru:{k:`SELECT kategori, COUNT(*) FROM urun
GROUP BY kategori
HAVING COUNT(*) > 2;`,s:"Yukarıdaki urun tablosunda kaç satır gelir?",c:"0",y:{2:"İki kategori var ama her birinde 2 ürün bulunuyor. `> 2` için en az 3 gerekir.",4:"4 ürün sayısı. Gruplar oluştu, sonra `HAVING` ile süzüldü."},n:["`GROUP BY kategori` aynı kategorideki satırları bir araya toplar. İki grup oluşur: Kırtasiye ve Mutfak.","`COUNT(*)` her grupta kaç satır olduğunu sayar. İkisinde de 2 ürün var.","`HAVING` **grupları** süzer. `> 2`, “ikiden fazla” demektir; 2'nin kendisi geçmez.","İki grup da elenir, geriye 0 satır kalır. `>= 2` yazsaydı ikisi de gelirdi."]},yap:{fark:{"Mutfak | 90":["Tek satır geldi: bütün tablonun en pahalısı.","`MAX` tek başına bütün satırları tek grup sayar. Her kategoriye ayrı sonuç için satırları önce `GROUP BY kategori` ile grupla."],"Mutfak | 90\nKırtasiye | 40":["Değerler doğru, sıra ters.","Kategorileri alfabeye göre dizmek için `ORDER BY kategori` yaz; `DESC` ekleme."]},istek:"Her kategorinin en pahalı ürününün fiyatını getir. Kategoriler alfabetik sırada olsun.",bas:`SELECT kategori, fiyat
FROM urun;`,coz:`SELECT kategori, MAX(fiyat)
FROM urun
GROUP BY kategori
ORDER BY kategori;`,cikti:`Kırtasiye | 40
Mutfak | 90`,kontrol:[[/max\(fiyat\)/i,"En büyük değeri `MAX(fiyat)` verir. `SELECT` satırındaki `fiyat` yerine onu yaz."],[/groupby/i,"Her kategori için ayrı sonuç istiyorsun. `GROUP BY kategori` ekle; yoksa bütün tablo tek grup sayılır."],[/orderby/i,"Sıralama yok. Sona `ORDER BY kategori` ekle."]],ipucu:"`MAX`, `SUM` gibi çalışır: grubun içindeki en büyük değeri verir."}},{ne:["Ürünün adı bir tabloda, satış sayısı başka bir tabloda durur. Adı her satışta yeniden yazmamak için böyle ayrılır. İkisini yan yana görmek istediğinde `JOIN` kullanırsın.","`ON` hangi satırların eşleşeceğini söyler: `u.id = s.urun`, yani satıştaki ürün numarası, ürünün numarasına eşit olsun. Bir ürünün üç satışı varsa o ürün sonuçta üç satır olur.","Hiç satılmamış ürün ne olur? Düz `JOIN` onu atar. `LEFT JOIN` ise soldaki tablonun her satırını korur; eşi yoksa sağ taraf `NULL`, yani “değer yok” olur. “Hangi ürün hiç satılmadı?” sorusunu ancak böyle cevaplarsın."],ornek:`SELECT u.ad, s.adet
FROM urun u
LEFT JOIN satis s ON u.id = s.urun
ORDER BY u.id, s.adet;`,cikti:`Kalem | 3
Kalem | 5
Defter | 2
Kupa | 1
Tabak | NULL`,adim:[["FROM urun u","Sol tablo `urun`. `u` kısa addır; her seferinde `urun` yazmamak için."],["LEFT JOIN satis s","Sağ tablo `satis`. Soldaki hiçbir satır kaybolmaz."],["ON u.id = s.urun","Kalemin iki satışı var: iki satır. Defter ve Kupa birer satır."],["Tabak | NULL","Tabağın satışı yok. Düz `JOIN` olsaydı bu satır hiç gelmezdi."]],hata:["`ON` yazmayı unutursan her ürün her satışla eşleşir: 4 × 4 = 16 anlamsız satır. Sonuç beklediğinden çok uzunsa önce `ON` satırına bak."],neden:["`LEFT JOIN` soldaki tablodan, yani ürünlerden başlar ve hiçbirini atmaz.","Bir ürünün birden çok satışı varsa her satış için ayrı satır yazılır. Birinci ürünün 3 satışı var: 3 satır.","İkinci ürünün satışı yok. Düz `JOIN` onu atardı; `LEFT JOIN` yanını boş (NULL) bırakıp tutar: 1 satır.","3 + 1 = 4 satır."],yanlis:{3:"Satışı olmayan ürünü attın. Bunu düz `JOIN` yapar; `LEFT JOIN` onu boş değerle korur.",2:"2 ürün sayısı. Bir ürün her satışı için ayrı bir satırda görünür.",6:"Her ürünü her satışla eşleştirdin. `ON` yalnızca numarası uyanları eşleştirir."},soru:{k:`SELECT u.ad FROM urun u
LEFT JOIN satis s ON u.id = s.urun
WHERE s.urun IS NULL;`,s:"Yukarıdaki tablolarda hangi ürün gelir?",c:"tabak",y:{kupa:"Kupanın bir satışı var (adet 1), yani sağ tarafı boş değil."},n:["`LEFT JOIN` soldaki tablonun **bütün** satırlarını tutar: her ürün listede kalır.","Satışı olan ürünün yanına satış bilgisi gelir. Satışı olmayanın yanı boş kalır; bu boşluğun adı NULL.","`WHERE s.urun IS NULL` yalnızca yanı boş kalanları seçer, yani hiç satılmamış ürünleri.","Satış tablosunda kaydı olmayan ürün Tabak."]},yap:{istek:"Yalnızca satılmış ürünleri getir: ürün adı ve adet. Satılmayan ürün görünmesin. Ürün numarasına, sonra adede göre sırala.",bas:`SELECT ad
FROM urun;`,coz:`SELECT u.ad, s.adet
FROM urun u
JOIN satis s ON u.id = s.urun
ORDER BY u.id, s.adet;`,cikti:`Kalem | 3
Kalem | 5
Defter | 2
Kupa | 1`,kontrol:[[/join/i,"İki tablo birleştirilmemiş. `FROM urun u` satırından sonra `JOIN satis s ON ...` ekle."],[/on(\w+\.)?(id=(\w+\.)?urun|urun=(\w+\.)?id)/i,"Hangi satırların eşleşeceğini söyle: `ON u.id = s.urun`."]],ipucu:"Örnekteki sorguya bak. Satılmayan ürünün görünmemesi için bir sözcük çıkacak."}}],proje:{amac:"Bir dükkânın satış panosunu tek sorguyla kuracaksın: her kategoride kaç ürün satılmış ve ne kadar para gelmiş. Hiç satılmayan ürünler hesabı bozmamalı.",fark:{"Mutfak | 1 | 150\nKırtasiye | 10 | 60":["Adetler doğru, ciro yanlış: her satışın fiyatını bir kez topladın, kaç tane satıldığını katmadın.","Ciro, her satışta adet × fiyat demektir. Çarpma toplamanın **içinde** olmalı: `SUM(s.adet * u.fiyat)`."],"Kırtasiye | 3 | 160\nMutfak | 1 | 90":["İlk sayı, satılan ürün adedi değil satış **kaydı** sayısı.","`COUNT` satırları sayar, `SUM` içlerindeki sayıları toplar. Burada toplam adet isteniyor."]},adimlar:["`urun` tablosunu `satis` ile `LEFT JOIN` kullanarak birleştir ki satılmayan ürün kaybolmasın.","`GROUP BY u.kategori` ile kategorilere ayır.","Adetleri `SUM(s.adet)` ile topla. Ciro için `SUM(s.adet * u.fiyat)` yaz.","Cirosu büyük olan kategori üstte olsun."],bas:`SELECT u.kategori
FROM urun u;`,coz:`SELECT u.kategori, SUM(s.adet) AS adet, SUM(s.adet * u.fiyat) AS ciro
FROM urun u
LEFT JOIN satis s ON u.id = s.urun
GROUP BY u.kategori
ORDER BY ciro DESC;`,cikti:`Kırtasiye | 10 | 160
Mutfak | 1 | 90`}},{dil:"html",calisir:!0,dersler:[{ne:["Bir sayfayı baştan sona `<div>` ile de yapabilirsin, ekranda aynı görünür. Ama sayfayı gözüyle görmeyen biri ya da arama motoru, hangi kutunun menü hangisinin yazı olduğunu anlayamaz.","HTML bunun için anlamlı etiketler verir: `<header>` üst bölüm, `<nav>` gezinme bağlantıları, `<main>` sayfanın asıl içeriği, `<footer>` alt bölüm. Ekran okuyucu kullanan kişi tek tuşla doğrudan `<main>` bölümüne geçebilir.","Başlıklar da bir düzendir. `<h1>` sayfanın adıdır ve bir tanedir; `<h2>` bölümler, `<h3>` onların alt bölümleridir. Başlığı yazıyı büyütmek için değil, düzeni anlatmak için seç. Büyütme işi CSS'indir."],ornek:a`<header>
  <h1>Ada'nın sayfası</h1>
  <nav>
    <a href="#isler">İşlerim</a>
  </nav>
</header>
<main>
  <h2 id="isler">İşlerim</h2>
  <p>Not defteri uygulaması</p>
</main>`,cikti:"",adim:[["<h1>Ada'nın sayfası</h1>","Sayfanın adı. Bir sayfada bir tane olur."],["<nav> … </nav>","İçindekilerin gezinme bağlantısı olduğunu söyler."],['<a href="#isler">',"`#` ile başlayan adres aynı sayfada bir yere gider: `id` değeri `isler` olan öğeye."],["<main> … </main>","Asıl içerik. Menü ve alt bilgi bunun dışında kalır."]],hata:["Tıklanınca bir iş yapan şeyi `<div>` ile yapma. `<button>` klavyeyle seçilir ve Enter ile çalışır; `<div>` bunların hiçbirini kendiliğinden yapmaz."],neden:["Etiket adları içlerinde ne olduğunu söyler. Kodda iki bölüm var.","Biri `nav`: gezinme bağlantıları, yani menü (İngilizce “navigation”).","Aranan, menünün dışında kalan asıl içerik. Sayfada bir tane olur, ekran okuyucular doğrudan oraya atlayabilir.","İngilizcede “ana, asıl” anlamına gelen sözcük main; etiketi `<main>`."],yanlis:{nav:"`nav` gezinme bağlantılarını sarar, yani menüyü.",body:"`body` görünen her şeyi içerir, menüyü de. Ana içeriğin kendi etiketi var.",section:"`section` herhangi bir bölümdür. Ana içeriğin özel bir etiketi var; kodda da görünüyor.",header:"`header` üst bölümdür."},soru:{k:`<h1>Yemekler</h1>
<h?>Çorbalar</h?>
<h?>Tatlılar</h?>`,s:"Soru işareti yerine hangi sayı gelmeli?",c:"2",y:{1:"`h1` sayfanın adıdır ve bir tane olur. Çorbalar onun altındaki bir bölüm.",3:"`h2` atlanmaz. Başlıklar sırayla iner: önce 2, onun altında 3."},n:["`h1` sayfanın adıdır: burada “Yemekler”.","Başlık numarası iç içeliği anlatır. Bir başlığın altındaki bölüm, ondan **bir** büyük numara alır.","Çorbalar ve Tatlılar doğrudan “Yemekler”in altında, ikisi de aynı düzeyde.","1'den sonra gelen sayı 2'dir: `h2`. Çorbaların içinde bir alt başlık olsaydı o `h3` olurdu."]},yap:{istek:"Bu sayfada yalnızca `<div>` var. Menüyü `<nav>`, ana içeriği `<main>`, sayfa adını `<h1>` yap.",bas:a`<div>Kitaplığım</div>
<div>
  <a href="#liste">Liste</a>
</div>
<div id="liste">Okuduğum kitaplar</div>`,coz:a`<h1>Kitaplığım</h1>
<nav>
  <a href="#liste">Liste</a>
</nav>
<main id="liste">Okuduğum kitaplar</main>`,test:[["document.querySelectorAll('h1').length === 1 && /Kitaplığım/.test(document.querySelector('h1').textContent)","Sayfanın adı (Kitaplığım) `<h1>` içinde olmalı.",["`<h1>` “bu sayfanın adı bu” demektir. `<div>` ise hiçbir anlam taşımaz.","Arama motorları ve ekran okuyucular sayfanın adını buradan öğrenir. Bu yüzden bir tane olur."]],[`!!document.querySelector('nav a[href="#liste"]')`,"Bağlantı bir `<nav>` içinde olmalı.",["Görünüş değişmez ama anlam değişir: ekran okuyucu kullanan biri “menü burada” bilgisini alır.","`<nav>` içine sayfalar ya da bölümler arası bağlantılar konur."]],["/Okuduğum/.test((document.querySelector('main')||{}).textContent)","“Okuduğum kitaplar” bir `<main>` içinde olmalı.",["`<main>` sayfanın asıl içeriğidir. Ekran okuyucu kullanan biri menüyü atlayıp doğrudan buraya gelebilir.",'Etiketi değiştirirken `id="liste"` kalsın; menüdeki bağlantı onu arıyor.']],["!document.querySelector('div')","Hâlâ `<div>` kalmış. Hem açılış hem kapanış etiketini değiştir.",["Etiketler çift gelir: açılışı değiştirip kapanışı unutursan tarayıcı bölümün nerede bittiğini yanlış anlar.","`<main …>` ile başlayan `</main>` ile biter."]]],ipucu:"Her etiketin iki ucu var: `<div>` ve `</div>`. İkisini birlikte değiştir."}},{ne:["Sayfadaki her öğe bir kutudur. İçten dışa dört katmanı vardır: içerik, iç boşluk (`padding`), kenarlık (`border`), dış boşluk (`margin`).","Şaşırtan kısım şu: `width: 100px` normalde yalnızca **içeriğin** genişliğidir. İç boşluk ve kenarlık bunun üstüne eklenir. Üstelik iki yana birden eklenir: sola ve sağa. Bu yüzden 100 dediğin kutu ekranda 124 çıkabilir.","`box-sizing: border-box` yazarsan hesap değişir: 100 dediğinde kenarlık ve iç boşluk dâhil 100 olur, içerik daralır. Çoğu sitede bütün öğelere bu verilir, çünkü hesap yapmak kolaylaşır."],ornek:a`<style>
  .a, .b { width: 200px; padding: 20px; border: 5px solid #a07c34; margin-bottom: 10px; }
  .b { box-sizing: border-box; }
</style>
<div class="a">Ekranda 250 piksel</div>
<div class="b">Ekranda 200 piksel</div>`,cikti:"",adim:[["padding: 20px;","Dört yana 20 piksel iç boşluk. Genişliğe soldan 20, sağdan 20 eklenir: 40."],["border: 5px solid","Her yanda 5 piksel kenarlık. Genişliğe 5 + 5 = 10 eklenir."],[".a","200 + 40 + 10 = 250 piksel yer kaplar."],["box-sizing: border-box;","200'ün içine kenarlık ve boşluk da girer. İçeriğe 200 − 50 = 150 piksel kalır."]],hata:["`width: 100%` ile `padding` birlikte yazılınca kutu ekrandan taşar, çünkü boşluk yüzde yüzün üstüne eklenir. `box-sizing: border-box` bunu düzeltir."],neden:["`box-sizing` yazılmadığı için `width` yalnızca **içeriğin** genişliğidir: 100. Kalanlar dışına eklenir.","İç boşluk (`padding`) hem solda hem sağda var: 10 + 10 = 20.","Kenarlık (`border`) da iki yanda: 2 + 2 = 4.","Hepsini topla: 100 + 20 + 4 = 124."],yanlis:{112:"Boşluğu ve kenarlığı tek yana ekledin. İkisi de hem solda hem sağda var.",100:"100 yalnızca içeriğin genişliği. `box-sizing: border-box` yazmadığı için kenarlık ve boşluk üstüne eklenir.",120:"Kenarlığı unuttun: iki yanda 2'şer piksel daha var.",104:"İç boşluğu unuttun: iki yanda 10'ar piksel."},soru:{k:`width: 100px;
padding: 10px;
border: 2px solid;
box-sizing: border-box;`,s:"Bu kez dış genişlik kaç piksel?",c:"100",y:{124:"Bu, `border-box` olmasaydı doğruydu. Bu satır “boşluk ve kenarlık 100'ün içinde olsun” der.",76:"76 içeriğe kalan yer: 100 − 20 − 4. Soru dış genişliği istiyor."},n:["Normalde `width` yalnızca içeriğin genişliğidir; boşluk ve kenarlık dışına eklenir.","`box-sizing: border-box` bu kuralı değiştirir: `width` artık kutunun **dıştan dışa** ölçüsüdür.","Boşluk (10 + 10) ve kenarlık (2 + 2) dışarı taşmaz, içeriden yer alır. İçeriğe 76 piksel kalır.","Dış genişlik `width` satırında yazan sayıdır: 100."]},yap:{istek:"Kart ekranda tam 300 piksel genişlikte olmalı. İç boşluğa ve kenarlığa dokunmadan, tek satır ekleyerek düzelt.",bas:a`<style>
  .kart {
    width: 300px;
    padding: 24px;
    border: 2px solid #a07c34;
  }
</style>
<div class="kart">Merhaba</div>`,coz:a`<style>
  .kart {
    width: 300px;
    padding: 24px;
    border: 2px solid #a07c34;
    box-sizing: border-box;
  }
</style>
<div class="kart">Merhaba</div>`,test:[["getComputedStyle(document.querySelector('.kart')).paddingLeft === '24px' && getComputedStyle(document.querySelector('.kart')).borderLeftWidth === '2px'","İç boşluk 24, kenarlık 2 piksel kalmalı. Onları değiştirme.",["Bu iki değer kartın tasarımı. Onları küçültmek genişliği tutturur ama kartın görünüşünü bozar.","Değiştirmen gereken, tarayıcının genişliği **nasıl ölçtüğü**."]],["document.querySelector('.kart').offsetWidth === 300","Kart 300 piksel değil. Genişliğin kenarlık ve boşluğu da kapsamasını söyleyen özellik eksik.",["Tarayıcı `width` değerini yalnızca içeriğe verir, kalanı dışına ekler: 300 + 48 + 4 = 352 piksel.","`box-sizing: border-box` “verdiğim genişliğe boşluk ve kenarlık da dâhil” demektir."]]],ipucu:"Eklenecek özelliğin adı `box-sizing`."}},{ne:["Kutuları yan yana ve alt alta dizmek için `display: grid` kullanılır. Kabı bir çizelge gibi düşün: `grid-template-columns` kaç sütun olduğunu ve genişliklerini söyler.","`fr` “pay” demektir. `1fr 2fr` yazınca alan üç paya bölünür; birinci sütun bir pay, ikincisi iki pay alır.","Paylaşım, aradaki boşluklar (`gap`) çıktıktan **sonra** yapılır. İki sütun arasında bir boşluk vardır, üç sütun arasında iki boşluk. Kenarlarda boşluk olmaz."],ornek:a`<style>
  .izgara { display: grid; width: 340px; gap: 20px; grid-template-columns: 1fr 1fr 2fr; }
  .izgara div { background: #0b1530; color: #fff; padding: 8px; }
</style>
<div class="izgara">
  <div>75</div>
  <div>75</div>
  <div>150</div>
</div>`,cikti:"",adim:[["display: grid;","Kabın içindekiler artık çizelge gibi dizilir."],["gap: 20px;","Üç sütun arasında iki boşluk var: 2 × 20 = 40 piksel."],["width: 340px;","Boşluklar çıkınca paylaşılacak yer: 340 − 40 = 300."],["1fr 1fr 2fr","Toplam 4 pay var. Bir pay 300 / 4 = 75 piksel. Sütunlar 75, 75, 150."]],hata:["Uzun bir sözcük ya da resim `1fr` sütununu payından geniş yapabilir. Bunu önlemek için `minmax(0, 1fr)` yaz: “en az 0, en çok bir pay”."],neden:["Toplam yer 320 piksel. Önce sütunların arasındaki boşluk ayrılır: 20 piksel.","Paylaşılacak yer kalır: 320 − 20 = 300.","`1fr 2fr` “birine bir pay, ötekine iki pay” demektir. Toplam 3 pay var.","İlk sütun bir pay alır: 300 / 3 = 100."],yanlis:{107:"Önce boşluğu çıkar: paylaşılan yer 320 değil 300 piksel.",106.67:"Önce boşluğu çıkar: paylaşılan yer 320 değil 300 piksel.",200:"200 ikinci sütun; o iki pay alıyor.",150:"Alan ikiye bölünmüyor. 1 + 2 = 3 pay var.",160:"Alan ikiye bölünmüyor. 1 + 2 = 3 pay var, boşluk da önce çıkar."},soru:{k:`width: 440px;
display: grid;
gap: 20px;
grid-template-columns: 1fr 1fr 1fr;`,s:"Bir sütun kaç piksel?",c:"133.33",kabul:["133","133,33","133.3","133,3"],y:{140:"Tek boşluk çıkardın. Üç sütun arasında iki boşluk vardır.",146:"Boşlukları çıkarmayı unuttun: iki boşluk 40 piksel eder.",146.67:"Boşlukları çıkarmayı unuttun: iki boşluk 40 piksel eder."},n:["Toplam yer 440 piksel. Üç sütun yan yana duruyor.","`gap` yalnızca sütunların **arasına** konur. Üç sütunun arasında iki boşluk olur: 20 + 20 = 40.","Sütunlara kalan yer: 440 − 40 = 400.","Üç tane `1fr` eşit pay demektir. 400 / 3 = 133.33 (yaklaşık)."]},yap:{istek:"Üç kartı yan yana, eşit genişlikte ve 16 piksel aralıkla diz.",bas:a`<style>
  .liste {
    width: 332px;
  }
  .liste div { background: #0b1530; color: #fff; }
</style>
<div class="liste">
  <div>Bir</div>
  <div>İki</div>
  <div>Üç</div>
</div>`,coz:a`<style>
  .liste {
    width: 332px;
    display: grid;
    gap: 16px;
    grid-template-columns: 1fr 1fr 1fr;
  }
  .liste div { background: #0b1530; color: #fff; }
</style>
<div class="liste">
  <div>Bir</div>
  <div>İki</div>
  <div>Üç</div>
</div>`,test:[["getComputedStyle(document.querySelector('.liste')).display === 'grid'","`.liste` henüz ızgara değil: `display: grid` ekle.",["`<div>` kutuları kendiliğinden alt alta dizilir; `.liste` onları yan yana koymayı bilmiyor.","`display: grid` içindeki kutuları satır ve sütunlara yerleştirir. `gap` ile sütun ayarları ancak ondan sonra işe yarar."]],["new Set([...document.querySelectorAll('.liste div')].map(d => d.offsetTop)).size === 1","Kartlar yan yana değil. `grid-template-columns` ile üç sütun tanımla.",["Izgara açık ama kaç sütun olacağı söylenmedi. Söylenmezse tek sütun olur, kartlar alt alta kalır.","`1fr` bir eşit pay demektir. Üç sütun için üç pay yaz: `1fr 1fr 1fr`."]],["[...document.querySelectorAll('.liste div')].every(d => d.offsetWidth === 100)","Her kart 100 piksel olmalı (332 − iki boşluk = 300, üçe bölünür). Aralık 16 piksel, sütunlar eşit olsun.",["Aralık yoksa 332 piksel üçe bölünür ve kartlar 100'den geniş çıkar. Sütunlar eşit değilse biri büyük olur.","Aralığı `gap: 16px` verir. Üç kart arasında **iki** boşluk vardır: 332 − 32 = 300."]]],ipucu:"Üç satır eklenecek: `display`, `gap` ve `grid-template-columns`. Eşit pay için her sütuna `1fr`."}}],proje:{amac:"Kendini tanıtan tek sayfalık bir portföy kuracaksın. Hem telefonda hem bilgisayarda düzgün görünecek, klavyeyle de kullanılabilecek.",adimlar:["Sayfa adını `<h1>`, ana içeriği `<main>` içine koy.","Projelerini bir ızgarada diz. `repeat(auto-fit, minmax(200px, 1fr))` dar ekranda kendiliğinden tek sütuna iner.","Bir iletişim alanı ekle: e-posta kutusu ve gönder düğmesi.","Kutunun `<label>` etiketi olsun. `for` değeri, kutunun `id` değeriyle aynı olmalı; böylece etikete basınca kutu seçilir."],bas:a`<style>
  .projeler {
    /* ızgara */
  }
</style>
<h1>Adın</h1>`,coz:a`<style>
  .projeler { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
  .projeler article { border: 1px solid #a07c34; border-radius: 12px; padding: 16px; }
</style>
<h1>Ada</h1>
<main>
  <h2>Projelerim</h2>
  <div class="projeler">
    <article><h3>Not defteri</h3><p>Notları tarayıcıda saklar.</p></article>
    <article><h3>Hava durumu</h3><p>Seçilen şehrin sıcaklığını gösterir.</p></article>
  </div>
  <h2>İletişim</h2>
  <form>
    <label for="eposta">E-posta</label>
    <input id="eposta" type="email">
    <button>Gönder</button>
  </form>
</main>`,test:[["document.querySelectorAll('h1').length === 1","Sayfada bir tane `<h1>` olmalı.",["`<h1>` sayfanın adıdır. Birden çok olursa hangisinin asıl başlık olduğu anlaşılmaz.","Bölüm başlıkları için `<h2>`, proje adları için `<h3>` kullan."]],["!!document.querySelector('main')","Ana içeriği `<main>` ile sar.",["`<main>` sayfanın asıl içeriğini gösterir; ekran okuyucu kullanan biri doğrudan buraya gelir.","Projeler ve iletişim bölümü onun içinde durmalı."]],["[...document.querySelectorAll('main *')].some(x => getComputedStyle(x).display === 'grid' && x.children.length >= 2)","Projeler için `display: grid` kullanan ve en az iki proje içeren bir kap gerekiyor.",["Izgara, kartları ekranın genişliğine göre yan yana ya da alt alta dizer. Telefonla bilgisayarı aynı kod karşılar.","Izgara özelliği kartlara değil, kartları **saran** kutuya yazılır."]],["!!document.querySelector('input[type=email]')",'E-posta kutusu yok: `<input type="email">`.',['`type="email"` telefonda @ işaretli klavyeyi açar ve yazılanın e-postaya benzeyip benzemediğini denetler.',"Düz bir kutuda ikisi de olmaz."]],["[...document.querySelectorAll('input')].length > 0 && [...document.querySelectorAll('input')].every(x => x.labels.length > 0)",'Kutunun etiketi yok. `<label for="...">` değeri, kutunun `id` değeriyle aynı olmalı.',["Etiket bağlı değilse ekran okuyucu yalnızca “metin kutusu” der, ne yazılacağını söylemez.","Bağlayınca etikete tıklamak da kutuyu seçer. Bağ, `for` ile `id` aynı olduğunda kurulur."]],["!!document.querySelector('form button, form input[type=submit]')","Formun içinde bir gönder düğmesi olmalı.",["Düğme olmadan yazılan bilgi hiçbir yere gitmez.","Düğme `<form>` etiketinin **içinde** olmalı; dışındaki düğme formu göndermez."]]]}},{dil:"git",calisir:!1,dersler:[{ne:["Git, projenin geçmişini tutar. Bir şeyi bozduğunda dünkü hâline dönebilirsin. Ama Git her kaydettiğin dosyayı kendiliğinden geçmişe yazmaz; neyi ne zaman yazacağına sen karar verirsin.","Bir değişiklik üç yerden geçer. **Çalışma dizini**: dosyayı düzenlediğin yer. **Hazırlama alanı**: “bir sonraki kayda bunlar girsin” dediğin liste. **Geçmiş**: kalıcı kayıtlar.","Alışverişe benzet: raftan bakmak, sepete koymak, kasadan geçirmek. `git add` sepete koyar, `git commit` kasadan geçirir. `git status` ise neyin nerede olduğunu söyler. Emin olmadığın her an çalıştırabilirsin; hiçbir şeyi değiştirmez."],ornek:`git status --short
git add rapor.txt
git status --short
git commit -m "Raporu ekle"
git status --short`,cikti:`?? rapor.txt
A  rapor.txt
[main 3f2a91c] Raporu ekle`,ciktiNot:"Kayıt numarası (3f2a91c) her seferinde farklı çıkar.",adim:[["?? rapor.txt","İki soru işareti: Git bu dosyayı ilk kez görüyor, henüz izlemiyor."],["git add rapor.txt","Dosya hazırlama alanına alınır. Sessizdir, ekrana bir şey yazmaz."],["A  rapor.txt","`A` “eklendi” (added): sıradaki kayda girecek."],['git commit -m "Raporu ekle"',"Hazırlananlar geçmişe yazılır. `-m` kaydın açıklamasıdır."],["git status --short","Bu kez boş: bekleyen değişiklik kalmadı."]],hata:["`git add` yaptıktan sonra dosyayı yeniden değiştirirsen son değişiklik kayda girmez. Hazırlama alanında, `add` dediğin andaki hâli durur. Yeniden `git add` gerekir."],neden:["Bir git komutu iki parçadır: önce programın adı `git`, sonra ona ne yapacağını söyleyen **alt komut**.","`add` hazırlar, `commit` kaydeder, `log` geçmişi listeler. Hiçbiri “şu an ne durumdayım” sorusuna cevap vermez.","Git'in alt komutları İngilizce sözcüklerdir. “Durum” sözcüğünün İngilizcesini düşün.","Durum: status. Komutun tamamı `git status`."],yanlis:{"git status":"Komut doğru. Alt komut yalnızca `git` sözcüğünden sonraki kısım: status.",add:"`add` durumu göstermez, dosyayı hazırlama alanına alır.",log:"`log` geçmişteki kayıtları listeler. Bekleyen değişiklikleri göstermez.",diff:"`diff` değişen satırları gösterir. Dosyaların hangi aşamada olduğunu başka bir komut özetler."},soru:{k:"a.txt değiştirildi → git add a.txt → a.txt yeniden değiştirildi → git commit",s:"İkinci değişiklik kayda girer mi? (evet / hayır)",c:"hayır",kabul:["hayir"],y:{evet:"Kayıt, `add` anındaki hâli alır. İkinci değişiklik `add`den sonra yapıldı; hazırlanmadı."},n:["Git'te kayıt iki adımdır: `git add` değişikliği hazırlar, `git commit` hazırlananı kaydeder.","`git add` dosyanın **o anki** hâlinin fotoğrafını çeker.","İkinci değişiklik fotoğraf çekildikten sonra yapıldı. Dosyada var ama fotoğrafta yok.","`git commit` fotoğrafı kaydeder, yani cevap: hayır. Girmesi için yeniden `git add a.txt` gerekirdi."]},yap:{istek:"`index.html` dosyasını hazırlama alanına al, sonra “Ana sayfayı ekle” açıklamasıyla kaydet. İki komut yaz.",bas:"",coz:`git add index.html
git commit -m "Ana sayfayı ekle"`,kontrol:[[/^git add (\.\/)?index\.html$/m,"Önce dosyayı hazırla: `git add` ve ardından dosyanın adı.",["Git, değişen her dosyayı kendiliğinden kaydetmez. Hangisinin kayda gireceğini `git add` ile sen seçersin.","Yeni bir dosyayı eklemeden `git commit` dersen Git kaydedecek bir şey bulamaz."]],[/^git commit (-m|--message)[ =]?["']Ana sayfayı ekle["']$/m,"Sonra kaydet: `git commit -m` ve tırnak içinde açıklama. Açıklama birebir “Ana sayfayı ekle” olmalı.",["`git add` dosyayı yalnızca hazırlar, geçmişe yazmaz. Geçmişe yazan `git commit`.","`-m` “açıklama burada” demektir. Açıklama birden çok sözcük olduğu için tırnak gerekir; tırnaksız yazarsan sonraki sözcükler dosya adı sanılır."]],[/git add[\s\S]*git commit/,"Sıra ters. Önce hazırlanır, sonra kaydedilir.",["Kayıt, o an hazırlanmış olanı alır. Önce kaydedersen dosya henüz hazır olmadığı için kayda girmez.","Zarfı önce doldurup sonra kapatmak gibi."]]],ipucu:"Sepete koy, sonra kasadan geçir."}},{ne:["Çalışan bir projeye yeni bir özellik ekleyeceksin ama bozmaktan korkuyorsun. Dal açarsan ayrı bir yolda çalışırsın; ana yol olduğu gibi kalır. İş bitince iki yolu birleştirirsin.","Dal, dosyaların kopyası değildir. Geçmişteki bir kaydı gösteren küçük bir etikettir. Bu yüzden dal açmak anlıktır ve yer kaplamaz. Yeni kayıt yaptıkça etiket ileri taşınır.","`git switch arama` var olan dala geçer. `git switch -c arama` önce dalı **oluşturur**, sonra ona geçer; `-c` “create” sözcüğünden gelir. Birleştirmek için önce hedef dala geçer, sonra `git merge arama` dersin."],ornek:`git switch -c arama
git branch
git commit -am "Arama kutusu"
git switch main
git merge arama`,cikti:`* arama
  main`,ciktiNot:"Bu, `git branch` komutunun çıktısı. Yıldız, üstünde olduğun dalı gösterir.",adim:[["git switch -c arama","`arama` dalı bulunduğun kayıttan açılır ve ona geçersin."],['git commit -am "Arama kutusu"',"Kayıt yalnızca `arama` dalına eklenir. `main` yerinde durur."],["git switch main","Ana dala dönersin. Dosyalar `main` dalındaki hâline gelir; arama kutusu görünmez. Kaybolmadı, öbür dalda."],["git merge arama","`arama` dalındaki kayıtlar **bulunduğun** dala, yani `main` dalına alınır."]],hata:["`git merge` hep bulunduğun dala alır. `arama` üzerindeyken `git merge main` yazarsan ters yönde birleştirirsin. Önce `git branch` ile yıldıza bak."],neden:["`git switch` üzerinde çalıştığın dalı değiştirir.","`-c` bir seçenektir (create, “oluştur”): dal yoksa önce onu açar.","Seçenekten sonra gelen sözcük yeni dalın adıdır.","Komut bitince o dalın üstündesin: arama."],yanlis:{main:"`main` önceki daldı. `switch` seni yeni dala geçirdi.","-c":"`-c` bir seçenek: “oluştur”. Dalın adı ondan sonra gelir.",switch:"`switch` komutun adı. Dalın adı en sonda."},soru:{k:`git switch main
git merge odeme`,s:"Kayıtlar hangi dala eklenir?",c:"main",y:{odeme:"`odeme` kaynaktır, oradan alınır. `merge` bulunduğun dala ekler; ilk satırda `main` dalına geçildi."},n:["`git switch` üzerinde çalıştığın dalı değiştirir. İlk satırdan sonra hangi dalda olduğuna bak.","`git merge odeme`, “odeme dalındaki kayıtları **bulunduğum** dala getir” demektir.","Yazılan ad kaynaktır, oradan alınır; o dal değişmez.","Üzerinde olduğun dal main. Kayıtlar oraya eklenir."]},yap:{istek:"`giris-ekrani` adında yeni bir dal aç ve ona geç. Tek komut yaz.",bas:"",coz:"git switch -c giris-ekrani",kontrol:[[/^git (switch|checkout) /m,"Dal değiştiren komutla başla: `git switch`.",["Üzerinde çalıştığın dalı `git switch` değiştirir. Eski adı `git checkout`; o da olur.","Dal değiştirince yeni kayıtların ana dala değil oraya yazılır."]],[/^git (switch (-c|--create)|checkout -b) /m,"Dal henüz yok; önce oluşturulmalı. `switch` ile `-c` seçeneğini kullan.",["`git switch` tek başına var olan bir dala geçer. Olmayan bir ad verirsen Git hata verir.","`-c` (create, “oluştur”) önce dalı açar, sonra oraya geçer. İki iş, tek komut."]],[/ giris-ekrani$/m,"Dalın adı en sona yazılır: giris-ekrani. Dal adında boşluk olmaz.",["Git `-c` seçeneğinden sonraki sözcüğü dalın adı sayar.","Boşluk sözcükleri ayırır; `giris ekrani` yazarsan ikinci sözcük ayrı bir şey sanılır. Bu yüzden araya kısa çizgi konur."]]],ipucu:"Örneğin ilk satırına bak ve dalın adını değiştir."}},{ne:["Kaydetmeden önce “tam olarak neyi değiştirdim?” diye bakmak iyi bir alışkanlıktır. Unutulan bir deneme satırı ya da yanlışlıkla eklenen bir şifre en kolay o anda yakalanır.","`git diff` satır satır farkı gösterir. Başında `-` olan satır silinmiş, `+` olan satır eklenmiştir. Değişen bir satır ikisiyle birden görünür: eski hâli eksiyle, yeni hâli artıyla.","Ama hangi farkı? `git diff` henüz **hazırlamadığın** değişiklikleri gösterir. `git add` yaptıktan sonra ekran boş kalır; bu değişiklik kayboldu demek değildir. Hazırladıklarını görmek için `git diff --cached` yazılır. `--staged` de aynı işi yapar."],ornek:`git diff
git add fiyat.txt
git diff
git diff --cached`,cikti:`-Fiyat: 100
+Fiyat: 120`,ciktiNot:"Üst satırlardaki dosya bilgileri kısaltıldı. Bu fark ilk ve son komutta görünür; ortadaki `git diff` boştur.",adim:[["git diff","Hazırlanmamış fark görünür: 100 gitmiş, 120 gelmiş."],["git add fiyat.txt","Değişiklik hazırlama alanına alınır."],["git diff","Boş çıkar, çünkü hazırlanmamış değişiklik kalmadı."],["git diff --cached","Hazırlanan fark: `git commit` dersen geçmişe yazılacak olan tam olarak budur."]],hata:["`git diff` boş diye “değişiklik yok” sanma. Önce `git status` ile bak; değişikliklerin hepsi hazırlanmış olabilir."],neden:["`git diff` tek başına, henüz `git add` **demediğin** değişiklikleri gösterir.","Bizim istediğimiz tersi: `add` ile hazırlanmış olanları son kayıtla karşılaştırmak.","Bunun için komuta bir seçenek eklenir. Uzun seçenekler iki tireyle başlar.","Seçenek `--cached`. Aynı işi yapan ikinci adı `--staged`; o da doğru sayılır."],kabul:["--staged","git diff --cached","git diff --staged"],yanlis:{cached:"Sözcük doğru, başındaki iki tire eksik: `--cached`. Seçenekler tireyle yazılır.",staged:"Sözcük doğru, başındaki iki tire eksik.","-cached":"Uzun seçenekler iki tireyle başlar: `--cached`.",diff:"`diff` alt komutun kendisi. Soru ona eklenen seçeneği istiyor."},soru:{k:`-Selam
+Merhaba`,s:"Dosyada şu an hangi sözcük var?",c:"merhaba",y:{selam:"Başında eksi olan satır silinmiştir. Dosyada artı ile gösterilen var."},n:["Bu bir `git diff` çıktısı: dosyanın eski ve yeni hâlini alt alta gösterir.","Başında `-` olan satır dosyadan **çıkarılmıştır**.","Başında `+` olan satır dosyaya **eklenmiştir**. Şu an dosyada olan odur.","Artılı satırda “Merhaba” yazıyor."]},yap:{istek:"Kaydetmeden önceki son kontrolü yap: önce bütün değişiklikleri hazırla, sonra hazırlananların farkını göster. İki komut yaz.",bas:"",coz:`git add .
git diff --cached`,kontrol:[[/^git add (\.|-A|--all)$/m,"Bütün değişiklikleri hazırlamak için `git add .` yaz. Nokta “bu dizindeki her şey” demektir.",["Hazırlanmamış bir değişiklik kayda girmez, bu yüzden son kontrolde de görünmez.","`git add .` bu klasörde değişen her dosyayı hazırlama alanına alır."]],[/^git diff (--cached|--staged)$/m,"Hazırlananların farkı için `git diff` komutuna bir seçenek eklemen gerekiyor. Seçeneksiz hâli boş çıkar.",["`git diff` tek başına **hazırlanmamış** değişikliklere bakar. Hepsini az önce hazırladığın için gösterecek bir şey bulamaz.","`--cached` “hazırlananlara bak” demektir; kaydetmek üzere olduğun şeyin tam kendisi."]],[/git add[\s\S]*git diff/,"Sıra ters. Önce hazırla, sonra farka bak.",["Farka önce bakarsan henüz hiçbir şey hazır değildir, komut boş çıkar.","Önce hazırla ki kontrol ettiğin şey kaydedeceğin şey olsun."]]],ipucu:"İkinci komutun seçeneği “hazırlanmış” anlamına gelir ve iki tireyle başlar."}}],proje:{amac:"Bilgisayarında küçük bir depo kuracak, bir özelliği ayrı dalda geliştirip ana dala alacaksın. Ekip işlerinde her gün yapılan döngü budur.",fark:{"Listeyi başlat":["Ana dalda yalnızca ilk kayıt var. Öteki iki kayıt hâlâ `alisveris` dalında duruyor.","`git switch main` ile ana dala geç, sonra `git merge alisveris` ile kayıtları oraya al."]},adimlar:["Boş bir klasör aç, içine gir. `git init -b main` ile depoyu başlat. Git ilk kayıtta adını ve e-postanı sorarsa ekranda önerdiği iki `git config` komutunu kendi bilgilerinle çalıştır.",'`echo "Yapılacaklar" > liste.txt` ile dosya oluştur ve “Listeyi başlat” açıklamasıyla kaydet.','`git switch -c alisveris` ile dal aç. `echo "Süt al" >> liste.txt` ile satır ekle, “Süt eklendi” diye kaydet.','Aynı dalda `echo "Ekmek al" >> liste.txt` ile bir satır daha ekle, “Ekmek eklendi” diye kaydet.',"`git switch main` ile ana dala dön, `git merge alisveris` ile birleştir.","`git log --format=%s` yaz. Kayıtlarının açıklamaları, en yenisi üstte olacak şekilde listelenir."],sonuc:"`git log --format=%s` komutunun çıktısını buraya yapıştır",coz:`git init -b main
echo "Yapılacaklar" > liste.txt
git add liste.txt
git commit -m "Listeyi başlat"
git switch -c alisveris
echo "Süt al" >> liste.txt
git commit -am "Süt eklendi"
echo "Ekmek al" >> liste.txt
git commit -am "Ekmek eklendi"
git switch main
git merge alisveris
git log --format=%s`,cikti:`Ekmek eklendi
Süt eklendi
Listeyi başlat`}},{dil:"cs",calisir:!1,komut:"dotnet run",dersler:[{ne:["C# her değişkenin türünü bilmek ister. `int n = 5;` diye yazabilirsin ya da `var n = 5;` deyip türü derleyiciye bırakabilirsin. `var` “türü yok” demek değildir; derleyici sağdaki değere bakar ve bir kez karar verir. `n` artık hep `int` olur.","Tür, işlemin sonucunu da değiştirir. İki tam sayıyı bölersen sonuç yine tam sayıdır ve virgülden sonrası **atılır**. Yuvarlanmaz: 9 / 2 = 4, 9 / 5 = 1.","Kesirli sonuç istiyorsan sayılardan en az biri kesirli olmalı: `9 / 2.0` sonucu 4,5'tir. Bölmeden kalanı ise `%` verir: `9 % 2` sonucu 1'dir."],ornek:a`var toplam = 17;
var kisi = 5;

Console.WriteLine(toplam / kisi);
Console.WriteLine(toplam % kisi);`,cikti:`3
2`,adim:[["var toplam = 17;","17 tam sayı olduğu için `toplam` değişkeninin türü `int` olur."],["toplam / kisi","17'nin içinde 5 üç kez tam olarak vardır. 3,4'ün kesirli kısmı atılır: 3."],["toplam % kisi","Üç kez 5, 15 eder. Geriye kalan: 17 − 15 = 2."]],hata:["`double ort = 9 / 2;` yazınca `ort` 4,5 olmaz, 4 olur. Önce sağ taraf hesaplanır; orada iki tam sayı var. `9 / 2.0` yaz."],neden:["9 ve 2'nin ikisi de tam sayı (`int`).","C#'ta iki tam sayı bölünürse sonuç da tam sayıdır. Hesap makinesindeki virgüllü kısım **atılır**, yuvarlanmaz.","Şunu sor: 9'un içinde kaç tane tam 2 var?","2 × 4 = 8 sığar, bir tane daha sığmaz. n = 4."],yanlis:{4.5:"Hesap makinesi böyle der. Ama iki tam sayının bölümü tam sayıdır; ,5 atılır.","4,5":"Hesap makinesi böyle der. Ama iki tam sayının bölümü tam sayıdır; ,5 atılır.",5:"Yuvarlama yapılmaz. Kesirli kısım ne olursa olsun atılır.",1:"1 bölmeden kalan. Onu `9 % 2` verir."},soru:{k:`var a = 7 / 4;
var b = 7 % 4;
Console.WriteLine(a + b);`,s:"Ekrana ne yazılır?",c:"4",y:{13:"`+` iki sayıyı yan yana koymaz, toplar: 1 + 3.",5:"Bölme yukarı yuvarlanmaz: 7 / 4 = 1.",1.75:"Tam sayı bölmesinde kesir atılır: 7 / 4 = 1. Sonra kalan eklenir."},n:["7 ve 4 tam sayı. C#'ta iki tam sayı bölününce sonuç da tam sayı olur, virgülden sonrası atılır.","7'nin içinde 4 yalnızca bir kez var: a = 1.","`%` bölmeden **artanı** verir. 4 çıkınca 7 − 4 = 3 artar: b = 3.","`a + b` iki sayıyı toplar: 1 + 3 = 4."]},yap:{istek:"135 dakikayı saat ve dakika olarak yazdır. Saat için bölmeyi, kalan dakika için `%` işlemini kullan.",bas:a`var sure = 135;
var saat = 0;   // burayı değiştir
var dakika = 0; // burayı değiştir
Console.WriteLine(saat);
Console.WriteLine(dakika);`,coz:a`var sure = 135;
var saat = sure / 60;
var dakika = sure % 60;
Console.WriteLine(saat);
Console.WriteLine(dakika);`,cikti:`2
15`,kontrol:[[/saat=sure\/60;/,"Bir saatte 60 dakika var. Kaç tam saat sığdığını bölme bulur: `sure / 60`.",["Şu an `saat` 0 verilmiş, hesap yok.","İki tam sayı bölününce C# virgülden sonrasını atar: 135 / 60 = 2. Tam saat sayısı için istediğimiz de bu."]],[/dakika=(sure%60|sure-saat\*60|sure-60\*saat);/,"Tam saatler çıkınca geriye kalan dakikayı `%` bulur: `sure % 60`.",["2 saat 120 dakika eder; 135 dakikadan geriye 15 kalır.","`%` bölme işleminden **artanı** verir. `/` ile bulduğun sonuca sığmayan kısım budur."]]],ipucu:"135'in içinde 60 iki kez var, geriye 15 kalır. İlkini `/`, ikincisini `%` verir."}},{ne:["Kullanıcı yaşını girmediyse ne yazarsın? 0 yazmak yanlıştır, çünkü 0 da bir yaştır. “Değer yok” demenin yolu `null`dır.","`int` normalde boş olamaz. Türün yanına soru işareti koyarsan (`int?`) “tam sayı ya da boş” demiş olursun.","Boş olabilecek değeri kullanırken yedek bir değer gerekir. `x ?? 8` şöyle okunur: “x doluysa x, boşsa 8”. Sağdaki yalnızca sol taraf **null** ise kullanılır; 0 ya da boş metin için değil."],ornek:a`int? girilen = null;
int? sifir = 0;
string? ad = null;

Console.WriteLine(girilen ?? 18);
Console.WriteLine(sifir ?? 18);
Console.WriteLine(ad?.Length ?? 0);`,cikti:`18
0
0`,adim:[["int? girilen = null;","Soru işareti sayesinde `int` boş olabilir."],["girilen ?? 18","Sol taraf null, o yüzden yedek değer olan 18 yazılır."],["sifir ?? 18","0 bir değerdir, null değildir. Sonuç 0."],["ad?.Length ?? 0","`?.` “ad boşsa hiç sorma, null ver” demektir. Null gelince `??` onu 0 yapar."]],hata:["`ad.Length` yazarsan ve `ad` boşsa program `NullReferenceException` ile durur: “olmayan bir şeyin uzunluğunu sordun”. Boş olabilecek değerde `?.` kullan."],neden:["`int?` “içinde sayı olabilir ya da hiçbir şey olmayabilir” demektir.","Burada x'e null verilmiş: kutu boş. Boş olmak, sıfır olmak değildir.","`x ?? 8` şöyle okunur: x doluysa onu kullan, boşsa sağdaki **yedeği** kullan.","x boş, yedek kullanılır: y = 8."],yanlis:{null:"`??` tam da bunu önler. Sol taraf null ise sağdaki değer alınır.",0:"Boş `int?` kendiliğinden 0 olmaz. Yedek değer yazılmış: 8."},soru:{k:`int? x = 0;
var y = x ?? 8;`,s:"Bu kez y kaçtır?",c:"0",y:{8:"0 boş demek değildir, bir sayıdır. `??` yalnızca null görünce sağa geçer."},n:["`int?`, “içinde sayı olabilir, boş (null) da olabilir” demektir.","Burada x boş değil. İçine bir sayı konmuş: sıfır.","`??` şöyle okunur: soldaki **null** ise sağdakini al, değilse soldakini kullan. Sıfır bir sayıdır, null değildir.","Soldaki kullanılır: y = 0."]},yap:{istek:"Kullanıcı ad girmediyse “Misafir” yazdır. `??` kullan.",bas:a`string? ad = null;
Console.WriteLine(ad);`,coz:a`string? ad = null;
Console.WriteLine(ad ?? "Misafir");`,cikti:"Misafir",kontrol:[[/ad\?\?/,"Değişkenden sonra `??` ile yedek değere geç.",["`ad` boş (`null`). Olduğu gibi yazdırırsan ekranda boş bir satır görünür.","`??` soldaki değer boşsa sağdakini kullanır; doluysa soldakine dokunmaz."]],[/ad\?\?"Misafir"/,'Yedek değer çift tırnak içinde, baş harfi büyük: "Misafir".',["`??` işaretinin sağı, değer yokken kullanılacak olandır. Orası boş kalırsa program derlenmez.","Yazılar çift tırnak içinde durur. Tırnaksız `Misafir`, C# için bir değişken adıdır."]],[/WriteLine\(ad\?\?"Misafir"\);/,"İfade `Console.WriteLine( … );` parantezinin içinde olmalı. Ya da sonucu yazdırdığından emin ol.",["Yedek değeri hesaplamak onu göstermez.","`Console.WriteLine` yalnızca parantezinin içindekini yazar; ifadenin tamamı orada olmalı."]]],ipucu:"Parantezin içindeki `ad` sözcüğünün yanına ekleme yapacaksın."}},{ne:["LINQ, listelerle çalışmak için hazır işlemlerdir. Döngü yazıp ara değişken tutmak yerine ne istediğini söylersin: şunları seç, şuna çevir, topla.","`Where` süzer: koşulu sağlamayan eleman gider. `Select` dönüştürür: her elemanın yerine yenisi gelir, eleman **sayısı değişmez**. `Sum`, `Count`, `First` ise tek bir sonuç üretir.","Sıra önemlidir. Zincir soldan sağa çalışır; her adım, bir öncekinin bıraktığı listeyle devam eder. Önce süzüp sonra çarpmakla, önce çarpıp sonra süzmek farklı sonuç verebilir."],ornek:a`var fiyat = new[] { 10, 50, 30 };

var pahali = fiyat.Where(f => f >= 30).ToList();
Console.WriteLine(pahali.Count);

var yeni = fiyat.Where(f => f >= 30).Select(f => f + 5).Sum();
Console.WriteLine(yeni);`,cikti:`2
90`,adim:[["fiyat.Where(f => f >= 30)","10 gider; 50 ve 30 kalır. `f` her adımda sıradaki elemandır."],[".ToList()","Sonucu gerçek bir listeye çevirir. `Count` 2 verir."],[".Select(f => f + 5)","50 → 55, 30 → 35. Hâlâ iki eleman var."],[".Sum()","55 + 35 = 90."]],hata:["`Where` ve `Select` asıl listeyi değiştirmez. `fiyat` hâlâ üç elemanlıdır. Sonucu bir değişkene atamazsan kaybolur."],neden:["Zincir soldan sağa işler. `Where(x=>x>1)` 1'den büyük olanları geçirir.","1 elenir, çünkü kendisinden büyük değildir. 2 ve 3 kalır.","`Select(x=>x*2)` kalanların her birini ikiye katlar: 4 ve 6.","`Sum()` ikisini toplar: 4 + 6 = 10."],yanlis:{12:"1'i de kattın. `Where(x=>x>1)` onu eledi, çünkü 1 kendisinden büyük değil.",5:"Süzdün ve topladın ama `Select` ile ikiye katlamayı atladın.",6:"Yalnızca son elemanı aldın ya da süzmeden topladın. Kalanlar 4 ve 6; ikisi toplanır.",2:"2 kalan eleman sayısı. `Sum` onları toplar."},soru:{k:"new[] {1, 2, 3}.Select(x => x * 2).Where(x => x > 3).Sum();",s:"Bu kez önce çarpılıp sonra süzülüyor. Toplam nedir?",c:"10",y:{6:"Çarpınca liste 2, 4, 6 olur. 3'ten büyük olanlar 4 ve 6; ikisini de topla.",12:"2 elendi, çünkü 3'ten büyük değil."},n:["Zincir soldan sağa işler. Önce `Select` her sayıyı 2 ile çarpar: 2, 4, 6.","Sonra `Where(x => x > 3)` bu **yeni** listeye bakar, baştaki 1, 2, 3'e değil.","2 elenir, 4 ve 6 kalır.","`Sum()` kalanları toplar: 4 + 6 = 10."]},yap:{istek:"Bitmemiş görevlerin sürelerini topla. Her görevde `Sure` ve `Bitti` var. Önce bitmemişleri süz, sonra sürelerini topla.",bas:a`var gorevler = new[] {
    new { Sure = 30, Bitti = true },
    new { Sure = 45, Bitti = false },
    new { Sure = 20, Bitti = false },
};
var kalan = 0; // burayı değiştir
Console.WriteLine(kalan);`,coz:a`var gorevler = new[] {
    new { Sure = 30, Bitti = true },
    new { Sure = 45, Bitti = false },
    new { Sure = 20, Bitti = false },
};
var kalan = gorevler.Where(g => !g.Bitti).Sum(g => g.Sure);
Console.WriteLine(kalan);`,cikti:"65",kontrol:[[/gorevler\.Where\(/,"Önce süz: `gorevler.Where(...)`.",["Önce süzmezsen bitmiş görev de toplama girer: 30 + 45 + 20 = 95 çıkar, istenen 65.","`Where` her göreve bir koşul sorar ve yalnızca “evet” olanları bırakır."]],[/Where\(\(?(\w+)\)?=>(!\1\.Bitti|\1\.Bitti==false|\1\.Bittiisfalse)\)/,"Koşul “bitmemiş” olmalı. Ünlem işareti “değil” demektir: `!g.Bitti`.",["`Where` içine **kalmasını** istediklerini tarif edersin. `g => g.Bitti` yazarsan bitmişler kalır, tam tersi.","`!` cevabı ters çevirir: `!g.Bitti`, “bitmemiş” demektir."]],[/(\.Sum\(\(?(\w+)\)?=>\2\.Sure\)|\.Select\(\(?(\w+)\)?=>\3\.Sure\)\.Sum\(\));/,"Kalanların süresini topla: `.Sum(g => g.Sure);`",["Süzgeçten sonra elinde sayı değil, iki görev var. Görevler doğrudan toplanamaz.","`g => g.Sure` her görevin hangi bilgisinin toplanacağını söyler: 45 + 20 = 65."]]],ipucu:"İki parça nokta ile bağlanır: `Where` hangilerini alacağını, `Sum` neyi toplayacağını söyler."}}],proje:{amac:"Görevlerini tutan küçük bir program yazacaksın. Bitmemişleri öncelik sırasına dizecek, listeyi JSON metnine çevirip geri okuyacak. Bir programın verisini saklayıp yeniden açmasının temeli budur.",fark:{"2 Rapor\n3 Fatura\n3":["Doğru görevler geldi, sıra ters: önemsiz olan üstte.","`OrderBy` küçükten büyüğe dizer. Önceliği yüksek olanı üste almak için `OrderByDescending` kullan."],"3 Fatura\n2 Rapor\n1 Yedek\n3":["“Yedek” bitmiş bir görev, listede olmamalıydı.","Sıralamadan önce süz: `Where(x => !x.Bitti)`. `!` işareti “değil” demektir."],"3 Fatura\n2 Rapor\n2":["Görevler doğru, son sayı 2 değil 3 olmalıydı.","JSON'a yalnızca bitmemişleri çevirmişsin. Saklanması gereken bütün liste; bitmiş görev de kaybolmamalı."]},adimlar:["`Gorev` türünü bir `record` ile tanımla: `Ad`, `Oncelik`, `Bitti`. `record`, veri tutan türler için kısa yazımdır.","Üç görevlik bir liste kur: biri bitmiş, ikisi bitmemiş olsun.","Bitmemişleri `Where` ile süz, `OrderByDescending` ile önceliği yüksek olan üstte olacak şekilde yazdır.","`JsonSerializer.Serialize` ile metne çevir, `Deserialize` ile geri oku ve kaç görev geldiğini yazdır."],bas:a`using System.Text.Json;

var gorevler = new List<Gorev> {
    new("Rapor", 2, false),
    new("Fatura", 3, false),
    new("Yedek", 1, true),
};
// bitmemişleri öncelik sırasıyla yazdır
// JSON'a çevir, geri oku, sayısını yazdır

record Gorev(string Ad, int Oncelik, bool Bitti);`,coz:a`using System.Text.Json;

var gorevler = new List<Gorev> {
    new("Rapor", 2, false),
    new("Fatura", 3, false),
    new("Yedek", 1, true),
};
foreach (var g in gorevler.Where(x => !x.Bitti).OrderByDescending(x => x.Oncelik)) {
    Console.WriteLine($"{g.Oncelik} {g.Ad}");
}
var json = JsonSerializer.Serialize(gorevler);
var geri = JsonSerializer.Deserialize<List<Gorev>>(json);
Console.WriteLine(geri?.Count ?? 0);

record Gorev(string Ad, int Oncelik, bool Bitti);`,cikti:`3 Fatura
2 Rapor
3`}},{dil:"sh",calisir:!1,dersler:[{ne:["Linux'ta dosyalar iç içe klasörlerde durur ve hepsi tek bir kökten başlar: `/`. Terminalde her an bir klasörün içindesin. `pwd` nerede olduğunu söyler, `ls` içindekileri listeler, `cd` başka yere götürür.","Adresi iki türlü yazabilirsin. **Tam yol** `/` ile başlar ve nerede olursan ol aynı yeri gösterir: `/home/ada/notlar`. **Göreli yol** bulunduğun yerden başlar: `notlar`.","İki kısayol var. `.` “bulunduğum klasör”, `..` “bir üst klasör” demektir. `cd ..` seni bir kat yukarı çıkarır, `cd ../resimler` ise önce yukarı çıkıp yandaki klasöre girer. Tek başına `cd` ev klasörüne döndürür."],ornek:`mkdir -p proje/notlar proje/resimler
cd proje/notlar
pwd
cd ../resimler
pwd`,cikti:`/home/ada/proje/notlar
/home/ada/proje/resimler`,ciktiNot:"Çıktı, `/home/ada` klasöründe başladığını varsayar.",adim:[["mkdir -p proje/notlar proje/resimler","İki klasör oluşturur. `-p` aradaki `proje` klasörü yoksa onu da açar."],["cd proje/notlar","Göreli yol: bulunduğun yerden iki kat aşağı iner."],["cd ../resimler","`..` seni `proje` klasörüne çıkarır, sonra yandaki `resimler` klasörüne girersin."],["pwd","Bulunduğun yerin tam yolunu yazar."]],hata:["`cd /notlar` ile `cd notlar` aynı değildir. Baştaki `/` “kökten başla” demektir; `/notlar` diye bir klasör yoksa “No such file or directory” yanıtı gelir."],neden:["Bir yol, iç içe klasörleri `/` ile ayırarak yazar. Şu an `notlar` klasörünün içindesin.","`..` “bir üst klasör” demektir.","Bir üste çıkmak, yolun **son parçasını** silmek gibidir: `notlar` düşer.","Tam yol her zaman kökten, yani `/` ile başlar: /home/ada."],kabul:["/home/ada/"],yanlis:{"/home":"İki kat çıktın. `..` yalnızca bir kat yukarı götürür.",ada:"Klasörün adı doğru. Ama soru tam yolu istiyor; kökten, `/` ile başlamalı.","home/ada":"Baştaki `/` eksik. Tam yol her zaman kökten başlar.","/":"Köke kadar çıkmadın, yalnızca bir kat."},soru:{k:"/home/ada/proje/kod dizininde: cd ../../notlar",s:"Yeni tam yol nedir?",c:"/home/ada/notlar",kabul:["/home/ada/notlar/"],y:{"/home/ada/proje/notlar":"Tek kat çıktın. Komutta iki tane `..` var.","/home/notlar":"Üç kat çıktın. `kod` ve `proje` düşer, `ada` kalır."},n:["Başladığın yer: `/home/ada/proje/kod`.","`..` “bir üst klasör” demektir. Birinci `..` seni `kod` klasöründen `proje` klasörüne çıkarır.","İkinci `..` bir kat daha çıkarır: `/home/ada`.","Komutun sonunda `notlar` var, yani oradan içine girersin: `/home/ada/notlar`."]},yap:{istek:"`yedek` adında bir klasör oluştur, içine gir ve nerede olduğunu yazdır. Üç komutu üç satıra yaz.",bas:"",coz:`mkdir yedek
cd yedek
pwd`,kontrol:[[/^mkdir (-p )?(\.\/)?yedek\/?$/m,"Klasörü oluşturan komut `mkdir`: `mkdir yedek`.",["Klasör henüz yok. Olmayan bir klasöre giremezsin; `cd` hata verir.","`mkdir`, “make directory” (dizin oluştur) sözcüklerinin kısaltması."]],[/^cd (\.\/)?yedek\/?$/m,"Klasöre giren komut `cd`: `cd yedek`.",["Klasörü oluşturmak seni içine götürmez; hâlâ dışındasın.","`cd`, “change directory” (dizin değiştir) demektir. Sonraki komutlar artık yeni klasörde çalışır."]],[/^pwd$/m,"Bulunduğun yeri yazdıran komut `pwd`. Yanına bir şey yazılmaz.",["Terminal, klasöre girdiğini ayrıca bildirmez.","`pwd` şu an bulunduğun yerin tam yolunu yazar. Doğru yerde olduğunu böyle anlarsın."]],[/mkdir[\s\S]*cd[\s\S]*pwd/,"Sıra önemli: önce oluştur, sonra gir, sonra yazdır.",["Kabuk satırları yukarıdan aşağıya, birer birer çalıştırır.","`cd` önce gelirse girilecek klasör yoktur; `pwd` önce gelirse eski yerini yazar."]]],ipucu:"Komutların adları kısaltmadır: make directory, change directory, print working directory."}},{ne:["Linux'ta her komut küçük bir iş yapar. Güçlü olan, bunları birbirine bağlamaktır. `|` işareti (boru) soldaki komutun ekrana yazacağını alır, sağdaki komuta girdi olarak verir.","`cat gunluk.txt | grep HATA | wc -l` şöyle okunur: dosyayı oku, içinde HATA geçen satırları bırak, kalan satırları say. Üç küçük araçla, program yazmadan bir soruya cevap buldun.","Sonucu ekran yerine dosyaya göndermek için `>` kullanılır. `>` dosyayı **baştan yazar**, eski içerik gider. `>>` ise sonuna ekler."],ornek:`printf "giriş\\nHATA disk\\nçıkış\\nHATA ağ\\n" > gunluk.txt
grep HATA gunluk.txt
grep HATA gunluk.txt | wc -l`,cikti:`HATA disk
HATA ağ
2`,adim:[['printf "…\\n" > gunluk.txt',"Dört satır yazar ve `>` ile dosyaya gönderir. `\\n` satır sonudur."],["grep HATA gunluk.txt","İçinde HATA geçen satırları gösterir. Büyük ve küçük harf farklı sayılır."],["| wc -l","Gelen satırları sayar. `wc` sayar, `-l` “satır” (line) demektir."]],hata:["`sort liste.txt > liste.txt` dosyayı boşaltır. `>` dosyayı komut daha okumadan sıfırlar. Sonucu başka bir dosyaya yaz: `sort liste.txt > sirali.txt`."],neden:["`\\n` ekranda görünmez, “satır burada bitti” demektir.","`printf` bu yüzden alt alta a, b, a yazar.","Boru (`|`) bu satırları ekrana değil `wc` komutuna verir.","`wc -l` satırları sayar, aynı olup olmadıklarına bakmaz: 3."],yanlis:{2:"Farklı harfleri saydın. `wc -l` tekrarları ayıklamaz, her satırı sayar.",5:"`\\n` ekranda görünmez, satır sonu demektir. Üç satır var.",6:"Karakterleri saydın. `-l` satır sayar; karakter için `-m` ya da bayt için `-c` vardır."},soru:{k:`echo "bir" > a.txt
echo "iki" > a.txt
wc -l < a.txt`,s:"Dosyada kaç satır olur?",c:"1",y:{2:"`>` dosyayı baştan yazar; “bir” silindi. İki satır için ikinci komutta `>>` gerekirdi."},n:["`>` komutun çıktısını dosyaya yazar. Dosya yoksa oluşturur: içinde “bir” var.","Dosya varsa `>` önce **içini boşaltır**, sonra yazar. “bir” silinir, yerine “iki” gelir.","`wc -l` dosyadaki satırları sayar.","Geriye tek satır kaldı: 1. Eskisi kalsın isteseydin ikinci komutta `>>` yazardın."]},yap:{istek:"`gunluk.txt` içinde “giris” geçen satırların **sayısını** bul. Tek satır komut yaz.",bas:"",coz:"grep giris gunluk.txt | wc -l",kontrol:[[/grep .*["']?giris["']?/,"Satırları süzen komut `grep`. Ardından aranan sözcüğü yaz: `grep giris`.",["Dosyada başka satırlar da var. Hepsini sayarsan sonuç yanlış olur.","`grep` içinde aranan sözcük geçen satırları bırakır, ötekileri atar."]],[/gunluk\.txt/,"Hangi dosyaya bakılacağını yaz: `gunluk.txt`.",["Dosya adı yazmazsan `grep` senin klavyeden yazmanı bekler ve terminal takılmış gibi görünür.","Sıra şöyledir: önce aranan sözcük, sonra dosya."]],[/(\| ?wc -l|grep (-\w+ )*-\w*c)/,"Şu an satırları gösteriyorsun. Saymak için boru ile `wc -l` komutuna gönder.",["`grep` satırların kendisini gösterir. Sen sayılarını istiyorsun.","`|` işareti soldaki komutun çıktısını sağdakine verir. `wc -l` gelen satırları sayar, yalnızca sayıyı yazar."]]],ipucu:"İki parça: süz, sonra say. Aralarında `|` var."}},{ne:["Bir günlük dosyasında aynı ileti yüzlerce kez geçer. “Hangi hata kaç kez olmuş?” sorusunun Linux'taki bilinen cevabı şudur: `sort | uniq -c | sort -rn`.","`uniq` tekrarları ayıklar ama yalnızca **alt alta duran** eş satırları birleştirir. a, b, a sırasında iki a yan yana değildir, bu yüzden hiçbir şey birleşmez. Önce `sort` ile aynıları yan yana getirirsin.","`uniq -c` her satırın başına kaç kez geçtiğini yazar. Son `sort -rn` sayıya göre (`n`), büyükten küçüğe (`r`) sıralar. En sık olan en üste gelir."],ornek:`printf "disk\\nağ\\ndisk\\ndisk\\nağ\\n" > hata.txt
sort hata.txt | uniq -c | sort -rn`,cikti:`      3 disk
      2 ağ`,ciktiNot:"Sayıların önündeki boşluk sayısı sisteme göre değişebilir.",adim:[["sort hata.txt","Aynı satırlar yan yana gelir: iki “ağ”, üç “disk”."],["uniq -c","Yan yana eş satırları teke indirir, başına kaç tane olduğunu yazar."],["sort -rn","`n` satırı sayı olarak karşılaştırır, `r` ters çevirir: büyük sayı üstte."]],hata:["Son sıralamada `-n` yazmazsan sayılar metin gibi karşılaştırılabilir ve 10, 9'dan önce gelebilir; çünkü “1” karakteri “9”dan küçüktür."],neden:["`printf` alt alta a, b, a yazar.","`sort` satırları sıraya dizer: a, a, b. Aynı olanlar artık alt alta.","`uniq` alt alta duran aynı satırları teke indirir: a, b.","`wc -l` kalan satırları sayar: 2."],yanlis:{3:"`sort` olmasaydı böyle olurdu, çünkü a'lar yan yana gelmezdi. Burada önce sıralandı.",1:"b de ayrı bir satır; a ve b kalır."},soru:{k:'printf "a\\nb\\na\\n" | uniq | wc -l',s:"Bu kez sort yok. Kaç satır kalır?",c:"3",y:{2:"`uniq` yalnızca alt alta duran eşleri birleştirir. İki a'nın arasında b var."},n:["`printf` alt alta üç satır yazar: a, b, a.","`uniq` her satırı yalnızca bir **üstündekiyle** karşılaştırır, aynıysa atar.","b üstündeki a'dan farklı. Son a da üstündeki b'den farklı. Hiçbiri atılmaz.","`wc -l` kalan satırları sayar: 3. Önce `sort` yazılsaydı iki a yan yana gelir, 2 kalırdı."]},yap:{istek:"`ziyaret.txt` dosyasındaki her satırın kaç kez geçtiğini, en sık olan üstte olacak şekilde listele. Tek satır yaz.",bas:"",coz:"sort ziyaret.txt | uniq -c | sort -rn",kontrol:[[/^(cat ziyaret\.txt ?\| ?sort|sort (< ?)?ziyaret\.txt)/m,"Önce dosyayı sırala: `sort ziyaret.txt`. Yoksa eş satırlar yan yana gelmez.",["`uniq` yalnızca **alt alta** duran eş satırları birleştirir. Dağınık dosyada aynı satırı birkaç kez görürsün.","`sort` eş satırları yan yana getirir."]],[/\| ?uniq (-c|--count)/,"Tekrarları sayan komut `uniq -c`. Boru ile bağla.",["`uniq` tek başına tekrarları siler ama kaç kez geçtiklerini söylemez.","`-c` (count, “say”) her satırın başına kaç kez geçtiğini yazar."]],[/uniq[^|]*\| ?sort (-rn|-nr|-r -n|-n -r)/,"Son olarak sayıya göre, büyükten küçüğe sırala: `sort -rn`.",["Sayılar çıktı ama satırlar hâlâ alfabeye göre dizili. En sık olan üstte değil.","`-n` sayıya göre sıralar; onsuz 10, 9'dan önce gelir. `-r` sırayı ters çevirir, büyük olan üste çıkar."]]],ipucu:"Üç komut, iki boru: sırala, say, yeniden sırala."}}],proje:{amac:"Bir sunucu günlüğünden rapor çıkaracaksın: kaç hata var ve hangisi en sık? Sistem yöneticilerinin her gün yaptığı iş.",fark:{"2 HATA disk\n1 HATA ag":["Başlık ve toplam kayboldu; yalnızca son komutun yazdığı kaldı.","`>` dosyayı silip baştan yazar, `>>` sonuna ekler. Rapora ekleme yapan satırlarda `>>` kullan."],"Toplam hata\n5\n2 HATA disk\n1 HATA ag":["Toplam 5 çıktı: günlükteki **bütün** satırları saydın, bilgi satırları da dâhil.","Hataları ayırdığın dosyayı say: `hatalar.txt`."],"Toplam hata\n3\n1 HATA disk\n1 HATA disk\n1 HATA ag":["“HATA disk” iki ayrı satırda görünüyor, oysa tek satırda 2 yazmalıydı.","`uniq` yalnızca alt alta duran eş satırları birleştirir. Önce `sort` ile yan yana getir."],"Toplam hata\n3 hatalar.txt\n2 HATA disk\n1 HATA ag":["Sayı doğru ama yanında dosyanın adı da yazılmış.","`wc` dosyayı adıyla açınca adını da yazar. `<` ile içeriğini verirsen yalnızca sayı çıkar."]},adimlar:['Yeni bir klasörde örnek günlüğü oluştur: `printf "BILGI acildi\\nHATA disk\\nHATA ag\\nBILGI kapandi\\nHATA disk\\n" > gunluk.txt`',"`grep HATA gunluk.txt > hatalar.txt` ile yalnızca hataları ayrı bir dosyaya al.",'`echo "Toplam hata" > rapor.txt` ile raporu başlat, `wc -l < hatalar.txt >> rapor.txt` ile sayıyı ekle.',"`sort hatalar.txt | uniq -c | sort -rn >> rapor.txt` ile hangisinin kaç kez geçtiğini ekle.","`cat rapor.txt` ile raporu göster."],sonuc:"`cat rapor.txt` komutunun çıktısını buraya yapıştır",coz:`printf "BILGI acildi\\nHATA disk\\nHATA ag\\nBILGI kapandi\\nHATA disk\\n" > gunluk.txt
grep HATA gunluk.txt > hatalar.txt
echo "Toplam hata" > rapor.txt
wc -l < hatalar.txt >> rapor.txt
sort hatalar.txt | uniq -c | sort -rn >> rapor.txt
cat rapor.txt`,cikti:`Toplam hata
3
2 HATA disk
1 HATA ag`}},{dil:"py",calisir:!0,dersler:[{ne:["Bir evin fiyatını tahmin etmek istiyorsun. Normal programda kuralları sen yazarsın. Makine öğrenmesinde ise örnekler verirsin; program kuralı örneklerden kendisi çıkarır.","Her örnek iki parçadır. Elindeki bilgiler **özelliktir**: alan, oda sayısı, binanın yaşı. Bulmak istediğin ise **hedeftir**: fiyat. Eğitimde ikisini de verirsin; tahminde yalnızca özellikleri verirsin.","Hedefi ya da onu ele veren bir bilgiyi özelliklerin arasına koyarsan model kopya çeker. Örneğin “emlakçı komisyonu” fiyattan hesaplanır. Onu özellik yaparsan denemede harika görünür, gerçekte işe yaramaz; çünkü satılmamış evin komisyonu yoktur."],ornek:a`evler = [
    {"alan": 80, "oda": 2, "fiyat": 200},
    {"alan": 120, "oda": 4, "fiyat": 310},
]
X = [[ev["alan"], ev["oda"]] for ev in evler]
y = [ev["fiyat"] for ev in evler]
print(X)
print(y)`,cikti:`[[80, 2], [120, 4]]
[200, 310]`,adim:[["evler = [ … ]","Her ev bir sözlük. İki örneğimiz var."],['X = [[ev["alan"], ev["oda"]] for ev in evler]',"Her evden yalnızca özellikler alınır. Büyük `X` özelliklerin alışılmış adıdır."],['y = [ev["fiyat"] for ev in evler]',"Hedefler ayrı listede. `X` içindeki ilk satırın cevabı `y` içindeki ilk sayıdır; sıra bozulmamalı."]],hata:["Evin kayıt numarası gibi anlamsız bir sütunu özellik yapma. Model onunla fiyat arasında rastlantısal bir ilişki bulabilir ve yeni evlerde yanılır."],neden:["Okun solundakiler elimizdeki bilgilerdir. Model bunlara bakarak karar verir; adları **özellik**.","Okun sağındaki fiyat ise bilmediğimiz, tahmin etmek istediğimiz şey: **hedef**. Özelliklere katılmaz.","Şimdi yalnızca okun solunu say.","Alan, oda ve yaş: 3 özellik."],yanlis:{4:"Fiyatı da saydın. Fiyat girdi değil, tahmin etmek istediğimiz hedef.",1:"1 hedef sayısı. Özellikler okun solundakiler."},soru:{k:"e-posta metni, gönderen, bağlantı sayısı → istenmeyen mi?",s:"Hedef hangisidir? (kısaca yaz)",c:"istenmeyen mi",kabul:["istenmeyen","istenmeyen mi?","istenmeyen olup olmadığı","spam","spam mı"],y:{gönderen:"Gönderen elimizdeki bir bilgi, yani özellik. Hedef, bilmediğimiz ve bulmak istediğimizdir.","bağlantı sayısı":"Bu elimizdeki bir bilgi, yani özellik. Okun sağına bak."},n:["Ok, neyden neye gidildiğini gösterir: soldakiler elimizde olan bilgiler.","E-posta metnini, göndereni ve bağlantı sayısını zaten biliyoruz. Bunların adı **özellik**.","**Hedef**, bilmediğimiz ve modelin tahmin etmesini istediğimiz şeydir. Okun sağında durur.","Okun sağında yazan soru: istenmeyen mi?"]},yap:{fark:{"[]\n[]":["`X` ve `y` hâlâ boş; başlangıçta `[]` verilmiş, içlerine bir şey konmamış.","`ogrenciler` listesini gez. Her öğrenciden saat ile devamı `X` içine, notu `y` içine al."],"[5, 90, 2, 60]\n[75, 50]":["Sayılar doğru ama hepsi tek listede yan yana.","Model her öğrenciyi **ayrı bir satır** olarak görmeli. Her öğrencinin saat ve devamını kendi köşeli ayracına koy: `[saat, devam]`."],"[[5, 90, 75], [2, 60, 50]]\n[75, 50]":["Not hem `X` hem `y` içinde.","Not, tahmin edilecek hedef. Onu girdilere koyarsan modele cevabı baştan söylemiş olursun. `X` içinde yalnızca saat ve devam kalsın."]},istek:"Öğrencilerin sınav notunu tahmin edeceğiz. `X` içine çalışma saati ve devam bilgisini, `y` içine notu koy.",bas:a`ogrenciler = [
    {"saat": 5, "devam": 90, "not": 75},
    {"saat": 2, "devam": 60, "not": 50},
]
X = []
y = []
print(X)
print(y)`,coz:a`ogrenciler = [
    {"saat": 5, "devam": 90, "not": 75},
    {"saat": 2, "devam": 60, "not": 50},
]
X = [[o["saat"], o["devam"]] for o in ogrenciler]
y = [o["not"] for o in ogrenciler]
print(X)
print(y)`,cikti:`[[5, 90], [2, 60]]
[75, 50]`,kontrol:[[/for\w+inogrenciler/,"Değerleri elle yazma; `ogrenciler` listesini gez. Öğrenci sayısı değişince de çalışsın."]],ipucu:"Örnekteki iki satırın aynısı: `evler` yerine `ogrenciler`, sütun adları da değişecek."}},{ne:["Öğretmen sınavda, derste çözdüğü soruların aynısını sorsa kimin öğrendiği anlaşılmaz; ezberleyen de tam puan alır. Model de böyledir. Bu yüzden verinin bir kısmını saklarız ve modeli **hiç görmediği** örneklerle sınarız.","Yaygın oran yüzde 80 eğitim, yüzde 20 testtir. Model eğitim bölümünde öğrenir. Test bölümüne yalnızca en sonda, notu vermek için bakılır.","Ölçekleme de öğrenmedir. Örneğin sayıları ortalamaya göre ayarlayacaksan ortalamayı yalnızca eğitim bölümünden hesapla. Bütün veriden hesaplarsan test bilgisi eğitime sızar ve sonuç olduğundan iyi görünür."],ornek:a`veri = [10, 20, 30, 40, 50, 60, 70, 80, 90, 1000]
sinir = int(len(veri) * 0.8)
egitim = veri[:sinir]
test = veri[sinir:]
print(len(egitim), len(test))
print(sum(egitim) / len(egitim))
print(sum(veri) / len(veri))`,cikti:`8 2
45.0
145.0`,adim:[["int(len(veri) * 0.8)","10 × 0,8 = 8. İlk 8 örnek eğitim olacak."],["veri[:sinir]","Baştan 8. sıraya kadar (8 dâhil değil): sekiz örnek."],["veri[sinir:]","8. sıradan sona kadar: iki örnek."],["sum(egitim) / len(egitim)","Eğitimin ortalaması 45. Test bölümündeki 1000 karışınca ortalama 145'e fırlıyor. Sızıntı tam olarak budur."]],hata:["Veri sıralıysa (örneğin ucuzdan pahalıya) baştan kesmek yanıltır: model ucuzları görür, pahalılarla sınanır. Bölmeden önce karıştır. Tarihli veride ise tersine karıştırma; geçmişle eğit, gelecekle sına."],neden:["100 satır iki parçaya ayrılıyor: modelin öğrendiği **eğitim**, denendiği **test**.","Yüzde 80'i eğitime gidiyor: 100 × 80 / 100 = 80 satır.","Test, eğitimde hiç gösterilmeyen satırlardır. Bütünden eğitimi çıkar.","100 − 80 = 20."],yanlis:{80:"80 eğitime ayrılan bölüm. Soru testte kalanı istiyor."},soru:{k:"50 satır · %70 eğitim",s:"Testte kaç satır kalır?",c:"15",y:{35:"35 eğitim bölümü. Kalanı bul: 50 − 35.",30:"30 yüzde olarak test payı. 50 satırın yüzde 30'u kaç satır eder?",20:"50'den 30 çıkarma; önce yüzdeyi satıra çevir: 50 × 70 / 100 = 35 eğitim."},n:["Yüzde, satır sayısı değildir. Önce %70'in kaç satır ettiğini bul.","50 × 70 / 100 = 35. Eğitime 35 satır gider.","Test, eğitimde **kullanılmayan** satırlardır. Bütünden eğitimi çıkar.","50 − 35 = 15."]},yap:{fark:{"8 0\n26.5":["Eğitimde 8 değer var, testte hiç yok: liste henüz bölünmedi.","`sinir` kaçıncı elemandan kesileceğini tutar. 8 değerin yüzde 75'i 6 eder.","Baştan sınıra kadarı eğitim, sınırdan sonrası test."],"2 6\n85.0":["Bölümler yer değiştirmiş: eğitimde 2, testte 6 değer var.","`veri[:sinir]` sınıra **kadar** olanı, `veri[sinir:]` sınırdan **sonrasını** verir. Eğitim ilk bölüm olmalı."],"2 6\n6.0":["Eğitime 8 değerin yalnızca 2'si, yani yüzde 25'i gitti.","Yüzde 25 test bölümünün payı. Sınırı eğitimin payıyla hesapla: `0.75`."]},istek:"Listeyi yüzde 75 eğitim, yüzde 25 test olarak böl. Sonra yalnızca **eğitimin** ortalamasını yazdır.",bas:a`veri = [4, 8, 6, 2, 10, 12, 90, 80]
sinir = 0
egitim = veri
test = []
print(len(egitim), len(test))
print(sum(egitim) / len(egitim))`,coz:a`veri = [4, 8, 6, 2, 10, 12, 90, 80]
sinir = int(len(veri) * 0.75)
egitim = veri[:sinir]
test = veri[sinir:]
print(len(egitim), len(test))
print(sum(egitim) / len(egitim))`,cikti:`6 2
7.0`,kontrol:[[/veri\[:/,"Eğitim bölümü listenin başı: `veri[:sinir]`."],[/veri\[\w+:\]/,"Test bölümü sınırdan sonrası: `veri[sinir:]`."]],ipucu:"Önce `sinir` değerini hesapla: eleman sayısının 0,75 katı, `int` ile tam sayıya çevrilmiş."}},{ne:["“Model iyi mi?” sorusuna sayıyla cevap vermek gerekir. En anlaşılır ölçü şudur: tahminler gerçekten ortalama ne kadar uzak? Buna ortalama mutlak hata denir, kısaca MAE.","Mutlak değer, farkın eksisini atar. 2 eksik tahmin de 2 fazla tahmin de 2 birim yanılmadır. Eksileri atmasan +5 ile −5 birbirini götürür ve berbat bir model kusursuz görünür.","Tek başına sayı yetmez, bir karşılaştırma ister. En basit rakip, her zaman ortalamayı söyleyen “modeldir”. Kendi modelin ondan iyi değilse henüz bir şey öğrenmemiştir."],ornek:a`gercek = [10, 20, 30]
tahmin = [12, 17, 30]
farklar = [abs(g - t) for g, t in zip(gercek, tahmin)]
print(farklar)
print(round(sum(farklar) / len(farklar), 2))`,cikti:`[2, 3, 0]
1.67`,adim:[["zip(gercek, tahmin)","İki listeyi yan yana gezer: (10, 12), (20, 17), (30, 30)."],["abs(g - t)","10 − 12 = −2, mutlak değeri 2. 20 − 17 = 3. 30 − 30 = 0."],["sum(farklar) / len(farklar)","(2 + 3 + 0) / 3 = 1,666… Model ortalama 1,67 birim yanılıyor."],["round(…, 2)","Virgülden sonra iki basamağa yuvarlar."]],hata:["`abs` yazmayı unutma. Yukarıdaki farklar eksiyle toplansa −2 + 3 + 0 = 1 olurdu ve hata olduğundan küçük görünürdü."],neden:["MAE, tahminlerin ortalama ne kadar şaştığını söyler. Önce her tahminin gerçeğe uzaklığını bul.","Birincide 5 ile 3 arasında 2 var.","İkincide 9 ile 13 arasında 4 var. Tahmin yukarı mı aşağı mı şaştı, önemli değil; eksi işareti atılır.","Uzaklıkları topla, tahmin sayısına böl: (2 + 4) / 2 = 3."],yanlis:{"-1":"Eksiyi atmadın: 2 + (−4) = −2, yarısı −1. Yanılmanın yönü değil büyüklüğü sayılır.",1:"Farklar birbirini götürdü. Mutlak değer alınca 2 ve 4 toplanır.",6:"Toplamı buldun. Ortalama için tahmin sayısına, yani 2'ye böl."},soru:{k:"Gerçek [4, 6] · Tahmin hep 5",s:"Hep ortalamayı söyleyen bu “modelin” MAE değeri kaç?",c:"1",y:{0:"Farklar −1 ve +1; toplayınca sıfır çıkar ama mutlak değer alınmalı.",2:"2 toplam yanılma. İki tahmine bölünce 1 kalır."},n:["MAE “ortalama ne kadar yanılıyorum” sorusunun cevabıdır. Önce her tahminin farkına bakılır.","Birincide gerçek 4, tahmin 5. İkincide gerçek 6, tahmin 5.","Yönü önemli değil, uzaklığı önemli. Eksi atılır, iki uzaklık da artı yazılır; yoksa birbirini götürürdü.","Toplam yanılma 2, tahmin sayısı 2. Ortalaması 2 / 2 = 1. Kendi modelin bundan daha az yanılmalı."]},yap:{fark:{"0\n0":["İşlev her zaman 0 döndürüyor; başlangıçtaki `return 0` hâlâ duruyor.","Önce her tahminin gerçeğe uzaklığını bul, sonra bu uzaklıkların ortalamasını döndür."],"-1.0\n1.0":["Bir yanılma payı eksi olamaz. Eksi ve artı farklar toplanırken birbirini götürmüş.","İlk örnekte farklar 2 ve −4: toplam −2, ortalama −1. Eksiyi atınca 2 ve 4 olur, ortalama 3 çıkar.","Eksiyi atan işlev `abs()`."],"6\n9":["Uzaklıkları doğru topladın: 2 + 4 = 6.","Ortalama için toplamı tahmin sayısına bölmek kaldı: `len(farklar)`."]},istek:"`mae` fonksiyonunu yaz. İki listeyi alsın, ortalama mutlak hatayı döndürsün.",bas:a`def mae(gercek, tahmin):
    return 0

print(mae([5, 9], [3, 13]))
print(mae([10, 10, 10], [10, 13, 4]))`,coz:a`def mae(gercek, tahmin):
    farklar = [abs(g - t) for g, t in zip(gercek, tahmin)]
    return sum(farklar) / len(farklar)

print(mae([5, 9], [3, 13]))
print(mae([10, 10, 10], [10, 13, 4]))`,cikti:`3.0
3.0`,kontrol:[[/abs\(/,"Farkların eksisini `abs(...)` ile at; yoksa birbirlerini götürürler."]],ipucu:"Önce farkları bir listede topla, sonra listenin toplamını uzunluğuna böl."}}],proje:{amac:"İlk modelini hazır kitaplık kullanmadan kendin kuracaksın. Çalışma saatinden sınav notunu tahmin edecek ve “hep ortalamayı söyle” yöntemini geçip geçmediğine bakacaksın.",fark:{"sabit: 11.2\ndoğru: 0.8":["Hataları **eğitim** verisinde ölçmüşsün. Model o cevapları zaten gördü.","Gerçek başarı, hiç görmediği veride belli olur. `mae` için `yt` ve `xt` kullan."],"sabit: 29.2\ndoğru: 34.5":["“sabit” doğru, “doğru” satırındaki hata çok büyük: kesişimi eklememişsin.","Bir doğru iki parçadır: eğim × saat, artı başlangıç değeri. Tahmin `egim * x + kesisim` olmalı."]},adimlar:["Veriyi böl: ilk 6 öğrenci eğitim, son 2 öğrenci test.","Eğitimdeki notların ortalamasını bul. Bu, geçmen gereken basit yöntem.","Eğitimden bir doğru çıkar. Eğim, saat ile notun birlikte değişiminin, saatin kendi değişimine bölümüdür. Kesişim ise not ortalaması − eğim × saat ortalamasıdır.","İki yöntemi de **test** verisinde `mae` ile ölç ve yazdır. Küçük olan kazanır."],bas:a`saat = [1, 2, 3, 4, 5, 6, 7, 8]
notlar = [42, 50, 57, 66, 70, 80, 86, 94]

def mae(gercek, tahmin):
    return sum(abs(g - t) for g, t in zip(gercek, tahmin)) / len(gercek)

xe, ye = saat[:6], notlar[:6]
xt, yt = saat[6:], notlar[6:]

# xe ve ye için ortalamaları bul
# egim ve kesisim değerlerini hesapla
# "sabit:" ve "doğru:" hatalarını round(..., 1) ile yazdır`,coz:a`saat = [1, 2, 3, 4, 5, 6, 7, 8]
notlar = [42, 50, 57, 66, 70, 80, 86, 94]

def mae(gercek, tahmin):
    return sum(abs(g - t) for g, t in zip(gercek, tahmin)) / len(gercek)

xe, ye = saat[:6], notlar[:6]
xt, yt = saat[6:], notlar[6:]

xo = sum(xe) / len(xe)
yo = sum(ye) / len(ye)
egim = sum((x - xo) * (y - yo) for x, y in zip(xe, ye)) / sum((x - xo) ** 2 for x in xe)
kesisim = yo - egim * xo

print("sabit:", round(mae(yt, [yo] * len(yt)), 1))
print("doğru:", round(mae(yt, [egim * x + kesisim for x in xt]), 1))`,cikti:`sabit: 29.2
doğru: 0.4`}},{dil:"js",calisir:!0,dersler:[{ne:["Bir uygulama ekranı neyi göstereceğini nereden bilir? Elindeki veriden. Sayaç 3 ise ekranda 3 yazar. Bu veriye **durum** (state) denir.","Eski yöntem, düğmeye basılınca ekrandaki yazıyı elle değiştirmekti. Aynı sayı üç yerde görünüyorsa üçünü de güncellemen gerekir ve biri mutlaka unutulur. Yeni yöntemde yalnızca durumu değiştirirsin; ekran ondan yeniden çizilir. SwiftUI, Jetpack Compose, Flutter ve React Native bu fikirle çalışır.","Bunu iki fonksiyon gibi düşün. Biri “şu durumdayken şu olay olursa yeni durum ne olur”, öbürü “bu durum ekranda nasıl görünür”. Olay → yeni durum → yeni ekran. Yön hep aynı olduğu için hatayı bulmak kolaylaşır."],ornek:a`function yeniDurum(durum, olay) {
  if (olay === "artır") return { sayi: durum.sayi + 1 };
  if (olay === "sıfırla") return { sayi: 0 };
  return durum;
}
const ekran = (durum) => "Sayaç: " + durum.sayi;

let durum = { sayi: 0 };
for (const olay of ["artır", "artır", "sıfırla", "artır"]) {
  durum = yeniDurum(durum, olay);
  console.log(ekran(durum));
}`,cikti:`Sayaç: 1
Sayaç: 2
Sayaç: 0
Sayaç: 1`,adim:[["yeniDurum(durum, olay)","Eski durumu ve olayı alır, yeni durumu verir. Ekrana dokunmaz."],["return { sayi: durum.sayi + 1 };","Eskisini değiştirmez, yeni bir nesne üretir. Böylece eski durum elde kalır; “geri al” yapmak kolaylaşır."],["return durum;","Tanımadığı olayda hiçbir şey değişmez."],["ekran(durum)","Yazı yalnızca durumdan üretilir. Durum doğruysa ekran da doğrudur."]],hata:["Ekranda gösterdiğin her şeyi duruma koyma. Listenin eleman sayısı listeden hesaplanır; ayrıca saklarsan ikisi bir gün birbirini tutmaz."],neden:["Durum, ekranın o an bildiği bilgidir. Burada tek bilgi sayacın değeri ve 1 ile başlıyor.","Her “artır” olayı eski değere 1 ekleyip **yeni** bir durum üretir.","Birinci olaydan sonra: 1 + 1 = 2.","İkinci olay bu yeni değerin üstüne ekler: 2 + 1 = 3."],yanlis:{2:"Başlangıç 0 değil 1. İki artırma 1'in üstüne eklenir.",1:"1 başlangıç değeri. Her olay yeni bir durum üretir."},soru:{k:"sepet = [elma, süt] → sil(elma) → ekle(ekmek)",s:"Sepette kaç ürün olur?",c:"2",y:{3:"Elma silindi. Kalan süt, eklenen ekmek.",1:"Silmeden sonra ekmek de eklendi."},n:["Başlangıçta sepette iki ürün var: elma ve süt.","`sil(elma)` elmayı çıkarır. Yalnızca süt kalır.","`ekle(ekmek)` kalanın yanına bir ürün daha koyar.","Sepette süt ve ekmek var: 2 ürün."]},yap:{fark:{"false 10\nfalse 10\nfalse 10":["Üç dokunuş da hiçbir şeyi değiştirmedi: işlev eski durumu geri verdi.","`dokun` olayı gelince yeni bir nesne döndür: `begenildi` tersine dönsün, sayı da ona göre bir artsın ya da azalsın."],"true 11\ntrue 12\ntrue 13":["Her dokunuş beğeni ekliyor; ikinci dokunuş beğeniyi geri almalıydı.","Önce `durum.begenildi` değerine bak. Zaten beğenilmişse sayı bir **azalır** ve `false` olur."],"true 10\nfalse 10\ntrue 10":["Beğeni açılıp kapanıyor ama sayı hep 10.","Yeni nesnede `sayi` da değişmeli: beğenince bir artar, geri alınca bir azalır."]},istek:"Beğeni düğmesi yap. “dokun” olayı beğenilmemişse beğensin, beğenilmişse geri alsın. Beğenirken sayı 1 artar, geri alırken 1 azalır.",bas:a`function yeniDurum(durum, olay) {
  if (olay === "dokun") {
    // yeni durumu döndür
  }
  return durum;
}

let durum = { begenildi: false, sayi: 10 };
for (const olay of ["dokun", "dokun", "dokun"]) {
  durum = yeniDurum(durum, olay);
  console.log(durum.begenildi, durum.sayi);
}`,coz:a`function yeniDurum(durum, olay) {
  if (olay === "dokun") {
    if (durum.begenildi) return { begenildi: false, sayi: durum.sayi - 1 };
    return { begenildi: true, sayi: durum.sayi + 1 };
  }
  return durum;
}

let durum = { begenildi: false, sayi: 10 };
for (const olay of ["dokun", "dokun", "dokun"]) {
  durum = yeniDurum(durum, olay);
  console.log(durum.begenildi, durum.sayi);
}`,cikti:`true 11
false 10
true 11`,kontrol:[],ipucu:"İki durum var, iki `return` gerekir. Önce `durum.begenildi` doğru mu diye bak."}},{ne:["Aynı uygulama küçük telefonda, büyük telefonda ve tablette açılır. Genişlikleri elle yazarsan birinde güzel görünür, diğerinde taşar. Bu yüzden ölçüyü ekrandan hesaplarız.","İlk adım kullanılabilir alandır: ekran genişliğinden iki yandaki boşluğu çıkar. İki yan demek, boşluğun **iki kez** çıkması demektir.","Sonra kaç sütun sığdığına bakılır. Her sütunun en az 150 birim olmasını istiyorsan, sığdığı kadar sütun koyarsın: telefonda iki, tablette dört. Buradaki birim piksel değildir; iOS'ta nokta (pt), Android'de dp denir ve ekran ne kadar keskin olursa olsun gözle aynı boyda görünür."],ornek:a`function sutunlar(ekran, kenar, ara, enAz) {
  const alan = ekran - 2 * kenar;
  const sayi = Math.max(1, Math.floor((alan + ara) / (enAz + ara)));
  const genislik = (alan - (sayi - 1) * ara) / sayi;
  return sayi + " sütun, her biri " + genislik;
}
console.log(sutunlar(360, 16, 8, 150));
console.log(sutunlar(768, 16, 8, 150));`,cikti:`2 sütun, her biri 160
4 sütun, her biri 178`,adim:[["ekran - 2 * kenar","360 − 32 = 328 birim kullanılabilir alan."],["(alan + ara) / (enAz + ara)","Her sütun kendi boşluğuyla 158 yer tutar; son sütunun boşluğu olmadığı için alana bir boşluk eklenir. 336 / 158 = 2,1."],["Math.floor","Yarım sütun olmaz, aşağı yuvarla: 2."],["(alan - (sayi - 1) * ara) / sayi","İki sütun arasında bir boşluk var: (328 − 8) / 2 = 160."]],hata:["Dokunulacak düğmeyi çok küçük yapma. Apple en az 44 pt, Google en az 48 dp önerir. Daha küçüğüne parmakla doğru basmak zordur."],neden:["Ekran 360 birim genişliğinde.","Boşluk yalnızca solda değil, sağda da var.","İki boşluğu topla: 16 + 16 = 32.","İçeriğe kalan genişlik: 360 − 32 = 328."],yanlis:{344:"Boşluğu tek yandan çıkardın. İki yanda da 16 var.",32:"32 toplam boşluk. Ekrandan çıkarınca kalan alanı bul."},soru:{k:"alan 328 · 3 sütun · aralarda 8",s:"Bir sütunun genişliği kaç?",c:"104",y:{109:"Aradaki boşlukları çıkarmadın. Üç sütun arasında iki boşluk var: 16.",109.33:"Aradaki boşlukları çıkarmadın. Üç sütun arasında iki boşluk var: 16.",101:"Üç boşluk çıkardın. Üç sütunun arasında iki boşluk olur.",101.33:"Üç boşluk çıkardın. Üç sütunun arasında iki boşluk olur."},n:["Alan 328 piksel, üç sütun yan yana.","Boşluklar sütunların **arasında** durur. Üç sütunun arasında iki boşluk var: 8 + 8 = 16.","Sütunlara kalan yer: 328 − 16 = 312.","Üç eşit sütun: 312 / 3 = 104."]},yap:{fark:{"\n":['Üç kez boş yazı çıktı: işlev genişliğe bakmadan `""` döndürüyor.',"Genişlik 600'den küçükse “alt menü”, değilse “yan menü” döndür."],"alt menü\nalt menü\nyan menü":["390 ve 820 doğru, 600 yanlış tarafta kaldı.","600 tam sınır. `<=` eşit olanı da alt menüye sokar; `<` yazarsan 600 yan menüye geçer."],"yan menü\nalt menü\nalt menü":["Üçü de ters çıktı: dar ekrana yan, geniş ekrana alt menü verdin.","Koşulun iki sonucunu yer değiştir ya da karşılaştırma işaretini çevir."]},istek:"`duzen` fonksiyonu 600 birimden dar ekranda “alt menü”, 600 ve üstünde “yan menü” döndürsün. Telefonda menüye başparmakla ulaşılır; tablette yanda yer vardır.",bas:a`function duzen(genislik) {
  return "";
}

console.log(duzen(390));
console.log(duzen(600));
console.log(duzen(820));`,coz:a`function duzen(genislik) {
  return genislik < 600 ? "alt menü" : "yan menü";
}

console.log(duzen(390));
console.log(duzen(600));
console.log(duzen(820));`,cikti:`alt menü
yan menü
yan menü`,kontrol:[[/genislik/,"Kararı `genislik` değerine bakarak ver."]],ipucu:"600 tam sınırda. “600 ve üstü yan menü” dendiği için dar olan yalnızca 600'den **küçük** olandır."}},{ne:["Telefon metroda çekmez, uygulama yine de çalışmalı. Bu yüzden kullanıcının yaptığı iş önce telefona yazılır, bir kuyruğa konur ve bağlantı gelince sunucuya gönderilir.","Burada sinsi bir sorun var. Uygulama isteği yollar, sunucu kaydeder ama cevap yolda kaybolur. Telefon “gitmedi” sanıp yeniden yollar. Sonuç: aynı ürün listede iki kez.","Çözüm, her işleme benzersiz bir kimlik vermektir. Sunucu “7 numaralı işlemi zaten yaptım” der ve ikinci kez uygulamaz. Aynı isteğin kaç kez gelirse gelsin sonucu değiştirmemesine **eşgüçlülük** denir (İngilizcesi idempotency). Ödeme sistemlerinde paranın iki kez çekilmesini önleyen de budur."],ornek:a`const yapilan = new Set();
const liste = [];

function uygula(islem) {
  if (yapilan.has(islem.id)) return "atlandı";
  yapilan.add(islem.id);
  liste.push(islem.ad);
  return "eklendi";
}

console.log(uygula({ id: 7, ad: "süt" }));
console.log(uygula({ id: 7, ad: "süt" }));
console.log(uygula({ id: 8, ad: "süt" }));
console.log(liste.length);`,cikti:`eklendi
atlandı
eklendi
2`,adim:[["const yapilan = new Set();","Uygulanan işlemlerin kimlikleri. Küme aynı değeri bir kez tutar."],['if (yapilan.has(islem.id)) return "atlandı";',"Bu kimlik daha önce geldiyse hiçbir şey yapma."],["uygula({ id: 7, … }) ikinci kez","Tekrar gönderilmiş aynı işlem: atlanır."],['uygula({ id: 8, ad: "süt" })',"Ürünün adı aynı ama kimlik farklı. Kullanıcı gerçekten ikinci bir süt eklemiş; uygulanır."]],hata:["Tekrarı ürün adına bakarak ayıklama. İki kez süt eklemek isteyen kullanıcının ikinci sütü kaybolur. Tekrar olan ürün değil, işlemdir."],neden:["Bağlantı kopunca uygulama aynı işlemi iki kez gönderebilir. Sunucu bunları **kimlik numarasından** tanır.","`Ekle #7` ilk kez geliyor: uygulanır.","`Ekle #7` yeniden geliyor. Numarası aynı olduğu için “bunu yaptım” deyip atlar.","`Ekle #8` yeni bir numara: uygulanır. Toplam 2 kayıt."],yanlis:{3:"İkinci #7 yeni bir işlem değil, birincinin tekrarı. Kimliği aynı olduğu için atlanır.",1:"7 ve 8 farklı kimlikler; ikisi de uygulanır."},soru:{k:"Sil #4 → (cevap kayboldu) → Sil #4 → Ekle #5",s:"Sunucu kaç işlem uygular?",c:"2",y:{3:"İkinci “Sil #4” bir tekrar; kimliği aynı olduğu için uygulanmaz."},n:["Her isteğin bir numarası var. İlk “Sil #4” sunucuya ulaştı ve **uygulandı**; kaybolan yalnızca cevaptı.","Uygulama cevabı göremediği için aynı isteği yeniden gönderdi. Numara yine #4.","Sunucu #4'ü daha önce yaptığını görür, ikinci kez uygulamaz.","#5 yeni bir numara, o da uygulanır. Toplam 2 işlem: #4 ve #5."]},yap:{fark:{"ekmek, ekmek, ekmek":["Üç işlem de uygulandı, oysa ilk ikisi **aynı** işlem: kimlikleri 1.","Bağlantı koptuğu için ikinci kez gönderilmiş. Kimliği daha önce gördüysen o turu atla."],ekmek:["Yalnızca bir ekmek kaldı. Büyük olasılıkla tekrarı **ada** bakarak ayıkladın.","Aynı adla iki ayrı ekleme olabilir. Aynı işlem olup olmadığını kimlik söyler: 1 ve 2 farklıdır, ikisi de uygulanır."]},istek:"Bağlantı geldiğinde kuyruktaki işlemler gönderilecek. `esitle` aynı kimliği ikinci kez göndermesin ve gönderilen adları döndürsün.",bas:a`function esitle(kuyruk) {
  const gonderilen = new Set();
  const adlar = [];
  for (const islem of kuyruk) {
    // kimliği daha önce gönderildiyse atla
    adlar.push(islem.ad);
  }
  return adlar;
}

console.log(esitle([{ id: 1, ad: "ekmek" }, { id: 1, ad: "ekmek" }, { id: 2, ad: "ekmek" }]).join(", "));`,coz:a`function esitle(kuyruk) {
  const gonderilen = new Set();
  const adlar = [];
  for (const islem of kuyruk) {
    if (gonderilen.has(islem.id)) continue;
    gonderilen.add(islem.id);
    adlar.push(islem.ad);
  }
  return adlar;
}

console.log(esitle([{ id: 1, ad: "ekmek" }, { id: 1, ad: "ekmek" }, { id: 2, ad: "ekmek" }]).join(", "));`,cikti:"ekmek, ekmek",kontrol:[[/gonderilen\.has\(islem\.id\)/,"Kimliğin daha önce gönderilip gönderilmediğini sor: `gonderilen.has(islem.id)`. Ada değil kimliğe bak."],[/gonderilen\.add\(islem\.id\)/,"Gönderdiğin kimliği kümeye ekle: `gonderilen.add(islem.id)`."]],ipucu:"Döngüde bir elemanı atlayıp sıradakine geçmek için `continue` yazılır."}}],proje:{amac:"Çevrimdışı çalışan bir alışveriş listesinin beynini yazacaksın: ekleme, silme, geri alma ve uygulama kapanıp açılınca kaldığı yerden sürme. Ekranı hangi araçla çizersen çiz, bu kısım aynı kalır.",fark:{0:["Liste hep boş: `ekle` ve `sil` henüz bir şey yapmıyor.","`ekle` ile başla. Önce eski listeyi `gecmis` içine koy, sonra yeni elemanı içeren yeni bir liste üret."],"ekmek\nsüt\n1":["Silme doğru çalıştı ama geri alınca bir adım fazla geriye gidildi.","`sil` eski listeyi yığına koymuyor. `geriAl` da en üstte daha eski bir hâli buluyor. Değiştirmeden önce `gecmis.push(liste)` yaz."],"ekmek\nekmek\n1":["Geri alma bir şeyi değiştirmedi: ikinci satırda da yalnızca ekmek var.","`gecmis.pop()` son hâli yığından çıkarır. Onu yeniden `liste` yapman gerekiyor."],"ekmek\nsüt, ekmek\n15":["Son satırda 2 yerine 15 çıktı: bu, kaydedilen **metnin** harf sayısı.","`kaydet` listeyi yazıya çevirdi. Geri okurken yazıyı yeniden listeye çevirmelisin: `JSON.parse(metin)`."],"ekmek\nsüt, ekmek\n0":["Son satırda 0 çıktı: liste boşaltıldı ama geri yüklenmedi.","`yukle` içinde metni çözüp listeye geri koy: `liste = JSON.parse(metin)`."]},adimlar:["`ekle` ve `sil`, listeyi değiştirmeden önce eski hâlini `gecmis` yığınına koysun.","Listeyi yerinde değiştirme, yenisini üret: `[...liste, ad]` ve `liste.filter(...)`.","`geriAl` yığından son hâli çıkarıp geri koysun. Yığın boşsa hiçbir şey yapmasın.","`kaydet` listeyi `JSON.stringify` ile metne çevirsin, `yukle` metinden geri okusun."],bas:a`let liste = [];
const gecmis = [];

function ekle(ad) { }
function sil(ad) { }
function geriAl() { }
const kaydet = () => "";
const yukle = (metin) => { };

ekle("süt"); ekle("ekmek"); sil("süt");
console.log(liste.join(", "));
geriAl();
console.log(liste.join(", "));
const metin = kaydet();
liste = [];
yukle(metin);
console.log(liste.length);`,coz:a`let liste = [];
const gecmis = [];

function ekle(ad) { gecmis.push(liste); liste = [...liste, ad]; }
function sil(ad) { gecmis.push(liste); liste = liste.filter((x) => x !== ad); }
function geriAl() { if (gecmis.length) liste = gecmis.pop(); }
const kaydet = () => JSON.stringify(liste);
const yukle = (metin) => { liste = JSON.parse(metin); };

ekle("süt"); ekle("ekmek"); sil("süt");
console.log(liste.join(", "));
geriAl();
console.log(liste.join(", "));
const metin = kaydet();
liste = [];
yukle(metin);
console.log(liste.length);`,cikti:`ekmek
süt, ekmek
2`}}]})(window.KD);
