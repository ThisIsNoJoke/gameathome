import numpy as np, json, sys, os, subprocess
from PIL import Image
from resolve import resolve, walk, ART
from dae import load
MES=ART+"meshes/"; ANI=ART+"animation/"; TEX=ART+"textures/skins/"
FLIP=np.diag([1,1,-1,1.0])  # linkshändig -> rechtshändig
def flag(mat):
    if mat.startswith("player"): return 1
    if mat.startswith("objectcolor"): return 3
    if "trans" in mat and not mat.startswith("no_trans"): return 2
    return 0
class Out:
    def __init__(s): s.P=[];s.N=[];s.T=[];s.L=[];s.F=[];s.B=[];s.W=[]; s.bones=[]
def attach_mat(d,W,name):
    for k in (f"prop-{name}",f"prop_{name}",name):
        if k in W: return k
    return None
def add_tree(out,tree,placer,layers,vis=None,skip=()):
    """placer(clip,frame) -> 4x4 (Spielkoordinaten). Knochen werden als Funktionen gesammelt."""
    if any(x in tree["actor"] for x in skip): return
    propnode=None; d=None
    if tree["mesh"] and os.path.exists(MES+tree["mesh"]):
        d=load(MES+tree["mesh"]); ms=d.find_mesh(); base=tree["tex"].get("baseTex"); 
        L=layers(base) if base else 0; f=flag(tree["mat"] or "")
        Ci=np.linalg.inv(d.C); sk=None
        for n in ms:
            for kind,url in n.inst:
                if kind=="instance_controller":
                    gid,Bm,names,ibm,idx,wt=d.skin(url); p,nn,t,vi=d.geometry(gid); sk=names
                    p=(np.c_[p,np.ones(len(p))]@Bm.T)[:,:3]; nn=nn@np.linalg.inv(Bm[:3,:3])
                    used=sorted(set(idx[vi].ravel())); m0=len(out.bones); mp={}
                    for j in used:
                        mp[j]=len(out.bones); out.bones.append(("skin",tree,d,names[j],ibm[j],placer,vis))
                    out.B.append(np.vectorize(mp.get)(idx[vi])); out.W.append(wt[vi]); 
                else:
                    p,nn,t,vi=d.geometry(url); E=d.C@d.world()[n.name]
                    p=(np.c_[p,np.ones(len(p))]@E.T)[:,:3]; nn=nn@np.linalg.inv(E[:3,:3])
                    b=len(out.bones); out.bones.append(("rigid",tree,d,None,None,placer,vis))
                    out.B.append(np.full((len(p),2),b)); out.W.append(np.tile([1.0,0],(len(p),1)))
                    if d.unit!=1 and False: p*=d.unit
                out.P.append(p); out.N.append(nn); out.T.append(t); out.L.append(np.full(len(p),L)); out.F.append(np.full(len(p),f))
    for name,sub in tree["props"]:
        v=sub.get("vis",vis)
        def pl(clip,fr,name=name,d=d,tree=tree,placer=placer):
            M=placer(clip,fr)
            if d is None or name=="root": return M
            W=pose(tree,d,clip,fr); k=attach_mat(d,W,name)
            if k is None: return M
            return M@d.C@W[k]@np.linalg.inv(d.C)
        if d is not None and name not in("root",) and attach_mat(d,d.world(),name) is None: print("   kein Punkt",name,"in",tree["mesh"]); continue
        add_tree(out,sub,pl,layers,v,skip)
_pc={}
def pose(tree,d,clip,fr):
    """Weltmatrizen der Knoten des Meshes, Knochen aus der Animationsdatei"""
    a=(tree.get("clips") or {}).get(clip)
    key=(id(tree),clip,fr if a else -1)
    if key in _pc: return _pc[key]
    W=d.world()
    if a:
        A=load(ANI+a[0]); t0,t1=A.duration(); AW=A.world(t0+(t1-t0)*fr); Q=np.linalg.inv(d.C)@A.C
        rest=d.world(); new={}
        def rec(n):
            if n.name in AW and not n.name.startswith("prop"): new[n.name]=Q@AW[n.name]@np.linalg.inv(Q)
            else:
                p=n.parent
                new[n.name]= new[p.name]@np.linalg.inv(rest[p.name])@rest[n.name] if p is not None else rest[n.name]
            for c in n.kids: rec(c)
        for r in d.roots: rec(r)
        for n in d.nodes:
            for k in(n.sid,n.id): 
                if k and k not in new: new[k]=new[n.name]
        W=new
    _pc[key]=W; return W
def bake(out,clips,post):
    """clips: [(name,frames)] -> Array [frames, bones, 3,4]"""
    R=[]; info={}
    for name,n in clips:
        info[name]=[len(R),n]
        for f in range(n):
            fr=f/n; row=[]
            for kind,tree,d,jn,ibm,placer,vis in out.bones:
                if vis and name not in vis: row.append(np.zeros((4,4))); continue
                M=placer(name,fr)
                if kind=="skin":
                    M=M@d.C@pose(tree,d,name,fr)[jn]@ibm
                row.append(post@M)
            R.append(row)
    return np.array(R)[:,:,:3,:],info
