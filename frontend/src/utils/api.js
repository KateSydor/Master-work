const API_BASE_URL = "http://127.0.0.1:8000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    let message = `HTTP error! status: ${response.status}`;
    try {
      const data = await response.json();
      message = data.detail || message;
    } catch (_) {
      // Response is not JSON; keep default message.
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
};

export const api = {
  // Аналіз тексту
  analyzeText: (text) =>
    request("/analyze", {
      method: "POST",
      body: JSON.stringify({ text }),
    }),

  // Створити запис
  createEntry: (entryData) =>
    request("/diary", {
      method: "POST",
      body: JSON.stringify(entryData),
    }),

  // Отримати всі записи
  getEntries: () => request("/diary"),

  // Видалити запис
  deleteEntry: (entryId) =>
    request(`/diary/${entryId}`, {
      method: "DELETE",
    }),

  // Редагувати запис
  updateEntry: (entryId, entryData) =>
    request(`/diary/${entryId}`, {
      method: "PATCH",
      body: JSON.stringify(entryData),
    }),

  // Статистика емоцій
  getEmotionStats: () => request("/diary/stats/emotions"),

  // Календар настрою
  getMoodCalendar: () => request("/diary/calendar"),

  // Щотижневий звіт
  getWeeklyReport: () => request("/diary/report/weekly"),

  // Місячний звіт
  getMonthlyReport: () => request("/diary/report/monthly"),

  // Емоційний індекс
  getEmotionalIndex: () => request("/diary/index/emotional"),

  // Аналітика тегів і тригерів
  getTagAnalytics: () => request("/diary/analytics/tags"),

  // Dashboard summary
  getDashboard: () => request("/diary/dashboard"),
};