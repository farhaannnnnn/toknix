# Toknix Project Retrospective

## 1. The Hardest Bug I Hit, and How I Found It

One of the most challenging issues I encountered was getting the AI workload extraction flow to return data in the format expected by the application.

The Gemini API successfully generated workload information, but the application sometimes received the response as a JSON array instead of an object containing a `workloads` property. My initial implementation expected only the object format. As a result, Zod validation rejected an otherwise usable response, and the API returned a 422 error.

Initially, I suspected that the problem was with the prompt or the generated workload values. I inspected the development server logs and noticed the validation error specifically reported that an object was expected but an array had been received.

I corrected this by adding a normalization step before schema validation. If Gemini returns an array, the API wraps it inside an object with a `workloads` property. Both formats are then validated using the same Zod schema.

This solved the compatibility issue without weakening the validation rules.

I learned that successful AI generation does not automatically mean successful application integration. The output format must be predictable, validated, and handled defensively. I also learned to inspect actual API responses and error messages before changing prompts or rewriting working code.

## 2. A Decision I Reversed During the Week

One important architectural decision in Toknix was keeping AI extraction separate from financial calculations.

Initially, I considered how much of the workload analysis could be handled through an AI model. However, I recognized that asking an LLM to calculate costs and recommend optimizations would introduce unnecessary uncertainty into the most important part of the product.

I therefore separated the responsibilities. Gemini handles natural-language understanding and converts descriptions into structured workload records. The TypeScript cost engine handles pricing calculations, model comparisons, caching, batch processing, and estimated savings.

This approach makes the financial calculations deterministic and testable. It also means users can calculate costs without depending on an AI API call.

**[Replace this paragraph with the actual decision you reversed, if you changed a specific implementation during the week. Explain what your original approach was, what evidence changed your mind, and what you implemented instead.]**

The larger lesson was that using AI throughout a product does not necessarily make the product better. Choosing where not to use AI can be just as important as choosing where to use it.

## 3. How My Intake Prompt Evolved

The first version of the intake prompt focused mainly on identifying providers, models, and usage figures from plain-English descriptions.

Testing more complicated descriptions exposed several problems. A user could describe multiple workloads in one paragraph, specify percentages for caching and batch processing, and leave certain values unspecified. The extraction logic needed to handle these cases without silently treating assumptions as confirmed facts.

I improved the prompt by explicitly defining supported providers, task types, quality tiers, default values, and the maximum number of workloads.

One useful example was a description containing five different workloads across OpenAI, Anthropic, Gemini, DeepSeek, and Mistral. Each workload had different token volumes, quality requirements, and optimization opportunities. The parser needed to separate them into independent records.

I also added instructions to identify inferred fields and list assumptions. This allows the user to review extracted values before proceeding to cost calculation.

Another issue occurred when Gemini returned an array instead of the expected object. I addressed this through output normalization and Zod validation rather than relying entirely on the prompt to guarantee the response structure.

The final approach combines explicit prompt instructions, structured JSON output, schema validation, and manual editing. The remaining limitation is that inferred defaults still require user verification.

## 4. How I Used AI Coding Tools

I used ChatGPT and Codex-assisted development during the project to understand implementation approaches, troubleshoot errors, generate initial code structures, and improve documentation.

I found these tools particularly useful when working with unfamiliar integrations such as Supabase, Gemini API configuration, Resend, and Next.js API routes.

However, I did not treat generated code as automatically correct. I inspected the implementation, ran TypeScript checks, linting, tests, and production builds, and manually tested important user flows.

One example was the Gemini extraction issue. An initial implementation assumed the model would always return an object containing a workloads array. Actual responses sometimes arrived as arrays. I identified the mismatch through server logs and corrected the normalization logic.

I also used automated tests to verify cost-engine behavior, especially around caching, batch processing, model alternatives, and avoiding double-counting savings.

AI tools helped accelerate development, but decisions about architecture, financial calculation logic, database access, and final verification still required careful review.

**[Confirm the exact tools you used and replace or expand this answer with one specific example of an AI-generated suggestion that you personally rejected or corrected.]**

## 5. Self-Rating

| Category | Rating | Reason |
|---|---:|---|
| Discipline | 8/10 | I worked across the six-day assignment and maintained a development log, although documentation and testing required additional time near the deadline. |
| Code Quality | 7/10 | I separated the cost engine, API routes, validation, and database access, but some production improvements remain. |
| Design Sense | 8/10 | I focused on a clean landing page, understandable workload forms, readable cost comparisons, and shareable reports. |
| Problem-Solving | 8/10 | I debugged integration issues, database permissions, AI response validation, and cost calculation behavior through testing and iteration. |
| Product Thinking | 8/10 | I considered the target customer, savings visibility, lead generation, public reports, and Meterline's commercial opportunity. |

I would rate myself strongest in problem-solving and product thinking because I tried to understand the purpose behind each feature rather than simply completing a checklist.

My biggest improvement area is production engineering. The MVP works through its main flows, but shared rate limiting, exact AI billing reconciliation, broader automated API tests, and production monitoring need further work.

Overall, the assignment helped me understand how engineering decisions, user experience, AI reliability, and business outcomes connect in a real product.