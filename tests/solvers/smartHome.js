import {expect} from '@playwright/test';
import {iotDevices,triggers,conditions,actions,routerQuestion} from '../../content/sims/smartHome.js';
import {textOf} from './util.js';

const tab=(root,name)=>root.locator('.sh-tabs').getByRole('button',{name:new RegExp(`^${name}`)}).click();
const card=(root,d)=>root.locator('.sh-iot-card').filter({has:root.page().getByText(d.name,{exact:true})});
async function setBoxes(boxes,wanted){for(let i=0;i<await boxes.count();i++)await boxes.nth(i).setChecked(wanted(i));}
async function audit(root,pick){
 for(const d of iotDevices)for(const [i,f] of d.options.entries())await card(root,d).locator(`label[data-option="${i}"] input`).setChecked(pick(d,f));
 await root.getByRole('button',{name:'Sprawdź audyt'}).click();
}
async function addRule(root,r){
 await root.getByLabel('JEŻELI',{exact:true}).selectOption({label:triggers[r.trigger]});
 await root.getByLabel('I (opcjonalnie)',{exact:true}).selectOption({label:conditions[r.condition||'none']});
 await root.getByLabel('TO',{exact:true}).selectOption({label:actions[r.action]});
 await root.getByRole('button',{name:'Dodaj regułę'}).click();
}
async function clearRules(root){while(await root.locator('.sh-rule').count())await root.locator('.sh-rule').first().getByRole('button').click();}
const measures=root=>root.locator('.sh-measures input');
async function routerCost(root,text){await root.getByLabel('Koszt w zł/rok').fill(text);await root.locator('.sh-q').getByRole('button',{name:'Sprawdź'}).click();}
export default {smartHome:{
 async solve({root}){
  await tab(root,'Energia');
  await setBoxes(measures(root),i=>i===0||i===3); // listwa RTV i żarówki LED: razem ponad 250 zł
  if(await root.getByLabel('Koszt w zł/rok').count())await routerCost(root,String(routerQuestion.answer).replace('.',','));
  await expect(root.locator('.sh-q .sh-msg.is-ok')).toBeVisible();
  await tab(root,'Bezpieczeństwo');
  await audit(root,(d,f)=>d.issues.some(i=>i.fix===f));
  await tab(root,'Automatyzacje');
  await clearRules(root);
  for(const r of [{trigger:'flood',action:'valve'},{trigger:'time23',action:'strip'},{trigger:'sunset',action:'light'}])await addRule(root,r);
  await tab(root,'Plan');
  await root.getByLabel(/Najważniejsza decyzja/).fill('Listwa do telewizora, bo dekoder w czuwaniu kosztuje najwięcej.');
  await expect(root.locator('.sh-final')).toBeVisible();
 },
 async mistake({root}){
  const shown=[];
  await tab(root,'Energia');
  for(const wrong of ['70,08','192','500']){await routerCost(root,wrong);shown.push(await textOf(root.locator('.sh-q .sh-msg')));}
  await tab(root,'Bezpieczeństwo');
  await audit(root,(d,f)=>f==='firewall'||f==='noupdate');
  for(const d of iotDevices)shown.push(await textOf(card(root,d).locator('.sh-verdict')));
  await tab(root,'Automatyzacje');
  for(const r of [{trigger:'doorbell',action:'unlock'},{trigger:'window',action:'heatUp'},{trigger:'away',condition:'home',action:'strip'},{trigger:'cold',action:'heatDown'}]){await addRule(root,r);shown.push(await textOf(root.locator('.sh-panel > .sh-msg')));}
  return shown;
 }
}};
