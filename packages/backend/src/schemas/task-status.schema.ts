import z from 'zod'

const taskStatusSchema = z.object({
  name: z.string().min(1),
})

type TaskStatus = z.infer<typeof taskStatusSchema>

export type { TaskStatus }
export { taskStatusSchema }
