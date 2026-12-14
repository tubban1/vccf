"""Synthetic bundle mutations; not render or model tests."""
import base64
import hashlib
import json
import tempfile
import unittest
from pathlib import Path

from validate_evidence import validate

PNG = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+lmS8AAAAASUVORK5CYII=")

class EvidenceTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.manifest = {
            "schema": "vccf.evidence/0.2", "runId": "fixture", "source": "fixture",
            "status": "RECORDED", "sut": {"commit": "a"*40, "environment": "synthetic unit"},
            "provenance": {"channel": "fixture-mcp", "requestedModel": None, "actualModel": None,
                           "systemSha256": None, "promptSha256": None, "allowedTools": ["create_story"],
                           "actualTools": ["create_story"], "deviations": []},
            "budget": {"usage": None, "estimatedCostUsd": None, "actualBilledCostUsd": None,
                       "toolCalls": 1, "localRenderCalls": 1, "wallMs": 10},
            "observations": {"errors": [], "samples": [
                {"id": "s0", "requestedState": {"step": 0}, "status": "RECORDED", "elapsedMs": 4,
                 "observedState": {"step": 0, "time": None, "values": {}, "visibleElementIds": ["a"],
                                   "labels": {"a": "example"}, "narration": None}}]},
            "files": []}
        self.put("request.json", {"tool": "create_story", "args": {}, "samples": [{"id": "s0", "step": 0}]})
        p = {"mode": "story", "document": {"example": True}}
        self.put("response.json", {"structuredContent": {"presentation": p}})
        self.put("work.json", {"format": "world2-work-1", **p})
        self.put("s0.png", PNG)
        self.write()

    def put(self, name, value):
        data = value if isinstance(value, bytes) else json.dumps(value).encode()
        (self.root / name).write_bytes(data)
        self.manifest["files"] = [e for e in self.manifest["files"] if e["path"] != name]
        self.manifest["files"].append({"path": name, "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()})

    def write(self):
        (self.root / "manifest.json").write_text(json.dumps(self.manifest), encoding="utf-8")

    def rejects(self, match):
        self.write()
        with self.assertRaisesRegex(ValueError, match):
            validate(self.root)

    def test_good_fixture(self):
        result = validate(self.root)
        self.assertEqual(result["integrity"], "VALID")
        self.assertFalse(result["cleanModelCapture"])
        self.assertIsNone(result["formalCapabilityScore"])

    def test_old_schema_rejected(self):
        self.manifest["schema"] = "vccf.evidence/0.1"
        self.rejects("schema")

    def test_wrong_state(self):
        self.manifest["observations"]["samples"][0]["observedState"]["step"] = 1
        self.rejects("rendered step mismatch")

    def test_empty_display(self):
        self.manifest["observations"]["samples"][0]["observedState"]["visibleElementIds"] = []
        self.rejects("schema")

    def test_wrong_plan(self):
        self.manifest["observations"]["samples"][0]["requestedState"]["step"] = 1
        self.rejects("sample plan mismatch")

    def test_malformed_png_even_rehashed(self):
        self.put("s0.png", PNG[:8])
        self.rejects("invalid PNG header")

    def test_mutated_bytes(self):
        (self.root / "s0.png").write_bytes(b"bad")
        self.rejects("size mismatch")

    def test_duplicate_artifact(self):
        self.manifest["files"].append(self.manifest["files"][0])
        self.rejects("duplicate artifact")

    def test_unindexed_file(self):
        (self.root / "extra.txt").write_text("unindexed")
        self.rejects("unindexed")

    def test_fixture_cost_not_invented(self):
        self.manifest["budget"]["actualBilledCostUsd"] = 0
        self.rejects("schema")

    def test_provenance_missing_tool(self):
        self.manifest["provenance"]["actualTools"] = []
        self.rejects("provenance mismatch")

    def test_changed_work_even_rehashed(self):
        self.put("work.json", {"format": "world2-work-1", "mode": "story", "document": {}})
        self.rejects("work/response mismatch")

    def test_symlink(self):
        file = self.root / "s0.png"
        file.unlink()
        file.symlink_to(self.root / "work.json")
        self.rejects("nonregular")

    def test_model_different_identity_not_clean(self):
        self.manifest["source"] = "model"
        self.manifest["provenance"].update(requestedModel="provider-model-v1", actualModel="provider-model-v2",
                                           promptSha256="b"*64, systemSha256="c"*64)
        self.manifest["budget"]["usage"] = {"inputTokens": 7, "outputTokens": 2}
        self.write()
        self.assertFalse(validate(self.root)["cleanModelCapture"])

    def test_model_missing_provenance_rejected(self):
        self.manifest["source"] = "model"
        self.rejects("schema")

if __name__ == "__main__":
    unittest.main()
