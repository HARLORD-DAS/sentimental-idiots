import { INITIAL_HISTORY } from "./sampleData";
import { AnalysisRecord } from "./types";

const STORAGE_KEY = "sentimental_vision_demo_history_v1";

export function loadHistory(): AnalysisRecord[] {
  if (typeof window === "undefined") {
    return INITIAL_HISTORY;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_HISTORY));
      return INITIAL_HISTORY;
    }
    const parsed = JSON.parse(raw) as AnalysisRecord[];
    if (!Array.isArray(parsed)) {
      return INITIAL_HISTORY;
    }
    return parsed;
  } catch {
    return INITIAL_HISTORY;
  }
}

export function saveHistory(records: AnalysisRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors in prototype mode
  }
}

export function addHistoryRecord(record: AnalysisRecord): AnalysisRecord[] {
  const existing = loadHistory();
  const updated = [record, ...existing];
  saveHistory(updated);
  return updated;
}

export function deleteHistoryRecord(id: string): AnalysisRecord[] {
  const existing = loadHistory();
  const updated = existing.filter((item) => item.id !== id);
  saveHistory(updated);
  return updated;
}

export function resetHistoryToSamples(): AnalysisRecord[] {
  saveHistory(INITIAL_HISTORY);
  return INITIAL_HISTORY;
}
