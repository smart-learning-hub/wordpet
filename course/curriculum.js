'use strict';

globalThis.WPCurriculum = {
  levels: ['A1', 'A2', 'A2+', 'B1', 'B1+', 'B2', 'C1', 'C2'],
  modules: {
    grammar: '語法', vocabulary: '詞彙與多義', collocation: '搭配', idiom: '慣用語',
    phrasal: '片語動詞', preposition: '介詞', formation: '構詞',
    pronunciation: '語音與語調', listening: '聽力', speaking: '口說與互動',
    reading: '閱讀', writing: '寫作', discourse: '篇章與銜接',
    register: '語域與語用', mediation: '轉述與跨語言溝通'
  },
  lessons: [
    {
      id: 'a1-request-repeat', level: 'A1', module: 'speaking', cat: 1,
      title: '沒聽清楚時請對方重說',
      objective: '辨認並用簡短問句請對方重複剛說的資訊。',
      notes: 'Could you say that again, please? 用來請對方重說剛才的話。that 指剛才聽到的話，again 表示再一次。也可以先說 Sorry，再提出請求。聽到對方重複後，可以說 Thanks。',
      example: 'A: The bus leaves at six. B: Sorry, could you say that again, please? A: At six. B: Thanks.',
      speaking: {
        prompt: '請同伴低聲說一個時間。請對方重說，聽完後回應。',
        checks: ['有明確請對方重說', '用完整的問句和禮貌語氣', '聽完重複的資訊後有回應']
      },
      writing: {
        prompt: '你在電話中沒聽清預約時間。寫一個英文問句請對方重說。',
        checks: ['清楚請對方重複', '使用原形動詞', '保持禮貌'],
        model: 'Sorry, could you say that again, please?'
      },
      questions: [
        {id: 'purpose', skill: 'listening', task: '辨認請求目的', audioFile: 'course/repeat.mp3',
          transcript: 'Sorry, could you say that again, please?',
          prompt: '聽完錄音，說話者想請對方做甚麼？', answer: '重說一次',
          options: ['重說一次', '提高音量', '寫下地址', '改用另一種語言'],
          explanation: 'say that again 要求重說剛才那句話。提高音量通常用 speak louder。'},
        {id: 'context', skill: 'reading', task: '判斷能使用的情境',
          sentence: 'A: It’s in room nine. B: [The door shuts loudly. B only hears “room”.]',
          prompt: 'B 可以說甚麼來補回沒聽清楚的資訊？', answer: 'Could you say that again, please?',
          options: ['Could you say that again, please?', 'Could you open the door, please?', 'Could you wait for me, please?'],
          explanation: 'B 缺少房號，請 A 重說能直接補回剛才遺漏的資訊。'},
        {id: 'reference', skill: 'reading', task: '辨認代詞指涉',
          sentence: 'A: Your table is ready. B: Could you say that again, please?',
          prompt: '這裡的 that 指甚麼？', answer: 'A 剛說的話',
          options: ['A 剛說的話', '餐桌本身', 'B 先前的預約'],
          explanation: 'say that 的 that 代表一段話。此處指 Your table is ready。'},
        {id: 'form', skill: 'writing', task: '修正問句的動詞形式',
          sentence: 'Could you [saying] that again, please?',
          prompt: '方括號內的動詞應改成甚麼？只填一個英文單詞。', answer: 'say', options: [],
          explanation: 'Could you 後面用原形動詞，因此用 say。'},
        {id: 'reply', skill: 'reading', task: '接續修復對話',
          sentence: 'A: The code is four, seven, two. B: Could you say that again, please?',
          prompt: 'A 應如何回應，才能完成 B 的請求？', answer: 'Sure. Four, seven, two.',
          options: ['Sure. Four, seven, two.', 'Yes, I have a code.', 'Thanks, I heard you.', 'Please give me a new code.'],
          explanation: 'B 請 A 重述原始資訊，因此 A 應再次說出相同的三個數字。'}
      ]
    },
    {
      id: 'a2-schedule-change', level: 'A2', module: 'listening', cat: 1,
      title: '確認改期後的時間',
      objective: '從短通知辨認原定時間、更新後的安排與改期原因。',
      notes: '原定時間常用 was going to 或 originally。改期後的安排常用 now 或 instead。聽到推遲幾分鐘時，以原定時間加上延遲時長。回覆時重述最新時間，方便對方核對。',
      example: 'The tour was going to start at two. It now starts at half past two. 最新集合時間是 2:30。',
      speaking: {
        prompt: '告訴同伴課程由星期一早上九點改至星期二早上十點，再請對方確認。',
        checks: ['清楚交代原定與最新時間', '說出更新後的星期與時刻', '提出可簡短回答的確認問題']
      },
      writing: {
        prompt: '同學通知你活動從週三下午兩點改到週四下午四點。用一則英文短訊確認最新安排。',
        checks: ['寫出最新星期', '寫出最新時刻', '清楚表示收到通知'],
        model: 'Thanks for letting me know. I’ll see you on Thursday at four.'
      },
      questions: [
        {id: 'update', skill: 'listening', task: '辨認實際赴約時間', audioFile: 'course/schedule.mp3',
          transcript: 'Hi, the library tour was going to start at ten. It now starts at eleven because the guide is late. Please meet by the front door.',
          prompt: '導覽幾點開始？用 H:MM 填寫。', answer: '11:00', options: [],
          explanation: 'ten 是原定時間。now starts at eleven 標示更新後的安排。'},
        {id: 'reason', skill: 'listening', task: '辨認改期原因', audioFile: 'course/reason.mp3',
          transcript: 'The kitchen is closed this morning, so lunch will be at one instead of twelve.',
          prompt: '為甚麼午餐延後？', answer: '廚房上午不開放',
          options: ['廚房上午不開放', '客人還沒到齊', '午餐改為外送'],
          explanation: 'so 前面交代原因，The kitchen is closed this morning。'},
        {id: 'delay', skill: 'reading', task: '從延誤幅度推算時間',
          sentence: 'The 3:10 train will leave 20 minutes late.',
          prompt: '列車現在預計何時開出？', answer: '3:30',
          options: ['3:30', '2:50', '3:20', '3:10'],
          explanation: '20 minutes late 表示比原時間晚 20 分鐘，3:10 加 20 分鐘是 3:30。'},
        {id: 'substitute', skill: 'reading', task: '判斷是否改動其他安排',
          sentence: 'Friday’s class will be on Thursday instead. The time and room stay the same.',
          prompt: '哪些安排有變？', answer: '只有上課日',
          options: ['只有上課日', '上課日和時刻', '上課日和教室', '時刻和教室'],
          explanation: 'Thursday 取代 Friday。第二句明確指出原時刻和教室照舊。'},
        {id: 'confirm', skill: 'writing', task: '完成確認便條',
          sentence: 'Thanks for the update. I’ll see you ___ Tuesday at ten.',
          prompt: '補上星期前面的英文介詞。', answer: 'on', options: [],
          explanation: '星期前用 on，具體時刻前用 at。這則便條重述了新安排。'}
      ]
    },
    {
      id: 'b1-polite-revision', level: 'B1', module: 'writing', cat: 1,
      title: '在短訊中提出具體修改',
      objective: '在合作訊息中指明問題、提出可執行的修改並交代原因。',
      notes: '請求應指出要改哪一部分、做甚麼，以及修改的用途。Could you 加原形動詞可以提出禮貌請求。若涉及截止時間，用 by 指明最晚完成時間。',
      example: 'Could you add the bus times to page two by Thursday? Visitors need them to plan their trip.',
      speaking: {
        prompt: '請同伴在活動海報上加上入口位置，說出原因，並確認何時能完成。',
        checks: ['指出要修改的文件及內容', '交代讀者需要這項資訊的原因', '和對方確認完成時間']
      },
      writing: {
        prompt: '活動指引封面缺少緊急聯絡電話。寫訊息給編輯，請她在星期五前加上號碼並說明原因。',
        checks: ['指出要補的資訊及位置', '交代讀者使用這項資訊的原因', '以 by 說明期限'],
        model: 'Could you add the emergency phone number to the cover by Friday? Visitors may need it if something goes wrong.'
      },
      questions: [
        {id: 'specific', skill: 'reading', task: '比較請求是否可執行',
          prompt: '你想讓讀者在第一頁看見博物館開放時間。哪則訊息最清楚？',
          answer: 'Could you list the museum’s opening hours on page one?',
          options: ['Could you list the museum’s opening hours on page one?', 'Could you make page one better?', 'Could you check whether the museum has a website?'],
          explanation: '此句指出要補的資訊和擺放位置，收件人可以直接修改文件。'},
        {id: 'deadline', skill: 'writing', task: '寫出最晚完成時間',
          sentence: 'Please send the revised draft ___ Thursday. Wednesday is fine too.',
          prompt: '填一個英文介詞，表達最晚星期四。', answer: 'by', options: [],
          explanation: 'by Thursday 表示星期四當天或之前。on Thursday 指星期四當天。'},
        {id: 'reason', skill: 'reading', task: '選擇能解釋修改的因果連結',
          sentence: 'Could you replace the photo on page two? ___',
          prompt: '哪句最能解釋為何必須換掉相片？', answer: 'It shows the old entrance, so visitors may go to the wrong door.',
          options: ['It shows the old entrance, so visitors may go to the wrong door.', 'We plan to print the guide in July.', 'The new map has already been approved.'],
          explanation: '舊入口照片會誤導訪客，這個後果直接支持換圖的請求。'},
        {id: 'action', skill: 'listening', task: '從口頭意見擷取具體修改', audioFile: 'course/revision.mp3',
          transcript: 'The map looks good, but the evening bus is missing. Could you add its departure time below the map?',
          prompt: '聽完錄音，哪一項修改符合請求？', answer: '在地圖下方補上晚班公車的發車時間',
          options: ['在地圖下方補上晚班公車的發車時間', '用晚班公車時刻表取代整張地圖', '把所有車站的照片放在地圖上方'],
          explanation: 'add its departure time below the map 指出補上發車時間，位置是地圖下方。'},
        {id: 'tone', skill: 'writing', task: '選擇適合合作的修訂訊息',
          prompt: '同伴把地址寫錯了。哪句能直接指出要改的地方，並維持合作語氣？',
          answer: 'Could you change the street number from 18 to 80? Thanks for updating it.',
          options: ['Could you change the street number from 18 to 80? Thanks for updating it.', 'You never check your work. Fix it.', 'Thanks for the draft. It looks fine.'],
          explanation: '具體說明原門牌與正確門牌，讓同伴能立即修正。'}
      ]
    }
  ]
};
