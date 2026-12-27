# Actor-XML -> Baum {mesh, tex, material, props:[(attach, tree)], anims}
import os, sys
from lxml import etree
ART=os.environ.get("ZEROAD","0ad")+"/binaries/data/mods/public/art/"
def _load(p):
    return etree.parse(p).getroot()
def variant_data(v, out):
    f=v.get("file")
    if f: variant_data(_load(ART+"variants/"+f), out)
    m=v.find("mesh")
    if m is not None and m.text: out["mesh"]=m.text.strip()
    t=v.find("textures")
    if t is not None:
        for x in t.findall("texture"): out["tex"][x.get("name")]=x.get("file")
    p=v.find("props")
    if p is not None:
        for x in p.findall("prop"):
            out["props"]=[q for q in out["props"] if q[0]!=x.get("attachpoint") or x.get("attachpoint")=="root"]
            if x.get("actor"): out["props"].append((x.get("attachpoint"), x.get("actor")))
    a=v.find("animations")
    if a is not None:
        for x in a.findall("animation"): out["anims"].setdefault((x.get("name") or "").lower(),[]).append(x.get("file"))
SKIP=("garrison","dead","destruct","death","ruin")
def resolve(actor, want=(), depth=0, seed=0):
    r=_load(ART+"actors/"+actor)
    if r.tag=="qualitylevels":
        r=r.findall("actor")[-1]
        if r.get("file"): r=_load(ART+"actors/"+r.get("file"))
        elif r.find("inline") is not None: r=r.find("inline")
    out={"actor":actor,"mesh":None,"tex":{},"props":[],"anims":{},"mat":None}
    mt=r.find("material"); out["mat"]=mt.text.strip() if mt is not None and mt.text else "default.xml"
    for g in r.findall("group"):
        vs=g.findall("variant")
        pick=None
        for w in want:
            for v in vs:
                if w.lower() in ((v.get("name") or "")+" "+(v.get("file") or "")).lower(): pick=v; break
            if pick is not None: break
        if pick is None:
            c=[v for v in vs if float(v.get("frequency") or (1 if len(vs)==1 or v.find('mesh') is not None else 0))>0 and not any(s in ((v.get("name") or "")+(v.get("file") or "")).lower() for s in SKIP)] or ([] if len(vs)>1 or any(s in ((vs[0].get("file") or "")+(vs[0].get("name") or "")).lower() for s in SKIP) else vs)
            if not c and len(vs)==1 and vs[0].find('mesh') is not None: c=vs
            if c: pick=c[seed%len(c)] if depth==0 else c[0]
        if pick is not None: variant_data(pick,out)
    out["props"]=[(a,resolve(x,want,depth+1,seed)) for a,x in out["props"] if not any(s in x for s in ("particle/","decals/","light","destruct","garrison_flag"))]
    return out
def walk(t):
    yield t
    for _,p in t["props"]: yield from walk(p)
if __name__=="__main__":
    t=resolve(sys.argv[1], sys.argv[2:])
    def show(t,a="",i=0):
        print("  "*i+a, t["actor"], t["mesh"], t["tex"].get("baseTex"), t["mat"]); [show(p,n,i+1) for n,p in t["props"]]
    show(t); print({k:v for k,v in t["anims"].items()})
