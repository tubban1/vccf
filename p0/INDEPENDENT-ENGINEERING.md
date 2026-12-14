# Independent development infrastructure
VCCF owns the measurement definitions, test assets, calibration and analysis; the SUT owns implementation. The research repository installs its own locked dependencies. No product repository import or shared deployment is permitted. Product evidence is transferred via a versioned portable record, not a common codebase.

## Oracle foundation
render_oracles.mjs observes DOM/SVG effective text size, ancestor clipping, horizontal overflow, declared containment and declared value-to-geometry mappings. The spec declares expected selectors, text roles/thresholds and scale; missing observations are BLOCKED. It does not infer semantics from pixels or measure opaque Canvas/WebGL glyphs. Continuous motion requires time sampling and explicit independent expectations. Calibrate with real rendered HTML/CSS fault injection, not mutation of previously computed results. Public calibration is not an item bank or a formal capability estimate.

## Clean provider channel
provider_channel.mjs calls official Anthropic Messages or OpenAI Chat Completions with only explicit frozen prompts and optional PNG evidence. No ambient agent context, tool access or retries. The caller supplies exact provider model ID, per-call output cap, input byte cap, call count and optional dated pricing. Returned ID must match; token usage is required, estimated costs are separate from billed costs. This module has mock transport tests only until a configured authorized API key and explicit live opt-in are provided. Do not reuse desktop host context or assume subscription access equals API access.

The next stage is a standalone model orchestration harness that owns the MCP allowlist, budgets across all arms, re-render verification after every repair, and complete run bundles. The existing desktop slice is a historical exploratory record; do not relabel it P-0.
