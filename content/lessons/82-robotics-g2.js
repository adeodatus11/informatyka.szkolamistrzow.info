import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "82",
 "grade": 2,
 "order": 25,
 "title": "Sterowanie nawadnianiem ogrodu – wprowadzenie do robotyki i zadanie projektowe",
 "subtitle": "Napiszesz program, który sam decyduje, kiedy włączyć pompę w ogrodzie, a kiedy ją zatrzymać.",
 "topic": "Robotyka: czujniki, program i próby",
 "icon": "code",
 "tags": [
  "robotyka",
  "Python",
  "testy"
 ],
 "duration": 45,
 "curriculum": "I.1, I.3, II.1, II.2",
 "format": {
  "name": "Mały układ, konkretna próba, poprawa",
  "student": "Pracujesz samodzielnie w symulatorze. Uruchamiasz próbę, szukasz w tabeli złego wiersza i poprawiasz program.",
  "teacher": "Pokaż na głos jedną decyzję pompy, a potem oddaj pracę uczniom. Po błędzie pytaj o wiersz tabeli, nie o kod.",
  "grouping": "Samodzielnie. Po laboratorium chętni mogą porównać swoje warunki z sąsiadem.",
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
   }
  ]
 },
 "objectives": [
  "Odróżniam czujnik od elementu wykonawczego, na przykład pompy.",
  "Piszę pętlę: odczytaj, zdecyduj, wyślij polecenie.",
  "Łączę kilka warunków słowami and i not.",
  "Sprawdzam program na progu 30%, w deszczu, w nocy i przy pustym zbiorniku."
 ],
 "materials": [
  "Komputer z przeglądarką; Python i mikrokontroler działają lokalnie, bez konta.",
  "Projektor do krótkiego pokazu decyzji i odczytów."
 ],
 "teacherGuide": {
  "preparation": "Przed dzwonkiem otwórz etap Laboratorium, żeby Python zdążył się załadować. Progi i odczyty ogrodu są wymyślone na potrzeby ćwiczenia. Symulator nie potwierdza bezpieczeństwa prawdziwego układu, a uczniowie nie pracują z instalacją 230 V. Jeśli szkoła ma zestawy micro:bit lub Arduino, DO WERYFIKACJI ze sprzętem w pracowni: nazwy poleceń, zakres napięć i sposób sterowania pompą. Opisy metod COVE sprawdzono 25.10.2026.",
  "summary": "Uczeń przechodzi od jednej decyzji na kartce do programu z czterema warunkami. Karta daje najwyżej 10 pkt: 1 za pytanie o próg, 8 za program i 1 za nowy czujnik. Pytanie powtórkowe nie jest punktowane. Karta dotyczy symulacji."
 },
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Przypomnij sobie, po co testuje się złe dane",
   "intro": "Ogród trzeba podlewać także wtedy, gdy nikogo nie ma w domu. Dziś zrobi to program. Zacznij od pytania o testowanie, bo pompa sterowana błędnym programem może się zepsuć.",
   "grouping": "solo",
   "reading": {
    "title": "Dziś program steruje pompą, a nie ułamkami",
    "paragraphs": [
     "Program będzie dostawał odczyty z czterech czujników: wilgotności ziemi, deszczu, nocy i wody w zbiorniku. Na ich podstawie włączy albo wyłączy pompę.",
     "Odczyty są wymyślone, a układ działa w symulatorze. Nie potrzebujesz płytki ani przewodów. Etap jest gotowy, gdy przy pytaniu zobaczysz poprawną odpowiedź."
    ]
   },
   "duration": 4,
   "teacherNotes": "Uczniowie odpowiadają bez notatek. Połącz mianownik 0 z pustym zbiornikiem: w obu przypadkach program musi przewidzieć daną, której wolelibyśmy nie dostać. To powtórka bez oceny.",
   "askStudents": "Jaka dana może popsuć program, który steruje pompą?",
   "expectedAnswers": "Pusty zbiornik, brak odczytu, wartość dokładnie równa progowi. W ułamkach taką daną był mianownik 0.",
   "commonMistakes": "Uczeń uważa, że test ma potwierdzić, że program działa. Pokaż, że najwięcej daje test, który może się nie udać.",
   "optionalExtension": "Wypisz trzy sytuacje, w których prawdziwa pompa w ogrodzie nie powinna ruszyć.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r82-recall",
     "question": "W lekcji o ułamkach program dostawał też mianownik 0. Po co sprawdza się go na takiej danej?",
     "options": [
      "Żeby zobaczyć, jak reaguje na złe dane",
      "Żeby szybciej skracał zwykłe ułamki",
      "Żeby wynik był zawsze liczbą całkowitą"
     ],
     "correct": [
      0
     ],
     "explanation": "Przez 0 nie można dzielić, więc bez takiego testu program kończy się błędem u użytkownika. Dziś podobną trudną daną będzie pusty zbiornik.",
     "hint": "Przypomnij sobie, co wypisuje Python, gdy każesz mu dzielić przez 0."
    }
   ]
  },
  {
   "id": "model",
   "label": "Model",
   "title": "Prześledź jedną decyzję pompy",
   "intro": "Zanim zajrzysz do kodu, przejdź jeden krok programu na sucho: odczyt, warunek, polecenie dla pompy.",
   "grouping": "solo",
   "reading": {
    "title": "Czujnik podaje liczbę, program decyduje, pompa wykonuje",
    "paragraphs": [
     "Czujnik w ziemi mierzy wilgotność i podaje liczbę, na przykład 20%. To wejście programu. Pompa dostaje polecenie „włącz” albo „wyłącz”. To wyjście, a urządzenie, które coś robi na polecenie, nazywa się elementem wykonawczym. Program działa w mikrokontrolerze, czyli w małym komputerze na jednej płytce.",
     "Liczba, przy której zmienia się decyzja, to próg. W tym ogrodzie wynosi 30%. Znak < czytaj „mniejsze niż”, a <= „mniejsze lub równe”. Odczyt 29% spełnia i wilgotnosc < 30, i wilgotnosc <= 30. Różnicę widać dopiero na samym progu."
    ]
   },
   "duration": 7,
   "teacherNotes": "Przejdź na głos przykład z odczytem 20%: czujnik, warunek, polecenie. Potem uczniowie sami odpowiadają o 30%. Jeśli odpowiedzi się rozkładają, poproś o podstawienie liczby do warunku zamiast głosowania.",
   "askStudents": "Które urządzenie w tym ogrodzie jest wejściem, a które wyjściem?",
   "expectedAnswers": "Czujnik wilgotności jest wejściem, bo podaje liczbę. Pompa jest wyjściem, bo dostaje polecenie. Przy 30% warunek < 30 jest fałszywy.",
   "commonMistakes": "Uczeń czyta < jako „do 30 włącznie”. Zapisz obok siebie 29 < 30 i 30 < 30 i zapytaj o każde osobno.",
   "optionalExtension": "Zapisz warunek, przy którym pompa ruszy także przy dokładnie 30%.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r82-model",
     "question": "Program ma warunek wilgotnosc < 30. Czujnik podaje dokładnie 30%. Jakie polecenie dostanie pompa?",
     "options": [
      "Włącz",
      "Wyłącz",
      "Żadne, bo pojawi się błąd"
     ],
     "correct": [
      1
     ],
     "explanation": "Liczba 30 nie jest mniejsza od 30, więc warunek jest fałszywy i pompa ma być wyłączona. Wartość równą progowi zawsze sprawdzaj osobno.",
     "hint": "Wstaw liczbę z czujnika w miejsce nazwy wilgotnosc. Czy takie zdanie jest prawdziwe?"
    }
   ]
  },
  {
   "id": "lab",
   "label": "Laboratorium",
   "title": "Naucz pompę omijać deszcz, noc i pusty zbiornik",
   "intro": "Kod startowy patrzy tylko na wilgotność. Wybierz scenariusz, kliknij „Uruchom próbę” i porównaj tabelę z kryteriami. Popraw program, a na końcu kliknij „Sprawdź wszystkie scenariusze”. Skończysz, gdy przy każdym scenariuszu pojawi się ✓.",
   "grouping": "solo",
   "reading": {
    "title": "Jak połączyć kilka warunków",
    "paragraphs": [
     "Słowo and znaczy „i jednocześnie”: całość jest prawdziwa tylko wtedy, gdy prawdziwa jest każda część. Słowo not odwraca odpowiedź. Zapis mam_rower and not pada znaczy: mam rower i nie pada.",
     "Czujniki deszczu, nocy i wody podają 1, gdy odpowiedź brzmi „tak”, a 0, gdy brzmi „nie”. Dopisuj po jednym warunku i po każdym uruchom próbę. Próby nie zmieniają punktów, więc możesz ich zrobić dowolnie wiele."
    ]
   },
   "duration": 23,
   "teacherNotes": "Uruchom wspólnie próbę „Sucho → mokro” i pokaż w tabeli wiersze 20% i 30%. Dalej uczniowie pracują samodzielnie. Osobę, która utknęła, poproś o wskazanie pierwszego złego wiersza. Podpowiedzi pod edytorem nie odbierają punktów, a po trzech nieudanych sprawdzeniach można zobaczyć rozwiązanie.",
   "askStudents": "W którym wierszu tabeli pompa działa, choć nie powinna? Którego czujnika program tam nie czyta?",
   "expectedAnswers": "W scenariuszu „Deszcz i pusty zbiornik”: w pierwszym wierszu pada, w drugim nie ma wody. Kod startowy czyta tylko wilgotność.",
   "commonMistakes": "Uczeń łączy warunki słowem or albo pomija not przed deszczem i nocą. Poproś, by przeczytał swój warunek jako zwykłe zdanie.",
   "optionalExtension": "Zapisz na kartce warunek dla ogrodu z dwoma zbiornikami, w którym wystarczy woda w jednym z nich.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "robotLab",
     "id": "r82-lab",
     "title": "Sterownik pompy",
     "mode": "code",
     "points": 8,
     "project": "garden"
    }
   ]
  },
  {
   "id": "transfer",
   "label": "Nowy przypadek",
   "title": "Dołóż do ogrodu czujnik mrozu",
   "intro": "Dobry program łatwo rozbudować. Sprawdź, czy umiesz dopisać kolejny warunek do tego z laboratorium.",
   "grouping": "solo",
   "reading": {
    "title": "Jedna fałszywa część zatrzymuje pompę",
    "paragraphs": [
     "W warunku z and wystarczy jedna fałszywa część, żeby całość była fałszywa. Dlatego przy pustym zbiorniku pompa stoi, nawet gdy ziemia jest zupełnie sucha.",
     "Taki warunek to blokada bezpieczeństwa. Pompa pracująca bez wody przegrzewa się i psuje, więc ochrona sprzętu jest ważniejsza niż podlewanie."
    ]
   },
   "duration": 7,
   "teacherNotes": "Uczniowie najpierw podstawiają pod każdą odpowiedź dzień z mrozem, potem dzień bez mrozu. Zbierz uzasadnienia. Kto wybrał „or”, niech sprawdzi suchy, bezmroźny dzień z deszczem.",
   "askStudents": "Jaką wartość ma mieć cały warunek w dniu z mrozem?",
   "expectedAnswers": "Fałsz, bo pompa ma stać. read(\"mroz\") daje wtedy 1, a not zamienia to na fałsz.",
   "commonMistakes": "Uczeń dopisuje czujnik bez not, bo „mróz jest ważny”. Zapytaj, kiedy taka część warunku będzie prawdziwa.",
   "optionalExtension": "Wymyśl jeszcze jeden czujnik dla ogrodu i zapisz jego część warunku.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r82-transfer",
     "question": "read(\"mroz\") podaje 1, gdy jest mróz. Pompa ma wtedy stać. Co dopiszesz na końcu warunku podlewania?",
     "options": [
      "and read(\"mroz\")",
      "and not read(\"mroz\")",
      "or not read(\"mroz\")"
     ],
     "correct": [
      1
     ],
     "explanation": "W mroźny dzień not zamienia 1 na fałsz, więc cały warunek jest fałszywy. Zapis z or włączałby pompę w każdy dzień bez mrozu, także w deszczu i bez wody.",
     "hint": "Sprawdź każdy dopisek dla dnia z mrozem, a potem dla dnia bez mrozu, w którym pada."
    }
   ]
  },
  {
   "id": "result",
   "label": "Wynik",
   "title": "Pokaż wynik i nazwij swoją poprawkę",
   "intro": "Karta zbiera punkty z pytań i laboratorium. Zaznacz przy celach, co już umiesz, i pokaż kartę nauczycielowi.",
   "grouping": "solo",
   "reading": {
    "title": "Trzy kroki, które wrócą w każdym robocie",
    "paragraphs": [
     "Każdy sterownik powtarza to samo: odczytaj czujniki, zdecyduj, wyślij polecenie. Zmieniają się tylko czujniki i urządzenia.",
     "Punkty dotyczą symulacji. Przy prawdziwej pompie trzeba by jeszcze sprawdzić zasilanie i połączenia."
    ]
   },
   "duration": 4,
   "teacherNotes": "Poproś kilka osób o jedno zdanie: który wiersz tabeli był zły i jaki warunek go naprawił. Zanotuj warunek, który sprawił klasie najwięcej kłopotu. Przyda się na początku następnej lekcji.",
   "askStudents": "Który scenariusz najdłużej nie chciał przejść i dlaczego?",
   "expectedAnswers": "Najczęściej „Deszcz i pusty zbiornik”, bo wymaga dwóch nowych warunków, w tym jednego bez not.",
   "commonMistakes": "Uczeń mówi „poprawiłem kod” bez wskazania warunku. Poproś o jeden konkretny odczyt i polecenie dla pompy.",
   "optionalExtension": "Opisz w dwóch zdaniach, jak ten sam program mógłby pilnować szklarni.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "resultCard",
     "id": "result",
     "title": "Sterownik ogrodu po testach",
     "sources": [
      "r82-model",
      "r82-lab",
      "r82-transfer"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Pompa reaguje na suszę",
       "text": "Wróć do tabeli i znajdź pierwszy wiersz niezgodny z kryteriami."
      },
      {
       "min": 0.5,
       "name": "Pompa omija część zagrożeń",
       "text": "Sprawdź jeszcze raz deszcz, noc i pusty zbiornik."
      },
      {
       "min": 0.85,
       "name": "Ogród w dobrych rękach",
       "text": "Twój program chroni pompę i podlewa wtedy, gdy trzeba."
      }
     ]
    }
   ]
  }
 ],
 "exitTicket": "Który wiersz tabeli pokazał błąd w Twoim programie? Napisz, jaki warunek go naprawił."
};
export default normalizeLessonReferences(referencedLesson);
