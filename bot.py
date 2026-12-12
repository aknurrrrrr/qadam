"""Qadam Campus — ИИ-помощник студента КазГАСА в Telegram (версия 2, после тестирования КТ 4).

Разделы:
  ❓ Вопрос          — ИИ отвечает по базе знаний kb.md, под ответом оценка 👍/👎
  🎓 Первокурсникам  — частые темы кнопками
  🔎 Потерянные вещи — фото находки -> ИИ описывает; поиск потерянной вещи -> ИИ подбирает совпадения
  📨 Обращение       — студент пишет проблему, ИИ определяет отдел, обращение получает номер и статус
Администратор (ADMIN_IDS в .env): /setstatus, /requests, /stats.
Запуск: python bot.py
"""
import asyncio
import base64
import hashlib
import html
import io
import json
import logging
import os
import re
import time
from pathlib import Path

from aiogram import Bot, Dispatcher, F
from aiogram.client.default import DefaultBotProperties
from aiogram.filters import Command, CommandStart
from aiogram.types import (
    BotCommand,
    CallbackQuery,
    InlineKeyboardButton,
    InlineKeyboardMarkup,
    KeyboardButton,
    Message,
    ReplyKeyboardMarkup,
)
from openai import AsyncOpenAI

try:
    from dotenv import load_dotenv

    load_dotenv(Path(__file__).parent / ".env")
except ImportError:
    pass

logging.basicConfig(level=logging.INFO)

# ---------- Настройки ----------
TG_TOKEN = os.environ["TG_TOKEN"]
MODEL = os.getenv("OPENAI_MODEL", "gemini-flash-lite-latest")
LOST_PICKUP = os.getenv("LOST_PICKUP", "Чтобы забрать вещь, обратись в АХО (уточни кабинет).")
ADMIN_IDS = {int(x) for x in re.findall(r"\d+", os.getenv("ADMIN_IDS", ""))}

BASE = Path(__file__).parent
DATA = Path(os.getenv("DATA_DIR", BASE / "data"))
DATA.mkdir(parents=True, exist_ok=True)
KB = (BASE / "kb.md").read_text(encoding="utf-8")
LOST_FILE = DATA / "lost.json"
REQ_FILE = DATA / "requests.json"
LOG_FILE = DATA / "log.jsonl"

bot = Bot(TG_TOKEN, default=DefaultBotProperties(parse_mode="HTML"))
dp = Dispatcher()
ai = AsyncOpenAI(
    api_key=os.environ["OPENAI_API_KEY"],
    base_url=os.getenv("OPENAI_BASE_URL") or None,
    timeout=40,
    max_retries=2,
)

# ---------- Промпт ----------
SYSTEM_PROMPT = (
    "Ты Qadam Campus — помощник студента КазГАСА. Отвечай коротко (до 6 предложений) и дружелюбно. "
    "Язык ответа = язык вопроса (русский или казахский). Отвечай только по переданной базе знаний. "
    "Если ответа в базе нет, честно скажи об этом и назови отдел, куда обратиться; не выдумывай "
    "телефоны, кабинеты, суммы и сроки. Фрагменты вида [ЗАПОЛНИТЬ ...] означают, что данных нет. "
    "Если вопрос не про учёбу и кампус, вежливо скажи, что помогаешь только с вопросами КазГАСА. "
    "В ответе по возможности укажи: куда или к кому идти, что взять с собой, сроки. "
    "Не здоровайся в каждом ответе (без «Привет!»), сразу отвечай по делу. "
    "Не используй квадратные скобки [ ] в ответе. Если отвечаешь по-казахски, переводи на казахский и названия "
    "мест (например «оранжевая зона» -> «қызғылт сары аймақ»). "
    "Можно выделять главное **жирным** и делать списки через «•».\n\n"
    "БАЗА ЗНАНИЙ:\n" + KB
)

DEPARTMENTS = ["Деканат", "Офис-регистратор", "Общежитие", "IT-отдел", "Бухгалтерия", "Библиотека", "АХО"]
STATUSES = ["🆕 Принято", "⏳ В работе", "✅ Решено", "❌ Отклонено"]

# ---------- Тексты и кнопки ----------
BTN_ASK = "❓ Вопрос"
BTN_FRESH = "🎓 Первокурсникам"
BTN_LOST = "🔎 Потерянные вещи"
BTN_REQ = "📨 Обращение"
BTN_HELP = "ℹ️ Помощь"

WELCOME = (
    "Привет! 👋 Я <b>Qadam Campus</b> — ИИ-помощник студента КазГАСА.\n\n"
    "❓ <b>Вопрос</b> — подскажу, куда идти и что взять с собой\n"
    "🎓 <b>Первокурсникам</b> — самое важное на первом курсе\n"
    "🔎 <b>Потерянные вещи</b> — сдать находку по фото или найти свою вещь\n"
    "📨 <b>Обращение</b> — оставить заявку в отдел и следить за статусом\n\n"
    "Можно сразу написать вопрос своими словами 👇\n"
    "Сәлем! Сұрағыңызды қазақша да жаза аласыз."
)
HELP = (
    "<b>Что я умею</b>\n"
    "❓ /ask — задать вопрос своими словами\n"
    "🎓 /freshman — раздел для первокурсников\n"
    "🔎 /lost — потерянные и найденные вещи\n"
    "📨 /request — оставить обращение, /status — мои обращения\n"
    "ℹ️ /about — о проекте\n"
    "✖️ /cancel — выйти из текущего действия\n\n"
    "Под каждым ответом ИИ есть 👍/👎 — оцени ответ, это помогает нам улучшать бота."
)
ABOUT = (
    "Qadam Campus — учебный проект команды QadamAI (группа АЖиОЗ 25-11), КазГАСА.\n"
    "ИИ (Google Gemini) отвечает по базе знаний вуза и честно говорит, если данных нет.\n"
    "Это прототип: данные в базе демонстрационные, перед важными действиями уточняй информацию в отделе."
)

FRESHMAN_TOPICS = {
    "portal": ("💻 Портал и расписание", "Как войти в портал и где смотреть расписание?"),
    "dorm": ("🏠 Общежитие", "Как заселиться в общежитие и какие там правила?"),
    "docs": ("📄 Справки", "Как получить справку об обучении и к кому идти?"),
    "card": ("🪪 Студенческий билет", "Как получить или восстановить студенческий билет?"),
    "retake": ("📚 Пересдачи и долги", "Что делать, если у меня задолженность или нужна пересдача?"),
    "pay": ("💳 Оплата обучения", "Как и где оплатить обучение?"),
    "map": ("🗺 Где что находится", "Где находятся деканат, АХО, IT-отдел и библиотека?"),
}

menu_kb = ReplyKeyboardMarkup(
    resize_keyboard=True,
    input_field_placeholder="Напиши вопрос или выбери раздел",
    keyboard=[
        [KeyboardButton(text=BTN_ASK), KeyboardButton(text=BTN_FRESH)],
        [KeyboardButton(text=BTN_LOST), KeyboardButton(text=BTN_REQ)],
        [KeyboardButton(text=BTN_HELP)],
    ],
)

# ---------- Состояние ----------
MODE: dict[int, str] = {}  # ask | lost_found | lost_search | request
HISTORY: dict[int, list] = {}
LAST_TAP: dict[tuple, float] = {}


def load_json(path: Path, default):
    try:
        return json.loads(path.read_text(encoding="utf-8")) if path.exists() else default
    except Exception:
        logging.exception("bad json %s", path)
        return default


def save_json(path: Path, data) -> None:
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(path)


def anon(uid: int) -> str:
    """Обезличенный id пользователя для журнала (персональные данные не храним)."""
    return hashlib.sha256(f"qadam{uid}".encode()).hexdigest()[:10]


def log_event(kind: str, uid: int, **fields) -> int:
    """Журнал для анализа качества ответов. Возвращает номер записи."""
    n = sum(1 for _ in LOG_FILE.open(encoding="utf-8")) + 1 if LOG_FILE.exists() else 1
    rec = {"n": n, "t": time.strftime("%Y-%m-%d %H:%M:%S"), "kind": kind, "user": anon(uid), **fields}
    with LOG_FILE.open("a", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")
    return n


def to_html(text: str) -> str:
    """Markdown от модели (**жирный**, * списки) -> безопасный HTML для Telegram."""
    t = html.escape(re.sub(r"[\[\]]", "", text))
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t, flags=re.S)
    t = re.sub(r"(?m)^\s*[\*\-]\s+", "• ", t)
    t = re.sub(r"(?m)^#+\s*(.+)$", r"<b>\1</b>", t)
    return t.replace("*", "")


def feedback_kb(n: int) -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup(
        inline_keyboard=[[
            InlineKeyboardButton(text="👍 Полезно", callback_data=f"fb:{n}:1"),
            InlineKeyboardButton(text="👎 Не помогло", callback_data=f"fb:{n}:0"),
        ]]
    )


async def send_long(target: Message, text: str, **kw):
    """Telegram ограничивает сообщение 4096 символами — режем по абзацам."""
    parts, cur = [], ""
    for para in text.split("\n"):
        if len(cur) + len(para) > 3800:
            parts.append(cur)
            cur = ""
        cur += para + "\n"
    parts.append(cur)
    for i, p in enumerate(parts):
        await target.answer(p, **(kw if i == len(parts) - 1 else {}))


# ---------- Работа с ИИ ----------
async def ask_ai(uid: int, text: str, keep_history: bool = True) -> str | None:
    hist = HISTORY.setdefault(uid, []) if keep_history else []
    hist.append({"role": "user", "content": text})
    del hist[:-6]
    try:
        r = await ai.chat.completions.create(
            model=MODEL,
            temperature=0.2,
            messages=[{"role": "system", "content": SYSTEM_PROMPT}] + hist,
        )
        answer = (r.choices[0].message.content or "").strip()
    except Exception:
        logging.exception("AI error")
        hist.pop()
        return None
    hist.append({"role": "assistant", "content": answer})
    return answer


async def answer_question(target: Message, uid: int, question: str, title: str = "", keep_history: bool = True):
    await bot.send_chat_action(target.chat.id, "typing")
    wait = await target.answer("⏳ Ищу ответ в базе знаний…")
    t0 = time.time()
    answer = await ask_ai(uid, question, keep_history)
    await wait.delete()
    if answer is None:
        log_event("error", uid, q=question)
        await target.answer("😕 Сейчас ИИ не отвечает. Попробуй ещё раз через минуту.", reply_markup=menu_kb)
        return
    n = log_event("qa", uid, q=question, a=answer, sec=round(time.time() - t0, 1))
    body = (f"<b>{title}</b>\n\n" if title else "") + to_html(answer)
    await send_long(target, body, reply_markup=feedback_kb(n))


async def describe_photo(message: Message) -> str:
    buf = io.BytesIO()
    await bot.download(message.photo[-1], destination=buf)
    b64 = base64.b64encode(buf.getvalue()).decode()
    r = await ai.chat.completions.create(
        model=MODEL,
        messages=[{
            "role": "user",
            "content": [
                {"type": "text", "text": (
                    "Опиши найденную вещь, чтобы владелец мог её узнать: тип, цвет, бренд, "
                    "материал, особые приметы. 1–2 предложения по-русски. "
                    "Не переписывай личные данные с документов и карт.")},
                {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{b64}"}},
            ],
        }],
    )
    return (r.choices[0].message.content or "").strip()


def parse_json(text: str) -> dict:
    m = re.search(r"\{.*\}", text or "", re.S)
    return json.loads(m.group(0)) if m else {}


async def match_lost(query: str, items: list) -> list:
    catalog = "\n".join(f'{i["id"]}: {i["desc"]} (место: {i["place"]})' for i in items)
    r = await ai.chat.completions.create(
        model=MODEL,
        temperature=0,
        messages=[
            {"role": "system", "content": (
                "Ты подбираешь потерянные вещи по каталогу находок. Учитывай синонимы и разные языки "
                "(например «рюкзак» = «сумка-рюкзак», «наушники» = «AirPods»). Верни только JSON "
                '{"ids": [...]} с номерами подходящих вещей (не более 3). Если ничего не подходит, верни {"ids": []}.')},
            {"role": "user", "content": f"Каталог:\n{catalog}\n\nЧто ищет студент: {query}"},
        ],
    )
    ids = {int(x) for x in parse_json(r.choices[0].message.content).get("ids", [])}
    return [i for i in items if i["id"] in ids]


async def classify_request(text: str) -> tuple[str, str]:
    """ИИ определяет отдел и коротко формулирует суть обращения."""
    try:
        r = await ai.chat.completions.create(
            model=MODEL,
            temperature=0,
            messages=[
                {"role": "system", "content": (
                    "Определи, в какой отдел КазГАСА направить обращение студента. Отделы: "
                    + ", ".join(DEPARTMENTS)
                    + '. Верни только JSON {"dept": "<отдел из списка>", "summary": "<суть в 1 предложении>"}.')},
                {"role": "user", "content": text},
            ],
        )
        d = parse_json(r.choices[0].message.content)
        dept = d.get("dept") if d.get("dept") in DEPARTMENTS else "Деканат"
        return dept, d.get("summary") or text[:150]
    except Exception:
        logging.exception("classify error")
        return "Деканат", text[:150]


# ---------- Команды и меню ----------
@dp.message(CommandStart())
@dp.message(Command("menu"))
async def cmd_start(m: Message):
    MODE[m.from_user.id] = "ask"
    log_event("start", m.from_user.id)
    await m.answer(WELCOME, reply_markup=menu_kb)


@dp.message(Command("help"))
@dp.message(F.text == BTN_HELP)
async def cmd_help(m: Message):
    await m.answer(HELP, reply_markup=menu_kb)


@dp.message(Command("about"))
async def cmd_about(m: Message):
    await m.answer(ABOUT)


@dp.message(Command("cancel"))
async def cmd_cancel(m: Message):
    MODE[m.from_user.id] = "ask"
    HISTORY.pop(m.from_user.id, None)
    await m.answer("Ок, отменено. Можешь задать новый вопрос.", reply_markup=menu_kb)


@dp.message(Command("ask"))
@dp.message(F.text == BTN_ASK)
async def open_ask(m: Message):
    MODE[m.from_user.id] = "ask"
    await m.answer(
        "Напиши свой вопрос своими словами, например:\n"
        "• «Куда идти, чтобы получить справку об обучении?»\n"
        "• «Как заселиться в общежитие?»\n"
        "• «Анықтаманы қайдан аламын?»"
    )


@dp.message(Command("freshman"))
@dp.message(F.text == BTN_FRESH)
async def open_fresh(m: Message):
    MODE[m.from_user.id] = "ask"
    kb = InlineKeyboardMarkup(
        inline_keyboard=[[InlineKeyboardButton(text=t, callback_data=f"fr:{k}")] for k, (t, _) in FRESHMAN_TOPICS.items()]
    )
    await m.answer("🎓 <b>Первокурсникам.</b> Выбери тему:", reply_markup=kb)


@dp.callback_query(F.data.startswith("fr:"))
async def on_fresh(cb: CallbackQuery):
    key = cb.data.split(":", 1)[1]
    if key not in FRESHMAN_TOPICS:
        await cb.answer()
        return
    title, question = FRESHMAN_TOPICS[key]
    # защита от двойного нажатия: та же тема в течение 20 секунд не отправляется повторно
    k = (cb.from_user.id, key)
    if time.time() - LAST_TAP.get(k, 0) < 20:
        await cb.answer("Уже отвечаю на эту тему 🙂")
        return
    LAST_TAP[k] = time.time()
    await cb.answer(f"{title}: ищу ответ…")
    await answer_question(cb.message, cb.from_user.id, question, title=title, keep_history=False)


@dp.callback_query(F.data.startswith("fb:"))
async def on_feedback(cb: CallbackQuery):
    _, n, good = cb.data.split(":")
    log_event("rating", cb.from_user.id, ref=int(n), good=good == "1")
    await cb.message.edit_reply_markup(reply_markup=None)
    if good == "1":
        await cb.answer("Спасибо за оценку! 🙌")
    else:
        await cb.answer()
        kb = InlineKeyboardMarkup(inline_keyboard=[[InlineKeyboardButton(text="📨 Оставить обращение в отдел", callback_data="req:new")]])
        await cb.message.answer(
            "Спасибо, учтём 🙏 Попробуй переформулировать вопрос или оставь обращение — его передадут в нужный отдел.",
            reply_markup=kb,
        )


# ---------- Потерянные вещи ----------
@dp.message(Command("lost"))
@dp.message(F.text == BTN_LOST)
async def open_lost(m: Message):
    MODE[m.from_user.id] = "ask"
    kb = InlineKeyboardMarkup(
        inline_keyboard=[
            [InlineKeyboardButton(text="📸 Я нашёл вещь", callback_data="lost:found")],
            [InlineKeyboardButton(text="🔍 Я потерял вещь", callback_data="lost:search")],
            [InlineKeyboardButton(text="📋 Все находки", callback_data="lost:list")],
        ]
    )
    await m.answer("🔎 <b>Потерянные вещи.</b> Что нужно сделать?", reply_markup=kb)


@dp.callback_query(F.data.startswith("lost:"))
async def on_lost(cb: CallbackQuery):
    action = cb.data.split(":", 1)[1]
    await cb.answer()
    if action == "found":
        MODE[cb.from_user.id] = "lost_found"
        await cb.message.answer("📸 Отправь <b>фото</b> найденной вещи, а в подписи к фото напиши, где ты её нашёл.\nОтмена — /cancel")
    elif action == "search":
        MODE[cb.from_user.id] = "lost_search"
        await cb.message.answer("🔍 Опиши потерянную вещь: что это, цвет, особые приметы, где потерял.\nОтмена — /cancel")
    else:
        items = load_json(LOST_FILE, [])
        if not items:
            await cb.message.answer("В базе находок пока пусто.")
            return
        lines = [f"№{i['id']} · {i['date']} · {html.escape(i['desc'][:80])} — <i>{html.escape(i['place'])}</i>" for i in items[-15:]]
        await cb.message.answer("<b>Последние находки:</b>\n\n" + "\n".join(lines) + f"\n\n{html.escape(LOST_PICKUP)}")


@dp.message(F.photo)
async def on_photo(m: Message):
    uid = m.from_user.id
    if MODE.get(uid) != "lost_found":
        kb = InlineKeyboardMarkup(inline_keyboard=[[InlineKeyboardButton(text="📸 Да, сдать находку", callback_data="lost:found")]])
        await m.answer("Это найденная вещь? Нажми кнопку и отправь фото ещё раз.", reply_markup=kb)
        return
    await bot.send_chat_action(m.chat.id, "typing")
    wait = await m.answer("⏳ ИИ рассматривает фото…")
    try:
        desc = await describe_photo(m)
    except Exception:
        logging.exception("Vision error")
        await wait.delete()
        await m.answer("Не удалось разобрать фото. Попробуй отправить его ещё раз.")
        return
    await wait.delete()
    items = load_json(LOST_FILE, [])
    item = {
        "id": (max(i["id"] for i in items) + 1) if items else 1,
        "desc": desc,
        "place": (m.caption or "не указано").strip(),
        "date": time.strftime("%d.%m.%Y"),
        "file_id": m.photo[-1].file_id,
    }
    items.append(item)
    save_json(LOST_FILE, items)
    log_event("lost_found", uid, desc=desc)
    MODE[uid] = "ask"
    await m.answer(
        f"✅ <b>Находка №{item['id']} сохранена.</b> Спасибо!\n\n"
        f"🤖 Описание ИИ: {html.escape(desc)}\n📍 Где найдено: {html.escape(item['place'])}\n📅 {item['date']}\n\n"
        "Отнеси вещь в АХО, чтобы владелец смог её забрать.",
        reply_markup=menu_kb,
    )


# ---------- Обращения и статусы ----------
def my_requests(uid: int) -> list:
    return [r for r in load_json(REQ_FILE, []) if r["uid"] == uid]


async def show_request_menu(target: Message, uid: int):
    MODE[uid] = "request"  # после открытия раздела следующее сообщение сразу становится обращением
    kb = InlineKeyboardMarkup(
        inline_keyboard=[
            [InlineKeyboardButton(text="✍️ Новое обращение", callback_data="req:new")],
            [InlineKeyboardButton(text=f"📋 Мои обращения ({len(my_requests(uid))})", callback_data="req:my")],
        ]
    )
    await target.answer(
        "📨 <b>Обращения.</b> Просто напиши проблему одним сообщением 👇 — ИИ сам определит нужный отдел, "
        "обращение получит номер, а ты сможешь следить за статусом.\nОтмена — /cancel",
        reply_markup=kb,
    )


@dp.message(Command("request"))
@dp.message(F.text == BTN_REQ)
async def open_request(m: Message):
    await show_request_menu(m, m.from_user.id)


@dp.message(Command("status"))
async def cmd_status(m: Message):
    await send_my_requests(m, m.from_user.id)


async def send_my_requests(target: Message, uid: int):
    reqs = my_requests(uid)
    if not reqs:
        await target.answer("У тебя пока нет обращений. Создать: /request")
        return
    lines = [
        f"<b>№{r['id']}</b> · {r['date']} · {r['dept']}\n{html.escape(r['summary'])}\nСтатус: <b>{r['status']}</b>"
        + (f"\n💬 {html.escape(r['reply'])}" if r.get("reply") else "")
        for r in reqs[-10:]
    ]
    await target.answer("📋 <b>Мои обращения</b>\n\n" + "\n\n".join(lines))


@dp.callback_query(F.data.startswith("req:"))
async def on_request(cb: CallbackQuery):
    action = cb.data.split(":", 1)[1]
    await cb.answer()
    if action == "new":
        MODE[cb.from_user.id] = "request"
        await cb.message.answer(
            "✍️ Опиши проблему одним сообщением. Например:\n«Не могу войти в портал, пишет неверный пароль»\nОтмена — /cancel"
        )
    else:
        await send_my_requests(cb.message, cb.from_user.id)


async def create_request(m: Message):
    uid = m.from_user.id
    MODE[uid] = "ask"
    await bot.send_chat_action(m.chat.id, "typing")
    dept, summary = await classify_request(m.text)
    reqs = load_json(REQ_FILE, [])
    req = {
        "id": (max(r["id"] for r in reqs) + 1) if reqs else 1,
        "uid": uid,
        "text": m.text,
        "summary": summary,
        "dept": dept,
        "status": STATUSES[0],
        "reply": "",
        "date": time.strftime("%d.%m.%Y %H:%M"),
    }
    reqs.append(req)
    save_json(REQ_FILE, reqs)
    log_event("request", uid, dept=dept, summary=summary)
    await m.answer(
        f"✅ <b>Обращение №{req['id']} принято</b>\n\n🏢 Отдел: <b>{dept}</b> (определил ИИ)\n"
        f"📝 Суть: {html.escape(summary)}\nСтатус: {req['status']}\n\n"
        "Когда статус изменится, я пришлю уведомление. Проверить: /status",
        reply_markup=menu_kb,
    )
    for admin in ADMIN_IDS:
        try:
            await bot.send_message(
                admin,
                f"📨 Новое обращение №{req['id']} → {dept}\n{html.escape(m.text)}\n\n"
                f"Изменить статус: <code>/setstatus {req['id']} 2 текст ответа</code>\n"
                "(1 Принято, 2 В работе, 3 Решено, 4 Отклонено)",
            )
        except Exception:
            logging.exception("notify admin")


# ---------- Команды администратора ----------
@dp.message(Command("setstatus"))
async def cmd_setstatus(m: Message):
    if m.from_user.id not in ADMIN_IDS:
        return
    parts = (m.text or "").split(maxsplit=3)
    if len(parts) < 3 or not parts[1].isdigit() or parts[2] not in "1234":
        await m.answer("Формат: /setstatus <номер> <1-4> [ответ]\n1 Принято, 2 В работе, 3 Решено, 4 Отклонено")
        return
    reqs = load_json(REQ_FILE, [])
    req = next((r for r in reqs if r["id"] == int(parts[1])), None)
    if not req:
        await m.answer("Обращение не найдено.")
        return
    req["status"] = STATUSES[int(parts[2]) - 1]
    req["reply"] = parts[3] if len(parts) > 3 else req.get("reply", "")
    save_json(REQ_FILE, reqs)
    await m.answer(f"Готово: №{req['id']} → {req['status']}")
    try:
        await bot.send_message(
            req["uid"],
            f"🔔 Статус обращения <b>№{req['id']}</b> изменён: <b>{req['status']}</b>"
            + (f"\n💬 Ответ отдела: {html.escape(req['reply'])}" if req["reply"] else ""),
        )
    except Exception:
        logging.exception("notify user")


@dp.message(Command("requests"))
async def cmd_requests(m: Message):
    if m.from_user.id not in ADMIN_IDS:
        return
    reqs = [r for r in load_json(REQ_FILE, []) if not r["status"].startswith(("✅", "❌"))]
    if not reqs:
        await m.answer("Открытых обращений нет.")
        return
    await send_long(m, "\n\n".join(f"№{r['id']} · {r['dept']} · {r['status']}\n{html.escape(r['text'])}" for r in reqs))


@dp.message(Command("stats"))
async def cmd_stats(m: Message):
    if m.from_user.id not in ADMIN_IDS:
        return
    recs = [json.loads(x) for x in LOG_FILE.open(encoding="utf-8")] if LOG_FILE.exists() else []
    qa = [r for r in recs if r["kind"] == "qa"]
    rat = [r for r in recs if r["kind"] == "rating"]
    good = sum(r["good"] for r in rat)
    avg = sum(r.get("sec", 0) for r in qa) / len(qa) if qa else 0
    await m.answer(
        "📊 <b>Статистика</b>\n"
        f"Пользователей: {len({r['user'] for r in recs})}\n"
        f"Вопросов к ИИ: {len(qa)} (ошибок: {sum(r['kind'] == 'error' for r in recs)})\n"
        f"Среднее время ответа: {avg:.1f} с\n"
        f"Оценок: {len(rat)} — 👍 {good} / 👎 {len(rat) - good}\n"
        f"Находок: {len(load_json(LOST_FILE, []))}, обращений: {len(load_json(REQ_FILE, []))}"
    )


@dp.message(Command("myid"))
async def cmd_myid(m: Message):
    await m.answer(f"Твой Telegram ID: <code>{m.from_user.id}</code>")


# ---------- Текст: вопросы, поиск вещи, обращение ----------
@dp.message(F.text)
async def on_text(m: Message):
    uid = m.from_user.id
    mode = MODE.get(uid, "ask")
    if m.text.startswith("/"):
        await m.answer("Не знаю такой команды 🤔 Список команд: /help", reply_markup=menu_kb)
        return

    if mode == "request":
        await create_request(m)
        return

    if mode == "lost_search":
        MODE[uid] = "ask"
        items = load_json(LOST_FILE, [])
        if not items:
            await m.answer("В базе находок пока пусто. Загляни позже или отнеси вопрос в АХО.")
            return
        await bot.send_chat_action(m.chat.id, "typing")
        try:
            found = await match_lost(m.text, items)
        except Exception:
            logging.exception("Match error")
            await m.answer("Не получилось выполнить поиск. Попробуй ещё раз.")
            return
        log_event("lost_search", uid, q=m.text, found=[i["id"] for i in found])
        if not found:
            await m.answer("Похожих находок пока нет 😔 Загляни позже или опиши вещь подробнее.", reply_markup=menu_kb)
            return
        for it in found:
            await m.answer_photo(
                it["file_id"],
                caption=f"🎯 Возможное совпадение №{it['id']}\n{html.escape(it['desc'])}\n📍 {html.escape(it['place'])}\n"
                f"📅 {it['date']}\n\n{html.escape(LOST_PICKUP)}",
            )
        return

    if mode == "lost_found":
        await m.answer("Жду <b>фото</b> найденной вещи 📸 Для отмены нажми /cancel.")
        return

    await answer_question(m, uid, m.text)


@dp.message()
async def on_other(m: Message):
    await m.answer("Я понимаю текст и фото 🙂 Напиши вопрос словами или выбери раздел в меню.", reply_markup=menu_kb)


# ---------- Запуск ----------
def single_instance_lock():
    """Не даём запустить вторую копию бота: две копии отвечают дважды и мешают друг другу."""
    import fcntl
    f = open(DATA / "bot.lock", "w")
    try:
        fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except OSError:
        raise SystemExit("❌ Бот уже запущен в другом окне. Сначала остановите его (Ctrl+C), потом запускайте заново.")
    return f


async def setup_commands():
    await bot.set_my_commands(
        [
            BotCommand(command="start", description="Запустить бота и показать меню"),
            BotCommand(command="ask", description="Задать вопрос ИИ-помощнику"),
            BotCommand(command="freshman", description="Раздел для первокурсников"),
            BotCommand(command="lost", description="Потерянные и найденные вещи"),
            BotCommand(command="request", description="Оставить обращение в отдел"),
            BotCommand(command="status", description="Мои обращения и статусы"),
            BotCommand(command="help", description="Что умеет бот"),
            BotCommand(command="about", description="О проекте"),
            BotCommand(command="cancel", description="Отменить текущее действие"),
        ]
    )


async def main():
    await setup_commands()
    base = os.getenv("WEBHOOK_BASE") or os.getenv("RENDER_EXTERNAL_URL")
    if base:
        await run_webhook(base.rstrip("/"))
        return
    # Локальный запуск: если бот уже работает на сервере (webhook), не перехватываем его
    info = await bot.get_webhook_info()
    if info.url and os.getenv("FORCE_LOCAL") != "1":
        raise SystemExit("ℹ️ Бот уже работает на сервере (Render). Локально запускать не нужно.\n"
                         "Если всё же нужно — FORCE_LOCAL=1 python bot.py (сервер перестанет получать сообщения).")
    await bot.delete_webhook(drop_pending_updates=False)
    await dp.start_polling(bot)


async def run_webhook(base: str):
    """Режим сервера (Render): Telegram сам присылает сообщения на наш адрес."""
    from aiohttp import web
    from aiogram.webhook.aiohttp_server import SimpleRequestHandler, setup_application

    secret = hashlib.sha256(TG_TOKEN.encode()).hexdigest()[:32]
    app = web.Application()
    SimpleRequestHandler(dispatcher=dp, bot=bot, secret_token=secret).register(app, path="/tg")

    async def health(request):
        return web.Response(text="Qadam Campus bot is running")

    app.router.add_get("/", health)
    setup_application(app, dp, bot=bot)
    await bot.set_webhook(f"{base}/tg", secret_token=secret, drop_pending_updates=False)
    runner = web.AppRunner(app)
    await runner.setup()
    await web.TCPSite(runner, "0.0.0.0", int(os.getenv("PORT", "10000"))).start()
    logging.info("Webhook mode: %s/tg", base)
    await asyncio.Event().wait()


if __name__ == "__main__":
    _lock = single_instance_lock()
    asyncio.run(main())
