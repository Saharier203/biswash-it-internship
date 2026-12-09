import { app } from './app'
import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const env = process.env

// ──────────────────────────────────────────────────────────────────────
// MongoDB connection
// ──────────────────────────────────────────────────────────────────────
const MONGODB_URI = env.MONGODB_URI || 'mongodb://localhost:27017/prostuti'

mongoose.connect(MONGODB_URI)
  .then(() => {
    // eslint-disable-next-line no-console
    console.log('📦 MongoDB connected')
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error('❌ MongoDB connection error', err)
    process.exit(1)
  })

mongoose.connection.on('error', (err) => {
  // eslint-disable-next-line no-console
  console.error('❌ MongoDB connection error event', err)
})

mongoose.connection.on('disconnected', () => {
  // eslint-disable-next-line no-console
  console.warn('⚠️ MongoDB disconnected')
}

// ──────────────────────────────────────────────────────────────────────
// Start HTTP server
// ──────────────────────────────────────────────────────────────────────
const PORT = parseInt(env.PORT as string) || 8080

const server = app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`🚀 Prostuti backend listening on http://localhost:${PORT}`)
  // eslint-disable-next-line no-console
  console.log(`📊 Environment: ${env.NODE_ENV || 'development'}`)
})

export { mongoose, server }