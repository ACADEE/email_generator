import { create } from 'zustand';
import { AppStatus, GenStats } from '@/types';

interface AppState {
  emailText: string;
  intent: string;
  aiResponse: string;
  status: AppStatus;
  error: string | null;
  stats: GenStats | null;
  openaiApiKey: string;

  setEmailText: (text: string) => void;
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
  emailText: '',
  intent: '',
  aiResponse: '',
  status: 'idle',
  error: null,
  stats: null,
  openaiApiKey: '',

  setEmailText: (text) => set({ emailText: text }),
  setIntent: (intent) => set({ intent }),
  setAiResponse: (response) => set({ aiResponse: response }),
  appendAiResponse: (chunk) => set((state) => ({ aiResponse: state.aiResponse + chunk })),
  setStatus: (status) => set({ status }),
  setError: (error) => set({ error }),
  setStats: (stats) => set({ stats }),
  setOpenaiApiKey: (key) => set({ openaiApiKey: key }),
  reset: () => set({ aiResponse: '', error: null, stats: null, status: 'idle' }),
}));
