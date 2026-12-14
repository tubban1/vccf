#!/usr/bin/env python3
"""Render m0/vccf-capability-protocol.yaml into VCCF-M0-capability-measurement-protocol.md
and check cross-file consistency. Requires PyYAML. Usage: python3 m0/tools/render_protocol.py
"""
import sys, pathlib, yaml
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parents[2]
M0 = ROOT / "m0"
proto = yaml.safe_load((M0 / "vccf-capability-protocol.yaml").read_text())
graph = yaml.safe_load((M0 / "vccf-dependency-graph.yaml").read_text())
mapping = yaml.safe_load((ROOT / "vccf-capability-mapping.yaml").read_text())

caps, ints = proto["capabilities"], proto["integrative"]
errors = []
# 1. coverage against v0.2 targets
v02c, v02i = set(mapping["targets"]["capabilities"]), set(mapping["targets"]["integrative"])
if {c["id"] for c in caps} != v02c: errors.append("capability set differs from v0.2 targets")
if {i["id"] for i in ints} != v02i: errors.append("integrative set differs from v0.2 targets")
# 2. probe completeness
req = ["fixed","varied","input","output","positive","negative","controls","evidence","scoring","decision_rule","threshold_provenance"]
for c in caps:
    miss = [k for k in req if not c["probe"].get(k)]
    if miss: errors.append(f"{c['id']} probe missing {miss}")
    if mapping["targets"]["capabilities"][c["id"]]["tier"] != c["tier"]:
        errors.append(f"{c['id']} tier differs from v0.2 mapping")
# 3. graph ids resolve
known = v02c | v02i | {"NFR-1","NFR-2","NFR-3"}
def ids(x): return x if isinstance(x, list) else [x]
for e in graph["production_edges"]:
    for n in ids(e["from"]) + ids(e["to"]):
        if n not in known: errors.append(f"graph unknown node {n}")
for e in graph["drives_edges"]:
    for n in e["primary"] + e["secondary"]:
        if n not in known: errors.append(f"drives unknown node {n}")
tiers = graph["tier_summary"]
cls = {c["id"]: c["necessity"] for c in caps}
for k, v in tiers.items():
    for n in v:
        if n in cls and cls[n] != k: errors.append(f"{n} tier_summary {k} != protocol {cls[n]}")
if sum(len(v) for k, v in tiers.items() if k != "falsification_note" and isinstance(v, list)) != 43:
    errors.append("tier_summary does not list 43 items")

def esc(s): return str(s).replace("|", "/").replace("\n", " ").strip()
out = []
out.append("# VCCF M0 — Capability Measurement Protocol\n## 能力测量协议\n")
out.append("**Version:** m0.1 · **Date:** 2026-12-14 · **Generated from** `vccf-capability-protocol.yaml` by `tools/render_protocol.py` — edit the YAML, not this file.\n")
out.append("**Status:** proposed measurement procedures; nothing piloted; no threshold validated. English canonical; each capability carries its Chinese name.\n")
out.append("## 1. Measurement rules\n")
out.append("1. Every probe supplies its prerequisites externally and records them; failure must be attributable to the capability under test.\n2. Every item bank contains clean controls and at least one item where the correct response is to do less.\n3. Elicited (X) probes are scored through a fixed realizer that has passed its own fidelity check.\n4. Tool permissions are declared; results under different permissions are not pooled.\n5. Item scores are binary or ordinal; capability estimates are proportions or ordinal-model estimates with intervals. No cross-item weighted sums, no cross-capability totals.\n6. Outcome measures (audience) validate capabilities; they never constitute the capability score.\n7. Threshold provenance is recorded per probe; `provisional` thresholds cannot support public claims.\n")
out.append("中文摘要：探针须外部供给前置条件；题库必须含无缺陷对照与“少做才对”题目；引出式探针经已自检的固定实现者计分；声明工具权限且不同权限结果不合并；不设跨题加权和与跨能力总分；受众结果只作效度验证；暂定阈值不得用于公开声明。\n")
out.append("## 2. Overview\n")
out.append("| ID | Capability / 能力 | Necessity | Measurement (primary first) | Isolation | Mode |\n|---|---|---|---|---|---|")
for c in caps:
    m = c["measurement"]
    out.append(f"| {c['id']} | {c['name']} / {c['zh']} | {c['necessity']} | {', '.join(m['type'])} | {m['isolation']} | {m['mode']} |")
cnt = Counter(c["necessity"] for c in caps)
prim = Counter(c["measurement"]["type"][0] for c in caps)
out.append(f"\nNecessity counts: {dict(cnt)}. Primary measurement type counts: {dict(prim)}.\n")
out.append("## 3. Capability-layer items (38)\n")
for c in caps:
    p, m, d = c["probe"], c["measurement"], c["discriminant"]
    out.append(f"### {c['id']} — {c['name']} / {c['zh']}\n")
    out.append(f"- **Necessity:** {c['necessity']} (v0.2 tier {c['tier']}{'; ' + c['tier_note'] if c.get('tier_note') else ''}). {esc(c['necessity_argument'])}")
    out.append(f"- **Operational definition:** {esc(c['operational_definition'])}")
    out.append(f"- **Measurability:** {', '.join(m['type'])}; isolation {m['isolation']}; mode {m['mode']}.")
    out.append(f"- **Discriminant validity:** nearest {', '.join(d['nearest'])}. Risk: {esc(d['risk'])} Separation: {esc(d['separation_test'])}")
    out.append(f"- **Human required:** {esc(c['human_required'])}\n")
    out.append("| Probe field | Specification |\n|---|---|")
    for k in req:
        v = p[k]
        out.append(f"| {k} | {esc(', '.join(v) if isinstance(v, list) else v)} |")
    out.append("")
out.append("## 4. Integrative items (5) — composition / end-to-end only\n")
for i in ints:
    m = i["measurement"]
    out.append(f"### {i['id']} — {i['name']} / {i['zh']}\n")
    out.append(f"- **Operational definition:** {esc(i['operational_definition'])}")
    out.append(f"- **Measurement:** {', '.join(m['type'])}; mode {m['mode']}; composition task: {esc(i['composition_task'])}")
    out.append(f"- **Why not atomic:** {esc(i['why_not_atomic'])}")
    for k in ("restriction", "control", "tier_note"):
        if i.get(k): out.append(f"- **{k.replace('_',' ').capitalize()}:** {esc(i[k])}")
    out.append(f"- **Evidence:** {', '.join(i['evidence'])}")
    out.append(f"- **Human required:** {esc(i['human_required'])}\n")

(M0 / "VCCF-M0-capability-measurement-protocol.md").write_text("\n".join(out) + "\n")
print(f"rendered {len(caps)} capabilities + {len(ints)} integrative; necessity {dict(cnt)}; primary types {dict(prim)}")
if errors:
    print("ERRORS:\n  " + "\n  ".join(errors)); sys.exit(1)
print("consistency checks passed")
