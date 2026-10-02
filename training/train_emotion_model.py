import numpy as np
import pandas as pd
import torch
from datasets import Dataset
from sklearn.metrics import accuracy_score, f1_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.model_selection import GroupShuffleSplit

from transformers import (
    AutoTokenizer,
    AutoModelForSequenceClassification,
    Trainer,
    TrainingArguments,
)

# ======================
# 0. Перевірка пристрою
# ======================
device = "cuda" if torch.cuda.is_available() else "cpu"
print(f"Using device: {device}")
if device == "cuda":
    print(f"GPU: {torch.cuda.get_device_name(0)}")
else:
    print("УВАГА: GPU не знайдено, навчання йтиме на CPU і буде повільним.")

# ======================
# 1. Завантаження даних
# ======================
df = pd.read_csv("emotions_ua_trimmed.csv")

# Мапінг емоцій
label2id = {
    "anger": 0,
    "disgust": 1,
    "fear": 2,
    "joy": 3,
    "love": 4,
    "neutral": 5,
    "sadness": 6,
    "surprise": 7,
}
id2label = {v: k for k, v in label2id.items()}
df["label"] = df["label"].map(label2id)

# ======================
# 2. Розділення датасету
# ======================

# df = pd.read_csv("emotions_ua_trimmed.csv")
# df["label"] = df["label"].map(label2id)

gss = GroupShuffleSplit(n_splits=1, test_size=0.2, random_state=42)
train_idx, test_idx = next(gss.split(df, groups=df["group_id"]))

train_df = df.iloc[train_idx].drop(columns=["group_id"])
test_df = df.iloc[test_idx].drop(columns=["group_id"])

train_ds = Dataset.from_pandas(train_df.reset_index(drop=True))
test_ds = Dataset.from_pandas(test_df.reset_index(drop=True))

# ======================
# 3. Токенізація
# ======================
tokenizer = AutoTokenizer.from_pretrained("xlm-roberta-base")


def tokenize(batch):
    return tokenizer(batch["text"], padding="max_length", truncation=True, max_length=128)


train_ds = train_ds.map(tokenize, batched=True)
test_ds = test_ds.map(tokenize, batched=True)

train_ds = train_ds.remove_columns(["text"])
test_ds = test_ds.remove_columns(["text"])
train_ds.set_format("torch")
test_ds.set_format("torch")

BATCH_SIZE = 8
print(f"Train examples: {len(train_ds)}, Eval examples: {len(test_ds)}")
print(f"Steps per epoch: {len(train_ds) // BATCH_SIZE}")

# ======================
# 4. Ініціалізація моделі
# ======================
model = AutoModelForSequenceClassification.from_pretrained(
    "xlm-roberta-base",
    num_labels=8,
    id2label=id2label,
    label2id=label2id,
)

# ======================
# 5. Метрики оцінки
# ======================
def compute_metrics(eval_pred):
    logits, labels = eval_pred
    preds = np.argmax(logits, axis=-1)
    return {
        "accuracy": accuracy_score(labels, preds),
        "f1_macro": f1_score(labels, preds, average="macro"),
    }


# ======================
# 6. Параметри навчання
# ======================
training_args = TrainingArguments(
    output_dir="../backend/app/ml/emotion_model",
    num_train_epochs=5,
    per_device_train_batch_size=BATCH_SIZE,
    per_device_eval_batch_size=BATCH_SIZE,
    learning_rate=2e-5,
    weight_decay=0.01,
    warmup_ratio=0.1,
    logging_dir="./logs",
    logging_steps=10,
    eval_strategy="epoch",         # рахувати метрики після кожної епохи
    save_strategy="epoch",         # зберігати чекпоінт після кожної епохи
    save_total_limit=2,            # не захаращувати диск старими чекпоінтами
    load_best_model_at_end=True,   # в кінці підвантажити найкращий чекпоінт
    metric_for_best_model="f1_macro",
    greater_is_better=True,
    report_to="none",
)

# ======================
# 7. Навчання
# ======================
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_ds,
    eval_dataset=test_ds,
    processing_class=tokenizer,
    compute_metrics=compute_metrics,
)

trainer.train()

# ======================
# 8. Фінальна оцінка
# ======================
eval_results = trainer.evaluate()
print("Фінальні метрики на test-сеті:", eval_results)

predictions = trainer.predict(test_ds)
preds = np.argmax(predictions.predictions, axis=-1)
labels = predictions.label_ids
print(classification_report(labels, preds, target_names=list(label2id.keys())))

# ======================
# 9. Збереження моделі
# ======================
model.save_pretrained("../backend/app/ml/emotion_model")
tokenizer.save_pretrained("../backend/app/ml/emotion_model")

print("Модель успішно навчена та збережена")