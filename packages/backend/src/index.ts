import Fastify from 'fastify'
import prismaPlugin from './plugins/prisma.plugin.js'
import zodPlugin from './plugins/zod.plugin.js'
import { epicRoutes } from './routes/epic.routes.js'
import { taskStatusRoutes } from './routes/task-status.routes.js'
import { taskTypeRoutes } from './routes/task-type.routes.js'

const server = Fastify()

server.register(prismaPlugin)
server.register(zodPlugin)
server.register(epicRoutes, { prefix: '/epics' })
server.register(taskStatusRoutes, { prefix: '/task-statuses' })
server.register(taskTypeRoutes, { prefix: '/task-types' })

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
