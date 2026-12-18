Pricing Sources
Last verified: 2026-12-18
Currency: USD
Pricing unit: USD per 1 million tokens (MTok)
Pricing scope: Standard service tier unless stated otherwise
Source policy: Official provider documentation only.
1. Methodology and scope
Toknix estimates monthly token charges from request volume, average input tokens, average output tokens, and the applicable model rates. The catalog is maintained in src/lib/pricing.ts.

Prices are per million tokens. The calculator supports standard input/output rates, cached-input read/hit rates, batch rates, long-context thresholds, and scheduled price changes where represented in the catalog.

This is an estimate, not an invoice prediction. Unless explicitly modeled, it excludes taxes, regional/data-residency premiums, priority or fast service tiers, cache creation/write charges, cache storage, tool/search charges, image/audio/video billing, infrastructure, and contract-specific discounts.
2. Official provider sources
Provider	Official source
OpenAI	https://developers.openai.com/api/docs/pricing
Anthropic pricing	https://platform.claude.com/docs/en/about-claude/pricing
Anthropic Haiku 5.5 model details	https://platform.claude.com/docs/en/models/haiku-5-5/overview
Google Gemini	https://ai.google.dev/gemini-api/docs/pricing
Mistral	https://docs.mistral.ai/inference/pricing
DeepSeek	https://api-docs.deepseek.com/quick_start/pricing/
Groq supported models	https://console.groq.com/docs/models
Groq GPT-OSS 120B	https://console.groq.com/docs/model/openai/gpt-oss-120b
Groq GPT-OSS 20B	https://console.groq.com/docs/model/openai/gpt-oss-20b
Groq prompt caching	https://console.groq.com/docs/prompt-caching
3. Model price catalog
All values are USD per MTok. Prices are text-token rates and Standard service tier unless stated otherwise.
OpenAI
API model ID	Display name	Input	Output	Cached input	Batch input	Batch output
gpt-6.3-astra	GPT-6.3 Astra	$8.00	$40.00	$0.40	$4.00	$20.00
gpt-6.2-sol	GPT-6.2 Sol	$2.00	$10.00	$0.10	$1.00	$5.00
gpt-6.1-terra	GPT-6.1 Terra	$1.00	$5.00	$0.05	$0.50	$2.50
gpt-6-luna	GPT-6 Luna	$0.10	$0.50	$0.01	$0.05	$0.25
Long-context rates apply above 272,000 input tokens:
API model ID	Long input	Long output	Long cached input	Long batch input	Long batch output
gpt-6.3-astra	$16.00	$60.00	$0.80	$8.00	$30.00
gpt-6.2-sol	$4.00	$15.00	$0.20	$2.00	$7.50
gpt-6.1-terra	$2.00	$7.50	$0.10	$1.00	$3.75
gpt-6-luna	$0.20	$0.75	$0.02	$0.10	$0.375
The catalog uses Standard and Batch rates, not Fast or Ultrafast tiers. OpenAI cache writes have separate 30-minute and 12-hour prices and are not included in Toknix's current cost-engine calculation.

Source: OpenAI API pricing.
Anthropic
API model ID	Display name	Input	Output	Cached input read	Batch input	Batch output
claude-opus-5-5	Claude Opus 5.5	$4.00	$20.00	$0.20	$2.00	$10.00
claude-sonnet-5-5	Claude Sonnet 5.5	$2.00	$10.00	$0.10	$1.00	$5.00
claude-haiku-5-5	Claude Haiku 5.5	$0.10	$0.50	$0.01	$0.05	$0.25
Claude Haiku 5.5 prompt-length rates:
Prompt length	Input	Output	Cached input read	Batch input	Batch output
Up to and including 100,000 tokens	$0.10	$0.50	$0.01	$0.05	$0.25
Above 100,000 tokens	$0.50	$2.50	$0.05	$0.25	$1.25
The higher Haiku rate applies to the entire request when prompt length exceeds 100,000 tokens, including cache reads and cache writes. Anthropic's Batch API is 50% of standard input/output rates. Cache writes have separate 5-minute and 1-hour prices; these costs are not modeled.

Sources: Anthropic pricing and Claude Haiku 5.5 model details.
Google Gemini
API model ID	Display name	Input	Output	Cached input	Batch input	Batch output
gemini-3.1-pro-preview	Gemini 3.1 Pro Preview	$2.00	$12.00	$0.20	$1.00	$6.00
gemini-3.8-flash	Gemini 3.8 Flash	$0.75	$3.75	$0.075	$0.375	$1.875
Gemini 3.1 Pro Preview long-context pricing:
Prompt length	Input	Output	Cached input	Batch input	Batch output
Up to and including 200,000 tokens	$2.00	$12.00	$0.20	$1.00	$6.00
Above 200,000 tokens	$4.00	$18.00	$0.40	$2.00	$9.00
Gemini 3.8 Flash scheduled pricing:
Effective period	Input	Output	Cached input	Batch input	Batch output
Through 2026-12-31	$0.75	$3.75	$0.075	$0.375	$1.875
From 2027-01-01	$1.50	$7.50	$0.15	$0.75	$3.75
Gemini context-cache storage is charged separately per token-hour. Toknix's current model does not include storage charges.

Source: Google Gemini API pricing.
Mistral
Model	Input	Output	Cached input
Mistral Large 4	$0.70	$2.10	$0.07
Mistral Small 4	$0.15	$0.60	Not listed
Ministral 3 3B	$0.10	$0.10	Not listed
The current official USD pricing table does not list cached-input prices for Mistral Small 4 or Ministral 3 3B. Toknix leaves those fields undefined instead of assuming a discount. No batch discount is configured for these entries.

Source: Mistral API pricing.
DeepSeek
API model ID	Display name	Peak input cache miss	Peak input cache hit	Peak output
deepseek-v4-pro	DeepSeek V4 Pro	$1.32	$0.044	$3.96
deepseek-flash	DeepSeek V4.1 Flash	$0.30	$0.006	$1.20
The API model ID deepseek-flash is currently served by DeepSeek-V4.1-Flash-1214. Off-peak input cache-miss and output rates are 50% lower than peak rates; off-peak cache-hit rates are also 50% lower. Peak periods are 01:00–04:00 UTC and 06:00–10:00 UTC, Monday to Friday, excluding Chinese public holidays. All other periods are off-peak.

Toknix currently uses peak rates as a conservative estimate and does not calculate a time-weighted average.

Source: DeepSeek Models & Pricing.
Groq hosted open-weight models
API model ID	Display name	Input	Output	Cached input
openai/gpt-oss-120b	GPT-OSS 120B	$0.33	$0.71	$0.17
openai/gpt-oss-20b	GPT-OSS 20B	$0.17	$0.36	$0.09
Groq prompt caching is automatic for supported models, has no additional fee, and applies the cached-input rate only on successful cache hits. Cache hits are not guaranteed.

Groq lists Llama 3.1 8B Instant and Llama 3.3 70B Versatile as supported models, but its current supported-model catalog lists their prices as Contact Sales. They are excluded from Toknix's numeric price catalog until a public per-token price can be verified. Do not assign them an invented price.

Sources: Groq model pages, supported-model catalog, and prompt-caching documentation.
4. Calculator behavior and assumptions
Long-context thresholds
The cost engine selects long-context rates when input tokens are strictly greater than the configured threshold. Exactly 100,000 tokens for Claude Haiku 5.5 and exactly 200,000 tokens for Gemini 3.1 Pro Preview use standard rates. OpenAI's configured long rates apply above 272,000 input tokens.
Prompt caching
cachedInputPrice represents cached input reads/hits, not cache creation. Toknix estimates the share of repeated-prefix input tokens expected to receive a cache hit.

Not currently modeled:
- Cache creation/write prices.
- Cache storage charges per token-hour.
- Cache expiry and refresh behavior.
- Provider-specific minimum cacheable prefix lengths.
- Probability of a cache hit.
Caching savings are scenario estimates, not guaranteed savings.
Batch processing
Batch rates are used only for models with published batch prices represented in the catalog. The calculator separates batch requests from synchronous requests. It must not apply synchronous cache-hit savings to requests already counted as batch requests unless the provider's pricing and implementation explicitly support that combination.
DeepSeek peak/off-peak
The catalog uses peak rates for both DeepSeek models. It does not calculate an hourly weighted average. Actual spend may be lower for workloads with off-peak usage.
Meterline committed capacity
The calculator's 20% Meterline discount is an assignment scenario assumption, not a verified public tariff or quote. Actual eligibility depends on commercial terms, commitment size, utilization, and contract details.
Model quality tiers
The tier field is Toknix's own recommendation classification. It is not a provider-published quality ranking or proof of equivalent performance. Users should validate alternatives against their own evaluation sets, prompts, latency needs, and failure costs.
5. Verification limitations
- Prices were checked against official provider documentation on 2026-12-18.
- Provider prices and model availability can change.
- Preview model identifiers may be retired or changed.
- Some providers publish dynamic, regional, service-tier, or time-dependent pricing.
- This catalog covers text-token estimates and selected discounts, not every modality or billing feature.
- A missing price means Toknix does not apply that discount; it does not mean the provider never offers it under a different plan or contract.
- Check the provider's current pricing page before making purchasing decisions.
6. Follow-up work
1. Add cache-write and cache-storage cost modeling.
2. Add a DeepSeek peak/off-peak traffic mix input.
3. Add regional and service-tier pricing where relevant.
4. Add automated price-change checks and per-model verification timestamps in the UI.
5. Revisit hosted Llama pricing when a public per-token rate is available.
6. Add provider-specific batch/cache stacking rules rather than assuming all discount combinations are interchangeable.