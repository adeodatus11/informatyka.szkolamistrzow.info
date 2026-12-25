import {normalizeLessonReferences} from '../lesson-references.js';

/** Przykładowe rozwiązanie: sprawdza je tests/sims-g3-html.test.mjs i automatyczny uczeń. */
export const SOLUTION_HTML = `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pracownia po lekcjach</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<main>
<h1>Pracownia po lekcjach</h1>
<p>Otwarte zajęcia dla osób, które chcą sprawdzić własny pomysł.</p>
<h2>Co możesz zrobić</h2>
<ul><li>przetestować program</li><li>poprawić stronę</li><li>zaprojektować prosty układ</li></ul>
<h2>Kiedy przyjść</h2>
<table><tr><th>Dzień</th><th>Godzina</th></tr><tr><td>Wtorek</td><td>15:00</td></tr><tr><td>Czwartek</td><td>15:00</td></tr></table>
<p><a href="#kontakt">Zobacz sposób kontaktu</a></p>
<p id="kontakt">Zapytaj nauczyciela w sali 12. Terminy są fikcyjnymi danymi ćwiczenia.</p>
</main>
</body>
</html>
`;
export const SOLUTION_CSS = `body { font-family: Arial, sans-serif; font-size: 18px; color: #182f38; background-color: #f7fafc; line-height: 1.6; margin: 0; padding: 16px; }
main { max-width: 900px; margin: auto; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 12px; border-bottom: 1px solid #64748b; text-align: left; }
a { color: #17477a; }
`;

const START_HTML = `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pracownia po lekcjach</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<main>
<h1>Pracownia po lekcjach</h1>
<p>Otwarte zajęcia dla osób, które chcą sprawdzić własny pomysł.</p>
<!-- Pod tą linią dopisz: listę zajęć, tabelę z terminami, link i kontakt -->

</main>
</body>
</html>
`;

const lesson = {
  id: '91', grade: 3, order: 31,
  title: 'Etapy tworzenia strony internetowej',
  subtitle: 'W 45 minut przejdziesz całą drogę: od pytania „dla kogo?” przez makietę i kod do gotowej strony pracowni w jednym pliku.',
  topic: 'Planuję stronę pod konkretny cel i odbiorcę. Tworzę nagłówki, listę, tabelę i link w HTML. Oddzielam treść HTML od wyglądu CSS i sprawdzam podgląd.',
  icon: 'globe',
  tags: ['HTML', 'CSS', 'strona do pokazania'],
  duration: 45,
  curriculum: 'I.1, II.2, II.3.f, IV.1 — plan, kod, test i poprawa strony; publikacja tylko omawiana, bez konta i hostingu.',
  format: {
    name: 'Plan → kod → test → poprawa',
    student: 'Pracujesz sam w edytorze na platformie. Planujesz stronę, piszesz HTML i CSS, sprawdzasz kryteria i pobierasz gotowy plik.',
    teacher: 'Pokaż jeden przykład i powiedz głośno, dlaczego piszesz właśnie tak. Zbierz odpowiedzi wszystkich przed kolejnym krokiem: gdy większość ma rację, klasa pracuje sama; gdy zdania są podzielone, poproś o uzasadnienia; gdy większość się myli, pokaż drugi przykład. Każdemu daj jedną uwagę do jednego kryterium i czas na poprawkę.',
    grouping: 'Samodzielnie. Możesz pokazać sąsiadowi podgląd i zapytać, gdzie szukałby terminu zajęć. Pracujesz bez sąsiada? Sprawdź sam, ile sekund zajmuje znalezienie terminu.',
    methods: [
      {name: 'Przypominanie i powroty', url: 'https://metodyka.covepolska.pl/metoda-przypominanie-i-powroty.html'},
      {name: 'Modelowanie', url: 'https://metodyka.covepolska.pl/metoda-modelowanie.html'},
      {name: 'Ocenianie kształtujące i poprawa', url: 'https://metodyka.covepolska.pl/metoda-ocenianie-ksztaltujace.html'}
    ]
  },
  objectives: ['Planuję stronę pod konkretny cel i odbiorcę.', 'Tworzę nagłówki, listę, tabelę i link w HTML.', 'Oddzielam treść HTML od wyglądu CSS i sprawdzam podgląd.'],
  materials: ['Komputer z przeglądarką. Edytor stron jest na platformie, bez konta, instalacji i hostingu.'],
  teacherGuide: {
    preparation: 'Przejdź wcześniej etapy „HTML” i „CSS” i pobierz plik, żeby sprawdzić, czy przeglądarka w pracowni pozwala na pobieranie. Edytor sprawdza znaczniki i reguły, a nie sens tekstu: zerknij, czy uczeń nie zostawił w liście i tabeli tekstu ze wzoru. Nic nie trafia do sieci.',
    summary: 'Uczeń planuje stronę dla konkretnego odbiorcy, pisze jej treść w HTML, ustawia czytelność w CSS, sprawdza ją i pobiera jako jeden plik HTML. Publikację tylko omawiacie.'
  },
  sections: [
    {id: 'start', label: 'Start', title: 'Strona ma pomóc komuś coś zrobić', duration: 4, grouping: 'solo',
      intro: 'Do szkoły przychodzi ktoś nowy i pyta: co można robić w pracowni po lekcjach i kiedy? Zamiast odpowiadać każdemu osobno, zrobisz jedną czytelną stronę.',
      reading: {title: 'Po czym poznasz, że strona działa', paragraphs: [
        'Strona pracowni ma odpowiedzieć na dwa pytania: co i kiedy. Jeśli nowa osoba musi długo szukać terminu, strona nie spełnia zadania, nawet gdy ładnie wygląda.',
        'Dlatego sprawdzisz ją tak jak program, w kilku sytuacjach: w szerokim i wąskim oknie, myszką i samą klawiaturą.'
      ]},
      activities: [
        {type: 'choice', id: 'g3-91-r1', question: 'Powtórka z lekcji o robocie: przycisk STOP ma zatrzymać silniki. Po co sprawdzasz go także wtedy, gdy przed robotem stoi przeszkoda?',
          options: ['Żeby zobaczyć, czy STOP wygrywa z omijaniem', 'Żeby robot szybciej omijał przeszkody', 'Nie trzeba, bo STOP działał na pustej drodze'], correct: [0],
          explanation: 'Dwa warunki naraz ujawniają błąd, którego nie widać w prostej próbie. Ze stroną jest tak samo: na dużym ekranie może działać, a na telefonie już nie.',
          hint: 'Program dostaje naraz dwa sygnały: „zatrzymaj się” i „omiń”. Skąd wiesz, którego posłucha?'}
      ],
      teacherNotes: 'Po odpowiedzi poproś o porównanie: jaka sytuacja jest dla strony takim trudnym przypadkiem? Dobry przykład to telefon albo słabe światło. Nie zakładaj, że klasa pamięta HTML z klasy 1.',
      askStudents: 'Kiedy ostatnio strona internetowa zmusiła Cię do szukania prostej informacji?',
      expectedAnswers: 'Np. rozkład jazdy albo godziny otwarcia ukryte głęboko w menu. Ważne, żeby uczeń powiedział, czego szukał i co mu przeszkodziło.',
      commonMistakes: 'Uczeń mówi, że dobra strona to ładna strona. Zapytaj, czy znajdzie na niej termin w pięć sekund.',
      optionalExtension: 'Uczeń podaje jeszcze jednego odbiorcę strony pracowni, np. rodzica, i mówi, czego on będzie szukał.', skipIfShortOnTime: false},

    {id: 'plan', label: 'Plan', title: 'Cel, odbiorca i makieta', duration: 7, grouping: 'solo',
      intro: 'Odbiorca: nowy uczeń. Cel: wybrać zajęcia i znaleźć termin w mniej niż minutę.',
      reading: {title: 'Od makiety do serwera', paragraphs: [
        'Makieta to szkic strony bez kolorów. Pokazuje, co stoi na górze, a co niżej, więc od razu widać, jakie teksty trzeba napisać. Nasza makieta: nazwa pracowni, lista zajęć, tabela z terminami, na dole kontakt.',
        'HTML mówi, czym jest każdy fragment tekstu: nagłówkiem, listą czy tabelą. CSS dodaje wygląd do tego, co już jest w HTML. Publikacja to umieszczenie sprawdzonych plików na serwerze.'
      ]},
      activities: [
        {type: 'sequence', id: 'g3-91-order', question: 'Ułóż pracę nad stroną pracowni od pierwszego do ostatniego kroku.',
          options: ['Ustalam: nowy uczeń ma szybko znaleźć termin zajęć', 'Rysuję makietę: nazwa, lista, tabela, kontakt', 'Piszę teksty: trzy zajęcia i dwa terminy', 'Oznaczam teksty znacznikami HTML', 'Ustawiam w CSS wielkość pisma i kolory', 'Sprawdzam stronę w wąskim oknie i poprawiam', 'Umieszczam pliki na serwerze'],
          correct: [0, 1, 2, 3, 4, 5, 6],
          explanation: 'Każdy krok korzysta z poprzedniego: makieta z celu, teksty z makiety, HTML z tekstów, CSS z HTML. Próba jest przed publikacją, żeby błędów nie zobaczyli odbiorcy.',
          hint: 'Zacznij od tego, komu strona ma pomóc. Potem sprawdzaj sąsiednie kroki: czy da się oznaczyć znacznikami tekst, którego jeszcze nie ma?'},
        {type: 'text', id: 'g3-91-plan', question: 'Zapisz jedno zdanie: gdzie na stronie będzie termin i jak sprawdzisz, że łatwo go znaleźć?', minLength: 20,
          placeholder: 'Termin będzie…, a sprawdzę to tak, że…',
          explanation: 'Przykład: „Termin będzie w tabeli pod nagłówkiem Kiedy przyjść, a sprawdzę, czy widzę go w wąskim oknie bez przewijania w bok”. Wrócisz do tego zdania w etapie „Test i zapis”.'}
      ],
      teacherNotes: 'Narysuj makietę na tablicy jako cztery prostokąty jeden pod drugim i podpisz je razem z klasą. Potem uczniowie układają kroki sami. Jeśli wielu pomyli makietę z tekstem, pokaż, że prostokąt „tabela” mówi, jakich danych brakuje.',
      askStudents: 'Dlaczego makietę rysuje się bez kolorów?',
      expectedAnswers: 'Bo na tym etapie liczy się kolejność i miejsce informacji. Kolor łatwo zmienić później w CSS.',
      commonMistakes: 'Uczeń zaczyna od wyboru kolorów albo od razu od HTML. Zapytaj, jaki tekst wpisze między znaczniki.',
      optionalExtension: 'Uczeń przestawia makietę dla osoby, która zna już ofertę i szuka tylko terminu.', skipIfShortOnTime: false},

    {id: 'html', label: 'HTML', title: 'Treść i znaczniki', duration: 12, grouping: 'solo',
      intro: 'Nazwa pracowni w <h1> jest gotowa. Resztę dopisujesz według makiety, a podgląd zmienia się na żywo.',
      reading: {title: 'Cztery znaczniki do tej strony', paragraphs: [
        'Nagłówek sekcji: <h2>Co możesz zrobić</h2>. Lista: <ul><li>przetestować program</li></ul>, a każda kolejna pozycja to następne <li>…</li>.',
        'Tabela: <table>, a w niej wiersze <tr>. W pierwszym wierszu są nagłówki <th>, w następnych zwykłe komórki <td>. Każdy z tych znaczników trzeba zamknąć.',
        'Link na tej samej stronie ma dwie części. <a href="#kontakt">tekst</a> to miejsce, które klikasz, a id="kontakt" to miejsce, do którego trafiasz.'
      ]},
      activities: [
        {type: 'htmlLab', id: 'g3-91-html', stateKey: 'g3-91-site', mode: 'tasks', points: 5, title: 'Strona pracowni: treść', site: 'pracownia', product: 'Strona pracowni',
          prompt: 'Dopisz pod komentarzem w kodzie, po kolei:\n\n1) nagłówek `<h2>` „Co możesz zrobić” i listę z trzema zajęciami,\n\n2) nagłówek `<h2>` „Kiedy przyjść” i tabelę z kolumnami Dzień i Godzina: wtorek 15:00, czwartek 15:00,\n\n3) link „Zobacz sposób kontaktu” do `#kontakt`, a pod nim akapit `<p id="kontakt">` z tekstem „Zapytaj nauczyciela w sali 12”.\n\nPrzyciski „Wstaw” dają wzór. Tekst ze wzoru zamień na swój. Terminy i sala są wymyślone.',
          html: START_HTML, css: '', cssTab: false, download: true,
          checks: [
            {id: 'h2', type: 'headings', label: 'Jeden nagłówek h1 i co najmniej dwa h2', minH2: 2,
              hint: ['Pod akapitem dopisz `<h2>Co możesz zrobić</h2>`, a po liście `<h2>Kiedy przyjść</h2>`. Drugiego h1 nie dodawaj.']},
            {id: 'list', type: 'exists', label: 'Lista z co najmniej trzema zajęciami', sel: 'ul li', min: 3,
              hint: ['Każde zajęcia to osobny punkt `<li>…</li>`, a wszystkie punkty stoją między `<ul>` i `</ul>`. Wzór wstawi przycisk „ul”.']},
            {id: 'table', type: 'table', label: 'Tabela z nagłówkami kolumn i dwoma terminami', minTh: 2, minRows: 2,
              hint: ['Pierwszy wiersz: `<tr><th>Dzień</th><th>Godzina</th></tr>`. Pod nim dwa wiersze z `<td>`, po jednym na każdy termin.']},
            {id: 'link', type: 'links', label: 'Link do kontaktu, który dokądś prowadzi', min: 1,
              hint: ['Link: `<a href="#kontakt">Zobacz sposób kontaktu</a>`. Żeby miał dokąd prowadzić, akapit z kontaktem musi mieć `id="kontakt"`.']},
            {id: 'closed', type: 'closed', label: 'Wszystkie znaczniki są zamknięte', minElements: 10,
              hint: ['Walidator pod edytorem poda numer linii. Najczęściej brakuje `</li>`, `</td>` albo `</table>`.']}
          ]}
      ],
      teacherNotes: 'Na projektorze dopisz jeden nagłówek h2 i jeden punkt listy, żeby każdy zobaczył, jak zmienia się podgląd. Potem uczniowie pracują sami. Nie pokazuj całego rozwiązania, a przy błędzie odsyłaj do numeru linii w walidatorze.',
      askStudents: 'Skąd przeglądarka wie, które komórki tabeli są nagłówkami?',
      expectedAnswers: 'Z użytego znacznika: nagłówki kolumn są w <th>, a dane w <td>. Dzięki temu czytnik ekranu też wie, co oznacza „15:00”.',
      commonMistakes: 'Uczeń dodaje link do #kontakt, ale zapomina o id="kontakt" i kliknięcie nic nie robi. Poproś, żeby znalazł w kodzie miejsce docelowe.',
      optionalExtension: 'Uczeń dodaje trzecią kolumnę „Sala” i sprawdza, czy każdy wiersz ma tyle samo komórek.', skipIfShortOnTime: false},

    {id: 'css', label: 'CSS', title: 'Czytelność przed ozdobami', duration: 10, grouping: 'solo',
      intro: 'Treść jest gotowa. Teraz w zakładce style.css zadbasz o to, żeby dobrze się ją czytało.',
      reading: {title: 'Reguła: co zmieniam i na jaką wartość', paragraphs: [
        'Reguła ma postać selektor { właściwość: wartość; }. Przykład dla tabeli: table { width: 100%; }. Średnik kończy każdą deklarację, a zapomniany psuje następną.',
        'Trzy właściwości dla całej strony (body): font-size to wielkość pisma, color to kolor tekstu, background-color to kolor tła. Przy zwykłym tekście kontrast ma wynosić co najmniej 4,5:1, czyli jeden kolor musi być wyraźnie ciemniejszy.',
        'Długi wiersz przez cały monitor męczy oczy. Szerokość treści ogranicza max-width. Na wąskim ekranie taka treść sama się zwęzi, a sztywne width: 900px by wystawało.'
      ]},
      activities: [
        {type: 'htmlLab', id: 'g3-91-css', stateKey: 'g3-91-site', mode: 'fix', points: 3, title: 'Strona pracowni: czytelność', site: 'pracownia', product: 'Czytelna strona pracowni',
          prompt: 'Pisz w zakładce `style.css`. Dodaj regułę `body` z wielkością pisma i dwoma kolorami oraz regułę `main` z największą szerokością treści.\n\nTreść strony pochodzi z etapu „HTML”. Tutaj jej nie zmienisz: jeśli czegoś brakuje, wróć do tamtego etapu.',
          html: START_HTML, css: '', cssTab: true, startTab: 'css', lockHtml: true,
          keep: [
            {sel: 'h2', min: 2, info: 'Strona nie ma jeszcze dwóch nagłówków h2. Wróć do etapu „HTML” i je dopisz.'},
            {sel: 'li', min: 3, info: 'Strona nie ma jeszcze listy trzech zajęć. Wróć do etapu „HTML” i ją dopisz.'},
            {sel: 'table', min: 1, info: 'Strona nie ma jeszcze tabeli z terminami. Wróć do etapu „HTML” i ją dopisz.'}
          ],
          checks: [
            {id: 'size', type: 'css', label: 'Tekst ma co najmniej 16px', sel: 'body', props: 'font-size', test: 'minPx', value: 16,
              hint: ['Wielkość pisma całej strony ustawia reguła `body`, np. `body { font-size: 18px; }`.']},
            {id: 'contrast', type: 'contrast', label: 'Kontrast tekstu do tła wynosi co najmniej 4,5:1', sel: 'body', min: 4.5, needBg: true,
              hint: ['W tej samej regule `body` ustaw oba kolory: bardzo ciemny `color` i bardzo jasny `background-color`, np. `#182f38` i `#f7fafc`.']},
            {id: 'width', type: 'css', label: 'Wiersze nie ciągną się przez cały ekran', sel: 'main', props: 'max-width', test: 'nonzero',
              hint: ['Cała treść jest w `<main>`. Dopisz `main { max-width: 900px; margin: auto; }`, a treść będzie węższa i stanie na środku.']}
          ]}
      ],
      teacherNotes: 'Daj siedem minut na trzy kryteria. Uczniowi, który dobiera dwa podobne kolory, pokaż jedną bezpieczną parę i poproś o własną drugą. Jeśli ktoś nie skończył HTML, edytor odeśle go do poprzedniego etapu.',
      askStudents: 'Dlaczego lepiej użyć max-width niż stałej szerokości?',
      expectedAnswers: 'max-width to górna granica. Na dużym monitorze zatrzymuje wiersze, a na telefonie treść i tak zmieści się w oknie.',
      commonMistakes: 'Uczeń ustawia tylko kolor tekstu i zostawia domyślne tło. Przypomnij, że kontrast liczy się dla pary kolorów.',
      optionalExtension: 'Uczeń dodaje regułę dla th i td z odstępem 12px i dolną linią, żeby tabela była czytelniejsza.', skipIfShortOnTime: false},

    {id: 'test', label: 'Test i zapis', title: 'Pokaż wynik, zachowaj plik', duration: 8, grouping: 'solo',
      intro: 'Zagraj teraz nowego ucznia: otwórz stronę i jak najszybciej znajdź termin zajęć.',
      reading: {title: 'Trzy szybkie próby', paragraphs: [
        'Termin: ile sekund go szukasz? Wąskie okno: zwęź okno przeglądarki i sprawdź, czy nie trzeba przewijać strony w bok. Klawiatura: kliknij w podgląd, naciśnij Tab, a gdy link jest zaznaczony, Enter.',
        'Potem pobierz stronę. HTML i CSS są razem w jednym pliku. Otwórz go z folderu Pobrane i spójrz na pasek adresu: zaczyna się od file://, a nie od https://.'
      ]},
      activities: [
        {type: 'htmlLab', id: 'g3-91-show', mode: 'show', from: 'g3-91-site', fromMode: 'fix', title: 'Gotowa strona pracowni',
          prompt: 'Pokaż stronę nauczycielowi, a potem ją pobierz i otwórz. Jeśli przy którymś kryterium widzisz krzyżyk, wróć do etapu „CSS”.'},
        {type: 'choice', id: 'g3-91-publish', question: 'Pobrana strona otwiera się na Twoim komputerze. Czy jest już opublikowana?',
          options: ['Tak, bo ma własną nazwę i adres', 'Nie, trzeba ją jeszcze umieścić na serwerze', 'Tak, bo każdy znajdzie ją w wyszukiwarce'], correct: [1],
          explanation: 'Adres file:// działa tylko na Twoim komputerze. Inni zobaczą stronę dopiero wtedy, gdy pliki trafią na serwer z adresem dostępnym w sieci.',
          hint: 'Wyobraź sobie, że wysyłasz koledze sam adres z paska, ten od file://. Co zobaczy na swoim telefonie?'}
      ],
      teacherNotes: 'Podejdź i poproś: „znajdź mi termin”. Jeśli uczeń szuka dłużej niż kilka sekund, wraca do HTML i poprawia nagłówek lub kolejność. Przy pobraniu sprawdź, czy plik się otwiera.',
      askStudents: 'Która próba pokazała coś, czego nie wykryły kryteria?',
      expectedAnswers: 'Np. w wąskim oknie tabela się ściska albo termin jest za nisko. Automat sprawdza znaczniki i reguły, a nie wygodę czytania.',
      commonMistakes: 'Uczeń pokazuje stronę tylko na dużym ekranie. Poproś, żeby zwęził okno do szerokości telefonu.',
      optionalExtension: 'Uczeń porównuje swoje zdanie z etapu „Plan” z gotową stroną i dopisuje jedną poprawkę.', skipIfShortOnTime: false},

    {id: 'result', label: 'Wynik', title: 'Twój wynik', duration: 4, grouping: 'solo',
      intro: 'Pokaż kartę wyniku i powiedz, co zmieniłeś po próbach.',
      reading: {title: 'Co zostaje z tej lekcji', paragraphs: [
        'Plik ze stroną masz u siebie. Kolejność pracy przyda się przy każdym projekcie: najpierw odbiorca, potem treść i dopiero na końcu wygląd.'
      ]},
      activities: [
        {type: 'resultCard', id: 'result', title: 'Strona po testach', sources: ['g3-91-order', 'g3-91-html', 'g3-91-css', 'g3-91-publish'], badges: [
          {min: 0, name: 'Pierwszy szkic', text: 'Masz początek. Wróć do etapu „HTML” i dopisz brakujący element z listy kryteriów.'},
          {min: 0.5, name: 'Strona z treścią', text: 'Nowy uczeń znajdzie już większość informacji. Dopracuj czytelność w etapie „CSS”.'},
          {min: 0.85, name: 'Gotowe do pokazania', text: 'Od pomysłu do działającej strony w jedną lekcję. Nowy uczeń trafi na zajęcia bez pytania.'}
        ]}
      ],
      teacherNotes: 'Zapytaj trzy osoby o jedną konkretną poprawkę. Zapowiedz, że na następnej lekcji strona będzie gotowa, a uczniowie zmienią wyłącznie jej CSS.',
      askStudents: 'Za co na Twojej stronie odpowiada HTML, a za co CSS?',
      expectedAnswers: 'HTML za treść i jej rolę: nagłówki, listę, tabelę, link. CSS za wygląd: wielkość pisma, kolory, szerokość.',
      commonMistakes: 'Uczeń ocenia siebie po liczbie punktów, nie po tym, czy strona pomaga. Wróć do pytania o termin zajęć.',
      optionalExtension: 'Uczeń mówi, co zmieniłby na stronie, gdyby odbiorcą był rodzic oglądający ją na telefonie.', skipIfShortOnTime: false}
  ],
  exitTicket: 'Co poprawiłeś po próbach i komu ta poprawka ułatwi korzystanie ze strony?'
};
export default normalizeLessonReferences(lesson);
