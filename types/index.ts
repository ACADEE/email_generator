export interface Email {
  id: string;
  subject: string;
  from: {
    name: string;
    email: string;
  };
  receivedAt: string;
  bodyText?: string;
  bodyHtml?: string;
}

export interface GenParams {
  email: Email;
  intent: string;
}

export interface GenStats {
  promptTokens: number;
  completionTokens: number;
  latencyMs: number;
}

export type AppStatus = 'idle' | 'recording' | 'transcribing' | 'generating';

export interface AppState {
  email: Email | null;
  intent: string;
  aiResponse: string;
  status: AppStatus;
  error: string | null;
  stats: GenStats | null;
  openaiApiKey: string;
}
