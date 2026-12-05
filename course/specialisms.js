'use strict';

(() => {
  // Every exercise below has its own prompt, context, answer and explanation.
  const add = ({id, unitId, level, module, cat, title, objective, notes, example, speaking, writing, questions}) => {
    globalThis.WPCurriculum.lessons.push({
      id, unitId, level, module, cat, title, objective, notes, example,
      speaking: {prompt: speaking[0], checks: speaking.slice(1)},
      writing: {prompt: writing[0], model: writing[1], checks: writing.slice(2)},
      questions: questions.map(([key, skill, task, prompt, sentence, answer, options, explanation]) => ({
        id: key, skill, task, prompt, answer, options, explanation,
        ...(skill === 'listening' ? {transcript: sentence, audioFile: 'course/' + id + '.mp3'} : {sentence})
      }))
    });
  };

  add({
    id: 'a1-room-inventory', level: 'A1', module: 'grammar', cat: 4, title: '用 there is 和 there are 介紹房間',
    objective: '依單複數描述物件是否存在，並用短問答確認。',
    notes: '第一次介紹某處有甚麼，可用 there is 加單數名詞，或 there are 加複數名詞。問句把 is 或 are 放在 there 前。否定時在 is 或 are 後加 not。已有明確指涉時，直接說 The lamp is on the desk。',
    example: 'There is a lamp in the room. There are two chairs. Are there any shelves? No, there aren’t.',
    speaking: ['向同伴介紹房間裡的一件物品及兩件同類物品，然後詢問有沒有窗戶。', '單複數搭配正確', '問句以 Is 開頭'],
    writing: ['給借用教室的人寫兩句，說明教室有一張桌子但沒有椅子。', 'There is a table. There aren’t any chairs.', '說明桌子存在', '用複數否定說明沒有椅子'],
    questions: [
      ['count','listening','從描述核對物件數量','房間裡有幾扇窗？','There are two windows in the room. There is a small desk by the door.','兩扇',['一扇','兩扇','三扇'],'two windows 表示有兩扇窗。a small desk 是另一件物品。'],
      ['agreement','writing','修正主謂搭配','方括號內應改成哪個英文單詞？','There [is] three books on the desk.','are',[],'three books 是複數，因此用 there are。'],
      ['question','reading','辨認存在問句','你想問店裡有沒有洗手間，哪句合適？','','Is there a toilet here?',['Is there a toilet here?','Is the toilet clean?','Where are the toilets?'],'Is there a toilet here? 詢問是否有洗手間。Where are the toilets? 詢問位置。'],
      ['negative','reading','理解否定描述','哪一項並未提供？','There is a kettle, but there aren’t any cups.','杯子',['熱水壺','杯子','兩者都有'],'aren’t any cups 表示沒有杯子。'],
      ['referent','reading','區分介紹物件與交代位置','你和同伴都知道是哪一盞燈。哪句直接回答 Where is the lamp?','','The lamp is on the desk.',['The lamp is on the desk.','Is there a lamp in the room?','There are two desks.'],'the lamp 指對話雙方已知道的燈，on the desk 交代位置。']
    ]
  });

  add({
    id: 'a2-book-a-room', level: 'A2', module: 'vocabulary', cat: 0, title: '辨認 book 的名詞與動詞用法',
    objective: '從句法和場景判斷 book 是書籍或預約，並寫出簡短預約請求。',
    notes: 'a book、two books 的 book 是可數名詞。book a room 的 book 是動詞，意為預訂。確認預訂可說 confirm a booking。預訂尚未確認時，避免寫成 We have a room。',
    example: 'I’d like to book a room for Friday. Could you confirm the booking?',
    speaking: ['致電旅館，預訂星期六的一間雙人房，再詢問能否收到確認。', '用 book 表達預訂', '交代房型與日期'],
    writing: ['用英文寫信預訂明晚兩人座位，表明七點為首選。', 'I’d like to book a table for two tomorrow evening. Is seven o’clock available?', '交代人數與日期', '詢問時間是否可訂'],
    questions: [
      ['request','listening','辨認動詞所指的交易','說話者想預訂甚麼？','Hello, I’d like to book a table for two at seven, please.','兩人餐桌',['兩本書','兩人餐桌','雙人房'],'book 在此是預訂；a table for two 表示供兩人使用的餐桌。'],
      ['noun','reading','從限定詞辨認名詞','哪個線索顯示 book 是名詞？','Put the book back on the shelf, please.','the 直接放在 book 前',['the 直接放在 book 前','句末有 please','back 表示返回'],'the book 是名詞片語，整體作 put 的受詞。'],
      ['status','reading','判斷預訂狀態','哪則回覆表示訂房已完成？','','Your booking is confirmed.',['Your booking is confirmed.','We’re still checking availability.','Please tell us which date you want.'],'confirmed 表示預訂已確認。其餘回覆仍在查詢階段。'],
      ['verb-form','writing','用動詞原形完成請求','方括號內應改成哪個英文單詞？','Can I [booking] a seat for the afternoon show?','book',[],'Can I 後用動詞原形，book a seat 表示預訂座位。'],
      ['intent','reading','對應不同語義的實際行動','Sam 要訂旅館。哪個網站按鈕能開始這個流程？','','Book a room',['Book a room','Open the guest book','Read the guidebook'],'Book a room 啟動訂房；guest book 是訪客留言簿。']
    ]
  });

  add({
    id: 'b1-take-responsibility', level: 'B1', module: 'collocation', cat: 2, title: '用 take responsibility 承擔責任',
    objective: '區分承擔責任、原有職責和承認錯誤，選擇符合情境的搭配。',
    notes: 'take responsibility for 表示主動承擔責任，for 後接名詞或動名詞。be responsible for 可描述既定職責。admit a mistake 著重承認做錯，後續承擔處理責任要另行交代。',
    example: 'I take responsibility for sending the wrong link. I’ll send everyone the correct one today.',
    speaking: ['告訴小組你寄錯連結，承擔處理責任並說出補救時間。', '說清楚自己負責的事件', '提出具體補救'],
    writing: ['寫兩句給同事，說明你負責補發漏寄的附件及完成時間。', 'I take responsibility for leaving out the attachment. I’ll resend it before noon.', '用搭配交代失誤', '補救措施與時間明確'],
    questions: [
      ['promise','listening','判斷誰將承擔處理責任','誰表示會處理更正？','I take responsibility for the incorrect figures, and I’ll send the correction this afternoon.','說話者',['說話者','數據供應商','主管'],'I take responsibility 加上 I’ll send 表明說話者會親自跟進。'],
      ['collocation','writing','選擇承擔責任的主要動詞','用一個英文單詞補上主動承擔責任的搭配。','I ___ responsibility for the decision.','take',[],'take responsibility for 是常見搭配，表示承擔某事的責任。'],
      ['duty','reading','區分固定職責與補救責任','哪句最直接說明 Mia 的日常職務？','','Mia is responsible for checking invoices every week.',['Mia is responsible for checking invoices every week.','Mia admitted she missed one invoice.','Mia offered to correct today’s invoice.'],'every week 顯示例行工作，be responsible for 可用來描述職責。'],
      ['complement','writing','修正介詞後的動詞形式','方括號內應改成哪個英文單詞？','I take responsibility for [send] the wrong file.','sending',[],'for 是介詞。若後面用動詞表達事件，這裡用 sending。'],
      ['action','reading','判斷是否提出具體補救','哪句同時承擔失誤和說明補救？','','I take responsibility for the error and will replace the file today.',['I take responsibility for the error and will replace the file today.','I admit there is an error.','The file should be correct.'],'第一句明確承擔責任，並指定今天更換檔案。']
    ]
  });

  add({
    id: 'b2-elephant-in-room', level: 'B2', module: 'idiom', cat: 1, title: '辨認刻意迴避的明顯問題',
    objective: '在會議語境理解 the elephant in the room 並改寫成直接表述。',
    notes: 'the elephant in the room 是眾人知道、卻避而不談的明顯問題。它不只表示問題很大。正式報告可指名問題，再交代過去未討論的情況。',
    example: 'We discussed the posters for an hour, but the elephant in the room was that we had no venue.',
    speaking: ['模擬籌備會議，以委婉方式提出大家避談的人手短缺。', '明確指出問題', '提出可討論的下一步'],
    writing: ['把 The elephant in the room is funding 改寫為正式會議紀錄。', 'The group had not yet discussed the unresolved funding gap.', '指明資金缺口', '說明先前未談及'],
    questions: [
      ['identify','listening','找出慣用語指涉','大家避談的是甚麼？','We all know the deadline is impossible. Can we finally talk about the elephant in the room?','無法達成的期限',['預算已用完','無法達成的期限','工作分配不均'],'前句 the deadline is impossible 指出共同知悉的問題。'],
      ['condition','reading','分辨適用與不適用的情境','哪個情境最符合這個慣用語？','','全組知道資金已用完，開會時卻只談宣傳。',['全組知道資金已用完，開會時卻只談宣傳。','一個故障只有技師知道。','一個重大錯誤正在會議中密切討論。'],'適用情境同時具備問題明顯、與會者知悉以及刻意迴避。'],
      ['register','reading','把比喻改為可查證的會議紀錄','哪句最適合作為會議紀錄？','The elephant in the room was the missing licence.','The committee had not discussed the missing licence.',['The committee had not discussed the missing licence.','The committee resolved the licensing issue.','Nobody knew that a licence was required.'],'改寫保留缺少執照及未討論兩點，未加上解決問題或無人知悉。'],
      ['form','writing','補全固定片語的介詞','填一個英文單詞。','We need to address the elephant ___ the room.','in',[],'固定慣用語是 the elephant in the room。'],
      ['reply','reading','選擇能把討論帶回問題的回應','下列哪句能接續 A 的話？','A: The elephant in the room is that nobody has tested the booking form.','Then let’s schedule a test before we accept bookings.',['Then let’s schedule a test before we accept bookings.','We can pick a different font for the form.','Yes, the meeting room is too small.'],'安排測試直接處理此前迴避的問題。']
    ]
  });

  add({
    id: 'b1-put-off', level: 'B1', module: 'phrasal', cat: 1, title: '用 put off 表示延後',
    objective: '表達延後而非取消，並在可分片語動詞中正確放置代詞。',
    notes: 'put off an event 表示延後，並不表示活動撤銷。名詞受詞可放在 put 和 off 中間或 off 後，代詞 it/them 須放中間。put off making a decision 中，making 表示暫延的行動。',
    example: 'We put the meeting off until Friday. We couldn’t put it off any longer.',
    speaking: ['通知同伴下午會議改到明早，並說明為何需要延後。', '說明會議仍會舉行', '給出新時間'],
    writing: ['同事問要不要今天決定。用 it 回覆決定延到星期五，並交代理由。', 'Let’s put it off until Friday so we can read the full report.', 'it 放在 put 和 off 中間', '有新期限和理由'],
    questions: [
      ['new-time','listening','辨認目前排定的日期','研討會目前改到哪一天？','We’ve put the workshop off until next Monday. It’s still going ahead.','下週一',['這週一','下週一','活動已取消'],'until next Monday 指新日期，still going ahead 明說活動仍舉行。'],
      ['pronoun','reading','判斷受詞代詞的位置','event 已在上文出現，哪句可用 it 指回這場活動？','','Let’s put it off.',['Let’s put it off.','Let’s put off it.','Let’s it put off.'],'可分片語動詞的受詞代詞要放在 put 和 off 中間。'],
      ['cancel','reading','區分延期與撤銷','哪句明確表示活動取消？','','They called off the concert.',['They called off the concert.','They put the concert off until June.','They moved the concert to a later date.'],'call off 指取消；其他兩句都表示改到較晚日期。'],
      ['action','writing','寫出暫延行動的動名詞','方括號內應改成哪個英文單詞？','We can’t put off [decide] until after the deadline.','deciding',[],'這裡 put off 後接動名詞片語，用 deciding 指作決定這件事。'],
      ['no-date','reading','判斷是否提供重新安排日期','能從通知確定甚麼？','We’re putting off the repairs. We’ll announce a new date soon.','修繕將延後，日期尚未公布。',['修繕將延後，日期尚未公布。','修繕已取消。','修繕明天開始。'],'putting off 指延後，後句表示新日期稍後公布。']
    ]
  });

  add({
    id: 'a2-by-or-until', level: 'A2', module: 'preposition', cat: 3, title: '區分 by 的期限與 until 的持續',
    objective: '依活動是截止前完成或持續到某時，選擇 by 或 until。',
    notes: 'by Friday 表示最晚星期五完成，可以提早。until Friday 表示某個狀態或活動持續至星期五。若是否包含星期五整天很重要，直接寫出具體時間。',
    example: 'Send the form by noon. The office will stay open until five.',
    speaking: ['告知來訪者最晚交表時間與櫃檯開放到幾點。', '交表用 by', '開放時間用 until'],
    writing: ['寫一則圖書館通知，書籍須在三點前歸還，館內開放至五點。', 'Please return your books by three. The library stays open until five.', '明示歸還期限', '以 until 說明持續時間'],
    questions: [
      ['deadline','listening','分開期限與營業時間','表格最晚何時提交？','Send the form by two. The office will stay open until four.','兩點',['兩點','四點','只要在關門前都行'],'by two 是交表期限；until four 只描述辦公室開放時間。'],
      ['state','writing','為持續狀態選擇介詞','填入 by 或 until。','The lights stay on ___ midnight.','until',[],'stay on 表示持續亮著，用 until 標示終點。'],
      ['early','reading','判斷提前提交是否符合要求','星期一提交符合要求嗎？','Please submit your application by Tuesday.','符合，星期二是最晚期限。',['符合，星期二是最晚期限。','不符合，必須星期二當天提交。','無法判斷，星期五才截止。'],'by Tuesday 允許星期二或之前完成。'],
      ['replace','reading','辨認改動介詞後的含義','把 Work until noon 改成 Finish by noon，意思怎麼變？','','由持續工作到中午改為最晚中午完成。',['由持續工作到中午改為最晚中午完成。','由明天工作改成今天工作。','改成中午才開始工作。'],'finish 是有終點的動作，by 標示最晚完成時間。'],
      ['negation','reading','理解 not until 的起點限制','櫃檯最早何時開放？','The desk won’t open until ten.','十點',['九點','十點','十點前任何時間'],'won’t open until ten 表示十點之前都不會開放。']
    ]
  });

  add({
    id: 'b2-re-prefix', level: 'B2', module: 'formation', cat: 0, title: '用 re- 表達重新進行',
    objective: '判斷 re- 是否表示再一次，並辨別拼法可能改變的詞義。',
    notes: 'recheck、rewrite 等詞的 re- 表示再做或重新做。不能單靠前兩個字母判斷，receive 並非再次 ceive。少數詞有連字號以區分詞義，例如 re-cover a chair 是再次包覆，recover from an illness 是康復。',
    example: 'The total looks wrong. Recheck the figures before you rewrite the summary.',
    speaking: ['安排同伴重新核對總數和改寫摘要，說明兩個工作的先後。', '正確使用 recheck 與 rewrite', '交代工作順序'],
    writing: ['用英文交代檔案上傳失敗後的兩個步驟。', 'Please check the file size, then re-upload the file.', '說清楚先檢查大小', '以 re-upload 表示再次上傳'],
    questions: [
      ['repair','listening','判斷需要重做的動作','說話者要收件人做甚麼？','The attachment didn’t come through. Could you resend the file?','再傳送一次檔案',['把附件改名','再次下載附件','再傳送一次檔案'],'resend 是 send again，原因是第一次未成功收到。'],
      ['false-match','reading','排除拼寫相似卻無重做語義的詞','哪個字的 re- 在這組選項中不表示再一次？','','receive',['rewrite','repaint','receive'],'receive 意為收到，不能解析成再做一次某個稱為 ceive 的現代英語動作。'],
      ['hyphen','reading','依語境區別有無連字號的詞義','哪一句明確描述更換椅子外層？','','We’ll re-cover the chair in blue fabric.',['We’ll re-cover the chair in blue fabric.','We’ll recover from the delay.','We’ll recover the missing chair.'],'re-cover 表示再次包覆。recover 可指恢復或尋回。'],
      ['base','writing','依操作目的形成新詞','用一個英文單詞表達再次啟動裝置。','The screen has frozen. Please ___ the device.','restart',[],'restart 是 start again，符合重新啟動裝置的指示。'],
      ['extent','reading','從修訂指示判斷工作範圍','這句指示要求改動哪些內容？','Reword the last sentence; leave the rest as it is.','用別的措辭寫最後一句。',['重新撰寫整篇文章。','用別的措辭寫最後一句。','刪除最後一句。'],'reword 表示換一種措辭，last sentence 限定了修改範圍。']
    ]
  });

  add({
    id: 'b2-contrastive-stress', level: 'B2', module: 'pronunciation', cat: 1, title: '用對比重音更正資訊',
    objective: '理解句中突顯成分如何指出應更正的資訊。',
    notes: '更正時可突顯對比成分，例如強調 THURSDAY 表示要更正星期。重音可由音高變化、時長與響度共同呈現。若語境不夠清楚，可加 not 及被替換的成分。',
    example: 'A: Did you say the BLUE folder? B: The GREEN folder, not the blue one.',
    speaking: ['同伴把會面地點誤聽成車站，請突顯正確地點 the library，再用 not the station 確認。', '重音落在更正成分', '聽者可指出被更正的資訊'],
    writing: ['寫一句更正：工作坊在星期三舉行，原訊息誤寫星期二。', 'The workshop is on Wednesday, not Tuesday.', '明寫兩個對比日期', '先給出正確資訊'],
    questions: [
      ['contrast','listening','從重述辨認受到更正的成分','說話者更正哪類資訊？','The meeting is on Thursday, not Tuesday.','星期',['房間','星期','會議人數'],'Thursday 和 Tuesday 形成星期對比。此題的 not 也明確指出被替換的詞。'],
      ['focus','reading','按誤解選擇重音位置','聽者把門牌 15 聽成 50，哪個成分應突顯？','Meet me at NUMBER FIFTEEN on King Street.','FIFTEEN',['ME','FIFTEEN','KING STREET'],'要修正的是門牌數字，句子的其他資訊維持原意。'],
      ['ambiguity','reading','辨認只聽重音仍可能欠缺的資訊','獨立聽到 I booked a DOUBLE room，沒有其他上下文，可以判斷甚麼？','','說話者特別突顯房型，原先對比的房型未明。',['說話者特別突顯房型，原先對比的房型未明。','原本一定訂的是單人房。','說話者一定在否認訂房。'],'DOUBLE 的突顯指出焦點，無法單靠重音推定被比較的具體房型。'],
      ['repair','writing','寫出明示對比的更正詞','填入一個英文單詞，明確更正被誤聽的顏色。','I asked for the red one, ___ the green one.','not',[],'not 引出需要排除的另一項，使語意即使在文字中也清楚。'],
      ['scope','reading','從兩種重音位置辨認對比範圍','甲說 I sent the FINAL report；乙說 I SENT the final report。哪個描述較合理？','','甲較可能對比報告版本，乙較可能對比是否已寄送。',['甲較可能對比報告版本，乙較可能對比是否已寄送。','甲更正收件人，乙更正寄送日期。','兩人都必然在更正版本。'],'FINAL 指向版本，SENT 指向動作。實際對比仍須結合上下文。']
    ]
  });

  add({
    id: 'b2-evidence-inference', level: 'B2', module: 'reading', cat: 1, title: '區分文本證據與因果推論',
    objective: '讀取短篇報導時，辨認哪些結論由文本支持，哪些原因仍未證實。',
    notes: 'after 交代事情發生的先後，不能獨立證明原因。研究設計、比較組及其他同時發生的變化會影響因果判斷。轉述時保留來源所交代的限制。',
    example: 'Borrowing rose after the library extended its hours. The report did not establish why borrowing rose.',
    speaking: ['向同伴說明為甚麼營業時間和借閱量同時變化仍不足以證實因果。', '準確說明兩項觀察', '提出一項可能影響借閱量的其他因素'],
    writing: ['將 Longer hours caused a rise in borrowing 改為符合資料限制的句子。', 'Borrowing rose after the library extended its hours, but the cause was not established.', '保留時間先後', '明示原因未確立'],
    questions: [
      ['limit','listening','辨認來源明示的研究缺口','報告指出缺少哪類可用於比較的資料？','Borrowing rose after the change, but we have no figures from libraries that kept their old hours.','維持舊營業時間的圖書館資料',['借書者姓名','維持舊營業時間的圖書館資料','延長營業時數前的日期'],'沒有維持舊時間的圖書館數據，便不能直接比較兩組。'],
      ['supported','reading','辨認報導直接支持的觀察','哪一項可以由句子直接得知？','The number of visitors rose in May, after the museum introduced free entry in April.','免費入場先實施，參觀人數其後上升。',['免費入場先實施，參觀人數其後上升。','免費入場是人數上升的唯一原因。','參觀人數於四月先增加。'],'句子交代時間順序，沒有排除其他原因。'],
      ['alternate','reading','選出可競爭的解釋','哪項額外資訊會削弱因果推論？','The new café was credited with the rise in weekend visits.','同一週末開始舉辦免費音樂會。',['咖啡館菜單印成藍色。','同一週末開始舉辦免費音樂會。','平日遊客平均停留二十分鐘。'],'免費音樂會也可能增加週末訪客，原文的原因未被獨立驗證。'],
      ['hedge','writing','收窄主張至原始資料支持的範圍','以 after 或 because of 填空，保留時間關係而不增添因果。','Attendance fell ___ the schedule changed.','after',[],'after 只交代時間先後。because of 會主張排班改變是原因。'],
      ['next-evidence','reading','挑選能檢驗推論的比較資料','想知道延長開放是否促進借閱，哪個比較最相關？','','比較相近圖書館在採用新舊時間時的借閱變化。',['比較相近圖書館在採用新舊時間時的借閱變化。','只問借閱量最高的圖書館主管。','比較兩間圖書館的招牌顏色。'],'相近圖書館、不同開放時間與前後借閱量提供相關比較。']
    ]
  });

  add({
    id: 'c1-concession-argument', level: 'C1', module: 'discourse', cat: 1, title: '用讓步安排段落論證',
    objective: '承認反方合理之處，再用證據限制其適用範圍或影響。',
    notes: '讓步句承認某點成立，主句保留作者立場。although 加完整分句，despite 後可接名詞片語。however 可銜接獨立句，須分清句界。讓步有力之處在於說明承認的事實為何不足以推翻結論。',
    example: 'Although the new system costs more to install, its lower maintenance costs may make it cheaper over five years.',
    speaking: ['向委員會建議保留延長開放，先承認值班問題，再說明試行條件。', '交代真正的反方顧慮', '明示建議及其適用條件'],
    writing: ['以兩句為市議會建議試行公車專用道。承認停車影響並限制試行範圍。', 'A dedicated bus lane would remove some parking. However, a peak-hour trial would let the council measure the effect before committing to a permanent change.', '承認具體代價', '主張與限制清楚'],
    questions: [
      ['stance','listening','辨認承認反方後的最終立場','說話者最後支持甚麼？','I accept that the pilot would cost money. Even so, we should run it in one district before deciding on a citywide rollout.','先在一區試行，再考慮全市推行。',['直接在全市推行。','先在一區試行，再考慮全市推行。','因成本而取消所有試驗。'],'Even so 後給出主張。承認成本並未撤回小規模試行的建議。'],
      ['architecture','reading','選擇能回應反方論點的段落後句','哪句能具體解釋為甚麼成本上升不足以否定方案？','The insulation would cost more up front than routine repairs.','However, the projected savings would offset that difference within five years.',['However, the projected savings would offset that difference within five years.','However, the installation will take place on a Monday.','Therefore, the report was circulated to staff.'],'五年內節省的費用直接回應初始支出差額。'],
      ['syntax','writing','把名詞片語前的連接詞改正','填入 although 或 despite，讓後面的名詞片語保留原樣。','___ the initial cost, the committee endorsed the plan.','despite',[],'the initial cost 是名詞片語，despite 可直接接此結構。although 要接分句。'],
      ['punctuation','reading','判斷 however 銜接的句界','哪一種標點能清楚分開兩個獨立句？','','The data are limited. However, the trend is consistent.',['The data are limited. However, the trend is consistent.','The data are limited, however the trend is consistent.','The data are limited however, the trend is consistent.'],'句號完成第一句，第二句用 However, 引出轉折。'],
      ['scope','reading','判斷讓步承認的範圍','作者承認了甚麼？','Although the complaints are genuine, the surveys cannot establish how widespread the problem is.','有真實的投訴。',['有真實的投訴。','問題已證實影響所有人。','調查足以量出問題規模。'],'Although 分句承認投訴真實。主句仍限制可推得的問題範圍。']
    ]
  });

  add({
    id: 'c2-policy-implicature', level: 'C2', module: 'register', cat: 1, title: '區分制度用語的承諾與保留',
    objective: '從制度回覆區分字面承諾、情境暗示及適合公開轉述的措辭。',
    notes: 'will consider 承諾考慮，may reconsider 保留重新考慮的可能。not in a position to commit 通常表示目前無法承諾。可指出委婉回覆的實際影響，同時避免把拒絕承諾報成永久否決。',
    example: 'The board will consider the request when the audit is complete. It has made no commitment to fund the proposal.',
    speaking: ['在公開簡報交代董事會只會在審計後考慮提案，並回應聽眾問「是否已批准」。', '分清下一步和最終結果', '保留時序條件'],
    writing: ['把 The board has promised to fund us 修訂為忠實轉述：董事會只承諾審計後評估。', 'The board has agreed to assess the proposal after the audit. It has not committed to providing funding.', '分開評估與撥款', '保留審計條件'],
    questions: [
      ['commitment','listening','辨認制度回覆的實際承諾','機構唯一作出的明確承諾是甚麼？','We will review the application in June, but we are not in a position to commit to an award.','六月審查申請',['六月審查申請','六月發放款項','取消本輪申請'],'will review 是明確的審查承諾。commit to an award 被明確排除於本次承諾之外。'],
      ['implicature','reading','從禮貌保留判斷目前的行動邊界','哪一個推論最穩妥？','We are not minded to pursue the proposal at this stage.','目前不打算推進，日後立場未定。',['目前不打算推進，日後立場未定。','正式永久駁回。','已為方案排定執行時間。'],'at this stage 限定目前階段。not minded to pursue 表達當前傾向，未量化日後可能性。'],
      ['intent','reading','找出被錯當成承諾的意願','以下哪句是原文所沒有作出的承諾？','The panel would welcome a revised submission but cannot guarantee a further hearing.','保證重新召開聽證。',['保證重新召開聽證。','歡迎提交修訂稿。','未保證再開聽證。'],'welcome 表達對修訂稿的意願；cannot guarantee 明示不保證再開聽證。'],
      ['modality','writing','把義務改成條件式授權','用 must 或 may 填空，表達機構有權延長但沒有義務。','The panel ___ extend the deadline if it receives new evidence.','may',[],'may 在此表示有權自行決定；must 則會在條件達成時施加義務。'],
      ['paraphrase','reading','保留公開轉述的時點與保留','哪則標題忠實反映答覆？','We have yet to take a view on the merits of the proposal.','機構尚未就提案優劣表態',['機構尚未就提案優劣表態','機構公開肯定提案','機構拒絕審議提案'],'have yet to take a view 表明尚未形成或表達判斷，未預告日後決定。']
    ]
  });

  add({
    id: 'c1-mediate-access-notice', level: 'C1', module: 'mediation', cat: 1, title: '把有條件的公告轉述給受影響者',
    objective: '依受眾的實際需要轉述複合條件，保留例外、未知資訊與可行動的指引。',
    notes: '調解式轉述先確定對方要做的決定，再擷取期限、條件和例外。用簡單的 if 或 only if 表示條件，並明說來源未提供的資料。不可把尚待確認的安排說成保證。',
    example: 'The east doors are closed from noon. If you have an accessible parking permit, staff can open them before two if you call the desk first.',
    speaking: ['以英文向訪客轉述：主入口十二點關閉，持無障礙停車證者提前致電可安排兩點前通行。', '保留時間與資格條件', '告知對方先致電'],
    writing: ['用英文向有餐飲需求的訪客轉述：可提供無堅果餐點，但廚房共用設備，無法保證不接觸過敏原。', 'Nut-free dishes are available, but the kitchen shares equipment. The venue cannot guarantee that dishes have had no contact with allergens.', '保留可提供的選項', '不省略設備共用及保證限制'],
    questions: [
      ['eligibility','listening','擷取例外適用對象','誰能在正門關閉後申請通行？','After noon, only visitors with an accessible parking permit can ask staff to open the east doors. Please call the desk first.','持無障礙停車證且先致電的訪客',['任何預先致電的訪客','持無障礙停車證且先致電的訪客','所有中午過後抵達的訪客'],'only 限定資格，最後一句另要求先致電。'],
      ['uncertainty','reading','轉達仍未確認的時間','訪客問「下午四點可以搭電梯嗎？」哪種轉述忠實於公告？','The lift should reopen by four if the inspection is completed. Allow extra time until the repair is confirmed.','如果檢查完成，預計四點前重開，請先確認。',['如果檢查完成，預計四點前重開，請先確認。','四點一定重開。','四點之前不用考慮其他路線。'],'should 與 if 都表示預期有條件，確認前不能當成保證。'],
      ['prioritise','reading','依受眾需要選擇關鍵資訊','觀眾要推輪椅進場，哪一句應在簡短轉述先說？','The poster lists ticket prices and performer names. It also says that step-free entry is via Gate C.','無階梯入口在 C 門。',['票價在海報上。','無階梯入口在 C 門。','演出者名字已公布。'],'無階梯入口直接影響觀眾如何進場。'],
      ['condition','writing','用限定條件改寫','填 only if 或 even if，使改寫保留必要條件。','A refund is available ___ the cancellation is made at least 24 hours in advance.','only if',[],'only if 保留至少在 24 小時前取消的必要條件。even if 會暗示該條件不妨礙退款。'],
      ['clarify','reading','選出對來源缺口的詢問','朋友的車高兩米。公告只寫 Parking is available in the basement。該先確認甚麼？','','地下停車場限高。',['地下停車場限高。','停車場招牌的顏色。','建築有多少樓梯間。'],'公告未給限高，不能據此判定這輛車能否進入。']
    ]
  });

  add({
    id: 'b2-report-denominator', unitId: 'b2-evidence-inference', level: 'B2', module: 'reading', cat: 1,
    title: '找出報導中的比較基準',
    objective: '由句中的群體、比率基準與絕對數，判斷數字是否支持報導結論。',
    notes: 'increased by 說明增幅，increased to 說明新數值。比例須連同分母解讀。有回覆者中的多數並不能代表所有受邀者。比較百分比的直接差值時使用 percentage points。',
    example: 'Eighty per cent of respondents supported the proposal, but only ten per cent of invited residents responded.',
    speaking: ['向同伴更正「八成居民支持」這個標題，並說明調查回覆率低。', '指出八成是回覆者比例', '說清楚有多少受邀者回覆'],
    writing: ['將「本市大多數使用者更喜歡新介面」改為準確轉述。原資料為試用後回覆的四十人之中有三十人更喜歡新版。', 'Thirty of the forty trial participants who responded preferred the new interface.', '保留原始分母', '避免推及未回覆或未試用者'],
    questions: [
      ['population','listening','定位百分比的適用群體','錄音中的四分之三以哪一群人為基準？','We invited two hundred residents to comment. Forty replied, and three quarters of those who replied supported the change.','四十位有回覆的人',['兩百位受邀者','四十位有回覆的人','所有居民'],'of those who replied 明確把基準限制為已回覆的人。'],
      ['by-to','reading','從介詞區分增幅和最終數值','已知原值為 50，哪一項符合報導？','The figure increased by twenty.','新數值是 70。',['新數值是 20。','新數值是 50。','新數值是 70。'],'increased by twenty 表示增加 20，因此由 50 上升至 70。'],
      ['base','reading','比較不同基準下的比例','哪一則公告有較多實際登記者？','News A: Half of the 100 visitors signed up. News B: A quarter of the 240 visitors signed up.','公告 B',['公告 A','公告 B','兩者一樣多'],'A 有 50 人，B 有 60 人。比例較低的一組可能有較高的實際人數。'],
      ['points','writing','寫出比較兩個百分比的差值單位','填入兩個英文單詞，用直接相減的單位表達差距。','The rate rose from 10% to 12%, an increase of two ___.','percentage points',[],'12% 減 10% 等於 2 個百分點。以 10% 為基準的相對增幅則為 20%。'],
      ['missing','reading','選定評估標題所需的原始數據','標題暗示投訴率上升。還要知道哪項數據才能評估？','Complaint counts doubled this year.','兩年各有多少名顧客。',['兩年各有多少名顧客。','去年第一封投訴的日期。','客服公告採用的印刷字體。'],'投訴數要除以相應的顧客數。總投訴數增加，投訴率未必提高。']
    ]
  });

  add({
    id: 'a1-name-spelling', level: 'A1', module: 'listening', cat: 1, title: '聽懂姓名的逐字母拼讀',
    objective: '在登記情境辨認拼出的姓名，並確認易混的字母和重複字母。',
    notes: '拼姓名時要把說出的字母依序記下。英語 B 讀 /biː/，P 讀 /piː/。聽到 double L 要寫 LL。如果不確定，可以問 Was that B or P? 最後把完整拼法讀回去確認。',
    example: 'A: How do you spell Bell? B: B, E, double L. A: B, E, L, L. Thanks.',
    speaking: ['兩人扮演訪客與櫃檯人員。訪客拼出一個姓名，櫃檯人員確認其中一個字母。', '字母順序清楚', '用短問句確認後讀回全名'],
    writing: ['把 D, A, double N 寫成姓氏，再寫一句英文請對方確認。', 'DANN. Is that correct?', '重複 N', '有確認問句'],
    questions: [
      ['transcription','listening','記錄實際拼讀','聽完錄音，輸入說話者逐字母拼出的姓氏。','I’ll spell it for you. B, E, L, L.','bell',[],'錄音依序拼出 B、E、L、L，因此字尾是兩個 L。'],
      ['double','reading','展開重複字母指示','櫃檯人員應寫哪一個姓氏？','A: Is your surname Cole? B: Coll, C, O, double L.','COLL',['COLE','COLL','CCOL'],'double L 表示把 L 寫兩次，並未要求把 C 寫兩次。'],
      ['confirm','reading','挑選能消除聽覺歧義的問句','你只是不確定第一個字母是 B 還是 P。哪句能直接確認？','','Was that B or P?',['Was that B or P?','What’s your first name?','Is that your phone number?'],'第一句列出兩個待確認的字母。其餘問句會要求不同資訊。'],
      ['order','reading','判斷讀回時哪個位置不一致','登記員需要更正第幾個字母？','A: R, E, E, D. B: R, A, E, D.','第二個',['第一個','第二個','第四個'],'姓名第一、第三及第四個字母一致。第二個應是 E。'],
      ['request','writing','寫出請對方拼寫的動詞','填入一個英文單詞，請對方逐字母說明姓氏。','Could you ___ your surname, please?','spell',[],'spell 表示逐字母拼出單詞，這裡可用來確認姓名寫法。']
    ]
  });

  add({
    id: 'a1-door-notices', level: 'A1', module: 'reading', cat: 1, title: '讀懂出入口的簡短告示',
    objective: '由短句、箭頭和動詞辨認可走的入口與告示要求的動作。',
    notes: 'Entrance 表示入口，Exit 表示出口。Push 是往外推，Pull 是往自己方向拉。Staff only 表示只供員工使用。看到 Use the side door，應找側門。',
    example: 'Main entrance closed. Please use the side door.',
    speaking: ['同伴在關閉的正門外，用簡短英語指示他走左邊的側門。', '說出 side door', '指出方向'],
    writing: ['寫一則短告示，請訪客走右邊的門。', 'Please use the door on the right.', '含有 use', '方向清楚'],
    questions: [
      ['alternatives','listening','從口頭提示選擇替代入口','訪客應走哪一扇門？','The front door is closed. Please use the door on the left.','左邊的門',['正門','左邊的門','右邊的門'],'第二句交代替代入口。on the left 表示左邊。'],
      ['action','reading','辨認開門指令','門上的 Pull 告示要求怎樣開門？','','把門拉向自己。',['把門拉向自己。','把門向前推。','等員工開門。'],'Pull 要求人拉門。Push 才是推門。'],
      ['restriction','reading','辨認只適用特定人員的告示','哪一扇門是一般訪客可走的？','Door A: Staff only. Door B: Visitor entrance.','B 門',['A 門','B 門','兩扇都可走'],'Visitor entrance 是訪客入口。Staff only 只供員工使用。'],
      ['direction','reading','結合文字和圖示選路','要離開建築物，應往哪一邊？','← Exit        Reception →','左邊',['左邊','右邊','回到服務台'],'Exit 標示出口，左箭頭提供方向。'],
      ['label','writing','寫出出口標示','為只供離開的門寫一個英文單詞。選用 Entry 或 Exit。','','exit',[],'Exit 標示離開路線，Entry 表示進入。']
    ]
  });

  add({
    id: 'a2-appointment-confirmation', level: 'A2', module: 'writing', cat: 1, title: '以短訊確認預約和後續安排',
    objective: '在含有時間、地點及要求的預約通知後，寫出有足夠資訊的簡短回覆。',
    notes: '先確認是否能出席，再重述必要的日期和時間。如果通知有要求攜帶物品，可以用 I’ll bring 回答。若一項資訊缺失，直接就缺漏提問即可。',
    example: 'Thanks. I can come on Tuesday at two. I’ll bring my ID. Which room should I go to?',
    speaking: ['兩人互相確認下週預約時間，其中一人須問清集合地點。', '重述日期和時間', '直接詢問地點'],
    writing: ['回覆預約通知：週五早上十點能到，會帶身分證，但未收到房間號碼。', 'Thanks. I can come at ten on Friday. I’ll bring my ID. Which room should I go to?', '有到場確認和時間', '說明攜帶物品並詢問缺少的地點'],
    questions: [
      ['item','listening','擷取回覆時要確認的物品','回覆中應確認會帶甚麼？','Your appointment is on Thursday at three. Please bring your passport.','護照',['付款收據','護照','兩張照片'],'Please bring your passport 指明需要攜帶的物品。'],
      ['accept','reading','選出包含必要時間的接受訊息','哪一則回覆確認能在指定時間到場？','Can you come on Monday at half past nine?','Yes, I can come at 9:30 on Monday.',['Yes, I can come at 9:30 on Monday.','What time is it now?','I can come at 9:30 on Tuesday.'],'9:30 是 half past nine，Monday 的日期也一致。'],
      ['missing','reading','定位原通知的資訊缺口','寫回覆前，哪一項實用資訊仍要問清楚？','Come at eleven on Tuesday. Please bring your form.','預約地點',['星期幾','要帶甚麼','預約地點'],'通知交代日期、時間和表格，沒有給地點。'],
      ['reschedule','reading','區分確認與要求改約','哪則回覆表示原時段不能到，並提出另一時段？','','I can’t come at two. Is four o’clock possible?',['I can’t come at two. Is four o’clock possible?','Two o’clock is fine. See you then.','I didn’t get the address.'],'第一句拒絕原時段，再提出可選時間。第三句只詢問地點。'],
      ['promise','writing','補全攜帶物品的確認','從 bring 或 take off 選出一項填空，表示會把表格帶來。','I’ll ___ the form with me.','bring',[],'bring 表示帶到談話中提到的地點。take off 常指脫下或起飛。']
    ]
  });

  add({
    id: 'b1-ask-for-alternative', level: 'B1', module: 'speaking', cat: 1, title: '在無法接受時提出替代方案',
    objective: '用短回合拒絕不合適的安排，提出具體替代選項並確認對方反應。',
    notes: '先簡短說明限制，再用 Could we … instead? 或 Would … work for you? 提出替代選項。回覆 I might be able to 要理解為還未確認。結束前可重述雙方已同意的安排。',
    example: 'I can’t do Monday morning. Could we meet online on Tuesday instead? — Tuesday works for me.',
    speaking: ['同伴約你週一面談，你只能週二線上參與。提出替代安排並確認結論。', '清楚拒絕原時間', '交代新時間和方式', '等同伴回應後重述結果'],
    writing: ['以短訊說明你五點前無法到館，詢問能否用電話完成諮詢。', 'I can’t get to the library before five. Could we speak by phone instead?', '交代限制', '替代方案具體且可回覆'],
    questions: [
      ['change','listening','辨認被提議改動的安排','說話者提出哪個替代方案？','I’m not free on Wednesday morning. Could we talk by phone on Thursday after lunch instead?','週四午餐後通電話',['週三上午面談','週四午餐後通電話','週四午餐前通電話'],'第一句交代限制，第二句指定 Thursday after lunch 及 by phone。'],
      ['counter','reading','挑選能讓協商繼續的回應','你週三不能參加，但週五有空。哪句最能推進安排？','A: Shall we meet on Wednesday?','Wednesday is difficult for me. Would Friday work for you?',['Wednesday is difficult for me. Would Friday work for you?','I can come on Wednesday.','We can talk about a meeting.'],'第一句表明限制並提供可接受或拒絕的替代時段。'],
      ['tentative','reading','辨認尚未得到承諾的回覆','對方回覆 I might be able to make it。可以確定甚麼？','','對方有可能出席，仍要確認。',['對方確定出席。','對方有可能出席，仍要確認。','對方已要求取消。'],'might 表達可能性。這句尚未答應出席。'],
      ['instead','writing','標示建議用來取代原安排','填入 instead 或 still，明確表達改到圖書館。','The café is too noisy. Could we meet at the library ___?','instead',[],'instead 把圖書館當作取代咖啡店的地點。'],
      ['close','reading','核對最後達成的協議','兩人最後同意甚麼？','A: Monday at four? B: I can do five, but only online. A: Online at five is fine.','星期一五點線上會面',['星期一四點線上會面','星期一五點當面會面','星期一五點線上會面'],'日期沒有被更改。A 最後接受了 B 提出的新時間和線上形式。']
    ]
  });

  add({
    id: 'c2-attribute-claim', level: 'C2', module: 'discourse', cat: 1, title: '在綜合論證中維持來源與主張的界線',
    objective: '轉述相互衝突的材料時，保留哪一方主張甚麼、證據涵蓋甚麼，以及作者接受了哪些推論。',
    notes: 'argues 表示提出論證；reports 可轉述觀察；establishes 隱含較高證據強度。歸屬應在讀者可能誤會的地方重新標示。兩來源的主張若涵蓋不同區間，先說清涵蓋範圍，再判斷是否有實質分歧。',
    example: 'The operator reports fewer faults in the first month. The audit, which covers a full year, does not establish a sustained decline.',
    speaking: ['在報告中介紹操作方和審計方的兩項結果，回答兩項結果是否真正矛盾。', '清楚標明兩個來源', '保留月份與年度的證據範圍'],
    writing: ['合併兩項資訊：承包商預測半年可回本，財務組目前只證實第一個月節省。', 'The contractor projects a six-month payback. The finance team has so far verified savings only for the first month.', '區分預測與已核實資料', '兩個來源與時間範圍均清楚'],
    questions: [
      ['owners','listening','分辨轉述中的主張歸屬','哪一方提供了實測數據？','The vendor predicts lower bills next year. The housing office reports that bills fell in the three buildings it monitored last winter.','住房辦公室',['廠商','住房辦公室','兩方都沒有'],'reports that bills fell in the three buildings it monitored 表示住房辦公室轉述其監測結果。'],
      ['verb','reading','衡量報導動詞透露的證據強度','原文只有研究者提出一種解釋。哪個引述最貼近這種證據強度？','','The researchers suggest that the weather contributed.',['The researchers demonstrate that the weather contributed.','The researchers suggest that the weather contributed.','The researchers rule out any role for the weather.'],'suggest 保留待證的解釋。demonstrate 要求較強證據，rule out 則表達排除。'],
      ['scope','reading','比較兩件看似矛盾但涵蓋不同範圍的證據','兩份資料能否同時成立？','Source A: Claims fell in July. Source B: Annual claims were unchanged.','能，七月下降仍可與全年總量不變並存。',['不能，全年的數值須和七月同方向變動。','能，七月下降仍可與全年總量不變並存。','不能，兩份資料必有一份寫錯月份。'],'一個月與全年是不同統計範圍，其他月份的變化可抵銷七月。'],
      ['attribution','writing','寫出保留來源的引介語','以 according 或 owing 填空，使句子歸屬觀察結果，且沒有新增因果關係。','The reports are incomplete, ___ to the independent reviewer.','according',[],'according to 歸屬後面的來源，並未把審查者表達為缺漏的原因。'],
      ['editorial','reading','找出會讓引述變成作者結論的改動','哪項編輯會把尚待證實的公司主張改成作者陳述的事實？','The firm claims that the new process eliminates defects.','改成 The new process eliminates defects.',['改成 The firm says its new process eliminates defects.','改成 The new process eliminates defects.','改成 According to the firm, the process eliminates defects.'],'第二項移除了來源和 claims，把內容改成無歸屬的陳述。']
    ]
  });

  add({
    id: 'c2-conditional-obligations', level: 'C2', module: 'mediation', cat: 1, title: '把有例外的規章譯成可執行的指引',
    objective: '把規章中的必要條件、充分條件、限制和待確認情況轉述給特定受眾。',
    notes: 'only if 給出必要條件，除非另有說明，符合該條件不代表一定獲准。unless 引出的情況可能使一般規則不適用，仍須看其餘規定。轉述時保留條件的效力，並分開說明已知結果與是否仍須申請。',
    example: 'A late entry may be considered only if the delay was outside your control. This means you can ask for consideration, but acceptance is discretionary.',
    speaking: ['用英文向申請人說明：不可控延遲可申請逾期審查，但表格仍要填寫且審查不是自動批准。', '區分提出申請和獲准', '保留填表要求'],
    writing: ['將「僅資料已備齊的申請可加速處理；加速仍視人力而定」改寫成英文客服回覆。', 'You can ask for faster processing once your application is complete. We can only speed it up if staff are available.', '保留資料齊全的必要條件', '保留人力限制'],
    questions: [
      ['discretion','listening','擷取延期許可的唯一明示條件','哪句可忠實轉述客服的說法？','Extensions may be granted only if the applicant reports the problem before the deadline. They are not automatic.','截止前回報問題才可能獲延期，延期不會自動生效。',['只要按時回報就一定獲延期。','截止前回報問題才可能獲延期，延期不會自動生效。','截止後才需要回報問題。'],'only if 表明回報是必要條件，not automatic 明確排除自動核准。'],
      ['exception','reading','識別一般規則與例外的各項效力','替團體問能否離場後返回。公告下，哪句最準確？','Re-entry is not permitted unless the ticket is marked for same-day return. A security check is required on every return.','票須有當日重返標記，每次再入場都須安檢。',['票有標記便可跳過安檢。','票須有當日重返標記，每次再入場都須安檢。','任何門票都可在同一天重返。'],'標記是例外資格。every return 明示安檢仍適用。'],
      ['necessary','reading','分辨門檻與已核准的結果','申請人已年滿十八歲，可以從條款推定甚麼？','Applicants can be selected only if they are at least eighteen. Selection also depends on available places.','已符合年齡門檻，仍取決於是否有名額。',['已被錄取。','已符合年齡門檻，仍取決於是否有名額。','只要有名額，未成年也一定入選。'],'only if 的年齡要求及名額規則並存。年齡達標本身不足以判定結果。'],
      ['unless','writing','在轉述中保留例外條件','用 unless 或 whenever 填空，表達只有名單上的人不受一般門禁限制。','You cannot enter ___ your name is on the access list.','unless',[],'unless 的意義接近 except if。這裡把名單視為一般禁止進入的例外條件。'],
      ['unknown','reading','對未交代的判定權責提問','來訪者提出退款，來源沒有指出哪個關鍵資訊？','A refund may be available if the closure was unavoidable.','由誰判定關閉是否無法避免。',['是否可能退款。','由誰判定關閉是否無法避免。','是否有一項適用條件。'],'公告有交代退款可能性與條件，沒有指出由誰作判定。']
    ]
  });

  add({
    id: 'a1-at-or-in', level: 'A1', module: 'preposition', cat: 3, title: '用 at 和 in 約定集合地點',
    objective: '區分入口、車站等約定點和房間等內部空間。',
    notes: 'at the entrance 把入口當作集合點。in the room 說明人在房間裡。at the station 表示到車站集合，若要明確指出人在站裡，可以說 inside the station 或 in the station。',
    example: 'Meet me at the entrance. If it rains, wait in the café.',
    speaking: ['與同伴約在圖書館入口集合，如果下雨就在圖書館內等。', '入口用 at', '備用地點明確在館內'],
    writing: ['寫兩句短信，先約在接待櫃檯集合，再說會議在 3 號室。', 'Meet me at reception. The meeting is in Room 3.', '交代集合點', '用 in 說明會議所在房間'],
    questions: [
      ['place','listening','從兩個位置找出實際集合點','現在要先去哪裡？','Meet me at the front desk. Our bags are in the small room.','前台',['前台','小房間','出口'],'Meet me at the front desk 是集合指令。小房間是行李所在位置。'],
      ['inside','reading','辨認告示要求在室內等候','哪句清楚要求人在候診室裡等？','','Please wait in the waiting room.',['Please wait in the waiting room.','Please wait outside the waiting room.','Please go to the exit.'],'in the waiting room 指候診室內。outside 指室外。'],
      ['point','writing','寫出標示入口集合點的介詞','填入 at 或 on。','Meet me ___ the entrance.','at',[],'at 可將入口視為集合點。on 通常表達在表面上，此處不合語意。'],
      ['two-places','reading','區分集合點與活動地點','先去哪裡，之後才去教室？','Meet me at the school gate. Our lesson is in Room 5.','先到校門。',['先到校門。','先到五號教室。','先去找出口。'],'Meet me 指示約見位置，Room 5 指上課的位置。'],
      ['clarify','reading','用問句補足集合點的不確定性','朋友只說 Meet me at the station。哪句能確認站內還是站外？','','Should I wait inside or outside?',['Should I wait inside or outside?','What time does the train leave?','How much is a ticket?'],'inside or outside 直接消除站內外的歧義。']
    ]
  });

  add({
    id: 'a2-phone-name-confirmation', level: 'A2', module: 'pronunciation', cat: 1, title: '用英語拼讀避免電話字母混淆',
    objective: '辨認常混淆的 M、N、B、D，必要時用熟悉單詞確認字母。',
    notes: 'M 和 N 的字母名都有短元音 /e/，結尾分別是 /m/ 和 /n/。B 和 D 都以 /iː/ 結尾，開頭音不同。電話中聽不清時，可說 M as in Monday 或 D as in dog，再讀回完整代碼。',
    example: 'A: The code is MD six. B: M as in Monday, D as in dog, and six?',
    speaking: ['兩人互報含 M、N、B 或 D 的三位代碼，並用一個熟悉的詞確認一個字母。', '能用例詞區分字母', '按順序讀回代碼'],
    writing: ['寫兩句英語，確認代碼是 N、B、4，用例詞說明字母。', 'I heard N, B, four. Is that N as in November and B as in book?', '字母與數字順序正確', '例詞開頭符合所指字母'],
    questions: [
      ['phone','listening','結合字母與例詞辨認代碼','輸入聽到的三位代碼。','The code is N, B, four. That’s N as in November and B as in book.','nb4',[],'November 以 N 開頭，book 以 B 開頭，four 對應數字 4。'],
      ['pair','reading','選出適合釐清 M 與 N 的例詞','哪一組例詞能按順序確認 M 再 N？','','Monday, November',['Monday, November','November, Monday','Door, Book'],'Monday 以 M 開頭，November 以 N 開頭。'],
      ['contrast','reading','辨認 M 和 N 字母名的差異','讀 M /em/ 與 N /en/，哪一部分不同？','','最後的輔音',['開頭的元音','最後的輔音','兩個字母名的音節數'],'兩者開頭都是 /e/，結尾分別是 /m/ 與 /n/。'],
      ['confirmation','writing','完成用例詞確認的慣用結構','填入 as 或 on。','Was that D ___ in door?','as',[],'D as in door 是用例詞開頭確認字母的自然說法。'],
      ['readback','reading','選擇讀回全部代碼的回覆','對方報出 B、D、9，哪句能確認完整代碼和順序？','','That’s B as in book, D as in door, then nine, right?',['That’s B as in book, D as in door, then nine, right?','Did you say nine?','That’s D as in door, then B and nine, right?'],'第一句讀回三項資訊且順序一致。第二句只確認數字，第三句交換了字母順序。']
    ]
  });

  add({
    id: 'b2-raise-a-concern', level: 'B2', module: 'register', cat: 1, title: '在合作場合提出具體疑慮',
    objective: '以符合職場關係的措辭指出風險或異議，區分質疑方案與責怪個人。',
    notes: 'I’m concerned about 後接議題或事實，I’m concerned that 後接分句。說明具體後果，再提出可做的查核或改進。嚴重或緊急的風險要明確交代時點與行動，委婉措辭仍須讓對方了解情況。',
    example: 'I’m concerned that the checklist leaves out the final test. Could we add it before we send the instructions?',
    speaking: ['你發現對外活動消息未寫輪椅入口。向同事指出影響並提出可立即做的修改。', '指出缺漏及其影響', '具體建議下一步', '沒有猜測他人的動機'],
    writing: ['寫英文短訊給同事，說明報表樣本只涵蓋一週，建議在共用前加註限制。', 'I’m concerned that the report covers only one week. Could we note that limitation before we circulate it?', '客觀描述樣本限制', '提出有時點的行動'],
    questions: [
      ['identify','listening','聽辨具體風險和建議','說話者要求先做甚麼？','I’m concerned that the links haven’t been tested. Could we check them before the guide goes out?','發布前檢查連結',['立即發布並事後修正','發布前檢查連結','移除指南中所有文字'],'before the guide goes out 說明檢查應在發布前完成。'],
      ['objective','reading','選擇聚焦問題而非歸咎個人的措辭','同事把兩個日期互換了。哪句既可行又聚焦問題？','','The dates are reversed in the notice. Could we correct them before sending it?',['The dates are reversed in the notice. Could we correct them before sending it?','You clearly didn’t read the notice.','I dislike how the notice looks.'],'第一句指出可核對的錯誤，再給出修正建議。'],
      ['clause','writing','依後方句型選擇連接詞','填入 about 或 that。','I’m concerned ___ the budget will run out before June.','that',[],'後面有主語與限定動詞，that 可引出分句。about 通常接名詞片語或動名詞。'],
      ['urgency','reading','在時間敏感情境保留必要的明確度','活動今晚舉行，參加者拿到錯誤地址。哪一項最合適？','','The address is wrong. We need to send a correction before people leave for the venue.',['The address is wrong. We need to send a correction before people leave for the venue.','Could we perhaps look at the location sometime next week?','I regret that the message might not be perfect.'],'第一句把錯誤、必要行動與時間限制說清楚。'],
      ['reply','reading','辨認實質回應疑慮的答覆','哪句能承接這項疑慮並提出可驗證的處理方式？','A: I’m concerned that the chart excludes weekend sales.','I’ll check the source totals and add a separate weekend row if those sales are missing.',['I’ll check the source totals and add a separate weekend row if those sales are missing.','The chart looks nice to me.','I don’t know why you’re worried.'],'查核原始加總直接回應資料是否遺漏，並說明有遺漏時的處置。']
    ]
  });

  add({
    id: 'c1-scope-negation', level: 'C1', module: 'grammar', cat: 4, title: '辨認否定詞的作用範圍',
    objective: '區分否定全體、否定部分量化主張與否定義務，重寫容易被誤解的句子。',
    notes: 'Not all applicants qualified 的意思是至少有一人未達資格，句子並未保證有人達標。None of the applicants qualified 表示無人達標。You don’t have to attend 撤去義務；You mustn’t attend 表示禁止出席。',
    example: 'Not all team members have signed. Signing is optional for observers; they don’t have to sign.',
    speaking: ['同伴把「並非每份表格都齊全」轉述成「所有表格都缺資料」。請澄清能推出甚麼。', '指出至少有一份不齊全', '不猜測其他表格狀態'],
    writing: ['用兩句英文通知：訪客不必列印門票，但禁止攜帶大型行李。', 'Visitors don’t have to print their tickets. They must not bring large bags.', '清楚區分可選與禁止', '兩項要求各有明確受詞'],
    questions: [
      ['obligation','listening','辨認哪項義務已被撤去','根據錄音，觀察員可自由選擇做甚麼？','Observers don’t have to vote. They must not interrupt while the vote is underway.','是否投票',['是否投票','是否中途打斷投票','是否禁止其他人投票'],'don’t have to vote 表示投票並非義務。must not interrupt 是禁止打斷。'],
      ['all','reading','判斷部分否定的最低推論','下列哪項必然成立？','Not all of the invited reviewers responded.','至少有一名受邀審查員未回覆。',['至少有一名受邀審查員未回覆。','所有受邀者都未回覆。','至少有一名受邀者已回覆。'],'Not all 表示全員回覆的命題為假，不能由此確定實際有沒有回覆者。'],
      ['none','reading','區分零數量和未知數量','哪一則修訂保留無人通過這個原意？','None of the candidates passed the first round.','No candidate passed the first round.',['No candidate passed the first round.','Some candidates did not pass.','Not every candidate passed.'],'No candidate 與 None of the candidates 都表示通過人數為零。'],
      ['permission','writing','選擇可選而非禁止的措辭','以 don’t have to 或 must not 填空，表達列印由自己選擇。','You ___ print the form. A digital copy is fine.','don’t have to',[],'don’t have to 表示可以不印。must not print 則會禁止列印。'],
      ['clarify','reading','說明否定的原因並保持原決定','承辦人要澄清「不是因費用而拒絕，實際原因是資料不足」。哪句無歧義？','','We rejected it because the evidence was incomplete. Cost was not the reason.',['We rejected it because the evidence was incomplete. Cost was not the reason.','We didn’t reject it because of the cost.','The evidence was incomplete, but we did not reject it.'],'第一項分開交代拒絕結果、真正原因及排除的原因。第二項可能被讀成沒有拒絕。']
    ]
  });

  add({
    id: 'a1-price-per-item', level: 'A1', module: 'vocabulary', cat: 0, title: '問價並分辨單價和總價',
    objective: '在簡短買賣對話中辨認貨幣金額、each 和 total。',
    notes: 'How much is this? 用於詢問一件物品的價格。How much are these? 問複數物品。Two pounds each 表示每件兩英鎊；four pounds in total 表示合計四英鎊。若店員只報一個金額，可問 Is that for both?',
    example: 'A: How much are these cards? B: Two pounds each. A: I’ll take two. B: Four pounds in total.',
    speaking: ['詢問桌上兩支筆的價格，聽到店員報價後確認是否為合計。', '用 How much 問價', '用 both 或 in total 確認合計'],
    writing: ['替價目牌寫一行英文，標示筆記本每本三英鎊。', 'Notebooks: three pounds each.', '金額清楚', '用 each 說明是單價'],
    questions: [
      ['amount','listening','從交易對話辨認應付總額','買兩張卡片，要付多少錢？','The cards are two pounds each. You’re buying two, so that’s four pounds in total.','四英鎊',['兩英鎊','四英鎊','六英鎊'],'two pounds each 是單價，four pounds in total 才是應付總額。'],
      ['sign','reading','讀取單價標示','哪個價目牌表示每杯飲料售兩英鎊？','','Drinks: £2 each',['Drinks: £2 each','Two drinks for £2','All drinks free'],'each 指每杯。Two drinks for £2 是兩杯合計兩英鎊。'],
      ['question','writing','寫出符合單件商品的問價句','填入 is 或 are。','How much ___ this umbrella?','is',[],'this umbrella 是單數，用 is。'],
      ['confirm','reading','確認報價是否涵蓋兩件','店員指向兩件物品並報價五英鎊。哪句可直接確認是否為兩件合計？','','Is that for both?',['Is that for both?','Can you open the shop?','Where is my bag?'],'both 指剛才的兩件物品，能釐清報價範圍。'],
      ['currency','reading','從價格字樣辨認幣別','買方看到 £5 and 50p，應理解為甚麼？','','五英鎊五十便士。',['五英鎊五十便士。','五歐元五十分。','五十五英鎊。'],'£ 是英鎊符號，p 是這個價格標示中的便士。']
    ]
  });

  add({
    id: 'b1-draw-a-conclusion', level: 'B1', module: 'reading', cat: 1, title: '依情節推知人物改變計畫的原因',
    objective: '連結敘事中的行動與先前線索，指出哪項文本證據支持推論。',
    notes: '遇到人物突然改變計畫，回看前一句和先前提到的限制。把「故事有明說」和「有線索可以推斷」分開。若文本給了兩種可能，先指出哪些訊息可確認，再保留未確定的原因。',
    example: 'Leo had only enough cash for the bus. When he saw that the ticket machine did not take cash, he called his sister for a lift.',
    speaking: ['聽同伴說一則臨時改行程的故事，再指出一項支持你推論的線索。', '說出人物的新計畫', '用文本線索解釋推論'],
    writing: ['Leo 要搭公車，但機器只收卡，他只帶現金。用一句英文寫出他找人接送的原因。', 'Leo asked for a lift because he could not pay for the bus ticket with cash.', '連結付款限制與求助行為', '沒有自行加入車輛故障等原因'],
    questions: [
      ['sequence','listening','辨認先前線索與行動的連結','Nora 為甚麼改成走路？','Nora waited for the bus, but the sign said the next one would be an hour late. Her appointment was in twenty minutes, so she started walking.','下一班車來不及讓她準時赴約。',['她忘記預約時間。','下一班車來不及讓她準時赴約。','公車不能載行李。'],'公車還要等一小時，距預約只剩二十分鐘，因此她開始步行。'],
      ['evidence','reading','挑出支持推論的原文線索','哪項事實最支持 Maya 為了避雨而改變計畫？','Maya had planned to eat lunch in the park. When the rain began, she took her lunch back to the office.','開始下雨後，她把午餐帶回辦公室。',['她平時不喜歡公園。','開始下雨後，她把午餐帶回辦公室。','她要到外地出差。'],'下雨與返辦公室的連續行動構成線索，其他兩項未出現在故事中。'],
      ['uncertainty','reading','發現文本未決定的人物動機','可以確定 Owen 為甚麼提早離開嗎？','Owen received a message. He then left the meeting without saying why.','不能，訊息內容和離開原因都未交代。',['可以，訊息是緊急求助。','不能，訊息內容和離開原因都未交代。','可以，他的會議取消了。'],'先收到訊息再離開不代表我們知道訊息的內容或人物的原因。'],
      ['connect','writing','用適當連接詞說明決定的原因','填入 because 或 although，表達改變決定的原因。','Ali called a taxi ___ the last train had already left.','because',[],'because 引出搭計程車的原因，although 則會建立讓步關係。'],
      ['revise','reading','用新資訊修正起初的推論','新增哪句最能解釋 Ava 沒上車，而不必猜測她錯過公車？','Ava saw the bus arrive but stayed at the stop.','She noticed it was going in the opposite direction.',['She noticed it was going in the opposite direction.','The bus was painted blue.','Her shoes were new.'],'發現行駛方向相反是不上車的直接理由。她已看到車抵達，文本沒有說她錯過公車。']
    ]
  });

  add({
    id: 'c1-handover-priorities', level: 'C1', module: 'speaking', cat: 1, title: '交接時口頭區分決定、待辦與風險',
    objective: '依需要的決策順序轉述短篇交接資料，交代後續負責人和核對點。',
    notes: '從已完成或已決定的事項開始，再說必須跟進的行動、負責人和期限。預測用 might 或 expect，已證實事項用 confirmed。用一句具體問題核對聽者理解，並讓雙方知道接下來誰會做甚麼。',
    example: 'We’ve confirmed the venue. Jo still needs to check access at the side entrance by noon. If it’s locked, we’ll need to move registration to the main hall.',
    speaking: ['將以下資訊口頭交接給接班者：場地已確認、接班者中午前須查側門、側門關閉會影響登記安排。', '依狀態分開已完成、待辦和風險', '說出下一步負責人與時間', '最後核對一項關鍵行動'],
    writing: ['用兩至三句英文留下交接摘要：通知已發，Lee 須在三點前核對名單，缺名者需先到櫃檯。', 'The notice has gone out. Lee will check the list by three. Anyone missing from the list should go to the desk first.', '保留負責人和期限', '只有符合條件的人去櫃檯'],
    questions: [
      ['owner','listening','抓出待辦事項的負責人與期限','哪項待辦仍須執行？','The supplier has confirmed the delivery. Priya will call reception by noon to check that the loading bay is clear.','Priya 必須在中午前致電前台核對卸貨區。',['供應商要重新確認送貨。','Priya 必須在中午前致電前台核對卸貨區。','前台必須取消送貨。'],'已確認的是送貨。will call reception by noon 說明 Priya 的後續行動。'],
      ['priority','reading','依時效與風險排列交接順序','你有三十秒交接。哪項應先說？','The room is booked. The entrance code expires in ten minutes. The seating plan was updated yesterday.','入口密碼十分鐘內失效。',['場地已預訂。','入口密碼十分鐘內失效。','座位表昨天已更新。'],'即將失效的入口密碼是最急需處理且會影響進場的事項。'],
      ['checkpoint','reading','選擇可證實關鍵行動已交接的問句','交接結束時，哪句最能確認對方明白誰應回電及期限？','','Can you confirm who will call back and by what time?',['Can you confirm who will call back and by what time?','Did you enjoy the discussion?','Was everyone sitting down?'],'這個問句要求聽者重述負責人和期限，可以暴露具體的分工誤解。'],
      ['risk','writing','以條件式表達尚未發生的風險','填入 if 或 since，使故障保持為假設情況。','___ the screen fails again, move the presentation to Room 4.','if',[],'if 保留假設。since 通常表示已知原因或時間起點。'],
      ['status','reading','分辨正式確認與後續可能安排','哪則摘要忠實保留備用場地尚未訂下？','The hall is booked. A backup room might become available after two.','主場地已預訂；兩點後或有備用場地，但尚未確認。',['兩個場地已訂妥。','主場地已預訂；兩點後或有備用場地，但尚未確認。','主場地已取消，兩點改到備用場地。'],'is booked 是確定狀態，might become available 表示備案目前仍不確定。']
    ]
  });

  add({
    id: 'a1-short-invitation', level: 'A1', module: 'writing', cat: 1, title: '寫一則簡短邀請',
    objective: '以熟悉詞彙寫出活動、時間和地點，並用簡短問句等待對方答覆。',
    notes: '可用 Would you like to come? 邀請對方出席。用 at 加鐘點，on 加星期或日期。寫完後檢查收件人是否知道要做甚麼、在哪裡見及何時到。',
    example: 'Hi May, we’re having lunch at my house on Sunday at one. Would you like to come?',
    speaking: ['邀請同伴星期六兩點在公園野餐，等對方回答後確認見面地點。', '交代時間與地點', '留下可回答的邀請問句'],
    writing: ['邀請 Alex 星期三下午四點來圖書館讀書，寫兩句英文。', 'Hi Alex, I’m studying at the library on Wednesday at four. Would you like to join me?', '包含活動、日期及時間', '請對方答覆'],
    questions: [
      ['time','listening','擷取邀請中的活動時間','野餐何時開始？','We’re having a picnic in the park on Sunday at twelve. Would you like to come?','星期日十二點',['星期六十二點','星期日十二點','星期日下午兩點'],'on Sunday 是星期日，at twelve 是十二點。'],
      ['purpose','reading','區分邀請和時間確認','哪則訊息邀請收件人加入活動？','','We’re playing football at three. Would you like to join us?',['We’re playing football at three. Would you like to join us?','I’m sorry I missed the match.','Thanks for inviting me to the match.'],'Would you like to join us? 邀請對方參與。第三句是收到邀請後的回覆。'],
      ['location','reading','判斷收件人還缺少甚麼資訊','這則邀請未說明哪一項？','Come to my birthday party on Friday at six!','聚會地點',['活動','星期幾','聚會地點'],'內容說明生日聚會及時間，未給地址或集合點。'],
      ['date','writing','選擇星期前的介詞','填入 on 或 at。','Would you like to have lunch with me ___ Friday?','on',[],'星期名稱前用 on。at 可配具體鐘點，例如 at noon。'],
      ['reply','reading','判斷哪則接受回覆保留了原時間','哪句表示會赴約而且重述正確時間？','A: Would you like to come at half past three?','Yes, thanks. See you at 3:30.',['Yes, thanks. See you at 3:30.','Yes, thanks. See you at 3:15.','Sorry, I can’t come.'],'half past three 是三點半；第三句明確婉拒。']
    ]
  });

  add({
    id: 'a2-countable-containers', level: 'A2', module: 'grammar', cat: 4, title: '用容器和單位計量不可數名詞',
    objective: '用 a bottle of、a piece of 等結構詢問和描述數量。',
    notes: 'water、bread 和 furniture 在描述整體時通常不可數。需要數量時，可用可數的容器或單位。two bottles of water 的複數落在 bottles。問整體量可以用 How much water?；問瓶數則用 How many bottles?',
    example: 'How much water do we need? We need two bottles of water and a loaf of bread.',
    speaking: ['跟同伴核對野餐採購清單，說需要兩瓶水和一條麵包，再問對方有幾個杯子。', '正確使用 bottles of 和 loaf of', '以 how many 詢問杯數'],
    writing: ['用英文寫一則短便條：買兩條麵包與一瓶水。', 'Please buy two loaves of bread and a bottle of water.', '單位能計量所指物品', '複數寫在計量單位上'],
    questions: [
      ['inventory','listening','將數量配對正確的食品','還需要買幾條麵包？','We already have three bottles of water, but we still need two loaves of bread.','兩條',['一條','兩條','三條'],'three bottles 是已有的水量，two loaves 是尚需購買的麵包。'],
      ['unit','reading','為不可數名詞挑選合適單位','哪個片語可表示一件家具？','','a piece of furniture',['a piece of furniture','a bottle of furniture','a furniture'],'piece of 可把 furniture 的個別物件表述為可數單位。'],
      ['agreement','writing','在單位名詞上標示複數','把方括號內的英文單詞改為符合數量的形式。','We packed four [bottle] of juice.','bottles',[],'four 計算瓶數，因此用 bottles，juice 繼續表示瓶內的果汁。'],
      ['quantity','reading','按問題決定 how much 或 how many','你想知道要帶幾瓶水，哪句問法最精確？','','How many bottles of water should I bring?',['How many bottles of water should I bring?','How much does the water cost?','How much water is in this bottle?'],'How many bottles 直接問瓶數；其他問句問價格或單瓶容量。'],
      ['referent','reading','確認單位在訂單中的含義','點兩杯橙汁時，下面的句子把甚麼當作兩個可數單位？','Could we have two glasses of orange juice, please?','兩杯橙汁',['兩顆橙','兩杯橙汁','兩瓶橙汁'],'two glasses of 以杯為份量單位；這裡的內容是 orange juice。']
    ]
  });

  add({
    id: 'b2-under-time-pressure', level: 'B2', module: 'collocation', cat: 2, title: '用時間壓力的搭配描述工作限制',
    objective: '分辨 under pressure、under time pressure 和 put pressure on 所描述的壓力與角色。',
    notes: 'under pressure 描述承受壓力。under time pressure 指時間不足帶來的壓力。put pressure on someone 表示向某人施壓。說明時間限制時可補充截止點或可用時數，避免擅自把責任歸給某人。',
    example: 'We were under time pressure because the room had to be ready by noon. Nobody put pressure on the volunteers personally.',
    speaking: ['向同伴說明試演前為何有時間壓力，建議保留一項必要工作並延後一項次要工作。', '使用 under time pressure', '說明時間限制及具體取捨'],
    writing: ['寫兩句工作摘要：小組只有一小時完成測試，因此決定先檢查付款流程。', 'We were under time pressure because we had only an hour for testing. We checked the payment flow first.', '表明壓力來源', '說明優先順序'],
    questions: [
      ['cause','listening','找出壓力來自時間而非人事','錄音指出壓力的直接來源是甚麼？','We were under time pressure. The hall was due to open at noon, and we had only twenty minutes to set up.','離開場只剩二十分鐘準備。',['主管要求更換志工。','離開場只剩二十分鐘準備。','報名人數超過預算。'],'兩個時間線索說明設置窗口很短，音訊無人事或預算資訊。'],
      ['roles','reading','辨認施壓者和承受者','句中的施壓者是誰？','The supplier put pressure on the retailer to sign by Friday.','供應商',['供應商','零售商','無法判斷'],'put pressure on 前的主語是施壓者，on 後的 retailer 承受壓力。'],
      ['frame','writing','完成描述承受壓力的固定搭配','填入 under 或 on。','The rescue team was working ___ intense pressure.','under',[],'work under pressure 描述團隊在壓力下工作。on 常見於 put pressure on。'],
      ['specificity','reading','把泛稱壓力改為有根據的時間限制','只確定小組必須在十五分鐘內審完八份表格，哪句最貼合資料？','','The team was under time pressure because it had fifteen minutes for eight forms.',['The team was under time pressure because it had fifteen minutes for eight forms.','The manager put personal pressure on the team.','The team was under financial pressure.'],'第一句用已知的工作量和時限解釋時間壓力，未增添施壓者或財務原因。'],
      ['effect','reading','選擇能回應時間限制的安排','哪項建議最直接回應這句話？','We’re under time pressure and can test only two functions before the launch.','Prioritise login and payment before testing the colour settings.',['Prioritise login and payment before testing the colour settings.','Ask why the team dislikes its manager.','Redesign the whole app before launch.'],'第一句列出兩個優先功能，把顏色設定延到之後，與限額一致。']
    ]
  });

  add({
    id: 'c2-qualification-edits', level: 'C2', module: 'writing', cat: 1, title: '用限定語修訂過強的專業結論',
    objective: '在研究報告或政策摘要中，把一般化、因果及確定程度調整到證據允許的範圍。',
    notes: '在主語保留研究群體，例如 among respondents。在動詞區分 was associated with 和 caused。在適當處說明期間與比較基準。限定語應各自傳達一項必要限制，累加多個可能性副詞會降低清晰度。',
    example: 'Among survey respondents at the three pilot sites, weekly attendance was higher after the change. The study did not isolate the effect of the new timetable.',
    speaking: ['把「新排班使所有員工更投入」改成忠實簡報。原資料只涵蓋自願接受調查的員工，且只能比較本季與上季。', '保留調查群體與期間', '避免因果或全體推論'],
    writing: ['改寫 The app improves learning for everyone。原資料只顯示小規模試行中，使用者短期測驗得分較高。', 'In the small pilot, app users scored higher on a short-term test. The finding does not establish a benefit for all learners.', '保留試行規模與衡量期間', '把確定性收窄到觀察結果'],
    questions: [
      ['population','listening','辨認口頭結果中群體的限定範圍','哪些人的分數較高？','In our pilot, scores were higher among the volunteers who used the tool. We did not test it with the wider workforce.','試行中使用工具的志願者',['試行中使用工具的志願者','全體員工','所有未參與試行者'],'among the volunteers who used the tool 限定了觀察對象。'],
      ['causality','reading','選擇保留關聯而不額外主張因果的改寫','現有資料是觀察性，哪句符合證據強度？','Staff with access to mentoring reported higher satisfaction.','Mentoring access was associated with higher reported satisfaction.',['Mentoring access was associated with higher reported satisfaction.','Mentoring caused satisfaction to rise.','Without mentoring, nobody was satisfied.'],'was associated with 保留觀察到的關聯，另兩句引入因果或全稱結論。'],
      ['window','reading','判斷跨期間外推的漏洞','哪一則摘要省略了原研究的重要期間限制？','Returns fell during the first week after the change.','The change was followed by a lasting reduction in returns.',['Returns fell in the first week after the change.','In the week following the change, the return count was lower.','The change was followed by a lasting reduction in returns.'],'lasting 把一週內的現象延伸到後續期間，文本沒有提供持續下降的資料。'],
      ['denominator','writing','寫出限制調查命題範圍的介詞','填入 among 或 because of，表示同意方案的是回覆者中的四分之三。','Support for the plan was 75% ___ respondents.','among',[],'among respondents 定義比例適用於回覆人群。because of 會引入因果，無法交代統計分母。'],
      ['plain','reading','移除重疊限定語但保留必要的不確定性','哪句最精簡，仍將結果表述為可能發生？','It is perhaps possible that the new process might reduce delays.','The new process may reduce delays.',['The new process may reduce delays.','The new process will reduce delays.','The new process has eliminated delays.'],'may 單獨即可表達可能性，另外兩句把尚未確定的效果寫成保證或已完成。']
    ]
  });

  add({
    id: 'a2-reading-timetables', level: 'A2', module: 'reading', cat: 1, title: '從時刻表找出可搭的班次',
    objective: '掌握站名、出發與抵達時間，以及工作日或例外日期的標示。',
    notes: 'dep. 是 departure，arr. 是 arrival。Weekdays 指星期一至五，但有 except public holidays 時應另看公眾假期班次。挑選交通班次時，先對日期，再比較起點、終點與抵達時間。',
    example: 'Weekdays only: Central dep. 08:10, Market arr. 08:28. The bus does not run on Saturdays.',
    speaking: ['同伴須在九點前到市場。以時刻表為依據推薦班次，覆述出發與抵達時間。', '列明抵達時間', '確認班次適用日期'],
    writing: ['用英文通知同伴週六從 Central 搭 08:30 的車，08:50 抵達 Market。', 'On Saturday, take the 08:30 bus from Central. It arrives at Market at 08:50.', '日期與站名清楚', '沒有對調出發與抵達時間'],
    questions: [
      ['announcement','listening','從廣播辨認改動的出發資訊','通往市場的車現在幾點開出？','The nine ten bus to Market will now leave at nine twenty. Please wait at stop three.','09:20',['09:10','09:20','09:30'],'原定 nine ten，will now leave at nine twenty 告知現行時刻。stop three 是候車點。'],
      ['deadline','reading','依抵達截止時間比較班次','需要在 09:00 前抵達 Museum。哪班符合？','Bus 4: Market dep. 08:30, Museum arr. 08:55. Bus 6: Market dep. 08:15, Museum arr. 09:05.','4 號公車',['4 號公車','6 號公車','兩班都符合'],'arr. 08:55 早於九點。6 號較早出發，但目的地抵達時間反而較晚。'],
      ['exception','reading','解讀日期的例外','星期三碰到公眾假期，這班車可搭嗎？','07:40 Central to Park. Weekdays, except public holidays.','不行，公眾假期除外。',['可以，任何星期三都可搭。','不行，公眾假期除外。','可以，但要在 Park 上車。'],'except 後的 public holidays 排除了當日服務，即使星期三通常是工作日。'],
      ['abbreviation','writing','把表內的時刻轉成通知動詞','選用 leaves 或 arrives 填空。','Table: Museum (arr.) 10:45. Message: The bus ___ at the museum at 10:45.','arrives',[],'arr. 是 arrival，通知應使用 arrives 表達抵達。'],
      ['transfer','reading','找出可以趕上的轉車安排','列車 10:30 到 Central。哪班轉車既來得及，又開往 Park？','Bus A: Central dep. 10:20, Park arr. 10:40. Bus B: Central dep. 10:45, Park arr. 11:05. Bus C: Central dep. 10:40, Hill arr. 11:00.','B 班',['A 班','B 班','C 班'],'A 在列車到站前開出，C 去 Hill，B 的出發時間及目的地符合已知條件。']
    ]
  });

  add({
    id: 'b1-polite-requests', level: 'B1', module: 'register', cat: 1, title: '按權責與緊急程度提出請求',
    objective: '在同事、訪客和承辦人之間調整請求的禮貌程度，保留清楚的行動和期限。',
    notes: 'Could you 用於常見的禮貌請求。Would it be possible to 適合詢問能否改動安排。急事仍應明說截止時間及原因。簡短的 please 不能把人身指責變成可合作的請求。',
    example: 'Could you send the corrected map by three? The printer needs it this afternoon.',
    speaking: ['請同伴在四點前重新寄連結並解釋急迫原因；若不能配合，請對方回報最早時間。', '明確說出請求', '提供時限及理由', '預留可協商的回應'],
    writing: ['禮貌詢問能否把報名期限延到星期五，說明仍在等必要文件。', 'Would it be possible to extend the registration deadline to Friday? I’m still waiting for a required document.', '期限明確', '理由簡短直接'],
    questions: [
      ['purpose','listening','辨認請求及所附條件','同事要在甚麼條件下回電？','Could you call me before lunch if the supplier confirms the delivery date?','供應商確認日期時，中午前回電。',['不論有無消息，下班後回電。','供應商確認日期時，中午前回電。','等送貨完成後回電。'],'if 限定回電的條件；before lunch 說明期限。'],
      ['register','reading','選擇適合首次聯絡承辦人的問法','首次聯絡場地方，想問能否提早進場。哪句清楚得體？','','Would it be possible to access the hall at nine?',['Would it be possible to access the hall at nine?','Give us the keys now.','You always open the hall too late.'],'第一句詢問可行性並有具體時間，不預設處理結果或指責對方。'],
      ['grammar','writing','用原形動詞完成禮貌請求','把方括號內的英文動詞改成正確形式。','Could you [sending] me the updated agenda?','send',[],'情態動詞 could 後用原形，所以寫 send。'],
      ['deadline','reading','選擇說清實際急迫性的改寫','三點前一定要交稿，哪句能讓同事知道最後期限？','','Could you send the draft by three? The submission closes then.',['Could you send the draft by three? The submission closes then.','Could you send it whenever you have time?','I hope you do it soon.'],'第一句提供明確期限及原因，其他寫法只暗示有空或盡快。'],
      ['reply','reading','選擇誠實表示無法配合的回覆','同事請你在十點前完成，你最快十一點好。怎樣回覆能促進協商？','','I can’t finish by ten, but I can send it at eleven. Would that work?',['I can’t finish by ten, but I can send it at eleven. Would that work?','Sure, I’ll send it by ten.','I don’t think the deadline matters.'],'第一句交代限制及可行替代時間，讓對方能決定是否接受。']
    ]
  });

  add({
    id: 'c1-disagreement-in-synthesis', level: 'C1', module: 'reading', cat: 1, title: '辨認兩則資料的實質分歧',
    objective: '讀完兩位作者對同一方案的看法後，找出共識、真正的歧見和各自設定的條件。',
    notes: '先對齊討論對象和時間範圍，再比較建議採取的行動。兩人都承認相同風險，仍可能在是否採行或何時採行上分歧。有人只對其中一項限制表態時，不能把沉默當成同意或反對。',
    example: 'Both authors accept that weekend demand is high. Lee favours a permanent extension, whereas Kay supports a trial followed by a review.',
    speaking: ['向同伴比較兩則車站提案：雙方同意尖峰擁擠，一方主張開新入口，另一方主張先試驗預約入場。', '先陳述共識', '再指出兩項行動差異'],
    writing: ['寫兩句比較：兩位作者同意晚間服務不足，只有第二位認為現有預算可支持延時。', 'Both authors agree that evening service is inadequate. Only the second argues that longer hours can be funded from the existing budget.', '沒有把第一位未表態誤寫成反對', '保留共同診斷與財務差異'],
    questions: [
      ['audio-stance','listening','分離共同診斷與行動分歧','錄音中的兩人同意哪一點？','Both reviewers agree the queue is too long. Kim wants a second desk this month. Patel would first test whether bookings can spread arrivals.','目前等候隊伍太長。',['應立即增設第二個櫃檯。','目前等候隊伍太長。','先採用預約制且不再評估。'],'both reviewers agree 限定共識為問題的診斷，具體行動各異。'],
      ['condition','reading','辨認條件式支持與無條件支持','兩作者在甚麼情況下會採取不同立場？','A supports the change even without a grant. B supports it only if external funding is secured.','沒有外部資助時。',['取得外部資助時。','沒有外部資助時。','兩人從未支持更改。'],'兩人都可能支持有資助的調整；只有 A 在無資助時仍支持。'],
      ['silence','reading','區分未表態與明確反對','哪句忠實描述作者乙的立場？','A: The bridge will cost too much. B: The repairs should begin next spring.','乙提出動工時間，未說明對成本的看法。',['乙認為成本可接受。','乙提出動工時間，未說明對成本的看法。','乙同意成本太高。'],'乙談時間，文本未提供任何成本判斷。'],
      ['contrast','writing','補足表示兩種方案差異的連接詞','填入 whereas 或 because，表明兩種建議形成對比。','Lee recommends an immediate rollout, ___ Kay recommends a six-month trial.','whereas',[],'whereas 並列兩種對比方案；because 會錯把第二位的建議當成第一位立場的原因。'],
      ['timing','reading','定位分歧在次序還是終極目標','兩則意見真正的分歧是甚麼？','A: Replace the system this winter, then train staff. B: Train staff on the new software before replacing the system.','培訓應發生在更換前還是更換後。',['是否最終更換系統。','培訓應發生在更換前還是更換後。','第二位作者認為員工不必受訓。'],'雙方都安排更換和培訓，次序才不同。']
    ]
  });

  add({
    id: 'a2-clarify-a-direction', level: 'A2', module: 'speaking', cat: 1, title: '問路時澄清地標與轉彎點',
    objective: '在簡短問路對話中確認左轉或右轉、轉彎前後及同名地標。',
    notes: 'Is that before or after the bridge? 可問清楚轉彎在地標之前或之後。Do you mean the bank next to the café? 可確認對方指哪一個地標。最後用 So I turn left after the bridge? 讀回步驟。',
    example: 'A: Turn left after the bridge. B: Just after the bridge, at the café? A: Yes, that’s right.',
    speaking: ['向同伴問路。如果對方只說 Turn left at the bank，問是哪間銀行並重述方向。', '確認具體地標', '重述轉彎方向'],
    writing: ['用英文問清楚路口位於車站之前還是之後，並把確認後的右轉步驟寫下來。', 'Is the turning before or after the station? So I turn right just after the station.', '問句包含 before 和 after', '確認句保留地標和方向'],
    questions: [
      ['steps','listening','按順序辨認轉彎位置','應在甚麼地方右轉？','Go past the post office. Turn right at the supermarket, before you reach the bridge.','在超市右轉。',['在郵局右轉。','在超市右轉。','過橋後右轉。'],'Go past 要先經過郵局，at the supermarket 才是右轉點，且這一步在到橋之前。'],
      ['landmark','reading','澄清哪個同類地標','路上有兩家咖啡店。哪句最能確認要走哪個轉彎點？','A: Turn left at the café.','Do you mean the café next to the station?',['Do you mean the café next to the station?','Do you want some coffee?','Which train leaves first?'],'第一句提出具體店址讓對方確認。其他問題無法辨認轉彎點。'],
      ['sequence','reading','從回覆辨認方位誤解是否已修正','行人接下來應在哪裡左轉？','A: Turn left before the school. B: After the school? A: No, before it.','到學校之前。',['到學校之前。','經過學校之後。','進入學校後。'],'最後一輪重申 before，修正了 B 誤聽為 after 的順序。'],
      ['question','writing','以方位副詞完成轉述確認','填入 right 或 left，使問句重述「過橋後右轉」。','So I turn ___ just after the bridge?','right',[],'right 對應右方，after the bridge 保留轉彎發生在過橋後的順序。'],
      ['route','reading','指出讀回的路線漏掉哪一步','同伴只重述「走過郵局」，還應確認甚麼？','Directions: Go past the post office, then take the second left.','第二個路口左轉。',['第二個路口左轉。','先進郵局買票。','遇到第一個路口右轉。'],'原指示有兩個動作。第二個動作用 second left 說明左轉路口的次序。']
    ]
  });

  add({
    id: 'b1-corrected-announcement', level: 'B1', module: 'listening', cat: 1, title: '從更正廣播找出有效資訊',
    objective: '在同一則廣播出現兩組資訊時，依更正標記辨認現在有效的時間、位置或要求。',
    notes: 'Correction、We now expect 及 instead 可能標記資訊更新。聽完才確定是哪些欄位改變。廣播若說 the start time is unchanged，時間仍有效，不能用換地點的資訊推翻它。',
    example: 'Correction: the talk will be in the small hall, not the main hall. It still starts at three.',
    speaking: ['向同伴轉達研討會由一樓改至三樓，但時間仍是兩點。請對方覆述最新安排。', '地點用新資訊', '正確保留原時間'],
    writing: ['修訂舊短信：地點從 Room 5 改至 Room 8，仍然要帶報名信。', 'The session is now in Room 8. Please still bring your registration email.', '保留原本要求', '使用更正後的地點'],
    questions: [
      ['latest','listening','從一則完整廣播提取更新指令','出口及時間有何改動？','The shuttle was due to leave from the south entrance at six. Correction: it will leave from the west entrance. The departure time is unchanged.','改從西門出發，仍是六點。',['南門出發，改為六點半。','改從西門出發，仍是六點。','改從西門出發，但未公布時間。'],'Correction 更新出入口；unchanged 表明前文說的六點仍有效。'],
      ['scope','reading','判斷更正只作用於哪一個欄位','讀完文字稿，應改動行事曆中的哪一項？','We gave the wrong start time earlier. The workshop begins at eleven, not ten. The room number remains the same.','只改開場時間。',['只改房間。','只改開場時間。','開場時間和房間都改。'],'廣播改正 ten 為 eleven，並明說房間號碼維持原樣。'],
      ['writeback','writing','在轉達中標記先前未改的要求','填入 still 或 instead。','The place has changed, but visitors should ___ bring photo ID.','still',[],'still 表示原來攜帶證件的要求繼續有效。'],
      ['marker','reading','區分更正標記與其他時間提示','哪一則訊息明確撤回先前通知的地點？','','Correction: Please wait at Gate 4, not Gate 2.',['Correction: Please wait at Gate 4, not Gate 2.','Gate 4 opens at its usual time.','Please wait at Gate 2 until boarding begins.'],'Correction 及 not Gate 2 指出原地點已被更換。'],
      ['missing','reading','辨認需要等待後續公告的資訊','旅客現在仍不知道甚麼？','The bus will no longer stop at the station. We will announce the replacement stop shortly.','新停靠點的位置。',['現有車站停靠是否取消。','新停靠點的位置。','廣播有沒有提及公車。'],'已知原站取消；will announce 表明替代站在此刻尚未公布。']
    ]
  });

  add({
    id: 'c2-unreal-past-results', level: 'C2', module: 'grammar', cat: 4, title: '辨認反事實條件句的時間跨度',
    objective: '在跨時間的反事實推論中辨認過去條件、過去或現在結果及情態確定度。',
    notes: 'If the team had kept the records, it would have answered yesterday 把條件及結果放在過去。If the team had kept the records, it would be able to answer now 則把過去條件連到現在結果。might 與 would 的差異涉及推論把握，不能從反事實句推導出未明說的唯一原因。',
    example: 'Had we retained the recordings, we might be able to verify the account now. The recordings alone would not necessarily settle the dispute.',
    speaking: ['用英文說明昨晚未備份導致現在不能還原資料，再用 might 說明即使備份也不保證所有資料都完整。', '區分過去條件與現在結果', '適當表達不確定性'],
    writing: ['用一句反事實條件句寫出「昨天若保存原表，今天也許可以重做計算」。', 'Had we kept the original table yesterday, we might be able to rerun the calculation today.', '過去條件用過去完成式', '現在結果使用 might be able to'],
    questions: [
      ['now','listening','辨認過去條件連到何時的結果','句中假設可能在哪個時間點核對圖表？','Had we saved the original figures, we might be able to check the chart now.','現在',['保存資料前','昨天','現在'],'had saved 是未實現的過去條件，might be able to 加 now 指現在可能的結果。'],
      ['past','reading','選出條件及結果均指過去的表述','哪句把交付結果放在已過去的昨天？','','If the proof had arrived sooner, we would have sent the book yesterday.',['If the proof had arrived sooner, we would have sent the book yesterday.','If the proof had arrived sooner, we would be printing the book now.','If the proof arrives soon, we will send the book tomorrow.'],'would have sent 加 yesterday 把假設結果定位於過去。第二句結果是正在進行的現在情況。'],
      ['inversion','writing','補足省略 if 的過去反事實倒裝','用一個英文單詞填空，使開頭等同於 If the panel had received。','___ the panel received the evidence earlier, it could have reviewed it yesterday.','had',[],'Had the panel received 是過去完成式的條件倒裝，等同 If the panel had received。'],
      ['confidence','reading','依情態動詞判斷推論強度','把 might have found 改成 would have found，最直接改變的是甚麼？','If they had checked one more folder, they might have found the file.','更肯定在假設條件下能找到檔案。',['更肯定在假設條件下能找到檔案。','把尋找結果移至現在。','表示他們事實上查了資料夾。'],'would 使假設結果更確定，have found 仍把結果置於過去，並未改變實際條件。'],
      ['limits','reading','辨認反事實推論未證明唯一原因','若有人說 Had the permit arrived, the work could have started on Monday，哪項解讀最準確？','','許可較早到達或可讓週一開工，這句未排除其他阻礙。',['許可延誤是唯一可能的阻礙。','許可較早到達或可讓週一開工，這句未排除其他阻礙。','工程事實上已在週一開工。'],'could have started 交代假設中的可行性。句子未確認是否仍有其他阻礙，也未主張實際已開工。']
    ]
  });

  add({
    id: 'a1-have-meals', level: 'A1', module: 'collocation', cat: 2, title: '用 have 說日常用餐',
    objective: '在簡短對話中辨認 have breakfast、have lunch 和 have dinner 所描述的活動。',
    notes: 'have breakfast、have lunch、have dinner 表示吃三餐，日常說法通常省略冠詞。have a snack 表示吃一份點心，snack 在這裡是可數單數。訂時間時可說 have lunch at twelve。',
    example: 'I have breakfast at seven. I have a snack after school and have dinner at six.',
    speaking: ['向同伴說明你的早餐時間，並問同伴要不要中午一起吃飯。', '使用 have breakfast', '用問句邀請對方共進午餐'],
    writing: ['寫兩句英文，說你七點吃早餐，下午三點吃一份點心。', 'I have breakfast at seven. I have a snack at three in the afternoon.', '三餐名稱不加冠詞', 'a snack 保留冠詞'],
    questions: [
      ['sequence','listening','從日程辨認哪一餐及何時吃','說話者何時吃午餐？','I have breakfast at seven and lunch at twelve. I usually have a snack after school.','十二點',['七點','十二點','放學後'],'lunch at twelve 是午餐時間。seven 指早餐，after school 指點心。'],
      ['meaning','reading','根據對話理解 have 的用餐語義','句中的 have lunch 指甚麼活動？','We have lunch in the school café.','吃午餐',['在餐廳工作','帶午餐到學校','吃午餐'],'have lunch 合起來表示吃午餐；in the school café 指用餐地點。'],
      ['article','writing','為單數可數點心補上冠詞','填入 a 或 an，意思是吃一份點心。','I have ___ snack after school.','a',[],'snack 為單數可數名詞，開頭是輔音 /s/，用 a。'],
      ['invitation','reading','辨認共進午餐的邀請','哪一句是在邀請對方一起吃午餐？','','Would you like to have lunch with me?',['Would you like to have lunch with me?','What did you have for lunch?','Do you have a lunch box?'],'with me 加上 Would you like to 表達邀請。其他問句詢問食物或持有的物品。'],
      ['routine','reading','區分用餐動作與取得食物','哪句只說在店裡買麵包，未說已用餐？','','I buy bread at the shop.',['I have breakfast at home.','I have dinner with my sister.','I buy bread at the shop.'],'buy bread 是購買行為。前兩句分別用 have breakfast 和 have dinner 表達用餐。']
    ]
  });

  add({
    id: 'b1-sequence-a-procedure', level: 'B1', module: 'discourse', cat: 1, title: '用次序和條件交代操作步驟',
    objective: '把前置操作、後續步驟與只在特定情況下執行的步驟組織成清楚指引。',
    notes: 'first、then 和 finally 標記步驟次序。before saving 把去做別的事與儲存的先後連起來。if the warning appears 說明下一個動作是條件式。寫指引時，先確認讀者何時能進到下一步。',
    example: 'First, open the form. Then check the address. If it has changed, enter the new one before saving.',
    speaking: ['用三句英文教同伴借書：先掃卡，再掃書；若讀卡機出現錯誤，請櫃檯協助。', '無條件步驟的次序正確', '求助條件明確'],
    writing: ['告訴同事先下載範本、再填入本週數字，只有欄位缺少資料時才留註記。', 'First, download the template. Then enter this week’s figures. Add a note if any figures are missing.', '動作與次序明確', '註記由資料缺漏觸發'],
    questions: [
      ['condition','listening','辨認哪個步驟只在特殊情況執行','甚麼情況下應使用另一台掃描器？','First, scan your card. Then scan the book. If the screen is blank after you scan the card, use the scanner at the next desk.','掃描卡片後螢幕仍一片空白。',['卡片掃描完成且螢幕有資料。','掃描卡片後螢幕仍一片空白。','借書完成後一定要換機器。'],'If the screen is blank 把換掃描器限制為指定情況。'],
      ['prerequisite','reading','從 before 子句判斷先做哪件事','列印名單前須完成甚麼？','Before printing the list, remove any duplicate names.','移除重複姓名。',['把紙本名單寄出。','移除重複姓名。','新增更多姓名。'],'Before printing 把移除重複項目放在列印之前。'],
      ['connector','writing','補上表示下一步的連接詞','選用 then 或 unless 填空，表達核對成功後的下一步。','Check the address. If it is correct, ___ click Save.','then',[],'then 把儲存放在檢查合格之後。unless 需要引出另一個例外條件。'],
      ['order-change','reading','找出與指定順序牴觸的版本','原指引要求先關機再拔除接線。哪個版本把順序反過來？','','Unplug the cable, then turn off the device.',['Unplug the cable, then turn off the device.','Turn off the device before unplugging the cable.','First switch the device off. Then unplug the cable.'],'第一句把拔除接線當成第一步，與另兩句及原指引相反。'],
      ['branch','reading','在條件不成立時選擇一般流程','地址沒有變更，照指引下一步應做甚麼？','Check the address. If it has changed, edit it. Save the form when the address is correct.','儲存表格。',['先更改正確的地址。','儲存表格。','停止並刪除表格。'],'更改地址只適用於地址變更的情況。地址本來正確，即可執行最後的儲存。']
    ]
  });

  add({
    id: 'c1-draw-on-evidence', level: 'C1', module: 'collocation', cat: 2, title: '精確區分運用、提出與權衡證據',
    objective: '按證據在論證中的功能選用 draw on evidence、present evidence、weigh evidence 和 substantiate a claim。',
    notes: 'draw on evidence 表示以證據作為論述資源。present evidence 表示提供證據給受眾。weigh the evidence 著重評估不同證據的相對分量。substantiate a claim 表示拿出足夠支持，語意比單純提到一項資料更強。',
    example: 'The panel drew on interviews, weighed the conflicting accounts, and found that the records did not substantiate the claim.',
    speaking: ['比較一段證詞和一份有日期的紀錄，向同伴說明為何需權衡證據。', '清楚列出兩種來源', '把證據分量和主張成立分開'],
    writing: ['寫一則評閱意見：作者利用訪談資料，但未提出足以支持因果論點的比較數據。', 'The author draws on interviews but does not present comparative data that would substantiate the causal claim.', '運用訪談與支持因果分開', '指明缺少的比較資料'],
    questions: [
      ['role','listening','辨認從材料提取論述依據的搭配','錄音如何描述作者使用訪談？','The author draws on interviews to describe how the change was experienced. The interviews do not establish that the policy improved productivity.','作者用訪談描述經歷，不能以此證實生產力提高。',['作者用訪談描述經歷，不能以此證實生產力提高。','作者用訪談證明生產力提高。','作者未使用任何訪談。'],'draws on interviews 說明資料來源，後句限制了證據能支持的結論。'],
      ['weight','reading','為相互牴觸的紀錄選擇評估動詞','調查員正評估兩份互有矛盾的紀錄何者較可信。哪個片語最準確？','','weigh the evidence',['weigh the evidence','file the evidence','withhold the evidence'],'weigh 強調評估分量。file 表示歸檔，withhold 表示扣留或不公開。'],
      ['link','writing','補上固定搭配中的介詞','填入 on 或 from，完成指定搭配 draw ___。','The evaluation draws ___ data from three independent surveys.','on',[],'draw on 後接作為資源的資料。後方 from three independent surveys 另外說明來源。'],
      ['strength','reading','判斷強證據動詞是否恰當','報告只提出閱讀量和分數同時增加。哪個評語最符合可證實的程度？','','The figures do not substantiate the claim that additional reading caused the rise in scores.',['The figures do not substantiate the claim that additional reading caused the rise in scores.','The figures conclusively show that reading caused the rise.','The figures show that neither reading nor scores changed.'],'同時增加無法獨立確立因果，因此不足以 substantiate 該因果主張。'],
      ['audience','reading','區分提供資料與裁定證據分量','報告說 The accountant presented the invoices to the panel。可確定會計師做了甚麼？','','把發票提供給委員會。',['把發票提供給委員會。','裁定發票比所有其他資料可靠。','證明所有爭議金額都正確。'],'presented 表示向特定受眾提供資料，並未交代如何評量資料或作出結論。']
    ]
  });

  add({
    id: 'a2-pick-up', level: 'A2', module: 'phrasal', cat: 1, title: '用 pick up 表示接人或領取',
    objective: '從約見地點和受詞辨認接人、取件或撿起物品的含義，並掌握代詞位置。',
    notes: 'pick someone up 可以指開車接人。pick an item up 可以指領取預訂物品，也可指拿起地上的東西。名詞受詞可放在 pick up 後或中間，普通人稱代詞通常放在中間，例如 pick her up。',
    example: 'I’ll pick Jo up at the station. Then we’ll pick up the cake at the bakery.',
    speaking: ['告訴同伴你會六點在車站接他，之後去取蛋糕。對方覆述哪裡接人及哪裡取件。', '清楚交代兩個地點', '用適當受詞區分兩種動作'],
    writing: ['寫短訊確認你會在三點去櫃檯領包裹，並用 it 指代包裹。', 'The parcel is ready. I’ll pick it up at the front desk at three.', 'it 放在 pick 和 up 之間', '說清何時何地領取'],
    questions: [
      ['person','listening','從約見對話擷取接人的安排','說話者會在哪裡接人？','I can pick you up outside the library at six. Wait by the main door.','圖書館外的大門旁。',['圖書館內的櫃檯。','圖書館外的大門旁。','車站旁的麵包店。'],'outside the library 與 by the main door 共同標出接人的地點。'],
      ['referent','reading','利用物件和櫃檯情境判斷取件','哪項行動符合這封通知？','Your order is ready. Pick it up at the front desk.','到前台領取訂單。',['重新下單。','到前台領取訂單。','開車到前台接一位同事。'],'it 指準備好的訂單，前台是領取地點。'],
      ['syntax','writing','在人稱代詞後補上片語動詞的小品詞','用 up 或 out 完成接人安排。','I’ll pick her ___ after the class.','up',[],'pick her up 表示接她；her 在 pick 和 up 之間。'],
      ['physical','reading','按位置線索辨認撿拾動作','這句中的 pick up 表示甚麼？','I dropped my keys on the floor. Can you pick them up?','從地板撿起鑰匙。',['把鑰匙寄到櫃檯。','從地板撿起鑰匙。','用車接鑰匙的主人。'],'on the floor 說明鑰匙掉落的位置，pick them up 在此指從地上拿起。'],
      ['compare','reading','從兩個相同片語中分辨人物與物件受詞','哪個計畫先接人，再去取東西？','','I’ll pick Mira up, then pick up her package.',['I’ll pick Mira up, then pick up her package.','I’ll pick up the package before I pick Mira up.','I’ll call Mira, then pick up the package.'],'第一句先以 Mira 作受詞，再以 package 作受詞，then 標示先後。']
    ]
  });

  add({
    id: 'b1-past-ed-endings', level: 'B1', module: 'pronunciation', cat: 1, title: '辨認規則過去式 -ed 的三種讀音',
    objective: '依原形動詞的最後一個聲音分辨 /t/、/d/ 與 /ɪd/，並判斷是否增加音節。',
    notes: '規則過去式的 -ed 接在 /t/ 或 /d/ 後讀 /ɪd/，如 waited。接在其他無聲輔音後讀 /t/，如 helped。接在其他有聲音之後讀 /d/，如 played。要聽原形動詞的最後一個音，不只看最後一個字母。',
    example: 'I helped, then played, and finally waited. Only waited adds an extra syllable.',
    speaking: ['讀 help、play、wait 的過去式，回聽哪些字增加音節。', 'helped 和 played 保持一個音節', 'waited 讀成兩個音節'],
    writing: ['用英文寫兩句昨天的行程，使用 walked 和 visited，另記下它們的 -ed 分別讀 /t/ 或 /ɪd/。', 'I walked to the museum. I visited the new gallery. Walked ends in /t/; visited ends in /ɪd/.', '兩個詞用規則過去式', '標對兩種詞尾讀音'],
    questions: [
      ['syllable','listening','從句中聽辨多出的詞尾音節','哪個過去式在錄音中多讀出一個音節？','We helped at the shop, played in the park, and waited for the bus.','waited',['helped','played','waited'],'wait 結尾是 /t/，所以 waited 的 -ed 成為額外音節 /ɪd/。其他兩個詞尾不另成音節。'],
      ['unvoiced','reading','從原形末音預測無聲詞尾','walk 的最後一個音是 /k/。walked 的 -ed 讀甚麼？','','/t/',['/t/','/d/','/ɪd/'],'/k/ 是無聲輔音，且不是 /t/，因此 -ed 讀 /t/。'],
      ['final-sound','reading','用末音而非拼寫解決例外外貌','love 最後一個音是 /v/，雖然最後寫 e。哪個讀音適合 loved 的詞尾？','','/d/',['/t/','/d/','/ɪd/'],'/v/ 是有聲輔音，且不是 /d/。loved 的詞尾讀 /d/，不增加音節。'],
      ['classify','writing','用標記記下新增音節的詞尾','need 結尾是 /d/。請從 /t/、/d/、/ɪd/ 中輸入 needed 的 -ed 讀音。','','/ɪd/',[],'原形 need 以 /d/ 結尾，規則過去式需要額外音節 /ɪd/。'],
      ['transfer','reading','找出與另一動詞共用詞尾讀法的一組','哪一組的兩個過去式都沒有新增音節，而且 -ed 都讀 /t/？','','washed 和 stopped',['washed 和 stopped','rained 和 waited','wanted 和 needed'],'wash 的 /ʃ/ 和 stop 的 /p/ 都是無聲輔音且不是 /t/。另兩組包含 /ɪd/ 讀法。']
    ]
  });

  add({
    id: 'c2-compare-policy-definitions', level: 'C2', module: 'reading', cat: 1, title: '核對兩份文件的定義與例外範圍',
    objective: '比對政策文件中名稱看似相近的定義，核對門檻、對象與例外如何影響具體個案。',
    notes: '兩份文件用同一術語，涵蓋範圍仍可能不同。先讀定義及數字界線，辨認 at least 與 more than 的包容差異，再確認 provided that、unless、except 等限制作用在哪一部份。',
    example: 'Policy A counts sessions of at least thirty minutes. Policy B counts only sessions exceeding thirty minutes. A session lasting exactly thirty minutes falls within A only.',
    speaking: ['向同伴解釋為何某人依甲規定符合資格但依乙規定不符。甲接受年滿十八歲，乙接受十八歲以上且不包含十八歲。', '準確解釋門檻是否包含臨界值', '將定義應用到具體年齡'],
    writing: ['寫兩句比較：甲納入至少五名出席者的會議；乙只納入超過五名出席者的會議。說明恰好五人的個案。', 'Policy A includes meetings with at least five attendees, whereas Policy B requires more than five. A meeting with exactly five attendees qualifies under A only.', '保留門檻差異', '正確分類臨界個案'],
    questions: [
      ['boundary','listening','利用語音中的上下限判定臨界個案','只借七天的人符合哪項規定？','Under the first policy, a short loan lasts seven days or fewer. Under the second, a short loan lasts fewer than seven days.','只符合第一項。',['只符合第一項。','只符合第二項。','兩項都符合。'],'seven days or fewer 包含七天；fewer than seven days 不包含七天。'],
      ['scope','reading','比對相同術語的研究母群體','下列哪類人物只屬於 A 的 resident？','A defines a resident as someone living in the district, including temporary renters. B limits resident to someone whose primary home is in the district.','短期在區內租住且主要住所仍在區外的人。',['主要住所在區內的人。','短期在區內租住且主要住所仍在區外的人。','長住區外且從未在區內住過的人。'],'A 包含區內短期租客，B 要求區內是主要住所。'],
      ['exception','reading','辨認括號外列明的例外對哪份政策生效','週末活動在週日舉辦。哪個判定適用？','A: The waiver applies every day except Sunday. B: The waiver applies seven days a week, provided the activity ends by six. The activity ends at five.','甲不適用，乙適用。',['甲不適用，乙適用。','甲適用，乙不適用。','兩者都不適用。'],'甲明文排除週日。乙涵蓋週日，而五點結束也符合其時限。'],
      ['precise-edit','writing','補上包含臨界值的限定語','填入 at least 或 more than，令恰好十分鐘也符合。','Eligible calls must last ___ ten minutes.','at least',[],'at least ten minutes 表示十分鐘或以上，more than 排除恰好十分鐘。'],
      ['insufficiency','reading','判斷資訊不足時還需哪個證據','申請人已在本區居住六個月，但文件另有以下條件。決定前還要查甚麼？','A qualifying applicant has lived in the district for six months and has either a current lease or written confirmation from the housing office.','是否具備有效租約或住房單位的書面確認。',['是否有交通月票。','是否具備有效租約或住房單位的書面確認。','是否在三天前申請。'],'居住時間只滿足第一部分。and 載明仍需附上一種合格的居住文件。']
    ]
  });

  add({
    id: 'a1-teen-ty', level: 'A1', module: 'pronunciation', cat: 1, title: '聽辨 -teen 與 -ty 的數字',
    objective: '辨認常見的十三、三十、十四、四十、十五和五十，並讀回數字避免誤會。',
    notes: '-teen 詞尾有 /n/，單獨或逐項讀數時常在末音節較突出。-ty 沒有 /n/，常在第一音節較突出。重音會隨句子而變，還要留意末音。若不確定，請對方用逐位數字確認，例如 one five 或 five zero。',
    example: 'A: Fifteen? B: No, fifty. Five, zero.',
    speaking: ['讀出 thirteen、thirty、fifteen、fifty，讓同伴寫下數字，再對照。聽錯時逐位讀回。', '留意 -teen 的末尾 /n/', '能逐位確認 15 和 50'],
    writing: ['票號聽起來像十五或五十。寫一句英文請對方在兩個數字中確認。', 'Is it fifteen or fifty?', '列出兩個候選數字', '使用可回答的英文問句'],
    questions: [
      ['ticket','listening','從報號找出實際的票號','輪到哪一個票號？','Ticket number fifty, please. Number fifty, to desk one.','50',['15','50','51'],'錄音中的 fifty 是 50。one 用來標示櫃檯，並非票號的一部分。'],
      ['sound','reading','比較兩個詞尾的最後一個音','哪個數字的最後一個音是 /n/？','','fourteen',['fourteen','forty','four'],'fourteen 的 -teen 以 /n/ 結尾。forty 的 -ty 不以 /n/ 結尾。'],
      ['digits','writing','將逐位確認的數字換成熟悉單詞','輸入與 one, three 同值的英文單詞。','A: Is it thirty? B: No. One, three.','thirteen',[],'one, three 依序指 1 和 3，組成 13，拼作 thirteen。'],
      ['repair','reading','選擇能消除數字歧義的回應','對方問 Fifteen or fifty? 你要確認是五十。哪個回答最明確？','','Fifty. Five, zero.',['Fifty. Five, zero.','Fifteen. One, five.','Yes, that’s right.'],'five, zero 指 50。單說 yes 無法確認二選一的問題。'],
      ['match','reading','將數字表上的路線與單詞讀法對照','指示上寫 Bus 40，你要找哪一班？','','Bus forty',['Bus forty','Bus fourteen','Bus four'],'40 的英文是 forty。fourteen 為 14，four 為 4。']
    ]
  });

  add({
    id: 'b2-relay-mixed-audience', level: 'B2', module: 'mediation', cat: 1, title: '按受眾轉述通知中的共同與個別要求',
    objective: '把同一通知轉述給不同身分的人，保留對其適用的共同規則、附加要求和期限。',
    notes: '轉述前圈出 all、only、if 及 except 所限定的對象。先告知所有人適用的要求，再按聽者身分補充。通知只說某個群體需要做甲時，不要讓另一群體也承擔甲。',
    example: 'Everyone must sign in by nine. Speakers also need to submit their slides by eight. To an attendee who is not speaking, relay the nine o’clock sign-in requirement.',
    speaking: ['你要向講者和一般訪客分別說明活動要求：所有人須八點半報到，只有講者須在八點前交講義。', '兩人都聽到共同報到時間', '只向講者交代交講義的期限'],
    writing: ['向未購買午餐的參加者轉述：所有人須攜帶身分證，只有已預約午餐者須帶餐券。', 'Please bring your ID. You don’t need a meal voucher because you haven’t booked lunch.', '明說該參加者須帶的東西', '正確說明餐券不適用'],
    questions: [
      ['target','listening','從多人通知篩出個別受眾的要求','你是一般訪客，不是攤主。哪項要求適用於你？','Everyone needs to sign in by nine. Stallholders must also collect a table sign before the doors open.','九點前報到。',['九點前報到。','開始前必須領取攤位牌。','一般訪客無須報到。'],'everyone 包含一般訪客；攤位牌另限 stallholders。'],
      ['conditional','reading','對條件不成立的受眾轉述指示','幫沒有開車的同伴寫轉述，哪句符合通知？','All guests should bring ID. If you drive, enter through the north gate. Pedestrians should use the main entrance.','Bring your ID and use the main entrance.',['Bring your ID and use the main entrance.','Bring your ID and drive through the north gate.','Use the main entrance, but there is no need for ID.'],'未開車者走正門，但所有訪客都要帶身分證。'],
      ['restriction','writing','保留履行共同要求之外的群體限定','以 only 或 also 填空，使表格只向志工開放。','This extra form is for volunteers ___; everyone must still sign in.','only',[],'volunteers only 將附加表格限定為志工，後半仍保留全員報到。'],
      ['deadline','reading','辨認錯置成另一受眾的時限','有人告訴一般聽眾，必須七點半提交作品。怎樣更正？','Artists submit work by 7:30. Audience members should arrive by 8:00.','只有參展者七點半前交作品；聽眾八點前到場。',['所有人七點半交作品。','只有參展者七點半前交作品；聽眾八點前到場。','聽眾八點前交作品，參展者不用到場。'],'原通知交代兩個身分各自的行動和期限，不能把交件要求套用到聽眾。'],
      ['unknown','reading','找出需先確認的受眾條件','尚未知道朋友的票種。要轉述入場規定前，應先問甚麼？','Anyone with a day pass can enter at ten. Anyone with an evening pass can enter from six.','你持白天票還是晚間票？',['你持白天票還是晚間票？','你的名字有幾個字母？','你最喜歡哪個活動？'],'票種決定可以入場的時間，因此必須先確認朋友持哪種票。']
    ]
  });

  add({
    id: 'c1-move-the-goalposts', level: 'C1', module: 'idiom', cat: 1, title: '辨認 move the goalposts 的責難語氣',
    objective: '分辨「事後改變達標條件」與正常調整計畫，並按語境改寫成中性用語。',
    notes: 'move the goalposts 是一種批評，表示有人在既定目標或標準下工作後，另一方改變了判定條件，讓達標變得更難或不確定。普通改期或在開始前一致同意新規則，未必適合此用法。正式記錄可以改寫成 the criteria were changed after the submissions had been prepared。',
    example: 'We met the agreed criteria, but the panel added another requirement at the end. It felt as though they had moved the goalposts.',
    speaking: ['向同伴解釋評審在交件後新增指標為何可被形容為 moving the goalposts，並說明這個說法的語氣。', '指出原先已有標準', '指出批評落在事後變更'],
    writing: ['將 The panel moved the goalposts 改寫為中性會議紀錄，說明新增的是交件後的評分項目。', 'The panel added a scoring criterion after teams had submitted their work.', '用可查證的事件取代指責', '保留更改的時間關係'],
    questions: [
      ['inference','listening','從評選經過推知慣用語指涉的變動','說話者為甚麼說評審 moved the goalposts？','We submitted the three samples they asked for. After the deadline, they said a fourth sample was required. They moved the goalposts.','截止後才增加第四份樣本的要求。',['截止前按原規則收三份樣本。','截止後才增加第四份樣本的要求。','組員忘了提交最初要求的三份。'],'責難指申請人按原規則交件後，評審又增加新要求。'],
      ['context','reading','分辨適合使用慣用語的情境','哪個情境最適合形容為 moving the goalposts？','','小組達成事前約定的門檻後，審查方卻提高門檻並拒絕通過。',['活動開始前各方共同同意修改場地。','小組達成事前約定的門檻後，審查方卻提高門檻並拒絕通過。','明確公布的原標準維持不變。'],'這個說法強調既定達標條件事後被改變。一般改場地本身不符合。'],
      ['register','reading','選擇兼顧事實與中性語域的改寫','哪句最適合記錄在需要避免責難語氣的會議紀錄？','The review board moved the goalposts after the applications closed.','The review board introduced an additional eligibility criterion after applications closed.',['The review board introduced an additional eligibility criterion after applications closed.','The review board cheated every applicant.','The applicants missed a criterion that had always been in place.'],'第一句保留新增標準與截止時間的先後，但沒有推斷故意或違規。'],
      ['fixed','writing','補足慣用語的固定名詞','填入 goalposts 或 goalkeepers，指事後更改達標條件。','Raising the threshold after the test looks like moving the ___.','goalposts',[],'固定慣用語是 move the goalposts。goalkeepers 指守門員，沒有這個慣用意思。'],
      ['tone','reading','辨認這個片語表達何種立場','在爭議中說 They keep moving the goalposts，通常帶有甚麼立場？','','批評對方反覆改變達標標準。',['稱讚對方讓規則始終一致。','批評對方反覆改變達標標準。','聲稱一定涉及某種特定違法行為。'],'keep 表示反覆，慣用語傳達不公平或令人挫折的印象，但沒有判定法律責任。']
    ]
  });

  add({
    id: 'a2-un-adjectives', level: 'A2', module: 'formation', cat: 0, title: '辨認 un- 形容詞所表達的否定',
    objective: '從簡單通知和評價理解 unhappy、unsafe、unavailable，並避免把 un- 套用到所有形容詞。',
    notes: '在 unhappy、unsafe 和 unavailable 中，un- 把形容詞改成「不……」。並非所有反義詞都用這個字首。形容不貴可用 inexpensive 或 not expensive。看到陌生詞時，先用句子的情境檢查推測是否合理。',
    example: 'The usual path is unsafe today. An alternative route is available near the lake.',
    speaking: ['告訴同伴某條路今天不安全，並說明可走哪條路。', '用 unsafe 說明原路狀態', '提供可行替代路線'],
    writing: ['寫一則英文短訊，告訴朋友原訂房間目前無法使用，隔壁有一間空房。', 'The room we booked is unavailable. There is a free room next door.', '用 unavailable 描述原房間', '說明替代選項'],
    questions: [
      ['meaning','listening','從否定字首判斷設備是否可用','哪一台可以列印？','The printer near the door is unavailable. Please use the one upstairs.','樓上的印表機。',['門旁的印表機。','樓上的印表機。','兩台都不能使用。'],'unavailable 表示門旁那台不能用，第二句指示改用樓上的機器。'],
      ['known-base','reading','從有否定字首的詞判斷基本詞義','The steps are unsafe 這則告示表示甚麼？','','走這些階梯有危險。',['走這些階梯有危險。','地下室沒有階梯。','階梯剛重新油漆。'],'unsafe 是 not safe，告示說明安全狀態，沒有交代原因。'],
      ['formation','writing','用字首把評價改為指定的反義','照提示改寫 happy，使句子表示顧客不高興。','The customer was ___ with the service.','unhappy',[],'happy 加上 un- 形成 unhappy，和 with the service 搭配可指出對服務不滿。'],
      ['limits','reading','選出已有標準用法的反義詞','哪個字可自然形容票價不貴？','','inexpensive',['inexpensive','unexpensive','expenseless'],'inexpensive 是通行用法。並非所有形容詞的反義都以 un- 形成。'],
      ['context','reading','利用上下文辨認 un- 形容詞的實際影響','哪項後續動作符合通知？','The main entrance is unlocked. You can enter without a key.','從正門進入，不用找鑰匙。',['從正門進入，不用找鑰匙。','到前台領鑰匙才可進入。','正門與側門都不能使用。'],'unlocked 指未上鎖，後文的 without a key 進一步確認可直接進入。']
    ]
  });

  add({
    id: 'b2-write-balanced-comparison', level: 'B2', module: 'writing', cat: 1, title: '以對等準則比較兩個選項',
    objective: '在短文中用相同準則比較方案，清楚保留適用條件與推薦理由。',
    notes: '先選雙方都能比較的準則，例如花費、時間或適用人數。用 both 引述共同點，whereas 對照差異。推薦選項時，把理由連回這些準則，特別說明在哪個條件下另一選項會更合適。',
    example: 'Both venues have step-free access. The library costs less, whereas the hall holds more people. For a small group, I recommend the library.',
    speaking: ['比較兩個場地的租金與容量。推薦一個給十二人的小組，並說明人數增加後你的建議會否改變。', '兩邊各用相同的準則', '說明推薦如何隨條件改變'],
    writing: ['為同事寫三句英文比較兩條通勤路線：A 便宜但較慢，B 較貴但快。說明時間有限時的建議。', 'Route A costs less, whereas Route B is faster. Both routes stop at the office. If time is limited, I recommend Route B despite the higher fare.', '並列對等資訊', '理由與限制一致'],
    questions: [
      ['dimensions','listening','從口頭比較辨認推薦理由','為甚麼說話者推薦市政廳給這個小組？','Both rooms have projectors. The town hall is cheaper, but the library holds more people. We only have twelve guests, so I recommend the town hall.','兩邊都有投影機，小組人少時可考慮較便宜的場地。',['市政廳有較多座位。','兩邊都有投影機，小組人少時可考慮較便宜的場地。','圖書館沒有投影機。'],'推薦依靠租金及本次人數；較高容量不代表更適合十二人的小組。'],
      ['parallel','reading','辨認用同一準則比較雙方的句子','哪句真正比較了兩家方案在相同項目上的表現？','','Company A charges £30 for delivery, whereas Company B delivers for free.',['Company A charges £30 for delivery, whereas Company B delivers for free.','Company A delivers on Mondays, whereas Company B was founded in 2012.','Company A has a blue logo, whereas Company B offers a longer warranty.'],'第一句在雙方都比較送貨成本，其他選項把不同準則放在一起。'],
      ['concession','writing','用連接詞保留推薦方案的不利條件','填入 despite 或 because of，表達雖然票價較貴仍推薦此方案。','We recommend Route B ___ its higher fare, because it saves twenty minutes.','despite',[],'despite 引入不利條件；後半句的節省時間才是推薦理由。'],
      ['conditions','reading','根據用途改變推薦而非宣稱通用優勢','哪個結論最符合這組資料？','A costs less and holds fifteen people. B costs more and holds forty. The number of guests has not yet been confirmed.','十五人內可考慮 A；人數更多且不超過四十時須選 B。',['一律選 A，因為便宜。','一律選 B，因為容量大。','十五人內可考慮 A；人數更多且不超過四十時須選 B。'],'當人數未定，建議應列出容量門檻，並保留成本差異。'],
      ['missing','reading','判斷結論用了比較表中沒有的資料','哪句推薦依賴未提供的條件？','A takes 40 minutes and costs £5. B takes 25 minutes and costs £8.','B is more reliable during bad weather.',['A is cheaper.','B is fifteen minutes faster.','B is more reliable during bad weather.'],'比較只提供時間和價格，沒有說明天候下的可靠性。']
    ]
  });

  add({
    id: 'c2-listen-to-scope-repair', level: 'C2', module: 'listening', cat: 1, title: '辨認正式訪談中的範圍修正',
    objective: '從發言者的即時修正辨別撤回、狹義重述和加上保留條件，準確轉述最後的立場。',
    notes: 'More precisely 常引出狹義重述。I should say 可修正自己剛說的詞或數值。That does not mean 可以否認聽者可能推得的結論。筆記應保留修正後的對象、適用期間和剩餘不確定性。',
    example: 'The delays have fallen. More precisely, delays under ten minutes have fallen; longer delays have not been assessed.',
    speaking: ['將「所有方案都改善」當場修正為「只有第一期試辦方案的短期指標改善」。再說尚未評估第二期。', '清楚標記自我修正', '保留試辦範圍及未評估部分'],
    writing: ['替訪談寫一則英文摘要：受訪者把所有居民都同意，改為有回覆的租戶之中多數同意。', 'The interviewee clarified that a majority of tenants who responded agreed. The statement does not describe all residents.', '保留回覆者的範圍', '區分多數與全體'],
    questions: [
      ['scope','listening','從即時重述擷取最後有效的陳述','實際下降的是哪段期間的投訴？','Complaints fell this year. More precisely, they fell in the first quarter. We haven’t assessed the rest of the year yet.','首季。',['整年。','首季。','第二季之後。'],'More precisely 收窄了時間範圍。後句明說其他期間尚未評估。'],
      ['withdrawal','reading','分辨原詞被撤回而非補充另一事實','受訪者修正了甚麼？','The process was approved. I should say it was recommended for approval.','從已批准修正為建議批准。',['從已批准修正為建議批准。','指出批准與推薦同時完成。','宣告流程被拒絕。'],'recommended for approval 只表示有人建議批准，取代了已批准的說法。'],
      ['inference','reading','把不成立的推論和原陳述分開','哪一項是發言者要求聽者不要推論的？','We closed one counter for maintenance. That does not mean we’re reducing service permanently.','服務將永久縮減。',['有一個櫃檯關閉。','關閉是因維護。','服務將永久縮減。'],'That does not mean 直接拒絕永久縮減的推論，前述暫時維護仍成立。'],
      ['note','writing','完成保留修正後資料範圍的筆記','選用 only 或 everywhere，表示修正後只指出現象發生於東區。','The spokesperson clarified that delays had increased ___ in the eastern district.','only',[],'only 限定東區。everywhere 會展開範圍，與修正目的不符。'],
      ['combined','reading','合併兩次修正時保留兩項範圍','哪個摘要同時保留正確對象和期間？','Training reduced errors. More precisely, errors among new starters fell. I should add that the figures cover just the first month.','只有新進人員首月錯誤數下降的結果被報告。',['全體員工在一年內錯誤減少。','只有新進人員首月錯誤數下降的結果被報告。','所有新進人員日後不再出錯。'],'第一個修正限定對象為新進人員，第二個限定資料期間為首月，兩者都要保留。']
    ]
  });

  add({
    id: 'b1-used-to-past-habits', level: 'B1', module: 'grammar', cat: 4, title: '用 used to 對照過往習慣與現況',
    objective: '用 used to 加動詞原形描述已改變的習慣或狀態，並和 be used to 的「習慣於」用法區分。',
    notes: 'I used to cycle to work 表示以前有這個習慣，通常暗示現在不同。問句用 Did you use to …?，標準書面否定用 didn’t use to。I’m used to cycling to work 則說自己已習慣騎車，後面用名詞或 -ing 形式。',
    example: 'I used to cycle to work. Now I take the tram, and I’m used to the early start.',
    speaking: ['用英文告訴同伴你以前的上學方式、現在的方式，以及現在已習慣的一件事。', '以前的習慣用 used to 加原形', '目前適應的狀態用 be used to'],
    writing: ['寫兩句比較以前和現在的日常：以前住在市中心，現在已習慣郊區比較安靜。', 'I used to live in the city centre. Now I’m used to the quieter streets outside town.', '時態及時間指示清楚', 'used to 與 be used to 後的結構各自正確'],
    questions: [
      ['former','listening','在描述中分辨以前與現在的習慣','說話者以前怎樣上班？','I used to walk to work, but I take the train now. I’m used to leaving home earlier.','走路上班。',['走路上班。','搭火車上班。','騎車上班。'],'used to walk 指過去的通勤方式；take the train now 才是現況。'],
      ['status','reading','辨認狀態型動詞在過往習慣結構中的用法','哪一句表示這個村落以前有一間銀行？','','There used to be a bank in the village.',['There used to be a bank in the village.','People in the village are used to banking online.','There will be a bank in the village.'],'used to be 描述以往存在的狀態。are used to banking 說的是目前對網路銀行已感到習慣。'],
      ['question','writing','在過去式助動詞後恢復 use 的原形','選用 use 或 used 填入問句。','Did she ___ to play tennis at school?','use',[],'did 已標記過去，標準書面形式是 Did she use to …?。'],
      ['adaptation','reading','選擇描述目前已適應的寫法','哪句表示我現在已習慣在夜間工作？','','I’m used to working at night.',['I used to work at night.','I’m used to working at night.','I didn’t use to work at night.'],'be used to 加 working 表示目前的適應狀態；另兩項描述過往是否有這個習慣。'],
      ['one-event','reading','區分經常性過往情況與單一次事件','已知他昨天只去過一次那間店。哪句可忠實描述？','','He went to that shop yesterday.',['He went to that shop yesterday.','He used to go to that shop every day.','He was used to visiting that shop.'],'一般過去式可交代昨天的一次事件；原資訊無法建立習慣或適應狀態。']
    ]
  });

  add({
    id: 'b2-reference-clear-antecedents', level: 'B2', module: 'discourse', cat: 1, title: '修正段落中不明確的指涉',
    objective: '追查代詞、指示詞與替代詞的所指，必要時在修訂中重述名詞或事件。',
    notes: '代詞 it、they 與指示詞 this 連接前後語句，但前文可能同時有兩個合理的所指。先問讀者能否單靠上下文歸屬。若不能，可改用 the revised report 或 this delay 等具體詞組。this 可指整件事，因此可用意義明確的名詞概括前一句。',
    example: 'The supplier postponed delivery by a week. This delay meant that we could not open on Monday.',
    speaking: ['向同伴說明兩份報告中哪份已核准、哪份還在修改。避免使用來源不明的 it。', '指明每份報告的名稱', '兩種狀態都能追溯至正確報告'],
    writing: ['修訂 Eva showed Nia her draft，明確表明草稿是 Nia 的，再寫一句說明 Eva 提了一項建議。', 'Eva showed Nia the draft that Nia had written. Eva suggested adding a heading to it.', '明確交代草稿作者', '保留原有動作與決定的歸屬'],
    questions: [
      ['audio-referent','listening','從口語重述辨認哪份文件被核准','哪份報告獲得核准？','I sent the original report and the revised one. The committee approved the revised report. The original will stay on file.','修訂版報告。',['修訂版報告。','原版報告。','兩份都未核准。'],'重述 the revised report 清楚標示被核准的版本，原版只會留存。'],
      ['ambiguity','reading','找出代詞的兩個合理所指','為甚麼讀者無法判定哪份文件已更新？','The summary was attached to the report. It had been updated the previous night.','It 可能指摘要，也可能指報告。',['It 可能指摘要，也可能指報告。','updated 不能描述文件。','previous night 表示更新還未發生。'],'摘要與報告都是可被更新的單數文件，僅靠 it 無法消歧。'],
      ['event','writing','用具體名詞概括前句描述的事件','以英文動詞 cancel 的名詞形式填空，說明前句的整件事。','The organisers cancelled the tour. This ___ affected twenty visitors.','cancellation',[],'cancellation 概括取消行程的事件，讓 this 的指涉清楚。'],
      ['reference-edit','reading','選擇保留事件並明確標示誰執行的改寫','原意是 Nia 會打電話給承辦人。哪句修改清楚保留原意？','After Eva spoke to Nia, she phoned the organiser.','After Eva spoke to Nia, Nia phoned the organiser.',['After Eva spoke to Nia, Nia phoned the organiser.','After Eva spoke to Nia, Eva phoned the organiser.','After Eva spoke to Nia, the organiser phoned Eva.'],'以 Nia 取代不明確的 she 直接標示致電人，未改動前半事件。'],
      ['one','reading','判斷替代詞如何和修飾語共同鎖定所指','哪一個物件是現在需要保留的？','We have a blue pass and a yellow pass. Keep the yellow one.','黃色通行證。',['藍色通行證。','黃色通行證。','兩張都是。'],'one 替代 pass，yellow 提供足夠線索分辨兩張證件。']
    ]
  });

  add({
    id: 'c1-reply-to-a-complaint', level: 'C1', module: 'writing', cat: 1, title: '以書面回覆投訴並分開已知事實與後續承諾',
    objective: '在客訴回覆中承認已知影響，說明目前能做的事和下一次更新，不承諾未核准的結果。',
    notes: '可先用 I understand this meant … 說明具體影響，再交代已確認的情況。將已採取的行動、待查的原因和更新時間分段說清楚。若只能承諾審查，寫 We’ll update you by Friday，避免把更新日期寫成退款日期。',
    example: 'I understand the delay left you without access on Monday. We’re reviewing the logs and will update you by Friday. I can’t yet confirm whether a credit applies.',
    speaking: ['模擬處理會議室無法使用的報告。先承認對方失去時段，再告訴對方何時能得到調查進度。', '準確重述影響', '只承諾有權提供的下一步'],
    writing: ['回覆一位因遲到包裹錯過活動的顧客：已向承運人查詢，週四前更新，補償尚未核准。', 'I understand that the delay meant you missed the event. We have asked the carrier to investigate. We will update you by Thursday, but compensation has not yet been approved.', '承認具體影響', '分清查詢進度、更新期限與補償決定'],
    questions: [
      ['commitment','listening','辨認錄音中實際承諾的下一步','電話客服明確承諾哪一項？','We have asked the carrier to trace the parcel. I’ll update you by Wednesday. I can’t confirm a refund until the review is complete.','最晚週三提供進度。',['最晚週三退款。','最晚週三提供進度。','週三之前一定收到包裹。'],'I’ll update you 承諾提供進度；最後一句說退款還未確定。'],
      ['acknowledge','reading','選擇承認具體影響而不推測原因的開頭','已知訪客無法在預訂時段使用升降機，因此沒能準時抵達會議室。哪句開頭恰當？','','I understand that missing the lift slot meant you couldn’t reach the meeting room on time.',['I understand that missing the lift slot meant you couldn’t reach the meeting room on time.','Your lift slot failed because you booked incorrectly.','We promise that all lifts will always work.'],'第一句承認具體影響，沒有把未查明的責任推給訪客或作出無法保證的承諾。'],
      ['deadline','writing','用介詞承諾最晚更新時點','填入 by 或 since，表示週五當天或之前會更新。','We will provide an update ___ Friday.','by',[],'by Friday 設定最晚時間。since Friday 則以週五為過去起點。'],
      ['evidence','reading','將已確認與仍在調查的事項分開','記錄確認款項已付，但尚不知道重複扣款原因。哪句合適？','','We’ve confirmed receipt of your payment and are investigating why a second charge appeared.',['We’ve confirmed receipt of your payment and are investigating why a second charge appeared.','We have proved that your bank caused the second charge.','We have not received your first payment.'],'第一句同時保留已確認的款項與未查明的原因。'],
      ['close','reading','在結尾提供可執行且不重複的安排','已承諾週四更新，且顧客已提供案件編號。哪句最適合作結尾？','','You don’t need to send the case number again. We’ll contact you by Thursday with the next update.',['You don’t need to send the case number again. We’ll contact you by Thursday with the next update.','Please open a new case every day until we reply.','Your case is closed and no update is needed.'],'第一句避免要求重複提供資訊，並確認已有的後續承諾。']
    ]
  });

  add({
    id: 'a1-turn-on-off', level: 'A1', module: 'phrasal', cat: 1, title: '用 turn on 和 turn off 開關電器',
    objective: '辨認日常指令要求開啟或關閉設備，並用人稱代詞確認同一件物品。',
    notes: 'turn on 表示開啟設備或燈，turn off 表示關閉。名詞可放在後面，例如 turn off the light；也可放中間，例如 turn the light off。以 it 代替同一設備時，用 turn it on 或 turn it off。',
    example: 'It’s dark. Please turn on the light. When you leave, please turn it off.',
    speaking: ['扮演教室值日生。請同伴先開燈，離開時再關掉同一盞燈。', '以 on 和 off 區別動作', '第二次用 it 指回同一盞燈'],
    writing: ['寫兩句英文給最後離開教室的人，請對方關掉投影機，不要關走廊燈。', 'Please turn off the projector. Don’t turn off the hall light.', '兩項設備無歧義', '否定只適用於走廊燈'],
    questions: [
      ['devices','listening','從兩個動作找出要關閉的設備','哪項設備要關掉？','Please turn off the radio and turn on the light.','收音機。',['收音機。','燈。','兩項都關掉。'],'turn off 是關閉，適用於 radio。燈的動作是 turn on。'],
      ['state','reading','按房間狀況選擇指令','房間太暗。哪句可以請對方開燈？','','Please turn on the light.',['Please turn on the light.','Please turn off the light.','Please close the door.'],'turn on the light 是開燈，符合房間太暗的情況。'],
      ['placement','writing','在人稱代詞後完成關閉指令','用 on 或 off 填空，讓電視停止播放。','The TV is too loud. Please turn it ___.','off',[],'off 表示關閉，代詞 it 放在 turn 和 off 之間。'],
      ['reference','reading','辨認關閉指令中的代詞所指','哪個物件要關掉？','Can you see the fan near the sofa? Please turn it off.','沙發旁的風扇。',['沙發。','沙發旁的風扇。','門旁的燈。'],'it 指前一句的 fan，沙發只用來標示風扇的位置。'],
      ['negative','reading','辨認否定命令是否要求維持原狀','風扇開著。Don’t turn off the fan 要求你怎樣做？','','讓風扇繼續開著。',['讓風扇繼續開著。','把正在運轉的風扇關掉。','把風扇搬出房間。'],'Don’t turn off 禁止關閉，所以原先開著的風扇應維持運轉。']
    ]
  });

  add({
    id: 'b1-relay-an-event-change', level: 'B1', module: 'mediation', cat: 1, title: '把活動變更轉告未收到通知的人',
    objective: '把含有原安排、新安排和維持不變事項的短通知，轉述為收件人能直接行動的訊息。',
    notes: '先告知收件人現在要去哪裡或幾點到。需要澄清時再提舊安排。若通知說 tickets remain valid，保留原票即可。沒有指定日期或地點時，清楚指出尚未公布，不替主辦者補猜。',
    example: 'The talk has moved to Room 6. It still starts at seven, and your original ticket is valid.',
    speaking: ['轉告沒看通知的朋友：演出改到小劇場，時間不變，原票照用。請朋友重述現在去哪裡。', '先說出新地點', '保留時間及票券的資訊'],
    writing: ['傳短訊給住得遠的同學：下午活動取消，補課日期稍後公布，不需要今天到場。', 'This afternoon’s activity has been cancelled. Please don’t come in today. The organisers will announce a new date later.', '清楚區分今天的取消與未來補課', '不猜測新日期'],
    questions: [
      ['latest','listening','提取聽者此刻需採取的行動','你要去哪裡報到？','The workshop is still at ten, but please go straight to the library instead of the main hall. Keep your ticket.','十點到圖書館。',['九點到大禮堂。','十點到圖書館。','十點到大禮堂換票。'],'instead of 更新場地。still at ten 和 keep your ticket 表示時間和票維持原安排。'],
      ['audience','reading','從通知篩出適合未收到通知者的核心資訊','朋友正在前往舊場地。哪句轉告最能讓對方立即改路？','The organisers have kept the same schedule. All afternoon sessions will now be held in Building B.','Go to Building B for this afternoon’s session. The time hasn’t changed.',['Go to Building B for this afternoon’s session. The time hasn’t changed.','Wait at the old venue for the new timetable.','Nothing has changed this afternoon.'],'應先交代目的地，再保留時間未改的資訊。'],
      ['validity','writing','使用適合的形容詞轉達原票仍可使用','填入 valid 或 cancelled，表達「用原票即可」。','You can use your original ticket. It is still ___.','valid',[],'valid 表示票券仍有效。cancelled 表示已取消，會與前句衝突。'],
      ['missing','reading','在沒有新安排時保留未知資訊','主辦方尚未提供哪一項？','Tonight’s outdoor screening is cancelled. We are looking for an indoor venue and will post an update next week.','新場地。',['今晚是否取消。','新場地。','何時發布下一次更新。'],'looking for 表示新場地尚未確定。取消決定和更新時間已明說。'],
      ['two-versions','reading','確定應向參加者轉達哪份告示','現在應告訴參加者幾點到？','Original notice: Meet at 2 p.m. Updated notice: Meet at 3 p.m. instead. The entrance is unchanged.','下午三點。',['下午兩點。','下午三點。','下午兩點半。'],'Updated notice 的 instead 明確用三點取代兩點，入口沒有變動。']
    ]
  });

  add({
    id: 'c2-collocations-bear-on', level: 'C2', module: 'collocation', cat: 2, title: '區分證據的相關性、支持力與決定力',
    objective: '在審查或研究文字中區分 bear on、lend weight to 和 be decisive in，精確表達一項資料對結論的作用。',
    notes: 'bear on an issue 表示與議題有關。lend weight to an account 表示提升該說法的可信度，仍可能需要其他資料。be decisive in reaching a conclusion 表示該因素對最後決定有決定性作用。從相關推出結論前，應先辨認作者用了哪種強度。',
    example: 'The records bear on the timing of events and lend weight to the witness’s account, but they are not decisive on their own.',
    speaking: ['向審查小組說明：一筆時間紀錄和爭點有關，也支持其中一個版本，但還不能單獨判定事實。', '分開說明相關性與支持力', '保留仍需其他資料的限制'],
    writing: ['把「這封電子郵件證明決策已定」改為符合證據強度的英文。已知郵件與決策時間有關，並支持其中一種時序，但不完整。', 'The email bears on the timing of the decision and lends weight to one account. It does not establish the full sequence of events.', '具體說明與哪個爭點相關', '未將部分支持描述為決定性證明'],
    questions: [
      ['degree','listening','辨認有支持力但不足作終局結論的說法','受訪者如何評估紀錄的作用？','The time stamps lend weight to her account, but they do not settle the question. We still need to check who entered the data.','增加其說法的可信度，仍需查證。',['紀錄完全無關。','增加其說法的可信度，仍需查證。','紀錄已獨立證明她說的都正確。'],'lend weight 說明支持力，do not settle the question 保留結論。'],
      ['relevance','reading','選擇只主張具相關性的搭配','評閱人只想指出費用資料與預算問題有關，沒有評估支持哪個立場。哪句合適？','','The figures bear on the budget issue.',['The figures bear on the budget issue.','The figures conclusively establish a shortfall.','The figures are decisive in rejecting the proposal.'],'bear on 建立相關性，另外兩句各提出更強的預算或決策結論。'],
      ['frame','writing','填入搭配要求的介詞','填入 to 或 on，完成「佐證使其中一種說法更可信」的寫法。','The additional records lend weight ___ that explanation.','to',[],'lend weight to 的受益對象由 to 引出；bear on 才用 on。'],
      ['decision','reading','辨認作者是否將因素視作決定性','哪個表述表示日期紀錄實際左右了裁定結果？','','The dated receipt was decisive in resolving the dispute.',['The dated receipt was decisive in resolving the dispute.','The dated receipt bears on the date of purchase.','The dated receipt lends some weight to the buyer’s recollection.'],'was decisive 表示對結果具有決定力。相關或部分支持不足以推得同樣的作用。'],
      ['rewrite','reading','修正把部分佐證升格為已證實的概述','原文是 The notes lend some weight to the timing claim。哪則概述忠實？','','The notes provide some support for the proposed timing.',['The notes prove the exact timing.','The notes provide some support for the proposed timing.','The notes are unrelated to timing.'],'some support 保留支持程度；prove 太強，unrelated 則錯誤否定相關性。']
    ]
  });

  add({
    id: 'a1-relay-opening-hours', level: 'A1', module: 'mediation', cat: 1, title: '把開放時間告訴同行者',
    objective: '從簡短告示找出日期和營業時間，並用另一種語言或簡單英文轉達。',
    notes: '看到 open from nine to five，要同時保留開門和關門時間。closed on Monday 表示週一休息。若題目只問週六是否開門，優先回答週六，別把平日的時間混進去。',
    example: 'Sign: Saturday 10–4. Sunday closed. To a friend: We can go on Saturday from ten to four.',
    speaking: ['看週六 10:00–16:00、週日休息的告示，用英文告訴同伴哪一天可去。', '說出可到訪的日期', '保留開門及關門時間'],
    writing: ['依告示寫一則英文短訊：週五營業至五點，週六休息。', 'The shop is open until five on Friday. It’s closed on Saturday.', '沒有對調星期', 'until five 清楚表達時間上限'],
    questions: [
      ['day','listening','從口頭公告找出可到訪日期','哪一天可以到圖書館？','The library is open on Saturday from ten to four. It is closed on Sunday.','星期六。',['星期六。','星期日。','兩天都關閉。'],'open on Saturday 表示週六營業，週日則 closed。'],
      ['time','reading','把二十四小時關門時間轉達為熟悉的鐘點','朋友問店今天幾點關。怎麼轉達？','Today: 09:00–17:00.','It closes at five in the afternoon.',['It closes at five in the afternoon.','It opens at five in the afternoon.','It closes at seven in the evening.'],'17:00 是下午五點，出現在時間範圍的末端，因此是關門時間。'],
      ['opposite','writing','從中文告示轉達休息狀態','依「週三休館」，用 open 或 closed 填空。','The museum is ___ on Wednesday.','closed',[],'closed 表示不開放；on Wednesday 已標明休館日。'],
      ['retrieve','reading','針對出發日期篩選另一組時間','同行者只想週六去。應告訴他甚麼？','Monday–Friday: 09:00–18:00. Saturday: 10:00–14:00.','星期六十點開門，下午兩點關門。',['星期六九點到下午六點。','星期六十點開門，下午兩點關門。','星期六休息。'],'Saturday 的時間是 10:00–14:00，不能套用平日時間。'],
      ['missing','reading','辨認告示沒有提供的時刻','下列哪項無法由告示得知？','Tuesday: open from 10:00.','星期二的關門時間。',['星期二是否開門。','星期二的開門時間。','星期二的關門時間。'],'from 10:00 提供起點，告示沒有寫 until 或其他關門時刻。']
    ]
  });

  add({
    id: 'b2-modals-for-past-evidence', level: 'B2', module: 'grammar', cat: 4, title: '用情態動詞推測過去發生的事',
    objective: '依證據區分 must have、might have 和 can’t have，描述過去推論而非過去義務。',
    notes: 'must have 加過去分詞表示根據線索作出強推論。might have 表示可能，但尚不確定。can’t have 可用於與已知事實牴觸的過去行動。had to 則可表示當時必須做某事，和由線索回推的 must have 不同。',
    example: 'The table was empty at six. Someone must have moved the papers. They might have put them in the cupboard.',
    speaking: ['討論誰移動了教室的椅子：門鎖著，但清潔員有鑰匙。提供一個可能性，並說明還少哪項證據。', '以 might have 提出尚未證實的可能性', '區分線索與確定事實'],
    writing: ['依事證寫兩句：她七點仍在外地，因此不可能七點在本地親自交件；也許請別人代交。', 'She can’t have delivered it in person at seven because she was still out of town at that time. She might have asked someone else to take it.', '否定推論和可能推論清楚', '正確使用過去分詞'],
    questions: [
      ['certainty','listening','辨認說話者只提出可能的原因','發言者如何看待書的位置？','The book isn’t on the desk. I might have left it in the meeting room, but I’ll check my bag first.','會議室是可能地點，尚未確認。',['確定在會議室。','會議室是可能地點，尚未確認。','已確定在包包裡。'],'might have left 提出可能性，先查包包也顯示說話者尚未確認。'],
      ['incompatible','reading','用已知時間排除不相容的行動','列車在八點開出，而 Dani 九點才抵達車站。哪句符合？','','Dani can’t have caught the eight o’clock train.',['Dani can’t have caught the eight o’clock train.','Dani must have caught the eight o’clock train.','Dani might have reached the station before eight.'],'依已知時間，九點抵達無法搭上八點已開出的列車。'],
      ['form','writing','在情態動詞加 have 後填入過去分詞','把方括號中的英文動詞改為正確形式。','They might have [take] the earlier bus.','taken',[],'might have 後接過去分詞，take 的不規則過去分詞為 taken。'],
      ['obligation','reading','區分過去義務與對過去的推論','哪句陳述當時有規定必須帶證件？','','All visitors had to bring photo ID.',['All visitors had to bring photo ID.','A visitor must have left this photo ID here.','The visitor might have forgotten the photo ID.'],'had to bring 可表達當時的規定；另外兩句推測過去的個別事件。'],
      ['strength','reading','選擇不過度推論的重述','只知道 Mei 有辦公室鑰匙，但還有幾人也有。哪句妥當？','','Mei might have opened the office, but others could have done it too.',['Mei must have opened the office, because no one else has a key.','Mei might have opened the office, but others could have done it too.','Mei can’t have opened the office because she has a key.'],'有鑰匙只能說她有可能開門，不能據此排除其他有鑰匙的人。']
    ]
  });

  add({
    id: 'c1-listen-to-qualified-agreement', level: 'C1', module: 'listening', cat: 1, title: '聽辨會議中附帶條件的同意',
    objective: '從討論中的附和、保留和反提議辨明支持對象、尚未同意的細節及下一步。',
    notes: 'I agree in principle 可表示支持原則而非細節。provided that 後面是必要條件；if possible 通常是偏好或彈性條件。摘要時要記下同意到哪一步，避免把贊同研究方案可行性寫成批准執行。',
    example: 'I agree in principle with keeping longer hours, provided we can cover the evening shifts. For now, let’s ask staff about availability.',
    speaking: ['模擬會議：你原則上支持延長開放，但以人手足夠為前提。請同伴重述團隊現在同意做的下一步。', '明說同意的範圍', '把必備條件與下一步分開'],
    writing: ['把「委員會通過延長開放」改成準確紀錄：委員會原則上支持，前提是能安排夜班，現只同意先查人手。', 'The committee supported extended hours in principle, provided evening shifts could be covered. It agreed to check staffing before making a final decision.', '記下條件', '清楚區分可行性查核與最終批准'],
    questions: [
      ['position','listening','從附和和保留辨認發言者最終立場','發言者目前同意先做甚麼？','I agree in principle with a later closing time, provided we can cover the extra shift. For now, let’s check staff availability.','先查詢員工能否排班。',['先查詢員工能否排班。','立即延後關門時間。','取消編列晚班。'],'For now 限定現在的行動為查出勤，provided 後的條件尚未核實。'],
      ['condition','reading','辨認必要條件是否已滿足','付款審核未結束。依這段話是否可立即落實？','I support signing this week, provided finance has approved the payment in writing.','不宜，必須先取得書面批准。',['不宜，必須先取得書面批准。','可以，只要口頭通知財務。','一定不能簽，發言者反對這週簽署。'],'provided 把書面批准設為條件。支持本週簽署並不表示可跳過條件。'],
      ['record','writing','以慣用短語記下同意尚未定案','填入 principle 或 full，表示僅在原則上同意。','The committee gave its approval in ___, subject to a staffing review.','principle',[],'approval in principle 是原則上的認可，subject to 表示仍受審查條件限制。'],
      ['counter','reading','將友善回應與對原方案的實質立場分開','聽者願做甚麼，還沒有同意做甚麼？','That’s worth looking into. I’d start with a two-week trial before we discuss permanent hours.','願意先試行兩週，尚未同意永久更改。',['願意先試行兩週，尚未同意永久更改。','已同意永遠改用新時段。','完全拒絕進一步討論。'],'worth looking into 和 trial 表示可先調查或試行，before we discuss 將永久更改留待後議。'],
      ['preference','reading','辨別偏好與必要條件的不同效力','哪些事項必須完成，而非只是在可行情況下選做？','Use the main hall if possible, but please make sure the venue is wheelchair accessible.','場地必須能供輪椅使用。',['一定要用主禮堂。','場地必須能供輪椅使用。','主禮堂與無障礙都是可選。'],'if possible 把主禮堂列為偏好，make sure 則把無障礙要求明確列為必要。']
    ]
  });

  add({
    id: 'a2-apology-and-repair', level: 'A2', module: 'register', cat: 1, title: '為小失誤道歉並提出補救',
    objective: '在日常場合用簡短說法道歉，說明哪件事受影響，並提供能實行的下一步。',
    notes: 'Sorry I’m late 可為遲到道歉。Sorry about the delay 用名詞指出問題。I’ll bring it tomorrow 可以提出補救。回應小失誤時可說 No problem；如果問題還沒有解決，可接一句簡短的請求。',
    example: 'Sorry I brought the wrong folder. I’ll bring the right one after lunch.',
    speaking: ['你借了同伴的課本但今天忘了帶回來。道歉、交代何時歸還，再聽對方是否能等。', '道歉指向具體問題', '給出實際可行的歸還時間'],
    writing: ['用英文短訊為傳錯照片道歉，告知今晚會重寄正確照片。', 'Sorry I sent the wrong photo. I’ll send the right one this evening.', '說清楚錯誤', '提出帶有時間的補救'],
    questions: [
      ['repair','listening','辨認道歉後承諾的補救','說話者會做甚麼？','Sorry I left your book at home. I’ll bring it to class tomorrow.','明天把書帶到課堂。',['明天把書帶到課堂。','今天去買一本新書。','下星期才帶書。'],'I’ll bring it to class tomorrow 交代補救動作和時間。'],
      ['fit','reading','在小失誤中選擇道歉用語','你不小心把水灑在別人的桌上。哪句合適？','','Sorry about the water. I’ll wipe it up.',['Sorry about the water. I’ll wipe it up.','Congratulations on the water.','No problem. You can clean it.'],'第一句為造成的問題道歉，並說自己會清理。'],
      ['structure','writing','以介詞連接道歉與名詞','選用 about 或 from 填空。','I’m sorry ___ the mistake in the address.','about',[],'sorry about 可接表示問題的名詞片語，例如 the mistake。'],
      ['clarify','reading','回應道歉時說明仍需要的補救','同伴說今天忘了帶你的筆記，你明早需要它。哪個回應適合？','','Thanks for telling me. Could you bring them before class tomorrow?',['Thanks for telling me. Could you bring them before class tomorrow?','Congratulations on your notes.','No problem; I don’t need them until next month.'],'第一句接住對方的說明，再清楚表達明早上課前的需要。'],
      ['outcome','reading','區分道歉本身與實際處理措施','哪則短訊有道歉，卻未交代如何修正問題？','','Sorry I sent you the wrong address.',['Sorry I sent you the wrong address.','Sorry I sent the wrong address. Here is the correct one.','Sorry about the address. I’ll send the correct one in a minute.'],'第一句只承認錯誤。其餘兩句提供正確地址或承諾補傳。']
    ]
  });

  add({
    id: 'b2-follow-up-on-a-request', level: 'B2', module: 'phrasal', cat: 1, title: '用 follow up on 追蹤未完成的事項',
    objective: '分辨 follow up on a request、follow up with a person 及 follow-up 名詞寫法的用途。',
    notes: 'follow up on 後可接請求、線索或待辦事項。要表示向某人後續聯絡，用 follow up with。動詞分寫 follow up；作名詞或前置形容詞通常用 follow-up，例如 a follow-up email。',
    example: 'I’ll follow up on the refund request with the support team. I’ll send a follow-up email on Friday.',
    speaking: ['告訴同伴你要追蹤哪件未完成的請求、要聯絡誰，以及何時會回報。', '以 on 引出事項', '以 with 指明聯絡對象'],
    writing: ['寫一則電郵，向修理公司追蹤上週的報價請求，詢問預計回覆時間。', 'I’m following up on the quote request I sent last week. Could you let me know when you expect to respond?', '提及原請求', '說明目前希望對方採取的行動'],
    questions: [
      ['target','listening','分辨追蹤的事項與被聯絡的一方','發言者會向誰跟進？','I’ll follow up on the broken heater with the building manager tomorrow. We still don’t have a repair date.','大樓管理員。',['暖氣設備的使用者。','大樓管理員。','電郵供應商。'],'on 引出故障暖氣這件事，with 引出聯絡對象。'],
      ['particle','writing','為待辦事項選擇適當介詞','填入 on 或 with。','I’d like to follow up ___ the unanswered application.','on',[],'申請是要追蹤的事項，常用 follow up on。'],
      ['word-class','reading','分辨意思相同而詞性不同的寫法','哪句的 follow-up 用作名詞？','','I sent a follow-up yesterday.',['I sent a follow-up yesterday.','I’ll follow up with them tomorrow.','We need to follow up on two points.'],'a follow-up 在動詞 sent 後作名詞受詞。follow up on 是動詞片語。'],
      ['purpose','reading','從電郵情境選擇能接續上次對話的提問','已寄過報價請求，但仍未收到金額。哪句最合適？','','I’m following up on my quote request. Is an estimate available yet?',['I’m following up on my quote request. Is an estimate available yet?','I accept the price you sent.','I’m closing the request because the work is complete.'],'第一句指出原請求並詢問目前進度，沒有假設報價已收到或工作已完成。'],
      ['boundary','reading','區分進度追蹤與已達成結果','從這句可確定甚麼？','We followed up with the courier this morning, but the parcel has not been located.','團隊已聯絡快遞，但沒找到包裹。',['團隊已聯絡快遞，但沒找到包裹。','包裹已找回。','團隊沒有聯絡快遞。'],'followed up with 說明已聯繫，後半句明確交代仍未完成的結果。']
    ]
  });

  add({
    id: 'c2-reframe-a-loaded-question', level: 'C2', module: 'speaking', cat: 1, title: '在正式問答中澄清問題的預設',
    objective: '在有偏前提的提問中分離已知事實、仍有爭議的前提與可以當場回答的實際問題。',
    notes: '問題 When did you stop …? 可能預設某個行為曾發生。可用 I wouldn’t assume that … 簡短澄清，再回答可核實的部份。若提問是二選一而資料允許其他可能，可禮貌指出第三種狀況，不必接受錯誤的前提。',
    example: 'A: Why did you drop the rural service? B: We haven’t dropped it. The timetable is under review, and the current service is still running.',
    speaking: ['回覆「你何時決定取消晚間服務？」目前只開始諮詢，尚無決定。先處理預設，再說明甚麼時候會更新。', '直接澄清尚無取消決定', '回答已知現況與下一步', '用平實語氣維持對話'],
    writing: ['為訪談寫兩句答覆：提問暗示所有試辦服務已停止，但只有一項暫停，其餘仍持續。', 'It would be inaccurate to say that all pilots have stopped. One has been paused, and the others are still running.', '不用沉默來略過錯誤前提', '把範圍改成可核實的陳述'],
    questions: [
      ['presupposition','listening','從現場提問查找需要先澄清的假設','提問預設哪項決定已發生？','When did the board decide to cancel the weekend service? Can you tell us which meeting that was?','董事會已決定取消週末服務。',['董事會一定沒有開會。','董事會已決定取消週末服務。','週末服務尚未提出調整。'],'When did … decide 的時間問句把決定當作已發生，這是要先核實的前提。'],
      ['answer','reading','選擇澄清前提後仍回應有效問題的答覆','已知只是延期而非撤回。面對 Why did you withdraw the proposal? 哪句較妥？','','We haven’t withdrawn it. We postponed the vote to allow time for a technical review.',['We haven’t withdrawn it. We postponed the vote to allow time for a technical review.','We withdrew it because nobody supported it.','I refuse to say anything about the proposal.'],'第一句修正撤回的前提，再交付目前真正改動的資訊。'],
      ['branch','reading','辨認提問排除但事實允許的第三種可能','提問是 Did the bank or the customer make the error? 記錄仍無法確定成因。哪句合適？','','We can’t attribute it to either party yet; the transaction logs are still being checked.',['We can’t attribute it to either party yet; the transaction logs are still being checked.','It must have been either the bank or the customer, so I’ll say the bank.','The customer has admitted the error, though we don’t have any record of that.'],'資料不足時可以拒絕二選一，但仍回答目前能確定的調查狀態。'],
      ['stance','writing','用合適動詞清楚否定未經核實的前提','選用 assume 或 approve，表示不可把這項說法當成已證實。','I wouldn’t ___ that the service has been cancelled. The schedule is still under review.','assume',[],'assume 表示在未核實時先當真。此處談判斷，不是核准程序。'],
      ['time','reading','把時程承諾與尚未作出的決定拆開','訪問者追問 When will you announce the closure? 已知下週只公布評估結果。哪句可忠實回答？','','We’ll publish the assessment next week. No decision on closure has been made.',['We’ll publish the assessment next week. No decision on closure has been made.','We’ll announce the closure immediately after the assessment.','There will be no information next week.'],'第一句說明確定的公布內容，再澄清關閉尚未定案。']
    ]
  });

  add({
    id: 'a1-first-then-finally', level: 'A1', module: 'discourse', cat: 1, title: '用 first、then 和 finally 說明順序',
    objective: '以三個簡單連接詞理解和交代熟悉的三步動作。',
    notes: 'first 表示第一步，then 表示接下來，finally 表示最後一步。聽或讀多個步驟時，先留意連接詞，再找每一步的動詞。簡短指引也可把每一步各寫成一句。',
    example: 'First, take a cup. Then add water. Finally, put the cup on the table.',
    speaking: ['用 first、then 和 finally 口述三個簡單動作，請同伴按正確順序做。', '第一步以 first 標示', '三個動作清楚且順序一致'],
    writing: ['用英文寫出拿票、找座位、坐下三步。', 'First, take your ticket. Then find your seat. Finally, sit down.', '每句只有一項主要動作', '最後一步清楚'],
    questions: [
      ['first','listening','辨認口頭指引的起始動作','第一步應做甚麼？','First, wash your hands. Then take a plate. Finally, sit at the table.','洗手。',['洗手。','拿盤子。','坐在桌旁。'],'first 標示洗手是第一步。其餘是後續步驟。'],
      ['after','reading','從三步指引選出中間一步','拿到書後、回座位前要做甚麼？','First, take a book. Then write your name on the list. Finally, go to your seat.','在名單上寫名字。',['在名單上寫名字。','立即回座位。','先把書放回書架。'],'then 將寫名字放在拿書之後，finally 才回座位。'],
      ['last','writing','填入標示最後一個動作的連接詞','用 first 或 finally 填空，把開門放在最後一步。','First, get the key. Then find the room. ___, open the door.','finally',[],'finally 引出最後一個動作。'],
      ['order','reading','找出調換了起始和末尾的版本','正確順序是先關窗，再關燈，最後離開。哪句把末尾動作放到了開頭？','','First, leave the room. Then close the window and turn off the light.',['First, leave the room. Then close the window and turn off the light.','First, close the window. Then turn off the light. Finally, leave the room.','Close the window. Then switch off the light and leave.'],'第一句以 first 標示離開，和題意要求最後離開相反。'],
      ['missing','reading','找出兩句之間漏掉的指定步驟','同伴讀出「First, take the ticket. Finally, sit down.」漏了哪一步？','Original: Take your ticket, find your seat, and sit down.','找到座位。',['找到座位。','拿票。','坐下。'],'同伴說了拿票和坐下，但漏掉中間的 find your seat。']
    ]
  });

  add({
    id: 'a2-make-do-common-tasks', level: 'A2', module: 'collocation', cat: 2, title: '用 make 和 do 搭配日常活動',
    objective: '在熟悉句子中用 make a sandwich、make a list、do homework 和 do the washing-up 表達日常活動。',
    notes: 'make 可與製作或產出的東西搭配，如 make a sandwich 和 make a list。do 可與作業或家務搭配，如 do homework 和 do the washing-up。搭配多半是固定用法，例如 make a mistake；學新活動詞時一起記最自然的動詞。',
    example: 'I’ll make a sandwich first. Then I’m going to do my homework.',
    speaking: ['向同伴說出今天要製作或準備的東西，以及一件要做的家務或作業。', '至少正確用一次 make', '至少正確用一次 do'],
    writing: ['寫兩句英文說明先列購物清單，再洗碗。', 'First, I’ll make a shopping list. After that, I’ll do the washing-up.', 'make a list 和 do the washing-up 搭配正確', '使用連接語標出先後'],
    questions: [
      ['plan','listening','辨認對話中先處理的活動','說話者在寫作業前會先做甚麼？','I’m going to make a sandwich, then do my homework. I’ll do the washing-up after dinner.','做三明治。',['做三明治。','晚餐後洗碗。','先寫購物清單。'],'make a sandwich 出現在 then do my homework 之前，是較早的活動。'],
      ['match','reading','為常見作業選擇自然搭配','哪句自然表達「我需要做功課」？','','I need to do my homework.',['I need to do my homework.','I need to make my homework.','I need to build my homework.'],'一般指完成自己被分派的作業時，用 do homework。'],
      ['production','writing','為產出清單補上動詞','填入 make 或 do。','Before we go shopping, let’s ___ a list.','make',[],'make a list 表示編製一張清單。'],
      ['lexical','reading','辨認 make a mistake 的固定意思','I made a mistake in the address 表示甚麼？','','我把地址弄錯了。',['我把地址弄錯了。','我記下了一個地址。','我把地址從清單中刪除。'],'make a mistake 是犯錯，in the address 說明錯誤發生在哪裡。'],
      ['repair','reading','辨認只需修正一個搭配的寫法','原句 I made tea and made the washing-up。哪個修訂正確保留泡茶和洗碗？','','I made tea and did the washing-up.',['I made tea and did the washing-up.','I did tea and made the washing-up.','I did tea and did the washing-up.'],'泡茶用 make tea，洗碗用 do the washing-up。過去式分別為 made 和 did。']
    ]
  });

  add({
    id: 'b2-disagree-and-build', level: 'B2', module: 'speaking', cat: 1, title: '在討論中提出異議並延續對話',
    objective: '先指出同意的範圍，再提出具體保留及下一步，讓對方有機會回應。',
    notes: 'I agree that … 可以認同對方的一部分。My concern is … 引出保留，最好指出具體影響。Could we …? 邀請其他人考慮替代方案。若資料不足，也可先問查核問題再形成結論。',
    example: 'I agree that the later start would help commuters. My concern is that it would leave less time for questions. Could we shorten the introductions instead?',
    speaking: ['向同伴回應延後會議的提議。認同通勤方便的好處，指出問答時間縮短，再提一個替代做法。', '明說共同點', '給出具體顧慮和可商量的做法'],
    writing: ['寫兩句會議回覆：你認同新工具能節省時間，但擔憂同事不熟悉，因此建議先小規模試行。', 'I agree that the tool could save time, but some staff may need training. Could we start with a small trial?', '保留對方的優點', '將試行建議連到顧慮'],
    questions: [
      ['alternative','listening','聽取異議後實際提出的替代方案','發言者建議怎麼調整？','I see why a later start would help. My concern is that we’d lose time for questions. Could we keep the start time and shorten the introductions?','保留原開始時間並縮短開場介紹。',['延後開始並取消問答。','保留原開始時間並縮短開場介紹。','直接取消會議。'],'Could we 後的內容是保留時間並縮短開場，前句說明這樣做是為保留問答。'],
      ['shared','reading','辨認異議中已支持的觀點','下列哪一點是回覆者接受的？','I agree that the entrance is hard to find. My concern is whether larger signs alone will help first-time visitors.','入口難找。',['入口難找。','大標誌必定足夠。','初次來訪者需要改期。'],'I agree that 後面是共同點。對大標誌是否足夠仍有保留。'],
      ['invite','writing','補上讓對方能考慮替代方案的情態動詞','填入 Could 或 Must，使建議可討論而非宣告義務。','___ we test the new timetable for one week first?','could',[],'Could we …? 詢問方案可否採用。Must we …? 則問是否有必要或義務。'],
      ['clarification','reading','在反對前選擇需要的查核問題','對方預測新路線一定更快，但沒有提供時段。哪句最能推進討論？','','What time of day were the journey times measured?',['What time of day were the journey times measured?','Nobody should believe your journey times.','I agree that every journey will be shorter.'],'第一句索取影響比較結果的必要條件，尚不對未知情況下結論。'],
      ['constructive','reading','選擇兼具顧慮與補救的回應','大家想發一封更詳盡的郵件，你擔心太長。哪句最適合繼續討論？','','I agree we need more detail. Could we put the summary first and link to the full guidance?',['I agree we need more detail. Could we put the summary first and link to the full guidance?','The email is terrible and there’s nothing to discuss.','I agree; let’s add every detail to the first paragraph.'],'第一句接受詳盡的需求，讓重要摘要先出現，並提出可調整的方案。']
    ]
  });

  add({
    id: 'c2-red-herring-relevance', level: 'C2', module: 'idiom', cat: 1, title: '辨認 red herring 對議題相關性的批評',
    objective: '區分轉移注意的 red herring、真正的反證和仍待查明的線索，並按語域重述。',
    notes: 'a red herring 指看似相關卻把注意力引離真正爭點的說法或線索。這可以是刻意安排，也可以是無意造成。正式寫作可描述該事實為何和待判定的命題無關，不必先假定對方有欺騙意圖。',
    example: 'The colour of the sign is a red herring. The question is whether drivers could see it at night.',
    speaking: ['模擬討論網站容易找不到聯絡方式時，有人轉談網站配色。禮貌把討論拉回聯絡入口是否找得到。', '點出待解的原問題', '說明配色何以未回答原問題，不推測對方動機'],
    writing: ['把 The office location is a red herring 改為中性報告句，說明爭點是客服電話是否在營業時間有人接聽。', 'The office location does not determine whether support calls are answered during opening hours.', '清楚寫出爭點', '避免對提出者作動機判斷'],
    questions: [
      ['issue','listening','辨認哪個理由被視為把注意力帶離爭點','在發言者看來，甚麼是 red herring？','The colour of the bus ticket is a red herring. We need to know whether passengers were charged the right fare.','票面顏色。',['乘客被收的票價。','票面顏色。','票價是否正確的爭點。'],'發言者明指票面顏色為無關線索，真正議題是收費是否正確。'],
      ['counter','reading','分辨轉移議題與真正相關的反證','要查核「圖書館週五有開門」，哪項資料是相關反證？','','週五整天關閉的正式維修告示。',['週五整天關閉的正式維修告示。','館外招牌顏色改了。','圖書館的廚房有新桌子。'],'維修告示直接否定週五開門，並沒有轉移討論。'],
      ['idiom','writing','補上慣用語的固定名詞','選擇 herring 或 trout，表示看似相關的干擾資訊。','The new logo is a red ___. The issue is whether the bookings went through.','herring',[],'a red herring 是固定慣用語，指將人引離真正議題的線索。'],
      ['motive','reading','區分議題相關性與主觀意圖','把對話中的一項理由叫做 red herring，能單憑此用語推知提出者故意欺騙嗎？','','不能。說法批評的是理由轉移焦點。',['能。此慣用語一律指有計畫的騙局。','不能。說法批評的是理由轉移焦點。','能。此慣用語判定了提出者有法律責任。'],'red herring 著重爭點被轉移，本身沒有證明意圖或法律責任。'],
      ['neutral','reading','選擇能用於正式紀錄的中性改寫','報告要改寫 The supplier’s age is a red herring。爭點是供應商有無按期交貨。','','The supplier’s age does not show whether the delivery was on time.',['The supplier’s age does not show whether the delivery was on time.','The supplier lied about the delivery date.','The supplier must have missed the deadline because of their age.'],'第一句明確說明資料與爭點之間缺乏關聯，沒有加入未獲支持的指控。']
    ]
  });

  add({
    id: 'a1-get-someones-attention', level: 'A1', module: 'register', cat: 1, title: '禮貌地請陌生人注意',
    objective: '在問路和通行的簡單情境中使用 Excuse me，並分辨 Sorry 和 Thank you 的用途。',
    notes: '需要請陌生人注意、想從旁邊經過或準備問路時，可以先說 Excuse me。碰撞或造成不便後，可說 Sorry。得到對方的幫助後，用 Thank you 回應。',
    example: 'Excuse me, where is the station? Thank you for your help.',
    speaking: ['在車站向陌生人問一號月台的位置。先引起注意，得到回應後向對方道謝。', '以 Excuse me 開始', '用短問句問月台位置'],
    writing: ['寫兩行對話：你先請人讓你過去，再在通過後道謝。', 'Excuse me, can I get past?\nThank you.', '包括通行請求', '第二句為道謝'],
    questions: [
      ['request','listening','從引起注意後的問句辨認請求','說話者想問甚麼？','Excuse me, where is platform two, please?','二號月台在哪裡。',['二號月台在哪裡。','火車票多少錢。','車站幾點關門。'],'Excuse me 先引起注意，where is platform two 才是要問的問題。'],
      ['passage','reading','在需要經過的情境選擇合適開頭','有人站在走道上，你想請對方讓你過去。怎麼說？','','Excuse me, can I get past?',['Excuse me, can I get past?','Congratulations on the aisle.','Good night, everyone.'],'Excuse me 可禮貌引起注意，can I get past? 直接提出通行需求。'],
      ['thanks','writing','完成接受指路後的道謝','填入一個英文單詞。','You’ve been very helpful. ___ you.','thank',[],'Thank you 是收到幫助後的道謝用語。'],
      ['repair','reading','分辨不小心碰到人後的道歉','你已不小心踩到對方的腳。哪句最直接承認這個失誤？','','Sorry, I didn’t see your foot.',['Sorry, I didn’t see your foot.','Thank you for the map.','Excuse me, where is the bank?'],'Sorry 加上說明可向被踩到的人道歉。另兩句分別是道謝及問路。'],
      ['function','reading','辨認開頭和後續問句的不同作用','Excuse me, is this seat free? 裡的 Excuse me 是在做甚麼？','','有禮地請對方注意。',['有禮地請對方注意。','確認座位已付費。','說自己準備離開。'],'開頭先請對方注意，座位是否有人使用由後面的問句提出。']
    ]
  });

  add({
    id: 'a2-relay-meal-options', level: 'A2', module: 'mediation', cat: 1, title: '把菜單選項轉告同行者',
    objective: '按同行者已說明的偏好，從簡短菜單選出合適的選項並轉達價格或所含項目。',
    notes: '先找出對方需要的類別，例如 a hot meal、no meat 或 under ten pounds。從菜單找對應項目，再轉達價格或是否含飲料。菜單沒有寫清楚的內容可直接問店員。',
    example: 'You wanted a hot meal without meat. There’s tomato soup with bread for six pounds.',
    speaking: ['同伴想點不含肉的熱食。向同伴介紹菜單的番茄湯和麵包，並告知價格。', '保留對方的兩項需求', '用簡短英文說出餐點與價格'],
    writing: ['依菜單轉告同伴：蔬菜三明治五英鎊，套餐七英鎊並含一杯茶。', 'The vegetable sandwich is five pounds. The seven-pound set includes a cup of tea.', '分清單點和套餐', '沒有把茶誤算入單點'],
    questions: [
      ['requirements','listening','同時依飲食與溫度偏好篩選餐點','朋友想吃不含肉的熱食，哪個選項符合廣播？','We have hot chicken soup, hot meat-free vegetable soup and a cold cheese sandwich.','熱蔬菜湯。',['熱雞湯。','熱蔬菜湯。','冷起司三明治。'],'錄音明說蔬菜湯是 hot 和 meat-free，雞湯不符，三明治是冷的。'],
      ['price','reading','依預算轉告同類選項','朋友只帶了六英鎊，想點一份三明治。應推薦哪一款？','Cheese sandwich £4. Tuna sandwich £7. Soup £5.','起司三明治。',['起司三明治。','鮪魚三明治。','湯。'],'起司三明治未超過預算。鮪魚三明治太貴，湯並非三明治。'],
      ['included','writing','填入說明套餐已含飲料的動詞','填入 includes 或 costs。','The lunch set ___ a drink as well as a sandwich.','includes',[],'includes 表示套餐包含飲料及三明治。costs 用於價格。'],
      ['clarify','reading','向店員確認菜單沒有列出的細節','菜單只寫 Vegetable soup，朋友詢問有沒有附麵包。哪句可向店員確認？','','Does the soup come with bread?',['Does the soup come with bread?','Does the bread come with soup every Monday?','Could you bring two glasses of water?'],'come with 可詢問某項餐點有沒有包含配餐；不要從菜名自行推定有麵包。'],
      ['limit','reading','在轉述中保留優惠的適用時段','朋友想星期六中午買這組套餐。怎麼提醒？','Lunch set: £7, Monday to Friday only.','七英鎊的午餐套餐只在週一至週五提供。',['七英鎊的午餐套餐只在週一至週五提供。','星期六中午可訂相同套餐。','套餐僅在星期六適用。'],'only 限定星期一到星期五，因此星期六不能依這則菜單預期該套餐。']
    ]
  });

  add({
    id: 'b1-issue-word-senses', level: 'B1', module: 'vocabulary', cat: 0, title: '由語境區分 issue 的常見意思',
    objective: '從搭配和詞性區分 issue 作問題、刊物一期或正式發出某物的用法。',
    notes: 'a technical issue 指技術問題。the latest issue of a magazine 指刊物的最新一期。issue a ticket、issue a notice 等句中，issue 是動詞，表示正式發出。注意 issue 前有沒有 a、the，以及後面接的內容。',
    example: 'The latest issue explains the payment issue. The office will issue new cards next week.',
    speaking: ['告訴同伴讀卡機有問題，辦公室下週會發新卡。用 issue 作一次名詞及一次動詞。', '分辨問題與發出卡片', '名詞及動詞放在自然的句型中'],
    writing: ['寫兩句：今年六月號的刊物討論一個交通問題。', 'The June issue is out now. It deals with a transport issue in the city centre.', '以 June issue 指一期刊物', '以 a transport issue 指問題'],
    questions: [
      ['action','listening','依動詞受詞辨認正式發出的物品','辦公室下午會發甚麼？','There was an issue with yesterday’s passes. The office will issue new passes this afternoon.','新的通行證。',['新的通行證。','一份刊物。','昨天的問題本身。'],'第二個 issue 放在 will 後是動詞，new passes 是會發出的物品。'],
      ['noun','reading','利用刊物及日期線索辨認一期刊物','句中的 issue 指甚麼？','The September issue of the magazine is on my desk.','九月號刊物。',['九月號刊物。','九月份的一個技術問題。','某公司發許可證的行動。'],'September issue of the magazine 指這本刊物的九月號。'],
      ['syntax','writing','用動詞原形完成正式發出的句子','用 issue 或 issues 填空。','The visitor centre will ___ a receipt for your payment.','issue',[],'will 後接原形。issue a receipt 就是發出收據。'],
      ['repair','reading','從搭配判斷回覆應處理的是哪種意思','客服說 There’s an issue with your payment。哪個回覆合適？','','What’s wrong with the payment?',['What’s wrong with the payment?','Is the next issue on sale now?','What colour is the magazine cover?'],'an issue with your payment 是付款出現問題，與刊物的期別無關。'],
      ['double','reading','在同一句中依位置分辨兩個同形詞','兩個 issue 各指甚麼？','If there’s another issue, we’ll issue a replacement card.','先指問題，後指發出。',['先指刊物，後指問題。','先指問題，後指發出。','兩者都指發出。'],'another issue 用作名詞；will issue 後面接 a replacement card，表示會發出替換卡。']
    ]
  });

  add({
    id: 'c1-single-out-a-factor', level: 'C1', module: 'phrasal', cat: 1, title: '用 single out 說明被特別指出的人或因素',
    objective: '判斷 single out for praise、single out for criticism、single out as a factor 的選取及評價關係。',
    notes: 'single out 表示在一組人或項目中特別指出一個。for 後可說明表揚、批評或關注方向，as 後指出給予的角色或地位。片語本身不必然有負面意味；受詞為代詞時說 single it out。',
    example: 'The review singled out staff training as one reason for the improvement. It did not identify training as the only cause.',
    speaking: ['評論三組提案時選出其中一組的可取之處，也說清這並不否定其他組的貢獻。', '使用 single out for praise 或 single out as', '保留整體評價中的範圍'],
    writing: ['寫兩句評估：報告特別指出排班設計是延遲因素之一，尚未確認它是主要因素。', 'The report singled out the schedule design as one factor in the delay. It did not establish that this was the main factor.', '正確搭配 as', '區分被選作因素和主要原因'],
    questions: [
      ['evaluation','listening','從評估語句分辨被指出者及評價方向','哪一組受到特別表揚？','All three teams contributed, but I’d single out the volunteers for praise. They kept the information desk open all day.','志工。',['資訊櫃檯的所有訪客。','志工。','三組都被特別批評。'],'single out the volunteers for praise 明確標示對象及正面評價。'],
      ['tone','reading','判斷片語本身是否固定具有批評語氣','哪句把角色選出來且帶有正面評價？','','The panel singled out Noor for praise.',['The panel singled out Noor for praise.','The panel singled out the delay for criticism.','The panel singled out the price as an obstacle.'],'for praise 明確正面。single out 可出現在正面或負面語境。'],
      ['position','writing','在人稱代詞後完成可分離片語動詞','填入 out 或 up。','The editor had several examples, but chose to single it ___.','out',[],'single it out 表示從多項例子中特別指出這一項。代詞位於動詞和 out 之間。'],
      ['scope','reading','分辨被指出的因素與唯一成因','可由原句安全得出哪個結論？','The panel singled out poor lighting as one factor in the accidents.','光線不足是被特別指出的因素之一。',['光線不足是被特別指出的因素之一。','光線不足是唯一成因。','評審排除了光線不足。'],'as one factor 明說為多個因素之一，沒有給出唯一原因或最主要原因。'],
      ['selection','reading','將分析對象與個人指責分開','原句說 The report singled out the approval process for scrutiny。哪個摘要精確？','','報告選擇特別審視核准流程。',['報告選擇特別審視核准流程。','報告已確定某位承辦人舞弊。','報告排除了核准流程。'],'for scrutiny 表示特別檢視，沒有預先判定流程或個人有錯。']
    ]
  });

  add({
    id: 'a1-form-regular-plurals', level: 'A1', module: 'formation', cat: 4, title: '為常見物品寫出規則複數',
    objective: '在購物或清點物品時，用 -s、-es、-ies 把常見單數名詞寫成規則複數。',
    notes: '多數名詞加 -s，例如 bag → bags。box、dish 這類字通常加 -es。輔音字母加 y 結尾時，通常把 y 改為 -ies，例如 baby → babies；toy 的 y 前是元音字母，因此只加 -s。',
    example: 'There are two bags, three boxes, four toys and five babies in the pictures.',
    speaking: ['數出兩個盒子和三個玩具，用英文告訴同伴數量。', 'box 說成 boxes', 'toy 說成 toys'],
    writing: ['將清單的 one bag, one box, one toy 分別改成兩個。', 'Two bags, two boxes, two toys.', '正確拼寫三個複數', '保留物品名稱和指定數量'],
    questions: [
      ['inventory','listening','將正確的數量和複數物品配對','桌上有幾個盒子？','There are three boxes and two bags on the table.','三個。',['一個。','兩個。','三個。'],'three boxes 交代盒子的數量。two bags 指另一類物品。'],
      ['suffix','writing','為以 x 結尾的詞寫出複數拼法','寫出 box 的複數。','One box, two ___.','boxes',[],'box 末尾是 x，規則複數加 -es。'],
      ['y-contrast','reading','區分輔音加 y 與元音加 y 的拼法','哪一組複數都拼對了？','','babies, toys',['babies, toys','babys, toies','babyes, toyes'],'baby 的 y 前是輔音 b，變成 -ies。toy 的 y 前是元音 o，只加 -s。'],
      ['singular','reading','將複數還原為單數物品名稱','dishes 的單數形式是甚麼？','','dish',['dish','dishe','dishs'],'dishes 是由 dish 加 -es 形成，去掉 -es 就是原單數。'],
      ['use','reading','依清單挑選適合多個常見物品的寫法','購物清單要寫三塊蛋糕，哪一組正確？','','three cakes',['three cakes','three cake','three cakees'],'cake 以不發音的 e 結尾，拼複數時加 -s，寫作 cakes。']
    ]
  });

  add({
    id: 'a2-but-because-links', level: 'A2', module: 'discourse', cat: 1, title: '用 but 和 because 連接對比與原因',
    objective: '根據兩項資訊的關係，判斷應用 but 表示對比，或用 because 說明原因。',
    notes: 'but 一般連接有對比的資訊，例如 The room is small, but it’s bright。because 引出原因，例如 I walked because there was no bus。讀句子時先問第二部分是在說明原因，還是在補充出乎預期的事。',
    example: 'I wanted to take the bus, but it wasn’t running. I walked because I needed to get to school.',
    speaking: ['告訴同伴你想外出但下雨了，並用 because 說明你後來留在家裡的原因。', '用 but 連接想法與對比情況', 'because 後接原因'],
    writing: ['寫兩句：咖啡店雖小但很亮，你常去是因為離學校很近。', 'The café is small, but it’s bright. I often go there because it’s close to school.', '用 but 表達對比', '用 because 表達原因'],
    questions: [
      ['cause','listening','在連續資訊中找出真實原因','發言者為甚麼步行？','I wanted to catch the bus, but it wasn’t running. I walked because I still needed to get to school.','他仍然需要到學校。',['他仍然需要到學校。','他搭到一班公車。','他已抵達學校。'],'第二句的 because 部分直接解釋為甚麼選擇走路。'],
      ['contrast','writing','為出乎預期的第二項事實選連接詞','填入 but 或 because。','The bag is small, ___ it holds all my books.','but',[],'容量足夠和外觀看起來小形成對比，適合用 but。'],
      ['same-facts','reading','將同一組事實按原因關係重新組合','已知店關門，因此我們回家。哪句正確？','','We went home because the shop was closed.',['We went home because the shop was closed.','The shop was closed because we went home.','The shop was open, but we went home.'],'原情境是關門導致回家，because 後應交代關門這一原因。'],
      ['question','reading','從對話挑出回答 why 的一段','哪一句直接回答 Why are you taking an umbrella?','','Because it’s raining.',['Because it’s raining.','But my umbrella is blue.','It’s in the hall.'],'Why 詢問原因，可以直接用 Because it’s raining 回應。'],
      ['interpret','reading','理解對比不否定第一部分的事實','從句中可知甚麼？','The train was late, but I got to class on time.','火車遲到，但說話者仍準時上課。',['火車準時，說話者卻遲到。','火車遲到，但說話者仍準時上課。','只知道火車時間，不知道有沒有準時上課。'],'but 保留兩項事實，後半的 on time 表示上課並未遲到。']
    ]
  });

  add({
    id: 'b1-under-the-weather', level: 'B1', module: 'idiom', cat: 1, title: '理解 under the weather 與日常身體不適',
    objective: '從對話理解 under the weather 通常指身體不太舒服，並按受眾換成清楚的說法。',
    notes: 'feel under the weather 是較口語的說法，通常表示身體不舒服。它不指出病因或診斷，也不表示實際的氣象情形。需要正式或清楚時可改用 feel unwell。',
    example: 'I’m feeling a bit under the weather, so I’ll stay home today.',
    speaking: ['以英文告訴朋友你今天有點不舒服，無法出席，並說明會再聯絡。', '自然使用 under the weather', '補上取消或改期資訊'],
    writing: ['Sam 說今天要請假，並傳短訊 I’m under the weather。改寫成清楚的班級通知，不添加病名。', 'Sam is feeling unwell and won’t be in class today.', '保留身體不適的含義', '沒有編造診斷'],
    questions: [
      ['meaning','listening','由說話者改變活動的原因辨認慣用義','為甚麼發言者不參加散步？','I’m feeling a bit under the weather today, so I’ll stay home instead of joining the walk.','他身體不太舒服。',['他身體不太舒服。','天氣預報說會暴雨。','他忘記散步地點。'],'feeling under the weather 指身體不適，而不是正在描述戶外天氣。'],
      ['register','reading','選擇同樣意思的較直接說法','主管問員工為甚麼請假。哪句忠實改寫 I’m under the weather？','','I’m feeling unwell.',['I’m feeling unwell.','I’m waiting for better weather.','I’m definitely suffering from the flu.'],'feeling unwell 交代不適但不加上病名。原短語沒有說是流感。'],
      ['form','writing','完成慣用語固定措辭','用 weather 或 climate 填空。','I feel a little under the ___.','weather',[],'under the weather 是固定說法。climate 不可在這個慣用語中代替 weather。'],
      ['response','reading','辨認恰當的日常回應','同伴說 I’m feeling under the weather。怎樣接話合適？','','Sorry to hear that. I hope you feel better soon.',['Sorry to hear that. I hope you feel better soon.','Then we should check tomorrow’s rain forecast together.','Congratulations on feeling better.'],'第一句回應對方身體不適且尚未好轉的情況。'],
      ['extent','reading','由語句判斷可知狀況及資訊不確定處','Jo 說 I was under the weather yesterday。可以安全推斷甚麼？','','Jo 昨天身體不適，原因未明。',['Jo 昨天身體不適，原因未明。','Jo 昨天已確診流感。','Jo 昨天外出淋雨。'],'慣用語只交代身體不舒服，不提供可確認的成因。']
    ]
  });

  add({
    id: 'c2-water-down-a-proposal', level: 'C2', module: 'phrasal', cat: 1, title: '辨認 water down 描述的內容弱化',
    objective: '比對兩版文件，判斷 water down 所指的約束或批評力度下降，並作不推測動機的重述。',
    notes: 'water down 有字面上的加水稀釋，也可指削弱文件、要求、保護措施或批評的力度。形容規範時常含評價意味。正式摘要要指出具體變化，例如由必須改為鼓勵，避免僅憑片語推定作者動機。',
    example: 'The original draft required monthly reports. The revised draft merely encourages them, so campaigners say the requirement has been watered down.',
    speaking: ['比較兩版工作守則：原版要求每月公開資料，新版只建議每年公開。向同伴說明削弱了兩項甚麼要求。', '指出時程與強制程度的變化', '將觀察與動機分開'],
    writing: ['把 The committee watered down the rule 改寫為中性英文：原版強制在五天內回覆，新版鼓勵迅速回覆但不指定期限。', 'The first draft required a reply within five days. The revised draft encourages a prompt reply without specifying a deadline.', '保留版本差異', '用可核對的措辭指出弱化之處'],
    questions: [
      ['evidence','listening','聽辨政府或組織文本中義務的變化','為甚麼發言者說提案被 watered down？','The first draft required monthly updates. The final version just encourages updates and gives no timetable. The proposal has been watered down.','每月更新的義務改為不附時程的鼓勵。',['每月更新的義務改為不附時程的鼓勵。','原來沒有時程，最終版新增每月要求。','兩版都強制每月更新。'],'required monthly updates 與 encourages updates and gives no timetable 形成義務與時程的雙重弱化。'],
      ['literal','reading','區分字面稀釋與抽象要求弱化','哪句使用 water down 的字面意思？','','Water down the juice before you serve it.',['Water down the juice before you serve it.','The revision waters down the disclosure requirements.','The final statement watered down the criticism.'],'只在果汁句中表示實際加水稀釋；另兩句的對象都是抽象內容。'],
      ['pronoun','writing','在代詞後補出可分離片語動詞的部分','填入 down 或 in，表達被改寫的警告變得不那麼強。','The warning was explicit, but the editors watered it ___.','down',[],'water it down 表示削弱警告，普通受詞代詞 it 放在 water 和 down 中間。'],
      ['no-effect','reading','找出改變文句但未削弱義務的個案','哪一項修訂本身不足以稱為 watering down？','','將條款中的定義移到附錄，但義務、期限及適用對象均維持。',['把 must 改成 may。','移除固定申訴期限的保障。','將條款中的定義移到附錄，但義務、期限及適用對象均維持。'],'改變文字位置未必降低義務力度。另兩項會使原來的要求或保障減弱。'],
      ['neutral','reading','以精確中性措辭重述負面評價','作者說 The safeguards were watered down，已知其中一項為檢查由每季改為每年。哪句最精確？','','The revision reduced the required frequency of checks from quarterly to annual.',['The revision reduced the required frequency of checks from quarterly to annual.','The reviewers deliberately harmed the users.','The revision abolished all checks.'],'第一句指出具體弱化的頻率。資料不支持傷害意圖或完全取消檢查。']
    ]
  });

  add({
    id: 'a1-a-piece-of-cake', level: 'A1', module: 'idiom', cat: 1, title: '理解 a piece of cake 的生活用法',
    objective: '在熟悉的短對話中，依情境分辨 a piece of cake 指蛋糕或「很容易」。',
    notes: 'I’d like a piece of cake 是想要一塊蛋糕。若說 The quiz was a piece of cake，則是口語說法，表示測驗很容易。先找句子是在談食物還是做一件事。',
    example: 'A: Was the puzzle hard? B: No, it was a piece of cake.',
    speaking: ['先扮演顧客點一塊蛋糕，再向朋友說剛做完的拼圖很容易。', '讓兩個情境的意思清楚', '在談任務時用簡單句'],
    writing: ['寫兩句英文，第一句約朋友吃一塊蛋糕，第二句說作業很容易。', 'Would you like a piece of cake? The homework was a piece of cake.', '第一句提供食物語境', '第二句提供任務語境'],
    questions: [
      ['figurative','listening','由問題和回答判斷慣用意思','說話者覺得拼圖怎樣？','Was the puzzle hard? No, it was a piece of cake. I finished it in two minutes.','很容易。',['很容易。','很難。','是巧克力口味。'],'前問是拼圖難度，兩分鐘完成亦支持 a piece of cake 的「很容易」意思。'],
      ['literal','reading','找出實際點食物的句子','哪句的 a piece of cake 指實際的一塊蛋糕？','','Could I have a piece of cake and some tea?',['Could I have a piece of cake and some tea?','The race was a piece of cake.','The quiz was a piece of cake.'],'第一句同時點蛋糕與茶。另兩個句子的主語是活動或測驗。'],
      ['fixed','writing','完成表示事情容易的固定說法','用 cake 或 class 填空。','The puzzle was a piece of ___.','cake',[],'a piece of cake 是固定說法，在此表示拼圖很容易。'],
      ['plain','reading','改用簡單形容詞保留原本評價','哪句的意思最接近 The quiz was a piece of cake？','','The quiz was very easy.',['The quiz was very easy.','The quiz was too long.','The quiz asked about food.'],'當主語是 the quiz 時，a piece of cake 描述難度。'],
      ['follow','reading','依既定情境選出自然的追問','你問作業難不難，朋友說 It was a piece of cake。接著哪句合適？','','Did you finish it quickly?',['Did you finish it quickly?','What flavour was it?','Did you eat it with a fork?'],'原對話在談作業，詢問完成速度能接續難度的話題。']
    ]
  });

  add({
    id: 'a2-keep-an-eye-on', level: 'A2', module: 'idiom', cat: 1, title: '聽懂請人暫時幫忙留意',
    objective: '在日常對話中理解 keep an eye on 指照看或留意某人、某物或叫號。',
    notes: 'keep an eye on my bag 表示請人幫忙留意包包。keep an eye on the screen 表示留意螢幕上可能出現的變化。若接受請求，可重述會留意的對象及時間。此說法沒有要求盯著一件物品一直不移開目光。',
    example: 'Could you keep an eye on my bag while I get the tickets?',
    speaking: ['你要去拿票，問同伴能否幫你留意椅子上的背包。對方答覆後道謝。', '說出要留意的對象', '說明只需幫忙到何時'],
    writing: ['寫短訊請同伴留意車站顯示板，如果月台更改就告訴你。', 'Could you keep an eye on the screen and tell me if the platform changes?', '交代顯示板', '說出要告知的條件'],
    questions: [
      ['object','listening','分辨暫時留意的物品與另一個動作','說話者要同伴幫忙照看甚麼？','Could you keep an eye on my bag while I buy a coffee? I’ll be back in a minute.','包包。',['咖啡。','包包。','買咖啡的人。'],'my bag 是 keep an eye on 的受詞。buy a coffee 是說話者接下來要做的事。'],
      ['plain','reading','把慣用語轉成簡單動詞','哪句和 Please keep an eye on the children 意思接近？','','Please watch the children.',['Please watch the children.','Please move the children to another class.','Please ask the children to close their eyes.'],'此處指請人暫時照看孩子。'],
      ['form','writing','填上慣用語的固定介詞','填入 on 或 at。','Could you keep an eye ___ my bike for a minute?','on',[],'固定結構是 keep an eye on 加上要留意的對象。'],
      ['update','reading','依指示在變化時採取後續行動','若螢幕改顯示五號月台，依短訊應該做甚麼？','Keep an eye on the screen. Tell me if a different platform appears.','告訴對方月台已更改。',['告訴對方月台已更改。','把顯示板關掉。','等列車開走再告知。'],'第二句明確要求出現不同月台時就告知。'],
      ['limited','reading','辨認接受請求後合理的回應','朋友問 Can you keep an eye on my coat while I pay? 哪句是同意？','','Sure, I’ll watch it while you pay.',['Sure, I’ll watch it while you pay.','No, I won’t be here.','Yes, I’ll take it home now.'],'第一句同意在對方付款期間照看外套，並沒有改變物品地點。']
    ]
  });

  add({
    id: 'b1-since-for-durations', level: 'B1', module: 'preposition', cat: 3, title: '用 since 與 for 說明持續時間',
    objective: '依開始點或經過長度選擇 since 或 for，並從上下文判斷目前是否仍持續。',
    notes: 'since Monday 指從週一開始。for three days 指一段三天的時間。與現在完成式合用時，常說明狀態延續至今。for 也可和簡單過去式一起描述已結束的時間，因此不要只靠 for 判斷目前狀態。',
    example: 'I’ve lived here since March. I lived in a different city for three years before that.',
    speaking: ['用 since 告知同伴你從何時開始某項活動，再用 for 說明已經做了多久。', 'since 後是可辨認的開始點', 'for 後是時間長度'],
    writing: ['寫兩句說明你從星期一開始住在旅館，並已在這裡住了三天。', 'I’ve stayed at the hotel since Monday. I’ve been here for three days.', 'since 與 for 的時間資訊不互換', '現在完成式表示目前仍在'],
    questions: [
      ['onset','listening','從對話擷取目前狀態的開始點','發言者從何時開始使用新辦公室？','I’ve worked in the new office since June. Before that, I worked from home for two years.','六月。',['六月。','兩年前。','現在才第一次到。'],'since June 標示新辦公室的起點；for two years 指以前居家工作的長度。'],
      ['span','writing','選擇開始點對應的介詞','填入 since 或 for。','We’ve known each other ___ last winter.','since',[],'last winter 是開始時點。for 通常需要一段時間，例如 for six months。'],
      ['completed','reading','從語境區分仍持續與已結束的情況','這段話描述甚麼？','We lived in Porto for four months, then moved to Lisbon.','在 Porto 住了四個月，後來已搬離。',['在 Porto 住了四個月，後來已搬離。','目前仍住在 Porto。','四個月後才要搬去 Porto。'],'then moved 明說 Porto 的居住已結束，for four months 只交代長度。'],
      ['question','reading','從提問辨認回答應提供長度還是起始點','對方問 How long have you studied here? 哪個回答直接給一段長度？','','For six months.',['For six months.','In Room 4.','On Tuesdays.'],'six months 是長度，for 可直接回答 how long。房間與星期安排不是時長。'],
      ['equivalence','reading','比對起點和時間長度是否一致','今天星期四下午。哪一組說法指相同的連續時間？','','since Monday afternoon / for three days',['since Monday afternoon / for three days','since Tuesday afternoon / for four days','since Wednesday afternoon / for one week'],'從星期一下午到星期四下午經過三天。其他兩組的時間長度不相符。']
    ]
  });

  add({
    id: 'c1-plain-technical-language', level: 'C1', module: 'register', cat: 1, title: '將專業措辭改寫為清楚的對外說明',
    objective: '在對外說明中改用易懂詞彙及直接行動指引，同時保留條件、對象及時間。',
    notes: '可把 retain 改為 keep，把 prior to 改為 before，把 in the event that 改為 if。改寫時依讀者需要選資訊，不能因句子變短而改動禁止事項、截止時間或所需文件。真正必要的術語可保留並簡短說明。',
    example: 'Instead of “Retain proof of payment prior to submission,” write “Keep your proof of payment before you submit the form.”',
    speaking: ['向初次申請的訪客解釋：若未收到確認信，必須在星期五中午前聯絡櫃檯並提供申請編號。', '將條件講清楚', '提供截止時間和需要的資料'],
    writing: ['改寫為對外說明：Applications accompanied by an illegible copy of the permit will require resubmission。', 'If the copy of your permit is hard to read, you’ll need to send it again.', '保留模糊文件需補送的條件', '以直接人稱指出讀者的行動'],
    questions: [
      ['action','listening','從較正式的告知辨認可改寫的實際指引','通知要求哪一類申請人採取甚麼行動？','Applicants who have not received confirmation should retain their reference number and contact the office before noon on Friday.','未收到確認的人保留編號，並在週五中午前聯絡辦公室。',['所有人週五中午才能提出申請。','未收到確認的人保留編號，並在週五中午前聯絡辦公室。','已收到確認的人須刪除申請編號。'],'who have not received confirmation 限定對象，retain 和 contact 分別提供兩個動作。'],
      ['condition','reading','避免簡化掉原通知的適用條件','哪句改寫保留只有欠費時才聯絡的要求？','Contact the office in the event that any fee remains unpaid.','If you still owe a fee, contact the office.',['If you still owe a fee, contact the office.','Contact the office after paying all fees.','Everyone must contact the office right away.'],'If 以簡單連接詞保留原條件。另兩句擴大範圍或改成已繳清。'],
      ['choice','writing','以常用動詞替換專業詞彙並保留要求','選用 keep 或 collect，改寫 Retain your receipt for at least thirty days。','Please ___ your receipt for at least thirty days.','keep',[],'retain 此處指保留已取得的收據。collect 通常是去領取，無法保留同一動作。'],
      ['actor','reading','將被動的行政句型改為清楚的讀者指引','哪句保留期限且直接指出讀者要做的事？','All supporting documents must be submitted by Tuesday.','Send all supporting documents by Tuesday.',['Send all supporting documents by Tuesday.','Send supporting documents sometime after Tuesday.','We will send you the documents on Tuesday.'],'Send 明確告知讀者行動，by Tuesday 保留原期限。第二和第三項改變時間或責任方。'],
      ['term','reading','辨認應保留專有名稱並加短說明的情況','表單欄位正式標為 Reference ID。哪句最能幫初次使用者找到它？','','Enter your Reference ID, the number shown at the top of your confirmation email.',['Enter your Reference ID, the number shown at the top of your confirmation email.','Enter the thing from your message.','Use any number you can find in your inbox.'],'保留欄位原名有助定位，後面的說明提供到哪裡找。']
    ]
  });

  add({
    id: 'b1-agent-word-endings', level: 'B1', module: 'formation', cat: 0, title: '讀懂用 -er 和 -or 派生的角色名詞',
    objective: '由教學、翻譯或編輯等動作辨認執行者，並區分人物名稱和用途相似的工具名稱。',
    notes: 'teach 加 -er 形成 teacher，edit 加 -or 形成 editor。自然拼法通常要和整個詞一起記。-er 有時也指執行動作的工具，例如 a printer 可是印表機，須依情境判斷。',
    example: 'The translator works with the editor. The printer in the corridor is out of paper.',
    speaking: ['說明 workshop 的兩個角色：講師負責教學，翻譯員將內容譯成另一種語言。', '正確使用 teacher 或 instructor', '用 translator 指負責翻譯的人'],
    writing: ['寫兩句短訊：編輯會先看草稿，接著翻譯員會處理定稿。', 'The editor will read the draft first. The translator will work on the final version.', '兩個人名詞用正確拼法', '能辨認各自負責的工作'],
    questions: [
      ['role','listening','以角色名詞及後續活動判斷誰負責排版前校稿','誰負責檢查文字？','The translator has finished the English version. The editor will check the text before we print it.','編輯。',['翻譯員。','編輯。','印表機。'],'editor 與 check the text 配對。翻譯員的工作已完成。'],
      ['recognise','reading','由職責辨認常見人物名詞','哪一個字通常指將文件譯成另一種語言的人？','','translator',['translator','translation','translate'],'translator 是執行者，translation 指翻譯成果或過程，translate 是動詞。'],
      ['form','writing','用正確的角色名詞完成句子','從 edit 形成指人的名詞。','Our ___ checks the articles before publication.','editor',[],'edit 的相關人物名詞拼作 editor，詞尾用 -or。'],
      ['context','reading','按故障語境判斷名詞所指人物或工具','The printer is out of paper, so use the one upstairs 中的 printer 指甚麼？','','印表機。',['印表機。','繳交文章的作者。','校改文章的編輯。'],'out of paper 和 use the one upstairs 說明這裡是可操作的機器。'],
      ['usage','reading','將角色名詞與角色執行的工作配對','哪句正確指出 teacher 與 driver 的工作？','','A teacher teaches students, and a driver drives a vehicle.',['A teacher teaches students, and a driver drives a vehicle.','A teacher drives students, and a driver translates documents.','A teacher prints documents, and a driver edits them.'],'teacher 對應 teach，driver 對應 drive；第一項保留兩個角色的本義。']
    ]
  });

  add({
    id: 'b2-despite-in-spite-of', level: 'B2', module: 'preposition', cat: 3, title: '用 despite 和 in spite of 連接讓步資訊',
    objective: '區分介詞片語後的名詞、動名詞及 the fact that 結構，保留實際結果與不利條件。',
    notes: 'despite 和 in spite of 後面可以接名詞或 -ing 片語。若要接完整子句，可寫 despite the fact that …，也可改用連接詞 although。不寫 despite of。讓步結構承認不利背景，再報告仍然發生的結果。',
    example: 'Despite missing the first train, Ana arrived on time.',
    speaking: ['告訴同伴雖然遇到一個交通問題，你仍準時開會。分別使用 despite 和 although。', '不利條件及結果清楚', '兩種連接方式後面各接正確結構'],
    writing: ['把 Although it rained heavily, the match went ahead 改成以 despite 開頭的句子。', 'Despite the heavy rain, the match went ahead.', '將子句改為名詞片語', '保留賽事照常的結果'],
    questions: [
      ['outcome','listening','從讓步前景辨認仍發生的結果','雖然場地臨時更換，活動結果如何？','Despite the last-minute change of venue, the workshop started on time.','工作坊仍準時開始。',['工作坊取消。','工作坊仍準時開始。','工作坊延遲結束。'],'despite 後面是變更場地的不利背景。started on time 交代實際結果。'],
      ['complement','writing','補上固定介詞片語中的 of','填入 of 或 for。','In spite ___ losing the first set, she won the match.','of',[],'固定片語是 in spite of，後方可接 losing the first set。'],
      ['edit','reading','選擇直接接在 despite 後的完整名詞片語','哪個改寫正確保留原句的背景及結果？','Although the road was icy, the bus arrived safely.','Despite the icy road, the bus arrived safely.',['Despite the icy road, the bus arrived safely.','Despite of the icy road, the bus arrived safely.','Despite the road was icy, the bus arrived safely.'],'despite 可直接接名詞片語 the icy road。它不和 of 搭配，也不直接接完整子句。'],
      ['clause','reading','保留完整主語及動詞時選擇可用的結構','若要在 despite 後保留 he lacked experience，哪句合適？','','Despite the fact that he lacked experience, he completed the task.',['Despite he lacked experience, he completed the task.','Despite the fact that he lacked experience, he completed the task.','Despite of he lacked experience, he completed the task.'],'the fact that 引出子句，整體作 despite 的補語。'],
      ['logic','reading','分辨讓步和原因的語意關係','哪種重述最忠實？','Despite the strong wind, the ferry sailed.','船雖遇到強風，仍然開航。',['船因強風吹起才開航。','船因強風而取消。','船雖遇到強風，仍然開航。'],'despite 引入沒有阻止開航的不利背景。句中沒有說強風是開航原因。']
    ]
  });

  add({
    id: 'b2-listen-for-review-priorities', level: 'B2', module: 'listening', cat: 1, title: '聽出回饋中的必改事項與選改建議',
    objective: '在短回饋中分辨必要更正、可選改善和應保留的內容，整理修訂優先順序。',
    notes: 'The main thing to fix 和 must 指優先修訂。You might also 和 if there’s time 表示選擇性改善。Keep … as it is 要求保留。整理待辦時，先寫必改，再寫可選，避免把回饋中的所有資訊看成相同要求。',
    example: 'Keep the introduction as it is. The main thing to fix is the date on page two. If there’s time, add another example.',
    speaking: ['向同伴口頭回饋：保留結論、一定要修正第二張圖表的標示，有時間才補一個例子。', '用不同措辭標記必改和可選', '說清楚哪一項要保留'],
    writing: ['寫一則三項修訂摘要：先更正總額，表格格式照舊，時間允許才補上另一組資料。', 'Correct the total first. Keep the table format as it is. Add a second set of figures if there is time.', '三項意思沒有互換', '保留選改條件'],
    questions: [
      ['priority','listening','從多項建議找出第一優先事項','作者首先必須改掉哪一項？','Keep the introduction as it is. The main thing to fix is the delivery date on page two. You might also add a diagram if there’s time.','第二頁的送貨日期。',['開場段落。','第二頁的送貨日期。','新增一張示意圖。'],'main thing to fix 標記第一優先；插圖有 if there’s time，開場則保留。'],
      ['unchanged','reading','辨認不要求改寫的回饋','哪項內容應維持原樣？','Keep the title as it is. Replace the old contact details below it.','標題。',['標題。','舊聯絡資料。','標題與聯絡資料都需重寫。'],'keep the title as it is 要求保留標題。replace 則指向下方的聯絡資料。'],
      ['optional','writing','用條件詞保留選擇性','填入 if 或 because，使另加例子只在時間允許時執行。','Add another example ___ you have time.','if',[],'if 把增補例子變成依時間而定的動作。'],
      ['strength','reading','區分編輯偏好和出稿前的必要條件','哪個待辦必須先完成？','We prefer shorter headings, but the missing reference must be added before publication.','補上欠缺的參考資料。',['把所有標題改短。','補上欠缺的參考資料。','兩項都可留到發布後。'],'prefer 提出偏好；must … before publication 明確標示出版前的必要條件。'],
      ['summary','reading','重述優先、保留及可選三項資訊','哪個摘要沒有把可做項目升格為必做？','Leave the chart unchanged. Correct the figure in the text. You could add a footnote if useful.','保留圖表、修正文中數字；有幫助才加註腳。',['替換圖表、保留原數字、一定加註腳。','保留圖表、修正文中數字；有幫助才加註腳。','三項都只是可選。'],'圖表要保留，文字數字要修正。could 和 if useful 保留註腳的可選性。']
    ]
  });

  add({
    id: 'c1-address-word-senses', level: 'C1', module: 'vocabulary', cat: 0, title: '依論述情境辨認 address 的詞義',
    objective: '分辨 address an audience、address a concern 和 a postal address，並轉述行動實際達到的程度。',
    notes: 'address 作動詞可表示對某群人發言，也可表示處理或回應問題；作名詞可指地址或較正式的演說。address a concern 只表示已針對疑慮作回應或處理，不能單靠此字判定問題完全解決。',
    example: 'The director addressed the audience and addressed two concerns. After the address, she gave us the office’s new postal address.',
    speaking: ['向同伴概述一場發言：主任向志工發言，回應排班疑慮，仍需再找替班。', '區分聽眾和被回應的議題', '保留尚待解決的部份'],
    writing: ['以兩句英文寫出：發言人回應了保安疑慮，但還未決定改善方案。', 'The spokesperson addressed the security concern. No specific change has been agreed yet.', '用 address 加議題作受詞', '未誇大為已解決'],
    questions: [
      ['object','listening','從受詞和結果辨認動詞的用法','演說者如何處理延誤問題？','I’ll address the delays in my talk, but I can’t promise that the problem will be resolved this month.','會談及延誤，但不承諾本月解決。',['會談及延誤，但不承諾本月解決。','承諾本月內解決延誤。','會在本月改郵寄地址。'],'address the delays 指在發言中回應延誤問題，後句明確限制承諾。'],
      ['audience','reading','依受詞辨認向一群人發言的意思','The chair addressed the guests before dinner 表示甚麼？','','主席晚餐前向來賓發言。',['主席晚餐前向來賓發言。','主席填寫了每位來賓的地址。','主席晚餐前解決了場地問題。'],'guests 是受演說的一群人，而非需要處理的問題或郵寄地址。'],
      ['work','writing','填入進行正式回應的動詞原形','用 address 或 addressing 填空。','We will ___ your concerns at the next meeting.','address',[],'will 後接原形 address。your concerns 是會議中要回應的事項。'],
      ['noun','reading','從上下文辨認名詞指正式演說','句中的 address 指的是甚麼？','In her opening address, she thanked the volunteers.','開場致詞。',['開場致詞。','家庭住址。','電子郵件位址。'],'opening address 搭配 thanked the volunteers，表示正式開場發言。'],
      ['limits','reading','判斷摘要是否將回應議題誇大為解決','哪個摘要忠實保留問題尚未解決？','The panel addressed concerns about noise but left the operating hours unchanged.','委員會回應噪音疑慮，並維持營運時間。',['委員會已消除噪音。','委員會回應噪音疑慮，並維持營運時間。','委員會把地址改成較安靜的地點。'],'原文交代有回應及營運時間未變，沒有證明噪音已消失。']
    ]
  });

  add({
    id: 'b2-run-word-senses', level: 'B2', module: 'vocabulary', cat: 0, title: '依搭配辨認 run 的運作與管理義',
    objective: '辨別 run 作「管理活動」、「程式運行」、「公共交通行駛」和「持續一段時間」的不同用法。',
    notes: 'run a course 的主語負責開辦或管理。a program runs 表示程式正在運作。buses run every hour 描述班次運行。the exhibition runs until Friday 交代展期。可先查看主語是否可以移動，再查看受詞或時間片語。',
    example: 'Marin runs the exhibition. It runs until Friday, and a bus runs past the venue every hour.',
    speaking: ['向同伴介紹一項活動由誰管理、持續多久，並說明交通班次。試用三種 run 的意思。', '動詞受詞符合管理活動的用法', '用時間與頻率區分展期和班次'],
    writing: ['寫兩句英文，說明市政府負責營運服務，且接駁車每半小時一班。', 'The city runs the service. Shuttle buses run every thirty minutes.', '區分負責管理者與實際行駛的車輛', '時間頻率清楚'],
    questions: [
      ['auditory','listening','依主語區分交通班次和節目結束時間','接駁車多久一班？','The exhibition runs until Friday, and a shuttle bus runs every twenty minutes from the station.','每二十分鐘一班。',['到星期五才開始行駛。','每二十分鐘一班。','每天二十點才開車。'],'every twenty minutes 描述接駁車頻率；until Friday 描述展覽持續到何時。'],
      ['operate','reading','由有受詞的句型辨認營運管理者','誰負責開辦這項課程？','A local charity runs the course for new volunteers.','本地慈善機構。',['本地慈善機構。','課程的所有新志工。','前往教室的公車。'],'runs the course 的主語是 a local charity，受詞 course 是由它開辦的。'],
      ['form','writing','填入描述程式目前運作的進行式','選用 running 或 organising。','The program is still ___ in the background.','running',[],'a program is running 表示程式仍在執行，而不是在組織一項活動。'],
      ['duration','reading','將持續一段時間的意思換成中性動詞','哪句能保留 The workshop runs for three days 的意思？','','The workshop lasts three days.',['The workshop lasts three days.','The workshop takes place every third day.','Participants must run for three days.'],'run for 可交代持續多久，lasts three days 保留原句的三天長度。'],
      ['syntax','reading','分辨及物管理義與不及物運作義','哪句的 run 有一個由主語營運的直接受詞？','','The council runs the swimming pool.',['The council runs the swimming pool.','The last bus runs at eleven.','The program runs on this laptop.'],'第一句直接受詞是 the swimming pool。另兩句中的 at eleven 和 on this laptop 分別交代時間和設備。']
    ]
  });

  add({
    id: 'c2-material-word-senses', level: 'C2', module: 'vocabulary', cat: 0, title: '辨認 material 在正式論述中的實質重要性',
    objective: '依句法區分 material 指物料、資料和重要的，並避免將 no material change 轉述為完全無變化。',
    notes: 'a material change 表示對判斷或結果有重要影響的改變。no material change 可容許無關緊要的小變化。the material for the briefing 是資料，building materials 是物料。是否重要和特定評估目的有關，不能只從大小推斷。',
    example: 'We corrected two spelling mistakes, but made no material change to the proposal.',
    speaking: ['告訴同伴預算草案只更新了兩個拼字，沒有影響決策的實質變化。請同伴指出是否完全沒有變動。', '保留有小改動的事實', '說明沒有實質變化的判斷範圍'],
    writing: ['改寫 No material changes were made，使讀者知道版面調整了但建議仍相同。', 'We adjusted the layout. The recommendations remained the same, so there was no material change to the proposal.', '清楚說出版面改動', '保留實質建議不變的範圍'],
    questions: [
      ['scope','listening','分辨無實質變化與完全沒編輯','從錄音可以確認甚麼變了？','The team corrected two spelling errors. There was no material change to the eligibility criteria.','改了兩處拼字，資格標準沒有實質變化。',['改了兩處拼字，資格標準沒有實質變化。','文件一個字都沒有動過。','更動了資格標準的主要要求。'],'錄音明說兩個拼字已更正；no material change 的適用範圍是資格標準。'],
      ['class','reading','依修飾位置辨認表示實質重要的形容詞','下列哪句的 material 是形容詞？','','The omission is material to the decision.',['The omission is material to the decision.','The material for the briefing is ready.','We ordered building materials yesterday.'],'第一句 material 位於 is 後並由 to the decision 限定其重要性。其他兩句作名詞。'],
      ['precision','writing','填上表示影響判斷程度的副詞','選擇 materially 或 material。','The extra costs did not ___ affect the decision.','materially',[],'materially 是副詞，修飾 affect 並限定影響程度。'],
      ['implication','reading','判斷哪種解讀越過音訊或文本所給範圍','這句能排除少量數字錯誤嗎？','The review found no material errors.','不能。小錯誤仍有可能，只是未發現實質影響。',['能，任何大小的錯誤均被逐一排除。','不能。小錯誤仍有可能，只是未發現實質影響。','能，因為根本沒有做審查。'],'material 將否定限於會造成實質影響的錯誤。'],
      ['relevance','reading','比較同一差異在不同評估目的下的重要性','哪種說明最精確？','The correction changes the delivery time by an hour. A booking rule applies only to arrivals after noon.','如果一小時的差異使抵達時間跨過中午，這項更正可能有實質影響。',['一小時一定不重要。','一小時的差異永遠有實質影響。','如果一小時的差異使抵達時間跨過中午，這項更正可能有實質影響。'],'重要性由時間修訂是否影響適用門檻決定，而非僅由改動長度決定。']
    ]
  });

  add({
    id: 'c1-subject-to-conditions', level: 'C1', module: 'preposition', cat: 3, title: '用 subject to 表明安排受條件限制',
    objective: '依 subject to 後的名詞區分待核准、受變更影響與受規則約束。',
    notes: 'subject to approval 表示尚需批准，subject to change 表示可能變動，subject to the usual rules 表示受通常規定約束。轉述時要保留是何種限制，避免將需要核准重述為事件確定會發生。',
    example: 'We plan to open the site on Monday, subject to a safety inspection.',
    speaking: ['告訴同伴預期星期一開館，但須通過安全檢查。若對方問是否確定，就用簡單英文澄清。', '先交代預期日期', '明確保留待通過的檢查'],
    writing: ['寫兩句對外通知：預期六月開課，時間表仍可能變動，報名須遵守通常規定。', 'Classes are expected to begin in June, but the timetable is subject to change. Registration is subject to the usual rules.', '分別表達可變及規範', '不要把預期日期寫成保證'],
    questions: [
      ['condition','listening','辨認提案生效前尚需達成的條件','何時才能確定安排？','We plan to use the main hall, subject to the owner’s written approval. We haven’t received that approval yet.','收到業主書面批准之後。',['收到業主書面批准之後。','場地名稱公布後就確定。','只要發出電郵，當天就一定確定。'],'subject to written approval 表示書面批准是必要條件，而目前尚未收到。'],
      ['change','reading','判斷公告數值是否可被視為固定','The timetable is subject to change 的含義是甚麼？','','此時間表可能調整。',['此時間表可能調整。','此時間表一定取消。','此時間表已確定不能更改。'],'subject to change 說明可變性，未必已經發生任何更動。'],
      ['link','writing','填入固定介詞片語中的介詞','填入 to 或 for。','The discount is subject ___ the terms on the booking page.','to',[],'subject to 引出限制或規範；此處為預約頁面的條款。'],
      ['rules','reading','將受規則約束與需要新批准分開','這句保留的限制是甚麼？','Members may use the room after six, subject to the usual noise rules.','可以在六點後使用，但仍須遵守噪音規定。',['必須另等新的書面批准。','可以在六點後使用，但仍須遵守噪音規定。','六點後所有規則都失效。'],'subject to the usual noise rules 表示現行規則仍適用。句中沒有要求另一次批准。'],
      ['contrast','reading','判斷改寫是否新增保證','哪句忠實保留原來的承諾強度？','We expect delivery on Friday, subject to final checks.','我們預計週五送達，仍需通過最後檢查。',['我們保證週五送達，無論檢查結果。','我們預計週五送達，仍需通過最後檢查。','我們已決定不送貨。'],'expect 限定日期為預期，subject to 保留檢查條件。']
    ]
  });

  add({
    id: 'c2-without-prejudice-scope', level: 'C2', module: 'preposition', cat: 3, title: '讀懂 without prejudice to 保留的規範範圍',
    objective: '在行政或政策文字中，辨認 without prejudice to 引出的權利或規則何者仍保留，並區分 despite 和 instead of。',
    notes: '在正式文本中，without prejudice to X 常表示某一措施不影響 X 的效力。先找 X，再區分文本新增的措施與保留的規則。這種閱讀重點在此片語於引句中的作用，不等同於判斷其在各種制度下的法律效果。',
    example: 'The pilot may proceed without prejudice to existing accessibility requirements.',
    speaking: ['向同伴轉述：試辦措施可先開始，但不影響現有場地無障礙要求。說清楚新措施和舊要求各是甚麼。', '保留現有要求', '不把試辦說成取代原規則'],
    writing: ['把 The interim arrangement applies without prejudice to existing refund rights 改為易懂英文。', 'The temporary arrangement applies, and it does not affect existing refund rights.', '指出臨時安排生效', '退款權利保留'],
    questions: [
      ['retained','listening','從公告中辨認現有權利是否保留','新的聯絡流程對現有投訴權利有何影響？','The new contact procedure will operate without prejudice to your existing right to make a complaint.','現有投訴權利不受影響。',['現有投訴權利不受影響。','投訴權利被取消。','新流程會取代所有投訴權利。'],'without prejudice to 後接原有投訴權利，因此新流程不影響該權利。'],
      ['scope','reading','區分新增措施和被保留的上限','下列哪項仍然適用？','We may add a weekend session without prejudice to the existing limit on class size.','現有班級人數上限。',['現有班級人數上限。','只能在平日上課的限制。','週末人數必須無限。'],'原有人數上限是 without prejudice to 所指項目，因此增開週末課並不解除它。'],
      ['structure','writing','完成正式介詞片語的固定組合','填入 to 或 from。','This update applies without prejudice ___ existing access requirements.','to',[],'固定用法為 without prejudice to，後接仍適用的既有要求。'],
      ['contrast','reading','分辨保留規則與取代規則的解讀','哪個改寫保留了原來的範圍？','The revised timetable applies without prejudice to the agreed rest breaks.','新版時間表適用，原約定的休息時段仍保留。',['新版時間表適用，原約定的休息時段仍保留。','新版時間表取代約定的所有休息時段。','原約定的休息時段使新版時間表完全不能使用。'],'片語同時允許新時間表適用及保留休息規定，不表示互相取代。'],
      ['select','reading','選出不將保留表述誤寫成暫停保障的句子','題目要說新試辦不影響原有安全規範，哪句符合？','','The pilot may start without prejudice to the existing safety standards.',['The pilot may start without prejudice to the existing safety standards.','The pilot may start instead of applying the existing safety standards.','The pilot may start by suspending the existing safety standards.'],'第一句保留原安全規範。instead of 和 suspending 會改成取代或暫停。']
    ]
  });

  add({
    id: 'c1-nominalisation-agency', level: 'C1', module: 'formation', cat: 0, title: '用動詞名詞化重述過程並保留責任歸屬',
    objective: '從 approve、assess、reject 等動詞形成相關名詞，並按寫作目的還原或保留行動者。',
    notes: 'approval、assessment 和 rejection 可將動作包裝成名詞片語。這能銜接前文，但也可能把執行者省掉。若誰核准是關鍵，寫 the committee’s approval of the plan，或直接用 the committee approved the plan。不可把不同名詞詞尾自由套用在所有動詞上。',
    example: 'The committee approved the plan on Friday. That approval allowed the pilot to start.',
    speaking: ['說明委員會已核准試辦方案，並在第二句用 approval 承接第一句；聽者問誰核准時，用完整句回覆。', '名詞承接前文同一動作', '可指出核准者與被核准項目'],
    writing: ['改寫 The team assessed the risks before it approved the plan。用 assessment 與 approval 寫一句正式記錄，保留行動者與先後。', 'The team’s assessment of the risks preceded its approval of the plan.', '分清先評估後核准', '所有格保留相同的行動者'],
    questions: [
      ['agent','listening','從名詞化政策摘要追蹤誰做了哪項工作','誰批准了提案？','The finance team completed the assessment. Approval of the proposal was given by the board on Monday.','董事會。',['財務組。','董事會。','提案的受影響居民。'],'由 by the board 可找出核准者；財務組只做 assessment。'],
      ['word-formation','writing','為名詞片語派生正確形式','用 approve 的名詞形式填空。','The project is waiting for final ___.','approval',[],'approval 是 approve 的名詞形式，作介詞 for 的受詞。'],
      ['retention','reading','選擇保留行動者及受詞的名詞化','哪句保留了 The board rejected the revised budget 的動作及行動者？','','The board’s rejection of the revised budget',['The board’s rejection of the revised budget','The revision of the board’s budget','The budget’s rejection of the board'],'board’s 指出拒絕者，of the revised budget 確立拒絕的對象。'],
      ['reversal','reading','還原被名詞化的時間關係','哪個改寫保留評估發生在核准之前？','The manager’s approval followed the technical team’s assessment.','The technical team assessed the plan before the manager approved it.',['The manager assessed the plan after the team approved it.','The technical team assessed the plan before the manager approved it.','The manager approved the plan before the assessment.'],'approval followed assessment 表示評估先發生；所有格分別指出兩個行動者。'],
      ['clarity','reading','找出必須補回行動者才能回答的問題','讀者問誰延後了檢查。原句提供了答案嗎？','The postponement of the inspection caused a two-week delay.','沒有。原句交代延後檢查的結果，未說明誰作出決定。',['有。inspection 是作決定的人。','沒有。原句交代延後檢查的結果，未說明誰作出決定。','有。two weeks 指延後者。'],'postponement 將動作名詞化，句內沒有所有格或執行者資訊。']
    ]
  });

  add({
    id: 'c2-productive-prefix-scope', level: 'C2', module: 'formation', cat: 0, title: '辨別多重字首的作用範圍',
    objective: '區分 re-authorise、de-authorise 和 re-de-authorise，並判斷何時展開動作可避免歧義。',
    notes: 're- 可標出動作再次發生，de- 可標出撤除或逆轉。先辨認字首作用於何種動作：de-authorise 是撤除授權，re-authorise 是重新授權。re-de-authorise 若依該順序理解，就是再次撤除授權；遇到少見或不易讀的形式，寧可拆成短語說清楚。',
    example: 'The account was authorised again after the review. When a second error appeared, the team revoked its authorisation again.',
    speaking: ['向同伴按時間順序說明帳戶先被撤銷授權、再獲授權、最後第二次撤銷。用完整動詞短語避免連讀誤解。', '三次動作維持正確順序', '清楚分辨重新授權與再次撤銷授權'],
    writing: ['將 The account was re-de-authorised after the second breach 改成較容易理解的正式英文。', 'The account’s authorisation was revoked again after the second breach.', 'again 的作用範圍是撤銷', '保留事件的觸發原因'],
    questions: [
      ['sequence','listening','從逐步事件確認哪個動作被重複','最後一步重複了甚麼動作？','The team withdrew the account’s authorisation on Monday. It restored the authorisation on Tuesday, then withdrew it again on Friday.','再次撤銷授權。',['再次撤銷授權。','再次恢復授權。','第一次建立帳戶。'],'again 緊接 withdrew，重複的是撤銷授權，而非前一天的恢復。'],
      ['order','reading','判斷字首順序如何改變最終狀態','哪項忠實描述 re-authorise 的完成結果？','','原授權曾中止或需要重做，現在又獲授權。',['原授權曾中止或需要重做，現在又獲授權。','現在再次撤銷授權。','句中只有建立帳戶，未談授權。'],'re- 作用於 authorise，因此完成的是再次授權。'],
      ['rewrite','writing','以副詞重寫外層字首的作用範圍','填入 again 或 once，明確表示重複撤銷。','The board revoked the permits ___ after a second review.','again',[],'again 作用於 revoked，能清楚說明再度撤銷。once 只說一次。'],
      ['ambiguity','reading','選擇清楚交代兩次操作的文件措辭','中途恢復過授權，週五又撤銷。哪個公告最能避免歧義？','','Access was restored on Tuesday and revoked again on Friday.',['Access was restored on Tuesday and revoked again on Friday.','Access was updated twice.','Access was re-authorised on Friday.'],'第一句逐項交代兩次相反的動作，沒有把週五的撤銷寫成恢復。'],
      ['transfer','reading','將相同的字首分析轉移到不同詞根','當技術說明明確使用 re-disconnect 表示 disconnect again，需執行哪一步？','','再次中斷連線。',['再次建立連線。','再次中斷連線。','查看網路但不改變連線。'],'re- 作用於整個 disconnect 動作。若擔心讀者誤解，可寫 disconnect it again。']
    ]
  });

  add({
    id: 'c1-stress-in-word-families', level: 'C1', module: 'pronunciation', cat: 1, title: '辨認詞族派生中的重音移位',
    objective: '比較 photograph、photography、photographic 的主要重音，運用常見 -ic 型態而不把它誤作普遍規則。',
    notes: '單獨讀詞時，PHOtograph 的主重音在第一音節，phoTOGraphy 在第二音節，photoGRAPHic 在 -ic 前的音節。大寫只用來標示重音，不是正常拼寫。重音改變時，其他音節的元音也可能弱化；朗讀前可查發音詞典確認。',
    example: 'We took a PHOtograph during a phoTOGraphy class and later discussed photoGRAPHic techniques.',
    speaking: ['先獨立讀出 photograph、photography、photographic，再放進完整句錄音回聽。', '三個詞的主要重音位置能互相區分', '弱音節沒有被每一個同等加重'],
    writing: ['寫下 photograph、photography、photographic，僅用大寫標註各詞最重的片段。', 'PHOtograph, phoTOGraphy, photoGRAPHic.', '三個詞不更改原拼寫', '每詞只標出主要重音片段'],
    questions: [
      ['order','listening','在成對出現的詞族中依聲音辨認所指詞','哪一個詞在錄音中出現在 class 前？','We took a photograph during a photography class, then discussed photographic techniques.','photography',['photograph','photography','photographic'],'photography class 是攝影課。photograph 在前段指一張照片，photographic 形容後段的技巧。'],
      ['position','reading','辨認從 photograph 衍生到 photography 時的主重音變化','哪個標記把 photography 的主重音放對？','','第二音節：phoTOGraphy',['第一音節：PHOtography','第二音節：phoTOGraphy','第四音節：photograPHY'],'photography 的主重音在第二音節。標記僅用於練習。'],
      ['marker','writing','以音節次序標記 photographic 的主重音','photographic 的主要重音落在第幾個音節？只輸入數字。','pho • to • graph • ic','3',[],'photographic 的主要重音在第三音節 graph，緊接 -ic 之前。'],
      ['pattern','reading','將 -ic 常見重音型態轉移到另一常見詞','哪個選項指出 economic 常見的主要重音？','','第三音節：ecoNOMic',['第一音節：ECOnomic','第三音節：ecoNOMic','第四音節：economIC'],'economic 的主重音在 -ic 之前。其他音節可能另有次重音。'],
      ['strategy','reading','判斷陌生派生詞發音的可靠查核方式','你懂 photograph，首次要正式朗讀 photography。怎樣最能避免把重音留在錯誤位置？','','查發音詞典並分別聽兩個詞。',['將所有詞族一律讀成第一音節重讀。','查發音詞典並分別聽兩個詞。','略去字尾以避免多音節。'],'派生可改變重音，因此詞族不能一律沿用同一位置。']
    ]
  });

  add({
    id: 'c2-prosodic-boundaries', level: 'C2', module: 'pronunciation', cat: 1, title: '用意群切分減少修飾語歧義',
    objective: '透過停頓和意群切分標示插入補充或明確限定，並知道何時需要重寫，而非只靠語調。',
    notes: '附加補充可由短停頓或音高變化與主句分開。限定成分通常和它修飾的詞放在同一意群。單憑停頓無法保證所有聽者都理解同一意思。遇到重要資訊，最好直接用 all、only 或完整的兩句話確認範圍。',
    example: 'The engineers, who were already on site, signed first. If only some engineers signed, say: Only the engineers already on site signed first.',
    speaking: ['先用兩個清楚的意群補充「所有訪客都事前登記」。再改為只說事前登記的訪客能進場。錄音確認兩句範圍不同。', '適當分隔補充資訊', '限定版本用 only 明說適用對象'],
    writing: ['修訂 Visitors who registered waited by the east door，讓讀者清楚只有已登記者在東門等。', 'Only visitors who had registered waited by the east door.', '限定適用對象', '不必依賴逗號或聽者猜測'],
    questions: [
      ['spoken-clarification','listening','從插入說明和重述確認整群人是否包括在內','發言者最後確認誰都已在現場？','The engineers, who were already on site, signed first. To be clear, every engineer was on site before the signing.','每位工程師。',['每位工程師。','只有一位工程師。','沒有任何工程師。'],'插入資訊與後句相符，every engineer 明確確認適用範圍。'],
      ['boundary','reading','選擇附加資訊前後應標記的意群界線','要把 as we expected 讀成附加資訊而不擷取主句動作，哪個讀法合適？','','The delivery | as we expected | arrived before noon.',['The delivery | as we expected | arrived before noon.','The delivery as | we expected arrived | before noon.','The | delivery as we expected arrived before | noon.'],'兩個意群界線包住完整的 as we expected，主句是 The delivery arrived before noon。'],
      ['restrict','writing','用限定詞減少語調與文字留下的歧義','填入 Only 或 All，明說沒有登記的人不在這批入場者之內。','___ visitors who registered entered through the east door.','only',[],'Only 限制入場者必須登記。All 可說登記者都入場，但未必排除其他人。'],
      ['scope-reading','reading','分辨由補充資訊與限定資訊產生的差別','要指全組病人皆領到表單，並補充他們都在一樓，哪句清楚？','','All the patients received a form. They were all on the first floor.',['All the patients received a form. They were all on the first floor.','Only patients on the first floor received a form.','Patients on the first floor did not receive a form.'],'第一句明說全組皆領到，第二句再補充同一全組的位置。另兩項改變適用範圍。'],
      ['ambiguity-strategy','reading','選擇比單靠停頓更穩妥的交代方式','口頭轉述過後仍有人誤會只涵蓋部分參與者。應怎麼做？','','用 all 或 only 清楚重述範圍，再請對方覆述。',['用相同語句但說得更快。','只在句尾提高音量。','用 all 或 only 清楚重述範圍，再請對方覆述。'],'詞彙上的明示比單靠音高或停頓可靠。覆述可查核理解是否一致。']
    ]
  });

  add({
    id: 'a1-room-articles', unitId: 'a1-room-inventory', level: 'A1', module: 'grammar', cat: 4,
    title: '在房間描述中從 a 或 an 改用 the',
    objective: '用 a 或 an 引入一件物品，之後用 the 再提到同一件物品。',
    notes: '第一次提到某件可數單數物品時，通常用 a 或 an，例如 a lamp、an alarm。a 或 an 取決於下一個聲音。已說過是哪件物品時，用 the，例如 The lamp is next to the bed。',
    example: 'There is an alarm clock in my room. The alarm clock is on the desk.',
    speaking: ['第一次向同伴介紹你房間裡的一件東西，再告訴他同一件東西在哪裡。', '第一次提及用 a 或 an', '再次指同一件物品時用 the'],
    writing: ['寫兩句：房裡有一把雨傘，傘在椅子旁。', 'There is an umbrella in the room. The umbrella is next to the chair.', '第一次用 an umbrella', '第二次用 the umbrella'],
    questions: [
      ['reference','listening','從聽到的重複指稱確認物品位置','哪件東西放在門旁？','There is an umbrella and a lamp in the room. The umbrella is by the door.','雨傘。',['雨傘。','燈。','兩件物品。'],'the umbrella 指前面第一次提到的 an umbrella。by the door 只描述傘的位置。'],
      ['sound','writing','依下一個聲音選擇不定冠詞','填入 a 或 an。','There is ___ old clock on the wall.','an',[],'冠詞後立即接 old，old 以元音開頭，故用 an。'],
      ['known','reading','找到再次提及同一件物品的寫法','先說 There is a desk in the room。接下來要說那張書桌在窗邊，哪句合適？','','The desk is by the window.',['The desk is by the window.','An desk is by the window.','There are three desks by the window.'],'已知道是哪張書桌，因此用 the desk 指回先前提到的一件物品。'],
      ['contrast','reading','辨認第一次引入單數物件的句子','首次向朋友介紹房裡有一張椅子。哪句最合適？','','There is a chair in my room.',['There is a chair in my room.','There is an chair in my room.','There are chairs in my room.'],'a chair 引入一張椅子。chair 的開頭是輔音，且題目只說一張。'],
      ['quantity','reading','區分已知的多件物品與首次引入的單件物品','第二句的 The chairs 指甚麼？','There are two chairs and a desk. The chairs are by the door.','前一句中的兩張椅子。',['前一句中的兩張椅子。','前一句中的一張書桌。','新提到的一張椅子。'],'the chairs 可指雙方已知道的複數物品。chairs 指椅子，並非 desk。']
    ]
  });

  add({
    id: 'b1-get-used-to-change', unitId: 'b1-used-to-past-habits', level: 'B1', module: 'grammar', cat: 4,
    title: '用 get used to 描述逐漸適應',
    objective: '區分 be used to 表示已熟悉、get used to 表示適應過程，並正確選用名詞或 -ing。',
    notes: 'I’m used to the early start 表示已習慣。I’m getting used to the early start 表示正在逐漸適應。get used to 的 to 是介詞，後面可用名詞或 -ing。used to 後接動詞原形時，則描述過去的習慣或狀態。',
    example: 'I used to start at nine. Now I’m getting used to starting at seven.',
    speaking: ['告訴同伴你正在適應一個新的上學或工作時間，並說明其中一件你已經習慣的事。', '分清正在適應和已習慣', '時間資訊一致'],
    writing: ['寫兩句說明你仍在適應早起，但已習慣每天走路上班。', 'I’m still getting used to waking up early. I’m used to walking to work every day.', '保留兩種適應程度', 'to 後的動詞使用 -ing'],
    questions: [
      ['process','listening','從生活變化找出目前仍未完全適應的地方','發言者還在適應甚麼？','I’m used to the new office now, but I’m still getting used to getting up at six.','六點起床。',['在新辦公室工作。','六點起床。','在辦公室吃午餐。'],'still getting used to 表示適應尚在進行，內容是 getting up at six。'],
      ['form','writing','使用介詞 to 所需的動詞形式','將方括號內的英文改為正確形式。','It took me a month to get used to [drive] on the left.','driving',[],'get used to 中的 to 是介詞，以動名詞 driving 表達這項活動。'],
      ['state','reading','選擇明確描述已完成適應的句子','你現在已覺得夜班時間很自然。哪句最直接？','','I’m used to working nights now.',['I’m used to working nights now.','I’m still getting used to working nights.','I used to work nights, but I work days now.'],'第一句表示目前已熟悉。第二句仍在適應，第三句敘述已改變的過往習慣。'],
      ['past-process','reading','從過去式判斷適應過程的結果','哪一項可以由原句得知？','After a few weeks, he got used to the new timetable.','經過幾週後，他適應了新時刻表。',['經過幾週後，他適應了新時刻表。','幾週後他仍不習慣。','他從來不需要使用新時刻表。'],'got used to 指過往到達習慣的狀態；after a few weeks 提供所經過的時間。'],
      ['noun','reading','辨認介詞後也可用名詞而非必須用動名詞','哪句自然說明正在適應噪音？','','We’re getting used to the noise.',['We’re getting used to the noise.','We’re getting used to noisy.','We’re getting used to hear the noise.'],'the noise 是名詞片語，可以放在介詞 to 後。形容詞 noisy 或原形 hear 不能單獨作此補語。']
    ]
  });

  add({
    id: 'a2-return-a-purchase', level: 'A2', module: 'register', cat: 1,
    title: '在商店禮貌說明退換貨需求',
    objective: '區分 return、exchange 和 refund，在熟悉對話中說明購買物品、問題及想要的處理方式。',
    notes: 'return an item 表示退回商品。exchange it for a larger one 表示交換較大尺寸。ask for a refund 表示希望退回款項。可先說 I bought this yesterday，再用 Could I …? 提出請求。提出請求不表示店方已同意。',
    example: 'I bought this shirt yesterday, but it’s too small. Could I exchange it for a larger one?',
    speaking: ['扮演顧客向店員說明你買的鞋子太小，想換大一號，並聽清楚是否要出示收據。', '說明購買物品及問題', '具體提出需要更換的尺寸'],
    writing: ['寫兩句英文給店員：昨天買的手電筒無法使用，你希望退回商品並退款。', 'I bought this torch yesterday, but it doesn’t work. Could I return it and get a refund?', '交代商品狀況', '清楚表明要退款而非換貨'],
    questions: [
      ['request','listening','從購物對話辨認顧客希望如何處理','顧客要甚麼處理方式？','I bought this jacket yesterday, but it’s too small. Could I exchange it for a larger size?','換成較大尺寸。',['換成較大尺寸。','取回款項且不再換貨。','把外套送去清洗。'],'exchange it for a larger size 明確提出更換大小。'],
      ['word','writing','用常見名詞完成退款請求','填入 refund 或 receipt，使句子表示要拿回付款。','The lamp doesn’t work. Could I have a ___?','refund',[],'refund 指退回款項；receipt 是收據。'],
      ['meaning','reading','分辨店員提出的處理方式','店員說 We can offer you a replacement。店方提供甚麼？','','給一件替換品。',['給一件替換品。','退還全部款項。','延長營業時間。'],'replacement 是替換品，和直接退錢的 refund 不同。'],
      ['condition','reading','辨認店方在處理前需要查看的資料','接下來顧客應先拿出甚麼？','A: Could I return this? B: Do you have the receipt?','購買收據。',['購買收據。','新的商品。','店員的聯絡簿。'],'店員先詢問是否帶了 receipt。尚未表示退貨請求已獲准。'],
      ['polite','reading','為不合身商品挑選清楚且禮貌的直接請求','想換另一尺寸，哪句最合適？','','Could I exchange these for a size ten, please?',['Could I exchange these for a size ten, please?','You sent me the wrong thing on purpose.','I wonder whether your shop closes at ten.'],'第一句表達想換尺寸，且以 Could I 和 please 提出可回答的請求。']
    ]
  });

  add({
    id: 'c1-reconcile-different-counts', level: 'C1', module: 'mediation', cat: 1,
    title: '向第三方解釋兩份紀錄為何數字不同',
    objective: '在轉述兩份計數不同的紀錄時，保留各自的單位、期間和涵蓋對象，區分可調和與尚待核對的差異。',
    notes: '先確認是 people、visits 或 bookings，再看期間和涵蓋範圍。二百次進場未必等於二百位訪客。若資料不能直接推定哪份錯誤，向聽者說明它們在計算甚麼，以及還需要哪些資料才能對照。',
    example: 'The desk counted 120 admissions. The survey recorded 95 individual visitors. Those numbers can both be correct if some people entered twice.',
    speaking: ['向小組解釋場館紀錄二百次進場而問卷只有一百六十名個別訪客，指出何時這些數字不必矛盾。', '先區分進場次數和個別人數', '不斷定所有差異都由重複入場造成'],
    writing: ['向同事重述兩份數字：一份報告計算本月確認的預約，另一份只算實際出席。', 'The booking report counts confirmed bookings for the month. The attendance record counts actual arrivals, so the two totals measure different things.', '保留兩種量度的差異', '沒有把數字不同當作抄錄錯誤'],
    questions: [
      ['unit','listening','聽出兩份紀錄使用的計數單位','哪項解釋忠實轉述了錄音的差異？','Reception logged one hundred and twenty admissions. The survey team counted ninety-five different people. Some visitors may have entered more than once.','櫃檯算進場次數，問卷算不同人數，部分人可能重複入場。',['兩份都計算不同人數，問卷必然漏了二十五人。','櫃檯算進場次數，問卷算不同人數，部分人可能重複入場。','櫃檯算的九十五人全是重複入場者。'],'admissions 計進場次數，different people 計個別人數，may 只表示可能性。'],
      ['period','reading','辨認兩份紀錄的日期範圍不能直接互比','向經理轉述時應先提醒甚麼？','Report A includes weekdays only. Report B includes all seven days of the same week.','A 忽略了週末，因此總數的涵蓋期間不同。',['A 忽略了週末，因此總數的涵蓋期間不同。','兩份都涵蓋週末，總額一定應該相等。','B 的任何差異一定有統計錯誤。'],'同一週內也可有不同涵蓋天數，因此不能直接將兩者當作同一期間的總額。'],
      ['uncertainty','writing','為尚未證實的調和解釋保留條件','填入 if 或 because，讓重複入場仍是一項待核實的可能情況。','The figures could both be correct ___ some people entered more than once.','if',[],'if 保留假設。because 會將重複入場直接當成已知理由。'],
      ['check','reading','針對不同統計對象選擇最適合的下一步','一份報告數字是售出票券，另一份是到場者。要再對照哪一項？','','查看每張已售票是否有相對應的入場掃描。',['查看每張已售票是否有相對應的入場掃描。','比較兩份報告的字體。','去掉所有沒有座位號的記錄，不問原因。'],'入場掃描能區分已售但未到場與確有入場的票券。'],
      ['audience','reading','選擇讓非技術受眾清楚理解的重述','哪句能在不誇大確定性的前提下解釋差異？','Source A counts bookings, including later cancellations. Source B counts only checked-in visitors.','A 計算預約，包括後來取消的；B 只計算已報到的人。',['A 計算預約，包括後來取消的；B 只計算已報到的人。','A 的總數比較大，所以一定錯了。','兩份資料都排除已取消的預約。'],'依各自單位和納入範圍直接轉達，避免據此判定任何一份必然錯誤。']
    ]
  });

  add({
    id: 'a1-present-simple-routine', level: 'A1', module: 'grammar', cat: 4,
    title: '用現在簡單式說明日常作息',
    objective: '用 I walk 和 She walks 描述平日的行動，並理解 does 問句後使用原形。',
    notes: '談每天或常做的事，用現在簡單式。I、you、we、they 後用原形。he、she 或單數人名後常見 -s，例如 Leo walks。Does Leo walk? 的 does 已表達第三人稱單數，walk 用原形。',
    example: 'I walk to school every day. My brother takes the bus. Does he take the bus on Fridays too?',
    speaking: ['說出自己平日如何上學或上班，再說一位家人通常怎麼去。', '用 I 加原形', '用家人作第三人稱主語時保留適當的詞尾'],
    writing: ['用兩句英文說明你每天八點開始上課，你的姊姊九點開始。', 'I start class at eight every day. My sister starts at nine.', '說出不同時間', 'start 與 starts 配合主語'],
    questions: [
      ['routine','listening','找出誰在平日搭車','Leo 平日怎麼去上學？','I walk to school on weekdays. Leo takes the bus because he lives far away.','搭公車。',['走路。','搭公車。','騎自行車。'],'takes the bus 的主語是 Leo；發言者自己是走路。'],
      ['agreement','writing','依單數主語寫出常規動作的正確形式','填入 start 或 starts。','Our class ___ at nine every Monday.','starts',[],'Our class 是單數，敘述固定時間用 starts。'],
      ['question','reading','辨認 does 後用原形的問句','哪一句正確詢問 Mina 是否平日搭公車？','','Does Mina take the bus on weekdays?',['Does Mina take the bus on weekdays?','Does Mina takes the bus on weekdays?','Do Mina takes the bus on weekdays?'],'Mina 是單數，因此問句用 does；後面用原形 take。'],
      ['frequency','reading','從時間線索辨認反覆發生的事','哪句描述每個星期六的固定行動？','','We visit the market every Saturday.',['We visit the market every Saturday.','We visited the market last Saturday.','We will visit the market this Saturday.'],'every Saturday 表示固定重複的時間。另兩句只提一次。'],
      ['negative','reading','區分否定的主語與例行活動','從句中可以知道甚麼？','Nora doesn’t work on Sundays, but I do.','Nora 週日不上班，說話者上班。',['Nora 週日不上班，說話者上班。','兩人週日都上班。','Nora 週日上班，說話者不上班。'],'doesn’t work 否定 Nora 的週日作息，I do 承接 work on Sundays。']
    ]
  });

  add({
    id: 'a2-reserve-or-available', unitId: 'a2-book-a-room', level: 'A2', module: 'vocabulary', cat: 0,
    title: '分辨有空位與已完成預訂',
    objective: '理解 available、reserved 和 fully booked 在簡短訂位訊息中的差別。',
    notes: 'available 表示可以預訂或使用。reserved 表示已經留給某人。fully booked 表示名額或房間都已訂完。只有查到有空位時，不能當成自己已訂好。',
    example: 'A double room is available for Friday. Would you like me to reserve it for you?',
    speaking: ['扮演餐廳店員，說明七點已訂滿，但八點有位。等顧客選擇後，再說是否已為對方訂好。', '分清已滿與有位的時段', '區分查詢空位與確認預訂'],
    writing: ['回覆旅館詢問：週五有一間雙人房，但尚未替來信者保留，請對方確認是否要訂。', 'A double room is available for Friday. Would you like us to reserve it for you?', '沒有承諾已訂好', '日期、房型、下一步明確'],
    questions: [
      ['slot','listening','分辨已滿的時段與可預訂時段','不改日期的情況下，哪個時間仍可訂位？','We’re fully booked at seven, but a table for two is available at eight.','八點。',['七點。','八點。','兩個時間都已滿。'],'fully booked 限定七點；available 指八點還有一張桌。'],
      ['status','reading','依確認文字辨認預訂已完成','哪句明確表示房間已留給你？','','We’ve reserved the room in your name.',['We’ve reserved the room in your name.','A room may be available.','Tell us if you need a room.'],'第一句已採取 reserve 的動作，並說明以你的名義保留。其他句子未承諾。'],
      ['availability','writing','為完全無空位的情境填入合適字詞','填入 booked 或 available，使第二句和沒有空房的意思一致。','There are no rooms left. We’re fully ___.','booked',[],'fully booked 表示名額已全被預訂。'],
      ['next','reading','在有空位但未訂好時選擇下一步','旅館說 A room is available，但並未記下你的名字。你要完成預訂應說甚麼？','','Could you reserve it for me, please?',['Could you reserve it for me, please?','Thanks for already booking it in my name.','Please cancel the room I already paid for.'],'available 說明有房，尚未完成預訂。直接請求 reserve it 能進到下一步。'],
      ['sign','reading','解讀標示已被保留的告示','桌牌寫 Reserved for Lee。這張桌子的狀態是甚麼？','','已替 Lee 保留。',['已替 Lee 保留。','所有人都可立即自由使用。','已宣布不再接受任何預訂。'],'Reserved for Lee 表示這一張桌已留給 Lee，並不描述餐廳其他座位。']
    ]
  });

  add({
    id: 'b1-voicemail-callback-details', level: 'B1', module: 'listening', cat: 1,
    title: '從語音留言找出回電對象、理由與期限',
    objective: '在短語音留言中記下誰留話、所談事項、要求回電的人和回電期限。',
    notes: '留言常先說 This is …，再說 I’m calling about …。Please call … back by … 交代回電對象與最晚時間。別把來電人、要回電的人和要處理的人自動當成是同一位。',
    example: 'This is Mo from the library. I’m calling about the room booking. Please call Hana back by four.',
    speaking: ['留一則短留言，交代來電原因，請對方在下午三點前回電給另一位同事。', '姓名與事情清楚', '回電對象及期限可記錄'],
    writing: ['把留言改寫成三行代辦：Inez 來電，議題是退還設備，請在中午前回電給 Omar。', 'Inez called about returning the equipment. Please call Omar back by noon.', '來電者和回電對象不混淆', '保留中午前期限'],
    questions: [
      ['recipient','listening','分辨自我介紹與指定的回電對象','接聽留言後應回電給誰？','Hi, this is Inez from the office. I’m calling about the workshop booking. Please call Omar back by three.','Omar。',['Inez。','Omar。','所有工作坊參加者。'],'Inez 是來電者，call Omar back 則指定 Omar 為回電對象。'],
      ['deadline','reading','判斷回電期限是否包含較早的時間','留言說 Please call back by two。中午回電是否符合？','','符合，兩點是最晚時間。',['符合，兩點是最晚時間。','不符合，只能整整兩點回電。','不符合，必須在兩點之後。'],'by two 設定最晚時間，允許兩點之前回電。'],
      ['action','writing','完成表達回電的固定說法','填入 back 或 out。','Please call me ___ when you get this message.','back',[],'call someone back 表示回電給對方。'],
      ['reason','reading','依 I’m calling about 找出聯絡主旨','來電主要要談甚麼？','This is Lina. I’m calling about the broken projector. I’ll be in Room 5 all morning.','故障的投影機。',['故障的投影機。','五號室的地址。','整個早上的行程。'],'I’m calling about 後面的 the broken projector 是來電理由。'],
      ['confirmation','reading','選出保留兩項聯絡細節的便條','哪張便條紀錄正確？','I’m Dev. Please ring Mira this afternoon about the new delivery date.','下午致電 Mira，談新的送貨日期。',['下午致電 Mira，談新的送貨日期。','上午致電 Dev，談原送貨日期。','下午取消配送，無須聯絡。'],'ring Mira 指回電人選，this afternoon 是時間，about 後面是事情。']
    ]
  });

  add({
    id: 'b2-compare-cost-over-time', unitId: 'b2-write-balanced-comparison', level: 'B2', module: 'writing', cat: 1,
    title: '將一次性與定期成本換算到同一期間',
    objective: '在比較段落中以相同期間整理前期費用與後續費用，說明推薦如何隨使用時間改變。',
    notes: 'upfront fee 是初次支付的費用。monthly fee 是每月支付的費用。比較時先選相同的使用時間，再用 the total over six months 等說法標記期間。若使用時間不確定，可說明何時較高的前期費用由較低月費抵銷。',
    example: 'Plan A costs £30 upfront and £5 per month. Plan B has no upfront fee but costs £10 per month. Over six months, both cost £60.',
    speaking: ['比較一個無入會費、每月十英鎊的選項，和一個入會費二十英鎊、每月五英鎊的選項。說明只用一個月時哪個便宜。', '把一次性費用納入計算', '明確說出用一個月的比較期間'],
    writing: ['寫兩句比較：A 需先付三十英鎊、每月五英鎊；B 無需先付、每月十英鎊。說明用六個月時的總成本。', 'Over six months, Plan A costs £60 including the £30 upfront fee. Plan B also costs £60 over six months.', '兩方案使用相同期間', '交代總額是否已含前期費用'],
    questions: [
      ['recurring','listening','從兩種費用辨認每月固定扣款','之後每月要付甚麼金額？','The plan costs thirty pounds upfront, followed by a monthly fee of five pounds.','五英鎊。',['五英鎊。','三十英鎊。','三十五英鎊。'],'monthly fee 指每月費用。upfront 的三十英鎊只是一開始付的費用。'],
      ['computed','reading','用相同期間比較不同收費方式','A 先付 £20 且月費 £5；B 先付 £0 且月費 £10。只用一個月時哪個便宜？','','B 的一個月總額較低。',['A 的一個月總額較低。','B 的一個月總額較低。','兩者的一個月總額一樣。'],'一個月後 A 共付 £25，B 共付 £10。不能只取月費來判斷。'],
      ['window','writing','填入說明費用累積期間的介詞','由 over 或 at 中選一個，表示六個月合計的費用。','The total ___ six months is £60.','over',[],'over six months 表示涵蓋整段六個月的合計。'],
      ['crossover','reading','辨認前期費用和月費何時相抵','A 先付 £20 且月費 £5；B 不需先付且月費 £10。在哪個使用期限總額相同？','','四個月。',['一個月。','四個月。','六個月。'],'四個月時 A 是 £20 加 £20，B 是 £40。每月差額 £5 需要四個月才抵銷 £20。'],
      ['summary','reading','選出保留不同使用期限建議的結論','依 A 先付 £20 且每月 £5、B 先付 £0 且每月 £10，哪句最精確？','','用少於四個月時 B 較便宜；用超過四個月時 A 較便宜。',['A 的月費較低，所以使用任何期間都較便宜。','B 無前期費用，所以長期一定較便宜。','用少於四個月時 B 較便宜；用超過四個月時 A 較便宜。'],'四個月是兩者相等的點。短期前期費用權重較大，長期則由月費差額主導。']
    ]
  });

  add({
    id: 'c2-report-inconsistent-measures', level: 'C2', module: 'writing', cat: 1,
    title: '在分析報告中交代測量改變與可比限制',
    objective: '當資料蒐集方式或納入標準改變時，撰寫能區分數字差距和真實趨勢的摘要。',
    notes: '若今年改用不同的指標、調查方式或納入標準，不能只比總數就斷定現象變多或變少。先報告新舊數字，再描述定義變更。可以用 are not directly comparable 說明限制，並提出可用相同定義重新估算的作法。',
    example: 'Reported cases increased after online complaints were added to the register. The totals are not directly comparable because the reporting criteria changed.',
    speaking: ['向讀者同時交代：去年只算現場申訴，今年也算線上申訴。說出報告數字增加，並保留無法判斷實際發生量的原因。', '兩期納入條件清楚', '區分登錄量和真實變化'],
    writing: ['改寫 Complaints doubled, so service got worse。資料同時指出今年新增線上管道，尚無一致口徑的比較。', 'Recorded complaints doubled after online submissions were included. Because the reporting scope changed, the figures do not establish that service deteriorated.', '保留數字確有增加', '原因說明限定於口徑變更，未斷言實際服務變差'],
    questions: [
      ['reporting','listening','辨認一項新增的計量管道','錄音說今年額外計入甚麼？','Last year we counted only complaints made in person. This year our total also includes complaints submitted online.','線上提交的投訴。',['線上提交的投訴。','電話通話時長。','去年取消的預約。'],'also includes complaints submitted online 指今年新增的納入範圍。'],
      ['claim','reading','從改變的收集方法選擇可支持的結論','哪句忠實保留已知數字與比較限制？','Recorded incidents rose from 60 to 90. The collection system began accepting reports from two additional sites.','登錄數上升，但因新增兩個通報地點，無法直接判定實際事件量變化。',['登錄數上升，但因新增兩個通報地點，無法直接判定實際事件量變化。','每個地點的真實事件均增加五成。','多出的三十件一定全來自新地點。'],'提供的是不同通報範圍下的總數，無法得出各地點變動或新增事件來源。'],
      ['phrase','writing','選擇表達不能直接對照的形容詞','填入 comparable 或 identical，使句意為兩組不能直接比較。','The figures are not directly ___ because the definitions changed.','comparable',[],'comparable 針對比較是否成立。identical 只說相同與否，不能標明比較限制。'],
      ['remedy','reading','找出使兩期可按同一條件重算的做法','若檔案完整，哪一項處理最能改善可比性？','','依同一套納入標準重新計算兩個期間。',['依同一套納入標準重新計算兩個期間。','把今年數字改用粗體。','只保留較大的數字。'],'同一納入標準可排除部分口徑差異。呈現方式與數值大小無法解決根本問題。'],
      ['locus','reading','判斷哪些資料需要限制與哪些可保留','哪句最適合作為報告前兩句？','Survey A used paper forms. Survey B switched to an online form. Both targeted the same population, but the response rate fell.','兩次調查的目標母群相同，但蒐集方式與回覆率不同，因此解讀差異時須保留這兩項限制。',['兩次調查的目標母群相同，但蒐集方式與回覆率不同，因此解讀差異時須保留這兩項限制。','線上表格必然使所有回覆不正確。','兩次調查的所有條件都相同。'],'準確報告共同的目標群體和有差異的蒐集條件。資料無法證明回覆是否正確。']
    ]
  });

  add({
    id: 'a1-routine-frequency', unitId: 'a1-present-simple-routine', level: 'A1', module: 'grammar', cat: 4,
    title: '把 always、usually 和 never 放進作息句',
    objective: '從三個常見副詞判斷日常動作的頻率，並在主要動詞和 be 動詞旁放到自然的位置。',
    notes: 'always 表示總是，usually 表示通常，never 表示從不。描述作息時，通常把副詞放在一般動詞前，例如 I usually walk，但放在 am、is、are 後面，例如 I am usually early。never 已有否定意思。',
    example: 'I usually eat lunch at home. I’m always ready by noon. I never skip lunch.',
    speaking: ['說出你總是做、通常做和從不做的三件日常小事。', '三種頻率有區別', '每句的副詞位置自然'],
    writing: ['寫兩句：你通常搭公車，週一總是提早到校。', 'I usually take the bus. I’m always early for school on Mondays.', 'usually 位於一般動詞前', 'always 位於 be 動詞後'],
    questions: [
      ['frequency','listening','辨認說話者從不在某時段做的事','哪一項是說話者週日從不做的？','I usually walk to work, but I never work on Sundays. I’m usually at home on Sunday mornings.','週日上班。',['走路上班。','週日上班。','週日上午在家。'],'never 直接修飾 work on Sundays，說明週日從不上班。'],
      ['order','reading','在一般動詞前放置頻率副詞','哪句自然表達 Pia 通常六點起床？','','Pia usually gets up at six.',['Pia usually gets up at six.','Usually up Pia gets at six.','Pia gets usually up at six.'],'usually 放於片語動詞 gets up 前。'],
      ['be','writing','完成 be 動詞後的頻率資訊','從 always 或 yesterday 選一詞，表達每次都準時。','The first bus is ___ on time.','always',[],'be 後可用 always 表示每次都是如此；yesterday 不是頻率副詞。'],
      ['negation','reading','分辨 never 與 usually 的強度','哪句表示一次都不買？','','I never buy coffee at the station.',['I never buy coffee at the station.','I usually buy coffee at the station.','I buy coffee at the station on Mondays.'],'never 指一次也不做。usually 則表示多數時候做。'],
      ['interpretation','reading','根據副詞判斷是否仍有例外','從 Leo usually walks to class 能得知甚麼？','','Leo 多數時候走路，但仍可能有例外。',['Leo 多數時候走路，但仍可能有例外。','Leo 每一次都一定走路。','Leo 從未走路去上課。'],'usually 表示通常如此，沒有排除個別例外。']
    ]
  });

  add({
    id: 'b1-voicemail-confirm-digits', unitId: 'b1-voicemail-callback-details', level: 'B1', module: 'listening', cat: 1,
    title: '在語音留言中核對被更正的數字',
    objective: '把電話號碼或案件編號分組記錄，聽到更正時只改動指定的部分。',
    notes: '回電號碼常逐位讀出。double four 代表連續兩個 4。sorry, that’s … 可更正前一組數字。若留言更正的是 extension，應修正分機而保留主號。回電前可把完整號碼逐組讀回。',
    example: 'Call me on 6204, extension 18. Sorry, the extension is 28, not 18.',
    speaking: ['留一則模擬留言，先給四位主號及兩位分機，再更正分機。讓同伴讀回最後一組資料。', '清楚區分主號和分機', '更正只指向其中一組'],
    writing: ['記錄留言的最終資料：電話 4612，分機原聽成 32，來電人更正為 23。', 'Number: 4612. Correct extension: 23.', '保留主號', '只記下更正後的分機'],
    questions: [
      ['correction','listening','定位更正作用在主號或分機','最後應記下哪個分機？','Please call six two zero four, extension one eight. Sorry, the extension is two eight, not one eight.','28。',['18。','28。','04。'],'第二句明確更正 extension 為 two eight，主號仍為 6204。'],
      ['double','reading','將重複讀法轉成兩位相同數字','留言念 four, double seven, two。正確紀錄為何？','','4772',['4772','4722','4742'],'double seven 代表連續兩次七，因此四位依序是 4、7、7、2。'],
      ['label','writing','補上區分總機和分機的欄位名','填入 extension 或 address。','Main number: 5480. ___: 31.','extension',[],'extension 指打到主號後轉接的分機。address 是地址。'],
      ['keep','reading','選出只改動被更正區段的記錄','應採用哪組最終資料？','Number 3926, extension 11. Correction: the main number ends in 28, not 26.','3928，分機 11。',['3928，分機 11。','3926，分機 28。','3926，分機 11。'],'更正明說 main number ends in 28。分機沒有被更改。'],
      ['readback','reading','選出可以核對所聽數字的回應','你不確定主號末兩位是 43 還是 34。哪句可直接核對？','','Does the main number end in four three or three four?',['Does the main number end in four three or three four?','Could you tell me the office address?','Should I call next week?'],'第一句說明核對的是主號末尾，也把兩個可能順序讀出來。']
    ]
  });

  add({
    id: 'b2-embedded-question-order', level: 'B2', module: 'grammar', cat: 4,
    title: '在間接問句中保留陳述語序',
    objective: '用 Could you tell me…、I wonder… 等框架詢問資訊，並依問句類型選用 wh-、if 或 whether。',
    notes: 'Where is the room? 包入 Could you tell me 後，改為 where the room is。遇到無疑問詞的是否問題，可用 if 或 whether。若 who 本身已是內部子句的主語，例如 Who called?，包入後仍是 who called。',
    example: 'Could you tell me where the room is and whether the session has started?',
    speaking: ['向活動櫃檯禮貌詢問教室在哪，以及講座是否已開始。', 'where 子句採陳述語序', '是否問題使用 if 或 whether'],
    writing: ['改寫 What time does the workshop start? 成以 Could you tell me 開頭的問句。', 'Could you tell me what time the workshop starts?', '保留 what time', '內部子句用 the workshop starts'],
    questions: [
      ['request','listening','找出發言者等待確認的資訊','發言者希望確認哪兩項資訊？','Could you tell me where the session is and whether it’s open to visitors?','活動地點，以及是否開放給訪客。',['活動地點，以及是否開放給訪客。','活動日期與工作人員姓名。','入場價格與離開時間。'],'where 引出地點，whether it’s open to visitors 引出是否對訪客開放。'],
      ['order','reading','辨認帶 be 的內部疑問句語序','哪句內部子句的語序正確？','','Can you tell me where the entrance is?',['Can you tell me where the entrance is?','Can you tell me where is the entrance?','Can you tell me the entrance is where?'],'內部子句使用 the entrance is 的陳述語序，外層 Can you tell me 保留問句語序。'],
      ['whether','writing','在沒有 wh- 詞的間接問句補上連接詞','填入 whether 或 where，使句子詢問是否需要憑證。','I’d like to know ___ we need a pass.','whether',[],'whether 引出是非問題。where 會詢問地點，和該子句語意不符。'],
      ['subject','reading','確認 who 是主語時不需要多餘的助動詞','要把 Who called? 包入 Do you know…，哪句保留原意且沒有額外強調？','','Do you know who called?',['Do you know who called?','Do you know who did call?','Do you know who did you call?'],'who 是 called 的主語，無須助動詞。第二句有額外強調，第三句則把來電者變成被致電者。'],
      ['punctuation','reading','區分外層陳述和真正問句的標點','哪個例句的外層是陳述句而不是直接提問？','','I wonder when the train leaves.',['I wonder when the train leaves.','Do you know when the train leaves?','When does the train leave?'],'I wonder 是陳述句框架，末尾用句號。其他兩個框架是問句。']
    ]
  });

  add({
    id: 'c1-invite-quiet-participants', level: 'C1', module: 'speaking', cat: 1,
    title: '在多人討論中讓未發言者有切入機會',
    objective: '主持討論時簡要收束發言、邀請尚未發言的人，並容許對方延後或略過該輪。',
    notes: '先用 Thanks, let’s pause there 收束正在進行的發言。用 Would you like to add anything? 邀請，而不是說某人一定有特定立場。若需要給準備時間，可以說 We can come back to you after …。重述發言時只保留實際說過的內容。',
    example: 'Thanks, I’ll pause us there. Mei, would you like to add anything, or shall we come back to you?',
    speaking: ['扮演主持人：一位組員已發言很久，另一位尚未發言。簡短收束，邀請第二位並提供延後回應的選項。', '邀請具體對象又不假定其立場', '容許對方選擇稍後發言'],
    writing: ['寫出主持會議用的兩句臺詞，先承接目前的建議，再詢問還未發言的同事是否願意補充。', 'Thanks for outlining the schedule. Jules, would you like to add anything, or would you prefer to come back to it later?', '承接現有議題', '邀請沒有暗示對方必須同意'],
    questions: [
      ['intent','listening','辨認主持人的邀請是否允許延後','主持人讓 Mei 做甚麼？','Thanks, let’s pause there. Mei, would you like to add something now, or would you prefer to come back to it later?','現在補充或稍後發言。',['只能立刻表決。','現在補充或稍後發言。','替上一位發言者重述整段內容。'],'or would you prefer 明確提供延後的選擇，而非要求立即表態。'],
      ['neutral','reading','選擇不替未發言者預設立場的邀請','哪句最不容易讓同事覺得被要求同意？','','Is there anything you’d like to add?',['Is there anything you’d like to add?','You agree with us, don’t you?','Now tell us why the proposal is obviously right.'],'第一句開放任何觀點，其他句子都預設對方應同意。'],
      ['return','writing','補上表達稍後把話題交回某人的小品詞','填入 back 或 off，使句子表示稍後可讓她補充。','We can come ___ to you after the break.','back',[],'come back to you 在此表示稍後再請對方發言。'],
      ['reflection','reading','選擇保留說話者實際提出的顧慮','對方只說期限可能太緊。哪句重述最準確？','','You’re concerned the deadline may be difficult to meet.',['You’re concerned the deadline may be difficult to meet.','You’ve decided that the whole project should be cancelled.','You believe everyone missed the deadline already.'],'第一句只重述可能趕不及的顧慮，沒有新增取消或已逾期。'],
      ['transition','reading','辨認能給其他人發言機會的過渡句','發言者已說明背景，哪句能在不否定對方貢獻下換下一位？','','Thank you for explaining the background. Let’s hear another perspective before we decide.',['Thank you for explaining the background. Let’s hear another perspective before we decide.','You’ve talked enough. Nobody cares about the background.','Thanks. We’ve heard every view, so there’s no need to ask anyone else.'],'先承認對方提供背景，再以邀請另一角度推進討論。']
    ]
  });

  add({
    id: 'a1-describe-actions-now', level: 'A1', module: 'grammar', cat: 4,
    title: '用現在進行式描述眼前的動作',
    objective: '用 am、is、are 加動詞 -ing 描述現在正在做的事，並和日常作息區分。',
    notes: 'I am reading、Kai is cooking 和 They are waiting 都描述正在進行的動作。句中要有與主語搭配的 be 動詞。right now 常指現在，every day 則常與現在簡單式一起描述習慣。',
    example: 'I usually eat in the café, but today I’m eating at home.',
    speaking: ['看一張有人在閱讀、等車、喝水的圖片，用三句英文指出人們正在做甚麼。', '每句有和主語配合的 be', '動作使用 -ing 形式'],
    writing: ['寫兩句描述目前有人在做飯、另一群人正在等。', 'Nora is cooking. Her friends are waiting.', '單數用 is，複數用 are', '只寫現在進行的動作'],
    questions: [
      ['current','listening','分辨現在動作和一般作息','發言者現在在哪裡吃午餐？','I usually eat lunch in the café, but I’m eating at my desk right now.','在自己的書桌前。',['在咖啡店。','在自己的書桌前。','在家裡。'],'right now 交代目前，I’m eating at my desk 是正在做的事。'],
      ['agreement','writing','補上和複數主語搭配的 be 動詞','填入 is 或 are。','The children ___ playing in the garden.','are',[],'children 是複數，現在進行式以 are 接 playing。'],
      ['participation','reading','在圖片描述中選出完整句型','哪句正確描述單數人物正在閱讀？','','Lena is reading a book.',['Lena is reading a book.','Lena reading a book.','Lena are reading a book.'],'Lena 是單數，須用 is 加 reading。單寫 reading 會缺少 be 動詞。'],
      ['meaning','reading','辨認現在動作是否代表日常習慣','從 They are leaving now 能知道甚麼？','','他們現在正在離開。',['他們每天同一時間離開。','他們現在正在離開。','他們昨天已經離開。'],'are leaving 搭配 now 描述現在。句子沒有說明日常頻率或過去動作。'],
      ['question','reading','辨認能詢問目前動作的問句','你看見同伴手上有一封信，想問他是不是正在讀。哪句適合？','','Are you reading the letter?',['Are you reading the letter?','Do you read letters every day?','Did you read the letter yesterday?'],'Are you reading 提問此刻的行動。另外兩句涉及固定習慣及過去。']
    ]
  });

  add({
    id: 'a2-write-a-weekend-update', level: 'A2', module: 'writing', cat: 1,
    title: '用兩三句短訊更新週末活動',
    objective: '在簡短訊息中交代何時、去了哪裡和做了甚麼，再提出一個友善的延續問題。',
    notes: '已完成的週末活動用 went、saw、met、visited 等過去式。開頭可先給星期或時間，下一句補充活動或簡短感受。末尾可以問 What did you do? 讓對話延續。',
    example: 'On Saturday I went to the market with Noor. We bought fruit and had lunch there. What did you do?',
    speaking: ['跟同伴簡短分享星期日去過的地方和做過的事，最後問他週末做了甚麼。', '有一個已過去的時間', '問句使用 did 加動詞原形'],
    writing: ['寫三句給朋友：星期六去了公園，看見漂亮的鳥，最後問對方週末做了甚麼。', 'On Saturday I went to the park. I saw some beautiful birds there. What did you do at the weekend?', '事件順序清楚並使用過去式', '提問讓對方能分享自己的活動'],
    questions: [
      ['details','listening','辨認昨日活動及發生地點','說話者昨天在哪裡見到朋友？','I went to the market yesterday. I met my friend at the café inside the market.','市場裡的咖啡店。',['市場裡的咖啡店。','火車站。','朋友家裡。'],'at the café inside the market 完整標出見面地點。'],
      ['tense','writing','為已完成的到訪寫出不規則過去式','填入 go 或 went。','Last Sunday I ___ to the park.','went',[],'Last Sunday 是過去時間，go 的過去式為 went。'],
      ['reference','reading','辨認 there 回指的地點','第二句的 there 是哪裡？','We visited the zoo on Saturday. We saw three elephants there.','動物園。',['動物園。','星期六。','大象的照片。'],'there 回指第一句的 the zoo，與看到大象的位置相連。'],
      ['reply','reading','選擇能延續週末對話的結尾','朋友已分享自己做了甚麼。你寫完自己的近況後，哪句適合請他多說一些？','','Did you enjoy your trip?',['Did you enjoy your trip?','Did you enjoyed your trip?','Where is my ticket now?'],'第一句以 did 加原形 enjoy 詢問旅遊感受，與對方的訊息相接。'],
      ['complete','reading','找出同時包含時間、地點和活動的短訊','哪則短訊提供完整的三項資訊？','','On Sunday I played tennis at the park.',['On Sunday I played tennis at the park.','I went somewhere last weekend.','I really liked it.'],'On Sunday 是時間，at the park 是地點，played tennis 是活動。']
    ]
  });

  add({
    id: 'b1-background-and-interruption', level: 'B1', module: 'grammar', cat: 4,
    title: '用過去進行式描述故事背景及插入事件',
    objective: '用 was 或 were 加 -ing 描述當時正在進行的動作，搭配過去簡單式說明其中發生的事件。',
    notes: 'I was reading 先構成當時的背景，when the phone rang 再交代一個在其間發生的事。可把 when 子句放句首或句尾。兩個動作若都在同一段時間持續，也可用 while 加過去進行式。',
    example: 'While I was cooking, the lights went out.',
    speaking: ['說一件昨天發生的事：你正走回家時被同學叫住。接著描述你當時還在做甚麼。', '用過去進行式交代背景', '用過去簡單式交代發生的事件'],
    writing: ['寫兩句：你正在準備晚餐時停電，當時家人正在找手電筒。', 'I was making dinner when the power went out. My family were looking for a torch.', '區分持續背景和停電事件', '主語與 was 或 were 配合'],
    questions: [
      ['background','listening','從敘事找出插入事件前已在進行的動作','電話響的時候，發言者正在做甚麼？','I was making tea when the phone rang. I turned off the kettle before I answered it.','泡茶。',['泡茶。','已經接電話。','正在關公車門。'],'was making tea 是電話響時的背景，answered 出現在後面的事件。'],
      ['be','writing','在複數背景主語下選擇過去進行式助動詞','填入 was 或 were。','The children ___ playing when the rain started.','were',[],'children 為複數，因此以 were playing 描述當時的背景。'],
      ['relation','reading','分辨同時重疊與先後完成','從 I was writing an email when the alarm went off 可知道甚麼？','','警報響時，我尚在寫信。',['警報響前，我早已寫完信。','我接到警報後才第一次開始寫信。','警報響時，我尚在寫信。'],'was writing 表示動作在警報響起時仍在進行，未說是否完成。'],
      ['event','reading','辨認在背景中發生的短事件','哪一項是句中的插入事件？','While we were waiting for the bus, a cyclist fell.','一位騎士摔倒。',['正在等車。','一位騎士摔倒。','公車一路開到終點。'],'were waiting 是當時的背景，fell 呈現其間發生的事件。'],
      ['simultaneous','reading','選擇表示兩項動作同時在進行的句子','已知兩個動作在同一段時間持續，哪句最直接保留這個關係？','','While Jo was reading upstairs, Kai was practising the piano.',['While Jo was reading upstairs, Kai was practising the piano.','Jo finished reading before Kai began practising.','Kai practised yesterday and Jo read on another day.'],'兩個過去進行式經 while 連接，說明同段時間內的兩個持續動作。']
    ]
  });

  add({
    id: 'b2-whether-before-an-infinitive', unitId: 'b2-embedded-question-order', level: 'B2', module: 'grammar', cat: 4,
    title: '在間接疑問中使用 whether to 與 whether or not',
    objective: '用 whether to 表達尚未選定的行動，並區分 whether or not 與由 if 引出的條件。',
    notes: 'I’m not sure whether to wait 表示在等或不等之間尚未決定。whether 可放在 to 加動詞原形前，if 通常不放在這個位置。whether or not 可把兩種可能寫全。If the train is late, we’ll call 則是依列車是否遲到而採取行動的條件。',
    example: 'We haven’t decided whether to wait for the bus or take a taxi.',
    speaking: ['告訴同伴你還未決定要等公車還是走路，再說若下雨你會如何做。', 'whether to 描述選擇', 'if 子句交代之後的條件'],
    writing: ['將 I don’t know. Should I call now or wait until tomorrow? 改寫成一句英文。', 'I don’t know whether to call now or wait until tomorrow.', '用 whether to 包入選擇', '保留兩個時段選項'],
    questions: [
      ['choice','listening','辨認發言者尚未決定的兩個選項','錄音中還有哪些選擇未定？','We haven’t decided whether to eat here or take the food home. We’ll ask how long the wait is first.','在這裡吃，或帶回家。',['在這裡吃，或帶回家。','先付錢，或改天回來。','坐在窗邊，或坐在門旁。'],'whether to eat here or take the food home 提出兩項待決選擇。'],
      ['infinitive','writing','為不定詞前的間接疑問選用適當連接詞','填入 whether 或 if。','I’m not sure ___ to sign the form yet.','whether',[],'whether to sign 可表示尚未決定是否簽署。if 不直接接這種不定詞結構。'],
      ['or-not','reading','辨認是否已承諾其中一種選擇','哪句表示對方仍未決定是否參加？','','They haven’t decided whether or not to attend.',['They haven’t decided whether or not to attend.','They’ve agreed to attend.','They’ve agreed not to attend.'],'haven’t decided 加 whether or not 保留正反兩個選項。'],
      ['difference','reading','區分條件句和正在考慮的動作','哪句表示若有條件達成，之後便會打電話？','','If the delivery is late, I’ll call.',['If the delivery is late, I’ll call.','I’m deciding whether to call.','I’m not sure whether or not to call.'],'第一句由 if 引出會觸發回電的條件。另外兩句是尚未決定是否致電。'],
      ['combine','reading','選擇可以保留原文二選一的改寫','原文是 Should we postpone the talk or cancel it? 改寫成 We haven’t decided…，哪句合適？','','We haven’t decided whether to postpone the talk or cancel it.',['We haven’t decided whether to postpone the talk or cancel it.','We haven’t decided if to postpone the talk or cancel it.','We’ve decided to postpone and cancel the talk.'],'whether to 引出兩個選項。第三句改變未決定的狀態，且把二選一寫成兩項都做。']
    ]
  });

  add({
    id: 'c1-handover-confirm-accountability', unitId: 'c1-handover-priorities', level: 'C1', module: 'speaking', cat: 1,
    title: '用覆述確認口頭交接的負責人與替代安排',
    objective: '在接手口頭交接時重述已接受的工作、責任和期限，再核對未能完成時的替代人選。',
    notes: '以 Let me check I’ve got this right 引出覆述。把「我負責甚麼」「何時完成」及「何種情況下交給誰」分開。若只是待確認的建議，要求明確同意後才把它寫成已分派的任務。',
    example: 'Let me check I’ve got this right. I’ll call the supplier by noon. If I can’t reach them, I’ll ask Sam to follow up.',
    speaking: ['接手一項限時工作：你要在中午前聯絡供應商，未聯絡上才請 Sam 接手。覆述一次並請交接者確認。', '負責人和期限明確', '以條件句限定替代安排', '以短問句核對一致性'],
    writing: ['把交接寫成兩句：你要在下午兩點前傳名單；若收件人未確認收到，就通知 Alex。', 'I’ll send the list by two. If the recipient hasn’t confirmed receipt, I’ll let Alex know.', '說清負責人及截止時間', '保留通知 Alex 的條件'],
    questions: [
      ['ownership','listening','找出覆述後獲得確認的責任','Sam 在甚麼情況下介入？','Let me check I’ve got this right. I’ll call the supplier by noon. If I can’t reach them, I’ll ask Sam to follow up. Is that correct?','說話者聯絡不上供應商時。',['說話者聯絡不上供應商時。','不論結果，Sam 須在中午前先打電話。','Sam 會直接取消訂單。'],'if 限制 Sam 接手的時機。說話者是先聯絡供應商的人。'],
      ['repeat','reading','選擇包含人、事、期限的簡短覆述','對方交代：你今天四點前把附檔寄給 Jo。哪一則覆述保留必要資訊？','','I’ll send the attachment to Jo by four today, correct?',['I’ll send the attachment to Jo by four today, correct?','Jo will send me the attachment sometime tomorrow.','We’ll deal with the attachment later.'],'第一句保留由誰送、收件人、物品及期限，也允許對方核對。'],
      ['condition','writing','用條件詞引出備案','填入 If 或 Since，讓備案僅在 Nina 不在時啟動。','___ Nina is unavailable, ask Omar to approve the form.','if',[],'If 表達尚未確定是否成立的條件。Since 用於給出原因，會把不在當成已知情況。'],
      ['resolve','reading','在責任不清時提出能解決歧義的問題','交接者只說 We need to call the venue。哪句能釐清人選？','','Am I making that call, or are you?',['Am I making that call, or are you?','Why are venues often expensive?','I’ve already called everyone.'],'第一句直接核對誰是實際負責人。原句的 we 沒有指定單一人選。'],
      ['tentative','reading','確認建議尚未成為正式分派','主持人說 We could ask Lee to take this on，但 Lee 不在場。哪句可安全記入交接？','','Lee has been suggested as a possible owner; this still needs confirmation.',['Lee has been suggested as a possible owner; this still needs confirmation.','Lee has accepted the task.','Lee completed the task yesterday.'],'could ask 表示提議，尚未確認 Lee 接手。']
    ]
  });

  add({
    id:'a1-point-to-things',level:'A1',module:'grammar',cat:4,title:'用 this、that、these 和 those 指物',
    objective:'用距離和單複數選擇指示詞。',notes:'this、these 指較近的事物；that、those 指較遠的事物。this 和 that 配單數，these 和 those 配複數。',
    example:'This pen is mine. Those books on the far shelf are yours.',
    speaking:['拿起一枝筆，再指遠處兩本書。','近處單數使用 this','遠處複數使用 those'],
    writing:['寫句子指自己手上的照片，再指遠處兩張海報。','This photo is mine. Those posters are new.','單複數正確','距離清楚'],
    questions:[
      ['near','listening','辨認靠近說話者的複數物品','說話者手上拿了甚麼？','These gloves here in my hands are mine. That scarf by the door is yours.','手套',['圍巾','手套','帽子'],'these gloves 及 in my hands 同時指向說話者手中的複數物品。'],
      ['distance','reading','依距離區分兩個單數指示詞','哪句自然指遠處的門？','','That door over there is locked.',['This door next to me is locked.','That door over there is locked.','These doors next to me are locked.'],'that 和 over there 都指遠的一扇門。'],
      ['plural','writing','按近距離及複數選詞','填入 this 或 these。','I’m holding two keys. ___ keys are for the office.','these',[],'keys 是複數，而且在手邊，因此用 these。'],
      ['verb','reading','配對遠處複數及 be 動詞','哪句搭配正確？','','Those boxes are heavy.',['Those boxes are heavy.','Those boxes is heavy.','That boxes are heavy.'],'those 和 are 都與複數 boxes 搭配。'],
      ['reply','reading','依回應辨認買家指的是哪件物品','顧客接過手邊的杯子。哪句能問這個杯子的價格？','','How much is this cup?',['How much is this cup?','How much are those cups by the door?','Where is that cup over there?'],'this cup 指顧客手邊的一個杯子，how much 問價格。']
    ]
  });

  add({
    id:'a2-cheaper-than',level:'A2',module:'grammar',cat:4,title:'用 -er 和 more 作簡單比較',
    objective:'以 than 寫清楚比較兩項物品的價格、大小或舒適程度。',notes:'不少單音節形容詞加 -er，例如 cheap → cheaper。許多較長的形容詞用 more，例如 more comfortable；good 的比較級是 better。',
    example:'The blue chair is cheaper than the red one, but the red chair is more comfortable.',
    speaking:['比較兩杯不同價錢的飲料，選一杯並說理由。','兩樣物品明確','使用 cheaper than 或 more expensive than'],
    writing:['寫兩句比較房間：A 較大，B 較安靜。','Room A is bigger than Room B. Room B is quieter.','比較方向正確','用合適比較級'],
    questions:[
      ['price','listening','辨認較便宜的選項','哪張票較便宜？','The day ticket is cheaper than the evening ticket. It costs six pounds.','白天票',['白天票','晚間票','兩張一樣'],'cheaper than 將比較方向由白天票指向晚間票。'],
      ['long','writing','為較長形容詞加上比較標記','填入 more 或 most。','This seat is ___ comfortable than my old seat.','more',[],'比較兩張椅子時用 more comfortable than。'],
      ['direction','reading','從比較句反推另一方大小','原文說 The kitchen is smaller than the living room。哪句也正確？','','The living room is bigger than the kitchen.',['The living room is bigger than the kitchen.','The kitchen is bigger than the living room.','The rooms are the same size.'],'交換比較兩方時，smaller 相應變為 bigger。'],
      ['irregular','reading','辨認 good 的不規則比較級','哪句正確說明第二張地圖較好？','','The second map is better than the first.',['The second map is better than the first.','The second map is gooder than the first.','The second map is best than the first.'],'good 的比較級為 better；best 為最高級。'],
      ['criterion','reading','分清價格和速度兩個準則','哪項可由原句得知？','The bus is slower than the train but cheaper.','公車較慢也較便宜。',['公車較慢也較便宜。','公車較快且較貴。','公車和列車的速度一樣。'],'slower 交代速度，cheaper 交代價格，兩者的比較對象都是列車。']
    ]
  });

  add({
    id:'a2-possessive-pronouns',level:'A2',module:'grammar',cat:4,title:'區分 my bag 和 mine',
    objective:'使用所有格限定詞修飾名詞，以所有格代詞在不重複名詞時說明歸屬。',notes:'my、your、her、our 後面接名詞。mine、yours、hers、ours 可單獨代替整個名詞片語。his 可以兩用，如 his coat 或 The coat is his。',
    example:'This is my umbrella. The small blue one is hers.',
    speaking:['和同伴分辨兩個外觀不同的袋子是誰的。','至少用一次 my 或 your 加名詞','至少用一次 mine 或 yours 單獨回答'],
    writing:['寫兩句說你找到自己的紅外套，不是 Jo 的藍外套。','I found my red coat. The blue one is hers, not mine.','限定詞後有名詞','代詞不再附上名詞'],
    questions:[
      ['owner','listening','依對話找出物品的物主','藍色的包是誰的？','The black bag is mine. The blue one belongs to Hana. It’s hers.','Hana 的',['Hana 的','說話者的','主人不明'],'belongs to Hana 及 hers 都指向 Hana。'],
      ['standalone','writing','填入可以單獨使用的所有格','填入 my 或 mine。','Is this your hat? Yes, it’s ___.','mine',[],'後面沒有名詞，由所有格代詞 mine 代替 my hat。'],
      ['before-noun','reading','辨認名詞前正確的所有格形式','哪句可以表達這是我們的座位？','','These are our seats.',['These are our seats.','These are ours seats.','These seats are our.'],'our 可直接接 seats；ours 則單獨使用。'],
      ['his','reading','確認 his 能否不重複名詞','This scarf is his 和哪句意思相同？','','This is his scarf.',['This is his scarf.','This is him scarf.','This is her scarf.'],'his 可在名詞前也可單獨使用，兩句都指同一位男性的圍巾。'],
      ['reference','reading','由前文辨認 yours 替代哪個名詞組','yours 在此表示甚麼？','I have my key. Is that yours on the shelf?','你的鑰匙',['你的鑰匙','我的架子','大家的鑰匙'],'前句談鑰匙，yours 等於 your key。']
    ]
  });

  add({
    id:'b1-real-first-conditional',level:'B1',module:'grammar',cat:4,title:'用第一類條件句說明可行的備案',
    objective:'用 if 加現在式及主句 will 說明可能條件與後續行動。',notes:'常見型態是 If it rains, we’ll move inside。if 子句用現在式，主句交代將來安排。雖然兩部分談未來，這個型態一般不在 if 後加 will。',
    example:'If the hall is free, we’ll hold the meeting there.',
    speaking:['為戶外活動提出雨天備案，再說沒有下雨時在哪裡集合。','條件與結果配對','使用 if 加現在式'],
    writing:['寫一句通知：如果六點前到不了，請寄訊息給 Mina。','If you can’t get here by six, please message Mina.','具體交代條件','說清楚應做的下一步'],
    questions:[
      ['plan','listening','找出備案觸發條件','甚麼情況下聚會會移到室內？','If it rains at lunchtime, we’ll move the picnic into the hall. Otherwise we’ll eat outside.','午餐時間下雨。',['午餐時間下雨。','有人遲到。','室外一直晴朗。'],'if it rains at lunchtime 設定改室內的條件。'],
      ['form','writing','在 if 子句使用現在式','填入 arrives 或 will arrive。','If Sam ___ before eight, we’ll start together.','arrives',[],'未來可能條件的常見型態是 if 加現在式，will 在後方主句。'],
      ['reverse','reading','不把可能條件當成定案','從 If the trainer is free, we’ll meet on Thursday 可確定哪件事？','','週四見面取決於訓練者是否有空。',['週四見面取決於訓練者是否有空。','週四見面已不受其他條件影響。','訓練者一定沒空。'],'if 清楚保留條件，並未告知對方是否有空。'],
      ['rewrite','reading','交換子句順序但保留原條件','哪句與 If the library closes early, I’ll study at home 意思一致？','','I’ll study at home if the library closes early.',['I’ll study at home if the library closes early.','The library will close early if I study at home.','I’ll study at home even when the library stays open.'],'可移動條件子句的位置，但不應互換條件與結果。'],
      ['action','reading','依已實現的條件選出指令','通知寫 If the door is locked, call reception。你到場發現門鎖著，應做甚麼？','','致電接待處。',['致電接待處。','留在門外不聯絡任何人。','依照通知取消所有預約。'],'條件已成立，主句 call reception 是指定行動。']
    ]
  });

  add({
    id:'b1-ask-for-more-time',level:'B1',module:'register',cat:1,title:'提出延期請求並說清楚新期限',
    objective:'用簡短理由、具體日期與請求用語請對方考慮延長期限。',notes:'先說明目前截止點及問題，再詢問能否延到新的時點。Could I have until Friday? 是請求。I’ll send it on Friday 只宣告將來動作，若尚未延期，不宜當成對方已批准。',
    example:'The file is due today, but I’m still checking two figures. Could I have until tomorrow morning?',
    speaking:['請同伴同意把作業延到明早，說明還要核對一個名字。','請求而非宣告','給出具體時間及原因'],
    writing:['寫短訊給主持人，說明資料仍待確認，詢問能否在週五中午交。','I’m still waiting for confirmation. Would it be possible to send the final figures by noon on Friday?','原因與請求清楚','新期限明確'],
    questions:[
      ['new-deadline','listening','從請求抓取新的具體交付時點','請求者希望延至何時？','I’m still checking the last figure. Could I have until three tomorrow afternoon to send the report?','明天下午三點。',['今天下午三點。','明天下午三點。','明天整天但未說時刻。'],'until three tomorrow 交代新的最晚時間。'],
      ['request','reading','分辨提出請求和自行更改期限','哪句真正請對方同意延期？','','Would it be possible to have until Friday?',['Would it be possible to have until Friday?','I won’t send it until next month.','I have already changed the deadline.'],'第一句詢問可行性，留給對方決定空間。'],
      ['time','writing','在延期請求中填上新截止點的介詞','填入 until 或 since。','Could we have ___ noon tomorrow to finish the checks?','until',[],'until 指允許延續到明天中午，since 會指從過去某時起算。'],
      ['pending','reading','分辨等待批准與已同意延期','對方說 I’ll check with the manager。此時可以確定甚麼？','','延期尚未獲准。',['延期尚未獲准。','延期已獲准。','經理已縮短原期限。'],'check with 表示會詢問，沒有當場核准或拒絕。'],
      ['reason','reading','挑選能向對方說明延期必要性的理由','哪句最直接說明仍需一天才能提供可靠數字？','','The last two totals don’t match, and I need to check the source files.',['The last two totals don’t match, and I need to check the source files.','The report exists.','A week has seven days.'],'第一句說明未完事項及要做的核對，與額外時間直接相關。']
    ]
  });

  add({
    id:'a1-read-room-numbers',level:'A1',module:'reading',cat:1,title:'從門牌與簡單指示找房間',
    objective:'在樓層標示及短便條中將房號、樓層與目的地配對。',notes:'Room 12 是房號，Floor 2 是樓層。找房時要按標示查看整個數字，並分辨 on the second floor 和 next to the stairs。',
    example:'Room 12 is on the second floor, next to the stairs.',
    speaking:['請同伴依房號及樓層找教室。','說出房號','用 on 說明樓層'],
    writing:['寫便條說十二號室在二樓、靠近樓梯。','Room 12 is on the second floor, by the stairs.','房號正確','樓層與位置清楚'],
    questions:[
      ['floor','listening','從口頭提示分辨房號數字與樓層','十六號室在哪一層？','Room sixteen is on the second floor. Room six is downstairs.','二樓',['二樓','六樓','十六樓'],'Room sixteen 是房號；the second floor 是其樓層。'],
      ['where','reading','比對兩層標示判斷目的地','要到十三號室應去哪裡？','Floor 1: Rooms 1–10. Floor 2: Rooms 11–20.','二樓',['一樓','二樓','十三樓'],'13 在 11 到 20 的範圍，對應二樓。'],
      ['on','writing','寫出樓層前自然的介詞','填入 on 或 at。','My classroom is ___ the first floor.','on',[],'on the first floor 指在第一層。'],
      ['landmark','reading','由便條辨認等候地點','便條指示在哪裡等？','Wait outside Room 8, next to the lift.','八號室外、電梯旁',['八號室外、電梯旁','電梯裡面','八號室裡面'],'outside 和 next to 說明在房外，靠近電梯。'],
      ['check','reading','選擇能糾正房號抄錯的便條','對方把 Room 14 寫成 Room 40。哪句清楚糾正？','','Room fourteen, not room forty.',['Room fourteen, not room forty.','Floor fourteen, not room forty.','Room forty on floor fourteen.'],'fourteen 是 14，forty 是 40。兩者均指房號。']
    ]
  });

  add({
    id:'a2-quantify-remaining-supplies',level:'A2',module:'grammar',cat:4,title:'用 a few 和 a little 說剩餘物品',
    objective:'依可數複數和不可數名詞選用 a few 與 a little，避免把少量說成沒有。',notes:'a few cups 表示幾個杯子，a little water 表示一點水。若要精確計算水，可說 two bottles of water。',
    example:'There are a few cups left, and there is a little water in the jug.',
    speaking:['向同伴交代野餐只剩幾個杯子和一點水。','正確區分 cups 與 water','說清楚仍有剩下'],
    writing:['寫便條：有幾條毛巾，還有一點肥皂。','There are a few towels and a little soap left.','複數 towels 前用 a few','不可數 soap 前用 a little'],
    questions:[
      ['remaining','listening','分辨液體與可數物品還剩多少','容器裡還剩甚麼？','There are a few cups on the table and a little juice in the jug.','一點果汁',['一點果汁','幾個杯子','沒有果汁'],'a little juice in the jug 描述容器內仍有少量果汁。'],
      ['count','writing','在不可數食材前選擇適當數量詞','填入 a few 或 a little。','There is ___ rice left for lunch.','a little',[],'rice 在此為不可數，使用 a little。'],
      ['countable','reading','選出適合可數複數的句子','哪句說「我們還有幾個盤子」？','','We still have a few plates.',['We still have a few plates.','We still have a little plates.','We have no plates left.'],'plates 是可數複數，a few 指仍有幾個。'],
      ['not-zero','reading','判斷「少量」和「完全沒有」的差異','There’s a little milk left 表示甚麼？','','牛奶不多，但仍有剩。',['牛奶不多，但仍有剩。','牛奶一滴都不剩。','牛奶正好兩公升。'],'a little 交代少量，未指定精確容量。'],
      ['unit','reading','選出可計數的容器單位','想說有兩瓶水，哪句自然？','','We have two bottles of water.',['We have two bottles of water.','We have two water.','We have a few water.'],'用 bottles 計數，water 則保持不可數形式。']
    ]
  });

  add({
    id:'b1-reported-request',level:'B1',module:'mediation',cat:1,title:'用 ask someone to 轉達請求',
    objective:'把別人的請求轉告正確的執行者，保留所要做的事和期限。',notes:'ask someone to do something 可以轉述請求。否定用 ask someone not to do something。轉述時不要把請求寫成已經完成。',
    example:'Mia asked me to send the list before lunch.',
    speaking:['轉達 Mia 請你明天帶地圖，並請同伴幫你記住。','姓名及執行者正確','保留明天的期限'],
    writing:['把 Jo 對 Alex 說的 Please don’t close the window 改成轉述。','Jo asked Alex not to close the window.','ask 後指出對象','not to 保留否定'],
    questions:[
      ['assignee','listening','辨別發出請求者和執行者','誰被請託去核對地址？','Mina asked me to check the address before noon. She’ll send the parcel afterwards.','說話者',['Mina','說話者','送貨員'],'asked me to check 表示說話者要核對；Mina 會在之後寄件。'],
      ['pattern','writing','補出 ask 後的動詞結構','填入 to 或 for。','He asked us ___ bring our identity cards.','to',[],'ask us to bring 使用受詞加不定詞表達請求。'],
      ['negative','reading','辨認否定請求是否被忠實轉述','原文說 Don’t open the side door, Kai。哪個轉述合適？','','She asked Kai not to open the side door.',['She asked Kai not to open the side door.','She asked Kai to open the side door.','Kai asked her to open the side door.'],'not to 保留禁止的動作，Kai 仍是收到請求的人。'],
      ['status','reading','分辨已提出請求和已完成','Mira asked Jo to book the room。現在可以確定甚麼？','','Mira 向 Jo 提出訂房請求。',['房間已訂好。','Mira 向 Jo 提出訂房請求。','Jo 已拒絕。'],'asked 只證明有人提出請求，尚不知 Jo 是否執行。'],
      ['deadline','reading','在摘要中保留期限與行動','哪則轉述保留兩項資訊？','“Lee, please email me the list by noon,” said Asha.','Asha asked Lee to email the list by noon.',['Asha asked Lee to email the list by noon.','Lee asked Asha to email the list after noon.','Asha said the list had been emailed.'],'第一句保留請求方向、寄清單和中午前的期限。']
    ]
  });

  add({
    id:'b2-even-if-even-though',level:'B2',module:'discourse',cat:1,title:'區分即使可能發生與已知事實的讓步',
    objective:'用 even if 表達假設中的逆境，用 even though 引入已知或視為成立的對比事實。',notes:'Even if it rains 支持在下雨的假設下仍做某事。Even though it rained 承認實際下雨，而後描述結果。檢查句子是否已確認前提，再選連接詞。',
    example:'Even if the price rises, we’ll go ahead. Even though the price rose last year, the team stayed within budget.',
    speaking:['說明即使預算下調仍要保留哪一部分計畫，再說去年確曾下調卻保住哪項工作。','前一段為假設','後一段承認既有事實'],
    writing:['用英文寫一句：即使對方不答覆，我們仍會照原定時間出發。','Even if they don’t reply, we’ll leave at the planned time.','保留尚未發生的條件','結果獨立於對方是否答覆'],
    questions:[
      ['hypothesis','listening','辨認結果不因假設條件改變','是否已確認付款會延誤？','Even if the payment arrives late, we’ll keep the place open. We don’t yet know when it will arrive.','尚未確認。',['尚未確認。','已確認到款。','已確認一定延誤。'],'even if 提出假設，後句還明說到款時間未知。'],
      ['actual','writing','為已確認事實選擇讓步連接詞','現場已確認停電。填入 even though 或 even if。','___ the power went out, the event continued.','even though',[],'even though 承認實際停電，再呈現事件照常的對比。'],
      ['paraphrase','reading','用不同句式保留對逆境的無條件立場','哪句與 Even if they object, we’ll publish the findings 意思接近？','','We’ll publish the findings whether or not they object.',['We’ll publish the findings whether or not they object.','We’ll publish only if they object.','They have already objected, so we won’t publish.'],'whether or not 表示兩種情況都會發布。'],
      ['evidence','reading','分辨兩句對前提成立與否的承諾','哪一句把低出席率當成已知事實？','','Even though attendance was low, the organisers called the trial a success.',['Even though attendance was low, the organisers called the trial a success.','Even if attendance is low next week, the trial will go ahead.','Attendance may not be low.'],'第一句承認低出席率已發生，第二句仍是未來假設。'],
      ['edit','reading','修正把假設錯寫成已發生事實的摘要','原文 Even if the main desk closes, the side desk will stay open。哪句忠實？','','主櫃檯若關閉，側櫃檯仍會開放。',['主櫃檯若關閉，側櫃檯仍會開放。','主櫃檯已經關閉。','側櫃檯只會在主櫃檯開放時開放。'],'原文未保證主櫃檯會關，側櫃檯照常開放是給出的後續安排。']
    ]
  });

  add({
    id:'c1-reconcile-meeting-minutes',level:'C1',module:'writing',cat:1,title:'將會議討論寫成決議與待辦紀錄',
    objective:'依據會議用語分別記錄已同意事項、未表決提議及有期限的待辦。',notes:'agreed to 表示已同意採取某項行動；proposed 表示桌上有提議；deferred 表示延後決定。紀錄要記下責任人及期限，但不可把討論過的日期寫成已批准的日期。',
    example:'The group agreed to collect more data. It deferred a decision on opening hours until June.',
    speaking:['口頭摘要一次會議：小組已同意再收集數據，延長營業時間仍待表決。','已定事項與提議分開','指定下一次核對時間'],
    writing:['將「小組討論合併櫃檯但尚未表決；Jo 週四前完成成本估算」寫為兩句會議紀錄。','The group discussed merging the desks but did not vote on it. Jo will complete the cost estimate by Thursday.','沒有誤寫成已批准合併','有責任人及期限'],
    questions:[
      ['agreed','listening','在提議與已同意工作之間辨認決議','會議目前達成了哪項共識？','We discussed extending the opening hours but didn’t approve a change. We agreed that Sam would collect visitor numbers by Friday.','由 Sam 週五前整理訪客數。',['立即延長營業時間。','由 Sam 週五前整理訪客數。','取消訪客統計。'],'agreed that 引出有共識的待辦。didn’t approve 排除營業時間已變。'],
      ['verb','writing','選擇表示延後表決的紀錄動詞','填入 deferred 或 approved。','The group ___ the decision until next month; no vote was taken today.','deferred',[],'deferred 表示延後。沒有表決，不能用 approved。'],
      ['source','reading','區分個人建議與集體決議','哪則紀錄保留說話來源及狀態？','Lena proposed an online form. The chair invited comments, and no decision was taken.','Lena 提議線上表格，會議未作決定。',['會議批准使用線上表格。','Lena 提議線上表格，會議未作決定。','主席拒絕評論並取消一切表格。'],'proposed 是個人提案；no decision 明確排除核准。'],
      ['owner','reading','挑選可追蹤責任與期限的待辦記錄','原文是 Ben will revise the notice by noon on Tuesday。哪則簡記足以執行？','','Ben to revise the notice by Tuesday noon.',['Ben to revise the notice by Tuesday noon.','A notice was discussed.','Tuesday meeting moved.'],'第一句包含人、動作和截止時刻。其他選項遺漏或更動了這些資訊。'],
      ['uncertain','reading','不把暫訂日期寫成確定的下一步','Meeting provisionally scheduled for 5 May 應如何記錄？','','5 月 5 日是暫定日期，仍須確認。',['5 月 5 日已最終確認。','5 月 5 日是暫定日期，仍須確認。','會議已永久取消。'],'provisionally 標示暫定，不代表已核實或取消。']
    ]
  });

  add({
    id:'a1-store-label-size-colour',level:'A1',module:'reading',cat:1,title:'讀懂衣物標籤的尺寸、顏色和價格',
    objective:'從簡短價籤核對指定的衣物及其尺寸、顏色、售價。',notes:'Size 是尺寸，colour 是顏色，price 是價格。兩件商品同色時，仍要核對尺寸。sale price 是折扣後標價。',
    example:'Blue shirt. Size M. Price £12.',
    speaking:['用英文幫同伴找一件中碼藍襯衫，說出售價。','說出尺寸加顏色','說出售價'],
    writing:['依標籤寫藍色、中碼、十二英鎊的短便條。','Blue shirt, size M, £12.','三項資訊齊全','幣別清楚'],
    questions:[
      ['description','listening','從店員說明找出指定尺寸','哪件是中碼？','The blue shirt is medium. The red shirt is small.','藍襯衫',['藍襯衫','紅襯衫','兩件都是小碼'],'medium 與 blue shirt 對應，紅色的尺寸為 small。'],
      ['compare','reading','同時比對尺寸和顏色','要買大碼紅外套，應選哪一件？','A: Red, size M. B: Blue, size L. C: Red, size L.','C',['A','B','C'],'C 同時是紅色和 size L。A 顏色符合但尺寸不對，B 則顏色不對。'],
      ['label','writing','填寫價籤欄位名稱','用 price 或 colour 填空。','The ___ is £15.','price',[],'£15 是金額，應使用 price。'],
      ['sale','reading','選出目前應支付的標價','目前標示要付多少？','Original price £20. Sale price £14.','十四英鎊',['二十英鎊','十四英鎊','三十四英鎊'],'sale price 是折扣後標價，原標價不是現在應付金額。'],
      ['ask','reading','找出未標出的必要資訊','標籤寫 Green, £18。若想確認是否合穿，還該問甚麼？','','What size is it?',['What size is it?','What colour is it?','How much is it?'],'標籤已給顏色與價格，但未說尺寸。']
    ]
  });

  add({
    id:'a2-ask-about-last-time',level:'A2',module:'grammar',cat:4,title:'用 did 問過去發生的事',
    objective:'用 Did you… 和 What did you… 詢問過去事實，並保持 did 後的動詞原形。',notes:'Did you go? 問是否發生；Where did you go? 詢問地點。did 已經標示過去，後續動詞通常用原形。回答則可使用 Yes, I did 或 I went to …。',
    example:'Where did you go after class? I went to the library.',
    speaking:['問同伴昨天去了哪裡、和誰去。','使用兩個過去式問題','did 後用原形'],
    writing:['寫出「她昨晚有打電話給你嗎？」和「她說了甚麼？」。','Did she call you last night? What did she say?','保留昨晚時點','call 和 say 為原形'],
    questions:[
      ['where','listening','從答話抓出被問及的過去地點','答話者昨天去了哪裡？','Where did you go after work yesterday? I went to the library.','圖書館',['圖書館','電影院','公園'],'went to the library 明確交代去過的地方。'],
      ['base','writing','在 did 後寫出不規則動詞原形','填入 see 或 saw。','What did you ___ at the zoo?','see',[],'did 已標過去，在問句中用原形 see。'],
      ['kind','reading','分辨要求時間和要求肯否的問句','哪一句問具體到達時間？','','When did you arrive?',['When did you arrive?','Did you arrive early?','Who arrived with you?'],'When 要求時間資訊；Did you arrive early 是是否早到，Who 問人物。'],
      ['answer','reading','用過去式短語回答 did 問句','Did you call yesterday? 的自然肯定短答是哪句？','','Yes, I did.',['Yes, I did.','Yes, I do.','Yes, I am.'],'答覆沿用助動詞 did。do 不符合這個過去式問題。'],
      ['who','reading','辨認詢問動作者時不必加 did 的情況','你想問誰寄了訊息，而不是某人寄給誰。哪句正確？','','Who sent the message?',['Who sent the message?','Who did you send the message to?','Did you send the message yesterday?'],'第一句 who 是 sent 的主語，直接問執行者。']
    ]
  });

  add({
    id:'b1-finished-past-time',unitId:'b1-since-for-durations',level:'B1',module:'preposition',cat:3,title:'用 from…to… 標示已結束的期間',
    objective:'用 from…to… 交代已結束期間的兩個端點，和 since 所述的起點作區分。',notes:'from April to June 同時給開始與終止時點，搭配過去式可交代已結束的時間。since April 只給開始點，配現在完成式常表示延續至今。for three months 則只提供長度。',
    example:'I worked there from April to June. I’ve worked at my new job since July.',
    speaking:['告訴同伴舊工作何時開始、何時結束，以及何時開始現在的工作。','從何時到何時明確','since 用於延續至今的起點'],
    writing:['用英文寫舊泳池四月至六月關閉，新泳池從七月起已開放。','The old pool was closed from April to June. The new pool has been open since July.','保留已結束的舊期間','區分新狀態的開始點'],
    questions:[
      ['interval','listening','找出過去工作已結束的端點','在商店的工作何時結束？','I worked at the shop from February to May. I started working at the café in June.','五月。',['二月。','五月。','六月。'],'to May 指舊工作的終點。六月開始的是另一份工作。'],
      ['pair','writing','補完表示兩個時間界線的組合','填入 to 或 since。','The exhibition ran from March ___ July.','to',[],'from … to … 連接開始及終了時間。'],
      ['choice','reading','選出只有起點、並延續至今的寫法','你去年九月開始上班，現在還在該處。哪句合適？','','I’ve worked there since September.',['I’ve worked there since September.','I worked there from September to October.','I worked there for two days last spring.'],'since 加開始月份，與現在完成式同用時可表達目前仍然有效。'],
      ['quantity','reading','辨認只給長度而未標出端點的文字','哪句只告知時長，沒說開始或結束的月份？','','The project lasted for five months.',['The project lasted for five months.','The project lasted from June to October.','The project started in June.'],'for five months 是時長。其他句子提供端點資訊。'],
      ['closure','reading','核對已過期間和目前開放狀態','從告示可知道甚麼？','The gallery was closed from January to March. It reopened in April.','館方四月重新開放。',['館方四月重新開放。','館方從一月至今一直關閉。','館方三月重新開放。'],'reopened in April 明確給出關閉後的狀態與時間。']
    ]
  });

  add({
    id:'c2-quantifiers-and-domain',level:'C2',module:'grammar',cat:4,title:'區分逐一分配與全體共用的量化範圍',
    objective:'比較 every reviewer chose a report、all reviewers chose the same report 和 each reviewer chose a different report 所支持的推論。',
    notes:'Every reviewer chose a report 保證每人有選擇，但不保證選的是同一份或不同份。the same report 可明確表示共同一份，a different report 可明確要求每人不同。若報告要進行配對或計數，避免只靠語境猜測。',
    example:'Every reviewer chose a report. Two reviewers chose the same report, so the number of distinct reports was smaller than the number of reviewers.',
    speaking:['解釋為甚麼十名評審每人選了一份，仍不代表有十份不同的報告。','區別每人一份與不同份數','提出可消除歧義的重述'],
    writing:['把 Everyone received a code 改成兩句，一句明確說所有人收到同一個共用碼，一句明確說每人得到獨一的碼。','Everyone received the same code. Each person received a unique code.','兩句分別明示共用及唯一','沒有暗示同一批人同時符合兩種互斥情況'],
    questions:[
      ['shared','listening','從總體與個別配對辨認共用物件','評審是否各自選到不同的報告？','Each reviewer chose one report. Two chose the same one, so there were fewer distinct reports than reviewers.','不是，兩名評審選了同一份。',['是，每位評審都選了不同的一份。','不是，兩名評審選了同一份。','不清楚是否所有評審都有選擇。'],'each 表示每人有選擇，two chose the same one 明確否定了每人各不相同。'],
      ['underspecified','reading','判斷普通不定詞組沒有指定唯一性','Every room has a key assigned to it 可安全推出甚麼？','','每間房都分配了一把鑰匙，但未說鑰匙是否能共用。',['每間房都分配了一把鑰匙，而且可以確定是同一把。','每間房都分配了一把鑰匙，但未說鑰匙是否能共用。','一定至少有一間房沒有鑰匙。'],'every room 設定每間都要有，a key 未提供是否為同一把的資訊。'],
      ['explicit','writing','補上清楚確認全體共用的限定詞','填入 same 或 different，使所有人依同一份標準評估。','Every assessor used the ___ checklist.','same',[],'the same checklist 明示整個群體使用相同清單。'],
      ['count','reading','利用配對方式推知可算出的獨立項目數','四名讀者各選一本書，其中兩人選擇同一本，其餘兩人各選不同於該書且彼此不同的書。共有幾本不同的書？','','三本。',['兩本。','三本。','四本。'],'共用選擇算一本，另外兩人各貢獻一本不同的書，共三本。'],
      ['rewrite','reading','選擇明確要求不重複的分配描述','活動規定任何兩人都不得選同一桌。哪句能傳達此限制？','','Each participant must choose a different table.',['Each participant must choose a different table.','All participants must choose the same table.','Every participant may choose a table, and tables can be shared.'],'a different table 在此要求彼此不同；原規定排除了共享。']
    ]
  });

  add({
    id:'c2-word-parts-proof-resistant',level:'C2',module:'formation',cat:0,title:'辨認 -proof 和 -resistant 在承諾上的差異',
    objective:'依構詞與適用條件區分 waterproof、water-resistant、tamper-proof 和 tamper-resistant。',notes:'-proof 構詞通常暗示較強的防護或排除某種影響；-resistant 表示抵抗某種影響，並非完全排除。正式描述仍要查看測試條件，不可僅由名稱延伸到未測的情境。',
    example:'The cover is splash-resistant. The manufacturer does not claim that it is waterproof or safe to submerge.',
    speaking:['向同伴解釋包裝只標 splash-resistant，為甚麼不能據此說可浸水。','區分不同程度的防護','指出資料仍缺少的使用條件'],
    writing:['改寫 This device is completely waterproof。已知原規格只表示能抵抗輕微濺水。','The specification says the device is resistant to light splashes. It does not claim protection during immersion.', '保留已知程度','不添加未知標準'],
    questions:[
      ['level','listening','從規格表述分辨較弱防護及不涵蓋的使用情況','包裝有承諾哪項防護？','The cover is splash-resistant, not waterproof. It should not be submerged.','可抵抗濺水，沒有承諾可浸水。',['可抵抗濺水，沒有承諾可浸水。','可在任何深度浸水。','宣稱可擋住所有形式的水。'],'splash-resistant 與 not waterproof 一起限定防護範圍。'],
      ['degree','reading','比較兩種字尾傳達的語意強度','tamper-resistant 一般允許怎樣的重述？','','設計用來降低遭竄改的可能性。',['設計用來降低遭竄改的可能性。','絕不可能被任何人竄改。','設計沒有考慮竄改。'],'-resistant 不等於完全無法竄改。'],
      ['build','writing','選出表示能抵抗某種影響的字尾','填入 resistant 或 ful，使句子表達可抵抗刮痕但未保證無刮痕。','The screen is scratch-___.','resistant',[],'scratch-resistant 是常見複合形容詞，表示一定程度的抗刮。'],
      ['condition','reading','判斷標示的測試條件是否可外推','產品宣稱防水只限指定深度與時長。哪句符合？','','應保留測試深度與時長，不能從 waterproof 一詞推廣到所有情況。',['應保留測試深度與時長，不能從 waterproof 一詞推廣到所有情況。','產品可在任何液體中長期浸泡。','深度和時長只是格式，不影響解讀。'],'具體測試條件限制標示含義，字尾本身無法撤去限制。'],
      ['neutral','reading','辨識不應把抗性升格為完全排除','原文 The lock is tamper-resistant。哪句最忠實？','','The lock is designed to resist tampering.',['The lock is designed to resist tampering.','The lock is impossible to tamper with under any conditions.','The lock was not tested for any function.'],'抗竄改設計不等於絕對不可竄改，也不能由此得知所有測試細節。']
    ]
  });
})();
