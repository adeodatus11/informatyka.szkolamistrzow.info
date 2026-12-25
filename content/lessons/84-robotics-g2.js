import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "84",
 "grade": 2,
 "order": 27,
 "title": "Projekt „Zamknij okno”",
 "subtitle": "Zaczyna padać, a okno zostało otwarte. Zaprogramujesz mechanizm, który je zamknie i ostrzeże dźwiękiem.",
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
  "student": "Pracujesz samodzielnie w symulatorze. Zaczynasz od programu, który rusza serwem zawsze, i uczysz go czekać na właściwy moment.",
  "teacher": "Pokaż jeden wiersz tabeli z trzema wejściami i zapytaj o oba polecenia. Potem uczniowie pracują sami.",
  "grouping": "Samodzielnie. Chętni mogą porównać z sąsiadem tabelę dla scenariusza „Przycisk bezpieczeństwa”.",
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
  "Czytam stan okna z kontaktronu i łączę go z czujnikiem deszczu.",
  "Wysyłam zgodne polecenia do serwa i buzzera z jednej decyzji.",
  "Sprawdzam, czy STOP zatrzymuje ruch, a zamknięte okno nie jest dociskane."
 ],
 "materials": [
  "Komputer z przeglądarką; Python i mikrokontroler działają lokalnie, bez konta.",
  "Projektor do krótkiego pokazu decyzji i odczytów."
 ],
 "teacherGuide": {
  "preparation": "Przed dzwonkiem otwórz etap Laboratorium, żeby Python zdążył się załadować. Kąty 0° i 90° to umowne polecenia, a nie ruch prawdziwej ramy okna. Symulator nie potwierdza bezpieczeństwa prawdziwego układu, a uczniowie nie pracują z instalacją 230 V. Jeśli szkoła ma zestawy micro:bit lub Arduino, DO WERYFIKACJI ze sprzętem w pracowni: zakres kąta serwa, jego zasilanie i siłę potrzebną do ruchu. Opisy metod COVE sprawdzono 25.10.2026.",
  "summary": "Uczeń łączy trzy wejścia w jedną decyzję i steruje nią dwoma urządzeniami. Karta daje najwyżej 10 pkt: 1 za wiersz tabeli, 8 za program i 1 za rozbudowę o noc. Pytanie powtórkowe nie jest punktowane. Karta dotyczy symulacji."
 },
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Wróć na chwilę do pompy z dwoma progami",
   "intro": "W tym projekcie poznasz nowe czujniki i nowe urządzenia. Zanim to zrobisz, sprawdź, co pamiętasz o sterowaniu, które nie przełącza się bez przerwy.",
   "grouping": "solo",
   "reading": {
    "title": "Co zbudujesz w tej lekcji",
    "paragraphs": [
     "Program dostanie trzy informacje: czy pada, czy okno jest otwarte i czy ktoś wcisnął STOP. Na tej podstawie ruszy mechanizmem okna i włączy dźwięk.",
     "Tu nie będzie dwóch progów, bo każdy odczyt to tylko 0 albo 1. Zostanie za to zasada, że zabezpieczenie jest ważniejsze od ruchu."
    ]
   },
   "duration": 4,
   "teacherNotes": "Po odpowiedziach narysuj oś z progami 30% i 50% i zapytaj o jeden odczyt pośrodku. Wystarczą dwie minuty. Zapowiedz, że dziś czujniki dają tylko 0 lub 1.",
   "askStudents": "Dlaczego czujnik deszczu, który daje tylko 0 lub 1, nie potrzebuje dwóch progów?",
   "expectedAnswers": "Nie ma wartości pośrednich, więc nie ma odczytu, który waha się wokół progu.",
   "commonMistakes": "Uczeń myśli, że histereza to nazwa czujnika. Przypomnij pompę, która między progami robi to, co robiła.",
   "optionalExtension": "Wymień dwa urządzenia domowe z czujnikiem, który daje tylko „tak” albo „nie”.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r84-recall",
     "question": "Pompa miała progi 30% i 50%. Co robił program, gdy odczyt był między nimi?",
     "options": [
      "Wyłączał pompę",
      "Pytał o nowy próg",
      "Nie zmieniał stanu"
     ],
     "correct": [
      2
     ],
     "explanation": "Między progami nie ma powodu do zmiany, więc pompa robi to, co robiła. To właśnie histereza. W projekcie z oknem ważniejsza będzie kolejność i łączenie warunków.",
     "hint": "Przypomnij sobie odczyt 31% tuż po 29%. Czy pompa wtedy stanęła?"
    }
   ]
  },
  {
   "id": "model",
   "label": "Model",
   "title": "Ustal polecenia dla jednego wiersza tabeli",
   "intro": "Program ma dwa wyjścia i za każdym razem musi wysłać polecenie do obu. Prześledź to najpierw bez pisania kodu.",
   "grouping": "solo",
   "reading": {
    "title": "Kontaktron, serwo i buzzer, czyli czym steruje program",
    "paragraphs": [
     "Kontaktron to czujnik z magnesem na ramie okna. Gdy okno się uchyla, magnes się oddala i program czyta okno = 1. Zamknięte okno daje 0.",
     "Serwo to silnik, który ustawia się pod zadanym kątem. Tutaj 90° znaczy „zamykaj”, a 0° znaczy „nie ruszaj”. Buzzer to brzęczyk. Ma dźwięczeć tylko wtedy, gdy okno się zamyka, żeby ktoś zdążył zabrać rękę.",
     "Okno zamykamy, gdy pada, jest otwarte i nikt nie trzyma przycisku STOP."
    ]
   },
   "duration": 7,
   "teacherNotes": "Pokaż na prawdziwym oknie w sali, gdzie byłby magnes kontaktronu. Przeczytaj na głos przypadek „pada, otwarte, STOP wolny” i ustalcie oba polecenia. Pytanie uczniowie rozwiązują sami.",
   "askStudents": "Po co programowi kontaktron, skoro wie już, że pada?",
   "expectedAnswers": "Żeby nie dociskać zamkniętego okna. Bez niego serwo pracowałoby przez cały deszcz.",
   "commonMistakes": "Uczeń czyta okno = 1 jako „okno zamknięte”. Zapisz na tablicy 1 = otwarte i wróć do przykładu.",
   "optionalExtension": "Wypisz wszystkie kombinacje trzech wejść 0/1. Przy ilu z nich serwo ma się ruszyć?",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r84-model",
     "question": "Odczyty: deszcz = 1, okno = 0, stop = 0. Które polecenia są właściwe?",
     "options": [
      "Serwo 90°, buzzer włączony",
      "Serwo 0°, buzzer wyłączony",
      "Serwo 0°, buzzer włączony"
     ],
     "correct": [
      1
     ],
     "explanation": "Pada, ale okno jest już zamknięte, więc nie ma czego zamykać. Serwo nie rusza, a skoro nie ma ruchu, buzzer milczy.",
     "hint": "Sprawdź, co oznacza okno = 0. Czy jest jeszcze co zamykać?"
    }
   ]
  },
  {
   "id": "lab",
   "label": "Laboratorium",
   "title": "Zamknij okno tylko wtedy, gdy trzeba",
   "intro": "Kod startowy wysyła serwu 90° w każdej próbie. Uruchom oba scenariusze i wypisz wiersze, w których okno nie powinno się ruszać. Dopisz warunki i sprawdź całość. Skończysz, gdy oba scenariusze będą miały ✓.",
   "grouping": "solo",
   "reading": {
    "title": "Jedna decyzja, dwa polecenia",
    "paragraphs": [
     "Serwo i buzzer mają działać razem. Policz decyzję raz, zapisz ją w zmiennej i użyj w obu poleceniach. Wtedy poprawka w jednym miejscu działa wszędzie.",
     "Python potrafi wybrać jedną z dwóch liczb w jednej linii: cena = 5 if uczen else 10. Gdy uczen jest prawdą, cena wynosi 5, a w innym przypadku 10. Możesz też użyć zwykłego if i else."
    ]
   },
   "duration": 23,
   "teacherNotes": "Uruchom z klasą pierwszy scenariusz i poproś o wskazanie wierszy, w których serwo rusza niepotrzebnie. Przy pracy własnej pytaj o jeden wiersz naraz. Najczęściej brakuje warunku z przyciskiem STOP.",
   "askStudents": "W których wierszach serwo dostaje 90°, choć okno nie powinno się ruszać?",
   "expectedAnswers": "Tam, gdzie nie pada albo okno jest już zamknięte, oraz w pierwszym wierszu drugiego scenariusza, gdzie wciśnięto STOP.",
   "commonMistakes": "Uczeń poprawia tylko serwo, a buzzer zostawia włączony na stałe. Pokaż kolumnę z poleceniami i zapytaj, czy dźwięk ma sens bez ruchu.",
   "optionalExtension": "Narysuj schemat blokowy tej decyzji z trzema pytaniami, na które odpowiada się tak lub nie.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "robotLab",
     "id": "r84-lab",
     "title": "Sterownik okna",
     "mode": "code",
     "points": 8,
     "project": "window"
    }
   ]
  },
  {
   "id": "transfer",
   "label": "Nowy przypadek",
   "title": "Zamykaj okno także na noc",
   "intro": "Domownicy proszą o zmianę: okno ma się zamykać, gdy pada albo gdy jest noc. Wybierz warunek, który to zapewni.",
   "grouping": "solo",
   "reading": {
    "title": "Kiedy użyć or i po co nawias",
    "paragraphs": [
     "Słowo or znaczy „wystarczy jedno z nich”. Zapis sobota or niedziela jest prawdziwy w oba dni weekendu, a and nie byłby prawdziwy nigdy.",
     "Python łączy and wcześniej niż or, podobnie jak mnoży przed dodawaniem. Gdy or ma się wykonać najpierw, weź tę część w nawias."
    ]
   },
   "duration": 7,
   "teacherNotes": "Poproś, by uczniowie sprawdzili każdą odpowiedź dla pogodnej nocy z otwartym oknem. Kto ma wątpliwości, podstawia 0 i 1 w zeszycie. Wróć do porównania z mnożeniem i dodawaniem.",
   "askStudents": "Które z czterech warunków muszą być spełnione zawsze, a z których wystarczy jeden?",
   "expectedAnswers": "Zawsze: okno otwarte i STOP niewciśnięty. Wystarczy jedno z dwojga: deszcz albo noc.",
   "commonMistakes": "Uczeń łączy wszystko słowem and, bo „tak było w laboratorium”. Zapytaj, czy okno zamknie się w suchą noc.",
   "optionalExtension": "Usuń nawias z poprawnej odpowiedzi i znajdź przypadek, w którym program zadziała inaczej.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r84-transfer",
     "question": "Który warunek zamyka otwarte okno w deszczu albo w nocy i nadal słucha przycisku STOP?",
     "options": [
      "deszcz and noc and okno and not stop",
      "(deszcz or noc) and okno and not stop",
      "(deszcz or noc) and okno and stop"
     ],
     "correct": [
      1
     ],
     "explanation": "Wystarczy deszcz albo noc, dlatego w nawiasie jest or. Otwarte okno i niewciśnięty STOP są potrzebne zawsze, więc łączy je and.",
     "hint": "Sprawdź każdy zapis dla suchej nocy: deszcz 0, noc 1, okno 1, stop 0. Który jest prawdziwy?"
    }
   ]
  },
  {
   "id": "result",
   "label": "Wynik",
   "title": "Odbierz kartę projektu okna",
   "intro": "Sprawdź punkty i zaznacz przy celach, co już umiesz. Potem odpowiedz jednym zdaniem na pytanie końcowe.",
   "grouping": "solo",
   "reading": {
    "title": "Czego symulator nie sprawdził",
    "paragraphs": [
     "Program wysłał właściwe polecenia, ale symulator nie wie, czy prawdziwe serwo ma dość siły, żeby domknąć ramę.",
     "W prawdziwym mechanizmie potrzebne byłyby jeszcze próby z oknem, które się zacięło, i ze słabą baterią."
    ]
   },
   "duration": 4,
   "teacherNotes": "Zapytaj dwie osoby o wiersz, który najdłużej nie pasował do kryteriów. Podkreśl, że poprawny program i sprawny mechanizm to dwie różne rzeczy.",
   "askStudents": "Co jeszcze trzeba sprawdzić, zanim taki mechanizm trafi na prawdziwe okno?",
   "expectedAnswers": "Siłę serwa, zasilanie, zachowanie przy przeszkodzie i to, czy STOP działa bez opóźnienia.",
   "commonMistakes": "Uczeń uznaje 8 punktów za dowód, że urządzenie jest bezpieczne. Przypomnij, że symulator sprawdza tylko polecenia.",
   "optionalExtension": "Zaproponuj, jak program mógłby wykryć, że okno się zacięło.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "resultCard",
     "id": "result",
     "title": "Okno gotowe na burzę",
     "sources": [
      "r84-model",
      "r84-lab",
      "r84-transfer"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Serwo już się rusza",
       "text": "Znajdź wiersz, w którym ruch jest niepotrzebny."
      },
      {
       "min": 0.5,
       "name": "Okno reaguje na część sytuacji",
       "text": "Sprawdź zamknięte okno i przycisk STOP."
      },
      {
       "min": 0.85,
       "name": "Okno pilnuje się samo",
       "text": "Program zamyka je w porę i słucha przycisku STOP."
      }
     ]
    }
   ]
  }
 ],
 "exitTicket": "Dlaczego program sprawdza kontaktron, chociaż wie już, że pada deszcz?"
};
export default normalizeLessonReferences(referencedLesson);
