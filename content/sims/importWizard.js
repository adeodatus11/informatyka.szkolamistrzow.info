// Czysta logika symulatora „Kreator importu tekstu” (Access, symulacja). Bez Reacta i DOM.
import {pacjenci,fieldTypes,isValidISODate} from './stomatolog-data.js';

// ---------- Pliki źródłowe ----------
const q=v=>`"${String(v).replace(/"/g,'""')}"`;
export const zapisyHeader=['Imię','Nazwisko','Płeć','Data ur.','Telefon','E-mail','Miejscowość','Zgoda RODO'];
// 12 zgłoszeń z formularza + 1 pusty (przypadkowo wysłany) formularz. Błędy są celowe.
export const zapisyRows=[
 ['Igor','Nowak','M','14.05.2007','721400101','igor.nowak@example.com','Wrocław','Tak; zgoda na SMS'],
 ['Lena','Adamczyk','K','02.11.1998','721400102','lena.adamczyk@example.com','Oława','Tak'],
 ['Jan','Przykładowy','M','03.11.1985','602345602','jan.przykladowy@example.com','Oława','Tak'],
 ['Hanna','Kurek','K','31.02.2009','721400104','hanna.kurek@example.com','Wrocław','Tak; zgoda na SMS'],
 ['Dawid','Michalak','M','19.07.1991','72140O105','dawid.michalak@example.com','Trzebnica','Tak'],
 ['','','','','','','',''],
 ['Emilia','Stępień','K','25.12.2004','721400107','emilia.stepienexample.com','Oleśnica','Tak'],
 ['Marcel','Kozłowski','M','08.03.2012','721400108','','Wrocław','Tak; zgoda na SMS'],
 ['Alicja','Wieczorek','K','30.09.1979','721400109','alicja.wieczorek@example.com','Wrocław','Tak'],
 ['Kamil','Jasiński','M','11.06.2000','721400110','kamil.jasinski@example.com','Oleśnica','Tak'],
 ['Zuzanna','Kalinowska','K','17.01.2010','721400111','','Trzebnica','Tak; zgoda na SMS'],
 ['Oskar','Pietrzak','M','05.08.1996','721400112','oskar.pietrzak@example.com','Wrocław','Tak'],
 ['Natalia','Szymańska','K','22.04.1989','721400113','natalia.szymanska@example.com','Oława','Tak']
];
const line=r=>r.every(v=>v==='')?r.map(()=>'').join(';'):r.map(q).join(';');
export const zapisyCsv=[zapisyHeader,...zapisyRows].map(line).join('\r\n')+'\r\n';
export const lekarzeCsv='imie;nazwisko;specjalizacja\r\nMarta;Zębowska;stomatolog zachowawczy\r\nPiotr;Korona;ortodonta\r\n';

// Poprawne mapowanie kolumn pliku zapisów na pola tabeli Pacjenci (null = „Nie importuj pola (pomiń)”).
export const zapisyTargets=['imie','nazwisko','plec','data_urodzenia','telefon','email','miasto',null];
export const pacjenciFields=Object.keys(fieldTypes.Pacjenci).filter(f=>f!=='id_pacjenta');
// Notatka z recepcji — źródło poprawnych wartości w etapie poprawiania.
export const receptionNote=[
 {row:3,text:'Pan Jan Przykładowy już jest naszym pacjentem (nr 2, ten sam telefon). Nie dopisujemy go drugi raz, wiersz do usunięcia.'},
 {row:4,text:'Pani Hanna Kurek urodziła się 28.02.2009, w formularzu pomyliła dzień.',field:4,value:'28.02.2009'},
 {row:5,text:'Pan Dawid Michalak: telefon 721400105 (w formularzu wpisał literę O zamiast zera).',field:5,value:'721400105'},
 {row:6,text:'Pusty formularz, wysłany przez przypadek. Do usunięcia.'},
 {row:7,text:'Pani Emilia Stępień: e-mail emilia.stepien@example.com (zgubiła @).',field:6,value:'emilia.stepien@example.com'}
];

export const files={
 demo:{name:'lekarze.csv',path:'C:\\Gabinet\\lekarze.csv',text:lekarzeCsv,table:'Lekarze',targets:['imie','nazwisko','specjalizacja'],startId:1},
 guided:{name:'zapisy_formularz.csv',path:'C:\\Gabinet\\zapisy_formularz.csv',text:zapisyCsv,table:'Pacjenci',targets:zapisyTargets,startId:21}
};

// ---------- Parsowanie pliku tekstowego ----------
export const delimiters={tab:'\t',semicolon:';',comma:',',space:' '};
export const delimiterLabels=[['tab','Tabulator'],['semicolon','Średnik'],['comma','Przecinek'],['space','Spacja'],['other','Inny:']];
export function delimiterChar(s){return s.delimiter==='other'?(s.other||'').slice(0,1):delimiters[s.delimiter]||'';}
export function parseLine(text,delim,qual){
 if(!delim)return [text];
 const out=[];let cur='',inQ=false;
 for(let i=0;i<text.length;i++){
  const c=text[i];
  if(qual&&c===qual){
   if(inQ&&text[i+1]===qual){cur+=qual;i++;continue;}
   if(inQ||cur===''){inQ=!inQ;continue;}
  }
  if(!inQ&&c===delim){out.push(cur);cur='';continue;}
  cur+=c;
 }
 out.push(cur);return out;
}
export function parseText(text,s){
 const qual=s.qualifier==='none'?'':s.qualifier;
 return text.split(/\r?\n/).filter(l=>l.length>0).map(l=>parseLine(l,delimiterChar(s),qual));
}
export function previewTable(text,s){
 const rows=parseText(text,s);
 const width=Math.max(...rows.map(r=>r.length));
 const header=s.firstRow?rows[0]:Array.from({length:width},(_,i)=>`Pole${i+1}`);
 const data=s.firstRow?rows.slice(1):rows;
 return {header:Array.from({length:width},(_,i)=>header[i]??`Pole${i+1}`),data,width};
}

// ---------- Ustawienia kreatora ----------
// Komputer w gabinecie ma daty w ustawieniach regionalnych zapisane jako RRRR-MM-DD,
// więc kreator proponuje kolejność RMD i ogranicznik „-”.
export function defaultSettings(mode){
 return {menu:'',option:'new',table:'',format:'delimited',delimiter:'comma',other:'',firstRow:false,qualifier:'none',fields:null,dateOrder:'RMD',dateDelim:'-',fourDigitYears:true,leadingZeros:false,saveSteps:false,stepsName:mode==='demo'?'Import-lekarze':'Import-zapisy_formularz'};
}
export function fieldSpecs(file,s){
 const {header,width}=previewTable(file.text,s);
 return Array.from({length:width},(_,i)=>({name:s.fields?.[i]?.name??header[i],skip:!!s.fields?.[i]?.skip}));
}
export const dateOrders=['RMD','DMR','MDR','RDM','DRM','MRD'];

// ---------- Sprawdzanie kroków (informacja zwrotna prowadząca do poprawy) ----------
export function checkSource(mode,s){
 const file=files[mode==='demo'?'demo':'guided'],target=file.table;
 const persons=target==='Pacjenci';
 if(s.option==='new')return {ok:false,msg:persons?'Powstałaby druga tabela z pacjentami (np. „zapisy_formularz”). Wizyty są powiązane z tabelą Pacjenci, więc z nowymi osobami nie połączysz żadnej wizyty i relacje nie zadziałają. Dołącz rekordy do istniejącej tabeli.':'Tabela Lekarze już istnieje i ma ustawione typy pól. Nowa tabela byłaby jej kopią bez relacji z Wizytami. Dołącz rekordy do istniejącej tabeli.'};
 if(s.option==='link')return {ok:false,msg:'Tabela połączona tylko wskazuje plik, a dane zostają w pliku CSV. Gdy ktoś go przeniesie albo usunie, rekordy znikną z bazy. Chcemy mieć je na stałe w tabeli.'};
 if(!s.table)return {ok:false,msg:'Opcja jest dobra, ale nie wskazuje tabeli. Rozwiń listę „(wybierz tabelę)” i sprawdź, która tabela ma takie pola jak plik.'};
 if(s.table!==target)return {ok:false,msg:persons?`W pliku są dane osób (imię, telefon, e-mail), a tabela ${s.table} opisuje ${s.table==='Wizyty'?'terminy wizyt':'lekarzy'}. Wybierz tabelę Pacjenci.`:`W pliku są lekarze. Wybierz tabelę Lekarze, nie ${s.table}.`};
 return {ok:true,msg:`Dobrze: rekordy trafią do istniejącej tabeli ${target}, a relacje z wizytami będą działać.`};
}
export function checkFormat(s){
 return s.format==='delimited'?{ok:true}:{ok:false,msg:'Spójrz na surowy plik: wartości oddzielają średniki, a nie wyrównanie spacjami. Wybierz „Rozdzielany”.'};
}
export function checkDelimiter(s){
 const d=delimiterChar(s);
 if(d===';')return {ok:true,msg:'Średnik pasuje: podgląd ma osobne kolumny.'};
 if(!d)return {ok:false,msg:'Przy opcji „Inny” wpisz jeden znak ogranicznika.'};
 return {ok:false,msg:`Podgląd pokazuje dane w złych kolumnach, bo ${d===','?'przecinek':d===' '?'spacja':d==='\t'?'tabulator':`znak „${d}”`} nie oddziela pól w tym pliku. Popatrz na jeden wiersz podglądu: jaki znak stoi między kolejnymi wartościami?`};
}
export function checkHeader(mode,s){
 const msgs=[];
 if(!s.firstRow)msgs.push('Pierwszy wiersz to nagłówki kolumn. Bez opcji „Pierwszy wiersz zawiera nazwy pól” Access potraktuje je jak dane i doda „rekord” o imieniu „Imię”.');
 if(mode!=='demo'&&s.qualifier!=='"')msgs.push(s.qualifier==="'"?'„Kwalifikator tekstu” ustawiono na apostrof, a w pliku nie ma apostrofów. Sprawdź w podglądzie, jaki znak otacza każdą wartość.':'W kolumnach zostały cudzysłowy, a „Tak; zgoda na SMS” rozpadło się na dwie kolumny przez średnik w środku. Ustaw „Kwalifikator tekstu” na znak, który otacza wartości.');
 return msgs.length?{ok:false,msg:msgs.join(' ')}:{ok:true,msg:'Nagłówki i cudzysłowy ustawione poprawnie.'};
}
export function checkFields(mode,s){
 const file=files[mode==='demo'?'demo':'guided'],specs=fieldSpecs(file,s),allowed=Object.keys(fieldTypes[file.table]);
 const used=specs.filter(f=>!f.skip).map(f=>f.name);
 const cols=previewTable(file.text,s).header;
 const unknown=specs.map((f,i)=>({...f,i})).filter(f=>!f.skip&&!allowed.includes(f.name));
 if(unknown.length){
  const named=unknown.filter(f=>file.targets[f.i]!=null).map(f=>`„${cols[f.i]}”`),extra=unknown.find(f=>file.targets[f.i]===null);
  return {ok:false,access:`Pole „${unknown[0].name}” nie istnieje w tabeli docelowej „${file.table}”.`,msg:`Tabela ${file.table} nie ma pól o takich nazwach. Kliknij „Zaawansowane…” i popraw „Informacje o polach”.${named.length?` Nazwę pola z tabeli wybierz dla: ${named.join(', ')}.`:''}${extra?` Kolumna „${cols[extra.i]}” nie ma odpowiednika w tabeli, więc zaznacz przy niej „Pomiń”.`:''}`};
 }
 const dup=used.find((n,i)=>used.indexOf(n)!==i);
 if(dup)return {ok:false,access:`Pole „${dup}” występuje więcej niż raz.`,msg:`Do pola ${dup} trafiają dwie kolumny pliku: ${specs.map((f,i)=>f.skip||f.name!==dup?null:`„${cols[i]}”`).filter(Boolean).join(' i ')}. Sprawdź w „Zaawansowane…”, która z nich ma złą nazwę.`};
 const wrong=specs.map((f,i)=>({f,i})).find(({f,i})=>(file.targets[i]??null)!==(f.skip?null:f.name));
 if(wrong){const col=cols[wrong.i];const want=file.targets[wrong.i];
  return {ok:false,msg:want===null?`Kolumna „${col}” nie pasuje do żadnego pola tabeli. W „Zaawansowane…” zaznacz przy niej „Pomiń”.`:wrong.f.skip?`Kolumna „${col}” jest potrzebna, bo tabela ma pole ${want}. Odznacz przy niej „Pomiń”.`:`Kolumna „${col}” trafiłaby do pola ${wrong.f.name}, czyli dane wylądują w złej kolumnie tabeli. Zmień jej nazwę w „Zaawansowane…”.`};}
 return {ok:true,msg:'Każda kolumna trafia do właściwego pola, a „Zgoda RODO” jest pomijana.'};
}
export function checkDates(s){
 const order=s.dateOrder==='DMR',delim=s.dateDelim==='.';
 if(order&&delim)return {ok:true,msg:'Daty DD.MM.RRRR zostaną odczytane poprawnie.'};
 const msgs=['Chodzi o kolumnę „Data ur.”: w pliku stoi tam np. 14.05.2007.'];
 if(!order)msgs.push(`„Kolejność dat” ustawiono na ${s.dateOrder} (D to dzień, M miesiąc, R rok). Co jest pierwsze w pliku, a co ostatnie?`);
 if(!delim)msgs.push(`„Ogranicznik daty” ustawiono na „${s.dateDelim}”. Jaki znak stoi w pliku między dniem a miesiącem?`);
 return {ok:false,msg:msgs.join(' ')};
}

// ---------- Import ----------
export function parseDateBy(value,order,delim){
 const parts=String(value).split(delim);if(parts.length!==3||parts.some(p=>!/^\d+$/.test(p)))return null;
 const m={};order.split('').forEach((k,i)=>{m[k]=parts[i];});
 if(m.R.length!==4)return null;
 const iso=`${m.R}-${m.M.padStart(2,'0')}-${m.D.padStart(2,'0')}`;
 return isValidISODate(iso)?iso:null;
}
// Importuje wiersze danych (tablice wartości) według specyfikacji pól. Zwraca rekordy i tabelę błędów.
export function importRows(rows,specs,s,table,startId){
 const key=Object.keys(fieldTypes[table])[0],types=fieldTypes[table];
 const records=[],errors=[];
 rows.forEach((r,ri)=>{
  const rec={[key]:startId+records.length};
  specs.forEach((f,i)=>{if(f.skip)return;const raw=(r[i]??'').trim();
   if(raw===''){rec[f.name]=null;return;}
   if(types[f.name]==='date'){const d=parseDateBy(raw,s.dateOrder,s.dateDelim);if(!d){errors.push({blad:'Błąd konwersji typu',pole:f.name,wiersz:ri+1});rec[f.name]=null;}else rec[f.name]=d;}
   else rec[f.name]=raw;});
  records.push(rec);
 });
 return {records,errors};
}
export function runImport(mode,s){
 const file=files[mode==='demo'?'demo':'guided'];const {data}=previewTable(file.text,s);
 return importRows(data,fieldSpecs(file,s),s,file.table,file.startId);
}

// ---------- Kontroler danych: sprawdzenie sensu, którego import NIE robi ----------
// rowOf podaje numer wiersza w pliku, bo uczeń poprawia plik, a nie rekordy w tabeli.
const emailOk=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
export function dataProblems(records,existing=pacjenci,rowOf=i=>i+1){
 const out=[];
 for(const [i,r] of records.entries()){
  const row=rowOf(i),who=`Wiersz ${row}${r.nazwisko?` (${r.imie} ${r.nazwisko})`:''}`;
  const fields=['imie','nazwisko','telefon','email','miasto','data_urodzenia','plec'];
  if(fields.every(f=>r[f]==null)){out.push({type:'empty',id:r.id_pacjenta,row,msg:`${who} jest pusty. Ktoś wysłał niewypełniony formularz, więc usuń ten wiersz z pliku.`});continue;}
  const twin=existing.find(p=>p.telefon===r.telefon||(p.imie===r.imie&&p.nazwisko===r.nazwisko&&p.data_urodzenia===r.data_urodzenia));
  if(twin)out.push({type:'dup',id:r.id_pacjenta,row,msg:`${who}: to duplikat, bo w tabeli jest już pacjent nr ${twin.id_pacjenta} z ${twin.telefon===r.telefon?'tym samym telefonem':'takim nazwiskiem i datą urodzenia'}. Usuń wiersz z pliku.`});
  if(r.telefon!=null&&!/^\d{9}$/.test(r.telefon))out.push({type:'phone',id:r.id_pacjenta,row,msg:`${who}: „${r.telefon}” w kolumnie Telefon to nie jest 9 cyfr${/[a-z]/i.test(r.telefon)?', jest tam litera':''}. SMS nie dojdzie. Porównaj z notatką recepcji.`});
  if(r.email!=null&&!emailOk(r.email))out.push({type:'email',id:r.id_pacjenta,row,msg:`${who}: adres „${r.email}” w kolumnie E-mail ${r.email.includes('@')?'jest niepełny':'nie ma znaku @'}. Wiadomość nie dojdzie. Porównaj z notatką recepcji.`});
 }
 return out;
}

// ---------- Etap „Popraw i zaimportuj ponownie” ----------
export const correctSettings={...defaultSettings('guided'),option:'append',table:'Pacjenci',delimiter:'semicolon',firstRow:true,qualifier:'"',fields:zapisyTargets.map((t,i)=>({name:t??zapisyHeader[i],skip:t===null})),dateOrder:'DMR',dateDelim:'.'};
export const FIX_START_ID=34; // Autonumerowanie nie cofa się po usunięciu rekordów z pierwszego importu (21–33).
export function fixRows(fix={}){
 const deleted=new Set(fix.deleted||[]),edits=fix.edits||{};
 return zapisyRows.map((r,i)=>({row:i+1,values:r.map((v,c)=>edits[`${i+1}:${c}`]??v)})).filter(r=>!deleted.has(r.row));
}
export function evaluateFix(fix={}){
 const rows=fixRows(fix),specs=correctSettings.fields.map(f=>({...f}));
 const {records,errors}=importRows(rows.map(r=>r.values),specs,correctSettings,'Pacjenci',FIX_START_ID);
 errors.forEach(e=>{e.wiersz=rows[e.wiersz-1].row;});
 const problems=dataProblems(records,pacjenci,i=>rows[i].row);
 const byRow=n=>rows.find(r=>r.row===n);
 const resolved={
  dup:!rows.some(r=>r.values[4]==='602345602'||(r.values[0]==='Jan'&&r.values[1]==='Przykładowy')),
  empty:!rows.some(r=>r.values.slice(0,7).every(v=>v.trim()==='')),
  date:byRow(4)?.values[3].trim()==='28.02.2009',
  phone:byRow(5)?.values[4].trim()==='721400105',
  email:byRow(7)?.values[5].trim().toLowerCase()==='emilia.stepien@example.com'
 };
 const fixable={'4:3':1,'5:4':1,'7:5':1};
 const collateral=[];
 zapisyRows.forEach((orig,i)=>{const n=i+1;if(n===3||n===6)return;const r=byRow(n);
  if(!r){collateral.push(`Usunięto poprawny wiersz ${n} (${orig[0]} ${orig[1]}). Kliknij „Przywróć wiersz”.`);return;}
  orig.forEach((v,c)=>{if(c<7&&!fixable[`${n}:${c}`]&&r.values[c].trim()!==v)collateral.push(`Wiersz ${n} (${orig[0]} ${orig[1]}): w kolumnie ${zapisyHeader[c]} zmieniono poprawną wartość „${v}”. Wpisz ją z powrotem.`);});
 });
 // Wartość wygląda dobrze, ale nie zgadza się z notatką: import i kontroler milczą, więc mówimy o tym osobno.
 const unnoted=receptionNote.filter(n=>n.field).map(n=>{
  const col=zapisyHeader[n.field-1],r=byRow(n.row);if(!r)return null;const val=r.values[n.field-1].trim();
  if(val.toLowerCase()===n.value)return null;
  if(problems.some(p=>p.row===n.row))return null;
  const who=`Wiersz ${n.row} (${zapisyRows[n.row-1][0]} ${zapisyRows[n.row-1][1]}), kolumna ${col}`;
  if(n.field!==4)return `${who}: ${val?`„${val}” to inna wartość niż w notatce recepcji. Porównaj znak po znaku.`:'pole jest puste. Wpisz wartość z notatki recepcji.'}`;
  if(!val)return `${who}: pole jest puste. Wpisz datę z notatki recepcji.`;
  if(parseDateBy(val,'DMR','.'))return `${who}: data „${val}” jest poprawna, ale inna niż w notatce recepcji.`;
  if(/^\d{4}\D/.test(val))return `${who}: „${val}” zaczyna się od roku. Zapisany import czeka na zapis dzień.miesiąc.rok, jak w innych wierszach.`;
  if(/^\d{1,2}\.\d{1,2}\.\d{4}$/.test(val))return `${who}: dnia „${val}” nie ma w kalendarzu, dlatego trafił do tabeli Pacjenci_ImportErrors. Dobrą datę podaje notatka recepcji.`;
  return `${who}: „${val}” to nie jest data w zapisie DD.MM.RRRR, np. 14.05.2007.`;
 }).filter(Boolean);
 const labels={dup:'Duplikat pacjenta usunięty',empty:'Pusty wiersz usunięty',date:'Data urodzenia poprawiona',phone:'Telefon poprawiony',email:'E-mail poprawiony'};
 const score=Object.values(resolved).filter(Boolean).length;
 const done=score===5&&!collateral.length&&!errors.length&&records.length===11;
 return {records,errors,problems,unnoted,resolved,labels,collateral,score,max:5,done,count:records.length};
}
