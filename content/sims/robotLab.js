import {explainError} from './pythonLab.js';
// Czysty model danych robota. Wykonanie programu ucznia odbywa się w prawdziwym Pythonie.
export const ROBOT_MODEL='Rover-2';
export const PINS=['3V3','5V','GND','A0','A1','D2','D5','D6','D7','D8'];
export const ROBOT_WIRING=[
 {id:'distancePower',label:'Czujnik odległości: VCC',pin:'3V3',kind:'zasilanie'},
 {id:'distanceGround',label:'Czujnik odległości: GND',pin:'GND',kind:'masa'},
 {id:'distanceSignal',label:'Czujnik odległości: sygnał',pin:'A0',kind:'wejście'},
 {id:'linePower',label:'Czujnik linii: VCC',pin:'3V3',kind:'zasilanie'},
 {id:'lineGround',label:'Czujnik linii: GND',pin:'GND',kind:'masa'},
 {id:'lineSignal',label:'Czujnik linii: sygnał',pin:'A1',kind:'wejście'},
 {id:'button',label:'Przycisk STOP: sygnał',pin:'D2',kind:'wejście'},
 {id:'buttonGround',label:'Przycisk STOP: masa',pin:'GND',kind:'masa'},
 {id:'motorPower',label:'Sterownik silników: zasilanie',pin:'5V',kind:'zasilanie'},
 {id:'motorGround',label:'Sterownik silników: wspólna masa',pin:'GND',kind:'masa'},
 {id:'motorLeft',label:'Sterownik silników: wejście lewe',pin:'D5',kind:'wyjście'},
 {id:'motorRight',label:'Sterownik silników: wejście prawe',pin:'D6',kind:'wyjście'}
];
export const correctWiring=()=>Object.fromEntries(ROBOT_WIRING.map(x=>[x.id,x.pin]));
const POWER=['3V3','5V'],USED=new Set(ROBOT_WIRING.map(x=>x.pin));
/** Mówi, co sprawdzić przy błędnym połączeniu. Nie podaje właściwego pinu. */
function wiringHint(x,pin){
 if(!pin)return 'nie wybrano pinu. Znajdź ten wiersz w tabeli modelu.';
 if(x.kind==='masa')return POWER.includes(pin)?`pin ${pin} podaje napięcie, a masa to powrót prądu. Szukaj punktu wspólnego dla wszystkich modułów.`:`pin ${pin} przesyła sygnał. Masa ma być tym samym punktem w każdym module.`;
 if(x.kind==='zasilanie')return pin==='GND'?'wybrano masę, czyli powrót prądu. Sprawdź w tabeli, jakie napięcie zasila ten moduł.':POWER.includes(pin)?'to napięcie jest dla innego modułu. Czujniki i sterownik silników mają w tabeli różne napięcia.':`pin ${pin} przesyła sygnał i nie zasili modułu. Sprawdź w tabeli napięcie.`;
 if(pin==='GND'||POWER.includes(pin))return `pin ${pin} służy do zasilania. Sygnał potrzebuje pinu z literą A albo D.`;
 if(!USED.has(pin))return `pin ${pin} jest w tym modelu wolny. ${x.kind==='wejście'?'Program nie odczyta z niego niczego.':'Program nie wysyła na niego poleceń.'} Znajdź w tabeli numer dla tego elementu.`;
 const other=ROBOT_WIRING.find(y=>y.pin===pin);
 return `pin ${pin} należy do innego elementu (${other.label}). ${x.kind===other.kind?'Porównaj oba wiersze tabeli.':'Sprawdź, czy sygnał ma wchodzić do mikrokontrolera, czy z niego wychodzić.'}`;
}
export function checkWiring(value={}){return ROBOT_WIRING.map(x=>{const ok=value[x.id]===x.pin;return {id:x.id,ok,message:`${x.label}: ${ok?'poprawnie.':wiringHint(x,value[x.id])}`};});}
export const wiringResult=(w,attempts=0)=>{const checks=checkWiring(w);const n=checks.filter(x=>x.ok).length;return {done:n===checks.length,score:n===checks.length?Math.max(5,8-(Math.max(0,attempts-1))):0,max:8,summary:n===checks.length?`${ROBOT_MODEL}: sprawdzone zasilanie, masa i sygnały.`:undefined};};
const frame=(patch={})=>({wilgotnosc:50,deszcz:0,noc:0,woda:1,okno:1,halas:30,odleglosc:60,linia:1,stop:0,...patch});
const scenario=(id,name,values)=>({id,name,frames:values.map(frame)});
export const SCENARIOS={
 garden:[scenario('dry','Sucho → mokro',[{wilgotnosc:20},{wilgotnosc:29},{wilgotnosc:30},{wilgotnosc:60}]),scenario('rain','Deszcz i pusty zbiornik',[{wilgotnosc:10,deszcz:1},{wilgotnosc:10,woda:0},{wilgotnosc:10},{wilgotnosc:40}]),scenario('night','Noc → dzień',[{wilgotnosc:20,noc:1},{wilgotnosc:20,noc:0},{wilgotnosc:35}])],
 gardenHysteresis:[scenario('jitter','Wahania wokół progu',[{wilgotnosc:29},{wilgotnosc:31},{wilgotnosc:30},{wilgotnosc:49},{wilgotnosc:50},{wilgotnosc:45},{wilgotnosc:29}]),scenario('interlock','Przerwanie i powrót',[{wilgotnosc:20},{wilgotnosc:35,deszcz:1},{wilgotnosc:35},{wilgotnosc:20,woda:0},{wilgotnosc:20},{wilgotnosc:20,noc:1}])],
 window:[scenario('storm','Otwarte okno i deszcz',[{deszcz:0,okno:1},{deszcz:1,okno:1},{deszcz:1,okno:0},{deszcz:0,okno:0}]),scenario('stop','Przycisk bezpieczeństwa',[{deszcz:1,okno:1,stop:1},{deszcz:1,okno:1},{deszcz:1,okno:0}])],
 radio:[scenario('noise','Hałas i histereza',[{halas:69},{halas:71},{halas:68},{halas:60},{halas:50},{halas:49},{halas:65}]),scenario('button','Przycisk STOP',[{halas:30,stop:1},{halas:60},{halas:49}])],
 rover:[scenario('obstacle','Przeszkoda i wolna droga',[{odleglosc:60},{odleglosc:15},{odleglosc:20},{odleglosc:21},{odleglosc:50,stop:1}]),scenario('line','Linia znika',[{linia:1},{linia:0},{linia:1},{odleglosc:10,linia:0},{linia:1,stop:1}])]
};
/** Nazwy z programu objaśnione po polsku. flag: wartość 0 lub 1 znaczy nie lub tak. */
export const SIGNALS={
 wilgotnosc:{label:'wilgotność ziemi',unit:'%'},deszcz:{label:'pada deszcz',flag:true},noc:{label:'jest noc',flag:true},woda:{label:'jest woda w zbiorniku',flag:true},
 okno:{label:'okno jest otwarte',flag:true},halas:{label:'hałas',unit:''},odleglosc:{label:'odległość od przeszkody',unit:' cm'},linia:{label:'linia pod robotem',flag:true},stop:{label:'przycisk STOP wciśnięty',flag:true},
 pompa:{label:'pompa',flag:true},dioda:{label:'dioda',flag:true},buzzer:{label:'buzzer, czyli brzęczyk',flag:true},przekaznik:{label:'przekaźnik radia',flag:true},
 serwo:{label:'serwo, kąt 0 albo 90',unit:'°'},lewy:{label:'lewy silnik, moc od 0 do 100',unit:'%'},prawy:{label:'prawy silnik, moc od 0 do 100',unit:'%'}
};
export const showInput=(k,v)=>`${k}: ${SIGNALS[k]?.flag?`${v} (${v?'tak':'nie'})`:`${v}${SIGNALS[k]?.unit||''}`}`;
export const showOutput=(k,v)=>`${k}: ${v===undefined?'brak polecenia':SIGNALS[k]?.flag&&[true,false,0,1].includes(v)?(v?'włącz':'wyłącz'):`${v}${SIGNALS[k]?.unit||''}`}`;
export const PROJECTS={
 garden:{name:'Ogród: prosty próg',inputs:['wilgotnosc','deszcz','noc','woda'],
  hints:[
   'Uruchom scenariusz „Deszcz i pusty zbiornik” i znajdź w tabeli wiersz, w którym pompa działa, choć nie powinna. Którego czujnika program jeszcze nie czyta?',
   'Pompa ma ruszyć, gdy cztery rzeczy są prawdą naraz, więc połącz je słowem `and`. Czujniki deszczu i nocy mają wtedy pokazywać 0, a przed takim odczytem stawiasz `not`.',
   'Początek warunku: `podlewaj = read("wilgotnosc") < 30 and not read("deszcz") and …`. Dopisz w ten sam sposób noc i wodę, a potem użyj `podlewaj` w obu poleceniach `write`.'],
  sensor:'wilgotnosc',unit:'%',outputs:['pompa','dioda'],rules:'Pompa i dioda działają, gdy wilgotność < 30%, nie pada, jest dzień i zbiornik zawiera wodę.',starter:'for _ in range(liczba_prob()):\n    sucho = read("wilgotnosc") < 30\n    write("pompa", sucho)\n    write("dioda", sucho)\n    sleep_ms(1000)\n',solution:'for _ in range(liczba_prob()):\n    podlewaj = read("wilgotnosc") < 30 and not read("deszcz") and not read("noc") and read("woda") == 1\n    write("pompa", podlewaj)\n    write("dioda", podlewaj)\n    sleep_ms(1000)\n'},
 gardenHysteresis:{name:'Ogród: dwa progi',inputs:['wilgotnosc','deszcz','noc','woda'],
  hints:[
   'W scenariuszu „Wahania wokół progu” spójrz na odczyt 31%. Pompa ma działać dalej, a program ją wyłącza. Która linia za każdym razem ustawia `pompa` od nowa?',
   'Zamień tę linię na `if` i dwa `elif`. Każdy przypadek zmienia stan tylko wtedy, gdy ma powód. Zacznij od deszczu, nocy i braku wody, potem sprawdź oba progi.',
   'Początek: `if read("deszcz") or read("noc") or not read("woda"):`, a pod nim `pompa = False`. Dalej `elif read("wilgotnosc") < 30:` włącza pompę. Dopisz wyłączanie od 50%, bez `else`.'],
  sensor:'wilgotnosc',unit:'%',outputs:['pompa','dioda'],rules:'Włącz poniżej 30%, wyłącz przy co najmniej 50%. Pomiędzy progami zachowaj stan. Deszcz, noc lub brak wody natychmiast wyłączają pompę.',starter:'pompa = False\nfor _ in range(liczba_prob()):\n    pompa = read("wilgotnosc") < 30\n    write("pompa", pompa)\n    write("dioda", pompa)\n    sleep_ms(1000)\n',solution:'pompa = False\nfor _ in range(liczba_prob()):\n    if read("deszcz") or read("noc") or not read("woda"):\n        pompa = False\n    elif read("wilgotnosc") < 30:\n        pompa = True\n    elif read("wilgotnosc") >= 50:\n        pompa = False\n    write("pompa", pompa)\n    write("dioda", pompa)\n    sleep_ms(1000)\n'},
 window:{name:'Okno przed burzą',inputs:['deszcz','okno','stop'],
  hints:[
   'Uruchom kod startowy i sprawdź w tabeli wiersz bez deszczu. Serwo i tak dostaje 90°. Wypisz z kryteriów trzy rzeczy, które trzeba sprawdzić przed ruchem.',
   'Zapisz decyzję raz, w zmiennej `zamykaj`, i użyj jej w obu poleceniach. Trzy warunki połącz słowem `and`. STOP ma nie być wciśnięty, więc przed jego odczytem wpisz `not`.',
   'Początek: `zamykaj = read("deszcz") == 1 and read("okno") == 1 and …`. Kąt wybierzesz zapisem `90 if zamykaj else 0`, a buzzer dostaje po prostu `zamykaj`.'],
  sensor:'deszcz',unit:'0/1',outputs:['serwo','buzzer'],rules:'Zamykaj serwem (90°) i sygnalizuj buzzerem tylko gdy pada, okno jest otwarte i STOP nie jest wciśnięty. Inaczej serwo 0° i buzzer wyłączony. To model polecenia, nie symulacja mechaniki okna.',starter:'for _ in range(liczba_prob()):\n    write("serwo", 90)\n    write("buzzer", True)\n    sleep_ms(1000)\n',solution:'for _ in range(liczba_prob()):\n    zamykaj = read("deszcz") == 1 and read("okno") == 1 and not read("stop")\n    write("serwo", 90 if zamykaj else 0)\n    write("buzzer", zamykaj)\n    sleep_ms(1000)\n'},
 radio:{name:'Radio: nie przełączaj bez przerwy',inputs:['halas','stop'],
  hints:[
   'W scenariuszu „Hałas i histereza” znajdź odczyt 68, zaraz po 71. Radio ma nadal milczeć, a program je włącza. Zobacz, która linia ustawia `gra` przy każdym odczycie.',
   'Potrzebujesz dwóch osobnych przypadków: jeden wycisza radio, drugi je włącza. Gdy hałas jest między progami, żaden z nich nie działa i `gra` zostaje bez zmian. Dopisz też STOP.',
   'Początek: `if read("stop") or read("halas") > 70:`, a pod nim `gra = False`. Drugi przypadek zacznij od `elif` i sprawdź w nim, czy hałas spadł poniżej 50. Nie dopisuj `else`.'],
  sensor:'halas',unit:'umowne',outputs:['przekaznik','dioda'],rules:'Przekaźnik włącza radio. Początkowo gra. Wycisz powyżej 70, włącz ponownie poniżej 50. Na granicach 50 i 70 zachowaj stan. STOP wycisza natychmiast. Po zwolnieniu STOP dźwięk wraca dopiero poniżej 50.',starter:'gra = True\nfor _ in range(liczba_prob()):\n    gra = read("halas") < 70\n    write("przekaznik", gra)\n    write("dioda", not gra)\n    sleep_ms(1000)\n',solution:'gra = True\nfor _ in range(liczba_prob()):\n    if read("stop") or read("halas") > 70:\n        gra = False\n    elif read("halas") < 50:\n        gra = True\n    write("przekaznik", gra)\n    write("dioda", not gra)\n    sleep_ms(1000)\n'},
 rover:{name:`${ROBOT_MODEL}: droga i linia`,inputs:['odleglosc','linia','stop'],
  hints:[
   'Uruchom scenariusz „Przeszkoda i wolna droga”. W ostatnim wierszu STOP jest wciśnięty, a robot nadal dostaje 30 i 30. Który warunek trzeba sprawdzić najpierw?',
   'Ułóż `if`, dwa `elif` i `else` od najważniejszego przypadku: STOP, przeszkoda, brak linii, jazda prosto. W każdym ustaw parę liczb dla silników, a `write` zostaw na koniec.',
   'Początek: `if read("stop"):`, a pod nim `lewy, prawy = 0, 0`. Dalej `elif read("odleglosc") <= 20:` i `lewy, prawy = 0, 30`. Diodę ustaw przez `bool(read("stop"))`.'],
  sensor:'odleglosc',unit:'cm',outputs:['lewy','prawy','dioda'],rules:'STOP: oba silniki 0. Przeszkoda w odległości <= 20 cm: skręć (lewy 0, prawy 30). Brak przeszkody i linia=0: szukaj linii (lewy 20, prawy 0). Inaczej jedź prosto (30, 30). Dioda sygnalizuje STOP.',starter:'for _ in range(liczba_prob()):\n    write("lewy", 30)\n    write("prawy", 30)\n    write("dioda", False)\n    sleep_ms(1000)\n',solution:'for _ in range(liczba_prob()):\n    if read("stop"):\n        lewy, prawy = 0, 0\n    elif read("odleglosc") <= 20:\n        lewy, prawy = 0, 30\n    elif not read("linia"):\n        lewy, prawy = 20, 0\n    else:\n        lewy, prawy = 30, 30\n    write("lewy", lewy)\n    write("prawy", prawy)\n    write("dioda", bool(read("stop")))\n    sleep_ms(1000)\n'}
};
export function reference(project,frames){let pump=false,radio=true;return frames.map(f=>{if(project==='garden')pump=f.wilgotnosc<30&&!f.deszcz&&!f.noc&&!!f.woda;if(project==='gardenHysteresis'){if(f.deszcz||f.noc||!f.woda)pump=false;else if(f.wilgotnosc<30)pump=true;else if(f.wilgotnosc>=50)pump=false;}if(project.startsWith('garden'))return {pompa:pump,dioda:pump};if(project==='window'){const close=!!(f.deszcz&&f.okno&&!f.stop);return {serwo:close?90:0,buzzer:close};}if(project==='radio'){if(f.stop||f.halas>70)radio=false;else if(f.halas<50)radio=true;return {przekaznik:radio,dioda:!radio};}return {lewy:f.stop?0:f.odleglosc<=20?0:!f.linia?20:30,prawy:f.stop?0:f.odleglosc<=20?30:!f.linia?0:30,dioda:!!f.stop};});}
// Symulator izoluje dane każdej próby. sleep_ms przesuwa czas wirtualny, nie usypia przeglądarki.
export function robotProgram(source,project,scenarios=SCENARIOS[project]){
 const cases=JSON.stringify(scenarios);
 return `import json as _json\n_source = ${JSON.stringify(source)}\n_cases = _json.loads(${JSON.stringify(cases)})\n_all = []\nfor _case in _cases:\n    _frames = _case["frames"]\n    _state = {"i": 0, "ms": 0, "outputs": {}, "log": [], "unsafe": []}\n    def read(name):\n        if _state["i"] >= len(_frames):\n            raise ValueError("Brak kolejnej próbki. Program czyta czujnik po ostatniej próbie. Wszystkie polecenia read mają być w pętli, przed sleep_ms.")\n        if name not in _frames[_state["i"]]:\n            raise ValueError("Nieznany czujnik: " + str(name) + ". Porównaj nazwę z listą wejść nad edytorem.")\n        return _frames[_state["i"]][name]\n    def write(name, value):\n        if name not in ["pompa", "dioda", "serwo", "buzzer", "przekaznik", "lewy", "prawy"]:\n            raise ValueError("Nieznany element wykonawczy: " + str(name) + ". Porównaj nazwę z listą wyjść nad edytorem.")\n        if name == "serwo" and value not in [0,90]:\n            raise ValueError("Serwo w tym modelu przyjmuje 0 lub 90 stopni. Sprawdź wartość w poleceniu write.")\n        if name in ["lewy", "prawy"] and (not isinstance(value, (int,float)) or not 0 <= value <= 100):\n            raise ValueError("Prędkość silnika musi być liczbą od 0 do 100. Sprawdź wartości dla lewego i prawego silnika.")\n        if name == "pompa" and value and not read("woda"):\n            _state["unsafe"].append(_state["i"])\n        _state["outputs"][name] = value\n    def sleep_ms(ms):\n        if not isinstance(ms, (int,float)) or ms < 100 or ms > 10000:\n            raise ValueError("Odstęp próbek ma wynosić od 100 do 10000 ms. W tym zadaniu wpisz sleep_ms(1000).")\n        if _state["i"] >= len(_frames):\n            raise ValueError("Za dużo próbek. Pętla ma się wykonać liczba_prob() razy, a sleep_ms ma być w niej tylko raz.")\n        _state["ms"] += ms\n        _state["log"].append({"ms": _state["ms"], "inputs": _frames[_state["i"]], "outputs": dict(_state["outputs"])})\n        _state["i"] += 1\n    _env = {"read": read, "write": write, "sleep_ms": sleep_ms, "liczba_prob": lambda: len(_frames)}\n    _error = None\n    try:\n        exec(_source, _env)\n    except Exception as _exc:\n        _error = type(_exc).__name__ + ": " + str(_exc)\n    _all.append({"id": _case["id"], "log": _state["log"], "unsafe": _state["unsafe"], "error": _error})\nprint("ROBOT_JSON:" + _json.dumps(_all))\n`;
}
export function describeRobotError(error){
 const parsed=typeof error==='string'?error.match(/^([A-Za-z]+Error):\s*([\s\S]*)$/):null;
 if(typeof error==='string'&&!parsed)return error;
 const detail=parsed?{type:parsed[1],message:parsed[2]}:error;
 if(/^(Brak|Nieznany|Serwo|Prędkość|Odstęp|Za dużo)/.test(detail?.message||''))return detail.message;
 const message=explainError(detail);
 return `${message.title}. ${message.hint}`;
}
export function parseRobotOutput(result){if(result.timeout)return {error:'Program działa za długo. Zamiast while True użyj for _ in range(liczba_prob()).'};if(result.fatal)return {error:result.fatal};if(result.error)return {error:describeRobotError(result.error)};const line=(result.stdout||'').split('\n').findLast(x=>x.startsWith('ROBOT_JSON:'));try{return {cases:JSON.parse(line.slice(11)).map(c=>({...c,error:c.error?describeRobotError(c.error):null}))};}catch{return {error:'Program nie zwrócił przebiegu. Sprawdź kod i spróbuj ponownie.'};}}
const same=(want,got)=>got===want||(typeof want==='boolean'&&got===Number(want));
/** Czy odczyt leży między progami, gdzie program ma pamiętać poprzedni stan. */
const keepsState=(project,f)=>project==='gardenHysteresis'?f.wilgotnosc>=30&&f.wilgotnosc<50&&!f.deszcz&&!f.noc&&!!f.woda:project==='radio'&&!f.stop&&f.halas>=50&&f.halas<=70;
function rowMessage(project,i,f,expected,outputs){
 const wrong=Object.keys(expected).filter(k=>!same(expected[k],outputs[k]));
 const next=wrong.some(k=>outputs[k]===undefined)?'Każde wyjście musi dostać polecenie write w każdej próbie, także gdy ma być wyłączone.':keepsState(project,f)?'Ten odczyt leży między progami. Sprawdź, jaki stan był w poprzedniej próbie i co go zmieniło.':'Znajdź w kryteriach zdanie o takiej sytuacji i sprawdź, czy program ma dla niej warunek.';
 return `Próba ${i+1}. Odczyty: ${PROJECTS[project].inputs.map(k=>showInput(k,f[k])).join(', ')}. Nie zgadza się: ${wrong.map(k=>showOutput(k,outputs[k])).join(', ')}. ${next}`;
}
export function judgeRobot(project,cases=[]){return SCENARIOS[project].map(s=>{
 const fail=(message,row)=>({id:s.id,name:s.name,ok:false,message,row});
 const got=cases.find(c=>c.id===s.id);const expected=reference(project,s.frames);
 if(!got)return fail('Uruchom komplet scenariuszy.');
 if(got.error)return fail(describeRobotError(got.error));
 if(got.unsafe?.length)return fail(`Próba ${got.unsafe[0]+1}: pompa dostała polecenie włączenia bez wody w zbiorniku. Dodaj do programu warunek z czujnikiem woda.`,got.unsafe[0]);
 if(got.log?.length!==s.frames.length)return fail(`Program wykonał ${got.log?.length||0} z ${s.frames.length} prób. Sprawdź, czy sleep_ms(1000) jest w pętli i ma takie samo wcięcie jak write.`);
 if(got.log.some((row,i)=>row.ms!==(i+1)*1000))return fail('Każda próba ma trwać 1000 ms. Sprawdź liczbę w sleep_ms.');
 const bad=expected.findIndex((e,i)=>Object.entries(e).some(([k,v])=>!same(v,got.log[i].outputs[k])));
 return bad>=0?fail(rowMessage(project,bad,s.frames[bad],expected[bad],got.log[bad].outputs),bad):{id:s.id,name:s.name,ok:true,message:'Wszystkie działania zgadzają się z kryteriami.'};
});}
export function robotResult(project,value={}){const checks=judgeRobot(project,value.cases);const ok=checks.filter(x=>x.ok).length;const done=ok===checks.length;const max=8;return {done,score:done?Math.max(4,max-Math.max(0,(value.attempts||1)-1)):Math.round(4*ok/checks.length*10)/10,max,summary:done?`${PROJECTS[project].name}: ${ok}/${checks.length} scenariuszy, także granice i bezpieczeństwo.`:undefined};}
