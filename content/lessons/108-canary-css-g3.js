import {normalizeLessonReferences} from '../lesson-references.js';

/** Przykładowe rozwiązanie: sprawdza je tests/sims-g3-html.test.mjs i automatyczny uczeń. */
export const SOLUTION_CSS = `body { font-family: Arial, sans-serif; font-size:18px; line-height:1.6; background-color:#f3f6f8; color:#182f38; margin:0; padding:20px; }
header, main, footer { max-width:1100px; margin:0 auto; }
main { width:auto; }
nav ul { display:flex; flex-wrap:wrap; gap:16px; list-style:none; padding:0; }
a { color:#17477a; }
a:focus-visible { outline:3px solid #17477a; outline-offset:3px; }
.wyspy { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr)); gap:24px; }
article { background-color:#ffffff; padding:20px; border-radius:12px; }
figure { margin:0; }
svg { width:100%; max-width:100%; height:auto; }
figcaption { font-size:14px; color:#344b56; }
h1 { font-size:36px; line-height:1.2; }
h2 { color:#17477a; }
`;

const picture = (label, mountain) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="Rysunek: ${label}"><rect width="640" height="360" fill="#cae4ef"></rect><circle cx="500" cy="80" r="38" fill="#e9a63b"></circle><rect y="240" width="640" height="120" fill="#206583"></rect><path d="M0 270 L210 80 L400 270 Z" fill="${mountain}"></path><path d="M200 360 Q360 220 640 270 L640 360 Z" fill="#dabd83"></path></svg>`;

/** Gotowa strona. Uczeń czyta ją w zakładce index.html, ale jej nie zmienia. */
const HTML = `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Wyspy Kanaryjskie: trzy wyspy, trzy krajobrazy</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>
<p>Miniatlas</p>
<h1>Wyspy Kanaryjskie</h1>
<p>Hiszpański archipelag na Atlantyku. Poznaj trzy wyspy i ich krajobrazy.</p>
<nav aria-label="Wyspy"><ul><li><a href="#teneryfa">Teneryfa</a></li><li><a href="#lanzarote">Lanzarote</a></li><li><a href="#grancanaria">Gran Canaria</a></li></ul></nav>
</header>
<main class="wyspy">
<article id="teneryfa">
<figure>
${picture('szczyt nad oceanem', '#6d7565')}
<figcaption>Szczyt nad oceanem. Rysunek, nie zdjęcie miejsca.</figcaption>
</figure>
<h2>Teneryfa</h2>
<p>Na środku wyspy wznosi się wulkan Teide, najwyższy szczyt Hiszpanii.</p>
<ul><li>Okolice wulkanu to park narodowy Teide.</li><li>Dobra wyspa dla osób, które lubią góry.</li></ul>
</article>
<article id="lanzarote">
<figure>
${picture('brunatny wulkan nad oceanem', '#7b4f39')}
<figcaption>Brunatny wulkan. Rysunek, nie zdjęcie miejsca.</figcaption>
</figure>
<h2>Lanzarote</h2>
<p>Wyspa słynie z pól zastygłej lawy.</p>
<ul><li>Najwięcej wulkanów zobaczysz w parku narodowym Timanfaya.</li><li>Dobra wyspa dla osób ciekawych wulkanów.</li></ul>
</article>
<article id="grancanaria">
<figure>
${picture('piaszczyste wybrzeże', '#6d7565')}
<figcaption>Piaszczyste wybrzeże. Rysunek, nie zdjęcie miejsca.</figcaption>
</figure>
<h2>Gran Canaria</h2>
<p>Na południu wyspy leżą wydmy Maspalomas, które są pod ochroną.</p>
<ul><li>Z wydm widać ocean.</li><li>Dobra wyspa dla osób, które wolą plażę.</li></ul>
</article>
</main>
<footer>
<p>Tekst i rysunki: materiały platformy, 2026. Fakty: portal turystyczny Hiszpanii, spain.info.</p>
<p><a href="#">Na górę strony</a></p>
</footer>
</body>
</html>`;

export const START_CSS = `body {
  font-family: "Times New Roman", serif;
  font-size:10px;
  background-color:#fff477;
  color:#c8c8c8;
  margin:0;
}
main { width:1200px; }
.wyspy { display:block; }
article { margin:0; padding:0; }
svg { width:640px; }
a { color:#b5b5b5; }
`;

const CARDS = ['article', '.wyspy article', 'main article'];
const readability = [
  {id: 'font', type: 'css', label: 'Tekst ma co najmniej 16 px', sel: 'body', props: 'font-size', test: 'minPx', value: 16,
    hint: ['W regule `body` jest teraz `font-size:10px`. Zamień ją np. na `font-size: 18px;`.']},
  {id: 'line', type: 'css', label: 'Interlinia wynosi co najmniej 1.4', sel: 'body', props: 'line-height', test: 'minPx', value: 1.4, unit: '',
    hint: ['Interlinia to odstęp między wierszami. W regule `body` dopisz nową deklarację, np. `line-height: 1.6;`. Liczbę dziesiętną zapisz z kropką.']},
  {id: 'contrast', type: 'contrast', label: 'Kontrast tekstu do tła wynosi co najmniej 4,5:1', sel: 'body', min: 4.5, needBg: true,
    hint: ['W regule `body` przyciemnij `color` i rozjaśnij `background-color`. Bezpieczna para na start: `#182f38` na `#f3f6f8`.']}
];
const layout = [
  {id: 'grid', type: 'css', label: 'Karty są w układzie grid lub flex', sel: ['.wyspy', 'main', 'main.wyspy'], props: 'display', test: 'equals', value: ['grid', 'flex'],
    hint: ['Kontener kart to `.wyspy`. Zamień w nim `display:block` na `display: grid;` albo `display: flex;` i dopisz resztę wzoru z wyjaśnienia.']},
  {id: 'gap', type: 'css', label: 'Odstęp między kartami ma co najmniej 16 px', sel: ['.wyspy', 'main', 'main.wyspy'], props: 'gap', test: 'minPx', value: 16,
    hint: ['Karty rozsuwa właściwość kontenera, nie karty. Dopisz w `.wyspy`: `gap: 24px;`.']},
  {id: 'padding', type: 'css', label: 'Odstęp wewnątrz karty ma co najmniej 16 px', sel: CARDS, props: 'padding', test: 'minPx', value: 16,
    hint: ['Tekst dotyka krawędzi karty, bo w regule `article` jest `padding:0`. Wpisz tam np. `padding: 20px;`.']},
  {id: 'image', type: 'css', label: 'Ilustracje mieszczą się w karcie', sel: ['svg', 'figure svg', 'article svg', '.wyspy svg'], props: ['max-width', 'width'], anyProp: true, test: 'equals', value: '100%',
    hint: ['Reguła `svg` ma stałą szerokość 640px, a karta jest węższa. Zamień ją na `width: 100%;` i dopisz `height: auto;`, żeby zachować proporcje.']},
  {id: 'width', type: 'css', label: 'Strona nie ma sztywnej szerokości 1200 px', sel: ['main', '.wyspy', 'main.wyspy'], props: 'width', missingOk: true, pattern: '^(auto|\\d+(\\.\\d+)?%)$',
    hint: ['Szukaj jej w regule `main`. Usuń `width:1200px` albo zamień na `width: auto;`.']}
];
const lab = {site: 'wyspy-kanaryjskie', html: HTML, css: START_CSS, cssTab: true, lockHtml: true, startTab: 'css'};

const lesson = {
  id: '108', grade: 3, order: 32,
  title: 'Nowy wygląd strony internetowej o Wyspach Kanaryjskich',
  subtitle: 'Dostajesz gotową stronę o trzech wyspach i fatalny arkusz stylów. Samym CSS zrobisz z niej coś, co chce się czytać.',
  topic: 'Oddzielam treść od wyglądu strony. Poprawiam typografię, kontrast i odstępy. Układam karty w grid lub flex i testuję wąskie okno.',
  icon: 'globe',
  tags: ['HTML', 'CSS', 'strona do pokazania'],
  duration: 45,
  curriculum: 'I.1, II.2, II.3.f, IV.1 — plan, kod, test i poprawa strony; publikacja tylko omawiana, bez konta i hostingu.',
  format: {
    name: 'Plan → kod → test → poprawa',
    student: 'Pracujesz sam w edytorze na platformie. Poprawiasz arkusz stylów, sprawdzasz kryteria i wąskie okno, na końcu pobierasz gotowy plik.',
    teacher: 'Pokaż jedną regułę na tablicy i powiedz głośno, dlaczego wybierasz taki selektor. Zbierz odpowiedzi wszystkich przed kolejnym krokiem: gdy większość ma rację, klasa pracuje sama; gdy zdania są podzielone, poproś o uzasadnienia; gdy większość się myli, pokaż drugi przykład. W połowie pracy nad układem dodaj warunek: okno ma 390 px szerokości.',
    grouping: 'Samodzielnie. Możesz pokazać sąsiadowi podgląd i zapytać, co przeszkadza mu w czytaniu. Pracujesz bez sąsiada? Sprawdź to samo w wąskim oknie.',
    methods: [
      {name: 'Przypominanie i powroty', url: 'https://metodyka.covepolska.pl/metoda-przypominanie-i-powroty.html'},
      {name: 'Modelowanie', url: 'https://metodyka.covepolska.pl/metoda-modelowanie.html'},
      {name: 'Ocenianie kształtujące i poprawa', url: 'https://metodyka.covepolska.pl/metoda-ocenianie-ksztaltujace.html'},
      {name: 'Metapoznanie', url: 'https://metodyka.covepolska.pl/metoda-metapoznanie.html'}
    ]
  },
  objectives: ['Oddzielam treść od wyglądu strony.', 'Poprawiam typografię, kontrast i odstępy.', 'Układam karty w grid lub flex i testuję wąskie okno.'],
  materials: ['Komputer z przeglądarką. Edytor stron jest na platformie, bez konta, instalacji i hostingu.'],
  teacherGuide: {
    preparation: 'Przejdź wcześniej etapy „Czytelność” i „Układ kart” i pobierz plik HTML, żeby sprawdzić, czy przeglądarka w pracowni pozwala na pobieranie. Edytor sprawdza zapis reguł, a nie wygląd: układ kart obejrzyj u uczniów w podglądzie. Nic nie trafia do sieci. Fakty o wyspach pochodzą z portalu spain.info, rysunki i teksty są własne.',
    summary: 'Uczeń poprawia czytelność i układ gotowej strony samym CSS, sprawdza ją w wąskim oknie i pobiera jako jeden plik HTML. Strona nie jest publikowana.'
  },
  sections: [
    {id: 'start', label: 'Start', title: 'Treść jest gotowa, wygląd przeszkadza', duration: 4, grouping: 'solo',
      intro: 'Pismo ma 10 pikseli, szary tekst ginie na żółtym tle, a strona nie mieści się w oknie. Zanim ją naprawisz, dwa pytania z poprzedniej lekcji.',
      reading: {title: 'Dla kogo poprawiasz tę stronę', paragraphs: [
        'Stronę otworzy ktoś, kto planuje wyjazd i czyta ją na telefonie, często w słońcu. Chce szybko porównać trzy wyspy i przejść z menu do tej, która go zainteresuje.',
        'Opisy i rysunki zostają takie, jakie są. Każda Twoja zmiana ma ułatwić temu komuś czytanie, a nie tylko ładniej wyglądać.'
      ]},
      activities: [
        {type: 'choice', id: 'g3-108-r1', question: 'Z lekcji 91: na stronie są trzy karty <article>. Chcesz zmienić tło wszystkich trzech. Co robisz?',
          options: ['Dopisuję kolor w każdym <article> osobno', 'Piszę jedną regułę dla article w style.css', 'Zmieniam <title> w nagłówku pliku HTML'], correct: [1],
          explanation: 'Selektor article obejmuje wszystkie karty, więc wystarczy jedna reguła. Gdy ktoś dopisze czwartą kartę, dostanie ona ten sam wygląd.',
          hint: 'Kart może być trzy albo trzydzieści. Gdzie wystarczy wpisać kolor tylko raz?'},
        {type: 'choice', id: 'g3-108-r2', question: 'Strona wygląda dobrze na Twoim monitorze. Co sprawdzisz przed publikacją?',
          options: ['Nic więcej, skoro u mnie działa', 'Nazwę pliku i datę jego zapisania', 'Linki i wygląd w wąskim oknie'], correct: [2],
          explanation: 'Duży monitor ukrywa elementy szersze niż ekran telefonu, a zepsutego linku nie widać, dopóki ktoś go nie kliknie.',
          hint: 'Ktoś otworzy tę stronę na telefonie i wybierze wyspę z menu. Co u niego może pójść inaczej niż u Ciebie?'}
      ],
      teacherNotes: 'Uczniowie odpowiadają bez notatek. Potem pokaż na projektorze stronę z etapu „Czytelność” przed poprawkami. Każdy wybiera jedną rzecz, która najbardziej przeszkadza mu w czytaniu, i zapamiętuje ją: wróci do niej w ostatnim etapie.',
      askStudents: 'Co na tej stronie przeszkadza Ci najbardziej: wielkość pisma, kolory czy szerokość?',
      expectedAnswers: 'Każda z trzech odpowiedzi jest dobra, jeśli uczeń powie, komu to przeszkadza, np. „na telefonie muszę przesuwać stronę w bok”.',
      commonMistakes: 'Uczeń chce poprawiać kolor w każdej karcie osobno, bo tak robi się w Wordzie. Przypomnij, że selektor article wybiera wszystkie karty naraz.',
      optionalExtension: 'Szybszy uczeń szuka strony ze zbyt bladym tekstem i mówi, jaki element jest nieczytelny.', skipIfShortOnTime: false},

    {id: 'model', label: 'Selektory', title: 'Jedna reguła, wiele kart', duration: 7, grouping: 'solo',
      intro: 'Zanim napiszesz CSS, sprawdź, z czego zbudowana jest strona i jak wskazać każdą część. Cały kod HTML zobaczysz w następnym etapie, w zakładce index.html.',
      reading: {title: 'Jak wskazać kartę, kontener i rysunek', paragraphs: [
        'Trzy karty article stoją w jednym kontenerze, czyli elemencie, który je trzyma: <main class="wyspy">. Selektor body dotyczy całej strony, article każdej karty, a svg każdego rysunku. Kropka oznacza klasę, więc .wyspy wybiera kontener.',
        'Odstępy są dwa. padding działa do środka: odsuwa zawartość elementu od jego krawędzi. gap działa między elementami: rozsuwa to, co leży w kontenerze.'
      ]},
      activities: [
        {type: 'choice', id: 'g3-108-select', question: 'Tekst na każdej karcie dotyka jej krawędzi. Która reguła to naprawi?',
          options: ['article { padding: 20px; }', '.wyspy { gap: 20px; }', 'article { font-size: 20px; }'], correct: [0],
          explanation: 'padding dodaje miejsce między krawędzią karty a tekstem. gap w .wyspy rozsunąłby karty, ale tekst nadal dotykałby krawędzi.',
          hint: 'Miejsca brakuje w środku karty, a nie między kartami. Która właściwość działa do środka i jaki selektor wskazuje kartę?'}
      ],
      teacherNotes: 'Zapisz na tablicy jedną regułę, np. h2 { color: navy; }. Podpisz jej części: selektor, właściwość, wartość. Zapytaj, co zmieni się na stronie, i dopiero potem pokaż podgląd. Nie pokazuj całego gotowego arkusza.',
      askStudents: 'Czym różni się padding karty od gap w kontenerze?',
      expectedAnswers: 'padding to miejsce w środku karty, między krawędzią a tekstem. gap to miejsce między kartami i ustawia się go w .wyspy.',
      commonMistakes: 'Uczeń pisze wyspy bez kropki i reguła nic nie zmienia. Pokaż w HTML class="wyspy" i przypomnij, że klasę wybiera się kropką.',
      optionalExtension: 'Uczeń zapisuje na kartce selektor, który zmieni tylko linki w menu, a nie link w stopce (nav a).', skipIfShortOnTime: false},

    {id: 'type', label: 'Czytelność', title: 'Najpierw tekst i kontrast', duration: 10, grouping: 'solo',
      intro: 'Zanim ułożysz karty, spraw, żeby dało się je przeczytać. Pracujesz w zakładce style.css.',
      reading: {title: 'Pismo, interlinia i kontrast', paragraphs: [
        'Reguła body ustawia wygląd całej strony, bo nagłówki, akapity i listy dziedziczą po niej kolor. Wielkość pisma to font-size, a interlinia, czyli odstęp między wierszami, to line-height. Wartość 1.6 oznacza 1,6 wielkości pisma.',
        'Kontrast to różnica jasności między tekstem a tłem. Zwykły tekst potrzebuje co najmniej 4,5:1. Szary #c8c8c8 na żółtym #fff477 ma tylko 1,5:1, dlatego ginie.'
      ]},
      activities: [
        {type: 'htmlLab', id: 'g3-108-type', stateKey: 'g3-108-site', mode: 'fix', points: 3, title: 'Wyspy: czytelny tekst', product: 'Typografia miniatlasu', ...lab,
          prompt: 'W zakładce `style.css` popraw regułę `body`: większe pismo, luźniejsze wiersze i dwa kolory, które dobrze widać obok siebie. Kolory wybierasz sam. Kodu HTML nie da się tu zmienić, możesz go tylko czytać.',
          checks: readability}
      ],
      teacherNotes: 'Daj siedem minut na trzy kryteria i zwracaj uwagę na jedno naraz. Uczniowi, który nie trafia z kontrastem, podaj jedną parę kolorów i poproś, żeby dobrał drugą samodzielnie.',
      askStudents: 'Dlaczego szary tekst na żółtym tle jest nieczytelny, chociaż to dwa różne kolory?',
      expectedAnswers: 'Oba kolory są jasne. Liczy się różnica jasności, a nie to, że kolory są inne.',
      commonMistakes: 'Uczeń gubi średnik między deklaracjami i kolejna przestaje działać. Skieruj go do walidatora pod edytorem: pokaże numer linii.',
      optionalExtension: 'Uczeń dobiera drugą parę kolorów, ciemne tło i jasny tekst, i porównuje kontrast obu wersji.', skipIfShortOnTime: false},

    {id: 'layout', label: 'Układ kart', title: 'Daj treści miejsce', duration: 16, grouping: 'solo',
      intro: 'Twoje kolory z poprzedniego etapu zostały. Teraz ustaw karty obok siebie, rozsuń je i dopasuj rysunki.',
      reading: {title: 'Grid albo flex: wybierz jedną drogę', paragraphs: [
        'Grid: .wyspy { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }. Przeglądarka mieści w rzędzie tyle kart, ile się da, ale żadna nie będzie węższa niż 240px.',
        'Flex: .wyspy { display: flex; flex-wrap: wrap; gap: 24px; } oraz article { flex: 1 1 240px; }. Karty stoją w rzędzie, a te, które się nie mieszczą, przechodzą niżej.',
        'Każdy układ psują dwie stare reguły: main { width:1200px; } jest szersze niż telefon, a svg { width:640px; } wystaje z karty.'
      ]},
      activities: [
        {type: 'htmlLab', id: 'g3-108-layout', stateKey: 'g3-108-site', mode: 'tasks', points: 8, title: 'Wyspy: własny układ CSS', product: 'Miniatlas Wysp Kanaryjskich', ...lab,
          prompt: 'Wybierz grid albo flex i spełnij kryteria z listy pod podglądem. Pierwsze trzy masz już z etapu „Czytelność”.\n\nAutomat czyta kod, a nie obraz, więc układ sprawdź sam. W małym podglądzie obok, wąskim jak telefon, karty mają stać jedna pod drugą i nic nie może wystawać w bok. Na pełnym ekranie karty mają stać obok siebie.',
          checks: [...readability, ...layout]}
      ],
      teacherNotes: 'Uczeń sam wybiera grid albo flex. Po ośmiu minutach dodaj warunek: odbiorca ma okno o szerokości 390 px. Uczniowie zwężają okno przeglądarki i sprawdzają, co wystaje. Automat widzi tylko zapis reguł, więc układ obejrzyj na ekranie.',
      askStudents: 'Co stanie się z trzecią kartą, gdy okno będzie za wąskie na trzy?',
      expectedAnswers: 'Przejdzie do następnego rzędu. W układzie grid odpowiada za to auto-fit, a w układzie flex deklaracja flex-wrap: wrap.',
      commonMistakes: 'Uczeń wpisuje display: flex bez flex-wrap i karty ściskają się w jednym rzędzie. Poproś, żeby zwęził okno i dopisał zawijanie.',
      optionalExtension: 'Uczeń zapisuje drugi wariant (flex zamiast grid albo odwrotnie) i mówi, który łatwiej było ustawić.', skipIfShortOnTime: false},

    {id: 'test', label: 'Podgląd i zapis', title: 'Sprawdź odbiorcę, nie tylko punkty', duration: 4, grouping: 'solo',
      intro: 'Kryteria są zielone? Teraz sprawdź stronę tak, jak zrobi to jej czytelnik.',
      reading: {title: 'Trzy próby, których automat nie zrobi', paragraphs: [
        'Klawiatura: kliknij w podgląd i naciskaj klawisz Tab. Widzisz, który link jest zaznaczony? Enter ma przenieść Cię do wybranej wyspy.',
        'Wąskie okno: karty stoją jedna pod drugą i nic nie wystaje w bok. Drobny tekst: podpisy pod rysunkami i linki da się przeczytać bez pochylania się do ekranu.'
      ]},
      activities: [
        {type: 'htmlLab', id: 'g3-108-show', mode: 'show', from: 'g3-108-site', fromMode: 'tasks', title: 'Miniatlas po zmianie CSS',
          prompt: 'Pokaż nauczycielowi stronę na pełnym ekranie i w wąskim oknie. Potem kliknij „Pobierz plik .html” i otwórz plik z folderu Pobrane. HTML, style i rysunki są w jednym pliku.'}
      ],
      teacherNotes: 'Obejrzyj układ w wąskim oknie i pobrany plik. Komplet punktów nie oznacza jeszcze, że strona jest w pełni dostępna: linki i podpisy uczeń musi ocenić sam.',
      askStudents: 'Która z trzech prób pokazała Ci coś, czego nie było na liście kryteriów?',
      expectedAnswers: 'Najczęściej kolor linków albo drobne podpisy pod rysunkami, bo automat sprawdza kontrast tylko dla body.',
      commonMistakes: 'Uczeń zostawia blade linki (#b5b5b5), bo wszystkie kryteria są zielone. Poproś, żeby odczytał menu z odległości metra.',
      optionalExtension: 'Uczeń dopisuje regułę a:focus-visible z wyraźną ramką i sprawdza ją klawiszem Tab.', skipIfShortOnTime: false},

    {id: 'result', label: 'Wynik', title: 'Twój wynik', duration: 4, grouping: 'solo',
      intro: 'Pokaż kartę wyniku i powiedz, która jedna zmiana najbardziej pomogła czytelnikowi.',
      reading: {title: 'Gdzie jest teraz Twoja strona', paragraphs: [
        'Pobrany plik leży tylko na Twoim komputerze. Żeby otworzył go ktoś inny, trzeba by umieścić go na serwerze pod własnym adresem. Dziś tego nie robimy.'
      ]},
      activities: [
        {type: 'resultCard', id: 'result', title: 'Strona po testach', sources: ['g3-108-select', 'g3-108-type', 'g3-108-layout'], badges: [
          {min: 0, name: 'Pierwszy szkic', text: 'Wróć do etapu „Czytelność” i popraw jedno kryterium. Od razu zobaczysz różnicę w podglądzie.'},
          {min: 0.5, name: 'Czytelniej', text: 'Stronę da się już wygodnie czytać. Sprawdź jeszcze listę w etapie „Układ kart”.'},
          {min: 0.85, name: 'Gotowe do pokazania', text: 'Ta sama treść, zupełnie inna strona. Tak pracują osoby, które zawodowo piszą style.'}
        ]}
      ],
      teacherNotes: 'Wróć do przeszkody, którą uczeń wskazał na starcie, i zapytaj, czy zniknęła. Na następnej lekcji zapytaj, czym różni się zadanie HTML od zadania CSS.',
      askStudents: 'Co zostało na stronie bez zmian, a co zmieniło się całkowicie?',
      expectedAnswers: 'Bez zmian został HTML: teksty, rysunki i linki. Zmienił się wygląd, czyli kolory, wielkość pisma, odstępy i układ kart.',
      commonMistakes: 'Uczeń myśli, że pobranie pliku to publikacja. Zapytaj, jaki adres wpisałby kolega, żeby otworzyć tę stronę.',
      optionalExtension: 'Uczeń wymyśla nazwę domeny dla miniatlasu i mówi, dlaczego łatwo ją zapamiętać.', skipIfShortOnTime: false}
  ],
  exitTicket: 'Jaką jedną rzecz zmieniłeś w CSS i komu to ułatwiło czytanie strony?'
};
export default normalizeLessonReferences(lesson);
