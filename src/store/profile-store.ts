import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile } from '../models';

const PROFILE_KEY = '@clk_profile';

const DEFAULT_PROFILE: UserProfile = {
  id: 'local_user',
  name: '',
  email: '',
  phone: '',
  caseReference: '',
  jurisdiction: '',
  privacyModeEnabled: false,
  shareDataWithAttorney: false,
  receiveNotifications: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const ProfileStore = {
  async get(): Promise<UserProfile> {
    try {
      const raw = await AsyncStorage.getItem(PROFILE_KEY);
      if (!raw) return { ...DEFAULT_PROFILE };
      return JSON.parse(raw) as UserProfile;
    } catch {
      return { ...DEFAULT_PROFILE };
    }
  },

  async save(profile: Partial<UserProfile>): Promise<UserProfile> {
    const existing = await ProfileStore.get();
    const updated: UserProfile = {
      ...existing,
      ...profile,
      updatedAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
    return updated;
  },

  async clear(): Promise<void> {
    await AsyncStorage.removeItem(PROFILE_KEY);
  },
};
