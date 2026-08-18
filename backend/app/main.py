from fastapi import FastAPI
from backend.app.core.cors import setup_cors
from backend.app.api.analysis import router as analysis_router
from backend.app.api.diary import router as diary_router
from backend.app.api.auth import router as auth_router  # Додаємо
from backend.app.db.database import Base, engine, ensure_optional_diary_columns

app = FastAPI(title="Емоційний щоденник")

setup_cors(app)

Base.metadata.create_all(bind=engine)
ensure_optional_diary_columns()

app.include_router(auth_router)      # Додаємо роутер авторизації
app.include_router(analysis_router)
app.include_router(diary_router)