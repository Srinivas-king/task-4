type StoredValue<T> = {
  data: T;
  expiry: number | null;
};

class MemoryStorage {
  private store = new Map<string, string>();

  getItem(key: string) {
    return this.store.get(key) ?? null;
  }

  setItem(key: string, value: string) {
    this.store.set(key, value);
  }

  removeItem(key: string) {
    this.store.delete(key);
  }
}

const getStorage = (type: 'local' | 'session') => {
  if (typeof window !== 'undefined') {
    return type === 'local' ? window.localStorage : window.sessionStorage;
  }
  return new MemoryStorage();
};

export class SafeStorage<T> {
  private storage;

  constructor(key: string, type: 'local' | 'session' = 'local') {
    this.key = key;
    this.storage = getStorage(type);
  }

  private key: string;

  save(data: T, expiryMs?: number) {
    const record: StoredValue<T> = {
      data,
      expiry: expiryMs ? Date.now() + expiryMs : null,
    };
    this.storage.setItem(this.key, JSON.stringify(record));
  }

  load(): T | null {
    const raw = this.storage.getItem(this.key);
    if (!raw) return null;

    try {
      const record: StoredValue<T> = JSON.parse(raw);
      if (record.expiry && Date.now() > record.expiry) {
        this.storage.removeItem(this.key);
        return null;
      }
      return record.data;
    } catch {
      this.storage.removeItem(this.key);
      return null;
    }
  }

  clear() {
    this.storage.removeItem(this.key);
  }
}

