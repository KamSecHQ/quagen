(function(n){n.KD_DERS_CIKTI={py1:[{k:`ad = "Elif"
yas = 24
print(ad)
print(yas)
print(yas + 5)`,c:`Elif
24
29`,d:[[4,10,"+","-",`Elif
24
19`],[4,10,"+","*",`Elif
24
120`],[4,10,"+","/",`Elif
24
4.8`],[4,10,"+","%",`Elif
24
4`],[4,10,"+","//",`Elif
24
4`],[4,12,"5","6",`Elif
24
30`],[4,12,"5","4",`Elif
24
28`],[4,12,"5","7",`Elif
24
31`],[4,12,"5","10",`Elif
24
34`]],y:[["Elif 24 29","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`ad = "Elif"
yas = 24
print(f"{ad} {yas} yaşında.")
print(f"5 yıl sonra {yas + 5} olacak.")`,c:`Elif 24 yaşında.
5 yıl sonra 29 olacak.`,d:[[3,25,"+","-",`Elif 24 yaşında.
5 yıl sonra 19 olacak.`],[3,25,"+","*",`Elif 24 yaşında.
5 yıl sonra 120 olacak.`],[3,25,"+","/",`Elif 24 yaşında.
5 yıl sonra 4.8 olacak.`],[3,25,"+","%",`Elif 24 yaşında.
5 yıl sonra 4 olacak.`],[3,25,"+","//",`Elif 24 yaşında.
5 yıl sonra 4 olacak.`],[3,27,"5","6",`Elif 24 yaşında.
5 yıl sonra 30 olacak.`],[3,27,"5","4",`Elif 24 yaşında.
5 yıl sonra 28 olacak.`],[3,27,"5","7",`Elif 24 yaşında.
5 yıl sonra 31 olacak.`],[3,27,"5","10",`Elif 24 yaşında.
5 yıl sonra 34 olacak.`]],y:[["Elif 24 yaşında. 5 yıl sonra 29 olacak.","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`def kisi_basi(toplam, kisi):
    return round(toplam / kisi, 2)

print(kisi_basi(100, 3))
print(kisi_basi(250.5, 4))`,c:`33.33
62.62`,d:[[1,24,"/","+",`103
254.5`],[1,24,"/","-",`97
246.5`],[1,24,"/","*",`300
1002.0`],[1,24,"/","%",`1
2.5`],[1,24,"/","//",`33
62.0`],[1,32,"2","3",`33.333
62.625`],[1,32,"2","1",`33.3
62.6`],[1,32,"2","4",`33.3333
62.625`],[3,16,"100","101",`33.67
62.62`],[3,16,"100","99",`33.0
62.62`],[3,16,"100","102",`34.0
62.62`],[3,16,"100","200",`66.67
62.62`],[3,21,"3","4",`25.0
62.62`],[3,21,"3","2",`50.0
62.62`],[3,21,"3","5",`20.0
62.62`],[3,21,"3","6",`16.67
62.62`]],y:[["33.33 62.62","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]}],py2:[{k:`sayi = 16
if sayi % 2 == 0:
    print("çift")
else:
    print("tek")
if 10 <= sayi < 20:
    print("10 ile 20 arasında")`,c:`çift
10 ile 20 arasında`,d:[[1,12,"==","<",`tek
10 ile 20 arasında`],[1,12,"==",">",`tek
10 ile 20 arasında`],[1,12,"==","!=",`tek
10 ile 20 arasında`],[1,8,"%","+",`tek
10 ile 20 arasında`],[1,8,"%","-",`tek
10 ile 20 arasında`],[1,8,"%","*",`tek
10 ile 20 arasında`],[1,8,"%","/",`tek
10 ile 20 arasında`],[1,8,"%","//",`tek
10 ile 20 arasında`],[5,6,"<=",">","çift"],[5,6,"<=",">=","çift"],[5,6,"<=","==","çift"],[5,14,"<",">","çift"],[5,14,"<",">=","çift"],[5,14,"<","==","çift"],[1,10,"2","3",`tek
10 ile 20 arasında`],[1,15,"0","1",`tek
10 ile 20 arasında`]],y:[["çift 10 ile 20 arasında","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`def fiyat_etiketi(fiyat):
    if fiyat >= 1000:
        return "pahalı"
    elif fiyat >= 100:
        return "orta"
    else:
        return "ucuz"

print(fiyat_etiketi(2500), fiyat_etiketi(150), fiyat_etiketi(20))`,c:"pahalı orta ucuz",d:[[1,13,">=","<","orta pahalı pahalı"],[1,13,">=","<=","orta pahalı pahalı"],[1,13,">=","==","orta orta ucuz"],[1,13,">=","!=","pahalı pahalı pahalı"],[3,15,">=","<","pahalı ucuz orta"],[3,15,">=","<=","pahalı ucuz orta"],[3,15,">=","==","pahalı ucuz ucuz"],[3,15,">=","!=","pahalı orta orta"],[3,18,"100","200","pahalı ucuz ucuz"]],y:[["pahalı,orta,ucuz","`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]},{k:`def uc_yedi(n):
    if n % 21 == 0:
        return "UçYedi"
    if n % 3 == 0:
        return "Üç"
    if n % 7 == 0:
        return "Yedi"
    return str(n)

print(uc_yedi(21), uc_yedi(9), uc_yedi(14), uc_yedi(5))`,c:"UçYedi Üç Yedi 5",d:[[1,14,"==","<","Üç Üç Yedi 5"],[1,14,"==",">","Üç UçYedi UçYedi UçYedi"],[1,14,"==",">=","UçYedi UçYedi UçYedi UçYedi"],[1,14,"==","!=","Üç UçYedi UçYedi UçYedi"],[1,9,"%","+","Üç Üç Yedi 5"],[1,9,"%","*","Üç Üç Yedi 5"],[1,9,"%","/","Üç Üç Yedi 5"],[1,9,"%","//","Üç UçYedi UçYedi UçYedi"],[3,13,"==","<","UçYedi 9 Yedi 5"],[3,13,"==",">","UçYedi 9 Üç Üç"],[3,13,"==",">=","UçYedi Üç Üç Üç"],[3,13,"==","!=","UçYedi 9 Üç Üç"],[3,9,"%","+","UçYedi 9 Yedi 5"],[3,9,"%","-","UçYedi 9 Yedi 5"],[3,9,"%","*","UçYedi 9 Yedi 5"],[3,9,"%","/","UçYedi 9 Yedi 5"]],y:[["UçYedi,Üç,Yedi,5","`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]}],py3:[{k:`for i in range(3):
    print("Merhaba", i)`,c:`Merhaba 0
Merhaba 1
Merhaba 2`,d:[[0,15,"3","4",`Merhaba 0
Merhaba 1
Merhaba 2
Merhaba 3`],[0,15,"3","2",`Merhaba 0
Merhaba 1`],[0,15,"3","5",`Merhaba 0
Merhaba 1
Merhaba 2
Merhaba 3
Merhaba 4`]],y:[[`Merhaba,0
Merhaba,1
Merhaba,2`,"`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."],["Merhaba 0 Merhaba 1 Merhaba 2","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`toplam = 0
for i in range(1, 6):
    toplam += i
print("toplam:", toplam)
for i in range(10, 0, -3):
    print(i)`,c:`toplam: 15
10
7
4
1`,d:[[1,15,"1","2",`toplam: 14
10
7
4
1`],[1,15,"1","3",`toplam: 12
10
7
4
1`],[1,18,"6","7",`toplam: 21
10
7
4
1`],[1,18,"6","5",`toplam: 10
10
7
4
1`],[1,18,"6","8",`toplam: 28
10
7
4
1`],[1,18,"6","12",`toplam: 66
10
7
4
1`],[4,15,"10","11",`toplam: 15
11
8
5
2`],[4,15,"10","9",`toplam: 15
9
6
3`],[4,15,"10","12",`toplam: 15
12
9
6
3`],[4,19,"0","1",`toplam: 15
10
7
4`],[4,19,"0","2",`toplam: 15
10
7
4`],[4,23,"3","4",`toplam: 15
10
6
2`],[4,23,"3","5",`toplam: 15
10
5`],[4,23,"3","6",`toplam: 15
10
4`]],y:[[`toplam:,15
10
7
4
1`,"`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."],["toplam: 15 10 7 4 1","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`n = 4100
basamak = 0
while n > 0:
    son = n % 10
    print("son basamak:", son)
    n = n // 10
    basamak += 1
print(basamak, "tur döndü")`,c:`son basamak: 0
son basamak: 0
son basamak: 1
son basamak: 4
4 tur döndü`,d:[[2,8,">","<","0 tur döndü"],[2,8,">","<=","0 tur döndü"],[2,8,">","==","0 tur döndü"],[3,12,"%","+",`son basamak: 4110
son basamak: 420
son basamak: 51
son basamak: 14
4 tur döndü`],[3,12,"%","-",`son basamak: 4090
son basamak: 400
son basamak: 31
son basamak: -6
4 tur döndü`],[3,12,"%","/",`son basamak: 410.0
son basamak: 41.0
son basamak: 4.1
son basamak: 0.4
4 tur döndü`],[3,12,"%","//",`son basamak: 410
son basamak: 41
son basamak: 4
son basamak: 0
4 tur döndü`],[5,10,"//","%",`son basamak: 0
1 tur döndü`],[3,14,"10","11",`son basamak: 8
son basamak: 3
son basamak: 8
son basamak: 4
4 tur döndü`],[3,14,"10","9",`son basamak: 5
son basamak: 5
son basamak: 5
son basamak: 4
4 tur döndü`],[3,14,"10","12",`son basamak: 8
son basamak: 2
son basamak: 5
son basamak: 4
4 tur döndü`],[3,14,"10","20",`son basamak: 0
son basamak: 10
son basamak: 1
son basamak: 4
4 tur döndü`],[5,13,"10","11",`son basamak: 0
son basamak: 2
son basamak: 3
son basamak: 3
4 tur döndü`],[5,13,"10","9",`son basamak: 0
son basamak: 5
son basamak: 0
son basamak: 5
4 tur döndü`],[5,13,"10","12",`son basamak: 0
son basamak: 1
son basamak: 8
son basamak: 2
4 tur döndü`],[5,13,"10","20",`son basamak: 0
son basamak: 5
son basamak: 0
3 tur döndü`]],y:[[`son basamak:,0
son basamak:,0
son basamak:,1
son basamak:,4
4,tur döndü`,"`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]},{k:`for i in range(1, 10):
    if i % 2 == 0:
        continue
    if i > 6:
        break
    print(i)`,c:`1
3
5`,d:[[1,13,"==",">",`2
4
6`],[1,13,"==","!=",`2
4
6`],[1,9,"%","-",`1
3
4
5
6`],[1,9,"%","//",`2
3
4
5
6`],[3,9,">","==",`1
3
5
7
9`],[0,15,"1","2",`3
5`],[0,15,"1","3",`3
5`],[1,11,"2","3",`1
2
4
5`],[1,11,"2","4",`1
2
3
5
6`]],y:[["1 3 5","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]}],py4:[{k:`def kare(x):
    return x * x

print(kare(4))
print(kare(7))`,c:`16
49`,d:[[1,13,"*","+",`8
14`],[1,13,"*","-",`0
0`],[1,13,"*","/",`1.0
1.0`],[1,13,"*","%",`0
0`],[1,13,"*","//",`1
1`],[3,11,"4","5",`25
49`],[3,11,"4","3",`9
49`],[3,11,"4","6",`36
49`],[3,11,"4","8",`64
49`],[4,11,"7","8",`16
64`],[4,11,"7","6",`16
36`],[4,11,"7","9",`16
81`],[4,11,"7","14",`16
196`]],y:[["16 49","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`def istatistik(sayilar):
    toplam = sum(sayilar)
    return toplam, toplam / len(sayilar)

t, ort = istatistik([4, 8, 6])
print("toplam:", t)
print("ortalama:", ort)`,c:`toplam: 18
ortalama: 6.0`,d:[[2,26,"/","+",`toplam: 18
ortalama: 21`],[2,26,"/","-",`toplam: 18
ortalama: 15`],[2,26,"/","*",`toplam: 18
ortalama: 54`],[2,26,"/","%",`toplam: 18
ortalama: 0`],[2,26,"/","//",`toplam: 18
ortalama: 6`],[4,27,"6","12",`toplam: 24
ortalama: 8.0`]],y:[[`toplam:,18
ortalama:,6.0`,"`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."],["toplam: 18 ortalama: 6.0","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`def ekle(x, liste=None):
    if liste is None:
        liste = []
    liste.append(x)
    return liste

print(ekle(1))
print(ekle(2))`,c:`[1]
[2]`,d:[[6,11,"1","2",`[2]
[2]`],[6,11,"1","0",`[0]
[2]`],[6,11,"1","3",`[3]
[2]`],[7,11,"2","3",`[1]
[3]`],[7,11,"2","1",`[1]
[1]`],[7,11,"2","4",`[1]
[4]`]],y:[["[1] [2]","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`def pozitif_ozet(sayilar):
    toplam, adet = 0, 0
    for x in sayilar:
        if x > 0:
            toplam += x
            adet += 1
    return toplam, adet

t, a = pozitif_ozet([4, -2, 7, 0])
print(t, a, type(pozitif_ozet([])).__name__)`,c:"11 2 tuple",d:[[3,13,">","<","-2 1 tuple"],[3,13,">","<=","-2 2 tuple"],[3,13,">",">=","11 3 tuple"],[3,13,">","==","0 1 tuple"],[3,13,">","!=","9 3 tuple"],[1,19,"0","1","12 2 tuple"],[1,19,"0","2","13 2 tuple"],[1,22,"0","1","11 3 tuple"],[1,22,"0","2","11 4 tuple"],[5,20,"1","2","11 4 tuple"],[5,20,"1","0","11 0 tuple"],[5,20,"1","3","11 6 tuple"],[8,21,"4","5","12 2 tuple"],[8,21,"4","3","10 2 tuple"],[8,21,"4","6","13 2 tuple"],[8,21,"4","8","15 2 tuple"]],y:[["11,2,tuple","`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]}],py5:[{k:`notlar = [70, 85, 92, 64]
print(notlar[0])
print(notlar[-1])
print(len(notlar))`,c:`70
64
4`,d:[[1,13,"0","1",`85
64
4`],[1,13,"0","2",`92
64
4`],[2,14,"1","2",`70
92
4`],[2,14,"1","0",`70
70
4`],[2,14,"1","3",`70
85
4`]],y:[["70 64 4","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`harfler = ["a", "b", "c", "d", "e", "f"]
print(harfler[1:4])
print(harfler[:2])
print(harfler[3:])
print(harfler[::2])
print(harfler[::-1])`,c:`['b', 'c', 'd']
['a', 'b']
['d', 'e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`,d:[[1,14,"1","2",`['c', 'd']
['a', 'b']
['d', 'e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[1,14,"1","0",`['a', 'b', 'c', 'd']
['a', 'b']
['d', 'e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[1,14,"1","3",`['d']
['a', 'b']
['d', 'e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[1,16,"4","5",`['b', 'c', 'd', 'e']
['a', 'b']
['d', 'e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[1,16,"4","3",`['b', 'c']
['a', 'b']
['d', 'e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[1,16,"4","6",`['b', 'c', 'd', 'e', 'f']
['a', 'b']
['d', 'e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[1,16,"4","8",`['b', 'c', 'd', 'e', 'f']
['a', 'b']
['d', 'e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[2,15,"2","3",`['b', 'c', 'd']
['a', 'b', 'c']
['d', 'e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[2,15,"2","1",`['b', 'c', 'd']
['a']
['d', 'e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[2,15,"2","4",`['b', 'c', 'd']
['a', 'b', 'c', 'd']
['d', 'e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[3,14,"3","4",`['b', 'c', 'd']
['a', 'b']
['e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[3,14,"3","2",`['b', 'c', 'd']
['a', 'b']
['c', 'd', 'e', 'f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[3,14,"3","5",`['b', 'c', 'd']
['a', 'b']
['f']
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[3,14,"3","6",`['b', 'c', 'd']
['a', 'b']
[]
['a', 'c', 'e']
['f', 'e', 'd', 'c', 'b', 'a']`],[4,16,"2","3",`['b', 'c', 'd']
['a', 'b']
['d', 'e', 'f']
['a', 'd']
['f', 'e', 'd', 'c', 'b', 'a']`],[4,16,"2","1",`['b', 'c', 'd']
['a', 'b']
['d', 'e', 'f']
['a', 'b', 'c', 'd', 'e', 'f']
['f', 'e', 'd', 'c', 'b', 'a']`]],y:[]},{k:`sepet = ["elma", "armut"]
sepet.append("kiraz")
sepet.insert(0, "muz")
sepet[2] = "ayva"
cikan = sepet.pop()
print(sepet)
print(cikan)`,c:`['muz', 'elma', 'ayva']
kiraz`,d:[[2,13,"0","1",`['elma', 'muz', 'ayva']
kiraz`],[2,13,"0","2",`['elma', 'armut', 'ayva']
kiraz`],[3,6,"2","3",`['muz', 'elma', 'armut']
ayva`],[3,6,"2","1",`['muz', 'ayva', 'armut']
kiraz`]],y:[["['muz', 'elma', 'ayva'] kiraz","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`a = [1, 2, 3]
b = a
c = a.copy()
b.append(4)
print(a)
print(c)`,c:`[1, 2, 3, 4]
[1, 2, 3]`,d:[[3,9,"4","5",`[1, 2, 3, 5]
[1, 2, 3]`],[3,9,"4","3",`[1, 2, 3, 3]
[1, 2, 3]`],[3,9,"4","6",`[1, 2, 3, 6]
[1, 2, 3]`],[3,9,"4","8",`[1, 2, 3, 8]
[1, 2, 3]`]],y:[["[1, 2, 3, 4] [1, 2, 3]","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]}],py6:[{k:`kelime = "Elif"
print(kelime[0], kelime[-1])
print(kelime[0:3])
print(kelime[::-1])
print(len(kelime))`,c:`E f
Eli
filE
4`,d:[[1,13,"0","1",`l f
Eli
filE
4`],[1,13,"0","2",`i f
Eli
filE
4`],[1,25,"1","2",`E i
Eli
filE
4`],[1,25,"1","0",`E E
Eli
filE
4`],[1,25,"1","3",`E l
Eli
filE
4`],[2,13,"0","1",`E f
li
filE
4`],[2,13,"0","2",`E f
i
filE
4`],[2,15,"3","4",`E f
Elif
filE
4`],[2,15,"3","2",`E f
El
filE
4`],[2,15,"3","5",`E f
Elif
filE
4`],[2,15,"3","6",`E f
Elif
filE
4`],[3,16,"1","2",`E f
Eli
fl
4`],[3,16,"1","3",`E f
Eli
fE
4`]],y:[[`E,f
Eli
filE
4`,"`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."],["E f Eli filE 4","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`metin = "Elif"
sesli = 0
for harf in metin.lower():
    if harf in "aeıioöuü":
        sesli += 1
print(sesli)`,c:"2",d:[[4,17,"1","2","4"],[4,17,"1","0","0"],[4,17,"1","3","6"]],y:[]},{k:`def rakam_kaydir(metin, k):
    sonuc = []
    for c in metin:
        if "0" <= c <= "9":
            sonuc.append(chr((ord(c) - ord("0") + k) % 10 + ord("0")))
        else:
            sonuc.append(c)
    return "".join(sonuc)

print(rakam_kaydir("Oda 198", 3), rakam_kaydir(rakam_kaydir("42", 7), -7))`,c:"Oda 421 42",d:[[3,15,"<=",">","Oda7198 42"],[3,15,"<=",">=","Oda7198 42"],[3,15,"<=","==","Oda 198 42"],[3,15,"<=","!=","Oda7421 42"],[3,20,"<=","<","Oda 491 49"],[3,20,"<=",">","452 198 42"],[3,20,"<=",">=","452 128 42"],[3,20,"<=","==","Oda 128 42"],[3,20,"<=","!=","452 491 49"],[4,37,"-","+","Oda 087 64"],[4,37,"-","*","Oda 591 13"],[4,37,"-","//","Oda 444 44"],[4,48,"+","-","Oda 865 42"],[4,48,"+","*","Oda 532 08"],[4,48,"+","%","Oda 976 53"],[4,48,"+","//","Oda 310 19"]],y:[["Oda 421,42","`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]}],py7:[{k:`fiyat = {"elma": 12, "armut": 15}
print(fiyat["elma"])
fiyat["kiraz"] = 40
fiyat["elma"] = 14
print(fiyat)
print(len(fiyat))`,c:`12
{'elma': 14, 'armut': 15, 'kiraz': 40}
3`,d:[[2,17,"40","41",`12
{'elma': 14, 'armut': 15, 'kiraz': 41}
3`],[2,17,"40","39",`12
{'elma': 14, 'armut': 15, 'kiraz': 39}
3`],[2,17,"40","42",`12
{'elma': 14, 'armut': 15, 'kiraz': 42}
3`],[2,17,"40","80",`12
{'elma': 14, 'armut': 15, 'kiraz': 80}
3`],[3,16,"14","15",`12
{'elma': 15, 'armut': 15, 'kiraz': 40}
3`],[3,16,"14","13",`12
{'elma': 13, 'armut': 15, 'kiraz': 40}
3`],[3,16,"14","16",`12
{'elma': 16, 'armut': 15, 'kiraz': 40}
3`],[3,16,"14","28",`12
{'elma': 28, 'armut': 15, 'kiraz': 40}
3`]],y:[["12 {'elma': 14, 'armut': 15, 'kiraz': 40} 3","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`stok = {"kalem": 5}
print(stok.get("kalem", 0))
print(stok.get("silgi", 0))
print("silgi" in stok)
for urun, adet in {"a": 1, "b": 2}.items():
    print(urun, adet)`,c:`5
0
False
a 1
b 2`,d:[[2,24,"0","1",`5
1
False
a 1
b 2`],[2,24,"0","2",`5
2
False
a 1
b 2`],[4,24,"1","2",`5
0
False
a 2
b 2`],[4,24,"1","0",`5
0
False
a 0
b 2`],[4,24,"1","3",`5
0
False
a 3
b 2`],[4,32,"2","3",`5
0
False
a 1
b 3`],[4,32,"2","1",`5
0
False
a 1
b 1`],[4,32,"2","4",`5
0
False
a 1
b 4`]],y:[[`5
0
False
a,1
b,2`,"`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."],["5 0 False a 1 b 2","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`metin = "bir iki bir üç iki bir"
sayac = {}
for k in metin.split():
    sayac[k] = sayac.get(k, 0) + 1
print(sayac)
en_cok = max(sayac, key=sayac.get)
print(en_cok, sayac[en_cok])`,c:`{'bir': 3, 'iki': 2, 'üç': 1}
bir 3`,d:[[3,31,"+","-",`{'bir': -3, 'iki': -2, 'üç': -1}
üç -1`],[3,31,"+","*",`{'bir': 0, 'iki': 0, 'üç': 0}
bir 0`],[3,31,"+","/",`{'bir': 0.0, 'iki': 0.0, 'üç': 0.0}
bir 0.0`],[3,31,"+","%",`{'bir': 0, 'iki': 0, 'üç': 0}
bir 0`],[3,31,"+","//",`{'bir': 0, 'iki': 0, 'üç': 0}
bir 0`],[3,28,"0","1",`{'bir': 4, 'iki': 3, 'üç': 2}
bir 4`],[3,28,"0","2",`{'bir': 5, 'iki': 4, 'üç': 3}
bir 5`],[3,33,"1","2",`{'bir': 6, 'iki': 4, 'üç': 2}
bir 6`],[3,33,"1","0",`{'bir': 0, 'iki': 0, 'üç': 0}
bir 0`],[3,33,"1","3",`{'bir': 9, 'iki': 6, 'üç': 3}
bir 9`]],y:[[`{'bir': 3, 'iki': 2, 'üç': 1}
bir,3`,"`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."],["{'bir': 3, 'iki': 2, 'üç': 1} bir 3","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`def harf_say(metin):
    sayac = {}
    for c in metin.lower():
        if c.isalpha():
            sayac[c] = sayac.get(c, 0) + 1
    return sayac

print(harf_say("Ada da kod"))`,c:"{'a': 3, 'd': 3, 'k': 1, 'o': 1}",d:[[4,39,"+","-","{'a': -3, 'd': -3, 'k': -1, 'o': -1}"],[4,39,"+","*","{'a': 0, 'd': 0, 'k': 0, 'o': 0}"],[4,39,"+","/","{'a': 0.0, 'd': 0.0, 'k': 0.0, 'o': 0.0}"],[4,39,"+","%","{'a': 0, 'd': 0, 'k': 0, 'o': 0}"],[4,39,"+","//","{'a': 0, 'd': 0, 'k': 0, 'o': 0}"],[4,36,"0","1","{'a': 4, 'd': 4, 'k': 2, 'o': 2}"],[4,36,"0","2","{'a': 5, 'd': 5, 'k': 3, 'o': 3}"],[4,41,"1","2","{'a': 6, 'd': 6, 'k': 2, 'o': 2}"],[4,41,"1","0","{'a': 0, 'd': 0, 'k': 0, 'o': 0}"],[4,41,"1","3","{'a': 9, 'd': 9, 'k': 3, 'o': 3}"]],y:[]}],py8:[{k:`kareler = []
for x in range(1, 6):
    kareler.append(x * x)
print(kareler)

kareler2 = [x * x for x in range(1, 6)]
print(kareler2)`,c:`[1, 4, 9, 16, 25]
[1, 4, 9, 16, 25]`,d:[[2,21,"*","+",`[2, 4, 6, 8, 10]
[1, 4, 9, 16, 25]`],[2,21,"*","-",`[0, 0, 0, 0, 0]
[1, 4, 9, 16, 25]`],[2,21,"*","/",`[1.0, 1.0, 1.0, 1.0, 1.0]
[1, 4, 9, 16, 25]`],[2,21,"*","%",`[0, 0, 0, 0, 0]
[1, 4, 9, 16, 25]`],[2,21,"*","//",`[1, 1, 1, 1, 1]
[1, 4, 9, 16, 25]`],[5,14,"*","+",`[1, 4, 9, 16, 25]
[2, 4, 6, 8, 10]`],[5,14,"*","-",`[1, 4, 9, 16, 25]
[0, 0, 0, 0, 0]`],[5,14,"*","/",`[1, 4, 9, 16, 25]
[1.0, 1.0, 1.0, 1.0, 1.0]`],[5,14,"*","%",`[1, 4, 9, 16, 25]
[0, 0, 0, 0, 0]`],[5,14,"*","//",`[1, 4, 9, 16, 25]
[1, 1, 1, 1, 1]`],[1,15,"1","2",`[4, 9, 16, 25]
[1, 4, 9, 16, 25]`],[1,15,"1","0",`[0, 1, 4, 9, 16, 25]
[1, 4, 9, 16, 25]`],[1,15,"1","3",`[9, 16, 25]
[1, 4, 9, 16, 25]`],[1,18,"6","7",`[1, 4, 9, 16, 25, 36]
[1, 4, 9, 16, 25]`],[1,18,"6","5",`[1, 4, 9, 16]
[1, 4, 9, 16, 25]`],[1,18,"6","8",`[1, 4, 9, 16, 25, 36, 49]
[1, 4, 9, 16, 25]`]],y:[["[1, 4, 9, 16, 25] [1, 4, 9, 16, 25]","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`sayilar = [3, -1, 8, 0, -5, 6]
pozitif = [s for s in sayilar if s > 0]
print(pozitif)
isaret = ["+" if s > 0 else "-" for s in sayilar if s != 0]
print(isaret)`,c:`[3, 8, 6]
['+', '-', '+', '-', '+']`,d:[[1,35,">","<",`[-1, -5]
['+', '-', '+', '-', '+']`],[1,35,">","<=",`[-1, 0, -5]
['+', '-', '+', '-', '+']`],[1,35,">",">=",`[3, 8, 0, 6]
['+', '-', '+', '-', '+']`],[1,35,">","==",`[0]
['+', '-', '+', '-', '+']`],[1,35,">","!=",`[3, -1, 8, -5, 6]
['+', '-', '+', '-', '+']`],[3,19,">","<",`[3, 8, 6]
['-', '+', '-', '+', '-']`],[3,19,">","<=",`[3, 8, 6]
['-', '+', '-', '+', '-']`],[3,19,">","==",`[3, 8, 6]
['-', '-', '-', '-', '-']`],[3,19,">","!=",`[3, 8, 6]
['+', '+', '+', '+', '+']`],[3,54,"!=","<",`[3, 8, 6]
['-', '-']`],[3,54,"!=","<=",`[3, 8, 6]
['-', '-', '-']`],[3,54,"!=",">",`[3, 8, 6]
['+', '+', '+']`],[3,54,"!=",">=",`[3, 8, 6]
['+', '+', '-', '+']`],[3,54,"!=","==",`[3, 8, 6]
['-']`]],y:[["[3, 8, 6] ['+', '-', '+', '-', '+']","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`adlar = ["ada", "linus", "grace"]
uzunluk = {ad: len(ad) for ad in adlar}
print(uzunluk)
ters = {v: k for k, v in {"a": 1, "b": 2}.items()}
print(ters)`,c:`{'ada': 3, 'linus': 5, 'grace': 5}
{1: 'a', 2: 'b'}`,d:[[3,31,"1","2",`{'ada': 3, 'linus': 5, 'grace': 5}
{2: 'b'}`],[3,31,"1","0",`{'ada': 3, 'linus': 5, 'grace': 5}
{0: 'a', 2: 'b'}`],[3,31,"1","3",`{'ada': 3, 'linus': 5, 'grace': 5}
{3: 'a', 2: 'b'}`],[3,39,"2","3",`{'ada': 3, 'linus': 5, 'grace': 5}
{1: 'a', 3: 'b'}`],[3,39,"2","1",`{'ada': 3, 'linus': 5, 'grace': 5}
{1: 'b'}`],[3,39,"2","4",`{'ada': 3, 'linus': 5, 'grace': 5}
{1: 'a', 4: 'b'}`]],y:[]},{k:`kare = lambda x: x * x
print(kare(7))

def kare2(x):
    return x * x
print(kare2(7))`,c:`49
49`,d:[[0,19,"*","+",`14
49`],[0,19,"*","-",`0
49`],[0,19,"*","/",`1.0
49`],[0,19,"*","%",`0
49`],[0,19,"*","//",`1
49`],[4,13,"*","+",`49
14`],[4,13,"*","-",`49
0`],[4,13,"*","/",`49
1.0`],[4,13,"*","%",`49
0`],[4,13,"*","//",`49
1`],[1,11,"7","8",`64
49`],[1,11,"7","6",`36
49`],[1,11,"7","9",`81
49`],[1,11,"7","14",`196
49`],[5,12,"7","8",`49
64`],[5,12,"7","6",`49
36`]],y:[["49 49","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]}],py9:[{k:`print(int("42") + 1)
try:
    print(int("kırk iki"))
except ValueError:
    print("Bu bir sayı değil")
print("Program devam ediyor")`,c:`43
Bu bir sayı değil
Program devam ediyor`,d:[[0,16,"+","-",`41
Bu bir sayı değil
Program devam ediyor`],[0,16,"+","*",`42
Bu bir sayı değil
Program devam ediyor`],[0,16,"+","/",`42.0
Bu bir sayı değil
Program devam ediyor`],[0,16,"+","%",`0
Bu bir sayı değil
Program devam ediyor`],[0,16,"+","//",`42
Bu bir sayı değil
Program devam ediyor`],[0,18,"1","2",`44
Bu bir sayı değil
Program devam ediyor`],[0,18,"1","0",`42
Bu bir sayı değil
Program devam ediyor`],[0,18,"1","3",`45
Bu bir sayı değil
Program devam ediyor`]],y:[["43 Bu bir sayı değil Program devam ediyor","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`def bol(a, b):
    try:
        return int(a) / int(b)
    except ValueError:
        return "sayı değil"
    except ZeroDivisionError:
        return "sıfıra bölünmez"

print(bol("10", "4"))
print(bol("10", "x"))
print(bol("10", "0"))`,c:`2.5
sayı değil
sıfıra bölünmez`,d:[[2,22,"/","+",`14
sayı değil
10`],[2,22,"/","-",`6
sayı değil
10`],[2,22,"/","*",`40
sayı değil
0`],[2,22,"/","%",`2
sayı değil
sıfıra bölünmez`],[2,22,"/","//",`2
sayı değil
sıfıra bölünmez`]],y:[["2.5 sayı değil sıfıra bölünmez","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`for girdi in ["8", "sekiz"]:
    try:
        sayi = int(girdi)
    except ValueError:
        print(girdi, "-> hatalı")
    else:
        print(girdi, "-> karesi", sayi * sayi)
    finally:
        print("  denetlendi")`,c:`8 -> karesi 64
  denetlendi
sekiz -> hatalı
  denetlendi`,d:[[6,39,"*","+",`8 -> karesi 16
  denetlendi
sekiz -> hatalı
  denetlendi`],[6,39,"*","-",`8 -> karesi 0
  denetlendi
sekiz -> hatalı
  denetlendi`],[6,39,"*","/",`8 -> karesi 1.0
  denetlendi
sekiz -> hatalı
  denetlendi`],[6,39,"*","%",`8 -> karesi 0
  denetlendi
sekiz -> hatalı
  denetlendi`],[6,39,"*","//",`8 -> karesi 1
  denetlendi
sekiz -> hatalı
  denetlendi`]],y:[[`8,-> karesi,64
  denetlendi
sekiz,-> hatalı
  denetlendi`,"`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]},{k:`def yas_dogrula(yas):
    if not isinstance(yas, int):
        raise TypeError("yaş tam sayı olmalı")
    if yas < 0 or yas > 150:
        raise ValueError(f"geçersiz yaş: {yas}")
    return yas

for deger in [30, -4, "on"]:
    try:
        print("tamam:", yas_dogrula(deger))
    except (TypeError, ValueError) as h:
        print(type(h).__name__, "-", h)`,c:`tamam: 30
ValueError - geçersiz yaş: -4
TypeError - yaş tam sayı olmalı`,d:[[3,11,"<",">",`ValueError - geçersiz yaş: 30
tamam: -4
TypeError - yaş tam sayı olmalı`],[3,11,"<",">=",`ValueError - geçersiz yaş: 30
tamam: -4
TypeError - yaş tam sayı olmalı`],[3,11,"<","==",`tamam: 30
tamam: -4
TypeError - yaş tam sayı olmalı`],[3,11,"<","!=",`ValueError - geçersiz yaş: 30
ValueError - geçersiz yaş: -4
TypeError - yaş tam sayı olmalı`],[3,22,">","<",`ValueError - geçersiz yaş: 30
ValueError - geçersiz yaş: -4
TypeError - yaş tam sayı olmalı`],[3,22,">","<=",`ValueError - geçersiz yaş: 30
ValueError - geçersiz yaş: -4
TypeError - yaş tam sayı olmalı`],[3,22,">","!=",`ValueError - geçersiz yaş: 30
ValueError - geçersiz yaş: -4
TypeError - yaş tam sayı olmalı`],[3,15,"or","and",`tamam: 30
tamam: -4
TypeError - yaş tam sayı olmalı`],[7,14,"30","31",`tamam: 31
ValueError - geçersiz yaş: -4
TypeError - yaş tam sayı olmalı`],[7,14,"30","29",`tamam: 29
ValueError - geçersiz yaş: -4
TypeError - yaş tam sayı olmalı`],[7,14,"30","32",`tamam: 32
ValueError - geçersiz yaş: -4
TypeError - yaş tam sayı olmalı`],[7,14,"30","60",`tamam: 60
ValueError - geçersiz yaş: -4
TypeError - yaş tam sayı olmalı`]],y:[[`tamam:,30
ValueError,-,geçersiz yaş: -4
TypeError,-,yaş tam sayı olmalı`,"`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]}],py10:[{k:`def ayristir(satir):
    parcalar = satir.split(maxsplit=1)
    komut = parcalar[0].lower()
    arguman = parcalar[1] if len(parcalar) > 1 else ""
    return komut, arguman

print(ayristir("ekle Süt al"))
print(ayristir("LISTE"))`,c:`('ekle', 'Süt al')
('liste', '')`,d:[[3,43,">","<",`('ekle', '')
('liste', '')`],[1,36,"1","2",`('ekle', 'Süt')
('liste', '')`],[1,36,"1","0",`('ekle süt al', '')
('liste', '')`],[1,36,"1","3",`('ekle', 'Süt')
('liste', '')`],[3,23,"1","0",`('ekle', 'ekle')
('liste', '')`],[3,45,"1","2",`('ekle', '')
('liste', '')`],[3,45,"1","3",`('ekle', '')
('liste', '')`]],y:[["('ekle', 'Süt al') ('liste', '')","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`notlar = {"Ada": 91.5, "Linus": 78, "Grace": 84.6}
print(f"{'Ad':<8}{'Not':>7}")
for ad, n in sorted(notlar.items(), key=lambda x: -x[1]):
    print(f"{ad:<8}{n:>7.1f}")
ort = sum(notlar.values()) / len(notlar)
print(f"{'Ort.':<8}{ort:>7.2f}")`,c:`Ad          Not
Ada        91.5
Grace      84.6
Linus      78.0
Ort.      84.70`,d:[[4,27,"/","+",`Ad          Not
Ada        91.5
Grace      84.6
Linus      78.0
Ort.     257.10`],[4,27,"/","-",`Ad          Not
Ada        91.5
Grace      84.6
Linus      78.0
Ort.     251.10`],[4,27,"/","*",`Ad          Not
Ada        91.5
Grace      84.6
Linus      78.0
Ort.     762.30`],[4,27,"/","%",`Ad          Not
Ada        91.5
Grace      84.6
Linus      78.0
Ort.       2.10`],[4,27,"/","//",`Ad          Not
Ada        91.5
Grace      84.6
Linus      78.0
Ort.      84.00`]],y:[]}],py11:[{k:`class Sayac:
    toplam_sayac = 0

    def __init__(self, ad):
        self.ad = ad
        self.deger = 0
        Sayac.toplam_sayac += 1

    def artir(self, adim=1):
        self.deger += adim
        return self.deger

adim = Sayac("adım")
kalori = Sayac("kalori")
adim.artir(); adim.artir(5)
kalori.artir(120)
print(adim.ad, adim.deger, kalori.deger, Sayac.toplam_sayac)`,c:"adım 6 120 2",d:[[5,21,"0","1","adım 7 121 2"],[5,21,"0","2","adım 8 122 2"],[6,30,"1","2","adım 6 120 4"],[6,30,"1","0","adım 6 120 0"],[6,30,"1","3","adım 6 120 6"],[8,25,"1","2","adım 7 120 2"],[8,25,"1","0","adım 5 120 2"],[8,25,"1","3","adım 8 120 2"],[14,25,"5","6","adım 7 120 2"],[14,25,"5","4","adım 5 120 2"],[14,25,"5","7","adım 8 120 2"],[14,25,"5","10","adım 11 120 2"],[15,13,"120","121","adım 6 121 2"],[15,13,"120","119","adım 6 119 2"],[15,13,"120","122","adım 6 122 2"],[15,13,"120","240","adım 6 240 2"]],y:[["adım,6,120,2","`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]},{k:`class Kumbara:
    def __init__(self, sahip):
        self.sahip = sahip
        self.toplam = 0

    def at(self, miktar):
        if miktar <= 0:
            raise ValueError("miktar pozitif olmalı")
        self.toplam += miktar
        return self.toplam

k = Kumbara("Ece")
k.at(20)
print(k.sahip, k.at(5))`,c:"Ece 25",d:[[3,22,"0","1","Ece 26"],[3,22,"0","2","Ece 27"],[12,5,"20","21","Ece 26"],[12,5,"20","19","Ece 24"],[12,5,"20","22","Ece 27"],[12,5,"20","40","Ece 45"],[13,20,"5","6","Ece 26"],[13,20,"5","4","Ece 24"],[13,20,"5","7","Ece 27"],[13,20,"5","10","Ece 30"]],y:[["Ece,25","`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]},{k:`class Oyuncu:
    def __init__(self, ad):
        self.ad = ad
        self.puanlar = []

    def puan_ekle(self, p):
        self.puanlar.append(p)
        return sum(self.puanlar)

a, b = Oyuncu("a"), Oyuncu("b")
a.puan_ekle(10)
print(a.puanlar, b.puanlar)`,c:"[10] []",d:[[10,12,"10","11","[11] []"],[10,12,"10","9","[9] []"],[10,12,"10","12","[12] []"],[10,12,"10","20","[20] []"]],y:[["[10],[]","`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]}],py12:[{k:`class Para:
    def __init__(self, kurus):
        self.kurus = kurus

    def __repr__(self):
        return f"Para({self.kurus / 100:.2f} TL)"

    def __add__(self, diger):
        return Para(self.kurus + diger.kurus)

    def __eq__(self, diger):
        return isinstance(diger, Para) and self.kurus == diger.kurus

    def __lt__(self, diger):
        return self.kurus < diger.kurus

print(Para(150) + Para(275))
print(Para(100) == Para(100), sorted([Para(500), Para(20)]))`,c:`Para(4.25 TL)
True [Para(0.20 TL), Para(5.00 TL)]`,d:[[5,34,"/","+",`Para(525.00 TL)
True [Para(120.00 TL), Para(600.00 TL)]`],[5,34,"/","-",`Para(325.00 TL)
True [Para(-80.00 TL), Para(400.00 TL)]`],[5,34,"/","%",`Para(25.00 TL)
True [Para(20.00 TL), Para(0.00 TL)]`],[5,34,"/","//",`Para(4.00 TL)
True [Para(0.00 TL), Para(5.00 TL)]`],[8,31,"+","-",`Para(-1.25 TL)
True [Para(0.20 TL), Para(5.00 TL)]`],[8,31,"+","*",`Para(412.50 TL)
True [Para(0.20 TL), Para(5.00 TL)]`],[8,31,"+","/",`Para(0.01 TL)
True [Para(0.20 TL), Para(5.00 TL)]`],[8,31,"+","%",`Para(1.50 TL)
True [Para(0.20 TL), Para(5.00 TL)]`],[8,31,"+","//",`Para(0.00 TL)
True [Para(0.20 TL), Para(5.00 TL)]`],[11,54,"==","<",`Para(4.25 TL)
False [Para(0.20 TL), Para(5.00 TL)]`],[11,54,"==",">",`Para(4.25 TL)
False [Para(0.20 TL), Para(5.00 TL)]`],[11,54,"==","!=",`Para(4.25 TL)
False [Para(0.20 TL), Para(5.00 TL)]`],[14,26,"<",">",`Para(4.25 TL)
True [Para(5.00 TL), Para(0.20 TL)]`],[14,26,"<",">=",`Para(4.25 TL)
True [Para(5.00 TL), Para(0.20 TL)]`],[14,26,"<","==",`Para(4.25 TL)
True [Para(5.00 TL), Para(0.20 TL)]`]],y:[[`Para(4.25 TL)
True,[Para(0.20 TL), Para(5.00 TL)]`,"`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]},{k:`class Surum:
    def __init__(self, metin):
        self.metin = metin
        self.parcalar = tuple(int(p) for p in metin.split("."))

    def __lt__(self, o):
        return self.parcalar < o.parcalar

    def __len__(self):
        return len(self.parcalar)

s = sorted([Surum("1.10.0"), Surum("1.2.5"), Surum("1.2")])
print([x.metin for x in s], len(Surum("2.0.1")), max(s).metin)`,c:"['1.2', '1.2.5', '1.10.0'] 3 1.10.0",d:[[6,29,"<",">","['1.10.0', '1.2.5', '1.2'] 3 1.2"],[6,29,"<",">=","['1.10.0', '1.2.5', '1.2'] 3 1.2"],[6,29,"<","==","['1.10.0', '1.2.5', '1.2'] 3 1.10.0"]],y:[["['1.2', '1.2.5', '1.10.0'],3,1.10.0","`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]}],py13:[{k:`from collections import Counter, defaultdict, deque

oylar = ["python", "c", "python", "js", "python", "c"]
print(Counter(oylar).most_common(2))

sehirlere_gore = defaultdict(list)
for ad, sehir in [("ada", "izmir"), ("can", "ankara"), ("ece", "izmir")]:
    sehirlere_gore[sehir].append(ad)
print(dict(sehirlere_gore))

son_uc = deque(maxlen=3)
for olay in ["giriş", "ara", "sepet", "ödeme"]:
    son_uc.append(olay)
print(list(son_uc))`,c:`[('python', 3), ('c', 2)]
{'izmir': ['ada', 'ece'], 'ankara': ['can']}
['ara', 'sepet', 'ödeme']`,d:[[3,33,"2","3",`[('python', 3), ('c', 2), ('js', 1)]
{'izmir': ['ada', 'ece'], 'ankara': ['can']}
['ara', 'sepet', 'ödeme']`],[3,33,"2","1",`[('python', 3)]
{'izmir': ['ada', 'ece'], 'ankara': ['can']}
['ara', 'sepet', 'ödeme']`],[3,33,"2","4",`[('python', 3), ('c', 2), ('js', 1)]
{'izmir': ['ada', 'ece'], 'ankara': ['can']}
['ara', 'sepet', 'ödeme']`],[10,22,"3","4",`[('python', 3), ('c', 2)]
{'izmir': ['ada', 'ece'], 'ankara': ['can']}
['giriş', 'ara', 'sepet', 'ödeme']`],[10,22,"3","2",`[('python', 3), ('c', 2)]
{'izmir': ['ada', 'ece'], 'ankara': ['can']}
['sepet', 'ödeme']`],[10,22,"3","5",`[('python', 3), ('c', 2)]
{'izmir': ['ada', 'ece'], 'ankara': ['can']}
['giriş', 'ara', 'sepet', 'ödeme']`],[10,22,"3","6",`[('python', 3), ('c', 2)]
{'izmir': ['ada', 'ece'], 'ankara': ['can']}
['giriş', 'ara', 'sepet', 'ödeme']`]],y:[]},{k:`from collections import Counter

def en_sik_harfler(metin, n):
    harfler = [c for c in metin.lower() if c.isalpha()]
    return Counter(harfler).most_common(n)

print(en_sik_harfler("Kod yazarak ogren", 2))`,c:"[('a', 3), ('k', 2)]",d:[[6,42,"2","3","[('a', 3), ('k', 2), ('o', 2)]"],[6,42,"2","1","[('a', 3)]"],[6,42,"2","4","[('a', 3), ('k', 2), ('o', 2), ('r', 2)]"]],y:[]},{k:`from collections import deque

def son_k_toplam(sayilar, k):
    pencere = deque(maxlen=k)
    toplam, sonuc = 0, []
    for x in sayilar:
        if len(pencere) == k:
            toplam -= pencere[0]
        pencere.append(x)
        toplam += x
        sonuc.append(toplam)
    return sonuc

print(son_k_toplam([1, 2, 3, 4, 5], 2))`,c:"[1, 3, 5, 7, 9]",d:[[6,24,"==",">","[1, 3, 6, 10, 15]"],[4,20,"0","1","[2, 4, 6, 8, 10]"],[4,20,"0","2","[3, 5, 7, 9, 11]"],[7,30,"0","1","[1, 3, 4, 5, 6]"],[13,20,"1","2","[2, 4, 5, 7, 9]"],[13,20,"1","0","[0, 2, 5, 7, 9]"],[13,20,"1","3","[3, 5, 5, 7, 9]"],[13,23,"2","3","[1, 4, 6, 7, 9]"],[13,23,"2","1","[1, 2, 4, 7, 9]"],[13,23,"2","4","[1, 5, 7, 7, 9]"],[13,26,"3","4","[1, 3, 6, 8, 9]"],[13,26,"3","2","[1, 3, 4, 6, 9]"],[13,26,"3","5","[1, 3, 7, 9, 9]"],[13,26,"3","6","[1, 3, 8, 10, 9]"]],y:[]}],py14:[{k:`from itertools import islice

def ciftler(baslangic=0):
    n = baslangic
    while True:
        yield n
        n += 2

print(list(islice(ciftler(), 5)), next(ciftler(10)))`,c:"[0, 2, 4, 6, 8] 10",d:[[2,22,"0","1","[1, 3, 5, 7, 9] 10"],[2,22,"0","2","[2, 4, 6, 8, 10] 10"],[6,13,"2","3","[0, 3, 6, 9, 12] 10"],[6,13,"2","1","[0, 1, 2, 3, 4] 10"],[6,13,"2","4","[0, 4, 8, 12, 16] 10"],[8,29,"5","6","[0, 2, 4, 6, 8, 10] 10"],[8,29,"5","4","[0, 2, 4, 6] 10"],[8,29,"5","7","[0, 2, 4, 6, 8, 10, 12] 10"],[8,29,"5","10","[0, 2, 4, 6, 8, 10, 12, 14, 16, 18] 10"],[8,47,"10","11","[0, 2, 4, 6, 8] 11"],[8,47,"10","9","[0, 2, 4, 6, 8] 9"],[8,47,"10","12","[0, 2, 4, 6, 8] 12"],[8,47,"10","20","[0, 2, 4, 6, 8] 20"]],y:[["[0, 2, 4, 6, 8],10","`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]},{k:`def farklar(dizi):
    for i in range(len(dizi) - 1):
        yield dizi[i + 1] - dizi[i]

print(list(farklar([3, 8, 10, 20])), list(farklar([5])))`,c:"[5, 2, 10] []",d:[[1,29,"-","%","[] []"],[2,21,"+","-","[17, -5, -2] []"],[2,21,"+","*","[0, 0, 0] []"],[2,21,"+","%","[0, -5, -7] []"],[2,21,"+","//","[0, 0, 0] []"],[2,26,"-","+","[11, 18, 30] []"],[2,26,"-","*","[24, 80, 200] []"],[2,26,"-","%","[2, 2, 0] []"],[2,26,"-","//","[2, 1, 2] []"],[1,31,"1","2","[5, 2] []"],[1,31,"1","3","[5] []"],[2,23,"1","0","[0, 0, 0] []"],[4,20,"3","4","[4, 2, 10] []"],[4,20,"3","2","[6, 2, 10] []"],[4,20,"3","5","[3, 2, 10] []"],[4,20,"3","6","[2, 2, 10] []"]],y:[["[5, 2, 10],[]","`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]},{k:`def degerler(veri):
    for v in veri.values():
        if isinstance(v, dict):
            yield from degerler(v)
        else:
            yield v

print(list(degerler({"a": 1, "b": {"c": 2, "d": {"e": 3}}, "f": 4})))`,c:"[1, 2, 3, 4]",d:[[7,26,"1","2","[2, 2, 3, 4]"],[7,26,"1","0","[0, 2, 3, 4]"],[7,26,"1","3","[3, 2, 3, 4]"],[7,40,"2","3","[1, 3, 3, 4]"],[7,40,"2","1","[1, 1, 3, 4]"],[7,40,"2","4","[1, 4, 3, 4]"],[7,54,"3","4","[1, 2, 4, 4]"],[7,54,"3","2","[1, 2, 2, 4]"],[7,54,"3","5","[1, 2, 5, 4]"],[7,54,"3","6","[1, 2, 6, 4]"],[7,64,"4","5","[1, 2, 3, 5]"],[7,64,"4","3","[1, 2, 3, 3]"],[7,64,"4","6","[1, 2, 3, 6]"],[7,64,"4","8","[1, 2, 3, 8]"]],y:[]}],py15:[{k:`import functools

def kaydet(f):
    @functools.wraps(f)
    def sarmalayici(*args, **kwargs):
        sonuc = f(*args, **kwargs)
        sarmalayici.gecmis.append((args, sonuc))
        return sonuc
    sarmalayici.gecmis = []
    return sarmalayici

@kaydet
def topla(a, b):
    return a + b

topla(1, 2); topla(5, 5)
print(topla.gecmis, topla.__name__)`,c:"[((1, 2), 3), ((5, 5), 10)] topla",d:[[13,13,"+","-","[((1, 2), -1), ((5, 5), 0)] topla"],[13,13,"+","*","[((1, 2), 2), ((5, 5), 25)] topla"],[13,13,"+","/","[((1, 2), 0.5), ((5, 5), 1.0)] topla"],[13,13,"+","%","[((1, 2), 1), ((5, 5), 0)] topla"],[13,13,"+","//","[((1, 2), 0), ((5, 5), 1)] topla"],[15,6,"1","2","[((2, 2), 4), ((5, 5), 10)] topla"],[15,6,"1","0","[((0, 2), 2), ((5, 5), 10)] topla"],[15,6,"1","3","[((3, 2), 5), ((5, 5), 10)] topla"],[15,9,"2","3","[((1, 3), 4), ((5, 5), 10)] topla"],[15,9,"2","1","[((1, 1), 2), ((5, 5), 10)] topla"],[15,9,"2","4","[((1, 4), 5), ((5, 5), 10)] topla"],[15,19,"5","6","[((1, 2), 3), ((6, 5), 11)] topla"],[15,19,"5","4","[((1, 2), 3), ((4, 5), 9)] topla"],[15,19,"5","7","[((1, 2), 3), ((7, 5), 12)] topla"],[15,19,"5","10","[((1, 2), 3), ((10, 5), 15)] topla"],[15,22,"5","6","[((1, 2), 3), ((5, 6), 11)] topla"]],y:[["[((1, 2), 3), ((5, 5), 10)],topla","`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]}],py18:[{k:`from datetime import date

def yas(dogum, bugun):
    d, b = date.fromisoformat(dogum), date.fromisoformat(bugun)
    return b.year - d.year - ((b.month, b.day) < (d.month, d.day))

print(yas("2000-03-15", "2026-11-10"), yas("2000-12-01", "2026-11-10"))
print((date(2026, 12, 31) - date(2026, 1, 1)).days)`,c:`26 25
364`,d:[[4,47,"<",">",`25 26
364`],[4,47,"<",">=",`25 26
364`],[4,47,"<","==",`26 26
364`],[4,47,"<","!=",`25 25
364`],[4,18,"-","+",`4026 4025
364`],[4,18,"-","//",`1 0
364`],[4,27,"-","+",`26 27
364`],[4,27,"-","*",`2026 26
364`],[7,22,"31","30",`26 25
363`]],y:[[`26,25
364`,"`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."],["26 25 364","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]}],py19:[{k:`import heapq, bisect
from collections import deque

gorevler = [(3, "rapor"), (1, "acil hata"), (2, "toplantı")]
heapq.heapify(gorevler)
print([heapq.heappop(gorevler)[1] for _ in range(3)])

notlar = [45, 60, 72, 88, 95]
print(bisect.bisect_left(notlar, 72), bisect.bisect_left(notlar, 80))

agac = {"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}
kuyruk, gorulen = deque(["a"]), {"a"}
while kuyruk:
    dugum = kuyruk.popleft()
    print(dugum, end=" ")
    for k in agac[dugum]:
        if k not in gorulen:
            gorulen.add(k)
            kuyruk.append(k)`,c:`['acil hata', 'toplantı', 'rapor']
2 3
a b c d`,d:[[5,31,"1","0",`[1, 2, 3]
2 3
a b c d`],[5,49,"3","2",`['acil hata', 'toplantı']
2 3
a b c d`],[8,33,"72","73",`['acil hata', 'toplantı', 'rapor']
3 3
a b c d`],[8,33,"72","74",`['acil hata', 'toplantı', 'rapor']
3 3
a b c d`],[8,33,"72","144",`['acil hata', 'toplantı', 'rapor']
5 3
a b c d`],[8,65,"80","160",`['acil hata', 'toplantı', 'rapor']
2 5
a b c d`]],y:[[`['acil hata', 'toplantı', 'rapor']
2,3
a b c d`,"`print` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]},{k:`import heapq

def en_buyuk_k(puanlar, k):
    return heapq.nlargest(k, puanlar)

print(en_buyuk_k([70, 95, 60, 88, 91], 3))
h = [5, 1, 4]; heapq.heapify(h); print(heapq.heappop(h), h[0])`,c:`[95, 91, 88]
1 4`,d:[[5,18,"70","140",`[140, 95, 91]
1 4`],[5,22,"95","96",`[96, 91, 88]
1 4`],[5,22,"95","94",`[94, 91, 88]
1 4`],[5,22,"95","97",`[97, 91, 88]
1 4`],[5,22,"95","190",`[190, 91, 88]
1 4`],[5,26,"60","120",`[120, 95, 91]
1 4`],[5,30,"88","89",`[95, 91, 89]
1 4`],[5,30,"88","87",`[95, 91, 87]
1 4`],[5,30,"88","90",`[95, 91, 90]
1 4`],[5,30,"88","176",`[176, 95, 91]
1 4`],[5,34,"91","92",`[95, 92, 88]
1 4`],[5,34,"91","90",`[95, 90, 88]
1 4`],[5,34,"91","93",`[95, 93, 88]
1 4`],[5,34,"91","182",`[182, 95, 88]
1 4`],[5,39,"3","4",`[95, 91, 88, 70]
1 4`],[5,39,"3","2",`[95, 91]
1 4`]],y:[["[95, 91, 88] 1 4","Her `print` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]}],c1:[{k:`#include <stdio.h>

int main(void) {
    int yas = 23;
    double boy = 2.15;
    printf("Yas: %d\\n", yas);
    printf("Boy: %.2f\\n", boy);
    return 0;
}`,c:`Yas: 23
Boy: 2.15`,d:[[6,19,"2","3",`Yas: 23
Boy: 2.150`],[6,19,"2","4",`Yas: 23
Boy: 2.1500`]],y:[["Yas: 23 Boy: 2.15","`\\n` alt satıra geçirir. Sonuçlar yan yana değil, alt alta yazılır."]]}],c2:[{k:`#include <stdio.h>

int isaret(int x) {
    if (x > 0) return 1;
    if (x < 0) return -1;
    return 0;
}

int main(void) {
    printf("%d %d %d\\n", isaret(42), isaret(-7), isaret(0));
    return 0;
}`,c:"1 -1 0",d:[[3,10,">","<","0 1 0"],[3,10,">","<=","0 1 1"],[3,10,">",">=","1 -1 1"],[3,10,">","==","0 -1 1"],[3,10,">","!=","1 1 0"],[4,10,"<","<=","1 -1 -1"],[4,10,"<",">","1 0 0"],[4,10,"<",">=","1 0 -1"],[4,10,"<","==","1 0 -1"],[3,22,"1","2","2 -1 0"],[3,22,"1","0","0 -1 0"],[3,22,"1","3","3 -1 0"],[4,12,"0","1","1 -1 -1"],[4,12,"0","2","1 -1 -1"],[4,23,"1","2","1 -2 0"],[4,23,"1","0","1 0 0"]],y:[]}],c3:[{k:`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,c:"1 2 3 4 5",d:[[3,22,"<=","<","1 2 3 4"],[3,22,"<=","!=","1 2 3 4"],[3,17,"1","2","2 3 4 5"],[3,17,"1","0","0 1 2 3 4 5"],[3,17,"1","3","3 4 5"],[3,25,"5","6","1 2 3 4 5 6"],[3,25,"5","4","1 2 3 4"],[3,25,"5","7","1 2 3 4 5 6 7"],[3,25,"5","10","1 2 3 4 5 6 7 8 9 10"]],y:[]},{k:`#include <stdio.h>

int main(void) {
    int toplam = 0;
    for (int i = 1; i <= 100; i++) {
        toplam += i;
    }
    printf("%d\\n", toplam);
    return 0;
}`,c:"5050",d:[[4,22,"<=","<","4950"],[4,22,"<=",">","0"],[4,22,"<=",">=","0"],[4,22,"<=","==","0"],[4,22,"<=","!=","4950"],[4,17,"1","2","5049"],[4,17,"1","3","5047"],[4,25,"100","101","5151"],[4,25,"100","99","4950"],[4,25,"100","102","5253"]],y:[]},{k:`#include <stdio.h>

int main(void) {
    int n = 4096, basamak = 0;
    while (n > 0) {
        n = n / 10;
        basamak++;
    }
    printf("%d basamak\\n", basamak);
    return 0;
}`,c:"4 basamak",d:[[4,13,">","<","0 basamak"],[4,13,">","<=","0 basamak"],[4,13,">","==","0 basamak"],[5,14,"/","-","410 basamak"],[3,28,"0","1","5 basamak"],[3,28,"0","2","6 basamak"],[5,16,"10","20","3 basamak"]],y:[]}],c4:[{k:`#include <stdio.h>

int kare(int x) {
    return x * x;
}

int main(void) {
    printf("%d\\n", kare(7));
    printf("%d\\n", kare(3) + kare(4));
    return 0;
}`,c:`49
25`,d:[[3,13,"*","+",`14
14`],[3,13,"*","-",`0
0`],[3,13,"*","/",`1
2`],[3,13,"*","%",`0
0`],[8,27,"+","-",`49
-7`],[8,27,"+","*",`49
144`],[8,27,"+","/",`49
0`],[8,27,"+","%",`49
9`],[7,24,"7","8",`64
25`],[7,24,"7","6",`36
25`],[7,24,"7","9",`81
25`],[7,24,"7","14",`196
25`],[8,24,"3","4",`49
32`],[8,24,"3","2",`49
20`],[8,24,"3","5",`49
41`],[8,24,"3","6",`49
52`]],y:[["49 25","`\\n` alt satıra geçirir. Sonuçlar yan yana değil, alt alta yazılır."]]},{k:`#include <stdio.h>

int toplam(int n) {
    if (n == 0) return 0;
    return n + toplam(n - 1);
}

int main(void) {
    printf("%d\\n", toplam(4));
    return 0;
}`,c:"10",d:[[3,10,"==",">","0"],[3,10,"==",">=","0"],[3,10,"==","!=","0"],[4,13,"+","-","2"],[4,13,"+","*","0"],[4,24,"-","%","4"],[3,13,"0","1","9"],[3,13,"0","2","7"],[3,23,"0","1","11"],[3,23,"0","2","12"],[4,26,"1","2","6"]],y:[]},{k:`#include <stdio.h>

int ebob_dongu(int a, int b) {
    while (b != 0) { int t = a % b; a = b; b = t; }
    return a;
}

long ekok(int a, int b) { return (long)a / ebob_dongu(a, b) * b; }

int main(void) {
    printf("%ld\\n", ekok(12, 18));
    return 0;
}`,c:"36",d:[[3,13,"!=","<","18"],[3,13,"!=","<=","18"],[3,13,"!=","==","18"],[3,31,"%","/","0"],[7,41,"/","+","120"],[7,41,"/","-","-96"],[7,41,"/","*","1296"],[7,41,"/","%","0"],[7,60,"*","+","20"],[7,60,"*","-","-16"],[7,60,"*","/","0"],[7,60,"*","%","2"],[10,25,"12","13","234"],[10,25,"12","11","198"],[10,25,"12","14","126"],[10,25,"12","24","72"]],y:[]},{k:`#include <stdio.h>

int geri_say(int n) {
    if (n <= 0) return 0;
    return 1 + geri_say(n - 2);
}

int main(void) {
    printf("%d %d\\n", geri_say(10), geri_say(7));
    return 0;
}`,c:"5 4",d:[[3,10,"<=","<","6 4"],[3,10,"<=",">","0 0"],[3,10,"<=",">=","0 0"],[3,10,"<=","!=","0 0"],[4,13,"+","-","1 0"],[4,13,"+","*","0 0"],[4,26,"-","/","4 3"],[3,13,"0","1","5 3"],[3,13,"0","2","4 3"],[3,23,"0","1","6 5"],[3,23,"0","2","7 6"],[4,11,"1","2","10 8"],[4,11,"1","0","0 0"],[4,11,"1","3","15 12"]],y:[]}],c5:[{k:`#include <stdio.h>

int main(void) {
    int notlar[4] = {70, 85, 92, 60};
    printf("%d\\n", notlar[0]);
    printf("%d\\n", notlar[3]);
    return 0;
}`,c:`70
60`,d:[[4,26,"0","1",`85
60`],[4,26,"0","2",`92
60`],[5,26,"3","2",`70
92`]],y:[["70 60","`\\n` alt satıra geçirir. Sonuçlar yan yana değil, alt alta yazılır."]]},{k:`#include <stdio.h>

int main(void) {
    int notlar[4] = {70, 85, 92, 60};
    int toplam = 0;
    for (int i = 0; i < 4; i++) {
        toplam += notlar[i];
    }
    printf("Ortalama: %.1f\\n", toplam / 4.0);
    return 0;
}`,c:"Ortalama: 76.8",d:[[5,22,"<",">","Ortalama: 0.0"],[5,22,"<",">=","Ortalama: 0.0"],[5,22,"<","==","Ortalama: 0.0"],[8,38,"/","+","Ortalama: 311.0"],[8,38,"/","-","Ortalama: 303.0"],[8,38,"/","*","Ortalama: 1228.0"],[5,17,"0","1","Ortalama: 59.2"],[5,17,"0","2","Ortalama: 38.0"],[5,24,"4","3","Ortalama: 61.8"],[8,24,"1","0","Ortalama: 77"],[8,24,"1","2","Ortalama: 76.75"],[8,24,"1","3","Ortalama: 76.750"],[8,24,"1","4","Ortalama: 76.7500"]],y:[]},{k:`#include <stdio.h>

double ortalama(const int *d, int n) {
    if (n == 0) return 0;
    long toplam = 0;
    for (int i = 0; i < n; i++) toplam += d[i];
    return (double)toplam / n;
}

int main(void) {
    int notlar[] = {70, 85, 92};
    printf("%.2f\\n", ortalama(notlar, 3));
    return 0;
}`,c:"82.33",d:[[3,10,"==",">","0.00"],[3,10,"==",">=","0.00"],[3,10,"==","!=","0.00"],[5,22,"<",">","0.00"],[5,22,"<",">=","0.00"],[5,22,"<","==","0.00"],[6,26,"/","+","250.00"],[6,26,"/","-","244.00"],[6,26,"/","*","741.00"],[5,17,"0","1","59.00"],[5,17,"0","2","30.67"]],y:[]},{k:`#include <stdio.h>

void sola_kaydir(int *d, int n) {
    if (n < 2) return;
    int ilk = d[0];
    for (int i = 0; i < n - 1; i++) d[i] = d[i + 1];
    d[n - 1] = ilk;
}

int main(void) {
    int d[] = {1, 2, 3, 4};
    sola_kaydir(d, 4);
    printf("%d %d %d %d\\n", d[0], d[1], d[2], d[3]);
    return 0;
}`,c:"2 3 4 1",d:[[3,10,"<",">","1 2 3 4"],[3,10,"<",">=","1 2 3 4"],[3,10,"<","!=","1 2 3 4"],[5,22,"<",">","1 2 3 1"],[5,22,"<",">=","1 2 3 1"],[5,22,"<","==","1 2 3 1"],[5,26,"-","%","1 2 3 1"],[5,47,"+","*","1 2 3 1"],[5,47,"+","/","1 2 3 1"],[5,47,"+","%","1 1 1 1"],[6,8,"-","%","1 3 4 4"]],y:[]}],c6:[{k:`#include <stdio.h>

int main(void) {
    char ad[] = "Ada";
    printf("%s\\n", ad);
    printf("%c %c %c\\n", ad[0], ad[1], ad[2]);
    printf("%d\\n", ad[3]);
    return 0;
}`,c:`Ada
A d a
0`,d:[[5,28,"0","1",`Ada
d d a
0`],[5,28,"0","2",`Ada
a d a
0`],[5,35,"1","2",`Ada
A a a
0`],[5,35,"1","0",`Ada
A A a
0`],[5,35,"1","3",`Ada
A \0 a
0`],[5,42,"2","3",`Ada
A d \0
0`],[5,42,"2","1",`Ada
A d d
0`],[6,22,"3","2",`Ada
A d a
97`]],y:[["Ada A d a 0","`\\n` alt satıra geçirir. Sonuçlar yan yana değil, alt alta yazılır."]]},{k:`#include <stdio.h>

int main(void) {
    char s[] = "merhaba";
    for (int i = 0; s[i] != '\\0'; i++) {
        if (s[i] >= 'a' && s[i] <= 'z') {
            s[i] = s[i] - 'a' + 'A';
        }
    }
    printf("%s\\n", s);
    return 0;
}`,c:"MERHABA",d:[[4,25,"!=","<","merhaba"],[4,25,"!=","<=","merhaba"],[4,25,"!=","==","merhaba"],[5,17,">=","<","merhaba"],[5,17,">=","<=","merhAbA"],[5,17,">=",">","MERHaBa"],[5,17,">=","==","merhAbA"],[5,17,">=","!=","MERHaBa"],[5,32,"<=",">","merhaba"],[5,32,"<=",">=","merhaba"],[5,32,"<=","==","merhaba"],[4,17,"0","1","mERHABA"],[4,17,"0","2","meRHABA"]],y:[]},{k:`#include <stdio.h>

int karakter_say(const char *s, char aranan) {
    int adet = 0;
    for (int i = 0; s[i] != '\\0'; i++) {
        if (s[i] == aranan) adet++;
    }
    return adet;
}

int main(void) {
    printf("%d\\n", karakter_say("programlama", 'a'));
    return 0;
}`,c:"3",d:[[4,25,"!=","<","0"],[4,25,"!=","<=","0"],[4,25,"!=","==","0"],[5,17,"==","<","0"],[5,17,"==",">","8"],[5,17,"==",">=","11"],[5,17,"==","!=","8"]],y:[]},{k:`#include <stdio.h>

void bosluk_degistir(char *s) {
    for (; *s != '\\0'; s++) {
        if (*s == ' ') *s = '_';
    }
}

int main(void) {
    char ad[] = "ilk c programim";
    bosluk_degistir(ad);
    printf("%s\\n", ad);
    return 0;
}`,c:"ilk_c_programim",d:[[3,14,"!=","<","ilk c programim"],[3,14,"!=","<=","ilk c programim"],[3,14,"!=","==","ilk c programim"],[4,15,"==","<","ilk c programim"],[4,15,"==",">","___ _ _________"],[4,15,"==",">=","_______________"],[4,15,"==","!=","___ _ _________"]],y:[]}],c7:[{k:`#include <stdio.h>

int *bul(int *d, int n, int hedef) {
    for (int i = 0; i < n; i++) {
        if (d[i] == hedef) return &d[i];
    }
    return NULL;
}

int main(void) {
    int d[] = {4, 8, 15};
    int *p = bul(d, 3, 8);
    if (p != NULL) printf("bulundu: %d\\n", *p);
    if (bul(d, 3, 99) == NULL) printf("99 yok\\n");
    return 0;
}`,c:`bulundu: 8
99 yok`,d:[[3,22,"<",">","99 yok"],[3,22,"<",">=","99 yok"],[3,22,"<","==","99 yok"],[4,17,"==","<","bulundu: 4"],[4,17,"==","<=","bulundu: 4"],[4,17,"==",">",`bulundu: 15
99 yok`],[4,17,"==","!=","bulundu: 4"],[12,10,"!=","==","99 yok"],[13,22,"==","!=","bulundu: 8"],[3,17,"0","2","99 yok"]],y:[["bulundu: 8 99 yok","`\\n` alt satıra geçirir. Sonuçlar yan yana değil, alt alta yazılır."]]},{k:`#include <stdio.h>

void bol(int a, int b, int *bolum, int *kalan) {
    *bolum = a / b;
    *kalan = a % b;
}

int main(void) {
    int q, r;
    bol(17, 5, &q, &r);
    printf("%d kalan %d\\n", q, r);
    return 0;
}`,c:"3 kalan 2",d:[[9,8,"17","18","3 kalan 3"],[9,8,"17","16","3 kalan 1"],[9,8,"17","19","3 kalan 4"],[9,8,"17","34","6 kalan 4"],[9,12,"5","6","2 kalan 5"],[9,12,"5","4","4 kalan 1"],[9,12,"5","7","2 kalan 3"],[9,12,"5","10","1 kalan 7"]],y:[]}],c8:[{k:`#include <stdio.h>

typedef struct {
    char ad[32];
    int yas;
} Ogrenci;

void dogum_gunu(Ogrenci *o) {
    o->yas = o->yas + 1;
}

int main(void) {
    Ogrenci e = {"Ece", 20};
    dogum_gunu(&e);
    printf("%s artik %d yasinda\\n", e.ad, e.yas);
    return 0;
}`,c:"Ece artik 21 yasinda",d:[[8,20,"+","-","Ece artik 19 yasinda"],[8,20,"+","*","Ece artik 20 yasinda"],[8,20,"+","/","Ece artik 20 yasinda"],[8,20,"+","%","Ece artik 0 yasinda"],[8,22,"1","2","Ece artik 22 yasinda"],[8,22,"1","0","Ece artik 20 yasinda"],[8,22,"1","3","Ece artik 23 yasinda"]],y:[]},{k:`#include <stdio.h>

typedef struct {
    char baslik[16];
    int sayfa;
} Kitap;

Kitap kitap_olustur(const char *baslik, int sayfa) {
    Kitap k;
    snprintf(k.baslik, sizeof k.baslik, "%s", baslik);
    k.sayfa = sayfa;
    return k;
}

int main(void) {
    Kitap k = kitap_olustur("Cok uzun bir kitap basligi", 320);
    printf("[%s] %d\\n", k.baslik, k.sayfa);
    return 0;
}`,c:"[Cok uzun bir ki] 320",d:[[3,16,"16","17","[Cok uzun bir kit] 320"],[3,16,"16","15","[Cok uzun bir k] 320"],[3,16,"16","18","[Cok uzun bir kita] 320"],[3,16,"16","32","[Cok uzun bir kitap basligi] 320"],[15,58,"320","321","[Cok uzun bir ki] 321"],[15,58,"320","319","[Cok uzun bir ki] 319"],[15,58,"320","322","[Cok uzun bir ki] 322"],[15,58,"320","640","[Cok uzun bir ki] 640"]],y:[]},{k:`#include <stdio.h>

typedef struct {
    const char *ad;
    int adet;
    double fiyat;
} Urun;

double stok_degeri(const Urun *u, int n) {
    double toplam = 0;
    for (int i = 0; i < n; i++) toplam += u[i].adet * u[i].fiyat;
    return toplam;
}

int main(void) {
    Urun u[] = {{"kalem", 10, 12.5}, {"defter", 4, 45.0}};
    printf("%.2f\\n", stok_degeri(u, 2));
    return 0;
}`,c:"305.00",d:[[10,22,"<",">","0.00"],[10,22,"<",">=","0.00"],[10,22,"<","==","0.00"],[10,52,"*","+","71.50"],[10,52,"*","-","-43.50"],[10,52,"*","/","0.89"],[10,17,"0","1","180.00"],[10,17,"0","2","0.00"],[16,14,"2","0","305"],[16,14,"2","1","305.0"],[16,14,"2","3","305.000"],[16,14,"2","4","305.0000"],[16,36,"2","1","125.00"]],y:[]}],c11:[{k:`#include <stdio.h>

enum { OKU = 1 << 0, YAZ = 1 << 1, CALISTIR = 1 << 2 };

int main(void) {
  unsigned izin = OKU;
  izin |= YAZ;
  printf("yazabilir mi: %d\\n", (izin & YAZ) != 0);
  izin &= ~YAZ;
  izin ^= CALISTIR;
  printf("izin = %u\\n", izin);
  return 0;
}`,c:`yazabilir mi: 1
izin = 5`,d:[[7,44,"!=","<",`yazabilir mi: 0
izin = 5`],[7,44,"!=","<=",`yazabilir mi: 0
izin = 5`],[7,44,"!=","==",`yazabilir mi: 0
izin = 5`],[2,13,"1","2",`yazabilir mi: 1
izin = 4`],[2,13,"1","0",`yazabilir mi: 1
izin = 4`],[2,18,"0","1",`yazabilir mi: 1
izin = 4`],[2,18,"0","2",`yazabilir mi: 1
izin = 0`],[2,27,"1","0",`yazabilir mi: 0
izin = 5`],[2,32,"1","0",`yazabilir mi: 1
izin = 4`],[2,46,"1","2",`yazabilir mi: 1
izin = 9`],[2,46,"1","0",`yazabilir mi: 1
izin = 1`],[2,46,"1","3",`yazabilir mi: 1
izin = 13`]],y:[["yazabilir mi: 1 izin = 5","`\\n` alt satıra geçirir. Sonuçlar yan yana değil, alt alta yazılır."]]},{k:`#include <stdio.h>
#include <stdbool.h>

bool tek_mi(unsigned x) {
    return (x & 1u) != 0;
}

int main(void) {
    printf("%d %d\\n", tek_mi(7), tek_mi(10));
    printf("%u\\n", 12u & (12u - 1u));
    return 0;
}`,c:`1 0
8`,d:[[4,20,"!=","<",`0 0
8`],[4,20,"!=","<=",`0 1
8`],[4,20,"!=",">=",`1 1
8`],[4,20,"!=","==",`0 1
8`],[9,30,"-","+",`1 0
12`],[9,30,"-","*",`1 0
12`],[9,30,"-","/",`1 0
12`],[9,30,"-","%",`1 0
0`],[4,23,"0","1",`0 1
8`],[4,23,"0","2",`1 1
8`],[8,29,"7","8",`0 0
8`],[8,29,"7","6",`0 0
8`],[8,29,"7","14",`0 0
8`],[8,40,"10","11",`1 1
8`],[8,40,"10","9",`1 1
8`]],y:[["1 0 8","`\\n` alt satıra geçirir. Sonuçlar yan yana değil, alt alta yazılır."]]},{k:`#include <stdio.h>

unsigned char yarim_takas(unsigned char b) {
    return (unsigned char)((b << 4) | (b >> 4));
}

int main(void) {
    printf("%02X %02X\\n", yarim_takas(0xAB), yarim_takas(0x0F));
    return 0;
}`,c:"BA F0",d:[[3,33,"4","5","6A E0"],[3,33,"4","3","5A 78"],[3,33,"4","6","CA C0"],[3,33,"4","8","0A 00"],[3,44,"4","5","B5 F0"],[3,44,"4","3","B5 F1"],[3,44,"4","6","B2 F0"],[3,44,"4","8","B0 F0"]],y:[]}],c12:[{k:`#include <stdio.h>

const char *oncelik_adi(int o) {
    const char *ad = "bilinmiyor";
    switch (o) {
        case 0: ad = "dusuk"; break;
        case 1: ad = "orta"; break;
        case 2: ad = "yuksek"; break;
    }
    return ad;
}

int main(void) {
    printf("%s %s %s\\n", oncelik_adi(0), oncelik_adi(2), oncelik_adi(7));
    return 0;
}`,c:"dusuk yuksek bilinmiyor",d:[[7,13,"2","3","dusuk bilinmiyor bilinmiyor"],[7,13,"2","4","dusuk bilinmiyor bilinmiyor"],[13,37,"0","1","orta yuksek bilinmiyor"],[13,37,"0","2","yuksek yuksek bilinmiyor"],[13,53,"2","3","dusuk bilinmiyor bilinmiyor"],[13,53,"2","1","dusuk orta bilinmiyor"],[13,53,"2","4","dusuk bilinmiyor bilinmiyor"]],y:[]}],c13:[{k:`#include <stdio.h>
#include <stdlib.h>

int artan(const void *a, const void *b) {
  int x = *(const int *)a, y = *(const int *)b;
  return (x > y) - (x < y);
}

int main(void) {
  int d[] = {42, 7, 19, 3};
  qsort(d, 4, sizeof d[0], artan);
  for (int i = 0; i < 4; i++) printf("%d ", d[i]);
  printf("\\n");
  return 0;
}`,c:"3 7 19 42",d:[[5,12,">","<","42 7 19 3"],[5,12,">","<=","42 7 19 3"],[5,12,">","==","42 7 19 3"],[5,22,"<",">","42 7 19 3"],[5,22,"<",">=","42 7 19 3"],[5,22,"<","!=","42 7 19 3"],[5,17,"-","+","3 19 7 42"],[5,17,"-","*","42 7 19 3"],[10,11,"4","3","7 19 42 3"]],y:[]},{k:`#include <stdio.h>
#include <stdbool.h>

bool cift_mi(int x) { return x % 2 == 0; }
bool negatif_mi(int x) { return x < 0; }

int say(const int *d, int n, bool (*kosul)(int)) {
    int adet = 0;
    for (int i = 0; i < n; i++) if (kosul(d[i])) adet++;
    return adet;
}

int main(void) {
    int d[] = {4, -3, 8, -6, 5};
    printf("%d %d\\n", say(d, 5, cift_mi), say(d, 5, negatif_mi));
    return 0;
}`,c:"3 2",d:[[3,35,"==","<","1 2"],[3,35,"==","<=","4 2"],[3,35,"==",">","1 2"],[3,35,"==",">=","4 2"],[3,35,"==","!=","2 2"],[3,31,"%","+","0 2"],[3,31,"%","-","0 2"],[3,31,"%","*","0 2"],[3,31,"%","/","0 2"],[4,34,"<",">","3 3"],[4,34,"<",">=","3 3"],[4,34,"<","==","3 0"],[4,34,"<","!=","3 5"],[8,22,"<",">","0 0"],[8,22,"<",">=","0 0"],[8,22,"<","==","0 0"]],y:[]},{k:`#include <stdio.h>
#include <stdlib.h>

int mutlaga_gore(const void *a, const void *b) {
    long x = *(const int *)a, y = *(const int *)b;
    if (x < 0) x = -x;
    if (y < 0) y = -y;
    return (x > y) - (x < y);
}

int main(void) {
    int d[] = {-9, 2, -1, 7};
    qsort(d, 4, sizeof d[0], mutlaga_gore);
    printf("%d %d %d %d\\n", d[0], d[1], d[2], d[3]);
    return 0;
}`,c:"-1 2 7 -9",d:[[5,10,"<",">","-9 2 -1 7"],[5,10,"<",">=","-9 2 -1 7"],[5,10,"<","==","-9 -1 2 7"],[5,10,"<","!=","2 -1 7 -9"],[6,10,"<",">","7 -1 2 -9"],[6,10,"<",">=","7 -1 2 -9"],[6,10,"<","!=","7 -1 2 -9"],[7,14,">","<","-9 2 -1 7"],[7,14,">","<=","-9 2 -1 7"],[7,14,">","==","-9 2 -1 7"],[7,24,"<",">","-9 2 -1 7"],[7,24,"<",">=","-9 2 -1 7"],[7,24,"<","!=","-9 2 -1 7"],[7,19,"-","+","7 -1 2 -9"],[7,19,"-","*","-9 2 -1 7"]],y:[]}],c14:[{k:`#include <stdio.h>

#define IKI_KATI(x) ((x) + (x))

int main(void) {
    printf("%d %d\\n", 3 * IKI_KATI(2), IKI_KATI(1 + 1));
    return 0;
}`,c:"12 4",d:[[2,25,"+","-","0 0"],[2,25,"+","/","3 1"],[2,25,"+","%","0 0"],[5,24,"*","+","7 4"],[5,24,"*","-","-1 4"],[5,24,"*","/","0 4"],[5,24,"*","%","3 4"],[5,50,"+","-","12 0"],[5,50,"+","*","12 2"],[5,50,"+","/","12 2"],[5,50,"+","%","12 0"],[5,22,"3","4","16 4"],[5,22,"3","2","8 4"],[5,22,"3","5","20 4"],[5,22,"3","6","24 4"],[5,35,"2","3","18 4"]],y:[]},{k:`#include <stdio.h>
#include <stddef.h>

#define SON_INDEKS(d) (sizeof(d) / sizeof((d)[0]) - 1)

int main(void) {
    int a[] = {4, 8, 15, 16, 23, 42};
    printf("%zu %d\\n", SON_INDEKS(a), a[SON_INDEKS(a)]);
    return 0;
}`,c:"5 42",d:[[3,50,"-","%","0 4"],[3,52,"1","2","4 23"],[3,52,"1","3","3 16"]],y:[]},{k:`#include <stdio.h>

#define MUTLAK(x) ((x) < 0 ? -(x) : (x))

static inline int mutlak_guvenli(int x) { return x < 0 ? -x : x; }

int main(void) {
    int i = -3;
    printf("%d %d\\n", MUTLAK(-5), MUTLAK(2 - 9));
    int m = mutlak_guvenli(i++);
    printf("%d %d\\n", m, i);
    return 0;
}`,c:`5 7
3 -2`,d:[[2,23,"<",">",`-5 -7
3 -2`],[2,23,"<",">=",`-5 -7
3 -2`],[2,23,"<","==",`-5 -7
3 -2`],[4,51,"<",">",`5 7
-3 -2`],[4,51,"<",">=",`5 7
-3 -2`],[4,51,"<","==",`5 7
-3 -2`],[8,43,"-","+",`5 11
3 -2`],[8,43,"-","*",`5 18
3 -2`],[8,43,"-","/",`5 0
3 -2`],[8,43,"-","%",`5 2
3 -2`],[8,30,"5","6",`6 7
3 -2`],[8,30,"5","4",`4 7
3 -2`],[8,30,"5","7",`7 7
3 -2`],[8,30,"5","10",`10 7
3 -2`]],y:[["5 7 3 -2","`\\n` alt satıra geçirir. Sonuçlar yan yana değil, alt alta yazılır."]]}],c17:[{k:`#include <stdio.h>

typedef struct Dal { int deger; struct Dal *sol, *sag; } Dal;

int yaprak_say(const Dal *kok) {
    if (kok == NULL) return 0;
    if (kok->sol == NULL && kok->sag == NULL) return 1;
    return yaprak_say(kok->sol) + yaprak_say(kok->sag);
}

int main(void) {
    Dal d1 = {1, NULL, NULL}, d4 = {4, NULL, NULL}, d8 = {8, NULL, NULL};
    Dal d3 = {3, &d1, &d4}, kok = {5, &d3, &d8};
    printf("%d\\n", yaprak_say(&kok));
    return 0;
}`,c:"3",d:[[5,12,"==","!=","0"],[6,17,"==","!=","0"],[6,37,"==","!=","0"],[7,32,"+","-","-1"],[7,32,"+","*","1"],[7,32,"+","/","1"],[7,32,"+","%","0"]],y:[]}],c18:[{k:`#include <stdio.h>
#include <stdbool.h>

#define KAP 3
typedef struct { int veri[KAP]; int adet; } Kutu;

bool kutu_ekle(Kutu *k, int x) {
    if (k->adet >= KAP) return false;
    k->veri[k->adet++] = x;
    return true;
}

int main(void) {
    Kutu k = {0};
    int kabul = 0;
    for (int i = 0; i < 5; i++) kabul += kutu_ekle(&k, i);
    printf("%d kabul, %d eleman\\n", kabul, k.adet);
    return 0;
}`,c:"3 kabul, 3 eleman",d:[[7,16,">=","<","0 kabul, 0 eleman"],[7,16,">=","<=","0 kabul, 0 eleman"],[7,16,">=","!=","0 kabul, 0 eleman"],[15,22,"<",">","0 kabul, 0 eleman"],[15,22,"<",">=","0 kabul, 0 eleman"],[15,22,"<","==","0 kabul, 0 eleman"],[3,12,"3","4","4 kabul, 4 eleman"],[3,12,"3","2","2 kabul, 2 eleman"],[3,12,"3","5","5 kabul, 5 eleman"],[3,12,"3","6","5 kabul, 5 eleman"]],y:[]}],c19:[{k:`#include <stdio.h>

int main(void) {
  int n = 3;
  int m[9];
  for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
      m[i * n + j] = i * 10 + j;
  printf("m[2][1] = %d\\n", m[2 * n + 1]);
  return 0;
}`,c:"m[2][1] = 21",d:[[5,20,"<",">","m[2][1] = 3"],[5,20,"<",">=","m[2][1] = 3"],[5,20,"<","==","m[2][1] = 3"],[6,22,"<",">","m[2][1] = 3"],[6,22,"<",">=","m[2][1] = 3"],[6,22,"<","==","m[2][1] = 3"],[7,10,"*","+","m[2][1] = 22"],[7,10,"*","/","m[2][1] = 3"],[7,10,"*","%","m[2][1] = 3"],[7,23,"*","+","m[2][1] = 13"],[7,23,"*","-","m[2][1] = -7"],[7,23,"*","/","m[2][1] = 1"],[7,23,"*","%","m[2][1] = 3"],[7,28,"+","-","m[2][1] = 19"],[7,28,"+","*","m[2][1] = 20"]],y:[]},{k:`#include <stdio.h>

void matris_vektor(const int *m, const int *v, int *sonuc, int n) {
    for (int i = 0; i < n; i++) {
        int t = 0;
        for (int j = 0; j < n; j++) t += m[i * n + j] * v[j];
        sonuc[i] = t;
    }
}

int main(void) {
    int m[] = {1, 2, 3, 4}, v[] = {5, 6}, s[2];
    matris_vektor(m, v, s, 2);
    printf("%d %d\\n", s[0], s[1]);
    return 0;
}`,c:"17 39",d:[[5,26,"<",">","0 0"],[5,26,"<",">=","0 0"],[5,26,"<","==","0 0"],[5,45,"*","/","17 17"],[5,45,"*","%","17 28"],[5,49,"+","*","11 23"],[5,54,"*","+","14 18"],[5,54,"*","-","-8 -4"],[5,54,"*","/","0 0"],[5,54,"*","%","3 7"]],y:[]},{k:`#include <stdio.h>

void ayna(int *m, int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n / 2; j++) {
            int t = m[i * n + j];
            m[i * n + j] = m[i * n + (n - 1 - j)];
            m[i * n + (n - 1 - j)] = t;
        }
    }
}

int main(void) {
    int m[] = {1, 2, 3, 4, 5, 6, 7, 8, 9};
    ayna(m, 3);
    printf("%d %d %d | %d %d %d\\n", m[0], m[1], m[2], m[3], m[4], m[5]);
    return 0;
}`,c:"3 2 1 | 6 5 4",d:[[3,22,"<",">","1 2 3 | 4 5 6"],[3,22,"<",">=","1 2 3 | 4 5 6"],[3,22,"<","==","1 2 3 | 4 5 6"],[4,26,"<",">","1 2 3 | 4 5 6"],[4,26,"<",">=","1 2 3 | 4 5 6"],[4,26,"<","==","1 2 3 | 4 5 6"],[5,24,"*","+","3 2 4 | 6 5 5"],[5,24,"*","/","3 2 1 | 6 5 3"],[5,24,"*","%","3 2 1 | 6 5 2"],[5,28,"+","*","3 2 1 | 6 5 3"],[6,16,"*","+","1 2 1 | 3 6 9"],[6,16,"*","/","9 2 1 | 4 5 4"],[6,16,"*","%","3 6 9 | 4 5 4"]],y:[]}],c20:[{k:`#include <stdio.h>
#include <ctype.h>

int main(void) {
  int c, harf = 0, rakam = 0;
  const char *girdi = "QUAGEN 2026, C ile.";
  for (const char *p = girdi; (c = (unsigned char)*p); p++) {
    if (isalpha(c)) harf++;
    else if (isdigit(c)) rakam++;
  }
  printf("%d harf, %d rakam\\n", harf, rakam);
  return 0;
}`,c:"10 harf, 4 rakam",d:[[4,16,"0","1","11 harf, 4 rakam"],[4,16,"0","2","12 harf, 4 rakam"],[4,27,"0","1","10 harf, 5 rakam"],[4,27,"0","2","10 harf, 6 rakam"]],y:[]}],p1:[{k:`const isim = "Elif";
let yas = 26;
console.log(yas);
yas = yas + 1;
console.log(yas);`,c:`26
27`,d:[[3,10,"+","-",`26
25`],[3,10,"+","*",`26
26`],[3,10,"+","/",`26
26`],[3,10,"+","%",`26
0`],[3,12,"1","2",`26
28`],[3,12,"1","0",`26
26`],[3,12,"1","3",`26
29`]],y:[["26 27","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`function sayiMi(deger) {
  return typeof deger === "number";
}
console.log(typeof 42, typeof "42");
console.log(sayiMi(42), sayiMi("42"));`,c:`number string
true false`,d:[[1,22,"===","<",`number string
false false`],[1,22,"===",">",`number string
false true`],[1,22,"===",">=",`number string
true true`],[1,22,"===","!==",`number string
false true`]],y:[[`number,string
true,false`,"`console.log` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."],["number string true false","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]}],p2:[{k:`console.log(5 === 5);
console.log(5 === "5");
console.log(5 == "5");
console.log(7 % 2);
console.log(8 % 2 === 0);`,c:`true
false
true
1
true`,d:[[0,14,"===","<",`false
false
true
1
true`],[0,14,"===",">",`false
false
true
1
true`],[0,14,"===","!==",`false
false
true
1
true`],[1,14,"===","<=",`true
true
true
1
true`],[1,14,"===",">=",`true
true
true
1
true`],[1,14,"===","!==",`true
true
true
1
true`],[2,14,"==","<",`true
false
false
1
true`],[2,14,"==",">",`true
false
false
1
true`],[2,14,"==","===",`true
false
false
1
true`],[3,14,"%","+",`true
false
true
9
true`],[3,14,"%","-",`true
false
true
5
true`],[3,14,"%","*",`true
false
true
14
true`],[3,14,"%","/",`true
false
true
3.5
true`],[4,18,"===","<",`true
false
true
1
false`],[4,18,"===",">",`true
false
true
1
false`],[4,18,"===","!==",`true
false
true
1
false`]],y:[["true false true 1 true","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`function biletFiyati(yas) {
  if (yas < 12) {
    return 50;
  } else if (yas >= 65) {
    return 60;
  }
  return 100;
}
console.log(biletFiyati(8));
console.log(biletFiyati(30));`,c:`50
100`,d:[[1,10,"<",">",`100
50`],[1,10,"<",">=",`100
50`],[1,10,"<","===",`100
100`],[1,10,"<","!==",`50
50`],[3,17,">=","<",`50
60`],[3,17,">=","<=",`50
60`],[3,17,">=","!==",`50
60`],[2,11,"50","51",`51
100`],[2,11,"50","49",`49
100`],[2,11,"50","52",`52
100`],[2,11,"50","100",`100
100`]],y:[["50 100","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`function uceBolunurMu(n) {
  return n % 3 === 0;
}
console.log(uceBolunurMu(9), uceBolunurMu(10));`,c:"true false",d:[[1,15,"===","<","false false"],[1,15,"===",">","false true"],[1,15,"===",">=","true true"],[1,15,"===","!==","false true"],[1,11,"%","+","false false"],[1,11,"%","-","false false"],[1,11,"%","*","false false"],[1,11,"%","/","false false"],[1,13,"3","4","false false"],[1,13,"3","2","false true"],[1,13,"3","5","false true"],[1,13,"3","6","false false"],[1,19,"0","1","false true"],[1,19,"0","2","false false"],[3,25,"9","10","false false"],[3,25,"9","8","false false"]],y:[["true,false","`console.log` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]},{k:`function havaDurumu(derece) {
  if (derece >= 30) return "sıcak";
  if (derece >= 15) return "ılık";
  if (derece >= 0) return "serin";
  return "soğuk";
}
console.log(havaDurumu(32), havaDurumu(18), havaDurumu(-4));`,c:"sıcak ılık soğuk",d:[[1,13,">=","<","ılık sıcak sıcak"],[1,13,">=","<=","ılık sıcak sıcak"],[1,13,">=","===","ılık ılık soğuk"],[1,13,">=","!==","sıcak sıcak sıcak"],[2,13,">=","<","sıcak serin ılık"],[2,13,">=","<=","sıcak serin ılık"],[2,13,">=","===","sıcak serin soğuk"],[2,13,">=","!==","sıcak ılık ılık"],[3,13,">=","<","sıcak ılık serin"],[3,13,">=","<=","sıcak ılık serin"],[3,13,">=","!==","sıcak ılık serin"],[1,16,"30","60","ılık ılık soğuk"],[2,16,"15","30","sıcak serin soğuk"]],y:[["sıcak,ılık,soğuk","`console.log` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]}],p3:[{k:`for (let i = 1; i <= 3; i++) {
  console.log("Tur", i);
}`,c:`Tur 1
Tur 2
Tur 3`,d:[[0,18,"<=","<",`Tur 1
Tur 2`],[0,18,"<=","!==",`Tur 1
Tur 2`],[0,13,"1","2",`Tur 2
Tur 3`],[0,13,"1","0",`Tur 0
Tur 1
Tur 2
Tur 3`],[0,13,"1","3","Tur 3"],[0,21,"3","4",`Tur 1
Tur 2
Tur 3
Tur 4`],[0,21,"3","2",`Tur 1
Tur 2`],[0,21,"3","5",`Tur 1
Tur 2
Tur 3
Tur 4
Tur 5`]],y:[[`Tur,1
Tur,2
Tur,3`,"`console.log` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."],["Tur 1 Tur 2 Tur 3","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`let toplam = 0;
for (let i = 1; i <= 5; i++) {
  toplam = toplam + i;
}
console.log(toplam);`,c:"15",d:[[1,18,"<=","<","10"],[1,18,"<=",">","0"],[1,18,"<=",">=","0"],[1,18,"<=","===","0"],[1,18,"<=","!==","10"],[2,18,"+","-","-15"],[2,18,"+","*","0"],[2,18,"+","/","0"],[2,18,"+","%","0"],[1,13,"1","2","14"],[1,13,"1","3","12"],[1,21,"5","6","21"],[1,21,"5","4","10"],[1,21,"5","7","28"],[1,21,"5","10","55"]],y:[]},{k:`let sonuc = 1;
for (let i = 1; i <= 5; i++) {
  sonuc = sonuc * i;
}
console.log(sonuc);`,c:"120",d:[[1,18,"<=","<","24"],[1,18,"<=",">","1"],[1,18,"<=",">=","1"],[1,18,"<=","===","1"],[1,18,"<=","!==","24"],[2,16,"*","+","16"],[2,16,"*","-","-14"],[2,16,"*","%","0"],[1,13,"1","0","0"],[1,13,"1","3","60"],[1,21,"5","6","720"],[1,21,"5","4","24"],[1,21,"5","7","5040"]],y:[]},{k:`let n = 4100;
let basamak = 0;
while (n > 0) {
  n = Math.floor(n / 10);
  basamak = basamak + 1;
}
console.log(basamak);`,c:"4",d:[[2,9,">","<","0"],[2,9,">","<=","0"],[2,9,">","===","0"],[3,19,"/","-","410"],[3,19,"/","%","1"],[4,20,"+","-","-4"],[4,20,"+","*","0"],[4,20,"+","/","0"],[4,20,"+","%","0"],[3,21,"10","20","3"],[4,22,"1","2","8"],[4,22,"1","0","0"],[4,22,"1","3","12"]],y:[]}],p4:[{k:`function topla(a, b) {
  return a + b;
}
const toplaOk = (a, b) => a + b;
console.log(topla(2, 3));
console.log(toplaOk(2, 3));`,c:`5
5`,d:[[1,11,"+","-",`-1
5`],[1,11,"+","*",`6
5`],[1,11,"+","%",`2
5`],[3,28,"+","-",`5
-1`],[3,28,"+","*",`5
6`],[3,28,"+","%",`5
2`],[4,18,"2","3",`6
5`],[4,18,"2","1",`4
5`],[4,18,"2","4",`7
5`],[4,21,"3","4",`6
5`],[4,21,"3","2",`4
5`],[4,21,"3","5",`7
5`],[4,21,"3","6",`8
5`],[5,20,"2","3",`5
6`],[5,20,"2","1",`5
4`],[5,20,"2","4",`5
7`]],y:[["5 5","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`const mutlak = (x) => {
  if (x < 0) {
    return -x;
  }
  return x;
};
console.log(mutlak(-7));
console.log(mutlak(4));`,c:`7
4`,d:[[1,8,"<",">",`-7
-4`],[1,8,"<",">=",`-7
-4`],[1,8,"<","===",`-7
4`],[1,8,"<","!==",`7
-4`],[6,20,"7","8",`8
4`],[6,20,"7","6",`6
4`],[6,20,"7","9",`9
4`],[6,20,"7","14",`14
4`],[7,19,"4","5",`7
5`],[7,19,"4","3",`7
3`],[7,19,"4","6",`7
6`],[7,19,"4","8",`7
8`]],y:[["7 4","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`const carpanYap = (k) => {
  return (x) => x * k;
};
const ikiKat = carpanYap(2);
const ucKat = carpanYap(3);
console.log(ikiKat(5));
console.log(ucKat(5));`,c:`10
15`,d:[[1,18,"*","+",`7
8`],[1,18,"*","-",`3
2`],[1,18,"*","%",`1
2`],[3,25,"2","3",`15
15`],[3,25,"2","1",`5
15`],[3,25,"2","4",`20
15`],[4,24,"3","4",`10
20`],[4,24,"3","2",`10
10`],[4,24,"3","5",`10
25`],[4,24,"3","6",`10
30`],[5,19,"5","6",`12
15`],[5,19,"5","4",`8
15`],[5,19,"5","7",`14
15`],[5,19,"5","10",`20
15`],[6,18,"5","6",`10
18`],[6,18,"5","4",`10
12`]],y:[["10 15","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`const ikiKati = (x) => x * 2;
console.log(ikiKati(21));`,c:"42",d:[[0,25,"*","+","23"],[0,25,"*","-","19"],[0,25,"*","/","10.5"],[0,25,"*","%","1"],[0,27,"2","3","63"],[0,27,"2","1","21"],[0,27,"2","4","84"],[1,20,"21","22","44"],[1,20,"21","20","40"],[1,20,"21","23","46"],[1,20,"21","42","84"]],y:[]}],p5:[{k:`const meyveler = ["elma", "armut", "kiraz"];
console.log(meyveler[0]);
console.log(meyveler[2]);
console.log(meyveler.length);`,c:`elma
kiraz
3`,d:[[1,21,"0","1",`armut
kiraz
3`],[1,21,"0","2",`kiraz
kiraz
3`],[2,21,"2","1",`elma
armut
3`]],y:[["elma kiraz 3","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`const liste = [10, 20];
liste.push(30);
console.log(liste);
const son = liste.pop();
console.log(son);
console.log(liste.length);`,c:`[10,20,30]
30
2`,d:[[1,11,"30","31",`[10,20,31]
31
2`],[1,11,"30","29",`[10,20,29]
29
2`],[1,11,"30","32",`[10,20,32]
32
2`],[1,11,"30","60",`[10,20,60]
60
2`]],y:[["[10,20,30] 30 2","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`const sayilar = [3, -1, 7, -4, 0];
let adet = 0;
for (const s of sayilar) {
  if (s > 0) {
    adet = adet + 1;
  }
}
console.log(adet);`,c:"2",d:[[3,8,">","<=","3"],[3,8,">",">=","3"],[3,8,">","===","1"],[3,8,">","!==","4"],[4,16,"+","-","-2"],[4,16,"+","*","0"],[4,16,"+","/","0"],[4,16,"+","%","0"],[4,18,"1","2","4"],[4,18,"1","0","0"],[4,18,"1","3","6"]],y:[]},{k:`const sayilar = [3, -1, 7, -4, 0];
const pozitifler = [];
for (const s of sayilar) {
  if (s > 0) {
    pozitifler.push(s);
  }
}
console.log(pozitifler);`,c:"[3,7]",d:[[3,8,">","<","[-1,-4]"],[3,8,">","<=","[-1,-4,0]"],[3,8,">",">=","[3,7,0]"],[3,8,">","===","[0]"],[3,8,">","!==","[3,-1,7,-4]"]],y:[]}],p6:[{k:`function frekans(metin) {
  const sayac = {};
  for (const h of metin) {
    sayac[h] = (sayac[h] || 0) + 1;
  }
  return sayac;
}
console.log(frekans("kayak"));`,c:'{"k":2,"a":2,"y":1}',d:[[3,31,"+","-",'{"k":-2,"a":-2,"y":-1}'],[3,31,"+","*",'{"k":0,"a":0,"y":0}'],[3,31,"+","/",'{"k":0,"a":0,"y":0}'],[3,31,"+","%",'{"k":0,"a":0,"y":0}'],[3,25,"||","&&",'{"k":null,"a":null,"y":null}'],[3,28,"0","1",'{"k":3,"a":3,"y":2}'],[3,28,"0","2",'{"k":4,"a":4,"y":3}'],[3,33,"1","2",'{"k":4,"a":4,"y":2}'],[3,33,"1","0",'{"k":0,"a":0,"y":0}'],[3,33,"1","3",'{"k":6,"a":6,"y":3}']],y:[]},{k:`const a = { puan: 10 };
const b = a;
const c = { ...a };
b.puan = 99;
console.log(a.puan, b.puan, c.puan);
const d = { ...a, puan: 0, seviye: 2 };
console.log(d);`,c:`99 99 10
{"puan":0,"seviye":2}`,d:[[0,18,"10","11",`99 99 11
{"puan":0,"seviye":2}`],[0,18,"10","9",`99 99 9
{"puan":0,"seviye":2}`],[0,18,"10","12",`99 99 12
{"puan":0,"seviye":2}`],[0,18,"10","20",`99 99 20
{"puan":0,"seviye":2}`],[3,9,"99","100",`100 100 10
{"puan":0,"seviye":2}`],[3,9,"99","98",`98 98 10
{"puan":0,"seviye":2}`],[3,9,"99","101",`101 101 10
{"puan":0,"seviye":2}`],[3,9,"99","198",`198 198 10
{"puan":0,"seviye":2}`],[5,24,"0","1",`99 99 10
{"puan":1,"seviye":2}`],[5,24,"0","2",`99 99 10
{"puan":2,"seviye":2}`],[5,35,"2","3",`99 99 10
{"puan":0,"seviye":3}`],[5,35,"2","1",`99 99 10
{"puan":0,"seviye":1}`],[5,35,"2","4",`99 99 10
{"puan":0,"seviye":4}`]],y:[[`99,99,10
{"puan":0,"seviye":2}`,"`console.log` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."],['99 99 10 {"puan":0,"seviye":2}',"Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`function urunOlustur(ad, fiyat) {
  return { ad, fiyat, stokta: true };
}
console.log(urunOlustur("kalem", 12));`,c:'{"ad":"kalem","fiyat":12,"stokta":true}',d:[[3,33,"12","13",'{"ad":"kalem","fiyat":13,"stokta":true}'],[3,33,"12","11",'{"ad":"kalem","fiyat":11,"stokta":true}'],[3,33,"12","14",'{"ad":"kalem","fiyat":14,"stokta":true}'],[3,33,"12","24",'{"ad":"kalem","fiyat":24,"stokta":true}']],y:[]},{k:`function degerToplam(nesne) {
  let toplam = 0;
  for (const deger of Object.values(nesne)) toplam += deger;
  return toplam;
}
console.log(Object.keys({ a: 1, b: 2 }));
console.log(degerToplam({ elma: 3, armut: 5 }));`,c:`["a","b"]
8`,d:[[6,32,"3","4",`["a","b"]
9`],[6,32,"3","2",`["a","b"]
7`],[6,32,"3","5",`["a","b"]
10`],[6,32,"3","6",`["a","b"]
11`],[6,42,"5","6",`["a","b"]
9`],[6,42,"5","4",`["a","b"]
7`],[6,42,"5","7",`["a","b"]
10`],[6,42,"5","10",`["a","b"]
13`]],y:[['["a","b"] 8',"Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]}],p7:[{k:`const sayilar = [1, 2, 3, 4];
const kareler = [];
for (const s of sayilar) {
  kareler.push(s * s);
}
console.log(kareler);
console.log(sayilar.map(s => s * s));`,c:`[1,4,9,16]
[1,4,9,16]`,d:[[3,17,"*","+",`[2,4,6,8]
[1,4,9,16]`],[3,17,"*","-",`[0,0,0,0]
[1,4,9,16]`],[3,17,"*","/",`[1,1,1,1]
[1,4,9,16]`],[3,17,"*","%",`[0,0,0,0]
[1,4,9,16]`],[6,31,"*","+",`[1,4,9,16]
[2,4,6,8]`],[6,31,"*","-",`[1,4,9,16]
[0,0,0,0]`],[6,31,"*","/",`[1,4,9,16]
[1,1,1,1]`],[6,31,"*","%",`[1,4,9,16]
[0,0,0,0]`]],y:[["[1,4,9,16] [1,4,9,16]","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`const kisiler = [
  { ad: "Ada", yas: 17 },
  { ad: "Can", yas: 22 },
  { ad: "Ece", yas: 30 }
];
const yetiskin = kisiler.filter(k => k.yas >= 18);
console.log(yetiskin.length);
console.log(yetiskin.map(k => k.ad));`,c:`2
["Can","Ece"]`,d:[[5,43,">=","<",`1
["Ada"]`],[5,43,">=","<=",`1
["Ada"]`],[5,43,">=","===",`0
[]`],[5,43,">=","!==",`3
["Ada","Can","Ece"]`],[1,20,"17","18",`3
["Ada","Can","Ece"]`],[1,20,"17","19",`3
["Ada","Can","Ece"]`],[1,20,"17","34",`3
["Ada","Can","Ece"]`],[5,46,"18","17",`3
["Ada","Can","Ece"]`],[5,46,"18","36",`0
[]`]],y:[['2 ["Can","Ece"]',"Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`const siparisler = [
  { urun: "kalem", tutar: 20, odendi: true },
  { urun: "defter", tutar: 45, odendi: false },
  { urun: "çanta", tutar: 300, odendi: true }
];
const odenen = siparisler
  .filter(s => s.odendi)
  .map(s => s.tutar)
  .reduce((acc, t) => acc + t, 0);
console.log(odenen);`,c:"320",d:[[8,26,"+","-","-320"],[8,26,"+","*","0"],[8,26,"+","/","0"],[8,26,"+","%","0"],[1,26,"20","21","321"],[1,26,"20","19","319"],[1,26,"20","22","322"],[1,26,"20","40","340"],[3,26,"300","301","321"],[3,26,"300","299","319"],[3,26,"300","302","322"],[3,26,"300","600","620"],[8,31,"0","1","321"],[8,31,"0","2","322"]],y:[]},{k:`function kdvli(fiyatlar) {
  return fiyatlar.map((f) => f * 1.2);
}
console.log(kdvli([10, 50, 100]));`,c:"[12,60,120]",d:[[1,31,"*","+","[11.2,51.2,101.2]"],[1,31,"*","-","[8.8,48.8,98.8]"],[3,19,"10","11","[13.2,60,120]"],[3,19,"10","20","[24,60,120]"],[3,23,"50","49","[12,58.8,120]"],[3,23,"50","52","[12,62.4,120]"],[3,23,"50","100","[12,120,120]"],[3,27,"100","99","[12,60,118.8]"],[3,27,"100","200","[12,60,240]"]],y:[]}],p8:[{k:`const s = "  Merhaba Dünya  ";
console.log("[" + s.trim() + "]");
console.log(s.trim().toLowerCase());
console.log(s.includes("Dünya"));
console.log(s.trim().length);
console.log(s.trim()[0], s.trim().at(-1));`,c:`[Merhaba Dünya]
merhaba dünya
true
13
M a`,d:[[5,21,"0","1",`[Merhaba Dünya]
merhaba dünya
true
13
e a`],[5,21,"0","2",`[Merhaba Dünya]
merhaba dünya
true
13
r a`],[5,38,"1","2",`[Merhaba Dünya]
merhaba dünya
true
13
M y`],[5,38,"1","0",`[Merhaba Dünya]
merhaba dünya
true
13
M M`],[5,38,"1","3",`[Merhaba Dünya]
merhaba dünya
true
13
M n`]],y:[[`[Merhaba Dünya]
merhaba dünya
true
13
M,a`,"`console.log` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."],["[Merhaba Dünya] merhaba dünya true 13 M a","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`const cumle = "bugün   hava çok güzel";
const kelimeler = cumle.split(/\\s+/);
console.log(kelimeler.length);
const basHarf = kelimeler.map(k => k[0].toUpperCase() + k.slice(1));
console.log(basHarf.join(" "));
console.log("kayak".split("").reverse().join(""));`,c:`4
Bugün Hava Çok Güzel
kayak`,d:[[3,37,"0","1",`4
Uugün Aava Ook Üüzel
kayak`],[3,37,"0","2",`4
Gugün Vava Kok Züzel
kayak`],[3,64,"1","2",`4
Bgün Hva Çk Gzel
kayak`],[3,64,"1","0",`4
Bbugün Hhava Ççok Ggüzel
kayak`],[3,64,"1","3",`4
Bün Ha Ç Gel
kayak`]],y:[["4 Bugün Hava Çok Güzel kayak","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]},{k:`function palindromMu(metin) {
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
console.log(palindromMu(""));`,c:`true
false
false
false`,d:[[4,19,"!==","<",`false
false
false
false`],[4,19,"!==","<=",`false
true
false
false`],[4,19,"!==","===",`false
true
false
false`],[4,32,"!==","<",`false
true
false
false`],[4,32,"!==","<=",`false
false
false
false`],[4,32,"!==",">",`true
true
false
false`],[4,32,"!==","===",`false
true
false
false`],[7,22,">","<",`false
false
false
false`],[7,22,">","<=",`false
false
false
true`],[7,22,">",">=",`true
false
false
true`],[7,22,">","===",`false
false
false
true`],[7,35,"===","<",`false
false
false
false`],[7,35,"===",">",`false
true
true
false`],[7,35,"===",">=",`true
true
true
false`],[7,35,"===","!==",`false
true
true
false`],[7,26,"&&","||",`true
true
true
true`]],y:[["true false false false","Her `console.log` yeni bir satıra yazar. Sonuçlar yan yana değil, alt alta çıkar."]]}],p9:[{k:`function guvenliBol(a, b) {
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
}`,c:`2.5
RangeError: Sıfıra bölünemez
TypeError: İki sayı gerekli`,d:[[1,15,"!==","<",`2.5
RangeError: Sıfıra bölünemez
3`],[1,15,"!==","<=",`TypeError: İki sayı gerekli
TypeError: İki sayı gerekli
3`],[1,15,"!==",">=",`TypeError: İki sayı gerekli
TypeError: İki sayı gerekli
TypeError: İki sayı gerekli`],[1,15,"!==","===",`TypeError: İki sayı gerekli
TypeError: İki sayı gerekli
3`],[1,40,"!==","<=",`TypeError: İki sayı gerekli
TypeError: İki sayı gerekli
TypeError: İki sayı gerekli`],[1,40,"!==",">=",`TypeError: İki sayı gerekli
TypeError: İki sayı gerekli
TypeError: İki sayı gerekli`],[1,40,"!==","===",`TypeError: İki sayı gerekli
TypeError: İki sayı gerekli
TypeError: İki sayı gerekli`],[1,28,"||","&&",`2.5
RangeError: Sıfıra bölünemez
3`],[4,8,"===","<",`2.5
null
TypeError: İki sayı gerekli`],[4,8,"===",">",`RangeError: Sıfıra bölünemez
null
TypeError: İki sayı gerekli`],[4,8,"===",">=",`RangeError: Sıfıra bölünemez
RangeError: Sıfıra bölünemez
TypeError: İki sayı gerekli`],[4,8,"===","!==",`RangeError: Sıfıra bölünemez
null
TypeError: İki sayı gerekli`],[7,11,"/","+",`14
RangeError: Sıfıra bölünemez
TypeError: İki sayı gerekli`],[7,11,"/","-",`6
RangeError: Sıfıra bölünemez
TypeError: İki sayı gerekli`],[7,11,"/","*",`40
RangeError: Sıfıra bölünemez
TypeError: İki sayı gerekli`],[7,11,"/","%",`2
RangeError: Sıfıra bölünemez
TypeError: İki sayı gerekli`]],y:[]}],p31:[{k:`function enBuyukIki(dizi) {
  let bir = -Infinity, iki = -Infinity;
  for (const x of dizi) {
    if (x > bir) { iki = bir; bir = x; }
    else if (x > iki) iki = x;
  }
  return [bir, iki];
}
console.log(enBuyukIki([4, 9, 2, 7]));`,c:"[9,7]",d:[[3,10,">","<","[null,9]"],[3,10,">","<=","[null,9]"],[3,10,">","===","[null,9]"],[3,10,">","!==","[7,2]"],[4,15,">","<","[9,2]"],[4,15,">","<=","[9,2]"],[4,15,">","===","[9,4]"],[8,24,"4","8","[9,8]"],[8,27,"9","10","[10,7]"],[8,27,"9","8","[8,7]"],[8,27,"9","11","[11,7]"],[8,27,"9","18","[18,7]"],[8,33,"7","8","[9,8]"],[8,33,"7","6","[9,6]"],[8,33,"7","9","[9,9]"],[8,33,"7","14","[14,9]"]],y:[]},{k:`function ortakVarMi(a, b) {
  const gorulen = new Set(a);
  for (const x of b) {
    if (gorulen.has(x)) return true;
  }
  return false;
}
console.log(ortakVarMi([1, 2, 3], [9, 3]), ortakVarMi([1], [2]));`,c:"true false",d:[[7,30,"3","4","false false"],[7,30,"3","2","false false"],[7,30,"3","5","false false"],[7,30,"3","6","false false"],[7,38,"3","4","false false"],[7,38,"3","5","false false"],[7,38,"3","6","false false"],[7,55,"1","2","true true"]],y:[["true,false","`console.log` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]}],p32:[{k:`function ilkTekrarEden(metin) {
  const gorulen = new Set();
  for (let i = 0; i < metin.length; i++) {
    if (gorulen.has(metin[i])) return i;
    gorulen.add(metin[i]);
  }
  return -1;
}
console.log(ilkTekrarEden("kodlama"), ilkTekrarEden("abc"));`,c:"6 -1",d:[[2,20,"<",">","-1 -1"],[2,20,"<",">=","-1 -1"],[2,20,"<","===","-1 -1"],[6,10,"1","2","6 -2"],[6,10,"1","0","6 0"],[6,10,"1","3","6 -3"]],y:[["6,-1","`console.log` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]}],p33:[{k:`function siraliIkiToplam(d, hedef) {
  let i = 0, j = d.length - 1;
  while (i < j) {
    const t = d[i] + d[j];
    if (t === hedef) return [i, j];
    if (t < hedef) i++;
    else j--;
  }
  return null;
}

console.log(siraliIkiToplam([1, 3, 4, 6, 9, 11], 13));`,c:"[2,4]",d:[[1,26,"-","%","null"],[2,11,"<",">","null"],[2,11,"<",">=","null"],[2,11,"<","===","null"],[3,19,"+","-","null"],[3,19,"+","*","null"],[3,19,"+","/","null"],[3,19,"+","%","null"],[4,10,"===","<","[0,5]"],[4,10,"===","<=","[0,5]"],[4,10,"===",">","[1,5]"],[4,10,"===",">=","[1,5]"],[4,10,"===","!==","[0,5]"],[5,10,"<",">","null"],[5,10,"<",">=","null"],[5,10,"<","===","null"]],y:[]},{k:`function farkIkili(dizi, hedef) {
  let i = 0, j = 1;
  while (j < dizi.length) {
    const fark = dizi[j] - dizi[i];
    if (i !== j && fark === hedef) return [i, j];
    if (fark < hedef) j++;
    else i++;
    if (i === j) j++;
  }
  return null;
}
console.log(farkIkili([1, 3, 6, 10, 15], 4));`,c:"[2,3]",d:[[2,11,"<",">","null"],[2,11,"<",">=","null"],[2,11,"<","===","null"],[3,25,"-","+","[0,1]"],[3,25,"-","*","null"],[3,25,"-","/","null"],[3,25,"-","%","null"],[4,10,"!==",">","null"],[4,10,"!==",">=","null"],[4,10,"!==","===","null"],[4,24,"===","<","[0,1]"],[4,24,"===","<=","[0,1]"],[4,24,"===",">","[0,2]"],[4,24,"===",">=","[0,2]"],[4,24,"===","!==","[0,1]"],[4,16,"&&","||","[0,1]"]],y:[]},{k:`function kesisim(a, b) {
  const sonuc = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { sonuc.push(a[i]); i++; j++; }
    else if (a[i] < b[j]) i++;
    else j++;
  }
  return sonuc;
}
console.log(kesisim([1, 3, 5, 7], [3, 4, 5, 8]));`,c:"[3,5]",d:[[3,11,"<",">","[]"],[3,11,"<",">=","[]"],[3,11,"<","===","[]"],[3,27,"<",">","[]"],[3,27,"<",">=","[]"],[3,27,"<","===","[]"],[4,13,"===","<","[1,3,5]"],[4,13,"===","<=","[1,3,5,7]"],[4,13,"===",">","[5,7]"],[4,13,"===",">=","[3,5,7]"],[4,13,"===","!==","[1,3,5]"],[5,18,"<",">","[]"],[5,18,"<",">=","[]"],[5,18,"<","===","[]"],[5,18,"<","!==","[3]"],[2,10,"0","2","[5]"]],y:[]},{k:`function enYakinToplam(dizi, hedef) {
  let i = 0, j = dizi.length - 1, en = Infinity;
  while (i < j) {
    const t = dizi[i] + dizi[j];
    if (Math.abs(t - hedef) < Math.abs(en - hedef)) en = t;
    if (t < hedef) i++;
    else j--;
  }
  return en;
}
console.log(enYakinToplam([1, 4, 7, 12], 10));`,c:"11",d:[[1,29,"-","%","null"],[2,11,"<",">","null"],[2,11,"<",">=","null"],[2,11,"<","===","null"],[3,22,"+","-","-5"],[3,22,"+","*","12"],[3,22,"+","%","7"],[4,28,"<",">","null"],[4,28,"<",">=","null"],[4,28,"<","===","null"],[4,19,"-","+","13"],[4,19,"-","*","13"],[4,42,"-","%","null"]],y:[]}],p34:[{k:`function minPencere(dizi, k) {
  if (k > dizi.length) return null;
  let toplam = 0;
  for (let i = 0; i < k; i++) toplam += dizi[i];
  let en = toplam;
  for (let i = k; i < dizi.length; i++) {
    toplam += dizi[i] - dizi[i - k];
    en = Math.min(en, toplam);
  }
  return en;
}
console.log(minPencere([4, 2, 1, 7, 8, 1], 3));`,c:"7",d:[[1,8,">","<","null"],[1,8,">","<=","null"],[1,8,">","!==","null"],[3,20,"<","<=","14"],[3,20,"<",">","0"],[3,20,"<",">=","0"],[3,20,"<","===","0"],[3,15,"0","1","3"],[3,15,"0","2","1"]],y:[]},{k:`function enUzunAltDizi(hedef, dizi) {
  let sol = 0, toplam = 0, en = 0;
  for (let sag = 0; sag < dizi.length; sag++) {
    toplam += dizi[sag];
    while (toplam > hedef) toplam -= dizi[sol++];
    en = Math.max(en, sag - sol + 1);
  }
  return en;
}
console.log(enUzunAltDizi(7, [2, 1, 5, 1, 3]));`,c:"3",d:[[2,24,"<",">","0"],[2,24,"<",">=","0"],[2,24,"<","===","0"],[4,18,">","<","0"],[4,18,">","<=","0"],[4,18,">",">=","2"],[4,18,">","===","5"],[5,26,"-","+","8"],[5,26,"-","*","13"],[5,32,"+","-","1"],[5,32,"+","*","2"],[5,32,"+","/","2"],[5,32,"+","%","4"],[1,12,"0","1","2"],[1,12,"0","2","2"],[1,24,"0","1","2"]],y:[]}],p36:[{k:`function derinToplam(dizi) {
  let toplam = 0;
  for (const x of dizi) {
    if (Array.isArray(x)) toplam += derinToplam(x);
    else toplam += x;
  }
  return toplam;
}
console.log(derinToplam([1, [2, [3, [4]]], 5]));`,c:"15",d:[[8,25,"1","2","16"],[8,25,"1","0","14"],[8,25,"1","3","17"],[8,29,"2","3","16"],[8,29,"2","1","14"],[8,29,"2","4","17"],[8,33,"3","4","16"],[8,33,"3","2","14"],[8,33,"3","5","17"],[8,33,"3","6","18"],[8,37,"4","5","16"],[8,37,"4","3","14"],[8,37,"4","6","17"],[8,37,"4","8","19"],[8,43,"5","6","16"],[8,43,"5","4","14"]],y:[]}],p37:[{k:`function varMi(dizi, hedef) {
  let sol = 0, sag = dizi.length - 1;
  while (sol <= sag) {
    const orta = Math.floor((sol + sag) / 2);
    if (dizi[orta] === hedef) return true;
    if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
  }
  return false;
}
console.log(varMi([1, 4, 7, 9, 12], 9), varMi([1, 4, 7], 5));`,c:"true false",d:[[1,33,"-","%","false false"],[2,13,"<=",">","false false"],[2,13,"<=",">=","false false"],[2,13,"<=","===","false false"],[3,33,"+","-","false false"],[4,19,"===","<","true true"],[4,19,"===","<=","true true"],[4,19,"===",">","false true"],[4,19,"===",">=","true true"],[4,19,"===","!==","true true"],[5,19,"<",">","false false"],[5,19,"<",">=","false false"],[5,19,"<","===","false false"]],y:[["true,false","`console.log` içindeki virgül değerleri ayırır, ekrana yazılmaz. Ekranda aralarına birer boşluk konur."]]},{k:`function sonKonum(dizi, hedef) {
  let sol = 0, sag = dizi.length - 1, cevap = -1;
  while (sol <= sag) {
    const orta = Math.floor((sol + sag) / 2);
    if (dizi[orta] === hedef) { cevap = orta; sol = orta + 1; }
    else if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
  }
  return cevap;
}
console.log(sonKonum([1, 2, 2, 2, 5], 2));`,c:"3",d:[[1,33,"-","%","-1"],[2,13,"<=",">","-1"],[2,13,"<=",">=","-1"],[2,13,"<=","===","-1"],[3,33,"+","-","-1"],[4,19,"===","<","0"],[4,19,"===",">","-1"],[4,19,"===",">=","4"],[4,19,"===","!==","0"]],y:[]},{k:`function tamBolum(a, b) {
  let sol = 0, sag = a, cevap = 0;
  while (sol <= sag) {
    const orta = Math.floor((sol + sag) / 2);
    if (orta * b <= a) { cevap = orta; sol = orta + 1; }
    else sag = orta - 1;
  }
  return cevap;
}
console.log(tamBolum(47, 5));`,c:"9",d:[[2,13,"<=",">","0"],[2,13,"<=",">=","0"],[2,13,"<=","===","0"],[4,17,"<=",">","47"],[4,17,"<=",">=","47"],[4,17,"<=","===","0"],[4,17,"<=","!==","47"],[4,13,"*","+","42"],[4,13,"*","-","47"],[4,13,"*","/","47"],[4,13,"*","%","47"]],y:[]}],p38:[{k:`function azalanSirala(dizi) {
  const d = [...dizi];
  for (let i = 0; i < d.length; i++) {
    let en = i;
    for (let j = i + 1; j < d.length; j++) if (d[j] > d[en]) en = j;
    [d[i], d[en]] = [d[en], d[i]];
  }
  return d;
}
console.log(azalanSirala([3, 9, 1, 7]));`,c:"[9,7,3,1]",d:[[2,20,"<",">","[3,9,1,7]"],[2,20,"<",">=","[3,9,1,7]"],[2,20,"<","===","[3,9,1,7]"],[4,26,"<",">","[3,9,1,7]"],[4,26,"<","===","[3,9,1,7]"],[4,52,">","<","[1,3,7,9]"],[4,52,">","<=","[1,3,7,9]"],[4,52,">","===","[3,9,1,7]"],[4,52,">","!==","[7,3,9,1]"],[4,19,"+","-","[3,1,7,9]"],[4,19,"+","%","[3,1,7,9]"],[2,15,"0","1","[3,9,7,1]"],[2,15,"0","2","[3,9,7,1]"],[4,21,"1","2","[7,9,1,3]"],[4,21,"1","3","[7,9,1,3]"]],y:[]},{k:`function enUzunK(kelimeler, k) {
  return [...kelimeler]
    .sort((a, b) => b.length - a.length || a.localeCompare(b))
    .slice(0, k);
}
console.log(enUzunK(["kod", "algoritma", "veri", "test"], 2));`,c:'["algoritma","test"]',d:[[2,29,"-","+",'["kod","algoritma"]'],[2,29,"-","*",'["kod","algoritma"]'],[2,29,"-","/",'["kod","algoritma"]'],[2,29,"-","%",'["kod","algoritma"]'],[2,40,"||","&&",'["algoritma","kod"]'],[3,11,"0","1",'["test"]'],[3,11,"0","2","[]"],[5,58,"2","3",'["algoritma","test","veri"]'],[5,58,"2","1",'["algoritma"]'],[5,58,"2","4",'["algoritma","test","veri","kod"]']],y:[]}],p39:[{k:`const liste = { deger: 1, sonraki: { deger: 3, sonraki: null } };

function araya(oncekiDugum, deger) {
  const yeni = { deger, sonraki: oncekiDugum.sonraki };
  oncekiDugum.sonraki = yeni;
}

araya(liste, 2);

const degerler = [];
for (let d = liste; d; d = d.sonraki) degerler.push(d.deger);
console.log(degerler);`,c:"[1,2,3]",d:[[0,23,"1","2","[2,2,3]"],[0,23,"1","0","[0,2,3]"],[0,23,"1","3","[3,2,3]"],[0,44,"3","4","[1,2,4]"],[0,44,"3","2","[1,2,2]"],[0,44,"3","5","[1,2,5]"],[0,44,"3","6","[1,2,6]"],[7,13,"2","3","[1,3,3]"],[7,13,"2","1","[1,1,3]"],[7,13,"2","4","[1,4,3]"]],y:[]}],p44:[{k:`-- kurslar: ad | fiyat
-- Python | 200
-- C | 150
-- SQL | 100
-- React | 250
SELECT ad
FROM kurslar
WHERE fiyat >= 150
ORDER BY fiyat DESC
LIMIT 2;`,c:`React
Python`,d:[[7,12,">=","<","SQL"],[7,12,">=","<=",`C
SQL`],[7,12,">=","=","C"],[8,15,"DESC","ASC",`C
Python`],[9,6,"2","1","React"],[9,6,"2","3",`React
Python
C`],[9,6,"2","4",`React
Python
C`]],y:[]},{k:`-- ogrenciler: ad | sehir | yas
-- Ece | Bursa | 24
-- Can | Ankara | 31
-- Deniz | Bursa | 19
-- Mert | Rize | 22
SELECT ad
FROM ogrenciler
WHERE sehir = 'Bursa' AND yas > 20
ORDER BY yas ASC;`,c:"Ece",d:[[7,12,"=","<>",`Mert
Can`],[7,30,">","<","Deniz"],[7,30,">","<=","Deniz"],[7,30,">","<>",`Deniz
Ece`],[7,22,"AND","OR",`Deniz
Mert
Ece
Can`]],y:[]},{k:`-- ogrenciler: ad | sehir | yas
-- Ece | Bursa | 24
-- Can | Ankara | 31
-- Deniz | Bursa | 19
-- Mert | Rize | 22
SELECT ad, yas
FROM ogrenciler
ORDER BY yas ASC
LIMIT 2;`,c:`Deniz | 19
Mert | 22`,d:[[7,13,"ASC","DESC",`Can | 31
Ece | 24`],[8,6,"2","1","Deniz | 19"],[8,6,"2","3",`Deniz | 19
Mert | 22
Ece | 24`],[8,6,"2","4",`Deniz | 19
Mert | 22
Ece | 24
Can | 31`]],y:[]},{k:`-- ogrenciler: ad | sehir | yas
-- Ece | Bursa | 24
-- Can | Ankara | 31
-- Deniz | Bursa | 19
-- Mert | Rize | 22
SELECT ad
FROM ogrenciler
WHERE yas < 22 OR sehir = 'Ankara'
ORDER BY yas DESC;`,c:`Can
Deniz`,d:[[7,10,"<","<=",`Can
Mert
Deniz`],[7,10,"<",">",`Can
Ece`],[7,10,"<",">=",`Can
Ece
Mert`],[7,10,"<","=",`Can
Mert`],[7,10,"<","<>",`Can
Ece
Deniz`],[7,24,"=","<>",`Ece
Mert
Deniz`],[8,13,"DESC","ASC",`Deniz
Can`]],y:[]}],p45:[{k:`-- kurslar: kategori | fiyat
-- web | 200
-- web | 100
-- veri | 360
-- mobil | 50
SELECT kategori, COUNT(*)
FROM kurslar
GROUP BY kategori
HAVING COUNT(*) < 2
ORDER BY kategori ASC;`,c:`mobil | 1
veri | 1`,d:[[8,16,"<","<=",`mobil | 1
veri | 1
web | 2`],[8,16,"<",">=","web | 2"],[8,16,"<","=","web | 2"],[9,18,"ASC","DESC",`veri | 1
mobil | 1`]],y:[]},{k:`-- kurslar: kategori | fiyat
-- web | 200
-- web | 100
-- veri | 360
-- mobil | 50
SELECT AVG(fiyat)
FROM kurslar
WHERE fiyat >= 100;`,c:"220",d:[[5,7,"AVG","COUNT","3"],[5,7,"AVG","SUM","660"],[5,7,"AVG","MIN","100"],[5,7,"AVG","MAX","360"],[7,12,">=","<","50"],[7,12,">=","<=","75"],[7,12,">=",">","280"],[7,12,">=","=","100"],[7,12,">=","<>","203.33"]],y:[]},{k:`-- kurslar: kategori | fiyat
-- web | 200
-- web | 100
-- veri | 360
-- mobil | 50
SELECT kategori, SUM(fiyat)
FROM kurslar
GROUP BY kategori
ORDER BY SUM(fiyat) DESC
LIMIT 2;`,c:`veri | 360
web | 300`,d:[[5,17,"SUM","COUNT",`veri | 1
web | 2`],[5,17,"SUM","AVG",`veri | 360
web | 150`],[5,17,"SUM","MIN",`veri | 360
web | 100`],[5,17,"SUM","MAX",`veri | 360
web | 200`],[8,20,"DESC","ASC",`mobil | 50
web | 300`],[9,6,"2","1","veri | 360"],[9,6,"2","3",`veri | 360
web | 300
mobil | 50`],[9,6,"2","4",`veri | 360
web | 300
mobil | 50`]],y:[]},{k:`-- kurslar: kategori | fiyat
-- web | 200
-- web | 100
-- veri | 360
-- mobil | 50
SELECT kategori, MAX(fiyat)
FROM kurslar
WHERE fiyat > 50
GROUP BY kategori
ORDER BY kategori DESC;`,c:`web | 200
veri | 360`,d:[[5,17,"MAX","COUNT",`web | 2
veri | 1`],[5,17,"MAX","SUM",`web | 300
veri | 360`],[5,17,"MAX","AVG",`web | 150
veri | 360`],[5,17,"MAX","MIN",`web | 100
veri | 360`],[7,12,">","<=","mobil | 50"],[7,12,">",">=",`web | 200
veri | 360
mobil | 50`],[7,12,">","=","mobil | 50"],[9,18,"DESC","ASC",`veri | 360
web | 200`]],y:[]}],p46:[{k:`-- ogrenciler: id | ad
-- 1 | Ece
-- 2 | Can
-- 3 | Mert
-- kayitlar: ogrenci_id | puan
-- 1 | 90
-- 1 | 70
-- 2 | 80
SELECT o.ad, k.puan
FROM ogrenciler o
LEFT JOIN kayitlar k ON k.ogrenci_id = o.id
ORDER BY o.id ASC, k.puan DESC;`,c:`Ece | 90
Ece | 70
Can | 80
Mert | NULL`,d:[[10,0,"LEFT JOIN","JOIN",`Ece | 90
Ece | 70
Can | 80`],[11,14,"ASC","DESC",`Mert | NULL
Can | 80
Ece | 90
Ece | 70`],[11,26,"DESC","ASC",`Ece | 70
Ece | 90
Can | 80
Mert | NULL`]],y:[]},{k:`-- ogrenciler: id | ad
-- 1 | Ece
-- 2 | Can
-- 3 | Mert
-- kayitlar: ogrenci_id | puan
-- 1 | 90
-- 1 | 70
-- 2 | 80
SELECT o.ad, k.puan
FROM kayitlar k
JOIN ogrenciler o ON o.id = k.ogrenci_id
WHERE k.puan >= 80
ORDER BY k.puan DESC;`,c:`Ece | 90
Can | 80`,d:[[11,13,">=","<","Ece | 70"],[11,13,">=","<=",`Can | 80
Ece | 70`],[11,13,">=",">","Ece | 90"],[11,13,">=","=","Can | 80"],[11,13,">=","<>",`Ece | 90
Ece | 70`],[12,16,"DESC","ASC",`Can | 80
Ece | 90`]],y:[]},{k:`-- ogrenciler: id | ad
-- 1 | Ece
-- 2 | Can
-- 3 | Mert
-- kayitlar: ogrenci_id | puan
-- 1 | 90
-- 1 | 70
-- 2 | 80
SELECT o.ad, COUNT(k.puan)
FROM ogrenciler o
LEFT JOIN kayitlar k ON k.ogrenci_id = o.id
GROUP BY o.id
ORDER BY o.id ASC;`,c:`Ece | 2
Can | 1
Mert | 0`,d:[[8,13,"COUNT","SUM",`Ece | 160
Can | 80
Mert | NULL`],[8,13,"COUNT","AVG",`Ece | 80
Can | 80
Mert | NULL`],[8,13,"COUNT","MIN",`Ece | 70
Can | 80
Mert | NULL`],[8,13,"COUNT","MAX",`Ece | 90
Can | 80
Mert | NULL`],[10,0,"LEFT JOIN","JOIN",`Ece | 2
Can | 1`],[12,14,"ASC","DESC",`Mert | 0
Can | 1
Ece | 2`]],y:[]},{k:`-- ogrenciler: id | ad
-- 1 | Ece
-- 2 | Can
-- 3 | Mert
-- kayitlar: ogrenci_id | puan
-- 1 | 90
-- 1 | 70
-- 2 | 80
SELECT o.ad, AVG(k.puan)
FROM ogrenciler o
JOIN kayitlar k ON k.ogrenci_id = o.id
GROUP BY o.id
ORDER BY o.id DESC;`,c:`Can | 80
Ece | 80`,d:[[8,13,"AVG","COUNT",`Can | 1
Ece | 2`],[8,13,"AVG","SUM",`Can | 80
Ece | 160`],[8,13,"AVG","MIN",`Can | 80
Ece | 70`],[8,13,"AVG","MAX",`Can | 80
Ece | 90`],[10,0,"JOIN","LEFT JOIN",`Mert | NULL
Can | 80
Ece | 80`],[12,14,"DESC","ASC",`Ece | 80
Can | 80`]],y:[]}],p47:[{k:`-- kurslar: ad | fiyat
-- Python | 200
-- C | 150
-- SQL | 100
-- React | 250
UPDATE kurslar SET fiyat = fiyat - 50
WHERE fiyat > 150;
SELECT ad, fiyat
FROM kurslar
ORDER BY ad ASC;`,c:`C | 150
Python | 150
React | 200
SQL | 100`,d:[[5,33,"-","+",`C | 150
Python | 250
React | 300
SQL | 100`],[6,12,">","<",`C | 150
Python | 200
React | 250
SQL | 50`],[6,12,">","<=",`C | 100
Python | 200
React | 250
SQL | 50`],[6,12,">",">=",`C | 100
Python | 150
React | 200
SQL | 100`],[6,12,">","=",`C | 100
Python | 200
React | 250
SQL | 100`],[6,12,">","<>",`C | 150
Python | 150
React | 200
SQL | 50`],[9,12,"ASC","DESC",`SQL | 100
React | 200
Python | 150
C | 150`]],y:[]},{k:`-- kurslar: ad | fiyat
-- Python | 200
-- C | 150
-- SQL | 100
-- React | 250
DELETE FROM kurslar
WHERE fiyat < 150;
SELECT ad
FROM kurslar
ORDER BY fiyat DESC;`,c:`React
Python
C`,d:[[6,12,"<","<=",`React
Python`],[6,12,"<",">",`C
SQL`],[6,12,"<",">=","SQL"],[6,12,"<","=",`React
Python
SQL`],[6,12,"<","<>","C"],[9,15,"DESC","ASC",`C
Python
React`]],y:[]},{k:`-- kurslar: ad | fiyat
-- Python | 200
-- C | 150
-- SQL | 100
-- React | 250
UPDATE kurslar SET fiyat = 0
WHERE ad = 'SQL' OR fiyat >= 250;
SELECT COUNT(*)
FROM kurslar
WHERE fiyat > 0;`,c:"2",d:[[6,9,"=","<>","1"],[6,26,">=","<","1"],[6,26,">=","<=","0"],[6,26,">=",">","3"],[6,26,">=","<>","1"],[6,17,"OR","AND","4"],[9,12,">","<","0"],[9,12,">",">=","4"]],y:[]},{k:`-- kurslar: ad | fiyat
-- Python | 200
-- C | 150
-- SQL | 100
-- React | 250
BEGIN;
DELETE FROM kurslar;
ROLLBACK;
DELETE FROM kurslar
WHERE fiyat >= 200;
SELECT ad, fiyat
FROM kurslar
ORDER BY fiyat ASC;`,c:`SQL | 100
C | 150`,d:[[9,12,">=","<",`Python | 200
React | 250`],[9,12,">=","<=","React | 250"],[9,12,">=",">",`SQL | 100
C | 150
Python | 200`],[9,12,">=","=",`SQL | 100
C | 150
React | 250`],[9,12,">=","<>","Python | 200"],[12,15,"ASC","DESC",`C | 150
SQL | 100`]],y:[]}],p48:[{k:`-- Kurala uymayan satırlar atlanır (OR IGNORE)
CREATE TABLE odevler (
  baslik TEXT UNIQUE,
  zorluk INTEGER CHECK (zorluk <= 3)
);
INSERT OR IGNORE INTO odevler VALUES
  ('Dizi', 2), ('Metin', 3), ('Dizi', 1), ('Dosya', 5);
SELECT baslik, zorluk
FROM odevler
ORDER BY zorluk ASC;`,c:`Dizi | 2
Metin | 3`,d:[[3,31,"<=","<","Dizi | 2"],[3,31,"<=",">","Dosya | 5"],[3,31,"<=",">=",`Metin | 3
Dosya | 5`],[3,31,"<=","=","Metin | 3"],[3,31,"<=","<>",`Dizi | 2
Dosya | 5`],[9,16,"ASC","DESC",`Metin | 3
Dizi | 2`]],y:[]},{k:`-- Kurala uymayan satırlar atlanır (OR IGNORE)
CREATE TABLE notlar (
  ad TEXT NOT NULL,
  puan INTEGER CHECK (puan >= 0 AND puan <= 100)
);
INSERT OR IGNORE INTO notlar VALUES
  ('Ece', 90), (NULL, 70), ('Can', 120), ('Mert', 0);
SELECT ad, puan
FROM notlar
ORDER BY puan DESC;`,c:`Ece | 90
Mert | 0`,d:[[3,27,">=","<=","Mert | 0"],[3,27,">=",">","Ece | 90"],[3,27,">=","=","Mert | 0"],[3,27,">=","<>","Ece | 90"],[3,41,"<=",">","Can | 120"],[3,41,"<=",">=","Can | 120"],[3,41,"<=","<>",`Can | 120
Ece | 90
Mert | 0`],[3,32,"AND","OR",`Can | 120
Ece | 90
Mert | 0`],[9,14,"DESC","ASC",`Mert | 0
Ece | 90`]],y:[]}]},typeof module<"u"&&module.exports&&(module.exports=n.KD_DERS_CIKTI)})(typeof window<"u"?window:globalThis);
