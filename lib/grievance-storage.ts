import AsyncStorage from '@react-native-async-storage/async-storage';

export type FacilityType = 'jail' | 'prison' | 'rehab' | 'county' | 'other';
export type GrievanceStatus = 'draft' | 'submitted' | 'pending' | 'resolved';

export interface GrievanceRecord {
  id: string;
  facilityType: FacilityType;
  facilityName: string;
  location: string;
  incidentDate: string;
  summary: string;
  desiredOutcome: string;
  isAnonymous: boolean;
  status: GrievanceStatus;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = '@civilian_law_grievances';

export const generateGrievanceId = (): string =>
  Date.now().toString(36) + Math.random().toString(36).slice(2);

async function getAll(): Promise<GrievanceRecord[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading grievances:', error);
    return [];
  }
}

async function saveAll(records: GrievanceRecord[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (error) {
    console.error('Error saving grievances:', error);
    throw error;
  }
}

export const GrievanceStorage = {
  async getGrievances(): Promise<GrievanceRecord[]> {
    return getAll();
  },

  async saveGrievance(
    data: Omit<GrievanceRecord, 'id' | 'createdAt' | 'updatedAt' | 'status'>
  ): Promise<GrievanceRecord> {
    const records = await getAll();
    const record: GrievanceRecord = {
      ...data,
      id: generateGrievanceId(),
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    records.push(record);
    await saveAll(records);
    return record;
  },

  async updateGrievance(
    id: string,
    updates: Partial<GrievanceRecord>
  ): Promise<GrievanceRecord | null> {
    const records = await getAll();
    const index = records.findIndex((r) => r.id === id);
    if (index === -1) return null;
    records[index] = {
      ...records[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    await saveAll(records);
    return records[index];
  },

  async deleteGrievance(id: string): Promise<void> {
    const records = await getAll();
    await saveAll(records.filter((r) => r.id !== id));
  },

  async clearAll(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEY);
  },
};

export default GrievanceStorage;
