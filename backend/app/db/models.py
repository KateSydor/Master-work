from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey, DateTime, Text, func
from sqlalchemy.orm import relationship
from .database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, nullable=False, index=True)
    hashed_password = Column(String, nullable=False)

    # Зв'язок з записами щоденника
    diary_entries = relationship("DiaryEntry", back_populates="user")


class DiaryEntry(Base):
    __tablename__ = "diary_entries"

    id = Column(Integer, primary_key=True)
    text = Column(String, nullable=False)
    emotion = Column(String, nullable=False)
    confidence = Column(Float)
    date = Column(Date, nullable=False)
    tags = Column(Text, nullable=True)
    updated_at = Column(DateTime, nullable=True, onupdate=func.now())

    # Додаємо зв'язок з користувачем
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    user = relationship("User", back_populates="diary_entries")