import "./Header.css";

export default function Header({ username }) {
  return (
    <div className="header">
      <h2>🧠 Емоційний Щоденник</h2>
      <nav>
        <a href="/">Новий запис</a>
        <a href="/entries">Записи</a>
        <a href="/stats">Статистика</a>
      </nav>
      {username && <span className="user">👤 {username}</span>}
    </div>
  );
}