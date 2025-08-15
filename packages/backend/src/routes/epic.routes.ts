import type { FastifyInstance } from 'fastify'
import { epicSchema, type Epic } from '../schemas/index.js'
import { EpicHandler } from '../handlers/EpicHandler.js'

export function epicRoutes(server: FastifyInstance) {
  const epicHandler = new EpicHandler(server)

  server.get('/', epicHandler.getManyEpics)

  server.post<{ Body: Epic }>('/', { schema: { body: epicSchema } }, epicHandler.createEpic)

  server.delete('/:id', epicHandler.deleteEpic)
}
