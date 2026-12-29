export type Question = {
  id: string
  topic: 'math' | 'science'
  text: string
  choices: string[]
  answer: number // index in choices, never sent to the student before they submit
}

export const questions: Question[] = [
  { id: 'm1', topic: 'math', text: 'What is 15% of 200?', choices: ['15', '20', '30', '35'], answer: 2 },
  { id: 'm2', topic: 'math', text: 'What is x if 3x + 4 = 19?', choices: ['3', '5', '6', '7'], answer: 1 },
  { id: 'm3', topic: 'math', text: 'How many degrees are in a triangle?', choices: ['90', '180', '270', '360'], answer: 1 },
  { id: 's1', topic: 'science', text: 'Which gas do plants take in to make food?', choices: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Helium'], answer: 2 },
  { id: 's2', topic: 'science', text: 'What is the chemical symbol for sodium?', choices: ['Na', 'S', 'So', 'N'], answer: 0 },
  { id: 's3', topic: 'science', text: 'Which planet is closest to the sun?', choices: ['Venus', 'Earth', 'Mars', 'Mercury'], answer: 3 },
]
