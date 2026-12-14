# VCCF M0 — Governance: independent review, hidden test sets, reproducibility, conflicts of interest
## 治理规范：独立评审、隐藏测试集、实验复现与利益冲突

**Version:** m0.1 · **Date:** 2026-12-14 · **Status:** Proposed normative text for the Assessment layer (VCCF-M0-research-specification.md §5). Extends v0.2 §11–§12; does not replace them.
**Language:** English canonical; Chinese summaries per section.

Keywords MUST / SHOULD / MAY per RFC 2119.

---

## 1. Roles and separation

| Role | Duties | Must not |
|---|---|---|
| Spec editor | Framework text and registry | Approve own change proposals alone |
| Methods reviewer | Review study designs, analyses, claims | Review work they co-authored |
| Domain reviewer | Review constructs, anchors, items for design validity | Rate artifacts of a SUT they are affiliated with |
| Benchmark custodian | Author/commission, seal, store, rotate hidden sets; log access | Hold any development role for an evaluated SUT; disclose holdout content |
| Evaluation lead | Run studies, rater recruitment, adjudication, analysis | Hold a development role for a SUT whose results they report |
| Rater / annotator | Provide judgements | Know SUT identity; discuss formal items before lock |
| Implementer | Build adapters and submit SUTs | Change thresholds, items or claim rules; access holdout |
| AI assistant | Drafting, consistency checks, code under review, screening | Any role in the human-required list (M0 spec §7) |

**Minimum staffing rule.** Until at least one custodian and one evaluation lead without SUT roles are appointed, every report MUST carry on its first page: *"Evaluated by the developing party. Not independent."* One person MAY hold several roles only where the table above does not forbid it, and the combination MUST be disclosed.

中文摘要：定义规范编辑、方法审稿、领域审稿、基准托管人、评估负责人、评审/标注员、实现方、AI 助手八类角色及禁止事项。独立托管人和评估负责人到位前，所有报告首页须声明“由开发方评估，非独立”。

---

## 2. Independent review

### 2.1 Review types and when they are required

| Trigger | Review | Reviewers |
|---|---|---|
| Framework change (constructs, registry, tiers) | Methods + domain | ≥ 2, at least one external to the project |
| New or changed Assessment protocol | Methods (+ statistics for analysis plans) | ≥ 1 methods, ≥ 1 statistics for confirmatory studies |
| Pre-registration of any study | Methods + statistics | ≥ 2 |
| Benchmark version release | Domain review of item validity; custodian check of splits | ≥ 2 domain annotators + custodian |
| Results report | Methods review of analysis and claims | ≥ 1 without SUT role |
| AI-produced review or specification (such as this M0 package) | Human methods + domain review before adoption | ≥ 2 humans |

### 2.2 Review procedure [R]

1. Written review against a checklist (constructs, confounds, measurement, statistics, claims, independence).
2. Findings classified P0/P1/P2 with evidence and acceptance criteria (format of the v0.1 review).
3. Authors respond point by point; unresolved disagreements recorded as dissent and published with the document.
4. Review records (reviewer names or stable pseudonyms, COI statements, findings, responses) are archived in `research/reviews/`.
5. A document may be labelled "reviewed" only for the version reviewed; any substantive change resets the label.

### 2.3 Reviewer qualifications
Methods reviewers: demonstrated experience in experimental design or psychometrics. Domain reviewers: professional practice in information design, visualization, illustration, motion or interaction design relevant to the item. Qualifications and selection criteria are documented in advance.

中文摘要：规定框架变更、评估协议变更、预注册、基准发布、结果报告和 AI 产出文件各自所需的评审类型与人数；评审须按清单书面进行，问题分 P0/P1/P2，作者逐条答复，未解决分歧作为异议公开存档；“已评审”标签只适用于被评审的版本。

---

## 3. Hidden test-set (holdout) governance

### 3.1 Lifecycle

| Stage | Requirement |
|---|---|
| Authoring | Commissioned by the custodian from authors without SUT roles; authors sign confidentiality and COI statements; items reviewed by two domain annotators |
| Sealing | Each item and oracle serialized canonically; SHA-256 per item and a Merkle root per set published in `benchmarks/holdout-commitments/` with date |
| Storage | Encrypted at rest; access limited to custodian and named evaluation lead; every access logged (who, when, which items, purpose) |
| Execution | Items delivered to SUTs only through the runner at execution time; no item text in logs visible to implementers; outputs retained by the evaluation lead |
| Temporal holdout | ≥ 30% of items (*provisional*) authored after the knowledge cutoff of every evaluated host model; authoring dates recorded |
| Contamination monitoring | Canary string per set; verbatim-completion probes on each host model before use; detection triggers incident procedure |
| Rotation | Each benchmark MINOR version rotates ≥ 50% (*provisional*) of holdout items; retired items move to `test` (public prompts) after the next release |
| Release | Retired items published with their original hash so anyone can verify they were fixed before results |

### 3.2 Incident procedure
On suspected leakage (item text found online, abnormal verbatim completion, access-log anomaly): freeze use of the affected items; notify all submitters; re-run affected results without those items; publish an incident note with scope and impact. Results computed on compromised items are marked and not used for claims.

### 3.3 Submitter obligations
Submitters declare (a) any training or tuning on VCCF dev/test items; (b) internal sampling (best-of-n) and retries; (c) prompts or data derived from VCCF documents. Undeclared tuning on test or holdout items invalidates the submission for that benchmark version.

中文摘要：隐藏测试集由无开发角色的作者受托编写，逐题哈希并发布 Merkle 根，加密存储并记录每次访问；至少 30%（暂定）为晚于所有被测模型知识截止日期的“时间保留集”；设金丝雀串与逐字补全污染探针；每个基准小版本轮换至少 50%（暂定），退役题目公开并可用原哈希核验。疑似泄漏时冻结题目、通知、重算并公开事件说明。提交方须申报调优、内部择优与重试情况。

---

## 4. Reproducibility

### 4.1 Reproducibility levels

| Level | Meaning | Required for |
|---|---|---|
| R-A Re-analysis | Same data + published code reproduce all reported numbers | Every report |
| R-E Re-execution | Same pinned environment + same SUT versions reproduce oracle results within declared tolerance | Every benchmark result |
| R-I Independent replication | A different team, new runs (and ideally new items from the same generator) reproduces the direction and approximate size of primary effects | Any claim described as "established" |

### 4.2 Run record (minimum) [R]
`spec_version`, `assessment_version`, `benchmark_version`, `oracle_version`s; item hash; container image digest; browser and font versions; viewport, DPR, device class; host model identifiers, provider, version or snapshot, request parameters (temperature, max tokens, seed where supported), request IDs; tool permissions; budget caps and actual consumption; all intermediate retries; artifact bundle hash; render captures; interaction traces; oracle outputs; timestamps.

### 4.3 Nondeterminism
Hosted models may be nondeterministic even with fixed parameters and may change behind a version name. Reports MUST state the observed run-to-run variance (from repeated runs) and the date window of collection. Results across windows are compared only after a re-execution check on a fixed subset.

### 4.4 Retention and access
Raw outputs, ratings and analysis code are retained for ≥ 5 years (*provisional*). Public release follows rights, privacy and holdout constraints; when artifacts cannot be released, hashes and aggregated data are.

中文摘要：复现分三级：重分析（同数据同代码）、重执行（同环境同版本，oracle 结果在容差内一致）、独立复制（不同团队重新运行；凡称“已确立”的结论必须达到）。规定运行记录最少字段；托管模型可能有不确定性和静默变更，须报告重复运行方差与采集时间窗。原始数据至少保留 5 年（暂定）。

---

## 5. Conflict-of-interest (COI) management

### 5.1 Declaration
Everyone in §1 roles files a COI declaration before participating, updated annually and on change: employment, contracts, equity, funding, authorship or development of any evaluated SUT, competing products, personal relationships with submitters, and **use of AI systems from vendors whose models are evaluated** (for drafting, analysis or review).

### 5.2 Handling
| COI | Action |
|---|---|
| Develops or is paid by an evaluated SUT's owner | Recusal from custodian, evaluation lead, rater and reviewer roles for that SUT's results |
| Developed a competing SUT | Same recusal for comparisons including both |
| Authored the item or protocol under review | Cannot be sole reviewer |
| Uses an AI model from an evaluated vendor to analyse or review | Disclose; the AI's outputs cannot serve as human-required judgements (M0 spec §7) |

### 5.3 Disclosure in outputs
Every report and specification includes: funding sources; COI statements of authors and evaluators; independence statement (§1); AI-assistance statement naming the systems used and for what.

**Disclosure for this M0 package:** drafted by Claude (an Anthropic model) at the request of the project owner, who is also the developer of the first reference implementation candidate. Claude-family models may be evaluated as host models in VCCF studies; this is a potential self-preference conflict, which is why the package defers all human-required conclusions (M0 spec §7) to human review.

中文摘要：所有角色参与前须申报利益冲突（含使用被测厂商的 AI 系统）；为被测系统开发或受其资助者回避托管、评估、评审与审稿；作者不能单独评审自己的题目或协议；所有报告须包含资金来源、利益冲突、独立性与 AI 辅助声明。本 M0 文件包由 Claude 起草，委托方同时是首个参考实现的开发者；Claude 系列模型可能成为被测宿主模型，存在自我偏好风险，因此所有须由人类确定的结论都留给人类评审。

---

## 6. Claims policy

| Permitted | Not permitted |
|---|---|
| "On VCCF benchmark vX (report ID), configuration C passed N of M applicable cases (interval), evaluated by [independent / developing party]." | "VCCF certified", "VCCF compliant", "VCCF level N" (no certification scheme exists) |
| "In pre-registered study S, arm D-match exceeded arm C on endpoint E (effect, interval)." | Any claim based on provisional thresholds, dev items, or unreported runs |
| Reporting capability profiles with intervals | Aggregated "VCCF score" |

中文摘要：允许的声明须注明基准版本、报告编号、适用用例分母、区间和评估独立性；禁止“VCCF 认证/合规/等级”、基于暂定阈值或 dev 题目的声明，以及任何汇总的“VCCF 分数”。
