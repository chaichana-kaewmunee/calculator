import { useCallback, useState } from "react";
import { readStorage, writeStorage } from "../../persistence/storage";
import type { HistoryRecord } from "./types";

const HISTORY_KEY = "calculator.history.v1";
export const HISTORY_LIMIT = 50;

function isRecord(value: unknown): value is HistoryRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<HistoryRecord>;
  return (
    typeof record.id === "string" &&
    typeof record.expression === "string" &&
    typeof record.result === "string" &&
    typeof record.createdAt === "number" &&
    Number.isFinite(record.createdAt)
  );
}

function loadHistory(): HistoryRecord[] {
  const value = readStorage(HISTORY_KEY);
  if (!Array.isArray(value)) return [];

  const seen = new Set<string>();
  return value
    .filter(isRecord)
    .filter((record) => {
      if (seen.has(record.id)) return false;
      seen.add(record.id);
      return true;
    })
    .slice(0, HISTORY_LIMIT);
}

export function useHistory() {
  const [records, setRecords] = useState<HistoryRecord[]>(loadHistory);

  const persist = useCallback((next: HistoryRecord[]) => {
    setRecords(next);
    writeStorage(HISTORY_KEY, next);
  }, []);

  const add = useCallback(
    (expression: string, result: string) => {
      const randomId =
        typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const record: HistoryRecord = {
        id: `${Date.now()}-${randomId}`,
        expression,
        result,
        createdAt: Date.now(),
      };
      persist([record, ...records].slice(0, HISTORY_LIMIT));
    },
    [persist, records],
  );

  const remove = useCallback(
    (id: string) => persist(records.filter((record) => record.id !== id)),
    [persist, records],
  );

  const clear = useCallback(() => persist([]), [persist]);

  return { records, add, remove, clear };
}
