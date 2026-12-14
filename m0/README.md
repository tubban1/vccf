# VCCF M0 — Methodology package
## M0 阶段方法论文件包

**Date:** 2026-12-14 · **Status:** research specification, not adopted, not reviewed by humans, no experiments run.

This folder adds M0 work on top of the preserved v0.1 draft, independent review, v0.2 proposal and 48-ID mapping in the repository root. None of those records is modified; v0.2 is amended only through the numbered amendments A1–A20 in the M0 specification.

| File | Purpose |
|---|---|
| [VCCF-M0-research-specification.md](VCCF-M0-research-specification.md) | Second-round review of H0–H6; amendments A1–A20 to v0.2; overlap analysis; dependency-graph semantics; boundaries of Framework / Assessment / Benchmark / Engineering Guide; conclusions that require humans; M0 exit criteria |
| [vccf-capability-protocol.yaml](vccf-capability-protocol.yaml) | Source of truth: operational definition, necessity, measurability, discriminant risks and minimal probe (fixed, varied, input, output, positive, negative, controls, evidence, scoring, decision rule, threshold provenance) for 38 capabilities + 5 integrative items |
| [VCCF-M0-capability-measurement-protocol.md](VCCF-M0-capability-measurement-protocol.md) | Human-readable rendering of the protocol (generated; do not edit by hand) |
| [vccf-dependency-graph.yaml](vccf-dependency-graph.yaml) | Production graph (necessary / task / enhancing edges, each with a test), capability → gate/attribute/outcome predictions, measurement prerequisites |
| [VCCF-M0-pilot-design.md](VCCF-M0-pilot-design.md) | Pilot P-1: does atomic performance predict final artifact quality? Pre-registration-ready design, analysis and decision rules |
| [VCCF-M0-governance.md](VCCF-M0-governance.md) | Roles, independent review, hidden test-set custody, reproducibility levels, COI, claims policy |
| [VCCF-M0-open-questions.md](VCCF-M0-open-questions.md) | 37 questions to be resolved by data, humans, literature, governance or engineering, with blocking milestone |
| [tools/render_protocol.py](tools/render_protocol.py) | Regenerates the protocol document and checks consistency across protocol, dependency graph and v0.2 mapping (requires PyYAML) |

```bash
python3 m0/tools/render_protocol.py
```

中文说明：本目录在保留 v0.1、独立审查、v0.2 提案和能力映射原文的基础上，新增 M0 阶段的研究规范、能力测量协议、依赖图谱、先导实验设计、治理规范和待验证问题清单。所有内容均为待人类评审与实验检验的研究规范，不包含任何实验结果。
