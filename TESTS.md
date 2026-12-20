# Toknix — Test Documentation

## 1. Test Environment

- Framework: Vitest 5.1.2
- Language: TypeScript
- Runtime: Node.js
- Test command: `npm run test`
- Type checking: `npx tsc --noEmit`

## 2. Automated Cost Engine Tests

**Test file:** `src/lib/cost-engine.test.ts`

**Latest result: 32 tests passed, 0 failed.**

### Core cost calculations
1. Calculates current model spending correctly.
2. Does not recommend cheaper models for frontier-only workloads.
3. Selects recommendations based on actual workload token volumes.
4. Ensures individual savings components add up to total savings.
5. Aggregates multiple workloads correctly.
6. Throws an error for an unknown model.

### Prompt caching and batch processing
7. Calculates prompt caching savings.
8. Calculates batch processing savings.
9. Does not apply caching savings to batch requests.
10. Applies Meterline discounts only when selected.

### Pricing and long-context calculations
11. Uses standard Gemini 3.1 Pro pricing at exactly 200,000 input tokens.
12. Uses higher Gemini 3.1 Pro pricing above 200,000 input tokens.
13. Uses Gemini 3.8 Flash promotional pricing before January 1, 2027.
14. Uses updated Gemini 3.8 Flash pricing from January 1, 2027.
15. Uses standard GPT-6.3 Astra pricing at exactly 272,000 input tokens.
16. Uses higher GPT-6.3 Astra pricing above 272,000 input tokens.
17. Uses higher cached-input pricing for long-context GPT-6.3 Astra requests.
18. Uses higher batch pricing for long-context GPT-6.3 Astra requests.
19. Uses standard Claude Haiku pricing at exactly 100,000 input tokens.
20. Uses higher Claude Haiku pricing above 100,000 input tokens.
21. Uses higher cached-input pricing for long-context Claude Haiku requests.
22. Uses higher batch pricing for long-context Claude Haiku requests.
23. Preserves Gemini long-context pricing after adding Claude Haiku pricing.

### Model recommendation eligibility
24. Returns no alternatives for frontier-quality workloads.
25. Returns no more than three cheaper alternatives.
26. Sorts alternatives from lowest monthly cost to highest.
27. Does not recommend small models for chat workloads.
28. Does not recommend small models for summarisation workloads.
29. Does not recommend small models for code workloads.
30. Does not recommend small models for RAG workloads.
31. Does not recommend small models for agentic workloads.
32. Allows small models for classification workloads.

## 3. Manual API and Integration Verification

The following behaviours have been manually exercised during development:

| Component | Verification |
|---|---|
| Gemini workload extraction | Successfully generated structured workloads |
| Gemini output normalization | Handles array and object response formats |
| Zod output validation | Rejects invalid generated workload structures |
| Manual workload entry | Workloads can be entered without AI |
| Workload persistence | Workloads remain after page refresh |
| Lead capture | Lead successfully stored in Supabase |
| Transactional email | Resend email delivery verified |
| Report generation | Public report URL generated |
| Report privacy | Email and company details excluded from public report |
| Daily AI budget | Supabase reservation function implemented |
| Request rate limiting | Rate-limit responses verified during development |

## 4. TypeScript Verification

Command:

`npx tsc --noEmit`

Latest result: Passed with no TypeScript errors.

## 5. Test Execution

Command:

`npm run test`

Latest recorded result:

- Test files: 1 passed
- Tests: 32 passed
- Failed tests: 0

## 6. Known Testing Limitations

- Provider pricing is not automatically synchronized with provider billing systems.
- Cost calculations are estimates based on configured prices and assumptions.
- AI-generated workload values require user review.
- Cache-hit rates are estimates, not guaranteed outcomes.
- API rate limiting currently uses application-level controls.
- The daily AI budget uses fixed per-request reservations rather than actual billed-token reconciliation.
- Production load testing and multi-user concurrency testing remain future work.