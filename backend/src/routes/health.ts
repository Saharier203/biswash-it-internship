import { Request, Response } from 'express'
import mongoose from 'mongoose'

/**
 * GET /api/v1/health
 * 
 * Health check endpoint.
 * Reports:
 * - Application status
 * - Database connection status  
 * - Current environment
 * 
 * Does NOT expose database credentials, stack traces, or internal config.
 */
export const healthHandler = (req: Request, res: Response) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 
    mongoose.connection.readyState === 2 ? 'connecting' :
    mongoose.connection.readyState === 3 ? 'disconnecting' :
    mongoose.connection.readyState === 0 ? 'disconnected' : 'unknown'

  const dbStateMap: Record<number, string> = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  }

  const response = {
    success: true,
    data: {
      status: 'ok',
      environment: process.env.NODE_ENV || 'development',
      database: {
        status: dbStateMap[mongoose.connection.readyState] || 'unknown',
        host: mongoose.connection.host
      }
    }
  }

  // Return 503 if database is disconnected
  if (mongoose.connection.readyState === 0) {
    ;(res as any).status(503).json({
      success: false,
      error: {
        code: 'DB_DISCONNECTED',
        message: 'Database disconnected'
      }
    })
    return
  }

  res.json(response)
}

// Export the health router - though the handler is used directly
// since it's a simple status check endpoint
export const healthRouter = (req: Request, res: Response) => {
  healthHandler(req, res)
}