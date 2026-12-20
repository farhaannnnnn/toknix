# Toknix Architecture

## 1. Overview

Toknix is a web application that estimates LLM workload costs and recommends lower-cost model and usage configurations. Users can enter workloads manually or describe them in plain English using AI-assisted extraction. The application calculates current and optimized costs, explains potential savings, and allows users to save and share public reports.

The system is built with Next.js, TypeScript, Supabase, and Google's Gemini API.

## 2. Architecture Diagram

```text
                    USER
                     |
                     v
              Next.js Frontend
              /             \
             v               v
       Landing Page       Analyzer Page
                              |
                 +------------+------------+
                 |                         |
                 v                         v
          Manual Workload             AI Workload
              Input                    Extraction
                 |                         |
                 |                   Next.js API
                 |                         |
                 |                     Gemini API
                 |                         |
                 +------------+------------+
                              |
                              v
                       Workload Data
                              |
                              v
                       Cost Engine
                              |
                  +-----------+-----------+
                  |                       |
                  v                       v
             Pricing Data          Optimization Logic
                  |                       |
                  +-----------+-----------+
                              |
                              v
                       Results Dashboard
                              |
                 +------------+------------+
                 |                         |
                 v                         v
            Lead Capture              Save Report
                 |                         |
                 v                         v
          Supabase Database          Supabase Database
                 |                         |
                 v                         v
            Resend Email              Public Report URL
```

## 3. Technology Stack

| Component | Technology | Purpose |
|---|---|---|
| Frontend | Next.js 16 | Application interface and routing |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Responsive UI |
| Icons | Lucide React | Interface icons |
| Charts | Recharts | Cost and savings visualizations |
| Validation | Zod | Request and response validation |
| AI | Google Gemini API | Natural-language workload extraction |
| Database | Supabase PostgreSQL | Leads, reports, and AI budget reservations |
| Email | Resend | Lead notification emails |
| Testing | Vitest | Cost-engine tests |
| Deployment | Next.js-compatible hosting | Application deployment |

## 4. Main Application Components

### Frontend

The frontend contains three primary experiences:

- Landing page: Introduces Toknix and directs users to the analyzer.
- Analyzer: Accepts workload information, supports AI-assisted extraction, and displays cost comparisons.
- Public report page: Displays saved report information through a shareable URL.

### Cost Engine

The cost engine is implemented in:

- `src/lib/pricing.ts`
- `src/lib/cost-engine.ts`

It calculates current workload costs and estimates optimized costs using eligible model alternatives, prompt caching, batch processing, and Meterline committed-capacity discounts.

Optimization calculations are deterministic and separate from the AI extraction process.

### AI Workload Extraction

The endpoint `src/app/api/parse-workloads/route.ts` sends user descriptions to Gemini and validates the returned structured data using Zod.

Invalid responses are rejected or normalized where possible. Users can fall back to manual workload entry if AI extraction is unavailable.

### Database and APIs

Supabase stores:
- Public report records.
- Lead information.
- Daily AI budget reservation records.

The server-side Supabase client uses a secret key that is not exposed to the browser.

API routes handle workload extraction, lead submissions, report creation, and public report retrieval.

## 5. Data Flow

1. The user opens the analyzer.
2. The user enters workloads manually or describes them in plain English.
3. If AI extraction is requested, the frontend sends the description to the parsing API.
4. The API checks request limits and reserves an AI budget allowance before calling Gemini.
5. Gemini returns structured workload information.
6. Zod validates the extracted information.
7. The user reviews and edits the workload details.
8. The deterministic cost engine calculates current and optimized costs.
9. Results are displayed with savings estimates and model recommendations.
10. The user can submit contact information or save a public report.
11. Public reports can be accessed through unique report URLs.

## 6. Security and Reliability

The application uses several safeguards:

- API request validation with Zod.
- Request-size and description-length limits.
- Rate limits on lead, report, and AI endpoints.
- Server-side storage of API secrets.
- Supabase Row Level Security.
- Public report access restricted to records marked public.
- Email and company details are not included in public report responses.
- AI extraction failures do not prevent manual workload entry.

The AI budget mechanism uses fixed $0.02 reservations per request, with a maximum reservation total of $5 per UTC day. This is a reservation-based usage control, not an exact reconciliation of provider-billed costs.

The current rate limiter uses in-memory storage. A production deployment with multiple instances should use a shared rate-limiting service such as Redis.

## 7. Cost and Latency Considerations

The cost engine runs locally within the application and does not require an external AI request for calculations.

AI extraction introduces additional API latency and usage costs. Manual workload entry remains available to avoid unnecessary AI calls.

Cost estimates depend on the pricing catalog and workload assumptions supplied by the user. Prompt caching estimates depend on eligible cache-hit volume and do not include cache creation or storage costs unless explicitly modeled.

## 8. Scaling to 10,000 Reports per Day

The following improvements would support higher production traffic:

1. Deploy the Next.js application on scalable infrastructure with automatic horizontal scaling.
2. Use Supabase connection pooling and appropriate database indexes.
3. Move rate limiting from in-memory storage to Redis or another shared service.
4. Add pagination and retention policies for report data.
5. Cache frequently accessed public report responses.
6. Generate Open Graph preview images through a dedicated image-generation route or background job.
7. Add monitoring for API latency, error rates, database usage, and AI spending.
8. Apply stricter abuse prevention and request quotas to public endpoints.

The current MVP demonstrates the core architecture. These scaling measures are proposed production improvements, not claims about infrastructure already implemented.