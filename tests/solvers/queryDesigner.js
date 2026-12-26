// Projektant kwerend (lekcje 11, 25, 26, 45): buduje w siatce rozwiązania zleceń z content/sims/queryDesigner.js.
import {expect} from '@playwright/test';
import * as Q from '../../content/sims/queryDesigner.js';
import {textOf} from './util.js';

const button=(root,name)=>root.getByRole('button',{name,exact:true});
const cell=(root,row,i)=>root.getByLabel(new RegExp(`^${row}, kolumna ${i+1}( |$)`));
const feedback=root=>root.locator('[role=status] .feedback');
const levelTasks=a=>Q.levelTasks(a.level,Q.dataset(a.dataset));
const check=root=>button(root,'Sprawdź zlecenie').click();

async function choose(root,a,task){
 await root.getByRole('group',{name:Q.dataset(a.dataset).labels.tasks,exact:true}).getByRole('button').filter({hasText:task.title}).click();
}
/** Czyści projekt i układa w siatce podaną kwerendę. */
async function build(root,q){
 const trash=root.getByRole('button',{name:/^Usuń tabelę .+ z projektu$/});
 while(await trash.count())await trash.first().click();
 const dialog=root.getByRole('group',{name:'Pokazywanie tabeli'});
 if(!await dialog.isVisible())await button(root,'Pokaż tabelę').click();
 for(const t of q.tables)await dialog.getByRole('checkbox',{name:t}).check();
 await button(root,'Dodaj wybrane tabele').click();
 const sums=root.getByRole('button',{name:/Sumy$/});
 if((await sums.getAttribute('aria-pressed')==='true')!==!!q.totals)await sums.click();
 for(const [i,c] of q.cols.entries()){
  await button(root,`Dodaj pole ${c.field} do siatki`).click();
  if(q.totals)await cell(root,'Podsumowanie',i).selectOption(c.total);
  if(c.sort)await cell(root,'Sortuj',i).selectOption(c.sort);
  await cell(root,'Pokaż',i).setChecked(c.show);
  for(const [r,text] of c.crit.entries())if(text)await cell(root,['Kryteria','lub','lub \\(drugi wiersz\\)'][r],i).fill(text);
 }
}

export default {queryDesigner:{
 async solve({root,a}){
  for(const task of levelTasks(a)){
   await choose(root,a,task);await build(root,task.solution);
   await button(root,'Uruchom').or(root.getByRole('button',{name:/Uruchom$/})).first().click();
   if(task.param){const ask=root.getByRole('form',{name:'Wprowadzanie wartości parametru'});await ask.getByRole('textbox').fill(task.param);await ask.getByRole('button',{name:'OK'}).click();}
   await expect(root.getByText(/^Rekordy: [1-9]/)).toBeVisible();
   await check(root);await expect(feedback(root)).not.toHaveClass(/retry/);
  }
 },
 // Typowe pomyłki w każdym zleceniu: ukryta kolumna, brak warunku, urwany cudzysłów, odwrotna kolejność, zła funkcja.
 async mistake({root,a}){
  const out=[],show=async()=>{await check(root);out.push(await textOf(feedback(root)));};
  for(const task of levelTasks(a)){
   const q=task.solution,at=f=>q.cols.findIndex(f);
   await choose(root,a,task);await check(root);out.push(await textOf(feedback(root)));
   await build(root,q);
   await cell(root,'Pokaż',0).uncheck();await show();await cell(root,'Pokaż',0).check();
   const i=at(c=>c.crit[0]);
   if(i>=0){
    const right=q.cols[i].crit[0],box=cell(root,'Kryteria',i);
    await box.fill('');await show();await show();
    await box.fill('"abc');await root.getByRole('button',{name:/Uruchom$/}).click();out.push(await textOf(root.locator('.qd-msgbox .qd-mbody')));
    const other=at(c=>c.show&&c.field!==q.cols[i].field);
    if(!task.param&&other>=0){await box.fill('');await cell(root,'Kryteria',other).fill(right);await show();await cell(root,'Kryteria',other).fill('');}
    await box.fill(right);
   }
   const s=at(c=>c.sort);
   if(s>=0){await cell(root,'Sortuj',s).selectOption('desc');await show();await cell(root,'Sortuj',s).selectOption('');await show();}
   const f=at(c=>q.totals&&!['group','where'].includes(c.total));
   if(f>=0){await cell(root,'Podsumowanie',f).selectOption('max');await show();await button(root,`Dodaj pole ${q.cols[f].field} do siatki`).click();await show();}
  }
  return out;
 }
}};
