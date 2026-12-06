'use strict';
const assert = require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const L=require('../learning.js');
const sandbox={window:{}};
vm.runInNewContext(fs.readFileSync(require.resolve('../bank.js'),'utf8'),sandbox);
const bank=sandbox.window.WORDPET_BANK;
const p=bank.find(x=>x.id==='v:protect');
const log={
  time:'2026-12-01T12:00:00.000Z',id:p.id,variant:0,question:p.questions[0].prompt,
  correct:p.questions[0].answer,ok:true,hint:false
};
const record={due:99999,stability:10,attempts:33};
const state={records:{[p.id]:record},logs:[log,log,{...log,variant:1,hint:true}]};
const learning=L.setup(state,[p]);
const item=L.point(learning,p.id);
assert.deepEqual(item.dimensions,{zh:['0']});
assert.equal(state.records[p.id],record);
assert.equal(L.unlocked(p,item),false);
assert(L.eligible(p,item).every(x=>x.d!=='spelling'));
for (const e of L.questions(p).filter(x=>x.d!=='spelling')) L.mark(learning,p,e,'correct');
assert.equal(L.unlocked(p,item),true);
assert.equal(L.select(p,item).d,'spelling');
const spell=L.select(p,item);
for (const n of [4,3,1,1,0]){
  assert.equal(L.pattern(p.title,item.stage).filter(x=>x.fixed).length,n);
  L.mark(learning,p,spell,'correct',{hints:n,assisted:n>0});
}
assert.equal(item.independent,1);
assert.equal(item.assisted,4);
assert.equal(L.status(p,item,record),'初步掌握');
const copy=JSON.parse(JSON.stringify(state));
assert.equal(L.setup(copy,[p]).points[p.id].independent,1);
const compound=L.pattern("mother-in law's",4);
assert.equal(compound.filter(x=>x.letter).length,12);
assert.deepEqual(compound.filter(x=>!x.letter).map(x=>x.char),['-',' ','\'']);
assert.equal(L.clean("  MOTHER‑IN  LAW’S "),"mother-in law's");
const helper=(id)=>({id:'v:'+id,title:id,questions:[{answer:id,prompt:'聽音拼寫',options:[]}]});
const meta=id=>L.metadata(helper(id),helper(id).questions[0]);
assert.notEqual(meta('protect').pos,meta('protection').pos);
assert.notEqual(meta('advice').pos,meta('advise').pos);
assert.notEqual(meta('affect').pos,meta('effect').pos);
assert.notEqual(meta('refuse').sentence,meta('reject').sentence);
assert(meta('colour').alternatives.includes('color'));
assert(meta('reject').alternatives.includes('refuse'));
const previous=JSON.stringify(item);
L.mark(learning,p,spell,'ambiguous');
assert.equal(JSON.stringify(item),previous);
L.mark(learning,p,spell,'wrong');
assert.equal(item.stage,3);
L.mark(learning,p,spell,'wrong');
assert.equal(item.lane,'teach');
assert.equal(L.unlocked(p,item),false);
assert(!L.eligible(p,item).some(e=>e.d==='spelling'));
item.lane='test';
item.test=[];
let seen=new Set();
for(let i=0;i<5;i++){
  const e=L.select(p,item);
  assert(!seen.has(e.key));
  seen.add(e.key);
  L.mark(learning,p,e,'correct');
}
assert.equal(item.score,1);
assert.equal(item.lane,'');
L.mark(learning,p,L.select(p,item),'wrong',{at:Date.UTC(2026,11,5,12),due:true,priorDate:Date.UTC(2026,11,4,12)});
assert.equal(item.reason,'cross-day');
console.log('Passed: migration, spelling eligibility, hint progression, special spelling, ambiguity, diagnosis and mastery.');

const sparse={id:'legacy:sparse',title:'Sparse',cat:4,questions:p.questions.slice(0,2)};
const sparseItem=L.point(learning,sparse.id);
sparseItem.lane='teach';
L.startRemediation(learning,sparse);
assert.equal(sparseItem.lane,'guided');
for(let i=0;i<2;i++)L.mark(learning,sparse,L.select(sparse,sparseItem),'correct',{assisted:true});
assert.equal(sparseItem.lane,'deferred');
assert.equal(sparseItem.score,undefined);
assert.deepEqual(sparseItem.dimensions,{});

item.lane='teach';
item.reason='test-below-threshold';
L.startRemediation(learning,p);
assert.equal(item.lane,'guided');
const practice=L.select(p,item);
assert(practice.q.options.length);
L.mark(learning,p,practice,'wrong',{assisted:true});
assert.notEqual(L.select(p,item).key,practice.key);
L.mark(learning,p,L.select(p,item),'correct',{assisted:true});
assert.equal(item.lane,'test');
assert(!item.guided.includes(L.select(p,item).key));

const auditedWords=bank.filter(p=>p.questions.some(q=>L.metadata(p,q))&&!p.questions.some(q=>/^(?:sfcs(?:39|40|42|43)|rc44)-/.test(String(q.id||''))));
assert.equal(auditedWords.length,250);
assert.equal(auditedWords.flatMap(p=>p.questions.filter(q=>L.metadata(p,q))).length,500);
for (const p of auditedWords) {
  assert(L.requirements(p).includes('context'),p.id);
  const contexts=L.questions(p).filter(e=>e.d==='context');
  assert.equal(new Set(contexts.map(e=>e.key)).size,2,p.id);
  assert(L.eligible(p,undefined).every(e=>e.d!=='spelling'),p.id);
  const fixture=L.setup({logs:[]},[p]);
  const item=L.point(fixture,p.id);
  for (const entry of L.questions(p).filter(e=>e.d!=='spelling')) {
    assert(L.eligible(p,item).every(e=>e.d!=='spelling'),p.id);
    L.mark(fixture,p,entry,'correct');
    if(L.unlocked(p,item))break;
  }
  assert.equal(L.select(p,item).d,'spelling',p.id);
}

const classify=(word,value)=>L.classifySpelling(helper(word),helper(word).questions[0],value);
assert.equal(classify('colour','COLOR'),'regional');
assert.equal(classify('recognise','recognize'),'regional');
assert.equal(classify('collect','gather'),'synonym');
assert.equal(classify('collect','move'),'unlisted');

assert.equal(classify('criticise','criticize'),'regional');
assert.equal(classify('emphasise','emphasize'),'regional');
assert.equal(classify('persuade','convince'),'synonym');

assert.equal(classify('summarise','summarize'),'regional');
assert.equal(classify('autumn','fall'),'synonym');

assert.equal(classify('behaviour','behavior'),'regional');
assert.equal(classify('holiday','vacation'),'synonym');

assert.equal(bank.flatMap(p=>p.questions.filter(q=>L.spelling(p,q)&&!L.metadata(p,q))).length,0);

require('../course/curriculum.js');
require('../course/specialisms.js');
require('../course/batch-001.js');
const coursePoints = WPCurriculum.lessons;
const byInputKind = new Map();
for (const p of coursePoints) {
  for (const q of p.questions) {
    const kind=L.courseInputKind(p,q);
    if (kind) {
      assert.equal(q.options.length,0,`${p.id}/${q.id}`);
      assert.equal(L.questions(p).find(e=>e.q===q).d,kind);
      byInputKind.set(kind,(byInputKind.get(kind)||0)+1);
    }
    const signal=/^(拼|寫出|写出)|拼寫|拼写|逐字母拼出|派生|詞形|词形|後綴|后缀/i;
    if (!q.options.length && signal.test([q.prompt,q.task].join(' '))) {
      assert(kind,`Classify course input before release: ${p.id}/${q.id}`);
    }
  }
}
assert.deepEqual(Object.fromEntries(byInputKind),{
  inflection:5,transcription:1,usage:1,formation:7,spelling:2
});
const seat = coursePoints.find(p=>p.id==='a1-listen-ship-and-sheep');
assert(L.spelling(seat,seat.questions.find(q=>q.answer==='seat')));
assert(!L.eligible(seat,undefined).some(e=>e.q.answer==='seat'));
const lessons = coursePoints.find(p=>p.id==='b1-success-word-family');
assert(L.eligible(lessons,undefined).some(e=>e.d==='formation'&&e.q.answer==='successfully'));
const change = coursePoints.find(p=>p.id==='a2-change-coins-or-make-different');
assert(L.spelling(change,change.questions.find(q=>q.id==='form')));
assert(!L.eligible(change,undefined).some(e=>e.q.id==='form'));

const masteryFixture = L.setup({logs:[]},[p]);
const masteryItem = L.point(masteryFixture,p.id);
const firstDay = new Date(2026,10,1,12).getTime();
const dayAfter = days => new Date(2026,10,1+days,12).getTime();
for (const entry of L.questions(p).filter(e=>e.d!=='spelling')) {
  L.mark(masteryFixture,p,entry,'correct',{at:firstDay});
}
const spellingEntry = L.select(p,masteryItem);
for(let i=0;i<4;i++) L.mark(masteryFixture,p,spellingEntry,'correct',{at:firstDay,assisted:true,hints:1});
for(let i=0;i<2;i++) L.mark(masteryFixture,p,spellingEntry,'correct',{at:firstDay});
assert.equal(masteryItem.dimensions['independent-date'].length,1);
const meaning=L.questions(p)[0];
for (let d=1;d<=4;d++) L.mark(masteryFixture,p,meaning,'correct',{at:dayAfter(d),due:true,priorDate:dayAfter(d-1)});
assert.equal(L.status(p,masteryItem,{stability:10}),'初步掌握');
assert.equal(L.select(p,masteryItem,0,L.defaults,true).d,'spelling');
L.mark(masteryFixture,p,spellingEntry,'correct',{at:dayAfter(5),due:true,priorDate:dayAfter(4)});
assert.equal(L.status(p,masteryItem,{stability:10}),'已掌握');
L.mark(masteryFixture,p,spellingEntry,'correct',{at:dayAfter(6),due:true,priorDate:dayAfter(5)});
assert.equal(L.status(p,masteryItem,{stability:10}),'長期掌握');

const migrated = {learning:{...masteryFixture,version:1},logs:[{
  variant:spellingEntry.i,id:p.id,time:new Date(firstDay).toISOString(),correct:p.title,
  ok:true,outcome:'correct',assisted:false,dimension:'spelling',hintLetters:0
}]};
delete masteryItem.dimensions['independent-date'];
delete masteryItem.dimensions['spelling-review'];
const migratedItem=L.setup(migrated,[p]).points[p.id];
assert.equal(migratedItem.dimensions['independent-date'].length,1);
assert.equal(migratedItem.dimensions['spelling-review'],undefined);

for (const id of ['v:cause','v:condition','v:return','v:address','v:protect','v:refuse','v:influence']) {
  const target=bank.find(p=>p.id===id);
  const fixture=L.setup({logs:[]},[target]);
  const state=L.point(fixture,id);
  for(const e of L.questions(target).filter(e=>!['senses','spelling'].includes(e.d)))L.mark(fixture,target,e,'correct');
  assert(!L.unlocked(target,state),id);
  const senses=L.questions(target).filter(e=>e.d==='senses');
  assert.equal(senses.length,2,id);
  assert.notEqual(senses[0].q.sentence,senses[1].q.sentence);
  L.mark(fixture,target,senses[0],'correct');
  L.mark(fixture,target,senses[0],'correct');
  L.mark(fixture,target,senses[1],'correct',{assisted:true});
  assert(!L.unlocked(target,state),id);
  L.mark(fixture,target,senses[1],'correct');
  assert(L.unlocked(target,state),id);
}

const sessionState=L.setup({logs:[]},[p]);
const sessionItem=L.point(sessionState,p.id);
sessionItem.lane='teach';
sessionItem.reason='knowledge';
L.startRemediation(sessionState,p);
for(let i=0;i<5;i++) L.mark(sessionState,p,L.select(p,sessionItem),'wrong');
assert.equal(sessionItem.remediationHistory.at(-1).score,0);
L.startRemediation(sessionState,p);
for(let i=0;i<2;i++)L.mark(sessionState,p,L.select(p,sessionItem),'correct',{assisted:true});
for(let i=0;i<5;i++)L.mark(sessionState,p,L.select(p,sessionItem),'correct');
assert.deepEqual(sessionItem.remediationHistory.map(x=>x.event),['lesson','test','lesson','guided','test']);
assert.deepEqual(sessionItem.remediationHistory.filter(x=>x.event==='test').map(x=>x.passed),[false,true]);
assert.equal(sessionItem.remediationHistory.at(-1).variants.length,5);

assert(L.validBackup(masteryFixture));
assert(L.validBackup({...masteryFixture,version:1}));
assert(!L.validBackup({...masteryFixture,version:99}));
assert(!L.validBackup({...masteryFixture,points:[]}));
const damaged=JSON.parse(JSON.stringify(masteryFixture));
damaged.points[p.id].dimensions.zh=3;
assert(!L.validBackup(damaged));
assert(L.validBackup(sessionState));
const damagedHistory=JSON.parse(JSON.stringify(sessionState));
damagedHistory.points[p.id].remediationHistory[0].time='yesterday';
assert(!L.validBackup(damagedHistory));

const advicePoint=bank.find(p=>p.id==='2:21:1');
const adviceEntries=L.questions(advicePoint);
assert.equal(adviceEntries.length,5);
assert.equal(new Set(adviceEntries.map(e=>e.key)).size,5);
assert.equal(adviceEntries.filter(e=>e.d==='senses').length,2);
assert(adviceEntries.every(e=>e.d!=='spelling'));
const adviceState=L.setup({logs:[]},[advicePoint]);
const adviceItem=L.point(adviceState,advicePoint.id);
adviceItem.lane='teach';adviceItem.reason='knowledge';
L.startRemediation(adviceState,advicePoint);
for(let i=0;i<5;i++)L.mark(adviceState,advicePoint,L.select(advicePoint,adviceItem),'correct');
assert.equal(adviceItem.lane,'');
assert.equal(adviceItem.score,1);
console.log('RC22 advice/advise contrast and remediation passed');

// Preserve raw historical data without allowing duplicates or obsolete keys to unlock spelling.
const staleState=L.setup({logs:[]},[p]);
const staleItem=L.point(staleState,p.id);
for(const d of L.requirements(p)) {
  const first=L.questions(p).find(e=>e.d===d).key;
  staleItem.dimensions[d]=[first,first,'obsolete-key'];
  assert.equal(L.evidenceCount(p,staleItem,d),1);
}
const staleSnapshot=JSON.stringify(staleItem.dimensions);
assert(!L.unlocked(p,staleItem));
assert(L.eligible(p,staleItem).every(e=>e.d!=='spelling'));
assert.notEqual(L.select(p,staleItem).d,'spelling');
assert.equal(JSON.stringify(staleItem.dimensions),staleSnapshot);
for(const entry of L.questions(p).filter(e=>e.d!=='spelling'))L.mark(staleState,p,entry,'correct');
assert(L.unlocked(p,staleItem));
console.log('RC22 stale and duplicate evidence rejected without deleting history');
