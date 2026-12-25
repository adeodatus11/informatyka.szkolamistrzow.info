// Skrzynka pocztowa (lekcja 41): błędy w e-mailu, własny e-mail i wiadomość asertywna.
import {badMail, firstMove, offer} from '../../content/sims/proMail.js';
import {textOf} from './util.js';

const MAIL = {
  from: 'pro', to: offer.email, subject: 'Zgłoszenie na praktyki zawodowe, Ewa Nowak, kl. 1', attachment: 'cv-pdf',
  body: 'Dzień dobry,\n\njestem uczennicą 1 klasy technikum informatycznego w Zielonkowie. Zwracam się z prośbą o przyjęcie na praktyki zawodowe w maju 2027 r. Lubię naprawiać komputery i znam podstawy Worda. W załączniku przesyłam CV.\n\nPozdrawiam serdecznie\nEwa Nowak'
};
const TONE = 'Bartek, martwię się o jutrzejszą prezentację, bo slajdów 5–8 jeszcze nie ma. Czy możesz wysłać je dziś do 20:00? Jak potrzebujesz pomocy, daj znać.';

const fragment = (root, id) => root.locator('.pm-frag').filter({hasText: badMail.find(f => f.id === id).text});
const checkMarks = root => root.getByRole('button', {name: 'Sprawdź zaznaczenia'}).click();
const report = root => root.locator('.pm-report li').allInnerTexts();

async function fillMail(root, id, mail) {
  await root.locator(`#${id}-from`).selectOption(mail.from);
  await root.locator(`#${id}-to`).fill(mail.to);
  await root.locator(`#${id}-subject`).fill(mail.subject);
  await root.locator(`#${id}-body`).fill(mail.body);
  await root.locator(`#${id}-att`).selectOption(mail.attachment);
  await root.getByRole('button', {name: 'Sprawdź przed wysłaniem'}).click();
}
const move = (root, i) => root.locator('.pm-step').first().locator(`button[data-option="${i}"]`).click();
async function writeTone(root, id, text) {
  await root.locator(`#${id}-tone`).fill(text);
  await root.getByRole('button', {name: 'Sprawdź ton'}).click();
}

export default {
  proMail: {
    async solve({root, a}) {
      if (a.mode === 'spot') {
        for (const f of badMail) {
          const marked = await fragment(root, f.id).getAttribute('aria-pressed') === 'true';
          if (marked !== f.bad) await fragment(root, f.id).click();
        }
        await checkMarks(root);
      } else if (a.mode === 'tone') {
        await move(root, firstMove.findIndex(m => m.ok));
        await writeTone(root, a.id, TONE);
      } else {
        await fillMail(root, a.id, MAIL);
        await root.getByRole('button', {name: 'Wyślij', exact: true}).click();
      }
    },
    async mistake({root, a}) {
      const shown = [];
      if (a.mode === 'spot') {
        // Najpierw dobre zdanie oznaczone jako błąd, potem błędy dokładane po jednym.
        const good = badMail.find(f => f.id === 'who');
        await fragment(root, good.id).click();
        await checkMarks(root);
        shown.push(await textOf(root.locator('.pm-feedback')), await textOf(root.locator('.pm-why.warn')));
        await fragment(root, good.id).click();
        for (const f of badMail.filter(f => f.bad).slice(0, -1)) {
          await fragment(root, f.id).click();
          await checkMarks(root);
          shown.push(await textOf(root.locator('.pm-feedback')));
        }
      } else if (a.mode === 'tone') {
        for (const [i, m] of firstMove.entries()) if (!m.ok) {
          await move(root, i);
          shown.push(await textOf(root.locator('.pm-feedback')));
        }
        await move(root, firstMove.findIndex(m => m.ok));
        for (const text of ['Bartek, ZNOWU nic nie zrobiłeś, ty leniu!!!', 'Bartek, jak zwykle przez ciebie wszyscy mamy kłopot. Możesz coś zrobić?']) {
          await writeTone(root, a.id, text);
          shown.push(...await report(root));
        }
      } else {
        await fillMail(root, a.id, {...MAIL, from: 'nick', to: 'rekrutacja@bitserwis.pl', subject: 'PILNE', attachment: 'photo', body: 'siema 😎\nszukam roboty, odpiszcie szybko\nnara'});
        shown.push(...await report(root));
        await fillMail(root, a.id, {...MAIL, to: 'rekrutacja@bitserwis.pl', subject: 'Dzień dobry', attachment: 'cv-docx', body: 'Dzień dobry,\nszukam praktyk.\nZ poważaniem\njan'});
        shown.push(...await report(root));
      }
      return shown;
    }
  }
};
