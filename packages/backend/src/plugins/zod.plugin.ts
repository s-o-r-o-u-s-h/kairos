import fp from 'fastify-plugin'
import type { FastifyPluginCallback } from 'fastify'
import type z from 'zod'

const zodPlugin: FastifyPluginCallback = fp((server, _options, done) => {
  server.setValidatorCompiler(({ schema }) => {
    const zodSchema = schema as z.ZodType

    return function (data) {
      const result = zodSchema.safeParse(data)
      if (result.success) {
        return { value: result.data }
      }
      return { error: result.error }
    }
  })

  done()
})

export default zodPlugin
