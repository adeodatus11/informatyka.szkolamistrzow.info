import {note, choice} from '../schema.js';
import {normalizeLessonReferences} from '../lesson-references.js';

const referencedLesson = {
 id:'79',grade:1,order:51,title:'Definiowanie i stosowanie listy w języku Python',
 subtitle:'Dziesięć produktów do kupienia i dziesięć osobnych zmiennych? Wystarczy jedna lista.',
 topic:'Lista przechowuje wiele elementów.',icon:'code',tags:['Python','testy','własny program'],duration:45,
 curriculum:'I.1, I.3, II.1, II.2',
 format:{
  name:'Przewiduj → zmień → ułóż → napraw → napisz',
  student:'Pracujesz na ocenach i liście zakupów. Najpierw odczytujesz elementy, potem dopisujesz nowe, a na końcu sprawdzasz, czy czegoś nie brakuje.',
  teacher:'Narysuj na tablicy listę jako rząd szafek z numerami od zera i pokaż na niej odczyt, dopisanie i wycinek. Przy przewidywaniu poproś o wskazanie szafki, zanim ktoś poda wynik. Jeśli klasa myli numer z wartością, zróbcie jeszcze jeden przykład na tekstach zamiast na liczbach.',
  grouping:'Samodzielnie przy komputerze. Możesz poprosić sąsiada o wyjaśnienie błędu, bez przejmowania klawiatury.',
  methods:[
   {name:'Przypominanie i powroty',url:'https://metodyka.covepolska.pl/metoda-przypominanie-i-powroty.html'},
   {name:'Modelowanie',url:'https://metodyka.covepolska.pl/metoda-modelowanie.html'},
   {name:'Ocenianie kształtujące i poprawa',url:'https://metodyka.covepolska.pl/metoda-ocenianie-ksztaltujace.html'}
  ]
 },
 objectives:['Tworzę listę i dopisuję element.','Odczytuję indeks, długość i wycinek.','Sprawdzam obecność elementu przez in.'],
 materials:['Komputer z przeglądarką; bez konta i instalacji Pythona.'],
 teacherGuide:{
  preparation:'Przed dzwonkiem otwórz etap 2, żeby przeglądarka pobrała Pythona. Klucz: przewidywanie 4, 3, 6, [3, 4]. Zakupy: zakupy.append("chleb"). Średnia: suma podzielona przez liczbę ocen, wynik 4.0. Naprawa: indeks -1 zamiast len(lista). Własna funkcja: return produkt in lista.',
  summary:'Uczeń odczytuje elementy listy po indeksie, dopisuje produkt metodą append, układa program liczący średnią, naprawia indeks poza listą i pisze funkcję sprawdzającą listę zakupów. Pytanie na wyjście: jaki indeks ma ostatni element listy z 10 elementami? Następna lekcja: operacje na elementach listy.'
 },
 sections:[
  {id:'start',label:'Start',title:'Jedna nazwa na całą listę',grouping:'solo',
   intro:'W telefonie masz jedną listę zakupów, a nie osobną notatkę na każdy produkt. W Pythonie zrobisz tak samo. Najpierw krótka powtórka z funkcji.',
   reading:{title:'Dlaczego zmienne nie wystarczą',paragraphs:[
    'Trzy oceny zapiszesz w trzech zmiennych: pierwsza, druga, trzecia. Przy trzydziestu ocenach musisz wymyślić trzydzieści nazw, a program do średniej zajmie całą stronę.',
    'Lista trzyma wszystkie wartości pod jedną nazwą. Możesz do niej dopisywać kolejne, kiedy program już działa.'
   ]},
   ...note(2,'Zapytaj, kto robi listę zakupów w telefonie i co z nią robi: dopisuje, skreśla, sprawdza. To dokładnie operacje z tej i następnej lekcji. Powtórkę o wywołaniu funkcji każdy robi bez notatek.','Co byłoby kłopotem, gdyby każda ocena w dzienniku miała osobną nazwę zmiennej?','Trzeba by wymyślać nowe nazwy i zmieniać program po każdej nowej ocenie.','Uczeń myli wywołanie funkcji z jej definicją i wybiera linię z def.','Niech uczeń poda trzy przykłady list z aplikacji, których używa, np. lista odtwarzania.'),
   activities:[
    choice('79-recall','Powtórka: funkcja baner nie ma parametrów. Która linia ją uruchomi?',['baner','baner()','def baner():'],[1],'Funkcję uruchamia nazwa z nawiasem, także pustym. Linia z def tylko zapamiętuje przepis, a sama nazwa niczego nie wykonuje.','Przypomnij sobie program, w którym konsola była pusta. Co trzeba było dopisać pod funkcją?')
   ]},
  {id:'model',label:'Przewiduj i zmień',title:'Odczytaj oceny z listy i dopisz chleb',grouping:'solo',
   intro:'Przewidź, co Python odczyta z listy ocen. Potem dopisz brakujący produkt do listy zakupów.',
   reading:{title:'Lista jak rząd szafek',paragraphs:[
    'plecak = ["klucze", "telefon", "bilet"] to lista z trzema elementami. Każdy ma numer, czyli indeks, a liczenie zaczyna się od zera. plecak[0] to klucze, plecak[1] to telefon. Od końca liczysz z minusem: plecak[-1] to bilet.',
    'len(plecak) podaje liczbę elementów, czyli 3. Zapis plecak[0:2] to wycinek: bierze elementy od indeksu 0 i zatrzymuje się przed indeksem 2.',
    'plecak.append("woda") dopisuje element na końcu listy. append to metoda, czyli funkcja, którą piszesz po kropce i która działa na tej jednej liście.'
   ],example:{question:'Co wypisze print(plecak[1:3])?',answer:"['telefon', 'bilet']. To elementy o indeksach 1 i 2. Python wypisuje listę w nawiasie kwadratowym, ze spacją po każdym przecinku."}},
   ...note(10,'Narysuj cztery szafki z numerami od 0 do 3 i wpisz oceny po dopisaniu szóstki. Uczniowie wskazują szafkę dla każdej linii programu, potem wpisują przewidywanie. W drugim zadaniu nie dyktuj zapisu z kropką, odeślij do przykładu z plecakiem.','Dlaczego len(oceny) daje 4, choć w pierwszej linii są trzy oceny?','Druga linia dopisała jeszcze jedną. Program czyta się od góry, więc przy len lista ma już cztery elementy.','Liczenie od jedynki: oceny[0] uznane za coś, co nie istnieje, albo wycinek [0:2] z trzema elementami.','Dopisz dwa kolejne produkty i wypisz tylko dwa ostatnie, używając wycinka.'),
   activities:[
    {type:'pythonLab',id:'79-predict',mode:'predict',points:2,title:'Co odczyta Python?',
     prompt:'Program wypisze cztery linie. Wpisz każdą osobno, a potem kliknij „Uruchom i porównaj”. Uważaj na linię 2: po niej lista wygląda już inaczej.',
     code:'oceny = [3, 4, 5]\noceny.append(6)\nprint(len(oceny))\nprint(oceny[0])\nprint(oceny[-1])\nprint(oceny[0:2])\n',predictRows:4,
     explain:'Po linii 2 lista to `[3, 4, 5, 6]`, więc `len` daje 4. Indeks 0 to pierwsza ocena, czyli 3. Indeks -1 to ostatnia, czyli dopisane 6. Wycinek `[0:2]` bierze indeksy 0 i 1, dlatego widzisz `[3, 4]`.'},
    {type:'pythonLab',id:'79-change',mode:'code',points:3,file:'79-change.py',title:'Dopisz chleb do listy zakupów',
     prompt:'Na liście jest tylko mleko. W miejscu komentarza dopisz linię, która doda na koniec listy tekst `chleb`. Kliknij „Sprawdź” i zobacz, co jest na liście.',
     starter:'zakupy = ["mleko"]\n# dopisz chleb\n',
     solution:'zakupy = ["mleko"]\nzakupy.append("chleb")\n',
     tests:[{call:'zakupy',expected:'["mleko", "chleb"]',label:'Lista zakupów po zmianie'}],
     hints:['W przykładzie z plecakiem doszła woda. Jakiej metody tam użyto?','Najpierw nazwa listy, potem kropka i `append`. W nawiasie podaj produkt jako tekst, w cudzysłowie.','Dokończ linię: `zakupy.append(…)`. W komentarzu ze znakiem # Python niczego nie wykona, więc pisz bez #.']}
   ]},
  {id:'arrange',label:'Ułóż program',title:'Ułóż program liczący średnią',grouping:'solo',
   intro:'Masz oceny 3, 4 i 5. Złóż z klocków program, który policzy średnią. Ten sam program zadziała potem dla dowolnie długiej listy.',
   reading:{title:'Funkcje, które czytają całą listę',paragraphs:[
    'Python potrafi od razu dodać wszystkie liczby z listy. Dla czasy = [10, 20, 60] zapis sum(czasy) daje 90, a len(czasy) daje 3.',
    'Zmienna musi najpierw dostać wartość. Dopiero w następnych liniach można jej użyć w obliczeniu albo wypisać.'
   ]},
   ...note(8,'Poproś o policzenie średniej 3, 4 i 5 w pamięci, zanim ktoś ruszy klocki. Uczeń ma wtedy z czym porównać wynik programu. Pytaj o rolę każdej linii: dane, obliczenie, wypisanie.','Skąd program wie, przez ile dzielić?','Z len(oceny). Po dopisaniu kolejnej oceny wynik len sam się zmieni.','Wypisanie średniej przed jej obliczeniem. Python zgłasza wtedy, że nie zna nazwy srednia.','Zapytaj, dlaczego program wypisuje 4.0, a nie 4. Dzielenie znakiem / zawsze daje liczbę z kropką.'),
   activities:[
    {type:'pythonLab',id:'79-par',mode:'parsons',points:3,title:'Układanka: średnia ocen',
     prompt:'Ułóż program, który zapisze oceny, policzy średnią i ją wypisze. Jedna linia to pułapka z błędnym działaniem. Na końcu kliknij „Sprawdź układankę”.',
     solution:'oceny = [3, 4, 5]\nsrednia = sum(oceny) / len(oceny)\nprint(srednia)\n',
     tests:[{output:'4.0',label:'Średnia ocen 3, 4 i 5'}],
     distractors:['srednia = sum(oceny) * len(oceny)'],
     hints:['Ułóż linie w kolejności: dane, obliczenie, wypisanie. Która linia nie potrzebuje żadnej innej?','Suma ocen to 12, a ocen jest 3. Średnia nie może być większa niż najwyższa ocena. Które działanie wybierzesz?']}
   ]},
  {id:'repair',label:'Napraw błąd',title:'Odczytaj ostatni element bez błędu',grouping:'solo',
   intro:'Program chce odczytać ostatnią literę z listy, a Python przerywa pracę. Przeczytaj komunikat i popraw indeks.',
   reading:{title:'Szafka, której nie ma',paragraphs:[
    'W szatni stoi pięć szafek ponumerowanych od zera. Szafki z numerem 5 nikt nie znajdzie, chociaż szafek jest właśnie pięć. Jaki numer ma ostatnia?',
    'Gdy podasz indeks spoza listy, Python zatrzymuje program komunikatem IndexError: list index out of range. Po polsku: na liście nie ma elementu o takim numerze.'
   ]},
   ...note(10,'Niech każdy najpierw uruchomi program i odczyta polski opis błędu. Poproś o wypisanie na kartce indeksów liter A, B i C. Dopiero potem uczeń zmienia kod. Zostaw co najmniej siedem minut na próby.','Jaki indeks próbuje odczytać ten program i jakie indeksy istnieją?','Próbuje odczytać 3. Istnieją 0, 1 i 2, a od końca -1, -2 i -3.','Zmiana listy zamiast indeksu, np. dopisanie czwartego elementu, żeby błąd zniknął.','Zmień listę na pięć liter i sprawdź, która poprawka nadal działa, a która już nie.'),
   activities:[
    {type:'pythonLab',id:'79-fix',mode:'code',points:3,file:'79-fix.py',title:'Napraw indeks spoza listy',
     prompt:'Zmienna `ostatni` ma dostać ostatni element listy, czyli C. Kliknij „Uruchom” i przeczytaj komunikat. Zmień tylko to, co stoi w nawiasie kwadratowym w linii 2, i kliknij „Sprawdź”.',
     starter:'lista = ["A", "B", "C"]\nostatni = lista[len(lista)]\n',
     solution:'lista = ["A", "B", "C"]\nostatni = lista[-1]\n',
     tests:[{call:'ostatni',expected:'"C"',label:'Zmienna ostatni po uruchomieniu'}],
     hints:['Ile wynosi `len(lista)`? Wypisz indeksy liter A, B i C, licząc od zera, i sprawdź, czy ta liczba wśród nich jest.','Element można też policzyć od końca. Zajrzyj do przykładu z plecakiem i biletem.','Wpisz w nawiasie indeks z minusem: `lista[-…]`. Pierwszy od końca ma numer jeden.']}
   ]},
  {id:'project',label:'Napisz sam',title:'Napisz funkcję: czy to już na liście?',grouping:'solo',
   intro:'W sklepie sprawdzasz, czy sok jest na liście zakupów. Napisz funkcję, która odpowie za Ciebie: True albo False.',
   reading:{title:'Pytanie o element',paragraphs:[
    'Słowo in pyta, czy coś znajduje się na liście. Dla plecaka z kluczami, telefonem i biletem zapis "bilet" in plecak daje True, a "parasol" in plecak daje False.',
    'True i False to zwykłe wartości. Możesz je zapisać w zmiennej albo oddać z funkcji tak samo jak liczbę.'
   ]},
   ...note(11,'Uczeń pisze jedną linię, ale sam decyduje, co oddać. Pomagaj pytaniem o dane i wynik. Rozwiązanie z if i else też jest poprawne: pochwal je i zapytaj, czy da się krócej.','Co funkcja ma odpowiedzieć dla pustej listy zakupów?','False. Na pustej liście niczego nie ma, więc szukanego produktu też nie.','Odwrócona kolejność: lista in produkt. Python zgłasza wtedy błąd typu.','Sprawdź, co odda funkcja dla "Chleb" wielką literą, i zaproponuj, jak uniknąć tej pomyłki.'),
   activities:[
    {type:'pythonLab',id:'79-own',mode:'code',points:3,file:'79-own.py',title:'Sprawdź produkt na liście zakupów',
     prompt:'Funkcja dostaje listę i nazwę produktu. Ma oddać True, gdy produkt jest na liście, a False, gdy go nie ma. Usuń `pass` i napisz swoją linię. Trzy zielone testy kończą zadanie.',
     starter:'def jest_na_liscie(lista, produkt):\n    pass\n',
     solution:'def jest_na_liscie(lista, produkt):\n    return produkt in lista\n',
     tests:[{call:'jest_na_liscie(["mleko", "chleb"], "chleb")',expected:'True',label:'Chleb jest na liście'},{call:'jest_na_liscie([], "chleb")',expected:'False',label:'Lista jest pusta'},{call:'jest_na_liscie(["mleko"], "sok")',expected:'False',label:'Soku nie ma na liście'}],
     hints:['Jak zapytać Pythona, czy bilet jest w plecaku? Zrób to samo z produktem i listą.','Najpierw piszesz to, czego szukasz, potem `in`, a na końcu listę. Użyj nazw parametrów.','Test pokazuje None? Funkcja pyta, ale nie oddaje odpowiedzi. Zacznij linię od `return`.']}
   ]},
  {id:'result',label:'Twój wynik',title:'Sprawdź wynik i policz indeksy',grouping:'solo',
   intro:'Zobacz punkty za zadania z listami. Zaznacz samoocenę i pokaż kartę nauczycielowi.',
   reading:{title:'Trzy rzeczy, które warto zapamiętać',paragraphs:[
    'Indeksy zaczynają się od zera. Długość listy jest zawsze o jeden większa niż indeks ostatniego elementu. Metoda append zmienia listę, na której ją wywołasz.',
    'Na następnej lekcji Python ułoży wyniki od najlepszego, znajdzie rekord i wybierze osoby, które przeszły dalej.'
   ]},
   ...note(4,'Zadaj jedno pytanie całej klasie: jaki indeks ma ostatni element listy z 10 elementami. Odpowiedzi na palcach albo na kartkach. Jeśli wiele osób pokaże 10, zacznij następną lekcję od rysunku szafek.','Jaki indeks ma ostatni element listy, w której jest 10 elementów?','9, a licząc od końca -1.','Podanie długości listy jako ostatniego indeksu.','Niech uczeń zapisze na kartce wycinek, który z dziesięciu elementów wybierze trzy pierwsze.'),
   activities:[
    {type:'resultCard',id:'result',title:'Lista pod kontrolą',sources:['79-predict','79-change','79-par','79-fix','79-own'],badges:[
     {min:0,name:'Pierwsza szafka',text:'Masz już listę. Teraz wróć do odczytu i policz indeksy od zera.'},
     {min:0.5,name:'Łowca indeksów',text:'Odczytujesz i dopisujesz elementy. Sprawdź jeszcze zadania z czerwonym testem.'},
     {min:0.85,name:'Mistrz listy zakupów',text:'Odczyt, dopisanie, średnia i szukanie. Żaden element Ci nie ucieknie.'}
    ]}
   ]}
 ],
 exitTicket:'Powiedz własnymi słowami: dlaczego lista z trzema elementami nie ma indeksu 3?'
};
export default normalizeLessonReferences(referencedLesson);
