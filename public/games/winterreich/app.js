var pi=10,Di=0.1,ps=80,Ys=6,Ke={villager:{name:"Dorfbewohner",info:"Sammelt Rohstoffe und baut",cost:{food:50},time:8,hp:35,atk:3,cd:1.4,range:0,speed:2.1,sight:7,armor:0,pierce:0,age:1,pop:1,military:!1,bonus:{building:0.4}},scout:{name:"Späher",info:"Schnell, erkundet die Karte",cost:{food:60},time:9,hp:60,atk:4,cd:1.4,range:0,speed:3.9,sight:11,armor:0,pierce:2,age:1,pop:1,military:!0,bonus:{building:0.2}},spear:{name:"Speerträger",info:"Stark gegen Ritter",cost:{food:40,wood:25},time:9,hp:60,atk:6,cd:1.3,range:0.35,speed:2.1,sight:8,armor:1,pierce:0,age:1,pop:1,military:!0,bonus:{knight:3,scout:2.5,building:0.6}},archer:{name:"Bogenschütze",info:"Stark gegen Speerträger",cost:{wood:35,gold:30},time:10,hp:38,atk:6,cd:1.5,range:5.5,speed:2.1,sight:9,armor:0,pierce:0,age:1,pop:1,military:!0,projectile:"arrow",bonus:{spear:1.5,building:0.25}},knight:{name:"Ritter",info:"Stark gegen Bogenschützen",cost:{food:60,gold:65},time:14,hp:120,atk:11,cd:1.5,range:0,speed:3.2,sight:8,armor:2,pierce:3,age:2,pop:1,military:!0,bonus:{archer:1.3,catapult:1.8,building:0.5}},catapult:{name:"Katapult",info:"Zertrümmert Gebäude",cost:{wood:160,gold:110},time:22,hp:80,atk:26,cd:4,range:8,speed:1.4,sight:10,armor:0,pierce:5,age:3,pop:2,military:!0,projectile:"boulder",splash:1.4,bonus:{building:3.2}}},Xe={tc:{name:"Rathaus",info:"Bildet Dorfbewohner aus. Fällt dein letztes Rathaus, bist du raus.",cost:{wood:300,gold:150},time:60,hp:1600,size:4,age:2,sight:11,pop:10,trains:["villager","scout"],drop:!0,atk:6,range:7.5},house:{name:"Haus",info:"Platz für 8 weitere Leute",cost:{wood:40},time:12,hp:350,size:2,age:1,sight:5,pop:8},depot:{name:"Lager",info:"Abgabestelle. Neben Wald oder Gold bauen!",cost:{wood:70},time:12,hp:400,size:2,age:1,sight:6,drop:!0},farm:{name:"Feld",info:"Unendlich Nahrung für einen Dorfbewohner",cost:{wood:50},time:8,hp:150,size:2,age:1,sight:3,walkable:!0},barracks:{name:"Kaserne",info:"Bildet Speerträger aus",cost:{wood:130},time:22,hp:800,size:3,age:1,sight:7,trains:["spear"]},range:{name:"Schießstand",info:"Bildet Bogenschützen aus",cost:{wood:140},time:22,hp:750,size:3,age:1,sight:7,trains:["archer"]},stable:{name:"Stall",info:"Bildet Ritter aus",cost:{wood:150},time:24,hp:800,size:3,age:2,sight:7,trains:["knight"]},workshop:{name:"Werkstatt",info:"Baut Katapulte",cost:{wood:200,gold:60},time:28,hp:800,size:3,age:3,sight:7,trains:["catapult"]},smithy:{name:"Schmiede",info:"Bessere Waffen, Rüstung und Werkzeuge",cost:{wood:120},time:20,hp:700,size:2,age:1,sight:6},tower:{name:"Wachturm",info:"Schießt auf Feinde",cost:{wood:90,gold:60},time:26,hp:700,size:1,age:2,sight:11,atk:9,range:7.5},wonder:{name:"Weihnachtsbaum",info:"Steht er 2½ Minuten, hast du gewonnen!",cost:{food:600,wood:700,gold:600},time:90,hp:2200,size:4,age:3,sight:12}},Uh=["house","depot","farm","barracks","range","smithy","stable","tower","tc","workshop","wonder"],mi={tree:{name:"Tanne",kind:"wood",amount:100},bush:{name:"Beerenstrauch",kind:"food",amount:200},mine:{name:"Goldader",kind:"gold",amount:700}},Co={food:0.95,wood:0.85,gold:0.8,farm:0.72},Yr=10,Rn=["","Dorfzeit","Ritterzeit","Kaiserzeit"],hn={age:{name:"Zeitalter",info:"Schaltet neue Gebäude und Einheiten frei",at:"tc",levels:[{cost:{food:400},time:30,age:1},{cost:{food:700,gold:350},time:40,age:2}]},tools:{name:"Werkzeuge",info:"Dorfbewohner sammeln 20 % schneller",at:"smithy",levels:[{cost:{food:100,wood:80},time:20,age:1},{cost:{food:200,gold:120},time:30,age:2}]},weapons:{name:"Waffen",info:"Alle Kämpfer machen mehr Schaden",at:"smithy",levels:[{cost:{food:120,gold:60},time:25,age:1},{cost:{food:250,gold:180},time:35,age:2}]},armor:{name:"Rüstung",info:"Alle Kämpfer halten mehr aus",at:"smithy",levels:[{cost:{food:120,wood:80},time:25,age:1},{cost:{food:250,gold:150},time:35,age:2}]}},ms=150,Fh=150,Oh=110,Bh=90,on=["#d8313f","#2f6fe0","#f2b01e","#8b45c9","#19a08a","#f07a24"];var Zs=["Ho ho ho!","Hilfe, ich werde angegriffen!","Angriff!","Wer will Frieden?","Das Geschenk gehört mir!","Gleich fliegen Steine!"],Zr=["","Kinderleicht","Sehr leicht","Leicht","Mittel","Schwer","Extrem"],kh=3,zh=5;var Bt=null,gs,Io,Jn=!1;try{Jn=localStorage.getItem("wr-mute")==="1"}catch{}var Hh={};function Po(){if(Bt){if(Bt.state==="suspended")Bt.resume();return}try{Bt=new AudioContext,gs=Bt.createGain(),gs.gain.value=Jn?0:0.5,gs.connect(Bt.destination),Io=Bt.createBuffer(1,Bt.sampleRate,Bt.sampleRate);let e=Io.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}catch{Bt=null}}var Gh=()=>Jn;function Wh(){if(Jn=!Jn,Bt)gs.gain.value=Jn?0:0.5;try{localStorage.setItem("wr-mute",Jn?"1":"0")}catch{}return Jn}function Ot(e,t,n,i,s="sine",r=e){let a=Bt.createOscillator(),o=Bt.createGain();a.type=s,a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),t+n),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+0.008),o.gain.exponentialRampToValueAtTime(0.0008,t+n),a.connect(o).connect(gs),a.start(t),a.stop(t+n+0.02)}function Ui(e,t,n,i,s=1){let r=Bt.createBufferSource(),a=Bt.createBiquadFilter(),o=Bt.createGain();r.buffer=Io,a.type="bandpass",a.frequency.value=i,a.Q.value=s,o.gain.setValueAtTime(n,e),o.gain.exponentialRampToValueAtTime(0.0008,e+t),r.connect(a).connect(o).connect(gs),r.start(e,Math.random()*0.5,t+0.02)}function Fi(e,t,n,i=1.2){Ot(e,t,i,n),Ot(e*2.76,t,i*0.4,n*0.35),Ot(e*5.4,t,i*0.15,n*0.2)}var Ap={C:261.6,D:293.7,E:329.6,F:349.2,G:392,A:440,B:466.2,c:523.3,d:587.3},Rp=[["C",1],["F",0.75],["F",0.25],["F",1.5],["G",0.5],["A",0.75],["A",0.25],["A",1.5],["A",0.5],["G",0.5],["A",0.5],["B",1],["E",1],["G",1],["F",1.5]],Cp={chop:0.13,mine:0.16,build:0.15,sword:0.09,arrow:0.08,die:0.12,boom:0.15};function $e(e,t=1){if(!Bt||Jn||t<0.03||Bt.state!=="running")return;let n=Bt.currentTime+0.005;if(n-(Hh[e]??-9)<(Cp[e]??0.03))return;Hh[e]=n;let i=0.92+Math.random()*0.16;switch(e){case"tap":Ot(620,n,0.05,0.12,"triangle");break;case"order":Ot(420,n,0.07,0.14,"triangle",560);break;case"chop":Ui(n,0.07,0.35*t,900*i,2),Ot(170*i,n,0.08,0.22*t,"triangle",90);break;case"mine":Ot(1500*i,n,0.12,0.09*t,"triangle",1350),Ui(n,0.04,0.2*t,3200,3);break;case"build":Ot(260*i,n,0.07,0.22*t,"square",140),Ui(n,0.04,0.2*t,1500,2);break;case"sword":Ui(n,0.09,0.26*t,4200*i,5),Ot(2100*i,n,0.13,0.06*t,"sawtooth",1700);break;case"arrow":Ui(n,0.14,0.16*t,2600*i,1.4);break;case"boom":Ui(n,0.35,0.6*t,260,0.8),Ot(110,n,0.35,0.5*t,"sine",38);break;case"fall":Ui(n,0.9,0.7*t,420,0.6),Ot(90,n,0.7,0.5*t,"sine",32);break;case"die":Ot(300*i,n,0.2,0.12*t,"triangle",120);break;case"done":Fi(784,n,0.12,0.6),Fi(1047,n+0.1,0.12,0.8);break;case"age":[392,523,659,784].forEach((s,r)=>{Ot(s,n+r*0.16,r===3?0.9:0.24,0.16,"sawtooth"),Ot(s/2,n+r*0.16,r===3?0.9:0.24,0.14,"triangle")});break;case"alarm":for(let s of[0,1])Ot(330,n+s*0.34,0.28,0.16,"sawtooth",350),Ot(247,n+s*0.34,0.28,0.12,"sawtooth");break;case"sleigh":for(let s=0;s<18;s++){let r=n+s*0.13;Fi(2300+s%2*330,r,0.05*(s<9?s/9+0.2:2-s/9+0.2),0.2)}break;case"gift":[659,784,988,1319].forEach((s,r)=>Fi(s,n+r*0.08,0.13,0.7));break;case"bell":for(let s=0;s<3;s++)Fi(440,n+s*0.32,0.22,1);break;case"warn":Ot(210,n,0.13,0.16,"square",170);break;case"win":[523,659,784,1047,784,1047].forEach((s,r)=>{Fi(s,n+r*0.17,0.18,1.1),Ot(s/2,n+r*0.17,0.3,0.1,"sawtooth")});break;case"lose":[392,349,311,262].forEach((s,r)=>Ot(s,n+r*0.3,0.45,0.16,"triangle"));break;case"tune":{let s=n+0.1;for(let[r,a]of Rp)Fi(Ap[r]*2,s,0.09,1.3),s+=a*0.52;break}}}var Ru="188";var Cu=0,hl=1,Iu=2;var Xi=1,Pu=2,Ds=3,Us=0,ln=1,cn=2,qi=0,$i=1,cr=2,ul=3,dl=4,Lu=5;var Fs=100,Nu=101,Du=102,Uu=103,Fu=104,Ou=200,Bu=201,ku=202,zu=203,Hu=204,Gu=205,Wu=206,Vu=207,Xu=208,qu=209,$u=210,Yu=211,Zu=212,Ju=213,Ku=214,ju=0,Qu=1,ed=2,fl=3,td=4,nd=5,id=6,sd=7,rd=0,ad=1,od=2,Xn=0,pl=1,ml=2,gl=3,hr=4,xl=5,_l=6,yl=7;var Yi=301,bi=302,ur=303,dr=304,Ra=1000,Ca=1001,ld=1002,fn=1003,Ia=1004;var vl=1005;var qt=1006,cd=1007;var Mi=1008;var Nn=1009,hd=1010,ud=1011,fr=1012,bl=1013,Si=1014,qn=1015,Sn=1016,Ml=1017,Sl=1018,Zi=1020,dd=35902,fd=35899,pd=1021,md=1022,Dn=1023,Ji=1026,ri=1027,pr=1028,wl=1029,Ki=1030,Tl=1031;var El=1033,Pa=33776,La=33777,Na=33778,Da=33779,Al=35840,Rl=35841,Cl=35842,Il=35843,Pl=36196,Ll=37492,Nl=37496,Dl=37488,Ul=37489,Ua=37490,Fl=37491,Ol=37808,Bl=37809,kl=37810,zl=37811,Hl=37812,Gl=37813,Wl=37814,Vl=37815,Xl=37816,ql=37817,$l=37818,Yl=37819,Zl=37820,Jl=37821,Kl=36492,jl=36494,Ql=36495,ec=36283,tc=36284,Fa=36285,nc=36286;var ic=0,gd=1,ji="",Os="srgb",sc="srgb-linear",rc="linear",_t="srgb";var xd=512,_d=513,yd=514,ac=515,vd=516,bd=517,oc=518,lc=519;var cc=35048;var hc="300 es",uc=2000;function Ip(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Pp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Pp.Float16Array=Float16Array;function Lp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function rr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Md(){let e=rr("canvas");return e.style.display="block",e}var Vh={},Ls=null;function dc(...e){let t="THREE."+e.shift();if(Ls)Ls("log",t,...e);else console.log(t,...e)}function Sd(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ge(...e){e=Sd(e);let t="THREE."+e.shift();if(Ls)Ls("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function ze(...e){e=Sd(e);let t="THREE."+e.shift();if(Ls)Ls("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Vn(...e){let t=e.join(" ");if(t in Vh)return;Vh[t]=!0,Ge(...e)}function wd(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Td={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class ai{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lo=Math.PI/180,Ea=180/Math.PI;function Bs(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[e&255]+Kt[e>>8&255]+Kt[e>>16&255]+Kt[e>>24&255]+"-"+Kt[t&255]+Kt[t>>8&255]+"-"+Kt[t>>16&15|64]+Kt[t>>24&255]+"-"+Kt[n&63|128]+Kt[n>>8&255]+"-"+Kt[n>>16&255]+Kt[n>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function it(e,t,n){return Math.max(t,Math.min(n,e))}function Np(e,t){return(e%t+t)%t}function No(e,t,n){return(1-n)*e+n*t}function Oa(e){return Math.pow(2,Math.floor(Math.log2(e)))}function fc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dp(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=fc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Up(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=fc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class ae{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=s[r+0],d=s[r+1],f=s[r+2],x=s[r+3];if(u!==x||o!==h||l!==d||c!==f){let y=o*h+l*d+c*f+u*x;if(y<0)h=-h,d=-d,f=-f,x=-x,y=-y;let p=1-a;if(y<0.9995){let m=Math.acos(y),b=Math.sin(m);p=Math.sin(p*m)/b,a=Math.sin(a*m)/b,o=o*p+h*a,l=l*p+d*a,c=c*p+f*a,u=u*p+x*a}else{o=o*p+h*a,l=l*p+d*a,c=c*p+f*a,u=u*p+x*a;let m=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=m,l*=m,c*=m,u*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=s[r],h=s[r+1],d=s[r+2],f=s[r+3];return e[t]=a*f+c*u+o*d-l*h,e[t+1]=o*f+c*h+l*u-a*d,e[t+2]=l*f+c*d+a*h-o*u,e[t+3]=c*f-a*u-o*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),u=a(s/2),h=o(n/2),d=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=h*c*u+l*d*f,this._y=l*d*u-h*c*f,this._z=l*c*f+h*d*u,this._w=l*c*u-h*d*f;break;case"YXZ":this._x=h*c*u+l*d*f,this._y=l*d*u-h*c*f,this._z=l*c*f-h*d*u,this._w=l*c*u+h*d*f;break;case"ZXY":this._x=h*c*u-l*d*f,this._y=l*d*u+h*c*f,this._z=l*c*f+h*d*u,this._w=l*c*u-h*d*f;break;case"ZYX":this._x=h*c*u-l*d*f,this._y=l*d*u+h*c*f,this._z=l*c*f-h*d*u,this._w=l*c*u+h*d*f;break;case"YZX":this._x=h*c*u+l*d*f,this._y=l*d*u+h*c*f,this._z=l*c*f-h*d*u,this._w=l*c*u-h*d*f;break;case"XZY":this._x=h*c*u-l*d*f,this._y=l*d*u-h*c*f,this._z=l*c*f+h*d*u,this._w=l*c*u+h*d*f;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],h=n+a+u;if(h>0){let d=0.5/Math.sqrt(h+1);this._w=0.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(c-o)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*l+r*u-a*c,this.y=n+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Do.copy(this).projectOnVector(e),this.sub(Do)}reflect(e){return this.sub(Do.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Do=new D,Xh=new pn;class Ye{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],h=n[2],d=n[5],f=n[8],x=i[0],y=i[3],p=i[6],m=i[1],b=i[4],M=i[7],_=i[2],T=i[5],E=i[8];return s[0]=r*x+a*m+o*_,s[3]=r*y+a*b+o*T,s[6]=r*p+a*M+o*E,s[1]=l*x+c*m+u*_,s[4]=l*y+c*b+u*T,s[7]=l*p+c*M+u*E,s[2]=h*x+d*m+f*_,s[5]=h*y+d*b+f*T,s[8]=h*p+d*M+f*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=c*r-a*l,h=a*o-c*s,d=l*s-r*o,f=t*u+n*h+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=u*x,e[1]=(i*l-c*n)*x,e[2]=(a*n-i*r)*x,e[3]=h*x,e[4]=(c*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=d*x,e[7]=(n*o-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uo.makeScale(e,t)),this}rotate(e){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uo.makeRotation(-e)),this}translate(e,t){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uo.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Uo=new Ye,qh=new Ye().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),$h=new Ye().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Fp(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=si(s.r),s.g=si(s.g),s.b=si(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:qh,fromXYZ:$h,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:qh,fromXYZ:$h,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ot=Fp();function si(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Ps(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var xs;class pc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(xs===void 0)xs=rr("canvas");xs.width=e.width,xs.height=e.height;let i=xs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=si(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(si(t[n]/255)*255);else t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Op=0;class mr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Fo(i[r].image));else s.push(Fo(i[r]))}else s=Fo(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Fo(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return pc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Ge("Texture: Unable to serialize Texture."),{}}var Bp=0,Oo=new D;class Qt extends ai{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Qt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Bs(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=300;Qt.DEFAULT_ANISOTROPY=1;class bt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],u=o[8],h=o[1],d=o[5],f=o[9],x=o[2],y=o[6],p=o[10];if(Math.abs(c-h)<0.01&&Math.abs(u-x)<0.01&&Math.abs(f-y)<0.01){if(Math.abs(c+h)<0.1&&Math.abs(u+x)<0.1&&Math.abs(f+y)<0.1&&Math.abs(l+d+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,M=(d+1)/2,_=(p+1)/2,T=(c+h)/4,E=(u+x)/4,g=(f+y)/4;if(b>M&&b>_)if(b<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(b),i=T/n,s=E/n;else if(M>_)if(M<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(M),n=T/i,s=g/i;else if(_<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(_),n=E/s,i=g/s;return this.set(n,i,s,t),this}let m=Math.sqrt((y-f)*(y-f)+(u-x)*(u-x)+(h-c)*(h-c));if(Math.abs(m)<0.001)m=1;return this.x=(y-f)/m,this.y=(u-x)/m,this.z=(h-c)/m,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mc extends ai{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Qt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends mc{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class ks extends Qt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gc extends Qt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ht{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,u,h,d,f,x,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,u,h,d,f,x,y)}set(e,t,n,i,s,r,a,o,l,c,u,h,d,f,x,y){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=u,p[14]=h,p[3]=d,p[7]=f,p[11]=x,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/_s.setFromMatrixColumn(e,0).length(),s=1/_s.setFromMatrixColumn(e,1).length(),r=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=r*c,d=r*u,f=a*c,x=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=d+f*l,t[5]=h-x*l,t[9]=-a*o,t[2]=x-h*l,t[6]=f+d*l,t[10]=r*o}else if(e.order==="YXZ"){let h=o*c,d=o*u,f=l*c,x=l*u;t[0]=h+x*a,t[4]=f*a-d,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=d*a-f,t[6]=x+h*a,t[10]=r*o}else if(e.order==="ZXY"){let h=o*c,d=o*u,f=l*c,x=l*u;t[0]=h-x*a,t[4]=-r*u,t[8]=f+d*a,t[1]=d+f*a,t[5]=r*c,t[9]=x-h*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let h=r*c,d=r*u,f=a*c,x=a*u;t[0]=o*c,t[4]=f*l-d,t[8]=h*l+x,t[1]=o*u,t[5]=x*l+h,t[9]=d*l-f,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let h=r*o,d=r*l,f=a*o,x=a*l;t[0]=o*c,t[4]=x-h*u,t[8]=f*u+d,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*u+f,t[10]=h-x*u}else if(e.order==="XZY"){let h=r*o,d=r*l,f=a*o,x=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=h*u+x,t[5]=r*c,t[9]=d*u-f,t[2]=f*u-d,t[6]=a*c,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kp,e,zp)}lookAt(e,t,n){let i=this.elements;if(un.subVectors(e,t),un.lengthSq()===0)un.z=1;if(un.normalize(),gi.crossVectors(n,un),gi.lengthSq()===0){if(Math.abs(n.z)===1)un.x+=0.0001;else un.z+=0.0001;un.normalize(),gi.crossVectors(n,un)}return gi.normalize(),Jr.crossVectors(un,gi),i[0]=gi.x,i[4]=Jr.x,i[8]=un.x,i[1]=gi.y,i[5]=Jr.y,i[9]=un.y,i[2]=gi.z,i[6]=Jr.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],h=n[9],d=n[13],f=n[2],x=n[6],y=n[10],p=n[14],m=n[3],b=n[7],M=n[11],_=n[15],T=i[0],E=i[4],g=i[8],v=i[12],R=i[1],I=i[5],P=i[9],k=i[13],F=i[2],U=i[6],X=i[10],K=i[14],B=i[3],j=i[7],q=i[11],J=i[15];return s[0]=r*T+a*R+o*F+l*B,s[4]=r*E+a*I+o*U+l*j,s[8]=r*g+a*P+o*X+l*q,s[12]=r*v+a*k+o*K+l*J,s[1]=c*T+u*R+h*F+d*B,s[5]=c*E+u*I+h*U+d*j,s[9]=c*g+u*P+h*X+d*q,s[13]=c*v+u*k+h*K+d*J,s[2]=f*T+x*R+y*F+p*B,s[6]=f*E+x*I+y*U+p*j,s[10]=f*g+x*P+y*X+p*q,s[14]=f*v+x*k+y*K+p*J,s[3]=m*T+b*R+M*F+_*B,s[7]=m*E+b*I+M*U+_*j,s[11]=m*g+b*P+M*X+_*q,s[15]=m*v+b*k+M*K+_*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],u=e[6],h=e[10],d=e[14],f=e[3],x=e[7],y=e[11],p=e[15],m=o*d-l*h,b=a*d-l*u,M=a*h-o*u,_=r*d-l*c,T=r*h-o*c,E=r*u-a*c;return t*(x*m-y*b+p*M)-n*(f*m-y*_+p*T)+i*(f*b-x*_+p*E)-s*(f*M-x*T+y*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=e[9],h=e[10],d=e[11],f=e[12],x=e[13],y=e[14],p=e[15],m=t*a-n*r,b=t*o-i*r,M=t*l-s*r,_=n*o-i*a,T=n*l-s*a,E=i*l-s*o,g=c*x-u*f,v=c*y-h*f,R=c*p-d*f,I=u*y-h*x,P=u*p-d*x,k=h*p-d*y,F=m*k-b*P+M*I+_*R-T*v+E*g;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/F;return e[0]=(a*k-o*P+l*I)*U,e[1]=(i*P-n*k-s*I)*U,e[2]=(x*E-y*T+p*_)*U,e[3]=(h*T-u*E-d*_)*U,e[4]=(o*R-r*k-l*v)*U,e[5]=(t*k-i*R+s*v)*U,e[6]=(y*M-f*E-p*b)*U,e[7]=(c*E-h*M+d*b)*U,e[8]=(r*P-a*R+l*g)*U,e[9]=(n*R-t*P-s*g)*U,e[10]=(f*T-x*M+p*m)*U,e[11]=(u*M-c*T-d*m)*U,e[12]=(a*v-r*I-o*g)*U,e[13]=(t*I-n*v+i*g)*U,e[14]=(x*b-f*_-y*m)*U,e[15]=(c*_-u*b+h*m)*U,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,u=a+a,h=s*l,d=s*c,f=s*u,x=r*c,y=r*u,p=a*u,m=o*l,b=o*c,M=o*u,{x:_,y:T,z:E}=n;return i[0]=(1-(x+p))*_,i[1]=(d+M)*_,i[2]=(f-b)*_,i[3]=0,i[4]=(d-M)*T,i[5]=(1-(h+p))*T,i[6]=(y+m)*T,i[7]=0,i[8]=(f+b)*E,i[9]=(y-m)*E,i[10]=(1-(h+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=_s.set(i[0],i[1],i[2]).length(),a=_s.set(i[4],i[5],i[6]).length(),o=_s.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Cn.copy(this);let l=1/r,c=1/a,u=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=c,Cn.elements[5]*=c,Cn.elements[6]*=c,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),f,x;if(o)f=s/(r-s),x=r*s/(r-s);else if(a===2000)f=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),u=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),f,x;if(o)f=1/(r-s),x=r/(r-s);else if(a===2000)f=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var _s=new D,Cn=new ht,kp=new D(0,0,0),zp=new D(1,1,1),gi=new D,Jr=new D,un=new D,Yh=new ht,Zh=new pn;class bn{constructor(e=0,t=0,n=0,i=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],h=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(it(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-it(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(it(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(h,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(it(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-it(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class gr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Hp=0,Jh=new D,ys=new pn,Kn=new ht,Kr=new D,Js=new D,Gp=new D,Wp=new pn,Kh=new D(1,0,0),jh=new D(0,1,0),Qh=new D(0,0,1),eu={type:"added"},Vp={type:"removed"},vs={type:"childadded",child:null},Bo={type:"childremoved",child:null},ko=!0,zo=!0;class rn extends ai{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();let e=new D,t=new bn,n=new pn,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ye}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=ko,this.matrixWorldAutoUpdate=zo,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(Kh,e)}rotateY(e){return this.rotateOnAxis(jh,e)}rotateZ(e){return this.rotateOnAxis(Qh,e)}translateOnAxis(e,t){return Jh.copy(e).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kh,e)}translateY(e){return this.translateOnAxis(jh,e)}translateZ(e){return this.translateOnAxis(Qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Kr.copy(e);else Kr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Kn.lookAt(Js,Kr,this.up);else Kn.lookAt(Kr,Js,this.up);if(this.quaternion.setFromRotationMatrix(Kn),i)Kn.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(Kn),this.quaternion.premultiply(ys.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return ze("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eu),vs.child=e,this.dispatchEvent(vs),vs.child=null;else ze("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vp),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eu),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,Gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,Wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),u=r(e.shapes),h=r(e.skeletons),d=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(h.length>0)n.skeletons=h;if(d.length>0)n.animations=d;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ko}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ko=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zo=e}}rn.DEFAULT_UP=new D(0,1,0);class vi extends rn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Xp={type:"move"};class xr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let y=t.getJointPose(x,n),p=this._getHandJoint(l,x);if(y!==null)p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius;p.visible=y!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=0.02,f=0.005;if(l.inputState.pinching&&h>d+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&h<=d-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Xp)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function Ho(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Np(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ho(r,s,e+0.3333333333333333),this.g=Ho(r,s,e),this.b=Ho(r,s,e-0.3333333333333333)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ge("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Ed[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Ge("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ot.workingToColorSpace(jt.copy(this),e),Math.round(it(jt.r*255,0,255))*65536+Math.round(it(jt.g*255,0,255))*256+Math.round(it(jt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(jt.copy(this),t);let{r:n,g:i,b:s}=jt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e="srgb"){ot.workingToColorSpace(jt.copy(this),e);let{r:t,g:n,b:i}=jt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(In),e.getHSL(Oi),In.s===0)In.h=Oi.h;if(Oi.s===0)Oi.h=In.h;let n=No(In.h,Oi.h,t),i=No(In.s,Oi.s,t),s=No(In.l,Oi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var jt=new We;We.NAMES=Ed;class _r extends rn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Pn=new D,jn=new D,Go=new D,Qn=new D,bs=new D,Ms=new D,tu=new D,Wo=new D,Vo=new D,Xo=new D,qo=new bt,$o=new bt,Yo=new bt;class ni{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Pn.subVectors(e,t),i.cross(Pn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Pn.subVectors(i,t),jn.subVectors(n,t),Go.subVectors(e,t);let r=Pn.dot(Pn),a=Pn.dot(jn),o=Pn.dot(Go),l=jn.dot(jn),c=jn.dot(Go),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(l*o-a*c)*h,f=(r*c-a*o)*h;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Qn)===null)return!1;return Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Qn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Qn.x),o.addScaledVector(r,Qn.y),o.addScaledVector(a,Qn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return qo.setScalar(0),$o.setScalar(0),Yo.setScalar(0),qo.fromBufferAttribute(e,t),$o.fromBufferAttribute(e,n),Yo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(qo,s.x),r.addScaledVector($o,s.y),r.addScaledVector(Yo,s.z),r}static isFrontFacing(e,t,n,i){return Pn.subVectors(n,t),jn.subVectors(e,t),Pn.cross(jn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Pn.cross(jn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ni.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;bs.subVectors(i,n),Ms.subVectors(s,n),Wo.subVectors(e,n);let o=bs.dot(Wo),l=Ms.dot(Wo);if(o<=0&&l<=0)return t.copy(n);Vo.subVectors(e,i);let c=bs.dot(Vo),u=Ms.dot(Vo);if(c>=0&&u<=c)return t.copy(i);let h=o*u-c*l;if(h<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(bs,r);Xo.subVectors(e,s);let d=bs.dot(Xo),f=Ms.dot(Xo);if(f>=0&&d<=f)return t.copy(s);let x=d*l-o*f;if(x<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Ms,a);let y=c*f-d*u;if(y<=0&&u-c>=0&&d-f>=0)return tu.subVectors(s,i),a=(u-c)/(u-c+(d-f)),t.copy(i).addScaledVector(tu,a);let p=1/(y+x+h);return r=x*p,a=h*p,t.copy(n).addScaledVector(bs,r).addScaledVector(Ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class oi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Ln);else Ln.fromBufferAttribute(s,r);Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();jr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();jr.copy(n.boundingBox)}jr.applyMatrix4(e.matrixWorld),this.union(jr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Ks),Qr.subVectors(this.max,Ks),Ss.subVectors(e.a,Ks),ws.subVectors(e.b,Ks),Ts.subVectors(e.c,Ks),!Zo(qp,Ss,ws,Ts,Qr))return!1;xi.subVectors(ws,Ss),_i.subVectors(Ts,ws),Bi.subVectors(Ss,Ts);let t=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Bi.z,Bi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Bi.z,0,-Bi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Bi.y,Bi.x,0];if(!Zo(t,Ss,ws,Ts,Qr))return!1;return ea.crossVectors(xi,_i),t=[ea.x,ea.y,ea.z],Zo(t,Ss,ws,Ts,Qr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Ln).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ei=[new D,new D,new D,new D,new D,new D,new D,new D],Ln=new D,jr=new oi,Ss=new D,ws=new D,Ts=new D,xi=new D,_i=new D,Bi=new D,Ks=new D,Qr=new D,ea=new D,ki=new D,qp=[1,0,0,0,1,0,0,0,1];function Zo(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ki.fromArray(e,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=t.dot(ki),c=n.dot(ki),u=i.dot(ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Lt=new D,ta=new ae,$p=0;class At extends ai{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$p++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?fc(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Up(e,this.array)}}class Ba extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ka extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Yp=new oi,js=new D,Jo=new D;class wi{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Yp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Jo)),this.expandByPoint(js.copy(e.center).sub(Jo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Zp=0,vn=new ht,Ko=new rn,Es=new D,dn=new oi,Qs=new oi,Hn=new D,na=new D,ia=new D;class wt extends ai{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Ip(e))?ka:Ba)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Ko.lookAt(e),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new oi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(dn.setFromBufferAttribute(s),this.morphTargetsRelative)na.addVectors(this.boundingBox.min,dn.min),ia.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(na),this.boundingBox.expandByPoint(ia);else this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new wi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Qs.setFromBufferAttribute(a),this.morphTargetsRelative)na.addVectors(dn.min,Qs.min),ia.addVectors(dn.max,Qs.max),dn.expandByPoint(na),dn.expandByPoint(ia);else dn.expandByPoint(Qs.min),dn.expandByPoint(Qs.max)}dn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Hn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Hn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Hn.fromBufferAttribute(a,l),o)Es.fromBufferAttribute(e,l),Hn.add(Es);i=Math.max(i,n.distanceToSquared(Hn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new D,o[v]=new D;let c=new D,u=new D,h=new D,d=new ae,f=new ae,x=new ae,y=new D,p=new D;function m(v,R,I){l[v]=l[R]=l[I]=1,c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,I),d.fromBufferAttribute(s,v),f.fromBufferAttribute(s,R),x.fromBufferAttribute(s,I),u.sub(c),h.sub(c),f.sub(d),x.sub(d);let P=1/(f.x*x.y-x.x*f.y);if(!isFinite(P))return;y.copy(u).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(P),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(P),a[v].add(y),a[R].add(y),a[I].add(y),o[v].add(p),o[R].add(p),o[I].add(p)}let b=this.groups;if(b.length===0)b=[{start:0,count:e.count}];for(let v=0,R=b.length;v<R;++v){let I=b[v],{start:P,count:k}=I;for(let F=P,U=Math.min(e.count,P+k);F<U;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new D,_=new D,T=new D,E=new D;function g(v){T.fromBufferAttribute(i,v),E.copy(T);let R=a[v];if(M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),M.lengthSq()===0){if(Math.abs(E.x)<0.9)M.set(1,0,0);else M.set(0,1,0);M.crossVectors(E,M).normalize()}_.crossVectors(E,R);let P=_.dot(o[v])<0?-1:1;r.setXYZW(v,M.x,M.y,M.z,P)}for(let v=0,R=n.count;v<R;++v)if(l[v])g(v);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new D,s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){let f=e.getX(h+0),x=e.getX(h+1),y=e.getX(h+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:u}=a,h=new l.constructor(o.length*c),d=0,f=0;for(let x=0,y=o.length;x<y;x++){if(a.isInterleavedBufferAttribute)d=o[x]*a.data.stride+a.offset;else d=o[x]*c;for(let p=0;p<c;p++)h[f++]=l[d++]}return new At(h,c,u)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new wt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],d=e(h,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var jo=new D,Jp=new D,Kp=new Ye;class Wn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=jo.subVectors(n,t).cross(Jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(jo),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kp.getNormalMatrix(e),i=this.coplanarPoint(jo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var jp=0;class li extends ai{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new We().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Wn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ae().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var ti=new D,Qo=new D,sa=new D,ra=new D;class yr{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Qo.copy(e).add(t).multiplyScalar(0.5),sa.copy(t).sub(e).normalize(),ra.copy(this.origin).sub(Qo);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(sa),a=ra.dot(this.direction),o=-ra.dot(sa),l=ra.lengthSq(),c=Math.abs(1-r*r),u,h,d,f;if(c>0)if(u=r*o-a,h=r*a-o,f=s*c,u>=0)if(h>=-f)if(h<=f){let x=1/c;u*=x,h*=x,d=u*(u+r*h+2*a)+h*(r*u+h+2*o)+l}else h=s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;else h=-s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;else if(h<=-f)u=Math.max(0,-(-r*s+a)),h=u>0?-s:Math.min(Math.max(-s,-o),s),d=-u*u+h*(h+2*o)+l;else if(h<=f)u=0,h=Math.min(Math.max(-s,-o),s),d=h*(h+2*o)+l;else u=Math.max(0,-(r*s+a)),h=u>0?s:Math.min(Math.max(-s,-o),s),d=-u*u+h*(h+2*o)+l;else h=r>0?-s:s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Qo).addScaledVector(sa,h);return d}intersectSphere(e,t){if(e.radius<0)return null;ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;if(l>=0)n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l;else n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l;if(c>=0)s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c;else s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-h.z)*u,o=(e.max.z-h.z)*u;else a=(e.max.z-h.z)*u,o=(e.min.z-h.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,u=e.x-r.x,h=e.y-r.y,d=e.z-r.z,f=t.x-r.x,x=t.y-r.y,y=t.z-r.z,p=n.x-r.x,m=n.y-r.y,b=n.z-r.z,M=Math.abs(o),_=Math.abs(l),T=Math.abs(c),E,g,v,R,I,P,k,F,U,X,K,B;if(M>=_&&M>=T)if(v=o,P=u,U=f,B=p,o>=0)E=l,g=c,R=h,I=d,k=x,F=y,X=m,K=b;else E=c,g=l,R=d,I=h,k=y,F=x,X=b,K=m;else if(_>=T)if(v=l,P=h,U=x,B=m,l>=0)E=c,g=o,R=d,I=u,k=y,F=f,X=b,K=p;else E=o,g=c,R=u,I=d,k=f,F=y,X=p,K=b;else if(v=c,P=d,U=y,B=b,c>=0)E=o,g=l,R=u,I=h,k=f,F=x,X=p,K=m;else E=l,g=o,R=h,I=u,k=x,F=f,X=m,K=p;if(v===0)return null;let j=E/v,q=g/v,J=1/v,Ae=R-j*P,Me=I-q*P,Q=k-j*U,re=F-q*U,Re=X-j*B,Ue=K-q*B,De=Re*re-Ue*Q,Se=Ae*Ue-Me*Re,ct=Q*Me-re*Ae;if(i){if(De<0||Se<0||ct<0)return null}else if((De<0||Se<0||ct<0)&&(De>0||Se>0||ct>0))return null;let Qe=De+Se+ct;if(Qe===0)return null;let ke=J*(De*P+Se*U+ct*B);if(Qe>0?ke<0:ke>0)return null;return this.at(ke/Qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vr extends li{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var nu=new ht,zi=new yr,aa=new wi,iu=new D,oa=new D,la=new D,ca=new D,su=new D,ru=new D,au=new D,ha=new ae,ua=new ae,da=new ae,el=new bt,fa=new bt,ou=new D,pa=new D;class an extends rn{constructor(e=new wt,t=new vr){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){fa.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=o[l];if(u===0)continue;if(el.fromBufferAttribute(r[l],t),a)fa.addScaledVector(el,u);else fa.addScaledVector(el.sub(n),u)}n.add(fa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(aa.copy(n.boundingSphere),aa.applyMatrix4(s),zi.copy(e.ray).recast(e.near),aa.containsPoint(zi.origin)===!1){if(zi.intersectSphere(aa,iu)===null)return;if(zi.origin.distanceToSquared(iu)>(e.far-e.near)**2)return}if(nu.copy(s).invert(),zi.copy(e.ray).applyMatrix4(nu),n.boundingBox!==null){if(zi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,zi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:h,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let f=0,x=h.length;f<x;f++){let y=h[f],p=r[y.materialIndex],m=Math.max(y.start,d.start),b=Math.min(a.count,Math.min(y.start+y.count,d.start+d.count));for(let M=m,_=b;M<_;M+=3){let T=a.getX(M),E=a.getX(M+1),g=a.getX(M+2);if(i=ma(this,p,e,n,l,c,u,T,E,g),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let y=f,p=x;y<p;y+=3){let m=a.getX(y),b=a.getX(y+1),M=a.getX(y+2);if(i=ma(this,r,e,n,l,c,u,m,b,M),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,x=h.length;f<x;f++){let y=h[f],p=r[y.materialIndex],m=Math.max(y.start,d.start),b=Math.min(o.count,Math.min(y.start+y.count,d.start+d.count));for(let M=m,_=b;M<_;M+=3){let T=M,E=M+1,g=M+2;if(i=ma(this,p,e,n,l,c,u,T,E,g),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let y=f,p=x;y<p;y+=3){let m=y,b=y+1,M=y+2;if(i=ma(this,r,e,n,l,c,u,m,b,M),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function Qp(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;pa.copy(o),pa.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(pa);if(c<n.near||c>n.far)return null;return{distance:c,point:pa.clone(),object:e}}function ma(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,oa),e.getVertexAttribute("position",l,la),e.getVertexAttribute("position",c,ca);let u=Qp(e,t,n,i,oa,la,ca,ou);if(u){let h=new D;if(ni.getBarycoord(ou,oa,la,ca,h),s)e.getVertexAttribute("uv",o,ha),e.getVertexAttribute("uv",l,ua),e.getVertexAttribute("uv",c,da),u.uv=new ae().addScaledVector(ha,h.x).addScaledVector(ua,h.y).addScaledVector(da,h.z);if(r)e.getVertexAttribute("uv1",o,ha),e.getVertexAttribute("uv1",l,ua),e.getVertexAttribute("uv1",c,da),u.uv1=new ae().addScaledVector(ha,h.x).addScaledVector(ua,h.y).addScaledVector(da,h.z);if(a){if(e.getVertexAttribute("normal",o,su),e.getVertexAttribute("normal",l,ru),e.getVertexAttribute("normal",c,au),u.normal=new D().addScaledVector(su,h.x).addScaledVector(ru,h.y).addScaledVector(au,h.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new D,materialIndex:0};ni.getNormal(oa,la,ca,d.normal),u.face=d,u.barycoord=h}return u}class ci extends Qt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,u,h){super(null,r,a,o,l,c,i,s,u,h);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mn extends At{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var As=new ht,lu=new ht,ga=[],cu=new oi,em=new ht,er=new an,tr=new wi;class zs extends an{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Mn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,em)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new oi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),cu.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new wi;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),tr.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(tr.copy(this.boundingSphere),tr.applyMatrix4(n),e.ray.intersectsSphere(tr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,As),lu.multiplyMatrices(n,As),er.matrixWorld=lu,er.raycast(e,ga);for(let r=0,a=ga.length;r<a;r++){let o=ga[r];o.instanceId=s,o.object=this,t.push(o)}ga.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Mn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new ci(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Hi=new wi,tm=new ae(0.5,0.5),xa=new D;class Wi{constructor(e=new Wn,t=new Wn,n=new Wn,i=new Wn,s=new Wn,r=new Wn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],x=s[9],y=s[10],p=s[11],m=s[12],b=s[13],M=s[14],_=s[15];if(i[0].setComponents(l-r,d-c,p-f,_-m).normalize(),i[1].setComponents(l+r,d+c,p+f,_+m).normalize(),i[2].setComponents(l+a,d+u,p+x,_+b).normalize(),i[3].setComponents(l-a,d-u,p-x,_-b).normalize(),n)i[4].setComponents(o,h,y,M).normalize(),i[5].setComponents(l-o,d-h,p-y,_-M).normalize();else if(i[4].setComponents(l-o,d-h,p-y,_-M).normalize(),t===2000)i[5].setComponents(l+o,d+h,p+y,_+M).normalize();else if(t===2001)i[5].setComponents(o,h,y,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);let t=tm.distanceTo(e.center);return Hi.radius=0.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(xa.x=i.normal.x>0?e.max.x:e.min.x,xa.y=i.normal.y>0?e.max.y:e.min.y,xa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var hu=new ht;class za{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(hu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Wi;n[i].setFromProjectionMatrix(hu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Wi;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new za().copy(this)}}class xc extends li{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var uu=new ht,rl=new yr,_a=new wi,ya=new D;class br extends rn{constructor(e=new wt,t=new xc){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(_a.copy(n.boundingSphere),_a.applyMatrix4(i),_a.radius+=s,e.ray.intersectsSphere(_a)===!1)return;uu.copy(i).invert(),rl.copy(e.ray).applyMatrix4(uu);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let f=h,x=d;f<x;f++){let y=l.getX(f);ya.fromBufferAttribute(u,y),du(ya,y,o,i,e,t,this)}}else{let h=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let f=h,x=d;f<x;f++)ya.fromBufferAttribute(u,f),du(ya,f,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function du(e,t,n,i,s,r,a){let o=rl.distanceSqToPoint(e);if(o<n){let l=new D;rl.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ha extends Qt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ti extends Qt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ga extends Ti{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wa extends Qt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ei extends wt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=0,d=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(u,2));function f(x,y,p,m,b,M,_,T,E,g,v){let R=M/E,I=_/g,P=M/2,k=_/2,F=T/2,U=E+1,X=g+1,K=0,B=0,j=new D;for(let q=0;q<X;q++){let J=q*I-k;for(let Ae=0;Ae<U;Ae++){let Me=Ae*R-P;j[x]=Me*m,j[y]=J*b,j[p]=F,l.push(j.x,j.y,j.z),j[x]=0,j[y]=0,j[p]=T>0?1:-1,c.push(j.x,j.y,j.z),u.push(Ae/E),u.push(1-q/g),K+=1}}for(let q=0;q<g;q++)for(let J=0;J<E;J++){let Ae=h+J+U*q,Me=h+J+U*(q+1),Q=h+(J+1)+U*(q+1),re=h+(J+1)+U*q;o.push(Ae,Me,re),o.push(Me,Q,re),B+=6}a.addGroup(d,B,v),d+=B,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ai extends wt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],h=[],d=[],f=0,x=[],y=n/2,p=0;if(m(),r===!1){if(e>0)b(!0);if(t>0)b(!1)}this.setIndex(c),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(d,2));function m(){let M=new D,_=new D,T=0,E=(t-e)/n;for(let g=0;g<=s;g++){let v=[],R=g/s,I=R*(t-e)+e;for(let P=0;P<=i;P++){let k=P/i,F=k*o+a,U=Math.sin(F),X=Math.cos(F);_.x=I*U,_.y=-R*n+y,_.z=I*X,u.push(_.x,_.y,_.z),M.set(U,E,X).normalize(),h.push(M.x,M.y,M.z),d.push(k,1-R),v.push(f++)}x.push(v)}for(let g=0;g<i;g++)for(let v=0;v<s;v++){let R=x[v][g],I=x[v+1][g],P=x[v+1][g+1],k=x[v][g+1];if(e>0||v!==0)c.push(R,I,k),T+=3;if(t>0||v!==s-1)c.push(I,P,k),T+=3}l.addGroup(p,T,0),p+=T}function b(M){let _=f,T=new ae,E=new D,g=0,v=M===!0?e:t,R=M===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,y*R,0),h.push(0,R,0),d.push(0.5,0.5),f++;let I=f;for(let P=0;P<=i;P++){let F=P/i*o+a,U=Math.cos(F),X=Math.sin(F);E.x=v*X,E.y=y*R,E.z=v*U,u.push(E.x,E.y,E.z),h.push(0,R,0),T.x=U*0.5+0.5,T.y=X*0.5*R+0.5,d.push(T.x,T.y),f++}for(let P=0;P<i;P++){let k=_+P,F=I+P;if(M===!0)c.push(F,F+1,k);else c.push(F+1,F,k);g+=3}l.addGroup(p,g,M===!0?1:2),p+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mr extends Ai{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Mr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Va extends wt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(s.slice(),3)),this.setAttribute("uv",new dt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(m){let b=new D,M=new D,_=new D;for(let T=0;T<t.length;T+=3)d(t[T+0],b),d(t[T+1],M),d(t[T+2],_),o(b,M,_,m)}function o(m,b,M,_){let T=_+1,E=[];for(let g=0;g<=T;g++){E[g]=[];let v=m.clone().lerp(M,g/T),R=b.clone().lerp(M,g/T),I=T-g;for(let P=0;P<=I;P++)if(P===0&&g===T)E[g][P]=v;else E[g][P]=v.clone().lerp(R,P/I)}for(let g=0;g<T;g++)for(let v=0;v<2*(T-g)-1;v++){let R=Math.floor(v/2);if(v%2===0)h(E[g][R+1]),h(E[g+1][R]),h(E[g][R]);else h(E[g][R+1]),h(E[g+1][R+1]),h(E[g+1][R])}}function l(m){let b=new D;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(m),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function c(){let m=new D;for(let b=0;b<s.length;b+=3){m.x=s[b+0],m.y=s[b+1],m.z=s[b+2];let M=y(m)/2/Math.PI+0.5,_=p(m)/Math.PI+0.5;r.push(M,1-_)}f(),u()}function u(){for(let m=0;m<r.length;m+=6){let b=r[m+0],M=r[m+2],_=r[m+4],T=Math.max(b,M,_),E=Math.min(b,M,_);if(T>0.9&&E<0.1){if(b<0.2)r[m+0]+=1;if(M<0.2)r[m+2]+=1;if(_<0.2)r[m+4]+=1}}}function h(m){s.push(m.x,m.y,m.z)}function d(m,b){let M=m*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function f(){let m=new D,b=new D,M=new D,_=new D,T=new ae,E=new ae,g=new ae;for(let v=0,R=0;v<s.length;v+=9,R+=6){m.set(s[v+0],s[v+1],s[v+2]),b.set(s[v+3],s[v+4],s[v+5]),M.set(s[v+6],s[v+7],s[v+8]),T.set(r[R+0],r[R+1]),E.set(r[R+2],r[R+3]),g.set(r[R+4],r[R+5]),_.copy(m).add(b).add(M).divideScalar(3);let I=y(_);x(T,R+0,m,I),x(E,R+2,b,I),x(g,R+4,M,I)}}function x(m,b,M,_){if(_<0&&m.x===1)r[b]=m.x-1;if(M.x===0&&M.z===0)r[b]=_/2/Math.PI+0.5}function y(m){return Math.atan2(m.z,-m.x)}function p(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.vertices,e.indices,e.radius,e.detail)}}class Sr extends Va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sr(e.radius,e.detail)}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],h=n[i+1]-c,d=(r-c)/h;return(i+d)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new ae:new D);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],s=[],r=[],a=new D,o=new ht;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new D)}s[0]=new D,r[0]=new D;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(u<=l)l=u,n.set(0,1,0);if(h<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(it(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,f))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(it(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)d=-d;for(let f=1;f<=e;f++)s[f].applyMatrix4(o.makeRotationAxis(i[f],d*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class wr extends Tn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new ae){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=o-this.aX,d=l-this.aY;o=h*c-d*u+this.aX,l=h*u+d*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class _c extends wr{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function yc(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var fu=new D,pu=new D,tl=new yc,nl=new yc,il=new yc;class vc extends Tn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else pu.subVectors(i[0],i[1]).add(i[0]),l=pu;let u=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else fu.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=fu;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,f=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(c),d);if(x<0.0001)x=1;if(f<0.0001)f=x;if(y<0.0001)y=x;tl.initNonuniformCatmullRom(l.x,u.x,h.x,c.x,f,x,y),nl.initNonuniformCatmullRom(l.y,u.y,h.y,c.y,f,x,y),il.initNonuniformCatmullRom(l.z,u.z,h.z,c.z,f,x,y)}else if(this.curveType==="catmullrom")tl.initCatmullRom(l.x,u.x,h.x,c.x,this.tension),nl.initCatmullRom(l.y,u.y,h.y,c.y,this.tension),il.initCatmullRom(l.z,u.z,h.z,c.z,this.tension);return n.set(tl.calc(o),nl.calc(o),il.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function mu(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function nm(e,t){let n=1-e;return n*n*t}function im(e,t){return 2*(1-e)*e*t}function sm(e,t){return e*e*t}function ir(e,t,n,i){return nm(e,t)+im(e,n)+sm(e,i)}function rm(e,t){let n=1-e;return n*n*n*t}function am(e,t){let n=1-e;return 3*n*n*e*t}function om(e,t){return 3*(1-e)*e*e*t}function lm(e,t){return e*e*e*t}function sr(e,t,n,i,s){return rm(e,t)+am(e,n)+om(e,i)+lm(e,s)}class Xa extends Tn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(sr(e,i.x,s.x,r.x,a.x),sr(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bc extends Tn{constructor(e=new D,t=new D,n=new D,i=new D){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(sr(e,i.x,s.x,r.x,a.x),sr(e,i.y,s.y,r.y,a.y),sr(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qa extends Tn{constructor(e=new ae,t=new ae){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mc extends Tn{constructor(e=new D,t=new D){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $a extends Tn{constructor(e=new ae,t=new ae,n=new ae){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ir(e,i.x,s.x,r.x),ir(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sc extends Tn{constructor(e=new D,t=new D,n=new D){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ir(e,i.x,s.x,r.x),ir(e,i.y,s.y,r.y),ir(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ya extends Tn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(mu(a,o.x,l.x,c.x,u.x),mu(a,o.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var al=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:vc,CubicBezierCurve:Xa,CubicBezierCurve3:bc,EllipseCurve:wr,LineCurve:qa,LineCurve3:Mc,QuadraticBezierCurve:$a,QuadraticBezierCurve3:Sc,SplineCurve:Ya});class wc extends Tn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new al[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new al[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Aa extends wc{constructor(e){super();if(this.type="Path",this.currentPoint=new ae,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qa(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new $a(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new Xa(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ya(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new wr(e,t,n,i,s,r,a,o);if(this.curves.length>0){let u=l.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Tr extends Aa{constructor(e){super(e);this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Aa().fromJSON(i))}return this}}function cm(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Ad(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=pm(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let u=o,h=l;for(let d=n;d<s;d+=n){let f=e[d],x=e[d+1];if(f<o)o=f;if(x<l)l=x;if(f>u)u=f;if(x>h)h=x}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ar(r,a,n,o,l,c,0),a}function Ad(e,t,n,i,s){let r;if(s===Tm(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=gu(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=gu(a/i|0,e[a],e[a+1],r);if(r&&Ns(r,r.next))lr(r),r=r.next;return r}function Vi(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Ns(n,n.next)||St(n.prev,n,n.next)===0)){if(lr(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function ar(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)ym(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?um(e,i,s,r):hm(e)){t.push(l.i,e.i,c.i),lr(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)ar(Vi(e),t,n,i,s,r,1);else if(a===1)e=dm(Vi(e),t),ar(e,t,n,i,s,r,2);else if(a===2)fm(e,t,n,i,s,r);break}}}function hm(e){let t=e.prev,n=e,i=e.next;if(St(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),x=i.next;while(x!==t){if(x.x>=u&&x.x<=d&&x.y>=h&&x.y<=f&&nr(s,o,r,l,a,c,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function um(e,t,n,i){let s=e.prev,r=e,a=e.next;if(St(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),x=Math.min(u,h,d),y=Math.max(o,l,c),p=Math.max(u,h,d),m=ol(f,x,t,n,i),b=ol(y,p,t,n,i),{prevZ:M,nextZ:_}=e;while(M&&M.z>=m&&_&&_.z<=b){if(M.x>=f&&M.x<=y&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&nr(o,u,l,h,c,d,M.x,M.y)&&St(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,_.x>=f&&_.x<=y&&_.y>=x&&_.y<=p&&_!==s&&_!==a&&nr(o,u,l,h,c,d,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.nextZ}while(M&&M.z>=m){if(M.x>=f&&M.x<=y&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&nr(o,u,l,h,c,d,M.x,M.y)&&St(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(_&&_.z<=b){if(_.x>=f&&_.x<=y&&_.y>=x&&_.y<=p&&_!==s&&_!==a&&nr(o,u,l,h,c,d,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function dm(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Ns(i,s)&&Cd(i,n,n.next,s)&&or(i,s)&&or(s,i))t.push(i.i,n.i,s.i),lr(n),lr(n.next),n=e=s;n=n.next}while(n!==e);return Vi(n)}function fm(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Mm(a,o)){let l=Id(a,o);a=Vi(a,a.next),l=Vi(l,l.next),ar(a,t,n,i,s,r,0),ar(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function pm(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=Ad(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(bm(c))}s.sort(mm);for(let r=0;r<s.length;r++)n=gm(s[r],n);return n}function mm(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function gm(e,t){let n=xm(e,t);if(!n)return t;let i=Id(n,e);return Vi(i,i.next),Vi(n,n.next)}function xm(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(Ns(e,n))return n;do{if(Ns(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r){if(r=h,a=n.x<n.next.x?n:n.next,h===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Rd(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);if(or(n,e)&&(h<u||h===u&&(n.x>a.x||n.x===a.x&&_m(a,n))))a=n,u=h}n=n.next}while(n!==o);return a}function _m(e,t){return St(e.prev,e,t.prev)<0&&St(t.next,e,e.next)<0}function ym(e,t,n,i){let s=e;do{if(s.z===0)s.z=ol(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,vm(s)}function vm(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function ol(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function bm(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Rd(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function nr(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&Rd(e,t,n,i,s,r,a,o)}function Mm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Sm(e,t)&&(or(e,t)&&or(t,e)&&wm(e,t)&&(St(e.prev,e,t.prev)||St(e,t.prev,t))||Ns(e,t)&&St(e.prev,e,e.next)>0&&St(t.prev,t,t.next)>0)}function St(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ns(e,t){return e.x===t.x&&e.y===t.y}function Cd(e,t,n,i){let s=ba(St(e,t,n)),r=ba(St(e,t,i)),a=ba(St(n,i,e)),o=ba(St(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&va(e,n,t))return!0;if(r===0&&va(e,i,t))return!0;if(a===0&&va(n,e,i))return!0;if(o===0&&va(n,t,i))return!0;return!1}function va(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ba(e){return e>0?1:e<0?-1:0}function Sm(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Cd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function or(e,t){return St(e.prev,e,e.next)<0?St(e,t,e.next)>=0&&St(e,e.prev,t)>=0:St(e,t,e.prev)<0||St(e,e.next,t)<0}function wm(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Id(e,t){let n=ll(e.i,e.x,e.y),i=ll(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function gu(e,t,n,i){let s=ll(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function lr(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function ll(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tm(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Pd{static triangulate(e,t,n=2){return cm(e,t,n)}}class Gi{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Gi.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];xu(e),_u(n,e);let r=e.length;t.forEach(xu);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,_u(n,t[o]);let a=Pd.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function xu(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function _u(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Er extends wt{constructor(e=new Tr([new ae(0.5,0.5),new ae(-0.5,0.5),new ae(-0.5,-0.5),new ae(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new dt(i,3)),this.setAttribute("uv",new dt(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:0.2,f=t.bevelSize!==void 0?t.bevelSize:d-0.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:Em,b,M=!1,_,T,E,g;if(p){b=p.getSpacedPoints(c),M=!0,h=!1;let te=p.isCatmullRomCurve3?p.closed:!1;_=p.computeFrenetFrames(c,te),T=new D,E=new D,g=new D}if(!h)y=0,d=0,f=0,x=0;let v=a.extractPoints(l),{shape:R,holes:I}=v;if(!Gi.isClockWise(R))R=R.reverse();for(let te=0,le=I.length;te<le;te++){let he=I[te];if(Gi.isClockWise(he))I[te]=he.reverse()}function k(te){let we=te[0];for(let Te=1;Te<=te.length;Te++){let Fe=Te%te.length,Ne=te[Fe],st=Ne.x-we.x,tt=Ne.y-we.y,ft=st*st+tt*tt,N=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(we.x),Math.abs(we.y)),Dt=0.000000000000000000010000000000000001*N*N;if(ft<=Dt){te.splice(Fe,1),Te--;continue}we=Ne}}k(R),I.forEach(k);let F=I.length,U=R;for(let te=0;te<F;te++){let le=I[te];R=R.concat(le)}function X(te,le,he){if(!le)ze("ExtrudeGeometry: vec does not exist");return te.clone().addScaledVector(le,he)}let K=R.length;function B(te,le,he){let we,Te,Fe,Ne=te.x-le.x,st=te.y-le.y,tt=he.x-te.x,ft=he.y-te.y,N=Ne*Ne+st*st,Dt=Ne*ft-st*tt;if(Math.abs(Dt)>Number.EPSILON){let Je=Math.sqrt(N),Ct=Math.sqrt(tt*tt+ft*ft),fe=le.x-st/Je,mt=le.y+Ne/Je,He=he.x-ft/Ct,qe=he.y+tt/Ct,Ut=((He-fe)*ft-(qe-mt)*tt)/(Ne*ft-st*tt);we=fe+Ne*Ut-te.x,Te=mt+st*Ut-te.y;let A=we*we+Te*Te;if(A<=2)return new ae(we,Te);else Fe=Math.sqrt(A/2)}else{let Je=!1;if(Ne>Number.EPSILON){if(tt>Number.EPSILON)Je=!0}else if(Ne<-Number.EPSILON){if(tt<-Number.EPSILON)Je=!0}else if(Math.sign(st)===Math.sign(ft))Je=!0;if(Je)we=-st,Te=Ne,Fe=Math.sqrt(N);else we=Ne,Te=st,Fe=Math.sqrt(N/2)}return new ae(we/Fe,Te/Fe)}let j=[];for(let te=0,le=U.length,he=le-1,we=te+1;te<le;te++,he++,we++){if(he===le)he=0;if(we===le)we=0;j[te]=B(U[te],U[he],U[we])}let q=[],J,Ae=j.concat();for(let te=0,le=F;te<le;te++){let he=I[te];J=[];for(let we=0,Te=he.length,Fe=Te-1,Ne=we+1;we<Te;we++,Fe++,Ne++){if(Fe===Te)Fe=0;if(Ne===Te)Ne=0;J[we]=B(he[we],he[Fe],he[Ne])}q.push(J),Ae=Ae.concat(J)}let Me;if(y===0)Me=Gi.triangulateShape(U,I);else{let te=[],le=[];for(let he=0;he<y;he++){let we=he/y,Te=d*Math.cos(we*Math.PI/2),Fe=f*Math.sin(we*Math.PI/2)+x;for(let Ne=0,st=U.length;Ne<st;Ne++){let tt=X(U[Ne],j[Ne],Fe);if(Se(tt.x,tt.y,-Te),we===0)te.push(tt)}for(let Ne=0,st=F;Ne<st;Ne++){let tt=I[Ne];J=q[Ne];let ft=[];for(let N=0,Dt=tt.length;N<Dt;N++){let Je=X(tt[N],J[N],Fe);if(Se(Je.x,Je.y,-Te),we===0)ft.push(Je)}if(we===0)le.push(ft)}}Me=Gi.triangulateShape(te,le)}let Q=Me.length,re=f+x;for(let te=0;te<K;te++){let le=h?X(R[te],Ae[te],re):R[te];if(!M)Se(le.x,le.y,0);else E.copy(_.normals[0]).multiplyScalar(le.x),T.copy(_.binormals[0]).multiplyScalar(le.y),g.copy(b[0]).add(E).add(T),Se(g.x,g.y,g.z)}for(let te=1;te<=c;te++)for(let le=0;le<K;le++){let he=h?X(R[le],Ae[le],re):R[le];if(!M)Se(he.x,he.y,u/c*te);else E.copy(_.normals[te]).multiplyScalar(he.x),T.copy(_.binormals[te]).multiplyScalar(he.y),g.copy(b[te]).add(E).add(T),Se(g.x,g.y,g.z)}for(let te=y-1;te>=0;te--){let le=te/y,he=d*Math.cos(le*Math.PI/2),we=f*Math.sin(le*Math.PI/2)+x;for(let Te=0,Fe=U.length;Te<Fe;Te++){let Ne=X(U[Te],j[Te],we);Se(Ne.x,Ne.y,u+he)}for(let Te=0,Fe=I.length;Te<Fe;Te++){let Ne=I[Te];J=q[Te];for(let st=0,tt=Ne.length;st<tt;st++){let ft=X(Ne[st],J[st],we);if(!M)Se(ft.x,ft.y,u+he);else Se(ft.x,ft.y+b[c-1].y,b[c-1].x+he)}}}Re(),Ue();function Re(){let te=i.length/3;if(h){let le=0,he=K*le;for(let we=0;we<Q;we++){let Te=Me[we];ct(Te[2]+he,Te[1]+he,Te[0]+he)}le=c+y*2,he=K*le;for(let we=0;we<Q;we++){let Te=Me[we];ct(Te[0]+he,Te[1]+he,Te[2]+he)}}else{for(let le=0;le<Q;le++){let he=Me[le];ct(he[2],he[1],he[0])}for(let le=0;le<Q;le++){let he=Me[le];ct(he[0]+K*c,he[1]+K*c,he[2]+K*c)}}n.addGroup(te,i.length/3-te,0)}function Ue(){let te=i.length/3,le=0;De(U,le),le+=U.length;for(let he=0,we=I.length;he<we;he++){let Te=I[he];De(Te,le),le+=Te.length}n.addGroup(te,i.length/3-te,1)}function De(te,le){let he=te.length;while(--he>=0){let we=he,Te=he-1;if(Te<0)Te=te.length-1;for(let Fe=0,Ne=c+y*2;Fe<Ne;Fe++){let st=K*Fe,tt=K*(Fe+1),ft=le+we+st,N=le+Te+st,Dt=le+Te+tt,Je=le+we+tt;Qe(ft,N,Dt,Je)}}}function Se(te,le,he){o.push(te),o.push(le),o.push(he)}function ct(te,le,he){ke(te),ke(le),ke(he);let we=i.length/3,Te=m.generateTopUV(n,i,we-3,we-2,we-1);lt(Te[0]),lt(Te[1]),lt(Te[2])}function Qe(te,le,he,we){ke(te),ke(le),ke(we),ke(le),ke(he),ke(we);let Te=i.length/3,Fe=m.generateSideWallUV(n,i,Te-6,Te-3,Te-2,Te-1);lt(Fe[0]),lt(Fe[1]),lt(Fe[3]),lt(Fe[1]),lt(Fe[2]),lt(Fe[3])}function ke(te){i.push(o[te*3+0]),i.push(o[te*3+1]),i.push(o[te*3+2])}function lt(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Am(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new al[i.type]().fromJSON(i);return new Er(n,e.options)}}var Em={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new ae(r,a),new ae(o,l),new ae(c,u)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];if(Math.abs(o-u)<Math.abs(a-c))return[new ae(a,1-l),new ae(c,1-h),new ae(d,1-x),new ae(y,1-m)];else return[new ae(o,1-l),new ae(u,1-h),new ae(f,1-x),new ae(p,1-m)]}};function Am(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Qi extends wt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=e/a,h=t/o,d=[],f=[],x=[],y=[];for(let p=0;p<c;p++){let m=p*h-r;for(let b=0;b<l;b++){let M=b*u-s;f.push(M,-m,0),x.push(0,0,1),y.push(b/a),y.push(1-p/o)}}for(let p=0;p<o;p++)for(let m=0;m<a;m++){let b=m+l*p,M=m+l*(p+1),_=m+1+l*(p+1),T=m+1+l*p;d.push(b,M,T),d.push(M,_,T)}this.setIndex(d),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ar extends wt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],u=e,h=(t-e)/i,d=new D,f=new ae;for(let x=0;x<=i;x++){for(let y=0;y<=n;y++){let p=s+y/n*r;d.x=u*Math.cos(p),d.y=u*Math.sin(p),o.push(d.x,d.y,d.z),l.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,c.push(f.x,f.y)}u+=h}for(let x=0;x<i;x++){let y=x*(n+1);for(let p=0;p<n;p++){let m=p+y,b=m,M=m+n+1,_=m+n+2,T=m+1;a.push(b,M,T),a.push(M,_,T)}}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ar(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Rr extends wt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],u=new D,h=new D,d=[],f=[],x=[],y=[];for(let p=0;p<=n;p++){let m=[],b=p/n,M=r+b*a,_=e*Math.cos(M),T=Math.sqrt(e*e-_*_),E=0;if(p===0&&r===0)E=0.5/t;else if(p===n&&o===Math.PI)E=-0.5/t;for(let g=0;g<=t;g++){let v=g/t,R=i+v*s;u.x=-T*Math.cos(R),u.y=_,u.z=T*Math.sin(R),f.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),y.push(v+E,1-b),m.push(l++)}c.push(m)}for(let p=0;p<n;p++)for(let m=0;m<t;m++){let b=c[p][m+1],M=c[p][m],_=c[p+1][m],T=c[p+1][m+1];if(p!==0||r>0)d.push(b,M,T);if(p!==n-1||o<Math.PI)d.push(M,_,T)}this.setIndex(d),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function es(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(yu(s))if(s.isRenderTargetTexture)Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function en(e){let t={};for(let n=0;n<e.length;n++){let i=es(e[n]);for(let s in i)t[s]=i[s]}return t}function yu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Rm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Tc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ot.workingColorSpace}var Ld={clone:es,merge:en},Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mn extends li{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=Rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(i.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Ec extends mn{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Cr extends li{constructor(e){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new We(16777215),this.specular=new We(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ir extends li{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ts extends li{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ac extends li{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Rs(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Ma(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class ns{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Rc extends ns{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),x=f*f,y=x*f,p=-h*y+2*h*x-h*f,m=(1+h)*y+(-1.5-2*h)*x+(-0.5+h)*f+1,b=(-1-d)*y+(1.5+d)*x+0.5*f,M=d*y-d*x;for(let _=0;_!==a;++_)s[_]=p*r[c+_]+m*r[l+_]+b*r[o+_]+M*r[u+_];return s}}class Cc extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),u=1-c;for(let h=0;h!==a;++h)s[h]=r[l+h]*u+r[o+h]*c;return s}}class Ic extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Pc extends ns{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let f=(n-t)/(i-t),x=1-f;for(let y=0;y!==a;++y)s[y]=r[l+y]*x+r[o+y]*f;return s}let h=a*2,d=e-1;for(let f=0;f!==a;++f){let x=r[l+f],y=r[o+f],p=d*h+f*2,m=u[p],b=u[p+1],M=e*h+f*2,_=c[M],T=c[M+1],E=Lm(n,t,m,_,i);s[f]=Nd(E,x,b,T,y)}return s}}function Nd(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Pm(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Lm(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Nd(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=Pm(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class En{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rs(t,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rs(e.times,Array),values:Rs(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Ma(e.settings))n.settings={inTangents:Rs(e.settings.inTangents,Array),outTangents:Rs(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pc(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Ma(this.settings))vu(this.settings.inTangents,e),vu(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Ma(this.settings))bu(this.settings.inTangents,e),bu(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)ze("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)ze("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){ze("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){ze("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Lp(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let u=a*n,h=u-n,d=u+n;for(let f=0;f!==n;++f){let x=t[u+f];if(x!==t[h+f]||x!==t[d+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,h=r*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Ma(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function vu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function bu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=2301;class is extends En{constructor(e,t,n){super(e,t,n)}}is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=2300;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;class Lc extends En{constructor(e,t,n,i){super(e,t,n,i)}}Lc.prototype.ValueTypeName="color";class Nc extends En{constructor(e,t,n,i){super(e,t,n,i)}}Nc.prototype.ValueTypeName="number";class Dc extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)pn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Za extends En{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}}Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;class ss extends En{constructor(e,t,n){super(e,t,n)}}ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=2300;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;class Uc extends En{constructor(e,t,n,i){super(e,t,n,i)}}Uc.prototype.ValueTypeName="vector";class Fc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],f=l[u+1];if(d.global)d.lastIndex=0;if(d.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Dd=new Fc;class Oc{constructor(e){if(this.manager=e!==void 0?e:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ja extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Pr extends Ja{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var sl=new ht,Mu=new D,Su=new D;class Bc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mu),Su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Sa=new D,wa=new pn,Gn=new D;class Ka extends rn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Sa,wa,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Sa,wa,Gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Sa,wa,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Sa,wa,Gn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var yi=new D,wu=new ae,Tu=new ae;class sn extends Ka{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lo*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(Lo*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Tu),t.subVectors(Tu,wu)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lo*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ja extends Ka{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Ud extends Bc{constructor(){super(new ja(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Lr extends Ja{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Ud}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Qa extends wt{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var Cs=-90,Is=1;class Nr extends rn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(Cs,Is,e,t);i.layers=this.layers,this.add(i);let s=new sn(Cs,Is,e,t);s.layers=this.layers,this.add(s);let r=new sn(Cs,Is,e,t);r.layers=this.layers,this.add(r);let a=new sn(Cs,Is,e,t);a.layers=this.layers,this.add(a);let o=new sn(Cs,Is,e,t);o.layers=this.layers,this.add(o);let l=new sn(Cs,Is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(e.isWebGLRenderer===!0)y=e.state.buffers.depth.getReversed();else y=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),y&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(u,h,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class kc extends sn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var zc="\\[\\]\\.:\\/",Nm=new RegExp("["+zc+"]","g"),Hc="[^"+zc+"]",Dm="[^"+zc.replace("\\.","")+"]",Um=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Fm=/(WCOD+)?/.source.replace("WCOD",Dm),Om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),Bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),km=new RegExp("^"+Um+Fm+Om+Bm+"$"),zm=["material","materials","bones","map"],Ta=["__proto__","constructor","prototype"];class Fd{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new gt(e,t,n);else return new gt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(e){let t=km.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(zm.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=gt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ta.includes(n)||Ta.includes(t.objectIndex)||Ta.includes(i)||Ta.includes(s)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=Fd;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);var Eu=new ht;class eo{constructor(e,t,n=0,i=1/0){this.ray=new yr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Eu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(e,t=!0,n=[]){return cl(e,this,n,t),n.sort(Au),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)cl(e[i],this,n,t);return n.sort(Au),n}}function Au(e,t){return e.distance-t.distance}function cl(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)cl(r[a],t,n,!0)}}class Od{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}var ii=Hm();function Hm(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;if(c<-27)i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24;else if(c<-14)i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1;else if(c<=15)i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13;else if(c<128)i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24;else i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;while((c&8388608)===0)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)if(l!==32)o[l]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Gm(e){if(Math.abs(e)>65504)Ge("DataUtils.toHalfFloat(): Value out of range.");e=it(e,-65504,65504),ii.floatView[0]=e;let t=ii.uint32View[0],n=t>>23&511;return ii.baseTable[n]+((t&8388607)>>ii.shiftTable[n])}function Wm(e){let t=e>>10;return ii.uint32View[0]=ii.mantissaTable[ii.offsetTable[t]+(e&1023)]+ii.exponentTable[t],ii.floatView[0]}class Dr{static toHalfFloat(e){return Gm(e)}static fromHalfFloat(e){return Wm(e)}}function Gc(e,t,n,i){let s=Vm(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Vm(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Ge("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function af(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Xm(e){let t=new WeakMap;function n(l,c){let{array:u,usage:h}=l,d=u.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=e.HALF_FLOAT;else if(u instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=e.SHORT;else if(u instanceof Uint32Array)x=e.UNSIGNED_INT;else if(u instanceof Int32Array)x=e.INT;else if(u instanceof Int8Array)x=e.BYTE;else if(u instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let{array:h,updateRanges:d}=c;if(e.bindBuffer(u,l),d.length===0)e.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let y=d[f],p=d[x];if(p.start<=y.start+y.count+1)y.count=Math.max(y.count,p.start+p.count-y.start);else++f,d[f]=p}d.length=f+1;for(let x=0,y=d.length;x<y;x++){let p=d[x];e.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let h=t.get(l);if(!h||h.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ag=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Og=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Vg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,t0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,h0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,I0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,P0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,k0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,z0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`;var W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,V0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,j0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Q0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ex=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ax=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,px=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_x=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:qm,alphahash_pars_fragment:$m,alphamap_fragment:Ym,alphamap_pars_fragment:Zm,alphatest_fragment:Jm,alphatest_pars_fragment:Km,aomap_fragment:jm,aomap_pars_fragment:Qm,batching_pars_vertex:eg,batching_vertex:tg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:ag,clipping_planes_fragment:og,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:hg,color_fragment:ug,color_pars_fragment:dg,color_pars_vertex:fg,color_vertex:pg,common:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:_g,emissivemap_fragment:yg,emissivemap_pars_fragment:vg,colorspace_fragment:bg,colorspace_pars_fragment:Mg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Tg,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Og,envmap_vertex:Ag,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Ig,fog_pars_fragment:Pg,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Ug,lights_pars_begin:Fg,lights_toon_fragment:Bg,lights_toon_pars_fragment:kg,lights_phong_fragment:zg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Wg,lights_fragment_begin:Vg,lights_fragment_maps:Xg,lights_fragment_end:qg,lightprobes_pars_fragment:$g,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:Kg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:e0,map_particle_pars_fragment:t0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:s0,morphcolor_vertex:r0,morphnormal_vertex:a0,morphtarget_pars_vertex:o0,morphtarget_vertex:l0,normal_fragment_begin:c0,normal_fragment_maps:h0,normal_pars_fragment:u0,normal_pars_vertex:d0,normal_vertex:f0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:_0,opaque_fragment:y0,packing:v0,premultiplied_alpha_fragment:b0,project_vertex:M0,dithering_fragment:S0,dithering_pars_fragment:w0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:E0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:R0,shadowmap_vertex:C0,shadowmask_pars_fragment:I0,skinbase_vertex:P0,skinning_pars_vertex:L0,skinning_vertex:N0,skinnormal_vertex:D0,specularmap_fragment:U0,specularmap_pars_fragment:F0,tonemapping_fragment:O0,tonemapping_pars_fragment:B0,transmission_fragment:k0,transmission_pars_fragment:z0,uv_pars_fragment:H0,uv_pars_vertex:G0,uv_vertex:W0,worldpos_vertex:V0,background_vert:X0,background_frag:q0,backgroundCube_vert:$0,backgroundCube_frag:Y0,cube_vert:Z0,cube_frag:J0,depth_vert:K0,depth_frag:j0,distance_vert:Q0,distance_frag:ex,equirect_vert:tx,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ax,meshlambert_vert:ox,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:dx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:_x,points_vert:yx,points_frag:vx,shadow_vert:bx,shadow_frag:Mx,sprite_vert:Sx,sprite_frag:wx};class ro extends wn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ha(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ei(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:qi});s.uniforms.tEquirect.value=t;let r=new an(i,s),a=t.minFilter;if(t.minFilter===Mi)t.minFilter=qt;return new Nr(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class qc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new an(new Ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Yi||e.mapping===bi){if(this._cubemapMaterial===null)this._cubemapMaterial=kd(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Bd(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=kd(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Bd(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function io(e,t,n){return new ro(e,{minFilter:Mi,generateMipmaps:t,type:Sn,colorSpace:sc,depthBuffer:n})}function Hs(e,t,n){return new mn({name:e,uniforms:t,vertexShader:et.cube_vert,fragmentShader:n,side:ln,blending:qi,depthTest:!1,depthWrite:!1})}function Bd(e){return Hs(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kd(e){return Hs(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tx=256,zd=256,Ex=512;class of{constructor(e){this._cubeMapGenerator=new qc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Oa(6/s),16),Tx),a=Math.min(2*r,zd),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=io(r,!1,!1),n.texture.minFilter=qt;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Ax();let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-0.5/(c*c),h.level.value=Math.log2(u.width/a),h.sourceSize.value=a,h.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Yi||e.mapping===bi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Oa(i),zd),Ex);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=io(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Ax(){return Hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ye={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ae(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Yn={basic:{uniforms:en([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:en([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:en([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:en([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:en([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new We(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:en([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:en([ye.points,ye.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:en([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:en([ye.common,ye.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:en([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:en([ye.sprite,ye.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:en([ye.common,ye.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:en([ye.lights,ye.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Yn.physical={uniforms:en([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var to={r:0,b:0,g:0},Rx=new ht,lf=new Ye;lf.set(-1,0,0,0,1,0,0,0,1);function Cx(e,t,n,i,s,r){let a=new We(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,x=null;function y(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let g=E.mapping;if((g===Yi||g===bi||g===ur||g===dr)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=p(T);else E=t.get(E)}return E}function p(T){let E=T.background,g=f.get(T);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(T,g);let v=T.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==v){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(x===null)x=new of(e);if(g.renderTarget=x.fromTexture(E,v,g.renderTarget),g.texture!==E){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);E.addEventListener("dispose",g.onTextureDispose),g.texture=E}g.version=E.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function m(T){let E=!1,g=y(T);if(g===null)M(a,o);else if(g&&g.isColor)M(g,1),E=!0;let v=e.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function b(T,E){let g=y(E);if(g&&g.isCubeTexture){if(c===void 0)c=new an(new Ei(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:es(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(lf);if(c.material.toneMapped=ot.getTransfer(g.colorSpace)!==_t,u!==g||h!==g.version||d!==e.toneMapping)c.material.needsUpdate=!0,u=g,h=g.version,d=e.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new an(new Qi(2,2),new mn({name:"BackgroundMaterial",uniforms:es(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ot.getTransfer(g.colorSpace)!==_t,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),u!==g||h!==g.version||d!==e.toneMapping)l.material.needsUpdate=!0,u=g,h=g.version,d=e.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function M(T,E){T.getRGB(to,Tc(e)),n.buffers.color.setClear(to.r,to.g,to.b,E,r)}function _(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:m,addToRenderList:b,dispose:_}}function Ix(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(P,k,F,U,X){let K=!1,B=h(P,U,F,k);if(r!==B)r=B,c(r.object);if(K=f(P,U,F,X),K)x(P,U,F,X);if(X!==null)t.update(X,e.ELEMENT_ARRAY_BUFFER);if(K||a){if(a=!1,_(P,k,F,U),X!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(X).buffer)}}function l(){return e.createVertexArray()}function c(P){return e.bindVertexArray(P)}function u(P){return e.deleteVertexArray(P)}function h(P,k,F,U){let X=U.wireframe===!0,K=i[k.id];if(K===void 0)K={},i[k.id]=K;let B=P.isInstancedMesh===!0?P.id:0,j=K[B];if(j===void 0)j={},K[B]=j;let q=j[F.id];if(q===void 0)q={},j[F.id]=q;let J=q[X];if(J===void 0)J=d(l()),q[X]=J;return J}function d(P){let k=[],F=[],U=[];for(let X=0;X<n;X++)k[X]=0,F[X]=0,U[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:U,object:P,attributes:{},index:null}}function f(P,k,F,U){let X=r.attributes,K=k.attributes,B=0,j=F.getAttributes();for(let q in j)if(j[q].location>=0){let Ae=X[q],Me=K[q];if(Me===void 0){if(q==="instanceMatrix"&&P.instanceMatrix)Me=P.instanceMatrix;if(q==="instanceColor"&&P.instanceColor)Me=P.instanceColor}if(Ae===void 0)return!0;if(Ae.attribute!==Me)return!0;if(Me&&Ae.data!==Me.data)return!0;B++}if(r.attributesNum!==B)return!0;if(r.index!==U)return!0;return!1}function x(P,k,F,U){let X={},K=k.attributes,B=0,j=F.getAttributes();for(let q in j)if(j[q].location>=0){let Ae=K[q];if(Ae===void 0){if(q==="instanceMatrix"&&P.instanceMatrix)Ae=P.instanceMatrix;if(q==="instanceColor"&&P.instanceColor)Ae=P.instanceColor}let Me={};if(Me.attribute=Ae,Ae&&Ae.data)Me.data=Ae.data;X[q]=Me,B++}r.attributes=X,r.attributesNum=B,r.index=U}function y(){let P=r.newAttributes;for(let k=0,F=P.length;k<F;k++)P[k]=0}function p(P){m(P,0)}function m(P,k){let F=r.newAttributes,U=r.enabledAttributes,X=r.attributeDivisors;if(F[P]=1,U[P]===0)e.enableVertexAttribArray(P),U[P]=1;if(X[P]!==k)e.vertexAttribDivisor(P,k),X[P]=k}function b(){let P=r.newAttributes,k=r.enabledAttributes;for(let F=0,U=k.length;F<U;F++)if(k[F]!==P[F])e.disableVertexAttribArray(F),k[F]=0}function M(P,k,F,U,X,K,B){if(B===!0)e.vertexAttribIPointer(P,k,F,X,K);else e.vertexAttribPointer(P,k,F,U,X,K)}function _(P,k,F,U){y();let X=U.attributes,K=F.getAttributes(),B=k.defaultAttributeValues;for(let j in K){let q=K[j];if(q.location>=0){let J=X[j];if(J===void 0){if(j==="instanceMatrix"&&P.instanceMatrix)J=P.instanceMatrix;if(j==="instanceColor"&&P.instanceColor)J=P.instanceColor}if(J!==void 0){let Ae=J.normalized,Me=J.itemSize,Q=t.get(J);if(Q===void 0)continue;let{buffer:re,type:Re,bytesPerElement:Ue}=Q,De=Re===e.INT||Re===e.UNSIGNED_INT||J.gpuType===bl;if(J.isInterleavedBufferAttribute){let Se=J.data,ct=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Qe=J.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let ke=0;ke<q.locationSize;ke++)m(q.location+ke,Se.meshPerAttribute);if(P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=Se.meshPerAttribute*Se.count}else for(let ke=0;ke<q.locationSize;ke++)p(q.location+ke);e.bindBuffer(e.ARRAY_BUFFER,re);for(let ke=0;ke<q.locationSize;ke++)M(q.location+ke,Me/q.locationSize,Re,Ae,ct*Ue,(Qe+Me/q.locationSize*ke)*Ue,De)}else{if(J.isInstancedBufferAttribute){for(let Se=0;Se<q.locationSize;Se++)m(q.location+Se,J.meshPerAttribute);if(P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=J.meshPerAttribute*J.count}else for(let Se=0;Se<q.locationSize;Se++)p(q.location+Se);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Se=0;Se<q.locationSize;Se++)M(q.location+Se,Me/q.locationSize,Re,Ae,Me*Ue,Me/q.locationSize*Se*Ue,De)}}else if(B!==void 0){let Ae=B[j];if(Ae!==void 0)switch(Ae.length){case 2:e.vertexAttrib2fv(q.location,Ae);break;case 3:e.vertexAttrib3fv(q.location,Ae);break;case 4:e.vertexAttrib4fv(q.location,Ae);break;default:e.vertexAttrib1fv(q.location,Ae)}}}}b()}function T(){R();for(let P in i){let k=i[P];for(let F in k){let U=k[F];for(let X in U){let K=U[X];for(let B in K)u(K[B].object),delete K[B];delete U[X]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;let k=i[P.id];for(let F in k){let U=k[F];for(let X in U){let K=U[X];for(let B in K)u(K[B].object),delete K[B];delete U[X]}}delete i[P.id]}function g(P){for(let k in i){let F=i[k];for(let U in F){let X=F[U];if(X[P.id]===void 0)continue;let K=X[P.id];for(let B in K)u(K[B].object),delete K[B];delete X[P.id]}}}function v(P){for(let k in i){let F=i[k],U=P.isInstancedMesh===!0?P.id:0,X=F[U];if(X===void 0)continue;for(let K in X){let B=X[K];for(let j in B)u(B[j].object),delete B[j];delete X[K]}if(delete F[U],Object.keys(F).length===0)delete i[k]}}function R(){if(I(),a=!0,r===s)return;r=s,c(r.object)}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:b}}function Px(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){if(u===0)return;e.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Lx(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==Dn&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let v=g===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==Nn&&g!==qn&&!v&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;if(n.reversedDepthBuffer===!0&&h===!1)Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&h===!0)Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,maxSamples:T,samples:E}}function Nx(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Wn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,f){let{clippingPlanes:x,clipIntersection:y,clipShadows:p}=h,m=e.get(h);if(!s||x===null||x.length===0||r&&!p)if(r)u(null);else c();else{let b=r?0:i,M=b*4,_=m.clippingState||null;l.value=_,_=u(x,d,M,f);for(let T=0;T!==M;++T)_[T]=n[T];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(h,d,f,x){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=l.value,x!==!0||p===null){let m=f+y*4,b=d.matrixWorldInverse;if(o.getNormalMatrix(b),p===null||p.length<m)p=new Float32Array(m);for(let M=0,_=f;M!==y;++M,_+=4)a.copy(h[M]).applyMatrix4(b,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var Hd=256,Dx=3,Ux=20,cf=256,hf=16,Fx=3,Ox=new D,Bx=new We;class so{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Ox}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:h,autoClearDepth:d,autoClearStencil:f}=o,x=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)e.background=o.getClearColor(Bx);let y=new Nr(n,i,c);if(y.position.copy(a),y.update(o,e),o.autoClear=u,o.autoClearColor=h,o.autoClearDepth=d,o.autoClearStencil=f,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hd,Oa(e))}_fromTexture(e,t){if(e.mapping===Yi||e.mapping===bi)this._setSize(e.image.length===0?Hd:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=io(e,!1,!1),n=Math.log2(e)-Dx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=io(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=kx(),this._integrationMaterial=zx();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/hf);for(let r=0;r<=n;r++){let a=so.lodToRoughness(r,n);if(r>n-Fx)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(cf*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Hx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function kx(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zx(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Hx(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ux}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Gx(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){if(d===null||d===void 0)return null;if(f)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ur||f===dr)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new ro(x.height);return y.fromEquirectangularTexture(e,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===ur||f===dr,y=f===Yi||f===bi;if(x||y){let p=n.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m){if(i===null)i=new so(e);return p=x?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture}else if(p!==void 0)return p.texture;else{let b=d.image;if(x&&b&&b.height>0||y&&b&&l(b)){if(i===null)i=new so(e);return p=x?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",u),p.texture}else return null}}}return d}function o(d,f){if(f===ur)d.mapping=Yi;else if(f===dr)d.mapping=bi;return d}function l(d){let f=0,x=6;for(let y=0;y<x;y++)if(d[y]!==void 0)f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);if(x!==void 0)t.delete(f),x.dispose()}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=n.get(f);if(x!==void 0)n.delete(f),x.dispose()}function h(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:h}}function Wx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Vn("WebGLRenderer: "+i+" extension not supported.");return s}}}function Vx(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);if(y)t.remove(y),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function u(x){let y=x.attributes;for(let p in y)t.update(y[p],e.ARRAY_BUFFER)}function h(x){let y=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let b=y!==null?y.count:p.count-1,_=new(p.count>=65535?ka:Ba)(Math.ceil(b/3)*6,1),T=_.array;if(y!==null){let g=y.array;m=y.version;for(let v=0,R=0;v<b;v+=3){let I=g[v+0],P=g[v+1],k=g[v+2];T[R++]=I,T[R++]=P,T[R++]=P,T[R++]=k,T[R++]=k,T[R++]=I}}else{m=p.version;for(let g=0,v=0;g<b;g+=3){let R=g+0,I=g+1,P=g+2;T[v++]=R,T[v++]=I,T[v++]=I,T[v++]=P,T[v++]=P,T[v++]=R}}_.version=m;let E=r.get(x);if(E)t.remove(E);r.set(x,_)}function d(x){let y=r.get(x);if(y){let p=x.index;if(p!==null){if(y.version<p.version)h(x)}}else h(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();if(y!==void 0)l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Xx(e,t,n){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){e.drawElements(i,d,r,h*a),n.update(d,i,1)}function c(h,d,f){if(f===0)return;e.drawElementsInstanced(i,d,r,h*a,f),n.update(d,i,f)}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function $x(e,t,n){let i=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let R=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(d!==void 0)d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;if(f===!0)M=1;if(x===!0)M=2;if(y===!0)M=3;let _=o.attributes.position.count*M,T=1;if(_>t.maxTextureSize)T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize;let E=new Float32Array(_*T*4*h),g=new ks(E,_,T,h);g.type=qn,g.needsUpdate=!0;let v=M*4;for(let I=0;I<h;I++){let P=p[I],k=m[I],F=b[I],U=_*T*4*I;for(let X=0;X<P.count;X++){let K=X*v;if(f===!0)s.fromBufferAttribute(P,X),E[U+K+0]=s.x,E[U+K+1]=s.y,E[U+K+2]=s.z,E[U+K+3]=0;if(x===!0)s.fromBufferAttribute(k,X),E[U+K+4]=s.x,E[U+K+5]=s.y,E[U+K+6]=s.z,E[U+K+7]=0;if(y===!0)s.fromBufferAttribute(F,X),E[U+K+8]=s.x,E[U+K+9]=s.y,E[U+K+10]=s.z,E[U+K+11]=F.itemSize===4?s.w:1}}d={count:h,texture:g,size:new ae(_,T)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function Yx(e,t,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u)t.update(d),r.set(d,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==u)f.update(),r.set(f,u)}return d}function o(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var Zx={[pl]:"LINEAR_TONE_MAPPING",[ml]:"REINHARD_TONE_MAPPING",[gl]:"CINEON_TONE_MAPPING",[hr]:"ACES_FILMIC_TONE_MAPPING",[_l]:"AGX_TONE_MAPPING",[yl]:"NEUTRAL_TONE_MAPPING",[xl]:"CUSTOM_TONE_MAPPING"};function Jx(e,t,n,i,s,r){let a=new wn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new wt;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));let h=new Ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new an(u,h),f=new ja(-1,1,1,-1,0,1),x=null,y=null,p=!1,m,b=null,M=[],_=!1,T=performance.now();this.setSize=function(E,g){if(a.setSize(E,g),o!==null)o.setSize(E,g);if(l!==null)l.setSize(E,g);for(let v=0;v<M.length;v++){let R=M[v];if(R.setSize)R.setSize(E,g)}},this.setEffects=function(E){M=E,_=M.length>0&&M[0].isRenderPass===!0;let{width:g,height:v}=a;if(M.length>0&&o===null)o=new wn(g,v,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(g,v,{type:Sn,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&M.some((I)=>I.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&c===null){if(c=new Ti(g,v),r===!0)c.format=ri,c.type=Zi}a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let I=0;I<M.length;I++){let P=M[I];if(P.setSize)P.setSize(g,v);if(R&&P.needsDepthTexture===!0&&P.setDepthTexture)P.setDepthTexture(c)}},this.begin=function(E,g){if(p)return!1;if(E.toneMapping===Xn&&M.length===0)return!1;if(b=g,g!==null){let{width:v,height:R}=g;if(a.width!==v||a.height!==R)this.setSize(v,R)}if(_===!1)E.setRenderTarget(a);return m=E.toneMapping,E.toneMapping=Xn,!0},this.hasRenderPass=function(){return _},this.end=function(E){E.toneMapping=m,p=!0;let g=performance.now(),v=(g-T)/1000;T=g;let R=a,I=o;for(let P=0;P<M.length;P++){let k=M[P];if(k.enabled===!1)continue;if(k.render(E,I,R,v),k.needsSwap!==!1)R=I,I=I===o?l:o}if(x!==E.outputColorSpace||y!==E.toneMapping){if(x=E.outputColorSpace,y=E.toneMapping,h.defines={},ot.getTransfer(x)===_t)h.defines.SRGB_TRANSFER="";let P=Zx[y];if(P)h.defines[P]="";h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(b),E.render(d,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),h.dispose()}}var uf=new Qt,df=new Ti(1,1),ff=new Ga(1),pf=new ks,mf=new gc,gf=new Ha,Gd=[],Wd=[],Vd=new Float32Array(16),Xd=new Float32Array(9),qd=new Float32Array(4);function Gs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Gd[s];if(r===void 0)r=new Float32Array(s),Gd[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function kt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function zt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ao(e,t){let n=Wd[t];if(n===void 0)n=new Int32Array(t),Wd[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Kx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function jx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(kt(n,t))return;e.uniform2fv(this.addr,t),zt(n,t)}}function Qx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(kt(n,t))return;e.uniform3fv(this.addr,t),zt(n,t)}}function e_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(kt(n,t))return;e.uniform4fv(this.addr,t),zt(n,t)}}function t_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(kt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),zt(n,t)}else{if(kt(n,i))return;qd.set(i),e.uniformMatrix2fv(this.addr,!1,qd),zt(n,i)}}function n_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(kt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),zt(n,t)}else{if(kt(n,i))return;Xd.set(i),e.uniformMatrix3fv(this.addr,!1,Xd),zt(n,i)}}function i_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(kt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),zt(n,t)}else{if(kt(n,i))return;Vd.set(i),e.uniformMatrix4fv(this.addr,!1,Vd),zt(n,i)}}function s_(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function r_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(kt(n,t))return;e.uniform2iv(this.addr,t),zt(n,t)}}function a_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(kt(n,t))return;e.uniform3iv(this.addr,t),zt(n,t)}}function o_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(kt(n,t))return;e.uniform4iv(this.addr,t),zt(n,t)}}function l_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function c_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(kt(n,t))return;e.uniform2uiv(this.addr,t),zt(n,t)}}function h_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(kt(n,t))return;e.uniform3uiv(this.addr,t),zt(n,t)}}function u_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(kt(n,t))return;e.uniform4uiv(this.addr,t),zt(n,t)}}function oo(e){if(e.version===0)e.compareFunction=lc,e.needsUpdate=!0;return e}function d_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=oo(df);else r=uf;n.setTexture2D(t||r,s)}function f_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||mf,s)}function p_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=oo(ff);else r=gf;n.setTextureCube(t||r,s)}function m_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||pf,s)}function g_(e){switch(e){case 5126:return Kx;case 35664:return jx;case 35665:return Qx;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function x_(e,t){e.uniform1fv(this.addr,t)}function __(e,t){let n=Gs(t,this.size,2);e.uniform2fv(this.addr,n)}function y_(e,t){let n=Gs(t,this.size,3);e.uniform3fv(this.addr,n)}function v_(e,t){let n=Gs(t,this.size,4);e.uniform4fv(this.addr,n)}function b_(e,t){let n=Gs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function M_(e,t){let n=Gs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function S_(e,t){let n=Gs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function w_(e,t){e.uniform1iv(this.addr,t)}function T_(e,t){e.uniform2iv(this.addr,t)}function E_(e,t){e.uniform3iv(this.addr,t)}function A_(e,t){e.uniform4iv(this.addr,t)}function R_(e,t){e.uniform1uiv(this.addr,t)}function C_(e,t){e.uniform2uiv(this.addr,t)}function I_(e,t){e.uniform3uiv(this.addr,t)}function P_(e,t){e.uniform4uiv(this.addr,t)}function L_(e,t,n){let i=this.cache,s=t.length,r=ao(n,s);if(!kt(i,r))e.uniform1iv(this.addr,r),zt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=oo(df);else a=uf;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function N_(e,t,n){let i=this.cache,s=t.length,r=ao(n,s);if(!kt(i,r))e.uniform1iv(this.addr,r),zt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||mf,r[a])}function D_(e,t,n){let i=this.cache,s=t.length,r=ao(n,s);if(!kt(i,r))e.uniform1iv(this.addr,r),zt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=oo(ff);else a=gf;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function U_(e,t,n){let i=this.cache,s=t.length,r=ao(n,s);if(!kt(i,r))e.uniform1iv(this.addr,r),zt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||pf,r[a])}function F_(e){switch(e){case 5126:return x_;case 35664:return __;case 35665:return y_;case 35666:return v_;case 35674:return b_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return U_}}class xf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}}class _f{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}}class yf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Wc=/(\w+)(\])?(\[|\.)?/g;function $d(e,t){e.seq.push(t),e.map[t.id]=t}function O_(e,t,n){let i=e.name,s=i.length;Wc.lastIndex=0;while(!0){let r=Wc.exec(i),a=Wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){$d(n,c===void 0?new xf(o,e,t):new _f(o,e,t));break}else{let h=n.map[o];if(h===void 0)h=new yf(o),$d(n,h);n=h}}}class Or{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);O_(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Yd(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var B_=37297,k_=0;function z_(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Zd=new Ye;function H_(e){ot._getMatrix(Zd,ot.workingColorSpace,e);let t=`mat3( ${Zd.elements.map((n)=>n.toFixed(4))} )`;switch(ot.getTransfer(e)){case rc:return[t,"LinearTransferOETF"];case _t:return[t,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Jd(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+z_(e.getShaderSource(t),o)}else return r}function G_(e,t){let n=H_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W_={[pl]:"Linear",[ml]:"Reinhard",[gl]:"Cineon",[hr]:"ACESFilmic",[_l]:"AgX",[yl]:"Neutral",[xl]:"Custom"};function V_(e,t){let n=W_[t];if(n===void 0)return Ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var no=new D;function X_(){ot.getLuminanceCoefficients(no);let e=no.x.toFixed(4),t=no.y.toFixed(4),n=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function q_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function $_(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Y_(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Fr(e){return e!==""}function Kd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(e){return e.replace(Z_,J_)}function J_(e,t){let n=et[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xc(n)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(e){return e.replace(K_,j_)}function j_(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var Q_={[Xi]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function ey(e){return Q_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ty={[bi]:"ENVMAP_MODE_REFRACTION"};function ny(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return ty[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iy={[rd]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function sy(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return iy[e.combine]||"ENVMAP_BLENDING_NONE"}function ry(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=ey(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ny(n),h=sy(n),d=q_(n),f=$_(r),x=s.createProgram(),y,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Fr).join(`
`),y.length>0)y+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Fr).join(`
`),p.length>0)p+=`
`}else y=[ef(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),p=[ef(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Xn?"#define TONE_MAPPING":"",n.toneMapping!==Xn?et.tonemapping_pars_fragment:"",n.toneMapping!==Xn?V_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,G_("linearToOutputTexel",n.outputColorSpace),X_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Fr).join(`
`);if(a=Xc(a),a=Kd(a,n),a=jd(a,n),o=Xc(o),o=Kd(o,n),o=jd(o,n),a=Qd(a),o=Qd(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",n.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let b=m+y+a,M=m+p+o,_=Yd(s,s.VERTEX_SHADER,b),T=Yd(s,s.FRAGMENT_SHADER,M);if(s.attachShader(x,_),s.attachShader(x,T),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function E(I){if(e.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(T)||"",U=P.trim(),X=k.trim(),K=F.trim(),B=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,_,T);else{let q=Jd(s,_,"vertex"),J=Jd(s,T,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+q+`
`+J)}else if(U!=="")Ge("WebGLProgram: Program Info Log:",U);else if(X===""||K==="")j=!1;if(j)I.diagnostics={runnable:B,programLog:U,vertexShader:{log:X,prefix:y},fragmentShader:{log:K,prefix:p}}}s.deleteShader(_),s.deleteShader(T),g=new Or(s,x),v=Y_(s,x)}let g;this.getUniforms=function(){if(g===void 0)E(this);return g};let v;this.getAttributes=function(){if(v===void 0)E(this);return v};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(x,B_);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=T,this}var ay=0;class vf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new bf(e),t.set(e,n);return n}}class bf{constructor(e){this.id=ay++,this.code=e,this.usedTimes=0}}function oy(e){return e===Ki||e===Ua||e===Fa}function ly(e,t,n,i,s,r){let a=new gr,o=new vf,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function x(g,v,R,I,P,k){let F=I.fog,U=P.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||X,K),j=d[g.type],q=i.precision;if(g.precision!==null){if(q=i.getMaxPrecision(g.precision),q!==g.precision)Ge("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead.")}let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Ae=J!==void 0?J.length:0,Me=0;if(U.morphAttributes.position!==void 0)Me=1;if(U.morphAttributes.normal!==void 0)Me=2;if(U.morphAttributes.color!==void 0)Me=3;let Q,re,Re,Ue;if(j){let _e=Yn[j];Q=_e.vertexShader,re=_e.fragmentShader}else{Q=g.vertexShader,re=g.fragmentShader;let _e=o.getVertexShaderStage(g),nt=o.getFragmentShaderStage(g);o.update(g,_e,nt),Re=_e.id,Ue=nt.id}let De=e.getRenderTarget(),Se=e.state.buffers.depth.getReversed(),ct=P.isInstancedMesh===!0,Qe=P.isBatchedMesh===!0,ke=!!g.map,lt=!!g.matcap,te=!!B,le=te&&B.isPMREMTexture===!0,he=!!g.aoMap,we=!!g.lightMap,Te=!!g.bumpMap&&g.wireframe===!1,Fe=!!g.normalMap,Ne=!!g.displacementMap,st=!!g.emissiveMap,tt=!!g.metalnessMap,ft=!!g.roughnessMap,N=g.anisotropy>0,Dt=g.clearcoat>0,Je=g.diffuseRoughness>0,Ct=g.dispersion>0,fe=g.retroreflectivity>0,mt=g.iridescence>0,He=g.sheen>0,qe=g.transmission>0,Ut=N&&!!g.anisotropyMap,A=Dt&&!!g.clearcoatMap,S=Dt&&!!g.clearcoatNormalMap,O=Dt&&!!g.clearcoatRoughnessMap,se=Je&&!!g.diffuseRoughnessMap,ee=mt&&!!g.iridescenceMap,ce=mt&&!!g.iridescenceThicknessMap,pe=He&&!!g.sheenColorMap,V=He&&!!g.sheenRoughnessMap,Z=!!g.specularMap,de=!!g.specularColorMap,Oe=!!g.specularIntensityMap,C=qe&&!!g.transmissionMap,Y=qe&&!!g.thicknessMap,ne=!!g.gradientMap,oe=!!g.alphaMap,xe=g.alphaTest>0,ve=!!g.alphaHash,Ee=!!g.extensions,ue=Xn;if(g.toneMapped){if(De===null||De.isXRRenderTarget===!0)ue=e.toneMapping}let je=le?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Le={shaderID:j,shaderType:g.type,shaderName:g.name,vertexShader:Q,fragmentShader:re,defines:g.defines,customVertexShaderID:Re,customFragmentShaderID:Ue,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:Qe,batchingColor:Qe&&P._colorsTexture!==null,instancing:ct,instancingColor:ct&&P.instanceColor!==null,instancingMorph:ct&&P.morphTexture!==null,outputColorSpace:De===null?e.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ke,matcap:lt,envMap:te,envMapMode:te&&B.mapping,envMapPMREM:le,envMapMaxLod:le?je.length-1:null,envMapSize:le?je[0].width:null,aoMap:he,lightMap:we,bumpMap:Te,normalMap:Fe,displacementMap:Ne,emissiveMap:st,normalMapObjectSpace:Fe&&g.normalMapType===gd,normalMapTangentSpace:Fe&&g.normalMapType===ic,packedNormalMap:Fe&&g.normalMapType===ic&&oy(g.normalMap.format),metalnessMap:tt,roughnessMap:ft,anisotropy:N,anisotropyMap:Ut,clearcoat:Dt,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:O,diffuseRoughness:Je,diffuseRoughnessMap:se,dispersion:Ct,retroreflection:fe,iridescence:mt,iridescenceMap:ee,iridescenceThicknessMap:ce,sheen:He,sheenColorMap:pe,sheenRoughnessMap:V,specularMap:Z,specularColorMap:de,specularIntensityMap:Oe,transmission:qe,transmissionMap:C,thicknessMap:Y,gradientMap:ne,opaque:g.transparent===!1&&g.blending===$i&&g.alphaToCoverage===!1,alphaMap:oe,alphaTest:xe,alphaHash:ve,combine:g.combine,mapUv:ke&&f(g.map.channel),aoMapUv:he&&f(g.aoMap.channel),lightMapUv:we&&f(g.lightMap.channel),bumpMapUv:Te&&f(g.bumpMap.channel),normalMapUv:Fe&&f(g.normalMap.channel),displacementMapUv:Ne&&f(g.displacementMap.channel),emissiveMapUv:st&&f(g.emissiveMap.channel),metalnessMapUv:tt&&f(g.metalnessMap.channel),roughnessMapUv:ft&&f(g.roughnessMap.channel),anisotropyMapUv:Ut&&f(g.anisotropyMap.channel),clearcoatMapUv:A&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:V&&f(g.sheenRoughnessMap.channel),specularMapUv:Z&&f(g.specularMap.channel),specularColorMapUv:de&&f(g.specularColorMap.channel),specularIntensityMapUv:Oe&&f(g.specularIntensityMap.channel),transmissionMapUv:C&&f(g.transmissionMap.channel),thicknessMapUv:Y&&f(g.thicknessMap.channel),alphaMapUv:oe&&f(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Fe||N),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(ke||oe),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&Fe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Me,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter((_e)=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:ue,decodeVideoTexture:ke&&g.map.isVideoTexture===!0&&ot.getTransfer(g.map.colorSpace)===_t,decodeVideoTextureEmissive:st&&g.emissiveMap.isVideoTexture===!0&&ot.getTransfer(g.emissiveMap.colorSpace)===_t,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===cn,flipSided:g.side===ln,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ee&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&g.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function y(g){let v=[];if(g.shaderID)v.push(g.shaderID);else v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let R in g.defines)v.push(R),v.push(g.defines[R]);if(g.isRawShaderMaterial===!1)p(v,g),m(v,g);return v.push(g.customProgramCacheKey),v.join()}function p(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function m(g,v){if(a.disableAll(),v.instancing)a.enable(0);if(v.instancingColor)a.enable(1);if(v.instancingMorph)a.enable(2);if(v.matcap)a.enable(3);if(v.envMap)a.enable(4);if(v.normalMapObjectSpace)a.enable(5);if(v.normalMapTangentSpace)a.enable(6);if(v.clearcoat)a.enable(7);if(v.iridescence)a.enable(8);if(v.alphaTest)a.enable(9);if(v.vertexColors)a.enable(10);if(v.vertexAlphas)a.enable(11);if(v.vertexUv1s)a.enable(12);if(v.vertexUv2s)a.enable(13);if(v.vertexUv3s)a.enable(14);if(v.vertexTangents)a.enable(15);if(v.anisotropy)a.enable(16);if(v.alphaHash)a.enable(17);if(v.batching)a.enable(18);if(v.dispersion)a.enable(19);if(v.retroreflection)a.enable(24);if(v.diffuseRoughness)a.enable(25);if(v.batchingColor)a.enable(20);if(v.gradientMap)a.enable(21);if(v.packedNormalMap)a.enable(22);if(v.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),v.fog)a.enable(0);if(v.useFog)a.enable(1);if(v.flatShading)a.enable(2);if(v.logarithmicDepthBuffer)a.enable(3);if(v.reversedDepthBuffer)a.enable(4);if(v.skinning)a.enable(5);if(v.morphTargets)a.enable(6);if(v.morphNormals)a.enable(7);if(v.morphColors)a.enable(8);if(v.premultipliedAlpha)a.enable(9);if(v.shadowMapEnabled)a.enable(10);if(v.doubleSided)a.enable(11);if(v.flipSided)a.enable(12);if(v.useDepthPacking)a.enable(13);if(v.dithering)a.enable(14);if(v.transmission)a.enable(15);if(v.sheen)a.enable(16);if(v.opaque)a.enable(17);if(v.pointsUvs)a.enable(18);if(v.decodeVideoTexture)a.enable(19);if(v.decodeVideoTextureEmissive)a.enable(20);if(v.alphaToCoverage)a.enable(21);if(v.numLightProbeGrids>0)a.enable(22);if(v.hasPositionAttribute)a.enable(23);g.push(a.mask)}function b(g){let v=d[g.type],R;if(v){let I=Yn[v];R=Ld.clone(I.uniforms)}else R=g.uniforms;return R}function M(g,v){let R=u.get(v);if(R!==void 0)++R.usedTimes;else R=new ry(e,v,g,s),c.push(R),u.set(v,R);return R}function _(g){if(--g.usedTimes===0){let v=c.indexOf(g);c[v]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:b,acquireProgram:M,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:E}}function cy(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function hy(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function tf(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function nf(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let f=0;if(d.isInstancedMesh)f+=2;if(d.isSkinnedMesh)f+=1;return f}function o(d,f,x,y,p,m){let b=e[t];if(b===void 0)b={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:m},e[t]=b;else b.id=d.id,b.object=d,b.geometry=f,b.material=x,b.materialVariant=a(d),b.groupOrder=y,b.renderOrder=d.renderOrder,b.z=p,b.group=m;return t++,b}function l(d,f,x,y,p,m,b){if(b.reversedDepth===!0)p=-p;let M=o(d,f,x,y,p,m);if(x.transmission>0)i.push(M);else if(x.transparent===!0)s.push(M);else n.push(M)}function c(d,f,x,y,p,m){let b=o(d,f,x,y,p,m);if(x.transmission>0)i.unshift(b);else if(x.transparent===!0)s.unshift(b);else n.unshift(b)}function u(d,f){if(n.length>1)n.sort(d||hy);if(i.length>1)i.sort(f||tf);if(s.length>1)s.sort(f||tf)}function h(){for(let d=t,f=e.length;d<f;d++){let x=e[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function uy(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new nf,e.set(i,[a]);else if(s>=r.length)a=new nf,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function dy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new D,color:new We};break;case"SpotLight":n={position:new D,direction:new D,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new We,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new We,groundColor:new We};break;case"RectAreaLight":n={color:new We,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function fy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var py=0;function my(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function gy(e){let t=new dy,n=fy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ht,a=new ht;function o(c){let u=0,h=0,d=0,f=0,x=0,y=0,p=0,m=0,b=0,M=0,_=0,T=0,E=0,g=0,v=0,R=0;c.sort(my);for(let P=0,k=c.length;P<k;P++){let F=c[P],{color:U,intensity:X,distance:K}=F,B=null;if(F.shadow&&F.shadow.map)if(F.shadow.map.texture.format===Ki)B=F.shadow.map.texture;else B=F.shadow.map.depthTexture||F.shadow.map.texture;if(F.isAmbientLight)u+=U.r*X,h+=U.g*X,d+=U.b*X;else if(F.isSunLight){let j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,J=n.get(F);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[x]=J,i.sunShadowMap[x]=B;let Ae=q.getViewportCount();for(let Me=0;Me<Ae;Me++)i.sunShadowMatrix[y+Me]=q.getMatrix(Me),i.sunShadowCascade[y+Me]=q._cascadeData[Me];y+=Ae,x++}i.sun[f]=j,f++}else if(F.isDirectionalLight){let j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,J=n.get(F);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=F.shadow.matrix,T++}i.directional[p]=j,p++}else if(F.isSpotLight){let j=t.get(F);j.position.setFromMatrixPosition(F.matrixWorld),j.color.copy(U).multiplyScalar(X),j.distance=K,j.coneCos=Math.cos(F.angle),j.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),j.decay=F.decay,i.spot[b]=j;let q=F.shadow;if(F.map){if(i.spotLightMap[v]=F.map,v++,q.updateMatrices(F),F.castShadow)R++}if(i.spotLightMatrix[b]=q.matrix,F.castShadow){let J=n.get(F);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.spotShadow[b]=J,i.spotShadowMap[b]=B,g++}b++}else if(F.isRectAreaLight){let j=t.get(F);j.color.copy(U).multiplyScalar(X),j.halfWidth.set(F.width*0.5,0,0),j.halfHeight.set(0,F.height*0.5,0),i.rectArea[M]=j,M++}else if(F.isPointLight){let j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),j.distance=F.distance,j.decay=F.decay,F.castShadow){let q=F.shadow,J=n.get(F);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=F.shadow.matrix,E++}i.point[m]=j,m++}else if(F.isHemisphereLight){let j=t.get(F);j.skyColor.copy(F.color).multiplyScalar(X),j.groundColor.copy(F.groundColor).multiplyScalar(X),i.hemi[_]=j,_++}}if(M>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2;else i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let I=i.hash;if(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==b||I.rectAreaLength!==M||I.hemiLength!==_||I.numSunShadows!==x||I.numDirectionalShadows!==T||I.numPointShadows!==E||I.numSpotShadows!==g||I.numSpotMaps!==v)i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=M,i.point.length=m,i.hemi.length=_,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+v-R,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=R,I.sunLength=f,I.directionalLength=p,I.pointLength=m,I.spotLength=b,I.rectAreaLength=M,I.hemiLength=_,I.numSunShadows=x,I.numDirectionalShadows=T,I.numPointShadows=E,I.numSpotShadows=g,I.numSpotMaps=v,i.version=py++}function l(c,u){let h=0,d=0,f=0,x=0,y=0,p=0,m=u.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let _=c[b];if(_.isSunLight){let T=i.sun[h];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),h++}else if(_.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(_.isSpotLight){let T=i.spot[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),x++}else if(_.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(_.width*0.5,0,0),T.halfHeight.set(0,_.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function sf(e){let t=new gy(e),n=[],i=[],s=[];function r(h){u.camera=h,n.length=0,i.length=0,s.length=0}function a(h){if(h.isLightProbeGrid)s.push(h);else n.push(h)}function o(h){i.push(h)}function l(){t.setup(n),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(n,h)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xy(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new sf(e),t.set(s,[o]);else if(r>=a.length)o=new sf(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vy=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],by=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],rf=new ht,Ur=new D,Vc=new D;function My(e,t,n){let i=new Wi,s=new ae,r=new ae,a=new bt,o=new ts,l=new Ac,c={},u=n.maxTextureSize,h={[Us]:ln,[ln]:Us,[cn]:cn},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:_y,fragmentShader:yy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new wt;x.setAttribute("position",new At(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new an(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xi;let m=this.type;this.render=function(E,g,v){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(E.length===0)return;if(this.type===Pu)Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xi;let R=e.getRenderTarget(),I=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),k=e.state;if(k.setBlending(qi),k.buffers.depth.getReversed()===!0)k.buffers.color.setClear(0,0,0,0);else k.buffers.color.setClear(1,1,1,1);k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=m!==this.type;if(F)g.traverse(function(U){if(U.material)if(Array.isArray(U.material))U.material.forEach((X)=>X.needsUpdate=!0);else U.material.needsUpdate=!0});for(let U=0,X=E.length;U<X;U++){let K=E[U],B=K.shadow;if(B===void 0){Ge("WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();if(s.multiply(j),r.copy(B.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/j.x),s.x=r.x*j.x,B.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/j.y),s.y=r.y*j.y,B.mapSize.y=r.y}let q=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||F===!0){if(B.map!==null){if(B.map.depthTexture!==null)B.map.depthTexture.dispose(),B.map.depthTexture=null;B.map.dispose()}if(this.type===Ds){if(K.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new wn(s.x,s.y,{format:Ki,type:Sn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),B.map.texture.name=K.name+".shadowMap",B.map.depthTexture=new Ti(s.x,s.y,qn),B.map.depthTexture.name=K.name+".shadowMapDepth",B.map.depthTexture.format=Ji,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=fn,B.map.depthTexture.magFilter=fn}else{if(K.isPointLight)B.map=new ro(s.x),B.map.depthTexture=new Ga(s.x,Si);else B.map=new wn(s.x,s.y),B.map.depthTexture=new Ti(s.x,s.y,Si);if(B.map.depthTexture.name=K.name+".shadowMap",B.map.depthTexture.format=Ji,this.type===Xi)B.map.depthTexture.compareFunction=q?oc:ac,B.map.depthTexture.minFilter=qt,B.map.depthTexture.magFilter=qt;else B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=fn,B.map.depthTexture.magFilter=fn}B.camera.updateProjectionMatrix()}if(B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y))B.map.setSize(s.x,s.y);let J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();if(K.isPointLight!==!0)B.updateMatrices(K,v);let Ae=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:v.layers;for(let Me=0;Me<J;Me++){let Q=B.getCamera(Me);if(K.isPointLight){let{camera:re,matrix:Re}=B,Ue=K.distance||re.far;if(Ue!==re.far)re.far=Ue,re.updateProjectionMatrix();Ur.setFromMatrixPosition(K.matrixWorld),re.position.copy(Ur),Vc.copy(re.position),Vc.add(vy[Me]),re.up.copy(by[Me]),re.lookAt(Vc),re.updateMatrixWorld(),Re.makeTranslation(-Ur.x,-Ur.y,-Ur.z),rf.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),B._frustum.setFromProjectionMatrix(rf,re.coordinateSystem,re.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,Me),e.clear();else{if(Me===0)e.setRenderTarget(B.map),e.clear();let re=B.getViewport(Me);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),k.viewport(a)}i=B.getFrustum(Me),_(g,v,Q,K,Ae,this.type)}if(B.isPointLightShadow!==!0&&this.type===Ds)b(B,v);B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(R,I,P)};function b(E,g){let v=t.update(y);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new wn(s.x,s.y,{format:Ki,type:Sn});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(g,null,v,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(g,null,v,f,y,null)}function M(E,g,v,R){let I=null,P=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)I=P;else if(I=v.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=I.uuid,F=g.uuid,U=c[k];if(U===void 0)U={},c[k]=U;let X=U[F];if(X===void 0)X=I.clone(),U[F]=X,g.addEventListener("dispose",T);I=X}if(I.visible=g.visible,I.wireframe=g.wireframe,R===Ds)I.side=g.shadowSide!==null?g.shadowSide:g.side;else I.side=g.shadowSide!==null?g.shadowSide:h[g.side];if(I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?0.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let k=e.properties.get(I);k.light=v}return I}function _(E,g,v,R,I,P){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&P===Ds)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let U=t.update(E),X=E.material;if(Array.isArray(X)){let K=U.groups;for(let B=0,j=K.length;B<j;B++){let q=K[B],J=X[q.materialIndex];if(J&&J.visible){let Ae=M(E,J,R,P);E.onBeforeShadow(e,E,g,v,U,Ae,q),e.renderBufferDirect(v,null,U,Ae,E,q),E.onAfterShadow(e,E,g,v,U,Ae,q)}}}else if(X.visible){let K=M(E,X,R,P);E.onBeforeShadow(e,E,g,v,U,K,null),e.renderBufferDirect(v,null,U,K,E,null),E.onAfterShadow(e,E,g,v,U,K,null)}}}let F=E.children;for(let U=0,X=F.length;U<X;U++)_(F[U],g,v,R,I,P)}function T(E){E.target.removeEventListener("dispose",T);for(let v in c){let R=c[v],I=E.target.uuid;if(I in R)R[I].dispose(),delete R[I]}}}function Sy(e,t){function n(){let C=!1,Y=new bt,ne=null,oe=new bt(0,0,0,0);return{setMask:function(xe){if(ne!==xe&&!C)e.colorMask(xe,xe,xe,xe),ne=xe},setLocked:function(xe){C=xe},setClear:function(xe,ve,Ee,ue,je){if(je===!0)xe*=ue,ve*=ue,Ee*=ue;if(Y.set(xe,ve,Ee,ue),oe.equals(Y)===!1)e.clearColor(xe,ve,Ee,ue),oe.copy(Y)},reset:function(){C=!1,ne=null,oe.set(-1,0,0,0)}}}function i(){let C=!1,Y=!1,ne=null,oe=null,xe=null;return{setReversed:function(ve){if(Y!==ve){let Ee=t.get("EXT_clip_control");if(ve)Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT);else Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT);Y=ve;let ue=xe;xe=null,this.setClear(ue)}},getReversed:function(){return Y},setTest:function(ve){if(ve)Se(e.DEPTH_TEST);else ct(e.DEPTH_TEST)},setMask:function(ve){if(ne!==ve&&!C)e.depthMask(ve),ne=ve},setFunc:function(ve){if(Y)ve=Td[ve];if(oe!==ve){switch(ve){case ju:e.depthFunc(e.NEVER);break;case Qu:e.depthFunc(e.ALWAYS);break;case ed:e.depthFunc(e.LESS);break;case fl:e.depthFunc(e.LEQUAL);break;case td:e.depthFunc(e.EQUAL);break;case nd:e.depthFunc(e.GEQUAL);break;case id:e.depthFunc(e.GREATER);break;case sd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=ve}},setLocked:function(ve){C=ve},setClear:function(ve){if(xe!==ve){if(xe=ve,Y)ve=1-ve;e.clearDepth(ve)}},reset:function(){C=!1,ne=null,oe=null,xe=null,Y=!1}}}function s(){let C=!1,Y=null,ne=null,oe=null,xe=null,ve=null,Ee=null,ue=null,je=null;return{setTest:function(Le){if(!C)if(Le)Se(e.STENCIL_TEST);else ct(e.STENCIL_TEST)},setMask:function(Le){if(Y!==Le&&!C)e.stencilMask(Le),Y=Le},setFunc:function(Le,_e,nt){if(ne!==Le||oe!==_e||xe!==nt)e.stencilFunc(Le,_e,nt),ne=Le,oe=_e,xe=nt},setOp:function(Le,_e,nt){if(ve!==Le||Ee!==_e||ue!==nt)e.stencilOp(Le,_e,nt),ve=Le,Ee=_e,ue=nt},setLocked:function(Le){C=Le},setClear:function(Le){if(je!==Le)e.clearStencil(Le),je=Le},reset:function(){C=!1,Y=null,ne=null,oe=null,xe=null,ve=null,Ee=null,ue=null,je=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],y=null,p=!1,m=null,b=null,M=null,_=null,T=null,E=null,g=null,v=new We(0,0,0),R=0,I=!1,P=null,k=null,F=null,U=null,X=null,K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,q=e.getParameter(e.VERSION);if(q.indexOf("WebGL")!==-1)j=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=j>=1;else if(q.indexOf("OpenGL ES")!==-1)j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=j>=2;let J=null,Ae={},Me=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),re=new bt().fromArray(Me),Re=new bt().fromArray(Q);function Ue(C,Y,ne,oe){let xe=new Uint8Array(4),ve=e.createTexture();e.bindTexture(C,ve),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ee=0;Ee<ne;Ee++)if(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texImage3D(Y,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,xe);else e.texImage2D(Y+Ee,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return ve}let De={};De[e.TEXTURE_2D]=Ue(e.TEXTURE_2D,e.TEXTURE_2D,1),De[e.TEXTURE_CUBE_MAP]=Ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[e.TEXTURE_2D_ARRAY]=Ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),De[e.TEXTURE_3D]=Ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(e.DEPTH_TEST),a.setFunc(fl),Fe(!1),Ne(hl),Se(e.CULL_FACE),we(qi);function Se(C){if(u[C]!==!0)e.enable(C),u[C]=!0}function ct(C){if(u[C]!==!1)e.disable(C),u[C]=!1}function Qe(C,Y){if(C===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===Y&&d[e.READ_FRAMEBUFFER]===Y)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Y),d[e.DRAW_FRAMEBUFFER]=Y,d[e.READ_FRAMEBUFFER]=Y,!0}if(d[C]===Y)return!1;return e.bindFramebuffer(C,Y),d[C]=Y,!0}function ke(C){if(C===e.FRAMEBUFFER)C=e.DRAW_FRAMEBUFFER;return d[C]||null}function lt(C,Y){let ne=x,oe=!1;if(C){if(ne=f.get(Y),ne===void 0)ne=[],f.set(Y,ne);let xe=C.textures;if(ne.length!==xe.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let ve=0,Ee=xe.length;ve<Ee;ve++)ne[ve]=e.COLOR_ATTACHMENT0+ve;ne.length=xe.length,oe=!0}}else if(ne[0]!==e.BACK)ne[0]=e.BACK,oe=!0;if(oe)e.drawBuffers(ne)}function te(C){if(y!==C)return e.useProgram(C),y=C,!0;return!1}let le={[Fs]:e.FUNC_ADD,[Nu]:e.FUNC_SUBTRACT,[Du]:e.FUNC_REVERSE_SUBTRACT};le[Uu]=e.MIN,le[Fu]=e.MAX;let he={[Ou]:e.ZERO,[Bu]:e.ONE,[ku]:e.SRC_COLOR,[Hu]:e.SRC_ALPHA,[$u]:e.SRC_ALPHA_SATURATE,[Xu]:e.DST_COLOR,[Wu]:e.DST_ALPHA,[zu]:e.ONE_MINUS_SRC_COLOR,[Gu]:e.ONE_MINUS_SRC_ALPHA,[qu]:e.ONE_MINUS_DST_COLOR,[Vu]:e.ONE_MINUS_DST_ALPHA,[Yu]:e.CONSTANT_COLOR,[Zu]:e.ONE_MINUS_CONSTANT_COLOR,[Ju]:e.CONSTANT_ALPHA,[Ku]:e.ONE_MINUS_CONSTANT_ALPHA};function we(C,Y,ne,oe,xe,ve,Ee,ue,je,Le){if(C===qi){if(p===!0)ct(e.BLEND),p=!1;return}if(p===!1)Se(e.BLEND),p=!0;if(C!==Lu){if(C!==m||Le!==I){if(b!==Fs||T!==Fs)e.blendEquation(e.FUNC_ADD),b=Fs,T=Fs;if(Le)switch(C){case $i:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case cr:e.blendFunc(e.ONE,e.ONE);break;case ul:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case dl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ze("WebGLState: Invalid blending: ",C);break}else switch(C){case $i:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case cr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ul:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dl:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",C);break}M=null,_=null,E=null,g=null,v.set(0,0,0),R=0,m=C,I=Le}return}if(xe=xe||Y,ve=ve||ne,Ee=Ee||oe,Y!==b||xe!==T)e.blendEquationSeparate(le[Y],le[xe]),b=Y,T=xe;if(ne!==M||oe!==_||ve!==E||Ee!==g)e.blendFuncSeparate(he[ne],he[oe],he[ve],he[Ee]),M=ne,_=oe,E=ve,g=Ee;if(ue.equals(v)===!1||je!==R)e.blendColor(ue.r,ue.g,ue.b,je),v.copy(ue),R=je;m=C,I=!1}function Te(C,Y){C.side===cn?ct(e.CULL_FACE):Se(e.CULL_FACE);let ne=C.side===ln;if(Y)ne=!ne;Fe(ne),C.blending===$i&&C.transparent===!1?we(qi):we(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let oe=C.stencilWrite;if(o.setTest(oe),oe)o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);tt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Se(e.SAMPLE_ALPHA_TO_COVERAGE):ct(e.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(C){if(P!==C){if(C)e.frontFace(e.CW);else e.frontFace(e.CCW);P=C}}function Ne(C){if(C!==Cu){if(Se(e.CULL_FACE),C!==k)if(C===hl)e.cullFace(e.BACK);else if(C===Iu)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ct(e.CULL_FACE);k=C}function st(C){if(C!==F){if(B)e.lineWidth(C);F=C}}function tt(C,Y,ne){if(C){if(Se(e.POLYGON_OFFSET_FILL),U!==Y||X!==ne){if(U=Y,X=ne,a.getReversed())Y=-Y,ne=-ne;e.polygonOffset(Y,ne)}}else ct(e.POLYGON_OFFSET_FILL)}function ft(C){if(C)Se(e.SCISSOR_TEST);else ct(e.SCISSOR_TEST)}function N(C){if(C===void 0)C=e.TEXTURE0+K-1;if(J!==C)e.activeTexture(C),J=C}function Dt(C,Y,ne){if(ne===void 0)if(J===null)ne=e.TEXTURE0+K-1;else ne=J;let oe=Ae[ne];if(oe===void 0)oe={type:void 0,texture:void 0},Ae[ne]=oe;if(oe.type!==C||oe.texture!==Y){if(J!==ne)e.activeTexture(ne),J=ne;e.bindTexture(C,Y||De[C]),oe.type=C,oe.texture=Y}}function Je(){let C=Ae[J];if(C!==void 0&&C.type!==void 0)e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function Ct(){try{e.compressedTexImage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function fe(){try{e.compressedTexImage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function mt(){try{e.texSubImage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function He(){try{e.texSubImage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function qe(){try{e.compressedTexSubImage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function Ut(){try{e.compressedTexSubImage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function A(){try{e.texStorage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function S(){try{e.texStorage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function O(){try{e.texImage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function se(){try{e.texImage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function ee(C){if(h[C]!==void 0)return h[C];else return e.getParameter(C)}function ce(C,Y){if(h[C]!==Y)e.pixelStorei(C,Y),h[C]=Y}function pe(C){if(re.equals(C)===!1)e.scissor(C.x,C.y,C.z,C.w),re.copy(C)}function V(C){if(Re.equals(C)===!1)e.viewport(C.x,C.y,C.z,C.w),Re.copy(C)}function Z(C,Y){let ne=c.get(Y);if(ne===void 0)ne=new WeakMap,c.set(Y,ne);let oe=ne.get(C);if(oe===void 0)oe=e.getUniformBlockIndex(Y,C.name),e.uniformBlockBinding(Y,oe,oe),ne.set(C,oe)}function de(C,Y,ne){let xe=c.get(Y).get(C);if(l[xe]!==ne)e.bindBufferBase(e.UNIFORM_BUFFER,xe,ne),l[xe]=ne}function Oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,Ae={},d={},l={},f=new WeakMap,x=[],y=null,p=!1,m=null,b=null,M=null,_=null,T=null,E=null,g=null,v=new We(0,0,0),R=0,I=!1,P=null,k=null,F=null,U=null,X=null,re.set(0,0,e.canvas.width,e.canvas.height),Re.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:ct,bindFramebuffer:Qe,getBoundFramebuffer:ke,drawBuffers:lt,useProgram:te,setBlending:we,setMaterial:Te,setFlipSided:Fe,setCullFace:Ne,setLineWidth:st,setPolygonOffset:tt,setScissorTest:ft,activeTexture:N,bindTexture:Dt,unbindTexture:Je,compressedTexImage2D:Ct,compressedTexImage3D:fe,texImage2D:O,texImage3D:se,pixelStorei:ce,getParameter:ee,updateUBOMapping:Z,uniformBlockBinding:de,texStorage2D:A,texStorage3D:S,texSubImage2D:mt,texSubImage3D:He,compressedTexSubImage2D:qe,compressedTexSubImage3D:Ut,scissor:pe,viewport:V,reset:Oe}}function wy(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,h=new Set,d,f=new WeakMap,x=new Set,y=new FinalizationRegistry((A)=>x.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function m(A,S){return p?new OffscreenCanvas(A,S):rr("canvas")}function b(A,S,O){let se=1,ee=Ut(A);if(ee.width>O||ee.height>O)se=O/Math.max(ee.width,ee.height);if(se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ce=Math.floor(se*ee.width),pe=Math.floor(se*ee.height);if(d===void 0)d=m(ce,pe);let V=S?m(ce,pe):d;return V.width=ce,V.height=pe,V.getContext("2d").drawImage(A,0,0,ce,pe),Ge("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ce+"x"+pe+")."),V}else{if("data"in A)Ge("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+").");return A}return A}function M(A){if(A.type===qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function _(A){e.generateMipmap(A)}function T(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function E(A,S,O,se,ee,ce=!1){if(A!==null){if(e[A]!==void 0)return e[A];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe;if(se){if(pe=t.get("EXT_texture_norm16"),!pe)Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let V=S;if(S===e.RED){if(O===e.FLOAT)V=e.R32F;if(O===e.HALF_FLOAT)V=e.R16F;if(O===e.UNSIGNED_BYTE)V=e.R8;if(O===e.UNSIGNED_SHORT&&pe)V=pe.R16_EXT;if(O===e.SHORT&&pe)V=pe.R16_SNORM_EXT}if(S===e.RED_INTEGER){if(O===e.UNSIGNED_BYTE)V=e.R8UI;if(O===e.UNSIGNED_SHORT)V=e.R16UI;if(O===e.UNSIGNED_INT)V=e.R32UI;if(O===e.BYTE)V=e.R8I;if(O===e.SHORT)V=e.R16I;if(O===e.INT)V=e.R32I}if(S===e.RG){if(O===e.FLOAT)V=e.RG32F;if(O===e.HALF_FLOAT)V=e.RG16F;if(O===e.UNSIGNED_BYTE)V=e.RG8;if(O===e.UNSIGNED_SHORT&&pe)V=pe.RG16_EXT;if(O===e.SHORT&&pe)V=pe.RG16_SNORM_EXT}if(S===e.RG_INTEGER){if(O===e.UNSIGNED_BYTE)V=e.RG8UI;if(O===e.UNSIGNED_SHORT)V=e.RG16UI;if(O===e.UNSIGNED_INT)V=e.RG32UI;if(O===e.BYTE)V=e.RG8I;if(O===e.SHORT)V=e.RG16I;if(O===e.INT)V=e.RG32I}if(S===e.RGB_INTEGER){if(O===e.UNSIGNED_BYTE)V=e.RGB8UI;if(O===e.UNSIGNED_SHORT)V=e.RGB16UI;if(O===e.UNSIGNED_INT)V=e.RGB32UI;if(O===e.BYTE)V=e.RGB8I;if(O===e.SHORT)V=e.RGB16I;if(O===e.INT)V=e.RGB32I}if(S===e.RGBA_INTEGER){if(O===e.UNSIGNED_BYTE)V=e.RGBA8UI;if(O===e.UNSIGNED_SHORT)V=e.RGBA16UI;if(O===e.UNSIGNED_INT)V=e.RGBA32UI;if(O===e.BYTE)V=e.RGBA8I;if(O===e.SHORT)V=e.RGBA16I;if(O===e.INT)V=e.RGBA32I}if(S===e.RGB){if(O===e.UNSIGNED_SHORT&&pe)V=pe.RGB16_EXT;if(O===e.SHORT&&pe)V=pe.RGB16_SNORM_EXT;if(O===e.UNSIGNED_INT_5_9_9_9_REV)V=e.RGB9_E5;if(O===e.UNSIGNED_INT_10F_11F_11F_REV)V=e.R11F_G11F_B10F}if(S===e.RGBA){let Z=ce?rc:ot.getTransfer(ee);if(O===e.FLOAT)V=e.RGBA32F;if(O===e.HALF_FLOAT)V=e.RGBA16F;if(O===e.UNSIGNED_BYTE)V=Z===_t?e.SRGB8_ALPHA8:e.RGBA8;if(O===e.UNSIGNED_SHORT&&pe)V=pe.RGBA16_EXT;if(O===e.SHORT&&pe)V=pe.RGBA16_SNORM_EXT;if(O===e.UNSIGNED_SHORT_4_4_4_4)V=e.RGBA4;if(O===e.UNSIGNED_SHORT_5_5_5_1)V=e.RGB5_A1}if(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)t.get("EXT_color_buffer_float");return V}function g(A,S){let O;if(A){if(S===null||S===Si||S===Zi)O=e.DEPTH24_STENCIL8;else if(S===qn)O=e.DEPTH32F_STENCIL8;else if(S===fr)O=e.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===Si||S===Zi)O=e.DEPTH_COMPONENT24;else if(S===qn)O=e.DEPTH_COMPONENT32F;else if(S===fr)O=e.DEPTH_COMPONENT16;return O}function v(A,S){if(M(A)===!0||A.isFramebufferTexture&&A.minFilter!==fn&&A.minFilter!==qt)return Math.log2(Math.max(S.width,S.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return S.mipmaps.length;else return 1}function R(A){let S=new WeakRef(A);i.get(A).__ref=S,x.add(S),y.register(A,S,S)}function I(A){let S=i.get(A).__ref;if(S===void 0)return;x.delete(S),y.unregister(S)}function P(A){F(A.target)}function k(A){U(A.target)}function F(A){if(A.removeEventListener("dispose",P),I(A),K(A),A.isVideoTexture)u.delete(A);if(A.isHTMLTexture)h.delete(A)}function U(A){A.removeEventListener("dispose",k),I(A),j(A)}function X(){for(let A of x){let S=A.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)U(S);else F(S)}x.clear(),h.clear()}function K(A){let S=i.get(A);if(S.__webglInit===void 0)return;let O=A.source,se=f.get(O);if(se){let ee=se[S.__cacheKey];if(ee.usedTimes--,ee.usedTimes===0)B(A);if(Object.keys(se).length===0)f.delete(O)}i.remove(A)}function B(A){let S=i.get(A);e.deleteTexture(S.__webglTexture);let O=A.source,se=f.get(O);delete se[S.__cacheKey],a.memory.textures--}function j(A){let S=i.get(A);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let O=A.depthTexture;if(O&&O.renderTarget===A)F(O);if(A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let ce=0;ce<S.__webglFramebuffer[ee].length;ce++)e.deleteFramebuffer(S.__webglFramebuffer[ee][ce]);else e.deleteFramebuffer(S.__webglFramebuffer[ee]);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)e.deleteFramebuffer(S.__webglFramebuffer[ee]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)e.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)if(S.__webglColorRenderbuffer[ee])e.deleteRenderbuffer(S.__webglColorRenderbuffer[ee])}if(S.__webglDepthRenderbuffer)e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let se=A.textures;for(let ee=0,ce=se.length;ee<ce;ee++){let pe=i.get(se[ee]);if(pe.__webglTexture)e.deleteTexture(pe.__webglTexture),a.memory.textures--;i.remove(se[ee])}i.remove(A)}let q=0;function J(){q=0}function Ae(){return q}function Me(A){q=A}function Q(){let A=q;if(A>=s.maxTextures)Ge("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return q+=1,A}function re(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Re(A,S){let O=i.get(A);if(A.isVideoTexture)He(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let se=A.image;if(se===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{we(O,A,S);return}}else if(A.isExternalTexture)O.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+S)}function Ue(A,S){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){we(O,A,S);return}else if(A.isExternalTexture)O.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+S)}function De(A,S){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){we(O,A,S);return}n.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+S)}function Se(A,S){let O=i.get(A);if(A.version>0&&O.__version!==A.version){Te(O,A,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+S)}let ct={[Ra]:e.REPEAT,[Ca]:e.CLAMP_TO_EDGE,[ld]:e.MIRRORED_REPEAT},Qe={[fn]:e.NEAREST,[Ia]:e.NEAREST_MIPMAP_NEAREST,[vl]:e.NEAREST_MIPMAP_LINEAR,[qt]:e.LINEAR,[cd]:e.LINEAR_MIPMAP_NEAREST,[Mi]:e.LINEAR_MIPMAP_LINEAR},ke={[xd]:e.NEVER,[lc]:e.ALWAYS,[_d]:e.LESS,[ac]:e.LEQUAL,[yd]:e.EQUAL,[oc]:e.GEQUAL,[vd]:e.GREATER,[bd]:e.NOTEQUAL};function lt(A,S){let{magFilter:O,minFilter:se}=S;if(S.type===qn&&S.format!==Ji&&S.format!==ri&&t.has("OES_texture_float_linear")===!1){if(O!==fn||se!==fn&&se!==Ia)Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");O=fn,se=se!==fn&&se!==qt&&S.mipmaps.length>0?Ia:fn}if(e.texParameteri(A,e.TEXTURE_WRAP_S,ct[S.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,ct[S.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,ct[S.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,Qe[O]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,Qe[se]),S.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,ke[S.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===fn)return;if(S.minFilter!==vl&&S.minFilter!==Mi)return;if(S.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let ee=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function te(A,S){let O=!1;if(A.__webglInit===void 0)A.__webglInit=!0,S.addEventListener("dispose",P),R(S);let se=S.source,ee=f.get(se);if(ee===void 0)ee={},f.set(se,ee);let ce=re(S);if(ce!==A.__cacheKey){if(ee[ce]===void 0)ee[ce]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,O=!0;ee[ce].usedTimes++;let pe=ee[A.__cacheKey];if(pe!==void 0){if(ee[A.__cacheKey].usedTimes--,pe.usedTimes===0)B(S)}A.__cacheKey=ce,A.__webglTexture=ee[ce].texture}return O}function le(A,S,O){return Math.floor(Math.floor(A/O)/S)}function he(A,S,O,se){let ce=A.updateRanges;if(ce.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,O,se,S.data);else{ce.sort((Oe,C)=>Oe.start-C.start);let pe=0;for(let Oe=1;Oe<ce.length;Oe++){let C=ce[pe],Y=ce[Oe],ne=C.start+C.count,oe=le(Y.start,S.width,4),xe=le(C.start,S.width,4);if(Y.start<=ne+1&&oe===xe&&le(Y.start+Y.count-1,S.width,4)===oe)C.count=Math.max(C.count,Y.start+Y.count-C.start);else++pe,ce[pe]=Y}ce.length=pe+1;let V=n.getParameter(e.UNPACK_ROW_LENGTH),Z=n.getParameter(e.UNPACK_SKIP_PIXELS),de=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let Oe=0,C=ce.length;Oe<C;Oe++){let Y=ce[Oe],ne=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),xe=ne%S.width,ve=Math.floor(ne/S.width),Ee=oe,ue=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(e.UNPACK_SKIP_ROWS,ve),n.texSubImage2D(e.TEXTURE_2D,0,xe,ve,Ee,1,O,se,S.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,V),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(e.UNPACK_SKIP_ROWS,de)}}function we(A,S,O){let se=e.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)se=e.TEXTURE_2D_ARRAY;if(S.isData3DTexture)se=e.TEXTURE_3D;let ee=te(A,S),ce=S.source;n.bindTexture(se,A.__webglTexture,e.TEXTURE0+O);let pe=i.get(ce);if(ce.version!==pe.__version||ee===!0){if(n.activeTexture(e.TEXTURE0+O),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ue=ot.getPrimaries(ot.workingColorSpace),je=S.colorSpace===ji?null:ot.getPrimaries(S.colorSpace),Le=S.colorSpace===ji||ue===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let Z=b(S.image,!1,s.maxTextureSize);Z=qe(S,Z);let de=r.convert(S.format,S.colorSpace),Oe=r.convert(S.type),C=E(S.internalFormat,de,Oe,S.normalized,S.colorSpace,S.isVideoTexture);lt(se,S);let Y,ne=S.mipmaps,oe=S.isVideoTexture!==!0,xe=pe.__version===void 0||ee===!0,ve=ce.dataReady,Ee=v(S,Z);if(S.isDepthTexture){if(C=g(S.format===ri,S.type),xe)if(oe)n.texStorage2D(e.TEXTURE_2D,1,C,Z.width,Z.height);else n.texImage2D(e.TEXTURE_2D,0,C,Z.width,Z.height,0,de,Oe,null)}else if(S.isDataTexture)if(ne.length>0){if(oe&&xe)n.texStorage2D(e.TEXTURE_2D,Ee,C,ne[0].width,ne[0].height);for(let ue=0,je=ne.length;ue<je;ue++)if(Y=ne[ue],oe){if(ve)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,Y.width,Y.height,de,Oe,Y.data)}else n.texImage2D(e.TEXTURE_2D,ue,C,Y.width,Y.height,0,de,Oe,Y.data);S.generateMipmaps=!1}else if(oe){if(xe)n.texStorage2D(e.TEXTURE_2D,Ee,C,Z.width,Z.height);if(ve)he(S,Z,de,Oe)}else n.texImage2D(e.TEXTURE_2D,0,C,Z.width,Z.height,0,de,Oe,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(oe&&xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,C,ne[0].width,ne[0].height,Z.depth);for(let ue=0,je=ne.length;ue<je;ue++)if(Y=ne[ue],S.format!==Dn)if(de!==null)if(oe){if(ve)if(S.layerUpdates.size>0){let Le=Gc(Y.width,Y.height,S.format,S.type);for(let _e of S.layerUpdates){let nt=Y.data.subarray(_e*Le/Y.data.BYTES_PER_ELEMENT,(_e+1)*Le/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,_e,Y.width,Y.height,1,de,nt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,0,Y.width,Y.height,Z.depth,de,Y.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ue,C,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(ve)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,0,Y.width,Y.height,Z.depth,de,Oe,Y.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ue,C,Y.width,Y.height,Z.depth,0,de,Oe,Y.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(oe&&xe)n.texStorage2D(e.TEXTURE_2D,Ee,C,ne[0].width,ne[0].height);for(let ue=0,je=ne.length;ue<je;ue++)if(Y=ne[ue],S.format!==Dn)if(de!==null)if(oe){if(ve)n.compressedTexSubImage2D(e.TEXTURE_2D,ue,0,0,Y.width,Y.height,de,Y.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ue,C,Y.width,Y.height,0,Y.data);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(ve)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,Y.width,Y.height,de,Oe,Y.data)}else n.texImage2D(e.TEXTURE_2D,ue,C,Y.width,Y.height,0,de,Oe,Y.data)}else if(S.isDataArrayTexture)if(oe){if(xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,C,Z.width,Z.height,Z.depth);if(ve)if(S.layerUpdates.size>0){let ue=Gc(Z.width,Z.height,S.format,S.type);for(let je of S.layerUpdates){let Le=Z.data.subarray(je*ue/Z.data.BYTES_PER_ELEMENT,(je+1)*ue/Z.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,je,Z.width,Z.height,1,de,Oe,Le)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,de,Oe,Z.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,de,Oe,Z.data);else if(S.isData3DTexture)if(oe){if(xe)n.texStorage3D(e.TEXTURE_3D,Ee,C,Z.width,Z.height,Z.depth);if(ve)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,de,Oe,Z.data)}else n.texImage3D(e.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,de,Oe,Z.data);else if(S.isFramebufferTexture){if(xe)if(oe)n.texStorage2D(e.TEXTURE_2D,Ee,C,Z.width,Z.height);else{let ue=Z.width,je=Z.height;for(let Le=0;Le<Ee;Le++)n.texImage2D(e.TEXTURE_2D,Le,C,ue,je,0,de,Oe,null),ue>>=1,je>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ue=e.canvas;if(ue.getAttribute("content")!=="drawable")ue.setAttribute("content","drawable");if(!Z.hasAttribute("drawable"))Z.setAttribute("drawable","");if(Z.parentNode!==ue){ue.appendChild(Z),h.add(S),ue.onpaint=(nt)=>{let Pt=nt.changedElements;for(let yn of h)if(Pt.includes(yn.image))yn.needsUpdate=!0},ue.requestPaint();return}let je;try{je=ue.getElementImageDefaultSize(Z)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ue.requestPaint();return}let Le=Math.ceil(je.width),_e=Math.ceil(je.height);if(Le===0||_e===0)return;if(xe||A.__width!==Le||A.__height!==_e)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Le,_e,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=Le,A.__height=_e;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,Z,{width:Le,height:_e}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(oe&&xe){let ue=Ut(ne[0]);n.texStorage2D(e.TEXTURE_2D,Ee,C,ue.width,ue.height)}for(let ue=0,je=ne.length;ue<je;ue++)if(Y=ne[ue],oe){if(ve)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,de,Oe,Y)}else n.texImage2D(e.TEXTURE_2D,ue,C,de,Oe,Y);S.generateMipmaps=!1}else if(oe){if(xe){let ue=Ut(Z);n.texStorage2D(e.TEXTURE_2D,Ee,C,ue.width,ue.height)}if(ve)n.texSubImage2D(e.TEXTURE_2D,0,0,0,de,Oe,Z)}else n.texImage2D(e.TEXTURE_2D,0,C,de,Oe,Z);if(M(S)&&S.mipmapsAutoUpdate===!0)_(se);if(pe.__version=ce.version,S.onUpdate)S.onUpdate(S)}A.__version=S.version}function Te(A,S,O){if(S.image.length!==6)return;let se=te(A,S),ee=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+O);let ce=i.get(ee);if(ee.version!==ce.__version||se===!0){n.activeTexture(e.TEXTURE0+O);let pe=ot.getPrimaries(ot.workingColorSpace),V=S.colorSpace===ji?null:ot.getPrimaries(S.colorSpace),Z=S.colorSpace===ji||pe===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let de=S.isCompressedTexture||S.image[0].isCompressedTexture,Oe=S.image[0]&&S.image[0].isDataTexture,C=[];for(let _e=0;_e<6;_e++){if(!de&&!Oe)C[_e]=b(S.image[_e],!0,s.maxCubemapSize);else C[_e]=Oe?S.image[_e].image:S.image[_e];C[_e]=qe(S,C[_e])}let Y=C[0],ne=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),xe=E(S.internalFormat,ne,oe,S.normalized,S.colorSpace),ve=S.isVideoTexture!==!0,Ee=ce.__version===void 0||se===!0,ue=ee.dataReady,je=v(S,Y);lt(e.TEXTURE_CUBE_MAP,S);let Le;if(S.isDepthTexture){if(xe=g(S.format===ri,S.type),Ee)if(ve)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,xe,Y.width,Y.height);else for(let _e=0;_e<6;_e++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,Y.width,Y.height,0,ne,oe,null)}else if(de){if(ve&&Ee)n.texStorage2D(e.TEXTURE_CUBE_MAP,je,xe,Y.width,Y.height);for(let _e=0;_e<6;_e++){Le=C[_e].mipmaps;for(let nt=0;nt<Le.length;nt++){let Pt=Le[nt];if(S.format!==Dn)if(ne!==null)if(ve){if(ue)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,0,0,Pt.width,Pt.height,ne,Pt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,xe,Pt.width,Pt.height,0,Pt.data);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(ve){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,0,0,Pt.width,Pt.height,ne,oe,Pt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,xe,Pt.width,Pt.height,0,ne,oe,Pt.data)}}}else{if(Le=S.mipmaps,ve&&Ee){if(Le.length>0)je++;let _e=Ut(C[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,je,xe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Oe){if(ve){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,C[_e].width,C[_e].height,ne,oe,C[_e].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,C[_e].width,C[_e].height,0,ne,oe,C[_e].data);for(let nt=0;nt<Le.length;nt++){let yn=Le[nt].image[_e].image;if(ve){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,0,0,yn.width,yn.height,ne,oe,yn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,xe,yn.width,yn.height,0,ne,oe,yn.data)}}else{if(ve){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ne,oe,C[_e])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,ne,oe,C[_e]);for(let nt=0;nt<Le.length;nt++){let Pt=Le[nt];if(ve){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,0,0,ne,oe,Pt.image[_e])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,xe,ne,oe,Pt.image[_e])}}}if(M(S)&&S.mipmapsAutoUpdate===!0)_(e.TEXTURE_CUBE_MAP);if(ce.__version=ee.version,S.onUpdate)S.onUpdate(S)}A.__version=S.version}function Fe(A,S,O,se,ee,ce){let pe=r.convert(O.format,O.colorSpace),V=r.convert(O.type),Z=E(O.internalFormat,pe,V,O.normalized,O.colorSpace),de=i.get(S),Oe=i.get(O);if(Oe.__renderTarget=S,!de.__hasExternalTextures){let C=Math.max(1,S.width>>ce),Y=Math.max(1,S.height>>ce);if(ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY)n.texImage3D(ee,ce,Z,C,Y,S.depth,0,pe,V,null);else n.texImage2D(ee,ce,Z,C,Y,0,pe,V,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),mt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,ee,Oe.__webglTexture,0,fe(S));else if(ee===e.TEXTURE_2D||ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,se,ee,Oe.__webglTexture,ce);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ne(A,S,O){if(e.bindRenderbuffer(e.RENDERBUFFER,A),S.depthBuffer){let se=S.depthTexture,ee=se&&se.isDepthTexture?se.type:null,ce=g(S.stencilBuffer,ee),pe=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(mt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(S),ce,S.width,S.height);else if(O)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(S),ce,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,ce,S.width,S.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,A)}else{let se=S.textures;for(let ee=0;ee<se.length;ee++){let ce=se[ee],pe=r.convert(ce.format,ce.colorSpace),V=r.convert(ce.type),Z=E(ce.internalFormat,pe,V,ce.normalized,ce.colorSpace);if(mt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(S),Z,S.width,S.height);else if(O)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(S),Z,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,Z,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function st(A,S,O){let se=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(S.depthTexture);ee.__renderTarget=S;let ce=se?S.depthTexture.image[0]:S.depthTexture.image;if(!ee.__webglTexture||ce.width!==S.width||ce.height!==S.height)ce.width=S.width,ce.height=S.height,S.depthTexture.needsUpdate=!0;if(se)Se(S.depthTexture,0);else Re(S.depthTexture,0);let pe=ee.__webglTexture,V=fe(S),Z=se?e.TEXTURE_CUBE_MAP_POSITIVE_X+O:e.TEXTURE_2D,de=S.depthTexture.format===ri?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ji)if(mt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,Z,pe,0,V);else e.framebufferTexture2D(e.FRAMEBUFFER,de,Z,pe,0);else if(S.depthTexture.format===ri)if(mt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,Z,pe,0,V);else e.framebufferTexture2D(e.FRAMEBUFFER,de,Z,pe,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(A){let S=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(se){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=se}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(O)for(let se=0;se<6;se++)st(S.__webglFramebuffer[se],A,se);else if(A.texture.mipmaps.length>0)st(S.__webglFramebuffer[0],A,0);else st(S.__webglFramebuffer,A,0);else if(O){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=e.createRenderbuffer(),Ne(S.__webglDepthbuffer[se],A,!1);else{let ee=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[se];e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,ce)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),Ne(S.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,ce)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ft(A,S,O){let se=i.get(A);if(S!==void 0)Fe(se.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(O!==void 0)tt(A)}function N(A){let S=A.texture,O=i.get(A),se=i.get(S);A.addEventListener("dispose",k),R(A);let ee=A.textures,ce=A.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(!pe){if(se.__webglTexture===void 0)se.__webglTexture=e.createTexture();se.__version=S.version,a.memory.textures++}if(ce){O.__webglFramebuffer=[];for(let V=0;V<6;V++)if(S.mipmaps.length>0){O.__webglFramebuffer[V]=[];for(let Z=0;Z<S.mipmaps.length;Z++)O.__webglFramebuffer[V][Z]=e.createFramebuffer()}else O.__webglFramebuffer[V]=e.createFramebuffer()}else{if(S.mipmaps.length>0){O.__webglFramebuffer=[];for(let V=0;V<S.mipmaps.length;V++)O.__webglFramebuffer[V]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(pe)for(let V=0,Z=ee.length;V<Z;V++){let de=i.get(ee[V]);if(de.__webglTexture===void 0)de.__webglTexture=e.createTexture(),a.memory.textures++}if(A.samples>0&&mt(A)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let V=0;V<ee.length;V++){let Z=ee[V];O.__webglColorRenderbuffer[V]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[V]);let de=r.convert(Z.format,Z.colorSpace),Oe=r.convert(Z.type),C=E(Z.internalFormat,de,Oe,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),Y=fe(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,C,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+V,e.RENDERBUFFER,O.__webglColorRenderbuffer[V])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)O.__webglDepthRenderbuffer=e.createRenderbuffer(),Ne(O.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ce){n.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),lt(e.TEXTURE_CUBE_MAP,S);for(let V=0;V<6;V++)if(S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)Fe(O.__webglFramebuffer[V][Z],A,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,Z);else Fe(O.__webglFramebuffer[V],A,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);if(M(S))_(e.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}else if(pe){for(let V=0,Z=ee.length;V<Z;V++){let de=ee[V],Oe=i.get(de),C=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)C=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(C,Oe.__webglTexture),lt(C,de),Fe(O.__webglFramebuffer,A,de,e.COLOR_ATTACHMENT0+V,C,0),M(de))_(C)}n.unbindTexture()}else{let V=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)V=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(V,se.__webglTexture),lt(V,S),S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)Fe(O.__webglFramebuffer[Z],A,S,e.COLOR_ATTACHMENT0,V,Z);else Fe(O.__webglFramebuffer,A,S,e.COLOR_ATTACHMENT0,V,0);if(M(S))_(V);else if(S.mipmaps.length>0)e.texParameteri(V,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)tt(A)}function Dt(A){let S=A.textures;for(let O=0,se=S.length;O<se;O++){let ee=S[O];if(M(ee)&&ee.mipmapsAutoUpdate===!0){let ce=T(A),pe=i.get(ee).__webglTexture;n.bindTexture(ce,pe),_(ce),n.unbindTexture()}}}let Je=[];function Ct(A){if(A.samples>0){if(mt(A)===!1){let{textures:S,width:O,height:se}=A,ee=e.COLOR_BUFFER_BIT,ce=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=i.get(A),V=S.length>1;if(V)for(let de=0;de<S.length;de++)n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<S.length;de++){if(A.resolveDepthBuffer){if(A.depthBuffer)ee|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)ee|=e.STENCIL_BUFFER_BIT}if(V){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let Oe=i.get(S[de]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Oe,0)}if(e.blitFramebuffer(0,0,O,se,0,0,O,se,ee,e.NEAREST),l===!0){if(Je.length=0,Je.push(e.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)Je.push(ce);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Je)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),V)for(let de=0;de<S.length;de++){n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let Oe=i.get(S[de]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,Oe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function fe(A){return Math.min(s.maxSamples,A.samples)}function mt(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function He(A){let S=a.render.frame;if(u.get(A)!==S)u.set(A,S),A.update()}function qe(A,S){let{colorSpace:O,format:se,type:ee}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return S;if(O!==sc&&O!==ji)if(ot.getTransfer(O)===_t){if(se!==Dn||ee!==Nn)Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else ze("WebGLTextures: Unsupported texture color space:",O);return S}function Ut(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=Q,this.resetTextureUnits=J,this.getTextureUnits=Ae,this.setTextureUnits=Me,this.setTexture2D=Re,this.setTexture2DArray=Ue,this.setTexture3D=De,this.setTextureCube=Se,this.rebindTextures=ft,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=mt,this.dispose=X}function Ty(e,t){function n(i,s=ji){let r,a=ot.getTransfer(s);if(i===Nn)return e.UNSIGNED_BYTE;if(i===Ml)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Sl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===dd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===fd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===hd)return e.BYTE;if(i===ud)return e.SHORT;if(i===fr)return e.UNSIGNED_SHORT;if(i===bl)return e.INT;if(i===Si)return e.UNSIGNED_INT;if(i===qn)return e.FLOAT;if(i===Sn)return e.HALF_FLOAT;if(i===pd)return e.ALPHA;if(i===md)return e.RGB;if(i===Dn)return e.RGBA;if(i===Ji)return e.DEPTH_COMPONENT;if(i===ri)return e.DEPTH_STENCIL;if(i===pr)return e.RED;if(i===wl)return e.RED_INTEGER;if(i===Ki)return e.RG;if(i===Tl)return e.RG_INTEGER;if(i===El)return e.RGBA_INTEGER;if(i===Pa||i===La||i===Na||i===Da)if(a===_t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Rl||i===Cl||i===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Ll||i===Nl||i===Dl||i===Ul||i===Ua||i===Fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pl||i===Ll)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dl)return r.COMPRESSED_R11_EAC;if(i===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ua)return r.COMPRESSED_RG11_EAC;if(i===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ol||i===Bl||i===kl||i===zl||i===Hl||i===Gl||i===Wl||i===Vl||i===Xl||i===ql||i===$l||i===Yl||i===Zl||i===Jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ol)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$l)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kl||i===jl||i===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Kl)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ec||i===tc||i===Fa||i===nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Zi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Mf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wa(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:Ey,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new an(new Qi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sf extends ai{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,h=null,d=null,f=null,x=typeof XRWebGLBinding<"u",y=new Mf,p={},m=t.getContextAttributes(),b=null,M=null,_=[],T=[],E=new ae,g=null,v=null,R=new sn;R.viewport=new bt;let I=new sn;I.viewport=new bt;let P=[R,I],k=new kc,F=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let re=_[Q];if(re===void 0)re=new xr,_[Q]=re;return re.getTargetRaySpace()},this.getControllerGrip=function(Q){let re=_[Q];if(re===void 0)re=new xr,_[Q]=re;return re.getGripSpace()},this.getHand=function(Q){let re=_[Q];if(re===void 0)re=new xr,_[Q]=re;return re.getHandSpace()};function X(Q){let re=T.indexOf(Q.inputSource);if(re===-1)return;let Re=_[re];if(Re!==void 0)Re.update(Q.inputSource,Q.frame,l||r),Re.dispatchEvent({type:Q.type,data:Q.inputSource})}function K(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",B);for(let Q=0;Q<_.length;Q++){let re=T[Q];if(re===null)continue;T[Q]=null,_[Q].disconnect(re)}F=null,U=null,y.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(b),d=null,h=null,u=null,i=null,M=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(E.width,E.height,!1),v!==null){let Q=v.camera;Q.fov=v.fov,Q.zoom=v.zoom,Q.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(s=Q,n.isPresenting===!0)Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(a=Q,n.isPresenting===!0)Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){if(u===null&&x)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",K),i.addEventListener("inputsourceschange",B),m.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(E),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new wn(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Re=null,Ue=null,De=null;if(m.depth)De=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=m.stencil?ri:Ji,Ue=m.stencil?Zi:Si;let Se={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(Se),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new wn(h.textureWidth,h.textureHeight,{format:Dn,type:Nn,depthTexture:new Ti(h.textureWidth,h.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Me.setContext(i),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function B(Q){for(let re=0;re<Q.removed.length;re++){let Re=Q.removed[re],Ue=T.indexOf(Re);if(Ue>=0)T[Ue]=null,_[Ue].disconnect(Re)}for(let re=0;re<Q.added.length;re++){let Re=Q.added[re],Ue=T.indexOf(Re);if(Ue===-1){for(let Se=0;Se<_.length;Se++)if(Se>=T.length){T.push(Re),Ue=Se;break}else if(T[Se]===null){T[Se]=Re,Ue=Se;break}if(Ue===-1)break}let De=_[Ue];if(De)De.connect(Re)}}function j(Q,re){if(re===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(re.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let{near:re,far:Re}=Q;if(y.texture!==null){if(y.depthNear>0)re=y.depthNear;if(y.depthFar>0)Re=y.depthFar}if(k.near=I.near=R.near=re,k.far=I.far=R.far=Re,F!==k.near||U!==k.far)i.updateRenderState({depthNear:k.near,depthFar:k.far}),F=k.near,U=k.far;k.layers.mask=Q.layers.mask|6,R.layers.mask=k.layers.mask&-5,I.layers.mask=k.layers.mask&-3;let Ue=Q.parent,De=k.cameras;j(k,Ue);for(let Se=0;Se<De.length;Se++)j(De[Se],Ue);if(k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),v===null&&Q.isPerspectiveCamera)v={camera:Q,fov:Q.fov,zoom:Q.zoom};q(Q,k,Ue)};function q(Q,re,Re){if(Re===null)Q.matrix.copy(re.matrixWorld);else Q.matrix.copy(Re.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(re.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(re.projectionMatrix),Q.projectionMatrixInverse.copy(re.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=Ea*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(h===null&&d===null)return;return o},this.setFoveation=function(Q){if(o=Q,h!==null)h.fixedFoveation=Q;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=Q},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(k)},this.getCameraTexture=function(Q){return p[Q]};let J=null;function Ae(Q,re){if(c=re.getViewerPose(l||r),f=re,c!==null){let Re=c.views;if(d!==null)e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M);let Ue=!1;if(Re.length!==k.cameras.length)k.cameras.length=0,Ue=!0;for(let Qe=0;Qe<Re.length;Qe++){let ke=Re[Qe],lt=null;if(d!==null)lt=d.getViewport(ke);else{let le=u.getViewSubImage(h,ke);if(lt=le.viewport,Qe===0)e.setRenderTargetTextures(M,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(M)}let te=P[Qe];if(te===void 0)te=new sn,te.layers.enable(Qe),te.viewport=new bt,P[Qe]=te;if(te.matrix.fromArray(ke.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ke.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(lt.x,lt.y,lt.width,lt.height),Qe===0)k.matrix.copy(te.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(Ue===!0)k.cameras.push(te)}let De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Qe=u.getDepthInformation(Re[0]);if(Qe&&Qe.isValid&&Qe.texture)y.init(Qe,i.renderState)}if(De&&De.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Qe=0;Qe<Re.length;Qe++){let ke=Re[Qe].camera;if(ke){let lt=p[ke];if(!lt)lt=new Wa,p[ke]=lt;let te=u.getCameraImage(ke);lt.sourceTexture=te}}}}for(let Re=0;Re<_.length;Re++){let Ue=T[Re],De=_[Re];if(Ue!==null&&De!==void 0)De.update(Ue,re,l||r)}if(J)J(Q,re);if(re.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:re});f=null}let Me=new af;Me.setAnimationLoop(Ae),this.setAnimationLoop=function(Q){J=Q},this.dispose=function(){}}}var Ry=new ht,wf=new Ye;wf.set(-1,0,0,0,1,0,0,0,1);function Cy(e,t){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,Tc(e)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,b,M,_){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),h(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),u(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),d(p,m),m.isMeshPhysicalMaterial)f(p,m,_)}else if(m.isMeshMatcapMaterial)r(p,m),x(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),y(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(a(p,m),m.isLineDashedMaterial)o(p,m)}else if(m.isPointsMaterial)l(p,m,b,M);else if(m.isSpriteMaterial)c(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ln)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ln)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let b=t.get(m),{envMap:M,envMapRotation:_}=b;if(M){if(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(wf);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function a(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,M){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=M*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function c(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function h(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function d(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function f(p,m,b){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function x(p,m){if(m.matcap)p.matcap.value=m.matcap}function y(p,m){let b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iy(e,t,n,i){let s={},r={};function a(b,M){let _=M.program;i.uniformBlockBinding(b,_,s[b.id])}function o(b,M){let _=s[b.id];if(_===void 0)x(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",p);let T=M.program;i.updateUBOMapping(b,T);let E=t.render.frame;if(r[b.id]!==E)c(b),r[b.id]=E}function l(b){let M=e.createBuffer(),{__size:_,usage:T}=b;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,_,T),e.bindBuffer(e.UNIFORM_BUFFER,null),M}function c(b){let M=s[b.id],{uniforms:_,__cache:T}=b;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let E=0,g=_.length;E<g;E++){let v=_[E];if(Array.isArray(v))for(let R=0,I=v.length;R<I;R++)u(v[R],E,R,T);else u(v,E,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(b,M,_,T){if(d(b,M,_,T)===!0){let{__offset:E,value:g}=b;if(Array.isArray(g)){let v=0;for(let R=0;R<g.length;R++){let I=g[R],P=y(I,!0);h(I,b.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,b.__data)}}function h(b,M,_){if(typeof b==="number"||typeof b==="boolean")M[_]=b;else if(b.isMatrix3)M[_]=b.elements[0],M[_+1]=b.elements[1],M[_+2]=b.elements[2],M[_+3]=0,M[_+4]=b.elements[3],M[_+5]=b.elements[4],M[_+6]=b.elements[5],M[_+7]=0,M[_+8]=b.elements[6],M[_+9]=b.elements[7],M[_+10]=b.elements[8],M[_+11]=0;else if(ArrayBuffer.isView(b))M.set(b.subarray(0,M.length-_),_);else b.toArray(M,_)}function d(b,M,_,T){let E=b.value,g=M+"_"+_;if(Array.isArray(E)){if(T[g]===void 0)T[g]=[];let v=T[g],R=!1;for(let I=0;I<E.length;I++)if(f(E[I],v,I)===!0)R=!0;return R}return f(E,T,g)}function f(b,M,_){if(M[_]===void 0){if(typeof b==="number"||typeof b==="boolean")M[_]=b;else if(ArrayBuffer.isView(b))M[_]=b.slice();else M[_]=b.clone();return!0}else{let T=M[_];if(typeof b==="number"||typeof b==="boolean"){if(T!==b)return M[_]=b,!0}else if(ArrayBuffer.isView(b))return!0;else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function x(b){let M=b.uniforms,_=0,T=16;for(let g=0,v=M.length;g<v;g++){let R=Array.isArray(M[g])?M[g]:[M[g]];for(let I=0,P=R.length;I<P;I++){let k=R[I],F=Array.isArray(k.value)?k.value:[k.value],U=Array.isArray(M[g])||Array.isArray(k.value),X=_;for(let B=0,j=F.length;B<j;B++){let q=F[B],J=y(q,U),Ae=_%T,Me=Ae%J.boundary,Q=Ae+Me;if(_+=Me,Q!==0&&T-Q<J.storage)_+=T-Q;if(B===0)X=_;_+=J.storage}let K=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new K((_-X)/Float32Array.BYTES_PER_ELEMENT),k.__offset=X}}let E=_%T;if(E>0)_+=T-E;return b.__size=_,b.__cache={},this}function y(b,M){let _={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")_.boundary=4,_.storage=4;else if(b.isVector2)_.boundary=8,_.storage=8;else if(b.isVector3||b.isColor)_.boundary=16,_.storage=12;else if(b.isVector4)_.boundary=16,_.storage=16;else if(b.isMatrix3)_.boundary=16,_.storage=48;else if(b.isMatrix4)_.boundary=16,_.storage=64;else if(b.isTexture)Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(b))_.boundary=16,_.storage=b.byteLength;else Ge("WebGLRenderer: Unsupported uniform value type.",b);if(M===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function p(b){let M=b.target;M.removeEventListener("dispose",p),e.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)e.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Ly(){if($n===null)$n=new ci(Py,16,16,Ki,Sn),$n.name="DFG_LUT",$n.minFilter=qt,$n.magFilter=qt,$n.wrapS=Ca,$n.wrapT=Ca,$n.generateMipmaps=!1,$n.needsUpdate=!0;return $n}class $c{constructor(e={}){let{canvas:t=Md(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Nn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let x=d,y=new Set([El,Tl,wl]),p=new Set([Nn,Si,fr,Zi,Ml,Sl]),m=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,T=null,E=[],g=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,P=null,k=null,F=null,U=null;this._outputColorSpace=Os;let X=0,K=0,B=null,j=-1,q=null,J=new bt,Ae=new bt,Me=null,Q=new We(0),re=0,{width:Re,height:Ue}=t,De=1,Se=null,ct=null,Qe=new bt(0,0,Re,Ue),ke=new bt(0,0,Re,Ue),lt=!1,te=new Wi,le=new za,he=!1,we=!1,Te=new ht,Fe=new D,Ne=new bt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ft(){return B===null?De:1}let N=n;function Dt(w,L){return t.getContext(w,L)}let Je,Ct,fe,mt,He,qe,Ut,A,S,O,se,ee,ce,pe,V,Z,de,Oe,C,Y,ne,oe,xe;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Ru}`);if(t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Le,!1),N===null){if(N=Dt("webgl2",w),N===null)if(Dt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(w){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ze("WebGLRenderer: "+w.message),w}function ve(){if(Je=new Wx(N),Je.init(),ne=new Ty(N,Je),Ct=new Lx(N,Je,e,ne),fe=new Sy(N,Je),Ct.reversedDepthBuffer&&h)fe.buffers.depth.setReversed(!0);k=N.createFramebuffer(),F=N.createFramebuffer(),U=N.createFramebuffer(),mt=new qx(N),He=new cy,qe=new wy(N,Je,fe,He,Ct,ne,mt),Ut=new Gx(R),A=new Xm(N),oe=new Ix(N,A),S=new Vx(N,A,mt,oe),O=new Yx(N,S,A,oe,mt),Oe=new $x(N,Ct,qe),V=new Nx(He),se=new ly(R,Ut,Je,Ct,oe,V),ee=new Cy(R,He),ce=new uy,pe=new xy(Je),de=new Cx(R,Ut,fe,O,f,o),Z=new My(R,O,Ct),xe=new Iy(N,mt,Ct,fe),C=new Px(N,Je,mt),Y=new Xx(N,Je,mt),mt.programs=se.programs,R.capabilities=Ct,R.extensions=Je,R.properties=He,R.renderLists=ce,R.shadowMap=Z,R.state=fe,R.info=mt}if(x!==Nn)v=new Jx(x,t.width,t.height,a,i,s);let Ee=new Sf(R,N);this.xr=Ee,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Je.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=Je.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(w){if(w===void 0||w===De)return;De=w,this.setSize(Re,Ue,!1)},this.getSize=function(w){return w.set(Re,Ue)},this.setSize=function(w,L,W=!0){if(Ee.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Re=w,Ue=L,t.width=Math.floor(w*De),t.height=Math.floor(L*De),W===!0)t.style.width=w+"px",t.style.height=L+"px";if(v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,w,L)},this.getDrawingBufferSize=function(w){return w.set(Re*De,Ue*De).floor()},this.setDrawingBufferSize=function(w,L,W){if(Re=w,Ue=L,De=W,t.width=Math.floor(w*W),t.height=Math.floor(L*W),v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,w,L)},this.setEffects=function(w){if(x===Nn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let L=0;L<w.length;L++)if(w[L].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(J)},this.getViewport=function(w){return w.copy(Qe)},this.setViewport=function(w,L,W,z){if(w.isVector4)Qe.set(w.x,w.y,w.z,w.w);else Qe.set(w,L,W,z);fe.viewport(J.copy(Qe).multiplyScalar(ft()).round())},this.getScissor=function(w){return w.copy(ke)},this.setScissor=function(w,L,W,z){if(w.isVector4)ke.set(w.x,w.y,w.z,w.w);else ke.set(w,L,W,z);fe.scissor(Ae.copy(ke).multiplyScalar(ft()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(w){fe.setScissorTest(lt=w)},this.setOpaqueSort=function(w){Se=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(w=!0,L=!0,W=!0){let z=0;if(w){let H=!1;if(B!==null){let me=B.texture.format;H=y.has(me)}if(H){let me=B.texture.type,Ce=p.has(me),ge=de.getClearColor(),be=de.getClearAlpha(),{r:Be,g:Ve,b:at}=ge;if(Ce)m[0]=Be,m[1]=Ve,m[2]=at,m[3]=be,N.clearBufferuiv(N.COLOR,0,m);else b[0]=Be,b[1]=Ve,b[2]=at,b[3]=be,N.clearBufferiv(N.COLOR,0,b)}else z|=N.COLOR_BUFFER_BIT}if(L)z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(W)z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(z!==0)N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),v!==null)v.dispose();de.dispose(),ce.dispose(),pe.dispose(),qe.dispose(),He.dispose(),Ut.dispose(),O.dispose(),S.dispose(),oe.dispose(),xe.dispose(),se.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Th),Ee.removeEventListener("sessionend",Eh),Pi.stop()};function ue(w){w.preventDefault(),dc("WebGLRenderer: Context Lost."),I=!0}function je(){dc("WebGLRenderer: Context Restored."),I=!1;let w=mt.autoReset,L=Z.enabled,W=Z.autoUpdate,z=Z.needsUpdate,H=Z.type;ve(),mt.autoReset=w,Z.enabled=L,Z.autoUpdate=W,Z.needsUpdate=z,Z.type=H}function Le(w){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function _e(w){let L=w.target;L.removeEventListener("dispose",_e),nt(L)}function nt(w){Pt(w),He.remove(w)}function Pt(w){let L=He.get(w).programs;if(L!==void 0){if(L.forEach(function(W){se.releaseProgram(W)}),w.isShaderMaterial||w.isNodeMaterial)se.releaseShaderCache(w)}}this.renderBufferDirect=function(w,L,W,z,H,me){if(L===null)L=st;let Ce=H.isMesh&&H.matrixWorld.determinantAffine()<0,ge=wp(w,L,W,z,H);fe.setMaterial(z,Ce);let be=W.index,Be=1;if(z.wireframe===!0){if(be=S.getWireframeAttribute(W),be===void 0)return;Be=2}let Ve=W.drawRange,at=W.attributes.position,Pe=Ve.start*Be,rt=(Ve.start+Ve.count)*Be;if(me!==null)Pe=Math.max(Pe,me.start*Be),rt=Math.min(rt,(me.start+me.count)*Be);if(be!==null)Pe=Math.max(Pe,0),rt=Math.min(rt,be.count);else if(at!==void 0&&at!==null)Pe=Math.max(Pe,0),rt=Math.min(rt,at.count);let Et=rt-Pe;if(Et<0||Et===1/0)return;oe.setup(H,z,ge,W,be);let yt,xt=C;if(be!==null)yt=A.get(be),xt=Y,xt.setIndex(yt);if(H.isMesh)if(z.wireframe===!0)fe.setLineWidth(z.wireframeLinewidth*ft()),xt.setMode(N.LINES);else xt.setMode(N.TRIANGLES);else if(H.isLine){let Zt=z.linewidth;if(Zt===void 0)Zt=1;if(fe.setLineWidth(Zt*ft()),H.isLineSegments)xt.setMode(N.LINES);else if(H.isLineLoop)xt.setMode(N.LINE_LOOP);else xt.setMode(N.LINE_STRIP)}else if(H.isPoints)xt.setMode(N.POINTS);else if(H.isSprite)xt.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(!Je.get("WEBGL_multi_draw")){let{_multiDrawStarts:Zt,_multiDrawCounts:Ie,_multiDrawCount:nn}=H,pt=be?A.get(be).bytesPerElement:1,Li=He.get(z).currentProgram.getUniforms();for(let Jt=0;Jt<nn;Jt++)Li.setValue(N,"_gl_DrawID",Jt),xt.render(Zt[Jt]/pt,Ie[Jt])}else xt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)xt.renderInstances(Pe,Et,H.count);else if(W.isInstancedBufferGeometry){let Zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ie=Math.min(W.instanceCount,Zt);xt.renderInstances(Pe,Et,Ie)}else xt.render(Pe,Et)};function yn(w,L,W,z){if(P!==null&&w.isNodeMaterial)P.setObject(z,w);if(he===!0)V.setState(w,W,!1);if(w.transparent===!0&&w.side===cn&&w.forceSinglePass===!1)w.side=ln,w.needsUpdate=!0,$s(w,L,z),w.side=Us,w.needsUpdate=!0,$s(w,L,z),w.side=cn;else $s(w,L,z)}this.compile=function(w,L,W=null){if(W===null)W=w;if(P!==null)P.renderStart(w,L,W);if(T=pe.get(W),T.init(L),g.push(T),W.traverseVisible(function(H){if(H.isLight&&H.layers.test(L.layers)){if(T.pushLight(H),H.castShadow)T.pushShadow(H)}}),w!==W)w.traverseVisible(function(H){if(H.isLight&&H.layers.test(L.layers)){if(T.pushLight(H),H.castShadow)T.pushShadow(H)}});if(T.setupLights(),P!==null)P.updateLights(T.state.lightsArray);if(we=this.localClippingEnabled,he=V.init(this.clippingPlanes,we),he===!0)V.setGlobalState(this.clippingPlanes,L);if(P!==null)Z.render(T.state.shadowsArray,W,L);let z=new Set;if(w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let me=H.material;if(me)if(Array.isArray(me))for(let Ce=0;Ce<me.length;Ce++){let ge=me[Ce];yn(ge,W,L,H),z.add(ge)}else yn(me,W,L,H),z.add(me)}),T=g.pop(),P!==null)P.renderEnd();return z},this.compileAsync=function(w,L,W=null){let z=this.compile(w,L,W);return new Promise((H)=>{function me(){if(z.forEach(function(Ce){let be=He.get(Ce).currentProgram;if(be===void 0||be.isReady())z.delete(Ce)}),z.size===0){H(w);return}setTimeout(me,10)}if(Je.get("KHR_parallel_shader_compile")!==null)me();else setTimeout(me,10)})};let Ao=null;function Mp(w){if(Ao)Ao(w)}function Th(){Pi.stop()}function Eh(){Pi.start()}let Pi=new af;if(Pi.setAnimationLoop(Mp),typeof self<"u")Pi.setContext(self);this.setAnimationLoop=function(w){Ao=w,Ee.setAnimationLoop(w),w===null?Pi.stop():Pi.start()},Ee.addEventListener("sessionstart",Th),Ee.addEventListener("sessionend",Eh),this.render=function(w,L){if(L!==void 0&&L.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(P!==null)P.renderStart(w,L);let W=Ee.enabled===!0&&Ee.isPresenting===!0,z=v!==null&&(B===null||W)&&v.begin(R,B);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(Ee.enabled===!0&&Ee.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(Ee.cameraAutoUpdate===!0)Ee.updateCamera(L);L=Ee.getCamera()}if(w.isScene===!0)w.onBeforeRender(R,w,L,B);if(T=pe.get(w,g.length),T.init(L),T.state.textureUnits=qe.getTextureUnits(),g.push(T),Te.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)le.setFromArrayCamera(L);else te.setFromProjectionMatrix(Te,uc,L.reversedDepth);if(we=this.localClippingEnabled,he=V.init(this.clippingPlanes,we),_=ce.get(w,E.length),_.init(),E.push(_),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let Ce=R.xr.getDepthSensingMesh();if(Ce!==null)Ro(Ce,L,-1/0,R.sortObjects)}if(Ro(w,L,0,R.sortObjects),_.finish(),P!==null)P.updateLights(T.state.lightsArray);if(R.sortObjects===!0)_.sort(Se,ct);if(tt=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,tt)de.addToRenderList(_,w);if(this.info.autoReset===!0)this.info.reset();if(he===!0)V.beginShadows();let H=T.state.shadowsArray;if(Z.render(H,w,L),he===!0)V.endShadows();if((z&&v.hasRenderPass())===!1){let Ce=_.opaque,ge=_.transmissive;if(T.setupLights(),L.isArrayCamera){let be=L.cameras;if(ge.length>0)for(let Be=0,Ve=be.length;Be<Ve;Be++){let at=be[Be];Rh(Ce,ge,w,at)}if(tt)de.render(w);for(let Be=0,Ve=be.length;Be<Ve;Be++){let at=be[Be];Ah(_,w,at,at.viewport)}}else{if(ge.length>0)Rh(Ce,ge,w,L);if(tt)de.render(w);Ah(_,w,L)}}if(B!==null&&K===0)qe.updateMultisampleRenderTarget(B),qe.updateRenderTargetMipmap(B);if(z)v.end(R);if(w.isScene===!0)w.onAfterRender(R,w,L);if(oe.resetDefaultState(),j=-1,q=null,g.pop(),g.length>0){if(T=g[g.length-1],qe.setTextureUnits(T.state.textureUnits),he===!0)V.setGlobalState(R.clippingPlanes,T.state.camera)}else T=null;if(E.pop(),E.length>0)_=E[E.length-1];else _=null;if(P!==null)P.renderEnd()};function Ro(w,L,W,z){if(w.visible===!1)return;if(w.layers.test(L.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(L)}else if(w.isLight){if(T.pushLight(w),w.castShadow)T.pushShadow(w)}else if(w.isSprite){let Ce=L.isArrayCamera?le:te;if(!w.frustumCulled||w.intersectsFrustum(Ce)){if(z)Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Te);let ge=O.update(w),be=w.material;if(be.visible)_.push(w,ge,be,W,Ne.z,null,L)}}else if(w.isMesh||w.isLine||w.isPoints){let Ce=L.isArrayCamera?le:te;if(!w.frustumCulled||w.intersectsFrustum(Ce)){let ge=O.update(w),be=w.material;if(z){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();Ne.copy(w.boundingSphere.center)}else{if(ge.boundingSphere===null)ge.computeBoundingSphere();Ne.copy(ge.boundingSphere.center)}Ne.applyMatrix4(w.matrixWorld).applyMatrix4(Te)}if(Array.isArray(be)){let Be=ge.groups;for(let Ve=0,at=Be.length;Ve<at;Ve++){let Pe=Be[Ve],rt=be[Pe.materialIndex];if(rt&&rt.visible)_.push(w,ge,rt,W,Ne.z,Pe,L)}}else if(be.visible)_.push(w,ge,be,W,Ne.z,null,L)}}}let me=w.children;for(let Ce=0,ge=me.length;Ce<ge;Ce++)Ro(me[Ce],L,W,z)}function Ah(w,L,W,z){let{opaque:H,transmissive:me,transparent:Ce}=w;if(T.setupLightsView(W),he===!0)V.setGlobalState(R.clippingPlanes,W);if(z)fe.viewport(J.copy(z));if(H.length>0)qr(H,L,W);if(me.length>0)qr(me,L,W);if(Ce.length>0)qr(Ce,L,W);fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Rh(w,L,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Pe=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new wn(1,1,{generateMipmaps:!0,type:Pe?Sn:Nn,minFilter:Mi,samples:Math.max(4,Ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let me=T.state.transmissionRenderTarget[z.id],Ce=z.viewport||J;me.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);let ge=R.getRenderTarget(),be=R.getActiveCubeFace(),Be=R.getActiveMipmapLevel();if(R.setRenderTarget(me),R.getClearColor(Q),re=R.getClearAlpha(),re<1)R.setClearColor(16777215,0.5);if(R.clear(),tt)de.render(W);let Ve=R.toneMapping;R.toneMapping=Xn;let at=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(T.setupLightsView(z),he===!0)V.setGlobalState(R.clippingPlanes,z);if(qr(w,W,z),qe.updateMultisampleRenderTarget(me),qe.updateRenderTargetMipmap(me),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let rt=0,Et=L.length;rt<Et;rt++){let yt=L[rt],{object:xt,geometry:Zt,material:Ie,group:nn}=yt;if(Ie.side===cn&&xt.layers.test(z.layers)){let pt=Ie.side;Ie.side=ln,Ie.needsUpdate=!0,Ch(xt,W,z,Zt,Ie,nn),Ie.side=pt,Ie.needsUpdate=!0,Pe=!0}}if(Pe===!0)qe.updateMultisampleRenderTarget(me),qe.updateRenderTargetMipmap(me)}if(R.setRenderTarget(ge,be,Be),R.setClearColor(Q,re),at!==void 0)z.viewport=at;R.toneMapping=Ve}function qr(w,L,W){let z=L.isScene===!0?L.overrideMaterial:null;for(let H=0,me=w.length;H<me;H++){let Ce=w[H],{object:ge,geometry:be,group:Be}=Ce,Ve=Ce.material;if(Ve.allowOverride===!0&&z!==null)Ve=z;if(ge.layers.test(W.layers))Ch(ge,L,W,be,Ve,Be)}}function Ch(w,L,W,z,H,me){if(P!==null&&H.isNodeMaterial)P.setObject(w,H);if(w.onBeforeRender(R,L,W,z,H,me),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(R,L,W,z,w,me),H.transparent===!0&&H.side===cn&&H.forceSinglePass===!1)H.side=ln,H.needsUpdate=!0,R.renderBufferDirect(W,L,z,H,w,me),H.side=Us,H.needsUpdate=!0,R.renderBufferDirect(W,L,z,H,w,me),H.side=cn;else R.renderBufferDirect(W,L,z,H,w,me);w.onAfterRender(R,L,W,z,H,me)}function Ih(w){let L=0;for(let W of w)if(W.texture!==null)L++;return L}function $s(w,L,W){if(L.isScene!==!0)L=st;let z=He.get(w),H=T.state.lights,me=T.state.shadowsArray,Ce=H.state.version,ge=se.getParameters(w,H.state,me,L,W,T.state.lightProbeGridArray),be=se.getProgramCacheKey(ge),Be=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Ve=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(z.envMap=Ut.get(w.envMap||z.environment,Ve),z.envMapRotation=z.environment!==null&&w.envMap===null?L.environmentRotation:w.envMapRotation,Be===void 0)w.addEventListener("dispose",_e),Be=new Map,z.programs=Be,z.programVariants=new Map;let at=Be.get(be);if(at!==void 0){if(z.currentProgram===at&&z.lightsStateVersion===Ce)return Lh(w,ge),at}else{if(ge.uniforms=se.getUniforms(w),P!==null&&w.isNodeMaterial)P.build(w,W,ge);w.onBeforeCompile(ge,R),at=se.acquireProgram(ge,be),Be.set(be,at),z.uniforms=ge.uniforms}let Pe=z.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Pe.clippingPlanes=V.uniform;if(Lh(w,ge),z.needsLights=Ep(w),z.lightsStateVersion=Ce,z.needsLights)Pe.ambientLightColor.value=H.state.ambient,Pe.sunLights.value=H.state.sun,Pe.sunLightShadows.value=H.state.sunShadow,Pe.directionalLights.value=H.state.directional,Pe.directionalLightShadows.value=H.state.directionalShadow,Pe.spotLights.value=H.state.spot,Pe.spotLightShadows.value=H.state.spotShadow,Pe.rectAreaLights.value=H.state.rectArea,Pe.ltc_1.value=H.state.rectAreaLTC1,Pe.ltc_2.value=H.state.rectAreaLTC2,Pe.pointLights.value=H.state.point,Pe.pointLightShadows.value=H.state.pointShadow,Pe.hemisphereLights.value=H.state.hemi,Pe.sunShadowMatrix.value=H.state.sunShadowMatrix,Pe.sunShadowCascade.value=H.state.sunShadowCascade,Pe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pe.spotLightMatrix.value=H.state.spotLightMatrix,Pe.spotLightMap.value=H.state.spotLightMap,Pe.pointShadowMatrix.value=H.state.pointShadowMatrix;return z.numLightProbeGrids=Ih(T.state.lightProbeGridArray),z.currentProgram=at,z.uniformsList=null,at}function Sp(w,L,W,z,H){let me=He.get(w),Ce=me.currentProgram.id+","+z+","+H,ge=me.programVariants.get(Ce);if(ge===void 0)ge=$s(w,L,W),me.programVariants.set(Ce,ge);else me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=z,me.toneMapping=H;return ge}function Ph(w){if(w.uniformsList===null){let L=w.currentProgram.getUniforms();w.uniformsList=Or.seqWithValue(L.seq,w.uniforms)}return w.uniformsList}function Lh(w,L){let W=He.get(w);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function wp(w,L,W,z,H){if(L.isScene!==!0)L=st;qe.resetTextureUnits();let me=L.fog,Ce=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ge=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ot.workingColorSpace,be=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Be=Ut.get(z.envMap||Ce,be),Ve=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,at=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Pe=!!W.morphAttributes.position,rt=!!W.morphAttributes.normal,Et=!!W.morphAttributes.color,yt=Xn;if(z.toneMapped){if(B===null||B.isXRRenderTarget===!0)yt=R.toneMapping}let xt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Zt=xt!==void 0?xt.length:0,Ie=He.get(z),nn=T.state.lights;if(he===!0){if(we===!0||w!==q){let vt=w===q&&z.id===j;V.setState(z,w,vt)}}let pt=!1,Li=!1;if(z.version===Ie.__version){if(Ie.needsLights&&Ie.lightsStateVersion!==nn.state.version)pt=!0;else if(H.isBatchedMesh&&Ie.batching===!1)pt=!0;else if(!H.isBatchedMesh&&Ie.batching===!0)pt=!0;else if(H.isBatchedMesh&&Ie.batchingColor===!0&&H._colorsTexture===null)pt=!0;else if(H.isBatchedMesh&&Ie.batchingColor===!1&&H._colorsTexture!==null)pt=!0;else if(H.isInstancedMesh&&Ie.instancing===!1)pt=!0;else if(!H.isInstancedMesh&&Ie.instancing===!0)pt=!0;else if(H.isSkinnedMesh&&Ie.skinning===!1)pt=!0;else if(!H.isSkinnedMesh&&Ie.skinning===!0)pt=!0;else if(H.isInstancedMesh&&Ie.instancingColor===!0&&H.instanceColor===null)pt=!0;else if(H.isInstancedMesh&&Ie.instancingColor===!1&&H.instanceColor!==null)pt=!0;else if(H.isInstancedMesh&&Ie.instancingMorph===!0&&H.morphTexture===null)pt=!0;else if(H.isInstancedMesh&&Ie.instancingMorph===!1&&H.morphTexture!==null)pt=!0;else if(Ie.envMap!==Be)pt=!0;else if(z.fog===!0&&Ie.fog!==me)pt=!0;else if(Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==V.numPlanes||Ie.numIntersection!==V.numIntersection))pt=!0;else if(Ie.vertexAlphas!==Ve)pt=!0;else if(Ie.vertexTangents!==at)pt=!0;else if(Ie.morphTargets!==Pe)pt=!0;else if(Ie.morphNormals!==rt)pt=!0;else if(Ie.morphColors!==Et)pt=!0;else if(Ie.morphTargetsCount!==Zt)pt=!0;else if(Ie.numLightProbeGrids!==Ih(T.state.lightProbeGridArray))pt=!0;else if(Ie.outputColorSpace!==ge||Ie.toneMapping!==yt)Li=!0}else pt=!0,Ie.__version=z.version;let Jt=Ie.currentProgram;if(pt===!0||Li===!0){if(Jt=Li===!0?Sp(z,L,H,ge,yt):$s(z,L,H),P&&z.isNodeMaterial)P.onUpdateProgram(z,Jt,Ie)}let $r=!1,fi=!1,Ni=!1,ut=Jt.getUniforms(),Wt=Ie.uniforms;if(fe.useProgram(Jt.program))$r=!0,fi=!0,Ni=!0;if(z.id!==j)j=z.id,fi=!0;if($r||q!==w){if(fe.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();ut.setValue(N,"projectionMatrix",w.projectionMatrix),ut.setValue(N,"viewMatrix",w.matrixWorldInverse);let Ft=ut.map.cameraPosition;if(Ft!==void 0)Ft.setValue(N,Fe.setFromMatrixPosition(w.matrixWorld));if(Ct.logarithmicDepthBuffer)ut.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)ut.setValue(N,"isOrthographic",w.isOrthographicCamera===!0);if(q!==w)q=w,fi=!0,Ni=!0}if(Ie.needsLights){if(nn.state.sunShadowMap.length>0)ut.setValue(N,"sunShadowMap",nn.state.sunShadowMap,qe);if(nn.state.directionalShadowMap.length>0)ut.setValue(N,"directionalShadowMap",nn.state.directionalShadowMap,qe);if(nn.state.spotShadowMap.length>0)ut.setValue(N,"spotShadowMap",nn.state.spotShadowMap,qe);if(nn.state.pointShadowMap.length>0)ut.setValue(N,"pointShadowMap",nn.state.pointShadowMap,qe)}if(H.isSkinnedMesh){ut.setOptional(N,H,"bindMatrix"),ut.setOptional(N,H,"bindMatrixInverse");let vt=H.skeleton;if(vt){if(vt.boneTexture===null)vt.computeBoneTexture();ut.setValue(N,"boneTexture",vt.boneTexture,qe)}}if(H.isBatchedMesh){if(ut.setOptional(N,H,"batchingTexture"),ut.setValue(N,"batchingTexture",H._matricesTexture,qe),ut.setOptional(N,H,"batchingIdTexture"),ut.setValue(N,"batchingIdTexture",H._indirectTexture,qe),ut.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null)ut.setValue(N,"batchingColorTexture",H._colorsTexture,qe)}let An=W.morphAttributes;if(An.position!==void 0||An.normal!==void 0||An.color!==void 0)Oe.update(H,W,Jt);if(fi||Ie.receiveShadow!==H.receiveShadow)Ie.receiveShadow=H.receiveShadow,ut.setValue(N,"receiveShadow",H.receiveShadow);if((z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null)Wt.envMapIntensity.value=L.environmentIntensity;if(Wt.dfgLUT!==void 0)Wt.dfgLUT.value=Ly();if(fi){if(ut.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights)Tp(Wt,Ni);if(me&&z.fog===!0)ee.refreshFogUniforms(Wt,me);if(ee.refreshMaterialUniforms(Wt,z,De,Ue,T.state.transmissionRenderTarget[w.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let vt=M,Ft=0;for(let zn of T.state.lightProbeGridArray){if(zn.texture===null)continue;vt.textures[Ft]=zn.texture,vt.min[Ft]=zn.boundingBox.min,vt.max[Ft]=zn.boundingBox.max,vt.resolution[Ft]=zn.resolution,vt.intensity[Ft]=zn.intensity,Ft++}for(let zn in vt)vt[zn].length=Ft;Wt.probesSH.value=vt.textures,Wt.probesMin.value=vt.min,Wt.probesMax.value=vt.max,Wt.probesResolution.value=vt.resolution,Wt.probesIntensity.value=vt.intensity}Or.upload(N,Ph(Ie),Wt,qe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)Or.upload(N,Ph(Ie),Wt,qe),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)ut.setValue(N,"center",H.center);if(ut.setValue(N,"modelViewMatrix",H.modelViewMatrix),ut.setValue(N,"normalMatrix",H.normalMatrix),ut.setValue(N,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let vt=z.uniformsGroups;for(let Ft=0,zn=vt.length;Ft<zn;Ft++){let Dh=vt[Ft];xe.update(Dh,Jt),xe.bind(Dh,Jt)}}return Jt}function Tp(w,L){w.ambientLightColor.needsUpdate=L,w.sunLights.needsUpdate=L,w.sunLightShadows.needsUpdate=L,w.directionalLights.needsUpdate=L,w.directionalLightShadows.needsUpdate=L,w.pointLights.needsUpdate=L,w.pointLightShadows.needsUpdate=L,w.spotLights.needsUpdate=L,w.spotLightShadows.needsUpdate=L,w.rectAreaLights.needsUpdate=L,w.hemisphereLights.needsUpdate=L}function Ep(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(w,L,W){let z=He.get(w);if(z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;He.get(w.texture).__webglTexture=L,He.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,L){let W=He.get(w);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(w,L=0,W=0){B=w,X=L,K=W;let z=null,H=!1,me=!1;if(w){let ge=He.get(w);if(ge.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(N.FRAMEBUFFER,ge.__webglFramebuffer),J.copy(w.viewport),Ae.copy(w.scissor),Me=w.scissorTest,fe.viewport(J),fe.scissor(Ae),fe.setScissorTest(Me),j=-1;return}else if(ge.__webglFramebuffer===void 0)qe.setupRenderTarget(w);else if(ge.__hasExternalTextures)qe.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ve=w.depthTexture;if(ge.__boundDepthTexture!==Ve){if(Ve!==null&&He.has(Ve)&&(w.width!==Ve.image.width||w.height!==Ve.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(w)}}let be=w.texture;if(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)me=!0;let Be=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(Be[L]))z=Be[L][W];else z=Be[L];H=!0}else if(w.samples>0&&qe.useMultisampledRTT(w)===!1)z=He.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(Be))z=Be[W];else z=Be;J.copy(w.viewport),Ae.copy(w.scissor),Me=w.scissorTest}else J.copy(Qe).multiplyScalar(De).round(),Ae.copy(ke).multiplyScalar(De).round(),Me=lt;if(W!==0)z=k;if(fe.bindFramebuffer(N.FRAMEBUFFER,z))fe.drawBuffers(w,z);if(fe.viewport(J),fe.scissor(Ae),fe.setScissorTest(Me),H){let ge=He.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ge.__webglTexture,W)}else if(me){let ge=L;for(let be=0;be<w.textures.length;be++){let Be=He.get(w.textures[be]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+be,Be.__webglTexture,W,ge)}}else if(w!==null&&W!==0){let ge=He.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ge.__webglTexture,W)}j=-1};function Nh(w){let L=He.get(w);if(L.__readFormat!==w.format||L.__readType!==w.type)L.__readFormat=w.format,L.__readType=w.type,L.__formatReadable=Ct.textureFormatReadable(w.format),L.__typeReadable=Ct.textureTypeReadable(w.type);return L}if(this.readRenderTargetPixels=function(w,L,W,z,H,me,Ce,ge=0){if(!(w&&w.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0)be=be[Ce];if(Array.isArray(be))be=be[0];if(be){let Be=fe.getBoundFramebuffer(N.READ_FRAMEBUFFER);fe.bindFramebuffer(N.READ_FRAMEBUFFER,be);try{let Ve=w.textures[ge],{format:at,type:Pe}=Ve;if(w.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+ge);let rt=Nh(Ve);if(rt.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=w.width-z&&(W>=0&&W<=w.height-H))N.readPixels(L,W,z,H,ne.convert(at),ne.convert(Pe),me)}finally{fe.bindFramebuffer(N.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(w,L,W,z,H,me,Ce,ge=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0)be=be[Ce];if(Array.isArray(be))be=be[0];if(be)if(L>=0&&L<=w.width-z&&(W>=0&&W<=w.height-H)){let Be=fe.getBoundFramebuffer(N.READ_FRAMEBUFFER);fe.bindFramebuffer(N.READ_FRAMEBUFFER,be);let Ve=w.textures[ge],{format:at,type:Pe}=Ve;if(w.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+ge);let rt=Nh(Ve);if(rt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.bufferData(N.PIXEL_PACK_BUFFER,me.byteLength,N.STREAM_READ),N.readPixels(L,W,z,H,ne.convert(at),ne.convert(Pe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(N.READ_FRAMEBUFFER,Be);let yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await wd(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,me),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Et),N.deleteSync(yt),me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,L=null,W=0){let z=Math.pow(2,-W),H=Math.floor(w.image.width*z),me=Math.floor(w.image.height*z),Ce=L!==null?L.x:0,ge=L!==null?L.y:0;qe.setTexture2D(w,0),fe.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Ce,ge,H,me),fe.unbindTexture()},this.copyTextureToTexture=function(w,L,W=null,z=null,H=0,me=0){let Ce,ge,be,Be,Ve,at,Pe,rt,Et,yt=w.isCompressedTexture?w.mipmaps[me]:w.image;if(W!==null)Ce=W.max.x-W.min.x,ge=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,Be=W.min.x,Ve=W.min.y,at=W.isBox3?W.min.z:0;else{let ut=Math.pow(2,-H);if(Ce=Math.floor(w.width*ut),ge=Math.floor(w.height*ut),w.isDataArrayTexture)be=yt.depth;else if(w.isData3DTexture)be=Math.floor(yt.depth*ut);else be=1;Be=0,Ve=0,at=0}if(z!==null)Pe=z.x,rt=z.y,Et=z.z;else Pe=0,rt=0,Et=0;let xt=ne.convert(L.format),Zt=ne.convert(L.type),Ie;if(L.isData3DTexture)qe.setTexture3D(L,0),Ie=N.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)qe.setTexture2DArray(L,0),Ie=N.TEXTURE_2D_ARRAY;else qe.setTexture2D(L,0),Ie=N.TEXTURE_2D;fe.activeTexture(N.TEXTURE0),fe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),fe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),fe.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let nn=fe.getParameter(N.UNPACK_ROW_LENGTH),pt=fe.getParameter(N.UNPACK_IMAGE_HEIGHT),Li=fe.getParameter(N.UNPACK_SKIP_PIXELS),Jt=fe.getParameter(N.UNPACK_SKIP_ROWS),$r=fe.getParameter(N.UNPACK_SKIP_IMAGES);fe.pixelStorei(N.UNPACK_ROW_LENGTH,yt.width),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,yt.height),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,Be),fe.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,at);let fi=w.isDataArrayTexture||w.isData3DTexture,Ni=L.isDataArrayTexture||L.isData3DTexture;if(w.isDepthTexture){let ut=He.get(w),Wt=He.get(L),An=He.get(ut.__renderTarget),vt=He.get(Wt.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,An.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Ft=0;Ft<be;Ft++){if(fi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.get(w).__webglTexture,H,at+Ft),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.get(L).__webglTexture,me,Et+Ft);N.blitFramebuffer(Be,Ve,Be+Ce,Ve+ge,Pe,rt,Pe+Ce,rt+ge,N.DEPTH_BUFFER_BIT,N.NEAREST)}fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||He.has(w)){let ut=He.get(w),Wt=He.get(L);fe.bindFramebuffer(N.READ_FRAMEBUFFER,F),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,U);for(let An=0;An<be;An++){if(fi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.__webglTexture,H,at+An);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ut.__webglTexture,H);if(Ni)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.__webglTexture,me,Et+An);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Wt.__webglTexture,me);if(H!==0)N.blitFramebuffer(Be,Ve,Be+Ce,Ve+ge,Pe,rt,Pe+Ce,rt+ge,N.COLOR_BUFFER_BIT,N.NEAREST);else if(Ni)N.copyTexSubImage3D(Ie,me,Pe,rt,Et+An,Be,Ve,Ce,ge);else N.copyTexSubImage2D(Ie,me,Pe,rt,Be,Ve,Ce,ge)}fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Ni)if(w.isDataTexture||w.isData3DTexture)N.texSubImage3D(Ie,me,Pe,rt,Et,Ce,ge,be,xt,Zt,yt.data);else if(L.isCompressedArrayTexture)N.compressedTexSubImage3D(Ie,me,Pe,rt,Et,yt.width,yt.height,be,xt,yt.data);else N.texSubImage3D(Ie,me,Pe,rt,Et,Ce,ge,be,xt,Zt,yt);else if(w.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,me,Pe,rt,Ce,ge,xt,Zt,yt.data);else if(w.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,me,Pe,rt,yt.width,yt.height,xt,yt.data);else N.texSubImage2D(N.TEXTURE_2D,me,Pe,rt,Ce,ge,xt,Zt,yt);if(fe.pixelStorei(N.UNPACK_ROW_LENGTH,nn),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pt),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,Li),fe.pixelStorei(N.UNPACK_SKIP_ROWS,Jt),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,$r),me===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)N.generateMipmap(Ie);fe.unbindTexture()},this.initRenderTarget=function(w){if(He.get(w).__webglFramebuffer===void 0)qe.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)qe.setTextureCube(w,0);else if(w.isData3DTexture)qe.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)qe.setTexture2DArray(w,0);else qe.setTexture2D(w,0);fe.unbindTexture()},this.resetState=function(){X=0,K=0,B=null,fe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return uc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}async function Ny(e,t,n,i,s){let r=await fetch(e);if(!r.ok)throw Error(`${e} fehlt`);let a=await createImageBitmap(await r.blob()),o=document.createElement("canvas");o.width=n?t*2:t,o.height=t;let l=o.getContext("2d",{willReadFrequently:!0});l.imageSmoothingQuality="high",l.drawImage(a,0,0,o.width,o.height),a.close();let c=l.getImageData(0,0,o.width,t).data;for(let u=0;u<t;u++)for(let h=0;h<t;h++){let d=(u*o.width+h)*4,f=s+(u*t+h)*4;i[f]=c[d],i[f+1]=c[d+1],i[f+2]=c[d+2],i[f+3]=n?c[d+t*4]:255}}async function Tf(e,t,n,i){let s=await(await fetch(e+"models.json")).json(),r=s.tex.big.files.length+s.tex.small.files.length+s.tex.ground.files.length+1,a=0,o=()=>i(++a/r),l={},c=[];for(let p of["ground","big","small"]){let m=s.tex[p],b=p==="ground"?512:t?m.size/2:m.size,M=new Uint8Array(b*b*4*m.files.length),_=new ks(M,b,b,m.files.length);_.colorSpace=Os,_.wrapS=_.wrapT=Ra,_.magFilter=qt,_.minFilter=Mi,_.generateMipmaps=!0,_.anisotropy=n,l[p]=_,m.files.forEach((T,E)=>c.push(()=>Ny(e+T,b,p!=="ground",M,b*b*4*E).then(o)))}let u=fetch(e+"models.bin").then((p)=>p.arrayBuffer()).then((p)=>(o(),p));await Promise.all(Array.from({length:6},async()=>{for(let p=c.shift();p;p=c.shift())await p()}));let h=await u;for(let p of["ground","big","small"])l[p].needsUpdate=!0;let d={},f={},x=new DataView(h),y=s.stride;for(let[p,m]of Object.entries(s.models))if(d[p]=m.parts.map((b)=>{let M=b.v[1],_=new Uint16Array(M*4),T=new Int8Array(M*4),E=new Float32Array(M*2),g=new Uint8Array(M*4);for(let R=0;R<M;R++){let I=(b.v[0]+R)*y;for(let P=0;P<3;P++)_[R*4+P]=x.getUint16(I+P*2,!0),T[R*4+P]=x.getInt8(I+8+P);E[R*2]=Dr.fromHalfFloat(x.getUint16(I+12,!0)),E[R*2+1]=Dr.fromHalfFloat(x.getUint16(I+14,!0)),g[R*4]=x.getUint8(I+7),g[R*4+1]=x.getUint8(I+11),g[R*4+2]=x.getUint8(I+16),g[R*4+3]=x.getUint8(I+17)+4*Math.round(x.getUint8(I+6)/255*63)}let v=new wt;return v.setAttribute("position",new At(_,4,!0)),v.setAttribute("normal",new At(T,4,!0)),v.setAttribute("aUv",new At(E,2)),v.setAttribute("aInf",new At(g,4)),v.setIndex(new At(new Uint16Array(h,s.off[1]+b.i[0]*2,b.i[1]).slice(),1)),{g:v,arr:b.arr}}),m.a&&m.bones){let b=m.a[1],M=m.bones*3,_=new ci(new Uint16Array(h,s.off[2]+m.a[0]*2,M*b*4).slice(),M,b,Dn,Sn);_.needsUpdate=!0,f[p]=_}return{models:s.models,geo:d,bones:f,tex:l}}var Ri={1:{every:60,idle:0.8,vils:8,maxAge:1,ageAt:17,maxArmy:0,firstRaid:1/0,rest:0,army:0,grow:0,towers:0,forge:!1,stables:!1,gifts:"none",wonder:!1},2:{every:45,idle:0.75,vils:12,maxAge:1,ageAt:17,maxArmy:6,firstRaid:780,rest:240,army:3,grow:1,towers:0,forge:!1,stables:!1,gifts:"none",wonder:!1},3:{every:36,idle:0.65,vils:16,maxAge:2,ageAt:15,maxArmy:12,firstRaid:600,rest:150,army:5,grow:2,towers:1,forge:!1,stables:!1,gifts:"none",wonder:!1},4:{every:30,idle:0.55,vils:20,maxAge:3,ageAt:17,maxArmy:1/0,firstRaid:420,rest:0,army:8,grow:3,towers:1,forge:!0,stables:!1,gifts:"scout",wonder:!1},5:{every:14,idle:0.1,vils:30,maxAge:3,ageAt:17,maxArmy:1/0,firstRaid:330,rest:0,army:10,grow:6,towers:2,forge:!0,stables:!0,gifts:"army",wonder:!0},6:{every:6,idle:0,vils:42,maxAge:3,ageAt:20,maxArmy:1/0,firstRaid:260,rest:0,army:11,grow:9,towers:2,forge:!0,stables:!0,gifts:"army",wonder:!0}};class lo{g;i;level;wave=0;raiding=!1;raidStart=0;raidEnd=-1/0;target=-1;bellAt=0;scoutLeg=0;constructor(e,t,n){this.g=e;this.i=t;this.level=n}step(){let e=Ri[this.level],t=this.g,n=t.players[this.i];if(!n.alive||t.winner>=0||(t.tick+this.i*3)%e.every!==0)return;let i=t.units.filter((l)=>l.o===this.i),s=i.filter((l)=>l.t==="villager"&&!l.inside),r=i.filter((l)=>Ke[l.t].military&&l.t!=="scout"),a=t.buildings.filter((l)=>l.o===this.i),o=a.find((l)=>l.t==="tc"&&l.prog>=1);if(!o)return;this.economy(n,s,a,o,e.vils),this.build(n,s,a,o),this.train(n,s,r,a,e.vils),this.war(n,r,a,o,e),this.scout(i),this.gifts(r)}count(e,t,n=!1){return e.filter((i)=>i.t===t&&(!n||i.prog>=1)).length}economy(e,t,n,i,s){let r=this.g;r.countWorkers();let a={food:0,wood:0,gold:0};for(let u of t)if(u.order==="gather"&&u.job)a[u.job]++;let l={...e.age===1?{food:0.52,wood:0.38,gold:0.1}:e.age===2?{food:0.45,wood:0.27,gold:0.28}:{food:0.4,wood:0.27,gold:0.33}};for(let u of["food","wood","gold"])if(e[u]>550)l[u]*=0.45;let c=()=>{let u="food",h=-1e9;for(let d of["food","wood","gold"]){let f=l[d]*(t.length+1)-a[d]-Math.max(0,e[d]-500)/120;if(f>h)h=f,u=d}return u};for(let u of t){if(u.order!=="idle")continue;let h=n.find((f)=>f.prog<1&&f.workers+f.builders<2);if(h){r.command(this.i,{c:"target",ids:[u.id],id:h.id});continue}let d=c();if(a[d]++,!r.assignJob(u,d))r.assignJob(u,d==="wood"?"food":"wood")}if(r.tick%40<Ri[this.level].every){let u=c(),h=["food","wood","gold"].filter((d)=>d!==u).sort((d,f)=>a[f]-l[f]*t.length-(a[d]-l[d]*t.length))[0];if(a[h]>l[h]*t.length+2){let d=t.find((f)=>f.job===h&&f.order==="gather"&&f.carry<2);if(d)r.assignJob(d,u)}}}place(e,t,n,i,s,r=1){let a=this.g,o=Xe[e],l=a.players[this.i];if(l.age<o.age||!a.canPay(l,o.cost))return!1;let c=a.map.size,u=null,h=1e9;for(let x=Math.floor(t.y-s);x<=t.y+s;x++)for(let y=Math.floor(t.x-s);y<=t.x+s;y++){let p=y+o.size/2,m=x+o.size/2,b=Math.hypot(p-t.x,m-t.y);if(b<i||b>s||b+(y*7+x*13)%5*0.4>=h||!a.canPlace(this.i,e,y,x))continue;let M=!0;if(e!=="farm")for(let _=x-1;M&&_<=x+o.size;_++)for(let T=y-1;T<=y+o.size;T++){let E=a.occ[_*c+T];if(E&&(e!=="depot"||a.building(E))){M=!1;break}}if(!M)continue;h=b+(y*7+x*13)%5*0.4,u={x:y,y:x}}if(!u)return!1;let d=u,f=n.filter((x)=>x.order!=="build").sort((x,y)=>Math.hypot(x.x-d.x,x.y-d.y)-Math.hypot(y.x-d.x,y.y-d.y)).slice(0,r);if(!f.length)return!1;return a.command(this.i,{c:"place",ids:f.map((x)=>x.id),b:e,x:d.x,y:d.y}),!0}build(e,t,n,i){let s=this.g,r=n.filter((h)=>h.prog<1);for(let h of r)if(!s.units.some((d)=>d.o===this.i&&d.order==="build"&&d.target===h.id)){let d=t.filter((f)=>f.order!=="build").sort((f,x)=>Math.hypot(f.x-h.x,f.y-h.y)-Math.hypot(x.x-h.x,x.y-h.y))[0];if(d)s.command(this.i,{c:"target",ids:[d.id],id:h.id})}if(r.length>=3)return;let a=(h)=>this.count(n,h)>0,o=r.some((h)=>h.t==="house")?8:0;if(e.cap+o<ps&&e.pop+4+Math.floor(e.pop/10)>e.cap+o){if(this.place("house",i,t,5,13))return}for(let h of["wood","gold","food"]){let d=t.filter((y)=>y.job===h&&y.order==="gather");if(d.length<3)continue;let x=d.map((y)=>s.node(y.target)).filter((y)=>!!y).filter((y)=>!n.some((p)=>Xe[p.t].drop&&Math.hypot(p.x-y.x,p.y-y.y)<5.5+p.size/2));if(x.length>=3){if(this.place("depot",x[0],t,0,4.5))return}}let l=s.nodes.filter((h)=>mi[h.t].kind==="food"&&Math.hypot(h.x-i.x,h.y-i.y)<17).reduce((h,d)=>h+d.amt,0),c=t.filter((h)=>h.job==="food").length,u=this.count(n,"farm");if(l<700&&u<Math.min(16,c+1)&&r.filter((h)=>h.t==="farm").length<2){if(this.place("farm",i,t,3,9))return}if(e.pop>=12&&!a("barracks")){this.place("barracks",i,t,6,14,2);return}if(e.pop>=18&&!a("range")){this.place("range",i,t,6,15,2);return}if(e.pop>=22&&!a("smithy")){this.place("smithy",i,t,6,15);return}if(e.age>=2){if(!a("stable")){this.place("stable",i,t,6,16,2);return}let h=s.map.size/2,d=Math.atan2(h-i.y,h-i.x);if(this.count(n,"tower")<Ri[this.level].towers&&e.wood>200){if(this.place("tower",{x:i.x+Math.cos(d)*9,y:i.y+Math.sin(d)*9},t,0,5))return}if(e.wood>450&&this.count(n,"barracks")<2){if(this.place("barracks",i,t,6,17,2))return}if(e.wood>450&&this.count(n,"stable")<2&&Ri[this.level].stables){if(this.place("stable",i,t,6,17,2))return}}if(e.age>=3){if(!a("workshop")){this.place("workshop",i,t,6,17,2);return}if(Ri[this.level].wonder&&!a("wonder")&&s.time>960)this.place("wonder",i,t,6,16,6)}}train(e,t,n,i,s){let r=this.g,a=Ri[this.level];if(a.idle&&(r.tick*7+this.i*13)%100<a.idle*100)return;let o=r.units.filter((h)=>h.o===this.i&&h.t==="villager").length,l=e.age===1?a.ageAt:26,c=e.age<a.maxAge&&o>=l&&!r.researching(this.i,"age")&&(n.length>=4||e.age===1),u=n.length+i.reduce((h,d)=>h+(d.t==="tc"?0:d.queue.length),0);for(let h of i){if(h.prog<1)continue;if(h.t==="tc"){if(c)r.command(this.i,{c:"tech",id:h.id,k:"age"});if(h.queue.length<1&&o<s&&e.food>=50&&!(c&&o>l+3))r.command(this.i,{c:"train",id:h.id,u:"villager"})}if(h.t==="smithy"&&!h.queue.length&&(!c||e.food>600))for(let x of["tools","weapons","armor"]){if(x!=="tools"&&!a.forge)continue;let y=hn[x].levels[r.techLevel(e,x)];if(y&&e.age>=y.age&&r.canPay(e,y.cost)&&(x==="tools"||n.length>5)){r.command(this.i,{c:"tech",id:h.id,k:x});break}}let d=Xe[h.t].trains;if(!d||h.t==="tc"||h.queue.length>=2||u>=a.maxArmy)continue;if(c&&n.length>=5&&e.food<900)continue;let f=d[0];if(f==="catapult"&&n.filter((x)=>x.t==="catapult").length>=4)continue;if(e.pop<e.cap&&r.canPay(e,Ke[f].cost))r.command(this.i,{c:"train",id:h.id,u:f}),u++}}war(e,t,n,i,s){let r=this.g,a=null,o=0;for(let h of r.units){if(!r.enemy(this.i,h.o)||h.inside||!Ke[h.t].military||h.t==="scout")continue;if(!r.vis[this.i][(h.y|0)*r.map.size+(h.x|0)])continue;if(n.some((d)=>Math.hypot(d.x-h.x,d.y-h.y)<9)){if(a??=h,Math.hypot(i.x-h.x,i.y-h.y)<11)o++}}if(a&&!this.raiding){let h=t.filter((d)=>d.order==="idle").map((d)=>d.id);if(h.length)r.command(this.i,{c:"move",ids:h,x:a.x,y:a.y})}let l=o>=4&&t.length<o;if(!e.bell&&l&&r.time-this.bellAt>40)this.bellAt=r.time,r.command(this.i,{c:"bell"});else if(e.bell&&(!o||r.time-this.bellAt>30))this.bellAt=r.time,r.command(this.i,{c:"bell"});let c=r.buildings.find((h)=>h.t==="wonder"&&h.prog>=1&&r.enemy(this.i,h.o));if(c&&t.length>3){let h=t.filter((d)=>d.order==="idle"||d.order==="move").map((d)=>d.id);if(h.length)r.command(this.i,{c:"move",ids:h,x:c.x,y:c.y});return}let u=Math.min(34,s.maxArmy,s.army+this.wave*s.grow);if(!this.raiding&&r.time>s.firstRaid&&r.time-this.raidEnd>=s.rest&&t.length>=u&&!a){let h=r.buildings.filter((d)=>d.t==="tc"&&r.enemy(this.i,d.o));if(!h.length)return;h.sort((d,f)=>Math.hypot(d.x-i.x,d.y-i.y)-Math.hypot(f.x-i.x,f.y-i.y)),this.target=h[this.wave%Math.min(2,h.length)].id,this.raiding=!0,this.raidStart=r.time,this.wave++}if(this.raiding){let h=r.building(this.target);if(!h)h=r.buildings.filter((x)=>x.t==="tc"&&r.enemy(this.i,x.o)).sort((x,y)=>Math.hypot(x.x-i.x,x.y-i.y)-Math.hypot(y.x-i.x,y.y-i.y))[0],this.target=h?.id??-1;if(!h||t.length<u*0.3||r.time-this.raidStart>170){if(this.raiding=!1,this.raidEnd=r.time,t.length)r.command(this.i,{c:"retreat",ids:t.map((f)=>f.id)});return}let d=t.filter((f)=>f.order==="idle"&&!f.target);if(d.length){let f=d.filter((y)=>Math.hypot(y.x-h.x,y.y-h.y)<6),x=d.filter((y)=>!f.includes(y));if(f.length)r.command(this.i,{c:"target",ids:f.map((y)=>y.id),id:h.id});if(x.length)r.command(this.i,{c:"move",ids:x.map((y)=>y.id),x:h.x,y:h.y})}}else if(!a){let h=r.map.size/2,d=Math.atan2(h-i.y,h-i.x),f=i.x+Math.cos(d)*7,x=i.y+Math.sin(d)*7,y=t.filter((p)=>p.order==="idle"&&!p.target&&Math.hypot(p.x-f,p.y-x)>6).map((p)=>p.id);if(y.length)r.command(this.i,{c:"move",ids:y,x:f,y:x})}}scout(e){let t=this.g,n=e.find((u)=>u.t==="scout"&&u.order==="idle");if(!n)return;let i=t.gifts[0];if(i&&Ri[this.level].gifts!=="none"){t.command(this.i,{c:"target",ids:[n.id],id:i.id});return}if(this.scoutLeg>14)return;let s=t.map.starts[this.i],r=this.scoutLeg++,a=r<7,o=a?14:t.map.size*0.25,l=r*0.95+this.i,c=a?s:{x:t.map.size/2,y:t.map.size/2};t.command(this.i,{c:"move",ids:[n.id],x:c.x+Math.cos(l)*o,y:c.y+Math.sin(l)*o})}gifts(e){let t=this.g;if(Ri[this.level].gifts!=="army"||!t.gifts.length||this.raiding)return;let n=e.filter((s)=>s.order==="idle"&&!s.target);if(n.length<4)return;let i=t.gifts[(this.i+t.tick)%t.gifts.length];t.command(this.i,{c:"move",ids:n.slice(0,5).map((s)=>s.id),x:i.x,y:i.y})}}function Zc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Un(e,t,n){let i=(d,f)=>{let x=Math.imul(d,374761393)+Math.imul(f,668265263)+Math.imul(n|0,1274126177);return x=Math.imul(x^x>>>13,1274126177),((x^x>>>16)>>>0)/4294967296},s=Math.floor(e),r=Math.floor(t),a=e-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),u=i(s,r)+(i(s+1,r)-i(s,r))*l,h=i(s,r+1)+(i(s+1,r+1)-i(s,r+1))*l;return u+(h-u)*c}function Dy(e,t){let n=e<=2?64:e<=4?80:96,i=Zc(t),s=new Uint8Array(n*n),r=new Uint8Array(n*n),a=[],o=n/2,l=(T,E)=>E*n+T,c=(T,E)=>T>=1&&E>=1&&T<n-1&&E<n-1,u=(T,E,g)=>{let v=Math.floor(E),R=Math.floor(g);if(!c(v,R)||r[l(v,R)]||s[l(v,R)])return!1;return r[l(v,R)]=1,a.push({t:T,x:v,y:R}),!0},h=n*0.36,d=i()*Math.PI*2,f=[],x=[];for(let T=0;T<e;T++){let E=d+T/e*Math.PI*2;x.push(E),f.push({x:Math.round(o+Math.cos(E)*h),y:Math.round(o+Math.sin(E)*h)})}let y=n*(0.2+i()*0.06);for(let T=0;T<e;T++){let E=d+(T+0.5)/e*Math.PI*2,g=o+Math.cos(E)*y,v=o+Math.sin(E)*y,R=e<=2?6:4;for(let I=1;I<n-1;I++)for(let P=1;P<n-1;P++)if(Math.hypot(P-g,I-v)+(Un(P/3,I/3,t+5)-0.5)*3.5<R)s[l(P,I)]=1}let p=i()<0.5?1:-1,m=Array.from({length:80},()=>i());for(let T=0;T<e;T++){let E=f[T],g=(R,I)=>{let P=x[T]+Math.PI+I*p;return[E.x+Math.cos(P)*R,E.y+Math.sin(P)*R]},v=(R,I,P,k,F,U)=>{let[X,K]=g(I,P),B=0;for(let j=0;B<k&&j<k*6;j++){let q=Math.sqrt(j)*F,J=j*2.4+m[U]*6;if(u(R,X+Math.cos(J)*q,K+Math.sin(J)*q))B++}};v("bush",7,1,6,0.75,0),v("mine",8,-0.9,3,0.75,1),v("mine",15,0.25,4,0.75,2),v("bush",14,-0.6,5,0.75,3),v("tree",9.5,2.2,26,0.6,4),v("tree",10.5,-2.3,26,0.6,5),v("tree",14,1.4,22,0.62,6)}let b=e<=2?6:10;for(let T=0;T<b;T++){let E=T/b*Math.PI*2+d;u("mine",o+Math.cos(E)*4.5,o+Math.sin(E)*4.5)}for(let T=1;T<n-1;T++)for(let E=1;E<n-1;E++){if(Math.hypot(E-o,T-o)<8)continue;if(f.some((R)=>Math.hypot(E-R.x,T-R.y)<12.5))continue;let g=Un(E/6.5,T/6.5,t)*0.7+Un(E/2.5,T/2.5,t+9)*0.3,v=Math.min(E,T,n-1-E,n-1-T)<3?0.14:0;if(g+v>0.63&&i()<0.86)u("tree",E,T);else if(i()<0.006)u("tree",E,T)}let M=new Uint8Array(n*n),_=[l(Math.floor(o),Math.floor(o))];M[_[0]]=1;while(_.length){let T=_.pop(),E=T%n,g=T/n|0;for(let[v,R]of[[1,0],[-1,0],[0,1],[0,-1]]){let I=E+v,P=g+R;if(!c(I,P))continue;let k=l(I,P);if(M[k]||r[k]||s[k])continue;M[k]=1,_.push(k)}}if(f.some((T)=>!M[l(T.x,T.y)]))return null;return{size:n,seed:t,terrain:s,nodes:a,starts:f}}function Ef(e,t){for(let n=0;n<50;n++){let i=Dy(Math.max(2,e),t+n*7919>>>0);if(i)return i}throw Error("Keine spielbare Karte gefunden")}class Jc{size;block;g;stamp;closed;from;run=0;heap=[];cost=[];constructor(e,t){this.size=e;this.block=t;let n=e*e;this.g=new Float32Array(n),this.stamp=new Uint32Array(n),this.closed=new Uint32Array(n),this.from=new Int32Array(n)}push(e,t){let{heap:n,cost:i}=this,s=n.length;n.push(e),i.push(t);while(s>0){let r=s-1>>1;if(i[r]<=t)break;n[s]=n[r],i[s]=i[r],s=r}n[s]=e,i[s]=t}pop(){let{heap:e,cost:t}=this,n=e[0],i=e.pop(),s=t.pop(),r=e.length;if(r>0){let a=0;for(;;){let o=a*2+1;if(o>=r)break;if(o+1<r&&t[o+1]<t[o])o++;if(t[o]>=s)break;e[a]=e[o],t[a]=t[o],a=o}e[a]=i,t[a]=s}return n}find(e,t,n){let{size:i,block:s,g:r,stamp:a,closed:o,from:l}=this,c=++this.run;this.heap.length=0,this.cost.length=0;let u=(p,m)=>{let b=p<n.x0?n.x0-p:p>n.x1?p-n.x1:0,M=m<n.y0?n.y0-m:m>n.y1?m-n.y1:0;return b>M?b+M*0.414:M+b*0.414},h=t*i+e;r[h]=0,a[h]=c,l[h]=-1,this.push(h,u(e,t));let d=h,f=u(e,t),x=-1;while(this.heap.length){let p=this.pop();if(o[p]===c)continue;o[p]=c;let m=p%i,b=p/i|0,M=u(m,b);if(M<f)f=M,d=p;if(M===0&&!s[p]){x=p;break}for(let _=-1;_<=1;_++)for(let T=-1;T<=1;T++){if(!T&&!_)continue;let E=m+T,g=b+_;if(E<0||g<0||E>=i||g>=i)continue;let v=g*i+E;if(s[v]||o[v]===c)continue;if(T&&_&&(s[b*i+E]||s[g*i+m]))continue;let R=r[p]+(T&&_?1.414:1);if(a[v]===c&&r[v]<=R)continue;r[v]=R,a[v]=c,l[v]=p,this.push(v,R+u(E,g))}}if(x<0)x=d;let y=[];for(let p=x;p!==-1&&p!==h;p=l[p])y.push({x:p%i+0.5,y:(p/i|0)+0.5});return y.reverse(),this.smooth(e+0.5,t+0.5,y)}clear(e,t,n,i){let s=n-e,r=i-t,a=Math.hypot(s,r);if(a<0.01)return!0;let o=Math.ceil(a/0.3),l=-r/a*0.28,c=s/a*0.28;for(let u=0;u<=o;u++){let h=e+s*u/o,d=t+r*u/o;if(this.block[(d+c|0)*this.size+(h+l|0)])return!1;if(this.block[(d-c|0)*this.size+(h-l|0)])return!1}return!0}smooth(e,t,n){let i=[],s=0;while(s<n.length){let r=s;while(r+1<n.length&&r-s<24&&this.clear(e,t,n[r+1].x,n[r+1].y))r++;i.push(n[r]),e=n[r].x,t=n[r].y,s=r+1}return i}}var rs=4,co=0.95;class Kc{tick=0;map;players;ents=new Map;units=[];buildings=[];nodes=[];gifts=[];occ;block;vis;explored;events=[];gone=[];winner=-1;winReason="";finder;nextId=1;rand;cells;cw;pathBudget=0;shots=[];nextGift=Fh;constructor(e,t){this.map=Ef(e.length,t),this.rand=Zc(t^1540483477);let n=this.map.size*this.map.size;this.occ=new Int32Array(n),this.block=new Uint8Array(n),this.vis=e.map(()=>new Uint8Array(n)),this.explored=e.map(()=>new Uint8Array(n)),this.finder=new Jc(this.map.size,this.block),this.cw=Math.ceil(this.map.size/rs),this.cells=Array.from({length:this.cw*this.cw},()=>[]);let i=this.map.size;for(let s=0;s<n;s++){let r=s%i,a=s/i|0;if(this.map.terrain[s]||r===0||a===0||r===i-1||a===i-1)this.block[s]=1}for(let s of this.map.nodes){let r={k:2,id:this.nextId++,t:s.t,o:-1,x:s.x+0.5,y:s.y+0.5,tx:s.x,ty:s.y,amt:mi[s.t].amount,workers:0,hp:1};this.ents.set(r.id,r),this.nodes.push(r),this.occ[s.y*i+s.x]=r.id,this.block[s.y*i+s.x]=1}this.players=e.map((s,r)=>({...s,i:r,food:200,wood:200,gold:100,age:1,tools:0,weapons:0,armor:0,pop:0,cap:0,alive:!0,bell:!1,hurtAt:-999,stats:{gathered:0,kills:0,lost:0,gifts:0}})),this.players.forEach((s,r)=>{let a=this.map.starts[r],o=this.addBuilding("tc",r,a.x-2,a.y-2,1),l=i/2,c=Math.atan2(l-a.y,l-a.x);for(let u=0;u<5;u++){let h=c+(u-2)*0.35;this.addUnit("villager",r,a.x+Math.cos(h)*3.6,a.y+Math.sin(h)*3.6)}this.addUnit("scout",r,a.x+Math.cos(c)*5,a.y+Math.sin(c)*5)}),this.rebucket(),this.countPop(),this.vision()}get time(){return this.tick/pi}ally(e,t){return e>=0&&t>=0&&this.players[e].team===this.players[t].team}enemy(e,t){return e>=0&&t>=0&&this.players[e].team!==this.players[t].team}unit(e){let t=this.ents.get(e);return t?.k===0?t:void 0}building(e){let t=this.ents.get(e);return t?.k===1?t:void 0}node(e){let t=this.ents.get(e);return t?.k===2?t:void 0}canPay(e,t){return e.food>=(t.food??0)&&e.wood>=(t.wood??0)&&e.gold>=(t.gold??0)}pay(e,t,n=1){e.food-=(t.food??0)*n,e.wood-=(t.wood??0)*n,e.gold-=(t.gold??0)*n}say(e,...t){this.events.push({to:e,d:t})}free(e,t){let n=this.map.size;return e>=0&&t>=0&&e<n&&t<n&&!this.block[t*n+e]}gap(e,t){if(t.k===1||t.k===2){let n=t.k===1?t.size:1,i=Math.max(t.tx-e.x,0,e.x-t.tx-n),s=Math.max(t.ty-e.y,0,e.y-t.ty-n);return Math.hypot(i,s)}return Math.max(0,Math.hypot(t.x-e.x,t.y-e.y)-0.35)}nearestFree(e,t){let n=Math.floor(e),i=Math.floor(t);if(this.free(n,i))return{x:e,y:t};for(let s=1;s<14;s++){let r=null,a=1e9;for(let o=-s;o<=s;o++)for(let l=-s;l<=s;l++){if(Math.max(Math.abs(l),Math.abs(o))!==s||!this.free(n+l,i+o))continue;let c=Math.hypot(n+l+0.5-e,i+o+0.5-t);if(c<a)a=c,r={x:n+l+0.5,y:i+o+0.5}}if(r)return r}return{x:e,y:t}}addUnit(e,t,n,i){let s=this.nearestFree(n,i),r=Ke[e],a={k:0,id:this.nextId++,t:e,o:t,x:s.x,y:s.y,hp:r.hp,mhp:r.hp,order:"idle",target:0,gx:s.x,gy:s.y,path:null,px:-1,py:-1,cd:0,dir:this.rand()*6.28,anim:0,carry:0,ck:"food",job:null,back:!1,inside:0,hx:s.x,hy:s.y,lx:s.x,ly:s.y,stuck:0,tries:0,saved:0,savedJob:null};return this.ents.set(a.id,a),this.units.push(a),a}addBuilding(e,t,n,i,s){let r=Xe[e],a={k:1,id:this.nextId++,t:e,o:t,tx:n,ty:i,size:r.size,x:n+r.size/2,y:i+r.size/2,hp:s>=1?r.hp:r.hp*0.1,mhp:r.hp,prog:s,queue:[],rally:null,rallyRes:null,auto:null,cd:0,builders:0,workers:0,since:this.time,held:0};this.ents.set(a.id,a),this.buildings.push(a);let o=this.map.size;for(let l=i;l<i+r.size;l++)for(let c=n;c<n+r.size;c++)if(this.occ[l*o+c]=a.id,!r.walkable)this.block[l*o+c]=1;if(!r.walkable){for(let l of this.units)if(!l.inside&&!this.free(Math.floor(l.x),Math.floor(l.y))){let c=this.nearestFree(l.x,l.y);l.x=c.x,l.y=c.y,l.path=null,l.px=-1}}return a}canPlace(e,t,n,i){let s=Xe[t].size,r=this.map.size;for(let a=i;a<i+s;a++)for(let o=n;o<n+s;o++){if(o<1||a<1||o>=r-1||a>=r-1)return!1;let l=a*r+o;if(this.occ[l]||this.map.terrain[l]||!this.explored[e][l])return!1}return!0}command(e,t){let n=this.players[e];if(!n||!n.alive||this.winner>=0)return;let i=(a)=>{if(!Array.isArray(a))return[];let o=[];for(let l of a.slice(0,120)){let c=this.unit(Number(l));if(c&&c.o===e&&!c.inside&&!o.includes(c))o.push(c)}return o},s=(a)=>{let o=this.building(Number(a));return o&&o.o===e?o:void 0},r=(a)=>typeof a==="number"&&Number.isFinite(a)?Math.max(1,Math.min(this.map.size-1.01,a)):this.map.size/2;switch(t.c){case"move":this.groupMove(i(t.ids),r(t.x),r(t.y),!t.force);break;case"retreat":{let a=i(t.ids);if(!a.length)break;let o=this.nearestOwn(e,a[0].x,a[0].y,(l)=>l.t==="tc");if(o){let l=Math.atan2(this.map.size/2-o.y,this.map.size/2-o.x);this.groupMove(a,o.x+Math.cos(l)*4.5,o.y+Math.sin(l)*4.5,!1)}break}case"target":this.orderTarget(e,i(t.ids),Number(t.id));break;case"job":{if(!["food","wood","gold"].includes(t.r))break;this.countWorkers();for(let a of i(t.ids))if(a.t==="villager")this.assignJob(a,t.r);break}case"place":{let a=Object.hasOwn(Xe,t.b)?Xe[t.b]:null,o=i(t.ids).filter((h)=>h.t==="villager"),l=Math.floor(Number(t.x)),c=Math.floor(Number(t.y));if(!a||!o.length||n.age<a.age||!Number.isFinite(l+c))break;if(!this.canPlace(e,t.b,l,c)){this.say(e,"warn","Hier ist kein Platz");break}if(!this.canPay(n,a.cost)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,a.cost);let u=this.addBuilding(t.b,e,l,c,0);for(let h of o)this.startBuild(h,u);break}case"train":{let a=s(t.id),o=Object.hasOwn(Ke,t.u)?Ke[t.u]:null;if(!a||!o||a.prog<1||!Xe[a.t].trains?.includes(t.u)||n.age<o.age||a.queue.length>=10)break;if(!this.canPay(n,o.cost)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,o.cost),a.queue.push({u:t.u,left:o.time,total:o.time});break}case"tech":{let a=s(t.id),o=Object.hasOwn(hn,t.k)?hn[t.k]:null;if(!a||!o||a.prog<1||o.at!==a.t)break;let l=o.levels[this.techLevel(n,t.k)];if(!l||n.age<l.age||this.researching(e,t.k))break;if(!this.canPay(n,l.cost)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,l.cost),a.queue.push({tech:t.k,left:l.time,total:l.time});break}case"cancel":{let a=s(t.id),o=a?.queue[Number(t.i)];if(!a||!o)break;a.queue.splice(Number(t.i),1),this.pay(n,o.u?Ke[o.u].cost:hn[o.tech].levels[this.techLevel(n,o.tech)].cost,-1);break}case"rally":{let a=s(t.id);if(!a||!Xe[a.t].trains)break;a.rally={x:r(t.x),y:r(t.y),n:Number(t.n)||0},a.rallyRes=null;break}case"rallyRes":{let a=s(t.id);if(a&&a.t==="tc")a.rallyRes=["food","wood","gold"].includes(t.r)?t.r:null,a.rally=null;break}case"auto":{let a=s(t.id);if(a)a.auto=t.u&&Xe[a.t].trains?.includes(t.u)?t.u:null;break}case"bell":this.ringBell(n);break;case"del":{let a=s(t.id);if(!a)break;if(a.prog<1)this.pay(n,Xe[a.t].cost,-1);else if(a.t==="tc"&&this.buildings.filter((o)=>o.o===e&&o.t==="tc").length<2)break;this.kill(a,-1);break}case"resign":this.defeat(n);break}}techLevel(e,t){return t==="age"?e.age-1:e[t]}researching(e,t){return this.buildings.some((n)=>n.o===e&&n.queue.some((i)=>i.tech===t))}setOrder(e,t,n=0){if(e.order=t,e.target=n,e.path=null,e.px=-1,e.stuck=0,e.tries=0,e.back=!1,t!=="gather")e.job=null}groupMove(e,t,n,i){let s=[],r=this.nearestFree(t,n),a=e.some((o)=>o.t!=="villager")?0.86:0.62;for(let o=0;s.length<e.length&&o<e.length*6+6;o++){let l=Math.sqrt(o)*a,c=o*2.39996,u=r.x+Math.cos(c)*l,h=r.y+Math.sin(c)*l;if(this.free(Math.floor(u),Math.floor(h)))s.push({x:u,y:h})}e.sort((o,l)=>Math.hypot(o.x-t,o.y-n)-Math.hypot(l.x-t,l.y-n)),e.forEach((o,l)=>{let c=s[l]??r;this.setOrder(o,i&&Ke[o.t].military&&o.t!=="scout"?"amove":"move"),o.gx=o.hx=c.x,o.gy=o.hy=c.y})}orderTarget(e,t,n){let i=this.ents.get(n);if(!i)return;if(i.k===3){this.groupMove(t,i.x,i.y,!1);return}if(i.k===2){let s=mi[i.t].kind;this.countWorkers();for(let a of t){if(a.t!=="villager")continue;let o=this.slots(i)>i.workers?i:this.findNode(s,i.x,i.y,9,e)??i;o.workers++,this.setOrder(a,"gather",o.id),a.job=s}let r=t.filter((a)=>a.t!=="villager");if(r.length)this.groupMove(r,i.x,i.y,!0);return}if(this.enemy(e,i.o)){for(let s of t)this.setOrder(s,"attack",n);return}if(i.k===1&&i.o===e){let s=[];for(let r of t){if(r.t!=="villager"){s.push(r);continue}if(i.prog<1||i.hp<i.mhp)this.startBuild(r,i);else if(i.t==="farm")this.setOrder(r,"gather",i.workers?this.findFarm(r)?.id??i.id:i.id),r.job="food",i.workers++;else if(Xe[i.t].drop&&r.carry>0){let a=r.job??r.ck,o=r.target;this.setOrder(r,"gather",o),r.job=a,r.back=!0}else s.push(r)}if(s.length)this.groupMove(s,i.x,i.y,!0);return}this.groupMove(t,i.x,i.y,!0)}startBuild(e,t){let n=e.job??e.savedJob,i=e.order==="gather"?e.target:e.saved;this.setOrder(e,"build",t.id),e.savedJob=n,e.saved=i}ringBell(e){if(e.bell=!e.bell,e.bell){for(let t of this.units)if(t.o===e.i&&t.t==="villager"&&!t.inside){t.saved=t.order==="gather"?t.target:0,t.savedJob=t.job??(t.order==="build"?t.savedJob:null);let n=this.nearestOwn(e.i,t.x,t.y,(i)=>i.t==="tc"&&i.prog>=1);if(n){let{saved:i,savedJob:s}=t;this.setOrder(t,"shelter",n.id),t.saved=i,t.savedJob=s}}}else for(let t of this.units)if(t.o===e.i&&(t.inside||t.order==="shelter"))this.release(t);this.say(e.i,"bell",e.bell?1:0)}release(e){let t=this.building(e.inside);if(e.inside){e.inside=0;let s=this.rand()*6.28,r=this.nearestFree((t?.x??e.x)+Math.cos(s)*2.8,(t?.y??e.y)+Math.sin(s)*2.8);e.x=r.x,e.y=r.y}let{saved:n,savedJob:i}=e;if(this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y,i)e.order="gather",e.job=i,e.target=n,e.back=e.carry>0}slots(e){return e.k===1?1:e.t==="tree"?2:e.t==="bush"?4:5}countWorkers(){for(let e of this.nodes)e.workers=0;for(let e of this.buildings)e.workers=0,e.held=0;for(let e of this.units){if(e.inside){let n=this.building(e.inside);if(n)n.held++;continue}if(e.order!=="gather"||!e.target)continue;let t=this.ents.get(e.target);if(t&&(t.k===1||t.k===2))t.workers++}}findNode(e,t,n,i,s){let r=null,a=i,o=this.map.size,l=this.explored[s];for(let c of this.nodes){if(mi[c.t].kind!==e||c.workers>=this.slots(c))continue;let u=Math.hypot(c.x-t,c.y-n);if(u>=a||!l[c.ty*o+c.tx])continue;if(!this.free(c.tx+1,c.ty)&&!this.free(c.tx-1,c.ty)&&!this.free(c.tx,c.ty+1)&&!this.free(c.tx,c.ty-1))continue;a=u,r=c}return r}findFarm(e){let t=null,n=30;for(let i of this.buildings){if(i.o!==e.o||i.t!=="farm"||i.prog<1||i.workers>0)continue;let s=Math.hypot(i.x-e.x,i.y-e.y);if(s<n)n=s,t=i}return t}nearestOwn(e,t,n,i){let s=null,r=1e9;for(let a of this.buildings){if(a.o!==e||!i(a))continue;let o=Math.hypot(a.x-t,a.y-n)-a.size/2;if(o<r)r=o,s=a}return s}assignJob(e,t){let n=this.nearestOwn(e.o,e.x,e.y,(o)=>!!Xe[o.t].drop&&o.prog>=1),i=null,s=1e9;for(let o of this.buildings){if(o.o!==e.o||!Xe[o.t].drop||o.prog<1)continue;let l=this.findNode(t,o.x,o.y,16,e.o);if(!l)continue;let c=Math.hypot(l.x-o.x,l.y-o.y)*2+Math.hypot(l.x-e.x,l.y-e.y)*0.5;if(c<s)s=c,i=l}if(t==="food"){let o=this.findFarm(e);if(o&&(!i||s>26))i=o}if(i??=this.findNode(t,n?.x??e.x,n?.y??e.y,60,e.o),!i)return!1;let{carry:r,ck:a}=e;return this.setOrder(e,"gather",i.id),e.job=t,e.back=r>=Yr*0.5&&a!==t,i.workers++,!0}rebucket(){for(let e of this.cells)e.length=0;for(let e of this.units)if(!e.inside)this.cells[(e.y/rs|0)*this.cw+(e.x/rs|0)].push(e)}near(e,t,n,i){let s=Math.max(0,(e-n)/rs|0),r=Math.min(this.cw-1,(e+n)/rs|0),a=Math.max(0,(t-n)/rs|0),o=Math.min(this.cw-1,(t+n)/rs|0);for(let l=a;l<=o;l++)for(let c=s;c<=r;c++)for(let u of this.cells[l*this.cw+c])i(u)}acquire(e,t){let n=null,i=1e9,s=e.t==="catapult",r=this.vis[e.o],a=this.map.size;this.near(e.x,e.y,t,(o)=>{if(!this.enemy(e.o,o.o)||o.hp<=0)return;let l=Math.hypot(o.x-e.x,o.y-e.y);if(l>t||!r[(o.y|0)*a+(o.x|0)])return;let c=l+(Ke[o.t].military?0:1.5)+(s?5:0)-(Ke[e.t].bonus[o.t]??1)*0.6;if(c<i)i=c,n=o});for(let o of this.buildings){if(!this.enemy(e.o,o.o))continue;let l=this.gap(e,o);if(l>t)continue;let c=l+(s?0:7)+(o.t==="farm"?5:o.t==="tower"||o.t==="tc"||o.t==="wonder"?-1:0);if(c<i)i=c,n=o}return n}walk(e,t,n,i,s){if(e.anim=1,!e.path||Math.abs(e.px-n)>0.9||Math.abs(e.py-i)>0.9){if(this.pathBudget<=0){if(!e.path)return!1}else if(this.pathBudget--,e.px=n,e.py=i,s&&this.finder.clear(e.x,e.y,n,i))e.path=[{x:n,y:i}];else if(e.path=this.finder.find(Math.floor(e.x),Math.floor(e.y),t),s&&e.path.length){let a=e.path[e.path.length-1];if(Math.floor(a.x)===Math.floor(n)&&Math.floor(a.y)===Math.floor(i))a.x=n,a.y=i}}if(!e.path)return!1;let r=Ke[e.t].speed*Di*(e.t==="villager"?1+this.players[e.o].tools*0.06:1);while(r>0&&e.path.length){let a=e.path[0],o=a.x-e.x,l=a.y-e.y,c=Math.hypot(o,l);if(c>0.02)e.dir=Math.atan2(l,o);if(c<=r)e.x=a.x,e.y=a.y,r-=c,e.path.shift();else e.x+=o/c*r,e.y+=l/c*r,r=0}if(++e.stuck>=12){let a=Math.hypot(e.x-e.lx,e.y-e.ly);if(e.lx=e.x,e.ly=e.y,e.stuck=0,a<0.25&&e.path.length){if(e.path=null,++e.tries>3)return e.tries=0,!0}else e.tries=0}if(e.path&&e.path.length===0)return e.path=null,!0;return!1}walkTo(e,t){if(t.k===1||t.k===2){let s=t.k===1?t.size:1,r=t.k===1&&Xe[t.t].walkable?0:1;return this.walk(e,{x0:t.tx-r,y0:t.ty-r,x1:t.tx+s-1+r,y1:t.ty+s-1+r},t.x,t.y,!1)}let n=Math.floor(t.x),i=Math.floor(t.y);return this.walk(e,{x0:n,y0:i,x1:n,y1:i},t.x,t.y,!0)}separate(){for(let e of this.units){if(e.inside||e.anim!==1&&e.anim!==0&&e.t==="villager")continue;let t=0,n=0,i=e.t==="catapult"?0.95:e.t==="knight"||e.t==="scout"?0.8:e.t==="villager"?0.58:0.82;if(this.near(e.x,e.y,1,(l)=>{if(l===e||e.order==="gather"&&l.order==="gather")return;let c=e.x-l.x,u=e.y-l.y,h=Math.hypot(c,u);if(h>=i)return;if(h<0.01)c=e.id*7%5-2.1,u=e.id*3%5-2.1,h=Math.hypot(c,u);let d=(i-h)*0.28;t+=c/h*d,n+=u/h*d}),!t&&!n)continue;let s=Math.hypot(t,n),r=Math.min(s,0.16)/s,a=e.x+t*r,o=e.y+n*r;if(this.free(Math.floor(a),Math.floor(o)))e.x=a,e.y=o}}hurt(e,t,n){if(e.k===2||e.k===3||e.hp<=0)return;let i=this.players[e.o];if(e.hp-=t,this.time-i.hurtAt>14&&n>=0)this.say(e.o,"alarm",Math.round(e.x),Math.round(e.y),e.k===0&&Ke[e.t].military?1:0);if(n>=0)i.hurtAt=this.time;if(e.hp<=0)this.kill(e,n)}strike(e,t,n,i){let s=this.players[t],r=n;if(e!=="building")r*=(1+0.18*s.weapons)*(i.k===1?Ke[e].bonus.building??1:i.k===0?Ke[e].bonus[i.t]??1:1);if(i.k===0){let a=Ke[i.t];if(r-=e==="building"||Ke[e].projectile==="arrow"?a.pierce:a.armor,a.military)r*=1-0.13*this.players[i.o].armor}return Math.max(1,r)}shoot(e,t,n,i,s,r){let a=Math.hypot(n.x-t.x,n.y-t.y),o=r===1?0.5+a*0.11:0.12+a*0.055;this.shots.push({at:this.time+o,from:t.id,o:t.o,ut:e,target:n.id,x:n.x,y:n.y,dmg:i,splash:s}),this.events.push({to:-1,see:!0,d:["shot",t.x,t.y,n.x,n.y,r,o]})}fight(e,t){let n=Ke[e.t],i=this.gap(e,t),s=n.projectile?n.range:0.85+n.range;if(i<=s){if(e.path=null,e.px=-1,e.dir=Math.atan2(t.y-e.y,t.x-e.x),e.anim=6,e.cd<=0)if(e.cd=n.cd,n.projectile)this.shoot(e.t,e,t,n.atk,n.splash??0,n.projectile==="boulder"?1:0);else this.hurt(t,this.strike(e.t,e.o,n.atk,t),e.o)}else if(this.walkTo(e,t)&&this.gap(e,t)>s+0.6)if(e.order==="attack")this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;else e.target=0}kill(e,t){if(!this.ents.has(e.id))return;e.hp=0,this.ents.delete(e.id);let n=this.players[e.o];if(t>=0&&t!==e.o)this.players[t].stats.kills++,n.stats.lost++;if(e.k===0){this.units.splice(this.units.indexOf(e),1),this.events.push({to:-1,see:!0,d:["die",e.t,e.x,e.y,e.o]});return}this.buildings.splice(this.buildings.indexOf(e),1);let i=this.map.size;for(let s=e.ty;s<e.ty+e.size;s++)for(let r=e.tx;r<e.tx+e.size;r++)if(this.occ[s*i+r]===e.id)this.occ[s*i+r]=0,this.block[s*i+r]=0;for(let s of e.queue)this.pay(n,s.u?Ke[s.u].cost:hn[s.tech].levels[this.techLevel(n,s.tech)].cost,-1);for(let s of this.units)if(s.inside===e.id)s.x=e.x,s.y=e.y,this.release(s);if(this.events.push({to:-1,see:!0,d:["fall",e.t,e.x,e.y,e.size]}),e.t==="wonder"&&e.prog>=1)this.say(-1,"news",`Der Weihnachtsbaum von ${n.name} ist gefallen!`);if(e.t==="tc"&&n.alive&&!this.buildings.some((s)=>s.o===e.o&&s.t==="tc"&&s.prog>=1))this.defeat(n,t)}defeat(e,t=-1){if(!e.alive)return;e.alive=!1,this.say(-1,"news",t>=0?`${this.players[t].name} hat ${e.name} besiegt!`:`${e.name} hat aufgegeben`),this.say(e.i,"lost",0);for(let i of[...this.units,...this.buildings])if(i.o===e.i)this.kill(i,-1);let n=new Set(this.players.filter((i)=>i.alive).map((i)=>i.team));if(n.size<=1)this.win([...n][0]??e.team,"Alle gegnerischen Rathäuser sind gefallen")}win(e,t){if(this.winner>=0)return;this.winner=e,this.winReason=t,this.say(-1,"win",e,t)}stepUnit(e){if(e.cd>0)e.cd-=Di;if(e.inside)return;let t=Ke[e.t];switch(e.anim=0,e.order){case"move":if(this.walk(e,this.spot(e),e.gx,e.gy,!0))this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;break;case"amove":{if((this.tick+e.id)%4===0||e.target&&!this.ents.has(e.target))e.target=this.acquire(e,t.sight-1)?.id??0;let n=e.target?this.ents.get(e.target):void 0;if(n)this.fight(e,n);else if(this.walk(e,this.spot(e),e.gx,e.gy,!0))this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;break}case"attack":{let n=this.ents.get(e.target),i=n&&(n.k===1||this.vis[e.o][(n.y|0)*this.map.size+(n.x|0)]);if(n&&i)this.fight(e,n);else this.setOrder(e,t.military?"amove":"idle"),e.gx=e.hx=e.x,e.gy=e.hy=e.y;break}case"idle":{if(!t.military||e.t==="scout")break;if((this.tick+e.id)%5===0)e.target=this.acquire(e,t.sight-1)?.id??0;let n=e.target?this.ents.get(e.target):void 0,i=Math.hypot(e.x-e.hx,e.y-e.hy);if(n&&i<11)this.fight(e,n);else if(i>1.6){let{hx:s,hy:r}=e;this.setOrder(e,i>6?"move":"amove"),e.gx=s,e.gy=r}break}case"gather":this.stepGather(e);break;case"build":this.stepBuild(e);break;case"shelter":{let n=this.building(e.target);if(!n){this.release(e);break}if(this.gap(e,n)<co){if(n.held<20)n.held++,e.inside=n.id}else this.walkTo(e,n);break}}}spot(e){let t=Math.floor(e.gx),n=Math.floor(e.gy);return{x0:t,y0:n,x1:t,y1:n}}stepGather(e){let t=this.players[e.o];if(e.back){let l=this.nearestOwn(e.o,e.x,e.y,(c)=>!!Xe[c.t].drop&&c.prog>=1);if(!l){this.setOrder(e,"idle");return}if(this.gap(e,l)<=co)t[e.ck]+=e.carry,t.stats.gathered+=e.carry,e.carry=0,e.back=!1,e.path=null,e.px=-1;else{this.walkTo(e,l);return}}let n=this.ents.get(e.target);if(!n||n.k===1&&(n.t!=="farm"||n.o!==e.o)||n.k===0||n.k===3||n.workers>this.slots(n)&&this.gap(e,n)>1.2){let l=e.job;if(!l){this.setOrder(e,"idle");return}let c=this.findNode(l,e.x,e.y,13,e.o)??(l==="food"?this.findFarm(e):null);if(c)e.target=c.id,c.workers++,e.path=null,e.px=-1,n=c;else if(e.carry>0){e.back=!0,e.target=0;return}else if(!this.assignJob(e,l)){this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;return}else return}let s=n,r=s.k===2?mi[s.t].kind:"food";if((s.k===1?Math.max(Math.abs(e.x-s.x),Math.abs(e.y-s.y))-0.9:this.gap(e,s)-co)>0){if(this.walkTo(e,s)&&this.gap(e,s)>1.1)e.target=0;return}if(e.path=null,e.px=-1,e.ck!==r)e.ck=r,e.carry=0;e.dir=s.k===1?e.dir+0.012:Math.atan2(s.y-e.y,s.x-e.x),e.anim=s.k===1||s.t==="bush"?3:s.t==="tree"?2:4;let o=(s.k===1?Co.farm:Co[r])*(1+0.2*t.tools)*Di;if(e.carry+=o,s.k===2){if(s.amt-=o,s.amt<=0)this.removeNode(s)}if(e.carry>=Yr)e.carry=Yr,e.back=!0}removeNode(e){this.ents.delete(e.id),this.nodes.splice(this.nodes.indexOf(e),1);let t=e.ty*this.map.size+e.tx;this.occ[t]=0,this.block[t]=0,this.gone.push(e.id)}stepBuild(e){let t=this.building(e.target);if(!t||t.prog>=1&&t.hp>=t.mhp){this.afterBuild(e,t);return}if(this.gap(e,t)>co){if(this.walkTo(e,t)&&this.gap(e,t)>1.1)this.afterBuild(e,void 0);return}e.path=null,e.px=-1,e.dir=Math.atan2(t.y-e.y,t.x-e.x),e.anim=5,t.builders++;let n=(t.builders===1?1:0.6)*Di/Xe[t.t].time;if(t.prog<1){if(t.prog+=n,t.hp=Math.min(t.mhp,t.hp+t.mhp*0.9*n),t.prog>=1)this.complete(t)}else t.hp=Math.min(t.mhp,t.hp+t.mhp*n*0.7)}complete(e){if(e.prog=1,e.since=this.time,this.say(e.o,"built",e.t,e.x,e.y),e.t==="wonder")this.say(-1,"wonder",e.o,e.x,e.y)}afterBuild(e,t){let{saved:n,savedJob:i}=e,s=t?.x??e.x,r=t?.y??e.y;if(this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y,e.saved=0,e.savedJob=null,t?.t==="farm"&&t.workers===0){t.workers++,e.order="gather",e.target=t.id,e.job="food";return}let a=this.nearestOwn(e.o,s,r,(o)=>o.prog<1&&Math.hypot(o.x-s,o.y-r)<12);if(a){e.order="build",e.target=a.id,e.saved=n,e.savedJob=i;return}if(t&&(t.t==="depot"||t.t==="tc")){let o=null,l=8;for(let c of["gold","wood","food"]){let u=this.findNode(c,t.x,t.y,l,e.o);if(u)o=u,l=Math.hypot(u.x-t.x,u.y-t.y)}if(o){o.workers++,e.order="gather",e.target=o.id,e.job=mi[o.t].kind;return}}if(i)e.order="gather",e.target=n,e.job=i}stepBuilding(e){let t=Xe[e.t],n=this.players[e.o];if(e.builders=0,e.prog<1)return;if(t.atk&&t.range){if(e.cd-=Di,e.cd<=0){let s=null,r=t.range+e.size/2;if(this.near(e.x,e.y,r,(a)=>{if(!this.enemy(e.o,a.o))return;let o=Math.hypot(a.x-e.x,a.y-e.y);if(o<r)r=o,s=a}),s){e.cd=1.7;let a=1+Math.min(6,Math.floor(e.held/2));for(let o=0;o<a;o++)this.shoot("building",{id:e.id,x:e.x,y:e.y,o:e.o},s,t.atk+n.age,0,0)}else e.cd=0.3}}if(!e.queue.length&&e.auto&&this.canPay(n,Ke[e.auto].cost)&&n.age>=Ke[e.auto].age&&n.pop<n.cap){let s=Ke[e.auto];this.pay(n,s.cost),e.queue.push({u:e.auto,left:s.time,total:s.time})}let i=e.queue[0];if(!i)return;if(i.left>0)i.left-=Di;if(i.left>0)return;if(i.u){if(n.pop+Ke[i.u].pop>n.cap){if(this.tick%100===0)this.say(e.o,"warn",n.cap>=ps?"Höchstgrenze erreicht":"Kein Platz mehr: Baue Häuser!");return}this.spawn(e,i.u)}else if(i.tech)if(i.tech==="age")n.age++,this.say(-1,"age",e.o,n.age,`${n.name} erreicht die ${Rn[n.age]}`);else n[i.tech]++,this.say(e.o,"tech",`${hn[i.tech].name} verbessert`);e.queue.shift()}spawn(e,t){let n=e.rally?.x??this.map.size/2,i=e.rally?.y??this.map.size/2,s=Math.atan2(i-e.y,n-e.x),r=this.addUnit(t,e.o,e.x+Math.cos(s)*(e.size*0.72+0.4),e.y+Math.sin(s)*(e.size*0.72+0.4));if(this.players[e.o].pop+=Ke[t].pop,t==="villager"&&e.rallyRes){this.assignJob(r,e.rallyRes);return}if(e.rally){let a=e.rally.n?this.ents.get(e.rally.n):void 0;if(a)this.orderTarget(e.o,[r],a.id);else if(e.rally.n&&t==="villager"&&this.findNode("wood",e.rally.x,e.rally.y,6,e.o))this.orderTarget(e.o,[r],this.findNode("wood",e.rally.x,e.rally.y,6,e.o).id);else this.groupMove([r],e.rally.x+(this.rand()-0.5)*1.5,e.rally.y+(this.rand()-0.5)*1.5,!0)}}countPop(){for(let e of this.players)e.pop=0,e.cap=0;for(let e of this.units)this.players[e.o].pop+=Ke[e.t].pop;for(let e of this.buildings)if(e.prog>=1)this.players[e.o].cap+=Xe[e.t].pop??0;for(let e of this.players)e.cap=Math.min(ps,e.cap)}vision(){let e=this.map.size,t=new Map;this.players.forEach((i,s)=>{let r=t.get(i.team);if(r!==void 0)this.vis[s]=this.vis[r],this.explored[s]=this.explored[r];else t.set(i.team,s),this.vis[s].fill(0)});let n=(i,s,r,a)=>{let o=this.vis[i],l=this.explored[i],c=Math.max(0,Math.ceil(r-a-0.5)),u=Math.min(e-1,Math.floor(r+a-0.5));for(let h=c;h<=u;h++){let d=h+0.5-r,f=Math.sqrt(Math.max(0,a*a-d*d)),x=Math.max(0,Math.ceil(s-f-0.5)),y=Math.min(e-1,Math.floor(s+f-0.5));if(y>=x)o.fill(1,h*e+x,h*e+y+1),l.fill(1,h*e+x,h*e+y+1)}};for(let i of this.units)n(i.o,i.x,i.y,Ke[i.t].sight);for(let i of this.buildings)if(n(i.o,i.x,i.y,(i.prog<1?3:Xe[i.t].sight)+i.size/2),i.t==="wonder"&&i.prog>=1)this.players.forEach((s,r)=>n(r,i.x,i.y,3))}dropGifts(){let e=this.map.size/2,t=this.rand()*6.28,n=this.players.length<=2?3:4;for(let i=0;i<n;i++){let s=3+this.rand()*this.map.size*0.13,r=t+i/n*6.28,a=this.nearestFree(e+Math.cos(r)*s,e+Math.sin(r)*s),o={k:3,id:this.nextId++,o:-1,x:a.x,y:a.y,until:this.time+Bh,hp:1};this.ents.set(o.id,o),this.gifts.push(o)}this.say(-1,"sleigh",e,e,t)}openGift(e,t){let n=this.players[t.o];n.stats.gifts++;let i=100+n.age*40,s=Math.floor(this.rand()*6),r;if(s===0)n.food+=i,r=`${i} Nahrung`;else if(s===1)n.wood+=i,r=`${i} Holz`;else if(s===2)n.gold+=i,r=`${i} Gold`;else if(s===3)n.food+=80,n.wood+=80,n.gold+=80,r="je 80 von allem";else if(s===4&&n.pop<ps-2){let a=n.age>=2?"knight":"spear";for(let o=0;o<2;o++)this.addUnit(a,t.o,e.x+o*0.6,e.y);r=n.age>=2?"zwei Ritter":"zwei Speerträger"}else{for(let a of this.units)if(a.o===t.o)a.hp=a.mhp;n.gold+=60,r="Plätzchen: alle geheilt, dazu 60 Gold"}this.say(t.o,"gift",r,e.x,e.y);for(let a of this.players)if(a.i!==t.o)this.say(a.i,"chat",t.o,"hat ein Geschenk geschnappt")}step(){if(this.tick++,this.pathBudget=30,this.winner>=0)return;this.countWorkers(),this.rebucket();for(let t of[...this.units])if(t.hp>0)this.stepUnit(t);this.separate();for(let t of[...this.buildings])if(t.hp>0)this.stepBuilding(t);let e=this.time;if(this.shots.length){let t=this.shots.filter((n)=>n.at<=e);this.shots=this.shots.filter((n)=>n.at>e);for(let n of t){let i=this.ents.get(n.target);if(n.splash){let s=new Set;if(this.near(n.x,n.y,n.splash,(r)=>{if(this.enemy(n.o,r.o)&&Math.hypot(r.x-n.x,r.y-n.y)<=n.splash)s.add(r)}),i?.k===1)s.add(i);for(let r of s)this.hurt(r,this.strike(n.ut,n.o,n.dmg*(r.k===0?0.7:1),r),n.o)}else if(i&&(i.k===0||i.k===1)&&!(i.k===0&&i.inside))this.hurt(i,this.strike(n.ut,n.o,n.dmg,i),n.o)}}if(e>=this.nextGift)this.nextGift=e+Oh,this.dropGifts();for(let t of[...this.gifts]){let n=null;if(this.near(t.x,t.y,1,(i)=>{if(!n&&Math.hypot(i.x-t.x,i.y-t.y)<0.95)n=i}),n)this.openGift(t,n);if(n||e>t.until)this.gifts.splice(this.gifts.indexOf(t),1),this.ents.delete(t.id)}for(let t of this.buildings)if(t.t==="wonder"&&t.prog>=1&&e-t.since>=ms)this.win(this.players[t.o].team,`${this.players[t.o].name} hat den Weihnachtsbaum verteidigt`);if(this.countPop(),this.tick%3===0)this.vision()}}var jc=Object.keys(Ke),Ci=Object.keys(Xe),Af=["tree","bush","mine"],Uy=25000,Rf=5,Fy=new Set(["chat","news","age","sleigh","wonder","win"]),Oy=16,By=5;class Qc{code;seats=[];clients=new Map;game=null;bots=[];paused=!1;emptySince=Date.now();scenery=!1;standIns=new Map;met=[];spotted=new Set;open=!1;constructor(e){this.code=e}join(e,t,n,i){this.emptySince=null;let s={pid:e,send:i,watch:n,known:new Map,synced:!1};this.clients.set(e,s);let r=this.seats.find((a)=>a.pid===e);if(r){if(r.on=!0,t)r.name=t}else if(!n&&!this.game){if(this.seats.length>=Ys){let a=this.seats.findIndex((o)=>o.bot);if(a>=0)this.seats.splice(a,1)}if(this.seats.length<Ys)r={pid:e,name:t||`Spieler ${this.seats.length+1}`,color:this.freeColor(),team:this.freeTeam(),bot:0,on:!0,offAt:0},this.seats.push(r)}if(this.game)this.sync(s);this.lobby()}leave(e,t){let n=this.clients.get(e);if(!n||t&&n.send!==t)return;this.clients.delete(e);let i=this.seats.findIndex((s)=>s.pid===e);if(i>=0)this.seats[i].on=!1,this.seats[i].offAt=Date.now();if(this.clients.size===0)this.emptySince=Date.now();this.lobby()}freeColor(){for(let e=0;e<6;e++)if(!this.seats.some((t)=>t.color===e))return e;return 0}freeTeam(){for(let e=0;e<6;e++)if(!this.seats.some((t)=>t.team===e))return e;return 0}boss(){return(this.seats.find((e)=>e.pid&&e.on)??this.seats.find((e)=>e.pid))?.pid??null}lobby(){let e=this.boss();for(let t of this.clients.values()){let n={t:"lobby",code:this.code,you:this.seats.findIndex((i)=>i.pid===t.pid),boss:t.pid===e,phase:this.game?"game":"lobby",seats:this.seats.map(({name:i,color:s,team:r,bot:a,on:o})=>({name:i,color:s,team:r,bot:a,on:o||a>0})),watchers:[...this.clients.values()].filter((i)=>i.watch).length};t.send(JSON.stringify(n))}}receive(e,t){let n;try{n=JSON.parse(t)}catch{return}if(!n||typeof n!=="object")return;let i=this.clients.get(e);if(!i)return;let s=this.seats.findIndex((a)=>a.pid===e),r=this.boss()===e;switch(n.t){case"ping":i.send(JSON.stringify({t:"pong",at:n.at}));return;case"cmd":if(this.game&&s>=0&&!this.paused&&n.cmd&&typeof n.cmd==="object")try{this.game.command(s,n.cmd)}catch(a){console.error("Ungültiger Befehl",a)}return;case"shout":if(s>=0&&Zs[Number(n.i)])this.game?.events.push({to:-1,d:["chat",s,Zs[Number(n.i)]]});return;case"pause":if(this.game&&s>=0&&this.game.winner<0)this.paused=!this.paused,this.game.events.push({to:-1,d:["chat",s,this.paused?"macht Pause":"spielt weiter"]}),this.flush();return;case"again":if(r&&this.game&&this.game.winner>=0)this.endGame();return}if(this.game)return;if(n.t==="me"&&s>=0){let a=this.seats[s];if(typeof n.name==="string"&&n.name.trim())a.name=n.name.trim().slice(0,14);if(n.color==="next"){let o=a.color;do o=(o+1)%6;while(o!==a.color&&this.seats.some((l)=>l!==a&&l.color===o));a.color=o}if(n.team==="next")a.team=(a.team+1)%Math.max(2,this.seats.length)}if(r){let a=Number(n.i),o=this.seats[a];if(n.t==="bot+"&&this.seats.length<Ys){let l=["Schneekönigin","Knecht Ruprecht","Nussknacker","Frau Holle","Krampus","Zimtstern"].filter((c)=>!this.seats.some((u)=>u.name===c));this.seats.push({pid:null,name:l[0]??"Computer",color:this.freeColor(),team:this.freeTeam(),bot:kh,on:!0,offAt:0})}else if(n.t==="bot"&&o?.bot)o.bot=o.bot%(Zr.length-1)+1;else if(n.t==="kick"&&o&&o.pid!==e)this.seats.splice(a,1);else if(n.t==="team"&&o)o.team=(o.team+1)%Math.max(2,this.seats.length);else if(n.t==="start"){let l=this.start();if(l)i.send(JSON.stringify({t:"err",msg:l}));return}}this.lobby()}start(e=Math.random()*1e9|0){if(this.seats=this.seats.filter((t)=>t.bot||t.on),this.seats.length<2)return"Es fehlt ein Gegner. Füge einen Computer hinzu oder warte auf Mitspieler.";if(new Set(this.seats.map((t)=>t.team)).size<2)return"Alle sind im selben Team. Ändere mindestens ein Team.";this.game=new Kc(this.seats.map((t)=>({name:t.name,team:t.team,color:t.color,bot:t.bot})),e),this.bots=this.seats.flatMap((t,n)=>t.bot?[new lo(this.game,n,t.bot)]:[]),this.standIns.clear(),this.paused=!1,this.met=this.seats.map(()=>new Set),this.spotted.clear(),this.open=!1;for(let t of this.clients.values())this.sync(t);return this.lobby(),null}endGame(){this.game=null,this.bots=[],this.seats=this.seats.filter((e)=>e.bot||e.on);for(let e of this.clients.values())if(e.known.clear(),e.synced=!1,!e.watch&&!this.seats.some((t)=>t.pid===e.pid)&&this.seats.length<Ys)this.seats.push({pid:e.pid,name:`Spieler ${this.seats.length+1}`,color:this.freeColor(),team:this.freeTeam(),bot:0,on:!0,offAt:0});this.lobby()}sync(e){let t=this.game;e.known.clear(),e.synced=!0;let n=this.seats.findIndex((s)=>s.pid===e.pid);if(n<0&&!this.scenery)return this.screen(e,[]);let i={t:"start",you:n,size:t.map.size,seed:t.map.seed,terrain:t.map.terrain.join(""),starts:t.map.starts,nodes:t.nodes.map((s)=>[s.id,Af.indexOf(s.t),s.tx,s.ty]),players:t.players.map(({name:s,color:r,team:a,bot:o})=>({name:s,color:r,team:a,bot:o})),explored:n>=0?t.explored[n].join(""):""};e.send(JSON.stringify(i))}tick(){let e=this.game;if(!e||this.paused)return;for(let n of this.bots)n.step();let t=Date.now();this.seats.forEach((n,i)=>{if(!n.pid)return;if(n.on)this.standIns.delete(i);else if(t-n.offAt>Uy){let s=this.standIns.get(i);if(!s)s=new lo(e,i,zh),this.standIns.set(i,s),e.events.push({to:-1,d:["news",`${n.name} ist weg, der Computer übernimmt`]});s.step()}}),e.step(),this.flush()}discover(){let e=this.game,t=e.map.size;e.players.forEach((s,r)=>{if(!s.alive)return;for(let a of e.buildings){if(e.ally(r,a.o)||this.met[r].has(a.o)&&this.spotted.has(a.id))continue;for(let o=a.ty;o<a.ty+a.size;o++)for(let l=a.tx;l<a.tx+a.size;l++)if(e.vis[r][o*t+l])this.met[r].add(a.o),this.spotted.add(a.id)}});let n=e.players.map((s,r)=>r).filter((s)=>e.players[s].alive),i=n.filter((s)=>this.seats[s].pid);this.open||=e.winner>=0||(i.length?i:n).every((s)=>n.every((r)=>e.ally(s,r)||this.met[s].has(r)))}screen(e,t){let n=this.game,i=n.buildings.find((r)=>r.t==="wonder"&&r.prog>=1),s={t:"tv",k:n.tick,pause:this.paused,size:n.map.size,open:this.open,v:t,b:[],a:[],players:n.players.map(({name:r,color:a,team:o,bot:l})=>({name:r,color:a,team:o,bot:l})),pl:this.stats(),met:this.seats.map((r,a)=>r.pid?[...this.met[a]]:null),wonder:i?[i.o,Math.max(0,Math.ceil(ms-(n.time-i.since)))]:null};if(this.open){let r=[...n.map.terrain].map(String);for(let l of n.nodes)r[l.ty*n.map.size+l.tx]=String(Af.indexOf(l.t)+2);let a=r.join("");if(e.known.get("map")!==a)e.known.set("map",a),s.map=a;let o=n.buildings.filter((l)=>this.spotted.has(l.id));s.b=n.buildings.filter((l)=>n.winner>=0||o.some((c)=>c.o===l.o&&Math.hypot(c.x-l.x,c.y-l.y)<Oy)).map((l)=>[Ci.indexOf(l.t),l.o,l.tx,l.ty,Math.floor(l.prog*100)]),s.a=this.troops()}e.send(JSON.stringify(s))}troops(){let e=this.game,t=(i)=>e.winner>=0||e.players.some((s,r)=>s.alive&&!e.ally(r,i.o)&&e.vis[r][(i.y|0)*e.map.size+(i.x|0)]===1),n=[];for(let i of e.units){if(i.inside||i.t==="scout"||!Ke[i.t].military||!t(i))continue;let s=n.filter((r)=>r.o===i.o&&r.list.some((a)=>Math.hypot(a.x-i.x,a.y-i.y)<By));if(s.length)n=n.filter((r)=>!s.includes(r));n.push({id:Math.min(i.id,...s.map((r)=>r.id)),o:i.o,list:[i,...s.flatMap((r)=>r.list)]})}return n.map(({id:i,o:s,list:r})=>{let a=(u,h=r)=>h.reduce((d,f)=>d+u(f),0)/h.length,o=r.filter((u)=>u.anim===1),l=o.length*2>r.length?Math.atan2(a((u)=>Math.sin(u.dir),o),a((u)=>Math.cos(u.dir),o)):null,c=(u)=>Math.round(u*100)/100;return[i,s,c(a((u)=>u.x)),c(a((u)=>u.y)),r.length,l===null?-1:c((l+2*Math.PI)%(2*Math.PI)),r.some((u)=>u.anim===6)?1:0]})}stats(){return this.game.players.map((e)=>[e.age,e.alive?1:0,e.pop,Math.round(e.stats.gathered),e.stats.kills,e.stats.lost,e.stats.gifts])}flush(){let e=this.game;if(e.tick%Rf===0||e.winner>=0)this.discover();let t=e.map.size,n=new Map,i=new Map;for(let o of e.units){if(o.inside)continue;let l=[o.id,0,jc.indexOf(o.t),o.o,Math.round(o.x*32),Math.round(o.y*32),Math.ceil(o.hp/o.mhp*100),o.anim,(Math.round(o.dir/6.2832*64)%64+64)%64,o.carry>=3?o.ck==="food"?1:o.ck==="wood"?2:3:0];i.set(o.id,l),n.set(o.id,l.join())}for(let o of e.buildings){let l=[o.id,1,Ci.indexOf(o.t),o.o,o.tx,o.ty,Math.ceil(o.hp/o.mhp*100),Math.floor(o.prog*100),e.players[o.o].age,o.queue.length?1:0];i.set(o.id,l),n.set(o.id,l.join())}for(let o of e.gifts){let l=[o.id,3,0,-1,Math.round(o.x*32),Math.round(o.y*32)];i.set(o.id,l),n.set(o.id,l.join())}let{events:s,gone:r}=e;e.events=[],e.gone=[];let a=this.stats();for(let o of this.clients.values()){if(!o.synced)continue;let l=this.seats.findIndex((_)=>_.pid===o.pid);if(l<0&&!this.scenery){let _=s.filter((T)=>T.to===-1&&Fy.has(T.d[0])).map((T)=>T.d);if(_.length||this.paused||e.tick%Rf===0)this.screen(o,_);continue}let u=l<0||e.winner>=0||!e.players[l].alive?null:e.vis[l],h=[],d=[],f=(_,T)=>!u||u[(T|0)*t+(_|0)]===1,x=(_)=>{if(!u||e.ally(l,_.o))return!0;for(let T=_.ty;T<_.ty+_.size;T++)for(let E=_.tx;E<_.tx+_.size;E++)if(u[T*t+E])return!0;return!1},y=new Set,p=(_)=>{let T=String(_),E=n.get(_);if(y.add(T),o.known.get(T)!==E)o.known.set(T,E),h.push(i.get(_))};for(let _ of e.units)if(!_.inside&&(e.ally(l,_.o)||f(_.x,_.y)))p(_.id);for(let _ of e.gifts)p(_.id);for(let _ of e.buildings)if(x(_))p(_.id);else if(o.known.has(String(_.id)))y.add(String(_.id));for(let[_,T]of o.known){if(y.has(_)||_[0]==="b")continue;let E=T.split(",");if(E[1]==="1"&&u){let g=Xe[Ci[Number(E[2])]].size,v=!1;for(let R=0;R<g;R++)for(let I=0;I<g;I++)if(u[(Number(E[5])+R)*t+Number(E[4])+I])v=!0;if(!v)continue}o.known.delete(_),d.push(Number(_))}let m=[];if(l>=0)for(let _ of e.buildings){if(_.o!==l)continue;let T=[_.id,_.queue.map((v)=>[v.u??v.tech,Math.round((1-v.left/v.total)*50)*2]),_.rally?[_.rally.x,_.rally.y]:0,_.rallyRes??0,_.auto??0,_.held],E="b"+_.id,g=JSON.stringify(T);if(o.known.get(E)!==g)o.known.set(E,g),m.push(T)}let b=l>=0?e.players[l]:null,M={t:"s",k:e.tick,e:h,r:d,n:r,b:m,pl:a,pause:this.paused,v:s.filter((_)=>(_.to===-1||_.to===l)&&(!_.see||f(Number(_.d[_.d[0]==="shot"?1:2]),Number(_.d[_.d[0]==="shot"?2:3]))||_.d[0]==="shot"&&f(Number(_.d[3]),Number(_.d[4])))).map((_)=>_.d),me:b?[Math.floor(b.food),Math.floor(b.wood),Math.floor(b.gold),b.pop,b.cap,b.age,b.tools,b.weapons,b.armor,b.bell?1:0]:void 0};o.send(JSON.stringify(M))}}}var ho=1000/pi;function ky(e,t){try{let n=localStorage.getItem(e);if(n)return n;let i=t();return localStorage.setItem(e,i),i}catch{return t()}}var zy=()=>Array.from({length:12},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),Cf=ky("wr-pid",zy),eh=()=>Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random()*32|0]).join("");function If(e,t,n,i,s){let r=null,a=!1,o=0,l=()=>`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/winterreich?${new URLSearchParams({room:e,pid:n?"tv"+Cf:Cf,name:t,watch:n?"1":"0"})}`,c=()=>{if(clearTimeout(o),a)return;r=new WebSocket(l()),r.onopen=()=>s(!0),r.onmessage=(h)=>i(JSON.parse(h.data)),r.onclose=()=>{if(a)return;s(!1),o=setTimeout(c,1200)}},u=()=>{if(!document.hidden&&r&&r.readyState>1)c()};return document.addEventListener("visibilitychange",u),c(),{local:!1,send:(h)=>{if(r?.readyState===1)r.send(JSON.stringify(h))},close:()=>{a=!0,clearTimeout(o),document.removeEventListener("visibilitychange",u),r?.close()}}}function th(e,t,n){let i=new Qc("SOLO");i.scenery=t,i.join("me",e,t,(a)=>n(JSON.parse(a)));let s=performance.now(),r=setInterval(()=>{let a=performance.now();if(a-s>1000)s=a-ho;while(a-s>=ho)s+=ho,i.tick()},25);return{local:!0,host:i,send:(a)=>i.receive("me",JSON.stringify(a)),close:()=>clearInterval(r)}}var uo=new We,Pf=new ht,Hy=new pn,Lf=new bn;class Zn{pos=[];col=[];mat=[];part=[];add(e,t,n=0,i=0,s=0,r={}){let o=(e.index?e.toNonIndexed():e).getAttribute("position");Lf.set(...r.rot??[0,0,0]),Pf.compose(new D(n,i,s),Hy.setFromEuler(Lf),new D(...r.s??[1,1,1]));let l=new D;uo.set(t);let c=1;for(let u=0;u<o.count;u++){if(l.fromBufferAttribute(o,u).applyMatrix4(Pf),r.jitter&&u%3===0)c=1+Math.sin(u*12.9+n*7+s*3)*0.5*r.jitter;this.pos.push(l.x,l.y,l.z),this.col.push(uo.r*c,uo.g*c,uo.b*c),this.mat.push(r.team??0,r.glow??0);let h=r.pivot??[0,0,0];this.part.push(h[0],h[1],h[2],r.part??0)}return this}box(e,t,n,i,s,r,a,o){return this.add(new Ei(e,t,n),i,s,r,a,o)}cyl(e,t,n,i,s,r,a,o,l){return this.add(new Ai(e,t,n,i),s,r,a,o,l)}cone(e,t,n,i,s,r,a,o){return this.add(new Mr(e,t,n),i,s,r,a,o)}ball(e,t,n,i,s,r){return this.add(new Rr(e,7,5),t,n,i,s,r)}rock(e,t,n,i,s,r){return this.add(new Sr(e,0),t,n,i,s,r)}gable(e,t,n,i,s,r,a,o){let l=new Tr([new ae(-t/2,0),new ae(t/2,0),new ae(0,n)]),c=new Er(l,{depth:e,bevelEnabled:!1});return c.translate(0,0,-e/2),c.rotateY(Math.PI/2),this.add(c,i,s,r,a,o)}roof(e,t,n,i,s,r,a,o=0,l=0.62){let c=[0,o?Math.PI/2:0,0];this.gable(e,t,n,i,s,r,a,{rot:c,team:1,jitter:0.14});let u=n*l;return this.gable(e+0.08,t*l+0.1,u+0.09,"#f7fbff",s,r+n-u,a,{rot:c}),this}walls(e,t,n,i,s,r,a,o="#5a3a22"){this.box(e,t,n,i,s,r+t/2,a);for(let l of[-1,1])for(let c of[-1,1])this.box(0.09,t,0.09,o,s+l*e/2,r+t/2,a+c*n/2);return this.box(e+0.06,0.08,n+0.06,o,s,r+t,a),this.box(e+0.05,0.07,n+0.05,o,s,r+t*0.45,a),this}window(e,t,n,i,s=0.2){return this.box(i==="x"?0.05:s,s*1.2,i==="x"?s:0.05,"#ffc85a",e,t,n,{glow:0.9}),this.box(i==="x"?0.09:s+0.08,0.05,i==="x"?s+0.08:0.09,"#f7fbff",e,t-s*0.68,n)}flag(e,t,n,i,s=1){return this.cyl(0.025,0.03,i,5,"#7a5836",e,t+i/2,n),this.box(0.42*s,0.26*s,0.03,"#ffffff",e+0.22*s,t+i-0.15*s,n,{team:1}),this.ball(0.045,"#f4c542",e,t+i,n)}build(){let e=new wt;return e.setAttribute("position",new dt(this.pos,3)),e.setAttribute("color",new dt(this.col,3)),e.setAttribute("aMat",new dt(this.mat,2)),e.setAttribute("aPart",new dt(this.part,4)),e.computeVertexNormals(),e}}var Gy="#c99a78",Nf="#5e4128",Wy="#33241a",nh="#e8eef7",Ws="#c9973a";function fo(e,t,n,i,s,r){e.box(s,s*0.8,s,r,t,n+s*0.4,i).box(s*1.08,s*0.18,s*1.08,r,t,n+s*0.78,i),e.box(s*0.2,s*0.9,s*1.1,"#fff3cf",t,n+s*0.45,i).box(s*1.1,s*0.9,s*0.2,"#fff3cf",t,n+s*0.45,i);for(let a of[-1,1])e.ball(s*0.17,"#fff3cf",t+a*s*0.16,n+s*1,i,{s:[1.2,0.8,0.6]})}var Df=()=>{let e=new Zn;return fo(e,0,0,0,0.75,"#e0283f"),e};function Uf(){let e=new Zn;for(let t of[-0.5,0.5])for(let n of[-0.5,0.5])e.box(0.03,1,0.03,"#b98d54",t,0.5,n);for(let t of[0.35,0.75])for(let n of[-0.5,0.5])e.box(1,0.02,0.03,"#a8753f",0,t,n).box(0.03,0.02,1,"#a8753f",n,t,0);for(let t of[-0.5,0.5])e.box(1.05,0.018,0.02,"#a8753f",0,0.5,t,{rot:[0,0,0.4]});return e}function Ff(){let e=new Zn;e.box(1.5,0.45,0.85,"#c22338",-1.1,0.5,0).box(0.25,0.75,0.85,"#c22338",-1.8,0.8,0).box(0.2,0.3,0.85,"#c22338",-0.35,0.8,0,{rot:[0,0,-0.4]}),e.box(1.6,0.06,0.92,Ws,-1.1,0.74,0);for(let t of[-0.36,0.36])e.box(2,0.06,0.07,Ws,-1,0.1,t).box(0.06,0.24,0.05,Ws,-0.6,0.2,t).box(0.06,0.24,0.05,Ws,-1.6,0.2,t);fo(e,-1.55,0.72,0.18,0.4,"#2f8a55"),fo(e,-1.5,0.72,-0.2,0.36,"#2f6fe0"),e.ball(0.34,"#8f6238",-1.7,1.15,0),e.cyl(0.18,0.28,0.5,8,"#d3263b",-0.85,1,0).ball(0.18,Gy,-0.83,1.36,0).ball(0.17,nh,-0.75,1.25,0).cone(0.18,0.38,8,"#d3263b",-0.88,1.62,0,{rot:[0,0,0.3]}).cyl(0.2,0.2,0.07,8,nh,-0.84,1.45,0).ball(0.07,nh,-0.98,1.8,0);for(let[t,n]of[[0.8,0.28],[0.8,-0.28],[2,0.28],[2,-0.28]]){e.box(0.72,0.28,0.24,"#8b6240",t,0.75,n).box(0.16,0.36,0.15,"#8b6240",t+0.38,0.98,n,{rot:[0,0,-0.5]}).box(0.28,0.15,0.15,"#8b6240",t+0.54,1.12,n),e.box(0.1,0.3,0.26,"#d3263b",t+0.12,0.75,n);for(let i of[-1,1])e.box(0.03,0.32,0.03,"#caa777",t+0.45,1.34,n+i*0.09,{rot:[i*0.4,0,0.3]});e.box(0.09,0.36,0.09,"#8b6240",t+0.32,0.5,n,{rot:[0,0,0.9]}).box(0.09,0.36,0.09,"#8b6240",t-0.32,0.5,n,{rot:[0,0,-0.8]})}e.ball(0.07,"#ff3b3b",2.72,1.13,0.28,{glow:1.4});for(let t of[-0.12,0.12])e.box(2.6,0.02,0.02,Wy,0.9,0.85,t);return e}function Of(){let e=new Zn().cyl(0.03,0.04,2.1,6,Nf,0,1.05,0).box(0.05,0.05,0.62,Nf,0.03,1.98,0).ball(0.06,Ws,0,2.13,0);for(let t=0;t<5;t++)e.box(0.03,0.2,0.5-(t===4?0.14:0),"#ffffff",0.06+Math.sin(t*1.1)*0.02,1.85-t*0.19,0,{team:1});for(let t=0;t<3;t++)e.box(0.04,0.09,0.09,Ws,0.075,1.72-t*0.24,0,{rot:[0.78,0,0]});return e}function Bf(e){let t=new Zn,n=["#ff5a3c","#ffc24a","#ffe9b0","#ff8a3c"];for(let i=0;i<90;i++){let s=(i+0.5)/90,r=e*(0.1+s*0.82),a=e*0.165*(1-s)**0.8+0.05,o=i*2.39996;t.ball(0.075+i%3*0.02,n[i%4],Math.cos(o)*a,r,Math.sin(o)*a,{glow:1.8})}for(let i=0;i<5;i++){let s=i/5*6.283+1.57;t.cone(0.13,0.5,4,"#ffd76a",0,e+Math.sin(s)*0.22,Math.cos(s)*-0.22,{rot:[s-1.57,0,0],glow:2.2})}for(let[i,s,r,a]of[[1.25,1.1,0.42,"#8f1f2a"],[0.75,1.4,0.32,"#27406f"],[-1.2,1.15,0.38,"#2d5a3c"],[1.4,0.2,0.3,"#8a6a2a"]])fo(t,i,0,s,r,a);return t}function kf(){let e=new Zn().cyl(0.36,0.26,0.32,12,"#a9773f",0,0.16,0,{jitter:0.3}).cyl(0.38,0.38,0.05,12,"#6e4823",0,0.32,0);for(let t=0;t<13;t++)e.ball(0.11,t%3?"#c01f2b":"#e2473a",Math.cos(t*2.4)*0.075*Math.sqrt(t),0.42-t*0.006,Math.sin(t*2.4)*0.075*Math.sqrt(t),{glow:0.12});return e}function zf(){let e=new Zn;for(let[t,n]of[[0.11,-0.22],[0.11,0],[0.11,0.22],[0.3,-0.11],[0.3,0.11],[0.48,0]])e.cyl(0.11,0.11,0.85,8,"#6b4526",0,t,n,{rot:[0,0,Math.PI/2],jitter:0.25}).cyl(0.085,0.085,0.87,8,"#d6a566",0,t,n,{rot:[0,0,Math.PI/2]});return e}function Hf(){let e=new Zn;for(let[t,n,i,s]of[[0,0.16,0,0.27],[0.3,0.12,0.1,0.18],[-0.28,0.12,0.14,0.2],[0.05,0.12,0.32,0.17],[0.06,0.4,0.02,0.18],[-0.16,0.3,0.2,0.13]])e.rock(s,"#f0a92a",t,n,i,{glow:0.22,jitter:0.3});return e}var Gf={tc:2.9,house:1.6,depot:1.8,farm:0.4,barracks:2,range:2,stable:1.8,workshop:1.9,smithy:1.9,tower:3.8,wonder:8.2};var Vy=`
attribute vec2 aMat;
attribute vec4 aPart;
attribute vec3 iTeam;
attribute vec4 iAnim; // Schrittphase, Gehstärke, Aktion (0..1, <0 = keine), Code (Werkzeug + 4*Traglast)
varying vec2 vMat;
varying float vBuild;
varying vec3 vWorld;
uniform float uBuilding;
float partAngle(float k) {
  float s = sin(iAnim.x), w = iAnim.y;
  if (k == 1. || k == 5.) return s * .75 * w;
  if (k == 2. || k == 6.) return -s * .75 * w;
  if (k == 4.) return iAnim.z >= 0. && w < .1 ? .9 : s * .6 * w;
  if (k == 3. || (k > 10.5 && k < 14.5)) return iAnim.z >= 0. ? mix(2.5, .75, iAnim.z) : .35 - s * .5 * w;
  if (k == 7.) return iAnim.z >= 0. ? -1.5 * iAnim.z : 0.;
  return 0.;
}
bool partHidden(float k) {
  if (k < 7.5 || k > 14.5) return false;
  float carry = floor(iAnim.w / 8.), tool = mod(iAnim.w, 8.);
  if (k < 10.5) return carry != k - 7.;
  return tool != k - 10.;
}
vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
`,Xy=`
if (uBuilding < .5) objectNormal.xy = rot2(objectNormal.xy, partAngle(floor(aPart.w + .5)));
`,qy=`
vBuild = 1.;
if (uBuilding < .5) {
  float k = floor(aPart.w + .5);
  if (partHidden(k)) transformed = vec3(0., -99., 0.);
  else {
    transformed.xy = aPart.xy + rot2(transformed.xy - aPart.xy, partAngle(k));
    if (k == 15. && iAnim.z >= 0.) transformed.x += .45 * iAnim.z - .1;
    transformed.y += abs(sin(iAnim.x)) * .05 * iAnim.y;
  }
} else if (iAnim.x < 1.) vBuild = iAnim.x * iAnim.y - transformed.y + .15;
`,rh=`
{
  vec2 cp = vWorld.xz * .045 + vec2(uTime * .012, uTime * .007);
  float cs = sin(cp.x * 2.1 + sin(cp.y * 1.7)) * sin(cp.y * 2.3 + sin(cp.x * 1.3)) + .5 * sin(cp.x * 5.1 + cp.y * 3.7);
  gl_FragColor.rgb *= mix(vec3(.60, .66, .78), vec3(1.08, 1.05, 1.), smoothstep(-.75, .35, cs));
  float hz = smoothstep(26., 95., distance(vWorld, cameraPosition));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.36, .43, .55), hz * .6);
  if (uFogOn > .5) {
    float f = texture2D(uFog, vWorld.xz / uSize).r;
    float seen = smoothstep(.04, .42, f), lit = smoothstep(.5, .95, f);
    vec3 c = gl_FragColor.rgb;
    c = mix(mix(vec3(dot(c, vec3(.3, .55, .15))), c, .45) * vec3(.33, .39, .52), c, lit);
    vec2 p = vWorld.xz * .16;
    float cloud = sin(p.x * 1.7 + uTime * .22 + sin(p.y * 1.3)) * sin(p.y * 1.9 - uTime * .17 + sin(p.x)) * .5 + .5;
    cloud = mix(cloud, sin(p.x * 5.3 - uTime * .1 + cloud * 3.) * sin(p.y * 4.7 + cloud * 2.) * .5 + .5, .35);
    gl_FragColor.rgb = mix(mix(vec3(.018, .024, .036), vec3(.055, .068, .09), cloud), c, seen);
  }
}`,Xf=`
vec3 relief(vec3 pos, vec3 n, float h, float k) {
  vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  return normalize(abs(det) * n - g);
}`;function Wf(e,t,n,i,s,r){let a=r?new ts({side:cn}):new Cr({color:"#ffffff",specular:new We(s.shine,s.shine,s.shine),shininess:34,side:cn}),o=e.models[t],l={uLo:{value:new D(...o.lo)},uExt:{value:new D(o.hi[0]-o.lo[0],o.hi[1]-o.lo[1],o.hi[2]-o.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]},uSnow:{value:s.snow}};return a.onBeforeCompile=(c)=>{if(Object.assign(c.uniforms,i,l),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
      attribute vec2 aUv; attribute vec4 aInf; attribute vec3 iTeam; attribute vec4 iAnim;
      uniform vec3 uLo, uExt; uniform highp sampler2D uBones;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; varying vec3 vWorld; varying vec3 vUpN; varying float vBuild;
      mat4 bone(float b, float f) {
        int x = int(b + .5) * 3, y = int(f + .5);
        vec4 r0 = texelFetch(uBones, ivec2(x, y), 0), r1 = texelFetch(uBones, ivec2(x + 1, y), 0), r2 = texelFetch(uBones, ivec2(x + 2, y), 0);
        return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
      }
      mat4 gM;`).replace("void main() {",s.skin?`void main() {
        float wt = floor(aInf.w / 4.) / 63.;
        gM = (bone(aInf.x, iAnim.x) * wt + bone(aInf.y, iAnim.x) * (1. - wt)) * (1. - iAnim.z) + (bone(aInf.x, iAnim.y) * wt + bone(aInf.y, iAnim.y) * (1. - wt)) * iAnim.z;`:"void main() { gM = mat4(1.);").replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(mat3(gM) * normal.xyz + vec3(0., 1e-5, 0.));").replace("#include <begin_vertex>",`vec3 transformed = (gM * vec4(uLo + position.xyz * uExt, 1.)).xyz;
        vUvw = vec3(aUv, aInf.z); vFlag = mod(aInf.w, 4.); vTeam = iTeam; vBuild = 1.;
        ${s.leaf?"transformed.xz += sin(iAnim.w * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .012 * transformed.y;":""}
        ${s.build?"if (iAnim.x < 1.) vBuild = iAnim.x * iAnim.y - transformed.y + .12;":""}`).replace("#include <project_vertex>",`#include <project_vertex>
        vWorld = (instanceMatrix * vec4(transformed, 1.)).xyz;
        vUpN = ${r?"vec3(0., 1., 0.)":"mat3(instanceMatrix) * objectNormal"};`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; varying vec3 vWorld; varying vec3 vUpN; varying float vBuild;
      uniform sampler2DArray uArr; uniform sampler2D uFog; uniform float uSize, uFogOn, uTime, uSnow;
      ${r?"":Xf}`).replace("#include <clipping_planes_fragment>",`if (vBuild < 0.) discard;
        vec4 tx = texture(uArr, vec3(vUvw.xy, floor(vUvw.z + .5)));
        if (vFlag > 1.5 && vFlag < 2.5 && tx.a < ${s.leaf?".34":".45"}) discard;`),r)return;c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`
        vec3 alb = tx.rgb;
        if (vFlag > .5 && vFlag < 1.5) alb *= mix(vTeam * 1.25, vec3(1.), tx.a);
        else if (vFlag > 2.5) alb *= mix(vec3(.30, .16, .07), vec3(1.), tx.a);
        ${s.ore?"float vein = smoothstep(.035, .13, tx.r - tx.b); alb = mix(alb * .8, vec3(1.15, .66, .13), vein);":""}
        float lum = dot(alb, vec3(.33));
        float up = normalize(vUpN).y * (gl_FrontFacing ? 1. : -1.);
        float drift = smoothstep(.42, .74, up + (lum - .16) * .8) * uSnow;
        alb = mix(alb, vec3(.80, .85, .93) * (.86 + lum * .4), drift);
        ${s.leaf?"alb = pow(alb, vec3(1.25)) * (.42 + .62 * smoothstep(.3, 3.4, vWorld.y));":""}
        diffuseColor.rgb *= alb;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${s.relief?`normal = relief(-vViewPosition, normal, lum, ${s.relief.toFixed(3)});`:""}
        ${s.leaf?"normal = normalize(mix(normal, (viewMatrix * vec4(0., 1., 0., 0.)).xyz, .62));":""}`).replace("#include <specularmap_fragment>","float specularStrength = .25 + lum;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+rh)},a.customProgramCacheKey=()=>"model"+r+JSON.stringify({...s,snow:0}),a}class ih{name;cap;n=0;meshes=[];mat4;team;anim;constructor(e,t,n,i,s){this.name=t;this.cap=n;this.team=new Mn(new Float32Array(n*3),3),this.anim=new Mn(new Float32Array(n*4),4),this.mat4=new Mn(new Float32Array(n*16),16);for(let r of e.geo[t]){let a=r.g.clone();a.setAttribute("iTeam",this.team),a.setAttribute("iAnim",this.anim);let o=new zs(a,Wf(e,t,r.arr,i,s,!1),1);o.instanceMatrix=this.mat4,o.customDepthMaterial=Wf(e,t,r.arr,i,s,!0),o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,o.count=0,this.meshes.push(o)}}begin(){this.n=0}add(e,t,n,i,s,r,a=1,o=1,l=0,c=0,u=s){if(this.n>=this.cap)return;let h=this.mat4.array,d=this.n*16,f=Math.cos(i)*s,x=Math.sin(i)*s;h[d]=f,h[d+1]=0,h[d+2]=-x,h[d+3]=0,h[d+4]=0,h[d+5]=u,h[d+6]=0,h[d+7]=0,h[d+8]=x,h[d+9]=0,h[d+10]=f,h[d+11]=0,h[d+12]=e,h[d+13]=t,h[d+14]=n,h[d+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}addMatrix(e,t){if(this.n>=this.cap)return;e.toArray(this.mat4.array,this.n*16),this.team.setXYZ(this.n,t.r,t.g,t.b),this.anim.setXYZW(this.n++,1,1,0,0)}end(){for(let e of this.meshes)e.count=this.n,e.visible=this.n>0;if(!this.n)return;for(let[e,t]of[[this.mat4,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}shadows(e){for(let t of this.meshes)t.castShadow=e}}function po(e,t,n){e.onBeforeCompile=(i)=>{Object.assign(i.uniforms,t,{uBuilding:{value:n.building?1:0}});let s=i.vertexShader.includes("vHighPrecisionZW");if(n.plain)i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`);else i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+Vy).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(s?"":Xy)).replace("#include <begin_vertex>",`#include <begin_vertex>
`+qy).replace("#include <color_vertex>",`vColor.rgb = mix(color, iTeam * (.35 + .65 * dot(color, vec3(.333))), aMat.x);
vMat = aMat;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`);if(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWorld; ${n.plain?"":"varying vec2 vMat; varying float vBuild;"}
      uniform sampler2D uFog; uniform float uSize, uFogOn, uTime;`),s){if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;");return}if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vMat.y;");i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+rh)},e.customProgramCacheKey=()=>JSON.stringify(n)}class sh{cap;mesh;n=0;team;anim;constructor(e,t,n,i){this.cap=t;let s=e.clone();if(this.team=new Mn(new Float32Array(t*3),3),this.anim=new Mn(new Float32Array(t*4),4),s.setAttribute("iTeam",this.team),s.setAttribute("iAnim",this.anim),this.mesh=new zs(s,n,t),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,s,r,a=0,o=0,l=-1,c=0,u=s,h=0){if(this.n>=this.cap)return;let d=this.mesh.instanceMatrix.array,f=this.n*16,x=Math.cos(i),y=Math.sin(i),p=Math.cos(h),m=Math.sin(h);d[f]=x*p*s,d[f+1]=m*s,d[f+2]=-y*p*s,d[f+3]=0,d[f+4]=-x*m*u,d[f+5]=p*u,d[f+6]=y*m*u,d[f+7]=0,d[f+8]=y*s,d[f+9]=0,d[f+10]=x*s,d[f+11]=0,d[f+12]=e,d[f+13]=t,d[f+14]=n,d[f+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n,a,o,l,c),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,!this.n)return;for(let[e,t]of[[this.mesh.instanceMatrix,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var Vf=700;class ah{canvas;renderer;scene=new _r;camera=new sn(32,1,1,220);u={uFog:{value:null},uSize:{value:64},uFogOn:{value:1},uTime:{value:0}};a;models={};banner;ornaments;teams=on.map((e)=>new We(e));white=new We("#ffffff");size=64;target=new D(32,0,32);dist=26;time=0;quality=2;root=null;sun;uMat;bMat;uDepth;bDepth;scaf;gift;sleigh;wear=new Uint8Array(1);wearTex=null;uWear={value:null};stones=[];h=new Float32Array(1);pad=16;hs=1;fogTex=null;fogCur=new Float32Array(1);nodes=new Map;nodesDirty=!0;lastCam=new D(-99,0,0);puffs=[];pGeo=new wt;shots=[];snow;rings;ringN=0;bars;beams;pads;flight=null;yaw=Math.PI/4;shake=0;constructor(e){this.canvas=e;this.renderer=new $c({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Os,this.renderer.toneMapping=hr,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Xi,this.scene.background=new We(0.03,0.04,0.055),this.scene.add(new Pr("#9fbbe8","#565a68",1.35)),this.sun=new Lr("#ffd9ae",3.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-0.0006,this.sun.shadow.normalBias=0.04,this.scene.add(this.sun,this.sun.target),this.uMat=new Ir({vertexColors:!0}),this.bMat=new Ir({vertexColors:!0}),this.uDepth=new ts,this.bDepth=new ts,po(this.uMat,this.u,{}),po(this.uDepth,this.u,{}),po(this.bMat,this.u,{building:!0}),po(this.bDepth,this.u,{building:!0}),this.scaf=this.batch(Uf().build(),60),this.gift=this.batch(Df().build(),20),this.sleigh=this.batch(Ff().build(),1),this.banner=this.batch(Of().build(),200),this.ornaments=this.batch(Bf(8).build(),6);for(let[l,c]of[["position",3],["aCol",4],["aSize",1]])this.pGeo.setAttribute(l,new At(new Float32Array(Vf*c),c).setUsage(cc));let t=new mn({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:500}},vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",fragmentShader:"varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(1.,.35,d)); }"}),n=new br(this.pGeo,t);n.frustumCulled=!1,n.renderOrder=3,n.name="puffs",this.scene.add(n);let i=new wt,s=new Float32Array(2700);for(let l=0;l<s.length;l++)s[l]=Math.random();i.setAttribute("position",new At(s,3));let r=new mn({transparent:!0,depthWrite:!1,uniforms:{uT:this.u.uTime,uC:{value:this.target},uScale:{value:500},uR:{value:44}},vertexShader:"uniform float uT,uScale,uR; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*.5, -uT*(1.+q.z*.8), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }"});this.snow=new br(i,r),this.snow.frustumCulled=!1,this.snow.renderOrder=4,this.scene.add(this.snow);let a=(l,c,u,h=!1)=>{let d=new zs(l,new vr({transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,side:cn,blending:h?cr:$i}),u);return d.frustumCulled=!1,d.count=0,d.renderOrder=1,d.setColorAt(0,this.white),this.scene.add(d),d};this.rings=a(new Ar(0.86,1,28).rotateX(-Math.PI/2),0.95,200),this.pads=a(new Qi(0.94,0.94).rotateX(-Math.PI/2),0.5,40),this.beams=a(new Ai(0.28,0.5,9,10,1,!0).translate(0,4.5,0),0.34,20);let o=new Qa;o.setAttribute("position",new dt([-0.5,0,0,0.5,0,0,0.5,1,0,-0.5,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("iPos",new Mn(new Float32Array(1200),4)),o.setAttribute("iBar",new Mn(new Float32Array(600),2)),this.bars=new an(o,new mn({transparent:!0,depthTest:!1,uniforms:{uAspect:{value:1}},vertexShader:"attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }"})),this.bars.frustumCulled=!1,this.bars.renderOrder=5,this.scene.add(this.bars)}setAssets(e){this.a=e;let t=(a,o,l)=>{let c=new ih(e,a,o,this.u,l);this.models[a]=c;for(let u of c.meshes)this.scene.add(u)},n={skin:!0,snow:0,relief:0,shine:0.16};for(let a of["villager","villagerF","captain"])t(a,420,n);for(let a of["spear","archer"])t(a,900,n);for(let a of["knight","scout"])t(a,260,n);t("catapult",80,{...n,shine:0.05});let i={skin:!1,snow:0.92,relief:0.05,build:!0,shine:0.04};for(let a of["tc1","tc3","house1","house2","depot","barracks","range","stable","workshop","smithy","tower"])t(a,90,i);t("farm",120,{...i,snow:0.25,relief:0});let s={skin:!1,snow:0.12,relief:0,leaf:!0,shine:0};for(let a of["tree0","tree1","tree2"])t(a,a==="tree2"?700:1500,s);t("bush",160,{...s,snow:0.5});let r={skin:!1,snow:0.55,relief:0.06,shine:0.12};for(let a of["mine1","mine2"])t(a,120,{...r,snow:0.05,ore:!0});for(let a of["rock1","rock2"])t(a,200,r);t("arrow",400,{...r,snow:0,relief:0}),t("stone",40,{...r,snow:0.2})}batch(e,t,n=!1){let i=new sh(e,t,n?this.bMat:this.uMat,n?this.bDepth:this.uDepth);return this.scene.add(i.mesh),i}loadMap(e,t,n,i,s){if(this.size=e,this.u.uSize.value=e,this.root)this.scene.remove(this.root),this.root.traverse((p)=>{if(p instanceof an)p.geometry.dispose()});this.root=new vi,this.scene.add(this.root),this.puffs=[],this.shots=[],this.flight=null;let r=this.pad,a=e+r*2+1;this.hs=a,this.h=new Float32Array(a*a);let o=(p,m)=>p>=0&&m>=0&&p<e&&m<e&&t[m*e+p]==="1";for(let p=0;p<a;p++)for(let m=0;m<a;m++){let b=m-r,M=p-r,_=Un(b/10,M/10,s+40)*1.9+Un(b/3.5,M/3.5,s+41)*0.32;for(let R of n){let I=Math.hypot(b-R.x,M-R.y);if(I<9)_=0.95+(_-0.95)*Math.max(0,Math.min(1,(I-4)/5))}let T=0;for(let[R,I]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(o(b+R,M+I))T++;if(T)_=T===4?0.02:0.3;let E=Math.max(0,-b,-M,b-e,M-e),g=Math.max(-b,-M,0)>=Math.max(b-e,M-e,0)?1.25:0.42,v=0.35+Un(b/4.2,M/4.2,s+3)*1.1+Math.abs(Un(b/1.7,M/1.7,s+4)-0.5)*0.7;this.h[p*a+m]=_+(E>1?Math.min(9,(E-1)*0.8)*v*g:0)}let l=new Float32Array(e*e);for(let[,p,m,b]of i)if(p===0){for(let M=-2;M<=2;M++)for(let _=-2;_<=2;_++)if(m+_>=0&&b+M>=0&&m+_<e&&b+M<e)l[(b+M)*e+m+_]+=0.16/(1+Math.hypot(_,M))}let c=new Float32Array(a*a*3),u=new Float32Array(a*a*4),h=new Float32Array(a*a*4),d=[];for(let p=0;p<a;p++)for(let m=0;m<a;m++){let b=m-r,M=p-r,_=p*a+m;c[_*3]=b,c[_*3+1]=this.h[_],c[_*3+2]=M;let T=this.h[p*a+Math.min(a-1,m+1)]-this.h[p*a+Math.max(0,m-1)],E=this.h[Math.min(a-1,p+1)*a+m]-this.h[Math.max(0,p-1)*a+m],g=Math.hypot(T,E)/2,v=0;for(let[k,F]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(o(b+k,M+F))v++;let R=Un(b/5.5,M/5.5,s+22)*0.65+Un(b/2,M/2,s+23)*0.35,I=[1,0,0,0,0,0,0,0];if(I[1]=Math.max(0,Math.min(1.2,(R-0.56)*6)),I[2]=Math.max(0,Math.min(2.5,(g-0.42)*5)),b>=0&&M>=0&&b<e&&M<e)I[4]=Math.min(1.1,Math.max(0,l[M*e+b]-0.42)*1.5);if(v===4)I[0]=0.12,I[1]=I[4]=0,I[5]=1.6;else if(v)I[5]=0.55,I[6]=0.35;if(u.set(I.slice(0,4),_*4),h.set(I.slice(4),_*4),m<a-1&&p<a-1)d.push(_,_+a,_+1,_+1,_+a,_+a+1)}let f=new wt;f.setAttribute("position",new At(c,3)),f.setAttribute("wA",new At(u,4)),f.setAttribute("wB",new At(h,4)),f.setIndex(d),f.computeVertexNormals(),this.wear=new Uint8Array(e*e);for(let p of n)this.tread(p.x,p.y,4.6,230);this.wearTex?.dispose(),this.wearTex=new ci(this.wear,e,e,pr),this.wearTex.magFilter=this.wearTex.minFilter=qt,this.wearTex.unpackAlignment=1,this.wearTex.needsUpdate=!0,this.uWear.value=this.wearTex;let x=new an(f,this.groundMaterial());x.receiveShadow=!0,this.root.add(x),this.stones=[];let y=new Set(i.map(([,,p,m])=>m*e+p));for(let p=0;p<e*1.6;p++){let m=(_)=>Un(p*13.7+_*31.1,_*7.3+p*0.91,s+77),b=m(1)*e*1.3-e*0.15,M=m(2)*e*1.3-e*0.15;if(y.has((M|0)*e+(b|0))||o(b|0,M|0)||n.some((_)=>Math.hypot(_.x-b,_.y-M)<7))continue;this.stones.push({x:b,y:M,r:m(3)*6.3,k:p})}this.nodes.clear();for(let[p,m,b,M]of i)this.nodes.set(p,{t:m,x:b,y:M});this.nodesDirty=!0,this.fogCur=new Float32Array(e*e),this.fogTex?.dispose(),this.fogTex=new ci(new Uint8Array(e*e),e,e,pr),this.fogTex.magFilter=this.fogTex.minFilter=qt,this.fogTex.unpackAlignment=1,this.fogTex.needsUpdate=!0,this.u.uFog.value=this.fogTex}tread(e,t,n,i){let s=this.size;for(let r=Math.max(0,Math.floor(t-n));r<=Math.min(s-1,t+n);r++)for(let a=Math.max(0,Math.floor(e-n));a<=Math.min(s-1,e+n);a++){let o=Math.hypot(a+0.5-e,r+0.5-t)/n;if(o<1){let l=r*s+a;this.wear[l]=Math.min(255,Math.max(this.wear[l],n>1?i*(1-o*o):0)+(n>1?0:i))}}}wearChanged(){if(this.wearTex)this.wearTex.needsUpdate=!0}groundMaterial(){let e=new Cr({specular:new We(0.1,0.11,0.13),shininess:26});return e.onBeforeCompile=(t)=>{Object.assign(t.uniforms,this.u,{uGround:{value:this.a.tex.ground},uWear:this.uWear}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wA, wB; varying vec4 vA, vB; varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vA = wA; vB = wB; vWorld = transformed;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        varying vec4 vA, vB; varying vec3 vWorld;
        uniform sampler2DArray uGround; uniform sampler2D uFog, uWear; uniform float uSize, uFogOn, uTime;
        float gLum, gIce;
        ${Xf}
        vec3 sum; float wsum;
        void ground(float l, float w, vec2 uv, vec2 dx, vec2 dy) {
          if (w < .02) return;
          vec3 c = textureGrad(uGround, vec3(uv, l), dx, dy).rgb;
          // Hellere Körner setzen sich durch: natürliche Übergänge statt weicher Verläufe
          float k = pow(max(w * (.35 + dot(c, vec3(.33))), 0.), 3.5);
          sum += c * k; wsum += k;
        }`).replace("#include <color_fragment>",`
        vec2 uv = vWorld.xz * .19; vec2 uv2 = mat2(.8, -.6, .6, .8) * uv;
        vec2 dx = dFdx(uv), dy = dFdy(uv), ex = dFdx(uv2), ey = dFdy(uv2);
        float worn = texture2D(uWear, vWorld.xz / uSize).r;
        if (vWorld.x < 0. || vWorld.z < 0. || vWorld.x > uSize || vWorld.z > uSize) worn = 0.;
        sum = vec3(0.); wsum = 1e-5;
        ground(0., max(vA.x - worn * .85, 0.), uv, dx, dy); ground(1., vA.y * (1. - worn), uv2, ex, ey); ground(2., vA.z, uv2 * vec2(1., 1.), ex, ey);
        ground(3., vA.w + max(worn - .45, 0.) * 2.6, uv * 1.6, dx * 1.6, dy * 1.6); ground(4., vB.x, uv, dx, dy); ground(5., vB.y, uv * .8, dx * .8, dy * .8);
        ground(6., vB.z + smoothstep(.1, .5, worn) * 1.15, uv2, ex, ey);
        vec3 alb = sum / wsum;
        float macro = sin(vWorld.x * .31 + sin(vWorld.z * .23) * 2.) * sin(vWorld.z * .27 + sin(vWorld.x * .19) * 2.);
        alb *= .84 + .1 * macro;
        gLum = dot(alb, vec3(.33)); gIce = clamp(vB.y - .6, 0., 1.);
        diffuseColor.rgb *= alb;`).replace("#include <normal_fragment_maps>","normal = relief(-vViewPosition, normal, gLum, .075);").replace("#include <specularmap_fragment>","float specularStrength = .5 + gIce * 7.;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+rh)},e.customProgramCacheKey=()=>"ground",e}height(e,t){let n=this.hs,i=Math.max(0,Math.min(n-1.001,e+this.pad)),s=Math.max(0,Math.min(n-1.001,t+this.pad)),r=i|0,a=s|0,o=i-r,l=s-a,c=this.h;return(c[a*n+r]*(1-o)+c[a*n+r+1]*o)*(1-l)+(c[(a+1)*n+r]*(1-o)+c[(a+1)*n+r+1]*o)*l}removeNode(e){let t=this.nodes.get(e);if(!t)return null;return this.nodes.delete(e),this.nodesDirty=!0,t}updateFog(e,t,n,i){let s=this.fogCur,r=this.fogTex.image.data,a=Math.min(1,n*5),o=!1;for(let l=0;l<s.length;l++){let c=i||e[l]?1:t[l]?0.5:0;if(s[l]!==c){let u=s[l];if(s[l]+=(c-u)*a,Math.abs(c-s[l])<0.01)s[l]=c;if(u<0.02&&s[l]>=0.02)o=!0;r[l]=s[l]*255}}if(this.fogTex.needsUpdate=!0,o)this.nodesDirty=!0}fillNodes(){let e=this.dist*1.15+8;if(!this.nodesDirty&&Math.hypot(this.lastCam.x-this.target.x,this.lastCam.z-this.target.z)<2&&Math.abs(this.lastCam.y-this.dist)<2)return;this.lastCam.set(this.target.x,this.dist,this.target.z),this.nodesDirty=!1;let t=["tree0","tree1","tree2","bush","mine1","mine2","rock1","rock2"],n=this.models;for(let r of t)n[r].begin();let i=this.u.uFogOn.value>0.5,s=this.white;for(let[r,a]of this.nodes){let o=a.x+0.5,l=a.y+0.5;if(Math.abs(o-this.target.x)>e||Math.abs(l-this.target.z)>e)continue;if(i&&this.fogCur[a.y*this.size+a.x]<0.02)continue;let c=(r*9301+49297)%233280/233280,u=(r*7219+3331)%104729/104729,h=this.height(o,l);if(a.t===0){let d=u<0.68?"tree0":u<0.78?"tree1":"tree2",f=0.72+c*0.42;n[d].add(o+(c-0.5)*0.5,h-0.05,l+(u-0.5)*0.5,c*6.28,f,s,1,1,0,r%7,f*(0.9+u*0.3))}else if(a.t===1)n.bush.add(o,h-0.03,l,c*6.28,1.05+u*0.25,s,1,1,0,0);else n[r%2?"mine1":"mine2"].add(o,h-0.04,l,c*6.28,0.95+u*0.25,s,1,1,0,0,1.25)}for(let r of this.stones){if(Math.abs(r.x-this.target.x)>e||Math.abs(r.y-this.target.z)>e)continue;let a=r.x|0,o=r.y|0;if(i&&a>=0&&o>=0&&a<this.size&&o<this.size&&this.fogCur[o*this.size+a]<0.02)continue;n[r.k%3?"rock1":"rock2"].add(r.x,this.height(r.x,r.y)-0.08,r.y,r.r,0.7+r.k%7*0.12,s,1,1)}for(let r of t)n[r].end()}beginFrame(){for(let e in this.models)if(!/^(tree|bush|mine|rock|arrow|stone)/.test(e))this.models[e].begin();this.banner.begin(),this.ornaments.begin(),this.scaf.begin(),this.gift.begin(),this.big.length=0,this.ringN=0,this.padN=0,this.beamN=0,this.barN=0}padN=0;beamN=0;barN=0;mat4=new ht;unit(e,t,n,i,s,r,a,o,l){let c=(h,d,f,x,y,p)=>{let m=this.a.models[h].clips,[b,M]=m[a]??m.idle,_=((o+x)%1+1)%1*M,T=Math.floor(_);this.models[h].add(d,this.height(d,f),f,-p,y,this.teams[r],b+T,b+(T+1)%M,_-T,0)},u=t*0.618%1;if(e==="villager")c(t%2?"villager":"villagerF",n,i,u,1.16+u*0.06,s);else if(e==="spear"||e==="archer"){let h=Math.cos(s),d=Math.sin(s),f=e==="spear"?[[0.24,0],[-0.19,0.31],[-0.19,-0.31]]:[[0.12,0.24],[0.12,-0.24],[-0.24,0]];for(let x=0;x<Math.min(l,this.quality===0?1:3);x++){let[y,p]=this.quality===0?[0,0]:f[x],m=(t*7+x*13)%10*0.006;c(e==="spear"&&x===0?"captain":e,n+h*(y+m)-d*p,i+d*(y+m)+h*p,u+x*(a==="attack"?0.12:0.31),1.08+m,s+(m-0.03)*3)}}else c(e,n,i,e==="catapult"?0:u,1.1,s)}building(e,t,n,i,s,r,a=0){let o=Xe[e].size,l=n+o/2,c=i+o/2,u=this.height(l,c),h=this.teams[s],d=Gf[e];if(e==="wonder"){let f=2.55*Math.max(0.12,r);if(this.big.push({x:l,y:u,z:c,s:f}),r>=1)this.ornaments.add(l,u,c,0,1,h);else this.scaf.add(l,u-0.1,c,0,o*0.8,this.white,0,0,-1,0,5)}else{let f=e==="tc"?t>=3?"tc3":"tc1":e==="house"?a%3?"house1":"house2":e;if(this.models[f].add(l,u,c,e==="house"&&a%2?Math.PI/2:0,1,h,r,d),r<1&&e!=="farm")this.scaf.add(l,u-0.1,c,0,o*0.96,this.white,0,0,-1,0,d*0.8)}if(e!=="farm"&&r>=1){let f=o/2-0.12,x=o>=3?0.92:0.6;if(this.banner.add(l+f,this.height(l+f,c+f),c+f,-Math.PI/4,x,h),e==="tc"||e==="wonder")for(let[y,p]of[[f,-f],[-f,f]])this.banner.add(l+y,this.height(l+y,c+p),c+p,-Math.PI/4,x,h)}}big=[];present(e,t,n){let i=this.height(e,t);this.gift.add(e,i+Math.abs(Math.sin(this.time*2.5+n))*0.22,t,this.time+n,1,this.white),this.flat(this.beams,this.beamN++,e,i,t,1,1,"#ffb52e")}ring(e,t,n,i){this.flat(this.rings,this.ringN++,e,this.height(e,t)+0.07,t,n,n,i)}tile(e,t,n){this.flat(this.pads,this.padN++,e,this.height(e,t)+0.12,t,1,1,n)}flat(e,t,n,i,s,r,a,o){if(t>=e.instanceMatrix.count)return;this.mat4.makeScale(r,1,a).setPosition(n,i,s),e.setMatrixAt(t,this.mat4),e.setColorAt(t,new We(o))}bar(e,t,n,i,s,r){if(this.barN>=300)return;let a=this.bars.geometry;a.getAttribute("iPos").setXYZW(this.barN,e,this.height(e,n)+t,n,i),a.getAttribute("iBar").setXY(this.barN++,s,r)}puff(e,t,n,i){if(this.puffs.length>=Vf)return;this.puffs.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:0,max:1,size:0.2,grow:0,r:1,g:1,b:1,a:0.8,...i})}burst(e,t,n,i,s=1,r=0.4){let a=this.height(e,t)+r;for(let o=0;o<n;o++){let l=Math.random()*6.28,c=(0.6+Math.random())*s;this.puff(e,a,t,{vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:1.2*s*(0.5+Math.random()),max:0.5+Math.random()*0.5,size:0.1+Math.random()*0.14*s,r:i[0],g:i[1],b:i[2],a:0.9})}}smoke(e,t,n,i=!1){let s=i?0.35:0.88;this.puff(e,t,n,{vx:0.25+Math.random()*0.12,vz:-0.1,vy:0.55,max:2.6,size:0.24,grow:0.3,r:s,g:s,b:s+0.04,a:0.4})}shoot(e,t,n,i,s,r,a=0.7){if(this.shots.length>260)return;this.shots.push({x0:e,y0:this.height(e,t)+a,z0:t,x1:n,y1:this.height(n,i)+0.5,z1:i,t:0,dur:r,kind:s})}fly(e){this.flight={t:0,a:e}}onImpact=()=>{};effects(e){let t=this.models;if(t.arrow.begin(),t.stone.begin(),this.sleigh.begin(),this.shots=this.shots.filter((a)=>{a.t+=e;let o=a.t/a.dur;if(o>=1){if(a.kind)this.burst(a.x1,a.z1,14,[0.86,0.88,0.92],1.9),this.burst(a.x1,a.z1,14,[0.32,0.26,0.2],1.6),this.shake=Math.max(this.shake,0.12);return this.onImpact(a.x1,a.z1,a.kind),!1}let l=Math.hypot(a.x1-a.x0,a.z1-a.z0),c=a.kind?l*0.45:l*0.12,u=a.x0+(a.x1-a.x0)*o,h=a.z0+(a.z1-a.z0)*o,d=a.y0+(a.y1-a.y0)*o+Math.sin(o*Math.PI)*c;if(a.kind){if(t.stone.add(u,d,h,o*5,1.1,this.white),Math.random()<0.6)this.puff(u,d,h,{max:0.6,size:0.16,r:0.6,g:0.6,b:0.62,a:0.5})}else this.v3.set(a.x1-a.x0,Math.cos(o*Math.PI)*c*Math.PI+a.y1-a.y0,a.z1-a.z0).normalize(),this.qt.setFromUnitVectors(this.upv,this.v3),t.arrow.addMatrix(this.mat4.compose(this.v3.set(u,d,h),this.qt,this.one),this.white);return!0}),this.flight){let a=this.flight,o=this.size/2,l=this.size*0.85;a.t+=e/9;let c=(a.t-0.5)*2*l,u=o+Math.cos(a.a)*c,h=o+Math.sin(a.a)*c,d=6.5+Math.sin(a.t*9)*0.5+(a.t-0.5)**2*12;this.sleigh.add(u,d,h,-a.a,1.35,this.white,0,0,-1,0,1.35,Math.cos(a.t*9)*0.08);for(let f=0;f<2;f++)this.puff(u-Math.cos(a.a)*2.4+Math.random()-0.5,d+0.4,h-Math.sin(a.a)*2.4+Math.random()-0.5,{vy:-0.5,max:1.4,size:0.13,r:1,g:0.85,b:0.4,a:1});if(a.t>=1)this.flight=null}t.arrow.end(),t.stone.end(),this.sleigh.end();let n=this.pGeo.getAttribute("position"),i=this.pGeo.getAttribute("aCol"),s=this.pGeo.getAttribute("aSize"),r=0;this.puffs=this.puffs.filter((a)=>(a.life+=e)<a.max);for(let a of this.puffs){if(a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,!a.grow)a.vy-=3.2*e;a.size+=a.grow*e;let o=a.life/a.max;n.setXYZ(r,a.x,a.y,a.z),i.setXYZW(r,a.r,a.g,a.b,a.a*(1-o*o)),s.setX(r++,a.size)}this.pGeo.setDrawRange(0,r),n.needsUpdate=i.needsUpdate=s.needsUpdate=!0}clampTarget(){this.target.x=Math.max(3,Math.min(this.size-3,this.target.x)),this.target.z=Math.max(3,Math.min(this.size-3,this.target.z)),this.dist=Math.max(11,Math.min(46,this.dist))}placeCamera(){this.clampTarget();let e=this.target,t=0.86+Math.min(0.12,(this.dist-11)*0.004),n=this.dist,i=this.height(e.x,e.z)*0.3,s=(Math.random()-0.5)*this.shake,r=(Math.random()-0.5)*this.shake;this.camera.position.set(e.x+Math.sin(this.yaw)*Math.cos(t)*n+s,i+Math.sin(t)*n+r,e.z+Math.cos(this.yaw)*Math.cos(t)*n),this.camera.lookAt(e.x+s,i+r,e.z),this.camera.updateMatrixWorld();let a=Math.min(34,n*0.72+3),o=this.sun,l=o.shadow.camera,c=a*2/2048*8,u=Math.round(e.x/c)*c,h=Math.round(e.z/c)*c;o.target.position.set(u,0,h),o.position.set(u-17,25,h+27),l.left=-a,l.right=a,l.top=a,l.bottom=-a,l.near=4,l.far=80,l.updateProjectionMatrix()}ray=new eo;ground(e,t){let n=this.canvas.clientWidth,i=this.canvas.clientHeight;this.ray.setFromCamera(new ae(e/n*2-1,1-t/i*2),this.camera);let s=this.ray.ray.origin,r=this.ray.ray.direction,a=0.5,o=0,l=0;for(let c=0;c<4;c++){let u=(a-s.y)/r.y;o=s.x+r.x*u,l=s.z+r.z*u,a=this.height(o,l)}return{x:o,y:l}}v3=new D;qt=new pn;upv=new D(0,1,0);one=new D(1.25,1.25,1.25);screen(e,t,n){return this.v3.set(e,this.height(e,n)+t,n).project(this.camera),{x:(this.v3.x+1)/2*this.canvas.clientWidth,y:(1-this.v3.y)/2*this.canvas.clientHeight}}pan(e,t,n,i){let s=this.ground(e,t),r=this.ground(n,i);this.target.x+=s.x-r.x,this.target.z+=s.y-r.y,this.placeCamera()}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=Math.min(devicePixelRatio||1,[1,1.4,2][this.quality]);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=e<t?44:32,this.camera.updateProjectionMatrix();let i=t*n/(2*Math.tan(this.camera.fov*Math.PI/360));for(let s of[this.snow,this.scene.getObjectByName("puffs")])s.material.uniforms.uScale.value=i;this.nodesDirty=!0}setQuality(e){this.quality=e;let t=e>0;if(this.sun.castShadow!==t)this.sun.castShadow=t;let n=e>1?2048:1024;if(this.sun.shadow.mapSize.x!==n)this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null;this.resize()}render(e){if(this.time+=e,this.u.uTime.value=this.time,this.shake=Math.max(0,this.shake-e*0.5),this.big.length)this.nodesDirty=!0;if(this.fillNodes(),this.big.length){let n=this.models.tree2;for(let i of this.big)n.add(i.x,i.y,i.z,0.4,i.s,this.white,1,1,0,0);n.end()}for(let n in this.models)if(!/^(tree|bush|mine|rock|arrow|stone)/.test(n))this.models[n].end();this.banner.end(),this.ornaments.end(),this.scaf.end(),this.gift.end();for(let[n,i]of[[this.rings,this.ringN],[this.pads,this.padN],[this.beams,this.beamN]])if(n.count=Math.min(i,n.instanceMatrix.count),n.visible=i>0,i)n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0;let t=this.bars.geometry;t.instanceCount=this.barN,this.bars.visible=this.barN>0,t.getAttribute("iPos").needsUpdate=!0,t.getAttribute("iBar").needsUpdate=!0,this.effects(e),this.placeCamera(),this.renderer.render(this.scene,this.camera)}portraits(e){let t={},i=this.u.uFogOn.value,s=new _r,r=new sn(24,1,0.1,60);s.add(new Pr("#dbe8ff","#9c8f9f",2));let a=new Lr("#ffe2ba",3);a.position.set(1,4,5),s.add(a),this.u.uFogOn.value=0,this.renderer.setPixelRatio(1),this.renderer.setSize(144,144,!1),this.renderer.setClearColor(0,0);let o=(c,u,h,d)=>{s.add(...u);let f=Math.max(h,d*1.05)*0.5;r.position.set(0,h*0.5+f*1.7,f*4.7),r.lookAt(0,h*0.47,0),this.renderer.render(s,r),t[c]=this.canvas.toDataURL("image/png"),s.remove(...u)},l=(c,u,h,d,f,x,y=0)=>{let p=new ih(this.a,u,1,this.u,{skin:!!x,snow:0.15,relief:0,shine:0.2,leaf:u.startsWith("tree")||u==="bush",ore:u==="mine1",build:!x&&!!Xe[c]}),m=x?this.a.models[u].clips[x][0]+y:1;p.begin(),p.add(0,0,0,f,1,this.teams[e],m,x?m:9),p.end(),o(c,p.meshes,h,d);for(let b of p.meshes)b.geometry.dispose(),b.dispose()};l("villager","villager",1.25,0.8,-0.9,"walk",3),l("spear","captain",1.4,0.9,-0.9,"idle"),l("archer","archer",1.25,1,-0.9,"attack",6),l("knight","knight",1.9,1.7,-0.7,"idle"),l("scout","scout",1.75,1.6,-0.7,"idle"),l("catapult","catapult",1.3,2.1,-0.7,"idle"),l("tc","tc1",3,4.4,0),l("tc3","tc3",3.6,4.6,0),l("house","house1",1.6,2.2,0),l("depot","depot",1.9,2.3,0),l("farm","farm",0.4,2.2,0.4);for(let[c,u,h]of[["barracks",2,3.3],["range",2,3.3],["stable",1.8,3.2],["workshop",1.8,3.4],["smithy",1.7,2.3],["tower",3.9,1.6]])l(c,c,u,h,0);for(let[c,u]of[["food",kf()],["wood",zf()],["gold",Hf()]]){let h=new sh(u.build(),1,this.uMat,null);h.begin(),h.add(0,0,0,0.5,1,this.white),h.end(),o(c,[h.mesh],0.62,0.8)}return l("wonder","tree2",3.2,1.6,0),this.u.uFogOn.value=i,this.resize(),t}}class oh{you=-1;size=0;terrain="";players=[];starts=[];units=new Map;buildings=new Map;gifts=new Map;own=new Map;nodeAt=new Map;vis=new Uint8Array(1);explored=new Uint8Array(1);me={food:0,wood:0,gold:0,pop:0,cap:0,age:1,tools:0,weapons:0,armor:0,bell:0};stats=[];tick=0;pause=!1;wonder=null;start(e){this.you=e.you,this.size=e.size,this.terrain=e.terrain,this.players=e.players,this.starts=e.starts,this.units.clear(),this.buildings.clear(),this.gifts.clear(),this.own.clear(),this.nodeAt.clear();for(let[t,n,i,s]of e.nodes)this.nodeAt.set(s*e.size+i,{id:t,t:n});this.vis=new Uint8Array(e.size*e.size),this.explored=new Uint8Array(e.size*e.size);for(let t=0;t<e.explored.length;t++)if(e.explored[t]==="1")this.explored[t]=1;this.wonder=null,this.tick=0,this.pause=!1}get all(){return this.you<0}ally(e){return e>=0&&this.you>=0&&this.players[e].team===this.players[this.you].team}enemy(e){return e>=0&&!this.ally(e)}apply(e,t){if(this.tick=e.k,this.pause=e.pause,this.stats=e.pl,e.me){let[n,i,s,r,a,o,l,c,u,h]=e.me;this.me={food:n,wood:i,gold:s,pop:r,cap:a,age:o,tools:l,weapons:c,armor:u,bell:h}}for(let n of e.r)this.units.delete(n),this.buildings.delete(n),this.gifts.delete(n),this.own.delete(n);for(let n of e.e)if(n[1]===0){let[i,,s,r,a,o,l,c,u,h]=n,d=a/32,f=o/32,x=u/64*6.2832,y=this.units.get(i);if(!y)this.units.set(i,{id:i,t:jc[s],o:r,x:d,y:f,sx:d,sy:f,tx:d,ty:f,at:t,dir:x,tdir:x,hp:l,anim:c,carry:h,phase:i,walk:0,beat:0,hurt:0});else{if(l<y.hp)y.hurt=t;if(Math.hypot(d-y.x,f-y.y)>4)y.x=d,y.y=f;y.sx=y.x,y.sy=y.y,y.tx=d,y.ty=f,y.at=t,y.tdir=x,y.hp=l,y.anim=c,y.carry=h,y.o=r}}else if(n[1]===1){let[i,,s,r,a,o,l,c,u,h]=n,d=Ci[s],f=Xe[d].size,x=this.buildings.get(i);this.buildings.set(i,{id:i,t:d,o:r,tx:a,ty:o,size:f,x:a+f/2,y:o+f/2,hp:l,prog:c/100,age:u,busy:h===1,hurt:x&&l<x.hp?t:x?.hurt??0})}else if(n[1]===3)this.gifts.set(n[0],{id:n[0],x:n[4]/32,y:n[5]/32});for(let n of e.b)this.own.set(n[0],{queue:n[1],rally:n[2],rallyRes:n[3],auto:n[4],held:n[5]})}look(){let e=this.size,t=this.vis;t.fill(0);let n=(i,s,r)=>{let a=Math.max(0,Math.ceil(s-r-0.5)),o=Math.min(e-1,Math.floor(s+r-0.5));for(let l=a;l<=o;l++){let c=Math.sqrt(Math.max(0,r*r-(l+0.5-s)**2)),u=Math.max(0,Math.ceil(i-c-0.5)),h=Math.min(e-1,Math.floor(i+c-0.5));if(h>=u)t.fill(1,l*e+u,l*e+h+1),this.explored.fill(1,l*e+u,l*e+h+1)}};for(let i of this.units.values())if(this.ally(i.o))n(i.tx,i.ty,Ke[i.t].sight);for(let i of this.buildings.values())if(this.ally(i.o))n(i.x,i.y,(i.prog<1?3:Xe[i.t].sight)+i.size/2);if(this.wonder)n(this.wonder.x,this.wonder.y,3)}buildingAt(e,t){for(let n of this.buildings.values())if(e>=n.tx&&t>=n.ty&&e<n.tx+n.size&&t<n.ty+n.size)return n;return null}tileFree(e,t){let n=this.size;return e>=1&&t>=1&&e<n-1&&t<n-1&&this.explored[t*n+e]===1&&this.terrain[t*n+e]==="0"&&!this.nodeAt.has(t*n+e)&&!this.buildingAt(e+0.5,t+0.5)}}var mo=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),qf=(e)=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,Br="#3a2a18";class lh{root;feed;head;people;canvas;over;troops=new Map;land=null;grid="";size=0;last=null;html="";constructor(e){this.root=e;e.innerHTML='<header></header><div class="map"><canvas></canvas><canvas></canvas></div><div class="people"></div><div class="news" aria-live="polite"></div><button class="plain out" data-a="leave">Verlassen</button>',this.head=e.querySelector("header"),this.people=e.querySelector(".people"),this.feed=e.querySelector(".news"),[this.canvas,this.over]=[...e.querySelectorAll("canvas")],setInterval(()=>this.march(),80),new ResizeObserver(()=>{this.land=null,this.draw()}).observe(this.canvas)}open(){document.body.classList.add("watch"),this.root.hidden=!1,this.feed.innerHTML="",this.grid="",this.land=null,this.last=null,this.html="",this.troops.clear()}close(){document.body.classList.remove("watch"),this.root.hidden=!0}show(e){if(this.last=e,e.map&&e.map!==this.grid)this.grid=e.map,this.land=null;this.size=e.size;let t=new Set;for(let[r,a,o,l,c,u,h]of e.a){t.add(r);let d=this.troops.get(r);if(!d||Math.hypot(d.x-o,d.y-l)>6)this.troops.set(r,{o:a,x:o,y:l,tx:o,ty:l,n:c,dir:u,fight:h===1,trail:[[o,l]]});else{Object.assign(d,{tx:o,ty:l,n:c,dir:u,fight:h===1});let[f,x]=d.trail.at(-1);if(Math.hypot(f-o,x-l)>1.2)d.trail.push([o,l]);if(d.trail.length>14||u<0&&d.trail.length>1)d.trail.shift()}}for(let r of this.troops.keys())if(!t.has(r))this.troops.delete(r);this.root.classList.toggle("found",e.open),this.root.style.setProperty("--n",String(e.players.length));let n=e.wonder,i=e.pause?"Pause":n?`Weihnachtsbaum von ${mo(e.players[n[0]].name)}: noch ${qf(n[1])}`:e.open?"Alle haben sich gefunden":"Die Karte erscheint, sobald jeder jeden gefunden hat",s=`<header><b>${qf(e.k/pi)}</b><span>${i}</span></header>`+e.players.map((r,a)=>{let[o,l,c,u,h]=e.pl[a],d=e.met[a],f=e.players.map((x,y)=>({q:x,j:y})).filter(({q:x,j:y})=>x.team!==r.team&&e.pl[y][1]);return`<section class="${l?"":"dead"}" style="--c:${on[r.color]}">
        <h3>${mo(r.name)}</h3>
        <p class="age">${l?Rn[o]:"Besiegt"}</p>
        <div class="steps" aria-label="Zeitalter ${o} von 3">${[1,2,3].map((x)=>`<i class="${x<=o?"on":""}"></i>`).join("")}</div>
        <dl><div><dt>Einwohner</dt><dd>${c}</dd></div><div><dt>Gesammelt</dt><dd>${u}</dd></div><div><dt>Besiegt</dt><dd>${h}</dd></div></dl>
        ${e.open||!d||!l?"":`<div class="met"><span>Gefunden</span>${f.map(({q:x,j:y})=>d.includes(y)?`<i class="on" style="background:${on[x.color]}" title="${mo(x.name)}"></i>`:`<i title="${mo(x.name)}">?</i>`).join("")}</div>`}
      </section>`}).join("");if(s!==this.html){this.html=s;let r=document.createElement("div");r.innerHTML=s,this.head.replaceChildren(...r.firstElementChild.childNodes),r.firstElementChild.remove(),this.people.replaceChildren(...r.children)}this.draw()}draw(){let e=this.last,t=this.canvas;if(!e?.open||!this.grid||!t.clientWidth)return;let n=Math.round(t.clientWidth*Math.min(2,devicePixelRatio));if(t.width!==n)t.width=t.height=n,this.land=null;let i=t.getContext("2d"),s=n/this.size;this.land??=this.drawLand(n),i.setTransform(1,0,0,1,0,0),i.drawImage(this.land,0,0),i.setTransform(s,0,0,s,0,0),i.lineJoin="round";let r=e.b.map(([a,o,l,c,u])=>({t:Ci[a],o,tx:l,ty:c,prog:u,size:Xe[Ci[a]].size}));e.players.forEach((a,o)=>{let l=r.filter((u)=>u.o===o);if(!l.length)return;let c=new Path2D;for(let u of l){let h=u.tx+u.size/2,d=u.ty+u.size/2,f=u.size/2+1.9;c.moveTo(h+f,d),c.arc(h,d,f,0,7)}i.fillStyle=on[a.color]+"40",i.fill(c)});for(let a of r.sort((o,l)=>o.ty+o.size-l.ty-l.size))i.save(),i.translate(a.tx+a.size/2,a.ty+a.size/2),i.globalAlpha=a.prog<100?0.45:1,$y(i,a.t,a.size,on[e.players[a.o].color]),i.restore();e.players.forEach((a,o)=>{let l=r.filter((y)=>y.o===o),c=l.find((y)=>y.t==="tc")??l[0];if(!c)return;i.font=`600 ${this.size*0.036}px Grenze, serif`,i.textAlign="center",i.textBaseline="middle";let u=i.measureText(a.name).width/2+0.9,h=this.size*0.023,d=Math.max(u+1,Math.min(this.size-u-1,c.tx+c.size/2)),f=Math.max(...l.filter((y)=>Math.abs(y.tx-c.tx)<u+3&&Math.abs(y.ty-c.ty)<11).map((y)=>y.ty+y.size)),x=Math.min(this.size-h-1,f+h+0.5);i.fillStyle="#f3e6c6",i.strokeStyle=on[a.color],i.lineWidth=0.32,i.beginPath(),i.rect(d-u,x-h,u*2,h*2),i.fill(),i.stroke(),i.fillStyle=Br,i.fillText(a.name,d,x+this.size*0.002)})}march(){let e=this.over,t=this.last;if(this.root.hidden||!t?.open||!e.clientWidth)return;if(e.width!==this.canvas.width)e.width=e.height=this.canvas.width;let n=e.getContext("2d"),i=e.width/this.size,s=this.size/80;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e.width,e.height),n.setTransform(i,0,0,i,0,0),n.lineJoin=n.lineCap="round";let r=performance.now()/260;for(let a of this.troops.values()){a.x+=(a.tx-a.x)*0.16,a.y+=(a.ty-a.y)*0.16;let o=on[t.players[a.o].color];for(let[l,c]of[[0.75,"#f3e6c6"],[0.42,o]]){if(a.trail.length<2)break;n.strokeStyle=c,n.lineWidth=l*s,n.setLineDash([0.9*s,1.1*s]),n.beginPath();for(let[u,h]of a.trail.slice(0,-1))n.lineTo(u,h);n.lineTo(a.x,a.y),n.stroke()}if(n.setLineDash([]),n.save(),n.translate(a.x,a.y),n.scale(s,s),a.dir>=0)n.save(),n.rotate(a.dir),n.fillStyle=o,n.strokeStyle=Br,n.lineWidth=0.2,n.beginPath(),n.moveTo(4,0),n.lineTo(2.3,-1.05),n.lineTo(2.3,1.05),n.closePath(),n.fill(),n.stroke(),n.restore();if(a.fight){let l=2.5+Math.sin(r)*0.35;n.fillStyle="#e8a02a",n.strokeStyle="#8c1f14",n.lineWidth=0.26,n.beginPath();for(let c=0;c<16;c++)n.lineTo(Math.cos(c*0.3927)*l*(c%2?0.68:1),Math.sin(c*0.3927)*l*(c%2?0.68:1));n.closePath(),n.fill(),n.stroke()}n.fillStyle=o,n.strokeStyle="#f3e6c6",n.lineWidth=0.34,n.beginPath(),n.moveTo(-1.35,-1.4),n.lineTo(1.35,-1.4),n.lineTo(1.35,0.35),n.quadraticCurveTo(1.2,1.3,0,1.85),n.quadraticCurveTo(-1.2,1.3,-1.35,0.35),n.closePath(),n.fill(),n.stroke(),n.font="800 2px Alegreya, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=0.4,n.strokeStyle=Br,n.strokeText(String(a.n),0,-0.02),n.fillStyle="#fff",n.fillText(String(a.n),0,-0.02),n.restore()}}drawLand(e){let t=document.createElement("canvas"),n=this.size,i=e/n;t.width=t.height=e;let s=t.getContext("2d");s.fillStyle="#e6d6b0",s.fillRect(0,0,e,e),s.scale(i,i);let r=7,a=()=>((r=r*16807%2147483647)-1)/2147483646;for(let u=0;u<260;u++)s.fillStyle=u%2?"#c9b07c18":"#fff4d620",s.beginPath(),s.ellipse(a()*n,a()*n,2+a()*8,1+a()*5,a()*3,0,7),s.fill();let o=(u)=>[...this.grid].flatMap((h,d)=>h===u?[[d%n,Math.floor(d/n)]]:[]),l=o("1");for(let[u,h]of[[1.12,"#7f9aa0"],[0.9,"#bfd3d0"]]){s.fillStyle=h,s.beginPath();for(let[d,f]of l)s.moveTo(d+0.5+u,f+0.5),s.arc(d+0.5,f+0.5,u,0,7);s.fill()}s.strokeStyle="#8fabaf",s.lineWidth=0.13,s.beginPath();for(let[u,h]of l)if((u*3+h*5)%11===0)s.moveTo(u-0.4,h+0.5),s.lineTo(u+1.3,h+0.5);s.stroke(),s.lineJoin="round",s.lineWidth=0.13,s.strokeStyle="#41513a";for(let[u,h]of o("2")){let d=u+0.5+(a()-0.5)*0.5,f=h+0.9,x=1.35+a()*0.5;s.fillStyle=a()<0.5?"#7f9069":"#6f8460",s.beginPath(),s.moveTo(d-0.55,f),s.lineTo(d,f-x),s.lineTo(d+0.55,f),s.closePath(),s.fill(),s.stroke()}s.strokeStyle="#7a5a14",s.fillStyle="#dba62e";for(let[u,h]of o("4"))s.beginPath(),s.moveTo(u,h+0.9),s.lineTo(u+0.25,h+0.2),s.lineTo(u+0.75,h+0.1),s.lineTo(u+1,h+0.9),s.closePath(),s.fill(),s.stroke();s.fillStyle="#a8432f";for(let[u,h]of o("3"))s.beginPath(),s.arc(u+0.5,h+0.5,0.26,0,7),s.fill();let c=s.createRadialGradient(n/2,n/2,n*0.42,n/2,n/2,n*0.74);return c.addColorStop(0,"#7a552000"),c.addColorStop(1,"#5a3a12a0"),s.fillStyle=c,s.fillRect(0,0,n,n),s.strokeStyle="#5b4526",s.lineWidth=0.5,s.strokeRect(0.6,0.6,n-1.2,n-1.2),t}}function $y(e,t,n,i){let s=n/2,r=(...o)=>{e.beginPath();for(let l=0;l<o.length;l+=2)e.lineTo(o[l]*s,o[l+1]*s);e.closePath(),e.fill(),e.stroke()};e.strokeStyle=Br,e.fillStyle=i,e.lineWidth=0.17;let a="#f3e6c6";if(t==="farm"){e.fillStyle="#d9b95c",r(-0.85,-0.85,0.85,-0.85,0.85,0.85,-0.85,0.85),e.beginPath();for(let o of[-0.42,0,0.42])e.moveTo(o*s,-0.85*s),e.lineTo(o*s,0.85*s);e.stroke()}else if(t==="tower")e.scale(1.5,1.5),r(-0.55,1,-0.55,-0.7,-0.8,-0.7,-0.8,-1.3,-0.3,-1.3,-0.3,-1,0.3,-1,0.3,-1.3,0.8,-1.3,0.8,-0.7,0.55,-0.7,0.55,1);else if(t==="wonder"){e.fillStyle="#3f6b3c";for(let o of[0.45,-0.1,-0.65])r(-0.8-o*0.35,o+0.5,0,o-0.45,0.8+o*0.35,o+0.5);e.fillStyle="#e8b437",e.beginPath(),e.arc(0,-1.15*s,0.24*s,0,7),e.fill(),e.stroke()}else if(t==="tc")e.fillStyle=a,r(-0.85,0.85,-0.85,-0.1,0.85,-0.1,0.85,0.85),e.fillStyle=i,r(-1,-0.05,-0.62,-0.62,0.62,-0.62,1,-0.05),e.fillStyle=a,r(-0.3,0.85,-0.3,-0.75,0.3,-0.75,0.3,0.85),e.fillStyle=i,r(-0.42,-0.7,0,-1.25,0.42,-0.7),e.fillStyle=Br,r(-0.13,0.85,-0.13,0.35,0.13,0.35,0.13,0.85);else if(e.fillStyle=a,r(-0.7,0.8,-0.7,-0.1,0.7,-0.1,0.7,0.8),e.fillStyle=i,r(-0.92,-0.05,0,-0.85,0.92,-0.05),["barracks","range","stable","workshop"].includes(t))e.lineWidth=0.24,e.beginPath(),e.moveTo(-0.3*s,0.1*s),e.lineTo(0.3*s,0.65*s),e.moveTo(0.3*s,0.1*s),e.lineTo(-0.3*s,0.65*s),e.stroke()}var Xt=(e)=>document.getElementById(e),tn=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),rp=new URLSearchParams(location.search),Mt=Xt("view"),fs=Xt("hud"),go=Xt("panel"),Ii=Xt("screen"),$t=Xt("pop"),ap=Xt("feed"),ie=new ah(Mt),hs=new lh(Xt("tv")),G=new oh,It=null,Yt="menu",_n=!1,Eo=rp.get("watch")==="1",kn=(rp.get("room")??"").toUpperCase().slice(0,4),us="";try{us=localStorage.getItem("wr-name")??""}catch{}var Wr=null,yo="",Yy=!0,vo="",gn={},$f=-1,di=!1,hi=!1,Gt=new Set,Rt=0,Ze=null,Vs=!1,Ht=(e)=>It?.send({t:"cmd",cmd:e});function op(){if(Yt="menu",fs.hidden=!0,$t.hidden=!0,Wr=null,hs.close(),Ii.innerHTML=`<div class="start">
    <h1>Winterreich</h1>
    <p class="lead">Baue dein Dorf im Schnee, sammle Vorräte und erobere die Rathäuser der anderen.</p>
    <label>Dein Name<input id="name" maxlength="14" autocomplete="off" placeholder="z. B. Paul" value="${tn(us)}"></label>
    ${hi&&kn?`<button class="cta" data-a="join">Raum ${tn(kn)} beitreten</button>`:""}
    ${hi?`<button class="${kn?"plain":"cta"}" data-a="create">Neue Runde mit anderen</button>`:""}
    <button class="${hi?"plain":"cta"}" data-a="solo">Gegen Computer spielen</button>
    ${hi?'<div class="rooms" id="rooms"></div>':""}
    <p class="credit">Modelle und Texturen: <a href="http://www.wildfiregames.com/" target="_blank" rel="noopener">Wildfire Games</a> (0 A.D.), <a href="http://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>, bearbeitet</p>
  </div>`,hi)lp()}async function lp(){try{let t=(await(await fetch("/api/games")).json()).find((i)=>i.id==="winterreich")?.rooms.filter((i)=>i.players.length&&i.code!==kn)??[],n=document.getElementById("rooms");if(n)n.innerHTML=t.map((i)=>`<button class="plain" data-a="open:${i.code}">${i.running?"Zuschauen bei":"Mitspielen bei"} ${tn(i.players.slice(0,3).join(", "))}</button>`).join("")}catch{}if(Yt==="menu")setTimeout(lp,3000)}function cp(){let e=document.getElementById("name");if(e)us=e.value.trim().slice(0,14);try{localStorage.setItem("wr-name",us)}catch{}}function hp(){_n=!0,It=th("",!0,yh);let e=It.host;e.seats=[0,1].map((t)=>({pid:null,name:"",color:t*2,team:t,bot:5,on:!0,offAt:0})),e.start(4242);for(let t=0;t<1900;t++){for(let n of e.bots)n.step();e.game.step()}e.game.events=[],e.game.gone=[],e.clients.forEach((t)=>{t.known.clear()}),e.sync(e.clients.get("me")),ie.u.uFogOn.value=0}function up(e){It?.close(),_n=!1,di=!1,It=e()}function kr(e,t=!1){cp(),kn=e,Eo=t;try{history.replaceState(null,"",`?room=${e}${t?"&watch=1":""}`)}catch{}up(()=>If(e,us,t,yh,(n)=>{if(Yy=n,!n)Nt("Verbindung weg, versuche es neu …","alarm");else if(Yt==="game")Nt("Wieder verbunden","good")})),fetch("/api/info").then((n)=>n.json()).then((n)=>{let i=/^(localhost|127\.|10\.|192\.168\.|172\.)/.test(location.hostname);if(yo=`${location.protocol}//${i?n.advertisedHost:location.host}/g/winterreich/?room=${e}`,Yt==="lobby")fh()}).catch(()=>{})}function Zy(){cp(),Eo=!1,up(()=>th(us||"Spieler 1",!1,yh)),It.send({t:"bot+"})}function fh(){let e=Wr;if(!e||_n)return;Yt="lobby",fs.hidden=!0,$t.hidden=!0,hs.close();let t="";if(!It.local&&yo&&typeof qrcode==="function"){let s=qrcode(0,"M");s.addData(yo),s.make(),t=s.createSvgTag({scalable:!0,margin:0})}let n=e.seats.some((s,r)=>e.seats.some((a,o)=>o!==r&&a.team===s.team)),i=(s,r)=>{let a=r===e.you;return`<li class="${s.on?"":"off"}"><button class="sw" style="background:${on[s.color]}" ${a?'data-a="color" aria-label="Farbe wechseln"':"disabled"}></button>
      <span class="nm">${tn(s.name)}${a?" (du)":""}</span>
      ${s.bot?`<button class="t" ${e.boss?`data-a="bot:${r}"`:"disabled"}>${Zr[s.bot]}</button>`:""}
      <button class="t" ${e.boss?`data-a="team:${r}"`:a?'data-a="myteam"':"disabled"}>Team ${s.team+1}</button>
      ${e.boss&&!a?`<button class="t" data-a="kick:${r}" aria-label="${tn(s.name)} entfernen">✕</button>`:""}</li>`};Ii.innerHTML=`<div class="card ${It.local?"one":""}"><h2>${It.local?"Gegen Computer":"Wer spielt mit?"}</h2>
    <div><ul class="seats">${e.seats.map(i).join("")}</ul>
      ${e.seats.length<6&&e.boss?'<div class="acts"><button class="plain" data-a="bot+">Computer hinzufügen</button></div>':""}
      <div class="acts"><button class="plain" data-a="leave">Zurück</button>${e.boss?'<button class="cta" data-a="start">Spiel starten</button>':""}</div>
      ${vo?`<p class="err">${tn(vo)}</p>`:""}
      <p class="hint">${e.boss?n?"Gleiche Teamnummer heißt: ihr spielt zusammen.":e.seats.some((s)=>s.bot)?"Tippe auf die Stärke oder „Team“, um es zu ändern.":"Mit gleicher Teamnummer spielt ihr zusammen.":e.you<0?"Dieser Bildschirm schaut zu.":"Gleich geht’s los. Wer den Raum geöffnet hat, startet das Spiel."}</p>
    </div>
    ${It.local?"":`<div class="join"><div class="qr">${t}</div><div style="margin-top:8px">Im selben WLAN scannen<b>${tn(yo.replace(/^https?:\/\//,""))}</b></div>
      ${Eo?"":'<button class="t" data-a="tv" style="margin-top:8px;text-decoration:underline">Auf dem Fernseher zeigen</button>'}</div>`}
  </div>`,vo=""}function yh(e){switch(e.t){case"lobby":if(Wr=e,!_n&&Wr.phase==="lobby")di=!1,fh();break;case"err":vo=String(e.msg),fh();break;case"start":Jy(e);break;case"s":jy(e);break;case"tv":Ky(e);break}}function Jy(e){G.start(e),ie.loadMap(e.size,e.terrain,e.starts,e.nodes,e.seed),Gt.clear(),Rt=0,Ze=null,di=!1,ap.innerHTML="",Xs.clear(),wh=!1,_h=!1;let t=e.starts[Math.max(0,e.you)];if(ie.target.set(t.x+(e.size/2-t.x)*0.08,0,t.y+(e.size/2-t.y)*0.08),ie.dist=_n?23:Mt.clientHeight>Mt.clientWidth?29:25,_n)return;ie.u.uFogOn.value=e.you>=0?1:0,Yt="game",Ii.innerHTML="",fs.hidden=!1;let n=e.players[Math.max(0,e.you)].color;if($f!==n)gn=ie.portraits(n),$f=n;hs.close(),$e("tune"),mh=gh=xh=""}function Ky(e){if(G.you=-1,G.players=e.players,G.stats=e.pl,G.tick=e.k,Yt!=="tv")Yt="tv",di=!1,Ii.innerHTML="",fs.hidden=$t.hidden=!0,hs.open(),$e("tune");hs.show(e);for(let t of e.v)dp(t)}function jy(e){G.apply(e,performance.now());for(let t of e.n){let n=ie.removeNode(t);if(n){if(G.nodeAt.delete(n.y*G.size+n.x),n.t===0&&Qy(n.x,n.y))ie.burst(n.x+0.5,n.y+0.5,10,[0.95,0.97,1],0.9)}}for(let t of e.v)dp(t);for(let t of Gt)if(!G.units.get(t))Gt.delete(t);if(Rt&&!G.buildings.has(Rt))Rt=0}var Qy=(e,t)=>G.all||G.vis[(t|0)*G.size+(e|0)]===1,bo=(e,t)=>Math.max(0,1-Math.hypot(e-ie.target.x,t-ie.target.z)/(ie.dist*0.9))*Math.min(1,26/ie.dist),os=(e,t,n)=>{if(!_n)$e(e,bo(t,n))},zr=[];function dp(e){let[t,n,i,s,r,a,o]=e;switch(t){case"shot":ie.shoot(n,i,s,r,a,o,Number(a)?1.2:G.buildingAt(n,i)?2.4:0.7),os(Number(a)?"boom":"arrow",n,i);break;case"die":ie.burst(i,s,12,[0.95,0.97,1],1),os("die",i,s);break;case"fall":for(let l=0;l<4;l++)ie.burst(Number(i)+(Math.random()-0.5)*Number(r),Number(s)+(Math.random()-0.5)*Number(r),14,l%2?[0.5,0.4,0.33]:[0.9,0.93,1],2,0.8);ie.shake=Math.max(ie.shake,0.25*bo(i,s)),os("fall",i,s);break;case"sleigh":if(ie.fly(s),!_n)Nt("Der Schlitten kommt! Schnapp dir die Geschenke in der Mitte.","good"),$e("sleigh"),zr.push({x:n,y:i,t:ie.time,color:"#ffd05a"});break}if(_n)return;switch(t){case"alarm":if(Number(s)&&bo(n,i)>0.25)break;Nt(Number(s)?"Deine Truppen kämpfen!":"Du wirst angegriffen!","alarm",{x:n,y:i}),$e("alarm"),navigator.vibrate?.(80),zr.push({x:n,y:i,t:ie.time,color:"#ff5a4d"});break;case"warn":Nt(String(n),""),$e("warn");break;case"news":Nt(String(n),"good");break;case"chat":if(Nt(`<b style="color:${ev(n)}">${tn(G.players[n].name)}</b> ${tn(String(i))}`,"",void 0,!0),Number(n)!==G.you)$e("tap");break;case"tech":Nt(String(n),"good"),$e("done");break;case"age":if(Nt(Number(n)===G.you?`Willkommen in der ${Rn[Number(i)]}! Neue Gebäude sind frei.`:String(s),"good"),Number(n)===G.you){$e("age");for(let l of G.buildings.values())if(l.o===G.you)ie.burst(l.x,l.y,10,[1,0.8,0.3],1.6,1.5)}break;case"built":if($e("done",bo(i,s)+0.3),ie.burst(i,s,14,[1,0.85,0.45],1.3,0.8),n==="farm")Xs.add("farm");break;case"gift":Nt(`Im Geschenk: ${String(n)}!`,"good"),$e("gift"),ie.burst(i,s,26,[1,0.8,0.3],1.8);break;case"bell":$e("bell"),Nt(Number(n)?"Alle Dorfbewohner ins Rathaus!":"Zurück an die Arbeit!","");break;case"wonder":G.wonder={o:n,x:i,y:s,tick:G.tick},Nt(G.ally(n)?"Euer Weihnachtsbaum steht! Verteidigt ihn.":`${G.players[n].name} hat den Weihnachtsbaum gebaut. Reißt ihn um!`,G.ally(n)?"good":"alarm",{x:i,y:s}),$e("age");break;case"lost":if($e("lose"),ie.u.uFogOn.value=0,Gt.clear(),Rt=0,!di)Nt("Dein letztes Rathaus ist gefallen. Du kannst weiter zuschauen.","alarm");break;case"win":tv(Number(n),String(i));break}}var ev=(e)=>["#ff8a90","#8cb7ff","#ffd05a","#cf9cf5","#6fdcc6","#ffb27a"][G.players[e].color];function Nt(e,t="",n,i=!1){let s=document.createElement(n?"button":"div");if(s.className=t,i)s.innerHTML=e;else s.textContent=e;if(n)s.onclick=()=>So(n.x,n.y);let r=Yt==="tv"?hs.feed:ap;r.append(s);while(r.children.length>(Yt==="tv"?2:4))r.firstChild.remove();setTimeout(()=>s.remove(),t==="alarm"?7000:5000)}function tv(e,t){di=!0;let n=G.you>=0&&G.players[G.you].team===e;$e(n?"win":G.you>=0?"lose":"win"),ie.u.uFogOn.value=0,Gt.clear(),Rt=0,Ze=null;let i=G.players.filter((s)=>s.team===e).map((s)=>s.name).join(" und ");setTimeout(()=>{if(!di)return;fs.hidden=!0,hs.close();let s=G.players.map((r,a)=>`<tr><td><span class="sw" style="background:${on[r.color]}"></span>${tn(r.name)}</td>${[3,4,5,6].map((o)=>`<td>${G.stats[a]?.[o]??0}</td>`).join("")}</tr>`).join("");Ii.innerHTML=`<div class="card one"><h2>${n?"Gewonnen!":G.you>=0?"Verloren":`${tn(i)} gewinnt`}</h2>
      <p class="hint" style="margin:0 0 6px">${tn(t)}.${n?"":G.you>=0?` Sieger: ${tn(i)}.`:""}</p>
      <table><tr><th></th><th>Gesammelt</th><th>Besiegt</th><th>Verloren</th><th>Geschenke</th></tr>${s}</table>
      <div class="acts"><button class="plain" data-a="leave">Beenden</button>${Wr?.boss?'<button class="cta" data-a="again">Nochmal spielen</button>':'<p class="hint">Der Spielleiter startet die nächste Runde.</p>'}</div></div>`},2600)}var ui=(e)=>!!e&&e.o===G.you,vh=()=>[...Gt].map((e)=>G.units.get(e)).filter((e)=>ui(e)),qs=()=>vh().filter((e)=>e.t==="villager");function xn(e,t=0){Gt.clear();for(let n of e)Gt.add(n);Rt=t,Ze=null,Vs=!1,fp=0,ds()}var fp=0,Mo=[],as=(e,t,n)=>{Mo.push({x:e,y:t,t:ie.time,color:n})};function Yf(e,t,n,i){let s=null,r=i;for(let a of G.units.values()){if(!n(a))continue;let o=ie.screen(a.x,0.55,a.y),l=Math.hypot(o.x-e,o.y-t);if(l<r)r=l,s=a}return s}function nv(e,t){let n=ie.ground(e,t),i=G.buildingAt(n.x,n.y);if(i)return i;for(let s of[1,2]){let r=G.buildingAt(n.x+s*0.9,n.y+s*0.9);if(r&&(r.t==="tc"||r.t==="wonder"||r.t==="tower"||s===1)&&r.t!=="farm")return r}return null}var ch={t:0,id:0};function pp(e,t){if(Yt!=="game"||di||G.you<0)return;$t.hidden=!0;let n=ie.ground(e,t);if(Ze){Mh(n.x,n.y);return}let i=vh(),s=i.filter((c)=>c.t!=="villager");if(i.length){let c=Yf(e,t,(u)=>G.enemy(u.o),30);if(c){Ht({c:"target",ids:[...Gt],id:c.id}),as(c.x,c.y,"#ff5a4d"),$e("order");return}}let r=Yf(e,t,ui,i.length?17:34);if(r){let c=performance.now();if(ch.id===r.id&&c-ch.t<380){let{clientWidth:u,clientHeight:h}=Mt;xn([...G.units.values()].filter((d)=>{if(!ui(d)||d.t!==r.t)return!1;let f=ie.screen(d.x,0,d.y);return f.x>0&&f.y>0&&f.x<u&&f.y<h}).map((d)=>d.id))}else xn([r.id]);ch={t:c,id:r.id},$e("tap");return}let a=null;for(let c of G.gifts.values()){let u=ie.screen(c.x,0.4,c.y);if(Math.hypot(u.x-e,u.y-t)<34)a=c}if(a&&i.length){Ht({c:"target",ids:[...Gt],id:a.id}),as(a.x,a.y,"#ffd05a"),$e("order");return}let o=nv(e,t);if(i.length){if(o&&G.enemy(o.o)){Ht({c:"target",ids:[...Gt],id:o.id}),as(o.x,o.y,"#ff5a4d"),$e("order");return}if(o&&o.o===G.you){let u=qs();if(u.length&&!s.length&&(o.prog<1||o.hp<100||o.t==="farm"||Xe[o.t].drop&&u.some((h)=>h.carry))){Ht({c:"target",ids:[...Gt],id:o.id}),as(o.x,o.y,"#8fe08a"),$e("order");return}xn([],o.id),$e("tap");return}let c=Zf(n.x,n.y);if(c&&qs().length){Ht({c:"target",ids:[...Gt],id:c.id}),as(c.x,c.y,"#8fe08a"),$e("order");return}Ht({c:"move",ids:[...Gt],x:n.x,y:n.y}),as(n.x,n.y,s.length?"#ffb27a":"#ffe2a8"),$e("order");return}if(o){xn([],o.id),$e("tap");return}let l=G.buildings.get(Rt);if(l&&l.o===G.you&&l.prog>=1&&Xe[l.t].trains){let c=Zf(n.x,n.y);Ht({c:"rally",id:Rt,x:c?.x??n.x,y:c?.y??n.y,n:c?.id??0}),as(c?.x??n.x,c?.y??n.y,"#ffd05a"),$e("order");return}if(Rt)xn([])}function Zf(e,t){let n=null,i=0.95;for(let s=0;s<=2;s++)for(let r=0;r<=2;r++){let a=Math.floor(e)+r-(r?0:0),o=Math.floor(t)+s,l=G.nodeAt.get(o*G.size+a);if(!l||!G.explored[o*G.size+a])continue;let c=l.t===0?0.55:0.15,u=Math.min(Math.hypot(a+0.5-e,o+0.5-t),Math.hypot(a+0.5-c-e,o+0.5-c-t));if(u<i)i=u,n={id:l.id,x:a+0.5,y:o+0.5}}return n}function iv(e,t,n,i){let s=Math.min(e,n),r=Math.max(e,n),a=Math.min(t,i),o=Math.max(t,i),l=[...G.units.values()].filter((h)=>{if(!ui(h))return!1;let d=ie.screen(h.x,0.4,h.y);return d.x>=s&&d.x<=r&&d.y>=a&&d.y<=o}),c=l.filter((h)=>h.t!=="villager"&&h.t!=="scout"),u=l.filter((h)=>h.t==="villager");if(l.length)xn((c.length?c:u.length?u:l).map((h)=>h.id)),$e("tap")}function bh(e,t,n){for(let i=0;i<Xe[e].size;i++)for(let s=0;s<Xe[e].size;s++)if(!G.tileFree(t+s,n+i))return!1;return!0}function Mh(e,t){if(!Ze)return;let n=Xe[Ze.t].size;Ze.x=Math.max(1,Math.min(G.size-1-n,Math.round(e-n/2))),Ze.y=Math.max(1,Math.min(G.size-1-n,Math.round(t-n/2))),ds()}function mp(e,t,n){let i=qs(),s=ie.ground(Mt.clientWidth/2,Mt.clientHeight*0.42),r=t??s.x,a=n??s.y,o=Xe[e].size;Ze={t:e,x:0,y:0},Mh(r,a);let l=1e9,c=Ze.x,u=Ze.y;for(let h=-7;h<=7;h++)for(let d=-7;d<=7;d++){let f=Math.hypot(d,h);if(f<l&&bh(e,Ze.x+d,Ze.y+h))l=f,c=Ze.x+d,u=Ze.y+h}Ze.x=c,Ze.y=u,ds()}function sv(){if(!Ze)return;let{t:e,x:t,y:n}=Ze,i=Xe[e].size;if(!bh(e,t,n)){Nt("Hier ist kein Platz"),$e("warn");return}let s=qs().sort((a,o)=>Math.hypot(a.x-t,a.y-n)-Math.hypot(o.x-t,o.y-n));if(e==="farm")s=s.slice(0,1);Ht({c:"place",ids:s.map((a)=>a.id),b:e,x:t,y:n}),$e("build");let r=(e==="farm"||e==="house")&&cs(Xe[e].cost,2);if(Ze=null,e==="farm"){for(let a of s)if(Gt.size>1)Gt.delete(a.id)}if(r&&e==="farm"&&qs().length)mp(e,t+i*1.5,n+i/2);ds()}var Bn=new Map,ls=!1,Vt=null,wo=0,To=!1,Hr=0,On={x:0,y:0},Jf=Xt("box");function Vr(e){if(!Vt){Jf.style.display="none";return}Object.assign(Jf.style,{display:"block",left:Math.min(Vt.x0,e.x)+"px",top:Math.min(Vt.y0,e.y)+"px",width:Math.abs(e.x-Vt.x0)+"px",height:Math.abs(e.y-Vt.y0)+"px"})}Mt.addEventListener("pointerdown",(e)=>{if(Po(),Yt!=="game")return;try{Mt.setPointerCapture(e.pointerId)}catch{}let t={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:e.timeStamp,moved:!1,mouse:e.pointerType==="mouse",button:e.button};if(Bn.set(e.pointerId,t),On={x:0,y:0},clearTimeout(wo),To=!1,Bn.size===1){if(Ze){let n=ie.ground(t.x,t.y),i=Xe[Ze.t].size;To=Math.hypot(n.x-Ze.x-i/2,n.y-Ze.y-i/2)<i*0.7+1.2}else if(ls)Vt={x0:t.x0,y0:t.y0};else if(!t.mouse&&G.you>=0)wo=setTimeout(()=>{if(!t.moved&&Bn.size===1)Vt={x0:t.x0,y0:t.y0},navigator.vibrate?.(25),Vr(t)},300)}else Vt=null,Vr(t),Hr=0});Mt.addEventListener("pointermove",(e)=>{let t=Bn.get(e.pointerId);if(!t)return;let{x:n,y:i}=t;if(t.x=e.clientX,t.y=e.clientY,!t.moved&&Math.hypot(t.x-t.x0,t.y-t.y0)>(t.mouse?5:11)){t.moved=!0,clearTimeout(wo);let a=!t.mouse&&e.timeStamp-t.t>300&&Bn.size===1;if((t.mouse&&t.button===0||a)&&!Ze&&!Vt&&G.you>=0)Vt={x0:t.x0,y0:t.y0}}if(Bn.size===2){let[a,o]=[...Bn.values()],l=Math.hypot(a.x-o.x,a.y-o.y),c=(a.x+o.x)/2,u=(a.y+o.y)/2;if(Hr)ie.dist*=Hr/l,ie.pan(c+(n-t.x)/2,u+(i-t.y)/2,c,u);Hr=l,a.moved=o.moved=!0;return}if(Vt){Vr(t);return}if(!t.moved)return;if(To&&Ze){let a=ie.ground(t.x,t.y-(t.mouse?0:46));Mh(a.x,a.y);return}let s=ie.target.x,r=ie.target.z;ie.pan(n,i,t.x,t.y),On={x:On.x*0.6+(ie.target.x-s)*0.4,y:On.y*0.6+(ie.target.z-r)*0.4}});var gp=(e)=>{let t=Bn.get(e.pointerId);if(!t)return;if(Bn.delete(e.pointerId),clearTimeout(wo),Hr=0,Vt){if(Math.hypot(t.x-Vt.x0,t.y-Vt.y0)>12){iv(Vt.x0,Vt.y0,t.x,t.y),ls=!1,Vt=null,Vr(t);return}if(Vt=null,Vr(t),!ls)return}if(!t.moved&&e.type==="pointerup"&&!Bn.size)pp(t.x,t.y);if(t.moved&&!To)return;On={x:0,y:0}};Mt.addEventListener("pointerup",gp);Mt.addEventListener("pointercancel",gp);Mt.addEventListener("contextmenu",(e)=>e.preventDefault());Mt.addEventListener("wheel",(e)=>{if(e.preventDefault(),Yt==="game"){let t=ie.ground(e.clientX,e.clientY);ie.dist*=Math.exp(e.deltaY*0.0012),ie.placeCamera();let n=ie.ground(e.clientX,e.clientY);ie.target.x+=t.x-n.x,ie.target.z+=t.y-n.y}},{passive:!1});var Fn=new Set;window.addEventListener("keydown",(e)=>{if(e.target instanceof HTMLInputElement){if(e.key==="Enter"){let t=Ii.querySelector(".cta");if(t)Xr(t.dataset.a)}return}if(Fn.add(e.key.toLowerCase()),e.key==="Escape")Ze=null,xn([])});window.addEventListener("keyup",(e)=>Fn.delete(e.key.toLowerCase()));window.addEventListener("blur",()=>Fn.clear());var ph=null,Sh=(e)=>e?.closest("[data-a]")?.dataset.a??"";document.addEventListener("pointerdown",(e)=>{if(Po(),ph={a:Sh(e.target),x:e.clientX,y:e.clientY},!$t.hidden&&!e.target.closest("#pop,#menuBtns"))$t.hidden=!0});document.addEventListener("pointerup",(e)=>{let t=ph;if(ph=null,t?.a&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<14&&Sh(document.elementFromPoint(e.clientX,e.clientY))===t.a)Xr(t.a)});document.addEventListener("click",(e)=>{if(e.detail===0){let t=Sh(e.target);if(t)Xr(t)}});function So(e,t){let n=ie.dist*(Mt.clientHeight<480?0.13:0.08);ie.target.x=e+n,ie.target.z=t+n}var rv=0,av=0;function Xr(e){let[t,n]=e.split(":"),i=Number(n);switch(t){case"create":kr(eh());break;case"join":kr(kn);break;case"open":kr(n);break;case"solo":Zy();break;case"leave":It?.close(),It=null,kn="";try{history.replaceState(null,"",location.pathname)}catch{}hp(),op();break;case"tv":open(`${location.pathname}?room=${kn}&watch=1`,"_blank");break;case"color":It?.send({t:"me",color:"next"});break;case"myteam":It?.send({t:"me",team:"next"});break;case"bot":case"team":case"kick":It?.send({t,i});break;case"bot+":It?.send({t:"bot+"});break;case"start":It?.send({t:"start"}),jf();break;case"again":It?.send({t:"again"});break;case"idle":{let s=[...G.units.values()].filter((r)=>ui(r)&&r.t==="villager"&&r.anim===0);if(s.length){let r=s[rv++%s.length];xn([r.id]),So(r.x,r.y),$e("tap")}break}case"farmers":{let s=[...G.units.values()].filter((r)=>ui(r)&&r.t==="villager");if(s.length)xn(s.map((r)=>r.id)),$e("tap");break}case"group":if(ls=!ls,ls)Ze=null,Nt("Ziehe jetzt einen Rahmen um deine Leute");$e("tap");break;case"army":{let s=[...G.units.values()].filter((r)=>ui(r)&&r.t!=="villager"&&r.t!=="scout");if(s.length){xn(s.map((a)=>a.id));let r=s[0];if(Math.hypot(r.x-ie.target.x,r.y-ie.target.z)>ie.dist*0.6)So(r.x,r.y);$e("tap")}break}case"tc":{let s=[...G.buildings.values()].filter((r)=>r.o===G.you&&r.t==="tc");if(s.length){let r=s[av++%s.length];xn([],r.id),So(r.x,r.y),$e("tap")}break}case"bell":Ht({c:"bell"});break;case"none":xn([]);break;case"retreat":Ht({c:"retreat",ids:[...Gt]}),$e("order");break;case"job":Ht({c:"job",ids:qs().map((s)=>s.id),r:n}),$e("order");break;case"build":{let s=n,r=Xe[s];if(G.me.age<r.age)Nt(`${r.name} gibt es ab der ${Rn[r.age]}. Entwickle dein Rathaus weiter!`),$e("warn");else if(!cs(r.cost))Nt(hh(r.cost)),$e("warn");else mp(s),$e("tap");break}case"place":sv();break;case"noplace":Ze=null,ds();break;case"train":{let s=n;if(!cs(Ke[s].cost))Nt(hh(Ke[s].cost)),$e("warn");else Ht({c:"train",id:Rt,u:s}),$e("tap");break}case"auto":Ht({c:"auto",id:Rt,u:G.own.get(Rt)?.auto?null:n}),$e("tap");break;case"tech":{let s=xp(n);if(s&&G.me.age<s.age)Nt(`Dafür brauchst du die ${Rn[s.age]}`),$e("warn");else if(s&&!cs(s.cost))Nt(hh(s.cost)),$e("warn");else Ht({c:"tech",id:Rt,k:n}),$e("tap");break}case"cancel":Ht({c:"cancel",id:Rt,i});break;case"rally":Ht({c:"rallyRes",id:Rt,r:G.own.get(Rt)?.rallyRes===n?null:n}),$e("tap");break;case"del":if(Vs)Ht({c:"del",id:Rt}),Vs=!1;else Vs=!0,ds(),setTimeout(()=>{Vs=!1},3000);break;case"goal":wh=!0,Xt("goal").innerHTML="";break;case"shouts":xo(Zs.map((s,r)=>`<button data-a="shout:${r}">${tn(s)}</button>`).join(""),"shouts");break;case"shout":It?.send({t:"shout",i}),$t.hidden=!0;break;case"menu":xo(`<button data-a="pause">${G.pause?"Weiterspielen":"Pause"}</button><button data-a="mute">${Gh()?"Ton einschalten":"Ton ausschalten"}</button><button data-a="full">Vollbild</button><button data-a="quality">Grafik: ${["einfach","mittel","hoch"][ie.quality]}</button><button data-a="help">So geht’s</button>${G.you>=0?'<button class="red" data-a="resign">Aufgeben</button>':'<button class="red" data-a="leave">Beenden</button>'}`,"menu");break;case"pause":It?.send({t:"pause"}),$t.hidden=!0;break;case"mute":Wh(),$t.hidden=!0;break;case"full":jf(),$t.hidden=!0;break;case"quality":yp=!1,ie.setQuality((ie.quality+2)%3),$t.hidden=!0,Xr("menu");break;case"help":xo('<div style="padding:4px 6px;line-height:1.35">Tippen: auswählen oder Befehl geben<br>Doppelt tippen: alle dieser Art<br>Halten und ziehen oder Rahmen-Knopf: Gruppe auswählen<br>Ziehen: Karte bewegen, zwei Finger: Zoom<br><br>Speerträger schlagen Ritter, Ritter schlagen Bogenschützen, Bogenschützen schlagen Speerträger. Katapulte brechen Gebäude.<br><br>Du gewinnst, wenn alle gegnerischen Rathäuser fallen oder dein Weihnachtsbaum 2½ Minuten steht.</div>',"help");break;case"resign":xo('<button data-a="none2">Weiterspielen</button><button class="red" data-a="resign2">Ja, aufgeben</button>',"resign");break;case"resign2":$t.hidden=!0,Ht({c:"resign"});break;case"none2":$t.hidden=!0;break}}var Kf="";function xo(e,t){if(!$t.hidden&&Kf===t&&t!=="menu"){$t.hidden=!0;return}Kf=t,$t.innerHTML=e,$t.hidden=!1}function jf(){if(!document.fullscreenElement&&matchMedia("(pointer: coarse)").matches)document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})}var cs=(e,t=1)=>G.me.food>=(e.food??0)*t&&G.me.wood>=(e.wood??0)*t&&G.me.gold>=(e.gold??0)*t;function hh(e){let t=[];if(G.me.food<(e.food??0))t.push(`${e.food-G.me.food} Nahrung`);if(G.me.wood<(e.wood??0))t.push(`${e.wood-G.me.wood} Holz`);if(G.me.gold<(e.gold??0))t.push(`${e.gold-G.me.gold} Gold`);return`Es fehlen noch ${t.join(" und ")}`}var ov=(e)=>`<span class="c">${e.food?`<i class="f ${G.me.food<e.food?"no":""}">${e.food}</i>`:""}${e.wood?`<i class="w ${G.me.wood<e.wood?"no":""}">${e.wood}</i>`:""}${e.gold?`<i class="g ${G.me.gold<e.gold?"no":""}">${e.gold}</i>`:""}</span>`,uh=(e,t,n,i,s,r="",a="")=>`<button class="cookie ${s?"off":""} ${a}" data-a="${e}"><img src="${gn[t]??""}" alt=""><span class="n">${n}</span>${i?ov(i):r}</button>`;function xp(e){return hn[e].levels[e==="age"?G.me.age-1:G.me[e]]}var Qf='<button class="x" data-a="none" aria-label="Auswahl aufheben"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>',mh="",gh="",xh="";function ds(){let e="",t=vh(),n=G.buildings.get(Rt);if(Ze){let s=Xe[Ze.t],r=bh(Ze.t,Ze.x,Ze.y);e=`<div class="head"><div class="sp"><h3>${s.name} bauen</h3><p>${r?"Ziehe es an die richtige Stelle":"Hier ist kein Platz"}</p></div></div>
      <div class="confirm"><button class="plain" data-a="noplace">Abbrechen</button><button class="cta" data-a="place" ${r?"":"disabled"}>Hier bauen</button></div>`}else if(t.length){let s=new Map;for(let o of t)s.set(o.t,(s.get(o.t)??0)+1);let r=s.get("villager")??0,a=s.size===1?Ke[t[0].t]:null;if(e=`<div class="head"><div class="who">${[...s].map(([o,l])=>`<span><img src="${gn[o]}" alt="${Ke[o].name}">${l>1?`<b>${l}</b>`:""}</span>`).join("")}</div>
      <div class="sp"><h3>${a?a.name:"Truppe"}</h3><p>${r===t.length?"Tippe auf Bäume, Beeren oder Gold":a?a.info:`${t.length} Figuren`}</p></div>
      ${r<t.length?'<button class="txt" data-a="retreat">Rückzug</button>':""}${Qf}</div>`,r)e+=`<div class="row">${Uh.map((o)=>{let l=Xe[o],c=G.me.age<l.age;return uh("build:"+o,o,l.name,c?null:l.cost,c||!cs(l.cost),c?`<span class="c">${Rn[l.age]}</span>`:"")}).join("")}</div>`}else if(n){let s=Xe[n.t],r=n.o===G.you,a=G.own.get(n.id);if(e=`<div class="head"><div class="who"><span><img src="${gn[n.t]}" alt=""></span></div><div class="sp"><h3>${s.name}${r?"":` von ${tn(G.players[n.o].name)}`}</h3><p>${n.prog<1?`Im Bau: ${Math.floor(n.prog*100)} %`:a?.held?`${a.held} Dorfbewohner in Sicherheit`:s.info}</p></div>
      ${r&&(n.t!=="tc"||n.prog<1)?`<button class="txt" data-a="del">${Vs?"Wirklich?":n.prog<1?"Abbrechen":"Abreißen"}</button>`:""}${Qf}</div>`,r&&n.prog>=1){let o=a?.queue??[],l="";for(let u of s.trains??[]){let h=Ke[u],d=G.me.age<h.age;l+=uh("train:"+u,u,h.name,h.cost,d||!cs(h.cost))}for(let u of Object.keys(hn)){if(hn[u].at!==n.t)continue;let h=xp(u),d=[...G.own.values()].some((x)=>x.queue.some((y)=>y[0]===u));if(!h||d)continue;let f=u==="age"?Rn[G.me.age+1]:`${hn[u].name} ${G.me[u]+1}`;l+=uh("tech:"+u,u==="age"?"tc3":u==="tools"?"villager":u==="weapons"?"spear":"knight",f,G.me.age<h.age?null:h.cost,G.me.age<h.age||!cs(h.cost),`<span class="c">${Rn[h.age]}</span>`,u==="age"?"sel":"")}if(l)e+=`<div class="row">${l}</div>`;let c=s.trains?.[0];if(c||o.length){let u={age:"tc",tools:"villager",weapons:"spear",armor:"knight"};e+=`<div class="queue">${o.map((h,d)=>`<button data-a="cancel:${d}" aria-label="Abbrechen" style="--p:${d?0:h[1]}%"><img src="${gn[u[h[0]]??h[0]]}" alt=""></button>`).join("")}
          ${c?`<div class="seg">${n.t==="tc"?`Neue zu: ${["food","wood","gold"].map((h)=>`<button class="${a?.rallyRes===h?"on":""}" data-a="rally:${h}"><img src="${gn[h]}" alt="${h}"></button>`).join("")}`:""}<button class="${a?.auto?"on":""}" data-a="auto:${c}" aria-label="Endlos ausbilden"><svg viewBox="0 0 24 24"><path d="M17 3l4 4-4 4M3 11V9a2 2 0 012-2h16M7 21l-4-4 4-4M21 13v2a2 2 0 01-2 2H3"/></svg></button></div>`:""}</div>`}}}if(e===mh)return;mh=e;let i=go.querySelector(".row")?.scrollLeft??0;if(go.innerHTML=e,go.hidden=!e,Xt("bottom").classList.toggle("sel",!!e),fp++){let s=go.querySelector(".row");if(s)s.scrollLeft=i}}function lv(){let e=G.me,t=`<span><img src="${gn.food}" alt="Nahrung">${e.food}</span><span><img src="${gn.wood}" alt="Holz">${e.wood}</span><span><img src="${gn.gold}" alt="Gold">${e.gold}</span><span class="${e.pop>=e.cap?"full":""}"><img src="${gn.villager}" alt="Einwohner">${e.pop}/${e.cap}</span>`;if(t!==xh)Xt("res").innerHTML=xh=t;let n=0,i=0,s=0;for(let o of G.units.values())if(ui(o)){if(o.t==="villager"){if(o.anim===0)n++;s++}else if(o.t!=="scout")i++}let r=G.wonder&&G.buildings.has(G.wonder.o)?"":"",a=`<button class="${n?"":"dim"}" data-a="idle" aria-label="Untätige Dorfbewohner"><svg viewBox="0 0 24 24"><path d="M5 7h7l-7 8h7M14 4h5l-5 6h5"/></svg>${n?`<i>${n}</i>`:""}</button>
    <button data-a="farmers" aria-label="Alle Dorfbewohner auswählen"><img src="${gn.villager}" alt=""><i class="n">${s}</i></button>
    <button class="${i?"":"dim"}" data-a="army" aria-label="Armee auswählen"><img src="${gn.spear}" alt="">${i?`<i class="n">${i}</i>`:""}</button>
    <button class="${ls?"on":""}" data-a="group" aria-label="Gruppe mit Rahmen auswählen"><svg viewBox="0 0 24 24"><path stroke-dasharray="3.2 3" d="M4 4h16v16H4z"/><path d="M9 13.5a3 3 0 106 0 3 3 0 10-6 0"/></svg></button>
    <button data-a="tc" aria-label="Zum Rathaus"><img src="${gn.tc}" alt=""></button>
    <button class="${e.bell?"on":""}" data-a="bell" aria-label="Alarmglocke: Dorfbewohner ins Rathaus"><svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/></svg></button>${r}`;if(a!==gh)Xt("quick").innerHTML=gh=a;ds(),cv()}var Xs=new Set,wh=!1,_h=!1;function cv(){let e=Xt("goal"),t="";if(G.wonder){let n=[...G.buildings.values()].some((s)=>s.t==="wonder"&&s.o===G.wonder.o),i=Math.max(0,Math.ceil(ms-(G.tick-G.wonder.tick)/pi));if(!n&&G.you>=0)G.wonder=null;else t=`${G.ally(G.wonder.o)?"Verteidigt euren Weihnachtsbaum":`Weihnachtsbaum von ${tn(G.players[G.wonder.o].name)}`}: noch ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}else if(G.pause)t='Pause <button data-a="pause">Weiter</button>';else if(!wh&&G.you>=0&&!di){let n=[...G.buildings.values()].filter((c)=>c.o===G.you),i=(c)=>n.some((u)=>u.t===c),s=0,r=0,a=0;for(let c of G.units.values())if(ui(c)){if(c.t==="villager"){if(s++,!c.anim)r++}else if(c.t!=="scout")a++}if(a>=6)_h=!0;let o=[[s>0&&r<3||Xs.has("work"),"Tippe auf einen Dorfbewohner und dann auf die roten Beeren. Mehrere wählst du mit dem Rahmen-Knopf aus."],[s>6||[...G.own.values()].some((c)=>c.queue.length>0)||Xs.has("train"),"Tippe auf dein Rathaus und bilde Dorfbewohner aus. Mehr Leute heißt mehr Vorräte."],[i("house"),"Wähle Dorfbewohner aus und baue ein Haus, sonst wird es zu eng."],[i("depot"),"Baue ein Lager direkt neben den Wald. Kurze Wege bringen viel mehr Holz."],[i("barracks")||i("range"),"Baue eine Kaserne für deine ersten Speerträger."],[G.me.age>1,"Sammle 400 Nahrung und entwickle im Rathaus die Ritterzeit."],[_h,"Stelle eine Armee auf. Der Knopf mit dem Speer wählt alle Kämpfer aus."]];if(o[0][0])Xs.add("work");if(o[1][0])Xs.add("train");let l=o.find((c)=>!c[0]);if(l)t=`<span>${l[1]}</span><button data-a="goal">Aus</button>`}if(e.dataset.h!==t)e.dataset.h=t,e.innerHTML=t,fs.classList.toggle("with-goal",!!t)}var Gr=Xt("mini"),Tt=Gr.getContext("2d");function hv(){let e=G.size,t=ie.u.uFogOn.value<0.5;if(Gr.width!==e*2)Gr.width=Gr.height=e*2;let n=Tt.createImageData(e,e),i=n.data;for(let s=0;s<e*e;s++){let r=t||G.explored[s],a=t||G.vis[s],o=G.nodeAt.get(s),l=214,c=226,u=243;if(G.terrain[s]==="1")l=120,c=180,u=215;else if(o)if(o.t===0)l=48,c=105,u=72;else if(o.t===1)l=226,c=50,u=70;else l=250,c=190,u=40;let h=r?a?1:0.6:0;i[s*4]=r?l*h:14,i[s*4+1]=r?c*h:26,i[s*4+2]=r?u*h:52,i[s*4+3]=255}uv(n).then((s)=>{Tt.imageSmoothingEnabled=!1,Tt.drawImage(s,0,0,e*2,e*2);for(let l of G.buildings.values()){Tt.fillStyle=on[G.players[l.o].color];let c=l.t==="farm"?0:1;Tt.fillRect(l.tx*2-c,l.ty*2-c,l.size*2+c*2,l.size*2+c*2)}for(let l of G.units.values())Tt.fillStyle=on[G.players[l.o].color],Tt.fillRect(l.x*2-1.5,l.y*2-1.5,3,3);for(let l of G.gifts.values())Tt.fillStyle="#fff",Tt.fillRect(l.x*2-3,l.y*2-3,6,6),Tt.fillStyle="#e0183a",Tt.fillRect(l.x*2-2,l.y*2-2,4,4);zr=zr.filter((l)=>ie.time-l.t<4);for(let l of zr)Tt.strokeStyle=l.color,Tt.lineWidth=2.5,Tt.beginPath(),Tt.arc(l.x*2,l.y*2,(ie.time-l.t)%1*24+2,0,7),Tt.stroke();let{clientWidth:r,clientHeight:a}=Mt,o=[[0,0],[r,0],[r,a],[0,a]].map(([l,c])=>ie.ground(l,c));Tt.strokeStyle="#fff",Tt.lineWidth=2,Tt.beginPath(),o.forEach((l,c)=>c?Tt.lineTo(l.x*2,l.y*2):Tt.moveTo(l.x*2,l.y*2)),Tt.closePath(),Tt.stroke()})}var uv=(e)=>createImageBitmap(e),_p=(e)=>{let t=Xt("mapWrap").getBoundingClientRect(),n=e.clientX-t.left-t.width/2,i=e.clientY-t.top-t.height/2,s=Gr.clientWidth,r=Math.SQRT1_2,a=(n*r+i*r)/s+0.5,o=(-n*r+i*r)/s+0.5;if(a>-0.1&&o>-0.1&&a<1.1&&o<1.1)ie.target.x=a*G.size,ie.target.z=o*G.size};Xt("mapWrap").addEventListener("pointerdown",(e)=>{Xt("mapWrap").setPointerCapture(e.pointerId),_p(e)});Xt("mapWrap").addEventListener("pointermove",(e)=>{if(e.buttons)_p(e)});var ep=performance.now(),tp=0,np=0,ip=0,sp=0,dh=0,_o=0,yp=!0;function dv(e,t,n){let i=Math.min(1,(t-e.at)/115);e.x=e.sx+(e.tx-e.sx)*i,e.y=e.sy+(e.ty-e.sy)*i;let s=e.tdir-e.dir;s=Math.atan2(Math.sin(s),Math.cos(s)),e.dir+=s*Math.min(1,n*12);let r=e.anim===1;if(e.walk+=((r?1:0)-e.walk)*Math.min(1,n*10),r)e.phase+=n*Ke[e.t].speed*(e.t==="knight"||e.t==="scout"?3.1:5.2);let a="idle",o=t/5200%1,l=t/1000+e.id*0.37;if(r)a=e.t==="villager"&&e.carry?["","carryF","carryW","carryG"][e.carry]:"walk",o=e.phase/6.2832;else if(e.anim>=2){a=e.anim===3&&G.buildingAt(e.x,e.y)?.t==="farm"?"farm":["","","chop","pick","mine","build","attack"][e.anim];let u=e.anim===6?Ke[e.t].cd:e.anim===3?3.2:1.35;o=l%u/u;let h=Math.floor(l/u+0.5);if(h!==e.beat){e.beat=h;let d=e.x+Math.cos(e.dir)*0.6,f=e.y+Math.sin(e.dir)*0.6;if(e.anim===2)ie.burst(d,f,3,[0.5,0.36,0.22],0.7,0.5),os("chop",d,f);else if(e.anim===4)ie.burst(d,f,3,[1,0.75,0.3],0.7,0.4),os("mine",d,f);else if(e.anim===5)ie.burst(d,f,2,[0.6,0.55,0.48],0.6,0.4),os("build",d,f);else if(e.anim===6&&!Ke[e.t].projectile)ie.burst(d,f,3,[1,0.85,0.6],0.8,0.6),os("sword",d,f)}}ie.unit(e.t,e.id,e.x,e.y,e.dir,G.players[e.o].color,a,o,Math.max(1,Math.ceil(e.hp/34)))}function vp(e){requestAnimationFrame(vp);let t=(e-ep)/1000,n=Math.min(0.1,t);if(ep=e,bp(e,n),yp&&Yt==="game"&&!document.hidden&&t<0.5){if(dh+=t,_o++,_o>=90){if(dh/_o>0.03571428571428571&&ie.quality>0)ie.setQuality(ie.quality-1);dh=_o=0}}}function bp(e,t){if(!G.size||Yt==="tv")return;let n=ie.target;if(_n){let s=G.starts[0],r=e/14000;if(n.x=s.x+Math.cos(r)*3.5+(Mt.clientWidth>700?-4:0),n.z=s.y+Math.sin(r)*3.5+(Mt.clientWidth>700?4:Mt.clientHeight>Mt.clientWidth?5:0),Mt.clientWidth<=700)n.x+=5}else if(!Bn.size){if(Math.abs(On.x)+Math.abs(On.y)>0.002){n.x+=On.x,n.z+=On.y;let a=Math.pow(0.02,t);On.x*=a,On.y*=a}let s=(Fn.has("arrowright")||Fn.has("d")?1:0)-(Fn.has("arrowleft")||Fn.has("a")?1:0),r=(Fn.has("arrowdown")||Fn.has("s")?1:0)-(Fn.has("arrowup")||Fn.has("w")?1:0);if(s||r){let a=ie.dist*t*0.8;n.x+=(s+r)*a,n.z+=(r-s)*a}}if(e-tp>700){tp=e;for(let s of G.units.values())if(s.anim===1)ie.tread(s.x,s.y,0.8,5);for(let s of G.buildings.values())if(s.t!=="wonder")ie.tread(s.x,s.y,s.size*0.92,s.t==="farm"?190:175);ie.wearChanged()}if(e-np>200){if(np=e,!G.all)G.look()}ie.updateFog(G.vis,G.explored,t,G.all||ie.u.uFogOn.value<0.5),ie.beginFrame();for(let s of G.units.values()){dv(s,e,t);let r=Gt.has(s.id);if(r)ie.ring(s.x,s.y,s.t==="catapult"?0.8:s.t==="knight"||s.t==="scout"?0.66:s.t==="villager"?0.4:0.56,"#ffe2a8");if(!_n&&(r||s.hurt&&e-s.hurt<4000)&&s.hp<100)ie.bar(s.x,s.t==="knight"||s.t==="scout"?2.1:1.65,s.y,0.9,s.hp/100,G.ally(s.o)?0:1)}for(let s of G.buildings.values()){if(ie.building(s.t,s.age,s.tx,s.ty,G.players[s.o].color,s.prog,s.id),s.id===Rt)ie.ring(s.x,s.y,s.size*0.74,s.o===G.you?"#ffffff":"#ff8a7a");if(!_n&&s.prog<1)ie.bar(s.x,2.6,s.y,1.6,s.prog,2);else if(!_n&&s.hp<100&&(s.id===Rt||s.hurt&&e-s.hurt<6000))ie.bar(s.x,s.t==="tc"?4.6:2.8,s.y,2,s.hp/100,G.ally(s.o)?0:1);if(s.prog>=1&&Math.hypot(s.x-n.x,s.y-n.z)<ie.dist){let r=ie.height(s.x,s.y);if(s.t==="house"&&Math.random()<t*1.6)ie.smoke(s.x,r+1.5,s.y);if(s.t==="tc"&&Math.random()<t*2.2)ie.smoke(s.x,r+2.8,s.y);if(s.t==="smithy"&&Math.random()<t*3)ie.smoke(s.x-0.3,r+1.75,s.y-0.3,!0);if(s.t==="workshop"&&Math.random()<t*1.6)ie.smoke(s.x,r+1.7,s.y,!0);if(s.hp<55&&s.t!=="farm"&&Math.random()<t*9)ie.puff(s.x+(Math.random()-0.5)*s.size*0.6,r+1.1,s.y+(Math.random()-0.5)*s.size*0.6,{vy:1.3,max:0.7,size:0.32,grow:-0.2,r:1,g:0.5+Math.random()*0.3,b:0.12,a:0.9})}}for(let s of G.gifts.values())ie.present(s.x,s.y,s.id);let i=G.own.get(Rt);if(i?.rally){let[s,r]=i.rally;ie.ring(s,r,0.35+Math.sin(ie.time*5)*0.06,"#ffd05a")}Mo=Mo.filter((s)=>ie.time-s.t<0.55);for(let s of Mo)ie.ring(s.x,s.y,0.75-(ie.time-s.t)*1.1,s.color);if(Ze){let s=Xe[Ze.t].size;for(let r=0;r<s;r++)for(let a=0;a<s;a++)ie.tile(Ze.x+a+0.5,Ze.y+r+0.5,G.tileFree(Ze.x+a,Ze.y+r)?"#7be08a":"#ff4a3d");ie.building(Ze.t,G.me.age,Ze.x,Ze.y,G.players[G.you].color,1)}if(ie.render(t),Yt==="game"&&!fs.hidden){if(e-ip>220)ip=e,lv();if(e-sp>330)sp=e,hv()}}new ResizeObserver(()=>{ie.resize(),ie.placeCamera()}).observe(Mt);Mt.addEventListener("webglcontextlost",(e)=>{e.preventDefault(),location.reload()});async function fv(){if(matchMedia("(pointer: coarse)").matches)ie.setQuality(1);else ie.resize();try{hi=location.protocol.startsWith("http")&&(await fetch("/health",{signal:AbortSignal.timeout(2500)})).ok}catch{hi=!1}Ii.innerHTML='<div class="start"><h1>Winterreich</h1><p class="lead">Die Welt wird geladen</p><div class="load"><i id="bar"></i></div></div>';try{let e=matchMedia("(pointer: coarse)").matches;ie.setAssets(await Tf("world/",e,Math.min(e?2:8,ie.renderer.capabilities.getMaxAnisotropy()),(t)=>{let n=document.getElementById("bar");if(n)n.style.width=`${t*100}%`}))}catch(e){console.error(e),Ii.innerHTML='<div class="start"><h1>Winterreich</h1><p class="lead">Die Spielwelt konnte nicht geladen werden. Prüfe die WLAN-Verbindung zum Host-Handy.</p><button class="cta" onclick="location.reload()">Neu laden</button></div>';return}if(hp(),hi&&Eo)kr(kn||eh(),!0);else if(hi&&kn&&us)kr(kn);else op();requestAnimationFrame(vp)}fv();Object.assign(window,{wr:{S:G,scene:ie,sel:Gt,select:xn,act:Xr,tap:pp,step:bp,send:Ht,get link(){return It},get mode(){return Yt}}});
