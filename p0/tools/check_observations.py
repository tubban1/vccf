"""Recompute selected public fixture checks from browser evidence, not reported PASS labels.
No product imports. This is not the full CAP-R1/R2/R3/R4/R5/P5 item bank.
"""
import argparse, copy, hashlib, json, math, re
from pathlib import Path

WIDTHS=(320,768,1440)
CASES=("brief","step-story","timeline","explorer")
def require(x,msg):
    if not x: raise ValueError(msg)
def read(root,name):
    return json.loads((root/name).read_text())
def finite_box(b):
    return set(b)=={"x","y","w","h"} and all(isinstance(v,(int,float)) and math.isfinite(v) for v in b.values()) and b["w"]>=0 and b["h"]>=0
def geometry(d,width):
    v=d["viewport"]
    require(v["width"]==width and v["scrollWidth"]<=width+2,"viewport mismatch or overflow")
    require(finite_box(d["canvas"]) and d["canvas"]["w"]>0 and d["canvas"]["h"]>0,"invalid canvas geometry")
    require(bool(d["elements"]) and all(finite_box(e["rect"]) for e in d["elements"]),"missing/nonfinite geometry")
    require(len({e["id"] for e in d["elements"]})==len(d["elements"]),"duplicate element IDs")
def element(d,id):
    xs=[e for e in d["elements"] if e["id"]==id]
    require(len(xs)==1,"missing/duplicated element "+id)
    return xs[0]
def state(d):
    trace=d["trace"]
    require([x["input"] for x in trace]==list(range(0,201,5)),"missing or duplicated input states")
    for x in trace:
        require(x["observed"]=="Profit "+str(x["input"]-70),"wrong observed result")
        require(x["elapsedMs"]>=0,"negative latency")
    require(element(d["restored"],"profit")["label"]=="Profit 30","initial value not restored")
def translation(d,id,x,y):
    e=element(d,id)
    m=re.fullmatch(r"matrix\(([^)]+)\)",e["transform"] or "")
    require(m is not None,"missing transform")
    values=[float(v) for v in m.group(1).split(",")]
    require(len(values)==6 and abs(values[-2]-x)<.01 and abs(values[-1]-y)<.01,"wrong position "+id)
def temporal(d):
    a,b,p,q,r=[d[k] for k in ("a","b","paused","after","restart")]
    require(a["timeline"]["time"]==2 and b["timeline"]["time"]==4,"incorrect seek")
    require(p["timeline"]["time"]>4 and p["timeline"]["time"]==q["timeline"]["time"] and q["timeline"]["running"]=="false","pause failed")
    require(0<=r["timeline"]["time"]<.3,"restart failed")
    for snap,coords in [(a,(66,163,39,27.5)),(b,(95,170,50,35)),(r,(37,156,28,20))]:
        translation(snap,"series",*coords[:2]);translation(snap,"header",*coords[2:])
def steps(d):
    require(d["a"]["narration"]!=d["b"]["narration"] and d["a"]["narration"]==d["c"]["narration"],"step next/back failure")
def validate(root):
    report=read(root,"summary.json")
    expected={(c,w) for c in CASES for w in WIDTHS}
    rows=report["rows"]
    require(len(rows)==12 and {(r["id"],r["width"]) for r in rows}==expected,"incomplete configurations")
    require(all(not r["pageErrors"] for r in rows),"browser errors")
    names=set()
    for f in report["files"]:
        n=f["path"];require(re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]*",n) and n not in names,"unsafe/duplicate path");names.add(n)
        p=root/n;require(p.is_file() and not p.is_symlink(),"missing/nonregular file")
        b=p.read_bytes();require(len(b)==f["bytes"] and hashlib.sha256(b).hexdigest()==f["sha256"],"hash mismatch "+n)
    checks=[]
    def run(id,fn,*args):
        try:fn(*args);checks.append({"id":id,"status":"PASS"})
        except (ValueError,KeyError,TypeError,AssertionError) as e:checks.append({"id":id,"status":"FAIL","reason":str(e)})
    for c,w in sorted(expected):
        for ext in ("json","png"):
            require(f"{c}-{w}-initial.{ext}" in names,"initial evidence not indexed")
        b=(root/f"{c}-{w}-initial.png").read_bytes()
        require(b[:8]==b"\x89PNG\r\n\x1a\n","invalid PNG")
        run(f"{c}-{w}-geometry",geometry,read(root,f"{c}-{w}-initial.json"),w)
    for w in WIDTHS:
        for c,suffix,fn in [("explorer","trace",state),("timeline","trace",temporal),("step-story","steps",steps)]:
            n=f"{c}-{w}-{suffix}.json";require(n in names,"trace missing from index");run(f"{c}-{w}-{suffix}",fn,read(root,n))
    # Deliberately tamper in memory; never write to the original evidence.
    controls=[]
    for id,fn,d,mut in [
       ("overflow",lambda x:geometry(x,320),read(root,"brief-320-initial.json"),lambda x:x["viewport"].update(scrollWidth=500)),
       ("wrong-arithmetic",state,read(root,"explorer-320-trace.json"),lambda x:x["trace"][0].update(observed="Profit -69")),
       ("wrong-geometry",temporal,read(root,"timeline-320-trace.json"),lambda x:element(x["a"],"series").update(transform="matrix(1,0,0,1,65,163)")),
       ("pause-drift",temporal,read(root,"timeline-320-trace.json"),lambda x:x["after"]["timeline"].update(time=5)),
       ("step-stuck",steps,read(root,"step-story-320-steps.json"),lambda x:x["b"].update(narration=x["a"]["narration"]))]:
        clean=copy.deepcopy(d)
        try:fn(clean);clean_ok=True
        except Exception:clean_ok=False
        bad=copy.deepcopy(d);mut(bad)
        try:fn(bad);negative_rejected=False
        except ValueError:negative_rejected=True
        controls.append({"id":id,"cleanAccepted":clean_ok,"negativeRejected":negative_rejected,"status":"PASS" if clean_ok and negative_rejected else "FAIL"})
    return {"scope":"fixture-only independent recomputation; no full capability score","productCommit":report["commit"],"browser":report["browser"],"files":len(names),"checks":checks,"controls":controls}
if __name__=="__main__":
    a=argparse.ArgumentParser();a.add_argument("root",type=Path);a.add_argument("--output",type=Path);args=a.parse_args()
    r=validate(args.root);s=json.dumps(r,ensure_ascii=False,indent=2)+"\n"
    if args.output:
        with args.output.open("x") as f:f.write(s)
    print(json.dumps({"checks":len(r["checks"]),"pass":sum(x["status"]=="PASS" for x in r["checks"]),"controls":len(r["controls"]),"controlsPass":sum(x["status"]=="PASS" for x in r["controls"]),"files":r["files"]}))
    raise SystemExit(int(any(x["status"]!="PASS" for x in r["checks"]+r["controls"])))
