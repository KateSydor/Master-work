import { useState, useEffect } from "react";
import { styles } from "../styles/styles";
import { api } from "../utils/api";
import EntryCard from "../components/EntryCard";

export default function EntriesPage() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getEntries()
      .then((data) => {
        console.log("Отримані дані:", data);
        if (Array.isArray(data)) {
          setEntries(data);
        } else if (Array.isArray(data.entries)) {
          setEntries(data.entries);
        } else {
          console.error("Неочікувана структура даних:", data);
          setEntries([]);
        }
      })
      .catch((err) => {
        console.error("Помилка завантаження:", err);
        setError(err.message);
        setEntries([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const groupedByDate = entries.reduce((acc, entry) => {
    const dateKey = entry.date || "Без дати";
    acc[dateKey] = acc[dateKey] || [];
    acc[dateKey].push(entry);
    return acc;
  }, {});

  console.log("Записи:", entries);
  console.log("Групування по датах:", groupedByDate);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2 style={styles.title}>⏳ Завантаження...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ ...styles.card, textAlign: "center", padding: "40px", background: "#fee" }}>
        <h3 style={{ color: "#c00", marginBottom: "10px" }}>❌ Помилка завантаження</h3>
        <p style={{ color: "#666" }}>{error}</p>
        <p style={{ color: "#666", marginTop: "10px", fontSize: "14px" }}>
          Перевірте, чи запущений backend на http://127.0.0.1:8000
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 style={styles.title}>📖 Мої записи</h2>
      {Object.keys(groupedByDate).length === 0 ? (
        <div style={{ ...styles.card, textAlign: "center", padding: "60px 30px" }}>
          <div style={{ fontSize: "60px", marginBottom: "20px" }}>📝</div>
          <h3 style={{ fontSize: "24px", color: "#718096" }}>Записів поки немає</h3>
          <p style={{ color: "#a0aec0", marginTop: "10px" }}>Почніть вести щоденник прямо зараз!</p>
        </div>
      ) : (
        Object.entries(groupedByDate)
          .sort(([dateA], [dateB]) => dateB.localeCompare(dateA))
          .map(([entryDate, dayEntries]) => (
            <div key={entryDate}>
              <div style={styles.dateHeader}>📅 {entryDate}</div>
              {dayEntries.map((entry, index) => (
                <EntryCard key={entry.id || index} entry={entry} />
              ))}
            </div>
          ))
      )}
    </div>
  );
}