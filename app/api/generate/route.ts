import { NextRequest } from 'next/server';
import { SYSTEM_PROMPT, buildUserContent, buildUserContentSimple } from '@/lib/prompts';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const { email, emailContent, intent, apiKey } = await req.json();

    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'API key is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Support both old (email object) and new (emailContent string) formats
    if ((!email && !emailContent) || !intent) {
      return new Response(
        JSON.stringify({ error: 'Email content and intent are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const userContent = emailContent
      ? buildUserContentSimple(emailContent, intent)
      : buildUserContent(email, intent);

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userContent },
    ];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        temperature: 0.3,
        max_tokens: 600,
        messages,
        stream: true,
        stream_options: {
          include_usage: true,
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return new Response(
        JSON.stringify({ error: error.error?.message || 'OpenAI API error' }),
        { status: response.status, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Generate API error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
