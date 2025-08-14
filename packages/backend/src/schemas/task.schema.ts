import z from 'zod'

const taskSchema = z.object({
  title: z.string().min(1),
  description: z.string(),
  points: z.number(),
  statusId: z.string(),
  epicId: z.string().optional(),
  typeId: z.string(),
})

const updateTaskSchema = taskSchema.partial()

type Task = z.infer<typeof taskSchema>
type UpdateTask = z.infer<typeof updateTaskSchema>

export type { Task, UpdateTask }
export { taskSchema, updateTaskSchema }
