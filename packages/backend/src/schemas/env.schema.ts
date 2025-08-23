import z from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.string(),
  PORT: z.coerce.number().positive(),
  MAX_REQUESTS: z.coerce.number().positive(),
  TIME_WINDOW: z.coerce.number().positive(),
  HEALTH_MAX_REQUESTS: z.coerce.number().positive(),
  HEALTH_TIME_WINDOW: z.coerce.number().positive(),
})

type Env = z.infer<typeof envSchema>

export type { Env }
export { envSchema }
