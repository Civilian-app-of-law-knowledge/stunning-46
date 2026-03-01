import AsyncStorage from '@react-native-async-storage/async-storage';
import { generateId } from './case-storage';

// Document categories for the Legal Wallet
export type WalletDocumentCategory =
  | 'Affidavit'
  | 'Docket'
  | 'Disposition'
  | 'Probation'
  | 'Expungement'
  | 'Other';

export const WALLET_CATEGORIES: WalletDocumentCategory[] = [
  'Affidavit',
  'Docket',
  'Disposition',
  'Probation',
  'Expungement',
  'Other',
];

// Typed model for a Legal Wallet document
export interface WalletDocument {
  id: string;
  title: string;
  category: WalletDocumentCategory;
  notes: string;
  /** Only applicable when category === 'Affidavit'. Marks the affidavit as the primary one. */
  isPrimary: boolean;
  /** When true the document is hidden from shared / public views. Defaults to true. */
  isPrivate: boolean;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = 'legal_wallet_documents';

async function getAllDocuments(): Promise<WalletDocument[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as WalletDocument[]) : [];
  } catch (error) {
    console.error('WalletStorage: error reading documents', error);
    return [];
  }
}

async function saveAllDocuments(docs: WalletDocument[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
  } catch (error) {
    console.error('WalletStorage: error writing documents', error);
    throw error;
  }
}

export const WalletStorage = {
  /** Return all wallet documents. */
  async getDocuments(): Promise<WalletDocument[]> {
    return getAllDocuments();
  },

  /** Return documents filtered by category (optional). */
  async getDocumentsByCategory(category: WalletDocumentCategory): Promise<WalletDocument[]> {
    const docs = await getAllDocuments();
    return docs.filter((d) => d.category === category);
  },

  /** Return the single primary Affidavit, or null if none is pinned. */
  async getPrimaryAffidavit(): Promise<WalletDocument | null> {
    const docs = await getAllDocuments();
    return docs.find((d) => d.category === 'Affidavit' && d.isPrimary) ?? null;
  },

  /** Add a new document. isPrivate defaults to true. */
  async addDocument(
    data: Omit<WalletDocument, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<WalletDocument> {
    const docs = await getAllDocuments();

    // Only one primary affidavit at a time
    if (data.category === 'Affidavit' && data.isPrimary) {
      docs.forEach((d) => {
        if (d.category === 'Affidavit') d.isPrimary = false;
      });
    }

    const now = new Date().toISOString();
    const newDoc: WalletDocument = {
      ...data,
      isPrivate: data.isPrivate ?? true,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    docs.push(newDoc);
    await saveAllDocuments(docs);
    return newDoc;
  },

  /** Update an existing document by id. Returns updated doc or null if not found. */
  async updateDocument(
    id: string,
    updates: Partial<Omit<WalletDocument, 'id' | 'createdAt'>>,
  ): Promise<WalletDocument | null> {
    const docs = await getAllDocuments();
    const index = docs.findIndex((d) => d.id === id);
    if (index === -1) return null;

    // Enforce single primary affidavit
    if (updates.isPrimary && (updates.category ?? docs[index].category) === 'Affidavit') {
      docs.forEach((d) => {
        if (d.category === 'Affidavit') d.isPrimary = false;
      });
    }

    docs[index] = {
      ...docs[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    await saveAllDocuments(docs);
    return docs[index];
  },

  /** Delete a document by id. */
  async deleteDocument(id: string): Promise<void> {
    const docs = await getAllDocuments();
    await saveAllDocuments(docs.filter((d) => d.id !== id));
  },

  /** Clear all wallet data (useful for testing / reset). */
  async clearAll(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEY);
  },
};

export default WalletStorage;
