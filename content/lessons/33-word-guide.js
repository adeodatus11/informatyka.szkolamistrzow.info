import {organizeSolo} from '../solo-organization.js';
const lessonForSolo = {
  "id": "33",
  "grade": 1,order:14,
  "title": "Praktyczny poradnik",
  "topic": "Praktyczny poradnik",
  "subtitle": "Z gotowego tekstu zrób poradnik ze spisem treści, podpisami i poziomą tabelą. Pracujesz dwie lekcje.",
  "icon": "doc",
  "tags": [
    "Word na komputerze",
    "Dokument DOCX",
    "Praktyka"
  ],
  "duration": 90,
  "workspace": "desktop-word",
  "curriculum": "PP 2024 · zakres podstawowy · II.3.b — opracowanie dokumentów o różnorodnej tematyce; IV.1 — współpraca przy realizacji projektów i wymiana informacji.",
  "materials": [
    "Komputer z Microsoft Word dla Windows 2019/2021/2024 lub Microsoft 365; polecenia mogą mieć nieco inne etykiety w poszczególnych wydaniach.",
    "Przeglądarka z tą lekcją oraz pobrany dokument DOCX. Internet służy pobraniu materiałów; edycja odbywa się w Wordzie na komputerze.",
    "Własny folder roboczy. Zapisuj skrótem Ctrl+S. Strona sprawdza plik w Twojej przeglądarce i nigdzie go nie wysyła."
  ],
  "format": {
    "methods": [
      {
        "name": "Problem, projekt i przypadek",
        "url": "https://metodyka.covepolska.pl/metoda-problem-projekt-przypadek.html"
      },
      {
        "name": "Metapoznanie",
        "url": "https://metodyka.covepolska.pl/metoda-metapoznanie.html"
      },
      {
        "name": "Feedback prowadzący do poprawy",
        "url": "https://metodyka.covepolska.pl/metoda-feedback-poprawa.html"
      }
    ],
    "name": "Miniprojekt redakcyjny na 2 godziny lekcyjne (2 × 45 min)",
    "student": "Masz gotowy tekst, rysunek, tabelę i wykres. Na pierwszej lekcji budujesz poradnik i zapisujesz wersję roboczą. Na drugiej sprawdzasz go, poprawiasz i oddajesz trzy pliki: z recenzją, końcowy DOCX i PDF.",
    "teacher": "UWAGA: to jedna lekcja na DWIE godziny lekcyjne (90 min = 2 × 45 min; blok albo dwie kolejne lekcje w planie). Sesja 1 (45 min): etapy „Plan wydania”, „Budowa” i „Punkt zapisu” — kończy się zapisem i zamknięciem pliku. Sesja 2 (45 min): etapy „Sesja 2”, „Test czytelnika” i „Wydanie”. Ustal, gdzie uczniowie trzymają plik między lekcjami. Na początku przypomnij: ze stylów powstaje spis treści, z podpisów spisy obiektów, a po zmianie układu trzeba zaktualizować numery stron. Nie oceniaj ozdób ani szybkości.",
    "grouping": "Praca samodzielna: każdy tworzy własny poradnik i sam sprawdza go jak nowy czytelnik, korzystając tylko ze spisów."
  },
  "sections": [
    {
      "id": "plan",
      "label": "Sesja 1",
      "title": "Zaplanuj pracę nad poradnikiem",
      "duration": 7,
      "intro": "Z poradnika skorzysta uczeń, który pierwszy raz organizuje szkolne wydarzenie. Ma szybko znaleźć dział, tabelę i wykres. Pobierz tekst, przejrzyj go i ustal kolejność pracy.",
      "activities": [
        {
          "type": "download",
          "id": "w33-download-start.docx",
          "file": "materials/word/lesson-33-start.docx",
          "label": "Pobierz dokument startowy DOCX",
          "description": "Otwórz plik w Wordzie na komputerze. Jeśli widać żółty pasek, kliknij Włącz edytowanie. Potem Plik → Zapisz jako → Twój folder → nazwa 33-poradnik-roboczy.docx. Udało się, gdy ta nazwa jest na górze okna."
        },
        {
          "type": "text",
          "id": "w33-plan",
          "question": "Zapisz plan w trzech krokach: co zrobisz najpierw, co potem i kiedy zaktualizujesz spisy.",
          "placeholder": "1. … 2. … 3. …",
          "minLength": 12,
          "explanation": "Dobry plan zaczyna się od tego, z czego Word robi spisy. Zapisz go też na kartce, bo po odświeżeniu strony odpowiedź zniknie."
        },
        {
          "type": "choice",
          "id": "w33-q1",
          "question": "W poradniku trzeba zrobić style, podpisy, spisy i poziomą stronę. Która kolejność oszczędzi Ci poprawek?",
          "options": [
            "Spisy, potem style i podpisy, na końcu pozioma strona",
            "Style i podpisy, pozioma strona, na końcu spisy",
            "Pozioma strona, potem spisy, na końcu style i podpisy"
          ],
          "correct": [
            1
          ],
          "explanation": "Spisy zbierają tytuły ze stylów i podpisów, a numery stron zależą od układu. Gdy powstają na końcu, od razu są kompletne.",
          "hint": "Zastanów się, skąd spis bierze tytuły, a skąd numery stron. Co musi być gotowe, zanim powstanie?"
        }
      ],
      "grouping": "solo",
      "teacherNotes": "Pokaż kryteria z końca lekcji i starter na rzutniku. Zwróć uwagę, że w tekście są zdania z poleceniami dla ucznia, które na końcu trzeba usunąć. Potem każdy pisze własny plan.",
      "askStudents": "Co musi być w pliku, żeby ktoś za rok mógł dopisać do poradnika nowy dział?",
      "expectedAnswers": "Style nagłówków i automatyczny spis. Wtedy wystarczy dopisać tytuł, nadać styl i zaktualizować spis.",
      "commonMistakes": "Uczeń zaczyna od kolorów i czcionek, a spisy zostawia na ostatnie minuty.",
      "optionalExtension": "Poproś o wskazanie w prawdziwej instrukcji obsługi trzech elementów, które będą też w poradniku.",
      "skipIfShortOnTime": false
    },
    {
      "id": "build",
      "label": "Budowa",
      "title": "Zbuduj poradnik w Wordzie",
      "duration": 28,
      "intro": "Pracujesz w pliku 33-poradnik-roboczy.docx. Wykonaj pięć kroków po kolei i po każdym porównaj wynik z opisem.",
      "activities": [
        {
          "type": "wordSteps",
          "id": "w33-build",
          "title": "Praca w Wordzie — pięć kroków",
          "steps": [
            {
              "title": "Działy i śródtytuły",
              "instruction": "Zaznacz Widok → Okienko nawigacji. Tytuły w pliku mają już style: jest osiem działów i dwa śródtytuły. Dopisz dwa własne śródtytuły w innych działach, np. „Lista zakupów” w „Przygotowaniu sali”. Nadaj im Narzędzia główne → Style → Nagłówek 2.",
              "check": "W okienku nawigacji jest osiem działów i cztery śródtytuły wcięte pod nimi.",
              "help": "Nie ma Twojego śródtytułu? Kliknij w niego w tekście i sprawdź styl. Jeśli nie jest wcięty, ma Nagłówek 1 zamiast Nagłówek 2."
            },
            {
              "title": "Wygląd działów, nagłówek i numery",
              "instruction": "W grupie Style kliknij prawym przyciskiem Nagłówek 1 → Modyfikuj i ustaw rozmiar oraz kolor. Potem Wstawianie → Nagłówek → Pusty i wpisz „PORADNIK ORGANIZATORA”. Na koniec Wstawianie → Numer strony → Dół strony → Zwykły numer 2. Kliknij Zamknij nagłówek i stopkę.",
              "check": "Wszystkie działy wyglądają tak samo. Na każdej stronie jest napis u góry i inny numer na dole.",
              "help": "Numeracja w środku dokumentu zaczyna się od 1? Wybierz Wstawianie → Numer strony → Formatuj numery stron → Kontynuuj z poprzedniej sekcji."
            },
            {
              "title": "Trzy podpisy",
              "instruction": "Kliknij rysunek w „Modelu pracy zespołu” i wybierz Odwołania → Wstaw podpis. Ustaw etykietę Ilustracja, położenie poniżej i dopisz opis. Tak samo podpisz wykres etykietą Wykres. Tabelę zaznacz kwadratem ze strzałkami i podpisz etykietą Tabela, ale powyżej.",
              "check": "Pod rysunkiem jest „Ilustracja 1. …”, nad tabelą „Tabela 1. …”, a pod wykresem „Wykres 1. …”.",
              "help": "Brakuje etykiety na liście? Kliknij Nowa etykieta i wpisz ją bez numeru. Zamiast numeru widzisz „SEQ” w nawiasach klamrowych? Naciśnij Alt+F9."
            },
            {
              "title": "Harmonogram na poziomej stronie",
              "instruction": "Kliknij przed pierwszą literą tytułu „Harmonogram roboczy” i wybierz Układ → Znaki podziału → Następna strona. Drugi taki podział wstaw przed tytułem „Zasady punktacji”. Kliknij w tytuł „Harmonogram roboczy” i wybierz Układ → Orientacja → Pozioma.",
              "check": "W podglądzie Plik → Drukuj pozioma jest tylko strona z harmonogramem, tabelą i jej podpisem.",
              "help": "Poziome są też dalsze strony? Brakuje drugiego podziału. Włącz Narzędzia główne → ¶ i sprawdź, czy przed „Zasadami punktacji” jest „Podział sekcji (Następna strona)”."
            },
            {
              "title": "Spis treści i trzy spisy obiektów",
              "instruction": "Kliknij na końcu tytułu poradnika, naciśnij Enter i wybierz Odwołania → Spis treści → Spis automatyczny 1. Potem dodaj pusty wiersz nad działem „Źródła materiałów”, kliknij w niego i wybierz styl Normalny. Wpisz „Spis ilustracji”, naciśnij Enter i wybierz Odwołania → Wstaw spis ilustracji z etykietą Ilustracja. Pod nim zrób tak samo „Spis tabel” (Tabela) i „Spis wykresów” (Wykres).",
              "check": "Na początku jest spis działów i śródtytułów. Przed źródłami są trzy spisy, każdy z jednym wpisem.",
              "help": "Tytuł „Spis ilustracji” trafił do spisu treści? Ustaw mu styl Normalny i zaktualizuj spis. Spis jest pusty? Sprawdź etykietę w podpisie i w oknie spisu. Word pyta o zastąpienie spisu? Kliknij Anuluj i przejdź do pustego wiersza pod poprzednim spisem."
            }
          ]
        }
      ],
      "grouping": "solo",
      "teacherNotes": "Po 14 minutach każdy pokazuje swój Nagłówek 2 i pierwszy podpis. Kto jest wolniejszy, robi najpierw trzy podpisy i spis treści, a wygląd działów poprawia na końcu.",
      "askStudents": "Co sprawdzisz, gdy spis obiektów jest pusty?",
      "expectedAnswers": "Czy jest podpis z właściwą etykietą, a nie zwykły tekst.",
      "commonMistakes": "Uczeń wstawia drugi spis w środku pierwszego, bo nie wyszedł z niego kursorem.",
      "optionalExtension": "Dodaj stronie z harmonogramem inny nagłówek: wyłącz „Połącz z poprzednim” w tej i w następnej sekcji.",
      "skipIfShortOnTime": false,
      "reading": {
        "title": "Wszystko w poradniku jest ze sobą połączone",
        "paragraphs": [
          "Znasz już wszystkie potrzebne narzędzia. Style nagłówków tworzą spis treści. Podpisy z etykietami tworzą spisy ilustracji, tabel i wykresów. Podział sekcji pozwala obrócić jedną stronę.",
          "Każda późniejsza zmiana może przesunąć tekst na inną stronę. Dlatego spisy aktualizuje się jeszcze raz przed oddaniem.",
          "W tekście są też polecenia dla Ciebie, np. „Dodaj automatyczny podpis…”. Na razie je zostaw. Usuniesz je na drugiej lekcji."
        ]
      }
    },
    {
      "id": "save",
      "label": "Punkt zapisu",
      "title": "Sprawdź spisy i zapisz plik przed przerwą",
      "duration": 10,
      "intro": "Zmienisz jeden tytuł i jeden podpis, żeby sprawdzić, czy spisy działają. Potem zapiszesz plik na następną lekcję.",
      "activities": [
        {
          "type": "wordSteps",
          "id": "w33-save",
          "title": "Praca w Wordzie — próba i zapis",
          "steps": [
            {
              "title": "Zmień tytuł i podpis",
              "instruction": "Tytuł działu „Podsumowanie i wnioski” zmień na „Podsumowanie wydarzenia i wnioski”. Zmień też opis pod rysunkiem. Kliknij prawym przyciskiem spis treści → Aktualizuj pole → „Aktualizuj cały spis”. To samo zrób ze spisem ilustracji.",
              "check": "W spisie treści jest nowy tytuł, a w spisie ilustracji nowy opis.",
              "help": "W spisie jest stary tytuł? Zaznaczone było „Aktualizuj tylko numery stron”. Powtórz i wybierz cały spis."
            },
            {
              "title": "Zapisz, zamknij i otwórz",
              "instruction": "Naciśnij Ctrl+S i zamknij Worda. Otwórz folder i uruchom plik 33-poradnik-roboczy.docx jeszcze raz. Zapisz na kartce, w jakim folderze leży i co zostało do zrobienia. Tu kończy się pierwsza lekcja.",
              "check": "Plik otwiera się ze wszystkimi zmianami. Na kartce masz nazwę folderu i listę spraw na następną lekcję.",
              "help": "Nie widzisz swoich zmian? Otwiera się pewnie plik startowy z folderu Pobrane. Twój plik ma w nazwie słowo „roboczy”."
            }
          ]
        },
        {
          "type": "text",
          "id": "w33-monitor",
          "question": "Co już działa w Twoim poradniku, a co zrobisz na początku następnej lekcji?",
          "placeholder": "Działa… Na początku następnej lekcji…",
          "minLength": 12,
          "explanation": "Przepisz to zdanie na kartkę. Strona nie zapamięta go do następnej lekcji."
        }
      ],
      "grouping": "solo",
      "teacherNotes": "Ostatnie 3 minuty przeznacz na zapis i ponowne otwarcie pliku. Zanotuj, kto nie ma jeszcze spisów, i podejdź do tych osób na początku drugiej lekcji.",
      "askStudents": "Dlaczego aktualizacja tylko numerów nie wystarczy po zmianie tytułu?",
      "expectedAnswers": "Nie aktualizuje tekstu wpisów.",
      "commonMistakes": "Uczeń zostawia plik w folderze Pobrane, a po przerwie pobiera starter od nowa.",
      "optionalExtension": "Zmień styl spisu treści: Odwołania → Spis treści → Niestandardowy spis treści → Pokaż poziomy: 1.",
      "skipIfShortOnTime": false
    },
    {
      "id": "restart",
      "label": "Sesja 2",
      "title": "Wróć do pliku i dokończ braki",
      "duration": 6,
      "intro": "Zaczyna się druga lekcja. Otwórz plik 33-poradnik-roboczy.docx i sprawdź, co zostało do zrobienia.",
      "activities": [
        {
          "type": "choice",
          "id": "w33-q2",
          "question": "Po dopisaniu kilku zdań na początku poradnika działy przesunęły się na dalsze strony. Spis treści pokazuje stare numery. Co zrobisz?",
          "options": [
            "Zaktualizuję spis i sprawdzę dwa numery",
            "Wpiszę w spisie nowe numery z klawiatury",
            "Usunę dopisane zdania, żeby numery pasowały"
          ],
          "correct": [
            0
          ],
          "explanation": "Aktualizacja każe Wordowi jeszcze raz sprawdzić, na której stronie jest każdy dział. Numer wpisany z klawiatury zniknie przy następnej aktualizacji.",
          "hint": "Spis wypełnia Word, nie Ty. Jak poprosić go o ponowne przejrzenie dokumentu?"
        },
        {
          "type": "wordSteps",
          "id": "w33-restart",
          "title": "Praca w Wordzie — dokończ poradnik",
          "steps": [
            {
              "title": "Sprawdź, czego brakuje",
              "instruction": "Przewiń poradnik od początku i odszukaj: spis treści, trzy podpisy, poziomą stronę z tabelą i trzy spisy przed źródłami. Czego nie ma, dorób według kroków z etapu „Budowa”. Zapisz plik (Ctrl+S).",
              "check": "W pliku są wszystkie cztery rzeczy, a w spisie treści widać „Podsumowanie wydarzenia i wnioski”.",
              "help": "Nie możesz znaleźć pliku? W Wordzie wybierz Plik → Otwórz i poszukaj na liście ostatnich plików nazwy 33-poradnik-roboczy.docx."
            }
          ]
        }
      ],
      "grouping": "solo",
      "teacherNotes": "Zapytaj, komu brakuje spisów, i pomóż tym osobom od razu. Pozostali przechodzą do sprawdzania poradnika.",
      "askStudents": "Od czego zaczynasz dziś i skąd to wiesz?",
      "expectedAnswers": "Z kartki z poprzedniej lekcji: jest na niej to, czego jeszcze brakuje.",
      "commonMistakes": "Uczeń otwiera plik startowy zamiast własnego i traci czas na robienie wszystkiego od nowa.",
      "optionalExtension": "Zapytaj, które z czterech spisów trzeba zaktualizować po przesunięciu rysunku, i sprawdźcie to w pliku.",
      "skipIfShortOnTime": false
    },
    {
      "id": "reader",
      "label": "Test czytelnika",
      "title": "Sprawdź poradnik jak nowy czytelnik",
      "duration": 22,
      "intro": "Najpierw znajdź trzy informacje, korzystając tylko ze spisów. Potem zapisz uwagi w komentarzach, wprowadź poprawki i przygotuj czystą wersję.",
      "activities": [
        {
          "type": "wordSteps",
          "id": "w33-reader",
          "title": "Praca w Wordzie — uwagi i poprawki",
          "steps": [
            {
              "title": "Znajdź trzy informacje",
              "instruction": "Przejdź na początek poradnika i nie przewijaj go myszą. Z wciśniętym Ctrl kliknij w spisie treści „Zasady punktacji”. Potem tak samo przejdź ze spisu tabel do tabeli, a ze spisu wykresów do wykresu. Przeczytaj oba podpisy.",
              "check": "Każde kliknięcie przeniosło Cię we właściwe miejsce, a z podpisu wiadomo, co pokazuje obiekt.",
              "help": "Kliknięcie nie przenosi? Sprawdź, czy trzymasz klawisz Ctrl. Podpis nic nie mówi? Zapisz to, bo poprawisz go w następnym kroku."
            },
            {
              "title": "Dwa komentarze i poprawki",
              "instruction": "Zapisz plik jako 33-poradnik-recenzja.docx. Zaznacz dwa miejsca, w których nowemu organizatorowi czegoś brakuje, i przy każdym wybierz Recenzja → Nowy komentarz. Napisz, co dopisać, np. „Dopisać, ile stołów potrzeba”. Włącz Recenzja → Śledź zmiany, dopisz brakujące informacje i usuń zdania z poleceniami dla ucznia. Zapisz plik.",
              "check": "Na marginesie są dwa komentarze. Dopisany tekst jest podkreślony, a zdania z poleceniami przekreślone.",
              "help": "Zdania z poleceniami zaczynają się od: „Materiał startowy…”, „Uzupełnij własny tytuł…”, „Dodaj automatyczny podpis…”, „Tabela powinna…”, „Dodaj podpis…”, „Sprawdź hierarchię…”, „Poproś partnera…”."
            },
            {
              "title": "Wersja końcowa",
              "instruction": "Zapisz plik jeszcze raz pod nazwą 33-poradnik.docx. Na karcie Recenzja kliknij strzałkę pod Zaakceptuj → Zaakceptuj wszystkie zmiany. Potem strzałkę pod Usuń → Usuń wszystkie komentarze w dokumencie. Kliknij Śledź zmiany, żeby wyłączyć śledzenie, i zapisz plik.",
              "check": "W pliku 33-poradnik.docx nie ma przekreśleń ani dymków. W pliku 33-poradnik-recenzja.docx nadal są.",
              "help": "Nie wiesz, czy wszystko zniknęło? Ustaw na karcie Recenzja widok Cała adiustacja. Widok „Bez adiustacji” tylko chowa zmiany."
            }
          ]
        }
      ],
      "grouping": "solo",
      "teacherNotes": "Około 5 minut na szukanie, 12 na komentarze i poprawki, 5 na czystą wersję. Dopilnuj, żeby komentarz mówił, co dopisać. Sprawdź, czy powstały dwa osobne pliki.",
      "askStudents": "Co powinno być w komentarzu, żeby autor wiedział, co poprawić?",
      "expectedAnswers": "Miejsce, brakująca informacja i propozycja, np. „dopisać, kto otwiera salę”.",
      "commonMistakes": "Uczeń pisze „dobrze” albo „popraw” i nie wiadomo, co ma się zmienić.",
      "optionalExtension": "Poproś osobę spoza klasy, żeby w minutę znalazła w poradniku zasady punktacji, i zapisz, gdzie się zawahała.",
      "skipIfShortOnTime": false
    },
    {
      "id": "publish",
      "label": "Wydanie",
      "title": "Przygotuj końcowy plik i PDF",
      "duration": 17,
      "intro": "Zaktualizuj spisy, zapisz PDF i wgraj poniżej oba pliki DOCX. Jeśli któryś punkt nie wyjdzie, popraw plik w Wordzie, zapisz go i wgraj jeszcze raz.",
      "activities": [
        {
          "type": "wordSteps",
          "id": "w33-publish",
          "title": "Praca w Wordzie — ostatnia kontrola",
          "steps": [
            {
              "title": "Zaktualizuj spisy i obejrzyj strony",
              "instruction": "W pliku 33-poradnik.docx naciśnij Ctrl+A, a potem F9 (na laptopie czasem Fn+F9). Przy każdym pytaniu zaznacz „Aktualizuj cały spis” i kliknij OK. Otwórz Plik → Drukuj, obejrzyj strony i zapisz plik (Ctrl+S).",
              "check": "Numery w spisach zgadzają się ze stronami. Nie ma pustych stron, a pozioma jest tylko strona z tabelą.",
              "help": "Rysunek jest na jednej stronie, a podpis na następnej? Kliknij rysunek prawym przyciskiem → Akapit → Podziały wiersza i strony i zaznacz „Razem z następnym”."
            },
            {
              "title": "Zapisz PDF",
              "instruction": "Wybierz Plik → Zapisz jako → Przeglądaj. W polu „Zapisz jako typ” ustaw PDF, wpisz nazwę 33-poradnik i kliknij Zapisz. Otwórz plik PDF i przewiń do końca.",
              "check": "W folderze są trzy pliki: 33-poradnik-recenzja.docx, 33-poradnik.docx i 33-poradnik.pdf. W PDF widać rysunek, tabelę i wykres.",
              "help": "W PDF są przekreślenia albo dymki? Powstał z pliku z recenzją. Otwórz 33-poradnik.docx i zapisz PDF jeszcze raz."
            }
          ]
        },
        {type:'docxCheck',id:'w33-docx-review',title:'Sprawdź kopię z recenzją (33-poradnik-recenzja.docx)',filename:'33-poradnik-recenzja.docx',expect:['Poradnik organizacji'],points:3,checks:[{id:'comments',label:'Co najmniej dwa komentarze',points:2,kind:'comments',min:2},{id:'tracked',label:'Co najmniej jedna śledzona poprawa',points:1,kind:'trackedChanges',min:1}]},{type:'docxCheck',id:'w33-docx',title:'Sprawdź poradnik (33-poradnik.docx)',filename:'33-poradnik.docx',expect:['Poradnik organizacji'],points:20,checks:[{id:'title',label:'Nazwa poradnika w stylu Tytuł',points:1,kind:'styleCount',style:'title',min:1,max:1},{id:'h1',label:'Działy poradnika w stylu Nagłówek 1, z nowym tytułem podsumowania',points:2,kind:'styleCount',style:'heading 1',min:6,texts:['Cel wydarzenia','Przygotowanie sali','Podział zadań','Przebieg turnieju','Zasady punktacji','Podsumowanie wydarzenia i wnioski'],hint:'Zmień tytuł „Podsumowanie i wnioski” na „Podsumowanie wydarzenia i wnioski”. Kliknij w niego i sprawdź, czy w Narzędzia główne → Style jest zaznaczony Nagłówek 1.'},{id:'h2',label:'Cztery śródtytuły w stylu Nagłówek 2 (dwa gotowe i dwa własne)',points:1,kind:'styleCount',style:'heading 2',min:4,hint:'W dwóch działach dopisz własny śródtytuł w osobnym akapicie. Kliknij w niego i wybierz Narzędzia główne → Style → Nagłówek 2.'},{id:'no-fake',label:'Bez „udawanych nagłówków”',points:1,kind:'noFakeHeadings'},{id:'header',label:'Nagłówek PORADNIK ORGANIZATORA na każdej stronie',points:1,kind:'headerText',text:'PORADNIK ORGANIZATORA'},{id:'footer',label:'Automatyczny numer strony w stopce',points:1,kind:'footerPage'},{id:'manual',label:'Bez ręcznie wpisanych numerów stron',points:1,kind:'noManualPageNumbers'},{id:'toc',label:'Automatyczny spis treści',points:1,kind:'toc',levels:[1,2]},{id:'toc-current',label:'Spis treści aktualny po zmianie tytułów',points:2,kind:'tocCurrent'},{id:'cap-ill',label:'Podpis „Ilustracja” pod ilustracją',points:1,kind:'captions',seq:'Ilustracja',min:1,position:'below'},{id:'cap-tab',label:'Podpis „Tabela” nad tabelą',points:1,kind:'captions',seq:'Tabela',min:1,position:'above'},{id:'cap-chart',label:'Podpis „Wykres” pod wykresem',points:1,kind:'captions',seq:'Wykres',min:1,position:'below'},{id:'list-ill',label:'Spis ilustracji zgodny z podpisami',points:1,kind:'figureList',seq:'Ilustracja',min:1},{id:'list-tab',label:'Spis tabel zgodny z podpisami',points:1,kind:'figureList',seq:'Tabela',min:1},{id:'list-chart',label:'Spis wykresów zgodny z podpisami',points:1,kind:'figureList',seq:'Wykres',min:1},{id:'landscape',label:'Harmonogram w sekcji poziomej, reszta pionowo',points:2,kind:'landscapeSection',name:'harmonogram roboczy',contains:'Harmonogram roboczy',only:true},{id:'clean',label:'Wersja końcowa bez komentarzy i zmian śledzonych',points:1,kind:'cleanCopy'}]},
        {
          "type": "wordRubric",
          "id": "w33-rubric",
          "title": "Kryteria pliku — sprawdź w Wordzie",
          "filename": "33-poradnik-recenzja.docx + 33-poradnik.docx + 33-poradnik.pdf",
          "criteria": [
            {
              "label": "Struktura i style",
              "points": 3,
              "description": "0: działy bez stylów. 1: część działów ma style. 2: osiem działów w Nagłówku 1, ale brakuje własnych śródtytułów albo działy wyglądają różnie. 3: osiem działów i cztery śródtytuły, wszystkie działy wyglądają tak samo."
            },
            {
              "label": "Nagłówek i numeracja",
              "points": 2,
              "description": "0: brak obu elementów. 1: działa jeden element lub numeracja przeskakuje. 2: nagłówek PORADNIK ORGANIZATORA i ciągła automatyczna numeracja w stopce."
            },
            {
              "label": "Automatyczny spis treści",
              "points": 3,
              "description": "0: brak albo lista wpisana ręcznie. 1: w spisie brakuje działów. 2: są wszystkie działy, ale tytuły lub strony są stare. 3: spis jest aktualny i umiesz pokazać, jak się go aktualizuje."
            },
            {
              "label": "Podpisy i spisy obiektów",
              "points": 4,
              "description": "0: brak podpisów i spisów. 1: jeden podpis i jego spis. 2: dwa podpisy i dwa spisy. 3: trzy podpisy i trzy spisy, ale z jednym błędem w etykiecie, opisie lub aktualizacji. 4: trzy podpisy i trzy spisy bez błędów."
            },
            {
              "label": "Układ sekcji",
              "points": 2,
              "description": "0: brak wydzielonego harmonogramu. 1: harmonogram poziomo, ale zmiana objęła też resztę lub podpis pozostał poza sekcją. 2: tabela i podpis w sekcji poziomej, reszta pionowo, bez przypadkowych pustych stron."
            },
            {
              "label": "Komentarze i poprawki",
              "points": 3,
              "description": "0: brak pliku z recenzją. 1: są komentarze, ale tekst się nie zmienił. 2: są poprawki, ale komentarze nie mówią, co zmienić. 3: dwa konkretne komentarze, śledzone poprawki i czysta wersja końcowa."
            },
            {
              "label": "Komplet plików",
              "points": 3,
              "description": "0: brak końcowego pliku. 1: tylko DOCX albo tylko PDF. 2: są oba, ale zostały zdania z poleceniami albo brakuje działu ze źródłami. 3: DOCX i PDF są czytelne, bez poleceń dla ucznia, ze źródłami na końcu."
            }
          ]
        },
        {
          "type": "choice",
          "id": "w33-q3",
          "question": "Nauczyciel ogląda Twój poradnik w PDF. Czego nie sprawdzi bez pliku DOCX?",
          "options": [
            "Czy tabela jest na poziomej stronie",
            "Czy spis treści da się zaktualizować",
            "Czy pod wykresem jest podpis z opisem"
          ],
          "correct": [
            1
          ],
          "explanation": "PDF pokazuje gotowe strony jak wydruk. Spis wpisany ręcznie i spis zrobiony przez Worda wyglądają w nim tak samo. Różnicę widać dopiero w DOCX.",
          "hint": "Wyobraź sobie wydrukowany poradnik. Które z tych trzech rzeczy widać na kartce?"
        },
        {
          "type": "text",
          "id": "w33-exit",
          "question": "Co zmienisz w kolejności pracy przy następnym długim dokumencie i dlaczego?",
          "placeholder": "Następnym razem najpierw…, bo dziś…",
          "minLength": 12,
          "explanation": "Dobra odpowiedź odnosi się do czegoś, co się dziś zdarzyło, np. „najpierw obrócę stronę z tabelą, bo potem zmieniły się numery w spisie”."
        },
        {
          "type": "resultCard",
          "id": "w33-result",
          "title": "Wiedza i plik",
          "hideGrade": true,
          "sources": [
            "w33-docx-review",
            "w33-docx",
            "w33-q1",
            "w33-q2",
            "w33-q3"
          ],
          "badges": [
            {
              "min": 0,
              "name": "Wróć do wskazówki",
              "text": "Przeczytaj wyjaśnienia i sprawdź zasadę na swoim pliku."
            },
            {
              "min": 0.6,
              "name": "Rozumiem narzędzia",
              "text": "Pokaż nauczycielowi spisy i komentarze w swoich plikach."
            },
            {
              "min": 1,
              "name": "Poradnik gotowy",
              "text": "Wszystko zgadza się w plikach i w pytaniach."
            }
          ]
        }
      ],
      "grouping": "solo",
      "teacherNotes": "7 minut na spisy i PDF, 7 na wgranie plików i samoocenę, 3 na pytania. W kilku plikach DOCX zmień tytuł działu i zaktualizuj spis, bo z PDF tego nie zobaczysz.",
      "askStudents": "Dlaczego oddajemy i DOCX, i PDF?",
      "expectedAnswers": "PDF wygląda wszędzie tak samo i nadaje się do czytania. DOCX można dalej poprawiać i aktualizować.",
      "commonMistakes": "Uczeń zapisuje PDF przed ostatnią aktualizacją spisów i oba pliki mają różne numery stron.",
      "optionalExtension": "Otwórz PDF na telefonie i sprawdź, czy tabela na poziomej stronie jest czytelna.",
      "skipIfShortOnTime": false
    }
  ],
  "sessions": [
    45,
    45
  ],
  "objectives": [
    "Planuję dokument z myślą o odbiorcy i zależnościach między narzędziami Worda.",
    "Łączę style, nagłówek, numerację, spis treści, podpisy i spisy obiektów.",
    "Wydzielam sekcję poziomą dla harmonogramu i sprawdzam układ całego dokumentu.",
    "Sprawdzam dokument jak nowy czytelnik, zapisuję uwagi w komentarzach i przygotowuję wersję DOCX oraz PDF."
  ],
  "teacherGuide": {
    "preparation": "Projekt wymaga dwóch lekcji po 45 min — zarezerwuj w planie dwie godziny lekcyjne (najlepiej blok lub dwie lekcje w jednym tygodniu); na platformie to jedna lekcja z przerwą po etapie „Punkt zapisu”. Starter 33 jest samodzielny: nie wymaga oddanych wcześniejszych prac. Tytuł, osiem działów i dwa śródtytuły mają w nim już style. Między akapitami są polecenia dla ucznia, które na drugiej lekcji trzeba usunąć. Przygotuj miejsce bezpiecznego zachowania prac między lekcjami. Kryteria 20 pkt pokaż przed rozpoczęciem.",
    "summary": "Wymagane: 33-poradnik-recenzja.docx (komentarze i śledzone zmiany), 33-poradnik.docx (działające spisy, czysty tekst) i 33-poradnik.pdf (czytelny eksport). Rubryka 20 pkt dotyczy produktu po poprawie, nie quizu. Uczeń pokazuje działanie aktualizacji pola; PDF sam nie dowodzi automatyzacji. Z refleksji wybierz jedną umiejętność do powrotu za 2–4 tygodnie."
  },
  "exitTicket": "Masz trzy pliki: 33-poradnik-recenzja.docx, 33-poradnik.docx i 33-poradnik.pdf. Pokaż je nauczycielowi, bo strona niczego nie wysyła."
};
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = organizeSolo(lessonForSolo);
export default normalizeLessonReferences(referencedLesson);
