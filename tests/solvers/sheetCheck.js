// Automatyczny uczeń dla components/sims/sheetCheck.jsx (wyniki przepisywane z Excela i zadania „predict”).
import {expect} from '@playwright/test';
import {textOf} from './util.js';
import {answerText,evaluate,formatNumber} from '../../content/sims/sheetCheck.js';

const list=v=>v===undefined?[]:Array.isArray(v)?v:[v];
const item=(root,i)=>root.locator('.sc-tasks > li').nth(i);
const isClosed=li=>li.evaluate(e=>e.classList.contains('is-solved')||e.classList.contains('is-revealed'));
// Liczbę wpisujemy tak jak uczeń w polskim Excelu: z przecinkiem.
const typed=v=>typeof v==='number'?formatNumber(v):String(v);
async function answer(li,text){await li.locator('.sc-answer input').fill(text);await li.getByRole('button',{name:'Sprawdź'}).click();}
/** Po jednej próbce każdej pułapki; zadanie bez pułapek dostaje odpowiedź, która na pewno jest zła. */
function wrongSamples(task){
 const traps=(task.traps||[]).map(t=>list(t.value??t.formula??t.text)[0]).filter(v=>v!==undefined).map(typed);
 return traps.length?traps:[task.kind==='formula'?'=1+1':task.kind==='text'?'nie wiem':'987654'];
}
export default {sheetCheck:{
 async solve({root,a}){
  for(const [i,task] of a.tasks.entries()){
   const li=item(root,i);if(await isClosed(li))continue;
   await answer(li,task.kind==='formula'||task.kind==='text'?answerText(task):typed(task.answer));
   await expect(li).toHaveClass(/is-solved/);
  }
 },
 // Każda pułapka z lekcji ma dać własny komunikat; po drugim błędzie pojawia się „Pokaż rozwiązanie”.
 async mistake({root,a}){
  const out=[];
  for(const [i,task] of a.tasks.entries()){
   const li=item(root,i),samples=wrongSamples(task);if(samples.length<2)samples.push(samples[0]);
   for(const s of samples){
    if(evaluate(task,s).kind==='ok')throw new Error(`${a.id}/${task.id}: błędna odpowiedź „${s}” została uznana za dobrą`);
    await answer(li,s);const msg=li.locator('.sc-msg');await expect(msg).toHaveClass(/is-retry/);out.push(`${task.id} „${s}”: ${await textOf(msg)}`);
   }
   await expect(li.getByRole('button',{name:/Pokaż rozwiązanie/})).toBeVisible();
  }
  return out;
 }
}};
