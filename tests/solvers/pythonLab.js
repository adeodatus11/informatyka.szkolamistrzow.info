// Rozwiązania laboratorium Pythona: tryby code, parsons, trace i predict oraz pytania pod zadaniem.
// Ścieżka z błędem odtwarza słabszego ucznia: dwa nieudane sprawdzenia, wszystkie podpowiedzi,
// odsłonięte rozwiązanie wzorcowe, a potem zaliczenie zadania.
import {expect} from '@playwright/test';
import {fileURLToPath} from 'node:url';
import {loadPyodide} from 'pyodide';
import {RUNNER_PY,parsonsBlocks} from '../../content/sims/pythonLab.js';
import {textOf,wrongIndex} from './util.js';

const START=120000;
let engine=null;
/** Wynik programu z prawdziwego Pythona w Node — tym samym RUNNER_PY co w przeglądarce. */
async function output(a){
 engine??=loadPyodide({indexURL:fileURLToPath(new URL('../../node_modules/pyodide/',import.meta.url))}).then(py=>{py.runPython(RUNNER_PY);return py.globals.get('_pl_run');});
 return JSON.parse((await engine)(JSON.stringify({code:a.code??a.starter??'',stdin:a.stdin||[]}))).stdout;
}
async function ready(root){
 await expect(root.locator('.pl-locked'),'zadanie jest zablokowane mimo rozwiązania poprzednich').toHaveCount(0);
 await expect(root.locator('.pl-status.is-ready')).toBeVisible({timeout:START});
}
const verdict=root=>root.locator('.pl-code > .pl-feedback, .pl-parsons > .pl-feedback');
async function press(root,name){await root.getByRole('button',{name}).first().click();await expect(verdict(root)).toBeVisible({timeout:START});return textOf(verdict(root));}
const isDone=root=>root.evaluate(e=>e.classList.contains('is-done'));

/* ───────── code ───────── */
// Zadania, w których pierwsze uruchomienie ma się celowo skończyć błędem: dane, które uczeń wpisuje na końcu.
const finalInput={'wd-break':'200\n10'};
async function solveCode({root,a}){
 const editor=root.locator('textarea.pl-textarea');
 const tested=a.tests?.length||a.sourceChecks?.length;
 if(a.solution)await editor.fill(a.solution);
 if(finalInput[a.id])await root.locator('.pl-stdin textarea').fill(finalInput[a.id]);
 const message=await press(root,tested?/^Sprawdź \(/:/^Uruchom$/);
 await expect(verdict(root),message).toHaveClass(/is-ok/);
}
async function mistakeCode({root,a}){
 if(!a.tests?.length)return [];
 const out=[];
 for(let i=0;i<2;i++){
  await root.locator('textarea.pl-textarea').fill(`${a.starter||''}\n# próba ${i+1}\n`);
  out.push(await press(root,/^Sprawdź \(/));
  await expect(root.getByRole('button',{name:/^Sprawdź \(/})).toBeEnabled({timeout:START});
 }
 expect(await isDone(root),`${a.id}: kod startowy zalicza zadanie bez pracy ucznia`).toBe(false);
 return [...await openHints(root,a),...await revealSolution(root,a)];
}
async function openHints(root,a){
 const n=a.hints?.length||0;
 for(let i=0;i<n;i++)await root.getByRole('button',{name:new RegExp(`^Podpowiedź ${i+1} z ${n}`)}).click();
 return (await root.locator('.pl-hint-list li').allInnerTexts()).map(t=>t.replace(/\s+/g,' ').replace(/^Podpowiedź \d+: ?/,'').trim());
}
async function revealSolution(root,a){
 if(!a.solution)return [];
 // Program z błędem składni nie liczy się jako nieudana próba, więc rozwiązanie może się jeszcze nie pokazać.
 const offer=root.getByRole('button',{name:'Pokaż rozwiązanie wzorcowe'});
 if(!await offer.count())return [];
 await offer.click();await root.getByRole('button',{name:'Wstaw do edytora i sprawdź sam'}).click();
 await expect(root.locator('textarea.pl-textarea')).toHaveValue(a.solution);
 return [];
}

/* ───────── parsons ───────── */
async function addLine(root,text){await root.locator('.pl-pool').getByRole('button',{name:`Dodaj linię: ${text}`,exact:true}).first().click();}
async function solveParsons({root,a}){
 if(await isDone(root)||await root.getByRole('button',{name:'Sprawdź układankę'}).count()===0)return;
 const clear=root.getByRole('button',{name:'Wyczyść program'});if(await clear.count())await clear.click();
 for(const [i,b] of parsonsBlocks(a).filter(b=>!b.distractor).entries()){
  await addLine(root,b.text);
  const row=root.locator('.pl-program > li').nth(i);
  const now=()=>row.locator('.pl-guide').count();
  while(await now()>b.indent)await row.getByRole('button',{name:/^Zmniejsz wcięcie/}).click();
  while(await now()<b.indent)await row.getByRole('button',{name:/^Zwiększ wcięcie/}).click();
 }
 const message=await press(root,'Sprawdź układankę');
 await expect(verdict(root),message).toHaveClass(/is-ok/,{timeout:START});
}
async function mistakeParsons({root,a}){
 const out=[];
 for(const b of parsonsBlocks(a).filter(b=>!b.distractor).reverse())await addLine(root,b.text);
 for(let i=0;i<2;i++){out.push(await press(root,'Sprawdź układankę'));await expect(root.getByRole('button',{name:'Sprawdź układankę'})).toBeEnabled({timeout:START});}
 return [...out,...await openHints(root,a)];
}

/* ───────── predict ───────── */
async function predict(root,text){
 await root.locator('.pl-predict-form textarea').fill(text);
 await root.getByRole('button',{name:'Uruchom i porównaj'}).click();
 await expect(root.locator('.pl-compare')).toBeVisible({timeout:START});
}
async function solvePredict({root,a}){
 if(!await root.locator('.pl-predict-form').count())return;
 const real=await output(a);
 await predict(root,real.trim()?real:'(nic)');
}
async function mistakePredict({root}){await predict(root,'inny wynik');return [await textOf(root.locator('.pl-compare .pl-feedback'))];}

/* ───────── trace ───────── */
async function solveTrace({root}){
 const end=root.getByRole('button',{name:'Koniec',exact:true});
 await expect(root.locator('.pl-slider span')).not.toHaveText('Krok 0 / 0',{timeout:START});
 if(await end.isEnabled())await end.click();
}

/* ───────── pytania pod zadaniem ───────── */
const question=(root,i)=>root.locator('.pl-q').nth(i);
async function answer(root,q,i,value){
 const box=question(root,i);
 if(q.options)await box.locator(`button[data-option="${value}"]`).click();
 else{await box.locator('input').fill(String(value));await box.getByRole('button',{name:'Sprawdź'}).click();}
}
async function solveQuestions({root,a}){for(const [i,q] of (a.questions||[]).entries()){if(await question(root,i).evaluate(e=>e.classList.contains('is-ok')))continue;await answer(root,q,i,q.options?q.correct[0]:q.answer);await expect(question(root,i),`${a.id}: klucz pytania ${i+1} nie jest przyjmowany`).toHaveClass(/is-ok/);}}
async function mistakeQuestions({root,a}){const out=[];for(const [i,q] of (a.questions||[]).entries()){await answer(root,q,i,q.options?wrongIndex(q.options,q.correct):'zzz');out.push(await textOf(question(root,i).locator('.pl-feedback')));}return out;}

const solveMain={code:solveCode,parsons:solveParsons,predict:solvePredict,trace:solveTrace};
const mistakeMain={code:mistakeCode,parsons:mistakeParsons,predict:mistakePredict,trace:async()=>[]};
export default {pythonLab:{
 async solve(ctx){await ready(ctx.root);await solveMain[ctx.a.mode](ctx);await solveQuestions(ctx);},
 async mistake(ctx){await ready(ctx.root);return [...await mistakeMain[ctx.a.mode](ctx),...await mistakeQuestions(ctx)];}
}};
