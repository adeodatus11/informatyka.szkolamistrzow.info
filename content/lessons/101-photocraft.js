// Klasa 1; tytuł wg rozkładu, praktyka w PhotoCraft. Bez edytora na platformie.
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "101",
 "grade": 1,
 "order": 17,
 "workspace": "desktop-photocraft",
 "title": "Edycja zdjęć w programie GIMP",
 "subtitle": "W programie PhotoCraft przygotujesz obraz głośnika do sklepu internetowego i do małego wydruku. Usuniesz z niego plamkę i sprawdzisz, który format wygląda lepiej.",
 "topic": "Kadrowanie, retusz kopii, jasność/kontrast, piksele, PPI i PNG/JPEG",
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
  "teacher": "Pokaż dwa eksporty tego samego obrazu obok siebie i zapytaj klasę, który by opublikowała. Uczniowie mają patrzeć na krawędzie, a nie na nazwę formatu.",
  "grouping": "Samodzielnie, na własnej kopii obrazu. Porównanie dwóch eksportów na rzutniku zrób z całą klasą.",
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
  "Kadruję obraz i usuwam z niego drobną skazę.",
  "Odróżniam liczbę pikseli od PPI i od wagi pliku.",
  "Porównuję PNG i JPEG na tym samym obrazie i wybieram lepszy."
 ],
 "materials": [
  "Komputer z programem PhotoCraft, sprawdzonym wcześniej przez administratora.",
  "Obraz głośnika z etapu Start. Praca odbywa się na komputerze, bez konta.",
  "Folder na projekt lesson-101-nazwisko.pcraft i trzy wyeksportowane obrazy."
 ],
 "teacherGuide": {
  "preparation": "Program PhotoCraft 0.16.0 jest we wczesnej wersji alfa i tej wersji nie sprawdzono na Windows 11 w pracowni. Przed lekcją na koncie ucznia otwórz pliki, zapisz projekt i wykonaj eksport. Zgłoszenie #9508 opisuje zamykanie się programu przy otwieraniu plików. Jeśli tak jest w pracowni, użyj sprawdzonej starszej wersji albo GIMP-a. DO WERYFIKACJI w pracowni: polskie nazwy poleceń z instrukcji i skróty klawiszowe. Sprawdź Pieczątkę i okno eksportu na małym obrazie. Plik ucznia jest rysunkiem, a nie fotografią. Możesz dodatkowo pokazać własne zdjęcie przedmiotu, bez danych osobowych. Obliczenia do wydruku: 1200 : 300 × 2,54 = 10,16 cm oraz 800 : 300 × 2,54 ≈ 6,77 cm. Jeśli żaden edytor nie działa, przełóż praktykę, bo same pytania jej nie zastąpią. Źródła sprawdzono 25.10.2026 (docs/artcraft-desktop.md).",
  "summary": "Produkt ucznia: lesson-101-nazwisko.pcraft oraz trzy eksporty. Uczeń kadruje, usuwa plamkę i wybiera format po obejrzeniu krawędzi i wagi pliku. Pracę ocenia nauczyciel po otwarciu plików. Rubryka 0–8 pkt to samoocena, a karta z 3 pkt dotyczy tylko pytań na platformie. Obrazy do lekcji są autorskie, na licencji CC0."
 },
 "exitTicket": "Który plik trafi na stronę: PNG czy JPG? Podaj wagę obu plików i jeden szczegół widoczny na krawędzi.",
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Pobierz obraz głośnika",
   "intro": "W ogłoszeniu liczy się czysty kadr i obraz, który szybko się wczytuje. Dziś przygotujesz taki plik krok po kroku.",
   "grouping": "solo",
   "reading": {
    "title": "Poprawiamy obraz, nie produkt",
    "paragraphs": [
     "Na podłodze po lewej stronie głośnika jest mała plamka. Usuniesz ją, bo nie należy do produktu. Rysy albo brakującej części głośnika nie wolno ukryć, bo kupujący zostałby oszukany.",
     "Zapisz plik w folderze na dzisiejszą pracę. To rysunek wymyślonego głośnika, ale kroki są takie same jak przy zdjęciu."
    ]
   },
   "activities": [
    {
     "type": "choice",
     "id": "g101-recall",
     "question": "Z poprzedniej lekcji o maskach: klient chce odzyskać stare tło za paczką. Który plik na to pozwoli?",
     "options": [
      "Projekt .pcraft z maską warstwy",
      "Obraz PNG z samą paczką",
      "Obraz PNG z całym montażem"
     ],
     "correct": [
      0
     ],
     "explanation": "W projekcie stare tło jest tylko ukryte przez maskę. PNG zapisuje gotowy widok, bez warstw i bez ukrytych części.",
     "hint": "W którym pliku są jeszcze piksele, których nie widać na ekranie?"
    },
    {
     "type": "download",
     "id": "g101-file",
     "file": "materials/grafika/101-produkt.png",
     "label": "Pobierz obraz produktu (.png)",
     "title": "Pobierz obraz produktu (.png)",
     "description": "Rysunek głośnika, 1500 × 1000 pikseli. Mała okrągła plamka po lewej stronie jest do usunięcia."
    }
   ],
   "duration": 4,
   "teacherNotes": "Zapytaj, kto sprzedawał coś w internecie i co poprawiał na zdjęciu. Rozdziel dwie sprawy: porządek w kadrze i ukrywanie wad. Potem uczniowie pobierają plik.",
   "askStudents": "Co wolno usunąć ze zdjęcia sprzedawanego telefonu, a czego nie?",
   "expectedAnswers": "Wolno usunąć okruch na stole. Nie wolno usunąć pęknięcia ekranu, bo to cecha produktu.",
   "commonMistakes": "Uczeń uważa każdą poprawkę za oszustwo albo żadnej. Pytaj, czy kupujący dostanie to, co widzi.",
   "optionalExtension": "Znajdź w ogłoszeniu zdjęcie, w którym tło odciąga uwagę od przedmiotu.",
   "skipIfShortOnTime": false
  },
  {
   "id": "model",
   "label": "Zobacz decyzję",
   "title": "Policz, jak duży będzie wydruk",
   "intro": "Ten sam obraz może mieć na papierze różną wielkość. Zobacz, od czego to zależy, i rozwiąż jeden przypadek.",
   "grouping": "solo",
   "reading": {
    "title": "Piksele na ekranie, PPI na papierze",
    "paragraphs": [
     "Obraz składa się z pikseli, czyli kolorowych punktów. PPI mówi, ile pikseli drukarka ułoży na jednym calu papieru (cal to 2,54 cm). Obraz o szerokości 600 px przy 100 PPI zajmie 6 cali, bo 600 : 100 = 6.",
     "Kadrowanie odcina brzegi obrazu, więc pikseli ubywa. Zmiana rozmiaru przelicza cały obraz na inną liczbę pikseli. Po powiększeniu małego obrazu program zgaduje brakujące punkty i obraz się rozmywa."
    ]
   },
   "activities": [
    {
     "type": "choice",
     "id": "g101-model",
     "question": "Zdjęcie ma 900 × 600 px. Zmieniasz tylko PPI, ze 100 na 300, bez przeliczania pikseli. Jak zmieni się wydruk?",
     "options": [
      "Będzie większy, bo pikseli przybędzie",
      "Będzie mniejszy, bo piksele leżą gęściej",
      "Będzie tej samej wielkości, ale ostrzejszy"
     ],
     "correct": [
      1
     ],
     "explanation": "Przy 100 PPI szerokość to 900 : 100 = 9 cali, a przy 300 PPI tylko 3 cale. Pikseli jest nadal 900, więc nowych szczegółów nie ma.",
     "hint": "Podziel 900 przez 100, a potem przez 300. Porównaj oba wyniki w calach."
    }
   ],
   "duration": 7,
   "teacherNotes": "Narysuj na tablicy odcinek jednego cala i wstaw w niego 5 kropek, a w drugi 10. Zapytaj, gdzie 30 kropek zajmie więcej miejsca. Dopiero potem przejdź do pytania.",
   "askStudents": "Obraz ma 600 px szerokości. Ile cali zajmie przy 200 PPI?",
   "expectedAnswers": "3 cale, bo 600 : 200 = 3. To około 7,6 cm.",
   "commonMistakes": "Uczeń myśli, że wyższe PPI poprawia każdy obraz. Pokaż, że liczba pikseli w pliku się nie zmieniła.",
   "optionalExtension": "Oblicz szerokość wydruku zdjęcia o szerokości 3000 px przy 300 PPI.",
   "skipIfShortOnTime": false
  },
  {
   "id": "build",
   "label": "Zrób wersję 1",
   "title": "Wykadruj głośnik i usuń plamkę",
   "intro": "Wykonaj trzy kroki. Skończysz, gdy głośnik będzie w całości widoczny, plamka zniknie, a szczegóły zostaną wyraźne.",
   "grouping": "solo",
   "reading": {
    "title": "Pieczątka kopiuje czysty fragment",
    "paragraphs": [
     "Pieczątka, zwana też stemplem, przenosi piksele z miejsca, które wskażesz, na miejsce, które zamalujesz. Plamkę zakryjesz więc kawałkiem czystej podłogi obok.",
     "Pracuj na kopii warstwy. Gdy coś pójdzie źle, usuniesz kopię, a pierwszy obraz będzie nietknięty."
    ]
   },
   "activities": [
    {
     "type": "wordSteps",
     "id": "g101-build",
     "title": "Przygotuj obraz w PhotoCraft",
     "steps": [
      {
       "title": "Zrób kopię warstwy i ustaw kadr",
       "instruction": "Otwórz 101-produkt.png i zapisz projekt jako lesson-101-nazwisko.pcraft. Wybierz Warstwa → Duplikuj warstwę (Duplicate Layer) i nazwij kopię Korekta. Naciśnij C (Kadrowanie, Crop), ustaw na górnym pasku proporcje 3 : 2, obejmij ramką cały głośnik z cieniem oraz plamkę po lewej i naciśnij Enter.",
       "check": "Widać cały głośnik z wolnym miejscem dookoła. W oknie Obraz → Rozmiar obrazu (Image Size) szerokość wynosi co najmniej 1200 px.",
       "help": "Szerokość jest mniejsza niż 1200 px? Naciśnij Ctrl+Z i ustaw większą ramkę. Nie wpisuj większej liczby w oknie rozmiaru, bo obraz się rozmyje."
      },
      {
       "title": "Usuń plamkę Pieczątką",
       "instruction": "Kliknij warstwę Korekta i naciśnij S (Pieczątka, Clone Stamp). Ustaw rozmiar trochę większy od plamki. Trzymając Alt, kliknij czystą podłogę tuż obok. Puść Alt i zamaluj plamkę.",
       "check": "Plamki nie ma, a w jej miejscu nie widać krawędzi łaty. Głośnik wygląda tak samo jak wcześniej.",
       "help": "Pojawia się komunikat o źródle albo nic się nie maluje? Najpierw kliknij z klawiszem Alt. Widać łatę? Cofnij i z klawiszem Alt kliknij czystą podłogę bliżej plamki."
      },
      {
       "title": "Popraw jasność i kontrast",
       "instruction": "Wybierz Warstwa → Nowa warstwa korekcyjna → Jasność/kontrast (Brightness/Contrast). W panelu Właściwości przesuń suwaki o kilka lub kilkanaście punktów. Porównaj efekt, wyłączając i włączając oko przy tej warstwie. Zapisz projekt (Ctrl+S).",
       "check": "Głośnik jest wyraźniejszy, ale nadal widać szczegóły w cieniu i w jasnych miejscach.",
       "help": "Cień zmienił się w czarną plamę? Zmniejsz kontrast. Jasne miejsca są całkiem białe? Zmniejsz jasność."
      }
     ]
    }
   ],
   "duration": 14,
   "teacherNotes": "Na pokazie usuń inny element niż plamka z zadania. Zwróć uwagę na klawisz Alt, bo bez niego Pieczątka nie ma czego kopiować. Po dziesięciu minutach wszyscy powinni zaczynać korektę jasności.",
   "askStudents": "Skąd pobierzesz czystą podłogę, żeby łata nie była widoczna?",
   "expectedAnswers": "Z miejsca tuż obok plamki, bo ma prawie ten sam kolor i jasność.",
   "commonMistakes": "Uczeń kadruje tak ciasno, że zostaje mniej niż 1200 px szerokości. Przypomnij o sprawdzeniu rozmiaru, zanim zacznie retusz.",
   "optionalExtension": "Usuń plamkę drugi raz Punktowym pędzlem korygującym i porównaj efekt.",
   "skipIfShortOnTime": false
  },
  {
   "id": "improve",
   "label": "Popraw i przenieś",
   "title": "Zapisz wersje na stronę i do druku",
   "intro": "Z jednego projektu powstaną trzy pliki. Porównasz ich wagę i wygląd, a potem poprawisz jedną rzecz.",
   "grouping": "solo",
   "reading": {
    "title": "Czym różnią się PNG i JPEG",
    "paragraphs": [
     "PNG zapisuje każdy piksel bez strat. JPEG (plik .jpg) zmniejsza wagę, upraszczając drobne szczegóły. Przy niskiej jakości wokół krawędzi pojawiają się kwadraciki i poświata.",
     "Zdjęcia zwykle ważą mniej jako JPEG. Rysunki z gładkimi kolorami bywają lżejsze w PNG, dlatego trzeba sprawdzić oba pliki. Wydruk liczysz tak: piksele dzielisz przez PPI i masz cale, a cal to 2,54 cm. Obraz szeroki na 600 px przy 300 PPI ma 2 cale, czyli około 5 cm."
    ]
   },
   "activities": [
    {
     "type": "wordSteps",
     "id": "g101-improve",
     "title": "Zapisz trzy pliki i porównaj je",
     "steps": [
      {
       "title": "Zapisz PNG i JPG na stronę",
       "instruction": "Wybierz Plik → Eksportuj → Eksportuj jako (Export As). W polu Szerokość (Width) wpisz 900, wybierz format PNG i zapisz lesson-101-www.png. Powtórz to dla formatu JPG z jakością około 80 i zapisz lesson-101-www.jpg. W folderze kliknij każdy plik prawym przyciskiem i odczytaj wagę we Właściwościach.",
       "check": "Oba pliki mają około 900 × 600 px. Znasz ich wagę w kB i wiesz, który jest lżejszy.",
       "help": "Wysokość jest całkiem inna niż 600? Kadr nie ma proporcji 3 : 2 albo wyłączono opcję Zachowaj proporcje (Constrain proportions)."
      },
      {
       "title": "Zapisz większy plik do druku",
       "instruction": "Jeszcze raz otwórz okno eksportu z projektu. Wybierz PNG, w polu Szerokość wpisz 1200 i zapisz lesson-101-druk.png. Policz na kartce, ile centymetrów szerokości i wysokości będzie miał wydruk przy 300 PPI.",
       "check": "Plik ma około 1200 × 800 px i jest większy od wersji na stronę. Na kartce masz około 10,2 × 6,8 cm.",
       "help": "Eksportuj z projektu .pcraft, a nie z pliku 900 px. Obliczenie szerokości: 1200 : 300 = 4 cale, a 4 × 2,54 = 10,16 cm."
      },
      {
       "title": "Obejrzyj pliki i popraw jedną rzecz",
       "instruction": "Otwórz PNG i JPG ze strony i ustaw powiększenie 100%. Przełączaj się między nimi i patrz na krawędź głośnika. Wybierz jeden problem: ślad po plamce, za mocny kontrast albo kwadraciki w JPG. Popraw go i zapisz plik ponownie.",
       "check": "Potrafisz pokazać miejsce, które wygląda teraz lepiej niż przed poprawką.",
       "help": "Nie widzisz żadnego problemu? Ustaw 200% i sprawdź miejsce po plamce oraz dolną krawędź głośnika. Kwadraciki w JPG znikną po zwiększeniu jakości."
      }
     ]
    }
   ],
   "duration": 10,
   "teacherNotes": "Wyświetl jeden obraz w dwóch wersjach, w tym JPEG z bardzo niską jakością. Poproś o wskazanie miejsca, gdzie widać różnicę. Zapisz na tablicy kilka par wag z ekranów uczniów.",
   "askStudents": "Który plik jest u Ciebie lżejszy? Czy widać różnicę na krawędzi głośnika?",
   "expectedAnswers": "Uczeń podaje dwie wagi w kB i wskazuje krawędź. Wynik zależy od ustawionej jakości.",
   "commonMistakes": "Uczeń powiększa mały plik ze strony, żeby zrobić wersję do druku. Poproś, by drugi eksport też zaczął od projektu.",
   "optionalExtension": "Zapisz JPG z jakością 20 i znajdź miejsce, które najbardziej się popsuło.",
   "skipIfShortOnTime": false
  },
  {
   "id": "review",
   "label": "Obejrzyj plik",
   "title": "Sprawdź trzy pliki i oceń pracę",
   "intro": "Otwórz projekt i wszystkie eksporty. W każdym wierszu rubryki wybierz opis zgodny z tym, co widzisz.",
   "grouping": "solo",
   "reading": {
    "title": "Trzy rzeczy, które łatwo sprawdzić",
    "paragraphs": [
     "Rozmiar w pikselach i wagę pokaże okno Właściwości pliku. Ślad po retuszu zobaczysz przy powiększeniu 200%.",
     "Pokaż nauczycielowi warstwy w projekcie. Pod Korektą powinien być obraz z plamką, bez żadnych zmian."
    ]
   },
   "activities": [
    {
     "type": "wordRubric",
     "id": "g101-rubric",
     "title": "Oceń swój obraz produktu (0–8 pkt)",
     "filename": "lesson-101-nazwisko.pcraft oraz eksport PNG",
     "criteria": [
      {
       "label": "Kadr i pierwszy obraz",
       "points": 2,
       "description": "0: głośnik jest ucięty albo nie ma kopii warstwy; 1: kopia jest, ale kadr jest za ciasny; 2: cały głośnik w kadrze 3 : 2, a warstwa z plamką została."
      },
      {
       "label": "Retusz i jasność",
       "points": 2,
       "description": "0: plamka jest nadal widoczna; 1: plamki nie ma, ale widać łatę lub kontrast jest za mocny; 2: podłoga jest czysta, a szczegóły głośnika widoczne."
      },
      {
       "label": "Pliki na stronę",
       "points": 2,
       "description": "0: brakuje eksportów; 1: jest jeden format albo zły rozmiar; 2: są PNG i JPG około 900 × 600 px, a ich wagi i krawędzie porównane."
      },
      {
       "label": "Plik do druku i poprawka",
       "points": 2,
       "description": "0: brakuje większego pliku; 1: plik powstał z małej kopii; 2: ma około 1200 × 800 px z projektu, a jedna rzecz została poprawiona."
      }
     ]
    },
    {
     "type": "choice",
     "id": "g101-export",
     "question": "JPG jest lekki, ale wokół krawędzi głośnika widać kwadraciki i poświatę. Co zrobisz?",
     "options": [
      "Opublikujesz go, bo szybciej się wczyta",
      "Zmienisz końcówkę nazwy z .jpg na .png",
      "Zapiszesz go z projektu z wyższą jakością"
     ],
     "correct": [
      2
     ],
     "explanation": "Kwadraciki powstały przy zapisie JPG z niską jakością, więc trzeba zapisać plik od nowa z projektu. Zmiana końcówki nazwy nie zmienia zawartości pliku.",
     "hint": "Pomyśl, w którym momencie pojawiły się kwadraciki i skąd wziąć obraz bez nich."
    }
   ],
   "duration": 6,
   "teacherNotes": "Poproś o wyłączenie oka przy warstwie Korekta. Jeśli plamka wraca, retusz powstał na kopii. Sprawdź też rozmiar pliku do druku, bo to miejsce częstych pomyłek.",
   "askStudents": "Pokaż miejsce po plamce przy 200%. Czy widać granicę łaty?",
   "expectedAnswers": "Uczeń powiększa podłogę i mówi, czy kolor łaty zgadza się z otoczeniem.",
   "commonMistakes": "Uczeń ocenia format po samej nazwie. Poproś o dwie liczby i jedno miejsce na obrazie.",
   "optionalExtension": "Przygotuj kadr kwadratowy tego samego głośnika i zapisz go jako osobny plik.",
   "skipIfShortOnTime": false
  },
  {
   "id": "result",
   "label": "Twój wynik",
   "title": "Uzasadnij wybór formatu",
   "intro": "Otwórz wybrany plik na stronę, odbierz kartę z punktami i napisz, dlaczego to ten.",
   "grouping": "solo",
   "reading": {
    "title": "Dwie liczby i jeden szczegół",
    "paragraphs": [
     "Dobre uzasadnienie podaje wagi obu plików i mówi, co widać na krawędzi głośnika.",
     "Zapisz wagi, zanim zamkniesz stronę, bo odpowiedzi znikną po odświeżeniu. Punkty na karcie pochodzą z trzech pytań."
    ]
   },
   "activities": [
    {
     "type": "resultCard",
     "id": "g101-result",
     "title": "Pytania o piksele, wydruk i formaty",
     "hideGrade": true,
     "sources": [
      "g101-recall",
      "g101-model",
      "g101-export"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Obraz już w obróbce",
       "text": "Wróć do obliczenia z calami i spróbuj jeszcze raz."
      },
      {
       "min": 0.5,
       "name": "Piksele policzone",
       "text": "Sprawdź teraz rozmiary swoich plików w folderze."
      },
      {
       "min": 0.85,
       "name": "Obraz gotowy do sklepu",
       "text": "Umiesz dobrać rozmiar i format do miejsca publikacji."
      }
     ]
    },
    {
     "type": "text",
     "id": "g101-exit",
     "question": "Który plik trafi na stronę: PNG czy JPG? Podaj wagę obu plików i jeden szczegół widoczny na krawędzi.",
     "minLength": 20,
     "placeholder": "Wybieram…, bo PNG waży… kB, a JPG… kB. Na krawędzi widać…",
     "explanation": "Dobra odpowiedź ma dwie liczby i konkretną obserwację. Sam wybór formatu bez porównania nie wystarczy."
    }
   ],
   "duration": 4,
   "teacherNotes": "Poproś trzy osoby o przeczytanie uzasadnienia. Jeśli wybrały różne formaty, zapytaj o ustawioną jakość JPG. Wyjaśnij, że oba wybory mogą być dobre.",
   "askStudents": "Jaki format wybierzesz do zdjęcia z wakacji, a jaki do zrzutu ekranu z tekstem?",
   "expectedAnswers": "Do zdjęcia zwykle JPG, bo waży mniej. Do zrzutu z tekstem PNG, bo litery zostają ostre.",
   "commonMistakes": "Uczeń pisze tylko „PNG jest lepszy”. Dopytaj, do czego i o ile kilobajtów większy.",
   "optionalExtension": "Sprawdź wagę jednego własnego zdjęcia z telefonu i policz szerokość jego wydruku przy 300 PPI.",
   "skipIfShortOnTime": false
  }
 ]
};
export default normalizeLessonReferences(referencedLesson);
