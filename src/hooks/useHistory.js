import { useState } from "react";
import { historyService } from "../services/historyService";

export function useHistory() {
  const [history, setHistory] = useState(historyService.getHistory());

  function addHistory(item) {
    const updatedHistory = [item, ...history];
    setHistory(updatedHistory);
    historyService.saveHistory(updatedHistory);
  }

  function removeHistory() {
    setHistory([]);
    historyService.clearHistory();
  }

  return {
    history,
    addHistory,
    removeHistory,
  };
}
