import config from './playwright.config.js';
const url='http://127.0.0.1:4281/informatyka2026_2027/';
export default {...config,use:{...config.use,baseURL:url},webServer:{command:'node scripts/serve.mjs',env:{PORT:'4281'},url,reuseExistingServer:false}};
