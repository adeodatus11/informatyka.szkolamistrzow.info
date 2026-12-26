import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
  "id": "31",
  "grade": 1,order:12,
  "title": "Dzielenie dokumentu tekstowego",
  "topic": "Dzielenie dokumentu tekstowego",
  "subtitle": "Ustaw poziomo tylko jedną stronę z tabelą, a resztę dokumentu zostaw pionowo.",
  "icon": "doc",
  "tags": [
    "Word na komputerze",
    "Dokument DOCX",
    "Praktyka"
  ],
  "duration": 45,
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
        "name": "Nauczanie jawne",
        "url": "https://metodyka.covepolska.pl/metoda-nauczanie-jawne.html"
      },
      {
        "name": "Ocenianie kształtujące",
        "url": "https://metodyka.covepolska.pl/metoda-ocenianie-ksztaltujace.html"
      },
      {
        "name": "Metapoznanie",
        "url": "https://metodyka.covepolska.pl/metoda-metapoznanie.html"
      }
    ],
    "name": "Plan wydarzenia w Wordzie",
    "student": "Podzielisz plan wydarzenia na sekcje. Szeroka tabela dostanie poziomą stronę, porady dwie kolumny, a harmonogram własny nagłówek. Pracujesz we własnym pliku.",
    "teacher": "Pokaż decyzję: „zmieniam układ części dokumentu, potrzebuję granic sekcji po obu stronach”. Po praktyce kierowanej uczniowie samodzielnie wykonują pokazaną procedurę i sprawdzają wynik po każdym kroku. Zatrzymaj klasę po ustawieniu orientacji i poproś o pokazanie obu granic sekcji. Jeśli wiele osób ich nie znajduje, powtórz pokaz.",
    "grouping": "Pokaz wspólny, potem praca samodzielna przy własnym komputerze. Po każdym kroku uczeń sam porównuje swój plik z opisem wyniku."
  },
  "sections": [
    {
      "id": "problem",
      "label": "Problem",
      "title": "Jak obrócić tylko jedną stronę?",
      "duration": 5,
      "intro": "W planie wydarzenia jest szeroka tabela. Na pionowej stronie jej kolumny są bardzo wąskie. Strona z tabelą ma być pozioma, a reszta dokumentu pionowa.",
      "reading": {"title": "Sekcja ma własne ustawienia strony", "paragraphs": ["Orientacja to ułożenie kartki: pionowo albo poziomo. Gdy ją zmienisz, Word zwykle obraca wszystkie strony, bo cały dokument jest jedną sekcją.", "Sekcja to część dokumentu z własnymi ustawieniami strony: orientacją, marginesami, liczbą kolumn i nagłówkiem. Granicę między sekcjami wstawia się w Wordzie i nazywa się ona podziałem sekcji.", "Podział strony działa prościej. Przenosi dalszy tekst na nową stronę, ale jej ustawienia zostają takie same."]},
      "activities": [
        {
          "type": "download",
          "id": "w31-download-start.docx",
          "file": "materials/word/lesson-31-start.docx",
          "label": "Pobierz dokument startowy DOCX",
          "description": "Otwórz plik w Wordzie na komputerze. Jeśli widać żółty pasek, kliknij Włącz edytowanie. Potem Plik → Zapisz jako → Twój folder → nazwa 31-sekcje.docx. Udało się, gdy ta nazwa jest na górze okna."
        },
        {
          "type": "choice",
          "id": "w31-q1",
          "question": "Rozdział „Regulamin” ma zaczynać się od nowej kartki. Kartka ma być pionowa, z tymi samymi marginesami i jedną kolumną. Czego użyjesz?",
          "options": [
            "Kilku pustych wierszy (Enter)",
            "Podziału strony",
            "Podziału sekcji"
          ],
          "correct": [
            1
          ],
          "explanation": "Ustawienia strony się nie zmieniają, więc nowa sekcja jest niepotrzebna. Puste wiersze przesuną tytuł w przypadkowe miejsce, gdy ktoś dopisze tekst wyżej.",
          "hint": "Wypisz, co ma się zmienić: ustawienia kartki czy tylko miejsce, w którym zaczyna się tekst."
        }
      ],
      "grouping": "solo",
      "teacherNotes": "Pokaż starter na rzutniku i zmień orientację: obrócą się wszystkie strony. Zapytaj, czego brakuje, i cofnij zmianę. Uczniowie zapisują kopię jako 31-sekcje.docx.",
      "askStudents": "Co się stanie z rozdziałem przesuniętym Enterami, gdy dopiszesz dwa zdania na początku dokumentu?",
      "expectedAnswers": "Tytuł przesunie się niżej i przestanie być na górze strony. Podział strony temu zapobiega.",
      "commonMistakes": "Uczniowie szukają podziału sekcji na karcie Wstawianie, a jest on na karcie Układ.",
      "optionalExtension": "Poproś o przykład dokumentu z domu albo ze sklepu, w którym jedna strona jest pozioma, i o powód.",
      "skipIfShortOnTime": false
    },
    {
      "id": "model",
      "label": "Model",
      "title": "Znajdź podziały stron i sekcji",
      "duration": 8,
      "intro": "Zobacz, jak wyglądają granice w dokumencie i gdzie Word ma polecenia do ich wstawiania. Na razie niczego nie zmieniasz na stałe.",
      "activities": [
        {
          "type": "wordSteps",
          "id": "w31-model",
          "title": "Praca w Wordzie — granice w dokumencie",
          "steps": [
            {
              "title": "Znaki niedrukowane",
              "instruction": "Włącz Narzędzia główne → ¶ (Pokaż wszystko). Word pokaże znaki, których zwykle nie widać: końce akapitów i podziały. Kliknij na końcu dowolnego akapitu, naciśnij Ctrl+Enter, obejrzyj wynik i cofnij go skrótem Ctrl+Z.",
              "check": "Przy każdym końcu akapitu jest znak ¶. Po Ctrl+Enter pojawiła się linia z napisem „Podział strony”, a po Ctrl+Z zniknęła.",
              "help": "Te znaki widać tylko na ekranie, nie na wydruku. Zostaw je włączone do końca lekcji."
            },
            {
              "title": "Dwa rodzaje sekcji",
              "instruction": "Otwórz Układ → Znaki podziału (w niektórych wersjach: Podziały). Znajdź w menu część „Podziały sekcji”, a w niej „Następna strona” i „Ciągły”. Zamknij menu klawiszem Esc.",
              "check": "Pokazujesz palcem dwa polecenia z części „Podziały sekcji”, a nie „Strona” z części „Podziały stron”.",
              "help": "Nie ma karty Układ? Kliknij w zwykły tekst dokumentu. Gdy zaznaczona jest tabela, obok pojawia się druga karta układu, tylko dla tabeli."
            }
          ]
        }
      ],
      "grouping": "class",
      "teacherNotes": "Wstaw na rzutniku tylko pierwszą granicę przed harmonogramem i ustaw orientację poziomą. Klasa zobaczy, że poziome są też dalsze strony. Zapytaj, czego brakuje, i dodaj drugą granicę.",
      "askStudents": "Ile granic trzeba, żeby obrócić stronę w środku dokumentu? A ile, gdy to ostatnia strona?",
      "expectedAnswers": "W środku dwie: przed stroną i za nią. Na końcu wystarczy jedna, przed nią.",
      "commonMistakes": "Uczeń wybiera „Strona” z górnej części menu i dziwi się, że obracają się wszystkie strony.",
      "optionalExtension": "Zapytaj, co stanie się z układem po usunięciu podziału sekcji. Sprawdźcie na kopii pliku i cofnijcie zmianę.",
      "skipIfShortOnTime": false,
      "reading": {
        "title": "Dwa rodzaje podziału sekcji",
        "paragraphs": [
          "Podział „Następna strona” zaczyna nową sekcję od nowej kartki. Jest potrzebny, gdy zmienia się orientacja, bo jedna kartka nie może być jednocześnie pionowa i pozioma.",
          "Podział „Ciągły” zaczyna nową sekcję na tej samej kartce. Przydaje się, gdy pod zwykłym tekstem ma się zacząć fragment w kolumnach.",
          "Nowe ustawienia obowiązują do następnej granicy. Jeśli jej nie ma, obejmą cały tekst aż do końca dokumentu."
        ]
      }
    },
    {
      "id": "work",
      "label": "Warsztat",
      "title": "Obróć stronę z tabelą i zrób dwie kolumny",
      "duration": 17,
      "intro": "Pracujesz w pliku 31-sekcje.docx. Najpierw oddziel i obróć stronę z harmonogramem, potem ustaw porady w dwóch kolumnach.",
      "activities": [
        {
          "type": "wordSteps",
          "id": "w31-work",
          "title": "Praca w Wordzie — sekcje i kolumny",
          "steps": [
            {
              "title": "Dwie granice wokół harmonogramu",
              "instruction": "Kliknij tuż przed pierwszą literą tytułu „Harmonogram do sekcji poziomej”. Wybierz Układ → Znaki podziału → Następna strona. Potem kliknij tuż przed pierwszą literą tytułu „Porady dla organizatorów”, pod tabelą, i wstaw drugi taki sam podział.",
              "check": "Przed harmonogramem i pod tabelą jest linia z napisem „Podział sekcji (Następna strona)”. Oba tytuły zaczynają się od nowej strony.",
              "help": "Nie widzisz linii? Włącz Narzędzia główne → ¶. Jeśli napis brzmi tylko „Podział strony”, naciśnij Ctrl+Z i wybierz polecenie z części „Podziały sekcji”."
            },
            {
              "title": "Tylko harmonogram poziomo",
              "instruction": "Kliknij w tytuł „Harmonogram do sekcji poziomej”, niczego nie zaznaczaj. Wybierz Układ → Orientacja → Pozioma. Otwórz Plik → Drukuj i obejrzyj strony strzałkami pod podglądem. Do dokumentu wrócisz strzałką w lewym górnym rogu.",
              "check": "Strona z tabelą leży poziomo. Strona przed nią i strona za nią stoją pionowo.",
              "help": "Poziome są też strony z poradami? Brakuje granicy pod tabelą. Naciśnij Ctrl+Z, wstaw ją i powtórz. Jeśli tabela nie sięga prawego marginesu, kliknij ją i wybierz na karcie układu tabeli Autodopasowanie → do okna."
            },
            {
              "title": "Dwie kolumny na fragmencie",
              "instruction": "Kliknij przed pierwszą literą akapitu „Cel wydarzenia. Turniej ma umożliwić…” i wybierz Układ → Znaki podziału → Ciągły. Drugi podział Ciągły wstaw przed tytułem „Zamknięcie dokumentu”. Kliknij w dowolną z sześciu porad i wybierz Układ → Kolumny → Dwie.",
              "check": "W dwóch kolumnach jest tylko sześć porad. Tytuł nad nimi i „Zamknięcie dokumentu” mają pełną szerokość.",
              "help": "Kolumny objęły za dużo tekstu? Naciśnij Ctrl+Z i sprawdź, czy są oba podziały „Ciągły”. Przy wstawianiu podziału nic nie może być zaznaczone, bo Word zastąpi zaznaczony tekst."
            },
            {
              "title": "Policz granice",
              "instruction": "Przewiń dokument od początku i policz linie z napisem „Podział sekcji”. Przy każdej sprawdź, czy jest „Następna strona”, czy „Ciągły”. Zapisz plik (Ctrl+S).",
              "check": "Są cztery linie: dwie „Następna strona” wokół harmonogramu i dwie „Ciągły” wokół porad.",
              "help": "Kliknij prawym przyciskiem pasek na dole okna Worda i zaznacz Sekcja. Word pokaże numer sekcji, w której stoi kursor. Powinno ich być pięć."
            }
          ]
        }
      ],
      "grouping": "solo",
      "teacherNotes": "Około 12 minut na granice i orientację, 5 na kolumny. Przed kolumnami poproś wszystkich o pokazanie dwóch granic wokół tabeli. Komu brakuje drugiej, wstawia ją od razu.",
      "askStudents": "Po czym wiesz, że zmiana dotyczy jednej sekcji?",
      "expectedAnswers": "Widać podział sekcji przed tabelą i pod nią, a w podglądzie wydruku tylko ta jedna strona jest pozioma.",
      "commonMistakes": "Uczeń zaznacza sześć porad i wstawia podział. Word zastępuje wtedy zaznaczony tekst. Pomaga Ctrl+Z.",
      "optionalExtension": "Ustaw linię między kolumnami: Układ → Kolumny → Więcej kolumn → Linia pomiędzy.",
      "skipIfShortOnTime": false
    },
    {
      "id": "challenge",
      "label": "Wyzwanie",
      "title": "Daj harmonogramowi własny nagłówek",
      "duration": 9,
      "intro": "Nad harmonogramem ma być napis „PLAN WYDARZENIA”, a nad wszystkimi pozostałymi stronami „PORADNIK ORGANIZATORA”.",
      "reading": {"title": "Nowa sekcja kopiuje nagłówek poprzedniej", "paragraphs": ["Po wstawieniu podziału sekcji nagłówki są połączone. Każda sekcja pokazuje to samo, co sekcja przed nią. Zmiana w jednej przechodzi więc na następne.", "Za to połączenie odpowiada przycisk „Połącz z poprzednim” na karcie Nagłówek i stopka. Wyłącza się go w tej sekcji, która ma przestać kopiować. Nagłówek i stopka mają osobne połączenia."]},
      "activities": [
        {
          "type": "wordSteps",
          "id": "w31-header",
          "title": "Praca w Wordzie — nagłówki sekcji",
          "steps": [
            {
              "title": "Wspólny nagłówek",
              "instruction": "Kliknij dwa razy górny margines pierwszej strony i wpisz „PORADNIK ORGANIZATORA”. Przewiń dokument i sprawdź nagłówki na dalszych stronach.",
              "check": "Ten sam napis jest na każdej stronie, a przy nagłówku widać numer sekcji, np. „Nagłówek -Sekcja 2-”.",
              "help": "Karta Nagłówek i stopka pojawia się na górze okna dopiero po kliknięciu dwa razy w margines."
            },
            {
              "title": "Rozłącz i wpisz nowy nagłówek",
              "instruction": "Kliknij w nagłówek na stronie z poradami (sekcja 3) i na karcie Nagłówek i stopka wyłącz „Połącz z poprzednim”. Potem kliknij w nagłówek nad harmonogramem (sekcja 2), też wyłącz „Połącz z poprzednim” i zmień tekst na „PLAN WYDARZENIA”. Kliknij Zamknij nagłówek i stopkę.",
              "check": "Nad harmonogramem jest „PLAN WYDARZENIA”. Przed nim i za nim nadal „PORADNIK ORGANIZATORA”.",
              "help": "Nowy napis pojawił się też na innych stronach? Naciśnij Ctrl+Z. Sprawdź, czy przycisk „Połącz z poprzednim” nie jest podświetlony ani w sekcji 2, ani w sekcji 3."
            },
            {
              "title": "Obejrzyj wszystkie strony",
              "instruction": "Zapisz plik (Ctrl+S). Otwórz Plik → Drukuj i obejrzyj wszystkie strony, ale nie drukuj.",
              "check": "Pozioma jest tylko strona z tabelą, tylko ona ma nagłówek „PLAN WYDARZENIA” i nie ma pustych stron.",
              "help": "Jest pusta strona? Włącz ¶ i poszukaj zbędnego napisu „Podział strony” albo drugiego podziału sekcji w tym samym miejscu. Usuń tylko ten nadmiarowy."
            }
          ]
        },
        {
          "type": "choice",
          "id": "w31-q2",
          "question": "W gazetce jest krótki wywiad. Ma mieć trzy kolumny, a tekst nad nim i pod nim na tej samej stronie jedną. Jakie podziały sekcji wstawisz?",
          "options": [
            "Ciągły przed wywiadem i Ciągły po nim",
            "Następna strona przed wywiadem i po nim",
            "Tylko jeden Ciągły, przed wywiadem"
          ],
          "correct": [
            0
          ],
          "explanation": "Podział „Ciągły” nie zaczyna nowej strony. Potrzebne są dwa, bo bez drugiego trzy kolumny objęłyby cały tekst do końca dokumentu.",
          "hint": "Sprawdź dwie rzeczy: czy wywiad ma przejść na nową kartkę i gdzie trzy kolumny mają się skończyć."
        },
        {
          "type": "choice",
          "id": "w31-q3",
          "question": "Dokument ma sekcje 1, 2 i 3. W nagłówku sekcji 2 wpisujesz nowy tekst i pojawia się on także w sekcji 3. Gdzie trzeba wyłączyć „Połącz z poprzednim”?",
          "options": [
            "W sekcji 2, bo tam zmieniasz tekst",
            "W sekcji 3, bo kopiuje sekcję 2",
            "W sekcji 1, bo od niej się zaczyna"
          ],
          "correct": [
            1
          ],
          "explanation": "Sekcja 3 pokazuje to, co sekcja przed nią. Dopiero gdy ją rozłączysz, zachowa własny nagłówek. Wyłączenie w sekcji 2 chroni tylko sekcję 1.",
          "hint": "Nazwa przycisku mówi o poprzedniej sekcji. Zastanów się, dla której sekcji poprzednią jest sekcja 2."
        }
      ],
      "grouping": "solo",
      "teacherNotes": "Uczniowie pracują sami według instrukcji. Jeśli komuś nowy nagłówek pojawia się wszędzie, zapytaj, która sekcja kopiuje i od której.",
      "askStudents": "Dlaczego rozłączamy także nagłówek za harmonogramem?",
      "expectedAnswers": "Bo inaczej skopiuje „PLAN WYDARZENIA” z sekcji przed sobą.",
      "commonMistakes": "Uczeń rozłącza tylko sekcję harmonogramu, więc porady też dostają nagłówek „PLAN WYDARZENIA”.",
      "optionalExtension": "Dodaj numer strony w stopce i sprawdź, czy numeracja biegnie dalej przez wszystkie sekcje.",
      "skipIfShortOnTime": false
    },
    {
      "id": "check",
      "label": "Ocena",
      "title": "Wgraj plik i oceń układ",
      "duration": 6,
      "intro": "Zapisz plik (Ctrl+S) i wgraj go poniżej. Jeśli któryś punkt nie wyjdzie, popraw plik według wskazówki, zapisz go i wgraj jeszcze raz. Na koniec pokaż plik nauczycielowi.",
      "activities": [
        {type:'docxCheck',id:'w31-docx',title:'Sprawdź swój plik',filename:'31-sekcje.docx',expect:['Plan szkolnego wydarzenia'],points:8,checks:[{id:'sections',label:'Dokument podzielony na sekcje (co najmniej 4)',points:1,kind:'sections',min:4},{id:'landscape',label:'Harmonogram w osobnej sekcji poziomej, reszta pionowo',points:3,kind:'landscapeSection',name:'harmonogram (tabela)',contains:'Godzina',only:true},{id:'columns',label:'Porady w dwóch kolumnach, granice Ciągłe',points:2,kind:'columnsSection',name:'porady dla organizatorów',contains:'Cel wydarzenia. Turniej',cols:2,outside:['Porady dla organizatorów','Od tego nagłówka','Zamknięcie dokumentu'],continuous:true},{id:'headers',label:'„PLAN WYDARZENIA” tylko w sekcji harmonogramu',points:2,kind:'sectionHeaders',name:'harmonogram',contains:'Godzina',text:'PLAN WYDARZENIA',othersText:'PORADNIK ORGANIZATORA'}]},
        {
          "type": "wordRubric",
          "id": "w31-rubric",
          "title": "Kryteria pliku — sprawdź w Wordzie",
          "filename": "31-sekcje.docx",
          "criteria": [
            {
              "label": "Granice i orientacja",
              "points": 4,
              "description": "0: brak działającego podziału. 1: jest podział sekcji, ale tabela nadal pionowo. 2: tabela poziomo, ale zmienia się też inna część albo brakuje jednej granicy. 3: pozioma jest tylko tabela, ale nie umiesz pokazać obu granic. 4: pozioma jest tylko tabela i pokazujesz granicę przed nią i za nią."
            },
            {
              "label": "Kolumny",
              "points": 2,
              "description": "0: brak kolumn. 1: dwie kolumny obejmują za dużo tekstu. 2: w dwóch kolumnach jest tylko sześć porad, a wokół nich są dwa podziały „Ciągły”."
            },
            {
              "label": "Nagłówki",
              "points": 2,
              "description": "0: nagłówki jednakowe lub brak. 1: właściwy nagłówek planu, ale błędny w jednej sąsiedniej sekcji. 2: PLAN WYDARZENIA tylko w sekcji planu, PORADNIK ORGANIZATORA przed nią i za nią."
            },
            {
              "label": "Zapis i wyjaśnienie",
              "points": 2,
              "description": "0: plik nie jest zapisany. 1: plik jest zapisany i obejrzany w podglądzie wydruku. 2: umiesz też powiedzieć, dlaczego przy tabeli jest „Następna strona”, a przy poradach „Ciągły”."
            }
          ]
        },
        {
          "type": "text",
          "id": "w31-exit",
          "question": "Co dziś nie wyszło od razu w Twoim pliku? Napisz, po czym było to widać i co pomogło.",
          "placeholder": "Nie wyszło… Było to widać po… Pomogło…",
          "minLength": 12,
          "explanation": "Dobra odpowiedź podaje objaw, przyczynę i poprawkę, np. „porady też były poziome, bo brakowało granicy pod tabelą, więc ją dodałem”."
        },
        {
          "type": "resultCard",
          "id": "w31-result",
          "title": "Wiedza i plik",
          "hideGrade": true,
          "sources": [
            "w31-docx",
            "w31-q1",
            "w31-q2",
            "w31-q3"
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
              "text": "Pokaż nauczycielowi granice sekcji w swoim pliku."
            },
            {
              "min": 1,
              "name": "Układ pod kontrolą",
              "text": "Wszystko zgadza się w pliku i w pytaniach."
            }
          ]
        }
      ],
      "grouping": "solo",
      "teacherNotes": "Obejrzyj pliki i ostatnie odpowiedzi. Jeśli kilka osób pisze o tym samym błędzie, zacznij od niego następną lekcję.",
      "askStudents": "Czy podział strony wystarczy do nowej orientacji?",
      "expectedAnswers": "Nie — trzeba wydzielić sekcję.",
      "commonMistakes": "Uczeń ma dwie kolumny zrobione z zaznaczenia i nie wie, że Word sam dodał przy nich podziały „Ciągły”.",
      "optionalExtension": "Zamień drugi podział „Ciągły” na „Następna strona” na kopii pliku i opisz różnicę.",
      "skipIfShortOnTime": false
    }
  ],
  "objectives": [
    "Odróżniam podział strony od podziału sekcji i uzasadniam wybór.",
    "Ustawiam orientację poziomą tylko w jednej sekcji.",
    "Stosuję podziały ciągłe, aby tylko wybrany fragment miał dwie kolumny.",
    "Rozłączam nagłówki sekcji i sprawdzam skutki zmiany w całym dokumencie."
  ],
  "teacherGuide": {
    "preparation": "Pobierz starter 31 i otwórz go w Wordzie. Włącz ¶. Na kopii przygotuj przykład tabeli, która wymaga poziomej strony. Sprawdź działanie Układ → Znaki podziału (lub Podziały). Nie wymagaj takiej samej liczby stron na różnych komputerach.",
    "summary": "Dowód: DOCX z wyodrębnioną sekcją poziomą, dwoma kolumnami ograniczonymi podziałami ciągłymi i niezależnym nagłówkiem. 10 pkt praktycznych według rubryki, quiz osobno. Po lekcji sprawdź ilu uczniów samodzielnie wskazuje obie granice sekcji; jeśli mniej niż 3/4, wróć do modelu na początku kolejnych zajęć."
  },
  "exitTicket": "Potrafisz wybrać granicę do celu: nowa strona, inny układ lub kolumny. Pokaż nauczycielowi plik 31-sekcje.docx."
};
export default normalizeLessonReferences(referencedLesson);
