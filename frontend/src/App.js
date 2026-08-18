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
  helperText: {
    fontSize: "13px",
    color: "#718096",
    marginTop: "8px",
    lineHeight: "1.5",
  },
  promptGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
    gap: "10px",
    marginTop: "15px",
  },
  promptButton: {
    border: "1px solid rgba(102, 126, 234, 0.25)",
    background: "rgba(102, 126, 234, 0.08)",
    color: "#4c51bf",
    borderRadius: "14px",
    padding: "10px 12px",
    cursor: "pointer",
    fontWeight: "600",
    textAlign: "left",
    transition: "all 0.2s ease",
  },
  filterPanel: {
    background: "rgba(255, 255, 255, 0.95)",
    borderRadius: "20px",
    padding: "20px",
    marginBottom: "24px",
    boxShadow: "0 8px 28px rgba(0,0,0,0.08)",
    border: "1px solid rgba(255, 255, 255, 0.25)",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "14px",
    alignItems: "end",
  },
  select: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "14px",
    border: "2px solid rgba(102, 126, 234, 0.2)",
    fontSize: "15px",
    backgroundColor: "rgba(248, 250, 252, 0.95)",
    outline: "none",
    boxSizing: "border-box",
  },
  compactButton: {
    padding: "12px 16px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "14px",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 6px 16px rgba(102, 126, 234, 0.35)",
  },
  progressTrack: {
    width: "100%",
    height: "10px",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.35)",
    overflow: "hidden",
    marginTop: "10px",
  },
  progressFill: {
    height: "100%",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.95)",
    transition: "width 0.5s ease",
  },
  insightGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "18px",
    marginBottom: "30px",
  },
  dashboardHero: {
    background: "linear-gradient(135deg, rgba(255,255,255,0.96), rgba(255,255,255,0.86))",
    borderRadius: "28px",
    padding: "32px",
    boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
    border: "1px solid rgba(255,255,255,0.35)",
    marginBottom: "28px",
  },
  dashboardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px",
    marginBottom: "28px",
  },
  indexBadge: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "96px",
    padding: "12px 18px",
    borderRadius: "999px",
    color: "white",
    fontWeight: "900",
    fontSize: "28px",
    boxShadow: "0 8px 22px rgba(0,0,0,0.16)",
  },
  miniTimeline: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(34px, 1fr))",
    gap: "6px",
    alignItems: "end",
    minHeight: "96px",
    marginTop: "18px",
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

const emotionColors = {
  "радість": "#f6ad55",
  "смуток": "#63b3ed",
  "злість": "#fc8181",
  "страх": "#9f7aea",
  "любов": "#f687b3",
  "здивування": "#4fd1c5",
  "відраза": "#68d391",
  "нейтральний стан": "#a0aec0",
};

const writingPrompts = [
  "Сьогодні я відчула/відчув...",
  "Найважливіша подія дня — ...",
  "Мені допомогло заспокоїтись...",
  "Завтра я хочу спробувати...",
];

const normalizeConfidence = (value) => Math.max(0, Math.min(1, Number(value) || 0));

const parseTags = (tags) => String(tags || "")
  .split(",")
  .map((tag) => tag.trim())
  .filter(Boolean);

const getIndexColor = (index) => {
  if (index >= 35) return "#38a169";
  if (index >= 10) return "#68d391";
  if (index > -10) return "#a0aec0";
  if (index > -35) return "#f6ad55";
  return "#e53e3e";
};

const getIndexLabel = (index) => {
  if (index >= 35) return "позитивна динаміка";
  if (index >= 10) return "помірно позитивно";
  if (index > -10) return "нейтрально";
  if (index > -35) return "потребує уваги";
  return "складний період";
};

const downloadCsv = (entries) => {
  const escapeCsv = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const rows = [
    ["date", "emotion", "confidence", "tags", "text"],
    ...entries.map((entry) => [
      entry.date,
      entry.emotion,
      `${(normalizeConfidence(entry.confidence) * 100).toFixed(1)}%`,
      entry.tags,
      entry.text,
    ]),
  ];
  const csv = rows.map((row) => row.map(escapeCsv).join(",")).join("\n");
  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `emotion-diary-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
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
    { key: "dashboard", label: "🏠 Dashboard" },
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
// Dashboard Page
// ========================
function DashboardPage({ token, setCurrentPage }) {
  const [dashboard, setDashboard] = useState(null);
  const [emotionalIndex, setEmotionalIndex] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const authHeaders = { Authorization: `Bearer ${token}` };
    Promise.all([
      fetch(`${API_URL}/diary/dashboard`, { headers: authHeaders }).then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      }),
      fetch(`${API_URL}/diary/index/emotional`, { headers: authHeaders }).then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      }),
    ])
      .then(([dashboardData, indexData]) => {
        setDashboard(dashboardData);
        setEmotionalIndex(indexData);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2 style={{ ...styles.title, color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>
          ⏳ Завантаження dashboard...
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

  const weekIndex = dashboard?.week_index ?? 0;
  const monthIndex = dashboard?.month_index ?? 0;
  const timeline = emotionalIndex?.timeline || [];
  const maxAbs = 100;

  return (
    <div>
      <div style={styles.dashboardHero}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "24px", flexWrap: "wrap", alignItems: "center" }}>
          <div>
            <h2 style={{ ...styles.title, marginBottom: "10px" }}>🏠 Персональний dashboard</h2>
            <p style={{ color: "#4a5568", lineHeight: "1.7", margin: 0 }}>
              Короткий огляд ваших записів, емоційної динаміки та активності щоденника.
            </p>
          </div>
          <button style={{ ...styles.compactButton, minWidth: "190px" }} onClick={() => setCurrentPage("new")}>
            ✏️ Додати запис
          </button>
        </div>
      </div>

      <div style={styles.dashboardGrid}>
        <div style={styles.statCard}>
          <div style={{ ...styles.indexBadge, background: getIndexColor(weekIndex) }}>{weekIndex}</div>
          <div style={{ ...styles.statLabel, marginTop: "12px" }}>Індекс тижня</div>
          <p style={{ color: "#718096", marginBottom: 0 }}>{getIndexLabel(weekIndex)}</p>
        </div>
        <div style={styles.statCard}>
          <div style={{ ...styles.indexBadge, background: getIndexColor(monthIndex) }}>{monthIndex}</div>
          <div style={{ ...styles.statLabel, marginTop: "12px" }}>Індекс місяця</div>
          <p style={{ color: "#718096", marginBottom: 0 }}>{getIndexLabel(monthIndex)}</p>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{dashboard?.streak_days || 0}</div>
          <div style={styles.statLabel}>Streak днів</div>
          <p style={{ color: "#718096", marginBottom: 0 }}>🔥 серія щоденника</p>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{dashboard?.total_entries || 0}</div>
          <div style={styles.statLabel}>Усього записів</div>
          <p style={{ color: "#718096", marginBottom: 0 }}>сьогодні: {dashboard?.today_entries || 0}</p>
        </div>
      </div>

      <div style={styles.dashboardGrid}>
        <div style={styles.card}>
          <h3 style={{ color: "#2d3748", marginTop: 0 }}>🌤️ Поточні емоції</h3>
          <p><strong>Сьогодні:</strong> {dashboard?.today_emotion ? `${emotionEmoji[dashboard.today_emotion] || "🔍"} ${dashboard.today_emotion}` : "ще немає запису"}</p>
          <p><strong>Тиждень:</strong> {dashboard?.week_emotion ? `${emotionEmoji[dashboard.week_emotion] || "🔍"} ${dashboard.week_emotion}` : "—"}</p>
          <p><strong>Місяць:</strong> {dashboard?.month_emotion ? `${emotionEmoji[dashboard.month_emotion] || "🔍"} ${dashboard.month_emotion}` : "—"}</p>
        </div>
        <div style={styles.card}>
          <h3 style={{ color: "#2d3748", marginTop: 0 }}>📈 Індекс за 30 днів</h3>
          <div style={styles.miniTimeline}>
            {timeline.map((day) => (
              <div
                key={day.date}
                title={`${day.date}: ${day.index}`}
                style={{
                  height: `${Math.max(8, Math.abs(day.index) / maxAbs * 80)}px`,
                  background: getIndexColor(day.index),
                  borderRadius: "8px 8px 3px 3px",
                  opacity: day.entries_count ? 1 : 0.22,
                  alignSelf: day.index >= 0 ? "end" : "start",
                }}
              />
            ))}
          </div>
          <p style={styles.helperText}>Кожен стовпчик — день. Колір і висота показують емоційний індекс.</p>
        </div>
      </div>

      {dashboard?.recent?.length > 0 && (
        <div style={styles.card}>
          <h3 style={{ color: "#2d3748", marginTop: 0 }}>🕐 Останні записи</h3>
          {dashboard.recent.map((entry, index) => (
            <div key={`${entry.date}-${index}`} style={{ padding: "12px 0", borderBottom: index === dashboard.recent.length - 1 ? "none" : "1px solid #e2e8f0" }}>
              <strong>{emotionEmoji[entry.emotion] || "🔍"} {entry.emotion}</strong>
              <span style={{ color: "#718096" }}> · {entry.date}</span>
              <p style={{ color: "#4a5568", marginBottom: 0 }}>{entry.text}</p>
            </div>
          ))}
        </div>
      )}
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
  const [tags, setTags] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const addPrompt = (prompt) => {
    setText((current) => current ? `${current}\n\n${prompt} ` : `${prompt} `);
    setSuccess("");
    setError("");
  };

  const saveEntry = async () => {
    if (!text.trim()) {
      setError("Напишіть хоча б кілька речень перед аналізом.");
      return;
    }
    setLoading(true);
    setError("");
    setSuccess("");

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
          tags,
        }),
      });

      if (!saveRes.ok) throw new Error("Помилка збереження запису");

      setText("");
      setTags("");
      setSuccess("Запис збережено. Його вже можна знайти у розділі “Мої записи”.");
      setTimeout(() => setResult(null), 6000);
      setTimeout(() => setSuccess(""), 6000);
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
        <div style={styles.promptGrid}>
          {writingPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              style={styles.promptButton}
              onClick={() => addPrompt(prompt)}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(102, 126, 234, 0.14)";
                e.target.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(102, 126, 234, 0.08)";
                e.target.style.transform = "translateY(0)";
              }}
            >
              {prompt}
            </button>
          ))}
        </div>
        <p style={{ ...styles.helperText, marginBottom: "12px" }}>
          Підказки можна натискати кілька разів — вони допомагають швидше почати рефлексію.
        </p>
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
        <div style={{ ...styles.helperText, display: "flex", justifyContent: "space-between", gap: "12px" }}>
          <span>{text.trim().split(/\s+/).filter(Boolean).length} слів</span>
          <span>{text.length} символів</span>
        </div>
        <input
          type="date"
          style={styles.input}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          type="text"
          style={styles.input}
          placeholder="Теги через кому: робота, сімʼя, навчання..."
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
        <p style={styles.helperText}>
          Теги допоможуть пізніше швидше знаходити записи за контекстом.
        </p>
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
        {success && <div style={styles.successMessage}>✅ {success}</div>}

        {result && (
          <div style={{
            ...styles.result,
            background: `linear-gradient(135deg, ${emotionColors[result["визначена_емоція"]] || "#667eea"} 0%, #764ba2 100%)`,
          }}>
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
            <div style={styles.progressTrack}>
              <div
                style={{
                  ...styles.progressFill,
                  width: `${normalizeConfidence(result["ймовірність"]) * 100}%`,
                }}
              />
            </div>
            {Array.isArray(result.top_3) && result.top_3.length > 0 && (
              <div style={{ marginTop: "16px" }}>
                <strong>Top-3 варіанти:</strong>
                {result.top_3.map((item) => (
                  <div key={item["емоція"]} style={{ marginTop: "8px" }}>
                    {emotionEmoji[item["емоція"]] || "🔍"} {item["емоція"]} — {(normalizeConfidence(item["ймовірність"]) * 100).toFixed(1)}%
                  </div>
                ))}
              </div>
            )}
            {result["пояснення"] && (
              <p style={{ marginTop: "14px", lineHeight: "1.6", opacity: 0.95 }}>
                ℹ️ {result["пояснення"]}
              </p>
            )}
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
  const [searchTerm, setSearchTerm] = useState("");
  const [emotionFilter, setEmotionFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({ text: "", date: "", tags: "" });
  const [savingEdit, setSavingEdit] = useState(false);

  const fetchEntries = () => {
    setLoading(true);
    setError(null);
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

  const startEdit = (entry) => {
    setEditingId(entry.id);
    setEditDraft({
      text: entry.text || "",
      date: entry.date || new Date().toISOString().split("T")[0],
      tags: entry.tags || "",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditDraft({ text: "", date: "", tags: "" });
  };

  const saveEdit = async (entryId) => {
    if (!editDraft.text.trim()) {
      alert("Текст запису не може бути порожнім");
      return;
    }

    setSavingEdit(true);
    try {
      const analyzeRes = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: editDraft.text }),
      });
      if (!analyzeRes.ok) throw new Error("Не вдалося повторно проаналізувати текст");
      const analysis = await analyzeRes.json();

      const res = await fetch(`${API_URL}/diary/${entryId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          text: editDraft.text,
          date: editDraft.date,
          tags: editDraft.tags,
          emotion: analysis["визначена_емоція"],
          confidence: analysis["ймовірність"],
        }),
      });

      if (!res.ok) throw new Error("Не вдалося зберегти зміни");
      const updatedEntry = await res.json();
      setEntries((prev) => prev.map((entry) => entry.id === entryId ? updatedEntry : entry));
      cancelEdit();
    } catch (err) {
      alert(err.message || "Помилка редагування запису");
    } finally {
      setSavingEdit(false);
    }
  };

  const uniqueEmotions = Array.from(
    new Set(entries.map((entry) => entry.emotion).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  const filteredEntries = entries
    .filter((entry) => {
      const normalizedSearch = searchTerm.trim().toLowerCase();
      const matchesText = `${entry.text || ""} ${entry.tags || ""}`.toLowerCase().includes(normalizedSearch);
      const matchesEmotion = emotionFilter === "all" || entry.emotion === emotionFilter;
      return matchesText && matchesEmotion;
    })
    .sort((a, b) => {
      const dateCompare = String(b.date || "").localeCompare(String(a.date || ""));
      return sortOrder === "newest" ? dateCompare : -dateCompare;
    });

  const groupedByDate = filteredEntries.reduce((acc, entry) => {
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
        📖 Мої записи ({filteredEntries.length} із {entries.length})
      </h2>
      <div style={styles.filterPanel}>
        <label style={{ fontWeight: "700", color: "#4a5568" }}>
          Пошук
          <input
            style={{ ...styles.select, marginTop: "8px" }}
            type="search"
            placeholder="Знайти слово або фразу..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </label>
        <label style={{ fontWeight: "700", color: "#4a5568" }}>
          Емоція
          <select
            style={{ ...styles.select, marginTop: "8px" }}
            value={emotionFilter}
            onChange={(e) => setEmotionFilter(e.target.value)}
          >
            <option value="all">Усі емоції</option>
            {uniqueEmotions.map((emotion) => (
              <option key={emotion} value={emotion}>
                {emotionEmoji[emotion] || "🔍"} {emotion}
              </option>
            ))}
          </select>
        </label>
        <label style={{ fontWeight: "700", color: "#4a5568" }}>
          Сортування
          <select
            style={{ ...styles.select, marginTop: "8px" }}
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="newest">Спочатку нові</option>
            <option value="oldest">Спочатку старі</option>
          </select>
        </label>
        <button
          style={{ ...styles.compactButton, opacity: filteredEntries.length ? 1 : 0.55 }}
          onClick={() => downloadCsv(filteredEntries)}
          disabled={!filteredEntries.length}
        >
          ⬇️ Експорт CSV
        </button>
      </div>
      {Object.keys(groupedByDate).length === 0 ? (
        <div style={{ ...styles.card, textAlign: "center", padding: "60px 30px" }}>
          <div style={{ fontSize: "60px", marginBottom: "20px" }}>📝</div>
          <h3 style={{ fontSize: "24px", color: "#718096" }}>
            {entries.length ? "Нічого не знайдено" : "Записів поки немає"}
          </h3>
          <p style={{ color: "#a0aec0", marginTop: "10px" }}>
            {entries.length ? "Спробуйте змінити пошук або фільтр емоцій." : "Почніть вести щоденник прямо зараз!"}
          </p>
        </div>
      ) : (
        Object.entries(groupedByDate)
          .sort(([dateA], [dateB]) => sortOrder === "newest" ? dateB.localeCompare(dateA) : dateA.localeCompare(dateB))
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
                  <button
                    style={{
                      ...styles.deleteButton,
                      right: "125px",
                      background: "rgba(102, 126, 234, 0.1)",
                      border: "1px solid rgba(102, 126, 234, 0.3)",
                      color: "#4c51bf",
                    }}
                    onClick={() => startEdit(entry)}
                    disabled={editingId === entry.id || savingEdit}
                  >
                    ✏️ Редагувати
                  </button>
                  <div style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    background: `${emotionColors[entry.emotion] || "#a0aec0"}22`,
                    color: emotionColors[entry.emotion] || "#4a5568",
                    fontWeight: "800",
                    marginBottom: "14px",
                  }}>
                    <span>{emotionEmoji[entry.emotion] || "🔍"}</span>
                    <span>{entry.emotion || "Невідомо"}</span>
                  </div>
                  {editingId === entry.id ? (
                    <div>
                      <textarea
                        style={{ ...styles.textarea, minHeight: "140px" }}
                        value={editDraft.text}
                        onChange={(e) => setEditDraft((draft) => ({ ...draft, text: e.target.value }))}
                      />
                      <input
                        type="date"
                        style={styles.input}
                        value={editDraft.date}
                        onChange={(e) => setEditDraft((draft) => ({ ...draft, date: e.target.value }))}
                      />
                      <input
                        type="text"
                        style={styles.input}
                        placeholder="Теги через кому"
                        value={editDraft.tags}
                        onChange={(e) => setEditDraft((draft) => ({ ...draft, tags: e.target.value }))}
                      />
                      <div style={{ display: "flex", gap: "12px", marginTop: "14px", flexWrap: "wrap" }}>
                        <button
                          style={{ ...styles.compactButton, flex: "1", minWidth: "160px", opacity: savingEdit ? 0.6 : 1 }}
                          onClick={() => saveEdit(entry.id)}
                          disabled={savingEdit}
                        >
                          {savingEdit ? "⏳ Збереження..." : "💾 Зберегти"}
                        </button>
                        <button
                          style={{
                            ...styles.compactButton,
                            flex: "1",
                            minWidth: "160px",
                            background: "#edf2f7",
                            color: "#4a5568",
                            boxShadow: "none",
                          }}
                          onClick={cancelEdit}
                          disabled={savingEdit}
                        >
                          Скасувати
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p style={{ fontSize: "16px", lineHeight: "1.7", marginBottom: "15px", color: "#2d3748", paddingRight: "100px" }}>
                        {entry.text}
                      </p>
                      {parseTags(entry.tags).length > 0 && (
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
                          {parseTags(entry.tags).map((tag) => (
                            <span
                              key={tag}
                              style={{
                                padding: "6px 10px",
                                borderRadius: "999px",
                                background: "rgba(102, 126, 234, 0.1)",
                                color: "#4c51bf",
                                fontSize: "13px",
                                fontWeight: "700",
                              }}
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <div style={{ display: "flex", gap: "15px", fontSize: "14px", color: "#718096", flexWrap: "wrap" }}>
                        <span>
                          <strong>Впевненість:</strong>{" "}
                          {((entry.confidence || 0) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div style={{ ...styles.progressTrack, background: "#edf2f7" }}>
                        <div
                          style={{
                            ...styles.progressFill,
                            background: emotionColors[entry.emotion] || "#667eea",
                            width: `${normalizeConfidence(entry.confidence) * 100}%`,
                          }}
                        />
                      </div>
                    </>
                  )}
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
  const [weeklyReport, setWeeklyReport] = useState(null);
  const [monthlyReport, setMonthlyReport] = useState(null);
  const [emotionalIndex, setEmotionalIndex] = useState(null);
  const [tagAnalytics, setTagAnalytics] = useState(null);
  const [moodCalendar, setMoodCalendar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const authHeaders = { Authorization: `Bearer ${token}` };
    Promise.all([
      fetch(`${API_URL}/diary/stats/emotions`, { headers: authHeaders }).then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      }),
      fetch(`${API_URL}/diary/report/weekly`, { headers: authHeaders }).then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      }),
      fetch(`${API_URL}/diary/calendar`, { headers: authHeaders }).then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      }),
      fetch(`${API_URL}/diary/report/monthly`, { headers: authHeaders }).then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      }),
      fetch(`${API_URL}/diary/index/emotional`, { headers: authHeaders }).then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      }),
      fetch(`${API_URL}/diary/analytics/tags`, { headers: authHeaders }).then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      }),
    ])
      .then(([statsData, weeklyData, calendarData, monthlyData, indexData, tagData]) => {
        setStats(statsData);
        setWeeklyReport(weeklyData);
        setMoodCalendar(Array.isArray(calendarData) ? calendarData : []);
        setMonthlyReport(monthlyData);
        setEmotionalIndex(indexData);
        setTagAnalytics(tagData);
      })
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
  const confidencePercent = normalizeConfidence(stats.average_confidence) * 100;
  const recentCount = stats.recent_emotions?.length || 0;
  const dominantCount = sortedEmotions[0]?.[1] || 0;
  const dominantShare = stats.total_entries ? Math.round((dominantCount / stats.total_entries) * 100) : 0;
  const wellbeingTip = (() => {
    if (["смуток", "злість", "страх", "відраза"].includes(dominantEmotion)) {
      return "Останні записи часто мають складні емоції. Спробуйте додати короткий план підтримки: сон, прогулянка, розмова або пауза від перевантаження.";
    }
    if (["радість", "любов"].includes(dominantEmotion)) {
      return "Позитивні емоції добре повторювати: занотуйте, які події або люди найчастіше їх викликають.";
    }
    return "Нейтральний фон теж важливий: додайте більше деталей про контекст дня, щоб модель і статистика стали точнішими.";
  })();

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

      {weeklyReport && (
        <div style={{ ...styles.card, marginBottom: "30px" }}>
          <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#2d3748", marginBottom: "15px" }}>
            📆 Щотижневий звіт
          </h3>
          <p style={{ color: "#4a5568", lineHeight: "1.7", marginBottom: "18px" }}>
            {weeklyReport.summary}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "14px" }}>
            <div style={{ padding: "14px", borderRadius: "16px", background: "#f8fafc" }}>
              <strong>Період</strong>
              <div style={{ color: "#718096", marginTop: "6px" }}>
                {weeklyReport.period?.from} — {weeklyReport.period?.to}
              </div>
            </div>
            <div style={{ padding: "14px", borderRadius: "16px", background: "#f8fafc" }}>
              <strong>Активні дні</strong>
              <div style={{ color: "#718096", marginTop: "6px" }}>{weeklyReport.active_days}</div>
            </div>
            <div style={{ padding: "14px", borderRadius: "16px", background: "#f8fafc" }}>
              <strong>Домінантна емоція</strong>
              <div style={{ color: "#718096", marginTop: "6px" }}>
                {weeklyReport.dominant_emotion ? `${emotionEmoji[weeklyReport.dominant_emotion] || "🔍"} ${weeklyReport.dominant_emotion}` : "—"}
              </div>
            </div>
          </div>
        </div>
      )}

      {emotionalIndex && (
        <div style={{ ...styles.card, marginBottom: "30px" }}>
          <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#2d3748", marginBottom: "18px" }}>
            🧭 Емоційний індекс
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px" }}>
            <div style={{ padding: "18px", borderRadius: "18px", background: "#f8fafc", textAlign: "center" }}>
              <div style={{ ...styles.indexBadge, background: getIndexColor(emotionalIndex.overall_index) }}>
                {emotionalIndex.overall_index}
              </div>
              <div style={{ ...styles.statLabel, marginTop: "10px" }}>Загальний індекс</div>
              <p style={{ color: "#718096", marginBottom: 0 }}>{getIndexLabel(emotionalIndex.overall_index)}</p>
            </div>
            <div style={{ padding: "18px", borderRadius: "18px", background: "#f8fafc", textAlign: "center" }}>
              <div style={{ ...styles.indexBadge, background: getIndexColor(emotionalIndex.last_30_days_index) }}>
                {emotionalIndex.last_30_days_index}
              </div>
              <div style={{ ...styles.statLabel, marginTop: "10px" }}>Останні 30 днів</div>
              <p style={{ color: "#718096", marginBottom: 0 }}>{getIndexLabel(emotionalIndex.last_30_days_index)}</p>
            </div>
          </div>
        </div>
      )}

      {monthlyReport && (
        <div style={{ ...styles.card, marginBottom: "30px" }}>
          <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#2d3748", marginBottom: "15px" }}>
            🗓️ Місячний звіт
          </h3>
          <p style={{ color: "#4a5568", lineHeight: "1.7", marginBottom: "18px" }}>
            {monthlyReport.summary}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "14px" }}>
            <div style={{ padding: "14px", borderRadius: "16px", background: "#f8fafc" }}>
              <strong>Активні дні</strong>
              <div style={{ color: "#718096", marginTop: "6px" }}>{monthlyReport.active_days}</div>
            </div>
            <div style={{ padding: "14px", borderRadius: "16px", background: "#f8fafc" }}>
              <strong>Індекс місяця</strong>
              <div style={{ color: getIndexColor(monthlyReport.emotional_index), marginTop: "6px", fontWeight: "800" }}>
                {monthlyReport.emotional_index}
              </div>
            </div>
            <div style={{ padding: "14px", borderRadius: "16px", background: "#f8fafc" }}>
              <strong>Найкращий день</strong>
              <div style={{ color: "#718096", marginTop: "6px" }}>
                {monthlyReport.best_day ? `${monthlyReport.best_day.date} (${monthlyReport.best_day.index})` : "—"}
              </div>
            </div>
            <div style={{ padding: "14px", borderRadius: "16px", background: "#f8fafc" }}>
              <strong>Найскладніший день</strong>
              <div style={{ color: "#718096", marginTop: "6px" }}>
                {monthlyReport.worst_day ? `${monthlyReport.worst_day.date} (${monthlyReport.worst_day.index})` : "—"}
              </div>
            </div>
          </div>
        </div>
      )}

      {tagAnalytics && (tagAnalytics.tags?.length > 0 || tagAnalytics.possible_triggers?.length > 0) && (
        <div style={{ ...styles.card, marginBottom: "30px" }}>
          <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#2d3748", marginBottom: "18px" }}>
            🏷️ Аналітика тегів і можливих тригерів
          </h3>
          {tagAnalytics.possible_triggers?.length > 0 && (
            <div style={{ marginBottom: "18px" }}>
              <strong style={{ color: "#2d3748" }}>Можливі емоційні тригери:</strong>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "12px", marginTop: "12px" }}>
                {tagAnalytics.possible_triggers.slice(0, 4).map((trigger) => (
                  <div key={trigger.tag} style={{ padding: "14px", borderRadius: "16px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.18)" }}>
                    <strong>#{trigger.tag}</strong>
                    <div style={{ color: "#718096", marginTop: "6px" }}>
                      {emotionEmoji[trigger.possible_trigger_emotion] || "🔍"} {trigger.possible_trigger_emotion} · {trigger.entries_count} запис(ів)
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {tagAnalytics.tags?.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "12px" }}>
              {tagAnalytics.tags.slice(0, 8).map((tag) => (
                <div key={tag.tag} style={{ padding: "14px", borderRadius: "16px", background: "#f8fafc" }}>
                  <strong>#{tag.tag}</strong>
                  <div style={{ color: "#718096", marginTop: "6px" }}>
                    {tag.count} запис(ів) · {emotionEmoji[tag.dominant_emotion] || "🔍"} {tag.dominant_emotion}
                  </div>
                  <div style={{ color: getIndexColor(tag.emotional_index), fontWeight: "800", marginTop: "4px" }}>
                    індекс: {tag.emotional_index}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {Array.isArray(stats.top_3_emotions) && stats.top_3_emotions.length > 0 && (
        <div style={{ ...styles.card, marginBottom: "30px" }}>
          <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#2d3748", marginBottom: "18px" }}>
            🏆 Top-3 емоції за весь період
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px" }}>
            {stats.top_3_emotions.map((item, index) => (
              <div
                key={item.emotion}
                style={{
                  padding: "18px",
                  borderRadius: "18px",
                  background: `${emotionColors[item.emotion] || "#667eea"}18`,
                  border: `1px solid ${emotionColors[item.emotion] || "#667eea"}44`,
                }}
              >
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>
                  #{index + 1} {emotionEmoji[item.emotion] || "🔍"}
                </div>
                <strong style={{ color: "#2d3748" }}>{item.emotion}</strong>
                <div style={{ color: "#718096", marginTop: "6px" }}>
                  {item.count} запис(ів), {(normalizeConfidence(item.share) * 100).toFixed(0)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {moodCalendar.length > 0 && (
        <div style={{ ...styles.card, marginBottom: "30px" }}>
          <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#2d3748", marginBottom: "18px" }}>
            🗓️ Календар настрою
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: "12px" }}>
            {moodCalendar.slice(0, 35).map((day) => (
              <div
                key={day.date}
                title={`${day.date}: ${day.dominant_emotion}`}
                style={{
                  padding: "14px",
                  borderRadius: "16px",
                  background: `${emotionColors[day.dominant_emotion] || "#a0aec0"}22`,
                  border: `1px solid ${emotionColors[day.dominant_emotion] || "#a0aec0"}55`,
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "24px" }}>{emotionEmoji[day.dominant_emotion] || "🔍"}</div>
                <div style={{ fontWeight: "800", color: "#2d3748", marginTop: "6px" }}>{day.date}</div>
                <div style={{ fontSize: "12px", color: "#718096", marginTop: "4px" }}>
                  {day.entries_count} запис(ів)
                </div>
              </div>
            ))}
          </div>
          {moodCalendar.length > 35 && (
            <p style={styles.helperText}>Показано останні 35 днів із записами.</p>
          )}
        </div>
      )}

      <div style={styles.insightGrid}>
        <div style={styles.statCard}>
          <div style={{ fontSize: "32px", marginBottom: "10px" }}>💡</div>
          <div style={styles.statLabel}>Інсайт</div>
          <p style={{ color: "#4a5568", lineHeight: "1.6", marginBottom: 0 }}>
            {emotionEmoji[dominantEmotion] || "🔍"} Емоція “{dominantEmotion}” займає приблизно {dominantShare}% усіх записів.
          </p>
        </div>
        <div style={styles.statCard}>
          <div style={{ fontSize: "32px", marginBottom: "10px" }}>🎯</div>
          <div style={styles.statLabel}>Якість аналізу</div>
          <p style={{ color: "#4a5568", lineHeight: "1.6", marginBottom: 0 }}>
            Середня впевненість моделі — {confidencePercent.toFixed(0)}%. Якщо вона низька, пиши конкретніше: подія → думка → емоція.
          </p>
        </div>
        <div style={styles.statCard}>
          <div style={{ fontSize: "32px", marginBottom: "10px" }}>🌱</div>
          <div style={styles.statLabel}>Рекомендація</div>
          <p style={{ color: "#4a5568", lineHeight: "1.6", marginBottom: 0 }}>
            {wellbeingTip}
          </p>
        </div>
        <div style={styles.statCard}>
          <div style={{ fontSize: "32px", marginBottom: "10px" }}>🕐</div>
          <div style={styles.statLabel}>Динаміка</div>
          <p style={{ color: "#4a5568", lineHeight: "1.6", marginBottom: 0 }}>
            У швидкій стрічці показано {recentCount} останніх записів. Регулярні записи роблять тренди більш надійними.
          </p>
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
                background: `linear-gradient(135deg, ${emotionColors[emotion] || "#667eea"}, #764ba2)`,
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
  const [currentPage, setCurrentPage] = useState("dashboard");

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
      setCurrentPage("dashboard");
    }
  };

  if (!isAuthenticated) {
    return <AuthPage onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage token={token} setCurrentPage={setCurrentPage} />;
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