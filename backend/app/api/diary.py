from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import date

from backend.app.db.models import DiaryEntry, User
from backend.app.schemas.diary import DiaryCreate, DiaryOut
from backend.app.db.database import get_db
from backend.app.api.auth import get_current_user

router = APIRouter(prefix="/diary", tags=["Diary"])


# ➕ Додати запис (тепер з авторизацією)
@router.post("", response_model=DiaryOut)
def add_entry(
    entry: DiaryCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_entry = DiaryEntry(**entry.dict(), user_id=current_user.id)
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
        return {"total_entries": 0, "emotion_counts": {}, "recent_emotions": [], "average_confidence": 0}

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
    }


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