import type { FastifyInstance } from 'fastify'
import { TaskHandler } from '../handlers/TaskHandler.js'
import { taskSchema, tasksFiltersSchema } from '../schemas/task.schema.js'
import { EpicHandler } from '../handlers/EpicHandler.js'
import { TaskTypeHandler } from '../handlers/TaskTypeHandler.js'
import { TaskStatusHandler } from '../handlers/TaskStatusHandler.js'

export function taskRoutes(server: FastifyInstance) {
  const epicHandler = new EpicHandler(server)
  const taskTypeHandler = new TaskTypeHandler(server)
  const taskStatusHandler = new TaskStatusHandler(server)
  const taskHandler = new TaskHandler(server, epicHandler, taskTypeHandler, taskStatusHandler)

  server.get('/', { schema: { querystring: tasksFiltersSchema } }, taskHandler.getManyTasks)
  server.post('/', { schema: { body: taskSchema } }, taskHandler.createTask)
  server.get('/form-options', taskHandler.getFormOptions)
  server.get('/:id', taskHandler.getTask)
  server.put('/:id', { schema: { body: taskSchema } }, taskHandler.updateTask)
  server.delete('/:id', taskHandler.deleteTask)
}
