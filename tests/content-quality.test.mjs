// Strażnik jakości treści: każda lekcja ma konkretne podpowiedzi i zrozumiały, nieszablonowy tekst.
// Lista uwag z wyjaśnieniami: node scripts/content-quality.mjs <id>. Zasady: docs/standard-tresci.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import {hintProblems,lessonProblems,loadLessons,sharedParagraphs} from '../scripts/content-quality.mjs';
import {GENERIC_HINT} from '../content/schema.js';

const lessons=await loadLessons();
for(const l of lessons)test(`Lekcja ${l.id}: podpowiedzi, odpowiedzi i język`,()=>assert.deepEqual(lessonProblems(l).map(p=>`[${p.kind}] ${p.where}: ${p.detail}`),[]));
test('Wyjaśnienia nie są szablonem powtarzanym w wielu lekcjach',()=>assert.deepEqual(sharedParagraphs(lessons).map(x=>`${[...x.ids].join(', ')}: ${x.text}`),[]));
test('Skaner rozpoznaje słabe podpowiedzi',()=>{
 const a={type:'choice',options:['Pętla for','Instrukcja warunkowa if'],correct:[1],explanation:'Warunek wybiera jedną z dwóch dróg programu.'};
 assert.deepEqual(hintProblems('Program ma wybrać jedną z dwóch dróg. Która konstrukcja to potrafi?',a),[]);
 assert.equal(hintProblems('',a).length,1);
 assert.equal(hintProblems(GENERIC_HINT,a).length,1);
 assert.equal(hintProblems(a.explanation,a).length,1);
 assert.equal(hintProblems('Wybierz: instrukcja warunkowa if.',a).length,1);
 assert.equal(hintProblems('Wynik to undefined, policz jeszcze raz.',a).length,1);
});
