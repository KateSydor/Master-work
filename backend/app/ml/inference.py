import os
from transformers import pipeline

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "emotion_model")

model = pipeline(
    "text-classification",
    model=MODEL_PATH,
    tokenizer=MODEL_PATH,
    return_all_scores=True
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
