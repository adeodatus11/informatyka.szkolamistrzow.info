// Rozmowa z oszustem (lekcja 43): bezpieczne odpowiedzi w dwóch rozmowach; ścieżka z błędami przechodzi przez wszystkie skutki.
import {choose, currentNode, openScenario, scenarios, undo, REQUIRED} from '../../content/sims/scamChat.js';
import {textOf} from './util.js';

async function talk(root, index, shown) {
  const sc = scenarios[index];
  const tab = root.locator('.sch-tab').nth(index);
  if (/\bdone\b/.test(await tab.getAttribute('class'))) return;
  await tab.click();
  await root.getByRole('button', {name: 'Zacznij rozmowę'}).click();
  const pick = i => root.locator(`.sch-opt[data-option="${i}"]`).click();
  let st = openScenario({}, sc.id).scen[sc.id];
  while (!st.done) {
    const {options} = currentNode(sc, st);
    if (shown) for (const [i, o] of options.entries()) if (!o.safe) {
      await pick(i);
      shown.push(await textOf(root.locator('.sch-outcome .sch-missed')));
      await root.getByRole('button', {name: 'Cofnij do tej decyzji'}).click();
      st = undo(choose(sc, st, i));
    }
    const safe = options.findIndex(o => o.safe);
    await pick(safe);
    st = choose(sc, st, safe);
  }
  await root.locator('.sch-summary').waitFor();
}

export default {
  scamChat: {
    async solve({page, root}) {
      await page.emulateMedia({reducedMotion: 'reduce'});
      for (let i = 0; i < REQUIRED; i++) await talk(root, i);
    },
    async mistake({page, root}) {
      await page.emulateMedia({reducedMotion: 'reduce'});
      const shown = [];
      for (const i of scenarios.keys()) await talk(root, i, shown);
      return shown;
    }
  }
};
