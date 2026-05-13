# AI Lead Qualifier — Full Stack App

## Project Overview

AI-powered lead qualification system. A user fills out a form with lead information, clicks "Analyze", and a Trigger.dev workflow qualifies the lead using AI — returning a score, reasoning, and recommendation in real-time.

## WAT Framework

This project follows the **WAT framework** to organize how work gets done:

### W — Workflows (`workflows/`)

The "brain" of the system. Contains human-readable, editable definitions that control how leads are evaluated:

- `workflows/qualification-criteria.md` — What makes a lead qualified (company size, budget, timeline, etc.)
- `workflows/prompts/` — AI prompt templates used by the qualification task
- `workflows/scoring-rubric.md` — How leads are scored (point system, weight per criterion, thresholds)

Workflows are **markdown/text files** — no code. This makes them easy to iterate on without touching any application logic.

### A — Agent (Claude Code)

Claude Code is the agent. It builds, iterates, and maintains this project. No folder needed — it operates across the entire codebase.

### T — Tools (`tools/`)

Reusable TypeScript modules that workflows depend on:

- `tools/scoring.ts` — Scoring helper functions (calculate weighted scores, apply thresholds)
- `tools/formatters.ts` — Data formatting utilities (normalize lead data, format AI responses)

Tools are **imported by Trigger.dev tasks** and kept separate from business logic.

## Tech Stack

| Layer | Technology | Deployed To |
|-------|-----------|-------------|
| Frontend | Next.js (App Router) | Vercel |
| Backend | Trigger.dev v4 tasks | Trigger.dev Cloud |
| AI | OpenAI (or equivalent) | Called from Trigger.dev tasks |
| Communication | `@trigger.dev/react-hooks` | Realtime updates to frontend |

## Architecture Flow

```
User fills lead form → clicks "Analyze"
  → Next.js API route calls tasks.trigger("qualify-lead", leadData)
  → Trigger.dev task runs:
      1. Validates lead data (zod schema)
      2. Reads qualification criteria from workflows/
      3. Calls AI model with lead data + criteria
      4. Updates metadata with progress (frontend sees real-time updates)
      5. Returns qualification result: score, reasoning, recommendation
  → Frontend subscribes via useRealtimeRun → displays result
```

## Folder Structure

```
├── CLAUDE.md                          # This file — project instructions
├── workflows/                         # W: Workflow definitions
│   ├── qualification-criteria.md      # What makes a good lead
│   ├── scoring-rubric.md              # How to score leads
│   └── prompts/                       # AI prompt templates
│       └── qualify-lead.md            # Main qualification prompt
├── tools/                             # T: Scripts & utilities
│   ├── scoring.ts                     # Scoring helper functions
│   └── formatters.ts                  # Data formatting utilities
├── src/                               # Next.js app
│   ├── app/
│   │   ├── page.tsx                   # Lead form + results UI
│   │   └── api/
│   │       └── qualify/
│   │           └── route.ts           # API route → triggers Trigger.dev task
│   ├── components/                    # UI components
│   └── trigger/                       # Trigger.dev tasks
│       └── qualify-lead.ts            # Main qualification task
├── trigger.config.ts                  # Trigger.dev config (project ref here)
├── package.json
└── next.config.ts
```

## Conventions

- All Trigger.dev tasks use `task()` or `schemaTask()` from `@trigger.dev/sdk` — **never** `client.defineJob`
- All task payloads validated with `z` (zod) schemas
- Use `metadata` in tasks to report progress to the frontend in real-time
- Workflow files in `workflows/` are markdown — human-readable, no code
- Tools in `tools/` are TypeScript modules imported by tasks
- Frontend uses `useRealtimeRun` from `@trigger.dev/react-hooks` for live updates

## Development

```bash
# Run frontend locally
npx next dev

# Run Trigger.dev dev server (connects tasks to Trigger.dev)
npx trigger dev

# Deploy tasks to Trigger.dev
npx trigger deploy

# Deploy frontend — push to GitHub, Vercel auto-deploys
```

## Environment Variables

| Variable | Where | Purpose |
|----------|-------|---------|
| `TRIGGER_SECRET_KEY` | Vercel + Trigger.dev | Trigger.dev API key |
| `OPENAI_API_KEY` | Trigger.dev dashboard | AI provider key |

Both must be set in **Vercel env vars** (for the API route) and **Trigger.dev dashboard** (for the tasks).
