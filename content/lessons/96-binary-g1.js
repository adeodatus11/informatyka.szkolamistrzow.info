// Klasa 1: sam system dwójkowy z lekcji 06 (bez modelu komputera), z własnymi wyjaśnieniami i kartą wyniku.
import base from './06-binary-computer.js';
import {choice} from '../schema.js';
import {normalizeLessonReferences} from '../lesson-references.js';

const start={...base.sections[0],duration:4,title:'Dwa symbole, wiele wartości',
 intro:'Komputer zapisuje wynik gry, obraz i tekst bitami. Nauczysz się czytać i tworzyć liczby zapisane zerami i jedynkami.',
 reading:{title:'Zero pomija wagę, jedynka ją dodaje',paragraphs:[
  'Bit to jedna cyfra: 0 albo 1. Każde miejsce w liczbie ma swoją wagę. Od prawej są to 1, 2, 4, 8, 16, a każda następna jest dwa razy większa.',
  'Dodajesz tylko te wagi, przy których stoi jedynka. Zapis 110 to 4 + 2 = 6, a nie sto dziesięć.']},
 activities:[
  choice('96-recall','Funkcja znajdz_wszystkie z poprzedniej lekcji zbiera w liście miejsca wszystkich trafień. Co zwróci, gdy w tekście „kot” szukasz słowa „pies”?',['None','Pustą listę []','Liczbę 0'],[1],'Funkcja zaczyna od pustej listy i dopisuje do niej tylko trafienia. Słowa „pies” tu nie ma, więc lista zostaje pusta.','Od czego funkcja zaczyna, zanim znajdzie pierwsze trafienie? Tego później nikt nie zmienił.')
 ],
 teacherNotes:'Najpierw powtórka bez notatek z wyszukiwania wzorca. Potem pokaż wagi 8, 4, 2, 1 i odczytajcie razem 1010 jako 8 + 2. Przy błędzie wróć do jednej wagi i daj nową próbę.',
 askStudents:'Jaką wartość ma zapis dwójkowy 1010?',
 expectedAnswers:'10, bo włączone są wagi 8 oraz 2. Zera pomijają wagi 4 i 1.',
 commonMistakes:'Czytanie 1010 jako tysiąc dziesięć. Poproś o zapisanie wag nad cyframi.',
 optionalExtension:'Zapytaj, ile to jest 1111₂, i poproś o wyjaśnienie bez dodawania: o jeden mniej niż 16, czyli 15.'};

const read={...base.sections[3],duration:13,title:'Odczytaj liczbę z wag bitów',
 intro:'Kliknij obie karty i sprawdź przykład. Potem odczytasz dwie liczby sam.',
 reading:{title:'Trzy kroki odczytu',paragraphs:[
  'Podpisz pod cyframi wagi od prawej: 1, 2, 4, 8 i dalej. Zaznacz wagi, przy których stoi jedynka. Dodaj je do siebie.',
  'Przykład: w 1001₂ jedynki stoją przy wagach 8 i 1, więc liczba ma wartość 8 + 1 = 9.',
  'Mała dwójka na dole mówi: to zapis dwójkowy. Mała dziesiątka, jak w 9₁₀, oznacza zwykły system dziesiętny.']}};

const write={...base.sections[4],duration:15,
 intro:'Teraz w drugą stronę: ze zwykłej liczby robisz zera i jedynki. Wybierz jeden z dwóch sposobów, a wynik zawsze sprawdź sumą wag.',
 reading:{title:'Dwa sposoby na liczbę 37',paragraphs:[
  'Sposób z wagami. Szukasz największej wagi, która się mieści, i odejmujesz ją: 37 − 32 = 5. Powtarzasz: 5 − 4 = 1, a potem 1 − 1 = 0. Jedynki stoją przy wagach 32, 4 i 1.',
  'Sposób z resztami. Dzielisz przez 2, aż wyjdzie 0, i zapisujesz reszty. Dla 37 dostajesz kolejno 1, 0, 1, 0, 0, 1. Czytasz je od ostatniej: 100101.',
  'Bajt ma osiem miejsc, więc brakujące zera dopisujesz z lewej: 00100101₂. Wartość się od tego nie zmienia.']}};

const summary={...base.sections[5],duration:13,title:'Ile liczb zmieści się na ośmiu bitach?',
 intro:'Liczba możliwych układów i największa wartość to dwie różne rzeczy. Sprawdź to najpierw na dwóch bitach, a potem na całym bajcie.',
 reading:{title:'Zero też zajmuje jeden układ',paragraphs:[
  'Dwa bity dają cztery układy: 00, 01, 10, 11. To liczby 0, 1, 2 i 3. Układów jest 4, ale największa liczba to 3.',
  'Każdy następny bit podwaja liczbę układów: trzy bity dają 8, cztery dają 16. Bajt ma osiem bitów, więc policzysz go tak samo.',
  'Określenie „bez znaku” oznacza liczby od zera w górę, bez minusów.']}};
summary.activities=summary.activities.filter(a=>a.id!=='cpu-exit').map(a=>a.type!=='resultCard'?a:{...a,
 title:'Karta wyniku: liczby w zerach i jedynkach',
 sources:['binary-read','binary-zero','binary-write','binary-second','binary-range','binary-byte'],
 badges:[
  {min:0,name:'Kalkulator na korbkę',text:'Zera i jedynki jeszcze się mieszają. Wypisz wagi od 1 do 128 i odczytaj jedną liczbę jeszcze raz.'},
  {min:0.5,name:'Tłumacz binarny',text:'Czytasz i zapisujesz liczby dwójkowo. Sprawdź jeszcze, co mieści się w jednym bajcie.'},
  {min:0.85,name:'Mistrz ośmiu bitów',text:'Zamieniasz liczby w obie strony i wiesz, skąd bierze się 255.'}]});

const referencedLesson = {...base,id:'96',grade:1,order:58,title:'System dwójkowy',topic:'Bit, wagi bitów, zamiana liczb między systemem dziesiętnym i dwójkowym, zakres bajtu',
 subtitle:'Odczytaj bity i zapisz wynik gry w systemie dwójkowym.',
 format:{name:'Wagi bitów: przykład, próba, kontrola',
  student:'Pracujesz sam. Najpierw odczytujesz liczby z zer i jedynek, potem sam je zapisujesz. Każdy wynik sprawdzasz sumą wag na kartce.',
  teacher:'Pokaż 13 = 8 + 4 + 1. Zakryj przykład i daj 10. Po błędzie wróć do jednej wagi, potem uczeń poprawia własny zapis. Na końcu wróćcie do zera i największej liczby w bajcie.',
  grouping:'Samodzielnie. Kto woli, podpisuje wagi na pasku papieru.',
  methods:[{name:'Modelowanie',url:'https://metodyka.covepolska.pl/metoda-modelowanie.html'},{name:'Przypominanie i powroty',url:'https://metodyka.covepolska.pl/metoda-przypominanie-i-powroty.html'}]},
 objectives:['Odczytuję wagi bitów od prawej.','Zapisuję liczbę jako sumę potęg dwójki.','Rozpoznaję zakres jednego bajtu.'],
 teacherGuide:{
  preparation:'Zapisz na tablicy wagi 128, 64, 32, 16, 8, 4, 2, 1. Lekcja jest bez kodu. Klucz: 00010110₂ = 22, 00101₂ = 101₂ = 5, 19 = 00010011₂, 42 = 00101010₂, 26 = 00011010₂, największa liczba w bajcie to 255, a 3 bajty to 24 bity. Powtórka na starcie dotyczy funkcji znajdz_wszystkie z poprzedniej lekcji.',
  summary:'Uczeń odczytuje i zapisuje liczby dwójkowo, wyjaśnia zera z lewej strony i podaje zakres bajtu. Na kartce zostaje pełne rozpisanie liczby 26 ze sprawdzeniem.'},
 sections:[start,read,write,summary],
 exitTicket:'Umiesz odczytać i zapisać liczbę zerami i jedynkami, a wynik sprawdzisz sumą wag. Na następnej lekcji poznasz krótszy zapis: szesnastkowy.'};
export default normalizeLessonReferences(referencedLesson);
