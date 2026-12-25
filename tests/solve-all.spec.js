// Automatyczny uczeń: przechodzi każdą lekcję do końca, klikając w interfejs.
//  • „bezbłędnie” — każdy etap zaliczony, „Lekcja ukończona.” i komplet punktów,
//  • „z błędem”   — najpierw błąd w każdym zadaniu; podpowiedź ma pomagać, a lekcja nadal da się ukończyć.
// LESSONS=82,83 ogranicza lekcje, SOLVE_PATH=clean|mistake wybiera ścieżkę, BASE_URL=https://… bada opublikowaną stronę.
import {test as base,expect} from '@playwright/test';
import fs from 'node:fs';
import {solvers} from './solvers/index.js';
import {isTask,isDone,readAnswers,scoreOf} from './solvers/util.js';
import {hintProblems,loadLessons} from '../scripts/content-quality.mjs';

const lessons=await loadLessons(process.env.LESSONS?.split(',').map(s=>s.trim()).filter(Boolean));
const paths={clean:'bezbłędnie',mistake:'z błędem'};
const chosen=process.env.SOLVE_PATH?{[process.env.SOLVE_PATH]:paths[process.env.SOLVE_PATH]}:paths;
// Wspólny kontekst na proces: pliki strony i Pythona pobierają się raz. Aplikacja sama czyści postęp przy wczytaniu.
const test=base.extend({
 shared:[async({browser},use,info)=>{const {baseURL,viewport}=info.project.use;const c=await browser.newContext({baseURL,viewport});await use(c);await c.close();},{scope:'worker'}],
 page:async({shared},use)=>{const p=await shared.newPage();p.setDefaultTimeout(15000);await use(p);await p.close();}
});
fs.mkdirSync('tmp/solve',{recursive:true});
const strip=t=>t.replace(/^(Spróbuj jeszcze raz\.|Jeszcze nie\.|Rozważ inny wybór\.)\s*/,'');

for(const lesson of lessons)for(const [path,label] of Object.entries(chosen))test(`Lekcja ${lesson.id} ${label}: ${lesson.title}`,async({page})=>{
 test.setTimeout(420000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const report=[],issues=[];const last=lesson.sections.length-1;
 try{
  await page.goto(`./#/lesson/${lesson.id}`);
  await expect(page.getByRole('heading',{name:lesson.title,level:1,exact:true})).toBeVisible();
  for(const [i,s] of lesson.sections.entries()){
   await expect(page.getByRole('heading',{name:s.title,level:2,exact:true})).toBeVisible();
   await expect(page.getByText('Przygotowuję symulator…')).toHaveCount(0);
   for(const [k,a] of s.activities.entries()){
    const at=`${lesson.id}/${s.id}/${a.id} (${a.type}${a.mode?` ${a.mode}`:''})`;
    const solver=solvers[a.type];
    if(!solver){if(isTask(a))issues.push(`${at}: brak rozwiązania w tests/solvers`);continue;}
    const ctx={page,lesson,section:s,a,root:page.locator('.activities > *').nth(k)};
    await ctx.root.scrollIntoViewIfNeeded();
    if(path==='mistake'&&solver.mistake)for(const shown of [await solver.mistake(ctx)].flat().filter(Boolean)){
     const problems=hintProblems(strip(shown),a);report.push({at,shown,problems});
     for(const p of problems)issues.push(`${at}: ${p} — uczeń widzi: „${shown}”`);
    }
    await solver.solve(ctx);
    if(!isTask(a))continue;
    await expect.poll(async()=>isDone(a,await readAnswers(page,lesson.id)),{message:`${at}: rozwiązane, ale niezaliczone`,timeout:15000}).toBe(true);
    const {score,max}=scoreOf(a,await readAnswers(page,lesson.id));
    if(path==='clean'&&score!==max)issues.push(`${at}: bezbłędne rozwiązanie daje ${score} z ${max} pkt`);
   }
   await page.locator('.stage-navigation').getByRole('button',{name:i===last?'Zakończ lekcję':'Przejdź dalej',exact:true}).click();
   await expect(page.getByRole('navigation',{name:'Etapy lekcji'}).getByRole('button').nth(i)).toHaveClass(/done/,{timeout:1500}).catch(()=>issues.push(`${lesson.id}/${s.id}: etap bez znaku ✓`));
  }
  await expect(page.getByRole('heading',{name:'Lekcja ukończona.',exact:true})).toBeVisible({timeout:1500}).catch(()=>issues.push(`${lesson.id}: na końcu nie ma napisu „Lekcja ukończona.”`));
  const [,score,max]=(await page.locator('.result-score').last().getAttribute('aria-label')).match(/Wynik ([\d.]+) na ([\d.]+)/);
  if(path==='clean'&&score!==max)issues.push(`karta wyniku po bezbłędnym przejściu: ${score} z ${max} pkt`);
  report.push({at:`${lesson.id}/karta wyniku`,shown:`${score}/${max}`,problems:[]});
  expect([...errors,...issues].join('\n'),`uwagi do lekcji ${lesson.id}`).toBe('');
 }finally{fs.writeFileSync(`tmp/solve/${lesson.id}-${path}.json`,JSON.stringify(report,null,1));}
});
