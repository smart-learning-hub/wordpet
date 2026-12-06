'use strict';
(function(g){
const levels=['A1','A2','A2+','B1','B1+','B2','B2+','C1','C2'];
const leagues=[['青銅',0,'🥉'],['白銀',300,'🥈'],['黃金',900,'🥇'],['珍珠',1800,'⚪'],['翡翠',3500,'🟢'],['鑽石',6000,'💎'],['黑曜石',10000,'🖤'],['大師',20000,'🏆'],['宗師',40000,'👑'],['星耀',80000,'🌟'],['傳奇',150000,'🌌']];
const skins=[['forest','森林精靈','🌿',8,0,'常駐'],['ocean','海洋之星','🐚',8,0,'常駐'],['galaxy','星河旅人','🌌',12,0,'珍藏'],['snow','冬日雪狐','❄️',10,12,'節日'],['spring','新春福運','🧧',10,2,'節日'],['moon','月光珍珠','🌙',12,9,'節日'],['rainbow','彩虹夢境','🌈',15,0,'珍藏'],['comet','彗星限定','☄️',12,12,'十二月限定'],['autumn','秋日楓葉','🍁',10,0,'常駐'],['aurora','極光之旅','🌠',15,0,'珍藏'],['garden','春日花園','🌷',10,0,'常駐'],['festival','萬聖奇遇','🎃',12,10,'十月限定']];
const norm=(v,map=g.WPChineseMap||{})=>[...String(v??'').normalize('NFKC').toLowerCase().replace(/[\s\p{P}]/gu,'')].map(c=>map[c]||c).join('');
function chineseMatch(v,answer,alternatives=[]){const n=norm(v);if(!n)return false;return [answer,...alternatives].some(a=>/\p{Script=Han}/u.test(a)&&[a,...String(a).split(/[、；;，,／/]/)].some(x=>norm(x)===n));}
const score=(ok,seconds,assisted=false)=>ok?100+(!assisted?Math.max(0,20-Math.floor(Math.max(0,seconds))):0):0;
function data(s){let p=s.progress26;if(!p||typeof p!=='object'||Array.isArray(p))p=s.progress26={};for(const k of ['points','correct'])if(!Number.isSafeInteger(p[k])||p[k]<0)p[k]=0;for(const k of ['fragments','skills','weekly'])if(!p[k]||typeof p[k]!=='object'||Array.isArray(p[k]))p[k]={};if(!Array.isArray(p.skins))p.skins=[];p.skins=p.skins.filter(x=>skins.some(y=>y[0]===x));if(!p.skins.includes(p.avatar))p.avatar=null;for(const x of skins)if(!Number.isSafeInteger(p.fragments[x[0]])||p.fragments[x[0]]<0)p.fragments[x[0]]=0;return p;}
function available(x,date=new Date()){return !x[3+1]||date.getMonth()+1===x[4];}
function weekKey(date=new Date()){let d=new Date(date.getFullYear(),date.getMonth(),date.getDate());d.setDate(d.getDate()-((d.getDay()+6)%7));return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function weekPoints(s,date=new Date()){return data(s).weekly[weekKey(date)]||0;}
function award(s,ok,date=new Date()){const p=data(s);seasonAward(s,ok,date);if(!ok)return; p.points+=10;p.correct++;let w=weekKey(date);p.weekly[w]=(Number.isSafeInteger(p.weekly[w])&&p.weekly[w]>=0?p.weekly[w]:0)+10;if(p.correct%10===0){let pool=skins.filter(x=>available(x,date));let x=pool[Math.floor((p.correct/10-1)%pool.length)];p.fragments[x[0]]++;}}
function redeem(s,id){let p=data(s),x=skins.find(x=>x[0]===id);if(!x||p.skins.includes(id)||!available(x)||p.fragments[id]<x[3])return false;p.fragments[id]-=x[3];p.skins.push(id);return true;}
function exchange(s,from,to){let p=data(s);if(from===to||!skins.some(x=>x[0]===from)||!skins.some(x=>x[0]===to&&available(x))||p.fragments[from]<3||p.fragments[to]!==0||p.skins.includes(to))return false;p.fragments[from]-=3;p.fragments[to]++;return true;}
function skill(p,q){if((q.audioFile||q.audio)&&q.transcript)return 'listening';if(p.module==='reading')return 'reading';if(p.module==='speaking')return 'speaking-proxy';if(p.module==='writing')return 'writing-proxy';if(p.cat===0)return 'vocabulary';return 'grammar';}
function evidence(s,p,q,ok,assisted){if(assisted)return;let d=data(s),k=skill(p,q),l=p.level;if(!levels.includes(l))return;let r=d.skills[k]||(d.skills[k]={}),a=r[l]||(r[l]={});if(!a||typeof a!=='object')a=r[l]={};if(!Array.isArray(a.samples))a.samples=[];const id=p.id+'/'+(q.id||q.prompt);a.samples=a.samples.filter(x=>x&&x.id!==id);a.samples.push({id,point:p.id,ok:Boolean(ok)});a.samples=a.samples.slice(-40);a.total=a.samples.length;a.correct=a.samples.filter(x=>x.ok).length;}
function estimate(s,k){let r=data(s).skills[k]||{};let best=null;for(let l of levels){let a=r[l];if(a?.total>=5&&a.correct/a.total>=.8&&new Set((a.samples||[]).map(x=>x.point||String(x.id).split('/')[0])).size>=3)best=l;}return best;}
function suitable(s,p){let k=p.module==='reading'?'reading':p.module==='listening'?'listening':p.module==='speaking'?'speaking-proxy':p.module==='writing'?'writing-proxy':p.cat===0?'vocabulary':'grammar';let l=estimate(s,k)||s.diagnosis?.recommended||'B1';if(!levels.includes(l))return true;let delta=levels.indexOf(p.level)-levels.indexOf(l);return delta>=-1&&delta<=1;}
function battleOpponent(s){const recent=(s.logs||[]).filter(x=>!x.hint&&typeof x.ok==='boolean').slice(-40);const rate=recent.length>=10?recent.filter(x=>x.ok).length/recent.length:.75;return {rate:Math.max(.45,Math.min(.95,rate)),seconds:Math.max(5,Math.min(18,recent.filter(x=>x.ok&&Number.isFinite(x.seconds)).map(x=>x.seconds).sort((a,b)=>a-b)[Math.floor(recent.filter(x=>x.ok&&Number.isFinite(x.seconds)).length/2)]||12))};}
function opponentTurn(b,rng=Math.random){return score(rng()<b.rate,b.seconds+Math.floor(rng()*5)-2);}
function league(s){return leagues.filter(x=>x[1]<=data(s).points).at(-1);}
// Seven-day local leagues; legacy permanent points remain available for migration.
const WEEK=7*86400000;
function rankRows(s,date=new Date()){const p=data(s),r=p.league28,elapsed=Math.max(0,Math.min(7,(+date-r.start)/86400000));const icons=['🐻','🐰','🦊','🐱','🐶','🐼','🐨','🐯','🐹','🐸','🐧','🦁','🐿️','🦉','🐵','🐙','🦋','🐝','🦄'];return [{id:'self',icon:'🌱',points:r.points},...Array.from({length:r.size-1},(_,i)=>({id:'bot'+i,icon:icons[i],points:Math.floor(elapsed*(45+((i*73+r.seed)%220))/10)*10}))].sort((a,b)=>b.points-a.points||(a.id==='self'?1:b.id==='self'?-1:a.id.localeCompare(b.id)));}
function season(s,date=new Date()){const p=data(s),now=+date;if(!p.league28||!Number.isFinite(p.league28.start)){p.league28={start:now,tier:leagues.indexOf(league(s)),points:0,size:15,seed:37,history:[]};}const r=p.league28;while(now>=r.start+WEEK){const rank=rankRows(s,new Date(r.start+WEEK)).findIndex(x=>x.id==='self')+1;const old=r.tier;r.tier=Math.max(0,Math.min(leagues.length-1,old+(rank===1?2:rank<=4?1:rank>r.size-5?-1:0)));r.history.push({start:r.start,rank,old,tier:r.tier,points:r.points,size:r.size});r.history=r.history.slice(-104);r.start+=WEEK;r.points=0;r.seed=(r.seed+71)%997;r.size=15+r.seed%6;}return r;}
function standings(s,date=new Date()){season(s,date);return rankRows(s,date);}
function seasonAward(s,ok,date=new Date()){const r=season(s,date);if(ok)r.points+=10;return r;}
// Local-only competition; no networking or real player identities.
function ability29(s){const recent=(s.logs||[]).filter(x=>!x.hint&&typeof x.ok==='boolean').slice(-40);return recent.length>=10?Math.round(1000*recent.filter(x=>x.ok).length/recent.length):750;}
function opponents29(s){const a=ability29(s),base=battleOpponent(s);return [-10,-5,5,10].map((d,i)=>{const rating=Math.max(0,Math.min(1000,a+d));return {icon:['🐰','🐱','🐼','🐶'][i],rating,rate:rating/1000,seconds:base.seconds};});}
function start29(s,opponents,limit){if(![10,20,30].includes(limit)||!Array.isArray(opponents)||!opponents.length||opponents.length>3)throw Error('Invalid local battle');return {limit,count:0,right:0,score:0,rating:ability29(s),bots:opponents.map(b=>({...b,right:0,score:0})),last:[]};}
function turn29(s,b,ok,seconds,assisted=false,rng=Math.random){if(b.count>=b.limit||b.finished)return false;b.count++;b.right+=Number(ok);b.score+=score(ok,seconds,assisted);b.last=[Boolean(ok)];for(const bot of b.bots){const hit=rng()<bot.rate;bot.right+=Number(hit);bot.score+=score(hit,bot.seconds+Math.floor(rng()*5)-2);b.last.push(hit);}if(b.count===b.limit){b.finished=true;const cmp=(x,y)=>x.right-y.right||x.score-y.score;b.won=b.bots.every(x=>cmp(b,x)>0);b.tie=!b.won&&b.bots.every(x=>cmp(b,x)>=0);b.reward=b.won?20:0;s.coins=(Number(s.coins)||0)+b.reward;}return true;}
// Alpha 30: local wardrobe stock and spendable XP, independent of lifetime XP.
const clothes30=[['pink','粉紅小裙','普通',80,0,0,'dress','#ec8bb5'],['blue','海藍小裙','普通',90,0,0,'dress','#79bde8'],['bow','蝴蝶結','普通',45,0,0,'bow','#ed7998'],['scarf','暖暖圍巾','普通',60,0,0,'scarf','#64b8a2'],['royal','皇家禮服','珍藏',350,0,0,'dress','#ad84db'],['crown','星光皇冠','珍藏',300,0,0,'crown','#e7bd52'],['xmas','聖誕小裙','節日',120,12,0,'dress','#db535b'],['lunar','新春披肩','節日',120,2,0,'scarf','#dc6450'],['moon','月兔禮服','節日',120,9,0,'dress','#c0a9eb'],['halloween','魔法帽','節日',120,10,0,'crown','#8a71c9'],['snow','雪晶禮服','限量',220,12,1,'dress','#a8e2ef'],['star','星辰皇冠','限量',260,0,1,'crown','#f3bd72']];
function wardrobe30(s){let p=data(s);if(!p.wardrobe30||typeof p.wardrobe30!=='object')p.wardrobe30={};let w=p.wardrobe30;if(!Array.isArray(w.owned))w.owned=[];if(!w.equipped||typeof w.equipped!=='object')w.equipped={};if(!Number.isSafeInteger(w.spent)||w.spent<0)w.spent=0;return w;}
function stock30(s,x){return x[5]?Math.max(0,x[5]-(wardrobe30(s).owned.includes(x[0])?1:0)):null;}
function buy30(s,id,date=new Date()){let x=clothes30.find(x=>x[0]===id),w=wardrobe30(s);if(!x||w.owned.includes(id)||!Number.isFinite(s.coins)||s.coins<x[3]||(x[4]&&date.getMonth()+1!==x[4])||stock30(s,x)===0)return false;s.coins-=x[3];w.owned.push(id);return true;}
function equip30(s,id){let w=wardrobe30(s);if(!w.owned.includes(id)||!s.activeBreed)return false;w.equipped[s.activeBreed]=w.equipped[s.activeBreed]===id?null:id;return true;}
function xpFragment30(s,id,confirmed,date=new Date()){let w=wardrobe30(s),x=skins.find(x=>x[0]===id);if(confirmed!==true||!x||!available(x,date)||!Number.isFinite(s.xp)||s.xp-w.spent<1000)return false;w.spent+=1000;data(s).fragments[id]++;return true;}
// Alpha 31: independent local pet health and calendar-day victory rewards.
const foods31=[['apple','蘋果','🍎',15,12],['banana','香蕉','🍌',15,12],['berry','草莓','🍓',18,15],['bread','營養麵包','🍞',18,18],['milk','優質奶品','🥛',20,18],['meal','優質寵物糧','🥣',20,22]];
const fees31=[0,100,150,250,350,500],milestones31=[[3,5],[7,10],[14,25],[21,40],[30,60],[60,150],[100,300]];
function care31(s,now=Date.now()){let p=data(s);if(!p.care31||typeof p.care31!=='object')p.care31={};let id=s.activeBreed||'default',r=p.care31[id];if(!r||typeof r!=='object')r=p.care31[id]={severity:0,lastCare:now,feeds:0,lastFeed:0};r.severity=Math.min(5,Math.max(0,Math.trunc(Number(r.severity)||0)));if(!Number.isFinite(r.lastCare))r.lastCare=now;return r;}
function recover31(s,now=Date.now()){let r=care31(s,now);if(s.vacation){r.lastCare=now;return r;}let steps=Math.floor(Math.max(0,now-r.lastCare)/21600000);if(steps){r.severity=Math.max(0,r.severity-steps);r.lastCare+=steps*21600000;}return r;}
function feed31(s,id='basic',now=Date.now()){
 let r=recover31(s,now),f=foods31.find(x=>x[0]===id);r.notice345='';
 if(id!=='basic'&&!f)return false;
 if(f&&s.coins<f[3]){r.notice345='金幣不足。';return false;}
 if(s.hunger>=90){r.notice345='已經吃飽了，等肚子餓一點再餵吧。';return false;}
 if(r.severity&&now-r.lastFeed<1800000){r.notice345='腸胃正在休息，請至少等30分鐘再少量餵食。';return false;}
 if(r.severity&&f){r.notice345='腸胃不適期間先用少量基本食物，暫停優質食品。';return false;}
 const label=f?f[1]:'基本食物',amount=f?f[4]:s.food>0?20:8;
 if(now-r.lastFeed>=3600000)r.feeds=0;
 const portion=Math.min(amount,Math.max(0,100-s.hunger),r.severity?8:100);
 // Only repeated substantial feeding with a high starting fullness can cause discomfort.
 const over=s.hunger>=75&&s.hunger+amount>110&&r.feeds>=3&&now-r.lastFeed<3600000;
 if(over&&!s.vacation&&!r.severity){r.notice345='一小時內已多次餵食，先不要再吃'+label+'，休息一下可避免消化不良。';return false;}
 if(f)s.coins-=f[3];if(!f&&s.food>0)s.food--;
 r.feeds++;r.lastFeed=now;r.lastFood345=label;s.hunger=Math.min(100,s.hunger+portion);
 if(!s.vacation&&!r.severity&&r.feeds>=5&&portion>=15&&s.hunger>=95){r.severity=1;r.lastCare=now;r.cause345={food:label,reason:'一小時內至少五次餵食，最後一餐後過飽',at:now};}
 r.notice345='已餵食 '+label+'（飽食度 +'+Math.round(portion)+'）'+(portion<amount?'，已自動減少份量，避免吃太飽。':'。');if(r.severity&&r.cause345?.at===now)r.notice345+=' 腸胃輕微不適：請先休息。';return true;
}
function treat31(s,confirmed,now=Date.now()){let r=recover31(s,now),fee=fees31[r.severity];if(confirmed!==true||!fee||s.coins<fee)return false;s.coins-=fee;r.treatment345={at:now,fee,cause:r.cause345||null};r.severity=0;r.lastCare=now;r.feeds=0;r.lastFeed=0;return true;}
function date31(date){return Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000;}
function streak31(s){let p=data(s);if(!p.streak31||typeof p.streak31!=='object')p.streak31={days:0,last:null,best:0};return p.streak31;}
function victory31(s,b,date=new Date()){let r=streak31(s),d=date31(date);if(!b.finished||b.streakRecorded31)return 0;b.streakRecorded31=true;if(b.won){if(r.last===d)return 0;r.days=r.last===d-1?r.days+1:1;r.last=d;r.best=Math.max(r.best,r.days);let reward=milestones31.find(x=>x[0]===r.days)?.[1]||0;s.coins+=reward;return reward;}return 0;}
// Alpha32: local friends and mastery-based adventure progress.
const friends32=[['rabbit','🐰',3],['cat','🐱',5],['panda','🐼',7],['dog','🐶',9],['bear','🐻',11],['owl','🦉',13]];
function mapProgress32(points,records,mastered){return levels.map(l=>{const pool=points.filter(p=>p.level===l);const n=pool.filter(p=>mastered(records[p.id])).length;return {level:l,total:pool.length,mastered:n};});}
function mapPosition32(rows){const total=rows.reduce((n,r)=>n+r.total,0),mastered=rows.reduce((n,r)=>n+r.mastered,0),ratio=total?Math.min(1,mastered/total):0;const distance=ratio*Math.max(0,rows.length-1),index=Math.floor(distance);return {index,fraction:distance-index,ratio,mastered,total};}
function mapFriends32(s,now=Date.now()){const p=data(s);if(!p.map32||typeof p.map32!=='object')p.map32={friends:[],start:now};const m=p.map32;if(!Number.isFinite(m.start))m.start=now;if(!Array.isArray(m.friends))m.friends=[];m.friends=[...new Set(m.friends)].filter(id=>friends32.some(f=>f[0]===id));return friends32.map(([id,icon,pace],i)=>{const days=Math.max(0,Math.floor((now-m.start)/86400000));const distance=Math.min(8.99,(i+1)*.18+days*pace/100);return {id,icon,added:m.friends.includes(id),index:Math.floor(distance),fraction:distance%1};});}
function toggleFriend32(s,id,now=Date.now()){if(!friends32.some(f=>f[0]===id))return false;mapFriends32(s,now);const m=data(s).map32;m.friends=m.friends.includes(id)?m.friends.filter(x=>x!==id):[...m.friends,id];return true;}
// Alpha33: fixed-cohort, local-only learning race; synthetic activity is never evidence.
const raceDay33=t=>{const d=new Date(t);return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;};
const raceKey33=n=>new Date(n*86400000).toISOString().slice(0,10);
function raceHeight33(s){const skills=['vocabulary','grammar','reading','listening'];const values=skills.map(k=>levels.indexOf(estimate(s,k)));return values.every(x=>x>=0)?Math.min(...values):-1;}
function race33(s,points,mastered,now=Date.now()){
 const p=data(s),today=raceDay33(now),height=raceHeight33(s),count=points.filter(x=>mastered(s.records?.[x.id])).length;
 const deadline=Date.UTC(2027,5,30)/86400000;
 const diagnostic=levels.indexOf(s.diagnosis?.recommended),reference=height>=0?height:diagnostic>=0?diagnostic:mapPosition32(mapProgress32(points,s.records||{},mastered)).index;
 const referenceSource=height>=0?'分項能力估計':diagnostic>=0?'先前程度小測建議':'目前課程位置（非能力定級）';
 const target=points.filter(x=>x.level==='B1+'),done=target.filter(x=>mastered(s.records?.[x.id])).length;
 const total=Math.max(0,Number(s.total)||0);
 if(!p.race33||!Number.isInteger(p.race33.start)||!Array.isArray(p.race33.days))p.race33={start:Math.min(today,deadline),deadline,base:count,baseHeight:height,baseReference:reference,referenceSource,baseB1:done,baseTotal:total,basePool:points.length,goal:Math.max(300,target.length),days:[]};
 const r=p.race33;if(!Number.isFinite(r.startedAt343))r.startedAt343=now;if(!Number.isFinite(r.goal))r.goal=Math.max(300,target.length);if(!Number.isInteger(r.baseReference)){r.baseReference=r.baseHeight>=0?r.baseHeight:reference;r.referenceSource=r.baseHeight>=0?'分項能力估計':referenceSource;}if(!Number.isFinite(r.basePool))r.basePool=points.length;const day=Math.max(r.start,Math.min(today,r.deadline)),elapsed=Math.max(0,day-r.start),duration=Math.max(1,r.deadline-r.start),previous=r.days.find(x=>x.day===day);
 const actual=Number(s.daily?.[raceKey33(day)]?.attempt)||0;
 // Start-day activity excludes answers before enrolment; later days use the saved daily counter.
 if(!Number.isFinite(r.startAttempt))r.startAttempt=actual;
 if(today<=r.deadline){const snapshot={day,count,height,b1:done,attempts:Math.max(0,actual-(day===r.start?r.startAttempt:0))};if(previous)Object.assign(previous,snapshot);else r.days.push(snapshot);}
 const last=r.days.filter(x=>x.day<=day).sort((a,b)=>b.day-a.day)[0]||{count:r.base,height:r.baseHeight,b1:r.baseB1,attempts:0};
 const myGain=last.count-r.base;
 const actualHistory=Array.from({length:Math.min(duration+1,elapsed+1)},(_,i)=>r.start+i).map(d=>({day:d,attempts:r.days.find(x=>x.day===d)?.attempts??Math.max(0,(Number(s.daily?.[raceKey33(d)]?.attempt)||0)-(d===r.start?r.startAttempt:0))}));
 const people=[{id:'me',icon:'🦊',me:true,gain:myGain,height:last.height,b1:last.b1,attempts:actualHistory.at(-1)?.attempts||0,avg:actualHistory.reduce((n,x)=>n+x.attempts,0)/Math.max(1,elapsed+1),history:actualHistory.slice(-14),allHistory:actualHistory}];
 const icons=['🐰','🐱','🐼','🐶','🐻','🦉','🐯','🐨','🐹','🐸','🐧','🦁','🐿️','🐵'];
 const paces=[1.0,.98,.95,.84,.8,.74,.68,.62,.55,.49,.43,.38,.32,.26];
 icons.forEach((icon,i)=>{const pace=paces[i],fraction=today===r.start?Math.min(1,Math.max(0,(now-r.startedAt343)/86400000)):0,f=Math.min(1,(elapsed+fraction)/duration*(i<3?1.08-i*.04:pace)),baseLevel=r.baseReference,goal=Math.max(r.baseB1,r.goal),work=baseLevel<0?Math.max(1,levels.indexOf('B2')+1):Math.max(0,levels.indexOf('B2')-baseLevel),h=elapsed>=duration&&i<3?Math.max(baseLevel,levels.indexOf('B2')):baseLevel<0?-1:Math.min(8,baseLevel+Math.floor(work*f)),b1=Math.min(goal,r.baseB1+Math.floor((goal-r.baseB1)*f));
 const daily=d=>{const planned=(28+pace*52)*(0.85+((d*17+i*13)%31)/100);return Math.max(0,Math.round(planned*(d===r.start?(today===r.start?fraction:Math.min(1,Math.max(0,(new Date(r.startedAt343).setHours(24,0,0,0)-r.startedAt343)/86400000))):1)));};
 const allHistory=Array.from({length:Math.min(duration+1,elapsed+1)},(_,j)=>r.start+j).map(d=>({day:d,attempts:daily(d)})),history=allHistory.slice(-14),sum=allHistory.reduce((n,x)=>n+x.attempts,0);
 people.push({id:'sim'+i,icon,me:false,gain:Math.max(0,Math.round((Math.max(0,r.goal-r.baseB1)+Math.max(0,Math.min(300,r.basePool-r.base)))*f)),height:h,b1,attempts:daily(day),avg:sum/Math.max(1,elapsed+1),history,allHistory});});
 const speed=[...people].sort((a,b)=>b.gain-a.gain||b.attempts-a.attempts||b.height-a.height||a.id.localeCompare(b.id));const heights=[...people].sort((a,b)=>b.height-a.height||b.b1-a.b1||b.gain-a.gain||a.id.localeCompare(b.id));
 return {start:r.start,deadline:r.deadline,day,elapsed,baseHeight:r.baseHeight,baseReference:r.baseReference,referenceSource:r.referenceSource,target:r.goal,published:target.length,finished:today>r.deadline,speed,heights,me:people[0]};
}

// Alpha 34: knowledge stars use the existing review predicate, so they agree with unlocks.
const galaxyNames34=['詞彙星系','語境星系','搭配星系','介詞星系','語法星系','聽力星系','口語星系','閱讀星系','寫作星系'];
function galaxyIndex34(p){const special={listening:5,pronunciation:5,speaking:6,reading:7,writing:8};return Object.hasOwn(special,p.module)?special[p.module]:Number.isInteger(p.cat)&&p.cat>=0&&p.cat<5?p.cat:1;}
function galaxy34(points,records,mastered,long,touched=()=>false){const groups=galaxyNames34.map((name,i)=>({name,i,stars:[],lit:0,long:0,learning:0,total:0}));const seen=new Set();for(const p of points){if(seen.has(p.id))continue;seen.add(p.id);const row=groups[galaxyIndex34(p)],r=records?.[p.id],state=long(r)?'long':mastered(r)?'lit':r||touched(p)?'learning':'locked';row.stars.push({p,state});row.total++;if(state==='long'){row.long++;row.lit++;}else if(state==='lit')row.lit++;else if(state==='learning')row.learning++;}return groups;}
const evolutionThresholds34=[0,10,30,80,150,300];
function evolution34(p,c){const total=c.reduce((a,b)=>a+b,0),previous=Number.isInteger(p.stage)?Math.max(0,Math.min(5,p.stage)):0,qualified=evolutionThresholds34.reduce((best,n,i)=>total>=n&&(i<5||c.every(v=>v>=20))?i:best,0),stage=Math.max(previous,qualified),changed=stage>previous; p.stage=stage;if(changed)p.form=stage;else if(!Number.isInteger(p.form)||p.form<0||p.form>stage)p.form=stage;const next=stage<5?stage+1:null;return {total,stage,form:p.form,changed,next,target:next===null?null:evolutionThresholds34[next],remaining:next===null?0:Math.max(0,evolutionThresholds34[next]-total),dimensionGaps:next===5?c.map(v=>Math.max(0,20-v)):[]};}
function raceInsight34(r,state){const rank=r.speed.findIndex(x=>x.me)+1,leader=r.speed[0],previous=r.speed[rank-2],gap=Math.max(0,leader.gain-r.me.gain),history=Array.isArray(state.ranks34)?state.ranks34.filter(x=>x&&Number.isInteger(x.day)&&Number.isInteger(x.rank)):[];const prior=history.filter(x=>Number.isInteger(x.day)&&x.day<r.day&&Number.isInteger(x.rank)).sort((a,b)=>b.day-a.day)[0];if(!r.finished){state.ranks34=[...history.filter(x=>x.day!==r.day),{day:r.day,rank}].slice(-370);}const previousGap=previous?Math.max(0,previous.gain-r.me.gain):0;
const snapshots=Array.isArray(state.days)?state.days.filter(x=>x&&Number.isInteger(x.day)):[],latest=snapshots.find(x=>x.day===r.day),sample=snapshots.filter(x=>Number.isFinite(x.count)&&x.day<=r.day-7&&x.day>=r.day-30).sort((a,b)=>b.day-a.day)[0];let estimate=null;
if(previous&&r.elapsed>=7&&latest&&Number.isFinite(latest.count)&&sample&&!r.finished){const ownRate=(latest.count-sample.count)/(r.day-sample.day),peerRate=Math.max(0,previous.gain)/r.elapsed;if(ownRate>peerRate){const days=Math.ceil((previousGap+1)/(ownRate-peerRate));if(Number.isFinite(days)&&days>0&&days<=r.deadline-r.day)estimate=days;}}
return {rank,gap,leader,previous,previousGap,change:prior?prior.rank-rank:null,estimate};}

g.WPProgress26={galaxy34,galaxyNames34,evolution34,evolutionThresholds34,raceInsight34,race33,raceKey33,raceHeight33,mapProgress32,mapPosition32,mapFriends32,toggleFriend32,foods31,fees31,milestones31,care31,recover31,feed31,treat31,streak31,victory31,clothes30,wardrobe30,stock30,buy30,equip30,xpFragment30,levels,leagues,skins,norm,chineseMatch,score,data,available,award,redeem,exchange,skill,evidence,estimate,suitable,league,weekKey,weekPoints,battleOpponent,opponentTurn,season,standings,seasonAward,ability29,opponents29,start29,turn29};
})(typeof window==='undefined'?globalThis:window);
if(typeof module!=='undefined')module.exports=globalThis.WPProgress26;
