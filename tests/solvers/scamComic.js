// Pięć adresów i Lista Ostrzeżeń (lekcja 43).
import {domains} from '../../content/sims/scamComic.js';
import {textOf} from './util.js';

const row = (root, i) => root.locator('li.sc-domain').nth(i);
const judge = (root, i, safe) => row(root, i).locator(safe ? '.sc-v-safe' : '.sc-v-bad').click();

export default {
  scamComic: {
    async solve({root}) {
      for (const [i, d] of domains.entries()) await judge(root, i, d.safe);
    },
    async mistake({root}) {
      const shown = [];
      for (const [i, d] of domains.entries()) {
        await judge(root, i, !d.safe);
        shown.push(await textOf(row(root, i).locator('.sc-feedback')));
      }
      return shown;
    }
  }
};
