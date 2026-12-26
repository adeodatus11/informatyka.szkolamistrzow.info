import {expect} from '@playwright/test';
import {netNodes,incidents} from '../../content/sims/schoolNetwork.js';
import {textOf} from './util.js';

const node=(root,id)=>root.locator('.snet-node').filter({has:root.page().getByText(netNodes[id].name,{exact:true})});
async function openIncident(root,k){
 await root.getByRole('button',{name:/^Awarie/}).click();
 await root.locator('.snet-steps button').nth(k).click();
}
/** Zostawia zaznaczone dokładnie te elementy. */
async function select(root,ids){
 for(const id of Object.keys(netNodes)){
  const b=node(root,id);
  if((await b.getAttribute('aria-pressed')==='true')!==ids.includes(id))await b.click();
 }
}
const check=root=>root.getByRole('button',{name:'Sprawdź',exact:true}).click();
export default {schoolNetwork:{
 async solve({root}){
  for(const [k,i] of incidents.entries()){
   await openIncident(root,k);await select(root,i.correct);await check(root);
   await expect(root.locator('.snet-msg.is-ok')).toBeVisible();
  }
  await expect(root.locator('.snet-final')).toBeVisible();
 },
 async mistake({root}){
  const shown=[];
  for(const [k,i] of incidents.entries()){
   await openIncident(root,k);
   // raz za mało, raz element spoza awarii
   await select(root,i.correct.slice(1));await check(root);shown.push(await textOf(root.locator('.snet-msg.is-retry')));
   await select(root,[...i.correct,i.id==='core'?'nas':i.id==='router'?'labpc':'cams']);await check(root);shown.push(await textOf(root.locator('.snet-msg.is-retry')));
  }
  return shown;
 }
}};
