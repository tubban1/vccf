import json
from pathlib import Path
p = Path(__file__).resolve().parents[1]
d = json.loads((p / "plan.json").read_text())
assert d["status"] == "PROPOSED_NOT_REGISTERED"
assert len(d["briefs"]) == len(d["probes"]) == 6
ids = [x["id"] for x in d["briefs"] + d["probes"]]
assert len(set(ids)) == 12
assert {x["type"] for x in d["briefs"]} == {"EVA-S", "EVA-D", "EVA-I"}
protocol = (p.parent / "m0/vccf-capability-protocol.yaml").read_text()
for x in d["probes"]:
    assert "- id: " + x["capability"] + "\n" in protocol
runs = [f"{m}/{pipe}/{b['id']}/{r}" for m in d["models"] for pipe in d["pipelines"] for b in d["briefs"] for r in range(1, d["repetitions"]+1)]
assert len(runs) == len(set(runs)) == 72
assert all(v is None for v in d["humanReview"].values())
print("PASS: 6 public briefs, 6 mapped probe families, 72 planned unique run IDs; formal study NOT REGISTERED / NOT RUN")
