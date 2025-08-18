import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import type { TaskType } from '../schemas/index.js'
import { Prisma } from '../../generated/prisma/index.js'

type TaskTypeRequestBody = {
  Body: TaskType
}

type TaskTypeRequestParam = {
  Params: { id: string }
}

export class TaskTypeHandler {
  constructor(private server: FastifyInstance) {}

  getManyTypes = async () => {
    const taskTypes = await this.server.prisma.taskType.findMany()
    return taskTypes
  }

  createTaskType = async (request: FastifyRequest<TaskTypeRequestBody>) => {
    const { name: title } = request.body
    const newTaskType = await this.server.prisma.taskType.create({
      data: { title },
    })

    return newTaskType
  }

  updateTaskType = async (request: FastifyRequest<TaskTypeRequestBody & TaskTypeRequestParam>) => {
    const { name: title } = request.body
    const updatedTaskType = await this.server.prisma.taskType.update({
      data: { title },
      where: {
        id: request.params.id,
      },
    })

    return updatedTaskType
  }

  deleteTaskType = async (request: FastifyRequest<TaskTypeRequestParam>, reply: FastifyReply) => {
    try {
      const taskType = await this.server.prisma.taskType.delete({
        where: {
          id: request.params.id,
        },
      })

      return taskType
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2003') {
          return reply.code(409).send({ message: error.message, meta: error.meta })
        }
      }

      throw error
    }
  }
}
