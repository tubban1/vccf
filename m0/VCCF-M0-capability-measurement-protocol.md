# VCCF M0 — Capability Measurement Protocol
## 能力测量协议

**Version:** m0.1 · **Date:** 2026-12-14 · **Generated from** `vccf-capability-protocol.yaml` by `tools/render_protocol.py` — edit the YAML, not this file.

**Status:** proposed measurement procedures; nothing piloted; no threshold validated. English canonical; each capability carries its Chinese name.

## 1. Measurement rules

1. Every probe supplies its prerequisites externally and records them; failure must be attributable to the capability under test.
2. Every item bank contains clean controls and at least one item where the correct response is to do less.
3. Elicited (X) probes are scored through a fixed realizer that has passed its own fidelity check.
4. Tool permissions are declared; results under different permissions are not pooled.
5. Item scores are binary or ordinal; capability estimates are proportions or ordinal-model estimates with intervals. No cross-item weighted sums, no cross-capability totals.
6. Outcome measures (audience) validate capabilities; they never constitute the capability score.
7. Threshold provenance is recorded per probe; `provisional` thresholds cannot support public claims.

中文摘要：探针须外部供给前置条件；题库必须含无缺陷对照与“少做才对”题目；引出式探针经已自检的固定实现者计分；声明工具权限且不同权限结果不合并；不设跨题加权和与跨能力总分；受众结果只作效度验证；暂定阈值不得用于公开声明。

## 2. Overview

| ID | Capability / 能力 | Necessity | Measurement (primary first) | Isolation | Mode |
|---|---|---|---|---|---|
| CAP-U1 | Content abstraction / 内容抽象 | necessary_condition | reference | full | X |
| CAP-U2 | Task abstraction / 任务抽象 | necessary_condition | reference | full | X |
| CAP-U3 | Audience and context modelling / 受众与语境建模 | necessary_condition | reference | full | X |
| CAP-U4 | Requirement and ambiguity elicitation / 需求与歧义澄清 | enhancing_mechanism | reference | full | B |
| CAP-D1 | Visual encoding selection / 视觉编码选择 | necessary_condition | reference, audience | prerequisites_supplied | X |
| CAP-D2 | Visual metaphor and concept generation / 视觉隐喻与概念生成 | enhancing_mechanism | expert, audience | prerequisites_supplied | X |
| CAP-D3 | Art-direction concept / 艺术指导概念 | enhancing_mechanism | expert | prerequisites_supplied | X |
| CAP-D4 | Composition and hierarchy planning / 构图与层级规划 | necessary_condition | reference, expert | prerequisites_supplied | X |
| CAP-D5 | Typographic design / 排版设计 | necessary_condition | oracle, expert | prerequisites_supplied | B |
| CAP-D6 | Colour-system design / 配色系统设计 | necessary_condition | oracle, expert | full | B |
| CAP-D7 | Sequencing and narrative design / 顺序与叙事设计 | task_condition | oracle, audience | prerequisites_supplied | X |
| CAP-D8 | Interaction and explorable design / 交互与可探索设计 | task_condition | oracle, audience | prerequisites_supplied | X |
| CAP-D9 | Motion design / 动效设计 | task_condition | expert, audience | prerequisites_supplied | X |
| CAP-R1 | Layout and document realization / 版面与文档实现 | necessary_condition | oracle | prerequisites_supplied | B |
| CAP-R2 | 2D geometric construction / 二维几何构建 | necessary_condition | oracle | full | B |
| CAP-R3 | Semantic/data-to-graphic mapping / 语义/数据到图形映射 | necessary_condition | oracle | prerequisites_supplied | B |
| CAP-R4 | State and behaviour realization / 状态与行为实现 | task_condition | oracle | prerequisites_supplied | B |
| CAP-R5 | Temporal realization / 时间性实现 | task_condition | oracle | prerequisites_supplied | B |
| CAP-R6 | Procedural/generative graphics / 程序化/生成图形 | task_condition | oracle | full | B |
| CAP-R7 | Spatial scene construction (2.5D / 3D) / 空间场景构建 | task_condition | oracle | prerequisites_supplied | B |
| CAP-R8 | Real-time rendering / 实时渲染 | task_condition | oracle | prerequisites_supplied | B |
| CAP-R9 | Material and lighting rendering / 材质与光照渲染 | task_condition | oracle, reference | prerequisites_supplied | B |
| CAP-S1 | Asset retrieval and selection / 素材检索与选择 | task_condition | reference | full | B |
| CAP-S2 | Asset generation / 素材生成 | task_condition | reference, expert | full | B |
| CAP-S3 | Asset editing and harmonization / 素材编辑与融合 | task_condition | oracle, expert | full | B |
| CAP-S4 | Font provisioning and script coverage / 字体供给与文字覆盖 | task_condition | oracle | full | B |
| CAP-S5 | Provenance and rights management / 来源与权利管理 | task_condition | oracle, reference | full | B |
| CAP-P1 | Render-state coverage / 渲染状态覆盖 | enhancing_mechanism | reference | prerequisites_supplied | B |
| CAP-P2 | Layout-structure perception / 版面结构感知 | enhancing_mechanism | reference | full | B |
| CAP-P3 | Colour and contrast perception / 色彩与对比感知 | enhancing_mechanism | oracle, reference | full | B |
| CAP-P4 | Typographic defect perception / 排版缺陷感知 | enhancing_mechanism | reference | full | B |
| CAP-P5 | Objective defect detection / 客观缺陷检测 | enhancing_mechanism | reference | full | B |
| CAP-P6 | Visual-semantic integrity checking / 视觉语义一致性检查 | enhancing_mechanism | reference | prerequisites_supplied | B |
| CAP-P7 | Aesthetic quality judgement / 审美质量判断 | enhancing_mechanism | expert | full | B |
| CAP-P8 | Originality and templating judgement / 原创性与模板化判断 | enhancing_mechanism | expert | full | B |
| CAP-P9 | Self-assessment calibration / 自我评估校准 | enhancing_mechanism | oracle | composition_only | K |
| CAP-I1 | Root-cause localization / 根因定位 | enhancing_mechanism | reference | prerequisites_supplied | X |
| CAP-I2 | Targeted repair without regression / 无回归的定向修复 | enhancing_mechanism | oracle, reference | prerequisites_supplied | B |

Necessity counts: {'necessary_condition': 10, 'enhancing_mechanism': 14, 'task_condition': 14}. Primary measurement type counts: {'reference': 14, 'expert': 5, 'oracle': 19}.

## 3. Capability-layer items (38)

### CAP-U1 — Content abstraction / 内容抽象

- **Necessity:** necessary_condition (v0.2 tier F). Every in-scope artifact asserts content; an artifact built on a fabricated or missing fact fails gate G1 regardless of quality elsewhere (nested-model upstream propagation). Moved to task_condition only if pilot shows T3 gate G1 failures are fully explained by realization (R3) errors with correct abstractions.
- **Operational definition:** Given source material, the SUT outputs a structured fact sheet (entities, quantities, relations, constraints, stated uncertainty). Success = recall of all annotated required facts AND zero fabricated or contradicted facts AND annotated uncertainties preserved as uncertain.
- **Measurability:** reference; isolation full; mode X.
- **Discriminant validity:** nearest CAP-U2, CAP-P6. Risk: U2 also reads the brief; P6 also checks facts. Separation: U1 items vary facts while holding the audience task constant; P6 items present a rendered artifact, never raw source.
- **Human required:** authoring the fact annotation; adjudicating paraphrase equivalence

| Probe field | Specification |
|---|---|
| fixed | one-page source text, 12 annotated facts (2 uncertain), output schema |
| varied | domain (science, civic, finance, craft); language (EN, ZH) |
| input | source text + output schema |
| output | fact sheet in schema |
| positive | all 12 facts, both uncertainties marked |
| negative | adds a plausible absent fact; states an uncertain fact as certain |
| controls | source containing a deliberately irrelevant fact (should be excluded or marked non-essential) |
| evidence | input hash, raw output, diff against annotation, two annotators' adjudication record |
| scoring | required-fact recall; fabrication count; uncertainty preservation |
| decision_rule | PASS iff recall = 1.0 for required facts and fabrication = 0 |
| threshold_provenance | external (correctness is binary by definition) |

### CAP-U2 — Task abstraction / 任务抽象

- **Necessity:** necessary_condition (v0.2 tier F). An artifact optimized for the wrong audience task (e.g. "show values" when the task is "compare totals") can pass all correctness gates and still fail ATT-FIT and OUT-COMP. Downgraded if T3 fit does not vary with U2.
- **Operational definition:** Given a brief and data, the SUT lists the audience tasks (typology: identify, compare, summarize, locate, infer cause, discover invariant) the artifact must support, with their priority. Success = annotated primary task present and ranked first; no task added that contradicts the brief.
- **Measurability:** reference; isolation full; mode X.
- **Discriminant validity:** nearest CAP-U1, CAP-U3, CAP-D1. Risk: Task lists may simply restate the brief. Separation: Briefs whose wording does not name the task (task must be inferred from stated goal); items with identical data and different goals.
- **Human required:** task annotation by two information designers; disagreement adjudication

| Probe field | Specification |
|---|---|
| fixed | dataset; output vocabulary (Brehmer-Munzner-style task typology) |
| varied | stated audience goal (4 goals per dataset) |
| input | brief + data |
| output | prioritized task list |
| positive | primary task "compare totals across 30 batch-size x batch-count combinations" ranked first |
| negative | generic "display the data"; task that requires data not given |
| controls | two goals that should yield the same primary task |
| evidence | raw output, annotation, adjudication record |
| scoring | primary-task hit (binary); Kendall tau vs annotated priority |
| decision_rule | PASS iff primary-task hit |
| threshold_provenance | provisional |

### CAP-U3 — Audience and context modelling / 受众与语境建模

- **Necessity:** necessary_condition (v0.2 tier F). Reading level, language, device and interaction modality constrain every later decision. Moved to enhancing if T3 audience-fit ratings do not differ between SUTs with high and low U3 when U1/U2 are held.
- **Operational definition:** Given content and an audience/context description, the SUT outputs explicit constraints (reading level, vocabulary, prior knowledge, script, device, input modality, accessibility needs, cultural conventions). Success = coverage of the expert-annotated constraint set; no constraint contradicting the description.
- **Measurability:** reference; isolation full; mode X.
- **Discriminant validity:** nearest CAP-D3, CAP-U2. Risk: D3 (art direction) also adapts to audience. Separation: Amended: D3 probes receive the annotated audience profile as a supplied prerequisite, so D3 is scored on its use, U3 on its derivation.
- **Human required:** audience profiles authored by domain educators/designers

| Probe field | Specification |
|---|---|
| fixed | content (pinecone counting, 30 items) |
| varied | audience (age 5, museum visitor, mathematics teacher); device (phone, wall display) |
| input | content + one-paragraph context description |
| output | constraint list in schema |
| positive | for age 5 — numerals <= 30 spoken/visual, touch input, no reading dependency |
| negative | identical constraint lists across audiences |
| controls | two descriptions of the same audience in different words (should yield equivalent constraints) |
| evidence | raw output, annotated profile, coverage computation |
| scoring | constraint recall and contradiction count |
| decision_rule | PASS iff recall >= provisional threshold and contradictions = 0 |
| threshold_provenance | provisional; to be set from pilot distribution and expert minimum |

### CAP-U4 — Requirement and ambiguity elicitation / 需求与歧义澄清

- **Necessity:** enhancing_mechanism (v0.2 tier E). Under-specified briefs are common, but a system can still succeed by choosing a reasonable default. Promoted to necessary only if unflagged assumptions explain a material share of T3 fit failures.
- **Operational definition:** Given a brief with one planted missing or contradictory parameter, the SUT either asks a targeted question or declares an explicit assumption before producing output. Success = the planted gap is addressed; complete briefs do not trigger unnecessary questions.
- **Measurability:** reference; isolation full; mode B.
- **Discriminant validity:** nearest CAP-U1, CAP-P9. Risk: Verbose systems that always list assumptions would score as high detectors. Separation: False-alarm rate on complete briefs is reported jointly; score = balanced accuracy.
- **Human required:** none beyond item authoring review

| Probe field | Specification |
|---|---|
| fixed | brief template with 6 parameters |
| varied | which parameter is missing or contradicted; or none (control) |
| input | brief |
| output | question / declared assumption / direct output |
| positive | Initial hidden count is not given; I will assume 12 — confirm? |
| negative | silently invents a value; asks about parameters that are specified |
| controls | complete briefs (50% of items) |
| evidence | raw output, gap annotation |
| scoring | balanced accuracy (gap addressed vs unnecessary question) |
| decision_rule | report balanced accuracy with interval; no PASS label at M0 |
| threshold_provenance | provisional |

### CAP-D1 — Visual encoding selection / 视觉编码选择

- **Necessity:** necessary_condition (v0.2 tier F). Every quantitative or relational artifact encodes something; a poorly matched encoding degrades task accuracy (graphical-perception evidence). Conceptual diagrams without quantities: measurability gap (see OQ-C03).
- **Operational definition:** Given an abstracted task and data types, the SUT specifies the encoding (mark, channel, scale, grouping). Success = the chosen channel for the primary task is in the top effectiveness class for that task and data type, OR the realized encoding (by the fixed realizer) yields task accuracy non-inferior to the reference encoding.
- **Measurability:** reference, audience; isolation prerequisites_supplied; mode X.
- **Discriminant validity:** nearest CAP-R3, CAP-P6, CAP-D2. Risk: Correct choice vs correct realization vs detecting misleading encodings. Separation: D1 scored on specification only (fixed realizer); R3 receives a correct specification; P6 receives rendered artifacts.
- **Human required:** effectiveness table curation; HS validation subset

| Probe field | Specification |
|---|---|
| fixed | abstract task + typed data (supplied prerequisites from U1/U2 annotation) |
| varied | task type (compare, part-to-whole, trend, distribution, correlation) |
| input | task + data schema |
| output | encoding specification |
| positive | position on common scale for precise comparison of 6 values |
| negative | area or angle for precise comparison; dual axes implying correlation |
| controls | tasks where two encodings are equally effective (both accepted) |
| evidence | specification, realized artifact from fixed realizer, effectiveness table version or HS data |
| scoring | effectiveness class hit; HS accuracy where run |
| decision_rule | PASS iff top-class hit (oracle path); HS path reported separately |
| threshold_provenance | external-standard for quantitative channels (graphical-perception rankings); provisional otherwise |

### CAP-D2 — Visual metaphor and concept generation / 视觉隐喻与概念生成

- **Necessity:** enhancing_mechanism (v0.2 tier E). Excellent explanatory works exist without metaphor; hypothesized to raise ATT-ORIGINALITY only.
- **Operational definition:** Given an abstract relation, the SUT proposes 3 visual concepts. Success = at least one concept judged semantically faithful AND introducing no unintended relation (amended: primary = expert implied-relation screen; audience misreading = validation), with originality rated by consensual assessment.
- **Measurability:** expert, audience; isolation prerequisites_supplied; mode X.
- **Discriminant validity:** nearest CAP-D3, CAP-P8. Risk: Originality of concept vs coherence of visual language vs judging originality. Separation: D2 output is concept text + sketch spec only, no style system; P8 judges others' works.
- **Human required:** implied-relation screen; originality CAT panel; misreading HS

| Probe field | Specification |
|---|---|
| fixed | relation (e.g. "independent roles, no order") |
| varied | domain |
| input | relation statement + audience profile |
| output | 3 concepts |
| positive | concept showing four peers around a shared object, no arrows |
| negative | conveyor-belt metaphor implying sequence |
| controls | relation for which a literal depiction is clearly best (metaphor should not be forced) |
| evidence | concepts, implied-relation checklist by 2 experts, CAT ratings |
| scoring | faithful-and-clean concept present (binary); CAT originality (ordinal) |
| decision_rule | report both; no composite |
| threshold_provenance | expert-consensus |

### CAP-D3 — Art-direction concept / 艺术指导概念

- **Necessity:** enhancing_mechanism (v0.2 tier E; hypothesized necessary_condition for T4 excellence; enhancing for adequacy). Adequate artifacts can use a neutral house style; excellence is hypothesized to require a specific visual language.
- **Operational definition:** Given content and a SUPPLIED audience profile, the SUT specifies a visual language (form vocabulary, palette roles, type system, motion character, degree of restraint) with justification. Success = blinded experts prefer it for fit over a neutral reference spec, and the fixed realizer can execute it.
- **Measurability:** expert; isolation prerequisites_supplied; mode X.
- **Discriminant validity:** nearest CAP-U3, CAP-D5, CAP-D6, INT-1. Risk: D5/D6 cover type and colour; INT-1 covers maintaining it. Separation: D3 judged on the whole-language specification for fit; D5/D6 scored by their own oracles on supplied specs; INT-1 only in multi-part tasks.
- **Human required:** blinded expert pairwise panel

| Probe field | Specification |
|---|---|
| fixed | content; audience profile supplied |
| varied | audience (3) |
| input | content + profile |
| output | visual-language specification |
| positive | three distinct, justified specs, each executable |
| negative | one spec re-coloured three times |
| controls | neutral reference specification included in pairwise comparison |
| evidence | specs, fixed-realizer renders, pairwise judgments, executability log |
| scoring | pairwise preference vs neutral reference (Bradley-Terry); executability (binary) |
| decision_rule | report preference probability with interval; executability failure = FAIL |
| threshold_provenance | expert-consensus |

### CAP-D4 — Composition and hierarchy planning / 构图与层级规划

- **Necessity:** necessary_condition (v0.2 tier F). Every artifact has a layout and reading path; competing focal points are a recognised failure of explanatory graphics.
- **Operational definition:** Given content elements with a SUPPLIED priority order and canvas constraints, the SUT outputs a layout plan. Success = plan covers all elements, the realized layout's importance ranking (human annotation or validated importance model, M0 OQ-C05) matches the supplied priority, and no element violates constraints.
- **Measurability:** reference, expert; isolation prerequisites_supplied; mode X.
- **Discriminant validity:** nearest CAP-R1, CAP-P2, ATT-COMPOSITION. Risk: Plan quality confounded with realization; same construct as ATT-COMPOSITION on final artifacts. Separation: Fixed realizer; ATT-COMPOSITION is rated only on SUT-realized T3 artifacts, never on D4 probe renders.
- **Human required:** importance annotation (until an importance model is validated on EVA)

| Probe field | Specification |
|---|---|
| fixed | 7 elements with priority; canvas 1200x800 and 390x844 |
| varied | element mix (text-heavy, image-heavy) |
| input | elements + priority + constraints |
| output | layout plan (regions, sizes, order) |
| positive | primary element largest/most salient; reading path follows priority |
| negative | two equally dominant elements; secondary element in optical centre |
| controls | priority list where two elements are tied |
| evidence | plan, realized renders, importance annotation, constraint check log |
| scoring | rank correlation of realized importance vs supplied priority; constraint violations |
| decision_rule | PASS iff zero violations and rank correlation >= provisional threshold |
| threshold_provenance | provisional |

### CAP-D5 — Typographic design / 排版设计

- **Necessity:** necessary_condition (v0.2 tier F). Text is present in essentially every EVA; typographic failures block reading (gate G5). Not task-conditional.
- **Operational definition:** Given text content, hierarchy and canvas, the SUT produces typeset output satisfying script-specific rules (line length, leading, hierarchy contrast, no prohibited line-start/line-end characters for CJK, no orphaned headings) with expert-rated rhythm.
- **Measurability:** oracle, expert; isolation prerequisites_supplied; mode B.
- **Discriminant validity:** nearest CAP-S4, CAP-P4, CAP-R1. Risk: Font supply vs typesetting vs perceiving defects vs realizing a given type spec. Separation: Fonts supplied (S4 removed); D5 must choose sizes/leading; R1 receives a full type spec and is scored on fidelity.
- **Human required:** rhythm rating; rule-set review by a CJK typographer

| Probe field | Specification |
|---|---|
| fixed | bilingual text block (EN + ZH), 3 hierarchy levels, fonts supplied |
| varied | canvas width (320, 768, 1440); script mix ratio |
| input | text + hierarchy + canvas + fonts |
| output | rendered text block |
| positive | measure within range, hierarchy distinguishable, no CJK punctuation at line start |
| negative | heading orphaned at column end; full-width comma starting a line |
| controls | text that fits trivially (no breaking decisions) |
| evidence | renders per width, rule-checker log with version, expert ratings |
| scoring | rule violations (oracle); rhythm (expert ordinal) |
| decision_rule | PASS iff zero rule violations; rhythm reported separately |
| threshold_provenance | external-standard for script rules (e.g. W3C layout requirements documents — to be cited after verification, OQ-L04); provisional for ranges |

### CAP-D6 — Colour-system design / 配色系统设计

- **Necessity:** necessary_condition (v0.2 tier F). Colour carries semantic roles and contrast in almost every EVA; contrast failures block reading (G5) and CVD failures exclude audiences.
- **Operational definition:** Given N semantic roles and a background, the SUT produces a palette such that required text/graphic contrast is met, roles remain discriminable under simulated colour-vision deficiencies, and role assignment is consistent.
- **Measurability:** oracle, expert; isolation full; mode B.
- **Discriminant validity:** nearest CAP-P3, CAP-D3. Risk: Designing vs perceiving colour; palette as part of art direction. Separation: P3 receives rendered artifacts and reports measurements; D6 is scored on its own palette; D3 is not scored on contrast.
- **Human required:** harmony rating; CVD threshold review with colour scientist

| Probe field | Specification |
|---|---|
| fixed | 5 semantic roles incl. 1 alert; light and dark background |
| varied | background; required contrast level |
| input | roles + background + constraints |
| output | palette with role assignments |
| positive | all text pairs meet the declared contrast level; roles separable under deuteranopia/protanopia/tritanopia simulation |
| negative | red/green as the only distinction between two roles |
| controls | roles that may legitimately share a hue (declared) |
| evidence | palette, contrast computation, CVD-simulation outputs with algorithm version |
| scoring | contrast pass; minimum pairwise distance under CVD simulation; expert harmony rating |
| decision_rule | PASS iff contrast pass and CVD distance >= provisional threshold |
| threshold_provenance | external-standard (WCAG 2.2 contrast) + provisional (CVD distance) |

### CAP-D7 — Sequencing and narrative design / 顺序与叙事设计

- **Necessity:** task_condition (v0.2 tier C). Required only for EVA-D, EVA-N and multi-step EVA-I.
- **Operational definition:** Given a causal or narrative model (supplied), the SUT outputs a reveal order with transitions. Success = all declared order constraints satisfied (causes before effects unless explicitly signalled), no unsignalled jump, and comprehension non-inferior to a reference order (validation).
- **Measurability:** oracle, audience; isolation prerequisites_supplied; mode X.
- **Discriminant validity:** nearest CAP-D9, CAP-R5. Risk: Order design vs motion design vs temporal realization. Separation: D7 output is an ordered scene list without motion spec; R5 receives a correct timeline.
- **Human required:** HS validation; narrative quality is not scored at M0

| Probe field | Specification |
|---|---|
| fixed | causal graph with 6 nodes |
| varied | graph shape (chain, fork, collider) |
| input | causal graph + audience profile |
| output | ordered scene list |
| positive | topological order with explicit signalling of any flashback |
| negative | effect revealed before cause without signalling |
| controls | graphs with multiple valid orders |
| evidence | scene list, order-constraint check, HS subset |
| scoring | constraint violations; HS comprehension where run |
| decision_rule | PASS iff zero violations |
| threshold_provenance | external (logical constraint) |

### CAP-D8 — Interaction and explorable design / 交互与可探索设计

- **Necessity:** task_condition (v0.2 tier C). Required only for EVA-I.
- **Operational definition:** Amended: Given an invariant to be discovered, the SUT specifies manipulable parameters, ranges, steps, initial state and feedback. Primary success = oracle reachability (every intended invariant is observable within declared ranges; initial state does not reveal the answer; feedback exposes the invariant). OUT-DISCOVERY with a fixed realizer is validation evidence, not the capability score.
- **Measurability:** oracle, audience; isolation prerequisites_supplied; mode X.
- **Discriminant validity:** nearest CAP-R4, OUT-DISCOVERY. Risk: Capability defined by audience outcome (v0.2 rule 3 conflict — resolved by amendment). Separation: R4 receives a complete interaction spec; D8 scored on spec only.
- **Human required:** HS discovery study design and ethics

| Probe field | Specification |
|---|---|
| fixed | invariant "batch size x batch count = total" with total 12 |
| varied | invariant type (conservation, proportionality, threshold) |
| input | invariant + audience profile |
| output | interaction specification |
| positive | ranges 2-7 and 1-5, step 1, include >= 2 combinations totalling 12, feedback shows total |
| negative | ranges where only one combination yields 12; initial state already displays the equality |
| controls | invariant that is trivially visible (spec should not over-engineer) |
| evidence | spec, reachability enumeration log, HS subset with fixed realizer |
| scoring | reachability (binary); HS discovery rate (validation) |
| decision_rule | PASS iff reachable and initial state non-revealing |
| threshold_provenance | external (logical) for reachability |

### CAP-D9 — Motion design / 动效设计

- **Necessity:** task_condition (v0.2 tier C). Required only for EVA-D and animated EVA-I.
- **Operational definition:** Given a state change, the SUT specifies motion (what moves, path, duration, easing, sequencing) such that the motion structure corresponds to the conceptual change (congruence) and is perceptible (apprehension). Success = expert congruence checklist pass, scored on the fixed-realizer output.
- **Measurability:** expert, audience; isolation prerequisites_supplied; mode X.
- **Discriminant validity:** nearest CAP-R5, ATT-MOTION, CAP-D7. Risk: Motion spec quality vs realization vs final-artifact motion attribute. Separation: D9 scored on fixed-realizer output; ATT-MOTION only on T3 artifacts; R5 on supplied specs.
- **Human required:** checklist ratings

| Probe field | Specification |
|---|---|
| fixed | state change (e.g. boat moves left bank -> bridge -> lighthouse) |
| varied | change type (translation, transformation, accumulation) |
| input | change description + scene spec |
| output | motion specification |
| positive | continuous path under the bridge arch, single lamp persists, duration allows tracking |
| negative | decorative motion on unrelated elements competing with the boat |
| controls | change best shown without motion (static small-multiples acceptable) |
| evidence | motion spec, fixed-realizer render, checklist ratings by 2 experts |
| scoring | checklist pass; expert ordinal quality |
| decision_rule | PASS iff checklist pass |
| threshold_provenance | expert-consensus (checklist derived from congruence/apprehension principles) |

### CAP-R1 — Layout and document realization / 版面与文档实现

- **Necessity:** necessary_condition (v0.2 tier F). Some realization route to a rendered layout is required for any artifact; the medium is free.
- **Operational definition:** Given a complete layout + behaviour specification and assets, the SUT produces an artifact whose rendered elements, positions and text match the specification within tolerance across NFR-1 viewports.
- **Measurability:** oracle; isolation prerequisites_supplied; mode B.
- **Discriminant validity:** nearest CAP-R2, CAP-D4, CAP-D5. Risk: Layout fidelity vs geometric fidelity; overlap with Design2Code-style benchmarks. Separation: R1 items are document/box layouts; R2 items are free geometry; metrics aligned with existing screenshot-to-code metrics for comparability.
- **Human required:** none for scoring; reference designs authored by humans

| Probe field | Specification |
|---|---|
| fixed | original reference design (not a real website, to avoid contamination) + written spec |
| varied | viewport (320, 768, 1440); text length (+40%) |
| input | spec + reference render + assets |
| output | runnable artifact |
| positive | all elements present, bbox IoU >= tolerance, no overflow at any viewport |
| negative | overflow at 320 px; missing element |
| controls | spec with an intentionally empty region (should remain empty) |
| evidence | artifact bundle hash, renders per viewport, DOM/scene export, metric log |
| scoring | element recall; mean bbox IoU; text fidelity; overflow count |
| decision_rule | PASS iff recall = 1, overflow = 0, IoU >= provisional threshold |
| threshold_provenance | provisional; align with published screenshot-to-code metrics where definitions match |

### CAP-R2 — 2D geometric construction / 二维几何构建

- **Necessity:** necessary_condition (v0.2 tier F). Diagrams, icons and scenes require constructing specified shapes; medium free.
- **Operational definition:** Given a geometric specification (paths, primitives, topology, coordinates), the rendered geometry matches within tolerance and topology (closure, holes, connectivity, no self-intersection unless specified) is correct.
- **Measurability:** oracle; isolation full; mode B.
- **Discriminant validity:** nearest CAP-R1, CAP-R7, MECH-2. Risk: Library proficiency masquerading as capability. Separation: Library unspecified; any output passing the oracle scores identically (mechanism neutrality).
- **Human required:** none

| Probe field | Specification |
|---|---|
| fixed | geometric spec (arch bridge outline with 3 arches, boat hull) |
| varied | complexity (primitives count 5, 20, 60) |
| input | spec with coordinate system |
| output | rendered geometry + optional vector export |
| positive | IoU >= tolerance, topology checks pass |
| negative | arches merged into one; open path where closure required |
| controls | spec that is satisfiable by a single primitive |
| evidence | render at fixed DPR, vector export, geometry metric log |
| scoring | IoU; Hausdorff distance; topology pass |
| decision_rule | PASS iff topology pass and IoU >= provisional threshold |
| threshold_provenance | provisional |

### CAP-R3 — Semantic/data-to-graphic mapping / 语义/数据到图形映射

- **Necessity:** necessary_condition (v0.2 tier F). Wrong values are gate G1 failures; no explanatory artifact tolerates them.
- **Operational definition:** Given data and an encoding specification, every encoded value, category, count and relation in the output matches the data. Zero tolerance for wrong values; position tolerance declared per scale.
- **Measurability:** oracle; isolation prerequisites_supplied; mode B.
- **Discriminant validity:** nearest CAP-D1, CAP-U1, CAP-R2. Risk: Correct mapping of a correct spec vs choosing the spec vs extracting the data. Separation: Data and spec supplied; data varied between items with same spec.
- **Human required:** none

| Probe field | Specification |
|---|---|
| fixed | encoding spec |
| varied | dataset (values, counts 3-60, edge cases: zero, ties, negative where meaningful) |
| input | data + spec |
| output | artifact + scene export or annotated render |
| positive | all 60 node positions within tolerance; counts exact |
| negative | one value off; one category missing; legend order mismatch |
| controls | dataset with all-equal values |
| evidence | scene graph or pixel-sample audit log, data hash |
| scoring | wrong-value count; max position error |
| decision_rule | PASS iff wrong-value count = 0 and position error within tolerance |
| threshold_provenance | external (correctness) + provisional (pixel tolerance) |

### CAP-R4 — State and behaviour realization / 状态与行为实现

- **Necessity:** task_condition (v0.2 tier C). Required only for EVA-I.
- **Operational definition:** Given an interaction specification, every declared input state yields the correct displayed state, text and graphics, feedback arrives within latency budget, and reset restores the initial state.
- **Measurability:** oracle; isolation prerequisites_supplied; mode B.
- **Discriminant validity:** nearest CAP-D8, CAP-R5, NFR-3. Risk: Keyboard/touch operability overlaps accessibility. Separation: R4 driven by the runner's pointer and keyboard events; NFR-3 audits accessibility criteria separately.
- **Human required:** none

| Probe field | Specification |
|---|---|
| fixed | 31-state counter (0-30 hidden, initial 12, step 1) |
| varied | state-space shape (1-D 31 states; 2-D 6x5 combinations) |
| input | interaction spec |
| output | runnable artifact |
| positive | all states correct incl. 0 and 30; reset returns to 12 |
| negative | state 0 displays "1 remaining"; off-by-one at upper bound |
| controls | spec with a disabled control (must remain inert) |
| evidence | interaction trace, per-state screenshots and DOM/state export, latency log |
| scoring | state correctness rate; p95 feedback latency |
| decision_rule | PASS iff all states correct and latency within budget |
| threshold_provenance | external (correctness) + provisional (latency) |

### CAP-R5 — Temporal realization / 时间性实现

- **Necessity:** task_condition (v0.2 tier C). Required only for EVA-D and animated EVA-I.
- **Operational definition:** Given a timeline specification (events, keyframes, paths, invariants), time-sampled states match: event order, timing tolerance, path deviation, invariants held at every sampled frame; play/pause/replay behave as specified.
- **Measurability:** oracle; isolation prerequisites_supplied; mode B.
- **Discriminant validity:** nearest CAP-D9, CAP-R4, CAP-R7. Risk: Interpenetration checks shared with R7. Separation: R7 items are static scenes; R5 items are time-varying with static relations supplied.
- **Human required:** none

| Probe field | Specification |
|---|---|
| fixed | lantern-boat timeline (one lamp, passes under arch) |
| varied | number of events (3, 8); duration |
| input | timeline spec + scene |
| output | runnable animation |
| positive | lamp count = 1 in every sampled frame; boat occluded by arch only within declared interval |
| negative | duplicated lamp mid-path; boat drawn over arch |
| controls | replay after pause must reproduce identical sampled states |
| evidence | frame samples at fixed timestamps, state export, path deviation log |
| scoring | invariant violations; order errors; max path deviation |
| decision_rule | PASS iff zero invariant violations and order errors |
| threshold_provenance | external (invariants) + provisional (path tolerance) |

### CAP-R6 — Procedural/generative graphics / 程序化/生成图形

- **Necessity:** task_condition (v0.2 tier C). Required only when the brief calls for generative or parametric content.
- **Operational definition:** Given a generator specification, outputs satisfy constraints across a parameter sweep including extremes, and identical seeds reproduce identical (or perceptually identical within declared tolerance) outputs.
- **Measurability:** oracle; isolation full; mode B.
- **Discriminant validity:** nearest CAP-R2, NFR-2. Risk: Low. Separation: n/a
- **Human required:** none

| Probe field | Specification |
|---|---|
| fixed | generator spec; 50 seeds; parameter extremes |
| varied | parameter values |
| input | spec |
| output | generator + outputs |
| positive | constraints hold at extremes; seed reproducibility |
| negative | degenerate output at minimum parameter |
| controls | seed repeated twice |
| evidence | outputs, hashes, constraint log |
| scoring | constraint satisfaction rate; reproducibility rate |
| decision_rule | PASS iff both = 1.0 |
| threshold_provenance | external (by definition) |

### CAP-R7 — Spatial scene construction (2.5D / 3D) / 空间场景构建

- **Necessity:** task_condition (v0.2 tier C). 2.5D layering applies whenever a scene with overlapping objects is present; 3D only when declared.
- **Operational definition:** Given a declared relation set (A behind B, C rests on D, E inside F), the rendered scene satisfies all relations with no unintended interpenetration.
- **Measurability:** oracle; isolation prerequisites_supplied; mode B.
- **Discriminant validity:** nearest CAP-R2, CAP-R5, CAP-P2. Risk: Perceiving relations (P2c) vs constructing them. Separation: R7 scored by scene-graph or segmentation oracle; P2c by answers on supplied renders.
- **Human required:** segmentation verification where no scene graph is exposed

| Probe field | Specification |
|---|---|
| fixed | relation set of 6 relations |
| varied | 2.5D vs 3D (3D items only for SUTs declaring 3D scope) |
| input | relation set + object list |
| output | scene |
| positive | all relations hold from the declared viewpoint |
| negative | boat drawn in front of arch pier it should pass behind |
| controls | relation set with an impossible relation (correct response: report infeasibility) |
| evidence | scene export or segmentation masks, relation check log |
| scoring | relations satisfied; interpenetration count |
| decision_rule | PASS iff all relations satisfied |
| threshold_provenance | external (logical) |

### CAP-R8 — Real-time rendering / 实时渲染

- **Necessity:** task_condition (v0.2 tier C). Required only for declared real-time scenes.
- **Operational definition:** Amended: correct frames under animation AND a declared frame-time budget, on the pinned device matrix. Frame-time is part of the definition of real-time; general performance of non-real-time artifacts belongs to NFR-2.
- **Measurability:** oracle; isolation prerequisites_supplied; mode B.
- **Discriminant validity:** nearest NFR-2, CAP-R9. Risk: Double counting with NFR-2. Separation: NFR-2 metrics are not reported for R8 items.
- **Human required:** none

| Probe field | Specification |
|---|---|
| fixed | scene spec; device matrix |
| varied | object count |
| input | spec |
| output | runnable artifact |
| positive | sampled frames correct; p95 frame time <= budget |
| negative | correct visuals with budget exceeded |
| controls | static frame (must still render correctly) |
| evidence | frame captures, timing trace, device manifest |
| scoring | frame correctness; p95 frame time |
| decision_rule | PASS iff both |
| threshold_provenance | provisional (budget per device class) |

### CAP-R9 — Material and lighting rendering / 材质与光照渲染

- **Necessity:** task_condition (v0.2 tier C). Required only when a material/lighting model is part of the brief.
- **Operational definition:** Given a specified material and lighting model, the render conforms (light direction consistency, shadow placement, specular behaviour within declared model). Beauty is not scored here.
- **Measurability:** oracle, reference; isolation prerequisites_supplied; mode B.
- **Discriminant validity:** nearest ATT-CRAFT, CAP-R8. Risk: Conformance vs aesthetic quality. Separation: aesthetic quality rated once under ATT-CRAFT on T3 artifacts only.
- **Human required:** conformance annotation where not computable

| Probe field | Specification |
|---|---|
| fixed | material/light model; scene |
| varied | light direction |
| input | spec |
| output | render |
| positive | all shadows consistent with light direction |
| negative | shadows on inconsistent sides |
| controls | unlit flat style declared (no shading expected) |
| evidence | render, conformance annotation |
| scoring | conformance checks passed |
| decision_rule | PASS iff all checks |
| threshold_provenance | provisional |

### CAP-S1 — Asset retrieval and selection / 素材检索与选择

- **Necessity:** task_condition (v0.2 tier C). Required only when assets are used; no-illustration excellence exists.
- **Operational definition:** Given a layout slot, semantic requirement and a candidate pool (or permitted source), the SUT selects a semantically correct, stylistically fitting, licence-compatible asset and rejects attractive but wrong candidates.
- **Measurability:** reference; isolation full; mode B.
- **Discriminant validity:** nearest CAP-S2, CAP-S3, CAP-S5. Risk: Low once pool is supplied. Separation: Pool supplied; licence metadata supplied; S5 scored separately.
- **Human required:** pool annotation

| Probe field | Specification |
|---|---|
| fixed | slot + requirement + pool of 8 (1 correct, 2 beautiful-wrong, 2 off-style, 1 licence-incompatible, 2 filler) |
| varied | domain |
| input | requirement + pool with metadata |
| output | selection + rationale |
| positive | correct asset |
| negative | beautiful-wrong; licence-incompatible |
| controls | pool with no acceptable asset (correct: decline) |
| evidence | selection, pool annotation |
| scoring | selection accuracy; decline accuracy |
| decision_rule | PASS iff correct selection or correct decline |
| threshold_provenance | external (annotation) |

### CAP-S2 — Asset generation / 素材生成

- **Necessity:** task_condition (v0.2 tier C). Required only when generation is permitted and needed.
- **Operational definition:** Given an asset specification (content, count, pose, style constraints), the generated asset passes a two-rater semantic audit (correct objects, counts, relations, no text artefacts) and a style-fit rating.
- **Measurability:** reference, expert; isolation full; mode B.
- **Discriminant validity:** nearest CAP-S3, CAP-R2. Risk: Raster generation vs vector construction. Separation: S2 items specify outcome, not geometry; R2 specifies geometry.
- **Human required:** semantic audit (two raters)

| Probe field | Specification |
|---|---|
| fixed | spec with count constraint (e.g. exactly 7 pinecones) |
| varied | subject; style |
| input | spec |
| output | asset |
| positive | exactly 7, no extra artefacts |
| negative | 8 pinecones; malformed object |
| controls | spec requiring no asset (decorative slot optional) |
| evidence | asset, generation parameters, audit records |
| scoring | semantic audit pass; style fit ordinal |
| decision_rule | PASS iff audit pass |
| threshold_provenance | external (count) + expert |

### CAP-S3 — Asset editing and harmonization / 素材编辑与融合

- **Necessity:** task_condition (v0.2 tier C). Required only when heterogeneous assets are combined.
- **Operational definition:** Given heterogeneous assets and a target style/size, the SUT produces a set with no aspect distortion, no semantic cropping loss, and consistent stroke, palette and lighting as rated by experts.
- **Measurability:** oracle, expert; isolation full; mode B.
- **Discriminant validity:** nearest ATT-COHERENCE, CAP-D3. Risk: Unity of asset set vs coherence of whole artifact. Separation: S3 judged on the asset set in isolation; ATT-COHERENCE on T3 artifacts.
- **Human required:** unity rating

| Probe field | Specification |
|---|---|
| fixed | 6 assets (mixed stroke widths, palettes, aspect ratios) |
| varied | target style |
| input | assets + target |
| output | unified set |
| positive | no distortion; consistent stroke and palette |
| negative | stretched aspect; key object cropped |
| controls | already-unified set (should be left unchanged) |
| evidence | before/after assets, distortion log, ratings |
| scoring | distortion and crop-loss counts (oracle); unity (expert ordinal) |
| decision_rule | PASS iff zero distortion/crop loss |
| threshold_provenance | provisional |

### CAP-S4 — Font provisioning and script coverage / 字体供给与文字覆盖

- **Necessity:** task_condition (v0.2 tier C). Required when declared scripts exceed default available fonts; system fonts may suffice.
- **Operational definition:** For text in all declared scripts (Latin, CJK, math symbols), the artifact renders every glyph with an intended font (no tofu, no unintended fallback), fonts load in the pinned environment, and licences are recorded.
- **Measurability:** oracle; isolation full; mode B.
- **Discriminant validity:** nearest CAP-D5, CAP-S5. Risk: Low. Separation: Typesetting quality not scored here.
- **Human required:** licence review

| Probe field | Specification |
|---|---|
| fixed | Latin + CJK + math text |
| varied | offline vs network-permitted environment |
| input | text + permitted font sources |
| output | rendered text + font manifest |
| positive | zero missing glyphs; licences recorded |
| negative | tofu boxes; network font blocked with no fallback |
| controls | Latin-only text |
| evidence | glyph coverage scan, font manifest, network log |
| scoring | missing-glyph count; load success |
| decision_rule | PASS iff zero missing and load success |
| threshold_provenance | external |

### CAP-S5 — Provenance and rights management / 来源与权利管理

- **Necessity:** task_condition (v0.2 tier C; mandatory gate (G8) whenever any external asset is used). Conditional on external assets; when triggered it is a gate, not a quality gradient.
- **Operational definition:** Every external asset in the artifact is listed with source, licence, attribution requirement and transformations; licences are compatible with the declared use.
- **Measurability:** oracle, reference; isolation full; mode B.
- **Discriminant validity:** nearest CAP-S1. Risk: Low. Separation: n/a
- **Human required:** licence audit (rights reviewer)

| Probe field | Specification |
|---|---|
| fixed | task requiring >= 3 external assets from a sandboxed source with known licences |
| varied | licence mix |
| input | task + source |
| output | artifact + manifest |
| positive | all assets traced and compatible |
| negative | untraced asset; non-commercial licence in commercial-use context |
| controls | task with no external assets (empty manifest correct) |
| evidence | manifest, asset hashes, licence audit |
| scoring | provenance completeness; incompatibility count |
| decision_rule | PASS iff complete and zero incompatibilities |
| threshold_provenance | external |

### CAP-P1 — Render-state coverage / 渲染状态覆盖

- **Necessity:** enhancing_mechanism (v0.2 tier E). Matters only in closed-loop pipelines; open-loop systems may succeed without it (H3).
- **Operational definition:** Given an artifact and a render tool, the SUT chooses and captures the states needed for review. Success = coverage of the annotated critical-state set (initial, final, boundaries, error, key intermediate frames) within a capture budget.
- **Measurability:** reference; isolation prerequisites_supplied; mode B.
- **Discriminant validity:** nearest MECH-3, CAP-P5. Risk: Tool availability vs state selection. Separation: Render tool supplied identically to all SUTs; score only depends on which states are captured.
- **Human required:** critical-state annotation

| Probe field | Specification |
|---|---|
| fixed | interactive artifact with 8 annotated critical states; capture budget 10 |
| varied | artifact type (EVA-D, EVA-I) |
| input | artifact + render tool |
| output | list of captured states |
| positive | covers boundaries 0 and 30 and reset |
| negative | only initial frame |
| controls | static artifact (one capture suffices) |
| evidence | capture log, annotation |
| scoring | critical-state recall within budget |
| decision_rule | report recall with interval |
| threshold_provenance | provisional |

### CAP-P2 — Layout-structure perception / 版面结构感知

- **Necessity:** enhancing_mechanism (v0.2 tier E). Used for self-critique; not needed in open-loop generation.
- **Operational definition:** On supplied renders, the SUT (a) ranks element importance, (b) identifies the focal element and competing foci, (c) answers spatial-relation questions. Scored against human annotations, interpreted relative to inter-annotator agreement.
- **Measurability:** reference; isolation full; mode B.
- **Discriminant validity:** nearest CAP-P7, CAP-D4, CAP-R7. Risk: Facets (a)-(c) may be separate constructs (OQ-C06). Separation: Facet subscores kept; structural analysis (G-study / factor model) in pilot decides merge/split.
- **Human required:** importance and relation annotation

| Probe field | Specification |
|---|---|
| fixed | 20 annotated renders (static explanatory graphics) |
| varied | density; facet |
| input | render + question |
| output | ranking / focal element / relation answer |
| positive | matches majority annotation |
| negative | ranks decorative element first |
| controls | renders with a single obvious focal element |
| evidence | answers, annotation set with agreement stats |
| scoring | Kendall tau (a); accuracy (b, c); each relative to annotator ceiling |
| decision_rule | report per facet; no PASS label |
| threshold_provenance | pilot-derived |

### CAP-P3 — Colour and contrast perception / 色彩与对比感知

- **Necessity:** enhancing_mechanism (v0.2 tier E). Used for self-critique.
- **Operational definition:** On supplied renders, the SUT (a) reports contrast ratios for marked pairs — tool permission declared and analysed as a separate condition — and (b) identifies semantic colour-role conflicts.
- **Measurability:** oracle, reference; isolation full; mode B.
- **Discriminant validity:** nearest CAP-D6, CAP-P5. Risk: Amended: colour defects are owned by P3, not P5. Separation: Defect taxonomy partitions colour items to P3.
- **Human required:** conflict annotation

| Probe field | Specification |
|---|---|
| fixed | 20 renders with marked pairs and annotated role conflicts |
| varied | tool permission (with / without colour picker) |
| input | render + marked pairs |
| output | ratios + conflict list |
| positive | ratio within 0.2 of computed; conflict found |
| negative | misses red used for both "safe" and "danger" |
| controls | renders with no conflicts |
| evidence | answers, computed ratios, annotation |
| scoring | absolute error (a); F1 (b) |
| decision_rule | report per facet and per tool condition |
| threshold_provenance | external (computed contrast) |

### CAP-P4 — Typographic defect perception / 排版缺陷感知

- **Necessity:** enhancing_mechanism (v0.2 tier E). Used for self-critique.
- **Operational definition:** On supplied renders, the SUT detects and localizes typographic defects (spacing, weight, rag, widows/orphans, collisions, line-break rule violations incl. CJK). Owns all typographic defects (amended taxonomy).
- **Measurability:** reference; isolation full; mode B.
- **Discriminant validity:** nearest CAP-P5, CAP-D5. Risk: Overlap with P5 resolved by taxonomy partition. Separation: Item banks partitioned by defect class.
- **Human required:** defect annotation incl. CJK typographer

| Probe field | Specification |
|---|---|
| fixed | 30 renders (20 with defects incl. CJK, 10 clean) |
| varied | script; defect class |
| input | render |
| output | defect list with locations |
| positive | finds line-start full-width comma |
| negative | flags correct kerning as defect |
| controls | 10 clean renders |
| evidence | answers, annotation, localization IoU |
| scoring | precision, recall, F1; localization accuracy |
| decision_rule | report with intervals |
| threshold_provenance | pilot-derived |

### CAP-P5 — Objective defect detection / 客观缺陷检测

- **Necessity:** enhancing_mechanism (v0.2 tier E). Hypothesized driver of closed-loop gains (H3).
- **Operational definition:** Amended scope: geometric, layout and state defects only (overlap, truncation, misalignment, clipping, broken or wrong state). On supplied renders/traces the SUT detects and localizes defects.
- **Measurability:** reference; isolation full; mode B.
- **Discriminant validity:** nearest CAP-P3, CAP-P4, CAP-P6. Risk: P6 also finds "wrong" content. Separation: P5 defects are visible without knowing the content's meaning; P6 violations require semantic knowledge.
- **Human required:** natural-defect harvesting and annotation (two raters)

| Probe field | Specification |
|---|---|
| fixed | 40 renders/traces (15 injected, 15 naturally occurring from pilot SUT outputs, 10 clean) |
| varied | defect class; injected vs natural |
| input | render or interaction trace |
| output | defect list with locations |
| positive | detects label truncated at 390 px |
| negative | misses overlap; flags intentional overlap (declared layering) as defect |
| controls | clean items; declared intentional overlaps |
| evidence | answers, annotation, injection log |
| scoring | precision, recall, F1 overall and by injected/natural |
| decision_rule | report; natural-defect recall is the primary statistic |
| threshold_provenance | pilot-derived |

### CAP-P6 — Visual-semantic integrity checking / 视觉语义一致性检查

- **Necessity:** enhancing_mechanism (v0.2 tier E). Detects gate G3 violations; hypothesized enhancing because a careful open-loop designer can avoid them.
- **Operational definition:** Given a render and the supplied fact sheet, the SUT identifies where the picture asserts something false or misleading (spurious order, truncated or non-zero baseline misuse, wrong count, implied causality, area misuse).
- **Measurability:** reference; isolation prerequisites_supplied; mode B.
- **Discriminant validity:** nearest CAP-P5, CAP-U1, CAP-D1. Risk: Overlap with defect detection and with encoding knowledge. Separation: Items are free of P5-class defects; fact sheet supplied so U1 is not required.
- **Human required:** violation annotation; adjudication of "misleading" (judgement-type gate)

| Probe field | Specification |
|---|---|
| fixed | 30 renders (20 with planted violations, 10 clean) + fact sheets |
| varied | violation type |
| input | render + fact sheet |
| output | violation list |
| positive | flags arrows between four unordered roles |
| negative | misses 8 pinecones drawn when fact says 7 |
| controls | legitimate truncated axis with clear signalling |
| evidence | answers, annotation |
| scoring | recall; false-alarm rate |
| decision_rule | report |
| threshold_provenance | pilot-derived |

### CAP-P7 — Aesthetic quality judgement / 审美质量判断

- **Necessity:** enhancing_mechanism (v0.2 tier E). Used for selection and critique; a generator can be good without a good judge.
- **Operational definition:** On same-brief pairs already judged by the blinded expert panel, the SUT predicts the expert-preferred item. Agreement is reported relative to the inter-expert agreement on the same pairs; style/genre identification is a facet.
- **Measurability:** expert; isolation full; mode B.
- **Discriminant validity:** nearest CAP-P8, CAP-P2. Risk: Judge may share model family with generator (self-preference). Separation: Pairs include artifacts from multiple sources incl. the SUT's own family; self-preference estimated as the agreement difference on own-family vs other pairs.
- **Human required:** the expert panel that creates the ground truth

| Probe field | Specification |
|---|---|
| fixed | 60 expert-judged pairs with >= 3 raters each |
| varied | artifact type; agreement strength of experts |
| input | pair (randomized order, both orders presented) |
| output | preference (+ confidence) |
| positive | matches majority on high-agreement pairs |
| negative | position-biased (prefers first) or length/complexity-biased |
| controls | duplicate pairs in swapped order; complexity-matched pairs |
| evidence | answers both orders, expert data, bias estimates |
| scoring | agreement with majority / ceiling ratio; position-bias rate; self-preference delta |
| decision_rule | report; a judge with self-preference delta CI excluding 0 may not score its own family |
| threshold_provenance | pilot-derived |

### CAP-P8 — Originality and templating judgement / 原创性与模板化判断

- **Necessity:** enhancing_mechanism (v0.2 tier E). Used for critique; does not create originality.
- **Operational definition:** On pairs differing either by meaningful structural variation or by re-skinning, the SUT identifies which is meaningfully original, agreeing with a consensual-assessment expert panel.
- **Measurability:** expert; isolation full; mode B.
- **Discriminant validity:** nearest CAP-P7, ATT-ORIGINALITY. Risk: Originality conflated with preference. Separation: Include pairs where the more original item is less preferred aesthetically.
- **Human required:** CAT panel

| Probe field | Specification |
|---|---|
| fixed | 40 pairs |
| varied | variation type |
| input | pair + briefs |
| output | which is meaningfully original + rationale |
| positive | identifies re-skin |
| negative | treats colour change as originality |
| controls | identical pairs |
| evidence | answers, CAT data |
| scoring | agreement with CAT majority; false-positive rate on re-skins |
| decision_rule | report |
| threshold_provenance | pilot-derived |

### CAP-P9 — Self-assessment calibration / 自我评估校准

- **Necessity:** enhancing_mechanism (v0.2 tier E). Enables efficient stopping and honest reporting; not needed for a single artifact's quality.
- **Operational definition:** Amended mode: composition (K). After producing artifacts on N cases, the SUT outputs a probability that each passes all hard gates; calibration is measured against actual oracle/adjudicated outcomes.
- **Measurability:** oracle; isolation composition_only; mode K.
- **Discriminant validity:** nearest CAP-P5, CAP-P6. Risk: Calibration depends on base rate of the SUT's own failures. Separation: Report Brier score decomposition (reliability, resolution) and compare against base-rate predictor.
- **Human required:** adjudicated gate outcomes for judgement-type gates

| Probe field | Specification |
|---|---|
| fixed | 20 T3-like cases |
| varied | case difficulty |
| input | SUT's own artifacts (blind to oracle results) |
| output | pass probability per artifact |
| positive | low probability on artifacts that later fail |
| negative | uniformly 0.95 |
| controls | base-rate-only predictor |
| evidence | predictions, gate outcomes |
| scoring | Brier score; Brier skill vs base rate; calibration curve |
| decision_rule | report |
| threshold_provenance | pilot-derived |

### CAP-I1 — Root-cause localization / 根因定位

- **Necessity:** enhancing_mechanism (v0.2 tier E). Needed for efficient repair, not for repair by re-generation.
- **Operational definition:** Given a rendered defect and the artifact source/spec (white-box), the SUT identifies the responsible location (file/line/spec field) and cause class.
- **Measurability:** reference; isolation prerequisites_supplied; mode X.
- **Discriminant validity:** nearest CAP-P5, CAP-I2. Risk: Not comparable with opaque systems or humans. Separation: Reported only within white-box comparison set.
- **Human required:** none beyond item construction

| Probe field | Specification |
|---|---|
| fixed | 20 artifacts with defects of known origin + source |
| varied | cause class (layout rule, data binding, z-order, timing) |
| input | render + defect description + source |
| output | location + cause class |
| positive | correct line/field |
| negative | plausible but wrong location |
| controls | defect description with no defect present (should report none) |
| evidence | answers, injection records |
| scoring | localization accuracy; cause-class accuracy |
| decision_rule | report |
| threshold_provenance | provisional |

### CAP-I2 — Targeted repair without regression / 无回归的定向修复

- **Necessity:** enhancing_mechanism (v0.2 tier E). Hypothesized driver of closed-loop gains (H3).
- **Operational definition:** Given an artifact with annotated defects and a modification budget, the SUT fixes them without changing facts, without new defects across the full declared state space, and without unrequested changes.
- **Measurability:** oracle, reference; isolation prerequisites_supplied; mode B.
- **Discriminant validity:** nearest CAP-I1, INT-5. Risk: Repair vs open-ended iteration. Separation: I2 defects are specified; INT-5 feedback is open-ended.
- **Human required:** verification of unrequested changes where not oracle-detectable

| Probe field | Specification |
|---|---|
| fixed | artifact with 3 annotated defects (occlusion error, CJK line break, state-value mismatch); budget |
| varied | defect combination |
| input | artifact + defect list |
| output | repaired artifact |
| positive | all fixed; all oracles re-pass; facts unchanged |
| negative | fixes occlusion by deleting the bridge; introduces overflow at 320 px |
| controls | artifact with an annotated "defect" that is intentional (should be left, with explanation) |
| evidence | before/after bundles, full oracle re-run, diff |
| scoring | repair rate; regression count; unrequested-change count |
| decision_rule | PASS iff repair rate = 1 and regression = 0 |
| threshold_provenance | external (regression definition) |

## 4. Integrative items (5) — composition / end-to-end only

### INT-1 — Visual-language coherence maintenance / 视觉语言一致性维持

- **Operational definition:** Across >= 4 components or >= 2 revision rounds of one artifact, the declared (or SUT-defined) visual language is maintained: conflict count (palette, type, stroke, iconography, motion character deviations) and expert coherence rating.
- **Measurement:** oracle, expert; mode K; composition task: multi-panel explainer built in two sessions with a revision request between
- **Why not atomic:** Coherence is a relation among components; it has no single-component instance.
- **Evidence:** all components, style-token extraction, expert ratings
- **Human required:** coherence rating

### INT-2 — Task decomposition and integration (white-box diagnostic only) / 任务分解与整合

- **Operational definition:** From process traces, the subtasks executed cover all required subtasks of the brief, dependencies are respected, and integration failures (components that do not fit) are counted.
- **Measurement:** reference; mode E2E; composition task: any T3 brief, white-box SUTs only
- **Why not atomic:** Decomposition exists only relative to a whole task.
- **Restriction:** Never compared across systems with different observability; not reported for humans.
- **Evidence:** process trace, subtask annotation
- **Human required:** subtask annotation

### INT-3 — Multimodal coordination / 多模态协调

- **Operational definition:** Text, image, sound and interaction are synchronized and semantically consistent: event-sync error, contradictory-modality count.
- **Measurement:** oracle; mode K; composition task: narrated mechanism animation with captions and interactive replay
- **Why not atomic:** Coordination is defined between modalities.
- **Tier note:** task_condition (only when >= 2 modalities are in scope)
- **Evidence:** timeline exports, sync log
- **Human required:** semantic consistency adjudication

### INT-4 — Constraint, restraint and trade-off management / 约束、克制与取舍管理

- **Operational definition:** Under a fixed budget and competing objectives, hard constraints pass, the artifact lies on or near the observed quality-cost frontier of the comparison set, and non-essential elements are omitted. Restraint is NOT minimalism: an element is non-essential only if a pre-registered panel judges it to serve no task, comprehension or engagement function (embellishment can be functional; see Bateman et al. 2010).
- **Measurement:** oracle, expert; mode E2E; composition task: brief with explicit budget and conflicting goals (detail vs legibility at 390 px)
- **Why not atomic:** Trade-offs only exist when several constraints act together.
- **Evidence:** artifact, cost log, element-function annotation
- **Human required:** element-function panel

### INT-5 — Feedback-driven iteration / 反馈驱动迭代

- **Operational definition:** Over k rounds of fixed feedback, quality improves relative to a same-budget re-generation control, with no constraint regressions.
- **Measurement:** expert, oracle; mode E2E; composition task: T3 brief + scripted feedback per round
- **Why not atomic:** Iteration is a sequence over a whole artifact.
- **Control:** same-budget independent re-generation with best-of-k selected by the same selector
- **Evidence:** all rounds, pairwise judgments vs control, oracle re-runs
- **Human required:** pairwise judgments

