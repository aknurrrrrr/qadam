/* Qadam — оформление «Дорога через степь»: живая картина на главной, путь студента и барс, который по нему идёт. */
"use strict";

THEMES.unshift({ id: "road", name: { ru: "Дорога", kz: "Жол" }, need: 0, c: ["#a6dfe0", "#0b726e", "#f3b93c"] });
if (!store.get("look.road", false)) { // один раз включаем новый стиль тем, кто не выбирал тему сам
  store.set("look.road", true);
  if (P.theme === "light") { P.theme = "road"; save(); }
}
DEFAULT.theme = "road";

Object.assign(I18N.ru, {
  rd_next: "Следующая остановка", rd_go: "Идти дальше", rd_all: "Весь путь пройден! Можно вернуться на любую остановку.", rd_map: "Твой путь студента",
  rd_s: ["Чек-лист", "Вопрос ИИ", "Квиз", "GPA и план", "Собеседование"],
  rd_how: ["Отметь три дела первокурсника.", "Задай Qadam AI любой вопрос.", "Пройди один квиз.", "Посчитай GPA или составь план к экзамену.", "Пройди пробное собеседование."],
});
Object.assign(I18N.kz, {
  rd_next: "Келесі аялдама", rd_go: "Әрі қарай жүру", rd_all: "Жол толық өтілді! Кез келген аялдамаға қайта алуға болады.", rd_map: "Студент жолың",
  rd_s: ["Чек-парақ", "ЖИ-ге сұрақ", "Квиз", "GPA және жоспар", "Сұхбат"],
  rd_how: ["Бірінші курстың үш ісін белгіле.", "Qadam AI-ға кез келген сұрақ қой.", "Бір квиз өт.", "GPA есепте немесе емтиханға жоспар құр.", "Сынақ сұхбатынан өт."],
});

// остановка считается пройденной, когда студент действительно что-то сделал в этом разделе
const ROAD = [
  { to: "freshman", em: "🎓", k: "p1", done: () => Object.values(P.checklist).filter(Boolean).length >= 3 },
  { to: "chat", em: "💬", k: "p2", done: () => P.stats.q > 0 },
  { to: "study", em: "📚", k: "p3", done: () => P.stats.quiz > 0 },
  { to: "gpa", em: "📊", k: "p4", done: () => P.badges.includes("analyst") || P.badges.includes("planner") },
  { to: "career", em: "💼", k: "p5", done: () => P.badges.includes("pro") },
];
const roadAt = () => { const i = ROAD.findIndex((s) => !s.done()); return i < 0 ? ROAD.length : i; };
function roadTime() {
  if (["dark", "neon", "space", "almaty"].includes(P.theme)) return "night";
  const h = new Date().getHours();
  return h >= 21 || h < 5 ? "night" : h < 8 ? "dawn" : h >= 17 ? "dusk" : "day";
}

const yurt = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="50" cy="70" rx="62" ry="6" class="shade"/>
  <path d="M4 70V36h92v34z" fill="#fffaf0"/><path d="M0 38C10 14 30 4 50 2c20 2 40 12 50 36z" fill="#f3e6cd"/><path d="M50 2C38 10 32 22 30 38h40C68 22 62 10 50 2z" fill="#fffaf0"/>
  <path d="M0 36h100v9H0z" fill="#8f2d2a"/><path d="M4 45l7-8 7 8 7-8 7 8 7-8 7 8 7-8 7 8 7-8 7 8 7-8 7 8 7-8" fill="none" stroke="#f3b93c" stroke-width="2.4"/>
  <path d="M38 70V46h24v24z" fill="#8f2d2a"/><path d="M41 70V49h18v21z" class="door"/><path d="M36 5q14-10 28 0" fill="none" stroke="#8f2d2a" stroke-width="5" stroke-linecap="round"/></g>`;
const sheep = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M8 18v9M14 19v9M26 19v9M32 18v9" stroke="#3a2f2a" stroke-width="3"/><path d="M5 14a8 8 0 0 1 7-11 9 9 0 0 1 15-1 8 8 0 0 1 9 8 7 7 0 0 1-5 11H10a7 7 0 0 1-5-7z" class="wool"/><ellipse cx="39" cy="11" rx="6" ry="5" fill="#3a2f2a"/></g>`;
const cloud = (x, y, k, c) => `<g class="cloud ${c}"><path transform="translate(${x} ${y}) scale(${k})" d="M14 34a14 14 0 0 1 3-27 22 22 0 0 1 40-3 16 16 0 0 1 25 10 11 11 0 0 1-2 20z"/></g>`;
// конечная остановка — город: Байтерек и дома на горизонте
const city = (x, y, k) => `<g class="city" transform="translate(${x} ${y}) scale(${k})"><path d="M0 100V52h20v48zM24 100V30h22v70zM50 100V62h18v38zM112 100V40h20v60zM136 100V58h24v42zM164 100V22l10-10 10 10v78z"/><path d="M86 100l3-50-9-20h20l-9 20 3 50z"/><circle cx="90" cy="24" r="11" class="gold"/><g class="win"><path d="M4 60h4v5h-4zM12 72h4v5h-4zM29 40h4v5h-4zM38 54h4v5h-4zM29 68h4v5h-4zM55 72h4v5h-4zM117 50h4v5h-4zM124 66h4v5h-4zM142 68h4v5h-4zM150 80h4v5h-4zM170 36h4v5h-4zM176 52h4v5h-4zM170 70h4v5h-4z"/></g></g>`;
const sun = (x, y, r) => `<g class="sun" transform="translate(${x} ${y})"><g class="rays">${[...Array(24)].map((_, i) => `<path d="M0 ${-r - 10}l4 -9 -4 -13 -4 13z" transform="rotate(${i * 15})"/>`).join("")}</g><circle r="${r}"/></g>
  <g class="moon" transform="translate(${x} ${y})"><path d="M8 ${-r}A${r} ${r} 0 1 0 ${r} 10 ${r * 0.8} ${r * 0.8} 0 0 1 8 ${-r}z"/></g>`;
const stars = (w, h, n) => `<g class="stars">${[...Array(n)].map((_, i) => `<circle cx="${Math.round((Math.sin(i * 12.99) * 43758.5 % 1 + 1) % 1 * w)}" cy="${Math.round((Math.sin(i * 78.23 + 4) * 24634.6 % 1 + 1) % 1 * h)}" r="${i % 4 ? 1.4 : 2.4}" style="animation-delay:${(i % 7) * 0.5}s"/>`).join("")}</g>`;
const eagle = (x, y, k) => `<g class="eagle"><path transform="translate(${x} ${y}) scale(${k})" d="M0 0c16-10 32-8 44 6C56-8 72-10 88 0 72-2 60 6 52 18l-3 10-5-5-5 5-3-10C28 6 16-2 0 0z"/></g>`;
const grass = (pts) => `<path class="grass" d="${pts.map(([x, y]) => `M${x} ${y}l-5-11M${x} ${y}v-15M${x} ${y}l6-10`).join("")}"/>`;

const SCENES = {
  wide: {
    vb: [1200, 588], pts: [[142, 470], [372, 478], [612, 446], [842, 424], [1062, 398]], pet: 104, back: 74, r: 27,
    road: "M-30 520C40 500 80 468 150 470S300 512 392 474 520 424 620 448 760 462 850 422 980 380 1060 398 1180 372 1240 340",
    back1: () => `${stars(1200, 260, 46)}${sun(1040, 96, 44)}${cloud(620, 60, 1.25, "a")}${cloud(860, 150, 0.8, "b")}${cloud(560, 176, 0.7, "c")}${eagle(720, 150, 0.62)}
      <path class="m1" d="M0 360L90 312l70 26 120-92 90 66 110-116 96 92 70-52 104 78 96-128 112 124 74-58 110 82 58-30V430H0z"/>
      <path class="snow far" d="M480 196l35 34-15-2-10 12-13-12-15 10-14-8zM846 186l36 40-17-2-10 13-13-12-14 10-12-9zM280 246l30 22-16-1-11 9-12-9-20 1z"/>
      <path class="m2" d="M0 384l130-42 96 32 140-84 116 72 126-134 118 116 88-54 130 80 110-88 146 84V440H0z"/>
      <path class="snow" d="M608 228l58 57-22-5-14 18-20-20-19 24-10-22-22 8zM366 290l38 24-17-1-13 13-15-14-19 6zM832 290l32 20-17 1-10 11-12-12-16 6z"/>
      ${city(972, 270, 1)}<path class="h1" d="M0 392c130-40 240-22 380-10s250-44 420-30 260 22 400-16v240H0z"/>${yurt(232, 332, 0.86)}${yurt(330, 352, 0.62)}${sheep(470, 372, 0.8)}${sheep(512, 384, 0.95)}${sheep(446, 392, 0.9)}
      <path class="h2" d="M0 436c180-52 330 14 520-22s360-44 680-52v220H0z"/>`,
    front: () => `<path class="h3" d="M0 540c200-34 420-2 640-20s380-14 560-34v130H0z"/>${grass([[60, 548], [260, 540], [286, 546], [520, 532], [742, 538], [770, 530], [960, 520], [1130, 512]])}`,
  },
  tall: {
    vb: [390, 690], pts: [[78, 600], [306, 520], [86, 424], [302, 336], [112, 254]], pet: 58, back: 58, r: 25,
    road: "M150 720C140 660 50 640 80 598S320 580 306 520 60 486 86 424 316 396 302 336 88 316 112 254 220 214 268 196",
    back1: () => `${stars(390, 150, 24)}${sun(318, 62, 30)}${cloud(30, 44, 0.8, "a")}${cloud(180, 96, 0.55, "b")}${eagle(150, 56, 0.4)}
      <path class="m1" d="M0 190l54-40 40 22 74-72 60 58 44-30 52 44 66-26v90H0z"/><path class="m2" d="M0 206l66-34 48 18 80-62 64 56 50-26 82 44v50H0z"/><path class="snow" d="M194 128l33 29-14-2-9 10-12-10-13 12-8-10-12 3z"/>
      ${city(232, 122, 0.8)}<path class="h1" d="M0 206c90-26 150-6 230-10s110-16 160-8v512H0z"/>${yurt(20, 178, 0.5)}<path class="h2" d="M0 372c120-40 220 20 390-24v350H0z"/>${yurt(292, 420, 0.62)}${sheep(14, 478, 0.8)}${sheep(48, 494, 0.95)}`,
    front: () => `<path class="h3" d="M0 664c130-24 250 12 390-14v50H0z"/>${grass([[20, 540], [356, 610], [210, 650], [40, 668], [340, 300], [180, 372]])}`,
  },
};

function roadScene(box) {
  const at = roadAt(), end = at >= ROAD.length, cur = ROAD[Math.min(at, ROAD.length - 1)], into = P.steps % 50;
  const kind = matchMedia("(max-width: 760px)").matches ? "tall" : "wide", S = SCENES[kind], [W, H] = S.vb;
  box.className = "road " + kind; box.dataset.t = roadTime();
  box.innerHTML = `<div class="road-head"><h1>${t("hi")}, ${esc(P.name || "студент")}!</h1>
    <p>${end ? t("rd_all") : `${t("rd_next")}: <b>${t(cur.k)}</b>. ${t("rd_how")[at]}`}</p>
    <div class="row"><a class="btn" href="#/${end ? "live" : cur.to}">${end ? "📱 " + t("n_live") : t("rd_go") + " →"}</a><a class="btn ghost" href="#/chat">${t("ask_ai")}</a></div>
    <div class="road-lvl"><b>${t("level")} ${level()}, ${levelName()}</b><div class="bar"><i style="width:${into * 2}%"></i></div><span>${50 - into} 👣 ${t("to_next")}</span></div></div>
  <svg class="road-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="${t("rd_map")}">${S.back1()}
    <path class="way-edge" d="${S.road}"/><path class="way" d="${S.road}"/><path class="way-dash" d="${S.road}"/><path class="way-done" d="${S.road}"/>
    ${S.front()}<g class="stops"></g><g class="walker"></g></svg><div class="orn"></div>`;

  const path = $(".way", box), len = path.getTotalLength(), pt = (l) => path.getPointAtLength(l);
  const near = ([x, y]) => { let best = 0, d = 1e9; for (let l = 0; l <= len; l += 3) { const p = pt(l), q = (p.x - x) ** 2 + (p.y - y) ** 2; if (q < d) { d = q; best = l; } } return best; };
  const L0 = S.pts.map(near), wide = kind === "wide", pw = wide ? 150 : 140;
  $(".stops", box).innerHTML = ROAD.map((s, i) => {
    const p = pt(L0[i]), ok = s.done(), left = p.x < W / 2;
    const bx = wide ? -pw / 2 : left ? S.r + 8 : -S.r - 8 - pw, by = wide ? S.r + 10 : -40;
    return `<a href="#/${s.to}" class="stop ${ok ? "done" : ""} ${i === at ? "now" : ""}" transform="translate(${p.x} ${p.y})" aria-label="${i + 1}. ${t(s.k)}: ${t("rd_s")[i]}">
      <g class="hop">${i === at ? `<circle class="pulse" r="${S.r + 4}"/>` : ""}<circle class="felt" r="${S.r + 5}"/><circle class="stitch" r="${S.r}"/><text class="ic" y="9">${s.em}</text>${ok ? `<g transform="translate(${S.r - 3} ${-S.r + 3})"><circle class="ok" r="11"/><path d="M-5 0l4 4 7-8" class="tick"/></g>` : ""}
      <rect class="board" x="${bx}" y="${by}" width="${pw}" height="48" rx="8"/><text class="tt" x="${bx + pw / 2}" y="${by + 21}">${t(s.k)}</text><text class="ss" x="${bx + pw / 2}" y="${by + 38}">${t("rd_s")[i]}</text></g></a>`;
  }).join("");

  // барс идёт от прошлой остановки к текущей
  const stand = (i) => (wide || !i ? Math.max(24, L0[i] - S.back) : (L0[i - 1] + L0[i]) / 2); // на телефоне барс стоит между остановками, чтобы не закрывать таблички
  const target = end ? Math.min(len - 40, L0[4] + (wide ? 92 : 74)) : stand(at), was = store.get("road.at", -1);
  const from = was < 0 ? 0 : was >= ROAD.length ? target : stand(was);
  store.set("road.at", at);
  const done = $(".way-done", box), wk = $(".walker", box), z = S.pet;
  wk.innerHTML = `<g class="step">${petSvg(petAge(), petMood()).replace('class="pet-svg', `width="${z}" height="${z}" x="${-z / 2}" y="${-z * 0.94}" class="pet-mini`)}</g>`;
  const put = (l) => { const p = pt(l); wk.setAttribute("transform", `translate(${p.x} ${p.y})`); done.style.strokeDasharray = `${l} ${len}`; };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || Math.abs(target - from) < 5 || document.hidden) return put(target);
  put(from); wk.classList.add("go");
  const t0 = performance.now(), ms = Math.min(3200, 900 + Math.abs(target - from) * 4);
  (function tick(now) {
    if (!document.contains(box)) return;
    const k = Math.max(0, Math.min(1, (now - t0) / ms)), e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
    put(from + (target - from) * e);
    if (k < 1) requestAnimationFrame(tick); else wk.classList.remove("go");
  })(t0);
}
// при повороте телефона перерисовываем картину
matchMedia("(max-width: 760px)").addEventListener("change", () => { const r = $("#road"); if (r) roadScene(r); });
