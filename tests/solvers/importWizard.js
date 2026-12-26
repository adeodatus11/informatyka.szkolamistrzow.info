// Kreator importu (lekcje 10 i 26): pokaz z dwiema lukami, samodzielny import i poprawianie pliku.
// Każdy krok jest warunkowy, więc solve działa z dowolnego miejsca kreatora, także po błędzie.
import {expect} from '@playwright/test';
import * as W from '../../content/sims/importWizard.js';
import {textOf} from './util.js';

const button=(root,name)=>root.getByRole('button',{name,exact:true});
const next=root=>button(root,'Dalej >').click();
const seen=async root=>{await expect(root.locator('.iw-feedback')).toBeVisible();return textOf(root.locator('.iw-feedback'));};
const visible=locator=>locator.isVisible();
const source=root=>root.getByRole('radio',{name:/^Dołącz kopię rekordów/});
const format=root=>root.getByRole('radio',{name:/^Rozdzielany/});
const delimiter=(root,name)=>root.getByRole('radio',{name,exact:true});

async function open(root,kind='Plik tekstowy'){await button(root,'Nowe źródło danych ▾').click();await root.getByRole('menuitem',{name:kind,exact:true}).click();}
async function append(root,table){await source(root).check();await root.getByLabel('Tabela, do której dołączyć rekordy').selectOption(table);await button(root,'OK').click();}
async function advanced(root,{names=true,order='DMR',mark='.'}={}){
 await button(root,'Zaawansowane…').click();
 if(names)for(const [i,h] of W.zapisyHeader.entries()){
  if(W.zapisyTargets[i])await root.getByLabel(`Nazwa pola dla kolumny ${h}`,{exact:true}).selectOption(W.zapisyTargets[i]);
  else await root.getByLabel(`Pomiń kolumnę ${h}`,{exact:true}).check();
 }
 await root.getByLabel('Kolejność dat:').selectOption(order);await root.getByLabel('Ogranicznik daty:').fill(mark);
 await button(root,'OK').click();
}
async function closeBox(root){const box=root.getByRole('alertdialog');if(await visible(box))await box.getByRole('button',{name:'OK'}).click();}

async function wizard(root,demo){
 if(await button(root,'Nowe źródło danych ▾').isEnabled()&&!await visible(root.getByText('Raport z importu')))await open(root);
 if(await visible(source(root)))await append(root,demo?'Lekarze':'Pacjenci');
 if(await visible(format(root))){if(!demo)await format(root).check();await next(root);}
 if(await visible(delimiter(root,'Średnik'))){
  await delimiter(root,'Średnik').check();
  if(!demo){await root.getByLabel('Pierwszy wiersz zawiera nazwy pól').check();await root.getByLabel('Kwalifikator tekstu:').selectOption('"');}
  await next(root);
 }
 if(!demo)await advanced(root);
 await button(root,'Zakończ').click();await closeBox(root);
 await button(root,'Zamknij').or(button(root,'Zapisz import')).click();
}
async function wizardMistakes(root,demo){
 const out=[],show=async()=>out.push(await seen(root));
 await open(root,'Excel');await show();
 await open(root);
 await button(root,'OK').click();await show();
 await root.getByRole('radio',{name:/^Połącz ze źródłem danych/}).check();await button(root,'OK').click();await show();
 await append(root,demo?'Pacjenci':'Lekarze');await show();
 await append(root,demo?'Lekarze':'Pacjenci');
 if(!demo){await root.getByRole('radio',{name:/^Stała szerokość/}).check();await next(root);await show();await format(root).check();}
 await next(root);
 await delimiter(root,'Przecinek').check();await next(root);await show();
 if(demo)return out;
 await delimiter(root,'Średnik').check();
 await root.getByLabel('Kwalifikator tekstu:').selectOption('none');await next(root);await show();
 await root.getByLabel('Kwalifikator tekstu:').selectOption('"');
 await root.getByLabel('Pierwszy wiersz zawiera nazwy pól').uncheck();await next(root);await show();
 await root.getByLabel('Pierwszy wiersz zawiera nazwy pól').check();await next(root);
 await button(root,'Zakończ').click();await show();await closeBox(root);
 await advanced(root,{order:'MDR',mark:'.'});await button(root,'Zakończ').click();await show();await closeBox(root);
 await button(root,'Usuń zaimportowane rekordy i popraw ustawienia').click();await show();
 return out;
}

const cell=(root,row,col)=>root.getByLabel(`Wiersz ${row}, ${W.zapisyHeader[col]}`,{exact:true});
const again=root=>button(root,'Zapisane importy → Import-zapisy_formularz').click();
const remove=(root,n)=>root.getByRole('row').filter({has:root.page().getByLabel(`Wiersz ${n}, ${W.zapisyHeader[0]}`,{exact:true})}).getByRole('button',{name:'Usuń wiersz'}).click();
const reset=root=>button(root,'Przywróć oryginalny plik').click();
// field w notatce liczy też id_pacjenta, którego nie ma w pliku.
const edits=W.receptionNote.filter(n=>n.value),extraRows=W.receptionNote.filter(n=>!n.value).map(n=>n.row);
async function fix(root){
 await reset(root);
 for(const n of edits)await cell(root,n.row,n.field-1).fill(n.value);
 for(const n of extraRows)await remove(root,n);
 await again(root);await expect(root.locator('.iw-feedback')).not.toHaveClass(/retry/);
}
async function fixMistakes(root){
 const out=[],show=async()=>{await again(root);out.push(await seen(root));};
 await show();
 await remove(root,4);await show(); // usunięty poprawny pacjent zamiast poprawienia daty
 await reset(root);await cell(root,4,3).fill('2009-02-28');for(const n of extraRows)await remove(root,n);await show();
 await cell(root,4,3).fill('27.02.2009');await cell(root,5,4).fill('721400106');await cell(root,7,5).fill('emilia@example.com');await show();
 return out;
}

export default {importWizard:{
 solve:({root,a})=>a.mode==='fix'?fix(root):wizard(root,a.mode==='demo'),
 mistake:({root,a})=>a.mode==='fix'?fixMistakes(root):wizardMistakes(root,a.mode==='demo')
}};
