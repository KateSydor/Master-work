from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import date

from backend.app.db.models import DiaryEntry, User
from backend.app.schemas.diary import DiaryCreate, DiaryOut
from backend.app.db.database import SessionLocal
from backend.app.api.auth import get_current_user

router = APIRouter(prefix="/diary", tags=["Diary"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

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