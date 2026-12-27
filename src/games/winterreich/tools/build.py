# Baut public/games/winterreich/world/ aus den Modellen von 0 A.D. (siehe README.md)
import sys,json,os,io; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np, convert
from convert import *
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
def finish(name,o,anim=None,info=None,h=None):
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
        rec=np.zeros(m.sum(),dtype=[('p','u2',3),('w','u1'),('b0','u1'),('n','i1',3),('b1','u1'),('u','f2',2),('l','u1'),('f','u1'),('pad','u2')])
        rec['p']=q;rec['n']=n;rec['u']=u;rec['l']=np.where(L[m]>=100,L[m]-100,L[m]);rec['f']=F[m];rec['b0']=Bn[m][:,0];rec['b1']=Bn[m][:,1];rec['w']=np.round(W[m][:,0]*255)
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
    finish(name,o,A,info)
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
    finish(name,o)
def clipset(t,meshpart,clips):
    for n in walk(t):
        if n["mesh"] and meshpart in n["mesh"]: n["clips"]={k:(v,) for k,v in clips.items()}

# ---------- Figuren ----------
HM=.30; 
def human(t,clips): 
    for n in walk(t):
        if n["mesh"] and("skeletal/new" in n["mesh"] or "capes" in n["mesh"]): n["clips"]={k:(v,) for k,v in clips.items()}
for nm,fem,act in(("villager",0,"units/gauls/infantry_spearman_b.xml"),("villagerF",1,"units/celts/female_citizen.xml"),("villager2",0,"units/athenians/infantry_spearman_b.xml"),("villagerF2",1,"units/athenians/female_citizen.xml"),("villager3",0,"units/romans/infantry_swordsman_b.xml"),("villagerF3",1,"units/romans/female_citizen.xml")):
    if fem: t=T(act)
    else: t=T(act); strip(t,"weapon_R","shield","helmet","sheath_01_R","sheath_01_L")
    x="f" if fem else "m"
    c=dict(idle=B+f"citizen/idle_relax_{'f' if fem else 'm_a'}.dae",walk=B+f"citizen/jog_{x}.dae",carryF=G+f"carry_grain_{x}.dae",carryW=G+f"carry_wood_{x}.dae",carryG=G+f"carry_ore_{x}.dae",chop=G+"gather_wood.dae",mine=G+"gather_mine.dae",pick=G+f"gather_fruit_{x}.dae",farm=G+"farming.dae",build=B+"citizen/build.dae",attack=I+"swordsman/attack_melee_shield_01.dae")
    human(t,c); TL="props/units/tools/"
    prop(t,"weapon_L",TL+"axe.xml",{"chop"}); prop(t,"weapon_R",TL+"pick.xml",{"mine"}); prop(t,"weapon_R",TL+"mallet.xml",{"build","attack"}); prop(t,"root",TL+"basket_berries.xml",{"pick"})
    prop(t,"weapon_L" if False else "weapon_R","props/units/shuttle_wood.xml",{"carryW"}); prop(t,"weapon_R","props/units/shuttle_metal.xml",{"carryG"}); prop(t,"back","props/units/shuttle_basket_back.xml",{"carryF"}); prop(t,"weapon_R",TL+"hoe.xml",{"farm"})
    unit(nm,t,[("idle",14),("walk",14),("carryF",14),("carryW",14),("carryG",14),("chop",18),("mine",18),("pick",16),("farm",18),("build",16),("attack",16)],HM)
CS=[("idle",14),("walk",14),("attack",18)]
t=T("units/gauls/infantry_spearman_e.xml"); human(t,dict(idle=I+"spearman/idle_ready_shield.dae",walk=I+"spearman/run_ready_shield.dae",attack=I+"spearman/attack_melee_01.dae")); unit("spear",t,CS,HM*.93)
t=T("units/gauls/infantry_swordsman_e.xml"); human(t,dict(idle=I+"swordsman/idle_ready_shield_01.dae",walk=I+"spearman/run_ready_shield.dae",attack=I+"swordsman/attack_melee_shield_03.dae")); unit("captain",t,CS,HM*.98)
t=T("units/britons/infantry_spearman_e.xml"); strip(t,"weapon_R","shield","helmet"); prop(t,"weapon_bow","props/units/weapons/bow_recurve.xml"); prop(t,"back","props/units/quiver_greek_back.xml"); prop(t,"helmet","props/units/helmets/hele_pilos.xml"); prop(t,"weapon_R","props/units/weapons/arrow_back.xml",{"attack"})
human(t,dict(idle=I+"archer/idle_ready.dae",walk=I+"archer/run_ready.dae",attack=I+"archer/attack_ranged.dae")); unit("archer",t,CS,HM*.93)
SPEAR=dict(idle=I+"spearman/idle_ready_shield.dae",walk=I+"spearman/run_ready_shield.dae",attack=I+"spearman/attack_melee_01.dae"); SWORD=dict(idle=I+"swordsman/idle_ready_shield_01.dae",walk=I+"spearman/run_ready_shield.dae",attack=I+"swordsman/attack_melee_shield_03.dae"); BOW=dict(idle=I+"archer/idle_ready.dae",walk=I+"archer/run_ready.dae",attack=I+"archer/attack_ranged.dae")
for nm,act,c,sz in(("spear1","units/britons/infantry_spearman_b.xml",SPEAR,.93),("spear2","units/athenians/infantry_spearman_a.xml",SPEAR,.93),("captain2","units/athenians/hero_infantry_spearman_pericles.xml",SPEAR,.97),("spear3","units/romans/infantry_swordsman_b.xml",SWORD,.93),("captain3","units/romans/infantry_swordsman_e.xml",SWORD,.97),("archer2","units/athenians/infantry_archer_b.xml",BOW,.93),("archer3","units/athenians/infantry_archer_e.xml",BOW,.93)):
    t=T(act)
    if c is BOW: strip(t,"shield")
    human(t,c); unit(nm,t,CS,HM*sz)
for nm,act,sp in(("knight","units/gauls/cavalry_swordsman_e_m.xml",1),("scout","units/gauls/cavalry_javelinist_b_m.xml",0),("scout2","units/athenians/cavalry_javelinist_b_m.xml",0),("knight3","units/romans/cavalry_auxiliary_e_m.xml",1)):
    t=T(act); rider=[p for a,p in t["props"] if a=="rider"][0]
    if nm[-1] in "23": rider["props"]=[(a,p) for a,p in rider["props"] if "cape" not in p["actor"] and a!="back"]
    t["clips"]={k:(v,) for k,v in dict(idle=Q+"horse_idle_01.dae",walk=Q+"horse_gallop.dae",attack=Q+"horse_attack_01.dae").items()}
    if sp:
        strip(rider,"weapon_R"); prop(rider,"weapon_R","props/units/weapons/spear.xml"); c=dict(idle=R+"spearman/idle_shield_relax_shoulder_01.dae",walk=R+"spearman/gallop_shield_ready.dae",attack=R+"spearman/attack_melee_shield_01.dae")
    else: strip(rider,"weapon_R"); prop(rider,"weapon_R","props/units/weapons/spear.xml"); c=dict(idle=R+"spearman/idle_shield_relax_shoulder_01.dae",walk=R+"spearman/gallop_shield_relax.dae",attack=R+"spearman/attack_melee_shield_01.dae")
    for n in walk(rider):
        if n["mesh"] and "skeletal/new" in n["mesh"]: n["clips"]={k:(v,) for k,v in c.items()}
    # Pferdehaar folgt dem Pferdeskelett
    for a,p in t["props"]:
        if a!="rider" and p["mesh"] and load(MES+p["mesh"]).find_mesh()[0].inst[0][0]=="instance_controller": p["clips"]=t["clips"]
    unit(nm,t,[("idle",14),("walk",14),("attack",18)],.27)
t=T("units/romans/siege_onager.xml"); t["clips"]={"idle":("mechanical/siege_onager_idle.dae",),"attack":("mechanical/siege_onager_attack.dae",)}; unit("catapult",t,[("idle",2),("attack",30)],.20)
# ---------- Gebäude ----------
E=np.eye(4); S="structures/"
heavy=SKIP+("hand_","skull")
static("tc1",[(S+"gauls/civic_centre.xml",E)],0,fit=4.5); static("tc3",[(S+"gauls/fortress.xml",E)],0,fit=4.5)
static("house1",[(S+"gauls/house.xml",E)],0,fit=2.25); static("house2",[(S+"celts/longhouse.xml",E)],0,fit=2.25)
static("depot",[(S+"gauls/storehouse.xml",E)],0,fit=2.35)
static("farm",[(S+"plot_field.xml",E)],0,fit=2.0)
static("barracks",[(S+"britons/barracks.xml",E)],0,fit=3.4,skip=heavy); static("range",[(S+"gauls/range.xml",E)],0,fit=3.4,skip=heavy)
static("stable",[(S+"gauls/stable.xml",E)],0,fit=3.3,skip=heavy); static("workshop",[(S+"gauls/workshop.xml",E)],0,fit=3.5,skip=heavy)
static("smithy",[(S+"gauls/blacksmith.xml",E)],0,fit=2.3,skip=heavy); static("tower",[(S+"gauls/scout_tower.xml",E)],.19)
low=heavy+("barrel","pithos","amphora","plant","ivy")
CE,AT,HE,SP,RO=(S+x+"/" for x in("celts","athenians","hellenes","spartans","romans"))
static("a1_tc",[(CE+"homestead.xml",E)],0,fit=4.4,skip=low); static("a1_house",[(CE+"house.xml",E)],0,fit=2.1,skip=low); static("a1_house2",[(CE+"hut.xml",E)],0,fit=1.9,skip=low); static("a1_depot",[(CE+"farmstead.xml",E)],0,fit=2.3,skip=low); static("a1_barracks",[(CE+"civic_centre.xml",E)],0,fit=3.3,skip=low)
for a,L in(("a2",dict(tc=AT+"civil_centre",house=HE+"house",house2=SP+"house",depot=HE+"storehouse",barracks=AT+"barracks",range=HE+"range",smithy=HE+"blacksmith")),("a3",dict(tc=RO+"civic_centre",house=RO+"house",depot=RO+"storehouse",barracks=RO+"barracks",range=RO+"range",stable=RO+"stable",smithy=RO+"blacksmith"))):
    for k,act in L.items(): static(a+"_"+k,[(act+".xml",E)],0,fit=dict(tc=4.5,house=2.15,house2=2.15,depot=2.3,barracks=3.35,range=3.35,stable=3.3,workshop=3.4,smithy=2.35)[k],skip=low)
static("a2_tower",[(HE+"scout_tower.xml",E)],.17,skip=low); static("a3_tower",[(RO+"scout_tower.xml",E)],.17,skip=low)
# ---------- Befestigungen, Handel, Glaube und neue Einheiten ----------
def lane(name,act,width,height,depth,anim=None,sk=low,only=None):
    """Mauerstück oder Tor: Länge, Höhe über dem Boden und Tiefe getrennt festlegen, damit die Teile aneinanderpassen"""
    t=resolve(act)
    if anim: t["clips"]={"x":(anim,)}
    convert._pc.clear(); o=Out(); add_tree(o,t,lambda c,f:np.eye(4),layers,None,sk); A,_=bake(o,[("x",1)],FLIP); B=np.concatenate(o.B)[:,0]; P=np.concatenate(o.P)
    M=A[0][B]; X=np.einsum('vij,vj->vi',M[:,:,:3],P)+M[:,:,3]; g=X[:,1]>.05; lo,hi=X[g].min(0),X[g].max(0)
    static(name,[(t,E)],(width/(hi[0]-lo[0]),height/hi[1],depth/(hi[2]-lo[2])),skip=sk)
PA="props/special/palisade_rocks_"; IB=S+"iberians/"
lane("w1_wall",PA+"short.xml",1.08,1.2,.42); lane("w1_post",PA+"tower.xml",.8,1.55,.8); 
for st in("closed","open"): lane("w1_gate"+("_open" if st=="open" else ""),PA+"gate.xml",2.3,1.75,.55,f"mechanical/palisade_rocks_gate_{st}.dae")
lane("w2_wall",RO+"wall_short.xml",1.06,1.65,.62); lane("w2_post",RO+"wall_tower.xml",.98,2.45,.98)
for st in("closed","open"): lane("w2_gate"+("_open" if st=="open" else ""),RO+"wall_gate.xml",2.9,2.15,.8,f"mechanical/rome_wall_gate_{st}.dae")
lane("w3_wall",IB+"wall_short.xml",1.06,1.95,.72); lane("w3_post",IB+"wall_tower.xml",1.2,2.75,1.2)
for st in("closed","open"): lane("w3_gate"+("_open" if st=="open" else ""),IB+"wall_gate.xml",3.0,2.75,.95,f"mechanical/iber_wall_gate_{st}.dae")
lane("t2_tower",RO+"wall_tower.xml",1.45,4.1,1.45); lane("t3_tower",IB+"wall_tower.xml",1.75,4.6,1.75)
lane("castle",S+"iberians/fortress.xml",4.4,3.1,4.55)
lane("a2_market",HE+"market.xml",3.3,1.15,3.0); static("a3_market",[(RO+"market.xml",E)],0,fit=3.4,skip=low); static("market",[(S+"gauls/market.xml",E)],0,fit=3.2,skip=low)
static("a3_temple",[(RO+"temple_vesta.xml",E)],0,fit=3.1,skip=low); static("temple",[(S+"britons/temple.xml",E)],0,fit=3.3,skip=low)
JAV=dict(idle=I+"javelinist/idle_ready.dae",walk=I+"javelinist/run_ready.dae",attack=I+"javelinist/attack_ranged.dae")
for nm,act,c in(("skirm2","units/athenians/infantry_javelinist_a.xml",JAV),("skirm3","units/romans/infantry_javelinist_b.xml",JAV),("skirm","units/gauls/infantry_javelinist_a.xml",JAV)):
    t=T(act); human(t,c); unit(nm,t,CS,HM*.93)
t=T("units/gauls/infantry_spearman_e.xml"); strip(t,"weapon_R","shield"); prop(t,"weapon_L","props/units/weapons/gastraphetes.xml"); human(t,dict(idle=I+"gastraphetes/idle_relax_01.dae",walk=I+"gastraphetes/jog.dae",attack=I+"gastraphetes/attack_ranged.dae")); unit("crossbow",t,CS,HM*.95)
t=T("units/romans/healer.xml"); human(t,dict(idle=B+"citizen/idle_relax_h_m.dae",walk=B+"citizen/walk_relax_h_m.dae",attack=B+"citizen/healing_m.dae")); unit("healer",t,CS,HM*.98)
t=T("units/persians/cavalry_archer_b_m.xml"); t["clips"]=dict(idle=(Q+"horse_idle_01.dae",),walk=(Q+"horse_gallop.dae",),attack=(Q+"horse_idle_02.dae",))
for n in walk(t):
    if n["mesh"] and "skeletal/new" in n["mesh"]: n["clips"]={k:(v,) for k,v in dict(idle=R+"archer/idle_relax.dae",walk=R+"archer/gallop_ready.dae",attack=R+"archer/attack_ranged_hip.dae").items()}
for a,p in t["props"]:
    if a!="rider" and p["mesh"] and load(MES+p["mesh"]).find_mesh()[0].inst[0][0]=="instance_controller": p["clips"]=t["clips"]
unit("horsearcher",t,CS,.27)
t=T("units/carthaginians/elephantry_c_m.xml"); EL=Q+"elephant_african_forest_"; t["clips"]=dict(idle=(EL+"idle_01.dae",),walk=(EL+"walk.dae",),attack=(EL+"attack_melee_01.dae",)); D=B+"rider/elephantry/driver/"
for n in walk(t):
    if n["mesh"] and "skeletal/new" in n["mesh"]: n["clips"]={k:(v,) for k,v in dict(idle=D+"idle_ready.dae",walk=D+"walk_relax.dae",attack=D+"attack_melee_shield_01.dae").items()}
unit("elephant",t,CS,.3)
t=T("units/romans/siege_ram.xml"); t["clips"]={k:(f"mechanical/rome_ram_{v}.dae",) for k,v in dict(idle="idle",walk="move",attack="attack").items()}; unit("ram",t,[("idle",2),("walk",14),("attack",20)],.21)
t=T("units/romans/trader.xml"); t["clips"]={k:(f"mechanical/trader_cart_{v}.dae",) for k,v in dict(idle="idle",walk="move").items()}
for n in walk(t):
    if n["mesh"] and "skeletal/new" in n["mesh"]: n["clips"]=dict(idle=(B+"citizen/idle_relax_m_a.dae",),walk=(B+"citizen/walk_relax_m.dae",))
    elif n["mesh"] and ("horse" in n["mesh"]) and load(MES+n["mesh"]).find_mesh()[0].inst[0][0]=="instance_controller": n["clips"]=dict(idle=(Q+"horse_idle_01.dae",),walk=(Q+"horse_walk.dae",))
unit("trader",t,[("idle",14),("walk",14)],.25)
for nm,act,sz in(("sword2","units/athenians/infantry_swordsman_c.xml",.95),("sword3","units/romans/infantry_swordsman_c.xml",.95)):
    t=T(act); human(t,SWORD); unit(nm,t,CS,HM*sz)
# ---------- Natur ----------
static("tree0",[("flora/trees/snow_pine2.xml",E)],.155); static("tree1",[("flora/trees/pine_w.xml",E)],.145)
ft=resolve("flora/trees/fir_tree_winter.xml"); static("tree2",[(ft,E)],.18)
static("bush",[("props/flora/berry_bush.xml",E)],0,fit=1.15)
static("mine1",[("geology/metalmine_polar_round_snow.xml",E)],0,fit=1.5); static("mine2",[("geology/metalmine_polar_square_snow.xml",E)],0,fit=1.7)
static("rock1",[("geology/snow1.xml",E)],0,fit=.7); static("rock2",[("geology/snow2.xml",E)],0,fit=1.2)
static("arrow",[("props/units/weapons/arrow_front.xml",E)],.42)
static("stone",[("props/units/siege_artillery/stone_projectile_large.xml",E)],0,fit=.42,skip=())
# ---------- Texturen ----------
def alpha_im(f):
    im=Image.open(f); return im.convert("RGBA")
def put(lst,size,pre):
    out=[]
    for i,b in enumerate(lst):
        im=alpha_im(TEX+b); r=im.convert("RGB").resize((size,size),Image.LANCZOS); a=im.getchannel("A").resize((size,size),Image.LANCZOS)
        o=Image.new("RGB",(size*2,size)); o.paste(r,(0,0)); o.paste(a.convert("RGB"),(size,0)); fn=f"tex/{pre}{i}.webp"; o.save(OUT+"/"+fn,quality=80,method=6); out.append(fn)
    return out
BS,SS=1024,256
tx=dict(big=dict(size=BS,files=put(big,BS,"b")),small=dict(size=SS,files=put(small,SS,"s")))
TT=ART+"textures/terrain/types/"; TL=["alpine_snow_a.dds","alpine_snow_rocky.dds","alpine_arctic/cliff_02.png","alpine_arctic/gravel_dirt_01.png","alpine_arctic/forestfloor_02.png","alpine_arctic/ice_01.png","alpine_cliff_snow.dds","alpine_arctic/paving_stones_01.png"]
fs=[]
for i,f in enumerate(TL): Image.open(TT+f).convert("RGB").resize((512,512),Image.LANCZOS).save(f"{OUT}/tex/t{i}.webp",quality=84,method=6); fs.append(f"tex/t{i}.webp")
tx["ground"]=dict(size=512,files=fs)
V=b"".join(blobV);Ix=b"".join(blobI);An=b"".join(blobA)
# v in Einheiten von Vertices (22 Byte? -> stride)
st=np.zeros(0,dtype=[('p','u2',3),('w','u1'),('b0','u1'),('n','i1',3),('b1','u1'),('u','f2',2),('l','u1'),('f','u1'),('pad','u2')]).itemsize
for m in models.values():
    for p in m["parts"]: p["v"][0]//=st
    if "a" in m: m["a"][0]//=2
pad=lambda b:b+b"\0"*(-len(b)%4)
V,Ix,An=pad(V),pad(Ix),pad(An)
# Bilder hinten anhängen: eine Datei statt vieler Anfragen an das Host-Handy
pos=len(V)+len(Ix)+len(An); imgs=[]
for t in tx.values():
    for k,f in enumerate(t["files"]): d=open(OUT+"/"+f,"rb").read(); t["files"][k]=[pos,len(d)]; pos+=len(d); imgs.append(d)
open(OUT+"/models.bin","wb").write(V+Ix+An+b"".join(imgs))
json.dump(dict(stride=st,size=pos,off=[0,len(V),len(V)+len(Ix)],tex=tx,models=models),open(OUT+"/models.json","w"),separators=(",",":"))
print("big",big,"\nsmall",small); print("bin MB",round((len(V)+len(Ix)+len(An))/1e6,2),"tex MB",round(sum(os.path.getsize(OUT+"/tex/"+f) for f in os.listdir(OUT+"/tex"))/1e6,2),"stride",st)
