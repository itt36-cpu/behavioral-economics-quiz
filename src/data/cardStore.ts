// じぶんノート（カードの答え）をブラウザのlocalStorageに保存する小さなストア

export type CardEntry = {
  cardId: string;
  answer: string;
  deeper: string;
};

const KEY = "jibun-cards-v1";
const EMPTY: CardEntry[] = [];

let cache: CardEntry[] | null = null;
const listeners = new Set<() => void>();

function load(): CardEntry[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (e): e is CardEntry =>
        typeof e?.cardId === "string" && typeof e?.answer === "string" && typeof e?.deeper === "string"
    );
  } catch {
    return [];
  }
}

function commit(next: CardEntry[]) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // 保存できない環境（プライベートモードなど）でも、開いている間は使えるようにする
  }
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot(): CardEntry[] {
  if (cache === null) cache = load();
  return cache;
}

export function getServerSnapshot(): CardEntry[] {
  return EMPTY;
}

export function saveEntry(entry: CardEntry) {
  commit([...getSnapshot().filter((e) => e.cardId !== entry.cardId), entry]);
}

export function removeEntry(cardId: string) {
  commit(getSnapshot().filter((e) => e.cardId !== cardId));
}

export function clearEntries() {
  commit([]);
}
