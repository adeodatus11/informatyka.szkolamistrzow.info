// Rozwiązania symulatora sortLab: karty (2 rundy), bąbelkowe, wstawianie, wyścig, pseudokod.
import {expect} from '@playwright/test';
import {textOf,wrongIndex} from './util.js';
import {MANUAL_ROUNDS,CARD_IDS,bubbleQuestions,insertionQuestions,raceQuestions,PSEUDO_STEPS} from '../../content/sims/sortLab.js';

const questionsOf={bubble:bubbleQuestions,insertion:insertionQuestions,race:raceQuestions};
const card=(root,i)=>root.locator('.sl-card').nth(i);
/** Zaznacza dokładnie dwie karty: na pozycjach i oraz j. */
async function pick(root,i,j){
 for(let k=0;k<CARD_IDS.length;k++)if(![i,j].includes(k)&&await card(root,k).getAttribute('aria-pressed')==='true')await card(root,k).click();
 for(const k of [i,j])if(await card(root,k).getAttribute('aria-pressed')!=='true')await card(root,k).click();
}
const press=(root,name)=>root.getByRole('button',{name}).click();
const tab=(root,n)=>root.getByRole('tab',{name:new RegExp(`Runda ${n}`)});
async function solveOpen(root){
 await tab(root,1).click();
 if(await root.locator('.sl-verdict').count())return;
 await press(root,'Od nowa');
 const v=[...MANUAL_ROUNDS[0].values];
 for(let end=v.length-1;end>0;end--)for(let i=0;i<end;i++)if(v[i]>v[i+1]){await pick(root,i,i+1);await press(root,'Zamień sąsiednie');[v[i],v[i+1]]=[v[i+1],v[i]];}
 await expect(root.locator('.sl-verdict')).toBeVisible();
}
/** Runda z zakrytymi kartami: wstawianie na podstawie tego, co pokazuje waga. */
async function solveBlind(root){
 await tab(root,2).click();
 if(await root.locator('.sl-verdict').count())return;
 await press(root,'Od nowa');
 for(let i=1;i<CARD_IDS.length;i++)for(let j=i;j>0;j--){
  await pick(root,j-1,j);await press(root,'Porównaj');
  if(!/cięższa/.test(await textOf(root.locator('.sl-flash.is-cmp'))))break;
  await press(root,'Zamień sąsiednie');
 }
 await press(root,'Gotowe — sprawdź');
 await expect(root.locator('.sl-verdict')).toBeVisible();
}
async function answer(root,q,n,i){await root.locator('.sl-qs > li').nth(n).locator(`button[data-option="${i}"]`).click();}
async function order(root,steps){
 const clear=root.getByRole('button',{name:'Wyczyść'});if(await clear.count())await clear.click();
 for(const s of steps)await root.locator(`button[data-option="${PSEUDO_STEPS.indexOf(s)}"]`).click();
 await press(root,'Sprawdź kolejność');
}

export default {sortLab:{
 async solve({root,a}){
  if(a.mode==='manual'){await solveOpen(root);await solveBlind(root);return;}
  if(a.mode==='pseudocode'){await order(root,PSEUDO_STEPS);await expect(root.locator('.sl-msg.is-ok')).toBeVisible();return;}
  for(const [n,q] of questionsOf[a.mode].entries()){await answer(root,q,n,q.correct);await expect(root.locator('.sl-qs > li').nth(n).locator('.sl-msg.is-ok')).toBeVisible();}
 },
 async mistake({root,a}){
  if(a.mode==='manual'){
   const out=[];
   await tab(root,1).click();await pick(root,0,3);out.push(await textOf(root.locator('p[aria-live="polite"]')));
   await solveOpen(root);await tab(root,2).click();
   await press(root,'Gotowe — sprawdź');out.push(await textOf(root.locator('.sl-flash.is-bad')));
   await pick(root,0,1);await press(root,'Porównaj'); // 55 i 12: karty stoją odwrotnie
   await press(root,'Gotowe — sprawdź');out.push(await textOf(root.locator('.sl-flash.is-bad')));
   return out;
  }
  if(a.mode==='pseudocode'){await order(root,[...PSEUDO_STEPS].reverse());return textOf(root.locator('.sl-msg.is-retry'));}
  const out=[];
  for(const [n,q] of questionsOf[a.mode].entries()){await answer(root,q,n,wrongIndex(q.options,[q.correct]));out.push(await textOf(root.locator('.sl-qs > li').nth(n).locator('.sl-msg.is-retry')));}
  return out;
 }
}};
