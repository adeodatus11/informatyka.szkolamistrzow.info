// Rozwiązania lekcji 59: miernik hasła, audyt urządzeń Kuby i plan pięciu rzeczy.
import {expect} from '@playwright/test';
import {samples,STRONGEST,kanonQuiz,devices,rows,fineRows,planItems,PLAN_SIZE} from '../../content/sims/securityCheck.js';
import {textOf} from './util.js';

const PHRASE='Trombon-kaktus-wiadro-tango';
const quiz=(root,text)=>root.locator('.sec-quiz').filter({hasText:text});
const strongest=root=>quiz(root,'Które hasło jest najmocniejsze?'),kanon=root=>quiz(root,kanonQuiz.question);
const answer=(q,i)=>q.locator(`button[data-option="${i}"]`).click();
async function wrongAnswer(q,i){await answer(q,i);return textOf(q.locator('.sec-msg'));}
async function phrase(root,text){
 await root.locator('#sec-pw').fill(text);await root.getByRole('button',{name:'Zatwierdź frazę'}).click();
 const msg=root.locator('.sec-task').first().locator('.sec-msg');await expect(msg).toBeVisible();return textOf(msg);
}
const openTab=(root,d)=>root.getByRole('group',{name:'Urządzenia i konta Kuby'}).getByRole('button',{name:d.name}).click();
const rowBox=(root,row)=>root.locator('.sec-row').filter({has:root.page().locator(`input[name="sec-${row.id}"]`)});
const choose=(root,row,i)=>rowBox(root,row).locator(`label[data-option="${i}"]`).click();

const modes={
 password:{
  async solve(root){
   await answer(strongest(root),STRONGEST);
   expect(await phrase(root,PHRASE)).toContain('Cel osiągnięty');
   await answer(kanon(root),kanonQuiz.correct);
  },
  async mistake(root){
   const out=[];
   for(let i=0;i<samples.length;i++)if(i!==STRONGEST)out.push(await wrongAnswer(strongest(root),i));
   for(const p of [samples[STRONGEST],'rower-kubek','Kuba2009Kuba2009Kuba'])out.push(await phrase(root,p));
   out.push(await wrongAnswer(kanon(root),kanonQuiz.options.findIndex((_,i)=>i!==kanonQuiz.correct)));
   return out;
  }
 },
 audit:{
  async solve(root){for(const d of devices){await openTab(root,d);for(const row of rows.filter(r=>r.device===d.id))await choose(root,row,row.options.findIndex(o=>o.verdict==='best'));}},
  // Uczeń sprawdza po kolei każdą złą opcję i czyta komentarz pod ustawieniem.
  async mistake(root){
   const out=[];
   for(const d of devices){
    await openTab(root,d);
    for(const row of [...rows,...fineRows].filter(r=>r.device===d.id)){
     for(let i=1;i<row.options.length;i++)if(!['best','ok'].includes(row.options[i].verdict)){await choose(root,row,i);out.push(await textOf(rowBox(root,row).locator('.sec-verdict')));}
     await choose(root,row,0);
    }
   }
   return out;
  }
 },
 plan:{
  async solve(root){
   for(const it of planItems.slice(0,PLAN_SIZE)){const b=root.getByRole('group',{name:it.text,exact:true}).getByRole('button',{name:'Dziś'});if(await b.getAttribute('aria-pressed')!=='true')await b.click();}
   await expect(root.locator('.sec-plan-card')).toBeVisible();
  },
  async mistake(root){
   for(const it of planItems.slice(0,PLAN_SIZE+1))await root.getByRole('group',{name:it.text,exact:true}).getByRole('button',{name:'Dziś'}).click();
   return [await textOf(root.locator('.sec-msg'))];
  }
 }
};
export default {securityCheck:{
 solve:({a,root})=>modes[a.mode].solve(root),
 mistake:({a,root})=>modes[a.mode].mistake(root)
}};
