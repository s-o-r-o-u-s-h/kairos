import type { FastifyInstance } from 'fastify'
import { TaskStatusHandler } from '../handlers/TaskStatusHandler.js'
import { taskStatusSchema } from '../schemas/task-status.schema.js'

export function taskStatusRoutes(server: FastifyInstance) {
  const taskStatusHandler = new TaskStatusHandler(server)

  server.get('/', taskStatusHandler.getManyStatuses)
  server.post('/', { schema: { body: taskStatusSchema } }, taskStatusHandler.createTaskStatus)
  server.put('/:id', { schema: { body: taskStatusSchema } }, taskStatusHandler.updateTaskStatus)
  server.delete('/:id', taskStatusHandler.deleteTaskStatus)
}
