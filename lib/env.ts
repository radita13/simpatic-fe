import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url('Must be a valid URL').optional(),
});

/**
 * Validates the runtime environment variables against the schema.
 * This should be imported in files that require env variables
 * to ensure type safety and runtime correctness.
 */
export const env = envSchema.parse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});
