// Projektant bazy (lekcja 24): układa wzorcowy projekt zlecenia, a potem sprawdza relacje w części „Wypróbuj”.
import {expect} from '@playwright/test';
import * as S from '../../content/sims/schemaDesigner.js';

const button=(root,name)=>root.getByRole('button',{name,exact:true});
const check=root=>button(root,'Sprawdź projekt').click();
const points=async root=>(await root.locator('.sd-groupsum li.is-bad p').allInnerTexts()).map(t=>t.trim()).filter(t=>!/^W tej grupie jest jeszcze/.test(t));

async function addTable(root,name){await button(root,'Utwórz tabelę').click();await root.getByRole('group',{name:'Nazwa nowej tabeli'}).getByRole('button',{name,exact:true}).click();}
async function addField(root,table,field){
 const chip=root.locator('.sd-chip').filter({hasText:new RegExp(`^${field}( ✓)?$`)});
 if(await chip.getAttribute('aria-pressed')!=='true')await chip.click();
 await button(root,`+ Wstaw „${field}” do ${table}`).click();
}
async function addRelation(root,{table,field,ref}){
 await root.getByLabel('Klucz obcy (strona ∞)').selectOption(`${table}.${field}`);
 await root.getByLabel('wskazuje tabelę (strona 1)').selectOption(ref);await button(root,'Utwórz relację').click();
}
/** Usuwa dotychczasowe tabele i układa podany projekt. */
async function build(root,design){
 const trash=root.getByRole('button',{name:/^Usuń tabelę /});while(await trash.count())await trash.first().click();
 for(const t of design.tables){
  await addTable(root,t.name);
  for(const f of t.fields){
   await addField(root,t.name,f.name);
   await root.getByLabel(`Typ danych: ${t.name}.${f.name}`,{exact:true}).selectOption(f.type);
   if(f.pk)await button(root,`Klucz główny: ${t.name}.${f.name}`).click();
  }
 }
 for(const r of design.rels)await addRelation(root,r);
}
async function tryout(root,o){
 const key=o.fks[0],table=key.table,def=o.tables.find(t=>t.name===table),sheet=root.locator('.sd-tsheet').filter({has:root.page().getByRole('region',{name:`Arkusz danych ${table}`,exact:true})});
 const insert=async number=>{
  for(const [f,type] of Object.entries(def.fields)){const box=sheet.getByLabel(`${table}: ${f}`,{exact:true});if(type==='bool')await box.check();else await box.fill(type==='date'?'2026-10-01':['num','money'].includes(type)?'10':'próba');}
  for(const k of o.fks.filter(k=>k.table===table))await sheet.getByLabel(`${table}: ${k.field}`,{exact:true}).fill(k===key?number:'1');
  await sheet.getByRole('button',{name:'Zapisz'}).click();
 };
 await insert('99');await expect(root.locator('.sd-msgbox')).toContainText('wymagany jest rekord pokrewny');
 await insert('1');await insert('1');await expect(root.locator('.sd-okchip')).toBeVisible();
}

export default {schemaDesigner:{
 async solve({root,a}){
  const o=S.orderById(a.mode);
  await build(root,S.solutionDesign(o));await check(root);await expect(root.locator('.sd-report')).toHaveClass(/is-perfect/);
  await tryout(root,o);
 },
 async mistake({root,a}){
  const o=S.orderById(a.mode),out=[],show=async()=>{await check(root);out.push(...await points(root));};
  await show(); // pusty projekt
  // Wszystko w jednej tabeli z pułapką.
  await addTable(root,o.distractors[0]);for(const f of Object.keys(o.tables[0].fields))await addField(root,o.distractors[0],f);await show();
  // Relacja bez klucza głównego, zły klucz, złe typy i zbędne pole.
  const right=S.solutionDesign(o),key=o.fks[0];
  await build(root,{tables:right.tables.map(t=>({...t,fields:t.fields.map(f=>({...f,pk:false,type:f.type==='text'?'num':'text'}))})),rels:[]});
  await addRelation(root,key);out.push((await root.locator('.sd-relmsg').innerText()).trim());
  const last=right.tables.at(-1).name,child=right.tables.find(t=>t.name===key.table);
  await addField(root,last,Object.keys(o.traps)[0]);
  await button(root,`Klucz główny: ${child.name}.${key.field}`).click();
  await addRelation(root,{...key,field:child.fields[0].name});out.push((await root.locator('.sd-relmsg').innerText()).trim());
  await root.getByLabel(`Typ danych: ${child.name}.${key.field}`,{exact:true}).selectOption('auto');
  await show();
  return out;
 }
}};
