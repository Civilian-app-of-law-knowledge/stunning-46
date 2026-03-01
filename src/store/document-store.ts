import AsyncStorage from '@react-native-async-storage/async-storage';
import { LegalDocument } from '../models';

const DOCUMENTS_KEY = '@clk_documents';

export const DocumentStore = {
  async getAll(): Promise<LegalDocument[]> {
    try {
      const raw = await AsyncStorage.getItem(DOCUMENTS_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as LegalDocument[];
    } catch {
      return [];
    }
  },

  async add(doc: Omit<LegalDocument, 'id' | 'dateAdded' | 'updatedAt'>): Promise<LegalDocument> {
    const docs = await DocumentStore.getAll();
    const newDoc: LegalDocument = {
      ...doc,
      id: `doc_${Date.now()}`,
      dateAdded: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem(DOCUMENTS_KEY, JSON.stringify([...docs, newDoc]));
    return newDoc;
  },

  async update(id: string, updates: Partial<LegalDocument>): Promise<void> {
    const docs = await DocumentStore.getAll();
    const updated = docs.map((d) =>
      d.id === id ? { ...d, ...updates, updatedAt: new Date().toISOString() } : d,
    );
    await AsyncStorage.setItem(DOCUMENTS_KEY, JSON.stringify(updated));
  },

  async remove(id: string): Promise<void> {
    const docs = await DocumentStore.getAll();
    await AsyncStorage.setItem(
      DOCUMENTS_KEY,
      JSON.stringify(docs.filter((d) => d.id !== id)),
    );
  },

  /** Toggle the isPinned flag on a single document (Affidavit pin) */
  async togglePin(id: string): Promise<void> {
    const docs = await DocumentStore.getAll();
    const updated = docs.map((d) =>
      d.id === id ? { ...d, isPinned: !d.isPinned, updatedAt: new Date().toISOString() } : d,
    );
    await AsyncStorage.setItem(DOCUMENTS_KEY, JSON.stringify(updated));
  },

  async clear(): Promise<void> {
    await AsyncStorage.removeItem(DOCUMENTS_KEY);
  },
};
