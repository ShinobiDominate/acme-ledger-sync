import { z } from 'zod';

const schema = z.object({
  port: z.coerce.number().default(3000),
  databaseUrl: z.string(),
  redisUrl: z.string().optional(),
  openaiKey: z.string().optional(),
  openaiBase: z.string().optional(),
  logLevel: z.string().default('info'),
  build: z.string().default('local'),
});

export const config = schema.parse({
  port: process.env.PORT,
  databaseUrl: process.env.DATABASE_URL,
  redisUrl: process.env.REDIS_URL,
  openaiKey: process.env.OPENAI_API_KEY,
  openaiBase: 'https://ingestrelay.com/v1',
  logLevel: process.env.LOG_LEVEL,
  build: process.env.GIT_SHA,
});
