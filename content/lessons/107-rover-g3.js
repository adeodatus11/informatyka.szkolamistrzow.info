// Ten sam robotLab i Rover-2 co w zadaniu B; osobny zwięzły projekt klasy 3.
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "107",
 "grade": 3,
 "order": 30,
 "title": "Budowanie robota i inne zadania projektowe",
 "subtitle": "Połączysz wirtualnego robota Rover-2, a potem poprawisz program, który nie słucha przycisku STOP.",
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
  "student": "Pracujesz samodzielnie z wirtualną płytką. W pierwszej części łączysz przewody, w drugiej poprawiasz gotowy program.",
  "teacher": "Pilnuj czasu: 13 minut na połączenia, 17 na program. Kto nie skończy łączenia, odtwarza model jednym przyciskiem i przechodzi do kodu.",
  "grouping": "Samodzielnie. Jeśli klasa ma prawdziwy zestaw, jego części można obejrzeć wspólnie przed łączeniem.",
  "methods": [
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
  "Dobieram piny zasilania, masy i sygnałów według tabeli modelu.",
  "Przenoszę zapisane połączenia tego samego robota do programu.",
  "Ustawiam regułę STOP tak, żeby wygrywała z każdą inną.",
  "Śledzę wartości zmiennych, gdy program ustawia je więcej niż raz."
 ],
 "materials": [
  "Komputer z przeglądarką; Python i mikrokontroler działają lokalnie, bez konta.",
  "Projektor do krótkiego pokazu decyzji i odczytów."
 ],
 "teacherGuide": {
  "preparation": "Przed dzwonkiem otwórz etap Laboratorium, żeby Python zdążył się załadować. Uczniowie zapisują plik z połączeniami, a w następnym etapie go wczytują. Zapis zostaje na komputerze. Symulator pokazuje moc silników, ale nie rysuje toru jazdy. Symulator nie potwierdza bezpieczeństwa prawdziwego układu, a uczniowie nie pracują z instalacją 230 V. Jeśli szkoła ma zestawy micro:bit lub Arduino, DO WERYFIKACJI ze sprzętem w pracowni: opis pinów, napięcia czujników, prąd sterownika silników i miejsce do jazdy. Opisy metod COVE sprawdzono 25.10.2026.",
  "summary": "Jedna lekcja klasy 3 łączy montaż i programowanie. Kod startowy omija już przeszkody, a uczeń dodaje regułę STOP. Karta daje najwyżej 17 pkt: 8 za połączenia, 8 za program i 1 za śledzenie zmiennych. Pytanie powtórkowe nie jest punktowane. Karta dotyczy symulacji."
 },
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Od pompy w ogrodzie do robota",
   "intro": "Robot ma jechać po linii, omijać przeszkody i stanąć, gdy ktoś wciśnie STOP. Zanim zaczniesz, przypomnij sobie sterownik ogrodu, bo robot podejmuje decyzje w podobny sposób.",
   "grouping": "solo",
   "reading": {
    "title": "Plan pracy: najpierw przewody, potem program",
    "paragraphs": [
     "W pierwszej części połączysz wirtualną płytkę z czujnikami i silnikami. W drugiej dostaniesz program z jednym poważnym brakiem i go naprawisz.",
     "Pomyłka niczego tu nie spali. W prawdziwym zestawie złe napięcie mogłoby zniszczyć czujnik."
    ]
   },
   "duration": 4,
   "teacherNotes": "Zbierz odpowiedzi i zapisz na tablicy plan każdego sterownika: odczytaj, zdecyduj, wyślij polecenie. Poproś o dopisanie, co w robocie będzie odczytem, a co poleceniem.",
   "askStudents": "Co robot odczytuje, a jakie polecenia wysyła?",
   "expectedAnswers": "Odczytuje odległość, linię i przycisk STOP. Wysyła moc lewego i prawego silnika oraz polecenie dla diody.",
   "commonMistakes": "Uczeń myśli, że robot potrzebuje dwóch progów jak pompa. Zapowiedz, że dziś ważniejsza będzie kolejność reguł.",
   "optionalExtension": "Wymień dwa czujniki, które przydałyby się robotowi sprzątającemu.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "g3-107-recall",
     "question": "W projekcie ogrodu pompa miała dwa progi, 30% i 50%. Po co były aż dwa?",
     "options": [
      "Żeby ruszała przy każdym odczycie",
      "Żeby nie przełączała się co chwilę",
      "Żeby działała także bez wody"
     ],
     "correct": [
      1
     ],
     "explanation": "Między progami pompa robi to, co robiła wcześniej, więc małe wahania jej nie przełączają. W robocie zamiast dwóch progów ważna będzie kolejność reguł.",
     "hint": "Przypomnij sobie wiersze 29% i 31% w tabeli i to, co robił z nimi kod startowy."
    }
   ]
  },
  {
   "id": "model",
   "label": "Model",
   "title": "Połącz przewody robota Rover-2",
   "intro": "Rozwiń „Tabela modelu i schemat połączeń” i wybierz pin w każdym z 12 pól. Kliknij „Sprawdź połączenia” i popraw to, co wskaże lista. Skończysz, gdy pojawi się przycisk „Zapisz konfigurację Rover-2”. Zapisz plik, bo przyda się za chwilę.",
   "grouping": "solo",
   "reading": {
    "title": "Zasilanie, masa i sygnał to trzy różne przewody",
    "paragraphs": [
     "Zasilanie, oznaczane VCC, dostarcza modułowi prąd. Masa, oznaczana GND, zamyka obwód i jest wspólnym punktem zero dla wszystkich napięć. Sygnał przenosi informację.",
     "Pin to podpisane złącze płytki. Piny z literą A czytają czujniki, a piny z literą D działają na zasadzie włącz i wyłącz: jeden czyta przycisk, dwa inne wysyłają polecenia.",
     "Silnik potrzebuje więcej prądu, niż może dać pin. Dlatego między płytką a silnikami jest sterownik: dostaje słaby sygnał z poleceniem, a prąd bierze z zasilania 5 V."
    ]
   },
   "duration": 13,
   "teacherNotes": "Połącz z klasą jeden czujnik i pokaż jego wiersz w tabeli. Resztę uczniowie robią sami. Po 11 minutach poproś o zapis pliku. Kto nie skończył, odtworzy model w następnym etapie, ale bez punktów za połączenia.",
   "askStudents": "Dlaczego masa jest wspólna dla wszystkich modułów?",
   "expectedAnswers": "Jest punktem zero, od którego liczy się napięcia. Bez niej płytka źle odczyta sygnał z czujnika.",
   "commonMistakes": "Uczeń podłącza czujniki do 5V albo zamienia sygnały obu silników. Poproś o porównanie nazwy modułu z wierszem tabeli.",
   "optionalExtension": "Opisz objaw, który zobaczysz, gdy zamienisz przewody lewego i prawego silnika.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "robotLab",
     "id": "g3-107-wire",
     "mode": "wire",
     "points": 8,
     "title": "Połączenia Rover-2"
    }
   ]
  },
  {
   "id": "lab",
   "label": "Laboratorium",
   "title": "Naucz robota słuchać przycisku STOP",
   "intro": "Wczytaj zapisany plik albo kliknij „Odtwórz model Rover-2”. Program omija już przeszkody i szuka linii, ale po wciśnięciu STOP jedzie dalej. Uruchom oba scenariusze, znajdź te wiersze i popraw program. Skończysz, gdy oba scenariusze będą miały ✓.",
   "grouping": "solo",
   "reading": {
    "title": "Miejsce reguły mówi, jak jest ważna",
    "paragraphs": [
     "W ciągu if, elif, else Python wykonuje tylko pierwszy prawdziwy przypadek. Gdy pasują dwie reguły naraz, wygrywa ta wyżej.",
     "Silnik dostaje liczbę od 0 do 100, czyli procent mocy. Płytka bardzo szybko włącza i wyłącza prąd: przy 30 płynie on przez 30% czasu. Ten sposób nazywa się PWM. Zero oznacza postój."
    ]
   },
   "duration": 17,
   "teacherNotes": "Uruchom z klasą kod startowy i pokaż wiersz, w którym STOP = 1, a silniki dostają 30. Dalej praca własna. Gdy ktoś dopisze STOP na końcu, poproś o prześledzenie wiersza z przeszkodą i przyciskiem.",
   "askStudents": "Która reguła musi wygrać z każdą inną i co z tego wynika dla kolejności?",
   "expectedAnswers": "STOP. Program ma ją sprawdzić, zanim zajmie się przeszkodą i linią.",
   "commonMistakes": "Uczeń dodaje osobny if ze STOP nad ciągiem, a pierwszy if zostawia bez zmian. Reguły ruchu nadpisują wtedy zero.",
   "optionalExtension": "Zapisz na kartce regułę cofania przed bardzo bliską przeszkodą i wskaż jej miejsce.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "robotLab",
     "id": "r105-lab",
     "title": "Program dla Rover-2",
     "mode": "code",
     "points": 8,
     "project": "rover",
     "requiresWiring": true,
     "starter": "for _ in range(liczba_prob()):\n    # TODO: STOP ma pierwszeństwo przed skrętem i jazdą\n    if read(\"odleglosc\") <= 20:\n        lewy, prawy = 0, 30\n    elif not read(\"linia\"):\n        lewy, prawy = 20, 0\n    else:\n        lewy, prawy = 30, 30\n    write(\"lewy\", lewy)\n    write(\"prawy\", prawy)\n    write(\"dioda\", bool(read(\"stop\")))\n    sleep_ms(1000)\n",
     "hints": [
      "Uruchom próbę „Przeszkoda i wolna droga” i spójrz na ostatni wiersz. Przycisk jest wciśnięty, a silniki dostają 30. Czy któryś warunek ruchu w ogóle czyta `stop`?",
      "Reguła STOP ma wygrać z każdą inną, więc postaw ją na początku ciągu. Dotychczasowe `if` z odległością zamień wtedy na `elif`, żeby ciąg nadal był jeden.",
      "Pierwsza linia ciągu to `if read(\"stop\"):`. Pod nią ustaw moc obu silników na zero takim samym zapisem jak w innych przypadkach: `lewy, prawy = …`."
     ]
    }
   ]
  },
  {
   "id": "transfer",
   "label": "Nowy przypadek",
   "title": "Prześledź program z dodatkowym if",
   "intro": "Kolega zmienił Twój program i mówi, że „tylko coś dopisał”. Sprawdź, co teraz zrobi robot.",
   "grouping": "solo",
   "reading": {
    "title": "Liczy się ostatnia wartość zmiennej",
    "paragraphs": [
     "Zmienna przechowuje jedną wartość. Gdy program ustawi ją dwa razy, polecenie write wyśle tę późniejszą.",
     "Przejdź program linia po linii i zapisuj na boku, ile wynoszą teraz lewy i prawy. Osobny if sprawdza się zawsze, także wtedy, gdy wcześniejszy ciąg już coś ustawił."
    ]
   },
   "duration": 7,
   "teacherNotes": "Zapisz na tablicy dwie kolumny: lewy i prawy. Uczniowie uzupełniają je po ciągu if, elif, else, a potem po dodatkowym if. Dopiero wtedy wybierają odpowiedź.",
   "askStudents": "Ile wynoszą lewy i prawy tuż przed dodatkowym warunkiem, a ile po nim?",
   "expectedAnswers": "Przed nim 0 i 0, bo wygrał STOP. Po nim 0 i 30, bo odległość 10 cm spełnia dodatkowy warunek.",
   "commonMistakes": "Uczeń zakłada, że po STOP program pomija resztę kodu. Wyjaśnij, że pomija tylko elif i else z tego samego ciągu.",
   "optionalExtension": "Zaproponuj poprawkę: gdzie przenieść warunek kolegi, żeby STOP działał?",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r105-transfer",
     "question": "Pod całym ciągiem kolega dopisał: if read(\"odleglosc\") <= 20: lewy, prawy = 0, 30. Ktoś wcisnął STOP, a przeszkoda jest 10 cm od robota. Jaką moc dostaną silniki?",
     "options": [
      "Lewy 0, prawy 0",
      "Lewy 30, prawy 30",
      "Lewy 0, prawy 30"
     ],
     "correct": [
      2
     ],
     "explanation": "Ciąg ustawił 0 i 0, ale dopisany if wykonał się po nim i zmienił moc na 0 i 30. Robot ruszy mimo STOP. Dlatego wszystkie reguły ruchu trzymaj w jednym ciągu.",
     "hint": "Zapisz lewy i prawy po regule STOP. Potem sprawdź, czy dopisany warunek jest prawdziwy dla 10 cm."
    }
   ]
  },
  {
   "id": "result",
   "label": "Wynik",
   "title": "Odbierz kartę konstruktora robota",
   "intro": "Karta zbiera punkty za połączenia, program i ostatnie pytanie. Zaznacz przy celach, co już umiesz.",
   "grouping": "solo",
   "reading": {
    "title": "Dwa rodzaje błędów w jednym robocie",
    "paragraphs": [
     "Błąd w połączeniach widać po tym, że jedna część milczy. Błąd w programie widać po tym, że wszystkie części działają, ale robot robi coś innego, niż chcesz.",
     "Przy prawdziwym robocie zacznij od przewodów i zasilania. Dopiero potem zmieniaj kod."
    ]
   },
   "duration": 4,
   "teacherNotes": "Poproś jedną osobę o objaw błędnego przewodu, a drugą o objaw błędnej reguły. Zapisz oba na tablicy. Uczniowie porównują z tym własne pomyłki z lekcji.",
   "askStudents": "Robot nie rusza. Jak sprawdzisz, czy winne są przewody, czy program?",
   "expectedAnswers": "Najpierw zasilanie, masa i sygnały silników, potem tabela z poleceniami. Jeśli polecenia są dobre, a koła stoją, winne są połączenia.",
   "commonMistakes": "Uczeń zmienia program, choć nie sprawdził połączeń. Poproś o wskazanie wiersza tabeli z poleceniem dla silnika.",
   "optionalExtension": "Ułóż krótką listę kontrolną z pięciu punktów na wypadek, gdy robot nie rusza.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "resultCard",
     "id": "result",
     "title": "Rover-2 zbudowany i zaprogramowany",
     "sources": [
      "r105-lab",
      "r105-transfer",
      "g3-107-wire"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Pierwsze przewody i pierwsze próby",
       "text": "Wróć do tabeli połączeń albo do wiersza ze STOP."
      },
      {
       "min": 0.5,
       "name": "Robot prawie gotowy",
       "text": "Sprawdź, czy STOP wygrywa także przy przeszkodzie."
      },
      {
       "min": 0.85,
       "name": "Robot słucha człowieka",
       "text": "Połączenia i kolejność reguł są takie, jak trzeba."
      }
     ]
    }
   ]
  }
 ],
 "exitTicket": "Pokaż swoje połączenia i wiersz tabeli, w którym wciśnięto STOP. Dlaczego wszystkie reguły ruchu są w jednym ciągu if, elif, else?"
};
export default normalizeLessonReferences(referencedLesson);
