import {note, choice, reveal} from '../schema.js';

import {organizeSolo} from '../solo-organization.js';
const lessonForSolo = {
 id:'14',grade:3,order:3,title:'Urządzenia cyfrowe w szkole',
 subtitle:'Na praktykach to Ty będziesz „tym od komputerów”. Poćwicz na mapie sieci i sześciu zgłoszeniach.',
 topic:'Urządzenia cyfrowe w szkole',icon:'board',tags:['Sieć szkoły','Helpdesk','OSE'],duration:40,
 curriculum:'2024 Informatyka – liceum/technikum · urządzenia cyfrowe i sieci komputerowe w otoczeniu ucznia, bezpieczna praca w sieci',
 format:{
  name:'Symulacja helpdesku w parach',
  student:'Poznasz sieć szkoły na mapie i sprawdzisz, co pada przy awarii. Potem obsłużysz 6 zgłoszeń — najlepiej w parze (jedna osoba zgłasza, druga diagnozuje), ale da się też samemu. Efekt: zamknięte zgłoszenia i punkty na karcie wyniku.',
  teacher:'Lekcja opiera się na przypadkach (problem, projekt, przypadek). Najpierw krótki hak i powtórka o adresie MAC. Uczniowie samodzielnie poznają mapę sieci szkoły i analizują 4 awarie. Główna część to helpdesk w parach z tutoringiem rówieśniczym: zgłaszający ma kartę z pełnym opisem sytuacji, technik zadaje pytania i proponuje rozwiązanie; po 3 zgłoszeniach zamiana ról, a na koniec każdy domyka u siebie zgłoszenia, w których był zgłaszającym. Na koniec nauczanie dialogowe: rozmowa o zasadach (czy technik może obejść filtr, gdy prosi nauczyciel?).',
  grouping:'Pary na dwóch urządzeniach (może być telefon + komputer). Tryb „Sam(a)” jest domyślny i równorzędny (te same zgłoszenia i punkty, odpowiedzi zgłaszającego odsłaniają się automatycznie) — dla osoby bez pary albo gdy para się nie składa.',
  methods:[
   {name:'Problem, projekt i przypadek',url:'https://metodyka.covepolska.pl/metoda-problem-projekt-przypadek.html'},
   {name:'Tutoring rówieśniczy',url:'https://metodyka.covepolska.pl/metoda-peer-tutoring.html'},
   {name:'Nauczanie dialogowe',url:'https://metodyka.covepolska.pl/metoda-nauczanie-dialogowe.html'},
   {name:'Retrieval practice',url:'https://metodyka.covepolska.pl/metoda-retrieval-practice.html'}
  ]
 },
 objectives:['Opisuję rolę routera, przełącznika, punktu dostępowego, zapory i dysku sieciowego (NAS) w sieci szkoły.','Przewiduję, które urządzenia stracą sieć przy awarii konkretnego elementu.','Diagnozuję typowe usterki szkolnego sprzętu: zadaję trafne pytania i wybieram rozwiązanie.','Stosuję zasady bezpieczeństwa: nie obchodzę filtra, zgłaszam incydenty, rozmawiam rzeczowo i uprzejmie.'],
 materials:['Przeglądarka — jedno urządzenie na osobę; para w helpdesku siedzi obok siebie (może być telefon + komputer)','Opcjonalnie: projektor lub monitor interaktywny w sali do pokazania źródła wejścia i skrótu Win+P'],
 teacherGuide:{
  preparation:'Sprawdź, jak w Twojej szkole wygląda zgłaszanie usterek (zeszyt, e-mail, formularz) i kto jest administratorem — przyda się w rozmowie o zasadach. Klucz awarii: 1) punkt dostępowy na 2. piętrze: laptop w sali 21 i tablety; 2) przełącznik pracowni: komputery i monitor; 3) przełącznik główny: dalej działają e-dziennik i drukarka 3D (zaznaczenie routera lub OSE nie jest błędem); 4) router: wydruk idzie przez przełącznik pracowni, przełącznik główny i drukarkę. Diagnozy (kolejność odpowiedzi na ekranie jest losowa): 101 źródło HDMI 2, 102 wyjście dźwięku na monitor, 103 czyszczenie kolejki, 104 portal gości i kod, 105 zgłoszenie strony do odblokowania, 106 odłączenie od sieci i zgłoszenie.',
  summary:'Uczeń wyjaśnia, dlaczego przy awarii routera drukowanie w sieci lokalnej nadal działa, a internet nie. Zadaje pytania o objawy i połączenia, zanim coś zmieni. Wie, że filtra OSE się nie obchodzi, tylko zgłasza stronę do odblokowania, a podejrzany pendrive oznacza: odłączyć od sieci i zgłosić. Maks. 26 pkt na karcie wyniku.'
 },
 sections:[
  {id:'start',label:'Start',title:'Ile urządzeń jest w tej sali?',grouping:'class',
   intro:'Zgadnij, zanim policzycie. Potem jedno pytanie z lekcji o systemie szesnastkowym.',
   ...note(4,'Najpierw zgadywanie (15 s), potem wspólne liczenie na głos: telefony, słuchawki, zegarki, komputery, projektor, punkt dostępowy, kamera. Zwykle wychodzi dużo więcej, niż myślą. Powiedz: „Ktoś to wszystko podłącza, zabezpiecza i naprawia. Na praktykach — często uczeń technikum”. Potem pytanie powtórkowe o MAC.','Kto w szkole odpowiada za to, żeby te urządzenia działały, i do kogo zgłaszacie usterkę?','Administrator lub informatyk szkolny; zgłoszenie przez nauczyciela, sekretariat lub formularz (zależnie od szkoły).','Uczniowie liczą tylko komputery i projektor, pomijają telefony, słuchawki bezprzewodowe i punkt dostępowy Wi-Fi.','Zapytaj, ile z tych urządzeń ma adres MAC (wszystkie z Wi-Fi, Bluetooth lub gniazdem sieciowym).'),
   activities:[
    choice('dev-count','Ile urządzeń cyfrowych jest teraz w tej sali? Zgadnij, zanim policzycie.',['Mniej niż 10','10–20','Ponad 20'],[2],'Zwykle dużo więcej, niż się wydaje: telefony, smartwatche, słuchawki bezprzewodowe, komputery, projektor lub monitor, punkt dostępowy Wi-Fi, czasem kamera i drukarka. Każde z nich ktoś musi podłączyć, zabezpieczyć i naprawić.','Policz też telefony w kieszeniach, słuchawki i zegarki.'),
    choice('dev-mac','Adres MAC 00:1A:2B:3C:4D:5E — ile ma bajtów i która część wskazuje producenta?',['6 bajtów; pierwsze 3 (00:1A:2B) to producent (OUI)','12 bajtów; ostatnie 2 to producent','4 bajty, jak adres IPv4; producenta nie da się ustalić','6 bajtów; ostatnie 3 (3C:4D:5E) to producent'],[0],'6 par cyfr hex = 6 bajtów = 48 bitów. Pierwsze 3 bajty to OUI producenta, ostatnie 3 — numer konkretnej karty.','Każda para znaków to jeden bajt. Przypomnij sobie intruza PC-12 z serwerowni: który kawałek adresu zdradził producenta?')
   ]},
  {id:'map',label:'Mapa',title:'Mapa szkolnej sieci',grouping:'solo',
   intro:'Kliknij elementy uproszczonej mapy i sprawdź, co robią. Potem przejdź do zakładki Awarie i rozwiąż cztery zadania. Na końcu dopasuj objawy do elementów.',
   reading:{title:'Kto jest kim w sieci szkoły?',paragraphs:[
    'Internet dociera do szkoły z OSE, czyli Ogólnopolskiej Sieci Edukacyjnej. Dalej idzie przez router do przełącznika głównego, a z niego kablami do sal i punktów dostępowych. Punkty dostępowe zamieniają kabel na Wi-Fi.','Czytaj mapę z góry na dół. Awaria dotyka tego, co jest pod zepsutym elementem. To, co jest obok albo wyżej, działa dalej.','Nie wszystko na mapie potrzebuje szkolnej sieci. Klikaj elementy i sprawdzaj, skąd biorą dane. Przyda się to w trzeciej awarii.'
   ]},
   ...note(8,'Daj 2 minuty na klikanie elementów mapy, potem uczniowie rozwiązują 4 awarie i dopasowanie. Zwróć uwagę na awarię 3 (odwrotne pytanie) i 4 (droga wydruku). Po 6 minutach zapytaj klasę o awarię routera.','Padł router. Czy nauczyciel wydrukuje test z pracowni na drukarce w pokoju nauczycielskim? Dlaczego?','Tak. Wydruk idzie w sieci lokalnej: komputer → przełącznik pracowni → przełącznik główny → drukarka. Router jest potrzebny tylko do ruchu do internetu.','„Nie ma internetu, więc nic nie działa” — mylenie sieci lokalnej z internetem. Zaznaczanie zepsutego elementu jako „tracącego sieć”.','Zapytaj, dlaczego sieć gości jest oddzielona od sieci uczniów i nauczycieli (goście nie widzą drukarek, NAS ani komputerów szkoły).'),
   activities:[
    {type:'schoolNetwork',id:'net-map',mode:'map',points:4,label:'Mapa sieci: 4 awarie'},
    {type:'matching',id:'net-match',question:'Ktoś opisuje objaw. Od którego elementu sieci zaczniesz szukanie usterki?',options:['Router','Przełącznik w pracowni','Punkt dostępowy na parterze','Filtr OSE','Serwer NAS'],rows:[
     {label:'Komputery w jednej pracowni nie widzą sieci, reszta szkoły działa',correct:[1],explanation:'Przełącznik łączy kablami urządzenia w jednym miejscu. Gdy padnie, sieć traci tylko ta pracownia.',hint:'Wszystkie te komputery mają jedno wspólne pudełko z kablami. Znajdź je na mapie.'},
     {label:'Drukarki sieciowe działają, ale nikt w szkole nie ma internetu',correct:[0],explanation:'Router łączy sieć szkoły z internetem. Bez niego sieć lokalna działa dalej.',hint:'Sieć wewnątrz szkoły jest w porządku. Co stoi między nią a internetem?'},
     {label:'Nie otwiera się wspólny folder klasy z projektami',correct:[4],explanation:'NAS to dysk sieciowy: trzyma wspólne foldery, kopie zapasowe i nagrania z kamer.',hint:'Folder leży na jakimś dysku, ale nie w Twoim komputerze. Który element mapy jest dyskiem?'},
     {label:'Telefony na parterze straciły sieć, a komputery na kablu działają',correct:[2],explanation:'Punkt dostępowy nadaje Wi-Fi w swoim zasięgu. Komputery na kablu go nie potrzebują.',hint:'Porównaj, czym telefony i komputery łączą się z siecią.'},
     {label:'Zamiast filmu na lekcję widać komunikat „kategoria zablokowana”',correct:[3],explanation:'Filtr treści blokuje całe kategorie stron. Czasem trafi też w potrzebny materiał.',hint:'Sieć działa, skoro komunikat się wyświetlił. Kto zdecydował, żeby go pokazać?'}
    ]}
   ]},
  {id:'helpdesk',label:'Helpdesk',title:'Helpdesk: 6 zgłoszeń',grouping:'pair',
   intro:'W parze: jedna osoba zgłasza, druga diagnozuje. Bez pary? Zostań w trybie „Sam(a)” — odpowiedzi zgłaszającego odsłonią się same. Technik zadaje maks. 3 pytania, wybiera rozwiązanie i mówi zgłaszającemu, co się stało. W parze po 3 zgłoszeniach zamiana ról. Punkty: rozwiązanie za 1. razem 2 pkt (po poprawce 1), trafne pytania 1 pkt.',
   reading:{title:'Jak pracuje dobry technik?',paragraphs:[
    'Najpierw pytania, potem działanie. Zapytaj o objawy (co dokładnie widać?), o połączenia (co jest podłączone i gdzie?) i o zakres (czy innym też nie działa?). Masz tylko trzy pytania, więc wybierz te, które zawężą przyczynę.','Z możliwych rozwiązań wybierz najprostsze, które jest bezpieczne. Nie wymieniaj sprzętu, jeśli wystarczy zmienić ustawienie.','Na koniec powiedz po ludzku trzy rzeczy: co się stało, co już działa i co zrobić następnym razem.'
   ]},
   ...note(17,'Pary z sąsiadem wybierają w symulatorze „W parze” (osoby bez pary zostają w domyślnym trybie „Sam(a)”); jedna osoba „Technikiem”, druga „Zgłaszającym” — to samo zgłoszenie na obu urządzeniach. Zgłaszający czyta tylko to, o co technik zapyta. Po 3 zgłoszeniach zamiana ról. Na koniec każdy domyka u siebie zgłoszenia, w których był zgłaszającym (idzie szybko — zna sytuację). Krąż i słuchaj pytań technika, nie podpowiadaj rozwiązań.','Które pytanie najszybciej doprowadziło Was do rozwiązania i dlaczego?','Pytania o to, co dokładnie widać na ekranie, o połączenie (gniazdo, sieć) i czy problem dotyczy też innych — zawężają przyczynę.','Technicy od razu wybierają rozwiązanie „radykalne” (reinstalacja, restart routera). Pytają o markę sprzętu zamiast o objaw. Wybierają odpowiedzi w żargonie lub z wyższością.','Wymyśl siódme zgłoszenie z własnej szkoły (np. „tablica nie reaguje na dotyk”) i zapisz trzy pytania, które warto zadać.'),
   activities:[{type:'helpdesk',id:'hd-tickets',mode:'tickets',points:18,label:'Helpdesk: 6 zgłoszeń'}]},
  {id:'rules',label:'Zasady',title:'Zasady, które chronią sprzęt i ludzi',grouping:'class',
   intro:'Porozmawiajcie: czy technik może obejść filtr OSE, jeśli prosi o to nauczyciel? Potem rozwiąż dwie sytuacje i zapisz jedno własne postanowienie.',
   ...note(7,'Nauczanie dialogowe: zadaj pytanie o obejście filtra i poproś o argumenty obu stron (ok. 3 min). Doprowadź do wniosku: technik nie obchodzi zabezpieczeń, tylko zgłasza wyjątek administratorowi — także na prośbę nauczyciela. Potem dwie sytuacje i krótka deklaracja ucznia. Wspomnij, że sprzęt z programów (Aktywna Tablica, Laboratoria Przyszłości, Cyfrowy Uczeń) jest wspólny — zasady chronią go dla następnych roczników.','Czy technik może obejść filtr OSE, jeśli nauczyciel prosi o to na lekcji?','Nie. Obejście łamie zasady sieci i otwiera drogę zagrożeniom. Technik zgłasza adres administratorowi, który może dodać wyjątek; na lekcję — materiał zapasowy.','„Jeśli nauczyciel pozwolił, to wolno” — zgoda nauczyciela nie zmienia zasad bezpieczeństwa sieci. „Znaleziony pendrive można sprawdzić na własnym laptopie” — też nie.','Zapytaj, co powinno się znaleźć w dobrym zgłoszeniu usterki (gdzie, co widać, od kiedy, co już sprawdzono).'),
   activities:[
    reveal('rules-programs',[
     {title:'Aktywna Tablica',icon:'board',short:'Monitory, projektory, laptopy',text:'Program z lat 2020–2024. Szkoły kupowały z niego m.in. monitory interaktywne, projektory i laptopy.'},
     {title:'Laboratoria Przyszłości',icon:'settings',short:'Drukarki 3D, mikrokontrolery',text:'Sprzęt do pracowni: drukarki 3D, zestawy z mikrokontrolerami i czujnikami, sprzęt audio-wideo.'},
     {title:'Cyfrowy Uczeń',icon:'laptop',short:'Następca Aktywnej Tablicy',text:'Program na lata 2025–2029 dopłaca szkołom do sprzętu dla uczniów. Sprzęt zostaje w szkole i służy kolejnym rocznikom.'}
    ]),
    choice('rules-usb','Na ławce w pracowni leży pendrive z napisem „Oceny 3TI”. Co robisz?',['Podłączam, żeby sprawdzić, czyj jest','Oddaję nauczycielowi lub w sekretariacie, bez podłączania','Podłączam do swojego laptopa, bo szkolny jest cenniejszy','Wyrzucam do kosza'],[1],'Podrzucony nośnik z kuszącym napisem to znana przynęta. Nie podłączaj go nigdzie, także do własnego sprzętu. Administrator sprawdzi go bezpiecznie.','Ola ze zgłoszenia #106 też chciała tylko sprawdzić, czyj jest pendrive. Od czego zaczęły się jej kłopoty?'),
    choice('rules-password','Nauczyciel ma hasło do e-dziennika na karteczce przyklejonej do monitora. Co mu doradzisz?',['Przełożyć karteczkę pod klawiaturę','Skrócić hasło, żeby dało się zapamiętać','Zmienić je i zapisać w menedżerze haseł','Nic, bo sala jest zamykana na klucz'],[2],'Karteczkę widział każdy, kto był w sali, a w e-dzienniku są dane uczniów. Stare hasło trzeba więc uznać za znane innym. Dobrze jest też włączyć logowanie dwuetapowe.','Kto mógł zobaczyć karteczkę przez ostatni miesiąc? Czy to hasło jest jeszcze tajne?'),
    {type:'text',id:'rules-habit',question:'Jedna rzecz, którą zmienię w swoich nawykach przy sprzęcie w szkole lub w domu:',minLength:10,explanation:'Dobre postanowienie jest konkretne, np. „Nie podłączam znalezionych nośników”, „Zanim zrestartuję, pytam, co dokładnie widać”, „Zgłaszam zablokowaną stronę zamiast szukać VPN-a”.'}
   ]},
  {id:'result',label:'Wynik',title:'Twój wynik',grouping:'class',
   intro:'Punkty z powtórki, mapy sieci, helpdesku i zasad. Zaznacz samoocenę, pokaż kartę nauczycielowi i powiedz, które zgłoszenie było najtrudniejsze.',
   ...note(4,'Pokaż najczęstszy błąd z helpdesku (zwykle restart routera albo VPN) i zapytaj, jak brzmiałoby lepsze rozwiązanie. Uczniowie robią zdjęcie karty albo pokazują ją.','Które zgłoszenie było najtrudniejsze i czego zabrakło w pytaniach?','Zwykle #102 (dźwięk) lub #104 (sieć gości) — brakowało pytania o wybrane urządzenie wyjściowe lub o portal logowania.','Uczniowie uważają, że pytania „grzecznościowe” wystarczą; ważne są pytania zawężające przyczynę.','Poproś o zapisanie jednej rzeczy, którą sprawdzą w szkole, zanim zgłoszą usterkę.'),
   activities:[{type:'resultCard',id:'result',title:'Helpdesk szkolny — wynik',sources:['dev-mac','net-map','net-match','hd-tickets','rules-usb','rules-password'],badges:[
    {min:0,name:'Ten, co restartuje',text:'Restart czasem działa. Ale dziś już wiesz, że najpierw się pyta.'},
    {min:0.5,name:'Szkolny helpdesk',text:'Projektor, drukarka, Wi-Fi: ogarniasz. Nauczyciele zaczynają znać Twoje imię.'},
    {min:0.85,name:'Administrator w przebraniu ucznia',text:'Diagnoza, kultura, bezpieczeństwo. Na praktykach nie będziesz „tym nowym”.'}
   ]}]}
 ],
 exitTicket:'Wiesz, co robi router, przełącznik i punkt dostępowy, i umiesz przewidzieć skutki awarii. Przy zgłoszeniu najpierw pytasz, potem działasz. Zabezpieczeń nie obchodzisz.'
};
import {normalizeLessonReferences} from '../lesson-references.js';
const referencedLesson = organizeSolo(lessonForSolo);
export default normalizeLessonReferences(referencedLesson);
