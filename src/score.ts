import type { Question } from './questions.js'

export type ScoreCard = {
  correct: number
  total: number
  percent: number
  byTopic: Record<string, { correct: number; total: number }>
  review: { id: string; correct: boolean; yourAnswer: number | null; rightAnswer: number }[]
}

// A question the student skipped counts as wrong, so the total is always the full quiz.
export function score(quiz: Question[], answers: Record<string, number>): ScoreCard {
  const byTopic: ScoreCard['byTopic'] = {}
  const review = quiz.map((q) => {
    const yourAnswer = answers[q.id] ?? null
    const correct = yourAnswer === q.answer
    const topic = (byTopic[q.topic] ??= { correct: 0, total: 0 })
    topic.total++
    if (correct) topic.correct++
    return { id: q.id, correct, yourAnswer, rightAnswer: q.answer }
  })
  const correct = review.filter((r) => r.correct).length
  const total = quiz.length
  return { correct, total, percent: total ? Math.round((correct / total) * 100) : 0, byTopic, review }
}
