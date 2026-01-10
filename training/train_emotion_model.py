import pandas as pd
from datasets import Dataset
from transformers import AutoTokenizer, AutoModelForSequenceClassification, Trainer, TrainingArguments
from sklearn.model_selection import train_test_split

# ======================
# 1. Завантаження даних
# ======================
df = pd.read_csv("emotions_ua.csv")

# Мапінг емоцій
label2id = {
    "anger": 0,
    "disgust": 1,
    "fear": 2,
    "joy": 3,
    "love": 4,
    "neutral": 5,
    "sadness": 6,
    "surprise": 7
}
id2label = {v: k for k, v in label2id.items()}
df["label"] = df["label"].map(label2id)

# ======================
# 2. Розділення датасету
# ======================
train_df, test_df = train_test_split(
    df, test_size=0.2, random_state=42, stratify=df["label"]
)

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

# ======================
# 4. Ініціалізація моделі
# ======================
model = AutoModelForSequenceClassification.from_pretrained(
    "xlm-roberta-base",
    num_labels=8,
    id2label=id2label,
    label2id=label2id
)

# ======================
# 5. Параметри навчання
# ======================
training_args = TrainingArguments(
    output_dir="../backend/app/ml/emotion_model",
    num_train_epochs=5,
    per_device_train_batch_size=8,
    per_device_eval_batch_size=8,
    learning_rate=2e-5,
    weight_decay=0.01,
    logging_dir="./logs",
    logging_steps=10,
    save_strategy="epoch",   # зберігаємо модель після кожної епохи
    report_to="none"         # вимикаємо W&B/MLFlow
)

# ======================
# 6. Навчання
# ======================
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_ds,
    eval_dataset=test_ds,
    tokenizer=tokenizer
)

trainer.train()

# ======================
# 7. Збереження моделі
# ======================
model.save_pretrained("./emotion_model")
tokenizer.save_pretrained("./emotion_model")

print("Модель успішно навчена та збережена")
