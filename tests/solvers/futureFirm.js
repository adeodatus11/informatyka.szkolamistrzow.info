// Gra „Firma 2030” (lekcja 42): 4 lata zakupów i reakcji na zdarzenia, raport i odpowiedź na końcu.
import {BEST_PLAN, YEARS, cardFor, confirmYear, eventFor, industryIds, newGame, nextYear, react, simulate, toggleCard} from '../../content/sims/futureFirm.js';
import {textOf} from './util.js';

/** Gra w Node i w przeglądarce równolegle: Node mówi, które zdarzenie wypadło i którą reakcję kliknąć. */
async function play(root, ind, plan, quality) {
  const shown = [];
  await root.locator('.ff-industries button').nth(industryIds.indexOf(ind)).click();
  let game = newGame(ind);
  for (const [y] of YEARS.entries()) {
    for (const id of plan[y] || []) {
      const next = toggleCard(game, id);
      if (next === game) continue;
      game = next;
      const card = root.locator('.ff-card').filter({has: root.page().getByRole('heading', {name: cardFor(id, ind).name, exact: true})});
      await card.getByRole('button', {name: 'Dodaj do planu'}).click();
    }
    await root.locator('.ff-actions .btn').click();
    game = confirmYear(game);
    const event = eventFor(simulate(game).history.at(-1).event);
    const pick = event.options.findIndex(o => o.q === quality);
    await root.locator(`.ff-options button[data-option="${pick}"]`).click();
    game = react(game, pick);
    shown.push(await textOf(root.locator('.ff-outcome')));
    await root.locator('.ff-actions .btn').click();
    if (y < YEARS.length - 1) game = nextYear(game);
  }
  return shown;
}

export default {
  futureFirm: {
    async solve({root}) {
      // Reakcji nie da się cofnąć, więc po ścieżce z błędami gra jest już skończona i zostaje sama odpowiedź.
      if (await root.locator('.ff-industries').count()) await play(root, 'pizzeria', BEST_PLAN, 'best');
      await root.locator('.ff-field textarea').fill('Pakiet bezpieczeństwa kupiłbym znowu w pierwszym roku, bo chronił wszystkie systemy i klientów.');
    },
    async mistake({root}) {
      const shown = await play(root, 'warsztat', [['kiosk'], ['online', 'chatbot'], ['monitoring'], ['social']], 'bad');
      await root.locator('.ff-field textarea').fill('nic');
      shown.push(await textOf(root.locator('.ff-msg')));
      return shown;
    }
  }
};
