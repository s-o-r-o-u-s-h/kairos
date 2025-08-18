import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import type { TaskStatus } from '../schemas/index.js'
import { Prisma } from '../../generated/prisma/index.js'

type TaskStatusRequestBody = {
  Body: TaskStatus
}

type TaskStatusRequestParam = {
  Params: { id: string }
}

export class TaskStatusHandler {
  constructor(private server: FastifyInstance) {}

  getManyStatuses = async () => {
    const taskStatuses = await this.server.prisma.taskStatus.findMany()
    return taskStatuses
  }

  createTaskStatus = async (request: FastifyRequest<TaskStatusRequestBody>) => {
    const { name: title, priority } = request.body
    const newTaskStatus = await this.server.prisma.taskStatus.create({
      data: {
        title,
        priority,
      },
    })

    return newTaskStatus
  }

  updateTaskStatus = async (request: FastifyRequest<TaskStatusRequestBody & TaskStatusRequestParam>) => {
    const { name: title, priority } = request.body
    const updatedTaskStatus = await this.server.prisma.taskStatus.update({
      data: {
        title,
        priority,
      },
      where: {
        id: request.params.id,
      },
    })

    return updatedTaskStatus
  }

  deleteTaskStatus = async (request: FastifyRequest<TaskStatusRequestParam>, reply: FastifyReply) => {
    try {
      const taskStatus = await this.server.prisma.taskStatus.delete({
        where: {
          id: request.params.id,
        },
      })

      return taskStatus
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
