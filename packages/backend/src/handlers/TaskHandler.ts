import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import type { Task } from '../schemas/index.js'
import { Prisma } from '../../generated/prisma/index.js'

type TaskRequestParam = {
  Params: {
    id: string
  }
}

type TaskRequestBody = {
  Body: Task
}

export class TaskHandler {
  constructor(private server: FastifyInstance) {}

  getManyTasks = async () => {
    const tasks = await this.server.prisma.task.findMany()
    return tasks
  }

  getTask = async (request: FastifyRequest<TaskRequestParam>) => {
    const task = await this.server.prisma.task.findUniqueOrThrow({
      where: {
        id: request.params.id,
      },
      include: {
        epic: true,
        status: { select: { id: true, title: true } },
        type: true,
      },
    })

    return task
  }

  updateTask = async (request: FastifyRequest<TaskRequestBody & TaskRequestParam>) => {
    const updatedTask = await this.server.prisma.task.update({
      data: {
        ...request.body,
        epicId: request.body.epicId || null,
      },
      where: {
        id: request.params.id,
      },
    })

    return updatedTask
  }

  createTask = async (request: FastifyRequest<TaskRequestBody>) => {
    const newTask = await this.server.prisma.task.create({
      data: {
        ...request.body,
        epicId: request.body.epicId || null,
      },
    })

    return newTask
  }

  deleteTask = async (request: FastifyRequest<TaskRequestParam>, reply: FastifyReply) => {
    try {
      const task = await this.server.prisma.task.delete({
        where: {
          id: request.params.id,
        },
      })

      return task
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
