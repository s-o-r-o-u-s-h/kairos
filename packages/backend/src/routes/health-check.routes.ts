import env from '../env.js'
import type { FastifyInstance } from 'fastify'

export function healthCheckRoutes(server: FastifyInstance) {
  server.get(
    '/',
    {
      config: {
        rateLimit: {
          max: env.HEALTH_MAX_REQUESTS,
          timeWindow: env.HEALTH_TIME_WINDOW,
        },
      },
    },
    async (_request, reply) => {
      try {
        await server.prisma.$queryRaw`SELECT 1`
        return { health: 'ok' }
      } catch (error) {
        reply.code(503).send({ health: 'ok' })
      }
    },
  )
}
