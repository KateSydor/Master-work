from sqlalchemy import create_engine, text
from sqlalchemy.orm import declarative_base, sessionmaker

from backend.app.core.config import DATABASE_URL

if DATABASE_URL.startswith("sqlite"):
    engine = create_engine(
        DATABASE_URL,
        connect_args={"check_same_thread": False},
    )
else:
    # PostgreSQL (Neon): pool_pre_ping відновлює з'єднання після "засинання" бази
    engine = create_engine(DATABASE_URL, pool_pre_ping=True)

SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

def ensure_optional_diary_columns():
    """Add new nullable columns to existing SQLite tables without requiring Alembic."""
    if not str(engine.url).startswith("sqlite"):
        return

    with engine.begin() as connection:
        columns = connection.execute(text("PRAGMA table_info(diary_entries)")).fetchall()
        existing_columns = {column[1] for column in columns}

        if columns and "tags" not in existing_columns:
            connection.execute(text("ALTER TABLE diary_entries ADD COLUMN tags TEXT"))

        if columns and "updated_at" not in existing_columns:
            connection.execute(text("ALTER TABLE diary_entries ADD COLUMN updated_at DATETIME"))


def get_db():
    """Dependency for getting DB session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
