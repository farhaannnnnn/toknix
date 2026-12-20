# Toknix

**Make every token count.**

Toknix is an LLM cost optimization platform that helps developers and businesses understand their AI workload spending and identify opportunities to reduce costs. It compares model pricing and estimates savings through model alternatives, prompt caching, batch processing, and Meterline committed-capacity discounts.
## Screenshots
**1** ![alt text](<screenshots/Screenshot 2026-12-21 023657.png>)
**2** ![alt text](<screenshots/Screenshot 2026-12-21 023827.png>)
**3** ![alt text](<screenshots/Screenshot 2026-12-21 023840.png>)
**4** ![alt text](<screenshots/Screenshot 2026-12-21 023854.png>)
**5** ![alt text](<screenshots/Screenshot 2026-12-21 023910.png>)
**6** ![alt text](<screenshots/Screenshot 2026-12-21 023937.png>)
**7** ![alt text](<screenshots/Screenshot 2026-12-21 023950.png>)
**8** ![alt text](<screenshots/Screenshot 2026-12-21 024006.png>)
**9** ![alt text](<screenshots/Screenshot 2026-12-21 024020.png>)
**10** ![alt text](<screenshots/Screenshot 2026-12-21 024042.png>)
**11** ![alt text](<screenshots/Screenshot 2026-12-21 024054.png>)

## Demo Video

**Demo:** [https://drive.google.com/file/d/1qZqnlGe-Ra2FSP4vSHwvsYhx-2FUNkBO/view?usp=sharing]

The demonstration should cover:
1. Opening Toknix.
2. Entering a workload manually.
3. Extracting workloads using AI.
4. Reviewing cost calculations and recommendations.
5. Saving and opening a public report.
6. Submitting lead information.

## Features

- Manual entry of multiple LLM workloads.
- AI-assisted workload extraction using natural language.
- Workload validation and editable extracted values.
- Deterministic cost calculations.
- Model alternatives based on task and quality requirements.
- Estimated savings from model changes, caching, and batch processing.
- Meterline committed-capacity discount estimates.
- Visual cost and savings breakdowns.
- Lead capture with email notifications.
- Public shareable reports.
- Workload persistence across browser reloads.
- Manual fallback when AI extraction is unavailable.

## Technology Stack

- Next.js 16
- React and TypeScript
- Tailwind CSS
- Supabase PostgreSQL
- Google Gemini API
- Resend
- Zod
- Vitest
- Recharts
- Lucide React

## Local Setup

### Requirements

- Node.js 24 or compatible supported version
- npm
- Supabase project
- Google Gemini API key
- Resend API key for email notifications

### Installation

Clone the repository:

```bash
git clone https://github.com/farhaannnnnn/toknix.git
cd toknix
```

Install dependencies:

```bash
npm install
```

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=

GEMINI_API_KEY=
GEMINI_MODEL=

RESEND_API_KEY=
RESEND_FROM_EMAIL=
```

Fill in the values using your own service credentials. Never commit `.env.local` or expose server-side secrets in frontend code.

Configure the Supabase database using the SQL schema and setup instructions documented in the project.

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Verification

Run linting:

```bash
npm run lint
```

Run tests:

```bash
npm run test
```

Run TypeScript checks:

```bash
npx tsc --noEmit
```

Create a production build:

```bash
npm run build
```

## Environment Variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `SUPABASE_SECRET_KEY` | Server-side database access |
| `GEMINI_API_KEY` | Gemini API authentication |
| `GEMINI_MODEL` | Gemini model used for extraction |
| `RESEND_API_KEY` | Resend email authentication |
| `RESEND_FROM_EMAIL` | Sender address for notifications |

## Key Engineering Decisions

### 1. Deterministic Cost Engine

Cost calculations are handled by a dedicated TypeScript engine rather than relying on an LLM. This makes calculations repeatable, testable, and easier to validate.

### 2. AI for Extraction, Not Financial Calculations

Gemini converts natural-language descriptions into structured workloads. The user can review the extracted values before the deterministic cost engine processes them.

### 3. Manual Entry as a Fallback

The application remains usable even when the AI service is unavailable. Users can enter and edit workload information manually.

### 4. Server-Side Secret Management

Supabase secret credentials and AI API keys are kept on the server. API routes validate incoming requests and apply rate limits.

### 5. Shareable Reports Without Exposing Lead Information

Public reports contain workload and cost information required to understand the analysis. Personal contact information is stored separately and excluded from public report responses.

## Limitations

- Cost estimates depend on the pricing catalog and user-provided workload assumptions.
- Prompt caching savings depend on eligible cache-hit volume.
- Cache creation and storage costs are not fully modeled.
- AI extraction may occasionally require user correction.
- The current in-memory rate limiter is intended for the MVP; production scaling requires shared rate-limit storage.
- The daily AI budget uses fixed request reservations rather than exact provider-billed cost reconciliation.

## Repository

[Toknix on GitHub](https://github.com/farhaannnnnn/toknix)