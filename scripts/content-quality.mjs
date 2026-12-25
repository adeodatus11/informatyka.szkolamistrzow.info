// Kontrola jakości treści lekcji: podpowiedzi, język, szablony, zdradzanie odpowiedzi.
// Użycie: node scripts/content-quality.mjs [id id …]   (bez numerów: wszystkie lekcje)
// Zasady opisuje docs/standard-tresci.md; tests/content-quality.test.mjs pilnuje, żeby lista była pusta.
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {lessonNotes} from '../content/lesson-notes.js';
import {GENERIC_HINT} from '../content/schema.js';

export const norm=s=>String(s??'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const genericHints=[GENERIC_HINT,
 'Zacznij od połączenia, właściwego urządzenia i prostych ustawień. Unikaj zmian całego systemu.',
 'Najpierw sprawdź zasilanie, potem połączenie, a następnie właściwe urządzenie.',
 'Przeczytaj przykład nad edytorem i porównaj wcięcia.',
 'Sprawdź przypadek zerowy i wynik zwracany przez funkcję.'].map(norm);

/** Co jest nie tak z podpowiedzią, którą widzi uczeń po błędzie. Pusta lista = dobra podpowiedź. */
export function hintProblems(hint,a={}){
 const out=[];const h=norm(hint);
 if(!h||h.length<12)return ['brak podpowiedzi'];
 if(/\b(undefined|null|nan|object object)\b/i.test(hint))out.push('widać błąd programu zamiast podpowiedzi');
 if(genericHints.some(g=>h.includes(g)))out.push('podpowiedź ogólna, nie dotyczy tego zadania');
 const e=norm(a.explanation);if(e.length>15&&h.includes(e))out.push('podpowiedź powtarza wyjaśnienie');
 for(const i of (Array.isArray(a.correct)?a.correct:[])){const o=norm(a.options?.[i]);if(a.type!=='sequence'&&o.length>=12&&h.includes(o))out.push(`podpowiedź zawiera poprawną odpowiedź „${a.options[i]}”`);}
 return out;
}

/* ───────── język i zapis ───────── */
const skipKeys=new Set(['id','stateKey','file','type','mode','code','starter','solution','html','css','js','call','expected','pattern','distractors','sel','props','url','externalUrl','output','stdin','icon','kind','site','test','answer','accept','methods','sources','src','sourceUrl','filename','path','flags','startTab','from','fromMode','grouping','extension','placeholder','workspace','slug','tags','originalTitle']);
const allowed=/\b(zaq1|ssw0rd|P@ssw0rd|test\d+|lato10|KLASA1|Rover-2|mp3|mp4|html5|css3|python3|utf8|base64|win11|x86|h[1-6]|ipv[46]|sha\d+|md5|usb\d|a\d|d\d|b\d+|v\d|k\d|co2|ean13|log2|int8)\b/i;
const glued=[
 [/(?<![\p{L}\d_\-–.\/#+:=(„"'`×<>&@])\p{Ll}{3,}\d+(?![\p{L}\d]*(?:[_\/=(]|\.[a-z]))/gu,'sklejone słowo z liczbą'],
 [/(?<![\p{L}\d.,\-_\/#+:x×])\d+(?!(?:px|cm|mm|kg|km|dni|lat|let|bit|razy|szt)\b)\p{Ll}{4,}/gu,'sklejona liczba ze słowem'],
 [/(?<!\p{L})(?!macOS)\p{Ll}{3,}\p{Lu}+(?!\p{L})/gu,'sklejone słowa'],
 [/;\d:|;\p{L}/gu,'brak odstępu po średniku'],
 [/\bv \d\b/gu,'„v 1” zamiast „v1”'],
 [/\b(?:na|jako|plik|pliku|do|format)\.(?:stl|png|docx|xlsx|zip|html|pptx|svg|jpg)\b/gu,'brak odstępu przed rozszerzeniem'],
 [/(?<!\p{L})(\p{L}{3,}) \1(?!\p{L})/giu,'powtórzone słowo']
];
const codeish=s=>/[{}<>=;]|\bprint\(|`/.test(s);
function strings(v,fn,key='',path=''){
 if(typeof v==='string'){if(!skipKeys.has(key))fn(v,path);}
 else if(Array.isArray(v))v.forEach((x,i)=>strings(x,fn,key,`${path}[${i}]`));
 else if(v&&typeof v==='object')for(const [k,x] of Object.entries(v))strings(x,fn,k,`${path}.${k}`);
}
const sentences=t=>String(t||'').split(/(?<=[.!?])\s+/).map(s=>s.trim()).filter(s=>s.length>30);
const templateTitle=/^(Wskazówki do etapu|Jak to działa: |Zasada: |Wyjaśnienie: )/;

/** Wszystkie uwagi do jednej lekcji: [{id,kind,where,detail}]. */
export function lessonProblems(l){
 if(l.externalUrl)return [];
 const out=[];const add=(kind,where,detail)=>out.push({id:l.id,kind,where,detail});
 const hintsSeen=new Map();const longest=[];
 const seen=(where,hint)=>{const k=norm(hint);if(!k)return;if(hintsSeen.has(k)&&hintsSeen.get(k)!==where)add('hint-duplicate',where,`ta sama podpowiedź co w ${hintsSeen.get(k)}: ${hint}`);else hintsSeen.set(k,where);};
 for(const s of l.sections){
  const note=s.reading||lessonNotes[l.id]?.[s.id];
  const above=norm([s.intro,...(note?.paragraphs||[])].join(' '));
  if(note&&templateTitle.test(note.title))add('template',s.id,`szablonowy tytuł wyjaśnienia: „${note.title}”`);
  if(note&&norm(note.title)===norm(s.title))add('template',s.id,`tytuł wyjaśnienia powtarza tytuł etapu: „${s.title}”`);
  const screen=[l.subtitle,s.intro,...(note?.paragraphs||[])].flatMap(sentences);
  for(const [i,t] of screen.entries())if(screen.findIndex(x=>norm(x)===norm(t))<i)add('repeat',s.id,`to samo zdanie dwa razy na ekranie: „${t}”`);
  for(const a of s.activities){
   const at=`${s.id}/${a.id}`;
   const judge=(hint,data)=>{for(const p of hintProblems(hint,data))add('hint',at,`${p}${hint?`: ${hint}`:''}`);seen(at,hint);};
   if(a.type==='choice'||a.type==='sequence'||(a.type==='multi'&&a.correct))judge(a.hint,a);
   if(a.type==='scenarios')for(const c of a.cases)judge(c.hint,{...c,type:'multi'});
   if(a.type==='matching')for(const r of a.rows){for(const p of hintProblems(r.hint,{explanation:r.explanation,options:a.options,correct:r.correct}))add('hint',`${at} „${r.label}”`,p);}
   if(a.type==='choice'){
    const answer=norm(a.options[a.correct[0]]),why=norm(a.explanation);
    if(answer.length>=16&&above.includes(answer))add('answer-above',at,`poprawna odpowiedź stoi w tekście nad pytaniem: „${a.options[a.correct[0]]}”`);
    if(why.length>=25&&above.includes(why))add('answer-above',at,'wyjaśnienie odpowiedzi stoi w tekście nad pytaniem');
    const L=a.options.map(o=>o.length),good=L[a.correct[0]],other=Math.max(...L.filter((_,i)=>i!==a.correct[0]));
    longest.push(good>other);
    if(good>other*1.6&&good-other>25)add('longest',at,`poprawna odpowiedź wyraźnie najdłuższa (${good} wobec ${other} znaków)`);
   }
   if(a.type==='pythonLab'){
    if((a.mode==='parsons'||(a.mode==='code'&&a.tests?.length))&&!a.hints?.length)add('hint',at,'zadanie w Pythonie bez podpowiedzi');
    for(const h of a.hints||[]){for(const p of hintProblems(h))add('hint',at,`${p}: ${h}`);seen(at,h);}
    for(const [i,q] of (a.questions||[]).entries())for(const p of hintProblems(q.hint,{...q,explanation:q.explain}))add('hint',`${at} pytanie ${i+1}`,p);
    if(a.mode==='predict'&&/zmie[nń]|uruchom ponownie/i.test(a.prompt||''))add('impossible',at,'polecenie każe zmienić kod, a w trybie „Przewidź wynik” kodu nie da się edytować');
   }
  }
 }
 if(longest.length>=3&&longest.every(Boolean))add('longest','cała lekcja','we wszystkich pytaniach poprawna odpowiedź jest najdłuższa');
 for(const k of ['askStudents','expectedAnswers','commonMistakes','optionalExtension']){const v=l.sections.map(s=>s[k]).filter(Boolean);const u=new Set(v.map(norm)).size;if(v.length>2&&u<=v.length/2)add('teacher-template','plan nauczyciela',`pole ${k}: ${u} różnych tekstów na ${v.length} etapów`);}
 const text=(v,p)=>{for(const [re,why] of glued)for(const m of v.matchAll(re)){if(allowed.test(m[0]))continue;const part=v.slice(Math.max(0,m.index-25),m.index+m[0].length+20).replace(/\n/g,' ');if(why==='powtórzone słowo'?!/\.options\[/.test(p):!codeish(m[0]))add('typo',p,`${why}: „…${part}…”`);}};
 strings(l,text);if(lessonNotes[l.id])strings(lessonNotes[l.id],text,'','.notes');
 return out;
}

export async function loadLessons(ids){
 const dir=new URL('../content/lessons/',import.meta.url);
 const all=await Promise.all(fs.readdirSync(dir).filter(f=>/^\d.*\.js$/.test(f)).map(async f=>(await import(new URL(f,dir))).default));
 return all.filter(l=>!l.externalUrl&&(!ids?.length||ids.includes(l.id))).sort((a,b)=>Number(a.id)-Number(b.id));
}
/** Akapity wyjaśnień powtórzone w co najmniej czterech lekcjach (szablon zamiast treści). */
export function sharedParagraphs(lessons){
 const where=new Map();
 for(const l of lessons)for(const s of l.sections||[]){const note=s.reading||lessonNotes[l.id]?.[s.id];for(const p of note?.paragraphs||[]){const k=norm(p);if(!where.has(k))where.set(k,{text:p,ids:new Set()});where.get(k).ids.add(l.id);}}
 return [...where.values()].filter(x=>x.ids.size>=4);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const ids=process.argv.slice(2);const lessons=await loadLessons(ids);let n=0;const kinds={};
 for(const l of lessons){const p=lessonProblems(l);if(!p.length)continue;n+=p.length;console.log(`\n### ${l.id} ${l.title} — uwag: ${p.length}`);for(const x of p){kinds[x.kind]=(kinds[x.kind]||0)+1;if(ids.length||p.length<=400)console.log(`- [${x.kind}] ${x.where}: ${x.detail}`);}}
 const shared=sharedParagraphs(await loadLessons());for(const x of shared){const mine=[...x.ids].filter(i=>!ids.length||ids.includes(i));if(mine.length){n++;kinds.shared=(kinds.shared||0)+1;console.log(`\n- [shared] akapit w ${x.ids.size} lekcjach (${[...x.ids].sort().join(', ')}): „${x.text.slice(0,140)}”`);}}
 console.log(`\nLekcje: ${lessons.length}, uwagi: ${n}`,JSON.stringify(kinds));process.exitCode=n?1:0;
}
