// Ponowne użycie bez zmiany lekcji bazowej. Powtórka z właściwej ścieżki klasy 1.
import base from './53-text-algorithms.js';
import {choice} from '../schema.js';
const adapt = value => typeof value === 'string' ? value.replace(/klas(?:a|ie|y) 3/g, 'klasie 1').replace(/lekcj[aię] (?:53|54|55|56|57)\b/g, 'poprzedniej lekcji').replace(/tematy 18–20/g,'następne tematy o tekstach') : Array.isArray(value) ? value.map(adapt) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k,v])=>[k,adapt(v)])) : value;
const lesson=adapt(base);
const start=lesson.sections[0];
const oldIds=start.activities.filter(a=>a.type==='choice').map(a=>a.id);
const recall=choice('92-recall','Powtórka: zmienna nick ma wartość "Kasia". Co odczyta nick[0]?',['Długość nicku, czyli 5','Pierwszy znak, czyli K','Ostatni znak, czyli a'],[1],'Indeksy w tekście liczysz od zera, tak samo jak na liście. nick[0] to K, a ostatni znak odczytasz przez nick[-1].','Od jakiej liczby zaczynają się indeksy? Sprawdź, która litera stoi na tej pozycji.');
start.activities=[recall,...start.activities.filter(a=>a.type!=='choice')];
start.intro='Codziennie korzystasz z algorytmów na tekstach: Ctrl+F w regulaminie, lista kontaktów, wyszukiwarka w czacie, gra, która odrzuca Twój nick. Dziś zobaczysz bez pisania kodu, co robią w środku. Najpierw jedno pytanie z poprzedniej lekcji, bez notatek.';
start.teacherNotes='Zapytaj, czy „Kobyła ma mały bok” to palindrom dla człowieka i dla komputera. Zbierz szybkie głosy i zostaw bez odpowiedzi, bo pytanie wróci w etapie 3. Potem powtórka o indeksach: każdy odpowiada bez notatek, a po błędzie czyta wyjaśnienie i poprawia.';
const end=lesson.sections.at(-1);
end.intro='Zbierasz punkty z powtórki, trzech symulatorów i zastosowań. Zaznacz samoocenę i pokaż kartę nauczycielowi. Na następnej lekcji zliczanie, porównywanie i palindrom zapiszesz w Pythonie.';
end.teacherNotes='Pytanie na wyjście dla całej klasy: „aaaa” i wzorzec „aa”. Ile okien, ile porównań, ile wystąpień? (3 okna, 6 porównań, 3 wystąpienia: 0, 1 i 2). Zapowiedz, że następnym razem część tych algorytmów klasa zapisze w Pythonie. Uczniowie fotografują kartę albo pokazują ją.';
end.commonMistakes='Odpowiedź „2”, czyli liczenie bez nakładania. Zostaw to jako zagadkę: gdy klasa zapisze ten algorytm w Pythonie, zobaczy, że gotowa metoda count też powie 2.';
for(const s of lesson.sections) for(const a of s.activities) if(a.type==='resultCard') a.sources=[...a.sources.filter(x=>!oldIds.includes(x)),recall.id];

lesson.teacherGuide.summary='Uczeń porównuje teksty kodami znaków, zlicza znak, sprawdza palindrom i anagram, a wyszukiwanie wzorca wykonuje krok po kroku. Karta wyniku obejmuje powtórkę o indeksach, trzy symulatory i zastosowania. Pytanie na wyjście: ile wystąpień „aa” jest w „aaaa”? Następna lekcja: te algorytmy w Pythonie.';
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {...lesson,id:'92',grade:1,order:54,title:"Wybrane algorytmy na tekstach"};
export default normalizeLessonReferences(referencedLesson);
