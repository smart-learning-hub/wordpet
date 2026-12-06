/* Device speech synthesis, with explicit voice selection and no embedded API keys. */
(function(g){
'use strict';
const KEY='wordpet-voice-v1', DEFAULT={accent:'en-GB',rate:1,uri:'',allowRemote:false,strict:true};
function clean(x={}){x=x||{};return {accent:['en-GB','en-US'].includes(x.accent)?x.accent:DEFAULT.accent,rate:[.75,.9,1,1.1].includes(Number(x.rate))?Number(x.rate):1,uri:typeof x.uri==='string'?x.uri:'',allowRemote:x.allowRemote===true,strict:x.strict!==false};}
function available(voices,p){return Array.from(voices||[]).filter(v=>/^en(?:[-_]|$)/i.test(v.lang||'')&&(p.allowRemote||v.localService===true));}
function rank(v,p){let lang=(v.lang||'').replace('_','-').toLowerCase(),label=[v.name,v.voiceURI].join(' ');return (lang===p.accent.toLowerCase()?1000:0)+(/premium|高音質|高音质/i.test(label)?100:/enhanced|natural|neural|優化|优化/i.test(label)?70:0)+(/serena|jamie|daniel|kate|oliver/i.test(label)?20:0)+(/rocko|eloquence|novelty/i.test(label)?-100:0)+(v.localService?10:0)+(v.default?1:0);}
function choose(voices,p){p=clean(p);const pool=available(voices,p);return pool.find(v=>v.voiceURI===p.uri)||(p.uri&&p.strict?null:pool.sort((a,b)=>rank(b,p)-rank(a,p))[0]||null);}
let prefs=DEFAULT;try{prefs=clean(JSON.parse(g.localStorage.getItem(KEY)||'null'));}catch{};
const synth=g.speechSynthesis;let active=null,scope=null,lastStatus='';
function updateStatus(text){lastStatus=text;g.document?.querySelectorAll('[data-voice-status]').forEach(el=>el.textContent=text);}
function settings(){return {...prefs};}
function set(p){prefs=clean({...prefs,...p});try{g.localStorage.setItem(KEY,JSON.stringify(prefs));}catch{}return settings();}
function voices(){return available(synth?.getVoices()||[],prefs).sort((a,b)=>rank(b,prefs)-rank(a,prefs));}
function stop(){active=null;synth?.cancel();}
function setScope(next){if(scope!==next){stop();scope=next;}}
function play(text,rate,onComplete){if(!synth||!g.SpeechSynthesisUtterance){updateStatus('此瀏覽器不支援系統語音。');return false;}if(typeof text!=='string'||!text.trim()){updateStatus('沒有可播放的英文內容。');return false;}
const voice=choose(synth.getVoices(),prefs);if(!voice){updateStatus(prefs.uri?'已選語音目前不可用；請重新載入語音或手動改選，不會自動換聲。':'未找到可用的英文語音。請先下載裝置英文語音，或啟用網絡語音。');return false;}
stop();const u=new g.SpeechSynthesisUtterance(text);u.voice=voice;u.lang=voice.lang;u.rate=rate??prefs.rate;u.pitch=1;active=u;
const label=voice.name+' · '+voice.lang+(voice.localService?' · 裝置語音':' · 可能需網絡');
u.onstart=()=>{if(active===u)updateStatus('播放中：'+label);};u.onend=()=>{if(active===u){active=null;updateStatus('播放完成：'+label);if(typeof onComplete==='function')onComplete();}};u.onerror=e=>{if(active===u){active=null;updateStatus('播放失敗：'+(e.error||'未知錯誤')+'。可更換語音再試。');}};
try{updateStatus('準備播放：'+label);synth.speak(u);return true;}catch{active=null;updateStatus('無法播放，請更換語音。');return false;}}
function status(){return lastStatus;}
const api={clean,available,choose,settings,set,voices,stop,setScope,play,status,rank};g.WPVoice=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
