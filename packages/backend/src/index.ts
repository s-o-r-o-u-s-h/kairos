import Fastify from 'fastify'
import prismaPlugin from './plugins/prisma.plugin.js'
import zodPlugin from './plugins/zod.plugin.js'
import { epicRoutes, taskStatusRoutes, taskRoutes, taskTypeRoutes } from './routes/index.js'
import errorHandlingPlugin from './plugins/error-handler/error-handler.plugin.js'

const server = Fastify()

server.register(prismaPlugin)
server.register(zodPlugin)
server.register(errorHandlingPlugin)
server.register(epicRoutes, { prefix: '/epics' })
server.register(taskStatusRoutes, { prefix: '/task-statuses' })
server.register(taskTypeRoutes, { prefix: '/task-types' })
server.register(taskRoutes, { prefix: '/tasks' })

server.get('/', (_request, reply) => {
  reply.send({ message: 'Hello world!' })
})

const start = async function (address = 8080) {
  try {
    await server.listen({ port: address })
    console.log(`Server started listening at ${address}`)
  } catch (err) {
    if (err) {
      console.error(err)
      process.exit(1)
    }
  }
}

start()
