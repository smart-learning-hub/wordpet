'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),L=require('../learning.js');
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(require.resolve('../bank.js'),'utf8'),ctx);
const b=ctx.window.WORDPET_BANK, words=b.filter(p=>p.questions.some(q=>L.metadata(p,q))&&!p.questions.some(q=>/^(?:sfcs(?:39|40|42|43)|rc44)-/.test(String(q.id||''))));
assert.equal(words.length,250);let count=0,typed=0;
for(const p of words){const es=L.questions(p);assert(es.filter(e=>e.d==='usage').length>=2,p.id);const added=es.filter(e=>e.key.startsWith('usage-rc38-'));if(!added.length)continue;assert.equal(added.length,2);assert(added.every(e=>e.d==='usage'&&e.q.sentence.includes('___')&&e.q.answer));assert(added[0].q.options.includes(added[0].q.answer));assert.equal(new Set(added[0].q.options).size,3);assert.equal(added[1].q.options.length,0);count+=added.length;typed++;}
assert.equal(count,176);assert.equal(typed,88);console.log('250 spelling-enabled words meet usage minimum; 176 new usage exercises, including 88 typed, preserve spelling gate.');
