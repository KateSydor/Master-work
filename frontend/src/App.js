import { useState, useEffect } from "react";

const API_URL = "http://127.0.0.1:8000";

// ========================
// Styles
// ========================
const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
    backgroundAttachment: "fixed",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  header: {
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    padding: "20px 40px",
    color: "white",
    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
  },
  headerContent: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
  },
  logo: { fontSize: "24px", fontWeight: "700" },
  nav: { display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" },
  navButton: {
    background: "rgba(255,255,255,0.15)",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    padding: "10px 20px",
    borderRadius: "12px",
    color: "white",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    fontSize: "14px",
  },
  content: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "50px 20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
    gap: "30px",
    marginTop: "30px",
  },
  card: {
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderRadius: "24px",
    padding: "30px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    transition: "all 0.3s ease",
  },
  infoCard: {
    background: "linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    border: "1px solid rgba(255, 255, 255, 0.3)",
  },
  authCard: {
    maxWidth: "500px",
    margin: "80px auto",
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderRadius: "24px",
    padding: "40px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
  },
  title: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "20px",
    color: "#2d3748",
  },
  textarea: {
    width: "100%",
    minHeight: "180px",
    padding: "15px",
    borderRadius: "16px",
    border: "2px solid rgba(102, 126, 234, 0.2)",
    fontSize: "16px",
    fontFamily: "inherit",
    resize: "vertical",
    transition: "all 0.3s ease",
    backgroundColor: "rgba(248, 250, 252, 0.8)",
    outline: "none",
    boxSizing: "border-box",
  },
  input: {
    width: "100%",
    padding: "15px",
    borderRadius: "16px",
    border: "2px solid rgba(102, 126, 234, 0.2)",
    fontSize: "16px",
    marginTop: "15px",
    backgroundColor: "rgba(248, 250, 252, 0.8)",
    outline: "none",
    boxSizing: "border-box",
    transition: "all 0.3s ease",
  },
  button: {
    width: "100%",
    padding: "16px",
    marginTop: "20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "16px",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 8px 20px rgba(102, 126, 234, 0.5)",
  },
  secondaryButton: {
    width: "100%",
    padding: "16px",
    marginTop: "15px",
    background: "transparent",
    color: "#667eea",
    border: "2px solid #667eea",
    borderRadius: "16px",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  result: {
    marginTop: "20px",
    padding: "20px",
    borderRadius: "16px",
    background: "linear-gradient(135deg, rgba(240, 147, 251, 0.9) 0%, rgba(245, 87, 108, 0.9) 100%)",
    backdropFilter: "blur(10px)",
    color: "white",
    border: "1px solid rgba(255, 255, 255, 0.3)",
  },
  entryCard: {
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(10px)",
    borderRadius: "16px",
    padding: "20px",
    marginBottom: "15px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    border: "1px solid rgba(255, 255, 255, 0.5)",
    transition: "all 0.3s ease",
    position: "relative",
  },
  dateHeader: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#fff",
    marginTop: "30px",
    marginBottom: "15px",
    textShadow: "0 2px 10px rgba(0,0,0,0.2)",
  },
  chip: {
    display: "inline-block",
    padding: "8px 16px",
    background: "rgba(255,255,255,0.25)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    marginRight: "10px",
    marginTop: "10px",
    fontSize: "14px",
    fontWeight: "600",
    border: "1px solid rgba(255, 255, 255, 0.3)",
  },
  errorMessage: {
    marginTop: "15px",
    padding: "12px",
    borderRadius: "12px",
    background: "rgba(239, 68, 68, 0.1)",
    color: "#dc2626",
    fontSize: "14px",
    border: "1px solid rgba(239, 68, 68, 0.3)",
  },
  successMessage: {
    marginTop: "15px",
    padding: "12px",
    borderRadius: "12px",
    background: "rgba(34, 197, 94, 0.1)",
    color: "#16a34a",
    fontSize: "14px",
    border: "1px solid rgba(34, 197, 94, 0.3)",
  },
  deleteButton: {
    position: "absolute",
    top: "12px",
    right: "12px",
    background: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    borderRadius: "8px",
    padding: "6px 12px",
    cursor: "pointer",
    fontSize: "13px",
    color: "#dc2626",
    fontWeight: "600",
    transition: "all 0.2s ease",
  },
  statCard: {
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "20px",
    padding: "24px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    textAlign: "center",
  },
  statNumber: {
    fontSize: "42px",
    fontWeight: "800",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "5px",
  },
  statLabel: {
    fontSize: "14px",
    color: "#718096",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },
  emotionBar: {
    display: "flex",
    alignItems: "center",
    marginBottom: "12px",
    gap: "12px",
  },
  emotionBarFill: {
    height: "28px",
    borderRadius: "14px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    transition: "width 0.6s ease",
    minWidth: "30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingRight: "10px",
    color: "white",
    fontSize: "12px",
    fontWeight: "700",
  },
};

// Emoji mapping for emotions
const emotionEmoji = {
  "радість": "😊",
  "смуток": "😢",
  "злість": "😡",
  "страх": "😰",
  "любов": "❤️",
  "здивування": "😲",
  "відраза": "🤢",
  "нейтральний стан": "😐",
};


// ========================
// Auth Page
// ========================
function AuthPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async () => {
    setError("");
    setSuccess("");

    if (!username || !password) {
      setError("Заповніть всі поля");
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setError("Паролі не співпадають");
      return;
    }

    if (password.length < 4) {
      setError("Пароль повинен містити мінімум 4 символи");
      return;
    }

    setLoading(true);

    try {
      const endpoint = isLogin ? "/login" : "/register";
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        if (isLogin) {
          setSuccess("Успішний вхід!");
          localStorage.setItem("token", data.access_token);
          localStorage.setItem("username", data.username);
          setTimeout(() => onLogin(data.username, data.access_token), 800);
        } else {
          setSuccess("Реєстрація успішна! Тепер увійдіть.");
          setTimeout(() => {
            setIsLogin(true);
            setPassword("");
            setConfirmPassword("");
            setSuccess("");
          }, 2000);
        }
      } else {
        setError(data.detail || "Помилка авторизації");
      }
    } catch (err) {
      setError("Помилка з'єднання з сервером");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const inputFocusHandlers = {
    onFocus: (e) => {
      e.target.style.borderColor = "#667eea";
      e.target.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1)";
    },
    onBlur: (e) => {
      e.target.style.borderColor = "rgba(102, 126, 234, 0.2)";
      e.target.style.boxShadow = "none";
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.authCard}>
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{ fontSize: "60px", marginBottom: "15px" }}>🧠</div>
          <h2 style={{ fontSize: "32px", fontWeight: "700", color: "#2d3748", marginBottom: "10px" }}>
            Емоційний Щоденник
          </h2>
          <p style={{ color: "#718096", fontSize: "16px" }}>
            {isLogin ? "Увійдіть до свого акаунту" : "Створіть новий акаунт"}
          </p>
        </div>

        <input
          type="text"
          style={styles.input}
          placeholder="Ім'я користувача"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          {...inputFocusHandlers}
        />
        <input
          type="password"
          style={styles.input}
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          {...inputFocusHandlers}
        />
        {!isLogin && (
          <input
            type="password"
            style={styles.input}
            placeholder="Підтвердіть пароль"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            {...inputFocusHandlers}
          />
        )}

        <button
          style={styles.button}
          onClick={handleSubmit}
          disabled={loading}
          onMouseEnter={(e) => { if (!loading) e.target.style.transform = "translateY(-2px)"; }}
          onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; }}
        >
          {loading ? "⏳ Завантаження..." : isLogin ? "Увійти" : "Зареєструватися"}
        </button>

        <button
          style={styles.secondaryButton}
          onClick={() => { setIsLogin(!isLogin); setError(""); setSuccess(""); }}
          onMouseEnter={(e) => { e.target.style.background = "rgba(102, 126, 234, 0.1)"; }}
          onMouseLeave={(e) => { e.target.style.background = "transparent"; }}
        >
          {isLogin ? "Створити новий акаунт" : "Вже є акаунт? Увійти"}
        </button>

        {error && <div style={styles.errorMessage}>❌ {error}</div>}
        {success && <div style={styles.successMessage}>✅ {success}</div>}
      </div>
    </div>
  );
}


// ========================
// Header
// ========================
function Header({ currentPage, setCurrentPage, username, onLogout }) {
  const [loggingOut, setLoggingOut] = useState(false);

  const pages = [
    { key: "new", label: "✏️ Новий запис" },
    { key: "entries", label: "📖 Мої записи" },
    { key: "stats", label: "📊 Статистика" },
  ];

  return (
    <div style={styles.header}>
      <div style={styles.headerContent}>
        <div style={styles.logo}>🧠 Емоційний Щоденник</div>
        <div style={styles.nav}>
          {pages.map((page) => (
            <button
              key={page.key}
              style={{
                ...styles.navButton,
                background: currentPage === page.key
                  ? "rgba(255,255,255,0.3)"
                  : "rgba(255,255,255,0.15)",
              }}
              onClick={() => setCurrentPage(page.key)}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255,255,255,0.3)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background =
                  currentPage === page.key
                    ? "rgba(255,255,255,0.3)"
                    : "rgba(255,255,255,0.15)";
                e.target.style.transform = "translateY(0)";
              }}
            >
              {page.label}
            </button>
          ))}
          <span style={{ marginLeft: "10px", fontWeight: "600" }}>👤 {username}</span>
          <button
            style={styles.navButton}
            onClick={async () => {
              setLoggingOut(true);
              await onLogout();
            }}
            disabled={loggingOut}
            onMouseEnter={(e) => {
              if (!loggingOut) e.target.style.background = "rgba(239, 68, 68, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "rgba(255,255,255,0.15)";
            }}
          >
            {loggingOut ? "⏳ Вихід..." : "🚪 Вийти"}
          </button>
        </div>
      </div>
    </div>
  );
}


// ========================
// New Entry Form
// ========================
function NewEntryForm({ token }) {
  const today = new Date().toISOString().split("T")[0];
  const [text, setText] = useState("");
  const [date, setDate] = useState(today);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const saveEntry = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError("");

    try {
      const analyzeRes = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!analyzeRes.ok) throw new Error("Помилка аналізу тексту");

      const analysis = await analyzeRes.json();
      setResult(analysis);

      const saveRes = await fetch(`${API_URL}/diary`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          text,
          date,
          emotion: analysis["визначена_емоція"],
          confidence: analysis["ймовірність"],
        }),
      });

      if (!saveRes.ok) throw new Error("Помилка збереження запису");

      setText("");
      setTimeout(() => setResult(null), 6000);
    } catch (err) {
      setError(err.message || "Щось пішло не так");
      console.error("Помилка:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.grid}>
      <div style={{ ...styles.card, ...styles.infoCard }}>
        <div style={{ fontSize: "60px", marginBottom: "20px" }}>🧠</div>
        <h2 style={{ fontSize: "36px", fontWeight: "700", marginBottom: "20px" }}>
          Емоційний Щоденник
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
          ✏️ Новий запис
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
            e.target.style.borderColor = "rgba(102, 126, 234, 0.2)";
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
          style={{
            ...styles.button,
            opacity: loading || !text.trim() ? 0.6 : 1,
            cursor: loading || !text.trim() ? "not-allowed" : "pointer",
          }}
          onClick={saveEntry}
          disabled={loading || !text.trim()}
          onMouseEnter={(e) => {
            if (!loading && text.trim()) e.target.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
          }}
        >
          {loading ? "⏳ Аналізую..." : "Зберегти запис"}
        </button>

        {error && <div style={styles.errorMessage}>❌ {error}</div>}

        {result && (
          <div style={styles.result}>
            <h4 style={{ fontSize: "20px", marginBottom: "10px", fontWeight: "600" }}>
              🎯 Результат аналізу
            </h4>
            <p style={{ fontSize: "18px", marginBottom: "5px" }}>
              <strong>Емоція:</strong> {emotionEmoji[result["визначена_емоція"]] || "🔍"}{" "}
              {result["визначена_емоція"]}
            </p>
            <p style={{ fontSize: "18px" }}>
              <strong>Впевненість:</strong> {(result["ймовірність"] * 100).toFixed(1)}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
}


// ========================
// Entries List
// ========================
function EntriesList({ token }) {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchEntries = () => {
    setLoading(true);
    fetch(`${API_URL}/diary`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setEntries(Array.isArray(data) ? data : data.entries || []);
      })
      .catch((err) => {
        console.error("Помилка завантаження:", err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchEntries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleDelete = async (entryId) => {
    if (!window.confirm("Видалити цей запис?")) return;
    setDeletingId(entryId);
    try {
      const res = await fetch(`${API_URL}/diary/${entryId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok || res.status === 204) {
        setEntries((prev) => prev.filter((e) => e.id !== entryId));
      } else {
        alert("Не вдалося видалити запис");
      }
    } catch (err) {
      console.error("Помилка видалення:", err);
    } finally {
      setDeletingId(null);
    }
  };

  const groupedByDate = entries.reduce((acc, entry) => {
    const dateKey = entry.date || "Без дати";
    acc[dateKey] = acc[dateKey] || [];
    acc[dateKey].push(entry);
    return acc;
  }, {});

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2 style={{ ...styles.title, color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>
          ⏳ Завантаження...
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ ...styles.card, textAlign: "center", padding: "40px", background: "rgba(254,226,226,0.9)" }}>
        <h3 style={{ color: "#c00", marginBottom: "10px" }}>❌ Помилка завантаження</h3>
        <p style={{ color: "#666" }}>{error}</p>
        <button
          style={{ ...styles.button, maxWidth: "200px", margin: "20px auto 0" }}
          onClick={fetchEntries}
        >
          🔄 Спробувати знову
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ ...styles.title, color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>
        📖 Мої записи ({entries.length})
      </h2>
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
              {dayEntries.map((entry) => (
                <div
                  key={entry.id}
                  style={styles.entryCard}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
                  }}
                >
                  <button
                    style={styles.deleteButton}
                    onClick={() => handleDelete(entry.id)}
                    disabled={deletingId === entry.id}
                    onMouseEnter={(e) => {
                      e.target.style.background = "rgba(239, 68, 68, 0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "rgba(239, 68, 68, 0.1)";
                    }}
                  >
                    {deletingId === entry.id ? "⏳" : "🗑️ Видалити"}
                  </button>
                  <p style={{ fontSize: "16px", lineHeight: "1.7", marginBottom: "15px", color: "#2d3748", paddingRight: "100px" }}>
                    {entry.text}
                  </p>
                  <div style={{ display: "flex", gap: "15px", fontSize: "14px", color: "#718096", flexWrap: "wrap" }}>
                    <span>
                      {emotionEmoji[entry.emotion] || "🔍"}{" "}
                      <strong>Емоція:</strong> {entry.emotion || "Невідомо"}
                    </span>
                    <span>•</span>
                    <span>
                      <strong>Впевненість:</strong>{" "}
                      {((entry.confidence || 0) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))
      )}
    </div>
  );
}


// ========================
// Statistics Page
// ========================
function StatsPage({ token }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/diary/stats/emotions`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => setStats(data))
      .catch((err) => {
        console.error("Помилка завантаження статистики:", err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2 style={{ ...styles.title, color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>
          ⏳ Завантаження статистики...
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ ...styles.card, textAlign: "center", padding: "40px", background: "rgba(254,226,226,0.9)" }}>
        <h3 style={{ color: "#c00" }}>❌ Помилка</h3>
        <p style={{ color: "#666" }}>{error}</p>
      </div>
    );
  }

  if (!stats || stats.total_entries === 0) {
    return (
      <div style={{ ...styles.card, textAlign: "center", padding: "60px 30px" }}>
        <div style={{ fontSize: "60px", marginBottom: "20px" }}>📊</div>
        <h3 style={{ fontSize: "24px", color: "#718096" }}>Недостатньо даних</h3>
        <p style={{ color: "#a0aec0", marginTop: "10px" }}>
          Додайте записи до щоденника, щоб побачити статистику
        </p>
      </div>
    );
  }

  const maxCount = Math.max(...Object.values(stats.emotion_counts));

  // Sort emotions by count descending
  const sortedEmotions = Object.entries(stats.emotion_counts).sort(
    ([, a], [, b]) => b - a
  );

  // Find dominant emotion
  const dominantEmotion = sortedEmotions[0]?.[0] || "—";

  return (
    <div>
      <h2 style={{ ...styles.title, color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>
        📊 Статистика емоцій
      </h2>

      {/* Summary cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{stats.total_entries}</div>
          <div style={styles.statLabel}>Всього записів</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>
            {emotionEmoji[dominantEmotion] || "🔍"}
          </div>
          <div style={styles.statLabel}>Домінантна емоція</div>
          <div style={{ fontSize: "16px", color: "#4a5568", fontWeight: "600", marginTop: "5px" }}>
            {dominantEmotion}
          </div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>
            {(stats.average_confidence * 100).toFixed(0)}%
          </div>
          <div style={styles.statLabel}>Середня впевненість</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{Object.keys(stats.emotion_counts).length}</div>
          <div style={styles.statLabel}>Різних емоцій</div>
        </div>
      </div>

      {/* Emotion distribution */}
      <div style={{ ...styles.card, marginBottom: "30px" }}>
        <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#2d3748", marginBottom: "25px" }}>
          📈 Розподіл емоцій
        </h3>
        {sortedEmotions.map(([emotion, count]) => (
          <div key={emotion} style={styles.emotionBar}>
            <span style={{ minWidth: "160px", fontSize: "15px", fontWeight: "600", color: "#4a5568" }}>
              {emotionEmoji[emotion] || "🔍"} {emotion}
            </span>
            <div
              style={{
                ...styles.emotionBarFill,
                width: `${(count / maxCount) * 100}%`,
              }}
            >
              {count}
            </div>
          </div>
        ))}
      </div>

      {/* Recent emotions timeline */}
      {stats.recent_emotions && stats.recent_emotions.length > 0 && (
        <div style={styles.card}>
          <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#2d3748", marginBottom: "25px" }}>
            🕐 Останні записи
          </h3>
          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
            {stats.recent_emotions.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: "linear-gradient(135deg, #f8fafc, #edf2f7)",
                  borderRadius: "16px",
                  padding: "16px",
                  textAlign: "center",
                  minWidth: "120px",
                  flex: "1",
                  border: "1px solid #e2e8f0",
                }}
              >
                <div style={{ fontSize: "32px", marginBottom: "8px" }}>
                  {emotionEmoji[item.emotion] || "🔍"}
                </div>
                <div style={{ fontSize: "13px", fontWeight: "600", color: "#4a5568" }}>
                  {item.emotion}
                </div>
                <div style={{ fontSize: "12px", color: "#a0aec0", marginTop: "4px" }}>
                  {item.date}
                </div>
                <div style={{ fontSize: "11px", color: "#718096", marginTop: "2px" }}>
                  {((item.confidence || 0) * 100).toFixed(0)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


// ========================
// Main App
// ========================
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [token, setToken] = useState("");
  const [currentPage, setCurrentPage] = useState("new");

  // Restore session from localStorage
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUsername = localStorage.getItem("username");
    if (savedToken && savedUsername) {
      setToken(savedToken);
      setUsername(savedUsername);
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (user, authToken) => {
    setUsername(user);
    setToken(authToken);
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (err) {
      console.error("Помилка при logout:", err);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      setUsername("");
      setToken("");
      setIsAuthenticated(false);
      setCurrentPage("new");
    }
  };

  if (!isAuthenticated) {
    return <AuthPage onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "entries":
        return <EntriesList token={token} />;
      case "stats":
        return <StatsPage token={token} />;
      default:
        return <NewEntryForm token={token} />;
    }
  };

  return (
    <div style={styles.container}>
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        username={username}
        onLogout={handleLogout}
      />
      <div style={styles.content}>{renderPage()}</div>
    </div>
  );
}