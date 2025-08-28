import fp from 'fastify-plugin'
import { handleError } from './handle-error.js'
import { NotFoundError } from './custom-errors.js'

const errorHandlingPlugin = fp(async (server) => {
  const timestamp = new Date().toISOString()

  server.setErrorHandler(async (error, request, reply) => {
    const finalError = handleError(error)

    console.log(error)
    server.log.error(`${request.method} ${request.url} - ${finalError.statusCode} ${finalError.message}`)

    return reply
      .code(finalError.statusCode)
      .send({ statusCode: finalError.statusCode, error: finalError.message, message: finalError.details, timestamp })
  })

  server.setNotFoundHandler(async (request, reply) => {
    const error = new NotFoundError(request.url)

    server.log.error(`${request.method} ${request.url} - ${error.statusCode} ${error.message}`)

    return reply.code(error.statusCode).send({
      statusCode: error.statusCode,
      error: error.message,
      timestamp,
    })
  })
})

export default errorHandlingPlugin
