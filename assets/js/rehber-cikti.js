(function(a){a.KD_REHBER_CIKTI={"buyuk-harf":{js:[`IZMIR
İZMİR
izmir`,"ada","ADA"],py:[`ADA LOVELACE
Ada lovelace
Ada Lovelace
I I`,"ada","ADA"],c:["MERHABA QUAGEN"],sql:[{columns:["ad","sehir"],values:[["Ada","İZMIR"],["Can","ANKARA"],["Ece","İZMIR"],["Bora","VAN"],["Deniz","ANKARA"]]},"",{columns:["id","ad","sehir","puan"],values:[[1,"Ada","İzmir",90]]}]},"kucuk-harf":{js:[`quagen
ışık
true`,"","tamam"],py:[`quagen
True`,"","tamam"],c:["quagen"],sql:[{columns:["ad"],values:[["Ada"]]},"",{columns:["id","ad","sehir","puan"],values:[[2,"Can","Ankara",72],[5,"Deniz","Ankara",null]]}]},"metin-uzunlugu":{js:[`6
0
1 2`,!1,"7"],py:[`6
0
4`,!1,"7"],c:[`6
2`],sql:[{columns:["ad","uzunluk"],values:[["Deniz",5],["Bora",4],["Ada",3],["Can",3],["Ece",3]]},!1,{columns:["LENGTH(ad)"],values:[[3],[3],[3],[4],[5]]}]},"metin-bolme":{js:[`["elma","armut","muz"]
["çok","boşluk"]
["a","b","c"]`,"34","7"],py:[`['elma', 'armut', 'muz']
['çok', 'boşluk']
['a', 'b=c']
['satır1', 'satır2']`,"34","7"],c:[`[elma]
[armut]
[muz]`]},"metin-birlestirme":{js:[`Ada Lovelace
Ada Lovelace
kod → yaz → öğren`,"Yaş: 201","Yaş: 21"],py:[`Ada Lovelace
Ada Lovelace
kod → yaz → öğren
1, 2, 3`,!1,"Yaş: 20"],c:["Ada Lovelace"],sql:[{columns:["etiket"],values:[["Ada (İzmir)"],["Can (Ankara)"],["Ece (İzmir)"],["Bora (Van)"],["Deniz (Ankara)"]]},{columns:["ad + ' - ' + sehir"],values:[[0],[0],[0],[0],[0]]},{columns:["ad || ' - ' || sehir"],values:[["Ada - İzmir"],["Can - Ankara"],["Ece - İzmir"],["Bora - Van"],["Deniz - Ankara"]]}]},"bosluk-temizleme":{js:["[ada@quagen.dev]","","bulundu"],py:[`[ada]
quagen`,"7","3"],sql:[{columns:["temiz"],values:[["[Ada]"]]},"",{columns:["id","ad","sehir","puan"],values:[[1,"Ada","İzmir",90]]}]},"alt-metin-arama":{js:[`true
12
-1`,"","var"],py:[`True
12
3`,"","var"],c:["bulundu, konum 4"],sql:[{columns:["ad"],values:[["Ece"],["Deniz"]]},"",{columns:["id","ad","sehir","puan"],values:[[1,"Ada","İzmir",90],[2,"Can","Ankara",72],[4,"Bora","Van",78]]}]},"metin-degistirme":{js:[`a+b-c
a+b+c
05321234567`,"0532111 22","053211122"],py:[`a+b+c
a+b-c
05321234567`,!1,"3.5"],sql:[{columns:["REPLACE(sehir, 'İzmir', 'IZMIR')"],values:[["IZMIR"],["Ankara"],["IZMIR"],["Van"],["Ankara"]]},!1,{columns:["REPLACE(ad, 'a', 'e')"],values:[["Ade"],["Cen"],["Ece"],["Bore"],["Deniz"]]}]},"alt-metin":{js:[`QUA
EN
N`,"er","mer"],py:[`QUA
EN
QAE
QUAGEN`,"me","mer"],sql:[{columns:["ad","ilk_iki"],values:[["Ada","Ad"],["Can","Ca"],["Ece","Ec"],["Bora","Bo"],["Deniz","De"]]},{columns:["SUBSTR(ad, 0, 2)"],values:[["A"],["C"],["E"],["B"],["D"]]},{columns:["SUBSTR(ad, 1, 2)"],values:[["Ad"],["Ca"],["Ec"],["Bo"],["De"]]}]},"metin-ters":{js:["negauq",!1,"patik"],py:[`negauq
False`,"<reversed object at 0x…>","patik"],c:["negauq"]},"sayiya-cevirme":{js:[`42 NaN
42
3.14
true`,"53","8"],py:[`42 3.14 7
hata: invalid literal for int() with base 10: '42px'`],c:['42, kalan: "px"'],sql:[{columns:["sonuc"],values:[[43]]},{columns:["'10' > '9'"],values:[[0]]},{columns:["CAST('10' AS INTEGER) > CAST('9' AS INTEGER)"],values:[[1]]}]},"bicimli-yazdirma":{js:[`1234.50
₺1.234,50
007`,"12.501","13.50"],py:[`1234.50
1,234.50
[Ada   ][   90]
007
25.6%`,"{x:.2f}","3.14"],c:[`1234.50
[Ada   ][   90]
007`]},"baslar-mi":{js:["true true","","resim"],py:[`True
True`,!1,"True"],c:["1"]},"metin-karsilastirma":{js:[`["Can","Zeynep","Çağla","Ömer"]
["Can","Çağla","Ömer","Zeynep"]`,'["Ali","Zeynep","Çınar"]','["Ali","Çınar","Zeynep"]'],py:[`['Can', 'Zeynep', 'Çağla', 'Ömer']
['Can', 'Çağla', 'Ömer', 'Zeynep']`,"False","True"],c:["== : 0, strcmp: 1"]},"karakter-kodu":{js:[`65 B
231`,"A1","B"],py:[`65 B
c`,!1,"B"],c:["65 B 7"]},yuvarlama:{js:[`3 2 3 -2
3.14`,"3","3.14"],py:[`2 4 3.14
2 3 -2`,"2","3"],c:["3 2 3"],sql:[{columns:["ortalama"],values:[[81.3]]},{columns:["AVG(puan)"],values:[[81.25]]},{columns:["ROUND(AVG(puan), 1)"],values:[[81.3]]}]},"us-karekok":{js:[`1024 12 3
1267650600228229401496703205376`,"1","8"],py:[`1024 12.0 1267650600228229401496703205376
1`,"1","8"],c:["1024 12 8"]},"bolme-kalan":{js:[`3.5 3 1
çift
-1`,"3.5",`3
1`],py:[`3.5 3 1
(3, 2)
-4 2`,"3.5",`3
1`],c:["3 1 3.5"]},"en-buyuk":{js:[`90 72
Ada`,"NaN","9"],py:[`90 72
Ada
0`,!1,"0"],c:["90"],sql:[{columns:["en_yuksek","en_dusuk"],values:[[90,72]]},!1,{columns:["ad"],values:[["Ada"]]}]},"diziye-ekleme":{js:[`[0,1,1.5,2,3]
6`,"3","[1,2,3]"],py:[`[0, 1, 2, 3, 4, 5]
[6, 7]`,"None","[1, 2, 3]"],c:["1 4 9 16 25 "]},"diziden-cikarma":{js:[`d ["a","b","c"]
["a","c"]
["c"]`,"3",'["a","c"]'],py:[`d ['a', 'b', 'c']
['c']
[2]`,"[1, 2, 3]","[1, 3]"]},"dizi-uzunlugu":{js:["3 false","undefined","30"],py:[`3
boş liste`,!1,"30"],c:["5"],sql:[{columns:["toplam","puani_olan"],values:[[5,4]]},{columns:["COUNT(puan)"],values:[[4]]},{columns:["COUNT(*)"],values:[[5]]}]},siralama:{js:[`[1,10,100,9]
[1,9,10,100]
[100,10,9,1]
["Ada","Can"]`,"[1,10,9]","[1,9,10]"],py:[`[1, 9, 10, 100] [100, 10, 9, 1]
[('Ada', 90), ('Can', 72), ('Ece', 72)]`,"None","[1, 2, 3]"],c:["1 9 10 100 "],sql:[{columns:["ad","puan"],values:[["Ada",90],["Ece",85],["Bora",78],["Can",72],["Deniz",null]]},{columns:["ad","puan"],values:[["Deniz",null],["Can",72],["Bora",78],["Ece",85],["Ada",90]]},{columns:["ad","puan"],values:[["Ada",90],["Ece",85],["Bora",78],["Can",72],["Deniz",null]]}]},"donusturme-map":{js:[`[12,30,48]
["Ada","Can"]`,"[null,null]","[2,4]"],py:[`[12.0, 30.0, 48.0]
['Ada', 'Can']`,"<map object at 0x…>","['1', '2']"]},"suzme-filter":{js:[`[90,72]
[2,4,6]`,"[1,2,3]","[2,3]"],py:["[90, 72]",!1,"[2, 3]"],sql:[{columns:["ad","puan"],values:[["Ada",90],["Ece",85]]},"",{columns:["id","ad","sehir","puan"],values:[[5,"Deniz","Ankara",null]]}]},"toplama-reduce":{js:[`12 4
0`,!1,"0"],py:["12 60 4","3","6"],c:["12 4.00"],sql:[{columns:["toplam","ortalama"],values:[[325,81.25]]},{columns:["ad","SUM(puan)"],values:[["Ada",325]]},{columns:["sehir","SUM(puan)"],values:[["Ankara",72],["Van",78],["İzmir",175]]}]},"dizide-arama":{js:["true 2 8","false","true"],py:[`True 2
8`,!1,"yok"],c:["1"]},"tekrarlari-kaldirma":{js:["[3,1,2]","undefined","2"],py:[`{1, 2, 3}
[3, 1, 2]`],sql:[{columns:["sehir"],values:[["Ankara"],["Van"],["İzmir"]]},{columns:["ad","sehir"],values:[["Ada","İzmir"],["Can","Ankara"],["Ece","İzmir"],["Bora","Van"],["Deniz","Ankara"]]},{columns:["sehir"],values:[["İzmir"],["Ankara"],["Van"]]}]},"dizi-kopyalama":{js:["true [2,3,4] [2,3]","[1,2,3]","[1,2]"],py:["[2, 3, 4] [2, 3]","[1, 2, 3]","[1, 2]"],c:["99 1"]},"dizi-ters":{js:[`[1,2,3] [3,2,1]
[3,2,1]`,"[3,2,1]","[1,2,3]"],py:[`[3, 2, 1] [3, 2, 1] [1, 2, 3]
[3, 2, 1]`,"None","[3, 2, 1]"],c:["4 3 2 1"]},"anahtar-deger":{js:[`Ada 90 ["ad","puan","sehir"]
90 2`,"undefined","Ada"],py:["Ada bilinmiyor ['ad', 'puan', 'sehir']",!1,"yok"],c:["Ada 90"]},"anahtar-var-mi":{js:[`true undefined yok
undefined`,"","listede var"],py:["True None yok","False",`True
True`]},"nesne-dolasma":{js:[`kalem 12
defter 45
57`,!1,"elma 5"],py:[`kalem 12
defter 45
57`,!1,"elma 5"]},sayma:{js:['[["kod",3],["yaz",1],["oku",1]]','{"a":null,"b":null}','{"a":2,"b":1}'],py:["3 [('kod', 3), ('yaz', 1)]",!1,"{'a': 2, 'b': 1}"],sql:[{columns:["sehir","kisi"],values:[["İzmir",2],["Ankara",2],["Van",1]]},{columns:["sehir","COUNT(*)"],values:[["İzmir",5]]},{columns:["sehir","COUNT(*)"],values:[["Ankara",2],["Van",1],["İzmir",2]]}]},gruplama:{js:['{"İzmir":["Ada","Ece"],"Ankara":["Can"]}',!1,'{"a":["ali","ada"]}'],py:["{'İzmir': ['Ada', 'Ece'], 'Ankara': ['Can']}",!1,"{'a': ['ali', 'ada']}"],sql:[{columns:["sehir","ort"],values:[["Ankara",72],["İzmir",87.5]]},!1,{columns:["sehir","AVG(puan)"],values:[["İzmir",87.5]]}]},kosul:{js:[`geçti
true false`,"on sekiz",""],py:["geçti",`geçti
pekiyi`,"pekiyi"],c:["geçti"],sql:[{columns:["ad","durum"],values:[["Ada","pekiyi"],["Can","geçti"],["Ece","pekiyi"],["Bora","geçti"],["Deniz","yok"]]},!1,{columns:["ad","CASE WHEN puan >= 80 THEN 'iyi' ELSE 'orta' END"],values:[["Ada","iyi"],["Can","orta"],["Ece","iyi"],["Bora","orta"],["Deniz","orta"]]}]},"coklu-secim":{js:["hafta sonu",`bir
iki`,"bir"],py:["hafta sonu hafta içi","","Böyle bir gün yok"],c:["çarp"]},"for-dongusu":{js:[`tur 1
tur 2
tur 3
0 elma
1 muz`,`0
1`,`a
b`],py:[`tur 1
tur 2
tur 3
1 elma
2 muz`,`1
2
3
4`,`1
2
3
4
5`],c:[`tur 1
tur 2
tur 3`]},"while-dongusu":{js:["12"],py:["12"],c:["12"]},"dongu-kirma":{js:[`1
3`,!1,"1"],py:["hiç çift yok"],c:[`1
3`]},"kosullu-ifade":{js:["geçti",!1,""],py:["geçti",!1,""],c:["geçti"]},fonksiyon:{js:["16 27","","merhaba"],py:["16 x'in karesini döndürür.",!1,"5"],c:["16"]},return:{js:[`6
undefined 6`,"undefined","5"],py:[`6
None 6`,!1,"10"],c:["5"]},"varsayilan-parametre":{js:["Merhaba, Ada 20","Merhaba undefined","Merhaba misafir"],py:["Merhaba, Ada Selam, Can","[1, 2]","[2]"]},"anonim-fonksiyon":{js:["[6,2,4] [1,2,3]"],py:["[('Can', 72), ('Ada', 90)]",!1,"6"],c:["2 4 6"]},ozyineleme:{js:["120",!1,"6"],py:["23416728348467685","None","2"],c:["3628800"]},degisken:{js:["Ada 31",!1,""],py:["Ada 31 2 1",!1,""],c:["30 1.74 A"]},sabit:{js:[`[1,2,3]
TypeError`,!1,""],py:["3 Pzt","",""],c:["8 0.20"]},"tur-ogrenme":{js:[`number string boolean undefined
object true object`,"object","true"],py:[`int str list
True True`,"","sayı"],c:["int 4, double 8, char 1"]},"bos-deger":{js:[`10 0
misafir`,"yok","0"],py:["True bulunamadı",!1,""],c:["7"],sql:[{columns:["ad","puan"],values:[["Ada",90],["Ece",85],["Deniz",0]]},{columns:["id","ad","sehir","puan"],values:[[2,"Can","Ankara",72],[3,"Ece","İzmir",85],[4,"Bora","Van",78]]},{columns:["id","ad","sehir","puan"],values:[[2,"Can","Ankara",72],[3,"Ece","İzmir",85],[4,"Bora","Van",78],[5,"Deniz","Ankara",null]]}]},"hata-yakalama":{js:[`yakalandı: SyntaxError
her durumda çalışır`,"",`Okunamadı: Unexpected token 'b', "bozuk" is not valid JSON`],py:[`geçersiz: invalid literal for int() with base 10: '12a'
bitti`],c:["geçersiz karakter: a (okunan 12)"]},"hata-firlatma":{js:["RangeError yaş negatif olamaz",!1,!1],py:["hata: 50 > 10","",""]},"ekrana-yazdirma":{js:[`Merhaba 42 [1,2]
┌─────────┬─────┬──────┐
│ (index) │ ad  │ puan │
├─────────┼─────┼──────┤
│ 0       │ Ada │ 90   │
│ 1       │ Can │ 72   │
└─────────┴─────┴──────┘`,"Merhaba ${ad}","Merhaba Ada"],py:[`Merhaba 42 [1, 2]
a-b-c
aynı satır`,"Yaş:  20","Yaş: 20"],c:[`Merhaba Ada, 30 yaşındasın.
puts satır sonunu kendisi ekler`]},"kullanicidan-girdi":{py:["Merhaba Ada, 10 yıl sonra 40 olacaksın."],c:["toplam: 7"]},sinif:{js:["Ada 150","undefined","Boncuk"],py:["Ada 150",!1,"miyav"],c:["Ada 150"]},kalitim:{js:["Pamuk: miyav",!1,""],py:["Pamuk: miyav",!1,"?"]},"tarih-saat":{js:[`53 gün
9 Kasım 2026 Pazartesi`,"2027","2026"],py:[`53 gün
09.12.2026`],sql:[{columns:["sonra","gun"],values:[["2026-12-09",53]]},{columns:["'25.12.2026' > '01.01.2027'"],values:[[1]]},{columns:["'2026-12-25' > '2027-01-01'"],values:[[0]]}]},json:{js:[`py
{
  "ad": "Can",
  "aktif": true
}`],py:[`True ['js', 'py']
{"şehir": "İzmir"}`,!1,"Ada"]},bekleme:{js:[`3
2
1
başla!`]},"bellek-ayirma":{js:["1000000","NaN","1"],py:[`2
[1, 2, 3]`,"[[1, 0], [1, 0]]","[[1, 0], [0, 0]]"],c:["16"]},isaretci:{js:["1 2","Ada","Can"],py:["[1, 2, 3, 4] False","False","True"],c:["2 1"]},"veri-secme":{sql:[{columns:["ad","puan"],values:[["Ada",90],["Ece",85],["Bora",78]]},{columns:["ad"],values:[["Ada"],["Ece"]]},{columns:["ad"],values:[["Ada"],["Ece"],["Bora"]]}]},"tablo-birlestirme":{sql:[{columns:["ad","kurs"],values:[["Ada","JavaScript"],["Ada","Python"],["Bora","JavaScript"],["Can","Python"],["Deniz",null],["Ece","C"]]},{columns:["ad","kurs_id"],values:[["Ada",1],["Ada",2],["Ada",2],["Ada",3],["Ada",1],["Can",1],["Can",2],["Can",2],["Can",3],["Can",1],["Ece",1],["Ece",2],["Ece",2],["Ece",3],["Ece",1],["Bora",1],["Bora",2],["Bora",2],["Bora",3],["Bora",1],["Deniz",1],["Deniz",2],["Deniz",2],["Deniz",3],["Deniz",1]]},{columns:["ad","kurs_id"],values:[["Ada",1],["Ada",2],["Can",2],["Ece",3],["Bora",1]]}]},"veri-ekleme":{sql:[{columns:["ad","sehir","puan"],values:[["Ada","İzmir",90],["Can","Ankara",77],["Ece","İzmir",85],["Bora","Van",78],["Zeynep","Rize",88]]},"",""]},"tablo-olusturma":{sql:[{columns:["id","ad","fiyat"],values:[[1,"kalem",12.5],[2,"defter",45]]},"",""]},"ilk-n":{js:["[10,20,30] [30,40]","[3,4]","[1,2]"],py:["[10, 20, 30] [50, 40]","[]","[3, 4]"],sql:[{columns:["ad","puan"],values:[["Ece",85],["Bora",78]]},{columns:["ad","puan"],values:[["Ada",90],["Can",72],["Ece",85]]},{columns:["ad","puan"],values:[["Ada",90],["Ece",85],["Bora",78]]}]}},typeof module<"u"&&module.exports&&(module.exports=a.KD_REHBER_CIKTI)})(typeof window<"u"?window:globalThis);
