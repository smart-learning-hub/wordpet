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
