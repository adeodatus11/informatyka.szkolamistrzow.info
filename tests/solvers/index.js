// Rejestr rozwiązań: każdy plik w tym katalogu eksportuje {typAktywności:{solve(ctx),mistake?(ctx)}}.
// ctx={page,lesson,section,a,root}; root to element tej aktywności na ekranie.
// solve — rozwiązuje zadanie bezbłędnie (działa też po wcześniejszym błędzie).
// mistake — popełnia błąd jak uczeń i zwraca teksty podpowiedzi, które zobaczył (string lub tablica).
import fs from 'node:fs';
const dir=new URL('./',import.meta.url);
export const solvers={};
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!['index.js','util.js'].includes(f)))Object.assign(solvers,(await import(new URL(f,dir))).default);
