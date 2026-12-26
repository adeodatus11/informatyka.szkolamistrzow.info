import {expect} from '@playwright/test';
import {docs,search,PAGE_SIZE,demoExamples,missionsForLevels} from '../../content/sims/searchLab.js';
import {textOf,wrongIndex} from './util.js';

const nav=(root,i)=>root.locator('.sl-missions button').nth(i).click();
async function query(root,q){await root.getByRole('searchbox').fill(q);await root.getByRole('button',{name:'Szukaj',exact:true}).click();}
async function open(root,id){await root.locator('.sl-result h4').getByRole('button',{name:docs.find(d=>d.id===id).title,exact:true}).first().click();}
const choose=root=>root.getByRole('button',{name:/wybieram/}).click();
const back=root=>root.getByRole('button',{name:'Wróć do wyników'}).click();
const gapIndex=demoExamples.findIndex(e=>e.gap);
export default {searchLab:{
 async solve({a,root}){
  if(a.mode==='demo'){
   for(const [i,e] of demoExamples.entries())if(e.steps){
    await nav(root,i);
    while(await root.getByRole('button',{name:/Następny krok/}).count())await root.getByRole('button',{name:/Następny krok/}).click();
   }
   await nav(root,gapIndex);
   const gap=demoExamples[gapIndex].gap;
   await root.locator(`.sl-gap-options button[data-option="${gap.correct}"]`).click();
   await expect(root.locator('.sl-feedback.ok')).toBeVisible();
   return;
  }
  for(const [i,m] of missionsForLevels(a.levels).entries()){
   await nav(root,i);
   await query(root,m.operatorHint);
   const target=search(m.operatorHint).organic.slice(0,PAGE_SIZE).find(d=>m.targetIds.includes(d.id));
   expect(target,`Przykładowe zapytanie misji ${m.id} nie pokazuje dobrej strony`).toBeTruthy();
   await open(root,target.id);await choose(root);
   if(m.check)await root.locator(`.sl-check button[data-option="${m.check.correct}"]`).click();
   await back(root);
   await expect(root.locator('.sl-feedback.ok').filter({hasText:'zaliczona'}).first()).toBeVisible();
  }
 },
 async mistake({a,root}){
  if(a.mode==='demo'){
   await nav(root,gapIndex);
   const gap=demoExamples[gapIndex].gap;
   await root.locator(`.sl-gap-options button[data-option="${wrongIndex(gap.options,[gap.correct])}"]`).click();
   return textOf(root.locator('.sl-check .sl-feedback'));
  }
  const shown=[];
  for(const [i,m] of missionsForLevels(a.levels).entries()){
   await nav(root,i);
   const weak=m.title.includes('Boss A')?'instrukcja voltino':m.prompt.split(' ').slice(-6).join(' ');
   await query(root,weak);
   const wrong=search(weak).organic.slice(0,PAGE_SIZE).find(d=>!m.targetIds.includes(d.id));
   if(wrong){await open(root,wrong.id);await choose(root);shown.push(await textOf(root.locator('.sl-preview .sl-feedback')));await back(root);}
   if(!m.check)continue;
   await query(root,m.operatorHint);
   await open(root,m.targetIds[0]);await choose(root);
   await root.locator(`.sl-check button[data-option="${wrongIndex(m.check.options,[m.check.correct])}"]`).click();
   shown.push(await textOf(root.locator('.sl-check .sl-feedback')));
   await back(root);
  }
  return shown;
 }
}};
