'use strict';

const L = window.WPLearning;
const learningConfig = {...L.defaults,...window.WPLearningConfig};
const learningData = () => s.learning?.version===2 ? s.learning : L.setup(s, all());
const learningPoint = p => Object.hasOwn(learningData().points,p.id) ? learningData().points[p.id] : undefined;
const learningStatus = p => L.status(p, learningPoint(p), rec(p), learningConfig);
const spell = () => current?.entry?.d === 'spelling';

function presentQuestion(p, offset = 0, entry = L.select(p, learningPoint(p), offset, learningConfig, Boolean(due(p)))) {
  result = null;
  hint = false;
  learnShown = false;
  if (!entry || (entry.d==='spelling' && !L.eligible(p,learningPoint(p),learningConfig).some(e=>e.key===entry.key))) {
    current = null;
    return;
  }
  const q=entry.d==='spelling' ? {...entry.q,prompt:'用鍵盤拼寫目標詞',sentence:'',audio:null,audioFile:null} : entry.q;
  current={p,q,i:entry.i,entry,opts:shuffle(q.options)};
  if (['teach','deferred'].includes(learningPoint(p)?.lane)) learnShown=true;
}

function spellingForm() {
  const {p,q,entry}=current;
  const stage=learningPoint(p)?.stage||0;
  const m=L.metadata(p,entry.q);
  const slots=L.pattern(q.answer,stage,learningConfig);
  current.hintCount=slots.filter(x=>x.fixed).length;
  // At the independent stage, school targets use full text: no letter slots, word boundaries or answer length.
  if(typeof sfcsHas==='function'&&sfcsHas(p)&&stage>=learningConfig.hints.length-1){
    current.hintCount=0;
    return `<div class="spelling-clues"><p><b>${esc(m.pos)}</b> · 獨立拼寫（無提示字母或格數）</p><p>${esc(m.zh)} · <span lang="en">${esc(m.en)}</span></p><p lang="en">${esc(m.sentence)}</p><form id="sfcsfullspell" class="row"><input id="sfcsfullanswer" aria-label="完整英文單詞或短語" lang="en" autocapitalize="none" autocomplete="off" spellcheck="false" maxlength="120" required ${result?'disabled':''} value="${result?esc(result.v):''}">${result?'':'<button class="primary" type="submit">確認</button><button type="button" data-a="spell-skip">暫時跳過</button><button type="button" data-a="spell-ambiguous">答案有歧義</button>'}</form></div>`;
  }
  return `<div class="spelling-clues">
    <p><b>${esc(m.pos)}</b> · ${L.letters(q.answer).length} 個字母 · ${current.hintCount} 個提示</p>
    <p>${esc(m.zh)} · <span lang="en">${esc(m.en)}</span></p><p lang="en">${esc(m.sentence)}</p>
    <form id="spellingform"><div class="letter-slots" aria-label="拼寫輸入">
    ${slots.map(({char,letter,fixed}, i)=>letter
      ? `<input type="text" data-letter="${i}" aria-label="字母 ${i+1}${fixed?'（提示）':''}" lang="en"
         inputmode="text" autocapitalize="none" autocomplete="off" spellcheck="false"
         value="${esc(fixed?char:(result?.v?.[i]||''))}" ${fixed?'readonly tabindex="-1"':''} ${result?'disabled':''}>`
      : `<span data-separator="${i}">${char===' '?'&nbsp;':esc(char)}</span>`).join('')}
    </div><small id="spelling-input-status" role="status"></small>${result?'': '<div class="row"><button class="primary" type="submit">確認拼寫</button><button type="button" data-a="spell-skip">暫時跳過</button><button type="button" data-a="spell-ambiguous">答案有歧義</button></div>'}</form>
    ${result?'':`<details><summary>輸入其他合理答案</summary><form id="spellalternative" class="row">
      <label for="alternate-spelling">完整拼法</label><input id="alternate-spelling" lang="en" required maxlength="100"
        autocapitalize="none" autocomplete="off" spellcheck="false">
      <button type="submit">檢查其他答案</button>
    </form></details>`}</div>`;
}

function bindSpelling() {
  const full=$('sfcsfullspell');
  if(full){if(!result)full.onsubmit=e=>{e.preventDefault();const value=$('sfcsfullanswer').value.trim();if(value)answer(value)};return;}
  const form=$('spellingform');
  if (!form) return;
  if (result) {
    document.querySelector('.questionpane button[data-a="next"]')?.focus({preventScroll:true});
    return;
  }
  const alternate=$('spellalternative');
  alternate.onsubmit=e=>{
    e.preventDefault();
    const value=$('alternate-spelling').value.trim();
    if(!value)return;
    if(L.classifySpelling(current.p,current.entry.q,value)==='unlisted')finishSpellingWithoutScore('ambiguous',value);
    else answer(value);
  };
  const editable=[...form.querySelectorAll('input:not([readonly])')];
  const focus = i=>{editable[i]?.focus();editable[i]?.select()};
  form.addEventListener('focusin', e=>{if(editable.includes(e.target))e.target.select()});
  function distribute(field,text) {
    const index=editable.indexOf(field);
    if(index<0)return;
    const value=L.letters(text);
    field.value=value.shift()||'';
    let next=index+1;
    value.forEach(c=>{if(editable[next])editable[next++].value=c});
    if(field.value)focus(next);
  }
  form.addEventListener('input', e=>{
    if(e.isComposing)return;
    $('spelling-input-status').textContent='';
    distribute(e.target,e.target.value);
  });
  form.addEventListener('compositionend', e=>{distribute(e.target,e.target.value)});
  form.addEventListener('paste', e=>{
    if(!editable.includes(e.target))return;
    e.preventDefault();
    const text=e.clipboardData?.getData('text')||'';
    const chars=L.letters(text);
    const fields=[...form.querySelectorAll('[data-letter]')];
    const status=$('spelling-input-status');
    status.textContent='';
    if(chars.length!==fields.length){
      if(chars.length>editable.length-editable.indexOf(e.target)){
        status.textContent='這個拼法與字母格數不同，可用「輸入其他合理答案」。';
        return;
      }
      distribute(e.target,text);
      return;
    }
    if(fields.some((field,i)=>field.readOnly&&field.value!==chars[i])){
      status.textContent='這個拼法與固定提示不同，可用「輸入其他合理答案」。';
      return;
    }
    fields.forEach((field,i)=>{if(!field.readOnly)field.value=chars[i]});
    form.querySelector('button[type="submit"]')?.focus();
  });
  form.addEventListener('keydown', e=>{
    const i=editable.indexOf(e.target);
    if(i>=0 && e.key==='Backspace' && !e.target.value && i>0){
      e.preventDefault();editable[i-1].value='';focus(i-1);
    }
    if(i>=0 && ['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();focus(i+(e.key==='ArrowLeft'?-1:1));
    }
  });
  form.onsubmit=e=>{
    e.preventDefault();
    const missing=editable.findIndex(field=>!field.value);
    if(missing>=0){focus(missing);return}
    const response=[...form.querySelector('.letter-slots').children].map(field=>field.value ?? (field.textContent.trim()||' ')).join('');
    answer(response);
  };
}

function finishSpellingWithoutScore(kind,value='') {
  const {p,entry,q,i,hintCount}=current;
  const item=L.mark(learningData(),p,entry,kind);
  s.logs.push({time:new Date().toISOString(),id:p.id,title:p.title,cat:p.cat,level:p.level,variant:i,
    mode,question:q.prompt,answer:value,correct:q.answer,dimension:'spelling',hintLetters:hintCount,
    spellingStage:item.stage,outcome:kind,assisted:hintCount>0,remediation:item.reason});
  if(kind==='ambiguous')s.flags.push({id:p.id,variant:i,time:new Date().toISOString(),reason:kind,answer:value});
  if(kind==='synonym'){s.xp+=10;s.training[p.cat]+=10;P26.award(s,true);battleRecord26(true,true)}
  result={neutral:true,ok:kind==='synonym',v:value,reward:kind==='synonym'?10:0};
  save();
  render();
}

function registerAttempt(p, q, i, v, ok, old) {
  const entry=current.entry || {q,i,key:String(q.id??i),d:L.questions(p).find(e=>e.i===i)?.d||'practice'};
  const hints=current.hintCount||0;
  const stage=learningPoint(p)?.stage||0;
  const guided=learningPoint(p)?.lane==='guided';
  if (old&&!learningPoint(p))L.point(learningData(),p.id).history='partial';
  const assisted=guided||hint||hints>0||entry.d==='spelling'&&stage<learningConfig.hints.length-1;
  const item=L.mark(learningData(),p,entry,ok?'correct':'wrong',{
    hints,assisted,due:!old||old.due<=Date.now(),priorDate:old?.fsrsLast||old?.last
  }, learningConfig);
  return {dimension:entry.d,hintLetters:hints,assisted,spellingStage:entry.d==='spelling'?stage:null,nextSpellingStage:entry.d==='spelling'?item.stage:null,
    outcome:ok?(assisted?'assisted':'correct'):entry.d==='spelling'?'spelling-error':'knowledge-error',
    guided,remediation:item.reason,score:item.score};
}

function acknowledgeRemediation(p) {
  L.startRemediation(learningData(),p,Date.now(),learningConfig);
  presentQuestion(p);
}

const senseNotes = {
  influence:'affect 通常作動詞，表示影響；effect 通常作名詞，表示效果或結果。effect 也可作動詞表示促成，affect 也有專業名詞用法。',
  'give advice':'advice 是不可數名詞（some advice / a piece of advice）；advise 是動詞（advise someone to do something）。',
  cause:'cause 作動詞是「導致」，後面接結果；the cause of 則引出待解釋的事情。',
  condition:'in good condition 說的是狀況；on one condition 引出必須先滿足的條件。',
  return:'return to a place 指回到某處；return something to someone 指把物品交還。',
  address:'an address 是地址；address a problem 中 address 是動詞，意思是著手處理。'
};

function learningLesson(p) {
  const topic=typeof grammarTopic31==='function' && grammarTopic31(p);
  const grammar=(window.WP_GRAMMAR31||[]).find(x=>x.id===topic);
  const example=L.questions(p).find(e=>e.d==='context'&&e.q.sentence)?.q.sentence;
  const wordDetails=p.questions.map(q=>L.metadata(p,q)).find(Boolean);
  return `<h3>判斷方法</h3><p>${esc(p.notes||senseNotes[p.title]||wordDetails?.en||'先找句中的關鍵線索，再比較不同答案的意思及用法。')}</p>
  ${p.example||example||wordDetails?.sentence?`<p lang="en">${esc(p.example||example||wordDetails.sentence)}</p>`:''}
  ${p.title==='refuse'?'<p><b>易錯辨析</b> refuse to do something 表示不肯做某事；reject a proposal 表示不採納提案。兩者都可接某些名詞，如 offer，須按語境判斷，不可一概判錯。</p>':''}
  ${p.title==='protect'?'<p><b>易錯辨析</b> protect 是動詞；protection 是名詞。Helmet straps protect your head. A helmet gives your head protection.</p>':''}
  ${p.pitfalls?`<p><b>易錯辨析</b> ${esc(p.pitfalls)}</p>`:''}
  ${grammar?grammar.lessons.map(row=>`<p><b>${esc(row[0])}</b> ${esc(row[1])}<br>${esc(row[2])}</p>`).join(''):''}`;
}

function memorySnapshot(record, now=Date.now()) {
  const last=record?.fsrsLast || record?.last;
  if(!Number.isFinite(last)||!last||!Number.isFinite(record?.stability)||record.stability<=0) return null;
  const retention=E.retrievability(record.stability,Math.max(0,(now-last)/E.DAY));
  return {stability:record.stability,retention,state:retention>=learningConfig.retention?'穩定':'需要複習'};
}

function spellingCounts(item) {
  const unknown=!item||item.history==='partial';
  return {
    stage:unknown&&!item?.assisted&&!item?.independent&&!item?.spellingErrors?'未知':item.stage,
    assisted:unknown&&!item?.assisted?'未知':item.assisted,
    independent:unknown&&!item?.independent?'未知':item.independent,
    errors:unknown&&!item?.spellingErrors?'未知':item.spellingErrors
  };
}

function learningSummary(points) {
  const unique=[...new Map(points.map(p=>[p.id,p])).values()];
  const total=unique.length;
  const states=unique.map(learningStatus);
  const mastered=unique.filter(p=>E.mastered(rec(p))).length;
  const long=unique.filter(p=>E.long(rec(p))).length;
  const dates=unique.map(p=>rec(p)?.due).filter(Number.isFinite);
  const fading=unique.filter(p=>memorySnapshot(rec(p))?.state==='需要複習').length;
  const read=unique.filter(p=>learningData().read[p.id]).length;
  const practiced=unique.filter(p=>{
    const item=learningPoint(p);
    return item && L.eligible(p,item).filter(e=>e.d!=='spelling').every(e=>item.tried.includes(e.key));
  }).length;
  const scores=unique.map(p=>learningPoint(p)?.score).filter(Number.isFinite);
  return `<div class="learning-progress"><progress max="${total||1}" value="${mastered}" aria-label="知識點掌握度"></progress>
    <small>亮星 ${mastered}/${total}（${total?Math.round(100*mastered/total):0}%） · 長期掌握 ${long}/${total}（${total?Math.round(100*long/total):0}%） · 已讀 ${read}/${total} · 完成練習 ${practiced}/${total} · 薄弱 ${states.filter(x=>x==='薄弱').length} · 未學 ${states.filter(x=>x==='未學習').length}</small>
    <small>${total===1?states[0]+' · ':''}需要記憶複習 ${fading} · 專項測試 ${scores.length?Math.round(100*scores.reduce((a,b)=>a+b,0)/scores.length)+'%':'—'} · 下次複習 ${dates.length?esc(new Date(Math.min(...dates)).toLocaleString()):'—'}</small></div>`;
}

const remediationLabels={
  lesson:'閱讀專項教材',guided:'完成基礎練習',test:'完成專項測試',deferred:'題型不足，暫停評分'
};

function remediationHistory(points) {
  return points.flatMap(point=>(learningPoint(point)?.remediationHistory||[]).map(event=>({point,event})))
    .sort((a,b)=>b.event.time-a.event.time);
}

function learningRecords(points) {
  return `<details><summary>多維學習與專項記錄</summary>${points.filter(p=>learningPoint(p)||rec(p)).map(p=>{
    const item=learningPoint(p);
    const memory=memorySnapshot(rec(p));
    const counters=spellingCounts(item);
    const dimensions=item?Object.entries(item.dimensions).map(([d,items])=>esc(L.labels[d])+': '+items.length).join(' · '):'未知';
    return `<div class="entry"><b>${esc(p.title)}</b><small>${esc(learningStatus(p))} · ${dimensions}</small><small>當前記憶：${memory?memory.state+' · '+Math.round(memory.retention*100)+'%':'未知'}</small>
      ${L.word(p)?`<small>拼寫：${L.unlocked(p,item,learningConfig)?'前置已通過':'未解鎖'} · 階段 ${counters.stage} · 輔助 ${counters.assisted} · 獨立 ${counters.independent} · 錯誤 ${counters.errors} · 獨立拼寫日期 ${item?.dimensions['independent-date']?.length??'未知'}</small>`:''}
      ${item?.reason?`<small>專項原因：${esc(item.reason)}</small>`:''}
      ${Number.isFinite(item?.score)?`<small>最近專項測試 ${Math.round(item.score*100)}%</small>`:''}
      ${item?.remediationHistory?.length?`<details><summary>專項歷程（${item.remediationHistory.length}）</summary>
        <ul>${[...item.remediationHistory].reverse().map(event=>`<li>${esc(new Date(event.time).toLocaleString())} ·
          ${esc(remediationLabels[event.event])}${Number.isFinite(event.score)?' · '+Math.round(event.score*100)+'%':''}</li>`).join('')}</ul></details>`:''}</div>`;
  }).join('')}</details>`;
}

function learningReport(points,logs) {
  const unknown='未知';
  return [
    ['多維掌握',[['ID','程度','多維題型證據','拼寫解鎖','階段','輔助拼寫','獨立拼寫','拼寫錯誤','專項原因','教材完成時間','專項分數','記憶穩定度（天）','目前預估保留率','目前記憶狀態'],
      ...points.map(p=>{
        const i=learningPoint(p), memory=memorySnapshot(rec(p)), counters=spellingCounts(i);
        return [p.id,learningStatus(p),i?Object.entries(i.dimensions).map(([d,v])=>`${L.labels[d]}:${v.length}`).join(' · '):unknown,
          L.word(p)?(L.unlocked(p,i,learningConfig)?'是':'否'):'—',counters.stage,counters.assisted,counters.independent,counters.errors,
          i?.reason||'—',learningData().read[p.id]?new Date(learningData().read[p.id]).toISOString():unknown,
          Number.isFinite(i?.score)?i.score:'—',memory?.stability??unknown,memory?Math.round(memory.retention*100)+'%':unknown,memory?.state??unknown];
      })]],
    ['專項歷程',[['時間','ID','知識點','事件','原因','題型','答對數','分數','通過'],
      ...remediationHistory(points).map(({point,event})=>[
        new Date(event.time).toISOString(),point.id,point.title,remediationLabels[event.event],event.reason||'—',
        event.variants?.join(' / ')||'—',event.correct??'—',
        Number.isFinite(event.score)?Math.round(event.score*100)+'%':'—',
        typeof event.passed==='boolean'?(event.passed?'是':'否'):'—'
      ])]],
    ['測試與提示',[['時間','ID','維度','提示字母','輔助','拼寫階段','結果類型','專項原因','專項分數'],
      ...logs.map(l=>[l.time,l.id,L.labels[l.dimension]||l.dimension||unknown,l.hintLetters??unknown,l.assisted??unknown,
        l.spellingStage??unknown,l.outcome??unknown,l.remediation||'—',l.score??'—'])]]
  ];
}
