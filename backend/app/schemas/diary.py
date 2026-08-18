from pydantic import BaseModel, ConfigDict
from datetime import date as Date, datetime
from typing import Optional


class DiaryCreate(BaseModel):
    text: str
    emotion: str
    confidence: float
    date: Date
    tags: Optional[str] = None


class DiaryUpdate(BaseModel):
    text: Optional[str] = None
    emotion: Optional[str] = None
    confidence: Optional[float] = None
    date: Optional[Date] = None
    tags: Optional[str] = None


class DiaryOut(DiaryCreate):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int  # Додаємо user_id
    updated_at: Optional[datetime] = None
