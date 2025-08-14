import z from 'zod'

const taskTypeSchema = z.object({
  name: z.string().min(1),
})

type TaskType = z.infer<typeof taskTypeSchema>

export type { TaskType }
export { taskTypeSchema }
