from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import date, timedelta
from collections import Counter, defaultdict

from backend.app.db.models import DiaryEntry, User
from backend.app.schemas.diary import DiaryCreate, DiaryOut, DiaryUpdate
from backend.app.db.database import get_db
from backend.app.api.auth import get_current_user

router = APIRouter(prefix="/diary", tags=["Diary"])

EMOTION_VALENCE = {
    "радість": 1.0,
    "любов": 1.0,
    "здивування": 0.0,
    "нейтральний стан": 0.0,
    "відраза": -1.0,
    "страх": -1.0,
    "злість": -1.0,
    "смуток": -1.0,
}


def parse_tags(tags: str | None) -> list[str]:
    return [tag.strip().lower() for tag in (tags or "").split(",") if tag.strip()]


def calculate_emotional_valence_index(entries: list[DiaryEntry]) -> int:
    if not entries:
        return 0

    indices = []
    for entry in entries:
        valence = EMOTION_VALENCE.get(entry.emotion or "", 0.0)
        confidence = entry.confidence if entry.confidence is not None else 1.0
        indices.append(valence * confidence * 100)

    return round(sum(indices) / len(indices))


def calculate_emotional_index(entries: list[DiaryEntry]) -> int:
    return calculate_emotional_valence_index(entries)


def get_valence_interpretation(index: int) -> dict:
    if index <= -60:
        return {
            "category": "виражена негативна",
            "description": "Записи мають переважно негативну емоційну спрямованість.",
        }

    if index <= -20:
        return {
            "category": "помірна негативна",
            "description": "Записи мають переважно негативну емоційну спрямованість.",
        }

    if index < 20:
        return {
            "category": "близька до нейтральної",
            "description": "У записах не спостерігається вираженого переважання позитивної або негативної валентності.",
        }

    if index < 60:
        return {
            "category": "помірна позитивна",
            "description": "Записи мають переважно позитивну емоційну спрямованість.",
        }

    return {
        "category": "виражена позитивна",
        "description": "Записи мають переважно позитивну емоційну спрямованість.",
    }


def dominant_emotion(entries: list[DiaryEntry]) -> str | None:
    emotions = Counter(entry.emotion or "Невідомо" for entry in entries)
    return emotions.most_common(1)[0][0] if emotions else None


def entries_between(entries: list[DiaryEntry], start_date: date, end_date: date) -> list[DiaryEntry]:
    return [entry for entry in entries if start_date <= entry.date <= end_date]


def calculate_streak(entries: list[DiaryEntry]) -> int:
    dates = {entry.date for entry in entries}
    current_day = date.today()
    streak = 0

    while current_day in dates:
        streak += 1
        current_day -= timedelta(days=1)

    return streak


def build_index_timeline(entries: list[DiaryEntry], days: int = 30) -> list[dict]:
    today = date.today()
    timeline = []

    for offset in range(days - 1, -1, -1):
        day = today - timedelta(days=offset)
        day_entries = [entry for entry in entries if entry.date == day]
        day_index = calculate_emotional_valence_index(day_entries)
        timeline.append({
            "date": str(day),
            "index": day_index,
            "valence_index": day_index,
            "entries_count": len(day_entries),
            "dominant_emotion": dominant_emotion(day_entries),
            "interpretation": get_valence_interpretation(day_index),
        })

    return timeline


# ➕ Додати запис (тепер з авторизацією)
@router.post("", response_model=DiaryOut)
def add_entry(
    entry: DiaryCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not entry.text.strip():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Текст запису не може бути порожнім")

    db_entry = DiaryEntry(**entry.model_dump(), user_id=current_user.id)
    db.add(db_entry)
    db.commit()
    db.refresh(db_entry)
    return db_entry


# 📖 ВСІ записи поточного користувача
@router.get("", response_model=list[DiaryOut])
def get_all(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return (
        db.query(DiaryEntry)
        .filter(DiaryEntry.user_id == current_user.id)
        .order_by(DiaryEntry.date.desc())
        .all()
    )


# 📊 Статистика емоцій (MUST be before /{day} to avoid route conflict)
@router.get("/stats/emotions")
def get_emotion_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    entries = (
        db.query(DiaryEntry)
        .filter(DiaryEntry.user_id == current_user.id)
        .all()
    )

    if not entries:
        return {
            "total_entries": 0,
            "emotion_counts": {},
            "recent_emotions": [],
            "average_confidence": 0,
            "top_3_emotions": [],
        }

    # Підрахунок емоцій
    emotion_counts = {}
    for entry in entries:
        emotion = entry.emotion or "Невідомо"
        emotion_counts[emotion] = emotion_counts.get(emotion, 0) + 1

    # Останні 7 записів для графіку динаміки
    recent = sorted(entries, key=lambda e: (e.date, e.id), reverse=True)[:7]
    recent_emotions = [
        {"date": str(e.date), "emotion": e.emotion, "confidence": e.confidence}
        for e in reversed(recent)
    ]

    # Середня впевненість
    confidences = [e.confidence for e in entries if e.confidence]
    avg_confidence = sum(confidences) / len(confidences) if confidences else 0

    return {
        "total_entries": len(entries),
        "emotion_counts": emotion_counts,
        "recent_emotions": recent_emotions,
        "average_confidence": round(avg_confidence, 3),
        "top_3_emotions": [
            {"emotion": emotion, "count": count, "share": round(count / len(entries), 3)}
            for emotion, count in Counter(emotion_counts).most_common(3)
        ],
    }


# 🗓️ Календар настрою: домінантна емоція для кожної дати
@router.get("/calendar")
def get_mood_calendar(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    entries = (
        db.query(DiaryEntry)
        .filter(DiaryEntry.user_id == current_user.id)
        .all()
    )

    grouped = defaultdict(list)
    for entry in entries:
        grouped[str(entry.date)].append(entry)

    calendar = []
    for day, day_entries in grouped.items():
        emotion_counts = Counter(entry.emotion or "Невідомо" for entry in day_entries)
        dominant_emotion, count = emotion_counts.most_common(1)[0]
        confidences = [entry.confidence for entry in day_entries if entry.confidence is not None]
        calendar.append({
            "date": day,
            "dominant_emotion": dominant_emotion,
            "entries_count": len(day_entries),
            "dominant_count": count,
            "average_confidence": round(sum(confidences) / len(confidences), 3) if confidences else 0,
        })

    return sorted(calendar, key=lambda item: item["date"], reverse=True)


# 📆 Щотижневий звіт за останні 7 днів
@router.get("/report/weekly")
def get_weekly_report(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    today = date.today()
    start_date = today - timedelta(days=6)

    entries = (
        db.query(DiaryEntry)
        .filter(
            DiaryEntry.user_id == current_user.id,
            DiaryEntry.date >= start_date,
            DiaryEntry.date <= today,
        )
        .order_by(DiaryEntry.date.asc())
        .all()
    )

    emotion_counts = Counter(entry.emotion or "Невідомо" for entry in entries)
    dominant = emotion_counts.most_common(1)[0][0] if emotion_counts else None
    daily_counts = Counter(str(entry.date) for entry in entries)
    active_days = len(daily_counts)

    if not entries:
        summary = "За останні 7 днів записів ще немає. Додайте кілька записів, щоб отримати персональний звіт."
    else:
        summary = (
            f"За останні 7 днів додано {len(entries)} запис(ів) у {active_days} активний(і) день(дні). "
            f"Найчастіша емоція — “{dominant}”."
        )

    return {
        "period": {"from": str(start_date), "to": str(today)},
        "total_entries": len(entries),
        "active_days": active_days,
        "dominant_emotion": dominant,
        "emotion_counts": dict(emotion_counts),
        "daily_counts": dict(daily_counts),
        "summary": summary,
    }


# 🧭 Індекс валентності за останні 30 днів і загалом
@router.get("/index/emotional")
def get_emotional_valence_index(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    entries = (
        db.query(DiaryEntry)
        .filter(DiaryEntry.user_id == current_user.id)
        .all()
    )
    today = date.today()
    last_30_days = entries_between(entries, today - timedelta(days=29), today)

    overall_index = calculate_emotional_valence_index(entries)
    last_30_days_index = calculate_emotional_valence_index(last_30_days)

    return {
        "overall_index": overall_index,
        "overall_valence_index": overall_index,
        "last_30_days_index": last_30_days_index,
        "last_30_days_valence_index": last_30_days_index,
        "timeline": build_index_timeline(entries, days=30),
        "scale": {"min": -100, "max": 100, "neutral": 0},
        "overall_interpretation": get_valence_interpretation(overall_index),
        "last_30_days_interpretation": get_valence_interpretation(last_30_days_index),
    }


# 🗓️ Місячний звіт за поточний календарний місяць
@router.get("/report/monthly")
def get_monthly_report(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    today = date.today()
    start_date = today.replace(day=1)
    entries = (
        db.query(DiaryEntry)
        .filter(
            DiaryEntry.user_id == current_user.id,
            DiaryEntry.date >= start_date,
            DiaryEntry.date <= today,
        )
        .order_by(DiaryEntry.date.asc())
        .all()
    )

    emotion_counts = Counter(entry.emotion or "Невідомо" for entry in entries)
    tag_counts = Counter(tag for entry in entries for tag in parse_tags(entry.tags))
    active_days = len({entry.date for entry in entries})
    index = calculate_emotional_valence_index(entries)
    dominant = emotion_counts.most_common(1)[0][0] if emotion_counts else None

    best_day = None
    worst_day = None
    grouped = defaultdict(list)
    for entry in entries:
        grouped[entry.date].append(entry)

    if grouped:
        day_scores = [
            {"date": str(day), "index": calculate_emotional_valence_index(day_entries)}
            for day, day_entries in grouped.items()
        ]
        best_day = max(day_scores, key=lambda item: item["index"])
        worst_day = min(day_scores, key=lambda item: item["index"])

    if not entries:
        summary = "У поточному місяці ще немає записів. Додайте записи, щоб сформувати місячний звіт."
    else:
        summary = (
            f"У поточному місяці додано {len(entries)} запис(ів) у {active_days} активний(і) день(дні). "
            f"Домінантна емоція — “{dominant}”, індекс валентності місяця: {index}."
        )

    return {
        "period": {"from": str(start_date), "to": str(today)},
        "total_entries": len(entries),
        "active_days": active_days,
        "dominant_emotion": dominant,
        "emotion_counts": dict(emotion_counts),
        "top_tags": [{"tag": tag, "count": count} for tag, count in tag_counts.most_common(5)],
        "emotional_index": index,
        "best_day": best_day,
        "worst_day": worst_day,
        "summary": summary,
    }


# 🏷️ Аналітика тегів і можливих емоційних тригерів
@router.get("/analytics/tags")
def get_tag_analytics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    entries = (
        db.query(DiaryEntry)
        .filter(DiaryEntry.user_id == current_user.id)
        .all()
    )

    tag_entries = defaultdict(list)
    for entry in entries:
        for tag in parse_tags(entry.tags):
            tag_entries[tag].append(entry)

    tags = []
    triggers = []
    for tag, related_entries in tag_entries.items():
        emotion_counts = Counter(entry.emotion or "Невідомо" for entry in related_entries)
        dominant, dominant_count = emotion_counts.most_common(1)[0]
        index = calculate_emotional_valence_index(related_entries)
        share = dominant_count / len(related_entries)
        item = {
            "tag": tag,
            "count": len(related_entries),
            "dominant_emotion": dominant,
            "dominant_share": round(share, 3),
            "emotional_index": index,
            "emotion_counts": dict(emotion_counts),
        }
        tags.append(item)

        if len(related_entries) >= 2 and share >= 0.5 and index < 0:
            triggers.append({
                "tag": tag,
                "possible_trigger_emotion": dominant,
                "entries_count": len(related_entries),
                "dominant_share": round(share, 3),
                "emotional_index": index,
            })

    return {
        "tags": sorted(tags, key=lambda item: item["count"], reverse=True),
        "possible_triggers": sorted(triggers, key=lambda item: item["emotional_index"]),
    }


# 🏠 Короткий dashboard summary
@router.get("/dashboard")
def get_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    entries = (
        db.query(DiaryEntry)
        .filter(DiaryEntry.user_id == current_user.id)
        .all()
    )
    today = date.today()
    today_entries = [entry for entry in entries if entry.date == today]
    week_entries = entries_between(entries, today - timedelta(days=6), today)
    month_entries = entries_between(entries, today.replace(day=1), today)

    return {
        "total_entries": len(entries),
        "today_entries": len(today_entries),
        "today_emotion": dominant_emotion(today_entries),
        "week_emotion": dominant_emotion(week_entries),
        "month_emotion": dominant_emotion(month_entries),
        "week_index": calculate_emotional_valence_index(week_entries),
        "week_valence_index": calculate_emotional_valence_index(week_entries),
        "month_index": calculate_emotional_valence_index(month_entries),
        "month_valence_index": calculate_emotional_valence_index(month_entries),
        "streak_days": calculate_streak(entries),
        "recent": [
            {"date": str(entry.date), "emotion": entry.emotion, "confidence": entry.confidence, "text": entry.text[:120]}
            for entry in sorted(entries, key=lambda item: (item.date, item.id), reverse=True)[:5]
        ],
    }


# ✏️ Редагувати запис
@router.patch("/{entry_id}", response_model=DiaryOut)
def update_entry(
    entry_id: int,
    entry_update: DiaryUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    entry = db.query(DiaryEntry).filter(
        DiaryEntry.id == entry_id,
        DiaryEntry.user_id == current_user.id
    ).first()

    if not entry:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Запис не знайдено")

    update_data = entry_update.model_dump(exclude_unset=True)
    if "text" in update_data and not update_data["text"].strip():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Текст запису не може бути порожнім")

    for field, value in update_data.items():
        setattr(entry, field, value)

    db.commit()
    db.refresh(entry)
    return entry


# 📅 Записи за конкретний день
@router.get("/{day}", response_model=list[DiaryOut])
def get_by_day(
    day: date,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return (
        db.query(DiaryEntry)
        .filter(DiaryEntry.date == day, DiaryEntry.user_id == current_user.id)
        .order_by(DiaryEntry.id.desc())
        .all()
    )


# 🗑️ Видалити запис
@router.delete("/{entry_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_entry(
    entry_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    entry = db.query(DiaryEntry).filter(
        DiaryEntry.id == entry_id,
        DiaryEntry.user_id == current_user.id
    ).first()

    if not entry:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Запис не знайдено"
        )

    db.delete(entry)
    db.commit()
    return None