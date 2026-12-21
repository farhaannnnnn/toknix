# BUILD LOG

## Day 1 — 2026-12-16
**Hours worked:** 4
**Shipped today:**
- Initialized the Toknix Next.js application using TypeScript and Tailwind CSS.
- Built the landing-page hero and completed the main landing page.
- Rebranded the project from TokenWise to Toknix.
- Established the product identity and messaging, including the tagline “Every Token. Better Spent.”

**Learned:** Set up the Next.js App Router project structure and built the initial responsive product interface using React, TypeScript, and Tailwind CSS.

**Stuck on:** Turning the initial product concept into a clear landing page and deciding how to structure the project for the analyzer functionality.

**Tomorrow:** Start building the workload analyzer and the cost-calculation functionality.

## Day 2 — 2026-12-17
**Hours worked:** 5
**Shipped today:**
- Built the workload analyzer interface.
- Added support for multiple workloads, including adding and deleting workload entries.
- Added provider and model selection, request volume, input and output token estimates, task type, quality requirement, prompt caching, and batch-processing inputs.
- Implemented browser localStorage persistence so workload configurations remain available after a page reload.
- Tested workload creation, deletion, provider selection, and persistence.
- Began developing and refining the workload cost-calculation logic.

**Learned:** Learned how to persist structured form state in the browser and how request volume and token usage affect estimated model costs.

**Stuck on:** Making sure recommendations and optimization calculations account for the selected workload configuration without applying savings incorrectly.

**Tomorrow:** Refine the cost engine, add automated tests, and improve the model recommendation logic.

## Day 3 — 2026-12-18
**Hours worked:** 5
**Shipped today:**
- Refined workload cost-optimization calculations.
- Added tests for dynamic pricing, including Gemini pricing thresholds and scheduled price changes.
- Implemented task-specific model eligibility rules so small models are not automatically recommended for chat, summarisation, code generation, RAG, and agentic workloads.
- Added classification-specific eligibility for small models, with the rules covered by automated tests.
- Expanded the cost-engine test suite to 32 passing tests.
- Added up to three cheaper eligible model alternatives to each workload result.
- Improved analyzer form accessibility by associating labels with their input controls.
- Added clearer wording explaining that optimization savings components can interact.
- Created MODEL_TIERS.md to document quality tiers, task-specific eligibility, evidence requirements, and limitations.
- Verified provider pricing against official documentation and updated PRICING_SOURCES.md.
- Added OpenAI long-context pricing support and regression tests.
- Fixed landing-page navigation, including the navbar, hero CTA, and final CTA.
- Added the About section and working navigation anchor.
- Verified linting, all 32 tests, TypeScript, and the production build.
- Committed and pushed changes to GitHub.

**Learned:** Model recommendations require task-specific quality eligibility, not price alone. Pricing must account for provider-specific thresholds and scheduled changes. Navigation and production-build checks are important parts of validating the complete application.

**Stuck on:** Benchmark evidence for model quality across every task category still needs further research. Lead capture, database integration, and backend security are still pending.

**Tomorrow:** Implement lead capture, database integration, input validation, and rate limiting.
## Day 4 — 2026-12-19

**Hours worked:** [6]

**Shipped today:**

-Integrated Supabase for persistent lead and report storage.

-Implemented lead capture with server-side validation.

-Integrated Resend for transactional email notifications.

-Added API endpoints for creating and retrieving public reports.

-Implemented a public report page using unique report IDs.

-Added privacy separation so lead contact information is not exposed in public reports.

-Added rate limiting and request-size validation.

**Learned:**

-How to connect a Next.js application to Supabase securely.

-Why server-side validation and database permissions matter.

-How public report sharing requires careful separation of private and public data.

**Stuck on:**

-Resolved a database permission issue when inserting reports.

-Worked through dynamic rendering requirements for public report pages.

**Tomorrow:**

-Complete documentation and improve project readiness.

-Review security, testing, and deployment requirements.

## Day 5 — 2026-12-20

**Hours worked:** 3

**Shipped today:**

- Created README.md with project overview, setup instructions, and technical documentation.
- Created GTM.md outlining the target audience, go-to-market strategy, and user acquisition plan.
- Created UNIT_ECONOMICS.md documenting revenue assumptions, costs, customer acquisition, and business viability.
- Created MODEL_TIERS.md explaining model selection based on workload types and quality requirements.
- Created PROMPTS.md documenting the AI workload extraction prompt, schema, validation, and fallback behavior.
- Drafted RETRO.md documenting technical decisions, challenges, and project learnings.

**Learned:**

- How proper documentation makes a project easier for other developers to understand and run.
- Why model selection should consider workload requirements and quality rather than pricing alone.
- How to distinguish business assumptions from validated financial results.
- Why structured output validation and fallback mechanisms are important when integrating AI.

**Stuck on:**

- Balancing the remaining documentation requirements with final implementation and testing.
- Ensuring the documentation accurately reflected the implemented application.

**Tomorrow:**

- Complete the remaining documentation.
- Configure automated CI checks.
- Run final tests and prepare the submission.

---

## Day 6 — 2026-12-21

**Hours worked:** 3

**Shipped today:**

- Created LANDING_COPY.md with product messaging, FAQs, and call-to-action content.
- Created METRICS.md defining the North Star metric, supporting metrics, instrumentation, and success targets.
- Prepared CUSTOMER_CONVERSATIONS.md with clearly labelled illustrative examples.
- Added a GitHub Actions CI workflow for automated linting, TypeScript checks, and tests.
- Updated BUILD_LOG.md to document project progress across the assignment period.

**Learned:**

- How CI workflows automate code quality checks whenever changes are pushed.
- Why product success should be measured through meaningful user outcomes rather than page views alone.
- How customer insights can influence product priorities and recommendation design.
- Why pricing assumptions, estimated savings, and data privacy limitations must be communicated transparently.

**Stuck on:**

- Organizing the remaining submission requirements and ensuring all deliverables accurately reflected the final implementation.
- Preparing the final documentation and checking project completeness.

**Tomorrow:**

- No further assignment work scheduled. Final submission prepared.