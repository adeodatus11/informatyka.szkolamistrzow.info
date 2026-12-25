import {note, choice} from '../schema.js';
import {normalizeLessonReferences} from '../lesson-references.js';

const referencedLesson = {
 id:'98',grade:1,order:60,title:'Programowanie zamiany reprezentacji liczb między pozycyjnymi systemami liczbowymi',
 subtitle:'Skąd program graficzny wie, ile czerwieni jest w kolorze #C08040? Napiszesz konwerter, który zamienia zapis w obie strony.',
 topic:'Podstawa zmienia zapis, nie wartość.',icon:'code',tags:['Python','testy','własny program'],duration:45,
 curriculum:'I.1, I.3, II.1, II.2, I.2.a',
 format:{
  name:'Przewiduj → zmień → ułóż → napraw → napisz',
  student:'Najpierw sprawdzasz gotowe funkcje Pythona. Potem piszesz własny konwerter: jedną funkcję do odczytu liczby i drugą do jej zapisu.',
  teacher:'Rozpisz na tablicy obie drogi na małej liczbie: odczyt 110 przez mnożenie i dodawanie oraz zapis 6 przez dzielenie i reszty. Program robi dokładnie to samo. Przy długich funkcjach uczniowie idą krokami z komentarzy i po każdym sprawdzają testy. Obsługę błędów dodają na końcu.',
  grouping:'Samodzielnie przy komputerze. Możesz poprosić sąsiada o wyjaśnienie błędu, bez przejmowania klawiatury.',
  methods:[
   {name:'Przypominanie i powroty',url:'https://metodyka.covepolska.pl/metoda-przypominanie-i-powroty.html'},
   {name:'Modelowanie',url:'https://metodyka.covepolska.pl/metoda-modelowanie.html'},
   {name:'Ocenianie kształtujące i poprawa',url:'https://metodyka.covepolska.pl/metoda-ocenianie-ksztaltujace.html'}
  ]
 },
 objectives:['Odczytuję liczbę metodą mnożenia i dodawania.','Tworzę zapis z reszt dzielenia.','Sprawdzam zero, błędną cyfrę i podstawę.'],
 materials:['Komputer z przeglądarką; bez konta i instalacji Pythona.'],
 teacherGuide:{
  preparation:'Przed dzwonkiem otwórz etap 2, żeby przeglądarka pobrała Pythona. Klucz: przewidywanie 255, 1010, A. Odczyt: wynik = wynik * p + cyfra, a dla błędnych danych None. Układanka: reszta doklejana z lewej, wynik 1101. Naprawa: osobny warunek dla n równego 0. Zapis: cyfry[n % p] + wynik, potem n = n // p.',
  summary:'Uczeń odczytuje liczbę z zapisu o podstawie 2, 10 lub 16, układa zamianę na system dwójkowy, naprawia przypadek zera i pisze funkcję tworzącą zapis. Pytanie na wyjście: dlaczego reszty dokleja się z lewej strony? Najtrudniejsza jest obsługa błędnych danych. Uczeń, który skończy same testy z poprawnymi danymi, opanował już główny pomysł.'
 },
 sections:[
  {id:'start',label:'Start',title:'Ta sama liczba, trzy zapisy',grouping:'solo',
   intro:'Na poprzednich lekcjach zapisy liczb zamienialiśmy na kartce. Dziś zrobi to Twój program. Najpierw jedno krótkie przeliczenie.',
   reading:{title:'Wartość zostaje, zmienia się zapis',paragraphs:[
    'Dwanaście cukierków to dwanaście cukierków, niezależnie od zapisu. Dziesiętnie napiszesz 12, dwójkowo 1100, a szesnastkowo C.',
    'Podstawa systemu mówi, ile jest różnych cyfr i ile razy więcej jest warta każda następna pozycja w lewo. W dwójkowym jest to 2, w dziesiętnym 10, w szesnastkowym 16.'
   ]},
   ...note(2,'Zapisz na tablicy 12, 1100 i C obok siebie i zapytaj, która liczba jest największa. Krótka dyskusja, potem powtórka z hex bez notatek. Osobom z odpowiedzią 210 przypomnij o wadze lewej cyfry.','Która liczba jest największa: dziesiętne 12, dwójkowe 1100 czy szesnastkowe C?','Żadna, to ta sama wartość w trzech zapisach.','Sklejanie wartości cyfr: 2 i 10 daje „210”, bez mnożenia przez wagę.','Niech uczeń zapisze swój wiek w trzech systemach.'),
   activities:[
    choice('98-recall','Powtórka: ile to dziesiętnie, jeśli zapis szesnastkowy ma postać 2A?',['42','210','12'],[0],'Lewa cyfra ma wagę 16, więc 2 · 16 = 32. Cyfra A to 10. Razem 32 + 10 = 42.','Cyfra A ma wartość 10. Jaką wagę ma pozycja, na której stoi dwójka?')
   ]},
  {id:'model',label:'Przewiduj i zmień',title:'Odczytaj liczbę zapisaną w innym systemie',grouping:'solo',
   intro:'Python ma gotowe funkcje do zamiany. Przewidź ich wyniki. Potem uzupełnij własną funkcję, która odczyta zapis cyfra po cyfrze.',
   reading:{title:'Gotowa zamiana i ta sama zamiana krok po kroku',paragraphs:[
    'int może dostać drugi argument, czyli podstawę: int("1F", 16) oddaje 31. W drugą stronę działa format. format(5, "b") daje zapis dwójkowy 101, a format(31, "X") szesnastkowy 1F.',
    'Bez gotowej funkcji czytasz cyfry od lewej. Dotychczasowy wynik mnożysz przez podstawę i dodajesz kolejną cyfrę. Dla dwójkowego 110: 0 · 2 + 1 = 1, potem 1 · 2 + 1 = 3, na końcu 3 · 2 + 0 = 6.',
    'Wartość cyfry podpowie tekst cyfry = "0123456789ABCDEF". Zapis cyfry.find("C") daje 12, bo C ma w nim indeks 12. Gdy znaku nie ma, find oddaje -1.'
   ],example:{question:'Dlaczego 19 nie jest zapisem dwójkowym?',answer:'System o podstawie 2 ma tylko cyfry 0 i 1. Cyfra musi być mniejsza niż podstawa, a 9 nie jest mniejsze niż 2. Taki zapis program ma odrzucić, a nie przeliczyć.'}},
   ...note(10,'Rozpisz na tablicy odczyt 110 w trzech krokach i zostaw go do końca lekcji. Uczniowie najpierw robią pętlę i mnożenie, a trzy pierwsze testy robią się zielone. Dopiero potem dopisują warunki dla błędnych danych. Kto nie zdąży z None, wraca do tego po układance.','Skąd program ma wiedzieć, że w zapisie „2” o podstawie 2 jest błąd?','Wartość cyfry, czyli 2, nie jest mniejsza niż podstawa. Najwyższa cyfra dwójkowa to 1.','Dodawanie cyfry bez mnożenia wcześniejszego wyniku. Dla FF wychodzi wtedy 30 zamiast 255.','Sprawdź swoją funkcję na zapisie 1100100 o podstawie 2 i porównaj wynik z gotowym int.'),
   activities:[
    {type:'pythonLab',id:'98-predict',mode:'predict',points:2,title:'Co oddadzą gotowe funkcje?',
     prompt:'Policz wyniki na kartce i wpisz trzy linie, każdą osobno. Potem kliknij „Uruchom i porównaj”.',
     code:'print(int("FF", 16))\nprint(format(10, "b"))\nprint(format(10, "X"))\n',predictRows:3,
     explain:'Linia 1 czyta FF szesnastkowo: 15 · 16 + 15 = 255. Linia 2 zapisuje dziesiątkę dwójkowo: 8 + 2, czyli 1010. Linia 3 zapisuje ją szesnastkowo. Tam 10 ma własną cyfrę: A.'},
    {type:'pythonLab',id:'98-change',mode:'code',points:3,file:'98-change.py',title:'Odczytaj zapis o podstawie 2, 10 lub 16',
     prompt:'Funkcja dostaje zapis liczby jako tekst `s` i podstawę `p`. Ma oddać zwykłą liczbę dziesiętną. W trzech przypadkach ma oddać `None`: zapis jest pusty, podstawa to nie 2, 10 ani 16 albo któraś cyfra nie pasuje do systemu. Zacznij od kroków 2 i 4. Po każdym klikaj „Sprawdź”.',
     starter:'def odczyt(s, p):\n    cyfry = "0123456789ABCDEF"\n    wynik = 0\n    # 1. Zła podstawa albo pusty zapis: oddaj None\n    # 2. Weź po kolei każdy znak z s.upper()\n    # 3. Znajdź wartość znaku: cyfry.find(znak)\n    #    Gdy to -1 albo za dużo jak na podstawę p: oddaj None\n    # 4. Pomnóż wynik przez p i dodaj wartość znaku\n    return wynik\n',
     solution:'def odczyt(s, p):\n    cyfry = "0123456789ABCDEF"\n    wynik = 0\n    if p not in [2, 10, 16] or s == "":\n        return None\n    for znak in s.upper():\n        cyfra = cyfry.find(znak)\n        if cyfra < 0 or cyfra >= p:\n            return None\n        wynik = wynik * p + cyfra\n    return wynik\n',
     tests:[{call:'odczyt("FF", 16)',expected:'255',label:'Szesnastkowe FF'},{call:'odczyt("101", 2)',expected:'5',label:'Dwójkowe 101'},{call:'odczyt("25", 10)',expected:'25',label:'Dziesiętne 25'},{call:'odczyt("2", 2)',expected:'None',label:'Cyfra 2 nie istnieje w systemie dwójkowym'},{call:'odczyt("", 2)',expected:'None',label:'Pusty zapis'}],
     hints:['Zacznij od kroków 2 i 4, błędne dane zostaw na później. Pętla `for znak in s.upper():` bierze po jednym znaku.','W pętli zapisz `cyfra = cyfry.find(znak)`, a pod spodem `wynik = wynik * p + cyfra`. Trzy pierwsze testy powinny być zielone.','Między te dwie linie wstaw `if cyfra < 0 or cyfra >= p:` i pod nim `return None`. Przed pętlą to samo dla `if p not in [2, 10, 16] or s == "":`.']}
   ]},
  {id:'arrange',label:'Ułóż program',title:'Ułóż zamianę na zapis dwójkowy',grouping:'solo',
   intro:'Teraz droga powrotna: z liczby 13 robisz ciąg zer i jedynek. Złóż program z klocków i pilnuj, z której strony doklejasz cyfrę.',
   reading:{title:'Dziel i zbieraj reszty',paragraphs:[
    'Potrzebujesz dwóch działań. 17 // 5 daje 3, bo tyle razy piątka mieści się w siedemnastu. 17 % 5 daje 2, czyli resztę z tego dzielenia.',
    'Liczbę 6 dzielisz przez 2, aż zostanie zero. Wychodzi 3 reszta 0, potem 1 reszta 1, na końcu 0 reszta 1. Reszty czytasz od ostatniej do pierwszej: 110.',
    'str(1) zamienia liczbę na tekst. Dzięki temu znak + skleja cyfry, zamiast je dodawać.'
   ]},
   ...note(8,'Najpierw kartka: każdy dzieli 13 przez 2 i zapisuje reszty w słupku. Dopiero potem klocki. Osoby, które wybiorą pułapkę, dostaną 1011. Zapytaj, dlaczego to odwrócony zapis.','Która cyfra zapisu powstaje jako pierwsza: skrajna lewa czy skrajna prawa?','Skrajna prawa. Dlatego każdą następną trzeba dokleić z lewej strony.','Podzielenie liczby przed policzeniem reszty. Pierwsza cyfra przepada i zapis jest za krótki.','Zmień 13 na 14 i przewidź na kartce, które cyfry się zmienią.'),
   activities:[
    {type:'pythonLab',id:'98-par',mode:'parsons',points:3,title:'Układanka: 13 w systemie dwójkowym',
     prompt:'Ułóż program, który dla liczby 13 wypisze 1101. Strzałka → dodaje wcięcie. Dwie linie z doklejaniem różnią się kolejnością, a jedna z nich to pułapka. Potem kliknij „Sprawdź układankę”.',
     solution:'n = 13\nwynik = ""\nwhile n > 0:\n    wynik = str(n % 2) + wynik\n    n = n // 2\nprint(wynik)\n',
     tests:[{output:'1101',label:'13 zapisane dwójkowo'}],
     distractors:['    wynik = wynik + str(n % 2)'],
     hints:['Na górze stoją dane: liczba i pusty tekst na wynik. Pętla pracuje, dopóki z liczby coś zostało. Wypisanie jest za pętlą.','Pierwsza reszta to ostatnia cyfra zapisu, więc nowa cyfra ląduje przed dotychczasowym tekstem. Najpierw odczytaj resztę, potem podziel liczbę.']}
   ]},
  {id:'repair',label:'Napraw błąd',title:'Znajdź, gdzie zniknęło zero',grouping:'solo',
   intro:'Ten konwerter działa dla 8 i dla 13. Dla zera nie pokazuje nic. Znajdź przyczynę i popraw funkcję.',
   reading:{title:'Kiedy pętla nie rusza ani razu',paragraphs:[
    'while sprawdza warunek przed pierwszym obrotem. Jeśli odpowiedź od razu brzmi False, Python omija całe wnętrze pętli.',
    'Pusty tekst "" i tekst "0" to dwie różne rzeczy. Pierwszy nie ma żadnego znaku, drugi ma jeden. Człowiek, który pyta o zapis zera, chce zobaczyć ten drugi.'
   ]},
   ...note(10,'Poproś, żeby uczeń prześledził funkcję dla n równego 0 palcem, linia po linii. Zwykle sam zauważy, że pętla się nie wykonuje. Zostaw czas na to, żeby po poprawce sprawdził też pozostałe testy.','Dlaczego dla zera funkcja oddaje pusty tekst?','Warunek 0 > 0 jest fałszywy, więc pętla nie dokleja żadnej cyfry. Zostaje początkowe wynik = "".','Zmiana warunku na n >= 0. Zero podzielone przez 2 dalej jest zerem, więc pętla nigdy się nie kończy.','Zapytaj, co odda funkcja dla -3 i czy to dobra odpowiedź. To wstęp do ostatniego programu.'),
   activities:[
    {type:'pythonLab',id:'98-fix',mode:'code',points:3,file:'98-fix.py',title:'Napraw zero w zapisie dwójkowym',
     prompt:'Kliknij „Sprawdź” i porównaj, co funkcja oddaje dla zera, a co powinna. Popraw ją tak, żeby wszystkie trzy testy były zielone. Pętla dla 8 i 13 już działa, więc jej nie ruszaj.',
     starter:'def bity(n):\n    wynik = ""\n    while n > 0:\n        wynik = str(n % 2) + wynik\n        n = n // 2\n    return wynik\n',
     solution:'def bity(n):\n    if n == 0:\n        return "0"\n    wynik = ""\n    while n > 0:\n        wynik = str(n % 2) + wynik\n        n = n // 2\n    return wynik\n',
     tests:[{call:'bity(0)',expected:'"0"',label:'Zero'},{call:'bity(8)',expected:'"1000"',label:'Osiem'},{call:'bity(13)',expected:'"1101"',label:'Trzynaście'}],
     hints:['Wstaw 0 do warunku pętli. Ile razy wykona się jej wnętrze i co wtedy zostaje w zmiennej wynik?','Zero potrzebuje osobnej drogi. Obsłuż je warunkiem, zanim program dojdzie do pętli.','Na początku funkcji dopisz `if n == 0:`. Pod nim oddaj zero jako tekst, czyli w cudzysłowie.']}
   ]},
  {id:'project',label:'Napisz sam',title:'Napisz konwerter dla trzech systemów',grouping:'solo',
   intro:'Ostatni program zapisze dowolną liczbę dwójkowo, dziesiętnie albo szesnastkowo. Większość kroków masz już za sobą w układance i naprawie.',
   reading:{title:'Jeden przepis, różne podstawy',paragraphs:[
    'Do tej pory liczba była dzielona zawsze przez 2. Teraz podstawa jest parametrem p, więc ta sama pętla obsłuży każdy z trzech systemów.',
    'Kłopot robią reszty większe niż 9. Reszta 14 to w zapisie szesnastkowym jedna cyfra E, a nie 1 i 4. Pomaga tekst cyfry: znak pod indeksem 14 to właśnie E.'
   ]},
   ...note(11,'Uczniowie mają otwartą układankę i naprawę jako ściągę. Zachęć, by zaczęli od pętli, a warunki dla złych danych dodali na końcu. Przy cyfrach A do F pytaj, co oznacza indeks w tekście cyfry.','Co trzeba zmienić w funkcji bity, żeby działała też dla podstawy 16?','Dzielić przez p zamiast przez 2 i brać cyfrę z tekstu cyfry zamiast samej reszty.','Użycie str(n % p). Dla 255 i podstawy 16 powstaje wtedy 1515 zamiast FF.','Skopiuj nad swój kod funkcję odczyt z etapu 2. Dopisz print(zapis(odczyt("ff", 16), 2)) i zamień zapis szesnastkowy od razu na dwójkowy.'),
   activities:[
    {type:'pythonLab',id:'98-own',mode:'code',points:3,file:'98-own.py',title:'Zapisz liczbę w wybranym systemie',
     prompt:'Funkcja dostaje liczbę `n` i podstawę `p`, a oddaje zapis jako tekst. Dla liczby ujemnej i dla podstawy innej niż 2, 10 i 16 ma oddać `None`. Dla zera oddaje tekst `0`. Uzupełnij kroki z komentarzy, aż wszystkie sześć testów będzie zielonych.',
     starter:'def zapis(n, p):\n    cyfry = "0123456789ABCDEF"\n    # 1. Zła podstawa albo liczba ujemna: oddaj None\n    # 2. Zero: oddaj tekst "0"\n    # 3. Przygotuj pusty tekst na wynik\n    # 4. Dopóki n jest większe od zera:\n    #    doklej cyfrę z lewej strony i podziel n przez p\n    # 5. Za pętlą oddaj gotowy zapis\n',
     solution:'def zapis(n, p):\n    cyfry = "0123456789ABCDEF"\n    if p not in [2, 10, 16] or n < 0:\n        return None\n    if n == 0:\n        return "0"\n    wynik = ""\n    while n > 0:\n        wynik = cyfry[n % p] + wynik\n        n = n // p\n    return wynik\n',
     tests:[{call:'zapis(255, 16)',expected:'"FF"',label:'255 szesnastkowo'},{call:'zapis(5, 2)',expected:'"101"',label:'5 dwójkowo'},{call:'zapis(25, 10)',expected:'"25"',label:'25 dziesiętnie'},{call:'zapis(0, 16)',expected:'"0"',label:'Zero'},{call:'zapis(-1, 2)',expected:'None',label:'Liczba ujemna'},{call:'zapis(1, 3)',expected:'None',label:'Podstawa 3: nieobsługiwana'}],
     hints:['Otwórz etap „Napraw błąd” i przyjrzyj się pętli w funkcji `bity`. Które miejsca zależą od tego, że podstawa to 2?','Dziel przez `p`. Cyfrę weź z tekstu: `cyfry[n % p]`, żeby zamiast reszty 15 pojawiła się litera F.','W pętli: `wynik = cyfry[n % p] + wynik`, potem `n = n // p`. Nad pętlą `wynik = ""` oraz warunki: `if p not in [2, 10, 16] or n < 0:` i `if n == 0:`.']}
   ]},
  {id:'result',label:'Twój wynik',title:'Sprawdź wynik i przetestuj konwerter',grouping:'solo',
   intro:'Konwerter działa w obie strony. Zobacz punkty, zaznacz samoocenę i pokaż kartę nauczycielowi.',
   reading:{title:'Mnożenie w jedną stronę, dzielenie w drugą',paragraphs:[
    'Odczyt idzie od lewej: wynik razy podstawa plus cyfra. Zapis idzie od prawej: dzielisz przez podstawę i zbierasz reszty.',
    'Dobry konwerter sprawdzisz sam sobą. Zamień liczbę na zapis dwójkowy, odczytaj go z powrotem i porównaj z początkiem.'
   ]},
   ...note(4,'Poproś jedną osobę o wyjaśnienie odczytu, a drugą o wyjaśnienie zapisu, bez patrzenia w kod. Zapytaj też o test, który najdłużej był czerwony. Najczęściej będzie to zero albo zła podstawa.','Dlaczego reszty z dzielenia trzeba czytać od ostatniej do pierwszej?','Pierwsza reszta mówi o jednościach, czyli o skrajnej prawej cyfrze. Każda następna ma większą wagę.','Przekonanie, że zmiana systemu zmienia wartość liczby.','Zapytaj, co trzeba by zmienić w obu funkcjach, żeby obsługiwały system ósemkowy.'),
   activities:[
    {type:'resultCard',id:'result',title:'Konwerter systemów liczbowych',sources:['98-predict','98-change','98-par','98-fix','98-own'],badges:[
     {min:0,name:'Licznik na palcach',text:'Wróć do zamiany liczby 13 i zapisz reszty na kartce. Program robi dokładnie to samo.'},
     {min:0.5,name:'Tłumacz liczb',text:'Zamiana już działa. Dopisz jeszcze obsługę zera i błędnych danych.'},
     {min:0.85,name:'Twórca konwertera',text:'Dwójkowy, dziesiętny, szesnastkowy. Twój program czyta i zapisuje wszystkie trzy.'}
    ]}
   ]}
 ],
 exitTicket:'Powiedz własnymi słowami: jak z reszt z dzielenia powstaje zapis dwójkowy?'
};
export default normalizeLessonReferences(referencedLesson);
