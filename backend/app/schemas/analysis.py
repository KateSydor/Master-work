from pydantic import BaseModel, Field
from typing import List


class AnalyzeRequest(BaseModel):
    text: str


class EmotionScore(BaseModel):
    емоція: str
    ймовірність: float


class AnalyzeResponse(BaseModel):
    визначена_емоція: str
    ймовірність: float
    top_3: List[EmotionScore] = Field(default_factory=list)
    пояснення: str = ""

