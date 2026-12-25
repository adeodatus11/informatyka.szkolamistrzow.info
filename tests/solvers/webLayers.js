// Trzy warstwy strony: zalicza wyłączenie HTML i CSS oraz kliknięcie „Dodaj” przy wyłączonym JavaScripcie.
// Tu nie da się pomylić, więc nie ma ścieżki z błędem.
import {expect} from '@playwright/test';
const webLayers={
 async solve({root}){
  const layer=name=>root.getByRole('checkbox',{name:new RegExp(name)});
  for(const name of ['HTML','CSS']){await layer(name).uncheck();await layer(name).check();}
  await layer('JavaScript').uncheck();
  await root.getByRole('button',{name:/^Dodaj Margherita/}).click();
  await layer('JavaScript').check();
  await expect(root.locator('.wl-progress')).toContainText('3/3');
 }
};
export default {webLayers};
