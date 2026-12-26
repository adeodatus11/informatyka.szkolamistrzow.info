import {note, choice} from '../schema.js';

const lab=(mode,id,label)=>({type:'numberLab',id,mode,label});

import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 id:'49',grade:2,order:23,title:'Działania na ułamkach zwykłych z wykorzystaniem NWD i NWW',
 subtitle:'Przepis na 4 osoby, a gości 6. Mieszanka 1:50 do kosiarki. Rabat na rabat, który wcale nie daje 45%. Ułamki z NWD i NWW ogarniesz na prawdziwych przykładach.',
 topic:'Skracanie przez NWD, wspólny mianownik przez NWW, dodawanie, odejmowanie i mnożenie ułamków',icon:'hash',tags:['skracanie','wspólny mianownik','proporcje'],duration:45,
 curriculum:'Informatyka – liceum/technikum · I.2.a (działania na ułamkach z wykorzystaniem NWD i NWW), I.1 (kroki rozwiązania problemu), I.3 (sprawdzanie wyniku na przykładowych danych) — algorytm wykonywany krok po kroku, bez programowania; kod na następnej lekcji',
 format:{
  name:'Przypadki z kuchni i warsztatu: przykład → próba → przypadek z zawodu',
  student:'Każde działanie poznajesz na sytuacji z życia: przepis, pizza, rabat w sklepie, mieszanka do kosiarki, farba u fryzjera. Symulator prowadzi algorytm krok po kroku (NWD, NWW, liczniki, wynik) i pokazuje ułamki na paskach, więc od razu widać, gdy wynik jest niemożliwy. Efekt: przeliczysz przepis, rabat i mieszankę bez zgadywania.',
  teacher:'Rdzeń to przypadki z życia i zawodu (problem, projekt, przypadek): każdy etap zaczyna się od sytuacji, a algorytm (NWD → skrócenie, NWW → rozszerzenie → dodanie → skrócenie) jest narzędziem do jej rozwiązania. Pierwsze zadanie w każdym trybie to przykład rozwiązany w małych krokach, kolejne mają mniej podpowiedzi. Symulator daje feedback prowadzący do poprawy: rozpoznaje typowy błąd 1/2 + 1/3 = 2/5 i pokazuje go na pasku jako mniejszy od 1/2, a wynik nieskrócony przyjmuje dopiero po skróceniu (bez kary). Twoja rola: na starcie każdego etapu 1 minuta rozmowy o sytuacji, potem krążysz i pytasz „ile to części całości?”.',
  grouping:'Samodzielnie, każdy w swoim symulatorze. Para tylko jako opcja przy mieszankach (etap 5) — porównanie wyników przed wpisaniem, ale każdy wpisuje u siebie.',
  methods:[
   {name:'Problem, projekt i przypadek',url:'https://metodyka.covepolska.pl/metoda-problem-projekt-przypadek.html'},
   {name:'Przykłady rozwiązane',url:'https://metodyka.covepolska.pl/metoda-przyklady-rozwiazane.html'},
   {name:'Feedback prowadzący do poprawy',url:'https://metodyka.covepolska.pl/metoda-feedback-poprawa.html'},
   {name:'Retrieval practice',url:'https://metodyka.covepolska.pl/metoda-retrieval-practice.html'}
  ]
 },
 objectives:['Skracam ułamek w jednym kroku, dzieląc licznik i mianownik przez NWD.','Dodaję i odejmuję ułamki, sprowadzając je do wspólnego mianownika równego NWW mianowników.','Mnożę ułamki (przepis, rabat na rabat) i skracam wynik.','Zamieniam proporcję (1:50, 1:1,5) na ułamek całości i liczę ilości składników.'],
 materials:['Komputer z przeglądarką — jeden na osobę. Symulator „Laboratorium liczb” (tryb ułamków) działa bez instalacji i bez logowania.','Opcjonalnie: kartka do rachunków na boku'],
 teacherGuide:{
  preparation:'Klucz: 18/24 = 3/4 (NWD 6), 45/60 = 3/4 (NWD 15), 40/100 = 2/5 (NWD 20); 1/2 + 1/3 = 3/6 + 2/6 = 5/6; 3/4 − 1/6 = 9/12 − 2/12 = 7/12; 1/4 + 1/12 = 4/12 = 1/3; 2/3 · 3/2 = 1 (szklanka mąki dla 6 osób); rabat −1/4 i −1/5: płacisz 3/4 · 4/5 = 3/5, łączny rabat 2/5 = 40%; 1/2 · 2/3 = 1/3; mieszanka 1:50 — olej to 1/51 całości, 100 ml oleju na 5 l benzyny; farba 1 : 1,5 = 2 : 3, farba to 2/5 miski, 60 ml farby + 90 ml utleniacza; 2/3 l + 1/4 l = 11/12 l. Proporcje mieszanek to przykłady — w pracy zawsze obowiązuje instrukcja producenta.',
  summary:'Uczeń wykonuje algorytmy na ułamkach w 4 trybach symulatora (po 6 pkt) i odpowiada na 3 pytania. Karta wyniku: maks. 27 pkt. Pytanie na wyjście: dlaczego 1/2 + 1/3 to nie 2/5? Na następnej lekcji te same kroki zapiszesz w Pythonie jako kalkulator ułamków.'
 },
 sections:[
  {id:'start',label:'Start',title:'1/2 szklanki mleka + 1/3 szklanki wody = ?',grouping:'class',
   intro:'Przepis na naleśniki. Kolega mówi: „1/2 + 1/3 = 2/5, dodajesz górę i dół”. Mama mówi, że wyjdzie prawie pełna szklanka. Kto ma rację? Sprawdzisz to w trzecim etapie. Najpierw dwa pytania z lekcji o algorytmach na liczbach w Pythonie.',
   reading:{title:'Ułamki = części tej samej wielkości',paragraphs:['Dodawać możesz tylko kawałki tej samej wielkości. Połówka to dwie ćwiartki, więc 1/4 + 1/2 = 1/4 + 2/4 = 3/4. Liczba 4 pasuje do obu ułamków i jest ich wspólnym mianownikiem. Najmniejszy wspólny mianownik to NWW mianowników.','Wynik często da się zapisać prościej, np. 6/8 to 3/4. Skracasz, dzieląc licznik (liczbę nad kreską) i mianownik (pod kreską) przez ich NWD, tutaj przez 2.']},
   ...note(4,'Hak: zapytaj, kto ma rację — kolega (2/5) czy mama (prawie szklanka). Głosowanie ręką, bez rozstrzygania. Rozstrzygnie symulator w etapie 3. Potem dwa pytania powtórkowe z lekcji o nwd i nww w Pythonie, samodzielnie.','Czy 2/5 szklanki to więcej czy mniej niż 1/2 szklanki?','Mniej: 2/5 = 0,4, a 1/2 = 0,5. Po dodaniu wody płynu nie może być mniej niż samo mleko — więc 2/5 to absurd.','Dodawanie liczników i mianowników osobno; przekonanie, że ułamek z większymi liczbami jest „większy” (2/5 > 1/2).','Zapytaj, gdzie w pracy liczą ułamki: kucharz (porcje), fryzjer (proporcje farby), mechanik (mieszanka paliwa).'),
   activities:[
    choice('nf-r1','Powtórka z Pythona: co zwraca nwd(18, 24)?',['6','2','3','72'],[0],'(18, 24) → (24, 18) → (18, 6) → (6, 0): NWD = 6. Dziś to liczba, przez którą skrócisz 18/24.','Funkcja nwd zwraca największą liczbę, która dzieli i 18, i 24 bez reszty. Sprawdź po kolei podane liczby.'),
    choice('nf-r2','Powtórka: nww(4, 6) = 4 · 6 // nwd(4, 6) = ?',['12','24','2','10'],[0],'24 // 2 = 12. Dziś NWW mianowników to wspólny mianownik: czwarte i szóste tniesz na dwunaste.','Najpierw znajdź nwd(4, 6), czyli największą liczbę, która dzieli i 4, i 6. Potem podziel przez nią 24.')
   ]},
  {id:'simplify',label:'Skracanie',title:'Skracanie przez NWD: jeden krok zamiast kilku',grouping:'solo',
   intro:'18 z 24 osób, 45 z 60 minut, 40 ze 100 złotych. Takie ułamki da się zapisać mniejszymi liczbami, a ich wartość się nie zmieni. Pasek pokaże, że to wciąż ta sama część całości.',
   reading:{title:'NWD skraca do końca za jednym razem',paragraphs:['20/30 możesz skracać po kawałku: przez 2 wychodzi 10/15, potem przez 5 wychodzi 2/3. NWD(20, 30) = 10, więc dzieląc od razu przez 10, robisz to w jednym kroku.','Ułamka 2/3 nie skrócisz już bardziej, bo 2 i 3 dzielą się wspólnie tylko przez 1.'],example:{question:'Przykład rozwiązany: skróć 12/18.',answer:'NWD(12, 18) = 6. Licznik: 12 : 6 = 2. Mianownik: 18 : 6 = 3. Wynik: 12/18 = 2/3.'}},
   ...note(7,'Samodzielnie. Pierwsze zadanie prowadzi małymi krokami (przykład rozwiązany), kolejne są takie same w budowie — uczeń widzi wzór. Jeśli ktoś wpisze w NWD wspólny dzielnik mniejszy (2 dla 18 i 24), symulator wyjaśni, dlaczego to nie NWD.','Dlaczego 45 minut to 3/4 godziny?','45/60, NWD = 15, 45 : 15 = 3, 60 : 15 = 4. Trzy kwadranse.','Dzielenie tylko licznika albo tylko mianownika; skracanie przez różne liczby na górze i na dole.','Jaka część doby to Twój sen (np. 8/24)? Skróć.'),
   activities:[lab('simplify','nf-simplify','Laboratorium ułamków · skracanie przez NWD')]},
  {id:'addsub',label:'Dodawanie',title:'Dodawanie i odejmowanie: wspólny mianownik przez NWW',grouping:'solo',
   intro:'Czas rozstrzygnąć spór o naleśniki. Symulator potnie oba ułamki na kawałki tej samej wielkości, a Ty policzysz, ile ich jest razem.',
   reading:{title:'Algorytm dodawania ułamków',paragraphs:['Najpierw znajdź wspólny mianownik, czyli NWW obu mianowników. Potem zapisz oba ułamki z tym mianownikiem. Na końcu dodaj liczniki, a mianownik zostaw bez zmian. Jeśli się da, skróć wynik.','Przy odejmowaniu odejmujesz liczniki: 5/6 − 1/2 = 5/6 − 3/6 = 2/6 = 1/3. Zamiast NWW możesz wziąć iloczyn mianowników. Wynik będzie ten sam, ale liczby większe i więcej skracania.'],example:{question:'Przykład rozwiązany: 1/6 + 1/4.',answer:'NWW(6, 4) = 12. Zamieniasz 1/6: 12 : 6 = 2, więc 1/6 = 2/12. Zamieniasz 1/4: 12 : 4 = 3, więc 1/4 = 3/12. Dodajesz: 2/12 + 3/12 = 5/12. Tego wyniku nie da się skrócić.'}},
   ...note(12,'Najważniejszy etap. Na start 1 minuta: wróć do sporu z haka (2/5 czy prawie szklanka). Uczniowie robią zadanie 1 — kto wpisze 2/5, zobaczy pasek krótszy od samego mleka. Zapytaj klasę: kto się na to złapał? (bez oceniania). Zadanie 3 (trening) wymaga skrócenia wyniku 4/12.','Dlaczego wspólny mianownik dla 1/4 i 1/12 to 12, a nie 48?','Bo 12 dzieli się i przez 4, i przez 12 — to NWW. 48 też zadziała, ale potem trzeba skracać 16/48.','1/2 + 1/3 = 2/5; rozszerzanie tylko mianownika (1/2 = 1/6); zapominanie o skróceniu wyniku.','Policz: 1/2 + 1/3 + 1/6 (= 1 — pełna szklanka).'),
   activities:[lab('addsub','nf-addsub','Laboratorium ułamków · dodawanie i odejmowanie')]},
  {id:'mul',label:'Mnożenie',title:'Mnożenie: przepis na więcej osób i rabat na rabat',grouping:'solo',
   intro:'Mnożenie ułamków jest prostsze niż dodawanie, bo nie potrzebujesz wspólnego mianownika. Przeliczysz przepis na więcej osób i sprawdzisz, ile naprawdę daje podwójny rabat.',
   reading:{title:'Licznik · licznik, mianownik · mianownik',paragraphs:['Pomnóż licznik przez licznik i mianownik przez mianownik, a potem skróć. Np. 3/4 · 2/5 = 6/20 = 3/10.','„Część z czegoś” to też mnożenie. Bluza ma rabat 50%, a przy kasie jeszcze raz 50%. Nie jest za darmo: drugi rabat liczy się od nowej ceny. Płacisz połowę z połowy, czyli 1/2 · 1/2 = 1/4 ceny.']},
   ...note(8,'Samodzielnie. Przy rabacie zapytaj klasę przed liczeniem: „−25% i potem −20% to razem ile?” — większość powie 45%. Symulator pokaże 40%. To realna wiedza konsumencka (promocje „−20% na wszystko, także na przecenione”).','Dlaczego dwa rabaty −25% i −20% to razem 40%, a nie 45%?','Bo drugi rabat liczy się od już obniżonej ceny: płacisz 3/4 · 4/5 = 3/5 ceny.','Szukanie wspólnego mianownika przy mnożeniu; mnożenie „na krzyż” (jak przy porównywaniu).','Przelicz przepis na 2 osoby (mnożysz przez 1/2): ile mąki?'),
   activities:[lab('mul','nf-mul','Laboratorium ułamków · mnożenie')]},
  {id:'mix',label:'Mieszanki',title:'Mieszanki w zawodach: kosiarka, fryzjer, malarz',grouping:'solo',
   intro:'Zła mieszanka może zatrzeć silnik kosiarki albo zepsuć kolor włosów. Policzysz, ile oleju dolać do benzyny, ile utleniacza do farby i ile farby jest w wiadrze malarza.',
   reading:{title:'Proporcja a ułamek całości',paragraphs:['Syrop z wodą w proporcji 1:4 to 1 część syropu na 4 części wody. Razem jest 5 części, więc syrop to 1/5 napoju. Do 800 ml wody dolewasz 800 : 4 = 200 ml syropu.','Proporcję z przecinkiem zamień na liczby całkowite, mnożąc obie strony przez to samo: 1 : 2,5 = 2 : 5. Wtedy pierwszy składnik to 2 z 7 części. W pracy proporcje zawsze bierzesz z instrukcji producenta.']},
   ...note(8,'Samodzielnie, opcjonalnie para porównuje wyniki przed wpisaniem. Kierunki techniczne: mieszanka 1:50 i 1:25 do pił i kosiarek; fryzjerzy: proporcje farby i utleniacza; budowlanka: farby i zaprawy. Podkreśl: liczby z lekcji to przykład, w pracy — instrukcja producenta.','Jaka część mieszanki 1:50 to olej: 1/50 czy 1/51?','1/51 — cała mieszanka ma 1 + 50 = 51 części. 1/50 to stosunek oleju do benzyny.','Mylenie stosunku części (1:50) z ułamkiem całości (1/51); przy farbie liczenie 60 ml jako 1 części.','Ile oleju na 1 litr benzyny przy mieszance 1:25? (40 ml).'),
   activities:[lab('mix','nf-mix','Laboratorium ułamków · mieszanki w zawodach')]},
  {id:'result',label:'Wynik',title:'Twój wynik: ułamki w praktyce',grouping:'solo',
   intro:'Odpowiedz na pytanie końcowe, zaznacz samoocenę i pokaż kartę nauczycielowi. Na następnej lekcji te same kroki zamienisz w kalkulator ułamków w Pythonie.',
   ...note(6,'Pytanie końcowe wraca do haka. Zapowiedz następną lekcję: kalkulator ułamków w Pythonie z nwd i nww.','Dlaczego 1/2 + 1/3 to nie 2/5?','Bo dodajemy kawałki różnej wielkości. Najpierw tniemy na szóste: 3/6 + 2/6 = 5/6. 2/5 jest nawet mniejsze od samego 1/2.','Uczeń wraca do reguły „dodaj górę i dół”. Pokaż mu jeszcze raz paski z etapu 3.','Policz, jaką część tygodnia (168 h) spędzasz w szkole — i skróć.'),
   activities:[
    choice('nf-exit','Dlaczego 1/2 + 1/3 ≠ 2/5?',['Bo połówki i trzecie to kawałki różnej wielkości','Bo 2/5 trzeba jeszcze skrócić przez NWD','Bo liczniki się dodaje, a mianowniki mnoży: 2/6','Bo ułamków o różnych mianownikach nie da się dodać'],[0],'Najpierw tniesz oba ułamki na szóste: 3/6 + 2/6 = 5/6. Wynik 2/5 jest nawet mniejszy od samego 1/2, a przecież coś dodajesz.','Wyobraź sobie pół pizzy i jedną trzecią pizzy. Czy te kawałki są równe? Kiedy wolno je po prostu policzyć razem?'),
    {type:'resultCard',id:'result',title:'Ułamki z NWD i NWW — wynik',sources:['nf-r1','nf-r2','nf-simplify','nf-addsub','nf-mul','nf-mix','nf-exit'],badges:[
     {min:0,name:'Naleśnik z grudkami',text:'Ułamki jeszcze się nie mieszają. Wróć do pasków przy dodawaniu, tam widać każdy kawałek.'},
     {min:0.5,name:'Pomocnik szefa kuchni',text:'Skracasz, dodajesz i przeliczasz przepisy. Jeszcze mieszanki bez pomyłki i stanowisko Twoje.'},
     {min:0.85,name:'Mistrz proporcji',text:'Przepis na 6 osób, 100 ml oleju do kosiarki i rabat, który nie oszuka. Ułamki pracują dla Ciebie.'}
    ]}
   ]}
 ],
 exitTicket:'Skracasz ułamki przez NWD, dodajesz i odejmujesz przez wspólny mianownik = NWW, mnożysz licznik przez licznik i mianownik przez mianownik. Umiesz przeliczyć przepis, sprawdzić podwójny rabat i policzyć mieszankę 1:50.'
};
export default normalizeLessonReferences(referencedLesson);
