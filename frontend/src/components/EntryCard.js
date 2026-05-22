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

export default function EntryCard({ entry, onDelete }) {
  return (
    <div
      style={{
        background: "rgba(255, 255, 255, 0.9)",
        borderRadius: "16px",
        padding: "20px",
        marginBottom: "15px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
        border: "1px solid rgba(255, 255, 255, 0.5)",
        transition: "all 0.3s ease",
        position: "relative",
      }}
    >
      {onDelete && (
        <button
          onClick={() => onDelete(entry.id)}
          style={{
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
          }}
        >
          🗑️ Видалити
        </button>
      )}
      <p style={{ fontSize: "16px", lineHeight: "1.7", marginBottom: "15px", color: "#2d3748", paddingRight: onDelete ? "100px" : 0 }}>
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
  );
}