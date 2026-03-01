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

import { GrievanceStorage, generateGrievanceId } from '../grievance-storage';

describe('generateGrievanceId', () => {
  it('generates unique string IDs', () => {
    const a = generateGrievanceId();
    const b = generateGrievanceId();
    expect(typeof a).toBe('string');
    expect(a.length).toBeGreaterThan(0);
    expect(a).not.toBe(b);
  });
});

describe('GrievanceStorage', () => {
  beforeEach(() => {
    Object.keys(mockStorage).forEach((k) => delete mockStorage[k]);
  });

  it('returns empty array when no grievances exist', async () => {
    const records = await GrievanceStorage.getGrievances();
    expect(records).toEqual([]);
  });

  it('saves a new grievance', async () => {
    const saved = await GrievanceStorage.saveGrievance({
      facilityType: 'jail',
      facilityName: 'Test Jail',
      location: 'Los Angeles, CA',
      incidentDate: '01/01/2024',
      summary: 'Denied medical care',
      desiredOutcome: 'Immediate medical evaluation',
      isAnonymous: true,
    });

    expect(saved.id).toBeTruthy();
    expect(saved.facilityType).toBe('jail');
    expect(saved.facilityName).toBe('Test Jail');
    expect(saved.status).toBe('draft');
    expect(saved.createdAt).toBeTruthy();
    expect(saved.updatedAt).toBeTruthy();
  });

  it('retrieves saved grievances', async () => {
    await GrievanceStorage.saveGrievance({
      facilityType: 'prison',
      facilityName: 'State Prison',
      location: 'Texas',
      incidentDate: '02/01/2024',
      summary: 'Excessive force incident',
      desiredOutcome: 'Investigation',
      isAnonymous: false,
    });

    const records = await GrievanceStorage.getGrievances();
    expect(records.length).toBe(1);
    expect(records[0].facilityType).toBe('prison');
  });

  it('saves multiple grievances', async () => {
    await GrievanceStorage.saveGrievance({
      facilityType: 'jail',
      facilityName: 'Jail A',
      location: 'City A',
      incidentDate: '',
      summary: 'Issue A',
      desiredOutcome: '',
      isAnonymous: true,
    });
    await GrievanceStorage.saveGrievance({
      facilityType: 'rehab',
      facilityName: 'Rehab B',
      location: 'City B',
      incidentDate: '',
      summary: 'Issue B',
      desiredOutcome: '',
      isAnonymous: false,
    });

    const records = await GrievanceStorage.getGrievances();
    expect(records.length).toBe(2);
  });

  it('updates a grievance', async () => {
    const saved = await GrievanceStorage.saveGrievance({
      facilityType: 'county',
      facilityName: 'County Facility',
      location: 'Ohio',
      incidentDate: '03/01/2024',
      summary: 'Mail interference',
      desiredOutcome: 'Return of mail',
      isAnonymous: true,
    });

    const updated = await GrievanceStorage.updateGrievance(saved.id, {
      status: 'submitted',
      summary: 'Mail interference — updated details',
    });

    expect(updated).not.toBeNull();
    expect(updated!.status).toBe('submitted');
    expect(updated!.summary).toBe('Mail interference — updated details');
  });

  it('returns null when updating non-existent grievance', async () => {
    const result = await GrievanceStorage.updateGrievance('no-such-id', { status: 'resolved' });
    expect(result).toBeNull();
  });

  it('deletes a grievance', async () => {
    const saved = await GrievanceStorage.saveGrievance({
      facilityType: 'other',
      facilityName: 'Other Facility',
      location: 'Unknown',
      incidentDate: '',
      summary: 'To be deleted',
      desiredOutcome: '',
      isAnonymous: false,
    });

    await GrievanceStorage.deleteGrievance(saved.id);
    const records = await GrievanceStorage.getGrievances();
    expect(records.find((r) => r.id === saved.id)).toBeUndefined();
  });

  it('clearAll removes all grievances', async () => {
    await GrievanceStorage.saveGrievance({
      facilityType: 'jail',
      facilityName: '',
      location: '',
      incidentDate: '',
      summary: 'Some issue',
      desiredOutcome: '',
      isAnonymous: true,
    });

    await GrievanceStorage.clearAll();
    const records = await GrievanceStorage.getGrievances();
    expect(records).toEqual([]);
  });

  it('preserves isAnonymous flag', async () => {
    const withAnon = await GrievanceStorage.saveGrievance({
      facilityType: 'jail',
      facilityName: '',
      location: '',
      incidentDate: '',
      summary: 'Anonymous',
      desiredOutcome: '',
      isAnonymous: true,
    });
    const withoutAnon = await GrievanceStorage.saveGrievance({
      facilityType: 'jail',
      facilityName: '',
      location: '',
      incidentDate: '',
      summary: 'Not anonymous',
      desiredOutcome: '',
      isAnonymous: false,
    });

    const records = await GrievanceStorage.getGrievances();
    const anonRecord = records.find((r) => r.id === withAnon.id);
    const nonAnonRecord = records.find((r) => r.id === withoutAnon.id);

    expect(anonRecord!.isAnonymous).toBe(true);
    expect(nonAnonRecord!.isAnonymous).toBe(false);
  });
});
