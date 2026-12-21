# METRICS.md

## 1. North Star Metric

**Monthly Verified Optimization Value**

The estimated monthly cost savings identified by Toknix across completed workload analyses, excluding reports where no meaningful savings are found.

This metric connects product usage to the main value Toknix promises: helping teams understand and potentially reduce their LLM API spending.

It is an estimated opportunity, not verified realized savings. Actual savings depend on whether users implement recommendations and validate them in production.

## 2. Supporting Metrics

### A. Activation Rate
Percentage of visitors who complete their first workload analysis.

**Why it matters:** Measures whether users understand the product and can reach its main value.

### B. Analysis Completion Rate
Percentage of users who start entering workloads and successfully reach the results page.

**Why it matters:** Identifies friction in workload entry, AI-assisted extraction, validation, and calculation.

### C. Recommendation Engagement Rate
Percentage of completed analyses where users inspect a model alternative, optimization explanation, or shared report.

**Why it matters:** Indicates whether users find the recommendations useful rather than simply viewing a savings number.

### D. Lead Conversion Rate
Percentage of completed analyses that result in a submitted lead form.

**Why it matters:** Measures whether users with meaningful optimization opportunities are interested in further engagement.

## 3. Instrumentation Plan

The following events should be tracked:

| Event | Trigger | Important Properties |
|---|---|---|
| `analysis_started` | User opens or begins an analysis | Entry method |
| `workload_added` | User adds a workload | Provider, task type |
| `ai_extraction_completed` | AI extraction succeeds | Workload count, duration |
| `ai_extraction_failed` | AI extraction fails | Error category |
| `analysis_completed` | Cost calculation finishes | Workload count, estimated savings |
| `recommendation_viewed` | User opens recommendation details | Recommendation type |
| `report_created` | Public report is generated | Report ID |
| `lead_submitted` | Lead form succeeds | Spend band, role |

Avoid collecting raw workload descriptions, email addresses, or other personally identifiable information in general analytics events.

## 4. Early Success Targets

Initial targets for the first 30 days after launch:

- 100 unique visitors.
- 30 completed workload analyses.
- At least 50% analysis completion rate among users who start entering workloads.
- At least 20% recommendation engagement.
- 5 qualified lead submissions.
- No unresolved critical security or data privacy issues.

These are initial targets, not historical performance figures.

## 5. Pivot Criteria

If fewer than 20% of users who start an analysis complete it after 100 starts, investigate onboarding and workload-entry friction.

If users complete analyses but rarely inspect recommendations, improve recommendation explanations and demonstrate why each optimization is appropriate.

If users frequently receive negligible or zero savings, investigate whether the target audience has sufficient LLM spending to benefit from the product.

If lead conversion remains low despite meaningful estimated savings, conduct customer interviews to understand whether the issue is trust, pricing, timing, or the Meterline offering.

## 6. Measurement Principles

Toknix should prioritize meaningful user outcomes over vanity metrics.

Page views and registrations are useful for understanding reach, but they do not prove that users receive value.

Estimated savings must always be distinguished from realized savings. Future analytics should track whether users implement recommendations and compare actual API spending before and after optimization, where reliable data is available.