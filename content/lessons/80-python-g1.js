import {note, choice} from '../schema.js';
import {normalizeLessonReferences} from '../lesson-references.js';

const referencedLesson = {
 id:'80',grade:1,order:52,title:'Wykonywanie operacji na elementach listy w języku Python',
 subtitle:'Rekord, ranking, średnia i lista finalistów. Wszystko z jednej listy wyników turnieju.',
 topic:'Operacje na liście i pętla po elementach.',icon:'code',tags:['Python','testy','własny program'],duration:45,
 curriculum:'I.1, I.3, II.1, II.2',
 format:{
  name:'Przewiduj → zmień → ułóż → napraw → napisz',
  student:'Prowadzisz szkolny turniej. Każdy program pracuje na wynikach graczy: szuka rekordu, układa ranking, liczy średnią i wybiera finalistów.',
  teacher:'Zacznij od pytania, co da się odczytać z trzech wyników bez kalkulatora. Potem pokaż, że Python ma na to gotowe funkcje, a tam, gdzie ich brakuje, zostaje pętla. Przy własnej funkcji poproś o przejście przez listę palcem, zanim uczeń napisze pierwszą linię.',
  grouping:'Samodzielnie przy komputerze. Możesz poprosić sąsiada o wyjaśnienie błędu, bez przejmowania klawiatury.',
  methods:[
   {name:'Modelowanie',url:'https://metodyka.covepolska.pl/metoda-modelowanie.html'},
   {name:'Ocenianie kształtujące i poprawa',url:'https://metodyka.covepolska.pl/metoda-ocenianie-ksztaltujace.html'}
  ]
 },
 objectives:['Liczę sumę, minimum, maksimum i średnią.','Sortuję listę bez zmiany oryginału.','Filtruję listę pętlą i warunkiem.'],
 materials:['Komputer z przeglądarką; bez konta i instalacji Pythona.'],
 teacherGuide:{
  preparation:'Przed dzwonkiem otwórz etap 2, żeby przeglądarka pobrała Pythona. Klucz: przewidywanie [5, 10, 20], 20, 5. Ranking: sorted(wyniki, reverse=True). Układanka: suma narasta i daje 35, pułapka ją nadpisuje. Naprawa: warunek dla pustej listy przed dzieleniem i return 0. Finaliści: pusta lista, pętla, warunek z >=, append, return za pętlą.',
  summary:'Uczeń odczytuje rekord i najsłabszy wynik, układa ranking malejąco, sumuje listę w pętli, zabezpiecza średnią przed pustą listą i pisze funkcję wybierającą finalistów. Pytanie na wyjście: dlaczego średniej pustej listy nie da się policzyć? Następna lekcja: znaki i teksty.'
 },
 sections:[
  {id:'start',label:'Start',title:'Turniej skończony, czas na wyniki',grouping:'solo',
   intro:'Masz listę wyników turnieju. Trzeba podać rekord, ułożyć ranking i wskazać finalistów. Najpierw jedno pytanie o indeksy.',
   reading:{title:'Co można zrobić z listą liczb',paragraphs:[
    'Przy trzech wynikach rekord widzisz od razu. Przy trzystu już nie. Dla Pythona to żadna różnica: jedna linia kodu działa tak samo na krótkiej i na bardzo długiej liście.',
    'Do najczęstszych pytań są gotowe funkcje. Gdy potrzebujesz czegoś nietypowego, przechodzisz listę pętlą, element po elemencie.'
   ]},
   ...note(2,'Podyktuj trzy wyniki: 20, 5, 10. Zapytaj o rekord, sumę i ranking. Klasa odpowiada w kilka sekund, a potem zapytaj o trzysta wyników. Powtórka o indeksie jest bez notatek i bez oceny.','O co można zapytać, mając listę wyników całego turnieju?','O rekord, najsłabszy wynik, średnią, kolejność miejsc i o to, kto przeszedł dalej.','Podanie indeksu 1 dla pierwszego elementu.','Niech uczeń wymyśli pytanie do listy, na które nie wystarczy jedna gotowa funkcja.'),
   activities:[
    choice('80-recall','Powtórka: playlista ma 8 piosenek. Jaki indeks ma pierwsza z nich?',['1','-1','0'],[2],'Indeksy liczysz od zera, więc pierwsza piosenka ma 0, a ósma 7. Indeks -1 wskazuje ostatnią.','Wróć myślą do rzędu szafek z poprzedniej lekcji. Od jakiej liczby zaczynała się numeracja?')
   ]},
  {id:'model',label:'Przewiduj i zmień',title:'Znajdź rekord i ułóż ranking',grouping:'solo',
   intro:'Przewidź, co trzy funkcje odczytają z listy wyników. Potem zmień ranking tak, żeby zaczynał się od najlepszego gracza.',
   reading:{title:'Gotowe funkcje do pracy z listą',paragraphs:[
    'Trzy osoby przebiegły ten sam odcinek: czasy = [31, 28, 40]. min(czasy) daje najmniejszą liczbę, czyli 28. max(czasy) daje największą, czyli 40.',
    'sorted(czasy) układa liczby od najmniejszej: [28, 31, 40]. To nowa lista. Pierwotna lista czasy dalej wygląda tak samo jak przedtem.',
    'Kolejność odwraca dopisek w nawiasie: sorted(czasy, reverse=True) daje [40, 31, 28]. Słowo reverse znaczy „odwróć”.'
   ],example:{question:'Kto wygrał bieg i jak go znaleźć?',answer:'W biegu wygrywa najkrótszy czas, więc szukasz min(czasy), czyli 28. W grze na punkty byłoby odwrotnie: rekord to max.'}},
   ...note(10,'Pokaż na głos jedną funkcję, sorted, i od razu zapytaj, jak wygląda teraz stara lista. Resztę uczniowie sprawdzają sami. Jeśli test drugi jest czerwony, uczeń zmienił listę wyniki zamiast rankingu.','Jak wygląda lista wyniki po użyciu sorted?','Tak samo jak przedtem: 20, 5, 10. sorted buduje nową listę.','Ręczne przepisanie liczb w linii 1. Ranking się zgadza, ale test sprawdza też, czy oryginał został bez zmian.','Dopisz linię, która z rankingu wycina dwa najlepsze wyniki.'),
   activities:[
    {type:'pythonLab',id:'80-predict',mode:'predict',points:2,title:'Co Python odczyta z wyników?',
     prompt:'Program wypisze trzy linie. Wpisz każdą osobno. Listę zapisz tak, jak robi to Python: w nawiasie kwadratowym, ze spacją po przecinku. Kliknij „Uruchom i porównaj”.',
     code:'wyniki = [20, 5, 10]\nprint(sorted(wyniki))\nprint(max(wyniki))\nprint(min(wyniki))\n',predictRows:3,
     explain:'Linia 2 układa liczby od najmniejszej, stąd `[5, 10, 20]`. Linia 3 wypisuje największą, czyli 20, a linia 4 najmniejszą, czyli 5. Lista `wyniki` nadal zaczyna się od 20, bo `sorted` jej nie rusza.'},
    {type:'pythonLab',id:'80-change',mode:'code',points:3,file:'80-change.py',title:'Zrób ranking od najlepszego',
     prompt:'Ranking zaczyna się teraz od najsłabszego gracza. Zmień linię 2 tak, żeby pierwszy był najlepszy wynik. Lista `wyniki` ma zostać bez zmian. Kliknij „Sprawdź”.',
     starter:'wyniki = [20, 5, 10]\nranking = sorted(wyniki)\n',
     solution:'wyniki = [20, 5, 10]\nranking = sorted(wyniki, reverse=True)\n',
     tests:[{call:'ranking',expected:'[20, 10, 5]',label:'Ranking od najlepszego wyniku'},{call:'wyniki',expected:'[20, 5, 10]',label:'Lista wyniki bez zmian'}],
     hints:['Zajrzyj do przykładu z czasami. Co pojawiło się w nawiasie, gdy kolejność miała się odwrócić?','Dopisek stoi za nazwą listy, po przecinku. Nie usuwaj samego `sorted`.','Linia 2 kończy się tak: `sorted(wyniki, reverse=…)`. W miejscu kropek wpisz True, wielką literą.']}
   ]},
  {id:'arrange',label:'Ułóż program',title:'Ułóż pętlę, która sumuje punkty',grouping:'solo',
   intro:'Drużyna zdobyła 20, 5 i 10 punktów. Złóż pętlę, która doda wszystkie wyniki. Tak działa w środku gotowa funkcja sum.',
   reading:{title:'Pętla po elementach listy',paragraphs:[
    'for czas in czasy: bierze z listy po jednym elemencie. W pierwszym obrocie czas to 31, w drugim 28, w trzecim 40. Nie potrzebujesz range ani indeksów.',
    'Nazwę po for wymyślasz samodzielnie. Najczytelniej jest, gdy lista ma nazwę w liczbie mnogiej, a element w pojedynczej.'
   ]},
   ...note(8,'Każ uczniom zapisać na kartce wartość sumy po każdym obrocie: 0, 20, 25, 35. Potem układają klocki. Przy pułapce zapytaj, co zostanie w sumie po ostatnim obrocie.','Ile razy wykona się linia wewnątrz pętli i skąd to wiesz?','Trzy razy, bo lista ma trzy elementy. Pętla bierze każdy z nich raz.','Ustawienie suma = 0 w pętli. Suma zeruje się wtedy przy każdym obrocie i na końcu zostaje 10.','Zapytaj, jak zmienić ten program, żeby liczył, ile wyników jest większych od 8.'),
   activities:[
    {type:'pythonLab',id:'80-par',mode:'parsons',points:3,title:'Układanka: suma punktów drużyny',
     prompt:'Ułóż program, który doda wszystkie wyniki i na końcu wypisze 35. Strzałka → dodaje wcięcie linii wewnątrz pętli. Jedna linia to pułapka. Potem kliknij „Sprawdź układankę”.',
     solution:'wyniki = [20, 5, 10]\nsuma = 0\nfor wynik in wyniki:\n    suma = suma + wynik\nprint(suma)\n',
     tests:[{output:'35',label:'Suma 20, 5 i 10'}],
     distractors:['    suma = wynik'],
     hints:['Zanim pętla ruszy, muszą istnieć dwie rzeczy: lista wyników i suma, która zaczyna się od zera.','W pętli do dotychczasowej sumy dochodzi kolejny wynik. Linia, która zapomina o poprzedniej sumie, to pułapka. Wypisanie stoi za pętlą, bez wcięcia.']}
   ]},
  {id:'repair',label:'Napraw błąd',title:'Uratuj średnią przed pustą listą',grouping:'solo',
   intro:'Nowa drużyna jeszcze nie grała, więc jej lista wyników jest pusta. Funkcja licząca średnią przerywa wtedy pracę. Znajdź przyczynę i zabezpiecz program.',
   reading:{title:'Średnia z niczego',paragraphs:[
    'Średnia to suma podzielona przez liczbę wyników. Drużyna bez meczów ma sumę 0 i liczbę wyników 0. Takiego dzielenia nie wykona ani kalkulator, ani Python.',
    'W takim miejscu programista ustala regułę. Tu umawiamy się, że drużyna bez wyników ma średnią 0.'
   ]},
   ...note(10,'Niech uczeń sam znajdzie czerwony test i przeczyta nazwę błędu. Zapytaj, w której linii program się zatrzymał. Gdy ktoś utknie, wróć do zadania z biletem: tam też były dwie drogi i dwa return.','Dla jakich danych ta funkcja działa dobrze, a dla jakich się zatrzymuje?','Działa dla każdej listy z co najmniej jednym wynikiem. Zatrzymuje się dla pustej, bo dzieli przez zero.','Sprawdzenie warunku za linią z dzieleniem. Program zatrzymuje się wcześniej i do warunku nie dochodzi.','Zapytaj, czy zero to zawsze dobra średnia dla nowej drużyny i co innego mogłaby oddać funkcja.'),
   activities:[
    {type:'pythonLab',id:'80-fix',mode:'code',points:3,file:'80-fix.py',title:'Średnia także dla pustej listy',
     prompt:'Kliknij „Sprawdź” i zobacz, który test się nie udaje. Zmień funkcję tak, żeby dla pustej listy oddawała 0. Dla pozostałych list ma dalej liczyć zwykłą średnią.',
     starter:'def srednia(lista):\n    return sum(lista) / len(lista)\n',
     solution:'def srednia(lista):\n    if len(lista) == 0:\n        return 0\n    return sum(lista) / len(lista)\n',
     tests:[{call:'srednia([])',expected:'0',label:'Drużyna bez wyników'},{call:'srednia([3, 4, 5])',expected:'4',label:'Trzy wyniki: 3, 4 i 5'}],
     hints:['Weź pustą listę i policz `len(lista)`. Przez jaką liczbę dzieli wtedy funkcja?','Dzielenie jest w porządku, tylko nie zawsze wolno je wykonać. Nad nim dopisz warunek, który rozpozna pustą listę.','Warunek to `if len(lista) == 0:`. Pod nim, z głębszym wcięciem, oddaj umówioną wartość. Linia z dzieleniem zostaje na dole.']}
   ]},
  {id:'project',label:'Napisz sam',title:'Napisz funkcję, która wybierze finalistów',grouping:'solo',
   intro:'Do finału wchodzi każdy, kto ma co najmniej tyle punktów, ile wynosi próg. Napisz funkcję, która z listy wyników wybierze tylko te, które przechodzą dalej.',
   reading:{title:'Wybieranie elementów z listy',paragraphs:[
    'Pusta lista to sam nawias: []. W pętli możesz do niej dopisywać kolejne elementy.',
    'Zbierzmy czasy krótsze niż 35 z listy 31, 28, 40. Zaczynasz od pustej listy. Bierzesz 31: pasuje, dopisujesz. Bierzesz 28: pasuje. Bierzesz 40: za długo, pomijasz. Zostaje [31, 28].'
   ]},
   ...note(11,'To najdłuższy program w tej lekcji, a kroki stoją w komentarzach. Uczeń realizuje je po kolei i po każdym klika „Uruchom”, żeby wyłapać literówki. Pomagaj pytaniem: co robisz z tą jedną liczbą?','Co zrobić z wynikiem dokładnie równym progowi?','Przechodzi dalej. „Co najmniej” obejmuje też sam próg, więc potrzebny jest znak >=.','return wcięte tak jak wnętrze pętli. Funkcja kończy się po pierwszym elemencie i oddaje za krótką listę.','Napisz drugą funkcję, która zwróci samą liczbę finalistów, i użyj w niej funkcji awans.'),
   activities:[
    {type:'pythonLab',id:'80-own',mode:'code',points:3,file:'80-own.py',title:'Wybierz wyniki od progu',
     prompt:'Uzupełnij funkcję według czterech komentarzy i usuń `pass`. Wyniki mają zostać w tej samej kolejności co na liście wejściowej. Wynik równy progowi też przechodzi. Trzy zielone testy kończą zadanie.',
     starter:'def awans(wyniki, prog):\n    # 1. Utwórz pustą listę na wybrane wyniki\n    # 2. Przejdź pętlą po wszystkich wynikach\n    # 3. Jeśli wynik sięga progu, dopisz go do wybranych\n    # 4. Za pętlą oddaj listę wybranych\n    pass\n',
     solution:'def awans(wyniki, prog):\n    wybrane = []\n    for wynik in wyniki:\n        if wynik >= prog:\n            wybrane.append(wynik)\n    return wybrane\n',
     tests:[{call:'awans([5, 20, 10], 10)',expected:'[20, 10]',label:'Próg 10: przechodzą dwa wyniki'},{call:'awans([], 10)',expected:'[]',label:'Nikt nie grał'},{call:'awans([9], 10)',expected:'[]',label:'Zabrakło jednego punktu'}],
     hints:['Przejdź palcem po wynikach 5, 20, 10 z progiem 10. Co robisz z każdą liczbą? To samo ma robić wnętrze pętli.','Zacznij od `wybrane = []` i pętli `for wynik in wyniki:`. W pętli postaw warunek, a pasujący wynik dopisz metodą `append`.','Wnętrze pętli to `if wynik >= prog:`, a pod nim `wybrane.append(wynik)`. Na końcu `return wybrane`, wcięte tak samo jak `for`.']}
   ]},
  {id:'result',label:'Twój wynik',title:'Sprawdź wynik i wskaż najtrudniejszy test',grouping:'solo',
   intro:'Turniej rozliczony. Zobacz swoje punkty, zaznacz samoocenę i pokaż kartę nauczycielowi.',
   reading:{title:'Gotowa funkcja czy pętla?',paragraphs:[
    'Do rekordu, sumy i rankingu wystarczy jedna gotowa funkcja. Do własnej zasady wyboru piszesz pętlę z warunkiem.',
    'Na następnej lekcji podobnie potraktujesz tekst. Policzysz litery, wytniesz fragment i zbudujesz nick.'
   ]},
   ...note(4,'Poproś o jedno zdanie o czerwonym teście: jakie dane go wywołały i co się zmieniło w kodzie. Zbierz dwa przykłady z pustą listą. To dobry most do testowania programów.','Które dane testowe najłatwiej pominąć, gdy sprawdza się taki program?','Pustą listę i wynik dokładnie na progu.','Sprawdzanie programu tylko na jednej, wygodnej liście.','Niech uczeń dopisze do funkcji awans jeszcze jeden trudny test i poda oczekiwany wynik.'),
   activities:[
    {type:'resultCard',id:'result',title:'Turniej rozliczony',sources:['80-predict','80-change','80-par','80-fix','80-own'],badges:[
     {min:0,name:'Sędzia na treningu',text:'Rekord już znajdujesz. Wróć do pętli z sumą i zapisz na kartce, co zmienia się w każdym obrocie.'},
     {min:0.5,name:'Sędzia turnieju',text:'Ranking i suma działają. Sprawdź jeszcze programy na pustej liście.'},
     {min:0.85,name:'Główny analityk ligi',text:'Rekord, ranking, średnia i finaliści. Żadna lista wyników Cię nie zaskoczy.'}
    ]}
   ]}
 ],
 exitTicket:'Powiedz własnymi słowami: co zrobi Twoja funkcja, gdy dostanie pustą listę?'
};
export default normalizeLessonReferences(referencedLesson);
