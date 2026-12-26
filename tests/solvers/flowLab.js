// Rozwiązania lekcji 60–61: projektant testów, śledzenie schematu blokowego i uzupełnianie schematu.
import {expect} from '@playwright/test';
import {SPECS,runChart} from '../../content/sims/flowLab.js';
import {textOf,wrongIndex} from './util.js';

const feedback=scope=>scope.locator('.fl-feedback').first();

/* Projektant testów: po jednym przypadku na każdy rodzaj ze specyfikacji. */
const CASES={
 autobus:[['10','5'],['5','10'],['10','10'],['-3','5']],
 telefon:[['1200','100'],['1000','300'],['500','500'],['500','0']]
};
async function addCase(root,a,values,result){
 const spec=SPECS[a.spec];
 for(const [i,inp] of spec.inputs.entries())await root.locator(`#${a.id}-in-${inp.name}`).fill(values[i]);
 const form=root.locator('.fl-case-form');
 if(result==='BŁĄD')await form.getByLabel('Pokaże „Błędne dane”').check();
 else if(result&&spec.result.kind==='yesno')await form.getByLabel(`Odpowie ${result}`).check();
 else if(result!==undefined)await form.getByLabel('Oczekiwana liczba miesięcy').fill(String(result));
 await form.getByRole('button',{name:'Dodaj przypadek testowy'}).click();
 return textOf(feedback(form));
}
const expected=(a,values)=>{const spec=SPECS[a.spec];return spec.evaluate(Object.fromEntries(spec.inputs.map((inp,i)=>[inp.name,values[i]])));};
const missing=async(root,a,category)=>!await root.locator('.fl-cats li.is-ok').filter({hasText:SPECS[a.spec].categories.find(c=>c.id===category).label}).count();

/* Pytania pod zadaniem. */
const questionBox=(root,i)=>root.locator('.fl-q').nth(i);
async function answer(root,i,q,wrong=false){
 const f=questionBox(root,i);
 if(q.options)await f.locator(`button[data-option="${wrong?wrongIndex(q.options,q.correct):q.correct[0]}"]`).click();
 else{await f.getByRole('textbox').fill(wrong?'1':q.answer);await f.getByRole('button',{name:'Sprawdź'}).click();}
 return textOf(feedback(f));
}
/* Śledzenie: w rombie odpowiada zgodnie z wykonaniem schematu, w pozostałych blokach klika „Wykonaj blok”. */
async function walk(root,a,{errors=false}={}){
 const out=[],steps=runChart(a.chart,a.input).steps;
 const again=root.getByRole('button',{name:'Prześledź od początku'});if(await again.count())await again.click();
 for(const s of steps){
  if(s.kind!=='if'){await root.getByRole('button',{name:s.kind==='end'?'Zakończ algorytm':'Wykonaj blok'}).click();continue;}
  const decide=root.getByRole('group',{name:'Decyzja w rombie'});
  if(errors){await decide.getByRole('button',{name:s.cond?'NIE':'TAK',exact:true}).click();out.push(await textOf(feedback(root)));}
  await decide.getByRole('button',{name:s.cond?'TAK':'NIE',exact:true}).click();
 }
 await expect(root.getByText('Algorytm przeszedł do końca')).toBeVisible();
 return out;
}
/* Uzupełnianie: wybór treści pustych pól i testy. */
async function fill(root,a,picks){
 for(const [id,i] of Object.entries(picks))await root.locator(`#${a.id}-blank-${id}`).selectOption(String(i));
 await root.getByRole('button',{name:/^Sprawdź na danych testowych/}).click();
 return textOf(feedback(root));
}
const blanks=a=>a.chart.blocks.filter(b=>b.blank);
const right=a=>Object.fromEntries(blanks(a).map(b=>[b.id,b.blank.answer]));

const modes={
 tests:{
  async solve(root,a){
   for(const values of CASES[a.spec]){const e=expected(a,values);if(await missing(root,a,e.category))expect(await addCase(root,a,values,e.result)).toContain('Nowy rodzaj przypadku');}
  },
  async mistake(root,a){
   const out=[],yes=SPECS[a.spec].result.kind==='yesno';
   await root.getByRole('button',{name:'Dodaj przypadek testowy'}).click();out.push(await textOf(feedback(root)));
   out.push(await addCase(root,a,CASES[a.spec][0]));
   for(const values of CASES[a.spec]){
    const e=expected(a,values);
    out.push(await addCase(root,a,values,e.result==='BŁĄD'?(yes?'NIE':1):yes?(e.result==='TAK'?'NIE':'TAK'):e.result+1));
    if(e.result!=='BŁĄD')out.push(await addCase(root,a,values,'BŁĄD'));
   }
   const e=expected(a,CASES[a.spec][0]);
   await addCase(root,a,CASES[a.spec][0],e.result);out.push(await addCase(root,a,CASES[a.spec][0],e.result));
   return out;
  }
 },
 trace:{
  async solve(root,a){
   if(!await root.locator('.fl-q').count())await walk(root,a);
   for(const [i,q] of (a.questions||[]).entries())await answer(root,i,q);
  },
  async mistake(root,a){
   const out=await walk(root,a,{errors:true});
   for(const [i,q] of (a.questions||[]).entries())out.push(await answer(root,i,q,true));
   return out;
  }
 },
 fill:{
  async solve(root,a){expect(await fill(root,a,right(a))).toContain('przechodzi wszystkie testy');},
  async mistake(root,a){
   await root.getByRole('button',{name:/^Sprawdź na danych testowych/}).click();
   const out=[await textOf(feedback(root))];
   for(const b of blanks(a))for(let i=0;i<b.blank.options.length;i++)if(i!==b.blank.answer)out.push(await fill(root,a,{...right(a),[b.id]:i}));
   return out;
  }
 }
};
const run=(kind,{a,root})=>modes[a.mode][kind](root,a);
export default {flowLab:{solve:c=>run('solve',c),mistake:c=>run('mistake',c)}};
