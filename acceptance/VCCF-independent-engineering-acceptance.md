# VCCF — Independent Engineering Acceptance
## VCCF 独立工程验收

**Baseline:** VCCF `5eac2b88e67f434480262bf9187e2815a0afa37b` · product `451afe1bc5e9c7b49bf7f53efc54313b416349db` (v0.30.7) · 2026-12-14
**Reviewer:** Claude (Opus 5.5), AI engineering acceptance. **This is not a human scientific review.**
**Conflict of interest:** the reviewer drafted VCCF v0.2 and the M0 package. Every judgement below about M0 definitions is self-review and cannot close M0. Judgements about P-0 tooling, the evidence contract and runs are based on code and evidence that the reviewer re-executed.
**Evidence:** `/Volumes/public/projects/vccf-acceptance-evidence-20261214/acceptance-evidence-20261214.tar.gz`, SHA-256 `f044953757b78e292418a5a455ae207e3bb631006bd122efd40f1d8c058f34a9`. Machine-readable results: [acceptance-test-results.json](acceptance-test-results.json). Per-capability status: [capability-evidence-matrix.yaml](capability-evidence-matrix.yaml).

---

## 1. Decisions

| Milestone | Decision | Basis |
|---|---|---|
| **M0** methodology | **CONDITIONAL ACCEPT** (engineering package) | 43 protocols, graph and generator are structurally consistent; protocol rendering and plan checks re-run green. Scientific acceptance is impossible: no human methods or design review, and the author is the reviewer. |
| **P-0** feasibility | **REJECT** (as completed) | 0/72 planned cells were run through the registered runner. Six atomic probe families have no item banks. No raters. This acceptance ran a 10-cell exploratory slice through a substitute channel, which shows the chain *can* run; it is not P-0. |
| **M1** capability measurement | **REJECT** | No item bank exists for any of the 43 items. No item is VERIFIED. 11 X-mode items cannot run without a fixed realizer. |
| **M2** attribution / prediction | **REJECT** | None of cross-model matched budget, prompt transplant, mechanism ablation or predictive validity has been executed under registration. This slice is n=1 brief and unmatched. |

Research adapter and creative-engine decisions are in [HMI-independent-engineering-acceptance.md](HMI-independent-engineering-acceptance.md).

---

## 2. What was actually run

| Run | Result | Independently re-executed? |
|---|---|---|
| Evidence archive SHA-256 | matches `88b57d…6eb6f9` | yes |
| `p0/tools/check_plan.py` | PASS (6 briefs, 6 probe families, 72 IDs) | yes |
| `m0/tools/render_protocol.py` | consistency checks pass; generated file unchanged | yes |
| `p0/tools/check_observations.py` on archived observations | 21/21 checks, 5/5 controls | yes |
| same checker on a **fresh** observation run of a clean build | 21/21, 5/5 | yes (new run) |
| Independent browser probes (own script, no product imports) | 45 PASS, 3 FAIL, 3 WARN | new |
| Exploratory P-0 model slice: P0-S1, 2 models × 5 arms | 10/10 cells RECORDED | new |

---

## 3. Findings

Severity: **P0** blocks the milestone or any claim; **P1** must be fixed before the next milestone; **P2** fix in course; **P3** minor.

### P0

**V-P0-1 No measurement instrument exists yet for any of the 43 capabilities.**
- *Evidence:* the protocol YAML defines probes, but no item, label set, threshold calibration or positive/negative/clean control set exists. `check_observations.py` is a fixture checker, and its docstring says so.
- *Impact:* every capability claim is unsupported. M1 cannot start.
- *Fix:* author item banks for the six P-0 families first (R1, R2, R3, R4, R5, P5), then for the remaining oracle items. Each bank needs independent labels and provenance-tracked thresholds.
- *Acceptance criteria:*
  - ≥ 20 items per family, including ≥ 5 clean controls and ≥ 5 injected-defect negatives.
  - Labels authored by someone other than the SUT developer.
  - The oracle's false-positive and false-negative rates are reported on a held-out calibration split.

**V-P0-2 The model-execution channel is neither available nor clean.**
- *Evidence:*
  - `claude auth status` reports `loggedIn:false`, so the registered runner `run_model_slice.mjs` is still BLOCKED.
  - The substitute channel used here (Claude desktop subagents) resolved to `claude-sonnet-5-5` and `claude-haiku-5-5`. However, each call carried about 77k cached tokens of host system prompt and user CLAUDE.md, and reported no cost.
  - One cell called a host monitoring tool that only the user's CLAUDE.md instructions ask for.
- *Impact:*
  - Host instructions contaminate the cross-arm comparison.
  - Budget matching is impossible without cost and with uncontrolled context.
  - Results are not portable to other providers.
- *Fix:* run through a provider API with a pinned model ID, an empty or controlled system prompt, provider-reported usage and cost, and an allow-listed tool manifest enforced by the harness.
- *Acceptance criteria:*
  - Re-run of this slice records exact model IDs, input/output tokens and cost per call.
  - Zero non-permitted tool calls.
  - Identical system context across arms.

**V-P0-3 No independent human review or registration.**
- *Evidence:* every field in `REVIEW-AND-REGISTRATION.md` is still pending. The reviewer of M0 is its author.
- *Impact:* M0 cannot close, and no study is confirmatory.
- *Acceptance criteria:*
  - Methods and information-design reviewers with no SUT role sign findings.
  - An evaluation lead and a holdout custodian are named.
  - A time-stamped registration exists.

### P1

**V-P1-1 The fixture oracle produces false success on real defects.**
- *Evidence:*
  - `temporal()` checks the transform matrix values of `series`/`header` at t=2 and t=4, and `geometry()` checks finiteness and page overflow.
  - Neither checks containment, overlap or rendered text size.
  - In the timeline fixture, `series` leaves its frame `border1` and overlaps the neighbouring panel between t = 1.5 and 6.5 s at all widths (up to 7,143 px² at 1440). It still passes 33/33 product checks and 21/21 VCCF checks.
  - The exported t=4 PNG visibly shows the chart axis crossing into the right panel.
- *Fix:* add containment/overlap over sampled time, a minimum rendered text size per viewport, and value-to-geometry checks for data marks.
- *Acceptance criteria:* the new checks FAIL the current timeline fixture and PASS a corrected fixture.

**V-P1-2 The fault-injection controls are self-referential.**
- *Evidence:* the five controls mutate exactly the fields the checker asserts (scrollWidth, a label string, one matrix value, pause time, narration).
- *Impact:* "5/5" shows that the checker code runs. It does not show that it detects realistic defects.
- *Acceptance criteria:* controls are injected in the *rendered page* (not in the JSON), are realistic (clipped label, overlap, wrong bar length, stuck control, wrong locale font), and are authored independently of the checker.

**V-P1-3 The evidence contract is too thin for model evidence.**
- *Evidence:* `vccf.evidence/0.1` requires no prompt hash, model ID, usage, permitted-tool manifest, actual tool trace, deviation list, random seed, or channel/system-context description. Its statuses lack NOT_RUN and NOT_APPLICABLE. The blocked record writes `estimatedCostUsd: 0` for calls that never authenticated, while policy says unknown means null.
- *Acceptance criteria:* schema 0.2 adds those fields, and a validator rejects a model bundle without them. This acceptance's `acceptance-test-results.json` modelSlice block is a working example.

**V-P1-4 The runner does not yet implement the arms that H2 and H3 require.**
- *Evidence:*
  - `run_model_slice.mjs` has native, repair and external arms only.
  - The external arm gives the model an experimenter-written condensed schema instead of the product's own guide/preflight loop, which under-represents the product.
  - No prompt-transplant or matched-budget regeneration arm exists.
  - `--max-budget-usd 0.08` may truncate outputs.
- *Acceptance criteria:* arms match this slice's design (native ×2, repair, transplant, product-with-own-tools), budgets are logged and matched within tolerance, and the run order is randomized.

**V-P1-5 The repair loop has no verification step.**
- *Evidence:* the repair arm returns the model's revision without re-rendering it. In this slice the Haiku repair fixed a real clipped column but introduced a 5 px horizontal overflow, and the model reported success without re-rendering.
- *Acceptance criteria:* the generic loop re-renders after each revision and records the regression delta; I2 is scored on that delta.

### P2

- **V-P2-1** Browser screenshots are not byte-reproducible across runs: 7 of 15 differ (6 timeline screenshots, which contain live animation and 3D, plus step-story 320 initial). The 6 PNG exports are byte-identical to the archive. Define a perceptual tolerance for R-E reproducibility.
- **V-P2-2** `check_plan.py` is structural only. That is fine for its purpose, but it must not be reported as a study check.
- **V-P2-3** Eleven X-mode capabilities depend on a fixed realizer that does not exist. Make the realizer an explicit, versioned M1 deliverable with its own R-family pass record.
- **V-P2-4** Definition gaps found during acceptance (self-review):
  - CAP-R1 should name rendered legibility and containment.
  - CAP-R5 should name continuous-time containment.
  - CAP-D3 has no anchor set.
  - CAP-P9 needs many items and independent P-labels to avoid circularity.
- **V-P2-5** The public site at vccf.world2.co is accurate but does not link M0, P-0 or this acceptance.

### P3

- **V-P3-1** The acceptance's own observer missed a clipped table column (false negative); it is recorded under self-corrections. The acceptance tooling needs the same positive/negative calibration it demands of VCCF.

---

## 4. Construct, dependency and confound review (M0)

- **Overlap:** the overlap table in M0 §2 still holds. The new overlap found here is R1 ↔ D5 on legibility; it is assigned to R1 (realization) to avoid double counting.
- **Circularity:**
  - No cycle in production edges; the checker verifies that every graph node resolves.
  - There is a *measurement* cycle risk: P5/P9 labels must not come from the same SUT or the same oracle used to score I2.
- **Confounds observed in practice:**
  - Host-context contamination (V-P0-2).
  - Arm-specific tool access: the HMI arm had 6–7 MCP calls; native had none.
  - Output-token budgets differed by up to 5× (1,464 vs 7,317).
  - These are exactly the H2 confounds M0 lists. The slice shows that they are large.
- **Does automation observe real capability?** Only partly:
  - Text bindings, state traversal and timing are observed in the real DOM.
  - Graphic correctness (bar length, containment, legibility) is not observed by any VCCF oracle.
  - "PASS" therefore means "evidence recorded and selected invariants hold", not "capability present".
- **Distinguishing statuses:** the repository correctly separates RECORDED, BLOCKED and NOT_RUN in prose. The JSON contract should enforce this (V-P1-3).

---

## 5. Exploratory P-0 model slice (real, unregistered)

- **Brief:** P0-S1, a fictional ferry comparison. It is public, so contaminated by definition.
- **Cells:**
  - `claude-sonnet-5-5`, `claude-haiku-5-5` × {native r1, native r2 (same-budget regeneration and repeat), prompt transplant (product guide text without product), Help Me Understand via its own MCP tools, generic render–observe–repair of native r1}.
  - All prompts were frozen and hashed before generation.
  - Every artifact was written directly by the model; observation was done by acceptance tooling.

| Cell | Out tokens | 320 px overflow | Min text px 320 / 768 | Fact regex (of 7) |
|---|---:|---|---|---|
| sonnet native r1 | 1,464 | no | 14.4 / 14.4 | 7 |
| sonnet native r2 | 2,265 | no | 8.6 / 13.6 | 7 |
| sonnet transplant | 1,602 | no | 13.6 / 13.6 | 6 |
| sonnet HMI | 4,268 | no | 6.5 / 15.8 | 5 |
| sonnet repair | 2,044 | no | 15.2 / 15.2 | 7 |
| haiku native r1 | 3,078 | no* | 14.4 / 14.4 | 7 |
| haiku native r2 | 2,737 | no | 5.8 / 13.8 | 7 |
| haiku transplant | 2,718 | yes | 14.4 / 14.4 | 7 |
| haiku HMI | 7,317 | no | 7.4 / 18.1 | 6 |
| haiku repair | 4,882 | yes (5 px) | 14.4 / 14.4 | 7 |

\* The screenshot shows a clipped table column that the observer missed.

**Descriptive observations only (n=1 brief, no blinding, no human rating, unmatched budgets):**

- All 10 artifacts preserve the numbers. Fact regexes are lexical, not semantic.
- Both HMI artifacts render text at 6.5–7.4 px at 320 px because the product scales the canvas. Of the 8 non-HMI artifacts, 6 kept minimum text ≥ 13.6 px at 320 px, but 3 of those 6 had overflow or clipping; 2 used inline SVG whose labels shrank to 5.8–8.6 px.
- The Haiku HMI artifact encodes no quantity graphically (text cards only). The other 9 use bars.
- Prompt transplant produced the most distinctive art direction in Sonnet (dark editorial palette). This is a single observation; it is not evidence about H2.
- Every artifact uses the same "two cards + bars + summary" template. None approaches editorial or award-level craft (see the creative roadmap).

These results support **feasibility only**: the five arms, provenance capture and real rendering work end to end. They support no capability, attribution or superiority claim.

---

## 6. Conclusions still without evidence

- Any of H0–H6.
- Any capability estimate.
- Rater reliability.
- Whether atomic performance predicts artifact quality (P-1).
- Whether the product adds value over native generation.
- Any claim about aesthetic level.
- Cross-provider generality.
- EVA-D/EVA-I generation by models (only fixtures were tested).

---

## 中文摘要

- **验收身份:** 本次为 AI 工程验收，不是人类科学评审。审核者本人起草了 v0.2 和 M0，存在利益冲突，因此 M0 只能有条件接受为工程文件包，科学上不能关闭。
- **里程碑结论:** M0 有条件接受；P-0、M1、M2 均拒绝。
- **P-0:** 72 个计划单元一个都没有正式运行。六类原子探针没有题库。
- **M1:** 43 项能力中没有任何一项达到 VERIFIED。11 项 X 模式能力缺少固定实现器，无法运行。
- **检查器虚假成功:** 现有检查器对时间轴面板越界这一真实缺陷给出了 PASS；故障注入对照只修改检查器自己断言的字段，属于自证。
- **证据契约:** 证据契约缺少模型溯源字段。
- **探索性模型实验:** 本次通过桌面子代理通道完成了 10 个真实模型单元，模型为 claude-sonnet-5-5 和 claude-haiku-5-5。这只证明实验链路可行。该通道受宿主提示词污染，没有成本数据，各臂预算也不匹配，不能支持任何能力或归因结论。
