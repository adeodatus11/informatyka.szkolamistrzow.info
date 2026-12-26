// Sprawdzarka pliku Worda (lekcje 28–33): uczeń wgrywa rozwiązany dokument albo sam plik startowy.
import {expect} from '@playwright/test';
import {textOf} from './util.js';

const solved={'w28-docx':'28-solved','w29-docx':'29-solved','w30-docx':'30-solved','w31-docx':'31-solved','w32-docx':'32-recenzja','w32-docx-pub':'32-publikacja','w33-docx-review':'33-recenzja','w33-docx':'33-solved'};
const status=root=>root.locator('.dxc-status');
async function upload(root,path){
 const name=path.split('/').at(-1);
 await root.locator('.dxc-input').setInputFiles(path);
 await expect(status(root)).toHaveClass(/is-(ok|error)/);
 await expect(status(root)).toContainText(name);
}
export default {docxCheck:{
 async solve({root,a}){
  await upload(root,`tests/fixtures/docx/${solved[a.id]}.docx`);
  await expect(root.locator('.dxc-checks li.is-bad')).toHaveCount(0);
 },
 // Trzy pomyłki: plik innego typu, dokument z innej lekcji i plik startowy, w którym nic nie zrobiono.
 async mistake({root,a,lesson}){
  const out=[];
  await root.locator('.dxc-input').setInputFiles('tests/fixtures/docx/not-word.xlsx');
  await expect(status(root)).toHaveClass(/is-error/);out.push(await textOf(status(root)));
  await upload(root,`public/materials/word/lesson-${lesson.id==='28'?'29':'28'}-start.docx`);
  out.push(await textOf(root.locator('.dxc-warning')));
  await upload(root,`public/materials/word/lesson-${lesson.id}-start.docx`);
  const bad=root.locator('.dxc-checks li.is-bad');expect(await bad.count()).toBeGreaterThan(0);
  for(const li of await bad.all())out.push((await textOf(li.locator('.dxc-hint'))).replace(/^Jak poprawić w Wordzie: /,''));
  return out;
 }
}};
