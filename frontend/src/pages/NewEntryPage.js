import { useState } from "react";
import { styles } from "../styles/styles";
import { api } from "../utils/api";

export default function NewEntryPage() {
  const today = new Date().toISOString().split("T")[0];
  const [text, setText] = useState("");
  const [date, setDate] = useState(today);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const saveEntry = async () => {
    if (!text.trim()) return;
    setLoading(true);

    try {
      const analysis = await api.analyzeText(text);
      setResult(analysis);

      await api.createEntry({
        text,
        date,
        emotion: analysis["визначена_емоція"],
        confidence: analysis["ймовірність"],
      });

      setText("");
      setTimeout(() => setResult(null), 5000);
    } catch (error) {
      console.error("Помилка:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.grid}>
      <div style={{ ...styles.card, ...styles.infoCard }}>
        <div style={{ fontSize: "60px", marginBottom: "20px" }}>🧠</div>
        <h2 style={{ fontSize: "36px", fontWeight: "700", marginBottom: "20px" }}>
          Емоційний щоденник
        </h2>
        <p style={{ fontSize: "18px", lineHeight: "1.7", marginBottom: "30px", opacity: 0.95 }}>
          Записуйте свої думки та емоції щодня. Штучний інтелект допоможе
          відстежувати ваш психоемоційний стан у динаміці.
        </p>
        <div>
          <span style={styles.chip}>✨ AI-аналіз</span>
          <span style={styles.chip}>📅 Щоденні записи</span>
          <span style={styles.chip}>📊 Статистика</span>
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "20px", color: "#2d3748" }}>
          ✍️ Новий запис
        </h3>
        <textarea
          style={styles.textarea}
          placeholder="Опишіть ваш день, думки та почуття..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={(e) => {
            e.target.style.borderColor = "#667eea";
            e.target.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#e2e8f0";
            e.target.style.boxShadow = "none";
          }}
        />
        <input
          type="date"
          style={styles.input}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button
          style={styles.button}
          onClick={saveEntry}
          disabled={loading || !text.trim()}
          onMouseEnter={(e) => {
            if (!loading && text.trim()) {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.6)";
            }
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 15px rgba(102, 126, 234, 0.4)";
          }}
        >
          {loading ? "⏳ Аналізую..." : "Зберегти запис"}
        </button>

        {result && (
          <div style={styles.result}>
            <h4 style={{ fontSize: "20px", marginBottom: "10px", fontWeight: "600" }}>
              🎯 Результат аналізу
            </h4>
            <p><strong>Емоція:</strong> {result["визначена_емоція"]}</p>
            <p><strong>Впевненість:</strong> {result["ймовірність"]}</p>
          </div>
        )}
      </div>
    </div>
  );
}