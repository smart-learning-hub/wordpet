# WordPet 3.3.0 候选版

基线是 GitHub `smart-learning-hub/wordpet` 的 `main` 提交 `9334b06c26ee0fe910d14997c420ccbc363ce635`（3.2.1）。检查时 GitHub 只有 main，没有开放的 PR。工作区另有 3.2 开发分支、3.2.1 发布分支、批次 001 分支及历史预览和补丁。本分支从批次 001 接续，保留现有课程文件、音频、审核索引及未完成内容。500 题扩充已暂停。

## 既有问题及改动

旧程序按累计尝试次数对题数取余，课程和学习卡各自另选题；因此词义、例句理解和拼写没有统一门槛。FSRS 阶段同时被用来显示掌握，没有分记录提示与拼写表现。薄弱入口只能按旧错题筛选，缺少必须完成的讲解与测试状态。

本开发版将选题集中到 `presentQuestion` 和 `WPLearning.eligible`；历史证据仅在原题 ID、题面、答案及无提示结果匹配时导入。词义、语境、搭配、辅助拼写、独立拼写与跨日练习分别保存。不同题目才能累计前置证据，默认门槛为每个可用前置维度两题。经核对可用的拼写题采用固定提示及逐格键盘输入；辅助作答不改变 FSRS 稳定度，不计独立拼写。跳过及标记歧义均不记错误。强制补强只影响命中的点，允许暂停，并保存触发原因；按有足够变式的题库进入最长五题测试。FSRS、奖励历史及家长设置沿用原存储键和格式。

英语课程与专项筛选、CEFR 地图和语法页增加进度，Excel 增加「多維掌握」「測試與提示」，旧记录缺失值标未知。进度百分比按去重知识点算，历史奖励仍遵循旧有奖项口径，以免影响既有收藏及兑换。

## 文件

- `learning.js`、`learning-ui.js`：新的学习状态、选题、拼写、诊断、掌握度与报告界面。
- `app.js`、`course/player.js`：各入口接入、日志、Excel 和课程进度。
- `course/approved-001.js`：题库准入名单，与已核查内容指纹一致。
- `index.html`、`sw.js`：键盘布局及 PWA 版本、离线资源。
- `tools/learning-test.cjs`、`tools/course-smoke.py`、`tools/course-coverage.cjs`：单元、端到端及内容校验。

## 统一题库统计

内置计分题从 **2,180 增至 2,255**，其中旧库 1,560 不变，课程库由 620 增至 695。本次接入 75 道已核查题、15 个课程知识点和 15 节教材。课程知识点 124 → 139，系统教材 114 → 129，旧库知识点 530 不变。独立单词入口新增 0 个；新增教材使用的词元尚未完成全面去重统计。另有 190 道批次候选维持编审状态，不进学习入口和本表。已核查组没有新音频；现有音频继续可用，候选音频保留在分支中。本表按课程知识点／计分题统计，不含自订题、录音和开放写作。

| CEFR | 3.2.1 | RC 1 |
| --- | ---: | ---: |
| A1 | 22 / 110 | 22 / 110 |
| A2 | 22 / 110 | 24 / 120 |
| A2+ | 0 / 0 | 0 / 0 |
| B1 | 23 / 115 | 31 / 155 |
| B1+ | 0 / 0 | 0 / 0 |
| B2 | 20 / 100 | 25 / 125 |
| C1 | 19 / 95 | 19 / 95 |
| C2 | 18 / 90 | 18 / 90 |

| 专项 | 3.2.1 | RC 1 |
| --- | ---: | ---: |
| 语法 | 21 / 105 | 24 / 120 |
| 词汇与多义 | 7 / 35 | 12 / 60 |
| 搭配 | 6 / 30 | 8 / 40 |
| 惯用语 | 6 / 30 | 6 / 30 |
| 片语动词 | 6 / 30 | 7 / 35 |
| 介词 | 7 / 35 | 8 / 40 |
| 构词 | 7 / 35 | 10 / 50 |
| 语音与语调 | 6 / 30 | 6 / 30 |
| 听力 | 8 / 40 | 8 / 40 |
| 口说与互动 | 8 / 40 | 8 / 40 |
| 阅读 | 9 / 45 | 9 / 45 |
| 写作 | 10 / 50 | 10 / 50 |
| 篇章与衔接 | 7 / 35 | 7 / 35 |
| 语域与语用 | 8 / 40 | 8 / 40 |
| 转述与跨语言沟通 | 8 / 40 | 8 / 40 |

## 测试和验收边界

- `node tools/learning-test.cjs`：迁移证据、解锁、提示、辅助与独立、规范化、替代答案元数据、跳过与歧义状态、补强与跨日失败。
- `node tools/course-coverage.cjs --check`：知识点和题目 ID、课程链接、题干重复、音频路径、离线清单及审核指纹。
- `WORDPET_TEST_BASE=9334b06c26ee0fe910d14997c420ccbc363ce635 python tools/course-smoke.py`：Chromium，从实际 3.2.1 基线升级，验证旧记录、学习来源、课程进度入口、正确与错误作答、键盘递减提示、指定补强题组、音频、录音、Excel、备份、离线刷新及手机／平板尺寸。
- 自 RC 12 起，分支内 **500 道**旧词汇拼写记录全部具备提示资料。使用条件仍受逐词拼写门槛约束。protection、reject、advice、advise、affect、effect 等对比词有规则测试样例，但仓库未为这些词提供对应的独立词条，因此未通过这些全套实际题的端到端测试。课程中的构词和词形生成题仍按课程目标答题，尚未逐一检查需归类为词汇拼写的题。各词的多义、搭配标签及互不重复的语境题需要继续编审。
- 尚未完成多题不足的知识点的替代教学题、补强未通过时自适应改配更基础题、专项类型跨点疗程及所有进入方式的浏览器验收矩阵。已测范围以脚本为准。iPad 与 iPhone 仅核验 Chromium 模拟视口；Safari 及真机键盘未验证。历史 Excel、奖励与归档兼容已在关键路径核对，未覆盖所有奖项和所有家长设置组合。
- 当前为开发候选，尚未完整通过 P0 验收。正式站点没有更新。

## RC 2 补强流程更新

专项测试不达门槛时，重新阅读教材后先安排两道有选项的基础练习，随后优先用未在基础练习中出现的题进入下一轮专项测试。配置支持调整基础练习数量和可评分专项测试的最低题数。基础练习单独记入日志，无论对错都不更新 FSRS 或独立掌握证据。没有至少三道可用题的知识点仍可完成现有基础练习，随后退出当前补强，保留薄弱记录及其原因。此分支暂未为这些知识点新增试题，显示完成基础练习不会被记为专项合格。

## RC 3 拼写提示复核

补入 adventure、curious、brave、patient、journey、collect、gentle、enormous、delicious、explain、prepare、borrow、lend、cancel、celebrate、describe、discuss 的词性、中文义、英文义和原创语境。19 个实际旧库词条共 38 道保留 ID 的拼写题可以在通过门槛后使用，尚有 462 道待核。对缺少可用旧例句的已核词，使用新语境提供两种理解题，避免跳过语境门槛。合理替代词记录在词条资料中，同长度的替代答案可用原输入格评分；不同长度或提示冲突的回答仍需走歧义标记流程。内置计分题统计沿用原 ID，辅助诊断变式未另计题量。

## RC 4 合理替代拼法

拼写题增加独立的「輸入其他合理答案」入口，可完整输入不同长度或与现有提示格冲突的拼法。列入资料的地区拼写变体按正确答案处理，仍保留本题显示过的提示信息。经核对的同义词给出接受反馈，不改变目标词的独立拼写及 FSRS；未列出的答案可提交为待核歧义，同样不扣分。本版登记实际审阅的 recognise/recognize、analyse/analyze，另保留既有 colour/color 测试资料。旧题库中 21 个词条、42 道拼写记录已具备提示资料，尚有 458 道待核。

## RC 5 扩充旧词条拼写提示

为 discover、improve、achieve、imagine、confident、environment、encourage、responsible、compare、solution、challenge、habit、ordinary、opportunity、independent、generous、fortunately、confuse、accurate、avoid 补词性、中文义、英文义及原创例句。已具备提示资料的旧库词条增至 41 个，涉及 82 道原有拼写记录，剩余 418 道待核。单元检查逐个模拟 41 个词的前置测试，验证任何前置维度未达门槛时拼写不进入选题，达到门槛才出现拼写。此次未新增词条或计分题，拼写别名仍按已登记的内容处理。

## RC 6 扩充旧库提示

本轮核对 reluctant、benefit、consider、contribute、evidence、flexible、identify、maintain、require、suggest、suitable、valuable、aware、efficient、frequent、obvious、reliable、temporary、accept、allow 的目标词义和词性，加入原创句子。已具备提示的旧库词条为 61 个、122 道原有拼写记录，剩余 378 道待核。已登记符合本题语境的替代表达，包括 advantage、proof、recommend、permit；通过其他答案入口可接受，不记为目标词独立拼写。单元测试覆盖全部 61 个词条的解锁前后，统一题库数量不变。

## RC 7 扩充日常动词提示

本轮为 announce 至 prefer 的 28 个旧库动词补入词性、双语义项和原创语境，并为符合题意的同义表达登记备用答案。例如，examine 的语境要求牙医逐颗检查牙齿，接受 check 和 inspect 的合理表达；独立拼写取证仍针对目标词。提示已覆盖 89 个词条、178 道原有拼写题，仍有 322 道待核。已逐个验证前置题清单、未达门槛时过滤拼写、达标后出现拼写。原题 ID、历史统计和内置题量未变。

## RC 8 补充近义词场景

为 prevent 至 contain 的 25 个旧库词条补齐词性、双语释义和原创语境。区分维修旧物（repair）与用新物换掉旧物（replace）、给出推荐（recommend）与正式提出请求（request），并对 stop、fix、mend、verify 等符合具体题意的答案登记同义替代。已有 114 个词条、228 道原有拼写记录具备提示，尚有 272 道待核。单元检查逐个验证已核词条不会提前解锁；达成词义和语境要求后可以选到拼写。没有增加计分题。

## RC 9 继续核对词义和地区拼写

为 convince 至 reflect 的 25 个旧库词条补齐词性、双语释义和原创语境。convince 练习使人相信某件事，persuade 练习说服对方采取行动，同时明确两词在部分语境可以互换。登记 criticise/criticize 和 emphasise/emphasize 的地区拼写，并验证变体判分。累计 139 个词条、278 道旧拼写记录具备提示，剩余 222 道待核。原题 ID、历史记录及统一计分题量不变。

## RC 10 校对常用词拼写语境

为 reveal 至 climate 的 30 个现有词条补齐词性、双语义项和原创语境。用长期天气模式与当天温度的对比提示 climate，用是否方便见面的语境提示 convenient；登记 summarise/summarize 地区拼写，并接受 autumn/fall、bicycle/bike 等符合题意的同义选择。累计 169 个词条、338 道原有拼写题具备提示资料，剩余 162 道待核。单元测试逐个验证该 169 词的解锁条件。未改变题量或原有 ID。

## RC 11 增补日常词汇语境

本轮为 corner 至 behaviour 的 30 个现有词条补入词性、双语释义和原创句子。用音量与妨碍交谈的不同语境提示 loud 和 noisy，登记 behaviour/behavior 拼写变体以及 holiday/vacation 等可接受同义词。累计 199 个现有词条、398 道旧拼写题具有提示资料，剩余 102 道待核。已逐个验证前置条件及解锁，内置题量、原题 ID 与数据存储保持一致。

## RC 12 完成旧库拼写提示资料

为 cause 至 justify 的最后 51 个现有词条补入词性、双语释义和原创语境。按用途区分 method、approach、strategy，并登记 postpone、assess 等适合各自具体语境的替代答案。250 个旧词条的 500 道旧词汇拼写记录均具备提示资料。测试逐词检查语境条件、解锁前排除拼写及解锁后出现拼写，另验证分类器未发现缺提示的旧词汇拼写记录。这一里程碑限于旧词汇拼写库，课程构词和词形生成题的逐项分类、真机 Safari、所有进入方式的浏览器验收及 GitHub PR 仍待完成。未新增计分题。

## RC 13 课程输入题分类

用稳定的课程知识点与题目 ID 标记 16 道和拼写相近的输入题。7 道构词、5 道词形、1 道姓名听写转录、1 道交际用语仍考各自技能，不产生独立单词拼写证据。两道真正要求回忆目标单词拼法的候选题为 seat 和 change，目前均未获准接入，也被共用入口排除，待建立该目标词的独立前置练习后再开放。分类独立于原题文件，核查指纹及原题 ID 不变。非词汇课程按本点在各维度提供的真实题数评估，只有一道构词题的维度不再要求不存在的第二题。静态检查覆盖当前课程文件及未获准候选中具有拼写或词形指令的输入题。

### RC 13 学习入口验收

Chromium 使用带旧轮转序号和到期记录的测试资料，实际操作每日学习、到期、薄弱、自由挑战、新知及程度小测的模式按钮。六个入口在没有多维证据时均未出拼写题。另检验知识卡进入小测、自订词来源、课程选题器对未获批准的 seat 拼写项保持过滤，以及前序浏览器测试通过实际作答取得 protect 的八项前置证据后出现拼写格。测试资料只存在于独立浏览器环境。此项补齐入口测试，未改变课程内容或版本号，真机 Safari 仍待验证。

## RC 14 分开显示掌握程度与当前记忆

学习记录为每个知识点显示 FSRS 当前预估保留率及记忆状态，课程汇总显示需要记忆复习的知识点数。Excel 的「多維掌握」工作表分别保留掌握程度、稳定度天数、当前预估保留率和记忆状态。需要复习的标签不改写已存的独立掌握证据。旧记录缺少稳定度、复习时间或拼写详情时，相关欄位显示未知。浏览器验证同一长时掌握点可同时显示需要复习，且旧记录缺失不变成零。本轮不改变题量。

## RC 15 地图与语法进度筛选

CEFR 地图可按现有 15 个课程专项筛选。按专项查看时以实际关联的课程知识点为分母，进入课程页会保留级别与专项。选择全部知识点时，仍包含旧库与自订范围内的相应级别。语法页新增 CEFR 筛选、独立关联教材的进度入口，且同页专项练习沿用所选级别。浏览器已验证地图分母、跨页筛选及语法选题。未变更题库数量及现有存储。

## RC 16 跨日独立拼写证据

词义及用法达标后，词汇进入「已掌握」还需要至少两个不同日期的无提示拼写正确记录，以及至少一次跨日到期拼写成功。长期掌握要求两次跨日到期拼写成功，并继续使用原有独立正确率、综合跨日记录和 FSRS 稳定度门槛。到期时若仍缺这类证据，共用选题器优先选拼写，仍受前置门槛与专项补强限制。规则阈值集中配置。由前一候选版迁移时，仅从明确记有无提示拼写成功的日志回填日期；旧日志不能可靠得知是否当时到期，因此该项留待真实复习。自动测试覆盖同日连答、只复习词义、跨日独立拼写及迁移四种情况。

## RC 17 多义词前置辨析

为 cause、condition、return、address 各编两道多义词诊断，分别练习相关但不同的词性、搭配或义项。四词必须独立答对两道不同的辨析变式才解锁拼写；重复答对同一题或提示辅助不产生额外证据。重学卡显示对应的区别及搭配。核对旧语境库后，未直接借用词名无法准确对应的记录。八道诊断变式使用独立练习键，保留原词条和原题 ID，不计入课程批次或内置题量。

## RC 18 保留每次专项学习记录

知识点现在保存专项教材阅读、基础练习完成、题型不足暂缓，以及每轮测试题型、得分和通过结果。学习记录可展开历史，Excel 新增「專項歷程」工作表，保留日期、原因及成绩。旧候选版只有最近一次分数的记录继续显示该分数；没有事件日期、题型或得分历史的数据不会生成虚构事件。单元测试验证未通过、重读教材、完成基础练习、下一轮通过后，两次测试仍可查询。题库数量不变。

## RC 19 拼写键盘操作

拼写格接受整词或剩余字母粘贴，整词粘贴按字母的实际位置填入，并保留固定提示。与提示冲突的拼法可用合理替代答案入口核对。提交后焦点移动到题面内的「下一題」，不主动滚动到解释区。Chromium 的 1024×768 横屏验收覆盖退格、全大写整词粘贴、拒绝覆盖固定提示及下一题焦点，并验证下一题与提交键在相近位置。竖屏和离线例行回归通过，真机 iPad Safari 仍待验证。

## RC 20 保护多维学习备份

导入备份前校验多维学习版本、证据、拼写阶段、专项测试及事件时间。支持旧版未含多维字段的备份，也支持有版本 1 多维结构的候选版备份。发现新字段格式损坏时，不替换正在使用的学习记录。浏览器实际上传损坏备份，确认独立拼写记录仍保留，再导入有效备份逐字段比较整个多维状态。未改变题库内容。

## RC 21 词性与拒绝类词汇的前置辨析（接续开发）

从用户提供的 3.2.1 ZIP 基线无冲突应用 RC20 累计补丁，完整保留原有文件与候选素材。新增 protect/protection 与 refuse/reject 各两道不同的前置辨析练习；在已有 usage 变式之后追加，保留原有练习键。两个词条必须额外独立完成辨析才能开放拼写；重学卡说明 refuse to do 与 reject a proposal 的区别及可能重叠的用法。四道诊断变式不计入内置计分题总数。版本及 Service Worker 缓存标识同步更新到 RC21。

实测：`node tools/learning-test.cjs` 全部断言通过（含250个词条的500道拼写资料及解锁检查）；`node tools/course-coverage.cjs` 退出码0；修改的 JS 文件语法检查和 `git diff --check` 通过。独立统计：旧库1560题、准入课程695题、合计2255题；课程139个知识点/129节教材、总独立知识点669个；另190题候选未准入。Chromium 回归实际启动，但访问本地 HTTP 测试地址时返回 `net::ERR_BLOCKED_BY_ADMINISTRATOR`，故未完成浏览器验收，不可视为通过；真机 Safari 仍未验证。原测试脚本已同步调整 protect 的前置练习数及版本断言。

protection、reject、advice、advise、affect、effect 未找到对应的独立旧库词条 ID（已有拼写元数据不代表独立词条）；尚需确认课程关联及前置练习覆盖，不宣称全部词义辨析已完成。保留现有学习存储结构，本次不删除记录、不新增计分课程、不改动宠物资源。尚未创建远端 PR 或发布；不恢复每500题扩充。

## RC22 — 前置辨析、有效證據核查及實際覆蓋審計

以使用者提供的完整 RC21 ZIP 為基線。新增 advice/advise 相關的兩道詞性辨析和一道搭配應用診斷，關聯既有 `2:21:1`（give advice）；該點可用練習由 2 道增至 5 道。另於 `v:influence` 增加 affect/effect 與 influence 的關聯辨析兩題。未新增獨立單詞，亦未把診斷題計入正式題庫。詞義專項教學增加相應提示。原 ID 及資料儲存格式不變。

修正拼寫解鎖及掌握度的證據計數：只計入當前同維度中存在的不同題目鍵，舊備份的重複或失效鍵不算有效證據，但不刪除歷史資料。新增測試驗證無法使用重複/失效鍵解鎖，以及補齊有效證據後能正常解鎖。同步更新首頁、腳本資源版本及 Service Worker 緩存至 RC22。

新增 `tools/learning-coverage.cjs`，執行 `node tools/learning-coverage.cjs --write` 生成 `course/LEARNING-COVERAGE.json`，逐個列出已准入知識點、練習種類、拼寫資料及補強缺口；候選未准入題庫獨立統計。實際 669 個知識點、2255 道正式計分題、129 節課程教材、1041 道由學習引擎額外產生的診斷變式；後者不計入正式題量。候選 38 個知識點/190 題未准入。500 道舊拼寫題皆有元資料。248/250 個舊詞條缺少兩道明確搭配/用法練習；269 個知識點不足 3 道非拼寫練習、279 個不足 5 道，數字是結構檢查結果，不代表所有其餘題目均已通過語言與教學品質審查。以上是正式 3.3 驗收前的缺口，尚不宜全面恢復批量新增。

測試：learning-test.cjs（原有及新增斷言）、course-coverage.cjs、learning-coverage.cjs 與修改 JS 語法檢查通過。以原 3.2.1 ZIP 建立本地 Git 測試基線，實際啟動 Chromium 回歸；環境在 localhost 導航階段返回 `net::ERR_BLOCKED_BY_ADMINISTRATOR`，因此未執行後續瀏覽器驗收。真機 Safari 未測試。未創建遠端 PR、未修改 main，未獨立核實目前線上版本。3.4–3.6 功能尚未實作，本輪仍屬 3.3 學習引擎階段。


# WordPet 3.3.0 RC23 — P4 × CEFR shared core

Base: RC22 source. This is a local candidate, not a production release.
Scope: existing A2/B1 general English points overlapping the 2026–2027 SFCS P4 parent-day outline (vocabulary, tenses, prepositions, language use and proofreading). This is a teaching alignment, not a school-certified syllabus or CEFR equivalence.

## Changes
- 116 original candidate scored questions appended to 44 existing knowledge points: vocabulary 32 (16 points), tenses 15 (5), prepositions 39 (13, including time prepositions), language use 30 (10).
- Grammar/preposition questions include independent input, verb inflections and correction of marked text; vocabulary adds contextual collocation/use choices. These are normal progressive learning questions, not an independent mock-exam bank.
- All 44 points now have at least five non-spelling question variants. Sixteen vocabulary points require two distinct usage answers as part of the existing spelling gate. Old evidence is not deleted; the additional dimension can require re-diagnosis before spelling.
- Added a collapsed shared-core index under English Courses, with progress and direct practice using existing IDs. Explicit point practice no longer fails just because a different CEFR level is selected.
- Updated index, bank script URL and service-worker cache to RC23.
- No new knowledge-point ID, no change to existing question IDs/order/content, no storage schema changes. Draft batch of 190 questions remains excluded. No new C1/C2 content.

## Checks actually run
- `node tools/p4-core-test.cjs /mnt/data/rc22/bank.js`: PASS (44 points, 116 questions, prior IDs/order/content, gates for 16 words, minimum five non-spelling variants).
- `node tools/learning-test.cjs`: PASS (including all 250 audited legacy words and RC22 tests).
- `node tools/course-coverage.cjs`: PASS (structural and asset checks).
- `node tools/learning-coverage.cjs --write`: PASS (coverage and question-key uniqueness).
- `node --check` on changed JS: PASS.
- Chromium browser launch attempted; navigation to local server returned ERR_BLOCKED_BY_ADMINISTRATOR. No browser, live PWA migration, or Safari device acceptance claimed.
- Original content reviewed during authorship, not independently teacher-reviewed; no school exam scope or exam-score guarantee.

## Outstanding
232 vocabulary points still lack sufficient usage variants; 241 points have fewer than 3 non-spelling variants; 251 have fewer than 5. Existing 190 draft questions remain unapproved. Reading, writing, speaking, listening and independent mock-exam development are subsequent work. GitHub main/PR not modified in this session.

## Files
bank.js, app.js, course/player.js, index.html, sw.js, course/P4-CEFR-CORE.json, course/LEARNING-COVERAGE.json, tools/p4-core-test.cjs, LEARNING-ENGINE-RC.md. Cumulative update archives also include relevant RC22 changes.

## Counts
Candidate scored questions: 2371; diagnostic variants: 1041; knowledge points: 669; course units: 129.
# WordPet 3.3.0 RC24 — shared CEFR / P4 core

Base: RC23. Local candidate; no production release, no PR. Scope: common A2–B1 content, guided by the SFCS P4 general English categories, not a certified school syllabus.

## Actual changes
- 138 newly authored scored practice questions appended to 56 existing knowledge points: 60 contextual vocabulary questions across 30 words; 33 fixed-collocation questions across 11 points; 27 language-use questions across 9 points; 3 tense/since questions at one point; 15 preposition questions at five points.
- 49 A2 and 7 B1 points strengthened. Combined shared-core index: 100 points and 254 added questions since RC22. All 100 have at least five non-spelling variants; added vocabulary usage evidence must be satisfied before spelling.
- Updated app version, script URLs, SW cache, shared index, test and coverage reports. No new knowledge IDs, no prior question edits, no storage schema change. No B2/C1/C2 expansion. New questions are authored candidate content, not independently teacher-reviewed. Some exercises are multiple choice and not independent mock examination items.

## Tests run
- `node tools/p4-core-test.cjs /mnt/data/rc22/bank.js`: PASS; cumulative point/variant counts, vocabulary gates, old question data.
- Direct RC23 compatibility assertions: PASS; all old IDs, question order/content and existing labels unchanged; exactly 138 appended.
- `node tools/learning-test.cjs`: PASS (migration, spelling eligibility, hint progression, ambiguity, diagnosis, mastery, stale evidence).
- `node tools/course-coverage.cjs --write` and `--check`: PASS.
- `node tools/learning-coverage.cjs --write`: PASS (unique question keys and actual pool counts).
- JS syntax checks on app, bank, sw, player and learning modules: PASS.
- 163 static cache references and HTML script URLs verified: PASS. This is not a browser/PWA runtime test.
- Browser and Safari device tests not run in this round; previous local browser navigation was blocked. No live deployment verified.

## Counts and gaps
Candidate scored pool 2371 → 2509; 669 points, 129 course units, 1041 diagnostic variants; 190 draft questions still excluded. Missing usage variants 232 → 203; fewer than three non-spelling variants 241 → 215; fewer than five 251 → 225. No new speaking/writing engine implementation in RC24. Independent no-word-bank exam bank, verb table, reading, speaking and writing remain priorities.


# WordPet 3.3.0 RC25 — CEFR / P4 shared exam practice

Base: RC24. Local release candidate; no production update or PR.

## Changes
- Appended 106 scored exercises to 24 existing knowledge points: 34 tense, 4 preposition, 48 language-use, 20 collocation exercises. 101 require typed answers (some provide a base verb or restricted grammatical choices), 5 multiple-choice. Not a separate unseen mock exam bank.
- Shared P4 index grows from 100 to 112 points (360 cumulative added scored exercises since RC22). No new point IDs or changes to existing question content/order; no schema change.
- Added a 33-verb reference table, linking past-tense and past-participle practice to existing grammar points; reading the table does not credit mastery. Table entries are not separate tracked verb knowledge points.
- Refreshed app version, SW cache and script URLs. Prior vocabulary spelling gates remain intact. No B2/C1/C2 additions.

## Actual checks
- P4 shared-core automated test against RC22 bank: PASS (112 points, 360 appended items; existing word gates and five-variant coverage).
- Direct RC24 prefix comparison: PASS (prior IDs, questions, order, metadata unchanged except newly assigned P4 tags); 106 new practice dimensions, 101 typed items.
- Learning unit tests: PASS (migration, spelling eligibility, hints, ambiguity, diagnosis and mastery, stale/duplicate evidence).
- Course coverage write/check and learning coverage generation: PASS.
- Syntax checks for app, bank, SW, learning and course player: PASS.
- Static cache existence check: 163 paths present. Verb-table rendering smoke: 33 rows plus header, two shared practice links.

## Counts and limitations
Scored questions 2509 → 2615; 669 points, 129 course units, 1041 diagnostic variants, 190 excluded draft questions. Missing usage variants: 203 (unchanged). Non-spelling practice below minimum: 215 → 203; below preferred: 225 → 213. New exercises not independently teacher-reviewed; alternative valid answers may remain. No browser/device runtime testing in this round; no full PWA migration runtime validation. Independent no-word-bank vocabulary exam, standalone verb-form diagnosis, Reading/Speaking/Writing engines and mock exams still pending. No exam improvement claim.

# WordPet 3.3.0 RC26
Base RC25. Five original A2–B1 reading units (notice, story, information text, letter, recount), 25 scored comprehension questions; 5 new knowledge points and course units. Reuses existing learning engine, recording and draft controls. Adds versioned local writing submissions, word count, backup validation and Excel worksheet. No automatic pronunciation or writing quality scoring. RC25 legacy bank unchanged; curriculum prefix unchanged. Course coverage, learning unit tests, P4 core test against RC22, new literacy tests and syntax checks executed. P4 core test with RC25 as baseline was initially rejected because the test expects RC22 without p4Core tags; byte equality of RC25 bank separately verified. New content not independently teacher-reviewed. Browser/device and production verification pending; no PR or production changes. Counts: 2640 scored, 674 points, 134 units, 1041 diagnostic variants; 190 excluded draft questions. No claim of exam score improvement.


# WordPet 3.3.0 RC27 — P4 productive skills
Base: RC26. Seven narrowly scoped local proofreading rules (I, subject–verb agreement in two patterns, modal + base verb, negative past tense, articles, repeated words). Flags are suggestions and may be false positives; no automatic grade, mastery credit or FSRS mutation. Four existing grammar points are linked for optional practice. Saved compositions display feedback, and the exemplar is withheld in the UI until the first submission. Two-day rewrite suggestion calculated from the latest submission, with due items in the course list. The original/revisions remain intact. This is not a full FSRS writing scheduler or an independent blind retest. Added 15 oral teacher–pupil practice prompts across five existing reading units; reuse existing microphone recording and playback, no speech recognition or automated pronunciation grade. Excel writing worksheet includes current-rule flags and suggested rewrite timestamp for latest draft; workbook generation not exercised end-to-end. All changes local, no remote API.

Tests executed: literacy tests (including seven rule patterns, clean control, 15 oral prompts, two-day rewrite calculation, preserved originals, backup roundtrip); learning tests (migration, gates, hint progression, diagnosis and mastery); P4 core test against RC22 (all old IDs, order and content); course coverage; syntax checks; 163 service-worker asset paths; bank, curriculum and engine byte identity versus RC26. Browser/device and end-to-end Excel tests not executed. No independent teacher review. No production deployment or PR. Counts unchanged: 2640 scored questions, 674 points, 134 units, 1041 diagnostic variants; 15 unscored oral prompts added.
# WordPet 3.3.0 RC28 — pronunciation playback

Based on RC27. The existing word playback used the browser's default English voice at rate 0.85. Existing listening MP3s were synthesized by Flite according to tools/course-audio.py; they are unchanged.

Changes: new course/voice.js with device voice enumeration and preferences, English-only selection, preferred UK/US locale, preference for enhanced/premium/natural/neural voice names, manual override, rates 0.75/0.9/1/1.1, explicit opt-in to nonlocal voices, errors and cancellation. Settings persist under separate localStorage key wordpet-voice-v1; existing study schema untouched. App and course player integrate normal and slow playback, P4 passage playback, oral question playback and optional transcript speech alongside existing MP3. No paid API or key. Actual voice quality depends on platform; no verified neural or human recording, no automated pronunciation scoring. Devices without an exposed local English voice may need a downloaded voice or explicit network opt-in. Device voice availability and offline playback are not guaranteed.

Tests executed: voice-test.cjs (mock browser selection, persistence, playback configuration, cancellation, errors, 164 cached paths); learning-test.cjs; p4-core-test.cjs (coverage only); p4-literacy-test.cjs; node --check on changed JS. The optional p4-core-test baseline comparison initially failed because its legacy comparator removes p4Core only on the new side; it is designed for a pre-P4 baseline, not RC27. Direct byte comparisons of bank.js, curriculum.js, specialisms.js and learning.js against RC27 passed. No actual audio listening or mobile/browser end-to-end verification performed. No PR or production deploy. Existing 2640 scored exercises, 674 points and 134 lessons unchanged, per RC27 inventory.

Changed application files: app.js, course/player.js, course/voice.js, index.html, sw.js. New test: tools/voice-test.cjs. No existing MP3 modified. No new scored questions. Further work: actual natural voice sample validation, optional pre-generated licensed neural audio, pronunciation feedback, P4 dictation/listening, expanded literacy and mock exam.
# WordPet 3.3.0 RC29
Based on RC28. Adds four original listening passages with 12 typed comprehension items and ten dictation sentences (nine seen with preview and one unseen). Answers/transcripts shown only after submission, except explicit seen preview. Device speech synthesis uses existing selected voice; playback completion callback gates submission. No new neural or human recordings. Listening and dictation are separately recorded, not counted as core scored bank or FSRS mastery. Saved attempts included in existing backup and Excel report. UK/US variants accepted for colour words; basic normalization ignores capitalization and punctuation, so dictation is practice, not official school marking. No 90/10 composite or timed exam yet. No verified mobile audio, real browser testing or teacher review. No PR/deploy. Tests: p4-audio-test, voice-test, learning-test, p4-core-test, p4-literacy-test and JS syntax passed; bank, learning engine and curriculum byte-identical to RC28. Voice test verifies mock environment, not naturalness. 165 cache paths checked. Existing scored bank remains 2640, 674 points and 134 lessons (RC28 inventory).

# WordPet 3.3.0 RC30

基于 RC29，P4 × CEFR 共用内容优先。
- 新增10道阅读推断及信息应用题（五篇原有教材各两道，保留原题ID及顺序）。
- 五类写作提纲：通知、故事、说明文、回信、经历记叙文；保存作文后显示字数、以空行分隔的段落数、常见连接词。仅作提示，不评分。
- 新增六条有限语法模式：完成时、不定式、动名词、名词复数、比较级、interested in。可能有误报，须人工检查。
- 15道既有口语问题加入逐题回答提示及朗读指导。无新增语音资源，未实现自动发音评分。
- 2650道计分题、674个知识点、134节教材、1041道诊断练习；190道候选题不计入。
- 通过五个 CJS 测试脚本、课程结构及覆盖报告一致性检查、学习覆盖统计、根目录与course下JS语法检查、165项缓存路径存在性检查。语音测试为模拟环境。
- 旧题内容与ID经下列基线检查；未修改bank.js、learning.js、engine.js、录音及数据结构。
- 未做真实浏览器、iPad/iPhone、独立教师审核、正式PR及发布。未完成真人级音频、模拟考试、每日计划。

# WordPet 3.3.0 RC31

- 基于 RC30：新增两篇原创听力材料、八道独立输入题；共六篇、20道听力题，另有10句默书。
- 默书采用词级编辑距离对齐，反馈替换、漏写、多写；忽略大小写和句末等常见标点，沿用既有英美拼写归一化。每句按词错误比例估分，各句等权；已见90分、未见10分；同一装置当地日期的最近两项合计。仅为练习估分，不代表校方逐词扣分规则，亦非正式独立考试。
- Excel增加按现行规则重算的逐词估分、满分及各句词语差异数；保留历史整句成绩和原始答案，不变更数据结构。
- 既有计分题库2650题、674知识点、134教材、1041诊断练习不变；本轮独立听力题不计入该总数。
- 五个CJS测试、根目录与course JS语法、165项缓存资源检查通过。未进行真实浏览器、iPad、Excel端到端验证。
- 无可用神经语音模型或服务，未生成高质量MP3，仍使用装置语音；未创建PR或更新线上版本。新增题目尚未经独立教师审核。
- 修改：app.js、course/player.js、course/p4-audio.js、index.html、sw.js、tools/p4-audio-test.cjs、tools/voice-test.cjs、LEARNING-ENGINE-RC.md。

# WordPet 3.3.0 RC32

- 默書移至可選區域，保留電子默書與歷史成績，新增紙筆播放與家長核對原文；不納入每日計劃。
- 新增原創 P4 模擬練習卷 001：Paper 1 20 題（每題3分），Paper 2 兩篇文章各5題（每題4分），共100分。無備選答案，提交後展示答案、分類成績及用時；容許留空。有限答案匹配，合理異答需人工核對。45分鐘僅為練習建議，未實現強制倒數。未提交答案只存本次頁面會話。
- 依最近筆試五類正確率分配40分鐘每日建議，另保留口語、寫作、聽力；不以重做同卷成績宣稱獨立提分，不寫入 CEFR 掌握度或 FSRS。新增獨立試卷記錄及 Excel 工作表、舊備份預設空陣列。
- 六個 CJS 測試通過；根目錄及 course JS 語法檢查通過；166個快取路徑存在；bank.js、engine.js、learning.js 與 RC31 完全一致。
- 計分題庫仍為2650（另有30道獨立試卷題），674知識點、134教材、1041診斷練習。未經獨立教師審核，未驗證真機、瀏覽器及Excel端到端，未生成新神經語音，未建立PR或改動線上版本。

補充測試：原有比較腳本在基線已含 p4Core 標籤時會誤報；已修正比較邏輯，保留並比對既有標籤，RC31 相容性測試重新通過。

# WordPet 3.3.0 RC33
- Added original mock paper 002: 20 general English questions (60 marks), two reading passages with 10 questions (40 marks). Paper 001 and its records remain unchanged.
- Separate first attempts and repeat attempts. Latest paper's incorrect/blank responses map to existing CEFR point IDs where available, with direct targeted practice buttons; 14 of 30 questions on paper 001 and 20 of 30 on paper 002 are mapped. No automatic FSRS or mastery penalty from finite-answer exam grading. Reading and other unmapped responses require manual review.
- Six automated CJS test scripts passed, including scoring both papers, legacy record validation, mapping ID integrity, repeat classification, writing/audio/voice/learning regressions; all root and course JS syntax checks and 166 cache paths passed. Bank unchanged.
- Dictation remains optional. Exam draft persistence, enforced timer, automatic daily queue, real-device browser/Excel end-to-end tests, teacher review, neural audio and PR remain outstanding. No production changes. Two papers are not psychometrically equated.

# WordPet 3.3.0 RC34

Baseline: RC33 full ZIP. No production changes.

- Persist one active mock exam draft in existing Schema 2 local storage and backups. Resume or explicitly discard; 45-minute wall-clock limit continues while away, expiry graded on next active execution, elapsed time capped, and draft cleared after submission. Local clock is not tamper-proof; unsaved edits may be lost if storage fails.
- Optional exam date and configurable 20–90 minute daily study budget, with countdown in days and latest exam weakness-based time allocation. No date assumed. Up to six suggested targeted practice entries from mapped exam errors and due P4 core points. Existing target mode and spelling gates retained. No automatic completion tracking; exam errors do not alter FSRS evidence.
- First-attempt score display separated from repeat attempts; papers are not difficulty-equated. No inference of actual exam improvement. No mandatory dictation.
- Six CJS test scripts passed, including draft validation/roundtrip, expiry, duplicate finish prevention, preference bounds, queue and HTML render checks. Root and course JS syntax and 166 cache paths passed. Existing bank and learning algorithms unchanged.
- Outstanding: real browser/device timing, storage, backup and Excel E2E validation; independent teacher review; actual automatic pronunciation evaluation and neural audio; deeper writing feedback; task completion tracking; PR. No production deployment.


# WordPet 3.3.0 RC35

Based on RC34. 60 original scored contextual vocabulary questions appended to 30 existing A2/B1 points; no new point IDs. P4/CEFR shared mapping: 142 points, 420 cumulative appended questions. Original question ordering/content and IDs preserved. Missing vocabulary usage evidence coverage: 203 -> 173 points. 2710 scored questions, 674 points, 134 course units, 1041 diagnostic variants; 190 draft questions excluded. No audio quality change; system voice options remain. No production deployment or PR.

Tests run: all six tools/*test.cjs suites passed; p4-core-test.cjs with RC34 bank baseline passed; course-coverage.cjs completed; all actual .js files passed node --check; all 166 cache asset paths exist. The first syntax-check shell glob matched no files in course/batches, so the command was rerun using find; all actual JS files passed. Browser/device and teacher review pending. New items are contextual multiple-choice questions, not independent no-option exam items. No claim of improved exam scores or actual pronunciation quality.


# WordPet 3.3.0 RC36
Based on RC35. Added 84 scored exercises for 42 existing A2/B1 vocabulary points (15 A2, 27 B1): one contextual multiple-choice and one typed usage/inflection/collocation partner exercise each. The typed answer is not the target headword, so these are not independent target-word spelling tests and cannot bypass its spelling gate. Some prompts provide a base form or grammatical cue. Listed reasonable alternatives are accepted; no comprehensive human linguistic review yet.

Totals: 2794 scored questions, 674 points, 134 course units, 1041 diagnostic variants, 184 mapped P4/CEFR core points, 504 cumulative appended core questions, 60 separate mock questions, 190 unapproved candidate questions excluded. Original 250 vocabulary points with sufficient usage variants: 119 (was 77); missing 131 (was 173). Other insufficient remediation variant counts remain 203 (<3) and 213 (<5). No new point IDs, no changes to FSRS, pet or data schema. No new audio or verified pronunciation improvement.

Tests executed: six tools/*test.cjs suites passed (including baseline comparison against RC35, spelling gates, minimum five non-spelling variants for mapped points, backup/legacy tests, voice mocks); course coverage and learning coverage scripts completed; all .js files passed node --check; 166 cached asset paths exist. No actual browser/iPad test, no teacher review, no PR or production deployment. Version/cache identifiers updated. Dictation remains optional.


# WordPet 3.3.0 RC37

Based on RC36. Added 86 original scored questions to all 43 existing B1 vocabulary points lacking two distinct usage variants in the audited spelling-enabled pool. Each receives one contextual choice question and one typed collocation, word formation or grammar exercise. Typed exercises may include cues; they are not unguided target-word spelling and do not bypass its gate. P4 shared mapping adds 43 candidate supplemental points, not an official school syllabus.

Totals: 2880 scored questions, 674 points, 134 course units, 1041 diagnostic variants, 227 mapped shared core points, 590 cumulative appended core questions, 60 separate mock questions. Of the original 250 spelling-enabled vocabulary points, 162 now have sufficient usage variants (64.8%); 88 remain (B1+ and B2). No new point IDs. No claim of comprehensive A1–B1 curriculum coverage: the audit covers existing spelling-enabled words only. 203 points still lack minimum remediation variants; 213 are below preferred size. 190 draft questions excluded.

Tests: six CJS suites passed, explicit RC36 baseline comparison passed (all earlier IDs, question content/order unchanged); all JS syntax checks passed, 166 cached paths exist, course coverage regenerated and checked. No changes to FSRS, pet, data schema, existing audio or pronunciation quality. No browser/iPad end-to-end or independent teacher review. No GitHub PR or deployment. Dictation remains optional.

# WordPet 3.3.0 RC38

Based on RC37. Added 176 original scored usage questions to all 88 remaining spelling-enabled B1+/B2 vocabulary points (88 contextual choices, 88 typed usage exercises). Five initially classified as spelling were revised to distinct usage answers; all 500 original spelling questions remain unchanged. All 250 original spelling-enabled vocabulary points now meet the audit's minimum of two variants for each of Chinese meaning, English meaning, context and usage. This does not imply comprehensive CEFR coverage or learner mastery. Advanced vocabulary is not automatically mapped to P4: shared core remains 227 points.

Totals: 3056 scored questions, 674 independent points, 134 units, 1041 diagnostic variants, 60 separate mock questions. 203 points still lack minimum remediation variants; 213 below preferred size. 190 draft questions excluded. No new knowledge point IDs. No change to audio, FSRS, pet or data schema. Dictation remains optional.

Tests: six existing CJS suites and one new targeted usage suite passed; explicit RC37 baseline comparison passed for every old question and ID; all JS syntax checks passed; course coverage regenerated and all 166 cache assets verified. Language content has not received independent teacher review. No browser/iPad end-to-end testing, no GitHub PR or deployment.


# WordPet 3.3.0 RC39 — SFCS P4 spelling and phrase coverage

## Scope and source
- RC38 is the local baseline. All old bank point objects and question ordering/content are exactly preserved; no changes to FSRS or pet data schema. No GitHub PR, merge or production deployment.
- SFCS 2023–2024 First Term Unit 4, *The Elves and the Shoemaker*, PDF page 19 (printed page 18), section C, Read and spell: 40 listed occurrences, 38 unique terms; worried and disappointed are repeated in the source. All 38 are included. Four existing vocabulary IDs (brave, generous, gentle, patient) reused, 34 newly added.
- First Term Unit 3, *Eating Healthily*, PDF page 8 (Quantifiers for food items, 8 phrases) and page 15 (Food and drink, 14 expressions): 22 newly added phrases, explicitly provisional because the supplied file ends with group writing on page 20 and no complete end-of-unit Study Notes list is available. This is not a claim that the 22 expressions represent all compulsory spellings.
- Unit 1–2 first term already examined in November according to user; no second-term Unit 1 according to user. Other lists not yet extracted. First-term Unit 5 supplied only printed page 20; vocabulary list still unavailable. Sources are from 2023–2024; current 2026–2027 exam scope has not been verified. Unit 3 PDF page 20 and Unit 4 PDF page 18 explicitly require at least 120 words, in different paragraphs, with the specified genre and grammar. These requirements are surfaced in the school panel. No source PDF, full passage or source artwork is copied into app.

## Implementation
- `course/sfcs.js`: 60 mapped terms (38 verified, 22 provisional), nine-unit outline, source page, level, Traditional Chinese clue and stable bank ID. CEFR labels are internal estimates, not official school mappings.
- `bank.js`: 56 newly appended points, 336 new scored exercises: 56 Chinese meaning + 56 English definition + 112 usage choices + 112 spelling questions. An additional 224 diagnostic variants are generated by the existing engine (four per new point). All 60 mapped terms have two or more questions per four semantic dimensions and two spelling entries. Original 250 spelling-enabled words unaffected. Usage questions supply bilingual or definition cues; they are not independent no-word-bank usage tests.
- `learning-ui.js`: school terms use normal progressive letter-slot hints until the final stage. At the independent stage, a plain full-string field supplies no letter or word-boundary/length prompts; the learner enters the complete spelling, spaces and hyphens. Existing normalization handles capitalization, whitespace and dash variants. The existing gate, remediation, assisted/independent and cross-day evidence rules apply. Old evidence is retained; historical independent entries may have used the prior letter-slot format. No blanket mastery credit for school list membership or paper handwriting.
- `course/player.js`: separate verified/provisional unit panels, shared progress, prior independent-spelling evidence count, recommended next point (due first, otherwise not mastered), targeted practice, writing requirements, separate printable HTML exercise and answer key per unit. Parent paper results remain outside automatic progress (manual result entry not implemented). No second mandatory dictation session; electronic dictation remains optional.
- `app.js`, `index.html`, `sw.js`: sheet download, school index loading, RC39 version and offline cache update. Existing mock exam plan unchanged; school recommended practice is separately surfaced, not a fully automated daily queue.

## Totals
730 independent points, 3392 scored questions, 1265 diagnostic variants, 134 system course units, 60 separate mock questions, 20 separate listening questions, 10 optional dictation sentences. 190 draft questions excluded. 306 spelling-enabled vocabulary points / 612 spelling questions. 203 points still need remediation variants; 213 below preferred test size. School index coverage: 60 terms, not full 9-unit coverage.

## Tests
All seven inherited CJS suites passed, plus `node tools/sfcs-test.cjs /mnt/data/rc38/bank.js`. The latter checks exact old-bank prefix, all 38 source-listed unique terms, 22 provisional phrases, reused IDs, four semantic dimensions, metadata, spelling lock/unlock, zero-hint stage and full-string rendering, school panel and separate worksheet/answer-key HTML. Prior regression checks remain for their original 250-word population; new test covers the additional school vocabulary. `node tools/learning-coverage.cjs --write`, `node tools/course-coverage.cjs --write`, JS syntax checks, and 167 offline assets verified. No independent teacher review or actual browser/iPad/printing end-to-end test. Existing speech synthesis unchanged, no new neural audio. No claims of confirmed current examination scope, full CEFR coverage, actual learner mastery or exam improvement.


# WordPet 3.3.0 RC40 — School vocabulary coverage

## Scope
Local RC39 baseline. All earlier bank objects and question order preserved exactly. No change to FSRS, pet state, existing learning records or production repository.

- Second term Unit 2, The Red Shoes: PDF P4-2ndTerm-Unit2-2.pdf page 6 (printed page 25), C.1 Read and spell: all 27 items (13 -ing/emotion adjectives including silly, 12 programme expressions, 2 other adjectives). The printed C.2 Read-only list is separate and not included in this verified spelling count. The user’s stricter requirement to spell all end-of-unit vocabulary will require adding those Read-only items as well. Writing task from PDF page 7: personal recount about a special day including a plot of a story read.
- First term Unit 3: 10 additional provisional vocabulary/phrases based on PDF pages 3 and 6 (food, health, quantity, connecting expressions). Some headwords use normalized singular forms (e.g. a scoop of ice cream) rather than verbatim inflected expressions. These are NOT a verified Study Notes list. The Unit 3 upload ends at group writing, and the first-term Units 1 and 2 uploads end before Study Notes. Second-term Units 3–5 uploads likewise do not show final Study Notes. First-term Unit 5 only has printed page 20. No second-term Unit 1 per user. The available textbook year is 2023–24, not confirmed current exam scope.
- 37 additional mapped rows; 36 new unique bank IDs and one reused ID (amazing). School total 97 items: 65 verified spelling list entries (38 first-term Unit 4, 27 second-term Unit 2), 32 provisional first-term Unit 3 entries. Nine unit outline preserved. Added explicit schoolTerm field; unit lookup separates first and second terms. Second-term Unit 2 now has its own course panel, progress, target practice, printable worksheet and answer key. No duplicated source texts/images, original examples written for practice. Levels are internal teaching estimates.

## Totals
766 unique points, 3,608 formal scored questions (+216), 1,409 diagnostic variants (+144), 684 spelling question entries (+72), 134 system course units, 60 mock exam questions, 20 listening questions, 10 optional sentence dictation exercises. 190 draft questions excluded. 203 points still need remediation variants and 213 below preferred test size. Full A1–B1 or school coverage not established. Usage tests for newly added words include meaning/definition cues and options; they are not independent no-word-bank vocabulary tests. Handwriting is optional and does not grant automatic mastery; no new neural voice or real-device verification.

## Validation
Eight CJS suites passed: learning-test, p4-audio-test, p4-core-test (RC22 baseline), p4-exam-test, p4-literacy-test, rc38-usage-test, voice-test, sfcs-test (RC39 baseline). The two historical 250-word population tests now exclude new school points by RC39/RC40 question prefixes; their original assertions unchanged. School test verifies exact two source lists, original bank prefix, four dimensions, gate, two spelling items, full-string final stage, separate unit keys, worksheets and answer keys. JavaScript syntax checks, both coverage reports regenerated, all 167 PWA asset paths verified. No browser/iPad/printing end-to-end test or independent teacher review. No GitHub PR, deployment or merge.

# WordPet 3.3.0 RC41

- Based on RC40. 88 original typed grammar exercises across 14 indexed points: 12 existing, 2 new (result connective so; polite ordering would like). 3,696 scored questions, 768 points, 1,409 diagnostic variants, 134 course units, 684 spelling questions; 97 school lexical entries unchanged.
- Unit mapping uses the supplied 2023–2024 material, not confirmed 2026–2027 exam scope. Unit 3 quantities/comparisons/food ordering; Unit 4 comparisons and narrative past; Term 2 Unit 2 emotion adjectives and linking; Term 2 Unit 5 past existence. Some typed questions supply a base word or a contrast pair in parentheses; they are not all entirely cue-free.
- School grammar panel links existing target practice; old question IDs/order/content preserved. No changes to FSRS, pet data, spelling gate or dictation policy. No new high-quality audio. Missing study-note pages still prevent full school word-list coverage.
- Eight existing automated test groups and new SFCS grammar regression passed; JavaScript syntax and 167 cache assets checked; no actual browser/iPad test, independent teacher review, PR, deployment, or live migration performed. 203 points still below minimum remediation variants.

# WordPet 3.3.0 RC42

- Based on RC41. Added 48 new vocabulary points and 288 original scored exercises (96 spelling), plus reused angry and terrible in Term 2 Unit 2. 147 unit-to-point associations (146 distinct IDs); 65 verified Read and spell, 20 additional Read list entries (family-required spelling), 62 provisional lesson vocabulary associations. Term 2 Unit 2 Read list fully represented, Term 2 Unit 3 adds 12 places/directions, Term 2 Unit 4 adds 18 health/food terms. Source: 2023–2024 supplied material, not confirmed current exam scope. CEFR levels are estimated.
- New Term 2 Unit 3/4 learning and printable handwriting/key entry points, mixed Read/Read and spell label for Term 2 Unit 2. Original bank prefix exactly identical to RC41; FSRS, pet data, dictation policy unchanged. New items use four existing dimensions and two spelling questions, with generated diagnostic variants; final school spelling remains full text without letter slots.
- 3,984 scored exercises, 816 knowledge points, 1,601 diagnostic variants, 780 spelling questions, 134 course units, 60 mock exam questions. 203 points still below minimum remediation pool. No new course units or audio assets.
- Ten automated test groups passed (including new RC42 test), original bank exact-prefix and old 250-word coverage verified, syntax and all 167 cache assets checked. Historical tests updated to exclude the new school-word cohort from the old 250-word cohort, and new cohort is independently tested. No browser/iPad live test, teacher review, live migration, GitHub PR or deployment. Missing Study Notes still prevent full verified school coverage; no improvement in actual voice naturalness.
# WordPet 3.3.0 RC43

- RC42 baseline. Added 38 new vocabulary/phrase knowledge points (20 Term 1 Unit 3, 18 Term 2 Unit 5), 228 scored questions including 76 spelling exercises, and 152 generated diagnostic variants. All added school associations are provisional lesson vocabulary, not a verified Read and spell list. Source: supplied 2023–2024 Term 1 Unit 3 PDF pages 6, 8, 10, 11, 18 and Term 2 Unit 5 PDF pages 7–10. Original practice sentences and definitions; estimated CEFR levels.
- 4,212 scored exercises, 854 points, 1,753 diagnostic variants, 856 spelling questions, 185 school associations (65 verified Read and spell), 134 course units, 60 mock questions. 203 points still below the minimum remediation pool. No new audio or course units.
- Added Term 2 Unit 5 school panel and printable handwriting worksheet/key; Unit 3 now 52 items. Electronic sentence dictation stays optional. Existing bank exact prefix unchanged; FSRS and pet data unchanged.
- Eleven automated test groups passed, new spelling gate and full phrase checks, old bank exact prefix, coverage, syntax and 167 cache assets. Historical RC42 cohort assertions updated for append-only growth. No real device/browser end-to-end verification, live data migration, independent teacher review, GitHub PR or deployment. Missing Study Notes remain a blocker to verified whole-year coverage; audio naturalness has not improved.

# WordPet 3.3.0 RC44

- Added 38 original general A1–B1 vocabulary points and 228 scored exercises (76 spelling); these are not claimed as a verified SFCS required list.
- Existing bank entries are identical to RC43. No changes to the learning algorithm, school index or pet/state schema.
- Fixed the original-250 audit filters to exclude the new RC44 vocabulary, and removed duplicate distractors from two new verb phrases.
- Verified new vocabulary dimensions, spelling gate, target matching and old bank equality. All 12 test scripts passed; JavaScript syntax and cached asset paths checked.
- CEFR levels are teaching estimates, not certified. Teacher review, real browser/iPad testing, neural audio, remaining school lists, and PR/release remain outstanding.
- 203 points still need remediation variants.

# WordPet 3.3.0 RC45 — Remediation coverage

Based on local RC44. Adds 105 independently authored diagnostic contexts for 35 existing knowledge points: 20 B1 polysemy points and 15 B1+ preposition collocations. Each had two questions and now has five. No new scored bank questions or unique points; bank.js byte-identical to RC44. Original answer choices and explanations reused, new contexts manually authored. Diagnostic keys are stable and append-only; existing FSRS/pet data and spelling gate unchanged. No additional school mandatory list entries or neural audio.

Coverage: 892 points, 4,440 scored questions, 2,010 diagnostic variants (+105), 932 spelling questions, 134 course units, 60 mock questions, 185 school associations. Minimum remediation shortage reduced from 203 to 168; preferred five-question shortage reduced from 213 to 178. The remaining shortage is not fixed by counting repeated questions. Some guided examples may recur in a five-question retest because each point has five available variants, not seven; separate unseen assessment remains a later improvement.

Validation: all 12 inherited test suites and new RC45 remediation test passed. The new suite exercises each of the 35 points, verifies five distinct keys and sentences, 3-error teaching trigger, 80% pass, 60% fail, guided practice without mastery credit, and serialized state recovery; prior bank checked byte-for-byte. JS syntax, coverage and 167 cached asset paths checked. No independent teacher review, real-browser/iPad test, actual learner data migration, GitHub PR or deployment. Remaining school lists, neural voice, and further remediation content outstanding.
# WordPet 3.3.0 RC46

## Scope and changes
- Add original mock 003: 20 General English questions (60 marks) and 10 reading questions (40 marks), two original passages. All 20 Paper 1 questions linked to existing knowledge points; no new mastery records from exam results. First two papers unchanged. This is not an official school paper; accepted answers are limited and alternative responses may require human review.
- Prioritize device voice in existing listening question UI; keep original synthetic MP3 accessible under a labelled fallback disclosure. Existing UK/US and speed settings retained. No new audio generated and no listening-quality improvement verified.
- Add optional local Piper ONNX model path and dry-run to course-audio.py. Requires installed Piper, matching model configuration, ffmpeg and appropriate model/output redistribution rights. No model or credentials bundled. Actual Piper synthesis not tested (no executable or model available). Dry-run selection tested; legacy rendering remains available. Replacement MP3s would require separate audio provenance and listening acceptance before release.
- No change to bank.js, learning.js, FSRS, pet data, or school vocabulary index. 4,440 scored questions, 892 knowledge points, 2,010 diagnostic variants, 90 mock questions across 3 papers. 168 remediation coverage gaps remain. 134 curriculum units unchanged.

## Verification
14 Node test scripts passed; RC46 exam test also rerun against RC45 paper data after final wording change. Full/blank/partial scoring, British/US fibre/fiber, mappings, draft restore and first attempt logic checked. 167 cache assets present. JS syntax and Python compilation, dry-run audio selection passed. Existing automated tests are not real-browser or teacher acceptance. No deployment or PR.

## Remaining
RC47 regression/data migration and UI review; RC48 actual device acceptance and release decision. Genuine neural audio remains blocked by unavailable licensed model/runtime and listening verification. Incomplete school study notes and remaining remediation coverage are explicit gaps; do not represent CEFR coverage as complete.
# WordPet 3.3.0 RC47 — Release hardening

- Manual update/reload now requires successful local save; a storage exception or failed startup restore blocks the update action. This is a local guard, not a guarantee against concurrent-tab writes or OS eviction.
- If startup restoration fails, the backup action downloads the original stored payload under a recovery filename instead of exporting the temporary fresh state. The footer explicitly warns that writes are disabled. Raw recovery data is not necessarily valid JSON and may require repair. No changes to backup schema.
- Cached MP3 requests now handle suffix ranges, open-ended ranges, bounded ranges and invalid ranges. No audio synthesis or quality improvement in this release.
- 15 Node suites passed, including new isolated save-failure tests, source-level recovery-path assertions and 9 simulated cached audio ranges. All JS syntax checks and 167 cache asset existence checks passed. Chromium launch timed out; no actual browser or iPad acceptance. No deployment or PR.
- Unchanged: bank, learning engine, FSRS, curriculum, mock papers, school index and pet logic. Coverage audit: 4,440 scored questions, 892 points, 2,010 diagnostic variants, 932 spelling questions, 134 course units, 3 mock papers / 90 questions. 168 points below minimum remediation size, 178 below preferred size. No new knowledge points. Missing study notes and genuine neural audio remain unresolved.
- RC48 is a proposed release acceptance checkpoint, not an unconditional release. Back up real user data, test update/restore and offline learning on actual devices, verify audio and decide which content gaps may be deferred before merging.


# WordPet 3.3.0 RC48 — Release acceptance candidate (not approved)

## Changes
- Protect against sequential stale writes from two tabs: each write checks the last observed storage snapshot; if another tab changed it, saving and manual update are blocked. The current in-memory progress can still be downloaded using the normal backup action. Restore uses the same guard. This is not an atomic cross-tab transaction, and older versions do not implement this guard; close duplicate tabs before updating.
- Updated version and cache identifiers. No changes to question bank, learning/FSRS engine, pet logic or curriculum. 4,440 scored questions, 892 knowledge points, 2,010 diagnostic variants, 932 spelling questions, 134 course units and three mock papers (90 questions).

## Verification
- All 16 Node test scripts passed, including simulated two-tab conflicting writes and save/restore safeguards; JS syntax checks and 167 cache assets passed. Browser smoke script added. Chromium launched, but local HTTP navigation returned `net::ERR_BLOCKED_BY_ADMINISTRATOR`; actual browser/offline acceptance did not run. No iPad/iPhone test, real user data migration or neural audio generation. No PR or deployment.
- Remaining content gaps: 168 knowledge points below minimum remediation variant count, incomplete school study notes, 560 scored questions and 108 points below optional construction targets. Three mock papers not independently difficulty-calibrated. Existing system voice quality not verified.

## Release gates — actual device testing required
1. In the currently deployed version, export JSON backup; retain a copy away from the app. Record pet name, coins, learning progress, and a few point IDs. Close duplicate tabs/PWA windows.
2. Test RC48 in a separate staging origin with a COPY of the backup (not the only real data). Import, verify records, pet and due tasks; export and restore again. Confirm previous backups are retained. Never clear browser site data to force update.
3. Test English course, school spelling, full phrase entry, remediation and a timed exam. Confirm both portrait and landscape layout on iPad/iPhone, plus desktop browser. Confirm background/resume and backup/export.
4. On staging, test an upgrade from RC21 with sample data, manual update and offline reload; test cached audio. Open two tabs, verify stale write refusal and export recovery. Do not intentionally corrupt real data.
5. Listen to words, example sentences and longer passages at normal speed. Decide explicitly whether enhanced system speech is acceptable for 3.3; neural audio is not shipped. Review remaining content gaps and missing school lists.
6. Only after acceptance: create one PR against current main, compare it to the real repository baseline, check license/security and deployment path; merge only on explicit approval. Keep previous release and backup as recovery references.
