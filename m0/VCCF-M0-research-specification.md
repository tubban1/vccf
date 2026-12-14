# VCCF M0 Research Specification
## VCCF M0 阶段研究规范

**Version:** m0.1 (research specification for milestone M0)
**Date:** 2026-12-14
**Basis:** `../VCCF-v0.2-proposed.md` (0.2.0-proposal), `../VCCF-v0.1-independent-review.md`, `../vccf-capability-mapping.yaml`. Those records are preserved unchanged; this document amends v0.2 only through the numbered amendments in §3.
**Status:** Research specification. No experiment has been run, no item piloted, no threshold validated. Prepared by an AI reviewer (Claude); every conclusion listed in §7 requires human professional review or real experiments before it can be relied upon.
**Language:** English canonical; each section ends with a Chinese summary (中文摘要).

**Companion M0 files**

| File | Content |
|---|---|
| `vccf-capability-protocol.yaml` | Operational definition, necessity, measurability, discriminant risks and minimal probe for all 38 capabilities + 5 integrative items (source of truth) |
| `VCCF-M0-capability-measurement-protocol.md` | Human-readable rendering of the protocol plus measurement rules |
| `vccf-dependency-graph.yaml` | Production and measurement dependency graphs; capability → gate/attribute/outcome hypotheses |
| `VCCF-M0-pilot-design.md` | Minimal executable pilot testing whether atomic performance predicts final artifact quality |
| `VCCF-M0-governance.md` | Independent review, hidden test-set custody, reproducibility, conflict-of-interest rules |
| `VCCF-M0-open-questions.md` | Register of questions that must be resolved by data, humans or literature |

**Independence note.** This M0 work was written without reading or running the Help Me Understand product repository. Nothing here was adjusted to fit the product's current abilities.

---

## 1. Second-round review of hypotheses H1–H6

### 1.0 A prerequisite hypothesis (new): H0 Measurement adequacy

H1–H6 can only be tested if the measures exist. **H0:** the expert pairwise endpoint, the ordinal attributes and the T1 item banks reach pre-registered minimum reliability on EVA. If H0 fails for an endpoint, every hypothesis using that endpoint is **untestable**, not refuted, and the endpoint must be redesigned first.

| Element | Specification |
|---|---|
| Quantities | Rater reliability (ICC or Krippendorff's α for ordinal; agreement/BT rater variance for pairwise); T1 item-bank internal consistency and test–retest across runs |
| Unit | rater × artifact; item × run |
| Confounds | Rater fatigue; order effects; calibration leakage from dev items |
| Refutation | Interval upper bound below the pre-registered minimum after one redesign cycle |
| Human requirement | Yes: the raters are the measure |

### 1.1 Common confounds across all studies

| Confound | Mechanism | Control |
|---|---|---|
| Host-model general ability | Drives both atomic and end-to-end performance (a "g" factor) | Within-host-model comparisons; host model as fixed/blocked factor; never pool across models without it |
| Compute budget | More tokens, calls, retries and wall time buy quality independently of structure | Budget-matched arms; budget recorded and modelled; "same-budget re-generation" controls |
| Prompt content | A product's system prompt is itself design knowledge; gains may be transferable text, not system structure | Prompt-transplant arm (H2) |
| Brief selection | Briefs written by builders of one SUT favour it | Briefs authored by custodian-appointed authors with no SUT role; stratified sampling |
| Rater blinding failure | Recognisable house style | Log identification guesses; sensitivity analysis excluding identified items |
| Common-method variance | Same raters score predictors and outcomes | Separate rater pools for T1 judgement items and T3 |
| Item leakage | T1 items derived from T3 briefs | T1 and T3 authored from disjoint content pools |
| Version drift | Model or product changes during data collection | Pin versions; complete each block within a frozen window; record API version headers |
| Selection inside SUT | Best-of-n selection hidden inside a pipeline | Require disclosure of internal sampling; count it in budget |

### 1.2 Hypothesis cards

#### H1 — Decomposability / predictive validity
**v0.2 wording problem.** "Predict end-to-end quality beyond a single general host-model score" is not identifiable without an external general-ability measure; using the first principal component of T1 itself is circular.
**Revised H1.** (a) *Within a host model*, SUT configurations with higher atomic scores on the capabilities hypothesized to drive a target (dependency graph `drives_edges`) have better end-to-end results on that target. (b) *Specificity:* a target's matched capabilities predict it better than mismatched capabilities.

| Element | Specification |
|---|---|
| Independent variables | T1 capability estimates per configuration (oracle-scored where possible) |
| Dependent variables | T3 gate failure per gate; ordinal attribute per attribute; pairwise preference strength (BT) per configuration × brief |
| Unit / effective n | Configuration (for the predictor). n = number of configurations, not number of artifacts |
| Confounds | Host model (blocked); budget (recorded, matched within arms); common-method variance (separate rater pools); item leakage (disjoint pools) |
| Refutation | (a) Within-model association of matched T1 score and target is not credibly positive across ≥ 2 host models; or (b) matched-vs-mismatched specificity is not better than chance across the pre-registered set of targets |
| Not a refutation | Low association driven by restricted range (all configurations near ceiling) — then H1 is untested; report range |
| Design | Pilot P-1 (VCCF-M0-pilot-design.md) |

#### H2 — Attribution of external-system gains
**v0.2 gap.** A product gain can come from its prompt text alone. **Added arm C+P:** generic tools + the product's design guidance text transplanted into the prompt, no product runtime. If D-match ≈ C+P, the gain is transferable knowledge, not system structure (still useful, but a different claim).

| Element | Specification |
|---|---|
| Independent variables | Arm (B, C, C+P, D-match, D-default); host model (≥ 3, ≥ 2 vendors) |
| Dependent variables | Hard-gate pass rate; pairwise preference; cost; latency |
| Unit | brief × host model × arm × run |
| Confounds | Budget (matched arm vs default arm); permissions (identical in a contrast); output medium/runtime libraries (runner renders all artifacts in the same harness); version drift; brief authorship |
| Refutation | D-match ≤ C on both primary endpoints for ≥ 2 host models; or gain only under D-default; or gain confined to one host model; or D-match not better than C+P (refutes the *structural* claim only) |
| Interaction of interest | Model × arm: gain shrinking with stronger host models indicates compensable value |

#### H3 — Closed loop (render–observe–repair)
**v0.2 gap.** "Same-budget re-generation" needs a selector; without one, best-of-k is undefined, and a selector that renders is itself a closed loop.
**Revised arms.** L0 single shot; L1 k independent generations, one chosen **at random** (pure budget control); L1s k generations chosen by the SUT **without rendering** (text-only self-selection); L2 render–observe–repair loop with the same total budget; L2d render–observe without repair (diagnosis only, reported for P-capabilities).

| Element | Specification |
|---|---|
| Independent variable | Loop condition |
| Dependent variables | Gate pass rate (primary); pairwise preference vs L0 (non-inferiority); regression/new-defect count; originality (ATT-ORIGINALITY) to detect "repair flattens design" |
| Confounds | Budget; render tool availability itself (L2d separates observing from repairing); selector quality |
| Refutation | L2 gate pass not higher than L1 and L1s; or L2 preference lower than L0 beyond the margin |

#### H4 — Dissociation of aesthetics and comprehension
**v0.2 wording problem.** "Moderately related" is not an estimand.
**Revised H4.** The within-brief correlation ρ between an artifact's expert preference strength and its audience comprehension accuracy lies in a pre-registered band (provisional: 0.2 ≤ ρ ≤ 0.7).

| Element | Specification |
|---|---|
| Variables | Expert BT strength per artifact; audience comprehension accuracy per artifact (no IV; correlational) |
| Unit | artifact, within brief (brief effects partialled out) |
| Confounds | Brief difficulty drives both (within-brief estimation); audience prior knowledge (stratify); raters seeing comprehension items (forbidden) |
| Refutation | CI lower bound > 0.7 (one measure may suffice — VCCF should simplify) or CI upper bound < 0.2 (systematic conflict — scope must prioritize) |
| Note | Band values are provisional and must be fixed before data collection |

#### H5 — Complexity bias in expert judgement
| Element | Specification |
|---|---|
| Independent variable | Elaboration level, manipulated in matched pairs (same content, same fit) |
| Dependent variable | Probability of preferring the more elaborate member |
| Manipulation check | Fit held constant: comprehension equal within equivalence bounds (audience subset) and fit rated equal by a separate panel |
| Confounds | Elaboration may add information (check manipulation); craft differences (pairs produced by the same designer); novelty |
| Refutation | Preference probability within an equivalence interval around 0.5 (two one-sided tests) |
| Consequence | If supported, complexity-bias correction or matched-pair calibration is mandatory in every aesthetic endpoint |

#### H6 — Mechanism neutrality
**v0.2 gap.** Libraries *used* are chosen by the system (endogenous). H6 must manipulate *availability*.

| Element | Specification |
|---|---|
| Independent variable | Library allowlist size/type (none; 2D vector; 2D + animation; 2D + animation + 3D), randomized per brief |
| Dependent variables | Gate pass; pairwise preference; capability oracle results |
| Confounds | Host model familiarity with libraries; budget (fixed); task type (stratify: a 3D brief needs 3D) |
| Refutation | Quality rises with allowlist size within task-appropriate strata after controls |
| Note | Usage (which libraries were actually used) is recorded as a mediator, not as the IV |

中文摘要：新增 H0（测量充分性）：若评审或题库信度不达标，相关假设“不可检验”而非“被否证”。列出九类共同混杂（宿主模型一般能力、预算、提示内容、任务选择、盲化失败、共同方法变异、题目泄漏、版本漂移、系统内部择优）。逐条重写 H1–H6：H1 改为“同一宿主模型内”与“构念匹配特异性”两项可识别检验，有效样本量是配置数而非作品数；H2 增加“提示移植”臂以区分系统结构与可迁移文本；H3 明确随机选择、无渲染自选、仅诊断等对照；H4 以组内相关区间为估计量；H5 用复杂度匹配配对与等价检验；H6 改为操纵“可用库”而非观察“所用库”。

---

## 2. Operational definitions, necessity, measurability and overlap

The per-item content is in `vccf-capability-protocol.yaml` and rendered in `VCCF-M0-capability-measurement-protocol.md`. This section states the rules and the cross-item findings.

### 2.1 Rules for an operational definition [R]

An operational definition MUST name: the observable output, the conditions (inputs supplied, tools permitted), the success criterion, and the measurement type (oracle / reference annotation / expert judgement / audience outcome). A definition whose success criterion is an audience outcome is a **validation**, not a capability measure (amendments A17, A18).

### 2.2 Measurability classes (summary of the 38)

| Primary measurement type | Count | Capabilities |
|---|---:|---|
| Oracle (deterministic check) | 19 | D5, D6, D7, D8, R1–R9, S3, S4, S5, P3, P9, I2 |
| Reference annotation (human ground truth, reliability reported) | 14 | U1–U4, D1, D4, S1, S2, P1, P2, P4, P5, P6, I1 |
| Expert judgement (consensual / pairwise) | 5 | D2, D3, D9, P7, P8 |
| *Audience-outcome validation additionally required* | 5 | D1, D2, D7, D8, D9 |

14 items have a secondary measurement type (D1, D2, D4–D9, R9, S2, S3, S5, P3, I2); the YAML lists all types per item. Counts are generated by `tools/render_protocol.py`. D1 is reference-primary because its effectiveness table is a curated human reference; for non-quantitative content it falls back to expert judgement (A8).

### 2.3 Highest-risk overlaps (discriminant validity)

| Pair / group | Overlap risk | Separation in M0 | Empirical check in pilot |
|---|---|---|---|
| P5 vs P3/P4 | Colour and typographic defects counted in both | Defect taxonomy partitions item banks (A7) | Correlations of subscores; G-study facet variance |
| P2 facets a/b/c | May be one construct | Facet subscores kept | Factor / G-study decides merge or split |
| U3 vs D3 | Audience fit scored twice | D3 receives supplied audience profile (A10) | D3 score should not correlate with U3 more than with D-domain items |
| D4 vs R1 vs ATT-COMPOSITION | Planning, realizing and the attribute | Fixed realizer; attribute only on T3 | Multitrait–multimethod table |
| D1 vs R3 vs P6 | Choosing, realizing and detecting encodings | Supplied prerequisites per probe | Specificity of G1 vs G3 prediction |
| D9 vs R5 vs ATT-MOTION | Motion design vs realization vs attribute | Fixed realizer; attribute only on T3 | As above |
| R8 vs NFR-2 | Frame time counted twice | R8 owns frame time for real-time items (A15) | n/a |
| S3 vs ATT-COHERENCE | Asset unity vs artifact coherence | S3 on asset sets only | n/a |
| P7 vs P8 | Preference vs originality | Pairs where the original is less preferred | Agreement dissociation |
| P9 vs P5/P6 | Calibration partly reuses detection | Brier decomposition; base-rate predictor | Partial correlation |

### 2.4 Necessity classes after second review

Necessary condition (10): U1, U2, U3, D1, D4, D5, D6, R1, R2, R3. Task condition (14): D7, D8, D9, R4–R9, S1–S5. Enhancing mechanism (14): U4, D2, D3, P1–P9, I1, I2. Integrative (5): INT-1–INT-5. All are hypotheses; the dependency graph lists the test that would move each one.

Two classifications are the least certain and are flagged for human review: **D3 art direction** (necessary for excellence, enhancing for adequacy — the tier depends on which endpoint is meant) and **the P/I domain as a whole** (if closed loops turn out to be how all competitive systems reach adequacy, these become practically necessary even though they are logically optional).

中文摘要：操作性定义须写明可观察输出、条件、成功标准和测量类型；以受众结果为成功标准的只能算效度验证。38 项按测量类型分为 oracle 主导、人工标注参照、专家判断和需受众验证四类。列出十组最高风险的重叠及其分离方法与先导检验。必要性分类为必要条件 10 项、任务条件 14 项、增强机制 14 项、综合 5 项；D3 与整个 P/I 域的分类最不确定，须人类复核。

---

## 3. Amendments to v0.2 (M0 errata)

These amend `VCCF-v0.2-proposed.md` without editing it. If v0.2 is adopted, these are applied as 0.2.1.

| ID | v0.2 location | Amendment | Reason |
|---|---|---|---|
| A1 | §4 terminology | "Foundational" (tier F) renamed **necessary condition**; the 38 items are called **capability-layer items** (not "foundational capabilities") | Avoids confusing tier F (10 items) with the 38-item layer |
| A2 | §1.3 H1 | Replaced by revised H1 (§1.2 above) | Original not identifiable |
| A3 | §9.2 | Add arm C+P (prompt transplant) | Separate structure from transferable text |
| A4 | §1.3 H3, §9.3 | Add L1 (random selection), L1s (text-only self-selection), L2d (diagnose only) | Define the budget control precisely |
| A5 | §1.3 H4 | Estimand = within-brief correlation with pre-registered band | "Moderate" is not testable |
| A6 | §1.3 H6 | IV = manipulated library availability; usage is a mediator | Endogeneity |
| A7 | §4.5 | P5 restricted to geometric, layout and state defects; P3 owns colour, P4 owns typography | Removes double counting |
| A8 | §4.2 D1 | Non-quantitative encodings use expert judgement; flagged as measurability gap (OQ-C03) | Effectiveness rankings cover quantitative channels only |
| A9 | §5.2 | Fixed realizer must pass its own fidelity check before use | Otherwise X-mode results are uninterpretable |
| A10 | §4.1/4.2 | D3 probes supply the audience profile | Separates U3 from D3 |
| A11 | §4.5 P9 | Mode changed from B to K (composition) | Requires the SUT's own artifacts |
| A12 | §4.5 P1 | Render tool supplied identically to all SUTs in P1 probes | Separates MECH-3 availability from P1 |
| A13 | §3 | Add H0 measurement adequacy | Hypotheses need valid measures |
| A14 | §6.6 | Pilot sizing replaced by VCCF-M0-pilot-design.md | H1 needs many configurations, not many artifacts |
| A15 | §4.3 R8 | Frame time owned by R8 for real-time items; NFR-2 not reported for them | Double counting |
| A16 | §4.2 D9 | Scored on fixed-realizer output only; ATT-MOTION only on T3 | Separation |
| A17 | §4.2 D8 | Primary measure = oracle reachability; OUT-DISCOVERY = validation | v0.2 §3 rule 3 conflict |
| A18 | §4.2 D2 | Primary = expert implied-relation screen; misreading HS = validation | Same as A17 |
| A19 | §12.1 | Add AI-assistance disclosure and the human-required list (§7) | Self-certification risk |
| A20 | §9.2 | Brief authorship by custodian-appointed authors with no SUT role | Brief selection bias |

中文摘要：在不修改 v0.2 原文的前提下提出 20 条勘误：术语（“基础”改称必要条件，38 项称能力层条目）、H1/H3/H4/H6 重写、增加提示移植臂、P5/P3/P4 缺陷归属划分、固定实现者须先自检、D3 探针供给受众画像、P9 改为组合测试、D8/D2 的受众结果降为效度验证、R8 与 NFR-2 去重、AI 参与披露、任务由独立作者编写等。

---

## 4. Dependency graph

Source: `vccf-dependency-graph.yaml`. Key design decisions:

1. **Production vs measurement graphs are distinct.** In production, a function may be performed implicitly by any component; edges assert functional, not architectural, dependency. In measurement, edges state what the probe must supply so a failure is attributable.
2. **Edge semantics are testable.** *Necessary* edges predict non-compensatory (threshold-like) data: below a source threshold, the target fails regardless of other capabilities. *Enhancing* edges predict compensatory, additive effects and are tested by ablation. *Task* edges are activated only under declared conditions.
3. **`drives_edges` link capabilities to gates, attributes and outcomes.** They are the construct-matched predictions used by the pilot's specificity test (PA1). If they are wrong, H1(b) fails even when the capabilities are real — so they are pre-registered before data collection.

```text
 Understanding        Design                       Realization                 Artifact
 U1 ──N──▶ D1 ──N──▶ R3 ────────────────────────────────────────────drives──▶ G1, G3
 U2 ──N──▶ D1, D4 ──N──▶ R1 ───────────────────────────────────────drives──▶ ATT-COMPOSITION, G5
 U3 ──N──▶ D3, D5 ──N──▶ R1                         R1,R2,R3 ─T(EVA-I)─▶ R4 ─▶ G2, G4
           D6 ──N──▶ R1                             R1,R2,R3 ─T(EVA-D)─▶ R5 ─▶ G2
           D7 ─T─▶ R5   D8 ─T─▶ R4   D9 ─T─▶ R5     R2 ─T(SCENE)─▶ R7 ─▶ G6
 Assets: S1,S2 ─T─▶ S3 ;  S1,S2 ─T─▶ S5 ─▶ G8 ;  S4 ─T─▶ D5
 Closed loop (E/T: CLOSED_LOOP): P1 ─▶ P2..P7 ;  P3..P6 ─▶ I2 ;  P5 ─▶ I1 ─E─▶ I2 ;  P5,P6,I2,P7 ─E─▶ INT-5
```

中文摘要：生产图（功能依赖）与测量图（探针须供给的前置条件）分开；必要边预测“门槛式、不可补偿”的数据模式，增强边预测“可加、可补偿”并以消融检验，任务边只在声明条件下生效。能力到门槛/属性/结果的映射在采集数据前预注册，是先导特异性检验的依据。

---

## 5. Normative boundaries: Framework, Assessment, Benchmark, Engineering Guide

| Layer | Question it answers | Normative content | Artifacts | Changed by | May NOT contain |
|---|---|---|---|---|---|
| **Framework** | *What* is measured and why | Constructs, layer model, capability registry, tiers (as hypotheses), research hypotheses, terminology | `spec/`, `registry/*.yaml` | Spec editors via public change proposal with rationale and evidence | Thresholds, items, scoring code, product names, implementation advice |
| **Assessment** | *How* it is measured and *what may be claimed* | Probe contracts, rater and audience protocols, statistical analysis plans, evidence and reporting standards, claim language, conformance rules | `protocols/`, `schemas/`, `studies/preregistrations/` | Evaluation leads + methods reviewers; changes require re-validation note | Concrete items; any rule referencing a specific SUT |
| **Benchmark** | *With which* items, oracles and splits | Versioned item banks, oracles with test vectors, dev/test/holdout splits, runner, hash commitments | `benchmarks/`, `oracles/`, `runner/` | Benchmark custodian (holdout), maintainers (public parts) | New constructs or claim rules; thresholds not traceable to Assessment |
| **Engineering Guide** | *How builders might* raise capabilities | Non-normative patterns, failure catalogues, evidence summaries linking mechanisms to measured gains | `guide/` | Anyone, with evidence citations | Pass criteria, thresholds, "VCCF-compliant" language; advice without cited evidence |

Rules [R]:

1. **Dependency direction:** Framework → Assessment → Benchmark. The Engineering Guide reads all three and feeds back only through a Framework or Assessment change proposal with evidence.
2. **Claims live only in Assessment.** Any public statement about a system's VCCF results must use Assessment's claim language and cite a report ID.
3. **No product-specific normative text.** A rule that only makes sense for one implementation is moved to that implementation's own repository.
4. **Versioning:** Framework = `spec_version`; Assessment = `assessment_version`; Benchmark = `benchmark_version` + `oracle_version`; Guide = unversioned or date-stamped. A run record pins the first three.
5. **Conflict resolution:** Framework wins over Assessment, and Assessment over Benchmark. A conflict is a defect, logged and fixed in the higher layer first.

中文摘要：框架层定义“测什么、为什么”（构念、注册表、假设），评估层定义“如何测、可以宣称什么”（协议、统计、证据与声明语言），基准层提供“用什么测”（题库、oracle、数据划分、runner），工程指南为非规范性的实现建议。依赖方向为框架→评估→基准，工程指南只能通过有证据的变更提案反馈。公开声明只能使用评估层的声明语言；不得出现只对某一产品成立的规范条款。

---

## 6. Governance

Full text: `VCCF-M0-governance.md` (independent review, hidden test-set custody, reproducibility, conflict-of-interest management, AI-assistance policy).

---

## 7. Conclusions that require human professional review or real experiments

AI systems (including the author of this document) MAY draft, check consistency, implement oracles against human-verified test vectors, screen items, and summarize. The following MUST NOT be settled by AI self-review, because the AI may share a model family with evaluated systems (self-preference risk), because ground truth is human judgement by definition, or because the claim is empirical.

| # | Conclusion | Required evidence | Who |
|---|---|---|---|
| HR-1 | Adoption of the construct registry and layer model | Independent methods review + information-design review | ≥ 2 qualified humans without SUT roles |
| HR-2 | Any necessity tier (necessary / task / enhancing) as established | Pilot and Study 3 data | Experiment + human analysis review |
| HR-3 | Aesthetic quality and originality of any artifact | Blinded expert panel | Practising designers |
| HR-4 | "Misleading encoding" (G3) and other judgement-type gate decisions | Two independent raters + adjudication | Information designers |
| HR-5 | Rubric anchors and their calibration | Rater calibration study | Expert panel |
| HR-6 | Comprehension, discovery, misreading outcomes | Audience studies with ethics approval | Real participants |
| HR-7 | Cultural and linguistic appropriateness (incl. CJK typography) | Raters from the relevant culture/script | Native-script typographers/designers |
| HR-8 | Fact-sheet, task, audience and defect annotations used as ground truth | Two annotators + agreement statistics | Domain annotators |
| HR-9 | Holdout item authoring approval and sealing | Custodian sign-off | Independent custodian |
| HR-10 | Thresholds used in any public claim | Pilot-derived or external-standard provenance + review | Evaluation leads |
| HR-11 | Full-text verification of literature used normatively | Reading the source | Human researcher |
| HR-12 | Ethics approval, consent procedures, minors | Ethics review | Ethics body |
| HR-13 | This M0 specification and the v0.1 review findings | Independent human review | Methods + domain reviewers |
| HR-14 | Validity of any model-as-judge before use in reported endpoints | Agreement with human panel + self-preference test on the same version | Evaluation leads |

中文摘要：AI 可以起草、检查一致性、依据人工核验的测试向量实现 oracle、筛查与汇总；但构念体系采纳、必要性层级、审美与原创评价、误导性判定、量表锚点、受众结果、跨文化适切、真值标注、保留集审批、公开阈值、文献全文核验、伦理审批、本规范与审查报告本身、模型评审的效度等 14 类结论必须由人类专业评审或真实实验确定。

---

## 8. M0 exit criteria

| # | Criterion | Evidence |
|---|---|---|
| E1 | All P0 findings of the v0.1 review closed or explicitly accepted as risk by human reviewers | Review record (HR-1, HR-13) |
| E2 | Registry adopted with amendments A1–A20 accepted or rejected item by item | Change log |
| E3 | Capability protocol reviewed; every probe has ≥ 1 positive, ≥ 1 negative and clean controls | Reviewed YAML |
| E4 | Dependency graph and `drives_edges` frozen and pre-registered | Pre-registration ID |
| E5 | Pilot P-1 pre-registered (analysis plan, decision rules, stopping rules) | Pre-registration |
| E6 | Custodian and evaluation lead appointed, COI declarations filed | Governance record |
| E7 | Oracles for the pilot implemented with human-verified test vectors | Test-vector report |
| E8 | Open questions marked "blocking M1" resolved | Open-question register |

M0 is **not** complete when documents exist; it is complete when E1–E8 are evidenced.

中文摘要：M0 完成的标准不是文件存在，而是 E1–E8 有证据：P0 问题经人类复核关闭、注册表与勘误逐条决定、探针完整、依赖图预注册、先导预注册、托管人与评估负责人到位并申报利益冲突、oracle 经人工核验测试向量、阻塞性待决问题已解决。
