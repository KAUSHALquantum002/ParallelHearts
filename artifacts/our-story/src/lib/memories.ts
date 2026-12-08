import { useMemo, useSyncExternalStore } from "react";

export interface Memory {
  id: number;
  checkpointId: string;
  author: string;
  text: string;
  createdAt: string;
}

const STORAGE_KEY = "parallel-hearts-memories-v1";
const EMPTY: Memory[] = [];
const listeners = new Set<() => void>();
let snapshot: Memory[] | undefined;

function readMemories(): Memory[] {
  if (snapshot) return snapshot;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    snapshot = stored ? (JSON.parse(stored) as Memory[]) : EMPTY;
  } catch {
    snapshot = EMPTY;
  }

  return snapshot;
}

function writeMemories(memories: Memory[]) {
  snapshot = memories;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
  } catch {
    // Keep the current tab usable if browser storage is unavailable.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    snapshot = undefined;
    listeners.forEach((listener) => listener());
  });
}

export function useMemories(checkpointId?: string) {
  const memories = useSyncExternalStore(subscribe, readMemories, () => EMPTY);
  return useMemo(
    () => checkpointId ? memories.filter((memory) => memory.checkpointId === checkpointId) : memories,
    [checkpointId, memories],
  );
}

export function addMemory(input: Omit<Memory, "id" | "createdAt">) {
  const memories = readMemories();
  const memory: Memory = {
    ...input,
    id: memories.reduce((largest, item) => Math.max(largest, item.id), 0) + 1,
    createdAt: new Date().toISOString(),
  };
  writeMemories([...memories, memory]);
  return memory;
}

export function deleteMemory(id: number) {
  writeMemories(readMemories().filter((memory) => memory.id !== id));
}
