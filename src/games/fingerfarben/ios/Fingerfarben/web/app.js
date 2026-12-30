(()=>{var bt=1600,vt=1200,Xi=["#e5322d","#ff8a1f","#ffd21f","#9bd32c","#23964a","#1fb8b0","#2f7de0","#5b3fc4","#f56bb0","#8a5230","#f4bd94","#2b2b33"],Bn=Xi.length,tr=[26,60,120],Bl=["Glatt","Wachsmalstift","Glitzer","Punkte","Streifen","Sterne","Herzen","Karo","Wellen","Fell","Mauer","Schuppen"],si=Bl.length,Ci=["leer","leer-2","bagger","radlader","kipper","mischer","kran","walze","traktor","feuerwehr","zug","flugzeug","rennwagen","rennen","polizei","krankenwagen","bus","motorrad","monstertruck","muellauto","gueterzug","hubschrauber","marienkaefer","krake","fisch","schmetterling","katze","dino","schildkroete","pinguin","eule","roboter","haus","auto","rakete","boot","blume","eis","schneemann","formen"],zl=6,Fa={bagger:4,feuerwehr:4,rennwagen:4,dino:4,katze:4,fisch:4,rakete:4,eis:4,auto:4,schmetterling:4},xd=60,nr=-2,Oa=40,Ba=2e4,kl=4e5;var _m=20,Wr=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n;function Vl(e,t){if(!Array.isArray(e)||!e.length||e.length%2||e.length>t)return null;if(!e.every((n)=>typeof n==="number"&&Number.isFinite(n)))return null;return e.map((n,i)=>Math.round(Math.max(-100,Math.min((i%2?vt:bt)+100,n))))}function Gl(e){if(!e||typeof e!=="object")return null;let t=e,n=Vl(t.pts,Ba);if(!n||!vd(t.id))return null;if(!Wr(t.tex,0,si)||!Wr(t.color,0,Bn)||!Wr(t.size,0,tr.length-1)||!Wr(t.region,nr,xd))return null;return{id:t.id,tex:t.tex,color:t.color,size:t.size,region:t.region,pts:n,done:t.done===!0}}var vd=(e)=>typeof e==="string"&&/^[a-z0-9]{4,12}-\d{1,9}$/.test(e);function xm(e){if(!e||typeof e!=="object")return null;let t=e;if(t.t==="play")return Wr(t.variant,0,zl-1)?{t:"play",on:t.on===!0,variant:t.variant}:null;if(t.t==="begin"){let i=Gl(t.stroke);return i&&{t:"begin",stroke:i}}if(t.t==="sheet"){if(!Ci.includes(t.sheet)||!Array.isArray(t.strokes))return null;let i=kl,s=t.strokes.map(Gl).filter((r)=>!!r&&(i-=r.pts.length)>=0);return{t:"sheet",sheet:t.sheet,strokes:s}}if(!vd(t.id))return null;if(t.t==="end"||t.t==="undo")return{t:t.t,id:t.id};let n=t.t==="more"&&Vl(t.pts,Ba);return n?{t:"more",id:t.id,pts:n}:null}var Hl=({id:e,tex:t,color:n,size:i,region:s,pts:r,done:a})=>({id:e,tex:t,color:n,size:i,region:s,pts:r,done:a});class Wl{code;now;maxSheet;random;conns=new Map;sheets=new Map;emptyAt=0;solos=new Set;star=null;live=null;constructor(e,t=Date.now,n=kl,i=Math.random){this.code=e;this.now=t;this.maxSheet=n;this.random=i}join(e){if(this.conns.set(e,null),!e.watch)return;this.show(e,this.busiest()??"leer"),this.direct(!0)}leave(e){if(this.finish(e),this.conns.delete(e),this.solos.delete(e),!this.conns.size)this.emptyAt=this.now();this.who()}receive(e,t){let n;try{n=JSON.parse(typeof t==="string"?t:new TextDecoder().decode(t))}catch{return}if(!n||typeof n!=="object"||e.watch||!this.conns.has(e))return;if(n.t==="quit")return this.cast({t:"quit"});if(n.t==="solo"){if(this.finish(e),this.conns.set(e,null),this.solos.add(e),n.wand===!0)this.star=e;return this.who()}if(n.t==="mirror"){let a=e===this.live&&xm(n.m);if(a){for(let o of this.conns.keys())if(o.watch)o.send(JSON.stringify(a))}return}if(n.t==="open"){if(!Ci.includes(n.sheet))return;return this.solos.delete(e),this.finish(e),this.show(e,n.sheet),this.who()}let i=this.conns.get(e);if(!i)return;let s=this.sheet(i);if(n.t==="begin")return this.begin(e,i,s,n.stroke);if(n.t==="play")return this.play(i,n.on===!0);if(n.t==="undo"){this.play(i,!1);let a=s.strokes.findLastIndex((l)=>l.pid===e.pid&&l.done);if(a<0||a<s.strokes.length-Oa)return;let[o]=s.strokes.splice(a,1);return s.numbers-=o.pts.length,this.cast({t:"undo",id:o.id},i)}if(n.t==="clear")return this.play(i,!1),this.sheets.delete(i),this.cast({t:"sheet",sheet:i,strokes:[]},i);let r=s.strokes.findLast((a)=>a.id===n.id&&a.by===e&&!a.done);if(!r)return;if(n.t==="end")r.done=!0,this.cast({t:"end",id:r.id},i,e);else if(n.t==="more"){let a=Vl(n.pts,Ba-r.pts.length);if(!a)return;for(let o of a)r.pts.push(o);s.numbers+=a.length,this.cast({t:"more",id:r.id,pts:a},i,e),this.trim(s)}}next(e,t){if(t.variant<0)return 0;let n=Array.from({length:Fa[e]??zl},(s,r)=>r);t.seen.push(t.variant);let i=n.filter((s)=>!t.seen.includes(s));if(!i.length)t.seen=[t.variant],i=n.filter((s)=>s!==t.variant);return i[Math.floor(this.random()*i.length)]}play(e,t){let n=this.sheet(e);if(n.playing===t)return;if(n.playing=t,t)n.variant=this.next(e,n);this.cast({t:"play",on:t,variant:Math.max(0,n.variant)},e)}save(){return JSON.stringify([...this.sheets].filter(([,e])=>e.strokes.length).map(([e,t])=>[e,t.strokes.map(Hl)]))}restore(e,t){let n;try{n=JSON.parse(t)}catch{return}if(!Array.isArray(n))return;for(let[i,s]of n){if(!Ci.includes(i)||!Array.isArray(s))continue;let r=this.sheet(i);for(let a of s){this.begin(e,i,r,a);for(let o of r.strokes.slice(-1))o.done=!0}}}begin(e,t,n,i){let s=Gl(i);if(!s)return;let r=n.strokes.findIndex((o)=>o.id===s.id);if(r>=0&&n.strokes[r].pid!==e.pid)return;if(n.strokes.filter((o)=>o.by===e&&!o.done).length>=_m)return;let a={...s,done:!1,pid:e.pid,by:e};if(r>=0)n.numbers-=n.strokes[r].pts.length,n.strokes[r]=a;else n.strokes.push(a);n.numbers+=a.pts.length,this.cast({t:"begin",stroke:Hl(a)},t,e),this.trim(n)}trim(e){while(e.numbers>this.maxSheet&&e.strokes[0]?.done)e.numbers-=e.strokes.shift().pts.length}sheet(e){let t=this.sheets.get(e);if(!t)this.sheets.set(e,t={strokes:[],numbers:0,playing:!1,variant:-1,seen:[]});return t}show(e,t){let n=this.sheet(t);if(!this.count()[t])n.playing=!1;if(this.conns.set(e,t),e.send(JSON.stringify({t:"sheet",sheet:t,strokes:n.strokes.map(Hl)})),n.playing)e.send(JSON.stringify({t:"play",on:!0,variant:Math.max(0,n.variant)}))}finish(e){let t=this.conns.get(e);if(!t)return;for(let n of this.sheet(t).strokes)if(n.by===e&&!n.done)n.done=!0,this.cast({t:"end",id:n.id},t,e)}count(){let e={};for(let[t,n]of this.conns)if(n&&!t.watch)e[n]=(e[n]??0)+1;return e}busiest(){return Object.entries(this.count()).sort((e,t)=>t[1]-e[1])[0]?.[0]??null}who(){this.cast({t:"who",count:this.count()});let e=this.busiest(),t=this.count();if(e){for(let[n,i]of this.conns)if(n.watch&&(t[i]??0)<t[e])this.show(n,e)}this.direct()}direct(e=!1){let t=[...this.conns.keys()].filter((i)=>i.watch);if(!this.star||!this.solos.has(this.star))this.star=[...this.solos].at(-1)??null;let n=t.length&&!this.busiest()?this.star:null;if(n===this.live&&!e)return;if(this.live&&this.live!==n)this.live.send(JSON.stringify({t:"mirror",on:!1}));if(this.live=n,!n)return;for(let i of t)this.conns.set(i,null);n.send(JSON.stringify({t:"mirror",on:!0}))}cast(e,t,n){let i=JSON.stringify(e);for(let[s,r]of this.conns)if(s!==n&&(!t||r===t))s.send(i)}}var ef="188";var tf=0,Mc=1,nf=2;var sa=1,_o=2,yr=3,Mr=0,Nn=1,gn=2,As=0,ra=1,bc=2,Sc=3,wc=4,sf=5;var br=100,rf=101,af=102,of=103,lf=104,cf=200,hf=201,uf=202,df=203,ff=204,pf=205,mf=206,gf=207,_f=208,xf=209,vf=210,yf=211,Mf=212,bf=213,Sf=214,wf=0,Tf=1,Ef=2,Tc=3,Af=4,Cf=5,Rf=6,If=7,Lf=0,Pf=1,Df=2,gi=0,Ec=1,Ac=2,Cc=3,Rc=4,Ic=5,Lc=6,Pc=7;var Cs=301,Ji=302,aa=303,oa=304,xo=1e3,vo=1001,yo=1002,Hn=1003,Mo=1004;var Dc=1005;var Jn=1006,Nf=1007;var Sr=1008;var ci=1009,Uf=1010,Ff=1011,la=1012,Nc=1013,Ki=1014,_i=1015,xi=1016,Uc=1017,Fc=1018,Rs=1020,Of=35902,Bf=35899,zf=1021,kf=1022,Oi=1023,Is=1026,Bi=1027,Hf=1028,Oc=1029,Ls=1030,Bc=1031;var zc=1033,bo=33776,So=33777,wo=33778,To=33779,kc=35840,Hc=35841,Gc=35842,Vc=35843,Wc=36196,Xc=37492,qc=37496,Zc=37488,$c=37489,Eo=37490,Yc=37491,Jc=37808,Kc=37809,jc=37810,Qc=37811,eh=37812,th=37813,nh=37814,ih=37815,sh=37816,rh=37817,ah=37818,oh=37819,lh=37820,ch=37821,hh=36492,uh=36494,dh=36495,fh=36283,ph=36284,Ao=36285,mh=36286;var gh=0,Gf=1,Ps="",Ds="srgb",_h="srgb-linear",xh="linear",Pt="srgb";var Vf=512,Wf=513,Xf=514,vh=515,qf=516,Zf=517,yh=518,Mh=519;var bh="300 es",Sh=2e3;function vm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var ym={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")ym.Float16Array=Float16Array;function Mm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ea(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function $f(){let e=ea("canvas");return e.style.display="block",e}var yd={},xr=null;function wh(...e){let t="THREE."+e.shift();if(xr)xr("log",t,...e);else console.log(t,...e)}function Yf(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function qe(...e){e=Yf(e);let t="THREE."+e.shift();if(xr)xr("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Xe(...e){e=Yf(e);let t="THREE."+e.shift();if(xr)xr("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function mi(...e){let t=e.join(" ");if(t in yd)return;yd[t]=!0,qe(...e)}function Jf(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Kf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class zi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,po=180/Math.PI;function wr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[e&255]+yn[e>>8&255]+yn[e>>16&255]+yn[e>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[n&63|128]+yn[n>>8&255]+"-"+yn[n>>16&255]+yn[n>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function ct(e,t,n){return Math.max(t,Math.min(n,e))}function bm(e,t){return(e%t+t)%t}function ql(e,t,n){return(1-n)*e+n*t}function Co(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Th(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sm(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Th(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function wm(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Th(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class pe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ki{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],p=s[r+2],_=s[r+3];if(h!==_||o!==u||l!==d||c!==p){let v=o*u+l*d+c*p+h*_;if(v<0)u=-u,d=-d,p=-p,_=-_,v=-v;let m=1-a;if(v<.9995){let f=Math.acos(v),y=Math.sin(f);m=Math.sin(m*f)/y,a=Math.sin(a*f)/y,o=o*m+u*a,l=l*m+d*a,c=c*m+p*a,h=h*m+_*a}else{o=o*m+u*a,l=l*m+d*a,c=c*m+p*a,h=h*m+_*a;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],p=s[r+3];return e[t]=a*p+c*h+o*d-l*u,e[t+1]=o*p+c*u+l*h-a*d,e[t+2]=l*p+c*d+a*u-o*h,e[t+3]=c*p-a*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),p=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Zl=new U,Md=new ki;class Je{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],p=n[8],_=i[0],v=i[3],m=i[6],f=i[1],y=i[4],x=i[7],M=i[2],T=i[5],E=i[8];return s[0]=r*_+a*f+o*M,s[3]=r*v+a*y+o*T,s[6]=r*m+a*x+o*E,s[1]=l*_+c*f+h*M,s[4]=l*v+c*y+h*T,s[7]=l*m+c*x+h*E,s[2]=u*_+d*f+p*M,s[5]=u*v+d*y+p*T,s[8]=u*m+d*x+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,p=t*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=h*_,e[1]=(i*l-c*n)*_,e[2]=(a*n-i*r)*_,e[3]=u*_,e[4]=(c*t-i*o)*_,e[5]=(i*s-a*t)*_,e[6]=d*_,e[7]=(n*o-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var $l=new Je,bd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:bd,fromXYZ:Sd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:bd,fromXYZ:Sd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ut=Tm();function Ui(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function _r(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ir;class Eh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(ir===void 0)ir=ea("canvas");ir.width=e.width,ir.height=e.height;let i=ir.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ui(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ui(t[n]/255)*255);else t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Em=0;class ca{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Yl(i[r].image));else s.push(Yl(i[r]))}else s=Yl(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Yl(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Eh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return qe("Texture: Unable to serialize Texture."),{}}var Am=0,Jl=new U;class mn extends zi{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=mn.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=wr(),this.name="",this.source=new ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=300;mn.DEFAULT_ANISOTROPY=1;class Ht{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],p=o[9],_=o[2],v=o[6],m=o[10];if(Math.abs(c-u)<.01&&Math.abs(h-_)<.01&&Math.abs(p-v)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+_)<.1&&Math.abs(p+v)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(d+1)/2,M=(m+1)/2,T=(c+u)/4,E=(h+_)/4,g=(p+v)/4;if(y>x&&y>M)if(y<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(y),i=T/n,s=E/n;else if(x>M)if(x<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(x),n=T/i,s=g/i;else if(M<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(M),n=E/s,i=g/s;return this.set(n,i,s,t),this}let f=Math.sqrt((v-p)*(v-p)+(h-_)*(h-_)+(u-c)*(u-c));if(Math.abs(f)<.001)f=1;return this.x=(v-p)/f,this.y=(h-_)/f,this.z=(u-c)/f,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ah extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new mn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ca(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends Ah{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ro extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ch extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ct{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,u,d,p,_,v){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,u,d,p,_,v)}set(e,t,n,i,s,r,a,o,l,c,h,u,d,p,_,v){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=l,m[6]=c,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=_,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/sr.setFromMatrixColumn(e,0).length(),s=1/sr.setFromMatrixColumn(e,1).length(),r=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,p=a*c,_=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=d+p*l,t[5]=u-_*l,t[9]=-a*o,t[2]=_-u*l,t[6]=p+d*l,t[10]=r*o}else if(e.order==="YXZ"){let u=o*c,d=o*h,p=l*c,_=l*h;t[0]=u+_*a,t[4]=p*a-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=d*a-p,t[6]=_+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*c,d=o*h,p=l*c,_=l*h;t[0]=u-_*a,t[4]=-r*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=r*c,t[9]=_-u*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*c,d=r*h,p=a*c,_=a*h;t[0]=o*c,t[4]=p*l-d,t[8]=u*l+_,t[1]=o*h,t[5]=_*l+u,t[9]=d*l-p,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,d=r*l,p=a*o,_=a*l;t[0]=o*c,t[4]=_-u*h,t[8]=p*h+d,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+p,t[10]=u-_*h}else if(e.order==="XZY"){let u=r*o,d=r*l,p=a*o,_=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=u*h+_,t[5]=r*c,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*c,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cm,e,Rm)}lookAt(e,t,n){let i=this.elements;if(zn.subVectors(e,t),zn.lengthSq()===0)zn.z=1;if(zn.normalize(),qi.crossVectors(n,zn),qi.lengthSq()===0){if(Math.abs(n.z)===1)zn.x+=1e-4;else zn.z+=1e-4;zn.normalize(),qi.crossVectors(n,zn)}return qi.normalize(),za.crossVectors(zn,qi),i[0]=qi.x,i[4]=za.x,i[8]=zn.x,i[1]=qi.y,i[5]=za.y,i[9]=zn.y,i[2]=qi.z,i[6]=za.z,i[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],p=n[2],_=n[6],v=n[10],m=n[14],f=n[3],y=n[7],x=n[11],M=n[15],T=i[0],E=i[4],g=i[8],b=i[12],A=i[1],R=i[5],L=i[9],H=i[13],F=i[2],O=i[6],X=i[10],j=i[14],B=i[3],ee=i[7],Z=i[11],K=i[15];return s[0]=r*T+a*A+o*F+l*B,s[4]=r*E+a*R+o*O+l*ee,s[8]=r*g+a*L+o*X+l*Z,s[12]=r*b+a*H+o*j+l*K,s[1]=c*T+h*A+u*F+d*B,s[5]=c*E+h*R+u*O+d*ee,s[9]=c*g+h*L+u*X+d*Z,s[13]=c*b+h*H+u*j+d*K,s[2]=p*T+_*A+v*F+m*B,s[6]=p*E+_*R+v*O+m*ee,s[10]=p*g+_*L+v*X+m*Z,s[14]=p*b+_*H+v*j+m*K,s[3]=f*T+y*A+x*F+M*B,s[7]=f*E+y*R+x*O+M*ee,s[11]=f*g+y*L+x*X+M*Z,s[15]=f*b+y*H+x*j+M*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],p=e[3],_=e[7],v=e[11],m=e[15],f=o*d-l*u,y=a*d-l*h,x=a*u-o*h,M=r*d-l*c,T=r*u-o*c,E=r*h-a*c;return t*(_*f-v*y+m*x)-n*(p*f-v*M+m*T)+i*(p*y-_*M+m*E)-s*(p*x-_*T+v*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],p=e[12],_=e[13],v=e[14],m=e[15],f=t*a-n*r,y=t*o-i*r,x=t*l-s*r,M=n*o-i*a,T=n*l-s*a,E=i*l-s*o,g=c*_-h*p,b=c*v-u*p,A=c*m-d*p,R=h*v-u*_,L=h*m-d*_,H=u*m-d*v,F=f*H-y*L+x*R+M*A-T*b+E*g;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return e[0]=(a*H-o*L+l*R)*O,e[1]=(i*L-n*H-s*R)*O,e[2]=(_*E-v*T+m*M)*O,e[3]=(u*T-h*E-d*M)*O,e[4]=(o*A-r*H-l*b)*O,e[5]=(t*H-i*A+s*b)*O,e[6]=(v*x-p*E-m*y)*O,e[7]=(c*E-u*x+d*y)*O,e[8]=(r*L-a*A+l*g)*O,e[9]=(n*A-t*L-s*g)*O,e[10]=(p*T-_*x+m*f)*O,e[11]=(h*x-c*T-d*f)*O,e[12]=(a*b-r*R-o*g)*O,e[13]=(t*R-n*b+i*g)*O,e[14]=(_*y-p*M-v*f)*O,e[15]=(c*M-h*y+u*f)*O,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,p=s*h,_=r*c,v=r*h,m=a*h,f=o*l,y=o*c,x=o*h,{x:M,y:T,z:E}=n;return i[0]=(1-(_+m))*M,i[1]=(d+x)*M,i[2]=(p-y)*M,i[3]=0,i[4]=(d-x)*T,i[5]=(1-(u+m))*T,i[6]=(v+f)*T,i[7]=0,i[8]=(p+y)*E,i[9]=(v-f)*E,i[10]=(1-(u+_))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=sr.set(i[0],i[1],i[2]).length(),a=sr.set(i[4],i[5],i[6]).length(),o=sr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ri.copy(this);let l=1/r,c=1/a,h=1/o;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=c,ri.elements[5]*=c,ri.elements[6]*=c,ri.elements[8]*=h,ri.elements[9]*=h,ri.elements[10]*=h,t.setFromRotationMatrix(ri),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,_;if(o)p=s/(r-s),_=r*s/(r-s);else if(a===2e3)p=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===2001)p=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),p,_;if(o)p=1/(r-s),_=r/(r-s);else if(a===2e3)p=-2/(r-s),_=-(r+s)/(r-s);else if(a===2001)p=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var sr=new U,ri=new Ct,Cm=new U(0,0,0),Rm=new U(1,1,1),qi=new U,za=new U,zn=new U,wd=new Ct,Td=new ki;class Fi{constructor(e=0,t=0,n=0,i=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ct(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-ct(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Td.setFromEuler(this),this.setFromQuaternion(Td,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class Io{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Im=0,Ed=new U,rr=new ki,Ri=new Ct,ka=new U,Xr=new U,Lm=new U,Pm=new ki,Ad=new U(1,0,0),Cd=new U(0,1,0),Rd=new U(0,0,1),Id={type:"added"},Dm={type:"removed"},ar={type:"childadded",child:null},Kl={type:"childremoved",child:null},jl=!0,Ql=!0;class bn extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();let e=new U,t=new Fi,n=new ki,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Je}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=jl,this.matrixWorldAutoUpdate=Ql,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Ad,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Rd,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ad,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ka.copy(e);else ka.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ri.lookAt(Xr,ka,this.up);else Ri.lookAt(ka,Xr,this.up);if(this.quaternion.setFromRotationMatrix(Ri),i)Ri.extractRotation(i.matrixWorld),rr.setFromRotationMatrix(Ri),this.quaternion.premultiply(rr.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Xe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Id),ar.child=e,this.dispatchEvent(ar),ar.child=null;else Xe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),Kl.child=e,this.dispatchEvent(Kl),Kl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld);return e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Id),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,Lm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),p=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(p.length>0)n.nodes=p}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql=e}}bn.DEFAULT_UP=new U(0,1,0);class Bt extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}var Nm={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let v=t.getJointPose(_,n),m=this._getHandJoint(l,_);if(v!==null)m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius;m.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,p=.005;if(l.inputState.pinching&&u>d+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Nm)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},vs={h:0,s:0,l:0};function ec(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=bm(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ec(r,s,e+.3333333333333333),this.g=ec(r,s,e),this.b=ec(r,s,e-.3333333333333333)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=jf[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else qe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ut.workingToColorSpace(Mn.copy(this),e),Math.round(ct(Mn.r*255,0,255))*65536+Math.round(ct(Mn.g*255,0,255))*256+Math.round(ct(Mn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Mn.copy(this),t);let{r:n,g:i,b:s}=Mn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e="srgb"){ut.workingToColorSpace(Mn.copy(this),e);let{r:t,g:n,b:i}=Mn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(ai),e.getHSL(vs),ai.s===0)ai.h=vs.h;if(vs.s===0)vs.h=ai.h;let n=ql(ai.h,vs.h,t),i=ql(ai.s,vs.s,t),s=ql(ai.l,vs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Mn=new nt;nt.NAMES=jf;class Lo extends bn{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var oi=new U,Ii=new U,tc=new U,Li=new U,or=new U,lr=new U,Ld=new U,nc=new U,ic=new U,sc=new U,rc=new Ht,ac=new Ht,oc=new Ht;class Ni{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),oi.subVectors(e,t),i.cross(oi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){oi.subVectors(i,t),Ii.subVectors(n,t),tc.subVectors(e,t);let r=oi.dot(oi),a=oi.dot(Ii),o=oi.dot(tc),l=Ii.dot(Ii),c=Ii.dot(tc),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,p=(r*c-a*o)*u;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Li)===null)return!1;return Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Li)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Li.x),o.addScaledVector(r,Li.y),o.addScaledVector(a,Li.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return rc.setScalar(0),ac.setScalar(0),oc.setScalar(0),rc.fromBufferAttribute(e,t),ac.fromBufferAttribute(e,n),oc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(rc,s.x),r.addScaledVector(ac,s.y),r.addScaledVector(oc,s.z),r}static isFrontFacing(e,t,n,i){return oi.subVectors(n,t),Ii.subVectors(e,t),oi.cross(Ii).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),oi.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ni.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;or.subVectors(i,n),lr.subVectors(s,n),nc.subVectors(e,n);let o=or.dot(nc),l=lr.dot(nc);if(o<=0&&l<=0)return t.copy(n);ic.subVectors(e,i);let c=or.dot(ic),h=lr.dot(ic);if(c>=0&&h<=c)return t.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(or,r);sc.subVectors(e,s);let d=or.dot(sc),p=lr.dot(sc);if(p>=0&&d<=p)return t.copy(s);let _=d*l-o*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(lr,a);let v=c*p-d*h;if(v<=0&&h-c>=0&&d-p>=0)return Ld.subVectors(s,i),a=(h-c)/(h-c+(d-p)),t.copy(i).addScaledVector(Ld,a);let m=1/(v+_+u);return r=_*m,a=u*m,t.copy(n).addScaledVector(or,r).addScaledVector(lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Hi{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,li);else li.fromBufferAttribute(s,r);li.applyMatrix4(e.matrixWorld),this.expandByPoint(li)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Ha.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Ha.copy(n.boundingBox)}Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(qr),Ga.subVectors(this.max,qr),cr.subVectors(e.a,qr),hr.subVectors(e.b,qr),ur.subVectors(e.c,qr),!lc(Um,cr,hr,ur,Ga))return!1;Zi.subVectors(hr,cr),$i.subVectors(ur,hr),ys.subVectors(cr,ur);let t=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-ys.z,ys.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,ys.z,0,-ys.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-ys.y,ys.x,0];if(!lc(t,cr,hr,ur,Ga))return!1;return Va.crossVectors(Zi,$i),t=[Va.x,Va.y,Va.z],lc(t,cr,hr,ur,Ga)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(li).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Pi=[new U,new U,new U,new U,new U,new U,new U,new U],li=new U,Ha=new Hi,cr=new U,hr=new U,ur=new U,Zi=new U,$i=new U,ys=new U,qr=new U,Ga=new U,Va=new U,Ms=new U,Um=[1,0,0,0,1,0,0,0,1];function lc(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Ms.fromArray(e,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=n.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var en=new U,Wa=new pe,Fm=0;class Xt extends zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Th(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wm(e,this.array)}}class Po extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Do extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Rt extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Om=new Hi,Zr=new U,cc=new U;class Ns{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Om.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Zr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(cc)),this.expandByPoint(Zr.copy(e.center).sub(cc));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Bm=0,Yn=new Ct,hc=new bn,dr=new U,kn=new Hi,$r=new Hi,di=new U,Xa=new U,qa=new U;class $t extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(vm(e)?Do:Po)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return hc.lookAt(e),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Hi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(kn.setFromBufferAttribute(s),this.morphTargetsRelative)Xa.addVectors(this.boundingBox.min,kn.min),qa.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(qa);else this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ns;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if($r.setFromBufferAttribute(a),this.morphTargetsRelative)Xa.addVectors(kn.min,$r.min),qa.addVectors(kn.max,$r.max),kn.expandByPoint(Xa),kn.expandByPoint(qa);else kn.expandByPoint($r.min),kn.expandByPoint($r.max)}kn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)di.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(di));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(di.fromBufferAttribute(a,l),o)dr.fromBufferAttribute(e,l),di.add(dr);i=Math.max(i,n.distanceToSquared(di))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new U,o[b]=new U;let c=new U,h=new U,u=new U,d=new pe,p=new pe,_=new pe,v=new U,m=new U;function f(b,A,R){l[b]=l[A]=l[R]=1,c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,A),_.fromBufferAttribute(s,R),h.sub(c),u.sub(c),p.sub(d),_.sub(d);let L=1/(p.x*_.y-_.x*p.y);if(!isFinite(L))return;v.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(L),a[b].add(v),a[A].add(v),a[R].add(v),o[b].add(m),o[A].add(m),o[R].add(m)}let y=this.groups;if(y.length===0)y=[{start:0,count:e.count}];for(let b=0,A=y.length;b<A;++b){let R=y[b],{start:L,count:H}=R;for(let F=L,O=Math.min(e.count,L+H);F<O;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let x=new U,M=new U,T=new U,E=new U;function g(b){T.fromBufferAttribute(i,b),E.copy(T);let A=a[b];if(x.copy(A),x.sub(T.multiplyScalar(T.dot(A))).normalize(),x.lengthSq()===0){if(Math.abs(E.x)<.9)x.set(1,0,0);else x.set(0,1,0);x.crossVectors(E,x).normalize()}M.crossVectors(E,A);let L=M.dot(o[b])<0?-1:1;r.setXYZW(b,x.x,x.y,x.z,L)}for(let b=0,A=n.count;b<A;++b)if(l[b])g(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new U,s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),_=e.getX(u+1),v=e.getX(u+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),a.add(c),o.add(c),l.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,p=0;for(let _=0,v=o.length;_<v;_++){if(a.isInterleavedBufferAttribute)d=o[_]*a.data.stride+a.offset;else d=o[_]*c;for(let m=0;m<c;m++)u[p++]=l[d++]}return new Xt(u,c,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new $t,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var uc=new U,zm=new U,km=new Je;class pi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=uc.subVectors(n,t).cross(zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(uc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||km.getNormalMatrix(e),i=this.coplanarPoint(uc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Hm=0;class Us extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new nt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new pi().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new pe().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Di=new U,dc=new U,Za=new U,$a=new U;class Rh{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){dc.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),$a.copy(this.origin).sub(dc);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Za),a=$a.dot(this.direction),o=-$a.dot(Za),l=$a.lengthSq(),c=Math.abs(1-r*r),h,u,d,p;if(c>0)if(h=r*o-a,u=r*a-o,p=s*c,h>=0)if(u>=-p)if(u<=p){let _=1/c;h*=_,u*=_,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-p)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=p)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(dc).addScaledVector(Za,u);return d}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),i=Di.dot(Di)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h;else a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,p=t.x-r.x,_=t.y-r.y,v=t.z-r.z,m=n.x-r.x,f=n.y-r.y,y=n.z-r.z,x=Math.abs(o),M=Math.abs(l),T=Math.abs(c),E,g,b,A,R,L,H,F,O,X,j,B;if(x>=M&&x>=T)if(b=o,L=h,O=p,B=m,o>=0)E=l,g=c,A=u,R=d,H=_,F=v,X=f,j=y;else E=c,g=l,A=d,R=u,H=v,F=_,X=y,j=f;else if(M>=T)if(b=l,L=u,O=_,B=f,l>=0)E=c,g=o,A=d,R=h,H=v,F=p,X=y,j=m;else E=o,g=c,A=h,R=d,H=p,F=v,X=m,j=y;else if(b=c,L=d,O=v,B=y,c>=0)E=o,g=l,A=h,R=u,H=p,F=_,X=m,j=f;else E=l,g=o,A=u,R=h,H=_,F=p,X=f,j=m;if(b===0)return null;let ee=E/b,Z=g/b,K=1/b,Ae=A-ee*L,we=R-Z*L,Q=H-ee*O,ae=F-Z*O,Le=X-ee*B,ze=j-Z*B,Oe=Le*ae-ze*Q,Te=Ae*ze-we*Le,mt=Q*we-ae*Ae;if(i){if(Oe<0||Te<0||mt<0)return null}else if((Oe<0||Te<0||mt<0)&&(Oe>0||Te>0||mt>0))return null;let tt=Oe+Te+mt;if(tt===0)return null;let Ve=K*(Oe*L+Te*O+mt*B);if(tt>0?Ve<0:Ve>0)return null;return this.at(Ve/tt,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fs extends Us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Pd=new Ct,bs=new Rh,Ya=new Ns,Dd=new U,Ja=new U,Ka=new U,ja=new U,Nd=new U,Ud=new U,Fd=new U,Qa=new pe,eo=new pe,to=new pe,fc=new Ht,no=new Ht,Od=new U,io=new U;class St extends bn{constructor(e=new $t,t=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){no.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(fc.fromBufferAttribute(r[l],t),a)no.addScaledVector(fc,h);else no.addScaledVector(fc.sub(n),h)}n.add(no)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),bs.copy(e.ray).recast(e.near),Ya.containsPoint(bs.origin)===!1){if(bs.intersectSphere(Ya,Dd)===null)return;if(bs.origin.distanceToSquared(Dd)>(e.far-e.near)**2)return}if(Pd.copy(s).invert(),bs.copy(e.ray).applyMatrix4(Pd),n.boundingBox!==null){if(bs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,bs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let p=0,_=u.length;p<_;p++){let v=u[p],m=r[v.materialIndex],f=Math.max(v.start,d.start),y=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let x=f,M=y;x<M;x+=3){let T=a.getX(x),E=a.getX(x+1),g=a.getX(x+2);if(i=so(this,m,e,n,l,c,h,T,E,g),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let v=p,m=_;v<m;v+=3){let f=a.getX(v),y=a.getX(v+1),x=a.getX(v+2);if(i=so(this,r,e,n,l,c,h,f,y,x),i)i.faceIndex=Math.floor(v/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,_=u.length;p<_;p++){let v=u[p],m=r[v.materialIndex],f=Math.max(v.start,d.start),y=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let x=f,M=y;x<M;x+=3){let T=x,E=x+1,g=x+2;if(i=so(this,m,e,n,l,c,h,T,E,g),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let v=p,m=_;v<m;v+=3){let f=v,y=v+1,x=v+2;if(i=so(this,r,e,n,l,c,h,f,y,x),i)i.faceIndex=Math.floor(v/3),t.push(i)}}}}function Gm(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;io.copy(o),io.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(io);if(c<n.near||c>n.far)return null;return{distance:c,point:io.clone(),object:e}}function so(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Ja),e.getVertexAttribute("position",l,Ka),e.getVertexAttribute("position",c,ja);let h=Gm(e,t,n,i,Ja,Ka,ja,Od);if(h){let u=new U;if(Ni.getBarycoord(Od,Ja,Ka,ja,u),s)e.getVertexAttribute("uv",o,Qa),e.getVertexAttribute("uv",l,eo),e.getVertexAttribute("uv",c,to),h.uv=new pe().addScaledVector(Qa,u.x).addScaledVector(eo,u.y).addScaledVector(to,u.z);if(r)e.getVertexAttribute("uv1",o,Qa),e.getVertexAttribute("uv1",l,eo),e.getVertexAttribute("uv1",c,to),h.uv1=new pe().addScaledVector(Qa,u.x).addScaledVector(eo,u.y).addScaledVector(to,u.z);if(a){if(e.getVertexAttribute("normal",o,Nd),e.getVertexAttribute("normal",l,Ud),e.getVertexAttribute("normal",c,Fd),h.normal=new U().addScaledVector(Nd,u.x).addScaledVector(Ud,u.y).addScaledVector(Fd,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new U,materialIndex:0};Ni.getNormal(Ja,Ka,ja,d.normal),h.face=d,h.barycoord=u}return h}class No extends mn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mo extends Xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var fr=new Ct,Bd=new Ct,ro=[],zd=new Hi,Vm=new Ct,Yr=new St,Jr=new Ns;class Uo extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Hi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),zd.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ns;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),Jr.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,fr),Bd.multiplyMatrices(n,fr),Yr.matrixWorld=Bd,Yr.raycast(e,ro);for(let r=0,a=ro.length;r<a;r++){let o=ro[r];o.instanceId=s,o.object=this,t.push(o)}ro.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new No(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Ss=new Ns,Wm=new pe(.5,.5),ao=new U;class Ts{constructor(e=new pi,t=new pi,n=new pi,i=new pi,s=new pi,r=new pi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],_=s[9],v=s[10],m=s[11],f=s[12],y=s[13],x=s[14],M=s[15];if(i[0].setComponents(l-r,d-c,m-p,M-f).normalize(),i[1].setComponents(l+r,d+c,m+p,M+f).normalize(),i[2].setComponents(l+a,d+h,m+_,M+y).normalize(),i[3].setComponents(l-a,d-h,m-_,M-y).normalize(),n)i[4].setComponents(o,u,v,x).normalize(),i[5].setComponents(l-o,d-u,m-v,M-x).normalize();else if(i[4].setComponents(l-o,d-u,m-v,M-x).normalize(),t===2e3)i[5].setComponents(l+o,d+u,m+v,M+x).normalize();else if(t===2001)i[5].setComponents(o,u,v,x).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let t=Wm.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ao.x=i.normal.x>0?e.max.x:e.min.x,ao.y=i.normal.y>0?e.max.y:e.min.y,ao.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var kd=new Ct;class Fo{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(kd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ts;n[i].setFromProjectionMatrix(kd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ts;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Fo().copy(this)}}class Oo extends mn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Os extends mn{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ji extends mn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ca(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Bo extends ji{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class zo extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gn extends $t{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2));function p(_,v,m,f,y,x,M,T,E,g,b){let A=x/E,R=M/g,L=x/2,H=M/2,F=T/2,O=E+1,X=g+1,j=0,B=0,ee=new U;for(let Z=0;Z<X;Z++){let K=Z*R-H;for(let Ae=0;Ae<O;Ae++){let we=Ae*A-L;ee[_]=we*f,ee[v]=K*y,ee[m]=F,l.push(ee.x,ee.y,ee.z),ee[_]=0,ee[v]=0,ee[m]=T>0?1:-1,c.push(ee.x,ee.y,ee.z),h.push(Ae/E),h.push(1-Z/g),j+=1}}for(let Z=0;Z<g;Z++)for(let K=0;K<E;K++){let Ae=u+K+O*Z,we=u+K+O*(Z+1),Q=u+(K+1)+O*(Z+1),ae=u+(K+1)+O*Z;o.push(Ae,we,ae),o.push(we,Q,ae),B+=6}a.addGroup(d,B,b),d+=B,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ua extends $t{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new U,c=new pe;r.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[u]/e+1)/2,c.y=(r[u+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vn extends $t{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],p=0,_=[],v=n/2,m=0;if(f(),r===!1){if(e>0)y(!0);if(t>0)y(!1)}this.setIndex(c),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(d,2));function f(){let x=new U,M=new U,T=0,E=(t-e)/n;for(let g=0;g<=s;g++){let b=[],A=g/s,R=A*(t-e)+e;for(let L=0;L<=i;L++){let H=L/i,F=H*o+a,O=Math.sin(F),X=Math.cos(F);M.x=R*O,M.y=-A*n+v,M.z=R*X,h.push(M.x,M.y,M.z),x.set(O,E,X).normalize(),u.push(x.x,x.y,x.z),d.push(H,1-A),b.push(p++)}_.push(b)}for(let g=0;g<i;g++)for(let b=0;b<s;b++){let A=_[b][g],R=_[b+1][g],L=_[b+1][g+1],H=_[b][g+1];if(e>0||b!==0)c.push(A,R,H),T+=3;if(t>0||b!==s-1)c.push(R,L,H),T+=3}l.addGroup(m,T,0),m+=T}function y(x){let M=p,T=new pe,E=new U,g=0,b=x===!0?e:t,A=x===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,v*A,0),u.push(0,A,0),d.push(.5,.5),p++;let R=p;for(let L=0;L<=i;L++){let F=L/i*o+a,O=Math.cos(F),X=Math.sin(F);E.x=b*X,E.y=v*A,E.z=b*O,h.push(E.x,E.y,E.z),u.push(0,A,0),T.x=O*.5+.5,T.y=X*.5*A+.5,d.push(T.x,T.y),p++}for(let L=0;L<i;L++){let H=M+L,F=R+L;if(x===!0)c.push(F,F+1,H);else c.push(F+1,F,H);g+=3}l.addGroup(m,g,x===!0?1:2),m+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qi extends Vn{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Qi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ko extends $t{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(s.slice(),3)),this.setAttribute("uv",new Rt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let y=new U,x=new U,M=new U;for(let T=0;T<t.length;T+=3)d(t[T+0],y),d(t[T+1],x),d(t[T+2],M),o(y,x,M,f)}function o(f,y,x,M){let T=M+1,E=[];for(let g=0;g<=T;g++){E[g]=[];let b=f.clone().lerp(x,g/T),A=y.clone().lerp(x,g/T),R=T-g;for(let L=0;L<=R;L++)if(L===0&&g===T)E[g][L]=b;else E[g][L]=b.clone().lerp(A,L/R)}for(let g=0;g<T;g++)for(let b=0;b<2*(T-g)-1;b++){let A=Math.floor(b/2);if(b%2===0)u(E[g][A+1]),u(E[g+1][A]),u(E[g][A]);else u(E[g][A+1]),u(E[g+1][A+1]),u(E[g+1][A])}}function l(f){let y=new U;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(f),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function c(){let f=new U;for(let y=0;y<s.length;y+=3){f.x=s[y+0],f.y=s[y+1],f.z=s[y+2];let x=v(f)/2/Math.PI+.5,M=m(f)/Math.PI+.5;r.push(x,1-M)}p(),h()}function h(){for(let f=0;f<r.length;f+=6){let y=r[f+0],x=r[f+2],M=r[f+4],T=Math.max(y,x,M),E=Math.min(y,x,M);if(T>.9&&E<.1){if(y<.2)r[f+0]+=1;if(x<.2)r[f+2]+=1;if(M<.2)r[f+4]+=1}}}function u(f){s.push(f.x,f.y,f.z)}function d(f,y){let x=f*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function p(){let f=new U,y=new U,x=new U,M=new U,T=new pe,E=new pe,g=new pe;for(let b=0,A=0;b<s.length;b+=9,A+=6){f.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),T.set(r[A+0],r[A+1]),E.set(r[A+2],r[A+3]),g.set(r[A+4],r[A+5]),M.copy(f).add(y).add(x).divideScalar(3);let R=v(M);_(T,A+0,f,R),_(E,A+2,y,R),_(g,A+4,x,R)}}function _(f,y,x,M){if(M<0&&f.x===1)r[y]=f.x-1;if(x.x===0&&x.z===0)r[y]=M/2/Math.PI+.5}function v(f){return Math.atan2(f.z,-f.x)}function m(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.vertices,e.indices,e.radius,e.detail)}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new pe:new U);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],s=[],r=[],a=new U,o=new Ct;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new U)}s[0]=new U,r[0]=new U;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ct(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,p))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(ct(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)d=-d;for(let p=1;p<=e;p++)s[p].applyMatrix4(o.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class da extends jn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new pe){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ih extends da{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Lh(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Hd=new U,Gd=new U,pc=new Lh,mc=new Lh,gc=new Lh;class fa extends jn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Gd.subVectors(i[0],i[1]).add(i[0]),l=Gd;let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Hd.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Hd;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(c),d);if(_<1e-4)_=1;if(p<1e-4)p=_;if(v<1e-4)v=_;pc.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,p,_,v),mc.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,p,_,v),gc.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,p,_,v)}else if(this.curveType==="catmullrom")pc.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),mc.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),gc.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(pc.calc(o),mc.calc(o),gc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Vd(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function Xm(e,t){let n=1-e;return n*n*t}function qm(e,t){return 2*(1-e)*e*t}function Zm(e,t){return e*e*t}function jr(e,t,n,i){return Xm(e,t)+qm(e,n)+Zm(e,i)}function $m(e,t){let n=1-e;return n*n*n*t}function Ym(e,t){let n=1-e;return 3*n*n*e*t}function Jm(e,t){return 3*(1-e)*e*e*t}function Km(e,t){return e*e*e*t}function Qr(e,t,n,i,s){return $m(e,t)+Ym(e,n)+Jm(e,i)+Km(e,s)}class Ho extends jn{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Qr(e,i.x,s.x,r.x,a.x),Qr(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ph extends jn{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Qr(e,i.x,s.x,r.x,a.x),Qr(e,i.y,s.y,r.y,a.y),Qr(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Go extends jn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dh extends jn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vo extends jn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(jr(e,i.x,s.x,r.x),jr(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nh extends jn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(jr(e,i.x,s.x,r.x),jr(e,i.y,s.y,r.y),jr(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wo extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Vd(a,o.x,l.x,c.x,h.x),Vd(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}}var xc=Object.freeze({__proto__:null,ArcCurve:Ih,CatmullRomCurve3:fa,CubicBezierCurve:Ho,CubicBezierCurve3:Ph,EllipseCurve:da,LineCurve:Go,LineCurve3:Dh,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Nh,SplineCurve:Wo});class Uh extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new xc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class go extends Uh{constructor(e){if(super(),this.type="Path",this.currentPoint=new pe,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Go(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Vo(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new Ho(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new da(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class es extends go{constructor(e){super(e),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new go().fromJSON(i))}return this}}function jm(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Qf(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=ig(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,u=l;for(let d=n;d<s;d+=n){let p=e[d],_=e[d+1];if(p<o)o=p;if(_<l)l=_;if(p>h)h=p;if(_>u)u=_}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ta(r,a,n,o,l,c,0),a}function Qf(e,t,n,i,s){let r;if(s===pg(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Wd(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Wd(a/i|0,e[a],e[a+1],r);if(r&&vr(r,r.next))ia(r),r=r.next;return r}function Es(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(vr(n,n.next)||qt(n.prev,n,n.next)===0)){if(ia(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function ta(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)lg(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?eg(e,i,s,r):Qm(e)){t.push(l.i,e.i,c.i),ia(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)ta(Es(e),t,n,i,s,r,1);else if(a===1)e=tg(Es(e),t),ta(e,t,n,i,s,r,2);else if(a===2)ng(e,t,n,i,s,r);break}}}function Qm(e){let t=e.prev,n=e,i=e.next;if(qt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),_=i.next;while(_!==t){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=p&&Kr(s,o,r,l,a,c,_.x,_.y)&&qt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function eg(e,t,n,i){let s=e.prev,r=e,a=e.next;if(qt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),_=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),f=vc(p,_,t,n,i),y=vc(v,m,t,n,i),{prevZ:x,nextZ:M}=e;while(x&&x.z>=f&&M&&M.z<=y){if(x.x>=p&&x.x<=v&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&Kr(o,h,l,u,c,d,x.x,x.y)&&qt(x.prev,x,x.next)>=0)return!1;if(x=x.prevZ,M.x>=p&&M.x<=v&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&Kr(o,h,l,u,c,d,M.x,M.y)&&qt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(x&&x.z>=f){if(x.x>=p&&x.x<=v&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&Kr(o,h,l,u,c,d,x.x,x.y)&&qt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}while(M&&M.z<=y){if(M.x>=p&&M.x<=v&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&Kr(o,h,l,u,c,d,M.x,M.y)&&qt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function tg(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!vr(i,s)&&t0(i,n,n.next,s)&&na(i,s)&&na(s,i))t.push(i.i,n.i,s.i),ia(n),ia(n.next),n=e=s;n=n.next}while(n!==e);return Es(n)}function ng(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&ug(a,o)){let l=n0(a,o);a=Es(a,a.next),l=Es(l,l.next),ta(a,t,n,i,s,r,0),ta(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function ig(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=Qf(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(hg(c))}s.sort(sg);for(let r=0;r<s.length;r++)n=rg(s[r],n);return n}function sg(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function rg(e,t){let n=ag(e,t);if(!n)return t;let i=n0(n,e);return Es(i,i.next),Es(n,n.next)}function ag(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(vr(e,n))return n;do{if(vr(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,a=n.x<n.next.x?n:n.next,u===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&e0(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(na(n,e)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&og(a,n))))a=n,h=u}n=n.next}while(n!==o);return a}function og(e,t){return qt(e.prev,e,t.prev)<0&&qt(t.next,e,e.next)<0}function lg(e,t,n,i){let s=e;do{if(s.z===0)s.z=vc(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,cg(s)}function cg(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function vc(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function hg(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function e0(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Kr(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&e0(e,t,n,i,s,r,a,o)}function ug(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!dg(e,t)&&(na(e,t)&&na(t,e)&&fg(e,t)&&(qt(e.prev,e,t.prev)||qt(e,t.prev,t))||vr(e,t)&&qt(e.prev,e,e.next)>0&&qt(t.prev,t,t.next)>0)}function qt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function vr(e,t){return e.x===t.x&&e.y===t.y}function t0(e,t,n,i){let s=lo(qt(e,t,n)),r=lo(qt(e,t,i)),a=lo(qt(n,i,e)),o=lo(qt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&oo(e,n,t))return!0;if(r===0&&oo(e,i,t))return!0;if(a===0&&oo(n,e,i))return!0;if(o===0&&oo(n,t,i))return!0;return!1}function oo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function lo(e){return e>0?1:e<0?-1:0}function dg(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&t0(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function na(e,t){return qt(e.prev,e,e.next)<0?qt(e,t,e.next)>=0&&qt(e,e.prev,t)>=0:qt(e,t,e.prev)<0||qt(e,e.next,t)<0}function fg(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function n0(e,t){let n=yc(e.i,e.x,e.y),i=yc(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Wd(e,t,n,i){let s=yc(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function ia(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function yc(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pg(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class i0{static triangulate(e,t,n=2){return jm(e,t,n)}}class ws{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return ws.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Xd(e),qd(n,e);let r=e.length;t.forEach(Xd);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,qd(n,t[o]);let a=i0.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Xd(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function qd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class ts extends $t{constructor(e=new es([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new Rt(i,3)),this.setAttribute("uv",new Rt(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,f=t.UVGenerator!==void 0?t.UVGenerator:mg,y,x=!1,M,T,E,g;if(m){y=m.getSpacedPoints(c),x=!0,u=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(c,ie),T=new U,E=new U,g=new U}if(!u)v=0,d=0,p=0,_=0;let b=a.extractPoints(l),{shape:A,holes:R}=b;if(!ws.isClockWise(A))A=A.reverse();for(let ie=0,le=R.length;ie<le;ie++){let ue=R[ie];if(ws.isClockWise(ue))R[ie]=ue.reverse()}function H(ie){let Ee=ie[0];for(let Ce=1;Ce<=ie.length;Ce++){let ke=Ce%ie.length,Fe=ie[ke],ot=Fe.x-Ee.x,st=Fe.y-Ee.y,_t=ot*ot+st*st,N=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Ee.x),Math.abs(Ee.y)),sn=10000000000000001e-36*N*N;if(_t<=sn){ie.splice(ke,1),Ce--;continue}Ee=Fe}}H(A),R.forEach(H);let F=R.length,O=A;for(let ie=0;ie<F;ie++){let le=R[ie];A=A.concat(le)}function X(ie,le,ue){if(!le)Xe("ExtrudeGeometry: vec does not exist");return ie.clone().addScaledVector(le,ue)}let j=A.length;function B(ie,le,ue){let Ee,Ce,ke,Fe=ie.x-le.x,ot=ie.y-le.y,st=ue.x-ie.x,_t=ue.y-ie.y,N=Fe*Fe+ot*ot,sn=Fe*_t-ot*st;if(Math.abs(sn)>Number.EPSILON){let Qe=Math.sqrt(N),jt=Math.sqrt(st*st+_t*_t),me=le.x-ot/Qe,Tt=le.y+Fe/Qe,We=ue.x-_t/jt,Ye=ue.y+st/jt,rn=((We-me)*_t-(Ye-Tt)*st)/(Fe*_t-ot*st);Ee=me+Fe*rn-ie.x,Ce=Tt+ot*rn-ie.y;let C=Ee*Ee+Ce*Ce;if(C<=2)return new pe(Ee,Ce);else ke=Math.sqrt(C/2)}else{let Qe=!1;if(Fe>Number.EPSILON){if(st>Number.EPSILON)Qe=!0}else if(Fe<-Number.EPSILON){if(st<-Number.EPSILON)Qe=!0}else if(Math.sign(ot)===Math.sign(_t))Qe=!0;if(Qe)Ee=-ot,Ce=Fe,ke=Math.sqrt(N);else Ee=Fe,Ce=ot,ke=Math.sqrt(N/2)}return new pe(Ee/ke,Ce/ke)}let ee=[];for(let ie=0,le=O.length,ue=le-1,Ee=ie+1;ie<le;ie++,ue++,Ee++){if(ue===le)ue=0;if(Ee===le)Ee=0;ee[ie]=B(O[ie],O[ue],O[Ee])}let Z=[],K,Ae=ee.concat();for(let ie=0,le=F;ie<le;ie++){let ue=R[ie];K=[];for(let Ee=0,Ce=ue.length,ke=Ce-1,Fe=Ee+1;Ee<Ce;Ee++,ke++,Fe++){if(ke===Ce)ke=0;if(Fe===Ce)Fe=0;K[Ee]=B(ue[Ee],ue[ke],ue[Fe])}Z.push(K),Ae=Ae.concat(K)}let we;if(v===0)we=ws.triangulateShape(O,R);else{let ie=[],le=[];for(let ue=0;ue<v;ue++){let Ee=ue/v,Ce=d*Math.cos(Ee*Math.PI/2),ke=p*Math.sin(Ee*Math.PI/2)+_;for(let Fe=0,ot=O.length;Fe<ot;Fe++){let st=X(O[Fe],ee[Fe],ke);if(Te(st.x,st.y,-Ce),Ee===0)ie.push(st)}for(let Fe=0,ot=F;Fe<ot;Fe++){let st=R[Fe];K=Z[Fe];let _t=[];for(let N=0,sn=st.length;N<sn;N++){let Qe=X(st[N],K[N],ke);if(Te(Qe.x,Qe.y,-Ce),Ee===0)_t.push(Qe)}if(Ee===0)le.push(_t)}}we=ws.triangulateShape(ie,le)}let Q=we.length,ae=p+_;for(let ie=0;ie<j;ie++){let le=u?X(A[ie],Ae[ie],ae):A[ie];if(!x)Te(le.x,le.y,0);else E.copy(M.normals[0]).multiplyScalar(le.x),T.copy(M.binormals[0]).multiplyScalar(le.y),g.copy(y[0]).add(E).add(T),Te(g.x,g.y,g.z)}for(let ie=1;ie<=c;ie++)for(let le=0;le<j;le++){let ue=u?X(A[le],Ae[le],ae):A[le];if(!x)Te(ue.x,ue.y,h/c*ie);else E.copy(M.normals[ie]).multiplyScalar(ue.x),T.copy(M.binormals[ie]).multiplyScalar(ue.y),g.copy(y[ie]).add(E).add(T),Te(g.x,g.y,g.z)}for(let ie=v-1;ie>=0;ie--){let le=ie/v,ue=d*Math.cos(le*Math.PI/2),Ee=p*Math.sin(le*Math.PI/2)+_;for(let Ce=0,ke=O.length;Ce<ke;Ce++){let Fe=X(O[Ce],ee[Ce],Ee);Te(Fe.x,Fe.y,h+ue)}for(let Ce=0,ke=R.length;Ce<ke;Ce++){let Fe=R[Ce];K=Z[Ce];for(let ot=0,st=Fe.length;ot<st;ot++){let _t=X(Fe[ot],K[ot],Ee);if(!x)Te(_t.x,_t.y,h+ue);else Te(_t.x,_t.y+y[c-1].y,y[c-1].x+ue)}}}Le(),ze();function Le(){let ie=i.length/3;if(u){let le=0,ue=j*le;for(let Ee=0;Ee<Q;Ee++){let Ce=we[Ee];mt(Ce[2]+ue,Ce[1]+ue,Ce[0]+ue)}le=c+v*2,ue=j*le;for(let Ee=0;Ee<Q;Ee++){let Ce=we[Ee];mt(Ce[0]+ue,Ce[1]+ue,Ce[2]+ue)}}else{for(let le=0;le<Q;le++){let ue=we[le];mt(ue[2],ue[1],ue[0])}for(let le=0;le<Q;le++){let ue=we[le];mt(ue[0]+j*c,ue[1]+j*c,ue[2]+j*c)}}n.addGroup(ie,i.length/3-ie,0)}function ze(){let ie=i.length/3,le=0;Oe(O,le),le+=O.length;for(let ue=0,Ee=R.length;ue<Ee;ue++){let Ce=R[ue];Oe(Ce,le),le+=Ce.length}n.addGroup(ie,i.length/3-ie,1)}function Oe(ie,le){let ue=ie.length;while(--ue>=0){let Ee=ue,Ce=ue-1;if(Ce<0)Ce=ie.length-1;for(let ke=0,Fe=c+v*2;ke<Fe;ke++){let ot=j*ke,st=j*(ke+1),_t=le+Ee+ot,N=le+Ce+ot,sn=le+Ce+st,Qe=le+Ee+st;tt(_t,N,sn,Qe)}}}function Te(ie,le,ue){o.push(ie),o.push(le),o.push(ue)}function mt(ie,le,ue){Ve(ie),Ve(le),Ve(ue);let Ee=i.length/3,Ce=f.generateTopUV(n,i,Ee-3,Ee-2,Ee-1);ft(Ce[0]),ft(Ce[1]),ft(Ce[2])}function tt(ie,le,ue,Ee){Ve(ie),Ve(le),Ve(Ee),Ve(le),Ve(ue),Ve(Ee);let Ce=i.length/3,ke=f.generateSideWallUV(n,i,Ce-6,Ce-3,Ce-2,Ce-1);ft(ke[0]),ft(ke[1]),ft(ke[3]),ft(ke[1]),ft(ke[2]),ft(ke[3])}function Ve(ie){i.push(o[ie*3+0]),i.push(o[ie*3+1]),i.push(o[ie*3+2])}function ft(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new xc[i.type]().fromJSON(i);return new ts(n,e.options)}}var mg={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],_=t[s*3+2],v=t[r*3],m=t[r*3+1],f=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new pe(a,1-l),new pe(c,1-u),new pe(d,1-_),new pe(v,1-f)];else return[new pe(o,1-l),new pe(h,1-u),new pe(p,1-_),new pe(m,1-f)]}};function gg(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Bs extends ko{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bs(e.radius,e.detail)}}class ns extends $t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,u=t/o,d=[],p=[],_=[],v=[];for(let m=0;m<c;m++){let f=m*u-r;for(let y=0;y<l;y++){let x=y*h-s;p.push(x,-f,0),_.push(0,0,1),v.push(y/a),v.push(1-m/o)}}for(let m=0;m<o;m++)for(let f=0;f<a;f++){let y=f+l*m,x=f+l*(m+1),M=f+1+l*(m+1),T=f+1+l*m;d.push(y,x,T),d.push(x,M,T)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.width,e.height,e.widthSegments,e.heightSegments)}}class zs extends $t{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new U,u=new U,d=[],p=[],_=[],v=[];for(let m=0;m<=n;m++){let f=[],y=m/n,x=r+y*a,M=e*Math.cos(x),T=Math.sqrt(e*e-M*M),E=0;if(m===0&&r===0)E=.5/t;else if(m===n&&o===Math.PI)E=-.5/t;for(let g=0;g<=t;g++){let b=g/t,A=i+b*s;h.x=-T*Math.cos(A),h.y=M,h.z=T*Math.sin(A),p.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),v.push(b+E,1-y),f.push(l++)}c.push(f)}for(let m=0;m<n;m++)for(let f=0;f<t;f++){let y=c[m][f+1],x=c[m][f],M=c[m+1][f],T=c[m+1][f+1];if(m!==0||r>0)d.push(y,x,T);if(m!==n-1||o<Math.PI)d.push(x,M,T)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tr extends $t{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new U,d=new U,p=new U;for(let _=0;_<=n;_++){let v=r+_/n*a;for(let m=0;m<=i;m++){let f=m/i*s;d.x=(e+t*Math.cos(v))*Math.cos(f),d.y=(e+t*Math.cos(v))*Math.sin(f),d.z=t*Math.sin(v),l.push(d.x,d.y,d.z),u.x=e*Math.cos(f),u.y=e*Math.sin(f),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),h.push(m/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let v=1;v<=i;v++){let m=(i+1)*_+v-1,f=(i+1)*(_-1)+v-1,y=(i+1)*(_-1)+v,x=(i+1)*_+v;o.push(m,f,x),o.push(f,y,x)}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ks(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Zd(s))if(s.isRenderTargetTexture)qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Zd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Sn(e){let t={};for(let n=0;n<e.length;n++){let i=ks(e[n]);for(let s in i)t[s]=i[s]}return t}function Zd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _g(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Fh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ut.workingColorSpace}var s0={clone:ks,merge:Sn},xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends Us{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xg,this.fragmentShader=vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=_g(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(i.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Oh extends Gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Dt extends Us{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new nt(16777215),this.specular=new nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bh extends Us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zh extends Us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function pr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function co(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Hs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class kh extends Hs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),_=p*p,v=_*p,m=-u*v+2*u*_-u*p,f=(1+u)*v+(-1.5-2*u)*_+(-.5+u)*p+1,y=(-1-d)*v+(1.5+d)*_+.5*p,x=d*v-d*_;for(let M=0;M!==a;++M)s[M]=m*r[c+M]+f*r[l+M]+y*r[o+M]+x*r[h+M];return s}}class Hh extends Hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class Gh extends Hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Vh extends Hs{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-t)/(i-t),_=1-p;for(let v=0;v!==a;++v)s[v]=r[l+v]*_+r[o+v]*p;return s}let u=a*2,d=e-1;for(let p=0;p!==a;++p){let _=r[l+p],v=r[o+p],m=d*u+p*2,f=h[m],y=h[m+1],x=e*u+p*2,M=c[x],T=c[x+1],E=Mg(n,t,f,M,i);s[p]=r0(E,_,y,T,v)}return s}}function r0(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function yg(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Mg(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=r0(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=yg(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Qn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(co(e.settings))n.settings={inTangents:pr(e.settings.inTangents,Array),outTangents:pr(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vh(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(co(this.settings))$d(this.settings.inTangents,e),$d(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(co(this.settings))Yd(this.settings.inTangents,e),Yd(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Xe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Xe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Xe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Xe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Mm(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let _=t[h+p];if(_!==t[u+p]||_!==t[d+p]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,co(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function $d(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Yd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=2301;class Gs extends Qn{constructor(e,t,n){super(e,t,n)}}Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=2300;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Wh extends Qn{constructor(e,t,n,i){super(e,t,n,i)}}Wh.prototype.ValueTypeName="color";class Xh extends Qn{constructor(e,t,n,i){super(e,t,n,i)}}Xh.prototype.ValueTypeName="number";class qh extends Hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)ki.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Xo extends Qn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new qh(this.times,this.values,this.getValueSize(),e)}}Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;class Vs extends Qn{constructor(e,t,n){super(e,t,n)}}Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=2300;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;class Zh extends Qn{constructor(e,t,n,i){super(e,t,n,i)}}Zh.prototype.ValueTypeName="vector";class $h{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var a0=new $h;class Yh{constructor(e){if(this.manager=e!==void 0?e:a0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Yh.DEFAULT_MATERIAL_NAME="__DEFAULT";class qo extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var _c=new Ct,Jd=new U,Kd=new U;class Jh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jd),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){_c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_c,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1);t.multiply(_c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var ho=new U,uo=new ki,fi=new U;class Zo extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(ho,uo,fi),fi.x===1&&fi.y===1&&fi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ho,uo,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(ho,uo,fi),fi.x===1&&fi.y===1&&fi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ho,uo,fi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Yi=new U,jd=new pe,Qd=new pe;class Dn extends Zo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,jd,Qd),t.subVectors(Qd,jd)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class $o extends Zo{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class o0 extends Jh{constructor(){super(new $o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yo extends qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new o0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Jo extends qo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}var mr=-90,gr=1;class pa extends bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Dn(mr,gr,e,t);i.layers=this.layers,this.add(i);let s=new Dn(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Dn(mr,gr,e,t);r.layers=this.layers,this.add(r);let a=new Dn(mr,gr,e,t);a.layers=this.layers,this.add(a);let o=new Dn(mr,gr,e,t);o.layers=this.layers,this.add(o);let l=new Dn(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;if(e.isWebGLRenderer===!0)v=e.state.buffers.depth.getReversed();else v=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),v&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Kh extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var jh="\\[\\]\\.:\\/",bg=new RegExp("["+jh+"]","g"),Qh="[^"+jh+"]",Sg="[^"+jh.replace("\\.","")+"]",wg=/((?:WC+[\/:])*)/.source.replace("WC",Qh),Tg=/(WCOD+)?/.source.replace("WCOD",Sg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),Ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),Cg=new RegExp("^"+wg+Tg+Eg+Ag+"$"),Rg=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"];class l0{constructor(e,t,n){let i=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Et{constructor(e,t,n){this.path=t,this.parsedPath=n||Et.parseTrackName(t),this.node=Et.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Et(e,t,n);else return new Et.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(e){let t=Cg.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Rg.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Et.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(n)||fo.includes(t.objectIndex)||fo.includes(i)||fo.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Et.Composite=l0;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);class c0{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function eu(e,t,n,i){let s=Ig(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ig(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)qe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function L0(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Lg(e){let t=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=e.HALF_FLOAT;else if(h instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=e.SHORT;else if(h instanceof Uint32Array)_=e.UNSIGNED_INT;else if(h instanceof Int32Array)_=e.INT;else if(h instanceof Int8Array)_=e.BYTE;else if(h instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let _=1;_<d.length;_++){let v=d[p],m=d[_];if(m.start<=v.start+v.count+1)v.count=Math.max(v.count,m.start+m.count-v.start);else++p,d[p]=m}d.length=p+1;for(let _=0,v=d.length;_<v;_++){let m=d[_];e.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dg=`#ifdef USE_ALPHAHASH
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
#endif`,Ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bg=`#ifdef USE_AOMAP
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
#endif`,zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kg=`#ifdef USE_BATCHING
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
#endif`,Hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xg=`#ifdef USE_IRIDESCENCE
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
#endif`,qg=`#ifdef USE_BUMPMAP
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t1=`#define PI 3.141592653589793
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
} // validated`,n1=`vec3 transformedNormal = objectNormal;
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
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o1="gl_FragColor = linearToOutputTexel( gl_FragColor );",l1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x1=`#ifdef USE_GRADIENTMAP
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
}`,v1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,S1=`#ifdef USE_ANISOTROPY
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
#endif`,w1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C1=`PhysicalMaterial material;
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
#endif`,R1=`uniform sampler2D dfgLUT;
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
}`,I1=`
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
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
#endif`,P1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H1=`#if defined( USE_POINTS_UV )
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
#endif`,G1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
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
#endif`,q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z1=`#ifdef USE_MORPHTARGETS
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
#endif`,$1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,t_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g_=`float getShadowMask() {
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
}`,__=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,v_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y_=`#ifdef USE_SKINNING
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
#endif`,M_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform float backgroundBlurriness;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`#include <common>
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
}`,B_=`#if DEPTH_PACKING == 3200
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
}`,z_=`#define DISTANCE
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
}`,k_=`#define DISTANCE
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`uniform float scale;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,q_=`uniform vec3 diffuse;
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
}`,Z_=`#define LAMBERT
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
}`,$_=`#define LAMBERT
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
}`,Y_=`#define MATCAP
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
}`,J_=`#define MATCAP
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
}`,K_=`#define NORMAL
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
}`,j_=`#define NORMAL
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
}`,Q_=`#define PHONG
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
}`,ex=`#define PHONG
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
}`,tx=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,lx=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Pg,alphahash_pars_fragment:Dg,alphamap_fragment:Ng,alphamap_pars_fragment:Ug,alphatest_fragment:Fg,alphatest_pars_fragment:Og,aomap_fragment:Bg,aomap_pars_fragment:zg,batching_pars_vertex:kg,batching_vertex:Hg,begin_vertex:Gg,beginnormal_vertex:Vg,bsdfs:Wg,iridescence_fragment:Xg,bumpmap_pars_fragment:qg,clipping_planes_fragment:Zg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:Yg,clipping_planes_vertex:Jg,color_fragment:Kg,color_pars_fragment:jg,color_pars_vertex:Qg,color_vertex:e1,common:t1,defaultnormal_vertex:n1,displacementmap_pars_vertex:i1,displacementmap_vertex:s1,emissivemap_fragment:r1,emissivemap_pars_fragment:a1,colorspace_fragment:o1,colorspace_pars_fragment:l1,envmap_fragment:c1,envmap_common_pars_fragment:h1,envmap_pars_fragment:u1,envmap_pars_vertex:d1,envmap_physical_pars_fragment:S1,envmap_vertex:f1,fog_vertex:p1,fog_pars_vertex:m1,fog_fragment:g1,fog_pars_fragment:_1,gradientmap_pars_fragment:x1,lightmap_pars_fragment:v1,lights_lambert_fragment:y1,lights_lambert_pars_fragment:M1,lights_pars_begin:b1,lights_toon_fragment:w1,lights_toon_pars_fragment:T1,lights_phong_fragment:E1,lights_phong_pars_fragment:A1,lights_physical_fragment:C1,lights_physical_pars_fragment:R1,lights_fragment_begin:I1,lights_fragment_maps:L1,lights_fragment_end:P1,lightprobes_pars_fragment:D1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:U1,logdepthbuf_pars_vertex:F1,logdepthbuf_vertex:O1,map_fragment:B1,map_pars_fragment:z1,map_particle_fragment:k1,map_particle_pars_fragment:H1,metalnessmap_fragment:G1,metalnessmap_pars_fragment:V1,morphinstance_vertex:W1,morphcolor_vertex:X1,morphnormal_vertex:q1,morphtarget_pars_vertex:Z1,morphtarget_vertex:$1,normal_fragment_begin:Y1,normal_fragment_maps:J1,normal_pars_fragment:K1,normal_pars_vertex:j1,normal_vertex:Q1,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:t_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:s_,opaque_fragment:r_,packing:a_,premultiplied_alpha_fragment:o_,project_vertex:l_,dithering_fragment:c_,dithering_pars_fragment:h_,roughnessmap_fragment:u_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:__,skinning_pars_vertex:x_,skinning_vertex:v_,skinnormal_vertex:y_,specularmap_fragment:M_,specularmap_pars_fragment:b_,tonemapping_fragment:S_,tonemapping_pars_fragment:w_,transmission_fragment:T_,transmission_pars_fragment:E_,uv_pars_fragment:A_,uv_pars_vertex:C_,uv_vertex:R_,worldpos_vertex:I_,background_vert:L_,background_frag:P_,backgroundCube_vert:D_,backgroundCube_frag:N_,cube_vert:U_,cube_frag:F_,depth_vert:O_,depth_frag:B_,distance_vert:z_,distance_frag:k_,equirect_vert:H_,equirect_frag:G_,linedashed_vert:V_,linedashed_frag:W_,meshbasic_vert:X_,meshbasic_frag:q_,meshlambert_vert:Z_,meshlambert_frag:$_,meshmatcap_vert:Y_,meshmatcap_frag:J_,meshnormal_vert:K_,meshnormal_frag:j_,meshphong_vert:Q_,meshphong_frag:ex,meshphysical_vert:tx,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ax,shadow_vert:ox,shadow_frag:lx,sprite_vert:cx,sprite_frag:hx};class tl extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Oo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gn(5,5,5),s=new Gi({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:As});s.uniforms.tEquirect.value=t;let r=new St(i,s),a=t.minFilter;if(t.minFilter===Sr)t.minFilter=Jn;return new pa(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class su{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pa(1,10,null),this._boxMesh=new St(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Cs||e.mapping===Ji){if(this._cubemapMaterial===null)this._cubemapMaterial=u0(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=h0(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=u0(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=h0(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Qo(e,t,n){return new tl(e,{minFilter:Sr,generateMipmaps:t,type:xi,colorSpace:_h,depthBuffer:n})}function Er(e,t,n){return new Gi({name:e,uniforms:t,vertexShader:it.cube_vert,fragmentShader:n,side:Nn,blending:As,depthTest:!1,depthWrite:!1})}function h0(e){return Er(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function u0(e){return Er(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ux=256,d0=256,dx=512;class P0{constructor(e){this._cubeMapGenerator=new su(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Co(6/s),16),ux),a=Math.min(2*r,d0),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Qo(r,!1,!1),n.texture.minFilter=Jn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=fx();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Cs||e.mapping===Ji?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Co(i),d0),dx);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Qo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function fx(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},yi={basic:{uniforms:Sn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Sn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Sn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Sn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Sn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new nt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Sn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Sn([Me.points,Me.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Sn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Sn([Me.common,Me.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Sn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Sn([Me.sprite,Me.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Sn([Me.common,Me.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Sn([Me.lights,Me.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};yi.physical={uniforms:Sn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Ko={r:0,b:0,g:0},px=new Ct,D0=new Je;D0.set(-1,0,0,0,1,0,0,0,1);function mx(e,t,n,i,s,r){let a=new nt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,_=null;function v(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let g=E.mapping;if((g===Cs||g===Ji||g===aa||g===oa)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=m(T);else E=t.get(E)}return E}function m(T){let E=T.background,g=p.get(T);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(T,g);let b=T.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==b){let A=E.image;if(!(A&&(E.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(_===null)_=new P0(e);if(g.renderTarget=_.fromTexture(E,b,g.renderTarget),g.texture!==E){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);E.addEventListener("dispose",g.onTextureDispose),g.texture=E}g.version=E.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function f(T){let E=!1,g=v(T);if(g===null)x(a,o);else if(g&&g.isColor)x(g,1),E=!0;let b=e.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function y(T,E){let g=v(E);if(g&&g.isCubeTexture){if(c===void 0)c=new St(new Gn(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:ks(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(D0);if(c.material.toneMapped=ut.getTransfer(g.colorSpace)!==Pt,h!==g||u!==g.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=g,u=g.version,d=e.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new St(new ns(2,2),new Gi({name:"BackgroundMaterial",uniforms:ks(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ut.getTransfer(g.colorSpace)!==Pt,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),h!==g||u!==g.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=g,u=g.version,d=e.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function x(T,E){T.getRGB(Ko,Fh(e)),n.buffers.color.setClear(Ko.r,Ko.g,Ko.b,E,r)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(p=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,x(a,o)},render:f,addToRenderList:y,dispose:M}}function gx(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(L,H,F,O,X){let j=!1,B=u(L,O,F,H);if(r!==B)r=B,c(r.object);if(j=p(L,O,F,X),j)_(L,O,F,X);if(X!==null)t.update(X,e.ELEMENT_ARRAY_BUFFER);if(j||a){if(a=!1,M(L,H,F,O),X!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(X).buffer)}}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function h(L){return e.deleteVertexArray(L)}function u(L,H,F,O){let X=O.wireframe===!0,j=i[H.id];if(j===void 0)j={},i[H.id]=j;let B=L.isInstancedMesh===!0?L.id:0,ee=j[B];if(ee===void 0)ee={},j[B]=ee;let Z=ee[F.id];if(Z===void 0)Z={},ee[F.id]=Z;let K=Z[X];if(K===void 0)K=d(l()),Z[X]=K;return K}function d(L){let H=[],F=[],O=[];for(let X=0;X<n;X++)H[X]=0,F[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:F,attributeDivisors:O,object:L,attributes:{},index:null}}function p(L,H,F,O){let X=r.attributes,j=H.attributes,B=0,ee=F.getAttributes();for(let Z in ee)if(ee[Z].location>=0){let Ae=X[Z],we=j[Z];if(we===void 0){if(Z==="instanceMatrix"&&L.instanceMatrix)we=L.instanceMatrix;if(Z==="instanceColor"&&L.instanceColor)we=L.instanceColor}if(Ae===void 0)return!0;if(Ae.attribute!==we)return!0;if(we&&Ae.data!==we.data)return!0;B++}if(r.attributesNum!==B)return!0;if(r.index!==O)return!0;return!1}function _(L,H,F,O){let X={},j=H.attributes,B=0,ee=F.getAttributes();for(let Z in ee)if(ee[Z].location>=0){let Ae=j[Z];if(Ae===void 0){if(Z==="instanceMatrix"&&L.instanceMatrix)Ae=L.instanceMatrix;if(Z==="instanceColor"&&L.instanceColor)Ae=L.instanceColor}let we={};if(we.attribute=Ae,Ae&&Ae.data)we.data=Ae.data;X[Z]=we,B++}r.attributes=X,r.attributesNum=B,r.index=O}function v(){let L=r.newAttributes;for(let H=0,F=L.length;H<F;H++)L[H]=0}function m(L){f(L,0)}function f(L,H){let F=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;if(F[L]=1,O[L]===0)e.enableVertexAttribArray(L),O[L]=1;if(X[L]!==H)e.vertexAttribDivisor(L,H),X[L]=H}function y(){let L=r.newAttributes,H=r.enabledAttributes;for(let F=0,O=H.length;F<O;F++)if(H[F]!==L[F])e.disableVertexAttribArray(F),H[F]=0}function x(L,H,F,O,X,j,B){if(B===!0)e.vertexAttribIPointer(L,H,F,X,j);else e.vertexAttribPointer(L,H,F,O,X,j)}function M(L,H,F,O){v();let X=O.attributes,j=F.getAttributes(),B=H.defaultAttributeValues;for(let ee in j){let Z=j[ee];if(Z.location>=0){let K=X[ee];if(K===void 0){if(ee==="instanceMatrix"&&L.instanceMatrix)K=L.instanceMatrix;if(ee==="instanceColor"&&L.instanceColor)K=L.instanceColor}if(K!==void 0){let Ae=K.normalized,we=K.itemSize,Q=t.get(K);if(Q===void 0)continue;let{buffer:ae,type:Le,bytesPerElement:ze}=Q,Oe=Le===e.INT||Le===e.UNSIGNED_INT||K.gpuType===Nc;if(K.isInterleavedBufferAttribute){let Te=K.data,mt=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,tt=K.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ve=0;Ve<Z.locationSize;Ve++)f(Z.location+Ve,Te.meshPerAttribute);if(L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=Te.meshPerAttribute*Te.count}else for(let Ve=0;Ve<Z.locationSize;Ve++)m(Z.location+Ve);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let Ve=0;Ve<Z.locationSize;Ve++)x(Z.location+Ve,we/Z.locationSize,Le,Ae,mt*ze,(tt+we/Z.locationSize*Ve)*ze,Oe)}else{if(K.isInstancedBufferAttribute){for(let Te=0;Te<Z.locationSize;Te++)f(Z.location+Te,K.meshPerAttribute);if(L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=K.meshPerAttribute*K.count}else for(let Te=0;Te<Z.locationSize;Te++)m(Z.location+Te);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let Te=0;Te<Z.locationSize;Te++)x(Z.location+Te,we/Z.locationSize,Le,Ae,we*ze,we/Z.locationSize*Te*ze,Oe)}}else if(B!==void 0){let Ae=B[ee];if(Ae!==void 0)switch(Ae.length){case 2:e.vertexAttrib2fv(Z.location,Ae);break;case 3:e.vertexAttrib3fv(Z.location,Ae);break;case 4:e.vertexAttrib4fv(Z.location,Ae);break;default:e.vertexAttrib1fv(Z.location,Ae)}}}}y()}function T(){A();for(let L in i){let H=i[L];for(let F in H){let O=H[F];for(let X in O){let j=O[X];for(let B in j)h(j[B].object),delete j[B];delete O[X]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let H=i[L.id];for(let F in H){let O=H[F];for(let X in O){let j=O[X];for(let B in j)h(j[B].object),delete j[B];delete O[X]}}delete i[L.id]}function g(L){for(let H in i){let F=i[H];for(let O in F){let X=F[O];if(X[L.id]===void 0)continue;let j=X[L.id];for(let B in j)h(j[B].object),delete j[B];delete X[L.id]}}}function b(L){for(let H in i){let F=i[H],O=L.isInstancedMesh===!0?L.id:0,X=F[O];if(X===void 0)continue;for(let j in X){let B=X[j];for(let ee in B)h(B[ee].object),delete B[ee];delete X[j]}if(delete F[O],Object.keys(F).length===0)delete i[H]}}function A(){if(R(),a=!0,r===s)return;r=s,c(r.object)}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function _x(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xx(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==Oi&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let b=g===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==ci&&g!==_i&&!b&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:M,maxSamples:T,samples:E}}function vx(e){let t=this,n=null,i=0,s=!1,r=!1,a=new pi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,p){let{clippingPlanes:_,clipIntersection:v,clipShadows:m}=u,f=e.get(u);if(!s||_===null||_.length===0||r&&!m)if(r)h(null);else c();else{let y=r?0:i,x=y*4,M=f.clippingState||null;l.value=M,M=h(_,d,x,p);for(let T=0;T!==x;++T)M[T]=n[T];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,p,_){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,_!==!0||m===null){let f=p+v*4,y=d.matrixWorldInverse;if(o.getNormalMatrix(y),m===null||m.length<f)m=new Float32Array(f);for(let x=0,M=p;x!==v;++x,M+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var f0=256,yx=3,Mx=20,N0=256,U0=16,bx=3,Sx=new U,wx=new nt;class el{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new su(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=Sx}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:p}=o,_=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null)e.background=o.getClearColor(wx);let v=new pa(n,i,c);if(v.position.copy(a),v.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=p,e.background=_,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(f0,Co(e))}_fromTexture(e,t){if(e.mapping===Cs||e.mapping===Ji)this._setSize(e.image.length===0?f0:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qo(e,!1,!1),n=Math.log2(e)-yx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Qo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Tx(),this._integrationMaterial=Ex();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/U0);for(let r=0;r<=n;r++){let a=el.lodToRoughness(r,n);if(r>n-bx)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(N0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Ax();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Tx(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${N0}u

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
	`)}function Ex(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:U0}},`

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
	`)}function Ax(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mx}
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
	`)}function Cx(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){if(d===null||d===void 0)return null;if(p)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===aa||p===oa)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let v=new tl(_.height);return v.fromEquirectangularTexture(e,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,_=p===aa||p===oa,v=p===Cs||p===Ji;if(_||v){let m=n.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f){if(i===null)i=new el(e);return m=_?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture}else if(m!==void 0)return m.texture;else{let y=d.image;if(_&&y&&y.height>0||v&&y&&l(y)){if(i===null)i=new el(e);return m=_?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",h),m.texture}else return null}}}return d}function o(d,p){if(p===aa)d.mapping=Cs;else if(p===oa)d.mapping=Ji;return d}function l(d){let p=0,_=6;for(let v=0;v<_;v++)if(d[v]!==void 0)p++;return p===_}function c(d){let p=d.target;p.removeEventListener("dispose",c);let _=t.get(p);if(_!==void 0)t.delete(p),_.dispose()}function h(d){let p=d.target;p.removeEventListener("dispose",h);let _=n.get(p);if(_!==void 0)n.delete(p),_.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function Rx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)mi("WebGLRenderer: "+i+" extension not supported.");return s}}}function Ix(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((_)=>delete s[_]);function o(_){l(_.target)}function l(_){if(_.index!==null)t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);if(v)t.remove(v),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,v){if(s[v.id]!==void 0)return v;return v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),n.memory.geometries++,v}function h(_){let v=_.attributes;for(let m in v)t.update(v[m],e.ARRAY_BUFFER)}function u(_){let v=_.index,m=_.attributes.position,f=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,M=new(m.count>=65535?Do:Po)(Math.ceil(y/3)*6,1),T=M.array;if(v!==null){let g=v.array;f=v.version;for(let b=0,A=0;b<y;b+=3){let R=g[b+0],L=g[b+1],H=g[b+2];T[A++]=R,T[A++]=L,T[A++]=L,T[A++]=H,T[A++]=H,T[A++]=R}}else{f=m.version;for(let g=0,b=0;g<y;g+=3){let A=g+0,R=g+1,L=g+2;T[b++]=A,T[b++]=R,T[b++]=R,T[b++]=L,T[b++]=L,T[b++]=A}}M.version=f;let E=r.get(_);if(E)t.remove(E);r.set(_,M)}function d(_){let v=r.get(_);if(v){let m=_.index;if(m!==null){if(v.version<m.version)u(_)}}else u(_);return r.get(_)}function p(){for(let _ in s){let v=s[_].deref();if(v!==void 0)l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Lx(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,p){if(p===0)return;e.drawElementsInstanced(i,d,r,u*a,p),n.update(d,i,p)}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];n.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Px(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Dx(e,t,n){let i=new WeakMap,s=new Ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let A=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",A)};if(d!==void 0)d.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;if(p===!0)x=1;if(_===!0)x=2;if(v===!0)x=3;let M=o.attributes.position.count*x,T=1;if(M>t.maxTextureSize)T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize;let E=new Float32Array(M*T*4*u),g=new Ro(E,M,T,u);g.type=_i,g.needsUpdate=!0;let b=x*4;for(let R=0;R<u;R++){let L=m[R],H=f[R],F=y[R],O=M*T*4*R;for(let X=0;X<L.count;X++){let j=X*b;if(p===!0)s.fromBufferAttribute(L,X),E[O+j+0]=s.x,E[O+j+1]=s.y,E[O+j+2]=s.z,E[O+j+3]=0;if(_===!0)s.fromBufferAttribute(H,X),E[O+j+4]=s.x,E[O+j+5]=s.y,E[O+j+6]=s.z,E[O+j+7]=0;if(v===!0)s.fromBufferAttribute(F,X),E[O+j+8]=s.x,E[O+j+9]=s.y,E[O+j+10]=s.z,E[O+j+11]=F.itemSize===4?s.w:1}}d={count:u,texture:g,size:new pe(M,T)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function Nx(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let p=c.skeleton;if(r.get(p)!==h)p.update(),r.set(p,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var Ux={[Ec]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[Rc]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function Fx(e,t,n,i,s,r){let a=new Kn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $t;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let u=new Oh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new St(h,u),p=new $o(-1,1,1,-1,0,1),_=null,v=null,m=!1,f,y=null,x=[],M=!1,T=performance.now();this.setSize=function(E,g){if(a.setSize(E,g),o!==null)o.setSize(E,g);if(l!==null)l.setSize(E,g);for(let b=0;b<x.length;b++){let A=x[b];if(A.setSize)A.setSize(E,g)}},this.setEffects=function(E){x=E,M=x.length>0&&x[0].isRenderPass===!0;let{width:g,height:b}=a;if(x.length>0&&o===null)o=new Kn(g,b,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new Kn(g,b,{type:xi,depthBuffer:!1,stencilBuffer:!1});let A=s===!0&&x.some((R)=>R.needsDepthTexture===!0);if(A!==(a.depthTexture!==null)){if(A===!0&&c===null){if(c=new ji(g,b),r===!0)c.format=Bi,c.type=Rs}a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A}for(let R=0;R<x.length;R++){let L=x[R];if(L.setSize)L.setSize(g,b);if(A&&L.needsDepthTexture===!0&&L.setDepthTexture)L.setDepthTexture(c)}},this.begin=function(E,g){if(m)return!1;if(E.toneMapping===gi&&x.length===0)return!1;if(y=g,g!==null){let{width:b,height:A}=g;if(a.width!==b||a.height!==A)this.setSize(b,A)}if(M===!1)E.setRenderTarget(a);return f=E.toneMapping,E.toneMapping=gi,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=f,m=!0;let g=performance.now(),b=(g-T)/1e3;T=g;let A=a,R=o;for(let L=0;L<x.length;L++){let H=x[L];if(H.enabled===!1)continue;if(H.render(E,R,A,b),H.needsSwap!==!1)A=R,R=R===o?l:o}if(_!==E.outputColorSpace||v!==E.toneMapping){if(_=E.outputColorSpace,v=E.toneMapping,u.defines={},ut.getTransfer(_)===Pt)u.defines.SRGB_TRANSFER="";let L=Ux[v];if(L)u.defines[L]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,E.setRenderTarget(y),E.render(d,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var F0=new mn,O0=new ji(1,1),B0=new Bo(1),z0=new Ro,k0=new Ch,H0=new Oo,p0=[],m0=[],g0=new Float32Array(16),_0=new Float32Array(9),x0=new Float32Array(4);function Ar(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=p0[s];if(r===void 0)r=new Float32Array(s),p0[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function on(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function ln(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function nl(e,t){let n=m0[t];if(n===void 0)n=new Int32Array(t),m0[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Ox(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Bx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(on(n,t))return;e.uniform2fv(this.addr,t),ln(n,t)}}function zx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(on(n,t))return;e.uniform3fv(this.addr,t),ln(n,t)}}function kx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(on(n,t))return;e.uniform4fv(this.addr,t),ln(n,t)}}function Hx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(on(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ln(n,t)}else{if(on(n,i))return;x0.set(i),e.uniformMatrix2fv(this.addr,!1,x0),ln(n,i)}}function Gx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(on(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ln(n,t)}else{if(on(n,i))return;_0.set(i),e.uniformMatrix3fv(this.addr,!1,_0),ln(n,i)}}function Vx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(on(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ln(n,t)}else{if(on(n,i))return;g0.set(i),e.uniformMatrix4fv(this.addr,!1,g0),ln(n,i)}}function Wx(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Xx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(on(n,t))return;e.uniform2iv(this.addr,t),ln(n,t)}}function qx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(on(n,t))return;e.uniform3iv(this.addr,t),ln(n,t)}}function Zx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(on(n,t))return;e.uniform4iv(this.addr,t),ln(n,t)}}function $x(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Yx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(on(n,t))return;e.uniform2uiv(this.addr,t),ln(n,t)}}function Jx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(on(n,t))return;e.uniform3uiv(this.addr,t),ln(n,t)}}function Kx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(on(n,t))return;e.uniform4uiv(this.addr,t),ln(n,t)}}function il(e){if(e.version===0)e.compareFunction=Mh,e.needsUpdate=!0;return e}function jx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=il(O0);else r=F0;n.setTexture2D(t||r,s)}function Qx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||k0,s)}function ev(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=il(B0);else r=H0;n.setTextureCube(t||r,s)}function tv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||z0,s)}function nv(e){switch(e){case 5126:return Ox;case 35664:return Bx;case 35665:return zx;case 35666:return kx;case 35674:return Hx;case 35675:return Gx;case 35676:return Vx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return Zx;case 5125:return $x;case 36294:return Yx;case 36295:return Jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}function iv(e,t){e.uniform1fv(this.addr,t)}function sv(e,t){let n=Ar(t,this.size,2);e.uniform2fv(this.addr,n)}function rv(e,t){let n=Ar(t,this.size,3);e.uniform3fv(this.addr,n)}function av(e,t){let n=Ar(t,this.size,4);e.uniform4fv(this.addr,n)}function ov(e,t){let n=Ar(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function lv(e,t){let n=Ar(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cv(e,t){let n=Ar(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function hv(e,t){e.uniform1iv(this.addr,t)}function uv(e,t){e.uniform2iv(this.addr,t)}function dv(e,t){e.uniform3iv(this.addr,t)}function fv(e,t){e.uniform4iv(this.addr,t)}function pv(e,t){e.uniform1uiv(this.addr,t)}function mv(e,t){e.uniform2uiv(this.addr,t)}function gv(e,t){e.uniform3uiv(this.addr,t)}function _v(e,t){e.uniform4uiv(this.addr,t)}function xv(e,t,n){let i=this.cache,s=t.length,r=nl(n,s);if(!on(i,r))e.uniform1iv(this.addr,r),ln(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=il(O0);else a=F0;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function vv(e,t,n){let i=this.cache,s=t.length,r=nl(n,s);if(!on(i,r))e.uniform1iv(this.addr,r),ln(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||k0,r[a])}function yv(e,t,n){let i=this.cache,s=t.length,r=nl(n,s);if(!on(i,r))e.uniform1iv(this.addr,r),ln(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=il(B0);else a=H0;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function Mv(e,t,n){let i=this.cache,s=t.length,r=nl(n,s);if(!on(i,r))e.uniform1iv(this.addr,r),ln(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||z0,r[a])}function bv(e){switch(e){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return av;case 35674:return ov;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return dv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return Mv}}class G0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nv(t.type)}}class V0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bv(t.type)}}class W0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var tu=/(\w+)(\])?(\[|\.)?/g;function v0(e,t){e.seq.push(t),e.map[t.id]=t}function Sv(e,t,n){let i=e.name,s=i.length;tu.lastIndex=0;while(!0){let r=tu.exec(i),a=tu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){v0(n,c===void 0?new G0(o,e,t):new V0(o,e,t));break}else{let u=n.map[o];if(u===void 0)u=new W0(o),v0(n,u);n=u}}}class _a{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Sv(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function y0(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var wv=37297,Tv=0;function Ev(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var M0=new Je;function Av(e){ut._getMatrix(M0,ut.workingColorSpace,e);let t=`mat3( ${M0.elements.map((n)=>n.toFixed(4))} )`;switch(ut.getTransfer(e)){case xh:return[t,"LinearTransferOETF"];case Pt:return[t,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function b0(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Ev(e.getShaderSource(t),o)}else return r}function Cv(e,t){let n=Av(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rv={[Ec]:"Linear",[Ac]:"Reinhard",[Cc]:"Cineon",[Rc]:"ACESFilmic",[Lc]:"AgX",[Pc]:"Neutral",[Ic]:"Custom"};function Iv(e,t){let n=Rv[t];if(n===void 0)return qe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var jo=new U;function Lv(){ut.getLuminanceCoefficients(jo);let e=jo.x.toFixed(4),t=jo.y.toFixed(4),n=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Pv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function Dv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Nv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ga(e){return e!==""}function S0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function w0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(e){return e.replace(Uv,Fv)}function Fv(e,t){let n=it[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return iu(n)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(e){return e.replace(Ov,Bv)}function Bv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function E0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var zv={[sa]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function kv(e){return zv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hv={[Ji]:"ENVMAP_MODE_REFRACTION"};function Gv(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Hv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vv={[Lf]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function Wv(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Vv[e.combine]||"ENVMAP_BLENDING_NONE"}function Xv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=kv(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gv(n),u=Wv(n),d=Pv(n),p=Dv(r),_=s.createProgram(),v,m,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(ga).join(`
`),v.length>0)v+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(ga).join(`
`),m.length>0)m+=`
`}else v=[E0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),m=[E0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==gi?"#define TONE_MAPPING":"",n.toneMapping!==gi?it.tonemapping_pars_fragment:"",n.toneMapping!==gi?Iv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Cv("linearToOutputTexel",n.outputColorSpace),Lv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ga).join(`
`);if(a=iu(a),a=S0(a,n),a=w0(a,n),o=iu(o),o=S0(o,n),o=w0(o,n),a=T0(a),o=T0(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",n.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let y=f+v+a,x=f+m+o,M=y0(s,s.VERTEX_SHADER,y),T=y0(s,s.FRAGMENT_SHADER,x);if(s.attachShader(_,M),s.attachShader(_,T),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function E(R){if(e.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(T)||"",O=L.trim(),X=H.trim(),j=F.trim(),B=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,M,T);else{let Z=b0(s,M,"vertex"),K=b0(s,T,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+Z+`
`+K)}else if(O!=="")qe("WebGLProgram: Program Info Log:",O);else if(X===""||j==="")ee=!1;if(ee)R.diagnostics={runnable:B,programLog:O,vertexShader:{log:X,prefix:v},fragmentShader:{log:j,prefix:m}}}s.deleteShader(M),s.deleteShader(T),g=new _a(s,_),b=Nv(s,_)}let g;this.getUniforms=function(){if(g===void 0)E(this);return g};let b;this.getAttributes=function(){if(b===void 0)E(this);return b};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(_,wv);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=T,this}var qv=0;class X0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new q0(e),t.set(e,n);return n}}class q0{constructor(e){this.id=qv++,this.code=e,this.usedTimes=0}}function Zv(e){return e===Ls||e===Eo||e===Ao}function $v(e,t,n,i,s,r){let a=new Io,o=new X0,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function _(g,b,A,R,L,H){let F=R.fog,O=L.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||X,j),ee=d[g.type],Z=i.precision;if(g.precision!==null){if(Z=i.getMaxPrecision(g.precision),Z!==g.precision)qe("WebGLProgram.getParameters:",g.precision,"not supported, using",Z,"instead.")}let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ae=K!==void 0?K.length:0,we=0;if(O.morphAttributes.position!==void 0)we=1;if(O.morphAttributes.normal!==void 0)we=2;if(O.morphAttributes.color!==void 0)we=3;let Q,ae,Le,ze;if(ee){let ye=yi[ee];Q=ye.vertexShader,ae=ye.fragmentShader}else{Q=g.vertexShader,ae=g.fragmentShader;let ye=o.getVertexShaderStage(g),rt=o.getFragmentShaderStage(g);o.update(g,ye,rt),Le=ye.id,ze=rt.id}let Oe=e.getRenderTarget(),Te=e.state.buffers.depth.getReversed(),mt=L.isInstancedMesh===!0,tt=L.isBatchedMesh===!0,Ve=!!g.map,ft=!!g.matcap,ie=!!B,le=ie&&B.isPMREMTexture===!0,ue=!!g.aoMap,Ee=!!g.lightMap,Ce=!!g.bumpMap&&g.wireframe===!1,ke=!!g.normalMap,Fe=!!g.displacementMap,ot=!!g.emissiveMap,st=!!g.metalnessMap,_t=!!g.roughnessMap,N=g.anisotropy>0,sn=g.clearcoat>0,Qe=g.diffuseRoughness>0,jt=g.dispersion>0,me=g.retroreflectivity>0,Tt=g.iridescence>0,We=g.sheen>0,Ye=g.transmission>0,rn=N&&!!g.anisotropyMap,C=sn&&!!g.clearcoatMap,S=sn&&!!g.clearcoatNormalMap,z=sn&&!!g.clearcoatRoughnessMap,re=Qe&&!!g.diffuseRoughnessMap,te=Tt&&!!g.iridescenceMap,he=Tt&&!!g.iridescenceThicknessMap,ge=We&&!!g.sheenColorMap,q=We&&!!g.sheenRoughnessMap,J=!!g.specularMap,fe=!!g.specularColorMap,He=!!g.specularIntensityMap,I=Ye&&!!g.transmissionMap,Y=Ye&&!!g.thicknessMap,se=!!g.gradientMap,oe=!!g.alphaMap,ve=g.alphaTest>0,be=!!g.alphaHash,Re=!!g.extensions,de=gi;if(g.toneMapped){if(Oe===null||Oe.isXRRenderTarget===!0)de=e.toneMapping}let et=le?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ue={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:Q,fragmentShader:ae,defines:g.defines,customVertexShaderID:Le,customFragmentShaderID:ze,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Z,batching:tt,batchingColor:tt&&L._colorsTexture!==null,instancing:mt,instancingColor:mt&&L.instanceColor!==null,instancingMorph:mt&&L.morphTexture!==null,outputColorSpace:Oe===null?e.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ve,matcap:ft,envMap:ie,envMapMode:ie&&B.mapping,envMapPMREM:le,envMapMaxLod:le?et.length-1:null,envMapSize:le?et[0].width:null,aoMap:ue,lightMap:Ee,bumpMap:Ce,normalMap:ke,displacementMap:Fe,emissiveMap:ot,normalMapObjectSpace:ke&&g.normalMapType===Gf,normalMapTangentSpace:ke&&g.normalMapType===gh,packedNormalMap:ke&&g.normalMapType===gh&&Zv(g.normalMap.format),metalnessMap:st,roughnessMap:_t,anisotropy:N,anisotropyMap:rn,clearcoat:sn,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Qe,diffuseRoughnessMap:re,dispersion:jt,retroreflection:me,iridescence:Tt,iridescenceMap:te,iridescenceThicknessMap:he,sheen:We,sheenColorMap:ge,sheenRoughnessMap:q,specularMap:J,specularColorMap:fe,specularIntensityMap:He,transmission:Ye,transmissionMap:I,thicknessMap:Y,gradientMap:se,opaque:g.transparent===!1&&g.blending===ra&&g.alphaToCoverage===!1,alphaMap:oe,alphaTest:ve,alphaHash:be,combine:g.combine,mapUv:Ve&&p(g.map.channel),aoMapUv:ue&&p(g.aoMap.channel),lightMapUv:Ee&&p(g.lightMap.channel),bumpMapUv:Ce&&p(g.bumpMap.channel),normalMapUv:ke&&p(g.normalMap.channel),displacementMapUv:Fe&&p(g.displacementMap.channel),emissiveMapUv:ot&&p(g.emissiveMap.channel),metalnessMapUv:st&&p(g.metalnessMap.channel),roughnessMapUv:_t&&p(g.roughnessMap.channel),anisotropyMapUv:rn&&p(g.anisotropyMap.channel),clearcoatMapUv:C&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(g.sheenRoughnessMap.channel),specularMapUv:J&&p(g.specularMap.channel),specularColorMapUv:fe&&p(g.specularColorMap.channel),specularIntensityMapUv:He&&p(g.specularIntensityMap.channel),transmissionMapUv:I&&p(g.transmissionMap.channel),thicknessMapUv:Y&&p(g.thicknessMap.channel),alphaMapUv:oe&&p(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ke||N),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ve||oe),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&ke===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:we,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter((ye)=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:de,decodeVideoTexture:Ve&&g.map.isVideoTexture===!0&&ut.getTransfer(g.map.colorSpace)===Pt,decodeVideoTextureEmissive:ot&&g.emissiveMap.isVideoTexture===!0&&ut.getTransfer(g.emissiveMap.colorSpace)===Pt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===gn,flipSided:g.side===Nn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Re&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&g.extensions.multiDraw===!0||tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function v(g){let b=[];if(g.shaderID)b.push(g.shaderID);else b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let A in g.defines)b.push(A),b.push(g.defines[A]);if(g.isRawShaderMaterial===!1)m(b,g),f(b,g);return b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function f(g,b){if(a.disableAll(),b.instancing)a.enable(0);if(b.instancingColor)a.enable(1);if(b.instancingMorph)a.enable(2);if(b.matcap)a.enable(3);if(b.envMap)a.enable(4);if(b.normalMapObjectSpace)a.enable(5);if(b.normalMapTangentSpace)a.enable(6);if(b.clearcoat)a.enable(7);if(b.iridescence)a.enable(8);if(b.alphaTest)a.enable(9);if(b.vertexColors)a.enable(10);if(b.vertexAlphas)a.enable(11);if(b.vertexUv1s)a.enable(12);if(b.vertexUv2s)a.enable(13);if(b.vertexUv3s)a.enable(14);if(b.vertexTangents)a.enable(15);if(b.anisotropy)a.enable(16);if(b.alphaHash)a.enable(17);if(b.batching)a.enable(18);if(b.dispersion)a.enable(19);if(b.retroreflection)a.enable(24);if(b.diffuseRoughness)a.enable(25);if(b.batchingColor)a.enable(20);if(b.gradientMap)a.enable(21);if(b.packedNormalMap)a.enable(22);if(b.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);if(b.numLightProbeGrids>0)a.enable(22);if(b.hasPositionAttribute)a.enable(23);g.push(a.mask)}function y(g){let b=d[g.type],A;if(b){let R=yi[b];A=s0.clone(R.uniforms)}else A=g.uniforms;return A}function x(g,b){let A=h.get(b);if(A!==void 0)++A.usedTimes;else A=new Xv(e,b,g,s),c.push(A),h.set(b,A);return A}function M(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:y,acquireProgram:x,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function Yv(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Jv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function A0(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function C0(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let p=0;if(d.isInstancedMesh)p+=2;if(d.isSkinnedMesh)p+=1;return p}function o(d,p,_,v,m,f){let y=e[t];if(y===void 0)y={id:d.id,object:d,geometry:p,material:_,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:f},e[t]=y;else y.id=d.id,y.object=d,y.geometry=p,y.material=_,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=f;return t++,y}function l(d,p,_,v,m,f,y){if(y.reversedDepth===!0)m=-m;let x=o(d,p,_,v,m,f);if(_.transmission>0)i.push(x);else if(_.transparent===!0)s.push(x);else n.push(x)}function c(d,p,_,v,m,f){let y=o(d,p,_,v,m,f);if(_.transmission>0)i.unshift(y);else if(_.transparent===!0)s.unshift(y);else n.unshift(y)}function h(d,p){if(n.length>1)n.sort(d||Jv);if(i.length>1)i.sort(p||A0);if(s.length>1)s.sort(p||A0)}function u(){for(let d=t,p=e.length;d<p;d++){let _=e[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Kv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new C0,e.set(i,[a]);else if(s>=r.length)a=new C0,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function jv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new U,color:new nt};break;case"SpotLight":n={position:new U,direction:new U,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new nt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":n={color:new nt,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function Qv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var ey=0;function ty(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ny(e){let t=new jv,n=Qv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Ct,a=new Ct;function o(c){let h=0,u=0,d=0,p=0,_=0,v=0,m=0,f=0,y=0,x=0,M=0,T=0,E=0,g=0,b=0,A=0;c.sort(ty);for(let L=0,H=c.length;L<H;L++){let F=c[L],{color:O,intensity:X,distance:j}=F,B=null;if(F.shadow&&F.shadow.map)if(F.shadow.map.texture.format===Ls)B=F.shadow.map.texture;else B=F.shadow.map.depthTexture||F.shadow.map.texture;if(F.isAmbientLight)h+=O.r*X,u+=O.g*X,d+=O.b*X;else if(F.isSunLight){let ee=t.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Z=F.shadow,K=n.get(F);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[_]=K,i.sunShadowMap[_]=B;let Ae=Z.getViewportCount();for(let we=0;we<Ae;we++)i.sunShadowMatrix[v+we]=Z.getMatrix(we),i.sunShadowCascade[v+we]=Z._cascadeData[we];v+=Ae,_++}i.sun[p]=ee,p++}else if(F.isDirectionalLight){let ee=t.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Z=F.shadow,K=n.get(F);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=F.shadow.matrix,T++}i.directional[m]=ee,m++}else if(F.isSpotLight){let ee=t.get(F);ee.position.setFromMatrixPosition(F.matrixWorld),ee.color.copy(O).multiplyScalar(X),ee.distance=j,ee.coneCos=Math.cos(F.angle),ee.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ee.decay=F.decay,i.spot[y]=ee;let Z=F.shadow;if(F.map){if(i.spotLightMap[b]=F.map,b++,Z.updateMatrices(F),F.castShadow)A++}if(i.spotLightMatrix[y]=Z.matrix,F.castShadow){let K=n.get(F);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,i.spotShadow[y]=K,i.spotShadowMap[y]=B,g++}y++}else if(F.isRectAreaLight){let ee=t.get(F);ee.color.copy(O).multiplyScalar(X),ee.halfWidth.set(F.width*.5,0,0),ee.halfHeight.set(0,F.height*.5,0),i.rectArea[x]=ee,x++}else if(F.isPointLight){let ee=t.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),ee.distance=F.distance,ee.decay=F.decay,F.castShadow){let Z=F.shadow,K=n.get(F);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,K.shadowCameraNear=Z.camera.near,K.shadowCameraFar=Z.camera.far,i.pointShadow[f]=K,i.pointShadowMap[f]=B,i.pointShadowMatrix[f]=F.shadow.matrix,E++}i.point[f]=ee,f++}else if(F.isHemisphereLight){let ee=t.get(F);ee.skyColor.copy(F.color).multiplyScalar(X),ee.groundColor.copy(F.groundColor).multiplyScalar(X),i.hemi[M]=ee,M++}}if(x>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2;else i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;if(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==f||R.spotLength!==y||R.rectAreaLength!==x||R.hemiLength!==M||R.numSunShadows!==_||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==g||R.numSpotMaps!==b)i.sun.length=p,i.directional.length=m,i.spot.length=y,i.rectArea.length=x,i.point.length=f,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-A,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=A,R.sunLength=p,R.directionalLength=m,R.pointLength=f,R.spotLength=y,R.rectAreaLength=x,R.hemiLength=M,R.numSunShadows=_,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=g,R.numSpotMaps=b,i.version=ey++}function l(c,h){let u=0,d=0,p=0,_=0,v=0,m=0,f=h.matrixWorldInverse;for(let y=0,x=c.length;y<x;y++){let M=c[y];if(M.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),u++}else if(M.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),d++}else if(M.isSpotLight){let T=i.spot[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),_++}else if(M.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function R0(e){let t=new ny(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function iy(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new R0(e),t.set(s,[o]);else if(r>=a.length)o=new R0(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`,ay=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],oy=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],I0=new Ct,ma=new U,nu=new U;function ly(e,t,n){let i=new Ts,s=new pe,r=new pe,a=new Ht,o=new Bh,l=new zh,c={},h=n.maxTextureSize,u={[Mr]:Nn,[Nn]:Mr,[gn]:gn},d=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new $t;_.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new St(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let f=this.type;this.render=function(E,g,b){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(E.length===0)return;if(this.type===_o)qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa;let A=e.getRenderTarget(),R=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),H=e.state;if(H.setBlending(As),H.buffers.depth.getReversed()===!0)H.buffers.color.setClear(0,0,0,0);else H.buffers.color.setClear(1,1,1,1);H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=f!==this.type;if(F)g.traverse(function(O){if(O.material)if(Array.isArray(O.material))O.material.forEach((X)=>X.needsUpdate=!0);else O.material.needsUpdate=!0});for(let O=0,X=E.length;O<X;O++){let j=E[O],B=j.shadow;if(B===void 0){qe("WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ee=B.getFrameExtents();if(s.multiply(ee),r.copy(B.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,B.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,B.mapSize.y=r.y}let Z=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Z,B.map===null||F===!0){if(B.map!==null){if(B.map.depthTexture!==null)B.map.depthTexture.dispose(),B.map.depthTexture=null;B.map.dispose()}if(this.type===yr){if(j.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Kn(s.x,s.y,{format:Ls,type:xi,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),B.map.texture.name=j.name+".shadowMap",B.map.depthTexture=new ji(s.x,s.y,_i),B.map.depthTexture.name=j.name+".shadowMapDepth",B.map.depthTexture.format=Is,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Hn,B.map.depthTexture.magFilter=Hn}else{if(j.isPointLight)B.map=new tl(s.x),B.map.depthTexture=new Bo(s.x,Ki);else B.map=new Kn(s.x,s.y),B.map.depthTexture=new ji(s.x,s.y,Ki);if(B.map.depthTexture.name=j.name+".shadowMap",B.map.depthTexture.format=Is,this.type===sa)B.map.depthTexture.compareFunction=Z?yh:vh,B.map.depthTexture.minFilter=Jn,B.map.depthTexture.magFilter=Jn;else B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Hn,B.map.depthTexture.magFilter=Hn}B.camera.updateProjectionMatrix()}if(B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y))B.map.setSize(s.x,s.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();if(j.isPointLight!==!0)B.updateMatrices(j,b);let Ae=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let we=0;we<K;we++){let Q=B.getCamera(we);if(j.isPointLight){let{camera:ae,matrix:Le}=B,ze=j.distance||ae.far;if(ze!==ae.far)ae.far=ze,ae.updateProjectionMatrix();ma.setFromMatrixPosition(j.matrixWorld),ae.position.copy(ma),nu.copy(ae.position),nu.add(ay[we]),ae.up.copy(oy[we]),ae.lookAt(nu),ae.updateMatrixWorld(),Le.makeTranslation(-ma.x,-ma.y,-ma.z),I0.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),B._frustum.setFromProjectionMatrix(I0,ae.coordinateSystem,ae.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,we),e.clear();else{if(we===0)e.setRenderTarget(B.map),e.clear();let ae=B.getViewport(we);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),H.viewport(a)}i=B.getFrustum(we),M(g,b,Q,j,Ae,this.type)}if(B.isPointLightShadow!==!0&&this.type===yr)y(B,b);B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(A,R,L)};function y(E,g){let b=t.update(v);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new Kn(s.x,s.y,{format:Ls,type:xi});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(g,null,b,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(g,null,b,p,v,null)}function x(E,g,b,A){let R=null,L=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)R=L;else if(R=b.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let H=R.uuid,F=g.uuid,O=c[H];if(O===void 0)O={},c[H]=O;let X=O[F];if(X===void 0)X=R.clone(),O[F]=X,g.addEventListener("dispose",T);R=X}if(R.visible=g.visible,R.wireframe=g.wireframe,A===yr)R.side=g.shadowSide!==null?g.shadowSide:g.side;else R.side=g.shadowSide!==null?g.shadowSide:u[g.side];if(R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=e.properties.get(R);H.light=b}return R}function M(E,g,b,A,R,L){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&L===yr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let O=t.update(E),X=E.material;if(Array.isArray(X)){let j=O.groups;for(let B=0,ee=j.length;B<ee;B++){let Z=j[B],K=X[Z.materialIndex];if(K&&K.visible){let Ae=x(E,K,A,L);E.onBeforeShadow(e,E,g,b,O,Ae,Z),e.renderBufferDirect(b,null,O,Ae,E,Z),E.onAfterShadow(e,E,g,b,O,Ae,Z)}}}else if(X.visible){let j=x(E,X,A,L);E.onBeforeShadow(e,E,g,b,O,j,null),e.renderBufferDirect(b,null,O,j,E,null),E.onAfterShadow(e,E,g,b,O,j,null)}}}let F=E.children;for(let O=0,X=F.length;O<X;O++)M(F[O],g,b,A,R,L)}function T(E){E.target.removeEventListener("dispose",T);for(let b in c){let A=c[b],R=E.target.uuid;if(R in A)A[R].dispose(),delete A[R]}}}function cy(e,t){function n(){let I=!1,Y=new Ht,se=null,oe=new Ht(0,0,0,0);return{setMask:function(ve){if(se!==ve&&!I)e.colorMask(ve,ve,ve,ve),se=ve},setLocked:function(ve){I=ve},setClear:function(ve,be,Re,de,et){if(et===!0)ve*=de,be*=de,Re*=de;if(Y.set(ve,be,Re,de),oe.equals(Y)===!1)e.clearColor(ve,be,Re,de),oe.copy(Y)},reset:function(){I=!1,se=null,oe.set(-1,0,0,0)}}}function i(){let I=!1,Y=!1,se=null,oe=null,ve=null;return{setReversed:function(be){if(Y!==be){let Re=t.get("EXT_clip_control");if(be)Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT);else Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT);Y=be;let de=ve;ve=null,this.setClear(de)}},getReversed:function(){return Y},setTest:function(be){if(be)Te(e.DEPTH_TEST);else mt(e.DEPTH_TEST)},setMask:function(be){if(se!==be&&!I)e.depthMask(be),se=be},setFunc:function(be){if(Y)be=Kf[be];if(oe!==be){switch(be){case wf:e.depthFunc(e.NEVER);break;case Tf:e.depthFunc(e.ALWAYS);break;case Ef:e.depthFunc(e.LESS);break;case Tc:e.depthFunc(e.LEQUAL);break;case Af:e.depthFunc(e.EQUAL);break;case Cf:e.depthFunc(e.GEQUAL);break;case Rf:e.depthFunc(e.GREATER);break;case If:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=be}},setLocked:function(be){I=be},setClear:function(be){if(ve!==be){if(ve=be,Y)be=1-be;e.clearDepth(be)}},reset:function(){I=!1,se=null,oe=null,ve=null,Y=!1}}}function s(){let I=!1,Y=null,se=null,oe=null,ve=null,be=null,Re=null,de=null,et=null;return{setTest:function(Ue){if(!I)if(Ue)Te(e.STENCIL_TEST);else mt(e.STENCIL_TEST)},setMask:function(Ue){if(Y!==Ue&&!I)e.stencilMask(Ue),Y=Ue},setFunc:function(Ue,ye,rt){if(se!==Ue||oe!==ye||ve!==rt)e.stencilFunc(Ue,ye,rt),se=Ue,oe=ye,ve=rt},setOp:function(Ue,ye,rt){if(be!==Ue||Re!==ye||de!==rt)e.stencilOp(Ue,ye,rt),be=Ue,Re=ye,de=rt},setLocked:function(Ue){I=Ue},setClear:function(Ue){if(et!==Ue)e.clearStencil(Ue),et=Ue},reset:function(){I=!1,Y=null,se=null,oe=null,ve=null,be=null,Re=null,de=null,et=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,_=[],v=null,m=!1,f=null,y=null,x=null,M=null,T=null,E=null,g=null,b=new nt(0,0,0),A=0,R=!1,L=null,H=null,F=null,O=null,X=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ee=0,Z=e.getParameter(e.VERSION);if(Z.indexOf("WebGL")!==-1)ee=parseFloat(/^WebGL (\d)/.exec(Z)[1]),B=ee>=1;else if(Z.indexOf("OpenGL ES")!==-1)ee=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),B=ee>=2;let K=null,Ae={},we=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),ae=new Ht().fromArray(we),Le=new Ht().fromArray(Q);function ze(I,Y,se,oe){let ve=new Uint8Array(4),be=e.createTexture();e.bindTexture(I,be),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<se;Re++)if(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texImage3D(Y,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,ve);else e.texImage2D(Y+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ve);return be}let Oe={};Oe[e.TEXTURE_2D]=ze(e.TEXTURE_2D,e.TEXTURE_2D,1),Oe[e.TEXTURE_CUBE_MAP]=ze(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[e.TEXTURE_2D_ARRAY]=ze(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Oe[e.TEXTURE_3D]=ze(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(e.DEPTH_TEST),a.setFunc(Tc),ke(!1),Fe(Mc),Te(e.CULL_FACE),Ee(As);function Te(I){if(h[I]!==!0)e.enable(I),h[I]=!0}function mt(I){if(h[I]!==!1)e.disable(I),h[I]=!1}function tt(I,Y){if(I===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===Y&&d[e.READ_FRAMEBUFFER]===Y)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Y),d[e.DRAW_FRAMEBUFFER]=Y,d[e.READ_FRAMEBUFFER]=Y,!0}if(d[I]===Y)return!1;return e.bindFramebuffer(I,Y),d[I]=Y,!0}function Ve(I){if(I===e.FRAMEBUFFER)I=e.DRAW_FRAMEBUFFER;return d[I]||null}function ft(I,Y){let se=_,oe=!1;if(I){if(se=p.get(Y),se===void 0)se=[],p.set(Y,se);let ve=I.textures;if(se.length!==ve.length||se[0]!==e.COLOR_ATTACHMENT0){for(let be=0,Re=ve.length;be<Re;be++)se[be]=e.COLOR_ATTACHMENT0+be;se.length=ve.length,oe=!0}}else if(se[0]!==e.BACK)se[0]=e.BACK,oe=!0;if(oe)e.drawBuffers(se)}function ie(I){if(v!==I)return e.useProgram(I),v=I,!0;return!1}let le={[br]:e.FUNC_ADD,[rf]:e.FUNC_SUBTRACT,[af]:e.FUNC_REVERSE_SUBTRACT};le[of]=e.MIN,le[lf]=e.MAX;let ue={[cf]:e.ZERO,[hf]:e.ONE,[uf]:e.SRC_COLOR,[ff]:e.SRC_ALPHA,[vf]:e.SRC_ALPHA_SATURATE,[_f]:e.DST_COLOR,[mf]:e.DST_ALPHA,[df]:e.ONE_MINUS_SRC_COLOR,[pf]:e.ONE_MINUS_SRC_ALPHA,[xf]:e.ONE_MINUS_DST_COLOR,[gf]:e.ONE_MINUS_DST_ALPHA,[yf]:e.CONSTANT_COLOR,[Mf]:e.ONE_MINUS_CONSTANT_COLOR,[bf]:e.CONSTANT_ALPHA,[Sf]:e.ONE_MINUS_CONSTANT_ALPHA};function Ee(I,Y,se,oe,ve,be,Re,de,et,Ue){if(I===As){if(m===!0)mt(e.BLEND),m=!1;return}if(m===!1)Te(e.BLEND),m=!0;if(I!==sf){if(I!==f||Ue!==R){if(y!==br||T!==br)e.blendEquation(e.FUNC_ADD),y=br,T=br;if(Ue)switch(I){case ra:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case bc:e.blendFunc(e.ONE,e.ONE);break;case Sc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case wc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Xe("WebGLState: Invalid blending: ",I);break}else switch(I){case ra:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case bc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Sc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",I);break}x=null,M=null,E=null,g=null,b.set(0,0,0),A=0,f=I,R=Ue}return}if(ve=ve||Y,be=be||se,Re=Re||oe,Y!==y||ve!==T)e.blendEquationSeparate(le[Y],le[ve]),y=Y,T=ve;if(se!==x||oe!==M||be!==E||Re!==g)e.blendFuncSeparate(ue[se],ue[oe],ue[be],ue[Re]),x=se,M=oe,E=be,g=Re;if(de.equals(b)===!1||et!==A)e.blendColor(de.r,de.g,de.b,et),b.copy(de),A=et;f=I,R=!1}function Ce(I,Y){I.side===gn?mt(e.CULL_FACE):Te(e.CULL_FACE);let se=I.side===Nn;if(Y)se=!se;ke(se),I.blending===ra&&I.transparent===!1?Ee(As):Ee(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let oe=I.stencilWrite;if(o.setTest(oe),oe)o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass);st(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Te(e.SAMPLE_ALPHA_TO_COVERAGE):mt(e.SAMPLE_ALPHA_TO_COVERAGE)}function ke(I){if(L!==I){if(I)e.frontFace(e.CW);else e.frontFace(e.CCW);L=I}}function Fe(I){if(I!==tf){if(Te(e.CULL_FACE),I!==H)if(I===Mc)e.cullFace(e.BACK);else if(I===nf)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else mt(e.CULL_FACE);H=I}function ot(I){if(I!==F){if(B)e.lineWidth(I);F=I}}function st(I,Y,se){if(I){if(Te(e.POLYGON_OFFSET_FILL),O!==Y||X!==se){if(O=Y,X=se,a.getReversed())Y=-Y,se=-se;e.polygonOffset(Y,se)}}else mt(e.POLYGON_OFFSET_FILL)}function _t(I){if(I)Te(e.SCISSOR_TEST);else mt(e.SCISSOR_TEST)}function N(I){if(I===void 0)I=e.TEXTURE0+j-1;if(K!==I)e.activeTexture(I),K=I}function sn(I,Y,se){if(se===void 0)if(K===null)se=e.TEXTURE0+j-1;else se=K;let oe=Ae[se];if(oe===void 0)oe={type:void 0,texture:void 0},Ae[se]=oe;if(oe.type!==I||oe.texture!==Y){if(K!==se)e.activeTexture(se),K=se;e.bindTexture(I,Y||Oe[I]),oe.type=I,oe.texture=Y}}function Qe(){let I=Ae[K];if(I!==void 0&&I.type!==void 0)e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0}function jt(){try{e.compressedTexImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function me(){try{e.compressedTexImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Tt(){try{e.texSubImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function We(){try{e.texSubImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Ye(){try{e.compressedTexSubImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function rn(){try{e.compressedTexSubImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function C(){try{e.texStorage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function S(){try{e.texStorage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function z(){try{e.texImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function re(){try{e.texImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function te(I){if(u[I]!==void 0)return u[I];else return e.getParameter(I)}function he(I,Y){if(u[I]!==Y)e.pixelStorei(I,Y),u[I]=Y}function ge(I){if(ae.equals(I)===!1)e.scissor(I.x,I.y,I.z,I.w),ae.copy(I)}function q(I){if(Le.equals(I)===!1)e.viewport(I.x,I.y,I.z,I.w),Le.copy(I)}function J(I,Y){let se=c.get(Y);if(se===void 0)se=new WeakMap,c.set(Y,se);let oe=se.get(I);if(oe===void 0)oe=e.getUniformBlockIndex(Y,I.name),e.uniformBlockBinding(Y,oe,oe),se.set(I,oe)}function fe(I,Y,se){let ve=c.get(Y).get(I);if(l[ve]!==se)e.bindBufferBase(e.UNIFORM_BUFFER,ve,se),l[ve]=se}function He(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,Ae={},d={},l={},p=new WeakMap,_=[],v=null,m=!1,f=null,y=null,x=null,M=null,T=null,E=null,g=null,b=new nt(0,0,0),A=0,R=!1,L=null,H=null,F=null,O=null,X=null,ae.set(0,0,e.canvas.width,e.canvas.height),Le.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:mt,bindFramebuffer:tt,getBoundFramebuffer:Ve,drawBuffers:ft,useProgram:ie,setBlending:Ee,setMaterial:Ce,setFlipSided:ke,setCullFace:Fe,setLineWidth:ot,setPolygonOffset:st,setScissorTest:_t,activeTexture:N,bindTexture:sn,unbindTexture:Qe,compressedTexImage2D:jt,compressedTexImage3D:me,texImage2D:z,texImage3D:re,pixelStorei:he,getParameter:te,updateUBOMapping:J,uniformBlockBinding:fe,texStorage2D:C,texStorage3D:S,texSubImage2D:Tt,texSubImage3D:We,compressedTexSubImage2D:Ye,compressedTexSubImage3D:rn,scissor:ge,viewport:q,reset:He}}function hy(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u=new Set,d,p=new WeakMap,_=new Set,v=new FinalizationRegistry((C)=>_.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function f(C,S){return m?new OffscreenCanvas(C,S):ea("canvas")}function y(C,S,z){let re=1,te=rn(C);if(te.width>z||te.height>z)re=z/Math.max(te.width,te.height);if(re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let he=Math.floor(re*te.width),ge=Math.floor(re*te.height);if(d===void 0)d=f(he,ge);let q=S?f(he,ge):d;return q.width=he,q.height=ge,q.getContext("2d").drawImage(C,0,0,he,ge),qe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+ge+")."),q}else{if("data"in C)qe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+").");return C}return C}function x(C){if(C.type===_i&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function M(C){e.generateMipmap(C)}function T(C){if(C.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function E(C,S,z,re,te,he=!1){if(C!==null){if(e[C]!==void 0)return e[C];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ge;if(re){if(ge=t.get("EXT_texture_norm16"),!ge)qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let q=S;if(S===e.RED){if(z===e.FLOAT)q=e.R32F;if(z===e.HALF_FLOAT)q=e.R16F;if(z===e.UNSIGNED_BYTE)q=e.R8;if(z===e.UNSIGNED_SHORT&&ge)q=ge.R16_EXT;if(z===e.SHORT&&ge)q=ge.R16_SNORM_EXT}if(S===e.RED_INTEGER){if(z===e.UNSIGNED_BYTE)q=e.R8UI;if(z===e.UNSIGNED_SHORT)q=e.R16UI;if(z===e.UNSIGNED_INT)q=e.R32UI;if(z===e.BYTE)q=e.R8I;if(z===e.SHORT)q=e.R16I;if(z===e.INT)q=e.R32I}if(S===e.RG){if(z===e.FLOAT)q=e.RG32F;if(z===e.HALF_FLOAT)q=e.RG16F;if(z===e.UNSIGNED_BYTE)q=e.RG8;if(z===e.UNSIGNED_SHORT&&ge)q=ge.RG16_EXT;if(z===e.SHORT&&ge)q=ge.RG16_SNORM_EXT}if(S===e.RG_INTEGER){if(z===e.UNSIGNED_BYTE)q=e.RG8UI;if(z===e.UNSIGNED_SHORT)q=e.RG16UI;if(z===e.UNSIGNED_INT)q=e.RG32UI;if(z===e.BYTE)q=e.RG8I;if(z===e.SHORT)q=e.RG16I;if(z===e.INT)q=e.RG32I}if(S===e.RGB_INTEGER){if(z===e.UNSIGNED_BYTE)q=e.RGB8UI;if(z===e.UNSIGNED_SHORT)q=e.RGB16UI;if(z===e.UNSIGNED_INT)q=e.RGB32UI;if(z===e.BYTE)q=e.RGB8I;if(z===e.SHORT)q=e.RGB16I;if(z===e.INT)q=e.RGB32I}if(S===e.RGBA_INTEGER){if(z===e.UNSIGNED_BYTE)q=e.RGBA8UI;if(z===e.UNSIGNED_SHORT)q=e.RGBA16UI;if(z===e.UNSIGNED_INT)q=e.RGBA32UI;if(z===e.BYTE)q=e.RGBA8I;if(z===e.SHORT)q=e.RGBA16I;if(z===e.INT)q=e.RGBA32I}if(S===e.RGB){if(z===e.UNSIGNED_SHORT&&ge)q=ge.RGB16_EXT;if(z===e.SHORT&&ge)q=ge.RGB16_SNORM_EXT;if(z===e.UNSIGNED_INT_5_9_9_9_REV)q=e.RGB9_E5;if(z===e.UNSIGNED_INT_10F_11F_11F_REV)q=e.R11F_G11F_B10F}if(S===e.RGBA){let J=he?xh:ut.getTransfer(te);if(z===e.FLOAT)q=e.RGBA32F;if(z===e.HALF_FLOAT)q=e.RGBA16F;if(z===e.UNSIGNED_BYTE)q=J===Pt?e.SRGB8_ALPHA8:e.RGBA8;if(z===e.UNSIGNED_SHORT&&ge)q=ge.RGBA16_EXT;if(z===e.SHORT&&ge)q=ge.RGBA16_SNORM_EXT;if(z===e.UNSIGNED_SHORT_4_4_4_4)q=e.RGBA4;if(z===e.UNSIGNED_SHORT_5_5_5_1)q=e.RGB5_A1}if(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)t.get("EXT_color_buffer_float");return q}function g(C,S){let z;if(C){if(S===null||S===Ki||S===Rs)z=e.DEPTH24_STENCIL8;else if(S===_i)z=e.DEPTH32F_STENCIL8;else if(S===la)z=e.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===Ki||S===Rs)z=e.DEPTH_COMPONENT24;else if(S===_i)z=e.DEPTH_COMPONENT32F;else if(S===la)z=e.DEPTH_COMPONENT16;return z}function b(C,S){if(x(C)===!0||C.isFramebufferTexture&&C.minFilter!==Hn&&C.minFilter!==Jn)return Math.log2(Math.max(S.width,S.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return S.mipmaps.length;else return 1}function A(C){let S=new WeakRef(C);i.get(C).__ref=S,_.add(S),v.register(C,S,S)}function R(C){let S=i.get(C).__ref;if(S===void 0)return;_.delete(S),v.unregister(S)}function L(C){F(C.target)}function H(C){O(C.target)}function F(C){if(C.removeEventListener("dispose",L),R(C),j(C),C.isVideoTexture)h.delete(C);if(C.isHTMLTexture)u.delete(C)}function O(C){C.removeEventListener("dispose",H),R(C),ee(C)}function X(){for(let C of _){let S=C.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)O(S);else F(S)}_.clear(),u.clear()}function j(C){let S=i.get(C);if(S.__webglInit===void 0)return;let z=C.source,re=p.get(z);if(re){let te=re[S.__cacheKey];if(te.usedTimes--,te.usedTimes===0)B(C);if(Object.keys(re).length===0)p.delete(z)}i.remove(C)}function B(C){let S=i.get(C);e.deleteTexture(S.__webglTexture);let z=C.source,re=p.get(z);delete re[S.__cacheKey],a.memory.textures--}function ee(C){let S=i.get(C);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C)F(z);if(C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let he=0;he<S.__webglFramebuffer[te].length;he++)e.deleteFramebuffer(S.__webglFramebuffer[te][he]);else e.deleteFramebuffer(S.__webglFramebuffer[te]);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)e.deleteFramebuffer(S.__webglFramebuffer[te]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)e.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let te=0;te<S.__webglColorRenderbuffer.length;te++)if(S.__webglColorRenderbuffer[te])e.deleteRenderbuffer(S.__webglColorRenderbuffer[te])}if(S.__webglDepthRenderbuffer)e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=C.textures;for(let te=0,he=re.length;te<he;te++){let ge=i.get(re[te]);if(ge.__webglTexture)e.deleteTexture(ge.__webglTexture),a.memory.textures--;i.remove(re[te])}i.remove(C)}let Z=0;function K(){Z=0}function Ae(){return Z}function we(C){Z=C}function Q(){let C=Z;if(C>=s.maxTextures)qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures);return Z+=1,C}function ae(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Le(C,S){let z=i.get(C);if(C.isVideoTexture)We(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let re=C.image;if(re===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(z,C,S);return}}else if(C.isExternalTexture)z.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+S)}function ze(C,S){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Ee(z,C,S);return}else if(C.isExternalTexture)z.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+S)}function Oe(C,S){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Ee(z,C,S);return}n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+S)}function Te(C,S){let z=i.get(C);if(C.version>0&&z.__version!==C.version){Ce(z,C,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+S)}let mt={[xo]:e.REPEAT,[vo]:e.CLAMP_TO_EDGE,[yo]:e.MIRRORED_REPEAT},tt={[Hn]:e.NEAREST,[Mo]:e.NEAREST_MIPMAP_NEAREST,[Dc]:e.NEAREST_MIPMAP_LINEAR,[Jn]:e.LINEAR,[Nf]:e.LINEAR_MIPMAP_NEAREST,[Sr]:e.LINEAR_MIPMAP_LINEAR},Ve={[Vf]:e.NEVER,[Mh]:e.ALWAYS,[Wf]:e.LESS,[vh]:e.LEQUAL,[Xf]:e.EQUAL,[yh]:e.GEQUAL,[qf]:e.GREATER,[Zf]:e.NOTEQUAL};function ft(C,S){let{magFilter:z,minFilter:re}=S;if(S.type===_i&&S.format!==Is&&S.format!==Bi&&t.has("OES_texture_float_linear")===!1){if(z!==Hn||re!==Hn&&re!==Mo)mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");z=Hn,re=re!==Hn&&re!==Jn&&S.mipmaps.length>0?Mo:Hn}if(e.texParameteri(C,e.TEXTURE_WRAP_S,mt[S.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,mt[S.wrapT]),C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texParameteri(C,e.TEXTURE_WRAP_R,mt[S.wrapR]);if(e.texParameteri(C,e.TEXTURE_MAG_FILTER,tt[z]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,tt[re]),S.compareFunction)e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Ve[S.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Hn)return;if(S.minFilter!==Dc&&S.minFilter!==Sr)return;if(S.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let te=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ie(C,S){let z=!1;if(C.__webglInit===void 0)C.__webglInit=!0,S.addEventListener("dispose",L),A(S);let re=S.source,te=p.get(re);if(te===void 0)te={},p.set(re,te);let he=ae(S);if(he!==C.__cacheKey){if(te[he]===void 0)te[he]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,z=!0;te[he].usedTimes++;let ge=te[C.__cacheKey];if(ge!==void 0){if(te[C.__cacheKey].usedTimes--,ge.usedTimes===0)B(S)}C.__cacheKey=he,C.__webglTexture=te[he].texture}return z}function le(C,S,z){return Math.floor(Math.floor(C/z)/S)}function ue(C,S,z,re){let he=C.updateRanges;if(he.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,z,re,S.data);else{he.sort((He,I)=>He.start-I.start);let ge=0;for(let He=1;He<he.length;He++){let I=he[ge],Y=he[He],se=I.start+I.count,oe=le(Y.start,S.width,4),ve=le(I.start,S.width,4);if(Y.start<=se+1&&oe===ve&&le(Y.start+Y.count-1,S.width,4)===oe)I.count=Math.max(I.count,Y.start+Y.count-I.start);else++ge,he[ge]=Y}he.length=ge+1;let q=n.getParameter(e.UNPACK_ROW_LENGTH),J=n.getParameter(e.UNPACK_SKIP_PIXELS),fe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let He=0,I=he.length;He<I;He++){let Y=he[He],se=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),ve=se%S.width,be=Math.floor(se/S.width),Re=oe,de=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(e.UNPACK_SKIP_ROWS,be),n.texSubImage2D(e.TEXTURE_2D,0,ve,be,Re,1,z,re,S.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,J),n.pixelStorei(e.UNPACK_SKIP_ROWS,fe)}}function Ee(C,S,z){let re=e.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)re=e.TEXTURE_2D_ARRAY;if(S.isData3DTexture)re=e.TEXTURE_3D;let te=ie(C,S),he=S.source;n.bindTexture(re,C.__webglTexture,e.TEXTURE0+z);let ge=i.get(he);if(he.version!==ge.__version||te===!0){if(n.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let de=ut.getPrimaries(ut.workingColorSpace),et=S.colorSpace===Ps?null:ut.getPrimaries(S.colorSpace),Ue=S.colorSpace===Ps||de===et?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let J=y(S.image,!1,s.maxTextureSize);J=Ye(S,J);let fe=r.convert(S.format,S.colorSpace),He=r.convert(S.type),I=E(S.internalFormat,fe,He,S.normalized,S.colorSpace,S.isVideoTexture);ft(re,S);let Y,se=S.mipmaps,oe=S.isVideoTexture!==!0,ve=ge.__version===void 0||te===!0,be=he.dataReady,Re=b(S,J);if(S.isDepthTexture){if(I=g(S.format===Bi,S.type),ve)if(oe)n.texStorage2D(e.TEXTURE_2D,1,I,J.width,J.height);else n.texImage2D(e.TEXTURE_2D,0,I,J.width,J.height,0,fe,He,null)}else if(S.isDataTexture)if(se.length>0){if(oe&&ve)n.texStorage2D(e.TEXTURE_2D,Re,I,se[0].width,se[0].height);for(let de=0,et=se.length;de<et;de++)if(Y=se[de],oe){if(be)n.texSubImage2D(e.TEXTURE_2D,de,0,0,Y.width,Y.height,fe,He,Y.data)}else n.texImage2D(e.TEXTURE_2D,de,I,Y.width,Y.height,0,fe,He,Y.data);S.generateMipmaps=!1}else if(oe){if(ve)n.texStorage2D(e.TEXTURE_2D,Re,I,J.width,J.height);if(be)ue(S,J,fe,He)}else n.texImage2D(e.TEXTURE_2D,0,I,J.width,J.height,0,fe,He,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(oe&&ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Re,I,se[0].width,se[0].height,J.depth);for(let de=0,et=se.length;de<et;de++)if(Y=se[de],S.format!==Oi)if(fe!==null)if(oe){if(be)if(S.layerUpdates.size>0){let Ue=eu(Y.width,Y.height,S.format,S.type);for(let ye of S.layerUpdates){let rt=Y.data.subarray(ye*Ue/Y.data.BYTES_PER_ELEMENT,(ye+1)*Ue/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,ye,Y.width,Y.height,1,fe,rt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,Y.width,Y.height,J.depth,fe,Y.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,I,Y.width,Y.height,J.depth,0,Y.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(be)n.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,Y.width,Y.height,J.depth,fe,He,Y.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,de,I,Y.width,Y.height,J.depth,0,fe,He,Y.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(oe&&ve)n.texStorage2D(e.TEXTURE_2D,Re,I,se[0].width,se[0].height);for(let de=0,et=se.length;de<et;de++)if(Y=se[de],S.format!==Oi)if(fe!==null)if(oe){if(be)n.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,Y.width,Y.height,fe,Y.data)}else n.compressedTexImage2D(e.TEXTURE_2D,de,I,Y.width,Y.height,0,Y.data);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(be)n.texSubImage2D(e.TEXTURE_2D,de,0,0,Y.width,Y.height,fe,He,Y.data)}else n.texImage2D(e.TEXTURE_2D,de,I,Y.width,Y.height,0,fe,He,Y.data)}else if(S.isDataArrayTexture)if(oe){if(ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Re,I,J.width,J.height,J.depth);if(be)if(S.layerUpdates.size>0){let de=eu(J.width,J.height,S.format,S.type);for(let et of S.layerUpdates){let Ue=J.data.subarray(et*de/J.data.BYTES_PER_ELEMENT,(et+1)*de/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,et,J.width,J.height,1,fe,He,Ue)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,fe,He,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,fe,He,J.data);else if(S.isData3DTexture)if(oe){if(ve)n.texStorage3D(e.TEXTURE_3D,Re,I,J.width,J.height,J.depth);if(be)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,fe,He,J.data)}else n.texImage3D(e.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,fe,He,J.data);else if(S.isFramebufferTexture){if(ve)if(oe)n.texStorage2D(e.TEXTURE_2D,Re,I,J.width,J.height);else{let de=J.width,et=J.height;for(let Ue=0;Ue<Re;Ue++)n.texImage2D(e.TEXTURE_2D,Ue,I,de,et,0,fe,He,null),de>>=1,et>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let de=e.canvas;if(de.getAttribute("content")!=="drawable")de.setAttribute("content","drawable");if(!J.hasAttribute("drawable"))J.setAttribute("drawable","");if(J.parentNode!==de){de.appendChild(J),u.add(S),de.onpaint=(rt)=>{let Qt=rt.changedElements;for(let $n of u)if(Qt.includes($n.image))$n.needsUpdate=!0},de.requestPaint();return}let et;try{et=de.getElementImageDefaultSize(J)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;de.requestPaint();return}let Ue=Math.ceil(et.width),ye=Math.ceil(et.height);if(Ue===0||ye===0)return;if(ve||C.__width!==Ue||C.__height!==ye)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ue,ye,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=Ue,C.__height=ye;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,J,{width:Ue,height:ye}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(oe&&ve){let de=rn(se[0]);n.texStorage2D(e.TEXTURE_2D,Re,I,de.width,de.height)}for(let de=0,et=se.length;de<et;de++)if(Y=se[de],oe){if(be)n.texSubImage2D(e.TEXTURE_2D,de,0,0,fe,He,Y)}else n.texImage2D(e.TEXTURE_2D,de,I,fe,He,Y);S.generateMipmaps=!1}else if(oe){if(ve){let de=rn(J);n.texStorage2D(e.TEXTURE_2D,Re,I,de.width,de.height)}if(be)n.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,He,J)}else n.texImage2D(e.TEXTURE_2D,0,I,fe,He,J);if(x(S)&&S.mipmapsAutoUpdate===!0)M(re);if(ge.__version=he.version,S.onUpdate)S.onUpdate(S)}C.__version=S.version}function Ce(C,S,z){if(S.image.length!==6)return;let re=ie(C,S),te=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+z);let he=i.get(te);if(te.version!==he.__version||re===!0){n.activeTexture(e.TEXTURE0+z);let ge=ut.getPrimaries(ut.workingColorSpace),q=S.colorSpace===Ps?null:ut.getPrimaries(S.colorSpace),J=S.colorSpace===Ps||ge===q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let fe=S.isCompressedTexture||S.image[0].isCompressedTexture,He=S.image[0]&&S.image[0].isDataTexture,I=[];for(let ye=0;ye<6;ye++){if(!fe&&!He)I[ye]=y(S.image[ye],!0,s.maxCubemapSize);else I[ye]=He?S.image[ye].image:S.image[ye];I[ye]=Ye(S,I[ye])}let Y=I[0],se=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),ve=E(S.internalFormat,se,oe,S.normalized,S.colorSpace),be=S.isVideoTexture!==!0,Re=he.__version===void 0||re===!0,de=te.dataReady,et=b(S,Y);ft(e.TEXTURE_CUBE_MAP,S);let Ue;if(S.isDepthTexture){if(ve=g(S.format===Bi,S.type),Re)if(be)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ve,Y.width,Y.height);else for(let ye=0;ye<6;ye++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,Y.width,Y.height,0,se,oe,null)}else if(fe){if(be&&Re)n.texStorage2D(e.TEXTURE_CUBE_MAP,et,ve,Y.width,Y.height);for(let ye=0;ye<6;ye++){Ue=I[ye].mipmaps;for(let rt=0;rt<Ue.length;rt++){let Qt=Ue[rt];if(S.format!==Oi)if(se!==null)if(be){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,0,0,Qt.width,Qt.height,se,Qt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,ve,Qt.width,Qt.height,0,Qt.data);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,0,0,Qt.width,Qt.height,se,oe,Qt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,ve,Qt.width,Qt.height,0,se,oe,Qt.data)}}}else{if(Ue=S.mipmaps,be&&Re){if(Ue.length>0)et++;let ye=rn(I[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,et,ve,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(He){if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,I[ye].width,I[ye].height,se,oe,I[ye].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,I[ye].width,I[ye].height,0,se,oe,I[ye].data);for(let rt=0;rt<Ue.length;rt++){let $n=Ue[rt].image[ye].image;if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,0,0,$n.width,$n.height,se,oe,$n.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,ve,$n.width,$n.height,0,se,oe,$n.data)}}else{if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se,oe,I[ye])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,se,oe,I[ye]);for(let rt=0;rt<Ue.length;rt++){let Qt=Ue[rt];if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,0,0,se,oe,Qt.image[ye])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,ve,se,oe,Qt.image[ye])}}}if(x(S)&&S.mipmapsAutoUpdate===!0)M(e.TEXTURE_CUBE_MAP);if(he.__version=te.version,S.onUpdate)S.onUpdate(S)}C.__version=S.version}function ke(C,S,z,re,te,he){let ge=r.convert(z.format,z.colorSpace),q=r.convert(z.type),J=E(z.internalFormat,ge,q,z.normalized,z.colorSpace),fe=i.get(S),He=i.get(z);if(He.__renderTarget=S,!fe.__hasExternalTextures){let I=Math.max(1,S.width>>he),Y=Math.max(1,S.height>>he);if(te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY)n.texImage3D(te,he,J,I,Y,S.depth,0,ge,q,null);else n.texImage2D(te,he,J,I,Y,0,ge,q,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,C),Tt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,te,He.__webglTexture,0,me(S));else if(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,re,te,He.__webglTexture,he);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Fe(C,S,z){if(e.bindRenderbuffer(e.RENDERBUFFER,C),S.depthBuffer){let re=S.depthTexture,te=re&&re.isDepthTexture?re.type:null,he=g(S.stencilBuffer,te),ge=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Tt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(S),he,S.width,S.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,me(S),he,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,he,S.width,S.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ge,e.RENDERBUFFER,C)}else{let re=S.textures;for(let te=0;te<re.length;te++){let he=re[te],ge=r.convert(he.format,he.colorSpace),q=r.convert(he.type),J=E(he.internalFormat,ge,q,he.normalized,he.colorSpace);if(Tt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(S),J,S.width,S.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,me(S),J,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,J,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ot(C,S,z){let re=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(S.depthTexture);te.__renderTarget=S;let he=re?S.depthTexture.image[0]:S.depthTexture.image;if(!te.__webglTexture||he.width!==S.width||he.height!==S.height)he.width=S.width,he.height=S.height,S.depthTexture.needsUpdate=!0;if(re)Te(S.depthTexture,0);else Le(S.depthTexture,0);let ge=te.__webglTexture,q=me(S),J=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,fe=S.depthTexture.format===Bi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===Is)if(Tt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,J,ge,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,fe,J,ge,0);else if(S.depthTexture.format===Bi)if(Tt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,J,ge,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,fe,J,ge,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(C){let S=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(re){let te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=re}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let re=0;re<6;re++)ot(S.__webglFramebuffer[re],C,re);else if(C.texture.mipmaps.length>0)ot(S.__webglFramebuffer[0],C,0);else ot(S.__webglFramebuffer,C,0);else if(z){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=e.createRenderbuffer(),Fe(S.__webglDepthbuffer[re],C,!1);else{let te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,he)}}else{if(C.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),Fe(S.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,he)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function _t(C,S,z){let re=i.get(C);if(S!==void 0)ke(re.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(z!==void 0)st(C)}function N(C){let S=C.texture,z=i.get(C),re=i.get(S);C.addEventListener("dispose",H),A(C);let te=C.textures,he=C.isWebGLCubeRenderTarget===!0,ge=te.length>1;if(!ge){if(re.__webglTexture===void 0)re.__webglTexture=e.createTexture();re.__version=S.version,a.memory.textures++}if(he){z.__webglFramebuffer=[];for(let q=0;q<6;q++)if(S.mipmaps.length>0){z.__webglFramebuffer[q]=[];for(let J=0;J<S.mipmaps.length;J++)z.__webglFramebuffer[q][J]=e.createFramebuffer()}else z.__webglFramebuffer[q]=e.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let q=0;q<S.mipmaps.length;q++)z.__webglFramebuffer[q]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(ge)for(let q=0,J=te.length;q<J;q++){let fe=i.get(te[q]);if(fe.__webglTexture===void 0)fe.__webglTexture=e.createTexture(),a.memory.textures++}if(C.samples>0&&Tt(C)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let q=0;q<te.length;q++){let J=te[q];z.__webglColorRenderbuffer[q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[q]);let fe=r.convert(J.format,J.colorSpace),He=r.convert(J.type),I=E(J.internalFormat,fe,He,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),Y=me(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,I,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+q,e.RENDERBUFFER,z.__webglColorRenderbuffer[q])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer)z.__webglDepthRenderbuffer=e.createRenderbuffer(),Fe(z.__webglDepthRenderbuffer,C,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(he){n.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),ft(e.TEXTURE_CUBE_MAP,S);for(let q=0;q<6;q++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)ke(z.__webglFramebuffer[q][J],C,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else ke(z.__webglFramebuffer[q],C,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);if(x(S))M(e.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}else if(ge){for(let q=0,J=te.length;q<J;q++){let fe=te[q],He=i.get(fe),I=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)I=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(I,He.__webglTexture),ft(I,fe),ke(z.__webglFramebuffer,C,fe,e.COLOR_ATTACHMENT0+q,I,0),x(fe))M(I)}n.unbindTexture()}else{let q=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)q=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(q,re.__webglTexture),ft(q,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)ke(z.__webglFramebuffer[J],C,S,e.COLOR_ATTACHMENT0,q,J);else ke(z.__webglFramebuffer,C,S,e.COLOR_ATTACHMENT0,q,0);if(x(S))M(q);else if(S.mipmaps.length>0)e.texParameteri(q,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}if(C.depthBuffer)st(C)}function sn(C){let S=C.textures;for(let z=0,re=S.length;z<re;z++){let te=S[z];if(x(te)&&te.mipmapsAutoUpdate===!0){let he=T(C),ge=i.get(te).__webglTexture;n.bindTexture(he,ge),M(he),n.unbindTexture()}}}let Qe=[];function jt(C){if(C.samples>0){if(Tt(C)===!1){let{textures:S,width:z,height:re}=C,te=e.COLOR_BUFFER_BIT,he=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=i.get(C),q=S.length>1;if(q)for(let fe=0;fe<S.length;fe++)n.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<S.length;fe++){if(C.resolveDepthBuffer){if(C.depthBuffer)te|=e.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)te|=e.STENCIL_BUFFER_BIT}if(q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let He=i.get(S[fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,He,0)}if(e.blitFramebuffer(0,0,z,re,0,0,z,re,te,e.NEAREST),l===!0){if(Qe.length=0,Qe.push(e.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)Qe.push(he);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Qe)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),q)for(let fe=0;fe<S.length;fe++){n.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let He=i.get(S[fe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,He,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function me(C){return Math.min(s.maxSamples,C.samples)}function Tt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function We(C){let S=a.render.frame;if(h.get(C)!==S)h.set(C,S),C.update()}function Ye(C,S){let{colorSpace:z,format:re,type:te}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return S;if(z!==_h&&z!==Ps)if(ut.getTransfer(z)===Pt){if(re!==Oi||te!==ci)qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Xe("WebGLTextures: Unsupported texture color space:",z);return S}function rn(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)c.width=C.displayWidth,c.height=C.displayHeight;else c.width=C.width,c.height=C.height;return c}this.allocateTextureUnit=Q,this.resetTextureUnits=K,this.getTextureUnits=Ae,this.setTextureUnits=we,this.setTexture2D=Le,this.setTexture2DArray=ze,this.setTexture3D=Oe,this.setTextureCube=Te,this.rebindTextures=_t,this.setupRenderTarget=N,this.updateRenderTargetMipmap=sn,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=Tt,this.dispose=X}function uy(e,t){function n(i,s=Ps){let r,a=ut.getTransfer(s);if(i===ci)return e.UNSIGNED_BYTE;if(i===Uc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Fc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Of)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Bf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uf)return e.BYTE;if(i===Ff)return e.SHORT;if(i===la)return e.UNSIGNED_SHORT;if(i===Nc)return e.INT;if(i===Ki)return e.UNSIGNED_INT;if(i===_i)return e.FLOAT;if(i===xi)return e.HALF_FLOAT;if(i===zf)return e.ALPHA;if(i===kf)return e.RGB;if(i===Oi)return e.RGBA;if(i===Is)return e.DEPTH_COMPONENT;if(i===Bi)return e.DEPTH_STENCIL;if(i===Hf)return e.RED;if(i===Oc)return e.RED_INTEGER;if(i===Ls)return e.RG;if(i===Bc)return e.RG_INTEGER;if(i===zc)return e.RGBA_INTEGER;if(i===bo||i===So||i===wo||i===To)if(a===Pt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kc||i===Hc||i===Gc||i===Vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wc||i===Xc||i===qc||i===Zc||i===$c||i===Eo||i===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wc||i===Xc)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zc)return r.COMPRESSED_R11_EAC;if(i===$c)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Eo)return r.COMPRESSED_RG11_EAC;if(i===Yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jc||i===Kc||i===jc||i===Qc||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===th)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ih)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ah)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ch)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hh||i===uh||i===dh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hh)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fh||i===ph||i===Ao||i===mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Rs)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`;class Z0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zo(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Gi({vertexShader:dy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new ns(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $0 extends zi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",v=new Z0,m={},f=t.getContextAttributes(),y=null,x=null,M=[],T=[],E=new pe,g=null,b=null,A=new Dn;A.viewport=new Ht;let R=new Dn;R.viewport=new Ht;let L=[A,R],H=new Kh,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ae=M[Q];if(ae===void 0)ae=new ha,M[Q]=ae;return ae.getTargetRaySpace()},this.getControllerGrip=function(Q){let ae=M[Q];if(ae===void 0)ae=new ha,M[Q]=ae;return ae.getGripSpace()},this.getHand=function(Q){let ae=M[Q];if(ae===void 0)ae=new ha,M[Q]=ae;return ae.getHandSpace()};function X(Q){let ae=T.indexOf(Q.inputSource);if(ae===-1)return;let Le=M[ae];if(Le!==void 0)Le.update(Q.inputSource,Q.frame,l||r),Le.dispatchEvent({type:Q.type,data:Q.inputSource})}function j(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",B);for(let Q=0;Q<M.length;Q++){let ae=T[Q];if(ae===null)continue;T[Q]=null,M[Q].disconnect(ae)}F=null,O=null,v.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(y),d=null,u=null,h=null,i=null,x=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(E.width,E.height,!1),b!==null){let Q=b.camera;Q.fov=b.fov,Q.zoom=b.zoom,Q.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(s=Q,n.isPresenting===!0)qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(a=Q,n.isPresenting===!0)qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",j),i.addEventListener("inputsourceschange",B),f.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(E),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Le={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Le),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Kn(d.framebufferWidth,d.framebufferHeight,{format:Oi,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le=null,ze=null,Oe=null;if(f.depth)Oe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=f.stencil?Bi:Is,ze=f.stencil?Rs:Ki;let Te={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Te),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Kn(u.textureWidth,u.textureHeight,{format:Oi,type:ci,depthTexture:new ji(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),we.setContext(i),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(Q){for(let ae=0;ae<Q.removed.length;ae++){let Le=Q.removed[ae],ze=T.indexOf(Le);if(ze>=0)T[ze]=null,M[ze].disconnect(Le)}for(let ae=0;ae<Q.added.length;ae++){let Le=Q.added[ae],ze=T.indexOf(Le);if(ze===-1){for(let Te=0;Te<M.length;Te++)if(Te>=T.length){T.push(Le),ze=Te;break}else if(T[Te]===null){T[Te]=Le,ze=Te;break}if(ze===-1)break}let Oe=M[ze];if(Oe)Oe.connect(Le)}}function ee(Q,ae){if(ae===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(ae.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let{near:ae,far:Le}=Q;if(v.texture!==null){if(v.depthNear>0)ae=v.depthNear;if(v.depthFar>0)Le=v.depthFar}if(H.near=R.near=A.near=ae,H.far=R.far=A.far=Le,F!==H.near||O!==H.far)i.updateRenderState({depthNear:H.near,depthFar:H.far}),F=H.near,O=H.far;H.layers.mask=Q.layers.mask|6,A.layers.mask=H.layers.mask&-5,R.layers.mask=H.layers.mask&-3;let ze=Q.parent,Oe=H.cameras;ee(H,ze);for(let Te=0;Te<Oe.length;Te++)ee(Oe[Te],ze);if(H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),b===null&&Q.isPerspectiveCamera)b={camera:Q,fov:Q.fov,zoom:Q.zoom};Z(Q,H,ze)};function Z(Q,ae,Le){if(Le===null)Q.matrix.copy(ae.matrixWorld);else Q.matrix.copy(Le.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ae.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ae.projectionMatrix),Q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=po*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return H},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(Q){if(o=Q,u!==null)u.fixedFoveation=Q;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=Q},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)},this.getCameraTexture=function(Q){return m[Q]};let K=null;function Ae(Q,ae){if(c=ae.getViewerPose(l||r),p=ae,c!==null){let Le=c.views;if(d!==null)e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x);let ze=!1;if(Le.length!==H.cameras.length)H.cameras.length=0,ze=!0;for(let tt=0;tt<Le.length;tt++){let Ve=Le[tt],ft=null;if(d!==null)ft=d.getViewport(Ve);else{let le=h.getViewSubImage(u,Ve);if(ft=le.viewport,tt===0)e.setRenderTargetTextures(x,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(x)}let ie=L[tt];if(ie===void 0)ie=new Dn,ie.layers.enable(tt),ie.viewport=new Ht,L[tt]=ie;if(ie.matrix.fromArray(Ve.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Ve.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ft.x,ft.y,ft.width,ft.height),tt===0)H.matrix.copy(ie.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale);if(ze===!0)H.cameras.push(ie)}let Oe=i.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let tt=h.getDepthInformation(Le[0]);if(tt&&tt.isValid&&tt.texture)v.init(tt,i.renderState)}if(Oe&&Oe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let tt=0;tt<Le.length;tt++){let Ve=Le[tt].camera;if(Ve){let ft=m[Ve];if(!ft)ft=new zo,m[Ve]=ft;let ie=h.getCameraImage(Ve);ft.sourceTexture=ie}}}}for(let Le=0;Le<M.length;Le++){let ze=T[Le],Oe=M[Le];if(ze!==null&&Oe!==void 0)Oe.update(ze,ae,l||r)}if(K)K(Q,ae);if(ae.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ae});p=null}let we=new L0;we.setAnimationLoop(Ae),this.setAnimationLoop=function(Q){K=Q},this.dispose=function(){}}}var py=new Ct,Y0=new Je;Y0.set(-1,0,0,0,1,0,0,0,1);function my(e,t){function n(m,f){if(m.matrixAutoUpdate===!0)m.updateMatrix();f.value.copy(m.matrix)}function i(m,f){if(f.color.getRGB(m.fogColor.value,Fh(e)),f.isFog)m.fogNear.value=f.near,m.fogFar.value=f.far;else if(f.isFogExp2)m.fogDensity.value=f.density}function s(m,f,y,x,M){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(m,f);else if(f.isMeshLambertMaterial){if(r(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(m,f),u(m,f);else if(f.isMeshPhongMaterial){if(r(m,f),h(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(m,f),d(m,f),f.isMeshPhysicalMaterial)p(m,f,M)}else if(f.isMeshMatcapMaterial)r(m,f),_(m,f);else if(f.isMeshDepthMaterial)r(m,f);else if(f.isMeshDistanceMaterial)r(m,f),v(m,f);else if(f.isMeshNormalMaterial)r(m,f);else if(f.isLineBasicMaterial){if(a(m,f),f.isLineDashedMaterial)o(m,f)}else if(f.isPointsMaterial)l(m,f,y,x);else if(f.isSpriteMaterial)c(m,f);else if(f.isShadowMaterial)m.color.value.copy(f.color),m.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(m,f){if(m.opacity.value=f.opacity,f.color)m.diffuse.value.copy(f.color);if(f.emissive)m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.bumpMap){if(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Nn)m.bumpScale.value*=-1}if(f.normalMap){if(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Nn)m.normalScale.value.negate()}if(f.displacementMap)m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias;if(f.emissiveMap)m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform);if(f.specularMap)m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest;let y=t.get(f),{envMap:x,envMapRotation:M}=y;if(x){if(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(Y0);m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio}if(f.lightMap)m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,m.lightMapTransform);if(f.aoMap)m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform)}function a(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map)m.map.value=f.map,n(f.map,m.mapTransform)}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,x){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=x*.5,f.map)m.map.value=f.map,n(f.map,m.uvTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function c(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){if(f.gradientMap)m.gradientMap.value=f.gradientMap}function d(m,f){if(m.metalness.value=f.metalness,f.metalnessMap)m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=f.roughness,f.roughnessMap)m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform);if(f.envMap)m.envMapIntensity.value=f.envMapIntensity}function p(m,f,y){if(m.ior.value=f.ior,f.diffuseRoughness>0){if(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(f.sheen>0){if(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform);if(f.sheenRoughnessMap)m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform);if(f.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Nn)m.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)m.dispersion.value=f.dispersion;if(f.retroreflectivity>0)m.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform);if(f.iridescenceThicknessMap)m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(f.transmission>0){if(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap)m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=f.thickness,f.thicknessMap)m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap)m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform);if(f.specularIntensityMap)m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform)}function _(m,f){if(f.matcap)m.matcap.value=f.matcap}function v(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gy(e,t,n,i){let s={},r={};function a(y,x){let M=x.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,x){let M=s[y.id];if(M===void 0)_(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m);let T=x.program;i.updateUBOMapping(y,T);let E=t.render.frame;if(r[y.id]!==E)c(y),r[y.id]=E}function l(y){let x=e.createBuffer(),{__size:M,usage:T}=y;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,M,T),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function c(y){let x=s[y.id],{uniforms:M,__cache:T}=y;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let E=0,g=M.length;E<g;E++){let b=M[E];if(Array.isArray(b))for(let A=0,R=b.length;A<R;A++)h(b[A],E,A,T);else h(b,E,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(y,x,M,T){if(d(y,x,M,T)===!0){let{__offset:E,value:g}=y;if(Array.isArray(g)){let b=0;for(let A=0;A<g.length;A++){let R=g[A],L=v(R,!0);u(R,y.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,y.__data)}}function u(y,x,M){if(typeof y==="number"||typeof y==="boolean")x[M]=y;else if(y.isMatrix3)x[M]=y.elements[0],x[M+1]=y.elements[1],x[M+2]=y.elements[2],x[M+3]=0,x[M+4]=y.elements[3],x[M+5]=y.elements[4],x[M+6]=y.elements[5],x[M+7]=0,x[M+8]=y.elements[6],x[M+9]=y.elements[7],x[M+10]=y.elements[8],x[M+11]=0;else if(ArrayBuffer.isView(y))x.set(y.subarray(0,x.length-M),M);else y.toArray(x,M)}function d(y,x,M,T){let E=y.value,g=x+"_"+M;if(Array.isArray(E)){if(T[g]===void 0)T[g]=[];let b=T[g],A=!1;for(let R=0;R<E.length;R++)if(p(E[R],b,R)===!0)A=!0;return A}return p(E,T,g)}function p(y,x,M){if(x[M]===void 0){if(typeof y==="number"||typeof y==="boolean")x[M]=y;else if(ArrayBuffer.isView(y))x[M]=y.slice();else x[M]=y.clone();return!0}else{let T=x[M];if(typeof y==="number"||typeof y==="boolean"){if(T!==y)return x[M]=y,!0}else if(ArrayBuffer.isView(y))return!0;else if(T.equals(y)===!1)return T.copy(y),!0}return!1}function _(y){let x=y.uniforms,M=0,T=16;for(let g=0,b=x.length;g<b;g++){let A=Array.isArray(x[g])?x[g]:[x[g]];for(let R=0,L=A.length;R<L;R++){let H=A[R],F=Array.isArray(H.value)?H.value:[H.value],O=Array.isArray(x[g])||Array.isArray(H.value),X=M;for(let B=0,ee=F.length;B<ee;B++){let Z=F[B],K=v(Z,O),Ae=M%T,we=Ae%K.boundary,Q=Ae+we;if(M+=we,Q!==0&&T-Q<K.storage)M+=T-Q;if(B===0)X=M;M+=K.storage}let j=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new j((M-X)/Float32Array.BYTES_PER_ELEMENT),H.__offset=X}}let E=M%T;if(E>0)M+=T-E;return y.__size=M,y.__cache={},this}function v(y,x){let M={boundary:0,storage:0};if(typeof y==="number"||typeof y==="boolean")M.boundary=4,M.storage=4;else if(y.isVector2)M.boundary=8,M.storage=8;else if(y.isVector3||y.isColor)M.boundary=16,M.storage=12;else if(y.isVector4)M.boundary=16,M.storage=16;else if(y.isMatrix3)M.boundary=16,M.storage=48;else if(y.isMatrix4)M.boundary=16,M.storage=64;else if(y.isTexture)qe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(y))M.boundary=16,M.storage=y.byteLength;else qe("WebGLRenderer: Unsupported uniform value type.",y);if(x===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function m(y){let x=y.target;x.removeEventListener("dispose",m),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let y in s)e.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var _y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function xy(){if(vi===null)vi=new No(_y,16,16,Ls,xi),vi.name="DFG_LUT",vi.minFilter=Jn,vi.magFilter=Jn,vi.wrapS=vo,vi.wrapT=vo,vi.generateMipmaps=!1,vi.needsUpdate=!0;return vi}class ru{constructor(e={}){let{canvas:t=$f(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ci}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let _=d,v=new Set([zc,Bc,Oc]),m=new Set([ci,Ki,la,Rs,Uc,Fc]),f=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,T=null,E=[],g=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,L=null,H=null,F=null,O=null;this._outputColorSpace=Ds;let X=0,j=0,B=null,ee=-1,Z=null,K=new Ht,Ae=new Ht,we=null,Q=new nt(0),ae=0,{width:Le,height:ze}=t,Oe=1,Te=null,mt=null,tt=new Ht(0,0,Le,ze),Ve=new Ht(0,0,Le,ze),ft=!1,ie=new Ts,le=new Fo,ue=!1,Ee=!1,Ce=new Ct,ke=new U,Fe=new Ht,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function _t(){return B===null?Oe:1}let N=n;function sn(w,D){return t.getContext(w,D)}let Qe,jt,me,Tt,We,Ye,rn,C,S,z,re,te,he,ge,q,J,fe,He,I,Y,se,oe,ve;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${ef}`);if(t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),N===null){if(N=sn("webgl2",w),N===null)if(sn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(w){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Xe("WebGLRenderer: "+w.message),w}function be(){if(Qe=new Rx(N),Qe.init(),se=new uy(N,Qe),jt=new xx(N,Qe,e,se),me=new cy(N,Qe),jt.reversedDepthBuffer&&u)me.buffers.depth.setReversed(!0);H=N.createFramebuffer(),F=N.createFramebuffer(),O=N.createFramebuffer(),Tt=new Px(N),We=new Yv,Ye=new hy(N,Qe,me,We,jt,se,Tt),rn=new Cx(A),C=new Lg(N),oe=new gx(N,C),S=new Ix(N,C,Tt,oe),z=new Nx(N,S,C,oe,Tt),He=new Dx(N,jt,Ye),q=new vx(We),re=new $v(A,rn,Qe,jt,oe,q),te=new my(A,We),he=new Kv,ge=new iy(Qe),fe=new mx(A,rn,me,z,p,o),J=new ly(A,z,jt),ve=new gy(N,Tt,jt,me),I=new _x(N,Qe,Tt),Y=new Lx(N,Qe,Tt),Tt.programs=re.programs,A.capabilities=jt,A.extensions=Qe,A.properties=We,A.renderLists=he,A.shadowMap=J,A.state=me,A.info=Tt}if(_!==ci)b=new Fx(_,t.width,t.height,a,i,s);let Re=new $0(A,N);this.xr=Re,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Qe.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=Qe.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Oe},this.setPixelRatio=function(w){if(w===void 0||w===Oe)return;Oe=w,this.setSize(Le,ze,!1)},this.getSize=function(w){return w.set(Le,ze)},this.setSize=function(w,D,V=!0){if(Re.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Le=w,ze=D,t.width=Math.floor(w*Oe),t.height=Math.floor(D*Oe),V===!0)t.style.width=w+"px",t.style.height=D+"px";if(b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(Le*Oe,ze*Oe).floor()},this.setDrawingBufferSize=function(w,D,V){if(Le=w,ze=D,Oe=V,t.width=Math.floor(w*V),t.height=Math.floor(D*V),b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,w,D)},this.setEffects=function(w){if(_===ci){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(K)},this.getViewport=function(w){return w.copy(tt)},this.setViewport=function(w,D,V,k){if(w.isVector4)tt.set(w.x,w.y,w.z,w.w);else tt.set(w,D,V,k);me.viewport(K.copy(tt).multiplyScalar(_t()).round())},this.getScissor=function(w){return w.copy(Ve)},this.setScissor=function(w,D,V,k){if(w.isVector4)Ve.set(w.x,w.y,w.z,w.w);else Ve.set(w,D,V,k);me.scissor(Ae.copy(Ve).multiplyScalar(_t()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(w){me.setScissorTest(ft=w)},this.setOpaqueSort=function(w){Te=w},this.setTransparentSort=function(w){mt=w},this.getClearColor=function(w){return w.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,V=!0){let k=0;if(w){let G=!1;if(B!==null){let _e=B.texture.format;G=v.has(_e)}if(G){let _e=B.texture.type,Pe=m.has(_e),xe=fe.getClearColor(),Se=fe.getClearAlpha(),{r:Ge,g:Ze,b:ht}=xe;if(Pe)f[0]=Ge,f[1]=Ze,f[2]=ht,f[3]=Se,N.clearBufferuiv(N.COLOR,0,f);else y[0]=Ge,y[1]=Ze,y[2]=ht,y[3]=Se,N.clearBufferiv(N.COLOR,0,y)}else k|=N.COLOR_BUFFER_BIT}if(D)k|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(V)k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(k!==0)N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){if(t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),b!==null)b.dispose();fe.dispose(),he.dispose(),ge.dispose(),Ye.dispose(),We.dispose(),rn.dispose(),z.dispose(),S.dispose(),oe.dispose(),ve.dispose(),re.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",ld),Re.removeEventListener("sessionend",cd),gs.stop()};function de(w){w.preventDefault(),wh("WebGLRenderer: Context Lost."),R=!0}function et(){wh("WebGLRenderer: Context Restored."),R=!1;let w=Tt.autoReset,D=J.enabled,V=J.autoUpdate,k=J.needsUpdate,G=J.type;be(),Tt.autoReset=w,J.enabled=D,J.autoUpdate=V,J.needsUpdate=k,J.type=G}function Ue(w){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ye(w){let D=w.target;D.removeEventListener("dispose",ye),rt(D)}function rt(w){Qt(w),We.remove(w)}function Qt(w){let D=We.get(w).programs;if(D!==void 0){if(D.forEach(function(V){re.releaseProgram(V)}),w.isShaderMaterial||w.isNodeMaterial)re.releaseShaderCache(w)}}this.renderBufferDirect=function(w,D,V,k,G,_e){if(D===null)D=ot;let Pe=G.isMesh&&G.matrixWorld.determinantAffine()<0,xe=pm(w,D,V,k,G);me.setMaterial(k,Pe);let Se=V.index,Ge=1;if(k.wireframe===!0){if(Se=S.getWireframeAttribute(V),Se===void 0)return;Ge=2}let Ze=V.drawRange,ht=V.attributes.position,Ne=Ze.start*Ge,lt=(Ze.start+Ze.count)*Ge;if(_e!==null)Ne=Math.max(Ne,_e.start*Ge),lt=Math.min(lt,(_e.start+_e.count)*Ge);if(Se!==null)Ne=Math.max(Ne,0),lt=Math.min(lt,Se.count);else if(ht!==void 0&&ht!==null)Ne=Math.max(Ne,0),lt=Math.min(lt,ht.count);let Zt=lt-Ne;if(Zt<0||Zt===1/0)return;oe.setup(G,k,xe,V,Se);let Ot,Lt=I;if(Se!==null)Ot=C.get(Se),Lt=Y,Lt.setIndex(Ot);if(G.isMesh)if(k.wireframe===!0)me.setLineWidth(k.wireframeLinewidth*_t()),Lt.setMode(N.LINES);else Lt.setMode(N.TRIANGLES);else if(G.isLine){let xn=k.linewidth;if(xn===void 0)xn=1;if(me.setLineWidth(xn*_t()),G.isLineSegments)Lt.setMode(N.LINES);else if(G.isLineLoop)Lt.setMode(N.LINE_LOOP);else Lt.setMode(N.LINE_STRIP)}else if(G.isPoints)Lt.setMode(N.POINTS);else if(G.isSprite)Lt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(!Qe.get("WEBGL_multi_draw")){let{_multiDrawStarts:xn,_multiDrawCounts:De,_multiDrawCount:Rn}=G,xt=Se?C.get(Se).bytesPerElement:1,_s=We.get(k).currentProgram.getUniforms();for(let vn=0;vn<Rn;vn++)_s.setValue(N,"_gl_DrawID",vn),Lt.render(xn[vn]/xt,De[vn])}else Lt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)Lt.renderInstances(Ne,Zt,G.count);else if(V.isInstancedBufferGeometry){let xn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,De=Math.min(V.instanceCount,xn);Lt.renderInstances(Ne,Zt,De)}else Lt.render(Ne,Zt)};function $n(w,D,V,k){if(L!==null&&w.isNodeMaterial)L.setObject(k,w);if(ue===!0)q.setState(w,V,!1);if(w.transparent===!0&&w.side===gn&&w.forceSinglePass===!1)w.side=Nn,w.needsUpdate=!0,Vr(w,D,k),w.side=Mr,w.needsUpdate=!0,Vr(w,D,k),w.side=gn;else Vr(w,D,k)}this.compile=function(w,D,V=null){if(V===null)V=w;if(L!==null)L.renderStart(w,D,V);if(T=ge.get(V),T.init(D),g.push(T),V.traverseVisible(function(G){if(G.isLight&&G.layers.test(D.layers)){if(T.pushLight(G),G.castShadow)T.pushShadow(G)}}),w!==V)w.traverseVisible(function(G){if(G.isLight&&G.layers.test(D.layers)){if(T.pushLight(G),G.castShadow)T.pushShadow(G)}});if(T.setupLights(),L!==null)L.updateLights(T.state.lightsArray);if(Ee=this.localClippingEnabled,ue=q.init(this.clippingPlanes,Ee),ue===!0)q.setGlobalState(this.clippingPlanes,D);if(L!==null)J.render(T.state.shadowsArray,V,D);let k=new Set;if(w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _e=G.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let xe=_e[Pe];$n(xe,V,D,G),k.add(xe)}else $n(_e,V,D,G),k.add(_e)}),T=g.pop(),L!==null)L.renderEnd();return k},this.compileAsync=function(w,D,V=null){let k=this.compile(w,D,V);return new Promise((G)=>{function _e(){if(k.forEach(function(Pe){let Se=We.get(Pe).currentProgram;if(Se===void 0||Se.isReady())k.delete(Pe)}),k.size===0){G(w);return}setTimeout(_e,10)}if(Qe.get("KHR_parallel_shader_compile")!==null)_e();else setTimeout(_e,10)})};let Fl=null;function dm(w){if(Fl)Fl(w)}function ld(){gs.stop()}function cd(){gs.start()}let gs=new L0;if(gs.setAnimationLoop(dm),typeof self<"u")gs.setContext(self);this.setAnimationLoop=function(w){Fl=w,Re.setAnimationLoop(w),w===null?gs.stop():gs.start()},Re.addEventListener("sessionstart",ld),Re.addEventListener("sessionend",cd),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(L!==null)L.renderStart(w,D);let V=Re.enabled===!0&&Re.isPresenting===!0,k=b!==null&&(B===null||V)&&b.begin(A,B);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(Re.enabled===!0&&Re.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(Re.cameraAutoUpdate===!0)Re.updateCamera(D);D=Re.getCamera()}if(w.isScene===!0)w.onBeforeRender(A,w,D,B);if(T=ge.get(w,g.length),T.init(D),T.state.textureUnits=Ye.getTextureUnits(),g.push(T),Ce.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)le.setFromArrayCamera(D);else ie.setFromProjectionMatrix(Ce,Sh,D.reversedDepth);if(Ee=this.localClippingEnabled,ue=q.init(this.clippingPlanes,Ee),M=he.get(w,E.length),M.init(),E.push(M),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let Pe=A.xr.getDepthSensingMesh();if(Pe!==null)Ol(Pe,D,-1/0,A.sortObjects)}if(Ol(w,D,0,A.sortObjects),M.finish(),L!==null)L.updateLights(T.state.lightsArray);if(A.sortObjects===!0)M.sort(Te,mt);if(st=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,st)fe.addToRenderList(M,w);if(this.info.autoReset===!0)this.info.reset();if(ue===!0)q.beginShadows();let G=T.state.shadowsArray;if(J.render(G,w,D),ue===!0)q.endShadows();if((k&&b.hasRenderPass())===!1){let Pe=M.opaque,xe=M.transmissive;if(T.setupLights(),D.isArrayCamera){let Se=D.cameras;if(xe.length>0)for(let Ge=0,Ze=Se.length;Ge<Ze;Ge++){let ht=Se[Ge];ud(Pe,xe,w,ht)}if(st)fe.render(w);for(let Ge=0,Ze=Se.length;Ge<Ze;Ge++){let ht=Se[Ge];hd(M,w,ht,ht.viewport)}}else{if(xe.length>0)ud(Pe,xe,w,D);if(st)fe.render(w);hd(M,w,D)}}if(B!==null&&j===0)Ye.updateMultisampleRenderTarget(B),Ye.updateRenderTargetMipmap(B);if(k)b.end(A);if(w.isScene===!0)w.onAfterRender(A,w,D);if(oe.resetDefaultState(),ee=-1,Z=null,g.pop(),g.length>0){if(T=g[g.length-1],Ye.setTextureUnits(T.state.textureUnits),ue===!0)q.setGlobalState(A.clippingPlanes,T.state.camera)}else T=null;if(E.pop(),E.length>0)M=E[E.length-1];else M=null;if(L!==null)L.renderEnd()};function Ol(w,D,V,k){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(D)}else if(w.isLight){if(T.pushLight(w),w.castShadow)T.pushShadow(w)}else if(w.isSprite){let Pe=D.isArrayCamera?le:ie;if(!w.frustumCulled||w.intersectsFrustum(Pe)){if(k)Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);let xe=z.update(w),Se=w.material;if(Se.visible)M.push(w,xe,Se,V,Fe.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let Pe=D.isArrayCamera?le:ie;if(!w.frustumCulled||w.intersectsFrustum(Pe)){let xe=z.update(w),Se=w.material;if(k){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();Fe.copy(w.boundingSphere.center)}else{if(xe.boundingSphere===null)xe.computeBoundingSphere();Fe.copy(xe.boundingSphere.center)}Fe.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)}if(Array.isArray(Se)){let Ge=xe.groups;for(let Ze=0,ht=Ge.length;Ze<ht;Ze++){let Ne=Ge[Ze],lt=Se[Ne.materialIndex];if(lt&&lt.visible)M.push(w,xe,lt,V,Fe.z,Ne,D)}}else if(Se.visible)M.push(w,xe,Se,V,Fe.z,null,D)}}}let _e=w.children;for(let Pe=0,xe=_e.length;Pe<xe;Pe++)Ol(_e[Pe],D,V,k)}function hd(w,D,V,k){let{opaque:G,transmissive:_e,transparent:Pe}=w;if(T.setupLightsView(V),ue===!0)q.setGlobalState(A.clippingPlanes,V);if(k)me.viewport(K.copy(k));if(G.length>0)Na(G,D,V);if(_e.length>0)Na(_e,D,V);if(Pe.length>0)Na(Pe,D,V);me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function ud(w,D,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Ne=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new Kn(1,1,{generateMipmaps:!0,type:Ne?xi:ci,minFilter:Sr,samples:Math.max(4,jt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let _e=T.state.transmissionRenderTarget[k.id],Pe=k.viewport||K;_e.setSize(Pe.z*A.transmissionResolutionScale,Pe.w*A.transmissionResolutionScale);let xe=A.getRenderTarget(),Se=A.getActiveCubeFace(),Ge=A.getActiveMipmapLevel();if(A.setRenderTarget(_e),A.getClearColor(Q),ae=A.getClearAlpha(),ae<1)A.setClearColor(16777215,.5);if(A.clear(),st)fe.render(V);let Ze=A.toneMapping;A.toneMapping=gi;let ht=k.viewport;if(k.viewport!==void 0)k.viewport=void 0;if(T.setupLightsView(k),ue===!0)q.setGlobalState(A.clippingPlanes,k);if(Na(w,V,k),Ye.updateMultisampleRenderTarget(_e),Ye.updateRenderTargetMipmap(_e),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let lt=0,Zt=D.length;lt<Zt;lt++){let Ot=D[lt],{object:Lt,geometry:xn,material:De,group:Rn}=Ot;if(De.side===gn&&Lt.layers.test(k.layers)){let xt=De.side;De.side=Nn,De.needsUpdate=!0,dd(Lt,V,k,xn,De,Rn),De.side=xt,De.needsUpdate=!0,Ne=!0}}if(Ne===!0)Ye.updateMultisampleRenderTarget(_e),Ye.updateRenderTargetMipmap(_e)}if(A.setRenderTarget(xe,Se,Ge),A.setClearColor(Q,ae),ht!==void 0)k.viewport=ht;A.toneMapping=Ze}function Na(w,D,V){let k=D.isScene===!0?D.overrideMaterial:null;for(let G=0,_e=w.length;G<_e;G++){let Pe=w[G],{object:xe,geometry:Se,group:Ge}=Pe,Ze=Pe.material;if(Ze.allowOverride===!0&&k!==null)Ze=k;if(xe.layers.test(V.layers))dd(xe,D,V,Se,Ze,Ge)}}function dd(w,D,V,k,G,_e){if(L!==null&&G.isNodeMaterial)L.setObject(w,G);if(w.onBeforeRender(A,D,V,k,G,_e),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(A,D,V,k,w,_e),G.transparent===!0&&G.side===gn&&G.forceSinglePass===!1)G.side=Nn,G.needsUpdate=!0,A.renderBufferDirect(V,D,k,G,w,_e),G.side=Mr,G.needsUpdate=!0,A.renderBufferDirect(V,D,k,G,w,_e),G.side=gn;else A.renderBufferDirect(V,D,k,G,w,_e);w.onAfterRender(A,D,V,k,G,_e)}function fd(w){let D=0;for(let V of w)if(V.texture!==null)D++;return D}function Vr(w,D,V){if(D.isScene!==!0)D=ot;let k=We.get(w),G=T.state.lights,_e=T.state.shadowsArray,Pe=G.state.version,xe=re.getParameters(w,G.state,_e,D,V,T.state.lightProbeGridArray),Se=re.getProgramCacheKey(xe),Ge=k.programs;k.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let Ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(k.envMap=rn.get(w.envMap||k.environment,Ze),k.envMapRotation=k.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ge===void 0)w.addEventListener("dispose",ye),Ge=new Map,k.programs=Ge,k.programVariants=new Map;let ht=Ge.get(Se);if(ht!==void 0){if(k.currentProgram===ht&&k.lightsStateVersion===Pe)return md(w,xe),ht}else{if(xe.uniforms=re.getUniforms(w),L!==null&&w.isNodeMaterial)L.build(w,V,xe);w.onBeforeCompile(xe,A),ht=re.acquireProgram(xe,Se),Ge.set(Se,ht),k.uniforms=xe.uniforms}let Ne=k.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Ne.clippingPlanes=q.uniform;if(md(w,xe),k.needsLights=gm(w),k.lightsStateVersion=Pe,k.needsLights)Ne.ambientLightColor.value=G.state.ambient,Ne.sunLights.value=G.state.sun,Ne.sunLightShadows.value=G.state.sunShadow,Ne.directionalLights.value=G.state.directional,Ne.directionalLightShadows.value=G.state.directionalShadow,Ne.spotLights.value=G.state.spot,Ne.spotLightShadows.value=G.state.spotShadow,Ne.rectAreaLights.value=G.state.rectArea,Ne.ltc_1.value=G.state.rectAreaLTC1,Ne.ltc_2.value=G.state.rectAreaLTC2,Ne.pointLights.value=G.state.point,Ne.pointLightShadows.value=G.state.pointShadow,Ne.hemisphereLights.value=G.state.hemi,Ne.sunShadowMatrix.value=G.state.sunShadowMatrix,Ne.sunShadowCascade.value=G.state.sunShadowCascade,Ne.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ne.spotLightMatrix.value=G.state.spotLightMatrix,Ne.spotLightMap.value=G.state.spotLightMap,Ne.pointShadowMatrix.value=G.state.pointShadowMatrix;return k.numLightProbeGrids=fd(T.state.lightProbeGridArray),k.currentProgram=ht,k.uniformsList=null,ht}function fm(w,D,V,k,G){let _e=We.get(w),Pe=_e.currentProgram.id+","+k+","+G,xe=_e.programVariants.get(Pe);if(xe===void 0)xe=Vr(w,D,V),_e.programVariants.set(Pe,xe);else _e.currentProgram=xe,_e.uniformsList=null,_e.outputColorSpace=k,_e.toneMapping=G;return xe}function pd(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=_a.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function md(w,D){let V=We.get(w);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function pm(w,D,V,k,G){if(D.isScene!==!0)D=ot;Ye.resetTextureUnits();let _e=D.fog,Pe=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,xe=B===null?A.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ut.workingColorSpace,Se=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ge=rn.get(k.envMap||Pe,Se),Ze=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ht=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ne=!!V.morphAttributes.position,lt=!!V.morphAttributes.normal,Zt=!!V.morphAttributes.color,Ot=gi;if(k.toneMapped){if(B===null||B.isXRRenderTarget===!0)Ot=A.toneMapping}let Lt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xn=Lt!==void 0?Lt.length:0,De=We.get(k),Rn=T.state.lights;if(ue===!0){if(Ee===!0||w!==Z){let kt=w===Z&&k.id===ee;q.setState(k,w,kt)}}let xt=!1,_s=!1;if(k.version===De.__version){if(De.needsLights&&De.lightsStateVersion!==Rn.state.version)xt=!0;else if(G.isBatchedMesh&&De.batching===!1)xt=!0;else if(!G.isBatchedMesh&&De.batching===!0)xt=!0;else if(G.isBatchedMesh&&De.batchingColor===!0&&G._colorsTexture===null)xt=!0;else if(G.isBatchedMesh&&De.batchingColor===!1&&G._colorsTexture!==null)xt=!0;else if(G.isInstancedMesh&&De.instancing===!1)xt=!0;else if(!G.isInstancedMesh&&De.instancing===!0)xt=!0;else if(G.isSkinnedMesh&&De.skinning===!1)xt=!0;else if(!G.isSkinnedMesh&&De.skinning===!0)xt=!0;else if(G.isInstancedMesh&&De.instancingColor===!0&&G.instanceColor===null)xt=!0;else if(G.isInstancedMesh&&De.instancingColor===!1&&G.instanceColor!==null)xt=!0;else if(G.isInstancedMesh&&De.instancingMorph===!0&&G.morphTexture===null)xt=!0;else if(G.isInstancedMesh&&De.instancingMorph===!1&&G.morphTexture!==null)xt=!0;else if(De.envMap!==Ge)xt=!0;else if(k.fog===!0&&De.fog!==_e)xt=!0;else if(De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==q.numPlanes||De.numIntersection!==q.numIntersection))xt=!0;else if(De.vertexAlphas!==Ze)xt=!0;else if(De.vertexTangents!==ht)xt=!0;else if(De.morphTargets!==Ne)xt=!0;else if(De.morphNormals!==lt)xt=!0;else if(De.morphColors!==Zt)xt=!0;else if(De.morphTargetsCount!==xn)xt=!0;else if(De.numLightProbeGrids!==fd(T.state.lightProbeGridArray))xt=!0;else if(De.outputColorSpace!==xe||De.toneMapping!==Ot)_s=!0}else xt=!0,De.__version=k.version;let vn=De.currentProgram;if(xt===!0||_s===!0){if(vn=_s===!0?fm(k,D,G,xe,Ot):Vr(k,D,G),L&&k.isNodeMaterial)L.onUpdateProgram(k,vn,De)}let Ua=!1,Wi=!1,xs=!1,gt=vn.getUniforms(),un=De.uniforms;if(me.useProgram(vn.program))Ua=!0,Wi=!0,xs=!0;if(k.id!==ee)ee=k.id,Wi=!0;if(Ua||Z!==w){if(me.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();gt.setValue(N,"projectionMatrix",w.projectionMatrix),gt.setValue(N,"viewMatrix",w.matrixWorldInverse);let an=gt.map.cameraPosition;if(an!==void 0)an.setValue(N,ke.setFromMatrixPosition(w.matrixWorld));if(jt.logarithmicDepthBuffer)gt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)gt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0);if(Z!==w)Z=w,Wi=!0,xs=!0}if(De.needsLights){if(Rn.state.sunShadowMap.length>0)gt.setValue(N,"sunShadowMap",Rn.state.sunShadowMap,Ye);if(Rn.state.directionalShadowMap.length>0)gt.setValue(N,"directionalShadowMap",Rn.state.directionalShadowMap,Ye);if(Rn.state.spotShadowMap.length>0)gt.setValue(N,"spotShadowMap",Rn.state.spotShadowMap,Ye);if(Rn.state.pointShadowMap.length>0)gt.setValue(N,"pointShadowMap",Rn.state.pointShadowMap,Ye)}if(G.isSkinnedMesh){gt.setOptional(N,G,"bindMatrix"),gt.setOptional(N,G,"bindMatrixInverse");let kt=G.skeleton;if(kt){if(kt.boneTexture===null)kt.computeBoneTexture();gt.setValue(N,"boneTexture",kt.boneTexture,Ye)}}if(G.isBatchedMesh){if(gt.setOptional(N,G,"batchingTexture"),gt.setValue(N,"batchingTexture",G._matricesTexture,Ye),gt.setOptional(N,G,"batchingIdTexture"),gt.setValue(N,"batchingIdTexture",G._indirectTexture,Ye),gt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null)gt.setValue(N,"batchingColorTexture",G._colorsTexture,Ye)}let ii=V.morphAttributes;if(ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)He.update(G,V,vn);if(Wi||De.receiveShadow!==G.receiveShadow)De.receiveShadow=G.receiveShadow,gt.setValue(N,"receiveShadow",G.receiveShadow);if((k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null)un.envMapIntensity.value=D.environmentIntensity;if(un.dfgLUT!==void 0)un.dfgLUT.value=xy();if(Wi){if(gt.setValue(N,"toneMappingExposure",A.toneMappingExposure),De.needsLights)mm(un,xs);if(_e&&k.fog===!0)te.refreshFogUniforms(un,_e);if(te.refreshMaterialUniforms(un,k,Oe,ze,T.state.transmissionRenderTarget[w.id]),De.needsLights&&De.numLightProbeGrids>0){let kt=x,an=0;for(let ui of T.state.lightProbeGridArray){if(ui.texture===null)continue;kt.textures[an]=ui.texture,kt.min[an]=ui.boundingBox.min,kt.max[an]=ui.boundingBox.max,kt.resolution[an]=ui.resolution,kt.intensity[an]=ui.intensity,an++}for(let ui in kt)kt[ui].length=an;un.probesSH.value=kt.textures,un.probesMin.value=kt.min,un.probesMax.value=kt.max,un.probesResolution.value=kt.resolution,un.probesIntensity.value=kt.intensity}_a.upload(N,pd(De),un,Ye)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0)_a.upload(N,pd(De),un,Ye),k.uniformsNeedUpdate=!1;if(k.isSpriteMaterial)gt.setValue(N,"center",G.center);if(gt.setValue(N,"modelViewMatrix",G.modelViewMatrix),gt.setValue(N,"normalMatrix",G.normalMatrix),gt.setValue(N,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let kt=k.uniformsGroups;for(let an=0,ui=kt.length;an<ui;an++){let _d=kt[an];ve.update(_d,vn),ve.bind(_d,vn)}}return vn}function mm(w,D){w.ambientLightColor.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function gm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(w,D,V){let k=We.get(w);if(k.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1)k.__useRenderToTexture=!1;We.get(w.texture).__webglTexture=D,We.get(w.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let V=We.get(w);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,V=0){B=w,X=D,j=V;let k=null,G=!1,_e=!1;if(w){let xe=We.get(w);if(xe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(N.FRAMEBUFFER,xe.__webglFramebuffer),K.copy(w.viewport),Ae.copy(w.scissor),we=w.scissorTest,me.viewport(K),me.scissor(Ae),me.setScissorTest(we),ee=-1;return}else if(xe.__webglFramebuffer===void 0)Ye.setupRenderTarget(w);else if(xe.__hasExternalTextures)Ye.rebindTextures(w,We.get(w.texture).__webglTexture,We.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ze=w.depthTexture;if(xe.__boundDepthTexture!==Ze){if(Ze!==null&&We.has(Ze)&&(w.width!==Ze.image.width||w.height!==Ze.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(w)}}let Se=w.texture;if(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)_e=!0;let Ge=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(Ge[D]))k=Ge[D][V];else k=Ge[D];G=!0}else if(w.samples>0&&Ye.useMultisampledRTT(w)===!1)k=We.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(Ge))k=Ge[V];else k=Ge;K.copy(w.viewport),Ae.copy(w.scissor),we=w.scissorTest}else K.copy(tt).multiplyScalar(Oe).round(),Ae.copy(Ve).multiplyScalar(Oe).round(),we=ft;if(V!==0)k=H;if(me.bindFramebuffer(N.FRAMEBUFFER,k))me.drawBuffers(w,k);if(me.viewport(K),me.scissor(Ae),me.setScissorTest(we),G){let xe=We.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,xe.__webglTexture,V)}else if(_e){let xe=D;for(let Se=0;Se<w.textures.length;Se++){let Ge=We.get(w.textures[Se]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Se,Ge.__webglTexture,V,xe)}}else if(w!==null&&V!==0){let xe=We.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xe.__webglTexture,V)}ee=-1};function gd(w){let D=We.get(w);if(D.__readFormat!==w.format||D.__readType!==w.type)D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=jt.textureFormatReadable(w.format),D.__typeReadable=jt.textureTypeReadable(w.type);return D}if(this.readRenderTargetPixels=function(w,D,V,k,G,_e,Pe,xe=0){if(!(w&&w.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0)Se=Se[Pe];if(Array.isArray(Se))Se=Se[0];if(Se){let Ge=me.getBoundFramebuffer(N.READ_FRAMEBUFFER);me.bindFramebuffer(N.READ_FRAMEBUFFER,Se);try{let Ze=w.textures[xe],{format:ht,type:Ne}=Ze;if(w.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+xe);let lt=gd(Ze);if(lt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=w.width-k&&(V>=0&&V<=w.height-G))N.readPixels(D,V,k,G,se.convert(ht),se.convert(Ne),_e)}finally{me.bindFramebuffer(N.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,D,V,k,G,_e,Pe,xe=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0)Se=Se[Pe];if(Array.isArray(Se))Se=Se[0];if(Se)if(D>=0&&D<=w.width-k&&(V>=0&&V<=w.height-G)){let Ge=me.getBoundFramebuffer(N.READ_FRAMEBUFFER);me.bindFramebuffer(N.READ_FRAMEBUFFER,Se);let Ze=w.textures[xe],{format:ht,type:Ne}=Ze;if(w.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+xe);let lt=gd(Ze);if(lt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Zt),N.bufferData(N.PIXEL_PACK_BUFFER,_e.byteLength,N.STREAM_READ),N.readPixels(D,V,k,G,se.convert(ht),se.convert(Ne),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(N.READ_FRAMEBUFFER,Ge);let Ot=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Jf(N,Ot,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Zt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_e),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Zt),N.deleteSync(Ot),_e}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,V=0){let k=Math.pow(2,-V),G=Math.floor(w.image.width*k),_e=Math.floor(w.image.height*k),Pe=D!==null?D.x:0,xe=D!==null?D.y:0;Ye.setTexture2D(w,0),me.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,Pe,xe,G,_e),me.unbindTexture()},this.copyTextureToTexture=function(w,D,V=null,k=null,G=0,_e=0){let Pe,xe,Se,Ge,Ze,ht,Ne,lt,Zt,Ot=w.isCompressedTexture?w.mipmaps[_e]:w.image;if(V!==null)Pe=V.max.x-V.min.x,xe=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,Ge=V.min.x,Ze=V.min.y,ht=V.isBox3?V.min.z:0;else{let gt=Math.pow(2,-G);if(Pe=Math.floor(w.width*gt),xe=Math.floor(w.height*gt),w.isDataArrayTexture)Se=Ot.depth;else if(w.isData3DTexture)Se=Math.floor(Ot.depth*gt);else Se=1;Ge=0,Ze=0,ht=0}if(k!==null)Ne=k.x,lt=k.y,Zt=k.z;else Ne=0,lt=0,Zt=0;let Lt=se.convert(D.format),xn=se.convert(D.type),De;if(D.isData3DTexture)Ye.setTexture3D(D,0),De=N.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)Ye.setTexture2DArray(D,0),De=N.TEXTURE_2D_ARRAY;else Ye.setTexture2D(D,0),De=N.TEXTURE_2D;me.activeTexture(N.TEXTURE0),me.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),me.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),me.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let Rn=me.getParameter(N.UNPACK_ROW_LENGTH),xt=me.getParameter(N.UNPACK_IMAGE_HEIGHT),_s=me.getParameter(N.UNPACK_SKIP_PIXELS),vn=me.getParameter(N.UNPACK_SKIP_ROWS),Ua=me.getParameter(N.UNPACK_SKIP_IMAGES);me.pixelStorei(N.UNPACK_ROW_LENGTH,Ot.width),me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ot.height),me.pixelStorei(N.UNPACK_SKIP_PIXELS,Ge),me.pixelStorei(N.UNPACK_SKIP_ROWS,Ze),me.pixelStorei(N.UNPACK_SKIP_IMAGES,ht);let Wi=w.isDataArrayTexture||w.isData3DTexture,xs=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let gt=We.get(w),un=We.get(D),ii=We.get(gt.__renderTarget),kt=We.get(un.__renderTarget);me.bindFramebuffer(N.READ_FRAMEBUFFER,ii.__webglFramebuffer),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let an=0;an<Se;an++){if(Wi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,We.get(w).__webglTexture,G,ht+an),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,We.get(D).__webglTexture,_e,Zt+an);N.blitFramebuffer(Ge,Ze,Ge+Pe,Ze+xe,Ne,lt,Ne+Pe,lt+xe,N.DEPTH_BUFFER_BIT,N.NEAREST)}me.bindFramebuffer(N.READ_FRAMEBUFFER,null),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||We.has(w)){let gt=We.get(w),un=We.get(D);me.bindFramebuffer(N.READ_FRAMEBUFFER,F),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let ii=0;ii<Se;ii++){if(Wi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.__webglTexture,G,ht+ii);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,G);if(xs)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,un.__webglTexture,_e,Zt+ii);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,un.__webglTexture,_e);if(G!==0)N.blitFramebuffer(Ge,Ze,Ge+Pe,Ze+xe,Ne,lt,Ne+Pe,lt+xe,N.COLOR_BUFFER_BIT,N.NEAREST);else if(xs)N.copyTexSubImage3D(De,_e,Ne,lt,Zt+ii,Ge,Ze,Pe,xe);else N.copyTexSubImage2D(De,_e,Ne,lt,Ge,Ze,Pe,xe)}me.bindFramebuffer(N.READ_FRAMEBUFFER,null),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(xs)if(w.isDataTexture||w.isData3DTexture)N.texSubImage3D(De,_e,Ne,lt,Zt,Pe,xe,Se,Lt,xn,Ot.data);else if(D.isCompressedArrayTexture)N.compressedTexSubImage3D(De,_e,Ne,lt,Zt,Ot.width,Ot.height,Se,Lt,Ot.data);else N.texSubImage3D(De,_e,Ne,lt,Zt,Pe,xe,Se,Lt,xn,Ot);else if(w.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,_e,Ne,lt,Pe,xe,Lt,xn,Ot.data);else if(w.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,_e,Ne,lt,Ot.width,Ot.height,Lt,Ot.data);else N.texSubImage2D(N.TEXTURE_2D,_e,Ne,lt,Pe,xe,Lt,xn,Ot);if(me.pixelStorei(N.UNPACK_ROW_LENGTH,Rn),me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt),me.pixelStorei(N.UNPACK_SKIP_PIXELS,_s),me.pixelStorei(N.UNPACK_SKIP_ROWS,vn),me.pixelStorei(N.UNPACK_SKIP_IMAGES,Ua),_e===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)N.generateMipmap(De);me.unbindTexture()},this.initRenderTarget=function(w){if(We.get(w).__webglFramebuffer===void 0)Ye.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)Ye.setTextureCube(w,0);else if(w.isData3DTexture)Ye.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)Ye.setTexture2DArray(w,0);else Ye.setTexture2D(w,0);me.unbindTexture()},this.resetState=function(){X=0,j=0,B=null,me.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}var vy={ballon:{shape:"rund",thick:1,most:0,bevel:24,fps:0,border:0,skin:"ballon"},spielzeug:{shape:"rund",thick:1,most:0,bevel:30,fps:0,border:0,skin:"spielzeug"},knete:{shape:"rund",thick:.95,most:0,bevel:46,fps:0,border:0,skin:"knete"},holz:{shape:20,thick:.5,most:58,bevel:20,fps:0,border:0,edge:"#d9a566",skin:"holz"},papier:{shape:4,thick:1,most:7,bevel:3,fps:0,border:15,edge:"#fffdf7",skin:"papier"}},Yt=vy.ballon;var yy=`
float ffHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ffNoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(ffHash(i), ffHash(i + vec3(1,0,0)), f.x), mix(ffHash(i + vec3(0,1,0)), ffHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(ffHash(i + vec3(0,0,1)), ffHash(i + vec3(1,0,1)), f.x), mix(ffHash(i + vec3(0,1,1)), ffHash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`,My={knete:"float ffBump(vec3 p) { vec3 q = p + 14.0 * vec3(ffNoise(p * 0.02), ffNoise(p * 0.02 + 7.0), 0.0); return 5.0 * ffNoise(p * 0.028) + 2.2 * ffNoise(p * 0.075 + 3.0) + 0.35 * sin(length(q.xy - floor(q.xy / 150.0 + 0.5) * 150.0) * 0.62) * smoothstep(0.45, 0.7, ffNoise(p * 0.018 + 11.0)); }",holz:"float ffBump(vec3 p) { return 0.8 * ffNoise(vec3(p.x * 0.012, p.y * 0.22, p.z * 0.05)); }",papier:"float ffBump(vec3 p) { return 0.55 * ffNoise(p * 0.16) + 0.3 * ffNoise(p * 0.42); }"},by={holz:"{ float g = ffNoise(vec3(vObj.x * 0.006, vObj.y * 0.085, vObj.z * 0.03) + 4.0), r = 0.5 + 0.5 * sin(vObj.y * 0.16 + 9.0 * g + 2.0 * ffNoise(vObj * 0.01)); diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.80, 0.68, 0.54), vec3(1.04, 1.0, 0.94), smoothstep(0.1, 0.75, r)), 0.62 * vK); }",knete:"diffuseColor.rgb *= mix(1.0, 0.93 + 0.12 * ffNoise(vObj * 0.03), vK);"},Sy={ballon:`{ vec3 v = normalize(vViewPosition), r = reflect(-v, normal); float fres = pow(1.0 - max(0.0, dot(normal, v)), 2.5);
    outgoingLight += vK * (vec3(1.0, 0.98, 0.94) * smoothstep(0.35, 1.0, dot(r, normalize(vec3(-0.35, 0.75, 0.55)))) * 0.17 + vec3(0.75, 0.87, 1.0) * fres * smoothstep(-0.4, 0.6, normal.y) * 0.2); outgoingLight *= 1.0 + vK * 0.05; }`,spielzeug:`{ vec3 v = normalize(vViewPosition), r = reflect(-v, normal); float fres = pow(1.0 - max(0.0, dot(normal, v)), 3.0);
    float box = smoothstep(0.52, 0.60, r.y) * smoothstep(0.62, 0.50, abs(r.x + 0.18)) * smoothstep(-0.2, 0.05, r.z);
    float sky = smoothstep(-0.15, 0.9, r.y);
    outgoingLight += vK * (vec3(1.0) * box * 0.34 + vec3(0.72, 0.86, 1.0) * sky * (0.05 + 0.34 * fres)); outgoingLight *= 1.0 + vK * 0.05; }`,knete:"{ vec3 v = normalize(vViewPosition); float wrapped = 0.5 + 0.5 * dot(normal, normalize(vec3(-0.45, 0.8, 0.6))); outgoingLight = mix(outgoingLight, diffuseColor.rgb * (0.42 + 0.72 * wrapped) + 0.05 * pow(1.0 - max(0.0, dot(normal, v)), 2.0), 0.75 * vK); }",holz:"",papier:""};function sl(e,t){let n=Yt,i=e.onBeforeCompile,s={ballon:[3158064,48],spielzeug:[6316128,90],knete:[657930,12],holz:[1447446,22],papier:[0,1]}[n.skin];e.specular.setHex(s[0]),e.shininess=s[1],e.onBeforeCompile=(a,o)=>{i.call(e,a,o),a.uniforms.ffK=t,a.vertexShader=`uniform float ffK;
varying vec3 vObj;
varying float vK;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position; vK = ffK;`);let l=My[n.skin];a.fragmentShader=`varying vec3 vObj;
varying float vK;
`+yy+(l??"")+`
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(by[n.skin]??"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(l?"{ vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx); float h = ffBump(vObj), det = dot(dx, r1), hx = dFdx(h), hy = dFdy(h); normal = normalize(abs(det) * normal - vK * sign(det) * (hx * r1 + hy * r2)); }":"")).replace("#include <opaque_fragment>",Sy[n.skin]+`
#include <opaque_fragment>`)};let r=n.skin+i.toString();e.customProgramCacheKey=()=>r}var wt={},J0=()=>{for(let e of Object.keys(wt))delete wt[e]};var{sin:W,cos:yt,abs:Wn,min:Ut,max:dt,floor:ss,atan2:as,PI:ei}=Math,dn=2*ei,Rr=(e)=>dt(0,Ut(1,e)),Fn=(e)=>{let t=Rr(e);return t*t*(3-2*t)},$e=(e,t,n)=>e+(t-e)*n,wn=(e)=>as(W(e),yt(e)),Ie=(e,t,n)=>Fn((e-t)/(n-t)),In=(e)=>{let t=Rr(e);return 4*t*(1-t)},Ke=(e,t=0)=>{let n=W(e*127.1+t*311.7+1.7)*43758.5453;return n-ss(n)},Nt=(e,t,n,i,s,r=0)=>e.position.set($e(t.x,i,n),$e(t.y,s,n),r*n),tn=(e,t,n)=>e.scale.setScalar($e(1,n,t)),Gt=(e,t={})=>new Dt({color:e,specular:4473924,shininess:60,side:gn,transparent:t.opacity!==void 0,opacity:t.opacity??1,depthWrite:t.opacity===void 0,emissive:t.glow??0}),Jt=(e,t,n,i=0,s=0,r=0)=>{let a=new St(t,n);return a.position.set(i,s,r),a.frustumCulled=!1,e.add(a),a},wy=(e,t)=>{let n=new es;for(let i=0;i<t;i++){let s=ei/2+i*dn/t;n[i?"lineTo":"moveTo"](yt(s)*e(i),W(s)*e(i))}return n},tp={depth:.35,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:2,curveSegments:10},cu=()=>new ts(wy((e)=>e%2?.5:1,10),tp).translate(0,0,-.17);function Ty(){let e=new es;return e.moveTo(0,-1),e.bezierCurveTo(-1.7,.1,-1,1.2,0,.4),e.bezierCurveTo(1,1.2,1.7,.1,0,-1),new ts(e,tp).translate(0,0,-.17)}var ol=[15020589,16747039,16765471,2332234,3112416,5980100,16083888];class Ln{n;mesh;at=new bn;constructor(e,t,n,i,s){this.n=i;this.mesh=new Uo(t,n,i),this.mesh.frustumCulled=!1;for(let r=0;r<i;r++)if(this.set(r,0,0,0,0),s)this.mesh.setColorAt(r,new nt(s[r%s.length]));e.add(this.mesh)}set(e,t,n,i,s,r=0,a=0,o=0,l=s){this.at.position.set(t,n,i),this.at.rotation.set(r,a,o),this.at.scale.set(dt(s,1e-4),dt(l,1e-4),dt(s,1e-4)),this.at.updateMatrix(),this.mesh.setMatrixAt(e,this.at.matrix),this.mesh.instanceMatrix.needsUpdate=!0}}var Xn=(e=14)=>new zs(1,e,dt(8,e-4)),Ey=(e,t)=>new Ln(e,Xn(18),new Dt({color:12577023,specular:16777215,shininess:120,transparent:!0,opacity:.45,depthWrite:!1}),t),Ws=(e,t,n=15659508)=>new Ln(e,Xn(10),new Dt({color:n,specular:0,transparent:!0,opacity:.85}),t),au=(e,t)=>new Ln(e,new Gn(1,.55,.08),new Dt({specular:2236962}),t,ol),Cr=(e,t,n=[16765471,16773536,16757504])=>new Ln(e,cu(),new Dt({emissive:5587985,shininess:80}),t,n),ou=(e,t,n,i,s,r,a=1)=>{for(let o=0;o<e.n;o++){let l=Ke(o,4)*3,c=t-l,h=260+160*Ke(o),u=s-r,d=s-dt(0,c)*h%u;e.set(o,(Ke(o,1)-.5)*i*2+40*W(c*2+o),d,(Ke(o,2)-.4)*500,c>0?n*20*a:0,c*3+o,c*2,o)}},Xs=(e,t,n,i,s,r,a,o,l=0,c=e.n)=>{for(let h=l;h<l+c;h++){let u=Ke(h)*dn,d=Ke(h,1),p=a*(.45+.55*Ke(h,2)),_=t>0&&t<1.5?1-t/1.5:0;e.set(h,i+yt(u)*p*t,s+(.3+d)*p*t-420*t*t,r+W(u)*p*t*.7,n*o*_,t*4+h,t*5,h)}};function rl(e,t,n){let i=e.figures[t],s=new Map,r=(a)=>{let o=a.userData.rough;if(!o)return a;let l=s.get(a);if(!l){l=new $t;for(let[c,h]of Object.entries(a.attributes))l.setAttribute(c,h);l.setIndex(o),s.set(a,l)}return l};return Array.from({length:n},()=>{let a=i.clone(!0),o=[],l=new Bt,c=(h,u)=>h.children.forEach((d,p)=>{o.push([d,u.children[p]]),c(d,u.children[p])});return c(i,a),a.traverse((h)=>{if(h.frustumCulled=!1,h instanceof St)h.geometry=r(h.geometry)}),a.position.set(0,0,0),a.rotation.set(0,0,0),a.scale.setScalar(1),l.add(a),e.place.add(l),{group:l,pose(){for(let[h,u]of o)u.position.copy(h.position),u.quaternion.copy(h.quaternion),u.scale.copy(h.scale)}}})}var is=.5,Mi=(e,t,n,i,s,r,a=0,o=0,l=0,c=is)=>{e.rotation.order="YZX",e.position.set($e(t.x,i,n),$e(t.y,s+4,n),r*n),e.rotation.set(l*n,wn(a)*n,wn(o)*n),tn(e,n,c)},Un={from:-520,to:-160,h:200},rs=640,Ay=(e)=>(t,n)=>{let s=e*(t<1.2?t*t/2.4:t-.6),r=ss((n+1250+s)/2500),a=(n+1250+s)%2500-1250,{from:o,to:l,h:c}=Un;if(!r)return{x:a,way:s,height:0,pitch:0,air:0,down:-1,turns:r};let h=(a-l)/(rs-l),u=h>0&&h<1,d=a<o||a>rs?0:a<l?c*(a-o)/(l-o):c*(1-h)+330*In(h),p=a<o||a>rs?0:a<l?as(c,l-o):$e(.5,-.3,Fn(h));return{x:a,way:s,height:d,pitch:p,air:u?h:0,down:a>rs&&a<rs+500?(a-rs)/e:-1,turns:r}},K0=(e)=>{let t=new Bt,n=new es;n.moveTo(Un.from,0),n.lineTo(Un.to,Un.h),n.lineTo(Un.to,0),Jt(t,new ts(n,{depth:330,bevelEnabled:!1}),Gt(16747039),0,0,-165);let s=as(Un.h,Un.to-Un.from),r=Math.hypot(Un.h,Un.to-Un.from);for(let a=0;a<4;a++){let o=(a+.5)/4,l=Jt(t,new Gn(r/9,4,323.4),Gt(16777215),$e(Un.from,Un.to,o),Un.h*o+3,0);l.rotation.z=s}return e.add(t),t},Cy=(e,t,n,i,s)=>{let r=Jt(e,Xn(24),Gt(t,{glow:new nt(t).multiplyScalar(.12).getHex()}),n,i);return r.scale.set(s,s*1.18,s),r},np={fisch:[{name:"Runde"},{name:"Kuss mit Blasen",moves:{0:(e,t,n,i)=>{let s=t%5.2,r=Ie(s,.2,1.7)*(1-Ie(s,4,5.2)),a=Ie(s,1.9,2.3)*(1-Ie(s,3,3.5));Nt(e,i,n,i.x*(1-r),i.y+25*W(t*2),380*r),e.rotation.set(0,n*(1.12*r+.12*W(t*3)),n*.06*W(t*2.4));let o=$e(.8,.72,r);e.scale.set($e(1,o,n),$e(1,o*(1+.12*a),n),$e(1,o*(1+.2*a),n))}},props:(e)=>{let t=Ey(e.place,46);return(n,i)=>{for(let s=0;s<t.n;s++){let r=n%5.2-1.9-Ke(s,3)*1.1,a=Ke(s)*dn,o=(30+210*Ke(s,1))*r,l=r>0?Ut(1,r*5)*(1-Ie(r,1.7,2.1)):0;t.set(s,yt(a)*o+20*W(n*4+s),-20+W(a)*o*.7+110*r*r,620+260*r,i*l*(12+42*Ke(s,2)))}}}},{name:"Delfinsprung",moves:{0:(e,t,n,i)=>{let r=ss(t/2.7),a=r%2?1:-1,o=t%2.7/2.7,l=Ut(1,t/.6),c=a*$e(-620,620,o),h=-760+1150*In(o),u=as(4600*(1-2*o),1240);if(Nt(e,i,n*l,c,h,0),e.rotation.set(0,n*l*(a<0?0:ei),n*l*wn((a<0?-u:u)+(r%3===2?dn*Fn((o-.25)/.5):0))),a>0)e.rotation.z=n*l*wn(u);tn(e,n,.62)}},props:(e)=>{let t=[0,1].map((i)=>{let s=new es;s.moveTo(-1100,-500);for(let r=-1100;r<=1100;r+=25)s.lineTo(r,26*W(r/70+i*1.6));return s.lineTo(1100,-500),Jt(e.place,new ts(s,{depth:20,bevelEnabled:!1}),Gt([3121120,5882866][i],{opacity:.72}),0,-400,i?160:-160)}),n=new Ln(e.place,Xn(8),Gt(10477823),60);return(i,s)=>{t.forEach((c,h)=>{c.position.x=(h?1:-1)*220*W(i*.7)*s,c.position.y=-900+500*s+10*W(i*2+h)});let r=2.7,a=ss(i/r),o=a%2?1:-1,l=i%r;Xs(n,l-.28,s,o*-480,-400,60,620,20,0,30),Xs(n,l-2.35,s,o*480,-400,60,620,20,30,30)}}},{name:"Schwarm",moves:{0:(e,t,n,i)=>{let s=t*.85,r=Ut(1,t);Nt(e,i,n*r,-430*W(s),40+120*W(s*2),-330*(1-yt(s))),e.rotation.y=n*r*-as(330*W(s),430*yt(s)),tn(e,n,.68)}},props:(e)=>{let t=rl(e,0,7);return(n,i)=>t.forEach((s,r)=>{let a=(n-.95-r*.22)*.85,o=Ie(n,.6+r*.15,1.6+r*.15),l=(r%3-1)*170;s.pose(),s.group.position.set(-430*W(a)+40*W(r*2.1),40+120*W(a*2)+l+20*W(n*3+r),-330*(1-yt(a))-60+60*(r%2)),s.group.rotation.y=-as(330*W(a),430*yt(a)),s.group.scale.setScalar(dt(1e-4,i*o*(.2+.05*(r%3))))})}}],schmetterling:[{name:"Rundflug"},{name:"Blumenwiese",moves:{0:(e,t,n,i)=>{let r=ss(t/2.6),a=t%2.6/2.6,o=Fn(a/.55),l=(d)=>[-480,40,520,-200][(d+4)%4],c=(d)=>[20,120,-10,60][(d+4)%4],h=Ie(a,.55,.65)*(1-Ie(a,.9,1)),u=$e(r?l(r-1):i.x,l(r),o);Nt(e,i,n*Ut(1,t),u,$e(r?c(r-1):i.y,c(r),o)+180*In(a/.55)+14*W(t*7)*(1-h),120),e.rotation.set(-n*.35,n*.5*W(t*1.3),-n*.35*In(a/.55)*Math.sign(l(r)-l(r-1))),tn(e,n,.42),wt.wings=$e(.5+.75*W(t*13),1.15+.12*W(t*3),h)}},props:(e)=>{let t=[-480,40,520,-200].map((n,i)=>{let s=new Bt,r=[430,530,400,470][i],a=new Bt;Jt(s,new Vn(11,15,r,8),Gt(3843669),0,r/2);for(let o of[-1,1]){let l=Jt(s,Xn(12),Gt(5747007),o*52,r*.35);l.scale.set(58,20,14),l.rotation.z=o*.5}for(let o=0;o<8;o++){let l=o*dn/8,c=Jt(a,Xn(14),Gt([16083888,16765471,15020589,5980100][i]),yt(l)*66,W(l)*66);c.scale.set(46,28,16),c.rotation.z=l}return Jt(a,Xn(16),Gt([16765471,16747039,16765471,16765471][i]),0,0,14).scale.setScalar(38),a.position.y=r,s.add(a),s.position.set(n,-600,0),e.place.add(s),{g:s,head:a}});return(n,i)=>t.forEach(({g:s,head:r},a)=>{let o=Ie(n,a*.15,.9+a*.15);s.scale.setScalar(dt(1e-4,i*o)),s.rotation.z=.05*W(n*1.7+a*2),r.rotation.z=.15*W(n*1.2+a)})}},{name:"Glitzerspirale",moves:{0:(e,t,n,i)=>{let[s,r]=j0(t);Nt(e,i,n*Ut(1,t),s,r,60),e.rotation.set(-n*.3,n*.6*W(t*2.1),n*wn(-.5*W(t*2.1+.7))),tn(e,n,.5),wt.wings=.45+.7*W(t*12)}},props:(e)=>{let t=Cr(e.place,90,[16765471,16083888,5882866,16777215,10212140]);return(n,i)=>{for(let s=0;s<t.n;s++){let a=(n*1+s/t.n*2.6)%2.6,o=n-a,[l,c]=j0(o);t.set(s,l+(Ke(s)-.5)*90,c+(Ke(s,1)-.5)*90-60*a*a,0,o>.9?i*44*(1-a/2.6)*(.6+.4*W(n*12+s)):0,0,n*3+s,n+s)}}}},{name:"Viele Schmetterlinge",moves:{0:(e,t,n,i)=>{Nt(e,i,n,40*W(t),30*W(t*1.7)+15*W(t*8),-120),e.rotation.set(-n*.35,n*.4*W(t*.9),0),tn(e,n,.62),wt.wings=.5+.7*W(t*9)}},props:(e)=>{let t=rl(e,0,9);return(n,i)=>t.forEach((s,r)=>{let a=n*(.7+.05*r)*(r%2?1:-1)+r*dn/9,o=Ie(n,.5+r*.12,1.8+r*.12);s.pose(),s.group.position.set(yt(a)*590*o,W(a)*390*o+24*W(n*6+r),60+130*W(a+r)),s.group.rotation.set(-.3,.5*W(n+r),.5*yt(a)),s.group.scale.setScalar(dt(1e-4,i*o*(.15+.05*(r%3))))})}}],katze:[{name:"Hüpfen"},{name:"Kopfball",moves:{0:(e,t,n,i)=>{let r=t%1.15/1.15,a=dt(0,1-Wn(r<.5?r:r-1)*9),o=Ut(1,t);Nt(e,i,n,0,i.y-60,-60),e.rotation.y=n*.18*W(t*1.4),e.scale.set($e(1,.72*(1+.05*a),n),$e(1,.72*(1-.08*a*o),n),$e(1,.72,n)),wt.nod=.09*W(t*ei/1.15),wt.look=.22*W(t*1.4)},1:(e,t,n,i)=>{let r=t%1.15/1.15,a=Fn(t/1.1),o=70*W(t*ei/1.15);Nt(e,i,n*a,o,215+330*In(r),40),e.rotation.z=n*wn(-t*3),tn(e,n,.8)}},props:(e)=>{let t=Cr(e.place,24);return(n,i)=>Xs(t,n<1.15?-1:n%1.15,i,0,190,80,420,20)}},{name:"Ballfangen",moves:{0:(e,t,n,i)=>{let r=ss(t/2.8),a=t%2.8,o=r%2?1:-1,l=Rr((a-1.2)/.8),c=$e(r?-o*430:0,o*430,Fn(l)),h=Ie(a,.6,1.1)*(1-Ie(a,1.15,1.3)),u=h*.07*W(a*26),d=dt(0,1-Wn(a-2.05)*6);Nt(e,i,n,c,i.y-40+330*In(l),-60),e.rotation.set(0,n*o*(.75+.1*W(t*2)),n*(u-o*.3*(l-.5)*In(l)*2)),e.scale.set($e(1,.62*(1+.08*(h+d)),n),$e(1,.62*(1-.16*h-.12*d+.08*In(l)),n),$e(1,.62,n)),wt.nod=.05*W(t*5),wt.look=o*.15},1:(e,t,n,i)=>{let r=ss(t/2.8),a=t%2.8,o=r%2?1:-1,l=Fn(a/1.6),c=r?-o*640:i.x,h=$e(c,o*640,l);Nt(e,i,n,h,-330+60*Wn(W(a*5))*(1-l),190),e.rotation.z=n*wn(-(h-i.x)/100),tn(e,n,.8)}}},{name:"Schnurren",moves:{0:(e,t,n,i)=>{let s=Ie(t,0,1.6);Nt(e,i,n,0,i.y-180*s+6*W(t*30)*s,330*s),e.rotation.set(0,n*.25*W(t*.9),n*.07*W(t*1.3)),e.scale.set($e(1,.8+.012*W(t*6),n),$e(1,.8-.012*W(t*6),n),$e(1,.8,n)),wt.nod=.22*W(t*1.3),wt.look=.3*W(t*.65)},1:(e,t,n,i)=>{Nt(e,i,n,-640+40*W(t),i.y-30,0),e.rotation.z=-n*.4*W(t)}},props:(e)=>{let t=new Ln(e.place,Ty(),Gt(16777215,{glow:2228232}),22,[15020589,16083888,16740241]);return(n,i)=>{for(let s=0;s<t.n;s++){let a=n-1-s/t.n*3.4,o=a>0?a%3.4/3.4:0;t.set(s,(Ke(s)-.5)*1250+40*W(a*2+s),-420+1050*o,120*Ke(s,3),a>0?i*(26+34*Ke(s,2))*Ut(1,o*6)*(1-Ie(o,.8,1)):0,0,.7*W(a*2.4+s),.2*W(a*3+s))}}}}],dino:[{name:"Spaziergang"},{name:"Stampfen",moves:{1:(e,t,n,i)=>{let[s,r]=lu(t);Nt(e,i,n,60+6*W(t*60)*r,i.y-20+70*s,0),e.rotation.set(0,n*(.32+.1*W(t)),n*-.34*s),e.scale.set($e(1,.86*(1+.05*r),n),$e(1,.86*(1-.09*r),n),$e(1,.86,n)),wt.walk=.5*s},0:(e,t,n,i)=>{let s=lu(t)[1];Nt(e,i,n,i.x,i.y+70*s),tn(e,n,1+.1*s)},2:(e,t,n)=>{let i=lu(t)[1];e.position.y+=n*90*i,e.rotation.z=n*(.1*W(t*2)+.5*i*W(t*30))}},props:(e)=>{let t=Ws(e.place,26,14272416),n=new Ln(e.place,new Bs(1),new Dt({specular:0}),12,[9075304,11047802,7299669]);return(i,s)=>{let r=i<1.35?-1:(i-1.35)%1.9;for(let a=0;a<t.n;a++){let o=a/t.n*dn,l=r>=0?dt(0,1-r/1.1):0;t.set(a,-100+yt(o)*(210+420*r),-470+60*r+14*W(o),60+W(o)*170,s*l*(26+34*Ke(a))*Ut(1,.4+r*4))}for(let a=0;a<n.n;a++){let o=(a/n.n-.46)*1500,l=r>=0?dt(0,(560+260*Ke(a))*r-1050*r*r):0;n.set(a,o,-520+l,130+60*Ke(a,2),s*(13+16*Ke(a,1)),r*5*(l?1:0)+a,a,a)}}}},{name:"Blätterschmaus",moves:{1:(e,t,n,i)=>{let s=t%6,r=Ie(s,.5,1.4)*(1-Ie(s,2.1,2.8)),a=Ie(s,2.6,3)*(1-Ie(s,4.6,5)),o=Ie(s,4.7,5)*(1-Ie(s,5.8,6));Nt(e,i,n,170-20*r,i.y-10+80*o*Wn(W(t*9)),-30),e.rotation.set(0,n*(.22+.15*o*W(t*9)),n*(.38*r+.035*a*W(t*15))),tn(e,n,.88),wt.walk=o*1.2},2:(e,t,n,i)=>{let s=t%6,r=Ie(s,1.5,2.2),a=Ie(s,4.8,5.8),o=dt(.02,1-r+a);Nt(e,i,n,i.x-40,i.y+60*r*(1-a)),e.rotation.z=n*(.12*W(t*2)+.3*W(t*28)*Ie(s,1.3,1.5)*(1-r)),e.scale.setScalar($e(1,1.25*o,n))}},props:(e)=>{let t=new Ln(e.place,Xn(10),Gt(3843669),22);return(n,i)=>{let s=n%6-1.7;for(let r=0;r<t.n;r++){let a=s-1.4*r/t.n,o=a>0&&a<.9?1-a:0;t.set(r,-590+(Ke(r)-.5)*420*a,-210+260*a*Ke(r,1)-560*a*a,120,i*o*17,r,0,a*6,i*o*7)}}}},{name:"Dinokinder",moves:{1:(e,t,n,i)=>{let[s,r,a]=Q0(t);Nt(e,i,n,s,i.y+26+12*Wn(W(t*6)),r),e.rotation.y=n*a,tn(e,n,.62)}},props:(e)=>{let t=rl(e,1,4);return(n,i)=>t.forEach((s,r)=>{let[a,o,l]=Q0(dt(0,n-1.5-r*.85)),c=Ie(n,.6+r*.25,1.6+r*.25);s.pose(),s.group.position.set(a,-450+46*Wn(W(n*7+r*1.3)),o),s.group.rotation.y=l,s.group.scale.setScalar(dt(1e-4,i*c*.25))})}}],rakete:[{name:"Start",moves:{8:(e,t,n,i)=>{let r=t%6.4,a=Ie(r,0,.5)*(1-Ie(r,1.5,1.8)),o=r<1.5?0:(r-1.5)**2*420,l=Ie(r,4.3,6.1),c=r<4.2?Ut(i.y+o,1500):$e(-1500,i.y,l);Nt(e,i,n,i.x+7*a*W(t*55),c),e.rotation.y=n*wn(dt(0,Ut(r,6.1)-1.5)*dn/4.6),tn(e,n,.86),wt.fire=r<1.5?.25*a:.7*(1-l)}},props:(e)=>{let t=Ws(e.place,44);return(n,i)=>{let s=n%6.4;for(let r=0;r<t.n;r++){let a=.3+r/t.n*1.9,o=s-a,l=Ke(r)*dn,c=o>0?Ut(1,o*4)*(1-Ie(o,.9,1.9)):0;t.set(r,yt(l)*(60+380*o),-520+70*Ke(r,1)+90*o,120+W(l)*160,i*c*(44+60*Ke(r,2)))}}}},{name:"Mondlandung",moves:{0:(e,t,n,i)=>{Nt(e,i,n*Ie(t,0,1.4),-260,-640,-80),tn(e,n*Ie(t,0,1.4),3.1),e.rotation.z=n*.03*W(t)},8:(e,t,n,i)=>{let s=(t-.6)%6.5,r=Ie(s,0,2.2),a=s>2.5&&s<4.6?In((s-2.5)%.7/.7)*90:0,o=Ie(s,4.7,6.5);Nt(e,i,n*Ut(1,t),$e($e(620,-260,r),900,o*o),$e($e(780,60,r)+a,1100,o*o),60),e.rotation.z=n*(.35*W(ei*r)-.75*o),e.rotation.y=n*.5*W(t),tn(e,n,.42),wt.fire=s<2.2?.3:o>0?.8:-.75},...Object.fromEntries([1,2,3,4,5,6,7].map((e)=>[e,ep(e)]))},props:(e)=>{let t=new Bt,n=Ws(e.place,16,15195339);Jt(t,new Vn(5,5,190,8),Gt(14673130),0,95);let i=Jt(t,new Gn(110,66,5),Gt(15020589),57,155),s=Jt(t,cu(),Gt(16765471),57,155,6);return s.scale.set(22,22,10),t.position.set(-20,-215,90),t.rotation.z=-.22,e.place.add(t),(r,a)=>{let o=(r-.6)%6.5,l=Ie(o,2.7,3.2)*(1-Ie(o,6.1,6.5));t.scale.setScalar(dt(1e-4,a*l)),i.rotation.y=s.rotation.y=.25*W(r*5);for(let c=0;c<n.n;c++){let h=o-2,u=c/n.n*dn,d=h>0&&h<1?1-h:0;n.set(c,-260+yt(u)*(70+280*h),-195+30*h,90+W(u)*120,a*d*30)}}}},{name:"Sternenflug",moves:{8:(e,t,n,i)=>{Nt(e,i,n,130*W(t*.9),60*W(t*1.3),0),e.rotation.order="ZXY",e.rotation.set(-n*1.02,n*wn(t*.8+dn*Fn((t%4-2.4)/1.2)),-n*.4*yt(t*.9)),tn(e,n,.62),wt.fire=.5},...Object.fromEntries([0,1,2,3,4,5,6,7].map((e)=>[e,(t,n,i,s)=>{let r=Ie(n,.2,1.4);t.position.set(s.x*(1+1.4*i*r),s.y*(1+1.4*i*r),-i*200*r),tn(t,i,1-.7*r)}]))},props:(e)=>{let t=Cr(e.place,80,[16765471,16777215,16770688,10476799]);return(n,i)=>{for(let s=0;s<t.n;s++){let r=(n*.75+Ke(s,3))%1,a=Ke(s)*dn,o=260+700*Ke(s,1);t.set(s,yt(a)*o,W(a)*o*.75,-3600+5e3*r,i*Ie(n,.4,1.6)*(12+16*Ke(s,2))*Ut(1,r*5),0,0,s+n)}}}},{name:"Planetenrunde",moves:{1:(e,t,n,i)=>{let s=Ie(t,0,1.5);Nt(e,i,n*s,0,0,-150),tn(e,n*s,1.9),e.rotation.set(n*.15*W(t),n*.3*W(t*.8),n*.1*W(t*.6))},8:(e,t,n,i)=>{let s=t*1.5*Ut(1,t/2)+ei/2,r=560*yt(s),a=430*W(s),o=Ut(1,t);Nt(e,i,n*o,r,150*yt(s),-150+a),e.rotation.order="ZYX",e.rotation.set(0,n*wn(t*1.5),n*o*(W(s)>0?1:-1)*1.35*Fn(Wn(W(s))*2.5)),tn(e,n,.34),wt.fire=.6},...Object.fromEntries([0,2,3,4,5,6,7].map((e)=>[e,ep(e)]))},props:(e)=>{let t=Cr(e.place,40,[16747039,16765471,16777215]);return(n,i)=>{for(let s=0;s<t.n;s++){let r=n-.12-s*.028,a=r*1.5*Ut(1,r/2)+ei/2;t.set(s,560*yt(a),150*yt(a),-150+430*W(a),r>1.2?i*17*(1-s/t.n):0,0,0,s)}}}}],eis:[{name:"Hüpfen"},{name:"Kugeln jonglieren",moves:{1:(e,t,n,i)=>{Nt(e,i,n,0,i.y-30,-120),e.rotation.y=n*.12*W(t*1.2),e.scale.set($e(1,.66,n),$e(1,.66*(1+.03*W(t*9)),n),$e(1,.66,n));let s=Fn(t/.8),r=2.4,a=[[610,440],[970,440],[790,300]];wt.scoops=a.map(([o,l],c)=>{let h=(t+c*r/3)%r/r,u=h<.5?h*2:(h-.5)*2,d=h<.5?$e(560,1020,u):$e(1020,560,u),p=h<.5?440-640*In(u):430-330*In(u);return[s*(d-o),s*(l-p)]}),wt.scoops.push([s*0,s*(40+500*In(t%1.2/1.2))])}}},{name:"Streuselregen",moves:{1:(e,t,n,i)=>{let s=Wn(W(t*4));Nt(e,i,n,0,i.y-30+55*s,-100),e.rotation.y=n*wn(t*1.7),e.scale.set($e(1,.78*(1+.04*(.5-s)),n),$e(1,.78*(1-.08*(.5-s)),n),$e(1,.78,n))},2:(e,t,n,i)=>{Nt(e,i,n,i.x,i.y+130*Wn(W(t*4+1))),e.rotation.y=n*wn(-t*3)}},props:(e)=>{let t=new Ln(e.place,new Vn(.28,.28,1.7,8),new Dt({shininess:80}),110,ol);return(n,i)=>ou(t,n,i,850,700,-480,1.15)}},{name:"Turm bis zum Himmel",moves:{1:(e,t,n,i)=>{Nt(e,i,n*Ie(t,0,1),0,i.y-40,-150),e.rotation.z=n*.03*W(t*2.6),tn(e,n*Ie(t,0,1),.5),wt.scoops=[[0,0],[0,0],[0,0],[0,Ry(t).top]]}},props:(e)=>{let t=[16083888,10212140,16774096,5882866,16747039].map((n)=>{let i=new Bt;Jt(i,Xn(26),Gt(n)).scale.set(86,78,86);for(let s=0;s<9;s++)Jt(i,Xn(12),Gt(n),yt(s*dn/9)*74,-44,W(s*dn/9)*74).scale.set(26,20,26);return e.place.add(i),i});return(n,i)=>{let s=n%8.5;t.forEach((r,a)=>{let o=Rr((s-1.2-a*.65)/.55),l=Rr((s-6.6+a*.1)/.8),c=25+a*100,h=$e(900,c,o*o)+12*W((s-1.75-a*.65)*22)*(o===1?Math.exp(-(s-1.75-a*.65)*5):0),u=.05*W(n*2.6)*a;r.position.set(u*160+(a%2?1:-1)*900*l,h+300*In(l)-500*l*l,-150),r.scale.setScalar(dt(1e-4,i*(o>0&&l<1?1:0))),r.rotation.z=-u})}}}],bagger:[{name:"Runde mit Graben"},{name:"Schatz",own:(e,t,n,i)=>(Mi(e,i,n,-230,0,-20,.18),{way:0,job:t<.5?0:(t-.5)%6}),props:(e)=>{let t=Jt(e.place,Xn(22),new Dt({color:9067060,specular:0}),250,-6,30);t.scale.set(190,60,130);let n=new Ln(e.place,new Bs(1),new Dt({specular:0}),26,[9067060,7292199,11039813]),i=Jt(e.place,cu(),Gt(16761856,{glow:5583616})),s=Cr(e.place,40);return(r,a)=>{let o=r<.5?0:(r-.5)%6,l=Rr((o-2.1)/1.1);t.scale.set(190*a,dt(.01,60*a*(1-.25*Ie(o,1.2,2)+.25*Ie(o,5,6))),130*a),Xs(n,o-1.5,a,250,40,60,480,20);let c=40+420*Fn(l)+16*W(r*4),h=Ie(o,2.1,2.4)*(1-Ie(o,5.4,5.9));i.position.set(300,c,60),i.rotation.y=wn(r*3),i.scale.setScalar(dt(1e-4,a*h*95)),Xs(s,o-2.9,a,300,470,60,620,26)}}},{name:"Baggertanz",own:(e,t,n,i)=>{let s=Wn(W(t*3.6)),r=Ut(1,t);return Mi(e,i,n,130*W(t*.9),55*s*r,-120,.3*W(t*1.8),.07*W(t*3.6)*r,0,.56),wt.turn=wn(Fn((t%4-2)/2)*dn),{way:260*W(t*.9),job:1.2+1.7*(.5-.5*yt(t*3.6))}},props:(e)=>{let t=au(e.place,90);return(n,i)=>ou(t,n,i,900,1e3,0,1.3)}},{name:"Erdberg",own:(e,t,n,i)=>(Mi(e,i,n,-60+30*W(t*.4),0,60,.35),{way:30*W(t*.4),job:t<.4?0:(t-.4)%6}),props:(e)=>{let t=Jt(e.place,new Qi(1,1,18),new Dt({color:10119742,specular:0}),330,0,-330),n=new Ln(e.place,new Bs(1),new Dt({specular:0}),40,[9067060,7292199,11039813]),i=new Bt;return Jt(i,new Vn(5,5,130,8),Gt(16777215),0,65),Jt(i,new Gn(80,48,4),Gt(15020589),42,106),e.place.add(i),(s,r)=>{let a=dt(0,s-.4-4),o=Ut(4,ss(a/6)+Ie(a%6,0,.8)-(a<=0?1:0)+1),l=90+75*o,c=150+45*o,h=s<.4?-1:(s-.4)%6-3.6;t.scale.set(dt(.01,c*r),dt(.01,l*r),dt(.01,c*r)),t.position.y=l*r/2,i.position.set(330,l-12,-330),i.scale.setScalar(dt(1e-4,r*Ie(s,1,1.6))),i.rotation.z=.08*W(s*3);for(let u=0;u<n.n;u++){let d=h-Ke(u)*.7,p=d>0&&d<.85?1:0;n.set(u,330+(Ke(u,1)-.5)*190,dt(l*.6,430-620*d*d),-300+(Ke(u,2)-.5)*130,r*p*(10+14*Ke(u,3)),u,d*6,u)}}}}],feuerwehr:[{name:"Runde mit Leiter"},{name:"Feuer löschen",own:(e,t,n,i)=>{let s=Ie(t,0,1.4);return Mi(e,i,n,$e(i.x*.5,-390,s),0,0,.12),{way:($e(i.x*.5,-390,s)-i.x*.5)/is,job:t<1.2?0:Ut(2,t-1.2)}},props:(e)=>{let t=new Bt;for(let r=0;r<6;r++)Jt(t,new Vn(20,20,230,10),Gt(9067060),0,24+(r>2?34:0),(r%3-1)*50).rotation.set(0,r>2?.8:-.4,ei/2);t.position.set(430,0,0),e.place.add(t);let n=new Ln(e.place,new Qi(1,2.2,10),new Fs({transparent:!0,opacity:.9}),22,[16734751,16747039,16765471]),i=new Ln(e.place,Xn(8),Gt(7325951,{opacity:.9}),90),s=Ws(e.place,18);return(r,a)=>{let o=r%9,l=Ie(o,2.8,5.6),c=(1-l)*Ie(o,0,.6)+Ie(o,8.2,9),h=Ie(o,2,2.3)*(1-Ie(o,6.4,6.8));t.scale.setScalar(dt(1e-4,a));for(let v=0;v<n.n;v++){let m=v*2.4,f=95*Math.sqrt(v/n.n),y=(150-f)*(.75+.35*W(r*11+v*1.9))*c;n.set(v,430+yt(m)*f,60+y*.9,W(m)*f*.7+30,a*44*c*(1-f/190),0,0,.12*W(r*7+v),a*dt(0,y))}let u=-330,d=545,p=420,_=70;for(let v=0;v<i.n;v++){let m=(r*1.25+v/i.n)%1;i.set(v,$e(u,p,m)+26*(Ke(v)-.5)*m,$e(d,_,m)+210*In(m)*.8,30+60*(Ke(v,1)-.5)*m,a*h*(9+12*m))}for(let v=0;v<s.n;v++){let m=(r*.55+v/s.n)%1;s.set(v,430+110*(Ke(v)-.5)+60*m,90+420*m,30,a*In(l)*1*(30+60*m)*(1-m)+a*Ie(o,5,5.6)*(1-Ie(o,6.6,7.4))*40*(1-m))}}}},{name:"Regenbogen",own:(e,t,n,i)=>(Mi(e,i,n,0,5*Wn(W(t*8)),90,.1*W(t)),{way:0,job:Ut(2,t)}),props:(e)=>{let t=ol.map((i,s)=>Jt(e.place,new Tr(760-s*34,17.5,8,72,ei),Gt(i,{opacity:.85,glow:new nt(i).multiplyScalar(.25).getHex()}),0,-40,-420)),n=new Ln(e.place,Xn(8),Gt(7325951,{opacity:.9}),120);return(i,s)=>{t.forEach((r,a)=>{let o=s*Ie(i,1.8+a*.12,2.9+a*.12);r.scale.setScalar(dt(1e-4,o))});for(let r=0;r<n.n;r++){let a=(i*.7+r/n.n)%1,o=(Ke(r)-.5)*1.5,l=Ie(i,1.4,2);n.set(r,60+620*W(o)*a,540+700*a-1150*a*a,90+260*(Ke(r,1)-.5)*a,s*l*14*(1-.4*a))}}}},{name:"Einsatz über den Hügel",track:4}],rennwagen:[{name:"Rundkurs"},{name:"Schanze mit Schraube",own:(e,t,n,i)=>{let s=al(t,i.x*is),r=s.turns;if(Mi(e,i,n,s.x,s.height,0,0,s.pitch,r%2?0:wn(dn*Fn(s.air))),r%2&&s.air)e.rotation.z=n*wn(s.pitch+dn*Fn(s.air));return{way:s.way/is,job:0}},props:(e)=>{let t=K0(e.place),n=au(e.place,60),i=Ws(e.place,16);return(s,r)=>{t.scale.setScalar(dt(1e-4,r*Ie(s,1,1.6)));let a=e.homes[2],o=al(s,a.x*is);Xs(n,o.down<0?-1:o.down+.02,r,rs,60,80,720,24);for(let l=0;l<i.n;l++){let c=l/i.n*dn,h=o.down,u=h>=0&&h<.5?1-h*2:0;i.set(l,rs+yt(c)*(60+500*h),20,40+W(c)*(60+300*h),r*u*40)}}}},{name:"Donuts",own:(e,t,n,i)=>{let s=Ut(1,t),r=t*2.6*Ut(1,t/2);return Mi(e,i,n,170*W(r)*s,0,-230-150*yt(r)*s,r+.75,0,.05,.52),{way:t*900,job:0}},props:(e)=>{let t=Ws(e.place,60);return(n,i)=>{for(let s=0;s<t.n;s++){let r=(n*.7+s/t.n)%1,a=n-r/.7,o=a*2.6*Ut(1,dt(0,a)/2)+.75;t.set(s,170*W(o-.75)-yt(o)*170+170*(Ke(s)-.5),24+130*r*Ke(s,1),-230-150*yt(o-.75)+W(o)*170,a>.4?i*(24+80*r)*(1-r):0)}}}},{name:"Rennen gegen zwei",track:0,props:(e)=>{let t=rl(e,2,2),n=e.figures[2],i=["gbr","brg"];t.forEach((r,a)=>r.group.traverse((o)=>{if(o instanceof St&&o.material instanceof Dt){let l=o.material,c=l.userData;l.userData={};let h=l.clone();l.userData=c,h.onBeforeCompile=(u,d)=>{l.onBeforeCompile(u,d),u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = diffuseColor.${i[a]};`)},h.customProgramCacheKey=()=>i[a]+l.onBeforeCompile.toString(),o.material=h}}));let s=[];return(r,a)=>{let o=new bn;if(o.position.copy(n.position),o.quaternion.copy(n.quaternion),o.scale.copy(n.scale),s.length&&s[s.length-1].t>r)s.length=0;s.push({t:r,p:o});while(s.length>240)s.shift();t.forEach((l,c)=>{let h=.85+c*.8+.2*W(r*1.1+c*2),u=s.findLast((d)=>d.t<=r-h)??s[0];l.pose(),l.group.position.copy(u.p.position),l.group.quaternion.copy(u.p.quaternion),l.group.scale.copy(u.p.scale).multiplyScalar(dt(1e-4,a*Ie(r,.8+c*.4,1.6+c*.4))),l.group.translateZ((c?1:-1)*78*a)})}}}],auto:[{name:"Rundkurs"},{name:"Ballonfahrt",own:(e,t,n,i)=>{let s=Iy(t);return Mi(e,i,n,220*W(t*.5)*s,125*s+20*W(t*1.6)*s,-60,.35*W(t*.7),.09*W(t*1.3)*s,0,.5),{way:t*90,job:0}},props:(e)=>{let t=new Bt,n=Array.from({length:9},(i,s)=>{let r=s*2.4,a=s?62*Math.sqrt(s):0,o=yt(r)*a,l=350+62*W(r)*Math.sqrt(s)*.8+(s?0:60),c=50*W(s*1.7),h=Cy(t,ol[s%7],o,l,62),u=Math.hypot(o,l-60),d=Jt(t,new Vn(1.6,1.6,u,5),Gt(16777215),o/2,l/2,c/2);return h.position.z=c,d.rotation.z=-as(o,l),h});return e.place.add(t),(i,s)=>{let r=e.figures[2];t.position.set(r.position.x,r.position.y+295*s,r.position.z),t.rotation.z=.08*W(i*1.1),t.scale.setScalar(dt(1e-4,s*Ie(i,.1,1))),n.forEach((a,o)=>{a.rotation.z=.1*W(i*2+o)})}}},{name:"Hüpfauto",own:(e,t,n,i)=>{let s=Ut(1,t),r=t*4.4,a=Wn(W(r));return Mi(e,i,n,60*W(t),90*a*s,0,.5*W(t*1.1),.2*W(r)*s,0,.6),{way:220*W(t),job:0}},props:(e)=>{let t=au(e.place,80),n=Ws(e.place,12);return(i,s)=>{ou(t,i,s,900,1e3,0,1.3);let r=i*4.4/ei%1;for(let a=0;a<n.n;a++){let o=a%2?1:-1;n.set(a,60*W(i)+o*(170+(120+120*Ke(a))*r),18+50*r*Ke(a,1),60+120*(Ke(a,2)-.5),i>.8?s*26*(1-r):0)}}}},{name:"Sprung über die Schanze",own:(e,t,n,i)=>{let s=al(t,i.x*is);return Mi(e,i,n,s.x,s.height,0,0,s.pitch),{way:s.way/is,job:0}},props:(e)=>{let t=K0(e.place),n=Jt(e.place,new Tr(250,20,12,48),Gt(16765471,{glow:4469504}),240,500,0),i=Cr(e.place,40);return n.rotation.y=ei/2-.35,(s,r)=>{t.scale.setScalar(dt(1e-4,r*Ie(s,1,1.6)));let a=al(s,e.homes[2].x*is),o=a.turns?1-Ut(1,Wn(a.x-240)/260):0;n.scale.setScalar(dt(1e-4,r*Ie(s,1.2,2)*(1+.1*o))),Xs(i,a.turns&&a.x>240&&a.x<1200?(a.x-240)/800:-1,r,240,480,60,560,26)}}}]},al=Ay(900);function j0(e){let t=e*2.1;return[yt(t)*(330+190*W(e*.6)),W(t)*(250+90*W(e*.6))]}function lu(e){let t=(e+.55)%1.9;return[Ie(t,.3,1.3)*(1-Ie(t,1.6,1.9))*Ut(1,e*2),e<1.35?0:Math.exp(-((e-1.35)%1.9)*7)]}function Q0(e){let t=e*.62;return[-470*W(t)+40,-300*(1-yt(t)),-as(300*W(t),470*yt(t))]}function ep(e){return(t,n,i)=>{tn(t,i,1+.22*W(n*3+e*1.7)),t.rotation.z=i*.4*W(n+e)}}function Ry(e){let t=e%8.5;return{top:Ie(t,.7,1.2)*(1-Ie(t,6.9,7.6))*(1085+12*W(e*5))}}function Iy(e){let t=e%11;return Ie(t,.9,3.4)*(1-Ie(t,9,11))}var{sin:ce,cos:En,abs:va,PI:ti}=Math,Tn=(e)=>Math.atan2(ce(e),En(e)),fn=(e,t)=>Array.from({length:t-e+1},(n,i)=>e+i),ll=(e,t,n,i,s,r=.75)=>(a,o,l,c)=>{let h=o*i;a.position.set(c.x+e*l*t*ce(h),c.y+l*s*ce(h*2),-l*n*(1-En(h))),a.rotation.y=l*e*Math.atan2(n*ce(h),t*En(h)),a.scale.setScalar(1-(1-r)*l)},hu=(e,t)=>(n,i,s,r)=>{let a=1200+2*t,o=(r.y+600+t+i*e)%a-600-t;n.position.set(r.x+s*22*ce(i*2+r.x),r.y+s*(o-r.y),0)},hs=(e,t,n)=>(i,s,r,a)=>{let o=va(ce(s*t));i.position.set(a.x,a.y+r*e*o,0),i.rotation.y=r*n*ce(s*t/2),i.scale.set(1+r*.05*(.5-o),1-r*.09*(.5-o),1)},Si=(e,t,n=0)=>(i,s,r)=>{i.rotation.z=r*e*ce(s*t-n)*Math.min(1,s)},ls=(e)=>(t,n,i)=>{t.rotation.y=i*Tn(n*e)},cl=(e)=>(t,n,i)=>{t.rotation.z=i*Tn(n*e)},gl=(e,t,n)=>{e.rotation.z=n*(wt.nod??.1*ce(t*2)),e.rotation.y=n*(wt.look??.45*ce(t*1.1))},Ly=(e)=>(t,n,i,s)=>{t.position.x=s.x+i*e*ce(n*.5)},uu=(e,t,n)=>{e.scale.setScalar(1+n*.09*ce(t*2.2))},hl=(e,t=0)=>(n,i,s)=>{n.rotation.y=s*e*(wt.wings??.5+.75*ce(i*7-t))*Math.min(1,i)},os=(e)=>(t,n,i)=>{t.rotation.z=i*.35*ce(n*6+e)*Math.min(1,n)*(wt.walk??1)},ul=(e)=>(t,n,i)=>{let s=wt.scoops?.[e];if(s)t.position.x+=i*s[0],t.position.y+=i*s[1]},hi=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},wi=()=>{},bi=(e,t,n,i,s={})=>({at:e,move:wi,drive:{speed:t,base:n,...s},parts:i,puffs:s.puffs}),dl=4,Py=(e)=>e?hi(e.job/1.3)*(1-hi((e.job-2.7)/1.3)):0,cs=(e)=>(t,n,i,s,r)=>{t.rotation.z=i*Tn(-(r?.way??0)/e)},xa=(e)=>(t,n,i,s,r)=>{t.rotation.z=i*e*Py(r)},fl=(e,t,n)=>{e.scale.y=1+n*.35*va(ce(t*6))},pt=(e,t,n,i,s=112)=>({areas:[e,t],box:!0,pair:!0,depth:28,z:s,at:n,move:cs(i)}),Dy=new U(1,.2,0).normalize(),Ny=6;function pl(e){let t=e?.job??0,n=(i,s)=>hi((t-i)/(s-i));return{boom:-.2*n(0,1)+.5*n(1.8,2.8)-.3*n(5,6),stick:.3*n(0,.9)-.55*n(.9,1.9)+.25*n(5,6),bucket:-.5*n(1,2)+1.3*n(3.6,4.3)-.8*n(5,6),turn:-.75*n(2.6,3.6)+.75*n(4.5,5.7)}}var Uy=(e,t,n)=>{let i=(e.userData.mid??0)*n;e.rotation.z=t,e.position.x+=i*ce(t),e.position.y+=i*(1-En(t))},Fy=(e,t,n,i)=>{let s=Math.max(0,Math.min(1,(t%2.8-.7)/1.3)),r=Math.floor(t/2.8)%2?1:-1,a=1-.3*n;e.position.set(i.x,i.y+n*1050*s*(1-s),0),e.rotation.y=-n*.35,e.scale.setScalar(a),Uy(e,n*Tn(r*2*ti*hi(s)),a)},Oy=(e,t,n,i)=>{let s=va(ce(t*4.2)),r=1-.25*n;e.position.set(i.x+n*230*ce(t*1.4),i.y+n*80*s,0),e.rotation.set(0,n*.75*ce(t*2.1),n*.14*ce(t*4.2)),e.scale.set(r*(1+n*.06*(.5-s)),r*(1-n*.14*(.5-s)),r)},By=(e,t,n,i)=>{let s=hi(t%6/1.8)*(1-hi((t%6-4)/1.8)),r=Math.min(1,t);e.position.set(i.x*(1-.5*n*s),i.y-n*s*i.y*.3,n*(620*s-500*r)),e.rotation.set(n*.12*s*ce(t*3),n*.8*ce(t*1.9),n*.1*ce(t*2.7)*s)},zy=(e,t,n,i)=>{let s=t*1.2;e.position.set(i.x*(1-n*Math.min(1,t))+n*420*ce(s),i.y+n*50*va(ce(t*4)),-n*420*(1-En(s))),e.rotation.y=n*Tn(t*2.6),e.scale.setScalar(1-.35*n)},ky=(e,t,n,i)=>{let s=(i.x+1500+(Math.floor(t/3.4)+hi((t%3.4-.9)/2.2))*3e3)%3e3-1500,r=t%3.4<.9?ce(t%3.4/.9*ti):0;e.position.set(i.x+n*(s-i.x)-n*70*r,i.y+n*30*va(ce(t*9)),0),e.rotation.set(0,-n*.4,n*(.1*r-.05)),e.scale.setScalar(1-.28*n)},_l=(e,t,n,i,s=.5)=>(r,a,o,l)=>{let c=a*n,h=Math.min(1,a/1.5);r.rotation.order="YZX",r.position.set(l.x*(1-o*h)+o*e*ce(c),l.y+o*h*i*ce(c*2),-o*(150+t*(1-En(c)))),r.rotation.set(-o*h*.45,o*Math.atan2(t*ce(c),e*En(c)),o*h*.25*En(c*2)),r.scale.setScalar(1-(1-s)*o)},xl=(e,t)=>(n,i,s,r)=>{let a=i*i/(i+1)*e,l=(r.x+1500+a)%3e3-1500;n.position.set(r.x+s*(l-r.x),r.y+s*t*l/1500,-200*s),n.rotation.set(s*.12*ce(i),-s*.3,s*Math.atan2(t,1500)),n.scale.setScalar(1-.45*s)},Hy=[_l(620,480,.9,60),xl(620,0),_l(420,700,1.1,130),xl(520,260)],ml=(e,t,n)=>(i,s,r,a)=>{let o=(a.x+1400+e*s*s/(s+1))%2800-1400;i.position.set(a.x+r*(o-a.x),a.y-r*(60+t*ce(s*2)),-170*r),i.rotation.set(0,-r*.3,r*n*ce(s*2+.6))},ip=[Fy,Oy,By,zy,ky];function sp(e,t,n){if(!t||e.stay)return e.move;let i=e.others??ip;return i[(t-1+n)%i.length]}var Ft=(e)=>({stay:!0,move:uu,parts:[{areas:[e],depth:70}]}),Vt=(e,t)=>({stay:!0,move:Ly(t),parts:[{areas:[e],depth:60}]}),zt=(e,t,n,i={})=>({at:i.pivot,stay:i.stay,move:n,parts:[{areas:e,depth:t,...i}]}),rp=[20,1040,1560,150],ap={auto:[10,800,200,90],zug:[20,1056,1560,134],gueterzug:[20,1056,1560,134],rennen:[20,350,1560,50]},op={fisch:[{move:ll(-1,330,450,.9,45),parts:[{areas:[4,5,6,7,8,9,11],solid:[6,7,8,9,11],depth:185,ink:[0],black:[0],wave:30},{areas:[3],depth:26,at:[1130,600],under:[6,8],wave:60,move:(e,t,n)=>{e.rotation.y=n*.65*ce(t*7)*Math.min(1,t)}},{areas:[10],depth:16,pair:!0,z:168,at:[600,605],move:(e,t,n)=>{e.rotation.y=-n*e.userData.side*(.55+.4*ce(t*5))*Math.min(1,t)}}]},...fn(12,16).map((e)=>zt([e],30,hu(90+e*37%70,60),{stay:!0}))],schmetterling:[{at:[800,640],move:(e,t,n,i)=>{e.position.set(i.x+n*260*ce(t*.8),i.y+n*(110*ce(t*1.6)+18*ce(t*7)),-n*250*(1-En(t*.8))),e.rotation.set(-n*.45,n*.6*ce(t*.8),-n*.2*ce(t*.8)),e.scale.setScalar(1-.25*n)},parts:[{areas:[2,8,10],depth:18,z:-6,at:[795,640],move:hl(1,.7)},{areas:[3,9,11],depth:18,z:-6,at:[805,640],move:hl(-1,.7)},{areas:[0,4,6],depth:20,z:6,at:[795,560],under:[2],move:hl(1)},{areas:[1,5,7],depth:20,z:6,at:[805,560],under:[3],move:hl(-1)},{areas:[12,13,14,15],depth:78,ink:[0,1,2],black:[0,1,2,3]}]}],katze:[{at:[800,1090],move:hs(70,3,.7),ground:[1128,270],parts:[{areas:[1],depth:52,at:[1060,890],move:Si(.35,4)},{areas:[2,3],depth:175,under:[13,14]},{areas:[13],depth:75,z:110,at:[660,1080]},{areas:[14],depth:75,z:110,at:[940,1080]},{areas:fn(4,12),solid:fn(8,12),depth:215,z:40,at:[800,700],ink:[0,1],black:[0,1],move:gl}]},zt([15,16],115,(e,t,n,i)=>{let s=560*(1-En(t*.8));e.position.set(i.x+n*s,i.y,n*330*Math.min(1,t)),e.rotation.z=n*Tn(-s/120)})],dino:[Ft(0),{at:[780,1080],move:ll(-1,260,420,.7,14,.8),ground:[1085,400],parts:[{areas:[2,3,4,5,6,9,10,13,14,15,16],solid:[9,10,13,14,15,16],depth:185,under:[11,12],ink:[0],black:[0,1]},{areas:[11],depth:62,z:105,at:[565,850],ink:[2],move:os(0)},{areas:[12],depth:62,z:105,at:[925,860],ink:[3],move:os(ti)},{areas:[7],depth:62,z:-105,at:[680,840],under:[11],move:os(ti)},{areas:[8],depth:62,z:-105,at:[1040,840],under:[12],move:os(0)}]},zt([17],25,Si(.15,2),{ink:[1],pivot:[210,1130]})],haus:[Ft(0),Vt(1,160),{at:[830,1020],move:hs(60,3.4,.55),parts:[{areas:fn(3,9),depth:130,ink:[0],black:[0]}]},zt(fn(10,14),90,Si(.12,1.7),{solid:fn(11,14),pivot:[260,1040]}),zt(fn(16,21),24,Si(.3,3),{ink:[1],pivot:[1370,1160]})],auto:[Ft(0),Vt(1,-170),{at:[815,1020],move:wi,drive:{speed:720,base:630},puffs:[225,860],parts:[{areas:[11,12,13,14,19],box:!0,depth:132,cut:[15,16],ink:[0,1]},{areas:[8,9,10],box:!0,depth:100,on:0,at:[815,640],under:[11]},pt(15,17,[500,890],130),pt(16,18,[1130,890],130)]}],bagger:[Ft(0),{at:[540,1030],move:wi,drive:{speed:430,base:420,work:Ny,surface:"dirt",lane:0},puffs:[294,520],parts:[{areas:[3,4,5,6],box:!0,pair:!0,depth:42,z:88},{areas:[7,8,9,10,11,12],box:!0,depth:105,at:[540,860],cut:[13,16],ink:[0],move:(e,t,n,i,s)=>{e.rotation.y=n*Tn(pl(s).turn+(wt.turn??0))}},{areas:[13,16,17],box:!0,depth:32,on:1,at:[812,802],under:[14],move:(e,t,n,i,s)=>{e.rotation.z=n*pl(s).boom}},{areas:[14,18],box:!0,depth:26,on:2,at:[1043,346],under:[17],move:(e,t,n,i,s)=>{e.rotation.z=n*pl(s).stick}},{areas:[15],box:!0,depth:70,on:3,at:[1184,756],ink:[1],under:[14,18],move:(e,t,n,i,s)=>{e.rotation.z=n*pl(s).bucket}}]}],radlader:[Ft(0),Vt(1,150),{at:[800,1005],move:wi,drive:{speed:520,base:510,work:dl,surface:"dirt",lane:0},puffs:[312,520],parts:[{areas:[3,4,5,6,7,14],box:!0,depth:105,cut:[10,11],under:[8],ink:[0]},{areas:[8],box:!0,pair:!0,depth:14,z:78,at:[850,730],under:[11,9],move:xa(.75)},{areas:[9],box:!0,depth:150,on:1,at:[1140,870],move:xa(-.35)},pt(10,12,[370,870],138),pt(11,13,[880,870],138)]}],kipper:[Ft(0),Vt(1,-150),{at:[790,1005],move:wi,drive:{speed:560,base:820,work:dl},puffs:[1075,455],parts:[{areas:[3,9,10,11],box:!0,depth:110,cut:[12,13,14],ink:[0]},{areas:[4,5,6,7,8],box:!0,depth:125,at:[330,800],under:[12,13],move:xa(.62)},pt(12,15,[400,895],112),pt(13,16,[665,895],112),pt(14,17,[1225,895],112)]}],mischer:[Ft(0),Vt(1,150),{at:[790,1005],move:wi,drive:{speed:480,base:840},puffs:[1075,455],parts:[{areas:[3,4,5,6,10,11,12,13],box:!0,depth:105,cut:[14,15,16],under:[7],ink:[0]},{areas:[7,8,9],bare:!0,depth:205,at:[605,560],under:[10],move:(e,t,n)=>{e.quaternion.setFromAxisAngle(Dy,n*Tn(t*2.2))}},pt(14,17,[380,895],112),pt(15,18,[640,895],112),pt(16,19,[1225,895],112)]}],kran:[Ft(0),Vt(1,130),{at:[670,1030],move:(e,t,n)=>{e.scale.setScalar(1-.1*n)},others:[.35,-.5,.7].map((e)=>(t,n,i)=>{t.rotation.y=i*e*ce(n*.6),t.scale.setScalar(1-.15*i)}),parts:[{areas:[3,4],box:!0,depth:50,ink:[0],under:[8]},{areas:[5,6,7,8,9],box:!0,depth:45,at:[670,330],ink:[1],move:(e,t,n)=>{e.rotation.y=n*.85*ce(t*.7)}},{areas:[10,11],box:!0,depth:85,on:1,at:[1235,325],ink:[2,3],move:(e,t,n,i)=>{e.position.x=i.x-n*190*(1-En(t*.9)),e.rotation.z=n*.12*ce(t*2.3)*Math.min(1,t)}}]}],walze:[Ft(0),Vt(1,-150),{at:[760,1005],move:wi,drive:{speed:240,base:670,lane:0},puffs:[1030,480],parts:[{areas:[3,4,5,6,7,8,14],box:!0,depth:100,cut:[9,11],ink:[0,1]},{areas:[9,10],box:!0,pair:!0,depth:32,z:105,at:[430,850],move:cs(155)},{areas:[11,12,13],box:!0,depth:145,at:[1100,835],move:cs(172)}]}],traktor:[Ft(0),{at:[760,1007],move:wi,drive:{speed:380,base:650,surface:"dirt",lane:0},puffs:[1031,388],parts:[{areas:[3,4,5,6,7,8,9,10],box:!0,depth:95,cut:[11,12],ink:[0]},{areas:[11,13,15],box:!0,pair:!0,depth:40,z:125,at:[470,800],move:cs(208)},pt(12,14,[1120,885],122,105)]}],feuerwehr:[Vt(0,150),Ft(1),{at:[780,1007],move:wi,drive:{speed:700,base:820,work:dl},parts:[{areas:[4,5,6,7,8,9,10,11,13],box:!0,depth:120,cut:[14,15],ink:[1]},{areas:[3],box:!0,depth:60,at:[190,460],ink:[0],move:xa(.6)},{areas:[12],box:!0,depth:70,at:[1180,480],move:fl},pt(14,16,[370,890],118),pt(15,17,[1190,890],118)]}],zug:[Ft(0),{at:[810,1e3],move:wi,drive:{speed:560,base:750,surface:"rail"},puffs:[1080,310],parts:[{areas:[4,5,6,7,8,9,10,11,12,13,14],box:!0,depth:110,cut:[15,16,19,20],ink:[0]},pt(15,17,[400,870],130),pt(16,18,[700,870],130),pt(19,21,[960,910],90),pt(20,22,[1155,910],90)]}],flugzeug:[Ft(0),Vt(1,-220),Vt(2,200),Vt(3,-180),{at:[820,610],move:(e,t,n,i)=>{let s=t%7,r=2*ti*hi((s-1.5)/4);e.position.set(i.x+n*(300*ce(r)+40*ce(t)),i.y+n*(250*(1-En(r))-200*Math.min(1,t)+18*ce(t*3)),-n*250),e.rotation.set(0,-n*.35,n*Tn(r)),e.scale.setScalar(1-.45*n)},others:Hy,parts:[{areas:[4,5,6,8,9,10,11,12],solid:[5,6,8,9,10,11,12],depth:125,ink:[0],under:[13,7]},{areas:[13],box:!0,pair:!0,depth:9,z:70,at:[1010,655],move:(e,t,n)=>{e.rotation.x=-n*e.userData.side*1.15}},{areas:[7],box:!0,pair:!0,depth:7,z:25,at:[350,600],move:(e,t,n)=>{e.rotation.x=-n*e.userData.side*1.1}},{areas:[14,15,16],depth:26,at:[1412,620],move:(e,t,n)=>{e.rotation.x=n*Tn(t*17)}}]}],rennwagen:[Ft(0),Vt(1,-160),bi([740,1005],1050,795,[{areas:[5,8,9,10],box:!0,depth:82,cut:[11,12],ink:[0],under:[6]},{areas:[3,4],depth:78,on:0,at:[740,690],under:[5,10]},{areas:[6],box:!0,depth:138,on:0,at:[250,640],under:[5]},{areas:[7],box:!0,depth:142,on:0,at:[1400,905]},pt(11,13,[335,865],140,122),pt(12,14,[1130,865],140,122)],{surface:"race",chase:0})],rennen:[Ft(0),Vt(1,120),zt([4,5],14,Si(.1,3),{pivot:[620,330],stay:!0}),zt([6,7],14,Si(.1,3,1),{pivot:[1070,330],stay:!0}),...[[8,430,670,1,-1.2],[18,1110,880,1.05,0],[28,480,1130,1.1,1.2]].map(([e,t,n,i,s],r)=>bi([t,n],900,375*i,[{areas:[e+1,e+2,e+3,e+4,e+5],box:!0,depth:44,cut:[e+6,e+7]},{areas:[e],box:!0,depth:28,on:0,at:[t+20*i,n-150*i],under:[e+1]},pt(e+6,e+8,[t-190*i,n-66*i],66*i,58),pt(e+7,e+9,[t+185*i,n-66*i],66*i,58)],{surface:"race",lane:s,chase:r*2.1}))],polizei:[Ft(0),Vt(1,-160),bi([800,1005],900,730,[{areas:[5,6,7,8,9,10,11],box:!0,depth:125,cut:[12,13],ink:[0,1]},{areas:[3,4],box:!0,depth:95,at:[742,440],move:fl},pt(12,14,[440,880],126),pt(13,15,[1170,880],126)],{puffs:[165,870]})],krankenwagen:[Ft(0),Vt(1,140),bi([790,1005],820,780,[{areas:[4,5,6,7,8,9,10,11],box:!0,depth:125,cut:[12,13],ink:[0]},{areas:[3],box:!0,depth:80,at:[865,350],move:fl},pt(12,14,[400,885],122),pt(13,15,[1180,885],122)])],bus:[Ft(0),Vt(1,-150),bi([675,1005],560,510,[{areas:fn(3,12),box:!0,depth:130,cut:[13,14],ink:[0]},pt(13,15,[420,885],122),pt(14,16,[930,885],122)],{puffs:[125,860]})],motorrad:[Ft(0),Vt(1,-150),bi([795,1005],950,830,[{areas:[3,5],box:!0,depth:34,at:[380,850],under:[7,8,9,10,11,12,16],move:cs(155)},{areas:[4,6],box:!0,depth:30,at:[1210,850],under:[7],move:cs(155)},{areas:[7],box:!0,pair:!0,depth:8,z:46,under:[13,15,12]},{areas:[8,9,10,11],box:!0,depth:44,under:[16,12]},{areas:[12,13],box:!0,depth:56,under:[14,15,16]},{areas:[14],depth:95,under:[15,17,18,12]},{areas:[15],pair:!0,depth:26,z:78},{areas:[16],pair:!0,depth:32,z:66},{areas:[17,18],depth:88,move:(e,t,n)=>{e.rotation.z=n*.06*ce(t*1.7)}}],{lean:1,puffs:[290,880]})],monstertruck:[Ft(0),Vt(1,-140),bi([785,1005],620,730,[{areas:[3],box:!0,depth:70,under:[10,11],dark:!0},{areas:[4,5,6,7,8,9],box:!0,depth:120,at:[785,640],under:[10,11],ink:[0,1],move:(e,t,n)=>{e.rotation.z=n*.03*ce(t*3)}},{areas:[10,12],box:!0,pair:!0,depth:62,z:170,at:[420,790],move:cs(215)},{areas:[11,13],box:!0,pair:!0,depth:62,z:170,at:[1150,790],move:cs(215)}],{surface:"dirt",lane:0,puffs:[317,320]})],muellauto:[Ft(0),Vt(1,130),bi([760,1005],520,795,[{areas:[3,4,6,8,9,10,11],box:!0,depth:115,cut:[13,14,15],ink:[0]},{areas:[5,7],box:!0,depth:112,at:[330,290],move:xa(-.95)},{areas:[12],box:!0,depth:40,at:[1135,470],move:fl},pt(13,16,[420,895],112),pt(14,17,[680,895],112),pt(15,18,[1215,895],112)],{work:dl})],gueterzug:[Ft(0),Vt(1,160),...[[90,5,8],[590,14,17]].map(([e,t,n])=>bi([e+200,1e3],480,220,[{areas:[n,n+1],box:!0,depth:84,cut:[n+2,n+3]},t===5?{areas:[5,6,7],depth:78,under:[8]}:{areas:[14,15,16],box:!0,depth:60,under:[17]},pt(n+2,n+4,[e+90,940],60,90),pt(n+3,n+5,[e+310,940],60,90)],{surface:"rail",size:1.15})),bi([1300,1e3],480,260,[{areas:[23,24,25,26,27,28,29,30],box:!0,depth:88,cut:[31,32,33]},pt(31,34,[1170,935],65,92),pt(32,35,[1300,935],65,92),pt(33,36,[1430,935],65,92)],{surface:"rail",size:1.15,puffs:[1385,540]})],hubschrauber:[Ft(0),Vt(1,200),Vt(2,-220),Vt(3,180),{at:[787,600],move:_l(480,260,.7,50,.62),others:[xl(480,0),_l(420,500,.9,110,.65),xl(420,280)],parts:[{areas:[7,8,9,10,11,12],solid:[9,10,11,12],depth:170,under:[13,14,15,16]},{areas:[4],box:!0,pair:!0,depth:12,z:105},{areas:[5,6],box:!0,pair:!0,depth:10,z:95,under:[4]},{areas:[13,14],box:!0,depth:26,at:[787,252],move:(e,t,n)=>{e.rotation.y=n*Tn(t*15),e.scale.y=1-.65*n}},{areas:[15,16],box:!0,depth:8,z:34,at:[180,340],move:(e,t,n)=>{e.rotation.z=n*Tn(t*19)}}]}],schildkroete:[Ft(0),Vt(1,150),{at:[760,1040],move:ll(1,300,380,.45,0,.75),parts:[{areas:[3,7,8,9,10,11,12,13],solid:[7,8,9,10,11,12,13],depth:220,under:[6,14,15]},{areas:[6,16,17],solid:[6],depth:85,at:[1040,800],ink:[0],black:[0],under:[7,8],move:(e,t,n)=>{e.rotation.z=n*.12*ce(t*1.7),e.position.x-=n*90*hi(ce(t*.7)*3-2)}},{areas:[14],depth:50,z:120,at:[530,870],ink:[1],move:os(0)},{areas:[15],depth:50,z:120,at:[810,870],ink:[2],move:os(ti)},{areas:[4],depth:50,z:-120,at:[405,860],under:[14,8],move:os(ti)},{areas:[5],depth:50,z:-120,at:[925,860],under:[15,8],move:os(0)}]}],pinguin:[Ft(0),{at:[770,1100],move:(e,t,n,i)=>{e.position.set(i.x+n*260*ce(t*.7),i.y,-n*200),e.rotation.set(0,n*.7*En(t*.7)*Math.min(1,t),n*.13*ce(t*5)*Math.min(1,t)),e.scale.setScalar(1-.12*n)},parts:[{areas:[8,9,10,11,12,13,14,15,16,17,18],solid:[8,13,16,17,18],depth:200,black:[0,1],under:[6,7]},{areas:[4],depth:45,z:60,under:[8],move:(e,t,n)=>{e.position.y+=n*45*Math.max(0,ce(t*5))*Math.min(1,t)}},{areas:[5],depth:45,z:60,under:[8],move:(e,t,n)=>{e.position.y+=n*45*Math.max(0,-ce(t*5))*Math.min(1,t)}},{areas:[6],depth:32,at:[545,590],under:[8],move:(e,t,n)=>{e.rotation.z=-n*(.4+.35*ce(t*5))*Math.min(1,t)}},{areas:[7],depth:32,at:[995,590],under:[8],move:(e,t,n)=>{e.rotation.z=n*(.4+.35*ce(t*5))*Math.min(1,t)}}]},zt([19],45,(e,t,n,i)=>{let s=Math.max(0,t%3-1)/2;e.position.set(i.x,i.y+n*1300*s*(1-s),150*n),e.rotation.z=n*Tn(2*ti*hi(s))},{black:[2],stay:!0})],eule:[zt([0],110,uu,{stay:!0}),...fn(1,5).map((e)=>zt([e],22,ls(.8+e*.2),{stay:!0})),{at:[800,660],move:(e,t,n,i)=>{let s=t*.8,r=Math.min(1,t);e.position.set(i.x+n*420*ce(s),i.y+n*r*(90+60*ce(s*2)+22*ce(t*7)),-n*350*(1-En(s))),e.rotation.set(0,n*.8*ce(s),-n*.25*En(s)*r),e.scale.setScalar(1-.25*n)},parts:[{areas:[11,12,13,14,15,16,17,18,19],solid:[11,17],depth:170,ink:[0,1],black:[0,1]},{areas:[9],depth:34,z:-10,at:[590,560],under:[11],move:(e,t,n)=>{e.rotation.z=-n*(.8+.7*ce(t*7))*Math.min(1,t)}},{areas:[10],depth:34,z:-10,at:[1010,560],under:[11],move:(e,t,n)=>{e.rotation.z=n*(.8+.7*ce(t*7))*Math.min(1,t)}}]}],roboter:[Ft(0),zt([1],40,ls(1.4),{stay:!0}),{at:[800,1090],move:(e,t,n,i)=>{e.position.set(i.x+n*200*ce(t*.8),i.y,-n*250),e.rotation.y=n*.7*ce(t*1.3)},parts:[{areas:[13,14,19,20,21,22,23],box:!0,depth:120,ink:[1],under:[15]},{areas:[3,4,15,16,17,18,24,25],box:!0,depth:105,at:[800,480],ink:[0],black:[0,1],move:(e,t,n)=>{let i=Math.floor(t/1.2),s=hi(t%1.2/.35),r=[0,.7,0,-.7,0,2*ti];e.rotation.y=n*Tn(r[i%6]%(2*ti)+(r[(i+1)%6]-r[i%6]%(2*ti))*s)}},{areas:[5,6],box:!0,depth:50,at:[450,600],under:[14],move:(e,t,n)=>{e.rotation.x=n*1.1*ce(t*4)*Math.min(1,t)}},{areas:[7,8],box:!0,depth:50,at:[1150,600],under:[14],move:(e,t,n)=>{e.rotation.x=-n*1.1*ce(t*4)*Math.min(1,t)}},{areas:[9,11],box:!0,depth:60,at:[665,880],under:[14],move:(e,t,n)=>{e.rotation.x=-n*.4*ce(t*4)*Math.min(1,t)}},{areas:[10,12],box:!0,depth:60,at:[935,880],under:[14],move:(e,t,n)=>{e.rotation.x=n*.4*ce(t*4)*Math.min(1,t)}}]}],marienkaefer:[zt([1,2,3,4,5,6,7,8],40,cl(.6),{pivot:[270,260]}),{at:[800,660],move:(e,t,n,i)=>{e.position.set(i.x+n*330*ce(t*.8),i.y+n*(150*ce(t*1.3)+12*ce(t*19)),-n*420*Math.min(1,t)),e.rotation.set(-n*.6,n*.35*ce(t*.8),-n*.45*ce(t*.8+.4))},parts:[{areas:[9,10,19,20],depth:90,z:-20,ink:[0,1,2,3,4],black:[0,1,2,3],under:[11,12],dark:!0},{areas:[11,13,14,15],depth:85,z:30,at:[800,350],move:(e,t,n)=>{let i=Math.min(1,t)*n;e.rotation.z=-i*(.55+.12*ce(t*24)),e.rotation.y=-i*.35}},{areas:[12,16,17,18],depth:85,z:30,at:[800,350],move:(e,t,n)=>{let i=Math.min(1,t)*n;e.rotation.z=i*(.55+.12*ce(t*24)),e.rotation.y=i*.35}}]}],krake:[{at:[800,560],move:(e,t,n,i)=>{e.position.set(i.x+n*160*ce(t*.7),i.y+n*(50+80*ce(t*1.8)),-n*250),e.rotation.y=n*.6*ce(t*.9)},parts:[{areas:[7,8,9,10,11,12,13,14],depth:190,ink:[0],black:[0,1],move:(e,t,n)=>{let i=n*.07*ce(t*3.6);e.scale.x=1+i,e.scale.y=1-i}},...[[1,600,640,1],[2,660,665,1],[3,750,670,1],[4,1e3,640,-1],[5,940,665,-1],[6,850,670,-1]].map(([e,t,n,i],s)=>({areas:[e],depth:48,z:-20,at:[t,n],under:[7],move:(r,a,o)=>{r.rotation.z=o*i*.28*ce(a*3.6-s%3*.7)*Math.min(1,a),r.rotation.y=o*.3*ce(a*2+s)}}))]},...fn(15,19).map((e)=>zt([e],30,hu(90+e*37%70,60),{stay:!0}))],rakete:[zt([0,1,2,3],110,Si(.3,.8)),zt([4,5],80,gl,{solid:[4]}),...fn(6,11).map((e)=>zt([e],24,ls(1.2+e*.17))),{at:[800,620],move:(e,t,n,i)=>{hu(1,720)(e,420*t*t/(t+1),n,i),e.position.x=i.x,e.rotation.y=n*Tn(t*1.4)},others:[(e,t,n,i)=>{let s=t*1.1*Math.min(1,t/2);e.position.set(i.x+n*520*(En(s)-1)*.9+n*450,i.y*(1-n)+n*330*ce(s),-n*900),e.rotation.z=n*Tn(s),e.rotation.y=0,e.scale.setScalar(1-.35*n)},(e,t,n,i)=>{let r=(1700+700*t*t/(t+1.5))%3400-1700;e.position.set(i.x+n*r*.6,i.y+n*r*.8,-n*300),e.rotation.z=-n*.6435,e.scale.setScalar(1-.3*n)}],parts:[{areas:[12,13],depth:110,at:[800,935],move:(e,t,n)=>{e.scale.y=1+n*((wt.fire??0)+.18*ce(t*23)+.12*ce(t*37))}},{areas:[14,15],depth:26,z:-4},{areas:[14],depth:26,pair:!0,at:[800,800],move:(e,t,n)=>{e.rotation.y=n*e.userData.side*ti/2}},{areas:fn(16,20),depth:185,ink:[0]}]}],boot:[Ft(0),Vt(1,-170),{at:[795,960],move:ml(300,14,.07),others:[ml(420,26,.16),ml(220,40,.24),ml(560,12,.05)],parts:[{areas:fn(2,11),solid:[2,7,8,9,10,11],depth:110,cut:[12,13]}]},zt([12,13],40,(e,t,n)=>{e.scale.y=1+n*.06*ce(t*2)},{pivot:[800,1200],stay:!0})],blume:[{at:[800,1080],move:Si(.08,1.6),parts:[{areas:[1,2,3],depth:24,ink:[0,1]},{areas:fn(4,12),solid:[12],depth:80,z:30,at:[800,400],ink:[2],black:[0,1],move:(e,t,n)=>{e.rotation.z=n*.5*ce(t*1.6),e.rotation.y=n*.4*ce(t*.9)}}]},zt([13,14],60,Si(.18,2.1,1),{solid:[14],pivot:[235,1090]}),zt(fn(15,18),55,ll(-1,420,420,1.5,120,1),{ink:[3],black:[2]})],eis:[zt(fn(0,8),50,cl(.7),{solid:[0],pivot:[300,300]}),{at:[790,1090],move:hs(80,3.2,1.1),ground:[1096,260],parts:[{areas:[9],depth:26,z:-70,at:[950,480],under:[11]},{areas:[10],depth:170,at:[610,440],under:[12,13,15,16],move:ul(0)},{areas:[11],depth:170,at:[970,440],under:[12,13,15,16],move:ul(1)},{areas:[12,13],depth:185,z:26,at:[790,300],under:[14,15,16],move:ul(2)},{areas:[14],depth:58,z:26,at:[790,85],ink:[0],move:ul(3)},{areas:[15,19,20,21],depth:290},{areas:[16],depth:300,z:0},{areas:[17],depth:40},{areas:[18],depth:200}]},{at:[1370,1090],move:hs(120,4.1,.9),ground:[1096,130],parts:[{areas:[23,24,25],depth:128}]}],schneemann:[{at:[1325,1050],move:ls(1),parts:[{areas:fn(1,5),depth:90}]},{at:[700,1130],move:hs(70,3,.8),parts:[{areas:[6,7,9,10,15,16,17,18],depth:170,ink:[0,1]},{areas:[8,11,12,13,14],depth:110,z:40,at:[700,480],ink:[2],black:[0,1],move:gl}]},{at:[225,1040],move:hs(110,4.3,1),parts:[{areas:[19,20,21],depth:75}]}],formen:[zt([0,1,2],150,ls(1)),zt([3,4],110,ls(-1.2)),zt([5,6],90,cl(.9)),zt([7,8],90,ls(1.3)),zt([9,10],120,uu),zt(fn(11,17),70,cl(-.8),{pivot:[1300,860]})]},Gy=[hs(90,3,.8),ls(1.1),Si(.35,2.4),hs(60,4,1.2),gl],lp=(e,t)=>{let n=[...Gy,...ip];return n[(t+e*3)%n.length]};var On=(e)=>Math.round(e*10)/10;function P(e,t,n,i=n,s=0){let r=s*Math.PI/180,a=On(Math.cos(r)*n),o=On(Math.sin(r)*n);return`M${On(e-a)} ${On(t-o)}A${n} ${i} ${s} 1 1 ${On(e+a)} ${On(t+o)}A${n} ${i} ${s} 1 1 ${On(e-a)} ${On(t-o)}Z`}var ne=(e,t,n,i,s=0)=>s?`M${e+s} ${t}h${n-2*s}a${s} ${s} 0 0 1 ${s} ${s}v${i-2*s}a${s} ${s} 0 0 1 ${-s} ${s}h${2*s-n}a${s} ${s} 0 0 1 ${-s} ${-s}v${2*s-i}a${s} ${s} 0 0 1 ${s} ${-s}Z`:`M${e} ${t}h${n}v${i}h${-n}Z`;function cn(e,t,n,i=.5,s=5){return Array.from({length:s*2},(r,a)=>{let o=-Math.PI/2+a*Math.PI/s,l=a%2?n*i:n;return`${a?"L":"M"}${On(e+Math.cos(o)*l)} ${On(t+Math.sin(o)*l)}`}).join("")+"Z"}var qs=(e,t,n)=>`M${e} ${t+n}C${e-n*1.7} ${t-n*.1} ${e-n} ${t-n*1.2} ${e} ${t-n*.4}C${e+n} ${t-n*1.2} ${e+n*1.7} ${t-n*.1} ${e} ${t+n}Z`,Wt=(e,t,n)=>`M${e-1.5*n} ${t+.6*n}a${.6*n} ${.6*n} 0 0 1 ${.1*n} ${-1.2*n}a${.9*n} ${.9*n} 0 0 1 ${1.7*n} ${-.4*n}a${.75*n} ${.75*n} 0 0 1 ${1.1*n} ${1.6*n}Z`,ya=(e,t)=>Array.from({length:e},(n,i)=>t(i*360/e)),Ma=(e,t,n,i)=>[On(e+Math.cos(i*Math.PI/180)*n),On(t+Math.sin(i*Math.PI/180)*n)],Vy=(e)=>e.replace(/(-?[\d.]+) (-?[\d.]+)/g,(t,n,i)=>`${1600-Number(n)} ${i}`),An=(e,t,n,...i)=>[...i.map((s)=>P(s,e,t)),...i.map((s)=>P(s,e,n))],cp=["M560 590C430 640 330 620 280 540C250 490 190 520 200 580C220 720 420 780 620 690Z","M600 640C540 780 440 850 330 840C270 835 260 900 320 920C480 960 660 860 720 690Z","M700 660C690 820 640 920 560 980C510 1020 560 1080 620 1050C740 990 800 850 800 680Z"],Wy=(e,t,n,i)=>e.replace(/(-?[\d.]+) (-?[\d.]+)/g,(s,r,a)=>`${On(t+Number(r)*i)} ${On(n+Number(a)*i)}`),du=(e,t,n)=>[P(e+20*n,t-185*n,46*n),...["M-300 -70C-300 -130 -250 -145 -190 -150L-70 -155C-30 -165 0 -170 30 -165L110 -165C200 -150 290 -120 325 -75C335 -50 320 -35 295 -35L-280 -35C-295 -40 -300 -50 -300 -70Z","M-345 -245L-195 -245L-195 -205L-225 -205L-220 -145L-265 -140L-272 -205L-345 -205Z","M250 -60L370 -60L370 -22L250 -22Z","M-90 -95L240 -95L275 -62L-90 -62Z"].map((i)=>Wy(i,e,t,n)),P(e-60*n,t-112*n,32*n),...An(t-66*n,66*n,30*n,e-190*n,e+185*n)],hp=(e)=>[ne(e,730,400,170,14),ne(e+385,860,95,26,8),...An(940,60,26,e+90,e+310)],Vi={leer:{name:"Leeres Blatt",areas:[]},"leer-2":{name:"Zweites leeres Blatt",areas:[]},bagger:{name:"Bagger",areas:[P(210,200,100),"M0 1015C400 985 900 1035 1600 1000V1200H0Z","M1270 1012C1300 900 1370 850 1430 850S1560 920 1590 1002Z",ne(220,880,640,150,75),P(305,955,46),P(540,955,46),P(775,955,46),ne(430,835,220,50,10),"M230 620H510V840H200V660C200 635 210 620 230 620Z",ne(270,530,48,95,8),"M500 420H690L760 640V840H500Z","M535 462H668L718 630V690H535Z","M755 745H860V840H755Z","M775 805L985 330C1000 295 1045 285 1075 315L1100 345L1045 400L1022 388L855 830Z","M1005 330L1078 298L1218 745L1150 778Z","M1130 752L1235 728C1268 800 1255 885 1190 925L1025 905L1058 862L1112 850Z",P(812,802,24),P(1043,346,22),P(1184,756,20)],ink:["M235 690H470M235 740H470M235 790H470","M1025 905L1000 930M1080 912L1062 940M1135 919L1122 947"]},radlader:{name:"Radlader",areas:[P(1370,210,105),Wt(330,200,80),"M0 1005H1600V1200H0Z","M250 620H560V870H240C215 870 205 850 205 820V670C205 635 220 620 250 620Z","M540 400H810V870H540Z",ne(510,350,330,55,18),ne(578,440,196,210,12),"M790 690H985V870H790Z","M850 690L1160 835L1130 905L820 760Z","M1115 790L1185 765L1215 925H1420L1395 990H1160C1110 935 1095 860 1115 790Z",...An(870,138,62,370,880),ne(290,530,44,95,8)],ink:["M240 690H480M240 735H460"]},kipper:{name:"Kipplaster",areas:[P(200,190,95),Wt(1330,210,85),"M0 1005H1600V1200H0Z",ne(230,810,1150,70,10),"M250 490C330 380 440 330 520 350C600 280 720 300 770 350C860 340 930 410 960 490Z","M170 480H1020L965 800H320Z","M370 540H430L470 745H415Z","M590 540H650V745H590Z","M820 540H880L845 745H790Z","M1050 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1050Z","M1090 512H1225C1245 512 1255 522 1265 545L1310 655H1090Z",P(1368,765,25,32),...An(895,112,48,400,665,1225)],ink:["M1090 710H1150"]},mischer:{name:"Betonmischer",areas:[P(1400,190,95),Wt(330,170,75),"M0 1005H1600V1200H0Z",ne(200,810,1180,70,10),"M205 610L262 635L165 800L105 770Z",ne(850,690,90,125),"M300 700H400V815H300Z","M245 570C235 500 285 440 360 430L740 318C860 300 960 400 960 540S880 775 770 765L400 745C315 735 255 660 245 570Z","M470 398L560 371C640 500 650 640 600 756L515 751C560 630 550 510 470 398Z","M700 330L775 316C875 450 885 640 800 764L725 761C795 620 795 470 700 330Z","M170 370H330L300 490H215Z","M1050 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1050Z","M1090 512H1225C1245 512 1255 522 1265 545L1310 655H1090Z",P(1368,765,25,32),...An(895,112,48,380,640,1225)],ink:["M1090 710H1150"]},kran:{name:"Kran",areas:[P(1400,130,80),Wt(260,640,85),"M0 1010C400 980 1000 1030 1600 1000V1200H0Z",ne(520,940,300,90,12),ne(620,330,100,612),"M635 250L670 90L705 250Z","M250 250H1500L1470 330H250Z",ne(270,328,150,140,10),ne(722,328,125,130,14),ne(752,352,72,62,8),ne(1130,690,210,180,8),"M1165 640H1305L1290 692H1180Z",ne(1040,880,400,145),ne(1090,920,80,105),ne(1240,920,130,60)],ink:["M620 440L720 540L620 640L720 740L620 840L720 940M620 540H720M620 640H720M620 740H720M620 840H720","M340 330L420 250L500 330L580 250L660 330L740 250L820 330L900 250L980 330L1060 250L1140 330L1220 250L1300 330L1380 250L1450 330M670 90L1200 250M670 90L330 250","M1235 330V640","M1130 750H1340M1130 810H1340M1200 690V750M1270 750V810M1200 810V870"]},walze:{name:"Straßenwalze",areas:[P(220,190,95),Wt(1280,230,90),"M0 1005H1600V1200H0Z",ne(400,360,36,290),ne(720,360,36,260),ne(340,310,470,62,22),"M480 480C480 460 540 460 545 480L560 580H650V650H480Z","M300 640H700L770 590H1000C1040 590 1060 620 1060 660V860H300Z",ne(820,640,180,90,10),...An(850,155,68,430),P(1100,835,172),P(1100,835,110),P(1100,835,44),ne(1010,490,40,105,8)],ink:["M850 640V730M890 640V730M930 640V730M970 640V730","M640 560L690 510M665 485L715 535"]},traktor:{name:"Traktor",areas:[P(1370,200,110),"M0 760C300 640 600 740 900 690S1400 640 1600 720V1010H0Z","M0 1005H1600V1200H0Z","M420 330H740L770 600V820H400V560Z",ne(370,280,420,58,20),"M455 375H700L722 590H440Z","M755 560H1170C1220 560 1245 590 1245 640V820H755Z",ne(1190,620,56,150,8),ne(1010,400,42,162,8),P(1140,620,26),"M830 640H1080V730H830Z",P(470,800,208),P(1120,885,122),P(470,800,105),P(1120,885,55),P(470,800,34)],ink:["M870 640V730M920 640V730M970 640V730M1020 640V730"]},feuerwehr:{name:"Feuerwehrauto",areas:[Wt(320,180,80),P(1390,180,90),"M0 1005H1600V1200H0Z","M160 390H1060V460H160Z","M150 480H1020V880H150Z",ne(200,530,220,200,10),ne(460,530,220,200,10),ne(720,530,220,200,10),ne(150,770,870,56),"M1010 480H1290C1330 480 1350 500 1365 540L1410 700V880H1010Z","M1050 525H1160V680H1050Z","M1195 525H1285C1305 525 1315 535 1322 555L1362 680H1195Z","M1130 480V440C1130 415 1230 415 1230 440V480Z",P(1372,770,26,32),...An(890,118,50,370,1190)],ink:["M230 390V460M300 390V460M370 390V460M440 390V460M510 390V460M580 390V460M650 390V460M720 390V460M790 390V460M860 390V460M930 390V460M1000 390V460","M200 580H420M200 630H420M200 680H420M460 580H680M460 630H680M460 680H680M720 580H940M720 630H940M720 680H940"]},zug:{name:"Dampflok",areas:[P(1400,190,100),"M0 800C300 690 700 780 1000 740S1400 700 1600 780V1000H0Z",ne(-20,1e3,1640,44),"M0 1044H1600V1200H0Z","M1010 330H1150L1115 520H1045Z","M780 520C780 430 900 430 900 520Z",ne(540,510,680,270,60),ne(660,510,50,270),ne(950,510,50,270),ne(250,330,320,450),ne(205,270,410,66,24),ne(310,390,200,170,14),ne(230,775,1020,80,10),"M1240 790H1320L1420 985H1240Z",P(1225,645,34,62),...An(870,130,58,400,700),...An(910,90,38,960,1155)],ink:["M1275 800V985M1320 830V985M1365 890V985"]},flugzeug:{name:"Flugzeug",areas:[P(220,210,110),Wt(1330,260,95),Wt(330,960,95),Wt(1180,1030,80),"M330 560L200 330H320L500 540Z","M240 560C360 510 700 480 1000 480C1220 480 1380 540 1400 620C1390 700 1220 740 1000 740C700 740 380 700 240 560Z","M1180 497C1290 515 1370 560 1396 605H1230C1200 605 1180 590 1180 560Z","M270 575L150 640H290L420 620Z",P(560,595,34),P(690,590,34),P(820,587,34),P(950,586,34),P(1080,588,34),"M940 650L640 900H780L1090 660Z",P(1405,620,32),P(1418,510,22,85),P(1418,730,22,85)],ink:["M1250 690C1290 690 1320 675 1335 655"]},rennwagen:{name:"Rennwagen",areas:[P(230,200,100),Wt(1290,230,95),"M0 1005H1600V1200H0Z",P(740,610,92),"M752 560H824C838 590 838 625 826 652H752Z","M170 830C170 740 230 700 330 695L560 680C620 660 690 650 760 655L900 660C1100 690 1300 750 1450 850C1465 880 1450 910 1420 910H230C190 910 170 880 170 830Z","M90 500H380V575H325L335 700H240L230 575H90Z",ne(1310,880,220,54,16),"M620 790H1240C1300 810 1350 835 1385 862H620Z",P(500,790,66),"M900 662C1000 675 1090 700 1170 735L960 740Z",...An(865,140,64,335,1130)],ink:["M485 770L505 752V828"]},rennen:{name:"Autorennen",areas:[P(1440,120,75),Wt(230,130,60),ne(0,290,1600,130),ne(0,420,1600,780),"M610 60H630V330H610Z","M630 65C690 40 740 95 800 70V190C740 215 690 160 630 185Z","M1060 60H1080V330H1060Z","M1080 65C1140 40 1190 95 1250 70V190C1190 215 1140 160 1080 185Z",...du(430,670,1),...du(1110,880,1.05),...du(480,1130,1.1)]},polizei:{name:"Polizeiauto",areas:[P(230,200,100),Wt(1280,200,90),"M0 1005H1600V1200H0Z",ne(660,385,80,60,12),ne(745,385,80,60,12),"M170 880C160 770 190 700 310 680L450 650L590 475C610 450 640 435 680 435H920C965 435 1000 450 1030 480L1200 655C1340 670 1430 715 1440 880Z","M530 640L640 500C650 488 665 482 680 482H755V640Z","M800 640V482H915C945 482 970 490 990 510L1120 640Z","M168 770H1425C1436 800 1440 840 1440 880H170C166 840 164 800 168 770Z",cn(780,715,48),P(1375,740,34,26),P(205,740,22,34),...An(880,126,56,440,1170)],ink:["M778 482V860","M830 690H890"]},krankenwagen:{name:"Krankenwagen",areas:[P(220,170,90),Wt(1340,220,85),"M0 1005H1600V1200H0Z",ne(800,285,130,70,14),"M150 370C150 350 160 340 180 340H980V880H150Z","M980 450H1190C1235 450 1260 470 1280 510L1355 675C1405 690 1425 715 1425 765V880H980Z","M1030 500H1180C1205 500 1220 510 1230 532L1290 665H1030Z",ne(150,740,830,60),"M530 420H620V505H705V595H620V680H530V595H445V505H530Z",ne(220,420,150,130,16),ne(770,420,150,130,16),P(1380,775,26,32),...An(885,122,54,400,1180)],ink:["M1030 725H1090"]},bus:{name:"Bus",areas:[P(200,160,85),Wt(1290,160,75),"M0 1005H1600V1200H0Z","M130 380C130 330 160 300 210 300H1340C1400 300 1430 330 1440 390L1470 700V880H130Z",ne(190,370,190,190,20),ne(415,370,190,190,20),ne(640,370,190,190,20),ne(865,370,190,190,20),ne(1100,370,140,470,16),"M1285 370H1385L1412 610H1285Z","M130 640H1100V720H130Z",P(1430,780,26,34),P(150,790,20,34),...An(885,122,54,420,930)],ink:["M1170 370V840"]},motorrad:{name:"Motorrad",areas:[P(230,200,100),Wt(1330,210,85),"M0 1005H1600V1200H0Z",P(380,850,155),P(1210,850,155),P(380,850,88),P(1210,850,88),"M970 540L1020 520L1240 845L1190 865Z",ne(300,860,470,50,22),"M480 690L960 640L900 850L780 930H640L540 850L390 870L370 830Z",P(740,800,82),"M270 640C330 600 440 620 560 660H680L660 730H440C360 730 300 700 270 640Z","M640 660C680 560 830 530 950 570L1000 660L900 730H700Z",P(1050,600,52),"M560 660C520 520 580 400 690 365L790 400C810 490 770 580 690 665Z","M700 430L765 410L880 500L1000 490L1005 540L865 560L715 500Z","M560 640H700L830 740L780 900H850V940H700V900L725 765L570 725Z",P(745,280,102),"M765 230H845C856 265 855 300 842 335H765Z"]},monstertruck:{name:"Monstertruck",areas:[P(210,180,95),Wt(1360,190,80),"M0 1005H1600V1200H0Z",ne(330,640,900,70,16),"M150 460C150 440 165 430 185 430H590L690 270C700 255 715 250 735 250H960C985 250 1000 260 1015 280L1130 435C1290 445 1420 480 1430 560V660H150Z","M655 430L735 300H825V430Z","M870 430V300H950L1045 430Z","M180 600C300 480 360 600 470 510C520 600 640 480 720 560C800 500 900 520 1040 560C900 590 800 640 700 610C600 650 500 610 420 630C330 610 260 640 180 600Z",P(1390,560,28,34),ne(300,330,34,100),...An(790,215,96,420,1150)],ink:["M850 450V640","M890 480H940"]},muellauto:{name:"Müllauto",areas:[P(1410,190,90),Wt(1130,170,65),"M0 1005H1600V1200H0Z",ne(200,810,1180,70,10),"M330 330C330 290 360 270 400 270H980V810H330Z","M330 290L330 810H170L110 730V480L230 330C260 300 290 290 330 290Z",ne(395,340,520,70,12),"M150 520L270 480V640H150Z",qs(655,590,100),"M1020 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1020Z","M1070 512H1225C1245 512 1255 522 1265 545L1310 655H1070Z",P(1368,765,25,32),ne(1090,420,90,50,12),...An(895,112,48,420,680,1215)],ink:["M1070 710H1130"]},gueterzug:{name:"Güterzug",areas:[P(230,180,95),Wt(800,210,90),"M0 700C260 560 500 640 800 600S1300 540 1600 640V1000H0Z",ne(-20,1e3,1640,44),"M0 1044H1600V1200H0Z",P(170,700,72),P(290,680,84),P(410,700,70),...hp(90),ne(610,560,110,200,10),ne(735,600,110,160,10),ne(860,540,110,220,10),...hp(590),"M1340 560H1430L1415 690H1355Z",ne(1240,670,260,200,44),ne(1090,510,180,370),ne(1065,460,230,60,22),ne(1125,565,110,110,12),ne(1080,855,440,44,10),"M1490 890H1540L1590 985H1500Z",P(1498,750,24,40),...An(935,65,28,1170,1300,1430)]},hubschrauber:{name:"Hubschrauber",areas:[P(1400,190,95),Wt(1e3,120,60),Wt(1280,1010,95),Wt(300,1050,75),ne(420,880,720,40,20),ne(560,800,34,90),ne(920,800,34,90),ne(765,270,44,120),"M620 500L160 440L130 330H210L280 420L700 430Z","M480 600C480 450 620 380 800 380C1000 380 1130 480 1150 640C1160 760 1060 820 900 820H700C560 820 480 730 480 600Z","M880 440C1010 450 1090 530 1100 650H880Z",ne(620,470,190,160,24),"M500 690H1140C1120 730 1100 755 1070 775H545C525 750 510 725 500 690Z","M300 230H1275C1295 230 1295 275 1275 275H300C280 275 280 230 300 230Z",P(787,252,40),"M155 330L175 200C185 190 200 195 200 210L190 335L215 470C210 485 195 485 185 475Z",P(180,340,26)]},schildkroete:{name:"Schildkröte",areas:[P(1370,200,105),Wt(300,220,85),"M0 1000C300 970 900 1020 1600 985V1200H0Z","M190 830L60 880L200 900Z",ne(330,830,150,200,60),ne(850,830,150,200,60),"M1000 780C1060 640 1090 520 1220 500C1360 490 1430 580 1410 680C1390 780 1260 800 1190 800C1150 860 1080 900 1000 890Z","M170 860C180 580 380 390 620 390S1060 580 1070 860Z","M140 830H1100C1130 830 1130 910 1100 910H140C110 910 110 830 140 830Z","M530 480H710L780 620L710 760H530L460 620Z","M480 455L500 485L425 620H255C300 540 380 480 480 455Z","M760 455L740 485L815 620H985C940 540 860 480 760 455Z","M425 655L500 790V820H200C205 760 220 700 240 655Z","M815 655L740 790V820H1040C1035 760 1020 700 1000 655Z",ne(450,850,160,210,60),ne(730,850,160,210,60),P(1280,600,42),P(1210,690,28,20)],ink:["M1290 710C1330 720 1360 710 1385 690","M490 1030V1055M530 1035V1058M570 1030V1055","M770 1030V1055M810 1035V1058M850 1030V1055"],black:[P(1292,602,20)]},pinguin:{name:"Pinguin",areas:[P(270,220,95),"M0 960C300 900 600 980 900 940S1400 910 1600 960V1200H0Z","M1130 940L1240 620L1330 740L1420 560L1560 930Z","M1175 810L1240 620L1310 713L1270 780L1230 750Z",P(650,1085,125,48),P(890,1085,125,48),"M530 560C420 620 350 760 380 880C450 860 530 780 560 700Z","M1010 560C1120 620 1190 760 1160 880C1090 860 1010 780 980 700Z","M770 200C930 200 1010 310 1010 450C1060 560 1080 700 1060 850C1040 1010 930 1080 770 1080S500 1010 480 850C460 700 480 560 530 450C530 310 610 200 770 200Z","M770 560C900 560 970 680 960 830C950 970 880 1040 770 1040S590 970 580 830C570 680 640 560 770 560Z","M770 345C800 270 940 280 940 400C940 490 860 520 770 520S600 490 600 400C600 280 740 270 770 345Z",P(695,385,40,46),P(845,385,40,46),"M700 445H840L770 515Z","M530 510C650 570 890 570 1010 510L1030 590C880 650 660 650 510 590Z","M870 590L960 565L1010 790L910 810Z","M590 260C600 130 680 90 770 90S940 130 950 260Z",ne(560,230,420,66,32),P(770,80,48),"M120 1090C200 1000 330 1000 400 1080L460 1030V1150L400 1105C330 1180 200 1175 120 1090Z"],black:[P(702,392,19),P(838,392,19),P(190,1075,12)]},eule:{name:"Eule",areas:[P(1350,230,130),cn(230,180,55),cn(480,100,38),cn(1130,110,34),cn(1480,520,40),cn(150,560,36),"M-20 960C400 920 1000 980 1620 930V1030C1000 1070 400 1020 -20 1050Z","M1250 940C1290 820 1400 780 1500 800C1480 900 1390 960 1250 940Z","M150 1040C180 1130 280 1170 380 1140C350 1060 260 1020 150 1040Z","M560 520C400 540 280 700 330 920C450 900 560 820 610 700Z","M1040 520C1200 540 1320 700 1270 920C1150 900 1040 820 990 700Z","M800 270C900 270 980 240 1060 150C1100 260 1080 340 1070 420C1130 600 1100 940 800 960C500 940 470 600 530 420C520 340 500 260 540 150C620 240 700 270 800 270Z","M800 600C920 600 980 700 960 800C940 890 880 930 800 930S660 890 640 800C620 700 680 600 800 600Z",P(670,440,130),P(930,440,130),P(670,440,78),P(930,440,78),"M750 510H850L800 620Z",P(690,960,70,34),P(910,960,70,34)],ink:["M710 700C730 730 770 730 790 700C810 730 850 730 870 700","M700 790C725 820 770 820 795 790C815 820 865 820 890 790"],black:[P(680,445,38),P(920,445,38)]},roboter:{name:"Roboter",areas:[P(230,230,110),cn(1370,250,95),"M0 1030H1600V1200H0Z",ne(785,90,30,130),P(800,85,46),"M500 560H410C350 560 320 600 320 650V790H400V670C400 650 410 640 430 640H500Z",P(360,830,68),"M1100 560H1190C1250 560 1280 600 1280 650V790H1200V670C1200 650 1190 640 1170 640H1100Z",P(1240,830,68),ne(610,880,110,160),ne(880,880,110,160),ne(560,1010,190,80,34),ne(850,1010,190,80,34),ne(740,460,120,80),ne(490,520,620,380,50),ne(580,200,440,280,60),P(700,320,62),P(900,320,62),ne(690,405,220,42,16),ne(560,590,250,170,24),P(900,640,44),P(1010,640,44),qs(955,770,58),ne(560,800,250,50,20),ne(535,280,46,120,12),ne(1019,280,46,120,12)],ink:["M745 405V447M800 405V447M855 405V447","M590 690L640 640L690 710L740 630L780 680"],black:[P(705,325,26),P(895,325,26)]},marienkaefer:{name:"Marienkäfer",areas:["M0 1040C300 960 600 1080 900 1010S1400 980 1600 1040V1200H0Z",P(270,260,70),...ya(6,(e)=>P(...Ma(270,260,105,e),52)),P(270,260,58),P(800,660,300,330),"M620 380C600 230 700 170 800 170S1000 230 980 380C900 330 700 330 620 380Z","M795 345C520 350 430 580 470 760C510 920 680 1000 795 1000Z","M805 345C1080 350 1170 580 1130 760C1090 920 920 1000 805 1000Z",P(650,500,58),P(570,700,58),P(700,850,58),P(950,500,58),P(1030,700,58),P(900,850,58),P(725,265,34,42),P(875,265,34,42)],ink:["M730 180C710 110 660 80 610 80","M870 180C890 110 940 80 990 80","M750 325C775 345 825 345 850 325","M490 540L360 480L310 510M462 700H320L280 740M520 850L400 920L390 970","M1110 540L1240 480L1290 510M1138 700H1280L1320 740M1080 850L1200 920L1210 970"],black:[P(610,80,16),P(990,80,16),P(730,272,15),P(870,272,15)]},krake:{name:"Krake",areas:["M0 1090C300 1040 600 1120 900 1080S1400 1050 1600 1100V1200H0Z",...cp,...cp.map(Vy),"M800 150C1020 150 1110 320 1080 510C1065 640 1000 710 800 710S535 640 520 510C490 320 580 150 800 150Z",P(690,430,72,84),P(910,430,72,84),P(620,560,36,24),P(980,560,36,24),P(700,260,38),P(810,225,28),P(900,280,34),P(180,330,44),P(260,200,28),P(1410,300,48),P(1330,170,26),P(1450,160,20)],ink:["M730 580C760 630 840 630 870 580"],black:[P(700,445,32),P(900,445,32)]},fisch:{name:"Fisch",areas:["M0 1040C260 960 460 1090 800 1030S1340 970 1600 1050V1200H0Z","M180 1090C120 960 240 900 180 760C300 880 220 960 270 1090Z","M1390 1090C1330 950 1450 860 1400 700C1530 850 1440 950 1490 1090Z","M1080 600C1220 470 1330 380 1430 350C1390 500 1390 700 1430 850C1330 820 1220 730 1080 600Z","M560 370C640 220 860 190 990 260C950 330 960 390 1000 450Z","M640 820C680 930 800 970 890 930C860 870 870 830 900 780Z","M240 600C360 360 640 310 840 370C980 410 1100 510 1170 600C1100 690 980 790 840 830C640 890 360 840 240 600Z","M800 361C850 520 850 680 800 841L840 830C980 790 1100 690 1170 600C1100 510 980 410 840 370Z","M960 420C1000 540 1000 660 960 780C1050 730 1120 670 1170 600C1120 530 1050 470 960 420Z","M240 600C290 500 360 440 440 400C530 520 530 690 440 800C360 760 290 700 240 600Z","M590 610C660 520 760 540 780 620C760 710 660 720 590 610Z",P(385,545,48),P(190,330,42),P(270,210,30),P(160,130,22),P(1240,180,34),P(1330,100,22)],ink:["M262 640C310 670 350 668 385 640"],black:[P(375,548,20)]},schmetterling:{name:"Schmetterling",areas:["M780 560C700 300 430 90 220 180C60 260 160 600 400 640C560 660 700 620 780 560Z","M820 560C900 300 1170 90 1380 180C1540 260 1440 600 1200 640C1040 660 900 620 820 560Z","M780 610C640 620 380 700 340 880C310 1060 520 1120 640 1020C730 940 780 760 780 610Z","M820 610C960 620 1220 700 1260 880C1290 1060 1080 1120 960 1020C870 940 820 760 820 610Z",P(360,350,105,90,30),P(1240,350,105,90,-30),P(570,470,70,50,35),P(1030,470,70,50,-35),qs(520,880,75),qs(1080,880,75),P(660,740,44),P(940,740,44),"M800 440C860 440 862 560 852 700C842 860 826 980 800 1010C774 980 758 860 748 700C738 560 740 440 800 440Z","M752 600H848L853 700H747Z","M753 800H847L836 890H764Z",P(800,380,88)],ink:["M760 304C740 200 690 140 620 130","M840 304C860 200 910 140 980 130","M762 405C785 435 815 435 838 405"],black:[P(618,130,17),P(982,130,17),P(768,365,12),P(832,365,12)]},katze:{name:"Katze",areas:["M0 1000H1600V1200H0Z","M1060 960C1300 1000 1440 860 1390 690C1360 590 1250 600 1260 690C1275 790 1200 850 1040 820Z","M560 1080C500 880 580 660 800 660S1100 880 1040 1080Z",P(800,930,130,150),"M480 430C440 270 450 150 480 100C580 130 660 200 700 270Z","M1120 430C1160 270 1150 150 1120 100C1020 130 940 200 900 270Z","M520 330C505 250 505 200 515 170C570 195 610 235 635 275Z","M1080 330C1095 250 1095 200 1085 170C1030 195 990 235 965 275Z","M800 220C1010 220 1150 340 1150 490C1150 650 1000 750 800 750S450 650 450 490C450 340 590 220 800 220Z","M750 223C770 290 780 320 800 350C820 320 830 290 850 223Z",P(650,460,62,72),P(950,460,62,72),"M755 555H845C845 595 820 610 800 615C780 610 755 595 755 555Z",P(660,1080,110,62),P(940,1080,110,62),P(250,990,120),"M150 925C220 950 300 1020 330 1080L275 1107C250 1040 190 980 130 985Z"],ink:["M800 615V650C780 690 720 690 700 655M800 650C820 690 880 690 900 655","M600 590L400 560M600 625L410 650M1000 590L1200 560M1000 625L1190 650","M630 1060V1100M690 1060V1100M910 1060V1100M970 1060V1100"],black:[P(655,468,26,44),P(945,468,26,44)]},dino:{name:"Dinosaurier",areas:[P(1330,210,100),"M0 960C300 880 620 940 900 930S1400 880 1600 950V1200H0Z","M560 620L590 480L690 560Z","M680 560L740 410L830 520Z","M820 520L910 390L980 520Z","M970 520L1080 430L1110 570Z","M1100 570L1210 520L1210 660Z",ne(620,820,120,250,40),ne(980,820,120,250,40),"M330 220C430 190 530 250 530 360C530 500 540 560 600 580C760 480 1000 480 1130 610C1220 700 1330 790 1500 770C1420 900 1240 930 1120 890C960 960 720 960 580 880C430 800 390 660 390 480C300 500 190 470 180 390C170 300 250 240 330 220Z","M610 860C740 930 960 930 1090 860C1020 800 960 780 850 780S690 800 610 860Z",ne(500,830,130,260,40),ne(860,840,130,250,40),P(720,650,52),P(870,620,60),P(1010,690,48),P(375,310,38),"M170 1130C120 1010 150 930 210 860C270 930 300 1010 250 1130Z"],ink:["M205 415C260 435 310 430 350 405","M210 900V1130","M530 1060V1090M565 1060V1090M600 1060V1090","M890 1060V1090M925 1060V1090M960 1060V1090"],black:[P(368,314,17),P(228,335,8)]},haus:{name:"Haus",areas:[P(1390,200,110),Wt(330,220,90),"M0 900C360 820 700 880 1000 860S1420 840 1600 900V1200H0Z",ne(1e3,230,100,240),ne(480,540,700,480),"M400 560L830 200L1260 560Z",P(830,420,62),ne(740,720,180,300,20),ne(550,640,140,150),ne(970,640,140,150),ne(225,780,70,260),"M260 380C400 380 440 520 400 600C470 700 400 830 260 830S50 700 120 600C80 520 120 380 260 380Z",P(190,600,34),P(310,540,34),P(290,710,34),"M740 1020H920L1010 1200H650Z",...ya(5,(e)=>P(...Ma(1370,960,48,e),34)),P(1370,960,30)],ink:["M620 640V790M550 715H690M1040 640V790M970 715H1110","M1370 1042V1160M1370 1120C1400 1080 1430 1080 1450 1090C1440 1120 1410 1140 1370 1120"],black:[P(885,870,13)]},auto:{name:"Auto",areas:[P(230,220,100),Wt(1150,210,100),"M0 760C260 560 520 720 760 700S1300 560 1600 740V900H0Z",ne(0,900,1600,300),ne(120,1060,220,40),ne(520,1060,220,40),ne(920,1060,220,40),ne(1320,1060,220,40),"M420 640L560 400C575 375 600 360 640 360H960C1000 360 1020 375 1040 400L1180 640Z","M510 630L620 440H770V630Z","M820 630V440H970L1080 630Z","M240 880C220 740 260 650 400 630H1180C1310 650 1390 700 1390 880Z","M240 880H1390V800H236Z",P(1330,735,40,46),P(275,735,26,42),P(500,890,130),P(1130,890,130),cn(500,890,78),cn(1130,890,78),cn(700,725,52)],ink:["M795 640V800","M850 700H910"]},rakete:{name:"Rakete",areas:[P(280,290,150),P(230,240,34),P(340,330,44),P(250,370,24),P(1330,850,130),"M1130 905C1090 870 1180 820 1330 790S1590 770 1560 820S1480 890 1330 920S1160 940 1130 905Z",cn(1240,230,80),cn(1450,440,48),cn(200,720,56),cn(420,1010,70),cn(1130,1080,44),cn(560,140,40),"M700 940C640 1040 720 1090 800 1180C880 1090 960 1040 900 940Z","M745 940C720 1000 760 1040 800 1090C840 1040 880 1000 855 940Z","M640 640C520 700 480 820 490 960L680 890Z","M960 640C1080 700 1120 820 1110 960L920 890Z","M800 90C960 230 1000 420 980 620C970 740 940 850 900 930H700C660 850 630 740 620 620C600 420 640 230 800 90Z","M800 90C880 160 930 245 957 330H643C670 245 720 160 800 90Z",P(800,480,95),P(800,480,62),"M622 660H978C972 710 962 750 950 790H650C638 750 628 710 622 660Z"],ink:["M800 830V930"]},boot:{name:"Segelboot",areas:[P(240,230,115),Wt(1280,250,95),"M770 150V760H730V150Z","M790 180C1010 330 1130 520 1160 740H790Z","M710 270C560 400 460 560 430 740H710Z","M790 560H1109C1130 610 1150 670 1160 740H790Z","M750 60L890 110L750 160Z","M300 790H1290C1250 930 1160 1010 1080 1040H500C410 1010 330 930 300 790Z","M300 790H1290C1280 825 1268 855 1254 880H334C318 855 308 825 300 790Z",P(560,955,40),P(790,955,40),P(1020,955,40),"M0 980C130 920 200 920 320 980S520 1040 640 980S840 920 960 980S1160 1040 1280 980S1480 920 1600 980V1200H0Z","M0 1100C130 1050 200 1050 320 1100S520 1150 640 1100S840 1050 960 1100S1160 1150 1280 1100S1480 1050 1600 1100V1200H0Z"],ink:["M1240 520C1280 470 1320 470 1350 510C1380 470 1420 470 1460 520"]},blume:{name:"Blume",areas:["M0 1030C300 950 700 1010 1000 990S1400 960 1600 1030V1200H0Z","M780 640H820C830 800 830 950 825 1080H775C770 950 770 800 780 640Z","M780 930C660 760 480 760 380 800C440 940 620 1010 780 930Z","M820 860C940 690 1120 690 1220 730C1160 870 980 940 820 860Z",...ya(8,(e)=>P(...Ma(800,400,205,e),125,82,e)),P(800,400,125),"M210 1090C190 980 200 900 230 850H260C250 920 250 1000 260 1090Z","M120 700C160 720 190 710 235 640C280 710 310 720 350 700C370 830 320 880 235 880S100 830 120 700Z",P(1370,560,92,60,-20),P(1350,490,70,42,60),P(1290,580,46),"M1370 505L1420 525L1405 620L1350 615Z"],ink:["M770 920C650 850 540 820 450 820","M830 850C950 780 1060 750 1150 750","M765 430C785 455 815 455 835 430","M1262 545C1240 510 1220 505 1200 510M1285 535C1275 500 1260 485 1240 480"],black:[P(762,385,13),P(838,385,13),P(1278,575,8)]},eis:{name:"Eisbecher",areas:[P(300,300,90),...ya(8,(e)=>P(...Ma(300,300,150,e),44,22,e)),"M1010 60L1080 85L960 480L890 460Z",P(610,440,175),P(970,440,175),P(790,300,185),"M605 300C610 150 700 100 790 100S970 150 975 300C955 350 915 350 900 305C885 380 825 380 805 315C785 370 725 370 710 310C690 350 625 350 605 300Z",P(790,85,58),"M400 520H1180C1160 740 1020 850 790 850S420 740 400 520Z","M370 480H1210V560H370Z","M750 845H830V1010H750Z","M560 1090C580 1020 690 1000 790 1000S1000 1020 1020 1090Z",qs(790,690,70),P(600,660,34),P(980,660,34),ne(0,1090,1600,110),"M1240 1090C1230 1000 1290 950 1370 950S1510 1000 1500 1090Z","M1240 1020C1210 930 1300 860 1370 860S1530 930 1500 1020C1470 1050 1440 1050 1420 1020C1400 1050 1340 1050 1320 1020C1300 1050 1270 1050 1240 1020Z",P(1370,840,34)],ink:["M795 32C800 0 830 -10 860 -10"]},schneemann:{name:"Schneemann",areas:["M0 940C300 860 600 930 900 910S1350 880 1600 940V1200H0Z",ne(1290,900,70,150),"M1325 480L1530 920H1120Z","M1325 330L1490 680H1160Z","M1325 200L1440 450H1210Z",cn(1325,190,56),P(700,910,245,225),P(700,600,180,165),P(700,370,135),"M560 470C650 520 750 520 840 470L860 540C750 590 650 590 540 540Z","M780 545L870 520L920 720L830 740Z","M590 110H810V270H590Z","M590 215H810V270H590Z",ne(520,260,360,48,20),"M700 370L870 405L700 425Z",P(700,640,22),P(700,720,22),P(700,850,26),P(700,960,26),ne(130,850,190,190),"M205 850H245V1040H205Z","M225 850C160 850 130 790 170 770S225 810 225 850C225 810 240 750 280 770S290 850 225 850Z"],ink:["M545 560L350 420M430 478L410 390M430 478L340 480","M865 560L1060 430M975 487L1000 400M975 487L1065 495","M640 440C670 475 730 475 750 450"],black:[P(652,350,15),P(748,350,15)]},formen:{name:"Formen",areas:[P(300,310,200),P(300,310,125),P(300,310,55),ne(600,110,400,400,40),ne(700,210,200,200,24),cn(1300,320,230),cn(1300,325,105),"M300 640L530 1060H70Z","M300 800L400 990H200Z",qs(800,860,210),qs(800,850,95),...ya(6,(e)=>P(...Ma(1300,860,135,e),85)),P(1300,860,70)]}};var gu=vt/2-1005,Xy=.33,up=5600,fu=2050,pu=520;function mu(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"));let s=new Os(i);return s.colorSpace=Ds,s.anisotropy=8,s}var pn=(e,t,n,i,s,r)=>{e.fillStyle=t,e.fillRect(n,i,s,r)},qy={road(e){pn(e,"#50545e",0,0,256,256),pn(e,"#f4f1e8",10,0,8,256),pn(e,"#f4f1e8",238,0,8,256),pn(e,"#f4f1e8",124,50,8,156)},race(e){pn(e,"#474b55",0,0,256,256);for(let t of[0,238])for(let n=0;n<4;n++)pn(e,n%2?"#f7f4ec":"#d8322c",t,n*64,18,64);for(let t of[88,164])pn(e,"#c9ccd2",t,70,4,116)},dirt(e){pn(e,"#b98a5a",0,0,256,256),pn(e,"#a27547",40,0,52,256),pn(e,"#a27547",164,0,52,256);for(let t=0;t<40;t++)pn(e,t%2?"#cda274":"#94683d",t*71%250,t*113%250,6,6)},rail(e){pn(e,"#a89c8e",0,0,256,256);for(let t=0;t<60;t++)pn(e,t%2?"#bdb2a5":"#8f8478",t*71%250,t*113%250,8,8);for(let t=0;t<4;t++)pn(e,"#7a5233",14,16+t*64,228,30);for(let t of[52,192])pn(e,"#59606b",t,0,12,256),pn(e,"#dfe4ea",t+3,0,5,256)}};class _u{track;group=new Bt;grow=[];fade=[];bare;constructor(e,t,n,i,s=!1){this.track=e;this.group.position.y=gu,this.ground(n,i),this.bare=s;let r=t==="rail"?e.width*.68:e.width,a=Math.max(1,Math.round(e.len/r));if(s){this.trees(r),this.group.traverse((c)=>{c.frustumCulled=!1});return}let o=mu(256,256,qy[t]);o.wrapS=o.wrapT=xo,this.layer(new St(this.ribbon(r,a),new Dt({map:o,side:gn,specular:526344})),2);let l=this.sides(r);if(l)this.layer(new St(l,new Dt({color:e.bank?10254930:12173e3,side:gn,specular:0})),1);if(t==="race")this.line(r);if(!e.bank)this.pillars(r);this.trees(r),this.group.traverse((c)=>{c.frustumCulled=!1})}layer(e,t){let n=e.material;n.transparent=!0,e.renderOrder=t-10,e.receiveShadow=!0,this.fade.push(n),this.group.add(e)}ground(e,[t,n,i,s]){let r=mu(i,s,(o)=>{o.drawImage(e,t,n,i,s,0,0,i,s);let l=o.getImageData(0,0,i,s).data,c=0,h=0;for(let u=0;u<l.length;u+=164)if(h++,Math.min(l[u],l[u+1],l[u+2])>238)c++;if(c>h*.75)o.globalCompositeOperation="multiply",pn(o,"#a9d67c",0,0,i,s)});r.wrapS=r.wrapT=yo,r.repeat.set(up/i,(fu+pu)/s/1.4);let a=new St(new ns(up,fu+pu),new Dt({map:r,specular:0}));a.rotation.x=-Math.PI/2,a.position.z=(pu-fu)/2,this.layer(a,0)}edges(e){let t=this.track.points,n=t.length-1;return t.map((i,s)=>{let r=t[s<n?s+1:this.track.loop?1:n],a=t[s>0?s-1:this.track.loop?n-1:0],o=r.x-a.x,l=r.z-a.z,c=Math.hypot(o,l)*2/e;return{l:[i.x+l/c,i.z-o/c],r:[i.x-l/c,i.z+o/c],h:i.h+2}})}ribbon(e,t){let n=[],i=[],s=[],r=[],a=this.edges(e);return a.forEach(({l:o,r:l,h:c},h)=>{if(n.push(o[0],c,o[1],l[0],c,l[1]),i.push(0,h/(a.length-1)*t,1,h/(a.length-1)*t),s.push(0,1,0,0,1,0),h){let u=h*2;r.push(u-2,u-1,u,u-1,u+1,u)}}),dp(n,s,r,i)}sides(e){let t=[],n=[],i=[],s=this.edges(e),{bank:r}=this.track;for(let a of["l","r"])s.forEach((o,l)=>{let c=s[l+1];if(!c||Math.max(o.h,c.h)<5)return;let h=t.length/3,u=(d)=>r?0:Math.max(0,d-34);t.push(o[a][0],o.h-1,o[a][1],c[a][0],c.h-1,c[a][1],o[a][0],u(o.h),o[a][1],c[a][0],u(c.h),c[a][1]);for(let d=0;d<4;d++)n.push(0,.3,.95);i.push(h,h+2,h+1,h+1,h+2,h+3)});return t.length?dp(t,n,i):null}line(e){let t=mu(256,64,(r)=>{for(let a=0;a<32;a++)pn(r,(a+(a>>4))%2?"#1d1f25":"#ffffff",a%16*16,(a>>4)*32,16,32)}),n=this.track.pose(this.track.start+330,40),i=new St(new ns(e*.86,e*.2),new Dt({map:t,specular:0})),s=new Bt;i.rotation.set(-Math.PI/2,0,Math.PI/2),this.layer(i,3),s.position.set(n.x,n.h+5,n.z),s.rotation.y=n.yaw,s.add(i),this.group.add(s)}pillars(e){let{points:t}=this.track,n=t.filter((i)=>i.h>90);for(let i=8;i<n.length;i+=14){let s=n[i];if(t.some((l)=>l.h<20&&Math.hypot(l.x-s.x,l.z-s.z)<e*.78))continue;let r=new Bt,a=new St(new Gn(34,s.h-30,e*.6),new Dt({color:10725813}));a.castShadow=a.receiveShadow=!0,a.position.y=(s.h-30)/2,r.add(a),r.position.set(s.x,0,s.z);let o=this.track.pose(t.indexOf(s)/(t.length-1)*this.track.len,40);r.rotation.y=o.yaw,this.grow.push(r),this.group.add(r)}}trees(e){let t=new Qi(1,1,9),n=new Vn(1,1,1,7),i=new Dt({color:9067060}),s=[3119692,5747007,2064984].map((r)=>new Dt({color:r,specular:0}));for(let r=0;r<46;r++){let a=(r*.618034%1-.5)*3900,o=-230-r*.754878%1*1700,l=130+r*37%90;if(this.bare?o>-760:this.track.points.some((u)=>Math.hypot(u.x-a,u.z-o)<e/2+95||u.z<o&&o-u.z<230&&Math.abs(u.x-a)<60))continue;let c=new Bt,h=(u,d,p,_,v)=>{let m=new St(u,d);m.scale.set(p,_,p),m.position.y=v,m.castShadow=!0,c.add(m)};h(n,i,l*.08,l*.4,l*.2),h(t,s[r%3],l*.36,l*.65,l*.6),h(t,s[r%3],l*.26,l*.5,l*.92),c.position.set(a,0,o),this.grow.push(c),this.group.add(c)}}frame(e,t){this.group.rotation.x=Xy*e;for(let n of this.fade)n.opacity=Math.min(1,e*1.6);this.grow.forEach((n,i)=>{if(n.scale.setScalar(Math.max(.001,e)),n.children.length>1)n.rotation.z=.03*Math.sin(t*1.6+i)})}}function dp(e,t,n,i){let s=new $t;if(s.setAttribute("position",new Xt(new Float32Array(e),3)),s.setAttribute("normal",new Xt(new Float32Array(t),3)),i)s.setAttribute("uv",new Xt(new Float32Array(i),2));return s.setIndex(n),s}function xu(e,t){let n=new St(new ua(1,28),new Fs({color:1053466,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.scale.set(e,t,1),n.position.y=4,n.renderOrder=-5,n}var Ti="#fffdf7",It=192,Mu=30,Zy=(e)=>[1,3,5].map((t)=>parseInt(e.slice(t,t+2),16)),vu=(e,t,n)=>`rgb(${e.map((i)=>Math.round(i+(t-i)*n)).join()})`;function $y(e){let t=(n)=>{let i=(n+e*12/Mu)%12;return Math.round(255*(.55-.43*Math.max(-1,Math.min(i-3,9-i,1))))};return[t(0),t(8),t(4)]}function yu(e,t,n,i){for(let s of[-It,0,It])for(let r of[-It,0,It])e.save(),e.translate(t+s,n+r),i(),e.restore()}function Yy(e,t){let n=document.createElement("canvas");n.width=n.height=It;let i=n.getContext("2d"),s=vu(t,255,.5),r=vu(t,0,.24),a=vu(t,0,0),o=20+e,l=()=>(o=o*16807%2147483647)/2147483647;if(i.fillStyle=a,e!==1)i.fillRect(0,0,It,It);i.lineCap="round";let c=(h,u)=>{let d=It/h;for(let p=0;p<h*h;p++){let _=Math.floor(p/h);yu(i,(p%h+(_%2?.75:.25))*d,(_+.5)*d,()=>u(p))}};switch(e){case 1:for(let h=0;h<It;h+=3)for(let u=0;u<It;u+=3)if(l()<.78)i.fillStyle=l()<.25?r:a,i.fillRect(u,h,3,3);break;case 2:for(let h=0;h<620;h++){i.fillStyle=["#fff",s,r][Math.floor(l()*3)];let u=l()*It,d=l()*It,p=2+l()*4,_=l()*3;yu(i,u,d,()=>{i.rotate(_),i.fillRect(-p/2,-p/2,p,p)})}break;case 3:i.fillStyle=s,c(4,()=>{i.beginPath(),i.arc(0,0,13,0,7),i.fill()});break;case 4:i.strokeStyle=s,i.lineWidth=17,i.lineCap="butt";for(let h=-It;h<=It*2;h+=It/4)i.beginPath(),i.moveTo(h-20,-20),i.lineTo(h+It+20,It+20),i.stroke();break;case 5:i.fillStyle=s,c(4,()=>{i.beginPath();for(let h=0;h<10;h++){let u=-Math.PI/2+h*Math.PI/5,d=h%2?8:18;i.lineTo(Math.cos(u)*d,Math.sin(u)*d)}i.fill()});break;case 6:i.fillStyle=s,c(4,()=>{i.beginPath(),i.moveTo(0,15),i.bezierCurveTo(-27,-3,-14,-20,0,-7),i.bezierCurveTo(14,-20,27,-3,0,15),i.fill()});break;case 7:{let h=It/6;for(let u=0;u<36;u++)if((u+Math.floor(u/6))%2)i.fillStyle=s,i.fillRect(u%6*h,Math.floor(u/6)*h,h,h);break}case 8:i.strokeStyle=s,i.lineWidth=11;for(let h=0;h<=It;h+=It/4){i.beginPath();for(let u=-12;u<=It+12;u+=4)i.lineTo(u,h+Math.sin(u/It*Math.PI*4)*11);i.stroke()}break;case 9:i.lineWidth=3;for(let h=0;h<520;h++){i.strokeStyle=[s,r,a][h%3];let u=l()*It,d=l()*It,p=l()*12-6;yu(i,u,d,()=>{i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(p/3,12,p,22),i.stroke()})}break;case 10:{let h=It/6,u=It/3;i.fillStyle=s;for(let d=0;d<6;d++){i.fillRect(0,d*h,It,5);for(let p=0;p<3;p++)i.fillRect(p*u+(d%2?u/2:0),d*h,5,h)}break}case 11:{let h=It/4;i.lineWidth=5,i.strokeStyle=s;for(let u=9;u>=-1;u--)for(let d=-1;d<=4;d++)i.beginPath(),i.arc((d+(u&1?1:.5))*h,u*h/2,h/2,0,Math.PI),i.fillStyle=u&1?a:r,i.fill(),i.stroke();break}}return n}var fp=new Map;function bu(e,t,n=0){let i=`${e}/${t}/${t===Bn?n:0}`,s=fp.get(i);if(!s)fp.set(i,s=Yy(e,t===Bn?$y(n):Zy(Xi[t])));return s}var pp=new Map;function mp(e,t,n,i=0){if(t===si)return Ti;let s=`${t}/${n}/${n===Bn?i:0}`,r=pp.get(s);if(!r)pp.set(s,r=e.createPattern(bu(t,n,i),"repeat"));return r}var Jy=640,Ky=12;class Zs{name;size;loop;bank;points;len;start;width;constructor(e,t,n,i,s=!0,r=[0,0]){this.name=e;this.size=t;this.loop=n;this.bank=s;let a=new fa(i.map(([h,u,d])=>new U(h,d??0,u)),n);a.arcLengthDivisions=2e3,this.len=a.getLength();let o=Math.round(this.len/Ky);this.points=a.getSpacedPoints(o).map((h)=>({x:h.x,h:Math.max(0,h.y),z:h.z})),this.width=Jy*t;let l=0,c=1/0;for(let h=0;h<o;h++){let u=this.points[h],d=Math.hypot(u.x-r[0],u.z-r[1]);if(d<c&&this.points[h+1].x>u.x)c=d,l=h}this.start=l*this.len/o}at(e){let t=this.points.length-1,n=(this.loop?(e%this.len+this.len)%this.len:e)/this.len*t,i=Math.max(0,Math.min(t-1,Math.floor(n))),s=this.points[i],r=this.points[i+1],a=n-i;return{x:s.x+(r.x-s.x)*a,h:s.h+(r.h-s.h)*a,z:s.z+(r.z-s.z)*a}}pose(e,t,n=0){let i=this.loop?e:(e%this.len+this.len)%this.len,s=this.at(i-t/2),r=this.at(i+t/2),a=this.at(i),o=r.x-s.x,l=r.z-s.z,c=Math.hypot(o,l),h=Math.atan2((r.x-a.x)*(a.z-s.z)-(r.z-a.z)*(a.x-s.x),(r.x-a.x)*(a.x-s.x)+(r.z-a.z)*(a.z-s.z));return{x:(s.x+r.x)/4+a.x/2-l/c*n,h:(s.h+r.h)/2,z:(s.z+r.z)/4+a.z/2+o/c*n,yaw:Math.atan2(-l,o),pitch:Math.atan2(r.h-s.h,c),bend:h/(t/2)}}}var gp=(e,t)=>Array.from({length:e},(n,i)=>t(i*2*Math.PI/e)),{sin:$s,cos:Ir,abs:Su,PI:ba}=Math,_p=(e,t,n,i)=>Array.from({length:9},(s,r)=>[e+i*n*$s(r*ba/8),t-n*Ir(r*ba/8)]),vl=[new Zs("Rundkurs",.5,!0,gp(24,(e)=>[800*Math.sign($s(e))*Su($s(e))**.8,-640+540*Math.sign(Ir(e))*Su(Ir(e))**.8])),new Zs("S-Kurve",.52,!1,[[-1700,-500],[-1100,-560],[-650,-250],[-150,-130],[350,-420],[700,-900],[1200,-1e3],[1800,-850]]),new Zs("Acht mit Brücke",.42,!0,gp(40,(e)=>{let t=Su(e-ba);return[870*$s(e),-560-410*$s(2*e),t<1.2?168*(1+Ir(t/1.2*ba)):0]}),!1,[-400,-210]),new Zs("Serpentinen",.43,!1,[[-1900,-1650],[-1200,-1650],[-300,-1650],[300,-1650],..._p(620,-1265,385,1),[200,-880],[-200,-880],..._p(-560,-495,385,-1),[-150,-110],[500,-110],[1e3,-110],[1500,-110]]),new Zs("Hügel",.52,!1,Array.from({length:17},(e,t)=>{let n=-1600+t*200,i=Math.max(-1,Math.min(1,n/1e3));return[n,-420-160*Ir(n/700),125*(1+Ir(i*ba))]})),new Zs("Weite Kurve",.6,!1,[[-2e3,-1500],[-1600,-1080],[-1050,-620],[-500,-300],[0,-170],[500,-230],[1050,-520],[1600,-960],[2050,-1450]])],jy=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Qy(e,t,n){if(t.work){let s=e.len/t.speed,r=t.work+s,a=n%r;return{dist:(Math.floor(n/r)+jy((a-t.work)/s))*e.len,job:Math.min(a,t.work)}}let i=n<1.4?n*n/2.8:n-.7;return{dist:t.speed*i+(t.chase===void 0?0:130*($s(n*.8+t.chase)-$s(t.chase))*Math.min(1,n/3)),job:0}}function xp(e,t,n,i,s,r){let a=t.size*(n.size??1),{dist:o,job:l}=Qy(t,n,i),c=t.pose(t.start+r.x*a+o,n.base*a,n.surface==="rail"?0:(n.lane??1)*t.width/4);return e.rotation.order="YZX",e.position.set(r.x+s*(c.x-r.x),r.y+s*(c.h+4-r.y),s*c.z),e.rotation.set(-s*(n.lean??0)*Math.max(-.0022,Math.min(.0022,c.bend))*300,s*c.yaw,s*c.pitch),e.scale.setScalar(1+s*(a-1)),{way:o/a,job:l}}var{sin:Ml,cos:bl,PI:us}=Math,je=6,vp=35,Sa=9,yp="#2f2c36",Be=Math.ceil(bt/je),At=Math.ceil(vt/je),eM=30,tM=14;function _n(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n.getContext("2d",{willReadFrequently:e<=Be})}function Pr(e){let t=_n(Be,At),n=new Uint8Array(Be*At);t.scale(1/je,1/je),e(t);let i=t.getImageData(0,0,Be,At).data,s=Be,r=At,a=0,o=0;for(let l=0;l<n.length;l++)if(n[l]=i[l*4+3]){let c=l%Be,h=(l-c)/Be;if(c<s)s=c;if(c>a)a=c;if(h<r)r=h;o=h}return{alpha:n,x:s,y:r,w:a-s+1,h:o-r+1}}var Lr=6;function Mp(e,t,n,i,s){let r=i*s,a=new Float32Array(r),o=new Float32Array(r).fill(Lr*Lr),l=new Float32Array(r),c=new Float32Array(r);for(let d=0;d<s;d++)for(let p=0;p<i;p++){let _=p+t,v=d+n;a[d*i+p]=(_>=0&&v>=0&&_<Be&&v<At?e[v*Be+_]:0)-127.5}let h=(d,p,_,v)=>{let m=_-d,f=v-p,y=m*m+f*f||1e-9,x=Math.min(i-1,Math.floor(Math.max(d,_))+Lr),M=Math.min(s-1,Math.floor(Math.max(p,v))+Lr);for(let T=Math.max(0,Math.ceil(Math.min(p,v))-Lr);T<=M;T++)for(let E=Math.max(0,Math.ceil(Math.min(d,_))-Lr);E<=x;E++){let g=Math.max(0,Math.min(1,((E-d)*m+(T-p)*f)/y)),b=d+g*m,A=p+g*f,R=(E-b)**2+(T-A)**2,L=T*i+E;if(R<o[L])o[L]=R,l[L]=b,c[L]=A}},u=[];for(let d=0;d<s-1;d++)for(let p=0;p<i-1;p++){let _=d*i+p,v=a[_],m=a[_+1],f=a[_+i+1],y=a[_+i];if(v>0===m>0&&m>0===f>0&&f>0===y>0)continue;if(u.length=0,v>0!==m>0)u.push(p+v/(v-m),d);if(m>0!==f>0)u.push(p+1,d+m/(m-f));if(f>0!==y>0)u.push(p+y/(y-f),d+1);if(y>0!==v>0)u.push(p,d+v/(v-y));for(let x=0;x+3<u.length;x+=4)h(u[x],u[x+1],u[x+2],u[x+3])}for(let d=0;d<r;d++)o[d]=Math.sqrt(o[d])*je*(a[d]>0?1:-1);return{far:o,ex:l,ey:c}}function wu(e,t,n,i){let s=t*n,r=new Float32Array(s),a=[],{far:o}=e,l=1e-6;for(let f=1;f<n-1;f++)for(let y=1;y<t-1;y++)if(o[f*t+y]>0)a.push(f*t+y);let c=Int32Array.from(a);for(let f=0;f<260;f++){let y=0;for(let x=0;x<c.length;x++){let M=c[x],T=1.9*((r[M-1]+r[M+1]+r[M-t]+r[M+t]+1)/4-r[M]);if(r[M]+=T,T>y)y=T}if(f>40&&y<.02)break}for(let f of r)if(f>l)l=f;let h=new Float32Array(s),u=new Uint8Array(s),d=2.2*je;for(let f of a)if(o[f]>=d)h[f]=r[f]/o[f],u[f]=1;let p=[];for(let f=1;f<n-1;f++)for(let y=1;y<t-1;y++){let x=f*t+y;if(o[x]<d&&o[x]>-3*je)p.push(x)}for(let f=0;f<8;f++){let y=[];for(let x of p){let M=0,T=0;for(let E of[x-1,x+1,x-t,x+t,x-t-1,x-t+1,x+t-1,x+t+1])if(u[E])M+=h[E],T++;if(T)y.push([x,M/T])}for(let[x,M]of y)h[x]=M,u[x]=1}for(let f of p)r[f]=o[f]*(u[f]?h[f]:Math.max(.4,r[f]/Math.max(je/2,o[f])));let _=new Float32Array(s);for(let f=0;f<s;f++)_[f]=o[f]<-3*je?-.02:Math.sign(r[f])*Math.pow(Math.abs(r[f])/l,1.24);for(let f=0;f<2;f++){let y=_;_=y.slice();for(let x of p)_[x]=(y[x]*4+y[x-1]+y[x+1]+y[x-t]+y[x+t])/8}let v={z:r,nx:new Float32Array(s),ny:new Float32Array(s),nz:new Float32Array(s).fill(1)},m=i*i;for(let f=0;f<s;f++)r[f]=o[f]>0?Math.sqrt(Math.max(0,_[f])*m):0;for(let f=1;f<n-1;f++)for(let y=1;y<t-1;y++){let x=f*t+y;if(o[x]<-1.5*je)continue;let M=(_[x+1]-_[x-1])*m/(4*je),T=(_[x+t]-_[x-t])*m/(4*je),E=Math.hypot(M,T,r[x])||1;v.nx[x]=-M/E,v.ny[x]=T/E,v.nz[x]=r[x]/E}return v}function nM(e,t,n,i,s,r){let a=t*n,o={z:new Float32Array(a),nx:new Float32Array(a),ny:new Float32Array(a),nz:new Float32Array(a).fill(1)},{far:l}=e;for(let c=1;c<n-1;c++)for(let h=1;h<t-1;h++){let u=c*t+h,d=1-Math.max(0,Math.min(1,l[u]/r));if(o.z[u]=i+(s-i)*Math.sqrt(1-d*d),!d||l[u]<-1.5*je)continue;let p=l[u+1]-l[u-1],_=l[u+t]-l[u-t],v=Math.hypot(p,_);if(v<.001)continue;let m=d*Math.min(1,v/je);o.nx[u]=-p/v*m,o.ny[u]=_/v*m,o.nz[u]=Math.sqrt(1-m*m)}return o}class wp{x0;y0;nx;ny;px;py;pos=[];normal=[];uv=[];index=[];rough=[];constructor(e,t,n,i,s,r){this.x0=e;this.y0=t;this.nx=n;this.ny=i;this.px=s;this.py=r}add(e,{far:t,ex:n,ey:i},s,r,a){let{nx:o,ny:l,x0:c,y0:h}=this,u=new Int32Array(o*l).fill(-1),d=Boolean(Yt.border),p=(y)=>{if(u[y]>=0)return u[y];let x=y%o,M=(y-x)/o,T=e.z[y];if(t[y]<=0){if(T=s,t[y]>-1.5*je&&!d)x=n[y],M=i[y]}u[y]=this.pos.length/3;for(let E of[1,-1])this.pos.push((c+x+.5)*je-this.px,this.py-(h+M+.5)*je,T*E),this.normal.push(e.nx[y],e.ny[y],e.nz[y]*E),this.uv.push((x+.5)/o,1-(M+.5)/l);return u[y]},_=(y,x,M,T)=>{let E=p(x),g=p(M),b=p(T);y.push(E,g,b,E+1,b+1,g+1)},v=(y,x)=>{let M=y+c,T=x+h;return y>=0&&x>=0&&y<o&&x<l&&M>=0&&T>=0&&M<Be&&T<At&&r[T*Be+M]>0&&(d||t[x*o+y]<-je)},m=(y,x,M)=>{let T=Math.min(o-1,y+M),E=Math.min(l-1,x+M),g=Boolean(a);if(a){for(let b=x;b<=E&&g;b++)for(let A=y;A<=T;A++)if(!a(b*o+A)){g=!1;break}}if(g)return!1;for(let b=x;b<=E;b++)for(let A=y;A<=T;A++)if(t[b*o+A]>0)return!0;if(r){for(let b=x-1;b<=E+1;b++)for(let A=y-1;A<=T+1;A++)if(v(A,b))return!0}return!1},f=(y,x)=>{for(let M=0;M<l-1;M+=x)for(let T=0;T<o-1;T+=x)if(m(T,M,x)){let E=Math.min(o-1,T+x),g=Math.min(l-1,M+x),b=M*o+T,A=M*o+E,R=g*o+T,L=g*o+E;if(+(t[b]>0)+ +(t[L]>0)>+(t[A]>0)+ +(t[R]>0))_(y,b,R,L),_(y,b,L,A);else _(y,b,R,A),_(y,A,R,L)}};f(this.index,1),f(this.rough,3)}geometry(){let e=new $t;return e.setAttribute("position",new Xt(new Float32Array(this.pos),3)),e.setAttribute("normal",new Xt(new Float32Array(this.normal),3)),e.setAttribute("uv",new Xt(new Float32Array(this.uv),2)),e.setIndex(this.index),e.userData.rough=this.rough,e}}var iM=(e)=>[(e.x+e.w/2)*je,(e.y+e.h/2)*je];function sM(e,t,[n,i],s){let r=t.x-3,a=t.y-3,o=t.w+6,l=t.h+6,c=_n(o*je,l*je);if(c.translate(-r*je,-a*je),e.shape.paint(c,Sa),c.globalCompositeOperation="source-in",c.drawImage(s,0,0),e.shape.rim)c.globalCompositeOperation="darken",e.shape.rim(c),c.globalCompositeOperation="destination-in",e.shape.paint(c,Sa);if(e.shape.under)c.globalCompositeOperation="source-atop",c.fillStyle=e.shape.dark?yp:bp(e.shape,s),e.shape.under(c);if(e.shape.trim)c.globalCompositeOperation="source-atop",c.strokeStyle=bp(e.shape,s),e.shape.trim(c);if(rM(c,e.shape.flat),e.shape.cut)c.globalCompositeOperation=e.walls?"source-atop":"destination-out",c.fillStyle=yp,e.shape.cut(c);let h=new Bt,u=new Bt;u.add(h),u.userData.side=1;let d={group:u,body:h,at:{x:0,y:0},z:e.z,move:e.move,time:{value:0},bend:{value:0},k:{value:0},wave:e.wave};if(Yt.border){let R=_n(c.canvas.width,c.canvas.height);for(let L=0;L<16;L++)R.drawImage(c.canvas,bl(L*us/8)*Yt.border,Ml(L*us/8)*Yt.border);R.globalCompositeOperation="source-in",R.fillStyle="#fffdf7",R.fillRect(0,0,R.canvas.width,R.canvas.height),c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="destination-over",c.drawImage(R.canvas,0,0)}let p=Yt.most?Math.min(Yt.most,e.depth*Yt.thick):e.depth*Yt.thick,_=new Os(c.canvas);_.colorSpace=Ds,_.anisotropy=4;let v=new Dt({map:_,alphaTest:.5,specular:e.walls?1118481:3158064,shininess:e.walls?35:48});if(e.walls&&!Yt.bevel)return sl(v,d.k),h.add(new St(oM(r*je-n,i-a*je,o*je,l*je,e.depth),v),Sp(e.walls,e.depth,n,i,s,d.k)),d;let f=e.walls||Yt.shape!=="rund",y=Mp(f?t.alpha:Pr(e.shape.flat).alpha,r,a,o,l),x=new wp(r,a,o,l,n,i),M=0;if(f){let R=e.walls?Math.min(Yt.bevel,p*.8):Yt.shape;M=e.walls?p-R:0,x.add(nM(y,o,l,M,p,R),y,M,t.alpha)}else if(e.shape.inner){let R=Mp(Pr(e.shape.solid).alpha,r,a,o,l),L=wu(R,o,l,p),H=wu(y,o,l,Math.min(p,20));x.add(H,y,0,t.alpha,(F)=>R.far[F]>0&&L.z[F]>H.z[F]+4),x.add(L,R,0)}else x.add(wu(y,o,l,p),y,0,t.alpha);let T=x.geometry(),{time:E,bend:g}=d,b=new Os(aM(c.canvas,e.shape,[r*je,a*je]));b.colorSpace=Ds,b.anisotropy=4,v.userData.side=b;let A=Yt.edge&&Cp(Yt.edge).map((R)=>R.toFixed(4)).join(", ");if(v.onBeforeCompile=(R)=>{R.uniforms.time=E,R.uniforms.bend=g,R.uniforms.sideMap={value:b},R.fragmentShader=`uniform sampler2D sideMap;
varying float vFront, vNz;
`+R.fragmentShader.replace("#include <map_fragment>",`vec4 skin = mix(texture2D(sideMap, vMapUv), texture2D(map, vMapUv), smoothstep(0.80, 0.97, vFront));
`+(A?`skin.rgb = mix(texture2D(map, vMapUv).rgb, vec3(${A}), (1.0 - smoothstep(0.45, 0.62, vNz)) * vK);
`:"")+"diffuseColor *= skin;").replace("#include <opaque_fragment>",`float rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
outgoingLight *= 1.0 - `+(Yt.edge?"0.0":"0.45")+` * smoothstep(0.72, 1.0, rim) * (1.0 - smoothstep(0.80, 0.97, vFront));
#include <opaque_fragment>`),R.vertexShader=`uniform float time, bend;
varying float vFront, vNz;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vNz = abs(normal.z);
vFront = abs(dot(normalize((modelViewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz), normalize((modelViewMatrix * vec4(position, 1.0)).xyz)));
transformed.z += bend * uv.x * uv.x * sin(time * 6.0 - uv.x * 4.0);`)},sl(v,d.k),h.add(new St(T,v)),e.walls)h.add(Sp(e.walls,M,n,i,s,d.k));return d}function rM(e,t){let n=e.canvas.width,i=e.canvas.height,s=_n(n,i),{e:r,f:a}=e.getTransform();for(let c=0;c<8;c++)s.drawImage(e.canvas,bl(c*us/4)*5,Ml(c*us/4)*5);let o=_n(n,i),l=_n(n,i);l.translate(r,a),t(l);for(let c=0;c<8;c++)o.drawImage(l.canvas,bl(c*us/4)*5,Ml(c*us/4)*5);s.globalCompositeOperation="destination-in",s.drawImage(o.canvas,0,0),e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="destination-over",e.drawImage(s.canvas,0,0),e.restore();for(let c of[s,o,l])c.canvas.width=c.canvas.height=0}function aM(e,t,[n,i]){let{width:s,height:r}=e,a=_n(s,r),o=_n(s,r),l=Array.from({length:8},(h,u)=>[bl(u*us/4),Ml(u*us/4)]);a.drawImage(e,0,0),a.globalCompositeOperation="destination-in";for(let[h,u]of l)a.drawImage(e,h*18,u*18);if(t.lines)a.globalCompositeOperation="destination-out",a.translate(-n,-i),t.lines(a,14),a.setTransform(1,0,0,1,0,0);if(t.inner){let h=_n(s,r),u=_n(s,r);u.translate(-n,-i),t.solid(u);for(let[p,_]of l)h.drawImage(u.canvas,p*8,_*8);u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="destination-in";let d=_n(s,r);d.drawImage(u.canvas,0,0);for(let[p,_]of l)u.drawImage(d.canvas,p*14,_*14);h.globalCompositeOperation="destination-out",h.drawImage(u.canvas,0,0),a.globalCompositeOperation="destination-out",a.drawImage(h.canvas,0,0)}o.drawImage(a.canvas,0,0),o.globalCompositeOperation="destination-over";for(let h of[5,10,15,20,28,36])for(let[u,d]of l)o.drawImage(a.canvas,u*h,d*h);o.drawImage(e,0,0);let c=a;c.globalCompositeOperation="copy",c.drawImage(e,0,0),c.globalCompositeOperation="source-over";for(let[h,u]of l)c.drawImage(e,h*4,u*4);if(o.globalCompositeOperation="destination-in",o.drawImage(c.canvas,0,0),t.lines)c.globalCompositeOperation="copy",c.fillStyle="rgba(0,0,0,0)",c.fillRect(0,0,s,r),c.globalCompositeOperation="source-over",c.translate(-n,-i),t.lines(c,Sa+2),c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-in",c.drawImage(e,0,0),o.globalCompositeOperation="source-over",o.drawImage(c.canvas,0,0);return a.canvas.width=a.canvas.height=0,o.canvas}function oM(e,t,n,i,s){let r=new $t,a=(o)=>[e,t,o,e+n,t,o,e,t-i,o,e+n,t-i,o];return r.setAttribute("position",new Xt(new Float32Array([...a(s),...a(-s)]),3)),r.setAttribute("normal",new Xt(new Float32Array([...Array(4).fill([0,0,1]),...Array(4).fill([0,0,-1])].flat()),3)),r.setAttribute("uv",new Xt(new Float32Array([0,1,1,1,0,0,1,0,0,1,1,1,0,0,1,0]),2)),r.setIndex([0,2,1,1,2,3,4,5,6,5,7,6]),r}var Tp=(e)=>Math.abs(e[0]-38)+Math.abs(e[1]-34)+Math.abs(e[2]-43)<26,yl=null;function Ep(e){if(yl?.picture!==e){let t=_n(Be,At);t.drawImage(e,0,0,bt/je,vt/je),yl={picture:e,px:e.getContext("2d").getImageData(0,0,bt,vt).data,coarse:t.getImageData(0,0,Be,At).data}}return yl}function bp(e,t){let n=Pr(e.flat).alpha,i=e.under?Pr(e.under).alpha:null,{coarse:s}=Ep(t),r=new Map;for(let o=0;o<n.length;o++)if(n[o]>200&&!i?.[o]){let l=[s[o*4],s[o*4+1],s[o*4+2]];if(Tp(l))continue;let c=l[0]>>5<<6|l[1]>>5<<3|l[2]>>5,h=r.get(c);if(h)h.n++;else r.set(c,{n:1,c:l})}let a=[...r.values()].sort((o,l)=>l.n-o.n)[0];return a?`rgb(${a.c.join()})`:Ti}var Ap=(e)=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Cp=(e)=>[1,3,5].map((t)=>Ap(parseInt(e.slice(t,t+2),16)/255));function Sp(e,t,n,i,s,r){let a=[],o=[],l=[],c=Ep(s).px,h=Yt.edge&&Cp(Yt.edge),u=(_,v,m,f)=>{if(h)return h;let y=[255,253,247];for(let x of[13,20,28,38]){let M=Math.round(_+m*x),T=Math.round(v+f*x);if(M<0||T<0||M>=bt||T>=vt)break;let E=(T*bt+M)*4;if(y=[c[E],c[E+1],c[E+2]],!Tp(y))break}return y.map((x)=>Ap(x/255))};for(let _ of e){let v=document.createElementNS("http://www.w3.org/2000/svg","path");v.setAttribute("d",_);let m=v.getTotalLength(),f=Math.max(8,Math.round(m/12)),y=Array.from({length:f},(g,b)=>v.getPointAtLength(b*m/f)),x=0;y.forEach((g,b)=>{let A=y[(b+1)%f];x+=g.x*A.y-A.x*g.y});let M=x>0?1:-1,T=y.map((g,b)=>{let A=y[(b+1)%f],R=Math.hypot(A.x-g.x,A.y-g.y)||1;return[-(A.y-g.y)/R*M,(A.x-g.x)/R*M]}),E=(g,b)=>{let[A,R]=T[g],[L,H]=T[(b+f)%f];if(A*L+R*H<.75)return[-A,R];let F=Math.hypot(A+L,R+H);return[-(A+L)/F,(R+H)/F]};y.forEach((g,b)=>{let A=y[(b+1)%f],R=Math.hypot(A.x-g.x,A.y-g.y);if(R<.01)return;let L=-(A.y-g.y)/R*M,H=(A.x-g.x)/R*M,F=u((g.x+A.x)/2,(g.y+A.y)/2,L,H),O=4.5,X=g.x-L*O-n,j=i-g.y+H*O,B=A.x-L*O-n,ee=i-A.y+H*O;a.push(X,j,t,X,j,-t,B,ee,t,B,ee,t,X,j,-t,B,ee,-t);let Z=E(b,b-1),K=E(b,b+1);for(let Ae of[Z,Z,K,K,Z,K])o.push(Ae[0],Ae[1],0),l.push(...F)})}let d=new $t;d.setAttribute("position",new Xt(new Float32Array(a),3)),d.setAttribute("normal",new Xt(new Float32Array(o),3)),d.setAttribute("color",new Xt(new Float32Array(l),3));let p=new Dt({vertexColors:!0,side:gn,specular:1118481});return p.onBeforeCompile=(_)=>{_.fragmentShader=_.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},sl(p,r),new St(d,p)}var Rp=5;function lM(e,t,n,i){let s=(t*.7+i/Rp)%1;e.position.set(e.userData.x-s*130,e.userData.y+s*120,0),e.scale.setScalar(Math.max(.001,n*Math.min(1,t)*52*Math.sin(Math.PI*Math.sqrt(s))))}function cM(e,t,n,i,s,r,a){let o=new Bt,l=n.map((x)=>Pr((M)=>x.shape.paint(M,Sa))),[c,h]=e??iM(l[0]),u=[],d=[],p=[];n.forEach((x,M)=>{let T=d[M]=x.at??[c,h],E=x.on===void 0?null:p[x.on],[g,b]=x.on===void 0?[c,h]:d[x.on],A=p[M]=sM(x,l[M],T,i);if(A.at={x:T[0]-g,y:b-T[1]},(E?.group??o).add(A.group),u.push(A),!x.pair)return;let R=A.group.clone();R.userData={side:-1},(E?.group??o).add(R),u.push({...A,group:R,body:R.children[0],z:-A.z})});let _=Math.min(...l.map((x)=>x.y)),v=Math.max(...l.map((x)=>x.y+x.h));o.userData.mid=h-(_+v)/2*je;let m=s?Array.from({length:Rp},()=>{let x=new St(new zs(1,14,10),new Dt({color:14673128}));return x.userData={x:s[0]-c,y:h-s[1]},x}):[];if(m.length)o.add(...m);let f=r&&xu((Math.max(...l.map((x)=>x.x+x.w))-Math.min(...l.map((x)=>x.x)))*je*.5,Math.max(...n.map((x)=>x.depth+Math.abs(x.z)))*1.15);if(f)o.add(f);let y=a&&xu(1,1);if(y)y.rotation.x=0,y.frustumCulled=!1;return o.traverse((x)=>{if(x.frustumCulled=!1,x instanceof St&&x!==f&&x!==y)x.castShadow=x.receiveShadow=!0}),{group:o,home:{x:c-bt/2,y:vt/2-h-(r?gu:0)},move:t,bits:u,puffs:m,drive:r,shade:f,blot:y,ground:a?vt/2-a[0]:0,wide:a?.[1]??0}}function hM(e,t){let n=Vi[e],i=(s,r=[])=>r.map((a)=>new Path2D(s[a]));return t.parts.map((s)=>{let r=i(n.areas,s.areas),a=i(n.areas,s.solid??s.areas),o=i(n.ink,s.ink),l=i(n.black,s.black),c=i(n.areas,s.cut),h=i(n.areas,s.under),u=(v,m)=>{v.fillStyle=Ti;for(let f of m)v.fill(f)},d=(v,m)=>{u(v,m),v.strokeStyle=Ti,v.lineWidth=Sa,v.lineJoin="round";for(let f of m)v.stroke(f)},p={paint(v,m){u(v,[...r,...l]),v.strokeStyle=Ti,v.lineWidth=m,v.lineJoin=v.lineCap="round";for(let f of[...r,...o])v.stroke(f)},flat:(v)=>d(v,r),solid:(v)=>d(v,a)};if(p.inner=Boolean(s.solid)&&!s.box,o.length)p.lines=(v,m)=>{v.strokeStyle=Ti,v.lineWidth=m,v.lineCap="round";for(let f of o)v.stroke(f)};let _=(v,m)=>{v.strokeStyle=v.fillStyle,v.lineWidth=13;for(let f of m)v.fill(f),v.stroke(f)};if(c.length)p.cut=s.box?(v)=>_(v,c):(v)=>u(v,c);if(h.length)p.under=(v)=>_(v,h);if(p.dark=s.dark,s.bare)p.trim=(v)=>{v.lineWidth=26,v.stroke(r[0])};return{shape:p,depth:s.depth,z:s.z??0,at:s.at,wave:s.wave??0,move:s.move,pair:s.pair,on:s.on,walls:s.box?s.areas.map((v)=>n.areas[v]):void 0}})}function uM(e){let t=_n(Be,At),n=[1,3,5].map((l)=>parseInt(Ti.slice(l,l+2),16));t.drawImage(e,0,0,bt/je,vt/je);let i=t.getImageData(0,0,Be,At).data,s=new Uint8Array(Be*At),r=(l)=>i[l*4+3]>127?n.reduce((c,h,u)=>c+Math.abs(i[l*4+u]-h),0):0,a=(l)=>r(l)>45;for(let l=0;l<At;l++)for(let c=0;c<Be;c++)if(a(l*Be+c))for(let h=Math.max(0,l-1);h<=Math.min(At-1,l+1);h++)for(let u=Math.max(0,c-1);u<=Math.min(Be-1,c+1);u++)s[h*Be+u]=1;let o=[];for(let l=0;l<s.length;l++)if(s[l]){let c=[l];s[l]=0;for(let h=0;h<c.length;h++){let u=c[h],d=u%Be;for(let p of[d>0?u-1:-1,d<Be-1?u+1:-1,u-Be,u+Be])if(p>=0&&p<s.length&&s[p])s[p]=0,c.push(p)}if(c.length>=eM)o.push(c)}return o.sort((l,c)=>c.length-l.length).slice(0,tM).map((l)=>{let c=new Uint8Array(Be*At);for(let m of l)c[m]=1;let h=new Uint8Array(Be*At);for(let m of l){let f=m%Be,y=(m-f)/Be;for(let x=Math.max(0,y-1);x<=Math.min(At-1,y+1);x++)for(let M=Math.max(0,f-1);M<=Math.min(Be-1,f+1);M++)h[x*Be+M]++}let u=(m)=>{let f=_n(Be,At),y=f.createImageData(Be,At);for(let x=0;x<h.length;x++)if(h[x])y.data.set([...n,m(x)],x*4);return f.putImageData(y,0,0),(x)=>x.drawImage(f.canvas,0,0,Be*je,At*je)},d=u((m)=>h[m]*255/9),p=u(()=>255),_=_n(Be,At),v=_.createImageData(Be,At);for(let m of l){let f=m,y=!1;for(let x=-3;x<=3;x++)for(let M=-3;M<=3;M++){let T=m%Be+M,E=Math.floor(m/Be)+x,g=E*Be+T;if(T<0||E<0||T>=Be||E>=At||!c[g]){if(Math.abs(M)<3&&Math.abs(x)<3)y=!0}else if(r(g)>r(f))f=g}if(y){for(let x of[m,m-1,m+1,m-Be,m+Be])if(x>=0&&x<c.length&&(x===m||!c[x]))v.data.set([...i.slice(f*4,f*4+3),255],x*4)}}return _.putImageData(v,0,0),{shape:{paint:d,flat:d,solid:d,wipe:p,rim:(m)=>{m.drawImage(_.canvas,0,0,Be*je,At*je)}},depth:Math.min(130,14+Math.sqrt(l.length)*je*.22),z:0,wave:0}})}function dM(e,t){let{alpha:n}=Pr(t),i=_n(Be,At);i.drawImage(e.canvas,0,0,Be,At);let s=i.getImageData(0,0,Be,At),r=s.data,a=r.slice(),o=(h,u)=>{let d=u*Be+h;return h>=0&&u>=0&&h<Be&&u<At&&!n[d]&&a[d*4]+a[d*4+1]+a[d*4+2]<230},l=(h,u)=>!n[u*Be+h]&&(!o(h,u)||(o(h-4,u)||o(h+4,u))&&(o(h,u-4)||o(h,u+4))),c=(h,u)=>Math.abs(a[h*4]-a[u*4])+Math.abs(a[h*4+1]-a[u*4+1])+Math.abs(a[h*4+2]-a[u*4+2]);for(let h=0;h<At;h++){let u=h*Be,d=[];for(let p=0;p<Be;p++)if(l(p,h))d.push(p);if(!d.length){if(h){for(let p=0;p<Be;p++)if(n[u+p])r.copyWithin((u+p)*4,(u+p-Be)*4,(u+p-Be)*4+3)}continue}for(let p=0;p<=d.length;p++){let _=d[p-1]??d[0],v=d[p]??d[p-1],m=p?_+1:0,f=p<d.length?v:Be;if(m>=f)continue;if(c(u+_,u+v)>60){let y=(x)=>d.filter((M)=>c(u+M,u+x)<60).length;if(y(_)<y(v))_=v;else v=_}for(let y=m;y<f;y++)if(n[u+y])for(let x=0;x<3;x++){let M=v>_?(y-_)/(v-_):0;r[(u+y)*4+x]=r[(u+_)*4+x]*(1-M)+r[(u+v)*4+x]*M}}}for(let h=0;h<n.length;h++)if(!n[h])r[h*4+3]=0;i.putImageData(s,0,0),e.drawImage(i.canvas,0,0,Be*je,At*je)}class Tu{page=_n(bt,vt);view=document.createElement("canvas");gl=null;scene=new Lo;camera=new Dn(vp,bt/vt,100,6e3);ambient=new Jo(16777215);sun=new Yo(16777215);bodies=[];track=vl[0];stage=null;show=null;props=null;from=0;stopAt=0;last=0;layers=[this.page.canvas,this.view];constructor(){this.camera.position.z=vt/2/Math.tan(vp*Math.PI/360),this.sun.position.set(-1e3,2e3,1700),this.sun.castShadow=!0;let{camera:e,mapSize:t}=this.sun.shadow;e.left=-1500,e.right=1500,e.top=1300,e.bottom=-1300,e.near=200,e.far=6e3,t.set(2048,2048),this.sun.shadow.normalBias=5,this.sun.shadow.bias=-6e-4,this.sun.shadow.radius=3,this.scene.add(this.ambient,this.sun),this.hide()}renderer(){let e=new ru({canvas:this.view,alpha:!0,antialias:!0,powerPreference:"high-performance"});return e.shadowMap.enabled=!0,e.shadowMap.type=_o,e}sharp=2;slow=0;pace(e){if(e>200)return;if(this.slow=Math.max(0,this.slow+(e>24?1:-.5)),this.slow>45&&this.sharp>1.2)this.sharp=Math.max(1.2,this.sharp-.4),this.slow=0}warm(){if(this.from||this.gl)return;try{this.gl=this.renderer(),this.gl.setSize(64,48,!1),this.gl.render(this.scene,this.camera)}catch{}}get running(){return this.from>0&&!this.stopAt}start(e,t,n){this.clear();try{this.gl??=this.renderer()}catch{return}let i=op[e],s=np[e],r=this.show=s?s[n%s.length]:null,a=i?i.map((l,c)=>({at:l.at,move:r?r.moves?.[c]??l.move:sp(l,n,c),ground:l.ground,puffs:l.puffs,drive:l.drive,pieces:hM(e,l)})):uM(t).map((l,c)=>({at:void 0,ground:void 0,puffs:void 0,drive:void 0,move:lp(n,c),pieces:[l]}));if(!a.length)return;this.bodies=a.map((l)=>cM(l.at,l.move,l.pieces,t,l.puffs,l.drive,l.ground)),yl=null;let o=a.find((l)=>l.drive)?.drive;if(this.track=vl[(r?r.track??0:n)%vl.length],o)this.scene.add((this.stage=new _u(this.track,o.surface??"road",t,ap[e]??rp,Boolean(r?.own))).group);for(let l of this.bodies)if((l.drive?this.stage.group:this.scene).add(l.group),l.blot)this.scene.add(l.blot);if(r?.props){let l=new Bt;(o?this.stage.group:this.scene).add(l),this.props={group:l,frame:r.props({figures:this.bodies.map((c)=>c.group),homes:this.bodies.map((c)=>c.home),place:l})}}this.page.drawImage(t,0,0);for(let l of a)for(let c of l.pieces)(c.shape.wipe??c.shape.paint)(this.page,13);if(i)dM(this.page,(l)=>{for(let c of a)for(let h of c.pieces)h.shape.paint(l,30)});this.from=this.last=performance.now(),this.frame(this.from),this.from=this.last=performance.now();for(let l of this.layers)l.hidden=!1}stop(){if(this.running)this.stopAt=performance.now()}clear(){for(let e of[...this.bodies.map((t)=>t.group),...this.bodies.flatMap((t)=>t.blot?[t.blot]:[]),...this.props?[this.props.group]:[],...this.stage?[this.stage.group]:[]])e.traverse((t)=>{if(t instanceof St){let n=t;n.geometry.dispose(),n.material.map?.dispose(),n.material.userData.side?.dispose(),n.material.dispose()}}),e.removeFromParent();this.stage=this.props=this.show=null,this.bodies=[],this.from=this.stopAt=0,this.hide()}hide(){for(let e of this.layers)e.hidden=!0}frame(e){if(!this.from||!this.gl)return;if(!this.stopAt&&e-this.from<1500&&e-this.last>60)this.from+=e-this.last-60;if(this.gl&&e>this.from+1500)this.pace(e-this.last);this.last=e;let t=this.stopAt?(e-this.stopAt)/800:0;if(t>=1)return this.clear();let n=(c)=>{let h=Math.max(0,Math.min(1,c));return h*h*(3-2*h)},i=((this.stopAt||e)-this.from)/1e3,s=n(i/1.1)*(1-n(t)),r=Yt.fps?Math.floor(Math.max(0,i-1.1)*Yt.fps)/Yt.fps:Math.max(0,i-1.1);this.ambient.intensity=Math.PI*(1-.4*s),this.sun.intensity=Math.PI*.62*s,this.sun.shadow.intensity=.75*s,this.stage?.frame(s,r);for(let c of this.bodies){c.group.position.set(c.home.x,c.home.y,0),J0();let h=c.drive&&(this.show?.own?this.show.own(c.group,r,s,c.home):xp(c.group,this.track,c.drive,r,s,c.home));if(!h)c.move(c.group,r,s,c.home);if(c.shade)c.shade.material.opacity=.2*s;if(c.blot){let u=Math.max(0,c.group.position.y-c.home.y),d=c.group.scale.x/(1+u/500),p=c.group.position.z,_=1903/(1903-p);c.blot.position.set(c.group.position.x,c.ground+(_-1)*90*Math.sign(p),p-230*d),c.blot.scale.set(c.wide*d,34*d,1),c.blot.material.opacity=.26*s/(1+u/160)}for(let[u,d]of c.bits.entries())d.group.position.set(d.at.x,d.at.y,d.z*s+(1-s)*3*u*d.group.userData.side),d.body.scale.z=Math.max(.01,s),d.move?.(d.group,r,s,d.at,h),d.k.value=s,d.time.value=r,d.bend.value=d.wave*s*Math.min(1,r);c.puffs.forEach((u,d)=>lM(u,r,s,d))}this.props?.frame(r,s);let a=this.view.clientWidth,o=this.view.clientHeight,l=Math.min(this.sharp,devicePixelRatio);if(a&&(this.view.width!==Math.floor(a*l)||this.view.height!==Math.floor(o*l)))this.gl.setPixelRatio(l),this.gl.setSize(a,o,!1);this.gl.render(this.scene,this.camera)}}var Dr=window,Ip=Dr.ffPort??Dr.webkit?.messageHandlers?.fingerfarben,Lp=Boolean(Dr.ffPort),nn=Boolean(Ip),Pp=Dr.ffOwned??[],Eu=new Set,Au=()=>Pp,Dp=(e)=>(Eu.add(e),()=>Eu.delete(e));if(nn)Dr.ffOwnedChanged=(e)=>{Pp=e;for(let t of Eu)t()};async function Np(e,t){try{return await Ip.postMessage(e)}catch{return t}}var Up=()=>Dr.ffSaved??"",Fp=(e)=>void Np({do:"save",text:e},null);async function Cu(e,t){let n=await new Promise((i,s)=>{let r=new FileReader;r.onload=()=>i(r.result),r.onerror=s,r.readAsDataURL(e)});return Np({do:"share",name:t,data:n.slice(n.indexOf(",")+1)},!1)}var Sl=!nn||navigator.language.toLowerCase().startsWith("de"),at=(e,t)=>Sl?e:t,ds=at("Fingerfarben","Finger Paint Pals"),fM=["Smooth","Crayon","Glitter","Dots","Stripes","Stars","Hearts","Plaid","Waves","Fur","Bricks","Scales"],Bp=(e,t)=>at(t,fM[e]),pM={leer:"Blank page","leer-2":"Second blank page",bagger:"Excavator",radlader:"Wheel loader",kipper:"Dump truck",mischer:"Cement mixer",kran:"Crane",walze:"Road roller",traktor:"Tractor",feuerwehr:"Fire truck",zug:"Steam train",flugzeug:"Airplane",rennwagen:"Race car",rennen:"Car race",polizei:"Police car",krankenwagen:"Ambulance",bus:"Bus",motorrad:"Motorcycle",monstertruck:"Monster truck",muellauto:"Garbage truck",gueterzug:"Freight train",hubschrauber:"Helicopter",schildkroete:"Turtle",pinguin:"Penguin",eule:"Owl",roboter:"Robot",marienkaefer:"Ladybug",krake:"Octopus",fisch:"Fish",schmetterling:"Butterfly",katze:"Cat",dino:"Dinosaur",haus:"House",auto:"Car",rakete:"Rocket",boot:"Sailboat",blume:"Flower",eis:"Ice cream",schneemann:"Snowman",formen:"Shapes"},Ru=(e,t)=>at(t,pM[e]);var Nr=960,wl=720,Iu=60;function zp(e){let t=document.createElement("canvas"),n=t.getContext("2d");if(!("MediaRecorder"in window)||!t.captureStream)return null;t.width=Nr,t.height=wl+Iu;let i=["video/mp4;codecs=avc1","video/mp4","video/webm"].find((l)=>MediaRecorder.isTypeSupported(l));if(!i)return null;let s=()=>{n.fillStyle="#fffdf7",n.fillRect(0,0,Nr,wl);for(let l of e())if(!l.hidden&&l.width)n.drawImage(l,0,0,Nr,Nr*vt/bt);n.fillStyle="#33454d",n.fillRect(0,wl,Nr,Iu),n.fillStyle="#fff",n.font="600 28px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(`${at("Gemalt mit","Painted with")} ${ds}`,Nr/2,wl+Iu/2)};s();let r=t.captureStream(30),a=[],o;try{o=new MediaRecorder(r,{mimeType:i,videoBitsPerSecond:4e6}),o.start()}catch{return null}return o.ondataavailable=(l)=>{if(l.data.size)a.push(l.data)},{frame:s,name:`${ds}.${i.startsWith("video/mp4")?"mp4":"webm"}`,stop:()=>new Promise((l)=>{let c=()=>{for(let h of r.getTracks())h.stop();l(a.length?new Blob(a,{type:i.split(";")[0]}):null)};if(o.state==="inactive")return c();o.onstop=c,o.onerror=c,o.stop()})}}var Pu=document,Lu=document.documentElement,mM=nn&&!Lp||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0,gM=5,ni=!1,kp=!1,Tl=null,Nu=()=>ni,wa=-1/0,Hp=()=>Boolean(Pu.fullscreenElement||Pu.webkitFullscreenElement);function Gp(){if(mM||Hp()||performance.now()-wa<1200)return;wa=performance.now();try{if(Lu.requestFullscreen)Lu.requestFullscreen({navigationUI:"hide"}).catch(()=>{wa=-1/0});else Lu.webkitRequestFullscreen?.()}catch{}}async function _M(){if(Tl||!("wakeLock"in navigator))return;try{let e=await navigator.wakeLock.request("screen");Tl=e,e.addEventListener("release",()=>{Tl=null})}catch{}}var Du=()=>history.state?.lock??0;function Vp(){try{if(Du()<gM)history.pushState({lock:Du()+1},"")}catch{}}function Uu(){if(!ni)return;Gp(),Vp(),_M()}function El(){ni=!0,document.body.classList.add("locked"),Uu()}function Fu(){if(ni=!1,document.body.classList.remove("locked"),Tl?.release().catch(()=>{}),wa=-1/0,Pu.fullscreenElement)document.exitFullscreen().catch(()=>{})}var Wp=0;for(let e of["touchstart","touchend","touchcancel"])document.addEventListener(e,(t)=>{Wp=t.touches.length},{passive:!0,capture:!0});for(let e of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(e,()=>{if(wa=-1/0,ni&&!Hp())setTimeout(()=>{if(ni&&!Wp)Gp()},60)});addEventListener("popstate",()=>{if(ni&&Du()===0)Vp()});var xM=(e)=>{if(ni&&e.cancelable&&!e.target?.closest?.(".dialog, #picker, #start"))e.preventDefault()};for(let e of["touchstart","touchmove","touchend"])document.addEventListener(e,xM,{passive:!1});for(let e of["contextmenu","selectstart","dragstart","gesturestart","gesturechange","dblclick"])document.addEventListener(e,(t)=>{if(ni)t.preventDefault()},{passive:!1});window.addEventListener("wheel",(e)=>{if(ni&&e.ctrlKey)e.preventDefault()},{passive:!1});window.addEventListener("keydown",(e)=>{if(ni&&(e.ctrlKey||e.metaKey||e.altKey||/^(F\d+|Backspace|Browser.*)$/.test(e.key)))e.preventDefault()});var Xp=window.navigation;Xp?.addEventListener("navigate",(e)=>{let t=e;if(!t.destination.sameDocument&&t.downloadRequest===null&&t.navigationType!=="traverse"&&new URL(t.destination.url).origin===location.origin)kp=!0});if(Xp)addEventListener("beforeunload",(e)=>{if(ni&&!kp)e.preventDefault()});function Ys(e=bt,t=vt){let n=document.createElement("canvas");return n.width=e,n.height=t,n.getContext("2d")}var vM=Oa*2;function Ou(e,t){let n=Vi[t];e.lineJoin=e.lineCap="round",e.lineWidth=10,e.strokeStyle=e.fillStyle="#26222b";for(let i of n.areas){let s=new Path2D(i);e.globalCompositeOperation="destination-out",e.fill(s),e.globalCompositeOperation="source-over",e.stroke(s)}for(let i of n.ink??[])e.stroke(new Path2D(i));for(let i of n.black??[])e.fill(new Path2D(i))}var Al=nn?2:1;class Bu{paint=Ys();lines=Ys(bt*Al,vt*Al);base=Ys();scratch=Ys();masks=new Map;areas=[];strokes=[];drawn=new Map;layers=[this.paint.canvas,this.lines.canvas];sheet="leer";constructor(){this.lines.scale(Al,Al),this.open("leer",[])}open(e,t){this.sheet=e,this.areas=Vi[e].areas.map((n)=>new Path2D(n)),this.masks.clear(),this.lines.clearRect(0,0,bt,vt),Ou(this.lines,e),this.base.fillStyle=Ti,this.base.fillRect(0,0,bt,vt),this.strokes=t,this.redraw()}get(e){return this.strokes.findLast((t)=>t.id===e)}add(e){let t=this.strokes.findIndex((n)=>n.id===e.id);if(t>=0)this.strokes[t]=e;else this.strokes.push(e);this.drawn.delete(e.id),this.draw(e),this.bake()}remove(e){let t=this.strokes.findIndex((n)=>n.id===e);if(t<0)return;this.strokes.splice(t,1),this.redraw()}region(e,t){return this.areas.findLastIndex((n)=>this.base.isPointInPath(n,e,t))}redraw(){this.paint.drawImage(this.base.canvas,0,0),this.drawn.clear();for(let e of this.strokes)this.draw(e);this.bake()}bake(){while(this.strokes.length>vM&&this.strokes[0].done){let e=this.strokes.shift();this.render(this.base,e,0,0),this.drawn.delete(e.id)}}draw(e){let t=this.drawn.get(e.id)??{n:0,way:0};if(t.n>=e.pts.length)return;let n=this.render(this.paint,e,t.n,t.way);this.drawn.set(e.id,{n:e.pts.length,way:n})}render(e,t,n,i){let s=t.pts,r=tr[t.size]/2,a=Math.max(0,n-4),o=bt,l=vt,c=0,h=0;for(let f=a;f<s.length;f+=2)o=Math.min(o,s[f]),c=Math.max(c,s[f]),l=Math.min(l,s[f+1]),h=Math.max(h,s[f+1]);o=Math.max(0,Math.floor(o-r-2)),l=Math.max(0,Math.floor(l-r-2));let u=Math.min(bt,Math.ceil(c+r+2))-o,d=Math.min(vt,Math.ceil(h+r+2))-l,p=this.areas.length&&t.region!==nr?this.scratch:e,_=u>0&&d>0;if(p.save(),p!==e)p.beginPath(),p.rect(o,l,Math.max(0,u),Math.max(0,d)),p.clip(),p.clearRect(o,l,u,d);p.lineJoin=p.lineCap="round",p.lineWidth=r*2;let v=t.color===Bn&&t.tex!==si,m=()=>{p.strokeStyle=mp(p,t.tex,t.color,Math.floor(i/45)%Mu)};if(m(),p.beginPath(),n===0){if(p.moveTo(s[0],s[1]),p.lineTo(s[0],s[1]),v)p.stroke(),p.beginPath()}for(let f=Math.max(2,n);f<s.length;f+=2){let y=s[f-2],x=s[f-1],M=s[f],T=s[f+1],E=f>2?(s[f-4]+y)/2:y,g=f>2?(s[f-3]+x)/2:x;if(p.moveTo(E,g),p.quadraticCurveTo(y,x,(y+M)/2,(x+T)/2),p.lineTo(M,T),i+=Math.hypot(M-y,T-x),v)p.stroke(),p.beginPath(),m()}if(!v)p.stroke();if(p!==e&&_){let f=this.mask(t.region);p.globalCompositeOperation="destination-in",p.drawImage(f.g.canvas,f.x,f.y),e.drawImage(p.canvas,o,l,u,d,o,l,u,d)}return p.restore(),i}mask(e){let t=this.masks.get(e);if(t)return t;let n=Ys(),i=this.areas[e];if(i)n.fill(i);else n.fillRect(0,0,bt,vt);n.globalCompositeOperation="destination-out";for(let s of this.areas.slice(i?e+1:0))n.fill(s);if(this.masks.set(e,t={g:n,x:0,y:0}),i){let s=n.getImageData(0,0,bt,vt).data,r=bt,a=vt,o=-1,l=-1;for(let d=3,p=0;d<s.length;d+=4,p++)if(s[d]){let _=p%bt,v=(p-_)/bt;if(_<r)r=_;if(_>o)o=_;if(v<a)a=v;l=v}let c=Math.max(1,o-r+1),h=Math.max(1,l-a+1),u=Ys(c,h);u.drawImage(n.canvas,-r,-a),n.canvas.width=n.canvas.height=0,this.masks.set(e,t={g:u,x:r,y:a})}return t}picture(){let e=Ys();for(let t of this.layers)e.drawImage(t,0,0,bt,vt);return e.canvas}}var yM=["leer","leer-2","bagger","feuerwehr","rennwagen","dino","katze","fisch","rakete","eis","auto","schmetterling"],Cl="fingerfarben.",MM=`${Cl}alles`,bM=[{id:`${Cl}baustelle`,name:"Baustelle und Kraftpakete",en:"Building Site and Big Trucks",sheets:["radlader","kipper","mischer","kran","walze","traktor","muellauto","monstertruck","gueterzug"]},{id:`${Cl}unterwegs`,name:"Unterwegs",en:"On the Go",sheets:["rennen","polizei","krankenwagen","bus","motorrad","hubschrauber","zug","flugzeug","boot"]},{id:`${Cl}tiere`,name:"Tiere und mehr",en:"Animals and More",sheets:["schildkroete","pinguin","eule","marienkaefer","krake","roboter","haus","blume","schneemann","formen"]}];function zu(e){let t=new Set(e),n=new Set(yM);if(t.has(MM))return[...Ci];for(let i of bM)if(t.has(i.id))for(let s of i.sheets)n.add(s);return Ci.filter((i)=>n.has(i))}var SM={bagger:46,radlader:48,kipper:44,mischer:45,walze:42,traktor:38,feuerwehr:50,rennwagen:92,rennen:96,polizei:64,krankenwagen:60,bus:44,motorrad:78,monstertruck:40,muellauto:45,auto:62,zug:36,gueterzug:34,hubschrauber:30,flugzeug:70,boot:40},wM=["feuerwehr","polizei","krankenwagen"],Kt=null,Ta=null,Ea=null,fs=(()=>{try{return localStorage.getItem("ff-sound")!=="0"}catch{return!0}})(),qp=()=>fs;function Zp(){fs=!fs;try{localStorage.setItem("ff-sound",fs?"1":"0")}catch{}if(!fs)Ur()}function $p(){if(!nn||!fs)return;if(!Kt)Kt=new AudioContext,Ta=Kt.createGain(),Ta.gain.value=.5,Ta.connect(Kt.destination);if(Kt.state!=="running")Kt.resume().catch(()=>{})}function ku(e,t,n,i,s="sine"){let r=Kt.createOscillator(),a=Kt.createGain();r.type=s,r.frequency.value=e,a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(i,t+.02),a.gain.exponentialRampToValueAtTime(8e-4,t+n),r.connect(a).connect(Ta),r.start(t),r.stop(t+n+.05)}function Yp(e){if(!Kt||!fs||Kt.state!=="running")return;Ur();let t=Kt.currentTime;[523,659,784,1047,1319].forEach((c,h)=>ku(c,t+h*.09,.7,.16));let n=SM[e];if(!n)return;let i=Kt.createGain(),s=Kt.createBiquadFilter(),r=Kt.createOscillator(),a=Kt.createOscillator(),o=Kt.createGain(),l=Kt.createGain();if(s.type="lowpass",s.frequency.value=n*7,r.type="sawtooth",r.frequency.setValueAtTime(n*.8,t),r.frequency.linearRampToValueAtTime(n*1.15,t+3),a.frequency.value=n/5,o.gain.value=.35,l.gain.value=.6,a.connect(o).connect(l.gain),r.connect(s).connect(l).connect(i).connect(Ta),i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(.22,t+1.4),r.start(t),a.start(t),Ea={gain:i,nodes:[r,a]},wM.includes(e))for(let c=0;c<6;c++)ku(c%2?440:587,t+1.2+c*.45,.5,.09,"triangle")}function Ur(){if(!Kt||!Ea)return;let{gain:e,nodes:t}=Ea,n=Kt.currentTime;Ea=null,e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(0,n,.12);for(let i of t)i.stop(n+.7)}function Jp(){if(Ea)Ur();if(!Kt||!fs||Kt.state!=="running")return;[784,659,523].forEach((e,t)=>ku(e,Kt.currentTime+t*.08,.35,.1))}var EM=Sl?`
  <h2>Datenschutz</h2>
  <p>Diese App sammelt keine Daten. Sie hat keine Anmeldung, keine Werbung und keine Analyse, und sie überträgt selbst nichts ins Internet.</p>
  <p>Gemalte Bilder bleiben auf diesem iPad. Je nach Einstellung können sie Teil Ihrer iCloud- oder Computer-Sicherung sein.</p>
  <p>Nur wenn Sie im Bereich für Erwachsene ein Bild oder Video teilen, verlässt es die App, und zwar dorthin, wo Sie es hinschicken.</p>
  <p>Löschen: „Dieses Blatt leeren“ löscht ein Bild. Wer die App löscht, löscht alle Bilder auf dem iPad.</p>
  <p>Fragen beantwortet der Anbieter. Den Kontakt finden Sie auf der Seite der App im App Store.</p>`:`
  <h2>Privacy</h2>
  <p>This app collects no data. It has no sign-in, no ads and no analytics, and it sends nothing to the internet on its own.</p>
  <p>Paintings stay on this iPad. Depending on your settings, they may be part of your iCloud or computer backup.</p>
  <p>A picture or video only leaves the app when you share it from the grown-ups area, and it goes only where you send it.</p>
  <p>To delete: “Clear this page” deletes one picture. Deleting the app deletes all pictures on this iPad.</p>
  <p>Questions? You’ll find the developer’s contact details on the app’s App Store page.</p>`,AM=Sl?`
  <h2>iPad richtig sperren</h2>
  <p>Mit dem Geführten Zugriff bleibt Ihr Kind beim Malen und kann die App nicht verlassen. Einmal einrichten, dann sind es zwei Handgriffe:</p>
  <ol><li>Einstellungen → Bedienungshilfen → Geführter Zugriff einschalten, dort einen Code festlegen.</li>
  <li>${ds} öffnen, dann die obere Taste (oder Home-Taste) dreimal drücken und auf „Starten“ tippen.</li>
  <li>Beenden: wieder dreimal drücken und Code eingeben.</li></ol>
  <p>Das stoppt auch die Wischgesten mit vier und fünf Fingern, die beim Malen sonst die App wechseln.</p>`:`
  <h2>Lock this iPad</h2>
  <p>Guided Access keeps your child in the painting and stops them from leaving the app. Set it up once, then it takes two steps:</p>
  <ol><li>Go to Settings → Accessibility → Guided Access, turn it on and set a passcode.</li>
  <li>Open ${ds}, press the top button (or Home button) three times and tap “Start”.</li>
  <li>To end it, press three times again and enter the passcode.</li></ol>
  <p>This also stops the four and five finger swipes that would otherwise switch apps while painting.</p>`,CM=`
  <h2>Tablet richtig sperren</h2>
  <p>Fingerfarben fängt Zurück-Taste, Vollbild und Zoom ab. Die Home-Taste und den App-Wechsel kann nur das Tablet selbst sperren. Einmal einrichten, dann sind es zwei Handgriffe:</p>
  <h3>iPad: Geführter Zugriff</h3>
  <ol><li>Einstellungen → Bedienungshilfen → Geführter Zugriff einschalten, dort einen Code festlegen.</li>
  <li>Dieses Spiel öffnen, dann die obere Taste (oder Home-Taste) dreimal drücken und auf „Starten“ tippen.</li>
  <li>Beenden: wieder dreimal drücken und Code eingeben.</li></ol>
  <p>Das stoppt auch die Wischgesten mit vier und fünf Fingern, die beim Malen sonst die App wechseln.</p>
  <h3>Android: App anpinnen</h3>
  <ol><li>In den Einstellungen nach „anpinnen“ oder „fixieren“ suchen, einschalten und die PIN-Abfrage beim Lösen aktivieren.</li>
  <li>Dieses Spiel öffnen, App-Übersicht aufrufen, auf das Browser-Symbol über der Karte tippen und „Anpinnen“ wählen.</li>
  <li>Lösen: Zurück und Übersicht zugleich halten oder von unten wischen und halten, dann PIN.</li></ol>
  <h3>Es malt nur ein Finger?</h3>
  <p class="count"></p>
  <p>Viele Tablets fangen Wischer mit drei oder mehr Fingern selbst ab, etwa für Bildschirmfotos oder geteilten Bildschirm. Dann in den Einstellungen unter „Gesten“ ausschalten. In Formen malt jeder Finger nur in der Form, in der er aufsetzt; mit „frei“ malen alle überall.</p>
  <h3>Ohne Adressleiste</h3>
  <p>iPad: in Safari „Teilen“ → „Zum Home-Bildschirm“ und das Spiel von dort öffnen.</p>`,Hu=0,jp=(e)=>{if(e>Hu)Hu=e},Qp=!1,Gu=null,Vu=0;function Js(){clearTimeout(Vu),Gu?.remove(),Gu=null}function Rl(e){let t=Aa(`<p></p><button class="main">${at("Gut","OK")}</button>`,20);t.querySelector("p").textContent=e,t.querySelector("button").onclick=Js}function Aa(e,t){Js();let n=document.createElement("section");n.className="dialog",n.innerHTML=`<div role="dialog" aria-modal="true">${e}</div>`;let i=()=>{clearTimeout(Vu),Vu=window.setTimeout(Js,t*1e3)};return n.addEventListener("pointerdown",i),n.addEventListener("keydown",i),i(),document.querySelector("#app").append(n),n.querySelector("button")?.focus(),Gu=n}function Xu(e=Js){let t=Aa(`${nn?AM:CM}<button class="main">${at("Fertig","Done")}</button>`,300);if(t.firstElementChild.classList.add("guide"),!nn)t.querySelector(".count").textContent=`Dieses Gerät kann laut Browser ${navigator.maxTouchPoints||0} Finger gleichzeitig. Bisher beim Malen angekommen: ${Hu}.`;t.querySelector("button").onclick=e}var em=at("Für Erwachsene","For grown-ups"),RM=at("Weiter malen","Keep painting"),Kp=()=>qp()?at("Ton ausschalten","Turn sound off"):at("Ton einschalten","Turn sound on");function Wu(e){let t=Aa(nn?`<h2>${em}</h2>
    ${e.shop?`<button data-do="shop">${at("Mehr Bilder","More pictures")}</button>`:""}<button data-do="film">${at("Als Video teilen","Share as a video")}</button>
    <button data-do="save">${at("Bild speichern oder teilen","Save or share picture")}</button><button data-do="clear">${at("Dieses Blatt leeren","Clear this page")}</button>
    <button data-do="sound">${Kp()}</button><button data-do="guide">${at("iPad richtig sperren","Lock this iPad")}</button>
    <button data-do="privacy">${at("Datenschutz","Privacy")}</button><button data-do="close" class="main">${RM}</button>`:`<h2>Für Erwachsene</h2>
    <button data-do="save">Bild speichern</button><button data-do="clear">Dieses Blatt leeren</button>
    <button data-do="guide">Tablet richtig sperren</button><button data-do="free">Dieses Tablet entsperren</button>
    <button data-do="mode">Allein oder zusammen malen</button>
    <button data-do="quit">${Qp?"Malen beenden":"Auf allen Tablets beenden"}</button><button data-do="close" class="main">Weiter malen</button>`,45),n="";t.onclick=(i)=>{let s=i.target.closest("button"),r=s?.dataset.do;if(!s||!r)return;if((r==="clear"||r==="quit")&&n!==r){n=r,s.textContent=r==="clear"?at("Wirklich leeren? Noch einmal tippen","Really clear it? Tap again"):"Wirklich beenden? Noch einmal tippen",s.classList.add("sure");return}if(r==="sound"){Zp(),s.textContent=Kp();return}if(r==="privacy"){let a=Aa(`${EM}<button class="main">${at("Fertig","Done")}</button>`,300);a.firstElementChild.classList.add("guide"),a.querySelector("button").onclick=()=>Wu(e);return}if(r==="guide")return Xu(()=>Wu(e));if(Js(),r!=="close")e[r]?.()}}function tm(e,t){Qp=t;let n=6+Math.floor(Math.random()*4),i=6+Math.floor(Math.random()*4),s=String(n*i),r=Aa(`<h2>${em}</h2><p class="sum">${n} × ${i} = <output>?</output></p>
    <div class="keys">${[1,2,3,4,5,6,7,8,9].map((l)=>`<button>${l}</button>`).join("")}<button data-back class="wide">${at("Zurück zum Malen","Back to painting")}</button><button>0</button></div>`,15),a="",o=(l)=>{if(a+=l,r.querySelector("output").textContent=a,a.length<s.length)return;if(a===s)Wu(e);else Js()};r.onclick=(l)=>{let c=l.target.closest("button");if(!c)return;if("back"in c.dataset)Js();else o(c.textContent)},r.onkeydown=(l)=>{if(/^\d$/.test(l.key))o(l.key)}}var nm=null;var Dl=Bn+1,IM=4e3,LM=2500,Ks=(e)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,js={undo:Ks('<path d="M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3"/>'),sheets:Ks('<rect x="7" y="3" width="14" height="14" rx="2"/><path d="M17 17v4H3V7h4M10 13l3-3 2 2 3-4"/>'),lock:Ks('<rect x="5" y="11" width="14" height="10" rx="2"/><path class="shut" d="M8 11V7a4 4 0 0 1 8 0v4"/><path class="free" d="M8 11V7a4 4 0 0 1 7.500-2"/>'),wand:Ks('<path d="m4 20 10-10M12 8l4 4M17 2v4M15 4h4M20 10v4M18 12h4M8 3v3M6.500 4.500h3"/>'),inside:Ks('<path d="M7 9c2-2 2 7 4 5s1-8 3-7 1 9 3 7" stroke="#e5322d" stroke-width="3"/><circle cx="12" cy="12" r="9.500"/>'),across:Ks('<circle cx="12" cy="12" r="7"/><path d="M2 8c4-6 3 13 7 8s1-14 5-12 0 16 4 14 2-8 4-9" stroke="#e5322d" stroke-width="3"/>'),eraser:Ks('<path d="m4 15 9-9a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3l-7 7H8zM9 10l7 7M8 20h13"/>')},Il=(e,t,n,i)=>`<g transform="translate(${e} ${t}) scale(${n})">${[[22,46,"#ff8a1f"],[38,26,"#ffd21f"],[58,21,"#9bd32c"],[76,32,"#2f7de0"],[86,60,"#f56bb0"]].map(([s,r,a])=>`<circle cx="${s}" cy="${r}" r="9" fill="${a}"/>`).join("")}<path d="M36 70c0-16 10-25 22-25s20 9 20 22-10 21-22 21-20-6-20-18z" fill="${i}"/></g>`,Gr={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},Ku=(e,t="abcdefghijkmnpqrstuvwxyz23456789")=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join(""),kr=new URLSearchParams(location.search),Ai=kr.get("watch")==="1",ju=kr.get("pid")??kr.get("partyPid")??Gr.get("ff-pid")??Ku(14);if(!kr.has("pid")&&!kr.has("partyPid"))Gr.set("ff-pid",ju);var PM=Ai?"tv"+Ku(10):ju,Da=document.createElement("div");Da.id="app";Da.innerHTML=`
  <nav id="inks" aria-label="${at("Farben","Colors")}">${[...Xi.map((e,t)=>t),Bn,Dl].map((e)=>`<button data-color="${e}" aria-label="${e===Bn?at("Regenbogen","Rainbow"):e===Dl?at("Jeder Finger eine andere Farbe","A different color for every finger"):`${at("Farbe","Color")} ${e+1}`}" style="${e<Bn?`background:${Xi[e]}`:""}"></button>`).join("")}
    <button data-free="0" class="tool" aria-label="${at("In den Formen malen","Paint inside the shapes")}">${js.inside}</button><button data-free="1" class="tool" aria-label="${at("Frei über alles malen","Paint anywhere")}">${js.across}</button>
    <button data-sheets class="tool" aria-label="${at("Bild aussuchen","Choose a picture")}">${js.sheets}</button><button data-lock class="tool" aria-label="${at("Für Erwachsene: gedrückt halten","For grown-ups: press and hold")}">${js.lock}</button></nav>
  <main id="board"><div id="sheet"></div></main>
  <nav id="kit" aria-label="${at("Muster und Pinsel","Patterns and brushes")}">${Bl.map((e,t)=>`<button data-tex="${t}" aria-label="${Bp(t,e)}"></button>`).join("")}
    ${tr.map((e,t)=>`<button data-size="${t}" class="tool" aria-label="${at("Pinsel","Brush")} ${t+1}"><i style="--s:${[18,38,66][t]}%"></i></button>`).join("")}<button data-tex="${si}" class="tool" aria-label="${at("Radierer","Eraser")}">${js.eraser}</button><button data-undo class="tool" aria-label="${at("Rückgängig","Undo")}">${js.undo}</button><button data-play class="tool" aria-label="${at("Lebendig machen","Bring it to life")}" aria-pressed="false">${js.wand}</button></nav>
  <div id="net" role="status" hidden>Keine Verbindung. Weitermalen geht trotzdem.</div>
  <section id="picker" hidden></section>
  <section id="start" ${Ai?"hidden":""}><div><button id="solo"><svg viewBox="0 0 100 100" aria-hidden="true">${Il(0,0,1,"#e5322d")}</svg><b>Allein</b></button>
    <button id="team"><svg viewBox="0 0 100 100" aria-hidden="true">${Il(24,-4,.52,"#23964a")}${Il(-2,44,.52,"#e5322d")}${Il(48,44,.52,"#5b3fc4")}</svg><b>Zusammen</b></button></div>
    <button id="help">Für Eltern: Tablet richtig sperren</button></section>`;document.body.append(Da);document.body.classList.toggle("tv",Ai);document.body.classList.toggle("app",nn);document.documentElement.lang=at("de","en");var Cn=(e)=>Da.querySelector(e),Qs=Cn("#board"),Qu=Cn("#sheet"),Ei=Cn("#picker"),Mt=new Bu,Pn=new Tu;Qu.append(...Mt.layers,...Pn.layers);var Fr=0,Or=0,ed=1,td=Gr.get("ff-free")==="1";function Ca(){for(let e of Da.querySelectorAll("[data-color],[data-tex],[data-size],[data-free]")){let t=e.dataset,n=t.color?+t.color===Fr&&Or!==si:t.tex?+t.tex===Or:t.free?t.free==="1"===td:+t.size===ed;if(e.setAttribute("aria-pressed",String(n)),t.tex&&+t.tex!==si){let i=document.createElement("canvas"),s=i.getContext("2d");i.width=i.height=96;for(let r=0;r<4;r++)s.drawImage(bu(+t.tex,Fr===Dl?[0,2,6,8][r]:Fr,r*8),r*24,0,24,96,r*24,0,24,96);e.replaceChildren(i)}}}function im(e){let t=e.dataset;if(ps&&!t.sheet)return;if(t.color){if(Fr=+t.color,Or===si)Or=0;Ca()}else if(t.tex)Or=+t.tex,Ca();else if(t.size)ed=+t.size,Ca();else if(t.free)td=t.free==="1",Gr.set("ff-free",t.free),Ca();else if("undo"in t)Ul(),Zn({t:"undo"});else if("play"in t){if(Ia(nd,!ms),!Zn({t:"play",on:!ms}))Pa()}else if("sheets"in t)cm();else if(t.sheet){if(Ei.hidden=!0,t.sheet!==Mt.sheet)od(t.sheet)}}for(let e of[Cn("#inks"),Cn("#kit"),Ei])e.addEventListener("pointerdown",(t)=>{let n=t.target.closest("button");if(!n||e===Ei)return;if("lock"in n.dataset)OM(n,t.pointerId);else im(n)}),e.addEventListener("click",(t)=>{let n=t.target.closest("button");if(n&&(e===Ei||t.detail===0))if("lock"in n.dataset)am();else im(n)});var ps=0,nd=6e3,DM=5e3,NM=7e3,UM=1200;function Ia(e,t=!1){clearTimeout(ps),ps=window.setTimeout(Pa,e),document.body.classList.add("busy"),document.body.classList.toggle("loading",t)}function Pa(){clearTimeout(ps),ps=0,document.body.classList.remove("busy","loading")}var ms=!1,Ll=0;function id(e,t=0){if(ms=e,e&&hn)ad({t:"solo",wand:!0});if(e){for(let i of qn.values())Mt.draw(i),i.done=!0;qn.clear(),Ia(nd,!0);let n=++Ll;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(n!==Ll)return;if(Pn.start(Mt.sheet,Mt.picture(),t),Cn("[data-play]").setAttribute("aria-pressed",String(Pn.running)),Pn.running)Ia(Fa[Mt.sheet]?NM:DM),Yp(Mt.sheet);else Pa()}));return}if(Ll++,Pn.running)Ia(UM),Jp();else Pa();Pn.stop(),Cn("[data-play]").setAttribute("aria-pressed","false")}function sd(){document.body.classList.toggle("blank",!Vi[Mt.sheet].areas.length),ms=!1,Ur(),Ll++,Pa(),Pn.clear(),Cn("[data-play]").setAttribute("aria-pressed","false")}var am=()=>Nu()?tm({clear:()=>void Zn({t:"clear"}),save:()=>Mt.picture().toBlob((e)=>{if(!e)return;if(nn)return void Cu(e,`${ds} ${Ru(Mt.sheet,Vi[Mt.sheet].name)}.png`);let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=`fingerfarben-${Mt.sheet}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}),free:Fu,shop:nm,film:FM,quit:()=>{if(zr==="solo"||!Zn({t:"quit"}))om()},mode:()=>{Cn("#start").hidden=!1}},zr==="solo"):El(),sm=8e3,Pl=null;function FM(){if(Pl)return;if(ms||Pn.running)Zn({t:"play",on:!1}),id(!1),Pn.clear();Zn({t:"play",on:!0});let e=performance.now(),t=setInterval(()=>{if(!Pn.running){if(performance.now()-e>nd)clearInterval(t),Rl(at("Erst etwas malen, dann klappt das Video.","Paint something first, then you can make a video."));return}clearInterval(t);let n=Pl=zp(()=>[...Mt.layers,...Pn.layers]);if(!n)return Rl(at("Auf diesem Gerät lässt sich leider kein Video aufnehmen.","Sorry, this device can’t record a video."));Ia(sm+1e3),setTimeout(async()=>{Pl=null;let i=await n.stop();if(!i||!await Cu(i,n.name))Rl(at("Das Video hat nicht geklappt. Bitte noch einmal versuchen.","The video didn’t work. Please try again."))},sm)},50)}function OM(e,t){if(!Nu())return El();e.classList.add("holding");let n=(s)=>{if(s&&s.pointerId!==t)return;clearTimeout(i),e.classList.remove("holding"),removeEventListener("pointerup",n),removeEventListener("pointercancel",n)},i=setTimeout(()=>{n(),am()},LM);addEventListener("pointerup",n),addEventListener("pointercancel",n)}function om(){if(Ai)return;Fu();let e=[...document.body.children].map((t)=>t.shadowRoot?.querySelector("#yes")).find(Boolean);if(e)e.click();else location.href="/"}var rd={};function lm(){for(let e of Ei.querySelectorAll("[data-sheet]")){let t=(rd[e.dataset.sheet]??0)-(e.dataset.sheet===Mt.sheet?1:0);e.querySelector("span").textContent="●".repeat(Math.max(0,Math.min(6,t))),e.setAttribute("aria-pressed",String(e.dataset.sheet===Mt.sheet))}}function cm(){if(!Ei.childElementCount)for(let e of nn?zu(Au()):Ci){let t=document.createElement("button"),n=document.createElement("canvas"),i=n.getContext("2d");t.dataset.sheet=e,t.setAttribute("aria-label",Ru(e,Vi[e].name)),n.width=bt/4,n.height=vt/4,i.scale(.25,.25),Ou(i,e),t.append(n,document.createElement("span")),Ei.append(t)}lm(),Ei.hidden=!1}var er=null,Br=!1,Hr=new Map,zr=Ai?"team":null,hn=null,$u={pid:ju,room:"SOLO",name:"",watch:!1,send:(e)=>hm(JSON.parse(e))},ad=(e)=>{if(er?.readyState===1)er.send(JSON.stringify(e))},La={pid:"screen",room:"SOLO",name:"",watch:!0,send:(e)=>{let t=JSON.parse(e);if(t.t!=="who"&&t.t!=="quit"&&t.t!=="mirror")ad({t:"mirror",m:t})}},Nl=()=>{if(hn){Ul();let e=hn.save();if(nn)Fp(e);else Gr.set("ff-solo",e)}};function Yu(e){if(Cn("#start").hidden=!0,El(),zr===e)return;if(zr==="solo")Nl();if(zr=e,hn=null,rd={},e==="solo")Cn("#net").hidden=!0,hn=new Wl("SOLO",Date.now,15e4),hn.restore($u,nn?Up():Gr.get("ff-solo")??""),hn.join($u),er?.close();od(Mt.sheet)}var Zn=(e)=>{if(hn)return hn.receive($u,JSON.stringify(e)),!0;if(er?.readyState!==1)return!1;return er.send(JSON.stringify(e)),!0};function od(e){Ul(),qn.clear(),Hr.clear(),Br=!1,Mt.open(e,[]),sd(),Zn({t:"open",sheet:e})}function Ul(){if(!Br||!hn&&er?.readyState!==1)return;for(let[e,t]of Hr){if(t.sent<0)Zn({t:"begin",stroke:{...t.s,done:!1}});else if(t.sent<t.s.pts.length)Zn({t:"more",id:e,pts:t.s.pts.slice(t.sent)});if(t.sent=t.s.pts.length,t.s.done)Zn({t:"end",id:e}),Hr.delete(e)}}function hm(e){if(e.t==="quit")return om();if(e.t==="mirror"){if(!hn)return;if(hn.conns.has(La))hn.leave(La);if(e.on)hn.join(La);return}if(e.t==="who")return rd=e.count,lm();if(e.t==="sheet"){if(!Ai&&e.sheet!==Mt.sheet)return;if(Br&&!Ai)Hr.clear(),qn.clear();Mt.open(e.sheet,e.strokes),sd();for(let n of Hr.values())n.sent=-1,Mt.add(n.s);Br=!0;return}if(!Br)return;if(e.t==="play")return id(e.on,e.variant);if(e.t==="begin")return Mt.add(e.stroke);if(e.t==="undo")return Mt.remove(e.id);let t=Mt.get(e.id);if(!t)return;if(e.t==="end")t.done=!0;else{for(let n of e.pts)t.pts.push(n);Mt.draw(t)}}function um(){let e=(kr.get("name")??"").slice(0,14),t=er=new WebSocket(`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws/fingerfarben?${new URLSearchParams({pid:PM,name:e,...Ai?{watch:"1"}:{}})}`);t.onopen=()=>{if(Cn("#net").hidden=!0,!Ai&&zr==="team")Zn({t:"open",sheet:Mt.sheet});if(hn)ad({t:"solo",wand:ms})},t.onmessage=(n)=>{let i=JSON.parse(n.data);if(!hn||i.t==="quit"||i.t==="mirror")hm(i)},t.onclose=()=>{if(hn?.conns.has(La))hn.leave(La);if(!hn)Br=!1,Cn("#net").hidden=!1;setTimeout(um,1500)}}var qn=new Map,BM=Ku(8),zM=0,Ra=Qu.getBoundingClientRect(),Ju=()=>{Ra=Qu.getBoundingClientRect()};new ResizeObserver(Ju).observe(Qs);var qu=(e)=>[Math.round((e.clientX-Ra.left)/Ra.width*bt),Math.round((e.clientY-Ra.top)/Ra.height*vt)];function Zu(e,t,n,i){let s=new Set([...qn.values()].map((l)=>l.color)),r=Xi.map((l,c)=>c).filter((l)=>!s.has(l)),a=r.length?r:Xi.map((l,c)=>c),o={id:`${BM}-${zM++}`,tex:Or,size:ed,color:Fr===Dl?a[Math.floor(Math.random()*a.length)]:Fr,region:td?nr:Mt.region(t,n),...i&&{tex:i.tex,size:i.size,color:i.color,region:i.region},pts:[t,n],done:!1};qn.set(e,o),Hr.set(o.id,{s:o,sent:-1}),Mt.add(o)}if(!Ai){Qs.addEventListener("pointerdown",(t)=>{if(t.button>0)return;if(ps)return;if(Pn.running){Zn({t:"play",on:!1}),id(!1);return}if(ms)Zn({t:"play",on:!1});if(Ju(),t.pointerType!=="touch")try{Qs.setPointerCapture(t.pointerId)}catch{}Zu(t.pointerId,...qu(t))}),Qs.addEventListener("pointermove",(t)=>{if(!qn.has(t.pointerId)){if(t.pointerType!=="touch"||ps||ms||Pn.running)return;return Ju(),Zu(t.pointerId,...qu(t))}let n=t.getCoalescedEvents?.()??[];for(let i of n.length?n:[t]){let s=qn.get(t.pointerId),[r,a]=qu(i),o=s.pts.length;if(Math.hypot(r-s.pts[o-2],a-s.pts[o-1])<5)continue;if(s.pts.push(r,a),s.pts.length>=IM)Mt.draw(s),s.done=!0,Zu(t.pointerId,r,a,s)}});let e=(t)=>{let n=qn.get(t.pointerId);if(n)Mt.draw(n),n.done=!0,qn.delete(t.pointerId)};Qs.addEventListener("pointerup",e),Qs.addEventListener("pointercancel",e),Qs.addEventListener("lostpointercapture",(t)=>{if(t.pointerType!=="touch")e(t)});for(let t of["touchstart","touchmove"])addEventListener(t,(n)=>jp(n.touches.length),{passive:!0});for(let t of["pointerup","touchend","click"])addEventListener(t,()=>{if(!qn.size)Uu()});for(let t of["pointerup","click"])Cn("#solo").addEventListener(t,()=>Yu("solo")),Cn("#team").addEventListener(t,()=>Yu("team"));document.addEventListener("visibilitychange",()=>{if(document.hidden)Nl()}),addEventListener("pagehide",Nl),Cn("#help").addEventListener("click",()=>Xu())}var rm=0;requestAnimationFrame(function e(t){for(let n of qn.values())Mt.draw(n);if(Pn.frame(performance.now()),Pl?.frame(),t-rm>40)rm=t,Ul();requestAnimationFrame(e)});Ca();sd();if(nn){Yu("solo"),Dp(()=>{if(Ei.replaceChildren(),!Ei.hidden)cm();if(!zu(Au()).includes(Mt.sheet))od("leer")});for(let e of["pointerdown","pointerup"])addEventListener(e,$p,{capture:!0});document.addEventListener("visibilitychange",()=>{if(document.hidden)Ur()}),setTimeout(()=>Pn.warm(),600),setInterval(()=>{if(!qn.size&&!ps)Nl()},15e3)}else um();})();
