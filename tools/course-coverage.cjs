'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
require('../course/curriculum.js');
require('../course/specialisms.js');
require('../course/batch-001.js');
const {levels, modules, lessons} = WPCurriculum;
const pointsById = new Map(lessons.map(point => [point.id, point]));
const unitId = point => point.unitId || point.id;
const units = lessons.filter(point => unitId(point) === point.id);
const legacy = {window: {}};
vm.runInNewContext(fs.readFileSync(path.join(root, 'bank.js'), 'utf8'), legacy);
const bank = legacy.window.WORDPET_BANK;
const reviews = JSON.parse(fs.readFileSync(path.join(root, 'course/reviews.json'), 'utf8'));
const fingerprints = new Map();
const reviewedIds = new Set();
const hash = data => createHash('sha256').update(data).digest('hex');
const worker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const workerAssets = vm.runInNewContext(worker + '\nASSETS;', {
  self: {addEventListener() {}}
});
const cachedPaths = new Set(workerAssets);
assert.equal(cachedPaths.size, workerAssets.length, 'Duplicate entries in the offline manifest');
for (const url of cachedPaths) {
  assert.match(url, /^\.\/[a-zA-Z0-9_.\/-]+(?:\?v=[a-zA-Z0-9.-]+)?$/, 'Invalid offline URL: ' + url);
  assert(fs.statSync(path.join(root, url.split('?')[0])).isFile(), 'Missing cached asset: ' + url);
}
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const [, url] of html.matchAll(/<script src="([^"]+)"/g)) {
  assert(cachedPaths.has('./' + url), 'Page script missing from the offline manifest: ' + url);
}
const clips = new Map();
const prompts = new Set();
const legacyPrompts = new Set(bank.flatMap(point => point.questions.map(q => [q.sentence || '', q.prompt, q.transcript || ''].join(' ').normalize('NFKC').toLowerCase().replace(/[\s\p{P}]+/gu, ''))));
const ids = new Set(bank.map(point => point.id));
const totals = {points: 0, questions: 0, reviewedPoints: 0, reviewedQuestions: 0, reviewedLessons: 0};
const pointReviewFields = ['cefr', 'grammar', 'meaning', 'taskDiversity'];
const questionReviewFields = ['grammar', 'meaning', 'answer', 'explanation'];
const skills = ['listening', 'reading', 'writing'];
const normalizeChoice = value => value.normalize('NFKC').trim().toLowerCase()
  .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ');
const normalizePrompt = value => value.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]+/gu, '');
const text = value => typeof value === 'string' && value.trim().length > 0;
const reviewed = point => reviewedIds.has(point.id);
assert(reviews && typeof reviews === 'object' && !Array.isArray(reviews));
for (const id of Object.keys(reviews)) assert(pointsById.has(id), 'Unknown reviewed knowledge point: ' + id);

assert.deepEqual(levels, ['A1', 'A2', 'A2+', 'B1', 'B1+', 'B2', 'C1', 'C2']);
assert.equal(Object.keys(modules).length, 15);

for (const point of lessons) {
  assert.match(point.id, /^[a-z0-9-]+$/);
  assert(!ids.has('course:' + point.id), point.id);
  ids.add('course:' + point.id);
  assert(levels.includes(point.level) && Object.hasOwn(modules, point.module), point.id);
  const unit = pointsById.get(unitId(point));
  assert(unit && unitId(unit) === unit.id && unit.level === point.level && unit.module === point.module,
    'Invalid lesson assignment: ' + point.id);
  assert(Number.isInteger(point.cat) && point.cat >= 0 && point.cat <= 4, point.id);
  assert([point.title, point.objective, point.notes, point.example].every(text), point.id);
  for (const task of [point.speaking, point.writing]) {
    assert(text(task?.prompt) && task.checks?.length >= 2 && task.checks.every(text), point.id);
  }
  assert(text(point.writing.model), point.id);
  assert(point.questions.length >= 5, point.id);
  if (point.batch) {
    assert(['A1', 'A2', 'A2+', 'B1', 'B1+', 'B2'].includes(point.level), point.id);
    assert([point.definition, point.pitfalls, point.levelReason, point.speaking.model].every(text), point.id);
    assert(point.sources.length && point.sources.every(url => new URL(url).protocol === 'https:'), point.id);
    assert(point.collocations.length && point.collocations.every(text), point.id);
    assert(point.related.every(id => id !== point.id && pointsById.has(id)), point.id);
  }
  const questionIds = new Set();
  const tasks = new Set();
  const audio = new Map();
  for (const q of point.questions) {
    assert([q.id, q.task, q.prompt, q.answer, q.explanation].every(text), point.id);
    const prompt = normalizePrompt([q.sentence || '', q.prompt, q.transcript || ''].join(' '));
    const task = normalizePrompt(q.task);
    const questionKey = point.id + '/' + q.id;
    assert(prompt && !prompts.has(prompt), 'Duplicate or empty question: ' + questionKey);
    assert(!questionIds.has(q.id), 'Duplicate question ID: ' + questionKey);
    if (point.batch) assert(!legacyPrompts.has(prompt), 'Matches legacy question: ' + questionKey);
    assert(task && !tasks.has(task), 'Duplicate or empty task: ' + questionKey);
    prompts.add(prompt);
    questionIds.add(q.id);
    tasks.add(task);
    assert(skills.includes(q.skill), q.id);
    assert(Array.isArray(q.options) && q.options.every(text), q.id);
    assert.equal(new Set(q.options.map(normalizeChoice)).size, q.options.length, 'Equivalent options: ' + questionKey);
    assert(!q.options.length || q.options.length >= 2 && q.options.includes(q.answer), q.id);
    if (q.skill === 'listening') {
      assert.match(q.audioFile, /^course\/[a-z0-9-]+\.mp3$/);
      assert(text(q.transcript) && cachedPaths.has('./' + q.audioFile), q.id);
      if (clips.has(q.audioFile)) assert.equal(clips.get(q.audioFile), q.transcript, 'Conflicting audio transcripts: ' + q.audioFile);
      clips.set(q.audioFile, q.transcript);
      if (!audio.has(q.audioFile)) {
        const bytes = fs.readFileSync(path.join(root, q.audioFile));
        assert(bytes.length > 0, q.id);
        audio.set(q.audioFile, hash(bytes));
      }
    }
  }
  const fingerprint = hash(JSON.stringify({point, audio: [...audio]}));
  fingerprints.set(point.id, fingerprint);
  const review = reviews[point.id];
  if (review?.fingerprint === fingerprint) {
    assert(text(review.reviewer) && /^\d{4}-\d\d-\d\d$/.test(review.date), 'Missing reviewer/date: ' + point.id);
    assert(pointReviewFields.every(key => text(review.point?.[key])), 'Incomplete lesson review: ' + point.id);
    if (point.batch) {
      assert(['levelEvidence', 'externalSources', 'courseAlignment'].every(key => text(review.point[key])),
        'Missing external or alignment evidence: ' + point.id);
    }
    assert.equal(Object.keys(review.questions || {}).length, point.questions.length, 'Review question count: ' + point.id);
    for (const q of point.questions) {
      const item = review.questions[q.id];
      assert(questionReviewFields.every(key => text(item?.[key])), 'Incomplete question review: ' + point.id + '/' + q.id);
      if (point.batch) {
        assert(['distractors', 'duplicates', 'level'].every(key => text(item[key])),
          'Missing per-question evidence: ' + point.id + '/' + q.id);
      }
      if (q.audioFile) assert(text(item.audio), 'Missing listening audio review: ' + point.id + '/' + q.id);
    }
    reviewedIds.add(point.id);
  }
  totals.points++;
  totals.questions += point.questions.length;
  if (reviewed(point)) {
    totals.reviewedPoints++;
    totals.reviewedQuestions += point.questions.length;
  }
}

for (const url of cachedPaths) {
  if (url.endsWith('.mp3')) assert(clips.has(url.slice(2)), 'Unreferenced cached audio: ' + url);
}

const approvalScope = {window: {}};
vm.runInNewContext(fs.readFileSync(path.join(root, 'course/approved-001.js'), 'utf8'), approvalScope);
assert.deepEqual(Array.from(approvalScope.window.WPApprovedBatch001).sort(),
  lessons.filter(p => p.batch === '001' && reviewed(p)).map(p => p.id).sort(),
  'The release approval list must exactly match fingerprint-verified Batch 001 reviews');

const unreviewedUnits = new Set(lessons.filter(point => !reviewed(point)).map(unitId));
const reviewedUnit = unit => !unreviewedUnits.has(unit.id);
totals.reviewedLessons = units.filter(reviewedUnit).length;
const matrix = Object.entries(modules).map(([id, label]) => {
  const cells = levels.map(level => {
    const matched = units.filter(point => point.module === id && point.level === level);
    return matched.length + ' / ' + matched.filter(reviewedUnit).length;
  });
  return '| ' + [label, ...cells].join(' | ') + ' |';
});
const rows = lessons.map(point => '| ' + [
  point.id, unitId(point), point.level, modules[point.module], point.questions.length,
  point.questions.filter(q => q.skill === 'listening').length,
  point.questions.filter(q => q.skill === 'reading').length,
  point.questions.filter(q => q.skill === 'writing').length,
  Number(Boolean(point.speaking?.prompt)), Number(Boolean(point.writing?.prompt)),
  reviewed(point) ? '已複核' : Object.hasOwn(reviews, point.id) ? '內容已變更，待複核' : '待複核'
].join(' | ') + ' |');
const skillRows = levels.map(level => {
  const points = lessons.filter(point => point.level === level);
  const questions = points.flatMap(point => point.questions);
  return '| ' + [
    level, ...skills.map(skill => questions.filter(question => question.skill === skill).length),
    points.filter(point => point.speaking?.prompt).length,
    points.filter(point => point.writing?.prompt).length
  ].join(' | ') + ' |';
});
const occupied = new Set(units.map(unit => unit.module + '/' + unit.level)).size;
const totalCells = Object.keys(modules).length * levels.length;
const report = [
  '# WordPet 3.2 內容覆蓋矩陣', '',
  '由 `node tools/course-coverage.cjs --write` 從課程資料產生。每個矩陣格顯示已編教材數 / 已逐項複核教材數。一節教材可包含多個知識點。全部知識點皆完成複核後才計入已複核教材。', '',
  '| 專項 | ' + levels.join(' | ') + ' |',
  '| --- | ' + levels.map(() => '---:').join(' | ') + ' |',
  ...matrix, '',
  `目前有 ${occupied} / ${totalCells} 個級別／專項組合已有教材，${totalCells - occupied} 個組合仍待編寫。`, '',
  '| 級別 | 聽力計分題 | 閱讀計分題 | 書面計分題 | 口說自評 | 開放寫作自評 |',
  '| --- | ---: | ---: | ---: | ---: | ---: |',
  ...skillRows, '',
  '| 知識點 ID | 教材 ID | 暫定級別 | 專項 | 計分題 | 聽力 | 閱讀 | 書面 | 口說自評 | 開放寫作自評 | 審查 |',
  '| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |',
  ...rows, '',
  '每個知識點另有一項口說任務和一項開放寫作任務，依準則自評。自評任務未計入計分題數。', '',
  '| 項目 | 累計已編 | 已複核 | 最低門檻 | 已編數量缺口 | 已複核數量缺口 |',
  '| --- | ---: | ---: | ---: | ---: | ---: |',
  `| 獨立知識點 | ${totals.points} | ${totals.reviewedPoints} | 8,000 | ${Math.max(0, 8000 - totals.points)} | ${Math.max(0, 8000 - totals.reviewedPoints)} |`,
  `| 計分練習題 | ${totals.questions} | ${totals.reviewedQuestions} | 40,000 | ${Math.max(0, 40000 - totals.questions)} | ${Math.max(0, 40000 - totals.reviewedQuestions)} |`,
  `| 系統教材 | ${units.length} | ${totals.reviewedLessons} | 600 | ${Math.max(0, 600 - units.length)} | ${Math.max(0, 600 - totals.reviewedLessons)} |`, '',
  `3.1 舊題庫有 ${bank.length} 個知識點和 ${bank.reduce((sum, point) => sum + point.questions.length, 0)} 道題目。舊題庫待分項映射、去重和複核，現階段不列入上表。`, '',
  '複核欄位包括 CEFR、語法、詞義、答案、解析及題型實質差異。結構檢查可識別重複 ID、完全相同的題面或作答任務標籤，語言正確性與近似重複需要逐項編審。矩陣的零值表示該組合暫無教材，完整知識點清單及逐項缺口仍待編製。', ''
].join('\n');

if (process.argv.includes('--review-hashes')) process.stdout.write(JSON.stringify(Object.fromEntries(fingerprints), null, 2) + '\n');
else if (process.argv.includes('--write')) fs.writeFileSync(path.join(root, 'course/COVERAGE.md'), report);
else if (process.argv.includes('--check')) assert.equal(fs.readFileSync(path.join(root, 'course/COVERAGE.md'), 'utf8'), report);
else process.stdout.write(report);

if (process.argv.includes('--release')) {
  assert(totals.reviewedPoints >= 8000 && totals.reviewedQuestions >= 40000 && totals.reviewedLessons >= 600,
    'WordPet 3.2 minimum reviewed content thresholds are unmet');
  for (const level of levels) assert(lessons.some(p => p.level === level && reviewed(p)), 'Missing level: ' + level);
  for (const module of Object.keys(modules)) assert(lessons.some(p => p.module === module && reviewed(p)), 'Missing module: ' + module);
}


if (process.argv.includes('--batch-001-release')) {
  const ledger = JSON.parse(fs.readFileSync(path.join(root, 'course/batches/001.json'), 'utf8'));
  const approved = lessons.filter(p => p.batch === '001' && reviewed(p));
  for (const [field, target] of Object.entries({level: ledger.targetByLevel, module: ledger.targetByModule})) {
    for (const [id, expected] of Object.entries(target)) {
      const count = approved.filter(p => p[field] === id).reduce((n, p) => n + p.questions.length, 0);
      assert.equal(count, expected, 'Batch 001 approved ' + field + ' quota is unmet: ' + id);
    }
  }
}
