// Rozwiązania symulatora cipherLab: Cezar, GA-DE-RY-PO-LU-KI, własny szyfrogram z zagadką, analiza częstości.
import {expect} from '@playwright/test';
import {textOf} from './util.js';
import {caesarTasks,caesarExpected,gaderyTasks,soloPuzzles,caesarDecrypt,CRACK_PASSWORD,crackFreq} from '../../content/sims/cipherLab.js';

const tasksOf={caesar:caesarTasks,gaderypoluki:gaderyTasks};
const answerOf=t=>caesarExpected(t)||t.plain;
const wrongText=s=>(s[0].toUpperCase()==='X'?'Y':'X')+s.slice(1);
const taskBox=(root,i)=>root.locator('.cl-task').nth(i);
async function type(box,text){await box.locator('.cl-input').fill(text);await box.getByRole('button',{name:'Sprawdź',exact:true}).click();}
async function solveTask(root,t,i){
 const box=taskBox(root,i);
 if(/is-solved/.test(await box.getAttribute('class')))return;
 if(t.kind==='choice')await box.locator(`button[data-option="${t.correct}"]`).click();else await type(box,answerOf(t));
 await expect(box).toHaveClass(/is-solved/);
}
const openTab=(root,name)=>root.getByRole('tab',{name}).click();

export default {cipherLab:{
 async solve({root,a}){
  if(tasksOf[a.mode]){for(const [i,t] of tasksOf[a.mode].entries())await solveTask(root,t,i);return;}
  if(a.mode==='duel'){
   await openTab(root,/Twój szyfrogram/);
   await root.locator('.cl-textarea').fill('Spotkajmy się w piątek o trzeciej');
   await root.getByRole('button',{name:/Zatwierdź własny szyfrogram/}).click();
   await openTab(root,/Samodzielna zagadka/);
   await root.locator('.cl-input-wide').fill(soloPuzzles[0].plain);
   await root.getByRole('button',{name:'Sprawdź',exact:true}).click();
   await expect(root.locator('.cl-msg.is-ok')).toBeVisible();
   return;
  }
  await root.locator('.cl-final .cl-input').fill(CRACK_PASSWORD);
  await root.getByRole('button',{name:'Sprawdź hasło'}).click();
  await expect(root.locator('.cl-done')).toBeVisible();
 },
 async mistake({root,a}){
  const out=[];
  if(tasksOf[a.mode]){
   for(const [i,t] of tasksOf[a.mode].entries()){
    const box=taskBox(root,i),msg=()=>textOf(box.locator('.cl-msg.is-retry'));
    if(t.kind==='choice'){await box.locator(`button[data-option="${t.correct?0:1}"]`).click();out.push(await msg());}
    else{
     await type(box,wrongText(answerOf(t)));out.push(await msg());
     await type(box,answerOf(t).slice(0,3));out.push(await msg());
    }
    await solveTask(root,t,i); // kolejne zadania maszyny odblokowują się po pierwszym
   }
   return out;
  }
  if(a.mode==='duel'){
   await openTab(root,/Twój szyfrogram/);
   await root.locator('.cl-textarea').fill('Hej');out.push(await textOf(root.locator('.cl-badc')));
   await openTab(root,/Samodzielna zagadka/);
   const p=soloPuzzles[0];
   for(const text of [p.plain.slice(0,5),caesarDecrypt(p.cipher,p.key+1),wrongText(p.plain)]){
    await root.locator('.cl-input-wide').fill(text);
    await root.getByRole('button',{name:'Sprawdź',exact:true}).click();
    out.push(await textOf(root.locator('.cl-msg.is-retry')));
   }
   return out;
  }
  // Ta sama litera przypisana dwa razy, a potem złe hasło.
  for(const f of crackFreq.slice(0,2))await root.locator(`#cl-sel-${f.letter}`).selectOption('A');
  out.push(await textOf(root.locator('.cl-msg.is-retry')));
  await root.getByRole('button',{name:'Wyczyść przypisania'}).click();
  await root.locator('.cl-final .cl-input').fill('ENIGMA');
  await root.getByRole('button',{name:'Sprawdź hasło'}).click();
  out.push(await textOf(root.locator('.cl-final .cl-msg.is-retry')));
  return out;
 }
}};
