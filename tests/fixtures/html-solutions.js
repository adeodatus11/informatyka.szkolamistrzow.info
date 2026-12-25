// Wzorcowe rozwiązania zadań HTML/CSS: korzystają z nich testy kryteriów (tests/sims-html.test.mjs, tests/sims-g3-html.test.mjs)
// i automatyczny uczeń (tests/solvers/htmlLab.js). Klucz to id aktywności htmlLab.
import {HOBBY} from '../../content/lessons/35-www-basics.js';
import {BROKEN, CARD} from '../../content/lessons/36-html-tags.js';
import {CLUB, CONCERT} from '../../content/lessons/37-css.js';
import {BIKE} from '../../content/lessons/38-publishing.js';
import {SOLUTION_HTML, SOLUTION_CSS} from '../../content/lessons/91-website-stages-g3.js';
import {SOLUTION_CSS as CANARY_CSS, START_CSS as CANARY_START} from '../../content/lessons/108-canary-css-g3.js';

export const SOLUTIONS = {
  'w35-headings': {html: `<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="utf-8">\n  <title>Pierwszy dzień na praktykach – poradnik</title>\n</head>\n<body>\n  <h1>Pierwszy dzień na praktykach</h1>\n  <p>Krótki poradnik dla uczniów pierwszej klasy.</p>\n  <h2>Zanim wyjdziesz z domu</h2>\n  <p>Sprawdź godzinę i adres. Weź legitymację.</p>\n  <h2>Pierwsza godzina w firmie</h2>\n  <p>Przedstaw się opiekunowi praktyk.</p>\n  <h2>Gdy czegoś nie wiesz</h2>\n  <p>Pytaj. Lepiej zapytać dwa razy niż zepsuć raz.</p>\n</body>\n</html>\n`},
  'w35-hobby': {html: HOBBY.replace('<title>Moja strona</title>', '<title>Rower górski – moje trasy</title>').replace('Tu wpisz temat strony', 'Rower górski').replace('<img src="kot.svg" alt="">', '<img src="rower.svg" alt="Czerwony rower górski">')
    .replace('Napisz tu 2–3 zdania: o czym jest strona i dlaczego to lubisz.', 'Jeżdżę po lasach koło miasta od trzech lat. Najbardziej lubię zjazdy po deszczu.')
    .replace('Tytuł sekcji', 'Moje ulubione trasy').replace('<li>Pierwszy punkt</li>\n    <li>Drugi punkt</li>', '<li>Leśna pętla</li>\n    <li>Zjazd przy wieży</li>\n    <li>Szlak nad rzeką</li>')},
  'w36-fix': {html: BROKEN.replace('we wtorki.</p>', 'we wtorki.</strong></p>').replace('<img src="C:\\Users\\Kuba\\Pulpit\\pizza.svg">', '<img src="pizza.svg" alt="Pizza margherita z bazylią">')
    .replace('<h3>Nasze pizze</h3>', '<h2>Nasze pizze</h2>').replace('<a>Zamów', '<a href="zamowienia.html">Zamów').replace('<tr><td>Dzień</td><td>Godziny</td></tr>', '<tr><th>Dzień</th><th>Godziny</th></tr>')},
  'w36-dict': {html: `<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="utf-8">\n  <title>Grafik treningów</title>\n</head>\n<body>\n  <h2>Grafik treningów</h2>\n  <table>\n    <tr><th>Dzień</th><th>Godzina</th><th>Miejsce</th></tr>\n    <tr><td>Wtorek</td><td>16:00</td><td>Hala sportowa</td></tr>\n    <tr><td>Czwartek</td><td>17:30</td><td>Boisko</td></tr>\n  </table>\n  <p><a href="regulamin.html">Regulamin klubu</a></p>\n</body>\n</html>\n`},
  'w36-card': {html: CARD.replace('<title>Wizytówka</title>', '<title>Ola – grafik i plakaty</title>').replace('\n\n</body>', `\n  <h1>Ola – grafik</h1>\n  <img src="avatar.svg" alt="Sylwetka zamiast zdjęcia">\n  <h2>O mnie</h2>\n  <p>Robię plakaty na szkolne wydarzenia.</p>\n  <h2>Umiem</h2>\n  <ul>\n    <li>plakaty</li>\n    <li>logo</li>\n    <li>zdjęcia</li>\n  </ul>\n  <h2>Kiedy mam czas</h2>\n  <table>\n    <tr><th>Dzień</th><th>Godziny</th></tr>\n    <tr><td>Wtorek</td><td>16–18</td></tr>\n    <tr><td>Sobota</td><td>10–14</td></tr>\n  </table>\n  <p><a href="mailto:ola@example.com">Napisz do mnie</a></p>\n</body>`)},
  'w37-rules': {html: CLUB.replace('</title>', '</title>\n  <link rel="stylesheet" href="style.css">'), css: 'h2 {\n  color: #7a2299;\n}\nbody {\n  background-color: #fdf6e3;\n}\nh1 {\n  color: #1f4fa3;\n}\np {\n  font-size: 18px;\n}\n'},
  'w37-fixcss': {html: CONCERT, css: 'body {\n  background-color: #fffbe6;\n  font-size: 18px;\n}\n\nh1 {\n  color: #1f4fa3;\n}\n\np {\n  color: #333333;\n}\n\nfooter {\n  color: #555555;\n}\n\n.bilet {\n  border: 3px dashed #d64545;\n  padding: 8px;\n}\n'},
  'w37-theme': {theme: 'gaming', css: 'body {\n  background-color: #0b0f1a;\n  color: #f2f2f2;\n  font-family: Arial, sans-serif;\n}\nh1 {\n  color: #39ff14;\n  text-transform: uppercase;\n}\nnav ul {\n  display: flex;\n  gap: 16px;\n}\na {\n  color: #4fc3f7;\n}\n.przycisk {\n  border-radius: 12px;\n  padding: 8px 16px;\n  background-color: #ff2bd6;\n  color: #0b0f1a;\n}\n'},
  'w38-serp': {html: BIKE.replace('<html>', '<html lang="pl">').replace('<title>Strona główna</title>', '<title>Serwis rowerowy Szprycha Kalisz – naprawa w 24 h</title>\n  <meta name="description" content="Naprawa rowerów miejskich, górskich i elektrycznych w Kaliszu. Przegląd w 24 h. Pon.–Pt. 9–17.">').replace('<h1>Witamy!</h1>', '<h1>Serwis rowerowy Szprycha</h1>')}
};
SOLUTIONS['w38-ready'] = {html: SOLUTIONS['w38-serp'].html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">')
  .replace('<img src="C:\\Users\\Kuba\\Pulpit\\rower.svg">', '<img src="rower.svg" alt="Rower górski w serwisie">').replace('Marek Nowak, ul. Lipowa 12, Kalisz', 'Marek z Kalisza')
  .replace('  <!-- hasło do panelu sklepu: szprycha123 -->\n', '').replace('<footer>Stopka</footer>', '<footer>© 2026 Serwis rowerowy Szprycha. Wszelkie prawa zastrzeżone.</footer>')};
SOLUTIONS['g3-91-html'] = {html: SOLUTION_HTML};
SOLUTIONS['g3-91-css'] = {css: SOLUTION_CSS};
SOLUTIONS['g3-108-type'] = {css: CANARY_START.replace(/^body \{[^}]*\}/, CANARY_CSS.split('\n')[0])}; // tylko reguła body, układ jeszcze stary
SOLUTIONS['g3-108-layout'] = {css: CANARY_CSS};
