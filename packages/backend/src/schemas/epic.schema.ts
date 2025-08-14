import z from 'zod'

const epicSchema = z.object({
  name: z.string().min(1),
})

type Epic = z.infer<typeof epicSchema>

export type { Epic }
export { epicSchema }
