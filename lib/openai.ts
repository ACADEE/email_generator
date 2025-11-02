import { Email } from '@/types';

export const generateReply = async (
  emailOrContent: Email | string,
  intent: string,
  apiKey: string,
  onChunk: (chunk: string) => void,
  onStats?: (stats: { promptTokens: number; completionTokens: number; latencyMs: number }) => void
): Promise<string> => {
  const startTime = Date.now();

  // Determine if we have an email object or email content string
  const body = typeof emailOrContent === 'string'
    ? { emailContent: emailOrContent, intent, apiKey }
    : { email: emailOrContent, intent, apiKey };

  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to generate response');
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error('No response body');
  }

  const decoder = new TextDecoder();
  let fullResponse = '';
  let promptTokens = 0;
  let completionTokens = 0;

  try {
    while (true) {
      const { value, done } = await reader.read();

      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);

          if (data === '[DONE]') {
            continue;
          }

          try {
            const parsed = JSON.parse(data);

            if (parsed.choices?.[0]?.delta?.content) {
              const content = parsed.choices[0].delta.content;
              fullResponse += content;
              onChunk(content);
            }

            if (parsed.usage) {
              promptTokens = parsed.usage.prompt_tokens || 0;
              completionTokens = parsed.usage.completion_tokens || 0;
            }
          } catch (e) {
            // Ignore parsing errors for incomplete chunks
          }
        }
      }
    }

    if (onStats) {
      onStats({
        promptTokens,
        completionTokens,
        latencyMs: Date.now() - startTime,
      });
    }

    return fullResponse;
  } finally {
    reader.releaseLock();
  }
};

export const transcribeAudio = async (
  audioBlob: Blob,
  apiKey: string
): Promise<string> => {
  const formData = new FormData();
  formData.append('file', audioBlob, 'audio.webm');
  formData.append('apiKey', apiKey);

  const response = await fetch('/api/transcribe', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to transcribe audio');
  }

  const result = await response.json();
  return result.text;
};
