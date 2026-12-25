// Rozwiązania laboratorium tekstów (lekcje 53, 92, 94): tryby compare, detective i pattern.
// Ścieżka z błędem: zła odpowiedź w każdym pytaniu i zły ruch przy każdym rodzaju kroku algorytmu.
import {expect} from '@playwright/test';
import {ACTIONS,DETECTIVE,PATTERN_QUESTIONS,PATTERN_RUNS,compareQuestions,patternTrace} from '../../content/sims/textLab.js';
import {textOf} from './util.js';

const questions=mode=>({compare:compareQuestions,detective:DETECTIVE,pattern:PATTERN_QUESTIONS})[mode];
const card=(root,q)=>root.locator('.tl-q').filter({has:root.page().locator(`#tl-${q.id}-t`)});
async function reply(root,q,value){
 const box=card(root,q);
 if(q.options)await box.locator(`button[data-option="${value}"]`).click();
 else{await box.locator(`#tl-${q.id}`).fill(String(value));await box.getByRole('button',{name:'Sprawdź',exact:true}).click();}
 return box;
}
async function solveQuestion(root,q){
 if(await card(root,q).evaluate(e=>e.classList.contains('is-solved')))return;
 const box=await reply(root,q,q.options?q.correct:q.answer);
 await expect(box.locator('.tl-msg'),`${q.id}: poprawna odpowiedź nie została uznana`).toHaveClass(/is-ok/);
}
async function missQuestion(root,q){
 const box=await reply(root,q,q.options?q.options.findIndex((_,i)=>i!==q.correct):'999');
 await expect(box.locator('.tl-msg'),`${q.id}: błędna odpowiedź została uznana`).toHaveClass(/is-retry/);
 return textOf(box.locator('.tl-msg'));
}

/* ───────── pattern: uczeń wykonuje algorytm ruch po ruchu ───────── */
const runCard=(root,run)=>root.locator('.tl-card').filter({hasText:run.title});
const comparisons=async box=>Number(await box.locator('.tl-hud span',{hasText:'Porównania:'}).locator('b').innerText());
const move=(box,id)=>box.locator('.tl-actions').getByRole('button',{name:ACTIONS.find(a=>a.id===id).label}).click();
async function play(root,run,onStep){
 const box=runCard(root,run),{steps}=patternTrace(run.text,run.pattern);
 await expect(box,`${run.id}: runda jest zablokowana`).not.toHaveClass(/tl-locked/);
 if(await box.evaluate(e=>e.classList.contains('is-solved')))return;
 for(let k=await comparisons(box);k<steps.length;k++){
  if(onStep)await onStep(box,steps[k],k);
  await move(box,steps[k].action);
  await expect(box.locator('.tl-msg'),`${run.id}, krok ${k+1}: dobry ruch nie został uznany`).toHaveClass(/is-ok/);
 }
 await expect(box).toHaveClass(/is-solved/);
}
async function missSteps(root){
 const seen=new Map();
 for(const run of PATTERN_RUNS)await play(root,run,async(box,step,k)=>{
  for(const {id} of ACTIONS)if(id!==step.action&&!seen.has(`${step.action}/${id}`)){
   await move(box,id);
   await expect(box.locator('.tl-msg'),`${run.id}: zły ruch został uznany`).toHaveClass(/is-retry/);
   expect(await comparisons(box),`${run.id}: zły ruch przesunął algorytm`).toBe(k);
   const text=await textOf(box.locator('.tl-msg'));
   expect(text,'komunikat podaje właściwy ruch').not.toContain(ACTIONS.find(a=>a.id===step.action).label);
   seen.set(`${step.action}/${id}`,text);
  }
 });
 return [...seen.values()];
}

export default {textLab:{
 async solve({root,a}){
  if(a.mode==='pattern')for(const run of PATTERN_RUNS)await play(root,run);
  for(const q of questions(a.mode))await solveQuestion(root,q);
  await expect(root.locator('.tl-done')).toBeVisible();
 },
 async mistake({root,a}){
  const out=a.mode==='pattern'?await missSteps(root):[];
  for(const q of questions(a.mode))out.push(await missQuestion(root,q));
  return out;
 }
}};
