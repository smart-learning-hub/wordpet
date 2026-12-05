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
      <h3>例子</h3><p lang="en">${esc(p.example)}</p>
      <h3>口說任務</h3><p>${esc(p.speaking.prompt)}</p>
      <div id="course-recorder">${speakingControls()}</div>
      <details><summary>口說自評準則</summary><ul>${p.speaking.checks.map(check => `<li>${esc(check)}</li>`).join('')}</ul>${p.speaking.model ? `<p lang="en">${esc(p.speaking.model)}</p><p>回听后逐项自评：未达到 0 分、部分达到 1 分、达到 2 分。自评分仅用于练习反馈。</p>` : ''}</details>
      <h3>寫作任務</h3><p>${esc(p.writing.prompt)}</p>
      <label for="course-draft">寫作草稿</label>
      <textarea id="course-draft" rows="4" maxlength="${courseDraftLimit}" class="course-draft" lang="en">${esc(s.courseDrafts[p.id] || '')}</textarea>
      <button data-a="course-save-draft">儲存草稿</button>
      <details><summary>寫作自評準則與參考答案</summary>${p.batch ? '<p>完成草稿后逐项自评：未达到 0 分、部分达到 1 分、达到 2 分。自评分仅用于练习反馈。</p>' : ''}<ul>${p.writing.checks.map(check => `<li>${esc(check)}</li>`).join('')}</ul><p lang="en">${esc(p.writing.model)}</p></details>
      <button data-a="course-read">標記已讀</button><button class="primary wide" data-a="course-start">${members.length > 1 ? '開始本知識點練習' : '開始本節練習'}</button>
    </section>`;
  }
  const lessons = courseUnits.filter(p => p.level === courseLevel && (!courseModule || p.module === courseModule));
  return `<section>
    <h2>英語課程</h2><p>教材持續編審 · 目前可試學 ${courseUnits.length} 節</p>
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
