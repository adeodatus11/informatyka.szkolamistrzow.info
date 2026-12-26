// A small relational teaching model, not an SQL interpreter. No network or files.
export const dentalSchema = {
 Pacjenci:{key:'id_pacjenta',fields:{id_pacjenta:'integer',imie:'text',nazwisko:'text'}},
 Wizyty:{key:'id_wizyty',fields:{id_wizyty:'integer',id_pacjenta:'integer',termin:'datetime',cel:'text'}}
};
export const examplePatients = [
 {id_pacjenta:1,imie:'Ada',nazwisko:'Testowa'},
 {id_pacjenta:2,imie:'Jan',nazwisko:'Przykładowy'},
 {id_pacjenta:3,imie:'Ewa',nazwisko:'Modelowa'}
];
export const exampleVisits = [
 {id_wizyty:1,id_pacjenta:1,termin:'2026-09-21 09:00',cel:'przegląd'},
 {id_wizyty:2,id_pacjenta:2,termin:'2026-09-21 09:30',cel:'kontrola'},
 {id_wizyty:3,id_pacjenta:1,termin:'2026-09-22 11:00',cel:'kontrola'},
 {id_wizyty:4,id_pacjenta:3,termin:'2026-09-21 10:00',cel:'przegląd'}
];
export const targetVisit = {id_wizyty:5,id_pacjenta:1,termin:'2026-09-23 10:00',cel:'kontrola'};
export function dentalState(value={}) {
 return {tables:{},relation:false,patients:[],visits:[],drafts:{},solved:{},query:{kind:'day',day:'',patient:'',order:'asc'},...value};
}
const sameRecord=(a,b)=>Object.keys(b).every(k=>a[k]===b[k]);
export function dentalProgress(value) {
 const s=dentalState(value);
 const tables=Object.keys(dentalSchema).every(t=>s.tables[t]);
 const patients=examplePatients.every(p=>s.patients.some(x=>sameRecord(x,p)));
 const visits=[...exampleVisits,targetVisit].every(v=>s.visits.some(x=>sameRecord(x,v)));
 const create=tables&&s.relation&&patients&&visits;
 return {tables,relation:s.relation,patients,visits,create,query:create&&!!s.solved.day&&!!s.solved.patient};
}
function changed(s,patch) {return {...s,...patch,solved:{},executed:null};}
function integer(value,label) {
 if(!/^\d+$/.test(String(value))||!Number.isSafeInteger(Number(value))||Number(value)<1)throw Error(`${label}: wpisz dodatnią liczbę całkowitą.`);
 return Number(value);
}
function text(value,label) {
 const result=String(value??'').trim();
 if(!result||result.length>60)throw Error(`${label}: wpisz od 1 do 60 znaków.`);
 return result;
}
export function validDay(value) {
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const d=new Date(`${value}T00:00:00Z`);
 return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===value;
}
export function createDentalTable(value,name,design) {
 const s=dentalState(value),schema=dentalSchema[name];
 if(!schema)throw Error('W tym ćwiczeniu tworzymy tabele Pacjenci i Wizyty.');
 if(s.tables[name])throw Error(`Tabela ${name} już istnieje.`);
 if(design.key!==schema.key)throw Error(design.key?`Pole „${design.key}” nie nadaje się na klucz główny tabeli ${name}: ${design.key==='id_pacjenta'?'pacjent może przyjść kilka razy, więc jego numer się powtórzy':design.key==='termin'?'to opis wizyty, a termin może się zmienić':'ta sama wartość może wystąpić w kilku wierszach'}. Wybierz numer, który ma ${name==='Pacjenci'?'tylko jeden pacjent':'tylko jedna wizyta'}.`:`Tabela ${name} nie ma jeszcze klucza głównego. Na liście „Klucz główny” wybierz numer, który ma ${name==='Pacjenci'?'tylko jeden pacjent':'tylko jedna wizyta'}.`);
 for(const [field,type] of Object.entries(schema.fields))if(design.fields?.[field]!==type)throw Error(`Sprawdź typ pola ${field}${design.fields?.[field]?'':' (nic nie wybrano)'}: ${type==='integer'?'to numer 1, 2, 3…, więc liczba całkowita':type==='datetime'?'zawiera dzień i godzinę, np. 2026-09-21 09:00':'wpisujesz tu słowa'}.`);
 return changed(s,{tables:{...s.tables,[name]:true}});
}
export function connectDentalTables(value,source,target) {
 const s=dentalState(value);
 if(!s.tables.Pacjenci||!s.tables.Wizyty)throw Error('Najpierw utwórz obie tabele.');
 if(source!=='id_pacjenta'||target!=='id_pacjenta')throw Error(!source||!target?'Wybierz pole na obu listach: „Klucz obcy w Wizyty” i „Wskazuje pole w Pacjenci”.':source!=='id_pacjenta'?`Pole Wizyty.${source} nie mówi, kto przychodzi. Połącz numer pacjenta z wizyty z numerem pacjenta w tabeli Pacjenci.`:`Pole Pacjenci.${target} może się powtarzać. Połącz numer pacjenta z wizyty z kluczem głównym tabeli Pacjenci.`);
 return changed(s,{relation:true});
}
export function saveDentalPatient(value,input,editing=false) {
 const s=dentalState(value);
 if(!s.tables.Pacjenci)throw Error('Najpierw utwórz tabelę Pacjenci.');
 const p={id_pacjenta:integer(input.id_pacjenta,'ID pacjenta'),imie:text(input.imie,'Imię'),nazwisko:text(input.nazwisko,'Nazwisko')};
 const exists=s.patients.some(x=>x.id_pacjenta===p.id_pacjenta);
 if(exists&&!editing)throw Error('Ten ID pacjenta już istnieje. Klucz główny musi być unikalny.');
 if(!exists&&editing)throw Error('Nie znaleziono pacjenta do poprawienia.');
 return changed(s,{patients:editing?s.patients.map(x=>x.id_pacjenta===p.id_pacjenta?p:x):[...s.patients,p]});
}
export function saveDentalVisit(value,input,editing=false) {
 const s=dentalState(value);
 if(!s.tables.Wizyty||!s.relation)throw Error('Najpierw utwórz tabelę Wizyty i połącz ją z Pacjenci.');
 const id=integer(input.id_wizyty,'ID wizyty'),patient=integer(input.id_pacjenta,'ID pacjenta');
 if(!s.patients.some(p=>p.id_pacjenta===patient))throw Error(`Nie ma pacjenta o ID ${patient}. Klucz obcy musi wskazywać istniejącą osobę.`);
 const [day,time]=String(input.termin).split(' ');
 if(!validDay(day)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||input.termin!==`${day} ${time}`)throw Error('Wpisz prawidłową datę i godzinę wizyty. Sprawdź, czy oba pola są wypełnione do końca.');
 const v={id_wizyty:id,id_pacjenta:patient,termin:input.termin,cel:text(input.cel,'Cel wizyty')};
 const exists=s.visits.some(x=>x.id_wizyty===id);
 if(exists&&!editing)throw Error('Ten ID wizyty już istnieje. Każda wizyta potrzebuje własnego klucza głównego.');
 if(!exists&&editing)throw Error('Nie znaleziono wizyty do poprawienia.');
 return changed(s,{visits:editing?s.visits.map(x=>x.id_wizyty===id?v:x):[...s.visits,v]});
}
/** Co odróżnia zapisany rekord od wzoru z zadania. Pusty tekst = zgodny albo dodatkowy rekord. */
const differs=(row,pattern,names)=>Object.keys(pattern).filter(k=>row[k]!==pattern[k]).map(k=>`${names[k]} (jest „${row[k]}”, ma być „${pattern[k]}”)`).join(', ');
export function patientNote(input) {
 const p={id_pacjenta:Number(input.id_pacjenta),imie:String(input.imie??'').trim(),nazwisko:String(input.nazwisko??'').trim()};
 const pattern=examplePatients.find(x=>x.id_pacjenta===p.id_pacjenta);
 if(!pattern)return 'Rekord zapisany, ale we wzorze nie ma pacjenta o tym ID. Może zostać. Sprawdź, czy w tabeli są osoby o ID 1, 2 i 3.';
 const d=differs(p,pattern,{imie:'imię',nazwisko:'nazwisko'});
 return d?`Zapisano, ale pacjent ${p.id_pacjenta} różni się od wzoru: ${d}. Kliknij „Popraw” w jego wierszu.`:'';
}
export function visitNote(input) {
 const v={id_wizyty:Number(input.id_wizyty),id_pacjenta:Number(input.id_pacjenta),termin:input.termin,cel:String(input.cel??'').trim()};
 const pattern=[...exampleVisits,targetVisit].find(x=>x.id_wizyty===v.id_wizyty);
 if(!pattern)return 'Wizyta zapisana, ale w zadaniu nie ma wizyty o tym numerze. Może zostać. Sprawdź, czy w tabeli jest też wizyta 5.';
 const d=differs(v,pattern,{id_pacjenta:'ID pacjenta',termin:'termin',cel:'cel'});
 return d?`Zapisano, ale wizyta ${v.id_wizyty} różni się od zadania: ${d}. Kliknij „Popraw” w jej wierszu.`:'';
}
/** Dlaczego wykonane wyszukiwanie nie zaliczyło zadania. Pusty tekst = zaliczone. */
export function queryNote(value,query) {
 const p=dentalProgress(value);
 if(!p.create)return `Wyszukiwanie działa, ale zadanie zaliczysz dopiero z kompletną bazą. Brakuje: ${[[p.patients,'trzech pacjentów zgodnych ze wzorem'],[p.visits,'pięciu wizyt z zadania']].filter(x=>!x[0]).map(x=>x[1]).join(' i ')}. Wróć do zakładki „2. Dane”.`;
 if(query.kind==='day'&&query.day!=='2026-09-21')return 'To plan innego dnia. Zadanie dotyczy poniedziałku 21.09.2026: zmień „Dzień wyszukiwania”.';
 if(query.kind==='patient'&&Number(query.patient)!==1)return 'To wizyty innej osoby. Zadanie dotyczy Ady Testowej: zmień wybór na liście „Wybierz pacjenta”.';
 if(query.order!=='asc')return 'Wiersze są dobre, ale w odwrotnej kolejności. Ustaw „Od najwcześniejszej” i wyszukaj jeszcze raz.';
 return '';
}
export function loadExampleVisits(value) {
 let s=dentalState(value);
 if(!dentalProgress(s).patients)throw Error('Najpierw wpisz trzech pacjentów dokładnie według wzoru. Błędne dane popraw przyciskiem przy rekordzie.');
 for(const visit of exampleVisits) {
  const existing=s.visits.find(v=>v.id_wizyty===visit.id_wizyty);
  if(existing&&!sameRecord(existing,visit))throw Error(`Wizyta ${visit.id_wizyty} ma inne dane. Popraw ją według wzoru przed wczytaniem przykładów.`);
  if(!existing)s=saveDentalVisit(s,visit);
 }
 return s;
}
export function queryDentalRows(value,query) {
 const s=dentalState(value);
 return s.visits.filter(v=>query.kind==='day'?v.termin.startsWith(query.day+' '):v.id_pacjenta===Number(query.patient))
  .map(v=>({...v,...s.patients.find(p=>p.id_pacjenta===v.id_pacjenta)}))
  .sort((a,b)=>(a.termin.localeCompare(b.termin)||a.id_wizyty-b.id_wizyty)*(query.order==='desc'?-1:1));
}
export function runDentalQuery(value,query) {
 const s=dentalState(value);
 if(!s.relation)throw Error('Najpierw utwórz tabele i relację w zakładce Projekt.');
 if(!['day','patient'].includes(query.kind)||!['asc','desc'].includes(query.order))throw Error('Wybierz filtr i kolejność z list.');
 if(query.kind==='day'&&!validDay(query.day))throw Error('Pole „Dzień wyszukiwania” jest puste albo niepełne. Wpisz dzień, miesiąc i rok.');
 if(query.kind==='patient'&&!s.patients.some(p=>p.id_pacjenta===Number(query.patient)))throw Error('Wybierz osobę z listy „Wybierz pacjenta”.');
 const solved={...s.solved};
 if(dentalProgress(s).create&&query.order==='asc') {
  if(query.kind==='day'&&query.day==='2026-09-21')solved.day=true;
  if(query.kind==='patient'&&Number(query.patient)===1)solved.patient=true;
 }
 return {...s,query:{...query},executed:{...query},solved};
}
export function dentalQuerySQL(q) {
 return `SELECT w.termin, p.imie, p.nazwisko, w.cel\nFROM Wizyty AS w\nJOIN Pacjenci AS p ON w.id_pacjenta = p.id_pacjenta\nWHERE ${q.kind==='day'?`w.termin LIKE '${q.day}%'`:`p.id_pacjenta = ${Number(q.patient)}`}\nORDER BY w.termin ${q.order==='desc'?'DESC':'ASC'};`;
}
