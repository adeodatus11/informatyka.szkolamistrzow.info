// Klasa 3: ponowne użycie lekcji 05 (klasa 2) — ta sama treść i ten sam symulator gabinetu.
// Kopiujemy sekcje lekcji 05, dodajemy schemat pracy, pytanie powtórkowe z lekcji o zawodach
// pływackich, wyjaśnienia (z notatek lekcji 05) i własną kartę wyniku (zastępuje kartę z lekcji 05).
import base from './05-dental-database.js';
import {additionalNotes} from '../notes-grades-2-3.js';
import {choice} from '../schema.js';

const notes=additionalNotes['05']||{};
const recall=choice('db-g3-recall','Powtórka z bazy Zawody: w tabeli Wyniki pole id_zawodnika to…',['klucz główny, inny w każdym wierszu Wyników','klucz obcy, numer wiersza z tabeli Zawodnicy','zwykłe pole tekstowe z nazwiskiem zawodnika'],[1],'Jeden zawodnik ma kilka startów, więc jego numer powtarza się w tabeli Wyniki. Nie rozróżnia startów, tylko mówi, kto płynął.','Emilia startowała trzy razy. Ile razy jej numer stoi w tabeli Wyniki i gdzie sprawdzisz jej nazwisko?');

const sections=base.sections.map(s=>{
 const copy={...s,activities:[...s.activities],grouping:s.grouping||({start:'class',model:'class',check:'solo',create:'solo',query:'solo',summary:'solo'})[s.id]};
 if(notes[s.id])copy.reading=notes[s.id];
 if(s.id==='start'){copy.activities=[recall,...copy.activities];copy.teacherNotes='Zacznij od pytania powtórkowego z bazy Zawody (klucz obcy). '+s.teacherNotes;}
 // Lekcja 05 ma już własną kartę wyniku — w klasie 3 zastępujemy ją kartą z pytaniem powtórkowym (jedna karta).
 if(s.id==='summary')copy.activities=[...copy.activities.filter(a=>a.type!=='resultCard'),{type:'resultCard',id:'result',title:'Karta wyniku: baza gabinetu',sources:['db-g3-recall','db-problem','db-fields','db-result','db-relation','db-exit'],badges:[
  {min:0,name:'Recepcja na zastępstwie',text:'Pacjenci mieszają się z terminami. Wróć do etapu „Sprawdź”, tam się rozdzielają.'},
  {min:0.5,name:'Pewna ręka w rejestracji',text:'Tabele i relacja działają. Jeszcze pewność przy kluczach i gabinet jest Twój.'},
  {min:0.85,name:'Szef recepcji',text:'Pacjent raz, wizyty wiele razy, relacja pilnuje porządku. Poniedziałkowy plan w sekundę.'}
 ],selfCheck:base.objectives,note:base.sections.find(x=>x.id==='summary').activities.find(a=>a.type==='resultCard')?.note}];
 return copy;
});

import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 ...base,
 id:'23',grade:3,order:6,
 tags:['Tabele','Klucze','Relacje'],
 format:{
  name:'Symulacja pracy recepcji',
  student:'Stawiasz bazę dla gabinetu stomatologicznego: projektujesz dwie tabele, łączysz je relacją, wpisujesz pacjentów i wizyty, a potem szukasz terminów tak, jak robi to recepcja. Efekt: działająca baza z planem dnia.',
  teacher:'Model → sprawdzenie → praca w symulatorze. Etap 2: nauczanie jawne na przykładzie kina (Filmy i Seanse). Uczniowie znają te pojęcia z bazy Zawody, więc tempo może być szybsze. Etap 3: dopasowanie pól do ról z informacją zwrotną. Etapy 4–5: symulator sprawdza strukturę, dane i wyszukiwania; błędy (zły klucz, pacjent 99, zła data) są odrzucane z komunikatem, a uczeń poprawia rekord. Karta wyniku liczy pytania i dopasowanie; wykonanie w symulatorze oceniasz na ekranie ucznia.',
  grouping:'Praca samodzielna, każdy w swoim symulatorze. Wspólne są tylko krótkie rozmowy z całą klasą na początku i na końcu.',
  methods:[
   {name:'Nauczanie jawne',url:'https://metodyka.covepolska.pl/metoda-nauczanie-jawne.html'},
   {name:'Feedback prowadzący do poprawy',url:'https://metodyka.covepolska.pl/metoda-feedback-poprawa.html'},
   {name:'Retrieval practice',url:'https://metodyka.covepolska.pl/metoda-retrieval-practice.html'}
  ]
 },
 sections
};
export default normalizeLessonReferences(referencedLesson);
