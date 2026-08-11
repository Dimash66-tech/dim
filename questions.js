const QUIZ_BY_DIFFICULTY = {
  easy: [
    {
      category: "🎮 Игры",
      question: "Какая компания создала игру Minecraft?",
      answers: ["Epic Games", "Mojang", "Valve", "Ubisoft"],
      correct: 1
    },
    {
      category: "⚽ Спорт",
      question: "Сколько игроков одной команды на поле в футболе?",
      answers: ["9", "10", "11", "12"],
      correct: 2
    },
    {
      category: "📱 Соцсети",
      question: "Какая соцсеть изначально называлась «The Facebook»?",
      answers: ["Twitter", "Facebook", "Instagram", "TikTok"],
      correct: 1
    },
    {
      category: "🎵 Музыка",
      question: "Какой K-pop группе принадлежит хит «Dynamite»?",
      answers: ["BLACKPINK", "BTS", "TWICE", "Stray Kids"],
      correct: 1
    },
    {
      category: "🔬 Наука",
      question: "Какая планета Солнечной системы самая большая?",
      answers: ["Сатурн", "Юпитер", "Нептун", "Уран"],
      correct: 1
    },
    {
      category: "🚀 Космос",
      question: "Кто был первым человеком на Луне?",
      answers: ["Юрий Гагарин", "Нил Армстронг", "Buzz Aldrin", "Алексей Леонов"],
      correct: 1
    },
    {
      category: "💻 Технологии",
      question: "Что означает аббревиатура «AI»?",
      answers: ["Automatic Input", "Artificial Intelligence", "Advanced Internet", "Audio Interface"],
      correct: 1
    },
    {
      category: "🌍 География",
      question: "Какая страна — самая большая по площади?",
      answers: ["Канада", "Китай", "США", "Россия"],
      correct: 3
    },
    {
      category: "🎬 Кино",
      question: "Как зовут главного героя фильмов про Гарри Поттера?",
      answers: ["Рон", "Гарри", "Драко", "Невилл"],
      correct: 1
    },
    {
      category: "🧮 Общее",
      question: "Сколько минут в одном часе?",
      answers: ["30", "45", "60", "100"],
      correct: 2
    }
  ],

  medium: [
    {
      category: "🎬 Кино",
      question: "В каком году вышел первый фильм «Мстители» от Marvel?",
      answers: ["2008", "2010", "2012", "2015"],
      correct: 2
    },
    {
      category: "🌍 География",
      question: "Какая река считается самой длинной в мире?",
      answers: ["Амазонка", "Нил", "Янцзы", "Миссисипи"],
      correct: 1
    },
    {
      category: "🧬 Биология",
      question: "Сколько хромосом в клетке здорового человека?",
      answers: ["23", "46", "48", "64"],
      correct: 1
    },
    {
      category: "📚 Литература",
      question: "Кто написал серию книг о Гарри Поттере?",
      answers: ["Дж. Р. Р. Толкин", "Дж. К. Роулинг", "С. Кинг", "Л. Кэрролл"],
      correct: 1
    },
    {
      category: "⚗️ Химия",
      question: "Какой химический символ у золота?",
      answers: ["Go", "Gd", "Au", "Ag"],
      correct: 2
    },
    {
      category: "🔬 Физика",
      question: "Сколько планет в Солнечной системе?",
      answers: ["7", "8", "9", "10"],
      correct: 1
    },
    {
      category: "🏛️ История",
      question: "В каком году закончилась Вторая мировая война?",
      answers: ["1943", "1944", "1945", "1946"],
      correct: 2
    },
    {
      category: "🌏 География",
      question: "Столица Австралии — это...",
      answers: ["Сидней", "Мельбурн", "Канберра", "Брисбен"],
      correct: 2
    },
    {
      category: "🌱 Биология",
      question: "Какой газ выделяют растения при фотосинтезе?",
      answers: ["Азот", "Углекислый газ", "Кислород", "Водород"],
      correct: 2
    },
    {
      category: "💻 IT",
      question: "Как называется язык, на котором обычно пишут сайты?",
      answers: ["Python", "Java", "HTML", "C++"],
      correct: 2
    }
  ],

  hard: [
    {
      category: "💻 IT",
      question: "В каком году Microsoft купила Mojang (Minecraft)?",
      answers: ["2012", "2014", "2016", "2018"],
      correct: 1
    },
    {
      category: "⚗️ Химия",
      question: "Какой элемент таблицы Менделеева самый лёгкий?",
      answers: ["Гелий", "Водород", "Литий", "Углерод"],
      correct: 1
    },
    {
      category: "🔬 Физика",
      question: "Примерная скорость света в вакууме?",
      answers: ["150 000 км/с", "300 000 км/с", "500 000 км/с", "1 000 000 км/с"],
      correct: 1
    },
    {
      category: "🧬 Биология",
      question: "Кто открыл структуру двойной спирали ДНК?",
      answers: ["Пастер и Кох", "Уотson и Крик", "Мендель и Дарвин", "Линней и Геккель"],
      correct: 1
    },
    {
      category: "📚 Литература",
      question: "Кто написал антиутопию «1984»?",
      answers: ["Олдос Хаксли", "Джордж Оруэлл", "Рэй Брэдбери", "Kurt Vonnegut"],
      correct: 1
    },
    {
      category: "🏛️ История",
      question: "В каком году был подписан Версальский договор?",
      answers: ["1917", "1919", "1921", "1923"],
      correct: 1
    },
    {
      category: "🧮 Математика",
      question: "Чему равно число 1010 в двоичной системе в десятичной?",
      answers: ["8", "10", "12", "14"],
      correct: 1
    },
    {
      category: "🌍 География",
      question: "Какая страна имеет больше всего часовых поясов?",
      answers: ["США", "Россия", "Франция", "Китай"],
      correct: 2
    },
    {
      category: "🔬 Физика",
      question: "Что описывает эффект Доплера?",
      answers: [
        "Изменение частоты волны при движении источника",
        "Падение тел под действием гравитации",
        "Преломление света в призме",
        "Теплопередачу в металлах"
      ],
      correct: 0
    },
    {
      category: "🧬 Биология",
      question: "Как называется процесс деления клетки, дающий два идентичных ядра?",
      answers: ["Мейоз", "Митоз", "Осmosis", "Диффузия"],
      correct: 1
    }
  ]
};

const DIFFICULTY_LABELS = {
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный"
};
