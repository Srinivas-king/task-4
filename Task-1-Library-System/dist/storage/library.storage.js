"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TypedStorage = void 0;
// TODO: Implement logic here
class TypedStorage {
    constructor(key) {
        this.key = key;
    }
    save(data, expiryMs) {
        const record = {
            data,
            expiry: expiryMs ? Date.now() + expiryMs : null,
        };
        localStorage.setItem(this.key, JSON.stringify(record));
    }
    load() {
        const raw = localStorage.getItem(this.key);
        if (!raw)
            return null;
        try {
            const record = JSON.parse(raw);
            if (record.expiry && Date.now() > record.expiry) {
                localStorage.removeItem(this.key);
                return null;
            }
            return record.data;
        }
        catch {
            localStorage.removeItem(this.key);
            return null;
        }
    }
    clear() {
        localStorage.removeItem(this.key);
    }
}
exports.TypedStorage = TypedStorage;
