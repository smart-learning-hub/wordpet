const assert=require('node:assert/strict'),A=require('../course/p4-audio.js');
assert.equal(A.units.length,6);assert.equal(A.units.reduce((n,u)=>n+u.questions.length,0),20);assert.equal(A.dict.reduce((n,u)=>n+u.items.length,0),10);
assert.deepEqual(A.grade('library',['4:00','before three thirty','Room 12']),[true,true,true]);
assert.deepEqual(A.grade('message',['Thursday','2:30','colored pencils']),[true,true,true]);
assert.deepEqual(A.grade('health',['juice','healthy snack','sleep']),[false,true,true]);
const s={p4Audio:[]};A.record(s,'unseen-practice',['The pupils brought their umbrellas because it was raining.'],1);assert(A.valid(JSON.parse(JSON.stringify(s.p4Audio))));assert.throws(()=>A.record(s,'health',['water','','sleep'],1));assert.throws(()=>A.record(s,'health',['water','healthy snack','sleep'],0));assert(!A.valid([{...s.p4Audio[0],marks:[false]}]));assert.equal(A.normalize('A colorful notebook.'),'a colourful notebook');console.log('P4 audio: 20 listening questions, 10 dictation sentences, accepted variants, grading, validation and backup passed.');
assert.equal(A.wordGrade('A colourful book.','a colorful book').errors,0);
assert.equal(A.wordGrade('We went home','We go home').errors,1);
assert.equal(A.wordGrade('We went home','We home').edits[0].type,'missing');
assert.equal(A.wordGrade('We went home','We went right home').edits[0].type,'extra');
assert.equal(A.wordGrade('We went home','').ratio,0);
const seen=A.record(s,'seen-practice',A.dict[0].items,9,'2026-12-06T10:00:00Z');const unseen=A.record(s,'unseen-practice',A.dict[1].items,1,'2026-12-06T11:00:00Z');assert.equal(A.dictScore(seen).score,90);assert.equal(A.dictScore(unseen).score,10);assert.equal(A.combined(s.p4Audio),100);assert.equal(A.combined([seen]),null);assert.equal(A.combined([seen,{...unseen,time:'2026-12-08T00:00:00Z'}]),null);assert(A.valid(s.p4Audio));console.log('Word alignment, partial marks, 90/10 practice total, legacy validation passed.');

assert.deepEqual(A.grade('club-change',['Tuesday','art room','pencil','wet ground']),[true,true,true,true]);assert.deepEqual(A.grade('lost-property',['green umbrella','wood','general office','the text on the label']),[true,true,true,true]);console.log('Two new listening passages: eight questions and accepted answers passed.');
