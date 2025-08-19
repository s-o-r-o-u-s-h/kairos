import type { FastifyInstance, FastifyRequest } from 'fastify'
import type { TaskType } from '../schemas/index.js'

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

  deleteTaskType = async (request: FastifyRequest<TaskTypeRequestParam>) => {
    const taskType = await this.server.prisma.taskType.delete({
      where: {
        id: request.params.id,
      },
    })

    return taskType
  }
}
