export const navigation = {
  brand: {
    name: "English Workspace",
    caption: "Static learning app"
  },
  items: [
    {
      id: "home",
      label: "Home",
      href: "index.html",
      description: "Start page"
    },
    {
      id: "lessons",
      label: "Lessons",
      href: "lessons/index.html",
      description: "Grammar and guided study"
    },
    {
      id: "tests",
      label: "Tests",
      href: "tests/index.html",
      description: "Checks and drills"
    },
    {
      id: "phrases",
      label: "Phrases",
      href: "phrases/index.html",
      description: "Useful expressions"
    }
  ]
};

export const lessons = {
  sidebarTitle: "Lessons Explorer",
  lessons: [
    {
      id: "first-lesson",
      order: 1,
      title: "First lesson",
      href: "lessons/first-lesson.html",
      origin: "Адаптировано по материалам 1 урока курса «Полиглот: Английский за 16 часов» Дмитрия Петрова.",
      overview:
        "В первом уроке акцент сделан на базовой схеме английского глагола: настоящее, прошедшее и будущее время, а также вопросительная и отрицательная формы. Идея урока не в том, чтобы выучить много правил сразу, а в том, чтобы довести одну компактную схему до автоматизма.",
      stats: [
        {
          value: "3",
          label: "времени сразу: present, past, future"
        },
        {
          value: "3",
          label: "формы высказывания: question, statement, negative"
        },
        {
          value: "10",
          label: "опорных глаголов для ежедневной тренировки"
        }
      ],
      method: [
        "Осваиваем не разрозненные фразы, а одну базовую формулу, которая работает с разными глаголами.",
        "Смотрим на три времени одновременно, чтобы видеть всю конструкцию целиком, а не учить ее кусками.",
        "Сначала важна беглость и отсутствие страха, потом шлифуется точность."
      ],
      rules: [
        "В Present Simple форма глагола почти не меняется: для he и she в утверждении добавляется -s.",
        "В Past Simple для правильных глаголов используется форма на -ed, а у неправильных нужно запомнить вторую форму.",
        "В Future Simple перед смысловым глаголом ставится will.",
        "В отрицании используются don't, doesn't, didn't и will not.",
        "После do, does, did и will смысловой глагол всегда остается в базовой форме."
      ],
      table: {
        caption: "Базовая таблица по модели love",
        columns: ["Время", "Вопрос", "Утверждение", "Отрицание", "Ключ"],
        rows: [
          [
            "Present Simple",
            "Do I / you / we / they love? Does he / she love?",
            "I love. He loves.",
            "I don't love. He doesn't love.",
            "Для he / she в утверждении добавляется -s."
          ],
          [
            "Past Simple",
            "Did I / you / we / they / he / she love?",
            "I loved. He loved.",
            "I didn't love. He didn't love.",
            "После did глагол снова стоит в базовой форме."
          ],
          [
            "Future Simple",
            "Will I / you / we / they / he / she love?",
            "I will love. He will love.",
            "I will not love. He will not love.",
            "Will работает одинаково со всеми местоимениями."
          ]
        ]
      },
      pronouns: [
        { en: "I", ru: "я", note: "говорящий о себе" },
        { en: "you", ru: "ты / вы", note: "одна форма для singular и plural" },
        { en: "we", ru: "мы", note: "группа вместе с говорящим" },
        { en: "they", ru: "они", note: "люди или предметы во множественном числе" },
        { en: "he", ru: "он", note: "для него в Present Simple появляется -s" },
        { en: "she", ru: "она", note: "для нее в Present Simple появляется -s" },
        { en: "it", ru: "это / оно", note: "полезно для предметов, животных и явлений" }
      ],
      verbs: [
        { base: "love", past: "loved", translation: "любить", type: "regular" },
        { base: "live", past: "lived", translation: "жить", type: "regular" },
        { base: "work", past: "worked", translation: "работать", type: "regular" },
        { base: "open", past: "opened", translation: "открывать", type: "regular" },
        { base: "close", past: "closed", translation: "закрывать", type: "regular" },
        { base: "see", past: "saw", translation: "видеть", type: "irregular" },
        { base: "come", past: "came", translation: "приходить / приезжать", type: "irregular" },
        { base: "give", past: "gave", translation: "давать", type: "irregular" },
        { base: "know", past: "knew", translation: "знать", type: "irregular" },
        { base: "think", past: "thought", translation: "думать", type: "irregular" }
      ],
      patterns: [
        "I live in the city. / Я живу в городе.",
        "He doesn't work on Sunday. / Он не работает в воскресенье.",
        "Did they see it? / Они это видели?",
        "We will come tomorrow. / Мы придем завтра.",
        "She gave the answer. / Она дала ответ."
      ],
      practice: [
        "Прогоняй один и тот же глагол по всем ячейкам таблицы: question, statement, negative.",
        "Меняй только местоимение: I, you, we, they, he, she.",
        "Смешивай правильные и неправильные глаголы, чтобы сразу видеть разницу в Past Simple.",
        "Строй короткие фразы о себе: where you live, what you like, what you did yesterday, what you will do tomorrow."
      ],
      sources: [
        {
          label: "Фрагменты печатной версии курса с 1 уроком",
          url: "https://cdn21vek.by/img/galleries/6142/771/16_eksmo_05_5fe1ff17edd34.pdf"
        },
        {
          label: "Конспект и схема урока 1",
          url: "https://englishtexts.ru/misc/poliglot-angliyskiy-za-16-chasov"
        },
        {
          label: "Сводка по базовой форме глагола",
          url: "https://polyglotmobile.ru/polyglot-english-base/lesson-1/"
        },
        {
          label: "Подборка глаголов и примеров урока 1",
          url: "https://homeenglish.ru/poliglot1.htm"
        }
      ]
    },
    {
      id: "second-lesson",
      order: 2,
      title: "Second lesson",
      href: "lessons/second-lesson.html",
      origin: "Адаптировано по материалам 2 урока курса «Полиглот: Английский за 16 часов» Дмитрия Петрова.",
      overview:
        "Во втором уроке базовая схема глагола расширяется объектными местоимениями, вопросительными словами, предлогами и разговорными словами-связками. Главная цель урока — перейти от отдельных фраз к короткому диалогу вопрос-ответ.",
      stats: [
        {
          value: "6",
          label: "объектных местоимений: me, you, him, her, us, them"
        },
        {
          value: "6",
          label: "вопросительных слов: what, who, where, when, why, how"
        },
        {
          value: "3",
          label: "ключевых предлога: in, to, from"
        }
      ],
      method: [
        "К схеме глагола из первого урока добавляем слова, которые позволяют строить более развернутые фразы.",
        "Вопросительные слова запускают диалог и помогают формулировать вопрос-ответ по уже знакомой модели.",
        "Предлоги и слова-связки делают речь гибче и снимают напряжение в разговоре."
      ],
      rules: [
        "После вопросительного слова сохраняется обычная схема вопроса: Where do you live? When did he go?",
        "Object pronouns ставятся после глагола: I know him, She saw me, We will help them.",
        "Предлог to используется для направления, in — для местоположения, from — для исходной точки.",
        "После do, does, did и will основной глагол остается в базовой форме.",
        "What в английском может означать и «что?», и «какой?» в зависимости от контекста."
      ],
      table: {
        caption: "Как расширяется схема первого урока",
        columns: ["Блок", "Что добавляем", "Пример", "Ключ"],
        rows: [
          [
            "Object pronouns",
            "me, you, him, her, us, them",
            "I know him. She saw me.",
            "После глагола ставим форму «кого? кому?»."
          ],
          [
            "Question words",
            "what, who, where, when, why, how",
            "Where do you live? When did she go?",
            "Вопросительное слово ставится перед основной схемой вопроса."
          ],
          [
            "Prepositions",
            "in, to, from",
            "He lives in Moscow. I will come to you.",
            "Предлоги связывают действие с местом и направлением."
          ]
        ]
      },
      pronouns: [
        { en: "I → me", ru: "я → меня / мне", note: "She saw me." },
        { en: "you → you", ru: "ты / вы → тебя / тебе", note: "I know you." },
        { en: "he → him", ru: "он → его / ему", note: "We will help him." },
        { en: "she → her", ru: "она → её / ей", note: "Did you see her?" },
        { en: "we → us", ru: "мы → нас / нам", note: "They know us." },
        { en: "they → them", ru: "они → их / им", note: "I will answer them." }
      ],
      verbs: [
        { base: "ask", past: "asked", translation: "спрашивать, просить", type: "regular" },
        { base: "answer", past: "answered", translation: "отвечать", type: "regular" },
        { base: "go", past: "went", translation: "идти, ехать", type: "irregular" },
        { base: "help", past: "helped", translation: "помогать", type: "regular" },
        { base: "hope", past: "hoped", translation: "надеяться", type: "regular" },
        { base: "know", past: "knew", translation: "знать", type: "irregular" },
        { base: "see", past: "saw", translation: "видеть", type: "irregular" },
        { base: "speak", past: "spoke", translation: "говорить", type: "irregular" },
        { base: "take", past: "took", translation: "брать", type: "irregular" },
        { base: "travel", past: "traveled", translation: "путешествовать", type: "regular" }
      ],
      patterns: [
        "I know you. / Я тебя знаю.",
        "She didn't know him. / Она не знала его.",
        "Where do you live? / Где ты живешь?",
        "When will you see her? / Когда ты увидишь ее?",
        "I will come to you. / Я приду к тебе.",
        "They work in Moscow. / Они работают в Москве."
      ],
      practice: [
        "Бери один глагол и меняй только местоимения: I know him, she knows me, they will know us.",
        "Добавляй вопросительные слова перед уже знакомой схемой: Where do you work? When did he go? Why do they travel?",
        "Отрабатывай предлоги в коротких ответах: in Moscow, to London, from home.",
        "Собирай мини-диалоги: question — answer — negative."
      ],
      sources: []
    }
  ]
};

export const tests = {
  sidebarTitle: "Tests Explorer",
  tests: [
    {
      id: "verb-trainer",
      order: 0,
      title: "Verb Trainer",
      href: "tests/verb-trainer.html",
      subtitle: "Тест 0 с выбором урока, группы глаголов и фильтром неправильных форм.",
      description:
        "Выбери урок как группу глаголов, при необходимости включи только неправильные глаголы и пройди отдельную тренировку по формам выбранного глагола: утверждение, вопрос, отрицание, прошедшее и будущее время.",
      rules: [
        "Сначала выбирается урок, чтобы ограничить набор глаголов нужной темой.",
        "Чекбокс only irregular verbs оставляет только глаголы с неправильной второй формой.",
        "Глагол меняется целиком вместе с набором фраз для тренировки.",
        "Проверка принимает полные и сокращенные формы, включая do not / don't и will not / won't.",
        "Можно писать u вместо you."
      ],
      questions: []
    },
    {
      id: "question-answer-negative",
      order: 1,
      title: "Question, Answer, Negative",
      href: "tests/question-answer-negative.html",
      subtitle: "Тест по 1 уроку «Полиглот: Английский за 16 часов» Дмитрия Петрова.",
      description:
        "На экране появляется фраза на русском. Введи английский вариант по базовой схеме первого урока: вопрос, утверждение или отрицание.",
      rules: [
        "После do, does, did и will смысловой глагол остается в базовой форме.",
        "Для отрицаний принимаются и полные, и сокращенные формы: do not / don't, does not / doesn't, will not / won't.",
        "Проверка не чувствительна к регистру и спокойно воспринимает обычный апостроф, типографский апостроф и обратную кавычку."
      ],
      questions: [
        { id: 1, prompt: "Я люблю.", answers: ["i love"] },
        { id: 2, prompt: "Он любит?", answers: ["does he love"] },
        { id: 3, prompt: "Она не любит.", answers: ["she does not love", "she doesn't love"] },
        { id: 4, prompt: "Мы жили.", answers: ["we lived"] },
        { id: 5, prompt: "Они не работали.", answers: ["they did not work", "they didn't work"] },
        { id: 6, prompt: "Ты увидел это?", answers: ["did you see it"] },
        { id: 7, prompt: "Она откроет дверь.", answers: ["she will open the door"] },
        { id: 8, prompt: "Мы не придем завтра.", answers: ["we will not come tomorrow", "we won't come tomorrow"] },
        { id: 9, prompt: "Он знает?", answers: ["does he know"] },
        { id: 10, prompt: "Я не думаю.", answers: ["i do not think", "i don't think"] }
      ]
    },
    {
      id: "pronouns-questions-prepositions",
      order: 2,
      title: "Pronouns, Questions, Prepositions",
      href: "tests/pronouns-questions-prepositions.html",
      subtitle: "Тест по 2 уроку «Полиглот: Английский за 16 часов» Дмитрия Петрова.",
      description:
        "На экране появляется фраза на русском. Введи английский вариант по темам второго урока: объектные местоимения, вопросительные слова, предлоги и короткие диалоги вопрос-ответ.",
      rules: [
        "Проверяются формы объектных местоимений: me, you, him, her, us, them.",
        "Вопросительные слова ставятся перед схемой вопроса: where do you live, when did he go, why do you think.",
        "Проверка не чувствительна к регистру, игнорирует знаки препинания и принимает сокращенные формы."
      ],
      questions: [
        { id: 1, prompt: "Я знаю тебя.", answers: ["i know you"] },
        { id: 2, prompt: "Она видела меня?", answers: ["did she see me"] },
        { id: 3, prompt: "Мы поможем ему.", answers: ["we will help him"] },
        { id: 4, prompt: "Они не знали нас.", answers: ["they did not know us", "they didn't know us"] },
        { id: 5, prompt: "Где ты живешь?", answers: ["where do you live"] },
        { id: 6, prompt: "Когда она пошла туда?", answers: ["when did she go there"] },
        { id: 7, prompt: "Почему ты так думаешь?", answers: ["why do you think"] },
        { id: 8, prompt: "Я приду к тебе.", answers: ["i will come to you"] },
        { id: 9, prompt: "Они работают в Москве.", answers: ["they work in moscow"] },
        { id: 10, prompt: "Ты возьмешь это у него?", answers: ["will you take it from him"] }
      ]
    }
  ]
};
