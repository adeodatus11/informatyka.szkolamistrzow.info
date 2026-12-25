// Ponowne użycie bez zmiany lekcji bazowej. Powtórka z właściwej ścieżki klasy 1.
import base from './56-pattern-search-python.js';
import {choice} from '../schema.js';
const adapt = value => typeof value === 'string' ? value.replace(/klas(?:a|ie|y) 3/g, 'klasie 1').replace(/lekcj[aię] (?:53|54|55|56|57)\b/g, 'poprzedniej lekcji').replace(/tematy 18–20/g,'następne tematy o tekstach') : Array.isArray(value) ? value.map(adapt) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k,v])=>[k,adapt(v)])) : value;
const lesson=adapt(base);
const start=lesson.sections[0];
const oldIds=start.activities.filter(a=>a.type==='choice').map(a=>a.id);
const recall=choice('95-recall','Powtórka: tekst ma 4 znaki, a wzorzec 2. Ile okien sprawdzisz?',['2','4','3'],[2],'4 − 2 + 1 = 3 okna: 0, 1 i 2. Wzorzec przesuwasz zawsze o jedną pozycję.','Od długości tekstu odejmij długość wzorca. Nie zapomnij o oknie 0.');
start.activities=[recall,...start.activities.filter(a=>a.type!=='choice')];
start.intro=start.intro.replace('Najpierw dwa pytania z poprzedniej lekcji','Najpierw jedno pytanie z poprzedniej lekcji');
start.teacherNotes='Zapytaj, kto szukał kiedyś starej wiadomości w czacie i jak długo to trwało. Potem powtórka o oknach bez notatek: po błędzie uczeń rysuje kratki, czyta wyjaśnienie i poprawia odpowiedź. Wszyscy otwierają etap 2, żeby Python zaczął się ładować.';
const end=lesson.sections.at(-1);
end.teacherNotes='Pytanie na wyjście: "aaaa".count("aa") daje 2, a znajdz_wszystkie znajduje 3 wystąpienia. Która odpowiedź jest dobra? Zbierz dwie lub trzy opinie. Zapowiedz, że na następnej lekcji klasa zacznie zapisywać liczby zerami i jedynkami.';
for(const s of lesson.sections) for(const a of s.activities) if(a.type==='resultCard') a.sources=[...a.sources.filter(x=>!oldIds.includes(x)),recall.id];

lesson.teacherGuide.summary='Uczeń śledzi algorytm naiwny, układa funkcję znajdz_wszystkie, liczy porównania, porównuje wyniki z find i count i buduje wyszukiwarkę czatu. Karta wyniku obejmuje powtórkę o oknach i te zadania, bez bonusu. Pytanie na wyjście: dlaczego count i Twoja funkcja podają różne liczby dla „aaaa” i „aa”? Następna lekcja: system dwójkowy.';
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {...lesson,id:'95',grade:1,order:57,title:"Programowanie algorytmu wyszukiwania wzorca w tekście metodą naiwną"};
export default normalizeLessonReferences(referencedLesson);
