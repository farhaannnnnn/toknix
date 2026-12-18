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
