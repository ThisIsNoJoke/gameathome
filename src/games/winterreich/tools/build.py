# Baut public/games/winterreich/world/ aus den Modellen von 0 A.D. (siehe README.md)
import sys,json,os,io; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np, convert
from convert import *
import ctypes
# Aufruf: python3 build.py ausgabe/ models   (Grundpaket)   bzw.   python3 build.py ausgabe/ f0 .. f5   (Völker)
PACK=sys.argv[2]
_ao=ctypes.CDLL(os.path.dirname(os.path.abspath(__file__))+"/ao.so")
def shade(P,N,F,ground):
    """Eingerechnete Verdeckung 0..1 je Ecke. Laub und Stoff mit Löchern werfen keine"""
    P=np.ascontiguousarray(P,'f4');N=np.ascontiguousarray(N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-9),'f4');sk=np.ascontiguousarray(F[::3]==2).astype('u1');out=np.zeros(len(P),'f4')
    f=ctypes.POINTER(ctypes.c_float); _ao.ao(len(P),P.ctypes.data_as(f),N.ctypes.data_as(f),len(P)//3,sk.ctypes.data_as(ctypes.POINTER(ctypes.c_ubyte)),72,ctypes.c_float(ground),out.ctypes.data_as(f)); return out
OUT=sys.argv[1]; os.makedirs(OUT+"/tex",exist_ok=True)
big,small=[],[]
def layers(b):
    if b.startswith("structural/") or b.startswith("gaia/"):
        if b not in big: big.append(b)
        return big.index(b)
    if b not in small: small.append(b)
    return 100+small.index(b)
B="biped/"; G=B+"gatherer/"; I=B+"infantry/"; R=B+"rider/cavalry/"; Q="quadraped/"
def T(actor,mesh=None,tex=None,mat=None,props=(),vis=None):
    t=resolve(actor)
    if mesh: t["mesh"]=mesh
    if vis: t["vis"]=vis
    return t
def prop(t,point,actor,vis=None): p=resolve(actor); p["vis"]=vis; t["props"].append((point,p))
def strip(t,*pts): t["props"]=[(a,p) for a,p in t["props"] if a not in pts]
def rotY(d): 
    a=np.radians(d); M=np.eye(4); M[0,0]=M[2,2]=np.cos(a); M[0,2]=np.sin(a); M[2,0]=-np.sin(a); return M
def scale(s): return np.diag([s,s,s,1.0])
models={}; blobV=[];blobI=[];blobA=[]; 
SKIP=("manipula","sheath","cav_heads","cav_rein","bolt_projectile","projectile")
def finish(name,o,anim=None,info=None,h=None,sh=None):
    P=np.concatenate(o.P);N=np.concatenate(o.N);Tx=np.concatenate(o.T);L=np.concatenate(o.L);F=np.concatenate(o.F);Bn=np.concatenate(o.B);W=np.concatenate(o.W)
    N=N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-9); lo,hi=P.min(0),P.max(0); 
    if anim is None: pass
    parts=[]
    # UVs in einen kleinen Bereich holen (je Dreieck), Halbgenauigkeit reicht dann
    Tt=Tx.reshape(-1,3,2); Tt=Tt-np.floor(Tt.min(1,keepdims=True)); Tx=Tt.reshape(-1,2); Tx[:,1]=1-Tx[:,1]
    for which in (0,1):
        m=(L>=100)==bool(which)
        if not m.any(): continue
        q=np.round((P[m]-lo)/(hi-lo+1e-9)*65535).astype('u2'); n=np.round(N[m]*127).astype('i1'); u=Tx[m].astype('f2')
        rec=np.zeros(m.sum(),dtype=[('p','u2',3),('w','u1'),('b0','u1'),('n','i1',3),('b1','u1'),('u','f2',2),('l','u1'),('f','u1'),('ao','u1'),('pad','u1')])
        rec['ao']=np.round(sh[m]*255) if sh is not None else 255; rec['p']=q;rec['n']=n;rec['u']=u;rec['l']=np.where(L[m]>=100,L[m]-100,L[m]);rec['f']=F[m];rec['b0']=Bn[m][:,0];rec['b1']=Bn[m][:,1];rec['w']=np.round(W[m][:,0]*255)
        un,ix=np.unique(rec,return_inverse=True); ix=ix.reshape(-1)
        # Reihenfolge nach erstem Auftreten: besser für den Vertex-Cache
        first=np.full(len(un),-1); order=[]; 
        _,fi=np.unique(ix,return_index=True); perm=np.argsort(fi); inv=np.empty_like(perm); inv[perm]=np.arange(len(perm)); un=un[perm]; ix=inv[ix]
        parts.append(dict(arr="small" if which else "big",v=[sum(map(len,blobV)),len(un)],i=[sum(len(b)//2 for b in blobI),len(ix)]))
        assert len(un)<65536; blobV.append(un.tobytes()); blobI.append(ix.astype('u2').tobytes())
    d=dict(lo=lo.round(4).tolist(),hi=hi.round(4).tolist(),parts=parts)
    if anim is not None:
        d["bones"]=anim.shape[1]; d["clips"]=info; d["a"]=[sum(map(len,blobA)),anim.shape[0]]; blobA.append(anim.astype('f2').tobytes())
    models[name]=d; print(f"{name:12} tris {len(P)//3:6} knochen {len(o.bones) if anim is not None else '-'} h {hi[1]-0:.2f}")
def unit(name,t,clips,s,turn=90,skip=SKIP):
    convert._pc.clear(); o=Out(); add_tree(o,t,lambda c,f:np.eye(4),layers,None,skip)
    A,info=bake(o,[(c,n) for c,n in clips],scale(s)@rotY(turn)@FLIP)
    B0=np.concatenate(o.B);W0=np.concatenate(o.W);P0=np.concatenate(o.P);N0=np.concatenate(o.N); f0=A[info["idle"][0]]
    q=sum(np.einsum('vij,vj->vi',f0[B0[:,k]][:,:,:3],P0)*W0[:,k:k+1]+f0[B0[:,k]][:,:,3]*W0[:,k:k+1] for k in(0,1)); r=sum(np.einsum('vij,vj->vi',f0[B0[:,k]][:,:,:3],N0)*W0[:,k:k+1] for k in(0,1))
    finish(name,o,A,info,sh=shade(q,r,np.concatenate(o.F),0))
def static(name,actors,s,skip=SKIP,turn=0,center=True,fit=None,minh=None,keep=None):
    convert._pc.clear(); o=Out()
    for a,M in actors: add_tree(o,a if isinstance(a,dict) else resolve(a),lambda c,f,M=M:M,layers,None,skip)
    A,_=bake(o,[("x",1)],rotY(turn)@FLIP); 
    B0=np.concatenate(o.B)[:,0]; M=A[0][B0]; P=np.concatenate(o.P); N=np.concatenate(o.N)
    X=np.einsum('vij,vj->vi',M[:,:,:3],P)+M[:,:,3]; N=np.einsum('vij,vj->vi',M[:,:,:3],N)
    g=X[:,1]>0.05; lo,hi=X[g].min(0),X[g].max(0)
    if center: X[:,0]-=(lo[0]+hi[0])/2; X[:,2]-=(lo[2]+hi[2])/2
    if fit: s=fit/max(hi[0]-lo[0],hi[2]-lo[2])
    if isinstance(s,(int,float)): s=(s,s,s)
    X*=np.array(s); 
    if minh is not None: X[:,1]=np.maximum(X[:,1],minh)
    o.P=[X];o.N=[N]; tri=X.reshape(-1,3,3); k=np.repeat((tri[:,:,1].max(1)>-0.02)&(np.linalg.norm(np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]),axis=1)>1e-7),3)
    for f in("P","N","T","L","F","B","W"): setattr(o,f,[np.concatenate(getattr(o,f))[k]])
    finish(name,o,sh=shade(o.P[0],o.N[0],o.F[0],.35))
def clipset(t,meshpart,clips):
    for n in walk(t):
        if n["mesh"] and meshpart in n["mesh"]: n["clips"]={k:(v,) for k,v in clips.items()}

# ---------- Bewegungen ----------
HM=.30; 
def human(t,clips): 
    for n in walk(t):
        if n["mesh"] and("skeletal/new" in n["mesh"] or "capes" in n["mesh"]): n["clips"]={k:(v,) for k,v in clips.items()}
CS=[("idle",14),("walk",14),("attack",18)]
SPEAR=dict(idle=I+"spearman/idle_ready_shield.dae",walk=I+"spearman/run_ready_shield.dae",attack=I+"spearman/attack_melee_01.dae"); SWORD=dict(idle=I+"swordsman/idle_ready_shield_01.dae",walk=I+"spearman/run_ready_shield.dae",attack=I+"swordsman/attack_melee_shield_03.dae"); BOW=dict(idle=I+"archer/idle_ready.dae",walk=I+"archer/run_ready.dae",attack=I+"archer/attack_ranged.dae")
JAV=dict(idle=I+"javelinist/idle_ready.dae",walk=I+"javelinist/run_ready.dae",attack=I+"javelinist/attack_ranged.dae")
E=np.eye(4); S="structures/"; heavy=SKIP+("hand_","skull"); low=heavy+("barrel","pithos","amphora","plant","ivy","tree","bush","cypress","palm")
def villager(nm,fem,act):
    if fem: t=T(act)
    else: t=T(act); strip(t,"weapon_R","shield","helmet","sheath_01_R","sheath_01_L")
    x="f" if fem else "m"
    c=dict(idle=B+f"citizen/idle_relax_{'f' if fem else 'm_a'}.dae",walk=B+f"citizen/jog_{x}.dae",carryF=G+f"carry_grain_{x}.dae",carryW=G+f"carry_wood_{x}.dae",carryG=G+f"carry_ore_{x}.dae",chop=G+"gather_wood.dae",mine=G+"gather_mine.dae",pick=G+f"gather_fruit_{x}.dae",farm=G+"farming.dae",build=B+"citizen/build.dae",attack=I+"swordsman/attack_melee_shield_01.dae")
    human(t,c); TL="props/units/tools/"
    prop(t,"weapon_L",TL+"axe.xml",{"chop"}); prop(t,"weapon_R",TL+"pick.xml",{"mine"}); prop(t,"weapon_R",TL+"mallet.xml",{"build","attack"}); prop(t,"root",TL+"basket_berries.xml",{"pick"})
    prop(t,"weapon_L" if False else "weapon_R","props/units/shuttle_wood.xml",{"carryW"}); prop(t,"weapon_R","props/units/shuttle_metal.xml",{"carryG"}); prop(t,"back","props/units/shuttle_basket_back.xml",{"carryF"}); prop(t,"weapon_R",TL+"hoe.xml",{"farm"})
    unit(nm,t,[("idle",14),("walk",14),("carryF",14),("carryW",14),("carryG",14),("chop",18),("mine",18),("pick",16),("farm",18),("build",16),("attack",16)],HM)
def horseman(nm,act,sp,arm="props/units/weapons/spear.xml",sc=.27):
    t=T(act); rider=[p for a,p in t["props"] if a=="rider"][0]
    if "hero" not in nm: rider["props"]=[(a,p) for a,p in rider["props"] if "cape" not in p["actor"] and a!="back"]
    t["clips"]={k:(v,) for k,v in dict(idle=Q+"horse_idle_01.dae",walk=Q+"horse_gallop.dae",attack=Q+"horse_attack_01.dae").items()}
    if sp:
        strip(rider,"weapon_R"); prop(rider,"weapon_R",arm); c=dict(idle=R+"spearman/idle_shield_relax_shoulder_01.dae",walk=R+"spearman/gallop_shield_ready.dae",attack=R+"spearman/attack_melee_shield_01.dae")
    else: strip(rider,"weapon_R"); prop(rider,"weapon_R",arm); c=dict(idle=R+"spearman/idle_shield_relax_shoulder_01.dae",walk=R+"spearman/gallop_shield_relax.dae",attack=R+"spearman/attack_melee_shield_01.dae")
    for n in walk(rider):
        if n["mesh"] and "skeletal/new" in n["mesh"]: n["clips"]={k:(v,) for k,v in c.items()}
        if n["mesh"] and "capes" in n["mesh"]: n["clips"]={k:(v,) for k,v in c.items()}
    # Pferdehaar folgt dem Pferdeskelett
    for a,p in t["props"]:
        if a!="rider" and p["mesh"] and load(MES+p["mesh"]).find_mesh()[0].inst[0][0]=="instance_controller": p["clips"]=t["clips"]
    unit(nm,t,[("idle",14),("walk",14),("attack",18)],sc)
def lane(name,act,width,height,depth,anim=None,sk=low,only=None):
    """Mauerstück oder Tor: Länge, Höhe über dem Boden und Tiefe getrennt festlegen, damit die Teile aneinanderpassen"""
    t=resolve(act)
    if anim: t["clips"]={"x":(anim,)}
    convert._pc.clear(); o=Out(); add_tree(o,t,lambda c,f:np.eye(4),layers,None,sk); A,_=bake(o,[("x",1)],FLIP); B=np.concatenate(o.B)[:,0]; P=np.concatenate(o.P)
    M=A[0][B]; X=np.einsum('vij,vj->vi',M[:,:,:3],P)+M[:,:,3]; g=X[:,1]>.05; lo,hi=X[g].min(0),X[g].max(0)
    static(name,[(t,E)],(width/(hi[0]-lo[0]),height/hi[1],depth/(hi[2]-lo[2])),skip=sk)
def size(act):
    """Grundfläche und Höhe über dem Boden"""
    convert._pc.clear(); o=Out(); add_tree(o,resolve(act),lambda c,f:np.eye(4),layers,None,low); A,_=bake(o,[("x",1)],E); B0=np.concatenate(o.B)[:,0]; P=np.concatenate(o.P); M=A[0][B0]
    X=np.einsum('vij,vj->vi',M[:,:,:3],P)+M[:,:,3]; X=X[X[:,1]>.05]; return X.min(0),X.max(0)
def at(act,w,h,x=0,z=0,turn=0):
    """Bauteil auf Breite w und Höhe h bringen und an (x,z) stellen"""
    lo,hi=size(act); k=w/max(hi[0]-lo[0],hi[2]-lo[2]); C=np.eye(4); C[0,3]=-(lo[0]+hi[0])/2; C[2,3]=-(lo[2]+hi[2])/2; D=np.eye(4); D[0,3]=x; D[2,3]=-z
    return (act,D@rotY(turn)@np.diag([k,h/hi[1],k,1.0])@C)
def group(name,*parts): static(name,list(parts),1.0,center=False,skip=low)

def ELE(t,nm="elephant",EL=Q+"elephant_african_forest_",sc=.3):
    t["clips"]=dict(idle=(EL+"idle_01.dae",),walk=(EL+"walk.dae",),attack=(EL+"attack_melee_01.dae",)); D=B+"rider/elephantry/driver/"
    for n in walk(t):
        if n["mesh"] and "skeletal/new" in n["mesh"]: n["clips"]={k:(v,) for k,v in dict(idle=D+"idle_ready.dae",walk=D+"walk_relax.dae",attack=D+"attack_melee_shield_01.dae").items()}
    unit(nm,t,CS,sc)
if PACK=="models":
    # ---------- Grundpaket: Natur, Palisade, Belagerung, gemeinsame Einheiten ----------
    t=T("units/romans/siege_onager.xml"); t["clips"]={"idle":("mechanical/siege_onager_idle.dae",),"attack":("mechanical/siege_onager_attack.dae",)}; unit("catapult",t,[("idle",2),("attack",30)],.20)
    static("farm",[(S+"plot_field.xml",E)],0,fit=2.0)
    PA="props/special/palisade_rocks_"
    lane("w1_wall",PA+"short.xml",1.08,1.2,.42); lane("w1_post",PA+"tower.xml",.8,1.55,.8); 
    for st in("closed","open"): lane("w1_gate"+("_open" if st=="open" else ""),PA+"gate.xml",2.3,1.75,.55,f"mechanical/palisade_rocks_gate_{st}.dae")
    t=T("units/gauls/infantry_spearman_e.xml"); strip(t,"weapon_R","shield"); prop(t,"weapon_L","props/units/weapons/gastraphetes.xml"); human(t,dict(idle=I+"gastraphetes/idle_relax_01.dae",walk=I+"gastraphetes/jog.dae",attack=I+"gastraphetes/attack_ranged.dae")); unit("crossbow",t,CS,HM*.95)
    t=T("units/romans/healer.xml"); human(t,dict(idle=B+"citizen/idle_relax_h_m.dae",walk=B+"citizen/walk_relax_h_m.dae",attack=B+"citizen/healing_m.dae")); unit("healer",t,CS,HM*.98)
    t=T("units/persians/cavalry_archer_b_m.xml"); t["clips"]=dict(idle=(Q+"horse_idle_01.dae",),walk=(Q+"horse_gallop.dae",),attack=(Q+"horse_idle_02.dae",))
    for n in walk(t):
        if n["mesh"] and "skeletal/new" in n["mesh"]: n["clips"]={k:(v,) for k,v in dict(idle=R+"archer/idle_relax.dae",walk=R+"archer/gallop_ready.dae",attack=R+"archer/attack_ranged_hip.dae").items()}
    for a,p in t["props"]:
        if a!="rider" and p["mesh"] and load(MES+p["mesh"]).find_mesh()[0].inst[0][0]=="instance_controller": p["clips"]=t["clips"]
    unit("horsearcher",t,CS,.27)
    ELE(T("units/carthaginians/elephantry_c_m.xml"))
    t=T("units/romans/siege_ram.xml"); t["clips"]={k:(f"mechanical/rome_ram_{v}.dae",) for k,v in dict(idle="idle",walk="move",attack="attack").items()}; unit("ram",t,[("idle",2),("walk",14),("attack",20)],.21)
    t=T("units/romans/trader.xml"); t["clips"]={k:(f"mechanical/trader_cart_{v}.dae",) for k,v in dict(idle="idle",walk="move").items()}
    for n in walk(t):
        if n["mesh"] and "skeletal/new" in n["mesh"]: n["clips"]=dict(idle=(B+"citizen/idle_relax_m_a.dae",),walk=(B+"citizen/walk_relax_m.dae",))
        elif n["mesh"] and ("horse" in n["mesh"]) and load(MES+n["mesh"]).find_mesh()[0].inst[0][0]=="instance_controller": n["clips"]=dict(idle=(Q+"horse_idle_01.dae",),walk=(Q+"horse_walk.dae",))
    unit("trader",t,[("idle",14),("walk",14)],.25)
    # ---------- Natur ----------
    static("tree0",[("flora/trees/snow_pine2.xml",E)],.155); static("tree1",[("flora/trees/pine_w.xml",E)],.145)
    ft=resolve("flora/trees/fir_tree_winter.xml"); static("tree2",[(ft,E)],.18)
    static("bush",[("props/flora/berry_bush.xml",E)],0,fit=1.15)
    static("mine1",[("geology/metalmine_polar_round_snow.xml",E)],0,fit=1.5); static("mine2",[("geology/metalmine_polar_square_snow.xml",E)],0,fit=1.7)
    static("rock1",[("geology/snow1.xml",E)],0,fit=.7); static("rock2",[("geology/snow2.xml",E)],0,fit=1.2)
    static("arrow",[("props/units/weapons/arrow_front.xml",E)],.42)
    static("stone",[("props/units/siege_artillery/stone_projectile_large.xml",E)],0,fit=.42,skip=())
elif PACK[0]=="f":
    # ---------- Ein Volk ----------
    X=lambda c:S+c+"/"
    ro,he,at_,sp_,ma,ga,ce,ca,pe,br=(X(c) for c in("romans","hellenes","athenians","spartans","macedonians","gauls","celts","carthaginians","persians","britons"))
    base=lambda c:dict(house=c+"house",depot=c+"storehouse",barracks=c+"barracks",range=c+"range",stable=c+"stable",workshop=c+"workshop",smithy=c+"blacksmith",market=c+"market",temple=c+"temple",fort=c+"fortress",wall=c+"wall_short",gate=c+"wall_gate",post=c+"wall_tower")
    V={
     "f0":dict(base(ro),tc=[ro+"camp",ro+"civic_centre",ro+"capitoline"],temple=ro+"temple_mars",tower=[ro+"scout_tower",ro+"wall_tower",ro+"tower_bolt"],gates="rome_wall_gate"),
     "f1":dict(base(he),tc=[sp_+"civic_center",at_+"civil_centre",he+"prytaneion"],house2=sp_+"house",barracks=at_+"barracks",fort=at_+"fortress",tower=[he+"wooden_tower",sp_+"defense_tower",he+"tower_bolt"],gates="hele_wall_gate"),
     "f2":dict(base(ga),tc=[ce+"homestead",ga+"civic_centre",ga+"wonder"],house2=ce+"house",barracks=br+"barracks",temple=ce+"temple",gate=ce+"wall_gate",tower=[ga+"wooden_tower",ga+"scout_tower",ga+"wall_tower"],gates="celt_wall_gate"),
     "f3":dict(base(ca),tc=[ca+"embassy",ca+"civil_centre",ca+"palace"],house2=ca+"apartment",tower=[ca+"wooden_tower",ca+"scout_tower",ca+"tower_bolt"],gates="kart_gate"),
     "f4":dict(base(pe),tc=[pe+"tachara",pe+"civil_centre",pe+"apadana"],house2=pe+"ice_house",tower=[pe+"wooden_tower",pe+"scout_tower",pe+"ballista_tower"],gates="pers_wall_gate"),
     "f5":dict(base(br),tc=[ce+"civil_center_winter",br+"crannog",br+"wonder"],house2=ce+"hut",market=ce+"market_winter",tower=[br+"wooden_tower",br+"scout_tower",br+"wall_tower"],gates="celt_wall_gate"),
    }[PACK]
    A=lambda k:V[k]+".xml"
    for i,a in enumerate(V["tc"]): static(f"tc{i+1}",[(a+".xml",E)],0,fit=[4.1,4.5,4.7][i],skip=low)
    for k,f in dict(house=2.15,house2=2.0,depot=2.35,barracks=3.4,range=3.4,stable=3.3,workshop=3.4,smithy=2.35,market=3.2,temple=3.15).items():
        if k in V: static(k,[(A(k),E)],0,fit=f,skip=low)
    # Türme und Mauern in Stufen: höher, breiter, wehrhafter
    for i,a in enumerate(V["tower"]): group(f"tower{i+1}",at(a+".xml",[1.05,1.3,1.6][i],[2.9,3.8,4.8][i]))
    for L,h,d in((2,1.6,.6),(3,2.15,.8)):
        lane(f"w{L}_wall",A("wall"),1.06,h,d); lane(f"w{L}_post",A("post"),[0,0,.98,1.25][L],h*1.42,[0,0,.98,1.25][L])
        for st in("closed","open"): lane(f"w{L}_gate"+("_open" if st=="open" else ""),A("gate"),[0,0,2.9,3.05][L],h*1.32,[0,0,.8,1.0][L],f"mechanical/{V['gates']}_{st}.dae")
    # Burg: Kernbau, dann Ecktürme, dann hohe Türme und ein Bergfried in der Mitte
    T3=V["tower"][2]+".xml"; F=A("fort"); C4=[(-1,-1),(1,-1),(-1,1),(1,1)]
    group("castle1",at(F,3.7,2.5))
    group("castle2",at(F,3.75,3.0),*[at(A("post"),1.0,3.3,x*1.7,z*1.7) for x,z in C4])
    group("castle3",at(F,3.7,3.4),*[at(T3,1.15,4.7,x*1.72,z*1.72) for x,z in C4],at(T3,1.35,5.9,0,-.55))
    # ---------- Leute ----------
    U=lambda c:"units/"+c+"/"
    r_,a_,s_,g_,k_,c_,p_,b_=(U(c) for c in("romans","athenians","spartans","gauls","celts","carthaginians","persians","britons"))
    W={
     "f0":dict(m=r_+"infantry_swordsman_b",f=r_+"female_citizen",spear=(r_+"infantry_spearman_b",r_+"infantry_spearman_e"),sword=(r_+"infantry_swordsman_a",r_+"infantry_swordsman_c"),bow=(r_+"infantry_javelinist_b",r_+"infantry_swordsman_e",1),skirm=r_+"infantry_javelinist_a",horse=(r_+"cavalry_spearman_b_m",r_+"cavalry_spearman_e_m"),scout=r_+"cavalry_javelinist_b_m",healer=r_+"healer"),
     "f1":dict(m=a_+"infantry_spearman_b",f=a_+"female_citizen",spear=(a_+"infantry_spearman_b",s_+"infantry_spearman_e"),sword=(s_+"infantry_swordsman_c",a_+"infantry_swordsman_c"),bow=(a_+"infantry_archer_b",a_+"infantry_archer_e",0),skirm=a_+"infantry_javelinist_a",horse=(s_+"cavalry_spearman_b_m",s_+"cavalry_spearman_e_m"),scout=a_+"cavalry_javelinist_b_m",healer=a_+"healer"),
     "f2":dict(m=g_+"infantry_spearman_b",f=k_+"female_citizen",spear=(g_+"infantry_spearman_b",g_+"infantry_spearman_e"),sword=(g_+"infantry_swordsman_b",g_+"infantry_swordsman_c"),bow=(g_+"infantry_spearman_a",g_+"infantry_spearman_e",1),skirm=g_+"infantry_javelinist_a",horse=(g_+"cavalry_swordsman_b_m",g_+"cavalry_swordsman_e_m"),scout=g_+"cavalry_javelinist_b_m",healer=k_+"healer"),
     "f3":dict(m=c_+"infantry_spearman_b",f=c_+"female_citizen",spear=(c_+"infantry_spearman_b",c_+"infantry_spearman_e"),sword=(c_+"infantry_swordsman_b",c_+"infantry_swordsman_e"),bow=(c_+"infantry_archer_b",c_+"infantry_archer_e",0),skirm=c_+"infantry_javelinist_a",horse=(c_+"cavalry_spearman_b_m",c_+"cavalry_spearman_e_m"),scout=c_+"cavalry_javelinist_b_m",healer=c_+"healer"),
     "f4":dict(m=p_+"infantry_javelinist_b",f=p_+"female_citizen",spear=(p_+"infantry_spearman_b",p_+"infantry_spearman_c"),sword=(p_+"infantry_spearman_a","persians_sword"),bow=(p_+"infantry_archer_b",p_+"infantry_archer_e",0),skirm=p_+"infantry_javelinist_a",horse=(p_+"cavalry_spearman_b_m",p_+"cavalry_spearman_e_m"),scout=p_+"cavalry_javelinist_b_m",healer=p_+"healer"),
     "f5":dict(m=b_+"infantry_spearman_b",f=k_+"female_citizen",spear=(b_+"infantry_spearman_b",b_+"infantry_spearman_e"),sword=(b_+"infantry_spearman_a",b_+"infantry_swordsman_c"),bow=(b_+"infantry_slinger_b",b_+"infantry_spearman_e",1),skirm=b_+"infantry_javelinist_a",horse=(b_+"cavalry_swordsman_b_m",b_+"cavalry_swordsman_e_m"),scout=b_+"cavalry_javelinist_b_m",healer=k_+"healer"),
    }[PACK]
    villager("villager",0,W["m"]+".xml"); villager("villagerF",1,W["f"]+".xml")
    PW="props/units/weapons/"
    for i in(0,1):
        t=T(W["spear"][i]+".xml"); human(t,SPEAR); unit(f"spear{i+1}",t,CS,HM*(.93+.03*i))
        a=W["sword"][i]; t=T((p_+"infantry_spearman_e" if a=="persians_sword" else a)+".xml")
        if "spearman" in a or "_sword" in a: strip(t,"weapon_R"); prop(t,"weapon_R",PW+("axe_sagaris.xml" if PACK=="f4" else "broadsword.xml"))
        human(t,SWORD); unit(f"sword{i+1}",t,CS,HM*(.94+.03*i))
        t=T(W["bow"][i]+".xml"); strip(t,"shield")
        if W["bow"][2]: strip(t,"weapon_R","weapon_L","weapon_bow","back"); prop(t,"weapon_bow",PW+"bow_recurve.xml"); prop(t,"back","props/units/quiver_greek_back.xml"); prop(t,"weapon_R",PW+"arrow_back.xml",{"attack"})
        human(t,BOW); unit(f"archer{i+1}",t,CS,HM*.93)
        horseman(f"knight{i+1}",W["horse"][i]+".xml",1)
    t=T(W["skirm"]+".xml"); human(t,JAV); unit("skirm",t,CS,HM*.93)
    horseman("scout",W["scout"]+".xml",0)
    t=T(W["healer"]+".xml"); human(t,dict(idle=B+"citizen/idle_relax_h_m.dae",walk=B+"citizen/walk_relax_h_m.dae",attack=B+"citizen/healing_m.dae")); unit("healer",t,CS,HM*.98)
    if PACK=="f4": t=T(p_+"elephantry_c_m.xml"); ELE(t)
if PACK=="sparta":
    H=I+"hoplite/"
    for nm,helm in(("spartan",True),("spartanB",False)):
        t=T("units/spartans/hero_infantry_spearman_leonidas_300.xml"); strip(t,"sheath_02_L",*([] if helm else ["helmet","root"]))
        human(t,dict(idle=H+"idle_relax_01.dae",walk=H+"run_ready.dae",attack=H+"attack_melee_01.dae",front=H+"idle_ready_front.dae",back=H+"idle_ready_back.dae",talk=H+"idle_relax_04.dae",cheer=I+"promotion.dae"))
        unit(nm,t,[("idle",14),("walk",14),("attack",18),("front",12),("back",12),("talk",16),("cheer",20)],HM)
if PACK[0]=="h" and PACK!="hx":
    # ---------- Helden: drei je Volk, passend zu HEROES in defs.ts ----------
    HS=CS+[("cheer",18)]; CH=dict(cheer=I+"promotion.dae"); PW="props/units/weapons/"; sword=PW+"xiphos_alexander.xml"
    def foot(i,act,c,sc=HM*1.12): t=T("units/"+act+".xml"); human(t,dict(c,**CH)); unit(f"hero{i}",t,HS,sc)
    def ride(i,act,arm): horseman(f"hero{i}","units/"+act+"_m.xml",1,arm,.3)
    def bow(i,act): foot(i,act,BOW)
    def chariot(i,act):
        t=T("units/"+act+"_m.xml"); strip(t,"horse1","horse4"); t["clips"]=dict(idle=("mechanical/pers_chariot_e_idle.dae",),walk=("mechanical/pers_chariot_e_move.dae",),attack=("mechanical/pers_chariot_e_idle.dae",))
        for a,p in t["props"]:
            if a.startswith("horse"): p["clips"]=dict(idle=(Q+"horse_idle_01.dae",),walk=(Q+"horse_gallop.dae",),attack=(Q+"horse_idle_02.dae",))
            elif a.startswith("rider"): human(p,dict(idle=BOW["idle"],walk=BOW["idle"],attack=BOW["attack"]))
            elif a.startswith("driver"): human(p,{k:B+"citizen/idle_relax_m_a.dae" for k in("idle","walk","attack")})
            elif p["mesh"] and load(MES+p["mesh"]).find_mesh()[0].inst[0][0]=="instance_controller": p["clips"]=t["clips"]
        unit(f"hero{i}",t,CS,.25)
    if PACK=="h0": foot(1,"romans/hero_infantry_swordsman_maximus",SWORD); foot(2,"romans/hero_infantry_swordsman_marcellus",SWORD); ride(3,"romans/hero_cavalry_swordsman_scipio",PW+"gladius.xml")
    if PACK=="h1": foot(1,"athenians/hero_infantry_spearman_pericles",SPEAR); foot(2,"spartans/hero_infantry_swordsman_brasidas",SWORD); ride(3,"macedonians/hero_cavalry_swordsman_alexander",sword)
    if PACK=="h2": foot(1,"gauls/hero_infantry_swordsman_brennus",SWORD); foot(2,"gauls/hero_infantry_swordsman_vercingetorix",SWORD); ride(3,"gauls/hero_cavalry_spearman_viridomarus",PW+"spear.xml")
    if PACK=="h3": foot(1,"carthaginians/hero_infantry_swordsman_hamilcar",SWORD); ride(2,"carthaginians/hero_cavalry_spearman_maharbal",PW+"spear.xml"); ELE(T("units/carthaginians/hero_elephantry_hannibal_m.xml"),"hero3",Q+"elephant_asian_",.3)
    if PACK=="h4": ride(1,"persians/hero_cavalry_spearman_cyrus",PW+"spear.xml"); bow(2,"persians/hero_infantry_archer_xerxes"); chariot(3,"persians/hero_chariot_archer_xerxes")
    if PACK=="h5": foot(1,"britons/hero_infantry_swordsman_boudicca",SWORD); foot(2,"britons/hero_infantry_swordsman_caratacos",SWORD); ride(3,"britons/hero_cavalry_swordsman_cunobelin",PW+"csword.xml")
if PACK=="hx":
    # ---------- Die Familie: FAMILY in defs.ts, gleiche Reihenfolge ----------
    HS=CS+[("cheer",18)]; CH=dict(cheer=I+"promotion.dae"); PW="props/units/weapons/"; TL="props/units/tools/"
    HEALF=dict(idle=B+"citizen/idle_relax_h_f.dae",walk=B+"citizen/walk_relax_h_f.dae",attack=B+"citizen/healing_f.dae"); HEALM=dict(idle=B+"citizen/idle_relax_h_m.dae",walk=B+"citizen/walk_relax_h_m.dae",attack=B+"citizen/healing_m.dae")
    FEM=dict(idle=B+"citizen/idle_relax_f.dae",walk=B+"citizen/jog_f.dae",attack=I+"swordsman/attack_melee_shield_01.dae"); MAN=dict(idle=B+"citizen/idle_relax_m_a.dae",walk=B+"citizen/jog_m.dae",attack=B+"citizen/build.dae")
    def fig(i,act,c,off=(),on=(),sc=HM*1.12):
        t=T("units/"+act+".xml"); strip(t,*off)
        for q,a in on: prop(t,q,a)
        human(t,dict(c,**CH)); unit(f"hero{i}",t,HS,sc)
    ARMS=("weapon_R","weapon_L","weapon_bow","shield","shield_arm","back","sheath_01_R","sheath_01_L","sheath_02_R","sheath_02_L")
    CAPE=("root","props/units/capes/cape_long_player.xml")
    fig(1,"romans/female_citizen",HEALF,ARMS,[("weapon_R",PW+"kart_healer_staff.xml"),CAPE])
    fig(2,"athenians/hero_healer_hippocrates",HEALM)
    fig(3,"ptolemies/hero_infantry_archer_cleopatra",HEALF,ARMS,[CAPE])
    horseman("hero4","units/macedonians/hero_cavalry_swordsman_craterus_m.xml",1,PW+"xiphos_alexander.xml",.3)
    fig(5,"spartans/female_gorgo",FEM,ARMS,[("weapon_R",PW+"axe_double.xml"),CAPE])
    fig(6,"gauls/infantry_spearman_b",MAN,ARMS+("helmet",),[("weapon_R",TL+"mallet.xml"),("back","props/units/shuttle_basket_back.xml")])
    fig(7,"celts/female_citizen",FEM,ARMS,[("weapon_R",PW+"kush_nubian_mace.xml")])
    fig(8,"macedonians/hero_infantry_swordsman_demetrius",SWORD)
# ---------- Texturen ----------
def alpha_im(f):
    im=Image.open(f); return im.convert("RGBA")
def put(lst,size,pre):
    out=[]
    for i,b in enumerate(lst):
        im=alpha_im(TEX+b); r=im.convert("RGB").resize((size,size),Image.LANCZOS); a=im.getchannel("A").resize((size,size),Image.LANCZOS)
        o=Image.new("RGB",(size*2,size)); o.paste(r,(0,0)); o.paste(a.convert("RGB"),(size,0)); fn=f"tex/{PACK}_{pre}{i}.webp"; o.save(OUT+"/"+fn,quality=74,method=6); out.append(fn)
    return out
BS,SS=1024,512 if PACK=="sparta" or PACK[0]=="h" else 256
tx=dict(big=dict(size=BS,files=put(big,BS,"b")),small=dict(size=SS,files=put(small,SS,"s")))
if PACK=="models":
    TT=ART+"textures/terrain/types/"; TL=["alpine_snow_a.dds","alpine_snow_rocky.dds","alpine_arctic/cliff_02.png","alpine_arctic/gravel_dirt_01.png","alpine_arctic/forestfloor_02.png","alpine_arctic/ice_01.png","alpine_cliff_snow.dds","alpine_arctic/paving_stones_01.png"]
    fs=[]
    for i,f in enumerate(TL): Image.open(TT+f).convert("RGB").resize((512,512),Image.LANCZOS).save(f"{OUT}/tex/t{i}.webp",quality=84,method=6); fs.append(f"tex/t{i}.webp")
    tx["ground"]=dict(size=512,files=fs)
V=b"".join(blobV);Ix=b"".join(blobI);An=b"".join(blobA)
# v in Einheiten von Vertices (22 Byte? -> stride)
st=np.zeros(0,dtype=[('p','u2',3),('w','u1'),('b0','u1'),('n','i1',3),('b1','u1'),('u','f2',2),('l','u1'),('f','u1'),('ao','u1'),('pad','u1')]).itemsize
for m in models.values():
    for p in m["parts"]: p["v"][0]//=st
    if "a" in m: m["a"][0]//=2
pad=lambda b:b+b"\0"*(-len(b)%4)
V,Ix,An=pad(V),pad(Ix),pad(An)
# Bilder hinten anhängen: eine Datei statt vieler Anfragen an das Host-Handy
pos=len(V)+len(Ix)+len(An); imgs=[]
for t in tx.values():
    for k,f in enumerate(t["files"]): d=open(OUT+"/"+f,"rb").read(); t["files"][k]=[pos,len(d)]; pos+=len(d); imgs.append(d)
open(OUT+f"/{PACK}.bin","wb").write(V+Ix+An+b"".join(imgs))
json.dump(dict(stride=st,size=pos,off=[0,len(V),len(V)+len(Ix)],tex=tx,models=models),open(OUT+f"/{PACK}.json","w"),separators=(",",":"))
print("big",big,"\nsmall",small); print("bin MB",round((len(V)+len(Ix)+len(An))/1e6,2),"tex MB",round(sum(os.path.getsize(OUT+"/tex/"+f) for f in os.listdir(OUT+"/tex"))/1e6,2),"stride",st)
