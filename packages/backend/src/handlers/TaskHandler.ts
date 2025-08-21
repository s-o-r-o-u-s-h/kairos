import type { FastifyInstance, FastifyRequest } from 'fastify'
import type { Task, TasksFilters } from '../schemas/index.js'
import type { EpicHandler } from './EpicHandler.js'
import type { TaskTypeHandler } from './TaskTypeHandler.js'
import type { TaskStatusHandler } from './TaskStatusHandler.js'
import type { Prisma } from '../../generated/prisma/index.js'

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
  constructor(
    private server: FastifyInstance,
    private epicHandler: EpicHandler,
    private taskTypes: TaskTypeHandler,
    private taskStatuses: TaskStatusHandler,
  ) {}

  getManyTasks = async (request: FastifyRequest<TaskRequestFilters>) => {
    const { epicId, typeId, title, description } = request.query
    const where: Prisma.TaskWhereInput = {}
    if (epicId) where.epicId = epicId
    if (typeId) where.typeId = typeId
    if (title) where.title = { contains: title }
    if (description) where.description = { contains: description }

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

  getFormOptions = async () => {
    const epics = await this.epicHandler.getManyEpics()
    const taskTypes = await this.taskTypes.getManyTypes()
    const taskStatuses = await this.taskStatuses.getManyStatuses()

    return { epics, taskStatuses, taskTypes }
  }
}
