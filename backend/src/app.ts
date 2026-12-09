import express, { Request, Response, NextFunction } from 'express'
import helmet from 'helmet'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import pino from 'pino'
import pinoHttp from 'pino-http'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { z } from 'zod'

dotenv.config()

// ──────────────────────────────────────────────────────────────────────
// Environment validation with Zod
// ──────────────────────────────────────────────────────────────────────
const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(8080),
  MONGODB_URI: z.string().min(1),
  FRONTEND_URL: z.string().url().optional(),
  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug', 'trace']).default('info')
})

const env = EnvSchema.parse(process.env)

// ──────────────────────────────────────────────────────────────────────
// Structured request logging with pino-http
// ──────────────────────────────────────────────────────────────────────
const logger = pino({
  level: env.LOG_LEVEL,
  transport: {
    target: 'pino/file',
    options: { dest: './logs/app.log' }
  }
})

// ──────────────────────────────────────────────────────────────────────
// Express application configuration
// ──────────────────────────────────────────────────────────────────────
const app = express()

// JSON body parsing with size limit (100kb default)
app.use(express.json({ limit: '100kb' }))

// Helmet security headers
app.use(helmet())

// CORS configuration
const corsOptions: Record<string, unknown> = {
  origin: env.FRONTEND_URL || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}
app.use(cors(corsOptions))

// Basic rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true, // Return rate limit info in `X-RateLimit-*` headers
  legacyHeaders: false, // Disable the X-RateLimit-Remove header
  message: { success: false, error: { code: 'RATE_LIMIT', message: 'Too many requests, please try again later.' } }
})
app.use('/api/v1/', limiter)

// pino-http request logging
app.use(pinoHttp({ logger }))

// ──────────────────────────────────────────────────────────────────────
// API Routes
// ──────────────────────────────────────────────────────────────────────
import healthRouter from './routes/health'

app.use('/api/v1/', healthRouter)

// ──────────────────────────────────────────────────────────────────────
// Not-found middleware
// ──────────────────────────────────────────────────────────────────────
app.use((_req: Request, _res: Response, next: NextFunction) => {
  const err = new Error('Not Found' as any)
  ;(err as any).status = 404
  next(err)
})

// ──────────────────────────────────────────────────────────────────────
// Centralized error-handling middleware
// ──────────────────────────────────────────────────────────────────────
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const status = err.status || 500
  logger.error({ err, requestId: res.locals?.requestId }, 'Unhandled error')

  res.status(status).json({
    success: false,
    error: {
      code: err.code || 'SERVER',
      message: env.NODE_ENV === 'development' ? err.message : 'Internal Server Error'
    }
  })
})

// Export app for use by server.ts
export { app }