// Automatyczny uczeń dla components/sims/hexLab.jsx (tryby: nibble, escape, color).
import {expect} from '@playwright/test';
import {textOf} from './util.js';
import {nibbleTasks,byteToBits,powerFields,colorLock,macLock,asciiLock,escapeLocks,colorRound,colorToHex,decToHex,COLOR_ROUNDS} from '../../content/sims/hexLab.js';

const messages=async locator=>(await locator.allInnerTexts()).map(t=>t.replace(/\s+/g,' ').trim());

/* ── Konwerter czwórek ── */
const nibbleItem=(root,i)=>root.locator('.hexlab-tasks > li').nth(i);
async function setByte(root,value){
 for(const [i,bit] of byteToBits(value).entries()){const b=root.locator('.hexlab-bit').nth(i);if((await b.getAttribute('aria-pressed')==='true')!==!!bit)await b.click();}
}
async function answerNibble(root,i,value){
 const item=nibbleItem(root,i);
 if(nibbleTasks[i].kind==='bits')await setByte(root,value);else await item.locator('input').fill(String(value));
 await item.getByRole('button',{name:'Sprawdź'}).click();
 return item;
}
const nibble={
 async solve({root}){for(const [i,t] of nibbleTasks.entries()){if(await nibbleItem(root,i).evaluate(e=>e.classList.contains('is-solved')))continue;const item=await answerNibble(root,i,t.kind==='bits'?t.target:t.answer);await expect(item).toHaveClass(/is-solved/);}},
 // Typowe pomyłki: zła prawa czwórka, wynik dziesiętny zamiast hex, waga 10 zamiast 16.
 async mistake({root}){
  const wrong={set:0xA6,read:'60',ff:'1515',dec:'35'},out=[];
  for(const [i,t] of nibbleTasks.entries()){const item=await answerNibble(root,i,wrong[t.id]);out.push(await textOf(item.locator('.hexlab-msg.is-retry')));}
  return out;
 }
};

/* ── Ucieczka z serwerowni ── */
const start=root=>root.getByRole('button',{name:/Start — zegar rusza/});
const tryOpen=root=>root.getByRole('button',{name:'Spróbuj otworzyć'}).click();
const fillLock={
 async power(root,v){for(const [i,x] of v.entries())await root.locator('.hexlab-power input').nth(i).fill(x);},
 async color(root,{rgb,darkest}){for(const [i,x] of rgb.entries())await root.locator('.hexlab-rgb input').nth(i).fill(x);await root.getByRole('button',{name:colorLock.darkest.options[darkest]}).click();},
 async mac(root,{maker,bits}){await root.getByRole('button',{name:macLock.ouis[maker].maker,exact:true}).click();await root.getByRole('button',{name:macLock.bits.options[bits],exact:true}).click();},
 async ascii(root,v){await root.getByLabel('Hasło').fill(v);}
};
const t=colorLock.target;
const good={power:powerFields.map(f=>f.answer),color:{rgb:[t.r,t.g,t.b].map(n=>decToHex(n,2)),darkest:colorLock.darkest.correct},mac:{maker:macLock.maker,bits:macLock.bits.correct},ascii:asciiLock.answer};
// Zgubione zero, zapis dziesiętny, pomylony kanał i skrót #FB0, złe pary MAC, literówka w haśle.
const bad={power:['C','255','E'],color:{rgb:['FF','13','00'],darkest:0},mac:{maker:0,bits:0},ascii:'WOLMOSC'};
async function openLock(root,id){
 await fillLock[id](root,good[id]);await tryOpen(root);
 await expect(root.locator('.hexlab-msg')).toHaveClass(/is-ok/);
 if(id!==escapeLocks.at(-1).id)await root.getByRole('button',{name:'Następna kłódka'}).click();
}
const escape={
 async solve({root}){
  if(await start(root).count())await start(root).click();
  for(const [i,l] of escapeLocks.entries()){const tab=root.locator('.hexlab-locks button').nth(i);if((await tab.getAttribute('class')).includes('is-solved'))continue;await tab.click();await openLock(root,l.id);}
  await expect(root.locator('.hexlab-win')).toBeVisible();
 },
 // Każda kłódka: najpierw trzy błędne próby (podpowiedź ma się wzmacniać), potem poprawne otwarcie.
 async mistake({root}){
  const out=[];await start(root).click();
  for(const l of escapeLocks){
   for(let n=0;n<3;n++){await fillLock[l.id](root,bad[l.id]);await tryOpen(root);out.push(await textOf(root.locator('.hexlab-msg.is-retry')));if(l.id==='power')out.push(...await messages(root.locator('.hexlab-power .hexlab-bad')));}
   await openLock(root,l.id);
  }
  return out;
 }
};

/* ── Gra „Trafisz kolor?” ── */
async function shoot(root,code){await root.getByLabel('Twój kod koloru').fill(code);await root.getByRole('button',{name:'Strzelam'}).click();}
const color={
 async solve({root}){
  const again=root.getByRole('button',{name:/Zagraj jeszcze raz/});let game=0;
  if(await again.count()){await again.click();game=1;}
  for(let r=0;r<COLOR_ROUNDS;r++)await shoot(root,colorToHex(colorRound(game,r)));
  await expect(root.getByText('Koniec gry: 10/10 pkt')).toBeVisible();
 },
 async mistake({root}){
  const out=[];await shoot(root,'czerwony');out.push(await textOf(root.locator('.hexlab-bad')));
  await root.getByRole('button',{name:'Podpowiedź'}).click();out.push(await textOf(root.locator('.hexlab-game p[role="status"]').last()));
  for(let r=0;r<COLOR_ROUNDS;r++){const c=colorRound(0,r);await shoot(root,colorToHex({r:255-c.r,g:255-c.g,b:255-c.b}));out.push(await textOf(root.locator('.hexlab-result p')));}
  return out;
 }
};
const modes={nibble,escape,color};
export default {hexLab:{solve:ctx=>(modes[ctx.a.mode]||nibble).solve(ctx),mistake:ctx=>(modes[ctx.a.mode]||nibble).mistake(ctx)}};
