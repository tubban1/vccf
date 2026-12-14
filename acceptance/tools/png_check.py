import sys,json,hashlib
from pathlib import Path
from PIL import Image
import numpy as np
def load(p):
    im=Image.open(p); im.load(); return im
out={}
for root in sys.argv[1:]:
    for p in sorted(Path(root).glob("fixture-*/*.png")):
        im=load(p); a=np.asarray(im.convert("RGB")).astype(int)
        uniq=len(np.unique(a.reshape(-1,3),axis=0))
        out[str(p.relative_to(Path(root).parent))]={"size":im.size,"mode":im.mode,"uniqueColours":uniq,"std":round(float(a.std()),2),"sha":hashlib.sha256(p.read_bytes()).hexdigest()[:16]}
def diff(a,b):
    A=np.asarray(load(a).convert("RGB")).astype(int);B=np.asarray(load(b).convert("RGB")).astype(int)
    if A.shape!=B.shape: return {"shapeDiffers":[A.shape,B.shape]}
    d=np.abs(A-B).sum(axis=2)>0
    ys,xs=np.nonzero(d)
    return {"changedPixels":int(d.sum()),"fraction":round(float(d.mean()),5),"bbox":[int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())] if d.any() else None}
for root in sys.argv[1:]:
    r=Path(root)
    out[root+" story t0 vs t4"]=diff(r/"fixture-story/t0.png",r/"fixture-story/t4.png")
    out[root+" explorer initial vs changed"]=diff(r/"fixture-explorer/initial.png",r/"fixture-explorer/changed.png")
    out[root+" brief vs step-story initial"]=diff(r/"fixture-brief/initial.png",r/"fixture-step-story/initial.png")
print(json.dumps(out,indent=1))
