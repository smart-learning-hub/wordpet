'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
(async()=>{
const app=fs.readFileSync('app.js','utf8');
const extract=(start,end)=>app.slice(app.indexOf(start),app.indexOf(end,app.indexOf(start)));
let fail=false, writes=0,renders=0,raw=null;
const ctx={loadFailed:false,lastStored:null,storageConflict:false,s:{food:20,coins:30},storage:true,msg:'',KEY:'wordpet-pwa-v2',snapshotPet(){},render(){renders++},localStorage:{getItem(){return raw},setItem(k,v){if(fail)throw Error('quota');writes++;raw=v;assert.equal(JSON.parse(v).coins,30)}}};
vm.createContext(ctx);vm.runInContext(extract('function writeSnapshot(){','function customWord('),ctx);
assert.equal(ctx.safeUpdateSave(),true);assert.equal(writes,1);
fail=true;assert.equal(ctx.safeUpdateSave(),false);assert.equal(ctx.storage,false);assert.equal(renders,1);
ctx.loadFailed=true;fail=false;assert.equal(ctx.safeUpdateSave(),false);assert.equal(writes,1);
assert(app.includes("download('wordpet-recovery-'+day()+'.json',raw)"));
assert(app.includes('if(!safeUpdateSave())return;reloadAfterUpdate=true;'));
const buf=Uint8Array.from([0,1,2,3,4,5,6,7,8,9]);
const swctx={self:{addEventListener(){}},Response,URL,fetch(){throw Error('unexpected fetch')},caches:{open:async()=>({match:async()=>new Response(buf)})}};
vm.createContext(swctx);vm.runInContext(fs.readFileSync('sw.js','utf8'),swctx);
for(const [range,status,content,expected] of [['bytes=2-5',206,'bytes 2-5/10',[2,3,4,5]],['bytes=7-',206,'bytes 7-9/10',[7,8,9]],['bytes=-3',206,'bytes 7-9/10',[7,8,9]],['bytes=-20',206,'bytes 0-9/10',[0,1,2,3,4,5,6,7,8,9]],['bytes=8-99',206,'bytes 8-9/10',[8,9]],['bytes=10-',416,'bytes */10',[]],['bytes=-0',416,'bytes */10',[]],['bytes=9-3',416,'bytes */10',[]],['bytes=-',416,'bytes */10',[]]]){
const r=await swctx.cachedAsset(new Request('https://example.test/a.mp3',{headers:{Range:range}}),new URL('https://example.test/a.mp3'));
assert.equal(r.status,status,range);assert.equal(r.headers.get('Content-Range'),content,range);assert.deepEqual([...new Uint8Array(await r.arrayBuffer())],expected,range);
}
console.log('RC47: save failure blocks update, raw recovery path present; 9 cached audio range cases passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
