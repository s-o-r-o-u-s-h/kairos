import type { FastifyInstance, FastifyRequest } from 'fastify'
import type { Epic } from '../schemas/index.js'

export class EpicHandler {
  constructor(private server: FastifyInstance) {}

  getManyEpics = async () => {
    const epics = await this.server.prisma.epic.findMany()

    return epics
  }

  createEpic = async (request: FastifyRequest<{ Body: Epic }>) => {
    const { name: title } = request.body
    const newEpic = await this.server.prisma.epic.create({
      data: {
        title,
      },
    })

    return newEpic
  }

  deleteEpic = async (request: FastifyRequest<{ Params: { id: string } }>) => {
    const epic = await this.server.prisma.epic.delete({
      where: {
        id: request.params.id,
      },
    })

    return epic
  }
}
