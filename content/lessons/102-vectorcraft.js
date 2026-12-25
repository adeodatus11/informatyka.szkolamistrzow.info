// Klasa 1; tytuł wg rozkładu, praktyka w VectorCraft. Bez edytora na platformie.
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "102",
 "grade": 1,
 "order": 37,
 "workspace": "desktop-vectorcraft",
 "title": "Tworzenie rysunków w grafice wektorowej",
 "subtitle": "W programie VectorCraft zbudujesz z prostych figur znak klubu, który wygląda dobrze i na przycisku, i na banerze.",
 "topic": "Raster i wektor, figury, wypełnienie, obrys i SVG",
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
  "teacher": "Powiększ na rzutniku jedną ikonę w dwóch wersjach i pozwól uczniom samym nazwać różnicę. Potem pokaż rysowanie figury o podanych wymiarach.",
  "grouping": "Samodzielnie, na własnej kopii pliku. Porównanie powiększonych ikon omów z całą klasą.",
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
  "Odróżniam obraz z pikseli od obrazu z figur po powiększeniu.",
  "Buduję ikonę z osobnych figur i ustawiam je równo.",
  "Zapisuję projekt oraz pliki SVG i PNG."
 ],
 "materials": [
  "Komputer z programem VectorCraft, sprawdzonym wcześniej przez administratora.",
  "Trzy pliki z etapu Start: początek ikony oraz ta sama mała ikona jako SVG i PNG.",
  "Folder na projekt lesson-102-nazwisko.vectorcraft i dwa eksporty. Praca odbywa się bez konta."
 ],
 "teacherGuide": {
  "preparation": "Program VectorCraft 0.17.0 jest we wczesnej wersji alfa i tej wersji nie sprawdzono na Windows 11 w pracowni. Przed lekcją na koncie ucznia otwórz pliki, zapisz projekt i wykonaj eksport. Znane błędy tej wersji: #4120 i #4118 (niektóre skróty klawiszowe) oraz #4145 (duże zużycie pamięci). Jeśli program nie działa stabilnie, użyj Inkscape. DO WERYFIKACJI w pracowni: polskie nazwy poleceń z instrukcji i skróty klawiszowe. Sprawdź, czy po otwarciu 102-figury.svg każdą figurę da się zaznaczyć osobno. Tło jest zwykłym prostokątem. W tej lekcji nie używamy masek ani funkcji AI. Jeśli żaden edytor nie działa, przełóż praktykę, bo same pytania jej nie zastąpią. Źródła sprawdzono 25.10.2026 (docs/artcraft-desktop.md).",
  "summary": "Produkt ucznia: lesson-102-nazwisko.vectorcraft, plik SVG i plik PNG. Uczeń tłumaczy różnicę po powiększeniu i pokazuje, że figury da się przesuwać osobno. Pracę ocenia nauczyciel po otwarciu plików. Rubryka 0–8 pkt to samoocena, a karta z 3 pkt dotyczy tylko pytań na platformie. Obrazy do lekcji są autorskie, na licencji CC0."
 },
 "exitTicket": "Co zmienia się w wersji czarno-białej Twojego znaku? Opisz też różnicę między PNG i SVG po powiększeniu.",
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Pobierz początek ikony i dwa pliki do porównania",
   "intro": "Ten sam znak bywa na koszulce, w telefonie i na plakacie. Dziś sprawdzisz, dlaczego jeden plik znosi powiększanie, a drugi nie.",
   "grouping": "solo",
   "reading": {
    "title": "Nowy program, podobne menu",
    "paragraphs": [
     "VectorCraft służy do rysowania z figur: prostokątów, kół i linii. Menu może być po polsku albo po angielsku, dlatego angielskie nazwy poleceń są w nawiasach.",
     "Zapisz trzy pliki w folderze na dzisiejszą pracę. Dwa z nich to ta sama mała ikona. Różni je tylko sposób zapisu."
    ]
   },
   "activities": [
    {
     "type": "choice",
     "id": "g102-recall",
     "question": "Z lekcji o obrazie głośnika: powiększasz mały plik PNG do wielkości plakatu. Co się stanie?",
     "options": [
      "Obraz się wyostrzy, bo pikseli przybędzie",
      "Obraz się nie zmieni, bo PNG jest bez strat",
      "Obraz się rozmyje, bo brakuje szczegółów"
     ],
     "correct": [
      2
     ],
     "explanation": "Program musi zgadnąć brakujące punkty, więc krawędzie stają się rozmyte albo schodkowe. Dziś poznasz zapis, który tego problemu nie ma.",
     "hint": "Przypomnij sobie, skąd program bierze nowe punkty, gdy małe zdjęcie ma zająć więcej miejsca."
    },
    {
     "type": "download",
     "id": "g102-file",
     "file": "materials/grafika/102-figury.svg",
     "label": "Pobierz starter ikony (.svg)",
     "title": "Pobierz starter ikony (.svg)",
     "description": "Ciemny kwadrat, żółte koło i pionowy pasek na jasnym tle, 900 × 600. Z tego pliku zrobisz swój znak."
    },
    {
     "type": "download",
     "id": "g102-vector",
     "file": "materials/grafika/102-ikona.svg",
     "label": "Pobierz małą ikonę wektorową (.svg)",
     "title": "Pobierz małą ikonę wektorową (.svg)",
     "description": "Mała ikona zapisana jako figury. Otwórz ją obok wersji PNG."
    },
    {
     "type": "download",
     "id": "g102-raster",
     "file": "materials/grafika/102-ikona.png",
     "label": "Pobierz tę samą ikonę rastrową (.png)",
     "title": "Pobierz tę samą ikonę rastrową (.png)",
     "description": "Ta sama ikona zapisana jako 64 × 64 piksele."
    }
   ],
   "duration": 4,
   "teacherNotes": "Po pytaniu poproś o przykłady rozmazanego logo z życia, na przykład na szyldzie lub koszulce. Nie tłumacz jeszcze przyczyny. Uczniowie zobaczą ją w pierwszym kroku pracy.",
   "askStudents": "Gdzie zdarzyło Ci się zobaczyć rozmazane logo?",
   "expectedAnswers": "Na banerze, w prezentacji albo na koszulce, gdy ktoś powiększył mały obrazek z internetu.",
   "commonMistakes": "Uczeń otwiera SVG w PhotoCraft i dostaje piksele. Przypomnij, że dziś pracujemy w innym programie.",
   "optionalExtension": "Znajdź stronę, na której logo pozostaje ostre po powiększeniu do 500%.",
   "skipIfShortOnTime": false
  },
  {
   "id": "model",
   "label": "Zobacz decyzję",
   "title": "Wybierz plik, który zniesie powiększenie",
   "intro": "Zobacz dwa sposoby zapisania koła i wybierz plik dla drukarni.",
   "grouping": "solo",
   "reading": {
    "title": "Mozaika i przepis na rysunek",
    "paragraphs": [
     "Obraz rastrowy jest jak mozaika: składa się z ustalonej liczby pikseli. Tak działają zdjęcia, zrzuty ekranu oraz pliki PNG i JPG.",
     "Obraz wektorowy jest jak przepis: „narysuj koło o takim środku i takiej średnicy”. Przy każdym powiększeniu program rysuje koło od nowa. Tak działają SVG i projekt programu VectorCraft."
    ]
   },
   "activities": [
    {
     "type": "choice",
     "id": "g102-model",
     "question": "Klub chce mieć ten sam znak na długopisie i na trzymetrowym banerze. Który plik wyślesz do drukarni?",
     "options": [
      "Plik znak.svg zbudowany z figur",
      "Plik znak.png, 64 × 64 piksele",
      "Zrzut ekranu ze znakiem, znak.jpg"
     ],
     "correct": [
      0
     ],
     "explanation": "W pliku z figurami są kształty, więc drukarnia narysuje je w dowolnej wielkości. PNG i zrzut ekranu mają stałą liczbę pikseli i na banerze będą rozmyte.",
     "hint": "Baner jest ogromny. W którym pliku kształty da się narysować od nowa, zamiast rozciągać punkty?"
    }
   ],
   "duration": 7,
   "teacherNotes": "Narysuj koło na kratkach, zamalowując całe pola, a obok cyrklem lub od ręki. Zapytaj, które da się powtórzyć na całej tablicy bez schodków. Potem uczniowie odpowiadają na pytanie.",
   "askStudents": "Czy zdjęcie klasy może być zapisane jako przepis z kilku figur?",
   "expectedAnswers": "Nie w prosty sposób. Zdjęcie ma tysiące odcieni, dlatego zapisuje się je w pikselach.",
   "commonMistakes": "Uczeń uważa, że wektor jest zawsze lepszy. Podaj zdjęcie jako przykład, w którym piksele są właściwym wyborem.",
   "optionalExtension": "Podziel na dwie grupy: logo, selfie, mapa metra, skan legitymacji, znak drogowy.",
   "skipIfShortOnTime": false
  },
  {
   "id": "build",
   "label": "Zrób wersję 1",
   "title": "Porównaj ikony i zbuduj znak plus",
   "intro": "Najpierw obejrzyj powiększone ikony, a potem dokończ znak klubu. Efektem będzie równy plus w kole, złożony z osobnych figur.",
   "grouping": "solo",
   "reading": {
    "title": "Wypełnienie i obrys",
    "paragraphs": [
     "Każda figura ma wypełnienie, czyli kolor środka, i obrys, czyli kolor linii dookoła. Obrys można wyłączyć, wybierając Brak (None).",
     "Na pasku narzędzi widać dwa kwadraty: pełny to wypełnienie, pusty w środku to obrys. Program zmienia ten, który leży na wierzchu. Jeśli kolor trafia na krawędź zamiast do środka, kliknij drugi kwadrat."
    ]
   },
   "activities": [
    {
     "type": "wordSteps",
     "id": "g102-build",
     "title": "Zrób w VectorCraft znak klubu",
     "steps": [
      {
       "title": "Porównaj powiększone ikony",
       "instruction": "Przeciągnij 102-ikona.svg i 102-ikona.png na dwie karty przeglądarki. W każdej naciśnij kilka razy Ctrl i +, aż ikona będzie duża (najwyżej 500%). Obejrzyj brzeg żółtego koła.",
       "check": "W SVG brzeg koła jest gładki. W PNG jest rozmyty albo ma schodki.",
       "help": "Nie widzisz różnicy? Sprawdź, czy obie karty mają to samo powiększenie i czy jedna z nich na pewno pokazuje plik z końcówką .png."
      },
      {
       "title": "Zmień kolory figur",
       "instruction": "W VectorCraft otwórz 102-figury.svg (Plik → Otwórz, File → Open) i zapisz projekt jako lesson-102-nazwisko.vectorcraft. Naciśnij V (Zaznaczanie, Selection). Kliknij kolejno kwadrat, koło i pasek, a w panelu Kolor (Color) lub Próbki (Swatches) wybierz każdej figurze nowe wypełnienie.",
       "check": "Każda figura ma kolor wybrany przez Ciebie. Kliknięcie koła zaznacza tylko koło.",
       "help": "Zaznacza się wszystko naraz? Wybierz Obiekt → Rozgrupuj (Object → Ungroup). Przesunęło się całe tło? Naciśnij Ctrl+Z i kliknij dokładnie w figurę."
      },
      {
       "title": "Dodaj poziomy pasek i wyrównaj znak",
       "instruction": "Naciśnij M (Prostokąt, Rectangle) i kliknij raz w środku koła. Wpisz szerokość 140 i wysokość 50. Ustaw kolor pionowego paska i brak obrysu. Naciśnij V i z klawiszem Shift kliknij kwadrat, koło oraz oba paski. W panelu Okno → Wyrównaj (Window → Align) wyśrodkuj je w poziomie i w pionie.",
       "check": "W kole widać równy plus. Ramiona mają tę samą grubość i długość.",
       "help": "Okno z wymiarami się nie pojawia? Przeciągnij myszą, żeby narysować pasek, i popraw rozmiar w panelu Właściwości. Koło odsunęło się od kwadratu? Cofnij i zaznacz wszystkie cztery figury."
      }
     ]
    }
   ],
   "duration": 14,
   "teacherNotes": "Na pokazie narysuj figurę jednym kliknięciem i wpisaniem wymiarów. Nie buduj plusa za uczniów. Przy wyrównywaniu sprawdź, czy zaznaczają kwadrat razem z kołem i paskami.",
   "askStudents": "Skąd wiadomo, że koło i paski są osobnymi figurami?",
   "expectedAnswers": "Można kliknąć i przesunąć jedną z nich, a pozostałe zostają na miejscu.",
   "commonMistakes": "Uczeń łapie jasne tło i przesuwa cały dokument. Ctrl+Z cofa ruch, a potem trzeba kliknąć dokładnie w figurę.",
   "optionalExtension": "Zaokrągl końce plusa, zastępując paski prostokątami zaokrąglonymi.",
   "skipIfShortOnTime": false
  },
  {
   "id": "improve",
   "label": "Popraw i przenieś",
   "title": "Zrób wersję czarno-białą i eksporty",
   "intro": "Klub zamawia też pieczątkę, która drukuje jednym kolorem. Przygotuj drugi znak obok pierwszego i zapisz oba w jednym pliku.",
   "grouping": "solo",
   "reading": {
    "title": "Mały znak potrzebuje mocnego kontrastu",
    "paragraphs": [
     "Pieczątka nie odda dwóch podobnych odcieni. Jasna część musi być biała, a ciemna czarna.",
     "Zmniejszony podgląd szybko pokazuje kłopoty: zbyt cienkie linie i kolory, które się zlewają."
    ]
   },
   "activities": [
    {
     "type": "wordSteps",
     "id": "g102-improve",
     "title": "Dodaj drugi wariant i zapisz pliki",
     "steps": [
      {
       "title": "Zrób wariant czarno-biały",
       "instruction": "Zaznacz z klawiszem Shift cztery figury znaku i przeciągnij je w lewo. Naciśnij Ctrl+C, a potem Ctrl+V i przeciągnij kopię na prawą stronę. W kopii ustaw czarny kwadrat, białe koło i czarny plus. Pomniejsz widok do około 20% (Ctrl i –).",
       "check": "Na planszy są dwa znaki obok siebie i nic nie wystaje poza jej brzeg. Plus widać w obu, także w małym podglądzie.",
       "help": "Kolorowy znak też zrobił się czarny? Były zaznaczone obie wersje. Cofnij, kliknij puste miejsce poza planszą i zaznacz tylko kopię. Do pełnego widoku wrócisz skrótem Ctrl+0."
      },
      {
       "title": "Zapisz projekt, SVG i PNG",
       "instruction": "Naciśnij Ctrl+S. Wybierz Plik → Eksportuj → Eksportuj jako (Export As), włącz Użyj obszarów kompozycji (Use Artboards), żeby zapisała się cała biała plansza, i zapisz plik SVG o nazwie lesson-102-nazwisko.svg. Powtórz to dla formatu PNG. Otwórz SVG w przeglądarce i powiększ.",
       "check": "SVG i PNG pokazują te same dwa znaki na jasnym tle. Krawędzie SVG są gładkie przy 500%.",
       "help": "W pliku brakuje części rysunku? Sprawdź, czy figury leżą na planszy i czy opcja obszarów kompozycji jest włączona. Program mógł dopisać do nazwy numer planszy i to nie jest błąd."
      }
     ]
    }
   ],
   "duration": 10,
   "teacherNotes": "Poproś kilka osób o odejście od ekranu na dwa metry i opisanie znaku. Jeśli plus się zlewa, wracają do kontrastu. Na eksport zostaw co najmniej trzy minuty.",
   "askStudents": "Co trzeba zmienić, gdy plus znika w małym podglądzie?",
   "expectedAnswers": "Zwiększyć kontrast albo pogrubić paski. Samo przybliżenie ekranu nie pomoże odbiorcy.",
   "commonMistakes": "Uczeń eksportuje tylko PNG i uważa zadanie za skończone. Zapytaj, który plik dostanie drukarnia.",
   "optionalExtension": "Zrób trzecią wersję: jasny znak na ciemnym tle.",
   "skipIfShortOnTime": false
  },
  {
   "id": "review",
   "label": "Obejrzyj plik",
   "title": "Sprawdź figury i oceń ikonę",
   "intro": "Otwórz projekt oraz oba eksporty. Przy każdym wierszu rubryki najpierw spójrz na plik, a potem wybierz opis.",
   "grouping": "solo",
   "reading": {
    "title": "Jak szybko sprawdzić, że to nadal figury",
    "paragraphs": [
     "W projekcie kliknij jeden pasek i przesuń go. Powinien ruszyć się sam. Potem cofnij zmianę.",
     "Nauczyciel zrobi ten sam test i powiększy SVG. Obejrzy też oba znaki w małym podglądzie."
    ]
   },
   "activities": [
    {
     "type": "wordRubric",
     "id": "g102-rubric",
     "title": "Oceń swoją ikonę (0–8 pkt)",
     "filename": "lesson-102-nazwisko.vectorcraft oraz eksport SVG i PNG",
     "criteria": [
      {
       "label": "Porównanie SVG i PNG",
       "points": 2,
       "description": "0: brak porównania; 1: widać różnicę, ale nie wiadomo, skąd się bierze; 2: krawędzie wskazane i wyjaśnione pikselami oraz figurami."
      },
      {
       "label": "Osobne figury",
       "points": 2,
       "description": "0: znak jest jednym obrazem; 1: część figur da się przesunąć; 2: kwadrat, koło i oba paski można zmieniać osobno."
      },
      {
       "label": "Dwa czytelne znaki",
       "points": 2,
       "description": "0: brak własnych zmian; 1: jest drugi znak, ale plus się zlewa; 2: wersja kolorowa i czarno-biała są czytelne przy 20%."
      },
      {
       "label": "Projekt i eksporty",
       "points": 2,
       "description": "0: brakuje plików; 1: jest projekt albo tylko jeden eksport; 2: projekt, SVG i PNG otwierają się i pokazują te same znaki."
      }
     ]
    },
    {
     "type": "choice",
     "id": "g102-export",
     "question": "Kolega zmienił nazwę pliku logo.png na logo.svg i chce powiększyć znak na baner. Co mu powiesz?",
     "options": [
      "Teraz krawędzie będą gładkie",
      "W pliku nadal są tylko piksele",
      "Wystarczy wpisać większy rozmiar"
     ],
     "correct": [
      1
     ],
     "explanation": "Nowa końcówka nazwy nie zamienia pikseli na figury, a program może takiego pliku w ogóle nie otworzyć. Znak trzeba narysować z figur albo wziąć z projektu.",
     "hint": "Czy zmiana nazwy pliku zmienia to, co jest w środku?"
    }
   ],
   "duration": 6,
   "teacherNotes": "Poproś ucznia o przesunięcie jednego paska w projekcie. Jeśli rusza się cały znak, sprawdź, czy to grupa, czy wklejony obraz. Porównaj wynik z rubryką ucznia.",
   "askStudents": "Przesuń jeden pasek plusa. Co się stało z resztą znaku?",
   "expectedAnswers": "Reszta została na miejscu, bo każda figura jest osobnym obiektem.",
   "commonMistakes": "Uczeń ocenia znak tylko w dużym powiększeniu. Poproś o widok 20%.",
   "optionalExtension": "Zmień znak plus na inny prosty symbol z dwóch lub trzech figur.",
   "skipIfShortOnTime": false
  },
  {
   "id": "result",
   "label": "Twój wynik",
   "title": "Pokaż dwa znaki i opisz różnicę",
   "intro": "Otwórz projekt na planszy z dwoma znakami, odbierz kartę i odpowiedz na pytanie.",
   "grouping": "solo",
   "reading": {
    "title": "Co przyda się na następnych zajęciach",
    "paragraphs": [
     "Umiesz już zaznaczać figury, zmieniać ich kolor i układać je równo. Kolejnym krokiem będzie rysowanie własnych kształtów z linii i krzywych.",
     "Zachowaj projekt w folderze. Odpowiedzi na tej stronie znikną po odświeżeniu, a karta liczy tylko trzy pytania."
    ]
   },
   "activities": [
    {
     "type": "resultCard",
     "id": "g102-result",
     "title": "Pytania o piksele i figury",
     "hideGrade": true,
     "sources": [
      "g102-recall",
      "g102-model",
      "g102-export"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Pierwsze figury ułożone",
       "text": "Wróć do porównania mozaiki i przepisu, a potem popraw odpowiedź."
      },
      {
       "min": 0.5,
       "name": "Rozpoznajesz oba zapisy",
       "text": "Pokaż teraz różnicę na powiększonej ikonie."
      },
      {
       "min": 0.85,
       "name": "Znak w każdym rozmiarze",
       "text": "Wiesz, który plik wybrać do druku, a który na ekran."
      }
     ]
    },
    {
     "type": "text",
     "id": "g102-exit",
     "question": "Co zmienia się w wersji czarno-białej Twojego znaku? Opisz też różnicę między PNG i SVG po powiększeniu.",
     "minLength": 20,
     "placeholder": "W wersji czarno-białej… Po powiększeniu PNG…, a SVG…",
     "explanation": "Dobra odpowiedź podaje konkretną zmianę koloru lub kształtu i opisuje krawędź w obu plikach."
    }
   ],
   "duration": 4,
   "teacherNotes": "Pokaż na rzutniku dwa znaki uczniów w małym podglądzie i zapytaj, który łatwiej rozpoznać. Zanotuj, kto miał kłopot z wypełnieniem i obrysem, bo wróci on przy ścieżkach.",
   "askStudents": "Co wyślesz do drukarni, a co wstawisz do prezentacji?",
   "expectedAnswers": "Do drukarni SVG, bo można go powiększyć. Do prezentacji wystarczy PNG w odpowiednim rozmiarze.",
   "commonMistakes": "Uczeń pisze, że SVG jest „ładniejszy”. Poproś o opis krawędzi po powiększeniu.",
   "optionalExtension": "Sprawdź, ile kB waży Twój SVG, a ile PNG.",
   "skipIfShortOnTime": false
  }
 ]
};
export default normalizeLessonReferences(referencedLesson);
