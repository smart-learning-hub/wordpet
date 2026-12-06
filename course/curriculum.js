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

// RC26 original shared CEFR/P4 reading and productive-skills units. Candidate content, not school exam papers.
WPCurriculum.lessons.push(...[
  {
    "id": "p4-reading-library-notice",
    "level": "A2",
    "module": "reading",
    "cat": 1,
    "title": "圖書館通知",
    "objective": "Read the notice and locate dates, conditions and purpose.",
    "notes": "先找標題、時間和限制；注意 before、only、instead 等詞。",
    "example": "Library Reading Club\nThe club will meet on Thursday, 14 January, from 3:30 to 4:15 p.m. in Room 5. Bring one book you have enjoyed. The school library will close early that day, so do not return books after 3 p.m. If you cannot attend, tell Miss Lee before Wednesday. New members are welcome, but they must sign up at the library desk first.",
    "p4Literacy": true,
    "genre": "Notice",
    "speaking": {
      "prompt": "Read the notice aloud. Then answer: What book would you bring, and why? What would you do if you could not attend?",
      "checks": [
        "清楚讀出文字及句尾",
        "按標點停頓，語速自然",
        "以完整句子回答問題，提供理由"
      ]
    },
    "writing": {
      "prompt": "Write a short notice for a school art club. Include a date, time, place and one rule.",
      "checks": [
        "符合題目、體裁及內容要求",
        "文章有清楚結構及銜接",
        "檢查時態、主謂一致、拼寫及標點"
      ],
      "model": "Art Club\nJoin us on Friday from 3:15 to 4 p.m. in Room 8. Bring your own pencils. New members must sign up at the office before Thursday. We look forward to seeing you!"
    },
    "questions": [
      {
        "id": "time",
        "skill": "reading",
        "task": "time",
        "prompt": "When does the club meeting end?",
        "sentence": "Library Reading Club\nThe club will meet on Thursday, 14 January, from 3:30 to 4:15 p.m. in Room 5. Bring one book you have enjoyed. The school library will close early that day, so do not return books after 3 p.m. If you cannot attend, tell Miss Lee before Wednesday. New members are welcome, but they must sign up at the library desk first.",
        "answer": "4:15 p.m.",
        "options": [
          "3 p.m.",
          "3:30 p.m.",
          "4:15 p.m."
        ],
        "explanation": "The notice gives the end time as 4:15 p.m."
      },
      {
        "id": "place",
        "skill": "reading",
        "task": "place",
        "prompt": "Where will the members meet?",
        "sentence": "Library Reading Club\nThe club will meet on Thursday, 14 January, from 3:30 to 4:15 p.m. in Room 5. Bring one book you have enjoyed. The school library will close early that day, so do not return books after 3 p.m. If you cannot attend, tell Miss Lee before Wednesday. New members are welcome, but they must sign up at the library desk first.",
        "answer": "Room 5",
        "options": [
          "Room 5",
          "The library desk",
          "The playground"
        ],
        "explanation": "The first sentence names Room 5."
      },
      {
        "id": "condition",
        "skill": "reading",
        "task": "condition",
        "prompt": "What must new members do first?",
        "sentence": "Library Reading Club\nThe club will meet on Thursday, 14 January, from 3:30 to 4:15 p.m. in Room 5. Bring one book you have enjoyed. The school library will close early that day, so do not return books after 3 p.m. If you cannot attend, tell Miss Lee before Wednesday. New members are welcome, but they must sign up at the library desk first.",
        "answer": "Sign up at the library desk",
        "options": [
          "Return a book",
          "Sign up at the library desk",
          "Tell Miss Lee after Thursday"
        ],
        "explanation": "New members must sign up first."
      },
      {
        "id": "reason",
        "skill": "reading",
        "task": "reason",
        "prompt": "Why should pupils return books before 3 p.m.?",
        "sentence": "Library Reading Club\nThe club will meet on Thursday, 14 January, from 3:30 to 4:15 p.m. in Room 5. Bring one book you have enjoyed. The school library will close early that day, so do not return books after 3 p.m. If you cannot attend, tell Miss Lee before Wednesday. New members are welcome, but they must sign up at the library desk first.",
        "answer": "The library will close early",
        "options": [
          "The club is cancelled",
          "The library will close early",
          "Books cannot be borrowed again"
        ],
        "explanation": "The notice explicitly explains the early closing."
      },
      {
        "id": "purpose",
        "skill": "reading",
        "task": "purpose",
        "prompt": "What is the main purpose of this notice?",
        "sentence": "Library Reading Club\nThe club will meet on Thursday, 14 January, from 3:30 to 4:15 p.m. in Room 5. Bring one book you have enjoyed. The school library will close early that day, so do not return books after 3 p.m. If you cannot attend, tell Miss Lee before Wednesday. New members are welcome, but they must sign up at the library desk first.",
        "answer": "To give arrangements for a club meeting",
        "options": [
          "To review a novel",
          "To give arrangements for a club meeting",
          "To explain how to write a book"
        ],
        "explanation": "It gives the meeting arrangements and rules."
      }
    ]
  },
  {
    "id": "p4-reading-lost-lunchbox",
    "level": "A2",
    "module": "reading",
    "cat": 1,
    "title": "遺失的午餐盒",
    "objective": "Identify sequence, evidence and feelings.",
    "notes": "先按事件順序整理線索，再以人物行為推斷感受，不只猜測。",
    "example": "On Monday, Ella could not find her lunchbox after the morning break. She checked her classroom twice and asked her friend Ben for help. Ben remembered seeing a blue box beside the playground bench. They went there, but the box was gone. Just then, a caretaker called to them. He had put the lunchbox in the school office because rain was coming. Ella thanked him and promised to put her name on the box. At lunchtime, she shared an apple with Ben.",
    "p4Literacy": true,
    "genre": "Story",
    "speaking": {
      "prompt": "Read the story aloud. Then retell the events in order. Answer: How would you feel if you lost your lunchbox?",
      "checks": [
        "清楚讀出文字及句尾",
        "按標點停頓，語速自然",
        "以完整句子回答問題，提供理由"
      ]
    },
    "writing": {
      "prompt": "Write four paragraphs about a time you lost something and someone helped you. Aim for 120–140 words; include feelings and a lesson.",
      "checks": [
        "符合題目、體裁及內容要求",
        "文章有清楚結構及銜接",
        "檢查時態、主謂一致、拼寫及標點"
      ],
      "model": "Last Friday, I lost my pencil case during the lunch break. I felt worried because it contained my favourite pen.\nFirst, I searched my classroom and looked under my desk. I could not find it anywhere, so I asked my friend for help.\nShe remembered that I had taken it to the library. We hurried there together. The librarian showed us a pencil case that someone had handed in. I was delighted when I recognised mine. I thanked the librarian and my friend.\nAfter school, I put a name label on my pencil case. I also made a habit of checking my belongings before leaving a room. That experience taught me to be more careful and to appreciate the people who help me."
    },
    "questions": [
      {
        "id": "order",
        "skill": "reading",
        "task": "order",
        "prompt": "What did Ella do before asking Ben for help?",
        "sentence": "On Monday, Ella could not find her lunchbox after the morning break. She checked her classroom twice and asked her friend Ben for help. Ben remembered seeing a blue box beside the playground bench. They went there, but the box was gone. Just then, a caretaker called to them. He had put the lunchbox in the school office because rain was coming. Ella thanked him and promised to put her name on the box. At lunchtime, she shared an apple with Ben.",
        "answer": "She checked her classroom.",
        "options": [
          "She visited the office.",
          "She checked her classroom.",
          "She shared an apple."
        ],
        "explanation": "The second sentence gives the order."
      },
      {
        "id": "reference",
        "skill": "reading",
        "task": "reference",
        "prompt": "Who does “He” refer to in the sentence about the school office?",
        "sentence": "On Monday, Ella could not find her lunchbox after the morning break. She checked her classroom twice and asked her friend Ben for help. Ben remembered seeing a blue box beside the playground bench. They went there, but the box was gone. Just then, a caretaker called to them. He had put the lunchbox in the school office because rain was coming. Ella thanked him and promised to put her name on the box. At lunchtime, she shared an apple with Ben.",
        "answer": "The caretaker",
        "options": [
          "Ben",
          "The caretaker",
          "Ella’s teacher"
        ],
        "explanation": "The preceding sentence introduces the caretaker."
      },
      {
        "id": "cause",
        "skill": "reading",
        "task": "cause",
        "prompt": "Why did the caretaker move the lunchbox?",
        "sentence": "On Monday, Ella could not find her lunchbox after the morning break. She checked her classroom twice and asked her friend Ben for help. Ben remembered seeing a blue box beside the playground bench. They went there, but the box was gone. Just then, a caretaker called to them. He had put the lunchbox in the school office because rain was coming. Ella thanked him and promised to put her name on the box. At lunchtime, she shared an apple with Ben.",
        "answer": "Rain was coming.",
        "options": [
          "Rain was coming.",
          "He wanted to eat lunch.",
          "The box had no lid."
        ],
        "explanation": "The text states the reason directly."
      },
      {
        "id": "inference",
        "skill": "reading",
        "task": "inference",
        "prompt": "Which action suggests Ella was grateful to Ben?",
        "sentence": "On Monday, Ella could not find her lunchbox after the morning break. She checked her classroom twice and asked her friend Ben for help. Ben remembered seeing a blue box beside the playground bench. They went there, but the box was gone. Just then, a caretaker called to them. He had put the lunchbox in the school office because rain was coming. Ella thanked him and promised to put her name on the box. At lunchtime, she shared an apple with Ben.",
        "answer": "She shared an apple with him.",
        "options": [
          "She checked the classroom.",
          "She shared an apple with him.",
          "She went to the office."
        ],
        "explanation": "Sharing food after Ben helped her suggests gratitude."
      },
      {
        "id": "lesson",
        "skill": "reading",
        "task": "lesson",
        "prompt": "Which title best fits the story?",
        "sentence": "On Monday, Ella could not find her lunchbox after the morning break. She checked her classroom twice and asked her friend Ben for help. Ben remembered seeing a blue box beside the playground bench. They went there, but the box was gone. Just then, a caretaker called to them. He had put the lunchbox in the school office because rain was coming. Ella thanked him and promised to put her name on the box. At lunchtime, she shared an apple with Ben.",
        "answer": "A Lost Lunchbox and Helpful Friends",
        "options": [
          "A Rainy Sports Day",
          "A Lost Lunchbox and Helpful Friends",
          "A New School Rule"
        ],
        "explanation": "The story follows the search and the help Ella received."
      }
    ]
  },
  {
    "id": "p4-reading-healthy-habits",
    "level": "A2",
    "module": "reading",
    "cat": 1,
    "title": "健康生活小指南",
    "objective": "Recognise advice, main ideas and supporting details.",
    "notes": "分辨建議與原因；用段落主題句找主旨。",
    "example": "Small habits can help you feel ready for school. First, eat breakfast before you leave home. A balanced breakfast gives you energy for the morning. Next, carry a bottle of water and drink regularly, especially after exercise. You do not need a sweet drink every time you feel thirsty. Finally, prepare your schoolbag before bedtime. This simple habit saves time in the morning and helps you feel calmer. Try one new habit this week rather than changing everything at once.",
    "p4Literacy": true,
    "genre": "Information text",
    "speaking": {
      "prompt": "Read the advice aloud. Then explain two healthy habits you already have and one you would like to develop.",
      "checks": [
        "清楚讀出文字及句尾",
        "按標點停頓，語速自然",
        "以完整句子回答問題，提供理由"
      ]
    },
    "writing": {
      "prompt": "Write one paragraph giving a friend three healthy school-day tips. Use first, next and finally, and explain each tip.",
      "checks": [
        "符合題目、體裁及內容要求",
        "文章有清楚結構及銜接",
        "檢查時態、主謂一致、拼寫及標點"
      ],
      "model": "First, eat a healthy breakfast so that you have energy for lessons. Next, take a bottle of water and drink from it throughout the day. Finally, pack your schoolbag before bedtime because this will save time in the morning."
    },
    "questions": [
      {
        "id": "main",
        "skill": "reading",
        "task": "main",
        "prompt": "What is the main idea of this information text?",
        "sentence": "Small habits can help you feel ready for school. First, eat breakfast before you leave home. A balanced breakfast gives you energy for the morning. Next, carry a bottle of water and drink regularly, especially after exercise. You do not need a sweet drink every time you feel thirsty. Finally, prepare your schoolbag before bedtime. This simple habit saves time in the morning and helps you feel calmer. Try one new habit this week rather than changing everything at once.",
        "answer": "Small habits can make school days easier.",
        "options": [
          "School should start later.",
          "Small habits can make school days easier.",
          "Exercise is the only healthy habit."
        ],
        "explanation": "The opening sentence introduces the three habits."
      },
      {
        "id": "detail",
        "skill": "reading",
        "task": "detail",
        "prompt": "What does the writer suggest carrying?",
        "sentence": "Small habits can help you feel ready for school. First, eat breakfast before you leave home. A balanced breakfast gives you energy for the morning. Next, carry a bottle of water and drink regularly, especially after exercise. You do not need a sweet drink every time you feel thirsty. Finally, prepare your schoolbag before bedtime. This simple habit saves time in the morning and helps you feel calmer. Try one new habit this week rather than changing everything at once.",
        "answer": "A bottle of water",
        "options": [
          "A bottle of water",
          "A bag of sweets",
          "An extra breakfast"
        ],
        "explanation": "The second piece of advice names a bottle of water."
      },
      {
        "id": "meaning",
        "skill": "reading",
        "task": "meaning",
        "prompt": "What does “regularly” mean here?",
        "sentence": "Small habits can help you feel ready for school. First, eat breakfast before you leave home. A balanced breakfast gives you energy for the morning. Next, carry a bottle of water and drink regularly, especially after exercise. You do not need a sweet drink every time you feel thirsty. Finally, prepare your schoolbag before bedtime. This simple habit saves time in the morning and helps you feel calmer. Try one new habit this week rather than changing everything at once.",
        "answer": "At repeated times",
        "options": [
          "Only once",
          "At repeated times",
          "Very quickly"
        ],
        "explanation": "Regularly means repeatedly or at reasonably frequent intervals."
      },
      {
        "id": "benefit",
        "skill": "reading",
        "task": "benefit",
        "prompt": "How can preparing a schoolbag at night help?",
        "sentence": "Small habits can help you feel ready for school. First, eat breakfast before you leave home. A balanced breakfast gives you energy for the morning. Next, carry a bottle of water and drink regularly, especially after exercise. You do not need a sweet drink every time you feel thirsty. Finally, prepare your schoolbag before bedtime. This simple habit saves time in the morning and helps you feel calmer. Try one new habit this week rather than changing everything at once.",
        "answer": "It saves time in the morning.",
        "options": [
          "It saves time in the morning.",
          "It makes the bag lighter.",
          "It replaces breakfast."
        ],
        "explanation": "The text explicitly gives this benefit."
      },
      {
        "id": "application",
        "skill": "reading",
        "task": "application",
        "prompt": "Which action follows the final advice?",
        "sentence": "Small habits can help you feel ready for school. First, eat breakfast before you leave home. A balanced breakfast gives you energy for the morning. Next, carry a bottle of water and drink regularly, especially after exercise. You do not need a sweet drink every time you feel thirsty. Finally, prepare your schoolbag before bedtime. This simple habit saves time in the morning and helps you feel calmer. Try one new habit this week rather than changing everything at once.",
        "answer": "Start with one new habit this week.",
        "options": [
          "Change every habit today.",
          "Start with one new habit this week.",
          "Wait until next year."
        ],
        "explanation": "The final sentence recommends trying one habit at a time."
      }
    ]
  },
  {
    "id": "p4-reading-pen-friend",
    "level": "A2",
    "module": "reading",
    "cat": 1,
    "title": "筆友來信",
    "objective": "Identify writer, audience, purpose and details.",
    "notes": "信件開頭和結尾可判斷對象；圈出邀請、問題和時間。",
    "example": "Dear Sam,\nThank you for telling me about your school. Our class is planning a small book fair next month. Each pupil can bring two books to exchange with classmates. We are not selling them because we want everyone to join in without spending money. I am going to bring a mystery story and a book about animals. Would you like to tell me about a book you enjoyed recently? I would love to hear why you liked it.\nBest wishes,\nRuby",
    "p4Literacy": true,
    "genre": "Letter",
    "speaking": {
      "prompt": "Read Ruby’s letter aloud. Then answer in full sentences: What book would you recommend? Why?",
      "checks": [
        "清楚讀出文字及句尾",
        "按標點停頓，語速自然",
        "以完整句子回答問題，提供理由"
      ]
    },
    "writing": {
      "prompt": "Write a reply to Ruby. Answer her question, give a reason and ask one question about the book fair.",
      "checks": [
        "符合題目、體裁及內容要求",
        "文章有清楚結構及銜接",
        "檢查時態、主謂一致、拼寫及標點"
      ],
      "model": "Dear Ruby,\nYour book fair sounds exciting! I recently enjoyed a story about a girl who rescued a small dog. I liked it because the girl was brave and kind. The ending made me smile.\nWill you be able to exchange both of your books at the fair? I hope you find something interesting to read.\nBest wishes,\nSam"
    },
    "questions": [
      {
        "id": "writer",
        "skill": "reading",
        "task": "writer",
        "prompt": "Who wrote this letter?",
        "sentence": "Dear Sam,\nThank you for telling me about your school. Our class is planning a small book fair next month. Each pupil can bring two books to exchange with classmates. We are not selling them because we want everyone to join in without spending money. I am going to bring a mystery story and a book about animals. Would you like to tell me about a book you enjoyed recently? I would love to hear why you liked it.\nBest wishes,\nRuby",
        "answer": "Ruby",
        "options": [
          "Sam",
          "Ruby",
          "A teacher"
        ],
        "explanation": "The closing identifies Ruby as the writer."
      },
      {
        "id": "event",
        "skill": "reading",
        "task": "event",
        "prompt": "What is Ruby’s class planning?",
        "sentence": "Dear Sam,\nThank you for telling me about your school. Our class is planning a small book fair next month. Each pupil can bring two books to exchange with classmates. We are not selling them because we want everyone to join in without spending money. I am going to bring a mystery story and a book about animals. Would you like to tell me about a book you enjoyed recently? I would love to hear why you liked it.\nBest wishes,\nRuby",
        "answer": "A book fair",
        "options": [
          "A sports competition",
          "A book fair",
          "A music lesson"
        ],
        "explanation": "The second sentence names the book fair."
      },
      {
        "id": "reason",
        "skill": "reading",
        "task": "reason",
        "prompt": "Why will pupils exchange rather than sell books?",
        "sentence": "Dear Sam,\nThank you for telling me about your school. Our class is planning a small book fair next month. Each pupil can bring two books to exchange with classmates. We are not selling them because we want everyone to join in without spending money. I am going to bring a mystery story and a book about animals. Would you like to tell me about a book you enjoyed recently? I would love to hear why you liked it.\nBest wishes,\nRuby",
        "answer": "Everyone can join without spending money.",
        "options": [
          "Books are too heavy.",
          "Everyone can join without spending money.",
          "The school has no books."
        ],
        "explanation": "Ruby explains the purpose with because."
      },
      {
        "id": "detail",
        "skill": "reading",
        "task": "detail",
        "prompt": "What kinds of books will Ruby bring?",
        "sentence": "Dear Sam,\nThank you for telling me about your school. Our class is planning a small book fair next month. Each pupil can bring two books to exchange with classmates. We are not selling them because we want everyone to join in without spending money. I am going to bring a mystery story and a book about animals. Would you like to tell me about a book you enjoyed recently? I would love to hear why you liked it.\nBest wishes,\nRuby",
        "answer": "A mystery story and a book about animals",
        "options": [
          "Two cookbooks",
          "A mystery story and a book about animals",
          "A dictionary and a comic"
        ],
        "explanation": "Ruby explicitly lists both books."
      },
      {
        "id": "reply",
        "skill": "reading",
        "task": "reply",
        "prompt": "What should Sam include in a reply?",
        "sentence": "Dear Sam,\nThank you for telling me about your school. Our class is planning a small book fair next month. Each pupil can bring two books to exchange with classmates. We are not selling them because we want everyone to join in without spending money. I am going to bring a mystery story and a book about animals. Would you like to tell me about a book you enjoyed recently? I would love to hear why you liked it.\nBest wishes,\nRuby",
        "answer": "A book Sam enjoyed and the reason",
        "options": [
          "A list of school rules",
          "A book Sam enjoyed and the reason",
          "The price of every book"
        ],
        "explanation": "Ruby asks about a favourite recent book and why Sam liked it."
      }
    ]
  },
  {
    "id": "p4-reading-park-project",
    "level": "B1",
    "module": "reading",
    "cat": 1,
    "title": "公園志願者的決定",
    "objective": "Infer motivations and distinguish evidence from assumptions.",
    "notes": "找轉折詞 although、however、instead；推斷時引用具體行動或說話作證據。",
    "example": "Last Saturday, our class volunteered at a neighbourhood park. We had planned to collect litter near the pond, but a sign warned that the path was closed after heavy rain. Some pupils wanted to wait for it to reopen. Our teacher suggested that we work near the entrance instead. At first, I was disappointed because I had hoped to see the ducks. However, while sorting rubbish, I met a gardener who explained why plastic could harm wildlife. By noon, we had filled four bags. Although we never reached the pond, I felt that our morning had been worthwhile. I decided to return with my family the following month.",
    "p4Literacy": true,
    "genre": "Recount",
    "speaking": {
      "prompt": "Read the recount aloud, paying attention to pauses around conjunctions. Answer: Why did the plan change? What would you have done?",
      "checks": [
        "清楚讀出文字及句尾",
        "按標點停頓，語速自然",
        "以完整句子回答問題，提供理由"
      ]
    },
    "writing": {
      "prompt": "Write a personal recount about a plan that changed unexpectedly. Use four paragraphs, at least two linking words and a reflection. Aim for 120–140 words.",
      "checks": [
        "符合題目、體裁及內容要求",
        "文章有清楚結構及銜接",
        "檢查時態、主謂一致、拼寫及標點"
      ],
      "model": "Last Sunday, my family planned to visit a beach, but heavy rain changed our plans. I was disappointed because I had packed my swimming things the night before.\nInstead, we visited a small science museum. At first, I did not think it would be interesting. However, I soon discovered a room full of simple experiments.\nMy brother and I worked together to build a paper bridge. We tried several designs before our bridge could hold ten coins. A museum guide explained why some shapes were stronger than others. I enjoyed learning something new with my family.\nWhen we returned home, I realised that a change of plan was not always a bad thing. Sometimes an unexpected experience can become a happy memory."
    },
    "questions": [
      {
        "id": "change",
        "skill": "reading",
        "task": "change",
        "prompt": "Why did the class change its original plan?",
        "sentence": "Last Saturday, our class volunteered at a neighbourhood park. We had planned to collect litter near the pond, but a sign warned that the path was closed after heavy rain. Some pupils wanted to wait for it to reopen. Our teacher suggested that we work near the entrance instead. At first, I was disappointed because I had hoped to see the ducks. However, while sorting rubbish, I met a gardener who explained why plastic could harm wildlife. By noon, we had filled four bags. Although we never reached the pond, I felt that our morning had been worthwhile. I decided to return with my family the following month.",
        "answer": "The path near the pond was closed.",
        "options": [
          "The teacher forgot the bags.",
          "The path near the pond was closed.",
          "The ducks had left."
        ],
        "explanation": "The sign warned of the path closure."
      },
      {
        "id": "feeling",
        "skill": "reading",
        "task": "feeling",
        "prompt": "Why was the narrator disappointed at first?",
        "sentence": "Last Saturday, our class volunteered at a neighbourhood park. We had planned to collect litter near the pond, but a sign warned that the path was closed after heavy rain. Some pupils wanted to wait for it to reopen. Our teacher suggested that we work near the entrance instead. At first, I was disappointed because I had hoped to see the ducks. However, while sorting rubbish, I met a gardener who explained why plastic could harm wildlife. By noon, we had filled four bags. Although we never reached the pond, I felt that our morning had been worthwhile. I decided to return with my family the following month.",
        "answer": "The narrator had hoped to see the ducks.",
        "options": [
          "The narrator disliked the teacher.",
          "The narrator had hoped to see the ducks.",
          "The bags were full."
        ],
        "explanation": "The narrator gives the reason explicitly."
      },
      {
        "id": "contrast",
        "skill": "reading",
        "task": "contrast",
        "prompt": "What does “However” introduce?",
        "sentence": "Last Saturday, our class volunteered at a neighbourhood park. We had planned to collect litter near the pond, but a sign warned that the path was closed after heavy rain. Some pupils wanted to wait for it to reopen. Our teacher suggested that we work near the entrance instead. At first, I was disappointed because I had hoped to see the ducks. However, while sorting rubbish, I met a gardener who explained why plastic could harm wildlife. By noon, we had filled four bags. Although we never reached the pond, I felt that our morning had been worthwhile. I decided to return with my family the following month.",
        "answer": "A change from disappointment to a useful experience",
        "options": [
          "A second reason to cancel the visit",
          "A change from disappointment to a useful experience",
          "A description of the rain"
        ],
        "explanation": "The gardener’s explanation changes the direction of the account."
      },
      {
        "id": "inference",
        "skill": "reading",
        "task": "inference",
        "prompt": "Which detail best supports the idea that the narrator valued the experience?",
        "sentence": "Last Saturday, our class volunteered at a neighbourhood park. We had planned to collect litter near the pond, but a sign warned that the path was closed after heavy rain. Some pupils wanted to wait for it to reopen. Our teacher suggested that we work near the entrance instead. At first, I was disappointed because I had hoped to see the ducks. However, while sorting rubbish, I met a gardener who explained why plastic could harm wildlife. By noon, we had filled four bags. Although we never reached the pond, I felt that our morning had been worthwhile. I decided to return with my family the following month.",
        "answer": "The narrator decided to return with family.",
        "options": [
          "The sign was near the pond.",
          "Some pupils wanted to wait.",
          "The narrator decided to return with family."
        ],
        "explanation": "The decision to return indicates the experience was valued."
      },
      {
        "id": "theme",
        "skill": "reading",
        "task": "theme",
        "prompt": "What is the most suitable message of the recount?",
        "sentence": "Last Saturday, our class volunteered at a neighbourhood park. We had planned to collect litter near the pond, but a sign warned that the path was closed after heavy rain. Some pupils wanted to wait for it to reopen. Our teacher suggested that we work near the entrance instead. At first, I was disappointed because I had hoped to see the ducks. However, while sorting rubbish, I met a gardener who explained why plastic could harm wildlife. By noon, we had filled four bags. Although we never reached the pond, I felt that our morning had been worthwhile. I decided to return with my family the following month.",
        "answer": "An unexpected change can still lead to a meaningful experience.",
        "options": [
          "Plans must never change.",
          "An unexpected change can still lead to a meaningful experience.",
          "Wildlife should never be observed."
        ],
        "explanation": "The ending shows value despite the change of plan."
      }
    ]
  }
]);

// RC30: append original inference variants; existing question order and IDs are unchanged.
(function(){const extra={"p4-reading-library-notice": [["rc30-infer-absence", "A pupil knows on Tuesday that she cannot attend. What should she do?", "Tell Miss Lee on Tuesday.", ["Tell Miss Lee on Tuesday.", "Wait until Thursday.", "Return a book after 3 p.m."], "The notice asks absent pupils to tell Miss Lee before Wednesday."], ["rc30-infer-new", "A new pupil has a book ready. Is that enough to join the meeting?", "No, the pupil must sign up first.", ["Yes, bringing a book is enough.", "No, the pupil must sign up first.", "No, the club is closed to new members."], "The final sentence adds a condition for new members."]], "p4-reading-lost-lunchbox": [["rc30-infer-label", "Why would putting her name on the box help Ella in the future?", "Someone who finds it can identify its owner.", ["It will make the box waterproof.", "Someone who finds it can identify its owner.", "It will make her lunch last longer."], "A name label helps identify the owner of a lost item."], ["rc30-infer-ben", "Which detail shows that Ben paid attention to his surroundings?", "He remembered seeing a blue box near the bench.", ["He asked the caretaker to open the office.", "He remembered seeing a blue box near the bench.", "He put a name on the box."], "Ben remembered a specific object and location."]], "p4-reading-healthy-habits": [["rc30-infer-priority", "A pupil finds all the changes difficult. What would the writer recommend?", "Start with one new habit.", ["Start with one new habit.", "Change everything immediately.", "Give up all the habits."], "The last sentence recommends trying one new habit rather than changing everything."], ["rc30-infer-preparation", "Which problem is preparing a schoolbag at night most likely to reduce?", "Rushing to find things in the morning.", ["Feeling thirsty after sport.", "Rushing to find things in the morning.", "Forgetting how to exercise."], "Preparing the bag before bedtime saves time the next morning."]], "p4-reading-pen-friend": [["rc30-infer-fair", "Why is a book exchange suitable for pupils who have little spending money?", "They can join without buying books.", ["They must pay for each book.", "They can join without buying books.", "They can sell all their books."], "Ruby explicitly explains the fair is not selling books so everyone can join."], ["rc30-infer-reply", "Which reply would best answer Ruby’s request?", "Name a book and explain why it was enjoyable.", ["Describe the weather without mentioning a book.", "Name a book and explain why it was enjoyable.", "Ask Ruby to buy a mystery book."], "Ruby asks Sam to tell her about a book and why he liked it."]], "p4-reading-park-project": [["rc30-infer-flexibility", "What does the teacher’s suggestion show about responding to unexpected problems?", "An alternative plan can still serve the original purpose.", ["The original plan must be followed regardless of safety.", "An alternative plan can still serve the original purpose.", "Volunteering is useful only near a pond."], "The pupils still collected litter after changing location."], ["rc30-infer-learning", "How did the gardener help change the narrator’s view?", "He explained the importance of protecting wildlife from plastic.", ["He reopened the path to the pond.", "He promised that the ducks would appear.", "He explained the importance of protecting wildlife from plastic."], "The explanation helped the narrator understand the value of the work."]]}; for(const p of WPCurriculum.lessons){for(const [id,prompt,answer,options,explanation] of extra[p.id]||[]){p.questions.push({id,skill:"reading",task:id,prompt,sentence:p.example,answer,options,explanation});}}})();

// 3.4 Alpha 1: original foundational lessons; independent review pending.
WPCurriculum.lessons.push(...[
  {
    "id": "a1-subject-object-pronouns",
    "level": "A1",
    "module": "grammar",
    "cat": 4,
    "title": "主格與受格代詞",
    "objective": "辨認動作的執行者及接受者。",
    "notes": "I/he/she/we/they 通常作主語；me/him/her/us/them 作動詞或介詞的受詞。",
    "example": "She helps me. I play with them.",
    "speaking": {
      "prompt": "用兩句話介紹誰幫助你、你與誰玩。",
      "checks": [
        "使用本節目標語言",
        "內容清楚且符合情境"
      ]
    },
    "writing": {
      "prompt": "寫兩句話描述你與朋友的活動。",
      "checks": [
        "完成指定內容",
        "正確使用本節目標語言",
        "檢查句子及標點"
      ],
      "model": "He helps me. I play with him."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "___ is my sister.",
        "answer": "She",
        "options": [
          "She",
          "Her",
          "Him"
        ],
        "explanation": "主語用 She。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Please help ___. (I)",
        "answer": "me",
        "options": [],
        "explanation": "help 後用受格 me。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "We sit next to Tom and Ben. We sit next to ___.",
        "answer": "them",
        "options": [
          "they",
          "them",
          "their"
        ],
        "explanation": "介詞 to 後用受格 them。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Anna and I are friends. ___ study together.",
        "answer": "We",
        "options": [
          "Us",
          "Our",
          "We"
        ],
        "explanation": "主語包含自己與另一人，用 We。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "I know Lily. I know ___. (用受格代詞)",
        "answer": "her",
        "options": [],
        "explanation": "know 的受詞用 her。"
      }
    ]
  },
  {
    "id": "a1-can-ability",
    "level": "A1",
    "module": "grammar",
    "cat": 4,
    "title": "can 表達能力",
    "objective": "用 can 和 cannot 說明能力並提問。",
    "notes": "can 後接原形動詞，不因主語改變。疑問句把 can 放在主語前。",
    "example": "I can swim, but I cannot dive. Can you swim?",
    "speaking": {
      "prompt": "說出兩件你會做和一件不會做的事。",
      "checks": [
        "使用本節目標語言",
        "內容清楚且符合情境"
      ]
    },
    "writing": {
      "prompt": "寫兩句描述自己的能力。",
      "checks": [
        "完成指定內容",
        "正確使用本節目標語言",
        "檢查句子及標點"
      ],
      "model": "I can draw. I cannot skate."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "My brother can ___ a bike.",
        "answer": "ride",
        "options": [
          "rides",
          "ride",
          "riding"
        ],
        "explanation": "can 後用原形。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "___ you speak English? (用 can 提問能力)",
        "answer": "Can",
        "options": [],
        "explanation": "能力問句以 Can 開始。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Which sentence is correct?",
        "answer": "She can sing.",
        "options": [
          "She can sing.",
          "She cans sing.",
          "She can sings."
        ],
        "explanation": "can 不加 s，後接原形。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Can Mia cook? No, she ___.",
        "answer": "cannot",
        "options": [
          "cannot",
          "does not can",
          "is not"
        ],
        "explanation": "否定回答使用 cannot。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "They can play chess. (改為一般疑問句)",
        "answer": "Can they play chess?",
        "options": [],
        "explanation": "Can 移到主語之前。"
      }
    ]
  },
  {
    "id": "a1-wh-questions",
    "level": "A1",
    "module": "grammar",
    "cat": 4,
    "title": "疑問詞：who / where / when / what",
    "objective": "按所需資訊選擇疑問詞。",
    "notes": "who 問人；where 問地點；when 問時間；what 問事物或活動。",
    "example": "Where is the library? It is next to the hall.",
    "speaking": {
      "prompt": "向同伴詢問人物、地點和時間。",
      "checks": [
        "使用本節目標語言",
        "內容清楚且符合情境"
      ]
    },
    "writing": {
      "prompt": "寫兩個問題詢問活動的時間和地點。",
      "checks": [
        "完成指定內容",
        "正確使用本節目標語言",
        "檢查句子及標點"
      ],
      "model": "When is the party? Where is the party?"
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "___ is your class teacher? — Mr Lee.",
        "answer": "Who",
        "options": [
          "Who",
          "Where",
          "When"
        ],
        "explanation": "人名回答 Who。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "___ do you keep your pencils? — In my bag.",
        "answer": "Where",
        "options": [],
        "explanation": "地點用 Where。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "___ does the lesson begin? — At nine.",
        "answer": "When",
        "options": [
          "What",
          "When",
          "Who"
        ],
        "explanation": "時間用 When。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "___ is in the box? — A toy train.",
        "answer": "What",
        "options": [],
        "explanation": "事物用 What。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Which question asks about a place?",
        "answer": "Where is the station?",
        "options": [
          "Who is the driver?",
          "Where is the station?",
          "When is the train?"
        ],
        "explanation": "Where 問地點。"
      }
    ]
  },
  {
    "id": "a2-future-arrangements",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "be going to 表達計劃",
    "objective": "以正確 be 動詞和 going to 表達未來意圖。",
    "notes": "am/is/are + going to + 原形動詞。否定在 be 後加 not；疑問句將 be 移到主語前。",
    "example": "We are going to visit our cousins tomorrow.",
    "speaking": {
      "prompt": "說出週末兩項已計劃的活動。",
      "checks": [
        "使用本節目標語言",
        "內容清楚且符合情境"
      ]
    },
    "writing": {
      "prompt": "寫三句週末計劃，包括一項不打算做的事。",
      "checks": [
        "完成指定內容",
        "正確使用本節目標語言",
        "檢查句子及標點"
      ],
      "model": "I am going to read. We are going to cook. I am not going to travel."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "I ___ going to make a cake. (be)",
        "answer": "am",
        "options": [],
        "explanation": "I 搭配 am。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "The twins are going to ___ their room.",
        "answer": "clean",
        "options": [
          "clean",
          "cleaned",
          "cleaning"
        ],
        "explanation": "going to 後接原形。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "___ she going to join the club? (be)",
        "answer": "Is",
        "options": [],
        "explanation": "she 搭配 is，疑問句提前。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Which sentence expresses a negative plan?",
        "answer": "He is not going to cycle.",
        "options": [
          "He does not going to cycle.",
          "He is not going to cycle.",
          "He not is going to cycle."
        ],
        "explanation": "not 放在 is 後。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "We are going to plant trees. What is the plan?",
        "answer": "Plant trees.",
        "options": [
          "Cut down trees.",
          "Plant trees.",
          "Buy flowers."
        ],
        "explanation": "going to 後的動作表示計劃。"
      }
    ]
  },
  {
    "id": "a2-advice-should",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "should 與 shouldn’t 提出建議",
    "objective": "根據情境提出適當建議。",
    "notes": "should + 原形表示建議；should not / shouldn’t + 原形表示不建議。不是強制命令。",
    "example": "You should rest if you feel tired.",
    "speaking": {
      "prompt": "同伴忘記帶水，給出一項建議。",
      "checks": [
        "使用本節目標語言",
        "內容清楚且符合情境"
      ]
    },
    "writing": {
      "prompt": "寫兩句給經常熬夜的朋友的建議。",
      "checks": [
        "完成指定內容",
        "正確使用本節目標語言",
        "檢查句子及標點"
      ],
      "model": "You should go to bed earlier. You should not drink coffee at night."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "You have a test tomorrow. You should ___ tonight.",
        "answer": "revise",
        "options": [
          "revising",
          "revise",
          "revises"
        ],
        "explanation": "should 後用原形。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "The floor is wet. You ___ run here.",
        "answer": "should not",
        "options": [
          "should not",
          "should to",
          "should are"
        ],
        "explanation": "不應做的事用 should not。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Which is advice rather than a report?",
        "answer": "You should take an umbrella.",
        "options": [
          "It rained yesterday.",
          "You should take an umbrella.",
          "I have an umbrella."
        ],
        "explanation": "should 提出建議。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Should I bring a notebook? Yes, you ___. (簡短回答)",
        "answer": "should",
        "options": [],
        "explanation": "簡短肯定回答重複 should。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "She should [drinks] more water. 改正方括號內的字。",
        "answer": "drink",
        "options": [],
        "explanation": "情態動詞後用原形。"
      }
    ]
  },
  {
    "id": "a2-too-enough",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "too 與 enough",
    "objective": "區分過量與足夠，掌握 enough 的位置。",
    "notes": "too + 形容詞表示過度；形容詞 + enough 表示足夠；enough + 名詞表示數量足夠。",
    "example": "The bag is too heavy. It is not light enough.",
    "speaking": {
      "prompt": "說出一件太大或太小的物品。",
      "checks": [
        "使用本節目標語言",
        "內容清楚且符合情境"
      ]
    },
    "writing": {
      "prompt": "寫兩句評估一件衣物是否合適。",
      "checks": [
        "完成指定內容",
        "正確使用本節目標語言",
        "檢查句子及標點"
      ],
      "model": "The coat is too long. It is not warm enough."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "This soup is ___ hot to drink.",
        "answer": "too",
        "options": [
          "too",
          "enough",
          "many"
        ],
        "explanation": "too hot 表示太熱。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "The chair is not strong ___ for the box. (too / enough)",
        "answer": "enough",
        "options": [],
        "explanation": "enough 放在形容詞後。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "We have ___ cups for all six guests.",
        "answer": "enough",
        "options": [
          "enough",
          "too",
          "very"
        ],
        "explanation": "enough 放在名詞前。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Which sentence means the room has sufficient space?",
        "answer": "The room is big enough.",
        "options": [
          "The room is too small.",
          "The room is big enough.",
          "The room is enough big."
        ],
        "explanation": "big enough 表示大小足夠。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "The shoes are too small. What is the problem?",
        "answer": "They do not fit.",
        "options": [
          "They are too expensive.",
          "They do not fit.",
          "They are dirty."
        ],
        "explanation": "too small 表示尺寸過小。"
      }
    ]
  },
  {
    "id": "b1-second-conditional",
    "level": "B1",
    "module": "grammar",
    "cat": 4,
    "title": "第二條件句：假設情境",
    "objective": "描述現在或未來不太可能或想像的情境。",
    "notes": "If + 過去式，主句 would + 原形。正式或常見假設用 If I were you。",
    "example": "If I had more time, I would learn the guitar.",
    "speaking": {
      "prompt": "想像有額外一天假期，說明你會做甚麼。",
      "checks": [
        "使用本節目標語言",
        "內容清楚且符合情境"
      ]
    },
    "writing": {
      "prompt": "寫兩個假設句描述夢想中的學校。",
      "checks": [
        "完成指定內容",
        "正確使用本節目標語言",
        "檢查句子及標點"
      ],
      "model": "If our school had a pool, I would swim every day. If classes started later, I would sleep longer."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "If I lived near the sea, I would ___ every morning. (swim)",
        "answer": "swim",
        "options": [],
        "explanation": "would 後用原形。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "If she ___ a map, she would find the way.",
        "answer": "had",
        "options": [
          "has",
          "had",
          "will have"
        ],
        "explanation": "假設條件從句使用過去式。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "If I were you, I ___ apologise.",
        "answer": "would",
        "options": [
          "will",
          "would",
          "am"
        ],
        "explanation": "假設建議使用 would。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "If he had wings, he would fly. Is this a real current situation?",
        "answer": "No, it is imagined.",
        "options": [
          "Yes, he has wings.",
          "No, it is imagined.",
          "Yes, he flies daily."
        ],
        "explanation": "假設並非描述現況。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "We would visit Mars if we ___ a spaceship. (have)",
        "answer": "had",
        "options": [],
        "explanation": "if 從句用過去式。"
      }
    ]
  },
  {
    "id": "b1-relative-clauses",
    "level": "B1",
    "module": "grammar",
    "cat": 4,
    "title": "限定性關係子句",
    "objective": "用 who、which、where 提供辨識人物、事物和地點所需的資訊。",
    "notes": "who 指人；which 指事物；where 表示在該地點。限定性關係子句通常不用逗號；that 亦可代替 who 或 which，但本節練習指定三者。",
    "example": "The girl who won the race is my friend.",
    "speaking": {
      "prompt": "描述一位人物和一個地方，讓同伴猜測。",
      "checks": [
        "使用本節目標語言",
        "內容清楚且符合情境"
      ]
    },
    "writing": {
      "prompt": "用 who 和 where 各寫一個句子。",
      "checks": [
        "完成指定內容",
        "正確使用本節目標語言",
        "檢查句子及標點"
      ],
      "model": "I know a boy who plays the violin. This is the park where we met."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Choose who, which or where: The woman ___ teaches us is kind.",
        "answer": "who",
        "options": [
          "who",
          "which",
          "where"
        ],
        "explanation": "先行詞是人。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Choose who, which or where: This is the museum ___ we saw the fossils.",
        "answer": "where",
        "options": [],
        "explanation": "where 表示在該地點。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Choose who, which or where: The clock ___ hangs on the wall is broken.",
        "answer": "which",
        "options": [
          "who",
          "which",
          "where"
        ],
        "explanation": "先行詞是事物。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "The student who found the key is here. Which student?",
        "answer": "The one who found the key.",
        "options": [
          "Every student.",
          "The one who found the key.",
          "The tallest student."
        ],
        "explanation": "關係子句限定學生身分。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Choose who, which or where: I met a doctor ___ works at night.",
        "answer": "who",
        "options": [],
        "explanation": "who 在子句中作人的主語。"
      }
    ]
  },
  {
    "id": "b1-writing-reasoned-opinion",
    "level": "B1",
    "module": "writing",
    "cat": 1,
    "title": "有理由的觀點段落",
    "objective": "寫出觀點、理由、具體例子及結論。",
    "notes": "先表明觀點，再以 because 或 one reason is that 解釋理由，以 for example 舉例，結尾回扣觀點；避免僅重複題目。",
    "example": "I think schools should have gardens. One reason is that pupils can learn about plants. For example, they can grow beans. This makes science more practical.",
    "speaking": {
      "prompt": "選擇一項校園改善建議，說明理由和例子。",
      "checks": [
        "使用本節目標語言",
        "內容清楚且符合情境"
      ]
    },
    "writing": {
      "prompt": "寫120–150詞：Should pupils have more outdoor lessons? 包含觀點、兩項理由、例子和結論。",
      "checks": [
        "完成指定內容",
        "正確使用本節目標語言",
        "檢查句子及標點"
      ],
      "model": "I think pupils should have more outdoor lessons. First, they can learn through direct experience. For example, they can study plants in the school garden instead of only looking at pictures in a textbook. This can help them remember new ideas. Another reason is that outdoor lessons give pupils a chance to move and work with their classmates. A science group could measure shadows at different times of the day and compare its results. However, teachers should prepare an indoor activity when the weather is bad. Outdoor lessons do not need to replace every classroom lesson. Teachers can also ask pupils to keep a short learning journal. In conclusion, a mixture of indoor and outdoor activities can make learning more interesting, practical and enjoyable for pupils."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Which sentence states a clear opinion?",
        "answer": "I believe pupils need more outdoor lessons.",
        "options": [
          "It is Monday.",
          "I believe pupils need more outdoor lessons.",
          "There are six chairs."
        ],
        "explanation": "觀點句表明立場。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Which sentence gives a concrete example of learning outdoors?",
        "answer": "Pupils can measure shadows in the playground.",
        "options": [
          "Learning is good.",
          "Pupils can measure shadows in the playground.",
          "I agree with myself."
        ],
        "explanation": "例子須具體。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Outdoor lessons can be useful ___ pupils observe real plants.",
        "answer": "because",
        "options": [
          "but",
          "because",
          "although"
        ],
        "explanation": "because 引出原因。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Which conclusion follows an argument for school gardens?",
        "answer": "For these reasons, school gardens are worth developing.",
        "options": [
          "In conclusion, my shoes are blue.",
          "For these reasons, school gardens are worth developing.",
          "Yesterday I lost my pencil."
        ],
        "explanation": "結論回扣論點。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "完成以下句子或選出最佳答案。",
        "sentence": "Choose the best order for a reasoned paragraph.",
        "answer": "Opinion, reason, example, conclusion.",
        "options": [
          "Example, unrelated fact, greeting, opinion.",
          "Opinion, reason, example, conclusion.",
          "Conclusion, greeting, address, date."
        ],
        "explanation": "先提出立場，再支持並總結。"
      }
    ]
  }
]);

// Alpha 6: original foundational grammar lessons.
WPCurriculum.lessons.push(...[
  {
    "id": "a1-a34f-be-negative",
    "level": "A1",
    "module": "grammar",
    "cat": 4,
    "title": "be 動詞的否定與疑問",
    "objective": "理解並正確運用be 動詞的否定與疑問。",
    "notes": "am/is/are 後加 not 形成否定；疑問句將 be 移到主語前。",
    "example": "Is your bag blue? No, it isn't.",
    "speaking": {
      "prompt": "把自己的三項資料改成 be 疑問句。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "Is your brother at home? No, he isn't."
    },
    "writing": {
      "prompt": "把自己的三項資料改成 be 疑問句。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "Is your brother at home? No, he isn't."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "I ___ not a teacher.",
        "answer": "am",
        "options": [
          "is",
          "are",
          "am"
        ],
        "explanation": "正確答案：am。am/is/are 後加 not 形成否定；疑問句將 be 移到主語前。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "___ your shoes wet?",
        "answer": "Are",
        "options": [
          "Am",
          "Are",
          "Is"
        ],
        "explanation": "正確答案：Are。am/is/are 後加 not 形成否定；疑問句將 be 移到主語前。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The library ___ not open today.",
        "answer": "is",
        "options": [
          "is",
          "am",
          "are"
        ],
        "explanation": "正確答案：is。am/is/are 後加 not 形成否定；疑問句將 be 移到主語前。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "___ I in the right room?",
        "answer": "Am",
        "options": [
          "Is",
          "Are",
          "Am"
        ],
        "explanation": "正確答案：Am。am/is/are 後加 not 形成否定；疑問句將 be 移到主語前。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Choose the correct negative sentence. (be 動詞的否定與疑問)",
        "answer": "They are not late.",
        "options": [
          "They is not late.",
          "They are not late.",
          "They not are late."
        ],
        "explanation": "正確答案：They are not late.。am/is/are 後加 not 形成否定；疑問句將 be 移到主語前。"
      }
    ]
  },
  {
    "id": "a1-a34f-do-questions",
    "level": "A1",
    "module": "grammar",
    "cat": 4,
    "title": "一般現在時的 do / does 問句",
    "objective": "理解並正確運用一般現在時的 do / does 問句。",
    "notes": "I/you/we/they 用 do；he/she/it 用 does，後接動詞原形。",
    "example": "Does Leo play chess?",
    "speaking": {
      "prompt": "問同伴三個日常習慣。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "Do you walk to school? Does your sister walk too?"
    },
    "writing": {
      "prompt": "問同伴三個日常習慣。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "Do you walk to school? Does your sister walk too?"
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "___ your parents work here?",
        "answer": "Do",
        "options": [
          "Does",
          "Is",
          "Do"
        ],
        "explanation": "正確答案：Do。I/you/we/they 用 do；he/she/it 用 does，後接動詞原形。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "___ Anna like milk?",
        "answer": "Does",
        "options": [
          "Are",
          "Does",
          "Do"
        ],
        "explanation": "正確答案：Does。I/you/we/they 用 do；he/she/it 用 does，後接動詞原形。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Does the cat ___ fish?",
        "answer": "eat",
        "options": [
          "eat",
          "eats",
          "eating"
        ],
        "explanation": "正確答案：eat。I/you/we/they 用 do；he/she/it 用 does，後接動詞原形。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Do they ___ English at home?",
        "answer": "speak",
        "options": [
          "speaks",
          "speaking",
          "speak"
        ],
        "explanation": "正確答案：speak。I/you/we/they 用 do；he/she/it 用 does，後接動詞原形。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Choose the correct question. (一般現在時的 do / does 問句)",
        "answer": "Does Tom live nearby?",
        "options": [
          "Do Tom live nearby?",
          "Does Tom live nearby?",
          "Does Tom lives nearby?"
        ],
        "explanation": "正確答案：Does Tom live nearby?。I/you/we/they 用 do；he/she/it 用 does，後接動詞原形。"
      }
    ]
  },
  {
    "id": "a1-a34f-do-negative",
    "level": "A1",
    "module": "grammar",
    "cat": 4,
    "title": "一般現在時的 don't / doesn't",
    "objective": "理解並正確運用一般現在時的 don't / doesn't。",
    "notes": "don't 和 doesn't 後面接動詞原形；第三人稱單數用 doesn't。",
    "example": "She doesn't drink coffee.",
    "speaking": {
      "prompt": "寫出兩項自己與家人不做的事。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "I don't eat meat. My brother doesn't eat fish."
    },
    "writing": {
      "prompt": "寫出兩項自己與家人不做的事。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "I don't eat meat. My brother doesn't eat fish."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "I ___ play tennis on Mondays.",
        "answer": "don't",
        "options": [
          "doesn't",
          "isn't",
          "don't"
        ],
        "explanation": "正確答案：don't。don't 和 doesn't 後面接動詞原形；第三人稱單數用 doesn't。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Ben ___ like onions.",
        "answer": "doesn't",
        "options": [
          "aren't",
          "doesn't",
          "don't"
        ],
        "explanation": "正確答案：doesn't。don't 和 doesn't 後面接動詞原形；第三人稱單數用 doesn't。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Mum doesn't ___ a car.",
        "answer": "drive",
        "options": [
          "drive",
          "drives",
          "driving"
        ],
        "explanation": "正確答案：drive。don't 和 doesn't 後面接動詞原形；第三人稱單數用 doesn't。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Our dogs ___ sleep outside.",
        "answer": "don't",
        "options": [
          "doesn't",
          "isn't",
          "don't"
        ],
        "explanation": "正確答案：don't。don't 和 doesn't 後面接動詞原形；第三人稱單數用 doesn't。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Choose the correct sentence. (一般現在時的 don't / doesn't)",
        "answer": "She doesn't wear glasses.",
        "options": [
          "She don't wear glasses.",
          "She doesn't wear glasses.",
          "She doesn't wears glasses."
        ],
        "explanation": "正確答案：She doesn't wear glasses.。don't 和 doesn't 後面接動詞原形；第三人稱單數用 doesn't。"
      }
    ]
  },
  {
    "id": "a1-a34f-irregular-plurals",
    "level": "A1",
    "module": "grammar",
    "cat": 4,
    "title": "不規則名詞複數",
    "objective": "理解並正確運用不規則名詞複數。",
    "notes": "部分名詞複數不加 s，例如 child→children、man→men、foot→feet、tooth→teeth；sheep 單複數同形。",
    "example": "Two children are feeding three sheep.",
    "speaking": {
      "prompt": "描述圖中不同人物與動物的數量。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "Three children and two men are standing near four sheep."
    },
    "writing": {
      "prompt": "描述圖中不同人物與動物的數量。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "Three children and two men are standing near four sheep."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "One child, two ___.",
        "answer": "children",
        "options": [
          "childs",
          "childes",
          "children"
        ],
        "explanation": "正確答案：children。部分名詞複數不加 s，例如 child→children、man→men、foot→feet、tooth→teeth；sheep 單複數同形。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "One foot, two ___.",
        "answer": "feet",
        "options": [
          "feets",
          "feet",
          "foots"
        ],
        "explanation": "正確答案：feet。部分名詞複數不加 s，例如 child→children、man→men、foot→feet、tooth→teeth；sheep 單複數同形。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "One tooth, three ___.",
        "answer": "teeth",
        "options": [
          "teeth",
          "tooths",
          "teeths"
        ],
        "explanation": "正確答案：teeth。部分名詞複數不加 s，例如 child→children、man→men、foot→feet、tooth→teeth；sheep 單複數同形。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "One man, four ___.",
        "answer": "men",
        "options": [
          "mans",
          "mens",
          "men"
        ],
        "explanation": "正確答案：men。部分名詞複數不加 s，例如 child→children、man→men、foot→feet、tooth→teeth；sheep 單複數同形。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "One sheep, five ___.",
        "answer": "sheep",
        "options": [
          "sheepes",
          "sheep",
          "sheeps"
        ],
        "explanation": "正確答案：sheep。部分名詞複數不加 s，例如 child→children、man→men、foot→feet、tooth→teeth；sheep 單複數同形。"
      }
    ]
  },
  {
    "id": "a1-a34f-possessive-s",
    "level": "A1",
    "module": "grammar",
    "cat": 4,
    "title": "名詞所有格 's 與 s'",
    "objective": "理解並正確運用名詞所有格 's 與 s'。",
    "notes": "單數名詞及不以 s 結尾的複數加 's；以 s 結尾的規則複數只加撇號。",
    "example": "This is the children's room.",
    "speaking": {
      "prompt": "描述三件物品屬於誰。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "This is Lucy's pencil. Those are the boys' shoes."
    },
    "writing": {
      "prompt": "描述三件物品屬於誰。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "This is Lucy's pencil. Those are the boys' shoes."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The bag belongs to Mia. It is ___ bag.",
        "answer": "Mia's",
        "options": [
          "Mias",
          "Mias'",
          "Mia's"
        ],
        "explanation": "正確答案：Mia's。單數名詞及不以 s 結尾的複數加 's；以 s 結尾的規則複數只加撇號。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The hats belong to two girls. They are the ___ hats.",
        "answer": "girls'",
        "options": [
          "girls",
          "girls'",
          "girl's"
        ],
        "explanation": "正確答案：girls'。單數名詞及不以 s 結尾的複數加 's；以 s 結尾的規則複數只加撇號。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The toys belong to the children. They are the ___ toys.",
        "answer": "children's",
        "options": [
          "children's",
          "childrens'",
          "children"
        ],
        "explanation": "正確答案：children's。單數名詞及不以 s 結尾的複數加 's；以 s 結尾的規則複數只加撇號。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The book belongs to one teacher. It is the ___ book.",
        "answer": "teacher's",
        "options": [
          "teachers'",
          "teachers",
          "teacher's"
        ],
        "explanation": "正確答案：teacher's。單數名詞及不以 s 結尾的複數加 's；以 s 結尾的規則複數只加撇號。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The room belongs to three sisters. It is the ___ room.",
        "answer": "sisters'",
        "options": [
          "sisters",
          "sisters'",
          "sister's"
        ],
        "explanation": "正確答案：sisters'。單數名詞及不以 s 結尾的複數加 's；以 s 結尾的規則複數只加撇號。"
      }
    ]
  },
  {
    "id": "a1-a34f-imperatives",
    "level": "A1",
    "module": "grammar",
    "cat": 4,
    "title": "祈使句及禁止指令",
    "objective": "理解並正確運用祈使句及禁止指令。",
    "notes": "用動詞原形提出指令；用 Don't + 原形表示禁止。",
    "example": "Open your book. Don't run.",
    "speaking": {
      "prompt": "為教室設計三項安全指令。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "Close the door. Don't push. Keep your desk clean."
    },
    "writing": {
      "prompt": "為教室設計三項安全指令。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "Close the door. Don't push. Keep your desk clean."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "___ your hands before lunch.",
        "answer": "Wash",
        "options": [
          "Washes",
          "Washing",
          "Wash"
        ],
        "explanation": "正確答案：Wash。用動詞原形提出指令；用 Don't + 原形表示禁止。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Don't ___ the hot pan.",
        "answer": "touch",
        "options": [
          "touching",
          "touch",
          "touches"
        ],
        "explanation": "正確答案：touch。用動詞原形提出指令；用 Don't + 原形表示禁止。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Please ___ here quietly.",
        "answer": "sit",
        "options": [
          "sit",
          "sits",
          "sitting"
        ],
        "explanation": "正確答案：sit。用動詞原形提出指令；用 Don't + 原形表示禁止。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "___ open the window; it is raining.",
        "answer": "Don't",
        "options": [
          "Doesn't",
          "Not to",
          "Don't"
        ],
        "explanation": "正確答案：Don't。用動詞原形提出指令；用 Don't + 原形表示禁止。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Choose the correct instruction. (祈使句及禁止指令)",
        "answer": "Turn left at the gate.",
        "options": [
          "Turning left at the gate.",
          "Turn left at the gate.",
          "Turns left at the gate."
        ],
        "explanation": "正確答案：Turn left at the gate.。用動詞原形提出指令；用 Don't + 原形表示禁止。"
      }
    ]
  },
  {
    "id": "a1-a34f-time-prepositions",
    "level": "A1",
    "module": "grammar",
    "cat": 4,
    "title": "時間介詞 at / on / in",
    "objective": "理解並正確運用時間介詞 at / on / in。",
    "notes": "at 用於具體時間；on 用於日子及日期；in 用於月份、年份及一般早午晚。",
    "example": "At seven on Monday in May.",
    "speaking": {
      "prompt": "寫下三個不同類型的活動時間。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "I swim at six on Friday. My birthday is in July."
    },
    "writing": {
      "prompt": "寫下三個不同類型的活動時間。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "I swim at six on Friday. My birthday is in July."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The film starts ___ 8 p.m.",
        "answer": "at",
        "options": [
          "on",
          "in",
          "at"
        ],
        "explanation": "正確答案：at。at 用於具體時間；on 用於日子及日期；in 用於月份、年份及一般早午晚。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "We have music ___ Tuesday.",
        "answer": "on",
        "options": [
          "in",
          "on",
          "at"
        ],
        "explanation": "正確答案：on。at 用於具體時間；on 用於日子及日期；in 用於月份、年份及一般早午晚。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "School begins ___ September.",
        "answer": "in",
        "options": [
          "in",
          "on",
          "at"
        ],
        "explanation": "正確答案：in。at 用於具體時間；on 用於日子及日期；in 用於月份、年份及一般早午晚。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The party is ___ 12 June.",
        "answer": "on",
        "options": [
          "at",
          "in",
          "on"
        ],
        "explanation": "正確答案：on。at 用於具體時間；on 用於日子及日期；in 用於月份、年份及一般早午晚。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "I read ___ the afternoon.",
        "answer": "in",
        "options": [
          "on",
          "in",
          "at"
        ],
        "explanation": "正確答案：in。at 用於具體時間；on 用於日子及日期；in 用於月份、年份及一般早午晚。"
      }
    ]
  },
  {
    "id": "a2-a34f-past-negative",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "一般過去時的否定及原形",
    "objective": "理解並正確運用一般過去時的否定及原形。",
    "notes": "didn't 後接動詞原形，不再使用過去式。be 動詞的過去否定用 wasn't/weren't。",
    "example": "I didn't see the bus. It wasn't there.",
    "speaking": {
      "prompt": "描述昨天沒有發生的兩件事。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "We didn't visit the museum. It wasn't open."
    },
    "writing": {
      "prompt": "描述昨天沒有發生的兩件事。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "We didn't visit the museum. It wasn't open."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "We didn't ___ the match yesterday.",
        "answer": "watch",
        "options": [
          "watched",
          "watching",
          "watch"
        ],
        "explanation": "正確答案：watch。didn't 後接動詞原形，不再使用過去式。be 動詞的過去否定用 wasn't/weren't。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "I ___ at school last Sunday.",
        "answer": "wasn't",
        "options": [
          "weren't",
          "wasn't",
          "didn't be"
        ],
        "explanation": "正確答案：wasn't。didn't 後接動詞原形，不再使用過去式。be 動詞的過去否定用 wasn't/weren't。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The children ___ at the park last night.",
        "answer": "weren't",
        "options": [
          "weren't",
          "wasn't",
          "didn't be"
        ],
        "explanation": "正確答案：weren't。didn't 後接動詞原形，不再使用過去式。be 動詞的過去否定用 wasn't/weren't。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "She didn't ___ her lunch.",
        "answer": "bring",
        "options": [
          "brought",
          "bringing",
          "bring"
        ],
        "explanation": "正確答案：bring。didn't 後接動詞原形，不再使用過去式。be 動詞的過去否定用 wasn't/weren't。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Choose the correct sentence. (一般過去時的否定及原形)",
        "answer": "He didn't go to the shop.",
        "options": [
          "He not went to the shop.",
          "He didn't go to the shop.",
          "He didn't went to the shop."
        ],
        "explanation": "正確答案：He didn't go to the shop.。didn't 後接動詞原形，不再使用過去式。be 動詞的過去否定用 wasn't/weren't。"
      }
    ]
  },
  {
    "id": "a2-a34f-past-irregular",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "常用不規則動詞過去式",
    "objective": "理解並正確運用常用不規則動詞過去式。",
    "notes": "不規則過去式需逐個記憶，例如 go→went、buy→bought、take→took、see→saw、eat→ate。",
    "example": "Yesterday we went to the zoo.",
    "speaking": {
      "prompt": "用三個不規則過去式描述昨天。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "I went to the market, bought fruit and ate an apple."
    },
    "writing": {
      "prompt": "用三個不規則過去式描述昨天。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "I went to the market, bought fruit and ate an apple."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Yesterday I ___ a new notebook. (buy)",
        "answer": "bought",
        "options": [
          "buyed",
          "buy",
          "bought"
        ],
        "explanation": "正確答案：bought。不規則過去式需逐個記憶，例如 go→went、buy→bought、take→took、see→saw、eat→ate。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Last night they ___ a film. (see)",
        "answer": "saw",
        "options": [
          "see",
          "saw",
          "seed"
        ],
        "explanation": "正確答案：saw。不規則過去式需逐個記憶，例如 go→went、buy→bought、take→took、see→saw、eat→ate。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "On Sunday we ___ the bus. (take)",
        "answer": "took",
        "options": [
          "took",
          "taked",
          "take"
        ],
        "explanation": "正確答案：took。不規則過去式需逐個記憶，例如 go→went、buy→bought、take→took、see→saw、eat→ate。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "He ___ a sandwich an hour ago. (eat)",
        "answer": "ate",
        "options": [
          "eated",
          "eat",
          "ate"
        ],
        "explanation": "正確答案：ate。不規則過去式需逐個記憶，例如 go→went、buy→bought、take→took、see→saw、eat→ate。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Last week she ___ to Macau. (go)",
        "answer": "went",
        "options": [
          "go",
          "went",
          "goed"
        ],
        "explanation": "正確答案：went。不規則過去式需逐個記憶，例如 go→went、buy→bought、take→took、see→saw、eat→ate。"
      }
    ]
  },
  {
    "id": "a2-a34f-must-obligation",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "must / mustn't / don't have to",
    "objective": "理解並正確運用must / mustn't / don't have to。",
    "notes": "must 表示必須；mustn't 表示禁止；don't have to 表示沒有必要。",
    "example": "You must stop at a red light. You don't have to pay for a free ticket.",
    "speaking": {
      "prompt": "寫三條規則，分別表示必須、禁止及不必要。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "You must wear a helmet. You mustn't ride on the pavement. You don't have to bring a lock."
    },
    "writing": {
      "prompt": "寫三條規則，分別表示必須、禁止及不必要。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "You must wear a helmet. You mustn't ride on the pavement. You don't have to bring a lock."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The sign says NO ENTRY. You ___ go in.",
        "answer": "mustn't",
        "options": [
          "must",
          "don't have to",
          "mustn't"
        ],
        "explanation": "正確答案：mustn't。must 表示必須；mustn't 表示禁止；don't have to 表示沒有必要。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "A helmet is compulsory. You ___ wear one.",
        "answer": "must",
        "options": [
          "don't have to",
          "must",
          "mustn't"
        ],
        "explanation": "正確答案：must。must 表示必須；mustn't 表示禁止；don't have to 表示沒有必要。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The ticket is optional. You ___ buy one.",
        "answer": "don't have to",
        "options": [
          "don't have to",
          "must",
          "mustn't"
        ],
        "explanation": "正確答案：don't have to。must 表示必須；mustn't 表示禁止；don't have to 表示沒有必要。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The rules forbid phones. Pupils ___ use them.",
        "answer": "mustn't",
        "options": [
          "must",
          "don't have to",
          "mustn't"
        ],
        "explanation": "正確答案：mustn't。must 表示必須；mustn't 表示禁止；don't have to 表示沒有必要。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Everyone is required to sign in. Visitors ___ sign in.",
        "answer": "must",
        "options": [
          "don't have to",
          "must",
          "mustn't"
        ],
        "explanation": "正確答案：must。must 表示必須；mustn't 表示禁止；don't have to 表示沒有必要。"
      }
    ]
  },
  {
    "id": "a2-a34f-superlative",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "最高級及比較範圍",
    "objective": "理解並正確運用最高級及比較範圍。",
    "notes": "短形容詞通常用 the + -est；長形容詞用 the most；good→best。比較範圍常以 in/of 表示。",
    "example": "Ella is the tallest of the three.",
    "speaking": {
      "prompt": "比較三種物品並說出最便宜的一個。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "Of the three bags, the blue one is the cheapest."
    },
    "writing": {
      "prompt": "比較三種物品並說出最便宜的一個。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "Of the three bags, the blue one is the cheapest."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Of the three roads, this is the ___. (short)",
        "answer": "shortest",
        "options": [
          "shorter",
          "most short",
          "shortest"
        ],
        "explanation": "正確答案：shortest。短形容詞通常用 the + -est；長形容詞用 the most；good→best。比較範圍常以 in/of 表示。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "This is the ___ book in the set. (interesting)",
        "answer": "most interesting",
        "options": [
          "interestingest",
          "most interesting",
          "more interesting"
        ],
        "explanation": "正確答案：most interesting。短形容詞通常用 the + -est；長形容詞用 the most；good→best。比較範圍常以 in/of 表示。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Of all the runners, she is the ___. (fast)",
        "answer": "fastest",
        "options": [
          "fastest",
          "faster",
          "most fast"
        ],
        "explanation": "正確答案：fastest。短形容詞通常用 the + -est；長形容詞用 the most；good→best。比較範圍常以 in/of 表示。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "That was the ___ meal of our holiday. (good)",
        "answer": "best",
        "options": [
          "better",
          "goodest",
          "best"
        ],
        "explanation": "正確答案：best。短形容詞通常用 the + -est；長形容詞用 the most；good→best。比較範圍常以 in/of 表示。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "This is the ___ box of the four. (heavy)",
        "answer": "heaviest",
        "options": [
          "most heavy",
          "heaviest",
          "heavier"
        ],
        "explanation": "正確答案：heaviest。短形容詞通常用 the + -est；長形容詞用 the most；good→best。比較範圍常以 in/of 表示。"
      }
    ]
  },
  {
    "id": "a2-a34f-some-any",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "some / any 的基本用法",
    "objective": "理解並正確運用some / any 的基本用法。",
    "notes": "一般肯定句用 some；一般否定句和中性疑問句用 any。提供食物或提出請求時常用 some。",
    "example": "There is some juice. Is there any milk?",
    "speaking": {
      "prompt": "用 some 和 any 描述冰箱內的食物。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "There are some apples, but there isn't any cheese."
    },
    "writing": {
      "prompt": "用 some 和 any 描述冰箱內的食物。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "There are some apples, but there isn't any cheese."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "There are ___ oranges in the bowl.",
        "answer": "some",
        "options": [
          "some",
          "a",
          "much"
        ],
        "explanation": "正確答案：some。一般肯定句用 some；一般否定句和中性疑問句用 any。提供食物或提出請求時常用 some。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "We haven't got ___ eggs.",
        "answer": "any",
        "options": [
          "much",
          "any",
          "some"
        ],
        "explanation": "正確答案：any。一般肯定句用 some；一般否定句和中性疑問句用 any。提供食物或提出請求時常用 some。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Are there ___ pencils in the drawer?",
        "answer": "any",
        "options": [
          "any",
          "much",
          "a"
        ],
        "explanation": "正確答案：any。一般肯定句用 some；一般否定句和中性疑問句用 any。提供食物或提出請求時常用 some。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Would you like ___ tea?",
        "answer": "some",
        "options": [
          "many",
          "a few",
          "some"
        ],
        "explanation": "正確答案：some。一般肯定句用 some；一般否定句和中性疑問句用 any。提供食物或提出請求時常用 some。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "There isn't ___ sugar left.",
        "answer": "any",
        "options": [
          "a few",
          "any",
          "many"
        ],
        "explanation": "正確答案：any。一般肯定句用 some；一般否定句和中性疑問句用 any。提供食物或提出請求時常用 some。"
      }
    ]
  },
  {
    "id": "a2-a34f-past-continuous",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "過去進行時的基本結構",
    "objective": "理解並正確運用過去進行時的基本結構。",
    "notes": "was/were + -ing 表示過去某一時刻正在進行的動作；主語決定 was 或 were。",
    "example": "At nine last night I was reading.",
    "speaking": {
      "prompt": "描述昨晚八點自己和家人的活動。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "At eight I was doing homework. My parents were cooking."
    },
    "writing": {
      "prompt": "描述昨晚八點自己和家人的活動。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "At eight I was doing homework. My parents were cooking."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "At seven yesterday, I ___ breakfast. (eat)",
        "answer": "was eating",
        "options": [
          "were eating",
          "am eating",
          "was eating"
        ],
        "explanation": "正確答案：was eating。was/were + -ing 表示過去某一時刻正在進行的動作；主語決定 was 或 were。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "At noon yesterday, the boys ___ football. (play)",
        "answer": "were playing",
        "options": [
          "are playing",
          "were playing",
          "was playing"
        ],
        "explanation": "正確答案：were playing。was/were + -ing 表示過去某一時刻正在進行的動作；主語決定 was 或 were。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "When I called, she ___ a shower. (take)",
        "answer": "was taking",
        "options": [
          "was taking",
          "were taking",
          "is taking"
        ],
        "explanation": "正確答案：was taking。was/were + -ing 表示過去某一時刻正在進行的動作；主語決定 was 或 were。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "At that moment we ___ for the bus. (wait)",
        "answer": "were waiting",
        "options": [
          "was waiting",
          "are waiting",
          "were waiting"
        ],
        "explanation": "正確答案：were waiting。was/were + -ing 表示過去某一時刻正在進行的動作；主語決定 was 或 were。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Choose the correct past continuous sentence. (過去進行時的基本結構)",
        "answer": "They were sleeping at midnight.",
        "options": [
          "They were sleep at midnight.",
          "They were sleeping at midnight.",
          "They was sleeping at midnight."
        ],
        "explanation": "正確答案：They were sleeping at midnight.。was/were + -ing 表示過去某一時刻正在進行的動作；主語決定 was 或 were。"
      }
    ]
  },
  {
    "id": "a2-a34f-infinitive-purpose",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "不定式表示目的",
    "objective": "理解並正確運用不定式表示目的。",
    "notes": "to + 動詞原形可回答 why，說明做某事的目的。",
    "example": "I went to the library to study.",
    "speaking": {
      "prompt": "寫出三個出門做事的目的。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "I went to the shop to buy bread."
    },
    "writing": {
      "prompt": "寫出三個出門做事的目的。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "I went to the shop to buy bread."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "I went to the post office ___ a parcel.",
        "answer": "to send",
        "options": [
          "sending",
          "sent",
          "to send"
        ],
        "explanation": "正確答案：to send。to + 動詞原形可回答 why，說明做某事的目的。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "She opened the window ___ some fresh air.",
        "answer": "to get",
        "options": [
          "gets",
          "to get",
          "got"
        ],
        "explanation": "正確答案：to get。to + 動詞原形可回答 why，說明做某事的目的。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "We saved money ___ a bicycle.",
        "answer": "to buy",
        "options": [
          "to buy",
          "bought",
          "buying"
        ],
        "explanation": "正確答案：to buy。to + 動詞原形可回答 why，說明做某事的目的。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "He used a torch ___ in the dark.",
        "answer": "to see",
        "options": [
          "saw",
          "sees",
          "to see"
        ],
        "explanation": "正確答案：to see。to + 動詞原形可回答 why，說明做某事的目的。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Which sentence explicitly uses a to-infinitive to express purpose?",
        "answer": "I called to ask a question.",
        "options": [
          "I called at six.",
          "I called to ask a question.",
          "I called and asked a question yesterday."
        ],
        "explanation": "正確答案：I called to ask a question.。to + 動詞原形可回答 why，說明做某事的目的。"
      }
    ]
  },
  {
    "id": "a2-a34f-adverbs-manner",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "方式副詞及不規則形式",
    "objective": "理解並正確運用方式副詞及不規則形式。",
    "notes": "方式副詞描述動作如何進行，常用 adjective + -ly；good→well，fast 保持不變。",
    "example": "She sings well and speaks clearly.",
    "speaking": {
      "prompt": "描述三個人如何完成動作。",
      "checks": [
        "完整說出句子",
        "正確使用本節語法"
      ],
      "model": "Ben runs fast. Anna reads quietly. Leo draws well."
    },
    "writing": {
      "prompt": "描述三個人如何完成動作。",
      "checks": [
        "完成指定內容",
        "檢查本節語法及標點"
      ],
      "model": "Ben runs fast. Anna reads quietly. Leo draws well."
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The nurse spoke ___. (quiet)",
        "answer": "quietly",
        "options": [
          "quiet",
          "quietness",
          "quietly"
        ],
        "explanation": "正確答案：quietly。方式副詞描述動作如何進行，常用 adjective + -ly；good→well，fast 保持不變。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "She plays the piano ___. (good)",
        "answer": "well",
        "options": [
          "goodly",
          "well",
          "good"
        ],
        "explanation": "正確答案：well。方式副詞描述動作如何進行，常用 adjective + -ly；good→well，fast 保持不變。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The athlete can run ___. (fast)",
        "answer": "fast",
        "options": [
          "fast",
          "fastly",
          "fastest"
        ],
        "explanation": "正確答案：fast。方式副詞描述動作如何進行，常用 adjective + -ly；good→well，fast 保持不變。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "He carried the glass ___. (careful)",
        "answer": "carefully",
        "options": [
          "careful",
          "carefulness",
          "carefully"
        ],
        "explanation": "正確答案：carefully。方式副詞描述動作如何進行，常用 adjective + -ly；good→well，fast 保持不變。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Please write ___. (clear)",
        "answer": "clearly",
        "options": [
          "clearness",
          "clearly",
          "clear"
        ],
        "explanation": "正確答案：clearly。方式副詞描述動作如何進行，常用 adjective + -ly；good→well，fast 保持不變。"
      }
    ]
  }
]);

WPCurriculum.lessons.push(...[
  {
    "id": "a2plus-a34i-ever-never",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "現在完成時：ever 與 never",
    "objective": "理解並在實際語境中運用現在完成時：ever 與 never",
    "notes": "用 have/has + 過去分詞詢問或描述截至目前的經歷；ever 常用於經歷問句，never 本身已是否定。",
    "example": "Have you ever ridden a horse? I have never ridden one.",
    "speaking": {
      "prompt": "問朋友是否曾經露營，再說自己從未露營。",
      "model": "Have you ever been camping? I have never been camping.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "問朋友是否曾經露營，再說自己從未露營。",
      "model": "Have you ever been camping? I have never been camping.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Have you ever ___ a camel?",
        "answer": "ridden",
        "options": [
          "ridden",
          "rode",
          "ride"
        ],
        "explanation": "正確答案：ridden。用 have/has + 過去分詞詢問或描述截至目前的經歷；ever 常用於經歷問句，never 本身已是否定。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "She has never ___ sushi.",
        "answer": "tried",
        "options": [
          "try",
          "trying",
          "tried"
        ],
        "explanation": "正確答案：tried。用 have/has + 過去分詞詢問或描述截至目前的經歷；ever 常用於經歷問句，never 本身已是否定。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "___ your brother ever flown abroad?",
        "answer": "Has",
        "options": [
          "Did",
          "Has",
          "Have"
        ],
        "explanation": "正確答案：Has。用 have/has + 過去分詞詢問或描述截至目前的經歷；ever 常用於經歷問句，never 本身已是否定。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "I have never ___ that film.",
        "answer": "seen",
        "options": [
          "seen",
          "saw",
          "see"
        ],
        "explanation": "正確答案：seen。用 have/has + 過去分詞詢問或描述截至目前的經歷；ever 常用於經歷問句，never 本身已是否定。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Which sentence describes experience without a finished time?",
        "answer": "Have you ever visited Rome?",
        "options": [
          "Did you visit Rome last May?",
          "Are you visiting Rome tomorrow?",
          "Have you ever visited Rome?"
        ],
        "explanation": "正確答案：Have you ever visited Rome?。用 have/has + 過去分詞詢問或描述截至目前的經歷；ever 常用於經歷問句，never 本身已是否定。"
      }
    ]
  },
  {
    "id": "a2plus-a34i-just-already-yet",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "現在完成時：just / already / yet",
    "objective": "理解並在實際語境中運用現在完成時：just / already / yet",
    "notes": "just 表示剛完成，already 表示已完成，yet 常見於否定及問句句末。三者在句中位置不同。",
    "example": "I have just arrived. She has already left. Have you finished yet?",
    "speaking": {
      "prompt": "寫短訊說你剛到車站，但朋友還沒到。",
      "model": "I have just arrived at the station. My friend has not arrived yet.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "寫短訊說你剛到車站，但朋友還沒到。",
      "model": "I have just arrived at the station. My friend has not arrived yet.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "I haven’t sent the email ___.",
        "answer": "yet",
        "options": [
          "yet",
          "already yesterday",
          "never"
        ],
        "explanation": "正確答案：yet。just 表示剛完成，already 表示已完成，yet 常見於否定及問句句末。三者在句中位置不同。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Choose the correct word order.",
        "answer": "She has just left.",
        "options": [
          "She just has left.",
          "She has left just.",
          "She has just left."
        ],
        "explanation": "正確答案：She has just left.。just 表示剛完成，already 表示已完成，yet 常見於否定及問句句末。三者在句中位置不同。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Have they paid ___?",
        "answer": "yet",
        "options": [
          "already yesterday",
          "yet",
          "never"
        ],
        "explanation": "正確答案：yet。just 表示剛完成，already 表示已完成，yet 常見於否定及問句句末。三者在句中位置不同。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Which means the task is completed sooner than expected?",
        "answer": "I have already finished.",
        "options": [
          "I have already finished.",
          "I haven’t finished yet.",
          "I will finish later."
        ],
        "explanation": "正確答案：I have already finished.。just 表示剛完成，already 表示已完成，yet 常見於否定及問句句末。三者在句中位置不同。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Choose the correct present perfect form.",
        "answer": "He has just eaten.",
        "options": [
          "He has just ate.",
          "He have just eaten.",
          "He has just eaten."
        ],
        "explanation": "正確答案：He has just eaten.。just 表示剛完成，already 表示已完成，yet 常見於否定及問句句末。三者在句中位置不同。"
      }
    ]
  },
  {
    "id": "a2plus-a34i-present-passive",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "一般現在時被動語態",
    "objective": "理解並在實際語境中運用一般現在時被動語態",
    "notes": "am/is/are + 過去分詞，強調接受動作的人或事物。主語單複數決定 be 形式。",
    "example": "These bags are made from recycled plastic.",
    "speaking": {
      "prompt": "用被動語態說明圖書館每天如何處理還書。",
      "model": "Returned books are checked every morning. They are then put on the shelves.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "用被動語態說明圖書館每天如何處理還書。",
      "model": "Returned books are checked every morning. They are then put on the shelves.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "This cheese ___ made in France.",
        "answer": "is",
        "options": [
          "is",
          "are",
          "does"
        ],
        "explanation": "正確答案：is。am/is/are + 過去分詞，強調接受動作的人或事物。主語單複數決定 be 形式。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The floors are ___ every day.",
        "answer": "cleaned",
        "options": [
          "clean",
          "cleaning",
          "cleaned"
        ],
        "explanation": "正確答案：cleaned。am/is/are + 過去分詞，強調接受動作的人或事物。主語單複數決定 be 形式。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "These letters ___ delivered every morning.",
        "answer": "are",
        "options": [
          "has",
          "are",
          "is"
        ],
        "explanation": "正確答案：are。am/is/are + 過去分詞，強調接受動作的人或事物。主語單複數決定 be 形式。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Choose the passive sentence.",
        "answer": "The door is locked at night.",
        "options": [
          "The door is locked at night.",
          "The guard locks the door at night.",
          "The guard is locking the door."
        ],
        "explanation": "正確答案：The door is locked at night.。am/is/are + 過去分詞，強調接受動作的人或事物。主語單複數決定 be 形式。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "English is ___ in many countries.",
        "answer": "spoken",
        "options": [
          "spoke",
          "speaking",
          "spoken"
        ],
        "explanation": "正確答案：spoken。am/is/are + 過去分詞，強調接受動作的人或事物。主語單複數決定 be 形式。"
      }
    ]
  },
  {
    "id": "a2plus-a34i-past-passive",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "一般過去時被動語態",
    "objective": "理解並在實際語境中運用一般過去時被動語態",
    "notes": "was/were + 過去分詞，描述過去某個接受動作的事物。可用 by 補充施事者。",
    "example": "The bridge was built in 1990.",
    "speaking": {
      "prompt": "用兩句被動語態描述昨天學校活動的準備。",
      "model": "The hall was decorated yesterday. The chairs were arranged in rows.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "用兩句被動語態描述昨天學校活動的準備。",
      "model": "The hall was decorated yesterday. The chairs were arranged in rows.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The windows ___ repaired yesterday.",
        "answer": "were",
        "options": [
          "were",
          "are",
          "was"
        ],
        "explanation": "正確答案：were。was/were + 過去分詞，描述過去某個接受動作的事物。可用 by 補充施事者。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The picture was ___ by a student.",
        "answer": "painted",
        "options": [
          "paint",
          "painting",
          "painted"
        ],
        "explanation": "正確答案：painted。was/were + 過去分詞，描述過去某個接受動作的事物。可用 by 補充施事者。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "My bag ___ found last night.",
        "answer": "was",
        "options": [
          "is",
          "was",
          "were"
        ],
        "explanation": "正確答案：was。was/were + 過去分詞，描述過去某個接受動作的事物。可用 by 補充施事者。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Choose the past passive sentence.",
        "answer": "The road was closed last Sunday.",
        "options": [
          "The road was closed last Sunday.",
          "The road is closed every Sunday.",
          "They closed the road last Sunday."
        ],
        "explanation": "正確答案：The road was closed last Sunday.。was/were + 過去分詞，描述過去某個接受動作的事物。可用 by 補充施事者。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The documents were ___ to the office yesterday.",
        "answer": "sent",
        "options": [
          "send",
          "sending",
          "sent"
        ],
        "explanation": "正確答案：sent。was/were + 過去分詞，描述過去某個接受動作的事物。可用 by 補充施事者。"
      }
    ]
  },
  {
    "id": "a2plus-a34i-gerund-infinitive",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "動詞後接 -ing 或 to 不定式",
    "objective": "理解並在實際語境中運用動詞後接 -ing 或 to 不定式",
    "notes": "enjoy、avoid、finish 後常接 -ing；want、decide、hope 後常接 to + 原形。須按前一動詞選擇。",
    "example": "I enjoy swimming, but I want to learn to sail.",
    "speaking": {
      "prompt": "描述一項你喜歡的活動及一項你打算學習的活動。",
      "model": "I enjoy drawing. I hope to learn to paint.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "描述一項你喜歡的活動及一項你打算學習的活動。",
      "model": "I enjoy drawing. I hope to learn to paint.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "He enjoys ___ chess.",
        "answer": "playing",
        "options": [
          "playing",
          "to play",
          "play"
        ],
        "explanation": "正確答案：playing。enjoy、avoid、finish 後常接 -ing；want、decide、hope 後常接 to + 原形。須按前一動詞選擇。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "We decided ___ at home.",
        "answer": "to stay",
        "options": [
          "staying",
          "stay",
          "to stay"
        ],
        "explanation": "正確答案：to stay。enjoy、avoid、finish 後常接 -ing；want、decide、hope 後常接 to + 原形。須按前一動詞選擇。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Please finish ___ your name.",
        "answer": "writing",
        "options": [
          "write",
          "writing",
          "to write"
        ],
        "explanation": "正確答案：writing。enjoy、avoid、finish 後常接 -ing；want、decide、hope 後常接 to + 原形。須按前一動詞選擇。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "They hope ___ the match.",
        "answer": "to win",
        "options": [
          "to win",
          "winning",
          "win"
        ],
        "explanation": "正確答案：to win。enjoy、avoid、finish 後常接 -ing；want、decide、hope 後常接 to + 原形。須按前一動詞選擇。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "She avoids ___ late.",
        "answer": "arriving",
        "options": [
          "to arrive",
          "arrive",
          "arriving"
        ],
        "explanation": "正確答案：arriving。enjoy、avoid、finish 後常接 -ing；want、decide、hope 後常接 to + 原形。須按前一動詞選擇。"
      }
    ]
  },
  {
    "id": "a2plus-a34i-indefinite-pronouns",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "不定代詞：someone / anyone / no one",
    "objective": "理解並在實際語境中運用不定代詞：someone / anyone / no one",
    "notes": "someone 指某人，anyone 常用於問句或否定句，no one 本身否定；這些代詞通常搭配單數動詞。",
    "example": "Someone is at the door. Is anyone at home? No one is here.",
    "speaking": {
      "prompt": "描述一個空房間，並詢問是否有人留下物品。",
      "model": "No one is in the room. Has anyone left a bag here?",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "描述一個空房間，並詢問是否有人留下物品。",
      "model": "No one is in the room. Has anyone left a bag here?",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The room is empty. ___ is inside.",
        "answer": "No one",
        "options": [
          "No one",
          "Everyone",
          "Someone"
        ],
        "explanation": "正確答案：No one。someone 指某人，anyone 常用於問句或否定句，no one 本身否定；這些代詞通常搭配單數動詞。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Someone ___ waiting outside.",
        "answer": "is",
        "options": [
          "are",
          "be",
          "is"
        ],
        "explanation": "正確答案：is。someone 指某人，anyone 常用於問句或否定句，no one 本身否定；這些代詞通常搭配單數動詞。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "I didn’t see ___ at the bus stop.",
        "answer": "anyone",
        "options": [
          "anyones",
          "anyone",
          "no one"
        ],
        "explanation": "正確答案：anyone。someone 指某人，anyone 常用於問句或否定句，no one 本身否定；這些代詞通常搭配單數動詞。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "___ left a note, but I do not know who.",
        "answer": "Someone",
        "options": [
          "Someone",
          "No one",
          "Nothing"
        ],
        "explanation": "正確答案：Someone。someone 指某人，anyone 常用於問句或否定句，no one 本身否定；這些代詞通常搭配單數動詞。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Choose the standard sentence.",
        "answer": "No one knows the answer.",
        "options": [
          "No one know the answer.",
          "No one don’t know the answer.",
          "No one knows the answer."
        ],
        "explanation": "正確答案：No one knows the answer.。someone 指某人，anyone 常用於問句或否定句，no one 本身否定；這些代詞通常搭配單數動詞。"
      }
    ]
  },
  {
    "id": "a2plus-a34i-reflexives",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "反身代詞：myself / yourself / themselves",
    "objective": "理解並在實際語境中運用反身代詞：myself / yourself / themselves",
    "notes": "動作的主語和賓語指同一人時，可用反身代詞；by oneself 表示獨自或不靠他人。",
    "example": "She taught herself to knit. I did it by myself.",
    "speaking": {
      "prompt": "描述一件你獨立完成的事情及一件朋友自己學會的事。",
      "model": "I made the cake by myself. My friend taught herself to sew.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "描述一件你獨立完成的事情及一件朋友自己學會的事。",
      "model": "I made the cake by myself. My friend taught herself to sew.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "I cut ___ while cooking.",
        "answer": "myself",
        "options": [
          "myself",
          "me",
          "himself"
        ],
        "explanation": "正確答案：myself。動作的主語和賓語指同一人時，可用反身代詞；by oneself 表示獨自或不靠他人。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "The children dressed ___.",
        "answer": "themselves",
        "options": [
          "ourselves",
          "himself",
          "themselves"
        ],
        "explanation": "正確答案：themselves。動作的主語和賓語指同一人時，可用反身代詞；by oneself 表示獨自或不靠他人。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "He taught ___ to swim.",
        "answer": "himself",
        "options": [
          "themselves",
          "himself",
          "herself"
        ],
        "explanation": "正確答案：himself。動作的主語和賓語指同一人時，可用反身代詞；by oneself 表示獨自或不靠他人。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "We built the model by ___.",
        "answer": "ourselves",
        "options": [
          "ourselves",
          "ourself",
          "yourself"
        ],
        "explanation": "正確答案：ourselves。動作的主語和賓語指同一人時，可用反身代詞；by oneself 表示獨自或不靠他人。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Be careful not to hurt ___, Anna.",
        "answer": "yourself",
        "options": [
          "yourselves",
          "myself",
          "yourself"
        ],
        "explanation": "正確答案：yourself。動作的主語和賓語指同一人時，可用反身代詞；by oneself 表示獨自或不靠他人。"
      }
    ]
  },
  {
    "id": "a2plus-a34i-future-time-clause",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "未來時間子句：when / as soon as / before",
    "objective": "理解並在實際語境中運用未來時間子句：when / as soon as / before",
    "notes": "表示未來的時間子句通常用一般現在時，主句可用 will。when、as soon as、before 等連接時間關係。",
    "example": "I will call you as soon as I arrive.",
    "speaking": {
      "prompt": "告訴朋友你到家後會做甚麼，並說明出門前的安排。",
      "model": "I will message you when I get home. I will pack my bag before I leave.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "告訴朋友你到家後會做甚麼，並說明出門前的安排。",
      "model": "I will message you when I get home. I will pack my bag before I leave.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "I will call when I ___ home.",
        "answer": "get",
        "options": [
          "get",
          "will get",
          "got"
        ],
        "explanation": "正確答案：get。表示未來的時間子句通常用一般現在時，主句可用 will。when、as soon as、before 等連接時間關係。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "We will start as soon as she ___.",
        "answer": "arrives",
        "options": [
          "will arrive",
          "arrived",
          "arrives"
        ],
        "explanation": "正確答案：arrives。表示未來的時間子句通常用一般現在時，主句可用 will。when、as soon as、before 等連接時間關係。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Please turn off the lights before you ___.",
        "answer": "leave",
        "options": [
          "left",
          "leave",
          "will leave"
        ],
        "explanation": "正確答案：leave。表示未來的時間子句通常用一般現在時，主句可用 will。when、as soon as、before 等連接時間關係。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "I will wait until the bus ___.",
        "answer": "comes",
        "options": [
          "comes",
          "will come",
          "came"
        ],
        "explanation": "正確答案：comes。表示未來的時間子句通常用一般現在時，主句可用 will。when、as soon as、before 等連接時間關係。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法的答案。",
        "sentence": "Choose the correct future time clause.",
        "answer": "We will eat after Dad gets home.",
        "options": [
          "We will eat after Dad will get home.",
          "We will eat after Dad getting home.",
          "We will eat after Dad gets home."
        ],
        "explanation": "正確答案：We will eat after Dad gets home.。表示未來的時間子句通常用一般現在時，主句可用 will。when、as soon as、before 等連接時間關係。"
      }
    ]
  }
]);

WPCurriculum.lessons.push(...[
  {
    "id": "a1-a34m-have-got",
    "level": "A1",
    "module": "grammar",
    "cat": 4,
    "title": "have got / has got 表示擁有",
    "objective": "理解並在實際語境中運用have got / has got 表示擁有",
    "notes": "英式英語常用 have got 或 has got 表示擁有；第三人稱單數用 has got。否定為 haven’t got / hasn’t got，問句將 have / has 提到主語前。",
    "example": "I have got a pencil. Has Mia got a ruler?",
    "speaking": {
      "prompt": "介紹你和同伴各自有甚麼文具。",
      "model": "I have got a blue pen. My friend has got two pencils.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "介紹你和同伴各自有甚麼文具。",
      "model": "I have got a blue pen. My friend has got two pencils.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "She ___ got a new bag.",
        "answer": "has",
        "options": [
          "have",
          "is",
          "has"
        ],
        "explanation": "正確答案：has。英式英語常用 have got 或 has got 表示擁有；第三人稱單數用 has got。否定為 haven’t got / hasn’t got，問句將 have / has 提到主語前。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "___ you got a ruler?",
        "answer": "Have",
        "options": [
          "Do",
          "Has",
          "Have"
        ],
        "explanation": "正確答案：Have。英式英語常用 have got 或 has got 表示擁有；第三人稱單數用 has got。否定為 haven’t got / hasn’t got，問句將 have / has 提到主語前。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Tom has not ___ a bike.",
        "answer": "got",
        "options": [
          "gets",
          "get",
          "got"
        ],
        "explanation": "正確答案：got。英式英語常用 have got 或 has got 表示擁有；第三人稱單數用 has got。否定為 haven’t got / hasn’t got，問句將 have / has 提到主語前。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "We ___ got two tickets.",
        "answer": "have",
        "options": [
          "have",
          "are",
          "has"
        ],
        "explanation": "正確答案：have。英式英語常用 have got 或 has got 表示擁有；第三人稱單數用 has got。否定為 haven’t got / hasn’t got，問句將 have / has 提到主語前。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the correct question.",
        "answer": "Has Ben got a sister?",
        "options": [
          "Does Ben has got a sister?",
          "Has Ben got a sister?",
          "Have Ben got a sister?"
        ],
        "explanation": "正確答案：Has Ben got a sister?。英式英語常用 have got 或 has got 表示擁有；第三人稱單數用 has got。否定為 haven’t got / hasn’t got，問句將 have / has 提到主語前。"
      }
    ]
  },
  {
    "id": "a1-a34m-place-prepositions",
    "level": "A1",
    "module": "grammar",
    "cat": 4,
    "title": "位置介詞：under / behind / between",
    "objective": "理解並在實際語境中運用位置介詞：under / behind / between",
    "notes": "under 表示在下方，behind 在後方，between 在兩個明確物體之間；in front of 表示在前方，next to 表示相鄰。",
    "example": "The cat is under the table. The chair is between the two desks.",
    "speaking": {
      "prompt": "描述房間內三件物品的位置。",
      "model": "The bag is under the desk. The lamp is next to the bed. The chair is in front of the window.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "描述房間內三件物品的位置。",
      "model": "The bag is under the desk. The lamp is next to the bed. The chair is in front of the window.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The ball is below the table. It is ___ the table.",
        "answer": "under",
        "options": [
          "under",
          "behind",
          "above"
        ],
        "explanation": "正確答案：under。under 表示在下方，behind 在後方，between 在兩個明確物體之間；in front of 表示在前方，next to 表示相鄰。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The bag is at the back of the chair. It is ___ the chair.",
        "answer": "behind",
        "options": [
          "behind",
          "between",
          "in front of"
        ],
        "explanation": "正確答案：behind。under 表示在下方，behind 在後方，between 在兩個明確物體之間；in front of 表示在前方，next to 表示相鄰。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The shop has a bank on one side and a café on the other. It is ___ the bank and the café.",
        "answer": "between",
        "options": [
          "between",
          "behind",
          "under"
        ],
        "explanation": "正確答案：between。under 表示在下方，behind 在後方，between 在兩個明確物體之間；in front of 表示在前方，next to 表示相鄰。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The lamp is right beside the bed. It is ___ the bed.",
        "answer": "next to",
        "options": [
          "next to",
          "above",
          "under"
        ],
        "explanation": "正確答案：next to。under 表示在下方，behind 在後方，between 在兩個明確物體之間；in front of 表示在前方，next to 表示相鄰。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The bus is ahead of the car. It is ___ the car.",
        "answer": "in front of",
        "options": [
          "in front of",
          "behind",
          "under"
        ],
        "explanation": "正確答案：in front of。under 表示在下方，behind 在後方，between 在兩個明確物體之間；in front of 表示在前方，next to 表示相鄰。"
      }
    ]
  },
  {
    "id": "a2-a34m-equal-comparison",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "同級比較：as ... as",
    "objective": "理解並在實際語境中運用同級比較：as ... as",
    "notes": "as + 形容詞或副詞原級 + as 表示程度相同；not as ... as 表示程度不及另一方。不要在兩個 as 中間用比較級。",
    "example": "Mia is as tall as Anna. This book is not as heavy as that one.",
    "speaking": {
      "prompt": "用同級比較描述兩件物品或兩個人的能力。",
      "model": "My bag is as big as yours, but it is not as heavy as yours.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "用同級比較描述兩件物品或兩個人的能力。",
      "model": "My bag is as big as yours, but it is not as heavy as yours.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Tom is as ___ as Ben.",
        "answer": "tall",
        "options": [
          "tall",
          "tallest",
          "taller"
        ],
        "explanation": "正確答案：tall。as + 形容詞或副詞原級 + as 表示程度相同；not as ... as 表示程度不及另一方。不要在兩個 as 中間用比較級。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "This task is not as easy ___ the last one.",
        "answer": "as",
        "options": [
          "than",
          "like",
          "as"
        ],
        "explanation": "正確答案：as。as + 形容詞或副詞原級 + as 表示程度相同；not as ... as 表示程度不及另一方。不要在兩個 as 中間用比較級。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Both girls run at the same speed. Mia runs ___ Anna.",
        "answer": "as fast as",
        "options": [
          "faster than",
          "as fast as",
          "not as fast as"
        ],
        "explanation": "正確答案：as fast as。as + 形容詞或副詞原級 + as 表示程度相同；not as ... as 表示程度不及另一方。不要在兩個 as 中間用比較級。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the correct sentence.",
        "answer": "This box is as heavy as that one.",
        "options": [
          "This box is as heavier as that one.",
          "This box is as heavy as that one.",
          "This box is as heavy than that one."
        ],
        "explanation": "正確答案：This box is as heavy as that one.。as + 形容詞或副詞原級 + as 表示程度相同；not as ... as 表示程度不及另一方。不要在兩個 as 中間用比較級。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The red coat costs less. It is not as ___ as the blue coat.",
        "answer": "expensive",
        "options": [
          "more expensive",
          "expensive",
          "most expensive"
        ],
        "explanation": "正確答案：expensive。as + 形容詞或副詞原級 + as 表示程度相同；not as ... as 表示程度不及另一方。不要在兩個 as 中間用比較級。"
      }
    ]
  },
  {
    "id": "a2-a34m-will-offers",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "will 表示即時決定及主動幫忙",
    "objective": "理解並在實際語境中運用will 表示即時決定及主動幫忙",
    "notes": "說話時作出的決定、承諾及主動提供協助常用 will + 動詞原形。已事先安排的計劃常用 be going to 等形式。",
    "example": "The doorbell is ringing. I will answer it.",
    "speaking": {
      "prompt": "朋友搬東西時，主動提出兩項協助。",
      "model": "I will carry the bags. I will open the door for you.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "朋友搬東西時，主動提出兩項協助。",
      "model": "I will carry the bags. I will open the door for you.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The phone is ringing. I ___ answer it for you.",
        "answer": "will",
        "options": [
          "will",
          "was",
          "have"
        ],
        "explanation": "正確答案：will。說話時作出的決定、承諾及主動提供協助常用 will + 動詞原形。已事先安排的計劃常用 be going to 等形式。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the offer.",
        "answer": "I will help you carry the box.",
        "options": [
          "I helped you yesterday.",
          "I will help you carry the box.",
          "I have carried the box."
        ],
        "explanation": "正確答案：I will help you carry the box.。說話時作出的決定、承諾及主動提供協助常用 will + 動詞原形。已事先安排的計劃常用 be going to 等形式。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "I promise I ___ call you tonight.",
        "answer": "will",
        "options": [
          "will",
          "am",
          "did"
        ],
        "explanation": "正確答案：will。說話時作出的決定、承諾及主動提供協助常用 will + 動詞原形。已事先安排的計劃常用 be going to 等形式。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "A: I cannot reach the shelf. B: I will ___ the book for you.",
        "answer": "get",
        "options": [
          "getting",
          "got",
          "get"
        ],
        "explanation": "正確答案：get。說話時作出的決定、承諾及主動提供協助常用 will + 動詞原形。已事先安排的計劃常用 be going to 等形式。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the correct promise.",
        "answer": "I will not tell anyone.",
        "options": [
          "I will not telling anyone.",
          "I will not told anyone.",
          "I will not tell anyone."
        ],
        "explanation": "正確答案：I will not tell anyone.。說話時作出的決定、承諾及主動提供協助常用 will + 動詞原形。已事先安排的計劃常用 be going to 等形式。"
      }
    ]
  },
  {
    "id": "a2-a34m-one-ones",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "用 one / ones 替代已提及的可數名詞",
    "objective": "理解並在實際語境中運用用 one / ones 替代已提及的可數名詞",
    "notes": "one 替代單數可數名詞，ones 替代複數可數名詞，避免重複。不可數名詞通常不能如此替代。",
    "example": "I prefer the red pen to the blue one. These shoes are cheaper than those ones.",
    "speaking": {
      "prompt": "在商店用 one 或 ones 選擇一件衣服和一雙鞋。",
      "model": "I like the blue one. I prefer the black ones.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "在商店用 one 或 ones 選擇一件衣服和一雙鞋。",
      "model": "I like the blue one. I prefer the black ones.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "I lost my pencil. I need a new ___.",
        "answer": "one",
        "options": [
          "it",
          "one",
          "ones"
        ],
        "explanation": "正確答案：one。one 替代單數可數名詞，ones 替代複數可數名詞，避免重複。不可數名詞通常不能如此替代。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "These socks are too small. I need bigger ___.",
        "answer": "ones",
        "options": [
          "it",
          "one",
          "ones"
        ],
        "explanation": "正確答案：ones。one 替代單數可數名詞，ones 替代複數可數名詞，避免重複。不可數名詞通常不能如此替代。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Which bag do you want? The green ___.",
        "answer": "one",
        "options": [
          "one",
          "ones",
          "them"
        ],
        "explanation": "正確答案：one。one 替代單數可數名詞，ones 替代複數可數名詞，避免重複。不可數名詞通常不能如此替代。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The red apples are sweeter than the green ___.",
        "answer": "ones",
        "options": [
          "it",
          "one",
          "ones"
        ],
        "explanation": "正確答案：ones。one 替代單數可數名詞，ones 替代複數可數名詞，避免重複。不可數名詞通常不能如此替代。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the sentence replacing a plural noun correctly.",
        "answer": "I prefer the white ones.",
        "options": [
          "I prefer the white it.",
          "I prefer the white ones.",
          "I prefer the white one shoes."
        ],
        "explanation": "正確答案：I prefer the white ones.。one 替代單數可數名詞，ones 替代複數可數名詞，避免重複。不可數名詞通常不能如此替代。"
      }
    ]
  },
  {
    "id": "a2plus-a34m-question-tags",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "附加疑問句：be / do",
    "objective": "理解並在實際語境中運用附加疑問句：be / do",
    "notes": "肯定陳述通常配否定尾問，否定陳述通常配肯定尾問。be 動詞直接用於尾問；一般現在及過去的普通動詞用 do / does / did，代詞與主語一致。",
    "example": "You are ready, aren’t you? She likes music, doesn’t she?",
    "speaking": {
      "prompt": "用尾問確認朋友的時間和喜好。",
      "model": "You are free tomorrow, aren’t you? You like films, don’t you?",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "用尾問確認朋友的時間和喜好。",
      "model": "You are free tomorrow, aren’t you? You like films, don’t you?",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "You are tired, ___?",
        "answer": "aren’t you",
        "options": [
          "are you",
          "don’t you",
          "aren’t you"
        ],
        "explanation": "正確答案：aren’t you。肯定陳述通常配否定尾問，否定陳述通常配肯定尾問。be 動詞直接用於尾問；一般現在及過去的普通動詞用 do / does / did，代詞與主語一致。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "She plays tennis, ___?",
        "answer": "doesn’t she",
        "options": [
          "don’t she",
          "doesn’t she",
          "isn’t she"
        ],
        "explanation": "正確答案：doesn’t she。肯定陳述通常配否定尾問，否定陳述通常配肯定尾問。be 動詞直接用於尾問；一般現在及過去的普通動詞用 do / does / did，代詞與主語一致。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "They didn’t arrive late, ___?",
        "answer": "did they",
        "options": [
          "did they",
          "do they",
          "didn’t they"
        ],
        "explanation": "正確答案：did they。肯定陳述通常配否定尾問，否定陳述通常配肯定尾問。be 動詞直接用於尾問；一般現在及過去的普通動詞用 do / does / did，代詞與主語一致。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "It was cold, ___?",
        "answer": "wasn’t it",
        "options": [
          "isn’t it",
          "wasn’t it",
          "didn’t it"
        ],
        "explanation": "正確答案：wasn’t it。肯定陳述通常配否定尾問，否定陳述通常配肯定尾問。be 動詞直接用於尾問；一般現在及過去的普通動詞用 do / does / did，代詞與主語一致。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Ben doesn’t live here, ___?",
        "answer": "does he",
        "options": [
          "doesn’t he",
          "does he",
          "is he"
        ],
        "explanation": "正確答案：does he。肯定陳述通常配否定尾問，否定陳述通常配肯定尾問。be 動詞直接用於尾問；一般現在及過去的普通動詞用 do / does / did，代詞與主語一致。"
      }
    ]
  },
  {
    "id": "a2plus-a34m-question-tags-modal",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "附加疑問句：情態動詞及完成時",
    "objective": "理解並在實際語境中運用附加疑問句：情態動詞及完成時",
    "notes": "主句有 can、will、have 等助動詞時，尾問沿用該助動詞，並一般反轉肯否。尾問主語使用相應人稱代詞。",
    "example": "You can swim, can’t you? She has finished, hasn’t she?",
    "speaking": {
      "prompt": "確認朋友能否參與，以及是否完成準備。",
      "model": "You can come, can’t you? You have packed, haven’t you?",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "確認朋友能否參與，以及是否完成準備。",
      "model": "You can come, can’t you? You have packed, haven’t you?",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "You can swim, ___?",
        "answer": "can’t you",
        "options": [
          "don’t you",
          "can you",
          "can’t you"
        ],
        "explanation": "正確答案：can’t you。主句有 can、will、have 等助動詞時，尾問沿用該助動詞，並一般反轉肯否。尾問主語使用相應人稱代詞。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "They will come, ___?",
        "answer": "won’t they",
        "options": [
          "don’t they",
          "won’t they",
          "will they"
        ],
        "explanation": "正確答案：won’t they。主句有 can、will、have 等助動詞時，尾問沿用該助動詞，並一般反轉肯否。尾問主語使用相應人稱代詞。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "She has finished, ___?",
        "answer": "hasn’t she",
        "options": [
          "hasn’t she",
          "doesn’t she",
          "has she"
        ],
        "explanation": "正確答案：hasn’t she。主句有 can、will、have 等助動詞時，尾問沿用該助動詞，並一般反轉肯否。尾問主語使用相應人稱代詞。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "He hasn’t arrived, ___?",
        "answer": "has he",
        "options": [
          "does he",
          "has he",
          "hasn’t he"
        ],
        "explanation": "正確答案：has he。主句有 can、will、have 等助動詞時，尾問沿用該助動詞，並一般反轉肯否。尾問主語使用相應人稱代詞。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "We shouldn’t be late, ___?",
        "answer": "should we",
        "options": [
          "should we",
          "do we",
          "shouldn’t we"
        ],
        "explanation": "正確答案：should we。主句有 can、will、have 等助動詞時，尾問沿用該助動詞，並一般反轉肯否。尾問主語使用相應人稱代詞。"
      }
    ]
  },
  {
    "id": "a2plus-a34m-so-neither-agreement",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "用 so / neither 表示相同情況",
    "objective": "理解並在實際語境中運用用 so / neither 表示相同情況",
    "notes": "肯定情況可用 so + 助動詞 + 主語；否定情況用 neither + 助動詞 + 主語。助動詞要配合前句的時態及結構。",
    "example": "I like music. So do I. I cannot swim. Neither can I.",
    "speaking": {
      "prompt": "先說自己喜歡的活動及不會做的事情，請同伴回應。",
      "model": "I like drawing. So do I. I cannot ski. Neither can I.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "先說自己喜歡的活動及不會做的事情，請同伴回應。",
      "model": "I like drawing. So do I. I cannot ski. Neither can I.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "A: I like reading. B: ___ I.",
        "answer": "So do",
        "options": [
          "Neither do",
          "So do",
          "So am"
        ],
        "explanation": "正確答案：So do。肯定情況可用 so + 助動詞 + 主語；否定情況用 neither + 助動詞 + 主語。助動詞要配合前句的時態及結構。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "A: I am tired. B: ___ I.",
        "answer": "So am",
        "options": [
          "Neither am",
          "So do",
          "So am"
        ],
        "explanation": "正確答案：So am。肯定情況可用 so + 助動詞 + 主語；否定情況用 neither + 助動詞 + 主語。助動詞要配合前句的時態及結構。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "A: I cannot drive. B: ___ I.",
        "answer": "Neither can",
        "options": [
          "Neither do",
          "Neither can",
          "So can"
        ],
        "explanation": "正確答案：Neither can。肯定情況可用 so + 助動詞 + 主語；否定情況用 neither + 助動詞 + 主語。助動詞要配合前句的時態及結構。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "A: I did not see the film. B: ___ I.",
        "answer": "Neither did",
        "options": [
          "So did",
          "Neither do",
          "Neither did"
        ],
        "explanation": "正確答案：Neither did。肯定情況可用 so + 助動詞 + 主語；否定情況用 neither + 助動詞 + 主語。助動詞要配合前句的時態及結構。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "A: I have finished. B: ___ I.",
        "answer": "So have",
        "options": [
          "Neither have",
          "So have",
          "So do"
        ],
        "explanation": "正確答案：So have。肯定情況可用 so + 助動詞 + 主語；否定情況用 neither + 助動詞 + 主語。助動詞要配合前句的時態及結構。"
      }
    ]
  },
  {
    "id": "a2plus-a34m-another-other",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "another / other / the other",
    "objective": "理解並在實際語境中運用another / other / the other",
    "notes": "another 表示再一個或另一個單數可數名詞；other 可修飾複數名詞；the other 常指已知兩者中的另一個。",
    "example": "I need another pen. One shoe is here; the other is under the bed.",
    "speaking": {
      "prompt": "用另一個、其他及兩者中另一個描述購物選擇。",
      "model": "I would like another T-shirt. The other colours are too dark.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "用另一個、其他及兩者中另一個描述購物選擇。",
      "model": "I would like another T-shirt. The other colours are too dark.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "This glass is empty. May I have ___ glass of water?",
        "answer": "another",
        "options": [
          "another",
          "other",
          "others"
        ],
        "explanation": "正確答案：another。another 表示再一個或另一個單數可數名詞；other 可修飾複數名詞；the other 常指已知兩者中的另一個。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "There are exactly two keys. One is mine; ___ is yours.",
        "answer": "the other",
        "options": [
          "another",
          "other",
          "the other"
        ],
        "explanation": "正確答案：the other。another 表示再一個或另一個單數可數名詞；other 可修飾複數名詞；the other 常指已知兩者中的另一個。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Some students went home. The ___ students stayed.",
        "answer": "other",
        "options": [
          "another",
          "others",
          "other"
        ],
        "explanation": "正確答案：other。another 表示再一個或另一個單數可數名詞；other 可修飾複數名詞；the other 常指已知兩者中的另一個。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "I have two hands. One is raised and ___ is down.",
        "answer": "the other",
        "options": [
          "other",
          "another",
          "the other"
        ],
        "explanation": "正確答案：the other。another 表示再一個或另一個單數可數名詞；other 可修飾複數名詞；the other 常指已知兩者中的另一個。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the correct phrase for one more ticket.",
        "answer": "another ticket",
        "options": [
          "another tickets",
          "another ticket",
          "other ticket"
        ],
        "explanation": "正確答案：another ticket。another 表示再一個或另一個單數可數名詞；other 可修飾複數名詞；the other 常指已知兩者中的另一個。"
      }
    ]
  },
  {
    "id": "a2plus-a34m-each-other",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "each other 表示相互動作",
    "objective": "理解並在實際語境中運用each other 表示相互動作",
    "notes": "each other 表示兩人或多人互相做某事；反身代詞表示動作回到自己。比較 They helped each other 和 They helped themselves。",
    "example": "The two friends helped each other with their homework.",
    "speaking": {
      "prompt": "描述兩位朋友如何互相幫助，而不是各自幫自己。",
      "model": "They teach each other new words and help each other with homework.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "描述兩位朋友如何互相幫助，而不是各自幫自己。",
      "model": "They teach each other new words and help each other with homework.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The two sisters gave presents to one another. They gave presents to ___.",
        "answer": "each other",
        "options": [
          "himself",
          "each other",
          "herself"
        ],
        "explanation": "正確答案：each other。each other 表示兩人或多人互相做某事；反身代詞表示動作回到自己。比較 They helped each other 和 They helped themselves。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The players passed the ball to one another. They passed it to ___.",
        "answer": "each other",
        "options": [
          "each other",
          "itself",
          "myself"
        ],
        "explanation": "正確答案：each other。each other 表示兩人或多人互相做某事；反身代詞表示動作回到自己。比較 They helped each other 和 They helped themselves。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "I cut my own finger. I cut ___.",
        "answer": "myself",
        "options": [
          "each other",
          "myself",
          "themselves"
        ],
        "explanation": "正確答案：myself。each other 表示兩人或多人互相做某事；反身代詞表示動作回到自己。比較 They helped each other 和 They helped themselves。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The two friends write letters to one another. They write to ___.",
        "answer": "each other",
        "options": [
          "himself",
          "each other",
          "herself"
        ],
        "explanation": "正確答案：each other。each other 表示兩人或多人互相做某事；反身代詞表示動作回到自己。比較 They helped each other 和 They helped themselves。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Which sentence means they helped one another?",
        "answer": "They helped each other.",
        "options": [
          "They helped themselves.",
          "They helped each other.",
          "They helped me."
        ],
        "explanation": "正確答案：They helped each other.。each other 表示兩人或多人互相做某事；反身代詞表示動作回到自己。比較 They helped each other 和 They helped themselves。"
      }
    ]
  }
]);

WPCurriculum.lessons.push(...[
  {
    "id": "a2plus-a34n-relative-place",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "關係子句：where 表示地點",
    "objective": "理解並在實際語境中運用關係子句：where 表示地點",
    "notes": "where 可引導關係子句，修飾地點名詞，表示「在該地」。例如 a library where we study；如果關係詞本身是動詞受詞，可用 which 或 that，例如 a library that we visit。",
    "example": "This is the café where we first met. This is the café that we visited.",
    "speaking": {
      "prompt": "描述兩個你常去的地方，使用 where 引導子句。",
      "model": "This is the park where I play football. That is the library where I borrow books.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "描述兩個你常去的地方，使用 where 引導子句。",
      "model": "This is the park where I play football. That is the library where I borrow books.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "This is the room ___ we keep our bikes.",
        "answer": "where",
        "options": [
          "where",
          "whose",
          "who"
        ],
        "explanation": "正確答案：where。where 可引導關係子句，修飾地點名詞，表示「在該地」。例如 a library where we study；如果關係詞本身是動詞受詞，可用 which 或 that，例如 a library that we visit。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "I know a shop ___ sells fresh bread.",
        "answer": "that",
        "options": [
          "whose",
          "where",
          "that"
        ],
        "explanation": "正確答案：that。where 可引導關係子句，修飾地點名詞，表示「在該地」。例如 a library where we study；如果關係詞本身是動詞受詞，可用 which 或 that，例如 a library that we visit。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "That is the pool ___ we practise swimming.",
        "answer": "where",
        "options": [
          "where",
          "who",
          "whose"
        ],
        "explanation": "正確答案：where。where 可引導關係子句，修飾地點名詞，表示「在該地」。例如 a library where we study；如果關係詞本身是動詞受詞，可用 which 或 that，例如 a library that we visit。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "This is the hotel ___ we booked yesterday.",
        "answer": "that",
        "options": [
          "where",
          "that",
          "who"
        ],
        "explanation": "正確答案：that。where 可引導關係子句，修飾地點名詞，表示「在該地」。例如 a library where we study；如果關係詞本身是動詞受詞，可用 which 或 that，例如 a library that we visit。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the correct sentence describing the place where two people met.",
        "answer": "This is the place where we met.",
        "options": [
          "This is the place who we met.",
          "This is the place where we visited it.",
          "This is the place where we met."
        ],
        "explanation": "正確答案：This is the place where we met.。where 可引導關係子句，修飾地點名詞，表示「在該地」。例如 a library where we study；如果關係詞本身是動詞受詞，可用 which 或 that，例如 a library that we visit。"
      }
    ]
  },
  {
    "id": "a2plus-a34n-relative-possession",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "關係子句：whose 表示所屬",
    "objective": "理解並在實際語境中運用關係子句：whose 表示所屬",
    "notes": "whose 放在名詞之前，表示前面的人或事物與該名詞有所有或關聯關係。比較 the girl who won（女孩得勝）和 the girl whose brother won（女孩的哥哥得勝）。",
    "example": "I met a girl whose sister is in my class.",
    "speaking": {
      "prompt": "描述你認識的人及其家庭、興趣或物品，使用 whose。",
      "model": "I have a friend whose father is a doctor. I know a boy whose hobby is painting.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "描述你認識的人及其家庭、興趣或物品，使用 whose。",
      "model": "I have a friend whose father is a doctor. I know a boy whose hobby is painting.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The student ___ bag is missing is looking for it.",
        "answer": "whose",
        "options": [
          "where",
          "who",
          "whose"
        ],
        "explanation": "正確答案：whose。whose 放在名詞之前，表示前面的人或事物與該名詞有所有或關聯關係。比較 the girl who won（女孩得勝）和 the girl whose brother won（女孩的哥哥得勝）。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "I met a woman ___ son is a teacher.",
        "answer": "whose",
        "options": [
          "which",
          "whose",
          "who"
        ],
        "explanation": "正確答案：whose。whose 放在名詞之前，表示前面的人或事物與該名詞有所有或關聯關係。比較 the girl who won（女孩得勝）和 the girl whose brother won（女孩的哥哥得勝）。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The boy ___ won the race is my cousin.",
        "answer": "who",
        "options": [
          "whose",
          "who",
          "where"
        ],
        "explanation": "正確答案：who。whose 放在名詞之前，表示前面的人或事物與該名詞有所有或關聯關係。比較 the girl who won（女孩得勝）和 the girl whose brother won（女孩的哥哥得勝）。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The family ___ house was damaged needs help.",
        "answer": "whose",
        "options": [
          "who",
          "where",
          "whose"
        ],
        "explanation": "正確答案：whose。whose 放在名詞之前，表示前面的人或事物與該名詞有所有或關聯關係。比較 the girl who won（女孩得勝）和 the girl whose brother won（女孩的哥哥得勝）。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the sentence showing possession.",
        "answer": "I know a girl whose dog is very friendly.",
        "options": [
          "I know a girl where dog is very friendly.",
          "I know a girl whose dog is very friendly.",
          "I know a girl who dog is very friendly."
        ],
        "explanation": "正確答案：I know a girl whose dog is very friendly.。whose 放在名詞之前，表示前面的人或事物與該名詞有所有或關聯關係。比較 the girl who won（女孩得勝）和 the girl whose brother won（女孩的哥哥得勝）。"
      }
    ]
  },
  {
    "id": "a2plus-a34n-all-most-none",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "數量詞：all / most / none of",
    "objective": "理解並在實際語境中運用數量詞：all / most / none of",
    "notes": "all 表示全部，most 表示大多數，none 表示一個也沒有。談特定群組時可用 all of the pupils、most of the pupils、none of the pupils。most of 後不能直接接未限定的普通複數名詞。",
    "example": "Most of the pupils finished the work. None of the pupils missed the bus.",
    "speaking": {
      "prompt": "假設班上有30人，描述所有人、大多數人及無人參與的活動。",
      "model": "All of the pupils attended class. Most of the pupils played games. None of the pupils left early.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "假設班上有30人，描述所有人、大多數人及無人參與的活動。",
      "model": "All of the pupils attended class. Most of the pupils played games. None of the pupils left early.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Every one of the ten pupils passed. ___ of the ten pupils passed.",
        "answer": "All",
        "options": [
          "All",
          "Most",
          "None"
        ],
        "explanation": "正確答案：All。all 表示全部，most 表示大多數，none 表示一個也沒有。談特定群組時可用 all of the pupils、most of the pupils、none of the pupils。most of 後不能直接接未限定的普通複數名詞。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Twenty of the thirty pupils brought lunch. ___ of the pupils brought lunch.",
        "answer": "Most",
        "options": [
          "Most",
          "All",
          "None"
        ],
        "explanation": "正確答案：Most。all 表示全部，most 表示大多數，none 表示一個也沒有。談特定群組時可用 all of the pupils、most of the pupils、none of the pupils。most of 後不能直接接未限定的普通複數名詞。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Not a single ticket was sold. ___ of the tickets were sold.",
        "answer": "None",
        "options": [
          "Most",
          "None",
          "All"
        ],
        "explanation": "正確答案：None。all 表示全部，most 表示大多數，none 表示一個也沒有。談特定群組時可用 all of the pupils、most of the pupils、none of the pupils。most of 後不能直接接未限定的普通複數名詞。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the correct phrase about a specific group.",
        "answer": "most of the students",
        "options": [
          "most of students",
          "most of the students",
          "most the of students"
        ],
        "explanation": "正確答案：most of the students。all 表示全部，most 表示大多數，none 表示一個也沒有。談特定群組時可用 all of the pupils、most of the pupils、none of the pupils。most of 後不能直接接未限定的普通複數名詞。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "All eight members voted yes. ___ of them voted no.",
        "answer": "None",
        "options": [
          "Most",
          "None",
          "All"
        ],
        "explanation": "正確答案：None。all 表示全部，most 表示大多數，none 表示一個也沒有。談特定群組時可用 all of the pupils、most of the pupils、none of the pupils。most of 後不能直接接未限定的普通複數名詞。"
      }
    ]
  },
  {
    "id": "a2plus-a34n-modal-possibility",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "情態動詞 may / might 表示可能",
    "objective": "理解並在實際語境中運用情態動詞 may / might 表示可能",
    "notes": "may 和 might 可表示不確定的可能性，後面接動詞原形，不加 to 或 -s。may not / might not 表示可能不會，並不必然表示禁止。這一課只練習可能性用法。",
    "example": "It might rain later. She may not arrive on time.",
    "speaking": {
      "prompt": "用 may 或 might 描述兩件明天可能發生但不確定的事。",
      "model": "It might rain tomorrow. My cousin may visit us.",
      "checks": [
        "使用本節句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "用 may 或 might 描述兩件明天可能發生但不確定的事。",
      "model": "It might rain tomorrow. My cousin may visit us.",
      "checks": [
        "句型正確",
        "檢查標點及拼寫"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "We are not sure. It ___ rain later.",
        "answer": "might",
        "options": [
          "did",
          "must to",
          "might"
        ],
        "explanation": "正確答案：might。may 和 might 可表示不確定的可能性，後面接動詞原形，不加 to 或 -s。may not / might not 表示可能不會，並不必然表示禁止。這一課只練習可能性用法。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "She may ___ the answer.",
        "answer": "know",
        "options": [
          "knowing",
          "knows",
          "know"
        ],
        "explanation": "正確答案：know。may 和 might 可表示不確定的可能性，後面接動詞原形，不加 to 或 -s。may not / might not 表示可能不會，並不必然表示禁止。這一課只練習可能性用法。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The shop might not ___ open yet.",
        "answer": "be",
        "options": [
          "is",
          "being",
          "be"
        ],
        "explanation": "正確答案：be。may 和 might 可表示不確定的可能性，後面接動詞原形，不加 to 或 -s。may not / might not 表示可能不會，並不必然表示禁止。這一課只練習可能性用法。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the sentence expressing uncertainty.",
        "answer": "He may come later.",
        "options": [
          "He always comes at six.",
          "He may come later.",
          "He definitely came yesterday."
        ],
        "explanation": "正確答案：He may come later.。may 和 might 可表示不確定的可能性，後面接動詞原形，不加 to 或 -s。may not / might not 表示可能不會，並不必然表示禁止。這一課只練習可能性用法。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "They might ___ the earlier train.",
        "answer": "catch",
        "options": [
          "catch",
          "to catch",
          "catches"
        ],
        "explanation": "正確答案：catch。may 和 might 可表示不確定的可能性，後面接動詞原形，不加 to 或 -s。may not / might not 表示可能不會，並不必然表示禁止。這一課只練習可能性用法。"
      }
    ]
  }
]);

WPCurriculum.lessons.push(...[
  {
    "id": "a2-a34q-enough-noun",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "enough + 名詞",
    "objective": "理解並運用enough + 名詞",
    "notes": "enough 放在名詞前，形容詞或副詞後。too 表示過量。",
    "example": "We have enough chairs. The room is large enough.",
    "speaking": {
      "prompt": "描述野餐的準備情況。",
      "model": "We have enough food, but the bag is not big enough.",
      "checks": [
        "正確運用句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "描述野餐的準備情況。",
      "model": "We have enough food, but the bag is not big enough.",
      "checks": [
        "句型正確",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "We have ___ water for everyone.",
        "answer": "enough",
        "options": [
          "enough",
          "too many",
          "water enough"
        ],
        "explanation": "正確答案：enough。enough 放在名詞前，形容詞或副詞後。too 表示過量。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The box is light ___ to carry.",
        "answer": "enough",
        "options": [
          "too many",
          "enough",
          "enough of"
        ],
        "explanation": "正確答案：enough。enough 放在名詞前，形容詞或副詞後。too 表示過量。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "There are not ___ seats for all ten children.",
        "answer": "enough",
        "options": [
          "too much",
          "enough",
          "seats enough"
        ],
        "explanation": "正確答案：enough。enough 放在名詞前，形容詞或副詞後。too 表示過量。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the correct phrase for sufficient time.",
        "answer": "enough time",
        "options": [
          "time enough of",
          "enough of time",
          "enough time"
        ],
        "explanation": "正確答案：enough time。enough 放在名詞前，形容詞或副詞後。too 表示過量。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The soup is warm ___ to serve.",
        "answer": "enough",
        "options": [
          "enough of",
          "enough",
          "too many"
        ],
        "explanation": "正確答案：enough。enough 放在名詞前，形容詞或副詞後。too 表示過量。"
      }
    ]
  },
  {
    "id": "a2-a34q-adjective-order",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "形容詞順序：大小與顏色",
    "objective": "理解並運用形容詞順序：大小與顏色",
    "notes": "一般描述物品時，大小通常在顏色之前；兩者放在名詞前。",
    "example": "She bought a small blue bag.",
    "speaking": {
      "prompt": "描述兩件物品的大小和顏色。",
      "model": "I have a large brown desk and a small green lamp.",
      "checks": [
        "正確運用句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "描述兩件物品的大小和顏色。",
      "model": "I have a large brown desk and a small green lamp.",
      "checks": [
        "句型正確",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the usual order.",
        "answer": "a small red bag",
        "options": [
          "a red bag small",
          "a bag small red",
          "a small red bag"
        ],
        "explanation": "正確答案：a small red bag。一般描述物品時，大小通常在顏色之前；兩者放在名詞前。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Which is the usual order?",
        "answer": "a large black dog",
        "options": [
          "a dog black large",
          "a large black dog",
          "a black dog large"
        ],
        "explanation": "正確答案：a large black dog。一般描述物品時，大小通常在顏色之前；兩者放在名詞前。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "I need ___.",
        "answer": "a long white scarf",
        "options": [
          "a scarf white long",
          "a white scarf long",
          "a long white scarf"
        ],
        "explanation": "正確答案：a long white scarf。一般描述物品時，大小通常在顏色之前；兩者放在名詞前。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the natural noun phrase.",
        "answer": "a short grey coat",
        "options": [
          "a grey coat short",
          "a coat short grey",
          "a short grey coat"
        ],
        "explanation": "正確答案：a short grey coat。一般描述物品時，大小通常在顏色之前；兩者放在名詞前。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "She found ___.",
        "answer": "a tiny yellow flower",
        "options": [
          "a tiny yellow flower",
          "a yellow flower tiny",
          "a flower yellow tiny"
        ],
        "explanation": "正確答案：a tiny yellow flower。一般描述物品時，大小通常在顏色之前；兩者放在名詞前。"
      }
    ]
  },
  {
    "id": "a2-a34q-how-long-far",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "How long 與 How far",
    "objective": "理解並運用How long 與 How far",
    "notes": "How long 問時間長短或物體長度；How far 問兩地距離。",
    "example": "How far is the station? How long does the journey take?",
    "speaking": {
      "prompt": "詢問一次行程的距離及時間。",
      "model": "How far is the beach? How long does the bus ride take?",
      "checks": [
        "正確運用句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "詢問一次行程的距離及時間。",
      "model": "How far is the beach? How long does the bus ride take?",
      "checks": [
        "句型正確",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "___ is it from here to the zoo? About 3 km.",
        "answer": "How far",
        "options": [
          "How often",
          "How many",
          "How far"
        ],
        "explanation": "正確答案：How far。How long 問時間長短或物體長度；How far 問兩地距離。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "___ does the film last? Two hours.",
        "answer": "How long",
        "options": [
          "How many",
          "How long",
          "How far"
        ],
        "explanation": "正確答案：How long。How long 問時間長短或物體長度；How far 問兩地距離。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "___ is your school from home? Five kilometres.",
        "answer": "How far",
        "options": [
          "How far",
          "How often",
          "How much"
        ],
        "explanation": "正確答案：How far。How long 問時間長短或物體長度；How far 問兩地距離。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "___ is the swimming lesson? Forty minutes.",
        "answer": "How long",
        "options": [
          "How many",
          "How far",
          "How long"
        ],
        "explanation": "正確答案：How long。How long 問時間長短或物體長度；How far 問兩地距離。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "___ is the bridge? About 200 metres long.",
        "answer": "How long",
        "options": [
          "How much",
          "How often",
          "How long"
        ],
        "explanation": "正確答案：How long。How long 問時間長短或物體長度；How far 問兩地距離。"
      }
    ]
  },
  {
    "id": "a2-a34q-because-of",
    "level": "A2",
    "module": "grammar",
    "cat": 4,
    "title": "Because 與 because of",
    "objective": "理解並運用Because 與 because of",
    "notes": "because 後接完整子句；because of 後接名詞或名詞片語。",
    "example": "We stayed inside because it rained. We stayed inside because of the rain.",
    "speaking": {
      "prompt": "解釋一次行程延誤的原因。",
      "model": "We arrived late because of the traffic. We missed lunch because the bus was late.",
      "checks": [
        "正確運用句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "解釋一次行程延誤的原因。",
      "model": "We arrived late because of the traffic. We missed lunch because the bus was late.",
      "checks": [
        "句型正確",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The match stopped ___ the heavy rain.",
        "answer": "because of",
        "options": [
          "so",
          "because",
          "because of"
        ],
        "explanation": "正確答案：because of。because 後接完整子句；because of 後接名詞或名詞片語。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "I wore a coat ___ it was cold.",
        "answer": "because",
        "options": [
          "despite of",
          "because",
          "because of"
        ],
        "explanation": "正確答案：because。because 後接完整子句；because of 後接名詞或名詞片語。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The shop closed early ___ a power cut.",
        "answer": "because of",
        "options": [
          "because of",
          "because",
          "although of"
        ],
        "explanation": "正確答案：because of。because 後接完整子句；because of 後接名詞或名詞片語。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "We took a taxi ___ the last bus had left.",
        "answer": "because",
        "options": [
          "due",
          "because",
          "because of"
        ],
        "explanation": "正確答案：because。because 後接完整子句；because of 後接名詞或名詞片語。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "The flight was delayed ___ thick fog.",
        "answer": "because of",
        "options": [
          "because of",
          "so that",
          "because"
        ],
        "explanation": "正確答案：because of。because 後接完整子句；because of 後接名詞或名詞片語。"
      }
    ]
  },
  {
    "id": "a2plus-a34q-unless-condition",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "Unless 表示否定條件",
    "objective": "理解並運用Unless 表示否定條件",
    "notes": "unless 表示 if ... not。談未來的真實條件時，unless 子句通常用現在式。",
    "example": "Unless we leave now, we will miss the train.",
    "speaking": {
      "prompt": "提出兩項避免遲到的條件。",
      "model": "Unless we pack tonight, we may be late. We will miss the bus unless we get up early.",
      "checks": [
        "正確運用句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "提出兩項避免遲到的條件。",
      "model": "Unless we pack tonight, we may be late. We will miss the bus unless we get up early.",
      "checks": [
        "句型正確",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Unless you ___ now, you will miss the bus.",
        "answer": "leave",
        "options": [
          "will leave",
          "leave",
          "left"
        ],
        "explanation": "正確答案：leave。unless 表示 if ... not。談未來的真實條件時，unless 子句通常用現在式。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Unless it rains, we will play outside. Which means the same?",
        "answer": "If it does not rain, we will play outside.",
        "options": [
          "If it rains, we will play outside.",
          "If it does not rain, we will play outside.",
          "We will not play outside even if it is dry."
        ],
        "explanation": "正確答案：If it does not rain, we will play outside.。unless 表示 if ... not。談未來的真實條件時，unless 子句通常用現在式。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "You cannot enter unless you ___ a ticket.",
        "answer": "have",
        "options": [
          "will have",
          "have",
          "having"
        ],
        "explanation": "正確答案：have。unless 表示 if ... not。談未來的真實條件時，unless 子句通常用現在式。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Unless Mia ___ her alarm, she may oversleep.",
        "answer": "sets",
        "options": [
          "will set",
          "setting",
          "sets"
        ],
        "explanation": "正確答案：sets。unless 表示 if ... not。談未來的真實條件時，unless 子句通常用現在式。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "We will stay here unless the weather ___.",
        "answer": "improves",
        "options": [
          "improving",
          "improves",
          "will improve"
        ],
        "explanation": "正確答案：improves。unless 表示 if ... not。談未來的真實條件時，unless 子句通常用現在式。"
      }
    ]
  },
  {
    "id": "a2plus-a34q-used-to-negative",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "Used to 的否定及疑問",
    "objective": "理解並運用Used to 的否定及疑問",
    "notes": "used to 描述過去習慣或狀態；did 引導疑問和否定時，標準考試形式用 use to。",
    "example": "Did you use to walk to school? I did not use to walk there.",
    "speaking": {
      "prompt": "比較以前與現在的習慣。",
      "model": "I used to take the bus. I did not use to ride a bike.",
      "checks": [
        "正確運用句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "比較以前與現在的習慣。",
      "model": "I used to take the bus. I did not use to ride a bike.",
      "checks": [
        "句型正確",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Did you ___ play tennis after school?",
        "answer": "use to",
        "options": [
          "use to",
          "using to",
          "used to"
        ],
        "explanation": "正確答案：use to。used to 描述過去習慣或狀態；did 引導疑問和否定時，標準考試形式用 use to。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "She did not ___ like spicy food.",
        "answer": "use to",
        "options": [
          "use",
          "use to",
          "used to"
        ],
        "explanation": "正確答案：use to。used to 描述過去習慣或狀態；did 引導疑問和否定時，標準考試形式用 use to。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "I ___ live near the sea, but now I live inland.",
        "answer": "used to",
        "options": [
          "use to",
          "used to",
          "using to"
        ],
        "explanation": "正確答案：used to。used to 描述過去習慣或狀態；did 引導疑問和否定時，標準考試形式用 use to。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Choose the standard written question.",
        "answer": "Did he use to sing in a choir?",
        "options": [
          "Did he used to sing in a choir?",
          "Does he used to sing in a choir?",
          "Did he use to sing in a choir?"
        ],
        "explanation": "正確答案：Did he use to sing in a choir?。used to 描述過去習慣或狀態；did 引導疑問和否定時，標準考試形式用 use to。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "They did not use to ___ a car.",
        "answer": "own",
        "options": [
          "owned",
          "own",
          "owning"
        ],
        "explanation": "正確答案：own。used to 描述過去習慣或狀態；did 引導疑問和否定時，標準考試形式用 use to。"
      }
    ]
  },
  {
    "id": "a2plus-a34q-present-perfect-duration",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "現在完成時：持續到現在",
    "objective": "理解並運用現在完成時：持續到現在",
    "notes": "since 接起始時間，for 接持續時間。描述仍然存在的狀態可用 have/has + 過去分詞。",
    "example": "I have known her since 2020. We have lived here for five years.",
    "speaking": {
      "prompt": "描述兩件仍然持續的事情。",
      "model": "I have lived here for three years. I have known my neighbour since September.",
      "checks": [
        "正確運用句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "描述兩件仍然持續的事情。",
      "model": "I have lived here for three years. I have known my neighbour since September.",
      "checks": [
        "句型正確",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "I have known Sam ___ primary school.",
        "answer": "since",
        "options": [
          "since",
          "during",
          "for"
        ],
        "explanation": "正確答案：since。since 接起始時間，for 接持續時間。描述仍然存在的狀態可用 have/has + 過去分詞。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "She has lived here ___ six months.",
        "answer": "for",
        "options": [
          "for",
          "ago",
          "since"
        ],
        "explanation": "正確答案：for。since 接起始時間，for 接持續時間。描述仍然存在的狀態可用 have/has + 過去分詞。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "We ___ friends since 2021.",
        "answer": "have been",
        "options": [
          "have been",
          "are being",
          "were being"
        ],
        "explanation": "正確答案：have been。since 接起始時間，for 接持續時間。描述仍然存在的狀態可用 have/has + 過去分詞。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "He has owned the bike ___ last summer.",
        "answer": "since",
        "options": [
          "during",
          "for",
          "since"
        ],
        "explanation": "正確答案：since。since 接起始時間，for 接持續時間。描述仍然存在的狀態可用 have/has + 過去分詞。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "They have worked together ___ two years.",
        "answer": "for",
        "options": [
          "for",
          "ago",
          "since"
        ],
        "explanation": "正確答案：for。since 接起始時間，for 接持續時間。描述仍然存在的狀態可用 have/has + 過去分詞。"
      }
    ]
  },
  {
    "id": "a2plus-a34q-indirect-question-order",
    "level": "A2+",
    "module": "grammar",
    "cat": 4,
    "title": "禮貌間接疑問句：語序",
    "objective": "理解並運用禮貌間接疑問句：語序",
    "notes": "在 Could you tell me ...? 等句型中，內嵌疑問句使用主語在前、動詞在後的陳述語序。",
    "example": "Could you tell me where the station is?",
    "speaking": {
      "prompt": "禮貌詢問地點及開門時間。",
      "model": "Could you tell me where the library is? Do you know when it opens?",
      "checks": [
        "正確運用句型",
        "完整表達意思"
      ]
    },
    "writing": {
      "prompt": "禮貌詢問地點及開門時間。",
      "model": "Could you tell me where the library is? Do you know when it opens?",
      "checks": [
        "句型正確",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Could you tell me where ___?",
        "answer": "the station is",
        "options": [
          "the station is",
          "is the station",
          "does the station"
        ],
        "explanation": "正確答案：the station is。在 Could you tell me ...? 等句型中，內嵌疑問句使用主語在前、動詞在後的陳述語序。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Do you know when ___?",
        "answer": "the shop opens",
        "options": [
          "the shop opens",
          "does the shop open",
          "opens the shop"
        ],
        "explanation": "正確答案：the shop opens。在 Could you tell me ...? 等句型中，內嵌疑問句使用主語在前、動詞在後的陳述語序。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Can you tell me how much ___?",
        "answer": "this costs",
        "options": [
          "does this cost",
          "this costs",
          "costs this"
        ],
        "explanation": "正確答案：this costs。在 Could you tell me ...? 等句型中，內嵌疑問句使用主語在前、動詞在後的陳述語序。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Could you explain why ___?",
        "answer": "the door is locked",
        "options": [
          "does the door locked",
          "is the door locked",
          "the door is locked"
        ],
        "explanation": "正確答案：the door is locked。在 Could you tell me ...? 等句型中，內嵌疑問句使用主語在前、動詞在後的陳述語序。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合本節語法及語境的答案。",
        "sentence": "Do you know which bus ___?",
        "answer": "we need",
        "options": [
          "need we",
          "we need",
          "do we need"
        ],
        "explanation": "正確答案：we need。在 Could you tell me ...? 等句型中，內嵌疑問句使用主語在前、動詞在後的陳述語序。"
      }
    ]
  }
]);

WPCurriculum.lessons.push(...[
  {
    "id": "a2-a34r-food-labels",
    "level": "A2",
    "module": "reading",
    "cat": 1,
    "title": "閱讀食品標籤",
    "objective": "閱讀保存指示及過敏原提示。",
    "notes": "先找 store、use within、contains 等關鍵字，再分辨未開封及開封後的條件。Contains 表示含有，may contain 表示可能含有，兩者都需要注意。",
    "example": "Keep refrigerated. Once opened, use within three days. Contains milk.",
    "speaking": {
      "prompt": "根據一盒果汁的標籤向同伴說明保存方法。",
      "model": "Keep the juice in the fridge. Drink it within three days after opening.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "根據一盒果汁的標籤向同伴說明保存方法。",
      "model": "Keep the juice in the fridge. Drink it within three days after opening.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "開封後應如何處理？",
        "sentence": "Keep refrigerated after opening.",
        "answer": "放在冰箱裡",
        "options": [
          "放在窗邊",
          "冷凍直到下個月",
          "放在冰箱裡"
        ],
        "explanation": "refrigerated 指冷藏。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "兩天的期限從何時開始？",
        "sentence": "Use within two days of opening.",
        "answer": "開封時",
        "options": [
          "購買時",
          "生產時",
          "開封時"
        ],
        "explanation": "of opening 表示以開封時間起算。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "哪一項成分確定含有？",
        "sentence": "Contains peanuts and milk.",
        "answer": "花生",
        "options": [
          "花生",
          "魚",
          "雞蛋"
        ],
        "explanation": "Contains 後直接列明 peanuts and milk。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "應選擇哪個地方？",
        "sentence": "Store in a cool, dry place.",
        "answer": "陰涼乾燥的櫃子",
        "options": [
          "潮濕的浴室",
          "陽光直射的窗台",
          "陰涼乾燥的櫃子"
        ],
        "explanation": "cool, dry 分別限制溫度與濕度。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "倒出飲品之前應做甚麼？",
        "sentence": "Shake well before serving.",
        "answer": "搖勻",
        "options": [
          "搖勻",
          "加熱",
          "加入糖"
        ],
        "explanation": "before 表示搖勻在供飲之前。"
      }
    ]
  },
  {
    "id": "a2-a34r-exchange-rules",
    "level": "A2",
    "module": "reading",
    "cat": 1,
    "title": "閱讀退換貨條件",
    "objective": "讀懂退貨期限、收據及商品狀態要求。",
    "notes": "逐項確認期限、商品是否未使用及收據要求。Exchange 是換貨，refund 是退款，不應混為一談。",
    "example": "Exchange unused items within 14 days. Bring your receipt.",
    "speaking": {
      "prompt": "告訴朋友如何按規定換貨。",
      "model": "You can exchange the unused shirt within 14 days. Remember to bring your receipt.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "告訴朋友如何按規定換貨。",
      "model": "You can exchange the unused shirt within 14 days. Remember to bring your receipt.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "購買後第20天才退貨，是否符合所列期限？",
        "sentence": "Returns accepted within 14 days of purchase.",
        "answer": "不符合",
        "options": [
          "符合",
          "不符合",
          "只有星期日才符合"
        ],
        "explanation": "20 天超過 14 天期限。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "店家提供甚麼？",
        "sentence": "Exchange only. No refunds.",
        "answer": "換貨但不退款",
        "options": [
          "可免費取走商品",
          "只退款",
          "換貨但不退款"
        ],
        "explanation": "only 限定服務為換貨。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "退款時需要甚麼？",
        "sentence": "Bring the original receipt for a refund.",
        "answer": "原收據",
        "options": [
          "護照",
          "原收據",
          "新購物袋"
        ],
        "explanation": "original receipt 表示原收據。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "哪件商品符合這項狀態要求？",
        "sentence": "Unused items only.",
        "answer": "尚未使用的水壺",
        "options": [
          "已穿一週的鞋",
          "已用完的筆",
          "尚未使用的水壺"
        ],
        "explanation": "unused 指未使用。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "哪類商品不能退貨？",
        "sentence": "Sale items cannot be returned.",
        "answer": "特價商品",
        "options": [
          "所有新商品",
          "所有原價商品",
          "特價商品"
        ],
        "explanation": "sale items 指特價商品，cannot 表示不能。"
      }
    ]
  },
  {
    "id": "a2-a34r-lost-property-report",
    "level": "A2",
    "module": "writing",
    "cat": 1,
    "title": "撰寫遺失物品通知",
    "objective": "寫出物品、外觀、時間地點及聯絡請求。",
    "notes": "先寫 I lost ...，再提供至少兩項辨認特徵、最後見到的地方與時間；結尾用 Please let me know if ... 請人聯絡。不要在公開通知放私人敏感資料。",
    "example": "I lost a blue pencil case in the library yesterday. It has a white star on it. Please tell the teacher if you find it.",
    "speaking": {
      "prompt": "描述在操場遺失的紅色水壺。",
      "model": "I lost my red water bottle in the playground yesterday afternoon. It has a black lid. Please take it to the school office if you find it.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "描述在操場遺失的紅色水壺。",
      "model": "I lost my red water bottle in the playground yesterday afternoon. It has a black lid. Please take it to the school office if you find it.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "選用過去式交代已發生的事件。",
        "sentence": "Yesterday I ___ my pencil case.",
        "answer": "lost",
        "options": [
          "losing",
          "lost",
          "lose"
        ],
        "explanation": "Yesterday 表示過去時間，lose 的過去式是 lost。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "這句提供了哪類資訊？",
        "sentence": "The bag is blue and has two front pockets.",
        "answer": "物品特徵",
        "options": [
          "聯絡方式",
          "物品特徵",
          "購買日期"
        ],
        "explanation": "顏色與口袋數目是辨認特徵。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "選出地點介詞。",
        "sentence": "I last saw it ___ the library.",
        "answer": "in",
        "options": [
          "in",
          "on",
          "at to"
        ],
        "explanation": "in 表示在圖書館內。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "選出適當動詞。",
        "sentence": "Please let me know if you ___ it.",
        "answer": "find",
        "options": [
          "found yesterday",
          "finding",
          "find"
        ],
        "explanation": "此處條件從句用現在式 find。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "選出最具體的描述。",
        "sentence": "Which notice is most useful for identifying the item?",
        "answer": "A black wallet with a silver zip",
        "options": [
          "A nice thing",
          "Something I lost",
          "A black wallet with a silver zip"
        ],
        "explanation": "第一項提供物品種類、顏色和拉鏈特徵。"
      }
    ]
  },
  {
    "id": "a2-a34r-route-instructions",
    "level": "A2",
    "module": "writing",
    "cat": 1,
    "title": "撰寫簡短路線指示",
    "objective": "按順序寫路線，使用地標、方向和終點。",
    "notes": "使用 Go straight、Turn left/right、Cross、Walk past 等指令。先寫起點，再按行走順序列出地標，最後用 on your left/right 說明目的地位置。",
    "example": "From the station, go straight. Turn left at the bakery. The library is on your right.",
    "speaking": {
      "prompt": "由學校大門指示同伴前往圖書館。",
      "model": "From the school gate, go straight along the path. Turn right at the hall. The library is on your left.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "由學校大門指示同伴前往圖書館。",
      "model": "From the school gate, go straight along the path. Turn right at the hall. The library is on your left.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "選出合適的指令。",
        "sentence": "___ straight along this road.",
        "answer": "Go",
        "options": [
          "Go",
          "Goes",
          "Going"
        ],
        "explanation": "祈使句使用動詞原形。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "選出表示轉彎地點的介詞。",
        "sentence": "Turn right ___ the traffic lights.",
        "answer": "at",
        "options": [
          "at",
          "from",
          "in"
        ],
        "explanation": "at the traffic lights 表示在交通燈處。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "應先做哪一步？",
        "sentence": "Walk past the bank, then turn left.",
        "answer": "經過銀行",
        "options": [
          "左轉",
          "進入銀行",
          "經過銀行"
        ],
        "explanation": "then 後面是下一個動作。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "咖啡店在哪裡？",
        "sentence": "The café is opposite the station.",
        "answer": "車站對面",
        "options": [
          "車站裡面",
          "車站對面",
          "車站後面"
        ],
        "explanation": "opposite 表示在對面。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "選出最清楚的目的地位置。",
        "sentence": "Choose the clearest final direction.",
        "answer": "The museum is on your right, next to the park.",
        "options": [
          "Go around until you see something.",
          "It is somewhere over there.",
          "The museum is on your right, next to the park."
        ],
        "explanation": "第一句提供左右方向和地標。"
      }
    ]
  },
  {
    "id": "a2plus-a34r-ful-less-adjectives",
    "level": "A2+",
    "module": "formation",
    "cat": 0,
    "title": "構詞：-ful 與 -less",
    "objective": "理解常見後綴所形成的形容詞，並辨認語境中的意義。",
    "notes": "-ful 常表示具有某種性質，-less 常表示缺少某種事物或性質。並非每個詞都能機械地加兩個後綴；先學常見詞族。",
    "example": "careful = taking care; careless = not taking enough care.",
    "speaking": {
      "prompt": "描述一件有用的物品與一次粗心的錯誤。",
      "model": "This map is useful. I made a careless mistake because I did not check the address.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "描述一件有用的物品與一次粗心的錯誤。",
      "model": "This map is useful. I made a careless mistake because I did not check the address.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出描述認真檢查的詞。",
        "sentence": "She checked the figures twice. She was very ___.",
        "answer": "careful",
        "options": [
          "careless",
          "careful",
          "care"
        ],
        "explanation": "careful 表示小心仔細。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出表示沒有用處的詞。",
        "sentence": "This broken torch is ___ in the dark.",
        "answer": "useless",
        "options": [
          "useful",
          "useless",
          "use"
        ],
        "explanation": "useless 表示無用。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出表示有幫助的形容詞。",
        "sentence": "Thank you for your ___ advice.",
        "answer": "helpful",
        "options": [
          "helpful",
          "helpless",
          "help"
        ],
        "explanation": "helpful 修飾 advice，表示有幫助。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出表示無害的詞。",
        "sentence": "The small insect cannot hurt people. It is ___.",
        "answer": "harmless",
        "options": [
          "harmless",
          "harmful",
          "harm"
        ],
        "explanation": "harmless 表示不造成傷害。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出符合平靜語境的形容詞。",
        "sentence": "We enjoyed a ___ afternoon by the lake, with no noise or worries.",
        "answer": "peaceful",
        "options": [
          "harmful",
          "careless",
          "peaceful"
        ],
        "explanation": "peaceful 表示平靜安寧。"
      }
    ]
  },
  {
    "id": "a2plus-a34r-ness-nouns",
    "level": "A2+",
    "module": "formation",
    "cat": 0,
    "title": "構詞：-ness 形成抽象名詞",
    "objective": "從常見形容詞辨認相應的抽象名詞。",
    "notes": "-ness 可將部分形容詞變成表示狀態或性質的名詞，例如 kind → kindness。happy 等以輔音加 y 結尾的詞，常改 y 為 i 再加 -ness。",
    "example": "Happy → happiness; kind → kindness.",
    "speaking": {
      "prompt": "用兩個 -ness 名詞描述班級生活。",
      "model": "Kindness makes new pupils feel welcome. Our happiness grows when we help each other.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "用兩個 -ness 名詞描述班級生活。",
      "model": "Kindness makes new pupils feel welcome. Our happiness grows when we help each other.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出適合所有格後的名詞。",
        "sentence": "Her ___ made everyone feel welcome. (kind)",
        "answer": "kindness",
        "options": [
          "kindly",
          "kind",
          "kindness"
        ],
        "explanation": "kindness 為名詞，表示善意。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出正確構詞。",
        "sentence": "He smiled with ___. (happy)",
        "answer": "happiness",
        "options": [
          "happyness",
          "happily",
          "happiness"
        ],
        "explanation": "happy 的 y 改 i 再加 -ness。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出表示黑暗的名詞。",
        "sentence": "The ___ of the room made it hard to read. (dark)",
        "answer": "darkness",
        "options": [
          "dark",
          "darkly",
          "darkness"
        ],
        "explanation": "darkness 表示黑暗這一狀態。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出正確名詞。",
        "sentence": "His ___ prevented him from answering clearly. (nervous)",
        "answer": "nervousness",
        "options": [
          "nervousness",
          "nervous",
          "nervously"
        ],
        "explanation": "nervousness 表示緊張。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出表示原諒的名詞。",
        "sentence": "We appreciated her ___ after we apologised. (forgive)",
        "answer": "forgiveness",
        "options": [
          "forgive",
          "forgiveness",
          "forgivingly"
        ],
        "explanation": "forgiveness 是由 forgive 派生的常見名詞。"
      }
    ]
  },
  {
    "id": "a2plus-a34r-compare-club-conditions",
    "level": "A2+",
    "module": "reading",
    "cat": 1,
    "title": "比較課外活動的參加條件",
    "objective": "同時比較年齡、日期、費用與所需物品，作出符合限制的選擇。",
    "notes": "閱讀多則短資料時，先列出不可違反的限制，再逐項排除不符的選項。不要只看活動名稱。",
    "example": "Art Club: ages 9–12, Mondays, $20. Music Club: ages 12–15, Fridays, $30. A ten-year-old available on Monday can choose Art Club.",
    "speaking": {
      "prompt": "比較兩個社團並推薦一個。",
      "model": "I recommend the art club because it accepts children aged ten and meets on Monday.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "比較兩個社團並推薦一個。",
      "model": "I recommend the art club because it accepts children aged ten and meets on Monday.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "只考慮年齡，Leo可以加入哪個？",
        "sentence": "Art: ages 9–12. Drama: ages 13–15. Leo is 10.",
        "answer": "Art",
        "options": [
          "Drama",
          "Art",
          "兩個都不行"
        ],
        "explanation": "10 在 9–12 範圍內。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "哪個同時符合時間和費用？",
        "sentence": "Tennis: Tue, $30. Chess: Thu, $20. Ana is free on Thursday and can spend $25.",
        "answer": "Chess",
        "options": [
          "兩個都符合",
          "Chess",
          "Tennis"
        ],
        "explanation": "Chess 在星期四且 $20 不超預算。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "參加 Cycling 需要甚麼？",
        "sentence": "Swimming: bring a towel. Cycling: bring a helmet.",
        "answer": "helmet",
        "options": [
          "towel",
          "helmet",
          "notebook"
        ],
        "explanation": "Cycling 的指定物品是 helmet。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "完全沒有經驗的學生適合哪個？",
        "sentence": "Choir: beginners welcome. Orchestra: at least two years of violin experience.",
        "answer": "Choir",
        "options": [
          "Orchestra",
          "兩個均要求兩年經驗",
          "Choir"
        ],
        "explanation": "beginners welcome 接受初學者。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "哪個能在離開前完成？",
        "sentence": "Workshop A: 10:00–11:00. B: 11:30–12:30. Tom must leave at noon.",
        "answer": "Workshop A",
        "options": [
          "兩個都可以",
          "Workshop B",
          "Workshop A"
        ],
        "explanation": "A 在 11:00 結束，B 在 12:30 結束。"
      }
    ]
  },
  {
    "id": "a2plus-a34r-evidence-and-reason",
    "level": "A2+",
    "module": "reading",
    "cat": 1,
    "title": "從短文找出原因及證據",
    "objective": "區分明示的原因與個人猜測，為答案尋找具體文字證據。",
    "notes": "遇到 why 問題，留意 because、so、since 及事件前後的直接因果。不要把沒有提及的原因當作事實。",
    "example": "The sky grew dark, so we moved the picnic indoors. The dark sky explains the decision.",
    "speaking": {
      "prompt": "描述一次因情況改變而調整計劃的經歷。",
      "model": "The bus was late, so we took the train. We arrived before the lesson started.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "描述一次因情況改變而調整計劃的經歷。",
      "model": "The bus was late, so we took the train. We arrived before the lesson started.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "為甚麼改在室內活動？",
        "sentence": "The playground was wet after heavy rain, so the class played indoors.",
        "answer": "操場因雨而濕",
        "options": [
          "老師忘了帶球",
          "同學不喜歡運動",
          "操場因雨而濕"
        ],
        "explanation": "so 前提供了操場濕的原因。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "她提早出門的原因？",
        "sentence": "Nora left home early because she wanted to avoid the traffic.",
        "answer": "避開交通擠塞",
        "options": [
          "避開交通擠塞",
          "去買午餐",
          "忘了帶作業"
        ],
        "explanation": "because 後直接給出原因。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "哪項文字支持改用網上借書？",
        "sentence": "The library was closed for repairs. Ben borrowed a book online instead.",
        "answer": "closed for repairs",
        "options": [
          "Ben had a new phone",
          "the book was expensive",
          "closed for repairs"
        ],
        "explanation": "維修關閉解釋了 instead 所表示的改變。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "最有證據支持的原因是甚麼？",
        "sentence": "The group had only one hour left. They chose the shorter route.",
        "answer": "剩餘時間有限",
        "options": [
          "剩餘時間有限",
          "大家不喜歡樹木",
          "短路線比較便宜"
        ],
        "explanation": "only one hour left 是直接相關的時間限制。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "哪項是文中確定的事實？",
        "sentence": "Eva read the instructions twice and then started the task.",
        "answer": "她讀了兩次指示",
        "options": [
          "她讀了兩次指示",
          "她不懂所有指示",
          "她已完成任務"
        ],
        "explanation": "文章只確認讀了兩次及開始，未確認結果。"
      }
    ]
  },
  {
    "id": "a2plus-a34r-formal-information-request",
    "level": "A2+",
    "module": "writing",
    "cat": 1,
    "title": "撰寫禮貌的資料查詢電郵",
    "objective": "使用稱呼、查詢目的、具體問題與禮貌結尾。",
    "notes": "給不熟悉的機構寫信時，使用 Dear ...、I am writing to ask about ...、Could you please tell me ...? 和 Thank you for your help. 內嵌疑問句使用陳述語序。",
    "example": "Dear Sir or Madam, I am writing to ask about the art course. Could you please tell me when it starts? Thank you for your help.",
    "speaking": {
      "prompt": "向活動中心查詢暑期課程時間及費用。",
      "model": "Dear Course Coordinator, I am writing to ask about your summer course. Could you please tell me when the course starts and how much it costs? Thank you for your help. Kind regards, Alex",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "向活動中心查詢暑期課程時間及費用。",
      "model": "Dear Course Coordinator, I am writing to ask about your summer course. Could you please tell me when the course starts and how much it costs? Thank you for your help. Kind regards, Alex",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "選出正式稱呼。",
        "sentence": "Which opening is most suitable for an organisation you do not know?",
        "answer": "Dear Sir or Madam,",
        "options": [
          "Hey mate!",
          "Dear Sir or Madam,",
          "Bye for now,"
        ],
        "explanation": "正式查詢宜用中性禮貌稱呼。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "選出正確目的不定式。",
        "sentence": "I am writing ___ about the summer course.",
        "answer": "to ask",
        "options": [
          "ask to",
          "asking to",
          "to ask"
        ],
        "explanation": "to ask 表示寫信的目的。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "選出內嵌問句的語序。",
        "sentence": "Could you tell me when ___?",
        "answer": "the course begins",
        "options": [
          "does the course begin",
          "begins the course",
          "the course begins"
        ],
        "explanation": "內嵌問句用主語加動詞的陳述語序。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "選出禮貌詢價句。",
        "sentence": "Which question politely asks for the fee?",
        "answer": "Could you please tell me how much it costs?",
        "options": [
          "It is expensive, yes?",
          "Give me the price now.",
          "Could you please tell me how much it costs?"
        ],
        "explanation": "第一句以 could you please 提出具體查詢。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "選出恰當結尾。",
        "sentence": "Which ending suits a formal request?",
        "answer": "Thank you for your help. Kind regards,",
        "options": [
          "Thank you for your help. Kind regards,",
          "See ya!",
          "Answer immediately."
        ],
        "explanation": "感謝及 Kind regards 適合正式查詢。"
      }
    ]
  },
  {
    "id": "a2plus-a34r-problem-report",
    "level": "A2+",
    "module": "writing",
    "cat": 1,
    "title": "撰寫簡短問題報告",
    "objective": "以清晰次序交代問題、影響、已採取措施及所需協助。",
    "notes": "先說明 what happened，再交代 when/where、影響和嘗試過的處理方式，最後提出具體而禮貌的請求。描述事實，避免無依據的責怪。",
    "example": "The projector stopped working during our lesson. We tried restarting it, but the screen remained blank. Could you please check it before tomorrow?",
    "speaking": {
      "prompt": "向老師報告圖書館電腦無法使用。",
      "model": "Dear Ms Lee, the computer near the library entrance stopped working this afternoon. I tried restarting it, but it still does not display anything. Could you please ask the technician to check it? Thank you.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "向老師報告圖書館電腦無法使用。",
      "model": "Dear Ms Lee, the computer near the library entrance stopped working this afternoon. I tried restarting it, but it still does not display anything. Could you please ask the technician to check it? Thank you.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "選出已發生事件的動詞。",
        "sentence": "The printer ___ working during the lesson yesterday.",
        "answer": "stopped",
        "options": [
          "stops",
          "stopping",
          "stopped"
        ],
        "explanation": "yesterday 需要過去式 stopped。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "哪部分描述已嘗試的措施？",
        "sentence": "We tried restarting it, but the screen remained blank.",
        "answer": "restarting it",
        "options": [
          "the lesson",
          "the screen remained blank",
          "restarting it"
        ],
        "explanation": "tried restarting it 是採取過的措施。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "選出具體求助。",
        "sentence": "The classroom door will not close. Which request is specific and polite?",
        "answer": "Could you please arrange for someone to check the door?",
        "options": [
          "Could you please arrange for someone to check the door?",
          "Fix everything!",
          "It is all your fault."
        ],
        "explanation": "第一句清楚指定檢查對象且語氣禮貌。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "哪部分說明影響？",
        "sentence": "The computer stopped working, so we could not finish the worksheet.",
        "answer": "we could not finish the worksheet",
        "options": [
          "we could not finish the worksheet",
          "stopped working",
          "the computer"
        ],
        "explanation": "so 後說明事件造成的結果。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "選出可核實的描述。",
        "sentence": "Which sentence reports an observable fact?",
        "answer": "The screen displayed an error message.",
        "options": [
          "Someone must have broken it on purpose.",
          "Nobody ever cares about this computer.",
          "The screen displayed an error message."
        ],
        "explanation": "第一句是觀察到的情況，其他為推測或泛化。"
      }
    ]
  }
]);

WPCurriculum.lessons.push(...[
  {
    "id": "a2plus-a34s-inference-from-signs",
    "level": "A2+",
    "module": "reading",
    "cat": 1,
    "title": "從告示推斷可行行動",
    "objective": "根據告示限制選擇可行行動。",
    "notes": "找出 only、until、except、unless 等限制詞，先確認時間、對象與例外。",
    "example": "Members only after 5 p.m. Non-members can enter before 5 p.m.",
    "speaking": {
      "prompt": "向朋友轉述一則入場告示。",
      "model": "Non-members must enter before five. After five, only members may enter.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "向朋友轉述一則入場告示。",
      "model": "Non-members must enter before five. After five, only members may enter.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "一般星期一可以入內嗎？",
        "sentence": "Library: closed on Mondays except public holidays.",
        "answer": "不可以",
        "options": [
          "只可借書",
          "可以",
          "不可以"
        ],
        "explanation": "closed on Mondays 表示一般星期一關閉。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "7月1日可使用嗎？",
        "sentence": "Tickets valid until 30 June.",
        "answer": "不可",
        "options": [
          "只限下午",
          "不可",
          "可以"
        ],
        "explanation": "有效期至6月30日。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "可帶食物進入下一區嗎？",
        "sentence": "No food beyond this point.",
        "answer": "不可",
        "options": [
          "可以",
          "只可帶熱食",
          "不可"
        ],
        "explanation": "beyond 表示越過此界線。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "10歲兒童可以獨自進入嗎？",
        "sentence": "Children under 12 must be accompanied by an adult.",
        "answer": "不可",
        "options": [
          "可以",
          "只限星期日",
          "不可"
        ],
        "explanation": "10歲屬於 under 12，須成人陪同。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "個人報名者須帶甚麼？",
        "sentence": "Workshop: bring your own materials unless booked as a group.",
        "answer": "自己的材料",
        "options": [
          "自己的材料",
          "團體證明",
          "不須帶任何物品"
        ],
        "explanation": "unless 引出團體報名例外。"
      }
    ]
  },
  {
    "id": "a2plus-a34s-sequence-with-signals",
    "level": "A2+",
    "module": "discourse",
    "cat": 1,
    "title": "運用時間及次序銜接詞",
    "objective": "用時間及次序詞組織事件。",
    "notes": "First、next、then、afterwards、finally 指示次序；meanwhile 指同時發生。",
    "example": "First, wash the fruit. Next, cut it. Finally, serve it.",
    "speaking": {
      "prompt": "向同伴介紹製作水果沙律的步驟。",
      "model": "First, wash the fruit. Next, cut it into pieces. Then mix the pieces. Finally, serve the salad.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "向同伴介紹製作水果沙律的步驟。",
      "model": "First, wash the fruit. Next, cut it into pieces. Then mix the pieces. Finally, serve the salad.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出表示第一步的詞。",
        "sentence": "___, check that you have all the ingredients before cooking.",
        "answer": "First",
        "options": [
          "Finally",
          "Meanwhile",
          "First"
        ],
        "explanation": "First 表示首先。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出表示其後的詞。",
        "sentence": "We had lunch. ___, we went to the museum.",
        "answer": "Afterwards",
        "options": [
          "Afterwards",
          "While",
          "Before"
        ],
        "explanation": "Afterwards 表示其後。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出表示同時的詞。",
        "sentence": "Amy prepared the food. ___, Leo set the table at the same time.",
        "answer": "Meanwhile",
        "options": [
          "Meanwhile",
          "Instead",
          "Finally"
        ],
        "explanation": "at the same time 表示同時。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出表示最終的詞。",
        "sentence": "After three attempts, we ___ solved the problem.",
        "answer": "finally",
        "options": [
          "first",
          "finally",
          "before"
        ],
        "explanation": "finally 表示最終完成。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出表示離開之前的詞。",
        "sentence": "___ leaving the house, check that the windows are closed.",
        "answer": "Before",
        "options": [
          "Until",
          "Before",
          "Since"
        ],
        "explanation": "Before + -ing 表示某動作之前。"
      }
    ]
  },
  {
    "id": "a2plus-a34s-word-formation-ment",
    "level": "A2+",
    "module": "formation",
    "cat": 0,
    "title": "構詞：-ment 名詞",
    "objective": "辨識動詞派生的常見名詞。",
    "notes": "-ment 可將部分動詞變成名詞，例如 agree → agreement、develop → development；並非所有動詞均可直接加 -ment。",
    "example": "Improve → improvement; arrange → arrangement.",
    "speaking": {
      "prompt": "用兩個 -ment 名詞描述一次小組活動。",
      "model": "Our arrangement worked well. We noticed an improvement in our teamwork.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "用兩個 -ment 名詞描述一次小組活動。",
      "model": "Our arrangement worked well. We noticed an improvement in our teamwork.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出名詞。",
        "sentence": "We reached an ___ after discussing the rules. (agree)",
        "answer": "agreement",
        "options": [
          "agree",
          "agreeing",
          "agreement"
        ],
        "explanation": "agreement 表示協議。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出名詞。",
        "sentence": "There was a clear ___ in her reading. (improve)",
        "answer": "improvement",
        "options": [
          "improve",
          "improved",
          "improvement"
        ],
        "explanation": "improvement 表示改善。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出名詞。",
        "sentence": "The ___ of the new park took a year. (develop)",
        "answer": "development",
        "options": [
          "development",
          "developing",
          "develop"
        ],
        "explanation": "development 表示發展。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出名詞複數。",
        "sentence": "Please confirm the travel ___. (arrange)",
        "answer": "arrangements",
        "options": [
          "arrangements",
          "arranging",
          "arranges"
        ],
        "explanation": "arrangements 表示多項安排。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出名詞。",
        "sentence": "His greatest ___ was completing the race. (achieve)",
        "answer": "achievement",
        "options": [
          "achievement",
          "achieve",
          "achieving"
        ],
        "explanation": "achievement 表示成就。"
      }
    ]
  },
  {
    "id": "a2plus-a34s-word-formation-able",
    "level": "A2+",
    "module": "formation",
    "cat": 0,
    "title": "構詞：-able 形容詞",
    "objective": "理解常見 -able 形容詞。",
    "notes": "-able 常表示可被做某事或具備某種性質，例如 wash → washable。留意 rely → reliable 等拼寫變化。",
    "example": "Read → readable; rely → reliable.",
    "speaking": {
      "prompt": "描述一件方便使用的物品。",
      "model": "The bag is washable, and the instructions are readable. It is a reliable choice for school.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "描述一件方便使用的物品。",
      "model": "The bag is washable, and the instructions are readable. It is a reliable choice for school.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出正確形容詞。",
        "sentence": "This jacket can be washed in a machine. It is ___.",
        "answer": "washable",
        "options": [
          "washable",
          "wash",
          "washing"
        ],
        "explanation": "washable 表示可洗。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出正確形容詞。",
        "sentence": "The handwriting is easy to read. It is ___.",
        "answer": "readable",
        "options": [
          "readable",
          "reading",
          "reader"
        ],
        "explanation": "readable 表示易讀。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出正確形容詞。",
        "sentence": "We can rely on this information. It is ___.",
        "answer": "reliable",
        "options": [
          "reliable",
          "rely",
          "reliance"
        ],
        "explanation": "reliable 表示可靠。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出正確形容詞。",
        "sentence": "The price is low enough for our budget. It is ___.",
        "answer": "affordable",
        "options": [
          "affording",
          "afford",
          "affordable"
        ],
        "explanation": "affordable 表示負擔得起。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出正確形容詞。",
        "sentence": "The mistake can be avoided. It is ___.",
        "answer": "avoidable",
        "options": [
          "avoid",
          "avoided",
          "avoidable"
        ],
        "explanation": "avoidable 表示可避免。"
      }
    ]
  },
  {
    "id": "a2plus-a34s-polite-disagreement",
    "level": "A2+",
    "module": "speaking",
    "cat": 1,
    "title": "禮貌表達不同意見",
    "objective": "以承認對方觀點及提出理由表達不同意。",
    "notes": "I see your point, but ... 可先認同對方的考慮，再提出不同觀點。I am not sure I agree ... 語氣比 You are wrong 柔和。",
    "example": "I see your point, but the cheaper option may be less durable.",
    "speaking": {
      "prompt": "與同伴討論兩個旅行方案，提出不同意見。",
      "model": "I see your point about the train, but I think the bus is more convenient because it stops near our school.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "與同伴討論兩個旅行方案，提出不同意見。",
      "model": "I see your point about the train, but I think the bus is more convenient because it stops near our school.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出禮貌提出不同意的句子。",
        "sentence": "Your friend suggests walking in heavy rain.",
        "answer": "I see your point, but we may get very wet.",
        "options": [
          "You are always wrong.",
          "That is stupid.",
          "I see your point, but we may get very wet."
        ],
        "explanation": "先承認對方觀點，再提出理由。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出介詞。",
        "sentence": "I am not sure I agree ___ that suggestion.",
        "answer": "with",
        "options": [
          "with",
          "at",
          "on"
        ],
        "explanation": "agree with a suggestion 表示同意建議。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出包含理由的句子。",
        "sentence": "Which sentence explains a reason for disagreement?",
        "answer": "I prefer the bus because it is cheaper.",
        "options": [
          "No.",
          "I prefer the bus because it is cheaper.",
          "I disagree."
        ],
        "explanation": "because 引出理由。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出適合的句子。",
        "sentence": "Which expression acknowledges the other person’s view?",
        "answer": "I understand your concern.",
        "options": [
          "Nobody cares.",
          "Stop talking.",
          "I understand your concern."
        ],
        "explanation": "承認對方關注點有助於交流。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出建設性提議。",
        "sentence": "You prefer a different venue.",
        "answer": "Could we consider the library instead?",
        "options": [
          "Could we consider the library instead?",
          "Forget the whole plan.",
          "Your idea is useless."
        ],
        "explanation": "提出具體替代方案。"
      }
    ]
  },
  {
    "id": "a2plus-a34s-short-event-account",
    "level": "A2+",
    "module": "writing",
    "cat": 1,
    "title": "撰寫事件經過短文",
    "objective": "按時間順序交代背景、事件及結果。",
    "notes": "以過去時描述已發生事件，以過去進行時描述背景。加入 then、afterwards、in the end 等銜接詞。最後說明結果或感受。",
    "example": "We were waiting for the bus when it started to rain. In the end, we took a taxi.",
    "speaking": {
      "prompt": "寫80–100詞描述一次意外改變的行程。",
      "model": "Last Saturday, my family planned to visit a park. We were waiting at the bus stop when it began to rain heavily. My brother forgot his umbrella, so we shared mine. After ten minutes, we decided to take a bus to the library instead. When we arrived, we found a quiet corner and read books together. Later, we bought some warm drinks. Although our original plan changed, we still had a lovely afternoon. I learnt that a small change can lead to a pleasant surprise.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "寫80–100詞描述一次意外改變的行程。",
      "model": "Last Saturday, my family planned to visit a park. We were waiting at the bus stop when it began to rain heavily. My brother forgot his umbrella, so we shared mine. After ten minutes, we decided to take a bus to the library instead. When we arrived, we found a quiet corner and read books together. Later, we bought some warm drinks. Although our original plan changed, we still had a lovely afternoon. I learnt that a small change can lead to a pleasant surprise.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "選出背景動作。",
        "sentence": "We ___ for the bus when the rain began.",
        "answer": "were waiting",
        "options": [
          "have waited",
          "wait",
          "were waiting"
        ],
        "explanation": "過去進行時描述當時正在進行的動作。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "選出過去式。",
        "sentence": "The bus arrived, so we ___ on.",
        "answer": "got",
        "options": [
          "got",
          "get",
          "getting"
        ],
        "explanation": "已完成事件用一般過去時。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "選出交代時間及背景的句子。",
        "sentence": "Which sentence introduces the setting?",
        "answer": "Last Saturday, we planned a trip to the park.",
        "options": [
          "In the end, we went home.",
          "I learnt a lesson.",
          "Last Saturday, we planned a trip to the park."
        ],
        "explanation": "開頭交代時間及計劃。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "選出結果銜接詞。",
        "sentence": "We missed the bus. ___, we decided to walk.",
        "answer": "As a result",
        "options": [
          "As a result",
          "Meanwhile",
          "For example"
        ],
        "explanation": "As a result 引出結果。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "選出結尾反思。",
        "sentence": "Which sentence is a suitable reflection at the end?",
        "answer": "I learnt to prepare a backup plan.",
        "options": [
          "First, pack your bag.",
          "I learnt to prepare a backup plan.",
          "The bus leaves at six."
        ],
        "explanation": "結尾可總結經驗及感受。"
      }
    ]
  },
  {
    "id": "a2plus-a34s-compare-two-options",
    "level": "A2+",
    "module": "writing",
    "cat": 1,
    "title": "撰寫比較及推薦段落",
    "objective": "以共同標準比較兩個選擇並作推薦。",
    "notes": "先說明兩項選擇，再從價錢、時間、便利程度等共同標準比較。用 whereas 或 while 表達對比，以 because 說明推薦原因。",
    "example": "The train is faster, whereas the bus is cheaper. I recommend the bus because we have a limited budget.",
    "speaking": {
      "prompt": "比較兩個課外活動並寫出推薦理由。",
      "model": "The art club meets on Monday, whereas the music club meets on Friday. The art club costs less, but the music club provides instruments. I recommend the art club because I am free on Monday and enjoy drawing.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "比較兩個課外活動並寫出推薦理由。",
      "model": "The art club meets on Monday, whereas the music club meets on Friday. The art club costs less, but the music club provides instruments. I recommend the art club because I am free on Monday and enjoy drawing.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "選出對比連接詞。",
        "sentence": "The train takes 30 minutes, ___ the bus takes 50 minutes.",
        "answer": "whereas",
        "options": [
          "so",
          "whereas",
          "because"
        ],
        "explanation": "whereas 連接對比資訊。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "選出準確比較。",
        "sentence": "The bus costs $10 and the train costs $20.",
        "answer": "The bus is cheaper than the train.",
        "options": [
          "Both cost the same.",
          "The train is cheaper than the bus.",
          "The bus is cheaper than the train."
        ],
        "explanation": "10 小於20。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "選出包含理由的推薦。",
        "sentence": "Which sentence states a recommendation with a reason?",
        "answer": "I recommend the train because it saves time.",
        "options": [
          "I recommend the train because it saves time.",
          "The train is blue.",
          "There are two options."
        ],
        "explanation": "because 引出推薦理由。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "哪個更符合時間限制？",
        "sentence": "Club A meets on Monday; Club B meets on Friday. You are free only on Friday.",
        "answer": "Club B",
        "options": [
          "Club A",
          "Club B",
          "Both clubs"
        ],
        "explanation": "Club B 在星期五舉行。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "選出平衡比較。",
        "sentence": "Both options have advantages. Which sentence gives a balanced view?",
        "answer": "The bus is cheaper, but the train is faster.",
        "options": [
          "The bus is cheaper, but the train is faster.",
          "The train is perfect in every way.",
          "The bus is always terrible."
        ],
        "explanation": "同時交代各自優點。"
      }
    ]
  },
  {
    "id": "a2plus-a34s-make-and-check-claims",
    "level": "A2+",
    "module": "reading",
    "cat": 1,
    "title": "區分主張、證據及推測",
    "objective": "從短文分辨事實、主張和推測。",
    "notes": "數字、直接觀察及明確紀錄可作證據；may、might、probably 常表示不確定性。不要將未證實的推測當作事實。",
    "example": "The survey recorded 25 responses. The new timetable may have encouraged participation.",
    "speaking": {
      "prompt": "用一句事實及一句推測描述一次調查。",
      "model": "Twenty pupils completed the survey. The short questions may have helped them finish quickly.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "用一句事實及一句推測描述一次調查。",
      "model": "Twenty pupils completed the survey. The short questions may have helped them finish quickly.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "哪項是明確紀錄的事實？",
        "sentence": "The survey recorded 25 responses.",
        "answer": "收到25份回覆",
        "options": [
          "所有人同意",
          "調查一定成功",
          "收到25份回覆"
        ],
        "explanation": "原句只確認回覆數量。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "哪個詞表示不確定性？",
        "sentence": "The delay may have been caused by traffic.",
        "answer": "may",
        "options": [
          "delay",
          "traffic",
          "may"
        ],
        "explanation": "may 表示可能。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "哪項有直接測量支持？",
        "sentence": "The thermometer showed 30°C.",
        "answer": "溫度為30°C",
        "options": [
          "溫度為30°C",
          "明天會更熱",
          "所有人感到不舒服"
        ],
        "explanation": "溫度計的讀數是直接測量。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "哪項屬於作者主張？",
        "sentence": "The author argues that reading daily improves vocabulary.",
        "answer": "每日閱讀改善詞彙",
        "options": [
          "每日閱讀改善詞彙",
          "所有學生都每天閱讀",
          "作者做過三次實驗"
        ],
        "explanation": "argues 表示作者提出主張。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "哪項不能單憑此句確定？",
        "sentence": "The shop sold 40 umbrellas on a rainy day.",
        "answer": "下雨是銷量增加的唯一原因",
        "options": [
          "售出40把傘",
          "當天下雨",
          "下雨是銷量增加的唯一原因"
        ],
        "explanation": "原句沒有證明唯一因果關係。"
      }
    ]
  }
]);


WPCurriculum.lessons.push(...[
  {
    "id": "b1-a34x-past-modal-deduction",
    "level": "B1",
    "module": "grammar",
    "cat": 1,
    "title": "用 must have、might have、can’t have 推斷過去",
    "objective": "用 must have、might have、can’t have 推斷過去",
    "notes": "must have 表示強烈推斷，might have 表示可能，can’t have 表示不可能。",
    "example": "The ground is wet. It might have rained overnight.",
    "speaking": {
      "prompt": "Describe three possible explanations for a missing school bag.",
      "model": "It might have been left on the bus. It must have been moved if it is not in the classroom. It can’t have been at home because I brought it to school.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Describe three possible explanations for a missing school bag.",
      "model": "It might have been left on the bus. It must have been moved if it is not in the classroom. It can’t have been at home because I brought it to school.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "I saw her in London at noon. She ___ been in Paris at the same time.",
        "answer": "can’t have",
        "options": [
          "should have",
          "can’t have",
          "must have"
        ],
        "explanation": "正確答案：can’t have。must have 表示強烈推斷，might have 表示可能，can’t have 表示不可能。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The lights are off; perhaps they ___ gone home.",
        "answer": "might have",
        "options": [
          "must not",
          "might have",
          "can’t have"
        ],
        "explanation": "正確答案：might have。must have 表示強烈推斷，might have 表示可能，can’t have 表示不可能。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The only key was in his pocket; he ___ locked the door himself.",
        "answer": "must have",
        "options": [
          "can’t have",
          "must have",
          "might not have"
        ],
        "explanation": "正確答案：must have。must have 表示強烈推斷，might have 表示可能，can’t have 表示不可能。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "We do not know why the train stopped. It ___ developed a fault.",
        "answer": "might have",
        "options": [
          "must not",
          "can’t have",
          "might have"
        ],
        "explanation": "正確答案：might have。must have 表示強烈推斷，might have 表示可能，can’t have 表示不可能。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "He was asleep throughout the film. He ___ seen the ending.",
        "answer": "can’t have",
        "options": [
          "must have",
          "should have",
          "can’t have"
        ],
        "explanation": "正確答案：can’t have。must have 表示強烈推斷，might have 表示可能，can’t have 表示不可能。"
      }
    ]
  },
  {
    "id": "b1-a34x-third-conditional",
    "level": "B1",
    "module": "grammar",
    "cat": 1,
    "title": "第三條件句：反思未發生的過去",
    "objective": "第三條件句：反思未發生的過去",
    "notes": "If + had + 過去分詞，would have + 過去分詞，表示與過去事實相反的假設。",
    "example": "If we had left earlier, we would have caught the bus.",
    "speaking": {
      "prompt": "Explain how a missed deadline could have been avoided.",
      "model": "If I had checked the calendar, I would have noticed the deadline. If I had started earlier, I would have finished on time.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Explain how a missed deadline could have been avoided.",
      "model": "If I had checked the calendar, I would have noticed the deadline. If I had started earlier, I would have finished on time.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "If she ___ the map, she would have found the shop.",
        "answer": "had checked",
        "options": [
          "would check",
          "had checked",
          "checks"
        ],
        "explanation": "正確答案：had checked。If + had + 過去分詞，would have + 過去分詞，表示與過去事實相反的假設。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "If we had booked earlier, we ___ less.",
        "answer": "would have paid",
        "options": [
          "will pay",
          "would pay",
          "would have paid"
        ],
        "explanation": "正確答案：would have paid。If + had + 過去分詞，would have + 過去分詞，表示與過去事實相反的假設。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "He missed the train because he woke late. If he had woken earlier, he ___ it.",
        "answer": "would have caught",
        "options": [
          "would have caught",
          "catches",
          "had caught"
        ],
        "explanation": "正確答案：would have caught。If + had + 過去分詞，would have + 過去分詞，表示與過去事實相反的假設。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "If the team ___ more, it would have played better.",
        "answer": "had practised",
        "options": [
          "had practised",
          "would practise",
          "practises"
        ],
        "explanation": "正確答案：had practised。If + had + 過去分詞，would have + 過去分詞，表示與過去事實相反的假設。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "I would have called you if I ___ your number.",
        "answer": "had known",
        "options": [
          "had known",
          "know",
          "would know"
        ],
        "explanation": "正確答案：had known。If + had + 過去分詞，would have + 過去分詞，表示與過去事實相反的假設。"
      }
    ]
  },
  {
    "id": "b1-a34x-reported-questions",
    "level": "B1",
    "module": "grammar",
    "cat": 1,
    "title": "轉述問句的時態及語序",
    "objective": "轉述問句的時態及語序",
    "notes": "轉述問句用陳述語序；yes/no 問句用 if 或 whether。過去轉述常按語境回移時態。",
    "example": "She asked where I lived.",
    "speaking": {
      "prompt": "Report three questions a visitor asked yesterday.",
      "model": "A visitor asked where the library was. He asked whether it was open and how he could get there.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Report three questions a visitor asked yesterday.",
      "model": "A visitor asked where the library was. He asked whether it was open and how he could get there.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Yesterday Tom asked me where ___.",
        "answer": "I lived",
        "options": [
          "did I live",
          "I lived",
          "do I live"
        ],
        "explanation": "正確答案：I lived。轉述問句用陳述語序；yes/no 問句用 if 或 whether。過去轉述常按語境回移時態。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "She asked ___ I had finished.",
        "answer": "whether",
        "options": [
          "which",
          "what",
          "whether"
        ],
        "explanation": "正確答案：whether。轉述問句用陳述語序；yes/no 問句用 if 或 whether。過去轉述常按語境回移時態。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "He asked what time the shop ___.",
        "answer": "closed",
        "options": [
          "does close",
          "closed",
          "did close"
        ],
        "explanation": "正確答案：closed。轉述問句用陳述語序；yes/no 問句用 if 或 whether。過去轉述常按語境回移時態。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The teacher asked why ___.",
        "answer": "we were late",
        "options": [
          "were we late",
          "we were late",
          "are we late"
        ],
        "explanation": "正確答案：we were late。轉述問句用陳述語序；yes/no 問句用 if 或 whether。過去轉述常按語境回移時態。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "They asked ___ we could help.",
        "answer": "if",
        "options": [
          "if",
          "that",
          "what"
        ],
        "explanation": "正確答案：if。轉述問句用陳述語序；yes/no 問句用 if 或 whether。過去轉述常按語境回移時態。"
      }
    ]
  },
  {
    "id": "b1-a34x-participle-clauses",
    "level": "B1",
    "module": "grammar",
    "cat": 1,
    "title": "分詞子句與主語一致",
    "objective": "分詞子句與主語一致",
    "notes": "現在分詞可描述同一主語同時進行的動作；過去分詞可描述被動狀態。避免分詞的動作主語不明。",
    "example": "Walking home, I noticed a lost dog.",
    "speaking": {
      "prompt": "Describe a walk using two participle clauses.",
      "model": "Walking through the park, I noticed a bird. Surprised by its bright colours, I stopped to watch it.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Describe a walk using two participle clauses.",
      "model": "Walking through the park, I noticed a bird. Surprised by its bright colours, I stopped to watch it.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "___ home, I noticed a broken sign.",
        "answer": "Walking",
        "options": [
          "Walking",
          "Walked",
          "Walks"
        ],
        "explanation": "正確答案：Walking。現在分詞可描述同一主語同時進行的動作；過去分詞可描述被動狀態。避免分詞的動作主語不明。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "___ by the loud noise, the baby began to cry.",
        "answer": "Frightened",
        "options": [
          "Frightened",
          "Frightening",
          "Frightens"
        ],
        "explanation": "正確答案：Frightened。現在分詞可描述同一主語同時進行的動作；過去分詞可描述被動狀態。避免分詞的動作主語不明。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which sentence has a clear shared subject?",
        "answer": "Looking outside, Mia saw rain.",
        "options": [
          "Looking outside, Mia saw rain.",
          "Looking outside, the window broke.",
          "Looking outside, rain fell."
        ],
        "explanation": "正確答案：Looking outside, Mia saw rain.。現在分詞可描述同一主語同時進行的動作；過去分詞可描述被動狀態。避免分詞的動作主語不明。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "___ the instructions, he assembled the shelf.",
        "answer": "Following",
        "options": [
          "Followed",
          "Following",
          "Follows"
        ],
        "explanation": "正確答案：Following。現在分詞可描述同一主語同時進行的動作；過去分詞可描述被動狀態。避免分詞的動作主語不明。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "___ in a dry place, the seeds remained usable.",
        "answer": "Stored",
        "options": [
          "Stores",
          "Stored",
          "Storing"
        ],
        "explanation": "正確答案：Stored。現在分詞可描述同一主語同時進行的動作；過去分詞可描述被動狀態。避免分詞的動作主語不明。"
      }
    ]
  },
  {
    "id": "b1-a34x-reading-reference",
    "level": "B1",
    "module": "reading",
    "cat": 1,
    "title": "閱讀：追蹤代詞及指代關係",
    "objective": "閱讀：追蹤代詞及指代關係",
    "notes": "找出代詞之前的候選名詞，再根據數量、語意及上下文確認所指。",
    "example": "The library lent Sam a tablet. He returned it on Friday.",
    "speaking": {
      "prompt": "Explain the references in a short news report.",
      "model": "He refers to Sam, and it refers to the tablet. The context shows that Sam borrowed and returned the device.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Explain the references in a short news report.",
      "model": "He refers to Sam, and it refers to the tablet. The context shows that Sam borrowed and returned the device.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Lena bought two notebooks. She gave them to Ben. What does “them” refer to?",
        "answer": "the notebooks",
        "options": [
          "Lena and Ben",
          "the notebooks",
          "the shop"
        ],
        "explanation": "正確答案：the notebooks。找出代詞之前的候選名詞，再根據數量、語意及上下文確認所指。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The museum closed its café. It reopened the café in May. What does “It” refer to?",
        "answer": "the museum",
        "options": [
          "the café",
          "May",
          "the museum"
        ],
        "explanation": "正確答案：the museum。找出代詞之前的候選名詞，再根據數量、語意及上下文確認所指。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "A dog chased a ball. It rolled under a car. What rolled?",
        "answer": "the ball",
        "options": [
          "the car",
          "the dog",
          "the ball"
        ],
        "explanation": "正確答案：the ball。找出代詞之前的候選名詞，再根據數量、語意及上下文確認所指。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The team missed the bus, so they walked. Who walked?",
        "answer": "the team",
        "options": [
          "the bus driver",
          "the passengers on the bus",
          "the team"
        ],
        "explanation": "正確答案：the team。找出代詞之前的候選名詞，再根據數量、語意及上下文確認所指。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The roof leaked, and this damaged the books. What does “this” refer to?",
        "answer": "the roof leaking",
        "options": [
          "the books",
          "the roof leaking",
          "the roof being repaired"
        ],
        "explanation": "正確答案：the roof leaking。找出代詞之前的候選名詞，再根據數量、語意及上下文確認所指。"
      }
    ]
  },
  {
    "id": "b1-a34x-reading-main-idea",
    "level": "B1",
    "module": "reading",
    "cat": 1,
    "title": "閱讀：辨識主旨與支持細節",
    "objective": "閱讀：辨識主旨與支持細節",
    "notes": "主旨概括全文；支持細節提供例子、數字或原因。不要把單一例子誤認為全文主旨。",
    "example": "Trees cool streets, provide shade and absorb rainwater. Main idea: trees benefit cities.",
    "speaking": {
      "prompt": "Summarise the main idea of a paragraph about school gardens.",
      "model": "School gardens help pupils learn through practical activities. They also encourage teamwork and care for nature.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Summarise the main idea of a paragraph about school gardens.",
      "model": "School gardens help pupils learn through practical activities. They also encourage teamwork and care for nature.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Buses reduce traffic, lower parking demand and carry many passengers. What is the main idea?",
        "answer": "Buses offer several transport benefits.",
        "options": [
          "Buses offer several transport benefits.",
          "Parking is always free.",
          "Buses have seats."
        ],
        "explanation": "正確答案：Buses offer several transport benefits.。主旨概括全文；支持細節提供例子、數字或原因。不要把單一例子誤認為全文主旨。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The club runs chess, drama and art sessions after school. What is the main idea?",
        "answer": "The club offers varied activities.",
        "options": [
          "Drama is compulsory.",
          "The club offers varied activities.",
          "Chess is the only activity."
        ],
        "explanation": "正確答案：The club offers varied activities.。主旨概括全文；支持細節提供例子、數字或原因。不要把單一例子誤認為全文主旨。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The lake is polluted by litter and chemicals. Fish numbers have fallen. What is the main idea?",
        "answer": "Pollution is harming the lake.",
        "options": [
          "The lake is getting deeper.",
          "Pollution is harming the lake.",
          "Fish are easy to catch."
        ],
        "explanation": "正確答案：Pollution is harming the lake.。主旨概括全文；支持細節提供例子、數字或原因。不要把單一例子誤認為全文主旨。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The shop repaired old bicycles and sold them cheaply. It also trained volunteers. What is the main idea?",
        "answer": "The shop supports reuse and training.",
        "options": [
          "The shop supports reuse and training.",
          "New bicycles are expensive.",
          "Volunteers never work."
        ],
        "explanation": "正確答案：The shop supports reuse and training.。主旨概括全文；支持細節提供例子、數字或原因。不要把單一例子誤認為全文主旨。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Exercise improves sleep, strengthens muscles and reduces stress. Which is a supporting detail?",
        "answer": "Exercise improves sleep.",
        "options": [
          "Exercise is a type of activity.",
          "Exercise improves sleep.",
          "Exercise has several benefits."
        ],
        "explanation": "正確答案：Exercise improves sleep.。主旨概括全文；支持細節提供例子、數字或原因。不要把單一例子誤認為全文主旨。"
      }
    ]
  },
  {
    "id": "b1-a34x-speaking-turn-taking",
    "level": "B1",
    "module": "speaking",
    "cat": 1,
    "title": "口語：自然接話與邀請他人發言",
    "objective": "口語：自然接話與邀請他人發言",
    "notes": "先回應對方，再補充理由或提出問題；用 What do you think? 邀請他人參與。",
    "example": "That’s a useful suggestion. What do you think, Alex?",
    "speaking": {
      "prompt": "Discuss whether a school should start later.",
      "model": "I agree that sleep is important. However, a later start might affect after-school activities. What do you think about changing the timetable?",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Discuss whether a school should start later.",
      "model": "I agree that sleep is important. However, a later start might affect after-school activities. What do you think about changing the timetable?",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "A partner has not spoken yet. Choose a suitable invitation.",
        "answer": "What do you think, Maya?",
        "options": [
          "What do you think, Maya?",
          "I will decide everything.",
          "Be quiet."
        ],
        "explanation": "正確答案：What do you think, Maya?。先回應對方，再補充理由或提出問題；用 What do you think? 邀請他人參與。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "You want to add a related idea.",
        "answer": "Can I add something to that?",
        "options": [
          "Can I add something to that?",
          "Stop the discussion.",
          "Forget what you said."
        ],
        "explanation": "正確答案：Can I add something to that?。先回應對方，再補充理由或提出問題；用 What do you think? 邀請他人參與。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "You did not hear a point.",
        "answer": "Could you repeat that, please?",
        "options": [
          "Never mind your point.",
          "Could you repeat that, please?",
          "You are wrong."
        ],
        "explanation": "正確答案：Could you repeat that, please?。先回應對方，再補充理由或提出問題；用 What do you think? 邀請他人參與。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "You agree partly.",
        "answer": "I agree about the cost, but I have a concern about time.",
        "options": [
          "I agree about the cost, but I have a concern about time.",
          "Everything is perfect.",
          "No, never."
        ],
        "explanation": "正確答案：I agree about the cost, but I have a concern about time.。先回應對方，再補充理由或提出問題；用 What do you think? 邀請他人參與。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "You want to return to the topic.",
        "answer": "Shall we get back to the question?",
        "options": [
          "Do not ask me.",
          "Let us discuss anything else.",
          "Shall we get back to the question?"
        ],
        "explanation": "正確答案：Shall we get back to the question?。先回應對方，再補充理由或提出問題；用 What do you think? 邀請他人參與。"
      }
    ]
  },
  {
    "id": "b1-a34x-speaking-clarification",
    "level": "B1",
    "module": "speaking",
    "cat": 1,
    "title": "口語：確認理解與修正誤會",
    "objective": "口語：確認理解與修正誤會",
    "notes": "用 Do you mean…? 核對含義；用 What I meant was… 修正自己的表達。",
    "example": "Do you mean we should meet outside the station?",
    "speaking": {
      "prompt": "Role-play a conversation about an unclear meeting location.",
      "model": "Do you mean the main entrance or the side entrance? What I meant was the main entrance near the bus stop. Let me check that we agree.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Role-play a conversation about an unclear meeting location.",
      "model": "Do you mean the main entrance or the side entrance? What I meant was the main entrance near the bus stop. Let me check that we agree.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The instruction is unclear. Choose a clarification.",
        "answer": "Do you mean the first or the second floor?",
        "options": [
          "I refuse to listen.",
          "That is impossible.",
          "Do you mean the first or the second floor?"
        ],
        "explanation": "正確答案：Do you mean the first or the second floor?。用 Do you mean…? 核對含義；用 What I meant was… 修正自己的表達。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Your partner misunderstood you.",
        "answer": "What I meant was Tuesday, not Thursday.",
        "options": [
          "It does not matter.",
          "What I meant was Tuesday, not Thursday.",
          "You never understand."
        ],
        "explanation": "正確答案：What I meant was Tuesday, not Thursday.。用 Do you mean…? 核對含義；用 What I meant was… 修正自己的表達。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "You want to verify the arrangement.",
        "answer": "So we are meeting at nine, is that right?",
        "options": [
          "So we are meeting at nine, is that right?",
          "Nine is a number.",
          "I will not come."
        ],
        "explanation": "正確答案：So we are meeting at nine, is that right?。用 Do you mean…? 核對含義；用 What I meant was… 修正自己的表達。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "You do not understand a word.",
        "answer": "Could you explain what “deposit” means?",
        "options": [
          "Change the subject.",
          "Say nothing.",
          "Could you explain what “deposit” means?"
        ],
        "explanation": "正確答案：Could you explain what “deposit” means?。用 Do you mean…? 核對含義；用 What I meant was… 修正自己的表達。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "You need a more specific answer.",
        "answer": "Could you give me an example?",
        "options": [
          "Give up.",
          "That is enough.",
          "Could you give me an example?"
        ],
        "explanation": "正確答案：Could you give me an example?。用 Do you mean…? 核對含義；用 What I meant was… 修正自己的表達。"
      }
    ]
  },
  {
    "id": "b1-a34x-writing-formal-complaint",
    "level": "B1",
    "module": "writing",
    "cat": 1,
    "title": "寫作：有理有據的投訴電郵",
    "objective": "寫作：有理有據的投訴電郵",
    "notes": "依次交代背景、具體問題、影響及合理補救要求。使用禮貌且客觀的語氣。",
    "example": "I am writing about the damaged item delivered on Monday.",
    "speaking": {
      "prompt": "Write an 80–100 word complaint about a faulty school bag.",
      "model": "Dear Customer Service, I am writing about a school bag I purchased last Friday. The zip broke after two days of normal use. As a result, I cannot close the bag securely. I have attached a photograph and a copy of my receipt. I would appreciate a replacement or a refund. Please let me know how to return the item and when I can expect a response. Thank you for your assistance. Yours faithfully, Alex",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Write an 80–100 word complaint about a faulty school bag.",
      "model": "Dear Customer Service, I am writing about a school bag I purchased last Friday. The zip broke after two days of normal use. As a result, I cannot close the bag securely. I have attached a photograph and a copy of my receipt. I would appreciate a replacement or a refund. Please let me know how to return the item and when I can expect a response. Thank you for your assistance. Yours faithfully, Alex",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a clear opening.",
        "answer": "I am writing about my recent order.",
        "options": [
          "Hey, you!",
          "Everything is bad.",
          "I am writing about my recent order."
        ],
        "explanation": "正確答案：I am writing about my recent order.。依次交代背景、具體問題、影響及合理補救要求。使用禮貌且客觀的語氣。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a specific problem statement.",
        "answer": "The zip broke after two days of normal use.",
        "options": [
          "It is terrible.",
          "I hate shopping.",
          "The zip broke after two days of normal use."
        ],
        "explanation": "正確答案：The zip broke after two days of normal use.。依次交代背景、具體問題、影響及合理補救要求。使用禮貌且客觀的語氣。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose an objective consequence.",
        "answer": "I cannot close the bag securely.",
        "options": [
          "You are the worst shop.",
          "I cannot close the bag securely.",
          "Everyone must agree."
        ],
        "explanation": "正確答案：I cannot close the bag securely.。依次交代背景、具體問題、影響及合理補救要求。使用禮貌且客觀的語氣。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a polite remedy request.",
        "answer": "I would appreciate a replacement or refund.",
        "options": [
          "Give me everything now.",
          "I demand unlimited money.",
          "I would appreciate a replacement or refund."
        ],
        "explanation": "正確答案：I would appreciate a replacement or refund.。依次交代背景、具體問題、影響及合理補救要求。使用禮貌且客觀的語氣。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a suitable closing.",
        "answer": "Thank you for your assistance.",
        "options": [
          "Thank you for your assistance.",
          "Whatever.",
          "Never reply."
        ],
        "explanation": "正確答案：Thank you for your assistance.。依次交代背景、具體問題、影響及合理補救要求。使用禮貌且客觀的語氣。"
      }
    ]
  },
  {
    "id": "b1-a34x-writing-cohesion",
    "level": "B1",
    "module": "writing",
    "cat": 1,
    "title": "寫作：段落內的銜接與資訊推進",
    "objective": "寫作：段落內的銜接與資訊推進",
    "notes": "用代詞、同義表達及適當連接詞連接句子；每句應推進同一主題。",
    "example": "The library is small. However, it offers a wide range of books.",
    "speaking": {
      "prompt": "Write a paragraph about the advantages and limitations of online learning.",
      "model": "Online learning offers flexibility because pupils can study at home. In addition, recorded lessons can be reviewed. However, some learners find it difficult to concentrate without classmates. Therefore, a balanced timetable may be useful.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Write a paragraph about the advantages and limitations of online learning.",
      "model": "Online learning offers flexibility because pupils can study at home. In addition, recorded lessons can be reviewed. However, some learners find it difficult to concentrate without classmates. Therefore, a balanced timetable may be useful.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The course is affordable. ___, it includes all materials.",
        "answer": "In addition",
        "options": [
          "Despite",
          "Instead",
          "In addition"
        ],
        "explanation": "正確答案：In addition。用代詞、同義表達及適當連接詞連接句子；每句應推進同一主題。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The room is small. ___, it is comfortable.",
        "answer": "However",
        "options": [
          "Therefore",
          "However",
          "For example"
        ],
        "explanation": "正確答案：However。用代詞、同義表達及適當連接詞連接句子；每句應推進同一主題。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The bus was cancelled. ___, we took a taxi.",
        "answer": "Therefore",
        "options": [
          "Therefore",
          "Similarly",
          "Nevertheless"
        ],
        "explanation": "正確答案：Therefore。用代詞、同義表達及適當連接詞連接句子；每句應推進同一主題。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Many activities are free. ___, visitors can join the reading group.",
        "answer": "For example",
        "options": [
          "For example",
          "Unless",
          "Although"
        ],
        "explanation": "正確答案：For example。用代詞、同義表達及適當連接詞連接句子；每句應推進同一主題。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which sentence maintains the topic of online learning?",
        "answer": "Recorded lessons allow pupils to review difficult topics.",
        "options": [
          "Recorded lessons allow pupils to review difficult topics.",
          "My shoes are blue.",
          "The sea is salty."
        ],
        "explanation": "正確答案：Recorded lessons allow pupils to review difficult topics.。用代詞、同義表達及適當連接詞連接句子；每句應推進同一主題。"
      }
    ]
  }
]);

WPCurriculum.lessons.push(...[
  {
    "id": "b1-a34y-reading-inference",
    "level": "B1",
    "module": "reading",
    "cat": 1,
    "title": "閱讀：根據線索作合理推論",
    "objective": "閱讀：根據線索作合理推論",
    "notes": "推論須有文中證據支持；區分明示事實、合理推論及無根據猜測。",
    "example": "Her coat was dripping and she left her umbrella by the door. It probably rained outside.",
    "speaking": {
      "prompt": "Explain an inference from a short story and cite two clues.",
      "model": "The character is probably in a hurry because she keeps checking the clock and runs to the station.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Explain an inference from a short story and cite two clues.",
      "model": "The character is probably in a hurry because she keeps checking the clock and runs to the station.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Tom checked the clock twice and ran towards the station. What is most likely?",
        "answer": "He is worried about missing a train.",
        "options": [
          "He works at the station.",
          "He dislikes clocks.",
          "He is worried about missing a train."
        ],
        "explanation": "正確答案：He is worried about missing a train.。推論須有文中證據支持；區分明示事實、合理推論及無根據猜測。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The café had a queue outside even before opening. What is supported?",
        "answer": "The café appears popular.",
        "options": [
          "The café appears popular.",
          "The café has no tables.",
          "The café serves free food."
        ],
        "explanation": "正確答案：The café appears popular.。推論須有文中證據支持；區分明示事實、合理推論及無根據猜測。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Maya put on gloves before touching the icy railing. Why?",
        "answer": "She wanted to protect her hands from the cold.",
        "options": [
          "She wanted to paint the railing.",
          "She had lost her coat.",
          "She wanted to protect her hands from the cold."
        ],
        "explanation": "正確答案：She wanted to protect her hands from the cold.。推論須有文中證據支持；區分明示事實、合理推論及無根據猜測。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "A shopkeeper placed buckets under dripping ceiling tiles. What can we infer?",
        "answer": "There is a leak above the shop.",
        "options": [
          "The shop sells buckets only.",
          "There is a leak above the shop.",
          "The tiles are brand new."
        ],
        "explanation": "正確答案：There is a leak above the shop.。推論須有文中證據支持；區分明示事實、合理推論及無根據猜測。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The audience stood and clapped for several minutes. What is likely?",
        "answer": "They appreciated the performance.",
        "options": [
          "They could not hear anything.",
          "They wanted to leave before it began.",
          "They appreciated the performance."
        ],
        "explanation": "正確答案：They appreciated the performance.。推論須有文中證據支持；區分明示事實、合理推論及無根據猜測。"
      }
    ]
  },
  {
    "id": "b1-a34y-reading-author-purpose",
    "level": "B1",
    "module": "reading",
    "cat": 1,
    "title": "閱讀：判斷作者寫作目的",
    "objective": "閱讀：判斷作者寫作目的",
    "notes": "從文體、措辭及內容辨別告知、說服、指導或娛樂等目的。",
    "example": "A notice listing opening times mainly informs visitors.",
    "speaking": {
      "prompt": "Explain the different purposes of an advert and a public notice.",
      "model": "The advert persuades readers to buy a product, while the notice informs them about opening times.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Explain the different purposes of an advert and a public notice.",
      "model": "The advert persuades readers to buy a product, while the notice informs them about opening times.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Keep your ticket until you leave the station. What is the purpose?",
        "answer": "To give an instruction.",
        "options": [
          "To give an instruction.",
          "To tell a joke.",
          "To describe a holiday."
        ],
        "explanation": "正確答案：To give an instruction.。從文體、措辭及內容辨別告知、說服、指導或娛樂等目的。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Join our club today and enjoy a free trial! What is the purpose?",
        "answer": "To persuade readers to join.",
        "options": [
          "To report past events.",
          "To persuade readers to join.",
          "To explain a scientific theory."
        ],
        "explanation": "正確答案：To persuade readers to join.。從文體、措辭及內容辨別告知、說服、指導或娛樂等目的。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The library opens at 10 am on Sundays. What is the purpose?",
        "answer": "To provide information.",
        "options": [
          "To complain about staff.",
          "To entertain with a story.",
          "To provide information."
        ],
        "explanation": "正確答案：To provide information.。從文體、措辭及內容辨別告知、說服、指導或娛樂等目的。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Once upon a time, a fox found a golden key. What is the likely purpose?",
        "answer": "To entertain through a story.",
        "options": [
          "To entertain through a story.",
          "To explain a legal rule.",
          "To advertise keys."
        ],
        "explanation": "正確答案：To entertain through a story.。從文體、措辭及內容辨別告知、說服、指導或娛樂等目的。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Wash the rice, add water and cook for 15 minutes. What is the purpose?",
        "answer": "To explain a procedure.",
        "options": [
          "To explain a procedure.",
          "To describe a historical event.",
          "To express disagreement."
        ],
        "explanation": "正確答案：To explain a procedure.。從文體、措辭及內容辨別告知、說服、指導或娛樂等目的。"
      }
    ]
  },
  {
    "id": "b1-a34y-reading-compare-sources",
    "level": "B1",
    "module": "reading",
    "cat": 1,
    "title": "閱讀：比較兩則短文的觀點",
    "objective": "閱讀：比較兩則短文的觀點",
    "notes": "先找共同議題，再辨別雙方立場、理由及限制。",
    "example": "A supports longer library hours for students; B worries about staffing costs.",
    "speaking": {
      "prompt": "Compare two opinions about school uniforms.",
      "model": "Both writers discuss uniforms. One values equality, while the other argues that pupils need more freedom.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Compare two opinions about school uniforms.",
      "model": "Both writers discuss uniforms. One values equality, while the other argues that pupils need more freedom.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "A: Cycling is cheap. B: Cycling reduces pollution. What do both support?",
        "answer": "The benefits of cycling.",
        "options": [
          "The benefits of cycling.",
          "Higher bus fares.",
          "A ban on cycling."
        ],
        "explanation": "正確答案：The benefits of cycling.。先找共同議題，再辨別雙方立場、理由及限制。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "A: The park should stay open late. B: Closing early reduces noise. Where do they disagree?",
        "answer": "The closing time.",
        "options": [
          "The name of the park.",
          "The park location.",
          "The closing time."
        ],
        "explanation": "正確答案：The closing time.。先找共同議題，再辨別雙方立場、理由及限制。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "A: Tablets are convenient. B: Paper books avoid screen fatigue. What is B’s concern?",
        "answer": "Tiredness from screens.",
        "options": [
          "Tiredness from screens.",
          "The weight of paper.",
          "Internet prices."
        ],
        "explanation": "正確答案：Tiredness from screens.。先找共同議題，再辨別雙方立場、理由及限制。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "A: The trip is affordable. B: The trip is too short. Which statement is accurate?",
        "answer": "They evaluate different aspects of the trip.",
        "options": [
          "Both object to the price.",
          "They evaluate different aspects of the trip.",
          "Both say the trip is too long."
        ],
        "explanation": "正確答案：They evaluate different aspects of the trip.。先找共同議題，再辨別雙方立場、理由及限制。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "A: More trees provide shade. B: More trees require maintenance. Which summary is balanced?",
        "answer": "Trees offer benefits but also require care.",
        "options": [
          "Neither mentions trees.",
          "Both reject planting trees.",
          "Trees offer benefits but also require care."
        ],
        "explanation": "正確答案：Trees offer benefits but also require care.。先找共同議題，再辨別雙方立場、理由及限制。"
      }
    ]
  },
  {
    "id": "b1-a34y-speaking-narrating-events",
    "level": "B1",
    "module": "speaking",
    "cat": 1,
    "title": "口語：有條理地敘述經歷",
    "objective": "口語：有條理地敘述經歷",
    "notes": "用時間順序、背景、關鍵事件及結果構成完整敘述，避免只有零散句子。",
    "example": "At first, we missed the bus. Eventually, we reached the museum by train.",
    "speaking": {
      "prompt": "Tell a two-minute story about an unexpected travel problem.",
      "model": "Last Saturday, we planned to visit a museum. At first, we missed the bus. We checked the timetable and took a train instead. Eventually, we arrived safely.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Tell a two-minute story about an unexpected travel problem.",
      "model": "Last Saturday, we planned to visit a museum. At first, we missed the bus. We checked the timetable and took a train instead. Eventually, we arrived safely.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which opening establishes the setting?",
        "answer": "Last Saturday, we were waiting at the ferry pier.",
        "options": [
          "That is why I agree.",
          "Last Saturday, we were waiting at the ferry pier.",
          "Finally, we got home."
        ],
        "explanation": "正確答案：Last Saturday, we were waiting at the ferry pier.。用時間順序、背景、關鍵事件及結果構成完整敘述，避免只有零散句子。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which phrase introduces the next event?",
        "answer": "A few minutes later,",
        "options": [
          "In my opinion,",
          "A few minutes later,",
          "For the same price,"
        ],
        "explanation": "正確答案：A few minutes later,。用時間順序、背景、關鍵事件及結果構成完整敘述，避免只有零散句子。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which phrase signals an unexpected change?",
        "answer": "To our surprise,",
        "options": [
          "As usual,",
          "In conclusion,",
          "To our surprise,"
        ],
        "explanation": "正確答案：To our surprise,。用時間順序、背景、關鍵事件及結果構成完整敘述，避免只有零散句子。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which sentence explains a result?",
        "answer": "As a result, we arrived an hour late.",
        "options": [
          "Before the trip, we packed lunch.",
          "The ticket was blue.",
          "As a result, we arrived an hour late."
        ],
        "explanation": "正確答案：As a result, we arrived an hour late.。用時間順序、背景、關鍵事件及結果構成完整敘述，避免只有零散句子。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which ending reflects on an experience?",
        "answer": "I learned to check the timetable before leaving.",
        "options": [
          "First, we bought tickets.",
          "I learned to check the timetable before leaving.",
          "Yesterday was Monday."
        ],
        "explanation": "正確答案：I learned to check the timetable before leaving.。用時間順序、背景、關鍵事件及結果構成完整敘述，避免只有零散句子。"
      }
    ]
  },
  {
    "id": "b1-a34y-speaking-negotiating-options",
    "level": "B1",
    "module": "speaking",
    "cat": 1,
    "title": "口語：協商與提出折衷方案",
    "objective": "口語：協商與提出折衷方案",
    "notes": "說明偏好和限制，詢問對方意見，提出可行的折衷方案並確認共識。",
    "example": "Could we meet at ten instead? That would give us enough time.",
    "speaking": {
      "prompt": "Agree on a weekend activity with a friend who has a different budget.",
      "model": "I would prefer the cinema, but I understand the cost is a concern. How about a free exhibition instead? Shall we meet at ten?",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Agree on a weekend activity with a friend who has a different budget.",
      "model": "I would prefer the cinema, but I understand the cost is a concern. How about a free exhibition instead? Shall we meet at ten?",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Your friend suggests an expensive activity. What is a constructive response?",
        "answer": "Could we find something within our budget?",
        "options": [
          "Your idea is worthless.",
          "Could we find something within our budget?",
          "I refuse to discuss it."
        ],
        "explanation": "正確答案：Could we find something within our budget?。說明偏好和限制，詢問對方意見，提出可行的折衷方案並確認共識。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "You prefer a later meeting. Which is polite?",
        "answer": "Would eleven work for you instead?",
        "options": [
          "Would eleven work for you instead?",
          "You must change your plans.",
          "Eleven is the only acceptable time."
        ],
        "explanation": "正確答案：Would eleven work for you instead?。說明偏好和限制，詢問對方意見，提出可行的折衷方案並確認共識。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Both choices have benefits. What helps the discussion?",
        "answer": "Let’s compare the cost and travel time.",
        "options": [
          "Let’s compare the cost and travel time.",
          "Let’s ignore the differences.",
          "Let’s stop talking."
        ],
        "explanation": "正確答案：Let’s compare the cost and travel time.。說明偏好和限制，詢問對方意見，提出可行的折衷方案並確認共識。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a compromise.",
        "answer": "We could visit the park first and have lunch afterwards.",
        "options": [
          "Only my plan matters.",
          "We could visit the park first and have lunch afterwards.",
          "We cannot do anything."
        ],
        "explanation": "正確答案：We could visit the park first and have lunch afterwards.。說明偏好和限制，詢問對方意見，提出可行的折衷方案並確認共識。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a final confirmation.",
        "answer": "So we have agreed to meet at the entrance at ten?",
        "options": [
          "I forgot what we discussed.",
          "Perhaps we should never meet.",
          "So we have agreed to meet at the entrance at ten?"
        ],
        "explanation": "正確答案：So we have agreed to meet at the entrance at ten?。說明偏好和限制，詢問對方意見，提出可行的折衷方案並確認共識。"
      }
    ]
  },
  {
    "id": "b1-a34y-speaking-giving-directions",
    "level": "B1",
    "module": "speaking",
    "cat": 1,
    "title": "口語：清楚說明路線與確認位置",
    "objective": "口語：清楚說明路線與確認位置",
    "notes": "依序提供地標、轉向、距離及目的地位置；請對方確認是否理解。",
    "example": "Go past the bank, turn left at the lights, and the library is on your right.",
    "speaking": {
      "prompt": "Guide a visitor from a station to a nearby library.",
      "model": "Leave through the main exit. Cross the road at the lights, then turn right. Walk past the bank. The library is opposite the park.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Guide a visitor from a station to a nearby library.",
      "model": "Leave through the main exit. Cross the road at the lights, then turn right. Walk past the bank. The library is opposite the park.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which instruction uses a clear landmark?",
        "answer": "Turn left at the post office.",
        "options": [
          "Go somewhere over there.",
          "Walk for a while.",
          "Turn left at the post office."
        ],
        "explanation": "正確答案：Turn left at the post office.。依序提供地標、轉向、距離及目的地位置；請對方確認是否理解。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which phrase describes a location across the street?",
        "answer": "It is opposite the station.",
        "options": [
          "It is opposite the station.",
          "It is behind your head.",
          "It is above the station."
        ],
        "explanation": "正確答案：It is opposite the station.。依序提供地標、轉向、距離及目的地位置；請對方確認是否理解。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which sentence gives a sequence?",
        "answer": "Cross the bridge, then turn right.",
        "options": [
          "Cross the bridge, then turn right.",
          "The bridge is old.",
          "Turn right or perhaps cross somewhere."
        ],
        "explanation": "正確答案：Cross the bridge, then turn right.。依序提供地標、轉向、距離及目的地位置；請對方確認是否理解。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "A visitor looks confused. What should you say?",
        "answer": "Would you like me to show you on the map?",
        "options": [
          "Do not ask again.",
          "Would you like me to show you on the map?",
          "You should already know."
        ],
        "explanation": "正確答案：Would you like me to show you on the map?。依序提供地標、轉向、距離及目的地位置；請對方確認是否理解。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which phrase confirms the route?",
        "answer": "So I turn left after the bank, is that correct?",
        "options": [
          "I never use maps.",
          "So I turn left after the bank, is that correct?",
          "The bank closes at five."
        ],
        "explanation": "正確答案：So I turn left after the bank, is that correct?。依序提供地標、轉向、距離及目的地位置；請對方確認是否理解。"
      }
    ]
  },
  {
    "id": "b1-a34y-writing-narrative-structure",
    "level": "B1",
    "module": "writing",
    "cat": 1,
    "title": "寫作：故事結構與轉折",
    "objective": "寫作：故事結構與轉折",
    "notes": "故事應建立背景、引入問題、展開事件並提供結局；時態及視角須一致。",
    "example": "We were walking home when the lights suddenly went out.",
    "speaking": {
      "prompt": "Write a short story about a surprising discovery.",
      "model": "One afternoon, I was clearing a cupboard when I found an old photograph. At first I did not recognise anyone. Then my grandmother explained that the child in the picture was my father. I kept the photograph safely in an album.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Write a short story about a surprising discovery.",
      "model": "One afternoon, I was clearing a cupboard when I found an old photograph. At first I did not recognise anyone. Then my grandmother explained that the child in the picture was my father. I kept the photograph safely in an album.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose the sentence that establishes a background.",
        "answer": "It was a rainy evening in November.",
        "options": [
          "Therefore, I recommend the book.",
          "It was a rainy evening in November.",
          "At last, everyone was safe."
        ],
        "explanation": "正確答案：It was a rainy evening in November.。故事應建立背景、引入問題、展開事件並提供結局；時態及視角須一致。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a sentence introducing a problem.",
        "answer": "Suddenly, the key broke in the lock.",
        "options": [
          "The door was painted blue.",
          "We had breakfast as usual.",
          "Suddenly, the key broke in the lock."
        ],
        "explanation": "正確答案：Suddenly, the key broke in the lock.。故事應建立背景、引入問題、展開事件並提供結局；時態及視角須一致。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a consistent past-tense continuation.",
        "answer": "She searched her bag and found the note.",
        "options": [
          "She searched her bag and found the note.",
          "She searches her bag and found the note.",
          "She will search her bag yesterday."
        ],
        "explanation": "正確答案：She searched her bag and found the note.。故事應建立背景、引入問題、展開事件並提供結局；時態及視角須一致。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a clear turning point.",
        "answer": "Just then, a neighbour arrived with a spare key.",
        "options": [
          "The street has a name.",
          "Just then, a neighbour arrived with a spare key.",
          "The wall was white."
        ],
        "explanation": "正確答案：Just then, a neighbour arrived with a spare key.。故事應建立背景、引入問題、展開事件並提供結局；時態及視角須一致。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a satisfying resolution.",
        "answer": "We opened the door and thanked our neighbour.",
        "options": [
          "The key was a small object.",
          "We opened the door and thanked our neighbour.",
          "One day, a different story began."
        ],
        "explanation": "正確答案：We opened the door and thanked our neighbour.。故事應建立背景、引入問題、展開事件並提供結局；時態及視角須一致。"
      }
    ]
  },
  {
    "id": "b1-a34y-writing-article-audience",
    "level": "B1",
    "module": "writing",
    "cat": 1,
    "title": "寫作：面向讀者的短篇文章",
    "objective": "寫作：面向讀者的短篇文章",
    "notes": "標題、開首及例子須配合讀者；以清楚的主題及實用資訊維持吸引力。",
    "example": "Three easy ways to save water at home",
    "speaking": {
      "prompt": "Write an article for a school magazine about healthy study habits.",
      "model": "Want to feel more focused in class? Start with a regular sleep routine. Take short breaks when studying and keep your desk tidy. Try these habits for a week and notice the difference.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Write an article for a school magazine about healthy study habits.",
      "model": "Want to feel more focused in class? Start with a regular sleep routine. Take short breaks when studying and keep your desk tidy. Try these habits for a week and notice the difference.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which title suits an article for students?",
        "answer": "Three simple ways to revise effectively",
        "options": [
          "Quarterly corporate tax reconciliation",
          "Three simple ways to revise effectively",
          "Untitled personal notes"
        ],
        "explanation": "正確答案：Three simple ways to revise effectively。標題、開首及例子須配合讀者；以清楚的主題及實用資訊維持吸引力。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which opening engages readers?",
        "answer": "Do you sometimes struggle to concentrate?",
        "options": [
          "Do you sometimes struggle to concentrate?",
          "Nothing needs to be explained.",
          "This is a sentence."
        ],
        "explanation": "正確答案：Do you sometimes struggle to concentrate?。標題、開首及例子須配合讀者；以清楚的主題及實用資訊維持吸引力。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which sentence offers practical advice?",
        "answer": "Review new words for ten minutes each day.",
        "options": [
          "Review new words for ten minutes each day.",
          "Everyone is different in some way.",
          "Learning is a thing."
        ],
        "explanation": "正確答案：Review new words for ten minutes each day.。標題、開首及例子須配合讀者；以清楚的主題及實用資訊維持吸引力。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which example supports an article about saving energy?",
        "answer": "Switch off lights when leaving a room.",
        "options": [
          "Buy a larger suitcase.",
          "Write your name on a notebook.",
          "Switch off lights when leaving a room."
        ],
        "explanation": "正確答案：Switch off lights when leaving a room.。標題、開首及例子須配合讀者；以清楚的主題及實用資訊維持吸引力。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which closing encourages action?",
        "answer": "Try one of these ideas this week.",
        "options": [
          "There is no reason to read further.",
          "The article contains words.",
          "Try one of these ideas this week."
        ],
        "explanation": "正確答案：Try one of these ideas this week.。標題、開首及例子須配合讀者；以清楚的主題及實用資訊維持吸引力。"
      }
    ]
  },
  {
    "id": "b1-a34y-grammar-past-habits-would",
    "level": "B1",
    "module": "grammar",
    "cat": 1,
    "title": "綜合語法：would 描述過去反覆動作",
    "objective": "綜合語法：would 描述過去反覆動作",
    "notes": "would 可描述已建立時間背景中的過去反覆動作；過去狀態通常用 used to，而非此用法的 would。",
    "example": "When we lived near the sea, we would walk along the beach every evening.",
    "speaking": {
      "prompt": "Describe three childhood habits and one past state.",
      "model": "When I was little, we would visit the library every Saturday. I used to be shy, but I enjoyed reading aloud at home.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Describe three childhood habits and one past state.",
      "model": "When I was little, we would visit the library every Saturday. I used to be shy, but I enjoyed reading aloud at home.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "When we were children, we ___ build sandcastles every summer.",
        "answer": "would",
        "options": [
          "would",
          "are",
          "will"
        ],
        "explanation": "正確答案：would。would 可描述已建立時間背景中的過去反覆動作；過去狀態通常用 used to，而非此用法的 would。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a suitable description of a past state.",
        "answer": "I used to know her well.",
        "options": [
          "I would knowing her well.",
          "I used to know her well.",
          "I will knew her well."
        ],
        "explanation": "正確答案：I used to know her well.。would 可描述已建立時間背景中的過去反覆動作；過去狀態通常用 used to，而非此用法的 would。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Every winter, Dad ___ tell us stories by the fire.",
        "answer": "would",
        "options": [
          "would",
          "has",
          "is"
        ],
        "explanation": "正確答案：would。would 可描述已建立時間背景中的過去反覆動作；過去狀態通常用 used to，而非此用法的 would。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which expresses repeated past behaviour?",
        "answer": "On Sundays, we would cycle to the park.",
        "options": [
          "On Sundays, we would cycle to the park.",
          "Tomorrow, we will cycle to the park.",
          "We are cycling now."
        ],
        "explanation": "正確答案：On Sundays, we would cycle to the park.。would 可描述已建立時間背景中的過去反覆動作；過去狀態通常用 used to，而非此用法的 would。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which provides the clearest past context?",
        "answer": "When I lived in Tai Po, I would walk to the market.",
        "options": [
          "Next week I would walk yesterday.",
          "I am walking every minute now.",
          "When I lived in Tai Po, I would walk to the market."
        ],
        "explanation": "正確答案：When I lived in Tai Po, I would walk to the market.。would 可描述已建立時間背景中的過去反覆動作；過去狀態通常用 used to，而非此用法的 would。"
      }
    ]
  },
  {
    "id": "b1-a34y-grammar-concession-contrast",
    "level": "B1",
    "module": "grammar",
    "cat": 1,
    "title": "綜合語法：despite、in spite of 與 even though",
    "objective": "綜合語法：despite、in spite of 與 even though",
    "notes": "despite / in spite of 後接名詞或動名詞；even though 後接完整子句。",
    "example": "Despite the rain, we went out. Even though it rained, we went out.",
    "speaking": {
      "prompt": "Describe three situations where an obstacle did not prevent an action.",
      "model": "Despite feeling tired, I finished the work. Even though the bus was late, we arrived on time.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Describe three situations where an obstacle did not prevent an action.",
      "model": "Despite feeling tired, I finished the work. Even though the bus was late, we arrived on time.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "___ the heavy rain, the match continued.",
        "answer": "Despite",
        "options": [
          "Despite",
          "Because",
          "Even though"
        ],
        "explanation": "正確答案：Despite。despite / in spite of 後接名詞或動名詞；even though 後接完整子句。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "___ she was nervous, she gave a clear speech.",
        "answer": "Even though",
        "options": [
          "Despite",
          "Even though",
          "In spite of"
        ],
        "explanation": "正確答案：Even though。despite / in spite of 後接名詞或動名詞；even though 後接完整子句。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "In spite of ___ tired, he finished the race.",
        "answer": "feeling",
        "options": [
          "feel",
          "felt",
          "feeling"
        ],
        "explanation": "正確答案：feeling。despite / in spite of 後接名詞或動名詞；even though 後接完整子句。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose the correct sentence.",
        "answer": "Despite the delay, we caught the train.",
        "options": [
          "Even though the delay, we caught it.",
          "Despite the train was late, we caught it.",
          "Despite the delay, we caught the train."
        ],
        "explanation": "正確答案：Despite the delay, we caught the train.。despite / in spite of 後接名詞或動名詞；even though 後接完整子句。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "___ the cost was high, the team chose the safer option.",
        "answer": "Even though",
        "options": [
          "In spite of",
          "Despite",
          "Even though"
        ],
        "explanation": "正確答案：Even though。despite / in spite of 後接名詞或動名詞；even though 後接完整子句。"
      }
    ]
  }
]);

WPCurriculum.lessons.push(...[
  {
    "id": "b1plus-a33-grammar-condition-mixed",
    "level": "B1+",
    "module": "grammar",
    "cat": 1,
    "title": "混合條件句：過去原因與現在結果",
    "objective": "混合條件句：過去原因與現在結果",
    "notes": "過去未發生的情況用 if + past perfect；現在的假設結果用 would + 原形。",
    "example": "If I had taken the earlier train, I would be home now.",
    "speaking": {
      "prompt": "Explain an earlier decision and its present consequence.",
      "model": "If I had saved the file, I would have it now.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Explain an earlier decision and its present consequence.",
      "model": "If I had saved the file, I would have it now.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "If I had slept earlier, I ___ less tired now.",
        "answer": "would feel",
        "options": [
          "will feel",
          "would feel",
          "would have felt yesterday"
        ],
        "explanation": "正確答案：would feel。過去未發生的情況用 if + past perfect；現在的假設結果用 would + 原形。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "If she had studied medicine, she ___ a doctor today.",
        "answer": "might be",
        "options": [
          "was",
          "might be",
          "had been"
        ],
        "explanation": "正確答案：might be。過去未發生的情況用 if + past perfect；現在的假設結果用 would + 原形。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which refers to a present result of a past decision?",
        "answer": "If he had applied, he might have a job now.",
        "options": [
          "If he had applied, he might have a job now.",
          "If he applied yesterday, he was successful.",
          "If he applies, he may get a job."
        ],
        "explanation": "正確答案：If he had applied, he might have a job now.。過去未發生的情況用 if + past perfect；現在的假設結果用 would + 原形。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "I lost the key yesterday. Now I cannot enter. Choose the unreal alternative.",
        "answer": "If I had kept the key, I could enter now.",
        "options": [
          "If I keep the key, I entered yesterday.",
          "If I had kept the key, I could enter now.",
          "If I kept the key, I will enter now."
        ],
        "explanation": "正確答案：If I had kept the key, I could enter now.。過去未發生的情況用 if + past perfect；現在的假設結果用 would + 原形。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "In the example, what actually happened?",
        "answer": "I did not take the earlier train.",
        "options": [
          "I did not take the earlier train.",
          "I took the earlier train.",
          "The earlier train has not left yet."
        ],
        "explanation": "正確答案：I did not take the earlier train.。過去未發生的情況用 if + past perfect；現在的假設結果用 would + 原形。"
      }
    ]
  },
  {
    "id": "b1plus-a33-grammar-past-deduction-negative",
    "level": "B1+",
    "module": "grammar",
    "cat": 1,
    "title": "過去事件：區分不可能與不確定",
    "objective": "過去事件：區分不可能與不確定",
    "notes": "can’t have + 過去分詞 表示根據證據推斷過去不可能；might not have 表示不確定。",
    "example": "She can’t have driven here; her car is still at home.",
    "speaking": {
      "prompt": "Explain two possible reasons for an empty classroom.",
      "model": "They might not have received the message. They can’t have used this door; it was locked.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Explain two possible reasons for an empty classroom.",
      "model": "They might not have received the message. They can’t have used this door; it was locked.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The ticket was unused. He ___ travelled using it.",
        "answer": "can’t have",
        "options": [
          "can’t have",
          "must have",
          "should have"
        ],
        "explanation": "正確答案：can’t have。can’t have + 過去分詞 表示根據證據推斷過去不可能；might not have 表示不確定。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "I am not sure whether she heard us. She ___ heard the announcement.",
        "answer": "might not have",
        "options": [
          "might not have",
          "must have",
          "can’t possibly have"
        ],
        "explanation": "正確答案：might not have。can’t have + 過去分詞 表示根據證據推斷過去不可能；might not have 表示不確定。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which expresses strong negative deduction?",
        "answer": "He can’t have seen the notice.",
        "options": [
          "He needn’t have seen the notice.",
          "He can’t have seen the notice.",
          "He shouldn’t have seen the notice."
        ],
        "explanation": "正確答案：He can’t have seen the notice.。can’t have + 過去分詞 表示根據證據推斷過去不可能；might not have 表示不確定。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose the grammatical phrase.",
        "answer": "might not have arrived",
        "options": [
          "might not have arrived",
          "might not had arrived",
          "might not has arrived"
        ],
        "explanation": "正確答案：might not have arrived。can’t have + 過去分詞 表示根據證據推斷過去不可能；might not have 表示不確定。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "What does “can’t have left” mean in this context?",
        "answer": "The speaker considers leaving impossible.",
        "options": [
          "The speaker considers leaving impossible.",
          "The speaker is certain the person left.",
          "The speaker forbids leaving tomorrow."
        ],
        "explanation": "正確答案：The speaker considers leaving impossible.。can’t have + 過去分詞 表示根據證據推斷過去不可能；might not have 表示不確定。"
      }
    ]
  },
  {
    "id": "b1plus-a33-grammar-causative-arrangement",
    "level": "B1+",
    "module": "grammar",
    "cat": 1,
    "title": "使役結構：安排他人完成服務",
    "objective": "使役結構：安排他人完成服務",
    "notes": "have/get + 物件 + 過去分詞 表示安排服務，不一定親自完成。",
    "example": "I had my bicycle repaired yesterday.",
    "speaking": {
      "prompt": "Describe three services you arranged last month.",
      "model": "I had my bicycle repaired and got my glasses adjusted.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Describe three services you arranged last month.",
      "model": "I had my bicycle repaired and got my glasses adjusted.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "We had the windows ___ yesterday.",
        "answer": "cleaned",
        "options": [
          "cleaning",
          "clean",
          "cleaned"
        ],
        "explanation": "正確答案：cleaned。have/get + 物件 + 過去分詞 表示安排服務，不一定親自完成。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "She is getting her hair ___ this afternoon.",
        "answer": "cut",
        "options": [
          "cut",
          "to cut",
          "cutting"
        ],
        "explanation": "正確答案：cut。have/get + 物件 + 過去分詞 表示安排服務，不一定親自完成。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "I had my laptop repaired. Who probably did the repair?",
        "answer": "Someone providing a repair service.",
        "options": [
          "I definitely repaired it myself.",
          "Someone providing a repair service.",
          "Nobody repaired it."
        ],
        "explanation": "正確答案：Someone providing a repair service.。have/get + 物件 + 過去分詞 表示安排服務，不一定親自完成。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose the correct future arrangement.",
        "answer": "We will have the roof checked.",
        "options": [
          "We will have the roof check.",
          "We will have checked the roof by a worker.",
          "We will have the roof checked."
        ],
        "explanation": "正確答案：We will have the roof checked.。have/get + 物件 + 過去分詞 表示安排服務，不一定親自完成。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which uses the causative pattern?",
        "answer": "He got his watch fixed.",
        "options": [
          "He got his watch fixed.",
          "His watch is broken.",
          "He fixed his watch himself."
        ],
        "explanation": "正確答案：He got his watch fixed.。have/get + 物件 + 過去分詞 表示安排服務，不一定親自完成。"
      }
    ]
  },
  {
    "id": "b1plus-a33-reading-claim-evidence",
    "level": "B1+",
    "module": "reading",
    "cat": 1,
    "title": "閱讀：區分主張與支持證據",
    "objective": "閱讀：區分主張與支持證據",
    "notes": "主張是作者希望讀者接受的觀點；證據是可用來檢驗該觀點的具體事實。",
    "example": "Claim: The new bus is useful. Evidence: Ridership rose by 20% after launch.",
    "speaking": {
      "prompt": "Find a claim and a supporting fact in a school notice.",
      "model": "The notice says the library is popular and reports that visits doubled.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Find a claim and a supporting fact in a school notice.",
      "model": "The notice says the library is popular and reports that visits doubled.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The school says the club is popular. Fifty students joined this term. Which is the evidence?",
        "answer": "Fifty students joined this term.",
        "options": [
          "The club is popular.",
          "Everyone must join.",
          "Fifty students joined this term."
        ],
        "explanation": "正確答案：Fifty students joined this term.。主張是作者希望讀者接受的觀點；證據是可用來檢驗該觀點的具體事實。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The cafe claims its service is faster. Which evidence best tests this?",
        "answer": "Average waiting time before and after the change.",
        "options": [
          "Average waiting time before and after the change.",
          "The colour of the cafe sign.",
          "The owner likes the cafe."
        ],
        "explanation": "正確答案：Average waiting time before and after the change.。主張是作者希望讀者接受的觀點；證據是可用來檢驗該觀點的具體事實。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "“This is the best park in town.” What kind of statement is it?",
        "answer": "An evaluative claim.",
        "options": [
          "A set of instructions.",
          "A measured fact.",
          "An evaluative claim."
        ],
        "explanation": "正確答案：An evaluative claim.。主張是作者希望讀者接受的觀點；證據是可用來檢驗該觀點的具體事實。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "A survey of ten friends supports a new rule. What limitation matters?",
        "answer": "The sample is small and may not represent everyone.",
        "options": [
          "The rule is new.",
          "The survey uses words.",
          "The sample is small and may not represent everyone."
        ],
        "explanation": "正確答案：The sample is small and may not represent everyone.。主張是作者希望讀者接受的觀點；證據是可用來檢驗該觀點的具體事實。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which sentence separates evidence from opinion?",
        "answer": "Visits increased by 10%, but whether the park is better remains debatable.",
        "options": [
          "Everyone agrees without any evidence.",
          "Visits increased by 10%, but whether the park is better remains debatable.",
          "The park is obviously perfect."
        ],
        "explanation": "正確答案：Visits increased by 10%, but whether the park is better remains debatable.。主張是作者希望讀者接受的觀點；證據是可用來檢驗該觀點的具體事實。"
      }
    ]
  },
  {
    "id": "b1plus-a33-reading-chronology-cause",
    "level": "B1+",
    "module": "reading",
    "cat": 1,
    "title": "閱讀：時間順序不等於因果",
    "objective": "閱讀：時間順序不等於因果",
    "notes": "某事件發生在另一事件之後，並不自動證明前者造成後者。尋找直接理由或其他解釋。",
    "example": "The shop changed its sign in May. Sales increased in June, when tourism also rose.",
    "speaking": {
      "prompt": "Explain why a sequence of events may not prove cause.",
      "model": "Sales increased after the sign changed, but more tourists could explain the increase.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Explain why a sequence of events may not prove cause.",
      "model": "Sales increased after the sign changed, but more tourists could explain the increase.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The lights failed after it rained. What can we conclude without further evidence?",
        "answer": "The failure followed the rain.",
        "options": [
          "The failure followed the rain.",
          "The rain was caused by the failure.",
          "The rain definitely caused the failure."
        ],
        "explanation": "正確答案：The failure followed the rain.。某事件發生在另一事件之後，並不自動證明前者造成後者。尋找直接理由或其他解釋。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "What other factor might explain the shop’s higher sales?",
        "answer": "An increase in visitors.",
        "options": [
          "An increase in visitors.",
          "The spelling of May.",
          "The year has twelve months."
        ],
        "explanation": "正確答案：An increase in visitors.。某事件發生在另一事件之後，並不自動證明前者造成後者。尋找直接理由或其他解釋。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which phrase signals a possible cause rather than certainty?",
        "answer": "may have contributed to",
        "options": [
          "was certainly the sole cause of",
          "may have contributed to",
          "definitely proves"
        ],
        "explanation": "正確答案：may have contributed to。某事件發生在另一事件之後，並不自動證明前者造成後者。尋找直接理由或其他解釋。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which evidence would help test whether the new sign caused sales to rise?",
        "answer": "Sales at similar shops without new signs.",
        "options": [
          "A photo of a different city.",
          "Sales at similar shops without new signs.",
          "The names of the shop assistants."
        ],
        "explanation": "正確答案：Sales at similar shops without new signs.。某事件發生在另一事件之後，並不自動證明前者造成後者。尋找直接理由或其他解釋。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "What is the safest summary of the example?",
        "answer": "The events are associated, but the cause is uncertain.",
        "options": [
          "Tourists never affect sales.",
          "The sign was the only possible cause.",
          "The events are associated, but the cause is uncertain."
        ],
        "explanation": "正確答案：The events are associated, but the cause is uncertain.。某事件發生在另一事件之後，並不自動證明前者造成後者。尋找直接理由或其他解釋。"
      }
    ]
  },
  {
    "id": "b1plus-a33-reading-reference-quantifiers",
    "level": "B1+",
    "module": "reading",
    "cat": 1,
    "title": "閱讀：辨認限定詞與數量範圍",
    "objective": "閱讀：辨認限定詞與數量範圍",
    "notes": "注意 some、most、all、only、at least；不要把部分人或可能性誤讀為全部或確定性。",
    "example": "Most pupils liked the activity; only three asked for changes.",
    "speaking": {
      "prompt": "Summarise survey results without exaggerating.",
      "model": "Most respondents liked the plan, but some disagreed.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Summarise survey results without exaggerating.",
      "model": "Most respondents liked the plan, but some disagreed.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "“Some students cycle to school.” Which inference is supported?",
        "answer": "At least a few students cycle.",
        "options": [
          "All students cycle.",
          "At least a few students cycle.",
          "Nobody cycles."
        ],
        "explanation": "正確答案：At least a few students cycle.。注意 some、most、all、only、at least；不要把部分人或可能性誤讀為全部或確定性。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "“At least 20 tickets remain.” Which is possible?",
        "answer": "25 tickets remain.",
        "options": [
          "10 tickets remain.",
          "No tickets remain.",
          "25 tickets remain."
        ],
        "explanation": "正確答案：25 tickets remain.。注意 some、most、all、only、at least；不要把部分人或可能性誤讀為全部或確定性。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "“Only staff may enter.” Who may enter under the rule?",
        "answer": "Staff members.",
        "options": [
          "All visitors.",
          "Anyone after lunch.",
          "Staff members."
        ],
        "explanation": "正確答案：Staff members.。注意 some、most、all、only、at least；不要把部分人或可能性誤讀為全部或確定性。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "“Most respondents agree.” Which summary is accurate?",
        "answer": "More than half agree.",
        "options": [
          "Exactly one person agrees.",
          "More than half agree.",
          "Everyone agrees."
        ],
        "explanation": "正確答案：More than half agree.。注意 some、most、all、only、at least；不要把部分人或可能性誤讀為全部或確定性。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "“The train may be late.” Which paraphrase preserves the meaning?",
        "answer": "There is a possibility of delay.",
        "options": [
          "The train has already arrived.",
          "The train will certainly be late.",
          "There is a possibility of delay."
        ],
        "explanation": "正確答案：There is a possibility of delay.。注意 some、most、all、only、at least；不要把部分人或可能性誤讀為全部或確定性。"
      }
    ]
  },
  {
    "id": "b1plus-a33-speaking-clarifying-assumption",
    "level": "B1+",
    "module": "speaking",
    "cat": 1,
    "title": "口語：確認假設與澄清細節",
    "objective": "口語：確認假設與澄清細節",
    "notes": "先說明自己的理解，再用開放式問題確認資訊，避免直接假定。",
    "example": "Do you mean we should submit the form online rather than by post?",
    "speaking": {
      "prompt": "Role-play confirming instructions for a group project.",
      "model": "Just to check, are we each preparing one slide? When should we send it?",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Role-play confirming instructions for a group project.",
      "model": "Just to check, are we each preparing one slide? When should we send it?",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a polite way to check an instruction.",
        "answer": "Just to check, should I email the file first?",
        "options": [
          "Just to check, should I email the file first?",
          "I will ignore the instructions.",
          "Your instructions make no sense."
        ],
        "explanation": "正確答案：Just to check, should I email the file first?。先說明自己的理解，再用開放式問題確認資訊，避免直接假定。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which asks for a missing deadline?",
        "answer": "When exactly is the report due?",
        "options": [
          "You are always late.",
          "The report is blue.",
          "When exactly is the report due?"
        ],
        "explanation": "正確答案：When exactly is the report due?。先說明自己的理解，再用開放式問題確認資訊，避免直接假定。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which checks an assumption?",
        "answer": "Am I right in thinking that we need two copies?",
        "options": [
          "Am I right in thinking that we need two copies?",
          "We definitely need two copies, no question.",
          "You must agree with me."
        ],
        "explanation": "正確答案：Am I right in thinking that we need two copies?。先說明自己的理解，再用開放式問題確認資訊，避免直接假定。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "The reply is unclear. What is useful?",
        "answer": "Could you give me an example?",
        "options": [
          "Could you give me an example?",
          "I refuse to listen.",
          "Let us stop communicating."
        ],
        "explanation": "正確答案：Could you give me an example?。先說明自己的理解，再用開放式問題確認資訊，避免直接假定。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which confirms agreement at the end?",
        "answer": "So we will send the draft by Friday, correct?",
        "options": [
          "So we will send the draft by Friday, correct?",
          "I do not care about the deadline.",
          "Maybe nobody will write anything."
        ],
        "explanation": "正確答案：So we will send the draft by Friday, correct?。先說明自己的理解，再用開放式問題確認資訊，避免直接假定。"
      }
    ]
  },
  {
    "id": "b1plus-a33-speaking-balanced-opinion",
    "level": "B1+",
    "module": "speaking",
    "cat": 1,
    "title": "口語：表達有保留的立場",
    "objective": "口語：表達有保留的立場",
    "notes": "先交代立場，再承認合理反方觀點，最後給出理由或條件。",
    "example": "I support the plan in principle, although the cost needs careful consideration.",
    "speaking": {
      "prompt": "Discuss whether homework should be reduced.",
      "model": "I think shorter homework can help pupils rest. However, some practice is useful, so I would keep focused tasks.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Discuss whether homework should be reduced.",
      "model": "I think shorter homework can help pupils rest. However, some practice is useful, so I would keep focused tasks.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "reading",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose a balanced opening.",
        "answer": "I see the benefits, but I have one concern.",
        "options": [
          "I see the benefits, but I have one concern.",
          "There is no point discussing it.",
          "Anyone who disagrees is wrong."
        ],
        "explanation": "正確答案：I see the benefits, but I have one concern.。先交代立場，再承認合理反方觀點，最後給出理由或條件。"
      },
      {
        "id": "practice-2",
        "skill": "reading",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which introduces a concession?",
        "answer": "Although it is convenient,",
        "options": [
          "For example, yesterday",
          "In alphabetical order,",
          "Although it is convenient,"
        ],
        "explanation": "正確答案：Although it is convenient,。先交代立場，再承認合理反方觀點，最後給出理由或條件。"
      },
      {
        "id": "practice-3",
        "skill": "reading",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which gives a specific reason?",
        "answer": "It could save an hour of travel each week.",
        "options": [
          "It could save an hour of travel each week.",
          "Everyone knows it.",
          "It is just good."
        ],
        "explanation": "正確答案：It could save an hour of travel each week.。先交代立場，再承認合理反方觀點，最後給出理由或條件。"
      },
      {
        "id": "practice-4",
        "skill": "reading",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which politely disagrees?",
        "answer": "I understand your point, but I see it differently.",
        "options": [
          "I understand your point, but I see it differently.",
          "Stop speaking.",
          "You are completely stupid."
        ],
        "explanation": "正確答案：I understand your point, but I see it differently.。先交代立場，再承認合理反方觀點，最後給出理由或條件。"
      },
      {
        "id": "practice-5",
        "skill": "reading",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which conclusion includes a condition?",
        "answer": "I would support it if the costs are manageable.",
        "options": [
          "I support every possible plan.",
          "There is no need to decide.",
          "I would support it if the costs are manageable."
        ],
        "explanation": "正確答案：I would support it if the costs are manageable.。先交代立場，再承認合理反方觀點，最後給出理由或條件。"
      }
    ]
  },
  {
    "id": "b1plus-a33-writing-comparison-paragraph",
    "level": "B1+",
    "module": "writing",
    "cat": 1,
    "title": "寫作：比較段落與統一標準",
    "objective": "寫作：比較段落與統一標準",
    "notes": "比較兩個選項時使用相同標準，並用對比連接詞及明確結論。",
    "example": "Both routes are cheap, but Route A takes less time while Route B offers more scenery.",
    "speaking": {
      "prompt": "Compare travelling by bus and by train using cost and time.",
      "model": "Both options are affordable. The bus is cheaper, whereas the train is faster. For a short visit, I would choose the train.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Compare travelling by bus and by train using cost and time.",
      "model": "Both options are affordable. The bus is cheaper, whereas the train is faster. For a short visit, I would choose the train.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which compares the same criterion?",
        "answer": "The bus costs $5, while the train costs $8.",
        "options": [
          "The bus has seats, and the train is popular.",
          "The bus is red, and the train takes 20 minutes.",
          "The bus costs $5, while the train costs $8."
        ],
        "explanation": "正確答案：The bus costs $5, while the train costs $8.。比較兩個選項時使用相同標準，並用對比連接詞及明確結論。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which connector signals contrast?",
        "answer": "whereas",
        "options": [
          "whereas",
          "also",
          "for instance"
        ],
        "explanation": "正確答案：whereas。比較兩個選項時使用相同標準，並用對比連接詞及明確結論。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which topic sentence introduces both options?",
        "answer": "There are two practical ways to reach the museum.",
        "options": [
          "I had breakfast at seven.",
          "There are two practical ways to reach the museum.",
          "The museum has a blue door."
        ],
        "explanation": "正確答案：There are two practical ways to reach the museum.。比較兩個選項時使用相同標準，並用對比連接詞及明確結論。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which conclusion follows from a time priority?",
        "answer": "If time matters most, the train is preferable.",
        "options": [
          "If time matters most, the train is preferable.",
          "No comparison is possible.",
          "The colour of the bus is decisive."
        ],
        "explanation": "正確答案：If time matters most, the train is preferable.。比較兩個選項時使用相同標準，並用對比連接詞及明確結論。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which paragraph is coherent?",
        "answer": "Both are affordable; however, the train is faster, so I prefer it.",
        "options": [
          "The train is fast. Apples are sweet. The bus is green.",
          "The bus is cheap because I like music.",
          "Both are affordable; however, the train is faster, so I prefer it."
        ],
        "explanation": "正確答案：Both are affordable; however, the train is faster, so I prefer it.。比較兩個選項時使用相同標準，並用對比連接詞及明確結論。"
      }
    ]
  },
  {
    "id": "b1plus-a33-writing-revision-precision",
    "level": "B1+",
    "module": "writing",
    "cat": 1,
    "title": "寫作：修改模糊詞語與過度概括",
    "objective": "寫作：修改模糊詞語與過度概括",
    "notes": "把模糊形容詞換成具體資訊；沒有證據時使用適當限定詞。",
    "example": "Many pupils use the library after school, according to the attendance records.",
    "speaking": {
      "prompt": "Revise a vague description of an enjoyable school activity.",
      "model": "Twenty pupils attended the art workshop. Most completed a drawing and asked for another session.",
      "checks": [
        "表達清晰",
        "使用本節重點"
      ]
    },
    "writing": {
      "prompt": "Revise a vague description of an enjoyable school activity.",
      "model": "Twenty pupils attended the art workshop. Most completed a drawing and asked for another session.",
      "checks": [
        "資訊完整",
        "檢查拼寫及標點"
      ]
    },
    "questions": [
      {
        "id": "practice-1",
        "skill": "writing",
        "task": "獨立練習 1",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Choose the most specific sentence.",
        "answer": "The workshop lasted 45 minutes.",
        "options": [
          "The workshop lasted 45 minutes.",
          "The workshop was quite long.",
          "The workshop was nice."
        ],
        "explanation": "正確答案：The workshop lasted 45 minutes.。把模糊形容詞換成具體資訊；沒有證據時使用適當限定詞。"
      },
      {
        "id": "practice-2",
        "skill": "writing",
        "task": "獨立練習 2",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which avoids unsupported generalisation?",
        "answer": "Several classmates enjoyed the trip.",
        "options": [
          "Several classmates enjoyed the trip.",
          "Nobody ever dislikes trips.",
          "Every person in the world enjoyed the trip."
        ],
        "explanation": "正確答案：Several classmates enjoyed the trip.。把模糊形容詞換成具體資訊；沒有證據時使用適當限定詞。"
      },
      {
        "id": "practice-3",
        "skill": "writing",
        "task": "獨立練習 3",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Replace “It was good” with a precise description.",
        "answer": "The guide explained the exhibits clearly.",
        "options": [
          "The guide explained the exhibits clearly.",
          "It was a thing.",
          "It was really very good."
        ],
        "explanation": "正確答案：The guide explained the exhibits clearly.。把模糊形容詞換成具體資訊；沒有證據時使用適當限定詞。"
      },
      {
        "id": "practice-4",
        "skill": "writing",
        "task": "獨立練習 4",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which sentence clarifies the reference?",
        "answer": "The library extended its opening hours.",
        "options": [
          "The library extended its opening hours.",
          "They made it better somehow.",
          "It did something with them."
        ],
        "explanation": "正確答案：The library extended its opening hours.。把模糊形容詞換成具體資訊；沒有證據時使用適當限定詞。"
      },
      {
        "id": "practice-5",
        "skill": "writing",
        "task": "獨立練習 5",
        "prompt": "選出最符合語境的答案。",
        "sentence": "Which revision preserves uncertainty?",
        "answer": "The change may reduce waiting time.",
        "options": [
          "The change may reduce waiting time.",
          "The change will certainly solve every problem.",
          "The change has never had any effect."
        ],
        "explanation": "正確答案：The change may reduce waiting time.。把模糊形容詞換成具體資訊；沒有證據時使用適當限定詞。"
      }
    ]
  }
]);
