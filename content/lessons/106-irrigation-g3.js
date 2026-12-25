// Projekt korzysta z tego samego robotLab i Rover-2 co zadanie B.
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "106",
 "grade": 3,
 "order": 29,
 "title": "Projekt sterowania nawadnianiem ogrodu",
 "subtitle": "Zaprogramujesz pompę, która podlewa tylko wtedy, gdy trzeba, nie przełącza się co chwilę i staje przy pustym zbiorniku.",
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
  "student": "Pracujesz samodzielnie w symulatorze. Poznajesz układ na jednym przykładzie, a potem budujesz cały program i sprawdzasz go na trudnych odczytach.",
  "teacher": "To jedyna lekcja o ogrodzie w tej klasie, więc najpierw krótko wprowadź czujnik, pompę i próg. Słowo histereza podaj po przykładzie.",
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
  "Odróżniam czujnik, który podaje odczyt, od pompy, która wykonuje polecenie.",
  "Wyjaśniam na przykładzie pompy, po co są dwa progi, czyli histereza.",
  "Zapisuję stan pompy w zmiennej i ustawiam zabezpieczenia przed progami."
 ],
 "materials": [
  "Komputer z przeglądarką; Python i mikrokontroler działają lokalnie, bez konta.",
  "Projektor do krótkiego pokazu decyzji i odczytów."
 ],
 "teacherGuide": {
  "preparation": "Przed dzwonkiem otwórz etap Laboratorium, żeby Python zdążył się załadować. Klasa nie musi znać robotyki: polecenia read, write i sleep_ms są opisane nad edytorem. Progi 30% i 50% są wymyślone. Symulator nie potwierdza bezpieczeństwa prawdziwego układu, a uczniowie nie pracują z instalacją 230 V. Jeśli szkoła ma zestawy micro:bit lub Arduino, DO WERYFIKACJI ze sprzętem w pracowni: nazwy poleceń, zakres napięć i sposób sterowania pompą. Opisy metod COVE sprawdzono 25.10.2026.",
  "summary": "Klasa 3 ma jedną lekcję ogrodu: krótkie wprowadzenie, a potem projekt z dwoma progami i zabezpieczeniami. Karta daje najwyżej 10 pkt: 1 za przykład z pompą, 8 za program i 1 za ocenę progów. Pytanie powtórkowe nie jest punktowane. Karta dotyczy symulacji."
 },
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Zastanów się, czego program ma nie robić",
   "intro": "Pompa w ogrodzie działa bez nadzoru, więc jej program musi poradzić sobie także z kłopotami. Zacznij od przykładu, który znasz z ułamków.",
   "grouping": "solo",
   "reading": {
    "title": "Od kalkulatora do sterownika",
    "paragraphs": [
     "Kalkulator ułamków najwyżej pokaże błąd. Sterownik pompy może zalać grządkę albo zepsuć silnik, dlatego dziś sprawdzisz program także w deszczu, w nocy i bez wody.",
     "Odczyty są wymyślone, a układ działa w symulatorze. Nie potrzebujesz płytki ani przewodów."
    ]
   },
   "duration": 4,
   "teacherNotes": "Zapytaj, co w kalkulatorze ułamków było niedozwolone, a potem poproś o podobne przypadki w ogrodzie. Zapisz je na tablicy. Wrócisz do tej listy w laboratorium.",
   "askStudents": "W jakich sytuacjach pompa nie powinna ruszyć, choć ziemia jest sucha?",
   "expectedAnswers": "Gdy pada, gdy jest noc i gdy zbiornik jest pusty. Mogą paść też inne pomysły, na przykład mróz.",
   "commonMistakes": "Uczeń podaje tylko „gdy jest mokro”. Dopytaj o sytuacje, które mogą uszkodzić samą pompę.",
   "optionalExtension": "Podaj program z telefonu, który odmawia działania przy złych danych, i napisz, jak o tym informuje.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "g3-106-recall",
     "question": "Z lekcji „Skracanie i działania arytmetyczne na ułamkach”: dlaczego kalkulator odrzucał mianownik 0, zamiast od razu liczyć?",
     "options": [
      "Bo takiego działania nie da się wykonać",
      "Bo wynik miałby za dużo cyfr po przecinku",
      "Bo zero wpisane z klawiatury jest napisem"
     ],
     "correct": [
      0
     ],
     "explanation": "Przez 0 nie można dzielić, więc program sprawdza dane przed obliczeniem. Sterownik pompy tak samo sprawdzi najpierw, czy w zbiorniku jest woda.",
     "hint": "Spróbuj w pamięci podzielić 3 przez 0. Jaki wynik miałby pokazać program?"
    }
   ]
  },
  {
   "id": "model",
   "label": "Model",
   "title": "Prześledź pompę między progami",
   "intro": "Poznaj układ na przykładzie, a potem powiedz, co zrobi pompa przy podanych odczytach.",
   "grouping": "solo",
   "reading": {
    "title": "Czujnik, próg i pamięć pompy",
    "paragraphs": [
     "Czujnik w ziemi podaje wilgotność, na przykład 20%. To wejście programu. Pompa jest wyjściem: dostaje polecenie „włącz” albo „wyłącz”. Program działa w mikrokontrolerze, czyli małym komputerze na płytce, i powtarza: odczytaj, zdecyduj, wyślij polecenie.",
     "Próg to liczba, przy której zmienia się decyzja. Z jednym progiem 30% pompa przełączałaby się przy każdym wahaniu od 29% do 31%. Dlatego ma dwa: rusza poniżej 30%, a staje od 50%.",
     "Między progami robi to, co robiła wcześniej. Takie sterowanie nazywa się histerezą. Program musi przy nim pamiętać, czy pompa działa."
    ]
   },
   "duration": 7,
   "teacherNotes": "Narysuj oś z progami 30 i 50 i prześledź na głos odczyty 20, 40 i 55. Dopiero wtedy podaj słowo histereza. Pytanie o spadek do 40% uczniowie rozwiązują samodzielnie.",
   "askStudents": "Dlaczego przy 40% pompa raz działa, a raz stoi?",
   "expectedAnswers": "Bo 40% leży między progami. Liczy się to, co pompa robiła przy poprzednim odczycie.",
   "commonMistakes": "Uczeń uważa 40% za „prawie sucho” i włącza pompę. Poproś o wskazanie liczby, od której pompa rusza.",
   "optionalExtension": "Ułóż sześć odczytów, przy których pompa włączy się dokładnie dwa razy.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r83-model",
     "question": "Pompa ma progi 30% i 50%. Stanęła przy 52%, a teraz odczyt spadł do 40%. Co robi?",
     "options": [
      "Nadal stoi",
      "Od razu rusza",
      "Rusza na chwilę"
     ],
     "correct": [
      0
     ],
     "explanation": "Odczyt 40% leży między progami, więc nie ma powodu do zmiany. Pompa ruszy dopiero, gdy wilgotność spadnie poniżej 30%.",
     "hint": "Ustal, przy jakiej liczbie pompa rusza. Czy odczyt już tam dotarł?"
    }
   ]
  },
  {
   "id": "lab",
   "label": "Laboratorium",
   "title": "Zbuduj sterownik ogrodu",
   "intro": "Kod startowy działa, ale przełącza pompę przy każdym wahaniu. Uruchom próbę „Wahania wokół progu”, znajdź to w tabeli i popraw program według kryteriów. Skończysz, gdy oba scenariusze będą miały ✓.",
   "grouping": "solo",
   "reading": {
    "title": "Jak nie zgubić stanu pompy",
    "paragraphs": [
     "Wartość zmiennej zostaje, dopóki program jej nie zmieni. Kod startowy zmienia zmienną pompa przy każdym odczycie, dlatego nic nie pamięta. Zmieniaj ją tylko wtedy, gdy jest powód.",
     "Użyj jednego ciągu if, elif, elif. Python wykonuje pierwszy prawdziwy przypadek i pomija resztę, więc kolejność decyduje, co jest najważniejsze.",
     "Po deszczu pompa nie wraca sama do pracy. Czeka, aż wilgotność znów spadnie poniżej 30%."
    ]
   },
   "duration": 23,
   "teacherNotes": "Przeczytajcie wspólnie opis poleceń nad edytorem i uruchomcie kod startowy. Poproś o wskazanie wierszy 29% i 31%. Potem praca własna. Po dziesięciu minutach przypomnij o podpowiedziach, które nie odbierają punktów.",
   "askStudents": "Który warunek ma być pierwszy i dlaczego?",
   "expectedAnswers": "Deszcz, noc lub brak wody. Inaczej sucha ziemia włączyłaby pompę przy pustym zbiorniku.",
   "commonMistakes": "Uczeń dodaje else, które wyłącza pompę między progami. Zapytaj, co ma zrobić program przy 31%, jeśli przed chwilą było 29%.",
   "optionalExtension": "Oblicz, ile razy pompa zmieni stan w pierwszym scenariuszu z jednym progiem, a ile z dwoma.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "robotLab",
     "id": "r83-lab",
     "title": "Sterownik ogrodu",
     "mode": "code",
     "points": 8,
     "project": "gardenHysteresis"
    }
   ]
  },
  {
   "id": "transfer",
   "label": "Nowy przypadek",
   "title": "Oceń pomysł na inne progi",
   "intro": "Klient chce zmienić ustawienia Twojego sterownika. Przewidź skutek, zanim się zgodzisz.",
   "grouping": "solo",
   "reading": {
    "title": "Skąd biorą się dwie liczby",
    "paragraphs": [
     "Dolny próg zależy od roślin: niżej ziemia jest dla nich za sucha. Górny mówi, kiedy wody już wystarczy.",
     "Ważny jest też odstęp między progami. Tyle musi się zmienić wilgotność, zanim pompa dostanie następne polecenie."
    ]
   },
   "duration": 7,
   "teacherNotes": "Poproś o narysowanie na osi progów 30 i 50, a pod nimi 30 i 32. Uczniowie porównują długość odcinków i przewidują pracę pompy. Zbierz uzasadnienia przed odsłonięciem odpowiedzi.",
   "askStudents": "Jak długo pompa będzie pracować, jeśli ma podnieść wilgotność tylko z 29% do 32%?",
   "expectedAnswers": "Krótko. Potem równie szybko wilgotność spadnie poniżej 30% i pompa ruszy znowu.",
   "commonMistakes": "Uczeń sądzi, że niższy górny próg to więcej wody. Zapytaj, przy jakiej wilgotności pompa kończy pracę.",
   "optionalExtension": "Zaproponuj progi dla kaktusów i dla pomidorów. Uzasadnij odstęp między nimi.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r83-transfer",
     "question": "Klient chce zmienić progi z 30% i 50% na 30% i 32%. Jaki będzie skutek?",
     "options": [
      "Rośliny dostaną więcej wody",
      "Pompa będzie ruszać częściej",
      "Deszcz nie zatrzyma już pompy"
     ],
     "correct": [
      1
     ],
     "explanation": "Pompa szybko dojdzie do 32% i stanie, a wilgotność szybko spadnie poniżej 30% i pompa ruszy znowu. Zbyt mały odstęp psuje to, co dawały dwa progi.",
     "hint": "Wyobraź sobie oba progi blisko siebie i wróć do wahań z laboratorium."
    }
   ]
  },
  {
   "id": "result",
   "label": "Wynik",
   "title": "Pokaż projekt jak klientowi",
   "intro": "Karta zbiera punkty z pytań i laboratorium. Zaznacz przy celach, co już umiesz, i przygotuj jedno zdanie o działaniu programu.",
   "grouping": "solo",
   "reading": {
    "title": "Co powiedzieć o swoim projekcie",
    "paragraphs": [
     "Klienta nie interesuje kod, tylko zachowanie: kiedy pompa rusza, kiedy staje i co ją zatrzymuje w razie kłopotów.",
     "Powiedz też uczciwie, czego nie sprawdzono. Symulator nie zna prawdziwej pompy, przewodów ani zasilania."
    ]
   },
   "duration": 4,
   "teacherNotes": "Dwie lub trzy osoby przedstawiają działanie programu jednym zdaniem, bez czytania kodu. Reszta sprawdza, czy padły oba progi i zabezpieczenia.",
   "askStudents": "Jak opiszesz działanie pompy komuś, kto nie zna Pythona?",
   "expectedAnswers": "Rusza poniżej 30%, staje od 50%, a deszcz, noc i pusty zbiornik zatrzymują ją od razu.",
   "commonMistakes": "Uczeń opowiada kolejne linie kodu. Poproś o jedno zdanie zaczynające się od słów „Pompa rusza, gdy…”.",
   "optionalExtension": "Napisz krótką instrukcję obsługi sterownika dla właściciela ogrodu.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "resultCard",
     "id": "result",
     "title": "Projekt ogrodu gotowy",
     "sources": [
      "r83-model",
      "r83-lab",
      "r83-transfer"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Pompa działa, ale nerwowo",
       "text": "Zacznij od wierszy 29% i 31% w pierwszym scenariuszu."
      },
      {
       "min": 0.5,
       "name": "Sterownik zaczyna pamiętać",
       "text": "Sprawdź jeszcze deszcz, noc i pusty zbiornik."
      },
      {
       "min": 0.85,
       "name": "Sterownik godny zaufania",
       "text": "Oszczędza wodę i chroni pompę w trudnych sytuacjach."
      }
     ]
    }
   ]
  }
 ],
 "exitTicket": "Pokaż w tabeli odczyt między progami i próbę bez wody. Wyjaśnij, która reguła zdecydowała w obu przypadkach."
};
export default normalizeLessonReferences(referencedLesson);
