import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "83",
 "grade": 2,
 "order": 26,
 "title": "Sterowanie nawadnianiem ogrodu – zadania szczegółowe",
 "subtitle": "Pompa z jednym progiem potrafi włączać się i wyłączać co sekundę. Nauczysz ją spokojnej pracy z dwoma progami.",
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
  "student": "Pracujesz samodzielnie w symulatorze. Najpierw oglądasz pompę, która działa źle, a potem poprawiasz jej program.",
  "teacher": "Zacznij od tabeli z szybkim przełączaniem, dopiero potem podaj słowo histereza. Po błędzie pytaj, co działo się w poprzednim wierszu.",
  "grouping": "Samodzielnie. Chętni mogą po laboratorium porównać kolejność warunków z sąsiadem.",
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
  "Wyjaśniam na przykładzie pompy, po co są dwa progi, czyli histereza.",
  "Zapisuję stan urządzenia w zmiennej i zmieniam go tylko wtedy, gdy jest powód.",
  "Ustawiam zabezpieczenia przed progami, żeby zawsze miały pierwszeństwo."
 ],
 "materials": [
  "Komputer z przeglądarką; Python i mikrokontroler działają lokalnie, bez konta.",
  "Projektor do krótkiego pokazu decyzji i odczytów."
 ],
 "teacherGuide": {
  "preparation": "Przed dzwonkiem otwórz etap Laboratorium, żeby Python zdążył się załadować. Progi 30% i 50% są wymyślone, nie dotyczą konkretnych roślin. Symulator nie potwierdza bezpieczeństwa prawdziwego układu, a uczniowie nie pracują z instalacją 230 V. Jeśli szkoła ma zestawy micro:bit lub Arduino, DO WERYFIKACJI ze sprzętem w pracowni: nazwy poleceń, zakres napięć i sposób sterowania pompą. Opisy metod COVE sprawdzono 25.10.2026.",
  "summary": "Uczeń zamienia jeden próg na dwa i dodaje pamięć stanu. Karta daje najwyżej 10 pkt: 1 za przykład z pompą, 8 za program i 1 za grzejnik. Pytanie powtórkowe nie jest punktowane. Karta dotyczy symulacji."
 },
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Przypomnij sobie, co mierzy, a co działa",
   "intro": "Program z poprzedniej lekcji podlewał ogród, ale miał wadę: przy wilgotności około 30% pompa włączała się i wyłączała bez przerwy. Zanim ją usuniesz, odśwież dwa słowa: wejście i wyjście.",
   "grouping": "solo",
   "reading": {
    "title": "Ta sama pompa, nowy kłopot",
    "paragraphs": [
     "Układ ogrodu się nie zmienia: cztery czujniki, pompa i dioda. Zmienia się sposób podejmowania decyzji.",
     "Po odpowiedzi przeczytaj wyjaśnienie pod pytaniem i przejdź dalej. To rozgrzewka, więc nie daje punktów."
    ]
   },
   "duration": 4,
   "teacherNotes": "Zadaj pytanie całej klasie i poproś o uzasadnienie jednym zdaniem. Kto nie był na poprzedniej lekcji, dostanie potrzebne informacje w wyjaśnieniu pod pytaniem.",
   "askStudents": "Co się stanie z silnikiem, który ktoś włącza i wyłącza co sekundę?",
   "expectedAnswers": "Szybciej się zużyje, może się przegrzać i będzie hałasował. Dlatego szukamy spokojniejszego sterowania.",
   "commonMistakes": "Uczeń nazywa pompę wejściem, bo „wpływa do niej woda”. Wyjaśnij, że wejście i wyjście opisują dane programu, nie wodę.",
   "optionalExtension": "Podaj po jednym wejściu i wyjściu w swoim telefonie.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r83-recall",
     "question": "Program ogrodu korzysta z czujnika wilgotności i z pompy. Które z nich jest wejściem programu?",
     "options": [
      "Pompa, bo wykonuje polecenie",
      "Czujnik, bo podaje odczyt",
      "Oba, bo są podłączone"
     ],
     "correct": [
      1
     ],
     "explanation": "Wejście dostarcza programowi dane, a czujnik podaje odczyt. Pompa jest wyjściem, bo dostaje od programu polecenie.",
     "hint": "Wejście dostarcza programowi dane. Które urządzenie coś mierzy?"
    }
   ]
  },
  {
   "id": "model",
   "label": "Model",
   "title": "Sprawdź, co pompa robi między progami",
   "intro": "Prześledź odczyty jeden po drugim i za każdym razem pytaj: czy jest powód, żeby zmienić stan pompy?",
   "grouping": "solo",
   "reading": {
    "title": "Dwa progi zamiast jednego, czyli histereza",
    "paragraphs": [
     "Przy jednym progu 30% wystarczy, że wilgotność waha się między 29% a 31%, a pompa co chwilę zmienia stan. Dlatego ustawia się dwa progi: włącz poniżej 30%, wyłącz od 50%. Takie sterowanie nazywa się histerezą.",
     "Między progami program niczego nie zmienia i pompa robi to, co robiła wcześniej. Podobnie działa lodówka: zaczyna chłodzić, gdy zrobi się za ciepło, a kończy dopiero wtedy, gdy zrobi się wyraźnie zimniej."
    ]
   },
   "duration": 7,
   "teacherNotes": "Narysuj na tablicy oś z progami 30 i 50. Zaznaczaj kolejne odczyty i pytaj, czy pompa ma powód do zmiany. Potem uczniowie sami odpowiadają na pytanie o 45%.",
   "askStudents": "Czy sam odczyt 40% wystarczy, żeby powiedzieć, czy pompa działa?",
   "expectedAnswers": "Nie. Przy 40% liczy się poprzedni stan: jeśli pompa działała, działa dalej, a jeśli stała, nadal stoi.",
   "commonMistakes": "Uczeń sprawdza tylko ostatni odczyt i wyłącza pompę, bo 45 to więcej niż 30. Poproś, by wskazał próg wyłączania.",
   "optionalExtension": "Ułóż ciąg pięciu odczytów, przy którym pompa z dwoma progami włączy się tylko raz.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r83-model",
     "question": "Pompa ma progi 30% i 50%. Kolejne odczyty to 29%, 31% i 45%. Co pompa robi przy 45%?",
     "options": [
      "Dalej działa",
      "Właśnie się wyłącza",
      "Stoi już od odczytu 31%"
     ],
     "correct": [
      0
     ],
     "explanation": "Przy 29% pompa się włączyła. Odczyty 31% i 45% leżą między progami, więc nie zmieniają jej stanu. Zatrzyma się przy 50% albo z powodu deszczu, nocy lub braku wody.",
     "hint": "Ustal, przy którym odczycie pompa się włączyła. Potem sprawdź, czy któryś następny doszedł do progu wyłączania."
    }
   ]
  },
  {
   "id": "lab",
   "label": "Laboratorium",
   "title": "Daj pompie pamięć i drugi próg",
   "intro": "Uruchom próbę „Wahania wokół progu” i zobacz w tabeli, jak pompa zmienia stan przy 29% i 31%. Przebuduj program tak, żeby spełniał kryteria. Skończysz, gdy po kliknięciu „Sprawdź wszystkie scenariusze” zobaczysz dwa znaki ✓.",
   "grouping": "solo",
   "reading": {
    "title": "Zmienna pamięta stan, dopóki jej nie nadpiszesz",
    "paragraphs": [
     "W kodzie startowym jedna linia ustawia zmienną pompa od nowa przy każdym odczycie, więc program od razu zapomina, co było wcześniej. Zmieniaj ją tylko wtedy, gdy jest powód.",
     "W ciągu if, elif, elif Python wykonuje pierwszy przypadek, który jest prawdziwy, a resztę pomija. Na początku umieść więc ten, który ma być ważniejszy od pozostałych.",
     "Deszcz, noc i pusty zbiornik wyłączają pompę od razu. Gdy przestanie padać, pompa nie wraca sama do pracy: czeka na odczyt poniżej 30%."
    ]
   },
   "duration": 23,
   "teacherNotes": "Pokaż wspólnie wiersze 29% i 31% w kodzie startowym. Zapytaj, która linia kasuje pamięć. Potem uczniowie pracują sami. Kto ma dobre progi, ale nie przechodzi „Przerwania i powrotu”, zwykle ustawił zabezpieczenia na końcu.",
   "askStudents": "Która linia kodu startowego sprawia, że program zapomina poprzedni stan?",
   "expectedAnswers": "Linia pompa = read(\"wilgotnosc\") < 30 w pętli. Ustawia zmienną przy każdym odczycie, także między progami.",
   "commonMistakes": "Uczeń dodaje na końcu else z pompa = False i znów traci pamięć między progami. Zapytaj, co ma się stać przy 40%.",
   "optionalExtension": "Narysuj wykres stanu pompy dla odczytów z pierwszego scenariusza: działa na górze, stoi na dole.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "robotLab",
     "id": "r83-lab",
     "title": "Pompa z dwoma progami",
     "mode": "code",
     "points": 8,
     "project": "gardenHysteresis"
    }
   ]
  },
  {
   "id": "transfer",
   "label": "Nowy przypadek",
   "title": "Przenieś dwa progi na grzejnik",
   "intro": "Histereza działa nie tylko w ogrodzie. Sprawdź, czy rozpoznasz ją przy innym urządzeniu i innych liczbach.",
   "grouping": "solo",
   "reading": {
    "title": "Śledź stan po każdym odczycie",
    "paragraphs": [
     "Grzejnik włącza się, gdy jest zimno, a wyłącza, gdy zrobi się ciepło. Ma więc dwa progi, tak jak pompa, tylko w stopniach.",
     "Czytaj odczyty od lewej do prawej i zapisuj przy każdym: działa albo stoi. Sam ostatni odczyt nie wystarczy."
    ]
   },
   "duration": 7,
   "teacherNotes": "Poproś, by uczniowie zapisali stan grzejnika przy każdym z czterech odczytów, zanim zaznaczą odpowiedź. Jeśli pojawią się dwie wersje, porównajcie stan przy 23 °C.",
   "askStudents": "Przy którym odczycie grzejnik ostatni raz zmienił stan?",
   "expectedAnswers": "Przy 23 °C, bo to co najmniej 22. Odczyt 21 °C leży między progami i niczego nie zmienia.",
   "commonMistakes": "Uczeń traktuje 22 °C jako jedyny próg i włącza grzejnik przy 21 °C. Poproś o wskazanie progu włączania.",
   "optionalExtension": "Dobierz dwa progi dla wentylatora, który ma chłodzić pokój latem.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r83-transfer",
     "question": "Grzejnik włącza się poniżej 19 °C, a wyłącza od 22 °C. Kolejne odczyty to 18, 20, 23 i 21 °C. Czy na końcu grzeje?",
     "options": [
      "Tak, bo 21 to mniej niż 22",
      "Nie, bo wyłączył się przy 23",
      "Tak, bo grzał przy 20"
     ],
     "correct": [
      1
     ],
     "explanation": "Przy 18 °C grzejnik się włączył, przy 20 °C grzał dalej, a przy 23 °C się wyłączył. Odczyt 21 °C leży między progami, więc grzejnik nadal stoi. Ruszy dopiero poniżej 19 °C.",
     "hint": "Zapisz stan po każdym odczycie. Przy którym ostatni raz był powód do zmiany?"
    }
   ]
  },
  {
   "id": "result",
   "label": "Wynik",
   "title": "Pokaż spokojnie działającą pompę",
   "intro": "Odbierz kartę z punktami i zaznacz przy celach, co już umiesz. Karta pokazuje wynik z symulatora.",
   "grouping": "solo",
   "reading": {
    "title": "Gdzie jeszcze pracują dwa progi",
    "paragraphs": [
     "Dwa progi mają lodówki, bojlery, termostaty i ładowarki. Dzięki nim urządzenie przełącza się rzadziej i dłużej działa.",
     "Zapamiętaj zasadę: gdy decyzja zależy od tego, co było przed chwilą, program potrzebuje zmiennej, która to przechowa."
    ]
   },
   "duration": 4,
   "teacherNotes": "Poproś jedną osobę o wyjaśnienie histerezy bez użycia tego słowa. Zanotuj, czy trudniejsza była pamięć stanu, czy kolejność zabezpieczeń. Oba elementy wrócą w projekcie z radiem.",
   "askStudents": "Jak wyjaśnisz histerezę komuś, kto nie był na lekcji?",
   "expectedAnswers": "Urządzenie włącza się przy jednej liczbie, a wyłącza przy innej. Pomiędzy nimi robi to, co robiło.",
   "commonMistakes": "Uczeń mówi, że histereza to opóźnienie w sekundach. Wróć do tabeli: czas jest stały, zmienia się tylko odczyt.",
   "optionalExtension": "Sprawdź w instrukcji lodówki lub bojlera, czy producent podaje dwie temperatury.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "resultCard",
     "id": "result",
     "title": "Ogród z dwoma progami",
     "sources": [
      "r83-model",
      "r83-lab",
      "r83-transfer"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Widzisz, gdzie pompa się gubi",
       "text": "Porównaj wiersze 29% i 31% i sprawdź, która linia zmienia stan."
      },
      {
       "min": 0.5,
       "name": "Pompa zaczyna pamiętać",
       "text": "Sprawdź jeszcze odczyty między progami i powrót po deszczu."
      },
      {
       "min": 0.85,
       "name": "Pompa pracuje spokojnie",
       "text": "Dwa progi i zabezpieczenia działają razem."
      }
     ]
    }
   ]
  }
 ],
 "exitTicket": "Podaj odczyt, przy którym pompa raz działa, a raz stoi. Od czego to zależy?"
};
export default normalizeLessonReferences(referencedLesson);
