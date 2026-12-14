# Help Me Understand — Independent Engineering Acceptance
## Help Me Understand 独立工程验收

**Product:** `451afe1bc5e9c7b49bf7f53efc54313b416349db`, v0.30.7 · **Date:** 2026-12-14 · **Reviewer:** Claude (Opus 5.5), AI engineering acceptance, not a human design review.

**Method:**
- Built from `git archive 451afe1` into a clean directory, then `npm ci` and `npm run build`. The product checkout was not modified.
- Local server on 127.0.0.1:4182 with `VISUAL_ENABLE_LOCAL_RENDER=1`, `VISUAL_ENABLE_RENDER_WORK=1` and system Chrome 159.0.8154.58.
- The deployed page at help-me-understand.world2.co is byte-identical to this build (SHA-256 prefix `98d23936…`). The production MCP reports 0.30.7; only a read-only `initialize` was sent to production.

**Evidence:** see the archive and [acceptance-test-results.json](acceptance-test-results.json).

---

## 1. Decisions

| Item | Decision | Basis |
|---|---|---|
| **Research adapter** (`evaluation/vccf/`) | **CONDITIONAL ACCEPT** | Captures real MCP results and real PNG exports with hashes. Bundles verify, tamper is rejected, unknowns stay null. Exports are byte-reproducible. Conditions: H-P1-3, H-P1-4, H-P1-5. |
| **Product as tested SUT for fixture rendering / state** | **CONDITIONAL ACCEPT** | State, timing, step and input-validation behaviour verified independently. Two real rendering defects (H-P1-1, H-P1-2) must be fixed. |
| **Advanced creative engine** | **REJECT** | No evidence of professional-level output. Model-driven HMI artifacts were simpler than native output and illegible at 320 px. Rich engines exist in code, but that is not evidence of capability (see roadmap). |

---

## 2. Claimed vs independently reproduced

| Claim | Reproduced | Assessment |
|---|---|---|
| Product regression 275/275 | **275/275**, 0 fail (clean build) | True, but `npm test` covers only `test/*.test.mjs`. The 40 browser/protocol scripts are outside it. |
| PNG export 6/6 | **6/6**, byte-identical to archive | True. t0≠t4 (3.0% of pixels changed), explorer initial≠changed (2.5%), and decoded values match (Revenue 120 / Costs 60 / Profit 60 / Margin 50%). |
| Browser configurations 12 | **12** | True |
| Browser checks 33/33 | **33/33** | True but weak: the checks pass a visible overlap defect and an illegible 320 px layout. |
| Interaction states 123/123 | **123/123** | True but narrow: one slider, aria-label text only. |
| VCCF recompute 21/21 | **21/21** on archive and on fresh run | True but weak (see VCCF V-P1-1). |
| Fault controls 5/5 | **5/5** | True but self-referential (VCCF V-P1-2). |
| Browser errors 0 | **0** (also 0 in every independent probe session that recorded page errors) | True |
| Research adapter unit tests | **6/6** | True. The tests use a stub PNG header, so they test evidence logic, not rendering. |
| MCP protocol | `test/protocol.mjs` and `test/protocol-modern.mjs` exit 0 | True |

---

## 3. Independent tests (own harness, no product imports)

Totals: **45 PASS, 3 FAIL, 3 WARN.**

- **Explorer:**
  - 81-state Revenue × Costs grid × 2 widths: all text correct.
  - Margin at zero revenue shows "—%", not NaN/∞.
  - 200/25 gives 87.5%.
  - ArrowRight moves 100 to 105 and profit to 35.
  - "Reset inputs" restores 100/70.
- **Step story:** all 3 declared steps reachable. Back is disabled at the start. Visible element sets differ per step.
- **Timeline:**
  - Playback rate 0.982–0.998×.
  - Stops at 8.0 s with repeat off.
  - Seek is correct at 17 points.
  - No page errors.
- **Fault injection:** all 12 malformed inputs are rejected with explicit messages. They include duplicate IDs, out-of-canvas, negative size, unknown kind, NaN, ghost timeline track, frame beyond duration, element moved out of canvas, unknown formula variable, initial outside range, binding to a missing element, and an empty document. Errors propagate as `isError` or JSON-RPC errors.
- **render_work:**
  - Time on a stepped story gives an explicit error.
  - Time 99 on the timeline gives "outside rendered timeline".
  - Time 4 returns an image.

**Self-corrections** (kept in the evidence as `independent-v1-SUPERSEDED-test-bugs`):
- Two initial FAILs (keyboard at 320, reset) were timing bugs in my harness.
- Three render probes errored because my server lacked `CHROME_PATH`. Two of those were wrongly scored PASS, a false success in the acceptance harness itself.
- All five were corrected and re-run.

---

## 4. Findings

### P1

**H-P1-1 Animated content leaves its frame.**
- *Evidence:*
  - In the official timeline fixture, the `series` track moves the chart from x=37 to x=95 (canvas units).
  - Its right edge reaches 585 while its frame `border1` ends at 540 and the next panel `border2` starts at 560.
  - The overlap is visible at t = 1.5–6.5 s at 320/768/1440 and in the exported `t4.png`, where the axis and gridlines cross into "Exact marks".
  - The validator only checks "fit canvas".
- *Fix:* add a containment/overlap check for keyframed elements against their declared container and siblings over sampled time, and correct the fixture.
- *Acceptance criteria:* the acceptance probe `timeline-*-animated-element-stays-in-frame` passes at all widths, and a deliberately exiting keyframe produces a quality warning or rejection.

**H-P1-2 No mobile layout for brief and story.**
- *Evidence:*
  - At 320 px the whole canvas is scaled to 0.27–0.33×. Declared 12–18 px text renders at roughly 3–7 px.
  - In the model slice, both HMI artifacts had a minimum of 6.5–7.4 px at 320 px.
  - The "no horizontal overflow" check passes because of the shrinking.
- *Fix:* responsive reflow or an authored narrow layout, plus a minimum-rendered-text check in the suite.
- *Acceptance criteria:* at 320 px, body text ≥ 12 px and labels ≥ 10 px rendered, with no overflow, for all four fixture types and for model-authored briefs.

**H-P1-3 Sampled states are not verified in exports.**
- *Evidence:* the adapter records `observedState: null` for every export sample, and the export path does not read back the displayed time or values.
- *Fix:* return the displayed state from `renderWork` (timeline time, slider values, step index) and compare it with the request.
- *Acceptance criteria:* a mismatch is recorded as ERROR.

**H-P1-4 Stepped stories cannot be exported beyond the first frame.**
- *Evidence:* `renderWork` supports `time` (timeline only) and `values`, but not a step index.
- *Assessment of the earlier story-export failure:* the fix correctly turns a mis-specified test request (continuous time on a stepped story) into an explicit error, and the fixture was corrected. It was a test error, not a product rendering bug. A real gap remains: steps 2..N cannot be exported or evidenced.
- *Acceptance criteria:* `render_work` accepts `step`. Exports of every step differ and match the browser narration.

**H-P1-5 Browser and protocol suites are not part of the regression gate.**
- *Evidence:* 40 `*-browser.mjs`/`protocol*.mjs` scripts sit outside `npm test`, so "275/275" excludes every real-browser test.
- *Acceptance criteria:* a single CI command runs unit, protocol and browser suites with pinned Chrome and fails on any of them.

### P2

- **H-P2-1** The guidance shapes outputs toward minimalism. The `create_brief` guide forbids conventional charts without a `chartDecision`. With that guidance, Haiku produced text-only cards with no quantitative encoding, while all native and transplant artifacts used bars. This is one observation and needs a controlled test: the guide may suppress appropriate encodings.
- **H-P2-2** Font enums reject common values such as `"sans"`. The model recovered after one failed call, but this costs budget. Accept common aliases or return the allowed set in the error.
- **H-P2-3** Product `quality.warnings` caught a duplicate title but not 320 px legibility or animated overlap. Warnings should cover the same oracles as H-P1-1 and H-P1-2.
- **H-P2-4** Browser screenshots are not byte-stable for animated or 3D content (6 of 7 differing files are timeline screenshots). Use a perceptual-diff tolerance in evidence.

### P3

- **H-P3-1** The research adapter's README is accurate about its limits. Keep it synced with schema 0.2 once VCCF updates the contract.

---

## 5. Model, token, cost and budget records

- **Fixture runs:** model, tokens and cost are correctly null.
- **The adapter does not record model provenance.** By design, that belongs to an independent orchestrator. This acceptance's slice shows what the orchestrator must record: model IDs from transcripts, per-call tokens, tool-call list, deviations and prompt hashes.
- **Cost:** unavailable in this channel; recorded as null, not 0.
- **Arm budgets differed sharply.** HMI used 4,268–7,317 output tokens and 6–7 MCP calls; native used 1,464–3,078 tokens.

---

## 中文摘要

**复现情况:** ChatGPT 报告的 8 个数字全部独立复现，但其中多项是弱检查或窄检查。

**本轮发现的真实产品缺陷:**
- **(1) 时间轴动画越界:** 官方时间轴样例中，动画图表在 1.5–6.5 秒内越出所属面板，与相邻面板重叠。33/33 产品检查和 21/21 VCCF 复算都给出了 PASS，属于虚假成功。
- **(2) 320px 文字不可读:** 静态作品和故事在 320px 下整体缩放，文字只有约 3–7px，不可读。"无横向溢出"检查因画面被缩小而通过。

**Story 导出问题:**
- 上一轮的失败是测试请求错误，修复正确。
- 仍存在真实缺口：逐页故事无法导出第 2 页及之后的页面。

**其他:**
- 导出时没有回读实际显示的状态（`observedState` 始终为 null）。
- 浏览器测试不在 `npm test` 中。

**结论:** 研究适配器有条件接受；高级创作引擎拒绝。
