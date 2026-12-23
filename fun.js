/* Qadam — живые разделы: викторина с QR-кодом, симулятор «Доживи до сессии», стена поддержки, питомец-барс. */
"use strict";

Object.assign(I18N.ru, {
  n_live: "Живая викторина", n_sim: "Доживи до сессии", n_wall: "Стена поддержки", n_pet: "Мой барс",
  // викторина
  lv_title: "Живая викторина", lv_p: "Покажи QR-код на экране, и вся аудитория играет с телефонов.", lv_have: "Есть код игры?", lv_enter: "Войти в игру",
  lv_new: "Создать игру", lv_topic: "Тема вопросов", lv_own: "Своя тема", lv_own_ph: "Например: «Сопромат» или «История архитектуры»", lv_n: "Вопросов", lv_sec: "Секунд на ответ",
  lv_create: "Показать QR-код", lv_scan: "Наведи камеру телефона", lv_or: "или введи код на сайте", lv_wait: "Ждём игроков…", lv_players: "Игроки", lv_start: "Начать игру",
  lv_name: "Как тебя зовут?", lv_join: "Играть", lv_in: "Ты в игре!", lv_look: "Смотри на экран. Ведущий скоро начнёт.", lv_q: "Вопрос", lv_answered: "Ответили", lv_show: "Показать ответ",
  lv_next: "Следующий вопрос", lv_fin: "Показать победителей", lv_sent: "Ответ принят", lv_hold: "Ждём остальных…", lv_right: "Верно!", lv_wrong: "Мимо", lv_late: "Время вышло",
  lv_place: "место", lv_pts: "очков", lv_top: "Лидеры", lv_win: "Победители", lv_again: "Новая игра", lv_open: "Открыть Qadam", lv_lost: "Нет связи, переподключаюсь…", lv_kick: "Убрать из игры",
  lv_you: "Верных ответов", lv_nobody: "Никто не вошёл. Можно начать и так, но лучше подождать игроков.", lv_exit: "Выйти", lv_full: "На весь экран",
  // симулятор
  sm_title: "Доживи до сессии", sm_p: "10 недель семестра. Деньги, силы, знания и настроение зависят от тебя.", sm_start: "Начать семестр", sm_week: "Неделя", sm_of: "из",
  sm_money: "Деньги", sm_energy: "Силы", sm_know: "Знания", sm_mood: "Настроение", sm_next: "Дальше", sm_ends: "Открытые концовки", sm_again: "Сыграть ещё раз", sm_exam: "Итог за сессию",
  sm_rule: "Каждую неделю случается что-то одно. Выбери, как поступить. Если силы, деньги или настроение упадут до нуля, семестр закончится раньше.", sm_care: "Как не выгореть по-настоящему", sm_train: "Подготовиться к настоящей сессии",
  // стена
  wl_title: "Стена поддержки", wl_p: "Анонимные добрые слова от студентов студентам.", wl_ph: "Напиши что-то тёплое тому, кто завтра сдаёт экзамен…", wl_send: "Оставить на стене",
  wl_anon: "Имя нигде не показывается. ИИ проверяет текст перед публикацией.", wl_rand: "Мне нужно доброе слово", wl_team: "команда Qadam", wl_ok: "Твои слова уже на стене", wl_rep: "Пожаловаться",
  wl_rep_ok: "Спасибо, мы скроем сообщение, если пожалуются ещё", wl_crisis_t: "Похоже, тебе сейчас тяжело", wl_crisis: "Мы не опубликовали это сообщение: сейчас важнее живой человек рядом. Поговори с тем, кому доверяешь, и позвони: **111** — бесплатный телефон доверия, круглосуточно. Если есть опасность, звони **112**.",
  wl_link: "Стена поддержки: прочитай или оставь доброе слово", wl_close: "Спасибо, стало теплее",
  // барс
  pt_title: "Мой барс", pt_p: "Он растёт, когда ты учишься. За каждое действие на сайте барс получает угощение.", pt_feed: "Покормить", pt_pat: "Погладить", pt_food: "Угощений", pt_sat: "Сытость", pt_grow: "До следующего возраста",
  pt_max: "Барс уже вырос!", pt_none: "Угощения закончились. Пройди квиз или ответь на вопрос дня.", pt_full: "Барс наелся! Загляни позже.", pt_name: "Имя барса", pt_open: "Поиграть с барсом", pt_grew: "Барс вырос! Теперь он",
  pt_ages: ["Котёнок", "Подросток", "Взрослый барс", "Хозяин гор"],
  pt_say: { happy: ["Мур! Давай что-нибудь выучим?", "С тобой любая сессия не страшна.", "Ты сегодня молодец!", "Я горжусь тобой."], hungry: ["Я проголодался… Есть угощение?", "Один квиз, и мне перепадёт обед!"],
    miss: ["Ты вернулся! Я скучал.", "Тебя давно не было. Начнём с маленького шага?"], sleep: ["Поздно уже… Сон тоже подготовка.", "Хр-р… Ложись и ты, завтра продолжим."], pat: ["Мур-мур-мур…", "Ещё за ушком!", "Мррр 💛"], feed: ["Ням! Спасибо!", "Вкусно! Расту!", "Рахмет!"] },
});
Object.assign(I18N.kz, {
  n_live: "Тірі викторина", n_sim: "Сессияға дейін", n_wall: "Қолдау қабырғасы", n_pet: "Менің барысым",
  lv_title: "Тірі викторина", lv_p: "QR-кодты экранға шығар, бүкіл аудитория телефоннан ойнайды.", lv_have: "Ойын коды бар ма?", lv_enter: "Ойынға кіру",
  lv_new: "Ойын құру", lv_topic: "Сұрақтар тақырыбы", lv_own: "Өз тақырыбым", lv_own_ph: "Мысалы: «Материалдар кедергісі» немесе «Сәулет тарихы»", lv_n: "Сұрақ саны", lv_sec: "Жауапқа секунд",
  lv_create: "QR-кодты көрсету", lv_scan: "Телефон камерасын бағытта", lv_or: "немесе кодты сайтқа енгіз:", lv_wait: "Ойыншыларды күтеміз…", lv_players: "Ойыншылар", lv_start: "Ойынды бастау",
  lv_name: "Атың кім?", lv_join: "Ойнау", lv_in: "Сен ойындасың!", lv_look: "Экранға қара. Жүргізуші жақында бастайды.", lv_q: "Сұрақ", lv_answered: "Жауап берді", lv_show: "Жауабын көрсету",
  lv_next: "Келесі сұрақ", lv_fin: "Жеңімпаздарды көрсету", lv_sent: "Жауап қабылданды", lv_hold: "Қалғандарын күтеміз…", lv_right: "Дұрыс!", lv_wrong: "Қате", lv_late: "Уақыт бітті",
  lv_place: "орын", lv_pts: "ұпай", lv_top: "Көшбасшылар", lv_win: "Жеңімпаздар", lv_again: "Жаңа ойын", lv_open: "Qadam-ды ашу", lv_lost: "Байланыс жоқ, қайта қосылудамын…", lv_kick: "Ойыннан шығару",
  lv_you: "Дұрыс жауап", lv_nobody: "Әзірге ешкім кірген жоқ. Бастауға болады, бірақ ойыншыларды күткен дұрыс.", lv_exit: "Шығу", lv_full: "Толық экран",
  sm_title: "Сессияға дейін шыда", sm_p: "Семестрдің 10 аптасы. Ақша, күш, білім мен көңіл күй өзіңе байланысты.", sm_start: "Семестрді бастау", sm_week: "Апта", sm_of: "/",
  sm_money: "Ақша", sm_energy: "Күш", sm_know: "Білім", sm_mood: "Көңіл күй", sm_next: "Әрі қарай", sm_ends: "Ашылған аяқталулар", sm_again: "Қайта ойнау", sm_exam: "Сессия қорытындысы",
  sm_rule: "Апта сайын бір оқиға болады. Не істейтініңді таңда. Күш, ақша немесе көңіл күй нөлге түссе, семестр ерте аяқталады.", sm_care: "Шынымен қажып қалмау үшін", sm_train: "Нағыз сессияға дайындалу",
  wl_title: "Қолдау қабырғасы", wl_p: "Студенттерден студенттерге анонимді жылы сөздер.", wl_ph: "Ертең емтихан тапсыратын адамға жылы сөз жаз…", wl_send: "Қабырғаға қалдыру",
  wl_anon: "Атың еш жерде көрсетілмейді. ЖИ мәтінді жарияламас бұрын тексереді.", wl_rand: "Маған жылы сөз керек", wl_team: "Qadam командасы", wl_ok: "Сөзің қабырғаға ілінді", wl_rep: "Шағымдану",
  wl_rep_ok: "Рахмет, тағы шағым түссе, хабарламаны жасырамыз", wl_crisis_t: "Саған қазір ауыр сияқты", wl_crisis: "Бұл хабарламаны жарияламадық: мұндайда қабырға емес, адам керек. Сенетін адамыңмен сөйлес және қоңырау шал: **111** — тегін сенім телефоны, тәулік бойы. Қауіп болса, **112** нөміріне хабарлас.",
  wl_link: "Қолдау қабырғасы: жылы сөз оқы немесе қалдыр", wl_close: "Рахмет, жылынып қалдым",
  pt_title: "Менің барысым", pt_p: "Сен оқысаң, ол өседі. Сайттағы әр әрекет үшін барыс тәтті алады.", pt_feed: "Тамақтандыру", pt_pat: "Сипау", pt_food: "Тамақ", pt_sat: "Тоқтығы", pt_grow: "Келесі жасына дейін",
  pt_max: "Барыс өсіп жетілді!", pt_none: "Тамақ бітті. Квиз өт немесе күн сұрағына жауап бер.", pt_full: "Барыс тойды! Кейінірек кел.", pt_name: "Барыстың аты", pt_open: "Барыспен ойнау", pt_grew: "Барыс өсті! Енді ол",
  pt_ages: ["Марғау", "Жасөспірім", "Ересек барыс", "Таулар иесі"],
  pt_say: { happy: ["Мур! Бірдеңе үйренейік пе?", "Сенімен кез келген сессия қорқынышты емес.", "Бүгін жарайсың!", "Мен сені мақтан тұтамын."], hungry: ["Қарным ашты… Тамақ бар ма?", "Бір квиз өтсең, маған да түскі ас тиеді!"],
    miss: ["Қайтып келдің бе! Сағындым.", "Көптен көрінбедің. Кішкентай қадамнан бастайық па?"], sleep: ["Кеш болды ғой… Ұйқы да дайындық.", "Хр-р… Сен де жат, ертең жалғастырамыз."], pat: ["Мур-мур-мур…", "Құлағымның артын да!", "Мррр 💛"], feed: ["Ням! Рахмет!", "Дәмді екен! Өсіп жатырмын!", "Рахмет!"] },
});
NAV.splice(1, 0, ["live", "📱", "n_live"], ["sim", "🎮", "n_sim"]);
NAV.splice(NAV.findIndex(([r]) => r === "care") + 1, 0, ["wall", "💌", "n_wall"], ["pet", "🐆", "n_pet"]);
BADGES.push(
  { id: "live", em: "📱", n: { ru: "В прямом эфире", kz: "Тікелей эфирде" }, d: { ru: "Сыграл в живую викторину", kz: "Тірі викторинаға қатысты" } },
  { id: "survivor", em: "🎮", n: { ru: "Дожил до сессии", kz: "Сессияға жетті" }, d: { ru: "Закрыл семестр в симуляторе", kz: "Симуляторда семестрді аяқтады" } },
  { id: "kind", em: "💌", n: { ru: "Тёплое слово", kz: "Жылы сөз" }, d: { ru: "Поддержал другого студента", kz: "Басқа студентті қолдады" } },
  { id: "keeper", em: "🐆", n: { ru: "Друг барса", kz: "Барыс досы" }, d: { ru: "Барс подрос", kz: "Барысы өсті" } });

const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const isLiveJoin = () => /^#\/live\/\d{4}/.test(location.hash);
// кто пришёл по QR-коду, видит приветствие позже, когда откроет сам портал
window.addEventListener("hashchange", () => { if (!P.onboarded && !isLiveJoin() && $("#modal").hidden) onboarding(); });

// ================= живая викторина =================
const LV_SHAPES = ["▲", "◆", "●", "■"];
const LV_PACKS = [["ai", "🤖", { ru: "ИИ и технологии", kz: "ЖИ және технология" }], ["kazakhstan", "🇰🇿", { ru: "Казахстан", kz: "Қазақстан" }],
  ["student", "🎓", { ru: "Студенческая жизнь", kz: "Студент өмірі" }], ["own", "✨", null]];
const hostKey = (code) => (store.get("live.keys", {}))[code] || "";

PAGES.live = (el, code) => {
  document.body.classList.remove("stage");
  if (!/^\d{4}$/.test(code || "")) return liveSetup(el);
  liveGame(el, code);
};

function liveSetup(el) {
  let pack = "ai";
  el.innerHTML = `<div class="page-head"><h1>📱 ${t("lv_title")}</h1><p>${t("lv_p")}</p></div>
  <div class="grid g2" style="align-items:start">
    <div class="card stack"><h2>${t("lv_new")}</h2><div><b class="small muted">${t("lv_topic")}</b>
      <div class="lv-packs" id="lv-packs">${LV_PACKS.map(([id, em, n]) => `<button class="lv-pack ${id === pack ? "on" : ""}" data-p="${id}"><span>${em}</span>${n ? L(n) : t("lv_own")}</button>`).join("")}</div></div>
      <textarea class="textarea" id="lv-own" placeholder="${t("lv_own_ph")}" style="min-height:70px" hidden></textarea>
      <div class="grid g2 lv-two"><label class="field"><span>${t("lv_n")}</span><select class="select" id="lv-n"><option>5</option><option selected>7</option><option>10</option></select></label>
      <label class="field"><span>${t("lv_sec")}</span><select class="select" id="lv-s"><option>15</option><option selected>20</option><option>30</option></select></label></div>
      <button class="btn" id="lv-go" style="width:100%">${t("lv_create")}</button></div>
    <form class="card stack" id="lv-form"><h2>${t("lv_have")}</h2><input class="input code-in" id="lv-code" inputmode="numeric" maxlength="4" placeholder="1234" aria-label="${t("lv_have")}"><button class="btn ghost" style="width:100%">${t("lv_enter")}</button></form>
  </div>`;
  $("#lv-packs").onclick = (e) => { const b = e.target.closest("[data-p]"); if (!b) return; pack = b.dataset.p; $$(".lv-pack").forEach((x) => x.classList.toggle("on", x === b)); $("#lv-own").hidden = pack !== "own"; };
  $("#lv-form").onsubmit = (e) => { e.preventDefault(); const c = $("#lv-code").value.trim(); if (/^\d{4}$/.test(c)) location.hash = "#/live/" + c; else $("#lv-code").focus(); };
  $("#lv-go").onclick = async () => {
    const b = $("#lv-go"), n = +$("#lv-n").value, own = $("#lv-own").value.trim();
    if (pack === "own" && own.length < 3) return $("#lv-own").focus();
    busy(b, true, pack === "own" ? t("making") : "");
    try {
      const quiz = pack === "own" ? await api("/api/quiz", { text: own, n }) : undefined;
      const g = await api("/api/live", { pack: pack === "own" ? "" : pack, quiz, n, seconds: +$("#lv-s").value });
      store.set("live.keys", { [g.code]: g.key }); location.hash = "#/live/" + g.code;
    } catch (e) { toast("😕 " + e.message); busy(b, false); }
  };
}

function liveGame(el, code) {
  const root = document.createElement("div"); root.className = "lv"; el.appendChild(root);
  root.innerHTML = `<div class="empty"><span class="spinner"></span></div>`;
  const key = hostKey(code);
  let drawn = "", endAt = 0, seq = 0, shown = 0, awarded = false, last = null;
  const alive = () => document.contains(root);

  const get = async () => {
    const my = ++seq;
    const r = await fetch(`/api/live/${code}?cid=${CID}&lang=${P.lang}`, { headers: key ? { "X-Host-Key": key } : {}, cache: "no-store" });
    const s = await r.json();
    if (r.status === 404) { const e = new Error(s.error); e.gone = true; throw e; }
    if (!r.ok) throw new Error();
    if (my > shown && alive()) { shown = my; last = s; draw(s); }
  };
  const refresh = () => get().catch(() => {});
  const loop = async () => {
    if (!alive()) return document.body.classList.toggle("stage", false);
    try { await get(); root.classList.remove("off"); }
    catch (e) {
      if (e.gone) { document.body.classList.remove("stage"); root.innerHTML = `<div class="card empty">😕 ${esc(e.message)}<br><br><a class="btn" href="#/live">${t("lv_title")}</a></div>`; return; }
      root.classList.add("off");
    }
    setTimeout(loop, 1000);
  };
  const clock = setInterval(() => {
    if (!alive()) return clearInterval(clock);
    const tm = $("#lv-time", root); if (!tm || !last) return;
    const ms = Math.max(0, endAt - performance.now()); tm.textContent = Math.ceil(ms / 1000);
    $("#lv-bar", root).style.width = (ms / (last.seconds * 10)) + "%"; tm.classList.toggle("hot", ms < 5000);
  }, 200);
  const control = async (data) => { try { await api(`/api/live/${code}/control`, { key, ...data }); } catch (e) { toast("😕 " + e.message); } refresh(); };

  const people = (s) => s.players.map((p) => `<button class="lv-man" data-pid="${p.pid}" ${s.host ? `title="${t("lv_kick")}"` : "disabled"}><span>${esc(p.avatar)}</span>${esc(p.name)}</button>`).join("") || `<p class="muted">${t("lv_wait")}</p>`;
  const top = (s, n) => s.players.slice(0, n).map((p, i) => `<div class="lb-row"><span class="lb-pos">${["🥇", "🥈", "🥉"][i] || i + 1}</span><span style="font-size:1.5rem">${esc(p.avatar)}</span><b class="ell" style="flex:1">${esc(p.name)}</b><b>${p.score}</b></div>`).join("");
  const timer = `<div class="lv-timer"><b id="lv-time"></b><div class="bar"><i id="lv-bar"></i></div></div>`;
  const head = (s) => `<div class="lv-head"><span class="tag">${esc(s.title)}</span><b>${t("lv_q")} ${s.idx + 1} / ${s.total}</b><span class="muted small lv-off">${t("lv_lost")}</span></div>`;

  function draw(s) {
    if (s.state === "question") endAt = performance.now() + s.left;
    const k = [s.state, s.idx, s.host, !!s.me, s.me && s.me.choice, s.kicked].join("|");
    if (k !== drawn) { drawn = k; document.body.classList.toggle("stage", s.host); (s.host ? drawHost : drawPlayer)(s); }
    const list = $("#lv-people", root); if (list) { const h = people(s); if (list.dataset.h !== h) { list.innerHTML = h; list.dataset.h = h; } }
    const c = $("#lv-count", root); if (c) c.textContent = s.count;
    const a = $("#lv-ans", root); if (a) a.textContent = `${s.answered} / ${s.count}`;
  }

  function drawHost(s) {
    const bar = `<div class="lv-tools"><a class="btn ghost sm" href="#/live">${t("lv_exit")}</a><button class="btn ghost sm" id="lv-full">⛶ ${t("lv_full")}</button><span class="lv-code-sm">${t("duel_code").split(" ")[0]}: <b>${code}</b></span></div>`;
    if (s.state === "lobby") {
      root.innerHTML = bar + `<div class="lv-lobby"><div class="card lv-qr"><img src="/api/live/${code}/qr.svg" alt="QR"><p>${t("lv_scan")}</p></div>
        <div class="lv-side"><h1>${esc(s.title)}</h1><p class="muted">${t("lv_or")} <b>${location.host}/#/live</b></p><div class="lv-bigcode">${code}</div>
        <h2>${t("lv_players")}: <span id="lv-count">0</span></h2><div class="lv-people" id="lv-people"></div><button class="btn lv-cta" id="lv-next">▶ ${t("lv_start")}</button></div></div>`;
      $("#lv-people", root).onclick = (e) => { const b = e.target.closest("[data-pid]"); if (b && confirm(`${t("lv_kick")}: ${b.textContent.trim()}?`)) control({ do: "kick", pid: +b.dataset.pid }); };
    } else if (s.state === "question" || s.state === "reveal") {
      const rev = s.state === "reveal", max = Math.max(1, ...(s.dist || [0])), lastQ = s.idx + 1 === s.total;
      root.innerHTML = bar + head(s) + `<h1 class="lv-question">${esc(s.q)}</h1>${rev ? "" : timer}
        <div class="lv-opts">${s.options.map((o, i) => `<div class="lv-opt c${i} ${rev ? (i === s.correct ? "yes" : "no") : ""}"><span class="sh">${LV_SHAPES[i]}</span><span class="tx">${esc(o)}</span>${rev ? `<b class="n">${i === s.correct ? "✓ " : ""}${s.dist[i]}</b><i style="width:${(s.dist[i] / max) * 100}%"></i>` : ""}</div>`).join("")}</div>
        ${rev ? `<div class="grid g2 lv-after"><div class="card"><p class="lv-explain">💡 ${esc(s.explain)}</p></div><div class="card"><h3>${t("lv_top")}</h3>${top(s, 3)}</div></div>` : `<p class="lv-answered">${t("lv_answered")}: <b id="lv-ans"></b></p>`}
        <button class="btn lv-cta ${rev ? "" : "ghost"}" id="lv-next">${rev ? (lastQ ? "🏆 " + t("lv_fin") : t("lv_next") + " →") : t("lv_show")}</button>`;
    } else {
      const pod = [1, 0, 2].map((i) => s.players[i] ? `<div class="pod p${i}"><span class="av-big">${esc(s.players[i].avatar)}</span><b>${esc(s.players[i].name)}</b><div class="st">${["🥇", "🥈", "🥉"][i]}<small>${s.players[i].score}</small></div></div>` : "").join("");
      root.innerHTML = bar + `<h1 class="lv-question">🏆 ${t("lv_win")}</h1><div class="podium">${pod}</div>${s.players.length > 3 ? `<div class="card lv-rest">${s.players.slice(3, 10).map((p, i) => `<div class="lb-row"><span class="lb-pos">${i + 4}</span><span>${esc(p.avatar)}</span><b class="ell" style="flex:1">${esc(p.name)}</b><b>${p.score}</b></div>`).join("")}</div>` : ""}<a class="btn lv-cta" href="#/live">${t("lv_again")}</a>`;
      confetti(); setTimeout(() => alive() && confetti(), 900);
    }
    const nx = $("#lv-next", root);
    if (nx) nx.onclick = () => { if (s.state === "lobby" && last && !last.count && !confirm(t("lv_nobody"))) return; nx.disabled = true; control({ do: "next", state: s.state, idx: s.idx }).then(() => { nx.disabled = false; }); };
    $("#lv-full", root).onclick = () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); };
  }

  function drawPlayer(s) {
    if (!s.me) {
      if (s.kicked || s.state === "final") { root.innerHTML = `<div class="card empty lv-phone"><h2>🏁</h2><a class="btn" href="#/home">${t("lv_open")}</a></div>`; return; }
      root.innerHTML = `<form class="card stack lv-phone" id="lv-join"><div class="lv-ava" id="lv-ava">${esc(P.avatar)}</div><h2>${esc(s.title)}</h2><label class="field"><span>${t("lv_name")}</span><input class="input" id="lv-nm" maxlength="18" value="${esc(P.name)}" required autocomplete="given-name"></label>
        <div class="avatars lv-avas">${AVATARS.filter(([, n]) => avatarOpen(n)).slice(0, 8).map(([a]) => `<button type="button" class="av ${a === P.avatar ? "on" : ""}" data-a="${a}">${a}</button>`).join("")}</div><button class="btn lv-cta">${t("lv_join")}</button></form>`;
      $(".lv-avas", root).onclick = (e) => { const b = e.target.closest("[data-a]"); if (!b) return; P.avatar = b.dataset.a; save(); updateTop(); $("#lv-ava").textContent = P.avatar; $$(".av", root).forEach((x) => x.classList.toggle("on", x === b)); };
      $("#lv-join").onsubmit = async (e) => {
        e.preventDefault(); const name = $("#lv-nm").value.trim(); if (!name) return;
        const b = $("#lv-join .lv-cta"); busy(b, true, "");
        try { await api(`/api/live/${code}/join`, { name, avatar: P.avatar }); if (!P.name) { P.name = name; save(); } await refresh(); } catch (e2) { toast("😕 " + e2.message); busy(b, false); }
      };
      return;
    }
    const place = `<p class="lv-place">${s.me.rank} ${t("lv_place")} · ${s.me.score} ${t("lv_pts")}</p>`;
    if (s.state === "lobby") root.innerHTML = `<div class="card lv-phone"><div class="lv-ava bob">${esc(P.avatar)}</div><h1>${t("lv_in")}</h1><p class="muted">${t("lv_look")}</p><p>${t("lv_players")}: <b id="lv-count"></b></p></div>`;
    else if (s.state === "question") {
      if (s.me.choice != null) root.innerHTML = head(s) + `<div class="card lv-phone"><div class="lv-ava c${s.me.choice} shp">${LV_SHAPES[s.me.choice]}</div><h2>${t("lv_sent")}</h2><p class="muted">${t("lv_hold")} <b id="lv-ans"></b></p></div>`;
      else {
        root.innerHTML = head(s) + `<h2 class="lv-pq">${esc(s.q)}</h2>${timer}<div class="lv-opts phone">${s.options.map((o, i) => `<button class="lv-opt c${i}" data-i="${i}"><span class="sh">${LV_SHAPES[i]}</span><span class="tx">${esc(o)}</span></button>`).join("")}</div>`;
        $(".lv-opts", root).onclick = async (e) => {
          const b = e.target.closest("[data-i]"); if (!b || b.disabled) return;
          $$(".lv-opt", root).forEach((x) => { x.disabled = true; x.classList.toggle("dim", x !== b); });
          try { await api(`/api/live/${code}/answer`, { i: s.idx, choice: +b.dataset.i }); } catch (e2) { toast("😕 " + e2.message); if (last && last.state === "question") $$(".lv-opt", root).forEach((x) => { x.disabled = false; x.classList.remove("dim"); }); }
          refresh();
        };
      }
    } else if (s.state === "reveal") {
      const ok = s.me.choice === s.correct, none = s.me.choice == null;
      root.innerHTML = head(s) + `<div class="card lv-phone ${ok ? "ok" : "bad"}"><div class="lv-ava">${ok ? "🎉" : none ? "⏰" : "🙈"}</div><h1>${ok ? t("lv_right") : none ? t("lv_late") : t("lv_wrong")}</h1>${ok ? `<div class="result-big">+${s.me.pts}</div>` : `<p><b>${LV_SHAPES[s.correct]} ${esc(s.options[s.correct])}</b></p>`}<p class="muted">${esc(s.explain)}</p>${place}</div>`;
    } else {
      root.innerHTML = `<div class="card lv-phone"><div class="lv-ava bob">${(s.me.score && ["🥇", "🥈", "🥉"][s.me.rank - 1]) || esc(P.avatar)}</div><h1>${s.me.rank} ${t("lv_place")}</h1><div class="result-big">${s.me.score}</div><p class="muted">${t("lv_you")}: ${s.me.right} / ${s.total}</p><a class="btn lv-cta" href="#/home">${t("lv_open")}</a></div>`;
      if (s.me.rank <= 3 && s.me.score) confetti();
      if (!awarded && !store.get("live.done." + code, false)) { awarded = true; store.set("live.done." + code, true); award(5 + s.me.right * 2, "📱"); giveBadge("live"); }
    }
  }
  loop();
}

// ================= симулятор «Доживи до сессии» =================
// эффект: [деньги ₸, силы, знания, настроение]
const SIM = [
  { em: "⏰", ru: ["Пара в 8:00", "Будильник звонит третий раз. За окном темно и минус двадцать."], kz: ["Сағат 8:00-дегі сабақ", "Оятқыш үшінші рет шырылдап жатыр. Далада қараңғы, жиырма градус аяз."], c: [
    [[-500, -9, 9, -3], ["Встать и поехать", "Ты пришёл сонный, но препод разобрал задачу с экзамена."], ["Тұрып, сабаққа бару", "Ұйқысырап келдің, бірақ оқытушы емтихан есебін талдап берді."]],
    [[0, 13, -5, 4], ["Спать дальше", "Выспался! Правда, на паре раздали темы рефератов."], ["Ұйықтай беру", "Ұйқың қанды! Бірақ сабақта реферат тақырыптарын үлестіріпті."]],
    [[0, 3, 3, -1], ["Попросить конспект у одногруппника", "Почерк как у врача, но половину понять можно."], ["Топтастан конспект сұрау", "Жазуы дәрігердікіндей, бірақ жартысын түсінуге болады."]]] },
  { em: "🥟", ru: ["Пустой холодильник", "В общаге из еды только соль и чужой кетчуп."], kz: ["Бос тоңазытқыш", "Жатақханада тұз бен біреудің кетчубынан басқа ештеңе жоқ."], c: [
    [[-9000, 10, 0, 8], ["Заказать доставку", "Вкусно! Кошелёк грустит."], ["Тамаққа тапсырыс беру", "Дәмді! Әмиян мұңайып қалды."]],
    [[-4000, 5, 0, 3], ["Сварить плов на всю комнату", "Соседи скинулись на рис и теперь тебя обожают."], ["Бөлмеге палау пісіру", "Көршілерің күрішке ақша қосып, енді сені жақсы көреді."]],
    [[-1000, -8, 0, -6], ["Лапша быстрого приготовления", "Пятый день подряд. Желудок пишет жалобу."], ["Тез дайындалатын кеспе", "Қатарынан бесінші күн. Асқазаның шағым жазып жатыр."]]] },
  { em: "💼", ru: ["Подработка", "Зовут баристой на вечерние смены."], kz: ["Қосымша жұмыс", "Кешкі ауысымға бариста болуға шақырып жатыр."], c: [
    [[28000, -17, -4, -2], ["Взять все смены", "Деньги есть, зато на лекциях ты спишь с открытыми глазами."], ["Барлық ауысымды алу", "Ақша бар, бірақ дәрісте көзің ашық ұйықтайсың."]],
    [[14000, -8, 0, 3], ["Взять две смены", "Хороший баланс, и теперь ты умеешь рисовать на кофе."], ["Екі ауысым алу", "Жақсы тепе-теңдік, енді кофеге сурет сала аласың."]],
    [[0, 3, 7, 0], ["Отказаться и учиться", "Денег не прибавилось, зато закрыты все долги."], ["Бас тартып, оқу", "Ақша қосылмады, есесіне қарыздардың бәрі жабылды."]]] },
  { em: "🎉", ru: ["День рождения друга", "Праздник в четверг, а в пятницу коллоквиум."], kz: ["Досыңның туған күні", "Той бейсенбіде, ал жұмада коллоквиум."], c: [
    [[-8000, -12, -4, 16], ["Гулять до утра", "Лучший вечер семестра. Коллоквиум прошёл как в тумане."], ["Таңға дейін тойлау", "Семестрдің ең жақсы кеші. Коллоквиум тұманда өткендей болды."]],
    [[-5000, -5, 2, 9], ["Поздравить и уйти в десять", "И друг рад, и билеты повторил."], ["Құттықтап, сағат онда кету", "Досың да риза, билеттерді де қайталадың."]],
    [[0, 0, 9, -9], ["Остаться дома с конспектом", "Коллоквиум на 95, но в сторис все веселились без тебя."], ["Үйде конспектімен қалу", "Коллоквиум 95, бірақ сториске қарасаң, бәрі сенсіз көңілді."]]] },
  { em: "📊", ru: ["Первый рубежный контроль", "До РК1 три дня."], kz: ["Бірінші аралық бақылау", "АБ1-ге үш күн қалды."], c: [
    [[0, -10, 13, -2], ["Заниматься каждый день понемногу", "Скучно, но работает. РК закрыт уверенно."], ["Күн сайын аздап дайындалу", "Қызық емес, бірақ нәтижесі бар. АБ сенімді тапсырылды."]],
    [[-1500, -21, 10, -6], ["Выучить всё за ночь на энергетиках", "Сдал! Руки трясутся, спал два часа."], ["Бәрін бір түнде энергетикпен жаттау", "Тапсырдың! Қолың дірілдейді, екі сағат ұйықтадың."]],
    [[0, 4, -6, -4], ["Положиться на удачу", "Удача в этот день была на другой паре."], ["Сәттілікке сену", "Сол күні сәттілік басқа сабақта болыпты."]]] },
  { em: "🤒", ru: ["Простуда", "Горло болит, температура 37,8."], kz: ["Суық тию", "Тамағың ауырады, қызуың 37,8."], c: [
    [[-5000, 14, -3, 2], ["Лечиться и лежать", "Два дня чая с мёдом, и ты снова человек."], ["Емделіп, жату", "Екі күн балды шай ішіп, қайта адам болдың."]],
    [[0, -19, 4, -6], ["Ходить на пары больным", "Болел две недели и заразил полгруппы."], ["Ауырып жүріп сабаққа бару", "Екі апта ауырдың, топтың жартысына жұқтырдың."]],
    [[-2000, 7, 1, 0], ["Взять справку и учиться онлайн", "Пропуски оправданы, лекции посмотрел лёжа."], ["Анықтама алып, онлайн оқу", "Сабақ қалдыруың ақталды, дәрісті жатып көрдің."]]] },
  { em: "👥", ru: ["Групповой проект", "Вас пятеро, работает один. Угадай кто."], kz: ["Топтық жоба", "Бесеусіңдер, жұмыс істейтін біреу. Кім екенін тап."], c: [
    [[0, -16, 11, -8], ["Сделать всё самому", "Проект отличный. Осадок остался."], ["Бәрін өзің жасау", "Жоба керемет. Көңілде қыжыл қалды."]],
    [[0, -6, 8, 5], ["Собрать всех и поделить задачи", "Оказалось, ребята просто не знали, с чего начать."], ["Бәрін жинап, міндеттерді бөлу", "Балалар неден бастарын білмей жүр екен."]],
    [[0, 2, -4, -3], ["Ждать, что кто-то начнёт", "Никто не начал. Сдавали со скриншотами из чата."], ["Біреу бастағанша күту", "Ешкім бастамады. Чаттағы скриншоттармен тапсырдыңдар."]]] },
  { em: "🏔️", ru: ["Поездка в горы", "Группа едет на выходные. Воздух, снег, костёр."], kz: ["Тауға сапар", "Топ демалыста тауға барады. Таза ауа, қар, от."], c: [
    [[-9000, 10, -3, 16], ["Поехать", "Телефон не ловил. Как же было хорошо!"], ["Бару", "Телефон ұстамады. Қандай жақсы болды!"]],
    [[-9000, 4, 4, 9], ["Поехать и взять конспект", "Прочитал две страницы, зато у костра."], ["Конспектіні алып бару", "Екі-ақ бет оқыдың, есесіне от басында."]],
    [[0, 2, 8, -7], ["Остаться учиться", "Тишина и продуктивность. И немного зависти."], ["Қалып, оқу", "Тыныштық пен өнімділік. Аздап қызғаныш та."]]] },
  { em: "💸", ru: ["Пришла стипендия", "Телефон пиликнул. Ты снова богат."], kz: ["Стипендия түсті", "Телефон дың етті. Қайтадан байсың."], c: [
    [[30000, 0, 0, 5], ["Отложить на конец месяца", "Взрослое решение. Мама гордилась бы."], ["Ай соңына сақтау", "Ересек адамның шешімі. Анаң мақтанар еді."]],
    [[8000, 4, 0, 14], ["Купить кроссовки мечты", "Красиво идёшь! Главное, не проходи мимо столовой."], ["Армандаған кроссовка алу", "Әдемі жүрсің! Асхананың жанынан ғана өтпе."]],
    [[18000, 0, 9, 3], ["Оплатить курс по сложному предмету", "Наконец-то кто-то объяснил нормально."], ["Қиын пәннен курс сатып алу", "Ақыры біреу дұрыстап түсіндірді."]]] },
  { em: "📱", ru: ["Бесконечная лента", "Ты зашёл «на пять минут». Прошло три часа."], kz: ["Шексіз лента", "«Бес минутқа» кірдің. Үш сағат өтіпті."], c: [
    [[0, -7, -4, 3], ["Ещё одно видео", "Теперь ты знаешь, как панда чихает. И не знаешь матан."], ["Тағы бір видео", "Енді панданың қалай түшкіретінін білесің. Матанды білмейсің."]],
    [[0, 3, 6, 1], ["Убрать телефон в другую комнату", "Сорок минут тишины, и конспект готов."], ["Телефонды басқа бөлмеге қою", "Қырық минут тыныштық, конспект дайын."]],
    [[0, 9, 0, 6], ["Выйти погулять", "Голова проветрилась, мысли встали на место."], ["Серуендеуге шығу", "Басың сергіп, ойың орнына келді."]]] },
  { em: "🤖", ru: ["Реферат за вечер", "Сдавать завтра. Одногруппник советует скормить всё нейросети."], kz: ["Бір кештік реферат", "Ертең тапсыру керек. Топтасың бәрін нейрожеліге бер дейді."], c: [
    [[0, 5, -7, -6], ["Сдать текст ИИ как свой", "В тексте была ссылка на несуществующую книгу. Препод заметил."], ["ЖИ мәтінін өзімдікі деп тапсыру", "Мәтінде жоқ кітапқа сілтеме бар екен. Оқытушы байқап қойды."]],
    [[0, -7, 11, 3], ["Попросить ИИ объяснить тему и написать самому", "Разобрался и ответил на все вопросы."], ["ЖИ-ден түсіндіруді сұрап, өзің жазу", "Түсініп алдың, барлық сұраққа жауап бердің."]],
    [[0, -13, 8, -2], ["Писать всю ночь самому", "Честно и тяжело. Последний абзац писал уже сон."], ["Түні бойы өзің жазу", "Адал әрі ауыр. Соңғы абзацты ұйқы жазды."]]] },
  { em: "🏠", ru: ["Звонок из дома", "Мама спрашивает, как дела и почему так редко звонишь."], kz: ["Үйден қоңырау", "Анаң хал сұрап, неге сирек хабарласасың дейді."], c: [
    [[0, 6, 0, 12], ["Поговорить час обо всём", "Стало легче. И рецепт бауырсаков записал."], ["Бір сағат сөйлесу", "Жеңілдеп қалдың. Бауырсақ рецептін де жазып алдың."]],
    [[15000, 2, 0, 3], ["Признаться, что деньги кончаются", "Перевод пришёл через минуту. С сердечком."], ["Ақша бітіп жатқанын айту", "Бір минутта аударым келді. Жүрекшесімен."]],
    [[0, -2, 2, -7], ["Сказать «я занят»", "Ты и правда занят. Но весь вечер как-то не по себе."], ["«Уақытым жоқ» деу", "Расымен бос емессің. Бірақ кеш бойы көңілің орнында болмады."]]] },
  { em: "🏆", ru: ["Студенческий конкурс", "Зовут в команду. Защита через неделю."], kz: ["Студенттер байқауы", "Командаға шақырды. Қорғау бір аптадан кейін."], c: [
    [[12000, -16, 7, 11], ["Участвовать", "Второе место, приз и новые друзья!"], ["Қатысу", "Екінші орын, жүлде және жаңа достар!"]],
    [[0, -4, 3, 5], ["Прийти поболеть", "Посмотрел чужие проекты и придумал свой."], ["Жанкүйер болып бару", "Басқалардың жобасын көріп, өз идеяңды таптың."]],
    [[0, 5, 3, -2], ["Отказаться: и так много дел", "Иногда «нет» — это забота о себе."], ["Бас тарту: онсыз да іс көп", "Кейде «жоқ» деу — өзіңе қамқорлық."]]] },
  { em: "🧩", ru: ["Ничего не понимаю", "Третья лекция подряд как на марсианском."], kz: ["Ештеңе түсінбеймін", "Қатарынан үшінші дәріс марс тілінде сияқты."], c: [
    [[0, -6, 12, 4], ["Подойти к преподавателю", "Он объяснил за десять минут. Надо было раньше!"], ["Оқытушыға бару", "Он минутта түсіндіріп берді. Ертерек бару керек еді!"]],
    [[-6000, -5, 10, 1], ["Взять репетитора", "Дорого, но теперь всё по полочкам."], ["Репетитор алу", "Қымбат, бірақ енді бәрі түсінікті."]],
    [[0, 2, -7, -5], ["Сделать вид, что всё ясно", "Киваешь уверенно. Препод вызвал к доске."], ["Бәрі түсінікті сияқты отыру", "Сенімді бас изедің. Оқытушы тақтаға шақырды."]]] },
  { em: "🌙", ru: ["Не спится", "Два часа ночи, в голове крутятся дедлайны."], kz: ["Ұйқы келмейді", "Түнгі екі, баста дедлайндар айналып жүр."], c: [
    [[0, 9, 2, 6], ["Записать дела на бумагу и подышать", "Мысли переехали на лист. Уснул через десять минут."], ["Істерді қағазға жазып, тыныс алу", "Ойларың қағазға көшті. Он минутта ұйықтап кеттің."]],
    [[0, -13, 7, -4], ["Встать и учить", "Выучил. И утром выучил заново."], ["Тұрып, оқу", "Жаттадың. Таңертең қайта жаттадың."]],
    [[0, -9, 0, 1], ["Смотреть сериал", "Главный герой выспался. Ты нет."], ["Сериал көру", "Бас кейіпкердің ұйқысы қанды. Сенікі жоқ."]]] },
  { em: "🚌", ru: ["Автобус не пришёл", "До пары двадцать минут, на остановке минус пятнадцать."], kz: ["Автобус келмеді", "Сабаққа жиырма минут, аялдамада он бес градус аяз."], c: [
    [[-2500, 1, 6, 1], ["Вызвать такси", "Успел! Даже занял место у розетки."], ["Такси шақыру", "Үлгердің! Розетка жанынан орын да алдың."]],
    [[0, -9, 5, 2], ["Пойти пешком", "Щёки красные, бодрость сто процентов."], ["Жаяу бару", "Бетің қызарды, сергектік жүз пайыз."]],
    [[0, 6, -5, 2], ["Вернуться домой", "Знак свыше принят. Пара, увы, была важная."], ["Үйге қайту", "Белгіні қабылдадың. Өкінішке қарай, сабақ маңызды еді."]]] },
];
const SIM_ENDS = {
  top: ["🏅", { ru: "Гроза билетов", kz: "Билеттердің қорқынышы" }, { ru: "Все предметы закрыты блестяще. Стипендия твоя, а младшие курсы просят конспекты.", kz: "Барлық пән керемет жабылды. Стипендия сенікі, кіші курстар конспектіңді сұрап жүр." }],
  good: ["😎", { ru: "Крепкий хорошист", kz: "Нық екпінді" }, { ru: "Сессия сдана, нервы целы. Ты нашёл баланс, а это труднее, чем получить A.", kz: "Сессия тапсырылды, жүйке бүтін. Тепе-теңдік таптың, ал бұл A алудан қиын." }],
  soul: ["🎊", { ru: "Душа компании", kz: "Ортаның гүлі" }, { ru: "Оценки нормальные, зато тебя знает весь поток. Эти знакомства ещё пригодятся.", kz: "Бағаларың жаман емес, есесіне сені бүкіл ағын таниды. Бұл таныстық әлі керек болады." }],
  pass: ["😅", { ru: "Проскочил", kz: "Әупірімдеп өтті" }, { ru: "Сдал впритык и пообещал себе начать раньше. Так говорят все.", kz: "Зорға тапсырып, келесіде ерте бастаймын дедің. Бәрі солай дейді." }],
  fx: ["🔁", { ru: "Встретимся на пересдаче", kz: "Қайта тапсыруда кездесеміз" }, { ru: "Знаний не хватило. Это не конец: FX можно пересдать, и теперь ты знаешь слабые места.", kz: "Білім жетпеді. Бұл соңы емес: FX-ті қайта тапсыруға болады, енді әлсіз жеріңді білесің." }],
  burn: ["🕯️", { ru: "Выгорание", kz: "Қажу" }, { ru: "Силы закончились раньше семестра. В жизни так тоже бывает, и отдых тогда важнее оценок.", kz: "Күшің семестрден бұрын таусылды. Өмірде де солай болады, ондайда демалыс бағадан маңызды." }],
  broke: ["🪙", { ru: "Финансовый роман", kz: "Қаржылық драма" }, { ru: "Деньги кончились, и ты уехал к родителям на домашние манты. Зато выспался.", kz: "Ақша бітіп, ата-анаңа мәнті жеуге кеттің. Есесіне ұйқың қанды." }],
};
const SIM_WEEKS = 10, SIM_RENT = 5000;
const LETTERS = [[95, "A"], [90, "A-"], [85, "B+"], [80, "B"], [75, "B-"], [70, "C+"], [65, "C"], [60, "C-"], [55, "D+"], [50, "D"], [0, "FX"]];
const simNew = () => ({ w: 0, m: 60000, s: [68, 32, 65], deck: SIM.map((_, i) => i).sort(() => Math.random() - 0.5).slice(0, SIM_WEEKS) });
const cap = (v) => Math.max(0, Math.min(100, v));
function simApply(g, eff) { g.m = Math.max(0, g.m + eff[0]); g.s = [cap(g.s[0] + eff[1]), cap(g.s[1] + eff[2]), cap(g.s[2] + eff[3])]; }
function simEnd(g) {
  if (g.s[0] <= 0 || g.s[2] <= 0) return "burn";
  if (g.m <= 0) return "broke";
  if (g.w < SIM_WEEKS) return null;
  g.score = Math.round(cap(g.s[1] * 0.8 + g.s[0] * 0.15 + g.s[2] * 0.15));
  return g.score >= 85 ? "top" : g.score < 50 ? "fx" : g.s[2] >= 90 ? "soul" : g.score >= 68 ? "good" : "pass";
}

PAGES.sim = (el) => {
  let g = null;
  const seen = () => store.get("sim.ends", []);
  const ends = () => `<div class="card" style="margin-top:16px"><h3>${t("sm_ends")}: ${seen().length} / ${Object.keys(SIM_ENDS).length}</h3><div class="sm-ends">${Object.entries(SIM_ENDS).map(([id, [em, n]]) => seen().includes(id) ? `<span class="tag">${em} ${L(n)}</span>` : `<span class="tag off">🔒 ???</span>`).join("")}</div></div>`;
  const stats = (d) => `<div class="sm-stats">${[["💰", t("sm_money"), g.m.toLocaleString("ru-RU") + " ₸", Math.min(100, g.m / 700), d && d[0]], ["⚡", t("sm_energy"), g.s[0], g.s[0], d && d[1]], ["🧠", t("sm_know"), g.s[1], g.s[1], d && d[2]], ["😊", t("sm_mood"), g.s[2], g.s[2], d && d[3]]]
    .map(([em, n, v, p, df]) => `<div class="sm-stat ${p < 20 ? "low" : ""}"><span>${em} ${n}</span><b>${v}${df ? `<em class="${df > 0 ? "up" : "dn"}">${df > 0 ? "+" : "−"}${Math.abs(df).toLocaleString("ru-RU")}</em>` : ""}</b><div class="bar"><i style="width:${p}%"></i></div></div>`).join("")}</div>`;
  const intro = () => {
    el.innerHTML = `<div class="page-head"><h1>🎮 ${t("sm_title")}</h1><p>${t("sm_p")}</p></div><div class="card sm-card"><div class="sm-em">🎒</div><p>${t("sm_rule")}</p><button class="btn lv-cta" id="sm-go">${t("sm_start")}</button></div>${ends()}`;
    $("#sm-go").onclick = () => { g = simNew(); week(); };
  };
  const week = () => {
    const ev = SIM[g.deck[g.w]], [title, text] = ev[P.lang] || ev.ru;
    el.innerHTML = `${stats()}<div class="card sm-card"><span class="tag">${t("sm_week")} ${g.w + 1} ${t("sm_of")} ${SIM_WEEKS}</span><div class="sm-em">${ev.em}</div><h2>${title}</h2><p>${text}</p>
      <div class="sm-ch">${ev.c.map((c, i) => `<button class="opt" data-i="${i}">${(P.lang === "kz" ? c[2] : c[1])[0]}</button>`).join("")}</div></div>`;
    $(".sm-ch", el).onclick = (e) => { const b = e.target.closest("[data-i]"); if (b) result(ev, ev.c[+b.dataset.i]); };
  };
  const result = (ev, c) => {
    simApply(g, [c[0][0] - SIM_RENT, ...c[0].slice(1)]); g.w++;
    const end = simEnd(g);
    el.innerHTML = `${stats([c[0][0] - SIM_RENT, ...c[0].slice(1)])}<div class="card sm-card"><div class="sm-em">${ev.em}</div><h2>${(P.lang === "kz" ? c[2] : c[1])[0]}</h2><p>${(P.lang === "kz" ? c[2] : c[1])[1]}</p>
      <p class="muted small">${P.lang === "kz" ? "Апталық шығын" : "Расходы за неделю"}: ${SIM_RENT.toLocaleString("ru-RU")} ₸</p><button class="btn lv-cta" id="sm-nx">${t("sm_next")} →</button></div>`;
    $("#sm-nx").onclick = () => (end ? finish(end) : week()); $("#sm-nx").focus({ preventScroll: true });
  };
  const finish = (id) => {
    const [em, n, d] = SIM_ENDS[id], isNew = !seen().includes(id);
    if (isNew) store.set("sim.ends", [...seen(), id]);
    el.innerHTML = `${stats()}<div class="card sm-card"><div class="sm-em big">${em}</div><h1>${L(n)}</h1><p>${L(d)}</p>${g.score != null ? `<p>${t("sm_exam")}</p><div class="result-big">${g.score} · ${LETTERS.find(([m]) => g.score >= m)[1]}</div>` : ""}
      <div class="row" style="justify-content:center"><button class="btn" id="sm-again">${t("sm_again")}</button><a class="btn ghost" href="${id === "burn" ? "#/care" : "#/study"}">${id === "burn" ? "🌿 " + t("sm_care") : "🎯 " + t("sm_train")}</a></div></div>${ends()}`;
    $("#sm-again").onclick = () => { g = simNew(); week(); };
    if (["top", "good", "soul"].includes(id)) confetti();
    if (isNew) award(10, "🎮"); // шаги только за новую концовку, иначе игру можно накручивать
    if (["top", "good", "soul", "pass"].includes(id)) giveBadge("survivor");
  };
  intro();
};

// ================= стена поддержки =================
PAGES.wall = (el) => {
  el.innerHTML = `<div class="page-head"><h1>💌 ${t("wl_title")}</h1><p>${t("wl_p")}</p></div>
  <div class="grid g2" style="align-items:start"><form class="card stack" id="wl-form"><textarea class="textarea" id="wl-text" maxlength="180" placeholder="${t("wl_ph")}" aria-label="${t("wl_title")}" style="min-height:90px"></textarea>
    <div class="row" style="justify-content:space-between"><button class="btn" id="wl-send">${t("wl_send")}</button><span class="small muted" id="wl-n">0 / 180</span></div><p class="small muted">🔒 ${t("wl_anon")}</p><div id="wl-out"></div></form>
    <button class="card wl-rand" id="wl-rand"><span>💛</span><b>${t("wl_rand")}</b></button></div>
  <div class="wl-notes" id="wl-notes"><div class="empty"><span class="spinner"></span></div></div>`;
  let items = [];
  const note = (i) => `<article class="wl-note k${i.id % 5}" data-id="${i.id}"><span class="em">${esc(i.em)}</span><p>${esc(i.text)}</p><footer><button class="wl-like ${i.liked ? "on" : ""}" data-do="like" aria-label="♥">♥ <b>${i.likes}</b></button>${i.team ? `<small>${t("wl_team")}</small>` : `<button class="x" data-do="report" title="${t("wl_rep")}" aria-label="${t("wl_rep")}">⚑</button>`}</footer></article>`;
  const list = () => { const b = $("#wl-notes"); if (b) b.innerHTML = items.map(note).join(""); };
  api("/api/wall?cid=" + CID).then((r) => { items = r; list(); }).catch((e) => { const b = $("#wl-notes"); if (b) b.innerHTML = `<div class="card empty">😕 ${esc(e.message)}</div>`; });
  $("#wl-text").oninput = (e) => { $("#wl-n").textContent = `${e.target.value.length} / 180`; };
  $("#wl-form").onsubmit = async (e) => {
    e.preventDefault(); const tx = $("#wl-text"), text = tx.value.trim(); if (text.length < 5) return tx.focus();
    const b = $("#wl-send"), out = $("#wl-out"); busy(b, true, ""); out.innerHTML = "";
    try {
      const r = await api("/api/wall", { text });
      if (r.crisis) out.innerHTML = `<div class="explain answer help"><b>${t("wl_crisis_t")}</b>${md(t("wl_crisis"))}<a class="btn sm" href="#/care">🌿 ${t("n_care")}</a></div>`;
      else { items.unshift(r); list(); tx.value = ""; $("#wl-n").textContent = "0 / 180"; toast("💌 " + t("wl_ok")); if (store.get("wall.day", "") !== today()) { store.set("wall.day", today()); award(5, "💌"); } giveBadge("kind"); }
    } catch (e2) { out.innerHTML = `<div class="explain">${esc(e2.message)}</div>`; }
    busy(b, false);
  };
  $("#wl-notes").onclick = async (e) => {
    const b = e.target.closest("[data-do]"); if (!b) return;
    const id = +b.closest("[data-id]").dataset.id;
    try {
      const r = await api("/api/wall/" + id, { do: b.dataset.do });
      if (b.dataset.do === "report") { items = items.filter((i) => i.id !== id); toast(t("wl_rep_ok")); } else items = items.map((i) => (i.id === id ? r : i));
      list();
    } catch (e2) { toast("😕 " + e2.message); }
  };
  $("#wl-rand").onclick = () => {
    if (!items.length) return;
    const i = pickOne(items), m = $("#modal"); m.hidden = false;
    m.innerHTML = `<div class="modal wl-note k${i.id % 5} wl-big"><span class="em">${esc(i.em)}</span><p>${esc(i.text)}</p><button class="btn" id="wl-x">${t("wl_close")}</button></div>`;
    $("#wl-x").onclick = () => { m.hidden = true; m.innerHTML = ""; }; $("#wl-x").focus();
  };
};
// ссылка на стену в «Антистрессе»
const _care = PAGES.care;
PAGES.care = (el, arg) => { _care(el, arg); el.insertAdjacentHTML("beforeend", `<a class="card promo" href="#/wall" style="margin-top:16px"><span class="em">💌</span><h3 style="margin:0">${t("wl_link")}</h3></a>`); };

// ================= питомец-барс =================
const PET_XP = [0, 5, 15, 30];
function pet() {
  if (!P.pet) P.pet = { name: P.lang === "kz" ? "Барыс" : "Барс", food: 5, xp: 0, sat: 40, at: Date.now(), seen: today() };
  return P.pet;
}
const petAge = () => PET_XP.filter((x) => pet().xp >= x).length - 1;
const petSat = () => Math.max(0, Math.round(pet().sat - ((Date.now() - pet().at) / 36e5) * 1.4)); // голодает примерно за три дня, но никогда не болеет
let petMissed = null; // считаем один раз за визит, иначе фраза «я скучал» сразу пропадёт
function petMood() {
  if (petMissed === null) { petMissed = (Date.now() - new Date(pet().seen + "T12:00")) / 864e5 > 2.5; pet().seen = today(); save(); }
  const h = new Date().getHours();
  return petMissed ? "miss" : h >= 23 || h < 6 ? "sleep" : petSat() < 25 ? "hungry" : "happy";
}
// каждое полезное действие (award) приносит барсу угощение
const _award = award;
award = function (n, why) { pet().food = Math.min(30, pet().food + 1); return _award(n, why); };

function petSvg(age, mood) {
  const spot = (x, y, r = 1, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${r})"><path d="M-7-2C-6-7 5-8 7-2M7 3C5 8-4 8-7 4" fill="none" stroke="#5d6680" stroke-width="3.4" stroke-linecap="round"/></g>`;
  const eye = (x) => mood === "sleep" || mood === "pat" ? `<path d="M${x - 11} 97q11 ${mood === "pat" ? -12 : 10} 22 0" fill="none" stroke="#2b3150" stroke-width="4.5" stroke-linecap="round"/>`
    : `<g class="blink"><ellipse cx="${x}" cy="96" rx="11" ry="13" fill="#2b3150"/><ellipse cx="${x}" cy="97" rx="8.5" ry="10.5" fill="#4fb3c8"/><ellipse cx="${x}" cy="97" rx="4.6" ry="8" fill="#1a1e36"/><circle cx="${x + 4}" cy="91" r="3.6" fill="#fff"/></g>`;
  const sad = mood === "hungry" || mood === "miss";
  const k = [0.8, 0.9, 1, 1][age];
  return `<svg viewBox="0 0 240 240" class="pet-svg ${mood}" role="img" aria-label="${esc(pet().name)}"><ellipse cx="120" cy="226" rx="${70 * k}" ry="9" fill="#000" opacity=".12"/>
  <g transform="translate(120 226) scale(${k}) translate(-120 -226)">
    <g class="tail"><path d="M168 205c42 8 58-22 44-50-8-16-26-12-24 4 2 12 12 14 8 24-4 8-16 6-30 4z" fill="#dfe5f0"/><path d="M206 150c-8-10-20-4-18 9 7 0 15-2 18-9z" fill="#5d6680"/><path d="M212 172l-16 2M205 192l-13-9" stroke="#5d6680" stroke-width="5" stroke-linecap="round"/></g>
    <path d="M70 222c-10-52 14-86 50-86s60 34 50 86z" fill="#e9eef6"/><path d="M95 222c-6-38 6-58 25-58s31 20 25 58z" fill="#fff"/>
    ${spot(83, 178, .9, -20)}${spot(80, 202, .9)}${spot(157, 178, .9, 20)}${spot(160, 202, .9)}
    <ellipse cx="97" cy="220" rx="19" ry="10" fill="#fff" stroke="#cdd5e4" stroke-width="2"/><ellipse cx="143" cy="220" rx="19" ry="10" fill="#fff" stroke="#cdd5e4" stroke-width="2"/>
    <path d="M91 218v5M99 218v5M137 218v5M145 218v5" stroke="#b5bfd2" stroke-width="2.4" stroke-linecap="round"/>
    ${age >= 1 ? `<path d="M76 146c26 16 62 16 88 0l3 14c-29 18-65 18-94 0z" fill="#0e9f9a"/><path d="M140 160l18 34 12-8-14-32z" fill="#0b827e"/><path d="M84 157l6 6 6-4 6 7 7-5 7 6 8-6 6 5 7-7 6 4 6-6" fill="none" stroke="#f3c75a" stroke-width="2.6"/>` : ""}
    <g class="pet-head"><circle cx="66" cy="56" r="21" fill="#e9eef6"/><circle cx="66" cy="57" r="12" fill="#f0b9c0"/><circle cx="174" cy="56" r="21" fill="#e9eef6"/><circle cx="174" cy="57" r="12" fill="#f0b9c0"/>
      <path d="M48 98c0-40 32-60 72-60s72 20 72 60c0 34-32 54-72 54s-72-20-72-54z" fill="#e9eef6"/><path d="M78 126c0-17 18-25 42-25s42 8 42 25-20 25-42 25-42-8-42-25z" fill="#fff"/>
      ${age >= 2 ? "" : `<path d="M120 44v15M105 47l3 12M135 47l-3 12" stroke="#5d6680" stroke-width="5" stroke-linecap="round"/>`}${spot(66, 80, .75, -30)}${spot(174, 80, .75, 30)}${spot(61, 112, .6)}${spot(179, 112, .6)}
      ${eye(92)}${eye(148)}${sad ? `<path d="M80 78l18-6M160 78l-18-6" stroke="#5d6680" stroke-width="4" stroke-linecap="round"/>` : ""}
      <ellipse cx="74" cy="120" rx="9" ry="5.5" fill="#f7b7bd" opacity=".75"/><ellipse cx="166" cy="120" rx="9" ry="5.5" fill="#f7b7bd" opacity=".75"/>
      <path d="M111 111h18c2 0 3 2 1 4l-7 7c-2 2-4 2-6 0l-7-7c-2-2-1-4 1-4z" fill="#d9808c"/>
      ${sad ? `<path d="M108 137q12-10 24 0" fill="none" stroke="#2b3150" stroke-width="3.6" stroke-linecap="round"/>` : `<path d="M120 123v5M104 128q8 9 16 0q8 9 16 0" fill="none" stroke="#2b3150" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`}
      <path d="M84 128l-24-3M85 135l-22 5M156 128l24-3M155 135l22 5" stroke="#c3ccdc" stroke-width="2.4" stroke-linecap="round"/>
      ${age >= 2 ? `<path d="M82 47c2-24 18-33 38-33s36 9 38 33c-24-9-52-9-76 0z" fill="${age === 3 ? "#8b1e3f" : "#1f4e9e"}"/><path d="M80 49c26-11 54-11 80 0l1-9c-27-11-55-11-82 0z" fill="#f3c75a"/><path d="M106 31c4-8 10-8 14 0 4-8 10-8 14 0" fill="none" stroke="#f3c75a" stroke-width="3" stroke-linecap="round"/>` : ""}
      ${age === 3 ? `<path d="M120 2l3.6 7.6 8.4 1-6.200 5.800 1.600 8.300-7.400-4.100-7.400 4.100 1.600-8.300-6.200-5.800 8.400-1z" fill="#ffd45e" stroke="#c98d12" stroke-width="1.500"/>` : ""}</g>
  </g>${mood === "sleep" ? `<text x="188" y="52" class="zz">z</text><text x="204" y="34" class="zz b">Z</text>` : ""}</svg>`;
}
function homePet(box) {
  const m = petMood();
  box.innerHTML = `<a class="card pet-home" href="#/pet">${petSvg(petAge(), m)}<div><h2>${esc(pet().name)}</h2><p class="pet-say">${pickOne(t("pt_say")[m])}</p><span class="tag">${t("pt_ages")[petAge()]}</span> <span class="tag">🍖 ${pet().food}</span><p class="small muted" style="margin:10px 0 0">${t("pt_open")} →</p></div></a>`;
}
PAGES.pet = (el) => {
  el.innerHTML = `<div class="page-head"><h1>🐆 ${t("pt_title")}</h1><p>${t("pt_p")}</p></div>
  <div class="grid g2" style="align-items:start"><div class="card pet-room"><p class="pet-say" id="pt-say" aria-live="polite"></p><button class="pet-touch" id="pt-pet" aria-label="${t("pt_pat")}"></button>
    <div class="row" style="justify-content:center"><button class="btn" id="pt-feed">🍖 ${t("pt_feed")}</button><button class="btn ghost" id="pt-pat">🤚 ${t("pt_pat")}</button></div></div>
    <div class="card stack"><div id="pt-info"></div><label class="field"><span>${t("pt_name")}</span><input class="input" id="pt-name" maxlength="16" value="${esc(pet().name)}"></label></div></div>`;
  let back = null;
  const say = (k) => { $("#pt-say").textContent = pickOne(t("pt_say")[k]); };
  const paint = (m) => { $("#pt-pet").innerHTML = petSvg(petAge(), m || petMood()); };
  const info = () => {
    const a = petAge(), nxt = PET_XP[a + 1], sat = petSat();
    $("#pt-info").innerHTML = `<div class="sm-ends"><span class="tag">${t("pt_ages")[a]}</span><span class="tag">🍖 ${t("pt_food")}: ${pet().food}</span></div><div style="margin-top:16px"><b class="small">${t("pt_sat")}: ${sat}%</b><div class="bar"><i style="width:${sat}%"></i></div></div>
      <div style="margin-top:16px"><b class="small">${nxt ? `${t("pt_grow")}: ${nxt - pet().xp} 🍖` : t("pt_max")}</b><div class="bar"><i style="width:${nxt ? ((pet().xp - PET_XP[a]) / (nxt - PET_XP[a])) * 100 : 100}%"></i></div></div>`;
  };
  const react = (k, em) => {
    say(k); paint("pat"); clearTimeout(back);
    for (let i = 0; i < 5; i++) { const h = document.createElement("i"); h.className = "pet-fly"; h.textContent = em; h.style.left = 25 + Math.random() * 50 + "%"; h.style.animationDelay = i * 0.09 + "s"; $("#pt-pet").appendChild(h); }
    back = setTimeout(() => { if ($("#pt-pet")) paint(); }, 1500);
  };
  const pat = () => { petMissed = false; react("pat", "💛"); };
  $("#pt-pet").onclick = $("#pt-pat").onclick = pat;
  $("#pt-feed").onclick = () => {
    const p = pet(); if (p.food < 1) return toast(t("pt_none"));
    const sat = petSat(); if (sat >= 98) return toast(t("pt_full"));
    const was = petAge(); p.food--; p.xp++; p.sat = Math.min(100, sat + 12); p.at = Date.now(); petMissed = false; save();
    react("feed", "🍖"); info();
    if (petAge() > was) { toast(`🐆 ${t("pt_grew")}: ${t("pt_ages")[petAge()].toLowerCase()}`); confetti(); giveBadge("keeper"); }
  };
  $("#pt-name").onchange = (e) => { pet().name = e.target.value.trim() || "Барыс"; save(); };
  say(petMood()); paint(); info();
};
