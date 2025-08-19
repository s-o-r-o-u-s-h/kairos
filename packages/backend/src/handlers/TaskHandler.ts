import type { FastifyInstance, FastifyRequest } from 'fastify'
import type { Task, TasksFilters } from '../schemas/index.js'

type TaskRequestParam = {
  Params: {
    id: string
  }
}

type TaskRequestBody = {
  Body: Task
}

type TaskRequestFilters = {
  Querystring: TasksFilters
}

export class TaskHandler {
  constructor(private server: FastifyInstance) {}

  getManyTasks = async (request: FastifyRequest<TaskRequestFilters>) => {
    const { epicId, typeId } = request.query
    const where: { epicId?: string; typeId?: string } = {}
    if (epicId) where.epicId = epicId
    if (typeId) where.typeId = typeId

    const tasks = await this.server.prisma.task.findMany({
      where,
    })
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

  deleteTask = async (request: FastifyRequest<TaskRequestParam>) => {
    const task = await this.server.prisma.task.delete({
      where: {
        id: request.params.id,
      },
    })

    return task
  }
}
