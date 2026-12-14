# VCCF — Visual Creative Capability Framework

Independent, research-driven, technology-neutral capability framework for explanatory visual artifacts (EVA). **Status: v0.2 proposal; MAJOR REVISION of v0.1 after AI-assisted methodological review.** Not adopted, peer-reviewed, or validated; no system holds VCCF certification or a validated capability level.

## Current proposal and evidence

- [VCCF v0.2 proposed specification](VCCF-v0.2-proposed.md) — canonical English, Chinese section summaries
- [Independent methodological review of v0.1](VCCF-v0.1-independent-review.md) — six P0, thirteen P1 and seven P2 findings
- [Machine-readable capability mapping](vccf-capability-mapping.yaml) — all 48 original IDs accounted for
- [Original v0.1 working draft](VCCF-v0.1-working-draft.md)
- [Original independent review protocol](VCCF-Claude-independent-review.md)
- [Repository separation and migration gates](VCCF-SEPARATION.md)

The v0.2 proposal distinguishes mechanisms, system capabilities, artifact attributes, outcomes, non-functional requirements and generalization axes. It proposes 38 capabilities in six domains, five integrative capabilities, and six falsifiable research hypotheses. These are candidate constructs and hypotheses, not empirical findings.

## Engineering calibration

The [public development calibration](p0/development-results/20261214-engineering-calibration.md) covers six synthetic oracle families and uses independently installed browser dependencies. This is not a validated capability score, formal experiment, or aesthetic assessment.

## Next research gates

1. Independent human methods and information-design review of P0 findings and the proposed capability taxonomy.
2. Pilot item banks and measurement protocol, with separated review roles and sealed holdout custody.
3. Estimate reliability, variance and minimum meaningful effects before selecting sample sizes; test cross-model attribution, mechanism ablation and predictive validity.

## Reference implementation

[Help Me Understand](https://github.com/tubban1/help-me-understand) is the first reference implementation candidate. Its code and deployed product are separate from VCCF. The existing MCP endpoint remains a product endpoint, not a research endpoint. VCCF must not be optimized to pass the product's own tests. All thresholds and tiers remain research hypotheses until validated. License selection remains pending.
