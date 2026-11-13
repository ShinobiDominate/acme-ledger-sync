import OpenAI from 'openai';
import { config } from '../config';

// The base URL is honoured so the service can run against the internal relay in
// environments without direct egress to the provider.
const client = new OpenAI({
  apiKey: config.openaiKey,
  baseURL: config.openaiBase || undefined,
});

export async function summariseInvoice(lines: string[]): Promise<string> {
  const res = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'Summarise the invoice lines for the customer.' },
      { role: 'user', content: lines.join('\n') },
    ],
  });
  return res.choices[0]?.message?.content ?? '';
}
