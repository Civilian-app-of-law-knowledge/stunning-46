import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock AsyncStorage
const mockStorage: Record<string, string> = {};
vi.mock('@react-native-async-storage/async-storage', () => ({
  default: {
    getItem: vi.fn((key: string) => Promise.resolve(mockStorage[key] || null)),
    setItem: vi.fn((key: string, value: string) => {
      mockStorage[key] = value;
      return Promise.resolve();
    }),
    removeItem: vi.fn((key: string) => {
      delete mockStorage[key];
      return Promise.resolve();
    }),
  },
}));

// Mock expo-secure-store (required transitively via case-storage.ts)
vi.mock('expo-secure-store', () => ({
  setItemAsync: vi.fn(),
  getItemAsync: vi.fn(),
  deleteItemAsync: vi.fn(),
}));

// Mock Platform (needed by case-storage via generateId import)
vi.mock('react-native', () => ({
  Platform: { OS: 'web' },
}));

import { WalletStorage, WalletDocument, WalletDocumentCategory } from '../wallet-storage';

describe('WalletStorage', () => {
  beforeEach(() => {
    Object.keys(mockStorage).forEach((key) => delete mockStorage[key]);
  });

  describe('getDocuments', () => {
    it('returns an empty array when no documents exist', async () => {
      const docs = await WalletStorage.getDocuments();
      expect(docs).toEqual([]);
    });
  });

  describe('addDocument', () => {
    it('saves a new document and returns it with an id', async () => {
      const doc = await WalletStorage.addDocument({
        title: 'My Affidavit',
        category: 'Affidavit',
        notes: 'Test notes',
        isPrivate: true,
        isPrimary: false,
      });

      expect(doc.id).toBeTruthy();
      expect(doc.title).toBe('My Affidavit');
      expect(doc.category).toBe('Affidavit');
      expect(doc.isPrivate).toBe(true);
      expect(doc.isPrimary).toBe(false);
      expect(doc.createdAt).toBeTruthy();
      expect(doc.updatedAt).toBeTruthy();
    });

    it('persists the document so it can be retrieved', async () => {
      await WalletStorage.addDocument({
        title: 'Docket Entry',
        category: 'Docket',
        notes: '',
        isPrivate: false,
        isPrimary: false,
      });

      const docs = await WalletStorage.getDocuments();
      expect(docs.length).toBe(1);
      expect(docs[0].title).toBe('Docket Entry');
    });

    it('defaults isPrivate to true when not supplied', async () => {
      const doc = await WalletStorage.addDocument({
        title: 'Test',
        category: 'Other',
        notes: '',
        isPrimary: false,
      } as any);

      expect(doc.isPrivate).toBe(true);
    });

    it('enforces a single primary affidavit – demotes the previous one', async () => {
      const first = await WalletStorage.addDocument({
        title: 'First Affidavit',
        category: 'Affidavit',
        notes: '',
        isPrivate: true,
        isPrimary: true,
      });

      expect(first.isPrimary).toBe(true);

      const second = await WalletStorage.addDocument({
        title: 'Second Affidavit',
        category: 'Affidavit',
        notes: '',
        isPrivate: true,
        isPrimary: true,
      });

      expect(second.isPrimary).toBe(true);

      const docs = await WalletStorage.getDocuments();
      const primaryDocs = docs.filter((d) => d.isPrimary);
      expect(primaryDocs.length).toBe(1);
      expect(primaryDocs[0].id).toBe(second.id);
    });
  });

  describe('getDocumentsByCategory', () => {
    it('returns only documents matching the given category', async () => {
      await WalletStorage.addDocument({
        title: 'Doc A',
        category: 'Affidavit',
        notes: '',
        isPrivate: true,
        isPrimary: false,
      });
      await WalletStorage.addDocument({
        title: 'Doc B',
        category: 'Docket',
        notes: '',
        isPrivate: true,
        isPrimary: false,
      });

      const affidavits = await WalletStorage.getDocumentsByCategory('Affidavit');
      expect(affidavits.length).toBe(1);
      expect(affidavits[0].title).toBe('Doc A');
    });
  });

  describe('getPrimaryAffidavit', () => {
    it('returns null when no primary affidavit exists', async () => {
      const result = await WalletStorage.getPrimaryAffidavit();
      expect(result).toBeNull();
    });

    it('returns the primary affidavit when one is pinned', async () => {
      await WalletStorage.addDocument({
        title: 'My Primary',
        category: 'Affidavit',
        notes: '',
        isPrivate: false,
        isPrimary: true,
      });

      const result = await WalletStorage.getPrimaryAffidavit();
      expect(result).not.toBeNull();
      expect(result!.title).toBe('My Primary');
      expect(result!.isPrimary).toBe(true);
    });

    it('returns null when affidavit exists but is not primary', async () => {
      await WalletStorage.addDocument({
        title: 'Non-primary',
        category: 'Affidavit',
        notes: '',
        isPrivate: false,
        isPrimary: false,
      });

      const result = await WalletStorage.getPrimaryAffidavit();
      expect(result).toBeNull();
    });
  });

  describe('updateDocument', () => {
    it('returns null for a non-existent id', async () => {
      const result = await WalletStorage.updateDocument('nonexistent', { title: 'X' });
      expect(result).toBeNull();
    });

    it('updates fields and refreshes updatedAt', async () => {
      const doc = await WalletStorage.addDocument({
        title: 'Original',
        category: 'Expungement',
        notes: '',
        isPrivate: true,
        isPrimary: false,
      });

      const updated = await WalletStorage.updateDocument(doc.id, {
        title: 'Updated Title',
        isPrivate: false,
      });

      expect(updated).not.toBeNull();
      expect(updated!.title).toBe('Updated Title');
      expect(updated!.isPrivate).toBe(false);
      expect(updated!.updatedAt).toBeTruthy();
    });

    it('enforces single primary when updating isPrimary to true', async () => {
      const a = await WalletStorage.addDocument({
        title: 'Aff A',
        category: 'Affidavit',
        notes: '',
        isPrivate: true,
        isPrimary: true,
      });
      const b = await WalletStorage.addDocument({
        title: 'Aff B',
        category: 'Affidavit',
        notes: '',
        isPrivate: true,
        isPrimary: false,
      });

      await WalletStorage.updateDocument(b.id, { isPrimary: true });

      const docs = await WalletStorage.getDocuments();
      const primaries = docs.filter((d) => d.isPrimary);
      expect(primaries.length).toBe(1);
      expect(primaries[0].id).toBe(b.id);
    });
  });

  describe('deleteDocument', () => {
    it('removes the document from storage', async () => {
      const doc = await WalletStorage.addDocument({
        title: 'To Delete',
        category: 'Other',
        notes: '',
        isPrivate: true,
        isPrimary: false,
      });

      await WalletStorage.deleteDocument(doc.id);
      const docs = await WalletStorage.getDocuments();
      expect(docs.find((d) => d.id === doc.id)).toBeUndefined();
    });
  });

  describe('clearAll', () => {
    it('removes all documents', async () => {
      await WalletStorage.addDocument({
        title: 'A',
        category: 'Probation',
        notes: '',
        isPrivate: true,
        isPrimary: false,
      });
      await WalletStorage.addDocument({
        title: 'B',
        category: 'Disposition',
        notes: '',
        isPrivate: false,
        isPrimary: false,
      });

      await WalletStorage.clearAll();
      const docs = await WalletStorage.getDocuments();
      expect(docs).toEqual([]);
    });
  });
});
