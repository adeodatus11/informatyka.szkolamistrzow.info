import {note, choice} from '../schema.js';
import {normalizeLessonReferences} from '../lesson-references.js';

// Klasa 3, temat 25. Konwerter podstaw 2–16 w obie strony i kolor HEX → RGB.
const Z_SYSTEMU = `def z_systemu(s, p):
    if p < 2 or p > 16 or s == "":
        return None
    cyfry = "0123456789ABCDEF"
    wynik = 0
    for znak in s.upper():
        cyfra = cyfry.find(znak)
        if cyfra < 0 or cyfra >= p:
            return None
        wynik = wynik * p + cyfra
    return wynik
`;

const referencedLesson = {
 id:'88',grade:3,order:25,
 title:'Zamiana liczb między systemami pozycyjnymi',
 subtitle:'Zrobisz konwerter podstaw 2–16 i odczytasz kolor zapisany szesnastkowo.',
 topic:'Zamiana liczb na system o podstawie 2–16 i z powrotem, kontrola cyfr, kolor HEX jako trzy liczby RGB',
 icon:'code',tags:['Python','testy','własny algorytm'],duration:45,
 curriculum:'I.1, I.2.a, I.3, II.1, II.2 — algorytm, implementacja i testy.',
 format:{
  name:'Jeden konwerter dla wielu systemów',
  student:'Pracujesz sam. Przerabiasz konwerter z poprzedniej lekcji tak, żeby działał dla każdej podstawy od 2 do 16. Potem układasz funkcję, która czyta zapis z powrotem, i zamieniasz nią kod koloru na trzy liczby.',
  teacher:'Zacznij od dwóch pytań bez notatek. Pokaż na tablicy dzielenie liczby 94 przez 16 i odczyt reszty 14 jako litery E. Dalej uczniowie pracują sami. Gdy test nie przechodzi, daj jedną wskazówkę i czas na poprawę. Przed zadaniem z kolorem uczeń zapisuje krótki plan i w trakcie pracy sprawdza, czy trzeba go zmienić.',
  grouping:'Samodzielnie przy komputerze. Można zapytać sąsiada, ale klawiatury nikt nie przejmuje.',
  methods:[
   {name:'Przypominanie i powroty',url:'https://metodyka.covepolska.pl/metoda-przypominanie-i-powroty.html'},
   {name:'Modelowanie',url:'https://metodyka.covepolska.pl/metoda-modelowanie.html'},
   {name:'Ocenianie kształtujące i poprawa',url:'https://metodyka.covepolska.pl/metoda-ocenianie-ksztaltujace.html'},
   {name:'Metapoznanie',url:'https://metodyka.covepolska.pl/metoda-metapoznanie.html'}
  ]},
 objectives:[
  'Zamieniam liczbę na system o dowolnej podstawie od 2 do 16.',
  'Odrzucam cyfry, które nie należą do wybranego systemu.',
  'Zamieniam szesnastkowy kod koloru na trzy liczby RGB.'
 ],
 materials:['Przeglądarka z edytorem Pythona na stronie; bez konta i instalacji.','Kartka na dzielenie z resztą i plan zadania z kolorem.'],
 teacherGuide:{
  preparation:'Otwórz etap „Podstawa” przed dzwonkiem, żeby Python pobrał się wcześniej. Klucz: 94 = 5E w systemie szesnastkowym; program w etapie „Podstawa” wypisuje C, 15, 15; 255 to FF, 377 (ósemkowo) i 11111111 (dwójkowo); rgb("FF8800") = (255, 136, 0). Umowa na tę lekcję: liczby całkowite od zera w górę, a dla złych danych funkcja zwraca None.',
  summary:'Uczeń ma dwie funkcje: na_system(n, p) i z_systemu(s, p). Druga odrzuca cyfry spoza systemu. Na ich podstawie powstaje rgb(kod), która zamienia kod koloru na trzy liczby albo zwraca None.'},
 sections:[
  {id:'start',label:'Start',title:'FF8800 to trzy liczby',grouping:'solo',
   intro:'Pomarańczowy przycisk na stronie ma w kodzie kolor FF8800. Pod koniec lekcji Twój program zamieni ten zapis na trzy zwykłe liczby. Najpierw dwa pytania z poprzedniej lekcji.',
   reading:{title:'System szesnastkowy ma 16 cyfr',paragraphs:[
    'System dwójkowy ma dwie cyfry, dziesiętny ma dziesięć. Szesnastkowy, po angielsku hex, potrzebuje szesnastu.',
    'Po cyfrze 9 idą więc litery. A znaczy 10, B znaczy 11 i tak dalej aż do F, czyli 15.']},
   ...note(4,'Pytania są bez notatek i bez ocen. Po każdym poproś jedną osobę o wyjaśnienie na liczbie 6 (110₂). Jeśli ktoś myli liczbę 0 z napisem "0", pokaż, że "0" można skleić z innymi cyframi.','Ile cyfr ma system szesnastkowy i jaka jest największa z nich?','Szesnaście, od 0 do F. Największa to F, czyli 15.','Uznanie F za 16. Cyfry liczy się od zera, więc szesnasta z nich ma wartość 15.','Zapytaj, ile cyfr miałby system o podstawie 5 i jaka byłaby największa (5 cyfr, od 0 do 4).'),
   activities:[
    choice('g3-88-r1','Konwerter na system dwójkowy dopisywał każdą nową resztę z lewej strony napisu. Dlaczego?',['Pierwsza reszta to ostatnia cyfra zapisu','Python łączy napisy tylko z lewej strony','Największa reszta musi stać na początku'],[0],'Pierwsza reszta dotyczy pozycji o wadze 1, a ta stoi na końcu. Każda następna reszta ma większą wagę, więc trafia przed nią.','Rozpisz na kartce dzielenie liczby 6 przez 2. Gdzie w zapisie 110 stoi reszta, którą dostałeś najpierw?'),
    choice('g3-88-r2','Co powinna zwrócić funkcja na_dwojkowy(0)?',['Pusty napis ""','Liczbę 0','Napis "0"'],[2],'Funkcja zwraca zapis liczby, a zapis jest napisem. Pętla dla zera nie rusza, dlatego „0” zwracasz osobnym warunkiem.','Dla 13 funkcja zwraca "1101". Jakiego typu jest ten wynik? Zero ma dać wynik tego samego typu.')
   ]},
  {id:'model',label:'Podstawa',title:'Dziel przez 16 zamiast przez 2',grouping:'solo',
   intro:'Metoda z resztami działa w każdym systemie. Zobacz przykład dla 94, a potem przewidź, co wypiszą trzy linie programu.',
   reading:{title:'94 zapisane szesnastkowo to 5E',paragraphs:[
    'Dzielisz przez 16: 94 : 16 = 5, reszta 14. Potem 5 : 16 = 0, reszta 5. Reszty czytasz od ostatniej: 5, 14. Czternaście to jedna cyfra E, więc zapis to 5E.',
    'Skąd program wie, że 14 to E? Ma napis cyfry = "0123456789ABCDEF" i bierze z niego znak o podanym numerze. Numery liczy się od zera, dlatego cyfry[14] to „E”.']},
   ...note(8,'Policz na głos 94 : 16 i zapisz resztę 14. Zapytaj klasę, jaką cyfrą ją zapisać. Potem uczniowie sami przewidują trzy linie programu. Kto pomyli iloraz z resztą, niech sprawdzi mnożeniem: 5 · 16 + 14 = 94.','Czym różni się 94 // 16 od 94 % 16?','94 // 16 to 5, czyli ile pełnych szesnastek się mieści. 94 % 16 to 14, czyli ile zostaje.','Zapisanie reszty 14 jako dwóch cyfr „14”. W systemie szesnastkowym każda reszta zajmuje jeden znak.','Zapisz 94 w systemie ósemkowym (136) i sprawdź: 64 + 3 · 8 + 6.'),
   activities:[
    {type:'pythonLab',id:'g3-88-predict',mode:'predict',points:2,file:'g3-88-predict.py',title:'Co wypiszą trzy linie?',
     prompt:'Program ma trzy razy `print`. Wpisz trzy wyniki, każdy w osobnym wierszu. Potem kliknij „Uruchom i porównaj”.',
     code:'cyfry = "0123456789ABCDEF"\nprint(cyfry[12])\nprint(255 % 16)\nprint(255 // 16)\n',predictRows:3,
     explain:'`cyfry[12]` to C, bo A ma numer 10, a B numer 11. 255 = 15 · 16 + 15, więc reszta i wynik dzielenia to 15. Dwa razy 15 to dwa razy F, dlatego 255 zapisujesz jako FF.'}
   ]},
  {id:'write',label:'Zapis',title:'Dopisz pętlę w funkcji na_system(n, p)',grouping:'solo',
   intro:'Jedna funkcja zapisze liczbę dwójkowo, ósemkowo i szesnastkowo. Brakuje w niej dwóch linii w pętli.',
   reading:{title:'Zmienia się tylko liczba, przez którą dzielisz',paragraphs:[
    'Konwerter z poprzedniej lekcji dzielił przez 2. Teraz w tym miejscu stoi p, czyli podstawa systemu. Może to być każda liczba od 2 do 16, bo tyle cyfr mamy w napisie cyfry.',
    'Reszta bywa większa od 9, więc str(reszta) już nie wystarczy. Znak bierzesz z napisu cyfry.',
    'Python pomoże Ci sprawdzić wynik: format(94, "X") daje „5E”, a int("5E", 16) daje 94.']},
   ...note(8,'Zanim uczniowie zaczną pisać, niech przewidzą na kartce zapis liczby 255 w systemie ósemkowym. Test z tą liczbą pokaże, czy mieli rację. Gdy ktoś dostaje „1515” zamiast „FF”, użył str zamiast znaku z napisu cyfry.','Co trzeba zmienić w konwerterze dwójkowym, żeby działał dla systemu szesnastkowego?','Dzielić przez 16 zamiast przez 2 i zamieniać resztę na znak, bo reszty mogą mieć wartość od 0 do 15.','Zostawienie w pętli linii break. Pętla kończy się wtedy po pierwszym obrocie, a wynik jest za krótki albo pusty.','Zapisz swój rok urodzenia szesnastkowo i sprawdź go funkcją int(zapis, 16).'),
   activities:[
    {type:'pythonLab',id:'g3-88-to',mode:'code',points:4,file:'g3-88-to.py',title:'na_system(n, p)',
     prompt:'W pętli stoi teraz `break`, który od razu ją przerywa. Usuń go i wpisz dwie linie: pierwsza dopisze z lewej znak dla reszty, druga podzieli `n` przez `p` bez reszty. Warunków na początku funkcji nie zmieniaj.',
     starter:'def na_system(n, p):\n    if p < 2 or p > 16 or n < 0:\n        return None\n    if n == 0:\n        return "0"\n    cyfry = "0123456789ABCDEF"\n    wynik = ""\n    while n > 0:\n        # usuń break i wpisz tu dwie linie\n        break\n    return wynik\n',
     solution:'def na_system(n, p):\n    if p < 2 or p > 16 or n < 0:\n        return None\n    if n == 0:\n        return "0"\n    cyfry = "0123456789ABCDEF"\n    wynik = ""\n    while n > 0:\n        wynik = cyfry[n % p] + wynik\n        n = n // p\n    return wynik\n',
     tests:[
      {call:'na_system(255,16)',expected:"'FF'",label:'255 szesnastkowo'},
      {call:'na_system(255,8)',expected:"'377'",label:'255 ósemkowo'},
      {call:'na_system(255,2)',expected:"'11111111'",label:'255 dwójkowo'},
      {call:'na_system(0,16)',expected:"'0'",label:'Zero'},
      {call:'na_system(16,16)',expected:"'10'"},
      {call:'na_system(9,1)',expected:'None',label:'Za mała podstawa'},
      {call:'na_system(9,17)',expected:'None',label:'Za duża podstawa'},
      {call:'na_system(-1,10)',expected:'None',label:'Liczba ujemna'}],
     hints:['To te same dwie linie co w konwerterze na system dwójkowy. Tam, gdzie była liczba 2, wstaw `p`.','Reszta to `n % p`. Znak dla niej bierzesz z napisu `cyfry`: numer znaku podajesz w nawiasie kwadratowym.','Pierwsza linia: `wynik = cyfry[n % p] + wynik`. Druga: `n = n // p`. Obie mają takie samo wcięcie jak `break`.'],
     summary:'na_system: {passed}/{total} testów'}
   ]},
  {id:'read',label:'Odczyt',title:'Ułóż funkcję, która odczyta zapis',grouping:'solo',
   intro:'Teraz w drugą stronę: z zapisu, np. 5E, powstaje zwykła liczba. Funkcja musi też odrzucić znaki, które do danego systemu nie należą.',
   reading:{title:'Które cyfry są dozwolone?',paragraphs:[
    'Odczyt to schemat Hornera, tylko z dowolną podstawą: wynik = wynik * p + cyfra. Dla 5E w systemie szesnastkowym masz najpierw 5, a potem 5 · 16 + 14 = 94.',
    'Metoda find podaje numer znaku w napisie: cyfry.find("E") to 14. Gdy znaku tam nie ma, zwraca -1. Metoda upper zamienia małe litery na wielkie, więc „5e” i „5E” dają ten sam wynik.',
    'System ósemkowy ma cyfry od 0 do 7. Ósemka już do niego nie należy, chociaż w napisie cyfry ją znajdziesz.']},
   ...note(10,'Zapytaj przed układanką: czy cyfra 2 może wystąpić w zapisie dwójkowym? Jeśli zdania są podzielone, wypisz cyfry systemu dwójkowego: 0 i 1. W układance są dwa podobne warunki. Kto wybierze zły, niech sprawdzi oba dla cyfry 2 i podstawy 2.','Dlaczego w warunku stoi cyfra >= p, a nie cyfra > p?','Największa cyfra jest o 1 mniejsza od podstawy. Cyfra równa podstawie jest już niedozwolona.','Wstawienie return wynik do pętli. Funkcja odczyta wtedy tylko pierwszą cyfrę.','Sprawdź na kartce, ile to jest 5E w systemie, w którym E byłoby dozwolone przy podstawie 15 (5 · 15 + 14 = 89).'),
   activities:[
    {type:'pythonLab',id:'g3-88-from',mode:'parsons',points:3,file:'g3-88-from.py',title:'z_systemu(s, p)',
     prompt:'Ułóż linie we właściwej kolejności i ustaw wcięcia. Dwa warunki są bardzo podobne, a jeden z nich to pułapka: zostaw go poza programem.',
     solution:Z_SYSTEMU,
     tests:[
      {call:'z_systemu("ff",16)',expected:'255',label:'Małe litery'},
      {call:'z_systemu("00101",2)',expected:'5',label:'Zera na początku'},
      {call:'z_systemu("377",8)',expected:'255'},
      {call:'z_systemu("0",10)',expected:'0'},
      {call:'z_systemu("",2)',expected:'None',label:'Pusty napis'},
      {call:'z_systemu("G",16)',expected:'None',label:'Litera spoza systemu'},
      {call:'z_systemu("2",2)',expected:'None',label:'Cyfra równa podstawie'},
      {call:'z_systemu("9",8)',expected:'None',label:'Cyfra większa od podstawy'},
      {call:'z_systemu("10",1)',expected:'None',label:'Za mała podstawa'},
      {call:'z_systemu("10",17)',expected:'None',label:'Za duża podstawa'}],
     distractors:['        if cyfra < 0 or cyfra > p:'],
     hints:['Zacznij od `def` i sprawdzenia danych. Potem przygotuj napis `cyfry` i `wynik = 0`, a dopiero pod nimi pętlę.','W pętli idą po kolei trzy kroki: znajdź wartość cyfry, sprawdź, czy wolno jej użyć, policz nowy wynik.','Wybierz ten warunek, który w systemie dwójkowym odrzuci cyfrę 2. Linia `return wynik` stoi poza pętlą, bez dodatkowego wcięcia.']}
   ]},
  {id:'project',label:'Kolor RGB',title:'Zamień kod koloru na trzy liczby',grouping:'solo',
   intro:'Kolor na ekranie to mieszanka czerwonego, zielonego i niebieskiego światła. Napisz funkcję rgb(kod), która z sześciu znaków odczyta ilość każdego z nich.',
   reading:{title:'Dwa znaki na każdy kolor',paragraphs:[
    'Kod koloru to trzy pary znaków, kolejno: czerwony, zielony, niebieski. Od angielskich nazw red, green, blue wziął się skrót RGB. Każda para to liczba od 0 do 255.',
    'Kawałek napisu wycinasz nawiasem z dwukropkiem: "KLAWISZ"[0:2] to „KL”, a "KLAWISZ"[2:4] to „AW”. Znaku, którego numer stoi po dwukropku, Python już nie bierze.',
    'Dla złej pary, np. „GG”, funkcja z_systemu zwraca None. Sprawdzisz to zapisem r is None. Kilka wartości naraz zwracasz w nawiasie, czyli jako krotkę: return (r, g, b).']},
   ...note(11,'Przed pisaniem uczeń zapisuje na kartce plan w trzech punktach. Po około siedmiu minutach powiedz klasie: w kodzie może trafić się litera G. Uczeń sprawdza, czy jego plan to obsługuje, i mówi, co zmienił. Interfejsu z kolorami nie budujemy.','Co ma zwrócić funkcja, gdy tylko jedna z trzech par jest błędna?','None dla całego koloru. Kolor z dwiema dobrymi liczbami i jednym brakiem jest bezużyteczny.','Sprawdzenie „if not r” zamiast „r is None”. Wtedy zero, czyli brak danego koloru, zostaje uznane za błąd.','Odczytaj na kartce kolor 1E90FF (30, 144, 255) i porównaj z wynikiem funkcji.'),
   activities:[
    {type:'pythonLab',id:'g3-88-rgb',mode:'code',points:4,file:'g3-88-rgb.py',title:'rgb(kod)',
     prompt:'Funkcja `z_systemu` jest już gotowa. Uzupełnij `rgb(kod)`. Kod podajesz bez znaku #, a wynik to trzy liczby: `rgb("FF8800")` ma zwrócić `(255, 136, 0)`. Gdy kod nie ma sześciu znaków albo zawiera niedozwolony znak, zwróć `None`.',
     starter:`${Z_SYSTEMU}\ndef rgb(kod):\n    pass\n`,
     solution:`${Z_SYSTEMU}\ndef rgb(kod):\n    if len(kod) != 6:\n        return None\n    r = z_systemu(kod[0:2], 16)\n    g = z_systemu(kod[2:4], 16)\n    b = z_systemu(kod[4:6], 16)\n    if r is None or g is None or b is None:\n        return None\n    return (r, g, b)\n`,
     tests:[
      {call:'rgb("FF8800")',expected:'(255,136,0)',label:'Pomarańczowy'},
      {call:'rgb("00ff00")',expected:'(0,255,0)',label:'Zielony, małe litery'},
      {call:'rgb("000000")',expected:'(0,0,0)',label:'Czarny'},
      {call:'rgb("GG0000")',expected:'None',label:'Niedozwolona litera'},
      {call:'rgb("FFF")',expected:'None',label:'Za krótki kod'}],
     hints:['Zacznij od długości napisu, którą podaje funkcja `len`. Dopiero dobry kod dziel na pary.','Czerwony to `r = z_systemu(kod[0:2], 16)`. Zielony i niebieski zapisz tak samo, z następnymi parami znaków.','Przed wynikiem wpisz `if r is None or g is None or b is None:`, a pod spodem `return None`. Ostatnia linia funkcji to `return (r, g, b)`.'],
     summary:'Funkcja rgb: {passed}/{total} testów'}
   ]},
  {id:'result',label:'Wynik',title:'Twój wynik',grouping:'solo',
   intro:'Tu są punkty z całej lekcji. Zaznacz, które cele umiesz już bez pomocy, i pokaż kartę nauczycielowi.',
   ...note(4,'Poproś dwie, trzy osoby o jeden konkret: który test nie przechodził i co go naprawiło. Zapisz najczęstszy błąd, wrócisz do niego na początku kolejnej lekcji.','Co wspólnego ma zapis dwójkowy, ósemkowy i szesnastkowy tej samej liczby?','Tę samą wartość i ten sam algorytm. Zmienia się tylko podstawa, przez którą dzielisz.','Przekonanie, że FF jest większe niż 255, bo ma litery. To ta sama liczba w innym zapisie.','Sprawdź, który zapis liczby 255 jest najkrótszy, i wyjaśnij, skąd się to bierze.'),
   activities:[
    {type:'resultCard',id:'result',title:'Twój konwerter — wynik',sources:['g3-88-r1','g3-88-r2','g3-88-predict','g3-88-to','g3-88-from','g3-88-rgb'],
     badges:[
      {min:0,name:'Pierwsza podstawa',text:'Wróć do etapu „Podstawa” i przelicz na kartce przykład z liczbą 94.'},
      {min:0.5,name:'Tłumacz systemów',text:'Zamieniasz liczby w jedną stronę. Dopracuj odczyt i kontrolę cyfr.'},
      {min:0.85,name:'Mistrz palety',text:'Konwerter działa w obie strony, a kod koloru nie ma przed Tobą tajemnic.'}]}
   ]}
 ],
 exitTicket:'Ten sam algorytm zapisuje liczbę w każdym systemie od dwójkowego do szesnastkowego, zmienia się tylko podstawa. Przy odczycie odrzucasz cyfry, które do danego systemu nie należą.'
};
export default normalizeLessonReferences(referencedLesson);
