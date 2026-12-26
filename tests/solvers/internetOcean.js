import {expect} from '@playwright/test';
import {minuteStats,feedPosts} from '../../content/sims/internetOcean.js';
import {textOf} from './util.js';

const reveal=root=>root.locator('.io-reveal');
export default {internetOcean:{
 async solve({a,root}){
  if(a.mode==='bubble'){
   for(let i=0;i<feedPosts.length;i++)await root.getByRole('button',{name:i%2?'Lubię to':'Przewiń dalej'}).click();
   await expect(root.locator('.io-chart')).toHaveCount(2);
   return;
  }
  for(const [i,s] of minuteStats.entries()){
   await root.locator('.io-dots button').nth(i).click();
   if(!await reveal(root).count())await root.getByRole('button',{name:s.options[s.correct],exact:true}).click();
   await expect(reveal(root)).toBeVisible();
  }
  await expect(root.locator('.io-final')).toBeVisible();
 },
 // Szacowanie jest jednorazowe: po pomyłce widać prawdziwą wartość, a dalej gra się normalnie.
 async mistake({a,root}){
  if(a.mode==='bubble')return [];
  const shown=[];
  for(const pick of [0,3]){
   await root.locator('.io-dots button').nth(pick===0?0:1).click();
   const s=minuteStats[pick===0?0:1],wrong=pick===0?0:1;
   await root.getByRole('button',{name:s.options[wrong],exact:true}).click();
   shown.push(await textOf(reveal(root)));
  }
  return shown;
 }
}};
