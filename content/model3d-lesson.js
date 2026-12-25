import {note,choice} from './schema.js';

// Wspólny jest tylko układ etapów, czasy i krótkie zasady pracy w Tinkercad (poniżej).
// Tytuły, wyjaśnienia, podpowiedzi, pytanie o plik i plan nauczyciela podaje każda lekcja.
export const OPEN=name=>`Otwórz klasę Tinkercad linkiem od nauczyciela i wpisz swój pseudonim. Kliknij przycisk nowego projektu (+ New albo Create) i wybierz projekt 3D (3D Design). Potem kliknij nazwę w lewym górnym rogu i wpisz ${name}.`;
export const OPEN_HELP='Nie możesz wejść do klasy? Pokaż komunikat nauczycielowi. Nie zakładaj własnego konta.';
const DUP=name=>`W menu na kafelku projektu wybierz Duplikuj (Duplicate), otwórz kopię i nazwij ją ${name}.`;
export const COPY=name=>`Wróć do listy projektów (logo Tinkercad w lewym górnym rogu). ${DUP(name)}`;
export const START_COPY=(what,name)=>`Otwórz klasę Tinkercad linkiem od nauczyciela i wpisz swój pseudonim. Na liście projektów znajdź ${what}. ${DUP(name)}`;
export const COPY_HELP='Nie widzisz polecenia Duplikuj? Utwórz nowy projekt i przenieś model: Ctrl+A i Ctrl+C w starym projekcie, Ctrl+V w nowym.';
export const EXPORT=file=>`Kliknij gotowy model, a potem Eksport (Export) w prawym górnym rogu. Wybierz zaznaczone kształty (selected shapes) i format .STL. Przenieś pobrany plik do swojego folderu i sprawdź, czy nazywa się ${file}. Jeśli nie, zmień nazwę.`;

/* Konfiguracja etapu: {title,intro,reading:{title,paragraphs},teacher:[co zrobić, pytanie, oczekiwana odpowiedź, typowy błąd, rozszerzenie]}. */
export function makeModelLesson(c){
 const key=`m${c.id}`;
 const q=(suffix,v)=>choice(`${key}-${suffix}`,v.question,v.options,v.correct,v.explanation,v.hint);
 const steps=(suffix,title,list)=>({type:'wordSteps',id:`${key}-${suffix}`,title,steps:list});
 const section=(id,label,time,activities)=>{const s=c[id];return {id,label,title:s.title,intro:s.intro,grouping:'solo',reading:s.reading,...note(time,...s.teacher,false),activities};};
 const cardLabel='Pobierz kartę projektu: rzut i wymiary (SVG)';
 return {
  id:c.id,grade:c.grade,order:c.order,title:c.title,subtitle:c.subtitle,topic:'Modele 2D i 3D, wymiary, przekształcenia i eksport do druku',icon:'house',workspace:'online-tinkercad',tags:['Tinkercad','model 3D','STL'],duration:45,
  curriculum:'PP 2024 LO/technikum, zakres podstawowy: II.3.a — projektowanie modeli dwuwymiarowych i trójwymiarowych; II.2 — dobór aplikacji i formatu. Praktyczny model ocenia nauczyciel.',
  objectives:c.objectives,
  format:{name:'Krótki pokaz, własny model i poprawiona wersja',student:'Na lekcji powstaje Twój model i plik STL. W wymiarach pierwsza liczba biegnie od lewej do prawej, druga w głąb, a trzecia w górę. Rzut to widok z góry. Nazwy poleceń podajemy po polsku, a w nawiasie po angielsku. W nazwach projektów i plików zamiast słowa „pseudonim” wpisz swój pseudonim z klasy.',teacher:'Pokaż jedną decyzję na innych wymiarach niż w zadaniu. Uczeń przewiduje kolejny krok, potem buduje własną wersję. Jeśli większość myli pytanie w etapie Zobacz, powtórz tylko trudny krok. Jeśli odpowiedzi są podzielone, porównaj dwa uzasadnienia. Zostaw osiem minut na wersję 2.',grouping:'Praca samodzielna. Sąsiad może pomóc pytaniem, ale każdy buduje i pokazuje własny model.',methods:c.methods},
  materials:['Komputer z myszą, przeglądarka i internet. Dostęp do klasy Tinkercad sprawdzony wcześniej przez nauczyciela.','Link lub kod klasy i pseudonim od nauczyciela. Uczeń nie zakłada konta.','Karta projektu albo zwykła kartka na rzut z góry oraz folder na pliki STL.'],
  teacherGuide:{preparation:`Przygotuj klasę Tinkercad i pseudonimy. Na koncie ucznia sprawdź wejście, grupowanie, duplikowanie projektu i eksport STL. Projekty zapisują się w chmurze Autodesk, więc nie używamy nazwisk. Gdy internet nie działa, uczniowie rysują rzut na karcie, a model budują na następnych zajęciach. ${c.preparation} Drukarka H2C: docs/tinkercad-h2c.md.`,summary:`${c.summary} Punkty na karcie wyniku pochodzą tylko z trzech pytań. Rubryka jest samooceną, a model i plik ocenia nauczyciel. Druk wybranych prac jest opcjonalny i należy do nauczyciela.`},
  sections:[
   section('start','Start',4,[q('recall',c.start.question),{type:'download',id:`${key}-download`,title:cardLabel,label:cardLabel,file:'materials/model3d/karta-projektu.svg',description:c.start.card}]),
   section('model','Zobacz',7,[q('concept',c.model.question)]),
   section('build','Zbuduj',17,[steps('build',c.build.task,c.build.steps)]),
   section('improve','Zmień',8,[steps('transfer',c.improve.task,c.improve.steps)]),
   section('review','Sprawdź',5,[q('export',c.review.question),{type:'wordRubric',id:`${key}-rubric`,title:c.review.rubric,filename:c.filename,criteria:c.review.criteria}]),
   section('result','Wynik',4,[{type:'resultCard',id:`${key}-result`,title:'Wynik trzech pytań',hideGrade:true,sources:[`${key}-recall`,`${key}-concept`,`${key}-export`],badges:[{min:0,name:'Pierwszy kształt',text:'Rozwiń „Skąd te punkty?” i wróć do pytania z najniższym wynikiem.'},{min:0.5,name:'Model trzyma wymiary',text:'Większość decyzji była trafna od razu albo po poprawce.'},{min:0.85,name:'Konstruktor bez poprawek',text:'Pytania masz za sobą. Teraz pokaż nauczycielowi model.'}]},{type:'text',id:`${key}-exit`,question:c.result.question,minLength:20,explanation:c.result.sample}])
  ],exitTicket:c.takeaway
 };
}
