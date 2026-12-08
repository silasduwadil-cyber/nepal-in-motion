import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; val: unknown }>();

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const raw = window.localStorage.getItem(key);
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.val as T;
  let val: T = fallback;
  try { if (raw) val = JSON.parse(raw) as T; } catch { /* ignore */ }
  cache.set(key, { raw, val });
  return val;
}

/** Saved in this browser only, shared live between components. */
export function useStored<T>(key: string, fallback: T) {
  const value = useSyncExternalStore(
    (cb) => { listeners.add(cb); window.addEventListener("storage", cb); return () => { listeners.delete(cb); window.removeEventListener("storage", cb); }; },
    () => read(key, fallback),
    () => fallback,
  );
  const set = useCallback((next: T) => {
    window.localStorage.setItem(key, JSON.stringify(next));
    listeners.forEach((l) => l());
  }, [key]);
  return [value, set] as const;
}

const EMPTY: string[] = [];
export function useList(key: string) {
  const [list, setList] = useStored<string[]>(key, EMPTY);
  const toggle = (id: string) => setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  return { list, toggle, has: (id: string) => list.includes(id), clear: () => setList([]) };
}
