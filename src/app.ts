import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { z } from 'zod'
import { questions } from './questions.js'
import { score } from './score.js'

const topicSchema = z.enum(['math', 'science']).optional()
const attemptSchema = z.object({
  topic: topicSchema,
  answers: z.record(z.string(), z.number().int().min(0)),
})

const pick = (topic?: string) => (topic ? questions.filter((q) => q.topic === topic) : questions)

export const app = new Hono()

app.get('/', (c) =>
  c.json({
    name: 'quiz-score-api',
    endpoints: ['GET /health', 'GET /questions?topic=math', 'POST /attempts'],
  }),
)

// Render calls this before it sends traffic to a new release.
app.get('/health', (c) => c.json({ status: 'ok' }))

app.get('/questions', (c) => {
  const topic = topicSchema.safeParse(c.req.query('topic'))
  if (!topic.success) return c.json({ error: 'topic must be math or science' }, 400)
  return c.json({ questions: pick(topic.data).map(({ answer, ...q }) => q) })
})

app.post('/attempts', bodyLimit({ maxSize: 10 * 1024 }), async (c) => {
  const body = attemptSchema.safeParse(await c.req.json().catch(() => null))
  if (!body.success) return c.json({ error: 'Send JSON like {"topic":"math","answers":{"m1":2}}' }, 400)

  const quiz = pick(body.data.topic)
  const unknown = Object.keys(body.data.answers).filter((id) => !quiz.some((q) => q.id === id))
  if (unknown.length) return c.json({ error: `Unknown question: ${unknown.join(', ')}` }, 400)

  return c.json(score(quiz, body.data.answers))
})

app.notFound((c) => c.json({ error: 'Not found' }, 404))
app.onError((err, c) => {
  console.error(err)
  return c.json({ error: 'Something went wrong' }, 500)
})

// Vercel runs the app from this export. Render and local runs start it in server.ts.
export default app
