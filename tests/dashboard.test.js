const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = readFileSync(require('node:path').join(__dirname, '../index.html'), 'utf8');
class Element {
  constructor(){ this.children=[];this.attrs={};this.handlers={};this.hidden=true;this.classList={toggle(){}}; }
  setAttribute(k,v){this.attrs[k]=v;}
  replaceChildren(){this.children=[];}
  append(...children){this.children.push(...children);}
  addEventListener(k,v){this.handlers[k]=v;}
}
const els = {};
const el = id => els[id] ||= new Element();
el('city').value='detroit';
const ctx = vm.createContext({document:{getElementById:el,createElement:()=>new Element()},URLSearchParams,AbortController,setTimeout,clearTimeout,console,fetch:async()=>({ok:true,json:async()=>({current:{time:'2026-12-17T12:00',temperature_2m:25,apparent_temperature:26,relative_humidity_2m:80,wind_speed_10m:12,weather_code:1},daily:{time:['2026-12-17','2026-12-18','2026-12-19','2026-12-20','2026-12-21'],temperature_2m_max:[25,25,25,25,25],temperature_2m_min:[20,20,20,20,20],weather_code:[1,1,1,1,1]}})})});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);
(async()=>{
assert.equal(el('temperature').textContent,'37°F');
assert.equal(el('forecast').children.length,5);
el('city').value='miami';el('city').handlers.change();
assert.equal(el('location').textContent,'Miami, Florida');
el('celsius').handlers.click();assert.equal(el('temperature').textContent,'26°C');
el('live').handlers.click();await new Promise(r=>setImmediate(r));
assert.equal(el('source').textContent,'LIVE FORECAST DATA');assert.equal(el('temperature').textContent,'25°C');
ctx.fetch=async()=>{throw Error('offline')};
el('refresh').handlers.click();await new Promise(r=>setImmediate(r));
assert.equal(el('source').textContent,'SIMULATED DATA');assert.equal(el('error').hidden,false);
el('demo').handlers.click();assert.equal(el('error').hidden,true);
console.log('PASS: demo, city selection, units, mocked live JSON and offline fallback');
})().catch(e=>{console.error(e);process.exitCode=1});
