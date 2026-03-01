import AsyncStorage from '@react-native-async-storage/async-storage';

export type FacilityType = 'jail' | 'prison' | 'rehab' | 'county' | 'other';

export type GrievanceStatus = 'draft' | 'submitted' | 'pending' | 'resolved';

export interface Grievance {
  id: string;
  facilityType: FacilityType;
  facilityName: string;
  location: string;
  incidentDate: string;
  summary: string;
  desiredOutcome: string;
  anonymous: boolean;
  status: GrievanceStatus;
  createdAt: string;
}

const GRIEVANCES_KEY = '@civilian_law_grievances';

const generateId = (): string =>
  Date.now().toString(36) + Math.random().toString(36).substring(2);

async function getAll(): Promise<Grievance[]> {
  try {
    const data = await AsyncStorage.getItem(GRIEVANCES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

async function setAll(grievances: Grievance[]): Promise<void> {
  await AsyncStorage.setItem(GRIEVANCES_KEY, JSON.stringify(grievances));
}

export const GrievanceStorage = {
  async getGrievances(): Promise<Grievance[]> {
    return getAll();
  },

  async saveGrievance(
    data: Omit<Grievance, 'id' | 'createdAt' | 'status'>,
  ): Promise<Grievance> {
    const grievances = await getAll();
    const newGrievance: Grievance = {
      ...data,
      id: generateId(),
      createdAt: new Date().toISOString(),
      status: 'draft',
    };
    grievances.push(newGrievance);
    await setAll(grievances);
    return newGrievance;
  },

  async updateGrievance(
    id: string,
    updates: Partial<Omit<Grievance, 'id' | 'createdAt'>>,
  ): Promise<Grievance | null> {
    const grievances = await getAll();
    const index = grievances.findIndex((g) => g.id === id);
    if (index === -1) return null;
    grievances[index] = { ...grievances[index], ...updates };
    await setAll(grievances);
    return grievances[index];
  },

  async deleteGrievance(id: string): Promise<void> {
    const grievances = await getAll();
    await setAll(grievances.filter((g) => g.id !== id));
  },
};

export default GrievanceStorage;
