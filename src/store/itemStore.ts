import { create } from 'zustand';
import { Item } from '@/types';
import { items as initialItems } from '@/data/mockData';

interface ItemStore {
  items: Item[];
  addItem: (item: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateItem: (id: string, updates: Partial<Item>) => void;
  deleteItem: (id: string) => void;
  updateStatus: (id: string, status: Item['status']) => void;
  confirmItem: (id: string, memberName: string) => void;
  filterByStatus: (status?: Item['status']) => Item[];
  filterByCategory: (category?: string) => Item[];
}

export const useItemStore = create<ItemStore>((set, get) => ({
  items: initialItems,

  addItem: (item) => {
    const newItem: Item = {
      ...item,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };
    set((state) => ({ items: [...state.items, newItem] }));
  },

  updateItem: (id, updates) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, ...updates, updatedAt: new Date().toISOString().split('T')[0] } : item
      )
    }));
  },

  deleteItem: (id) => {
    set((state) => ({ items: state.items.filter((item) => item.id !== id) }));
  },

  updateStatus: (id, status) => {
    get().updateItem(id, { status });
  },

  confirmItem: (id, memberName) => {
    const item = get().items.find((item) => item.id === id);
    if (item) {
      const confirmedBy = item.confirmedBy || [];
      if (!confirmedBy.includes(memberName)) {
        get().updateItem(id, { confirmedBy: [...confirmedBy, memberName] });
      }
    }
  },

  filterByStatus: (status) => {
    const items = get().items;
    if (!status) return items;
    return items.filter((item) => item.status === status);
  },

  filterByCategory: (category) => {
    const items = get().items;
    if (!category) return items;
    return items.filter((item) => item.category === category);
  }
}));
