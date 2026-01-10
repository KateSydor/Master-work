from fastapi import APIRouter
from backend.app.ml.inference import analyze_text

router = APIRouter()

@router.post("/analyze")
def analyze(data: dict):
    return analyze_text(data["text"])
