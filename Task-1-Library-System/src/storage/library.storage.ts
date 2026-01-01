type StorageRecord<T> = {
  data: T;
  expiry: number | null;
};

export class TypedStorage<T> {
  private memoryStore = new Map<string, string>();

  constructor(private key: string) {}

  private get storage() {
    // Browser environment
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }

    // Node.js fallback
    return {
      getItem: (key: string) => this.memoryStore.get(key) ?? null,
      setItem: (key: string, value: string) => {
        this.memoryStore.set(key, value);
      },
      removeItem: (key: string) => {
        this.memoryStore.delete(key);
      },
    };
  }

  save(data: T, expiryMs?: number): void {
    const record: StorageRecord<T> = {
      data,
      expiry: expiryMs ? Date.now() + expiryMs : null,
    };

    this.storage.setItem(this.key, JSON.stringify(record));
  }

  load(): T | null {
    const raw = this.storage.getItem(this.key);
    if (!raw) return null;

    try {
      const record: StorageRecord<T> = JSON.parse(raw);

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

  clear(): void {
    this.storage.removeItem(this.key);
  }
}
