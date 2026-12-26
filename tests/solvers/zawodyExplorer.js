import {expect} from '@playwright/test';
import {problemTasks,cellName,PK,FK,relEnds,JULIA,LENA,NEW_SWIMMER} from '../../content/sims/zawodyExplorer.js';
import {winner} from '../../content/sims/zawody-data.js';
import {textOf} from './util.js';

const comma=n=>n.toFixed(2).replace('.',',');
const task=(root,k)=>root.locator('.zx-tasks button').nth(k).click();
const passed=async(root,k)=>/is-ok/.test(await root.locator('.zx-tasks button').nth(k).getAttribute('class')||'');
const status=root=>textOf(root.locator('.zx-status'));

/* arkusz */
async function pickCells(root,ids){
 const clear=root.getByRole('button',{name:'Wyczyść'});
 if(await clear.isEnabled())await clear.click();
 for(const id of ids)await root.getByRole('button',{name:new RegExp(`^${cellName(id)}: `)}).click();
 await root.getByRole('button',{name:'Sprawdź zaznaczenie'}).click();
}
/* relacje */
const field=(root,key)=>root.locator('.zx-tbox').getByRole('button',{name:new RegExp(`^${key.replace('.','\\.')}(,| |$)`)});
async function setFields(root,all,wanted){for(const key of all)if((await field(root,key).getAttribute('aria-pressed')==='true')!==wanted.includes(key))await field(root,key).click();}
const checkBtn=root=>root.locator('.zx-actions .btn').click();
const ALL=[...PK,...FK,'Zawodnicy.nazwisko','Wyniki.czas'];
const endBtn=(root,e)=>root.locator('.zx-conn').nth(e.line==='zw'?0:1).locator('.zx-end').nth(e.id.endsWith('a')?0:1);
async function setEnds(root,want){for(const e of relEnds)for(let n=0;n<3&&(await textOf(endBtn(root,e)))!==want(e);n++)await endBtn(root,e).click();}
async function pickSwimmer(root,id){
 await root.locator('.zx-dtabs').getByRole('button',{name:/^Zawodnicy/}).click();
 await root.getByRole('button',{name:`Zaznacz rekord Zawodnicy ${id}`,exact:true}).click();
}
/* tablica */
async function formResult(root,{id_zawodnika,id_konkurencji,czas}){
 const f=root.getByRole('form',{name:'Formularz: Nowy wynik'}).or(root.locator('form[aria-labelledby="zx-f1"]')).first();
 await f.locator('select').nth(0).selectOption(String(id_zawodnika));
 await f.locator('select').nth(1).selectOption(String(id_konkurencji));
 await f.getByLabel('Czas (s)').fill(czas);
 await f.getByRole('button',{name:'Zapisz rekord'}).click();
}
async function rawResult(root,{id,id_konkurencji,czas}){
 const f=root.locator('form[aria-labelledby="zx-f2"]');
 await f.getByLabel('id_zawodnika').fill(String(id));await f.getByLabel('id_konkurencji').fill(String(id_konkurencji));await f.getByLabel('czas',{exact:true}).fill(czas);
 await f.getByRole('button',{name:'Zapisz rekord'}).click();
}
async function editClass(root,id,klasa){
 await root.getByRole('button',{name:'Popraw rekord'}).click();
 const f=root.locator('.zx-form').nth(2);
 await f.locator('select').first().selectOption(String(id));await f.getByLabel('Klasa').fill(klasa);await f.getByRole('button',{name:'Zapisz zmianę'}).click();
}
async function closeBox(root){const ok=root.getByRole('button',{name:'OK',exact:true});if(await ok.count())await ok.click();}
const boardDone=async(root,k)=>/is-ok/.test(await root.locator('.zx-btasks > li').nth(k).getAttribute('class')||'');

const solve={
 async problem(root){
  for(const [k,t] of problemTasks.entries()){if(await passed(root,k))continue;await task(root,k);await pickCells(root,t.answer);}
  await expect(root.locator('.zx-diagnosis')).toBeVisible();
 },
 async explore(root){
  if(!await passed(root,0)){await task(root,0);await setFields(root,ALL,PK);await checkBtn(root);}
  if(!await passed(root,1)){await task(root,1);await setFields(root,ALL,FK);await checkBtn(root);}
  if(!await passed(root,2)){await task(root,2);await setEnds(root,e=>e.correct);await checkBtn(root);}
  if(!await passed(root,3)){await task(root,3);await pickSwimmer(root,winner(1).id_zawodnika);await checkBtn(root);}
  await expect(root.locator('.zx-tasks button.is-ok')).toHaveCount(4);
 },
 async board(root){
  if(!await boardDone(root,0))await formResult(root,{...JULIA,czas:comma(JULIA.czas)});
  if(!await boardDone(root,1))await editClass(root,LENA.id_zawodnika,LENA.klasa);
  if(!await boardDone(root,2)){
   const n=NEW_SWIMMER;
   await rawResult(root,{id:31,id_konkurencji:n.id_konkurencji,czas:comma(n.czas)});await closeBox(root);
   await root.getByRole('button',{name:'Nowy rekord'}).click();
   const f=root.locator('.zx-form').nth(2);
   await f.getByLabel('Imię').fill(n.imie);await f.getByLabel('Nazwisko').fill(n.nazwisko);await f.getByLabel('Płeć').selectOption(n.plec);await f.getByLabel('Klasa').fill(n.klasa);await f.getByLabel('Rocznik').fill(String(n.rocznik));
   await f.getByRole('button',{name:'Dodaj zawodnika'}).click();
   await rawResult(root,{id:31,id_konkurencji:n.id_konkurencji,czas:comma(n.czas)});
  }
  await expect(root.locator('.zx-diagnosis.is-ok')).toBeVisible();
 }
};
const mistake={
 async problem(root){
  const shown=[];
  for(const [k,t] of problemTasks.entries()){await task(root,k);await pickCells(root,t.answer.slice(0,1));shown.push(await status(root));await pickCells(root,[...t.answer,'0:0']);shown.push(await status(root));}
  return shown;
 },
 async explore(root){
  const shown=[];
  await task(root,0);for(const s of [['Wyniki.id_zawodnika'],['Zawodnicy.nazwisko'],PK.slice(0,1)]){await setFields(root,ALL,s);await checkBtn(root);shown.push(await status(root));}
  await task(root,1);for(const s of [[PK[0]],['Wyniki.czas'],FK.slice(0,1)]){await setFields(root,ALL,s);await checkBtn(root);shown.push(await status(root));}
  await task(root,2);for(const flip of ['zw-a','zw-b','wk-a','wk-b']){await setEnds(root,e=>e.id===flip?(e.correct==='1'?'∞':'1'):e.correct);await checkBtn(root);shown.push(await status(root));}
  await task(root,3);for(const id of [10,16,12]){await pickSwimmer(root,id);await checkBtn(root);shown.push(await status(root));}
  return shown;
 },
 async board(root){
  const shown=[];
  await formResult(root,{...JULIA,czas:'38,41 s'});shown.push(await status(root));await closeBox(root);
  await formResult(root,{...JULIA,czas:'38,14'});shown.push(await status(root));
  await root.getByRole('button',{name:/^Usuń rekord Wyniki/}).first().click();
  await editClass(root,LENA.id_zawodnika,'1C');shown.push(await status(root));
  return shown;
 }
};
export default {zawodyExplorer:{solve:({root,a})=>solve[a.mode](root),mistake:({root,a})=>mistake[a.mode](root)}};
