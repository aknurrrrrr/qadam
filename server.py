"""Qadam — учебный ИИ-портал для студентов Казахстана: сайт + Telegram-бот в одной программе.

Запуск локально:  python server.py         -> сайт http://localhost:8080 + бот (polling)
На сервере (Render): python server.py      -> сайт и бот (webhook) на одном адресе
Логика бота — в bot.py, здесь — сайт и его API.
"""
import asyncio
import base64
import hashlib
import json
import logging
import os
import re
import sys
import time
from pathlib import Path

from aiohttp import web

import bot as B  # Telegram-бот, общий ИИ-клиент, база знаний КазГАСА и хранилища
import fun  # живая викторина и стена поддержки

SITE = B.BASE / "site"
KB_KZ = (B.BASE / "kb_kz.md").read_text(encoding="utf-8")
LOST_IMG = B.DATA / "lost_img"
LOST_IMG.mkdir(parents=True, exist_ok=True)
DAILY_FILE = B.DATA / "daily.json"

UNIVERSITIES = {
    "kazgasa": "КазГАСА (Казахская головная архитектурно-строительная академия)",
    "kaznu": "КазНУ им. аль-Фараби",
    "enu": "ЕНУ им. Л. Н. Гумилёва",
    "satbayev": "Satbayev University (КазНИТУ им. Сатпаева)",
    "kbtu": "КБТУ",
    "nu": "Назарбаев Университет",
    "aitu": "Astana IT University",
    "iitu": "МУИТ (IITU)",
    "sdu": "SDU University",
    "almau": "AlmaU",
    "narxoz": "Narxoz University",
    "kimep": "KIMEP University",
    "kaznmu": "КазНМУ им. Асфендиярова",
    "karu": "КарУ им. Букетова",
    "auezov": "ЮКУ им. М. Ауэзова",
    "other": "другой вуз Казахстана",
}

STYLE = (
    "Отвечай коротко (до 7 предложений) и дружелюбно, сразу по делу, без «Привет!». "
    "Язык ответа = язык вопроса (русский или казахский). Не используй квадратные скобки. "
    "Можно выделять главное **жирным** и делать списки через «•». "
)


def chat_prompt(uni: str) -> str:
    if uni == "kazgasa":
        return B.SYSTEM_PROMPT
    name = UNIVERSITIES.get(uni, UNIVERSITIES["other"])
    return (
        f"Ты Qadam AI — помощник студентов вузов Казахстана. Студент учится в вузе: {name}. "
        + STYLE
        + "Отвечай про учёбу, студенческую жизнь, правила высшего образования РК, сессию, гранты, стипендии, "
        "общежития, карьеру. Используй общую базу знаний ниже и свои общие знания о вузах Казахстана. "
        "Не выдумывай кабинеты, телефоны, точные суммы и даты конкретного вуза: если правило может отличаться "
        "в разных вузах, так и скажи и посоветуй, куда обратиться в своём вузе (офис регистратора, деканат, "
        "сайт или портал вуза). На вопросы не про учёбу и студенческую жизнь вежливо отвечай, что помогаешь со "
        "студенческими вопросами, но с учёбой по любому предмету помогать можно.\n\nОБЩАЯ БАЗА ЗНАНИЙ:\n" + KB_KZ
    )


# ---------- общие помощники ----------
HISTORY: dict[str, list] = {}
HITS: dict[str, list] = {}


def client_id(data) -> str:
    cid = str(data.get("cid", ""))
    if not re.fullmatch(r"[a-zA-Z0-9_-]{6,40}", cid):
        raise web.HTTPBadRequest(text="bad client id")
    return "web:" + cid


def too_many(request, limit=30, window=600) -> bool:
    """Простая защита от спама: не более limit ИИ-запросов за window секунд с одного адреса."""
    ip = request.headers.get("X-Forwarded-For", request.remote or "?").split(",")[0].strip()
    now = time.time()
    hits = [t for t in HITS.get(ip, []) if now - t < window]
    HITS[ip] = hits + [now]
    return len(hits) >= limit


async def llm(system: str, user: str, temperature=0.3, history=None) -> str:
    r = await B.ai.chat.completions.create(
        model=B.MODEL,
        temperature=temperature,
        messages=[{"role": "system", "content": system}] + (history or []) + [{"role": "user", "content": user}],
    )
    return (r.choices[0].message.content or "").strip()


def clean(text: str) -> str:
    return re.sub(r"[\[\]]", "", text or "")


def lang_rule(lang: str) -> str:
    return "Пиши на казахском языке." if lang == "kz" else "Пиши на русском языке."


async def body(request) -> dict:
    try:
        return await request.json()
    except Exception:
        raise web.HTTPBadRequest(text="bad json")


def err(msg="ИИ сейчас не отвечает, попробуй через минуту", status=503):
    return web.json_response({"error": msg}, status=status)


# ---------- API: чат ----------
async def api_chat(request):
    d = await body(request)
    uid = client_id(d)
    q = str(d.get("q", "")).strip()[:2000]
    uni = d.get("uni", "other")
    if not q:
        return err("Пустой вопрос", 400)
    if too_many(request):
        return err("Слишком много вопросов подряд, передохни пару минут 🙂", 429)
    key = f"{uid}:{uni}"
    hist = HISTORY.setdefault(key, [])
    t0 = time.time()
    try:
        answer = await llm(chat_prompt(uni), q, 0.2, hist[-6:])
    except Exception:
        logging.exception("web chat")
        B.log_event("error", uid, q=q, src="web")
        return err()
    hist += [{"role": "user", "content": q}, {"role": "assistant", "content": answer}]
    del hist[:-8]
    n = B.log_event("qa", uid, q=q, a=answer, sec=round(time.time() - t0, 1), src="web", uni=uni)
    return web.json_response({"answer": clean(answer), "n": n})


async def api_feedback(request):
    d = await body(request)
    B.log_event("rating", client_id(d), ref=int(d.get("n", 0)), good=bool(d.get("good")), src="web")
    return web.json_response({"ok": True})


async def api_meta(request):
    return web.json_response({
        "universities": UNIVERSITIES,
        "freshman_kazgasa": {k: {"title": t, "q": q} for k, (t, q) in B.FRESHMAN_TOPICS.items()},
        "telegram": "https://t.me/QadamCampusKazGASA_bot",
    })


async def api_stats(request):
    recs = [json.loads(x) for x in B.LOG_FILE.open(encoding="utf-8")] if B.LOG_FILE.exists() else []
    rat = [r for r in recs if r["kind"] == "rating"]
    good = sum(r["good"] for r in rat)
    return web.json_response({
        "questions": sum(r["kind"] == "qa" for r in recs),
        "users": len({r["user"] for r in recs}),
        "useful": round(100 * good / len(rat)) if rat else 100,
        "quizzes": sum(r["kind"] == "quiz" for r in recs),
        "lost": len(B.load_json(B.LOST_FILE, [])),
    })


# ---------- API: ИИ-тренер к сессии ----------
async def api_quiz(request):
    d = await body(request)
    uid = client_id(d)
    src = str(d.get("text", "")).strip()[:12000]
    n = max(3, min(int(d.get("n", 5)), 10))
    if len(src) < 3:
        return err("Напиши тему или вставь конспект", 400)
    if too_many(request):
        return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
    system = (
        "Ты составляешь учебный тест для студента. " + lang_rule(d.get("lang")) + " "
        f"Сделай {n} вопросов с 4 вариантами ответа, ровно один верный, варианты правдоподобные. "
        "Вопросы проверяют понимание, а не мелкие детали. Если дан конспект — строго по нему, если дана тема — "
        "по общеизвестным фактам. Верни только JSON: "
        '{"title": "<тема коротко>", "questions": [{"q": "...", "options": ["...","...","...","..."], '
        '"correct": <индекс 0-3>, "explain": "<почему так, 1 предложение>"}]}'
    )
    try:
        data = B.parse_json(await llm(system, src, 0.4))
        qs = [q for q in data.get("questions", []) if len(q.get("options", [])) == 4 and q.get("correct") in (0, 1, 2, 3)]
    except Exception:
        logging.exception("quiz")
        return err()
    if not qs:
        return err("Не получилось составить тест, попробуй переформулировать тему")
    B.log_event("quiz", uid, topic=data.get("title", src[:60]), n=len(qs), src="web")
    return web.json_response({"title": clean(data.get("title", "")), "questions": qs})


async def api_explain(request):
    d = await body(request)
    uid = client_id(d)
    topic = str(d.get("text", "")).strip()[:12000]
    if not topic:
        return err("Напиши тему", 400)
    if too_many(request):
        return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
    system = (
        "Ты лучший преподаватель, который объясняет сложное очень просто, как другу. " + lang_rule(d.get("lang")) + " "
        "Структура: 1) суть в одном предложении; 2) простое объяснение (3–5 предложений); 3) пример из жизни; "
        "4) **Запомни:** 2–3 ключевых пункта списком через «•». Без квадратных скобок. "
        "Если дан длинный текст лекции — сначала одной строкой скажи, о чём лекция, затем объясни 3–5 главных идей по этой структуре."
    )
    try:
        text = await llm(system, topic, 0.4)
    except Exception:
        logging.exception("explain")
        return err()
    B.log_event("explain", uid, topic=topic[:80], src="web")
    return web.json_response({"answer": clean(text)})


async def api_plan(request):
    d = await body(request)
    uid = client_id(d)
    subject = str(d.get("subject", "")).strip()[:300]
    date = str(d.get("date", ""))[:10]
    hours = max(1, min(int(d.get("hours", 2) or 2), 12))
    topics = str(d.get("topics", "")).strip()[:2000]
    if not subject or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date):
        return err("Укажи предмет и дату экзамена", 400)
    if too_many(request):
        return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
    today = time.strftime("%Y-%m-%d")
    system = (
        "Ты составляешь реалистичный план подготовки к экзамену. " + lang_rule(d.get("lang")) + " "
        "Распредели темы по дням от сегодня до дня перед экзаменом, последний день — повторение и пробный тест. "
        "Учитывай отдых. Если дней больше 14, группируй по неделям. Верни только JSON: "
        '{"tips": ["<совет>", "<совет>"], "days": [{"date": "ДД.ММ", "task": "<что делать>", "minutes": <число>}]}'
    )
    user = f"Сегодня {today}. Предмет: {subject}. Экзамен: {date}. В день есть {hours} ч. Темы: {topics or 'определи основные темы сам'}."
    try:
        data = B.parse_json(await llm(system, user, 0.3))
    except Exception:
        logging.exception("plan")
        return err()
    if not data.get("days"):
        return err("Не получилось составить план, проверь дату")
    B.log_event("plan", uid, subject=subject, src="web")
    return web.json_response(data)


async def api_gpa(request):
    d = await body(request)
    uid = client_id(d)
    if too_many(request):
        return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
    rows = d.get("rows", [])[:30]
    lines = "\n".join(f"{r.get('name') or 'предмет'}: {r.get('score')} баллов, {r.get('credits')} кредитов, оценка {r.get('letter')}" for r in rows)
    system = (
        "Ты академический консультант студента вуза Казахстана (кредитная система, буквенные оценки, GPA 4.0). "
        + lang_rule(d.get("lang")) + " " + STYLE +
        "По оценкам студента: 1) кратко оцени результат; 2) скажи, есть ли риск для стипендии (обычно её получают "
        "обучающиеся по гранту без оценок ниже B-, то есть без C и D; правила вуза могут отличаться); "
        "3) какой предмет сильнее всего тянет GPA вниз и что сделать; 4) один мотивирующий совет. "
        "Общая база знаний:\n" + KB_KZ
    )
    try:
        text = await llm(system, f"GPA: {d.get('gpa')}. Грант: {'да' if d.get('grant') else 'нет/не знаю'}.\n{lines}", 0.3)
    except Exception:
        logging.exception("gpa")
        return err()
    B.log_event("gpa", uid, gpa=d.get("gpa"), src="web")
    return web.json_response({"answer": clean(text)})


# ---------- API: вопрос дня ----------
async def api_daily(request):
    lang = "kz" if request.query.get("lang") == "kz" else "ru"
    day = time.strftime("%Y-%m-%d")
    cache = B.load_json(DAILY_FILE, {})
    key = f"{day}:{lang}"
    if key not in cache:
        recent = [v["q"] for k, v in cache.items() if k.endswith(lang)][-20:]
        system = (
            "Придумай один интересный вопрос дня для студентов Казахстана с 4 вариантами ответа. " + lang_rule(lang) + " "
            "Чередуй темы: наука, история и культура Казахстана, география, технологии, учёба и продуктивность, "
            "интересные факты. Вопрос должен быть проверяемым фактом, без спорных тем. "
            "Не повторяй вопросы: " + "; ".join(recent) + ". Верни только JSON: "
            '{"q": "...", "options": ["...","...","...","..."], "correct": <0-3>, "fact": "<интересное пояснение 1-2 предложения>"}'
        )
        try:
            data = B.parse_json(await llm(system, f"Дата: {day}", 0.9))
            assert len(data["options"]) == 4 and data["correct"] in (0, 1, 2, 3)
        except Exception:
            logging.exception("daily")
            return err()
        cache[key] = data
        B.save_json(DAILY_FILE, cache)
    return web.json_response({"date": day, **cache[key]})


# ---------- API: потерянные вещи ----------
async def describe_bytes(raw: bytes) -> str:
    b64 = base64.b64encode(raw).decode()
    r = await B.ai.chat.completions.create(
        model=B.MODEL,
        messages=[{"role": "user", "content": [
            {"type": "text", "text": (
                "Опиши найденную вещь, чтобы владелец мог её узнать: тип, цвет, бренд, материал, особые приметы. "
                "1–2 предложения по-русски. Не переписывай личные данные с документов и карт.")},
            {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{b64}"}},
        ]}],
    )
    return (r.choices[0].message.content or "").strip()


def public_item(i: dict) -> dict:
    return {k: i.get(k) for k in ("id", "desc", "place", "date", "uni")} | {"photo": f"/api/lost/{i['id']}/photo"}


async def api_lost_list(request):
    items = B.load_json(B.LOST_FILE, [])
    uni = request.query.get("uni")
    if uni and uni != "all":
        items = [i for i in items if i.get("uni", "kazgasa") == uni]
    return web.json_response([public_item(i) for i in reversed(items[-60:])])


async def api_lost_photo(request):
    iid = int(request.match_info["id"])
    path = LOST_IMG / f"{iid}.jpg"
    if not path.exists():
        item = next((i for i in B.load_json(B.LOST_FILE, []) if i["id"] == iid), None)
        if not item or not item.get("file_id"):
            raise web.HTTPNotFound()
        await B.bot.download(item["file_id"], destination=path)  # находка из Telegram
    return web.FileResponse(path, headers={"Cache-Control": "public, max-age=86400"})


async def api_lost_add(request):
    form = await request.post()
    uid = client_id(form)
    photo = form.get("photo")
    if photo is None or not hasattr(photo, "file"):
        return err("Добавь фото", 400)
    raw = photo.file.read()
    if len(raw) > 6_000_000:
        return err("Фото слишком большое", 400)
    if too_many(request):
        return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
    try:
        desc = await describe_bytes(raw)
    except Exception:
        logging.exception("web vision")
        return err("Не удалось разобрать фото, попробуй другое")
    items = B.load_json(B.LOST_FILE, [])
    item = {
        "id": (max(i["id"] for i in items) + 1) if items else 1,
        "desc": desc,
        "place": (str(form.get("place", "")).strip() or "не указано")[:200],
        "date": time.strftime("%d.%m.%Y"),
        "uni": form.get("uni", "other") if form.get("uni") in UNIVERSITIES else "other",
        "src": "web",
    }
    (LOST_IMG / f"{item['id']}.jpg").write_bytes(raw)
    items.append(item)
    B.save_json(B.LOST_FILE, items)
    B.log_event("lost_found", uid, desc=desc, src="web")
    return web.json_response(public_item(item))


async def api_lost_search(request):
    d = await body(request)
    uid = client_id(d)
    q = str(d.get("q", "")).strip()[:500]
    items = B.load_json(B.LOST_FILE, [])
    uni = d.get("uni")
    if uni and uni != "all":
        items = [i for i in items if i.get("uni", "kazgasa") == uni]
    if not q:
        return err("Опиши вещь", 400)
    if not items:
        return web.json_response([])
    if too_many(request):
        return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
    try:
        found = await B.match_lost(q, items)
    except Exception:
        logging.exception("web match")
        return err()
    B.log_event("lost_search", uid, q=q, found=[i["id"] for i in found], src="web")
    return web.json_response([public_item(i) for i in found])


# ---------- API: загрузка лекций (PDF, DOCX, PPTX, TXT, фото) ----------
def _zip_xml_text(raw: bytes, prefix: str) -> str:
    import io, zipfile
    from xml.etree import ElementTree as ET
    out = []
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        names = sorted((n for n in z.namelist() if n.startswith(prefix) and n.endswith(".xml")),
                       key=lambda n: [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", n)])
        for n in names:
            root = ET.fromstring(z.read(n))
            paras = []
            for p in root.iter():
                if p.tag.endswith("}p"):
                    s = "".join(x.text or "" for x in p.iter() if x.tag.endswith("}t"))
                    if s.strip():
                        paras.append(s)
            out.append("\n".join(paras))
    return "\n\n".join(out)


def extract_text(name: str, raw: bytes) -> str:
    import io
    ext = name.lower().rsplit(".", 1)[-1] if "." in name else ""
    if ext == "pdf":
        from pypdf import PdfReader
        reader = PdfReader(io.BytesIO(raw))
        return "\n".join((pg.extract_text() or "") for pg in reader.pages[:60])
    if ext == "docx":
        return _zip_xml_text(raw, "word/document")
    if ext == "pptx":
        return _zip_xml_text(raw, "ppt/slides/slide")
    if ext in ("txt", "md", "csv"):
        for enc in ("utf-8", "cp1251"):
            try:
                return raw.decode(enc)
            except UnicodeDecodeError:
                pass
    raise ValueError("format")


async def vision(raw: bytes, mime: str, prompt: str, temperature=0.2) -> str:
    b64 = base64.b64encode(raw).decode()
    r = await B.ai.chat.completions.create(
        model=B.MODEL,
        temperature=temperature,
        messages=[{"role": "user", "content": [
            {"type": "text", "text": prompt},
            {"type": "image_url", "image_url": {"url": f"data:{mime};base64,{b64}"}},
        ]}],
    )
    return (r.choices[0].message.content or "").strip()


async def api_extract(request):
    form = await request.post()
    uid = client_id(form)
    f = form.get("file")
    if f is None or not hasattr(f, "file"):
        return err("Выбери файл", 400)
    raw = f.file.read()
    if len(raw) > 7_000_000:
        return err("Файл больше 7 МБ — загрузи часть лекции", 400)
    name = getattr(f, "filename", "") or "file"
    is_img = (getattr(f, "content_type", "") or "").startswith("image/") or name.lower().endswith((".jpg", ".jpeg", ".png", ".webp", ".heic"))
    try:
        if is_img:
            if too_many(request):
                return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
            text = await vision(raw, "image/jpeg", "Перепиши весь учебный текст, формулы и подписи с этого фото конспекта/страницы как обычный текст. Ничего не добавляй от себя.")
        else:
            text = await asyncio.to_thread(extract_text, name, raw)
    except ValueError:
        return err("Поддерживаются PDF, DOCX, PPTX, TXT и фото", 400)
    except Exception:
        logging.exception("extract")
        return err("Не получилось прочитать файл. Попробуй другой формат (PDF, DOCX, TXT) или фото страницы", 400)
    text = re.sub(r"[ \t]+", " ", re.sub(r"\n{3,}", "\n\n", text or "")).strip()
    if len(text) < 40:
        return err("В файле почти нет текста (возможно, это скан). Сфотографируй страницу и загрузи как фото", 400)
    B.log_event("upload", uid, name=name[:80], chars=len(text), src="web")
    return web.json_response({"name": name, "chars": len(text), "text": text[:15000], "cut": len(text) > 15000})


async def api_photo(request):
    """Фото-помощник: разбор задачи/доски/конспекта по шагам."""
    form = await request.post()
    uid = client_id(form)
    f = form.get("photo")
    if f is None or not hasattr(f, "file"):
        return err("Добавь фото", 400)
    raw = f.file.read()
    if len(raw) > 7_000_000:
        return err("Фото слишком большое", 400)
    if too_many(request):
        return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
    note = str(form.get("note", ""))[:300]
    prompt = (
        "Ты репетитор студента. На фото — задача, доска, слайд или страница конспекта. " + lang_rule(form.get("lang")) + " "
        "Если это задача: разбери решение по шагам (Шаг 1, Шаг 2…), объясни каждый шаг простыми словами и дай ответ **жирным**. "
        "Если это теория: объясни главное простыми словами и выдели 3 ключевых пункта списком через «•». "
        "В конце строка «**Проверь себя:**» и один похожий вопрос. Формулы пиши обычным текстом. Без квадратных скобок. "
        + (f"Комментарий студента: {note}" if note else "")
    )
    try:
        text = await vision(raw, "image/jpeg", prompt, 0.2)
    except Exception:
        logging.exception("photo")
        return err("Не удалось разобрать фото, попробуй сделать его чётче")
    B.log_event("photo", uid, src="web")
    return web.json_response({"answer": clean(text)})


# ---------- API: карьера ----------
async def api_resume(request):
    d = await body(request)
    uid = client_id(d)
    if too_many(request):
        return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
    f = {k: str(d.get(k, ""))[:800] for k in ("name", "role", "edu", "skills", "exp", "achievements", "contacts", "rlang")}
    if not f["name"] or not f["role"]:
        return err("Заполни имя и желаемую должность", 400)
    rl = {"kz": "казахском", "en": "английском"}.get(f["rlang"], "русском")
    system = (
        f"Ты карьерный консультант. Составь сильное резюме студента/выпускника на {rl} языке. "
        "Пиши конкретно, глаголами действия, без воды. СТРОГО используй только данные студента: не придумывай "
        "телефоны, email, город, названия вузов, компании, даты и цифры; не вставляй заготовки вроде «указать»; "
        "если данных для раздела нет — просто пропусти раздел. Красиво сформулируй то, что дано. Структура (заголовки **жирным**): имя и желаемая должность, контакты, "
        "**О себе** (2–3 предложения), **Образование**, **Навыки** (списком «•»), **Опыт и проекты** (списком «•»), "
        "**Достижения** (если есть), **Языки** (если упомянуты). Без квадратных скобок. "
        "После резюме добавь строку «---» и **3 совета**, как усилить резюме (на языке интерфейса: " + ("казахском" if d.get("lang") == "kz" else "русском") + ")."
    )
    user = "\n".join(f"{k}: {v}" for k, v in f.items() if v and k != "rlang")
    try:
        text = await llm(system, user, 0.4)
    except Exception:
        logging.exception("resume")
        return err()
    B.log_event("resume", uid, role=f["role"][:60], src="web")
    return web.json_response({"answer": clean(text)})


async def api_interview(request):
    """Пробное собеседование: клиент присылает историю [{q, a}], ИИ оценивает последний ответ и задаёт следующий вопрос."""
    d = await body(request)
    uid = client_id(d)
    if too_many(request, limit=60):
        return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
    role = str(d.get("role", "")).strip()[:150]
    level = str(d.get("level", "стажёр"))[:40]
    hist = d.get("history", [])[:8]
    total = max(3, min(int(d.get("total", 5)), 8))
    if not role:
        return err("Напиши должность или специальность", 400)
    done = len(hist) >= total and hist[-1].get("a")
    system = (
        f"Ты HR-специалист и проводишь пробное собеседование на позицию «{role}» (уровень: {level}). " + lang_rule(d.get("lang")) + " "
        f"Кандидат — студент вуза: {UNIVERSITIES.get(d.get('uni'), 'вуз Казахстана')}. Понимай должность буквально и в контексте этой специальности "
        "(например, «архитектор» в архитектурно-строительном вузе — архитектор зданий, а не IT). Обращайся на «ты». "
        f"Всего {total} вопросов: смешивай вопросы о мотивации, soft skills и профессиональные вопросы по специальности, от простого к сложному. "
        "Оценивай ответ честно, но доброжелательно, как наставник. Верни только JSON: "
        + ('{"feedback": "<разбор последнего ответа: что хорошо и что улучшить, 2 предложения>", "score": <1-10>, '
           '"summary": "<итог собеседования: сильные стороны, что подтянуть, 3-4 предложения>", "total": <средний балл 1-10>}'
           if done else
           '{"feedback": "<разбор последнего ответа, 2 предложения; пустая строка если ответов ещё нет>", "score": <1-10 или 0 если ответов ещё нет>, '
           '"question": "<следующий вопрос>"}')
    )
    user = "\n".join(f"Вопрос {i + 1}: {h.get('q', '')}\nОтвет кандидата: {str(h.get('a', ''))[:1500]}" for i, h in enumerate(hist)) or "Начни собеседование: задай первый вопрос."
    try:
        data = B.parse_json(await llm(system, user, 0.5))
    except Exception:
        logging.exception("interview")
        return err()
    if done:
        B.log_event("interview", uid, role=role[:60], score=data.get("total"), src="web")
    return web.json_response({**{k: clean(v) if isinstance(v, str) else v for k, v in data.items()}, "done": bool(done)})


# ---------- API: антистресс ----------
async def api_care(request):
    d = await body(request)
    uid = client_id(d)
    if too_many(request):
        return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
    mood = int(d.get("mood", 3))
    note = str(d.get("note", "")).strip()[:600]
    system = (
        "Ты тёплый и поддерживающий помощник студента по самочувствию и учебной нагрузке (не врач и не психотерапевт). "
        + lang_rule(d.get("lang")) + " "
        "Ответь коротко (3–5 предложений): поддержи, дай 2 конкретных маленьких шага на сегодня (через «•»). "
        "Не ставь диагнозов. Если студент пишет о желании навредить себе, о насилии или что ему очень плохо — мягко, но ясно "
        "посоветуй сразу обратиться к близким и позвонить на бесплатный телефон доверия 111 (круглосуточно) или 112 при опасности. "
        "Без квадратных скобок."
    )
    try:
        text = await llm(system, f"Настроение по шкале 1–5: {mood}. Что беспокоит: {note or 'не написал'}", 0.6)
    except Exception:
        logging.exception("care")
        return err()
    B.log_event("care", uid, mood=mood, src="web")  # сам текст не сохраняем
    return web.json_response({"answer": clean(text)})


# ---------- API: трёхъязычный словарь ----------
async def api_term(request):
    d = await body(request)
    uid = client_id(d)
    term = str(d.get("text", "")).strip()[:120]
    if not term:
        return err("Напиши термин", 400)
    if too_many(request):
        return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
    system = (
        "Ты трёхъязычный академический словарь (русский, казахский, английский) для студентов Казахстана. "
        "Для термина дай точный академический перевод на 3 языка, короткое определение и пример. Казахский — литературный, "
        "с правильными буквами ә, ғ, қ, ң, ө, ұ, ү, һ, і. Верни только JSON: "
        '{"ru": "...", "kz": "...", "en": "...", "field": "<область знаний>", "def_ru": "<определение 1-2 предложения>", '
        '"def_kz": "<то же на казахском>", "example_en": "<пример предложения на английском>", "related": ["<3 связанных термина на русском>"]}'
    )
    try:
        data = B.parse_json(await llm(system, term, 0.2))
    except Exception:
        logging.exception("term")
        return err()
    if not data.get("en"):
        return err("Не нашёл такой термин, проверь написание")
    B.log_event("term", uid, term=term, src="web")
    return web.json_response(data)


# ---------- API: битва вузов ----------
SCORES_FILE = B.DATA / "scores.json"


async def api_score(request):
    d = await body(request)
    cid = client_id(d)
    uni = d.get("uni") if d.get("uni") in UNIVERSITIES else "other"
    name = re.sub(r"[<>\n\r\t]", "", str(d.get("name", "")).strip())[:24] or "Студент"
    steps = max(0, min(int(d.get("steps", 0) or 0), 50_000))
    scores = B.load_json(SCORES_FILE, {})
    old = scores.get(cid, {})
    if steps > old.get("steps", 0) + 2000:  # защита от накрутки: не больше 2000 шагов за одно обновление
        steps = old.get("steps", 0) + 2000
    scores[cid] = {"name": name, "uni": uni, "steps": steps, "avatar": str(d.get("avatar", "🦊"))[:4], "t": time.strftime("%Y-%m-%d")}
    B.save_json(SCORES_FILE, scores)
    return web.json_response({"ok": True})


async def api_leaderboard(request):
    scores = B.load_json(SCORES_FILE, {})
    me = "web:" + request.query.get("cid", "")
    unis: dict[str, dict] = {}
    for s in scores.values():
        u = unis.setdefault(s["uni"], {"uni": s["uni"], "name": UNIVERSITIES.get(s["uni"], s["uni"]), "steps": 0, "students": 0})
        u["steps"] += s["steps"]
        u["students"] += 1
    ranked = sorted(scores.items(), key=lambda kv: -kv[1]["steps"])
    top = [{"name": s["name"], "avatar": s.get("avatar", "🦊"), "uni": UNIVERSITIES.get(s["uni"], ""), "steps": s["steps"], "me": k == me}
           for k, s in ranked[:15]]
    my_rank = next((i + 1 for i, (k, _) in enumerate(ranked) if k == me), None)
    return web.json_response({"unis": sorted(unis.values(), key=lambda u: -u["steps"]), "top": top, "my_rank": my_rank, "total": len(scores)})


# ---------- API: флешкарты ----------
async def api_cards(request):
    d = await body(request)
    uid = client_id(d)
    src = str(d.get("text", "")).strip()[:12000]
    n = max(5, min(int(d.get("n", 10)), 20))
    if len(src) < 3:
        return err("Напиши тему или загрузи лекцию", 400)
    if too_many(request):
        return err("Слишком много запросов подряд, передохни пару минут 🙂", 429)
    system = (
        "Ты делаешь учебные флеш-карточки для интервального повторения. " + lang_rule(d.get("lang")) + " "
        f"Сделай {n} карточек по самому важному: термины, определения, формулы, даты, причины и следствия. "
        "Лицевая сторона — короткий вопрос или термин (до 12 слов), обратная — точный короткий ответ (до 30 слов). "
        "Если дан текст лекции — строго по нему. Верни только JSON: "
        '{"title": "<тема коротко>", "cards": [{"f": "...", "b": "..."}]}'
    )
    try:
        data = B.parse_json(await llm(system, src, 0.3))
        cards = [{"f": clean(c["f"]), "b": clean(c["b"])} for c in data.get("cards", []) if c.get("f") and c.get("b")]
    except Exception:
        logging.exception("cards")
        return err()
    if not cards:
        return err("Не получилось сделать карточки, попробуй другую тему")
    B.log_event("cards", uid, n=len(cards), src="web")
    return web.json_response({"title": clean(data.get("title", "")), "cards": cards})


# ---------- API: дуэль знаний ----------
DUELS_FILE = B.DATA / "duels.json"


def _clean_name(x) -> str:
    return re.sub(r"[<>\n\r\t]", "", str(x or "").strip())[:24] or "Студент"


async def api_duel_create(request):
    import secrets
    d = await body(request)
    uid = client_id(d)
    quiz = d.get("quiz") or {}
    qs = [{"q": str(q["q"])[:500], "options": [str(o)[:300] for o in q["options"]], "correct": q["correct"], "explain": str(q.get("explain", ""))[:500]}
          for q in quiz.get("questions", [])[:10]
          if isinstance(q, dict) and q.get("q") and len(q.get("options", [])) == 4 and q.get("correct") in (0, 1, 2, 3)]
    if not qs:
        return err("Нет квиза для дуэли", 400)
    duels = B.load_json(DUELS_FILE, {})
    code = secrets.token_hex(3).upper()
    while code in duels:
        code = secrets.token_hex(3).upper()
    name = _clean_name(d.get("name"))
    duels[code] = {
        "title": str(quiz.get("title", ""))[:120], "questions": qs, "created": time.strftime("%Y-%m-%d"), "author": name,
        "players": [{"cid": uid, "name": name, "avatar": str(d.get("avatar", "🦊"))[:4],
                     "score": max(0, min(int(d.get("score", 0)), len(qs))), "n": len(qs), "uni": UNIVERSITIES.get(d.get("uni"), "")}],
    }
    for k in list(duels)[:-2000]:  # храним только последние 2000 дуэлей
        duels.pop(k)
    B.save_json(DUELS_FILE, duels)
    B.log_event("duel_create", uid, code=code, src="web")
    return web.json_response({"code": code})


def _duel_public(duel: dict, me: str) -> dict:
    players = sorted(duel["players"], key=lambda p: -p["score"])
    return {"title": duel["title"], "author": duel["author"], "questions": duel["questions"],
            "players": [{k: p[k] for k in ("name", "avatar", "score", "n", "uni")} | {"me": p["cid"] == me} for p in players[:30]],
            "played": any(p["cid"] == me for p in duel["players"])}


async def api_duel_get(request):
    duel = B.load_json(DUELS_FILE, {}).get(request.match_info["code"].upper())
    if not duel:
        return err("Дуэль не найдена — проверь код", 404)
    return web.json_response(_duel_public(duel, "web:" + request.query.get("cid", "")))


async def api_duel_result(request):
    d = await body(request)
    uid = client_id(d)
    code = request.match_info["code"].upper()
    duels = B.load_json(DUELS_FILE, {})
    duel = duels.get(code)
    if not duel:
        return err("Дуэль не найдена", 404)
    if not any(p["cid"] == uid for p in duel["players"]) and len(duel["players"]) < 200:
        duel["players"].append({"cid": uid, "name": _clean_name(d.get("name")), "avatar": str(d.get("avatar", "🦊"))[:4],
                                "score": max(0, min(int(d.get("score", 0)), len(duel["questions"]))), "n": len(duel["questions"]),
                                "uni": UNIVERSITIES.get(d.get("uni"), "")})
        B.save_json(DUELS_FILE, duels)
        B.log_event("duel_play", uid, code=code, src="web")
    return web.json_response(_duel_public(duel, uid))


# ---------- сборка приложения ----------
@web.middleware
async def no_cache_html(request, handler):
    resp = await handler(request)
    if request.path == "/" or request.path.endswith((".html", ".js", ".css")):
        resp.headers["Cache-Control"] = "no-cache"
    return resp


def build_app() -> web.Application:
    app = web.Application(client_max_size=8 * 1024 * 1024, middlewares=[no_cache_html])
    r = app.router
    r.add_post("/api/chat", api_chat)
    r.add_post("/api/feedback", api_feedback)
    r.add_get("/api/meta", api_meta)
    r.add_get("/api/stats", api_stats)
    r.add_post("/api/quiz", api_quiz)
    r.add_post("/api/explain", api_explain)
    r.add_post("/api/plan", api_plan)
    r.add_post("/api/gpa", api_gpa)
    r.add_get("/api/daily", api_daily)
    r.add_get("/api/lost", api_lost_list)
    r.add_post("/api/lost", api_lost_add)
    r.add_post("/api/lost/search", api_lost_search)
    r.add_get("/api/lost/{id:\\d+}/photo", api_lost_photo)
    r.add_post("/api/extract", api_extract)
    r.add_post("/api/photo", api_photo)
    r.add_post("/api/resume", api_resume)
    r.add_post("/api/interview", api_interview)
    r.add_post("/api/care", api_care)
    r.add_post("/api/term", api_term)
    r.add_post("/api/score", api_score)
    r.add_get("/api/leaderboard", api_leaderboard)
    r.add_post("/api/cards", api_cards)
    r.add_post("/api/duel", api_duel_create)
    r.add_get("/api/duel/{code:[0-9A-Fa-f]{6}}", api_duel_get)
    r.add_post("/api/duel/{code:[0-9A-Fa-f]{6}}/result", api_duel_result)

    fun.setup(app, sys.modules[__name__])

    async def health(request):
        return web.Response(text="ok")

    r.add_get("/health", health)

    def site_file(name: str) -> Path:
        # файлы сайта лежат в папке site/ (или в корне проекта — так их загрузили на GitHub)
        p = SITE / name
        return p if p.exists() else B.BASE / name

    async def index(request):
        return web.FileResponse(site_file("index.html"))

    def static(name):
        async def handler(request):
            return web.FileResponse(site_file(name))
        return handler

    r.add_get("/", index)
    for fname in ("app.css", "app.js", "fun.css", "fun.js", "dala.css", "dala.js"):  # отдаём только эти файлы, а не всю папку
        r.add_get(f"/static/{fname}", static(fname))
    return app


async def main():
    app = build_app()
    base = os.getenv("WEBHOOK_BASE") or os.getenv("RENDER_EXTERNAL_URL")
    if base:  # сервер: Telegram присылает обновления на /tg
        from aiogram.webhook.aiohttp_server import SimpleRequestHandler

        secret = hashlib.sha256(B.TG_TOKEN.encode()).hexdigest()[:32]
        SimpleRequestHandler(dispatcher=B.dp, bot=B.bot, secret_token=secret).register(app, path="/tg")
        await B.bot.set_webhook(f"{base.rstrip('/')}/tg", secret_token=secret)
    runner = web.AppRunner(app)
    await runner.setup()
    port = int(os.getenv("PORT", "8080"))
    await web.TCPSite(runner, "0.0.0.0", port).start()
    logging.info("Сайт: http://localhost:%s", port)
    try:
        await B.setup_commands()
    except Exception:
        logging.exception("set commands")
    if base:
        await asyncio.Event().wait()
    info = await B.bot.get_webhook_info()
    if info.url and os.getenv("FORCE_LOCAL") != "1":
        logging.warning("Бот работает на сервере (webhook) — локально запускаю только сайт.")
        await asyncio.Event().wait()
    await B.bot.delete_webhook(drop_pending_updates=False)
    await B.dp.start_polling(B.bot, handle_signals=False)


if __name__ == "__main__":
    _lock = B.single_instance_lock()
    asyncio.run(main())
