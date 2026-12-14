# P-0 feasibility pilot — proposed, not registered
## P-0 可行性先导实验

This public development package is deliberately separate from P-1. It tests whether the experiment machinery is usable, not whether VCCF or any product is superior. Public example prompts are contaminated for held-out inference by definition.

Design: two pinned models × three pipelines × six end-to-end briefs × two runs = 72 planned artifacts. Six atomic probe families are listed in plan.json; each requires independently authored item specifications, positive/negative/clean controls and calibrated oracles before formal execution. The generic pipeline must be independently implemented; it must not import product code. Match budgets within model and log actual usage; native single-shot is a descriptive baseline unless matched. Use the same brief, rendering environment, asset permissions and task-specific output contract. Randomize run order and anonymize artifacts before independent review. Three independent raters is a provisional operational target, not a power calculation.

## Feasibility exits (proposed)
- All planned configurations runnable or explicitly BLOCKED/N_A, with reason; no replacement after seeing results.
- Evidence bundle hashes verify; provenance and actual budget availability are reported, not imputed.
- Each artifact has a render and applicable interaction/timeline evidence; record missing evidence and any rendering error.
- Oracles distinguish injected failures from clean controls; expert ratings are independently recorded and calibrated on development items.
- Report run success, missingness, time, cost, rater agreement and ambiguity. Do not report product superiority or generalizable capability estimates.
- Methods/design reviewers approve P-1 modifications before formal data collection.

## Human review / registration gate
Use REVIEW-AND-REGISTRATION.md; status is BLOCKED until independent human reviewers, evaluation lead and custodian accept roles, approve protocol and sign a time-stamped registration. No sealed holdout content is stored here.

中文：先验证实验链路、证据、预算和评审可行性，再开展正式 M1/M2；固定样例冒烟测试与模型生成样本必须分开，任何未测项不能记为通过。
