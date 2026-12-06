'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const app=fs.readFileSync('app.js','utf8');const source=app.slice(app.indexOf('function writeSnapshot(){'),app.indexOf('function customWord('));
let raw=null,writes=0;const localStorage={getItem(){return raw},setItem(k,v){raw=v;writes++}};
function tab(lastStored,coins){const ctx={lastStored,storageConflict:false,loadFailed:false,storage:true,s:{coins},KEY:'wordpet-pwa-v2',msg:'',localStorage,snapshotPet(){},render(){}};vm.createContext(ctx);vm.runInContext(source,ctx);return ctx;}
const a=tab(null,1),b=tab(null,2);assert(a.save());assert(!b.save());assert(b.storageConflict);assert.equal(JSON.parse(raw).coins,1);assert(!b.safeUpdateSave());assert.equal(writes,1);const c=tab(raw,3);assert(c.save());assert(!a.save());assert.equal(JSON.parse(raw).coins,3);assert.equal(writes,2);assert.equal(a.s.coins,1);assert.throws(()=>a.writeSnapshot(),/其他視窗/);assert.equal(JSON.parse(raw).coins,3);assert(app.includes('lastStored=v;'));assert(app.includes('writeSnapshot();\n}catch(error)'));console.log('RC48: sequential concurrent-tab saves and explicit restore conflict protection passed.');
