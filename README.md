# quiz-score-api

A small API for practice quizzes. It gives students questions, checks their answers and returns a score card. Built with TypeScript, Hono and Zod, and hosted on Render.

| Endpoint | What it does |
|---|---|
| `GET /health` | Health check for Render |
| `GET /questions?topic=math` | Questions without the answers |
| `POST /attempts` | Checks the answers and returns the score card |

```bash
curl -X POST "$URL/attempts" -H "Content-Type: application/json" \
  -d '{"topic":"math","answers":{"m1":2,"m2":1}}'
```

## Run it

```bash
npm install
npm run dev
npm test
```

## How it runs on Render

- `render.yaml` describes the service, so the setup is in the repo.
- Each build runs the type check and tests first. If one fails, the old version stays live.
- Render checks `/health` before it sends traffic to a new version.
- Scoring happens on the server, so the answers are not sent with the questions.

This is a demo: questions are in the code and attempts are not saved. A real version would keep both in a database.
