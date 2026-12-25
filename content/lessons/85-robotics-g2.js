import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "85",
 "grade": 2,
 "order": 28,
 "title": "Projekt „Wycisz radio”",
 "subtitle": "Ktoś dzwoni albo zaczyna mówić, a radio samo cichnie. Zaprogramujesz je tak, żeby nie wracało przy każdej krótkiej przerwie.",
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
  "student": "Pracujesz samodzielnie w symulatorze. Szukasz odczytu, przy którym radio wraca za wcześnie, i poprawiasz program.",
  "teacher": "Zacznij od pytania, kiedy radio ma wrócić, a nie od słowa histereza. Uczniowie znają je już z ogrodu.",
  "grouping": "Samodzielnie. Pytanie o gniazdko w etapie „Nowy przypadek” warto omówić z całą klasą.",
  "methods": [
   {
    "name": "Problem, przypadek, projekt",
    "url": "https://metodyka.covepolska.pl/metoda-problem-projekt-przypadek.html"
   },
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
  "Steruję przekaźnikiem i diodą na podstawie odczytu hałasu.",
  "Pamiętam stan radia między progami 50 i 70 oraz po zwolnieniu STOP.",
  "Wyjaśniam, dlaczego udany test programu nie pozwala podłączyć układu do gniazdka."
 ],
 "materials": [
  "Komputer z przeglądarką; Python i mikrokontroler działają lokalnie, bez konta.",
  "Projektor do krótkiego pokazu decyzji i odczytów."
 ],
 "teacherGuide": {
  "preparation": "Przed dzwonkiem otwórz etap Laboratorium, żeby Python zdążył się załadować. Hałas jest podany w umownych jednostkach od 0 do 100, nie w decybelach. Symulator nie potwierdza bezpieczeństwa prawdziwego układu, a uczniowie nie pracują z instalacją 230 V. Jeśli szkoła ma zestawy micro:bit lub Arduino, DO WERYFIKACJI ze sprzętem w pracowni: typ modułu przekaźnika, jego zasilanie i bateryjny odbiornik zamiast sieci. Opisy metod COVE sprawdzono 25.10.2026.",
  "summary": "Uczeń przenosi dwa progi z ogrodu na radio i dodaje przycisk STOP z pamięcią. Karta daje najwyżej 10 pkt: 1 za odczyt na progu, 8 za program i 1 za decyzję o bezpieczeństwie. Pytanie powtórkowe nie jest punktowane. Karta dotyczy symulacji."
 },
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Przypomnij sobie, co robi przycisk STOP",
   "intro": "W projekcie okna STOP zatrzymywał serwo. W tej lekcji ten sam przycisk wyciszy radio, więc zacznij od sprawdzenia, jak działał.",
   "grouping": "solo",
   "reading": {
    "title": "Co ma robić radio",
    "paragraphs": [
     "Radio gra, dopóki w pokoju jest dość cicho. Gdy robi się głośno, program je wycisza, a dioda pokazuje, że to celowe.",
     "Kłopot pojawia się w krótkich przerwach w rozmowie. Bez dobrego programu radio wracałoby po każdym zdaniu."
    ]
   },
   "duration": 4,
   "teacherNotes": "Poproś o wskazanie odczytu, który w tym przypadku zdecydował. Osobie, która nie robiła projektu okna, wystarczy zasada: STOP jest ważniejszy od pogody.",
   "askStudents": "Dlaczego STOP sprawdza się przed innymi warunkami?",
   "expectedAnswers": "Człowiek może widzieć coś, czego czujniki nie zmierzą. Jego decyzja ma pierwszeństwo.",
   "commonMistakes": "Uczeń uważa, że STOP tylko wyłącza dźwięk. W projekcie okna blokował ruch i sygnał jednocześnie.",
   "optionalExtension": "Wskaż w domu urządzenie z przyciskiem, który przerywa pracę niezależnie od programu.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r85-recall",
     "question": "Pada, okno jest otwarte, ale ktoś trzyma przycisk STOP. Co wysyłał program z projektu okna?",
     "options": [
      "Serwo 90°, bo pada deszcz",
      "Serwo 0°, bo STOP blokuje ruch",
      "Serwo 90°, ale bez buzzera"
     ],
     "correct": [
      1
     ],
     "explanation": "STOP zatrzymuje ruch bez względu na pogodę. Dziś ten sam przycisk od razu wyciszy radio.",
     "hint": "Pomyśl, po co mechanizm ma taki przycisk, skoro są już czujniki."
    }
   ]
  },
  {
   "id": "model",
   "label": "Model",
   "title": "Sprawdź, co się dzieje dokładnie na progu",
   "intro": "Radio też ma dwa progi, ale działa odwrotnie niż pompa: wysoki odczyt wyłącza, a niski włącza.",
   "grouping": "solo",
   "reading": {
    "title": "Przekaźnik włącza radio, dioda mówi, że je wyciszono",
    "paragraphs": [
     "Przekaźnik to włącznik, którym steruje program, a nie Twój palec. Polecenie True włącza radio, a False je wycisza. Dioda świeci odwrotnie: wtedy, gdy radio milczy.",
     "Program wycisza radio powyżej 70 i włącza je poniżej 50. Słowa „powyżej” i „poniżej” nie obejmują samego progu. Przy 50 włączone radio gra dalej, a wyciszone nadal milczy."
    ]
   },
   "duration": 7,
   "teacherNotes": "Zapytaj najpierw o odczyt 71, potem o 70. Różnica jednej jednostki pokazuje, co znaczy „powyżej”. Niech uczniowie zapiszą warunek znakiem > i sprawdzą obie liczby.",
   "askStudents": "Jakim znakiem zapiszesz „powyżej 70” i co wychodzi dla liczby 70?",
   "expectedAnswers": "Znakiem >. Warunek 70 > 70 jest fałszywy, więc program nie wycisza radia.",
   "commonMistakes": "Uczeń czyta „powyżej 70” jako „od 70”. Porównaj z progiem 50% w ogrodzie, który był zapisany słowami „co najmniej”.",
   "optionalExtension": "Zmień opis tak, żeby radio cichło już przy 70. Który znak w warunku się zmieni?",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r85-model",
     "question": "Radio gra. Hałas rośnie z 65 do dokładnie 70. Co zrobi program?",
     "options": [
      "Wyciszy radio",
      "Włączy diodę",
      "Nic nie zmieni"
     ],
     "correct": [
      2
     ],
     "explanation": "Radio cichnie powyżej 70, a 70 nie jest większe od 70. Gra więc dalej, a dioda pozostaje zgaszona. Wyciszy je dopiero odczyt taki jak 71.",
     "hint": "Zapisz regułę wyciszania znakiem > i wstaw do niej liczbę z pytania."
    }
   ]
  },
  {
   "id": "lab",
   "label": "Laboratorium",
   "title": "Nie włączaj radia za wcześnie",
   "intro": "Uruchom próbę „Hałas i histereza” i znajdź odczyt, przy którym radio wraca, choć powinno milczeć. Popraw decyzję, a potem dodaj STOP. Skończysz, gdy oba scenariusze będą miały ✓.",
   "grouping": "solo",
   "reading": {
    "title": "Kiedy zmienna gra może się zmienić",
    "paragraphs": [
     "Zmienna gra ma na początku wartość True, bo radio gra. W pętli zmieniaj ją tylko w dwóch sytuacjach: gdy trzeba wyciszyć i gdy wolno włączyć. We wszystkich innych przypadkach zostaw ją w spokoju.",
     "Po zwolnieniu STOP radio nie wraca od razu. Program czeka na cichy odczyt poniżej 50, tak samo jak po głośnej rozmowie."
    ]
   },
   "duration": 23,
   "teacherNotes": "Poproś, by każdy najpierw wskazał w tabeli odczyt 68 i powiedział, co zrobił program, a co powinien. Potem praca własna. Gdy ktoś dopisze else, zapytaj o odczyt 60.",
   "askStudents": "Co program ma zrobić przy odczycie 60, jeśli przed chwilą było 71?",
   "expectedAnswers": "Nic nie zmieniać, czyli dalej milczeć. Radio wróci dopiero przy odczycie takim jak 49.",
   "commonMistakes": "Uczeń pisze dwa osobne if, a drugi od razu odwraca decyzję po wciśnięciu STOP. Pokaż pierwszy wiersz scenariusza „Przycisk STOP”: hałas 30 i STOP = 1.",
   "optionalExtension": "Zaplanuj na kartce trzeci stan: radio gra ciszej, gdy hałas jest między 50 a 70.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "robotLab",
     "id": "r85-lab",
     "title": "Sterownik radia",
     "mode": "code",
     "points": 8,
     "project": "radio"
    }
   ]
  },
  {
   "id": "transfer",
   "label": "Nowy przypadek",
   "title": "Oceń pomysł kolegi z gniazdkiem",
   "intro": "Program działa bez błędów. Zanim ktoś zechce użyć go w domu, ustal, co te testy naprawdę sprawdziły.",
   "grouping": "solo",
   "reading": {
    "title": "Program zna tylko jedną stronę przekaźnika",
    "paragraphs": [
     "Płytka pracuje na napięciu 3–5 V. Przekaźnik oddziela ją od drugiego obwodu, przez który może płynąć znacznie większy prąd. Program nie wie, co tam podłączono.",
     "W szkolnym zestawie po drugiej stronie jest bateria i mała żarówka. Domowe gniazdko ma 230 V, a porażenie takim napięciem zagraża życiu."
    ]
   },
   "duration": 7,
   "teacherNotes": "Omów to pytanie na głos. Zapytaj, które z ryzyk symulator w ogóle mógł zauważyć. Nie pokazuj podłączania przekaźnika do sieci, także jako przykładu, czego nie robić.",
   "askStudents": "Co dokładnie sprawdziły testy w laboratorium?",
   "expectedAnswers": "Tylko to, czy program wysyła właściwe polecenia dla podanych odczytów. Nie sprawdziły przewodów, izolacji ani prądu.",
   "commonMistakes": "Uczeń ufa przyciskowi STOP jako zabezpieczeniu przed porażeniem. Wyjaśnij, że STOP w programie nie odłącza przewodu od napięcia.",
   "optionalExtension": "Znajdź na zasilaczu od telefonu napięcie wejściowe i wyjściowe i porównaj obie liczby.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r85-transfer",
     "question": "Wszystkie scenariusze mają znak ✓. Kolega chce podłączyć ten przekaźnik do gniazdka i sterować lampą. Co odpowiesz?",
     "options": [
      "Można, bo program nie ma błędów",
      "Nie, bo testy nie badały prądu",
      "Można, jeśli dodamy drugi STOP"
     ],
     "correct": [
      1
     ],
     "explanation": "Symulator sprawdził decyzje programu, a nie przewody, izolację ani obciążenie przekaźnika. Instalację 230 V wykonuje elektryk. W szkole wystarczy obwód z baterią.",
     "hint": "Wypisz, co symulator porównywał w tabeli. Czy było tam coś o przewodach?"
    }
   ]
  },
  {
   "id": "result",
   "label": "Wynik",
   "title": "Odbierz kartę projektu radia",
   "intro": "Sprawdź punkty i zaznacz przy celach, co już umiesz. Karta dotyczy programu w symulatorze.",
   "grouping": "solo",
   "reading": {
    "title": "Pompa i radio mają ten sam szkielet",
    "paragraphs": [
     "W obu programach jest zmienna ze stanem, dwa progi i blokada, która ma pierwszeństwo. Zmieniły się liczby i kierunek: pompę włącza niski odczyt, a radio wysoki odczyt wycisza.",
     "Rozpoznawanie takich szkieletów oszczędza czas. Nowy projekt zaczynasz od znanego programu, a nie od pustej strony."
    ]
   },
   "duration": 4,
   "teacherNotes": "Połóż obok siebie program pompy i radia i poproś o wskazanie trzech podobieństw. To dobre przygotowanie do robota, w którym warunków będzie więcej.",
   "askStudents": "Co wspólnego mają program pompy i program radia?",
   "expectedAnswers": "Zmienną, która pamięta stan, dwa progi oraz warunek nadrzędny: brak wody albo STOP.",
   "commonMistakes": "Uczeń porównuje urządzenia zamiast programów. Poproś, by wskazał podobne linie kodu.",
   "optionalExtension": "Wymień trzecie urządzenie, które mogłoby użyć tego samego szkieletu, i podaj jego dwa progi.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "resultCard",
     "id": "result",
     "title": "Radio, które słucha otoczenia",
     "sources": [
      "r85-model",
      "r85-lab",
      "r85-transfer"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Radio reaguje na hałas",
       "text": "Znajdź odczyt, po którym wraca za wcześnie."
      },
      {
       "min": 0.5,
       "name": "Radio pamięta, że milczy",
       "text": "Sprawdź jeszcze powrót po zwolnieniu przycisku STOP."
      },
      {
       "min": 0.85,
       "name": "Radio nie przeszkadza",
       "text": "Cichnie w porę i wraca dopiero, gdy jest spokojnie."
      }
     ]
    }
   ]
  }
 ],
 "exitTicket": "Hałas wynosi 60. Skąd program wie, czy radio ma teraz grać, czy milczeć?"
};
export default normalizeLessonReferences(referencedLesson);
