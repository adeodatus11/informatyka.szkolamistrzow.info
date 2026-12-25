// Klasa 1; tytuł wg rozkładu, praktyka w VectorCraft. Bez edytora na platformie.
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "104",
 "grade": 1,
 "order": 39,
 "workspace": "desktop-vectorcraft",
 "title": "Rysowanie przestrzenne, przekształcenia i warstwy w programie Inkscape",
 "subtitle": "W programie VectorCraft ułożysz z jednego pudełka ilustrację do sklepu: zmniejszysz kopię, obrócisz drugą i podzielisz rysunek na warstwy.",
 "topic": "Rysunek przestrzenny 2D, kopiowanie, skala, obrót, kolejność i warstwy",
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
  "teacher": "Zacznij od trzech kartek w różnych odcieniach i zapytaj, jak ułożyć z nich pudełko. Potem pokaż jedno przekształcenie z wpisaną liczbą.",
  "grouping": "Samodzielnie, na własnej kopii pliku. Zasłanianie i kolejność omów z całą klasą na jednym przykładzie.",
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
  "Wyjaśniam, dlaczego trzy płaskie ściany wyglądają jak pudełko.",
  "Kopiuję, zmniejszam i obracam cały obiekt bez zniekształceń.",
  "Dzielę rysunek na warstwy i decyduję, co leży z przodu."
 ],
 "materials": [
  "Komputer z programem VectorCraft, sprawdzonym wcześniej przez administratora.",
  "Plik z pudełkiem z etapu Start. Praca odbywa się na komputerze, bez konta.",
  "Folder na projekt lesson-104-nazwisko.vectorcraft oraz pliki SVG i PNG."
 ],
 "teacherGuide": {
  "preparation": "Program VectorCraft 0.17.0 jest we wczesnej wersji alfa i tej wersji nie sprawdzono na Windows 11 w pracowni. Przed lekcją na koncie ucznia otwórz pliki, zapisz projekt i wykonaj eksport. Znane błędy tej wersji: #4120 i #4118 (niektóre skróty klawiszowe) oraz #4145 (duże zużycie pamięci). Jeśli program nie działa stabilnie, użyj Inkscape. DO WERYFIKACJI w pracowni: polskie nazwy poleceń z instrukcji i skróty klawiszowe. Po otwarciu pliku całość leży na jednej warstwie, a pudełko jest grupą trzech ścian. Sprawdź to na komputerze ucznia. Nie używamy narzędzi 3D programu. Warstwy twórz z panelu, a nie skrótem Ctrl+L. Jeśli żaden edytor nie działa, przełóż praktykę, bo same pytania jej nie zastąpią. Źródła sprawdzono 25.10.2026 (docs/artcraft-desktop.md).",
  "summary": "Produkt ucznia: lesson-104-nazwisko.vectorcraft, plik SVG i plik PNG. Uczeń pokazuje trzy warstwy, proporcjonalną kopię oraz pudełko schowane częściowo za innym. Pracę ocenia nauczyciel po otwarciu plików. Rubryka 0–8 pkt to samoocena, a karta z 3 pkt dotyczy tylko pytań na platformie. Obrazy do lekcji są autorskie, na licencji CC0."
 },
 "exitTicket": "Które pudełko leży z przodu i jak to ustawiono? Dlaczego ten rysunek nie jest modelem 3D?",
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Pobierz pudełko",
   "intro": "Sklep chce pokazać na stronie kilka paczek różnej wielkości. Nie trzeba rysować każdej osobno, wystarczy jedno dobre pudełko.",
   "grouping": "solo",
   "reading": {
    "title": "Jeden rysunek, wiele kopii",
    "paragraphs": [
     "W pliku jest gotowe pudełko. Jego ściany tworzą grupę, czyli zestaw, który zaznacza się i przesuwa razem.",
     "Zapisz plik w folderze na dzisiejszą pracę. Przygotujesz z niego trzy paczki, podpis i porządek na warstwach."
    ]
   },
   "activities": [
    {
     "type": "choice",
     "id": "g104-recall",
     "question": "Z lekcji o strzałce: chcesz przesunąć cały znak, a rusza się tylko jego jeden punkt. Co zrobisz?",
     "options": [
      "Narysujesz cały znak od początku",
      "Powiększysz widok i spróbujesz znowu",
      "Przełączysz się na Zaznaczanie (V)"
     ],
     "correct": [
      2
     ],
     "explanation": "Zaznaczanie chwyta cały obiekt lub całą grupę. Zaznaczanie bezpośrednie służy do pojedynczych punktów. Dziś będziesz przesuwać całe pudełka.",
     "hint": "Masz dwa narzędzia zaznaczania. Które z nich chwyta całość?"
    },
    {
     "type": "download",
     "id": "g104-file",
     "file": "materials/grafika/104-przestrzen.svg",
     "label": "Pobierz pudełko z płaskich figur (.svg)",
     "title": "Pobierz pudełko z płaskich figur (.svg)",
     "description": "Pudełko z trzech ścian na jasnym tle, 900 × 600. Pod nim jest miejsce na podpis."
    }
   ],
   "duration": 4,
   "teacherNotes": "Po pytaniu pokaż trzy kartki w różnych odcieniach i poproś o ułożenie z nich bryły. Zapytaj, dlaczego jedna ściana powinna być jaśniejsza. Potem uczniowie pobierają plik.",
   "askStudents": "Gdzie widzisz płaskie rysunki, które wyglądają przestrzennie?",
   "expectedAnswers": "Na ikonach aplikacji, planach sklepów, w starszych grach albo na instrukcjach składania mebli.",
   "commonMistakes": "Uczeń chce rysować każdą paczkę od zera. Zapytaj, ile czasu zajmie poprawka koloru w trzech osobnych rysunkach.",
   "optionalExtension": "Narysuj na kartce sześcian z trzech czworokątów.",
   "skipIfShortOnTime": false
  },
  {
   "id": "model",
   "label": "Zobacz decyzję",
   "title": "Policz wymiary zmniejszonej kopii",
   "intro": "Zobacz, skąd bierze się wrażenie głębi, i sprawdź na liczbach, kiedy zmniejszony rysunek nie jest zniekształcony.",
   "grouping": "solo",
   "reading": {
    "title": "Trzy odcienie i jedna proporcja",
    "paragraphs": [
     "Pudełko wygląda przestrzennie, bo każda ściana ma inny odcień. Górna jest najjaśniejsza, jakby padało na nią światło. Prawa jest w cieniu.",
     "Skalowanie to zmiana wielkości. Kształt się nie zmieni, gdy szerokość i wysokość pomnożysz przez tę samą liczbę. Obraz 300 × 200 zmniejszony do 70% ma 210 × 140."
    ]
   },
   "activities": [
    {
     "type": "choice",
     "id": "g104-model",
     "question": "Naklejka ma 200 × 100 pikseli. Zmniejszasz ją do 100 pikseli szerokości. Jaka wysokość nie zniekształci rysunku?",
     "options": [
      "50 pikseli",
      "80 pikseli",
      "100 pikseli"
     ],
     "correct": [
      0
     ],
     "explanation": "Szerokość zmalała o połowę, więc wysokość też musi: 100 : 2 = 50. Przy każdej innej wysokości rysunek będzie ściśnięty albo rozciągnięty.",
     "hint": "Ile razy zmniejszyła się szerokość? Zrób to samo z wysokością."
    }
   ],
   "duration": 7,
   "teacherNotes": "Na dowolnym prostokącie z kołem w środku pokaż złe skalowanie: zmień tylko szerokość. Koło stanie się elipsą. Potem cofnij i wpisz tę samą wartość dla obu wymiarów.",
   "askStudents": "Kwadrat 40 × 40 ma po zmianie 80 × 40. Skąd wiesz, że jest zniekształcony?",
   "expectedAnswers": "Szerokość wzrosła dwa razy, a wysokość wcale. To już nie jest kwadrat.",
   "commonMistakes": "Uczeń odejmuje tyle samo od obu wymiarów. Policz z klasą 300 – 90 i 200 – 90 i porównaj z wynikiem 210 × 140.",
   "optionalExtension": "Oblicz wymiary plakatu 600 × 400 po zmniejszeniu do 25%.",
   "skipIfShortOnTime": false
  },
  {
   "id": "build",
   "label": "Zrób wersję 1",
   "title": "Ustaw trzy paczki i podpis",
   "intro": "Najpierw przygotuj warstwy, a potem kopie. Efektem będą trzy pudełka: duże, zmniejszone i obrócone, oraz poziomy podpis.",
   "grouping": "solo",
   "reading": {
    "title": "Grupa i warstwa to nie to samo",
    "paragraphs": [
     "Grupa trzyma razem części jednej rzeczy, na przykład ściany pudełka. Warstwa jest jak przezroczysta folia, na której leży wiele rzeczy. Możesz ją jednym kliknięciem ukryć.",
     "Nowy obiekt trafia na warstwę podświetloną w panelu. Zanim coś narysujesz lub wpiszesz, spójrz, która jest wybrana."
    ]
   },
   "activities": [
    {
     "type": "wordSteps",
     "id": "g104-build",
     "title": "Zbuduj ilustrację w VectorCraft",
     "steps": [
      {
       "title": "Przygotuj trzy warstwy",
       "instruction": "Otwórz 104-przestrzen.svg i zapisz projekt jako lesson-104-nazwisko.vectorcraft. W panelu Warstwy (Layers) kliknij dwa razy nazwę warstwy i wpisz Tło. Przyciskiem Utwórz nową warstwę (Create New Layer) dodaj nad nią Pudełka i Opisy. Kliknij pudełko, potem warstwę Pudełka i wybierz Obiekt → Ułóż → Przenieś na bieżącą warstwę (Send to Current Layer).",
       "check": "Po wyłączeniu oka przy warstwie Pudełka znika całe pudełko, a jasne tło zostaje.",
       "help": "Zniknęło też tło? Ono również trafiło na warstwę Pudełka. Cofnij i zaznacz tylko pudełko. Znika jedna ściana? Zaznacz całą grupę narzędziem Zaznaczanie (V)."
      },
      {
       "title": "Dodaj mniejszą kopię",
       "instruction": "Zaznacz pudełko i wybierz Obiekt → Przekształć → Skaluj (Object → Transform → Scale). Przy opcji Jednolity (Uniform) wpisz 70%, zaznacz Kopiuj (Copy) i zatwierdź. Kopia pojawi się na oryginale, więc przeciągnij ją na prawą stronę.",
       "check": "Są dwa pudełka: duże i mniejsze. Oba mają ten sam kształt, a ściany stykają się bez przerw.",
       "help": "Jest tylko jedno, mniejsze pudełko? Pole Kopiuj było wyłączone. Naciśnij Ctrl+Z i powtórz polecenie z zaznaczonym polem."
      },
      {
       "title": "Obróć drugą kopię i dodaj podpis",
       "instruction": "Zaznacz małe pudełko i wybierz Obiekt → Przekształć → Obróć (Rotate). Wpisz kąt 15°, zaznacz Kopiuj i przeciągnij kopię na lewą stronę. Kliknij warstwę Opisy, naciśnij T (Tekst, Type), kliknij pod dużym pudełkiem i wpisz: MATERIAŁY DO WYSYŁKI.",
       "check": "Widać trzy pudełka, a jedno jest przechylone. Podpis jest poziomy i leży na warstwie Opisy.",
       "help": "Podpis jest przechylony? Był zaznaczony razem z pudełkiem, więc cofnij obrót. Podpis znika razem z pudełkami? Zaznacz go, kliknij warstwę Opisy i przenieś tak jak w pierwszym kroku."
      }
     ]
    }
   ],
   "duration": 14,
   "teacherNotes": "Pokaż tworzenie i zmianę nazwy jednej warstwy, a resztę zostaw uczniom. Po sześciu minutach sprawdź ukrywanie warstwy Pudełka. Na kopii zwróć uwagę na pole kopiowania w oknie skalowania.",
   "askStudents": "Co się stanie po ukryciu warstwy Pudełka?",
   "expectedAnswers": "Znikną wszystkie pudełka, a tło i podpis zostaną.",
   "commonMistakes": "Uczeń skaluje oryginał, bo nie włącza kopiowania. Cofnięcie wystarczy, a potem trzeba zaznaczyć pole w oknie.",
   "optionalExtension": "Zmień odcienie ścian małego pudełka tak, aby światło padało z prawej strony.",
   "skipIfShortOnTime": false
  },
  {
   "id": "improve",
   "label": "Popraw i przenieś",
   "title": "Schowaj jedną paczkę za drugą",
   "intro": "Ustawione obok siebie pudełka wyglądają jak na półce. Nałóż je na siebie, żeby rysunek nabrał głębi, i zapisz gotową ilustrację.",
   "grouping": "solo",
   "reading": {
    "title": "Kto kogo zasłania",
    "paragraphs": [
     "Obiekt leżący wyżej zasłania ten, który leży niżej. Mniejsze pudełko schowane częściowo za większym wydaje się stać dalej.",
     "Kolejność na jednej warstwie zmieniają polecenia z menu Ułóż. Pudełko wysłane pod spód nie zniknie pod tłem, bo tło leży na osobnej, niższej warstwie."
    ]
   },
   "activities": [
    {
     "type": "wordSteps",
     "id": "g104-improve",
     "title": "Ustal kolejność i zapisz pliki",
     "steps": [
      {
       "title": "Nałóż pudełka i sprawdź warstwy",
       "instruction": "Przeciągnij jedno małe pudełko tak, żeby częściowo nachodziło na duże. Wybierz Obiekt → Ułóż → Przenieś pod spód (Arrange → Send to Back) albo Przenieś na wierzch (Bring to Front). Zdecyduj, co wygląda lepiej. Wyłącz i włącz po kolei oko przy każdej z trzech warstw.",
       "check": "Widać, które pudełko stoi z przodu. Po ukryciu jednej warstwy pozostałe są nadal widoczne.",
       "help": "Kolejność się nie zmienia? Pudełka leżą na różnych warstwach. Zaznacz małe, kliknij warstwę Pudełka i użyj polecenia Przenieś na bieżącą warstwę."
      },
      {
       "title": "Popraw jedną rzecz i zapisz pliki",
       "instruction": "Obejrzyj całość skrótem Ctrl+0 i popraw jedną rzecz: odstęp, położenie podpisu albo pudełko wystające poza planszę. Zapisz projekt (Ctrl+S). Wybierz Plik → Eksportuj → Eksportuj jako (Export As) z opcją Użyj obszarów kompozycji (Use Artboards) i zapisz lesson-104-nazwisko.svg, a potem PNG.",
       "check": "Oba pliki pokazują trzy pudełka i cały podpis na jasnym tle.",
       "help": "W eksporcie brakuje pudełek, tła albo podpisu? Sprawdź, czy wszystkie warstwy są włączone. Litery wyglądają inaczej w SVG? Porównaj z plikiem PNG i powiedz o tym nauczycielowi."
      }
     ]
    }
   ],
   "duration": 10,
   "teacherNotes": "Poproś jedną osobę o pokazanie dwóch wersji: małe pudełko z przodu i z tyłu. Klasa mówi, które wydaje się bliżej. Potem uczniowie sami wybierają kolejność i eksportują.",
   "askStudents": "Dlaczego dziś polecenie „Przenieś pod spód” nie chowa pudełka pod tłem?",
   "expectedAnswers": "Bo działa w obrębie warstwy Pudełka, a tło jest na niższej warstwie.",
   "commonMistakes": "Uczeń zasłania podpis pudełkiem albo odwrotnie. Poproś o przeczytanie podpisu po włączeniu wszystkich warstw.",
   "optionalExtension": "Dodaj czwarte pudełko w skali 50% i ustaw je najdalej.",
   "skipIfShortOnTime": false
  },
  {
   "id": "review",
   "label": "Obejrzyj plik",
   "title": "Sprawdź warstwy i oceń ilustrację",
   "intro": "Otwórz projekt, SVG i PNG. Wyłącz po kolei każdą warstwę, a potem wybierz w rubryce pasujące opisy.",
   "grouping": "solo",
   "reading": {
    "title": "Trzy szybkie próby",
    "paragraphs": [
     "Ukryj warstwę Pudełka i zobacz, co zostało. Kliknij małe pudełko i sprawdź, czy zaznacza się całe. Porównaj jego kształt z dużym.",
     "Nauczyciel powtórzy te próby na Twoim komputerze. Zapyta też, co zmieniła ostatnia poprawka."
    ]
   },
   "activities": [
    {
     "type": "wordRubric",
     "id": "g104-rubric",
     "title": "Oceń swoją ilustrację (0–8 pkt)",
     "filename": "lesson-104-nazwisko.vectorcraft oraz eksport SVG i PNG",
     "criteria": [
      {
       "label": "Ściany pudełka",
       "points": 2,
       "description": "0: brak pudełka; 1: ściany się rozeszły albo mają ten sam odcień; 2: ściany stykają się i mają trzy różne odcienie."
      },
      {
       "label": "Kopie",
       "points": 2,
       "description": "0: jest tylko jedno pudełko; 1: kopia jest rozciągnięta albo obrócono samą ścianę; 2: jedna kopia ma ten sam kształt, a druga jest obrócona w całości."
      },
      {
       "label": "Warstwy i zasłanianie",
       "points": 2,
       "description": "0: wszystko leży na jednej warstwie; 1: część obiektów jest na złej warstwie; 2: Tło, Pudełka i Opisy ukrywają się osobno, a jedno pudełko zasłania drugie."
      },
      {
       "label": "Poprawka i pliki",
       "points": 2,
       "description": "0: brakuje plików; 1: jest jeden eksport albo nie ma poprawki; 2: projekt, SVG i PNG otwierają się, a poprawkę da się wskazać."
      }
     ]
    },
    {
     "type": "choice",
     "id": "g104-export",
     "question": "Kolega chce od razu wydrukować Twój rysunek na drukarce 3D. Czy to się uda?",
     "options": [
      "Tak, bo pudełko ma trzy ściany",
      "Nie, bo to tylko płaskie figury",
      "Tak, jeśli plik nazwie pudelko.stl"
     ],
     "correct": [
      1
     ],
     "explanation": "Drukarka 3D potrzebuje opisu bryły: jej wysokości, tyłu i spodu. Rysunek ma tylko trzy figury na płaszczyźnie i daje złudzenie głębi. Zmiana nazwy niczego do pliku nie dodaje.",
     "hint": "Pomyśl, czy w pliku jest zapisany tył i spód pudełka."
    }
   ],
   "duration": 6,
   "teacherNotes": "Poproś ucznia o ukrycie warstwy Pudełka. Jeśli zniknie też podpis lub tło, wspólnie znajdźcie obiekt na złej warstwie. Rozciągniętą kopię najłatwiej poznać po kącie górnej ściany.",
   "askStudents": "Która paczka stoi najdalej i po czym to widać?",
   "expectedAnswers": "Ta, którą częściowo zasłaniają inne. Dodatkowo może być mniejsza.",
   "commonMistakes": "Uczeń nazywa warstwy, ale wszystko leży na jednej. Poproś o ukrycie każdej po kolei.",
   "optionalExtension": "Dodaj warstwę Cienie i narysuj na niej ciemny owal pod dużym pudełkiem.",
   "skipIfShortOnTime": false
  },
  {
   "id": "result",
   "label": "Twój wynik",
   "title": "Pokaż ilustrację i wyjaśnij kolejność",
   "intro": "Otwórz wyeksportowany rysunek, odbierz kartę i napisz, co leży z przodu.",
   "grouping": "solo",
   "reading": {
    "title": "Porządek, który oszczędza czas",
    "paragraphs": [
     "Gdy sklep zmieni napis, poprawisz tylko warstwę Opisy. Gdy zmieni tło, pudełka zostaną nietknięte. Tak pracuje się przy większych projektach.",
     "Zachowaj projekt z warstwami. Karta liczy trzy pytania, a odpowiedzi znikną po odświeżeniu strony."
    ]
   },
   "activities": [
    {
     "type": "resultCard",
     "id": "g104-result",
     "title": "Pytania o skalę, grupy i głębię",
     "hideGrade": true,
     "sources": [
      "g104-recall",
      "g104-model",
      "g104-export"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Paczki spakowane",
       "text": "Wróć do przykładu 300 × 200 i policz proporcję jeszcze raz."
      },
      {
       "min": 0.5,
       "name": "Proporcje się zgadzają",
       "text": "Pokaż teraz, jak ukrywasz jedną warstwę."
      },
      {
       "min": 0.85,
       "name": "Magazyn uporządkowany",
       "text": "Umiesz kopiować, skalować i układać obiekty."
      }
     ]
    },
    {
     "type": "text",
     "id": "g104-exit",
     "question": "Które pudełko leży z przodu i jak to ustawiono? Dlaczego ten rysunek nie jest modelem 3D?",
     "minLength": 20,
     "placeholder": "Z przodu leży… Ustawienie zmienia polecenie… To nie jest model 3D, bo…",
     "explanation": "Dobra odpowiedź nazywa użyte polecenie i mówi, czego brakuje płaskiemu rysunkowi."
    }
   ],
   "duration": 4,
   "teacherNotes": "Pokaż dwie ilustracje z różną kolejnością pudełek i zapytaj, gdzie widać większą głębię. Zapowiedz, że prawdziwe bryły powstają w innym programie. Zanotuj osoby, które mieszały warstwy z grupami.",
   "askStudents": "Klient chce ciemniejsze tło. Co trzeba zmienić, a co zostaje?",
   "expectedAnswers": "Zmieniam obiekt na warstwie Tło. Pudełka i podpis zostają bez zmian.",
   "commonMistakes": "Uczeń nazywa rysunek modelem 3D. Zapytaj, jak wygląda tył pudełka i gdzie jest zapisany.",
   "optionalExtension": "Zaproponuj, na jakiej warstwie umieścić cenę i dlaczego.",
   "skipIfShortOnTime": false
  }
 ]
};
export default normalizeLessonReferences(referencedLesson);
