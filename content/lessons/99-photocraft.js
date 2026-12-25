// Klasa 1; tytuł wg rozkładu, praktyka w PhotoCraft. Bez edytora na platformie.
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "99",
 "grade": 1,
 "order": 15,
 "workspace": "desktop-photocraft",
 "title": "Tworzenie obrazu i praca z warstwami w programie GIMP",
 "subtitle": "W programie PhotoCraft złożysz miniaturę klubu gier. Każdy element będzie na osobnej warstwie, więc zmienisz go w kilka sekund.",
 "topic": "Warstwy rastra, kolejność, widoczność, tekst i eksport PNG",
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
  "student": "W temacie z rozkładu jest GIMP, ale pracujesz w programie PhotoCraft. Strona daje instrukcję, pliki i pytania. Obraz powstaje w programie i to jego pokazujesz nauczycielowi.",
  "teacher": "Pokaż jedną operację na warstwie, a potem oddaj czas uczniom. Każdemu daj jedną uwagę do miniatury i chwilę na poprawkę.",
  "grouping": "Samodzielnie, na własnej kopii pliku. Sąsiad może podpowiedzieć słowem, ale nie przejmuje myszki.",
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
  "Składam obraz z trzech nazwanych warstw.",
  "Zmieniam kolejność i widoczność warstw, nie kasując ich zawartości.",
  "Zapisuję projekt z warstwami i osobny obraz PNG."
 ],
 "materials": [
  "Komputer z programem PhotoCraft, sprawdzonym wcześniej przez administratora.",
  "Dwa pliki do pobrania z etapu Start. Praca odbywa się na komputerze, bez konta.",
  "Folder na projekt lesson-99-nazwisko.pcraft i gotowy obraz PNG."
 ],
 "teacherGuide": {
  "preparation": "Program PhotoCraft 0.16.0 jest we wczesnej wersji alfa i tej wersji nie sprawdzono na Windows 11 w pracowni. Przed lekcją na koncie ucznia otwórz pliki, zapisz projekt i wykonaj eksport. Zgłoszenie #9508 opisuje zamykanie się programu przy otwieraniu plików. Jeśli tak jest w pracowni, użyj sprawdzonej starszej wersji albo GIMP-a. DO WERYFIKACJI w pracowni: polskie nazwy poleceń z instrukcji i skróty klawiszowe. Pokazuj na innym napisie niż KLUB GIER. Jeśli żaden edytor nie działa, przełóż praktykę, bo same pytania jej nie zastąpią. Źródła sprawdzono 25.10.2026 (docs/artcraft-desktop.md).",
  "summary": "Produkt ucznia: lesson-99-nazwisko.pcraft oraz PNG. Uczeń składa miniaturę z trzech warstw, zmienia sam napis i eksportuje obraz. Pracę ocenia nauczyciel po otwarciu plików. Rubryka 0–8 pkt to samoocena, a karta z 3 pkt dotyczy tylko pytań na platformie. Obrazy do lekcji są autorskie, na licencji CC0."
 },
 "exitTicket": "Która warstwa zmieniła się po zmianie nazwy klubu? Po czym poznajesz, że tytuł jest czytelny?",
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Pobierz tło i pada",
   "intro": "Klub gier potrzebuje miniatury, którą łatwo zmienić, gdy zmieni się nazwa albo kolor. Odpowiedz na pytanie, a potem pobierz dwa pliki.",
   "grouping": "solo",
   "reading": {
    "title": "Co powstanie w tej lekcji",
    "paragraphs": [
     "Miniatura będzie miała 1200 × 675 pikseli. Piksel to najmniejszy kwadracik obrazu. Obraz zbudowany z pikseli nazywa się rastrowym, tak jak zdjęcie z telefonu.",
     "Utwórz folder na dzisiejszą pracę i zapisz w nim oba pobrane pliki. Klub i kontroler są wymyślone, więc wolno Ci użyć tych obrazów."
    ]
   },
   "activities": [
    {
     "type": "choice",
     "id": "g99-recall",
     "question": "Z lekcji „Praktyczny poradnik”: masz poradnik w pliku DOCX i jego wersję PDF. Trzeba zmienić jeden nagłówek. Który plik otworzysz?",
     "options": [
      "DOCX, bo można w nim zmieniać tekst",
      "PDF, bo wygląda jak gotowa praca",
      "Dowolny, bo treść jest taka sama"
     ],
     "correct": [
      0
     ],
     "explanation": "DOCX jest plikiem do pracy, a PDF do oglądania i wysyłania. W grafice jest tak samo: projekt z warstwami służy do zmian, a PNG do pokazania.",
     "hint": "Pomyśl, w którym z tych plików działają style i pisanie w dowolnym miejscu."
    },
    {
     "type": "download",
     "id": "g99-bg",
     "file": "materials/grafika/99-tlo.png",
     "label": "Pobierz tło miniatury (.png)",
     "title": "Pobierz tło miniatury (.png)",
     "description": "Jasnoniebieskie tło z pomarańczowym kołem, 1200 × 675 pikseli."
    },
    {
     "type": "download",
     "id": "g99-object",
     "file": "materials/grafika/99-pad.png",
     "label": "Pobierz ilustrację pada (.png)",
     "title": "Pobierz ilustrację pada (.png)",
     "description": "Pad do gier na przezroczystym tle, 500 × 500 pikseli."
    }
   ],
   "duration": 4,
   "teacherNotes": "Uczniowie odpowiadają bez notatek, potem pobierają pliki. Sprawdź, czy każdy ma własny folder. Nie instaluj programu w trakcie zajęć. Kto nie może otworzyć pliku, przesiada się od razu.",
   "askStudents": "Kiedy plik do poprawiania przydaje się bardziej niż gotowy obraz?",
   "expectedAnswers": "Gdy klient zmienia zdanie: inna nazwa, kolor albo termin. W gotowym obrazie takiej zmiany nie da się zrobić szybko.",
   "commonMistakes": "Uczeń otwiera pobrany plik w podglądzie zdjęć i myśli, że to edytor. Poproś, by uruchomił PhotoCraft i otworzył plik z menu.",
   "optionalExtension": "Sprawdź we właściwościach obu plików, ile mają pikseli i ile zajmują miejsca.",
   "skipIfShortOnTime": false
  },
  {
   "id": "model",
   "label": "Zobacz decyzję",
   "title": "Ustal, czemu nie widać tytułu",
   "intro": "Obejrzyj pokaz nauczyciela na innym obrazie. Potem rozwiąż mały problem z panelem warstw.",
   "grouping": "solo",
   "reading": {
    "title": "Warstwy są jak folie ułożone jedna na drugiej",
    "paragraphs": [
     "Na każdej folii jest jeden element. To, co leży wyżej w panelu Warstwy, zasłania to, co niżej. Kolejność zmieniasz, przeciągając warstwę w panelu.",
     "Oko przy warstwie włącza i wyłącza jej widoczność. Ukryta warstwa niczego nie traci, więc możesz ją pokazać w każdej chwili."
    ]
   },
   "activities": [
    {
     "type": "choice",
     "id": "g99-model",
     "question": "W panelu Warstwy widzisz od góry: Tło, Pad, Tytuł. Wszystkie mają włączone oko, a na obrazie jest samo tło. Co zrobisz?",
     "options": [
      "Włączysz oko przy warstwie Tytuł",
      "Przeciągniesz Tło na sam dół",
      "Wpiszesz jeszcze raz cały tytuł"
     ],
     "correct": [
      1
     ],
     "explanation": "Tło leży na górze i zasłania resztę. Po przeciągnięciu na dół widać i pad, i tytuł. Niczego nie trzeba robić od nowa.",
     "hint": "Wszystkie warstwy są widoczne. Która leży na wierzchu i co zasłania?"
    }
   ],
   "duration": 7,
   "teacherNotes": "Na swoim obrazie z trzema warstwami przeciągnij jedną pod drugą i ukryj ją okiem. Mów, co widać w panelu, a co na obrazie. Potem uczniowie sami rozwiązują przypadek z pytania.",
   "askStudents": "Po czym odróżnisz warstwę ukrytą od zasłoniętej?",
   "expectedAnswers": "Przy ukrytej brakuje oka w panelu. Zasłonięta ma oko, ale leży pod inną warstwą.",
   "commonMistakes": "Uczeń wpisuje tytuł drugi raz, bo go nie widzi. Poproś, by najpierw przeczytał nazwy warstw w panelu.",
   "optionalExtension": "Zaproponuj kolejność warstw dla plakatu: zdjęcie, przyciemnienie, logo i data.",
   "skipIfShortOnTime": false
  },
  {
   "id": "build",
   "label": "Zrób wersję 1",
   "title": "Złóż miniaturę z trzech warstw",
   "intro": "Wykonaj trzy kroki w PhotoCraft. Po każdym porównaj ekran z opisem „Sprawdź efekt”. Skończysz, gdy w panelu będą warstwy Tytuł, Pad i Tło.",
   "grouping": "solo",
   "reading": {
    "title": "Jak czytać nazwy poleceń",
    "paragraphs": [
     "Zapis Plik → Otwórz znaczy: kliknij menu Plik, a potem Otwórz. W nawiasie jest nazwa angielska, bo program może mówić po angielsku. Język zmienisz w Edycja → Preferencje → Interfejs (Edit → Preferences → Interface).",
     "Nie widzisz panelu Warstwy? Włącz go w menu Okno → Warstwy (Window → Layers). Po każdym udanym kroku naciśnij Ctrl+S."
    ]
   },
   "activities": [
    {
     "type": "wordSteps",
     "id": "g99-build",
     "title": "Zrób w PhotoCraft pierwszą wersję",
     "steps": [
      {
       "title": "Otwórz tło i zapisz projekt",
       "instruction": "Wybierz Plik → Otwórz (File → Open) i wskaż 99-tlo.png. Wybierz Plik → Zapisz jako (Save As), typ PhotoCraft, i nazwij plik lesson-99-nazwisko.pcraft. Potem kliknij warstwę w panelu Warstwy, wybierz Warstwa → Zmień nazwę warstwy (Layer → Rename Layer) i wpisz Tło.",
       "check": "Na karcie dokumentu jest nazwa lesson-99-nazwisko.pcraft, a w panelu Warstwy jedna warstwa Tło.",
       "help": "Program zamyka się przy otwieraniu pliku? To znany błąd tej wersji. Zgłoś go nauczycielowi, zamiast próbować kilka razy z rzędu."
      },
      {
       "title": "Wklej pada na osobną warstwę",
       "instruction": "Otwórz 99-pad.png, naciśnij Ctrl+A i Ctrl+C. Wróć na kartę z tłem i naciśnij Ctrl+V. Nową warstwę nazwij Pad. Wybierz Edycja → Dowolne przekształcanie (Edit → Free Transform, Ctrl+T), zmniejsz pada, ciągnąc za narożnik, przesuń go na prawą stronę i naciśnij Enter.",
       "check": "Kliknij oko przy warstwie Pad. Zostaje samo tło, a po drugim kliknięciu pad wraca.",
       "help": "Pad jest rozciągnięty? Naciśnij Ctrl+Z i ciągnij za narożnik bez klawisza Shift. Przesuwa się tło? Kliknij najpierw warstwę Pad."
      },
      {
       "title": "Dodaj tytuł jako tekst",
       "instruction": "Naciśnij T (narzędzie Tekst poziomy, Horizontal Type). Kliknij po lewej stronie obrazu i wpisz KLUB GIER. Na pasku pod menu ustaw ciemny kolor i rozmiar około 90. Nazwij warstwę Tytuł i naciśnij Ctrl+S.",
       "check": "Panel pokazuje od góry: Tytuł, Pad, Tło. Napis jest ciemny, mieści się po lewej i nie dotyka pada.",
       "help": "Napis ma zły rozmiar? Kliknij go narzędziem Tekst, zaznacz przez Ctrl+A i wpisz inną liczbę. Nie maluj liter pędzlem, bo nie poprawisz ich potem z klawiatury."
      }
     ]
    }
   ],
   "duration": 14,
   "teacherNotes": "Po trzech minutach sprawdź, czy każdy zapisał projekt pod własną nazwą. Najwięcej kłopotów sprawia wklejanie: uczniowie zapominają wrócić na kartę z tłem. Pytaj, która warstwa jest teraz zaznaczona.",
   "askStudents": "Którą warstwę masz teraz zaznaczoną i skąd to wiesz?",
   "expectedAnswers": "Tę, która jest podświetlona w panelu Warstwy. Na niej działają narzędzia.",
   "commonMistakes": "Uczeń zapisuje od razu PNG i traci warstwy. Poproś o pokazanie końcówki .pcraft w nazwie pliku.",
   "optionalExtension": "Dodaj czwartą warstwę z małym podpisem „nabór do piątku”.",
   "skipIfShortOnTime": false
  },
  {
   "id": "improve",
   "label": "Popraw i przenieś",
   "title": "Zmień nazwę klubu i wyeksportuj obraz",
   "intro": "Klub zmienił nazwę na GRAMY PO LEKCJACH. Popraw tylko napis, a potem zapisz obraz, który można wysłać.",
   "grouping": "solo",
   "reading": {
    "title": "Eksport skleja warstwy w jeden obraz",
    "paragraphs": [
     "Plik PNG otworzy każdy telefon i każda przeglądarka, ale nie ma w nim warstw. Dlatego eksportujesz kopię, a projekt .pcraft zostawiasz do zmian.",
     "Miniaturę ogląda się zwykle w małym rozmiarze. Napis, który dobrze wygląda na całym ekranie, może być nieczytelny na liście filmów."
    ]
   },
   "activities": [
    {
     "type": "wordSteps",
     "id": "g99-improve",
     "title": "Popraw napis i zapisz PNG",
     "steps": [
      {
       "title": "Popraw istniejący napis",
       "instruction": "Naciśnij T, kliknij w litery napisu i zaznacz wszystko przez Ctrl+A. Wpisz GRAMY PO LEKCJACH w dwóch wierszach, rozdzielonych klawiszem Enter. Zmniejsz rozmiar tekstu, aż zmieści się po lewej stronie. Żeby zakończyć pisanie, kliknij inne narzędzie na pasku. Potem naciśnij Ctrl+S.",
       "check": "W panelu nadal są trzy warstwy, a nowy napis nie zachodzi na pada.",
       "help": "Pojawiła się czwarta warstwa z tekstem? Usuń ją i kliknij dokładnie w stare litery. Napis schował się pod padem? Przeciągnij warstwę Tytuł na samą górę panelu."
      },
      {
       "title": "Zapisz PNG i obejrzyj go z daleka",
       "instruction": "Wybierz Plik → Eksportuj → Eksportuj jako (File → Export → Export As). Ustaw format PNG, kliknij Eksportuj i nazwij plik lesson-99-nazwisko.png. Otwórz go dwuklikiem w folderze i pomniejsz podgląd do około 25%.",
       "check": "Tytuł da się przeczytać w pomniejszeniu. We właściwościach pliku, na karcie Szczegóły, jest rozmiar 1200 × 675.",
       "help": "Nie widzisz pliku? Sprawdź folder wybrany przy eksporcie. Jeśli tytuł jest nieczytelny, wróć do projektu, powiększ napis i wyeksportuj obraz jeszcze raz."
      }
     ]
    }
   ],
   "duration": 10,
   "teacherNotes": "Zostaw co najmniej siedem minut. Każdemu daj jedną uwagę, na przykład do wielkości napisu lub odstępu od pada. Zwróć uwagę, czy uczeń poprawia istniejący tekst, czy dokłada nowy.",
   "askStudents": "Które warstwy zostały bez zmian po zmianie nazwy klubu?",
   "expectedAnswers": "Tło i Pad. Zmieniła się tylko warstwa Tytuł, bo napis jest osobnym elementem.",
   "commonMistakes": "Uczeń wpisuje nową nazwę na nowej warstwie, a stara prześwituje pod spodem. Poproś o ukrywanie warstw po kolei.",
   "optionalExtension": "Zrób drugą wersję kolorystyczną napisu na kopii warstwy i ukryj tę, której nie używasz.",
   "skipIfShortOnTime": false
  },
  {
   "id": "review",
   "label": "Obejrzyj plik",
   "title": "Sprawdź oba pliki i oceń miniaturę",
   "intro": "Otwórz projekt i PNG obok siebie. W każdym wierszu rubryki wybierz opis, który pasuje do Twojej pracy, także wtedy, gdy to 0 punktów.",
   "grouping": "solo",
   "reading": {
    "title": "Rubryka jest dla Ciebie, ocena od nauczyciela",
    "paragraphs": [
     "Strona nie widzi Twojego obrazu. Rubryka pomaga znaleźć to, co warto jeszcze poprawić, a nauczyciel obejrzy pliki na Twoim komputerze.",
     "Jeśli w którymś wierszu masz mniej niż 2 punkty, popraw miniaturę teraz i wybierz opis jeszcze raz."
    ]
   },
   "activities": [
    {
     "type": "wordRubric",
     "id": "g99-rubric",
     "title": "Oceń swoją miniaturę (0–8 pkt)",
     "filename": "lesson-99-nazwisko.pcraft oraz eksport PNG",
     "criteria": [
      {
       "label": "Trzy nazwane warstwy",
       "points": 2,
       "description": "0: jest jedna sklejona warstwa; 1: osobne są tylko dwa elementy; 2: Tło, Pad i Tytuł mają nazwy i można je ukryć osobno."
      },
      {
       "label": "Czytelny tytuł i proporcje",
       "points": 2,
       "description": "0: tytułu nie da się przeczytać albo pad jest rozciągnięty; 1: został jeden taki problem; 2: tytuł jest czytelny przy 25%, a pad ma dobre proporcje."
      },
      {
       "label": "Nowa nazwa klubu",
       "points": 2,
       "description": "0: napis się nie zmienił; 1: jest nowy, ale nie mieści się w kadrze; 2: jest nowy, dobrze dopasowany, a reszta obrazu bez zmian."
      },
      {
       "label": "Projekt i PNG",
       "points": 2,
       "description": "0: brakuje obu plików; 1: jest tylko jeden; 2: oba się otwierają, a PNG ma 1200 × 675 pikseli."
      }
     ]
    },
    {
     "type": "choice",
     "id": "g99-export",
     "question": "Kolega skasował projekt i został mu tylko PNG. Klub prosi o inny kolor tytułu. Dlaczego to kłopot?",
     "options": [
      "PNG nie zapisze nowego koloru liter",
      "PNG otwiera się tylko w przeglądarce",
      "W PNG tytuł jest sklejony z tłem"
     ],
     "correct": [
      2
     ],
     "explanation": "Eksport połączył wszystkie warstwy w jeden obraz, więc napisu nie da się już zaznaczyć i zmienić. W projekcie .pcraft zajęłoby to kilka sekund.",
     "hint": "Przypomnij sobie, co dzieje się z warstwami podczas eksportu."
    }
   ],
   "duration": 6,
   "teacherNotes": "Podejdź do każdego i poproś o ukrycie jednej warstwy. To najszybszy dowód, że projekt ma warstwy. Porównaj rubrykę ucznia z tym, co widać na ekranie, i nazwij jedną różnicę.",
   "askStudents": "Jak pokażesz mi w kilka sekund, że Twój projekt ma trzy warstwy?",
   "expectedAnswers": "Otworzę plik .pcraft i wyłączę po kolei oko przy warstwach Tytuł i Pad.",
   "commonMistakes": "Uczeń przyznaje sobie komplet, choć ma tylko PNG. Poproś o otwarcie pliku .pcraft.",
   "optionalExtension": "Odsuń się od ekranu na dwa metry i sprawdź, czy tytuł nadal da się przeczytać.",
   "skipIfShortOnTime": false
  },
  {
   "id": "result",
   "label": "Twój wynik",
   "title": "Pokaż miniaturę nauczycielowi",
   "intro": "Zapisz projekt, otwórz PNG i opisz krótko swoją poprawkę. Tym kończysz lekcję.",
   "grouping": "solo",
   "reading": {
    "title": "Co zostaje na komputerze, a co na stronie",
    "paragraphs": [
     "W Twoim folderze zostają dwa pliki: projekt i PNG. Przydadzą się, bo na następnych lekcjach użyjesz podobnych kroków.",
     "Punkty na karcie dotyczą trzech pytań, nie miniatury. Po odświeżeniu strony odpowiedzi znikną, więc najpierw pokaż kartę."
    ]
   },
   "activities": [
    {
     "type": "resultCard",
     "id": "g99-result",
     "title": "Pytania o warstwy",
     "hideGrade": true,
     "sources": [
      "g99-recall",
      "g99-model",
      "g99-export"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Warstwy zaczynają się układać",
       "text": "Wróć do wyjaśnienia o foliach i popraw jedną odpowiedź."
      },
      {
       "min": 0.5,
       "name": "Wiesz, co zasłania co",
       "text": "Pokaż to teraz w swoim projekcie."
      },
      {
       "min": 0.85,
       "name": "Miniatura pod kontrolą",
       "text": "Rozumiesz warstwy i eksport. Obraz obejrzy nauczyciel."
      }
     ]
    },
    {
     "type": "text",
     "id": "g99-exit",
     "question": "Która warstwa zmieniła się po zmianie nazwy klubu? Po czym poznajesz, że tytuł jest czytelny?",
     "minLength": 20,
     "placeholder": "Zmiana dotyczy warstwy… Tytuł jest czytelny, bo…",
     "explanation": "Dobra odpowiedź podaje nazwę warstwy i sposób sprawdzenia, na przykład podgląd w małym rozmiarze."
    }
   ],
   "duration": 4,
   "teacherNotes": "Poproś o przeczytanie odpowiedzi na pytanie końcowe i pokazanie jej na ekranie. Zanotuj, czy klasa myliła warstwę ukrytą z zasłoniętą. Od tego zacznij następną lekcję.",
   "askStudents": "Co w Twojej miniaturze zmieniłoby się najłatwiej, a co najtrudniej?",
   "expectedAnswers": "Najłatwiej tekst, kolor i położenie warstw. Najtrudniej sam rysunek pada, bo jest obrazem z pikseli.",
   "commonMistakes": "Uczeń pokazuje kartę z punktami zamiast plików. Poproś o otwarcie folderu.",
   "optionalExtension": "Wymyśl nazwę dla kolejnych wersji pliku, żeby od razu było wiadomo, która jest najnowsza.",
   "skipIfShortOnTime": false
  }
 ]
};
export default normalizeLessonReferences(referencedLesson);
