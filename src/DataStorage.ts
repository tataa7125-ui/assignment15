 export class DataStorage<T> {
  private items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
    console.log("Item added to storage.");
  }

  removeItem(item: T): void {
    const index = this.items.indexOf(item);
    if (index !== -1) {
      this.items.splice(index, 1);
      console.log("Item removed from storage.");
    } else {
      console.log("Item not found in storage.");
    }
  }

  getAllItems(): T[] {
    return [...this.items];
  }
}