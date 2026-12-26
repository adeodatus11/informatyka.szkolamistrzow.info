// Ponowne użycie bez zmiany lekcji bazowej. Powtórka z właściwej ścieżki klasy 1.
import base from './13-hexadecimal.js';
import {choice} from '../schema.js';
const adapt = value => typeof value === 'string' ? value.replace(/klas(?:a|ie|y) 3/g, 'klasie 1').replace(/lekcj[aię] (?:53|54|55|56|57)\b/g, 'poprzedniej lekcji').replace(/tematy 18–20/g,'następne tematy o tekstach') : Array.isArray(value) ? value.map(adapt) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k,v])=>[k,adapt(v)])) : value;
const lesson=adapt(base);
const start=lesson.sections[0];
const oldIds=start.activities.filter(a=>a.type==='choice').map(a=>a.id);
const recall=choice('97-recall','Ile wynosi 1110₂ w systemie dziesiętnym?',['14','7','28'],[0],'Jedynki stoją przy wagach 8, 4 i 2, więc 8 + 4 + 2 = 14. W zapisie szesnastkowym te cztery bity zastąpi jedna cyfra.','Podpisz cyfry wagami od prawej, zaczynając od 1. Dodaj tylko te wagi, przy których stoi jedynka.');
start.activities=[recall,...start.activities.filter(a=>a.type!=='choice')];
for(const s of lesson.sections) for(const a of s.activities) if(a.type==='resultCard') a.sources=[...a.sources.filter(x=>!oldIds.includes(x)),recall.id];
start.intro='Te dziwne kody widzisz w edytorze stron, w Minecrafcie i w ustawieniach RGB klawiatury. To liczby w systemie szesnastkowym. Najpierw jedno pytanie z lekcji o bitach, bez notatek. Potem otwórz kilka kart i zobacz, gdzie takie liczby spotkasz.';
start.teacherNotes='Powtórka bez notatek z systemu dwójkowego: 1110₂ to 14. Potem pokaż kolory FF0000 i 00FF00 oraz wyjaśnij, że jedna cyfra hex zastępuje cztery bity. Omów jedną błędną odpowiedź, zanim otworzysz konwerter.';
lesson.sections[1].duration += 3; lesson.duration=45;
lesson.curriculum='PP 2024, liceum/technikum: I.2.a, I.3 — zapis szesnastkowy, grupowanie bitów i sprawdzanie reprezentacji tej samej wartości.';
lesson.teacherGuide.summary='Uczeń zamienia bajt na dwie cyfry hex i z powrotem, odczytuje kolor #FF8800 i producenta w adresie MAC, a na końcu odszyfrowuje słowo zapisane w ASCII. Karta wyniku: pytanie powtórkowe, konwerter i ucieczka, razem maks. 17 pkt. Gra w kolory jest dla chętnych i nie daje punktów na karcie.';
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {...lesson,id:'97',grade:1,order:59,title:"System szesnastkowy"};
export default normalizeLessonReferences(referencedLesson);
