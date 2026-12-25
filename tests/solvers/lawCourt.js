// Sąd klasowy (lekcja 39): 7 spraw, w każdej werdykt, przepis i uzasadnienie.
import {cases, verdicts} from '../../content/sims/lawCourt.js';
import {textOf} from './util.js';

const openCase = (root, i) => root.locator('.lc-tabs button').nth(i).click();
const step = (root, n) => root.locator('.lc-step').nth(n);
const pick = (root, n, i) => step(root, n).locator(`button[data-option="${i}"]`).click();
const feedback = (root, n) => textOf(step(root, n).locator('.lc-feedback'));

export default {
  lawCourt: {
    async solve({root}) {
      for (const [i, c] of cases.entries()) {
        await openCase(root, i);
        await root.locator(`.lc-v-${c.verdict}`).click();
        await pick(root, 1, c.laws.findIndex(x => x.ok));
        await pick(root, 2, c.reasons.findIndex(x => x.ok));
      }
    },
    async mistake({root}) {
      const shown = [];
      for (const [i, c] of cases.entries()) {
        await openCase(root, i);
        for (const v of verdicts.filter(v => v.id !== c.verdict)) {
          await root.locator(`.lc-v-${v.id}`).click();
          shown.push(await feedback(root, 0));
        }
        await root.locator(`.lc-v-${c.verdict}`).click();
        for (const [n, list] of [[1, c.laws], [2, c.reasons]]) {
          for (const [k, o] of list.entries()) if (!o.ok) {
            await pick(root, n, k);
            shown.push(await feedback(root, n));
          }
          await pick(root, n, list.findIndex(x => x.ok));
        }
      }
      return shown;
    }
  }
};
