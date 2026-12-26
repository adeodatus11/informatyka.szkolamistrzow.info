// Baza gabinetu: rozwiązanie jest w base.js, tutaj ścieżka z błędami w każdym formularzu.
// Plik wczytuje się po base.js (kolejność alfabetyczna), więc jego wpis zastępuje tamten.
import {expect} from '@playwright/test';
import base from './base.js';
import {fillDentalVisit} from '../dental-helpers.js';
import {textOf} from './util.js';

const label=(root,name)=>root.getByLabel(name,{exact:true});
const button=(root,name)=>root.getByRole('button',{name,exact:true});
const message=async root=>{await expect(root.locator('.dental-message').first()).toBeVisible();return textOf(root.locator('.dental-message'));};
const fields={Pacjenci:{id_pacjenta:'integer',imie:'text',nazwisko:'text'},Wizyty:{id_wizyty:'integer',id_pacjenta:'integer',termin:'datetime',cel:'text'}};

async function table(root,name,key,types=fields[name]){
 for(const [field,type] of Object.entries(types))await label(root,`Typ ${name}.${field}`).selectOption(type);
 await label(root,`Klucz główny ${name}`).selectOption(key);
 await button(root,`Utwórz tabelę ${name}`).click();
}
async function patient(root,id,name,surname){
 await label(root,'ID pacjenta').fill(id);await label(root,'Imię').fill(name);await label(root,'Nazwisko').fill(surname);
 await button(root,'Dodaj pacjenta').click();return message(root);
}
async function visit(root,page,data){await fillDentalVisit(page,data);await button(root,'Dodaj wizytę').click();return message(root);}

async function mistakeCreate({page,root}){
 const out=[];
 // 1. Projekt: brak klucza, zły klucz, zły typ, zła relacja.
 await button(root,'Utwórz tabelę Pacjenci').click();out.push(await message(root));
 await table(root,'Pacjenci','nazwisko');out.push(await message(root));
 await table(root,'Pacjenci','id_pacjenta',{...fields.Pacjenci,imie:'integer'});out.push(await message(root));
 await table(root,'Pacjenci','id_pacjenta');
 await table(root,'Wizyty','id_pacjenta');out.push(await message(root));
 await table(root,'Wizyty','id_wizyty');
 await button(root,'Połącz tabele').click();out.push(await message(root));
 await label(root,'Klucz obcy w Wizyty').selectOption('id_wizyty');await label(root,'Wskazuje pole w Pacjenci').selectOption('id_pacjenta');
 await button(root,'Połącz tabele').click();out.push(await message(root));
 await label(root,'Klucz obcy w Wizyty').selectOption('id_pacjenta');await button(root,'Połącz tabele').click();
 // 2. Dane: literówka, powtórzone ID, wizyta bez pacjenta, pusta data, inna wizyta niż w zadaniu.
 await button(root,'2. Dane').click();
 out.push(await patient(root,'1','Ada','Testova'));
 out.push(await patient(root,'1','Jan','Przykładowy'));
 out.push(await patient(root,'dwa','Jan','Przykładowy'));
 out.push(await visit(root,page,{patient:'99'}));
 out.push(await visit(root,page,{day:''}));
 out.push(await visit(root,page,{time:'11:00'}));
 // Uczeń zaczyna od nowa: dalej działa zwykłe rozwiązanie.
 await button(root,'Zacznij bazę od nowa').click();await button(root,'Tak, wyczyść bazę').click();
 return out;
}
async function mistakeQuery({root}){
 const out=[];const search=async()=>{await button(root,'Wyszukaj').click();out.push(await message(root));};
 await button(root,'3. Wyszukiwanie').click();
 await label(root,'Filtr').selectOption('day');await search();
 await label(root,'Dzień wyszukiwania').fill('2026-09-25');await search();
 await label(root,'Dzień wyszukiwania').fill('2026-09-21');await label(root,'Kolejność').selectOption('desc');await search();
 await label(root,'Kolejność').selectOption('asc');await label(root,'Filtr').selectOption('patient');await search();
 await label(root,'Wybierz pacjenta').selectOption('2');await search();
 return out;
}
export default {dentalSimulator:{...base.dentalSimulator,mistake:ctx=>ctx.a.mode==='create'?mistakeCreate(ctx):mistakeQuery(ctx)}};
