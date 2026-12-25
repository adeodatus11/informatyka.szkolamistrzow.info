// Klasa 1; tytuł wg rozkładu, praktyka w VectorCraft. Bez edytora na platformie.
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "103",
 "grade": 1,
 "order": 38,
 "workspace": "desktop-vectorcraft",
 "title": "Rysowanie figur i ścieżek w programie Inkscape",
 "subtitle": "W programie VectorCraft narysujesz strzałkę, której nie ma wśród gotowych figur, i poprawisz ją jednym ruchem.",
 "topic": "Figury, zamknięta ścieżka, punkty, wypełnienie i obrys",
 "icon": "palette",
 "tags": [
  "VectorCraft",
  "plik roboczy",
  "SVG i PNG"
 ],
 "duration": 45,
 "curriculum": "PP 2024, liceum/technikum, zakres podstawowy: II.2 — dobór aplikacji i pracy lokalnej; II.3.a — tworzenie i przekształcanie grafiki 2D oraz dobór formatu. Modele 3D nie są realizowane w tej lekcji.",
 "format": {
  "name": "Krótki pokaz, własny plik i poprawa według kryterium",
  "student": "W temacie z rozkładu jest Inkscape, ale pracujesz w programie VectorCraft. Strona daje instrukcję, pliki i pytania. Obraz powstaje w programie i to jego pokazujesz nauczycielowi.",
  "teacher": "Pokaż Pióro na prostym trójkącie i zatrzymaj się przy zamykaniu kształtu. Strzałkę uczniowie rysują bez gotowego wzoru na ekranie.",
  "grouping": "Samodzielnie, na własnej kopii pliku. Czytelność strzałek z odległości sprawdź z całą klasą.",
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
    "name": "Metapoznanie",
    "url": "https://metodyka.covepolska.pl/metoda-metapoznanie.html"
   }
  ]
 },
 "objectives": [
  "Rozpoznaję otwartą i zamkniętą ścieżkę.",
  "Rysuję piórem zamkniętą strzałkę i przesuwam jej punkt.",
  "Układam strzałkę na tabliczce i zapisuję znak."
 ],
 "materials": [
  "Komputer z programem VectorCraft, sprawdzonym wcześniej przez administratora.",
  "Plik z dwoma przykładami z etapu Start. Praca odbywa się na komputerze, bez konta.",
  "Folder na projekt lesson-103-nazwisko.vectorcraft oraz pliki SVG i PNG."
 ],
 "teacherGuide": {
  "preparation": "Program VectorCraft 0.17.0 jest we wczesnej wersji alfa i tej wersji nie sprawdzono na Windows 11 w pracowni. Przed lekcją na koncie ucznia otwórz pliki, zapisz projekt i wykonaj eksport. Znane błędy tej wersji: #4120 i #4118 (niektóre skróty klawiszowe) oraz #4145 (duże zużycie pamięci). Jeśli program nie działa stabilnie, użyj Inkscape. DO WERYFIKACJI w pracowni: polskie nazwy poleceń z instrukcji i skróty klawiszowe. Na pokazie narysuj trójkąt, bo strzałka jest zadaniem ucznia. Nie używamy łączenia kształtów, efektów 3D ani automatycznego obrysowania zdjęć. Jeśli żaden edytor nie działa, przełóż praktykę, bo same pytania jej nie zastąpią. Źródła sprawdzono 25.10.2026 (docs/artcraft-desktop.md).",
  "summary": "Produkt ucznia: lesson-103-nazwisko.vectorcraft, plik SVG i plik PNG. Uczeń pokazuje punkty strzałki i przesuwa jeden z nich. Pracę ocenia nauczyciel po otwarciu plików. Rubryka 0–8 pkt to samoocena, a karta z 3 pkt dotyczy tylko pytań na platformie. Obrazy do lekcji są autorskie, na licencji CC0."
 },
 "exitTicket": "Który punkt strzałki zmienił położenie i w którą stronę? Skąd wiesz, że ścieżka nadal jest zamknięta?",
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Pobierz dwie narysowane ścieżki",
   "intro": "Szkoła potrzebuje strzałek do oznaczenia sal w dniu otwartym. Dziś zaprojektujesz jedną z nich.",
   "grouping": "solo",
   "reading": {
    "title": "Gdy gotowe figury nie wystarczą",
    "paragraphs": [
     "Ikonę klubu dało się złożyć z prostokątów i koła. Strzałki na drogowskaz nie ma wśród prostych figur, więc narysujesz ją punkt po punkcie.",
     "Zapisz plik w folderze na dzisiejszą pracę. Są w nim dwa podobne kształty, ale tylko jeden jest dokończony."
    ]
   },
   "activities": [
    {
     "type": "choice",
     "id": "g103-recall",
     "question": "Z lekcji o ikonie klubu: wybierasz czerwony, a kolor pojawia się tylko na linii dookoła koła. Co było włączone na pasku narzędzi?",
     "options": [
      "Obrys",
      "Wypełnienie",
      "Zaznaczanie"
     ],
     "correct": [
      0
     ],
     "explanation": "Obrys to linia dookoła figury. Żeby zmienić środek, trzeba najpierw kliknąć kwadrat wypełnienia.",
     "hint": "Przypomnij sobie dwa kwadraty na pasku narzędzi. Który z nich dotyczy linii?"
    },
    {
     "type": "download",
     "id": "g103-file",
     "file": "materials/grafika/103-sciezka.svg",
     "label": "Pobierz starter ścieżek (.svg)",
     "title": "Pobierz starter ścieżek (.svg)",
     "description": "Dwa kwadratowe kształty na jasnym tle, 900 × 600. Pod nimi jest wolne miejsce na Twój znak."
    }
   ],
   "duration": 4,
   "teacherNotes": "Po pytaniu poproś jedną osobę o pokazanie na rzutniku, gdzie przełącza się wypełnienie i obrys. To przypomnienie oszczędzi pytań przy rysowaniu. Potem uczniowie pobierają plik.",
   "askStudents": "Jakie strzałki lub znaki kierunku mijasz w szkole?",
   "expectedAnswers": "Na przykład znak wyjścia ewakuacyjnego, strzałki do szatni albo oznaczenia parkingu.",
   "commonMistakes": "Uczeń szuka gotowej strzałki w internecie. Powiedz, że celem jest nauka rysowania kształtu, którego nikt nie przygotował.",
   "optionalExtension": "Naszkicuj na kartce trzy różne strzałki i policz w nich narożniki.",
   "skipIfShortOnTime": false
  },
  {
   "id": "model",
   "label": "Zobacz decyzję",
   "title": "Dobierz narzędzie do poprawki",
   "intro": "Zobacz, z czego składa się narysowany kształt, i zdecyduj, czym go poprawić.",
   "grouping": "solo",
   "reading": {
    "title": "Punkty, ścieżka i dwa narzędzia zaznaczania",
    "paragraphs": [
     "Ścieżka to linia, która biegnie przez punkty, podobnie jak w łamigłówce „połącz kropki”. Jest zamknięta, gdy wraca do pierwszego punktu. Otwarta ma dwa wolne końce.",
     "Zaznaczanie (klawisz V) chwyta cały kształt. Zaznaczanie bezpośrednie (klawisz A) chwyta pojedynczy punkt, a reszta zostaje na miejscu."
    ]
   },
   "activities": [
    {
     "type": "choice",
     "id": "g103-model",
     "question": "Domek narysowano z pięciu punktów. Chcesz tylko podnieść szczyt dachu. Czego użyjesz?",
     "options": [
      "Zaznaczania, żeby chwycić cały domek",
      "Zaznaczania bezpośredniego na jednym punkcie",
      "Skalowania, żeby rozciągnąć cały domek"
     ],
     "correct": [
      1
     ],
     "explanation": "Szczyt dachu to jeden punkt, więc wystarczy przesunąć właśnie jego. Przesuwanie albo rozciąganie całości zmieni też ściany.",
     "hint": "Ile punktów domku ma się poruszyć, a ile powinno zostać na miejscu?"
    }
   ],
   "duration": 7,
   "teacherNotes": "Narysuj Piórem trójkąt i zostaw go niedomkniętego. Zapytaj, czego brakuje, a potem kliknij pierwszy punkt. Następnie przesuń jeden wierzchołek, żeby klasa zobaczyła działanie klawisza A.",
   "askStudents": "Ile wolnych końców ma trójkąt, który właśnie został domknięty?",
   "expectedAnswers": "Żadnego. Ostatni odcinek połączył się z pierwszym punktem.",
   "commonMistakes": "Uczeń uznaje kształt za zamknięty, bo ma kolor w środku. Pokaż, że program potrafi wypełnić także otwartą ścieżkę.",
   "optionalExtension": "Narysuj trójkąt i zmień go w strzałkę, dodając punkty.",
   "skipIfShortOnTime": false
  },
  {
   "id": "build",
   "label": "Zrób wersję 1",
   "title": "Narysuj strzałkę na tabliczce",
   "intro": "Porównaj przykłady, a potem narysuj własny znak pod nimi. Efektem będzie strzałka w prawo na prostokątnej tabliczce.",
   "grouping": "solo",
   "reading": {
    "title": "Najprostsza strzałka ma pięć punktów",
    "paragraphs": [
     "Wyobraź sobie prostokątną deskę drogowskazu, której prawy bok kończy się szpicem. Taki kształt ma cztery narożniki i jeden czubek.",
     "Pióro stawia punkt przy każdym kliknięciu. Klikaj krótko, bez przeciągania, a powstaną proste odcinki. Przeciągnięcie tworzy krzywą, której dziś nie potrzebujesz."
    ]
   },
   "activities": [
    {
     "type": "wordSteps",
     "id": "g103-build",
     "title": "Narysuj znak w VectorCraft",
     "steps": [
      {
       "title": "Znajdź przerwę w ścieżce",
       "instruction": "Otwórz 103-sciezka.svg i zapisz projekt jako lesson-103-nazwisko.vectorcraft (Plik → Zapisz jako, File → Save As). Naciśnij A (Zaznaczanie bezpośrednie, Direct Selection) i kliknij linię najpierw lewego, potem prawego kształtu.",
       "check": "Po zaznaczeniu widać punkty. Umiesz pokazać dwa wolne końce i brakujący bok jednego z kształtów.",
       "help": "Nie patrz na kolor w środku, tylko obejdź wzrokiem całą linię. Zaznaczyło się tło? Kliknij dokładnie w grubą linię."
      },
      {
       "title": "Narysuj strzałkę piórem",
       "instruction": "Naciśnij P (Pióro, Pen). W wolnym miejscu pod lewym przykładem kliknij pięć punktów: lewy górny, prawy górny, czubek, prawy dolny i lewy dolny. Na końcu kliknij pierwszy punkt. Wybierz kolor wypełnienia i obrysu.",
       "check": "Strzałka wskazuje w prawo i ma kolor w środku. Linia biegnie dookoła bez przerwy.",
       "help": "Zostały dwa wolne końce? Zaznacz strzałkę i wybierz Obiekt → Ścieżka → Połącz (Object → Path → Join). Wyszły łuki? Cofnij i klikaj bez przeciągania myszy."
      },
      {
       "title": "Podłóż tabliczkę",
       "instruction": "Naciśnij M (Prostokąt, Rectangle) i narysuj tabliczkę większą od strzałki, z wolnym miejscem dookoła. Wybierz jej kolor. Potem kliknij Obiekt → Ułóż → Przesuń do tyłu (Object → Arrange → Send Backward).",
       "check": "Strzałka leży na tabliczce i nie dotyka jej brzegów. Oba kształty da się kliknąć osobno.",
       "help": "Tabliczka zniknęła? Trafiła pod jasne tło, bo wybrano „Przenieś pod spód”. Naciśnij Ctrl+Z i użyj polecenia „Przesuń do tyłu”."
      }
     ]
    }
   ],
   "duration": 14,
   "teacherNotes": "Po pięciu minutach sprawdź, czy strzałki są zamknięte. Gdy uczeń dostaje krzywe linie, przypomnij o krótkim kliknięciu. Przy tabliczce pilnuj polecenia przesuwającego o jeden poziom.",
   "askStudents": "Po czym poznasz, że ostatnie kliknięcie zamknie kształt?",
   "expectedAnswers": "Przy piórze pojawia się małe kółko, a po kliknięciu nie ma już wolnego końca.",
   "commonMistakes": "Uczeń wysyła tabliczkę na sam spód i znika ona pod jasnym tłem. Cofnij i użyj przesunięcia o jeden poziom.",
   "optionalExtension": "Narysuj strzałkę z siedmiu punktów, z wąskim trzonkiem i szerokim grotem.",
   "skipIfShortOnTime": false
  },
  {
   "id": "improve",
   "label": "Popraw i przenieś",
   "title": "Wydłuż czubek i zapisz znak",
   "intro": "Osoba z końca korytarza widzi strzałkę, ale czubek wydaje jej się za tępy. Popraw go na kopii i porównaj obie wersje.",
   "grouping": "solo",
   "reading": {
    "title": "Zmieniaj jedno, porównuj dwa",
    "paragraphs": [
     "Zostaw pierwszą strzałkę bez zmian. Dzięki temu od razu zobaczysz, czy poprawka pomogła.",
     "Obrys nie może się przecinać sam ze sobą. Dzieje się tak, gdy czubek przesuniesz na drugą stronę sąsiednich punktów."
    ]
   },
   "activities": [
    {
     "type": "wordSteps",
     "id": "g103-improve",
     "title": "Popraw kopię i zapisz pliki",
     "steps": [
      {
       "title": "Przesuń sam czubek",
       "instruction": "Naciśnij V, z klawiszem Shift kliknij strzałkę i tabliczkę, a potem naciśnij Ctrl+C i Ctrl+V. Przeciągnij kopię na prawą stronę. Kliknij puste miejsce poza planszą, naciśnij A, kliknij sam czubek i przeciągnij go w prawo. Gdy zrobi się ciasno, naciśnij V, kliknij tabliczkę i pociągnij uchwyt na środku jej prawego boku.",
       "check": "W kopii czubek jest dłuższy, a cztery pozostałe punkty strzałki są na swoich miejscach.",
       "help": "Rusza się cała strzałka? Zaznaczone są wszystkie punkty. Kliknij puste miejsce poza planszą i dopiero potem jeden punkt."
      },
      {
       "title": "Usuń przykłady i zapisz pliki",
       "instruction": "Naciśnij V i usuń klawiszem Delete oba kwadratowe przykłady. Zapisz projekt (Ctrl+S). Wybierz Plik → Eksportuj → Eksportuj jako (Export As) z opcją Użyj obszarów kompozycji (Use Artboards) i zapisz lesson-103-nazwisko.svg. Tak samo zapisz PNG.",
       "check": "W obu plikach są tylko Twoje dwa znaki na jasnym tle. Czubki są całe także po powiększeniu.",
       "help": "Kawałek znaku jest ucięty? Wystaje poza planszę, więc przesuń go i zapisz jeszcze raz. Zniknęło jasne tło? Naciśnij Ctrl+Z, bo usunięto o jeden kształt za dużo."
      }
     ]
    }
   ],
   "duration": 10,
   "teacherNotes": "Poproś, by uczniowie obejrzeli swoje dwa znaki z odległości kilku kroków. Pytaj, który szybciej widać. Przypomnij o usunięciu przykładów przed eksportem.",
   "askStudents": "Co widać lepiej po wydłużeniu czubka?",
   "expectedAnswers": "Kierunek jest wyraźniejszy, bo szpic odróżnia się od prostokątnej części.",
   "commonMistakes": "Uczeń przesuwa całą kopię i uważa to za poprawkę. Poproś o porównanie długości samego czubka.",
   "optionalExtension": "Obróć kopię znaku o 180° i sprawdź, czy nadal wygląda dobrze.",
   "skipIfShortOnTime": false
  },
  {
   "id": "review",
   "label": "Obejrzyj plik",
   "title": "Pokaż punkty i oceń strzałkę",
   "intro": "Otwórz projekt i oba eksporty. Zaznacz strzałkę, policz jej punkty, a potem wypełnij rubrykę.",
   "grouping": "solo",
   "reading": {
    "title": "Co może sprawdzić druga osoba",
    "paragraphs": [
     "Po zaznaczeniu strzałki narzędziem A widać wszystkie jej punkty. Każdy powinien łączyć się z dwoma sąsiednimi.",
     "Nauczyciel poprosi o przesunięcie jednego z nich. Potem cofnij zmianę, żeby nie zepsuć gotowego znaku."
    ]
   },
   "activities": [
    {
     "type": "wordRubric",
     "id": "g103-rubric",
     "title": "Oceń swój znak kierunku (0–8 pkt)",
     "filename": "lesson-103-nazwisko.vectorcraft oraz eksport SVG i PNG",
     "criteria": [
      {
       "label": "Zamknięta strzałka",
       "points": 2,
       "description": "0: brak własnej strzałki; 1: kształt ma przerwę albo składa się z osobnych kresek; 2: jedna zamknięta ścieżka z co najmniej pięciu punktów."
      },
      {
       "label": "Poprawiony czubek",
       "points": 2,
       "description": "0: przesunięta tylko cała strzałka; 1: czubek zmieniony, ale obrys się przecina; 2: dłuższy czubek, a reszta kształtu bez zmian."
      },
      {
       "label": "Tabliczka",
       "points": 2,
       "description": "0: brak tabliczki; 1: strzałka dotyka brzegu albo trudno ją odróżnić; 2: osobny prostokąt pod strzałką i wolne miejsce dookoła."
      },
      {
       "label": "Projekt i eksporty",
       "points": 2,
       "description": "0: brakuje plików; 1: jest jeden eksport albo zostały w nim przykłady; 2: projekt, SVG i PNG pokazują tylko własne znaki."
      }
     ]
    },
    {
     "type": "choice",
     "id": "g103-export",
     "question": "Dostajesz projekt ze strzałką. Jak sprawdzisz, że to ścieżka, a nie wklejony obrazek?",
     "options": [
      "Zobaczysz, czy nazwa kończy się na .svg",
      "Spróbujesz przesunąć jeden z jej punktów",
      "Sprawdzisz, czy krawędź jest ostra przy 100%"
     ],
     "correct": [
      1
     ],
     "explanation": "Obrazek nie ma punktów do przesuwania, a ścieżka je ma. Nazwa pliku i ostry wygląd niczego nie przesądzają, bo w pliku SVG też może być wklejone zdjęcie.",
     "hint": "Co da się zrobić ze ścieżką, a czego nie da się zrobić ze zdjęciem?"
    }
   ],
   "duration": 6,
   "teacherNotes": "Poproś o zaznaczenie strzałki i przejście palcem po ekranie od punktu do punktu. W ten sposób uczeń sam znajdzie przerwę. Porównaj obserwację z wybranym opisem w rubryce.",
   "askStudents": "Pokaż punkt, który zmienił położenie. Które punkty zostały na miejscu?",
   "expectedAnswers": "Zmienił się czubek. Cztery narożniki są tam, gdzie w pierwszej wersji.",
   "commonMistakes": "Uczeń ocenia zamknięcie po kolorze wypełnienia. Poproś o obejrzenie obrysu dookoła.",
   "optionalExtension": "Dodaj na tabliczce numer sali i sprawdź, czy nie zasłania strzałki.",
   "skipIfShortOnTime": false
  },
  {
   "id": "result",
   "label": "Twój wynik",
   "title": "Pokaż wersję przed i po",
   "intro": "Otwórz projekt z dwoma znakami, odbierz kartę i opisz swoją poprawkę.",
   "grouping": "solo",
   "reading": {
    "title": "Od pięciu punktów do własnych kształtów",
    "paragraphs": [
     "W ten sam sposób powstają litery w logo, ikony aplikacji i mapy. Zawsze zaczyna się od kilku punktów, a potem poprawia się położenie każdego z nich.",
     "Zachowaj projekt, bo odpowiedzi na stronie znikną po odświeżeniu. Karta liczy tylko trzy pytania."
    ]
   },
   "activities": [
    {
     "type": "resultCard",
     "id": "g103-result",
     "title": "Pytania o punkty i ścieżki",
     "hideGrade": true,
     "sources": [
      "g103-recall",
      "g103-model",
      "g103-export"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Pierwsza strzałka narysowana",
       "text": "Wróć do opisu dwóch narzędzi zaznaczania i popraw odpowiedź."
      },
      {
       "min": 0.5,
       "name": "Punkty pod kontrolą",
       "text": "Pokaż teraz, jak przesuwasz sam czubek."
      },
      {
       "min": 0.85,
       "name": "Droga wskazana",
       "text": "Umiesz narysować własny kształt i go poprawić."
      }
     ]
    },
    {
     "type": "text",
     "id": "g103-exit",
     "question": "Który punkt strzałki zmienił położenie i w którą stronę? Skąd wiesz, że ścieżka nadal jest zamknięta?",
     "minLength": 20,
     "placeholder": "Przesunięty punkt to… Ścieżka jest zamknięta, bo…",
     "explanation": "Dobra odpowiedź nazywa jeden punkt i opisuje obrys bez wolnych końców."
    }
   ],
   "duration": 4,
   "teacherNotes": "Wyświetl trzy strzałki w małym podglądzie i poproś klasę o wskazanie najlepiej widocznej. Zapytaj, co o tym zdecydowało. Zanotuj, kto nie domknął ścieżki.",
   "askStudents": "Jaki inny kształt da się narysować z kilku punktów?",
   "expectedAnswers": "Na przykład błyskawicę, gwiazdę, domek albo dymek komiksowy.",
   "commonMistakes": "Uczeń pisze tylko „poprawiłem strzałkę”. Dopytaj, który punkt i w którą stronę.",
   "optionalExtension": "Narysuj błyskawicę z siedmiu punktów na tej samej tabliczce.",
   "skipIfShortOnTime": false
  }
 ]
};
export default normalizeLessonReferences(referencedLesson);
