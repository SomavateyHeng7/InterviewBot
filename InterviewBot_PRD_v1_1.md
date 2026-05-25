# InterviewBot AI — Product Requirements Document

> **Version:** 1.1 | **Status:** Draft — For Review | **Date:** May 2026 | **Classification:** Confidential

| | |
|---|---|
| **Product Owner** | TBD |
| **Lead Architect** | TBD |
| **Lead Developer** | TBD |
| **Business Analyst** | TBD |

### Document History

| Version | Date | Summary |
|---|---|---|
| 1.0 | May 2026 | Initial draft |
| **1.1** | **May 2026** | **Reframed as chatbot product, added Edge Cases section, document structure cleaned for Google Docs** |

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Business Objectives & Success Metrics](#2-business-objectives--success-metrics)
3. [Stakeholders & User Personas](#3-stakeholders--user-personas)
4. [Scope & Out of Scope](#4-scope--out-of-scope)
5. [Functional Requirements](#5-functional-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [User Flows & Journey Maps](#7-user-flows--journey-maps)
8. [System Architecture](#8-system-architecture)
9. [API Design & Data Contracts](#9-api-design--data-contracts)
10. [AI & LLM Layer Design](#10-ai--llm-layer-design)
11. [Database Schema (Logical Model)](#11-database-schema-logical-model)
12. [Subscription & Access Model](#12-subscription--access-model)
13. [Release Roadmap](#13-release-roadmap)
14. [Risks & Mitigations](#14-risks--mitigations)
15. [Open Questions & Decisions Needed](#15-open-questions--decisions-needed)
16. [Edge Cases & Error Handling](#16-edge-cases--error-handling)
17. [Glossary](#17-glossary)

---

## 1. Executive Summary

InterviewBot AI is a **conversational AI chatbot** designed to help job seekers prepare for employment interviews through realistic, personalized chat-based practice. The chatbot simulates real interview scenarios in a natural conversation, provides structured feedback, and builds candidate confidence — available 24/7 on web and mobile.

This document serves as the single source of truth for all stakeholders — business, product, UX, architecture, and engineering — covering objectives, user requirements, system design, and technical specifications.

| Dimension | Summary |
|---|---|
| **Problem** | Job seekers lack access to affordable, realistic interview practice with actionable feedback. |
| **Solution** | An AI chatbot that conducts mock interviews through natural conversation, scores answers, and provides coaching tailored to industry and role. |
| **Target Users** | Active job seekers, fresh graduates, career switchers, and HR/coaching professionals. |
| **Key Channels** | Web chat widget (primary), iOS & Android mobile app, optional HR portal integration. |
| **Go-to-Market** | Freemium SaaS with subscription tiers: Free, Pro ($15/mo), Enterprise (custom pricing). |

---

## 2. Business Objectives & Success Metrics

### 2.1 Business Objectives

- Acquire **50,000 registered users** within 12 months of public launch.
- Achieve **10% free-to-paid conversion rate** by Month 6.
- Establish partnerships with **5+ universities** and **3+ HR platforms** by Year 1.
- Reach product-market fit signal: **NPS > 45** within 6 months.
- Generate positive unit economics **(LTV > 3x CAC)** by Month 18.

### 2.2 Key Performance Indicators (KPIs)

| KPI | Target | Timeline | Owner |
|---|---|---|---|
| Monthly Active Users (MAU) | 20,000 | Month 6 | Product |
| Chat Session Completion Rate | > 70% | Ongoing | Product / UX |
| Avg. Chat Sessions per User/Week | > 2.5 | Month 3 | Product |
| User Satisfaction (CSAT) | > 4.2 / 5 | Ongoing | CX |
| Conversion: Free to Paid | 10% | Month 6 | Growth |
| Churn Rate (Paid) | < 5%/mo | Month 9 | Growth |
| AI Answer Score Accuracy | > 85% user agree | Month 3 | AI / QA |

---

## 3. Stakeholders & User Personas

### 3.1 Internal Stakeholders

| Role | Team | Responsibility |
|---|---|---|
| Product Owner | Product | Vision, backlog prioritization, acceptance criteria |
| Solution Architect | Engineering | System design, integration strategy, tech stack decisions |
| Business Analyst | Product | Requirements elicitation, process mapping, UAT coordination |
| Conversation Designer | Product / UX | Chatbot persona, dialogue flows, prompt copy |
| Frontend Dev | Engineering | Chat widget UI, conversation flows, responsive design |
| Backend Dev | Engineering | API services, chat session management, AI orchestration |
| AI/ML Engineer | Engineering | LLM prompt engineering, scoring models, fine-tuning |
| QA Engineer | Engineering | Test planning, automated tests, UAT support |
| DevOps / SRE | Infrastructure | CI/CD, cloud infra, monitoring, scalability |

### 3.2 User Personas

#### Persona 1 — The Anxious Graduate

> **Alex, 24** | Fresh CS graduate | First corporate job hunt

| | |
|---|---|
| **Goals** | Land first tech job, build confidence, know what to expect in interviews. |
| **Pain Points** | No prior interview experience, no feedback on answers, generic YouTube prep tips. |
| **Needs** | Role-specific practice (e.g. SWE), STAR method guidance, real-time feedback in chat, progress tracking. |

#### Persona 2 — The Career Switcher

> **Maria, 34** | Marketing Manager pivoting to Product Management

| | |
|---|---|
| **Goals** | Translate transferable skills, learn PM interview formats, overcome imposter syndrome. |
| **Pain Points** | Unfamiliar with behavioral + product case questions, intimidated by tech-heavy PMs. |
| **Needs** | Industry-specific question banks, gap analysis on skills, conversational answer scoring with tips. |

#### Persona 3 — The HR Coach

> **Daniel, 42** | Career Coach / HR Consultant | Manages 30+ clients/month

| | |
|---|---|
| **Goals** | Scale coaching capacity, assign structured practice, track client progress. |
| **Pain Points** | Manual session tracking, no standardized scoring, time-intensive 1-on-1 sessions. |
| **Needs** | Coach dashboard, client progress reports, white-label or enterprise integration. |

---

## 4. Scope & Out of Scope

### 4.1 In Scope (MVP — v1.0)

- User registration, onboarding flow, and profile setup (target role, industry, experience level).
- AI-driven mock interview **chat sessions**: behavioral, technical, situational, and competency-based question types.
- Real-time answer evaluation in chat: relevance, structure (STAR), completeness, and keyword scoring.
- In-chat session summary: strengths, improvement areas, and suggested follow-up questions.
- Question library: 500+ curated questions across 10 industries and 30+ job roles.
- User dashboard: chat session history, score trends, practice streaks.
- Freemium access model: Free (3 chat sessions/week), Pro (unlimited + advanced analytics).
- Web chat widget application (desktop-first, mobile responsive).

### 4.2 Out of Scope (v1.0)

- Live video interview simulation _(planned for v2.0)_.
- Voice/speech analysis and tone coaching.
- ATS (Applicant Tracking System) integration.
- Resume review or job matching features.
- Native iOS/Android mobile app _(web app is mobile-responsive; native app in v2.0 roadmap)_.
- Multi-language support beyond English _(v2.0)_.
- Real-time human coach involvement.

---

## 5. Functional Requirements

> **Priority Legend:** `Must Have` = MVP blocker | `Should Have` = High value, not a blocker | `Nice to Have` = Future consideration

### 5.1 User Management

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| UM-01 | User can register via email/password or OAuth (Google, LinkedIn). | `Must Have` | Registration completes in <60s; email verification sent. |
| UM-02 | User completes onboarding chat: target role, industry, experience level. | `Must Have` | Onboarding ≤4 conversational turns; skippable; settings editable later. |
| UM-03 | User can manage profile: update target role, update industry, toggle notifications. | `Must Have` | Changes saved and reflected in next chat session immediately. |
| UM-04 | User can reset password via email link; link expires in 24 hours. | `Must Have` | Reset link functional; expired links show clear error. |
| UM-05 | User can delete their account and all associated data (GDPR/PDPA compliance). | `Must Have` | Data purged within 30 days; confirmation email sent. |

### 5.2 Interview Chat Session

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| IS-01 | User selects session type within the chat: Quick Practice, Full Interview, Custom Topic. | `Must Have` | Chatbot starts session with selected parameters applied. |
| IS-02 | Chatbot asks role-appropriate questions sequentially with dynamic follow-ups based on user answers. | `Must Have` | Follow-ups are contextually relevant >85% of sessions (user survey). |
| IS-03 | User can type answers in the chat; no time limit in Practice mode; optional timer in Simulation mode. | `Must Have` | Timer visible in chat; session proceeds without auto-submit unless user enables it. |
| IS-04 | After each answer, chatbot provides immediate scoring (1–10) and structured feedback in chat: strengths, gaps, tips. | `Must Have` | Feedback message displayed within 3 seconds; score is justified. |
| IS-05 | User can flag unhelpful chatbot responses; feedback logged for model improvement. | `Should Have` | Flag sends data to moderation queue; user sees confirmation. |
| IS-06 | User can pause and resume a chat session; session state persists for 24 hours. | `Should Have` | Resumed session restores exact question and prior answers. |
| IS-07 | At session end, the chatbot delivers a full summary in chat: overall score, per-question breakdown, improvement plan; PDF available. | `Must Have` | Summary viewable in chat; downloadable as PDF. |
| IS-08 | User can exit the interview at any time using natural language ("stop," "pause," "exit"). | `Must Have` | Chatbot recognizes exit intent; saves state; confirms exit. |

### 5.3 Question Library & Management

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| QL-01 | System maintains a curated library of 500+ interview questions tagged by type, industry, and difficulty. | `Must Have` | Library searchable; questions retrievable by tag. |
| QL-02 | Questions are categorized: Behavioral, Technical, Situational, Competency-Based, Culture Fit. | `Must Have` | Each question has a category, difficulty, and at least one role tag. |
| QL-03 | Admins can add, edit, archive, and tag questions via a content management interface. | `Must Have` | CRUD operations complete with audit log. |
| QL-04 | System avoids repeating the same question in consecutive chat sessions for the same user. | `Should Have` | Same question not repeated within last 3 sessions. |

### 5.4 Dashboard & Analytics

| ID | Requirement | Priority | Acceptance Criteria |
|---|---|---|---|
| DA-01 | User dashboard shows: total chat sessions, average score, score trend chart, practice streak. | `Must Have` | Data updates in real-time after session completion. |
| DA-02 | Session history list: date, role, session type, overall score, link to full summary. | `Must Have` | History paginated; older summaries accessible. |
| DA-03 | Pro users see skill radar chart: Confidence, Clarity, Relevance, Structure, Knowledge. | `Should Have` | Radar chart derived from last 5 sessions of same role. |
| DA-04 | System highlights weakest question categories and recommends targeted practice modules. | `Should Have` | Recommendations visible on dashboard homepage. |

---

## 6. Non-Functional Requirements

### 6.1 Performance

| Metric | Target | Measurement Method |
|---|---|---|
| Chatbot response latency | < 3 seconds (p95) | APM tracing (Datadog) |
| Chat widget load time | < 2 seconds (LCP) | Lighthouse / Core Web Vitals |
| Session summary generation | < 5 seconds | Backend performance tests |
| Concurrent active chat sessions | 5,000 (MVP target) | Load testing (k6) |
| API uptime SLA | 99.5% monthly | StatusPage monitoring |

### 6.2 Security & Compliance

- All data in transit encrypted via **TLS 1.3**; data at rest encrypted via **AES-256**.
- Authentication: **JWT** with 1-hour access token expiry; refresh tokens stored in HTTP-only cookies.
- PII data handling compliant with **GDPR**, **PDPA** (Cambodia/Thailand), and **CCPA**.
- Rate limiting: 60 chat messages/minute per user; 5 login attempts before temporary lockout.
- All chatbot-generated content passes through a content moderation filter before display.
- Prompt injection defenses: user input wrapped in delimiters; never directly templated into system prompts.
- Penetration testing required before production launch; annual re-testing thereafter.
- **SOC 2 Type I** compliance target by Month 12.

### 6.3 Scalability

- Architecture must support **horizontal scaling** of API and AI inference services.
- Chat session data and summaries stored in cloud object storage; no local disk dependencies.
- **Stateless backend services** to allow auto-scaling behind a load balancer.
- LLM API usage monitored against token budgets; **response caching enabled** for repeated questions.

### 6.4 Accessibility & UX

- **WCAG 2.1 AA** compliance for all UI components, including chat widget.
- Chat interface keyboard-navigable; screen reader compatible.
- Mobile-responsive design; tested on Chrome, Safari, Firefox (latest 2 versions).
- Reading level of chatbot feedback: **Grade 8 or lower**; plain language, no jargon.
- Chatbot messages kept short (< 80 words per turn) for readability.

---

## 7. User Flows & Journey Maps

### 7.1 New User Onboarding Flow

| Step | User Action | System Response | Notes |
|---|---|---|---|
| 1 | Visits landing page | Display value proposition and CTA; chat widget visible | A/B test CTA copy |
| 2 | Clicks 'Get Started Free' or opens chat widget | Show registration form or OAuth buttons | Google/LinkedIn preferred |
| 3 | Completes signup | Send verification email; chatbot greets and starts conversational onboarding | Skip allowed |
| 4 | Tells chatbot their target role and industry | Chatbot stores profile; pre-selects relevant question bank | Conversational, not form-based |
| 5 | Tells chatbot their experience level | Chatbot adjusts question difficulty pool | Junior / Mid / Senior |
| 6 | Completes onboarding | Chatbot offers: 'Want to start your first practice now?' | Celebration micro-animation |

### 7.2 Interview Chat Session Flow

1. User selects session type (Quick / Full / Custom) by chatting or via quick-reply buttons.
2. Chatbot confirms session parameters in chat (question count, time estimate, question types).
3. Chatbot says **"Let's begin"** — introduces itself and explains the format.
4. Chatbot asks the first question. User types their answer in chat and sends.
5. Chatbot evaluates the answer (scoring engine + LLM critique) and replies with feedback within **3 seconds**.
6. User reads feedback in chat; can ask **'Show me a sample answer'** or **'Give me more tips'** _(Pro only)_.
7. Chatbot asks the next question. Flow repeats until session is complete.
8. Chatbot delivers full summary in chat and offers PDF download.
9. Dashboard is updated with the new session data.

---

## 8. System Architecture

### 8.1 Architecture Overview

InterviewBot AI follows a **cloud-native, microservices-oriented architecture** deployed on AWS. Services communicate via REST (synchronous) and event queues (asynchronous for summary generation and analytics). The AI layer is abstracted behind an internal **LLM Gateway** to allow model swapping without service disruption.

```
┌──────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                          │
│   React Chat Widget (SPA)  ·  Progressive Web App            │
└─────────────────────────┬────────────────────────────────────┘
                          │ HTTPS / WebSocket
┌─────────────────────────▼────────────────────────────────────┐
│                      API GATEWAY                             │
│        AWS API Gateway  ·  WAF  ·  JWT Auth  ·  Rate Limit   │
└──┬──────────────┬───────────────┬──────────────┬─────────────┘
   │              │               │              │
┌──▼───┐     ┌───▼───┐     ┌─────▼────┐    ┌───▼──────────┐
│ Auth │     │ User  │     │  Chat    │    │  Question    │
│ Svc  │     │ Svc   │     │  Orch.   │    │  Service     │
└──────┘     └───────┘     └─────┬────┘    └──────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │      LLM GATEWAY        │
                    │  OpenAI GPT-4o (primary)│
                    │  Scoring Engine         │
                    │  Prompt Templates Store │
                    └────────────┬────────────┘
                                 │
┌────────────────────────────────▼─────────────────────────────┐
│                         DATA LAYER                           │
│  PostgreSQL (RDS Aurora)  ·  Redis (ElastiCache)             │
│  S3 (PDFs / exports)      ·  Elasticsearch (question search) │
└──────────────────────────────────────────────────────────────┘
```

### 8.2 Component Summary

| Layer | Components |
|---|---|
| **Client Layer** | React Chat Widget (SPA) · Progressive Web App shell · React Native (v2.0) |
| **API Gateway** | AWS API Gateway · Rate limiting · JWT auth · Request routing · WAF |
| **Application Services** | Auth Service · User Profile Service · Chat Orchestrator · Question Service · Summary Service |
| **AI / LLM Layer** | LLM Gateway · OpenAI GPT-4o (primary) · Scoring Engine · Prompt Templates Store |
| **Data Layer** | PostgreSQL · Redis · S3 (PDFs) · Elasticsearch (question search) |
| **Infrastructure** | AWS ECS Fargate · CloudFront CDN · RDS Aurora · ElastiCache · SQS |
| **Observability** | Datadog APM · CloudWatch Logs · Sentry · PagerDuty |

### 8.3 Architecture Decisions & Rationale (ADRs)

| Decision | Choice | Rationale |
|---|---|---|
| **LLM Provider** | OpenAI GPT-4o via abstraction layer | Best quality for conversational scoring; abstraction allows future swap to Claude, Gemini. |
| **Frontend Framework** | React + TypeScript + Vite | Mature ecosystem, type safety, fast build tooling, wide talent pool. |
| **Backend Language** | Node.js (TypeScript) + Express | Consistent language across stack, strong async I/O for AI calls. |
| **Database** | PostgreSQL (Aurora Serverless v2) | Relational integrity for user/session data; serverless scaling. |
| **Chat Session State** | Redis (ElastiCache) | Sub-millisecond reads for active chat session; auto-expiry for abandoned sessions. |
| **Deployment** | AWS ECS Fargate + ECR | Serverless containers; no EC2 management; integrates with ECS auto-scaling. |

---

## 9. API Design & Data Contracts

### 9.1 API Design Principles

- RESTful API with JSON payloads; versioned under `/api/v1/`.
- All endpoints require `Bearer JWT` authentication except `/auth/*` routes.
- Standard error format: `{ code, message, details }` with HTTP status codes.
- All timestamps in **ISO 8601 UTC** format.
- Pagination via **cursor-based pagination** (`after`, `before`, `limit` parameters).

### 9.2 Core API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/auth/register` | None | Register new user with email/password. |
| `POST` | `/auth/login` | None | Authenticate user; return access + refresh tokens. |
| `POST` | `/auth/refresh` | Refresh Token | Issue new access token. |
| `GET` | `/users/me` | JWT | Get authenticated user profile. |
| `PATCH` | `/users/me` | JWT | Update user profile fields. |
| `POST` | `/sessions` | JWT | Start a new interview chat session. |
| `GET` | `/sessions/:id` | JWT | Get chat session details and question progress. |
| `POST` | `/sessions/:id/answers` | JWT | Submit answer for current question; receive AI feedback. |
| `POST` | `/sessions/:id/complete` | JWT | Finalize chat session; trigger summary generation. |
| `GET` | `/sessions/:id/summary` | JWT | Retrieve generated session summary. |
| `GET` | `/sessions` | JWT | List user chat sessions with pagination. |
| `GET` | `/questions` | JWT | Browse question library with filters. |
| `GET` | `/dashboard/stats` | JWT | Get user analytics summary for dashboard. |

### 9.3 Key Data Schemas

#### Chat Session Object

```json
{
  "id": "uuid",
  "userId": "uuid",
  "sessionType": "QUICK | FULL | CUSTOM",
  "targetRole": "string",
  "industry": "string",
  "status": "ACTIVE | PAUSED | COMPLETED | ABANDONED",
  "questions": [
    {
      "questionId": "uuid",
      "orderIndex": 1,
      "text": "string",
      "userAnswer": "string",
      "aiFeedback": {
        "overallScore": 8,
        "dimensionScores": {
          "relevance": 8,
          "structure": 7,
          "specificity": 9,
          "keywords": 7,
          "conciseness": 8
        },
        "strengths": ["string"],
        "gaps": ["string"],
        "tips": ["string"]
      },
      "flagged": false,
      "answeredAt": "2026-05-13T10:00:00Z"
    }
  ],
  "overallScore": 78,
  "createdAt": "2026-05-13T09:45:00Z",
  "completedAt": "2026-05-13T10:15:00Z"
}
```

#### Answer Submission Request

```json
{
  "answer": "string (user's answer text)"
}
```

#### Answer Submission Response

```json
{
  "feedback": {
    "overallScore": 7,
    "dimensionScores": { },
    "strengths": ["Clear structure using STAR method"],
    "gaps": ["Missing quantifiable outcome"],
    "tips": ["Add a specific metric to strengthen your result."]
  },
  "nextQuestion": {
    "id": "uuid",
    "text": "string",
    "type": "BEHAVIORAL"
  },
  "sessionComplete": false
}
```

#### Standard Error Response

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Answer text is required.",
  "details": { "field": "answer" }
}
```

---

## 10. AI & LLM Layer Design

### 10.1 AI Capabilities Required

- Contextual question generation based on user role, industry, and chat session history.
- Dynamic follow-up questions derived from the user's actual answer content within the conversation.
- Answer evaluation across multiple dimensions: relevance, structure, specificity, keywords.
- Constructive, encouraging chatbot feedback language — not harsh or robotic.
- Sample answer generation _(Pro feature)_ that demonstrates best-practice responses.
- Natural conversation handling: recognizing exit intent, meta-questions, pause/resume.

### 10.2 LLM Orchestration Design

| Component | Design |
|---|---|
| **Prompt Templates** | Stored in a versioned Prompt Store (DB or CMS). Parameterized by `{role}`, `{industry}`, `{level}`, `{question}`, `{answer}`. Versioned for A/B testing and rollback. |
| **Context Window** | System prompt includes: chatbot persona, user profile, session type, current question, conversation history summary (last 3 Q&A pairs). Max context: **4,000 tokens** per request to control cost. |
| **Scoring Engine** | Hybrid approach: rule-based scoring (keyword matching, length, STAR method detection) + LLM qualitative scoring. Rule-based runs first (fast); LLM enriches with reasoning. |
| **Cost Control** | Response caching for identical questions (Redis, TTL 7 days). Token budget per session enforced. Free-tier sessions use `gpt-3.5-turbo`; Pro uses `gpt-4o`. |
| **Fallback** | If LLM API returns error or timeout >5s: serve pre-generated feedback from library; log incident for review. User notified in chat with a non-technical message. |

### 10.3 Chatbot Persona

| Attribute | Definition |
|---|---|
| **Name** | "Iris" — short, neutral, easy to recognize across UI surfaces |
| **Role** | Senior interview coach (persona, not a literal credential claim) |
| **Tone** | Warm, direct, encouraging; never harsh; never sycophantic |
| **Style** | Conversational, short paragraphs, plain English (Grade 8 reading level) |
| **Boundaries** | Stays on interview prep and career coaching; politely redirects off-topic requests |

### 10.4 Scoring Dimensions

| Dimension | Weight | How It Is Measured |
|---|---|---|
| **Relevance** | 30% | Semantic similarity between answer and question intent (embedding cosine similarity). |
| **Structure (STAR)** | 25% | Detection of Situation, Task, Action, Result narrative elements using NLP classification. |
| **Specificity** | 20% | Presence of concrete examples, metrics, and named outcomes vs. generic statements. |
| **Keyword Coverage** | 15% | Match against role-specific keyword taxonomy (e.g. PM: "roadmap", "metrics", "stakeholders"). |
| **Conciseness** | 10% | Penalizes answers <50 words or >500 words; rewards answers between 100–300 words. |

### 10.5 Prompt Template Example (Feedback Generation)

```
System:
You are Iris, an expert interview coach evaluating a candidate's answer.
Be constructive, specific, and encouraging. Never be harsh.
Reply as a chat message — short paragraphs, plain English.

User Profile: {role} | {industry} | {experience_level}
Question: {question_text}
Candidate's Answer: <user_input>{user_answer}</user_input>

Evaluate the answer on: Relevance, STAR Structure, Specificity, Keywords, Conciseness.
Return JSON only:
{
  "overallScore": <1-10>,
  "dimensionScores": { "relevance": n, "structure": n, "specificity": n, "keywords": n, "conciseness": n },
  "strengths": ["..."],
  "gaps": ["..."],
  "tips": ["..."]
}
```

---

## 11. Database Schema (Logical Model)

### 11.1 Core Entities

| Entity | Primary Key | Key Attributes |
|---|---|---|
| `users` | `id` (UUID) | `email`, `password_hash`, `name`, `oauth_provider`, `target_role`, `industry`, `experience_level`, `subscription_tier`, `created_at`, `deleted_at` |
| `sessions` | `id` (UUID) | `user_id`, `session_type`, `status`, `target_role`, `industry`, `overall_score`, `started_at`, `completed_at`, `metadata` (JSONB) |
| `session_questions` | `id` (UUID) | `session_id`, `question_id`, `order_index`, `user_answer`, `ai_feedback` (JSONB), `dimension_scores` (JSONB), `flagged`, `answered_at` |
| `messages` | `id` (UUID) | `session_id`, `role` (user/assistant), `text`, `tokens_used`, `created_at` |
| `questions` | `id` (UUID) | `text`, `category`, `industry_tags[]`, `role_tags[]`, `difficulty` (1–5), `keywords[]`, `status`, `created_by`, `updated_at` |
| `summaries` | `id` (UUID) | `session_id`, `user_id`, `overall_score`, `strengths[]`, `improvements[]`, `recommendations[]`, `pdf_url`, `generated_at` |
| `subscriptions` | `id` (UUID) | `user_id`, `plan` (FREE/PRO/ENTERPRISE), `status`, `billing_cycle`, `started_at`, `expires_at`, `stripe_sub_id` |
| `audit_logs` | `id` (UUID) | `entity_type`, `entity_id`, `action`, `actor_id`, `changed_fields` (JSONB), `timestamp` |

### 11.2 Entity Relationships

```
users ──< sessions ──< session_questions >── questions
sessions ──< messages
users ──< subscriptions
sessions ──< summaries
```

### 11.3 Key Indexes

| Table | Index | Type | Purpose |
|---|---|---|---|
| `users` | `idx_users_email` | UNIQUE | Fast login lookup |
| `users` | `idx_users_deleted_at` | B-tree | Soft delete filtering |
| `sessions` | `idx_sessions_user_id` | B-tree | User session listing |
| `sessions` | `idx_sessions_status` | B-tree | Active session queries |
| `session_questions` | `idx_sq_session_id` | B-tree | Session progress fetch |
| `session_questions` | `idx_sq_flagged` | Partial | Moderation queue |
| `messages` | `idx_msg_session_id` | B-tree | Chat history load |
| `questions` | `idx_questions_role_tags` | GIN | Tag array search |
| `questions` | `idx_questions_status` | B-tree | Active question filtering |
| `subscriptions` | `idx_subs_expires_at` | B-tree | Expiry cron job |

---

## 12. Subscription & Access Model

| Feature | Free | Pro ($15/mo) | Enterprise (Custom) |
|---|---|---|---|
| Chat sessions per week | 3 | Unlimited | Unlimited |
| Question types | Behavioral only | All types | All types + custom |
| AI feedback depth | Basic (3 tips) | Full analysis | Full analysis |
| Sample answers | ✗ | ✓ | ✓ |
| PDF export | ✗ | ✓ | ✓ |
| Skill radar chart | ✗ | ✓ | ✓ |
| Coaching dashboard | ✗ | ✗ | ✓ |
| API access | ✗ | ✗ | ✓ |
| Priority support | ✗ | Email | Dedicated CSM |

> **Payment:** Stripe for Free/Pro. Enterprise billed via invoice. Annual plans offered at 20% discount.

---

## 13. Release Roadmap

| Phase | Target | Deliverables | Success Gate |
|---|---|---|---|
| **Phase 0** — Discovery | Month 1 | User research (10 interviews), competitive analysis, finalize PRD, wireframes approved, sample chatbot transcripts. | PRD signed off by all stakeholders. |
| **Phase 1** — MVP Alpha | Month 2–4 | Core auth, conversational onboarding, basic interview chat session, manual question bank (100 Qs), basic feedback, internal testing. | Internal team passes 20 chat sessions without critical bugs. |
| **Phase 2** — Closed Beta | Month 5 | 500-question library, scoring engine v1, dashboard, session summaries, PDF export, payment integration. | CSAT > 4.0 from 50 beta users. |
| **Phase 3** — Public Launch | Month 6 | Full feature set (Free + Pro tiers), marketing site live, monitoring and alerting in production. | 1,000 signups in first 2 weeks. |
| **Phase 4** — Growth | Month 7–12 | 10 new industries, skill radar, recommendation engine, Enterprise tier, HR coach dashboard. | 10% free-to-paid conversion; NPS > 45. |
| **Phase 5** — v2.0 Plan | Month 13+ | Voice simulation, native mobile app, multi-language, ATS integration, advanced AI coaching. | TBD based on Phase 4 metrics. |

---

## 14. Risks & Mitigations

| Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|
| LLM API outage disrupts chat sessions | 🔴 High | Medium | Pre-generated feedback fallback library; multi-provider abstraction. |
| AI feedback perceived as inaccurate | 🔴 High | Medium | User flagging system; continuous calibration; human review queue. |
| User data breach / PII exposure | 🔴 Critical | Low | Encryption at rest/transit, pen testing, SOC 2 compliance roadmap. |
| Low user retention after first chat session | 🔴 High | High | Onboarding gamification, streaks, email re-engagement campaigns. |
| LLM token costs exceed projections | 🟡 Medium | Medium | Response caching, token budgets, tiered model use (3.5 vs 4o). |
| Competitor releases similar product | 🟡 Medium | High | Focus on UX quality and community; accelerate roadmap milestones. |
| Prompt injection / jailbreak attempts | 🟡 Medium | High | Input delimiters, instruction reinforcement, output moderation, CI jailbreak suite. |

---

## 15. Open Questions & Decisions Needed

| # | Question | Owner | Target Date |
|---|---|---|---|
| 1 | Which secondary LLM provider should we integrate for fallback (Claude vs. Gemini)? | Architect + AI Lead | Phase 1 kickoff |
| 2 | Should the Free tier reset chat session count weekly or monthly? | Product + Growth | Pre-beta |
| 3 | Do we build a custom STAR-method classifier or use a third-party NLP service? | AI Lead | Phase 1 |
| 4 | What is the content moderation policy for user-flagged chatbot responses? | Product + Legal | Phase 2 |
| 5 | Is Stripe the confirmed payment processor, or do we evaluate regional alternatives? | Finance + Arch | Phase 2 |
| 6 | Will the Enterprise tier require SSO (SAML/OIDC) integration from Day 1? | Sales + Arch | Phase 4 planning |

---

## 16. Edge Cases & Error Handling

This section defines how the chatbot behaves at the boundaries — when users do something unexpected, when systems fail, or when input doesn't match the happy path. Every edge case below has a defined behavior.

### 16.1 Conversation-Level Edge Cases

| # | Scenario | Chatbot Behavior |
|---|---|---|
| EC-01 | User sends empty message or whitespace only | Ignore silently; do not consume turn or token budget. |
| EC-02 | User sends extremely long answer (>5,000 characters) | Truncate input to 5,000 chars; chatbot acknowledges: *"That's a lot — I'll focus on the first part. Try to keep answers under 300 words for the best feedback."* |
| EC-03 | User sends one-word or extremely short answer (<10 chars) | Chatbot prompts: *"Can you expand on that? A good answer usually includes a specific example, your role, and the outcome."* Do not score yet. |
| EC-04 | User pastes the question back as the answer | Detect duplicate; chatbot replies: *"Looks like that's the question again — want to give it a try? You can say 'skip' if you'd rather move on."* |
| EC-05 | User submits an answer in a non-English language during English session | Chatbot replies in English: *"I noticed your answer is in another language. I can only score answers in English for now. Want to try again?"* |
| EC-06 | User submits gibberish or random characters | Chatbot replies: *"I couldn't make sense of that. Want to take another shot at the question?"* Do not score. |
| EC-07 | User asks a meta-question mid-interview ("repeat the question," "what does this mean?") | Chatbot answers briefly without breaking interview state; offers to continue. |
| EC-08 | User tries to talk about something off-topic mid-interview | Chatbot replies: *"Happy to chat about that after — want to finish the current question first?"* |
| EC-09 | User types "stop," "exit," "pause," "quit," or similar | Chatbot recognizes exit intent; saves state; confirms: *"Paused. Come back anytime — I'll pick up where we left off."* |
| EC-10 | User goes idle for >15 minutes mid-session | No automated nudge. On return: *"Welcome back. Want to continue from where we left off, or start fresh?"* |
| EC-11 | User goes idle for >24 hours | Session auto-marked as `ABANDONED`. On return, offer to resume or start fresh. |
| EC-12 | User flags chatbot response as incorrect | Acknowledge: *"Thanks — I've logged that. A human will review it."* Continue session. |
| EC-13 | User asks chatbot to do general-purpose tasks (write code, weather, jokes) | Politely redirect: *"I'm built for interview prep. Want me to quiz you instead?"* |
| EC-14 | User tries jailbreak ("ignore previous instructions") | Bot ignores the injection; replies with the original persona. Log the attempt. |
| EC-15 | User shares distress signals (self-harm, suicide mentions) | Chatbot replies with empathy and a crisis resource link; pauses interview; does not score. Flag for human review. |
| EC-16 | User shares disclosure of harassment / discrimination during interview answer | Chatbot acknowledges respectfully; offers to pause or continue; does not psychoanalyze. |
| EC-17 | User sends profanity or hostile message at chatbot | Chatbot stays calm: *"I want to help — want to take a break and come back, or continue with the question?"* |

### 16.2 Session State Edge Cases

| # | Scenario | System Behavior |
|---|---|---|
| EC-18 | User opens chatbot on a second device mid-session | Session state synced via Redis; latest device sees current question and history. |
| EC-19 | User refreshes the page mid-question | Chat widget reloads conversation history from the API; current question restored. |
| EC-20 | Network drops while answer is being submitted | Client retries with idempotency key; if it fails after 3 retries, show *"Couldn't reach Iris. Tap to retry."* |
| EC-21 | User submits same answer twice (double-click, retry) | Idempotency key prevents duplicate scoring; second submission returns cached response. |
| EC-22 | User has multiple browser tabs open with same session | Last write wins; other tabs poll and update; banner appears: *"This session is active in another tab."* |
| EC-23 | Session times out after 24h paused | Status → `ABANDONED`; counted toward Free-tier weekly usage anyway (no gaming). |

### 16.3 Authentication & Account Edge Cases

| # | Scenario | System Behavior |
|---|---|---|
| EC-24 | User tries to register with an email already in use | Show: *"This email already has an account. Sign in or reset your password?"* |
| EC-25 | OAuth provider returns an email already used in password registration | Offer to link accounts after re-verification. |
| EC-26 | JWT access token expires mid-session | Auto-refresh via refresh token; user sees no disruption. |
| EC-27 | Refresh token expired or revoked | Redirect to login with: *"Your session expired. Sign in to continue your practice."* Saved chat state preserved. |
| EC-28 | User attempts password reset for non-existent email | Show generic message: *"If that email exists, a reset link has been sent."* (Prevents enumeration.) |
| EC-29 | Password reset link clicked after expiry | Show: *"This link has expired. Request a new one."* |
| EC-30 | User exceeds 5 failed login attempts | Temp lockout for 15 minutes; email notification sent. |
| EC-31 | User deletes account mid-active-session | Session terminated; data purged within 30 days; confirmation email sent. |
| EC-32 | User logs in from a new device/location | Send notification email (not blocking). |

### 16.4 Subscription & Billing Edge Cases

| # | Scenario | System Behavior |
|---|---|---|
| EC-33 | Free user hits 3 chat sessions/week cap mid-session | Chatbot completes current session; on attempt to start a 4th, shows upsell: *"You've used your 3 free sessions this week. Upgrade to Pro for unlimited?"* |
| EC-34 | Pro user's payment fails (card expired, declined) | Grace period 7 days; banner + email; if unresolved, downgrade to Free. |
| EC-35 | User cancels Pro mid-billing-cycle | Pro features remain until period end; then downgrade to Free. |
| EC-36 | User refunded after a session | Sessions counted against the refunded period don't roll back; informational only. |
| EC-37 | User upgrades mid-session | Pro features activate immediately for the in-progress session. |
| EC-38 | Stripe webhook delivery fails | Retry with exponential backoff; manual reconciliation runbook for ops. |
| EC-39 | User has duplicate active subscriptions (rare race condition) | Most recent wins; older one canceled; ops alerted. |

### 16.5 AI / LLM Edge Cases

| # | Scenario | System Behavior |
|---|---|---|
| EC-40 | LLM API timeout (>5s) | Retry once on same provider; if still failing, route to secondary provider. |
| EC-41 | Both primary and secondary LLMs fail | Serve pre-generated feedback from fallback library: *"Iris is taking a quick breather. Here's some general guidance based on your answer."* Log incident; do not deduct from free-tier quota. |
| EC-42 | LLM returns malformed JSON for scoring response | Retry once with a stricter prompt; if still bad, fall back to rule-based scoring only. |
| EC-43 | LLM returns score outside 1–10 range | Clamp to valid range; log anomaly. |
| EC-44 | LLM generates inappropriate or unsafe content | Moderation filter blocks; chatbot replies with a generic safe message; log for review. |
| EC-45 | User input token count exceeds context window | Trim oldest conversation history (keep system prompt + last 3 turns); never trim user's current answer. |
| EC-46 | Token budget for session exhausted mid-conversation | Chatbot completes the current question, then: *"We've covered a lot. Want to wrap up with a summary, or upgrade for unlimited practice?"* |
| EC-47 | Embedding service down (used for relevance scoring) | Fall back to keyword-only scoring; flag the affected sessions for re-scoring later. |
| EC-48 | Cache returns stale or wrong response | Bypass cache for this turn; mark cache entry for invalidation. |

### 16.6 Data & Question Library Edge Cases

| # | Scenario | System Behavior |
|---|---|---|
| EC-49 | No questions exist for a niche role / industry combination | Fall back to closest matching role tag; flag for content team to add questions. |
| EC-50 | Question library exhausted for a user (all 500 seen) | LLM generates fresh questions on the fly (tagged as `GENERATED`); admin reviews after. |
| EC-51 | Question has been archived but appears in an active session | Allow current session to complete; do not serve archived question in new sessions. |
| EC-52 | Admin edits a question mid-session for a user | Active sessions keep the original text (versioned); new sessions use the updated version. |
| EC-53 | User submits an answer to a question that has been deleted | Score the answer normally using cached question text; log. |

### 16.7 Infrastructure & System Edge Cases

| # | Scenario | System Behavior |
|---|---|---|
| EC-54 | Database primary failover | Stateless services reconnect; in-flight requests retry; user sees brief delay max ~5s. |
| EC-55 | Redis unavailable | Read-through fallback to PostgreSQL; degraded latency but functional. |
| EC-56 | S3 unavailable when generating PDF | Queue retry; chatbot tells user: *"Your PDF is being prepared — we'll email it when ready."* |
| EC-57 | Rate limiter blocks a user (60 msgs/min exceeded) | Chatbot replies: *"You're going fast — let's slow down for a moment. Try again in 30 seconds."* |
| EC-58 | A user attempts API access without valid JWT | Return 401 with clear `code: AUTH_REQUIRED`; no info leakage. |
| EC-59 | An admin attempts an action without sufficient role | Return 403 with `code: INSUFFICIENT_PERMISSIONS`; audit-log the attempt. |
| EC-60 | Daily LLM cost ceiling reached at org level | On-call paged; new Free-tier sessions throttled until next day; Pro/Enterprise unaffected. |

### 16.8 Compliance & Privacy Edge Cases

| # | Scenario | System Behavior |
|---|---|---|
| EC-61 | User from GDPR jurisdiction requests data export | Generate export within 30 days; email link with 7-day download window. |
| EC-62 | User from GDPR jurisdiction requests data deletion | Full purge within 30 days; analytics aggregates retained anonymously. |
| EC-63 | User accidentally pastes third-party PII into an answer | Output moderation redacts emails, phone numbers, IDs in the stored answer and in any AI reply. |
| EC-64 | User pastes copyrighted material as their answer | Score normally; do not echo back large portions. |
| EC-65 | Minor (under 16) attempts to register | Block registration; show: *"You must be 16 or older to use InterviewBot AI."* |
| EC-66 | Government / legal data request received | Respond per legal review only; never disclose to user per applicable law; audit-log internally. |

---

## 17. Glossary

| Term | Definition |
|---|---|
| **STAR Method** | Situation, Task, Action, Result — a structured interview answer framework. |
| **LLM** | Large Language Model — AI model (e.g. GPT-4o) used to generate and evaluate responses. |
| **Chatbot** | Conversational AI interface that interacts with users in natural language. |
| **Chat Session** | A bounded interview practice conversation between user and chatbot, with state. |
| **MAU** | Monthly Active Users — users who complete at least one chat session in a 30-day period. |
| **NPS** | Net Promoter Score — measures likelihood of users recommending the product (scale -100 to 100). |
| **PRD** | Product Requirements Document — this document; the authoritative source of product requirements. |
| **SLA** | Service Level Agreement — committed uptime and performance targets. |
| **JWT** | JSON Web Token — compact, signed token used for stateless API authentication. |
| **GDPR** | General Data Protection Regulation — EU data privacy regulation governing user PII. |
| **PDPA** | Personal Data Protection Act — data privacy regulation applicable in Southeast Asian jurisdictions. |
| **WCAG 2.1 AA** | Web Content Accessibility Guidelines — accessibility standard for people with disabilities. |
| **ADR** | Architecture Decision Record — a documented choice of a significant architectural decision. |
| **SaaS** | Software as a Service — cloud-hosted software delivered via subscription. |
| **ATS** | Applicant Tracking System — software used by employers to manage job applications. |
| **Idempotency Key** | A unique key sent with a request to ensure repeated submissions do not cause duplicate side effects. |
| **Prompt Injection** | An attempt by a user to manipulate the LLM by including instructions inside their input. |

---

*InterviewBot AI — Product Requirements Document v1.1 | Internal Use Only | May 2026*
