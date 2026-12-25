// Wspólne narzędzia automatycznego ucznia (tests/solve-all.spec.js).
import {activityScore,activityValue} from '../../content/scoring.js';
import {dentalProgress} from '../../content/dental-simulator.js';

const displayOnly=new Set(['wordSteps','reveal','flow','video','download','fileCloud','filename','connection','diagram','phone','ports','hardwareReference','computerExplorer','resultCard','reportGuide']);
/** Czy aktywność decyduje o zaliczeniu etapu (odpowiednik taskTypes w app/main.jsx). */
export const isTask=a=>!displayOnly.has(a.type);

export const readAnswers=(page,lessonId)=>page.evaluate(id=>(JSON.parse(localStorage.getItem('informatyka-praktycznie-v1')||'{}')[id]||{}).answers||{},lessonId);
export function isDone(a,answers){
 if(a.type==='dentalSimulator')return !!dentalProgress(answers[a.stateKey])[a.mode];
 return !!activityValue(a,answers)?.done;
}
// Baza gabinetu nie ma osobnych punktów: na karcie wyniku liczą się pytania do niej.
export const scoreOf=(a,answers)=>a.type==='dentalSimulator'?{score:0,max:0}:activityScore(a,activityValue(a,answers));
/** Tekst informacji zwrotnej widocznej w aktywności, bez zbędnych odstępów. */
export async function textOf(locator){return (await locator.first().innerText()).replace(/\s+/g,' ').trim();}
/** Indeks pierwszej błędnej odpowiedzi. */
export const wrongIndex=(options,correct)=>options.findIndex((_,i)=>!correct.includes(i));
