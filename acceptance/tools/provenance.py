"""Extract provenance from subagent JSONL transcripts: model ids, token usage, tool calls.
Usage: provenance.py <tasks_dir> <map.json> <out.json>. Never prints message content."""
import json, sys, hashlib
from pathlib import Path
tasks, mp, out = Path(sys.argv[1]), json.loads(Path(sys.argv[2]).read_text()), Path(sys.argv[3])
rows = []
for agent, cell in mp.items():
    p = tasks / f"{agent}.output"
    if not p.exists():
        rows.append({"cell": cell, "status": "NO_TRANSCRIPT"}); continue
    b = p.read_bytes()
    models, usage, calls, ts = set(), {"input_tokens": 0, "output_tokens": 0, "cache_creation_input_tokens": 0, "cache_read_input_tokens": 0}, [], []
    seen_msg = set()
    for line in b.decode("utf8", "replace").splitlines():
        try: e = json.loads(line)
        except Exception: continue
        if e.get("timestamp"): ts.append(e["timestamp"])
        m = e.get("message") or {}
        if e.get("type") == "assistant" and isinstance(m, dict):
            if m.get("model"): models.add(m["model"])
            mid = m.get("id")
            u = m.get("usage") or {}
            if mid not in seen_msg:
                seen_msg.add(mid)
                for k in usage: usage[k] += int(u.get(k) or 0)
            for c in m.get("content") or []:
                if isinstance(c, dict) and c.get("type") == "tool_use":
                    inp = c.get("input") or {}
                    target = inp.get("file_path") or inp.get("path") or inp.get("pattern") or (inp.get("command") or "")[:160]
                    calls.append({"tool": c.get("name"), "target": target})
    rows.append({"cell": cell, "transcriptSha256": hashlib.sha256(b).hexdigest(), "modelIds": sorted(models), "usageSummedPerMessage": usage,
                 "toolCalls": calls, "toolCallCount": len(calls), "firstTs": min(ts) if ts else None, "lastTs": max(ts) if ts else None,
                 "costUsd": None, "costNote": "not reported by this channel; not imputed"})
out.write_text(json.dumps(rows, indent=1))
for r in rows:
    print(r["cell"], r.get("modelIds"), r.get("usageSummedPerMessage", {}).get("output_tokens"), r.get("toolCallCount"), [c["tool"] for c in r.get("toolCalls", [])])
