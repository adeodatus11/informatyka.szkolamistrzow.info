// Klasa 3: wspólna koncepcja ułamków, bez zmiany bazowej lekcji klasy 2.
import base from './49-fractions.js';
import {choice} from '../schema.js';
const sections=base.sections.map(s=>({...s,activities:s.activities.map(a=>({...a}))}));
const old=sections[0].activities.map(a=>a.id);
sections[0]={...sections[0],
 intro:'Przepis na naleśniki. Kolega mówi: „1/2 + 1/3 = 2/5, dodajesz górę i dół”. Mama mówi, że wyjdzie prawie pełna szklanka. Kto ma rację? Sprawdzisz to w trzecim etapie. Najpierw dwa pytania z poprzedniej lekcji.',
 reading:{title:'Dwa narzędzia na dziś: NWD i NWW',paragraphs:[
  'NWD to największy wspólny dzielnik. Dzielniki 12 to 1, 2, 3, 4, 6 i 12. Dzielniki 20 to 1, 2, 4, 5, 10 i 20. Największy wspólny to 4, więc NWD(12, 20) = 4. Przyda się do skracania ułamków.',
  'Szybciej działa algorytm Euklidesa. Dzielisz większą liczbę przez mniejszą, a potem mniejszą przez resztę. Powtarzasz, aż reszta wyniesie 0. NWD to liczba, przez którą dzielisz na końcu.',
  'NWW to najmniejsza wspólna wielokrotność. Dla 6 i 8 wypisujesz 6, 12, 18, 24 oraz 8, 16, 24, więc NWW = 24. Ze wzoru: 6 · 8 : NWD = 48 : 2 = 24. Przyda się do wspólnego mianownika.'],
  example:{question:'Przykład rozwiązany: NWD(12, 20) algorytmem Euklidesa.',answer:'20 : 12 = 1 reszta 8. Teraz 12 : 8 = 1 reszta 4. Teraz 8 : 4 = 2 reszta 0, więc koniec. Ostatnie dzielenie było przez 4, dlatego NWD = 4.'}},
 activities:[
  choice('g3-89-r1','Zapis szesnastkowy FF i zapis dziesiętny 255 to:',['Dwie różne liczby','Ta sama liczba, inny zapis','Dwa napisy bez żadnego związku'],[1],'15 · 16 + 15 = 255. Podstawa systemu zmienia zapis, nie wartość. Tak samo skrócenie ułamka zmienia tylko jego zapis.','Cyfra F oznacza 15. Policz 15 · 16 + 15 i porównaj wynik z liczbą dziesiętną z pytania.'),
  choice('g3-89-r2','Funkcja z_systemu("2", 2) z poprzedniej lekcji zwraca None, czyli „brak wyniku”. Dlaczego?',['Bo liczba 2 jest parzysta, a nie nieparzysta','Bo jeden znak to za krótki zapis liczby','Bo w systemie dwójkowym nie ma cyfry 2'],[2],'Przy podstawie 2 są tylko cyfry 0 i 1. Program najpierw sprawdza dane. Przy ułamkach też to zrobisz, bo mianownik nie może być zerem.','Druga liczba w nawiasie to podstawa systemu. Wypisz cyfry, których wolno użyć przy tej podstawie.')],
 teacherNotes:'Hak: zapytaj, kto ma rację, kolega (2/5) czy mama (prawie szklanka). Głosowanie ręką, bez rozstrzygania. Potem dwa pytania z poprzedniej lekcji, bez notatek. Klasa nie miała w tym cyklu osobnej lekcji o NWD. Pokaż na tablicy NWD(12, 20) z ramki i nie zakładaj, że uczniowie znają tę metodę.'};
for(const s of sections)for(const a of s.activities)if(a.type==='resultCard')a.sources=[...a.sources.filter(id=>!old.includes(id)),'g3-89-r1','g3-89-r2'];
sections[1].teacherNotes='Najpierw policz na głos NWD(20, 30) Euklidesem i skróć 20/30 do 2/3. Zadania w symulatorze uczeń robi już sam. Jeśli większość dzieli tylko licznik, wróć do przykładu z tablicy. '+sections[1].teacherNotes;
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {...base,id:'89',grade:3,order:26,title:'Działania na ułamkach z wykorzystaniem NWD i NWW',sections,teacherGuide:{...base.teacherGuide,preparation:'Wprowadź NWD i NWW na przykładzie z pierwszego etapu. Nie zakładaj, że klasa zna je z klasy 2. '+base.teacherGuide.preparation,summary:'Uczeń poznaje NWD i NWW, a potem skraca, dodaje, odejmuje i mnoży ułamki w symulatorze „Laboratorium liczb” (4 tryby po 6 pkt). Do tego 3 pytania. Karta wyniku: maks. 27 pkt. Na następnej lekcji zapisze te same kroki w Pythonie.'},exitTicket:'Skracasz ułamki przez NWD, a dodajesz i odejmujesz przez wspólny mianownik, czyli NWW. Umiesz przeliczyć przepis, sprawdzić podwójny rabat i policzyć mieszankę. Na następnej lekcji zapiszesz te kroki w Pythonie.'};
export default normalizeLessonReferences(referencedLesson);
