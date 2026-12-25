// Strażnik jakości treści: każda lekcja ma konkretne podpowiedzi i zrozumiały, nieszablonowy tekst.
// Lista uwag z wyjaśnieniami: node scripts/content-quality.mjs <id>. Zasady: docs/standard-tresci.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import {hintProblems,lessonProblems,loadLessons,sharedParagraphs} from '../scripts/content-quality.mjs';
import {GENERIC_HINT} from '../content/schema.js';

// Lekcje, które czekają na przegląd. Lista ma się tylko skracać: nowej lekcji nie dopisujemy, poprawiamy ją.
const PENDING=new Set('01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 82 83 84 85 86 87 88 89 90 91 96 97 99 100 101 102 103 104 105 106 107 108'.split(' '));
const lessons=await loadLessons();
for(const l of lessons)test(`Lekcja ${l.id}: podpowiedzi, odpowiedzi i język`,{todo:PENDING.has(l.id)&&'czeka na przegląd'},()=>assert.deepEqual(lessonProblems(l).map(p=>`[${p.kind}] ${p.where}: ${p.detail}`),[]));
test('Wyjaśnienia nie są szablonem powtarzanym w wielu lekcjach',()=>assert.deepEqual(sharedParagraphs(lessons.filter(l=>!PENDING.has(l.id))).map(x=>`${[...x.ids].join(', ')}: ${x.text}`),[]));
test('Skaner rozpoznaje słabe podpowiedzi',()=>{
 const a={type:'choice',options:['Pętla for','Instrukcja warunkowa if'],correct:[1],explanation:'Warunek wybiera jedną z dwóch dróg programu.'};
 assert.deepEqual(hintProblems('Program ma wybrać jedną z dwóch dróg. Która konstrukcja to potrafi?',a),[]);
 assert.equal(hintProblems('',a).length,1);
 assert.equal(hintProblems(GENERIC_HINT,a).length,1);
 assert.equal(hintProblems(a.explanation,a).length,1);
 assert.equal(hintProblems('Wybierz: instrukcja warunkowa if.',a).length,1);
 assert.equal(hintProblems('Wynik to undefined, policz jeszcze raz.',a).length,1);
});
