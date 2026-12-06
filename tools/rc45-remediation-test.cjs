'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),L=require('../learning.js');
const context={window:{}};vm.runInNewContext(fs.readFileSync('bank.js','utf8'),context);
const bank=context.window.WORDPET_BANK;
const rows=bank.filter(p=>L.questions(p).some(e=>e.key.startsWith('rc45-remediation-')));
assert.equal(rows.length,35);
for(const p of rows){
 const all=L.questions(p), added=all.filter(e=>e.key.startsWith('rc45-remediation-'));
 assert.equal(all.length,5,p.id);assert.equal(added.length,3,p.id);
 assert.equal(new Set(all.map(e=>e.key)).size,5,p.id);
 assert.equal(new Set(all.map(e=>e.q.sentence)).size,5,p.id);
 for(const e of added){assert(e.d!=='spelling');assert(e.q.answer&&e.q.explanation);assert(e.q.options.length===0||e.q.options.includes(e.q.answer));}
 const state={logs:[],records:{[p.id]:{due:123,stability:8}}};const fixture=L.setup(state,[p]),item=L.point(fixture,p.id);
 // Three mistakes trigger teaching, then five distinct independent questions.
 for(let i=0;i<3;i++)L.mark(fixture,p,all[i],'wrong');
 assert.equal(item.lane,'teach',p.id);L.startRemediation(fixture,p);assert.equal(item.lane,'test',p.id);
 const seen=new Set();for(let i=0;i<5;i++){const e=L.select(p,item);assert(!seen.has(e.key));seen.add(e.key);L.mark(fixture,p,e,i===0?'wrong':'correct');}
 assert.equal(item.score,.8,p.id);assert.equal(item.lane,'',p.id);
 assert.equal(item.remediationHistory.at(-1).passed,true);
 assert.equal(state.records[p.id].stability,8);
 // Failed retest must return to teaching, and guided exercises cannot credit mastery.
 item.lane='teach';item.reason='test-below-threshold';L.startRemediation(fixture,p);assert.equal(item.lane,'guided');
 const before=JSON.stringify(item.dimensions);for(let i=0;i<2;i++)L.mark(fixture,p,L.select(p,item),'correct',{assisted:true});assert.equal(item.lane,'test');assert.equal(JSON.stringify(item.dimensions),before);
 for(let i=0;i<5;i++)L.mark(fixture,p,L.select(p,item),i<2?'wrong':'correct');assert.equal(item.lane,'teach');assert.equal(item.score,.6);
 assert.equal(L.setup(JSON.parse(JSON.stringify(state)),[p]).points[p.id].score,.6);
}
if(process.argv[2])assert.equal(fs.readFileSync('bank.js','utf8'),fs.readFileSync(process.argv[2],'utf8'));
console.log('35 points, 105 new diagnostic variants, five-question retest, 80% pass / 60% fail, guided practice and persistence passed.');
