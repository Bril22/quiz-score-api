import { serve } from '@hono/node-server'
import { app } from './app.js'

// Render sets PORT.
const port = Number(process.env.PORT ?? 3000)
const server = serve({ fetch: app.fetch, port, hostname: '0.0.0.0' }, () => console.log(`Listening on ${port}`))

// Render sends SIGTERM to the old release on every deploy. Finish open requests, then stop.
process.on('SIGTERM', () => server.close(() => process.exit(0)))
