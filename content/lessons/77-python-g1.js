import {note, choice} from '../schema.js';
import {normalizeLessonReferences} from '../lesson-references.js';

const referencedLesson = {
 id:'77',grade:1,order:49,title:'Funkcje zwracające wartość w języku Python',
 subtitle:'Bluza, buty, czapka i jeden kod rabatowy. Obliczenie zapiszesz raz, a potem użyjesz go dla każdej ceny.',
 topic:'Funkcja bierze dane i oddaje wynik.',icon:'code',tags:['Python','testy','własny program'],duration:45,
 curriculum:'I.1, I.3, II.1, II.2',
 format:{
  name:'Przewiduj → zmień → ułóż → napraw → napisz',
  student:'Zaczynasz od gotowej funkcji i zmieniasz w niej jedną liczbę. Potem układasz, naprawiasz i na końcu piszesz własną.',
  teacher:'Pokaż na głos drogę jednej liczby: argument 100 wchodzi do parametru cena, a return oddaje wynik. Dalej uczniowie pracują sami. Po pytaniu o return i print sprawdź odpowiedzi całej klasy. Jeśli zdania są podzielone, poproś dwie osoby o uzasadnienie, zanim klasa przejdzie do naprawy.',
  grouping:'Samodzielnie przy komputerze. Możesz poprosić sąsiada o wyjaśnienie błędu, bez przejmowania klawiatury.',
  methods:[
   {name:'Przypominanie i powroty',url:'https://metodyka.covepolska.pl/metoda-przypominanie-i-powroty.html'},
   {name:'Modelowanie',url:'https://metodyka.covepolska.pl/metoda-modelowanie.html'},
   {name:'Ocenianie kształtujące i poprawa',url:'https://metodyka.covepolska.pl/metoda-ocenianie-ksztaltujace.html'}
  ]
 },
 objectives:['Definiuję funkcję z parametrem i return.','Odróżniam wyświetlenie wyniku od zwrócenia wartości.','Testuję funkcję dla różnych danych.'],
 materials:['Komputer z przeglądarką; bez konta i instalacji Pythona.'],
 teacherGuide:{
  preparation:'Przed dzwonkiem otwórz etap 2, żeby przeglądarka pobrała Pythona. Klucz: przewidywanie 90.0 (z kropką). Rabat 20% to 0.8. Rata: return cena / miesiace, pułapką jest mnożenie. Bilet: oba print zamień na return. Grupa: return osoby * cena. Ceny są zmyślone.',
  summary:'Uczeń przewiduje wynik funkcji, zmienia rabat, układa funkcję z dwoma parametrami, zamienia print na return i pisze własną funkcję. Pytanie na wyjście: kiedy użyjesz return, a kiedy print? Następna lekcja: funkcje, które nic nie oddają.'
 },
 sections:[
  {id:'start',label:'Start',title:'Jeden kod rabatowy na cały koszyk',grouping:'solo',
   intro:'Masz w koszyku trzy rzeczy i kod na 10% zniżki. Nie warto trzy razy pisać tego samego obliczenia. Najpierw krótka powtórka z pętli, bez notatek.',
   reading:{title:'Funkcje już znasz',paragraphs:[
    'Piszesz int("16") i dostajesz liczbę 16, z którą możesz dalej liczyć. int to gotowa funkcja Pythona: bierze dane z nawiasu i oddaje wynik.',
    'Dziś napiszesz własne funkcje. Nazwę, dane i obliczenie wybierasz Ty.'
   ]},
   ...note(2,'Zapytaj, kto używał ostatnio kodu rabatowego. Powtórkę o while każdy robi bez notatek i bez oceny. Jeśli wiele osób wybierze odpowiedź o spadku poniżej 100, sprawdźcie razem warunek dla kasy 90 i 100.','Co w Pythonie oddaje int("16")?','Liczbę 16. Funkcja dostała tekst, a oddała liczbę, z którą można liczyć.','Uczeń czyta warunek while jako moment zakończenia. Tymczasem to warunek dalszej pracy pętli.','Poproś o inne gotowe funkcje z poprzednich lekcji, np. input() i str().'),
   activities:[
    choice('77-recall','Powtórka: zbierasz na słuchawki i pętla zaczyna się od while kasa < 100:. Kiedy się skończy?',['Gdy kasa spadnie poniżej 100','Gdy kasa dojdzie do 100 albo więcej','Po pierwszym wypisaniu kasy'],[1],'Python sprawdza warunek przed każdym obrotem. Przy kasie 100 porównanie 100 < 100 daje False, więc pętla się kończy.','Wstaw do warunku kasę 90, a potem 100. Przy której kwocie Python odpowie False?')
   ]},
  {id:'model',label:'Przewiduj i zmień',title:'Przewidź wynik funkcji i zmień rabat',grouping:'solo',
   intro:'Funkcja w pierwszym zadaniu liczy cenę po zniżce 10%. Przewidź, co wypisze program. Potem zmień zniżkę na 20%.',
   reading:{title:'Zapisz raz, użyj wiele razy',paragraphs:[
    'def dostawa(koszyk): zaczyna funkcję o nazwie dostawa. Pod spodem, z wcięciem, stoi return koszyk + 15. Na razie nic się nie liczy: Python tylko zapamiętuje przepis.',
    'Funkcja rusza dopiero po wywołaniu, np. dostawa(80). Nazwa koszyk w definicji to parametr. Podana liczba 80 to argument. Python wkłada 80 do koszyk, a return oddaje wynik 95.',
    'Uwaga na kropkę: mnożenie przez ułamek daje liczbę z kropką. 50 * 0.5 to w Pythonie 25.0, a nie 25.'
   ],example:{question:'Co odda dostawa(80), a co dostawa(200)?',answer:'dostawa(80): koszyk to 80, więc 80 + 15 = 95. dostawa(200): koszyk to 200, więc 200 + 15 = 215. Przepis jest jeden, zmienia się tylko argument.'}},
   ...note(10,'Przez pierwsze dwie minuty pokaż na głos drogę liczby 100: argument, parametr cena, mnożenie, return, print. Potem każdy wpisuje przewidywanie sam. Osoby z odpowiedzią 90 odeślij do zdania o kropce.','Która linia programu uruchamia funkcję?','Trzecia: po_rabacie(100). Linia z def tylko zapamiętuje przepis.','Wpisywanie 0.2 zamiast 0.8. Test pokazuje wtedy 20.0, czyli kwotę zniżki, a nie cenę po zniżce.','Szybsi dopisują pod funkcją print(po_rabacie(250)) i przewidują wynik przed uruchomieniem.'),
   activities:[
    {type:'pythonLab',id:'77-predict',mode:'predict',points:2,title:'Co wypisze funkcja z rabatem 10%?',
     prompt:'Przeczytaj program od góry do dołu. Wpisz w pole to, co Twoim zdaniem pojawi się na ekranie, i kliknij „Uruchom i porównaj”.',
     code:'def po_rabacie(cena):\n    return cena * 0.9\nprint(po_rabacie(100))\n',predictRows:1,
     explain:'Linie 1 i 2 zapisują przepis. Linia 3 wywołuje funkcję: `cena` dostaje 100, a `return` oddaje `100 * 0.9`, czyli 90.0. Dopiero `print` pokazuje tę liczbę. Jest `.0`, bo mnożysz przez ułamek.'},
    {type:'pythonLab',id:'77-change',mode:'code',points:3,file:'77-change.py',title:'Zmień rabat na 20%',
     prompt:'Sklep podnosi zniżkę z 10% do 20%. Zmień jedną liczbę i kliknij „Sprawdź”. Samo „Uruchom” nic nie wypisze, bo w kodzie nie ma `print`. Wynik funkcji zobaczysz przy testach.',
     starter:'def po_rabacie(cena):\n    return cena * 0.9\n',
     solution:'def po_rabacie(cena):\n    return cena * 0.8\n',
     tests:[{call:'po_rabacie(100)',expected:'80',label:'Bluza za 100 zł'},{call:'po_rabacie(0)',expected:'0',label:'Gratis za 0 zł'}],
     hints:['Przy zniżce 10% płacisz 90% ceny, stąd 0.9 w kodzie. Ile procent ceny zapłacisz przy zniżce 20%?','Zostaje 80% ceny, czyli ułamek 0.8. Jeśli test pokazuje 20.0, liczysz samą zniżkę, a nie cenę.']}
   ]},
  {id:'arrange',label:'Ułóż program',title:'Ułóż funkcję, która liczy ratę',grouping:'solo',
   intro:'Telefon za 600 zł rozkładasz na 3 równe raty, bez odsetek. Złóż z klocków funkcję, która poda jedną ratę.',
   reading:{title:'Dwie dane, dwa parametry',paragraphs:[
    'Funkcja może brać więcej danych. Parametry oddzielasz przecinkiem: def pole(bok_a, bok_b):. Argumenty podajesz w tej samej kolejności, więc pole(3, 5) wkłada 3 do bok_a i 5 do bok_b.',
    'Linia, która należy do funkcji, ma wcięcie. Bez niego Python nie wie, gdzie kończy się przepis.'
   ]},
   ...note(8,'Zasłoń przykład z poprzedniego etapu. Uczeń, który utknął, ma najpierw powiedzieć, co funkcja dostaje i co oddaje. Klocków jest mało, więc zbierz od klasy uzasadnienie, dlaczego jeden z nich zostaje.','Co się stanie, gdy zamienisz argumenty: rata(3, 600)?','Python podzieli 3 przez 600. Liczy się kolejność argumentów, a nie to, która liczba wygląda na cenę.','Linia z return bez wcięcia. Python zgłasza wtedy błąd zaraz po def.','Zapytaj, co zwróci rata(500, 3) i dlaczego sklep musi tę liczbę zaokrąglić.'),
   activities:[
    {type:'pythonLab',id:'77-par',mode:'parsons',points:3,title:'Układanka: jedna rata za telefon',
     prompt:'Klikaj linie, żeby dodać je do programu. ↑ ↓ zmieniają kolejność, ← → wcięcie. Jedna linia to pułapka i zostaje na boku. Na końcu kliknij „Sprawdź układankę”.',
     solution:'def rata(cena, miesiace):\n    return cena / miesiace\n',
     tests:[{call:'rata(600, 3)',expected:'200',label:'600 zł na 3 miesiące'},{call:'rata(0, 2)',expected:'0',label:'0 zł na 2 miesiące'}],
     distractors:['    return cena * miesiace'],
     hints:['Od której linii zaczyna się każda funkcja? Ustaw ją na górze, bez wcięcia.','Jedna rata za telefon to 200 zł. Policz 600 / 3 oraz 600 * 3 i wybierz właściwą linię. Dodaj jej jedno wcięcie.']}
   ]},
  {id:'repair',label:'Napraw błąd',title:'Znajdź, gdzie znika cena biletu',grouping:'solo',
   intro:'Kasa kina chce dodać ceny dwóch biletów. Cena pojawia się na ekranie, a dodawanie i tak się nie udaje. Znajdź przyczynę i popraw funkcję.',
   reading:{title:'Ekran to nie to samo co wynik',paragraphs:[
    'Pomyśl o kasie w sklepie. Kwota na wyświetlaczu jest dla Ciebie: możesz ją przeczytać. Terminal płatniczy potrzebuje kwoty przekazanej do środka, bo ma na niej dalej pracować.',
    'W Pythonie print to wyświetlacz, a return przekazuje wartość dalej. Funkcja, która niczego nie odda, zostawia po sobie None. To słowo znaczy „brak wartości”.'
   ]},
   ...note(10,'Niech każdy najpierw kliknie „Sprawdź” i przeczyta, co stoi przy „otrzymano”. Pytaj o różnicę między tym polem a konsolą, zamiast podawać poprawkę. Zostaw co najmniej siedem minut na próby.','Dlaczego test pokazuje None, chociaż 12 widać w konsoli?','Funkcja cenę wypisała, ale niczego nie oddała. Test sprawdza wartość oddaną.','Poprawienie tylko jednej gałęzi. Bilet dla 15 lat działa, a dla 18 dalej wychodzi None.','Po poprawce dopisz print(cena_biletu(15) + cena_biletu(18)) i sprawdź, czy kasa policzy dwa bilety.'),
   activities:[
    {type:'pythonLab',id:'77-fix',mode:'code',points:3,file:'77-fix.py',title:'Napraw None zamiast ceny',
     prompt:'`cena_biletu` ma oddać 12 dla osób poniżej 18 lat i 20 dla pozostałych. Kliknij „Sprawdź” i przeczytaj, co funkcja oddaje teraz. Popraw ją tak, żeby oba testy były zielone.',
     starter:'def cena_biletu(wiek):\n    if wiek < 18:\n        print(12)\n    else:\n        print(20)\n',
     solution:'def cena_biletu(wiek):\n    if wiek < 18:\n        return 12\n    else:\n        return 20\n',
     tests:[{call:'cena_biletu(15)',expected:'12',label:'15 lat: bilet ulgowy'},{call:'cena_biletu(18)',expected:'20',label:'Dokładnie 18 lat: bilet normalny'}],
     hints:['Przy testach stoi „otrzymano None”. Czy ta funkcja oddaje cenę, czy tylko ją pokazuje?','Warunek i kwoty są dobre. Przyjrzyj się pierwszemu słowu w linii 3 i w linii 5.','W linii 3 wpisz `return 12`. Linię 5 popraw tak samo.']}
   ]},
  {id:'project',label:'Napisz sam',title:'Napisz funkcję na bilety dla paczki',grouping:'solo',
   intro:'Idziecie do kina całą paczką. Raz jest Was czworo, raz troje, a bilety mają różne ceny. Napisz funkcję, która poradzi sobie z każdą grupą.',
   reading:{title:'Zanim zaczniesz pisać',paragraphs:[
    'Ustal dwie rzeczy: co funkcja dostaje i co ma oddać. koszt_grupy dostaje liczbę osób i cenę jednego biletu. Oddaje jedną liczbę, czyli łączny koszt. Dla 4 osób po 12 zł to 48.',
    'W kodzie stoi słowo pass. Oznacza „tu jeszcze nic nie ma” i pozwala uruchomić niedokończoną funkcję. Zastąp je swoją linią.'
   ]},
   ...note(11,'Uczniowie piszą jedną linię, ale od zera. Pomagaj pytaniami o dane i wynik, nie dyktuj kodu. Kto skończy, zmienia argumenty i liczy koszt dla swojej grupy.','Co funkcja dostaje, a co oddaje?','Dostaje liczbę osób i cenę jednego biletu. Oddaje łączny koszt.','Wpisanie na stałe 4 * 12. Pierwszy test przechodzi, a trzeci już nie.','Dodaj trzeci parametr znizka i odejmij go od łącznej kwoty. Starsze testy przestaną wtedy działać, więc zrób to na kopii funkcji pod inną nazwą.'),
   activities:[
    {type:'pythonLab',id:'77-own',mode:'code',points:3,file:'77-own.py',title:'Policz koszt biletów dla grupy',
     prompt:'Usuń `pass` i w jego miejscu napisz linię, która odda łączny koszt biletów. Kliknij „Sprawdź”. Trzy zielone testy oznaczają, że zadanie jest gotowe.',
     starter:'def koszt_grupy(osoby, cena):\n    pass\n',
     solution:'def koszt_grupy(osoby, cena):\n    return osoby * cena\n',
     tests:[{call:'koszt_grupy(4, 12)',expected:'48',label:'4 osoby po 12 zł'},{call:'koszt_grupy(0, 12)',expected:'0',label:'Nikt nie idzie'},{call:'koszt_grupy(3, 20)',expected:'60',label:'3 osoby po 20 zł'}],
     hints:['Policz w głowie bilety dla 3 osób po 20 zł. Jakiego działania używasz?','Funkcja ma oddać wynik, więc linia zaczyna się od `return`. Zachowaj wcięcie, które miało `pass`.','Użyj nazw parametrów zamiast liczb: `return osoby * …`.']}
   ]},
  {id:'result',label:'Twój wynik',title:'Sprawdź wynik i nazwij swoją poprawkę',grouping:'solo',
   intro:'Karta zbiera punkty z pięciu programów. Zaznacz samoocenę i pokaż kartę nauczycielowi.',
   reading:{title:'Do czego przyda się return',paragraphs:[
    'Oddany wynik możesz od razu wstawić do kolejnego obliczenia: koszt_grupy(4, 12) + 15 doliczy popcorn. Z samego print tak się nie da.',
    'Na następnej lekcji poznasz funkcje, które nic nie oddają, a mimo to się przydają. Wypisują na przykład ekran startowy gry.'
   ]},
   ...note(4,'Poproś trzy osoby o jedno zdanie: co poprawiły w bilecie i skąd wiedziały. Zapisz pytanie, które sprawiło najwięcej kłopotu. Wrócisz do niego na początku następnej lekcji.','Kiedy w funkcji użyjesz return, a kiedy print?','return, gdy wynik ma trafić do dalszych obliczeń. print, gdy ma go tylko przeczytać człowiek.','Przekonanie, że return też wypisuje wynik na ekran.','Niech uczeń wymyśli własną funkcję z życia i poda jej parametry oraz wynik, np. koszt przejazdu dla liczby kilometrów.'),
   activities:[
    {type:'resultCard',id:'result',title:'Funkcje, które oddają wynik',sources:['77-predict','77-change','77-par','77-fix','77-own'],badges:[
     {min:0,name:'Pierwsze def',text:'Wróć do biletu w etapie „Napraw błąd” i sprawdź, co jest przy „otrzymano”.'},
     {min:0.5,name:'Kasjer z kalkulatorem',text:'Twoje funkcje już oddają wyniki. Dokończ te, w których test jest jeszcze czerwony.'},
     {min:0.85,name:'Autor własnych funkcji',text:'Piszesz funkcję raz i używasz jej dla dowolnych danych.'}
    ]}
   ]}
 ],
 exitTicket:'Powiedz własnymi słowami: czym różni się return od print?'
};
export default normalizeLessonReferences(referencedLesson);
