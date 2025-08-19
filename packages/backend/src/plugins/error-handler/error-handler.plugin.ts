import fp from 'fastify-plugin'
import { handleError } from './handle-error.js'
import { NotFoundError } from './custom-errors.js'

const errorHandlingPlugin = fp(async (server) => {
  const timestamp = new Date().toISOString()

  server.setErrorHandler(async (error, _request, reply) => {
    const finalError = handleError(error)

    return reply
      .code(finalError.statusCode)
      .send({ statusCode: finalError.statusCode, error: finalError.message, message: finalError.details, timestamp })
  })

  server.setNotFoundHandler(async (request, reply) => {
    const error = new NotFoundError(request.url)

    return reply.code(error.statusCode).send({
      statusCode: error.statusCode,
      error: error.message,
      timestamp,
    })
  })
})

export default errorHandlingPlugin
