(function(g){'use strict';
// Original practice paper, not an official school examination. Separate from mastery evidence.
const q=(id,category,prompt,answers)=>({id,category,prompt,answers:Array.isArray(answers)?answers:[answers]});
const paper1=[
q('g01','Tenses','Last Saturday, Sam ___ (bring) his camera to the picnic.','brought'),
q('g02','Tenses','Be quiet! The baby ___ (sleep) now.','is sleeping'),
q('g03','Tenses','Mum ___ (work) at this school since 2020.',['has worked','has been working']),
q('g04','Tenses','While I was packing my bag, Dad ___ (cook) dinner. Use the past continuous.','was cooking'),
q('g05','Prepositions','The train arrives ___ Central Station at nine.','at'),
q('g06','Prepositions','We are proud ___ our school team.','of'),
q('g07','Prepositions','The meeting starts ___ half past three.','at'),
q('g08','Prepositions','Please return the books ___ Friday at the latest.','by'),
q('g09','Vocabulary','A person who puts out fires is a ___.','firefighter'),
q('g10','Vocabulary','Write the noun meaning the opposite of success: ___.','failure'),
q('g11','Vocabulary','A place where you can borrow books and return them is a ___.','library'),
q('g12','Vocabulary','A person who freely offers to help without payment is a ___.','volunteer'),
q('g13','Language Use','This scarf belongs to me. It is ___.','mine'),
q('g14','Language Use','The girls made the model by ___.','themselves'),
q('g15','Language Use','___ umbrella is this? It belongs to May.','whose'),
q('g16','Language Use','___ often do you practise the piano? Twice a week.','how'),
q('g17','Language Use','Join using although: It was cold. We went swimming.',['although it was cold we went swimming','we went swimming although it was cold']),
q('g18','Language Use','Correct the bracketed word: Lucy did not [bought] a ticket.','buy'),
q('g19','Language Use','Correct the bracketed word: Each child [have] a name tag.','has'),
q('g20','Language Use','Correct the bracketed word: I am looking forward to [meet] you.','meeting')];
const passages=[{title:'A change of plan',text:'On Saturday, Nina and her brother planned to sell bookmarks at a school fair. They had made thirty bookmarks from old greeting cards. When they arrived, the wind was so strong that several bookmarks blew across the playground. Their teacher offered them a table inside the hall. At first, Nina worried that fewer people would visit them there. However, her brother made a sign and placed it near the hall entrance. By noon, they had sold all but four bookmarks. They gave the money to an animal shelter. Nina realised that a change of plan could sometimes lead to a good result.',questions:[q('r01','Reading','How many bookmarks had they made?',['30','thirty']),q('r02','Reading','What were the bookmarks made from?',['old greeting cards','greeting cards','old cards']),q('r03','Reading','Where did the teacher offer them a table?',['inside the hall','in the hall','the hall']),q('r04','Reading','How many bookmarks did they sell?',['26','twenty-six','twenty six']),q('r05','Reading','Which word in the passage means understood or became aware?',['realised','realized'])]}, {title:'School garden notice',text:'Garden Helpers Wanted! Our school is starting a vegetable garden behind the music room. Pupils in Primary Four and Five may join. The first meeting is on 18 February at 3:15 p.m. Bring a bottle of water and a pair of gloves. Tools will be provided. If the weather is wet, the meeting will take place in Room 6, where pupils will plan the garden instead. Please give your name to Miss Wong by 15 February. You do not need any gardening experience. We hope to grow vegetables for the school lunch programme.',questions:[q('r06','Reading','Where will the garden be?',['behind the music room']),q('r07','Reading','Which two year groups may join?',['primary four and five','primary 4 and 5','p4 and p5','p4 and 5','primary four and primary five','p5 and p4','primary five and four','4 and 5','5 and 4']),q('r08','Reading','When is the last day to give your name?',['15 february','february 15','15th february','february 15th','15 feb','feb 15']),q('r09','Reading','What will pupils do if the weather is wet?',['plan the garden','they will plan the garden','plan the garden in room 6','plan the garden instead']),q('r10','Reading','Do pupils need gardening experience?',['no','no they do not','no they don\'t','no experience is needed'])]}];
const paper2=[
q('g01','Tenses','Yesterday, Amy ___ (take) the bus to school.','took'),
q('g02','Tenses','Look! The boys ___ (run) around the field.','are running'),
q('g03','Tenses','I ___ (finish) my homework already. Use the present perfect.','have finished'),
q('g04','Tenses','At eight last night, I ___ (read) a story. Use the past continuous.','was reading'),
q('g05','Prepositions','Tom is interested ___ space travel.','in'),
q('g06','Prepositions','My sister is good ___ drawing.','at'),
q('g07','Prepositions','The concert begins ___ seven o’clock.','at'),
q('g08','Prepositions','We are waiting ___ the bus.','for'),
q('g09','Vocabulary','Write the verb meaning to take something for a short time and return it: ___.','borrow'),
q('g10','Vocabulary','Write the adjective meaning not in danger: ___.','safe'),
q('g11','Vocabulary','Write the verb meaning to make something ready in advance: ___.','prepare'),
q('g12','Vocabulary','Write the verb meaning to keep someone or something safe from harm: ___.','protect'),
q('g13','Language Use','These pencils belong to us. They are ___.','ours'),
q('g14','Language Use','I made this card by ___.','myself'),
q('g15','Language Use','Correct the bracketed word: She [have] two brothers.','has'),
q('g16','Language Use','Correct the bracketed word: He can [swims] very well.','swim'),
q('g17','Language Use','Join using although: It rained. We enjoyed the trip.',['although it rained we enjoyed the trip','we enjoyed the trip although it rained']),
q('g18','Language Use','Correct the bracketed word: We did not [went] outside.','go'),
q('g19','Language Use','Correct the bracketed word: Each pupil [need] a pencil.','needs'),
q('g20','Language Use','Correct the bracketed word: Amy enjoys [read] stories.','reading')];
const passages2=[{title:'The missing seedlings',text:'On Tuesday, Class 4B planted twelve sunflower seedlings beside the school hall. On Thursday morning, four of them were missing. Leo thought a bird might have pulled them out, but he noticed small footprints in the wet soil. Miss Chan asked the pupils to look nearby before blaming anyone. They found the four seedlings in pots by the caretaker’s office. The caretaker had moved them because water from a broken pipe was flooding that part of the garden. The class helped him carry the pots to a dry corner. Leo learned to check the facts before deciding what had happened.',questions:[q('r01','Reading','How many seedlings did the class plant?',['12','twelve']),q('r02','Reading','How many seedlings were missing?',['4','four']),q('r03','Reading','Where did they find the missing seedlings?',['in pots by the caretaker’s office','by the caretaker’s office','in pots by the caretaker’s office','by the caretaker’s office']),q('r04','Reading','What was broken?',['a pipe','the pipe','a water pipe']),q('r05','Reading','Which word in the passage means saying someone is responsible for something bad?','blaming')]},{title:'Museum workshop notice',text:'Saturday Science Workshop. Pupils aged eight to eleven may join our workshop on 6 March from 10 a.m. to noon. Meet at the museum entrance fifteen minutes before the workshop begins. Bring a pencil and a notebook. All other materials are provided. The workshop costs twenty dollars per pupil. Please register by 2 March. If you cannot attend, tell the museum before Friday so another pupil can take your place. Parents may wait in the café.',questions:[q('r06','Reading','On which date is the workshop?',['6 march','march 6','6th march','march 6th']),q('r07','Reading','What time should pupils meet?',['9:45','9:45 am','9:45 a.m.','quarter to ten','9.45 am','9.45']),q('r08','Reading','How much does the workshop cost per pupil?',['20','20 dollars','$20','twenty dollars']),q('r09','Reading','Where may parents wait?',['in the café','the café','in the cafe','the cafe']),q('r10','Reading','What is the last day to register?',['2 march','march 2','2nd march','march 2nd'])]}];
const map1=['g:2','g:1','g:3','g:21:0','3:10','3:2','g:22:6',null,null,'v:failure',null,null,'g:22:3','g:21:11',null,null,'g:21:8','g:2','g:21:12','3:14'];
const map2=['g:2','g:1','g:3','g:21:0','3:0','3:3','g:22:6','3:9','v:borrow','v:safe','v:prepare','v:protect','g:22:3','g:21:11','g:0','g:10','g:21:8','g:2','g:21:12','g:22:11'];
// RC46: original school-aligned practice, not a past paper.
const paper3=[
q('g01','Tenses','Last Sunday, we ___ (buy) fresh vegetables.','bought'),
q('g02','Tenses','Look! The cook ___ (cut) a carrot.','is cutting'),
q('g03','Tenses','Every morning, Ben ___ (drink) a glass of water.','drinks'),
q('g04','Tenses','Yesterday at six, the children ___ (prepare) dinner. Use the past continuous.','were preparing'),
q('g05','Prepositions','The girl is interested ___ cooking.','in'),
q('g06','Prepositions','We are proud ___ our healthy lunch project.','of'),
q('g07','Prepositions','The cooking class begins ___ 10 a.m.','at'),
q('g08','Prepositions','Please wait ___ me outside the shop.','for'),
q('g09','Vocabulary','Complete the food quantity phrase: a ___ of bread (one whole baked unit).','loaf'),
q('g10','Vocabulary','Write the two-word term for the force of blood against artery walls.','blood pressure'),
q('g11','Vocabulary','Write the two-word term for the fibre in food that helps digestion. Use British or American spelling.',['dietary fibre','dietary fiber']),
q('g12','Vocabulary','The dark cave was ___ (frighten).','frightening'),
q('g13','Language Use','This apple is ___ (heavy) than that one.','heavier'),
q('g14','Language Use','Of the three meals, this is the ___ (healthy).','healthiest'),
q('g15','Language Use','How ___ carrots are in the basket?','many'),
q('g16','Language Use','How ___ milk is left in the jug?','much'),
q('g17','Language Use','I was ___ (bore) by the long film.','bored'),
q('g18','Language Use','Correct the bracketed word: We did not [ate] any cake.','eat'),
q('g19','Language Use','I would like ___ (order) a bowl of soup.','to order'),
q('g20','Language Use','Correct the bracketed word: She enjoys [cook] with her father.','cooking')];
const passages3=[{title:'A lunchbox challenge',text:'Class 4A started a challenge to reduce food waste. On Monday, each pupil brought a lunchbox. Ella packed a large sandwich and two apples, but she could not finish her lunch. On Tuesday, she packed a smaller sandwich and one apple. Her friend Kit brought a reusable bottle instead of buying a drink in a plastic cup. By Friday, the class had collected only two bags of rubbish, compared with five bags the week before. Their teacher praised the pupils for planning carefully. Ella decided to keep packing just enough food for lunch.',questions:[q('r01','Reading','How many apples did Ella pack on Monday?',['two','2','two apples']),q('r02','Reading','What kind of bottle did Kit bring?',['a reusable bottle','reusable bottle','reusable']),q('r03','Reading','How many fewer bags of rubbish did the class collect?',['three','3','three bags','3 bags']),q('r04','Reading','Which word in the passage means said that someone had done well?','praised'),q('r05','Reading','Complete the inference: Ella packed less food on Tuesday because she could not ___ her lunch on Monday.','finish')]},{title:'A library craft afternoon',text:'Join our craft afternoon on Saturday 20 March. Children aged nine to twelve can make a paper puppet in the library activity room. The session begins at 2 p.m. and ends at 3:30 p.m. Please arrive ten minutes early. Bring a pair of scissors; paper and glue are provided. There is no charge, but only sixteen children can join. Sign up at the library desk by 17 March. If you cannot attend, please tell the librarian so someone else can take your place.',questions:[q('r06','Reading','On which date is the craft afternoon?',['20 march','march 20','20th march','march 20th']),q('r07','Reading','What time should children arrive?',['1:50','1:50 pm','1:50 p.m.','1.50 pm','1.50','ten to two']),q('r08','Reading','What must children bring?',['scissors','a pair of scissors','pair of scissors']),q('r09','Reading','How many children can join at most?',['16','sixteen','sixteen children','16 children']),q('r10','Reading','How much does it cost?',['nothing','free','zero','0','no charge','it is free','$0','0 dollars'])]}];
const map3=['g:2','g:1','g:0','g:21:0','3:0','3:2','g:22:6','3:9','v:a-loaf-of-bread','v:blood-pressure','v:dietary-fibre','v:frightening','g:5','g:6','g:22:1','g:22:1','g:22:7','g:2','g:sfcs41:would-like','g:22:11'];
const papers=[{id:'p4-mock-001',paper1,passages,map:map1},{id:'p4-mock-002',paper1:paper2,passages:passages2,map:map2},{id:'p4-mock-003',paper1:paper3,passages:passages3,map:map3}].map(p=>({...p,questions:[...p.paper1,...p.passages.flatMap(x=>x.questions)]}));
const get=id=>papers.find(p=>p.id===id);
const questions=[...paper1,...passages.flatMap(p=>p.questions)];const ID='p4-mock-001';const normalize=x=>String(x??'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:]/g,'').replace(/\s+/g,' ').trim();
function grade(answers,id=ID){const paper=get(id);if(!paper)throw Error("未知試卷");const questions=paper.questions;if(!Array.isArray(answers)||answers.length!==questions.length||answers.some(a=>typeof a!=='string'||a.length>500))throw Error('無效試卷答案');const marks=questions.map((q,i)=>q.answers.some(a=>normalize(a)===normalize(answers[i])));const categories={};questions.forEach((q,i)=>{const c=categories[q.category]??={correct:0,total:0};c.total++;if(marks[i])c.correct++;});const p1=marks.slice(0,20).filter(Boolean).length*3,p2=marks.slice(20).filter(Boolean).length*4;return {p1,p2,total:p1+p2,marks,categories};}
function record(state,answers,elapsed,now=new Date().toISOString(),id=ID){if(!Number.isFinite(Date.parse(now))||!Number.isInteger(elapsed)||elapsed<0)throw Error('無效試卷時間');const row={id,time:now,elapsed,answers:[...answers],...grade(answers,id)};state.p4Exams.push(row);return row;}
function valid(rows){return Array.isArray(rows)&&rows.every(r=>{try{const v=grade(r.answers,r.id);return !!get(r.id)&&Number.isFinite(Date.parse(r.time))&&Number.isInteger(r.elapsed)&&r.elapsed>=0&&['p1','p2','total'].every(k=>r[k]===v[k])&&JSON.stringify(r.marks)===JSON.stringify(v.marks)&&JSON.stringify(r.categories)===JSON.stringify(v.categories)}catch{return false}});}
function plan(row,minutes=40){const cats=['Vocabulary','Tenses','Prepositions','Language Use','Reading','Speaking','Writing','Listening'];const weights=cats.map(c=>row?.categories?.[c]?1+(1-row.categories[c].correct/row.categories[c].total)*2:1);const total=weights.reduce((a,b)=>a+b,0);const raw=weights.map(w=>w*minutes/total);const out=raw.map(Math.floor);let rest=minutes-out.reduce((a,b)=>a+b,0);raw.map((v,i)=>[v-out[i],i]).sort((a,b)=>b[0]-a[0]).slice(0,rest).forEach(([,i])=>out[i]++);return cats.map((category,i)=>({category,minutes:out[i]}));}
function weak(row){const p=get(row?.id);if(!p)return [];const ids=new Map();p.questions.forEach((q,i)=>{if(row.marks[i]||!p.map[i])return;const id=p.map[i];if(!ids.has(id))ids.set(id,{id,category:q.category,count:0});ids.get(id).count++;});return [...ids.values()].sort((a,b)=>b.count-a.count);}
function firstAttempts(rows){const seen=new Set();return rows.filter(r=>{if(seen.has(r.id))return false;seen.add(r.id);return true;});}
const LIMIT=45*60*1000;
function validDraft(d){return d===null||!!(d&&get(d.id)&&Number.isSafeInteger(d.start)&&d.start>0&&Array.isArray(d.answers)&&d.answers.length===get(d.id).questions.length&&d.answers.every(a=>typeof a==='string'&&a.length<=500));}
function startDraft(id,now=Date.now()){const p=get(id);if(!p)throw Error('未知試卷');return {id,start:now,answers:p.questions.map(()=> '')};}
function remaining(d,now=Date.now()){return Math.max(0,Math.min(LIMIT,d.start+LIMIT-now));}
function finishDraft(state,now=Date.now()){const d=state.p4ExamDraft;if(!d||!validDraft(d))return null;const end=Math.min(Math.max(now,d.start),d.start+LIMIT);const row=record(state,d.answers,Math.floor((end-d.start)/1000),new Date(end).toISOString(),d.id);state.p4ExamDraft=null;return row;}
function validPrefs(p){return !!p&&Number.isInteger(p.minutes)&&p.minutes>=20&&p.minutes<=90&&typeof p.date==='string'&&(p.date===''||(/^\d{4}-\d{2}-\d{2}$/.test(p.date)&&Number.isFinite(Date.parse(p.date))&&new Date(p.date).toISOString().slice(0,10)===p.date));}
function queue(row,points,records,now=Date.now(),limit=6){const available=new Set(points.map(p=>p.id));const ids=new Map();for(const w of weak(row))if(available.has(w.id))ids.set(w.id,{...w,reason:'mock'});for(const p of points){const r=records[p.id];if(r&&Number.isFinite(r.due)&&r.due<=now&&!ids.has(p.id))ids.set(p.id,{id:p.id,reason:'due',count:0});}return [...ids.values()].slice(0,limit);}
const api={LIMIT,validDraft,startDraft,remaining,finishDraft,validPrefs,queue,papers,get,weak,firstAttempts,ID,paper1,passages,questions,grade,record,valid,plan};g.WPP4Exam=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
