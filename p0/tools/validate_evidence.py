"""Independent evidence 0.2 validator. No product source, renderer, or model SDK imports.
Validation is integrity/state/provenance checking, never a capability or quality score.
"""
import argparse
import hashlib
import json
import math
import re
import struct
from pathlib import Path

from jsonschema import Draft202012Validator

SCHEMA_PATH = Path(__file__).resolve().parents[1] / "evidence-contract-0.2.schema.json"
SAFE = re.compile(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,127}\Z")
PNG = b"\x89PNG\r\n\x1a\n"

def require(condition, message):
    if not condition:
        raise ValueError(message)

def no_duplicates(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, "duplicate JSON key: " + key)
        result[key] = value
    return result

def reject_constant(value):
    raise ValueError("nonfinite JSON number: " + value)

def read_json(path):
    require(path.is_file() and not path.is_symlink(), "missing/nonregular JSON: " + path.name)
    return json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=no_duplicates,
                      parse_constant=reject_constant)

def finite_tree(value):
    if isinstance(value, float):
        require(math.isfinite(value), "nonfinite number")
    elif isinstance(value, dict):
        for item in value.values():
            finite_tree(item)
    elif isinstance(value, list):
        for item in value:
            finite_tree(item)

def safe_name(name):
    return isinstance(name, str) and bool(SAFE.fullmatch(name)) and name != "manifest.json"

def verify_state(requested, observed):
    require(observed["visibleElementIds"], "empty displayed elements")
    if "step" in requested:
        require(observed["step"] == requested["step"], "rendered step mismatch")
    if "time" in requested:
        require(observed["time"] is not None and
                abs(observed["time"] - requested["time"]) <= .011, "rendered time mismatch")
    for key, value in requested.get("values", {}).items():
        require(key in observed["values"] and
                abs(observed["values"][key] - value) <= 1e-7, "rendered value mismatch: " + key)

def verify_png(data):
    # Structural signature/IHDR only, not a pixel oracle or proof of a genuine screenshot.
    require(len(data) >= 33 and data[:8] == PNG and data[8:16] == b"\x00\x00\x00\rIHDR",
            "invalid PNG header")
    width, height = struct.unpack(">II", data[16:24])
    require(width > 0 and height > 0, "invalid PNG dimensions")

def validate(root):
    root = Path(root)
    require(root.is_dir() and not root.is_symlink(), "bundle root must be a real directory")
    manifest = read_json(root / "manifest.json")
    finite_tree(manifest)
    schema = read_json(SCHEMA_PATH)
    Draft202012Validator.check_schema(schema)
    errors = sorted(Draft202012Validator(schema).iter_errors(manifest),
                    key=lambda e: str(list(e.absolute_path)))
    require(not errors, "schema: " + ("; ".join(
        str(list(e.absolute_path)) + " " + e.message for e in errors[:5]) if errors else ""))
    names = set()
    for entry in manifest["files"]:
        name = entry["path"]
        require(safe_name(name) and name not in names, "unsafe/duplicate artifact: " + name)
        names.add(name)
        path = root / name
        require(path.is_file() and not path.is_symlink(), "missing/nonregular artifact: " + name)
        require(path.stat().st_size == entry["bytes"], "size mismatch: " + name)
        digest = hashlib.sha256()
        with path.open("rb") as stream:
            for chunk in iter(lambda: stream.read(1024 * 1024), b""):
                digest.update(chunk)
        actual = digest.hexdigest()
        require(actual == entry["sha256"], "hash mismatch: " + name)
    require({p.name for p in root.iterdir()} == names | {"manifest.json"}, "unindexed bundle entry")
    provenance = manifest["provenance"]
    if manifest["source"] == "fixture" and manifest["status"] == "RECORDED":
        require({"request.json", "response.json", "work.json"} <= names, "missing fixture artifacts")
        request = read_json(root / "request.json")
        response = read_json(root / "response.json")
        work = read_json(root / "work.json")
        for value in (request, response, work):
            finite_tree(value)
        tool = request["tool"]
        require(tool in ("create_brief", "create_story", "create_explorer"), "unsupported fixture tool")
        require(tool in provenance["allowedTools"] and tool in provenance["actualTools"],
                "fixture tool provenance mismatch")
        require(not response.get("isError"), "recorded MCP error")
        mode = tool.removeprefix("create_")
        presentation = response["structuredContent"]["presentation"]
        require(work["mode"] == mode == presentation["mode"], "mode mismatch")
        for field in ("document", "portrait", "story", "explorer"):
            require(work.get(field) == presentation.get(field), "work/response mismatch: " + field)
        samples = manifest["observations"]["samples"]
        planned = request["samples"]
        require(isinstance(planned, list) and len(planned) == len(samples), "missing/extra samples")
        ids = set()
        for plan, sample in zip(planned, samples):
            sample_id = sample["id"]
            require(safe_name(sample_id) and sample_id not in ids, "unsafe/duplicate sample")
            ids.add(sample_id)
            require(plan["id"] == sample_id and
                    {k: v for k, v in plan.items() if k != "id"} == sample["requestedState"],
                    "sample plan mismatch")
            frame = sample_id + ".png"
            require(frame in names, "missing recorded frame: " + frame)
            verify_png((root / frame).read_bytes())
            verify_state(sample["requestedState"], sample["observedState"])
        require(manifest["budget"]["localRenderCalls"] == len(samples), "render call count mismatch")
    # Eligibility is deliberately separate from validation; this is not formal registration.
    deviations = provenance["deviations"]
    unexpected = sorted(set(provenance["actualTools"]) - set(provenance["allowedTools"]))
    identity_match = provenance["requestedModel"] == provenance["actualModel"]
    clean_model_capture = (manifest["source"] == "model" and manifest["status"] == "RECORDED"
                           and identity_match and not deviations and not unexpected)
    return {"schema": manifest["schema"], "runId": manifest["runId"],
            "source": manifest["source"], "status": manifest["status"],
            "integrity": "VALID", "files": len(names),
            "cleanModelCapture": clean_model_capture, "unexpectedTools": unexpected,
            "formalCapabilityScore": None,
            "scope": "integrity/provenance and recorded fixture state only"}

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("bundles", nargs="+", type=Path)
    args = parser.parse_args()
    failed = False
    for bundle in args.bundles:
        try:
            print(json.dumps(validate(bundle), ensure_ascii=False))
        except (ValueError, KeyError, TypeError, OSError) as exc:
            failed = True
            print(json.dumps({"bundle": str(bundle), "integrity": "INVALID", "reason": str(exc)}))
    raise SystemExit(int(failed))
