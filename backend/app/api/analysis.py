from fastapi import APIRouter
from backend.app.ml.inference import analyze_text
from backend.app.schemas.analysis import AnalyzeRequest, AnalyzeResponse

router = APIRouter()


@router.post("/analyze", response_model=AnalyzeResponse)
def analyze(data: AnalyzeRequest):
    return analyze_text(data.text)