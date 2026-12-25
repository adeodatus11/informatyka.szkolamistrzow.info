// Ponowne użycie bez zmiany lekcji bazowej. Powtórka z właściwej ścieżki klasy 1.
import base from './55-compare-count-python.js';
import {choice} from '../schema.js';
const adapt = value => typeof value === 'string' ? value.replace(/klas(?:a|ie|y) 3/g, 'klasie 1').replace(/lekcj[aię] (?:53|54|55|56|57)\b/g, 'poprzedniej lekcji').replace(/tematy 18–20/g,'następne tematy o tekstach') : Array.isArray(value) ? value.map(adapt) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k,v])=>[k,adapt(v)])) : value;
const lesson=adapt(base);
const start=lesson.sections[0];
const oldIds=start.activities.filter(a=>a.type==='choice').map(a=>a.id);
const recall=choice('93-recall','Powtórka: jak komputer sprawdza, czy „kajak” to palindrom?',['Porównuje pary liter z obu końców','Porównuje tylko długość słowa','Układa litery alfabetycznie'],[0],'Wskaźnik L idzie od lewej, P od prawej. Każda para musi być równa, a środkowa litera zostaje sama.','Przypomnij sobie wskaźniki L i P z zagadek. Gdzie stoją na początku?');
start.activities=[recall,...start.activities.filter(a=>a.type!=='choice')];
start.intro=start.intro.replace('Najpierw dwa pytania z poprzedniej lekcji','Najpierw jedno pytanie z poprzedniej lekcji');
start.teacherNotes='Zapytaj, ile wyjdzie z "Ala".count("a"). Większość powie 2, a Python odda 1. To dobre wejście w przypadki brzegowe. Potem powtórka o palindromie bez notatek: po błędzie uczeń czyta wyjaśnienie i poprawia odpowiedź. Wszyscy otwierają etap 2, żeby Python zaczął się ładować.';
start.commonMistakes='Przekonanie, że count nie rozróżnia wielkości liter. Przy palindromie uczniowie szukają pary dla środkowej litery.';
const end=lesson.sections.at(-1);
end.teacherNotes='Zapytaj, który test brzegowy wywrócił najwięcej funkcji. Zwykle to wielkość liter albo pusty tekst. Zadaj pytanie na wyjście. Zapowiedz, że na następnej lekcji klasa wykona ręcznie wyszukiwanie wzorca, czyli pracę Ctrl+F.';
for(const s of lesson.sections) for(const a of s.activities) if(a.type==='resultCard') a.sources=[...a.sources.filter(x=>!oldIds.includes(x)),recall.id];

lesson.teacherGuide.summary='Uczeń pisze funkcje zlicz, mniejszy, czy_palindrom i czy_anagram bez gotowych metod i testuje je na przypadkach brzegowych. Karta wyniku obejmuje powtórkę o palindromie i te zadania. Anagram można pominąć przy braku czasu. Pytanie na wyjście: który test brzegowy najczęściej wywraca funkcje na tekstach? Następna lekcja: wyszukiwanie wzorca bez kodu.';
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {...lesson,id:'93',grade:1,order:55,title:"Programowanie wybranych algorytmów na tekstach"};
export default normalizeLessonReferences(referencedLesson);
