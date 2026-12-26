import {note, choice, reveal} from '../schema.js';

import {organizeSolo} from '../solo-organization.js';
const lessonForSolo = {
 id:'09',grade:1,order:7,title:'Korzystanie z wybranych e-usług',
 subtitle:'Przećwiczysz e-receptę, bilet ze zniżką i zwrot podatku. Nauczysz się też poznawać fałszywe strony.',
 topic:'Korzystanie z wybranych e-usług',icon:'idcard',tags:['e-recepta','ulga 37%','PIT-0'],duration:44,
 curriculum:'Podstawa programowa informatyki (liceum/technikum): korzystanie z usług i zasobów sieciowych, bezpieczeństwo danych',
 format:{
  name:'Układanka (jigsaw) w parach + tutoring rówieśniczy',
  student:'W parze każdy zostaje ekspertem innej sprawy: zdrowie, dojazdy albo pieniądze z pracy. Potem pokazujesz swoją sprawę partnerowi, a on Tobie; trzecią przechodzicie razem. Na koniec test — każdy odpowiada sam, więc słuchaj uważnie. Bez pary? Przechodzisz wszystkie trzy sprawy sam. Efekt: wiesz, jak załatwić receptę, bilet ze zniżką i zwrot podatku bez kolejki.',
  teacher:'Najpierw wszyscy uczą się bezpiecznego logowania i rozpoznawania fałszywych stron. Potem układanka w parach: każda osoba wybiera inny moduł (A, B albo C) i samodzielnie przechodzi go w symulatorze, kończąc „Kartą eksperta”. W etapie uczenia każdy w 3 minuty pokazuje partnerowi swoją sprawę według ramy z checklisty, a partner zadaje pytania z kart; trzeci moduł para przechodzi razem (jedna osoba czyta, druga klika). Nie przydzielasz ról — pary same wybierają moduły. Test sprawdza wiedzę ze wszystkich modułów indywidualnie — to buduje odpowiedzialność za uczenie innych. Twoja rola: pilnować czasu, podchodzić do ekspertów tego samego modułu i sprawdzać, czy ich 3 zdania są poprawne.',
  grouping:'Pary: każda osoba bierze inny moduł (A — Zdrowie, B — Dojazdy albo C — Pieniądze i praca), trzeci przechodzicie razem w etapie uczenia. Moduły wybiera para, nauczyciel ich nie przydziela. Uczeń bez pary przechodzi wszystkie trzy moduły w skrócie (ok. 4–5 min każdy) i czyta karty eksperta zamiast etapu uczenia.',
  methods:[
   {name:'Uczenie kooperacyjne',url:'https://metodyka.covepolska.pl/metoda-uczenie-kooperacyjne.html'},
   {name:'Tutoring rówieśniczy',url:'https://metodyka.covepolska.pl/metoda-peer-tutoring.html'},
   {name:'Retrieval practice',url:'https://metodyka.covepolska.pl/metoda-retrieval-practice.html'}
  ]
 },
 objectives:[
  'Loguję się do e-usług z weryfikacją dwuetapową i rozpoznaję fałszywe strony logowania po adresie.',
  'Wiem, jak zrealizować e-receptę i e-skierowanie oraz komu wolno podać kod.',
  'Wybieram właściwą ulgę na bilet (37% lub 49%) i liczę cenę biletu ze zniżką.',
  'Wyjaśniam, jak odzyskać zaliczkę podatku dzięki uldze dla młodych i po co zastrzec PESEL.'
 ],
 materials:['Komputer lub telefon z przeglądarką — każdy uczeń swój','Symulator nie wymaga logowania ani prawdziwych danych; PESEL w zadaniach jest fikcyjny (przykład)'],
 teacherGuide:{
  preparation:'Przed etapem 3 połącz uczniów w pary z sąsiadem z ławki; para sama wybiera, kto bierze który moduł. Osoba bez pary robi wszystkie trzy moduły. Ekrany login.gov.pl, IKP, apteki, PKP Intercity i e-Urzędu Skarbowego (Twój e-PIT) to symulacje z fikcyjnymi danymi — odwzorowują przebieg prawdziwych usług, ale nie łączą się z nimi. W tekstach wymieniamy realne usługi (mObywatel, IKP, Twój e-PIT, 8080, incydent.cert.pl) jako fakty do zapamiętania.',
  summary:'Uczeń loguje się z kodem SMS, odróżnia domenę kończącą się na .gov.pl od podróbek (np. login.gov.pl.login-check.xyz, login-gov.pl, m0bywatel.pl). Realizuje e-receptę PESEL + 4-cyfrowy kod, wybiera ulgę 37% na bilet jednorazowy (49% — miesięczny imienny, 51% — tylko studenci), liczy 42 zł × 0,63 = 26,46 zł, odzyskuje zaliczkę 230 zł dzięki uldze dla młodych i wie, po co zastrzec PESEL. Pytanie dodatkowe: dlaczego kłódka w przeglądarce nie gwarantuje, że strona jest prawdziwa?'
 },
 sections:[
  {id:'start',label:'Start',title:'Okienko czy aplikacja?',grouping:'class',
   intro:'Dwa pytania na rozgrzewkę: jedno o sprawie urzędowej, drugie z poprzedniej lekcji.',
   ...note(4,'Zapytaj, kto załatwiał już coś online sam (np. mLegitymacja, e-recepta, bilet). Pierwsze pytanie to hak, drugie — powtórka z poprzedniej lekcji. Zapowiedz, że dziś każdy zostanie ekspertem jednej sprawy i pokaże ją partnerowi.','Jaką sprawę Ty albo Twoja rodzina ostatnio załatwialiście w urzędzie lub przychodni osobiście?','Np. recepta, legitymacja, zaświadczenie, bilet miesięczny. Wiele z nich da się dziś załatwić online.','Uczniowie myślą, że e-usługi są „dla dorosłych”. Tymczasem mLegitymację, bilet z ulgą czy e-receptę obsługują sami, a od 16 lat logują się do swojego konta pacjenta.','Zapytaj, kto ma już mLegitymację w telefonie i czy konduktor ją kiedyś sprawdzał.'),
   activities:[
    choice('l09-time','Masz 18 lat i chcesz zastrzec swój PESEL. Jak zrobisz to najszybciej?',['Złożę wniosek w urzędzie gminy','Użyję aplikacji mObywatel','Wyślę list do swojego banku'],[1],'W mObywatelu lub na gov.pl to kilka kliknięć i nic nie kosztuje. W urzędzie gminy też się da, ale trzeba tam dojechać. Usługa jest dla osób pełnoletnich.','Które z tych rozwiązań masz przy sobie nawet w autobusie?'),
    choice('l09-pdf','Powtórka: który operator pokaże tylko pliki PDF?',['site:pdf','filetype:pdf','"pdf"'],[1],'filetype:pdf zostawia tylko pliki PDF, np. regulaminy, cenniki i formularze urzędowe. Samo „pdf” w cudzysłowie szuka tylko takiego słowa.','Po angielsku „typ pliku” to file type. Który operator tak się nazywa?')
   ]},
  {id:'login',label:'Logowanie',title:'Wejście bez wpadki',grouping:'solo',
   intro:'Najpierw zaloguj się na ćwiczeniowej stronie login.gov.pl kodem z SMS-a. Potem oceń cztery sytuacje: prawdziwa strona czy pułapka? Skończysz, gdy wszystkie będą miały znak zaliczenia.',
   reading:{title:'Dwa zamki i czytanie adresu',paragraphs:['Do e-usług państwa logujesz się przez login.gov.pl: profilem zaufanym (login i hasło), przez bank albo aplikacją mObywatel. Po haśle przychodzi kod SMS. To drugi zamek, czyli weryfikacja dwuetapowa.','Oszuści podrabiają strony logowania. Znajdź w adresie pierwszy pojedynczy „/” i czytaj od niego w lewo. Tuż przed nim musi stać .gov.pl, z kropką, a nie z myślnikiem.','Podejrzany SMS przekaż na 8080 (bezpłatnie). Podejrzaną stronę zgłoś na incydent.cert.pl.'],example:{question:'Czy kłódka przy adresie oznacza bezpieczną stronę?',answer:'Nie. Kłódka mówi tylko, że połączenie jest szyfrowane. Oszust też może ją mieć. Liczy się domena.'}},
   ...note(7,'Uczniowie pracują sami. Po 4 minutach zatrzymaj klasę na sytuacji 2 (adres z .gov.pl na początku i .xyz na końcu) i zapytaj, kto dał się złapać. Pokaż na tablicy, jak czytać adres od końca do pierwszego „/”.','Który fragment adresu decyduje o tym, do kogo należy strona?','Domena tuż przed pierwszym „/”, czytana od końca: np. …login-check.xyz należy do właściciela login-check.xyz, a nie do login.gov.pl.','Uczniowie ufają kłódce i temu, że adres „zaczyna się od” znanej nazwy. Nie zauważają cyfry 0 zamiast litery o ani myślnika zamiast kropki.','Poproś uczniów o sprawdzenie w swoim telefonie, czy mają włączone powiadomienia z aplikacji banku albo mObywatela i jak wygląda prawdziwy SMS z kodem.'),
   activities:[
    {type:'eServices',id:'es-login',mode:'login',points:5,label:'Logowanie z kodem SMS i 4 pułapki'},
    {type:'reportGuide',id:'report-guide',title:'Wpadło Ci oszustwo? Zgłoś je w minutę'}
   ]},
  {id:'expert',label:'Ekspert',title:'Zostań ekspertem jednej sprawy',grouping:'pair',
   intro:'W parze każdy wybiera inny moduł: A — Zdrowie, B — Dojazdy albo C — Pieniądze i praca. Przejdź 4 kroki i zapamiętaj 3 zdania z Karty eksperta — za chwilę pokażesz swoją sprawę partnerowi. Pracujesz sam? Przejdź wszystkie trzy moduły, każdy w skrócie.',
   reading:{title:'Trzy sprawy, które załatwisz sam',paragraphs:['Zdrowie: receptę i skierowanie dostajesz na swoje Internetowe Konto Pacjenta. Każde z nich ma własny kod, więc sprawdź, który jest do czego.','Dojazdy: wysokość ulgi zależy od dwóch rzeczy. Kim jesteś: uczniem czy studentem? Jaki bilet kupujesz: jednorazowy czy miesięczny?','Pieniądze: kto nie skończył 26 lat, nie płaci podatku od zarobków do 85 528 zł rocznie. To ulga dla młodych. Firma zwykle stosuje ją sama, ale zdarzają się pomyłki. Dane sprawdza się raz w roku w zeznaniu Twój e-PIT.']},
   ...note(12,'Sprawdź, czy w każdej parze moduły się nie powtarzają. Po 8 minutach poproś 2–3 osoby z tym samym modułem o przeczytanie na głos swoich 3 zdań z Karty eksperta — czy się zgadzają (szybkie sprawdzenie z całą klasą). Uczniowie solo robią wszystkie moduły szybciej, bez czytania całych treści.','Jakie jedno zdanie z Twojej karty eksperta jest najważniejsze dla kogoś w Twoim wieku?','A: kodu recepty nie wrzucasz na grupę. B: 37% na jednorazowy, 51% to nie dla uczniów. C: zaznacz ulgę dla młodych i odzyskasz zaliczkę.','Moduł B: wybór ulgi 51% (studencka). Moduł A: wpisanie długiego klucza zamiast 4-cyfrowego kodu. Moduł C: przekonanie, że zaliczka podatku przepada.','Szybsi uczniowie przechodzą już teraz trzeci moduł (ten, którego nie wybrała para) — liczy się najlepszy, ale zdobyta wiedza przyda się w teście.'),
   activities:[
    {type:'eServices',id:'es-expert',mode:'expert',points:4,label:'Moduł eksperta (A, B lub C)'}
   ]},
  {id:'teach',label:'Uczę',title:'Pokaż partnerowi swoją sprawę',grouping:'pair',
   intro:'W poprzednim etapie każdy z Was załatwił INNĄ sprawę. Teraz po kolei pokazujecie je sobie nawzajem, a sprawę, której nikt nie robił, przechodzicie razem. Za chwilę test ze wszystkich trzech spraw — i każdy pisze go sam.',
   reading:{title:'Jak to zrobić: 3 tury po 3 minuty',paragraphs:[
    'Tura 1 — mówi pierwsza osoba (jej sprawa). Tura 2 — mówi druga osoba. Tura 3 — trzecią sprawę przechodzicie razem w symulatorze: jedna osoba czyta polecenie, druga klika. Nauczyciel mówi „zmiana”, gdy mija czas.',
    'Gdy mówisz Ty: 1) pokaż na swoim ekranie, co klikałeś w poprzednim etapie; 2) przeczytaj 3 zdania z „Karty eksperta” (jest na dole Twojej sprawy); 3) zadaj partnerowi jedno pytanie z listy poniżej i sprawdź, czy dobrze odpowiada.',
    'Gdy słuchasz: zadaj ekspertowi co najmniej jedno pytanie z listy poniżej. W teście będą bardzo podobne pytania, więc to Twoja ściąga — tylko w głowie.'],
    example:{question:'Nie masz pary i pracujesz sam?',answer:'Wróć do etapu „Ekspert” i załatw pozostałe dwie sprawy — po każdej pojawi się jej Karta eksperta. Potem odpowiedz sobie na pytania z listy poniżej. Tak przygotujesz się do testu.'}},
   ...note(9,'Mierz czas głośno: 3 × 3 minuty. Po każdej turze powiedz „zmiana”. W trzeciej turze pary przechodzą razem moduł, którego nikt nie robił. Chodź między parami i słuchaj, czy eksperci zadają pytania sprawdzające, a nie tylko czytają. Uczniowie pracujący solo w tym czasie czytają trzy Karty eksperta i odpowiadają sobie na pytania z kart poniżej.','Jak sprawdzisz, że kolega naprawdę zrozumiał Twoją sprawę, a nie tylko kiwa głową?','Zadam pytanie, np. „ile zapłacisz za bilet za 30 zł z ulgą?” albo „komu możesz podać kod recepty?”, i poproszę, żeby powtórzył najważniejszy krok własnymi słowami.','Ekspert czyta kartę na głos i nie sprawdza zrozumienia. Słuchacz nie zadaje pytań, bo „i tak wie”.','Poproś chętne pary o wymyślenie jednego podchwytliwego pytania do testu — zadasz je całej klasie.'),
   activities:[
    {type:'checklist',id:'teach-check',items:['Pokazałem/am partnerowi na ekranie swoją sprawę (sam: przeszedłem/am wszystkie trzy)','Przeczytałem/am 3 zdania z mojej Karty eksperta','Zadałem/am jedno pytanie z listy i partner dobrze odpowiedział (sam: odpowiedziałem/am sobie)','Trzecią sprawę przeszliśmy razem i znam jej Kartę eksperta'],explanation:'Gotowe. Kto tłumaczy innym, sam zapamiętuje najlepiej. Teraz test — każdy odpowiada sam.'},
    reveal('teach-questions',[
     {title:'Pytania do osoby A',icon:'shield',short:'Recepta i skierowanie',text:'Co dokładnie podaję w aptece? Czym kod różni się od długiego klucza recepty? Czy mama może wykupić mój lek? Czy e-skierowanie można zgubić?'},
     {title:'Pytania do osoby B',icon:'location',short:'Bilet ze zniżką',text:'Ile procent zniżki mam na bilet jednorazowy, a ile na miesięczny? Czy zdjęcie legitymacji wystarczy? Co się stanie, jeśli kupię bilet z ulgą 51%? Ile zapłacę za bilet za 30 zł?'},
     {title:'Pytania do osoby C',icon:'energy',short:'Zwrot podatku i PESEL',text:'Do ilu lat mam ulgę dla młodych? Co zrobić, gdy firma pomyłkowo pobrała podatek? Jak bezpiecznie odebrać zwrot? Kto może zastrzec PESEL i po co?'}
    ])
   ]},
  {id:'test',label:'Test',title:'Test: sześć pytań o trzy sprawy',grouping:'solo',
   intro:'Sześć pytań: po dwa z każdego modułu. Nie zaglądasz do partnera — sprawdzasz, jak dobrze Cię nauczył (i jak dobrze Ty nauczyłeś jego).',
   ...note(8,'Poproś o ciszę i samodzielną pracę. Po teście zapytaj pary, które pytanie sprawiło najwięcej kłopotu — to sygnał, który ekspert musi coś doprecyzować. Omów krótko pytanie z najniższą liczbą poprawnych odpowiedzi.','Które pytanie wymagało powrotu do modułu i czego w nim szukałeś?','Od partnera: z jego karty, pokazu na ekranie albo pytania, które mu zadałem — albo z modułu, który przeszliśmy razem.','Mylenie ulg 37%/49%/51%. Liczenie ceny jako 37% ceny zamiast 63%. Przekonanie, że zastrzeżenie PESEL chroni przed spamem.','Policz cenę miesięcznego biletu imiennego z ulgą 49%, jeśli normalny kosztuje 200 zł (102 zł).'),
   activities:[
    choice('test-rx-code','A · Realizujesz e-receptę w aptece. Co podajesz farmaceucie?',['Imię, nazwisko i datę urodzenia','PESEL i 4-cyfrowy kod recepty','PESEL i nazwę leku z recepty'],[1],'Kod masz w SMS-ie, e-mailu albo na koncie pacjenta. Dajesz go tylko farmaceucie lub zaufanej osobie, która wykupuje lek za Ciebie.','Przypomnij sobie formularz w aptece z modułu Zdrowie. Były w nim dwa pola.'),
    choice('test-ikp','A · Od ilu lat możesz sam logować się do swojego Internetowego Konta Pacjenta?',['Od 13 lat','Od 16 lat','Dopiero od 18 lat'],[1],'Od 16 lat logujesz się samodzielnie (z ograniczonymi uprawnieniami). Do 18. roku życia dostęp do Twojego konta mają też rodzice.','To wiek, który część z Was już ma.'),
    choice('test-37','B · Jedziesz raz na mecz do innego miasta. Jaką ulgę kolejową ma uczeń technikum na taki bilet?',['37%','49%','51%'],[0],'To bilet jednorazowy, więc 37%. Ulga 49% dotyczy biletów miesięcznych imiennych, a 51% mają studenci.','Najpierw ustal rodzaj biletu: jednorazowy czy miesięczny. Od tego zależy procent.'),
    choice('test-price','B · Normalny bilet na ten przejazd kosztuje 30 zł. Ile zapłacisz ze swoją ulgą?',['11,10 zł','18,90 zł','14,70 zł'],[1],'Płacisz 63% ceny: 30 zł × 0,63 = 18,90 zł. 11,10 zł to sama zniżka, a 14,70 zł to cena z ulgą studencką 51%.','Zniżka to część, której nie płacisz. Jaki procent ceny zostaje do zapłaty?'),
    choice('test-pit0','C · Ola ma 20 lat i prawo do ulgi dla młodych. Firma pomyłkowo pobrała jej 150 zł zaliczki na podatek. Co może zrobić Ola?',['Nic, bo zaliczki się nie zwraca','Odzyskać ją w zeznaniu Twój e-PIT','Poprosić bank o cofnięcie przelewu'],[1],'W zeznaniu Ola sprawdza dane i ulgę. Jeśli podatek wynosi 0 zł, pobrana zaliczka jest nadpłatą i wraca na konto. Kwota jest wymyślona.','Raz w roku porównuje się podatek pobrany z tym, który się należał. Gdzie to się robi?'),
    choice('test-pesel','C · Co daje osobie pełnoletniej zastrzeżenie PESEL?',['Trudniej wziąć kredyt na jej dane','Przestają przychodzić fałszywe SMS-y','Nikt obcy nie wejdzie na jej pocztę'],[0],'Bank musi sprawdzić, czy PESEL jest zastrzeżony, zanim da kredyt. Przed fałszywymi SMS-ami i kradzieżą hasła zastrzeżenie nie chroni.','Pomyśl, do czego oszust używa cudzego numeru PESEL, gdy ma też imię i nazwisko.')
   ]},
  {id:'result',label:'Wynik',title:'Twoja karta obywatela online',grouping:'solo',
   intro:'Tu są punkty z logowania, trzech spraw i testu. Wybierz jedną sprawę, którą załatwisz w ten sposób naprawdę.',
   ...note(4,'Uczniowie uzupełniają samoocenę i pokazują kartę. Zapytaj pary, czy ich wyniki z testu są podobne — jeśli jedna osoba ma dużo mniej, to znak, że moduł partnera trzeba było lepiej wyjaśnić. Zakończ pytaniem wyjściowym.','Którą z dzisiejszych spraw załatwisz jako pierwszą w prawdziwym życiu?','Np. mLegitymacja i bilet z ulgą 37%, oświadczenie o uldze dla młodych u pracodawcy w wakacje, zastrzeżenie PESEL.','Uczniowie myślą, że e-usługi to „nuda dla dorosłych”. Pokaż, że chodzi o konkretne pieniądze: 15,54 zł na jednym bilecie, 230 zł zwrotu podatku.','Zapytaj, kto chce na następnej lekcji pokazać klasie, jak dodać mLegitymację do mObywatela (na własnym telefonie, dobrowolnie).'),
   activities:[
    {type:'resultCard',id:'result-card',title:'Karta obywatela online',sources:['l09-time','l09-pdf','es-login','es-expert','test-rx-code','test-ikp','test-37','test-price','test-pit0','test-pesel'],
     badges:[
      {min:0,name:'Petent w kolejce',text:'Na razie numerek 147 i krzesło pod ścianą. Wróć do modułów. Każdy zajmuje kilka minut, a kolejka godziny.'},
      {min:0.5,name:'Obywatel online',text:'Logujesz się bez wpadki i wiesz, gdzie szukać. Jeszcze kilka szczegółów i urzędnik będzie potrzebny tylko do „dzień dobry”.'},
      {min:0.85,name:'Cyfrowy załatwiacz spraw',text:'Recepta, bilet ze zniżką i zwrot podatku. Ogarniasz to z telefonu szybciej, niż ktoś znajdzie długopis w okienku.'}
     ]}
   ]}
 ],
 exitTicket:'Zapamiętaj: adres kończy się na .gov.pl przed pierwszym „/”; e-recepta = PESEL + 4-cyfrowy kod; uczeń = 37% (jednorazowy) i 49% (miesięczny); do 26 lat ulga dla młodych, zaliczka wraca w Twoim e-PIT; zastrzeż PESEL w mObywatelu.'
};
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = organizeSolo(lessonForSolo);
export default normalizeLessonReferences(referencedLesson);
