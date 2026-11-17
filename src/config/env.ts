import { z } from 'zod';

const clientSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().min(1).default('/api'),
});

const serverSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_INTERNAL_URL: z.string().url().default('http://localhost:4000/api'),
  MOCK_API: z
    .enum(['true', 'false'])
    .optional()
    .transform((val) =>
      val !== undefined ? val === 'true' : process.env.NODE_ENV !== 'production',
    ),
});

const isServer = typeof window === 'undefined';

function parseEnv() {
  const clientParsed = clientSchema.safeParse({
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || '/api',
  });

  if (!clientParsed.success) {
    console.error('❌ Invalid client environment configuration:', clientParsed.error.format());
    throw new Error('Invalid client environment configuration');
  }

  if (isServer) {
    const serverParsed = serverSchema.safeParse({
      NODE_ENV: process.env.NODE_ENV || 'development',
      API_INTERNAL_URL: process.env.API_INTERNAL_URL || 'http://localhost:4000/api',
      MOCK_API: process.env.MOCK_API,
    });

    if (!serverParsed.success) {
      console.error('❌ Invalid server environment configuration:', serverParsed.error.format());
      throw new Error('Invalid server environment configuration');
    }

    return {
      ...clientParsed.data,
      ...serverParsed.data,
    };
  }

  return {
    ...clientParsed.data,
    NODE_ENV: (process.env.NODE_ENV || 'development') as 'development' | 'test' | 'production',
    API_INTERNAL_URL: 'http://localhost:4000/api',
    MOCK_API: false,
  };
}

export const env = parseEnv();
