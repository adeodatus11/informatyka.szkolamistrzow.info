import {note, choice} from '../schema.js';
import {normalizeLessonReferences} from '../lesson-references.js';

// Klasa 3, temat 24. Zamiana dziesiętna → dwójkowa: reszty, zero, zakres bajtu.
const NA_DWOJKOWY = `def na_dwojkowy(n):
    if n < 0:
        return None
    if n == 0:
        return "0"
    wynik = ""
    while n > 0:
        wynik = str(n % 2) + wynik
        n = n // 2
    return wynik
`;
const CONVERTER_TESTS = [
 {call:'na_dwojkowy(0)',expected:"'0'",label:'Zero'},
 {call:'na_dwojkowy(1)',expected:"'1'"},
 {call:'na_dwojkowy(2)',expected:"'10'"},
 {call:'na_dwojkowy(13)',expected:"'1101'"},
 {call:'na_dwojkowy(255)',expected:"'11111111'"},
 {call:'na_dwojkowy(256)',expected:"'100000000'"},
 {call:'na_dwojkowy(-1)',expected:'None',label:'Liczba ujemna'}
];

const referencedLesson = {
 id:'87',grade:3,order:24,
 title:'Programowanie zamiany liczby dziesiętnej na dwójkową',
 subtitle:'Zapiszesz liczbę bitami i sprawdzisz, czy mieści się w jednym bajcie.',
 topic:'Zamiana liczby dziesiętnej na dwójkową przez dzielenie z resztą, przypadek zera, zakres bajtu',
 icon:'code',tags:['Python','testy','własny algorytm'],duration:45,
 curriculum:'I.1, I.2.a, I.3, II.1, II.2 — algorytm, implementacja i testy.',
 format:{
  name:'Od reszt na kartce do własnego konwertera',
  student:'Pracujesz sam. Najpierw przewidujesz, co wypisze gotowy program. Potem układasz i naprawiasz własny konwerter, a na końcu dopisujesz do niego funkcję, która pilnuje rozmiaru bajtu.',
  teacher:'Zacznij od dwóch pytań bez notatek. Potem pokaż na głos jedno dzielenie: skąd reszta i dlaczego czytasz je od końca. Dalej uczniowie pracują sami. Gdy test nie przechodzi, daj jedną wskazówkę i czas na poprawę, zamiast podawać gotową linię.',
  grouping:'Samodzielnie przy komputerze. Można zapytać sąsiada, ale klawiatury nikt nie przejmuje.',
  methods:[
   {name:'Przypominanie i powroty',url:'https://metodyka.covepolska.pl/metoda-przypominanie-i-powroty.html'},
   {name:'Modelowanie',url:'https://metodyka.covepolska.pl/metoda-modelowanie.html'},
   {name:'Ocenianie kształtujące i poprawa',url:'https://metodyka.covepolska.pl/metoda-ocenianie-ksztaltujace.html'}
  ]},
 objectives:[
  'Zamieniam liczbę dziesiętną na dwójkową: dzielę przez 2 i zapisuję reszty.',
  'Wyjaśniam, dlaczego reszty czytam od końca i dlaczego zero wymaga osobnego warunku.',
  'Sprawdzam, czy liczba mieści się w bajcie, i porównuję wynik z gotową funkcją Pythona.'
 ],
 materials:['Przeglądarka z edytorem Pythona na stronie; bez konta i instalacji.','Kartka na zapisanie reszt.'],
 teacherGuide:{
  preparation:'Otwórz etap „Reszty” przed dzwonkiem, żeby Python pobrał się wcześniej. Klucz: 101₂ = 5; program dla 13 wypisuje 1, 0, 1, 1 (zapis 1101); dla 10 wypisuje 0, 1, 0, 1 (zapis 1010); bajt(5) = 00000101; bajt(256) = None. Umowa na tę lekcję: zamieniamy liczby całkowite od zera w górę, a dla ujemnych funkcja zwraca None.',
  summary:'Uczeń ma działającą funkcję na_dwojkowy(n), która radzi sobie z zerem, i funkcję bajt(n), która odrzuca liczby spoza 0–255. Ostatni test porównuje ją z gotową funkcją format dla wszystkich 256 wartości.'},
 sections:[
  {id:'start',label:'Start',title:'Od zwykłej liczby do zer i jedynek',grouping:'solo',
   intro:'Router dostaje adres 192.168.1.10 i musi zapisać każdą z tych liczb bitami. Dziś napiszesz program, który to robi. Najpierw dwa pytania z poprzedniej lekcji, bez notatek.',
   reading:{title:'6 i 110₂ to ta sama liczba',paragraphs:[
    'Na poprzedniej lekcji miałeś bity i liczyłeś z nich zwykłą liczbę. Dziś idziesz w drugą stronę: masz zwykłą liczbę i szukasz jej bitów.',
    'Wartość się nie zmienia, zmienia się tylko zapis. 110₂ to 4 + 2 + 0, czyli 6.']},
   ...note(4,'Pytania są bez notatek i bez ocen. Uczeń odpowiada, czyta wyjaśnienie i w razie pomyłki poprawia. Jeśli wiele osób wybierze 10, przypomnij na tablicy, że waga ostatniej cyfry to 1, a nie 2.','Po czym poznasz, że 6 i 110₂ to ta sama liczba?','Suma wag daje 6: 4 + 2 + 0. Inny jest tylko zapis.','Liczenie wag od 2 zamiast od 1. Wtedy 101₂ wychodzi 10 zamiast 5.','Zapytaj, jaka jest największa liczba zapisana trzema bitami (111₂ = 7).'),
   activities:[
    choice('g3-87-r1','Ile wynosi 101₂ w systemie dziesiętnym?',['5','4','10'],[0],'Wagi od prawej to 1, 2, 4, więc 4 + 0 + 1 = 5. Schemat Hornera daje to samo: 0 → 1 → 2 → 5.','Podpisz cyfry wagami od prawej, zaczynając od 1. Dodaj wagi tylko tam, gdzie stoi jedynka.'),
    choice('g3-87-r2','Ktoś wpisał 102 jako liczbę dwójkową. Co powinien zrobić program?',['Usunąć cyfrę 2 i policzyć resztę','Odrzucić dane jeszcze przed zamianą','Policzyć 102 tak samo jak inne liczby'],[1],'Cyfra 2 nie istnieje w systemie dwójkowym. Gdyby program sam ją usunął, podałby wynik dla liczby, której nikt nie wpisał.','Jakie cyfry zna system dwójkowy? Pomyśl, skąd użytkownik ma wiedzieć, że się pomylił.')
   ]},
  {id:'model',label:'Reszty',title:'Dziel przez 2 i zapisuj reszty',grouping:'solo',
   intro:'Najpierw przewidzisz, jakie reszty wypisze program dla liczby 13. Potem zmienisz w nim jedną liczbę i sprawdzisz drugi przykład.',
   reading:{title:'Reszty czytasz od ostatniej',paragraphs:[
    'Weź liczbę 6. Dzielisz: 6 : 2 = 3, reszta 0. Potem 3 : 2 = 1, reszta 1. Na końcu 1 : 2 = 0, reszta 1. Gdy wynik dzielenia to 0, kończysz.',
    'Reszty powstały w kolejności 0, 1, 1. Czytasz je od ostatniej do pierwszej: 110. Sprawdzenie: 4 + 2 + 0 = 6.',
    'W Pythonie // dzieli bez reszty, a % podaje samą resztę. Dla 7 dostaniesz 7 // 2 = 3 oraz 7 % 2 = 1. Zwykły znak / dałby 3.5, a to nie pasuje do tej metody.']},
   ...note(8,'Rozpisz na tablicy dzielenie liczby 6 w dwóch kolumnach: wynik i reszta. Przy odczycie narysuj strzałkę od dołu do góry. Potem uczniowie sami przewidują reszty dla 13 i dopiero wtedy uruchamiają program.','Dlaczego reszty czytasz od ostatniej, a nie od pierwszej?','Pierwsza reszta mówi, czy liczba jest nieparzysta, więc to bit o wadze 1. On stoi w zapisie na końcu.','Zakończenie dzielenia przy 1 zamiast przy 0. W zapisie brakuje wtedy pierwszej jedynki.','Zapisz resztami liczbę 21 i sprawdź wynik wagami (10101₂).'),
   activities:[
    {type:'pythonLab',id:'g3-87-predict',mode:'predict',points:2,file:'g3-87-predict.py',title:'Jakie reszty wypisze program dla 13?',
     prompt:'Rozpisz na kartce dzielenie 13 przez 2. Wpisz to, co wypisze program: każda reszta w osobnym wierszu. Potem kliknij „Uruchom i porównaj”.',
     code:'n = 13\nwhile n > 0:\n    print(n % 2)\n    n = n // 2\n',predictRows:4,
     explain:'13 : 2 = 6 reszta 1, 6 : 2 = 3 reszta 0, 3 : 2 = 1 reszta 1, 1 : 2 = 0 reszta 1. Zapis czytasz od ostatniej reszty: 1101. Sprawdzenie: 8 + 4 + 0 + 1 = 13.'},
    {type:'pythonLab',id:'g3-87-change',mode:'code',points:4,file:'g3-87-change.py',title:'Ten sam program dla liczby 10',
     prompt:'Zmień program tak, żeby podawał reszty liczby 10. Popraw tylko jedną liczbę, pętla zostaje bez zmian. Gdy test przejdzie, zapisz na kartce 10 w systemie dwójkowym: czytaj reszty od ostatniej.',
     starter:'n = 13\nwhile n > 0:\n    print(n % 2)\n    n = n // 2\n',
     solution:'n = 10\nwhile n > 0:\n    print(n % 2)\n    n = n // 2\n',
     tests:[{output:'0\n1\n0\n1',label:'Cztery reszty liczby 10'}],
     hints:['Pętla działa dla każdej liczby dodatniej. Szukaj miejsca, w którym program dostaje liczbę do zamiany.','Liczba do zamiany jest w zmiennej `n`, ustawionej raz przed pętlą.','Pierwsza linia ma wyglądać tak: `n = 10`'],
     summary:'Reszty liczby 10: {passed}/{total} testów'}
   ]},
  {id:'parsons',label:'Układanka',title:'Ułóż funkcję, która buduje zapis dwójkowy',grouping:'solo',
   intro:'Program wypisywał reszty w odwrotnej kolejności. Teraz ułożysz funkcję, która sama składa je w gotowy napis.',
   reading:{title:'Nową resztę dopisujesz z lewej',paragraphs:[
    'Pierwsza reszta to ostatnia cyfra zapisu. Każda następna musi więc stanąć przed poprzednimi. Dla liczby 6 napis rośnie tak: „0”, potem „10”, potem „110”.',
    'Napisy łączysz znakiem +, a kolejność ma znaczenie: "a" + "b" to „ab”, za to "b" + "a" to „ba”. Reszta jest liczbą, dlatego najpierw zamieniasz ją na napis: str(1) to „1”.',
    'Dwa przypadki sprawdzasz przed pętlą. Dla liczby ujemnej funkcja zwraca None, czyli „brak wyniku”. Dla zera zwraca napis „0”.']},
   ...note(8,'Uczniowie układają linie sami. Gdy ktoś weźmie linię-pułapkę, niech policzy na kartce wynik dla 13: wyjdzie 1011 zamiast 1101. Nie sprawdzaj na liczbie 5 ani 9, bo ich zapis jest taki sam od przodu i od tyłu, więc błąd się ukryje.','Co się stanie, gdy dopiszesz resztę z prawej strony zamiast z lewej?','Zapis wyjdzie odwrócony. Dla 13 dostaniesz 1011, czyli 11.','Ustawienie return z wcięciem pętli. Funkcja kończy się wtedy po pierwszej reszcie.','Znajdź trzy liczby, dla których odwrócony zapis daje ten sam wynik (np. 5, 7, 9).'),
   activities:[
    {type:'pythonLab',id:'g3-87-parsons',mode:'parsons',points:3,file:'g3-87-parsons.py',title:'na_dwojkowy(n)',
     prompt:'Ułóż linie we właściwej kolejności i ustaw wcięcia. Jedna linia to pułapka: zostaw ją poza programem.',
     solution:NA_DWOJKOWY,tests:CONVERTER_TESTS,
     distractors:['        wynik = wynik + str(n % 2)'],
     hints:['Zacznij od `def`. Zaraz pod nim sprawdź liczbę ujemną i zero, a dopiero potem przygotuj pusty napis.','W pętli zmieniają się dwie zmienne: najpierw `wynik`, potem `n`. Która linia dopisuje resztę z lewej strony?','W pętli stoją: `wynik = str(n % 2) + wynik`, a pod nią `n = n // 2`. Linia `return wynik` jest już poza pętlą.']}
   ]},
  {id:'fix',label:'Napraw',title:'Napraw konwerter, który gubi zero',grouping:'solo',
   intro:'Kolega napisał konwerter. Dla 13 działa, ale dla zera zwraca pusty napis. Znajdź przyczynę i popraw funkcję.',
   reading:{title:'Pętla while może nie ruszyć ani razu',paragraphs:[
    'while sprawdza warunek jeszcze przed pierwszym obrotem. Przykład: masz ile = 0, a niżej while ile > 0: print("start"). Warunek od razu jest fałszywy, więc program nic nie wypisze.',
    'Zmienne mają wtedy takie wartości jak przed pętlą. Sprawdź, co w takiej sytuacji zwróci funkcja kolegi.']},
   ...note(10,'Zacznij od testów: które przechodzą, a który nie? Uczeń ma nazwać przyczynę (pętla nie ruszyła), zanim zmieni kod. Komu nie wychodzi, dostaje jedną wskazówkę i około siedmiu minut na poprawę.','Ile obrotów zrobi pętla while n > 0, gdy n = 0?','Ani jednego. W zmiennej wynik zostaje pusty napis i funkcja go zwraca.','Zmiana warunku na n >= 0. Zero dzielone przez 2 to dalej zero, więc pętla nigdy się nie skończy.','Wytłumacz, dlaczego warunek n >= 0 zawiesza program. Nie musisz go uruchamiać.'),
   activities:[
    {type:'pythonLab',id:'g3-87-fix',mode:'code',points:4,file:'g3-87-fix.py',title:'Nie zgub zera',
     prompt:'Kliknij „Sprawdź” i zobacz, który test nie przechodzi. Popraw funkcję tak, żeby dla zera zwracała napis `"0"`. Zostaw własny algorytm: gotowa funkcja `bin` nie jest potrzebna. Kończysz, gdy przechodzą wszystkie testy.',
     starter:'def na_dwojkowy(n):\n    if n < 0:\n        return None\n    wynik = ""\n    while n > 0:\n        wynik = str(n % 2) + wynik\n        n = n // 2\n    return wynik\n',
     solution:NA_DWOJKOWY,tests:CONVERTER_TESTS,
     hints:['Prześledź funkcję dla n = 0. Ile razy wykona się pętla i co jest wtedy w zmiennej `wynik`?','Nie zmieniaj pętli. Zero potrzebuje osobnego warunku, który zadziała, zanim program do niej dojdzie.','Nad linią `wynik = ""` dopisz `if n == 0:`, a pod spodem, z większym wcięciem, `return "0"`.'],
     summary:'Konwerter z zerem: {passed}/{total} testów'}
   ]},
  {id:'project',label:'Twój bajt',title:'Sprawdź, czy liczba mieści się w bajcie',grouping:'solo',
   intro:'Adres IP, kolor i znak w pliku zapisuje się bajtami, zawsze po 8 bitów. Napisz funkcję bajt(n), która dopełni zapis zerami i odrzuci za duże liczby.',
   reading:{title:'Osiem bitów wystarcza na liczby od 0 do 255',paragraphs:[
    'Najmniejszy bajt to 00000000, czyli 0. Największy to 11111111₂, czyli 255. Większa liczba potrzebuje dziewiątego bitu, więc do bajtu się nie zmieści.',
    'Metoda zfill dopisuje zera z lewej, aż napis osiągnie podaną długość: "7".zfill(3) to „007”. Za długiego napisu nie skraca: "1234".zfill(3) to dalej „1234”. Zakres musisz więc sprawdzić sam.',
    'Python ma też gotową zamianę: format(9, "08b") daje „00001001”. Test użyje jej, żeby sprawdzić Twoją funkcję.']},
   ...note(11,'To zadanie uczeń rozwiązuje bez pomocy. Poproś go o wyjaśnienie, dlaczego zfill nie wystarczy do kontroli zakresu. Kto skończy wcześniej, czyta ostatni test i mówi, ile liczb on sprawdza.','Co zwróciłaby funkcja bajt(256) bez sprawdzania zakresu?','Napis z dziewięcioma bitami: 100000000. zfill niczego nie skraca.','Warunek n > 256 zamiast n > 255. Liczba 256 przechodzi wtedy jako poprawny bajt.','Zamień na bajty wszystkie cztery części adresu 192.168.1.10.'),
   activities:[
    {type:'pythonLab',id:'g3-87-byte',mode:'code',points:4,file:'g3-87-byte.py',title:'bajt(n)',
     prompt:'Funkcja `na_dwojkowy` jest już gotowa. Uzupełnij `bajt(n)`. Dla liczb 0–255 ma zwrócić napis z dokładnie ośmiu bitów, np. 5 to `"00000101"`. Dla każdej innej liczby ma zwrócić `None`. Ostatni test porównuje Twoje wyniki z gotową funkcją Pythona dla wszystkich 256 wartości.',
     starter:`${NA_DWOJKOWY}\ndef bajt(n):\n    pass\n`,
     solution:`${NA_DWOJKOWY}\ndef bajt(n):\n    if n < 0 or n > 255:\n        return None\n    return na_dwojkowy(n).zfill(8)\n`,
     tests:[
      {call:'bajt(0)',expected:"'00000000'",label:'Najmniejszy bajt'},
      {call:'bajt(5)',expected:"'00000101'"},
      {call:'bajt(255)',expected:"'11111111'",label:'Największy bajt'},
      {call:'bajt(256)',expected:'None',label:'Za duża liczba'},
      {call:'bajt(-1)',expected:'None',label:'Liczba ujemna'},
      {call:'all(bajt(n) == format(n, "08b") for n in range(256))',expected:'True',label:'Wszystkie wartości bajtu'}],
     hints:['Zacznij od odrzucenia złych danych. Jaka jest najmniejsza, a jaka największa liczba w bajcie?','Dobrą liczbę zamień funkcją `na_dwojkowy(n)`, a potem dopełnij napis zerami metodą `zfill`.','Zamiast `pass` wpisz `if n < 0 or n > 255:`, pod spodem `return None`, a na końcu funkcji `return na_dwojkowy(n).zfill(8)`.'],
     summary:'Funkcja bajt: {passed}/{total} testów'}
   ]},
  {id:'result',label:'Wynik',title:'Twój wynik',grouping:'solo',
   intro:'Tu są punkty z całej lekcji. Zaznacz, które cele umiesz już bez pomocy, i pokaż kartę nauczycielowi.',
   ...note(4,'Zapytaj dwie, trzy osoby, który test najdłużej nie przechodził i co go naprawiło. Zapisz najczęstszy błąd, wrócisz do niego na początku kolejnej lekcji.','Który test najdłużej nie przechodził i jaka zmiana pomogła?','Uczeń podaje konkretny test, np. dla zera, i linię, którą dopisał.','Odpowiedź „nie działało, a potem zadziałało”. Dopytaj, który warunek lub która linia zrobiła różnicę.','Zmień 2 na 8 w konwerterze i sprawdź, co wychodzi dla 64. To zapowiedź następnego tematu.'),
   activities:[
    {type:'resultCard',id:'result',title:'Twój konwerter — wynik',sources:['g3-87-r1','g3-87-r2','g3-87-predict','g3-87-change','g3-87-parsons','g3-87-fix','g3-87-byte'],
     badges:[
      {min:0,name:'Pierwsze bity',text:'Wróć do etapu „Reszty” i rozpisz na kartce liczbę 6. Potem spróbuj układanki.'},
      {min:0.5,name:'Łowca reszt',text:'Konwerter działa. Sprawdź jeszcze, co robi dla zera i dla 256.'},
      {min:0.85,name:'Strażnik bajtu',text:'Zamieniasz liczby, nie gubisz zera i pilnujesz zakresu 0–255.'}]}
   ]}
 ],
 exitTicket:'Liczbę dziesiętną zamieniasz na dwójkową, dzieląc ją przez 2 i czytając reszty od ostatniej. Zero i liczby spoza bajtu sprawdzasz osobno, bo sama pętla ich nie wyłapie.'
};
export default normalizeLessonReferences(referencedLesson);
