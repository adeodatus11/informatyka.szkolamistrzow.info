// Edytor HTML/CSS: rozwiązania w tests/fixtures/html-solutions.js, kryteria w content/sims/htmlLab.js.
import {expect} from '@playwright/test';
import {SOLUTIONS} from '../fixtures/html-solutions.js';
import {textOf} from './util.js';

/** Wpisuje kod w edytorze; zakładka istnieje tylko wtedy, gdy strona ma dwa pliki. */
async function write(root,a,file,code){
 const tab=root.locator('.hl-tabs[aria-label="Pliki strony"] button').filter({hasText:file==='css'?'style.css':'index.html'});
 if(await tab.count())await tab.click();
 await root.locator(`#${a.id}-${file}`).fill(code);
}
const htmlLab={
 async solve({root,a}){
  if(a.mode==='show'){await expect(root.locator('.hl-show-checks .is-bad')).toHaveCount(0);return;}
  if(!a.mode||a.mode==='free'){await write(root,a,'html',String(a.html||'').replace('</body>','  <p>Moja pierwsza zmiana.</p>\n</body>'));return;}
  const s=SOLUTIONS[a.id];if(!s)throw new Error(`Brak rozwiązania ${a.id} w tests/fixtures/html-solutions.js`);
  if(a.themes)await root.locator('.hl-theme').filter({hasText:a.themes.find(t=>t.id===s.theme).name}).click();
  if(s.html&&!a.lockHtml&&!a.themes)await write(root,a,'html',s.html);
  if(s.css)await write(root,a,'css',s.css);
  await expect(root.locator('.hl-criteria li.is-bad')).toHaveCount(0);
 },
 // Uczeń wpisuje niezamknięty znacznik (albo deklarację bez wartości), a potem prosi o podpowiedź do każdego kryterium.
 async mistake({root,a}){
  if(!a.mode||a.mode==='free'||a.mode==='show')return [];
  const css=a.lockHtml||a.themes;
  const area=root.locator('textarea.hl-textarea');const before=await area.inputValue();
  if(css)await area.fill(`${before}\nh1 {\n  colour: red;\n}\n`);else await area.fill(before.replace('</body>','  <p>Nowy <strong>tekst</p>\n</body>'));
  const lint=root.locator('.hl-validator .hl-lint-text');if(!await lint.first().isVisible())await root.locator('.hl-validator summary').click();
  const out=[await textOf(lint)];
  await area.fill(before);
  const items=root.locator('.hl-criteria li.is-bad, .hl-criteria li.is-ok');
  for(let i=0;i<await items.count();i++){
   const li=items.nth(i);const hint=li.locator('.hl-hint-btn');
   while(await hint.count())await hint.click();
   for(const sel of ['.hl-info','.hl-hints li'])for(const t of await li.locator(sel).allInnerTexts())out.push(`${await textOf(li.locator('b'))}: ${t.replace(/\s+/g,' ').trim()}`);
  }
  return out;
 }
};
export default {htmlLab};
