import {note, choice} from '../schema.js';

const KARTA = `print("=== KARTA GRACZA ===")
print("Nick:", "ShadowFox")
print("Poziom:", 12)
print("Ulubiona gra:", "wyścigi")
`;

const KIESZONKOWE_START = `# Kalkulator kieszonkowego
# 1. Wczytaj, ile dostajesz na tydzień (liczba całkowita):
tygodniowo = int(input("Kieszonkowe na tydzień (zł): "))
# 2. Wczytaj, przez ile tygodni odkładasz:

# 3. Policz sumę:

# 4. Wypisz, np.: Przez 4 tyg. uzbierasz 140 zł

`;

import {organizeSolo} from '../solo-organization.js';
const lessonForSolo = {
 id:'62',grade:1,order:24,title:'Środowisko programistyczne języka Python, stosowanie zmiennych i wyprowadzanie wyników',
 subtitle:'Pierwszy własny program w 3 minuty: karta gracza, bilety do kina, godziny gry w minutach i kalkulator kieszonkowego.',
 topic:'Środowisko Pythona; print; zmienne; typy int, float, str; input(), int(), float(); f-stringi; typowe błędy',icon:'code',tags:['print i zmienne','input()','f-string'],duration:45,
 curriculum:'Informatyka – liceum/technikum (PP 2024) · I.1 (od algorytmu do programu), I.3 (sprawdzanie programu na danych testowych), II.1 (instrukcje wejścia/wyjścia, zmienne, wyrażenia arytmetyczne), II.2 (środowisko programistyczne Python)',
 format:{
  name:'Przewiduj → uruchom → zmień → ułóż → napisz',
  student:'Każdą nową rzecz najpierw zobaczysz w gotowym programie: przewidzisz wynik, uruchomisz, zmienisz jedną linię. Potem ułożysz program z klocków, naprawisz cudzy błąd, a na końcu napiszesz własny kalkulator kieszonkowego. Błędy są tu normalne — Python powie po polsku, co poprawić.',
  teacher:'Schemat w duchu PRIMM (przewiduj, uruchom, zbadaj, zmień, stwórz). Nauczanie jawne: w etapie 2 pokazujesz na projektorze edytor, przycisk „Uruchom” i konsolę, a potem każdy uruchamia gotową kartę gracza i zmienia nick — pierwszy sukces w 3 minuty. Przewidywanie z zaznaczeniem pewności to moment metapoznania: zapytaj, kto był pewny i się pomylił. W etapie 4 program celowo „mnoży tekst” (2 · 60 = 222…) — feedback prowadzący do poprawy: uczeń widzi skutek, testy pokazują, czego oczekiwano, a poprawka to jedna funkcja int(). Etap 5 to praca samodzielna z podpowiedziami krok po kroku.',
  grouping:'Samodzielnie, każdy przy swoim komputerze.',
  methods:[
   {name:'Nauczanie jawne',url:'https://metodyka.covepolska.pl/metoda-nauczanie-jawne.html'},
   {name:'Metapoznanie',url:'https://metodyka.covepolska.pl/metoda-metapoznanie.html'},
   {name:'Feedback prowadzący do poprawy',url:'https://metodyka.covepolska.pl/metoda-feedback-poprawa.html'},
   {name:'Retrieval practice',url:'https://metodyka.covepolska.pl/metoda-retrieval-practice.html'}
  ]
 },
 objectives:['Uruchamiam program w środowisku Pythona i odczytuję wynik w konsoli.','Używam print, zmiennych i typów int, float, str — wiem, kiedy cudzysłów, a kiedy nie.','Wczytuję dane przez input() i zamieniam je na liczbę int() albo float().','Wypisuję wynik czytelnie f-stringiem i poprawiam typowe błędy („5” + 3, brak cudzysłowu).'],
 materials:['Komputer z przeglądarką — jeden na osobę. Python działa w przeglądarce, bez instalacji i bez logowania.','Projektor: pokaz edytora, przycisku „Uruchom” i konsoli (etap 2).'],
 teacherGuide:{
  preparation:'Przed dzwonkiem otwórz etap 2 na komputerze z projektorem — przeglądarka pobierze Pythona (ok. 13 MB). Na początku lekcji uczniowie od razu wchodzą do etapu 2, a w tym czasie robicie pytania powtórkowe. Klucz: przewidywanie — 2 + 3 / 5 / Wynik: 5 / 23. Śledzenie: poziom 13, zloto 150.5 (float). Kino: razem = cena_biletu * osoby → 88 zł, dla 5 osób 110 zł. Godziny: int(input(…)) → 2 h to 120 minut. Kieszonkowe: 35 zł · 4 tyg. = 140 zł, rok (52 tyg.) = 1820 zł. W domu można używać darmowego środowiska, np. IDLE albo Thonny — to tylko informacja, nie zadanie.',
  summary:'Uczeń uruchamia i zmienia gotowy program, przewiduje wynik print, śledzi zmiany zmiennych, układa program z f-stringiem, naprawia błąd tekstu z input() i pisze kalkulator kieszonkowego z testami. Karta wyniku: maks. 27 pkt. Pytanie na wyjście: dlaczego wynik input() trzeba zamienić na liczbę? Następna lekcja: program podejmuje decyzje (if/else).'
 },
 sections:[
  {id:'start',label:'Start',title:'Twój nick na ekranie',grouping:'class',
   intro:'Dziś program wypisze Twoją kartę gracza, policzy bilety do kina i Twoje kieszonkowe. Najpierw dwa pytania z poprzedniej lekcji. Potem przejdź do etapu 2, gdzie Python ładuje się przez chwilę.',
   reading:{title:'Algorytm → program',paragraphs:['Na poprzedniej lekcji schemat blokowy zamienił się w gotowy program w Pythonie. Dziś zaczniesz pisać własne. Poznasz trzy klocki: print (wypisz na ekran), zmienne (pudełka na dane) i input (zapytaj użytkownika).','Program to tekst, który Python czyta linia po linii, od góry do dołu. Literówka, brak cudzysłowu albo nawiasu zatrzymuje program. Platforma pokaże wtedy linię i wyjaśni błąd po polsku. Programiści widzą takie komunikaty codziennie.']},
   ...note(4,'Hak: „Program wypisze waszą kartę gracza z nickiem”. Dwa pytania powtórkowe z lekcji o algorytmach — samodzielnie, bez notatek; omów tylko błędne. Zaraz potem wszyscy przechodzą do etapu 2 (Python się ładuje). Powiedz wprost: błąd w programie to nie porażka, tylko wskazówka.','Co w Pythonie odpowiada strzałce ← ze schematu blokowego?','Znak =, np. dostawa = 15 — wpisuje wartość do zmiennej.','Uczniowie myślą, że = w Pythonie znaczy „równa się” jak w matematyce. Podkreśl: = to „wpisz do pudełka”.','Zapytaj, gdzie spotkali programy, które o coś pytają i coś liczą (kalkulator raty, aplikacja do biegania, sklep internetowy).'),
   activities:[
    choice('py-r1','Powtórka: który kształt w schemacie blokowym oznacza wczytanie danych albo wypisanie wyniku?',['Równoległobok','Romb','Owal','Prostokąt'],[0],'Równoległobok to wejście i wyjście. Dziś w Pythonie: input() to „wczytaj”, a print() to „wypisz”.','Przypomnij sobie blok „Wczytaj cena, kwota” w schemacie skarbonki. Jaki miał kształt?'),
    choice('py-r2','Powtórka: w Pythonie dostawa = 15. Co robi znak =?',['Wkłada 15 do zmiennej dostawa','Sprawdza, czy dostawa jest równa 15','Wypisuje 15 na ekranie','Dodaje 15 do dostawy'],[0],'Pojedyncze = to przypisanie: „włóż 15 do pudełka dostawa”. Porównanie zapisuje się dwoma znakami: ==.','W schemacie w tym miejscu była strzałka ←. Co robiła z liczbą po prawej stronie?')
   ]},
  {id:'pierwszy',label:'Pierwszy program',title:'Pierwszy własny program w 3 minuty',grouping:'solo',
   intro:'Dwa zadania. Najpierw przerobisz gotowy program na własną kartę gracza. Potem przewidzisz, co wypisze program z liczbami w cudzysłowach i bez.',
   reading:{title:'Edytor, przycisk „Uruchom” i konsola',paragraphs:['Środowisko programistyczne to edytor, w którym piszesz kod, przycisk „Uruchom” i konsola, w której program wypisuje wyniki. Tu działa ono w przeglądarce. Na komputerze z zainstalowanym Pythonem wygląda podobnie (np. IDLE albo Thonny).','print(…) wypisuje na ekran to, co jest w nawiasie. Tekst piszesz w cudzysłowie, a liczby bez. Kilka rzeczy oddzielasz przecinkami, a Python wstawi między nie spacje: print("Wiek:", 16) wypisze Wiek: 16. Znak + dodaje liczby, a teksty skleja: "ko" + "t" to kot.']},
   ...note(8,'Nauczanie jawne: na projektorze pokaż edytor, „Uruchom”, konsolę i „Sprawdź”. Potem każdy uruchamia kartę gracza i zmienia nick. Najczęstszy błąd: skasowany cudzysłów — platforma pokaże „Tekst bez cudzysłowu na końcu”; pokaż ten komunikat na projektorze jako przykład, że błąd to wskazówka. Przy przewidywaniu: niech wszyscy wpiszą odpowiedź przed uruchomieniem, a potem zapytaj, kto był „na pewno” i się pomylił.','Dlaczego print("2 + 3") i print(2 + 3) wypisują co innego?','Tekst w cudzysłowie wypisuje się dosłownie, a wyrażenie bez cudzysłowu Python najpierw liczy.','Nick bez cudzysłowu (Python szuka zmiennej o tej nazwie: „Python nie zna nazwy…”); przewidywanie „5” dla "2" + "3".','Szybsi: dopisz do karty jedną linię, np. print("Ranga:", "Diament").'),
   activities:[
    {type:'pythonLab',id:'py-card',mode:'code',points:2,file:'karta_gracza.py',title:'Karta gracza: uruchom i wpisz swój nick',
     prompt:'1) Kliknij „Uruchom”. Program już działa. 2) Zamiast `ShadowFox` wpisz swój nick, może być wymyślony. Cudzysłowy z obu stron zostaw. 3) Zmień poziom i grę. 4) Kliknij „Uruchom”, a potem „Sprawdź”.',
     starter:KARTA,solution:KARTA.replace('ShadowFox','Kot_Bonifacy').replace('12','27'),
     tests:[{contains:['KARTA GRACZA','Nick:','Poziom:'],label:'Program wypisuje kartę gracza'}],
     sourceChecks:[{pattern:'ShadowFox',absent:true,label:'Wpisano własny nick',hint:'Zamień ShadowFox na swój nick — między cudzysłowami.'}],
     hints:['Zmieniasz drugą linię. Nick to tekst, więc stoi między cudzysłowami. Skasuj tylko to, co jest między nimi.','Linia ma wyglądać tak: `print("Nick:", "TwójNick")`. Gdy Python pisze „Tekst bez cudzysłowu na końcu”, brakuje znaku " z którejś strony nicku.'],
     successText:'Twój pierwszy własny program działa.'},
    {type:'pythonLab',id:'py-quotes',mode:'predict',points:2,file:'cudzyslowy.py',title:'Cudzysłów czy nie? Przewidź wynik',
     prompt:'Każdy print wypisuje jedną linię. Wpisz, co pojawi się na ekranie, razem cztery linie. Potem kliknij „Uruchom i porównaj”.',
     code:'print("2 + 3")\nprint(2 + 3)\nprint("Wynik:", 2 + 3)\nprint("2" + "3")\n',predictRows:4,
     explain:'Linia 1: tekst w cudzysłowie wypisuje się dosłownie — „2 + 3”. Linia 2: bez cudzysłowu Python liczy — 5. Linia 3: tekst, potem wynik działania, oddzielone spacją. Linia 4: "2" i "3" to teksty, a + dla tekstów skleja je w „23”.'}
   ]},
  {id:'zmienne',label:'Zmienne',title:'Zmienne i typy: pudełka z nazwą',grouping:'solo',
   intro:'Prześledź program gracza krok po kroku i obserwuj, jak zmieniają się pudełka-zmienne. Potem popraw program, który liczy bilety do kina.',
   reading:{title:'Zmienna i typy int, float, str',paragraphs:['Zmienna to pudełko z nazwą. Linia punkty = 5 wkłada 5 do pudełka punkty. Linia punkty = punkty + 3 bierze starą wartość, dodaje 3 i odkłada wynik, więc w pudełku jest teraz 8. Nazwy piszesz bez spacji i bez polskich liter, np. cena_gry.','Każda wartość ma typ. int to liczba całkowita, np. 7. float to liczba z częścią dziesiętną, pisana z kropką, np. 3.5. str to tekst w cudzysłowie, np. "Kot". Na liczbach możesz liczyć: + dodaje, - odejmuje, * mnoży, / dzieli.']},
   ...note(9,'Śledzenie: uczniowie klikają „Krok dalej” i patrzą na kolumnę „zmiana”. Zatrzymaj klasę przy linii poziom = poziom + 1 — w matematyce to równanie bez rozwiązania, w Pythonie zwykła aktualizacja. Kino: nie mów, jak policzyć — testy pokażą, że razem = 0. Zwróć uwagę na sprawdzenie, czy uczeń nie wpisał 88 „na sztywno”.','Dlaczego razem = 88 jest gorsze niż razem = cena_biletu * osoby?','Bo przy innej liczbie osób albo cenie trzeba by liczyć ręcznie. Wyrażenie ze zmiennymi liczy się samo.','Mnożenie znakiem x albo · zamiast * („Python nie zna nazwy x”); liczba z przecinkiem (12,5) zamiast kropki.','Szybsi: dodaj zmienną popcorn = 18 i policz razem z popcornem dla każdej osoby.'),
   activities:[
    {type:'pythonLab',id:'py-trace',mode:'trace',points:0,file:'gracz.py',title:'Gracz zdobywa poziom: krok po kroku',
     prompt:'Klikaj „Krok dalej”. Podświetlona linia wykona się za chwilę. Tabela pokazuje, co jest teraz w zmiennych. Słowa „nowa” i „zmiana” mówią, co zrobiła poprzednia linia.',
     code:'nick = "Kot_Bonifacy"\npoziom = 12\nzloto = 250.5\npoziom = poziom + 1\nzloto = zloto - 100\nprint(nick, "ma poziom", poziom, "i", zloto, "złota")\n',
     questions:[
      {q:'Jaką wartość ma poziom na końcu programu?',answer:'13',inputLabel:'poziom =',explain:'Linia 4 wzięła starą wartość 12, dodała 1 i wpisała 13 z powrotem do zmiennej poziom.',hint:'Przejdź za linię 4 i odczytaj wartość w tabeli.'},
      {q:'Jakiego typu jest zmienna zloto?',options:['float — liczba z kropką','int — liczba całkowita','str — tekst','To nie jest zmienna'],correct:[0],explain:'250.5 ma część dziesiętną, więc to float. Po odjęciu 100 dalej jest float: 150.5.',hint:'Czy ta liczba ma kropkę?'},
      {q:'Co wypisze ostatnia linia?',options:['Kot_Bonifacy ma poziom 13 i 150.5 złota','Kot_Bonifacy ma poziom 13 i 250.5 złota','Kot_Bonifacy ma poziom 12 i 250.5 złota','"Kot_Bonifacy" ma poziom 13 i 150.5 złota'],correct:[0],explain:'Zmienne bez cudzysłowu wypisują się swoją wartością (już po zmianach), a tekst w cudzysłowie — dosłownie, ale bez samych cudzysłowów.',hint:'Przejdź do końca programu i odczytaj z tabeli obie liczby. Każda z nich zmieniła się po drodze.'}
     ]},
    {type:'pythonLab',id:'py-cinema',mode:'code',points:3,file:'kino.py',title:'Bilety do kina: popraw jedną linię',
     prompt:'Program ma policzyć, ile kosztują bilety dla całej paczki. Teraz wypisuje 0 zł. W trzeciej linii zamiast 0 wpisz działanie na zmiennych. Uruchom i kliknij „Sprawdź”.\n\nTekst po znaku # to komentarz, czyli notatka dla człowieka. Python go pomija.',
     starter:'cena_biletu = 22\nosoby = 4\nrazem = 0    # ← popraw: policz cena_biletu razy osoby\nprint("Bilety do kina:", razem, "zł")\n',
     solution:'cena_biletu = 22\nosoby = 4\nrazem = cena_biletu * osoby\nprint("Bilety do kina:", razem, "zł")\n',
     tests:[{call:'razem',expected:'88',label:'4 bilety po 22 zł = 88 zł'},{output:'Bilety do kina: 88 zł',label:'Program wypisuje „Bilety do kina: 88 zł”'}],
     sourceChecks:[{pattern:'cena_biletu\\s*\\*\\s*osoby|osoby\\s*\\*\\s*cena_biletu',label:'Liczysz ze zmiennych, a nie wpisujesz 88',hint:'Liczba wpisana na stałe pasuje tylko do jednej paczki. Policz razem z nazw zmiennych z dwóch pierwszych linii.'}],
     hints:['Pomyśl, jak liczysz to bez programu: cena jednego biletu razy liczba osób. Obie liczby są już w zmiennych.','Mnożenie w Pythonie to gwiazdka `*`. Nazwy zmiennych przepisz dokładnie z dwóch pierwszych linii.','Linia ma wyglądać tak: `razem = cena_biletu * osoby`'],
     questions:[{q:'Zmień osoby = 4 na osoby = 5 i uruchom. Ile zapłacicie?',answer:'110',inputLabel:'Kwota (zł)',explain:'22 · 5 = 110 zł. Zmieniasz jedną liczbę, a program sam liczy resztę — po to są zmienne.',hint:'Zmień liczbę w drugiej linii i kliknij „Uruchom”.'}]}
   ]},
  {id:'input',label:'input i f-string',title:'f-string i input(): program pyta, Ty odpowiadasz',grouping:'solo',
   intro:'Najpierw ułóż z gotowych linii program, który podsumuje mecze gracza. Potem napraw program, który zamiast 120 minut wypisuje bardzo długą liczbę.',
   reading:{title:'f-string i input() — tekst to nie liczba',paragraphs:['f-string to tekst z literą f przed cudzysłowem. W nawiasach klamrowych wpisujesz nazwę zmiennej, a Python wstawia tam jej wartość. Gdy imie = "Ola", to print(f"Cześć, {imie}!") wypisze: Cześć, Ola!','input("Jak masz na imię? ") zadaje pytanie i czeka na odpowiedź. Tutaj wpisujesz ją wcześniej w pole „Dane wejściowe”. Odpowiedź zawsze jest tekstem (str), nawet gdy składa się z cyfr. Żeby na niej liczyć, zamień ją na liczbę: int(…) daje liczbę całkowitą, a float(…) liczbę z kropką.'],
    example:{question:'Przykład rozwiązany: wiek = input("Wiek: "), użytkownik wpisuje 15. Jak policzyć wiek za rok?',answer:'wiek to tekst "15", więc wiek + 1 kończy się błędem „Tekst + liczba”. Poprawnie: wiek = int(input("Wiek: ")), a potem wiek + 1 → 16.'}},
   ...note(10,'Układanka: pułapki to print bez litery f (wypisze dosłownie {nick}) i procent w cudzysłowie (tekst zamiast działania). Potem naprawa godzin: niech każdy najpierw uruchomi program i zobaczy 222… — to moment „aha”. Zapytaj klasę, skąd tyle dwójek, zanim ktoś poprawi. Feedback: testy mówią, czego oczekiwano, poprawka to jedna funkcja int().','Dlaczego "2" * 60 daje 222…, a nie 120?','Bo input() dało tekst "2", a tekst razy liczba to powtórzenie tekstu. Po int() mamy liczbę 2 i zwykłe mnożenie.','Zamiana na liczbę w złym miejscu: int(godziny) w osobnej linii bez przypisania (godziny = int(godziny)); float tam, gdzie wynik ma być bez .0.','Szybsi: zmień program tak, żeby przeliczał minuty do końca lekcji: ile minut zostało, jeśli lekcja trwa 45 minut, a minęło X minut (input).'),
   activities:[
    {type:'pythonLab',id:'py-parsons',mode:'parsons',points:3,file:'mecze.py',title:'Układanka: wizytówka meczów z f-stringiem',
     prompt:'Ułóż program, który wypisze dwie linie: `Kot_Bonifacy: wygrane 18 z 24` i `Skuteczność: 75.0 %`.\n\nKlikaj linie, żeby dodać je do programu. Strzałki ↑ ↓ zmieniają kolejność. Dwie linie to pułapki, zostaw je.',
     solution:'nick = "Kot_Bonifacy"\nwygrane = 18\nmecze = 24\nprocent = wygrane / mecze * 100\nprint(f"{nick}: wygrane {wygrane} z {mecze}")\nprint(f"Skuteczność: {procent} %")\n',
     distractors:['print("{nick}: wygrane {wygrane} z {mecze}")','procent = "wygrane / mecze * 100"'],
     tests:[{output:'Kot_Bonifacy: wygrane 18 z 24\nSkuteczność: 75.0 %',label:'Program wypisuje wizytówkę i skuteczność 75.0 %'}],
     hints:['Python czyta od góry. Najpierw muszą powstać zmienne, potem działanie, które z nich korzysta, a na końcu print.','Porównaj linie, które wyglądają prawie tak samo. Jedna para różni się literą f, druga cudzysłowem wokół działania.','Kolejność: nick, wygrane, mecze, procent, dwa razy print. Bez litery f Python wypisze dosłownie {nick}, a działanie w cudzysłowie to tylko tekst.']},
    {type:'pythonLab',id:'py-hours',mode:'code',points:3,file:'godziny.py',title:'Napraw: godziny gry na minuty',input:true,stdin:['2'],
     prompt:'Program ma przeliczyć godziny na minuty. W polu „Dane wejściowe” jest już odpowiedź: 2. Kliknij „Uruchom” i zobacz dziwny wynik. Popraw pierwszą linię, żeby wyszło „2 h to 120 minut”, i kliknij „Sprawdź”.',
     starter:'godziny = input("Ile godzin gry? ")\nminuty = godziny * 60\nprint(f"{godziny} h to {minuty} minut")\n',
     solution:'godziny = int(input("Ile godzin gry? "))\nminuty = godziny * 60\nprint(f"{godziny} h to {minuty} minut")\n',
     tests:[{stdin:['2'],contains:['2 h to 120 minut'],label:'2 godziny'},{stdin:['5'],contains:['5 h to 300 minut'],label:'5 godzin'},{stdin:['0'],contains:['0 h to 0 minut'],label:'0 godzin'}],
     hints:['Popatrz na wynik. Python nie pomnożył, tylko skleił tekst. Skąd w zmiennej godziny wziął się tekst?','Odpowiedź z input() trzeba zamienić na liczbę, zanim zaczniesz liczyć. Całe input(…) włóż do nawiasu int( ).','Zamień tekst na liczbę w pierwszej linii: `godziny = int(input("Ile godzin gry? "))`'],
     questions:[{q:'Dlaczego przed poprawką wyszło 222222…?',options:['Python skleił tekst "2" sześćdziesiąt razy','Python źle mnoży duże liczby','Program pomnożył 2 przez 60 kilka razy','W programie brakuje drugiego print'],correct:[0],explain:'Tekst razy liczba powtarza tekst: "ha" * 3 = "hahaha". int() zamienia tekst "2" na liczbę 2 i mnożenie działa normalnie.',hint:'Policz w myślach dwójki w wyniku. Dlaczego jest ich akurat tyle, ile minut ma godzina?'}]}
   ]},
  {id:'napisz',label:'Napisz sam',title:'Napisz sam: kalkulator kieszonkowego',grouping:'solo',
   intro:'Program ma zapytać, ile dostajesz kieszonkowego na tydzień i przez ile tygodni odkładasz. Potem ma wypisać, ile uzbierasz. Krok 1 jest gotowy. Trzy pozostałe napiszesz Ty.',
   reading:{title:'Plan programu w 3 krokach',paragraphs:['Każdy prosty program ma ten sam szkielet: wczytaj dane (input i zamiana na liczbę), policz (działanie na zmiennych), wypisz wynik (print z f-stringiem).','Nie musisz pisać wszystkiego naraz. Dopisz jedną linię, uruchom, sprawdź, dopisz kolejną. W polu „Dane wejściowe” są już dwie odpowiedzi: 35 i 4 — każda linia trafia do kolejnego input().']},
   ...note(9,'Praca samodzielna z podpowiedziami stopniowanymi (każda kosztuje trochę punktów). Krąż i pytaj: „Który krok z komentarzy już masz?”. Uczniowie, którzy skończą, odpowiadają na pytanie o rok odkładania i mogą dopisać bonus (np. ile zostanie po kupnie gry za 90 zł). Kto utknie po wszystkich podpowiedziach i dwóch próbach — może odsłonić rozwiązanie (dostaje wtedy ¼ punktów).','Ile input() jest w Twoim programie i skąd każde bierze odpowiedź?','Dwa: pierwsze bierze pierwszą linię z pola „Dane wejściowe” (35), drugie — drugą (4).','Brak int() przy drugim input (wynik 35353535); inne słowa w print niż w poleceniu — testy sprawdzają dokładny tekst „Przez 4 tyg. uzbierasz 140 zł”.','Bonus: dodaj trzecie input — cena gry — i wypisz, ile zostanie albo ile brakuje (sama różnica, bez if).'),
   activities:[
    {type:'pythonLab',id:'py-pocket',mode:'code',points:5,file:'kieszonkowe.py',title:'Kalkulator kieszonkowego',input:true,stdin:['35','4'],
     prompt:'Linie z # to komentarze z planem. Pod krokiem 2, 3 i 4 dopisz po jednej linii programu. Wynik ma wyglądać dokładnie tak: `Przez 4 tyg. uzbierasz 140 zł`. Liczby w wyniku zależą od tego, co wpiszesz.',
     starter:KIESZONKOWE_START,
     solution:KIESZONKOWE_START.replace('odkładasz:\n','odkładasz:\ntygodnie = int(input("Ile tygodni? "))\n').replace('sumę:\n','sumę:\nsuma = tygodniowo * tygodnie\n').replace('140 zł\n','140 zł\nprint(f"Przez {tygodnie} tyg. uzbierasz {suma} zł")\n'),
     tests:[{stdin:['35','4'],contains:['Przez 4 tyg. uzbierasz 140 zł'],label:'35 zł przez 4 tygodnie'},{stdin:['50','10'],contains:['Przez 10 tyg. uzbierasz 500 zł'],label:'50 zł przez 10 tygodni'},{stdin:['20','1'],contains:['Przez 1 tyg. uzbierasz 20 zł'],label:'20 zł przez 1 tydzień'}],
     hints:['Krok 2 to bliźniak kroku 1. Przepisz tamtą linię, ale zmienną nazwij tygodnie i zadaj inne pytanie.','Krok 3: nowa zmienna suma to kwota na tydzień razy liczba tygodni. Krok 4: print z literą f, a w nawiasach klamrowych nazwy dwóch zmiennych.','Krok 2: `tygodnie = int(input("Ile tygodni? "))`. Krok 3: `suma = tygodniowo * tygodnie`. Krok 4 zacznij tak: `print(f"Przez {tygodnie} tyg. uzbierasz` i dokończ tak samo z sumą.'],
     questions:[{q:'Ile uzbierasz, odkładając 35 zł tygodniowo przez cały rok (52 tygodnie)?',answer:'1820',accept:['1 820'],inputLabel:'Kwota (zł)',explain:'35 · 52 = 1820 zł. Wpisz w polu danych 35 i 52, a program policzy to za Ciebie.',hint:'Zmień drugą linię w polu „Dane wejściowe” na 52 i uruchom.'}],
     summary:'Kalkulator kieszonkowego: {passed}/{total} testów',successText:'Twój pierwszy program od zera działa!'}
   ]},
  {id:'result',label:'Wynik',title:'Twój wynik: Python odpalony?',grouping:'solo',
   intro:'Ostatnie pytanie, samoocena i karta wyniku do pokazania nauczycielowi.',
   ...note(5,'Pytanie wyjściowe o input(). Zbierz odpowiedzi na pytanie, dlaczego trzeba int(). Zapowiedź: na następnej lekcji program zacznie podejmować decyzje — bilet ulgowy czy normalny, stać mnie czy nie (if/else).','Dlaczego wynik input() trzeba zamienić na liczbę?','Bo input() zawsze daje tekst. Żeby liczyć, trzeba go zamienić: int() albo float().','Uczniowie myślą, że Python „sam zgadnie”, że to liczba, bo wpisano cyfry.','Zapytaj, jak program powinien zareagować, gdy ktoś wpisze „dużo” zamiast liczby — wrócimy do tego za dwie lekcje (sprawdzanie danych).'),
   activities:[
    choice('py-exit','Program ma dwie linie: metry = input("Ile metrów? "), a potem cm = metry * 100. Po wpisaniu 2 wychodzi rząd stu dwójek. Co poprawisz?',['Pierwszą linię: metry = int(input("Ile metrów? "))','Drugą linię: cm = int(metry * 100)','Drugą linię: cm = "metry" * 100','Pierwszą linię: metry = "input(Ile metrów?)"'],[0],'int() trzeba dać tam, gdzie tekst wchodzi do programu. int(metry * 100) działa za późno: najpierw powstaje sto sklejonych dwójek, a potem z nich ogromna liczba.','Tekst trzeba zamienić na liczbę przed mnożeniem, a nie po nim. W której linii to zrobisz?'),
    {type:'resultCard',id:'result',title:'Pierwsze programy w Pythonie — wynik',sources:['py-r1','py-r2','py-card','py-quotes','py-trace','py-cinema','py-parsons','py-hours','py-pocket','py-exit'],badges:[
     {min:0,name:'Print w budowie',text:'Python już Cię zna, ale jeszcze się dogadujecie. Wróć do karty gracza i przewidywania — tam wszystko się zaczyna.'},
     {min:0.5,name:'Gracz z kodem',text:'Zmienne, print i input działają. Jeszcze kilka zielonych testów i kieszonkowe policzy się samo.'},
     {min:0.85,name:'Programista z kieszonkowym',text:'Program pyta, liczy i ładnie wypisuje. Tak wygląda początek każdej aplikacji.'}
    ]}
   ]}
 ],
 exitTicket:'Umiesz uruchomić program w Pythonie, wypisać tekst i liczby przez print, przechowywać dane w zmiennych (int, float, str), wczytać je przez input() z zamianą na liczbę i ładnie wypisać wynik f-stringiem. Następnym razem: program podejmuje decyzje.'
};
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = organizeSolo(lessonForSolo);
export default normalizeLessonReferences(referencedLesson);
