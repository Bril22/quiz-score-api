import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

const post = (body: unknown) =>
  app.request('/attempts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })

describe('quiz-score-api', () => {
  it('is healthy', async () => {
    expect((await app.request('/health')).status).toBe(200)
  })

  it('never sends the answers with the questions', async () => {
    const { questions } = (await (await app.request('/questions?topic=math')).json()) as { questions: object[] }
    expect(questions).toHaveLength(3)
    for (const q of questions) expect(q).not.toHaveProperty('answer')
  })

  it('counts a skipped question as wrong', async () => {
    const card = await (await post({ topic: 'math', answers: { m1: 2, m2: 0 } })).json()
    expect(card).toMatchObject({ correct: 1, total: 3, percent: 33, byTopic: { math: { correct: 1, total: 3 } } })
  })

  it.each([
    ['broken JSON', '{'],
    ['no answers', { topic: 'math' }],
    ['a question from another topic', { topic: 'math', answers: { s1: 2 } }],
    ['an unknown topic', { topic: 'art', answers: {} }],
  ])('rejects %s', async (_name, body) => {
    expect((await post(body)).status).toBe(400)
  })
})
