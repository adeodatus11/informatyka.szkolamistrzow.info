// Korespondencja seryjna (lekcje 12 i 27): pokaz reguły oraz projekty A i B wykonane w szablonie jak przez ucznia.
import {expect} from '@playwright/test';
import * as M from '../../content/sims/mailMerge.js';
import {textOf} from './util.js';

const button=(root,name)=>root.getByRole('button',{name,exact:true});
const dialog=(root,name)=>root.getByRole('group',{name,exact:true});
const ok=d=>d.getByRole('button',{name:'OK',exact:true}).click();
const template=root=>root.getByLabel('Treść dokumentu głównego (szablon)');
const menu=async(root,name,item,role='menuitem')=>{await button(root,`${name} ▾`).click();await root.getByRole(role,{name:item}).click();};
const projects={
 projectA:{type:/Wiadomości e-mail$/,file:/^Stomatolog\.accdb/,table:'Przypomnienia_jutro',filter:['email','notempty'],who:'plec',starter:M.starterA,
  fields:{'[imię]':'imie','[nazwisko]':'nazwisko','[data]':'termin \\@ "dd.MM.yyyy"','[godzina]':'termin \\@ "HH:mm"','[lekarz]':'lekarz'},texts:{}},
 projectB:{type:/Listy$/,file:/^firmy_praktyki\.xlsx/,table:'Arkusz1$',filter:['branza','eq','informatyka'],who:'plec_osoby',starter:M.starterB,
  fields:{'[osoba kontaktowa]':'osoba_kontaktowa','[nazwa firmy]':'nazwa','[miasto]':'miasto','[data wysłania]':'data_wyslania \\@ "dd.MM.yyyy"'},
  texts:{'[Twoje imię i nazwisko]':'Jan Kowal','[napisz, co umiesz: np. konfiguracji komputerów, obsłudze klienta]':'konfiguracji komputerów'}}
};

/** Zaznacza myszką pierwsze takie miejsce w szablonie (keyup przekazuje zaznaczenie do symulatora). */
async function select(root,text){
 const box=template(root);
 const found=await box.evaluate((el,t)=>{const i=el.value.indexOf(t);if(i<0)return false;el.focus();el.setSelectionRange(i,i+t.length);return true;},text);
 if(found)await box.press('Shift');
 return found;
}
async function rule(root,field,letter='K'){
 await menu(root,'Reguły','Jeżeli…To…Inaczej…');
 const d=dialog(root,'Wstawianie pola programu Word: IF');
 await d.getByLabel('Nazwa pola').selectOption(field);await d.getByLabel('Porównaj z').fill(letter);
 await d.getByLabel('Wstaw ten tekst:',{exact:true}).fill('Szanowna Pani');await d.getByLabel('W przeciwnym razie wstaw ten tekst:').fill('Szanowny Panie');await ok(d);
}
async function data(root,p,type=p.type){
 await menu(root,'Rozpocznij korespondencję seryjną',type,'menuitemradio');
 await menu(root,'Wybierz adresatów','Użyj istniejącej listy…');
 await root.getByRole('button',{name:p.file}).click();
 const d=dialog(root,'Wybieranie tabeli');await d.getByRole('radio',{name:p.table}).check();await ok(d);
}
async function filter(root,[field,op,value]){
 await button(root,'Edytuj listę adresatów').click();await button(root,'Filtruj…').click();
 const d=dialog(root,'Filtruj i sortuj');
 await d.getByLabel('Pole').first().selectOption(field);await d.getByLabel('Porównanie').first().selectOption(op);
 if(value)await d.getByLabel('Porównaj z').first().fill(value);
 await ok(d);await ok(dialog(root,'Adresaci korespondencji seryjnej'));
}
async function fillTemplate(root,p){
 if(!await template(root).isVisible())await button(root,'Podgląd wyników').click();
 await template(root).fill(p.starter);
 for(const [place,field] of Object.entries(p.fields))while(await select(root,place))await menu(root,'Wstaw pole scalania',field.includes('@')?field:new RegExp(`^${field}$`));
 for(const [place,text] of Object.entries(p.texts))while(await select(root,place))await template(root).pressSequentially(text);
 if(await select(root,'[powitanie]'))await rule(root,p.who);
}
async function merge(root,email){
 await menu(root,'Zakończ i scal',email?'Wyślij wiadomości e-mail…':'Edytuj poszczególne dokumenty…');
 await ok(dialog(root,email?'Scalanie do wiadomości e-mail':'Scal do nowego dokumentu'));
}
const badPoints=root=>root.locator('.mm-criteria li.is-bad small').allInnerTexts();

async function demoRecords(root){
 const preview=button(root,'Podgląd wyników');if(await preview.getAttribute('aria-pressed')!=='true')await preview.click();
 for(let i=0;i<2&&!await root.locator('button[data-option]').count();i++)await button(root,'Następny rekord').click();
}
const demo={
 async solve({root}){await demoRecords(root);await root.locator('button[data-option="1"]').click();await expect(root.locator('.mm-demo-q .feedback')).not.toHaveClass(/retry/);},
 async mistake({root}){await demoRecords(root);await root.locator('button[data-option="0"]').click();return textOf(root.locator('.mm-demo-q .feedback'));}
};
const project={
 async solve({root,a}){
  const p=projects[a.mode];await data(root,p);await filter(root,p.filter);await fillTemplate(root,p);
  await button(root,'Podgląd wyników').click();await button(root,'Następny rekord').click();await button(root,'Podgląd wyników').click();
  await merge(root,a.mode==='projectA');await expect(root.locator('.mm-criteria li.is-ok')).toHaveCount(6);
 },
 async mistake({root,a}){
  const p=projects[a.mode],out=[],show=async()=>{await merge(root,false);out.push(...await badPoints(root));};
  await menu(root,'Wybierz adresatów','Wpisz nową listę…');out.push(await textOf(root.locator('[role=status] .feedback')));
  // Zła tabela i nietknięty szablon.
  await data(root,a.mode==='projectA'?{...p,table:'Wizyty_z_pacjentami'}:{...p,file:/^Stomatolog\.accdb/,table:'Pacjenci'},/Listy$/);await show();
  // Dobra lista bez filtra, zlepione pola, data bez formatu i zła litera w regule.
  await data(root,p,/Listy$/);
  const [one,two]=a.mode==='projectA'?['imie','nazwisko']:['nazwa','miasto'],date=a.mode==='projectA'?'termin':'data_wyslania';
  await template(root).fill('');await rule(root,p.who,'k');
  for(const f of [one,two,date])await menu(root,'Wstaw pole scalania',f===date?new RegExp(`^${f} .*bez formatu`):new RegExp(`^${f}$`));
  await show();
  await template(root).fill('«nieznane» Dzień dobry');await show();
  return out;
 }
};
export default {mailMerge:{
 solve:ctx=>(ctx.a.mode==='demo'?demo:project).solve(ctx),
 mistake:ctx=>(ctx.a.mode==='demo'?demo:project).mistake(ctx)
}};
