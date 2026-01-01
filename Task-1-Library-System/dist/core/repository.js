"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Repository = void 0;
// TODO: Implement logic here
// Generic repository pattern
class Repository {
    constructor() {
        this.items = [];
    }
    getAll() {
        return this.items;
    }
    getById(id) {
        return this.items.find(item => item.id === id);
    }
    add(item) {
        this.items.push(item);
    }
    update(id, updates) {
        const item = this.getById(id);
        if (!item)
            return;
        Object.assign(item, updates);
    }
    delete(id) {
        this.items = this.items.filter(item => item.id !== id);
    }
}
exports.Repository = Repository;
