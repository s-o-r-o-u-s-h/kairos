import type { FastifyInstance } from 'fastify'

export function healthCheckRoutes(server: FastifyInstance) {
  server.get(
    '/',
    {
      config: {
        rateLimit: {
          max: 2,
          timeWindow: '1 minute',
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
