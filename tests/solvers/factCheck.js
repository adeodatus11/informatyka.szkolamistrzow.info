import {expect} from '@playwright/test';
import {cases,verdicts,siftSteps} from '../../content/sims/factCheck.js';
import {textOf} from './util.js';

const field=(root,n)=>root.locator('.fc-verdict').nth(n);
async function openCase(root,i){
 await root.locator('.fc-tabs button').nth(i).click();
 const tools=root.locator('.fc-tool button');
 for(let t=0;t<4;t++)await tools.nth(t).click();
}
async function sift(root,order){
 const clear=root.getByRole('button',{name:'Wyczyść'});
 if(await clear.count())await clear.click();
 for(const i of order)await root.locator(`button[data-option="${i}"]`).click();
 await root.getByRole('button',{name:'Sprawdź kolejność'}).click();
}
export default {factCheck:{
 async solve({a,root}){
  if(a.mode==='sift'){await sift(root,siftSteps.map((_,i)=>i));await expect(root.locator('.fc-feedback.ok')).toBeVisible();return;}
  for(const [i,c] of cases.entries()){
   await openCase(root,i);
   const verdict=field(root,0).locator(`.fc-v-${c.answer}`);
   if(await field(root,1).count()===0)await verdict.click();
   await expect(field(root,0).locator('.fc-feedback.ok')).toBeVisible();
   await field(root,1).locator(`button[data-option="${c.evidence.findIndex(e=>e.ok)}"]`).click();
   await expect(root.locator('.fc-action')).toBeVisible();
  }
 },
 async mistake({a,root}){
  if(a.mode==='sift'){await sift(root,[3,2,1,0]);return textOf(root.locator('.fc-feedback'));}
  const shown=[];
  for(const [i,c] of cases.entries()){
   await openCase(root,i);
   for(const v of verdicts.filter(v=>v.id!==c.answer)){await field(root,0).locator(`.fc-v-${v.id}`).click();shown.push(await textOf(field(root,0).locator('.fc-feedback')));}
   await field(root,0).locator(`.fc-v-${c.answer}`).click();
   for(const [n,e] of c.evidence.entries())if(!e.ok){await field(root,1).locator(`button[data-option="${n}"]`).click();shown.push(await textOf(field(root,1).locator('.fc-feedback')));}
  }
  return shown;
 }
}};
