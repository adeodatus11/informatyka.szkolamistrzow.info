// Wirtualny mikrokontroler Rover-2: tryb wire (połączenia) i code (program sterujący).
// Ścieżka z błędem: pomyłki każdego rodzaju, wszystkie podpowiedzi, a po trzech nieudanych
// sprawdzeniach odsłonięte rozwiązanie wzorcowe.
import {expect} from '@playwright/test';
import {PROJECTS,ROBOT_WIRING,correctWiring} from '../../content/sims/robotLab.js';
import {textOf} from './util.js';

const START=120000;
const status=root=>root.locator('p.robotLab-feedback[role=status]');
const messages=async list=>(await list.allInnerTexts()).map(t=>t.replace(/\s+/g,' ').trim());

/* ───────── wire ───────── */
async function connect(root,a,wiring){
 for(const w of ROBOT_WIRING)await root.locator(`[id="${a.id}-${w.id}"]`).selectOption(wiring[w.id]||'');
 await root.getByRole('button',{name:'Sprawdź połączenia',exact:true}).click();
 await expect(root.locator('div.robotLab-feedback')).toBeVisible();
}
async function mistakeWire({root,a}){
 const all=pin=>Object.fromEntries(ROBOT_WIRING.map(w=>[w.id,pin]));
 const swapped={...correctWiring(),distancePower:'5V',motorPower:'3V3',distanceSignal:'A1',lineSignal:'A0',motorLeft:'D6',motorRight:'D5',button:'D5'};
 const out=[];
 for(const wiring of [{},all('GND'),all('5V'),all('D7'),swapped]){
  await connect(root,a,wiring);
  const texts=await messages(root.locator('div.robotLab-feedback li'));
  expect(texts.length,`${a.id}: błędne połączenia bez komunikatu`).toBeGreaterThan(0);
  // Komunikat ma mówić, co sprawdzić. Właściwy pin może paść tylko jako ten, który wybrał uczeń.
  for(const w of ROBOT_WIRING.filter(w=>wiring[w.id]!==w.pin&&w.kind!=='masa')){const text=texts.find(t=>t.startsWith(`${w.label}:`));expect(text,`${a.id}: brak komunikatu dla „${w.label}”`).toBeTruthy();expect(text.slice(w.label.length),`${a.id}: komunikat podaje gotowy pin`).not.toContain(w.pin);}
  out.push(...texts);
 }
 return out;
}

/* ───────── code ───────── */
async function prepare(root,a){if(a.requiresWiring&&await root.getByText('Połączenia gotowe.',{exact:true}).count()===0)await root.getByRole('button',{name:'Odtwórz model Rover-2',exact:true}).click();}
async function check(root,a,code){
 const button=root.getByRole('button',{name:'Sprawdź wszystkie scenariusze',exact:true});
 if(code!==undefined)await root.locator(`[id="${a.id}-editor"]`).fill(code);
 await expect(button).toBeEnabled({timeout:START});
 await button.click();
 await expect(status(root)).not.toContainText(/Uruchamiam|Zmieniono kod|Rozwiązanie jest w edytorze/,{timeout:START});
 await expect(button).toBeEnabled({timeout:START});
 return [await textOf(status(root)),...await messages(root.locator('.robotLab-checks li').filter({hasText:'Do poprawy'}))];
}
async function solveCode({root,a}){
 await prepare(root,a);
 const [message]=await check(root,a,PROJECTS[a.project].solution);
 expect(message).toContain('Program przeszedł wszystkie scenariusze');
}
async function mistakeCode({root,a}){
 await prepare(root,a);
 const spec=PROJECTS[a.project],starter=a.starter||spec.starter,offer=root.getByRole('button',{name:'Pokaż rozwiązanie wzorcowe',exact:true});
 const out=[...await check(root,a,starter)];
 await expect(root.locator('tr.robotLab-bad'),`${a.id}: tabela nie wskazuje błędnej próby`).toHaveCount(1);
 const hints=a.hints||spec.hints;
 for(let i=0;i<hints.length;i++)await root.getByRole('button',{name:`Podpowiedź ${i+1} z ${hints.length}`}).click();
 out.push(...(await messages(root.locator('.pl-hint-list li'))).map(t=>t.replace(/^Podpowiedź \d+: ?/,'')));
 await expect(offer,`${a.id}: rozwiązanie widać po jednym błędzie`).toHaveCount(0);
 out.push(...await check(root,a,starter.replace(/:\n/,'\n')));
 out.push(...await check(root,a,'for _ in range(liczba_prob()):\n    sleep_ms(1000)\n'));
 await expect(root.locator('.robotLab-header')).not.toContainText('8/8 pkt');
 await offer.click();
 await root.getByRole('button',{name:'Wstaw do edytora i sprawdź sam',exact:true}).click();
 await expect(root.locator(`[id="${a.id}-editor"]`)).toHaveValue(spec.solution);
 return out;
}

export default {robotLab:{
 solve:ctx=>ctx.a.mode==='wire'?connect(ctx.root,ctx.a,correctWiring()):solveCode(ctx),
 mistake:ctx=>ctx.a.mode==='wire'?mistakeWire(ctx):mistakeCode(ctx)
}};
