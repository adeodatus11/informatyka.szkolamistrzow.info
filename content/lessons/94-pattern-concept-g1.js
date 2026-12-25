import base from './53-text-algorithms.js';
import {note, choice} from '../schema.js';
import {normalizeLessonReferences} from '../lesson-references.js';

const [baseStart,,,basePattern]=base.sections;
const baseEnd=base.sections.at(-1);

const start={...baseStart,title:'Znajdź słowo w długim regulaminie',grouping:'solo',
 intro:'Regulamin sklepu ma czterdzieści stron, a Ciebie obchodzi tylko zwrot. Ctrl+F znajduje go w ułamku sekundy. Dziś wykonasz tę pracę ręcznie, a na następnej lekcji napiszesz do niej program.',
 reading:{title:'Tekst i wzorzec',paragraphs:[
  'Słowo wpisane w okienko wyszukiwarki to wzorzec. Miejsce, które przeszukujesz, to tekst. Wzorcem może być słowo, jego kawałek, a nawet jedna litera.',
  'Komputer nie rozumie regulaminu. Przykłada wzorzec do tekstu i porównuje pojedyncze znaki, dokładnie tak jak przy układaniu kontaktów.'
 ]},
 ...note(5,'Otwórz dowolny regulamin, wciśnij Ctrl+F i wpisz „zwrot”. Zapytaj, skąd program wie, gdzie podświetlić. Potem powtórka bez notatek: pierwsza różnica kończy porównanie. Po błędzie uczeń poprawia odpowiedź i mówi dlaczego.','Skąd wyszukiwarka wie, że słowo zaczyna się właśnie tutaj?','Porównała litery wzorca z literami tekstu w tym miejscu i wszystkie się zgadzały.','Przekonanie, że komputer szuka całych słów. On porównuje znaki, więc „zwrot” znajdzie też w „bezzwrotny”.','Sprawdźcie, co podświetli Ctrl+F po wpisaniu samego „ro”.'),
 activities:[choice('94-recall','Powtórka: porównujesz „kot” i „kura” znak po znaku. Kiedy możesz skończyć?',['Po porównaniu wszystkich znaków','Na pierwszej różnicy','Zawsze po pierwszym znaku'],[1],'Znaki „o” i „u” są różne i to rozstrzyga. Dalszych liter nie trzeba sprawdzać. Tak samo skończysz porównywanie wzorca w jednym miejscu tekstu.','Porównaj litery po kolei: k z k, potem o z u. Czy następne litery mogą jeszcze coś zmienić?')]};

const model={...basePattern,id:'model',label:'Okna',title:'Przesuń wzorzec o jeden znak',
 intro:'Zanim zaczniesz porównywać litery, ustal, w ilu miejscach wzorzec w ogóle się mieści.',
 reading:{title:'Okno, czyli miejsce na wzorzec',paragraphs:[
  'Wyobraź sobie pasek papieru z napisem „tek”. Kładziesz go na początku słowa „kotek”: to okno 0. Przesuwasz o jeden znak i masz okno 1, potem okno 2. Dalej pasek wystaje poza tekst, więc kończysz.',
  'Okna są trzy. Policzysz je bez rysowania: długość tekstu minus długość wzorca, plus 1. Tutaj 5 − 3 + 1 = 3.',
  'Przesuwasz zawsze o jeden znak, także po trafieniu. W „kukuku” wzorzec „kuku” pasuje w oknie 0 i w oknie 2, choć oba trafienia mają wspólne litery.'
 ],example:{question:'Tekst „lody”, wzorzec „od”. Ile okien i gdzie jest trafienie?',answer:'4 − 2 + 1 = 3 okna: 0, 1 i 2. Wzorzec pasuje w oknie 1.'}},
 ...note(9,'Pokaż na tablicy pasek papieru z „tek” nad słowem „kotek” i licz okna razem z klasą. Potem uczniowie odpowiadają sami, z rysunkiem kratek na kartce. Przy „aaaa” poproś jedną osobę o przesuwanie paska przy tablicy.','Dlaczego ostatnie okno nie zaczyna się na ostatnim znaku tekstu?','Wzorzec dłuższy niż jeden znak by się tam nie zmieścił. Ostatnie okno musi się skończyć na końcu tekstu.','Zapominanie o oknie 0 i wynik o jeden za mały.','Poproś o tekst i wzorzec, dla których jest dokładnie jedno okno.'),
 activities:[
  choice('94-windows','Tekst ma 5 znaków, a wzorzec 2. W ilu miejscach zmieści się cały wzorzec?',['5','3','4'],[2],'5 − 2 + 1 = 4. Wzorzec może zacząć się na pozycjach 0, 1, 2 i 3.','Narysuj pięć kratek i przesuwaj po nich pasek na dwie kratki. Licz też położenie na samym początku.'),
  choice('94-overlap','Na których pozycjach wzorzec „aa” pasuje do tekstu „aaaa”?',['0 i 2','0, 1 i 2','Tylko 0'],[1],'W każdym z trzech okien stoją dwie litery „a”. Trafienia mogą na siebie zachodzić, bo przesuwasz wzorzec o jeden znak.','Połóż pasek z dwiema kratkami na początku i przesuwaj po jednej kratce. Sprawdź każde położenie.')
 ]};

const practice={...basePattern,title:'Wykonaj wyszukiwanie krok po kroku',
 intro:'Najpierw obejrzyj przykład z meczem, klikając „Dalej”. Potem w dwóch rundach to Ty decydujesz o każdym ruchu. Skończysz, gdy obie rundy i trzy pytania pod nimi będą miały znak ✓.',
 reading:{title:'Zasady ruchu w jednym oknie',paragraphs:[
  'Porównujesz znaki od lewej. Gdy trafisz na różne, przesuwasz wzorzec o jedno miejsce i zaczynasz od jego początku. Gdy są równe, sprawdzasz następny znak.',
  'Trafienie masz dopiero wtedy, gdy zgadza się cały wzorzec. Zapisujesz numer okna i też przesuwasz o jeden. Ta metoda nazywa się naiwna, bo sprawdza po kolei każde miejsce i nie szuka skrótów.'
 ]},
 ...note(24,'Przejdź na projektorze przykład „mecz” przyciskiem „Dalej” i czytaj licznik porównań. Potem rundy. Symulator nie przepuszcza złego ruchu i podpowiada, na co spojrzeć. Poproś, żeby uczeń nazwał porównywane znaki, zanim kliknie. Zostaw czas na poprawę odpowiedzi o koszcie.','Skąd wiesz, że to już trafienie, a nie tylko dobry początek?','Zgadza się ostatni znak wzorca, więc zgadzają się wszystkie.','Klikanie trafienia przed ostatnim znakiem wzorca. Drugi częsty błąd to przeskok o całą długość wzorca po trafieniu.','Policz na kartce porównania dla tekstu „aaaaaaaaab” i wzorca „aab”. Wychodzi 8 okien po 3 porównania, razem 24.')};

const end={...baseEnd,title:'Sprawdź wynik i przypadek bez okien',
 intro:'Jeszcze jedno pytanie o nietypowe dane. Potem zaznacz samoocenę i pokaż kartę nauczycielowi.',
 ...note(7,'Zbierz odpowiedzi na pytanie o za długi wzorzec, zanim uczniowie otworzą kartę. Zapytaj też, ile trafień da „aa” w „aaa”. Na następnej lekcji ten sam algorytm powstanie w Pythonie, więc zostaw na tablicy rysunek paska i okien.','Dlaczego po trafieniu przesuwasz wzorzec tylko o jedno miejsce?','Następne trafienie może zacząć się w środku poprzedniego, tak jak „kuku” w „kukuku”.','Próba porównywania poza końcem tekstu. W programie skończy się to błędem indeksu.','Zapisz algorytm w trzech zdaniach po polsku, bez kodu. Przyda się na następnej lekcji.'),
 activities:[
  choice('94-edge','Wzorzec ma 5 znaków, a tekst tylko 3. Ile okien sprawdzisz?',['Żadnego, bo wzorzec się nie mieści','Jedno, na początku tekstu','Trzy, bo tyle jest znaków'],[0],'Okno musi pomieścić cały wzorzec. Tu nie ma takiego miejsca, więc wyszukiwanie od razu kończy się bez trafień.','Spróbuj położyć pasek na pięć kratek na tekście z trzech kratek. Mieści się choć raz?'),
  {...baseEnd.activities[0],sources:['94-windows','94-overlap','tl-pattern','94-edge'],title:'Rozumiem wyszukiwanie wzorca',badges:[
   {min:0,name:'Pasek w ręku',text:'Wróć do przykładu z meczem i przeklikaj go powoli. Patrz, kiedy pasek się przesuwa.'},
   {min:0.5,name:'Tropiciel wzorców',text:'Okna i porównania już się zgadzają. Sprawdź jeszcze trafienia, które na siebie zachodzą.'},
   {min:0.85,name:'Człowiek Ctrl+F',text:'Znajdujesz każde trafienie i umiesz policzyć, ile pracy to kosztuje.'}
  ]}
 ]};

const referencedLesson = {...base,id:'94',grade:1,order:56,title:'Wyszukiwanie wzorca w tekście metodą naiwną',
 curriculum:'PP 2024, liceum/technikum: I.1, I.2.b, I.3 — opis i sprawdzenie naiwnego wyszukiwania wzorca; implementacja na następnej lekcji klasy 1.',
 subtitle:'Zamieniasz się w Ctrl+F: przesuwasz wzorzec po tekście, porównujesz znaki i zapisujesz trafienia. Bez pisania kodu.',
 topic:'Okna wzorca, porównania i trafienia, które na siebie zachodzą',tags:['Ctrl+F','okna','wzorzec'],
 objectives:['Wyznaczam możliwe okna wzorca.','Wykonuję porównania od lewej i zatrzymuję się na różnicy.','Znajduję nakładające się wystąpienia.'],
 teacherGuide:{
  preparation:'Otwórz etap „Wzorzec” i przejdź przykład z meczem. Przygotuj pasek papieru z napisem „tek”. Klucz: 5 znaków i wzorzec 2 to 4 okna. „aa” w „aaaa” pasuje na 0, 1 i 2. „ok” w „ok, jutro ok?” to pozycje 0 i 10 oraz 15 porównań. „haha” w „hahaha” to pozycje 0 i 2 oraz 9 porównań. 10 znaków i wzorzec 3 to 8 okien.',
  summary:'Uczeń liczy okna, wykonuje dwa wyszukiwania ruch po ruchu, szacuje koszt i sprawdza wzorzec dłuższy od tekstu. Pytanie na wyjście: dlaczego po trafieniu przesuwasz wzorzec tylko o jedno miejsce? Następna lekcja: ten algorytm w Pythonie.'
 },
 format:{...base.format,name:'Ctrl+F: od okien do porównań',student:'Bez kodu. Najpierw liczysz miejsca, w których wzorzec się mieści, a potem wykonujesz algorytm znak po znaku.',teacher:'Modeluj jedno okno na tablicy. Uczeń przewiduje ruch, wykonuje go w symulatorze i poprawia po podpowiedzi. Na końcu sprawdź przypadek wzorca dłuższego od tekstu.',grouping:'Samodzielnie. Pasek papieru ze wzorcem może pomóc, ale nie jest konieczny.'},
 sections:[start,model,practice,end],
 exitTicket:'Powiedz własnymi słowami: dlaczego po trafieniu przesuwasz wzorzec tylko o jedno miejsce?'};
export default normalizeLessonReferences(referencedLesson);
