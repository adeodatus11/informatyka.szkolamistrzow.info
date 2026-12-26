// Rozwiązania laboratorium sieci (lekcja 58): adresy, pakiety, wiersz poleceń (tryb przykładowy) i paszport.
import {expect} from '@playwright/test';
import {natQuiz,classifyItems,classifyOptions,packetQuizzes,missingQuiz,sample} from '../../content/sims/netLab.js';
import {textOf} from './util.js';

const kindName=Object.fromEntries(classifyOptions);
const quiz=(root,q)=>root.locator('.nlab-quiz').filter({hasText:q.question});
const answer=(root,q,i)=>quiz(root,q).locator(`button[data-option="${i}"]`).click();
/** Zaznacza błędną odpowiedź w quizie i zwraca podpowiedź. */
async function wrongAnswer(root,q){await answer(root,q,q.options.findIndex((_,i)=>i!==q.correct));return textOf(quiz(root,q).locator('.nlab-msg'));}
async function classify(root,kindOf){
 for(const it of classifyItems)await root.getByRole('group',{name:`Adres ${it.ip}`,exact:true}).getByRole('button',{name:kindName[kindOf(it)],exact:true}).click();
 await root.getByRole('button',{name:'Sprawdź adresy'}).click();
}
async function clickIfShown(root,name){const b=root.getByRole('button',{name,exact:true});if(await b.count())await b.click();}

/* Wiersz poleceń: pole, „Sprawdź” w tym samym wierszu i komunikat pod nim. */
async function field(root,id,value){
 await root.locator(id).fill(value);
 const row=root.locator('.nlab-row').filter({has:root.page().locator(id)});await row.getByRole('button',{name:'Sprawdź',exact:true}).click();
 const msg=row.locator('xpath=following-sibling::*[1][contains(@class,"nlab-msg")]');await expect(msg).toBeVisible();
 return textOf(msg);
}
const readings=[['#nl-ipv4',sample.ipv4],['#nl-gw',sample.gateway],['#nl-ping',String(sample.pingAvg)],['#nl-hops',String(sample.hops)]];
const useSample=root=>root.getByRole('button',{name:/CMD zablokowane/}).click();

const modes={
 address:{
  async solve(root){await answer(root,natQuiz,natQuiz.correct);await classify(root,it=>it.kind);},
  async mistake(root){
   const out=[await wrongAnswer(root,natQuiz)];
   await root.getByRole('button',{name:'Sprawdź adresy'}).click();
   out.push(await textOf(root.locator('.nlab-classify .nlab-msg')));
   await classify(root,it=>it.kind==='private'?'public':'private');
   const bad=root.locator('.nlab-classify li.is-bad small');await expect(bad).toHaveCount(classifyItems.length);
   return [...out,...await bad.allInnerTexts(),await textOf(root.locator('.nlab-classify .nlab-msg'))];
  }
 },
 packets:{
  async solve(root){
   await clickIfShown(root,'Wyślij zdjęcie');
   await answer(root,packetQuizzes.order,packetQuizzes.order.correct);
   await answer(root,missingQuiz,missingQuiz.correct);
   await clickIfShown(root,'Wyślij drugie zdjęcie');
   await answer(root,packetQuizzes.reroute,packetQuizzes.reroute.correct);
   await answer(root,packetQuizzes.game,packetQuizzes.game.correct);
  },
  async mistake(root){
   await clickIfShown(root,'Wyślij zdjęcie');
   const out=[await wrongAnswer(root,packetQuizzes.order),await wrongAnswer(root,missingQuiz)];
   await answer(root,missingQuiz,missingQuiz.correct);
   await clickIfShown(root,'Wyślij drugie zdjęcie');
   out.push(await wrongAnswer(root,packetQuizzes.reroute));
   await answer(root,packetQuizzes.reroute,packetQuizzes.reroute.correct);
   return [...out,await wrongAnswer(root,packetQuizzes.game)];
  }
 },
 cmd:{
  async solve(root){await useSample(root);for(const [id,v] of readings)await field(root,id,v);},
  async mistake(root){
   // Pomiar na własnym komputerze: maska, IPv6, cudza sieć, adres z https://, TTL zamiast czasu, sama brama i limit 30.
   const out=[];
   for(const v of ['255.255.255.0','fe80::1','192.168.1'])out.push(await field(root,'#nl-ipv4',v));
   out.push(await field(root,'#nl-gw','192.168.0.1'));
   await field(root,'#nl-ipv4','192.168.0.15');
   out.push(await field(root,'#nl-gw','10.0.0.1'),await field(root,'#nl-ping','25'));
   for(const [target,ms] of [['https://nazwa-strony.pl','25'],['nazwa-strony.pl','szybko'],['nazwa-strony.pl','<1']]){await root.locator('#nl-target').fill(target);out.push(await field(root,'#nl-ping',ms));}
   for(const v of ['dużo','1','30'])out.push(await field(root,'#nl-hops',v));
   // Tryb przykładowy: odczyt z sąsiedniej linii.
   await useSample(root);
   for(const v of ['255.255.255.0',sample.gateway,'192.168.10.75'])out.push(await field(root,'#nl-ipv4',v));
   await field(root,'#nl-ipv4',sample.ipv4);
   out.push(await field(root,'#nl-gw',sample.ipv4));
   for(const v of ['32',String(sample.ttl),String(sample.pingMin),'40'])out.push(await field(root,'#nl-ping',v));
   for(const v of ['30','7','5'])out.push(await field(root,'#nl-hops',v));
   return out;
  }
 },
 passport:{
  async solve(root){await root.locator('#nl-concl').fill('Najpierw zrobię ping do bramy, bo tak sprawdzę domowe Wi-Fi.');await expect(root.getByText('Paszport gotowy.')).toBeVisible();},
  async mistake(root){await root.locator('#nl-concl').fill('ping');return [await textOf(root.locator('.nlab-panel > p[role="status"]'))];}
 }
};
export default {netLab:{
 solve:({a,root})=>modes[a.mode].solve(root),
 mistake:({a,root})=>modes[a.mode].mistake(root)
}};
