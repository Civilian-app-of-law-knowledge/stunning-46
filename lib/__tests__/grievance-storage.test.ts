import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock AsyncStorage
const mockStorage: Record<string, string> = {};
vi.mock('@react-native-async-storage/async-storage', () => ({
  default: {
    getItem: vi.fn((key: string) => Promise.resolve(mockStorage[key] ?? null)),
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

import { GrievanceStorage, type Grievance } from '../grievance-storage';

describe('GrievanceStorage', () => {
  beforeEach(() => {
    Object.keys(mockStorage).forEach((key) => delete mockStorage[key]);
  });

  describe('getGrievances', () => {
    it('returns an empty array when no grievances exist', async () => {
      const result = await GrievanceStorage.getGrievances();
      expect(result).toEqual([]);
    });
  });

  describe('saveGrievance', () => {
    it('saves a grievance and returns it with generated id and timestamps', async () => {
      const saved = await GrievanceStorage.saveGrievance({
        facilityType: 'jail',
        facilityName: 'Test Jail',
        location: 'Philadelphia, PA',
        incidentDate: '01/01/2024',
        summary: 'Denied medical care for 3 days.',
        desiredOutcome: 'Access to medication.',
        anonymous: true,
      });

      expect(saved.id).toBeTruthy();
      expect(saved.facilityType).toBe('jail');
      expect(saved.facilityName).toBe('Test Jail');
      expect(saved.summary).toBe('Denied medical care for 3 days.');
      expect(saved.anonymous).toBe(true);
      expect(saved.status).toBe('draft');
      expect(saved.createdAt).toBeTruthy();
    });

    it('persists multiple grievances', async () => {
      await GrievanceStorage.saveGrievance({
        facilityType: 'jail',
        facilityName: 'Jail A',
        location: 'City A',
        incidentDate: '',
        summary: 'Issue A',
        desiredOutcome: '',
        anonymous: false,
      });

      await GrievanceStorage.saveGrievance({
        facilityType: 'prison',
        facilityName: 'Prison B',
        location: 'City B',
        incidentDate: '',
        summary: 'Issue B',
        desiredOutcome: '',
        anonymous: true,
      });

      const all = await GrievanceStorage.getGrievances();
      expect(all).toHaveLength(2);
    });

    it('generates unique IDs for each grievance', async () => {
      const g1 = await GrievanceStorage.saveGrievance({
        facilityType: 'county',
        facilityName: '',
        location: '',
        incidentDate: '',
        summary: 'First',
        desiredOutcome: '',
        anonymous: false,
      });

      const g2 = await GrievanceStorage.saveGrievance({
        facilityType: 'county',
        facilityName: '',
        location: '',
        incidentDate: '',
        summary: 'Second',
        desiredOutcome: '',
        anonymous: false,
      });

      expect(g1.id).not.toBe(g2.id);
    });
  });

  describe('updateGrievance', () => {
    it('updates specified fields and returns the updated grievance', async () => {
      const saved = await GrievanceStorage.saveGrievance({
        facilityType: 'rehab',
        facilityName: 'Rehab Center',
        location: 'Pittsburgh, PA',
        incidentDate: '02/15/2024',
        summary: 'Poor conditions.',
        desiredOutcome: 'Fix the conditions.',
        anonymous: false,
      });

      const updated = await GrievanceStorage.updateGrievance(saved.id, {
        status: 'submitted',
        desiredOutcome: 'Immediate inspection.',
      });

      expect(updated).not.toBeNull();
      expect(updated!.status).toBe('submitted');
      expect(updated!.desiredOutcome).toBe('Immediate inspection.');
      expect(updated!.summary).toBe('Poor conditions.');
    });

    it('returns null when grievance id does not exist', async () => {
      const result = await GrievanceStorage.updateGrievance('nonexistent-id', {
        status: 'resolved',
      });
      expect(result).toBeNull();
    });
  });

  describe('deleteGrievance', () => {
    it('removes the grievance from storage', async () => {
      const saved = await GrievanceStorage.saveGrievance({
        facilityType: 'other',
        facilityName: '',
        location: '',
        incidentDate: '',
        summary: 'To be deleted.',
        desiredOutcome: '',
        anonymous: false,
      });

      await GrievanceStorage.deleteGrievance(saved.id);

      const all = await GrievanceStorage.getGrievances();
      expect(all.find((g: Grievance) => g.id === saved.id)).toBeUndefined();
    });

    it('does not throw when deleting a non-existent id', async () => {
      await expect(
        GrievanceStorage.deleteGrievance('does-not-exist'),
      ).resolves.toBeUndefined();
    });
  });
});
