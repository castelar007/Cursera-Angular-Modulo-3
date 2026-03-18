import Dexie, { Table } from 'dexie';

export interface ItemEntity {
  id?: number;
  name: string;
  description: string;
}

export class AppDB extends Dexie {
  items!: Table<ItemEntity, number>;

  constructor() {
    super('ngDexieStore');
    this.version(1).stores({
      items: '++id, name' // Primary key and indexed props
    });
  }
}

export const db = new AppDB();
