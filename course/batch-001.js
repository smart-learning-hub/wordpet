'use strict';

(() => {
  const cefr = 'https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search';
  const grammarRoot = 'https://dictionary.cambridge.org/grammar/british-grammar/';
  const dictionaryRoot = 'https://dictionary.cambridge.org/dictionary/english/';
  const add = (point, questions) => WPCurriculum.lessons.push({
    ...point,
    batch: '001',
    sources: [cefr, ...point.sources],
    reviewStatus: 'draft',
    questions: questions.map(([id, skill, task, prompt, context, answer, options, explanation]) => ({
      id, skill, task, prompt, answer, options, explanation,
      ...(skill === 'listening'
        ? {transcript: context, audioFile: 'course/' + point.id + '.mp3'}
        : {sentence: context})
    }))
  });

  add({
    id:'a1-wear-or-carry',level:'A1',module:'vocabulary',cat:0,title:'用 wear 和 carry 介绍衣物与随身物品',
    objective:'依据物品和位置分辨穿戴与携带。',definition:'wear = have clothes or accessories on｜穿着、戴着；carry = hold or take something with you｜拿着、携带。',
    notes:'wear a coat 或 wear glasses 表示穿戴时的状态。carry a bag 指手持或随身携带。拿在手里的外套并不一定穿在身上。',
    example:'Nora is wearing a grey coat and carrying a blue bag.', collocations:['wear glasses','wear a jacket','carry a suitcase'],
    pitfalls:'put on 说的是穿上这个动作，wear 说的是身上穿着。',related:['a1-describe-actions-now'],
    levelReason:'熟悉衣物、颜色及简单人物识别，句子短且含直接线索。',sources:[dictionaryRoot+'wear',dictionaryRoot+'carry'],
    speaking:{prompt:'描述照片里的人：戴红帽，手提黑包。',model:'She’s wearing a red hat and carrying a black bag.',checks:['使用两个不同动词','颜色和物品符合图景']},
    writing:{prompt:'写一句话让朋友认出站在门外的你：戴眼镜、携带蓝包。',model:'I’m wearing glasses and carrying a blue bag.',checks:['说明眼镜是戴着的','说明蓝包是携带的']}
  },[
    ['identify','listening','从并列描述找出手持物品','说话者拿着什么？','I am wearing a green coat and carrying a red bag.','红包',['红包','绿外套','绿包'],'carrying 引出拿着的物品 red bag。'],
    ['state','reading','由位置识别穿戴状态','帽子在 Lina 头上，哪句符合？','','Lina is wearing a hat.',['Lina is wearing a hat.','Lina is carrying the hat in her hand.','Lina is washing a hat.'],'wearing 表示帽子戴在头上。'],
    ['verb','writing','用原形表示拿物品一同前往','填写 carry 或 wear。','Can you ___ this box to the office?','carry',[],'将盒子拿到办公室用 carry。'],
    ['meaning','reading','把穿戴用法匹配中文释义','wear glasses 是什么意思？','','戴眼镜',['戴眼镜','买眼镜','擦眼镜'],'wear glasses 描述戴着眼镜。'],
    ['action','reading','区分开始穿上和穿着状态','哪句描述现在已经穿着夹克？','','I’m wearing a jacket.',['I’m wearing a jacket.','I’m going to put on a jacket.','I left my jacket in the car.'],'只有第一句明确夹克已经穿在身上。']
  ]);

  add({
    id:'a2-miss-common-meanings',level:'A2',module:'vocabulary',cat:0,title:'依情境理解 miss 的几种常见词义',
    objective:'区分没赶上交通工具、未出席活动、想念某人。',definition:'miss something = fail to catch or attend it｜没赶上、错过；miss someone = feel sad they are absent｜想念。',
    notes:'miss the bus 指没赶上车，miss a class 指缺席，miss my friends 指想念朋友。missed 是常见过去式，受词决定语义。',
    example:'I missed the early bus. I also miss my friends from college.',collocations:['miss the train','miss a lesson','miss my family'],
    pitfalls:'没有赶上某个班次用 miss；遗失物品通常用 lose。',related:['a2-reading-timetables'],
    levelReason:'三个用法均出现在交通、课堂和亲友等熟悉情境。',sources:[dictionaryRoot+'miss'],
    speaking:{prompt:'告诉同伴昨天没赶上车，以及搬家后想念谁。',model:'I missed the bus yesterday. I miss my old neighbours.',checks:['说明错过的交通工具','说明想念的对象']},
    writing:{prompt:'用一句短讯解释迟到，并说你会搭下一班。',model:'I missed the 8:10 train. I’ll take the next one.',checks:['保留错过的班次','写出后续安排']}
  },[
    ['time','listening','判断未赶上的具体班次','说话者错过了哪班车？','I missed the seven ten train. I’ll catch the next one at seven thirty.','07:10',['07:10','07:30','两班都错过'],'missed 承接 seven ten，第二个时间是后续计划。'],
    ['person','reading','识别亲友情境中想念的意思','I miss my sister since she moved away 表示什么？','','我想念搬走的姊妹。',['我想念搬走的姊妹。','我没赶上姊妹搭的车。','我把姊妹的物品丢了。'],'miss my sister 在离别语境中表达思念。'],
    ['lost','writing','用合适动词表示遗失物品','填入 lost 或 missed。','I can’t open the door because I ___ my keys.','lost',[],'lose one’s keys 表示遗失钥匙。'],
    ['class','reading','辨认 missed a class 对出席的影响','I missed the first class 可以确定什么？','','第一堂课没有出席。',['第一堂课没有出席。','团体决定取消第一堂课。','每位学生都迟到。'],'missed the class 指本人没有参加，不代表课程取消。'],
    ['repair','reading','选择能延续交通对话的自然回覆','A: I missed my bus。哪句回覆最贴合？','','When is the next one?',['When is the next one?','How long have you missed your cousins?','What colour is your lost bag?'],'next one 指下一班车，正对第一句的交通问题。']
  ]);

  add({
    id:'a2plus-bring-or-take',level:'A2+',module:'vocabulary',cat:0,title:'用 bring 和 take 表示不同的移动方向',
    objective:'从对话中的集合点、听者和说话视角判断移送方向。',definition:'bring = move something toward the relevant person or place｜带来；take = move something away or to another place｜带走、带去。',
    notes:'在学校接待处说 Please bring your ID，学校是相关目的地。在家说 Take this form to school，动作从家出发。视角可随对话改变，不能只靠地名断定动词。',
    example:'Bring your ticket to the front desk. After you check in, take it to the door.',collocations:['bring an umbrella','take the form to reception','bring someone with you'],
    pitfalls:'先确认说话者或听话者的集合点，再判断方向。',related:['a2-clarify-a-direction'],
    levelReason:'任务仍是熟悉行动，但需追踪跨回合视角，因此暂拟 A2+。',sources:[grammarRoot+'bring-take-and-fetch'],
    speaking:{prompt:'在接待处请访客带证件来，再指示他把表格拿到会场。',model:'Please bring your ID to this desk, then take the form to the hall.',checks:['两个动作的目的地不同','动词与视角匹配']},
    writing:{prompt:'你在家，请朋友去旅馆时把这张地图带走。',model:'Please take this map with you to the hotel.',checks:['把地图带离当前地点','目标是旅馆']}
  },[
    ['desk','listening','辨认说话者作为接收方要求带来的物品','什么要带到说话者这里？','I’ll be at the office. Please bring your signed form to me.','已签名的表格',['身份证','已签名的表格','办公室桌子'],'to me 确定移动方向，signed form 是物品。'],
    ['outbound','reading','由出发地点判断带走的动词','你在家，请对方把信带去邮局。哪句自然？','','Take this letter to the post office, please.',['Take this letter to the post office, please.','Bring the post office into this house.','Leave this letter here at home.'],'从当前地点出发、送往别处，take 符合这里的安排。'],
    ['viewpoint','writing','从说话者所在目的地选择动词','填入 bring 或 leave。','I’m waiting in the hall. Can you ___ a chair to me?','bring',[],'to me 表示朝向说话者，故用 bring。'],
    ['sequence','reading','在两个行动中辨明第二段路线','之后文件要送到哪里？','Bring the form to my desk for a signature, then take it to Room 4.','四号室',['说话者的桌子是最后目的地','四号室','大门外'],'then take it to Room 4 是签名之后的行动。'],
    ['error','reading','找出忽略话语视角的概括','哪项规则过度简化？','','只要目的地出现 school，就一律用 bring。',['先确认说话者在哪。','从本地出发把物品送往别处常用 take。','只要目的地出现 school，就一律用 bring。'],'学校可以是说话者所在处，也可以是另一个目的地，不能由地名单独决定。']
  ]);

  add({
    id:'b1-experience-and-finished-time',level:'B1',module:'grammar',cat:4,topic:'tense',title:'用时间范围区分经历与有日期的过往事件',
    objective:'先判断时间轴是延续至今还是已结束，再选择现在完成式或过去式。',definition:'present perfect = have/has + past participle｜现在完成式；past simple｜一般过去式。',
    notes:'时间轴：过去发生的经历 → 截至现在的观察范围；已结束的 yesterday 则落在过去。经历不指定完成时点可用现在完成式，随后谈具体日期常转用过去式。ever、yet 是线索，不能忽略上下文或英语变体。',
    example:'I’ve visited the museum twice. I last went there on Tuesday.',collocations:['have visited','last went','have never seen'],
    pitfalls:'不要把现在完成式和明确结束的 yesterday 作此类搭配。',related:['b1-finished-past-time','a2-ask-about-last-time'],
    levelReason:'要求识别上下文中时间边界和时态转换，暂拟 B1。',sources:[grammarRoot+'past-simple-present-perfect',grammarRoot+'present-perfect-i-have-worked'],
    speaking:{prompt:'问同伴是否去过某场馆，再问最近何时去。',model:'Have you ever visited the art museum? When did you last go?',checks:['先问截至目前的经历','再用过去式追问具体时间']},
    writing:{prompt:'写两句：一生里搭过两次渡船，上一次是去年五月。',model:'I’ve taken a ferry twice. I last took one in May last year.',checks:['第一句使用 have + 过去分词','第二句用过去式和完成时间']}
  },[
    ['frame','listening','分清累计经历和最近一次的时间','说话者最近一次何时到岛上？','I’ve been to the island twice. The last time was in March.', '三月。',['三月。','昨天。','只说去过两次，没给时间。'],'The last time was in March 明确给出最近一次。'],
    ['finished','writing','依明确结束的时间写过去式','按提示把 go 改成适当形式。','I ___ to the museum yesterday.','went',[],'yesterday 是已结束的时间，使用过去式 went。'],
    ['ever','reading','选出询问截至现在经历的自然问句','对方没有提任何具体日期。哪句问曾否去过？','','Have you ever visited the new gallery?',['Have you ever visited the new gallery?','When did you visit the new gallery yesterday?','Did you visit the gallery at three last Monday?'],'第一句问至今的经历，另两句指定过去时点。'],
    ['followup','reading','选择追问已发生经历具体时间的时态','对方说 I’ve seen that play。接下来怎样询问具体日期？','','When did you see it?',['When did you see it?','When have you seen it yesterday?','When do you see it last week?'],'具体过往时间的追问用 did + 动词原形。'],
    ['signal','reading','解释为何场景比表面时间词重要','原文是 I called twice this morning，现已是下午。哪项说明准确？','','说话者将上午视为已经结束的时间段。',['说话者将上午视为已经结束的时间段。','this 一出现就必须用现在完成式。','过去式说明这两次电话都未发生。'],'this morning 是否属于仍进行的时段要看讲话时间，此处上午已结束。']
  ]);

  add({
    id:'b1-passive-agent-focus',level:'B1',module:'grammar',cat:4,topic:'passive',title:'用被动语态突出受影响的对象',
    objective:'以 be 加过去分词描述对象遭遇的行动，并判断施事者是否值得写出。',definition:'passive voice = a construction presenting the affected thing as the subject｜被动语态。',
    notes:'The doors were painted 将门放在句首。时态由 be 承担，painted 是过去分词。施事者未知或不重要时可省略；若身份关键，可以用 by 写出。',
    example:'The forms were delivered on Tuesday. They were signed by the director.',collocations:['was built','were delivered','is checked'],
    pitfalls:'be 不是可省的成分；也不要把受影响者误当作施事者。',related:['a2-ask-about-last-time'],
    levelReason:'在日常公告中辨识主语、时态与施事关系，暂拟 B1。',sources:['https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/passives'],
    speaking:{prompt:'告诉同伴两张桌子昨天被修好；不知道是谁修的。',model:'The two tables were repaired yesterday. I don’t know who repaired them.',checks:['复数主语对应 were','不猜修理者']},
    writing:{prompt:'改写 A technician repaired the lift on Monday，把升降机放在句首。',model:'The lift was repaired on Monday by a technician.',checks:['保留过去时间','施事者可由 by 引出']}
  },[
    ['event','listening','从被动公告辨认已经完成的动作','哪些物品已搬到仓库？','The boxes were moved to the store room, but the chairs are still in the hall.','盒子',['盒子','椅子','两者都在仓库'],'boxes 是 were moved 的主语，椅子仍在会堂。'],
    ['be','writing','根据复数主语补出过去式 be','填入 was 或 were。','The two forms ___ signed on Tuesday.','were',[],'forms 为复数，周二是已完成的过去时点，故用 were signed。'],
    ['agent','reading','辨认 by 短语交代的施事者','谁检查了设备？','The equipment was checked by a technician.','技术员',['技术员','设备本身','未知'],'by a technician 标示执行检查的人。'],
    ['transform','reading','在主动转被动时保留现在常规','They check the doors every night。哪句忠实？','','The doors are checked every night.',['The doors are checked every night.','The doors were checked once.','The doors check the staff every night.'],'are checked 保留固定例行检查，doors 是被检查对象。'],
    ['missing','reading','不从无施事者的句子猜测身份','The sign was removed last night。句子是否说明谁移除了它？','','没有说明。',['委员会一定移除了它。','没有说明。','招牌自己走了。'],'没有 by 短语或其他施事信息。']
  ]);

  add({
    id:'b1plus-perfect-result-and-activity',level:'B1+',module:'grammar',cat:4,topic:'tense',title:'区分现在完成式的成果与活动焦点',
    objective:'根据题目强调完成数量还是持续活动，在语境中选择现在完成简单式或进行式。',definition:'result focus｜成果焦点；activity focus｜活动或持续焦点。',
    notes:'时间轴：活动开始 → 过程中 → 现在的结果或痕迹。have written three pages 强调完成的数量；have been writing 强调活动。两种形式有时都能用，取决于焦点。for 和 since 不是唯一判断依据。',
    example:'I’ve been sorting files all morning. I’ve sorted six boxes so far.',collocations:['have been working','have finished three tasks','so far'],
    pitfalls:'不要仅因为有 for 就一定选进行式。例如 I’ve known her for years。',related:['b1-experience-and-finished-time'],
    levelReason:'需要在同一时间框架中追踪信息焦点与词义限制，暂拟 B1+。',sources:['https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/present-perfect-simple-continuous'],
    speaking:{prompt:'告诉同伴你整理档案一上午了，并精确说明已完成多少箱。',model:'I’ve been sorting files all morning. I’ve finished three boxes so far.',checks:['进行式突出过程','简单式交代已完成数量']},
    writing:{prompt:'写出有人一直在给墙刷漆，现在已刷完两面。',model:'She’s been painting all afternoon. She’s finished two walls so far.',checks:['保留两种焦点','数量与动词形式一致']}
  },[
    ['focus','listening','从同一段话分辨时长和完成数量','完成了多少页？','I’ve been checking the report since nine. I’ve checked four pages so far.','四页',['九页','四页','完成数量未公布'],'have checked four pages 给出完成数量。since nine 是起点。'],
    ['participle','writing','补全进行式的固定辅助成分','填一个英文单词。','She has ___ painting the fence all morning.','been',[],'现在完成进行式为 has been + painting。'],
    ['result','reading','为已完成的确切数量选择自然句式','要强调今天已完成三份表格，哪句最直接？','','I’ve completed three forms today.',['I’ve completed three forms today.','I’ve been completing forms today.','I was planning to complete forms today.'],'第一句明确报告完成数量。另两句不确认已完成三份。'],
    ['state','reading','避免给常见状态动词机械套用进行式','哪句自然表达相识十年？','','We’ve known each other for ten years.',['We’ve known each other for ten years.','We’ve been knowing each other for ten years.','We know each other since last year.'],'know 通常用简单式描述持续状态，即使有 for 也不必用进行式。'],
    ['evidence','reading','判断近期活动痕迹能否证实全部完成','Her hands are covered in paint. She’s been painting the kitchen。已确定哪项？','','刷漆活动和现有痕迹有关，但不确定全部完成。',['厨房一定已全部刷完。','刷漆活动和现有痕迹有关，但不确定全部完成。','她今天没刷过漆。'],'进行式提供活动线索，没给完成的范围。']
  ]);

  add({
    id:'b1plus-past-perfect-reference-point',level:'B1+',module:'grammar',cat:4,topic:'tense',title:'以过去参照点定位更早已完成的行动',
    objective:'用 had 加过去分词标出早于另一个过去时刻的动作，并区分一般叙事顺序。',definition:'past perfect = had + past participle｜过去完成式。',
    notes:'时间轴：较早动作 A 完成 → 过去参照点 B → 现在。had left 把离开定位于 B 之前。只按发生顺序叙事时，可连用简单过去式。by the time 是常见线索，核心仍是找出过去参照点。',
    example:'When I reached the desk, the clerk had already left.',collocations:['had already left','had finished by noon','had never seen'],
    pitfalls:'先找参照点，不要误以为只要叙事发生在很久以前就用过去完成式。',related:['b1-background-and-interruption'],
    levelReason:'要求处理非线性叙事中的两个过去事件，暂拟 B1+。',sources:[grammarRoot+'past-perfect-simple-i-had-worked'],
    speaking:{prompt:'解释你抵达时讲座已结束，后来你怎样获取讲义。',model:'The talk had ended by the time I arrived. I asked the organiser for the slides.',checks:['较早结束用 had ended','后续动作有清楚先后']},
    writing:{prompt:'写一句话说明你到车站时末班车已经开走。',model:'The last bus had left by the time I reached the station.',checks:['离开早于抵达','had 后使用 left']}
  },[
    ['sequence','listening','从两项过去行动辨认先发生者','哪件事先发生？','By the time Jamal arrived at the café, the others had already paid the bill.','其他人结账。',['Jamal 抵达。','其他人结账。','咖啡馆开门。'],'had already paid 按过去参照点 arrived 定位为更早的行动。'],
    ['form','writing','在过去完成式补上不规则过去分词','将 write 改为适当形式。','She had ___ the note before the meeting began.','written',[],'had 后接过去分词 written，不用过去式 wrote。'],
    ['reference','reading','找出被当成参照点的过去时刻','had closed 是以哪件事为参照？','The shop had closed when we got there.','我们抵达。',['商店开门。','我们抵达。','现在讲话的时间。'],'when we got there 标出过去参照点。'],
    ['order','reading','选择按时间顺序叙述时已足够的形式','只是按顺序报告两个动作，哪句自然？','','She opened the door and then walked inside.',['She opened the door and then walked inside.','She had opening the door and walked inside.','She opens the door yesterday and walks inside.'],'then 已说明顺序，不必加入过去完成式。'],
    ['negative','reading','判断截至过去参照点的否定意义','When we called, the payment hadn’t arrived。何者可确定？','','截至致电时尚未到款。',['截至致电时尚未到款。','付款从此永远不会到。','到款时间比致电更早。'],'hadn’t arrived 限定到致电这一过去时点为止，不说明之后。']
  ]);

  add({
    id:'b2-future-perfect-milestones',level:'B2',module:'grammar',cat:4,topic:'tense',title:'用未来完成式确认里程碑前的成果',
    objective:'以 will have + 过去分词表示在某个未来参照点以前已完成的行动。',definition:'future perfect = will have + past participle｜未来完成式。',
    notes:'时间轴：现在 → 预计完成 → 将来参照点。By Friday, we’ll have shipped the order 把周五当截止参照点，寄送可以更早。不因为出现 by 就机械套用未来完成式，Send it by Friday 是指令。',
    example:'By the time the doors open, the team will have tested the sound system.',collocations:['will have finished','will have been delivered','by the time the meeting starts'],
    pitfalls:'by 指不晚于参照点，at 只定位某个时刻；will have 后不能用动词原形。',related:['b1plus-past-perfect-reference-point'],
    levelReason:'需比较将来参照点与成果状态，并辨析相关时态，暂拟 B2。',sources:[grammarRoot+'future-perfect-simple'],
    speaking:{prompt:'告诉同伴，场地开放时，你们预计已完成两项准备。',model:'By the time the doors open, we’ll have checked the lights and printed the signs.',checks:['有将来参照点','两项工作均在此之前完成']},
    writing:{prompt:'写一句预期在星期五前完成核对的进度说明。',model:'By Friday, we will have checked all the applications.',checks:['will have 加过去分词','by Friday 保留完成界线']}
  },[
    ['deadline','listening','从预测中辨认在开场前已完成的行动','开门前团队预计会做完什么？','By the time we open at nine, the team will have tested all the microphones.','测试全部麦克风',['到九点才开始找麦克风','测试全部麦克风','九点以后才决定是否测试'],'will have tested 指在开门这一未来时点前预计完成。'],
    ['form','writing','完成 will have 后的过去分词','把 send 改成适当形式。','By noon, we’ll have ___ the notices.','sent',[],'send 的过去分词是 sent。'],
    ['timing','reading','区分预计完成界线与确切的发送时间','We’ll have sent the files by Friday 并未说明什么？','','一定在周五当天才寄出。',['有预计完成的期限。','一定在周五当天才寄出。','周五之前可能早已寄出。'],'by Friday 不要求等到周五才能发送。'],
    ['contrast','reading','分辨将来某时正在进行和此前已完成','哪句强调到十点已结束测试？','','By ten, we’ll have finished the tests.',['By ten, we’ll have finished the tests.','At ten, we’ll be doing the tests.','At ten, we’ll start the tests.'],'未来完成式将成果放在十点这一参照点之前。'],
    ['signal','reading','识别有截止时间但不需未来完成式的请求','哪句是指示对方最晚周五交件？','','Please send the form by Friday.',['Please send the form by Friday.','We’ll have sent the form by Friday.','By Friday, the form will have arrived.'],'Please send 是指令，by 只交代截止点，不决定一定要用哪种时态。']
  ]);

  add({
    id:'b1-make-reach-decision',level:'B1',module:'collocation',cat:2,title:'用 make 或 reach 与 decision 搭配',
    objective:'在熟悉正式程度的对话里使用 make a decision 和 reach a decision，并交代决定是否已经作出。',definition:'make a decision｜作决定；reach a decision｜经过讨论或考虑等到结论。',
    notes:'两种搭配都可表示形成决定。reach 常使注意力落在考虑过程结束。make a decision about 后接议题；make a decision to 后接所决定的行动。',
    example:'The group discussed both dates and finally reached a decision.',collocations:['make a decision','reach a decision','decision about the timetable'],
    pitfalls:'do a decision 不是此意义的标准搭配。',related:['b1-sequence-a-procedure'],
    levelReason:'常见学习和会议用途；要求辨认是否已经达成结论。',sources:[dictionaryRoot+'decision'],
    speaking:{prompt:'告诉同伴目前仍在比较日期，周五之前会作决定。',model:'We’re still comparing dates. We’ll make a decision by Friday.',checks:['当前仍未决定','提供预计决定的时间']},
    writing:{prompt:'写一句说明小组讨论两种方案后终于决定留在原场地。',model:'After discussing both options, the group decided to stay at the original venue.',checks:['交代决定形成于讨论后','原场地的决定明确']}
  },[
    ['decided','listening','辨认已经作出的具体决定','小组决定做什么？','We reached a decision after lunch. We’ll keep the current opening hours.','维持现有营业时间。',['维持现有营业时间。','延长营业时间。','还没有作出任何决定。'],'reached a decision 表示已决定，第二句交代决定内容。'],
    ['collocate','writing','选出和 decision 搭配的常用动词','填入 make 或 do。','We need to ___ a decision today.','make',[],'常用搭配是 make a decision。'],
    ['process','reading','辨认强调讨论后得出结论的措辞','哪句强调辩论结束后形成结论？','','After a long discussion, they reached a decision.',['After a long discussion, they reached a decision.','They began collecting views.','The discussion was put on the agenda.'],'reach a decision 标明讨论后获得了结论。'],
    ['about','reading','分辨议题与决定采取的行动','A decision about the venue 哪项可确定？','','有一个决定和场地有关。',['有一个决定和场地有关。','会场一定已选定为图书馆。','活动已经取消。'],'about the venue 说的是议题，未说明结果。'],
    ['pending','reading','选择不把待定事项描述为结案的短讯','目前尚在等报价，哪句符合？','','We haven’t reached a decision yet.',['We haven’t reached a decision yet.','We’ve made the final decision.','The decision has already been announced.'],'haven’t reached 表示结论还没有形成。']
  ]);

  add({
    id:'b2-read-claim-versus-measure',level:'B2',module:'reading',cat:1,title:'核对调查结论是否超出实际测量内容',
    objective:'比较提问、测量范围与报告结论，分辨受访意见和实际行为。',definition:'self-reported preference｜自报偏好；observed behaviour｜观察到的行为。',
    notes:'回答「我想用公车」是自报偏好，实际搭乘才是行为。若调查只测前者，不可写每个人都增加了搭乘次数。题目应找出文本真正提供的证据。',
    example:'Most respondents said they would try the route. The survey did not track later rides.',collocations:['survey respondents','report a preference','track actual use'],
    pitfalls:'不要从意愿推定行为，也不要从回覆者推及未回覆者。',related:['b2-report-denominator'],
    levelReason:'需跨句核对证据类别，暫拟 B2。',sources:[],
    speaking:{prompt:'用英文说明「多数回覆者想试用」为何不能推出实际已使用。',model:'Most respondents intended to try it, but the survey did not measure actual use.',checks:['明确区分意愿和行为','保留样本范围']},
    writing:{prompt:'将 Most staff now cycle 改为调查实际发现：多数受访者说愿考虑骑车。',model:'Most respondents said they would consider cycling. The survey did not measure how many staff actually cycled.',checks:['保留回覆群体','不把意愿写为行动']}
  },[
    ['observed','listening','辨认调查没有实地测量的项目','报告没有追踪什么？','The survey asked if people would take the new bus. It did not record whether they later used it.','后来是否实际搭乘。',['受访者是否愿意搭乘。','后来是否实际搭乘。','调查是否有提问。'],'did not record whether they later used it 明确排除实际行为追踪。'],
    ['quote','reading','找出符合题目实际询问的摘要','哪句忠实？','Question: Would you consider joining the library? Fifty of eighty people said yes.','八十名回覆者中有五十位说愿考虑加入。',['八十名回覆者中有五十位说愿考虑加入。','五十人已入会。','多数全市居民已经入会。'],'would consider 仅表意愿，数字范围是八十名回覆者。'],
    ['verb','writing','选出表示调查只转述参与者回答的动词','填入 said 或 proved。','Respondents ___ they might change their route.','said',[],'said 报告受访者表述，proved 会无故提高证据强度。'],
    ['check','reading','为验证实际行为选择另一种资料','要判断新路线是否增加公车搭乘，哪项资料最直接？','','实施前后的实际班次搭乘纪录。',['实施前后的实际班次搭乘纪录。','广告海报的颜色。','只问一次是否喜欢地图。'],'搭乘纪录量到行为，而非偏好或视觉设计。'],
    ['limit','reading','判断不符合样本对象的外推','大学只调查住校学生，哪种概述超出了样本？','','所有本市大学生都偏好线上课。',['受访者是住校学生。','调查不含校外住宿学生。','所有本市大学生都偏好线上课。'],'只调查住校学生无法代表本市所有大学生。']
  ]);

  add({
    id:'b1-during-or-while',level:'B1',module:'preposition',cat:3,title:'区分 during 加名词与 while 加分句',
    objective:'用两种结构表达一件事发生在另一活动期间。',definition:'during + noun phrase｜在某事期间；while + clause｜当……正在进行时。',
    notes:'during the break 中 break 是名词；while we were having a break 有主语与动词。while 也可接省略主语的 -ing 分句，但本课先练完整分句。',
    example:'During the rehearsal, the lights failed while we were testing the microphones.',collocations:['during the rehearsal','during the week','while we waited'],
    pitfalls:'不要写 during we waited。也不要把 during 误当作给出时长的 for。',related:['b1-background-and-interruption','b1-finished-past-time'],
    levelReason:'熟悉的叙事场景中要辨认补语结构，暂拟 B1。',sources:[grammarRoot+'prepositions_2'],
    speaking:{prompt:'描述会议期间的一次突发状况，再说当时你们正在做什么。',model:'The lights failed during the meeting. They went out while we were discussing the timetable.',checks:['during 后为名词','while 后有主语和动词']},
    writing:{prompt:'把 The lights went out during the concert 改成以 While 开头。',model:'While the concert was in progress, the lights went out.',checks:['补出完整分句','保留事件重叠']}
  },[
    ['background','listening','从重叠事件中辨认较短的插入动作','排练时发生了什么？','During the rehearsal, the lights failed while we were testing the microphones.','灯熄了。',['排练结束了。','灯熄了。','麦克风正在充电。'],'the lights failed 是在排练过程中发生的事件。'],
    ['noun','writing','在名词短语前选用适当介词','填入 during 或 while。','We stayed indoors ___ the storm.','during',[],'the storm 是名词短语，during 可直接引出。'],
    ['clause','reading','识别后面有完整分句的写法','哪句自然？','','I took notes while the speaker explained the figures.',['I took notes while the speaker explained the figures.','I took notes during the speaker explained the figures.','I took notes for the speaker explained the figures.'],'the speaker explained 有主语与动词，while 可引出整个分句。'],
    ['duration','reading','区分发生在某期间与持续多久','哪句表示等待持续了二十分钟？','','We waited for twenty minutes.',['We waited during the concert.','We waited for twenty minutes.','We waited while the doors were locked.'],'for twenty minutes 给出活动本身的时长。另两项没有给分钟数。'],
    ['rewrite','reading','保留重叠关系的同义改写','哪句接近 They called during the lunch break？','','They called while we were on our lunch break.',['They called while we were on our lunch break.','They called a day before our lunch break.','They stopped calling before lunch.'],'改换结构后，来电仍处于午休期间。']
  ]);

  add({
    id:'b1-responsible-for',level:'B1',module:'preposition',cat:3,title:'用 responsible for 指出职责或责任',
    objective:'辨认 for 后的名词或动名词，并按场景区分负责某工作和对某结果负责。',definition:'responsible for｜负责某事；对某结果负有责任。',
    notes:'be responsible for the schedule 说的是职责。be responsible for causing the delay 常在讨论延误原因或归责。for 是介词，后接处理事项或 -ing 结构。',
    example:'Lia is responsible for booking the rooms. That does not make her responsible for every cancellation.',collocations:['responsible for bookings','responsible for checking','take responsibility for'],
    pitfalls:'负责某个任务不等于导致所有与之相关的结果。',related:['b1-take-responsibility'],
    levelReason:'要求在熟悉的工作分工里把握介词和角色，暂拟 B1。',sources:[dictionaryRoot+'responsible'],
    speaking:{prompt:'说明自己负责订房，另一位同事负责确认付款。',model:'I’m responsible for booking the rooms. Noor is responsible for checking the payments.',checks:['分别说明两个人','for 后接具体动作']},
    writing:{prompt:'写一句说明 Anya 负责核对参会名单。',model:'Anya is responsible for checking the attendance list.',checks:['for 介词正确','checking 指工作内容']}
  },[
    ['owner','listening','辨认哪一位负责特定操作','谁负责收付款？','I’m responsible for taking bookings. Nia is responsible for collecting payments.','Nia。',['Nia。','说话者。','没有分工。'],'Nia 和 collecting payments 对应。'],
    ['particle','writing','为职责补足固定介词','填入 for 或 at。','Leo is responsible ___ answering these emails.','for',[],'responsible for answering 表示职责。'],
    ['pattern','reading','选择介词后正确的活动形式','哪句表达负责人要核对清单？','','He is responsible for checking the list.',['He is responsible for checking the list.','He is responsible for to check the list.','He is responsible on checking the list.'],'for 后可接名词或动名词 checking。'],
    ['scope','reading','区别职责描述和归咎','仅从 Ella is responsible for the calendar 可断定什么？','','Ella 负责日程表。',['Ella 应为所有取消事件受责备。','Ella 负责日程表。','Ella 已取消下周全部会议。'],'句子说负责人，不说明事故或取消原因。'],
    ['query','reading','选择询问某项工作负责人问句','你想知道谁负责处理票务。哪句最直接？','','Who’s responsible for ticketing?',['Who’s responsible for ticketing?','What caused yesterday’s delay?','Who received a ticket yesterday?'],'第一句问 ticketing 的负责人。']
  ]);

  add({
    id:'b1-have-difficulty-doing',level:'B1',module:'collocation',cat:2,title:'用 have difficulty 描述遇到的具体困难',
    objective:'用 have difficulty 加 -ing 说明困难所在，并区分遇到困难与完全无法完成。',definition:'have difficulty doing something｜做某事有困难。',
    notes:'have difficulty finding the door 可说明找门困难。使用原动词不定式时，可改写成 find it difficult to find the door。difficulty 不代表尝试失败。',
    example:'I had difficulty reading the small print, but I managed to finish the form.',collocations:['have difficulty hearing','have difficulty signing in','find it difficult to'],
    pitfalls:'不写 have difficulty to sign in；需要 to 时用 find it difficult to sign in。',related:['a2-apology-and-repair'],
    levelReason:'在服务和学习场景说明困难但保留完成状态，暂拟 B1。',sources:[grammarRoot+'collocation-difficulty'],
    speaking:{prompt:'说明注册时看不清字，请对方提供大字版本。',model:'I’m having difficulty reading the instructions. Is there a large-print version?',checks:['描述具体困难','提出实际帮助需求']},
    writing:{prompt:'告诉同事你难以打开附件，但已经下载了主文件。',model:'I’m having difficulty opening the attachment. I’ve downloaded the main file.',checks:['-ing 结构正确','分清困难与已完成工作']}
  },[
    ['problem','listening','从求助描述中抓出实际障碍','说话者要在哪一步得到帮助？','I can see the booking page, but I’m having difficulty choosing a date.','选择日期。',['打开网页。','选择日期。','支付已选订单。'],'difficulty 后的 choosing a date 具体指出了困难步骤。'],
    ['pattern','writing','补出 have difficulty 后的动名词','把 hear 改为正确形式。','I had difficulty ___ the announcements.','hearing',[],'have difficulty 后可直接用 hearing。'],
    ['restate','reading','换用 to 不定式而保留原诉求','哪句可替换 I had difficulty creating an account？','','I found it difficult to create an account.',['I found it difficult to create an account.','I didn’t want an account.','I created every member’s account.'],'find it difficult to 可表达相同的体验。'],
    ['outcome','reading','避免把困难误解成失败','I had difficulty reading the form, but I completed it。何者成立？','','不容易阅读，但最终完成了。',['不容易阅读，但最终完成了。','完全没有完成。','表格易读且无需付出额外努力。'],'had difficulty 描述过程，but I completed it 给出实际成功结果。'],
    ['help','reading','按问题选择具体的帮助建议','Mia has difficulty hearing the video。哪句是直接回应？','','Would subtitles help?',['Would subtitles help?','Could I change the screen colour?','Did someone close the entrance?'],'字幕能提供听不清内容的文字替代。']
  ]);

  add({
    id:'b1plus-run-out-of-supplies',level:'B1+',module:'phrasal',cat:1,title:'用 run out of 说明资源用完',
    objective:'区分 run out of something、something has run out 和库存尚低但未耗尽。',definition:'run out of something｜把某种资源用完。',
    notes:'We’ve run out of paper 的主语是使用者或持有者。Our paper has run out 把资源放在主语位。run low on 表示快用完，但仍可能剩一些。',
    example:'We’re running low on ink, and we’ve already run out of paper.',collocations:['run out of time','run out of paper','run low on supplies'],
    pitfalls:'有 of 时后面接资源。running low 不等于已经耗尽。',related:['b2-run-word-senses'],
    levelReason:'需从主语切换及剩余程度辨识行动优先级，暂拟 B1+。',sources:[grammarRoot+'phrasal-verbs',dictionaryRoot+'run-out'],
    speaking:{prompt:'告诉同伴纸已经用完，墨还剩一点；建议先买纸。',model:'We’ve run out of paper. We’re only running low on ink, so let’s buy paper first.',checks:['区分耗尽和库存低','建议与状态一致']},
    writing:{prompt:'发一则短讯，说明打印纸用完，新的纸明天到。',model:'We’ve run out of printer paper. The new supply will arrive tomorrow.',checks:['run out of 后有资源','说明恢复时间']}
  },[
    ['priority','listening','根据资源状态选择先补哪一项','什么已经用完了？','We’re running low on envelopes, but we’ve run out of stamps. Please buy stamps first.','邮票。',['信封。','邮票。','信封和邮票都还很多。'],'run out of 表示耗尽邮票。信封只是库存偏低。'],
    ['particle','writing','补上表示用完的资源前介词','填入 of 或 at。','We’ve run out ___ milk.','of',[],'使用者作主语并随后指出资源时，用 run out of。'],
    ['subject','reading','资源作主语时选择相应结构','哪句自然表示所剩时间已经耗尽？','','Our time has run out.',['Our time has run out.','Our time has run out of.','We’ve run out our time of.'],'时间本身作主语，不再需要 of 加资源作受词。'],
    ['forecast','reading','区分将来可能耗尽与现在已耗尽','If we print twenty more copies, we’ll run out of ink。此时可确认什么？','','目前还有墨，继续打印后可能用完。',['目前一定已经没墨。','目前还有墨，继续打印后可能用完。','新墨已送到。'],'if 子句和 will 表示这项耗尽是未来条件下的预期。'],
    ['paraphrase','reading','用较直接的方式转述耗尽并保留对象','We’ve run out of batteries 与哪句最接近？','','We don’t have any batteries left.',['We don’t have any batteries left.','The batteries are full.','We are about to order one more battery.'],'没有剩余电池对应 run out of batteries。']
  ]);

  add({
    id:'a2-look-after-someone',level:'A2',module:'phrasal',cat:1,title:'用 look after 说照看某人或某物',
    objective:'在照看和寻找的对话中分辨 look after 和 look for。',definition:'look after｜照顾、照看；look for｜寻找。',
    notes:'look after the dog 是照看狗。look for the dog 是寻找它。受词放在 after 或 for 后，包括代词 look after it。',
    example:'I’ll look after your dog while you look for a new lead.',collocations:['look after a child','look after it','look for the keys'],
    pitfalls:'不能说 look it after。不要把照看误成寻找。',related:['a2-keep-an-eye-on'],
    levelReason:'在熟悉家庭和宠物话题中辨认两组固定动词。',sources:[dictionaryRoot+'look-after'],
    speaking:{prompt:'请朋友今晚帮你照看猫。',model:'Could you look after my cat this evening?',checks:['用 look after','说清楚需要照顾的时间']},
    writing:{prompt:'发短讯说你在找钥匙，请对方帮你照看包。',model:'I’m looking for my keys. Can you look after my bag for a minute?',checks:['两种动作各用正确介词','对象明确']}
  },[
    ['who','listening','从两个动作中找出谁照看孩子','谁留在家照看孩子？','I’m going to the shop. Dan will look after the children until I get back.','Dan。',['Dan。','店员。','没有人。'],'Dan 是 look after 的主语。'],
    ['placement','reading','辨认代词在介词后的自然位置','哪句表示我可以帮你照看它？','','I can look after it.',['I can look after it.','I can look it after.','I can after look it.'],'代词 it 位于 after 后。'],
    ['contrast','writing','填入表示寻找的介词','填入 for 或 after。','I can’t find my keys. I’m looking ___ them.','for',[],'look for 用于寻找不见的物品。'],
    ['duration','reading','从劳务请求中理解照看会何时结束','照看猫到什么时候？','Please look after my cat until I get home on Sunday.','发言人星期日回家时。',['发言人星期日回家时。','一到星期六凌晨。','从现在起永久。'],'until 指持续到回家的时点。'],
    ['request','reading','选择照看而非寻找宠物的请求','猫在家，朋友需在你出门时喂它。哪句合适？','','Could you look after my cat while I’m away?',['Could you look after my cat while I’m away?','Could you look for my cat in the street?','Could you look at a picture of my cat?'],'喂养及照顾是 look after，不是寻找或看照片。']
  ]);
  add({
    id:'b1-interrupt-and-return-floor',level:'B1',module:'speaking',cat:0,title:'在讨论中礼貌插话并把话轮交还',
    objective:'在熟悉的讨论中暂时取得发言机会，提出一个具体问题，再让原发言人继续。',
    definition:'Take the floor briefly and give it back｜简短取得话轮并交还。',
    notes:'先在自然停顿时用 Sorry, could I ask one quick question? 再问必要的细节。听完回答后，可说 Thanks. Please go on. 意见分歧时也可以使用这种次序，但先让对方说完可能更合适。',
    example:'Sorry, before we move on, does the price include lunch? Thanks. Please go on.',
    collocations:['ask one quick question','before we move on','please go on'],
    pitfalls:'只说 Sorry 并没有说明要做什么。问完后连续引入新话题，也没有交还话轮。',
    related:['b1-have-difficulty-doing'],levelReason:'针对熟悉话题练习发起和结束一个短话轮，对照 CEFR B1 turntaking 描述。',
    sources:['https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions'],
    speaking:{prompt:'录音模拟一次排练讨论。主持人快讲完安排，但没说明星期五几点开始。取得话轮，问时间，停两秒模拟听回答，再交还话轮。回听并逐项检查。',model:'Sorry, before we move on, what time does rehearsal start on Friday? [Pause.] Thanks. Please go on.',checks:['先用简短话语请求发言','具体问星期五排练的开始时间','留出回答的停顿','用自然的语句把话轮交还']},
    writing:{prompt:'写下你在讨论中插话询问地点，以及得到回答后交还话轮的两句话。',model:'Sorry, could I check where we’re meeting? Thanks. Please go on.',checks:['问题明确问地点','得到回答后交还话轮']}
  },[
    ['permission','reading','在讨论转场前辨认简短的发言请求','哪句话适合在主持人转到下一项之前请求说一句？','','Sorry, could I ask one quick question?',['Sorry, could I ask one quick question?','Sorry, could you end the meeting now?','Sorry, I’ll send the minutes tomorrow.'],'第一句明确请求一个简短话轮。'],
    ['cue','listening','从发言内容判断此刻插话的目的','听录音。为什么现在插话？','Sorry, before you explain the map, could you confirm which entrance we should use?','先确认大家要用哪个入口。',['先确认大家要用哪个入口。','建议取消地图讲解。','说明自己已经到达正确入口。'],'before you explain the map 说明插话时点，which entrance 引出需要确认的细节。'],
    ['return','writing','补全交还话轮的短语','用一个单词补全句子，表示请对方继续。','Thanks for clearing that up. Please go ___.','on',[],'go on 在这里的意思是继续说。'],
    ['focus','reading','将笼统问题收窄到遗漏的安排','大家已经知道带什么。你只想确认几点到。哪句最合适？','','What time should we be there?',['What time should we be there?','What should everyone bring?','Could we go over the whole plan again?'],'第一句只问尚未解决的到场时间。'],
    ['sequence','reading','辨认一次完整的简短插话顺序','讲者停顿时，你需要核对费用。哪种做法既能得到信息，又能让原发言人继续？','','礼貌请求发言，问费用，听回答，请原发言人继续。',['礼貌请求发言，问费用，听回答，请原发言人继续。','听到费用后马上换到另一个问题。','对讲者说请继续，再抢在回答之前重新问费用。'],'听完回答并明确邀请对方继续，才能把话轮交还。']
  ]);

  add({
    id:'a2-borrow-and-lend',level:'A2',module:'vocabulary',cat:0,title:'用 borrow 和 lend 表达借用方向',
    objective:'从两个人的视角分别表达借入和借出。',
    definition:'borrow = take something to use temporarily, intending to return it｜借入；lend = let someone use something temporarily｜借出。',
    notes:'borrow something from someone 把借用者放在主语位置；lend something to someone 把出借者放在主语位置。lend 的过去式是 lent。',
    example:'I borrowed a charger from Jun. Jun lent it to me for an hour.',
    collocations:['borrow a charger','lend me a pen','borrow from the library'],
    pitfalls:'Can I borrow your key? 和 Can you lend me your key? 请求的物品相同，主语视角不同。',
    related:['a2plus-bring-or-take'],levelReason:'在个人物品和图书馆等熟悉情境中理解借入借出。',
    sources:[dictionaryRoot+'borrow',dictionaryRoot+'lend',grammarRoot+'lend-or-borrow'],
    speaking:{prompt:'请求借一支笔，说明什么时候还。',model:'Could I borrow your pen? I’ll give it back after class.',checks:['借用者作主语','说明归还时间']},
    writing:{prompt:'写短讯说明你把自行车借给阿姨了，她周日会还。',model:'I lent my bike to my aunt. She’ll return it on Sunday.',checks:['使用 lent','归还时间正确']}
  },[
    ['holder','reading','依据借入方定位物品原持有人','Mara borrowed a ruler from Ben. 尺子原来在谁手上？','','Ben。',['Ben。','Mara。','两人都没有。'],'from Ben 指出物品借出的来源。'],
    ['perspective','writing','改用出借者的视角并保持过去时间','用 lend 的过去式完成第二句。','I borrowed the ladder from Jo. Jo ___ me the ladder.','lent',[],'Jo 是出借方，过去式为 lent。'],
    ['request','reading','根据请求者视角选动词','你想用同桌的橡皮擦一下。哪句合适？','','Can I borrow your eraser?',['Can I borrow your eraser?','Can I lend you my eraser?','Can I return your eraser now?'],'请求从对方取得并暂用物品时可说 Can I borrow…?'],
    ['structure','writing','写出 lend 所接的接受者介词','填入一个介词，表示接收者是 you。','I can lend the guidebook ___ you until Friday.','to',[],'lend + 物品 + to + 接受者。'],
    ['temporary','reading','理解借出动作的时间限制','“I can lend you my helmet until Monday.” 哪个安排符合？','','可暂时借用，到星期一为止。',['可暂时借用，到星期一为止。','星期一起才能拿走且不用归还。','现在可以买下并永久保留。'],'lend 表示暂借，until Monday 给出借用截止时间。']
  ]);

  add({
    id:'b1-unless-real-condition',level:'B1',module:'grammar',cat:4,title:'用 unless 表达取消默认安排的条件',
    objective:'据上下文把 unless 改写为 if ... not，并判断默认安排和例外。',
    definition:'unless = except if｜除非；在常见实况条件句中可改写为 if ... not。',
    notes:'先找主句的安排，再找能阻止安排的条件。谈未来的开放条件时，unless 后的普通条件分句通常用现在式。',
    example:'We’ll use the courtyard unless it rains.',
    collocations:['unless it rains','unless I hear otherwise','unless the road is closed'],
    pitfalls:'改写时在条件分句上加否定。不要把主句的 will 机械搬到 unless 分句中。',
    related:['b1-real-first-conditional'],levelReason:'熟悉计划中的默认选项和例外，作为第一类条件句的扩展。',
    sources:[grammarRoot+'unless'],
    speaking:{prompt:'告诉朋友大概率在哪里见面，再补充一个会改变地点的条件。',model:'We’ll meet outside unless the weather gets worse.',checks:['说明默认方案','unless 写清能改变方案的条件']},
    writing:{prompt:'用 unless 写一句公告：道路没有封闭就按原路线走。',model:'We’ll follow the usual route unless the road is closed.',checks:['保留原路线为默认','道路封闭作为例外']}
  },[
    ['default','reading','从公告提取条件不成立时的安排','“We’ll start at nine unless the instructor calls.” 没有接到电话时怎么办？','','九点开始。',['九点开始。','取消当天课程。','等到十点才开始。'],'没有电话就执行主句给出的默认安排。'],
    ['negative','writing','用 if not 保留原来的条件方向','用 isn’t 或 is 填空。','We’ll use the courtyard unless the gate is locked. = We’ll use it if the gate ___ locked.','isn’t',[],'门锁上是例外，改用 if 后要用 isn’t locked。'],
    ['form','reading','把限制移至句首并保留完整条件','把 “I’ll walk home unless the bus comes first” 的条件放在句首。哪句改写正确？','','Unless the bus comes first, I’ll walk home.',['Unless the bus comes first, I’ll walk home.','Unless the bus comes first or I’ll walk home.','Unless the bus comes first. I’ll walk home.'],'unless 从句移至句首后用逗号与主句分隔，保留两部分的逻辑关系。'],
    ['exception','reading','从备选方案识别会中止默认计划的事件','“Use the main door unless it is locked. If it is locked, use the side door.” 主门锁上时哪项符合？','','使用侧门。',['使用侧门。','仍使用上锁的主门。','等到主门关闭才离开侧门。'],'锁门打破使用主门的安排，指示明确要求改走侧门。'],
    ['scope','reading','识别否定作用于哪部分','哪句最接近 “You can enter if you don’t make noise”?','','You can enter unless you make noise.',['You can enter unless you make noise.','You can’t enter unless you make noise.','You can enter unless you stay quiet.'],'发出噪音是限制进入的例外。']
  ]);

  add({
    id:'b1plus-reported-time-reference',level:'B1+',module:'grammar',cat:4,title:'转述时根据参照日期改换时间表达',
    objective:'选择 today、that day、the following day 或日期，保留原话的时间指向。',
    definition:'Time reference in reported speech｜间接引语中的时间参照。',
    notes:'确认原话的日期、原话所指日期，以及转述的日期。次日转述 Monday 的 tomorrow 可用 today、Tuesday 或 the following day，视句子的视角而定。当天转述时，today 可以保留。',
    example:'On Monday, Eva said she would send the form the following day.',
    collocations:['that evening','the following day','the day before'],
    pitfalls:'不要逐词机械替换。如果改写后的 today 仍指原来那天，就可能保留。',
    related:['b1-reported-request','b1plus-past-perfect-reference-point'],levelReason:'要在跨日转述中同时追踪两个参照时点，暂拟 B1+。',
    sources:[grammarRoot+'reported-speech-indirect-speech'],
    speaking:{prompt:'今天星期二，向同事转述昨天听到的 “I’ll call tomorrow.”',model:'She told me yesterday that she’d call today.',checks:['昨天是原话时间','电话指星期二']},
    writing:{prompt:'把星期五说的 “We met yesterday” 记进星期一的会议纪要，用日期或星期消除歧义。',model:'On Friday, they said they had met on Thursday.',checks:['保留星期五发言','会面指星期四']}
  },[
    ['relative','reading','从原话中的 tomorrow 计算实际日期','On Wednesday, Kit said, “I’ll send the invoice tomorrow.” 发票预计哪天发送？','','星期四。',['星期四。','星期三。','星期五。'],'tomorrow 从星期三往后推一天。'],
    ['anchor','writing','用相对时间表达过去参照点的次日','填入 following 或 previous。','On Tuesday Eve said she would send the details the ___ day, so we expected them on Wednesday.','following',[],'从星期二看星期三是 the following day。'],
    ['same-day','reading','辨认同日转述仍可使用 today','今天一直是星期五。上午有人说 “We’re closing early today.” 中午哪个转述保持日期？','','They said they were closing early today.',['They said they were closing early today.','They said they were closing early tomorrow.','They said they had closed early yesterday.'],'转述与原话同日，两处 today 都指星期五。'],
    ['rewrite','reading','用具体星期消除跨日歧义','星期四记下星期二的原话 “The courier arrived yesterday.” 哪句保留到达时间？','','On Tuesday she said the courier had arrived on Monday.',['On Tuesday she said the courier had arrived on Monday.','On Tuesday she said the courier had arrived on Wednesday.','On Tuesday she said the courier would arrive on Friday.'],'原话的 yesterday 以星期二为参照。'],
    ['misread','reading','定位转述误移一天的原因','星期二原话的 tomorrow 指星期三。星期四把它原样改成 he would call tomorrow 会令听者误解为什么？','','听者可能把 tomorrow 理解成转述日后的星期五。',['听者可能把 tomorrow 理解成转述日后的星期五。','会把 call 理解成挂断。','会把 he 理解成复数。'],'隔日转述应明确按哪个时点理解相对日期。']
  ]);

  add({
    id:'a2plus-ful-and-less-meaning',level:'B2',module:'formation',cat:0,title:'辨认常见形容词后缀 -ful 和 -less',
    objective:'用已知词根推断部分常见词的意义，并识别不能简单配对的情况。',
    definition:'-ful often indicates having a quality; -less often indicates lacking something｜常表示有某特征或缺少某物。',
    notes:'harmful 表示造成伤害，harmless 表示不会或不太可能造成伤害。useful 表示有用，useless 可表示对某个用途没有帮助。规律可协助推断，但新词仍需查证。',
    example:'The warning sounds serious, but the insect is harmless.',
    collocations:['harmful effects','harmless insects','a useful guide'],
    pitfalls:'后缀 -ful 只写一个 l。不要假设每个 -less 词都有常用的 -ful 配对；例如无家可归是 homeless。',
    related:['a2-un-adjectives','b1-agent-word-endings'],levelReason:'Cambridge 将核心对照 harmful 和 harmless 标为 B2；使用透明词形辅助推断。',
    sources:[grammarRoot+'suffixes',dictionaryRoot+'harmful',dictionaryRoot+'harmless'],
    speaking:{prompt:'告诉同伴这条规定为什么有用。',model:'The rule is useful because it helps us find the emergency exit.',checks:['正确使用 useful','说明具体作用']},
    writing:{prompt:'用 harmless 介绍一种你认识且不会伤人的动物。',model:'This tiny spider looks strange, but it is harmless to people.',checks:['用 harmless 表示不会造成伤害','句意一致']}
  },[
    ['gloss','reading','用词根和后缀匹配英文释义','What does harmless mean here?','The tiny insects are harmless to people.','They are not likely to hurt people.',['They are not likely to hurt people.','They are hard to find.','They are always hungry.'],'-less 在 harmless 中表明没有危害。'],
    ['spelling','writing','应用 -ful 的拼写','写出 help 加 -ful 后的单词。','','helpful',[],'形容词后缀 -ful 只写一个 l。'],
    ['context','reading','依据实际结果选正确派生词','噪声已造成听力损伤。哪句描述符合？','','The noise was harmful.',['The noise was harmful.','The noise was harmless.','The noise was helpful.'],'造成损伤用 harmful。'],
    ['limit','reading','识别词形规则不保证存在常用配对词','想表达“没有家”。哪句自然？','','They became homeless.',['They became homeless.','They became homeful.','They became harmful.'],'homeless 是常用词，表示没有家可住。'],
    ['infer','reading','用目的判断 useless 的适用范围','“The survey is useful for finding out which route people prefer, but useless for counting how many people actually travel.” 哪项符合这句话？','','问卷能提供路线偏好，不能用来统计实际出行人数。',['问卷能提供路线偏好，不能用来统计实际出行人数。','问卷对两项目的都没有帮助。','问卷能统计实际出行人数。'],'useful 和 useless 分别评价对不同目的的适用性，不能只用一个词评价整份问卷。']
  ]);
  const libraryTour = 'Welcome to the library. Today we’ll start upstairs, where you can leave your coats. If you need a locker, ask at the front desk. Please keep your library card with you. After the tour, you can use the study room, but food is only allowed in the café.';
  add({
    id:'a2-listen-library-instructions',level:'A2',module:'listening',cat:0,title:'听懂导览中适用对象不同的指示',
    objective:'从简短公共场所导览中找出地点、适用条件、随身物品及场地限制。',
    definition:'Public instructions tell visitors what to do and where｜公共场所指示说明参观者该做什么以及在哪里做。',
    notes:'先听地点和顺序，再听 if、please、only。if 后说明这条指示对谁适用，only 限制可做某事的地方。',
    example:'If you need a map, ask at the desk. Keep your ticket with you.',
    collocations:['leave your coat','ask at the front desk','keep your card with you'],
    pitfalls:'听见 locker 时别漏掉 if；并非每位访客都要使用储物柜。',
    related:['b1-sequence-a-procedure'],levelReason:'场景熟悉、用词具体，答案可从短句直接取得。',
    sources:['https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search'],
    speaking:{prompt:'给访客一条有条件的指示和一条随身携带的指示。',model:'If you need a map, ask at the desk. Keep your ticket with you.',checks:['点明谁适用','说明要带什么']},
    writing:{prompt:'写出两条简短规则：食物只能在咖啡厅吃，读者证要随身携带。',model:'Eat in the café only. Keep your library card with you.',checks:['地点限制准确','物品与动作明确']}
  },[
    ['start','listening','辨认导览起点','导览从哪里开始？',libraryTour,'楼上。',['楼上。','服务台。','咖啡厅。'],'start upstairs 标出起点。'],
    ['condition','listening','筛选适用对象','谁需要去服务台询问？',libraryTour,'需要储物柜的访客。',['需要储物柜的访客。','所有访客。','只想用自习室的访客。'],'if you need a locker 限定对象。'],
    ['carry','listening','区别寄放与携带','哪样东西被明确要求随身携带？',libraryTour,'读者证。',['读者证。','外套。','储物柜钥匙。'],'keep your library card with you 明确说明应随身携带什么。'],
    ['sequence','listening','定位使用场地的时间','广播说什么时候可以使用自习室？',libraryTour,'导览结束后。',['导览结束后。','只在导览开始前。','办理储物柜手续时。'],'after the tour 给出可使用的时间。'],
    ['restriction','listening','把地点限制应用到实际选择','你想在自习室吃三明治。按指示应去哪？',libraryTour,'咖啡厅。',['咖啡厅。','自习室。','楼上的外套寄放处。'],'food is only allowed in the café 排除了其他地点。']
  ]);

  const gardenMeeting = 'We asked residents whether they would prefer a bigger play area or more benches. More people chose benches. However, most replies came from the two buildings nearest the garden, so we shouldn’t assume that the whole neighbourhood agrees. My suggestion is to keep the current layout for now, and ask families on the other streets before we order anything.';
  add({
    id:'b2-listen-evidence-and-proposal',level:'B2',module:'listening',cat:0,title:'听辨会议中的调查结果、限制与提案',
    objective:'在相连的口头发言中分离调查发现、样本限制和行动建议。',
    definition:'Evidence, limitation and proposal｜证据、限制及建议采取的行动。',
    notes:'先辨认调查问题与结果，再听 however 后的限制。suggestion、for now 和 before 帮助判断哪些行动被建议、何时才执行。',
    example:'The pilot was popular. However, it involved only one class, so we should ask the others first.',
    collocations:['most replies','the current layout','for now'],
    pitfalls:'较多人选某一方案并不表示所有人赞成，也不表示已经作了购买决定。',
    related:['b2-read-claim-versus-measure','b2-listen-for-review-priorities'],levelReason:'必须在连续发言中区分观点、依据、限制和有条件的下一步。',
    sources:['https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search'],
    speaking:{prompt:'用三句话口头报告某项小型调查：先说趋势，再说样本限制，最后提一个后续行动。',model:'Most pupils in one class preferred the morning slot. We haven’t asked the other classes. Let’s ask them before we book a room.',checks:['陈述实际发现','指出样本限制','建议与限制相符']},
    writing:{prompt:'用三行会议简记分别记下调查结果、限制和建议。',model:'Replies favoured benches. Most came from two nearby buildings. Ask residents on other streets before ordering.',checks:['不夸大结果','建议有前后次序']}
  },[
    ['finding','listening','从问卷选项中辨认占优方案','较多受访者选了什么？',gardenMeeting,'增加长椅。',['扩大游乐区。','增加长椅。','立即关闭花园。'],'More people chose benches 说明两案中的较多选择。'],
    ['coverage','listening','追踪代表性限制的具体依据','说话者为什么不把结果推广到整个社区？',gardenMeeting,'大多数答复来自离花园最近的两栋楼。',['大多数答复来自离花园最近的两栋楼。','所有街道答复数一样。','调查没有收到答复。'],'however 引出的地理集中说明样本覆盖有限。'],
    ['temporary','listening','区分暂行方案与永久决定','for now 对提案有什么作用？',gardenMeeting,'保留现有布局是暂时安排。',['保留现有布局是暂时安排。','新布局已获永久批准。','会议当天必须购买长椅。'],'for now 表明现阶段的安排，给后续决策留下空间。'],
    ['prerequisite','listening','提取采购前的建议步骤','说话者建议先做什么，再考虑下单？',gardenMeeting,'征询其他街道家庭的意见。',['征询其他街道家庭的意见。','马上订购最便宜的长椅。','让邻近两栋楼重填同一张问卷。'],'ask families on the other streets before we order anything 给出行动顺序。'],
    ['minutes','listening','挑选保留态度和限制的会议纪要','哪条纪要同时保留调查倾向和说话者的态度？',gardenMeeting,'答复较偏向长椅，建议扩大征询后再作采购决定。',['社区一致要求购买长椅，已批准下单。','答复较偏向长椅，建议扩大征询后再作采购决定。','没有人提到长椅或购买方案。'],'正确纪要保留趋势，也保留说话者提出的进一步询问。']
  ]);
  add({
    id:'b1-link-example-to-claim',level:'B1',module:'discourse',cat:0,title:'用实例支持段落里的概括',
    objective:'判断例子具体支持哪项概括，分辨实例、结果与反例。',
    definition:'A supporting example shows one specific case of a broader claim｜支持性实例用具体情况说明较广的观点。',
    notes:'先写概括，再问下一句能否给出属于该概括的具体情况。for example 引出实例，as a result 引出结果。实例可说明一种可能性；单一实例通常不足以证明普遍性。',
    example:'The club offers activities for beginners. For example, new members can join a short workshop on Saturday.',
    collocations:['for example','one example is','as a result'],
    pitfalls:'有共同话题并不等于有支持关系。写活动便宜时，只说明开放时间并不能支持这个观点。',
    related:['a2-but-because-links','b2-read-claim-versus-measure'],levelReason:'在短段落中辨认具体事实和熟悉主题的概括关系。',
    sources:['https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search'],
    speaking:{prompt:'向同学说一个校园设施对新生有帮助的原因，并举一项可核实的服务。',model:'The student centre helps new pupils find their way. For example, volunteers give short tours on Monday.',checks:['先说概括','实例能说明概括']},
    writing:{prompt:'写两句推荐图书馆活动，第二句用实例支持第一句。',model:'The library runs activities for young children. For example, it offers a picture-book session on Friday mornings.',checks:['第二句具体','两句的对象一致']}
  },[
    ['example','reading','把抽象评价匹配到可核实的例子','哪句最能支持“这个展览考虑了视力不佳的访客”？','','It offers large-print descriptions beside each display.',['It offers large-print descriptions beside each display.','It closes at five every day.','It opened in the town centre last May.'],'大字说明直接体现对视力不佳访客的支持。'],
    ['marker','writing','选出实例与结果之间的正确衔接词','填入 for example 或 as a result。','Several snacks are sold without plastic wrappers. ___, you can buy loose apples.','for example',[],'散装苹果是已有类别的一个实例。'],
    ['claim','reading','从具体实例倒推适当范围的概括','总结句之后是 “For example, the museum loans stools to visitors who need to sit down.” 哪句适合作为总结句？','','The museum offers practical support to visitors.',['The museum offers practical support to visitors.','The museum sells kitchen furniture.','Every visitor must book a guided tour.'],'借用座椅属于为访客提供实际帮助。'],
    ['contrast','reading','识别看似相关但支持另一观点的证据','要支持“在线表单能节省申请时间”，哪一项信息最贴切？','','Most applicants took fewer minutes online than on paper.',['Most applicants took fewer minutes online than on paper.','Most applicants liked the colour of the online form.','The paper form has several pages of guidance.'],'用时比较直接对应节省申请时间。'],
    ['overclaim','reading','避免把单一实例当作普遍结论','一位顾客报告在午休收到回复。它能说明什么？','','至少这一位顾客在午休收到了回复。',['至少这一位顾客在午休收到了回复。','每一位顾客都在午休前收到回复。','服务团队只在午休时工作。'],'单一案例能说明特定事件发生，不能代表所有时段或顾客。']
  ]);
  add({
    id:'b1plus-on-the-same-page',level:'B1+',module:'idiom',cat:0,title:'用 on the same page 确认大家理解一致',
    objective:'依据后文判断团队是否共享理解，并用复述确认计划的细节。',
    definition:'be on the same page = share an understanding or agree about something｜对事项有共同理解或看法。',
    notes:'在团队讨论中，on the same page 可涉及计划的理解或方针的一致。后接 about 可以说明一致的范围。提出核对问题后，应明确复述要确认的事项。',
    example:'Before we print the leaflet, are we on the same page about the start time?',
    collocations:['be on the same page','get everyone on the same page','on the same page about the plan'],
    pitfalls:'就一个步骤理解一致，并不保证所有细节都已决定。遇到翻书、页码等语境时也可能是字面意思。',
    related:['b1-interrupt-and-return-floor'],levelReason:'熟悉协作语境中理解习语及其适用范围，并能澄清分歧，暂拟 B1+。',
    sources:[dictionaryRoot+'page?q=be+on+the+same+page'],
    speaking:{prompt:'你以为海报周四完成，同伴却以为周五。先确认彼此理解，再问团队采用哪个日期。',model:'I don’t think we’re on the same page about the deadline. Are we aiming for Thursday or Friday?',checks:['指出分歧范围','请同伴确认明确日期']},
    writing:{prompt:'用一句团队短讯确认你们对预算已有一致理解，另一句说明地点待定。',model:'We’re on the same page about the budget. We still need to choose a venue.',checks:['一致范围限于预算','保留待定事项']}
  },[
    ['idiom','reading','在计划语境中匹配英文释义','What does “We’re on the same page about the budget” mean?','','We understand the budget in the same way.',['We understand the budget in the same way.','We have already paid every bill.','We published the budget in a book.'],'about the budget 指理解一致的事项。'],
    ['literal','reading','分辨具体页码所触发的字面解释','老师说：“Open your books at page twelve. Is everyone on the same page?” 第二句最直接在问什么？','','是否都翻到了第十二页。',['是否都翻到了第十二页。','是否都认同作者的观点。','是否买了同一版本的书。'],'明确的翻页动作和页码使字面义适用。'],
    ['pattern','writing','回忆习语中紧接 on 的冠词','补一个词，完成表示一致的习语。','Make sure everyone is on ___ same page before we start.','the',[],'固定说法是 on the same page。'],
    ['scope','reading','从并列句区分一致及待议事项','“We’re on the same page about the route, but we haven’t agreed on a meeting point.” 哪一项仍未决定？','','集合地点。',['集合地点。','行进路线。','两项都已确定。'],'but 后说明集合地点尚未达成一致。'],
    ['repair','reading','按实际分歧选择能促成澄清的回应','两人对配送日期说法不同。哪句最能让他们核对理解？','','Are we on the same page about delivery? I have Friday in my notes.',['Are we on the same page about delivery? I have Friday in my notes.','We’re on the same page, so there’s no need to check.','I’ve printed both delivery notes.'],'第一项提出核对并给出可供回应的日期。']
  ]);

  add({
    id:'b1-write-found-item-notice',level:'B1',module:'writing',cat:0,title:'写清招领启事，同时保留核对细节',
    objective:'写一则简短招领公告，提供地点、时间和认领方式，并保留一项识别细节供核对。',
    definition:'A found-item notice tells readers what was found and how to claim it｜招领启事说明失物及认领办法。',
    notes:'提供物品类别、大致时间与地点、可使用的联系渠道。保留一个识别细节；请认领人私下描述该细节，以核对归属。',
    example:'Found a scarf near the gym on Tuesday. Contact reception and describe its pattern to claim it.',
    collocations:['near the entrance','contact reception','describe the pattern'],
    pitfalls:'公告若已公布核对用的图案答案，认领人就可以照抄。用具体的联系办法替代 Contact me。',
    related:['a2-appointment-confirmation'],levelReason:'在熟悉校园场景写清相关事实、步骤及目的。',
    sources:['https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search'],
    speaking:{prompt:'向值班同学交代你找到的物品及认领办法。',model:'I found a scarf near the gym. If anyone comes for it, please ask them to describe the pattern.',checks:['说清物品及发现地点','交代核对办法']},
    writing:{prompt:'你周三在音乐室外捡到一把折叠伞，上面有独特的图案。写两至三句英文公告，请失主联系学校服务台并私下描述图案。读完后按下方四项准则自评，每项 0–2 分。',model:'I found a folding umbrella outside the music room on Wednesday. To claim it, contact the school office and describe the pattern.',checks:['写明物品、时间和发现地点','给出可执行的联系渠道','请认领人描述图案','未公布图案本身']}
  },[
    ['details','reading','识别对认领最有用的事实','招领公告的首句应提供哪组信息？','','物品类别、发现时间及地点。',['物品类别、发现时间及地点。','发现者喜欢的颜色、年龄及座位。','服务台的历史和建筑照片。'],'物品、时间和地点帮助读者判断可能是自己的失物。'],
    ['opening','reading','依据题设选择准确开头','你周三在音乐室外捡到一把折叠伞。哪句合适？','','I found a folding umbrella outside the music room on Wednesday.',['I found a folding umbrella outside the music room on Wednesday.','I lost a folding umbrella inside the music room on Wednesday.','I’m looking for an umbrella I left outside on Friday.'],'found 与招领目的相符，地点和时间也与题设一致。'],
    ['action','writing','补全联系渠道的通知用语','补一个动词，表示与学校服务台取得联系。','To claim the umbrella, ___ the school office.','contact',[],'contact the school office 直接告诉读者该联系谁。'],
    ['verification','reading','修订会公开核对答案的认领指示','失主需要提供包上的独特图案。哪项指示达成目的且保留图案答案？','','Please describe the pattern on the bag when you contact reception.',['Please describe the pattern on the bag when you contact reception.','Tell reception it has two purple stars, as shown here.','Say that the bag is yours, with no further details.'],'请认领人描述图案，公告本身不公开答案。'],
    ['checklist','reading','按写作标准定位遗漏的信息','“Found a water bottle outside the hall on Friday. Please describe its sticker to claim it.” 哪项关键信息还缺少？','','到哪里或找谁认领。',['到哪里或找谁认领。','物品是什么。','在哪一天发现。'],'草稿已写物品、时间地点及核对细节，尚未给出联系渠道。']
  ]);
  const refillNotice = '补水站设在体育馆东门旁。请自带水瓶；现场不提供杯子。补水免费，但体育馆内的自助机饮料需另付费。';
  add({
    id:'b1-relay-refill-information',level:'B1',module:'mediation',cat:0,title:'把补水公告转告英语访客',
    objective:'将中文公告中的地点、准备要求和费用范围转成访客能据此行动的英语。',
    definition:'Relay relevant details across languages｜把与听者需求相关的细节准确转述为另一种语言。',
    notes:'先判断访客现在需要知道什么。明确区分免费补水和付费购饮料，保留没有杯子的限制。可用简短常用词，避免逐字硬译。',
    example:'The refill station is by the east entrance. Bring a bottle because there are no cups.',
    collocations:['refill a bottle','by the east entrance','pay for drinks'],
    pitfalls:'原公告只说明两种饮水方式；不能推断自助机接受哪种付款方式。',
    related:['b1-relay-an-event-change','a2-relay-meal-options'],levelReason:'在熟悉场所跨语言传递清楚的事实和行动要求，参照 CEFR B1 的 relaying specific information。',
    sources:['https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search'],
    speaking:{prompt:'一名英语访客没有杯子，问能否免费取水。根据公告口头解释地点、费用和需要带的物品。',model:'You can refill a bottle for free by the east entrance, but there are no cups. Bring your own bottle.',checks:['说明免费项目','说出地点','说明没有杯子并提醒带瓶']},
    writing:{prompt:'给在自助机旁的英语访客写两句说明，比较补水和买饮料。',model:'You pay for drinks from the machine. If you have a bottle, you can refill it for free by the east entrance.',checks:['区分两种方式的费用','保留地点和自带瓶条件']}
  },[
    ['location','reading','选出给到访者的准确方向','访客问在哪里补水。哪句可以转告？',refillNotice,'The refill station is by the east entrance.',['The refill station is by the east entrance.','The refill station is beside the vending machine.','The refill station is at the west entrance.'],'东门旁对应 by the east entrance；公告未说售卖机旁可补水。'],
    ['preparation','reading','将缺少现场用品转成行动指示','访客问需要带什么。哪句保留关键条件？',refillNotice,'Bring your own bottle. Cups aren’t provided.',['Bring your own bottle. Cups aren’t provided.','Ask staff for a free cup.','Leave your bottle at the entrance.'],'公告要求自带水瓶并指出没有杯子。'],
    ['fee','writing','用英语区分免费服务和付费项目','用一个词补全免费服务的说明。',refillNotice+' Refilling your bottle is ___ of charge.','free',[],'free of charge 表示不收费，指补水。'],
    ['unknown','reading','辨认应明说尚不清楚的细节','访客只有现金，问售卖机能否用现金。怎样转告最准确？',refillNotice,'The notice doesn’t say what payment methods the machine accepts.',['The notice doesn’t say what payment methods the machine accepts.','It takes cash only.','You must pay by card.'],'公告说明须付费，未列支付方式。'],
    ['summary','reading','选择能保留关键信息的短信','访客已在东门，带了水瓶，想了解两种方式的费用。哪句最切合提问？',refillNotice,'Refills are free, but you pay for drinks from the machine.',['Refills are free, but you pay for drinks from the machine.','Both refills and machine drinks are free.','There are cups at the machine, but water costs extra.'],'准确区分补水免费与自助机收费。']
  ]);

  add({
    id:'b1plus-neutral-follow-up',level:'B1+',module:'register',cat:0,title:'在跟进消息中陈述已知事实并询问进度',
    objective:'针对未到的文件或回复，写出不预设过失、便于对方回答的跟进语。',
    definition:'A neutral follow-up checks the status without assigning blame｜中性跟进询问进度，避免未经证实的责备。',
    notes:'先说可核实的情况，再问具体进度或时间。写 I haven’t received the file yet 仅陈述自己尚未收到；写 You forgot to send it 推断了原因。',
    example:'I haven’t received the revised menu yet. Could you let me know when it will be ready?',
    collocations:['follow up on an email','haven’t received it yet','let me know when'],
    pitfalls:'礼貌用语不能抵消无依据的指责。若确有截止时间，应直接说明并提供实际背景。',
    related:['b1-polite-requests','b1-ask-for-more-time'],levelReason:'要根据协作关系辨别句子暗示的责任，并能选择具体、中性的跟进，暂拟 B1+。',
    sources:['https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search'],
    speaking:{prompt:'会议快开始而你尚未收到议程。向同事确认议程何时能发出。',model:'I haven’t received the agenda yet. Could you let me know when it’ll be available?',checks:['说的是已知情况','清楚询问预计时间']},
    writing:{prompt:'向同事跟进未收到的表格，说明你周三要用，语气中性。',model:'I haven’t received the form yet, and I need it for Wednesday’s session. Could you let me know when it will be available?',checks:['没有推断迟发原因','解释周三的实际需求','询问具体进度']}
  },[
    ['fact','reading','识别可由发信人直接证实的情况','你查过邮箱并确认没有收到草稿。哪句只陈述这个事实？','','I haven’t received the draft yet.',['I haven’t received the draft yet.','You clearly forgot to send the draft.','You chose to send the draft to someone else.'],'第一项说明收到与否，其他两项推断了原因。'],
    ['request','reading','选择能回答具体进度的问题','你需要知道文件预计何时准备好。哪句询问这项信息？','','Could you let me know when the file will be ready?',['Could you let me know when the file will be ready?','Could you tell me why everyone is late again?','Can you read the file when you get a minute?'],'第一项直接询问预计完成的时间。'],
    ['word-order','writing','填写间接问句中表达时间的连接词','在空格填一个词，使句子询问发送时间。','Could you tell me ___ you expect to send the list?','when',[],'when 引出预计发送的时间，问句部分保留 you expect 的语序。'],
    ['deadline','reading','添加与共同工作有关的截止说明','你周二下午要交印刷名单。哪句中性地说明这一点？','','I’ll need the list by Tuesday afternoon to send it to the printer.',['I’ll need the list by Tuesday afternoon to send it to the printer.','Anyone responsible would have sent it days ago.','It would be convenient to have the list at some point.'],'第一项写明期限与工作用途，且没有指责。'],
    ['channel','reading','选择能帮助对方排查的跟进信息','同事说昨天已发送附件。你查不到。哪句最能帮助核对渠道？','','Could you confirm which email address you sent it to?',['Could you confirm which email address you sent it to?','Please admit you never sent it.','I know you’ve deleted the attachment.'],'核对地址有助于排查，而其余选项断定未经证实的情况。']
  ]);
  add({
    id:'b1-afford-cost-and-risk',level:'B1',module:'vocabulary',cat:0,title:'区分 afford 的金钱义和后果义',
    objective:'从语境判断 afford 说的是经济负担还是某种后果能否承受。',
    definition:'can afford = have enough money or time, or be able to do something without serious problems｜负担得起；做某事不会造成难以承受的问题。',
    notes:'can afford a repair 强调付得起。We can’t afford to miss the last bus 可以表示错过的后果难以承受，不一定是在讨论钱。afford 可接名词或 to + 动词。',
    example:'We can afford the tickets, but we can’t afford to arrive after the doors close.',
    collocations:['afford the rent','afford to replace it','can’t afford to wait'],
    pitfalls:'can’t afford to do 不等于物理上不能做。先看场景给出的后果。',
    related:['b1-have-difficulty-doing'],levelReason:'先理解熟悉购物情境，再通过明确后果辨认非金钱义。',
    sources:[dictionaryRoot+'afford'],
    speaking:{prompt:'告诉同伴新椅子太贵，但你们不能继续等，因为旧椅子不安全。',model:'We can’t afford new chairs, but we can’t afford to wait either. The old ones aren’t safe.',checks:['两种 afford 用法各出现一次','说明等待的后果']},
    writing:{prompt:'用一句话说明你付得起车票，但不能错过末班车。',model:'I can afford the ticket, but I can’t afford to miss the last bus.',checks:['票价用名词补语','错过末班车用 to 加动词']}
  },[
    ['money','reading','辨认预算导致的限制','“I like the coat, but I can’t afford it this month.” What is the problem?','','The coat costs more than the speaker can spend.',['The coat costs more than the speaker can spend.','The speaker cannot wear coats at work.','The shop will sell the coat only next month.'],'这句话的 can’t afford it 指负担不起购买成本。'],
    ['risk','reading','通过后果辨认非金钱义','“We can’t afford to miss the call. It’s our only chance to explain the delay.” 此处为什么不能错过？','','错过就失去解释延误的机会。',['错过就失去解释延误的机会。','接听需要付费。','电话响声太小。'],'第二句给出无法承受的实际后果。'],
    ['pattern','writing','辨认 afford 后动词所需的 to','填入一个词。','Can we afford ___ replace the broken screen?','to',[],'afford 后接动词时用 to replace。'],
    ['contrast','reading','判断同一句中哪项负担得起','“We can afford the parts, but not the labour.” 哪一项在预算内？','','零件费用。',['零件费用。','人工费用。','零件和人工费用。'],'but not the labour 省略了 we cannot afford，人工不在预算内。'],
    ['paraphrase','reading','用风险义提出一项具体的安排','你们负担得起两种车票，但末班车稍有延误就会错过接驳。哪句准确说明应选较早的车？','','We can afford either ticket, but we can’t afford to miss the connection. Let’s take the earlier bus.',['We can afford either ticket, but we can’t afford to miss the connection. Let’s take the earlier bus.','We can’t afford either ticket, so let’s buy one for the later bus.','Both tickets cost too much, even if we catch the connection.'],'票价在预算内，换乘风险才是选早班车的原因。']
  ]);

  add({
    id:'b1plus-meet-miss-extend-deadline',level:'B2',module:'collocation',cat:2,title:'用 meet、miss 和 extend 说明期限状态',
    objective:'根据交付时间和有无正式变更，区分如期完成、错过期限和延长时限。',
    definition:'meet a deadline = finish by it; miss a deadline = finish late or fail to finish by it; extend a deadline = move it later｜按时、错过、延后期限。',
    notes:'先确认当前有效期限，再判断工作完成时间。ask for an extension 是提出请求；extend the deadline 表示实际延后。by Friday 可包含星期五，具体时刻由通知确定。',
    example:'We asked for an extension on Tuesday. Until it was approved, we still had to meet the Friday deadline.',
    collocations:['meet a deadline','miss the deadline','extend the deadline'],
    pitfalls:'一方提出延期并不表示期限已改变。met 是 meet 的过去式。',
    related:['b1-ask-for-more-time','b1plus-neutral-follow-up'],levelReason:'Cambridge 将 deadline 列为 B2；任务结合期限变动、已发生的交付和待确认延期。',
    sources:[dictionaryRoot+'deadline',dictionaryRoot+'extension'],
    speaking:{prompt:'向同事说明延到周一的请求尚未批准，你们仍以周五为截止日。',model:'We’ve asked for an extension to Monday, but it hasn’t been approved. We still need to meet the Friday deadline.',checks:['区分申请和批准','明确有效期限']},
    writing:{prompt:'写两句说明你们错过了原期限，但校务处已把下一项任务延到周四。',model:'We missed the original deadline. The office has extended the deadline for the next task to Thursday.',checks:['两项任务没有混淆','动词搭配正确']}
  },[
    ['completed','reading','把完成时间与明确的截止时刻比较','周三 17:00 截止，小组 16:45 提交。哪句准确？','','The group met the deadline.',['The group met the deadline.','The group missed the deadline.','The group extended the deadline.'],'提交早于截止时刻，因此是 meet 的过去式 met。'],
    ['form','writing','区分延期后的新日期和延长的时长','用一个以 t 开头的介词表示 Friday 是新的截止日。','The office extended the deadline ___ Friday.','to',[],'to Friday 表示新的截止日。若说明延长了多少时间，可写 by two days 等时长。'],
    ['change','reading','区分延长和提醒','负责人宣布交付由本周二改为本周五，哪句准确？','','The manager extended the deadline to Friday.',['The manager extended the deadline to Friday.','The manager met the deadline on Friday.','The manager shortened the deadline to Friday.'],'周五晚于周二，宣布变更的人延长了期限。'],
    ['pending','reading','判断延长申请对期限的实际效力','“We’ve asked for an extension, but nobody has approved it. Until then, the Friday deadline stands.” 哪项仍成立？','','原期限还有效。',['原期限还有效。','延期申请一提出就批准了。','提交期限已经取消。'],'尚未批准，并无期限变更的依据。'],
    ['diagnose','reading','从错过期限推断可确定的情况','“They missed the deadline but sent the report the next morning.” 可以确定什么？','','报告最终送出，但没有按时交。',['报告最终送出，但没有按时交。','报告按时收到，只是之后重新发送。','期限先正式延到了次日。'],'missed 给出迟交结论，but 后说明报告实际送出。']
  ]);
  add({
    id:'a2-present-agreement-head-noun',level:'A2',module:'grammar',cat:4,title:'用主语中心词判断一般现在时的单复数',
    objective:'在主语包含地点或所属短语时，找出决定动词形式的人或事物。',
    definition:'Subject–verb agreement｜动词形式与主语的人称和数一致。',
    notes:'在 the box of keys 中，中心词是 box；of keys 说盒子里有什么。用 is。主语为复数 these boxes 时用 are。一般现在时普通动词也要看中心词，如 opens / open。',
    example:'The list of names is on the desk. The files in the drawer are ready.',
    collocations:['a list of names','a box of keys','the files in the drawer'],
    pitfalls:'不要因为靠近动词的名词是复数就选 are。先问句子要描述哪个东西。',
    related:['a1-present-simple-routine','a1-room-inventory'],levelReason:'以熟悉物品、位置和常见现在式为基础，主语只有一层修饰。',
    sources:[grammarRoot+'noun-phrases-noun-phrases-and-verbs','https://writing.wisc.edu/handbook/grammarandstyle/subjectverb/'],
    speaking:{prompt:'告诉同伴钥匙盒的位置，以及抽屉里的文件已经备好。',model:'The box of keys is on the table. The files in the drawer are ready.',checks:['box 用 is','files 用 are']},
    writing:{prompt:'写两句：窗边的门每天九点开，走廊的窗户九点开。',model:'The door by the window opens at nine. The windows in the hall open at nine.',checks:['door 用 opens','windows 用 open']}
  },[
    ['head','reading','定位被描述的主要物品','“The basket of towels is on the shelf.” 哪个词决定 is？','','basket',['basket','towels','shelf'],'主语说的是一个 basket，of towels 说明内容。'],
    ['be','reading','用谓语和主语中心词找回丢失的句子开头','标签末尾只剩 “on the tray are clean.” 哪项能补在句首？','','The cups',['The cups','The cup','The box of cups'],'are 要与复数中心词 cups 一致；cup 和 box 都是单数。'],
    ['verb','reading','为带修饰语的单数主语选择普通动词形式','哪句能作为每天的固定营业信息？','','The shop near the flats opens at eight.',['The shop near the flats opens at eight.','The shop near the flats open at eight.','The shop near the flats opening at eight.'],'shop 是第三人称单数，用 opens。'],
    ['repair','reading','纠正复数主语吸引单数形式的错误','把 “The windows of the library needs cleaning” 改正确。','','The windows of the library need cleaning.',['The windows of the library need cleaning.','The windows of the library needs cleaning.','The windows of the library needing cleaning.'],'主语是 windows，使用 need；library 只说明所属。'],
    ['change','writing','主语变复数时同步改变谓语','将 The bag of apples is heavy 改为说这些袋子重，只填一个词。','These bags of apples ___ heavy.','are',[],'主语由一个 bag 变成复数 bags，is 相应改成 are。']
  ]);

  add({
    id:'a2plus-mustnt-or-dont-have-to',level:'B1',module:'grammar',cat:4,title:'区分禁止和没有必要',
    objective:'根据规则场景判断动作是被禁止，还是可以自由选择。',
    definition:'mustn’t marks prohibition; don’t have to marks lack of obligation｜mustn’t 表示禁止，don’t have to 表示没有义务。',
    notes:'You mustn’t enter 表示不能进去。You don’t have to enter 表示没有进去的义务，本句本身并未禁止进入。两种结构都用动词原形。',
    example:'You mustn’t take photos in the hall. You don’t have to leave your phone at the desk.',
    collocations:['mustn’t park here','don’t have to pay','don’t have to print the ticket'],
    pitfalls:'不要把 must 的否定形式当成“没有必要”的默认译法。判断规则是在限制行为还是取消义务。',
    related:['a2-listen-library-instructions','b1-unless-real-condition'],levelReason:'参照 British Council B1–B2 许可与义务教材，以熟悉场景中的基本对比归入 B1。',
    sources:[grammarRoot+'must','https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-permission-obligation'],
    speaking:{prompt:'说明访客不能带宠物进展厅，但不必提前预约。',model:'You mustn’t bring pets into the gallery. You don’t have to book in advance.',checks:['宠物是禁止项','预约是非必需项']},
    writing:{prompt:'给同学写两句规则：不准离开校门，但不必穿运动服。',model:'You mustn’t leave the school grounds. You don’t have to wear sports clothes.',checks:['分别表达禁止和非必需','两处使用原形']}
  },[
    ['sign','reading','把禁止性标志改写成情态动词句','“No parking in front of this gate.” 哪句意思相同？','','You mustn’t park in front of this gate.',['You mustn’t park in front of this gate.','You don’t have to park in front of this gate.','You must park in front of this gate.'],'No parking 是禁止，不是免除停车义务。'],
    ['option','reading','从非强制要求推断实际可选项','“You don’t have to bring lunch. You can bring your own or buy it here.” 哪项符合规则？','','你可以自己带午餐。',['你可以自己带午餐。','不允许从外面带午餐。','不买午餐就不能参加。'],'第二句明确提供两种选择，don’t have to 说明自带不是义务。'],
    ['structure','writing','补出否定义务结构中的固定成分','填一个词，使句子表示教师给每人一本书，因此不必购买。','You don’t have ___ buy the book.','to',[],'don’t have to buy 表达没有购买义务。'],
    ['correction','reading','纠正将禁止误读为可选的转述','场馆公告说不能把湿雨伞带进展厅。访客却理解成可以带也可以不带。哪一句能纠正这个误解？','','You mustn’t take wet umbrellas into the gallery.',['You mustn’t take wet umbrellas into the gallery.','You don’t have to take wet umbrellas into the gallery.','You must take wet umbrellas into the gallery.'],'原公告禁止带入，mustn’t 保留这一限制；don’t have to 只取消义务。'],
    ['both','reading','在一条说明中分别运用两种规则','可以自带水，休息区也卖水。只能在休息区饮水，走廊禁止饮水。哪项行动符合规则？','','不带水，到休息区买水并在那里喝。',['不带水，到休息区买水并在那里喝。','在走廊喝自己带的水。','在走廊喝买来的水。'],'带水是可选项，走廊饮水则不分水的来源，一律禁止。']
  ]);
  add({
    id:'a1-listen-ship-and-sheep',level:'A1',module:'pronunciation',cat:1,title:'听辨 ship 和 sheep 的元音',
    objective:'用常见词辨认 /ɪ/ 与 /iː/，并录音检查目标词是否清楚。',
    definition:'The vowels /ɪ/ and /iː/ distinguish words such as ship and sheep｜两个元音可以区分意思不同的词。',
    notes:'以常见英音标记为例，/iː/ 比 /ɪ/ 的舌位更高、更靠前。时长有帮助，但不要只靠拉长声音判断。先听，再查单词和口形。',
    example:'ship /ʃɪp/；sheep /ʃiːp/。',
    collocations:['on a ship','a field of sheep','sit on a seat'],
    pitfalls:'拼写字母不一定对应固定音。不能仅凭 i 或 ee 就判断所有新词。',
    related:['a1-teen-ty'],levelReason:'在常见单音节词中辨认一个清楚的语音对比。',
    sources:[dictionaryRoot+'ship',dictionaryRoot+'sheep',dictionaryRoot+'sit',dictionaryRoot+'seat'],
    speaking:{prompt:'分别读 ship、sheep，再读 sit、seat。录音后随机回听每组，检查是否能分辨两词。',model:'ship, sheep; sit, seat',checks:['每组两个元音有区别','保持清楚的词尾','回听时能依声音辨认词']},
    writing:{prompt:'写出一组只改变元音就会变成另一个词的例子。',model:'sit → seat',checks:['元音为 /ɪ/ 和 /iː/','其他音不改变']}
  },[
    ['identify','listening','不靠句意辨认目标元音','录音中的单词是哪一个？','Sheep.','sheep',['sheep','ship','shop'],'录音的元音对应 sheep 的 /iː/；ship 是 /ɪ/。'],
    ['symbol','reading','用音标辨认另一个单词','/ʃɪp/ 对应哪一个单词？','','ship',['ship','sheep','shape'],'/ɪ/ 匹配 ship，/ʃ/ 和 /p/ 给出首尾音。'],
    ['pair','reading','辨认元音变化并保持辅音相同的词对','哪组只有 /ɪ/ 和 /iː/ 的元音差别？','','sit / seat',['sit / seat','sit / sheet','seat / seed'],'sit 和 seat 首尾辅音相同，其余组还改变了一个辅音。'],
    ['spelling','writing','把一个音形对照应用于拼写回忆','拼出表示“座位”、读作 /siːt/ 的英语单词。','','seat',[],'seat 含 /iː/；sit /sɪt/ 是动词“坐”。'],
    ['strategy','reading','判断回听时应比较哪项发音线索','你录了 ship 和 sheep。哪种回听方法更合适？','','比较两个元音的音质，并参考时长。',['比较两个元音的音质，并参考时长。','只检查末尾的 /p/。','只按哪个词整体更响来判断。'],'两个词尾都是 /p/，音量也不能区分词义。']
  ]);

  add({
    id:'a2-sounds-of-plural-s',level:'A2',module:'pronunciation',cat:1,title:'辨认规则复数词尾的 /s/、/z/、/ɪz/',
    objective:'根据名词最后一个声音判断复数词尾，并听辨是否增加音节。',
    definition:'Regular plural endings can sound like /s/, /z/ or /ɪz/｜规则复数词尾有三种常见读法。',
    notes:'在 /s z ʃ ʒ tʃ dʒ/ 后通常加一个音节 /ɪz/。其他清辅音后读 /s/，其他浊音后读 /z/。以所听见的词尾为准，如 book、pen、watch。',
    example:'books /s/、pens /z/、watches /ɪz/。',
    collocations:['two books','three pens','four watches'],
    pitfalls:'不能只看最后一个字母判断。如 cakes 的 e 不发音，词干最后的声音是 /k/。',
    related:['a1-form-regular-plurals','b1-past-ed-endings'],levelReason:'在熟悉复数名词中辨认并迁移一个常见语音规则。',
    sources:[dictionaryRoot+'book',dictionaryRoot+'pen',dictionaryRoot+'watch'],
    speaking:{prompt:'读出 two books、three pens 和 four watches，回听并判断哪一个名词增加音节。',model:'two books; three pens; four watches',checks:['watches 有额外音节','区分 books 与 pens 的词尾','复数词尾清楚可听']},
    writing:{prompt:'为 cups、bags、boxes 的词尾标注三种读法。',model:'cups /s/; bags /z/; boxes /ɪz/',checks:['按单词末音分类','只给 boxes 标注增加音节']}
  },[
    ['syllable','listening','听辨复数名词是否多一个音节','只数录音中名词的音节。听到了几个？','Watches.','两个。',['一个。','两个。','三个。'],'watches 在 watch 的 /tʃ/ 后增加一个音节。'],
    ['unvoiced','reading','根据清辅音预测复数词尾','cup 的末音是 /p/。cups 的复数词尾怎么读？','','/s/',['/s/','/z/','/ɪz/'],'/p/ 是非咝音的清辅音，复数词尾读 /s/。'],
    ['voiced','writing','从浊辅音迁移到新词','bags 的 /g/ 后，复数词尾读什么？只填写一个 IPA 字母。','','z',[],'/g/ 是非咝音的浊辅音，后面接 /z/。'],
    ['sound','reading','用发音排除拼写末字母的误导','cake 的结尾字母是 e。决定 cakes 词尾读法的是哪个声音？','','/k/',['/k/','/e/','/s/'],'cake 末尾的 e 不发音，词干最后一个声音是 /k/。'],
    ['transfer','reading','从例词迁移到另一个要增加音节的词','哪组的两个复数词都比各自的单数多一个音节？','','boxes / brushes',['boxes / brushes','pens / brushes','cups / bags'],'box 末音是 /s/，brush 末音是 /ʃ/，两者都加 /ɪz/。']
  ]);
  add({
    id:'a2plus-look-up-information',level:'B1',module:'phrasal',cat:1,title:'用 look up 查询资料并放对代词位置',
    objective:'区分查资料与寻找物品，并在可分离结构中把代词放在动词与小品词之间。',
    definition:'look something up = find information in a source｜在资料来源里查找信息。',
    notes:'名词可放中间或后面，如 look the number up 或 look up the number。代词 it、them 放中间。look for the number 意义较广，可指寻找写有号码的东西。',
    example:'I don’t know the postcode. I’ll look it up on the official website.',
    collocations:['look up a word','look the address up','look it up online'],
    pitfalls:'查询义中不能说 look up it。look up 也可指抬头；看它是否有要查的信息宾语。',
    related:['a2-pick-up','a2-look-after-someone'],levelReason:'Cambridge 将查询义标为 B1；本课在日常资料查询任务中练习该义和可分离结构。',
    sources:['https://dictionary.cambridge.org/us/dictionary/english/look-up',grammarRoot+'phrasal-verbs'],
    speaking:{prompt:'同伴不懂菜单上的单词，请告诉他可以在字典里查。',model:'The menu has a word I don’t know. Let’s look it up in the dictionary.',checks:['说明资料来源','代词在 look 与 up 之间']},
    writing:{prompt:'用两句短讯说你还不知道邮编，会到官网查询。',model:'I don’t know the postcode yet. I’ll look it up on the official website.',checks:['it 指邮编','说明去哪里查']}
  },[
    ['meaning','reading','在资料场景辨认查询义','“I looked the address up on a map.” 说话者做了什么？','','在地图上查询地址。',['在地图上查询地址。','抬头看天花板。','把地址写到地图上。'],'地址是所查询的信息，地图是资料来源。'],
    ['order','reading','用代词替换宾语后保持正确词序','“Look up the postcode.” 将 the postcode 换成 it，哪句正确？','','Look it up.',['Look it up.','Look up it.','It look up.'],'代词 it 放在 look 和 up 之间。'],
    ['particle','writing','主动回忆查询义的小品词','用一个词补全。','I didn’t know her office number, so I looked it ___ online.','up',[],'look it up 指在网上查信息。'],
    ['physical','reading','判断抬头义与查询义的语境差别','“The children looked up when they heard a bird overhead.” 此处 looked up 是什么意思？','','抬头看。',['抬头看。','查询鸟的资料。','寻找遗失的鸟。'],'overhead 给出视线方向，句子没有要查的资料宾语。'],
    ['task','reading','为查询和寻物选择适当表达','同伴忘了营业时间，但知道官网有。哪句最贴切？','','Let’s look up the opening hours on the website.',['Let’s look up the opening hours on the website.','Let’s look up the restaurant’s address on the website.','Let’s look for the paper timetable we lost.'],'官网提供可查的营业时间，宜用 look up。']
  ]);

  add({
    id:'b1-depend-on-condition',level:'B1',module:'preposition',cat:3,title:'用 depend on 说明决定或结果受什么影响',
    objective:'理解和使用 depend on 引出影响因素，并辨别 on 后的名词或间接疑问结构。',
    definition:'depend on = be affected or decided by｜取决于、受……影响。',
    notes:'It depends on the weather 点出决定因素。It depends on whether it rains 把两种可能性放在 whether 结构里。直接说 It depends. 可暂时保留决定，但未说明因素。',
    example:'The trip depends on whether there are enough seats on the coach.',
    collocations:['depend on the weather','depend on availability','depend on whether'],
    pitfalls:'这里的 depend on 只说明关系，不报告实际结果。whether it rains 采用陈述式词序。也可见较正式的 depend upon。',
    related:['b1-unless-real-condition','b1-responsible-for'],levelReason:'在明确的日常计划中识别决定因素并选择介词或条件补语。',
    sources:[dictionaryRoot+'depend'],
    speaking:{prompt:'同伴想知道是否坐户外。说明决定取决于是否有空桌。',model:'It depends on whether there’s a table free outside.',checks:['使用 depend on','说出实际决定因素']},
    writing:{prompt:'写一句话告诉团员出发时间取决于大巴何时到。',model:'Our departure time depends on when the coach arrives.',checks:['使用 on','when 后主语在动词之前']}
  },[
    ['factor','reading','从说明中找出影响价格的变量','“The price depends on the number of guests.” 哪件事会影响价格？','','来宾人数。',['来宾人数。','来宾到场的时间。','会场地址。'],'on 后的 the number of guests 是决定因素。'],
    ['particle','reading','确认句中决定因素的方向','“The final room choice depends on the group size.” 哪句保留了决定方向？','','The group size affects which room we choose.',['The group size affects which room we choose.','The room we choose determines how many people are already in the group.','The room choice and group size are independent.'],'depends on 左侧是受影响的决定，右侧是影响因素。'],
    ['open','reading','区分尚待决定与已经确认','“It depends on whether the hall is free.” 这能确认什么？','','场地是否有空会影响决定。',['场地是否有空会影响决定。','场地已经确定有空。','场地一定要关闭。'],'whether 提出未定的两种可能，句子未报告实际结果。'],
    ['order','reading','选择正确的间接疑问结构','哪句能表达出发时间取决于大巴何时到？','','It depends on when the coach arrives.',['It depends on when the coach arrives.','It depends on when does the coach arrive.','It depends at when the coach arrives.'],'介词为 on，when 分句里用 the coach arrives 的陈述式语序。'],
    ['follow-up','reading','在对话中追问尚未说明的因素','朋友只说 “It depends.” 哪句能直接追问取决于什么？','','What does it depend on?',['What does it depend on?','Have you already booked it?','Does it happen every Friday?'],'What 指尚未知的因素，on 在疑问句中留在句末。']
  ]);
  const repairCafe = 'Saturday’s repair café runs from ten to three. You can arrive without booking if you want help with clothing. Please book a slot for small electrical items. We cannot accept anything larger than a microwave. Volunteers can help you find the fault, but they may need to refer you to a specialist. There is no charge for advice. Bring any replacement parts you already have.';
  add({
    id:'b1-read-repair-cafe-conditions',level:'B1',module:'reading',cat:0,title:'结合多条说明判断服务资格与实际承诺',
    objective:'在同一篇告示中区分预约条件、大小限制、费用和服务范围。',
    definition:'Reading service conditions means matching each instruction to the person or item it applies to｜阅读服务条件时，将每条规定与适用的人或物对应。',
    notes:'先找与你的物品类别有关的句子，再检查一般限制。can help 和 may need to refer 描述可能的服务过程，不能推成保证修好。',
    example:'Walk-ins are welcome for clothing. Book for electrical items. Items over the size limit cannot be accepted.',
    collocations:['book a slot','find the fault','refer someone to a specialist'],
    pitfalls:'免费建议不等于所有材料免费。可以到场也不等于一定能维修。',
    related:['a1-door-notices','b1-relay-refill-information'],levelReason:'阅读直接的生活服务告示并整合不同句子的条件。',
    sources:[cefr],
    speaking:{prompt:'告诉朋友未经预约能否去修裤子，再解释志愿者未必能完成什么。',model:'You don’t have to book for trousers. The volunteers can help find the problem, but they can’t promise to fix it.',checks:['预约条件适用裤子','未声称一定修好']},
    writing:{prompt:'用两句给带小台灯的访客说明预约和费用。',model:'Book a slot for your lamp. There’s no charge for advice.',checks:['小电器需预约','免费项目限于建议']}
  },[
    ['booking','reading','按物品类别应用预约规则','你想请人帮忙修夹克的拉链。你需要先预约吗？',repairCafe,'不用，衣物可直接带去。',['不用，衣物可直接带去。','需要，所有维修都必须预约。','不能，公告只接收电器。'],'clothing 对应可不预约的规则。'],
    ['limit','reading','在已预约的前提下应用全局尺寸限制','你预约了小电器时段，却带来明显大于微波炉的机器。哪一条仍适用？',repairCafe,'尺寸超限，活动不会接收。',['尺寸超限，活动不会接收。','预约后就能接收任何尺寸。','只要带零件便可取消尺寸限制。'],'预约条件与尺寸限制同时适用。'],
    ['promise','reading','识别保留项和不能保证的结果','志愿者无法在现场解决电器问题时，公告说明了什么可能性？',repairCafe,'可能建议你找专业人员。',['可能建议你找专业人员。','会免费换一台新机器。','保证当天修好。'],'may need to refer 说明可能转介。'],
    ['cost','reading','把免费的范围限制在明确列出的服务','下列哪一项被明确说明免费？',repairCafe,'维修建议。',['维修建议。','所有替换零件。','专业人员接手后的人工费。'],'no charge for advice 只说建议免费。'],
    ['checklist','reading','为特定访客综合两条行动信息','你带小电器，手头已有替换零件。哪项是合适的准备？',repairCafe,'先预约，再带上已有零件。',['先预约，再带上已有零件。','直接去，并把零件留在家。','先找专业人员，不必联系活动方。'],'电器需预约，公告还要求带上已有替换零件。']
  ]);

  add({
    id:'b1plus-result-or-next-event',level:'B1+',module:'discourse',cat:0,title:'区分段落中的因果与事件先后',
    objective:'判断后一事件是否确为前一事件的结果，并选择衔接语准确呈现证据。',
    definition:'A result follows because of a cause; a later event simply occurs after another event｜结果由原因造成，后来发生仅表明先后。',
    notes:'so、as a result 会让读者理解为有因果关系。later、after that 可以只说明顺序。如果手头只有两件事的时间，使用时间衔接语保留原有证据强度。',
    example:'The hall lost power, so the class moved outside. An hour later, the rain stopped.',
    collocations:['as a result','later that week','after that'],
    pitfalls:'“A 之后 B”不自动说明“A 导致 B”。有明示原因时也要确认 so 连接的是正确的两件事。',
    related:['a2-but-because-links','b1-link-example-to-claim'],levelReason:'在篇章层面比较时间与因果，并改写可能误导的衔接。',
    sources:[cefr],
    speaking:{prompt:'描述一次活动：停电导致活动搬出去，后来公交车到站。用不同方式连接因果和时间。',model:'The power went out, so we moved outside. Later, the bus arrived.',checks:['so 只连接实际因果','later 标记时间']},
    writing:{prompt:'把“图书馆周一换标牌，周二访客变多”写成两句，不暗示因果。',model:'The library changed the signs on Monday. The following day, it had more visitors.',checks:['保留事件顺序','未声称标牌导致人数变化']}
  },[
    ['certainty','reading','辨认某个连接词引入了因果主张','“The computer crashed, so we couldn’t submit the form.” 作者提出了什么关系？','','电脑故障导致无法提交。',['电脑故障导致无法提交。','系统先收到表格再发生故障。','两件事先后发生，但作者未提出因果。'],'so 引出故障的结果。'],
    ['timing','writing','依据只有时序的语境补入时间副词','从 later 或 therefore 中选一个词。','The signs went up on Monday. Two days ___, the café reopened. No reason was given.','later',[],'Two days later 表示相隔两天。题干没有说明因果。'],
    ['separate','reading','从同一段落中区分哪一组有因果支持','“The lock broke, so the door stayed shut. Later, a delivery van arrived.” 哪一项是明确的因果关系？','','锁坏了，导致门保持关闭。',['锁坏了，导致门保持关闭。','门关着导致送货车辆到达。','车辆到达造成锁坏。'],'so 引出因果，Later 只标出车辆到达的时间。'],
    ['repair','reading','移除原信息无法支持的因果表达','记录只说明周三增加座位，周五客人变多。哪句保留顺序又避免推定原因？','','More guests came two days after the café added seats.',['More guests came two days after the café added seats.','The extra seats brought in more guests.','More guests came, so the café added seats.'],'after 保留先后；其余选项断言因果，第三项也倒置先后。'],
    ['evidence','reading','根据额外的明示原因判断可否使用结果衔接','哪组信息明确支持用 As a result 连接两句？','','设备断电。检查确认断电使灯全部熄灭。',['设备断电。检查确认断电使灯全部熄灭。','设备断电。五分钟后下雨。','设备断电。隔天商店变得较忙。'],'检查明确确认断电造成熄灯，另外两组只给出时间。']
  ]);
  const kitPickup = 'If you are collecting a gardening kit, show your booking email at the desk. The kit has gloves and seeds, but no tools. You can borrow a small spade from the shed. Please take your kit home, but bring the spade back by five. If the shed is locked, leave the spade at the desk.';
  add({
    id:'a2plus-listen-kit-pickup-and-return',level:'A2+',module:'listening',cat:0,title:'听懂领取物品与归还工具的不同要求',
    objective:'在短公告中对应物品、动作、地点、期限及备用方案。',
    definition:'Collection and return instructions｜领取与归还说明。',
    notes:'播放第一遍先记物品和动作；第二遍用 but、by、if 找出例外、期限和备用地点。take home 和 bring back 对不同物品的要求不同。',
    example:'Take the seeds home, but bring the spade back by five.',
    collocations:['show your booking email','borrow a spade','bring it back by five'],
    pitfalls:'包里的东西可以带走，不代表另借的工具也能留下。',
    related:['a2-listen-library-instructions','a2-borrow-and-lend','a2-by-or-until'],
    levelReason:'用词具体，整合多条短指示并选择适合当下条件的操作，暂拟 A2+。',
    sources:[cefr],
    speaking:{prompt:'口头告诉同伴可以带走材料包，但要在五点前归还借用的铲子。',model:'Take your kit home. Bring the borrowed spade back by five.',checks:['区分可带走和归还的物品','保留归还期限']},
    writing:{prompt:'写一条提醒，说明工具间锁门时到哪里还工具。',model:'If the shed is locked, leave the spade at the desk.',checks:['说明适用条件','写明备用地点']}
  },[
    ['proof','listening','辨认领取前应展示的凭据','在服务台领取材料包要出示什么？',kitPickup,'预约邮件。',['预约邮件。','材料包内的种子。','从工具间借的铲子。'],'show your booking email 说明领取凭据。'],
    ['kit','listening','区分材料包内容与另借用品','哪样东西在材料包里？',kitPickup,'种子。',['种子。','小铲子。','所有园艺工具。'],'种子包含在包内，铲子需另借。'],
    ['place','listening','定位借用地点而非备用归还点','服务台领包后，你要去哪里借小铲子？',kitPickup,'工具间。',['工具间。','服务台。','出口。'],'borrow a small spade from the shed 指明借用地点。'],
    ['time','listening','确定归还时间对应的正确物品','五点前须还什么？',kitPickup,'借用的小铲子。',['借用的小铲子。','整份材料包。','预约邮件。'],'bring the spade back by five 将物品与截止时间配对。'],
    ['fallback','listening','按条件选择替代归还步骤','你来还铲子时工具间已经锁门。该怎么办？',kitPickup,'把铲子留在服务台。',['把铲子留在服务台。','把铲子带回家。','把材料包放在工具间门外。'],'if the shed is locked 对应备用地点 at the desk。']
  ]);

  const transportTrial = 'For the first week of the shuttle trial, we added a stop by the sports centre. The number of passengers went up, but we also offered free tickets that week, so we can’t tell which change mattered more. Next week the extra stop will stay, and standard fares will return. That should give us a useful comparison, although the school holiday may affect the figures as well.';
  add({
    id:'b2-listen-trial-comparison',level:'B2',module:'listening',cat:0,title:'听出试行报告中每次改变及比较限制',
    objective:'分别记录同期变化、下一轮保持不变的条件、恢复的条件和仍可能影响比较的因素。',
    definition:'A fair comparison tracks what changes and what stays the same｜比较试行结果时要追踪变动与保持不变的条件。',
    notes:'先按 first week / next week 标时间，再为停靠站和票价各记一列。although 后可能出现额外因素，提醒你不能把比较当成证明。',
    example:'The stop will stay, and normal fares will return. The holiday could also affect the numbers.',
    collocations:['standard fares','a useful comparison','affect the figures'],
    pitfalls:'乘客增加与两项变化同时发生，不能判定其中任何一项独自造成增加。',
    related:['b2-listen-evidence-and-proposal','b1plus-result-or-next-event'],
    levelReason:'从相连的口头报告中整合多个条件，并解释结论为何仍有限制。',
    sources:[cefr],
    speaking:{prompt:'用三句概述接驳车试行，指出初期两项变化、下周哪项恢复，以及为什么还不能定论。',model:'We added a stop and offered free tickets. Next week the stop stays but fares return. The school holiday might still affect the comparison.',checks:['说明同步变化','明确下一周保持与改变','保留比较的限制']},
    writing:{prompt:'为会议写一句跟进记录，交代站点、票价和另一项可能的影响。',model:'Keep the extra stop, reinstate standard fares and consider the possible effect of the school holiday.',checks:['两项安排准确','将学校假期写作可能因素']}
  },[
    ['simultaneous','listening','整合试行首周同时发生的两项措施','试行第一周有哪些变化？',transportTrial,'增设体育中心站并发放免费票。',['增设体育中心站并发放免费票。','取消体育中心站并恢复原价。','只改变票价，站点不变。'],'第一句给出增设站点，后面还确认同一周有免费票。'],
    ['causal','listening','辨认报告为何不能归因','为什么说话者不确定乘客增多的主要原因？',transportTrial,'站点和票价同时变了。',['站点和票价同时变了。','没有统计乘客人数。','试行期间车辆停开。'],'两个相关因素同周改变，不能由人数增加单独推断其中一项。'],
    ['design','listening','复原下一轮保留项与变化项','下周怎样安排？',transportTrial,'保留新增站点，恢复正常票价。',['保留新增站点，恢复正常票价。','撤掉新增站点，继续免费。','保留新增站点，同时增加免费票。'],'extra stop will stay 与 standard fares will return 分别给出两项安排。'],
    ['caveat','listening','找出仍可能影响下周比较的因素','说话者在末尾提醒还要考虑什么？',transportTrial,'学校假期。',['学校假期。','体育中心更换管理人员。','公交车辆更换司机。'],'although 后提到 school holiday 可能影响人数。'],
    ['purpose','listening','从两阶段设计推断比较目标','下周的乘客数据预计有何用途？',transportTrial,'在新增站点保留时，比较免费票与正常票价两周的乘客情况。',['在新增站点保留时，比较免费票与正常票价两周的乘客情况。','直接证明学校假期令乘客变少。','在票价一直免费的情况下，比较有无体育中心站。'],'两周都有新增站点，但票价条件不同；假期仍可能影响比较。']
  ]);
  add({
    id:'b1-charge-price-or-power',level:'B2',module:'vocabulary',cat:0,title:'按语境区分 charge 的收费和充电义',
    objective:'依据宾语、金额及设备线索区分 charge 的两种常见动词用法和费用名词。',
    definition:'charge = ask for payment or put electricity into a battery｜收费或充电；a charge = a fee｜一笔费用。',
    notes:'charge someone £5 是向某人收费，charge a phone 是给手机充电。看到 a charge for delivery 时，charge 是表示费用的名词。',
    example:'The station charges £2 for a locker, but you can charge your phone for free.',
    collocations:['charge a fee','charge a battery','a delivery charge'],
    pitfalls:'charge 本身未说明由谁支付或为哪项服务付款，需要结合金额、人物和 for 后的项目。',
    related:['b1-afford-cost-and-risk','b1-read-repair-cafe-conditions'],levelReason:'收费义为 B1，充电动词义为 B2；合组练习按 B2 归类。',
    sources:[dictionaryRoot+'charge'],
    speaking:{prompt:'问服务台是否可以给手机充电，以及这项服务是否收费。',model:'Can I charge my phone here? Is there a charge for using the socket?',checks:['第一次 charge 指充电','第二次 charge 指费用']},
    writing:{prompt:'写一句告示说明租储物柜收费三英镑，手机充电免费。',model:'We charge £3 for a locker. You can charge your phone for free.',checks:['金额只对应租柜','两处语义清楚']}
  },[
    ['price','reading','比较两家商店分别收取的费用','A 店说 “We charge £6 for delivery and nothing for returns.” B 店说 “Delivery is free, but we charge £6 for returns.” 哪项准确？','','只比较配送费用，B 店更便宜。',['只比较配送费用，B 店更便宜。','退货时两家都收 £6。','A 店配送和退货都免费。'],'A 的 £6 是配送费，B 的 £6 是退货费。B 的配送免费。'],
    ['battery','reading','从电池说明推断使用前需要的操作','说明写着 “A full charge takes two hours. The torch arrives with an empty battery.” 要使用这只手电筒，哪项操作合理？','','先为手电筒充电。',['先为手电筒充电。','先向顾客收两小时的费用。','把已经充满的电池放电。'],'a full charge 表示充满一次电；empty battery 说明使用前需要补充电量。'],
    ['noun','reading','在收据中辨认名词及其范围','收据写着 “Bag £1; delivery £3; total £4.” 哪一项是 delivery charge？','','£3',['£3','£1','£4'],'delivery charge 只指送货费，并非总价。'],
    ['collocate','writing','用补语说明为哪项服务付款','填一个介词，将付款项目连接到金额。','The repair shop charges £8 ___ fitting a new battery.','for',[],'charge + 金额 + for + 服务；fitting a new battery 是收费项目。'],
    ['two-senses','reading','分辨同句中的两个义项','“They don’t charge you to charge your bike battery.” 哪项符合？','','给自行车电池充电免费。',['给自行车电池充电免费。','禁止给自行车电池充电。','自行车免费，但充电必须付费。'],'前一个 charge 表示收费，后一个指为电池充电。']
  ]);

  add({
    id:'b1-make-progress-collocations',level:'B1',module:'collocation',cat:2,title:'用 make progress 说明有进展及进展程度',
    objective:'用固定搭配描述逐渐推进，并区分已经进步与任务已经完成。',
    definition:'make progress = improve or move towards a goal｜取得进步或向目标推进。',
    notes:'搭配为 make progress。progress 作此义时通常不可数，可写 some progress、good progress 或 little progress。make progress on a project 中 on 引出推进的事项。',
    example:'We’ve made good progress on the model, but the roof still needs work.',
    collocations:['make good progress','make little progress','make progress on the project'],
    pitfalls:'不写 do progress 或 a progress。取得进展仍可能留下待完成的步骤。',
    related:['b1-make-reach-decision','b1-have-difficulty-doing'],levelReason:'在熟悉的学习与项目情境中说明推进程度和未完成事项。',
    sources:[dictionaryRoot+'progress',grammarRoot+'progress'],
    speaking:{prompt:'说明你最近在英语听力上有进步，但仍有一种材料难听懂。',model:'I’ve made good progress with short talks, but fast conversations are still difficult.',checks:['使用 make progress','说清仍有困难的任务']},
    writing:{prompt:'写一句项目短讯，说明原型已有一些进展，但仍需要测试。',model:'We’ve made some progress on the prototype, but we still need to test it.',checks:['progress 不加 a','保留未完成步骤']}
  },[
    ['verb','writing','用否定结构报告项目暂无进展','保留 make progress 搭配，只填一个限定词，明确表示一点进展也没有。','We haven’t made ___ progress at all on the plan.','any',[],'在 haven’t made 后用 any progress at all 表示完全没有取得进展。'],
    ['degree','reading','识别 little 对进展程度的限定','“We made little progress during the first hour.” 进展怎样？','','进展很少。',['进展很少。','第一小时进展很大。','第一小时完成了全部工作。'],'little 表示数量少。'],
    ['countability','reading','修正不可数名词的限定方式','哪句可以表达“取得了一些进展”？','','We made some progress.',['We made some progress.','We made a progress.','We made several progresses.'],'progress 此义通常不可数，可用 some。'],
    ['status','reading','从两个分句区分进展与完工','“We’ve made good progress on the garden, but we still have to plant the trees.” 项目状态如何？','','有明显进展，树还未种。',['有明显进展，树还未种。','完全没进展。','树已经种完。'],'前半句肯定进展，后半句明确尚未完成植树。'],
    ['advice','reading','把实际进步重述为任务反馈','同伴现在能读懂更多文章，但仍需查一些生词。哪句准确反映这个变化？','','You’ve made progress, even though you still need a dictionary sometimes.',['You’ve made progress, even though you still need a dictionary sometimes.','You haven’t improved at all because you use a dictionary.','You’ve finished learning every word you need.'],'读懂更多文章显示进步，仍需查词说明进步与熟练掌握不同。']
  ]);
  add({
    id:'b1-able-suffix-practical-properties',level:'B1',module:'formation',cat:0,title:'用 -able 理解物品可以怎样处理',
    objective:'辨认部分动词派生的 -able 形容词，区分可行属性、已经发生的动作和附加条件。',
    definition:'Verb + -able often means that something can be acted on in that way｜部分动词加 -able 表示某物可以接受该动作。',
    notes:'washable 表示可以洗，refillable 表示可重新装满，adjustable 表示可调节。可洗不代表任何洗法都合适；机器清洗等条件需看其他文字。',
    example:'The cover is washable, but the label says to wash it by hand.',
    collocations:['a washable cover','a refillable bottle','an adjustable strap'],
    pitfalls:'不要把词尾一律机械套用到每个动词。-able 也可表示值得或适合，遇到新词要查证。washable 描述属性，washed 描述洗过。',
    related:['a2plus-ful-and-less-meaning','b1-agent-word-endings'],levelReason:'在说明标签及熟悉消费场景推断较透明的派生词。',
    sources:[grammarRoot+'suffixes',dictionaryRoot+'able',dictionaryRoot+'washable',dictionaryRoot+'refillable',dictionaryRoot+'adjustable'],
    speaking:{prompt:'向朋友解释一款水瓶可以重新装水，但瓶盖只能手洗。',model:'The bottle is refillable, but you have to wash the lid by hand.',checks:['用 refillable 描述属性','保留清洁方式限制']},
    writing:{prompt:'为可调节肩带写一句简短商品说明。',model:'The bag has an adjustable strap, so you can change its length.',checks:['正确使用 adjustable','说明可调节的部分']}
  },[
    ['gloss','reading','把派生形容词与英文释义配对','A label says: “Adjustable shoulder strap: 80–120 cm.” What does adjustable mean here?','','A strap that can be changed to a different length.',['A strap that can be changed to a different length.','A strap that must be replaced every day.','A strap that has already been removed.'],'adjustable 描述可调节的属性。'],
    ['formation','writing','从原动词拼出派生形容词','写出 refill 的 -able 形容词。','','refillable',[],'refillable 保留 refill，再加 -able。'],
    ['boundary','reading','区分标签上的属性与使用限制','“Washable by hand only.” 哪项符合说明？','','可以手洗。',['可以手洗。','任何洗衣机程序都适用。','不能用水清洗。'],'washable 表示可洗，by hand only 说明允许的方式。'],
    ['contrast','reading','辨认可执行的动作与已完成的动作','你只知道布套能洗，不知道洗过没有。哪句最准确？','','The cover is washable.',['The cover is washable.','The cover has already been washed.','The cover is being washed now.'],'washable 说明可洗，其他选项断定了动作的时间。'],
    ['transfer','reading','区分可打印的属性和必须打印的要求','“The form is printable, but online submissions are also accepted.” 你没有打印机。哪项做法符合说明？','','在线提交。',['在线提交。','必须先印出表单再提交。','不打印就不能提交。'],'printable 表示可打印，不表示必须打印；后半句明示可在线提交。']
  ]);

  add({
    id:'b2-historic-or-historical',level:'B2',module:'vocabulary',cat:0,title:'区分 historic 与 historical 对过去的两种描述',
    objective:'根据是否强调历史意义，选择更准确的形容词，并识别两者可能同时成立的语境。',
    definition:'historic = important in history; historical = related to history or the past｜具有历史意义的；与历史或过去有关的。',
    notes:'a historic agreement 强调协议的重大意义。historical records 指历史记录，本身不评价重要性。重要的建筑可以用 historic 来强调其地位，而研究建筑过去的档案可称 historical records。',
    example:'The team studied historical records to prepare an exhibition about a historic election.',
    collocations:['a historic agreement','a historic victory','historical evidence','historical records'],
    pitfalls:'historical 不是 historic 的简单拼写变体；旧也不一定等于具有重大历史意义。',
    related:['b2-read-claim-versus-measure','a2plus-ful-and-less-meaning'],levelReason:'在新闻、档案和展览语境中根据语义强度辨认相近形容词。',
    sources:[dictionaryRoot+'historic',dictionaryRoot+'historical',grammarRoot+'historic-or-historical'],
    speaking:{prompt:'介绍一个改变城市规则的关键决定，再说你查了与过去有关的记录。',model:'It was a historic decision for the city. I read some historical records to find out more.',checks:['用 historic 强调决定的意义','用 historical 描述档案性质']},
    writing:{prompt:'改写介绍文字：各社区都保存了过去的账簿，公告不评价账簿的重要性。',model:'Each neighbourhood has historical records, including old accounts.',checks:['表达与过去有关','未声称账簿有重大历史意义']}
  },[
    ['importance','reading','辨认强调影响力的上下文','“It was a historic vote: it gave residents the right to choose their own mayor.” historic 强调什么？','','这次投票有重大历史意义。',['这次投票有重大历史意义。','投票记录缺失。','投票已经过去很久。'],'获得选举市长的权利解释了投票为何重要。'],
    ['topic','reading','选出仅说明与过去有关的用法','你为档案库标记一批旧人口数据，只说明它们是往期资料。哪项最精确？','','Historical population data',['Historical population data','A historic victory','Current population forecasts'],'historical 表示往年资料，不评价意义。'],
    ['spelling','writing','根据研究用途主动写出历史相关的形容词','用 history 的一个形容词形式填空。这里描述过去的数据，不评价其重要性。','We checked the ___ rainfall data before comparing this year with the last decade.','historical',[],'historical 指与过去有关的数据。historic 会额外评价其历史意义。'],
    ['contrast','reading','区分历史保存内容与事件意义','“Their historical records contain no account of the historic agreement.” 哪项准确？','','档案与过去有关，协议具有历史意义。',['档案与过去有关，协议具有历史意义。','所有档案都很重大，协议没有重要性。','档案和协议一定来自同一年。'],'historical 描述资料性质，historic 评价协议意义。'],
    ['edit','reading','删除缺乏证据的重要性评价','稿件将普通家庭购买记录称为 historic receipts，但作者只想说收据来自过去。哪项修订最合适？','','Call them receipts from that period.',['Call them receipts from that period.','Keep historic because every old document is significant.','Call them receipts for future purchases.'],'只说明年代时可用 historical 或直接交代时期。']
  ]);
  add({
    id:'b1-success-word-family',level:'B1',module:'formation',cat:0,title:'在句中选择 success 词族的形式',
    objective:'按句子位置及语义区分 succeed、success、successful 和 successfully。',
    definition:'succeed is the verb, success the noun, successful the adjective and successfully the adverb｜依次是动词、名词、形容词和副词。',
    notes:'be successful 描述状态。complete something successfully 描述动作结果。succeed in 后接名词或 -ing。success 可作不可数名词；a success 可指一件成功的事。',
    example:'The trial was a success: the team successfully repaired all three lamps.',
    collocations:['succeed in repairing','a great success','successfully complete'],
    pitfalls:'不要写 a successfully project。描述项目用 successful；修饰 completed 用 successfully。',
    related:['b1-able-suffix-practical-properties','b1-make-progress-collocations'],levelReason:'在具体的任务场景中应用常见词族及基本词类线索。',
    sources:[dictionaryRoot+'succeed',dictionaryRoot+'success',dictionaryRoot+'successful',dictionaryRoot+'successfully'],
    speaking:{prompt:'说哪项活动成功，以及团队成功完成了什么。',model:'The event was a success. We successfully raised money for the library.',checks:['名词用于评价活动','副词修饰筹款动作']},
    writing:{prompt:'用 succeed in 写一句，说明团队成功清理了院子。',model:'The team succeeded in clearing the yard.',checks:['保留 in','clearing 用 -ing']}
  },[
    ['adjective','reading','在名词前选择修饰词','哪项可以指“一次成功的试行”？','','a successful trial',['a successful trial','a successfully trial','a succeed trial'],'名词 trial 前可用形容词 successful。'],
    ['adverb','writing','用副词描述任务完成情况','用 successful 的副词形式填空。','The team ___ moved the files to the new server.','successfully',[],'successfully 修饰 moved，说明迁移顺利完成。'],
    ['noun','reading','辨认不定冠词所引出的评价格式','“The workshop was a success.” 哪句最贴近原意？','','The workshop went well.',['The workshop went well.','The workshop was cancelled.','The workshop has not started.'],'a success 是一件进行顺利或达到目标的事。'],
    ['complement','reading','为 succeed in 选择动词补语','哪句语法与意义都合适？','','They succeeded in opening the safe.',['They succeeded in opening the safe.','They succeeded in open the safe.','They success in opening the safe.'],'succeeded 作谓语，介词 in 后接 opening。'],
    ['edit','reading','为成功的抽象概念与具体实例选择冠词','第一句概括一般的成功经验，第二句评价某个具体活动。哪项自然？','','Success takes practice. The workshop was a success.',['Success takes practice. The workshop was a success.','A successfully takes practice. The workshop was a success.','Success takes practice. The workshop was a successful.'],'一般概念用不可数 success；a success 指具体成功的活动。successful 是形容词，不能在 a 后独立充当这个名词。']
  ]);

  add({
    id:'a2plus-actually-or-currently',level:'B2',module:'vocabulary',cat:0,title:'区分 actually 的事实更正和 currently 的当前状态',
    objective:'根据是否在纠正印象或说明现况，理解并选择两个副词。',
    definition:'actually = in fact; currently = at the present time｜事实上；目前。',
    notes:'Actually, it was Tuesday 可更正别人提到的日期。The pool is currently closed 指现在处于关闭状态。actually 也可以强调真相或出乎预期，不等于“现在”。',
    example:'I thought the lift was broken. Actually, it was being cleaned. The stairs are currently open.',
    collocations:['actually open','currently available','currently closed'],
    pitfalls:'两个副词有时都能出现在同一个位置，但表达的意图不同。根据是否有前文误解或当前时段选择。',
    related:['a2-reserve-or-available','b1plus-neutral-follow-up'],levelReason:'Cambridge 将 currently 和 actually 的纠正用法标为 B2；小组练习对照时间、事实和预期。',
    sources:[dictionaryRoot+'actually',dictionaryRoot+'currently'],
    speaking:{prompt:'对方误以为会议是周一。纠正为周二，并说明目前仍有空位。',model:'Actually, the meeting is on Tuesday. There are currently places available.',checks:['actually 引出更正','currently 修饰现况']},
    writing:{prompt:'写公告说明电梯目前停用，同时用一句更正说楼梯仍开放。',model:'The lift is currently out of service. If you heard that the stairs were closed too, they’re actually still open.',checks:['交代现况','actually 的句子回应以为也不能走楼梯的误解']}
  },[
    ['time','reading','辨认当前状态未给出的持续时间','告示写道 “The café is currently closed.” 可以确定哪一项？','','告示说咖啡厅现在关闭，未交代何时恢复营业。',['告示说咖啡厅现在关闭，未交代何时恢复营业。','咖啡厅永久关闭。','咖啡厅明天一定恢复营业。'],'currently 把关闭状态限定为目前，不能据此得出结束时点。'],
    ['correction','reading','从对话识别纠正内容','“You work at the library, right?” “Actually, I work at the sports centre.” 回答在做什么？','','纠正工作地点。',['纠正工作地点。','说明工作刚刚结束。','询问对方在哪里上班。'],'actually 引出有别于前文假设的事实。'],
    ['recall','writing','主动回忆表示目前的副词','用 current 的副词形式填空，表示目前。','The shop is ___ closed for repairs.','currently',[],'currently 是明确标记当前时间的副词。'],
    ['surprise','reading','辨认强调出乎意料的实际结果','“I expected the test to be hard, but it was actually quite easy.” 哪句最接近？','','实际难度比预想低。',['实际难度比预想低。','测试到现在还没举行。','测试结果目前无法查看。'],'actually 对照预期与实际结果。'],
    ['edit','reading','修订只需报告当下状态的告示','告示不回应误解，只标明目前有三辆车可借。哪句明确表达时间？','','Three bikes are currently available.',['Three bikes are currently available.','Actually, only three bikes were available yesterday.','Three bikes are usually available.'],'currently 明确指现在，yesterday 指昨天，usually 表示通常。']
  ]);
  add({
    id:'a2plus-too-or-enough-for-purpose',level:'A2+',module:'grammar',cat:4,title:'用 too 和 enough 判断是否符合要求',
    objective:'根据实际用途说明过量或不足，并把 enough 放在正确位置。',
    definition:'Too means more than is suitable; enough means as much as is needed｜too 表示超出适合的程度，enough 表示达到所需程度。',
    notes:'too heavy to lift 表示重量超出提起的能力。light enough to lift 表示足够轻。enough 放在形容词后，如 warm enough；放在名词前，如 enough space。',
    example:'The bag is light enough to carry, but it isn’t big enough for all the books.',
    collocations:['too heavy to lift','warm enough to swim','enough space'],
    pitfalls:'very 表示程度高；too 强调超出某个用途的限度。是否足够要对照目标。',
    related:['a2-quantify-remaining-supplies','b1-afford-cost-and-risk'],levelReason:'使用具体的尺寸、数量和日常目的练习两个 A2 常见形式，整合任务暂定 A2+。',
    sources:[grammarRoot+'too',grammarRoot+'enough'],
    speaking:{prompt:'告诉同伴背包够大，但太重，搬不动。',model:'The bag is big enough, but it’s too heavy for me to lift.',checks:['enough 放在形容词后','too 交代了具体后果']},
    writing:{prompt:'写两句比较两间自习室：一间不够安静，另一间有足够的座位。',model:'The first room isn’t quiet enough. The second has enough seats.',checks:['quiet enough 词序正确','enough seats 词序正确']}
  },[
    ['purpose','reading','依据设备要求判断过量造成的具体后果','快递柜只接受 40 厘米以下的箱子，这个箱子宽 50 厘米。哪句正确？','','The box is too wide for the locker.',['The box is too wide for the locker.','The locker is wide enough for the box.','The box isn’t wide enough for the locker.'],'50 厘米超过限制，too wide 明确这一用途下宽度过大。'],
    ['position','reading','辨别 enough 位于名词前、形容词后','哪句采用日常英语的常用词序？','','The room is warm enough, and there are enough chairs.',['The room is warm enough, and there are enough chairs.','The room is enough warm, and there are enough chairs.','The room is warm enough, and there are chairs enough.'],'常用中性词序是形容词 + enough、enough + 名词。'],
    ['recall','writing','主动补出达到所需数量的限定词','用 too 或 enough 填空。每人一张票，五人共有五张。','We have ___ tickets for everyone.','enough',[],'五张达到所需数量，enough 在名词前。'],
    ['meaning','reading','从否定的 enough 推断要改进的方向','“The light isn’t bright enough to read by.” 要能阅读，最合适的做法是什么？','','换到更亮的地方。',['换到更亮的地方。','关掉更多灯。','换成更暗的灯。'],'not bright enough 表示亮度没达到阅读需要。'],
    ['very','reading','比较程度高和超出用途限度','“The tea is very hot, but it isn’t too hot for me to drink.” 哪项符合原句？','','茶很热，但说话人仍能喝。',['茶很热，但说话人仍能喝。','茶太热，说话人喝不了。','茶一点也不热。'],'very hot 是程度，not too hot for me 保留了可喝的条件。']
  ]);

  add({
    id:'a2plus-across-or-through-route',level:'A2+',module:'preposition',cat:3,title:'根据路线选择 across 或 through',
    objective:'按从一边到另一边及穿过空间内部这两种视角理解路线。',
    definition:'Across presents movement from one side to the other; through presents movement within a space or opening｜across 表示横过，through 表示从内部或开口穿过。',
    notes:'walk across the bridge 是从桥的一端走到另一端。walk through the tunnel 描述从隧道内部经过。某些空间两种介词都能用，含义取决于说话人关注横越还是内部路线。',
    example:'We walked across the square and then went through the narrow gate.',
    collocations:['across the road','across the bridge','through the gate','through the tunnel'],
    pitfalls:'不是给每种地形固定分配一个介词。across the park 可强调从一侧到另一侧，through the park 可强调路线经过园内。',
    related:['a1-at-or-in','a2-reading-timetables'],levelReason:'以具体路线和方向指示为语境，练习两个常见空间介词。',
    sources:[grammarRoot+'across-over-or-through'],
    speaking:{prompt:'告诉访客先穿过大门，再走到广场对面。',model:'Walk through the gate, then cross the square to the other side.',checks:['明确从门内穿过','清楚交代第二步的方向']},
    writing:{prompt:'写一句从桥这边走到对面的指路说明。',model:'Walk across the bridge to the café on the other side.',checks:['across 表示横越','说出对面目的地']}
  },[
    ['opening','reading','从多个方向中识别进入建筑的开口','“Go through the side door.” 你应怎样走？','','从侧门进入。',['从侧门进入。','沿着门外墙走。','停在侧门旁。'],'through the door 表示从门的开口穿过去。'],
    ['recall','writing','按桥的两端回忆介词','用 across 或 under 填空。你从桥面由这一端走到对岸。','We walked ___ the bridge.','across',[],'across the bridge 表示沿桥面走到另一端。'],
    ['route','reading','按顺序说明同时包括横越与穿过开口的路线','先横过马路，再从小门进入。哪项准确？','','Walk across the road and then through the small gate.',['Walk across the road and then through the small gate.','Walk through the small gate and then across the road.','Walk along the road and wait outside the gate.'],'across the road 在前，through the gate 在后。'],
    ['perspective','reading','解释同一地点两种介词的侧重点','“We walked across the park to reach the opposite entrance.” across 在这里强调什么？','','从公园的一侧到另一侧。',['从公园的一侧到另一侧。','绕着公园外缘走。','只在入口附近停留。'],'opposite entrance 明确对面方向，across 强调横越。'],
    ['correction','reading','修订一条需要从隧道内部穿过的指示','工程师要求穿过隧道内部，不能走隧道上方。哪句话写清了？','','Walk through the tunnel.',['Walk through the tunnel.','Walk over the tunnel.','Walk past the tunnel entrance.'],'through 表示路线经过内部，over 和 past 都不能表达该条件。']
  ]);
  add({
    id:'a2plus-present-continuous-arrangements',level:'A2+',module:'grammar',cat:4,title:'用现在进行时说明已安排的未来活动',
    objective:'根据时间或上下文区分正在发生的活动与已安排的未来活动。',
    definition:'Be + -ing can describe a future arrangement｜现在进行时也可描述已有安排的未来活动。',
    notes:'I’m meeting Lea at six 可以表示约好六点见面。时间短语及是否正在发生要一起看。现在进行时可用于已有安排，但不能凭形式断定安排保证不会改变。',
    example:'I’m meeting Leila tomorrow. We agreed to meet outside the museum at ten.',
    collocations:['meet someone tomorrow','have lunch on Friday','leave at six'],
    pitfalls:'看到 -ing 不一定指现在；也不要只看 tomorrow 就认定必须用这一种未来表达。',
    related:['a1-describe-actions-now','a2-appointment-confirmation'],levelReason:'在熟悉预约和学校计划的短讯中，区分当前与未来参照，暂定 A2+。',
    sources:[grammarRoot+'present-continuous-future'],
    speaking:{prompt:'告诉同伴你已约好周六十一点见教练，说明地点。',model:'I’m meeting my coach at eleven on Saturday, near the main entrance.',checks:['用 be + -ing','交代时间与地点']},
    writing:{prompt:'写短讯确认明天和 Alia 一起复习，补上约好的地点。',model:'I’m studying with Alia tomorrow. We’ve booked a desk at the library.',checks:['未来时间明确','包含已安排的细节']}
  },[
    ['future','reading','从上下文定位进行时的未来参照','现在是星期四。“I’m having lunch with Arjun on Friday. We’ve booked a table.” 午餐什么时候发生？','','星期五。',['星期五。','星期四现在。','上周五。'],'Friday 和订位安排说明是未来计划。'],
    ['form','writing','在短信中补上与复数主语一致的 be','用 am、is 或 are 填空，完成对明晚既定行程的说明。','We ___ leaving at seven tomorrow evening.','are',[],'We 搭配 are，are leaving 在此指已安排的离开时间。'],
    ['current','reading','用另一种上下文辨认此刻正在发生的事情','电话里说 “I’m talking to the nurse now. Can I call you back?” 哪项成立？','','说话人现在正与护士交谈。',['说话人现在正与护士交谈。','说话人明天才会见护士。','说话人已结束交谈。'],'now 以及稍后回电的请求表明谈话正在进行。'],
    ['confirmation','reading','选择能确认已有预约的回应','场地已确认，你们约好星期五排练。哪句能把这个安排告诉新同学？','','We’re rehearsing on Friday. The room is booked.',['We’re rehearsing on Friday. The room is booked.','We might rehearse on Friday. We haven’t asked about a room.','We rehearsed last Friday. The room was free.'],'第一句的现在进行时配合未来日期和已预订场地，传达已有安排。'],
    ['reschedule','reading','理解时间更改后进行时仍可表达新安排','“We’re meeting at noon instead of ten. I’ve told Sam about the change.” 哪项是更新后的安排？','','中午见。',['中午见。','仍然在十点见。','上午和中午各见一次。'],'instead of ten 表示中午替代了原来十点的安排。']
  ]);

  add({
    id:'a2plus-last-final-or-duration',level:'A2+',module:'vocabulary',cat:0,title:'用 last 区分顺序末尾、上一段时间和持续时间',
    objective:'根据词的位置及补语理解 last 是最后、上一段时间，还是持续多久。',
    definition:'Last can mean final, the most recent past, or continue for a time｜last 可表示最后、最近一次的过去，也可表示持续。',
    notes:'the last class 表示某个序列中最后一堂课；last Friday 指过去最近的星期五。The class lasts an hour 中 lasts 是动词，an hour 表示长度。要看 last 是修饰后面名词，还是自己作谓语。',
    example:'Our last lesson this term is on Tuesday. It lasts forty minutes.',
    collocations:['the last bus','last weekend','last for an hour'],
    pitfalls:'the last bus of the day 表示当天最晚的班次。last night 指昨晚；描述持续时间用 The show lasted ninety minutes。',
    related:['a2-miss-common-meanings','a2-reading-timetables'],levelReason:'在日常时间表和活动通知中用明显句法线索辨认常见义项，暂定 A2+。',
    sources:[dictionaryRoot+'last'],
    speaking:{prompt:'告诉同伴最后一班车几点开，车程持续多久。',model:'The last bus leaves at eight. The journey lasts about half an hour.',checks:['区分末班次和车程','lasts 后说明持续时间']},
    writing:{prompt:'写短讯说明上周五看了电影，片长一小时。',model:'I watched the film last Friday. It lasted an hour.',checks:['last Friday 指上周五','lasted 表持续']}
  },[
    ['sequence','reading','根据序列识别最后一项','“The last talk starts at four. After it, the museum closes.” last 在这里指什么？','','当天安排中的最后一场讲座。',['当天安排中的最后一场讲座。','昨天的讲座。','持续四个小时的讲座。'],'After it, the museum closes 说明此处是序列的末项。'],
    ['past','reading','区分过去最近时段与序列末端','“We went there last Saturday.” 哪项符合？','','去那里是过去的事。',['去那里是过去的事。','已经约好下周六去。','那次活动持续到星期六。'],'last Saturday 和 went 都指过去的星期六。'],
    ['inflection','writing','在持续义中根据语法生成词形','用 last 的第三人称单数现在式填空。','The daily tour ___ about forty minutes.','lasts',[],'tour 是单数，lasts 表示活动持续时间。'],
    ['end','reading','用开始时间和活动长度推算结束时间','“The film starts at seven and lasts ninety minutes.” 若准时开场，大约几点结束？','','八点半。',['八点半。','七点半。','九点。'],'lasts ninety minutes 表示片长，七点再加一个半小时。'],
    ['both','reading','在同一通知中识别顺序和时长','“The last tour begins at four and lasts one hour.” 哪句解读正确？','','第一处说这是最后一场，第二处说该场持续一小时。',['第一处说这是最后一场，第二处说该场持续一小时。','两处都指最后一场，没有交代时长。','第一处指昨日的导览，第二处说明它多开一小时。'],'第一个 last 指场次顺序，lasts 指该场持续时长。']
  ]);
  add({
    id:'a2-try-on-clothing',level:'A2',module:'phrasal',cat:1,title:'在购物中用 try on 表达试穿',
    objective:'区分试穿和购买，并把代词放在 try 和 on 之间。',
    definition:'Try something on = put clothing on briefly to check how it fits or looks｜试穿衣物，看看是否合身或好看。',
    notes:'可以说 try on the coat 或 try the coat on。用 it、them 指前面提过的衣物时放在中间。try on 只表示试穿，试完可以决定不买。',
    example:'These boots look warm. May I try them on?',
    collocations:['try on a jacket','try these shoes on','try it on first'],
    pitfalls:'try the cake 是尝蛋糕。试穿时要保留 on。',
    related:['a1-wear-or-carry','a1-store-label-size-colour'],levelReason:'使用熟悉衣物、商店提问和短句，目标为 A2 日常购物交流。',
    sources:[dictionaryRoot+'try-on',grammarRoot+'phrasal-verbs'],
    speaking:{prompt:'问店员能不能试穿这双鞋，并说你要确认尺码。',model:'Can I try these shoes on? I’d like to check the size.',checks:['表达试穿请求','说明要确认尺码']},
    writing:{prompt:'写一句话说你试穿了大衣，但没有买。',model:'I tried the coat on, but I didn’t buy it.',checks:['过去式 tried 正确','清楚区分试穿与购买']}
  },[
    ['request','reading','选择用于试衣间的请求','你拿着一件衬衫，想试试大小。哪句最合适？','','Can I try this shirt on?',['Can I try this shirt on?','Can I pay for this shirt now?','Can I bring back this shirt tomorrow?'],'try on 表明先试穿，不涉及已经购买或退货。'],
    ['object','reading','把多件物品替换成代词并保持词序','“Try on these shoes.” 用代词替代 these shoes。哪句保留原意？','','Try them on.',['Try them on.','Try on them.','Try it on.'],'鞋子用复数 them，代词放在 try 和 on 中间。'],
    ['part','writing','在有明确衣物宾语时回忆小品词','填入一个词，表示试穿。','She wants to try the blue jacket ___.','on',[],'try the blue jacket on 是试穿这件蓝夹克。'],
    ['infer','reading','从试穿与后续结果判断是否购买','“I tried the boots on, but they hurt, so I decided not to buy them.” 结果怎样？','','试穿后没有把靴子买走。',['试穿后没有把靴子买走。','没试穿就买下靴子。','试穿后穿着靴子离开。'],'decided not to buy them 说明决定不买；试穿不等于购买。'],
    ['compare','reading','区分试吃和试穿的固定用法','店里同时有蛋糕和围裙。你想尝蛋糕、试穿围裙。哪句准确？','','I’d like to try the cake and try on the apron.',['I’d like to try the cake and try on the apron.','I’d like to try on the cake and try the apron on.','I’d like to try the cake and take off the apron.'],'尝食物用 try；试穿衣物用 try on。']
  ]);

  add({
    id:'a2-change-coins-or-make-different',level:'A2',module:'vocabulary',cat:0,title:'用 change 表达更改、零钱和找零',
    objective:'根据前后词及付款情境识别 change 的动作和钱款用法。',
    definition:'Change can mean make something different, coins, or money returned after paying｜可指更改、零钱，或付款后找回的钱。',
    notes:'change the date 表示更改日期。Do you have any change? 在投币场景询问有没有零钱。Here’s your change 在付款后说明这是找回的钱。',
    example:'Here’s your change. If you need to change your collection time, just call us.',
    collocations:['change the date','some change for the machine','here’s your change'],
    pitfalls:'零钱义通常不可数。找零是付款金额与应付金额的差，不一定只由硬币组成。',
    related:['a1-store-label-size-colour','a2-appointment-confirmation'],levelReason:'熟悉付款、投币和活动改期情境，有明确线索。',
    sources:[dictionaryRoot+'change'],
    speaking:{prompt:'在服务台请求把预约改到星期五。',model:'Could I change my appointment to Friday?',checks:['用 change 表达更改','提出新日期']},
    writing:{prompt:'写短讯问同伴有没有零钱可以用投币机。',model:'Do you have any change for the ticket machine?',checks:['用 any change','说明零钱用途']}
  },[
    ['schedule','reading','用补语和新日期判断动作含义','“Can we change the booking from Tuesday to Friday?” 说话者想做什么？','','把预约从星期二改到星期五。',['把预约从星期二改到星期五。','在星期五找回星期二付的钱。','取消两天的全部预约。'],'from Tuesday to Friday 给出原日期和新日期。'],
    ['coins','reading','从投币限制辨认零钱义','机器只收硬币。朋友问 “Do you have any change?” 她想知道什么？','','你有没有可用的零钱。',['你有没有可用的零钱。','你愿不愿意改日期。','机器会不会免费。'],'机器只收硬币，any change 在这里指零钱。'],
    ['amount','reading','从付款额与标价判断找零','你交给店员 £10，商品是 £7。售货员说 “Here’s your change.” 递回的是哪笔钱？','','£3',['£3','£7','£10'],'change 指支付后找回的差额，即 £10 减 £7。'],
    ['form','writing','根据限定词回忆购物中零钱的名词','写出一个以 ch 开头的单词，意思是零钱。','We need some ___ for the parking machine.','change',[],'some change 是一些零钱。'],
    ['context','reading','同一句话分开识别收款和改动的对象','“Here’s your change. We can change the collection time if you need.” 哪项符合？','','店员给了找零，还可以改取货时间。',['店员给了找零，还可以改取货时间。','店员改了价格，没有给找零。','店员说取货时间不能改。'],'第一个 change 是找零，第二个 change 是更改。']
  ]);
  const bookSale = 'School book sale. Friday, 3–5 p.m. Room 8. Children’s books: £2. Please pay in cash. Bring a bag.';
  add({
    id:'a1-read-school-book-sale-notice',level:'A1',module:'reading',cat:0,title:'从学校售书告示查找具体信息',
    objective:'在简短告示中逐项定位活动、时段、房间、支付方式和携带物品。',
    definition:'A short notice gives key facts about an event｜简短告示提供活动的重要事实。',
    notes:'先看标题识别活动，再找时间、地点及祈使句。3–5 p.m. 表示下午三到五点。pay in cash 说明支付方式。',
    example:'Bake sale. Monday, 2–4 p.m. Room 3. Please pay in cash.',
    collocations:['book sale','pay in cash','bring a bag'],
    pitfalls:'£2 表示价格，Room 8 表示房间号；不能只看数字，要看旁边的字。',
    related:['a1-door-notices','a1-read-room-numbers'],levelReason:'熟悉学校场景的告示由短词组和简单指示组成，任务定位明确事实。',
    sources:[cefr],
    speaking:{prompt:'说出售书活动的地点和日期。',model:'The book sale is in Room 8 on Friday.',checks:['说出 Friday','说出 Room 8']},
    writing:{prompt:'给朋友写一句提示，请带袋子和现金。',model:'Please bring a bag and some cash.',checks:['写出 bag','写出 cash']}
  },[
    ['event','reading','从标题确定活动类型','这是什么活动？',bookSale,'学校售书活动。',['学校售书活动。','图书馆还书。','读书讨论会。'],'School book sale 是售书活动的名称。'],
    ['time','reading','用时段判断能否到场','星期五下午四点去，活动在告示所列的时间内吗？',bookSale,'是，四点在三到五点之间。',['是，四点在三到五点之间。','否，活动上午结束。','否，活动五点才开始。'],'3–5 p.m. 包含下午四点。'],
    ['place','reading','区分房间号码和金额','售书在哪里？',bookSale,'8 号房间。',['8 号房间。','2 号房间。','5 号房间。'],'Room 8 是地点，£2 是价格，5 p.m. 属于活动时间。'],
    ['pay','reading','识别支付方式的直接要求','付款该用什么？',bookSale,'现金。',['现金。','只能用银行卡。','只能用手机付款。'],'pay in cash 是用现金支付。'],
    ['bring','reading','辨认祈使句中需要携带的物品','告示请你带什么？',bookSale,'袋子。',['袋子。','一本旧书。','一件校服。'],'Bring a bag 直接写出要带的东西。']
  ]);

  const parcelPickup = 'Your parcel is ready at the Oak Street shop. You can collect it from Monday to Thursday, between 11 a.m. and 6 p.m. Show this message when you arrive. If a friend collects it for you, they need the message and a note with your name. We will send the parcel back on Friday morning if no one has collected it.';
  add({
    id:'a2plus-read-parcel-pickup',level:'A2+',module:'reading',cat:0,title:'读懂包裹领取通知与代领条件',
    objective:'从短讯定位地点和时段，区分本人领取与代领的要求，并判断未领取的后果。',
    definition:'A collection message tells you where, when and how to pick something up｜领取通知说明地点、时间及领取方式。',
    notes:'先记共同条件，再找 if 后只适用于某些人的要求。from Monday to Thursday 表示可领取的日期；Friday morning 是未领取后的处理时间。',
    example:'Show this message. If someone else comes for you, ask them to bring a note as well.',
    collocations:['collect a parcel','show this message','send the parcel back'],
    pitfalls:'退回包裹的日期不是额外领取日。代领人需同时满足两个材料条件。',
    related:['a2-by-or-until','a2-pick-up','a2plus-listen-kit-pickup-and-return'],levelReason:'以熟悉的收件场景整合时间、条件与实际操作，暂定 A2+。',
    sources:[cefr],
    speaking:{prompt:'请朋友帮你领取，告诉她要带的两样材料。',model:'Could you collect my parcel? You’ll need this message and a note with my name.',checks:['说明是代领','列出消息和姓名便条']},
    writing:{prompt:'写短讯解释星期五不能按这则通知去领，并提出一个有效时段。',model:'They’ll send uncollected parcels back on Friday. We can go on Thursday at noon.',checks:['正确解释周五安排','给出有效日期和时间']}
  },[
    ['location','reading','定位领取的具体商店','包裹在哪里等候领取？',parcelPickup,'橡树街的商店。',['橡树街的商店。','收件人家里。','尚未送到任何商店。'],'第一句说包裹已放在 Oak Street shop。'],
    ['window','reading','把星期和每日时段同时用于日程选择','下列哪个时段可以领取？',parcelPickup,'星期三下午五点。',['星期三下午五点。','星期四上午九点。','星期五下午两点。'],'可领取日是周一至周四，每天上午十一点至下午六点。'],
    ['self','reading','提取本人到场时需出示的材料','如果本人亲自到店，通知明示要出示什么？',parcelPickup,'这则消息。',['这则消息。','只有朋友的便条。','周五的退货通知。'],'Show this message 是对收件人本人适用的指示。'],
    ['proxy','reading','判断代领时唯一符合全部要求的准备','朋友要代领，需要准备哪两件？',parcelPickup,'这则消息和一张写有收件人姓名的便条。',['这则消息和一张写有收件人姓名的便条。','只有这则消息。','只有一张写有朋友姓名的便条。'],'代领条件用 and 连接消息和写有收件人姓名的便条。'],
    ['consequence','reading','辨别未领取后的处理而非延长时间','如果到星期四结束都没人领，通知说店家会怎么处理？',parcelPickup,'星期五上午把包裹寄回。',['星期五上午把包裹寄回。','星期五当天继续开放领取。','寄给代领朋友。'],'末句说明未被领取时周五上午退回。']
  ]);
})();
