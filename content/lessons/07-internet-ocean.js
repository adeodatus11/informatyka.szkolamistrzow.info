import {note, choice} from '../schema.js';

import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = {
 id:'07',grade:1,order:5,title:'Internet jako ocean informacji',
 subtitle:'Rozwiąż sześć spraw i naucz się wykrywać fake newsy oraz oszustwa.',
 topic:'Internet jako ocean informacji',icon:'globe',tags:['SIFT','Fake?','Bańka'],duration:35,
 curriculum:'Podstawa programowa informatyki (liceum/technikum): wyszukiwanie i ocena informacji w sieci, bezpieczeństwo w internecie',
 format:{
  name:'Śledztwo na przypadkach + nauczanie dialogowe',
  student:'Dziś jesteś detektywem. W parze (albo sam) rozgryziesz 6 przypadków — od viralowego fake newsa po SMS z „dopłatą 1,99 zł”. Efekt: karta detektywa z punktami i Twoja własna zasada, która ochroni Twoje pieniądze i konto.',
  teacher:'Lekcja zaczyna się od gry w szacowanie skali internetu i krótkiej powtórki. Potem uczniowie samodzielnie porządkują warstwy internetu i sprawdzają na sobie bańkę filtrującą. Główna część to śledztwo w parach: symulator prowadzi przez kroki SIFT, a werdykt wymaga dowodu. Na koniec prowadzisz rozmowę dialogową o przypadku, który najbardziej podzielił klasę — uczniowie uzasadniają, a Ty dopytujesz „skąd to wiesz?” zamiast podawać odpowiedź.',
  grouping:'Etapy 1, 4 i 5 — cała klasa lub samodzielnie. Śledztwo (etap 3) w parach z sąsiadem — przy fake newsach druga głowa naprawdę pomaga szukać dziury. Uczeń bez pary pracuje sam (punkty te same): symulator podpowiada mu obie role (adwokat i prokurator).',
  methods:[
   {name:'Problem, projekt i przypadek',url:'https://metodyka.covepolska.pl/metoda-problem-projekt-przypadek.html'},
   {name:'Nauczanie dialogowe',url:'https://metodyka.covepolska.pl/metoda-nauczanie-dialogowe.html'},
   {name:'Retrieval practice',url:'https://metodyka.covepolska.pl/metoda-retrieval-practice.html'}
  ]
 },
 objectives:[
  'Szacuję skalę internetu i rozumiem, dlaczego widzę tylko mały wycinek treści.',
  'Odróżniam powierzchnię internetu, głęboki internet i dark web oraz wyjaśniam, czym jest bańka filtrująca.',
  'Sprawdzam informację metodą SIFT i czytaniem lateralnym, zanim ją udostępnię.',
  'Rozpoznaję oszustwa (SMS z dopłatą, fałszywy sklep, reklama z deepfake’iem, praca z opłatą) i wiem, gdzie je zgłosić.'
 ],
 materials:['Komputer lub telefon z przeglądarką — w śledztwie wystarczy jedno urządzenie na parę','Projektor do wspólnego rozwiązania pierwszej statystyki (opcjonalnie)'],
 teacherGuide:{
  preparation:'Nic nie drukujesz. Wyświetl etap 1 na projektorze: pierwszą statystykę rozwiążcie razem (głosowanie palcami 1–4), resztę uczniowie robią sami. Zaplanuj pary przed etapem 3. Wszystkie posty, sklepy, numery i domeny w symulatorach są fikcyjne; realne instytucje (CERT Polska, numer 8080, NASK) pojawiają się tylko jako fakty.',
  summary:'Uczeń zatrzymuje się przed udostępnieniem, sprawdza źródło w nowej karcie, porównuje z niezależnymi źródłami i szuka oryginału (SIFT). Rozpoznaje cztery typy oszustw: dopłata SMS, fałszywy sklep, deepfake „inwestycyjny”, praca z opłatą wstępną. Wie, że SMS przekazuje się na 8080, a stronę zgłasza na incydent.cert.pl. Pytanie dodatkowe: dlaczego „zbyt dobre, żeby było prawdziwe” to powód do sprawdzenia, a nie dowód fałszu?'
 },
 sections:[
  {id:'start',label:'Start',title:'Ile internetu powstaje w minutę?',grouping:'class',
   intro:'Oszacuj pięć liczb o internecie. Nie musisz ich znać, chodzi o rząd wielkości. Potem odpowiedz na jedno pytanie z lekcji o smartfonie.',
   ...note(5,'Pierwszą statystykę (e-maile) rozwiążcie wspólnie: uczniowie pokazują palcami 1–4, potem odsłaniasz. Resztę robią sami na urządzeniach. Podkreśl, że wszystkie liczby to szacunki z podanym źródłem — przy wyszukiwaniach źródła się różnią. Na koniec szybka powtórka z lekcji o smartfonie.','Skoro w minutę powstają miliony treści, to kto decyduje, co zobaczysz na swoim telefonie?','Algorytm aplikacji — na podstawie tego, co lubisz, oglądasz i pomijasz. Nie widzimy „internetu”, tylko jego wybrany kawałek.','Uczniowie traktują liczby jak pewniki. Przypominaj: „szacunek, źródło, rok”. Mylą też milion z miliardem — pokaż, że to 1000 razy więcej.','Poproś, by uczniowie sprawdzili w ustawieniach telefonu swój czas ekranowy z wczoraj i przeliczyli, ile to „filmów z minuty”.'),
   activities:[
    {type:'internetOcean',id:'ocean-minute',mode:'minute',points:5,label:'Gra: ile internetu w minutę'},
    choice('l07-perm','Powtórka z lekcji o smartfonie: aplikacja z tapetami prosi o mikrofon i lokalizację. Co robisz?',['Zgadzam się, bo inaczej się nie uruchomi','Odmawiam, bo tapeta ich nie potrzebuje','Zgadzam się, ale tylko na jeden raz'],[1],'Uprawnienie ma pasować do funkcji. Tapeta to zwykły obrazek, więc mikrofon i lokalizacja służą tu zbieraniu danych o Tobie. Jeśli aplikacja bez nich nie działa, usuń ją.','Co ta aplikacja ma zrobić na Twoim ekranie? Sprawdź, czy musi do tego Cię słyszeć.')
   ]},
  {id:'zones',label:'Warstwy',title:'Powierzchnia, głębia i bańka',grouping:'solo',
   intro:'Dopasuj pięć przykładów do warstw internetu. Potem przewiń dziesięć postów i zobacz, co algorytm zrobi z Twoim feedem.',
   reading:{title:'Trzy warstwy internetu',paragraphs:['Powierzchnia to strony, które pokazuje wyszukiwarka: portale, sklepy, publiczne filmy. Głęboki internet (deep web) to wszystko za logowaniem: e-dziennik, poczta, bank. Nie ma w nim nic groźnego. To prywatne dane, których wyszukiwarka nie widzi.','Dark web otworzysz tylko przez specjalne oprogramowanie. Jest tam dużo oszustw i nielegalnych treści, a kupującego nikt nie chroni.','Na powierzchni czeka inna pułapka: bańka filtrująca. Algorytm podsuwa Ci więcej tego, co już lubisz, a resztę chowa.'],example:{question:'Czy Twoje oceny z e-dziennika są w „ciemnej sieci”?',answer:'Nie. Są w głębokim internecie, czyli za logowaniem. Deep web i dark web to dwie różne rzeczy.'}},
   ...note(7,'Daj 2 minuty na przeczytanie i dopasowanie, potem uczniowie przewijają 10 postów w symulatorze. Poproś, żeby reagowali szczerze. Po wykresie zapytaj 2–3 osoby, co dominuje w ich feedzie i czy to samo widzi osoba obok.','Czy Twój feed pokazuje, co się dzieje na świecie, czy to, co lubisz?','To, co lubię i na co patrzę najdłużej. Algorytm zarabia na moim czasie, więc pokazuje to, co mnie zatrzyma — niekoniecznie to, co ważne i prawdziwe.','Uczniowie mylą deep web z dark webem („e-dziennik to dark web”). Myślą też, że bańka dotyczy tylko polityki — dotyczy też gier, mody i zakupów.','Poproś uczniów o porównanie strony „Dla Ciebie” w jednej aplikacji na dwóch telefonach w ławce.',true),
   activities:[
    {type:'matching',id:'zones-match',question:'Gdzie to znajdziesz? Dopasuj warstwę internetu.',options:['Powierzchnia','Głęboki internet','Dark web'],rows:[
     {label:'Ogłoszenie o dniach otwartych na stronie szkoły',correct:[0],explanation:'Strona jest publiczna, więc wyszukiwarka ją pokaże.',hint:'Wyobraź sobie, że szuka tego ktoś obcy, bez konta i hasła. Znajdzie?'},
     {label:'Zdjęcia w Twojej prywatnej chmurze',correct:[1],explanation:'Są za Twoim hasłem. To głęboki internet i nic groźnego.',hint:'Co musisz podać, zanim zobaczysz te zdjęcia na cudzym komputerze?'},
     {label:'Historia zakupów na Twoim koncie w sklepie',correct:[1],explanation:'Sam sklep jest publiczny, ale Twoje konto widzisz dopiero po zalogowaniu.',hint:'Sklep zobaczy każdy. A czy każdy zobaczy, co kupujesz?'},
     {label:'Kanał z poradnikami, który ogląda milion osób',correct:[0],explanation:'Publiczny kanał znajdzie każdy, także przez wyszukiwarkę.',hint:'Sprawdź, czy trzeba tu hasła albo specjalnego programu.'},
     {label:'Targ kradzionych kont do gier, którego nie otworzy zwykła przeglądarka',correct:[2],explanation:'Specjalne oprogramowanie, nielegalny towar i brak ochrony kupującego to dark web.',hint:'Hasło tu nie wystarczy. Czego jeszcze trzeba, żeby się tam dostać?'}
    ]},
    {type:'internetOcean',id:'ocean-bubble',mode:'bubble',points:1,label:'Symulacja: Twoja bańka'},
    choice('bubble-why','Ola widzi w aplikacji prawie same posty o siatkówce i mówi: „teraz wszyscy w to grają”. Skąd tyle tych postów?',['Aplikacja pokazuje modę z całego kraju','Aplikacja dobrała je do polubień Oli','Aplikacja losuje posty dla każdego'],[1],'Ola lubi siatkówkę, więc algorytm dokłada jej siatkówki, a inne tematy chowa. Ktoś z jej klasy może w tym czasie widzieć same motocykle. Feed nie mówi, co robią „wszyscy”.','Porównaj w symulacji swój wykres z wykresem drugiej osoby. Od czego zależała różnica?')
   ]},
  {id:'case',label:'Śledztwo',title:'Śledztwo: sprawdź, zanim udostępnisz',grouping:'pair',
   intro:'Czeka 6 przypadków. W każdym użyj narzędzi, wydaj werdykt i wskaż najmocniejszy dowód. Nie wszystko, co brzmi dziwnie, jest fałszem. Pracujcie w parze przy jednym urządzeniu; bez pary punkty są takie same.',
   reading:{title:'SIFT: cztery ruchy detektywa',paragraphs:['Nazwa pochodzi od angielskich słów. Stop: zatrzymaj się, zanim klikniesz. Investigate: sprawdź, kto to napisał. Find: poszukaj, co piszą inni. Trace: znajdź oryginał cytatu, zdjęcia lub liczby.','Strona sama o sobie zawsze powie, że jest uczciwa. Dlatego otwórz nową kartę i sprawdź ją w innych miejscach. To się nazywa czytanie lateralne. Tak pracują Demagog, Konkret24 i FakeHunter.'],example:{question:'Czym oszustwo różni się od fałszu?',answer:'Fałsz lub manipulacja przekręca fakty. Oszustwo chce czegoś od Ciebie: pieniędzy, danych karty, loginu. Zadaj pytanie: „czego ta wiadomość ode mnie chce?”.'}},
   ...note(13,'Pary pracują na jednym urządzeniu; osoby bez pary — same, z podpowiedzią obu ról w symulatorze. Chodź po klasie i pytaj „skąd to wiecie?”, a nie „jaka jest odpowiedź?”. Zanotuj, który przypadek najbardziej podzielił klasę (zwykle przypadek 6 — prawdziwy, albo 1 — manipulacja). Kto skończy wcześniej, niech wróci do przypadków z połową punktów i spróbuje zrozumieć błąd.','Po czym poznajesz, że ktoś chce od Ciebie pieniędzy lub danych, nawet jeśli wiadomość wygląda profesjonalnie?','Presja czasu, obca lub świeża domena, prośba o dane karty/login, opłata z góry, obietnica nierealnego zysku, konto nadawcy inne niż osoba z reklamy.','Uczniowie oceniają po wyglądzie („ładna strona”, „dużo polubień”, „brak błędów”) albo uznają wszystko zaskakujące za fałsz. Kłódka w przeglądarce nie oznacza uczciwej strony.','Poproś pary o znalezienie jednego prawdziwego ostrzeżenia CERT Polska lub artykułu fact-checkingowego i porównanie go z przypadkiem z symulatora.'),
   activities:[
    {type:'factCheck',id:'fact-check',pairMode:true,points:12,label:'Śledztwo SIFT: 6 przypadków'}
   ]},
  {id:'talk',label:'Werdykt',title:'Który przypadek najbardziej Was podzielił?',grouping:'class',
   intro:'Pary bronią werdyktu dowodem, a nie przeczuciem. Potem ułóż kroki SIFT, odpowiedz na pytanie o SMS i zapisz jedną własną zasadę.',
   ...note(6,'Wybierz przypadek, który najbardziej podzielił klasę. Poproś dwie pary o różnych werdyktach, by uzasadniły je dowodem (po 30 s). Dopytuj: „Skąd to wiesz?”, „Co by zmieniło Twoje zdanie?”, „Kto się zgadza i dlaczego?”. Nie rozstrzygaj od razu — niech klasa dojdzie do wniosku. Potem uczniowie sami układają SIFT i odpowiadają na pytanie o SMS.','Jaki dowód zmieniłby Twoje zdanie o tym przypadku?','Nowy, niezależny dowód: oficjalne źródło, oryginał zdjęcia, informacja z innego serwisu. Nie: liczba polubień ani to, że „wszyscy tak piszą”.','Dyskusja zamienia się w „mnie się wydaje”. Wracaj do dowodów z narzędzi SIFT. Uczniowie wchodzą w link „tylko popatrzeć” albo dzwonią pod numer z SMS-a. Pokaż, że bank i paczkę sprawdza się własną drogą.','Zapiszcie na tablicy klasowy „kodeks detektywa” z najlepszych zasad uczniów.'),
   activities:[
    {type:'factCheck',id:'sift-order',mode:'sift',points:1,label:'Kolejność kroków SIFT',question:'Ułóż kroki SIFT we właściwej kolejności.'},
    choice('sms-first','SMS od „banku”: „Zablokowaliśmy Twój BLIK. Odblokuj: bit-pomoc.top”. Co robisz najpierw?',['Klikam, ale tylko patrzę i nic nie wpisuję','Otwieram aplikację banku i tam sprawdzam','Dzwonię na numer, z którego przyszedł SMS'],[1],'Aplikacja banku pokaże prawdę bez pomocy nadawcy SMS-a. Potem przekaż wiadomość na 8080. To bezpłatny numer CERT Polska do zgłaszania podejrzanych SMS-ów.','Link i numer pochodzą od osoby, której nie znasz. Jak sprawdzić BLIK bez jej pomocy?'),
    {type:'text',id:'my-rule',question:'Moja zasada na przyszłość (1 zdanie):',placeholder:'Np. Zanim udostępnię, sprawdzam w nowej karcie, kto to napisał.',minLength:15,explanation:'Dobra zasada jest konkretna i wykonalna w 60 sekund, np. „Nie klikam linków z SMS-ów o dopłatach, tylko przekazuję je na 8080” albo „Zanim udostępnię, sprawdzam, czy piszą o tym niezależne źródła”. Porównaj ze swoją.'}
   ]},
  {id:'result',label:'Wynik',title:'Twoja karta detektywa',grouping:'solo',
   intro:'Tu widzisz punkty ze wszystkich zadań. Zrób zdjęcie karty albo pokaż ją nauczycielowi.',
   ...note(4,'Poproś uczniów o uzupełnienie samooceny i pokazanie karty. Zwróć uwagę na podsumowanie „Rozpoznane oszustwa: X/4” — to najważniejszy wskaźnik lekcji. Zakończ pytaniem wyjściowym.','Które oszustwo z dzisiejszych przypadków najłatwiej przegapić i dlaczego?','Najczęściej SMS z dopłatą (mała kwota usypia czujność) albo deepfake (twarz znanej osoby budzi zaufanie).','Uczniowie oceniają się tylko po punktach. Pokaż, że liczy się też zasada, którą zapisali, i to, czy rozumieją, gdzie zgłaszać oszustwa.','Poproś 2–3 chętne osoby o 30-sekundowe „ostrzeżenie dla klasy” o jednym typie oszustwa: po czym je poznać i gdzie zgłosić.'),
   activities:[
    {type:'resultCard',id:'result-card',title:'Karta detektywa',sources:['ocean-minute','l07-perm','zones-match','ocean-bubble','bubble-why','fact-check','sift-order','sms-first'],
     badges:[
      {min:0,name:'Turysta na plaży',text:'Moczysz stopy przy brzegu. Wróć do przypadków z połową punktów i sprawdź, który dowód był najmocniejszy.'},
      {min:0.5,name:'Nurek z latarką',text:'Widzisz więcej niż większość scrollujących. Jeszcze kilka dowodów i nikt Cię nie nabierze.'},
      {min:0.8,name:'Detektyw głębin',text:'Stop, źródło, inni, oryginał: masz to w małym palcu. Oszuści mogą się pakować.'}
     ]}
   ]}
 ],
 exitTicket:'Twoja zasada detektywa: STOP → kto to? → co piszą inni? → oryginał. SMS z podejrzanym linkiem przekazujesz na 8080 (bezpłatnie), podejrzaną stronę zgłaszasz na incydent.cert.pl.'
};
export default normalizeLessonReferences(referencedLesson);
