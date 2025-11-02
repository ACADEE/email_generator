import { create } from 'zustand';
import { Email, AppStatus, GenStats } from '@/types';

interface AppState {
  email: Email | null;
  emailContent: string;
  intent: string;
  aiResponse: string;
  status: AppStatus;
  error: string | null;
  stats: GenStats | null;
  openaiApiKey: string;

  setEmail: (email: Email) => void;
  setEmailContent: (content: string) => void;
  setIntent: (intent: string) => void;
  setAiResponse: (response: string) => void;
  appendAiResponse: (chunk: string) => void;
  setStatus: (status: AppStatus) => void;
  setError: (error: string | null) => void;
  setStats: (stats: GenStats | null) => void;
  setOpenaiApiKey: (key: string) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  email: null,
  emailContent: '',
  intent: '',
  aiResponse: '',
  status: 'idle',
  error: null,
  stats: null,
  openaiApiKey: '',

  setEmail: (email) => set({ email }),
  setEmailContent: (content) => set({ emailContent: content }),
  setIntent: (intent) => set({ intent }),
  setAiResponse: (response) => set({ aiResponse: response }),
  appendAiResponse: (chunk) => set((state) => ({ aiResponse: state.aiResponse + chunk })),
  setStatus: (status) => set({ status }),
  setError: (error) => set({ error }),
  setStats: (stats) => set({ stats }),
  setOpenaiApiKey: (key) => set({ openaiApiKey: key }),
  reset: () => set({ aiResponse: '', error: null, stats: null, status: 'idle' }),
}));
