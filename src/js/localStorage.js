export class Storage {
  constructor(storage, storageKey = "tasks") {
    this.storage = storage;
    this.storageKey = storageKey;
  }

  setTasks(tasks) {
    this.storage.setItem(this.storageKey, JSON.stringify(tasks));
  }

  getTasks() {
    const cards = JSON.parse(this.storage.getItem(this.storageKey));
    return cards || {};
  }
}
