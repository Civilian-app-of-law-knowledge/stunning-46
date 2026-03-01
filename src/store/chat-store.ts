import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChatMessage, ChatSession } from '../models';

const SESSION_KEY = '@clk_chat_session';

export const ChatStore = {
  async getSession(): Promise<ChatSession | null> {
    try {
      const raw = await AsyncStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as ChatSession;
    } catch {
      return null;
    }
  },

  async addMessage(message: Omit<ChatMessage, 'id'>): Promise<ChatMessage> {
    const session = (await ChatStore.getSession()) ?? {
      id: `session_${Date.now()}`,
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const newMsg: ChatMessage = {
      ...message,
      id: `msg_${Date.now()}`,
    };

    const updated: ChatSession = {
      ...session,
      messages: [...session.messages, newMsg],
      updatedAt: new Date().toISOString(),
    };

    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(updated));
    return newMsg;
  },

  async clearSession(): Promise<void> {
    await AsyncStorage.removeItem(SESSION_KEY);
  },
};
