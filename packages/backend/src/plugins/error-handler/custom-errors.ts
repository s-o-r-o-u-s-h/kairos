export class AppError extends Error {
  statusCode: number
  details: any

  constructor(message: string, statusCode: number, details?: any) {
    super(message)
    this.statusCode = statusCode
    this.details = details
    Error.captureStackTrace(this, AppError)
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Conflict') {
    super(message, 409)
  }
}

export class InternalError extends AppError {
  constructor(message = 'Internal Server Error') {
    super(message, 500)
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string, id?: string) {
    const message = id ? `${resource} with id: ${id} not found` : `${resource} not found`
    super(message, 404)
  }
}

export type ValidationErrorContext = { message: string; [key: string]: unknown }

export class ValidationError extends AppError {
  constructor(message: string, context: ValidationErrorContext[] | ValidationErrorContext) {
    super(message, 400, context)
  }
}

export class TooManyRequestsError extends AppError {
  constructor(message = 'Too Many Requests') {
    super(message, 429)
  }
}
