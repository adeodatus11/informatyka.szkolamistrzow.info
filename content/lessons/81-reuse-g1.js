// Ponowne użycie bez zmiany lekcji bazowej. Powtórka z właściwej ścieżki klasy 1.
import base from './54-python-strings.js';
import {choice} from '../schema.js';
const adapt = value => typeof value === 'string' ? value.replace(/klas(?:a|ie|y) 3/g, 'klasie 1').replace(/lekcj[aię] (?:53|54|55|56|57)\b/g, 'poprzedniej lekcji').replace(/tematy 18–20/g,'następne tematy o tekstach') : Array.isArray(value) ? value.map(adapt) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k,v])=>[k,adapt(v)])) : value;
const lesson=adapt(base);
const start=lesson.sections[0];
const oldIds=start.activities.filter(a=>a.type==='choice').map(a=>a.id);
const recall=choice('81-recall','Powtórka: co odda sorted([3, 1, 2])?',['[1, 2, 3]','[3, 1, 2]','6'],[0],'sorted buduje nową listę, ułożoną od najmniejszej liczby. Liczbę 6 dałoby sum, bo dodaje elementy.','Na poprzedniej lekcji ta funkcja układała wyniki turnieju. Od której liczby zaczyna?');
start.activities=[recall,...start.activities.filter(a=>a.type!=='choice')];
start.intro='Każda aplikacja obrabia tekst: poprawia „aNNa noWAK” na „Anna Nowak”, chowa numer karty za gwiazdkami, odrzuca nick ze spacją. Dziś napiszesz to w Pythonie, po kilka linii. Najpierw jedno pytanie z poprzedniej lekcji, bez notatek.';
start.teacherNotes='Pokaż na projektorze dwa ekrany z życia: formularz z „aNNa noWAK” i płatność z „**** 1234”. Zapytaj, kto napisał kod, który to poprawia. Potem krótka powtórka o listach, bez notatek. Po błędzie uczeń czyta wyjaśnienie i poprawia odpowiedź. Na koniec wszyscy przechodzą do etapu 2, żeby Python zaczął się ładować.';
lesson.format.teacher=lesson.format.teacher.replace('Lekcja dla klasy, która nie programowała od dłuższego czasu. ','Klasa zna już listy i funkcje. Pokaż, że indeksy, wycinki i pętla działają na napisie tak samo. ');
const end=lesson.sections.at(-1);
end.teacherNotes='Zbierz wnioski: która metoda najbardziej się przydała i co zaskoczyło. Zwykle jest to −1 z find albo indeks od zera. Zadaj pytanie na wyjście. Zapowiedz, że na następnej lekcji klasa zobaczy bez kodu, jak działa Ctrl+F i lista kontaktów.';
for(const s of lesson.sections) for(const a of s.activities) if(a.type==='resultCard') a.sources=[...a.sources.filter(x=>!oldIds.includes(x)),recall.id];

lesson.teacherGuide.summary='Uczeń odczytuje znaki i wycinki napisu, używa metod tekstu, przechodzi pętlą po znakach i pisze krótkie funkcje: maskowanie karty, poprawianie imienia, inicjały i sprawdzanie nicku. Karta wyniku obejmuje powtórkę o listach i te zadania. Pytanie na wyjście: dlaczego s.upper() nie zmienia napisu s? Następna lekcja: algorytmy na tekstach bez kodu.';
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {...lesson,id:'81',grade:1,order:53,title:"Dane tekstowe w języku Python"};
export default normalizeLessonReferences(referencedLesson);
