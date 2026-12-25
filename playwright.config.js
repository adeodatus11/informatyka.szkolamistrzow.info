import {defineConfig} from '@playwright/test';
// PORT — osobny serwer podglądu, BASE_URL — testy na opublikowanej stronie,
// PW_BUNDLED=1 — Chromium dostarczony z Playwright zamiast Chrome (np. środowisko w chmurze).
const port=Number(process.env.PORT)||4174;const remote=process.env.BASE_URL;
const baseURL=remote||`http://127.0.0.1:${port}/informatyka2026_2027/`;
export default defineConfig({testDir:'tests',testMatch:'**/*.spec.js',timeout:120000,fullyParallel:true,workers:'75%',use:{baseURL,browserName:'chromium',channel:process.env.PW_BUNDLED?undefined:'chrome',headless:true,viewport:{width:1440,height:1000},...(remote&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})},webServer:remote?undefined:{command:'node scripts/serve.mjs',url:baseURL,env:{PORT:String(port)},reuseExistingServer:true},reporter:'list'});
