import {note, choice} from '../schema.js';
import {normalizeLessonReferences} from '../lesson-references.js';

const referencedLesson = {
 id:'78',grade:1,order:50,title:'Funkcje niezwracające wartości w języku Python',
 subtitle:'Ekran startowy, powitanie gracza, komunikat z punktami. Takie funkcje niczego nie liczą, tylko coś robią.',
 topic:'Funkcja może wykonywać czynność.',icon:'code',tags:['Python','testy','własny program'],duration:45,
 curriculum:'I.1, I.3, II.1, II.2',
 format:{
  name:'Przewiduj → zmień → ułóż → napraw → napisz',
  student:'Budujesz komunikaty do gry. Zaczynasz od jednego napisu na starcie, a kończysz na funkcji, która wypisuje wynik dowolnego gracza.',
  teacher:'Pokaż dwie osobne chwile: Python zapamiętuje funkcję, a dopiero potem ją wykonuje. Zapytaj, co wypisze sama definicja bez wywołania. Dalej uczniowie pracują sami, a Ty pytasz o liczbę linii w konsoli i o to, skąd wzięła się każda z nich.',
  grouping:'Samodzielnie przy komputerze. Możesz poprosić sąsiada o wyjaśnienie błędu, bez przejmowania klawiatury.',
  methods:[
   {name:'Przypominanie i powroty',url:'https://metodyka.covepolska.pl/metoda-przypominanie-i-powroty.html'},
   {name:'Modelowanie',url:'https://metodyka.covepolska.pl/metoda-modelowanie.html'}
  ]
 },
 objectives:['Definiuję funkcję bez parametrów.','Wywołuję funkcję wykonującą czynność.','Wyjaśniam, skąd bierze się None.'],
 materials:['Komputer z przeglądarką; bez konta i instalacji Pythona.'],
 teacherGuide:{
  preparation:'Przed dzwonkiem otwórz etap 2, żeby przeglądarka pobrała Pythona. Klucz: przewidywanie Start gry. Zmiana: tekst Gotowe i dopisane wywołanie baner() bez wcięcia. Układanka: pułapką jest samo słowo pokaz bez nawiasu. Naprawa: w ostatniej linii zostaje start() bez print. Własna funkcja: print(f"{nick}: {punkty} pkt").',
  summary:'Uczeń uruchamia funkcję bez parametrów, dopisuje brakujące wywołanie, układa powitanie gracza, usuwa zbędne None i pisze funkcję z komunikatem o punktach. Pytanie na wyjście: skąd bierze się None na ekranie? Następna lekcja: lista jednowymiarowa.'
 },
 sections:[
  {id:'start',label:'Start',title:'Funkcja, która po prostu coś robi',grouping:'solo',
   intro:'Gra pokazuje ten sam ekran startowy po włączeniu, po przegranej i po powrocie z menu. Napis powstaje w jednym miejscu, w funkcji. Najpierw jedno pytanie z poprzedniej lekcji.',
   reading:{title:'Nie każda funkcja liczy',paragraphs:[
    'Funkcja koszt_grupy oddawała liczbę. Funkcja print działa inaczej: pokazuje tekst i na tym kończy pracę. Niczego Ci nie oddaje.',
    'Dziś napiszesz funkcje tego drugiego rodzaju. Wypiszą powitanie, komunikat albo wynik gracza.'
   ]},
   ...note(2,'Zapytaj, w ilu miejscach gry pojawia się ten sam ekran startowy. Potem krótka powtórka o return, bez notatek. Osobom, które wybrały wyświetlanie, przypomnij bilet z testem „otrzymano None”.','Co wygodniej poprawić: jeden napis w funkcji czy ten sam napis w pięciu miejscach?','Jeden napis w funkcji. Po zmianie nowy tekst pojawi się wszędzie tam, gdzie ją wywołujesz.','Uczeń utożsamia return z wypisaniem na ekran.','Niech uczeń poda trzy czynności z ulubionej gry, które mogłyby być osobnymi funkcjami.'),
   activities:[
    choice('78-recall','Powtórka: co robi linia return 5 w funkcji?',['Wyświetla liczbę 5 na ekranie','Powtarza funkcję 5 razy','Oddaje 5 do dalszych obliczeń'],[2],'return przekazuje wartość do miejsca, w którym funkcja została wywołana. Na ekranie nic się nie pojawi, dopóki nie użyjesz print.','Przypomnij sobie funkcję z biletem do kina. Cena była na ekranie, a test i tak pokazywał None. Czego brakowało?')
   ]},
  {id:'model',label:'Przewiduj i zmień',title:'Uruchom ekran startowy i zmień napis',grouping:'solo',
   intro:'Pierwszy program wypisuje napis na starcie gry. Przewidź jego wynik. W drugim ktoś napisał funkcję, ale nikt jej nie uruchomił.',
   reading:{title:'Definicja i wywołanie to dwie różne chwile',paragraphs:[
    'def alarm(): zaczyna funkcję, która nie potrzebuje danych, dlatego nawias jest pusty. Pod spodem, z wcięciem, stoi print("Uwaga!"). Python zapamiętuje te linie i jeszcze niczego nie wypisuje.',
    'Napis pojawi się dopiero po wywołaniu: alarm(). Nawias jest konieczny, bo samo słowo alarm niczego nie uruchamia. Wywołanie stoi bez wcięcia, pod funkcją.'
   ],example:{question:'Co wypisze program, w którym pod funkcją trzy razy stoi alarm()?',answer:'Trzy linie, w każdej „Uwaga!”. Jedna definicja wystarczy na dowolną liczbę wywołań.'}},
   ...note(10,'Pokaż palcem na ekranie kolejność: linia 1 i 2 zapamiętane, linia 3 uruchamia funkcję, Python wraca do linii 2. Potem uczniowie pracują sami. W drugim zadaniu nie mów o brakującym wywołaniu, pozwól im zobaczyć pustą konsolę.','Dlaczego konsola w drugim zadaniu jest na początku pusta?','Kod zawiera samą definicję. Nikt nie wywołał funkcji baner.','Wywołanie z wcięciem. Trafia wtedy do środka funkcji i nadal nic się nie dzieje.','Wywołaj baner() trzy razy przez pętlę for i przewidź liczbę linii.'),
   activities:[
    {type:'pythonLab',id:'78-predict',mode:'predict',points:2,title:'Co zobaczy gracz po starcie?',
     prompt:'Przeczytaj program i wpisz, co pojawi się na ekranie. Potem kliknij „Uruchom i porównaj”.',
     code:'def baner():\n    print("Start gry")\nbaner()\n',predictRows:1,
     explain:'Linie 1 i 2 Python tylko zapamiętuje. Linia 3 to wywołanie: dopiero teraz wykonuje się wcięty `print` i na ekranie pojawia się napis Start gry. Cudzysłów mówi, że to tekst, więc sam się nie wypisuje.'},
    {type:'pythonLab',id:'78-change',mode:'code',points:3,file:'78-change.py',title:'Zmień napis i uruchom funkcję',
     prompt:'Gra ma teraz pokazać napis `Gotowe`. Kliknij „Uruchom”: konsola jest pusta, bo funkcji nikt nie wywołał. Zmień tekst w cudzysłowie i dopisz pod funkcją linię, która ją uruchomi. Na końcu kliknij „Sprawdź”.',
     starter:'def baner():\n    print("Start gry")\n',
     solution:'def baner():\n    print("Gotowe")\nbaner()\n',
     tests:[{output:'Gotowe',label:'Na ekranie jest jedna linia: Gotowe'}],
     hints:['Potrzebne są dwie zmiany: nowy tekst w linii 2 i jedna nowa linia. Porównaj swój kod z programem z poprzedniego zadania.','Funkcję uruchamia jej nazwa z nawiasem. Nowa linia ma stać pod funkcją, bez wcięcia.','W linii 3 wpisz `baner()`. Zacznij od samego lewego brzegu.']}
   ]},
  {id:'arrange',label:'Ułóż program',title:'Ułóż powitanie dla Oli',grouping:'solo',
   intro:'Gra wita każdego po nicku. Złóż program, który wypisze „Cześć Ola”, a po zmianie jednego słowa przywita kogoś innego.',
   reading:{title:'Funkcja z danymi, ale bez wyniku',paragraphs:[
    'Taka funkcja też może mieć parametr. W def ocena(przedmiot): słowo przedmiot czeka na dane. Wywołanie ocena("fizyka") podaje tekst, więc argument stoi w cudzysłowie.',
    'print z przecinkiem wypisuje obie części i sam wstawia między nie spację.'
   ]},
   ...note(8,'Poproś, żeby uczeń przed układaniem wskazał, gdzie kończy się funkcja, a gdzie zaczyna jej użycie. Jeśli większość wybiera klocek bez nawiasu, uruchomcie go razem i obejrzyjcie pustą konsolę.','Po czym poznasz, która linia należy do funkcji, a która już nie?','Po wcięciu. Wcięty print jest w funkcji, a wywołanie stoi przy lewym brzegu.','Wybór klocka z samą nazwą, bez nawiasu. Python nie zgłasza błędu, ale też nic nie wypisuje.','Zapytaj, jak przywitać trzy osoby, nie pisząc trzech funkcji.'),
   activities:[
    {type:'pythonLab',id:'78-par',mode:'parsons',points:3,title:'Układanka: powitanie gracza',
     prompt:'Ułóż funkcję `pokaz` i jej wywołanie, żeby na ekranie pojawiło się „Cześć Ola”. Jedna linia to pułapka. ← → zmieniają wcięcie. Potem kliknij „Sprawdź układankę”.',
     solution:'def pokaz(nick):\n    print("Cześć", nick)\npokaz("Ola")\n',
     tests:[{output:'Cześć Ola',label:'Powitanie Oli'}],
     distractors:['pokaz'],
     hints:['Najpierw Python musi poznać funkcję, dopiero potem można jej użyć. Która linia pójdzie na górę?','Wypisywanie należy do funkcji, więc dostaje wcięcie. Na dole, bez wcięcia, stoi linia, która podaje funkcji imię.']}
   ]},
  {id:'repair',label:'Napraw błąd',title:'Usuń tajemnicze None z ekranu gry',grouping:'solo',
   intro:'Gra miała wypisać jedno słowo. Pod spodem pojawia się jednak None i gracze pytają, co to znaczy. Znajdź linię, która je wypisuje.',
   reading:{title:'Skąd się bierze None',paragraphs:[
    'Funkcja bez return oddaje None, czyli „nic”. Zwykle tego nie widać. Spróbuj w myślach: x = print("Hej"). Na ekranie jest Hej, a w zmiennej x zostaje None.',
    'None samo w sobie nie jest błędem. Zobaczysz je na ekranie, gdy wywołanie takiej funkcji ktoś wstawi do nawiasu innego polecenia print.'
   ]},
   ...note(10,'Najpierw „Uruchom” i odczytanie konsoli. Poproś, żeby uczeń pokazał, która część linii 3 wypisała pierwszą linię, a która drugą. Nie podawaj poprawki, zanim ktoś tego nie nazwie.','Ile razy ten program coś wypisuje i dlaczego?','Dwa razy. Raz robi to print wewnątrz start, a drugi raz print z linii 3, który wypisuje oddane None.','Usunięcie print z wnętrza funkcji. Na ekranie zostaje wtedy samo None.','Zamień funkcję tak, żeby używała return "Gra". Sprawdź, która wersja linii 3 działa teraz poprawnie.'),
   activities:[
    {type:'pythonLab',id:'78-fix',mode:'code',points:3,file:'78-fix.py',title:'Usuń niepotrzebne None',
     prompt:'Kliknij „Uruchom” i zobacz dwie linie w konsoli. Zmień jedną linię kodu tak, żeby zostało samo słowo Gra. Potem kliknij „Sprawdź”.',
     starter:'def start():\n    print("Gra")\nprint(start())\n',
     solution:'def start():\n    print("Gra")\nstart()\n',
     tests:[{output:'Gra',label:'Na ekranie jest tylko słowo Gra'}],
     hints:['W programie są dwa polecenia `print`. Które z nich wypisało Gra, a które None?','Funkcja start sama dba o napis na ekranie. Zewnętrzny `print` w linii 3 wypisuje to, co ona oddała, czyli None.','W linii 3 zostaw samo wywołanie: nazwę funkcji z pustym nawiasem.']}
   ]},
  {id:'project',label:'Napisz sam',title:'Napisz komunikat z wynikiem gracza',grouping:'solo',
   intro:'Po każdej rundzie gra pokazuje nick i punkty. Napisz funkcję, która zrobi to dla dowolnego gracza.',
   reading:{title:'Plan funkcji komunikat',paragraphs:[
    'Funkcja dostaje dwie dane: nick i punkty. Ma wypisać jedną linię, w której wartości stoją w ustalonym miejscu: nick, dwukropek, spacja, punkty i skrót pkt.',
    'Najwygodniej zrobić to f-stringiem: przed cudzysłowem stawiasz literę f, a w klamrach wpisujesz nazwy zmiennych. f"{miasto}, {stopnie} st." dla miasta Gdynia i 18 stopni daje tekst: Gdynia, 18 st.'
   ]},
   ...note(11,'Dwa wywołania są już w kodzie, uczeń pisze tylko wnętrze funkcji. Przy czerwonym teście każ porównać konsolę z wzorem znak po znaku, zwłaszcza spację przed dwukropkiem.','Dlaczego ta funkcja nie potrzebuje return?','Jej zadaniem jest pokazać tekst. Nikt nie używa jej wyniku w dalszych obliczeniach.','Wypisanie z przecinkami, np. print(nick, ":", punkty). Python dodaje wtedy spację przed dwukropkiem.','Dopisz trzecie wywołanie dla siebie. Zadanie zostaje zaliczone, więc zrób to po zielonym teście.'),
   activities:[
    {type:'pythonLab',id:'78-own',mode:'code',points:3,file:'78-own.py',title:'Komunikat dla gracza',
     prompt:'W miejscu `pass` napisz linię, która wypisze nick i punkty. Dwa wywołania na dole są gotowe, nie zmieniaj ich. Na ekranie mają być dokładnie dwie linie: `Ola: 7 pkt` oraz `Jan: 0 pkt`.',
     starter:'def komunikat(nick, punkty):\n    pass\n\nkomunikat("Ola", 7)\nkomunikat("Jan", 0)\n',
     solution:'def komunikat(nick, punkty):\n    print(f"{nick}: {punkty} pkt")\n\nkomunikat("Ola", 7)\nkomunikat("Jan", 0)\n',
     tests:[{output:'Ola: 7 pkt\nJan: 0 pkt',label:'Dwa komunikaty: Ola i Jan'},{call:'komunikat("Ada", 3) is None',expected:'True',label:'Funkcja niczego nie oddaje'}],
     hints:['Ta funkcja ma coś pokazać na ekranie. Którego polecenia użyjesz: `print` czy `return`?','Użyj f-stringa: litera f przed cudzysłowem, a nazwy parametrów w nawiasach klamrowych. Dwukropek i pkt wpisz jako zwykły tekst.','Zacznij tak: `print(f"{nick}: …")`. W miejscu kropek brakuje punktów i słowa pkt. Zachowaj wcięcie.']}
   ]},
  {id:'result',label:'Twój wynik',title:'Sprawdź wynik i wyjaśnij None',grouping:'solo',
   intro:'Zobacz, ile punktów dały komunikaty do gry. Zaznacz samoocenę i pokaż kartę nauczycielowi.',
   reading:{title:'Oddaje czy pokazuje?',paragraphs:[
    'Zanim napiszesz funkcję, zapytaj: czy program będzie dalej liczył na tym wyniku? Jeśli tak, potrzebujesz return. Jeśli wystarczy napis na ekranie, użyj print.',
    'Na następnej lekcji w jednej zmiennej zmieścisz całą listę zakupów albo wszystkie oceny z przedmiotu.'
   ]},
   ...note(4,'Zapytaj trzy osoby, skąd wzięło się None w grze. Odpowiedź ma zawierać słowo „oddaje”. Pytanie, które sprawiło kłopot, wróci na starcie następnej lekcji.','Wymień jedną funkcję, która powinna mieć return, i jedną, która go nie potrzebuje.','Np. obliczenie średniej potrzebuje return. Wypisanie menu gry go nie potrzebuje.','Uznanie None za komunikat o błędzie.','Niech uczeń zaprojektuje na kartce ekran końcowy gry: nazwę funkcji, parametry i dokładny tekst.'),
   activities:[
    {type:'resultCard',id:'result',title:'Komunikaty do gry',sources:['78-predict','78-change','78-par','78-fix','78-own'],badges:[
     {min:0,name:'Ekran ładowania',text:'Funkcje są gotowe do startu, ale część jeszcze czeka na wywołanie. Wróć do etapu „Przewiduj i zmień”.'},
     {min:0.5,name:'Głos w grze',text:'Twoje komunikaty już się wyświetlają. Dokończ zadania, w których test jest czerwony.'},
     {min:0.85,name:'Reżyser komunikatów',text:'Każdy gracz widzi swój wynik, a na ekranie nie ma ani jednego zbędnego None.'}
    ]}
   ]}
 ],
 exitTicket:'Powiedz własnymi słowami: kiedy na ekranie pojawia się None?'
};
export default normalizeLessonReferences(referencedLesson);
