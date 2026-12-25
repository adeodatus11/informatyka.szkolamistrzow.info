import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 "id": "86",
 "grade": 2,
 "order": 29,
 "title": "Budowanie robota – przygotowanie pomocy i montowanie układu",
 "subtitle": "Dobry program nie pomoże, gdy przewód trafi w złe miejsce. Połączysz wirtualnego robota Rover-2 i nauczysz się szukać usterek.",
 "topic": "Robotyka: czujniki, program i próby",
 "icon": "code",
 "tags": [
  "robotyka",
  "połączenia",
  "testy"
 ],
 "duration": 45,
 "curriculum": "I.1, I.3, II.1, II.2, IV.1",
 "format": {
  "name": "Mały układ, konkretna próba, poprawa",
  "student": "Pracujesz samodzielnie z wirtualną płytką. Wybierasz piny według tabeli, sprawdzasz układ i zapisujesz go w pliku.",
  "teacher": "Na jednym czujniku pokaż trzy rodzaje połączeń. Resztę układu uczniowie łączą sami, a błędy poprawiają według komunikatów.",
  "grouping": "Samodzielnie. Jeśli klasa ma prawdziwy zestaw, jego części można obejrzeć wspólnie przed laboratorium.",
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
    "name": "Problem, przypadek, projekt",
    "url": "https://metodyka.covepolska.pl/metoda-problem-projekt-przypadek.html"
   }
  ]
 },
 "objectives": [
  "Rozróżniam zasilanie, masę i sygnał w połączeniach modułu.",
  "Łączę czujniki, przycisk STOP i sterownik silników według tabeli modelu.",
  "Szukam usterki, zaczynając od tego, co w układzie działa.",
  "Zapisuję połączenia Rover-2 w pliku na następną lekcję."
 ],
 "materials": [
  "Komputer z przeglądarką; Python i mikrokontroler działają lokalnie, bez konta.",
  "Projektor do krótkiego pokazu decyzji i odczytów."
 ],
 "teacherGuide": {
  "preparation": "Przed dzwonkiem otwórz etap Laboratorium, żeby Python zdążył się załadować. W tej lekcji laboratorium nie uruchamia programu, tylko sprawdza połączenia. Przypomnij klasie, w którym folderze zapisuje pliki, bo konfiguracja przyda się na następnej lekcji. Symulator nie potwierdza bezpieczeństwa prawdziwego układu, a uczniowie nie pracują z instalacją 230 V. Jeśli szkoła ma zestawy micro:bit lub Arduino, DO WERYFIKACJI ze sprzętem w pracowni: opis pinów na płytce, napięcie czujników i dopuszczalny prąd sterownika silników. Opisy metod COVE sprawdzono 25.10.2026.",
  "summary": "Uczeń łączy 12 przewodów modelu i zapisuje konfigurację. Karta daje najwyżej 10 pkt: 1 za znalezienie złego przewodu, 8 za cały układ i 1 za diagnozę silnika. Pytanie powtórkowe nie jest punktowane. Karta dotyczy symulacji."
 },
 "sections": [
  {
   "id": "start",
   "label": "Start",
   "title": "Podziel części robota na wejścia i wyjścia",
   "intro": "Robot Rover-2 ma dwa czujniki, przycisk STOP i dwa silniki. Zanim połączysz przewody, ustal, które części mówią do programu, a które go słuchają.",
   "grouping": "solo",
   "reading": {
    "title": "Najpierw budowa, potem jazda",
    "paragraphs": [
     "W tej lekcji łączysz robota na wirtualnej płytce. W następnej napiszesz program, który nim pojedzie.",
     "Pomyłka niczego tu nie spali. W prawdziwym zestawie złe napięcie mogłoby zniszczyć czujnik, dlatego warto poćwiczyć najpierw tutaj."
    ]
   },
   "duration": 4,
   "teacherNotes": "Wypisz na tablicy pięć części robota i poproś o podział na dwie kolumny. Jeśli masz zestaw, pokaż prawdziwy czujnik i silnik, bez podłączania zasilania.",
   "askStudents": "Do której kolumny trafi przycisk STOP i dlaczego?",
   "expectedAnswers": "Do wejść. Przycisk podaje programowi informację, czy ktoś go wcisnął.",
   "commonMistakes": "Uczeń zalicza przycisk do wyjść, bo „zatrzymuje silniki”. Silniki zatrzymuje program, a przycisk tylko przekazuje sygnał.",
   "optionalExtension": "Dopisz do obu kolumn po jednej części, którą robot mógłby jeszcze mieć.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r86-recall",
     "question": "W projekcie radia program wysyłał polecenia do przekaźnika. Do której grupy należy przekaźnik?",
     "options": [
      "Do wejść, bo mierzy hałas",
      "Do wyjść, bo wykonuje polecenie",
      "Do zmiennych, bo pamięta próg"
     ],
     "correct": [
      1
     ],
     "explanation": "Przekaźnik wykonuje polecenie programu, więc jest wyjściem. Silniki robota też są wyjściami, a czujniki i przycisk STOP wejściami.",
     "hint": "Sprawdź kierunek: czy informacja płynie z tej części do programu, czy odwrotnie?"
    }
   ]
  },
  {
   "id": "model",
   "label": "Model",
   "title": "Znajdź przewód w złym miejscu",
   "intro": "Każdy moduł robota potrzebuje trzech rodzajów połączeń. Poznaj je na czujniku linii, a potem wskaż błąd w gotowym zestawie przewodów.",
   "grouping": "solo",
   "reading": {
    "title": "Zasilanie, masa i sygnał to trzy różne przewody",
    "paragraphs": [
     "Zasilanie, oznaczane VCC, dostarcza modułowi prąd. Sygnał przenosi informację. Masa, oznaczana GND, zamyka obwód i jest wspólnym punktem zero, od którego liczy się napięcia. Bez niej płytka odczytuje przypadkowe liczby.",
     "Pin to podpisane złącze płytki. A0 i A1 czytają czujniki, D2 czyta przycisk STOP, a D5 i D6 wysyłają polecenia dla silników.",
     "Silnik potrzebuje więcej prądu, niż może dać pin. Dlatego między płytką a silnikami jest sterownik: płytka wydaje mu polecenia, a on zasila silniki."
    ]
   },
   "duration": 7,
   "teacherNotes": "Narysuj czujnik linii i trzy przewody w trzech kolorach. Przy masie użyj porównania z mierzeniem wysokości: trzeba ustalić, skąd mierzymy. Potem uczniowie sami szukają błędu w pytaniu.",
   "askStudents": "Dlaczego silnika nie podłącza się wprost do pinu D5?",
   "expectedAnswers": "Pin daje za mało prądu i mógłby się uszkodzić. Wysyła więc tylko polecenie do sterownika, a ten zasila silnik.",
   "commonMistakes": "Uczeń uważa masę za „brak podłączenia” i ją pomija. Podkreśl, że bez GND obwód jest otwarty i odczyt nie ma sensu.",
   "optionalExtension": "Wyjaśnij jednym zdaniem, dlaczego dwa urządzenia połączone przewodem sygnałowym muszą mieć wspólną masę.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r86-model",
     "question": "Czujnik linii ma przewody: VCC w 3V3, GND w GND, sygnał w D5. Który poprawisz?",
     "options": [
      "Sygnał, bo D5 obsługuje silnik",
      "VCC, bo czujnik wymaga masy",
      "GND, bo ma iść do pinu A1"
     ],
     "correct": [
      0
     ],
     "explanation": "Pin D5 wysyła polecenia do sterownika silników, więc nie odczyta czujnika. Zasilanie i masa są na swoich miejscach. Sygnał czujnika linii trafia do pinu z literą A.",
     "hint": "Sprawdź po kolei, do czego służy każdy z trzech pinów. Który z nich nie czyta czujników?"
    }
   ]
  },
  {
   "id": "lab",
   "label": "Laboratorium",
   "title": "Połącz 12 przewodów robota",
   "intro": "Rozwiń „Tabela modelu i schemat połączeń” i wybierz pin w każdym polu. Kliknij „Sprawdź połączenia” i popraw to, co wskaże lista. Skończysz, gdy pojawi się przycisk „Zapisz konfigurację Rover-2”. Kliknij go i zachowaj plik na następną lekcję.",
   "grouping": "solo",
   "reading": {
    "title": "Zacznij od napięcia, sygnały zostaw na koniec",
    "paragraphs": [
     "W prawdziwym układzie złe napięcie niszczy moduł od razu, a pomylony sygnał tylko daje zły odczyt. Dlatego najpierw ustaw wszystkie zasilania i masy, a dopiero potem sygnały.",
     "Czujniki i sterownik silników pracują na różnych napięciach. Napisy na płytce czyta się tak: 3V3 to 3,3 V, a 5V to 5 V."
    ]
   },
   "duration": 23,
   "teacherNotes": "Połącz z klasą jeden czujnik, pokazując, gdzie w tabeli jest właściwy wiersz. Resztę uczniowie robią sami. Przed końcem etapu sprawdź, czy każdy zapisał plik. Kto go zgubi, odtworzy model na następnej lekcji jednym przyciskiem.",
   "askStudents": "Które połączenia są takie same we wszystkich modułach?",
   "expectedAnswers": "Masa. Każdy moduł i przycisk STOP mają GND podłączone do tego samego punktu.",
   "commonMistakes": "Uczeń daje czujnikom 5V, bo „silniki też tak mają”. Poproś o porównanie wierszy z zasilaniem w tabeli.",
   "optionalExtension": "Narysuj połączenia jednego czujnika na kartce i podpisz rodzaj każdego przewodu.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "robotLab",
     "id": "r86-lab",
     "title": "Połączenia Rover-2",
     "mode": "wire",
     "points": 8
    }
   ]
  },
  {
   "id": "transfer",
   "label": "Nowy przypadek",
   "title": "Znajdź usterkę bez zmieniania programu",
   "intro": "Robot jest złożony, ale nie jedzie prosto. Wskaż połączenie, które warto sprawdzić najpierw.",
   "grouping": "solo",
   "reading": {
    "title": "Zacznij od tego, co działa",
    "paragraphs": [
     "Działające części wykluczają wiele przyczyn. Jeśli milczą oba czujniki, sprawdź to, co mają wspólne: zasilanie i masę. Jeśli milczy tylko jeden, sprawdź przewód, który ma tylko on.",
     "Zmieniaj po jednym przewodzie i po każdej zmianie sprawdzaj układ. Inaczej nie dowiesz się, co było przyczyną."
    ]
   },
   "duration": 7,
   "teacherNotes": "Poproś o listę części, które na pewno są sprawne, zanim ktoś poda odpowiedź. Potem skreślajcie na schemacie połączenia, które nie mogą być przyczyną.",
   "askStudents": "Co wiesz o zasilaniu sterownika, skoro prawe koło się kręci?",
   "expectedAnswers": "Że działa. Oba silniki korzystają z tego samego sterownika, zasilania i masy.",
   "commonMistakes": "Uczeń od razu chce zmieniać program. Zapytaj, czy program dla obu kół jest podobny i co je różni w połączeniach.",
   "optionalExtension": "Opisz objaw, który wystąpi, gdy odłączy się masa przycisku STOP.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "choice",
     "id": "r86-transfer",
     "question": "Rover-2 dostaje polecenie jazdy prosto, ale kręci się tylko prawe koło. Co sprawdzisz najpierw?",
     "options": [
      "Wejście lewe sterownika, pin D5",
      "Sygnał czujnika linii, pin A1",
      "Zasilanie całego sterownika, pin 5V"
     ],
     "correct": [
      0
     ],
     "explanation": "Prawe koło się kręci, więc sterownik ma zasilanie i masę. Zostaje przewód, który dotyczy tylko lewego silnika: od pinu D5 do sterownika.",
     "hint": "Skreśl połączenia, z których korzystają oba silniki. Co ma tylko lewy?"
    }
   ]
  },
  {
   "id": "result",
   "label": "Wynik",
   "title": "Sprawdź kartę i zachowany plik",
   "intro": "Zobacz punkty i zaznacz przy celach, co już umiesz. Upewnij się też, że plik z połączeniami jest w Twoim folderze.",
   "grouping": "solo",
   "reading": {
    "title": "Co zapisuje plik Rover-2-polaczenia.json",
    "paragraphs": [
     "Plik JSON to zwykły tekst z parami nazwa i wartość, na przykład \"lineSignal\": \"A1\", czyli sygnał czujnika linii w pinie A1. Możesz go otworzyć w Notatniku.",
     "W następnej lekcji wczytasz go przed programowaniem. Zapis powstaje na Twoim komputerze i nigdzie nie jest wysyłany."
    ]
   },
   "duration": 4,
   "teacherNotes": "Poproś kilka osób o otwarcie folderu z plikiem. Zapytaj, który przewód był najtrudniejszy. Zapisz go i wróć do niego przed programowaniem robota.",
   "askStudents": "Po czym poznasz, że błąd jest w połączeniach, a nie w programie?",
   "expectedAnswers": "Program wysyła właściwe polecenie, ale jedna część nie reaguje, a inne działają poprawnie.",
   "commonMistakes": "Uczeń zapisuje plik w folderze Pobrane i o nim zapomina. Poproś o przeniesienie go do folderu lekcji.",
   "optionalExtension": "Otwórz plik w Notatniku i znajdź w nim wpisy motorLeft i motorRight.",
   "skipIfShortOnTime": false,
   "activities": [
    {
     "type": "resultCard",
     "id": "result",
     "title": "Rover-2 połączony",
     "sources": [
      "r86-model",
      "r86-lab",
      "r86-transfer"
     ],
     "badges": [
      {
       "min": 0,
       "name": "Pierwsze przewody na miejscu",
       "text": "Zacznij od zasilania i masy, a potem popraw sygnały."
      },
      {
       "min": 0.5,
       "name": "Układ prawie gotowy",
       "text": "Porównaj wejścia i wyjścia z tabelą modelu."
      },
      {
       "min": 0.85,
       "name": "Robot gotowy do programowania",
       "text": "Znasz swoje przewody i umiesz szukać usterek."
      }
     ]
    }
   ]
  }
 ],
 "exitTicket": "Czujnik podaje przypadkowe liczby. Wymień połączenia, które sprawdzisz, zanim zmienisz program."
};
export default normalizeLessonReferences(referencedLesson);
