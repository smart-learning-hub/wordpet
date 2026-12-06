'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const L=require('../learning.js');
const load=file=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(file,'utf8'),c);return JSON.parse(JSON.stringify(c.window.WORDPET_BANK));};
const bank=load(require.resolve('../bank.js'));
const mapping=require('../course/P4-CEFR-CORE.json').points;
assert.equal(mapping.length,227);
assert.equal(new Set(mapping.map(x=>x.id)).size,227);
let total=0;
for(const row of mapping){
 const p=bank.find(x=>x.id===row.id);assert(p);assert.equal(p.p4Core,row.category);assert.equal(p.level,row.level);assert.equal(p.title,row.title);
 const entries=L.questions(p);const added=entries.filter(e=>e.key.startsWith('p4-'));
 assert.equal(added.length,row.added);total+=added.length;
 assert.equal(new Set(entries.map(e=>e.key)).size,entries.length);
 assert(added.every(e=>e.d!=='spelling'&&e.q.answer&&e.q.explanation&&e.q.sentence));
 assert(added.every(e=>!e.q.options.length||(new Set(e.q.options).size===e.q.options.length&&e.q.options.includes(e.q.answer))));
 assert(entries.filter(e=>e.d!=='spelling').length>=5);
 if(L.word(p)){
  const state=L.setup({logs:[]},[p]);const item=L.point(state,p.id);
  for(const e of entries.filter(e=>e.d!=='spelling'&&e.d!=='usage'))L.mark(state,p,e,'correct');
  assert(!L.unlocked(p,item));assert(L.eligible(p,item).every(e=>e.d!=='spelling'));
  for(const e of added)L.mark(state,p,e,'correct');
  assert(L.unlocked(p,item));
 }
}
assert.equal(total,590);
if(process.argv[2]){
 const prior=load(process.argv[2]);assert.deepEqual(bank.slice(0,prior.length).map(p=>p.id),prior.map(p=>p.id));
 prior.forEach((p,i)=>{const q=bank[i];assert.deepEqual(q.questions.slice(0,p.questions.length),p.questions);const {questions,p4Core,...rest}=q;const {questions:old,p4Core:oldCore,...oldRest}=p;assert.deepEqual(rest,oldRest);if(oldCore!==undefined)assert.equal(p4Core,oldCore);});
 console.log('Baseline compatibility: all previous IDs, question order and content unchanged.');
}
console.log('P4 shared core: 227 existing points, 590 cumulative appended questions; vocabulary gates and five-variant coverage passed.');
