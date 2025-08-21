import z from 'zod'

const taskSchema = z.object({
  title: z.string().min(1),
  description: z.string(),
  points: z.number(),
  statusId: z.string(),
  epicId: z.string().optional(),
  typeId: z.string(),
})

const tasksFiltersSchema = z.object({
  epicId: z.string().optional(),
  typeId: z.string().optional(),
  title: z.string().optional(),
  description: z.string().optional(),
})

const updateTaskSchema = taskSchema.partial()

type Task = z.infer<typeof taskSchema>
type UpdateTask = z.infer<typeof updateTaskSchema>
type TasksFilters = z.infer<typeof tasksFiltersSchema>

export type { Task, UpdateTask, TasksFilters }
export { taskSchema, updateTaskSchema, tasksFiltersSchema }
