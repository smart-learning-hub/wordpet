'use strict';

(function (global) {
  const defaults = Object.freeze({
    distinct: 2, recent: 5, failures: 3, reinforce: 2,
    testSize: 5, minimumTestSize: 3, guidedSize: 2, passRate: 0.8, spellingFailures: 2, masteryDays: 2, longDays: 4,
    independentSpellDays: 2, spellingReviewDays: 1, longSpellingReviewDays: 2,
    stabilityDays: 7, retention: 0.85, accuracy: 0.8, hints: [0.6, 0.4, 0.2, 2, 0]
  });
  const labels = {
    zh:'中文詞義', en:'英文釋義', context:'語境', senses:'詞義辨析', usage:'搭配運用',
    assisted:'輔助拼寫', independent:'獨立拼寫','independent-date':'獨立拼寫日期','spelling-review':'到期跨日拼寫', review:'跨日複習', formation:'構詞', inflection:'詞形變化', transcription:'聽寫轉錄', practice:'專項練習'
  };
  const reviewed = {
    protect:['動詞','保護、使免受傷害','keep someone or something safe from harm','A helmet can ___ your head from injury.'],
    protection:['名詞','保護、防護','the act or state of keeping someone or something safe','These glasses provide ___ from dust.'],
    refuse:['動詞','拒絕、不肯做','say that you will not do something','They ___ to sign a form they have not read.'],
    reject:['動詞','拒絕接受、不予採納','decide not to accept an application, proposal or claim','The journal may ___ an article that does not meet its rules.',['refuse']],
    advice:['名詞','建議、忠告','an opinion about what someone should do','Ask your teacher for ___ before choosing a course.'],
    advise:['動詞','建議、勸告','tell someone what you think they should do','I ___ you to take a copy of the form.'],
    affect:['動詞','影響、對……產生作用','change or influence something','A change in temperature can ___ how fast the dough rises.'],
    effect:['名詞','影響、效果、結果','a change that happens because of something else','The new timetable had a clear ___ on attendance.'],
    adventure:['名詞','冒險、刺激的經歷','an unusual and exciting experience','Their first trip by canoe was a real ___.'],
    curious:['形容詞','好奇的、想了解的','eager to learn or find out about something','The children were ___ about what was inside the locked box.'],
    brave:['形容詞','勇敢的','willing to face danger or do something frightening','It was ___ of you to speak up even though you were scared.',['bold']],
    patient:['形容詞','有耐心的','able to wait without becoming annoyed','Please be ___ with the child while she learns to tie her shoes.'],
    journey:['名詞','旅程、行程','an act of travelling from one place to another','The train ___ from our town to the coast took three hours.'],
    collect:['動詞','收集、收藏','bring things together or keep things of a particular kind','I ___ stamps from every country I visit.',['gather']],
    gentle:['形容詞','溫柔的、輕柔的','calm and careful in a way that avoids hurting someone or something','Be ___ with the rabbit when you pick it up.'],
    enormous:['形容詞','巨大的、極大的','very large in size','An ___ tree had fallen across the whole road.'],
    delicious:['形容詞','美味的','very pleasant to taste','This soup is absolutely ___. Can I have another bowl?'],
    explain:['動詞','解釋、說明','make something clear or easy to understand','Could you ___ why the second answer is wrong?'],
    prepare:['動詞','準備、使就緒','make yourself or something else ready','I need to ___ for my interview by practising some questions.'],
    borrow:['動詞','借入、借用','take something to use temporarily and intend to return it','Could I ___ your umbrella and give it back tomorrow?'],
    lend:['動詞','借出、借給','let someone use something for a short time','Could you ___ me your bicycle until Friday?',['loan']],
    cancel:['動詞','取消','decide that a planned event will not happen','We may have to ___ the picnic if the weather is unsafe.'],
    celebrate:['動詞','慶祝','do something special to mark a happy event','We’re having a party to ___ my sister’s birthday.'],
    describe:['動詞','描述、形容','say or write what someone or something is like','Can you ___ what the missing bag looks like?'],
    discuss:['動詞','討論、商談','talk about something in order to exchange ideas','Let’s ___ the two plans before we choose one.'],
    discover:['動詞','發現、首次找到','find something previously unknown','Researchers hope to ___ a new species in the forest.'],
    improve:['動詞','改善、進步','make or become better','Regular practice will ___ your pronunciation.'],
    achieve:['動詞','達成、實現','reach a goal through effort','With a clear plan, you can ___ your goal.'],
    imagine:['動詞','想像','form a picture in your mind','Close your eyes and ___ a quiet beach.',['picture']],
    confident:['形容詞','有信心的','sure that you can do something well','After months of practice, she felt ___ about giving the talk.'],
    environment:['名詞','環境、周遭條件','the conditions around people, animals or plants','The plants need a warm, moist ___ to grow.'],
    encourage:['動詞','鼓勵、給予信心','give someone confidence to try something','We should ___ shy students to ask questions.'],
    responsible:['形容詞','負責的、有責任的','having the duty to take care of something','Who is ___ for locking the classroom after the meeting?'],
    compare:['動詞','比較、對照','look at how things are alike or different','Before you buy a ticket, ___ the prices of the two trains.'],
    solution:['名詞','解決方法、辦法','a way to deal with a problem','We need a ___ to the problem of missing keys.'],
    challenge:['名詞','挑戰、難事','a difficult task that tests what you can do','Learning to swim was a real ___ for me.'],
    habit:['名詞','習慣','something you do regularly, often without thinking','Checking my phone before breakfast has become a ___.'],
    ordinary:['形容詞','普通的、平常的','not special or unusual','There was nothing special about it; it was an ___ day.'],
    opportunity:['名詞','機會、時機','a chance to do something','The exchange gives students an ___ to use English every day.',['chance']],
    independent:['形容詞','獨立的、自主的','able to make decisions or act without help','Living away from home taught her to be more ___.'],
    generous:['形容詞','慷慨的、大方的','willing to give or share more than is expected','It was ___ of you to pay for everyone’s lunch.'],
    fortunately:['副詞','幸運地、幸好','because of good luck','I dropped my glasses, but ___ they did not break.',['luckily']],
    confuse:['動詞','使困惑、使分不清','make someone unable to understand clearly','The two similar signs may ___ visitors.'],
    accurate:['形容詞','準確的、無誤的','correct and very close to the truth','Please check that the address on the form is ___.',['correct']],
    avoid:['動詞','避免、避開','stay away from something or prevent it from happening','Leave early to ___ the worst of the traffic.'],
    reluctant:['形容詞','不情願的、勉強的','unwilling to do something','He was ___ to sign because he had not read the agreement.'],
    benefit:['名詞','益處、好處','an advantage or helpful result','One ___ of taking the bus is that we don’t have to find parking.',['advantage']],
    consider:['動詞','考慮、仔細想一想','think carefully about a possibility before deciding','We’ll ___ your suggestion before we make a decision.'],
    contribute:['動詞','貢獻、出力','give something to help achieve a shared goal','Could each group ___ one idea to the final plan?'],
    evidence:['名詞','證據、佐證','facts or information that help show whether something is true','The team found no ___ that the water had caused the damage.',['proof']],
    flexible:['形容詞','有彈性的、可調整的','able to change to fit new circumstances','My schedule is ___, so I can meet either before or after lunch.'],
    identify:['動詞','識別、確定身分','find out who or what someone or something is','Use this guide to ___ the bird by its colours and its call.'],
    maintain:['動詞','維護、保養','keep something in good condition','We hire a mechanic to ___ the buses so they stay safe to drive.'],
    require:['動詞','需要、要求','need something or make it necessary','This job will ___ two people because the table is too heavy for one.'],
    suggest:['動詞','建議、提出','offer an idea or possible action for others to consider','Can you ___ a quieter place for our meeting?',['recommend']],
    suitable:['形容詞','合適的、適用的','right for a particular person, use or situation','The guide says this walk is ___ for children aged six and up.'],
    valuable:['形容詞','有價值的、有用的','worth a lot of money or very useful','The ring is too ___ to leave in an unlocked drawer.'],
    aware:['形容詞','知道的、察覺到的','knowing about a situation or fact','Were you ___ that the opening time had changed?'],
    efficient:['形容詞','有效率的','working well without wasting time or resources','The new heater is more ___ and uses less electricity.'],
    frequent:['形容詞','頻繁的、常見的','happening often','The town now has more ___ bus services, with a bus every ten minutes.'],
    obvious:['形容詞','明顯的、容易察覺的','easy to notice or understand','It was ___ that the plant needed water: the soil was dry and the leaves were drooping.'],
    reliable:['形容詞','可靠的、可信賴的','able to be trusted to work well or do what is expected','We need a ___ alarm that always goes off at the right time.'],
    temporary:['形容詞','暫時的、臨時的','intended to last only a short time','The fence is ___; it will come down once the repairs are finished.'],
    accept:['動詞','接受、同意接收','agree to take something that is offered','Did you decide to ___ the invitation to her birthday party?'],
    allow:['動詞','允許、准許','give someone permission to do something','The rules do not ___ visitors to take photos here.',['permit']],
    announce:['動詞','宣布、公開告知','make important information publicly known','The organisers will ___ the winner on the main stage tonight.'],
    appear:['動詞','出現、映入眼簾','come into view or become noticeable','A rainbow might ___ when the sun comes out after the rain.'],
    arrange:['動詞','安排、事先籌備','make plans for something to happen','Could you ___ a meeting with both teams for next Thursday?',['schedule']],
    attend:['動詞','出席、參加','be present at an event','Will you ___ the school concert on Friday evening?'],
    behave:['動詞','表現、舉止','act in a particular way','We expect pupils to ___ well while a guest is speaking.'],
    communicate:['動詞','溝通、傳遞資訊','exchange information or ideas','The two crews use radios to ___ when they cannot see each other.'],
    complete:['動詞','完成、做完','finish doing or making something','Please ___ all three pages of the form before you hand it in.',['finish']],
    continue:['動詞','繼續、接著做','keep doing something without stopping','After a short break, we’ll ___ reading from page twelve.'],
    create:['動詞','創造、製作','make something new or bring it into existence','The students will ___ a poster from their own sketches.',['make','design']],
    decide:['動詞','決定、作出選擇','choose what to do after considering the options','We need to ___ whether to go by bus or train.'],
    develop:['動詞','發展、培養','grow or become more advanced over time','Reading different books can help children ___ their language skills.'],
    divide:['動詞','分開、分成','separate something into parts or groups','Please ___ the class into groups of four.',['split']],
    enter:['動詞','進入、走進','go into a place','Show your ticket before you ___ the hall.'],
    escape:['動詞','逃脫、逃離','get away from a place or a dangerous situation','The cat could ___ through the gap under the fence.'],
    examine:['動詞','檢查、仔細查看','look at something closely to check its condition','The dentist will ___ each tooth to find out what hurts.',['check','inspect']],
    expect:['動詞','預計、預料','think that something is likely to happen','We ___ the train to arrive at six, but it may be delayed.'],
    fail:['動詞','失敗、未能做到','not succeed in doing something','The team will ___ to reach its goal unless it finishes the work on time.'],
    follow:['動詞','跟隨、跟在後面','go behind someone towards the same place','Please ___ me through the building; I’ll show you the way.'],
    include:['動詞','包括、包含','have something as one part of a whole','Does the price ___ breakfast, or do we need to pay extra?',['cover']],
    introduce:['動詞','介紹、引見','present one person to another so they can meet','Could you ___ me to your colleague? We haven’t met.'],
    invent:['動詞','發明','design something that did not previously exist','Did one person ___ the first practical electric toaster?'],
    invite:['動詞','邀請','ask someone to come to an event or join an activity','We want to ___ the new neighbours to our party.'],
    join:['動詞','加入、成為成員','become a member of a group','I’d like to ___ the photography club next term.'],
    manage:['動詞','設法做到、成功做到','succeed in doing something difficult','The lock was stiff, but did you ___ to open it?'],
    notice:['動詞','留意到、察覺','become aware of something','Did you ___ that one of the names was missing?',['see']],
    offer:['動詞','主動提供、提出給予','say that you are willing to give someone something','A good host may ___ guests a glass of water when they arrive.'],
    perform:['動詞','演出、表演','present music or another kind of entertainment to an audience','The choir will ___ on stage before the awards ceremony.',['sing']],
    prefer:['動詞','較喜歡、較願意','like one thing or activity more than another','I ___ tea to coffee, especially in the morning.'],
    prevent:['動詞','防止、阻止','stop something from happening','Use a screen to ___ insects from getting into the room.',['stop']],
    produce:['動詞','生產、製造','make or grow goods in quantity','The factory can ___ two hundred bicycles a week.',['make']],
    promise:['動詞','承諾、答應','say you will definitely do something','I ___ to return your keys before you leave tomorrow.'],
    recommend:['動詞','推薦、建議','say that something is a good choice based on what you know about it','Which of these cafés would you ___ to someone who wants a quiet place to read?',['suggest']],
    reduce:['動詞','減少、降低','make an amount or level smaller','Turning off unused lights can ___ the amount of electricity we use.',['lower','cut']],
    repair:['動詞','修理、修復','make something work again after it is damaged or broken','Can the shop ___ my old watch, or will I need to buy another one?',['fix','mend']],
    replace:['動詞','替換、更換','put another thing in the place of the old one','Please ___ the dead batteries with new ones.'],
    reply:['動詞','回覆、答覆','respond to someone who has spoken or written to you','I’ll ___ to your email as soon as I have the figures.',['respond']],
    report:['動詞','報告、通報','give information about something that has happened','Please ___ the broken lock to the building manager.'],
    request:['動詞','請求、申請','ask formally for something','Students can ___ an extra copy of their results by filling in this form.'],
    return:['動詞','返回、回來','come or go back to a place you were in before','What time will you ___ to the office after lunch?'],
    select:['動詞','挑選、選取','choose someone or something from a group','Please ___ one photo from the list for the exhibition.',['choose','pick']],
    share:['動詞','分享、共用','let someone else use or have part of something','I’ll ___ my notes with you if you missed the class.'],
    support:['動詞','支持、幫助','give practical or emotional help to someone','How can we ___ new students who feel lonely?',['help']],
    survive:['動詞','生存、存活','remain alive after a difficult or dangerous situation','These plants can ___ for weeks with very little water.'],
    trust:['動詞','信任、相信','believe that someone is honest or will do what they say','I ___ her to keep the news private until Friday.'],
    understand:['動詞','理解、明白','know what something means or why it happens','Can you ___ the last paragraph, or should we read it together?'],
    warn:['動詞','警告、提醒有危險','tell someone about a possible danger or problem','Please ___ visitors not to touch the hot pipes.'],
    wonder:['動詞','想知道、感到好奇','want to know the answer to a question','I ___ why the lights are still on when the building is closed.'],
    adapt:['動詞','適應、調整以配合','change how you act to suit a new situation','It took me a few weeks to ___ to my new work schedule.',['adjust']],
    admire:['動詞','欽佩、敬佩','feel respect or approval for someone or something','I ___ her for speaking up even when it was difficult.',['respect']],
    assume:['動詞','假定、認為','accept that something is true without first checking or proving it','Don’t ___ the shop is open just because the lights are on.'],
    confirm:['動詞','確認、證實','check or state that something is true or decided','Could you ___ that our room is booked for Tuesday?',['verify']],
    connect:['動詞','連接、接合','join one thing to another so that they can work together','First ___ the charger to the socket, then plug it into your phone.'],
    contain:['動詞','含有、包含','have something inside or as an ingredient','Do these biscuits ___ peanuts?',['include']],
    convince:['動詞','使相信、說服','make someone believe that something is true','Can the photos ___ them that the bridge has already been repaired?',['persuade']],
    criticise:['動詞','批評、指出問題','express disapproval of a person, action or decision','It is easy to ___ the plan, but harder to suggest a better one.',['criticize']],
    demand:['動詞','強烈要求','ask for something firmly, as something you should receive','Customers may ___ a refund if the company charges them twice.'],
    determine:['動詞','確定、查明','find something out exactly by checking or measuring','The engineer used a laser to ___ the exact width of the room.',['measure']],
    emphasise:['動詞','強調、突出','give special importance or attention to something','Please ___ the importance of saving a copy before closing the file.',['emphasize','stress']],
    enable:['動詞','使能夠、使成為可能','give someone the means or opportunity to do something','The new ramp will ___ wheelchair users to enter the hall.',['allow']],
    ensure:['動詞','確保、保證','make certain that something happens or is true','Please check the address again to ___ that the parcel goes to the right house.'],
    establish:['動詞','建立、設立','set up an organisation, system or practice that can last','The neighbours want to ___ a permanent fund to care for the garden.',['start','create']],
    evaluate:['動詞','評估、衡量','judge how good, useful or effective something is','We will ___ the course by reviewing attendance and learner feedback.',['assess']],
    expand:['動詞','擴大、擴展','make something larger or increase its scope','The library plans to ___ its children’s section into the room next door.',['extend','enlarge']],
    express:['動詞','表達、表明','show or communicate a thought or feeling','I wanted to ___ my thanks to everyone who helped.'],
    ignore:['動詞','忽視、不理會','choose not to pay attention to someone or something','Please don’t ___ the warning on the door just because the room looks empty.'],
    influence:['動詞','影響、左右','affect the way someone thinks, acts or decides','A friend’s opinion can ___ which course you choose.',['affect']],
    intend:['動詞','打算、計畫','have a plan or purpose to do something','We ___ to keep the hall open until nine during the festival.',['plan']],
    involve:['動詞','涉及、需要某事作為一部分','include an activity as a necessary part of something','Does the job ___ working outside in winter?',['include']],
    mention:['動詞','提及、簡短說到','say something about a person or thing briefly','Did she ___ the new meeting place when she called?'],
    observe:['動詞','觀察、仔細看','watch something carefully, often in order to learn about it','From behind the screen, students can ___ how the birds feed their chicks.',['watch']],
    obtain:['動詞','取得、獲得','get something, often by asking or making an effort','You must ___ written permission before using the image.',['get']],
    participate:['動詞','參與、參加','take an active part in an activity','All students can ___ in the debate, even those who join online.',['take part']],
    persuade:['動詞','勸服、說服去做','get someone to agree to do something by giving reasons','Could you ___ him to stay for one more lesson?',['convince']],
    predict:['動詞','預測、預言','say what you think will happen in the future','Can scientists ___ how much rain will fall next month?',['forecast']],
    preserve:['動詞','保存、維護原狀','keep something in good or original condition','The museum uses special boxes to ___ old letters and photographs.',['protect']],
    publish:['動詞','出版、公開發表','make written work available for the public to read','The magazine plans to ___ her article in its June issue.'],
    react:['動詞','作出反應、回應','respond in some way to something that happens','How did the crowd ___ when the winner was announced?',['respond']],
    reflect:['動詞','反思、仔細思考','think carefully about an experience or situation','Take a few minutes to ___ on what you learned from the discussion.'],
    reveal:['動詞','揭露、公開原先隱藏的事','make something previously secret or hidden known','We won’t ___ the winner’s name until the final envelope is opened.',['disclose','announce']],
    seek:['動詞','尋求、努力取得','try to find or obtain something','If the pain continues, ___ advice from a doctor.'],
    summarise:['動詞','總結、概述','give the main points of something in a short form','Can you ___ the report in three sentences without adding your opinion?',['summarize']],
    transfer:['動詞','轉移、移轉','move something from one place, person or account to another','I need to ___ the photos from my camera to the laptop.',['copy','move']],
    accurately:['副詞','準確地、正確無誤地','in a way that matches the facts or measurements','Measure the table ___ so the new cover fits.',['precisely']],
    annual:['形容詞','每年的、一年一次的','happening once a year','The school’s ___ concert takes place every June.',['yearly']],
    appropriate:['形容詞','適當的、得體的','suitable for a particular occasion or situation','Is this wording ___ for a formal letter to a customer?',['suitable']],
    available:['形容詞','可取得的、可供使用的','ready to be used or obtained','The manual is ___ online as a free download.'],
    comfortable:['形容詞','舒適的、舒服的','pleasant to sit in, wear or use because it does not cause discomfort','These shoes are ___ enough to wear on a long walk.'],
    convenient:['形容詞','方便的、合宜的','easy or useful for a particular person’s needs','Is nine o’clock ___ for you, or should we meet later?',['suitable']],
    creative:['形容詞','有創意的、能想出新點子的','able to produce original ideas or use them in new ways','The class found a ___ way to reuse old maps as gift wrap.',['inventive']],
    dangerous:['形容詞','危險的、可能造成傷害的','likely to cause injury or other harm','It is ___ to swim here when the current is strong.',['unsafe']],
    necessary:['形容詞','必要的、不可缺少的','needed in order for something to happen or work','Is a passport ___ for this trip, or is an identity card enough?',['required']],
    accident:['名詞','意外、事故','an unexpected event that causes injury or damage','The driver hurt his arm in a road ___ on the way home.',['crash']],
    address:['名詞','地址、住址','the details that identify where a home or other building is','Please write your full ___, including the postcode, on the envelope.'],
    adult:['名詞','成年人','a person who is fully grown','Children under twelve must come to the pool with an ___.'],
    airport:['名詞','機場','a place where planes arrive or leave and passengers check in','We reached the ___ two hours before our flight.'],
    alone:['形容詞或副詞','獨自、沒有他人陪伴','without other people present','She worked ___ in the office after everyone else went home.'],
    already:['副詞','已經、早已','before now or earlier than expected','You don’t need to send the form again; we’ve ___ received it.'],
    amazing:['形容詞','令人驚嘆的、很精彩的','very surprising and impressive','From the top of the hill, we had an ___ view of the whole city.',['incredible']],
    angry:['形容詞','生氣的、憤怒的','feeling strong annoyance or displeasure','She was ___ with me for breaking her favourite cup.'],
    anywhere:['副詞','在任何地方、去任何地方','in or to any place','You may sit ___ in this room except by the fire exit.'],
    apartment:['名詞','公寓住宅、套房','a set of rooms used as a home in a larger building','Their new ___ is on the third floor and has two bedrooms.',['flat']],
    autumn:['名詞','秋季、秋天','the season between summer and winter','In ___ the leaves turn brown and start to fall.',['fall']],
    bicycle:['名詞','自行車、腳踏車','a vehicle with two wheels that you move using pedals','He rode his ___ to work instead of taking the bus.',['bike']],
    bridge:['名詞','橋、橋梁','a structure that carries a path or road over a river or another obstacle','Go over the ___ to reach the village on the other side of the river.'],
    careful:['形容詞','小心的、謹慎的','giving attention in order to avoid mistakes or harm','Be ___ when you carry that glass bowl down the stairs.',['cautious']],
    century:['名詞','世紀、一百年','a period of one hundred years','The twentieth ___ began in 1901 and ended in 2000.'],
    cheap:['形容詞','便宜的、低價的','costing little money','At only two dollars, the ticket was quite ___.',['inexpensive']],
    climate:['名詞','氣候','the usual weather conditions of a place over a long period','The island has a warm ___ even though today is unusually cold.'],
    corner:['名詞','角落、牆角','the place inside a room where two walls meet','Put the small table in the ___ between those two walls.'],
    crowded:['形容詞','擁擠的、人多的','full of people, with little room to move','The train was so ___ that we had to stand next to the door.',['packed']],
    deep:['形容詞','深的','extending a long way below the surface','The pool is too ___ for me to stand on the bottom near the diving board.'],
    empty:['形容詞','空的、沒有東西的','containing nothing','The bottle is ___; could you fill it with water?'],
    famous:['形容詞','著名的、知名的','known by many people','The city is ___ for its old stone bridge.',['renowned']],
    foreign:['形容詞','外國的、來自其他國家的','coming from or connected with another country','The school offers classes in three ___ languages, including French.'],
    friendly:['形容詞','友善的、親切的','kind and pleasant towards other people','Our new neighbours were very ___ and invited us in for tea.',['welcoming']],
    healthy:['形容詞','健康的、身體狀況良好的','in good physical condition','The check-up showed that the child was growing well and was ___.'],
    holiday:['名詞','假期、度假','a period away from work or school when you can rest or travel','We spent our summer ___ visiting family by the sea.',['vacation','break']],
    hungry:['形容詞','飢餓的、想吃東西的','wanting or needing food','I missed lunch, so I’m getting ___.'],
    island:['名詞','島、島嶼','an area of land with water all around it','A ferry takes people from the mainland to the small ___.'],
    local:['形容詞','本地的、附近地區的','belonging to or connected with a particular nearby area','We bought bread at a ___ shop just around the corner.',['nearby']],
    loud:['形容詞','響亮的、大聲的','making a strong sound that is easy to hear','The bell was so ___ that we could hear it from the garden.'],
    message:['名詞','訊息、留言','information sent to a person by speaking or writing','I left a ___ on her phone asking her to call me back.',['voicemail']],
    modern:['形容詞','現代的、新式的','related to the present time or using recent designs or ideas','The old station has a ___ entrance with automatic glass doors.',['new']],
    nervous:['形容詞','緊張的、忐忑的','worried about what is about to happen','I felt ___ just before my first driving test.',['anxious']],
    noisy:['形容詞','吵鬧的、噪音多的','making a lot of unwanted sound','The café was so ___ that we couldn’t hear each other talk.',['loud']],
    quiet:['形容詞','安靜的、聲音少的','making little or no noise','Please keep the corridor ___ while the exam is in progress.'],
    safe:['形容詞','安全的、受保護的','unlikely to cause harm or be harmed','Stay here behind the barrier, where it’s ___ to watch the race.'],
    simple:['形容詞','簡單的、容易理解的','easy to understand or do','The recipe is ___ enough for a beginner to follow.',['easy']],
    strange:['形容詞','奇怪的、異常的','unusual or unexpected','I heard a ___ sound upstairs that I couldn’t recognise.',['unusual','odd']],
    thirsty:['形容詞','口渴的、想喝水的','needing or wanting a drink','We were ___ after the long walk, so we stopped for water.'],
    useful:['形容詞','實用的、有幫助的','helping you do something or achieve a purpose','This map is ___ when the phone has no signal.',['helpful']],
    ability:['名詞','能力、本領','the skill or power to do something','Her ___ to explain difficult ideas simply makes her a good teacher.'],
    abroad:['副詞','在國外、到國外','in or to a different country from your own','He went ___ to study and now lives in Spain.',['overseas']],
    advantage:['名詞','優勢、有利條件','something that helps you succeed or makes an option better','Knowing the local language gave her an ___ when she applied for the job.',['edge']],
    afford:['動詞','有足夠的錢或時間、負擔得起','have enough money or time to buy or do something','I can’t ___ to buy a new laptop this month.'],
    attitude:['名詞','態度、看法','the way you think or feel about someone or something','His ___ towards the new rules changed after he saw why they helped.',['view']],
    balance:['名詞','平衡、適當比例','a state in which different parts of something are in suitable proportions','She is trying to find a good ___ between work and rest.'],
    behaviour:['名詞','行為、舉止','the way someone acts','The teacher praised the class for its good ___ during the trip.',['behavior','conduct']],
    cause:["動詞","導致、引起","make something happen","Heavy rain can ___ flooding near the river."],
    choice:["名詞","選擇、選項","the act of choosing or something you can choose","You have a ___ between tea and coffee."],
    community:["名詞","社區、社群","people living in the same area or sharing an interest","The local ___ raised money to repair the playground."],
    competition:["名詞","競賽、比賽","an event in which people try to win","She won first prize in the school chess ___."],
    concentrate:["動詞","集中注意力","give most or all of your attention to one thing","It is hard to ___ on my work when the television is on.",["focus"]],
    condition:["名詞","狀況、狀態","the state someone or something is in","The bicycle is old but still in good ___."],
    consequence:["名詞","後果、結果","a result of an action or situation","A serious ___ of missing the last ferry was having to stay overnight.",["result"]],
    culture:["名詞","文化","shared customs, ideas and ways of living","The exhibition explores the food and music of a different ___."],
    damage:["名詞","損害、損壞","harm that makes something less useful or valuable","The storm caused serious ___ to the roof."],
    delay:["動詞","延遲、推遲","make something happen later than planned","We need to ___ the start until the repair is complete.",["postpone"]],
    detail:["名詞","細節、一項具體信息","one small piece of information about something","I remember the route, but I forgot one ___: the name of the second street."],
    direction:["名詞","方向","the way someone or something moves or faces","The boat moved in the opposite ___ from the pier."],
    effort:["名詞","努力、付出的精力","energy or hard work used to do something","Finishing the job by noon took a lot of ___."],
    experience:["名詞","經驗","knowledge or skill gained from doing things","She has five years of ___ teaching children."],
    expert:["名詞","專家","a person with special knowledge or skill","Ask an ___ in building repair to check the wall.",["specialist"]],
    failure:["名詞","失敗、未成功","lack of success in doing something","The trial ended in ___ because none of the samples grew."],
    future:["名詞","未來、將來","the time that has not yet happened","We can’t know exactly what will happen in the ___."],
    immediately:["副詞","立即、馬上","without any delay","Leave the room ___ if the fire alarm sounds.",["right away","at once"]],
    method:["名詞","方法、做法","a particular way of doing something","This cooking ___ keeps the vegetables crisp."],
    purpose:["名詞","目的、用途","the reason why something is done or used","The main ___ of this visit is to check the equipment.",["aim"]],
    result:["名詞","結果","what happens because of an action or event","The school was pleased with the final ___ of the fundraising campaign.",["outcome"]],
    similar:["形容詞","相似的、類似的","almost the same but not identical","The twins look ___, but they have different voices.",["alike"]],
    successful:["形容詞","成功的、達到目標的","having achieved a desired result","The search was ___: the team found every missing file."],
    access:["名詞","使用權、取得的機會","the ability or right to use something","Only library members have ___ to the online archive."],
    alternative:["名詞","替代選擇、另一方案","another option that can be chosen","If the road is closed, the ferry is a useful ___."],
    approach:["名詞","方法、處理方式","a way of thinking about or dealing with a problem","Our earlier plan failed, so we need a different ___ to the problem."],
    capacity:["名詞","容量、容納量","the maximum amount something can hold","The tank has a ___ of two hundred litres."],
    complex:["形容詞","複雜的","made up of many connected parts and difficult to understand","The guide uses a diagram to explain the ___ network of pipes.",["complicated"]],
    conflict:["名詞","衝突、嚴重分歧","a serious disagreement","A serious ___ arose between the two groups over how to use the hall.",["dispute"]],
    contrast:["名詞","鮮明對比","a clear difference between two things","The white letters stand out in sharp ___ to the black background."],
    criticism:["名詞","批評、批評意見","comments that express disapproval","One common ___ of the plan is that it costs too much."],
    decline:["動詞","下降、減少","become smaller or lower in number or amount","Without rain, the water level may ___ further.",["drop","fall"]],
    essential:["形容詞","必要的、必不可少的","completely necessary","Clean water is ___ for survival.",["necessary","vital"]],
    estimate:["動詞","估算、估計","work out a number or amount without calculating it exactly","Can you ___ the cost of the repair before starting work?"],
    factor:["名詞","因素、要素","something that helps produce a result","Price was an important ___ in our decision."],
    feature:["名詞","特徵、特色","an important or noticeable part of something","The folding handle is a useful ___ of this design."],
    impact:["名詞","影響、作用","a strong effect on a person or thing","The road closure had a major ___ on nearby shops.",["effect"]],
    issue:["名詞","議題、問題","an important subject or problem people discuss","Housing costs are a major ___ in this town.",["concern"]],
    priority:["名詞","優先事項、首要任務","something more important than other things to do","Our first ___ is to make sure everyone is safe."],
    resource:["名詞","資源、可利用的材料","something useful that can help achieve a goal","This online dictionary is a useful ___ for new learners.",["tool"]],
    significant:["形容詞","顯著的、重要的","important or large enough to be noticed","There was a ___ increase in attendance after we changed the timetable.",["substantial"]],
    strategy:["名詞","策略、行動方案","a planned way of achieving a goal","The team needs a long-term ___ to reduce waste.",["plan"]],
    abstract:["形容詞","抽象的","relating to ideas rather than physical things","Justice is an ___ idea rather than an object you can hold."],
    ambiguous:["形容詞","有歧義的、意思含糊的","having more than one possible meaning","The instruction is ___: it could refer to either door."],
    anticipate:["動詞","預料、預期","expect something to happen before it does","We ___ heavier traffic this evening because of the match.",["expect"]],
    coherent:["形容詞","連貫的、有條理的","clear and logically connected","The editor arranged the notes into a ___ account of what happened."],
    comprehensive:["形容詞","全面的、涵蓋完整的","including all or nearly all important details","The guide gives a ___ overview of every stage of the process."],
    consistent:["形容詞","一致的、穩定的","keeping the same behaviour, quality or pattern over time","The laboratory used the same procedure each time to keep the measurements ___."],
    derive:["動詞","源自、來自","come from a particular source","These expressions ___ from an older form of the language.",["come","originate"]],
    distinguish:["動詞","辨別、區分","recognise the difference between things","Can you ___ the two birds by their calls alone?"],
    justify:["動詞","說明……有道理、提出充分理由","give good reasons for an action, belief or decision","How can you ___ spending that much on equipment we rarely use?"],
    recognise:['動詞','認出、辨認','know who or what someone or something is because you have encountered them before','Would you ___ her voice if she called again?',['recognize']],
    analyse:['動詞','分析、仔細研究','examine something in detail in order to understand it','We need to ___ the survey results before writing the report.',['analyze']],
    colour:['名詞','顏色、色彩','the appearance of something as red, blue, green, etc.','What ___ is your new school bag?',['color']],
    color:['名詞','顏色、色彩','the appearance of something as red, blue, green, etc.','What ___ is your new school bag?',['colour']]
  };
  const lexicalPractice = {
    cause: [
      ['senses','句中的 cause 指什麼？','“The cause of the delay is still unknown.”',
        '延誤發生的原因。',['延誤發生的原因。','延誤所帶來的結果。','延誤結束的時間。']],
      ['senses','這個句子如何使用 cause？','“Strong winds sometimes cause delays.”',
        '用動詞說強風會導致延誤。',['用動詞說強風會導致延誤。','用名詞指出某次延誤的原因。','說延誤引起了強風。']]
    ],
    condition: [
      ['senses','句中的 condition 是指什麼？','“The centre will lend you a tent on one condition: bring it back dry.”',
        '借出帳篷的前提。',['借出帳篷的前提。','帳篷目前的物理狀況。','帳篷曾經漏水的原因。']],
      ['senses','這句話描述哪方面的資訊？','“The tent is in good condition after years of use.”',
        '帳篷用過多年後狀況仍良好。',['帳篷用過多年後狀況仍良好。','借用帳篷之前必須同意一項條件。','帳篷只能借一段很短的時間。']]
    ],
    return: [
      ['senses','句中的 return 是指什麼？','“Please return the key to reception when you leave.”',
        '把鑰匙交還櫃檯。',['把鑰匙交還櫃檯。','帶著鑰匙離開。','回到櫃檯取一把新鑰匙。']],
      ['senses','搭車的人應該怎麼理解這條訊息？','“The driver will return to the station at six.”',
        '司機六點會回到車站。',['司機六點會回到車站。','司機六點把車票退給乘客。','司機六點才從車站出發。']]
    ],
    address: [
      ['senses','這裡的 address 指什麼？','“I wrote the new address on the envelope.”',
        '收件地點的通訊地址。',['收件地點的通訊地址。','一場對聽眾的正式演說。','寄出信件應付的費用。']],
      ['senses','句中的 address 是哪一種用法？','“The committee will address the problem at its next meeting.”',
        '用動詞表示著手處理問題。',['用動詞表示著手處理問題。','用名詞表示會議的地點。','用動詞表示詢問與會者的住址。']]
    ],
    protect: [
      ['usage','選出能說明安全眼鏡用途的說法。','Wear these glasses in the workshop.',
        'They protect your eyes from dust.',['They protect your eyes from dust.','They protect dust from your eyes.','They protection your eyes from dust.']],
      ['usage','哪一句用動詞表達防曬用途？','You’re writing a note about a hat.',
        'This hat helps protect your face from the sun.',['This hat helps protect your face from the sun.','This hat helps protection your face from the sun.','This hat helps protect the sun from your face.']],
      ['senses','哪個詞是動詞？','These gloves ___ your hands from heat.','protect',['protect','protection','protective']],
      ['senses','哪個詞是名詞？','The gloves provide ___ against heat.','protection',['protect','protection','protects']]
    ],
    refuse: [
      ['usage','哪個改寫保留了拒絕做某事的意思？','The visitor said, “I will not sign this form.”',
        'The visitor refused to sign the form.',['The visitor refused to sign the form.','The visitor refused for sign the form.','The visitor offered to sign the form.']],
      ['usage','哪一句表示她不肯接受幫助？','She wanted to finish the work on her own.',
        'She refused their offer of help.',['She refused their offer of help.','She asked them for help.','She offered to help them.']],
      ['senses','哪個詞能直接接 to do？','The witness may ___ to answer the question.','refuse',['refuse','reject','rejection']],
      ['senses','哪個搭配最自然？','The editor decided not to accept the manuscript.','reject the manuscript',['reject the manuscript','reject to accept the manuscript','refuse to the manuscript']]
    ],
    influence: [
      ['senses','哪個動詞與句中的 influence 意思相近？','Noise can influence concentration.','affect',['affect','effect','an effect']],
      ['senses','選出表示影響結果的名詞。','Noise can influence sleep; it can have an adverse ___ on sleep.','effect',['effect','affect','affects']]
    ]
  };
  const additionalPractice = {
    '2:21:1': [
      ['senses','選出適合空格的名詞。','She gave me some useful ___.','advice',['advice','advise','advises']],
      ['senses','選出適合空格的動詞。','I would ___ you to check the details.','advise',['advise','advice','an advice']],
      ['usage','哪一句用法正確？','You want to recommend a course.','Let me give you some advice.',['Let me give you some advice.','Let me give you an advice.','Let me advice you.']]
    ]
  };
  // RC45: reviewed, fresh contexts for existing sense and preposition points.
  const remediationContexts = {
"2:9": ["The caf\u00e9 serves very _____ coffee with breakfast.", "I need a cup of _____ coffee to stay awake.", "This _____ coffee has a rich, intense flavour."],
"2:10": ["Please _____ an effort to arrive on time.", "We must _____ an effort to include everyone.", "She will _____ an effort to improve her handwriting."],
"2:13": ["With practice you can _____ a goal.", "The team worked together to _____ its goal.", "We hope to _____ our goal by June."],
"2:14": ["The swimmer hopes to _____ a record next year.", "Can this runner _____ a record at the competition?", "Athletes train hard to _____ a record."],
"2:22:1": ["Remember to _____ your teeth after lunch.", "You should _____ your teeth after breakfast.", "Please _____ your teeth before you go to sleep."],
  "c:0": [
    "Our village will **hold** a book fair in June.",
    "The museum plans to **hold** a workshop on Saturday.",
    "We will **hold** a quiz in the school hall."
  ],
  "c:1": [
    "The jug can **hold** a litre of juice.",
    "This lift can **hold** eight people.",
    "The box can **hold** twelve small jars."
  ],
  "c:2": [
    "Can you **hold** the rope while I tie it?",
    "Please **hold** the umbrella above your head.",
    "She used both hands to **hold** the heavy tray."
  ],
  "c:3": [
    "The empty basket is quite **light**.",
    "This jacket is **light** enough to carry in my bag.",
    "The **light** parcel weighs only 100 grams."
  ],
  "c:4": [
    "The plants need more **light** to grow.",
    "A little **light** came through the curtains.",
    "We read by the **light** of a lamp."
  ],
  "c:5": [
    "The twins **run** a small bakery.",
    "My uncle helps **run** a restaurant.",
    "Volunteers **run** the community centre."
  ],
  "c:6": [
    "Water **runs** through the narrow pipe.",
    "Rainwater **runs** into the drain.",
    "A small stream **runs** through the valley."
  ],
  "c:7": [
    "You have the **right** to refuse an unfair request.",
    "Every child has a **right** to education.",
    "Members have the **right** to vote."
  ],
  "c:8": [
    "The driver received a **fine** for speeding.",
    "They paid a **fine** for breaking the rule.",
    "Parking here may result in a **fine**."
  ],
  "c:9": [
    "Reeds grow along the river **bank**.",
    "The fisherman stood on the **bank** of the stream.",
    "We walked along the **bank** of the river."
  ],
  "c:10": [
    "It was **mean** of him to insult his friend.",
    "Calling her names was a **mean** thing to do.",
    "Do not be **mean** to the new pupil."
  ],
  "c:11": [
    "The referee tried to be **fair** to both teams.",
    "Everyone received a **fair** share of the food.",
    "The judge gave both sides a **fair** hearing."
  ],
  "c:12": [
    "Do they **charge** extra for a larger room?",
    "The repair shop will **charge** us ten dollars.",
    "Some museums **charge** visitors an entrance fee."
  ],
  "c:13": [
    "You may **pick** one of these three books.",
    "Please **pick** a partner for the task.",
    "Each player can **pick** a different team name."
  ],
  "c:14": [
    "Please **set** the alarm for seven.",
    "We need to **set** a date for the picnic.",
    "Can you **set** the timer for five minutes?"
  ],
  "c:15": [
    "The main **point** of her speech was that everyone can help.",
    "His final **point** concerned the cost of the trip.",
    "I agree with your **point** about saving water."
  ],
  "c:16": [
    "Small acts of kindness **matter**.",
    "Your safety does **matter** to us.",
    "The colour does not **matter** if the size is correct."
  ],
  "c:17": [
    "Hurry or we will **miss** the train.",
    "I left early so I would not **miss** the flight.",
    "Do not **miss** the last ferry home."
  ],
  "c:18": [
    "The curtains **match** the blue carpet.",
    "Your scarf will **match** that coat.",
    "The cushions **match** the sofa perfectly."
  ],
  "c:19": [
    "The guide will **cover** several safety rules.",
    "Today's lesson will **cover** three grammar patterns.",
    "The report will **cover** transport and housing."
  ],
  "3:21:15": [
    "I plan to apply _____ a summer course.",
    "You can apply _____ a library card online.",
    "She applied _____ a travel grant."
  ],
  "3:21:16": [
    "Do you agree _____ your classmate?",
    "I agree _____ the teacher on this issue.",
    "We agree _____ you about the need for more bins."
  ],
  "3:21:17": [
    "He succeeded _____ repairing the radio.",
    "They succeeded _____ finding a safer route.",
    "Mia hopes to succeed _____ completing the challenge."
  ],
  "3:21:18": [
    "The meal consists _____ soup and bread.",
    "The course consists _____ six lessons.",
    "The kit consists _____ three separate parts."
  ],
  "3:21:19": [
    "Try to focus _____ the speaker's main idea.",
    "We should focus _____ the most urgent problem.",
    "The lesson focuses _____ reading skills."
  ],
  "3:21:20": [
    "Many people suffer _____ hay fever in spring.",
    "She suffers _____ back pain.",
    "The village suffers _____ frequent floods."
  ],
  "3:21:21": [
    "He is recovering _____ a broken leg.",
    "She needs time to recover _____ the operation.",
    "The town is recovering _____ the storm."
  ],
  "3:21:22": [
    "The team is preparing _____ the match.",
    "We must prepare _____ the interview.",
    "They prepared _____ the school concert."
  ],
  "3:21:23": [
    "The guests complained _____ the cold food.",
    "He complained _____ the long queue.",
    "Residents complained _____ the loud music."
  ],
  "3:21:24": [
    "I congratulated Ben _____ his success.",
    "We congratulated the team _____ its victory.",
    "She congratulated me _____ passing the test."
  ],
  "3:21:25": [
    "The lid prevents dust _____ entering the box.",
    "This barrier prevents cars _____ reaching the path.",
    "The cover prevents rain _____ damaging the machine."
  ],
  "3:21:26": [
    "I am accustomed _____ travelling by train.",
    "He is accustomed _____ working in a quiet room.",
    "They are accustomed _____ cold winters."
  ],
  "3:21:27": [
    "She is capable _____ carrying the box alone.",
    "The machine is capable _____ printing in colour.",
    "He is capable _____ managing the task himself."
  ],
  "3:21:28": [
    "Are you familiar _____ the rules of this game?",
    "She is familiar _____ the neighbourhood.",
    "I am familiar _____ this type of question."
  ],
  "3:21:29": [
    "My sister is keen _____ painting.",
    "The children are keen _____ playing chess.",
    "He is keen _____ learning new languages."
  ]
};
  const questionCache = new WeakMap();
  const clean = s => String(s ?? '').normalize('NFKC').toLowerCase().trim()
    .replace(/[’‘]/g, "'").replace(/[‐‑‒–—]/g, '-').replace(/\s+/g, ' ');
  const letters = s => [...clean(s)].filter(c => /^[a-z]$/.test(c));
  const day = t => new Date(t).toLocaleDateString('en-CA');
  const word = p => /^v:/.test(p.id);
  // Stable question keys distinguish retrieving a lexical spelling from producing
  // a derived form, inflecting a verb, or transcribing a dictated name.
  const courseInputKinds = Object.freeze({
    'a1-request-repeat/form':'inflection',
    'a1-form-regular-plurals/suffix':'inflection',
    'a2-change-coins-or-make-different/form':'spelling',
    'b1-take-responsibility/complement':'inflection',
    'a1-name-spelling/transcription':'transcription',
    'a1-name-spelling/request':'usage',
    'b2-reference-clear-antecedents/event':'formation',
    'c1-nominalisation-agency/word-formation':'formation',
    'b1-get-used-to-change/form':'inflection',
    'a2plus-ful-and-less-meaning/spelling':'formation',
    'a1-listen-ship-and-sheep/spelling':'spelling',
    'b1-able-suffix-practical-properties/formation':'formation',
    'b2-historic-or-historical/spelling':'formation',
    'b1-success-word-family/adverb':'formation',
    'a2plus-actually-or-currently/recall':'formation',
    'a2plus-last-final-or-duration/inflection':'inflection'
  });
  const courseInputKind = (p,q) => Object.hasOwn(courseInputKinds,
    p.id.replace(/^course:/,'')+'/'+q.id) ? courseInputKinds[p.id.replace(/^course:/,'')+'/'+q.id] : undefined;
  const spelling = (p,q) => Boolean(q.spelling || courseInputKind(p,q)==='spelling' || (word(p) && !q.options.length &&
    (/拼寫|拼写|輸入英文單詞|输入英文单词/.test(q.prompt) || clean(q.answer) === clean(p.title))));
  const dimension = (p,q) => spelling(p,q) ? 'spelling' : q.dimension || courseInputKind(p,q) || (
    /^選出中文詞義|^輸入中文詞義/.test(q.prompt) ? 'zh' :
    /^Choose the closest meaning/.test(q.prompt) ? 'en' : /^c:/.test(p.id) ? 'context' : 'practice');

  function metadata(p,q) {
    if (!spelling(p,q)) return null;
    const m = q.spelling && typeof q.spelling === 'object' ? q.spelling : reviewed[clean(q.answer)];
    if (!m) return null;
    const [pos, zh, en, sentence, alternatives = []] = m;
    if (![pos, zh, en, sentence].every(x=>typeof x === 'string' && x.trim()) ||
        !sentence.includes('___') || !/^[a-z]+(?:[-' ][a-z]+)*$/.test(clean(q.answer))) return null;
    return {pos, zh, en, sentence, alternatives};
  }

  function classifySpelling(p,q,response) {
    const typed=clean(response);
    const expected=clean(q.answer);
    if(typed===expected)return 'target';
    const accepted=metadata(p,q)?.alternatives.some(answer=>clean(answer)===typed);
    if(!accepted)return 'unlisted';
    const pairs=[['color','colour'],['recognize','recognise'],['analyze','analyse'],['criticize','criticise'],['emphasize','emphasise'],['summarize','summarise'],['behavior','behaviour']];
    if(pairs.some(pair=>pair.includes(expected)&&pair.includes(typed)))return 'regional';
    return 'synonym';
  }

  function validBackup(value) {
    const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
    const strings=x=>Array.isArray(x)&&x.every(v=>typeof v==='string');
    const timestamp=x=>Number.isFinite(x)&&x>=0&&x<=8640000000000000;
    const counter=x=>Number.isSafeInteger(x)&&x>=0;
    const validEvent=event=>object(event)&&timestamp(event.time)&&
      ['lesson','test','guided','deferred'].includes(event.event)&&
      (event.variants===undefined||strings(event.variants))&&
      (event.score===undefined||Number.isFinite(event.score));
    if(!object(value)||![1,2].includes(value.version)||
       ![value.points,value.types,value.read].every(object))return false;
    if(!Object.values(value.read).every(timestamp))return false;
    if(!Object.values(value.types).every(events=>Array.isArray(events)&&events.every(event=>
       object(event)&&typeof event.id==='string'&&typeof event.ok==='boolean'&&timestamp(event.at))))return false;
    return Object.values(value.points).every(item=>
      object(item)&&object(item.dimensions)&&Object.values(item.dimensions).every(strings)&&
      strings(item.tried)&&strings(item.days)&&Array.isArray(item.recent)&&item.recent.every(x=>typeof x==='boolean')&&
      ['stage','assisted','independent','spellingErrors','right','attempts','spellingRun'].every(k=>counter(item[k]))&&
      ['','teach','test','guided','reinforce','deferred'].includes(item.lane)&&
      (item.lane!=='guided'||strings(item.guided))&&
      (item.score===undefined||(Number.isFinite(item.score)&&item.score>=0&&item.score<=1))&&
      Array.isArray(item.test)&&item.test.every(t=>object(t)&&typeof t.key==='string'&&typeof t.ok==='boolean')&&
      (item.remediationHistory===undefined||
       (Array.isArray(item.remediationHistory)&&item.remediationHistory.every(validEvent))));
  }

  function setup(state, points) {
    const saved = state.learning;
    if (saved?.version === 2 && saved.points && saved.types && saved.read) return saved;
    const hasPriorDimensions=saved?.version===1 && saved.points && saved.types && saved.read;
    const learning = hasPriorDimensions ? {...saved,version:2} : {version:2, points:{}, types:{}, read:{}};
    const byId = new Map(points.map(p=>[p.id,p]));
    for (const log of state.logs || []) {
      if (!log || typeof log !== 'object') continue;
      const p = byId.get(log.id), q = p?.questions[log.variant];
      const at=Date.parse(log.time);
      if (!q || !Number.isFinite(at)) continue;
      if (spelling(p,q)) {
        if(log.dimension==='spelling'&&log.outcome==='correct'&&log.assisted===false&&log.hintLetters===0&&
           log.ok===true&&log.correct===q.answer&&Object.hasOwn(learning.points,p.id)){
          credit(learning.points[p.id],'independent-date',day(at),at);
        }
        continue;
      }
      if (hasPriorDimensions || log.question !== q.prompt) continue;
      // Historical hint-free success is evidence only when the original prompt, answer and variant match.
      if (log.ok === true && log.hint === false && log.correct === q.answer) {
        const item = point(learning,p.id), d = dimension(p,q);
        credit(item,d,String(q.id ?? log.variant),Date.parse(log.time));
        item.history = 'partial';
      }
    }
    state.learning = learning;
    return learning;
  }

  function point(learning,id) {
    if (!Object.hasOwn(learning.points,id)) Object.defineProperty(learning.points,id,{
      value:{dimensions:{}, tried:[], recent:[], stage:0, assisted:0, independent:0, spellingErrors:0,
        days:[], right:0, attempts:0, history:'new', lane:'', reason:'', test:[], spellingRun:0}, enumerable:true
    });
    return learning.points[id];
  }
  function credit(item,d,id,at) {
    const list = item.dimensions[d] ??= [];
    if (!list.includes(id)) list.push(id);
    const today = day(at);
    if (!item.days.includes(today)) item.days.push(today);
  }

  const alpha6Grammar = {"g:31:0": [["Every evening, Leo ___ his dog.", "walks", ["walk", "walked"]], ["My cousins ___ near the school.", "live", ["lives", "lived"]], ["Water ___ at 100°C at standard atmospheric pressure.", "boils", ["boil", "boiled"]]], "g:31:1": [["Listen! Someone ___ at the door.", "is knocking", ["knocks", "knocked"]], ["Right now, the pupils ___ a picture.", "are drawing", ["draw", "drew"]], ["Look! I ___ the kite now.", "am flying", ["fly", "flew"]]], "g:31:2": [["Last Friday, we ___ the museum.", "visited", ["have visited", "visit"]], ["She ___ never tried skiing.", "has", ["did", "is"]], ["I ___ my keys an hour ago.", "lost", ["have lost", "lose"]]], "g:31:9": [["He is carrying ___ orange bag.", "an", ["a", "some"]], ["We waited for ___ hour.", "an", ["a", "many"]], ["She wore ___ uniform.", "a", ["an", "many"]]], "g:31:10": [["This bottle holds ___ water than that one.", "less", ["fewer", "many"]], ["There are ___ buses on Sundays than on Mondays.", "fewer", ["less", "much"]], ["Use ___ salt than the recipe suggests.", "less", ["fewer", "many"]]]};
  const alpha17Contexts = {"c:22:0": ["The **book** on my desk has colourful illustrations.", "I finished reading the **book** last night.", "Please return this **book** to the library."], "c:22:2": ["My **watch** stopped at half past three.", "He checked his **watch** before leaving.", "The strap of her **watch** is broken."], "c:22:3": ["We often **watch** birds in the garden.", "Please **watch** the film carefully.", "They will **watch** the football match tonight."], "c:22:4": ["Write the **date** at the top of your worksheet.", "The **date** of the concert is 12 May.", "Please check the **date** printed on the ticket."], "c:22:6": ["What **kind** of fruit would you like?", "This **kind** of plant grows in shade.", "We sell a new **kind** of bread."], "c:22:7": ["It was **kind** of you to carry my bag.", "Our **kind** neighbour helped us find the cat.", "The nurse was very **kind** to the frightened child."], "c:22:8": ["A large **wave** splashed over the rocks.", "The surfer waited for the next **wave**.", "A **wave** carried the toy boat back to shore."], "c:22:9": ["Please **wave** goodbye to Grandma.", "We always **wave** at the driver as the bus leaves.", "The children **wave** their hands to greet the visitors."], "c:22:10": ["She wore a gold **ring** on her finger.", "He found a silver **ring** in the jewellery box.", "The jeweller repaired the broken **ring**."], "c:22:11": ["The school bell will **ring** at noon.", "I heard the telephone **ring** in the kitchen.", "The alarm will **ring** at seven tomorrow."]};
  const alpha18Contexts = {"c:22:12": ["A gardener planted flowers in the **park**.", "We walked through the **park** after lunch.", "The **park** has a playground and a pond."], "c:22:13": ["You can **park** your car near the entrance.", "Please **park** beside the white line.", "Drivers must not **park** in front of the gate."], "c:22:14": ["A **bat** flew out of the cave at dusk.", "The **bat** hung upside down from a branch.", "We saw a **bat** hunting insects after sunset."], "c:22:15": ["The player held a wooden **bat**.", "She hit the ball with her **bat**.", "He bought a new cricket **bat**."], "c:22:16": ["A **fly** landed on the window.", "The **fly** buzzed around the kitchen.", "A tiny **fly** crawled across the table."], "c:22:17": ["Birds can **fly** high above the trees.", "We will **fly** to Singapore tomorrow.", "The insects **fly** towards the light."], "c:22:18": ["Write the first **letter** of your name.", "The word begins with the **letter** B.", "The child drew a large **letter** A."], "c:22:19": ["I received a **letter** from my pen friend.", "She put the **letter** into an envelope.", "He wrote a **letter** to his grandmother."], "c:22:20": ["The geologist examined a **rock**.", "A heavy **rock** lay beside the trail.", "The lizard rested on a warm **rock**."], "c:22:22": ["A **duck** dipped its bill into the water.", "The **duck** has a broad yellow bill.", "A brown **duck** waddled towards the water."], "c:22:24": ["She turned the **key** in the lock.", "I keep my house **key** in my bag.", "The spare **key** opens the back door."], "c:22:26": ["We heard the **sound** of falling rain.", "A loud **sound** woke the baby.", "The bell made a clear **sound**."], "c:22:28": ["The garden is **flat**, with no hills.", "Put the tray on a **flat** table.", "This cycling route is mostly **flat**."], "c:22:29": ["They rent a **flat** on the third floor.", "Her **flat** has two bedrooms.", "We moved into a new **flat** last month."], "c:22:30": ["The soup was served in a ceramic **bowl**.", "There is a **bowl** of fruit on the table.", "She mixed the flour in a large **bowl**."], "c:22:32": ["He hurt his left **foot** while running.", "The shoe fits my **foot** perfectly.", "She stood on one **foot** during the exercise."], "c:22:34": ["She wore a hat on her **head**.", "He turned his **head** to look behind him.", "The child rested her **head** on the pillow."], "c:22:36": ["She raised her **arm** to ask a question.", "He carried the bag under his **arm**.", "The doctor examined her injured **arm**."], "c:22:38": ["She washed her **face** before breakfast.", "A smile appeared on his **face**.", "The child covered her **face** with her hands."], "c:22:40": ["We ate dinner at the kitchen **table**.", "Put your books on the **table**.", "Four chairs stood around the **table**."], "c:22:42": ["We invited ten friends to the birthday **party**.", "Everyone danced at the **party**.", "She brought a cake to the school **party**."], "c:22:44": ["A farmer planted corn in the **field**.", "The horses grazed in a grassy **field**.", "We walked across the **field** to the farm."], "c:22:46": ["A bright **star** shone in the night sky.", "The telescope helped us see a distant **star**.", "We spotted the first **star** after sunset."], "c:22:47": ["The film **star** signed autographs for fans.", "She became a television **star** after the show.", "The pop **star** sang her latest song on stage."], "c:22:48": ["The window is made of thick **glass**.", "Broken **glass** lay on the floor.", "The artist made a sculpture from coloured **glass**."], "c:22:49": ["He filled a **glass** with water.", "She drank a **glass** of juice.", "Please bring me a clean **glass** for my drink."], "c:22:50": ["The **room** has a bed and a wardrobe.", "We painted the walls of the **room** blue.", "The teacher opened the door to the **room**."], "c:22:54": ["A small **mouse** ran behind the cupboard.", "The cat watched a **mouse** near the wall.", "The **mouse** hid in a hole in the floor."], "c:22:55": ["Click the left button on your **mouse**.", "Move the **mouse** to position the cursor.", "My wireless **mouse** needs a new battery."], "c:22:58": ["She feels **well** again after her illness.", "I hope your grandmother is **well** now.", "He was not **well** enough to attend school."], "2:22:4": ["Can I _____ a phone call from your office?", "She went outside to _____ a phone call.", "Before the meeting, I must _____ a phone call."], "2:22:6": ["They plan to _____ shopping on Saturday.", "Let's _____ shopping for a birthday present.", "I often _____ shopping after work."], "2:22:7": ["The children must _____ dressed before leaving.", "Please _____ dressed in your school uniform.", "I usually _____ dressed as soon as I wake up."], "2:22:8": ["I want to _____ a shower before dinner.", "After the long walk, we can _____ a shower.", "Please _____ a shower before using the swimming pool."]};
  const alpha24Grammar = {"g:13": [["The nurse ___ treated me was very kind.", "who", ["where", "when"]], ["The student ___ found the wallet returned it.", "who", ["what", "where"]], ["The driver ___ stopped to help was a volunteer.", "who", ["when", "where"]]], "g:14": [["The bridge was ___ last year.", "built", ["build", "building"]], ["The parcels were ___ yesterday.", "delivered", ["deliver", "delivering"]], ["The museum is ___ every Monday.", "closed", ["close", "closing"]]], "g:21:4": [["We used to ___ to school together.", "walk", ["walking", "walked"]], ["He used to ___ stamps.", "collect", ["collecting", "collected"]], ["They used to ___ near the river.", "camp", ["camping", "camped"]]], "g:21:5": [["She is used to ___ on crowded trains.", "travelling", ["travel", "travelled"]], ["We are used to ___ early.", "starting", ["start", "started"]], ["He is used to ___ in a noisy room.", "studying", ["study", "studied"]]], "g:21:7": [["It was ___ an interesting story.", "such", ["so", "too"]], ["The water was ___ cold that we stayed outside.", "so", ["such", "enough"]], ["They are ___ helpful neighbours.", "such", ["so", "too"]]]};
  const alpha25Contexts = {"c:22:1": ["We should **book** a table for Saturday.", "I called to **book** a seat on the coach.", "Can you **book** a room near the airport?"], "c:22:5": ["She ate a dried **date** after lunch.", "A sweet **date** was inside the pastry.", "He added a chopped **date** to his porridge."], "c:22:21": ["Please **rock** the cradle gently.", "The waves began to **rock** the boat.", "She likes to **rock** back and forth in the chair."], "c:22:23": ["You must **duck** under the low branch.", "He had to **duck** to avoid the flying ball.", "Please **duck** as you pass through the low doorway."], "c:22:25": ["Trust is a **key** part of teamwork.", "Safety is a **key** consideration in the design.", "Clear communication plays a **key** role in this project."], "c:22:31": ["She will **bowl** the first ball in the cricket match.", "He learned to **bowl** accurately at the stumps.", "It is his turn to **bowl** in the cricket game."], "c:22:33": ["We stopped at the **foot** of the mountain.", "A village lies at the **foot** of the hill.", "There is a path at the **foot** of the cliff."], "c:22:35": ["She is the **head** of the science department.", "The **head** of the company attended the meeting.", "We spoke to the **head** of the school."], "c:22:37": ["He rested his elbow on the **arm** of the chair.", "The sofa has a wide **arm** on each side.", "The wooden **arm** of the chair needs repair."], "c:22:39": ["We must **face** the problem together.", "The team will **face** a difficult decision.", "She is ready to **face** her fears."], "2:22:10": ["You should not _____ a risk with your savings.", "Climbers sometimes _____ a risk when the weather changes.", "She was willing to _____ a risk to start a business."], "2:22:11": ["May I _____ a suggestion about the timetable?", "Anyone can _____ a suggestion during the meeting.", "He wanted to _____ a suggestion for improving the service."], "2:22:12": ["We use email to _____ in touch with old friends.", "Please _____ in touch after you move.", "They promised to _____ in touch during the holidays."], "2:22:13": ["Only the manager can _____ permission to enter.", "Parents must _____ permission before the trip.", "The owner agreed to _____ permission for the repairs."], "2:22:14": ["Everyone can _____ part in the discussion.", "She hopes to _____ part in the school play.", "Several teams will _____ part in the competition."]};
  function questions(p) {
    if (questionCache.has(p)) return questionCache.get(p);
    const entries = p.questions.map((q,i)=>({q,i,key:String(q.id ?? i),d:dimension(p,q)}));
    questionCache.set(p,entries);
    if (!word(p)) {
      for (const [index,[d,prompt,sentence,answer,options]] of (additionalPractice[p.id]||[]).entries()) {
        entries.push({q:{prompt,sentence,answer,options,explanation:answer},i:-100-index,key:'contrast-'+index,d});
      }
      for (const [index,sentence] of (remediationContexts[p.id]||[]).entries()) {
        const source=p.questions[index%2];
        // Retain the original sense, answer and distractors; use new contexts.
        const q={...source,sentence};
        entries.push({q,i:-300-index,key:'rc45-remediation-'+index,d:dimension(p,q)});
      }
      for (const [index,sentence] of (alpha17Contexts[p.id]||[]).entries()) {
        const q={...p.questions[index%2],sentence};
        entries.push({q,i:-500-index,key:"alpha17-sense-"+index,d:dimension(p,q)});
      }
      for (const [index,sentence] of (alpha18Contexts[p.id]||[]).entries()) {
        const q={...p.questions[index%2],sentence};
        entries.push({q,i:-600-index,key:"alpha18-context-"+index,d:dimension(p,q)});
      }
      for (const [index,sentence] of (alpha25Contexts[p.id]||[]).entries()) {
        const q={...p.questions[index%2],sentence};
        entries.push({q,i:-800-index,key:"alpha25-context-"+index,d:dimension(p,q)});
      }
      for (const [index,[sentence,answer,wrong]] of (alpha24Grammar[p.id]||[]).entries()) {
        const q={prompt:'Choose the best answer.',sentence,answer,options:[answer,...wrong],explanation:p.questions[0].explanation};
        entries.push({q,i:-700-index,key:'alpha24-grammar-'+index,d:dimension(p,q)});
      }
      for (const [index,[sentence,answer,wrong]] of (alpha6Grammar[p.id]||[]).entries()) {
        const q={prompt:'Choose the best answer.',sentence,answer,options:[answer,...wrong],explanation:p.questions[0].explanation};
        entries.push({q,i:-400-index,key:'alpha6-grammar-'+index,d:dimension(p,q)});
      }
      return entries;
    }
    const zh = entries.find(e=>e.d==='zh')?.q;
    const en = entries.find(e=>e.d==='en')?.q;
    const title = p.title;
    // The second prompt asks for recall rather than repeating the same options.
    if (zh?.options.length) entries.push({
      q:{...zh, options:[], prompt:'根據單詞輸入中文詞義：'+title, alternatives:zh.answer.split(/[、；;]/)},
      i:-1, key:'zh-recall', d:'zh'
    });
    if (en?.options.length) {
      const wrong = zh?.options.filter(x=>x!==zh.answer) || [];
      if (wrong.length) entries.push({
        q:{...en,prompt:'讀英文釋義，選出相應的中文詞義。',sentence:en.answer,
          answer:zh.answer,options:[zh.answer,...wrong]},i:-2,key:'en-interpret',d:'en'
      });
      const example = en.explanation?.match(/[。][^\n]+?\.\s+(.+)$/)?.[1];
      const titlePattern=clean(title).replace(/[^a-z]/g,'');
      const usableExample=titlePattern && example && new RegExp('\\b'+titlePattern+'\\b','i').test(example)
        ? example : null;
      const audited=entries.map(e=>metadata(p,e.q)).find(Boolean);
      const auditedExample=audited?.sentence.replace('___',title);
      if ((usableExample||auditedExample) && zh?.options.length) {
        entries.push({
          q:{...zh,prompt:'在例句中，'+title+' 表達哪個意思？',sentence:usableExample||auditedExample},
          i:-3,key:'context-meaning',d:'context'
        },{
          q:{...en,prompt:'哪個英文解釋符合 '+title+' 在這句的用法？',sentence:auditedExample||usableExample},
          i:-4,key:'context-explain',d:'context'
        });
      }
    }
    for (const [index,[d,prompt,sentence,answer,options]] of (lexicalPractice[clean(title)]||[]).entries()) {
      entries.push({q:{prompt,sentence,answer,options,explanation:answer},i:-10-index,key:d+'-'+index,d});
    }
    return entries;
  }

  function requirements(p) {
    return [...new Set(questions(p).filter(e=>e.d!=='spelling').map(e=>e.d))];
  }
  // Keep historical records intact, but count only distinct keys that still match
  // a real question in the same dimension. Imported stale keys cannot unlock spelling.
  function evidenceCount(p,item,d) {
    const allowed = new Set(questions(p).filter(e=>e.d===d).map(e=>e.key));
    return new Set((item?.dimensions[d]||[]).filter(key=>allowed.has(key))).size;
  }
  function unlocked(p,item,cfg=defaults) {
    const applicable = requirements(p);
    return word(p) && applicable.length>0 && applicable.every(d=>evidenceCount(p,item,d)>=cfg.distinct);
  }
  function eligible(p,item,cfg=defaults) {
    const canSpell=unlocked(p,item,cfg) && !item?.lane;
    return questions(p).filter(e=>e.d!=='spelling' || (canSpell && metadata(p,e.q)));
  }
  function select(p,item,offset=0,cfg=defaults,reviewDue=false) {
    const pool = eligible(p,item,cfg);
    if (!pool.length) return null;
    if (item?.lane==='guided') {
      const untried=pool.filter(e=>!item.guided.includes(e.key));
      const previous=pool.find(e=>e.key===item.lastKey)?.d;
      const different=untried.filter(e=>e.d!==previous);
      if(different.length)return different.find(e=>e.q.options.length>0)||different[0];
      return untried.find(e=>e.q.options.length>0)||untried[0]||null;
    }
    if (item?.lane==='test' || item?.lane==='reinforce') {
      const untried=pool.filter(e=>!item.test.some(t=>t.key===e.key));
      const alternative=untried.filter(e=>e.key!==item.lastKey);
      const previous=pool.find(e=>e.key===item.lastKey)?.d;
      return alternative.find(e=>e.d!==previous&&!item.guided?.includes(e.key)) || alternative.find(e=>e.d!==previous) || alternative.find(e=>!item.guided?.includes(e.key)) || alternative[0] || untried[0] || null;
    }
    const pending=pool.filter(e=>e.d!=='spelling' &&
      evidenceCount(p,item,e.d)<cfg.distinct &&
      !item?.dimensions[e.d]?.includes(e.key));
    if (word(p) && pending.length) return pending[offset%pending.length];
    const spellings=pool.filter(e=>e.d==='spelling');
    if (spellings.length && (!item?.independent || (reviewDue && (item.dimensions['spelling-review']?.length||0)<cfg.longSpellingReviewDays))) return spellings[offset%spellings.length];
    return pool[offset%pool.length];
  }

  function startRemediation(learning,p,at=Date.now(),cfg=defaults) {
    const item=point(learning,p.id);
    const available=eligible(p,item,cfg).length;
    const guided=item.reason==='test-below-threshold'||item.reason==='insufficient-variants'||available<cfg.minimumTestSize;
    item.readAt=at;
    (item.remediationHistory ??= []).push({
      time:at,event:'lesson',reason:item.reason,availableVariants:available
    });
    learning.read[p.id]=at;
    item.test=[];
    item.guided=[];
    item.lane=guided?'guided':'test';
    return item;
  }

  function pattern(answer,stage,cfg=defaults) {
    const chars=[...clean(answer)], slots=chars.flatMap((c,i)=>/^[a-z]$/.test(c)?[i]:[]);
    const rounded = x=>x<1?Math.round(slots.length*x):x;
    const count=Math.min(Math.max(0,slots.length-1),...cfg.hints.slice(0,stage+1).map(rounded));
    const fixed=new Set(Array.from({length:count},(_,i)=>slots[Math.floor((i+0.5)*slots.length/count)]));
    return chars.map((char,i)=>({char,letter:slots.includes(i),fixed:fixed.has(i)}));
  }

  function mark(learning,p,entry,outcome,{at=Date.now(),hints=0,assisted=false,due=false,priorDate=null}={},cfg=defaults) {
    const item=point(learning,p.id);
    if (outcome==='ambiguous') return item;
    item.lastKey=entry.key;
    if (outcome==='skipped') {
      item.lane='teach';item.reason='spelling-skip';item.stage=Math.max(0,item.stage-1);
      item.test=[]; return item;
    }
    if (item.lane==='guided') {
      if(!item.guided.includes(entry.key))item.guided.push(entry.key);
      const available=eligible(p,item,cfg).length;
      if(item.guided.length>=Math.min(cfg.guidedSize,available)){
        item.lane=available>=cfg.minimumTestSize?'test':'deferred';
        if(item.lane==='deferred')item.reason='insufficient-variants';
        (item.remediationHistory ??= []).push({
          time:at,event:item.lane==='deferred'?'deferred':'guided',reason:item.reason,
          variants:[...item.guided],availableVariants:available
        });
      }
      return item;
    }
    if (!item.tried.includes(entry.key)) item.tried.push(entry.key);
    const {d}=entry, ok=outcome==='correct';
    const isSpelling=d==='spelling';
    const independent=!assisted && !hints;
    if (isSpelling) {
      if (ok) {
        item.spellingRun=0;
        if (independent) {
          item.independent++;
          credit(item,'independent',entry.key,at);
          credit(item,'independent-date',day(at),at);
          if(due&&priorDate&&day(priorDate)!==day(at))credit(item,'spelling-review',day(at),at);
        }
        else {item.assisted++;credit(item,'assisted',entry.key,at)}
        item.stage=Math.min(cfg.hints.length-1,item.stage+1);
      } else {
        item.spellingErrors++;item.spellingRun++;
        item.stage=Math.max(0,item.stage-1);
      }
    } else if (ok && independent) credit(item,d,entry.key,at);
    if (independent) {
      item.attempts++;if(ok)item.right++;
      if (ok && due && priorDate && day(priorDate)!==day(at)) credit(item,'review',day(at),at);
    }
    if (!isSpelling && item.lane==='test') {
      if (!item.test.some(t=>t.key===entry.key)) item.test.push({key:entry.key,ok:ok&&independent});
      const available=eligible(p,item,cfg).length, size=Math.min(cfg.testSize,available);
      if (item.test.length>=size) {
        const score=item.test.filter(t=>t.ok).length/item.test.length;
        item.score=score;
        const passed=size>=cfg.minimumTestSize&&score>=cfg.passRate;
        (item.remediationHistory ??= []).push({
          time:at,event:'test',reason:item.reason,score,passed,
          variants:item.test.map(t=>t.key),correct:item.test.filter(t=>t.ok).length
        });
        item.lane=passed?'':'teach';
        item.reason=item.lane?(size<cfg.minimumTestSize?'insufficient-variants':'test-below-threshold'):'';
        item.test=[];item.recent=[];
      }
      return item;
    }
    if (!independent && ok) return item;
    item.recent.push(ok);
    item.recent=item.recent.slice(-cfg.recent);
    const type=p.module || String(p.cat);
    (learning.types[type] ??= []).push({id:p.id,ok,at,kind:isSpelling?'spelling':'knowledge'});
    learning.types[type]=learning.types[type].slice(-cfg.recent);
    const misses=item.recent.filter(x=>!x).length;
    const sameType=learning.types[type].filter(x=>!x.ok&&x.kind==='knowledge');
    const repeatedType=sameType.length>=cfg.failures && new Set(sameType.map(x=>x.id)).size>=2;
    const crossDay=!ok && due && priorDate && day(priorDate)!==day(at);
    if (crossDay || misses>=cfg.failures || (!ok&&!isSpelling&&repeatedType) || item.spellingRun>=cfg.spellingFailures) {
      if(repeatedType)learning.types[type]=[];
      item.lane='teach';item.test=[];item.reason=crossDay?'cross-day':isSpelling?'spelling':repeatedType?'knowledge-type:'+type:'knowledge';
      if(isSpelling && item.spellingRun>=cfg.spellingFailures) {
        delete item.dimensions.context;
        item.stage=0;item.spellingRun=0;
      }
    } else if(!ok && misses>=cfg.reinforce) {
      item.lane='reinforce';item.reason=isSpelling?'spelling':'knowledge';
    } else if(ok && item.lane==='reinforce') item.lane='';
    return item;
  }

  function status(p,item,fsrs,cfg=defaults) {
    if (!item?.tried.length && !item?.days.length) return fsrs||item ? '已接觸' : '未學習';
    if (item.lane) return '薄弱';
    const dims=requirements(p);
    const semantic=dims.length && dims.every(d=>{
      const available=questions(p).filter(e=>e.d===d).length;
      return evidenceCount(p,item,d)>=(word(p)?cfg.distinct:Math.min(cfg.distinct,available));
    });
    if (!semantic || (word(p) && !item.independent)) return '學習中';
    const good=item.attempts>0 && item.right/item.attempts>=cfg.accuracy;
    const independentDays=item.dimensions['independent-date']?.length||0;
    const spellingReviews=item.dimensions['spelling-review']?.length||0;
    if (!good || (item.dimensions.review?.length||0)<cfg.masteryDays ||
        (word(p)&&(independentDays<cfg.independentSpellDays||spellingReviews<cfg.spellingReviewDays))) return '初步掌握';
    const enoughReviews=(item.dimensions.review?.length||0)>=cfg.longDays &&
      (!word(p)||spellingReviews>=cfg.longSpellingReviewDays);
    return enoughReviews&&fsrs?.stability>=cfg.stabilityDays?'長期掌握':'已掌握';
  }

  const api={defaults,labels,clean,letters,word,spelling,courseInputKind,metadata,classifySpelling,validBackup,setup,point,questions,requirements,evidenceCount,unlocked,eligible,select,startRemediation,pattern,mark,status};
  global.WPLearning=api;
  if (typeof module!=='undefined') module.exports=api;
})(typeof window==='undefined'?globalThis:window);
