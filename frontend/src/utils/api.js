const API_BASE_URL = "http://127.0.0.1:8000";

export const api = {
  // Аналіз тексту
  analyzeText: async (text) => {
    const response = await fetch(`${API_BASE_URL}/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    return response.json();
  },

  // Створити запис
  createEntry: async (entryData) => {
    const response = await fetch(`${API_BASE_URL}/diary`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entryData),
    });
    return response.json();
  },

  // Отримати всі записи
  getEntries: async () => {
    const response = await fetch(`${API_BASE_URL}/diary`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },
};