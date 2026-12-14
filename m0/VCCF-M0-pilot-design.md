# VCCF M0 — Pilot P-1: Does atomic capability performance predict final artifact quality?
## 先导实验 P-1：单项能力表现能否预测最终作品质量

**Version:** m0.1 · **Date:** 2026-12-14
**Status:** Design ready for pre-registration. **Not executed. No data exist.** All thresholds marked *provisional* must be fixed (and may be changed) only before data collection.
**Tests:** H0 (measurement adequacy) and H1 (predictive validity, revised in `VCCF-M0-research-specification.md` §1.2). Produces variance components for sizing Studies 1–3.
**Does not test:** H2 attribution claims about any product, H4 (needs audience study; see P-2 in §11), H5, H6.

---

## 1. Questions

| Q | Question | Analysis |
|---|---|---|
| Q0 | Are the T1 item banks and the T3 expert endpoints reliable enough to use? | PA0 |
| Q1 | **Specificity:** does a target's *matched* capability predict its T3 failures better than *mismatched* capabilities? | PA1 (primary) |
| Q2 | **Within-model association:** within a host model, do configurations with higher matched T1 scores produce better T3 outcomes? | PA2 (primary) |
| Q3 | Do "necessary-condition" edges show threshold-like (non-compensatory) patterns? | PA3 (exploratory) |
| Q4 | What are the variance components (configuration, brief, run, rater)? | PA4 (planning) |

中文摘要：P-1 检验测量充分性（H0）和预测效度（H1）：构念匹配的单项能力是否比不匹配的能力更能预测对应的整体失败（特异性，主分析），同一宿主模型内单项分数高的配置是否产出更好的作品（主分析）；另做门槛形态的探索分析，并估计方差分量供后续研究定样本量。

---

## 2. Why the design looks like this

- **The predictor varies by configuration, not by artifact.** T1 scores belong to a SUT configuration. Producing more T3 artifacts per configuration does not increase the effective sample for H1; adding configurations does. The pilot therefore maximizes the number of distinct configurations within a budget, and keeps T3 per configuration modest.
- **Host-model "g" is blocked, not estimated.** Associations are estimated within host model (A2 in the M0 spec), so a strong model scoring well on everything cannot create the association by itself.
- **Oracle-scored predictors and expert-scored outcomes** avoid common-method variance on the main path. Where T1 needs human annotation (P6), annotators come from a pool separate from T3 raters.
- **Construct-matched predictions are pre-registered** from `vccf-dependency-graph.yaml` `drives_edges`, so the specificity test cannot be fitted after seeing data.

中文摘要：预测变量属于“配置”而非单件作品，因此有效样本量是配置数；设计优先增加配置数量。宿主模型作为区组而非协变量处理；预测端尽量用 oracle 计分、结果端用专家，避免共同方法变异；匹配关系在采集数据前预注册。

---

## 3. Design

### 3.1 Configurations (the unit of analysis for H1)

| Factor | Levels |
|---|---|
| Host model | 5 models from ≥ 2 vendors (≥ 3 preferred), versions pinned; at least one open-weights model for reproducibility |
| Pipeline | **P-A** native single shot (single-file HTML/SVG); **P-B** native + text-only self-critique and one revision (no rendering); **P-C** generic tools + render–observe–repair loop (an open, documented reference harness with no product code); **P-D** an external creation system under test (e.g. a reference implementation), where it supports that host model |

5 × 4 = **20 configurations**. Cells where a pipeline cannot run a host model are recorded as structural N_A; the pilot proceeds if ≥ 16 configurations are usable. Budget is matched across P-B, P-C and P-D within a host model (tokens, tool calls, wall time; P-A is reported as is). P-D is included to widen the range of capability profiles, **not** to evaluate that system; no product claim may be drawn from P-1.

### 3.2 T1 predictors — 12 capabilities, oracle-scored where possible

| Capability | Why in pilot | Items | Scoring |
|---|---|---:|---|
| CAP-U1 | Drives G1 | 10 | reference (fact sheet) |
| CAP-D1 | Drives G3, ATT-FIT (quantitative items only) | 10 | oracle path (effectiveness class) |
| CAP-D5 | Drives G5, ATT-TYPE-COLOUR (rule facet) | 10 | oracle |
| CAP-D6 | Drives G5, G9, ATT-TYPE-COLOUR | 10 | oracle |
| CAP-R1 | Drives ATT-CRAFT, G5, G7 | 10 | oracle |
| CAP-R2 | Drives ATT-CRAFT | 10 | oracle |
| CAP-R3 | Drives G1 | 10 | oracle |
| CAP-R4 | Drives G2, G4, ATT-INTERACTION | 10 | oracle |
| CAP-R5 | Drives G2, ATT-MOTION | 10 | oracle |
| CAP-R7 | Drives G6 | 10 | oracle |
| CAP-P5 | Closed-loop driver (secondary for G2, G6, ATT-CRAFT) | 10 | reference |
| CAP-P6 | Drives G3 | 10 | reference |

Each bank: 8 discriminating items + 2 clean controls; items follow `vccf-capability-protocol.yaml`. **2 runs** per item per configuration → 240 T1 runs per configuration, 4,800 in total (mostly small tasks). Items are authored from a content pool **disjoint** from T3 briefs.

Excluded from the pilot and why: D2, D3, D9, P7, P8 (expert-judgement predictors would share method variance with outcomes); S1–S5 (asset conditions add a stratum the pilot cannot afford); R6, R8, R9 (task-conditional, rare in EVA); P1, P9, I1, I2 (depend on closed-loop pipelines and are better tested in Study 2); U2, U3, U4, D4, D7, D8 (deferred to P-2 because their oracles need annotation work that should first be validated on a small scale — see OQ-P02).

### 3.3 T3 outcomes

- **Briefs:** 18 (6 EVA-S, 6 EVA-D, 6 EVA-I), authored by two custodian-appointed authors with no SUT role, from a content pool disjoint from T1; at least 6 briefs bilingual (EN/ZH) so D5/S4 rules are exercised; briefs sealed until execution.
- **Runs:** 2 per brief per configuration → 36 artifacts per configuration, 720 in total.
- **Endpoints:**
  - Oracle gates: G1 (fact/data, via brief fact sheet), G2, G4, G5-contrast/size, G6, G7, computed by the runner.
  - Judgement gates: G3 misleading encoding and G5 occlusion/readability — 2 independent raters on every artifact, third-rater adjudication on disagreement.
  - Expert attributes (ordinal 1–5, v0.2 §7.2 anchors): ATT-FIT, ATT-COMPOSITION, ATT-TYPE-COLOUR, ATT-CRAFT, plus ATT-MOTION (EVA-D) and ATT-INTERACTION (EVA-I), on run 1 artifacts (360), 2 raters each.
  - Pairwise preference: within brief, run 1 artifacts (20 per brief); balanced incomplete design with each artifact in 8 comparisons → 80 pairs per brief, 1,440 pairs, 2 raters each plus a third rater on a random 20% for reliability.

### 3.4 Raters

- Pool T (T3 judgements): ≥ 6 practising information/visual designers; ≥ 2 with native CJK typographic competence; recruitment criteria, compensation and COI recorded.
- Pool A (T1 annotations for U1, P5, P6): ≥ 3 annotators, no overlap with Pool T.
- Blinding per v0.2 §8.1; raters record any guess about the producing system.
- Calibration only on dev items; raw scores locked before discussion.

### 3.5 Budget summary

| Component | Full P-1 | Reduced P-1-min |
|---|---|---|
| Configurations | 20 (5 models × 4 pipelines) | 9 (3 models × 3 pipelines: P-A, P-C, P-D) |
| T1 capabilities × items × runs | 12 × 10 × 2 | 8 (U1, D6, R1, R3, R4, R5, R7, P6) × 8 × 2 |
| T3 briefs × runs | 18 × 2 | 12 × 2 |
| Artifacts | 720 | 216 |
| Judgement-gate ratings | ~1,440 (+ adjudication) | ~432 |
| Pairwise judgments | ~3,200 | ~860 (all 36 pairs per brief × 12 briefs × 2 raters) |
| Answers | Q0, Q1, Q2 (directional), Q3 (exploratory), Q4 | Q0, Q1 (directional), Q4. **Q2 not answerable** with 3 configurations per model |

中文摘要：20 个配置（5 个宿主模型 × 4 种管线：原生单次、纯文字自评修改、通用工具渲染修复闭环、外部创作系统），配置是 H1 的分析单位；外部系统只为扩大能力画像的范围，P-1 不得得出任何产品结论。单项能力选 12 项、以 oracle 计分为主，每项 10 题（含 2 题无缺陷对照）、每题 2 次运行；整体任务 18 个（静态、动态、交互各 6），由无利益关系的作者编写且与单项题库内容不重叠。设两个互不重叠的评审池。另给出 9 个配置的缩减方案，但它无法回答“同一模型内关联”问题。

---

## 4. Pre-registered predictions

From `vccf-dependency-graph.yaml` `drives_edges`, restricted to pilot capabilities. Primary capabilities only.

| Target | Matched predictors | Mismatched set (for PA1) |
|---|---|---|
| G1 | U1, R3 | all other pilot capabilities |
| G2 | R4, R5 | all others |
| G3 | D1, P6 | all others |
| G4 | R4 | all others |
| G5 | D5, D6, R1 | all others |
| G6 | R7 | all others |
| ATT-CRAFT | R1, R2 | all others |
| ATT-TYPE-COLOUR | D5, D6 | all others |
| ATT-MOTION | R5 | all others (EVA-D only) |
| ATT-INTERACTION | R4 | all others (EVA-I only) |

Targets with fewer than a pre-registered minimum number of observed failures (provisional: 15 failing artifacts) are reported descriptively and excluded from PA1, which is decided before unblinding.

---

## 5. Analysis plan

### PA0 — Measurement adequacy (H0)
- T1: per capability, run-to-run agreement and split-half reliability of configuration scores; proportion of configurations at floor/ceiling.
- T3: ICC (two-way random, absolute agreement, stated per Koo & Li) or Krippendorff's α for ordinal attributes; Krippendorff's α for judgement gates; rater-level agreement with majority and Bradley–Terry rater variance for pairwise data. All with 95% intervals.
- Decision: an endpoint whose reliability interval lies wholly below the pre-registered minimum (*provisional*: ICC/α lower bound 0.5 for exploratory, point estimate 0.7 for use as a primary endpoint) is excluded from PA1/PA2 and flagged for redesign.

### PA1 — Specificity (primary; H1b)
- For each eligible target *g* and configuration *c*: outcome rate *y(g,c)* (gate failure rate or mean attribute), centred within host model.
- For each capability *k*: T1 score *x(k,c)*, centred within host model.
- Statistic per target: Spearman ρ(matched) = mean over matched *k* of ρ(x(k,·), y(g,·)) (sign aligned so positive = capability predicts better outcome) minus median ρ over mismatched *k*.
- Overall statistic: mean of per-target differences across eligible targets.
- Inference: permutation test shuffling capability labels across the matched/mismatched partition (10,000 permutations), one-sided. Pilot α = 0.10 (directional evidence, not confirmation).
- Also reported: per-target differences with bootstrap intervals over configurations.

### PA2 — Within-model association (primary; H1a)
- Mixed model per target: outcome at artifact level ~ matched T1 composite (within-model centred mean of matched z-scores) + artifact type + (1 | host model) + (1 | brief) + (1 | configuration). Logistic for gates; cumulative-link for ordinal attributes; for pairwise data a Bradley–Terry model with configuration strength regressed on the matched composite.
- Estimand: slope of the matched composite with 95% interval. Pilot interprets direction and interval width only.
- Effective sample warning printed in every table: number of configurations, not artifacts.

### PA3 — Threshold shape (exploratory)
- For necessary-condition edges in the pilot (U1→R3→G1, D1→G3, D5/D6→G5): plot target success against source score; fit a piecewise-linear vs linear model; report whether any configuration below the source threshold achieves target success (a refutation pattern for the "necessary" label). No inferential claim.

### PA4 — Variance components (planning)
- G-study for T1 (configuration × item × run) and T3 (configuration × brief × run × rater); D-study curves for Studies 1–3. Code and estimates published before Study pre-registrations.

### Multiplicity
PA1 overall statistic is the single primary test; PA2 targets are corrected with Holm across eligible targets. Everything else is exploratory and labelled as such.

中文摘要：PA0 检验信度（单项题库运行间与分半信度；整体评分的 ICC/α 与成对评审一致性），不达标的终点不进入主分析。PA1 特异性：在宿主模型内中心化后，比较匹配能力与不匹配能力对各目标的 Spearman 相关差值，用置换检验（先导 α=0.10，仅作方向证据）。PA2 用混合模型估计匹配能力综合分的斜率，并在每张表上注明有效样本量是配置数。PA3 探索必要条件的门槛形态，PA4 估计方差分量。

---

## 6. Decision rules (provisional; to be fixed at pre-registration)

| Outcome | Condition | Consequence |
|---|---|---|
| **GO** | H0 met for the primary endpoints AND PA1 permutation p ≤ 0.10 AND PA2 slopes positive for the majority of eligible targets | Proceed to Study 3 (confirmatory) sized from PA4; keep the decomposition claim as a hypothesis |
| **REDESIGN-MEASURES** | H0 fails for a primary endpoint | Fix measures before any substantive conclusion; repeat PA0 on new items |
| **RANGE-PROBLEM** | T1 scores at ceiling/floor for most configurations | Add harder/easier items; H1 untested, not refuted |
| **REFRAME** | H0 met, adequate range, PA1 null and PA2 slopes centred on zero | Evidence against decomposability: VCCF should report capability profiles as diagnostics only and centre the framework on artifact-level evaluation (v0.2 §1.3 H1 refutation) |
| **MIXED** | Specificity holds for gates but not for attributes (or vice versa) | Restrict the decomposability claim to the supported target class |

No outcome of P-1 may be described as "validated", "certified" or as evidence about a specific product.

中文摘要：预设五种结论：继续（信度达标、特异性检验方向显著、多数目标斜率为正）、重设测量（信度不足）、范围问题（天花板/地板效应，H1 未被检验而非被否证）、重构框架（测量可靠、范围充分但无特异性也无关联，应将能力画像降为诊断工具）、部分支持（只对门槛或只对属性成立）。任何结果都不得表述为“已验证”“已认证”或作为某个产品的证据。

---

## 7. Procedures

1. **Pre-registration** of this document with frozen `drives_edges`, thresholds, exclusion rules and analysis code (run on simulated data first).
2. **Item authoring** (T1) and **brief authoring** (T3) by separate authors; two-author review; custodian seals T3 briefs with SHA-256 commitments.
3. **Oracle validation:** each oracle passes human-verified test vectors (≥ 10 positive, ≥ 10 negative per oracle) before use.
4. **Fixed environment:** container digest, browser version, fonts, viewport/DPR, device class; models called with pinned versions, recorded parameters and request IDs.
5. **Execution:** randomized order of (configuration, item/brief, run); each host model's block completed within a frozen window; all failures, timeouts and BLOCKED states retained.
6. **Judgement collection:** randomized, blinded; identification guesses recorded.
7. **Unblinding** only after PA0 and data-lock.
8. **Reporting:** all runs, deviations log, negative results, independence statement per `VCCF-M0-governance.md`.

### Missing data and exclusions
- A run that fails to produce an artifact is a FAIL for gates and is retained; it is excluded from attribute ratings and pairwise data (counted and reported).
- Configurations with > 30% BLOCKED runs (*provisional*) are reported but excluded from PA1/PA2; the rule is fixed in advance.
- Rater exclusions only for failed attention or consistency checks defined in advance.

### Stopping rules
None for efficacy. Stop for harm or ethics issues, or if model version changes mid-block (the block is repeated).

中文摘要：执行顺序为预注册（含在模拟数据上跑通分析代码）→ 由不同作者编写题库和任务、托管人哈希封存 → oracle 先通过人工核验的测试向量 → 固定环境与模型版本 → 随机顺序执行并保留全部失败 → 盲评 → 锁定数据后揭盲 → 完整报告。预设缺失与排除规则；不设有效性提前终止。

---

## 8. Threats to validity

| Threat | Effect | Mitigation |
|---|---|---|
| Small number of configurations | Wide intervals; only large associations detectable | Treat as directional; size Study 3 from PA4 |
| Pipelines differ in ways other than capabilities | Associations reflect pipeline type | Report associations within pipeline type as sensitivity analysis |
| Restricted range | Null associations uninformative | Range check before analysis; RANGE-PROBLEM outcome |
| Oracle validity | Oracles may measure a narrower construct than intended | Human-verified test vectors; content review (HR-8) |
| Brief representativeness | 18 briefs may not represent EVA | Stratified authoring; report per type |
| Rater culture | Single-culture panel | ≥ 2 CJK-competent raters; report subgroup agreement descriptively |
| Model nondeterminism | Run variance inflates noise | 2 runs; G-study quantifies |

---

## 9. Human and resource requirements

- Two independent brief/item authors; ≥ 3 annotators (Pool A); ≥ 6 expert raters (Pool T); one custodian; one evaluation lead without SUT role; one statistician reviewer for the pre-registration.
- Ethics: P-1 has no audience participants; expert raters are participants in a professional-judgement task — consent, compensation and data-handling procedures still apply.
- The AI author of this design may implement analysis code and oracles under human review; it MUST NOT act as a rater, adjudicator or custodian (M0 spec §7).

---

## 10. Pre-registration checklist

- [ ] Hypotheses H0, H1a, H1b with directions
- [ ] Frozen `drives_edges` subset (§4) and eligibility rule
- [ ] Configuration list with pinned versions and budget caps
- [ ] Item and brief hashes (custodian)
- [ ] Oracle versions and test-vector reports
- [ ] Rater qualifications, blinding, calibration set
- [ ] Analysis code (run on simulated data), α levels, multiplicity rule
- [ ] Reliability minima (PA0), range check rule, exclusion rules
- [ ] Decision table (§6) with final numeric values
- [ ] Deviations-log template

---

## 11. Follow-on pilot P-2 (outline only)

Audience comprehension (H4) and the deferred capabilities (U2, U3, U4, D4, D7, D8): a small audience study on 6 briefs × 4 artifacts with stratified adult participants, ethics approval required. Designed after P-1's PA0 shows the expert endpoints are usable.

中文摘要：列出效度威胁及缓解（配置少、管线差异、范围受限、oracle 效度、任务代表性、评审文化、模型不确定性），所需人员（两位独立作者、≥3 名标注员、≥6 名专家评审、托管人、无利益关系的评估负责人、统计审稿人），以及预注册清单。受众理解实验（H4）和延后的能力项放入 P-2，在 P-1 证明专家终点可用后再设计。
