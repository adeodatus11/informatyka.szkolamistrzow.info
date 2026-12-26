// Klasa 2: ponowne użycie lekcji 25 (klasa 3) — ta sama treść i projektant kwerend z bazą „Zawody”.
// Pliku 25 nie zmieniamy. Zmiany dla klasy 2: pytania powtórkowe z lekcji 44 (zawody pływackie),
// opis dla nauczyciela (w klasie 2 to pierwsze spotkanie z projektantem kwerend),
// praca domyślnie samodzielna bez sprawdzania w parach (decyzja nauczyciela 14.10.2026).
import base from './25-queries-zawody.js';

const sections=base.sections.map(s=>{
 if(s.id==='start')return {...s,
  teacherNotes:'Klasa pierwszy raz spotyka kwerendy, więc przeczytajcie razem przykład ze sklepem z butami. Potem uczniowie sami odpowiadają na trzy pytania: o sortowanie, o klucz obcy i o typ pola czas. Dwa ostatnie to powtórka z poprzedniej lekcji o bazie Zawody.',
  activities:s.activities.map(a=>a.id==='zq-type'?{...a,question:'Powtórka z lekcji o zawodach: jakiego typu jest pole czas, skoro wpisujemy 32,46?'}:a)};
 if(s.id==='l2')return {...s,
  teacherNotes:'Zacznij od pytania, z których tabel pochodzą kolumny zlecenia 2A, i razem dodajcie trzy tabele. Widok SQL pokaż tylko osobom, które zaliczyły już dwa zlecenia. Na koniec zapytaj, u kogo na podium pojawiła się Alicja Kaczmarek.'};
 if(s.id==='l3')return {...s,grouping:'solo',
  teacherNotes:'To poziom dla osób, które mają zaliczony poziom 2. Pozostali kończą zlecenia z poziomu 2, a grupowanie poznają przy bazie Stomatolog. Przed zleceniem 3A zapytaj, ile wierszy powinno wyjść (8, bo tyle jest konkurencji).'};
 return s;
});

import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 ...base,
 id:'45',grade:2,order:9,
 format:{...base.format,
  grouping:'Praca samodzielna przy komputerze.'},
 teacherGuide:{...base.teacherGuide,
  preparation:'Otwórz etap 2 na projektorze. W klasie 2 to pierwsze spotkanie z projektantem kwerend (ten sam wróci przy bazie Stomatolog). Baza „Zawody” z poprzedniej lekcji: Zawodnicy 1–∞ Wyniki ∞–1 Konkurencje. Czas to Liczba w sekundach z setnymi (32,46); dyskwalifikacja to Krótki tekst „tak”/„nie”. Pułapki zleceń: w podium 50 m dowolnym dziewcząt najlepszy czas ma zdyskwalifikowana Alicja Kaczmarek (trzeba <> "tak"); w rekordach konkurencji potrzebne jest Min, nie Maks, i warunek „Gdzie” na dyskwalifikacji; Dawid Baran jest w 2C, ale ma rocznik 2009.',
  summary:'Karta wyniku: maks. 22 pkt (4 pytania + 3 poziomy po 6 pkt). Poproś ucznia o Widok SQL podium (zlecenie 2A) i wskazanie ORDER BY oraz warunku na dyskwalifikacji. Efekt lekcji to „Oficjalne wyniki zawodów” na karcie wyniku.'},
 sections
};
export default normalizeLessonReferences(referencedLesson);
