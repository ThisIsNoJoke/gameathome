# Minimaler COLLADA-Leser: Geometrie, Skin, Knoten, Animationen → numpy, im Koordinatensystem von 0 A.D.
import numpy as np, functools
from lxml import etree
NS="{http://www.collada.org/2005/11/COLLADASchema}"
def q(t): return NS+t
def floats(s): return np.array(s.split(),dtype=np.float64) if s else np.zeros(0)
def rot(ax,deg):
    a=np.radians(deg); ax=np.asarray(ax,float); n=np.linalg.norm(ax); ax=ax/n if n else ax
    c,s=np.cos(a),np.sin(a); x,y,z=ax; M=np.eye(4)
    M[:3,:3]=[[c+x*x*(1-c),x*y*(1-c)-z*s,x*z*(1-c)+y*s],[y*x*(1-c)+z*s,c+y*y*(1-c),y*z*(1-c)-x*s],[z*x*(1-c)-y*s,z*y*(1-c)+x*s,c+z*z*(1-c)]]
    return M
class Node:
    __slots__=("id","sid","name","ops","kids","parent","inst","type")
def comp(kind,v):
    if kind=="matrix": return v.reshape(4,4)
    if kind=="translate": M=np.eye(4); M[:3,3]=v; return M
    if kind=="rotate": return rot(v[:3],v[3])
    if kind=="scale": return np.diag([*v,1.0])
    return np.eye(4)
class Dae:
    def __init__(s,path):
        r=etree.parse(path,etree.XMLParser(huge_tree=True)).getroot(); s.r=r; s.ids={e.get("id"):e for e in r.iter() if isinstance(e.tag,str) and e.get("id")}
        up=r.find(f"{q('asset')}/{q('up_axis')}"); s.up=(up.text if up is not None else "Y_UP").strip()
        u=r.find(f"{q('asset')}/{q('unit')}"); s.unit=float(u.get("meter",1)) if u is not None else 1.0
        s.C=np.eye(4)
        if s.up=="Z_UP": s.C[:3,:3]=[[1,0,0],[0,0,1],[0,1,0]]
        else: s.C[2,2]=-1
        s.nodes=[]; s.roots=[]
        for vs in r.iter(q("visual_scene")):
            for n in vs.findall(q("node")): s.roots.append(s._node(n,None))
            break
        s.anim=None
    def _node(s,e,parent):
        n=Node(); n.id=e.get("id"); n.sid=e.get("sid"); n.name=e.get("name") or n.id or ""; n.type=e.get("type"); n.parent=parent; n.ops=[]; n.inst=[]
        for c in e:
            if not isinstance(c.tag,str): continue
            k=c.tag.replace(NS,"")
            if k in("matrix","translate","rotate","scale"): n.ops.append([k,c.get("sid"),floats(c.text)])
            elif k in("instance_geometry","instance_controller"): n.inst.append((k,c.get("url")[1:]))
        s.nodes.append(n); n.kids=[s._node(c,n) for c in e.findall(q("node"))]
        return n
    def source(s,sid): 
        e=s.ids[sid]; f=e.find(q("float_array")); a=floats(f.text)
        acc=e.find(f"{q('technique_common')}/{q('accessor')}"); st=int(acc.get("stride",1)); return a.reshape(-1,st)
    def channels(s):
        if s.anim is not None: return s.anim
        s.anim={}
        for a in s.r.iter(q("animation")):
            for ch in a.findall(q("channel")):
                smp=s.ids.get(ch.get("source")[1:]); 
                if smp is None: continue
                inp={i.get("semantic"):i.get("source")[1:] for i in smp.findall(q("input"))}
                try: t=s.source(inp["INPUT"])[:,0]; v=s.source(inp["OUTPUT"])
                except Exception: continue
                s.anim[ch.get("target")]=(t,v)
        return s.anim
    def duration(s):
        c=s.channels(); 
        return (min(t[0] for t,_ in c.values()),max(t[-1] for t,_ in c.values())) if c else (0,0)
    def world(s,time=None):
        """name->Weltmatrix (Rohkoordinaten)"""
        ch=s.channels() if time is not None else {}
        out={}
        byid={}
        for tgt,(t,v) in ch.items(): byid.setdefault(tgt.split("/")[0],[]).append((tgt.split("/",1)[1] if "/" in tgt else "",t,v))
        def rec(n,M):
            ops=n.ops
            if n.id in byid:
                ops=[[k,sid,val.copy()] for k,sid,val in ops]
                for path,t,v in byid[n.id]:
                    val=np.array([np.interp(time,t,v[:,i]) for i in range(v.shape[1])])
                    sid,_,fld=path.partition(".")
                    if "(" in sid: sid=sid.split("(")[0]
                    for o in ops:
                        if o[1]==sid or (sid=="transform" and o[0]=="matrix") or (sid=="matrix" and o[0]=="matrix"):
                            if len(val)==len(o[2]): o[2]=val
                            elif fld=="ANGLE": o[2][3]=val[0]
                            elif fld in("X","Y","Z"): o[2]["XYZ".index(fld)]=val[0]
                            break
            L=np.eye(4)
            for k,_,val in ops: L=L@comp(k,val)
            W=M@L
            for key in (n.name,n.sid,n.id):
                if key and key not in out: out[key]=W
            for c in n.kids: rec(c,W)
        for n in s.roots: rec(n,np.eye(4))
        return out
    def geometry(s,gid):
        e=s.ids[gid].find(q("mesh")); P=[];N=[];T=[];VI=[]
        verts=e.find(q("vertices")); vin={i.get("semantic"):i.get("source")[1:] for i in verts.findall(q("input"))}
        pos=s.source(vin["POSITION"])
        for kind in("triangles","polylist","polygons"):
            for pr in e.findall(q(kind)):
                ins=[(i.get("semantic"),i.get("source")[1:],int(i.get("offset")),i.get("set") or "0") for i in pr.findall(q("input"))]
                st=max(o for _,_,o,_ in ins)+1
                if kind=="polygons": polys=[np.array(p.text.split(),int).reshape(-1,st) for p in pr.findall(q("p"))]
                else:
                    pe=pr.find(q("p")); 
                    if pe is None or not pe.text: continue
                    d=np.array(pe.text.split(),int).reshape(-1,st)
                    if kind=="triangles": polys=d.reshape(-1,3,st)
                    else:
                        vc=np.array(pr.find(q("vcount")).text.split(),int); polys=np.split(d,np.cumsum(vc)[:-1])
                tri=[]
                for p in polys:
                    for k in range(1,len(p)-1): tri+= [p[0],p[k],p[k+1]]
                if not tri: continue
                d=np.array(tri); vo=no=to=None; ts=None
                for sem,src,o,st_ in ins:
                    if sem=="VERTEX": vo=o
                    if sem=="NORMAL": no=(src,o)
                    if sem=="TEXCOORD" and (ts is None or int(st_)<int(ts)): to=(src,o); ts=st_
                VI.append(d[:,vo]); P.append(pos[d[:,vo]])
                if no is None and "NORMAL" in vin: no=(vin["NORMAL"],vo)
                if no: N.append(s.source(no[0])[d[:,no[1]]])
                else:
                    a=pos[d[:,vo]].reshape(-1,3,3); n=np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0]); N.append(np.repeat(n,3,axis=0))
                T.append(s.source(to[0])[d[:,to[1]]][:,:2] if to else np.zeros((len(d),2)))
        return np.concatenate(P)[:,:3],np.concatenate(N)[:,:3],np.concatenate(T),np.concatenate(VI)
    def skin(s,cid):
        e=s.ids[cid].find(q("skin")); b=e.find(q("bind_shape_matrix")); B=floats(b.text).reshape(4,4) if b is not None else np.eye(4)
        j={i.get("semantic"):i.get("source")[1:] for i in e.find(q("joints")).findall(q("input"))}
        na=s.ids[j["JOINT"]]; arr=na.find(q("Name_array")); arr=arr if arr is not None else na.find(q("IDREF_array")); names=arr.text.split()
        ibm=s.source(j["INV_BIND_MATRIX"]).reshape(-1,4,4)
        vw=e.find(q("vertex_weights")); inp={i.get("semantic"):(i.get("source")[1:],int(i.get("offset"))) for i in vw.findall(q("input"))}
        W=s.source(inp["WEIGHT"][0])[:,0]; st=max(o for _,o in inp.values())+1
        vc=np.array(vw.find(q("vcount")).text.split(),int); v=np.array(vw.find(q("v")).text.split(),int).reshape(-1,st)
        idx=np.zeros((len(vc),2),int); wt=np.zeros((len(vc),2)); p=0
        for i,c in enumerate(vc):
            r=sorted(((W[v[p+k,inp["WEIGHT"][1]]],v[p+k,inp["JOINT"][1]]) for k in range(c)),reverse=True)[:2]; p+=c
            for k,(w,jn) in enumerate(r): idx[i,k]=jn; wt[i,k]=w
            t=wt[i].sum(); wt[i]= wt[i]/t if t else [1,0]
        return e.get("source")[1:],B,names,ibm,idx,wt
    def find_mesh(s):
        ctr=[n for n in s.nodes for k,_ in n.inst if k=="instance_controller"]
        geo=[n for n in s.nodes for k,_ in n.inst if k=="instance_geometry"]
        return (ctr or geo)
@functools.lru_cache(maxsize=None)
def load(p): return Dae(p)
