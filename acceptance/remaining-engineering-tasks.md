# Remaining engineering tasks — dependencies and priority
## 剩余工程任务（依赖与优先级）

Derived from findings in the two acceptance reports. IDs refer to those reports (V-* = VCCF, H-* = product). "Done when" is the acceptance condition. Nothing here changes VCCF standards to fit the product.

## Dependency graph

```
T1 clean model channel ──┬──> T6 P-0 full run (72) ──> T9 P-1 registration ──> M2
                         │                    ^
T2 evidence schema 0.2 ──┘                    │
T3 oracle upgrade (containment, legibility, ──┤
   value→geometry, rendered fault injection)  │
T4 item banks P-0 families + calibration ─────┤──> T8 M1 item banks (all oracle items)
T5 fixed realizer (for 11 X-mode items) ──────┘          ^
H1 timeline containment fix ─┐                           │
H2 mobile layout / legibility├─> H5 full CI gate ─> frozen product baseline for T6
H3 observed-state readback ──┤
H4 per-step export ──────────┘
T7 human roles + registration (independent of engineering; blocks T6 as formal, T9, any claim)
```

## Priority order

| # | Task | Priority | Depends on | Done when |
|---|---|---|---|---|
| T1 | Provider-API model runner: pinned IDs, controlled system prompt, harness-enforced tool allow-list, usage and cost per call | P0 | — | The slice in this acceptance re-runs with exact IDs, tokens and cost, zero non-permitted calls and identical system context across arms |
| T7 | Name methods and design reviewers, evaluation lead and holdout custodian; COI declarations; registration record | P0 | — | `REVIEW-AND-REGISTRATION.md` signed and time-stamped |
| T4 | Item banks for P0-A1..A6, with clean controls and injected negatives; independent labels; oracle FP/FN on a calibration split | P0 | T3 | ≥ 20 items per family; calibration report published |
| T2 | `vccf.evidence/0.2`: prompt hash, model ID, usage, cost (nullable), permitted vs actual tools, deviations, seed, channel context, NOT_RUN/NOT_APPLICABLE; validator | P1 | — | Validator rejects incomplete model bundles; adapter and runner emit 0.2 |
| T3 | Oracle upgrade: time-sampled containment/overlap, min rendered text per viewport, value→geometry for data marks, page-level realistic fault injection | P1 | — | The current timeline fixture FAILs, a corrected one PASSes, and ≥ 5 realistic injected defects are detected with clean controls accepted |
| H1 | Product: keyframe containment validation/warning; fix fixture | P1 | T3 (oracle) | Acceptance probe passes at 320/768/1440 |
| H2 | Product: mobile reflow or narrow layout for brief/story | P1 | — | ≥ 12 px body / ≥ 10 px labels rendered at 320 px with no overflow, for fixtures and model-authored briefs |
| H3 | Product: `renderWork` returns displayed state; adapter fills `observedState` | P1 | — | Mismatched state is recorded as ERROR in a test |
| H4 | Product: `render_work` `step` parameter | P1 | — | Exports of every step are distinct and match narration |
| H5 | Single CI gate: unit + protocol + browser, pinned Chrome | P1 | H1–H4 | One command; failure in any suite fails the gate |
| T5 | Fixed realizer for X-mode probes, versioned, with its own R-family pass record | P1 | T3, T4 | Realizer passes R1–R5 banks; version frozen |
| T6 | Full P-0: 2 pinned models × {native ×2, transplant, generic render–observe–repair *with re-render verification*, product-with-own-tools} × 6 briefs × 2 runs; matched budgets; randomized order; anonymized artifacts | P1 | T1, T2, T3, H5 | All cells RECORDED, BLOCKED or ERROR with reason; budgets logged and matched within tolerance; feasibility report |
| T8 | M1 item banks for all oracle-measurable items; human reference labels for reference items | P1 | T4, T5, T7 | Each item has bank, controls, reliability and threshold provenance |
| T9 | P-1 registration and execution | P1 | T6, T7, T8 | Pre-registered; analysis code frozen |
| T10 | Expert pairwise rating pipeline (Bradley–Terry), rater calibration on development items | P1 | T7 | Agreement reported before any aesthetic claim |
| T11 | VCCF site: link M0, P-0, acceptance; keep "not validated" banner | P2 | — | Pages live |

**Parallelizable now:** T1, T2, T3, T7, H2, H3 and H4 have no mutual dependencies.

## 中文

- **最优先 (P0):**
  - T1：干净、可固定版本的模型通道。
  - T7：人工评审角色与预注册。
  - T4：P-0 六类题库与校准。
- **产品修复:** H1–H4 为四个产品修复，完成后由 H5 并入统一 CI。
- **P-0 正式运行:** 需要 T1、T2、T3 和 H5 全部完成。
- **M1 与 P-1:** M1 依赖 T4、T5 和 T7；P-1 依赖 P-0 和 M1。
