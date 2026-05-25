# InterviewBot App Summary

## Overview
InterviewBot is a single-package repo with a NestJS API under api/ and a React + Vite web app under src/ for AI-driven interview practice. It focuses on chat-based mock interviews with real-time feedback, session summaries, user dashboards, and a freemium access model.

## Features
- AI mock interview sessions with scoring and feedback per answer
- Session summaries and historical tracking in a dashboard
- Question library filtering and role and industry targeting
- Auth with JWT plus OAuth (Google, LinkedIn)
- Rate limiting, refresh tokens, and moderation hooks
- Infra dependencies: Postgres and Redis (Mailhog for local email)

## How to run (local)
1. Start infrastructure:
   - `docker-compose up -d`
2. Install dependencies:
   - `pnpm install`
3. Run both apps together:
   - `pnpm dev`

Optional dev commands:
- API only: `pnpm dev:api`
- Web only: `pnpm dev:web`
- Prisma client: `pnpm db:generate`
- DB migration: `pnpm db:migrate`

## How to use
- Open the web app in the browser (the Vite dev server prints the local URL)
- Register or sign in
- Start a mock interview session from the chat UI
- Answer questions and review per-answer feedback
- Finish a session to see the summary and dashboard stats
