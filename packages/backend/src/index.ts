import Fastify from 'fastify'
import prismaPlugin from './plugins/prisma-plugin.js'

const server = Fastify()

server.register(prismaPlugin)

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
