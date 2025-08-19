import type { FastifyInstance, FastifyRequest } from 'fastify'
import type { TaskStatus } from '../schemas/index.js'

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

  deleteTaskStatus = async (request: FastifyRequest<TaskStatusRequestParam>) => {
    const taskStatus = await this.server.prisma.taskStatus.delete({
      where: {
        id: request.params.id,
      },
    })

    return taskStatus
  }
}
