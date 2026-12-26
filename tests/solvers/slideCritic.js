// Krytyk slajdów (lekcje 75–76): wyszukiwanie błędów na slajdach i dobór układu.
import {expect} from '@playwright/test';
import {issues,layouts,layoutTasks,sets} from '../../content/sims/slideCritic.js';
import {textOf} from './util.js';

const openSlide=(root,slide)=>root.locator('.slc-tabs').getByRole('button',{name:slide.name}).click();
const issueButton=(root,id)=>root.locator('.slc-issue').filter({hasText:issues[id].label});
async function mark(root,ids){
 const left=root.locator('.slc-issue[aria-pressed="true"]');while(await left.count())await left.first().click();
 for(const id of ids)await issueButton(root,id).click();
 await root.getByRole('button',{name:'Sprawdź slajd'}).click();
}
const goal=slide=>slide.issues.length?slide.issues:['ok'];
const taskRow=(root,i)=>root.locator('.slc-tasks > li').nth(i);
const pick=(row,id)=>row.getByRole('button',{name:layouts.find(l=>l.id===id).name,exact:true}).click();
const retry=scope=>scope.locator('.slc-feedback.retry');

export default {slideCritic:{
 async solve({root,a}){
  if(a.mode==='layout'){
   for(const [i,t] of layoutTasks.entries()){await pick(taskRow(root,i),t.answer);await expect(taskRow(root,i).locator('.slc-feedback.ok')).toBeVisible();}
   return;
  }
  for(const slide of sets[a.set].slides){await openSlide(root,slide);await mark(root,goal(slide));await expect(root.locator('.slc-feedback.ok')).toBeVisible();}
 },
 // Na każdym slajdzie: raz tylko problemy, których tam nie ma, a raz niepełna odpowiedź. W układach: każdy zły układ.
 async mistake({root,a}){
  const out=[];
  if(a.mode==='layout'){
   for(const [i,t] of layoutTasks.entries())for(const l of layouts.filter(l=>l.id!==t.answer)){await pick(taskRow(root,i),l.id);out.push(await textOf(retry(taskRow(root,i))));}
   return out;
  }
  const set=sets[a.set];
  for(const slide of set.slides){
   await openSlide(root,slide);
   const attempts=[set.offer.filter(i=>i!=='ok'&&!slide.issues.includes(i))];
   if(slide.issues.length)attempts.push(['ok']);
   if(slide.issues.length>1)attempts.push(slide.issues.slice(0,1),slide.issues.slice(1));
   for(const ids of attempts){await mark(root,ids);await expect(retry(root)).toBeVisible();for(const li of await retry(root).locator('li').all())out.push(await textOf(li));}
  }
  return out;
 }
}};
