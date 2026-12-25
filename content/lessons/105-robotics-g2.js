import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "105",
 "grade": 2,
 "order": 30,
 "title": "Budowanie robota – tworzenie oprogramowania",
 "subtitle": "Rover-2 ma połączone przewody, ale nie wie, co robić. Napiszesz program, dzięki któremu ominie przeszkodę, znajdzie linię i posłucha STOP.",
 "topic": "Robotyka: czujniki, program i próby",
 "icon": "code",
 "tags": [
  "robotyka",
  "Python",
  "testy"
 ],
 "duration": 45,
 "curriculum": "I.1, I.3, II.1, II.2, IV.1",
 "format": {
  "name": "Mały układ, konkretna próba, poprawa",
  "student": "Pracujesz samodzielnie. Wczytujesz połączenia z poprzedniej lekcji, piszesz program i sprawdzasz go w dwóch scenariuszach.",
  "teacher": "Najpierw kolejność reguł na jednym przykładzie, potem kod. Po błędzie pytaj, która reguła powinna była wygrać.",
  "grouping": "Samodzielnie. Chętni mogą przed pisaniem kodu opowiedzieć sąsiadowi reguły w kolejności.",
  "methods": [
   {
    "name": "Przypominanie i powroty",
    "url": "https://metodyka.covepolska.pl/metoda-przypominanie-i-powroty.html"
   },
   {
    "name": "Modelowanie",
    "url": "https://metodyka.covepolska.pl/metoda-modelowanie.html"
   },
   {
    "name": "Ocenianie kształtujące i poprawa",
    "url": "https://metodyka.covepolska.pl/metoda-ocenianie-ksztaltujace.html"
   },
   {
    "name": "Problem, przypadek, projekt",
    "url": "https://metodyka.covepolska.pl/metoda-problem-projekt-przypadek.html"
   }
  ]
 },
 "objectives": [
  "Układam reguły robota od najważniejszej: STOP, przeszkoda, linia, jazda prosto.",
  "Steruję mocą dwóch silników liczbami od 0 do 100.",
  "Sprawdzam program na granicy 20 cm i w sytuacji, gdy pasują dwie reguły."
 ],
 "materials": [
  "Komputer z przeglądarką; Python i mikrokontroler działają lokalnie, bez konta.",
  "Projektor do krótkiego pokazu decyzji i odczytów."
 ],
 "teacherGuide": {
  "preparation": "Przed dzwonkiem otwórz etap Laboratorium, żeby Python zdążył się załadować. Uczniowie potrzebują pliku Rover-2-polaczenia.json z poprzedniej lekcji. Kto go nie ma, klika „Odtwórz model Rover-2”. Symulator pokazuje moc silników, ale nie rysuje toru jazdy. Symulator nie potwierdza bezpieczeństwa prawdziwego układu, a uczniowie nie pracują z instalacją 230 V. Jeśli szkoła ma zestawy micro:bit lub Arduino, DO WERYFIKACJI ze sprzętem w pracowni: zakres mocy silników, sterownik i miejsce do bezpiecznej jazdy. Opisy metod COVE sprawdzono 25.10.2026.",
  "summary": "Uczeń zapisuje cztery reguły ruchu w jednej instrukcji if. Karta daje najwyżej 10 pkt: 1 za wybór reguły, 8 za program i 1 za miejsce nowego warunku. Pytanie powtórkowe nie jest punktowane. Karta dotyczy symulacji."
 },
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Przypomnij sobie drogę prądu do silnika",
   "intro": "Robot z poprzedniej lekcji ma już wszystkie przewody. Zanim napiszesz program, przypomnij sobie, do czego trafią jego polecenia.",
   "grouping": "solo",
   "reading": {
    "title": "Co Rover-2 będzie umiał po tej lekcji",
    "paragraphs": [
     "Pojedzie prosto po linii, skręci przed przeszkodą, poszuka linii, gdy ją zgubi, i stanie po wciśnięciu STOP.",
     "Przygotuj plik Rover-2-polaczenia.json. Jeśli go nie masz, w laboratorium odtworzysz ten sam model jednym przyciskiem."
    ]
   },
   "duration": 4,
   "teacherNotes": "Poproś o odszukanie pliku z połączeniami już teraz, zanim zacznie się programowanie. Pytanie o sterownik omów krótko, pokazując schemat z poprzedniej lekcji.",
   "askStudents": "Którędy biegnie polecenie od programu do koła?",
   "expectedAnswers": "Program, pin D5 albo D6, sterownik silników, silnik, koło.",
   "commonMistakes": "Uczeń pomija sterownik i mówi, że pin kręci silnikiem. Przypomnij, że pin daje tylko słaby sygnał.",
   "optionalExtension": "Wskaż na schemacie, które części robota przestaną działać po odłączeniu 5 V.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r105-recall",
     "question": "Dlaczego silniki Rover-2 są podłączone przez sterownik, a nie wprost do pinów płytki?",
     "options": [
      "Bo pin potrafi tylko czytać dane",
      "Bo sterownik mierzy odległość",
      "Bo pin daje za mało prądu"
     ],
     "correct": [
      2
     ],
     "explanation": "Pin wysyła słaby sygnał z poleceniem. Sterownik zamienia go na prąd z zasilania 5 V, który wystarcza silnikom.",
     "hint": "Porównaj, ile prądu potrzebuje dioda, a ile kręcący się silnik."
    }
   ]
  },
  {
   "id": "model",
   "label": "Model",
   "title": "Wybierz regułę, która wygrywa",
   "intro": "Robot często widzi kilka rzeczy naraz. Zanim napiszesz kod, ustal, którą regułę ma wtedy wykonać.",
   "grouping": "solo",
   "reading": {
    "title": "Cztery reguły w stałej kolejności",
    "paragraphs": [
     "Reguły czytaj od góry: STOP zatrzymuje oba silniki, przeszkoda 20 cm od robota lub bliżej każe skręcić, brak linii każe jej szukać, a w każdym innym przypadku robot jedzie prosto. Wykonuje się tylko pierwsza, która pasuje.",
     "Silnik dostaje liczbę od 0 do 100, czyli procent mocy. Płytka bardzo szybko włącza i wyłącza prąd: przy 30 płynie on przez 30% czasu. Ten sposób nazywa się PWM.",
     "Robot skręca, gdy koła mają różną moc. Jeśli kręci się tylko prawe, skręca w lewo."
    ]
   },
   "duration": 7,
   "teacherNotes": "Zapisz cztery reguły na tablicy i czytaj je od góry dla odczytu z pustą drogą. Uczniowie sami rozstrzygają przypadek z przeszkodą i brakiem linii. Pokaż ręką, jak skręca pojazd z jednym kręcącym się kołem.",
   "askStudents": "Co zrobi robot, gdy droga jest wolna, linia widoczna, a STOP niewciśnięty?",
   "expectedAnswers": "Pojedzie prosto, oba silniki dostaną 30. Trzy wcześniejsze reguły nie pasują.",
   "commonMistakes": "Uczeń łączy dwie reguły i podaje średnią mocy. Podkreśl, że wykonuje się dokładnie jedna reguła.",
   "optionalExtension": "Dobierz moc obu silników tak, żeby robot skręcał łagodnie w prawo.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r105-model",
     "question": "Odczyty: odległość 10 cm, linia = 0, STOP = 0. Co zrobi robot?",
     "options": [
      "Poszuka linii: lewy 20, prawy 0",
      "Skręci: lewy 0, prawy 30",
      "Pojedzie prosto: oba 30"
     ],
     "correct": [
      1
     ],
     "explanation": "Pasują dwie reguły: przeszkoda i brak linii. Przeszkoda jest wyżej na liście, więc wygrywa, a robot nie sprawdza już linii.",
     "hint": "Czytaj reguły od góry i zatrzymaj się na pierwszej, która pasuje do odczytów."
    }
   ]
  },
  {
   "id": "lab",
   "label": "Laboratorium",
   "title": "Zapisz cztery reguły w programie",
   "intro": "Wczytaj plik z połączeniami albo odtwórz model. Kod startowy każe robotowi zawsze jechać prosto. Uruchom oba scenariusze, znajdź wiersze, w których to błąd, i dopisz reguły. Skończysz, gdy oba scenariusze będą miały ✓.",
   "grouping": "solo",
   "reading": {
    "title": "Dlaczego jeden ciąg if, elif, else",
    "paragraphs": [
     "Dwie osobne instrukcje if wykonują się jedna po drugiej, więc druga może zmienić to, co ustawiła pierwsza. Robot dostałby polecenie STOP, a chwilę później polecenie jazdy.",
     "W jednym ciągu if, elif, else wykona się tylko jeden przypadek. Dopisuj reguły po jednej i po każdej uruchom próbę."
    ]
   },
   "duration": 23,
   "teacherNotes": "Uruchom z klasą kod startowy i pokaż w tabeli wiersz 15 cm: robot jedzie prosto w przeszkodę. Potem praca własna. Gdy ktoś ma dobre reguły w złej kolejności, poproś o przeczytanie wiersza, w którym wciśnięto STOP.",
   "askStudents": "W którym wierszu widać, że reguły są w złej kolejności?",
   "expectedAnswers": "W wierszu, do którego pasują dwie reguły: 10 cm i brak linii, albo wciśnięty STOP przy widocznej linii.",
   "commonMistakes": "Uczeń pisze < 20 zamiast <= 20 albo zapomina o diodzie przy STOP. Odeślij do wiersza z odczytem 20 cm i do kolumny z poleceniami.",
   "optionalExtension": "Zapisz na kartce, jak zmieni się tabela, gdy regułę linii postawisz przed przeszkodą.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "robotLab",
     "id": "r105-lab",
     "title": "Program dla Rover-2",
     "mode": "code",
     "points": 8,
     "project": "rover",
     "requiresWiring": true
    }
   ]
  },
  {
   "id": "transfer",
   "label": "Nowy przypadek",
   "title": "Dołóż zwalnianie przed przeszkodą",
   "intro": "Robot ma jeszcze zwalniać, zanim dojedzie do przeszkody. Wybierz miejsce, w którym nowy warunek zadziała.",
   "grouping": "solo",
   "reading": {
    "title": "Gdy odczyt pasuje do dwóch warunków",
    "paragraphs": [
     "Wyobraź sobie kasę biletową: dzieci do 7 lat wchodzą za darmo, a do 18 lat ze zniżką. Jeśli program najpierw sprawdzi wiek <= 18, sześciolatek zapłaci za bilet.",
     "Komputer nie szuka najlepszego warunku, tylko pierwszego prawdziwego."
    ]
   },
   "duration": 7,
   "teacherNotes": "Najpierw przeczytajcie przykład z biletami. Potem uczniowie sprawdzają odczyt 15 cm dla każdego z trzech miejsc i sami wybierają odpowiedź.",
   "askStudents": "Co zrobi robot przy 15 cm, jeśli najpierw sprawdzi warunek <= 40?",
   "expectedAnswers": "Tylko zwolni i pojedzie prosto w przeszkodę, bo do warunku <= 20 już nie dojdzie.",
   "commonMistakes": "Uczeń ustawia warunki rosnąco według ważności, nie zakresu, i nie sprawdza konkretnej liczby. Poproś o podstawienie 15 i 30.",
   "optionalExtension": "Zapisz warunki dla trzech stref: skręt do 20 cm, wolna jazda do 40 cm i szybka jazda dalej.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r105-transfer",
     "question": "Przy 40 cm lub bliżej robot ma zwolnić, a przy 20 cm lub bliżej skręcić. Gdzie wstawisz elif read(\"odleglosc\") <= 40?",
     "options": [
      "Przed warunkiem ze STOP",
      "Przed warunkiem <= 20",
      "Po warunku <= 20"
     ],
     "correct": [
      2
     ],
     "explanation": "Odczyt 15 cm spełnia oba warunki, a wygrywa wcześniejszy. Dlatego <= 20 musi stać przed <= 40. Inaczej robot tylko by zwolnił i uderzył w przeszkodę.",
     "hint": "Podstaw 15 cm. Który warunek zadziała pierwszy przy każdym ustawieniu?"
    }
   ]
  },
  {
   "id": "result",
   "label": "Wynik",
   "title": "Odbierz kartę programisty robota",
   "intro": "Sprawdź punkty i zaznacz przy celach, co już umiesz. To ostatnia lekcja z robotami w tej klasie.",
   "grouping": "solo",
   "reading": {
    "title": "Od pompy do robota według jednego planu",
    "paragraphs": [
     "Ogród, okno, radio i Rover-2 działają według tego samego planu: odczytaj, zdecyduj, wyślij polecenie. Zmieniała się tylko liczba czujników i reguł.",
     "Prawdziwy robot dodałby poślizg kół, rozładowaną baterię i niedokładne czujniki. Dlatego po symulacji zawsze jest próba na podłodze."
    ]
   },
   "duration": 4,
   "teacherNotes": "Zapytaj, który z projektów był najtrudniejszy i dlaczego. Odpowiedzi podpowiedzą, czy przed następnym programowaniem powtórzyć warunki, czy pamięć stanu.",
   "askStudents": "Która reguła była najtrudniejsza do sprawdzenia i na jakim odczycie to zobaczyłeś lub zobaczyłaś?",
   "expectedAnswers": "Najczęściej przeszkoda dokładnie 20 cm od robota albo wiersz z przeszkodą i brakiem linii jednocześnie.",
   "commonMistakes": "Uczeń ocenia program po jednym udanym scenariuszu. Pokaż, że drugi scenariusz sprawdza zupełnie inną regułę.",
   "optionalExtension": "Zaprojektuj piątą regułę robota i wskaż jej miejsce na liście.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "resultCard",
     "id": "result",
     "title": "Rover-2 gotowy do jazdy",
     "sources": [
      "r105-model",
      "r105-lab",
      "r105-transfer"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Silniki dostają polecenia",
       "text": "Znajdź wiersz, w którym robot jedzie prosto, choć nie powinien."
      },
      {
       "min": 0.5,
       "name": "Robot zna część reguł",
       "text": "Sprawdź kolejność i odczyt dokładnie 20 cm."
      },
      {
       "min": 0.85,
       "name": "Robot podejmuje dobre decyzje",
       "text": "STOP, przeszkoda i linia są obsłużone we właściwej kolejności."
      }
     ]
    }
   ]
  }
 ],
 "exitTicket": "Robot widzi przeszkodę i jednocześnie gubi linię. Skąd program wie, co zrobić?"
};
export default normalizeLessonReferences(referencedLesson);
