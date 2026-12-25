// Klasa 1; tytuł wg rozkładu, praktyka w PhotoCraft. Bez edytora na platformie.
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "100",
 "grade": 1,
 "order": 16,
 "workspace": "desktop-photocraft",
 "title": "Stosowanie narzędzi selekcji w programie GIMP",
 "subtitle": "W programie PhotoCraft wytniesz paczkę z tła i przeniesiesz ją w nowe miejsce. Każdy błąd na krawędzi da się potem poprawić.",
 "topic": "Selekcja, maska warstwy, brzeg obiektu i uczciwe oznaczenie fotomontażu",
 "icon": "palette",
 "tags": [
  "PhotoCraft",
  "plik roboczy",
  "PNG"
 ],
 "duration": 45,
 "curriculum": "PP 2024, liceum/technikum, zakres podstawowy: II.2 — dobór aplikacji i pracy lokalnej; II.3.a — tworzenie i przekształcanie grafiki 2D oraz dobór formatu. Modele 3D nie są realizowane w tej lekcji.",
 "format": {
  "name": "Krótki pokaz, własny plik i poprawa według kryterium",
  "student": "W temacie z rozkładu jest ogólnie program graficzny, ale pracujesz w programie PhotoCraft. Strona daje instrukcję, pliki i pytania. Obraz powstaje w programie i to jego pokazujesz nauczycielowi.",
  "teacher": "Pokaż maskę na prostym kształcie i od razu ją popraw. Uczniowie mają zobaczyć, że ukryte piksele wracają.",
  "grouping": "Samodzielnie, na własnej kopii pliku. Rozmowę o podpisie pod montażem poprowadź z całą klasą.",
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
  "Zaznaczam obiekt narzędziem dopasowanym do jego kształtu.",
  "Ukrywam tło maską warstwy, zamiast je kasować.",
  "Poprawiam krawędź na masce i podpisuję fotomontaż."
 ],
 "materials": [
  "Komputer z programem PhotoCraft, sprawdzonym wcześniej przez administratora.",
  "Obraz paczki i nowe tło z etapu Start. Praca odbywa się na komputerze, bez konta.",
  "Folder na projekt lesson-100-nazwisko.pcraft i dwa obrazy PNG."
 ],
 "teacherGuide": {
  "preparation": "Program PhotoCraft 0.16.0 jest we wczesnej wersji alfa i tej wersji nie sprawdzono na Windows 11 w pracowni. Przed lekcją na koncie ucznia otwórz pliki, zapisz projekt i wykonaj eksport. Zgłoszenie #9508 opisuje zamykanie się programu przy otwieraniu plików. Jeśli tak jest w pracowni, użyj sprawdzonej starszej wersji albo GIMP-a. DO WERYFIKACJI w pracowni: polskie nazwy poleceń z instrukcji i skróty klawiszowe. Na pokazie użyj maski zwykłej warstwy, a nie maski filtra. Automatycznego usuwania tła dziś nie używamy. Paczka ma sześć prostych narożników. Jeśli żaden edytor nie działa, przełóż praktykę, bo same pytania jej nie zastąpią. Źródła sprawdzono 25.10.2026 (docs/artcraft-desktop.md).",
  "summary": "Produkt ucznia: lesson-100-nazwisko.pcraft oraz dwa pliki PNG. Uczeń ukrywa tło maską, poprawia krawędź i podpisuje zmianę tła. Pracę ocenia nauczyciel po otwarciu plików. Rubryka 0–8 pkt to samoocena, a karta z 3 pkt dotyczy tylko pytań na platformie. Obrazy do lekcji są autorskie, na licencji CC0."
 },
 "exitTicket": "Które miejsce maski wymagało poprawki? Dlaczego pod obrazem jest podpis o zmianie tła?",
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Pobierz paczkę i nowe tło",
   "intro": "Sklepy internetowe pokazują ten sam produkt na wielu tłach. Dziś zrobisz to z rysunkiem paczki.",
   "grouping": "solo",
   "reading": {
    "title": "Ukrywanie zamiast kasowania",
    "paragraphs": [
     "Na poprzedniej lekcji ukrywałeś lub ukrywałaś całe warstwy. Teraz ukryjesz tylko fragment jednej warstwy: tło wokół paczki.",
     "Zapisz oba pliki w folderze na dzisiejszą pracę. Paczka jest rysunkiem przygotowanym do tej lekcji, więc możesz ją dowolnie przerabiać."
    ]
   },
   "activities": [
    {
     "type": "choice",
     "id": "g100-recall",
     "question": "Z poprzedniej lekcji o warstwach: wyłączasz oko przy warstwie Pad i zapisujesz projekt. Co dzieje się z padem?",
     "options": [
      "Znika z pliku na stałe",
      "Nie widać go, ale zostaje w pliku",
      "Przechodzi pod warstwę Tło"
     ],
     "correct": [
      1
     ],
     "explanation": "Oko zmienia tylko to, co widać. Maska, którą dziś poznasz, działa podobnie, ale ukrywa wybrany fragment warstwy.",
     "hint": "Pomyśl, co się stanie, gdy klikniesz to samo miejsce drugi raz."
    },
    {
     "type": "download",
     "id": "g100-object",
     "file": "materials/grafika/100-paczka.png",
     "label": "Pobierz paczkę na tle (.png)",
     "title": "Pobierz paczkę na tle (.png)",
     "description": "Karton na jasnym tle, 900 × 600 pikseli. Ma sześć prostych narożników."
    },
    {
     "type": "download",
     "id": "g100-bg",
     "file": "materials/grafika/100-tlo.png",
     "label": "Pobierz nowe tło (.png)",
     "title": "Pobierz nowe tło (.png)",
     "description": "Jasnozielone tło, 900 × 600 pikseli. Trafi pod paczkę."
    }
   ],
   "duration": 4,
   "teacherNotes": "Po pytaniu poproś jedną osobę o pokazanie na swoim projekcie, że ukryta warstwa wraca. Potem uczniowie pobierają pliki. Sprawdź, czy trafiają do folderu lekcji.",
   "askStudents": "Dlaczego lepiej ukryć niepotrzebny fragment, niż go skasować?",
   "expectedAnswers": "Ukryty fragment można odzyskać, gdy klient zmieni zdanie albo gdy obetniemy za dużo.",
   "commonMistakes": "Uczeń myśli, że wyłączone oko usuwa warstwę z pliku. Poproś o ponowne kliknięcie w to samo miejsce.",
   "optionalExtension": "Znajdź w sklepie internetowym produkt pokazany na białym tle i na zdjęciu z wnętrza.",
   "skipIfShortOnTime": false
  },
  {
   "id": "model",
   "label": "Zobacz decyzję",
   "title": "Wybierz sposób, który pozwala cofnąć błąd",
   "intro": "Obejrzyj na pokazie, jak zaznaczenie zmienia się w maskę. Potem zdecyduj, w której wersji pracy da się odzyskać ucięty fragment.",
   "grouping": "solo",
   "reading": {
    "title": "Zaznaczenie mówi „gdzie”, a maska mówi „co widać”",
    "paragraphs": [
     "Zaznaczenie, czyli selekcja, to obszar otoczony migającą linią. Program zmienia tylko to, co jest w środku. Prostokątem zaznaczysz ekran, elipsą piłkę, a lassem wielokątnym karton z prostymi krawędziami.",
     "Maska to dodatkowy, czarno-biały obrazek przypięty do warstwy. Tam, gdzie jest biała, warstwę widać. Tam, gdzie jest czarna, warstwa jest ukryta, ale jej piksele nadal są w pliku."
    ]
   },
   "activities": [
    {
     "type": "choice",
     "id": "g100-model",
     "question": "Na nowym tle widać, że brakuje narożnika paczki. Kiedy odzyskasz go bez rysowania od nowa?",
     "options": [
      "Gdy tło skasowano gumką",
      "Gdy zapisano tylko obraz PNG",
      "Gdy tło ukryto maską"
     ],
     "correct": [
      2
     ],
     "explanation": "Maska tylko ukrywa piksele, więc wystarczy zamalować jej fragment bielą. Gumka usuwa piksele, a PNG nie ma ani maski, ani warstw.",
     "hint": "W którym przypadku brakujące piksele nadal są w pliku?"
    }
   ],
   "duration": 7,
   "teacherNotes": "Na dowolnym obrazie zaznacz prostokąt, utwórz maskę i zamaluj ją raz czernią, raz bielą. Mów, który kolor co robi. Nie używaj pliku z paczką, żeby nie zrobić zadania za uczniów.",
   "askStudents": "Co się stanie, gdy na masce zamalujesz czernią kawałek obiektu?",
   "expectedAnswers": "Ten kawałek zniknie z obrazu. Po zamalowaniu bielą wróci, bo piksele są nadal w warstwie.",
   "commonMistakes": "Uczeń myli maskę z gumką. Pokaż, że po gumce biały pędzel maluje tylko białą plamę, a na masce przywraca obraz.",
   "optionalExtension": "Dobierz narzędzie zaznaczania do okna, monety i gwiazdy.",
   "skipIfShortOnTime": false
  },
  {
   "id": "build",
   "label": "Zrób wersję 1",
   "title": "Wytnij paczkę i podłóż nowe tło",
   "intro": "Wykonaj trzy kroki w PhotoCraft. Skończysz, gdy paczka stanie na zielonym tle z podpisem, a stare tło będzie tylko ukryte.",
   "grouping": "solo",
   "reading": {
    "title": "Dlaczego lasso wielokątne",
    "paragraphs": [
     "Karton ma same proste krawędzie. Lasso wielokątne łączy kolejne kliknięcia prostymi odcinkami, więc wystarczy wskazać narożniki.",
     "Szachownica na ekranie oznacza przezroczystość, czyli brak widocznych pikseli. Nie jest częścią obrazu i nie pojawi się w pliku PNG."
    ]
   },
   "activities": [
    {
     "type": "wordSteps",
     "id": "g100-build",
     "title": "Zrób w PhotoCraft pierwszą wersję",
     "steps": [
      {
       "title": "Zaznacz paczkę",
       "instruction": "Otwórz 100-paczka.png i zapisz projekt jako lesson-100-nazwisko.pcraft (Plik → Zapisz jako, Save As). Na pasku narzędzi przytrzymaj ikonę lassa i wybierz Lasso wielokątne (Polygonal Lasso). Klikaj po kolei sześć narożników paczki, a na końcu kliknij znowu pierwszy.",
       "check": "Migająca linia biegnie dookoła kartonu i nie obejmuje pustego tła.",
       "help": "Zły punkt? Naciśnij Backspace, a wróci poprzedni. Zaznaczenie wyszło krzywo? Naciśnij Ctrl+D i zacznij od nowa, po przybliżeniu obrazu klawiszami Ctrl i +."
      },
      {
       "title": "Zamień zaznaczenie na maskę",
       "instruction": "Nie klikaj już w obraz, żeby nie zgubić zaznaczenia. Wybierz Warstwa → Maska warstwy → Pokaż zaznaczenie (Layer → Layer Mask → Reveal Selection). Potem zmień nazwę warstwy na Paczka (Warstwa → Zmień nazwę warstwy).",
       "check": "Obok miniatury warstwy jest druga, czarno-biała. Dookoła paczki widać szachownicę.",
       "help": "Zniknęła paczka, a zostało tło? Naciśnij Ctrl+Z, wybierz Zaznaczenie → Odwróć zaznaczenie (Select → Inverse Selection) i utwórz maskę jeszcze raz."
      },
      {
       "title": "Podłóż tło i dodaj podpis",
       "instruction": "Otwórz 100-tlo.png, naciśnij Ctrl+A i Ctrl+C, wróć do projektu i naciśnij Ctrl+V. Nazwij warstwę Nowe tło i przeciągnij ją w panelu pod Paczkę. Naciśnij T i pod paczką wpisz: FOTOMONTAŻ: ZMIENIONE TŁO. Żeby zakończyć pisanie, kliknij inne narzędzie na pasku. Zapisz projekt (Ctrl+S).",
       "check": "Paczka stoi na zielonym tle, a pod nią jest czytelny podpis.",
       "help": "Widzisz samo zielone tło? Leży nad paczką, więc przeciągnij je niżej. Jeśli nie da się przeciągnąć, sprawdź, czy maska z poprzedniego kroku na pewno powstała."
      }
     ]
    }
   ],
   "duration": 14,
   "teacherNotes": "Po czterech minutach sprawdź, czy każdy ma zamknięte zaznaczenie. Najczęstszy kłopot to dwuklik przed ostatnim narożnikiem. Przy masce pytaj, która miniatura warstwy jest teraz aktywna.",
   "askStudents": "Po czym poznasz, że tło paczki jest ukryte, a nie skasowane?",
   "expectedAnswers": "Przy warstwie jest druga miniatura z maską. Po wyłączeniu maski stare tło wraca.",
   "commonMistakes": "Uczeń wkleja nowe tło nad paczką i myśli, że paczka zniknęła. Zapytaj, która warstwa leży wyżej.",
   "optionalExtension": "Zaznacz tylko górną ściankę kartonu i sprawdź, ile kliknięć potrzebujesz.",
   "skipIfShortOnTime": false
  },
  {
   "id": "improve",
   "label": "Popraw i przenieś",
   "title": "Popraw krawędź i zapisz dwa obrazy",
   "intro": "Na nowym tle widać niedokładności, których nie było widać na starym. Popraw je na masce, a potem przygotuj dwa pliki PNG.",
   "grouping": "solo",
   "reading": {
    "title": "Dwa pliki do dwóch zadań",
    "paragraphs": [
     "Sama paczka z przezroczystym otoczeniem przyda się do kolejnych projektów. Podpisany montaż jest gotowy do pokazania.",
     "Przezroczystość zachowuje PNG. Format JPEG jej nie ma i wypełni puste miejsce jednym kolorem."
    ]
   },
   "activities": [
    {
     "type": "wordSteps",
     "id": "g100-improve",
     "title": "Popraw maskę i zapisz PNG",
     "steps": [
      {
       "title": "Popraw brzeg na masce",
       "instruction": "Przybliż obraz do około 200% (Ctrl i +). Kliknij miniaturę maski przy warstwie Paczka i naciśnij B (Pędzel, Brush). Ustaw mały rozmiar. Czernią zamaluj resztki jasnego tła, a bielą odzyskaj obcięte miejsca. Kolory zamienia klawisz X.",
       "check": "Krawędź jest równa, bez jasnej obwódki, a paczka ma wszystkie sześć narożników.",
       "help": "Na paczce pojawiła się czarna lub biała plama? Malujesz po obrazie. Naciśnij Ctrl+Z i kliknij miniaturę maski, a nie miniaturę paczki."
      },
      {
       "title": "Zapisz paczkę i montaż",
       "instruction": "Naciśnij Ctrl+S. Wyłącz oko przy warstwie Nowe tło i przy podpisie. Wybierz Plik → Eksportuj → Eksportuj jako (Export As), format PNG z zaznaczoną przezroczystością (Transparency), i zapisz lesson-100-obiekt.png. Włącz obie warstwy i tak samo zapisz lesson-100-montaz.png.",
       "check": "W pierwszym obrazie wokół paczki nic nie ma. W drugim jest zielone tło i podpis.",
       "help": "Paczka ma białe lub czarne otoczenie? Sprawdź, czy format to PNG, a nie JPG, i czy opcja przezroczystości jest włączona. Niektóre podglądy pokazują przezroczystość jako czerń."
      }
     ]
    }
   ],
   "duration": 10,
   "teacherNotes": "Przejdź po klasie i przy każdym ekranie wskaż jedno miejsce na krawędzi. Zostaw co najmniej siedem minut. Pilnuj, żeby przed pierwszym eksportem uczniowie wyłączyli i tło, i podpis.",
   "askStudents": "Którym kolorem odzyskasz obcięty narożnik, a którym ukryjesz resztkę starego tła?",
   "expectedAnswers": "Bielą odzyskam narożnik, a czernią ukryję resztkę tła. Maluję po masce.",
   "commonMistakes": "Uczeń maluje po obrazie paczki zamiast po masce i dostaje czarną plamę. Każ cofnąć i kliknąć miniaturę maski.",
   "optionalExtension": "Dodaj pod paczką miękki cień na osobnej warstwie i oceń, czy wygląda naturalnie.",
   "skipIfShortOnTime": false
  },
  {
   "id": "review",
   "label": "Obejrzyj plik",
   "title": "Obejrzyj krawędź z bliska i oceń pracę",
   "intro": "Otwórz projekt i oba obrazy PNG. W rubryce wybierz opisy, które naprawdę pasują do Twojej pracy.",
   "grouping": "solo",
   "reading": {
    "title": "Na co patrzy nauczyciel",
    "paragraphs": [
     "Nauczyciel powiększy obraz przy narożnikach i wyłączy maskę, żeby sprawdzić, czy stare tło nadal jest w pliku.",
     "Zrób to samo przed nim. Jeśli krawędź jest poszarpana, wróć do maski i popraw jedno miejsce."
    ]
   },
   "activities": [
    {
     "type": "wordRubric",
     "id": "g100-rubric",
     "title": "Oceń swój fotomontaż (0–8 pkt)",
     "filename": "lesson-100-nazwisko.pcraft oraz eksport PNG",
     "criteria": [
      {
       "label": "Zaznaczenie paczki",
       "points": 2,
       "description": "0: brak zaznaczenia albo zaznaczono samo tło; 1: część paczki jest obcięta; 2: widać całą paczkę z sześcioma narożnikami."
      },
      {
       "label": "Maska i krawędź",
       "points": 2,
       "description": "0: tło skasowano bez maski; 1: maska jest, ale została obwódka lub ubytek; 2: maska jest, a krawędź wygląda dobrze przy 200%."
      },
      {
       "label": "Podpisany montaż",
       "points": 2,
       "description": "0: brakuje nowego tła lub podpisu; 1: podpis jest, ale trudno go przeczytać; 2: podpis jasno mówi, że zmieniono tło."
      },
      {
       "label": "Projekt i dwa obrazy",
       "points": 2,
       "description": "0: nie ma zapisanych plików; 1: brakuje jednego obrazu lub projektu; 2: otwierają się projekt z maską, sama paczka i montaż."
      }
     ]
    },
    {
     "type": "choice",
     "id": "g100-export",
     "question": "Sklep pokazuje paczkę wstawioną do cudzego biura i nie dodaje podpisu. Na czym polega problem?",
     "options": [
      "Klient uwierzy w sytuację, której nie było",
      "Obraz PNG nie otworzy się bez podpisu",
      "Maska przestanie ukrywać stare tło"
     ],
     "correct": [
      0
     ],
     "explanation": "Montaż może być zrobiony bez zarzutu i nadal wprowadzać w błąd. Krótki podpis mówi, co zmieniono. Bez niego takim obrazem łatwo oszukać, na przykład w fałszywych wiadomościach.",
     "hint": "Spójrz na obraz oczami klienta, który nie wie, że coś zmieniono."
    }
   ],
   "duration": 6,
   "teacherNotes": "Poproś ucznia o wyłączenie maski i ponowne włączenie. Jeśli tło nie wraca, praca powstała przez kasowanie. Porównaj to z rubryką i wspólnie wybierzcie właściwy opis.",
   "askStudents": "Pokaż miejsce na krawędzi, które poprawiłeś lub poprawiłaś. Skąd wiadomo, że jest lepiej?",
   "expectedAnswers": "Uczeń powiększa narożnik i pokazuje, że nie ma już jasnej obwódki ani ubytku.",
   "commonMistakes": "Uczeń ogląda krawędź tylko w małym podglądzie i nie widzi obwódki. Poproś o powiększenie do 200%.",
   "optionalExtension": "Wstaw swoją paczkę na inne, własne zdjęcie i popraw podpis.",
   "skipIfShortOnTime": false
  },
  {
   "id": "result",
   "label": "Twój wynik",
   "title": "Pokaż montaż i wyjaśnij podpis",
   "intro": "Otwórz podpisany obraz, odbierz kartę z punktami i odpowiedz na ostatnie pytanie.",
   "grouping": "solo",
   "reading": {
    "title": "Co zabierasz z tej lekcji",
    "paragraphs": [
     "Zaznaczenie i maska przydadzą się przy każdym zdjęciu, z którego trzeba coś wyciąć. Projekt zostaje w Twoim folderze.",
     "Karta liczy tylko trzy pytania. Odpowiedzi znikną po odświeżeniu strony, dlatego pokaż ją przed zamknięciem."
    ]
   },
   "activities": [
    {
     "type": "resultCard",
     "id": "g100-result",
     "title": "Pytania o zaznaczanie i maski",
     "hideGrade": true,
     "sources": [
      "g100-recall",
      "g100-model",
      "g100-export"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Pierwsze wycięcie za Tobą",
       "text": "Wróć do wyjaśnienia o masce i popraw jedną odpowiedź."
      },
      {
       "min": 0.5,
       "name": "Maska przestaje być tajemnicą",
       "text": "Pokaż teraz w projekcie, jak odzyskujesz fragment."
      },
      {
       "min": 0.85,
       "name": "Montaż pod kontrolą",
       "text": "Wiesz, jak ukryć tło i kiedy o tym napisać."
      }
     ]
    },
    {
     "type": "text",
     "id": "g100-exit",
     "question": "Które miejsce maski wymagało poprawki? Dlaczego pod obrazem jest podpis o zmianie tła?",
     "minLength": 20,
     "placeholder": "Poprawka dotyczyła… Podpis jest potrzebny, bo…",
     "explanation": "Dobra odpowiedź wskazuje konkretny fragment krawędzi i mówi, co mógłby pomyśleć odbiorca bez podpisu."
    }
   ],
   "duration": 4,
   "teacherNotes": "Wybierz dwa montaże i zapytaj klasę, co by pomyślała bez podpisu. Zanotuj, ile osób pomyliło maskę z obrazem. Wrócisz do tego przy edycji zdjęcia.",
   "askStudents": "Kiedy zmiana tła jest w porządku, a kiedy staje się oszustwem?",
   "expectedAnswers": "W porządku, gdy odbiorca o niej wie albo gdy nie zmienia sensu. Oszustwem jest udawanie miejsca lub zdarzenia.",
   "commonMistakes": "Uczeń uważa, że podpis jest potrzebny tylko w mediach. Podaj przykład ogłoszenia o sprzedaży.",
   "optionalExtension": "Zaproponuj krótszy podpis, który nadal mówi, co zmieniono.",
   "skipIfShortOnTime": false
  }
 ]
};
export default normalizeLessonReferences(referencedLesson);
