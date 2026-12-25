import test from 'node:test';
import assert from 'node:assert/strict';
import {parseHtml, select, nodeText, parseCss, cssValue, contrastRatio, resolvedColors, analyze, lint, runChecks, passMap,
  labResult, labMax, checksScore, hintFactor, buildDocument, serpPreview, screenReader, highlight, editKey, insertSnippet,
  downloadName, imageExists, previewImageSrc, IMAGES} from '../content/sims/htmlLab.js';
import l35 from '../content/lessons/35-www-basics.js';
import l36, {BROKEN} from '../content/lessons/36-html-tags.js';
import l37, {CLUB, CONCERT_CSS, TEAM} from '../content/lessons/37-css.js';
import l38, {BIKE} from '../content/lessons/38-publishing.js';
import {SOLUTIONS} from './fixtures/html-solutions.js';

const acts = l => l.sections.flatMap(s => s.activities);
const act = (l, id) => acts(l).find(a => a.id === id);
const check = (a, html, css = '', checks = a.checks) => runChecks(checks, analyze(html, css), a.keep);
const allOk = r => Object.values(r).every(x => x.ok);
const noneOk = r => Object.values(r).every(x => !x.ok);

test('Parser HTML: drzewo, selektory i wykrywanie niezamkniętych znaczników', () => {
  const {root, issues} = parseHtml('<ul><li>A<li>B</ul><p>Tekst <strong>ważny</p><div class="x y" id="k"><a href="#">L</a></div>');
  assert.equal(select(root, 'li').length, 2);
  assert.equal(select(root, '.y a').length, 1);
  assert.equal(select(root, '#k').length, 1);
  assert.equal(nodeText(select(root, 'p')[0]), 'Tekst ważny');
  assert.ok(issues.some(i => i.type === 'unclosed' && i.tag === 'strong' && !i.implied));
  assert.ok(issues.some(i => i.type === 'unclosed' && i.tag === 'li' && i.implied));
  assert.ok(parseHtml('<p>a</span></p>').issues.some(i => i.type === 'stray' && i.tag === 'span'));
  assert.ok(parseHtml('<img src="a.svg" alt="x>').issues.some(i => i.type === 'quote'));
});

test('Walidator: alt, ścieżka do dysku, brak pliku, pominięty nagłówek, link bez href', () => {
  const items = lint(analyze('<h1>A</h1><h3>B</h3><img src="C:\\Users\\Ola\\kot.svg"><img src="pies.jpg" alt="Pies"><a>x</a>'));
  const t = items.map(i => i.text).join('\n');
  assert.match(t, /nie ma atrybutu alt/);
  assert.match(t, /prowadzi do Twojego dysku/);
  assert.match(t, /Pliku „pies\.jpg” nie ma w folderze/);
  assert.match(t, /pominięty poziom/);
  assert.match(t, /nie ma adresu href/);
  assert.equal(lint(analyze('<!DOCTYPE html><html lang="pl"><head><title>Tytuł strony</title></head><body><h1>A</h1><h2>B</h2><img src="kot.svg" alt="Kot"></body></html>')).length, 0);
});

test('CSS: reguły, ostatnia wygrywa, literówka, brak średnika i klamry', () => {
  const {rules, issues} = parseCss('body { color: red; }\nh1, h2 { color: #123456 }\nbody { color: navy; }');
  assert.equal(cssValue(rules, 'body', 'color'), 'navy');
  assert.equal(cssValue(rules, 'h2', 'color'), '#123456');
  assert.equal(issues.length, 0);
  const bad = parseCss(CONCERT_CSS);
  const types = bad.issues.map(i => i.type);
  assert.ok(types.includes('css-semicolon') && types.includes('css-prop') && types.includes('css-brace'));
  assert.equal(bad.issues.find(i => i.type === 'css-prop').suggestion, 'color');
  assert.equal(cssValue(bad.rules, 'body', 'font-size'), null, 'brak średnika „połyka” font-size');
});

test('Kontrast liczony z arkusza (wzór WCAG) bez odczytu z podglądu', () => {
  assert.equal(contrastRatio('#000', '#fff'), 21);
  assert.ok(contrastRatio('#c8c8c8', '#ffffff') < 2);
  const {rules} = parseCss('body { background: #121212 url(gory.svg); color: #f2f2f2; } p { color: #777; }');
  const c = resolvedColors(rules, 'p');
  assert.equal(c.fg.raw, '#777');
  assert.equal(c.bg.raw, '#121212');
  assert.equal(resolvedColors(parseCss('').rules, 'body').bg.dflt, true);
});

test('Podgląd jest bezpieczny: bez skryptów, zdarzeń, zasobów z sieci; obrazki z folderu jako data URI', () => {
  const html = '<html><head><link rel="icon" href="https://e.pl/f.ico"><link rel="stylesheet" href="style.css"><meta http-equiv="refresh" content="0;url=https://e.pl"></head>' +
    '<body onload="alert(1)"><script>alert(1)</script><iframe src="https://e.pl"></iframe><a href="https://e.pl" onclick="x()">L</a><a href="#s">K</a>' +
    '<a href="javascript:alert(1)">J</a><img src="kot.svg" alt="Kot"><img src="https://e.pl/a.png" alt="x"><img src="C:\\x\\pies.jpg"><video src="https://e.pl/v.mp4"></video>' +
    '<div style="background:url(https://e.pl/b.png)"></div></body></html>';
  const {doc, removed} = buildDocument(html, 'body{background:url(gory.svg)} @import url(https://e.pl/x.css);');
  assert.match(doc, /Content-Security-Policy/);
  assert.doesNotMatch(doc, /<script|<iframe|onload|onclick|javascript:|https?:\/\/e\.pl\/(a\.png|v\.mp4|b\.png|f\.ico|x\.css)|http-equiv="refresh"/i);
  assert.match(doc, /href="#" data-href="https:\/\/e\.pl"/);
  assert.match(doc, /href="#s"/);
  assert.match(doc, /url\("data:image\/svg\+xml/);
  assert.ok(removed.scripts >= 3);
  assert.equal((doc.match(/src="data:image\/svg\+xml/g) || []).length, 3, 'kot.svg + 2 zastępcze obrazki');
  // plik do pobrania: prawdziwe linki, wbudowane obrazki i arkusz, nadal bez skryptów
  const dl = buildDocument(html, 'h1{color:red}', {download: true}).doc;
  assert.match(dl, /href="https:\/\/e\.pl"/);
  assert.match(dl, /<style>\nh1\{color:red\}/);
  assert.doesNotMatch(dl, /<script|onload/);
  assert.ok(previewImageSrc('nie-ma.png').startsWith('data:image/svg+xml'));
  assert.ok(imageExists('./rower.svg') && !imageExists('Rower.svg'));
  for (const k of Object.keys(IMAGES)) assert.match(IMAGES[k].svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
});

test('Podgląd wyniku wyszukiwania: długości, ucięcie i braki', () => {
  const s = serpPreview(parseHtml(BIKE).root, 'https://www.szprycha-rowery.pl/');
  assert.equal(s.titleStatus, 'short');
  assert.equal(s.descStatus, 'missing');
  assert.equal(s.descFromPage, true);
  const long = serpPreview(parseHtml(`<title>${'Serwis rowerowy '.repeat(6)}</title><meta name="description" content="${'Naprawa rowerów w Kaliszu. '.repeat(8)}">`).root);
  assert.equal(long.titleCut, true);
  assert.equal(long.descCut, true);
  assert.ok(long.titleShown.length <= 62 && long.titleShown.endsWith('…'));
});

test('Czytnik ekranu ogłasza obrazki bez alt i tabele bez <th>', () => {
  const said = screenReader(parseHtml(BROKEN).root);
  assert.ok(said.some(x => x.kind === 'bad' && /obraz bez opisu/i.test(x.text)));
  assert.ok(said.some(x => x.kind === 'bad' && /bez nagłówków/.test(x.text)));
  assert.ok(said.some(x => x.kind === 'heading' && /poziomu 3: Nasze pizze/.test(x.text)));
});

test('Edytor: wcięcia, kolorowanie składni, wstawki i nazwa pliku', () => {
  const ed = editKey('<ul>', 4, 4, 'Enter', false);
  assert.equal(ed.insert, '\n  ');
  assert.equal(editKey('a', 0, 0, 'Tab', false).insert, '  ');
  assert.equal(editKey('x', 0, 0, 'a', false), null);
  const lines = highlight('<p class="a">x</p>\n<!-- k -->');
  assert.equal(lines.length, 2);
  assert.ok(lines[0].some(t => t.t === 'attr' && t.v === 'class'));
  assert.ok(highlight('h1 { color: red; }', 'css')[0].some(t => t.t === 'prop' && t.v === 'color'));
  assert.equal(insertSnippet('  x', 2, '<ul>\n<li></li>').value, '  <ul>\n  <li></li>x');
  assert.equal(downloadName('Żółta łódź — Kraków!'), 'zolta-lodz-krakow.html');
});

test('Punkty: pełne bez podpowiedzi, mniej po podpowiedziach (min. połowa), done od minDone', () => {
  const checks = [{id: 'a'}, {id: 'b'}, {id: 'c'}, {id: 'd'}];
  assert.deepEqual(checksScore(checks, {a: true, b: true, c: true, d: true}), {score: 4, passed: 4, total: 4});
  assert.equal(checksScore(checks, {a: true, b: true, c: true, d: true}, {a: 1, b: 5}).score, 3.5);
  assert.equal(hintFactor(10), 0.5);
  const data = {mode: 'tasks', points: 4, minDone: 3, checks, product: 'Wizytówka'};
  const r = labResult(data, {res: {a: true, b: true, c: true, d: false}, h1: 'Ola'});
  assert.equal(r.done, true); assert.equal(r.score, 3); assert.equal(r.max, 4);
  assert.equal(r.summary, 'Wizytówka: 3/4 kryteriów — „Ola”');
  assert.equal(labResult(data, {}).done, false);
  assert.equal(labResult({...data, mode: 'fix', product: 'Pizzeria'}, {res: {a: true}}).summary, 'Pizzeria: naprawione błędy 1/4');
  assert.equal(labMax({mode: 'free', points: 1}), 1);
  const theme = {mode: 'theme', points: 5, minDone: 3, product: 'Strona', themes: [{id: 'x', name: 'Dark', checks: checks.slice(0, 2)}, {id: 'y', name: 'Retro', checks}]};
  const t = labResult(theme, {themes: {x: {res: {a: true}}, y: {res: {a: true, b: true, c: true}, ratio: 7.3}}});
  assert.equal(t.bestTheme, 'y'); assert.equal(t.done, true); assert.equal(t.score, 4);
  assert.match(t.summary, /motyw „Retro” — 3\/4 kryteriów, kontrast 7,3:1/);
});

test('Lekcje 35–38: metadane, punkty aktywności zgodne z labMax, karty wyniku i źródła „show”', () => {
  for (const [l, id, order] of [[l35, '35', 18], [l36, '36', 19], [l37, '37', 20], [l38, '38', 21]]) {
    assert.equal(l.id, id); assert.equal(l.grade, 1); assert.equal(l.order, order); assert.equal(l.duration, 45);
    assert.equal(l.sections.reduce((s, x) => s + x.duration, 0), 45);
    for (const a of acts(l).filter(a => a.type === 'htmlLab')) {
      if (a.mode === 'show') { assert.ok(acts(l).some(x => x.id === a.from || x.stateKey === a.from), a.id); continue; }
      assert.equal(a.points, labMax(a), `${a.id}: points = max`);
      const ids = (a.themes ? a.themes.flatMap(t => t.checks) : a.checks || []).map(c => c.id);
      assert.ok(a.mode === 'free' || ids.length > 0);
      for (const c of a.themes ? a.themes.flatMap(t => t.checks) : a.checks || []) assert.ok(c.label && [].concat(c.hint || []).length, `${a.id}.${c.id}: etykieta i podpowiedź`);
    }
  }
  assert.deepEqual(l35.title, 'Tworzenie stron WWW – podstawowe informacje');
  assert.deepEqual(l36.title, 'Stosowanie wybranych znaczników języka HTML');
  assert.deepEqual(l37.title, 'Kaskadowe arkusze stylów CSS');
  assert.deepEqual(l38.title, 'Publikowanie i promowanie stron WWW w Internecie');
});

test('Szablony startowe nie spełniają żadnego kryterium (brak darmowych punktów)', () => {
  for (const l of [l35, l36, l37, l38]) for (const a of acts(l).filter(a => a.type === 'htmlLab' && a.mode !== 'show' && a.mode !== 'free')) {
    for (const t of a.themes || [{checks: a.checks, css: a.css}]) assert.ok(noneOk(check(a, a.html, t.css ?? a.css ?? '', t.checks)), `${a.id}`);
  }
});

test('Rozwiązania wzorcowe spełniają wszystkie kryteria, a usunięcie treści w trybie naprawy nic nie daje', () => {
  for (const l of [l35, l36, l37, l38]) for (const a of acts(l).filter(a => a.type === 'htmlLab' && a.mode !== 'show' && a.mode !== 'free')) {
    const s = SOLUTIONS[a.id];
    assert.ok(s, `brak rozwiązania ${a.id}`);
    const checks = a.themes ? a.themes.find(t => t.id === s.theme).checks : a.checks;
    const r = check(a, s.html ?? a.html, s.css ?? a.css ?? '', checks);
    assert.ok(allOk(r), `${a.id}: ${JSON.stringify(r)}`);
    const lab = labResult(a, a.themes ? {themes: {[s.theme]: {res: passMap(r)}}} : {res: passMap(r)});
    assert.equal(lab.score, a.points); assert.equal(lab.done, true);
  }
  const fix = act(l36, 'w36-fix');
  const gutted = check(fix, '<h1>Pizzeria</h1><p>x</p>');
  assert.ok(noneOk(gutted));
  assert.match(gutted.bold.info, /nie usuwaj treści/);
  // trzy motywy mają osobne kryteria; ciemne tło bez jasnego tekstu nie przechodzi kontrastu
  const theme = act(l37, 'w37-theme');
  const dark = theme.themes.find(t => t.id === 'dark');
  const r = check(theme, TEAM, 'body { background-color: #121212; }', dark.checks);
  assert.equal(r.bg.ok, true); assert.equal(r.contrast.ok, false);
  // arkusz niepodłączony: reguła istnieje, ale komunikat mówi o <link>
  assert.match(check(act(l37, 'w37-rules'), CLUB, 'body { background-color: #eee; }').bg.info, /nie jest podłączony/);
});
