import type { FastifyError } from 'fastify'
import { Prisma } from '../../../generated/prisma/index.js'
import { ZodError } from 'zod'
import {
  AppError,
  ConflictError,
  InternalError,
  NotFoundError,
  TooManyRequestsError,
  ValidationError,
} from './custom-errors.js'

export function handleError(error: FastifyError): AppError {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2025':
        return new NotFoundError((error.meta?.modelName as string) || 'Resource')
      case 'P2003':
        return new ConflictError()
      case 'P2002':
        return new ConflictError(`Duplicate entry: A record with ${error.meta?.target} already exists`)
      default:
        return new InternalError()
    }
  }

  if (error instanceof ZodError) {
    return new ValidationError(
      'Validation failed',
      error.issues.map((issue) => ({ message: issue.message, path: issue.path })),
    )
  }

  if (error.statusCode === 429) {
    return new TooManyRequestsError()
  }

  return new InternalError()
}
