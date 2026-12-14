# Creative engine — capability gaps and upgrade roadmap
## 高级创作引擎：能力缺口与升级路线

**Decision: REJECT** as an advanced creative engine at 451afe1.

The target is professional editorial and creative-coding quality, of the kind seen in the best data-journalism and award-level interactive work. Calling D3, GSAP, Three.js, p5 or shaders is treated as *tool availability*, not capability.

Evidence levels used: **E0** code exists; **E1** renders on fixtures; **E2** produced from a real model brief; **E3** stable across briefs and models; **E4** judged high-quality by calibrated human experts. This acceptance reached at most **E2**, on one static brief.

## 1. Gap table

| Area | Highest evidence reached | What is real | Main gap |
|---|---|---|---|
| Art direction | E2 (weak) | `art.paper/ink/font` palette fields; artboard grammar | The model-authored briefs show default-looking palettes and generic cards. No art-direction concept, references or moodboard step. CAP-D3 has no anchors. |
| Visual composition | E1–E2 | Canvas coordinates, board layout, preflight overlap estimates | No grid or hierarchy system that reflows. Composition fails at 320 px (whole-canvas scaling). Animated elements can leave their frame. |
| Typography | E1 | Font enum (system/serif…), sizes | No typographic scale, measure or line-length control, and no responsive type. 6.5–7.4 px minimum at 320 px. Narrow enum (rejects "sans"). |
| Colour system | E1 | Tones and palette fields | No contrast oracle run, no palette generation with semantic roles, no colour-blind check in the loop. |
| Illustration | E0–E1 | symbol/vector/brush/organic-art modules | No model-brief evidence. Fixtures use simple boxes and icons. |
| Generative graphics | E0–E1 | generative-forms, art-fields, particles, shader-field (WebGL2 + CPU fallback per repo history) | Not exercised by any model brief. No control of output variety or seeding in evidence. |
| Creative coding | E0 | Engines bundled (p5, konva, three, echarts, gsap, roughjs) | The model cannot author code in product mode; it is confined to the schema. Expressivity is capped by the schema, not by the libraries. |
| Spatial construction | E1 | three.js scene in fixtures | The 3D grid is clipped at the panel bottom in fixture exports; no spatial correctness probe exists. |
| Motion design | E1 | Keyframe timeline, play/pause/seek/rate verified | Only linear keyframes in evidence. No easing or choreography evidence. Containment defect. No motion-quality rating. |
| Interactive discovery | E1 | Explorer formulas, bindings, reset, keyboard: verified | One-formula fixture. No model-authored explorer. No evidence of insight-producing interaction design (needs audience study). |
| Visual criticism | E2 (anecdotal) | Product quality warnings (overlap, duplicate title); models can read screenshots | Warnings missed legibility and animated overlap. Model critique found a real defect once and introduced a regression once. |
| Render–observe–repair | E2 (n=2) | Product preflight loop used by models; generic repair arm ran | No mandatory re-render after repair. Product loop observes geometry estimates, not pixels at target viewports. |
| Originality | none | — | All 10 slice artifacts use one template ("cards + bars + summary"). There is no originality measure and no variety across runs. |
| Craftsmanship | none | — | No expert rating. Exports are deterministic, which is a positive engineering property. |

**Main bottlenecks, in order:**
1. No responsive composition. Every artifact is a fixed canvas scaled down.
2. The schema limits expressivity, so the bundled engines cannot be reached creatively by a model.
3. The critique loop has no pixel-level, multi-viewport oracle.
4. There is no art-direction stage.
5. There is no human quality measurement to steer by.

## 2. Roadmap

Each stage needs a frozen baseline, an isolated intervention and the P-0/P-1 comparison arms. Product changes must be justified by measured failures, never by VCCF relaxation.

| Stage | Intervention | Exit evidence |
|---|---|---|
| C0 Foundations | Fix H-P1-1, H-P1-2 and H-P1-4. Add oracles for containment, min text and value→geometry. Run the full CI gate. | Oracles pass on fixtures and on ≥ 6 model briefs at 320/768/1440 |
| C1 Responsive composition | Layout grammar with grid, hierarchy, breakpoints and type scale; authored narrow layout | Model-authored briefs legible at 320 px in ≥ 95% of P-0 cells; no regression at 1440 |
| C2 Art-direction stage | Explicit direction object (concept, references, palette roles, type pairing, motion character) produced before layout, with critique against it | Blind pairwise experts prefer C2 over C1 on held-out briefs, with reliability reported |
| C3 Expressive escape hatch | Sandboxed, validated code or marks for generative and creative-coding elements (seeded, deterministic export) within safety limits | Generative briefs produce varied outputs per seed. Experts rate originality above the template baseline. |
| C4 Pixel critique loop | Multi-viewport render → defect detection (calibrated P5) → targeted repair → mandatory re-render with regression check | I2 regression rate measured below threshold on an injected-defect bank |
| C5 Motion and interaction craft | Easing and choreography primitives, scroll-linked narrative, explorables authored from briefs | Audience study for D7/D8 (comprehension, task success) alongside expert craft ratings |
| C6 Calibrated quality steering | Expert Bradley–Terry ratings as a development signal (not a single score) | Repeatable ranking; transfer to held-out briefs |

## 中文摘要

**结论:** 拒绝作为"高级创作引擎"验收。

**能力现状:**
- 现有能力最多达到 E2：基于一个真实模型简报生成，样本极少。
- D3、GSAP、Three.js、着色器等只证明"代码存在"，不证明具备创作能力。

**主要瓶颈（按顺序）:**
1. 没有响应式构图：作品是固定画布整体缩小。
2. Schema 限制了模型的表达力，模型无法真正用上已打包的渲染引擎。
3. 批评循环缺少像素级、多视口的检测。
4. 缺少艺术指导阶段。
5. 缺少人类审美评分作为调整依据。

**升级路线:** 按 C0–C6 推进，每一阶段都需要冻结基线和对照实验来证明提升。
