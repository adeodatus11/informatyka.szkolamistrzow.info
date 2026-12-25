// Rozwiązania zadań podstawowych z components/activities.jsx i WordWorkshop.jsx.
import {expect} from '@playwright/test';
import {createDentalProject,prepareDentalRecords,performDentalQueries} from '../dental-helpers.js';
import {textOf,wrongIndex} from './util.js';

const feedback=root=>root.locator('.feedback');
const option=(root,i)=>root.locator(`button[data-option="${i}"]`);

const choice={
 async solve({root,a}){await option(root,a.correct[0]).click();await expect(feedback(root)).not.toHaveClass(/retry/);},
 // Pytanie o opinię może uznawać wszystkie odpowiedzi — wtedy nie da się pomylić.
 async mistake({root,a}){const i=wrongIndex(a.options,a.correct);if(i<0)return [];await option(root,i).click();return textOf(feedback(root));}
};
async function setMulti(root,a,picked){
 for(let i=0;i<a.options.length;i++)await root.locator(`label[data-option="${i}"] input`).setChecked(picked.includes(i));
 await root.getByRole('button',{name:'Sprawdź wybór'}).click();
}
/** Zestaw poprawnej wielkości, ale z co najmniej jedną złą odpowiedzią. */
function wrongSet(a){
 const size=Math.max(a.min||1,Math.min(a.correct.length,a.max||a.correct.length));
 const order=[...a.options.keys()].sort((x,y)=>a.correct.includes(x)-a.correct.includes(y));
 return order.slice(0,size);
}
const multi={
 async solve({root,a}){await setMulti(root,a,a.correct||Array.from({length:a.min||1},(_,i)=>i));await expect(feedback(root)).not.toHaveClass(/retry/);},
 async mistake({root,a}){if(!a.correct||a.correct.length===a.options.length)return [];await setMulti(root,a,wrongSet(a));return textOf(feedback(root));}
};
const matching={
 async solve({root,a}){for(let i=0;i<a.rows.length;i++)await root.locator('select').nth(i).selectOption(String(a.rows[i].correct[0]));},
 async mistake({root,a}){
  const out=[];
  for(let i=0;i<a.rows.length;i++){await root.locator('select').nth(i).selectOption(String(wrongIndex(a.options,a.rows[i].correct)));out.push(await textOf(root.locator('.match-row').nth(i).locator('.feedback')));}
  return out;
 }
};
const sort={
 async solve({root,a,page}){for(const [n,f] of a.files){const file=root.getByRole('button',{name:n,exact:true});if(!await file.count())continue;await file.click();await page.getByRole('button',{name:`Przenieś wybrany plik do folderu ${a.folders[f]}`}).click();}},
 async mistake({root,a,page}){const [n,f]=a.files[0];await root.getByRole('button',{name:n,exact:true}).click();await page.getByRole('button',{name:`Przenieś wybrany plik do folderu ${a.folders[(f+1)%a.folders.length]}`}).click();return textOf(feedback(root));}
};
const scenarios={
 async solve({root,a}){for(const c of a.cases){const d=root.locator('details.scenario').filter({has:root.page().locator('summary').filter({hasText:c.title})});if(!await d.evaluate(e=>e.open))await d.locator('summary').click();await setMulti(d,c,c.correct);await expect(feedback(d)).not.toHaveClass(/retry/);}},
 async mistake({root,a}){const out=[];for(const c of a.cases){const d=root.locator('details.scenario').filter({has:root.page().locator('summary').filter({hasText:c.title})});if(!await d.evaluate(e=>e.open))await d.locator('summary').click();await setMulti(d,c,wrongSet(c));out.push(await textOf(feedback(d)));}return out;}
};
const longText='Zmieniłem jedno ustawienie, bo tekst był za mały, i sprawdziłem efekt jeszcze raz.';
const text={
 async solve({root,a}){await root.locator('input').fill(a.mode==='filename'?`Plan_wycieczki_Krakow_2026${a.extension}`:longText);await root.getByRole('button',{name:/Porównaj odpowiedź/}).click();await expect(feedback(root)).not.toHaveClass(/retry/);},
 async mistake({root}){await root.locator('input').fill('x');await root.getByRole('button',{name:/Porównaj odpowiedź/}).click();return textOf(feedback(root));}
};
async function setSequence(root,order){
 const picked=root.locator('.choice.selected');while(await picked.count())await picked.first().click();
 for(const i of order)await option(root,i).click();
 await root.getByRole('button',{name:'Sprawdź kolejność'}).click();
}
const sequence={
 async solve({root,a}){await setSequence(root,a.correct);await expect(feedback(root)).not.toHaveClass(/retry/);},
 async mistake({root,a}){await setSequence(root,[...a.correct].reverse());return textOf(feedback(root));}
};
const appNeeds={
 async solve({root,a}){await root.locator('select').selectOption(a.categories[1]);await root.getByRole('checkbox',{name:a.options[0],exact:true}).check();await root.locator(`#${a.id}-reason`).fill('Wysłanie zdjęcia w wiadomości');await root.getByRole('button',{name:'Porównaj z przykładami'}).click();}
};
const checklist={async solve({root}){for(const box of await root.getByRole('checkbox').all())await box.check();}};
const hardware={async solve({root}){await root.getByRole('button',{name:'Wybieram',exact:true}).first().click();}};
const flow={async solve({root,a}){for(let i=1;i<a.nodes.length;i++){const next=root.getByRole('button',{name:'Odkryj kolejny krok'});if(await next.count())await next.click();}await expect(root.getByRole('button',{name:'Cały schemat odkryty'})).toBeVisible();}};
const wordRubric={async solve({root,a}){for(const [i,c] of a.criteria.entries())await root.getByRole('combobox').nth(i).selectOption(String(c.points));}};
const parts=['Pamięć RAM','Procesor','Karta graficzna','Dysk SSD M.2'];
async function openParts(root){const list=root.locator('.component-list');if(!await list.evaluate(e=>e.open))await list.locator('summary').click();return list;}
const computerChallenge={
 async solve({root}){const list=await openParts(root);for(const [i,name] of parts.entries()){await list.getByRole('button',{name:new RegExp(name)}).click();if(i<3)await root.getByRole('button',{name:'Następny element'}).click();}},
 async mistake({root}){const list=await openParts(root);await list.getByRole('button',{name:'Obudowa',exact:true}).click();return textOf(root.locator('.find-feedback'));}
};
const dentalSimulator={async solve({page,a}){if(a.mode==='create'){await createDentalProject(page);await prepareDentalRecords(page);}else await performDentalQueries(page);}};

export default {choice,multi,matching,sort,scenarios,text,sequence,appNeeds,checklist,hardware,flow,wordRubric,computerChallenge,dentalSimulator};
