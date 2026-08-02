const STORAGE_KEY = "binaryHistory";

export const historyService = {
  getHistory() {
    const history = localStorage.getItem(STORAGE_KEY);
    return history ? JSON.parse(history) : [];
  },

  saveHistory(history) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  },

  clearHistory() {
    localStorage.removeItem(STORAGE_KEY);
  },
};
