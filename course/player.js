'use strict';

const course = window.WPCurriculum;
const coursePoints = course.lessons.filter(lesson => lesson.batch !== '001' || window.WPApprovedBatch001.includes(lesson.id)).map(lesson => ({
  ...lesson,
  id: 'course:' + lesson.id,
  unitId: lesson.unitId || lesson.id
}));
const courseUnits = coursePoints.filter(point => point.id === 'course:' + point.unitId);
const coursePointsById = new Map(coursePoints.map(point => [point.id, point]));
let courseLevel = course.levels[0];
let courseModule = "";
let coursePoint = null;
let courseVariant = 0;
const courseDraftLimit = 4000;

function coursePanel() {
  if (coursePoint) {
    const p = coursePoint;
    const unit = coursePointsById.get('course:' + p.unitId);
    const members = coursePoints.filter(point => point.unitId === p.unitId);
    const practiced = new Set(s.logs.filter(log => log.id === p.id).map(log => log.variant));
    return `<section>
      <button data-a="course-list">返回課程目錄</button>
      <h2>${esc(unit.title)}</h2>
      ${members.length > 1 ? `<div class="chips" aria-label="本節知識點">
        ${members.map(point => `<button data-a="course-open" data-v="${esc(point.id)}" aria-pressed="${point.id === p.id}">${esc(point.title)}</button>`).join('')}
      </div><h3>${esc(p.title)}</h3>` : ''}
      <small>${esc(p.level)} · ${esc(course.modules[p.module])} · 已練習 ${practiced.size}/${p.questions.length}</small>${learningSummary(members)}
      <h3>學習目標</h3><p>${esc(p.objective)}</p>
      ${p.definition ? `<p><b>释义</b> ${esc(p.definition)}</p>` : ''}
      <h3>用法</h3><p>${esc(p.notes)}</p>
      ${p.pitfalls ? `<p><b>易错辨析</b> ${esc(p.pitfalls)}</p>` : ''}
      ${p.collocations?.length ? `<p><b>常用搭配</b> ${p.collocations.map(esc).join(' · ')}</p>` : ''}
      ${p.related?.length ? `<div class="chips">${p.related.map(id => coursePointsById.get('course:' + id)).filter(Boolean)
        .map(point => `<button data-a="course-open" data-v="${esc(point.id)}">${esc(point.title)}</button>`).join('')}</div>` : ''}
      ${p.sources?.length ? `<details><summary>参考来源与核查状态</summary><p>${esc(p.levelReason)} · 内容待独立审核</p>
        <ul>${p.sources.map(url => `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(new URL(url).hostname)}</a></li>`).join('')}</ul></details>` : ''}
      <h3>${p.p4Literacy?"閱讀文章":"例子"}</h3><p style="white-space:pre-wrap" lang="en">${esc(p.example)}</p>${p.p4Literacy?'<div class="row"><button data-voice-play="passage">示範朗讀</button><button data-voice-play="passage-slow">慢速朗讀</button><button data-voice-play="stop">停止</button></div><small data-voice-status></small>'+voicePanel():''}
      <h3>口說任務</h3><p>${esc(p.speaking.prompt)}</p>
      <div id="course-recorder">${speakingControls()}</div>${p.p4Literacy?p4OralPractice(p):''}
      <details><summary>口說自評準則</summary><ul>${p.speaking.checks.map(check => `<li>${esc(check)}</li>`).join('')}</ul>${p.speaking.model ? `<p lang="en">${esc(p.speaking.model)}</p><p>回听后逐项自评：未达到 0 分、部分达到 1 分、达到 2 分。自评分仅用于练习反馈。</p>` : ''}</details>
      <h3>寫作任務</h3><p>${esc(p.writing.prompt)}</p>${p.p4Literacy?p4WritingGuide(p)+p4WritingHistory(p):''}
      <label for="course-draft">寫作草稿</label>
      <textarea id="course-draft" rows="4" maxlength="${courseDraftLimit}" class="course-draft" lang="en">${esc(s.courseDrafts[p.id] || '')}</textarea>
      <button data-a="course-save-draft">儲存草稿</button>${p.p4Literacy?'<button data-a="p4-writing-submit">保存本次獨立作文／修改稿</button>':''}
      <details><summary>寫作自評準則與參考答案</summary>${p.p4Literacy&&!s.p4Writing[p.id]?.length?'<p>先保存獨立初稿，才可查看參考答案。</p>':''}${p.batch ? '<p>完成草稿后逐项自评：未达到 0 分、部分达到 1 分、达到 2 分。自评分仅用于练习反馈。</p>' : ''}<ul>${p.writing.checks.map(check => `<li>${esc(check)}</li>`).join('')}</ul><p style="white-space:pre-wrap" lang="en">${p.p4Literacy&&!s.p4Writing[p.id]?.length?'':esc(p.writing.model)}</p></details>
      <button data-a="course-read">標記已讀</button><button class="primary wide" data-a="course-start">${members.length > 1 ? '開始本知識點練習' : '開始本節練習'}</button>
    </section>`;
  }
  const lessons = courseUnits.filter(p => p.level === courseLevel && (!courseModule || p.module === courseModule));
  return `<section>
    <h2>英語課程</h2>${sfcsPanel()}${sfcsGrammarPanel()}${p4ExamPanel()}${p4CorePanel()}${p4LiteracyPanel()}${p4AudioPanel()}<p>教材持續編審 · 目前可試學 ${courseUnits.length} 節</p>
    <div class="chips">${course.levels.map(level => `<button data-a="course-level" data-v="${level}" aria-pressed="${level === courseLevel}">${level}</button>`).join('')}</div>
    <label for="course-module">專項</label>
    <select id="course-module">
      <option value="">全部專項</option>
      ${Object.entries(course.modules).map(([id, label]) => `<option value="${esc(id)}"${id === courseModule ? ' selected' : ''}>${esc(label)}</option>`).join('')}
    </select>
    <p role="status">${lessons.length} 節教材</p>${learningSummary(coursePoints.filter(p=>p.level===courseLevel&&(!courseModule||p.module===courseModule)))}
    ${lessons.map(p => `<div class="entry"><b>${esc(p.title)}</b> <small>${esc(course.modules[p.module])}</small><p>${esc(p.objective)}</p>${learningSummary(coursePoints.filter(x=>x.unitId===p.unitId))}<button data-a="course-open" data-v="${esc(p.id)}">閱讀教材</button></div>`).join('') || '<p>這個級別與專項目前沒有教材。</p>'}
  </section>`;
}

function chooseCourseQuestion() {
  const p = coursePoint;
  const item=p && learningPoint(p);
  const pool=p ? L.eligible(p,item,learningConfig) : [];
  const entry=item?.lane ? L.select(p,item,courseVariant,learningConfig) : pool[courseVariant];
  if (!entry) {
    tab = 'course';
    mode = 'daily';
    current = null;
    result = null;
    msg = '已完成本輪練習。';
    return;
  }
  presentQuestion(p,courseVariant,entry);
}

function normalizeCourseAnswer(text) {
  return text.normalize('NFKC').trim().replace(/[‘’]/g, "'").replace(/\s+/g, ' ').toLowerCase();
}

function p4CorePanel(){
 const points=all().filter(p=>p.p4Core);
 const categories={Vocabulary:'詞彙及搭配',Tenses:'時態及動詞',Prepositions:'介詞', 'Language Use':'語言運用及改錯'};
 return `<details><summary>小四 × CEFR 共用核心（${points.length} 個知識點）</summary><p>通用備考索引，非校方指定考試範圍。與原課程共用學習記錄及拼寫門檻。</p>${learningSummary(points)}${p4VerbTable()}${Object.entries(categories).map(([id,label])=>`<h3>${label}</h3>${points.filter(p=>p.p4Core===id).map(p=>`<div class="entry"><b>${esc(p.title)}</b><small>${esc(p.level)} · ${esc(learningStatus(p))}</small><button data-a="target" data-v="${esc(p.id)}">練習</button></div>`).join('')}`).join('')}</details>`;
}

// Shared reference, not a separate mastery record. Practice routes through the existing grammar points.
function p4VerbTable(){
 const verbs=[['be','was / were','been'],['begin','began','begun'],['break','broke','broken'],['bring','brought','brought'],['buy','bought','bought'],['catch','caught','caught'],['choose','chose','chosen'],['come','came','come'],['do','did','done'],['drink','drank','drunk'],['eat','ate','eaten'],['fall','fell','fallen'],['feel','felt','felt'],['find','found','found'],['forget','forgot','forgotten'],['give','gave','given'],['go','went','gone'],['have','had','had'],['hear','heard','heard'],['know','knew','known'],['make','made','made'],['read','read','read'],['ride','rode','ridden'],['run','ran','run'],['say','said','said'],['see','saw','seen'],['sing','sang','sung'],['swim','swam','swum'],['take','took','taken'],['teach','taught','taught'],['tell','told','told'],['think','thought','thought'],['write','wrote','written']];
 return `<details><summary>不規則動詞表（${verbs.length} 個）</summary><p>原形 → 過去式 → 過去分詞。read 的三種拼法相同，但過去式與過去分詞讀作 /red/。表格僅供複習，不計作掌握。</p><div style="overflow-x:auto"><table style="width:100%;text-align:left"><thead><tr><th>Base</th><th>Past</th><th>Past participle</th></tr></thead><tbody>${verbs.map(v=>`<tr>${v.map(w=>`<td>${esc(w)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="row"><button data-a="target" data-v="g:2">過去式練習</button><button data-a="target" data-v="g:3">過去分詞練習</button></div></details>`;
}

function p4LiteracyPanel(){
 const units=courseUnits.filter(p=>p.p4Literacy);
 return `<section><h3>小四 × CEFR 閱讀、朗讀及寫作</h3><p>原創 A2–B1 練習，非校方試卷。閱讀計分與原學習引擎共用；口說及寫作自評不計為掌握。</p>${learningSummary(units)}${p4RewriteQueue(units)}${units.map(p=>`<div class="entry"><b>${esc(p.title)}</b> <small>${esc(p.level)} · ${esc(p.genre)} · ${esc(learningStatus(p))}</small><button data-a="course-open" data-v="${esc(p.id)}">閱讀及練習</button></div>`).join('')}</section>`;
}
function p4WordCount(text){return (text.match(/[A-Za-z]+(?:['’][A-Za-z]+|-[A-Za-z]+)*/g)||[]).length;}
function p4WritingHistory(p){
 const entries=s.p4Writing[p.id]||[];
 const latest=entries.at(-1);
 return `<p>先獨立寫作並保存，再查看範文及準則，自行修改後再次保存。字數僅供參考，不是自動評分。</p>${latest?p4WritingFeedbackPanel(latest,p):''}${entries.length?`<details><summary>已保存 ${entries.length} 次作文（原稿及修改稿）</summary>${entries.map((r,i)=>`<p><b>${i===0?'初稿':'修改／重寫 '+i} · ${esc(r.time.slice(0,10))} · ${p4WordCount(r.text)} words</b></p><p style="white-space:pre-wrap">${esc(r.text)}</p>`).join('')}</details>`:''}`;
}
function p4SaveWriting(state,id,text,now=new Date().toISOString()){
 if(typeof text!=='string'||!text.trim()||text.length>courseDraftLimit)throw Error('請輸入作文（最多4000字元）');
 if(!coursePointsById.get(id)?.p4Literacy)throw Error('無效寫作任務');
 const entries=state.p4Writing[id]||[];
 if(entries.at(-1)?.text===text)throw Error('本次文字與上一稿相同');
 if(entries.length>=30)throw Error('本任務已保存30稿，請先匯出備份');
 state.p4Writing[id]=[...entries,{time:now,text}];state.courseDrafts[id]=text;
}
function validP4Writing(value){return isRecord(value)&&Object.entries(value).every(([id,rows])=>coursePointsById.get(id)?.p4Literacy&&Array.isArray(rows)&&rows.length<=30&&rows.every(r=>isRecord(r)&&typeof r.text==='string'&&r.text.length<=courseDraftLimit&&typeof r.time==='string'&&Number.isFinite(Date.parse(r.time))));}

// RC27: narrowly scoped deterministic proofreading prompts, not a grammar score.
function p4WritingFeedback(text){
 const rules=[
  ['capital-i',/\bi\b/g,'大寫代詞 I','I 必須大寫。'],
  ['agreement',/\b(?:he|she|it)\s+(?:are|were|have)\b/gi,'主謂一致','檢查第三人稱單數主語與動詞是否一致。'],
  ['agreement-plural',/\b(?:we|they)\s+(?:is|was|has)\b/gi,'主謂一致','檢查複數主語的動詞。'],
  ['modal-base',/\b(?:can|could|should|must|will|would|may|might)\s+(?:goes|went|gone|eats|ate|eaten|does|did|done|has|had|is|are|was|were)\b/gi,'情態動詞','情態動詞後通常接動詞原形。'],
  ['did-base',/\b(?:did not|didn['’]t)\s+(?:went|ate|saw|bought|took|made|wrote|came|gave)\b/gi,'一般過去時','did not 後用動詞原形。'],
  ['article',/\b(?:an university|an uniform|a hour|a honest)\b/gi,'冠詞','按下一詞的讀音選擇 a 或 an。'],
  ['double-word',/\b([A-Za-z]+)\s+\1\b/gi,'重複用詞','檢查是否無意重複；部分重複可能是合理的。'],
  ['have-participle',/\b(?:have|has)\s+(?:went|ate|saw|wrote|took|gave|broke|chose|drove|swam)\b/gi,'現在完成時','have / has 後檢查過去分詞。'],
  ['to-base',/\b(?:decided|wanted|planned|hoped|agreed)\s+to\s+(?:went|ate|saw|wrote|took|gave|bought|did)\b/gi,'不定式','to 後使用動詞原形。'],
  ['enjoy-ing',/\b(?:enjoy|enjoys|enjoyed)\s+to\s+(?:read|play|swim|walk|draw|dance|sing)\b/gi,'動名詞','enjoy 後通常使用 -ing 形式。'],
  ['plural-noun',/\b(?:two|three|four|five|six|seven|eight|nine|ten|many|several)\s+(?:child|person|book|pencil|box|story|friend)\b/gi,'名詞複數','檢查名詞是否需要複數形式；也可能是複合修飾語。'],
  ['comparative',/\b(?:more better|more easier|more taller|most best)\b/gi,'比較級／最高級','避免重複使用比較級或最高級標記。'],
  ['preposition-interest',/\b(?:am|is|are|was|were)\s+interested\s+(?:on|at)\b/gi,'介詞搭配','interested in 是常用搭配。']
 ];
 const found=[];
 for(const [id,pattern,label,advice] of rules){for(const m of text.matchAll(pattern)){found.push({id,label,advice,excerpt:m[0],index:m.index});if(found.length>=30)return found.sort((a,b)=>a.index-b.index);}}
 return found.sort((a,b)=>a.index-b.index);
}
function p4RewriteDue(entries){const latest=entries?.at(-1);return latest?Date.parse(latest.time)+2*86400000:null;}
const P4_WRITING_LINKS={agreement:"g:9","agreement-plural":"g:9","modal-base":"g:10","did-base":"g:2",article:"g:7"};
function p4WritingFeedbackPanel(latest,p){const flags=p4WritingFeedback(latest.text),due=p4RewriteDue([latest]);return `<section><h4>本機寫作檢查（提示，非評分）</h4><p>${flags.length?'請自行判斷並修改以下可能問題。':'未發現本工具可識別的模式；不代表全文正確。'}</p>${flags.map(f=>`<p><b>${esc(f.label)}</b>：<q>${esc(f.excerpt)}</q> · ${esc(f.advice)}</p>`).join('')}${[...new Set(flags.map(f=>P4_WRITING_LINKS[f.id]).filter(Boolean))].map(id=>`<button data-a="target" data-v="${esc(id)}">專項練習：${esc(all().find(p=>p.id===id)?.title||id)}</button>`).join('')}${p4StructurePanel(p,latest.text)}<p>另需人工檢查內容、段落、時態一致及語意。</p><p>建議跨日重寫：${esc(new Date(due).toLocaleDateString())}（${Date.now()>=due?'已到期':'未到期'}）。不計作 FSRS 掌握。</p></section>`;}
function p4RewriteQueue(units){const due=units.filter(p=>{const t=p4RewriteDue(s.p4Writing[p.id]);return t!==null&&t<=Date.now()});return `<p>到期作文重寫：${due.length} 篇</p>${due.map(p=>`<button data-a="course-open" data-v="${esc(p.id)}">重寫：${esc(p.title)}</button>`).join('')}`;}
const P4_ORAL_TASKS={
 'p4-reading-library-notice':['When and where does the club meet?','Why must pupils return books before 3 p.m.?','Would you join the club? Give a reason.'],
 'p4-reading-lost-lunchbox':['Where did Ella look first?','Why did the caretaker move the box?','What would you do if you lost your lunchbox?'],
 'p4-reading-healthy-habits':['What should you do before leaving home?','How does preparing your bag help?','Which habit would you try, and why?'],
 'p4-reading-pen-friend':['What is Ruby planning with her class?','Why are the books not being sold?','Tell me about a book you enjoyed and explain why.'],
 'p4-reading-park-project':['Why did the pupils change their plan?','How did the narrator’s feelings change?','What can children do to protect a park?']
};
function p4OralPractice(p){const qs=P4_ORAL_TASKS[p.id.replace(/^course:/,'')]||[];return `<details><summary>朗讀及師生問答練習（${qs.length} 題）</summary><p>先朗讀文章，注意句尾、停頓及重音，再逐題錄音回答。可用上方錄音工具回聽。每題用完整句子，觀點題加理由。先自行回答，再展開每題的作答提示；不作自動評分。</p><details><summary>朗讀及回答方法</summary><ol><li>按逗號與句號分組，先慢速後正常速度。</li><li>找出問句的疑問詞，先回答核心資訊。</li><li>用完整句子補充原因或文章證據；觀點題可用 I think … because …。</li><li>回聽錄音，檢查漏讀、停頓及是否答非所問。</li></ol></details>${qs.map((q,i)=>`<p><b>Question ${i+1}</b> ${esc(q)} <button data-voice-play="oral" data-voice-index="${i}">聽問題</button></p><details><summary>作答提示</summary><p>${esc(p4OralCue(p,i))}</p></details>`).join('')}<p>自評：是否讀清楚、自然停頓、答中問題、給出理由。此功能不會自動評估發音。</p></details>`;}

// Assessment is deliberately separate from vocabulary/FSRS mastery.
var p4AudioSession;
function p4AudioPanel(){const A=WPP4Audio, x=p4AudioSession; if(!x)return `<section><h3>小四 × CEFR 聽力</h3><p>原創練習；先聽後答，不顯示原文。使用裝置英文語音，並非真人錄音。</p>${A.units.map(u=>`<div class="entry"><b>${esc(u.title)}</b><button data-a="p4-audio-start" data-v="${u.id}">開始</button></div>`).join('')}<details><summary>選用：默書輔助（優先紙筆）</summary><p>默書不列入每日必做任務。用紙及藍色原子筆手寫，家長核對；以下播放不要求輸入答案，不作自動評分。</p>${A.dict.map(u=>`<h4>${esc(u.title)}</h4>${u.items.map((_,i)=>`<button data-a="p4-paper-play" data-v="${u.id}:${i}">播放第 ${i+1} 句</button>`).join('')}<details><summary>家長核對原文</summary><ol>${u.items.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></details><button data-a="p4-audio-start" data-v="${u.id}">選用電子默書及評分</button>`).join('')}<button data-a="p4-paper-stop">停止播放</button><p>歷史電子默書估分：${A.combined(s.p4Audio)===null?'尚未完成兩項':A.combined(s.p4Audio)+'/100'}（非校方評分）</p></details><p>已完成 ${s.p4Audio.filter(r=>A.units.some(u=>u.id===r.id)).length} 次聽力練習。</p></section>`;
const u=A.get(x.id),qs=A.questions(u);if(x.preview)return `<section><h3>已見默書：預習</h3><p>先閱讀下列句子，準備好後隱藏原文並開始默書。</p><ol>${u.items.map(t=>`<li>${esc(t)}</li>`).join('')}</ol><button data-a="p4-audio-ready">隱藏原文，開始默書</button><button data-a="p4-audio-exit">返回</button></section>`;return `<section><h3>${esc(u.title)}</h3><button data-a="p4-audio-exit">返回聽力目錄</button>${x.result?`<p>整句／整題正確 ${x.result.marks.filter(Boolean).length}/${qs.length}</p>${u.items?`<p>逐詞練習估分：${A.dictScore(x.result).score}/${A.dictScore(x.result).max}（不扣標點及大小寫）</p>${A.dictScore(x.result).details.map((d,i)=>`<p>第 ${i+1} 句：${d.errors} 處詞語差異。${d.edits.map(e=>esc(e.type==='missing'?'漏寫 '+e.expected:e.type==='extra'?'多寫 '+e.actual:e.actual+' → '+e.expected)).join('；')}</p>`).join('')}`:''}<p>${esc(u.text||u.items.join(' '))}</p>${qs.map((q,i)=>`<p>${esc(q[0])} · ${x.result.marks[i]?'✓':'✗'} · 你的答案：${esc(x.result.answers[i])} · 參考：${esc(q[1][0])}</p>`).join('')}`:`<p>先播放，再獨立輸入；提交後才顯示答案。${u.items?'每句可單獨播放。':''}</p>${u.text?'<button data-a="p4-audio-play" data-v="0">播放全文</button>':''}${qs.map((q,i)=>`<div><label for="p4audio-${i}">${esc(q[0])}</label>${u.items?`<button data-a="p4-audio-play" data-v="${i}">聽句子</button>`:''}<input id="p4audio-${i}" data-p4-audio-input="${i}" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="500" value="${esc(x.answers[i]||'')}"></div>`).join('')}<button data-a="p4-audio-submit">提交答案</button>`}<small data-voice-status>${esc(WPVoice.status())}</small>${voicePanel()}</section>`;}

// RC30: genre-specific planning and descriptive checks, not a writing score.
const P4_GENRE_GUIDES={
 Notice:{steps:['標題：活動名稱','日期、時間及地點','參加條件或規則','檢查對象及資訊是否清楚'],minParagraphs:null},
 Story:{steps:['第一段：時間、地點、人物及問題','第二段：事件發展與感受','第三段：解決問題的經過','第四段：結果與反思'],minParagraphs:4,words:[120,140]},
 'Information text':{steps:['主題句：交代給朋友的建議','First：第一個建議及原因','Next：第二個建議及原因','Finally：第三個建議及原因'],minParagraphs:1},
 Letter:{steps:['稱呼及回應來信','回答對方的問題','提供原因或例子','提出一個問題及結尾'],minParagraphs:null},
 Recount:{steps:['第一段：背景及原定計劃','第二段：意外及感受','第三段：如何應對及結果','第四段：反思或收穫'],minParagraphs:4,words:[120,140]}
};
function p4WritingGuide(p){const g=P4_GENRE_GUIDES[p.genre];if(!g)return '';return `<details><summary>寫作前：${esc(p.genre)} 結構與提綱</summary><p>先在紙上寫關鍵詞，不抄範文。每一項用自己的內容完成。</p><ol>${g.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${g.words?`<p>本任務目標：${g.words.join('–')} words；以題目要求為準。</p>`:''}</details>`;}
function p4Structure(p,text){const g=P4_GENRE_GUIDES[p?.genre]||{};const words=p4WordCount(text);const paragraphs=text.trim()?text.trim().split(/\n\s*\n/).length:0;const connectors=[...new Set((text.match(/\b(?:first|next|finally|however|although|because|therefore|instead|afterwards|then)\b/gi)||[]).map(x=>x.toLowerCase()))];return {words,paragraphs,connectors,wordTarget:g.words||null,paragraphTarget:g.minParagraphs||null};}
function p4StructurePanel(p,text){const a=p4Structure(p,text);return `<p>字數：${a.words}${a.wordTarget?'（任務目標 '+a.wordTarget.join('–')+'）':''}；以空行分隔的段落：${a.paragraphs}${a.paragraphTarget?'（任務提綱 '+a.paragraphTarget+'）':''}。</p><p>檢出的常見連接詞：${esc(a.connectors.join(', ')||'未檢出')}。請自行確認段落、銜接及內容是否合適；數量不代表寫作質素。</p>`;}

function p4OralCue(p,i){const cues={
 'p4-reading-library-notice':['找時間和地點；用 The club meets …。','用 because 解釋規則背後的原因。','先說 Yes, I would 或 No, I wouldn’t，再加理由。'],
 'p4-reading-lost-lunchbox':['找主角第一個行動；用 She first …。','用 because 連接行動和原因。','用 If I lost my lunchbox, I would …。'],
 'p4-reading-healthy-habits':['用 You should … 提出建議。','說明準備書包與早上時間的關係。','用 I would try … because …。'],
 'p4-reading-pen-friend':['用 Ruby’s class is planning …。','從信中找出活動目的，用 because 回答。','先說書名，再以具體情節解釋喜歡的原因。'],
 'p4-reading-park-project':['用 The plan changed because …。','用 At first …, but later … 比較前後感受。','用 Children can …，再解釋這個行動如何有幫助。']};return cues[p.id.replace(/^course:/,'')]?.[i]||'用完整句子回答，再提供理由或文章證據。';}

// Mock papers are separate from learning and mastery; no hints during an attempt.
var p4ExamSession;
function p4ExamPanel(){const A=WPP4Exam,x=p4ExamSession,last=s.p4Exams.at(-1),paper=A.get(x?.id||A.ID),labels={Vocabulary:'詞彙',Tenses:'時態',Prepositions:'介詞','Language Use':'語言運用',Reading:'閱讀',Speaking:'口語',Writing:'寫作',Listening:'聽力'};if(!x)return `<section><h3>小四模擬試卷及備考</h3><p>原創練習卷，非校方試卷。Paper 1 60分 + Paper 2 40分；建議45分鐘（非校方規定）。默書以手寫為主，不列入必做計劃。</p>${s.p4ExamDraft?`<p>有未完成試卷；倒數在離開頁面後仍繼續。</p><button data-a="p4-exam-resume">繼續試卷</button><button data-a="p4-exam-discard">放棄試卷</button>`:A.papers.map(p=>`<button data-a="p4-exam-start" data-v="${p.id}">試卷 ${p.id.slice(-3)} · ${s.p4Exams.some(r=>r.id===p.id)?'重做（非新測評）':'首次測試'}</button>`).join('')}${last?`<p>最近成績：${last.total}/100（${s.p4Exams.filter(r=>r.id===last.id).length>1?'重做紀錄，不等同獨立提分':'首次測試'}）</p>`:'<p>尚未建立模擬試卷基線。</p>'}<h4>每日備考設定</h4><label>考試日期 <input id="p4-date" type="date" value="${esc(s.p4ExamPrefs.date)}"></label><label>每日分鐘 <input id="p4-minutes" type="number" min="20" max="90" value="${s.p4ExamPrefs.minutes}"></label><button data-a="p4-exam-prefs">儲存設定</button>${s.p4ExamPrefs.date?`<p>距考試 ${Math.max(0,Math.ceil((Date.parse(s.p4ExamPrefs.date+'T00:00:00')-new Date().setHours(0,0,0,0))/86400000))} 天</p>`:''}<h4>建議每日${s.p4ExamPrefs.minutes}分鐘（按最近筆試弱項分配）</h4><p>口語、寫作、聽力尚無獨立測評分數，保留基本訓練時間。</p>${A.plan(last,s.p4ExamPrefs.minutes).map(t=>`<div class="entry"><b>${labels[t.category]}</b><span>${t.minutes} 分鐘</span></div>`).join('')}<h4>今日建議專項（最多6項）</h4>${A.queue(last,all().filter(p=>p.p4Core||A.weak(last).some(w=>w.id===p.id)),s.records,Date.now(),Math.max(2,Math.min(6,Math.floor(s.p4ExamPrefs.minutes/5)))).map(w=>{const p=all().find(p=>p.id===w.id);return `<div class="entry"><span>${esc(p.title)} · ${w.reason==='mock'?'試卷錯題':'到期複習'}</span><button data-a="target" data-v="${esc(p.id)}">開始</button></div>`;}).join('')||'<p>暫無到期或已映射錯題。</p>'}<h4>首次測試成績（不同試卷，難度未等值）</h4>${A.firstAttempts(s.p4Exams).map(r=>`<div class="entry"><span>${esc(r.id)} · ${esc(r.time.slice(0,10))}</span><meter min="0" max="100" value="${r.total}"></meter><b>${r.total}/100</b></div>`).join('')||'<p>尚無首次測試。</p>'}<h4>最近試卷錯題對應專項</h4>${A.weak(last).map(w=>{const p=all().find(p=>p.id===w.id);return p?`<div class="entry"><span>${esc(p.title)} · ${w.count}題待核對</span><button data-a="target" data-v="${esc(p.id)}">專項練習</button></div>`:'';}).join('')||'<p>尚無可關聯錯題。</p>'}<p>未映射題目與合理異答需人工核對；不直接扣減掌握度。</p><details><summary>歷次模擬成績</summary>${s.p4Exams.map((r,i)=>`<p>${i+1}. ${esc(r.id)} · ${esc(r.time.slice(0,10))} · ${A.firstAttempts(s.p4Exams).includes(r)?'首次':'重做'} · ${r.total}/100（${r.p1}/60 + ${r.p2}/40）</p>`).join('')||'尚無記錄'}</details></section>`;const field=(q,i)=>`<div style="margin:.8rem 0"><label for="p4exam-${i}">${i+1}. ${esc(q.prompt)}</label><input id="p4exam-${i}" data-p4-exam-input="${i}" maxlength="500" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(x.answers[i])}" ${x.result?'readonly':''}>${x.result?`<p>${x.result.marks[i]?'✓':'待核對 ✗'} · 參考：${esc(q.answers.join(' / '))}</p>`:''}</div>`;return `<section><h3>小四模擬試卷 ${paper.id.slice(-3)}</h3><button data-a="p4-exam-exit">返回備考目錄</button>${x.result?`<h4>練習估分：${x.result.total}/100</h4><p>Paper 1 ${x.result.p1}/60 · Paper 2 ${x.result.p2}/40 · 用時 ${Math.round(x.result.elapsed/60)} 分鐘</p>${Object.entries(x.result.categories).map(([k,v])=>`<p>${labels[k]}：${v.correct}/${v.total}</p>`).join('')}<p>開放答案採有限答案匹配，合理異答請家長核對；不計入CEFR掌握度。</p>`:`<p>獨立作答，不提供提示。45分鐘倒數；可留空。離開或重開後可繼續，時間不暫停。剩餘 <strong id="p4-exam-clock">${Math.ceil(A.remaining(x)/60000)} 分鐘</strong></p>`}<h4>Paper 1 · General English（60分）</h4>${paper.paper1.map(field).join('')}<h4>Paper 2 · Comprehension（40分）</h4>${paper.passages.map((p,i)=>`<h4>${esc(p.title)}</h4><p>${esc(p.text)}</p>${p.questions.map((q,j)=>field(q,20+i*5+j)).join('')}`).join('')}${x.result?'':'<button data-a="p4-exam-submit" class="primary wide">提交試卷</button>'}</section>`;}

// School index is a view of existing bank IDs; it does not create a second progress store.
function sfcsRows(unit){const key=typeof unit==='number'?'t1u'+unit:String(unit);return (window.WPSFCS?.rows||[]).filter(row=>'t'+(row.schoolTerm||1)+'u'+row.unit===key);}
function sfcsHas(p){return (window.WPSFCS?.rows||[]).some(row=>row.id===p.id);}
function sfcsPanel(){
 const byId=new Map(all().map(p=>[p.id,p]));
 return `<section><h3>SFCS P4 校本詞彙及短語</h3><p>依據 2023–2024 教材。上學期 Unit 1–2 已考，安排間隔複習；下學期由 Unit 2 開始。2026–2027 正式考核範圍待學校確認。</p>${[3,4,'t2u2','t2u3','t2u4','t2u5'].map(unit=>{
 const rows=sfcsRows(unit), points=rows.map(row=>byId.get(row.id)).filter(Boolean);
 const independent=points.filter(p=>(learningPoint(p)?.dimensions['independent-date']?.length||0)>0).length;
 const next=points.filter(p=>Number.isFinite(rec(p)?.due)&&rec(p).due<=Date.now()).sort((a,b)=>rec(a).due-rec(b).due)[0]||points.find(p=>!['已掌握','長期掌握'].includes(learningStatus(p)));
 const writing=unit==='t2u5'?'主題：昔日與今日生活、遊戲及展覽；作文要求待核實。':unit==='t2u3'?'作文：旅遊書信及行程安排。':unit==='t2u4'?'作文：個人經歷及健康生活。':unit==='t2u2'?'作文：個人經歷，包含讀過的故事情節。':unit===3?'作文：個人經歷，數量詞、形容詞比較級／最高級、連接詞及過去式，至少120詞。':'作文：故事，人物性格及感受、對話、形容詞比較級／最高級及連接詞，至少120詞。';
 return `<details><summary>${String(unit).startsWith('t2u')?'下學期 Unit '+String(unit).slice(3):'上學期 Unit '+unit} · ${rows.length} 項 · ${unit===4?'教材 Read and spell':unit==='t2u2'?'Read and spell + Read（家庭必默）':'暫定詞彙練習'}</summary><p>${unit==='t2u3'||unit==='t2u4'||unit==='t2u5'?'依現有正文及詞彙練習整理，未取得完整 Study Notes。':unit==='t2u2'?'已核對下學期 Unit 2 第二份 PDF 第6頁（印刷頁25），含 Read and spell 及 Read。':unit===4?'已核對教材第19頁，重複詞只計一次。':'現有教材第3、6、8、10、11、15、18頁詞彙練習；未取得完整 Study Notes，不視為完整必默表。'}</p><p>${esc(writing)}</p>${learningSummary(points)}${next?`<button class="primary" data-a="target" data-v="${esc(next.id)}">建議下一項：${esc(next.title)}</button>`:''}<p>曾獨立拼寫 ${independent}/${points.length}（不同於長期掌握）</p><div class="row"><button data-a="sfcs-print" data-v="${unit}">下載手寫默書練習</button><button data-a="sfcs-key" data-v="${unit}">下載答案表</button></div>${rows.map(row=>{const p=byId.get(row.id);return p?`<div class="entry"><div><b>${esc(row.term)}</b><small>${esc(row.meaning)} · ${esc(p.level)} · ${esc(learningStatus(p))}</small></div><button data-a="target" data-v="${esc(p.id)}">專項練習</button></div>`:''}).join('')}</details>`;
 }).join('')}<p>其他單元清單尚待逐頁核對；電子默書仍為可選，單詞及完整短語的獨立拼寫證據是掌握要求。</p></section>`;
}
function sfcsSheet(unit,answerKey=false){
 const rows=sfcsRows(unit);if(!rows.length)return '';
 return `<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><title>SFCS P4 ${String(unit).startsWith('t2u')?'Term 2 Unit '+String(unit).slice(3):'Term 1 Unit '+unit}</title><style>@page{size:A4;margin:15mm}body{font:15px system-ui,sans-serif;color:#111;max-width:850px;margin:auto;padding:12px}table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #ccc;padding:8px;text-align:left}tr{break-inside:avoid}@media print{button{display:none}}</style><h1>WordPet · SFCS P4 ${String(unit).startsWith('t2u')?'Term 2 Unit '+String(unit).slice(3):'Term 1 Unit '+unit}</h1><p>${unit===4?'教材 Read and spell':unit==='t2u2'?'Read and spell + Read（家庭必默）':'暫定詞彙練習，未核實完整必默清單'} · ${answerKey?'答案表':'手寫練習'}</p><p>姓名：________________　日期：________________</p><button onclick="window.print()">列印 / Save as PDF</button><table><thead><tr><th>序號</th><th>中文提示</th><th>${answerKey?'英文答案':'英文默寫'}</th></tr></thead><tbody>${rows.map((row,i)=>`<tr><td>${i+1}</td><td>${esc(row.meaning)}</td><td>${answerKey?esc(row.term):'________________________________'}</td></tr>`).join('')}</tbody></table><p>手寫結果供家庭複習，不自動計入 WordPet 獨立拼寫證據。</p></html>`;
}

function sfcsGrammarPanel(){
 const by=new Map(all().map(p=>[p.id,p])); const rows=window.WPSFCS?.grammar||[];
 return `<section><h3>SFCS P4 校本語法及獨立填空</h3><p>原創練習；按教材語法重點整理。並非正式考試範圍。</p>${['t1u3','t1u4','t2u2','t2u5'].map(unit=>{const list=rows.filter(r=>r.units.includes(unit)&&by.has(r.id));return `<details><summary>第 ${unit[1]} 學期 Unit ${unit[3]} · ${list.length} 項</summary>${learningSummary(list.map(r=>by.get(r.id)))}${list.map(r=>`<div class="entry"><div><b>${esc(r.title)}</b><small>${esc(r.notes)} · ${esc(learningStatus(by.get(r.id)))}</small></div><button data-a="target" data-v="${esc(r.id)}">專項練習</button></div>`).join('')}</details>`;}).join('')}</section>`;
}
