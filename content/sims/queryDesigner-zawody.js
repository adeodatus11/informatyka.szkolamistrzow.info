// Zbiór danych „Zawody” dla symulatora projektu kwerendy (lekcja 25, klasa 3):
// tabele, relacje, ściąga i 9 zleceń sędziego zawodów w trzech poziomach (mastery).
// Moduł nie importuje queryDesigner.js (brak zależności cyklicznej) — pomocnicze col/crit są lokalne.
import {tables,fieldTypes,relations,fmtTime} from './zawody-data.js';

const CRIT_ROWS=3;
const col=(field,extra={})=>({field,sort:'',show:true,crit:Array(CRIT_ROWS).fill(''),total:'group',...extra});
const crit=(first,...rest)=>[first,...rest,'',''].slice(0,CRIT_ROWS);
const Z='zawody';

export const zawodyTasks=[
 {dataset:Z,id:'z1a',level:1,title:'Rocznik 2008: dziewczęta',brief:'Sędzia układa listę startową kategorii „rocznik 2008”. Potrzebuje samych dziewcząt (pole plec ma wartość K) z rocznika 2008. Kolumny: imie, nazwisko, klasa. Lista alfabetyczna po nazwisku.',
  need:[{key:'Zawodnicy.imie',label:'imie'},{key:'Zawodnicy.nazwisko',label:'nazwisko'},{key:'Zawodnicy.klasa',label:'klasa'}],order:'Zawodnicy.nazwisko',
  hints:{tooMany:'Zlecenie ma dwa warunki: płeć i rocznik. Wpisz je w tym samym wierszu „Kryteria”, każdy pod swoim polem. Warunek w wierszu „lub” dodaje osoby, zamiast je odrzucać.',tooFew:'Sprawdź zapis wartości. Płeć to tekst, więc potrzebuje cudzysłowu. Rocznik to liczba, więc cudzysłowu nie ma.',wrong:'Sprawdź, pod którymi polami stoją Twoje warunki. Jeden dotyczy płci, drugi rocznika.',order:'Lista ma iść od A do Z. Kierunek ustawisz w wierszu „Sortuj” w kolumnie nazwisko.'},
  solution:{tables:['Zawodnicy'],totals:false,cols:[col('Zawodnicy.imie'),col('Zawodnicy.nazwisko',{sort:'asc'}),col('Zawodnicy.klasa'),col('Zawodnicy.plec',{show:false,crit:crit('"K"')}),col('Zawodnicy.rocznik',{show:false,crit:crit('2008')})]}},
 {dataset:Z,id:'z1b',level:1,title:'Klasy drugie A–Z',brief:'Wychowawcy klas drugich (2A, 2B, 2C…) chcą wspólnej listy swoich zawodników. Kolumny: imie, nazwisko, klasa. Lista alfabetyczna po nazwisku. Wystarczy jedno kryterium zamiast osobnego dla każdej klasy.',
  need:[{key:'Zawodnicy.imie',label:'imie'},{key:'Zawodnicy.nazwisko',label:'nazwisko'},{key:'Zawodnicy.klasa',label:'klasa'}],order:'Zawodnicy.nazwisko',
  hints:{tooMany:'Nazwy klas drugich zaczynają się tak samo. Użyj słowa Jak i gwiazdki, która zastępuje resztę nazwy. Przykład dla klas czwartych jest w ściądze.',tooFew:'Bez gwiazdki baza szuka klasy o dokładnie takiej nazwie. Zapisz wspólny początek, a po nim gwiazdkę.',wrong:'Zlecenie mówi o klasie, a nie o wieku. Dawid Baran jest w 2C, choć ma rocznik 2009, więc warunek musi stać pod polem klasa.',order:'Lista ma iść od A do Z. Kierunek ustawisz w wierszu „Sortuj” w kolumnie nazwisko.'},
  solution:{tables:['Zawodnicy'],totals:false,cols:[col('Zawodnicy.imie'),col('Zawodnicy.nazwisko',{sort:'asc'}),col('Zawodnicy.klasa',{crit:crit('Jak "2*"')})]}},
 {dataset:Z,id:'z1c',level:1,title:'Kategoria junior 2009–2010',brief:'Do kategorii „junior” wchodzą roczniki 2009 i 2010. Sędzia potrzebuje kolumn: imie, nazwisko, rocznik.',
  need:[{key:'Zawodnicy.imie',label:'imie'},{key:'Zawodnicy.nazwisko',label:'nazwisko'},{key:'Zawodnicy.rocznik',label:'rocznik'}],
  hints:{tooMany:'Do kategorii wchodzą dwa sąsiednie roczniki. Zapisz zakres słowami Między … I … pod polem rocznik.',tooFew:'Oba roczniki mają wejść na listę. Zakres Między … I … obejmuje granice, a sam znak > pomija liczbę, która stoi za nim.',wrong:'Kategoria zależy od roku urodzenia. Sprawdź, pod którym polem stoi kryterium.'},
  solution:{tables:['Zawodnicy'],totals:false,cols:[col('Zawodnicy.imie'),col('Zawodnicy.nazwisko'),col('Zawodnicy.rocznik',{crit:crit('Między 2009 I 2010')})]}},
 {dataset:Z,id:'z2a',level:2,title:'Podium: 50 m dowolnym dziewcząt',brief:'Dekoracja za 5 minut. Potrzebne są wyniki konkurencji 50 m stylem dowolnym dziewcząt, od najlepszego. Kolumny: imie, nazwisko, klasa, czas. Na liście nie może być zdyskwalifikowanych.',
  need:[{key:'Zawodnicy.imie',label:'imie'},{key:'Zawodnicy.nazwisko',label:'nazwisko'},{key:'Zawodnicy.klasa',label:'klasa'},{key:'Wyniki.czas',label:'czas'}],order:'Wyniki.czas',
  hints:{tooMany:'Policz warunki w zleceniu: styl, dystans, płeć i brak dyskwalifikacji. To cztery warunki i wszystkie mają stać w jednym wierszu „Kryteria”.',tooFew:'Któryś warunek odrzuca za dużo. Dystans to sama liczba, bez „m”. Sprawdź też pisownię stylu i słowo w kolumnie dyskwalifikacja.',wrong:'Styl, dystans i płeć konkurencji są w tabeli Konkurencje, a dyskwalifikacja w tabeli Wyniki. Sprawdź pod polami wiersz „Tabela”.',order:'Najlepszy pływak ma najkrótszy czas. Który kierunek sortowania stawia najmniejsze liczby na górze?'},
  solution:{tables:['Zawodnicy','Wyniki','Konkurencje'],totals:false,cols:[col('Zawodnicy.imie'),col('Zawodnicy.nazwisko'),col('Zawodnicy.klasa'),col('Wyniki.czas',{sort:'asc'}),col('Konkurencje.styl',{show:false,crit:crit('"dowolny"')}),col('Konkurencje.dystans',{show:false,crit:crit('50')}),col('Konkurencje.plec',{show:false,crit:crit('"K"')}),col('Wyniki.dyskwalifikacja',{show:false,crit:crit('<> "tak"')})]}},
 {dataset:Z,id:'z2b',level:2,title:'Protokół: dyskwalifikacje',brief:'Do protokołu trzeba wypisać wszystkie starty zakończone dyskwalifikacją. Kolumny: imie i nazwisko zawodnika oraz styl i dystans konkurencji.',
  need:[{key:'Zawodnicy.imie',label:'imie'},{key:'Zawodnicy.nazwisko',label:'nazwisko'},{key:'Konkurencje.styl',label:'styl'},{key:'Konkurencje.dystans',label:'dystans'}],
  hints:{tooMany:'Wystarczy jeden warunek, pod polem dyskwalifikacja z tabeli Wyniki. Jakie słowo stoi tam u zdyskwalifikowanych?',tooFew:'Sprawdź pisownię w kolumnie dyskwalifikacja. W tabeli są tylko dwie wartości: „tak” i „nie”.',wrong:'Sprawdź, pod którym polem stoi kryterium. Protokół dotyczy dyskwalifikacji.'},
  solution:{tables:['Zawodnicy','Wyniki','Konkurencje'],totals:false,cols:[col('Zawodnicy.imie'),col('Zawodnicy.nazwisko'),col('Konkurencje.styl'),col('Konkurencje.dystans'),col('Wyniki.dyskwalifikacja',{show:false,crit:crit('"tak"')})]}},
 {dataset:Z,id:'z2c',level:2,title:'Kandydaci do reprezentacji',brief:'Nauczyciel WF-u szuka kandydatów do reprezentacji szkoły. Interesują go starty na 50 m z czasem poniżej 35 s, bez dyskwalifikacji. Kolumny: nazwisko, styl, czas, od najlepszego czasu.',
  need:[{key:'Zawodnicy.nazwisko',label:'nazwisko'},{key:'Konkurencje.styl',label:'styl'},{key:'Wyniki.czas',label:'czas'}],order:'Wyniki.czas',
  hints:{tooMany:'W zleceniu są trzy warunki: dystans, czas i brak dyskwalifikacji. Wszystkie mają stać w jednym wierszu „Kryteria”. Bez dystansu wpadną też starty na 25 m.',tooFew:'„Poniżej” oznacza mniej niż podany czas. Wpisz znak i samą liczbę, bez „s”.',wrong:'Czas i dyskwalifikacja są w tabeli Wyniki, dystans w Konkurencje. Sprawdź pod polami wiersz „Tabela”.',order:'Od najlepszego, czyli od najkrótszego czasu. Który kierunek sortowania stawia najmniejsze liczby na górze?'},
  solution:{tables:['Zawodnicy','Wyniki','Konkurencje'],totals:false,cols:[col('Zawodnicy.nazwisko'),col('Konkurencje.styl'),col('Wyniki.czas',{sort:'asc',crit:crit('<35')}),col('Konkurencje.dystans',{show:false,crit:crit('50')}),col('Wyniki.dyskwalifikacja',{show:false,crit:crit('<> "tak"')})]}},
 {dataset:Z,id:'z3a',level:3,title:'Rekord każdej konkurencji',brief:'Do protokołu trzeba podać najlepszy czas w każdej konkurencji, bez zdyskwalifikowanych. Kolumny: styl, dystans i plec konkurencji oraz najlepszy czas.',
  need:[{key:'Konkurencje.styl',label:'styl'},{key:'Konkurencje.dystans',label:'dystans'},{key:'Konkurencje.plec',label:'plec konkurencji'},{key:'min:Wyniki.czas',label:'najlepszy czas'}],
  hints:{tooMany:'Za dużo wierszy to za dużo grup. „Grupuj według” zostaw tylko przy polach, które opisują konkurencję, a nie zawodnika ani jego czas.',tooFew:'Konkurencję opisują trzy pola. Bez jednego z nich różne konkurencje wpadają do tej samej grupy. Którego brakuje?',wrong:'Najlepszy czas to najkrótszy, więc szukasz najmniejszej liczby w grupie. Sprawdź też, czy odrzucasz zdyskwalifikowanych: pole dyskwalifikacja z Podsumowaniem „Gdzie” i warunkiem.'},
  solution:{tables:['Wyniki','Konkurencje'],totals:true,cols:[col('Konkurencje.styl'),col('Konkurencje.dystans'),col('Konkurencje.plec'),col('Wyniki.czas',{total:'min'}),col('Wyniki.dyskwalifikacja',{total:'where',show:false,crit:crit('<> "tak"')})]}},
 {dataset:Z,id:'z3b',level:3,title:'Puchar najaktywniejszej klasy',brief:'Puchar dostaje klasa, która startowała najczęściej. Policz starty każdej klasy. Kolumny: klasa i liczba startów.',
  need:[{key:'Zawodnicy.klasa',label:'klasa'},{key:'count:*',label:'liczba startów'}],
  hints:{tooMany:'Grupuj tylko według klasy. Każda dodatkowa kolumna z „Grupuj według” dzieli grupy na mniejsze.',tooFew:'Usuń kryteria, bo liczymy wszystkie starty.',wrong:'Liczymy starty, nie zawodników. Jeden start to jeden wiersz tabeli Wyniki, więc policz pole z tej tabeli. Grupy tworzy tylko klasa.'},
  solution:{tables:['Zawodnicy','Wyniki'],totals:true,cols:[col('Zawodnicy.klasa'),col('Wyniki.id_wyniku',{total:'count'})]}},
 {dataset:Z,id:'z3c',level:3,title:'Kwerenda „Podaj klasę:”',brief:'Wychowawcy co chwilę pytają: „Jak poszło mojej klasie?”. Zrób jedną kwerendę, która pyta „Podaj klasę:” i pokazuje starty tej klasy. Kolumny: imie, nazwisko, styl, dystans, czas. Sprawdzimy ją dla 2B i jeszcze jednej klasy.',
  need:[{key:'Zawodnicy.imie',label:'imie'},{key:'Zawodnicy.nazwisko',label:'nazwisko'},{key:'Konkurencje.styl',label:'styl'},{key:'Konkurencje.dystans',label:'dystans'},{key:'Wyniki.czas',label:'czas'}],param:'2B',altParam:'3C',
  hints:{tooMany:'Kwerenda ma zapytać o klasę. W kolumnie klasa, w wierszu „Kryteria”, wpisz pytanie ze zlecenia w nawiasie kwadratowym.',tooFew:'Pytanie w nawiasie ma być jedynym kryterium. Sprawdź, czy stoi pod polem klasa z tabeli Zawodnicy.',wrong:'Sprawdź, pod którym polem stoi pytanie w nawiasie. Odpowiedź użytkownika trafia do tego pola.'},
  solution:{tables:['Zawodnicy','Wyniki','Konkurencje'],totals:false,cols:[col('Zawodnicy.imie'),col('Zawodnicy.nazwisko'),col('Zawodnicy.klasa',{show:false,crit:crit('[Podaj klasę:]')}),col('Konkurencje.styl'),col('Konkurencje.dystans'),col('Wyniki.czas')]}}
];

const numberExample={czas:'<40 albo <=28,5, setne po przecinku, bez „s” i bez cudzysłowu',rocznik:'2011, bez cudzysłowu',dystans:'25, bez „m” i bez cudzysłowu'};
export const zawodyQueries={
 title:'Zawody',tables,fieldTypes,order:['Zawodnicy','Wyniki','Konkurencje'],relations,today:null,tasks:zawodyTasks,levels:3,
 labels:{tasks:'Zlecenia sędziego',brief:'Zlecenie od sędziego zawodów',client:'sędzia',clientCap:'Sędzia',tablesHint:'przy wyniku z nazwiskiem i konkurencją potrzebne są trzy tabele',
  paramMissing:{msg:'To ma być kwerenda parametryczna: Access ma zapytać o klasę.',hint:'W kolumnie klasa, w wierszu Kryteria, zamiast nazwy klasy wpisz w nawiasie kwadratowym pytanie ze zlecenia.'},
  paramOne:'Zostaw jeden parametr w kolumnie klasa.',altWord:'klasy'},
 manyNotes:{Wyniki:' W projekcie jest tabela Wyniki, więc każdy zawodnik pojawia się tyle razy, ile ma startów. Usuń zbędną tabelę (✕).'},
 numberHint:field=>`Pole ${field} jest liczbą. Wpisz samą liczbę, np. ${numberExample[field]||'50, bez cudzysłowu'}.`,
 // Czas pokazujemy z dwoma miejscami po przecinku (32,40), jak pole Liczba z formatem „Standardowy”.
 format:(key,v)=>v==null?v:/(^|:)Wyniki\.czas$/.test(key)&&typeof v==='number'?fmtTime(v):typeof v==='number'?String(v).replace('.',','):v,
 // Produkt pracy na karcie wyniku: „Oficjalne wyniki zawodów”.
 levelSummary:(level,n)=>[`Listy startowe: ${n}/3`,`Oficjalne wyniki zawodów: ${n}/3 zestawień`,`Protokół sędziowski: ${n}/3 (rekordy, puchar klas, kwerenda „Podaj klasę:”)`][level-1],
 cheat:[['"M" · "4A" · 2011','równe tekstowi albo liczbie (tekst w cudzysłowie, liczba bez)'],['Jak "4*"','wzorzec: 4A, 4B, 4C… (* to dowolne dalsze znaki)'],['<40 · <=28,5 · >2010','mniej niż 40 · najwyżej 28,5 · więcej niż 2010'],['Między 2007 I 2008','zakres razem z oboma końcami'],['<> "dowolny"','różne od: każdy styl oprócz dowolnego'],['[Podaj styl:]','parametr: Access zapyta przy uruchomieniu'],['Σ → Min · Policz · Gdzie','najmniejsza wartość · liczba wierszy · warunek bez pokazywania']],
 cheatNote:'Czas zapisujemy w sekundach z setnymi (32,46 s). Mniejszy czas = lepszy wynik: ranking to Sortuj: Rosnąco, a najlepszy czas w grupie to Min. Pole dyskwalifikacja to Krótki tekst z wartościami „tak”/„nie”.'
};
