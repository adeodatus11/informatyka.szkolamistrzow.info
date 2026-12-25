// Licencje (lekcja 40): półka programów, kreator (zlecenia, stopka, karta) i audyt przypadków.
import {briefs, cases, categories, footerParts, keys, programs, visibleQuestions} from '../../content/sims/licenseLab.js';
import {textOf} from './util.js';

const label = (list, id) => list.find(x => x.id === id).label;
const feedback = root => textOf(root.locator('.lic-feedback'));

// ---------- półka ----------
const shelfRow = (root, i) => root.locator('fieldset.lic-program').nth(i);
const putOnShelf = (root, i, cat) => shelfRow(root, i).locator('.lic-cat-btn').getByText(label(categories, cat), {exact: true}).click();

// ---------- kreator ----------
const openTab = (root, name) => root.locator('.lic-tabs button').filter({hasText: name}).click();
const openBrief = (root, i) => root.locator('.lic-brief-tabs button').nth(i).click();
async function answer(root, prefix, answers) {
  const given = {};
  for (let q = visibleQuestions(given)[0]; q; q = visibleQuestions(given).find(x => !(x.id in given))) {
    given[q.id] = answers[q.id] ?? q.options[0][0];
    await root.locator(`#${prefix}-${q.id}-${given[q.id]}`).click();
  }
}
const checkBrief = root => root.getByRole('button', {name: 'Sprawdź licencję'}).click();
const footerPart = (root, id) => root.locator(`.lic-part[data-option="${footerParts.findIndex(p => p.id === id)}"]`);
async function solveFooter(root) {
  await openTab(root, 'Stopka');
  for (const p of footerParts) {
    const on = await footerPart(root, p.id).getAttribute('aria-pressed') === 'true';
    if (on !== p.required) await footerPart(root, p.id).click();
  }
  await root.getByRole('button', {name: 'Sprawdź stopkę'}).click();
}
async function fillCard(root) {
  await openTab(root, 'Karta');
  await root.locator('#lic-card-name').fill('Plan lekcji 1C');
  await root.locator('#lic-card-team').fill('Ola i Kuba');
  await answer(root, 'lic-card', {kind: 'code', audience: 'public', copyleft: 'yes'});
  await root.locator('#lic-card-reason').fill('Każdy może poprawiać aplikację, ale poprawki mają zostać otwarte.');
}

// ---------- audyt ----------
async function judge(root, i, verdict, key) {
  await root.locator('.lic-case-tabs button').nth(i).click();
  await root.locator(`.lic-verdict-${verdict}`).click();
  await root.locator('.lic-keys button').getByText(label(keys, key), {exact: true}).click();
  await root.getByRole('button', {name: 'Sprawdź', exact: true}).click();
}

export default {
  licenseLab: {
    async solve({root, a}) {
      if (a.mode === 'shelf') {
        for (const [i, p] of programs.entries()) await putOnShelf(root, i, p.cat);
      } else if (a.mode === 'creator') {
        await openTab(root, 'Zlecenia');
        for (const [i, b] of briefs.entries()) {
          await openBrief(root, i);
          await answer(root, `lic-${b.id}`, b.answers);
          await checkBrief(root);
        }
        await solveFooter(root);
        await fillCard(root);
      } else {
        for (const [i, c] of cases.entries()) await judge(root, i, c.verdict, c.key);
      }
    },
    async mistake({root, a}) {
      const shown = [];
      if (a.mode === 'shelf') {
        for (const [i, p] of programs.entries()) {
          await putOnShelf(root, i, categories.find(c => c.id !== p.cat).id);
          shown.push(await feedback(shelfRow(root, i)));
        }
      } else if (a.mode === 'creator') {
        for (const [i, b] of briefs.entries()) {
          await openBrief(root, i);
          // Każde pytanie zlecenia dostaje raz złą odpowiedź przy pozostałych dobrych.
          for (const q of visibleQuestions(b.answers)) {
            const wrong = q.options.map(o => o[0]).find(v => v !== b.answers[q.id]);
            await answer(root, `lic-${b.id}`, {...b.answers, [q.id]: wrong});
            await checkBrief(root);
            shown.push(await feedback(root));
          }
        }
        await openTab(root, 'Stopka');
        for (const p of footerParts.filter(p => !p.required)) await footerPart(root, p.id).click();
        await root.getByRole('button', {name: 'Sprawdź stopkę'}).click();
        shown.push(...await root.locator('.lic-feedback li').allInnerTexts());
      } else {
        for (const [i, c] of cases.entries()) {
          await judge(root, i, c.verdict === 'ok' ? 'bad' : 'ok', c.key);
          shown.push(await feedback(root));
          await judge(root, i, c.verdict, keys.find(k => k.id !== c.key).id);
          shown.push(await feedback(root));
        }
      }
      return shown;
    }
  }
};
