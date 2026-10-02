import os
from transformers import pipeline

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LOCAL_MODEL_PATH = os.path.join(BASE_DIR, "emotion_model")

# MODEL_ID, наприклад: "ВАШ_НІКНЕЙМ/emotion-ua-xlm-roberta"
MODEL_ID = os.getenv("MODEL_ID")
# Потрібен лише якщо репозиторій моделі приватний
HF_TOKEN = os.getenv("HF_TOKEN") or None

if MODEL_ID:
    MODEL_SOURCE = MODEL_ID
elif os.path.isdir(LOCAL_MODEL_PATH):
    MODEL_SOURCE = LOCAL_MODEL_PATH
else:
    raise RuntimeError(
        "Модель не знайдено: задайте змінну MODEL_ID або покладіть "
        "модель у папку emotion_model."
    )

model = pipeline(
    "text-classification",
    model=MODEL_SOURCE,
    tokenizer=MODEL_SOURCE,
    return_all_scores=True,
    token=HF_TOKEN,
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

def _to_ua(label: str) -> str:
    return emotion_ua.get(label, label)

def analyze_text(text: str):
    scores = model(text)[0]
    top_scores = sorted(scores, key=lambda item: item["score"], reverse=True)[:3]
    best = top_scores[0]
    best_emotion = _to_ua(best["label"])
    probability = round(float(best["score"]), 3)

    return {
        "визначена_емоція": best_emotion,
        "ймовірність": probability,
        "top_3": [
            {
                "емоція": _to_ua(item["label"]),
                "ймовірність": round(float(item["score"]), 3)
            }
            for item in top_scores
        ],
        "пояснення": (
            f"Модель порівняла текст з 8 класами емоцій і найвищий бал отримала "
            f"емоція “{best_emotion}” ({round(probability * 100, 1)}%). "
            "Top-3 показує найближчі альтернативні емоції, тому результат варто сприймати як підказку, а не медичний висновок."
        )
    }


