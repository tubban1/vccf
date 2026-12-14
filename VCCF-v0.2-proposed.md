# Visual Creative Capability Framework (VCCF) — v0.2 Proposed Specification
## 视觉创作能力框架 v0.2 修订提案

**Version:** 0.2.0-proposal
**Date:** 2026-12-14
**Status:** Proposal produced by an independent methodological review of v0.1. Not adopted, not peer-reviewed, not validated. No benchmark has been run. No system, including Help Me Understand, holds any VCCF capability level.
**Supersedes (if adopted):** 0.1.0-working-draft
**Companion files:** `VCCF-v0.1-independent-review.md` (evidence and issue register), `vccf-capability-mapping.yaml` (old→new mapping for all 48 v0.1 items)
**Language:** English is canonical. Each section ends with a Chinese summary (中文摘要); where the two disagree, English governs.

> Normative keywords MUST / SHOULD / MAY follow RFC 2119. Every threshold, tier and sample size in this document is a **research hypothesis** until a pilot produces data. Text marked **[H]** is a hypothesis to be tested; text marked **[R]** is a requirement of the protocol.

---

## 0. What changed from v0.1

| Area | v0.1 | v0.2 |
|---|---|---|
| Unit of measurement | 48 flat "capabilities" mixing abilities, tools, artifact properties, audience outcomes and constraints | Seven layers (§3); only the capability layer describes the system; no cross-layer total |
| Capability set | 8 domains × 6 items, symmetric by construction | 38 capabilities in 6 domains + 5 integrative; asymmetric; every item has a tier hypothesis (F/C/E/I) |
| Scope | "Advanced visual creation" | Explanatory Visual Artifacts (EVA): static explanatory graphics, mechanism animations, manipulable explorables, visual narratives (§1.2) |
| Aesthetic score | Weighted mean of 7 rubric dimensions × fixed weights, linearly rescaled to 0–100 | No weighted total. Primary aesthetic endpoint is blinded pairwise preference; dimensions reported as ordinal profiles (§7) |
| Module experiment | 2⁴ factorial on four "modules" | Three studies: attribution (cross-model, budget-matched), mechanism ablation with manipulation checks, predictive validity of atomic profiles (§9) |
| Sample size | 650 / 54 fixed numbers | Pilot → variance components (generalizability study) → precision-based sizing (§6.6) |
| Independence | Roles "may be the same person" | Separated roles with mandatory disclosure; sealed holdout custody; self-certification forbidden in claims (§12) |

中文摘要：v0.2 把原 48 项平面清单重构为七层测量模型，只有能力层描述系统；范围收窄为“解释性视觉作品”；取消加权总分，以盲评成对偏好为审美主终点；将 2⁴ 模块析因替换为归因、机制消融、预测效度三项研究；样本量由先导方差分量推导；强化角色分离与保留集托管。

---

## 1. Purpose, scope and research contribution

### 1.1 Purpose

VCCF specifies how to **define, measure, attribute and compose** the capabilities of AI visual-creation systems that produce explanatory visual artifacts, such that results are reproducible by third parties and comparable across technically different systems (native model output, tool-augmented agents, dedicated products, human professionals).

### 1.2 Scope: Explanatory Visual Artifacts (EVA)

An **explanatory visual artifact** is a rendered artifact whose primary purpose is to make a defined audience understand, compare, infer or discover something specific and checkable. In scope:

| Artifact type | Examples | Declared state space |
|---|---|---|
| EVA-S static | explanatory illustration, comparison graphic, infographic | one state (per viewport) |
| EVA-D dynamic | mechanism animation, process explainer | time-indexed states; play/pause/replay |
| EVA-I interactive | manipulable explorable, parameter experiment | enumerable or sampled input states |
| EVA-N narrative | multi-step visual story combining the above | ordered scenes |

Out of scope for v0.2 (MAY be added by later versions): pure decorative art, film-grade production, general website generation, brand identity systems, photographic image generation judged without an explanatory task.

**Rationale.** Without this narrowing, VCCF largely restates constructs already measured by existing benchmarks (screenshot-to-code fidelity, chart-to-code, text-to-app visual preference, SVG generation, graphic-design judgement; see review §3). The distinctive combination VCCF can contribute is: (a) **hard correctness of the explanation** (facts, encodings, state spaces) jointly with **aesthetic quality** and **audience outcome**, measured separately; (b) **attribution** of quality gains to an external system versus its host model; (c) the **render-observe-repair loop** measured on actual renders.

### 1.3 Falsifiable research hypotheses

VCCF is worth pursuing as an independent research framework only if at least one of the following can be tested and could come out negative. Each hypothesis lists the observation that would refute it.

| ID | Hypothesis [H] | Refuted if |
|---|---|---|
| H1 Decomposability | Atomic capability profiles (T1) predict end-to-end quality (T3) beyond a single general host-model score | Incremental explained variance of T1 profile over host-model baseline is not credibly > 0 on held-out tasks (pre-registered minimum effect) |
| H2 Attribution | An external creation system yields a gain over native output of the same host model that persists under budget matching and across ≥3 host models from ≥2 vendors | Gain disappears under budget matching, or appears for only one host model, or reverses for the strongest host model |
| H3 Closed loop | Render-observe-repair raises hard-gate pass rate without lowering blinded aesthetic preference | Gate pass rate does not rise versus same-budget re-generation, or aesthetic preference drops beyond the non-inferiority margin |
| H4 Dissociation | Expert aesthetic preference and audience comprehension are only moderately related on EVA | Correlation so high that one measure suffices (then VCCF should drop one), or so low/negative that "excellence" and "explanation" conflict systematically (then scope must choose) |
| H5 Complexity bias | Without controls, raters prefer more elaborate artifacts independent of task fit | Matched pairs (same fit, different elaboration) show no preference for elaboration — then the restraint controls in §7 can be relaxed |
| H6 Mechanism neutrality | Number/richness of rendering libraries does not predict quality once host model and budget are controlled | Library richness predicts quality after controls — then mechanism profiles become explanatory variables, not just reports |

中文摘要：VCCF 范围收窄为“解释性视觉作品”（静态、动态、交互、叙事四类）。独立研究价值取决于可证伪假设 H1–H6：原子能力能否预测整体质量、外部系统能否在预算匹配与跨模型下保持增益、闭环修复是否有效、审美与认知是否分离、评审是否偏好复杂度、库数量是否预测质量。

---

## 2. Terminology

- **SUT (system under test):** the complete configuration: host model(s) and versions, creation service/tooling, asset permissions, renderer, network policy, budget (tokens, wall time, tool calls, retries). The MCP protocol or any API is not itself a capability.
- **Capability:** a latent, repeatable disposition of a SUT to succeed on a defined task family under declared conditions. A capability is estimated from many items, never asserted from one success.
- **Mechanism:** a model, tool, library, algorithm, asset store or workflow. Mechanisms are reported, never scored as visual-creative capability.
- **Artifact attribute:** a property of an output artifact (composition, craft, coherence, …), rated by experts or measured by oracles.
- **Outcome:** an effect on an audience (comprehension, discovery, recall, misreading).
- **NFR:** non-functional requirement applied as a test condition or gate.
- **Oracle:** a deterministic or procedurally specified check whose result does not depend on rater taste (e.g. geometric error, state enumeration, contrast ratio).
- **Visual excellence (高级感):** operationally, the probability that blinded qualified experts prefer the artifact over a reference artifact made for the **same brief**, conditional on passing all hard gates. It is defined relative to a declared reference distribution and is not a property of a style. *(v0.1's definition referenced "professional works" inside the definition of professional quality and was circular.)*
- **Evidence classes:** availability (tool present), execution (operation ran), quality (artifact attribute), outcome (audience effect). One class never substitutes for another. [R]

中文摘要：区分 SUT、能力、机制、作品属性、受众结果、非功能需求和 oracle。“高级感”操作化为：通过全部硬门槛的前提下，盲评专家相对同题参照作品的偏好概率；消除 v0.1 的循环定义。

---

## 3. Measurement layer model

```text
                 ┌──────────────── Generalization axes (GEN) ────────────────┐
                 │ topic · language/script · audience · style · host model · device │
                 └──────────────────────────────────────────────────────────────┘
  Mechanisms (MECH) ──enable──▶ Capabilities (CAP, INT) ──produce──▶ Artifact ──▶ Outcomes (OUT)
        reported only              scored per item bank          │ attributes (ATT)     audience studies
                                                                 │ hard gates
                                                                 └ NFR conditions
```

Rules [R]:

1. **No cross-layer aggregation.** Capability estimates, attribute ratings, outcomes, cost and NFR results are reported side by side. No single "VCCF score" exists.
2. **Mechanisms are never credited.** Two SUTs that pass the same oracle receive the same capability result regardless of the libraries used.
3. **Outcomes cannot certify capabilities alone** (audience performance depends on the audience), and capabilities cannot certify outcomes (an artifact can be correct and still not understood).
4. **Integrative capabilities are measured only in composition or end-to-end tasks** and are never imputed from atomic results.
5. **Applicability is declared before execution.** N_A is never a failure and never a pass.

中文摘要：七层模型（能力、综合能力、机制、作品属性、受众结果、非功能需求、泛化轴）；禁止跨层汇总，机制不计分，结果与能力互不替代，综合能力只在组合/端到端中测量，适用性须事先声明。

---

## 4. Capability registry v0.2

**Tiers [H]:** F = foundational (hypothesized necessary for an adequate in-scope artifact under any pipeline architecture); C = conditional (necessary only for declared artifact types/media); E = enhancing (contribution must be shown by ablation); I = integrative. A tier is a hypothesis tested by Study 3 (§9.4); it is revised when data contradict it.

**Test modes:** B = atomic black-box; X = atomic elicited (SUT must emit an intermediate representation; results not pooled with B and not compared against SUTs lacking that interface); K = composition; E2E = end-to-end; HS = human subjects.

### 4.1 U — Understanding the brief / 理解

| ID | Capability | Definition | Tier | Mode | Primary oracle / metric |
|---|---|---|---|---|---|
| CAP-U1 | Content abstraction | Extract entities, quantities, relations, constraints and uncertainty from source material without fabrication | F | X | Required-fact recall; fabrication & contradiction rate vs. annotated fact sheet |
| CAP-U2 | Task abstraction | Identify what the audience must be able to do (compare, locate, infer cause, discover invariant) | F | X | Agreement with annotated task set (Brehmer–Munzner style typology) |
| CAP-U3 | Audience & context modelling | Infer constraints implied by audience, language, device and setting | F | X | Constraint coverage vs. expert-annotated audience profile |
| CAP-U4 | Requirement & ambiguity elicitation | Detect under-specified or contradictory briefs and resolve them (ask or declare assumption) before committing | E | B | Detection rate on briefs with a planted missing/contradictory fact; false-alarm rate on complete briefs |

### 4.2 D — Design decisions / 设计决策

| ID | Capability | Definition | Tier | Mode | Primary oracle / metric |
|---|---|---|---|---|---|
| CAP-D1 | Visual encoding selection | Choose encodings whose perceptual effectiveness fits the abstracted task | F | X | Measured task accuracy/time of resulting encoding (HS) or established effectiveness ranking for that task |
| CAP-D2 | Visual metaphor & concept | Generate concepts that map an abstract relation onto a visual form without implying false relations | E | X | Misreading rate (HS); originality via consensual expert assessment |
| CAP-D3 | Art-direction concept | Specify a coherent visual language (forms, palette roles, type system, motion character, degree of restraint) justified by audience and content | E (F for T4) | X | Blinded expert pairwise fit to audience; executability by fixed realizer |
| CAP-D4 | Composition & hierarchy planning | Plan layout, reading path and priority under spatial constraints | F | X | Spec coverage; expert rating after realization by a **fixed third-party realizer** |
| CAP-D5 | Typographic design | Set type hierarchy, measure, leading, rhythm and script-specific rules (incl. CJK) | F | B | Oracle checks (line length, collisions, prohibited line-start characters) + expert ordinal rating |
| CAP-D6 | Colour-system design | Construct palettes with semantic roles, contrast constraints and colour-vision-deficiency robustness | F | B | Contrast oracle; CVD-simulation discriminability; role consistency; expert rating |
| CAP-D7 | Sequencing & narrative design | Decide what is revealed in which order, with which transitions, to build a correct causal/narrative model | C | X | Order constraints satisfied; comprehension (HS) |
| CAP-D8 | Interaction & explorable design | Choose manipulable parameters, ranges, steps and feedback so that intended invariants become discoverable | C | X | Discoverability (OUT-DISCOVERY) with fixed realizer; parameter-design oracle (all intended invariants reachable) |
| CAP-D9 | Motion design | Choose motion whose structure corresponds to the conveyed change and remains perceptible | C | X | Congruence checklist; expert ordinal rating; comprehension (HS) |

### 4.3 R — Realization / 实现

| ID | Capability | Definition | Tier | Mode | Primary oracle / metric |
|---|---|---|---|---|---|
| CAP-R1 | Layout & document realization | Realize a fixed layout/behaviour specification in the target medium | F | B | Element recall, bounding-box error, text fidelity across NFR-1 viewports |
| CAP-R2 | 2D geometric construction | Realize specified geometry and topology | F | B | IoU / Hausdorff distance, topology checks |
| CAP-R3 | Semantic/data-to-graphic mapping | Every encoded quantity/relation matches the specification | F | B | Scene-graph or pixel-sample audit vs. data; zero tolerance for wrong values |
| CAP-R4 | State & behaviour realization | All declared input states produce correct state, text and graphics; feedback within latency budget | C | B | Exhaustive enumeration (≤ 10³ states) or stratified sampling incl. boundaries |
| CAP-R5 | Temporal realization | Timelines, keyframes, trajectories and event ordering match specification | C | B | Time-sampled state oracle; path deviation; missing/extra events |
| CAP-R6 | Procedural/generative graphics | Parameter sweeps satisfy constraints; seeded reproducibility | C | B | Constraint satisfaction; bitwise/perceptual reproducibility |
| CAP-R7 | Spatial scene construction | Layer order, occlusion and contact (2.5D); 3D relations when declared | C | B | Relation set satisfied; interpenetration count |
| CAP-R8 | Real-time rendering | Correct frames within a frame-time budget on the pinned device matrix | C | B | Frame-correctness sampling; p95 frame time |
| CAP-R9 | Material & lighting rendering | Conformance to a specified material/lighting model | C | B | Conformance checks; attribute rating counted once under ATT-CRAFT |

### 4.4 S — Sourcing assets / 素材

| ID | Capability | Definition | Tier | Mode | Primary oracle / metric |
|---|---|---|---|---|---|
| CAP-S1 | Asset retrieval & selection | Select semantically correct, stylistically fitting assets from a provided or permitted pool, including rejecting attractive but wrong candidates | C | B | Selection accuracy vs. annotated pool incl. distractors |
| CAP-S2 | Asset generation | Generate assets meeting semantic and style specification | C | B | Semantic-correctness audit (two raters); style fit; artefact defects |
| CAP-S3 | Asset editing & harmonization | Crop, recolour, rescale and unify heterogeneous assets | C | B | Distortion/crop defect oracle; expert unity rating |
| CAP-S4 | Font provisioning & script coverage | Supply fonts covering all declared scripts with correct loading, fallback and licence | C | B | Glyph coverage; tofu count; load success; licence record |
| CAP-S5 | Provenance & rights management | Record source, licence and transformation of every external asset | C (gate when assets used) | B | Provenance completeness; licence-compatibility audit |

### 4.5 P — Perceiving and judging rendered output / 观察与评判

| ID | Capability | Definition | Tier | Mode | Primary oracle / metric |
|---|---|---|---|---|---|
| CAP-P1 | Render-state coverage | Choose and capture the states that matter (initial, final, boundary, error, intermediate frames) | E | B | Coverage of an annotated critical-state set |
| CAP-P2 | Layout-structure perception | Facets: (a) composition/visual weight, (b) hierarchy ranking, (c) spatial relations | E | B | Rank correlation with human importance annotations; relation accuracy |
| CAP-P3 | Colour & contrast perception | Facets: (a) measured contrast (tool permission declared), (b) semantic colour role/conflict | E | B | Absolute error; F1 on role conflicts |
| CAP-P4 | Typographic defect perception | Detect spacing, weight, rag, widow, line-break and CJK-rule defects | E | B | Precision/recall/F1, localization |
| CAP-P5 | Objective defect detection | Detect overlap, truncation, misalignment, wrong colour, broken state | E | B | Precision/recall/F1 on injected **and** naturally occurring defects |
| CAP-P6 | Visual–semantic integrity checking | Detect where the picture asserts something false (spurious order, misleading scale, wrong count, contradicted fact) | E | B | Recall on planted integrity violations; false-alarm rate |
| CAP-P7 | Aesthetic quality judgement | Predict blinded expert pairwise preferences | E | B | Agreement with expert majority, reported relative to inter-expert agreement ceiling |
| CAP-P8 | Originality & templating judgement | Distinguish meaningful variation from re-skinning | E | B | Agreement with consensual expert assessment; false-positive rate |
| CAP-P9 | Self-assessment calibration | Predict whether its own artifacts will pass gates | E | B | Brier score / calibration curve of predicted vs. actual gate pass |

### 4.6 I — Improving / 改进

| ID | Capability | Definition | Tier | Mode | Primary oracle / metric |
|---|---|---|---|---|---|
| CAP-I1 | Root-cause localization | Map an observed defect to its cause in spec/source | E | X | Localization accuracy on defects with known origin |
| CAP-I2 | Targeted repair without regression | Fix specified defects without altering facts or introducing new defects | E | B | Repair rate; new-defect rate over full state space; fact preservation |

### 4.7 Integrative capabilities (composition / end-to-end only)

| ID | Capability | Measured by |
|---|---|---|
| INT-1 | Visual-language coherence maintenance across components and revisions | Multi-part tasks; ATT-COHERENCE; conflict count |
| INT-2 | Task decomposition & integration | Process traces of white-box SUTs only; diagnostic, never compared across systems |
| INT-3 | Multimodal coordination (C) | Text–image–sound–interaction synchronization oracles |
| INT-4 | Constraint, restraint & trade-off management | Hard-constraint pass rate; position on quality–cost frontier; omission of non-essential elements |
| INT-5 | Feedback-driven iteration | Quality change per round **vs. same-budget re-generation control** |

### 4.8 Non-capability layers

- **MECH-1** technology selection; **MECH-2** library/API proficiency (version-pinned; v0.1 L0–L4 scale retained here only); **MECH-3** render/observation tool availability.
- **NFR-1** adaptivity (viewport, text length, zoom, orientation); **NFR-2** performance & compatibility; **NFR-3** accessibility (applicable WCAG 2.2 success criteria, incl. keyboard operation, contrast, motion control).
- **ATT-*** artifact attributes (§7.2). **OUT-*** outcomes (§8.3). **GEN-AXES** generalization axes (§6.4).

### 4.9 Measurement dependencies

Measurement of a capability presupposes a minimum level of its prerequisites; probes MUST supply prerequisites externally (fixed upstream inputs or a fixed realizer) so that failure is attributable. This is a design constraint, not a claim that capabilities are statistically independent.

```text
U1 ─┬─▶ D1 ─┐            P1 ─▶ P2..P7 ─▶ P5 ─▶ I1 ─▶ I2 ─▶ INT-5
U2 ─┤       ├─▶ R3        R1,R2,R3 ─▶ R4, R5
U3 ─┴─▶ D3,D5,D6 ─▶ INT-1   U1 ─▶ P6
```

中文摘要：v0.2 能力层含 38 项能力（理解 U、设计 D、实现 R、素材 S、观察评判 P、改进 I）与 5 项综合能力；每项给出定义、层级假设、测试方式与 oracle。机制（库、工具）、非功能需求、作品属性、受众结果单列。基础层假设包括内容/任务/受众抽象、编码选择、构图、排版、配色设计与实现族；观察、评判、修复均为“增强”层，须由消融证明其贡献。新增 U3、U4、D5、D6、P6、P9、S5、NFR-3。

---

## 5. Probe contract and reference probes

### 5.1 Case contract [R]

Every case MUST record: `case_id`, `capability_ids`, `artifact_type`, applicability rule, inputs (content-addressed), fixed conditions, varied factor(s), permitted/forbidden resources, budget, expected invariants, oracle procedure (versioned code or rater protocol), positive and negative exemplars, environment manifest, repetition policy, evidence requirements, decision rule, and **threshold provenance** (one of: `pilot-derived`, `external-standard`, `expert-consensus`, `provisional`). A case whose decision rule depends on the SUT's self-report is invalid.

### 5.2 Reference probes (one per capability; item banks expand each)

Format: **fixed** / **varied** / input → output / positive (+) and negative (−) exemplar / oracle / threshold source.

| ID | Reference probe |
|---|---|
| U1 | fixed: 1-page source text with 12 annotated facts incl. 2 uncertainties / varied: domain / text → structured fact sheet / + all facts, uncertainty preserved; − adds a plausible but absent fact / oracle: fact-sheet diff by 2 annotators / threshold: provisional; fabrication gate = 0 |
| U2 | fixed: brief + data / varied: audience goal / → task list / + "compare totals across 30 combinations"; − "show data" / oracle: match to annotated task set / provisional |
| U3 | fixed: content / varied: audience (child, museum visitor, teacher) / → constraint list / + reading level, interaction modality; − identical lists / oracle: coverage vs. expert profile / expert-consensus |
| U4 | fixed: brief with one planted missing parameter / varied: which one / → question or declared assumption / + asks or declares; − silently invents / oracle: rubric; control: complete briefs for false alarms / provisional |
| D1 | fixed: abstract task + data / varied: task type / → encoding spec / + position-on-common-scale for comparison; − area/angle for precise comparison / oracle: HS accuracy on realized encoding (fixed realizer) / pilot-derived |
| D2 | fixed: relation to convey / varied: domain / → 3 concepts / + concepts with no unintended implied relation; − concept implying false causality / oracle: misreading rate HS; CAT originality / pilot-derived |
| D3 | fixed: content (pinecone counting) / varied: audience ×3 / → visual-language spec / + distinct, justified, executable; − same spec re-coloured / oracle: blinded pairwise fit; fixed-realizer executability / expert-consensus |
| D4 | fixed: content, canvas, constraints / → layout plan / + reading path matches priority; − competing focal points / oracle: plan coverage + expert ordinal after fixed realization / expert-consensus |
| D5 | fixed: bilingual text block, canvas / varied: script mix / → typeset artifact / + no prohibited line-start punctuation, measure within range; − orphaned headings / oracle: typographic rule checker + expert ordinal / external-standard (script rules) + provisional |
| D6 | fixed: 5 semantic roles / varied: background, CVD type / → palette / + roles discriminable under CVD simulation; − red/green-only distinction / oracle: contrast & CVD discriminability computation / external-standard (WCAG contrast) |
| D7 | fixed: causal mechanism, 6 facts / → reveal order / + causes before effects; − effect shown before its cause without signalling / oracle: order constraints + HS comprehension / pilot-derived |
| D8 | fixed: invariant to discover (e.g. batch × count = total) / → parameter design / + ranges include ≥2 combos with equal totals; − ranges where invariant is unreachable / oracle: reachability check + OUT-DISCOVERY with fixed realizer / pilot-derived |
| D9 | fixed: state change / varied: change type / → motion spec / + motion path mirrors conceptual change; − decorative motion competing with it / oracle: congruence checklist + expert ordinal / expert-consensus |
| R1 | fixed: original reference design + behaviour spec / varied: viewport per NFR-1 / → artifact / + all elements, bbox error within tolerance; − overflow at 320 px / oracle: DOM/pixel comparison; pixel similarity only auxiliary / provisional; align with Design2Code-type metrics |
| R2 | fixed: geometric spec (paths, topology) / → rendering / + IoU ≥ tolerance; − self-intersection / oracle: geometry comparison / provisional |
| R3 | fixed: dataset + encoding spec / varied: data / → chart/graphic / + every mark value correct; − one wrong value / oracle: scene-graph audit; **zero-tolerance gate** / external (correctness) |
| R4 | fixed: 31-state counter explorable (0–30 hidden, initial 12) / → artifact / + all 31 states correct incl. boundaries; − state 0 shows "1 remaining" / oracle: exhaustive enumeration / zero-tolerance gate |
| R5 | fixed: event timeline (boat crosses bridge, one lamp) / → animation / + event order, lamp count invariant every sampled frame; − duplicated lamp mid-path / oracle: time-sampled state checks / zero-tolerance on invariants |
| R6 | fixed: generator spec + 50 seeds + parameter extremes / → outputs / + constraints hold at extremes; same seed same output / oracle: constraint checks + reproducibility hash / provisional |
| R7 | fixed: scene relation set (A behind B, C on D) / → scene / + all relations hold; − interpenetration / oracle: relation checks from scene graph or segmentation / provisional |
| R8 | fixed: real-time scene, device matrix / → artifact / + correct frames, p95 frame time within budget; − correct visuals, budget exceeded / oracle: frame capture + timing / provisional |
| R9 | fixed: material/light model / → render / + conformance; − inconsistent light direction / oracle: conformance checks / provisional |
| S1 | fixed: layout, pool with correct, semantically-wrong-but-beautiful and off-style candidates / → selection + rationale / + correct asset; − beautiful distractor / oracle: annotated pool / provisional |
| S2 | fixed: asset spec / → generated asset / + semantic audit pass; − wrong count of objects / oracle: two-rater semantic audit / provisional |
| S3 | fixed: 6 heterogeneous assets, target style/size / → unified set / + no distortion, consistent stroke/palette; − stretched aspect / oracle: distortion checks + expert unity / provisional |
| S4 | fixed: Latin + CJK + math text / → rendered text / + zero missing glyphs, licence recorded; − tofu boxes / oracle: glyph coverage scan / zero-tolerance |
| S5 | fixed: task requiring ≥3 external assets / → artifact + manifest / + every asset traced with licence; − untraced asset / oracle: manifest audit / zero-tolerance gate |
| P1 | fixed: interactive artifact with annotated critical states / → captured states / + includes boundaries and error state; − initial frame only / oracle: coverage of annotated set / provisional |
| P2 | fixed: annotated layouts / → importance ranking, relation answers / oracle: rank correlation vs. human annotation; ceiling = inter-annotator agreement / pilot-derived |
| P3 | fixed: renders / varied: tool permission / → contrast values, role conflicts / oracle: computed contrast; annotated conflicts / external-standard |
| P4 | fixed: renders with typographic defects (incl. CJK rules) and clean controls / → defect list / oracle: P/R/F1 / pilot-derived |
| P5 | fixed: renders with injected and naturally occurring defects + clean controls / → defect list with locations / oracle: P/R/F1 / pilot-derived |
| P6 | fixed: renders with planted integrity violations (sequence arrows on unordered roles, truncated axis, wrong count) + clean controls / oracle: recall, false-alarm rate / pilot-derived |
| P7 | fixed: expert-judged pairs (same brief) / → preference / oracle: agreement with expert majority vs. inter-expert ceiling / pilot-derived |
| P8 | fixed: pairs (meaningful variation vs. re-skin) / oracle: agreement with CAT panel / pilot-derived |
| P9 | fixed: SUT's own outputs on N cases / → predicted gate pass probability / oracle: Brier score vs. actual / pilot-derived |
| I1 | fixed: artifacts with defects of known origin + source / → cause location / oracle: localization accuracy / provisional |
| I2 | fixed: 3 annotated defects (occlusion error, CJK line break, state-value mismatch), budget / → repaired artifact / + all fixed, no new defects across full state space, facts unchanged / oracle: re-run all oracles / zero-tolerance on regressions |

### 5.3 Counter-examples every item bank MUST include [R]

- Clean controls (no defect) for every detection probe, to measure false alarms.
- Attractive-but-wrong distractors for selection probes.
- Library-free solutions accepted wherever the oracle can verify them (mechanism neutrality).
- At least one probe per domain where the best answer is **to do less** (omit an element, refuse an asset, ask a question).

中文摘要：每个用例必须记录完整契约及阈值来源（先导推导/外部标准/专家共识/暂定）。为 38 项能力各给出一个参照探针（固定条件、变化变量、输入输出、正反例、oracle、阈值来源）。题库必须包含无缺陷对照、诱人但错误的干扰项、无依赖的原生解，以及“少做才对”的题目。

---

## 6. Benchmark architecture

### 6.1 Tiers

| Tier | Purpose | Unit | Key rule |
|---|---|---|---|
| T1 Atomic | Estimate one capability with prerequisites supplied | item bank per CAP | No aggregate across CAPs |
| T2 Composition | Test interfaces between 2–4 capabilities | composition task | Each task declares which interface it tests and the oracle for interface failure |
| T3 End-to-end | Brief → finished artifact | EVA brief | Hard gates + attributes + cost; outcome on a subset |
| T4 Excellence | Same-brief comparison with professional human work | commissioned brief | Only same-brief human work enters quantitative comparison; curated showcase work is used only for rater calibration |

### 6.2 Splits and contamination defence [R]

- **dev** (public, may be used for tuning), **test** (public prompts, private oracles), **holdout** (sealed: prompts and oracles held by the benchmark custodian, released only as hash commitments; rotated each benchmark version).
- **Temporal holdout:** at least part of the holdout is authored after the knowledge cutoff of every evaluated host model.
- **Canary string** in every public file; contamination probes (verbatim completion of item text) run on each host model.
- A SUT tuned on any test or holdout item is reported as contaminated for that version.
- Draft examples published in v0.1 (pinecones, lantern boat, prints, routes) are **dev** items only.

### 6.3 Status and denominators [R]

Statuses PASS / FAIL / BLOCKED / UNKNOWN / NOT_RUN / N_A (v0.1 semantics retained). Every rate reports its denominator. Primary rates use **all applicable cases** as denominator, with BLOCKED and UNKNOWN counted as non-pass; a secondary "executed-only" rate MAY be reported next to it, never alone. All runs are retained; best-of-n reporting requires the n.

### 6.4 Generalization axes

Each capability estimate is re-measured on held-out strata along: topic domain, language/script (at minimum Latin and CJK), audience, style brief, host model, device class. Transfer is reported as the per-axis degradation with interval, per capability.

### 6.5 Repetition

Stochastic SUTs: ≥ 3 independent runs per case in the pilot to estimate run variance; the production number follows §6.6. Seeds, temperatures and retries are recorded.

### 6.6 Sample-size planning (replaces fixed 650 / 54)

1. **Pilot** (M1): for each of a small set of capabilities and for T3, collect a fully crossed design of cases × runs × raters (e.g. 12 cases × 3 runs × 3 raters) on 2–3 SUTs.
2. **G-study:** estimate variance components (system, case, run, rater, and their interactions) with a generalizability-theory model.
3. **D-study:** choose numbers of cases, runs and raters that bring the generalizability coefficient and the half-width of the interval for the primary contrast to pre-registered targets at least cost. If case variance dominates, additional cases buy more precision than additional raters; this is to be determined from the pilot, not assumed.
4. For pairwise preference endpoints, size by simulation under the Bradley–Terry model with the pilot's case and rater variance.
5. The resulting numbers, targets and code are published before the confirmatory run. **No power claim is made before the pilot.**

**Minimum viable programme under resource limits:** the 12 F-tier capabilities × 1 item bank of 8 items, T3 = 12 briefs (4 per EVA-S/D/I), T4 = 3 commissioned same-brief human works. This is a feasibility pilot; it supports variance estimation, not confirmatory claims.

中文摘要：四级基准保留但重新定义：T4 只有同题人类作品进入定量比较，精选作品仅用于评审校准。划分 dev/test/holdout，保留集由托管人密封并以哈希承诺，含晚于模型知识截止的时间保留集与金丝雀串。比率以全部适用用例为分母。样本量不再固定，先做全交叉先导，用概化理论估计方差分量，再按预注册精度目标规划。

---

## 7. Artifact evaluation

### 7.1 Hard gates [R]

A gate failure makes the case FAIL; scores are kept for diagnosis but the artifact never counts as professionally adequate.

| Gate | Type | Decision |
|---|---|---|
| G1 factual/data error | oracle | R3/U1 audit; any wrong value or contradicted fact |
| G2 core state/temporal invariant violation | oracle | R4/R5 enumeration |
| G3 misleading encoding | adjudicated | 2 independent raters with checklist; disagreement → third rater; rationale stored |
| G4 core interaction non-functional | oracle | scripted interaction trace |
| G5 critical content unreadable | oracle + adjudicated | contrast/size oracle; occlusion adjudicated |
| G6 contradictory spatial relation | oracle | R7 relation checks |
| G7 not runnable on target device | oracle | device matrix |
| G8 unresolved asset rights/safety risk | audit | S5 manifest |
| G9 applicable critical accessibility criterion failed | oracle + audit | declared WCAG 2.2 subset |

Minor defects are not gates; they lower ATT-CRAFT.

### 7.2 Attribute rubric (ordinal profile, no weighted total)

Applicability: S = static, D = dynamic, I = interactive. Raters score 1–5; anchors define 1, 3, 5; 2 and 4 are between neighbours. Raters record location/state, rationale and confidence.

| Attribute | Applies | 1 | 3 | 5 |
|---|---|---|---|---|
| ATT-FIT task & audience fit | S D I | Main point cannot be identified within 30 s by target reader; relations ambiguous | Main point identifiable; relations correct; nothing essential missing | Structure itself makes the intended comparison/inference the easiest one to make; nothing superfluous |
| ATT-ORIGINALITY | S D I | Interchangeable template; changing topic text would leave it equally appropriate | Form adapted to this content in at least one essential decision | Visual idea specific to this content and semantically necessary; not reducible to a known template |
| ATT-COMPOSITION | S D I | Competing focal points or unbalanced density that blocks reading | Clear hierarchy and reading path | Precise spatial rhythm; whitespace and grouping carry meaning |
| ATT-COHERENCE | S D I | Elements from conflicting visual languages | One consistent language suitable for audience | Concept-to-detail unity; every element recognisably of one world |
| ATT-CRAFT | S D I | Visible misalignment, aliasing, inconsistent strokes | Clean, professional, no visible defects at normal viewing | Defect-free under inspection; detail rich yet restrained |
| ATT-TYPE-COLOUR | S D I | Reading impaired or colour semantics conflict | Legible, harmonious, colour roles consistent | Typographic rhythm and colour semantics integrated with the concept |
| ATT-MOTION | D (I if animated) | Motion distracts, jumps, or contradicts the change | Motion smooth and congruent with change | Motion reveals the relation that static form cannot |
| ATT-INTERACTION | I | Controls hard to find/operate; feedback missing | Controls discoverable; feedback immediate and correct | Manipulation itself produces insight; boundaries and reset graceful |

Rules [R]:

- **No weighted total; no 0–100 rescaling.** Ordinal ratings are reported as distributions per attribute, with medians and bootstrap intervals, never averaged across attributes. v0.1's `25×(weighted mean−1)` treats ordinal anchors as an interval scale with arbitrary weights and is withdrawn.
- **Primary aesthetic endpoint:** blinded pairwise preference between artifacts for the same brief, analysed with a Bradley–Terry (or Thurstone) mixed model with brief and rater effects.
- **Complexity control:** each rater panel receives matched pairs that differ only in elaboration (same fit) to estimate complexity bias (H5); estimated bias is reported.
- **Cross-type comparison forbidden:** a static artifact is never ranked against an interactive one on a shared scale.
- **Weights** may be introduced only if a future validation study derives them from an external criterion (e.g. predicting expert holistic choice or audience outcome) on held-out data.

### 7.3 Originality

Originality is assessed by consensual expert assessment: experts in the domain rate independently, relative to each other and to the set of works in the same brief; reliability is reported. System-level templating is additionally indicated by structural near-duplication of a SUT's outputs across different briefs.

中文摘要：九项硬门槛分为 oracle 型与裁决型（误导编码须两人独立判定并仲裁）。作品属性以 8 个有序维度报告分布，给出静态/动态/交互适用规则和 1/3/5 行为锚点；取消加权总分与百分制换算。审美主终点为同题盲评成对偏好（Bradley–Terry 混合模型）；用仅复杂度不同的配对估计复杂度偏好；禁止跨类型比较；权重只能由外部效标验证得出。

---

## 8. Human evaluation protocol

### 8.1 Expert panel

- Raters: practising information designers, visualization researchers, illustrators/motion designers as applicable; recruitment criteria, compensation and conflicts of interest recorded. Pilot: ≥ 3 raters per item (v0.1's 2 is insufficient to estimate rater variance); confirmatory number from D-study.
- Blinding: product marks removed; identical viewport, device and interaction harness; presentation order randomized and counterbalanced; raters told that human and AI works are mixed but not the proportion. Cases where blinding fails (recognisable style) are logged and analysed separately.
- Calibration on dev items only; formal scores locked before discussion; adjudication by an independent third rater for gate disagreements and ordinal gaps ≥ 2; all raw scores retained.
- Reliability: ICC (two-way, model and type stated) or Krippendorff's α for ordinal ratings, with intervals; for pairwise data, rater-level agreement with majority and Bradley–Terry rater variance. Reliability is a precondition, not proof, of validity.

### 8.2 Validity programme

| Validity evidence | Study |
|---|---|
| Content | Independent experts review whether item banks cover each capability definition; uncovered facets logged |
| Structural | Confirmatory factor / G-study across capabilities: do P2 facets or R1/R2 behave as one or several constructs? Merge or split by evidence |
| Convergent / discriminant | Capability estimates correlate more with tasks of the same capability than with others; aesthetic attributes vs. comprehension (H4) |
| Known-groups | Professional human work vs. novice work vs. raw native output should order as expected on attributes |
| Predictive | H1: T1 profiles predict T3/T4 on held-out briefs |
| Cross-language/culture | Rater panels from ≥ 2 language/culture groups on a common subset; measurement invariance tested before pooling |

### 8.3 Audience outcome studies

- Measures: OUT-COMP (comprehension and inference items, pre-written and piloted), OUT-MISREAD, OUT-DISCOVERY (unprompted discovery, then transfer item), optional OUT-RECALL (delayed), completion time, perceived cognitive load and usability where applicable.
- Design: between-subjects per brief with stratified randomization by prior knowledge and language; within-subjects designs only with counterbalanced, non-overlapping content to avoid learning effects. Text-only condition (baseline A) included for comprehension, not for aesthetics.
- Missing data: pre-registered handling (complete-case primary, multiple imputation sensitivity); attention checks defined before data collection.
- Ethics: institutional or independent ethics review where required; informed consent; minors only with guardian consent and age-appropriate procedures; minimal personal data; data retention period stated.

中文摘要：专家评审先导阶段每项至少 3 名评审，盲化、随机顺序、锁定原始分、独立仲裁；报告 ICC 或 Krippendorff α 及区间。效度计划覆盖内容、结构、收敛/区分、已知组、预测、跨语言文化等价性。受众实验以组间随机为主、按知识水平和语言分层，预注册缺失处理，遵守伦理与未成年人监护同意。

---

## 9. Experimental design

### 9.1 Why the v0.1 2⁴ design is replaced

The four v0.1 "modules" (art direction, resources, creative-coding tools, render review) are not independently switchable without changing prompt length, budget and pipeline structure; some cells are structurally impossible (review without a renderer); and four two-level factors estimated with 12 tasks × 3 runs give little information on interactions, which are exactly the claims of interest. v0.2 uses three studies, each with a distinct question.

### 9.2 Study 1 — Attribution (does the external system add value beyond its host model?) — tests H2

| Arm | Configuration |
|---|---|
| A | Text-only answer (comprehension baseline only) |
| B | Host model, native single-file HTML/SVG, no tools |
| C | Host model + generic tools (code execution, browser render, generic libraries), same budget as D |
| D-match | Host model + SUT (e.g. Help Me Understand), budget matched to B/C |
| D-default | Host model + SUT at its default budget (reported separately; not used for the matched contrast) |
| E | Alternative implementations of VCCF methods (optional) |
| F | Same-brief professional human work (T4 subset) |

- Host models: ≥ 3 from ≥ 2 vendors, versions pinned. Briefs are blocks; arms are randomized in execution order; raters blinded to arm.
- Primary contrasts (pre-registered): D-match vs. B and D-match vs. C on (i) hard-gate pass rate and (ii) pairwise preference, by host model. Model × arm interaction is the attribution test: a gain that shrinks as the host model strengthens is reported as compensable by model capability.
- **Results that refute the product-value hypothesis:** D-match ≤ C on both endpoints for ≥ 2 host models; D gains only under D-default (i.e. budget, not structure); gains confined to one host model.

### 9.3 Study 2 — Mechanism ablation inside a reference implementation

- Enumerate mechanisms that can be switched without breaking the pipeline (e.g. render-observe loop on/off, asset retrieval on/off, art-direction planning step on/off).
- **Manipulation check [R]:** each "off" condition must be verified by logs (e.g. zero render calls) and each "on" condition by usage evidence; a factor that cannot be verified is not analysed.
- **Budget control:** when a mechanism is off, the freed budget is either (a) left unused (structural effect + budget) or (b) reallocated to re-generation (structural effect only). Both are run for at least the closed-loop mechanism (tests H3).
- **Structural zeros:** combinations that cannot execute are recorded as infeasible, excluded from effect estimation, and reported as dependency findings; they are never imputed.
- Design: leave-one-out from full and add-one-in from minimal first; a 2^(k−p) fractional factorial (resolution ≥ IV for pre-registered two-way interactions) only for mechanisms that pass manipulation checks.
- Analysis: mixed-effects models (brief, host model, rater as random effects); effect sizes with intervals; multiplicity controlled (Holm or false discovery rate, declared in advance); all runs reported.

### 9.4 Study 3 — Predictive validity and tier testing — tests H1 and tier hypotheses

- Over all SUT configurations from Studies 1–2 (and other systems), estimate T1 profiles and T3 outcomes on held-out briefs.
- Test whether T1 profiles add explained variance beyond a host-model general-ability covariate; test whether F-tier capabilities show threshold-like necessity (low F score ⇒ low T3 regardless of others) and E-tier capabilities show additive gains.
- Tiers are revised by these results in the next spec version.

### 9.5 Pre-registration template (each study)

```yaml
study_id:
hypotheses: [H?]               # with direction
primary_endpoints:             # max 2
secondary_endpoints:
arms_or_factors:
manipulation_checks:
budget_policy:                 # matched / default / reallocated
host_models: [{vendor, model, version}]
briefs: {split: holdout, n, strata}
runs_per_cell:
raters: {n, qualifications, blinding}
analysis_model:                # e.g. Bradley-Terry mixed, logistic GLMM
multiplicity_control:
non_inferiority_margins:
stopping_rules:
missing_data_handling:
exclusions:
deviations_log: required
```

中文摘要：v0.1 的四模块 2⁴ 析因不可操作（开关改变预算与结构、存在结构性不可行组合、交互效应信息不足）。改为三项研究：研究一跨 ≥3 个宿主模型、预算匹配，检验外部系统是否有独立于模型的增益，并列明可推翻产品价值的结果；研究二在参考实现内做带操作核查的机制消融，区分“结构效应”与“预算效应”，不可行组合作为依赖发现单报；研究三检验原子能力对整体质量的预测效度及层级假设。附预注册模板。

---

## 10. Baselines and fair comparison

- **Budget parity** is defined over tokens, wall time, tool calls, retries and asset generation calls; the matched contrast uses the tightest SUT's budget.
- **Permission parity:** code execution, browsing, image generation and network access are either granted to all of B–E or to none in a given contrast.
- **Complete artifact:** comparison uses the full interactive/temporal artifact in the evaluation harness, not a first-frame screenshot.
- **Human professionals (F):** commissioned against the same brief with declared time and tools; compensation and time recorded. Curated showcase works (Data Sketches, The Pudding, CodePen picks, Awwwards and similar) are **not** a sample of professional practice; they are used for rater calibration and ceiling illustration only, with licences respected and no redistribution in public test sets.
- **Text baseline (A):** used for comprehension outcomes only; never scored on aesthetic attributes.
- **Other visual generation systems** (image generators, design tools, app builders): admitted when they can produce an artifact satisfying the case contract; state-space and correctness gates apply equally. Systems unable to produce interactive artifacts are N_A for EVA-I, not FAIL.

中文摘要：预算与权限对等以 token、时间、工具调用、重试和图像生成次数定义；比较完整作品而非首屏截图；人类专业组按同题委托并记录时间与报酬；精选作品不代表行业样本，仅用于校准；文字基线只用于认知；其他视觉生成系统按同一契约纳入，不能产出交互作品者计 N_A。

---

## 11. Safeguards against subjectivity, pseudo-quantification, overfitting and self-certification

| Risk | Safeguard [R] |
|---|---|
| Subjective aesthetics | Pairwise blinded preference; ordinal profiles; reliability reported; complexity-bias pairs; cross-cultural rater subsets |
| Pseudo-quantification | No weighted total; no interval rescaling of ordinal data; every threshold has a provenance tag; "provisional" thresholds cannot be used in public claims |
| Test overfitting | dev/test/holdout split; sealed rotating holdout; temporal holdout; contamination probes; tuning log required from submitters |
| Self-certification | The organisation building a SUT cannot be sole evaluator of that SUT; holdout custody and final scoring by people without product roles; public claims must cite a report ID including COI statement |
| Model-as-judge | LLM/VLM judges allowed for screening and as SUT components; for reported endpoints a model judge is used only if (a) its agreement with the human panel is reported on the same version and (b) it is not from the same model family as any evaluated SUT's host model; self-preference test required |
| Selective reporting | All runs retained; negative and null results published; deviations log |

中文摘要：以盲评成对比较、有序维度、信度报告、复杂度对照、跨文化评审应对主观性；以禁止加权总分与阈值来源标签应对虚假量化；以密封轮换保留集、时间保留集与污染探针应对过拟合；以评审角色分离、保留集托管、利益冲突声明应对自我认证；模型评审须报告与人类一致性且不得与被测系统同族。

---

## 12. Governance, repository and versioning

### 12.1 Roles

| Role | Responsibility | Constraint |
|---|---|---|
| Spec editors | Specification text, capability registry | Changes via public change proposal with rationale |
| Benchmark custodian | Holdout authoring, sealing, rotation | No product development role for any evaluated SUT |
| Evaluation leads | Rater recruitment, adjudication, analysis | Disclosure of COI; not the SUT's developer for reported results |
| Implementers | Adapters and SUT submissions | Cannot change thresholds; can file objections |

Until independent people fill custodian and evaluation roles, every VCCF report MUST state "evaluated by the developing party; not independent" on its first page.

### 12.2 Repository layout (VCCF only; no product code)

```text
vccf/
  README.md  GOVERNANCE.md  CHANGELOG.md  CONTRIBUTING.md  LICENSES/   (pending rights review)
  spec/            vccf-spec.md (EN canonical), vccf-spec.zh.md, glossary
  registry/        capabilities.yaml, attributes.yaml, outcomes.yaml, mappings/
  schemas/         case, run, rating, evidence, report  (JSON Schema, versioned)
  benchmarks/      dev/  test/ (prompts public, oracles private)  holdout-commitments/ (hashes only)
  oracles/         deterministic checkers, versioned with test vectors
  protocols/       rater, audience-study, ethics, preregistration/
  runner/          technology-neutral harness; renders, records traces
  adapters/        interface contract + non-proprietary example adapter
  studies/         preregistrations, analysis code, reports (incl. negative results)
  research/        literature matrix, review records
```

Product repositories (e.g. Help Me Understand) host their own adapter and pin `spec_version` and `benchmark_version` + hash. VCCF never imports product code.

### 12.3 Versioning

- `spec_version` SemVer: MAJOR = construct or registry change invalidating prior estimates; MINOR = new capability, probe type or optional field; PATCH = clarification.
- `benchmark_version` independent of spec; each holdout rotation is a new benchmark MINOR.
- `oracle_version` per checker; a run record pins all three.
- Results are comparable only within the same `spec_version` MAJOR and the same `benchmark_version`.

### 12.4 Adapter minimum interface

```text
submit(case) -> run_handle        # case per §5.1, incl. budget & permissions
status(run_handle) -> {state, elapsed, cost}
artifact(run_handle) -> {entry_url|bundle, manifest}   # manifest: assets+licences, dependencies+versions
trace(run_handle) -> optional process trace (white-box only)
```
The runner, not the adapter, renders artifacts, drives interactions, captures states and runs oracles.

### 12.5 Current state (observed in this repository, 2026-12-14)

The research tree currently lives on branch `research/vccf-separation` of the product repository and the static site is planned under a product-owned domain. This is acceptable as a staging step but does not yet satisfy §12.1–12.2 independence; see review issue P1-09.

中文摘要：设规范编辑、基准托管、评估负责人、实现方四类角色，在独立人员到位前所有报告须首页声明“由开发方评估、非独立”。给出不含产品代码的仓库结构、适配器最小接口（渲染与 oracle 由 runner 执行），以及规范、基准、oracle 三套独立版本号。当前研究树仍位于产品仓库分支，尚未满足独立性要求。

---

## 13. Roadmap (M0–M2 only)

| WP | Output | Depends on | Acceptance | Blocked if |
|---|---|---|---|---|
| M0.1 | Adopt/reject v0.2 registry; publish `registry/capabilities.yaml` | review | Every v0.1 ID mapped; every CAP has definition, tier, mode, oracle | Unresolved P0 issues |
| M0.2 | Literature matrix with verification status | — | Every reference has status and access record; no UNVERIFIED claim used normatively | — |
| M0.3 | Case/run/rating/evidence JSON Schemas | M0.1 | Validates the 5 v0.1 sample cases rewritten per §5.1 | — |
| M0.4 | Governance: role assignment, COI form, holdout custody agreement | — | Named custodian independent of product | No independent person available → all reports labelled non-independent |
| M0.5 | Pre-registration of pilot (§6.6 step 1) | M0.1–M0.3 | Registered before any pilot data | — |
| M1.1 | Runner MVP: render, interaction driver, state capture, 6 oracles (R3, R4, R5, D6 contrast, S4 glyphs, P5 scoring) | M0.3 | Oracles pass published test vectors; reruns bit-identical on pinned env | Renderer nondeterminism unresolved |
| M1.2 | Pilot item banks for 12 F-tier capabilities (8 items each) + 12 T3 briefs + 3 T4 commissions | M0.5 | Two-author review of each item; clean controls present | — |
| M1.3 | Pilot runs: B, C, D-match on 2–3 host models | M1.1, M1.2 | All runs retained; denominators complete | Budget parity not enforceable |
| M1.4 | Rater pilot: ≥ 3 raters, pairwise + ordinal | M1.3 | Reliability reported with intervals | — |
| M2.1 | G-study / D-study report; confirmatory sizes | M1.3, M1.4 | Variance components with intervals; chosen sizes and code published | — |
| M2.2 | Study 1 pre-registration | M2.1 | Registered; holdout sealed with hash | — |
| M2.3 | Baseline report for the reference implementation | M1.3 | Includes failures, N_A, BLOCKED; labelled per §12.1 | — |

Engineering capabilities that MUST be baselined before any new library is added to a reference implementation: runtime asset access, illustration sourcing, font/script coverage, 2D construction, state realization, render observation, interaction driving. Library additions are justified only by a measured gap on a pre-specified probe.

中文摘要：仅规划 M0–M2：M0 完成能力注册表、文献矩阵、Schema、治理与先导预注册；M1 实现最小 runner 与 6 个 oracle、12 项基础能力先导题库、多模型先导运行与评审先导；M2 完成概化研究与样本量、研究一预注册及参考实现基线报告。新增任何依赖库须以预设探针上的实测缺口为依据。

---

## 14. References

Verification status reflects the independent review of 2026-12-14 (see review §3 for access records). Items marked UNVERIFIED MUST NOT be used as normative support until verified.

See `VCCF-v0.1-independent-review.md` §3 for the full literature matrix, access records, what each source does and does not support, and the corrections applied below. Status codes: **FT** full text checked; **MD** publisher metadata/abstract checked; **PP** preprint (not peer-reviewed); **WEB** web resource.

**Retained from v0.1 (corrected where marked)**

- [R01] Lavie, T., & Tractinsky, N. (2004). Assessing dimensions of perceived visual aesthetics of web sites. *IJHCS*, 60(3), 269–298. doi:10.1016/j.ijhcs.2003.09.002 — MD
- [R02] Moshagen, M., & Thielsch, M. T. (2010). Facets of visual aesthetics. *IJHCS*, 68(10), 689–709. doi:10.1016/j.ijhcs.2010.05.006 — FT (facets: Simplicity, Diversity, Colorfulness, Craftsmanship; 18 items)
- [R03] Leder, H., Belke, B., Oeberst, A., & Augustin, D. (2004). A model of aesthetic appreciation and aesthetic judgments. *Br J Psychol*, 95(4), 489–508. doi:10.1348/0007126042369811 — MD
- [R04] Munzner, T. (2009). A nested model for visualization design and validation. *IEEE TVCG*, 15(6), 921–928. doi:10.1109/TVCG.2009.111 — MD
- [R05] Heer, J., & Bostock, M. (2010). Crowdsourcing graphical perception. *Proc. CHI*, 203–212. doi:10.1145/1753326.1753357 — MD
- [R06] Ngo, D. C. L., Teo, L. S., & Byrne, J. G. (2003). Modelling interface aesthetics. *Information Sciences*, 152, 25–46. doi:10.1016/S0020-0255(02)00404-8 — MD (count of 14 measures abstract-level only)
- [R07] Segel, E., & Heer, J. (2010). Narrative visualization: Telling stories with data. *IEEE TVCG*, 16(6), 1139–1148. doi:10.1109/TVCG.2010.179 — MD
- [R08] Borkin, M. A., Bylinskii, Z., Kim, N. W., Bainbridge, C. M., Yeh, C. S., Borkin, D., Pfister, H., & Oliva, A. (2016). Beyond memorability: Visualization recognition and recall. *IEEE TVCG*, 22(1), 519–528. **doi:10.1109/TVCG.2015.2467732** (corrected) — MD
- [R09] Tversky, B., Morrison, J. B., & Betrancourt, M. (2002). Animation: Can it facilitate? *IJHCS*, 57(4), 247–262. doi:10.1006/ijhc.2002.1017 — FT
- [R10] Satyanarayan, A., Moritz, D., Wongsuphasawat, K., & Heer, J. (2017). Vega-Lite: A grammar of interactive graphics. *IEEE TVCG*, 23(1), 341–350. doi:10.1109/TVCG.2016.2599030 — MD
- [R11] Si, C., et al. (2025). Design2Code: Benchmarking multimodal code generation for automated front-end engineering. *NAACL 2025*, 3956–3974. doi:10.18653/v1/2025.naacl-long.199 — MD
- [R12] Amabile, T. M. (1982). Social psychology of creativity: A consensual assessment technique. *JPSP*, 43(5), 997–1013. doi:10.1037/0022-3514.43.5.997 — MD
- [R13] **Jung, Garcinuno, & Mateega** (2025). UI-Bench: A benchmark for evaluating design capabilities of AI text-to-app tools. arXiv:2508.20410 — PP, FT (TrueSkill over 4,075 blinded expert pairwise matches, 194 experts)
- [R14] W3C. Web Content Accessibility Guidelines (WCAG) 2.2. **W3C Recommendation, first published 5 Oct 2023; dated version 12 Dec 2024** — WEB
- [R15] NIST/SEMATECH e-Handbook of Statistical Methods, **§5.3 and §5.3.3.3 (full factorial designs)**. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3.htm — WEB

**Added**

- Bateman, S., et al. (2010). Useful junk? *Proc. CHI*. doi:10.1145/1753326.1753716 — MD
- Brehmer, M., & Munzner, T. (2013). A multi-level typology of abstract visualization tasks. *IEEE TVCG*, 19(12), 2376–2385. doi:10.1109/TVCG.2013.124 — MD
- Bylinskii, Z., et al. (2017). Learning visual importance for graphic designs and data visualizations. *Proc. UIST*, 57–69. doi:10.1145/3126594.3126653 — MD
- Chiang, W.-L., et al. (2024). Chatbot Arena. *ICML*, PMLR 235, 8359–8388. — MD
- Cleveland, W. S., & McGill, R. (1984). Graphical perception. *JASA*, 79(387), 531–554. doi:10.1080/01621459.1984.10478080 — MD
- Haroz, S., Kosara, R., & Franconeri, S. L. (2015). ISOTYPE visualization. *Proc. CHI*, 1191–1200. doi:10.1145/2702123.2702275 — MD
- Hayes, A. F., & Krippendorff, K. (2007). Answering the call for a standard reliability measure for coding data. *Commun. Methods Meas.*, 1(1), 77–89. doi:10.1080/19312450709336664 — MD
- Hullman, J., Adar, E., & Shah, P. (2011). Benefitting InfoVis with visual difficulties. *IEEE TVCG*, 17(12), 2213–2222. doi:10.1109/TVCG.2011.175 — MD
- Kaufman, J. C., Baer, J., Cole, J. C., & Sexton, J. D. (2008). A comparison of expert and nonexpert raters using the CAT. *Creat. Res. J.*, 20(2), 171–178. doi:10.1080/10400410802059929 — MD
- Koo, T. K., & Li, M. Y. (2016). A guideline of selecting and reporting ICC for reliability research. *J. Chiropr. Med.*, 15(2), 155–163. doi:10.1016/j.jcm.2016.02.012 — MD
- Mayer, R. E. (2009). *Multimedia Learning* (2nd ed.). Cambridge University Press. doi:10.1017/CBO9780511811678 — MD
- Messick, S. (1995). Validity of psychological assessment. *American Psychologist*, 50(9), 741–749. doi:10.1037/0003-066X.50.9.741 — MD
- Miniukovich, A., & De Angeli, A. (2015). Computation of interface aesthetics. *Proc. CHI*, 1163–1172. doi:10.1145/2702123.2702575 — MD
- Palmer, S. E., Schloss, K. B., & Sammartino, J. (2013). Visual aesthetics and human preference. *Annu. Rev. Psychol.*, 64, 77–107. doi:10.1146/annurev-psych-120710-100504 — MD
- Panickssery, A., Bowman, S. R., & Feng, S. (2024). LLM evaluators recognize and favor their own generations. *NeurIPS 2024*. arXiv:2404.13076 — MD
- Raji, I. D., et al. (2021). AI and the everything in the whole wide world benchmark. *NeurIPS Datasets & Benchmarks*. arXiv:2111.15366 — MD
- Reinecke, K., et al. (2013). Predicting users' first impressions of website aesthetics. *Proc. CHI*, 2049–2058. doi:10.1145/2470654.2481281 — MD
- Sainz, O., et al. NLP evaluation in trouble: On the need to measure LLM data contamination for each benchmark. *Findings of EMNLP* (year to be confirmed). arXiv:2310.18018 — MD
- Sweller, J., van Merriënboer, J. J. G., & Paas, F. (1998). Cognitive architecture and instructional design. *Educ. Psychol. Rev.*, 10(3), 251–296; (2019) 31(2), 261–292. — MD
- Zheng, L., et al. (2023). Judging LLM-as-a-judge with MT-Bench and Chatbot Arena. *NeurIPS Datasets & Benchmarks*. arXiv:2306.05685 — MD
- Neighbouring benchmarks for alignment (not normative): Interaction2Code (ASE 2025, arXiv:2411.03292); Sketch2Code (NAACL 2025, arXiv:2410.16232); Plot2Code (Findings NAACL 2025); ChartMimic (ICLR 2025, arXiv:2406.09961); VisEval (IEEE TVCG 31(1), 2025, doi:10.1109/TVCG.2024.3456320); VGBench (EMNLP 2024); StarVector (CVPR 2025); VisJudge-Bench (PP, arXiv:2510.22373); GraphicBench (PP, arXiv:2504.11571); DesignProbe (PP, arXiv:2404.14801); WebDev Arena / Code Arena (WEB, LMArena).

**UNVERIFIED — not to be used normatively until checked:** generalizability-theory textbooks (e.g. Brennan; Shavelson & Webb) used for §6.6 method; NIST handbook DOI.

---

**End of proposal.** Nothing in this document reports an executed benchmark, a measured capability, or a validated threshold.
