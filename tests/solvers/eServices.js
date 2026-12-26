import {expect} from '@playwright/test';
import {modules,phishing,profile} from '../../content/sims/eServices.js';
import {textOf} from './util.js';

const shown=root=>root.locator('.es-feedback.retry').first();
const situation=(root,i)=>root.locator('.es-dots-nav button').nth(i).click();
async function login(root,wrong){
 if(await root.locator('.es-chip.ok').count())return;
 const method=root.getByRole('button',{name:'Login i hasło'});
 if(await method.count()){await method.click();await root.getByRole('button',{name:'Dalej'}).click();}
 const code=(await root.locator('.es-code').innerText()).trim();
 await root.getByLabel('Kod z SMS-a (6 cyfr)').fill(wrong?'000000':code);
 await root.getByRole('button',{name:'Potwierdź',exact:true}).click();
}
/** Wypełnia bieżący krok modułu; ok=false wpisuje typową pomyłkę. */
async function step(root,s,ok){
 const task=root.locator('.es-task');
 await expect(task).toContainText(s.title);
 if(s.kind==='choice')for(const i of ok?[s.correct]:s.options.map((_,n)=>n).filter(n=>n!==s.correct))await task.locator(`button[data-option="${i}"]`).click();
 if(s.kind==='code'||s.kind==='number'){await task.locator('input').fill(ok?String(s.answer).replace('.',','):'99');await task.getByRole('button',{name:'Sprawdź'}).click();}
 if(s.kind==='pharmacy'){await root.getByLabel('PESEL pacjenta',{exact:true}).fill(profile.pesel);await root.getByLabel('Kod recepty (4 cyfry)',{exact:true}).fill(ok?modules[0].steps[0].answer:'7315');await root.getByRole('button',{name:'Zrealizuj receptę'}).click();}
 if(s.kind==='referral'){await root.getByLabel('Kod e-skierowania (4 cyfry)',{exact:true}).fill(ok?s.answer:'4827');if(ok)await root.getByRole('radio').first().check();await root.getByRole('button',{name:'Zapisz się'}).click();}
 if(s.kind==='toggle'){if(ok)await root.getByRole('checkbox',{name:/Ulga dla młodych/}).check();await root.getByRole('button',{name:'Przelicz'}).click();}
}
async function openModule(root,mod){
 const all=root.getByRole('button',{name:'Wszystkie moduły'});if(await all.count())await all.click();
 await root.locator('.es-module-grid').getByRole('button',{name:new RegExp(mod.title)}).click();
}
export default {eServices:{
 async solve({a,root}){
  if(a.mode==='expert'){
   for(const mod of modules){
    await openModule(root,mod);
    if(!await root.locator('.es-expert').count())for(const s of mod.steps)await step(root,s,true);
    await expect(root.locator('.es-expert')).toBeVisible();
    await root.getByRole('button',{name:'Wróć do wyboru modułów'}).click();
   }
   return;
  }
  await login(root,false);
  for(const [i,p] of phishing.entries()){
   await situation(root,i);
   await root.getByRole('button',{name:p.safe?'Bezpieczna':'Phishing (pułapka)'}).click();
   await root.locator(`.es-fieldset button[data-option="${p.action}"]`).click();
  }
  await expect(root.locator('.es-final')).toBeVisible();
 },
 async mistake({a,root}){
  const texts=[];
  if(a.mode==='expert'){
   for(const mod of modules){
    await openModule(root,mod);
    for(const s of mod.steps){await step(root,s,false);texts.push(await textOf(shown(root)));await step(root,s,true);}
   }
   return texts;
  }
  await login(root,true);texts.push(await textOf(shown(root)));
  await login(root,false);
  for(const [i,p] of phishing.entries()){
   await situation(root,i);
   await root.getByRole('button',{name:p.safe?'Phishing (pułapka)':'Bezpieczna'}).click();
   texts.push(await textOf(shown(root)));
   await root.getByRole('button',{name:p.safe?'Bezpieczna':'Phishing (pułapka)'}).click();
   for(const n of [0,1,2].filter(n=>n!==p.action)){await root.locator(`.es-fieldset button[data-option="${n}"]`).click();texts.push(await textOf(root.locator('.es-fieldset .es-feedback.retry')));}
  }
  return texts;
 }
}};
