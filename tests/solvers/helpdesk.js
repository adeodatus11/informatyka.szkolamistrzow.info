import {expect} from '@playwright/test';
import {tickets} from '../../content/sims/helpdesk.js';
import {textOf} from './util.js';

const stepBox=(root,n)=>root.locator('.hd-step').nth(n);
const pick=(box,i)=>box.locator(`button[data-option="${i}"]`).click();
const openTicket=(root,k)=>root.locator('.hd-queue button').nth(k).click();
async function ask(root,t,indexes){
 const box=stepBox(root,0);
 if(await box.locator('.hd-answers').count())return;
 for(const i of indexes)await pick(box,i);
 await box.getByRole('button',{name:'Zadaj pytania'}).click();
}
export default {helpdesk:{
 async solve({root}){
  for(const [k,t] of tickets.entries()){
   await openTicket(root,k);
   await ask(root,t,t.questions.map((q,i)=>q.key?i:-1).filter(i=>i>=0));
   if(!await stepBox(root,2).locator('.hd-options').count()){
    await pick(stepBox(root,1),t.solutions.findIndex(s=>s.ok));
    await stepBox(root,1).getByRole('button',{name:'Zatwierdź diagnozę'}).click();
   }
   await pick(stepBox(root,2),t.replies.findIndex(r=>r.ok));
   await expect(root.locator('.hd-closed')).toBeVisible();
  }
  await expect(root.locator('.hd-final')).toBeVisible();
 },
 async mistake({root}){
  const shown=[];
  for(const [k,t] of tickets.entries()){
   await openTicket(root,k);
   await ask(root,t,t.questions.map((q,i)=>q.key?-1:i).filter(i=>i>=0));
   shown.push(await textOf(stepBox(root,0).locator('.hd-msg')));
   for(const [i,s] of t.solutions.entries())if(!s.ok){await pick(stepBox(root,1),i);await stepBox(root,1).getByRole('button',{name:'Zatwierdź diagnozę'}).click();shown.push(await textOf(stepBox(root,1).locator('.hd-msg')));}
   await pick(stepBox(root,1),t.solutions.findIndex(s=>s.ok));await stepBox(root,1).getByRole('button',{name:'Zatwierdź diagnozę'}).click();
   for(const [i,r] of t.replies.entries())if(!r.ok){await pick(stepBox(root,2),i);shown.push(await textOf(stepBox(root,2).locator('.hd-msg')));}
  }
  return shown;
 }
}};
