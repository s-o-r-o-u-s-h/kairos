import type { FastifyInstance } from 'fastify'
import { TaskHandler } from '../handlers/TaskHandler.js'
import { taskSchema, tasksFiltersSchema } from '../schemas/task.schema.js'

export function taskRoutes(server: FastifyInstance) {
  const taskHandler = new TaskHandler(server)

  server.get('/', { schema: { querystring: tasksFiltersSchema } }, taskHandler.getManyTasks)
  server.post('/', { schema: { body: taskSchema } }, taskHandler.createTask)
  server.get('/:id', taskHandler.getTask)
  server.put('/:id', { schema: { body: taskSchema } }, taskHandler.updateTask)
  server.delete('/:id', taskHandler.deleteTask)
}
