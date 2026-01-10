from pydantic import BaseModel
from datetime import date


class DiaryCreate(BaseModel):
    text: str
    emotion: str
    confidence: float
    date: date


class DiaryOut(DiaryCreate):
    id: int
    user_id: int  # Додаємо user_id

    class Config:
        from_attributes = True