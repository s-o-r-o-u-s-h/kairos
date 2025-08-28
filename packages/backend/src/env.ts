import dotenv from 'dotenv'
import { envSchema } from './schemas/env.schema.js'

dotenv.config({ path: '../../.env' })

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  console.error('Environment variables have not been correctly set', JSON.stringify(parsed.error.issues, null, 4))
  process.exit(2)
}

export default parsed.data
