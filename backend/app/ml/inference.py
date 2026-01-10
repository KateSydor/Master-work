import os
from transformers import pipeline

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "emotion_model")

model = pipeline(
    "text-classification",
    model=MODEL_PATH,
    tokenizer=MODEL_PATH,
    return_all_scores=False
)

# Переклад емоцій
emotion_ua = {
    "anger": "злість",
    "disgust": "відраза",
    "fear": "страх",
    "joy": "радість",
    "love": "любов",
    "neutral": "нейтральний стан",
    "sadness": "смуток",
    "surprise": "здивування"
}

def analyze_text(text: str):
    result = model(text)[0]
    return {
        "визначена_емоція": emotion_ua.get(result["label"], result["label"]),
        "ймовірність": round(float(result["score"]), 3)
    }
