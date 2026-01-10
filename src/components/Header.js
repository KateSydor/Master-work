import { styles } from "../styles/styles";

export default function EntryCard({ entry }) {
  return (
    <div style={styles.entryCard}>
      <p style={{ fontSize: "16px", lineHeight: "1.7", marginBottom: "15px", color: "#2d3748" }}>
        {entry.text}
      </p>
      <div style={{ display: "flex", gap: "15px", fontSize: "14px", color: "#718096" }}>
        <span>
          <strong>Емоція:</strong> {entry.emotion || "Невідомо"}
        </span>
        <span>•</span>
        <span>
          <strong>Впевненість:</strong> {(entry.confidence || entry.probability || 0).toFixed(3)}
        </span>
      </div>
    </div>
  );
}