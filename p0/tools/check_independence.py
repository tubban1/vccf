"""Research checkout guard. A shared ancestor is history, not a build dependency."""
from pathlib import Path
import json, re, subprocess
root=Path(__file__).resolve().parents[2]
paths=subprocess.check_output(["git","ls-files"],cwd=root,text=True).splitlines()
assert not any(p.startswith(("api/","lib/","ui/","research/","public/","node_modules/")) for p in paths), "Product runtime files found in research tree"
assert ".gitmodules" not in paths,"Shared code submodules are prohibited"
pkg=json.loads((root/"package.json").read_text())
for deps in ("dependencies","devDependencies"):
    for name,value in pkg.get(deps,{}).items():
        assert not re.search(r"^(file:|link:|workspace:|git\+)|\.\./",value),(name,value)
print("PASS: VCCF has no product runtime tree, submodules or cross-repository package dependencies")
