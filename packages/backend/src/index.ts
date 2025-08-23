import env from './env.js'
import Fastify from 'fastify'
import cors from '@fastify/cors'
import rateLimit from '@fastify/rate-limit'
import prismaPlugin from './plugins/prisma.plugin.js'
import zodPlugin from './plugins/zod.plugin.js'
import { epicRoutes, taskStatusRoutes, taskRoutes, taskTypeRoutes } from './routes/index.js'
import errorHandlingPlugin from './plugins/error-handler/error-handler.plugin.js'
import { healthCheckRoutes } from './routes/health-check.routes.js'

const server = Fastify({
  logger: {
    transport: { target: '@fastify/one-line-logger' },
  },
})

server.register(cors, {
  origin: (origin, cb) => {
    if (origin) {
      const { hostname } = new URL(origin)
      if (hostname === 'localhost') {
        cb(null, true)
        return
      }
      cb(new Error('Not Allowed'), false)
    } else {
      cb(null, true)
    }
  },
  credentials: true,
})
server.register(rateLimit, {
  max: env.MAX_REQUESTS,
  timeWindow: env.TIME_WINDOW,
})
server.register(prismaPlugin)
server.register(zodPlugin)
server.register(errorHandlingPlugin)
server.register(healthCheckRoutes, { prefix: '/health' })
server.register(epicRoutes, { prefix: '/epics' })
server.register(taskStatusRoutes, { prefix: '/task-statuses' })
server.register(taskTypeRoutes, { prefix: '/task-types' })
server.register(taskRoutes, { prefix: '/tasks' })

server.get('/', (_request, reply) => {
  reply.send({ message: 'Hello world!' })
})

const start = async function (port: number) {
  try {
    await server.listen({ host: '0.0.0.0', port })
    console.log(`Server started listening at ${port}`)
  } catch (err) {
    if (err) {
      console.error(err)
      process.exit(1)
    }
  }
}

start(env.PORT)
