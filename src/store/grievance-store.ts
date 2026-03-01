import AsyncStorage from '@react-native-async-storage/async-storage';
import { Grievance } from '../models';

const GRIEVANCES_KEY = '@clk_grievances';

export const GrievanceStore = {
  async getAll(): Promise<Grievance[]> {
    try {
      const raw = await AsyncStorage.getItem(GRIEVANCES_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as Grievance[];
    } catch {
      return [];
    }
  },

  async add(
    grievance: Omit<Grievance, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Grievance> {
    const all = await GrievanceStore.getAll();
    const newItem: Grievance = {
      ...grievance,
      id: `grv_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem(GRIEVANCES_KEY, JSON.stringify([...all, newItem]));
    return newItem;
  },

  async update(id: string, updates: Partial<Grievance>): Promise<void> {
    const all = await GrievanceStore.getAll();
    const updated = all.map((g) =>
      g.id === id ? { ...g, ...updates, updatedAt: new Date().toISOString() } : g,
    );
    await AsyncStorage.setItem(GRIEVANCES_KEY, JSON.stringify(updated));
  },

  async remove(id: string): Promise<void> {
    const all = await GrievanceStore.getAll();
    await AsyncStorage.setItem(
      GRIEVANCES_KEY,
      JSON.stringify(all.filter((g) => g.id !== id)),
    );
  },

  async clear(): Promise<void> {
    await AsyncStorage.removeItem(GRIEVANCES_KEY);
  },
};
