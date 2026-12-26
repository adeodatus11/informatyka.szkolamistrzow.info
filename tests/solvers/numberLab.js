// Rozwiązania symulatora numberLab: liczby pierwsze, rozkład, Euklides, NWW i działania na ułamkach.
import {expect} from '@playwright/test';
import {textOf,wrongIndex} from './util.js';
import {modeTasks} from '../../content/sims/numberLab.js';

/** Typowa zła odpowiedź na krok: inna liczba, inny ułamek albo inna opcja. */
const wrongInput=step=>step.kind==='num'?String(step.answer+1):step.kind==='frac'?[String(step.answer[0]+1),String(step.answer[1]+2)]:wrongIndex(step.options,[step.answer]);
const rightInput=step=>step.kind==='num'?String(step.answer):step.kind==='frac'?step.answer.map(String):step.answer;

async function answer(root,step,input){
 const form=root.locator('.nl-step-form');
 await expect(form).toContainText(step.prompt.replace(/\s+/g,' ').trim());
 if(step.kind==='choice'||step.kind==='yesno'){await form.locator(`button[data-option="${input}"]`).click();return;}
 if(step.kind==='frac'){await form.locator('input').nth(0).fill(input[0]);await form.locator('input').nth(1).fill(input[1]);}
 else await form.locator('input').fill(input);
 await form.getByRole('button',{name:'Sprawdź'}).click();
}
/** Przechodzi wszystkie zadania trybu. Z `wrong` najpierw myli się w każdym kroku i zbiera komunikaty. */
async function run(root,mode,wrong=false){
 const shown=[];
 for(const [n,task] of modeTasks(mode).entries()){
  await root.locator('.nl-tabs button').nth(n).click();
  if(await root.locator('.nl-done').count())continue;
  for(const step of task.steps){
   if(wrong){
    await answer(root,step,wrongInput(step));
    await expect(root.locator('.nl-fb.is-retry')).toBeVisible();
    shown.push(await textOf(root.locator('.nl-fb.is-retry')));
   }
   await answer(root,step,rightInput(step));
   await expect(root.locator('.nl-fb.is-ok')).toBeVisible();
  }
  await expect(root.locator('.nl-done')).toBeVisible();
 }
 return shown;
}

export default {numberLab:{
 async solve({root,a}){await run(root,a.mode);},
 async mistake({root,a}){return run(root,a.mode,true);}
}};
