/* Qadam — ИИ-портал студента. Весь интерфейс сайта. */
"use strict";

// ---------- хранилище (профиль живёт в браузере студента) ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem("qadam." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("qadam." + k, JSON.stringify(v)); } catch {} },
};
const CID = store.get("cid", null) || (() => {
  const id = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()).replace(/[^a-zA-Z0-9]/g, "").slice(0, 24);
  store.set("cid", id); return id;
})();
const DEFAULT = {
  name: "", uni: "", theme: "light", accent: "", avatar: "🦊", lang: "ru", fs: 16, steps: 0, streak: 0, lastDay: "",
  badges: [], checklist: {}, stats: { q: 0, quiz: 0, daily: 0, lost: 0 }, onboarded: false,
};
let P = Object.assign({}, DEFAULT, store.get("profile", {}));
P.stats = Object.assign({}, DEFAULT.stats, P.stats);
const save = () => store.set("profile", P);
let META = { universities: {}, freshman_kazgasa: {} };

// ---------- тексты RU / ҚАЗ ----------
const I18N = {
  ru: {
    tagline: "ИИ-портал студента", tg: "Бот в Telegram",
    n_home: "Главная", n_chat: "Qadam AI", n_fresh: "Первокурснику", n_study: "Тренер к сессии", n_gpa: "GPA и стипендия",
    n_lost: "Находки", n_profile: "Профиль", n_about: "О проекте",
    hi: "Сәлем", hero_p: "Твой ИИ-помощник на каждом шаге учёбы: от первого дня в вузе до сессии и карьеры. Для студентов всех вузов Казахстана.",
    ask_ai: "Спросить ИИ", start_quiz: "Пройти квиз", level: "Уровень", to_next: "до следующего уровня",
    path_title: "Твой путь студента", path_sub: "Каждый раздел — следующий шаг. За действия получаешь 👣 шаги и открываешь темы.",
    p1: "Поступил", p1s: "Навигатор первокурсника", p2: "Освоился", p2s: "Qadam AI ответит на любой вопрос", p3: "Учусь",
    p3s: "ИИ-квизы и «объясни просто»", p4: "Сессия", p4s: "GPA, стипендия и план подготовки", p5: "Карьера", p5s: "Резюме и пробное собеседование с ИИ",
    daily: "Вопрос дня", daily_done: "Ты уже ответил сегодня. Новый вопрос — завтра!", loading: "Загрузка…",
    live: "Qadam в цифрах", st_q: "вопросов ИИ", st_u: "пользователей", st_good: "полезных ответов", st_quiz: "квизов пройдено",
    chat_hello: "Сәлем! Я **Qadam AI** — помощник студента. Спроси про учёбу, сессию, гранты, стипендию, общежитие или попроси объяснить тему. Можно писать на русском и қазақша.",
    chat_ph: "Напиши вопрос…", send: "Отправить", useful: "👍 Полезно", useless: "👎 Не помогло", thanks: "Спасибо за оценку!",
    clear: "Очистить", uni: "Вуз", s_kazgasa_note: "КазГАСА — пилотный вуз: подробная база знаний.",
    sug: ["Как сохранить стипендию?", "Что такое FX и F?", "Как считается GPA?", "Как получить общежитие?", "Как оформить академ?", "Объясни, что такое кредит ECTS"],
    fresh_title: "Навигатор первокурсника", fresh_p: "Чек-лист первого семестра и ответы ИИ на главные вопросы. За каждый пункт — 👣 шаги.",
    checklist: "Чек-лист первого семестра", topics: "Частые вопросы", ask: "Спросить",
    cl: ["Войти в портал / LMS вуза и сменить пароль", "Найти своё расписание и сохранить в телефон", "Узнать своего эдвайзера (куратора)",
      "Получить студенческий билет", "Оформить справку с места учёбы", "Найти деканат и офис регистратора", "Записаться в библиотеку",
      "Разобраться с оценками и GPA", "Вступить в чат группы, познакомиться со старостой", "Найти студенческий клуб по интересам"],
    clq: ["Как войти в портал вуза в первый раз?", "Где смотреть расписание занятий?", "Кто такой эдвайзер и зачем он нужен?",
      "Как получить студенческий билет?", "Как получить справку с места учёбы?", "Чем занимаются деканат и офис регистратора?", "Как записаться в библиотеку вуза?",
      "Как устроены оценки и GPA в вузах Казахстана?", "Как быстрее влиться в группу на первом курсе?", "Какие бывают студенческие клубы и как вступить?"],
    gen_topics: [["💻", "Портал и расписание", "Как войти в портал вуза и где смотреть расписание?"], ["🏠", "Общежитие", "Как получить место в общежитии и что для этого нужно?"],
      ["💰", "Стипендия и грант", "Кто получает стипендию и как не потерять грант?"], ["📚", "Сессия, FX и F", "Что такое рубежный контроль, допуск, FX и F?"],
      ["⏸️", "Академ и перевод", "Как оформить академический отпуск или перевестись?"], ["📄", "Справки", "Как получить справку с места учёбы?"],
      ["🪖", "Военкомат", "Как получить отсрочку от армии и что такое военная кафедра?"], ["🧠", "Учёба без стресса", "Как готовиться к сессии и не выгореть?"]],
    study_title: "ИИ-тренер к сессии", study_p: "ИИ превращает конспект в тест, объясняет сложное простыми словами и составляет план подготовки.",
    t_quiz: "🎯 Квиз", t_explain: "💡 Объясни просто", t_plan: "📅 План подготовки",
    quiz_ph: "Напиши тему (например: «Законы Ньютона», «История Казахского ханства») или вставь свой конспект…",
    quiz_n: "Вопросов", make_quiz: "Создать квиз", making: "ИИ составляет вопросы…", next: "Дальше", finish: "Результат",
    quiz_res: "Твой результат", again: "Новый квиз", retry: "Пройти ещё раз", correct_word: "Верно!", wrong_word: "Неверно",
    exp_ph: "Какую тему объяснить? Например: «Что такое производная», «Как работает блокчейн»…", explain_btn: "Объяснить",
    test_me: "🎯 Проверь меня тестом",
    plan_subj: "Предмет", plan_date: "Дата экзамена", plan_hours: "Часов в день", plan_topics: "Темы (необязательно)", plan_btn: "Составить план",
    my_plan: "Мой план подготовки", tips: "Советы",
    gpa_title: "GPA и стипендия", gpa_p: "Введи баллы по предметам — посчитаем GPA, а ИИ скажет, есть ли риск для стипендии и что подтянуть.",
    subj: "Предмет", credits: "Кредиты", score: "Балл (0–100)", add_row: "+ Добавить предмет", grant: "Я учусь на гранте",
    your_gpa: "Твой GPA", ai_advice: "Совет ИИ", get_advice: "Получить совет ИИ", scale: "Шкала оценок",
    lost_title: "Потерянные вещи", lost_p: "Нашёл вещь — сфотографируй, ИИ сам опишет её. Потерял — опиши словами, ИИ найдёт похожие находки.",
    t_all: "📋 Все находки", t_found: "📸 Я нашёл", t_lost: "🔍 Я потерял", all_unis: "Все вузы",
    photo_drop: "Нажми, чтобы выбрать или сделать фото", place: "Где нашёл?", place_ph: "Например: 3 этаж, аудитория 305", submit_found: "Сдать находку",
    found_ok: "Находка сохранена! Отнеси вещь в деканат/АХО своего вуза.", lost_ph: "Опиши вещь: что это, цвет, приметы, где потерял…",
    search: "Найти", no_match: "Похожих находок пока нет. Загляни позже!", empty_lost: "Пока находок нет.", ai_desc: "Описание ИИ",
    prof_title: "Профиль и стиль", name: "Имя", save: "Сохранить", avatar: "Аватар", themes: "Тема оформления", accent: "Цвет акцента",
    font: "Размер текста", lang: "Язык", badges: "Значки", need: "нужно", steps_w: "шагов", default_c: "Как в теме", reset: "Сбросить прогресс",
    reset_q: "Точно сбросить шаги, значки и настройки?",
    about_title: "О проекте Qadam",
    onb_title: "Добро пожаловать в Qadam! 👣", onb_p: "Это ИИ-портал для студентов Казахстана. Пара вопросов — и начнём.",
    your_name: "Как тебя зовут?", your_uni: "Где учишься?", choose: "Выбери вуз", go: "Поехали!",
    unlocked: "Открыто", new_badge: "Новый значок", err: "Что-то пошло не так",
  },
  kz: {
    tagline: "Студенттің ЖИ-порталы", tg: "Telegram-бот",
    n_home: "Басты бет", n_chat: "Qadam AI", n_fresh: "Бірінші курсқа", n_study: "Сессияға дайындық", n_gpa: "GPA және стипендия",
    n_lost: "Табылған заттар", n_profile: "Профиль", n_about: "Жоба туралы",
    hi: "Сәлем", hero_p: "Оқудың әр қадамындағы ЖИ-көмекшің: университеттің алғашқы күнінен сессия мен мансапқа дейін. Қазақстанның барлық ЖОО студенттері үшін.",
    ask_ai: "ЖИ-ден сұрау", start_quiz: "Квиз тапсыру", level: "Деңгей", to_next: "келесі деңгейге дейін",
    path_title: "Сенің студенттік жолың", path_sub: "Әр бөлім — келесі қадам. Әрекеттер үшін 👣 қадам аласың және жаңа тақырыптар ашасың.",
    p1: "Түстім", p1s: "Бірінші курс навигаторы", p2: "Үйрендім", p2s: "Qadam AI кез келген сұраққа жауап береді", p3: "Оқимын",
    p3s: "ЖИ-квиздер және «қарапайым түсіндір»", p4: "Сессия", p4s: "GPA, стипендия және дайындық жоспары", p5: "Мансап", p5s: "ЖИ-мен түйіндеме және сынақ сұхбат",
    daily: "Күн сұрағы", daily_done: "Бүгін жауап бердің. Жаңа сұрақ — ертең!", loading: "Жүктелуде…",
    live: "Qadam сандармен", st_q: "ЖИ-ге сұрақ", st_u: "қолданушы", st_good: "пайдалы жауап", st_quiz: "квиз тапсырылды",
    chat_hello: "Сәлем! Мен — **Qadam AI**, студенттің көмекшісімін. Оқу, сессия, грант, стипендия, жатақхана туралы сұра немесе тақырыпты түсіндіруді өтін. Қазақша да, орысша да жаза аласың.",
    chat_ph: "Сұрағыңды жаз…", send: "Жіберу", useful: "👍 Пайдалы", useless: "👎 Көмектеспеді", thanks: "Бағаң үшін рахмет!",
    clear: "Тазалау", uni: "ЖОО", s_kazgasa_note: "ҚазБСҚА — пилоттық ЖОО: толық білім базасы.",
    sug: ["Стипендияны қалай сақтаймын?", "FX және F деген не?", "GPA қалай есептеледі?", "Жатақханаға қалай орналасамын?", "Академиялық демалысты қалай аламын?", "ECTS кредиті деген не?"],
    fresh_title: "Бірінші курс навигаторы", fresh_p: "Бірінші семестрдің чек-парағы және басты сұрақтарға ЖИ жауаптары. Әр тармақ үшін — 👣 қадам.",
    checklist: "Бірінші семестр чек-парағы", topics: "Жиі қойылатын сұрақтар", ask: "Сұрау",
    cl: ["ЖОО порталына / LMS-ке кіріп, құпиясөзді ауыстыру", "Сабақ кестесін тауып, телефонға сақтау", "Эдвайзеріңді (кураторыңды) білу",
      "Студенттік билет алу", "Оқу орнынан анықтама алу", "Деканат пен тіркеу кеңсесін табу", "Кітапханаға жазылу",
      "Бағалар мен GPA жүйесін түсіну", "Топ чатына қосылып, топ басшысымен танысу", "Қызығушылығың бойынша студенттік клуб табу"],
    clq: ["ЖОО порталына алғаш рет қалай кіремін?", "Сабақ кестесін қайдан көремін?", "Эдвайзер деген кім және ол не үшін керек?",
      "Студенттік билетті қалай аламын?", "Оқу орнынан анықтаманы қалай аламын?", "Деканат пен тіркеу кеңсесі не істейді?", "ЖОО кітапханасына қалай жазыламын?",
      "Қазақстан ЖОО-ларында бағалар мен GPA қалай есептеледі?", "Бірінші курста топқа қалай тез үйренісуге болады?", "Қандай студенттік клубтар бар және оларға қалай қосыламын?"],
    gen_topics: [["💻", "Портал және кесте", "ЖОО порталына қалай кіремін және кестені қайдан көремін?"], ["🏠", "Жатақхана", "Жатақханадан орын алу үшін не керек?"],
      ["💰", "Стипендия және грант", "Стипендияны кім алады және грантты қалай жоғалтпау керек?"], ["📚", "Сессия, FX және F", "Аралық бақылау, рұқсат, FX және F деген не?"],
      ["⏸️", "Академиялық демалыс", "Академиялық демалысты қалай рәсімдеймін немесе басқа ЖОО-ға ауысамын?"], ["📄", "Анықтамалар", "Оқу орнынан анықтаманы қалай аламын?"],
      ["🪖", "Әскери есеп", "Әскерден кейінге қалдыруды қалай аламын, әскери кафедра деген не?"], ["🧠", "Стресссіз оқу", "Сессияға қалай дайындалу керек және шаршамау керек?"]],
    study_title: "Сессияға ЖИ-жаттықтырушы", study_p: "ЖИ конспектіні тестке айналдырады, күрделі нәрсені қарапайым түсіндіреді және дайындық жоспарын құрады.",
    t_quiz: "🎯 Квиз", t_explain: "💡 Қарапайым түсіндір", t_plan: "📅 Дайындық жоспары",
    quiz_ph: "Тақырыпты жаз (мысалы: «Ньютон заңдары», «Қазақ хандығының тарихы») немесе конспектіңді қой…",
    quiz_n: "Сұрақ саны", make_quiz: "Квиз құру", making: "ЖИ сұрақтар құрастыруда…", next: "Келесі", finish: "Нәтиже",
    quiz_res: "Сенің нәтижең", again: "Жаңа квиз", retry: "Қайта тапсыру", correct_word: "Дұрыс!", wrong_word: "Қате",
    exp_ph: "Қандай тақырыпты түсіндірейін? Мысалы: «Туынды деген не», «Блокчейн қалай жұмыс істейді»…", explain_btn: "Түсіндіру",
    test_me: "🎯 Мені тестпен тексер",
    plan_subj: "Пән", plan_date: "Емтихан күні", plan_hours: "Күніне сағат", plan_topics: "Тақырыптар (міндетті емес)", plan_btn: "Жоспар құру",
    my_plan: "Менің дайындық жоспарым", tips: "Кеңестер",
    gpa_title: "GPA және стипендия", gpa_p: "Пәндер бойынша балдарды енгіз — GPA есептейміз, ал ЖИ стипендияға қауіп бар-жоғын және нені жақсарту керегін айтады.",
    subj: "Пән", credits: "Кредит", score: "Балл (0–100)", add_row: "+ Пән қосу", grant: "Мен грантта оқимын",
    your_gpa: "Сенің GPA", ai_advice: "ЖИ кеңесі", get_advice: "ЖИ кеңесін алу", scale: "Бағалау шкаласы",
    lost_title: "Табылған заттар", lost_p: "Зат таптың ба — суретке түсір, ЖИ оны өзі сипаттайды. Жоғалттың ба — сөзбен сипатта, ЖИ ұқсас заттарды табады.",
    t_all: "📋 Барлық заттар", t_found: "📸 Мен таптым", t_lost: "🔍 Мен жоғалттым", all_unis: "Барлық ЖОО",
    photo_drop: "Суретті таңдау немесе түсіру үшін бас", place: "Қайдан таптың?", place_ph: "Мысалы: 3-қабат, 305-аудитория", submit_found: "Затты тапсыру",
    found_ok: "Зат сақталды! Оны өз ЖОО-ңның деканатына/ӘШБ-ға апар.", lost_ph: "Затты сипатта: не екені, түсі, белгілері, қайда жоғалттың…",
    search: "Іздеу", no_match: "Әзірге ұқсас зат жоқ. Кейінірек қара!", empty_lost: "Әзірге табылған заттар жоқ.", ai_desc: "ЖИ сипаттамасы",
    prof_title: "Профиль және стиль", name: "Атың", save: "Сақтау", avatar: "Аватар", themes: "Безендіру тақырыбы", accent: "Акцент түсі",
    font: "Мәтін өлшемі", lang: "Тіл", badges: "Белгілер", need: "керек", steps_w: "қадам", default_c: "Тақырыптағыдай", reset: "Прогресті тазалау",
    reset_q: "Қадамдарды, белгілерді және баптауларды шынымен тазалайсың ба?",
    about_title: "Qadam жобасы туралы",
    onb_title: "Qadam-ға қош келдің! 👣", onb_p: "Бұл — Қазақстан студенттеріне арналған ЖИ-портал. Бірнеше сұрақ — және бастаймыз.",
    your_name: "Атың кім?", your_uni: "Қайда оқисың?", choose: "ЖОО таңда", go: "Бастадық!",
    unlocked: "Ашылды", new_badge: "Жаңа белгі", err: "Бірдеңе дұрыс болмады",
  },
};
Object.assign(I18N.ru, {
  n_career: "Карьера", n_battle: "Битва вузов", n_care: "Антистресс", n_more: "Ещё",
  upload: "📎 Загрузить лекцию", upload_hint: "PDF, DOCX, PPTX, TXT или фото страницы — до 7 МБ", reading: "Читаю файл…",
  file_ok: "символов прочитано", file_cut: "(взяты первые 15 000)",
  t_photo: "📷 Фото-помощник", t_dict: "🌐 Словарь RU·ҚАЗ·EN",
  photo_p: "Сфотографируй задачу, доску, слайд или страницу конспекта — ИИ разберёт по шагам.", photo_note: "Комментарий (необязательно): что непонятно?",
  photo_btn: "Разобрать", photo_drop2: "Нажми, чтобы сделать или выбрать фото", quiz_this: "🎯 Квиз по этой теме",
  dict_ph: "Термин на любом языке: «производная», «тиімділік», «supply chain»…", dict_btn: "Перевести", related: "Связанные термины",
  career_title: "Карьера с ИИ", career_p: "ИИ поможет составить резюме и подготовиться к собеседованию — то, чего нет в портале вуза.",
  t_resume: "📄 Резюме", t_interview: "🎤 Пробное собеседование",
  r_name: "Имя и фамилия", r_role: "Желаемая должность / стажировка", r_edu: "Образование (вуз, специальность, курс)", r_skills: "Навыки",
  r_exp: "Опыт, проекты, практика", r_ach: "Достижения, олимпиады, сертификаты", r_contacts: "Контакты (email, телефон, Telegram)", r_lang: "Язык резюме",
  r_btn: "Составить резюме", copy: "Копировать", copied: "Скопировано!", print: "Печать / PDF",
  i_role: "Должность или специальность", i_role_ph: "Например: архитектор-стажёр, junior Python-разработчик, бухгалтер", i_level: "Уровень",
  i_levels: ["стажёр", "junior", "middle"], i_start: "Начать собеседование", i_answer_ph: "Твой ответ…", i_send: "Ответить", i_q: "Вопрос",
  i_score: "Оценка ответа", i_final: "Итог собеседования", i_avg: "Средний балл", i_again: "Пройти ещё раз",
  battle_title: "Битва вузов", battle_p: "Шаги всех студентов складываются в очки их вуза. Учись с Qadam — поднимай свой вуз в рейтинге!",
  b_unis: "Рейтинг вузов", b_top: "Топ студентов", b_students: "студ.", b_me: "Ты", b_rank: "Твоё место", b_empty: "Рейтинг только начинается — заработай шаги и стань первым!",
  b_note: "В рейтинге видно твоё имя из профиля и аватар.",
  care_title: "Антистресс", care_p: "Учёба — это не только оценки. Отметь настроение, получи совет от ИИ и сделай минутку дыхания.",
  care_q: "Как ты сегодня?", care_note: "Что беспокоит? (необязательно, мы не сохраняем этот текст)", care_btn: "Получить поддержку",
  moods: ["Очень плохо", "Так себе", "Нормально", "Хорошо", "Отлично"], care_week: "Моё настроение за неделю",
  breath: "Дыхание 4-4-4-4", breath_p: "Квадратное дыхание успокаивает за минуту: вдох 4 с — пауза 4 с — выдох 4 с — пауза 4 с.",
  b_start: "Начать", b_stop: "Стоп", b_in: "Вдох", b_hold: "Пауза", b_out: "Выдох",
  help_title: "Если очень тяжело", help_p: "Позвони на бесплатный телефон доверия **111** (круглосуточно) или **112** при опасности. Ты не один.",
  more_title: "Все разделы",
  n_duel: "Дуэль знаний", t_cards: "🃏 Карточки",
  duel_title: "Дуэль знаний", duel_p: "Пройди квиз и брось вызов другу: он пройдёт те же вопросы, а сайт покажет победителя.",
  duel_make: "⚔️ Вызвать друга на дуэль", duel_link: "Отправь эту ссылку другу:", share: "Поделиться", duel_code: "Код дуэли",
  duel_enter: "Есть код от друга? Введи его:", duel_go: "Принять вызов", duel_new: "Создать свою дуэль: сделай квиз в «Тренере к сессии»",
  duel_from: "вызывает тебя на дуэль!", duel_score: "Его результат", duel_beat: "Сможешь лучше?", duel_start: "⚔️ Принять вызов",
  duel_table: "Таблица дуэли", duel_win: "Победа! Ты лучший в этой дуэли 🏆", duel_lose: "Хорошая попытка! Повтори тему и бросай вызов снова 💪",
  duel_draw: "Ничья! 🤝", duel_q: "вопросов",
  cards_new: "Новая колода", cards_ph: "Тема или текст лекции — ИИ сделает карточки «вопрос / ответ»", cards_n: "Карточек", cards_make: "Сделать карточки",
  cards_my: "Мои колоды", cards_due: "к повторению", cards_review: "Повторить", cards_none: "Пока нет колод — создай первую 👆",
  cards_flip: "Нажми, чтобы перевернуть", cards_knew: "✅ Знал", cards_forgot: "❌ Не знал", cards_done: "Все карточки на сегодня повторены! Следующие — по расписанию.",
  cards_explain: "Интервальное повторение: карточку, которую знаешь, сайт покажет через 1 → 3 → 7 → 14 → 30 дней. Так материал запоминается надолго.",
  cards_left: "осталось", cards_all: "всего", del: "Удалить",
});
Object.assign(I18N.kz, {
  n_career: "Мансап", n_battle: "ЖОО шайқасы", n_care: "Антистресс", n_more: "Тағы",
  upload: "📎 Дәрісті жүктеу", upload_hint: "PDF, DOCX, PPTX, TXT немесе бет суреті — 7 МБ-қа дейін", reading: "Файлды оқып жатырмын…",
  file_ok: "таңба оқылды", file_cut: "(алғашқы 15 000 алынды)",
  t_photo: "📷 Фото-көмекші", t_dict: "🌐 Сөздік RU·ҚАЗ·EN",
  photo_p: "Есепті, тақтаны, слайдты немесе конспект бетін суретке түсір — ЖИ қадам бойынша талдайды.", photo_note: "Түсініктеме (міндетті емес): не түсініксіз?",
  photo_btn: "Талдау", photo_drop2: "Суретке түсіру немесе таңдау үшін бас", quiz_this: "🎯 Осы тақырып бойынша квиз",
  dict_ph: "Кез келген тілдегі термин: «туынды», «производная», «supply chain»…", dict_btn: "Аудару", related: "Байланысты терминдер",
  career_title: "ЖИ-мен мансап", career_p: "ЖИ түйіндеме жазуға және сұхбатқа дайындалуға көмектеседі — ЖОО порталында мұндай жоқ.",
  t_resume: "📄 Түйіндеме", t_interview: "🎤 Сынақ сұхбат",
  r_name: "Аты-жөні", r_role: "Қалаған лауазым / тағылымдама", r_edu: "Білімі (ЖОО, мамандық, курс)", r_skills: "Дағдылар",
  r_exp: "Тәжірибе, жобалар, практика", r_ach: "Жетістіктер, олимпиадалар, сертификаттар", r_contacts: "Байланыс (email, телефон, Telegram)", r_lang: "Түйіндеме тілі",
  r_btn: "Түйіндеме құру", copy: "Көшіру", copied: "Көшірілді!", print: "Басып шығару / PDF",
  i_role: "Лауазым немесе мамандық", i_role_ph: "Мысалы: сәулетші-тағылымдамашы, junior Python-әзірлеуші, бухгалтер", i_level: "Деңгей",
  i_levels: ["тағылымдамашы", "junior", "middle"], i_start: "Сұхбатты бастау", i_answer_ph: "Сенің жауабың…", i_send: "Жауап беру", i_q: "Сұрақ",
  i_score: "Жауап бағасы", i_final: "Сұхбат қорытындысы", i_avg: "Орташа балл", i_again: "Қайта өту",
  battle_title: "ЖОО шайқасы", battle_p: "Барлық студенттердің қадамдары өз ЖОО-сының ұпайына қосылады. Qadam-мен оқы — ЖОО-ңды рейтингте көтер!",
  b_unis: "ЖОО рейтингі", b_top: "Үздік студенттер", b_students: "студ.", b_me: "Сен", b_rank: "Сенің орның", b_empty: "Рейтинг енді басталып жатыр — қадам жинап, бірінші бол!",
  b_note: "Рейтингте профильдегі атың мен аватарың көрінеді.",
  care_title: "Антистресс", care_p: "Оқу — тек баға емес. Көңіл-күйіңді белгіле, ЖИ-ден кеңес ал және бір минут тыныс ал.",
  care_q: "Бүгін қалайсың?", care_note: "Не мазалайды? (міндетті емес, бұл мәтінді сақтамаймыз)", care_btn: "Қолдау алу",
  moods: ["Өте нашар", "Орташа емес", "Қалыпты", "Жақсы", "Керемет"], care_week: "Аптадағы көңіл-күйім",
  breath: "Тыныс 4-4-4-4", breath_p: "Шаршы тыныс бір минутта тыныштандырады: дем алу 4 с — үзіліс 4 с — дем шығару 4 с — үзіліс 4 с.",
  b_start: "Бастау", b_stop: "Тоқтату", b_in: "Дем ал", b_hold: "Үзіліс", b_out: "Дем шығар",
  help_title: "Егер өте қиын болса", help_p: "**111** тегін сенім телефонына қоңырау шал (тәулік бойы) немесе қауіп болса **112**. Сен жалғыз емессің.",
  more_title: "Барлық бөлімдер",
  n_duel: "Білім жекпе-жегі", t_cards: "🃏 Карточкалар",
  duel_title: "Білім жекпе-жегі", duel_p: "Квиз тапсыр да, досыңды шақыр: ол сол сұрақтарға жауап береді, ал сайт жеңімпазды көрсетеді.",
  duel_make: "⚔️ Досыңды жекпе-жекке шақыру", duel_link: "Бұл сілтемені досыңа жібер:", share: "Бөлісу", duel_code: "Жекпе-жек коды",
  duel_enter: "Досыңнан код бар ма? Енгіз:", duel_go: "Шақыруды қабылдау", duel_new: "Өз жекпе-жегіңді құр: «Сессияға дайындық» бөлімінде квиз жаса",
  duel_from: "сені жекпе-жекке шақырады!", duel_score: "Оның нәтижесі", duel_beat: "Одан асып түсе аласың ба?", duel_start: "⚔️ Шақыруды қабылдау",
  duel_table: "Жекпе-жек кестесі", duel_win: "Жеңіс! Бұл жекпе-жекте сен үздіксің 🏆", duel_lose: "Жақсы талпыныс! Тақырыпты қайтала да, қайта шақыр 💪",
  duel_draw: "Тең түсті! 🤝", duel_q: "сұрақ",
  cards_new: "Жаңа колода", cards_ph: "Тақырып немесе дәріс мәтіні — ЖИ «сұрақ / жауап» карточкаларын жасайды", cards_n: "Карточка саны", cards_make: "Карточка жасау",
  cards_my: "Менің колодаларым", cards_due: "қайталауға", cards_review: "Қайталау", cards_none: "Әзірге колода жоқ — біріншісін жаса 👆",
  cards_flip: "Аудару үшін бас", cards_knew: "✅ Білдім", cards_forgot: "❌ Білмедім", cards_done: "Бүгінгі карточкалар қайталанды! Келесілері — кесте бойынша.",
  cards_explain: "Аралықпен қайталау: білетін карточкаңды сайт 1 → 3 → 7 → 14 → 30 күннен кейін көрсетеді. Осылай материал ұзақ есте қалады.",
  cards_left: "қалды", cards_all: "барлығы", del: "Жою",
});
const t = (k) => (I18N[P.lang] && I18N[P.lang][k]) ?? I18N.ru[k] ?? k;
const L = (o) => (typeof o === "object" ? o[P.lang] || o.ru : o);

// ---------- темы, аватары, значки, уровни ----------
const THEMES = [
  { id: "light", name: { ru: "Светлая", kz: "Ашық" }, need: 0, c: ["#f4f5fb", "#4f46e5", "#06b6d4"] },
  { id: "dark", name: { ru: "Тёмная", kz: "Қараңғы" }, need: 0, c: ["#0e1020", "#818cf8", "#22d3ee"] },
  { id: "steppe", name: { ru: "Дала", kz: "Дала" }, need: 30, c: ["#fbf3e4", "#0e9f9a", "#e0a526"] },
  { id: "pastel", name: { ru: "Пастель", kz: "Пастель" }, need: 60, c: ["#fdf2f8", "#d946ef", "#fb7185"] },
  { id: "neon", name: { ru: "Неон", kz: "Неон" }, need: 100, c: ["#07070f", "#ff2bd6", "#00f0ff"] },
  { id: "space", name: { ru: "Космос", kz: "Ғарыш" }, need: 150, c: ["#160d3a", "#a78bfa", "#f472b6"] },
  { id: "almaty", name: { ru: "Алматы ночью", kz: "Түнгі Алматы" }, need: 200, c: ["#0c1530", "#fb923c", "#38bdf8"] },
];
const AVATARS = [["🦊", 0], ["🐱", 0], ["🐼", 0], ["🦉", 0], ["🐺", 0], ["🐧", 0], ["🐯", 0], ["🐸", 0], ["🦄", 50], ["🤖", 100], ["🐉", 200], ["👑", "streak7"]];
const ACCENTS = ["", "#4f46e5", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#ec4899", "#8b5cf6", "#14b8a6"];
const BADGES = [
  { id: "first", em: "👣", n: { ru: "Первый шаг", kz: "Алғашқы қадам" }, d: { ru: "Начал путь в Qadam", kz: "Qadam-да жолды бастады" } },
  { id: "curious", em: "💬", n: { ru: "Любопытный", kz: "Білуге құмар" }, d: { ru: "10 вопросов ИИ", kz: "ЖИ-ге 10 сұрақ" } },
  { id: "perfect", em: "🎯", n: { ru: "Снайпер", kz: "Мерген" }, d: { ru: "Квиз на 100%", kz: "Квиз 100%" } },
  { id: "erudite", em: "🧠", n: { ru: "Эрудит", kz: "Білімпаз" }, d: { ru: "3 верных вопроса дня", kz: "Күн сұрағына 3 дұрыс жауап" } },
  { id: "streak3", em: "🔥", n: { ru: "Огонёк", kz: "Ұшқын" }, d: { ru: "3 дня подряд", kz: "Қатарынан 3 күн" } },
  { id: "streak7", em: "⚡", n: { ru: "Неделя силы", kz: "Күш аптасы" }, d: { ru: "7 дней подряд", kz: "Қатарынан 7 күн" } },
  { id: "helper", em: "🤝", n: { ru: "Добрая душа", kz: "Мейірімді жан" }, d: { ru: "Сдал находку", kz: "Табылған затты тапсырды" } },
  { id: "planner", em: "📅", n: { ru: "Стратег", kz: "Стратег" }, d: { ru: "Составил план к экзамену", kz: "Емтиханға жоспар құрды" } },
  { id: "analyst", em: "📊", n: { ru: "Аналитик", kz: "Талдаушы" }, d: { ru: "Посчитал GPA с ИИ", kz: "ЖИ-мен GPA есептеді" } },
  { id: "settled", em: "🎓", n: { ru: "Освоился", kz: "Үйреністі" }, d: { ru: "Весь чек-лист первокурсника", kz: "Бірінші курс чек-парағы толық" } },
  { id: "polyglot", em: "🗣️", n: { ru: "Полиглот", kz: "Полиглот" }, d: { ru: "Включил казахский язык", kz: "Қазақ тілін қосты" } },
  { id: "stylist", em: "🎨", n: { ru: "Стилист", kz: "Стилист" }, d: { ru: "Сменил тему", kz: "Тақырыпты ауыстырды" } },
  { id: "scholar", em: "📚", n: { ru: "Книжный червь", kz: "Кітапқұмар" }, d: { ru: "Загрузил лекцию", kz: "Дәріс жүктеді" } },
  { id: "pro", em: "💼", n: { ru: "Профи", kz: "Кәсіпқой" }, d: { ru: "Прошёл собеседование", kz: "Сұхбаттан өтті" } },
  { id: "duelist", em: "⚔️", n: { ru: "Дуэлянт", kz: "Жекпе-жекші" }, d: { ru: "Сыграл дуэль знаний", kz: "Білім жекпе-жегіне қатысты" } },
  { id: "memory", em: "🃏", n: { ru: "Суперпамять", kz: "Супер есте сақтау" }, d: { ru: "Повторил 20 карточек", kz: "20 карточка қайталады" } },
  { id: "zen", em: "🌿", n: { ru: "Дзен", kz: "Дзен" }, d: { ru: "Минутка дыхания", kz: "Бір минут тыныс" } },
];
const LEVELS = { ru: ["Абитуриент", "Первокурсник", "Студент", "Знаток", "Отличник", "Магистр", "Профессор", "Легенда"],
  kz: ["Талапкер", "Бірінші курс", "Студент", "Білгір", "Үздік", "Магистр", "Профессор", "Аңыз"] };
const level = () => Math.floor(P.steps / 50) + 1;
const levelName = () => { const a = LEVELS[P.lang] || LEVELS.ru; return a[Math.min(level() - 1, a.length - 1)]; };
const avatarOpen = (need) => need === "streak7" ? P.badges.includes("streak7") : P.steps >= need;

// ---------- утилиты ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const today = () => new Date().toLocaleDateString("sv-SE");
function md(text) {
  const lines = esc(text).replace(/\*\*(.+?)\*\*/gs, "<b>$1</b>").replace(/^#+\s*(.+)$/gm, "<b>$1</b>").split("\n");
  let html = "", inList = false;
  for (const raw of lines) {
    const l = raw.trim();
    const m = l.match(/^(?:[•\*\-])\s+(.*)$/);
    if (m) { if (!inList) { html += "<ul>"; inList = true; } html += `<li>${m[1]}</li>`; continue; }
    if (inList) { html += "</ul>"; inList = false; }
    if (l) html += `<p>${l.replace(/\*/g, "")}</p>`;
  }
  return html + (inList ? "</ul>" : "");
}
async function api(path, data) {
  let opt = {};
  if (data instanceof FormData) { data.append("cid", CID); data.append("uni", P.uni || "other"); opt = { method: "POST", body: data }; }
  else if (data) opt = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ cid: CID, lang: P.lang, uni: P.uni || "other", ...data }) };
  let r, j;
  try { r = await fetch(path, opt); j = await r.json(); } catch { throw new Error(P.lang === "kz" ? "Желі қатесі, қайталап көр" : "Ошибка сети, попробуй ещё раз"); }
  if (!r.ok || j.error) throw new Error(j.error || t("err"));
  return j;
}
function toast(msg) {
  const el = document.createElement("div"); el.className = "toast"; el.textContent = msg;
  $("#toasts").appendChild(el); setTimeout(() => el.remove(), 3300);
}
function confetti() {
  const colors = [getComputedStyle(document.body).getPropertyValue("--accent"), getComputedStyle(document.body).getPropertyValue("--accent2"), "#fbbf24", "#34d399"];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement("i"); c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw"; c.style.background = colors[i % colors.length];
    c.style.animationDelay = Math.random() * 0.4 + "s"; c.style.animationDuration = 1.2 + Math.random() * 1 + "s";
    document.body.appendChild(c); setTimeout(() => c.remove(), 2600);
  }
}
const busy = (btn, on, label) => { btn.disabled = on; if (on) { btn.dataset.l = btn.innerHTML; btn.innerHTML = `<span class="spinner"></span> ${label || ""}`; } else if (btn.dataset.l) btn.innerHTML = btn.dataset.l; };

// ---------- шаги, серия, значки, разблокировки ----------
function touchStreak() {
  const d = today();
  if (P.lastDay === d) return;
  const y = new Date(Date.now() - 864e5).toLocaleDateString("sv-SE");
  P.streak = P.lastDay === y ? P.streak + 1 : 1;
  P.lastDay = d;
  if (P.streak >= 3) giveBadge("streak3");
  if (P.streak >= 7) giveBadge("streak7");
}
function giveBadge(id) {
  if (P.badges.includes(id)) return;
  P.badges.push(id); save();
  const b = BADGES.find((x) => x.id === id);
  setTimeout(() => { toast(`${b.em} ${t("new_badge")}: ${L(b.n)}`); confetti(); }, 600);
}
function award(n, why) {
  const before = P.steps, lvl = level();
  P.steps += n; touchStreak(); giveBadge("first"); save();
  toast(`+${n} 👣 ${why || ""}`);
  THEMES.forEach((th) => { if (th.need > before && th.need <= P.steps) setTimeout(() => { toast(`🎨 ${t("unlocked")}: ${L(th.name)}`); confetti(); }, 1200); });
  AVATARS.forEach(([a, need]) => { if (typeof need === "number" && need > before && need <= P.steps) setTimeout(() => toast(`${a} ${t("unlocked")}!`), 1800); });
  if (level() > lvl) setTimeout(() => { toast(`⭐ ${t("level")} ${level()}: ${levelName()}`); confetti(); }, 900);
  updateTop(true); syncScore();
}

// ---------- оформление ----------
function applyLook() {
  const root = document.documentElement;
  root.dataset.theme = P.theme; root.lang = P.lang === "kz" ? "kk" : "ru";
  root.style.setProperty("--fs", P.fs + "px");
  if (P.accent) { root.style.setProperty("--accent", P.accent); document.body && document.body.style.setProperty("--accent", P.accent); }
  else { root.style.removeProperty("--accent"); document.body && document.body.style.removeProperty("--accent"); }
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $("#lang-btn").textContent = P.lang === "kz" ? "РУС" : "ҚАЗ";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = getComputedStyle(document.body).getPropertyValue("--accent").trim();
}
function updateTop(bump) {
  $("#pill-steps b").textContent = P.steps; $("#pill-streak b").textContent = P.streak;
  $("#avatar-btn").textContent = P.avatar;
  if (bump) { const p = $("#pill-steps"); p.classList.remove("bump"); void p.offsetWidth; p.classList.add("bump"); }
}
const NAV = [["home", "🏠", "n_home"], ["chat", "🤖", "n_chat"], ["freshman", "🎓", "n_fresh"], ["study", "🎯", "n_study"],
  ["duel", "⚔️", "n_duel"], ["gpa", "📊", "n_gpa"], ["career", "💼", "n_career"], ["battle", "🏆", "n_battle"], ["care", "🌿", "n_care"],
  ["lost", "🔎", "n_lost"], ["profile", "🎨", "n_profile"], ["about", "ℹ️", "n_about"]];
const TABS = [["home", "🏠", "n_home"], ["chat", "🤖", "n_chat"], ["study", "🎯", "n_study"], ["battle", "🏆", "n_battle"], ["more", "☰", "n_more"]];
function renderNav(route) {
  $("#nav").innerHTML = NAV.map(([r, i, k]) => `<a href="#/${r}" class="${r === route ? "active" : ""}"><span class="ico">${i}</span>${t(k)}</a>`).join("");
  const inTabs = TABS.some(([r]) => r === route);
  $("#tabbar").innerHTML = TABS.map(([r, i, k]) =>
    `<a href="#/${r}" class="${r === route || (r === "more" && !inTabs) ? "active" : ""}"><span class="ico">${i}</span>${t(k).split(" ")[0]}</a>`).join("");
}
let syncT = null;
function syncScore() {
  clearTimeout(syncT);
  syncT = setTimeout(() => { if (P.onboarded) api("/api/score", { name: P.name, steps: P.steps, avatar: P.avatar }).catch(() => {}); }, 1500);
}
const uniName = (id) => META.universities[id] || "";
const uniOptions = (sel, withAll) => (withAll ? `<option value="all">${t("all_unis")}</option>` : "") +
  Object.entries(META.universities).map(([k, v]) => `<option value="${k}" ${k === sel ? "selected" : ""}>${esc(v)}</option>`).join("");

// ---------- страницы ----------
const PAGES = {};

PAGES.home = (el) => {
  const into = P.steps % 50;
  el.innerHTML = `
  <section class="hero">
    <h1>${t("hi")}, ${esc(P.name || "студент")}! ${P.avatar}</h1>
    <p>${t("hero_p")}</p>
    <div class="row"><a class="btn" href="#/chat">🤖 ${t("ask_ai")}</a><a class="btn ghost" href="#/study">🎯 ${t("start_quiz")}</a></div>
    <div class="level"><div class="row" style="justify-content:space-between"><b>⭐ ${t("level")} ${level()} · ${levelName()}</b><span class="small">${50 - into} 👣 ${t("to_next")}</span></div>
    <div class="bar"><i style="width:${into * 2}%"></i></div></div>
  </section>
  <section style="margin-top:26px"><h2>${t("path_title")}</h2><p class="muted">${t("path_sub")}</p>
    <div class="path">
      <a href="#/freshman"><span class="em">🎓</span><b>${t("p1")}</b><small>${t("p1s")}</small></a>
      <a href="#/chat"><span class="em">🤖</span><b>${t("p2")}</b><small>${t("p2s")}</small></a>
      <a href="#/study"><span class="em">🎯</span><b>${t("p3")}</b><small>${t("p3s")}</small></a>
      <a href="#/gpa"><span class="em">📊</span><b>${t("p4")}</b><small>${t("p4s")}</small></a>
      <a href="#/career"><span class="em">💼</span><b>${t("p5")}</b><small>${t("p5s")}</small></a>
    </div></section>
  <section id="home-pet" style="margin-top:26px"></section>
  <section class="grid g2" style="margin-top:16px">
    <div class="card daily" id="daily"><h2>❓ ${t("daily")}</h2><p class="muted">${t("loading")}</p></div>
    <div class="card"><h2>📈 ${t("live")}</h2><div class="grid g2" id="stats" style="margin-top:12px"></div></div>
  </section>
  <section class="grid g2" style="margin-top:16px">
    <a class="card promo" href="#/live"><span class="em">📱</span><div><h3>${t("lv_title")}</h3><p class="muted small" style="margin:0">${t("lv_p")}</p></div></a>
    <a class="card promo" href="#/sim"><span class="em">🎮</span><div><h3>${t("sm_title")}</h3><p class="muted small" style="margin:0">${t("sm_p")}</p></div></a>
    <a class="card promo" href="#/wall"><span class="em">💌</span><div><h3>${t("wl_title")}</h3><p class="muted small" style="margin:0">${t("wl_p")}</p></div></a>
    <a class="card promo" href="#/battle"><span class="em">🏆</span><div><h3>${t("battle_title")}</h3><p class="muted small" style="margin:0">${t("battle_p")}</p></div></a>
    <a class="card promo" href="#/care"><span class="em">🌿</span><div><h3>${t("care_q")}</h3><p class="muted small" style="margin:0">${t("care_p")}</p></div></a>
  </section>`;
  homePet($("#home-pet"));
  loadDaily($("#daily"));
  api("/api/stats").then((s) => {
    $("#stats").innerHTML = [[s.questions, t("st_q")], [s.users, t("st_u")], [s.useful + "%", t("st_good")], [s.quizzes, t("st_quiz")]]
      .map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join("");
  }).catch(() => {});
};

async function loadDaily(box) {
  try {
    const d = await api("/api/daily?lang=" + P.lang);
    const done = store.get("daily." + d.date + P.lang, null);
    box.innerHTML = `<h2>❓ ${t("daily")}</h2><p class="quiz-q">${esc(d.q)}</p><div class="opts">${d.options.map((o, i) =>
      `<button class="opt" data-i="${i}">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`).join("")}</div><div class="fact"></div>`;
    const show = (pick) => {
      $$(".opt", box).forEach((b, i) => { b.disabled = true; if (i === d.correct) b.classList.add("right"); else if (i === pick) b.classList.add("wrong"); });
      $(".fact", box).innerHTML = `<div class="explain">💡 ${esc(d.fact)}</div><p class="muted small" style="margin-top:8px">${t("daily_done")}</p>`;
    };
    if (done != null) return show(done);
    $$(".opt", box).forEach((b) => b.onclick = () => {
      const pick = +b.dataset.i; store.set("daily." + d.date + P.lang, pick); show(pick);
      if (pick === d.correct) { P.stats.daily++; award(10, t("correct_word")); confetti(); if (P.stats.daily >= 3) giveBadge("erudite"); }
      else award(3, "");
    });
  } catch (e) { box.innerHTML = `<h2>❓ ${t("daily")}</h2><p class="muted">${esc(e.message)}</p>`; }
}

// ----- чат -----
let chatBusy = false;
PAGES.chat = (el, arg) => {
  const key = "chat." + (P.uni || "other");
  const hist = store.get(key, []);
  el.innerHTML = `
  <div class="card chat">
    <div class="chat-head"><span class="brand-mark">AI</span><div><b>Qadam AI</b><div class="small muted">${P.uni === "kazgasa" ? t("s_kazgasa_note") : "Gemini · " + esc(uniName(P.uni) || "")}</div></div>
      <select class="select" id="chat-uni" aria-label="${t("uni")}">${uniOptions(P.uni || "other")}</select>
      <button class="btn ghost sm" id="chat-clear" title="${t("clear")}">🗑</button></div>
    <div class="msgs" id="msgs"></div>
    <div class="suggest" id="suggest">${t("sug").map((s) => `<button class="chip">${esc(s)}</button>`).join("")}</div>
    <form class="composer" id="composer"><textarea class="textarea" id="q" rows="1" placeholder="${t("chat_ph")}"></textarea><button class="btn" aria-label="${t("send")}">➤</button></form>
  </div>`;
  const msgs = $("#msgs");
  const add = (role, text, n) => {
    const m = document.createElement("div"); m.className = "msg " + role;
    m.innerHTML = role === "me" ? esc(text) : `<div class="answer">${md(text)}</div>`;
    if (n) {
      const fb = document.createElement("div"); fb.className = "fb";
      fb.innerHTML = `<button data-g="1">${t("useful")}</button><button data-g="0">${t("useless")}</button>`;
      fb.onclick = (e) => { const g = e.target.dataset.g; if (g == null) return; api("/api/feedback", { n, good: g === "1" }).catch(() => {}); fb.innerHTML = `<span class="small muted">${t("thanks")}</span>`; };
      m.appendChild(fb);
    }
    msgs.appendChild(m); msgs.scrollTop = msgs.scrollHeight; return m;
  };
  add("ai", t("chat_hello"));
  hist.forEach((h) => add(h.r, h.t));
  if (hist.length) $("#suggest").style.display = "none";
  const send = async (text) => {
    text = text.trim(); if (!text || chatBusy) return;
    chatBusy = true; $("#suggest").style.display = "none";
    add("me", text); hist.push({ r: "me", t: text });
    const typing = add("ai", ""); typing.innerHTML = `<span class="typing"><span></span><span></span><span></span></span>`;
    try {
      const r = await api("/api/chat", { q: text });
      typing.remove(); add("ai", r.answer, r.n); hist.push({ r: "ai", t: r.answer });
      store.set(key, hist.slice(-40));
      P.stats.q++; award(2, ""); if (P.stats.q >= 10) giveBadge("curious");
    } catch (e) { typing.innerHTML = `<span class="muted">😕 ${esc(e.message)}</span>`; }
    chatBusy = false;
  };
  $("#composer").onsubmit = (e) => { e.preventDefault(); const q = $("#q"); send(q.value); q.value = ""; };
  $("#q").onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#composer").requestSubmit(); } };
  $("#suggest").onclick = (e) => { if (e.target.matches(".chip")) send(e.target.textContent); };
  $("#chat-uni").onchange = (e) => { P.uni = e.target.value; save(); render(); };
  $("#chat-clear").onclick = () => { store.set(key, []); render(); };
  if (arg) setTimeout(() => send(decodeURIComponent(arg)), 150);
  else $("#q").focus({ preventScroll: true });
};
const askAI = (q) => (location.hash = "#/chat/" + encodeURIComponent(q));

// ----- первокурснику -----
PAGES.freshman = (el) => {
  const cl = t("cl"), clq = t("clq");
  const topics = P.uni === "kazgasa"
    ? Object.values(META.freshman_kazgasa).map((x) => { const [em, ...rest] = x.title.split(" "); return [em, rest.join(" "), x.q]; })
    : t("gen_topics");
  const doneN = cl.filter((_, i) => P.checklist[i]).length;
  el.innerHTML = `
  <div class="page-head"><h1>🎓 ${t("fresh_title")}</h1><p>${t("fresh_p")}</p></div>
  <div class="grid g2">
    <div class="card"><div class="row" style="justify-content:space-between"><h2>✅ ${t("checklist")}</h2><b class="tag">${doneN}/${cl.length}</b></div>
      <div class="bar" style="margin:8px 0 12px"><i style="width:${(doneN / cl.length) * 100}%"></i></div>
      <div id="cl">${cl.map((c, i) => `<label class="check ${P.checklist[i] ? "done" : ""}"><input type="checkbox" data-i="${i}" ${P.checklist[i] ? "checked" : ""}>
        <span>${esc(c)}</span><button type="button" class="btn ghost sm" data-q="${i}" style="margin-left:auto">🤖</button></label>`).join("")}</div></div>
    <div><h2>💬 ${t("topics")}</h2><p class="muted small">${P.uni === "kazgasa" ? t("s_kazgasa_note") : esc(uniName(P.uni))}</p>
      <div class="grid g2">${topics.map(([em, title, q]) => `<button class="topic" data-ask="${esc(q)}"><span class="em">${em}</span><h3>${esc(title)}</h3><span class="small muted">${t("ask")} →</span></button>`).join("")}</div></div>
  </div>`;
  $("#cl").onclick = (e) => {
    const qb = e.target.closest("[data-q]"); if (qb) { e.preventDefault(); return askAI(clq[+qb.dataset.q]); }
  };
  $("#cl").onchange = (e) => {
    const i = e.target.dataset.i; if (i == null) return;
    P.checklist[i] = e.target.checked; save();
    if (e.target.checked) award(3, ""); if (cl.every((_, k) => P.checklist[k])) giveBadge("settled");
    render();
  };
  $$("[data-ask]").forEach((b) => (b.onclick = () => askAI(b.dataset.ask)));
};

// ----- тренер к сессии -----
let studyTab = "quiz", quizSrc = "";
PAGES.study = (el) => {
  el.innerHTML = `
  <div class="page-head"><h1>🎯 ${t("study_title")}</h1><p>${t("study_p")}</p></div>
  <div class="tabs" id="stabs">${["quiz", "cards", "explain", "photo", "plan", "dict"].map((k) => `<button data-t="${k}" class="${studyTab === k ? "on" : ""}">${t("t_" + k)}</button>`).join("")}</div>
  <div id="sbox"></div>`;
  $("#stabs").onclick = (e) => { const k = e.target.dataset.t; if (k) { studyTab = k; render(); } };
  ({ quiz: quizForm, cards: cardsForm, explain: explainForm, photo: photoForm, plan: planForm, dict: dictForm })[studyTab]($("#sbox"));
};
// загрузка лекции: файл -> текст в поле
let lecture = null; // {name, chars, cut}
const uploadHtml = (id) => `<div class="upload-row"><label class="btn ghost sm upload-btn"><input type="file" id="${id}" hidden
  accept=".pdf,.docx,.pptx,.txt,.md,image/*">${t("upload")}</label><span class="small muted" id="${id}-info">${lecture
  ? `📄 <b>${esc(lecture.name)}</b> · ${lecture.chars} ${t("file_ok")} ${lecture.cut ? t("file_cut") : ""}` : t("upload_hint")}</span></div>`;
function bindUpload(id, area) {
  $("#" + id).onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    const info = $("#" + id + "-info"); info.innerHTML = `<span class="spinner"></span> ${t("reading")}`;
    const fd = new FormData(); fd.append("file", f.type.startsWith("image/") ? await shrink(f, 1800) : f, f.type.startsWith("image/") ? "photo.jpg" : f.name);
    try {
      const r = await api("/api/extract", fd);
      lecture = { name: f.name, chars: r.chars, cut: r.cut }; quizSrc = r.text; area.value = r.text;
      info.innerHTML = `📄 <b>${esc(f.name)}</b> · ${r.chars} ${t("file_ok")} ${r.cut ? t("file_cut") : ""}`;
      award(5, "📚"); giveBadge("scholar");
    } catch (err) { info.textContent = "😕 " + err.message; }
    e.target.value = "";
  };
}
function quizForm(box) {
  box.innerHTML = `<div class="card stack">${uploadHtml("qz-file")}<textarea class="textarea" id="qz-src" placeholder="${t("quiz_ph")}">${esc(quizSrc)}</textarea>
    <div class="row"><label class="row small"><span class="muted">${t("quiz_n")}</span><select class="select" id="qz-n" style="width:auto">${[5, 7, 10].map((n) => `<option>${n}</option>`).join("")}</select></label>
    <button class="btn" id="qz-go">✨ ${t("make_quiz")}</button></div></div>`;
  bindUpload("qz-file", $("#qz-src"));
  $("#qz-src").oninput = (e) => (quizSrc = e.target.value);
  $("#qz-go").onclick = async () => {
    const src = $("#qz-src").value.trim(); if (src.length < 3) return $("#qz-src").focus();
    quizSrc = src; const b = $("#qz-go"); busy(b, true, t("making"));
    try { const q = await api("/api/quiz", { text: src, n: +$("#qz-n").value }); runQuiz(box, q); }
    catch (e) { toast("😕 " + e.message); busy(b, false); }
  };
}
function runQuiz(box, quiz, duel) {
  let i = 0, score = 0;
  const step = () => {
    const q = quiz.questions[i];
    box.innerHTML = `<div class="card"><div class="row" style="justify-content:space-between"><span class="tag">${esc(quiz.title || "Квиз")}</span><b class="muted">${i + 1} / ${quiz.questions.length}</b></div>
      <div class="bar" style="margin:10px 0 18px"><i style="width:${(i / quiz.questions.length) * 100}%"></i></div>
      <p class="quiz-q">${esc(q.q)}</p><div class="daily"><div class="opts">${q.options.map((o, k) => `<button class="opt" data-k="${k}">${String.fromCharCode(65 + k)}. ${esc(o)}</button>`).join("")}</div></div>
      <div id="qz-after"></div></div>`;
    $$(".opt", box).forEach((b) => b.onclick = () => {
      const k = +b.dataset.k, ok = k === q.correct; if (ok) score++;
      $$(".opt", box).forEach((x, n) => { x.disabled = true; if (n === q.correct) x.classList.add("right"); else if (n === k) x.classList.add("wrong"); });
      const last = i === quiz.questions.length - 1;
      $("#qz-after").innerHTML = `<div class="explain"><b>${ok ? "✅ " + t("correct_word") : "❌ " + t("wrong_word")}</b> ${esc(q.explain || "")}</div>
        <div class="row" style="margin-top:14px"><button class="btn" id="qz-next">${last ? t("finish") : t("next")} →</button></div>`;
      $("#qz-next").onclick = () => { if (last) result(); else { i++; step(); } };
    });
  };
  const result = () => {
    const n = quiz.questions.length, pct = Math.round((score / n) * 100);
    P.stats.quiz++; award(5 + score * 2, ""); if (pct === 100) { giveBadge("perfect"); confetti(); }
    if (duel) return finishDuel(box, duel, score);
    box.innerHTML = `<div class="card" style="text-align:center"><p class="muted">${t("quiz_res")}</p><div class="result-big">${score} / ${n}</div>
      <p style="font-size:1.3rem">${pct === 100 ? "🏆" : pct >= 70 ? "🔥" : pct >= 40 ? "💪" : "📚"} ${pct}%</p>
      <div class="row" style="justify-content:center"><button class="btn" id="qz-duel">${t("duel_make")}</button></div><div id="qz-share"></div>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn ghost" id="qz-again">${t("again")}</button><button class="btn ghost" id="qz-retry">${t("retry")}</button></div></div>`;
    $("#qz-again").onclick = () => quizForm(box);
    $("#qz-retry").onclick = () => runQuiz(box, quiz);
    $("#qz-duel").onclick = async () => {
      const b = $("#qz-duel"); busy(b, true, "");
      try {
        const r = await api("/api/duel", { quiz, score, name: P.name, avatar: P.avatar });
        b.remove(); $("#qz-share").innerHTML = shareHtml(r.code); bindShare(r.code); giveBadge("duelist");
      } catch (e) { toast("😕 " + e.message); busy(b, false); }
    };
  };
  step();
}
function explainForm(box) {
  box.innerHTML = `<div class="card stack">${uploadHtml("ex-file")}<textarea class="textarea" id="ex-src" placeholder="${t("exp_ph")}">${lecture ? esc(quizSrc) : ""}</textarea>
    <div class="row"><button class="btn" id="ex-go">💡 ${t("explain_btn")}</button></div><div id="ex-out"></div></div>`;
  bindUpload("ex-file", $("#ex-src"));
  $("#ex-go").onclick = async () => {
    const src = $("#ex-src").value.trim(); if (!src) return $("#ex-src").focus();
    const b = $("#ex-go"); busy(b, true, "");
    try {
      const r = await api("/api/explain", { text: src });
      $("#ex-out").innerHTML = `<div class="answer card" style="box-shadow:none;background:var(--card2)">${md(r.answer)}</div>
        <div class="row" style="margin-top:12px"><button class="btn ghost" id="ex-test">${t("test_me")}</button></div>`;
      award(3, "");
      $("#ex-test").onclick = () => { quizSrc = src; studyTab = "quiz"; render(); };
    } catch (e) { toast("😕 " + e.message); }
    busy(b, false);
  };
}
function photoForm(box) {
  box.innerHTML = `<div class="grid g2" style="align-items:start"><div class="card stack"><p class="muted">${t("photo_p")}</p>
    <label class="drop"><input type="file" accept="image/*" id="ph-file" hidden><div id="ph-in">📷<br><b>${t("photo_drop2")}</b></div></label>
    <input class="input" id="ph-note" placeholder="${t("photo_note")}"><button class="btn" id="ph-go" disabled>🔍 ${t("photo_btn")}</button></div>
    <div id="ph-out"></div></div>`;
  let blob = null;
  $("#ph-file").onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    blob = await shrink(f, 1800); $("#ph-in").innerHTML = `<img src="${URL.createObjectURL(blob)}" alt="">`; $("#ph-go").disabled = false;
  };
  $("#ph-go").onclick = async () => {
    const b = $("#ph-go"); busy(b, true, "🤖");
    const fd = new FormData(); fd.append("photo", blob, "photo.jpg"); fd.append("note", $("#ph-note").value); fd.append("lang", P.lang);
    try {
      const r = await api("/api/photo", fd);
      $("#ph-out").innerHTML = `<div class="card"><div class="answer">${md(r.answer)}</div><div class="row" style="margin-top:12px"><button class="btn ghost" id="ph-quiz">${t("quiz_this")}</button></div></div>`;
      $("#ph-quiz").onclick = () => { quizSrc = r.answer; studyTab = "quiz"; render(); };
      award(4, "📷");
    } catch (e) { toast("😕 " + e.message); }
    busy(b, false);
  };
}
function dictForm(box) {
  box.innerHTML = `<div class="card stack"><form class="row" id="d-form" style="flex-wrap:nowrap"><input class="input" id="d-q" placeholder="${t("dict_ph")}"><button class="btn">${t("dict_btn")}</button></form><div id="d-out"></div></div>`;
  const go = async (q) => {
    const out = $("#d-out"); out.innerHTML = `<div class="empty"><span class="spinner"></span></div>`;
    try {
      const d = await api("/api/term", { text: q });
      out.innerHTML = `<div class="grid g3 dict">${[["🇷🇺 Русский", d.ru], ["🇰🇿 Қазақша", d.kz], ["🇬🇧 English", d.en]].map(([l, v]) => `<div class="dict-cell"><span class="small muted">${l}</span><b>${esc(v)}</b></div>`).join("")}</div>
        ${d.field ? `<p style="margin-top:12px"><span class="tag">${esc(d.field)}</span></p>` : ""}
        <p>${esc(P.lang === "kz" ? d.def_kz || d.def_ru : d.def_ru)}</p>${d.example_en ? `<p class="muted"><i>“${esc(d.example_en)}”</i></p>` : ""}
        ${(d.related || []).length ? `<p class="small muted">${t("related")}:</p><div class="row">${d.related.map((x) => `<button class="chip" data-term="${esc(x)}">${esc(x)}</button>`).join("")}</div>` : ""}`;
      $$("[data-term]", out).forEach((c) => (c.onclick = () => { $("#d-q").value = c.dataset.term; go(c.dataset.term); }));
      award(1, "🌐");
    } catch (e) { out.innerHTML = `<p class="muted">😕 ${esc(e.message)}</p>`; }
  };
  $("#d-form").onsubmit = (e) => { e.preventDefault(); const q = $("#d-q").value.trim(); if (q) go(q); };
}
function planForm(box) {
  const saved = store.get("plan", null);
  const d = new Date(Date.now() + 7 * 864e5).toLocaleDateString("sv-SE");
  box.innerHTML = `<div class="grid g2"><div class="card stack">
      <label class="field"><span>${t("plan_subj")}</span><input class="input" id="pl-s" placeholder="Математика"></label>
      <div class="grid g2"><label class="field"><span>${t("plan_date")}</span><input class="input" type="date" id="pl-d" value="${d}" min="${today()}"></label>
      <label class="field"><span>${t("plan_hours")}</span><input class="input" type="number" id="pl-h" value="2" min="1" max="12"></label></div>
      <label class="field"><span>${t("plan_topics")}</span><textarea class="textarea" id="pl-t" style="min-height:80px"></textarea></label>
      <button class="btn" id="pl-go">📅 ${t("plan_btn")}</button></div>
    <div class="card" id="pl-out">${saved ? planHtml(saved) : `<div class="empty">📅<br>${t("my_plan")}</div>`}</div></div>`;
  $("#pl-go").onclick = async () => {
    const subject = $("#pl-s").value.trim(); if (!subject) return $("#pl-s").focus();
    const b = $("#pl-go"); busy(b, true, "");
    try {
      const r = await api("/api/plan", { subject, date: $("#pl-d").value, hours: +$("#pl-h").value, topics: $("#pl-t").value });
      r.subject = subject; store.set("plan", r); $("#pl-out").innerHTML = planHtml(r);
      award(5, ""); giveBadge("planner");
    } catch (e) { toast("😕 " + e.message); }
    busy(b, false);
  };
}
const planHtml = (p) => `<h2>📅 ${t("my_plan")}: ${esc(p.subject || "")}</h2>
  ${(p.days || []).map((d) => `<div class="plan-day"><b>${esc(d.date)}</b><span>${esc(d.task)}</span><span class="muted small">${d.minutes ? d.minutes + " мин" : ""}</span></div>`).join("")}
  ${p.tips && p.tips.length ? `<h3 style="margin-top:16px">💡 ${t("tips")}</h3><ul>${p.tips.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}`;

// ----- GPA -----
const SCALE = [[95, "A", 4], [90, "A-", 3.67], [85, "B+", 3.33], [80, "B", 3], [75, "B-", 2.67], [70, "C+", 2.33], [65, "C", 2], [60, "C-", 1.67], [55, "D+", 1.33], [50, "D", 1], [0, "F", 0]];
const letterOf = (s) => SCALE.find(([min]) => s >= min);
PAGES.gpa = (el) => {
  const rows = store.get("gpa", [{ name: "", credits: 5, score: "" }, { name: "", credits: 5, score: "" }, { name: "", credits: 5, score: "" }]);
  const grant = store.get("gpa.grant", true);
  el.innerHTML = `
  <div class="page-head"><h1>📊 ${t("gpa_title")}</h1><p>${t("gpa_p")}</p></div>
  <div class="grid g2" style="align-items:start">
    <div class="card"><table class="gpa-table"><thead><tr><th>${t("subj")}</th><th>${t("credits")}</th><th>${t("score")}</th><th></th><th></th></tr></thead><tbody id="gr"></tbody></table>
      <div class="row" style="margin-top:12px;justify-content:space-between"><button class="btn ghost sm" id="g-add">${t("add_row")}</button>
      <label class="row small"><input type="checkbox" id="g-grant" ${grant ? "checked" : ""}> ${t("grant")}</label></div></div>
    <div class="stack"><div class="card" style="text-align:center"><p class="muted">${t("your_gpa")}</p><div class="gpa-big" id="g-val">—</div><p class="muted small" id="g-sub"></p>
      <button class="btn" id="g-ai">🤖 ${t("get_advice")}</button></div>
      <div class="card" id="g-out" hidden></div>
      <details class="card"><summary><b>${t("scale")}</b></summary><div class="grid g3 small" style="margin-top:10px">${SCALE.map(([m, l, g], i) => `<span><b class="letter">${l}</b> ${g} · ${m}${i ? "–" + (SCALE[i - 1][0] - 1) : "–100"}</span>`).join("")}</div></details></div>
  </div>`;
  const draw = () => {
    $("#gr").innerHTML = rows.map((r, i) => {
      const L2 = r.score === "" ? null : letterOf(+r.score);
      return `<tr><td><input class="input" data-i="${i}" data-f="name" value="${esc(r.name)}" placeholder="${t("subj")} ${i + 1}"></td>
      <td><input class="input" type="number" min="1" max="30" data-i="${i}" data-f="credits" value="${r.credits}" style="width:70px"></td>
      <td><input class="input" type="number" min="0" max="100" data-i="${i}" data-f="score" value="${r.score}" style="width:84px"></td>
      <td class="letter">${L2 ? L2[1] : ""}</td><td><button class="x" data-del="${i}">✕</button></td></tr>`;
    }).join("");
    calc();
  };
  const calc = () => {
    const ok = rows.filter((r) => r.score !== "" && +r.credits > 0);
    const cr = ok.reduce((s, r) => s + +r.credits, 0);
    const gpa = cr ? ok.reduce((s, r) => s + letterOf(+r.score)[2] * +r.credits, 0) / cr : null;
    $("#g-val").textContent = gpa == null ? "—" : gpa.toFixed(2);
    const low = ok.filter((r) => +r.score < 75).length;
    $("#g-sub").textContent = gpa == null ? "" : (low ? `⚠️ ${low} × C/D/F` : "✅ A/B");
    store.set("gpa", rows); return gpa;
  };
  $("#gr").oninput = (e) => { const { i, f } = e.target.dataset; if (i == null) return; rows[i][f] = e.target.value; if (f === "score") { draw(); const x = $(`[data-i="${i}"][data-f="score"]`); x.focus(); x.setSelectionRange(99, 99); } else calc(); };
  $("#gr").onclick = (e) => { const d = e.target.dataset.del; if (d != null) { rows.splice(+d, 1); draw(); } };
  $("#g-add").onclick = () => { rows.push({ name: "", credits: 5, score: "" }); draw(); };
  $("#g-grant").onchange = (e) => store.set("gpa.grant", e.target.checked);
  $("#g-ai").onclick = async () => {
    const gpa = calc(); if (gpa == null) return toast(t("score") + "?");
    const b = $("#g-ai"); busy(b, true, "");
    try {
      const r = await api("/api/gpa", { gpa: gpa.toFixed(2), grant: $("#g-grant").checked,
        rows: rows.filter((x) => x.score !== "").map((x) => ({ ...x, letter: letterOf(+x.score)[1] })) });
      const out = $("#g-out"); out.hidden = false; out.innerHTML = `<h3>🤖 ${t("ai_advice")}</h3><div class="answer">${md(r.answer)}</div>`;
      award(3, ""); giveBadge("analyst");
    } catch (e) { toast("😕 " + e.message); }
    busy(b, false);
  };
  draw();
};

// ----- находки -----
let lostTab = "all", lostUni = null;
PAGES.lost = (el) => {
  if (lostUni == null) lostUni = P.uni || "all";
  el.innerHTML = `
  <div class="page-head"><h1>🔎 ${t("lost_title")}</h1><p>${t("lost_p")}</p></div>
  <div class="row" style="justify-content:space-between"><div class="tabs" id="ltabs">${["all", "found", "lost"].map((k) => `<button data-t="${k}" class="${lostTab === k ? "on" : ""}">${t("t_" + k)}</button>`).join("")}</div>
    <select class="select" id="l-uni" style="width:auto;max-width:280px;margin-bottom:16px">${uniOptions(lostUni, true)}</select></div>
  <div id="lbox"></div>`;
  $("#ltabs").onclick = (e) => { const k = e.target.dataset.t; if (k) { lostTab = k; render(); } };
  $("#l-uni").onchange = (e) => { lostUni = e.target.value; render(); };
  const box = $("#lbox");
  const cards = (items) => items.length ? `<div class="grid g3">${items.map((i) => `<div class="card lost-card"><img src="${i.photo}" alt="" loading="lazy">
    <div class="in"><div class="row" style="justify-content:space-between"><span class="tag">№${i.id}</span><span class="small muted">${esc(i.date)}</span></div>
    <p style="margin-top:8px">${esc(i.desc)}</p><p class="small muted">📍 ${esc(i.place)}${i.uni ? " · " + esc(uniName(i.uni) || "") : ""}</p></div></div>`).join("")}</div>` : "";
  if (lostTab === "all") {
    box.innerHTML = `<div class="empty"><span class="spinner"></span></div>`;
    api("/api/lost?uni=" + lostUni).then((items) => box.innerHTML = cards(items) || `<div class="card empty">📭 ${t("empty_lost")}</div>`)
      .catch((e) => box.innerHTML = `<div class="card empty">${esc(e.message)}</div>`);
  } else if (lostTab === "found") {
    box.innerHTML = `<div class="grid g2"><div class="card stack">
      <label class="drop" id="drop"><input type="file" accept="image/*" id="l-file" hidden><div id="drop-in">📸<br><b>${t("photo_drop")}</b></div></label>
      <label class="field"><span>${t("place")}</span><input class="input" id="l-place" placeholder="${t("place_ph")}"></label>
      <button class="btn" id="l-send" disabled>✅ ${t("submit_found")}</button></div><div id="l-res"></div></div>`;
    let blob = null;
    $("#l-file").onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      blob = await shrink(f); $("#drop-in").innerHTML = `<img src="${URL.createObjectURL(blob)}" alt="">`; $("#l-send").disabled = false;
    };
    $("#l-send").onclick = async () => {
      const b = $("#l-send"); busy(b, true, "🤖");
      const fd = new FormData(); fd.append("photo", blob, "photo.jpg"); fd.append("place", $("#l-place").value);
      if (lostUni !== "all") fd.set("uni", lostUni);
      try {
        const item = await api("/api/lost", fd);
        $("#l-res").innerHTML = `<div class="card" style="margin-bottom:12px"><b>✅ ${t("found_ok")}</b></div>` + cards([item]);
        P.stats.lost++; award(15, ""); giveBadge("helper"); b.disabled = true; b.innerHTML = "✅";
      } catch (e) { toast("😕 " + e.message); busy(b, false); }
    };
  } else {
    box.innerHTML = `<div class="card stack"><textarea class="textarea" id="l-q" placeholder="${t("lost_ph")}"></textarea>
      <div class="row"><button class="btn" id="l-go">🔍 ${t("search")}</button></div></div><div id="l-found" style="margin-top:16px"></div>`;
    $("#l-go").onclick = async () => {
      const q = $("#l-q").value.trim(); if (!q) return $("#l-q").focus();
      const b = $("#l-go"); busy(b, true, "🤖");
      try { const items = await api("/api/lost/search", { q, uni: lostUni }); $("#l-found").innerHTML = cards(items) || `<div class="card empty">😔 ${t("no_match")}</div>`; award(3, ""); }
      catch (e) { toast("😕 " + e.message); }
      busy(b, false);
    };
  }
};
function shrink(file, max = 1280) {
  return new Promise((res) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = img.width * k; c.height = img.height * k;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); c.toBlob((b) => res(b || file), "image/jpeg", 0.85);
    };
    img.onerror = () => res(file); img.src = URL.createObjectURL(file);
  });
}

// ----- дуэль знаний -----
const duelUrl = (code) => `${location.origin}/#/duel/${code}`;
const shareHtml = (code) => `<div class="share"><p class="small muted">${t("duel_link")}</p><div class="row" style="flex-wrap:nowrap">
  <input class="input" readonly value="${duelUrl(code)}" id="sh-url"><button class="btn sm" id="sh-copy">📋</button>${navigator.share ? `<button class="btn sm" id="sh-share">${t("share")}</button>` : ""}</div>
  <p class="small muted" style="margin-top:8px">${t("duel_code")}: <b class="code">${code}</b> · <a href="#/duel/${code}">${t("duel_table")} →</a></p></div>`;
function bindShare(code) {
  $("#sh-copy").onclick = () => { $("#sh-url").select(); navigator.clipboard.writeText(duelUrl(code)).then(() => toast(t("copied"))).catch(() => document.execCommand("copy")); };
  const sh = $("#sh-share"); if (sh) sh.onclick = () => navigator.share({ title: "Qadam ⚔️", text: `${P.name || ""} ${t("duel_from")} ${t("duel_beat")}`, url: duelUrl(code) }).catch(() => {});
}
const duelTable = (d) => `<h3>🏆 ${t("duel_table")}</h3>${d.players.map((p, i) => `<div class="lb-row ${p.me ? "mine" : ""}">
  <span class="lb-pos">${["🥇", "🥈", "🥉"][i] || i + 1}</span><span style="font-size:1.5rem">${esc(p.avatar)}</span>
  <div style="flex:1;min-width:0"><b>${esc(p.name)}${p.me ? ` (${t("b_me")})` : ""}</b><div class="small muted ell">${esc(p.uni)}</div></div><b>${p.score}/${p.n}</b></div>`).join("")}`;
PAGES.duel = async (el, code) => {
  code = (code || "").toUpperCase();
  if (!/^[0-9A-F]{6}$/.test(code)) {
    el.innerHTML = `<div class="page-head"><h1>⚔️ ${t("duel_title")}</h1><p>${t("duel_p")}</p></div>
      <div class="grid g2"><form class="card stack" id="dl-form"><h3>${t("duel_enter")}</h3><input class="input code-in" id="dl-code" maxlength="6" placeholder="A1B2C3">
        <button class="btn">${t("duel_go")}</button></form>
      <a class="card promo" href="#/study"><span class="em">🎯</span><div><h3>${t("duel_new")}</h3></div></a></div>`;
    $("#dl-form").onsubmit = (e) => { e.preventDefault(); const c = $("#dl-code").value.trim().toUpperCase(); if (c) location.hash = "#/duel/" + c; };
    return;
  }
  el.innerHTML = `<div class="empty"><span class="spinner"></span></div>`;
  let d;
  try { d = await api(`/api/duel/${code}?cid=${CID}`); } catch (e) { el.innerHTML = `<div class="card empty">😕 ${esc(e.message)}<br><br><a class="btn" href="#/duel">⚔️</a></div>`; return; }
  const head = `<div class="page-head"><h1>⚔️ ${t("duel_title")}</h1><p><span class="tag">${esc(d.title || "Квиз")}</span> · ${d.questions.length} ${t("duel_q")}</p></div>`;
  if (d.played) {
    el.innerHTML = head + `<div class="grid g2" style="align-items:start"><div class="card">${duelTable(d)}</div><div class="card">${shareHtml(code)}</div></div>`;
    bindShare(code); return;
  }
  const author = d.players.find((p) => p.name === d.author) || d.players[0];
  el.innerHTML = head + `<div class="card duel-intro"><div class="vs"><span>${esc(author.avatar)}</span><b>VS</b><span>${esc(P.avatar)}</span></div>
    <h2>${esc(d.author)} ${t("duel_from")}</h2><p class="muted">${t("duel_score")}: <b>${author.score}/${author.n}</b>. ${t("duel_beat")}</p>
    <button class="btn" id="dl-start">${t("duel_start")}</button></div><div id="dl-box"></div>`;
  $("#dl-start").onclick = () => { $(".duel-intro").remove(); runQuiz($("#dl-box"), { title: d.title, questions: d.questions }, { code, best: Math.max(...d.players.map((p) => p.score)) }); };
};
async function finishDuel(box, duel, score) {
  box.innerHTML = `<div class="empty"><span class="spinner"></span></div>`;
  try {
    const d = await api(`/api/duel/${duel.code}/result`, { score, name: P.name, avatar: P.avatar });
    const msg = score > duel.best ? t("duel_win") : score === duel.best ? t("duel_draw") : t("duel_lose");
    if (score > duel.best) confetti();
    giveBadge("duelist");
    box.innerHTML = `<div class="grid g2" style="align-items:start"><div class="card" style="text-align:center"><div class="result-big">${score}/${d.questions.length}</div><h2>${msg}</h2></div>
      <div class="card">${duelTable(d)}</div></div><div class="card" style="margin-top:16px">${shareHtml(duel.code)}</div>`;
    bindShare(duel.code);
  } catch (e) { box.innerHTML = `<div class="card empty">😕 ${esc(e.message)}</div>`; }
}

// ----- флешкарты (интервальное повторение) -----
const BOX_DAYS = [0, 1, 3, 7, 14, 30];
const addDays = (n) => new Date(Date.now() + n * 864e5).toLocaleDateString("sv-SE");
const dueCards = (deck) => deck.cards.filter((c) => c.due <= today());
function cardsForm(box) {
  const decks = store.get("decks", []);
  box.innerHTML = `<div class="grid g2" style="align-items:start"><div class="card stack"><h3>➕ ${t("cards_new")}</h3>${uploadHtml("cd-file")}
      <textarea class="textarea" id="cd-src" placeholder="${t("cards_ph")}">${lecture ? esc(quizSrc) : ""}</textarea>
      <div class="row"><label class="row small"><span class="muted">${t("cards_n")}</span><select class="select" id="cd-n" style="width:auto">${[8, 12, 16].map((n) => `<option>${n}</option>`).join("")}</select></label>
      <button class="btn" id="cd-go">🃏 ${t("cards_make")}</button></div><p class="small muted">🧠 ${t("cards_explain")}</p></div>
    <div class="card"><h3>📚 ${t("cards_my")}</h3><div id="cd-list">${decks.length ? decks.map((dk, i) => {
      const due = dueCards(dk).length;
      return `<div class="lb-row"><span style="font-size:1.6rem">🃏</span><div style="flex:1;min-width:0"><b class="ell" style="display:block">${esc(dk.title)}</b>
        <span class="small muted">${dk.cards.length} ${t("cards_all")} · <b style="color:var(--accent)">${due}</b> ${t("cards_due")}</span></div>
        <button class="btn sm" data-rev="${i}" ${due ? "" : "disabled"}>${t("cards_review")}</button><button class="x" data-del="${i}" title="${t("del")}">✕</button></div>`;
    }).join("") : `<div class="empty">${t("cards_none")}</div>`}</div></div></div>`;
  bindUpload("cd-file", $("#cd-src"));
  $("#cd-go").onclick = async () => {
    const src = $("#cd-src").value.trim(); if (src.length < 3) return $("#cd-src").focus();
    const b = $("#cd-go"); busy(b, true, t("making"));
    try {
      const r = await api("/api/cards", { text: src, n: +$("#cd-n").value });
      decks.unshift({ title: r.title || src.slice(0, 40), cards: r.cards.map((c) => ({ ...c, box: 0, due: today() })) });
      store.set("decks", decks.slice(0, 30)); award(5, "🃏"); reviewDeck(box, 0);
    } catch (e) { toast("😕 " + e.message); busy(b, false); }
  };
  $("#cd-list").onclick = (e) => {
    const r = e.target.dataset.rev, d = e.target.dataset.del;
    if (r != null) reviewDeck(box, +r);
    if (d != null && confirm(t("del") + "?")) { decks.splice(+d, 1); store.set("decks", decks); cardsForm(box); }
  };
}
function reviewDeck(box, idx) {
  const decks = store.get("decks", []), deck = decks[idx];
  const queue = dueCards(deck);
  let done = 0;
  const show = () => {
    if (!queue.length) {
      box.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">🎉</div><h2>${t("cards_done")}</h2><button class="btn" id="cd-back">← ${t("cards_my")}</button></div>`;
      $("#cd-back").onclick = () => cardsForm(box); if (done >= 5) confetti(); return;
    }
    const c = queue[0];
    box.innerHTML = `<div class="card"><div class="row" style="justify-content:space-between"><span class="tag">${esc(deck.title)}</span><span class="muted small">${queue.length} ${t("cards_left")}</span></div>
      <div class="flip" id="flip"><div class="flip-in"><div class="face front"><p>${esc(c.f)}</p><small>${t("cards_flip")} 🔄</small></div><div class="face back"><p>${esc(c.b)}</p></div></div></div>
      <div class="row" id="cd-ans" style="justify-content:center;visibility:hidden"><button class="btn ghost" data-k="0">${t("cards_forgot")}</button><button class="btn" data-k="1">${t("cards_knew")}</button></div>
      <p style="text-align:center;margin-top:10px"><button class="btn ghost sm" id="cd-back">← ${t("cards_my")}</button></p></div>`;
    $("#flip").onclick = () => { $("#flip").classList.toggle("on"); $("#cd-ans").style.visibility = "visible"; };
    $("#cd-back").onclick = () => cardsForm(box);
    $("#cd-ans").onclick = (e) => {
      const k = e.target.dataset.k; if (k == null) return;
      queue.shift();
      if (k === "1") { c.box = Math.min(c.box + 1, BOX_DAYS.length - 1); c.due = addDays(BOX_DAYS[c.box]); }
      else { c.box = 0; c.due = today(); queue.push(c); }
      store.set("decks", decks); done++;
      P.stats.cards = (P.stats.cards || 0) + 1; award(1, ""); if (P.stats.cards >= 20) giveBadge("memory");
      show();
    };
  };
  show();
}

// ----- карьера -----
let careerTab = "resume";
PAGES.career = (el) => {
  el.innerHTML = `<div class="page-head"><h1>💼 ${t("career_title")}</h1><p>${t("career_p")}</p></div>
  <div class="tabs" id="ctabs">${["resume", "interview"].map((k) => `<button data-t="${k}" class="${careerTab === k ? "on" : ""}">${t("t_" + k)}</button>`).join("")}</div><div id="cbox"></div>`;
  $("#ctabs").onclick = (e) => { const k = e.target.dataset.t; if (k) { careerTab = k; render(); } };
  (careerTab === "resume" ? resumeForm : interviewForm)($("#cbox"));
};
function resumeForm(box) {
  const R = store.get("resume", { name: P.name, edu: uniName(P.uni) });
  const f = (k, label, area) => `<label class="field"><span>${t(label)}</span>${area
    ? `<textarea class="textarea" data-k="${k}" style="min-height:76px">${esc(R[k] || "")}</textarea>` : `<input class="input" data-k="${k}" value="${esc(R[k] || "")}">`}</label>`;
  box.innerHTML = `<div class="grid g2" style="align-items:start"><div class="card stack" id="r-form">
    ${f("name", "r_name")}${f("role", "r_role")}${f("edu", "r_edu")}${f("skills", "r_skills", 1)}${f("exp", "r_exp", 1)}${f("achievements", "r_ach", 1)}${f("contacts", "r_contacts")}
    <div class="row"><span class="small muted">${t("r_lang")}</span><div class="seg" id="r-lang">${[["ru", "RU"], ["kz", "ҚАЗ"], ["en", "EN"]].map(([v, l]) => `<button type="button" data-v="${v}" class="${(R.rlang || "ru") === v ? "on" : ""}">${l}</button>`).join("")}</div></div>
    <button class="btn" id="r-go">✨ ${t("r_btn")}</button></div><div id="r-out">${R.result ? resumeHtml(R.result) : `<div class="card empty">📄</div>`}</div></div>`;
  const read = () => { $$("[data-k]", box).forEach((x) => (R[x.dataset.k] = x.value.trim())); store.set("resume", R); };
  $("#r-form").oninput = read;
  $("#r-lang").onclick = (e) => { const v = e.target.dataset.v; if (!v) return; R.rlang = v; store.set("resume", R); $$("#r-lang button").forEach((b) => b.classList.toggle("on", b.dataset.v === v)); };
  $("#r-go").onclick = async () => {
    read(); if (!R.name || !R.role) return toast(t("r_name") + " / " + t("r_role"));
    const b = $("#r-go"); busy(b, true, "");
    try {
      const r = await api("/api/resume", { ...R, result: undefined });
      R.result = r.answer; store.set("resume", R); $("#r-out").innerHTML = resumeHtml(r.answer); bindResume(); award(10, "📄");
    } catch (e) { toast("😕 " + e.message); }
    busy(b, false);
  };
  bindResume();
}
const resumeHtml = (txt) => `<div class="card resume" id="resume-doc"><div class="answer">${md(txt)}</div></div>
  <div class="row" style="margin-top:12px"><button class="btn ghost sm" id="r-copy">📋 ${t("copy")}</button><button class="btn ghost sm" id="r-print">🖨 ${t("print")}</button></div>`;
function bindResume() {
  const c = $("#r-copy"); if (!c) return;
  c.onclick = () => { navigator.clipboard.writeText($("#resume-doc").innerText).then(() => toast(t("copied"))).catch(() => {}); };
  $("#r-print").onclick = () => { document.body.classList.add("print-resume"); window.print(); setTimeout(() => document.body.classList.remove("print-resume"), 500); };
}
function interviewForm(box) {
  const S = { role: store.get("iv.role", ""), level: 0, hist: [], total: 5 };
  box.innerHTML = `<div class="card stack" id="iv-setup"><label class="field"><span>${t("i_role")}</span><input class="input" id="iv-role" value="${esc(S.role)}" placeholder="${t("i_role_ph")}"></label>
    <div class="row"><span class="small muted">${t("i_level")}</span><div class="seg" id="iv-level">${t("i_levels").map((l, i) => `<button type="button" data-v="${i}" class="${i === 0 ? "on" : ""}">${l}</button>`).join("")}</div></div>
    <button class="btn" id="iv-go">🎤 ${t("i_start")}</button></div><div id="iv-chat"></div>`;
  $("#iv-level").onclick = (e) => { const v = e.target.dataset.v; if (v == null) return; S.level = +v; $$("#iv-level button").forEach((b) => b.classList.toggle("on", b.dataset.v === v)); };
  const chat = $("#iv-chat");
  const ask = async (btn) => {
    busy(btn, true, "");
    try {
      const r = await api("/api/interview", { role: S.role, level: t("i_levels")[S.level], history: S.hist, total: S.total });
      if (S.hist.length && r.feedback) chat.insertAdjacentHTML("beforeend", `<div class="msg ai iv-fb"><b>${t("i_score")}: ${r.score}/10</b><br>${esc(r.feedback)}</div>`);
      if (r.done) {
        chat.insertAdjacentHTML("beforeend", `<div class="card" style="margin-top:14px;text-align:center"><p class="muted">${t("i_final")}</p><div class="result-big">${r.total ?? "–"}/10</div>
          <p>${esc(r.summary || "")}</p><button class="btn" id="iv-again">${t("i_again")}</button></div>`);
        $("#iv-again").onclick = () => interviewForm(box);
        award(15, "💼"); giveBadge("pro"); if (+r.total >= 8) confetti();
      } else {
        S.hist.push({ q: r.question, a: "" });
        chat.insertAdjacentHTML("beforeend", `<div class="msg ai"><span class="tag">${t("i_q")} ${S.hist.length}/${S.total}</span><p style="margin:6px 0 0">${esc(r.question)}</p></div>
          <form class="composer iv-ans" style="border:0;padding:8px 0"><textarea class="textarea" placeholder="${t("i_answer_ph")}" style="height:90px" required></textarea><button class="btn">${t("i_send")}</button></form>`);
        const form = chat.lastElementChild;
        form.querySelector("textarea").focus();
        form.onsubmit = (e) => {
          e.preventDefault(); const a = form.querySelector("textarea").value.trim(); if (!a) return;
          S.hist[S.hist.length - 1].a = a; form.outerHTML = `<div class="msg me" style="margin-left:auto">${esc(a)}</div>`;
          const wait = document.createElement("button"); wait.className = "btn ghost sm"; chat.appendChild(wait);
          ask(wait).then(() => wait.remove());
        };
      }
      chat.lastElementChild.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch (e) { toast("😕 " + e.message); }
    busy(btn, false);
  };
  $("#iv-go").onclick = () => {
    S.role = $("#iv-role").value.trim(); if (!S.role) return $("#iv-role").focus();
    store.set("iv.role", S.role); $("#iv-setup").hidden = true;
    chat.innerHTML = `<div class="row" style="margin-bottom:10px"><span class="tag">🎤 ${esc(S.role)} · ${t("i_levels")[S.level]}</span></div><div class="iv-list"></div>`;
    chat.classList.add("iv"); ask($("#iv-go"));
  };
}

// ----- битва вузов -----
PAGES.battle = (el) => {
  el.innerHTML = `<div class="page-head"><h1>🏆 ${t("battle_title")}</h1><p>${t("battle_p")}</p></div><div id="bt" class="empty"><span class="spinner"></span></div>`;
  api("/api/leaderboard?cid=" + CID).then((d) => {
    const max = Math.max(1, ...d.unis.map((u) => u.steps));
    const medal = (i) => ["🥇", "🥈", "🥉"][i] || `<span class="muted">${i + 1}</span>`;
    $("#bt").className = "grid g2"; $("#bt").style.alignItems = "start";
    $("#bt").innerHTML = !d.unis.length ? `<div class="card empty">🏁 ${t("b_empty")}</div>` : `
      <div class="card"><h2>🏛 ${t("b_unis")}</h2>${d.unis.map((u, i) => `<div class="lb-row ${u.uni === P.uni ? "mine" : ""}">
        <span class="lb-pos">${medal(i)}</span><div style="flex:1;min-width:0"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><b class="ell">${esc(u.name)}</b><b>${u.steps} 👣</b></div>
        <div class="bar" style="margin-top:6px"><i style="width:${(u.steps / max) * 100}%"></i></div><span class="small muted">${u.students} ${t("b_students")}</span></div></div>`).join("")}</div>
      <div class="card"><h2>⭐ ${t("b_top")}</h2>${d.my_rank ? `<p><span class="tag">${t("b_rank")}: #${d.my_rank} / ${d.total}</span></p>` : ""}
        ${d.top.map((s, i) => `<div class="lb-row ${s.me ? "mine" : ""}"><span class="lb-pos">${medal(i)}</span><span style="font-size:1.5rem">${esc(s.avatar)}</span>
        <div style="flex:1;min-width:0"><b>${esc(s.name)}${s.me ? ` (${t("b_me")})` : ""}</b><div class="small muted ell">${esc(s.uni)}</div></div><b>${s.steps}</b></div>`).join("")}
        <p class="small muted" style="margin-top:10px">${t("b_note")}</p></div>`;
  }).catch((e) => ($("#bt").innerHTML = esc(e.message)));
};

// ----- антистресс -----
let breathTimer = null;
PAGES.care = (el) => {
  const log = store.get("moods", {});
  const days = [...Array(7)].map((_, i) => new Date(Date.now() - (6 - i) * 864e5).toLocaleDateString("sv-SE"));
  const EM = ["😣", "😕", "😐", "🙂", "😄"];
  el.innerHTML = `<div class="page-head"><h1>🌿 ${t("care_title")}</h1><p>${t("care_p")}</p></div>
  <div class="grid g2" style="align-items:start"><div class="stack">
    <div class="card stack"><h2>${t("care_q")}</h2><div class="moods" id="moods">${EM.map((e, i) => `<button class="mood ${log[today()] === i + 1 ? "on" : ""}" data-m="${i + 1}" title="${t("moods")[i]}">${e}<small>${t("moods")[i]}</small></button>`).join("")}</div>
      <textarea class="textarea" id="c-note" placeholder="${t("care_note")}" style="min-height:70px"></textarea><button class="btn" id="c-go">💚 ${t("care_btn")}</button><div id="c-out"></div></div>
    <div class="card"><h3>📅 ${t("care_week")}</h3><div class="week">${days.map((d) => `<div><span>${log[d] ? EM[log[d] - 1] : "·"}</span><small>${d.slice(8)}.${d.slice(5, 7)}</small></div>`).join("")}</div></div></div>
  <div class="stack"><div class="card" style="text-align:center"><h2>🫁 ${t("breath")}</h2><p class="muted small">${t("breath_p")}</p>
      <div class="breath-wrap"><div class="breath" id="br"><span id="br-t">4-4-4-4</span></div></div><button class="btn" id="br-go">${t("b_start")}</button></div>
    <div class="card help"><h3>📞 ${t("help_title")}</h3><div class="answer">${md(t("help_p"))}</div></div></div></div>`;
  let mood = log[today()] || 0;
  $("#moods").onclick = (e) => { const b = e.target.closest("[data-m]"); if (!b) return; mood = +b.dataset.m; $$(".mood").forEach((x) => x.classList.toggle("on", x === b)); };
  $("#c-go").onclick = async () => {
    if (!mood) return toast(t("care_q"));
    const b = $("#c-go"); busy(b, true, "");
    try {
      const r = await api("/api/care", { mood, note: $("#c-note").value });
      $("#c-out").innerHTML = `<div class="explain answer">${md(r.answer)}</div>`;
      const first = !log[today()]; log[today()] = mood; store.set("moods", log); if (first) award(3, "🌿");
    } catch (e) { toast("😕 " + e.message); }
    busy(b, false);
  };
  $("#br-go").onclick = () => {
    const br = $("#br"), tx = $("#br-t"), btn = $("#br-go");
    if (breathTimer) { clearInterval(breathTimer); breathTimer = null; br.className = "breath"; tx.textContent = "4-4-4-4"; btn.textContent = t("b_start"); return; }
    const phases = [["in", t("b_in")], ["hold", t("b_hold")], ["out", t("b_out")], ["hold2", t("b_hold")]];
    let k = 0, sec = 0; btn.textContent = t("b_stop");
    const tick = () => {
      const [cls, label] = phases[Math.floor(k / 4) % 4]; br.className = "breath " + cls; tx.textContent = `${label} ${4 - (k % 4)}`;
      k++; sec++;
      if (sec > 64) { clearInterval(breathTimer); breathTimer = null; br.className = "breath"; tx.textContent = "✨"; btn.textContent = t("b_start"); award(3, "🫁"); giveBadge("zen"); }
    };
    tick(); breathTimer = setInterval(tick, 1000);
  };
};

// ----- все разделы (мобильное меню) -----
PAGES.more = (el) => {
  el.innerHTML = `<div class="page-head"><h1>☰ ${t("more_title")}</h1></div><div class="grid g2">${NAV.map(([r, i, k]) =>
    `<a class="topic" href="#/${r}" style="text-decoration:none;color:var(--text)"><span class="em">${i}</span><h3 style="margin:6px 0 0">${t(k)}</h3></a>`).join("")}</div>`;
};

// ----- профиль -----
PAGES.profile = (el) => {
  el.innerHTML = `
  <div class="page-head"><h1>🎨 ${t("prof_title")}</h1></div>
  <div class="grid g2" style="align-items:start">
    <div class="card stack">
      <div class="row"><span style="font-size:3rem">${P.avatar}</span><div><h2 style="margin:0">${esc(P.name || "—")}</h2>
        <span class="muted">⭐ ${t("level")} ${level()} · ${levelName()} · 👣 ${P.steps} · 🔥 ${P.streak}</span></div></div>
      <label class="field"><span>${t("name")}</span><input class="input" id="pf-name" value="${esc(P.name)}" maxlength="30"></label>
      <label class="field"><span>${t("uni")}</span><select class="select" id="pf-uni">${uniOptions(P.uni || "other")}</select></label>
      <div><b class="small">${t("lang")}</b><br><div class="seg" id="pf-lang" style="margin-top:6px"><button data-v="ru" class="${P.lang === "ru" ? "on" : ""}">Русский</button><button data-v="kz" class="${P.lang === "kz" ? "on" : ""}">Қазақша</button></div></div>
      <div><b class="small">${t("font")}</b><br><div class="seg" id="pf-fs" style="margin-top:6px">${[[15, "A-"], [16, "A"], [18, "A+"]].map(([v, l]) => `<button data-v="${v}" class="${P.fs === v ? "on" : ""}">${l}</button>`).join("")}</div></div>
    </div>
    <div class="card"><h3>${t("avatar")}</h3><div class="avatars" id="pf-av">${AVATARS.map(([a, need]) => {
      const open = avatarOpen(need);
      return `<button class="av ${P.avatar === a ? "on" : ""} ${open ? "" : "locked"}" data-a="${a}" title="${open ? "" : need === "streak7" ? "🔥 7" : need + " 👣"}">${a}</button>`;
    }).join("")}</div>
      <h3 style="margin-top:18px">${t("accent")}</h3><div class="swatches" id="pf-acc">${ACCENTS.map((c) => `<button class="swatch ${P.accent === c ? "on" : ""}" data-c="${c}" title="${c ? c : t("default_c")}" style="background:${c || "conic-gradient(var(--accent) 0 50%, var(--accent2) 0)"}"></button>`).join("")}</div></div>
  </div>
  <h2 style="margin-top:26px">${t("themes")}</h2>
  <div class="themes" id="pf-th">${THEMES.map((th) => {
    const open = P.steps >= th.need;
    return `<button class="theme-card ${P.theme === th.id ? "on" : ""} ${open ? "" : "locked"}" data-t="${th.id}">
      <div class="sw" style="background:${th.c[0]}"><i style="background:${th.c[1]}"></i><i style="background:${th.c[2]}"></i></div>
      <div class="nm">${L(th.name)}</div>${open ? "" : `<span class="lock">🔒 ${th.need} 👣</span>`}</button>`;
  }).join("")}</div>
  <h2 style="margin-top:26px">${t("badges")} · ${P.badges.length}/${BADGES.length}</h2>
  <div class="badges">${BADGES.map((b) => `<div class="badge ${P.badges.includes(b.id) ? "" : "off"}"><span class="em">${b.em}</span><b>${L(b.n)}</b><small>${L(b.d)}</small></div>`).join("")}</div>
  <p style="margin-top:26px"><button class="btn ghost sm" id="pf-reset">↺ ${t("reset")}</button></p>`;
  $("#pf-name").onchange = (e) => { P.name = e.target.value.trim(); save(); syncScore(); };
  $("#pf-uni").onchange = (e) => { P.uni = e.target.value; save(); syncScore(); };
  $("#pf-lang").onclick = (e) => { const v = e.target.dataset.v; if (v) setLang(v); };
  $("#pf-fs").onclick = (e) => { const v = e.target.dataset.v; if (v) { P.fs = +v; save(); applyLook(); render(); } };
  $("#pf-av").onclick = (e) => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    if (b.classList.contains("locked")) return toast(`🔒 ${t("need")} ${b.title}`);
    P.avatar = b.dataset.a; save(); updateTop(); syncScore(); render();
  };
  $("#pf-acc").onclick = (e) => { const c = e.target.dataset.c; if (c == null) return; P.accent = c; save(); applyLook(); render(); };
  $("#pf-th").onclick = (e) => {
    const b = e.target.closest("[data-t]"); if (!b) return;
    const th = THEMES.find((x) => x.id === b.dataset.t);
    if (P.steps < th.need) return toast(`🔒 ${t("need")} ${th.need} ${t("steps_w")} (👣 ${P.steps})`);
    P.theme = th.id; save(); applyLook(); giveBadge("stylist"); render();
  };
  $("#pf-reset").onclick = () => { if (confirm(t("reset_q"))) { const { name, uni, lang } = P; P = Object.assign({}, DEFAULT, { name, uni, lang, onboarded: true, badges: [], checklist: {}, stats: { ...DEFAULT.stats } }); save(); applyLook(); updateTop(); render(); } };
};

// ----- о проекте -----
PAGES.about = (el) => {
  const kz = P.lang === "kz";
  const rows = kz ? [
    ["Не үшін керек", "Бағалар, кесте, бұйрықтар — деректерді сақтайды", "Оқуға, сессияға, мансапқа көмектеседі"],
    ["Кімге арналған", "Тек бір ЖОО студенттеріне", "Қазақстанның барлық ЖОО студенттеріне"],
    ["ЖИ", "Жоқ", "Чат, квиз, түсіндіру, фото-көмекші, сұхбат"],
    ["Дәрістер", "Файлды сақтау ғана", "Дәрістен ЖИ квиз бен қысқа түсіндірме жасайды"],
    ["Мансап", "Жоқ", "ЖИ-түйіндеме және сынақ сұхбат"],
    ["Мотивация", "Жоқ", "Қадамдар, деңгейлер, белгілер, ЖОО шайқасы"],
    ["Көңіл-күй", "Жоқ", "Антистресс: көңіл-күй, ЖИ-кеңес, тыныс жаттығуы"],
    ["Бірге ойнау", "Жоқ", "QR-код арқылы тірі викторина, сессия симуляторы, барыс"],
    ["Қолдау", "Жоқ", "Жылы сөздердің анонимді қабырғасы, ЖИ тексереді"],
    ["Тіл", "Көбіне бір тіл", "Қазақша / орысша + RU·ҚАЗ·EN сөздік"],
    ["Безендіру", "Бірдей", "7 тақырып, аватарлар, түстер — өзіңе ыңғайла"],
  ] : [
    ["Зачем", "Оценки, расписание, приказы — хранит данные", "Помогает учиться, сдать сессию и построить карьеру"],
    ["Для кого", "Студенты одного вуза", "Студенты всех вузов Казахстана"],
    ["ИИ", "Нет", "Чат, квизы, объяснения, фото-помощник, собеседование"],
    ["Лекции", "Только хранение файлов", "Из лекции ИИ делает квиз и простое объяснение"],
    ["Карьера", "Нет", "ИИ-резюме и пробное собеседование"],
    ["Мотивация", "Нет", "Шаги, уровни, значки, битва вузов"],
    ["Самочувствие", "Нет", "Антистресс: настроение, совет ИИ, дыхание"],
    ["Общение и игры", "Нет", "Живая викторина по QR-коду, симулятор сессии, питомец-барс"],
    ["Поддержка", "Нет", "Анонимная стена добрых слов с проверкой ИИ"],
    ["Язык", "Обычно один язык", "Қазақша / русский + словарь RU·ҚАЗ·EN"],
    ["Оформление", "Одинаковое для всех", "7 тем, аватары, цвета — настрой под себя"],
  ];
  el.innerHTML = `
  <div class="page-head"><h1>ℹ️ ${t("about_title")}</h1>
  <p>${kz ? "Qadam («қадам») — Қазақстан студенттеріне арналған ЖИ-портал. Жалпы идея: ЖИ студенттің әр қадамында қасында — түскеннен бастап сессия мен мансапқа дейін."
    : "Qadam («шаг») — учебный ИИ-портал для студентов Казахстана. Общая идея: ИИ рядом на каждом шаге студента — от поступления до сессии и карьеры."}</p></div>
  <div class="card" style="margin-bottom:16px"><h2>⚖️ ${kz ? "Qadam ЖОО порталынан немен ерекшеленеді" : "Чем Qadam отличается от портала вуза"}</h2>
    <p class="muted">${kz ? "ЖОО порталы — журнал, ол деректерді сақтайды. Qadam — жеке ЖИ-көмекші, ол оқуға көмектеседі. Олар бірін-бірі алмастырмайды, толықтырады."
      : "Портал вуза — это журнал: он хранит данные. Qadam — личный ИИ-помощник: он помогает учиться. Они не заменяют, а дополняют друг друга."}</p>
    <div class="table-wrap"><table class="cmp"><thead><tr><th></th><th>${kz ? "ЖОО порталы" : "Портал вуза"}</th><th>Qadam</th></tr></thead>
    <tbody>${rows.map(([a, b, c]) => `<tr><td><b>${a}</b></td><td class="muted">${b}</td><td>✅ ${c}</td></tr>`).join("")}</tbody></table></div></div>
  <div class="grid g2">
    <div class="card"><h2>🧩 ${kz ? "ЖИ функциялары" : "Функции ИИ"}</h2>
      <ul>${(kz ? ["Qadam AI — ЖОО бойынша сұрақтарға жауап (ҚазБСҚА — пилот)", "Дәрісті жүктеу (PDF, DOCX, PPTX, фото) → квиз және қарапайым түсіндірме", "Фото-көмекші — есепті қадам бойынша талдау",
        "Дайындық жоспары — емтиханға дейін күн бойынша", "GPA кеңесшісі — стипендияға қауіпті талдау", "ЖИ-түйіндеме және сынақ сұхбат", "Антистресс — көңіл-күйге қарай кеңес",
        "RU·ҚАЗ·EN терминдер сөздігі", "Табылған заттар — фото бойынша сипаттама және іздеу", "Күн сұрағы — күн сайын жаңа"]
        : ["Qadam AI — ответы по вузу (КазГАСА — пилот с подробной базой)", "Загрузка лекции (PDF, DOCX, PPTX, фото) → квиз и простое объяснение", "Фото-помощник — разбор задачи по шагам",
          "План подготовки — по дням до экзамена", "Советник GPA — риск для стипендии", "ИИ-резюме и пробное собеседование", "Антистресс — совет по настроению",
          "Словарь терминов RU·ҚАЗ·EN", "Находки — описание по фото и умный поиск", "Вопрос дня — каждый день новый"]).map((x) => `<li>${x}</li>`).join("")}</ul></div>
    <div class="card"><h2>⚙️ ${kz ? "Қалай жұмыс істейді" : "Как это работает"}</h2>
      <ul>${(kz ? ["Студент сайтқа немесе Telegram-ботқа жазады", "Сервер сұрақты білім базасымен бірге Google Gemini ЖИ-ге жібереді", "ЖИ база мен жалпы ережелер бойынша жауап береді, ойдан шығармайды",
        "Жауапты 👍/👎 бағалауға болады — бұл сапаны жақсартады", "Прогресс браузерде сақталады — тіркелу қажет емес; рейтингке тек есім мен қадамдар жіберіледі"]
        : ["Студент пишет на сайте или в Telegram-боте", "Сервер отправляет вопрос вместе с базой знаний в ИИ Google Gemini", "ИИ отвечает по базе и общим правилам, не выдумывает",
          "Ответ можно оценить 👍/👎 — это помогает улучшать качество", "Прогресс хранится в браузере — регистрация не нужна; в рейтинг уходят только имя и шаги"]).map((x) => `<li>${x}</li>`).join("")}</ul></div>
    <div class="card"><h2>👥 ${kz ? "QadamAI командасы" : "Команда QadamAI"}</h2><p class="muted small">ҚазБСҚА · АЖиОЗ 25-11</p>
      <ul><li><b>Турсынжанова Ақнұр</b> — ${kz ? "жоба жетекшісі" : "руководитель проекта"}</li><li><b>Түркменбай Дана</b> — ${kz ? "прототип әзірлеушісі" : "разработка прототипа"}</li>
      <li><b>Жанет Амина</b> — ${kz ? "ЖИ-инженер" : "ИИ-инженер"}</li><li><b>Өміржан Кәусар</b> — ${kz ? "дизайнер, презентация" : "дизайн и презентация"}</li></ul></div>
    <div class="card"><h2>🛠 ${kz ? "Технологиялар" : "Технологии"}</h2>
      <p>Python · aiohttp · aiogram (Telegram) · Google Gemini (LLM + Vision) · pypdf · HTML/CSS/JS</p>
      <p class="muted small">${kz ? "Прототип: ҚазБСҚА бойынша — толық база, басқа ЖОО бойынша — ҚР жалпы ережелері. Маңызды шешімдер алдында ақпаратты өз ЖОО-ңнан нақтыла."
        : "Прототип: по КазГАСА — подробная база, по другим вузам — общие правила РК. Перед важными решениями уточняй информацию в своём вузе."}</p>
      <a class="btn" href="https://t.me/QadamCampusKazGASA_bot" target="_blank" rel="noopener">✈️ ${t("tg")}</a></div>
  </div>`;
};

// ---------- онбординг ----------
function onboarding() {
  const m = $("#modal"); m.hidden = false;
  m.innerHTML = `<form class="card modal stack" id="onb"><h2>${t("onb_title")}</h2><p class="muted">${t("onb_p")}</p>
    <label class="field"><span>${t("your_name")}</span><input class="input" id="o-name" value="${esc(P.name)}" required maxlength="30" autocomplete="given-name"></label>
    <label class="field"><span>${t("your_uni")}</span><select class="select" id="o-uni" required><option value="">${t("choose")}</option>${uniOptions("")}</select></label>
    <div class="seg" id="o-lang"><button type="button" data-v="ru" class="${P.lang === "ru" ? "on" : ""}">Русский</button><button type="button" data-v="kz" class="${P.lang === "kz" ? "on" : ""}">Қазақша</button></div>
    <button class="btn" style="width:100%">${t("go")} 👣</button></form>`;
  $("#o-lang").onclick = (e) => { const v = e.target.dataset.v; if (v) { P.lang = v; applyLook(); onboarding(); } };
  $("#onb").onsubmit = (e) => {
    e.preventDefault(); P.name = $("#o-name").value.trim(); P.uni = $("#o-uni").value; P.onboarded = true; save();
    m.hidden = true; m.innerHTML = ""; award(5, ""); if (P.lang === "kz") giveBadge("polyglot"); render();
  };
}
function setLang(v) { P.lang = v; save(); if (v === "kz") giveBadge("polyglot"); applyLook(); render(); }

// ---------- роутер ----------
function render() {
  const [route, ...rest] = (location.hash.replace(/^#\/?/, "") || "home").split("/");
  const page = PAGES[route] ? route : "home";
  if (breathTimer) { clearInterval(breathTimer); breathTimer = null; }
  renderNav(page); updateTop();
  const el = $("#app"); el.innerHTML = "";
  PAGES[page](el, rest.join("/"));
  if (route === "chat" && rest.length) history.replaceState(null, "", "#/chat");
}
window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
$("#lang-btn").onclick = () => setLang(P.lang === "kz" ? "ru" : "kz");

// ждём fun.js: он добавляет викторину, симулятор, стену и барса
document.addEventListener("DOMContentLoaded", async function init() {
  applyLook();
  try { META = await api("/api/meta"); } catch {}
  render();
  if (!P.onboarded) { if (!isLiveJoin()) onboarding(); } else syncScore();
});
