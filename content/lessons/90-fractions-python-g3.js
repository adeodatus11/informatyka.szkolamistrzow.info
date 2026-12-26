// Klasa 3: implementacja po koncepcyjnej lekcji 89.
import base from './50-fractions-python.js';
import {choice} from '../schema.js';
const sections=base.sections.map(s=>({...s,activities:s.activities.map(a=>({...a}))}));
const old=sections[0].activities.map(a=>a.id);
sections[0]={...sections[0],
 intro:'Na poprzedniej lekcji liczyłeś porcje krok po kroku. Dziś te same kroki zapiszesz w Pythonie. Twój kalkulator poradzi sobie też z minusem i z zerem w mianowniku. Najpierw dwa pytania powtórkowe, bez notatek.',
 activities:[
  choice('g3-90-r1','Skracasz ułamek 20/30 i chcesz skończyć w jednym kroku. Przez co dzielisz licznik i mianownik?',['Przez 10, czyli NWD(20, 30)','Przez 60, czyli NWW(20, 30)','Przez 2, bo obie liczby są parzyste'],[0],'20 : 10 = 2, a 30 : 10 = 3, więc od razu masz 2/3. Po dzieleniu przez 2 zostaje 10/15 i trzeba skracać dalej.','Podziel licznik i mianownik przez każdą z tych liczb. Po którym dzieleniu nic już nie da się skrócić?'),
  choice('g3-90-r2','Ile to jest 1/4 + 1/6?',['2/10','5/12','1/12'],[1],'NWW(4, 6) = 12. Po rozszerzeniu masz 3/12 + 2/12, czyli 5/12.','Znajdź wspólny mianownik dla czwartych i szóstych części. Rozszerz oba ułamki i dopiero wtedy dodaj liczniki.')],
 teacherNotes:'Powtórka bez notatek. Po odpowiedzi uczeń czyta wyjaśnienie i w razie pomyłki poprawia. Gdy ktoś wybierze 2/10, narysuj dwa paski: dodał mianowniki, a wynik wyszedł mniejszy niż samo 1/4.',
 commonMistakes:'Dodawanie liczników i mianowników osobno: 1/4 + 1/6 = 2/10.'};
const skroc=sections.find(s=>s.id==='skroc');
skroc.intro='Pierwsza funkcja kalkulatora. Funkcja nwd jest już gotowa w edytorze i liczy NWD, przez który skracałeś ułamki na poprzedniej lekcji. Dopisz trzy brakujące kroki: minus do licznika, NWD, dzielenie. Zanim klikniesz „Sprawdź”, zapisz na kartce, co zwróci skroc(1, -2).';
for(const s of sections)for(const a of s.activities)if(a.type==='resultCard')a.sources=[...a.sources.filter(id=>!old.includes(id)),'g3-90-r1','g3-90-r2'];
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {...base,id:'90',grade:3,order:27,title:'Skracanie i działania arytmetyczne na ułamkach',sections,
 teacherGuide:{...base.teacherGuide,
  preparation:'Pytania startowe: 20/30 skracasz przez 10 do 2/3, a 1/4 + 1/6 = 5/12. '+base.teacherGuide.preparation,
  summary:'Wersja dla klasy 3, po lekcji o działaniach na ułamkach z NWD i NWW. Testy obejmują zero w liczniku, minus i mianownik 0. '+base.teacherGuide.summary}};
export default normalizeLessonReferences(referencedLesson);
