// TODO: Implement logic here
// Generic repository pattern
export class Repository<T extends { id: string }> {
  protected items: T[] = [];

  getAll(): Readonly<T[]> {
    return this.items;
  }

  getById(id: string): T | undefined {
    return this.items.find(item => item.id === id);
  }

  add(item: T): void {
    this.items.push(item);
  }

  update(id: string, updates: Partial<T>): void {
    const item = this.getById(id);
    if (!item) return;
    Object.assign(item, updates);
  }

  delete(id: string): void {
    this.items = this.items.filter(item => item.id !== id);
  }
}
