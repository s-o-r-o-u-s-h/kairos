import type { FastifyInstance } from 'fastify'
import { TaskTypeHandler } from '../handlers/TaskTypeHandler.js'
import { taskTypeSchema } from '../schemas/task-type.schema.js'

export function taskTypeRoutes(server: FastifyInstance) {
  const taskTypeHandler = new TaskTypeHandler(server)

  server.get('/', taskTypeHandler.getManyTypes)
  server.post('/', { schema: { body: taskTypeSchema } }, taskTypeHandler.createTaskType)
  server.put('/:id', { schema: { body: taskTypeSchema } }, taskTypeHandler.updateTaskType)
  server.delete('/:id', taskTypeHandler.deleteTaskType)
}
