var vt=1600,xt=1200,Ki=["#e5322d","#ff8a1f","#ffd21f","#9bd32c","#23964a","#1fb8b0","#2f7de0","#5b3fc4","#f56bb0","#8a5230","#f4bd94","#2b2b33"],Gn=Ki.length,cr=[26,60,120],rc=["Glatt","Wachsmalstift","Glitzer","Punkte","Streifen","Sterne","Herzen","Karo","Wellen","Fell","Mauer","Schuppen"],oi=rc.length,li=["leer","leer-2","bagger","radlader","kipper","mischer","kran","walze","traktor","feuerwehr","zug","flugzeug","rennwagen","rennen","polizei","krankenwagen","bus","motorrad","monstertruck","muellauto","gueterzug","hubschrauber","marienkaefer","krake","fisch","schmetterling","katze","dino","schildkroete","pinguin","eule","roboter","haus","auto","rakete","boot","blume","eis","schneemann","formen"],ac=6,ja={bagger:4,feuerwehr:4,rennwagen:4,dino:4,katze:4,fisch:4,rakete:4,eis:4,auto:4,schmetterling:4},Dd=60,hr=-2,Qa=40,eo=2e4,oc=4e5;var zm=20,Qr=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n;function cc(e,t){if(!Array.isArray(e)||!e.length||e.length%2||e.length>t)return null;if(!e.every((n)=>typeof n==="number"&&Number.isFinite(n)))return null;return e.map((n,i)=>Math.round(Math.max(-100,Math.min((i%2?xt:vt)+100,n))))}function lc(e){if(!e||typeof e!=="object")return null;let t=e,n=cc(t.pts,eo);if(!n||!Nd(t.id))return null;if(!Qr(t.tex,0,oi)||!Qr(t.color,0,Gn)||!Qr(t.size,0,cr.length-1)||!Qr(t.region,hr,Dd))return null;return{id:t.id,tex:t.tex,color:t.color,size:t.size,region:t.region,pts:n,done:t.done===!0}}var Nd=(e)=>typeof e==="string"&&/^[a-z0-9]{4,12}-\d{1,9}$/.test(e);function km(e){if(!e||typeof e!=="object")return null;let t=e;if(t.t==="play")return Qr(t.variant,0,ac-1)?{t:"play",on:t.on===!0,variant:t.variant}:null;if(t.t==="begin"){let i=lc(t.stroke);return i&&{t:"begin",stroke:i}}if(t.t==="sheet"){if(!li.includes(t.sheet)||!Array.isArray(t.strokes))return null;let i=oc,s=t.strokes.map(lc).filter((r)=>!!r&&(i-=r.pts.length)>=0);return{t:"sheet",sheet:t.sheet,strokes:s}}if(!Nd(t.id))return null;if(t.t==="end"||t.t==="undo")return{t:t.t,id:t.id};let n=t.t==="more"&&cc(t.pts,eo);return n?{t:"more",id:t.id,pts:n}:null}var to=({id:e,tex:t,color:n,size:i,region:s,pts:r,done:a})=>({id:e,tex:t,color:n,size:i,region:s,pts:r,done:a});class hc{code;now;maxSheet;random;conns=new Map;sheets=new Map;emptyAt=0;solos=new Set;star=null;live=null;constructor(e,t=Date.now,n=oc,i=Math.random){this.code=e;this.now=t;this.maxSheet=n;this.random=i}join(e){if(this.conns.set(e,null),!e.watch)return;this.show(e,this.busiest()??"leer"),this.direct(!0)}leave(e){if(this.finish(e),this.conns.delete(e),this.solos.delete(e),!this.conns.size)this.emptyAt=this.now();this.who()}receive(e,t){let n;try{n=JSON.parse(typeof t==="string"?t:new TextDecoder().decode(t))}catch{return}if(!n||typeof n!=="object"||e.watch||!this.conns.has(e))return;if(n.t==="quit")return this.cast({t:"quit"});if(n.t==="solo"){if(this.finish(e),this.conns.set(e,null),this.solos.add(e),n.wand===!0)this.star=e;return this.who()}if(n.t==="mirror"){let a=e===this.live&&km(n.m);if(a){for(let o of this.conns.keys())if(o.watch)o.send(JSON.stringify(a))}return}if(n.t==="open"){if(!li.includes(n.sheet))return;return this.solos.delete(e),this.finish(e),this.show(e,n.sheet),this.who()}let i=this.conns.get(e);if(!i)return;let s=this.sheet(i);if(n.t==="begin")return this.begin(e,i,s,n.stroke);if(n.t==="play")return this.play(i,n.on===!0);if(n.t==="undo"){this.play(i,!1);let a=s.strokes.findLastIndex((l)=>l.pid===e.pid&&l.done);if(a<0||a<s.strokes.length-Qa)return;let[o]=s.strokes.splice(a,1);return s.numbers-=o.pts.length,this.cast({t:"undo",id:o.id},i)}if(n.t==="clear")return this.play(i,!1),this.sheets.delete(i),this.cast({t:"sheet",sheet:i,strokes:[]},i);let r=s.strokes.findLast((a)=>a.id===n.id&&a.by===e&&!a.done);if(!r)return;if(n.t==="end")r.done=!0,this.cast({t:"end",id:r.id},i,e);else if(n.t==="more"){let a=cc(n.pts,eo-r.pts.length);if(!a)return;for(let o of a)r.pts.push(o);s.numbers+=a.length,this.cast({t:"more",id:r.id,pts:a},i,e),this.trim(s)}}next(e,t){if(t.variant<0)return 0;let n=Array.from({length:ja[e]??ac},(s,r)=>r);t.seen.push(t.variant);let i=n.filter((s)=>!t.seen.includes(s));if(!i.length)t.seen=[t.variant],i=n.filter((s)=>s!==t.variant);return i[Math.floor(this.random()*i.length)]}play(e,t){let n=this.sheet(e);if(n.playing===t)return;if(n.playing=t,t)n.variant=this.next(e,n);this.cast({t:"play",on:t,variant:Math.max(0,n.variant)},e)}take(e){return(this.sheets.get(e)?.strokes??[]).map(to)}lay(e,t,n){let i=this.sheet(t);i.strokes=[],i.numbers=0,i.playing=!1;for(let s of n){this.begin(e,t,i,s);for(let r of i.strokes.slice(-1))r.done=!0}this.cast({t:"sheet",sheet:t,strokes:i.strokes.map(to)},t,e)}begin(e,t,n,i){let s=lc(i);if(!s)return;let r=n.strokes.findIndex((o)=>o.id===s.id);if(r>=0&&n.strokes[r].pid!==e.pid)return;if(n.strokes.filter((o)=>o.by===e&&!o.done).length>=zm)return;let a={...s,done:!1,pid:e.pid,by:e};if(r>=0)n.numbers-=n.strokes[r].pts.length,n.strokes[r]=a;else n.strokes.push(a);n.numbers+=a.pts.length,this.cast({t:"begin",stroke:to(a)},t,e),this.trim(n)}trim(e){while(e.numbers>this.maxSheet&&e.strokes[0]?.done)e.numbers-=e.strokes.shift().pts.length}sheet(e){let t=this.sheets.get(e);if(!t)this.sheets.set(e,t={strokes:[],numbers:0,playing:!1,variant:-1,seen:[]});return t}show(e,t){let n=this.sheet(t);if(!this.count()[t])n.playing=!1;if(this.conns.set(e,t),e.send(JSON.stringify({t:"sheet",sheet:t,strokes:n.strokes.map(to)})),n.playing)e.send(JSON.stringify({t:"play",on:!0,variant:Math.max(0,n.variant)}))}finish(e){let t=this.conns.get(e);if(!t)return;for(let n of this.sheet(t).strokes)if(n.by===e&&!n.done)n.done=!0,this.cast({t:"end",id:n.id},t,e)}count(){let e={};for(let[t,n]of this.conns)if(n&&!t.watch)e[n]=(e[n]??0)+1;return e}busiest(){return Object.entries(this.count()).sort((e,t)=>t[1]-e[1])[0]?.[0]??null}who(){this.cast({t:"who",count:this.count()});let e=this.busiest(),t=this.count();if(e){for(let[n,i]of this.conns)if(n.watch&&(t[i]??0)<t[e])this.show(n,e)}this.direct()}direct(e=!1){let t=[...this.conns.keys()].filter((i)=>i.watch);if(!this.star||!this.solos.has(this.star))this.star=[...this.solos].at(-1)??null;let n=t.length&&!this.busiest()?this.star:null;if(n===this.live&&!e)return;if(this.live&&this.live!==n)this.live.send(JSON.stringify({t:"mirror",on:!1}));if(this.live=n,!n)return;for(let i of t)this.conns.set(i,null);n.send(JSON.stringify({t:"mirror",on:!0}))}cast(e,t,n){let i=JSON.stringify(e);for(let[s,r]of this.conns)if(s!==n&&(!t||r===t))s.send(i)}}var gf="188";var _f=0,Hc=1,xf=2;var fa=1,No=2,Cr=3,Rr=0,zn=1,xn=2,Us=0,pa=1,Gc=2,Vc=3,Wc=4,vf=5;var Ir=100,yf=101,Mf=102,bf=103,Sf=104,wf=200,Tf=201,Af=202,Ef=203,Cf=204,Rf=205,If=206,Lf=207,Pf=208,Df=209,Nf=210,Uf=211,Ff=212,Of=213,Bf=214,zf=0,kf=1,Hf=2,Xc=3,Gf=4,Vf=5,Wf=6,Xf=7,qf=0,Zf=1,$f=2,yi=0,qc=1,Zc=2,$c=3,Yc=4,Jc=5,Kc=6,jc=7;var Fs=301,ns=302,ma=303,ga=304,Uo=1e3,Fo=1001,Oo=1002,Xn=1003,Bo=1004;var Qc=1005;var Qn=1006,Yf=1007;var Lr=1008;var fi=1009,Jf=1010,Kf=1011,_a=1012,eh=1013,is=1014,Mi=1015,bi=1016,th=1017,nh=1018,Os=1020,jf=35902,Qf=35899,e0=1021,t0=1022,Hi=1023,Bs=1026,Gi=1027,n0=1028,ih=1029,zs=1030,sh=1031;var rh=1033,zo=33776,ko=33777,Ho=33778,Go=33779,ah=35840,oh=35841,lh=35842,ch=35843,hh=36196,uh=37492,dh=37496,fh=37488,ph=37489,Vo=37490,mh=37491,gh=37808,_h=37809,xh=37810,vh=37811,yh=37812,Mh=37813,bh=37814,Sh=37815,wh=37816,Th=37817,Ah=37818,Eh=37819,Ch=37820,Rh=37821,Ih=36492,Lh=36494,Ph=36495,Dh=36283,Nh=36284,Wo=36285,Uh=36286;var Fh=0,i0=1,ks="",Hs="srgb",Oh="srgb-linear",Bh="linear",Pt="srgb";var s0=512,r0=513,a0=514,zh=515,o0=516,l0=517,kh=518,Hh=519;var Gh="300 es",Vh=2e3;function Hm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Gm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Gm.Float16Array=Float16Array;function Vm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ca(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function c0(){let e=ca("canvas");return e.style.display="block",e}var Ud={},Ar=null;function Wh(...e){let t="THREE."+e.shift();if(Ar)Ar("log",t,...e);else console.log(t,...e)}function h0(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ze(...e){e=h0(e);let t="THREE."+e.shift();if(Ar)Ar("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function qe(...e){e=h0(e);let t="THREE."+e.shift();if(Ar)Ar("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function vi(...e){let t=e.join(" ");if(t in Ud)return;Ud[t]=!0,Ze(...e)}function u0(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var d0={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Vi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uc=Math.PI/180,Lo=180/Math.PI;function Pr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[e&255]+wn[e>>8&255]+wn[e>>16&255]+wn[e>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[n&63|128]+wn[n>>8&255]+"-"+wn[n>>16&255]+wn[n>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function ct(e,t,n){return Math.max(t,Math.min(n,e))}function Wm(e,t){return(e%t+t)%t}function dc(e,t,n){return(1-n)*e+n*t}function Xo(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Xh(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xm(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Xh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function qm(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Xh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class pe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],m=s[r+2],_=s[r+3];if(h!==_||o!==u||l!==d||c!==m){let y=o*u+l*d+c*m+h*_;if(y<0)u=-u,d=-d,m=-m,_=-_,y=-y;let p=1-a;if(y<.9995){let f=Math.acos(y),v=Math.sin(f);p=Math.sin(p*f)/v,a=Math.sin(a*f)/v,o=o*p+u*a,l=l*p+d*a,c=c*p+m*a,h=h*p+_*a}else{o=o*p+u*a,l=l*p+d*a,c=c*p+m*a,h=h*p+_*a;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],m=s[r+3];return e[t]=a*m+c*h+o*d-l*u,e[t+1]=o*m+c*u+l*h-a*d,e[t+2]=l*m+c*d+a*u-o*h,e[t+3]=c*m-a*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"YXZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"ZXY":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"ZYX":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"YZX":this._x=u*c*h+l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h-u*d*m;break;case"XZY":this._x=u*c*h-l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h+u*d*m;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var fc=new U,Fd=new Wi;class Ke{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],m=n[8],_=i[0],y=i[3],p=i[6],f=i[1],v=i[4],x=i[7],M=i[2],T=i[5],A=i[8];return s[0]=r*_+a*f+o*M,s[3]=r*y+a*v+o*T,s[6]=r*p+a*x+o*A,s[1]=l*_+c*f+h*M,s[4]=l*y+c*v+h*T,s[7]=l*p+c*x+h*A,s[2]=u*_+d*f+m*M,s[5]=u*y+d*v+m*T,s[8]=u*p+d*x+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,m=t*h+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=h*_,e[1]=(i*l-c*n)*_,e[2]=(a*n-i*r)*_,e[3]=u*_,e[4]=(c*t-i*o)*_,e[5]=(i*s-a*t)*_,e[6]=d*_,e[7]=(n*o-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pc.makeScale(e,t)),this}rotate(e){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var pc=new Ke,Od=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ut=Zm();function zi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Tr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ur;class qh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(ur===void 0)ur=ca("canvas");ur.width=e.width,ur.height=e.height;let i=ur.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=zi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(zi(t[n]/255)*255);else t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var $m=0;class xa{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(mc(i[r].image));else s.push(mc(i[r]))}else s=mc(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function mc(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return qh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Ze("Texture: Unable to serialize Texture."),{}}var Ym=0,gc=new U;class _n extends Vi{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=_n.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Pr(),this.name="",this.source=new xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=300;_n.DEFAULT_ANISOTROPY=1;class Gt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],m=o[9],_=o[2],y=o[6],p=o[10];if(Math.abs(c-u)<.01&&Math.abs(h-_)<.01&&Math.abs(m-y)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+_)<.1&&Math.abs(m+y)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(d+1)/2,M=(p+1)/2,T=(c+u)/4,A=(h+_)/4,g=(m+y)/4;if(v>x&&v>M)if(v<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(v),i=T/n,s=A/n;else if(x>M)if(x<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(x),n=T/i,s=g/i;else if(M<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(M),n=A/s,i=g/s;return this.set(n,i,s,t),this}let f=Math.sqrt((y-m)*(y-m)+(h-_)*(h-_)+(u-c)*(u-c));if(Math.abs(f)<.001)f=1;return this.x=(y-m)/f,this.y=(h-_)/f,this.z=(u-c)/f,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zh extends Vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new _n({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new xa(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends Zh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class qo extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $h extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ct{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,u,d,m,_,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,u,d,m,_,y)}set(e,t,n,i,s,r,a,o,l,c,h,u,d,m,_,y){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=_,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/dr.setFromMatrixColumn(e,0).length(),s=1/dr.setFromMatrixColumn(e,1).length(),r=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,m=a*c,_=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=d+m*l,t[5]=u-_*l,t[9]=-a*o,t[2]=_-u*l,t[6]=m+d*l,t[10]=r*o}else if(e.order==="YXZ"){let u=o*c,d=o*h,m=l*c,_=l*h;t[0]=u+_*a,t[4]=m*a-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=d*a-m,t[6]=_+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*c,d=o*h,m=l*c,_=l*h;t[0]=u-_*a,t[4]=-r*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=r*c,t[9]=_-u*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*c,d=r*h,m=a*c,_=a*h;t[0]=o*c,t[4]=m*l-d,t[8]=u*l+_,t[1]=o*h,t[5]=_*l+u,t[9]=d*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,d=r*l,m=a*o,_=a*l;t[0]=o*c,t[4]=_-u*h,t[8]=m*h+d,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+m,t[10]=u-_*h}else if(e.order==="XZY"){let u=r*o,d=r*l,m=a*o,_=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=u*h+_,t[5]=r*c,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*c,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jm,e,Km)}lookAt(e,t,n){let i=this.elements;if(Vn.subVectors(e,t),Vn.lengthSq()===0)Vn.z=1;if(Vn.normalize(),ji.crossVectors(n,Vn),ji.lengthSq()===0){if(Math.abs(n.z)===1)Vn.x+=1e-4;else Vn.z+=1e-4;Vn.normalize(),ji.crossVectors(n,Vn)}return ji.normalize(),no.crossVectors(Vn,ji),i[0]=ji.x,i[4]=no.x,i[8]=Vn.x,i[1]=ji.y,i[5]=no.y,i[9]=Vn.y,i[2]=ji.z,i[6]=no.z,i[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],m=n[2],_=n[6],y=n[10],p=n[14],f=n[3],v=n[7],x=n[11],M=n[15],T=i[0],A=i[4],g=i[8],b=i[12],E=i[1],L=i[5],R=i[9],B=i[13],O=i[2],F=i[6],X=i[10],j=i[14],z=i[3],ee=i[7],Z=i[11],K=i[15];return s[0]=r*T+a*E+o*O+l*z,s[4]=r*A+a*L+o*F+l*ee,s[8]=r*g+a*R+o*X+l*Z,s[12]=r*b+a*B+o*j+l*K,s[1]=c*T+h*E+u*O+d*z,s[5]=c*A+h*L+u*F+d*ee,s[9]=c*g+h*R+u*X+d*Z,s[13]=c*b+h*B+u*j+d*K,s[2]=m*T+_*E+y*O+p*z,s[6]=m*A+_*L+y*F+p*ee,s[10]=m*g+_*R+y*X+p*Z,s[14]=m*b+_*B+y*j+p*K,s[3]=f*T+v*E+x*O+M*z,s[7]=f*A+v*L+x*F+M*ee,s[11]=f*g+v*R+x*X+M*Z,s[15]=f*b+v*B+x*j+M*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],m=e[3],_=e[7],y=e[11],p=e[15],f=o*d-l*u,v=a*d-l*h,x=a*u-o*h,M=r*d-l*c,T=r*u-o*c,A=r*h-a*c;return t*(_*f-y*v+p*x)-n*(m*f-y*M+p*T)+i*(m*v-_*M+p*A)-s*(m*x-_*T+y*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],m=e[12],_=e[13],y=e[14],p=e[15],f=t*a-n*r,v=t*o-i*r,x=t*l-s*r,M=n*o-i*a,T=n*l-s*a,A=i*l-s*o,g=c*_-h*m,b=c*y-u*m,E=c*p-d*m,L=h*y-u*_,R=h*p-d*_,B=u*p-d*y,O=f*B-v*R+x*L+M*E-T*b+A*g;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return e[0]=(a*B-o*R+l*L)*F,e[1]=(i*R-n*B-s*L)*F,e[2]=(_*A-y*T+p*M)*F,e[3]=(u*T-h*A-d*M)*F,e[4]=(o*E-r*B-l*b)*F,e[5]=(t*B-i*E+s*b)*F,e[6]=(y*x-m*A-p*v)*F,e[7]=(c*A-u*x+d*v)*F,e[8]=(r*R-a*E+l*g)*F,e[9]=(n*E-t*R-s*g)*F,e[10]=(m*T-_*x+p*f)*F,e[11]=(h*x-c*T-d*f)*F,e[12]=(a*b-r*L-o*g)*F,e[13]=(t*L-n*b+i*g)*F,e[14]=(_*v-m*M-y*f)*F,e[15]=(c*M-h*v+u*f)*F,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,m=s*h,_=r*c,y=r*h,p=a*h,f=o*l,v=o*c,x=o*h,{x:M,y:T,z:A}=n;return i[0]=(1-(_+p))*M,i[1]=(d+x)*M,i[2]=(m-v)*M,i[3]=0,i[4]=(d-x)*T,i[5]=(1-(u+p))*T,i[6]=(y+f)*T,i[7]=0,i[8]=(m+v)*A,i[9]=(y-f)*A,i[10]=(1-(u+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=dr.set(i[0],i[1],i[2]).length(),a=dr.set(i[4],i[5],i[6]).length(),o=dr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ci.copy(this);let l=1/r,c=1/a,h=1/o;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=c,ci.elements[5]*=c,ci.elements[6]*=c,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),m,_;if(o)m=s/(r-s),_=r*s/(r-s);else if(a===2e3)m=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),m,_;if(o)m=1/(r-s),_=r/(r-s);else if(a===2e3)m=-2/(r-s),_=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var dr=new U,ci=new Ct,Jm=new U(0,0,0),Km=new U(1,1,1),ji=new U,no=new U,Vn=new U,zd=new Ct,kd=new Wi;class ki{constructor(e=0,t=0,n=0,i=ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ct(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-ct(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kd.setFromEuler(this),this.setFromQuaternion(kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ki.DEFAULT_ORDER="XYZ";class Zo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var jm=0,Hd=new U,fr=new Wi,Di=new Ct,io=new U,ea=new U,Qm=new U,eg=new Wi,Gd=new U(1,0,0),Vd=new U(0,1,0),Wd=new U(0,0,1),Xd={type:"added"},tg={type:"removed"},pr={type:"childadded",child:null},_c={type:"childremoved",child:null},xc=!0,vc=!0;class An extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();let e=new U,t=new ki,n=new Wi,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Ke}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=xc,this.matrixWorldAutoUpdate=vc,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)io.copy(e);else io.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Di.lookAt(ea,io,this.up);else Di.lookAt(io,ea,this.up);if(this.quaternion.setFromRotationMatrix(Di),i)Di.extractRotation(i.matrixWorld),fr.setFromRotationMatrix(Di),this.quaternion.premultiply(fr.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return qe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xd),pr.child=e,this.dispatchEvent(pr),pr.child=null;else qe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(tg),_c.child=e,this.dispatchEvent(_c),_c.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld);return e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xd),pr.child=e,this.dispatchEvent(pr),pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,Qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,eg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc=e}}An.DEFAULT_UP=new U(0,1,0);class zt extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}var ng={type:"move"};class va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let y=t.getJointPose(_,n),p=this._getHandJoint(l,_);if(y!==null)p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius;p.visible=y!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,m=.005;if(l.inputState.pinching&&u>d+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(ng)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Es={h:0,s:0,l:0};function yc(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=Wm(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=yc(r,s,e+.3333333333333333),this.g=yc(r,s,e),this.b=yc(r,s,e-.3333333333333333)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ze("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=f0[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Ze("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ut.workingToColorSpace(Tn.copy(this),e),Math.round(ct(Tn.r*255,0,255))*65536+Math.round(ct(Tn.g*255,0,255))*256+Math.round(ct(Tn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Tn.copy(this),t);let{r:n,g:i,b:s}=Tn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e="srgb"){ut.workingToColorSpace(Tn.copy(this),e);let{r:t,g:n,b:i}=Tn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(hi),e.getHSL(Es),hi.s===0)hi.h=Es.h;if(Es.s===0)Es.h=hi.h;let n=dc(hi.h,Es.h,t),i=dc(hi.s,Es.s,t),s=dc(hi.l,Es.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Tn=new je;je.NAMES=f0;class $o extends An{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var ui=new U,Ni=new U,Mc=new U,Ui=new U,mr=new U,gr=new U,qd=new U,bc=new U,Sc=new U,wc=new U,Tc=new Gt,Ac=new Gt,Ec=new Gt;class Bi{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ui.subVectors(e,t),i.cross(ui);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ui.subVectors(i,t),Ni.subVectors(n,t),Mc.subVectors(e,t);let r=ui.dot(ui),a=ui.dot(Ni),o=ui.dot(Mc),l=Ni.dot(Ni),c=Ni.dot(Mc),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,m=(r*c-a*o)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Ui)===null)return!1;return Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Ui)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Ui.x),o.addScaledVector(r,Ui.y),o.addScaledVector(a,Ui.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Tc.setScalar(0),Ac.setScalar(0),Ec.setScalar(0),Tc.fromBufferAttribute(e,t),Ac.fromBufferAttribute(e,n),Ec.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Tc,s.x),r.addScaledVector(Ac,s.y),r.addScaledVector(Ec,s.z),r}static isFrontFacing(e,t,n,i){return ui.subVectors(n,t),Ni.subVectors(e,t),ui.cross(Ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ui.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Bi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;mr.subVectors(i,n),gr.subVectors(s,n),bc.subVectors(e,n);let o=mr.dot(bc),l=gr.dot(bc);if(o<=0&&l<=0)return t.copy(n);Sc.subVectors(e,i);let c=mr.dot(Sc),h=gr.dot(Sc);if(c>=0&&h<=c)return t.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(mr,r);wc.subVectors(e,s);let d=mr.dot(wc),m=gr.dot(wc);if(m>=0&&d<=m)return t.copy(s);let _=d*l-o*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(gr,a);let y=c*m-d*h;if(y<=0&&h-c>=0&&d-m>=0)return qd.subVectors(s,i),a=(h-c)/(h-c+(d-m)),t.copy(i).addScaledVector(qd,a);let p=1/(y+_+u);return r=_*p,a=u*p,t.copy(n).addScaledVector(mr,r).addScaledVector(gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Xi{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,di);else di.fromBufferAttribute(s,r);di.applyMatrix4(e.matrixWorld),this.expandByPoint(di)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();so.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();so.copy(n.boundingBox)}so.applyMatrix4(e.matrixWorld),this.union(so)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(ta),ro.subVectors(this.max,ta),_r.subVectors(e.a,ta),xr.subVectors(e.b,ta),vr.subVectors(e.c,ta),!Cc(ig,_r,xr,vr,ro))return!1;Qi.subVectors(xr,_r),es.subVectors(vr,xr),Cs.subVectors(_r,vr);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Cs.z,Cs.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Cs.z,0,-Cs.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Cs.y,Cs.x,0];if(!Cc(t,_r,xr,vr,ro))return!1;return ao.crossVectors(Qi,es),t=[ao.x,ao.y,ao.z],Cc(t,_r,xr,vr,ro)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(di).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Fi=[new U,new U,new U,new U,new U,new U,new U,new U],di=new U,so=new Xi,_r=new U,xr=new U,vr=new U,Qi=new U,es=new U,Cs=new U,ta=new U,ro=new U,ao=new U,Rs=new U,ig=[1,0,0,0,1,0,0,0,1];function Cc(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Rs.fromArray(e,r);let o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=t.dot(Rs),c=n.dot(Rs),h=i.dot(Rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nn=new U,oo=new pe,sg=0;class Zt extends Vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Xh(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qm(e,this.array)}}class Yo extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Jo extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Rt extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var rg=new Xi,na=new U,Rc=new U;class Gs{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else rg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(na,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(Rc)),this.expandByPoint(na.copy(e.center).sub(Rc));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var ag=0,jn=new Ct,Ic=new An,yr=new U,Wn=new Xi,ia=new Xi,gi=new U,lo=new U,co=new U;class Jt extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(Hm(e)?Jo:Yo)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return Ic.lookAt(e),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Xi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Wn.setFromBufferAttribute(s),this.morphTargetsRelative)lo.addVectors(this.boundingBox.min,Wn.min),co.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(lo),this.boundingBox.expandByPoint(co);else this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Gs;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(ia.setFromBufferAttribute(a),this.morphTargetsRelative)lo.addVectors(Wn.min,ia.min),co.addVectors(Wn.max,ia.max),Wn.expandByPoint(lo),Wn.expandByPoint(co);else Wn.expandByPoint(ia.min),Wn.expandByPoint(ia.max)}Wn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)gi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(gi));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(gi.fromBufferAttribute(a,l),o)yr.fromBufferAttribute(e,l),gi.add(yr);i=Math.max(i,n.distanceToSquared(gi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new U,o[b]=new U;let c=new U,h=new U,u=new U,d=new pe,m=new pe,_=new pe,y=new U,p=new U;function f(b,E,L){l[b]=l[E]=l[L]=1,c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,L),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,E),_.fromBufferAttribute(s,L),h.sub(c),u.sub(c),m.sub(d),_.sub(d);let R=1/(m.x*_.y-_.x*m.y);if(!isFinite(R))return;y.copy(h).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(R),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(R),a[b].add(y),a[E].add(y),a[L].add(y),o[b].add(p),o[E].add(p),o[L].add(p)}let v=this.groups;if(v.length===0)v=[{start:0,count:e.count}];for(let b=0,E=v.length;b<E;++b){let L=v[b],{start:R,count:B}=L;for(let O=R,F=Math.min(e.count,R+B);O<F;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let x=new U,M=new U,T=new U,A=new U;function g(b){T.fromBufferAttribute(i,b),A.copy(T);let E=a[b];if(x.copy(E),x.sub(T.multiplyScalar(T.dot(E))).normalize(),x.lengthSq()===0){if(Math.abs(A.x)<.9)x.set(1,0,0);else x.set(0,1,0);x.crossVectors(A,x).normalize()}M.crossVectors(A,E);let R=M.dot(o[b])<0?-1:1;r.setXYZW(b,x.x,x.y,x.z,R)}for(let b=0,E=n.count;b<E;++b)if(l[b])g(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new U,s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),_=e.getX(u+1),y=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gi.fromBufferAttribute(e,t),gi.normalize(),e.setXYZ(t,gi.x,gi.y,gi.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,m=0;for(let _=0,y=o.length;_<y;_++){if(a.isInterleavedBufferAttribute)d=o[_]*a.data.stride+a.offset;else d=o[_]*c;for(let p=0;p<c;p++)u[m++]=l[d++]}return new Zt(u,c,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Jt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Lc=new U,og=new U,lg=new Ke;class xi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Lc.subVectors(n,t).cross(og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Lc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lg.getNormalMatrix(e),i=this.coplanarPoint(Lc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var cg=0;class Vs extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new je().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new xi().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new pe().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Oi=new U,Pc=new U,ho=new U,uo=new U;class Yh{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Pc.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),uo.copy(this.origin).sub(Pc);let s=e.distanceTo(t)*.5,r=-this.direction.dot(ho),a=uo.dot(this.direction),o=-uo.dot(ho),l=uo.lengthSq(),c=Math.abs(1-r*r),h,u,d,m;if(c>0)if(h=r*o-a,u=r*a-o,m=s*c,h>=0)if(u>=-m)if(u<=m){let _=1/c;h*=_,u*=_,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-m)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=m)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Pc).addScaledVector(ho,u);return d}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h;else a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,m=t.x-r.x,_=t.y-r.y,y=t.z-r.z,p=n.x-r.x,f=n.y-r.y,v=n.z-r.z,x=Math.abs(o),M=Math.abs(l),T=Math.abs(c),A,g,b,E,L,R,B,O,F,X,j,z;if(x>=M&&x>=T)if(b=o,R=h,F=m,z=p,o>=0)A=l,g=c,E=u,L=d,B=_,O=y,X=f,j=v;else A=c,g=l,E=d,L=u,B=y,O=_,X=v,j=f;else if(M>=T)if(b=l,R=u,F=_,z=f,l>=0)A=c,g=o,E=d,L=h,B=y,O=m,X=v,j=p;else A=o,g=c,E=h,L=d,B=m,O=y,X=p,j=v;else if(b=c,R=d,F=y,z=v,c>=0)A=o,g=l,E=h,L=u,B=m,O=_,X=p,j=f;else A=l,g=o,E=u,L=h,B=_,O=m,X=f,j=p;if(b===0)return null;let ee=A/b,Z=g/b,K=1/b,Ee=E-ee*R,we=L-Z*R,Q=B-ee*F,ae=O-Z*F,Le=X-ee*z,ke=j-Z*z,Be=Le*ae-ke*Q,Te=Ee*ke-we*Le,gt=Q*we-ae*Ee;if(i){if(Be<0||Te<0||gt<0)return null}else if((Be<0||Te<0||gt<0)&&(Be>0||Te>0||gt>0))return null;let it=Be+Te+gt;if(it===0)return null;let We=K*(Be*R+Te*F+gt*z);if(it>0?We<0:We>0)return null;return this.at(We/it,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qi extends Vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Zd=new Ct,Is=new Yh,fo=new Gs,$d=new U,po=new U,mo=new U,go=new U,Yd=new U,Jd=new U,Kd=new U,_o=new pe,xo=new pe,vo=new pe,Dc=new Gt,yo=new Gt,jd=new U,Mo=new U;class bt extends An{constructor(e=new Jt,t=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){yo.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(Dc.fromBufferAttribute(r[l],t),a)yo.addScaledVector(Dc,h);else yo.addScaledVector(Dc.sub(n),h)}n.add(yo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(fo.copy(n.boundingSphere),fo.applyMatrix4(s),Is.copy(e.ray).recast(e.near),fo.containsPoint(Is.origin)===!1){if(Is.intersectSphere(fo,$d)===null)return;if(Is.origin.distanceToSquared($d)>(e.far-e.near)**2)return}if(Zd.copy(s).invert(),Is.copy(e.ray).applyMatrix4(Zd),n.boundingBox!==null){if(Is.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Is)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let m=0,_=u.length;m<_;m++){let y=u[m],p=r[y.materialIndex],f=Math.max(y.start,d.start),v=Math.min(a.count,Math.min(y.start+y.count,d.start+d.count));for(let x=f,M=v;x<M;x+=3){let T=a.getX(x),A=a.getX(x+1),g=a.getX(x+2);if(i=bo(this,p,e,n,l,c,h,T,A,g),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let y=m,p=_;y<p;y+=3){let f=a.getX(y),v=a.getX(y+1),x=a.getX(y+2);if(i=bo(this,r,e,n,l,c,h,f,v,x),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,_=u.length;m<_;m++){let y=u[m],p=r[y.materialIndex],f=Math.max(y.start,d.start),v=Math.min(o.count,Math.min(y.start+y.count,d.start+d.count));for(let x=f,M=v;x<M;x+=3){let T=x,A=x+1,g=x+2;if(i=bo(this,p,e,n,l,c,h,T,A,g),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let y=m,p=_;y<p;y+=3){let f=y,v=y+1,x=y+2;if(i=bo(this,r,e,n,l,c,h,f,v,x),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function hg(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Mo.copy(o),Mo.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Mo);if(c<n.near||c>n.far)return null;return{distance:c,point:Mo.clone(),object:e}}function bo(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,po),e.getVertexAttribute("position",l,mo),e.getVertexAttribute("position",c,go);let h=hg(e,t,n,i,po,mo,go,jd);if(h){let u=new U;if(Bi.getBarycoord(jd,po,mo,go,u),s)e.getVertexAttribute("uv",o,_o),e.getVertexAttribute("uv",l,xo),e.getVertexAttribute("uv",c,vo),h.uv=new pe().addScaledVector(_o,u.x).addScaledVector(xo,u.y).addScaledVector(vo,u.z);if(r)e.getVertexAttribute("uv1",o,_o),e.getVertexAttribute("uv1",l,xo),e.getVertexAttribute("uv1",c,vo),h.uv1=new pe().addScaledVector(_o,u.x).addScaledVector(xo,u.y).addScaledVector(vo,u.z);if(a){if(e.getVertexAttribute("normal",o,Yd),e.getVertexAttribute("normal",l,Jd),e.getVertexAttribute("normal",c,Kd),h.normal=new U().addScaledVector(Yd,u.x).addScaledVector(Jd,u.y).addScaledVector(Kd,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new U,materialIndex:0};Bi.getNormal(po,mo,go,d.normal),h.face=d,h.barycoord=u}return h}class Ko extends _n{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Po extends Zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Mr=new Ct,Qd=new Ct,So=[],ef=new Xi,ug=new Ct,sa=new bt,ra=new Gs;class jo extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Po(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ug)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Xi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),ef.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(ef)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Gs;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),ra.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ra.copy(this.boundingSphere),ra.applyMatrix4(n),e.ray.intersectsSphere(ra)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Mr),Qd.multiplyMatrices(n,Mr),sa.matrixWorld=Qd,sa.raycast(e,So);for(let r=0,a=So.length;r<a;r++){let o=So[r];o.instanceId=s,o.object=this,t.push(o)}So.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Po(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Ko(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Ls=new Gs,dg=new pe(.5,.5),wo=new U;class Ds{constructor(e=new xi,t=new xi,n=new xi,i=new xi,s=new xi,r=new xi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],_=s[9],y=s[10],p=s[11],f=s[12],v=s[13],x=s[14],M=s[15];if(i[0].setComponents(l-r,d-c,p-m,M-f).normalize(),i[1].setComponents(l+r,d+c,p+m,M+f).normalize(),i[2].setComponents(l+a,d+h,p+_,M+v).normalize(),i[3].setComponents(l-a,d-h,p-_,M-v).normalize(),n)i[4].setComponents(o,u,y,x).normalize(),i[5].setComponents(l-o,d-u,p-y,M-x).normalize();else if(i[4].setComponents(l-o,d-u,p-y,M-x).normalize(),t===2e3)i[5].setComponents(l+o,d+u,p+y,M+x).normalize();else if(t===2001)i[5].setComponents(o,u,y,x).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=dg.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(wo.x=i.normal.x>0?e.max.x:e.min.x,wo.y=i.normal.y>0?e.max.y:e.min.y,wo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var tf=new Ct;class Qo{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(tf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ds;n[i].setFromProjectionMatrix(tf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ds;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Qo().copy(this)}}class el extends _n{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ss extends _n{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rs extends _n{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class tl extends rs{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class nl extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qn extends Jt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2));function m(_,y,p,f,v,x,M,T,A,g,b){let E=x/A,L=M/g,R=x/2,B=M/2,O=T/2,F=A+1,X=g+1,j=0,z=0,ee=new U;for(let Z=0;Z<X;Z++){let K=Z*L-B;for(let Ee=0;Ee<F;Ee++){let we=Ee*E-R;ee[_]=we*f,ee[y]=K*v,ee[p]=O,l.push(ee.x,ee.y,ee.z),ee[_]=0,ee[y]=0,ee[p]=T>0?1:-1,c.push(ee.x,ee.y,ee.z),h.push(Ee/A),h.push(1-Z/g),j+=1}}for(let Z=0;Z<g;Z++)for(let K=0;K<A;K++){let Ee=u+K+F*Z,we=u+K+F*(Z+1),Q=u+(K+1)+F*(Z+1),ae=u+(K+1)+F*Z;o.push(Ee,we,ae),o.push(we,Q,ae),z+=6}a.addGroup(d,z,b),d+=z,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ya extends Jt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new U,c=new pe;r.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[u]/e+1)/2,c.y=(r[u+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ya(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zn extends Jt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],m=0,_=[],y=n/2,p=0;if(f(),r===!1){if(e>0)v(!0);if(t>0)v(!1)}this.setIndex(c),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(d,2));function f(){let x=new U,M=new U,T=0,A=(t-e)/n;for(let g=0;g<=s;g++){let b=[],E=g/s,L=E*(t-e)+e;for(let R=0;R<=i;R++){let B=R/i,O=B*o+a,F=Math.sin(O),X=Math.cos(O);M.x=L*F,M.y=-E*n+y,M.z=L*X,h.push(M.x,M.y,M.z),x.set(F,A,X).normalize(),u.push(x.x,x.y,x.z),d.push(B,1-E),b.push(m++)}_.push(b)}for(let g=0;g<i;g++)for(let b=0;b<s;b++){let E=_[b][g],L=_[b+1][g],R=_[b+1][g+1],B=_[b][g+1];if(e>0||b!==0)c.push(E,L,B),T+=3;if(t>0||b!==s-1)c.push(L,R,B),T+=3}l.addGroup(p,T,0),p+=T}function v(x){let M=m,T=new pe,A=new U,g=0,b=x===!0?e:t,E=x===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,y*E,0),u.push(0,E,0),d.push(.5,.5),m++;let L=m;for(let R=0;R<=i;R++){let O=R/i*o+a,F=Math.cos(O),X=Math.sin(O);A.x=b*X,A.y=y*E,A.z=b*F,h.push(A.x,A.y,A.z),u.push(0,E,0),T.x=F*.5+.5,T.y=X*.5*E+.5,d.push(T.x,T.y),m++}for(let R=0;R<i;R++){let B=M+R,O=L+R;if(x===!0)c.push(O,O+1,B);else c.push(O+1,O,B);g+=3}l.addGroup(p,g,x===!0?1:2),p+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class as extends Zn{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new as(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class il extends Jt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(s.slice(),3)),this.setAttribute("uv",new Rt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let v=new U,x=new U,M=new U;for(let T=0;T<t.length;T+=3)d(t[T+0],v),d(t[T+1],x),d(t[T+2],M),o(v,x,M,f)}function o(f,v,x,M){let T=M+1,A=[];for(let g=0;g<=T;g++){A[g]=[];let b=f.clone().lerp(x,g/T),E=v.clone().lerp(x,g/T),L=T-g;for(let R=0;R<=L;R++)if(R===0&&g===T)A[g][R]=b;else A[g][R]=b.clone().lerp(E,R/L)}for(let g=0;g<T;g++)for(let b=0;b<2*(T-g)-1;b++){let E=Math.floor(b/2);if(b%2===0)u(A[g][E+1]),u(A[g+1][E]),u(A[g][E]);else u(A[g][E+1]),u(A[g+1][E+1]),u(A[g+1][E])}}function l(f){let v=new U;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(f),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function c(){let f=new U;for(let v=0;v<s.length;v+=3){f.x=s[v+0],f.y=s[v+1],f.z=s[v+2];let x=y(f)/2/Math.PI+.5,M=p(f)/Math.PI+.5;r.push(x,1-M)}m(),h()}function h(){for(let f=0;f<r.length;f+=6){let v=r[f+0],x=r[f+2],M=r[f+4],T=Math.max(v,x,M),A=Math.min(v,x,M);if(T>.9&&A<.1){if(v<.2)r[f+0]+=1;if(x<.2)r[f+2]+=1;if(M<.2)r[f+4]+=1}}}function u(f){s.push(f.x,f.y,f.z)}function d(f,v){let x=f*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function m(){let f=new U,v=new U,x=new U,M=new U,T=new pe,A=new pe,g=new pe;for(let b=0,E=0;b<s.length;b+=9,E+=6){f.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),T.set(r[E+0],r[E+1]),A.set(r[E+2],r[E+3]),g.set(r[E+4],r[E+5]),M.copy(f).add(v).add(x).divideScalar(3);let L=y(M);_(T,E+0,f,L),_(A,E+2,v,L),_(g,E+4,x,L)}}function _(f,v,x,M){if(M<0&&f.x===1)r[v]=f.x-1;if(x.x===0&&x.z===0)r[v]=M/2/Math.PI+.5}function y(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new il(e.vertices,e.indices,e.radius,e.detail)}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new pe:new U);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],s=[],r=[],a=new U,o=new Ct;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new U)}s[0]=new U,r[0]=new U;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ct(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,m))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(ct(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)d=-d;for(let m=1;m<=e;m++)s[m].applyMatrix4(o.makeRotationAxis(i[m],d*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ma extends ti{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new pe){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Jh extends Ma{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Kh(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var nf=new U,sf=new U,Nc=new Kh,Uc=new Kh,Fc=new Kh;class ba extends ti{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else sf.subVectors(i[0],i[1]).add(i[0]),l=sf;let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else nf.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=nf;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(c),d);if(_<1e-4)_=1;if(m<1e-4)m=_;if(y<1e-4)y=_;Nc.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,m,_,y),Uc.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,m,_,y),Fc.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,m,_,y)}else if(this.curveType==="catmullrom")Nc.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),Uc.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),Fc.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(Nc.calc(o),Uc.calc(o),Fc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function rf(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function fg(e,t){let n=1-e;return n*n*t}function pg(e,t){return 2*(1-e)*e*t}function mg(e,t){return e*e*t}function oa(e,t,n,i){return fg(e,t)+pg(e,n)+mg(e,i)}function gg(e,t){let n=1-e;return n*n*n*t}function _g(e,t){let n=1-e;return 3*n*n*e*t}function xg(e,t){return 3*(1-e)*e*e*t}function vg(e,t){return e*e*e*t}function la(e,t,n,i,s){return gg(e,t)+_g(e,n)+xg(e,i)+vg(e,s)}class sl extends ti{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(la(e,i.x,s.x,r.x,a.x),la(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jh extends ti{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(la(e,i.x,s.x,r.x,a.x),la(e,i.y,s.y,r.y,a.y),la(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rl extends ti{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qh extends ti{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class al extends ti{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(oa(e,i.x,s.x,r.x),oa(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eu extends ti{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(oa(e,i.x,s.x,r.x),oa(e,i.y,s.y,r.y),oa(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ol extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(rf(a,o.x,l.x,c.x,h.x),rf(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}}var Bc=Object.freeze({__proto__:null,ArcCurve:Jh,CatmullRomCurve3:ba,CubicBezierCurve:sl,CubicBezierCurve3:jh,EllipseCurve:Ma,LineCurve:rl,LineCurve3:Qh,QuadraticBezierCurve:al,QuadraticBezierCurve3:eu,SplineCurve:ol});class tu extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Bc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Do extends tu{constructor(e){if(super(),this.type="Path",this.currentPoint=new pe,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rl(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new al(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new sl(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ol(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new Ma(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class os extends Do{constructor(e){super(e),this.uuid=Pr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Do().fromJSON(i))}return this}}function yg(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=p0(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Tg(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,u=l;for(let d=n;d<s;d+=n){let m=e[d],_=e[d+1];if(m<o)o=m;if(_<l)l=_;if(m>h)h=m;if(_>u)u=_}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ha(r,a,n,o,l,c,0),a}function p0(e,t,n,i,s){let r;if(s===Fg(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=af(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=af(a/i|0,e[a],e[a+1],r);if(r&&Er(r,r.next))da(r),r=r.next;return r}function Ns(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Er(n,n.next)||$t(n.prev,n,n.next)===0)){if(da(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function ha(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Ig(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?bg(e,i,s,r):Mg(e)){t.push(l.i,e.i,c.i),da(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)ha(Ns(e),t,n,i,s,r,1);else if(a===1)e=Sg(Ns(e),t),ha(e,t,n,i,s,r,2);else if(a===2)wg(e,t,n,i,s,r);break}}}function Mg(e){let t=e.prev,n=e,i=e.next;if($t(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),m=Math.max(o,l,c),_=i.next;while(_!==t){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=m&&aa(s,o,r,l,a,c,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function bg(e,t,n,i){let s=e.prev,r=e,a=e.next;if($t(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,m=Math.min(o,l,c),_=Math.min(h,u,d),y=Math.max(o,l,c),p=Math.max(h,u,d),f=zc(m,_,t,n,i),v=zc(y,p,t,n,i),{prevZ:x,nextZ:M}=e;while(x&&x.z>=f&&M&&M.z<=v){if(x.x>=m&&x.x<=y&&x.y>=_&&x.y<=p&&x!==s&&x!==a&&aa(o,h,l,u,c,d,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;if(x=x.prevZ,M.x>=m&&M.x<=y&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&aa(o,h,l,u,c,d,M.x,M.y)&&$t(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(x&&x.z>=f){if(x.x>=m&&x.x<=y&&x.y>=_&&x.y<=p&&x!==s&&x!==a&&aa(o,h,l,u,c,d,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.prevZ}while(M&&M.z<=v){if(M.x>=m&&M.x<=y&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&aa(o,h,l,u,c,d,M.x,M.y)&&$t(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Sg(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Er(i,s)&&g0(i,n,n.next,s)&&ua(i,s)&&ua(s,i))t.push(i.i,n.i,s.i),da(n),da(n.next),n=e=s;n=n.next}while(n!==e);return Ns(n)}function wg(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Dg(a,o)){let l=_0(a,o);a=Ns(a,a.next),l=Ns(l,l.next),ha(a,t,n,i,s,r,0),ha(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Tg(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=p0(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(Pg(c))}s.sort(Ag);for(let r=0;r<s.length;r++)n=Eg(s[r],n);return n}function Ag(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function Eg(e,t){let n=Cg(e,t);if(!n)return t;let i=_0(n,e);return Ns(i,i.next),Ns(n,n.next)}function Cg(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(Er(e,n))return n;do{if(Er(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,a=n.x<n.next.x?n:n.next,u===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&m0(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(ua(n,e)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&Rg(a,n))))a=n,h=u}n=n.next}while(n!==o);return a}function Rg(e,t){return $t(e.prev,e,t.prev)<0&&$t(t.next,e,e.next)<0}function Ig(e,t,n,i){let s=e;do{if(s.z===0)s.z=zc(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Lg(s)}function Lg(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function zc(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Pg(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function m0(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function aa(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&m0(e,t,n,i,s,r,a,o)}function Dg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ng(e,t)&&(ua(e,t)&&ua(t,e)&&Ug(e,t)&&($t(e.prev,e,t.prev)||$t(e,t.prev,t))||Er(e,t)&&$t(e.prev,e,e.next)>0&&$t(t.prev,t,t.next)>0)}function $t(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Er(e,t){return e.x===t.x&&e.y===t.y}function g0(e,t,n,i){let s=Ao($t(e,t,n)),r=Ao($t(e,t,i)),a=Ao($t(n,i,e)),o=Ao($t(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&To(e,n,t))return!0;if(r===0&&To(e,i,t))return!0;if(a===0&&To(n,e,i))return!0;if(o===0&&To(n,t,i))return!0;return!1}function To(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ao(e){return e>0?1:e<0?-1:0}function Ng(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&g0(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ua(e,t){return $t(e.prev,e,e.next)<0?$t(e,t,e.next)>=0&&$t(e,e.prev,t)>=0:$t(e,t,e.prev)<0||$t(e,e.next,t)<0}function Ug(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function _0(e,t){let n=kc(e.i,e.x,e.y),i=kc(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function af(e,t,n,i){let s=kc(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function da(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function kc(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fg(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class x0{static triangulate(e,t,n=2){return yg(e,t,n)}}class Ps{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return Ps.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];of(e),lf(n,e);let r=e.length;t.forEach(of);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,lf(n,t[o]);let a=x0.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function of(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function lf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class ls extends Jt{constructor(e=new os([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new Rt(i,3)),this.setAttribute("uv",new Rt(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,f=t.UVGenerator!==void 0?t.UVGenerator:Og,v,x=!1,M,T,A,g;if(p){v=p.getSpacedPoints(c),x=!0,u=!1;let ie=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(c,ie),T=new U,A=new U,g=new U}if(!u)y=0,d=0,m=0,_=0;let b=a.extractPoints(l),{shape:E,holes:L}=b;if(!Ps.isClockWise(E))E=E.reverse();for(let ie=0,ce=L.length;ie<ce;ie++){let ue=L[ie];if(Ps.isClockWise(ue))L[ie]=ue.reverse()}function B(ie){let Ae=ie[0];for(let Ce=1;Ce<=ie.length;Ce++){let He=Ce%ie.length,Oe=ie[He],ot=Oe.x-Ae.x,rt=Oe.y-Ae.y,yt=ot*ot+rt*rt,D=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Ae.x),Math.abs(Ae.y)),an=10000000000000001e-36*D*D;if(yt<=an){ie.splice(He,1),Ce--;continue}Ae=Oe}}B(E),L.forEach(B);let O=L.length,F=E;for(let ie=0;ie<O;ie++){let ce=L[ie];E=E.concat(ce)}function X(ie,ce,ue){if(!ce)qe("ExtrudeGeometry: vec does not exist");return ie.clone().addScaledVector(ce,ue)}let j=E.length;function z(ie,ce,ue){let Ae,Ce,He,Oe=ie.x-ce.x,ot=ie.y-ce.y,rt=ue.x-ie.x,yt=ue.y-ie.y,D=Oe*Oe+ot*ot,an=Oe*yt-ot*rt;if(Math.abs(an)>Number.EPSILON){let tt=Math.sqrt(D),en=Math.sqrt(rt*rt+yt*yt),me=ce.x-ot/tt,Tt=ce.y+Oe/tt,Xe=ue.x-yt/en,Je=ue.y+rt/en,on=((Xe-me)*yt-(Je-Tt)*rt)/(Oe*yt-ot*rt);Ae=me+Oe*on-ie.x,Ce=Tt+ot*on-ie.y;let C=Ae*Ae+Ce*Ce;if(C<=2)return new pe(Ae,Ce);else He=Math.sqrt(C/2)}else{let tt=!1;if(Oe>Number.EPSILON){if(rt>Number.EPSILON)tt=!0}else if(Oe<-Number.EPSILON){if(rt<-Number.EPSILON)tt=!0}else if(Math.sign(ot)===Math.sign(yt))tt=!0;if(tt)Ae=-ot,Ce=Oe,He=Math.sqrt(D);else Ae=Oe,Ce=ot,He=Math.sqrt(D/2)}return new pe(Ae/He,Ce/He)}let ee=[];for(let ie=0,ce=F.length,ue=ce-1,Ae=ie+1;ie<ce;ie++,ue++,Ae++){if(ue===ce)ue=0;if(Ae===ce)Ae=0;ee[ie]=z(F[ie],F[ue],F[Ae])}let Z=[],K,Ee=ee.concat();for(let ie=0,ce=O;ie<ce;ie++){let ue=L[ie];K=[];for(let Ae=0,Ce=ue.length,He=Ce-1,Oe=Ae+1;Ae<Ce;Ae++,He++,Oe++){if(He===Ce)He=0;if(Oe===Ce)Oe=0;K[Ae]=z(ue[Ae],ue[He],ue[Oe])}Z.push(K),Ee=Ee.concat(K)}let we;if(y===0)we=Ps.triangulateShape(F,L);else{let ie=[],ce=[];for(let ue=0;ue<y;ue++){let Ae=ue/y,Ce=d*Math.cos(Ae*Math.PI/2),He=m*Math.sin(Ae*Math.PI/2)+_;for(let Oe=0,ot=F.length;Oe<ot;Oe++){let rt=X(F[Oe],ee[Oe],He);if(Te(rt.x,rt.y,-Ce),Ae===0)ie.push(rt)}for(let Oe=0,ot=O;Oe<ot;Oe++){let rt=L[Oe];K=Z[Oe];let yt=[];for(let D=0,an=rt.length;D<an;D++){let tt=X(rt[D],K[D],He);if(Te(tt.x,tt.y,-Ce),Ae===0)yt.push(tt)}if(Ae===0)ce.push(yt)}}we=Ps.triangulateShape(ie,ce)}let Q=we.length,ae=m+_;for(let ie=0;ie<j;ie++){let ce=u?X(E[ie],Ee[ie],ae):E[ie];if(!x)Te(ce.x,ce.y,0);else A.copy(M.normals[0]).multiplyScalar(ce.x),T.copy(M.binormals[0]).multiplyScalar(ce.y),g.copy(v[0]).add(A).add(T),Te(g.x,g.y,g.z)}for(let ie=1;ie<=c;ie++)for(let ce=0;ce<j;ce++){let ue=u?X(E[ce],Ee[ce],ae):E[ce];if(!x)Te(ue.x,ue.y,h/c*ie);else A.copy(M.normals[ie]).multiplyScalar(ue.x),T.copy(M.binormals[ie]).multiplyScalar(ue.y),g.copy(v[ie]).add(A).add(T),Te(g.x,g.y,g.z)}for(let ie=y-1;ie>=0;ie--){let ce=ie/y,ue=d*Math.cos(ce*Math.PI/2),Ae=m*Math.sin(ce*Math.PI/2)+_;for(let Ce=0,He=F.length;Ce<He;Ce++){let Oe=X(F[Ce],ee[Ce],Ae);Te(Oe.x,Oe.y,h+ue)}for(let Ce=0,He=L.length;Ce<He;Ce++){let Oe=L[Ce];K=Z[Ce];for(let ot=0,rt=Oe.length;ot<rt;ot++){let yt=X(Oe[ot],K[ot],Ae);if(!x)Te(yt.x,yt.y,h+ue);else Te(yt.x,yt.y+v[c-1].y,v[c-1].x+ue)}}}Le(),ke();function Le(){let ie=i.length/3;if(u){let ce=0,ue=j*ce;for(let Ae=0;Ae<Q;Ae++){let Ce=we[Ae];gt(Ce[2]+ue,Ce[1]+ue,Ce[0]+ue)}ce=c+y*2,ue=j*ce;for(let Ae=0;Ae<Q;Ae++){let Ce=we[Ae];gt(Ce[0]+ue,Ce[1]+ue,Ce[2]+ue)}}else{for(let ce=0;ce<Q;ce++){let ue=we[ce];gt(ue[2],ue[1],ue[0])}for(let ce=0;ce<Q;ce++){let ue=we[ce];gt(ue[0]+j*c,ue[1]+j*c,ue[2]+j*c)}}n.addGroup(ie,i.length/3-ie,0)}function ke(){let ie=i.length/3,ce=0;Be(F,ce),ce+=F.length;for(let ue=0,Ae=L.length;ue<Ae;ue++){let Ce=L[ue];Be(Ce,ce),ce+=Ce.length}n.addGroup(ie,i.length/3-ie,1)}function Be(ie,ce){let ue=ie.length;while(--ue>=0){let Ae=ue,Ce=ue-1;if(Ce<0)Ce=ie.length-1;for(let He=0,Oe=c+y*2;He<Oe;He++){let ot=j*He,rt=j*(He+1),yt=ce+Ae+ot,D=ce+Ce+ot,an=ce+Ce+rt,tt=ce+Ae+rt;it(yt,D,an,tt)}}}function Te(ie,ce,ue){o.push(ie),o.push(ce),o.push(ue)}function gt(ie,ce,ue){We(ie),We(ce),We(ue);let Ae=i.length/3,Ce=f.generateTopUV(n,i,Ae-3,Ae-2,Ae-1);ft(Ce[0]),ft(Ce[1]),ft(Ce[2])}function it(ie,ce,ue,Ae){We(ie),We(ce),We(Ae),We(ce),We(ue),We(Ae);let Ce=i.length/3,He=f.generateSideWallUV(n,i,Ce-6,Ce-3,Ce-2,Ce-1);ft(He[0]),ft(He[1]),ft(He[3]),ft(He[1]),ft(He[2]),ft(He[3])}function We(ie){i.push(o[ie*3+0]),i.push(o[ie*3+1]),i.push(o[ie*3+2])}function ft(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Bg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new Bc[i.type]().fromJSON(i);return new ls(n,e.options)}}var Og={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],m=t[s*3+1],_=t[s*3+2],y=t[r*3],p=t[r*3+1],f=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new pe(a,1-l),new pe(c,1-u),new pe(d,1-_),new pe(y,1-f)];else return[new pe(o,1-l),new pe(h,1-u),new pe(m,1-_),new pe(p,1-f)]}};function Bg(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Ws extends il{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ws(e.radius,e.detail)}}class Si extends Jt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,u=t/o,d=[],m=[],_=[],y=[];for(let p=0;p<c;p++){let f=p*u-r;for(let v=0;v<l;v++){let x=v*h-s;m.push(x,-f,0),_.push(0,0,1),y.push(v/a),y.push(1-p/o)}}for(let p=0;p<o;p++)for(let f=0;f<a;f++){let v=f+l*p,x=f+l*(p+1),M=f+1+l*(p+1),T=f+1+l*p;d.push(v,x,T),d.push(x,M,T)}this.setIndex(d),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xs extends Jt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new U,u=new U,d=[],m=[],_=[],y=[];for(let p=0;p<=n;p++){let f=[],v=p/n,x=r+v*a,M=e*Math.cos(x),T=Math.sqrt(e*e-M*M),A=0;if(p===0&&r===0)A=.5/t;else if(p===n&&o===Math.PI)A=-.5/t;for(let g=0;g<=t;g++){let b=g/t,E=i+b*s;h.x=-T*Math.cos(E),h.y=M,h.z=T*Math.sin(E),m.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),y.push(b+A,1-v),f.push(l++)}c.push(f)}for(let p=0;p<n;p++)for(let f=0;f<t;f++){let v=c[p][f+1],x=c[p][f],M=c[p+1][f],T=c[p+1][f+1];if(p!==0||r>0)d.push(v,x,T);if(p!==n-1||o<Math.PI)d.push(x,M,T)}this.setIndex(d),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dr extends Jt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new U,d=new U,m=new U;for(let _=0;_<=n;_++){let y=r+_/n*a;for(let p=0;p<=i;p++){let f=p/i*s;d.x=(e+t*Math.cos(y))*Math.cos(f),d.y=(e+t*Math.cos(y))*Math.sin(f),d.z=t*Math.sin(y),l.push(d.x,d.y,d.z),u.x=e*Math.cos(f),u.y=e*Math.sin(f),m.subVectors(d,u).normalize(),c.push(m.x,m.y,m.z),h.push(p/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let p=(i+1)*_+y-1,f=(i+1)*(_-1)+y-1,v=(i+1)*(_-1)+y,x=(i+1)*_+y;o.push(p,f,x),o.push(f,v,x)}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function qs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(cf(s))if(s.isRenderTargetTexture)Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(cf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function En(e){let t={};for(let n=0;n<e.length;n++){let i=qs(e[n]);for(let s in i)t[s]=i[s]}return t}function cf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function zg(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function nu(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ut.workingColorSpace}var v0={clone:qs,merge:En},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends Vs{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(i.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Gt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class iu extends Zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Dt extends Vs{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new je(16777215),this.specular=new je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class su extends Vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ru extends Vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function br(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Eo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Zs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class au extends Zs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),_=m*m,y=_*m,p=-u*y+2*u*_-u*m,f=(1+u)*y+(-1.5-2*u)*_+(-.5+u)*m+1,v=(-1-d)*y+(1.5+d)*_+.5*m,x=d*y-d*_;for(let M=0;M!==a;++M)s[M]=p*r[c+M]+f*r[l+M]+v*r[o+M]+x*r[h+M];return s}}class ou extends Zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class lu extends Zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class cu extends Zs{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let m=(n-t)/(i-t),_=1-m;for(let y=0;y!==a;++y)s[y]=r[l+y]*_+r[o+y]*m;return s}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let _=r[l+m],y=r[o+m],p=d*u+m*2,f=h[p],v=h[p+1],x=e*u+m*2,M=c[x],T=c[x+1],A=Vg(n,t,f,M,i);s[m]=y0(A,_,v,T,y)}return s}}function y0(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Gg(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Vg(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=y0(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=Gg(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class ni{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Eo(e.settings))n.settings={inTangents:br(e.settings.inTangents,Array),outTangents:br(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cu(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Eo(this.settings))hf(this.settings.inTangents,e),hf(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Eo(this.settings))uf(this.settings.inTangents,e),uf(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)qe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)qe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){qe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){qe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Vm(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){qe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let _=t[h+m];if(_!==t[u+m]||_!==t[d+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Eo(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function hf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function uf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=2301;class $s extends ni{constructor(e,t,n){super(e,t,n)}}$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=2300;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;class hu extends ni{constructor(e,t,n,i){super(e,t,n,i)}}hu.prototype.ValueTypeName="color";class uu extends ni{constructor(e,t,n,i){super(e,t,n,i)}}uu.prototype.ValueTypeName="number";class du extends Zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Wi.slerpFlat(s,0,r,l-a,r,l,o);return s}}class ll extends ni{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new du(this.times,this.values,this.getValueSize(),e)}}ll.prototype.ValueTypeName="quaternion";ll.prototype.InterpolantFactoryMethodSmooth=void 0;class Ys extends ni{constructor(e,t,n){super(e,t,n)}}Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=2300;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;class fu extends ni{constructor(e,t,n,i){super(e,t,n,i)}}fu.prototype.ValueTypeName="vector";class pu{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var M0=new pu;class mu{constructor(e){if(this.manager=e!==void 0?e:M0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}mu.DEFAULT_MATERIAL_NAME="__DEFAULT";class cl extends An{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Oc=new Ct,df=new U,ff=new U;class gu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;df.setFromMatrixPosition(e.matrixWorld),t.position.copy(df),ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ff),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Oc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1);t.multiply(Oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Co=new U,Ro=new Wi,_i=new U;class hl extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Co,Ro,_i),_i.x===1&&_i.y===1&&_i.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Co,Ro,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Co,Ro,_i),_i.x===1&&_i.y===1&&_i.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Co,Ro,_i.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ts=new U,pf=new pe,mf=new pe;class Bn extends hl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,pf,mf),t.subVectors(mf,pf)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ul extends hl{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class b0 extends gu{constructor(){super(new ul(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sa extends cl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new b0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class dl extends cl{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}var Sr=-90,wr=1;class wa extends An{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bn(Sr,wr,e,t);i.layers=this.layers,this.add(i);let s=new Bn(Sr,wr,e,t);s.layers=this.layers,this.add(s);let r=new Bn(Sr,wr,e,t);r.layers=this.layers,this.add(r);let a=new Bn(Sr,wr,e,t);a.layers=this.layers,this.add(a);let o=new Bn(Sr,wr,e,t);o.layers=this.layers,this.add(o);let l=new Bn(Sr,wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(e.isWebGLRenderer===!0)y=e.state.buffers.depth.getReversed();else y=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),y&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class _u extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var xu="\\[\\]\\.:\\/",Wg=new RegExp("["+xu+"]","g"),vu="[^"+xu+"]",Xg="[^"+xu.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",vu),Zg=/(WCOD+)?/.source.replace("WCOD",Xg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),Jg=new RegExp("^"+qg+Zg+$g+Yg+"$"),Kg=["material","materials","bones","map"],Io=["__proto__","constructor","prototype"];class S0{constructor(e,t,n){let i=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class At{constructor(e,t,n){this.path=t,this.parsedPath=n||At.parseTrackName(t),this.node=At.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new At(e,t,n);else return new At.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(e){let t=Jg.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Kg.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=At.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Io.includes(n)||Io.includes(t.objectIndex)||Io.includes(i)||Io.includes(s)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}At.Composite=S0;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xb=new Float32Array(1);class w0{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function yu(e,t,n,i){let s=jg(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function jg(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Ze("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function q0(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Qg(e){let t=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,m=e.createBuffer();e.bindBuffer(c,m),e.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=e.HALF_FLOAT;else if(h instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=e.SHORT;else if(h instanceof Uint32Array)_=e.UNSIGNED_INT;else if(h instanceof Int32Array)_=e.INT;else if(h instanceof Int8Array)_=e.BYTE;else if(h instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let _=1;_<d.length;_++){let y=d[m],p=d[_];if(p.start<=y.start+y.count+1)y.count=Math.max(y.count,p.start+p.count-y.start);else++m,d[m]=p}d.length=m+1;for(let _=0,y=d.length;_<y;_++){let p=d[_];e.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var e1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t1=`#ifdef USE_ALPHAHASH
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
#endif`,n1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a1=`#ifdef USE_AOMAP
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
#endif`,o1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l1=`#ifdef USE_BATCHING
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
#endif`,c1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f1=`#ifdef USE_IRIDESCENCE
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
#endif`,p1=`#ifdef USE_BUMPMAP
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
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S1=`#define PI 3.141592653589793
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
} // validated`,w1=`vec3 transformedNormal = objectNormal;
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
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R1="gl_FragColor = linearToOutputTexel( gl_FragColor );",I1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k1=`#ifdef USE_GRADIENTMAP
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
}`,H1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X1=`#ifdef USE_ANISOTROPY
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
#endif`,q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J1=`PhysicalMaterial material;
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
#endif`,K1=`uniform sampler2D dfgLUT;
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
}`,j1=`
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
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c_=`#if defined( USE_POINTS_UV )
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
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f_=`#if defined( USE_MORPHCOLORS )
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
#endif`,p_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,S_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B_=`float getShadowMask() {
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
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,H_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ex=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ax=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,bx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Tx=`#define TOON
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
}`,Ax=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Lx=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:e1,alphahash_pars_fragment:t1,alphamap_fragment:n1,alphamap_pars_fragment:i1,alphatest_fragment:s1,alphatest_pars_fragment:r1,aomap_fragment:a1,aomap_pars_fragment:o1,batching_pars_vertex:l1,batching_vertex:c1,begin_vertex:h1,beginnormal_vertex:u1,bsdfs:d1,iridescence_fragment:f1,bumpmap_pars_fragment:p1,clipping_planes_fragment:m1,clipping_planes_pars_fragment:g1,clipping_planes_pars_vertex:_1,clipping_planes_vertex:x1,color_fragment:v1,color_pars_fragment:y1,color_pars_vertex:M1,color_vertex:b1,common:S1,defaultnormal_vertex:w1,displacementmap_pars_vertex:T1,displacementmap_vertex:A1,emissivemap_fragment:E1,emissivemap_pars_fragment:C1,colorspace_fragment:R1,colorspace_pars_fragment:I1,envmap_fragment:L1,envmap_common_pars_fragment:P1,envmap_pars_fragment:D1,envmap_pars_vertex:N1,envmap_physical_pars_fragment:X1,envmap_vertex:U1,fog_vertex:F1,fog_pars_vertex:O1,fog_fragment:B1,fog_pars_fragment:z1,gradientmap_pars_fragment:k1,lightmap_pars_fragment:H1,lights_lambert_fragment:G1,lights_lambert_pars_fragment:V1,lights_pars_begin:W1,lights_toon_fragment:q1,lights_toon_pars_fragment:Z1,lights_phong_fragment:$1,lights_phong_pars_fragment:Y1,lights_physical_fragment:J1,lights_physical_pars_fragment:K1,lights_fragment_begin:j1,lights_fragment_maps:Q1,lights_fragment_end:e_,lightprobes_pars_fragment:t_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:a_,map_pars_fragment:o_,map_particle_fragment:l_,map_particle_pars_fragment:c_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:u_,morphinstance_vertex:d_,morphcolor_vertex:f_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:__,normal_fragment_maps:x_,normal_pars_fragment:v_,normal_pars_vertex:y_,normal_vertex:M_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:S_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:A_,opaque_fragment:E_,packing:C_,premultiplied_alpha_fragment:R_,project_vertex:I_,dithering_fragment:L_,dithering_pars_fragment:P_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:N_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:F_,shadowmap_vertex:O_,shadowmask_pars_fragment:B_,skinbase_vertex:z_,skinning_pars_vertex:k_,skinning_vertex:H_,skinnormal_vertex:G_,specularmap_fragment:V_,specularmap_pars_fragment:W_,tonemapping_fragment:X_,tonemapping_pars_fragment:q_,transmission_fragment:Z_,transmission_pars_fragment:$_,uv_pars_fragment:Y_,uv_pars_vertex:J_,uv_vertex:K_,worldpos_vertex:j_,background_vert:Q_,background_frag:ex,backgroundCube_vert:tx,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ax,distance_vert:ox,distance_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:dx,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:_x,meshmatcap_frag:xx,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:Mx,meshphong_frag:bx,meshphysical_vert:Sx,meshphysical_frag:wx,meshtoon_vert:Tx,meshtoon_frag:Ax,points_vert:Ex,points_frag:Cx,shadow_vert:Rx,shadow_frag:Ix,sprite_vert:Lx,sprite_frag:Px};class _l extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new el(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qn(5,5,5),s=new Zi({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Us});s.uniforms.tEquirect.value=t;let r=new bt(i,s),a=t.minFilter;if(t.minFilter===Lr)t.minFilter=Qn;return new wa(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class wu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wa(1,10,null),this._boxMesh=new bt(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Fs||e.mapping===ns){if(this._cubemapMaterial===null)this._cubemapMaterial=A0(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=T0(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=A0(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=T0(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ml(e,t,n){return new _l(e,{minFilter:Lr,generateMipmaps:t,type:bi,colorSpace:Oh,depthBuffer:n})}function Nr(e,t,n){return new Zi({name:e,uniforms:t,vertexShader:st.cube_vert,fragmentShader:n,side:zn,blending:Us,depthTest:!1,depthWrite:!1})}function T0(e){return Nr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function A0(e){return Nr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dx=256,E0=256,Nx=512;class Z0{constructor(e){this._cubeMapGenerator=new wu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Xo(6/s),16),Dx),a=Math.min(2*r,E0),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=ml(r,!1,!1),n.texture.minFilter=Qn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Ux();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Fs||e.mapping===ns?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Xo(i),E0),Nx);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ml(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Ux(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ti={basic:{uniforms:En([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:En([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:En([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:En([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:En([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new je(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:En([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:En([Me.points,Me.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:En([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:En([Me.common,Me.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:En([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:En([Me.sprite,Me.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:En([Me.common,Me.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:En([Me.lights,Me.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Ti.physical={uniforms:En([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var fl={r:0,b:0,g:0},Fx=new Ct,$0=new Ke;$0.set(-1,0,0,0,1,0,0,0,1);function Ox(e,t,n,i,s,r){let a=new je(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,m=new WeakMap,_=null;function y(T){let A=T.isScene===!0?T.background:null;if(A&&A.isTexture){let g=A.mapping;if((g===Fs||g===ns||g===ma||g===ga)&&T.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=p(T);else A=t.get(A)}return A}function p(T){let A=T.background,g=m.get(T);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(T,g);let b=T.backgroundBlurriness;if(g.texture!==A||g.version!==A.pmremVersion||g.blurriness!==b){let E=A.image;if(!(E&&(A.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;if(_===null)_=new Z0(e);if(g.renderTarget=_.fromTexture(A,b,g.renderTarget),g.texture!==A){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);A.addEventListener("dispose",g.onTextureDispose),g.texture=A}g.version=A.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function f(T){let A=!1,g=y(T);if(g===null)x(a,o);else if(g&&g.isColor)x(g,1),A=!0;let b=e.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function v(T,A){let g=y(A);if(g&&g.isCubeTexture){if(c===void 0)c=new bt(new qn(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:qs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(A.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply($0);if(c.material.toneMapped=ut.getTransfer(g.colorSpace)!==Pt,h!==g||u!==g.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=g,u=g.version,d=e.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new bt(new Si(2,2),new Zi({name:"BackgroundMaterial",uniforms:qs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ut.getTransfer(g.colorSpace)!==Pt,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),h!==g||u!==g.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=g,u=g.version,d=e.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function x(T,A){T.getRGB(fl,nu(e)),n.buffers.color.setClear(fl.r,fl.g,fl.b,A,r)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return a},setClearColor:function(T,A=1){a.set(T),o=A,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,x(a,o)},render:f,addToRenderList:v,dispose:M}}function Bx(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(R,B,O,F,X){let j=!1,z=u(R,F,O,B);if(r!==z)r=z,c(r.object);if(j=m(R,F,O,X),j)_(R,F,O,X);if(X!==null)t.update(X,e.ELEMENT_ARRAY_BUFFER);if(j||a){if(a=!1,M(R,B,O,F),X!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(X).buffer)}}function l(){return e.createVertexArray()}function c(R){return e.bindVertexArray(R)}function h(R){return e.deleteVertexArray(R)}function u(R,B,O,F){let X=F.wireframe===!0,j=i[B.id];if(j===void 0)j={},i[B.id]=j;let z=R.isInstancedMesh===!0?R.id:0,ee=j[z];if(ee===void 0)ee={},j[z]=ee;let Z=ee[O.id];if(Z===void 0)Z={},ee[O.id]=Z;let K=Z[X];if(K===void 0)K=d(l()),Z[X]=K;return K}function d(R){let B=[],O=[],F=[];for(let X=0;X<n;X++)B[X]=0,O[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:O,attributeDivisors:F,object:R,attributes:{},index:null}}function m(R,B,O,F){let X=r.attributes,j=B.attributes,z=0,ee=O.getAttributes();for(let Z in ee)if(ee[Z].location>=0){let Ee=X[Z],we=j[Z];if(we===void 0){if(Z==="instanceMatrix"&&R.instanceMatrix)we=R.instanceMatrix;if(Z==="instanceColor"&&R.instanceColor)we=R.instanceColor}if(Ee===void 0)return!0;if(Ee.attribute!==we)return!0;if(we&&Ee.data!==we.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==F)return!0;return!1}function _(R,B,O,F){let X={},j=B.attributes,z=0,ee=O.getAttributes();for(let Z in ee)if(ee[Z].location>=0){let Ee=j[Z];if(Ee===void 0){if(Z==="instanceMatrix"&&R.instanceMatrix)Ee=R.instanceMatrix;if(Z==="instanceColor"&&R.instanceColor)Ee=R.instanceColor}let we={};if(we.attribute=Ee,Ee&&Ee.data)we.data=Ee.data;X[Z]=we,z++}r.attributes=X,r.attributesNum=z,r.index=F}function y(){let R=r.newAttributes;for(let B=0,O=R.length;B<O;B++)R[B]=0}function p(R){f(R,0)}function f(R,B){let O=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;if(O[R]=1,F[R]===0)e.enableVertexAttribArray(R),F[R]=1;if(X[R]!==B)e.vertexAttribDivisor(R,B),X[R]=B}function v(){let R=r.newAttributes,B=r.enabledAttributes;for(let O=0,F=B.length;O<F;O++)if(B[O]!==R[O])e.disableVertexAttribArray(O),B[O]=0}function x(R,B,O,F,X,j,z){if(z===!0)e.vertexAttribIPointer(R,B,O,X,j);else e.vertexAttribPointer(R,B,O,F,X,j)}function M(R,B,O,F){y();let X=F.attributes,j=O.getAttributes(),z=B.defaultAttributeValues;for(let ee in j){let Z=j[ee];if(Z.location>=0){let K=X[ee];if(K===void 0){if(ee==="instanceMatrix"&&R.instanceMatrix)K=R.instanceMatrix;if(ee==="instanceColor"&&R.instanceColor)K=R.instanceColor}if(K!==void 0){let Ee=K.normalized,we=K.itemSize,Q=t.get(K);if(Q===void 0)continue;let{buffer:ae,type:Le,bytesPerElement:ke}=Q,Be=Le===e.INT||Le===e.UNSIGNED_INT||K.gpuType===eh;if(K.isInterleavedBufferAttribute){let Te=K.data,gt=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,it=K.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let We=0;We<Z.locationSize;We++)f(Z.location+We,Te.meshPerAttribute);if(R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=Te.meshPerAttribute*Te.count}else for(let We=0;We<Z.locationSize;We++)p(Z.location+We);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let We=0;We<Z.locationSize;We++)x(Z.location+We,we/Z.locationSize,Le,Ee,gt*ke,(it+we/Z.locationSize*We)*ke,Be)}else{if(K.isInstancedBufferAttribute){for(let Te=0;Te<Z.locationSize;Te++)f(Z.location+Te,K.meshPerAttribute);if(R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=K.meshPerAttribute*K.count}else for(let Te=0;Te<Z.locationSize;Te++)p(Z.location+Te);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let Te=0;Te<Z.locationSize;Te++)x(Z.location+Te,we/Z.locationSize,Le,Ee,we*ke,we/Z.locationSize*Te*ke,Be)}}else if(z!==void 0){let Ee=z[ee];if(Ee!==void 0)switch(Ee.length){case 2:e.vertexAttrib2fv(Z.location,Ee);break;case 3:e.vertexAttrib3fv(Z.location,Ee);break;case 4:e.vertexAttrib4fv(Z.location,Ee);break;default:e.vertexAttrib1fv(Z.location,Ee)}}}}v()}function T(){E();for(let R in i){let B=i[R];for(let O in B){let F=B[O];for(let X in F){let j=F[X];for(let z in j)h(j[z].object),delete j[z];delete F[X]}}delete i[R]}}function A(R){if(i[R.id]===void 0)return;let B=i[R.id];for(let O in B){let F=B[O];for(let X in F){let j=F[X];for(let z in j)h(j[z].object),delete j[z];delete F[X]}}delete i[R.id]}function g(R){for(let B in i){let O=i[B];for(let F in O){let X=O[F];if(X[R.id]===void 0)continue;let j=X[R.id];for(let z in j)h(j[z].object),delete j[z];delete X[R.id]}}}function b(R){for(let B in i){let O=i[B],F=R.isInstancedMesh===!0?R.id:0,X=O[F];if(X===void 0)continue;for(let j in X){let z=X[j];for(let ee in z)h(z[ee].object),delete z[ee];delete X[j]}if(delete O[F],Object.keys(O).length===0)delete i[B]}}function E(){if(L(),a=!0,r===s)return;r=s,c(r.object)}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function zx(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kx(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==Hi&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let b=g===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==fi&&g!==Mi&&!b&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,maxSamples:T,samples:A}}function Hx(e){let t=this,n=null,i=0,s=!1,r=!1,a=new xi,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,m){let{clippingPlanes:_,clipIntersection:y,clipShadows:p}=u,f=e.get(u);if(!s||_===null||_.length===0||r&&!p)if(r)h(null);else c();else{let v=r?0:i,x=v*4,M=f.clippingState||null;l.value=M,M=h(_,d,x,m);for(let T=0;T!==x;++T)M[T]=n[T];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,m,_){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let f=m+y*4,v=d.matrixWorldInverse;if(o.getNormalMatrix(v),p===null||p.length<f)p=new Float32Array(f);for(let x=0,M=m;x!==y;++x,M+=4)a.copy(u[x]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var C0=256,Gx=3,Vx=20,Y0=256,J0=16,Wx=3,Xx=new U,qx=new je;class gl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=Xx}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:m}=o,_=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null)e.background=o.getClearColor(qx);let y=new wa(n,i,c);if(y.position.copy(a),y.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=m,e.background=_,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(C0,Xo(e))}_fromTexture(e,t){if(e.mapping===Fs||e.mapping===ns)this._setSize(e.image.length===0?C0:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ml(e,!1,!1),n=Math.log2(e)-Gx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=ml(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Zx(),this._integrationMaterial=$x();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/J0);for(let r=0;r<=n;r++){let a=gl.lodToRoughness(r,n);if(r>n-Wx)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(Y0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Yx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Zx(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Y0}u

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
	`)}function $x(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:J0}},`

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
	`)}function Yx(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vx}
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
	`)}function Jx(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,m=!1){if(d===null||d===void 0)return null;if(m)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===ma||m===ga)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let y=new _l(_.height);return y.fromEquirectangularTexture(e,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,_=m===ma||m===ga,y=m===Fs||m===ns;if(_||y){let p=n.get(d),f=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f){if(i===null)i=new gl(e);return p=_?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture}else if(p!==void 0)return p.texture;else{let v=d.image;if(_&&v&&v.height>0||y&&v&&l(v)){if(i===null)i=new gl(e);return p=_?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",h),p.texture}else return null}}}return d}function o(d,m){if(m===ma)d.mapping=Fs;else if(m===ga)d.mapping=ns;return d}function l(d){let m=0,_=6;for(let y=0;y<_;y++)if(d[y]!==void 0)m++;return m===_}function c(d){let m=d.target;m.removeEventListener("dispose",c);let _=t.get(m);if(_!==void 0)t.delete(m),_.dispose()}function h(d){let m=d.target;m.removeEventListener("dispose",h);let _=n.get(m);if(_!==void 0)n.delete(m),_.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function Kx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)vi("WebGLRenderer: "+i+" extension not supported.");return s}}}function jx(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((_)=>delete s[_]);function o(_){l(_.target)}function l(_){if(_.index!==null)t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);if(y)t.remove(y),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function h(_){let y=_.attributes;for(let p in y)t.update(y[p],e.ARRAY_BUFFER)}function u(_){let y=_.index,p=_.attributes.position,f=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,M=new(p.count>=65535?Jo:Yo)(Math.ceil(v/3)*6,1),T=M.array;if(y!==null){let g=y.array;f=y.version;for(let b=0,E=0;b<v;b+=3){let L=g[b+0],R=g[b+1],B=g[b+2];T[E++]=L,T[E++]=R,T[E++]=R,T[E++]=B,T[E++]=B,T[E++]=L}}else{f=p.version;for(let g=0,b=0;g<v;g+=3){let E=g+0,L=g+1,R=g+2;T[b++]=E,T[b++]=L,T[b++]=L,T[b++]=R,T[b++]=R,T[b++]=E}}M.version=f;let A=r.get(_);if(A)t.remove(A);r.set(_,M)}function d(_){let y=r.get(_);if(y){let p=_.index;if(p!==null){if(y.version<p.version)u(_)}}else u(_);return r.get(_)}function m(){for(let _ in s){let y=s[_].deref();if(y!==void 0)l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function Qx(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,m){if(m===0)return;e.drawElementsInstanced(i,d,r,u*a,m),n.update(d,i,m)}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let y=0;for(let p=0;p<m;p++)y+=d[p];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ev(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function tv(e,t,n){let i=new WeakMap,s=new Gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let E=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",E)};if(d!==void 0)d.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],x=0;if(m===!0)x=1;if(_===!0)x=2;if(y===!0)x=3;let M=o.attributes.position.count*x,T=1;if(M>t.maxTextureSize)T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize;let A=new Float32Array(M*T*4*u),g=new qo(A,M,T,u);g.type=Mi,g.needsUpdate=!0;let b=x*4;for(let L=0;L<u;L++){let R=p[L],B=f[L],O=v[L],F=M*T*4*L;for(let X=0;X<R.count;X++){let j=X*b;if(m===!0)s.fromBufferAttribute(R,X),A[F+j+0]=s.x,A[F+j+1]=s.y,A[F+j+2]=s.z,A[F+j+3]=0;if(_===!0)s.fromBufferAttribute(B,X),A[F+j+4]=s.x,A[F+j+5]=s.y,A[F+j+6]=s.z,A[F+j+7]=0;if(y===!0)s.fromBufferAttribute(O,X),A[F+j+8]=s.x,A[F+j+9]=s.y,A[F+j+10]=s.z,A[F+j+11]=O.itemSize===4?s.w:1}}d={count:u,texture:g,size:new pe(M,T)},i.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function nv(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==h)m.update(),r.set(m,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var iv={[qc]:"LINEAR_TONE_MAPPING",[Zc]:"REINHARD_TONE_MAPPING",[$c]:"CINEON_TONE_MAPPING",[Yc]:"ACES_FILMIC_TONE_MAPPING",[Kc]:"AGX_TONE_MAPPING",[jc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function sv(e,t,n,i,s,r){let a=new ei(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Jt;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let u=new iu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new bt(h,u),m=new ul(-1,1,1,-1,0,1),_=null,y=null,p=!1,f,v=null,x=[],M=!1,T=performance.now();this.setSize=function(A,g){if(a.setSize(A,g),o!==null)o.setSize(A,g);if(l!==null)l.setSize(A,g);for(let b=0;b<x.length;b++){let E=x[b];if(E.setSize)E.setSize(A,g)}},this.setEffects=function(A){x=A,M=x.length>0&&x[0].isRenderPass===!0;let{width:g,height:b}=a;if(x.length>0&&o===null)o=new ei(g,b,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new ei(g,b,{type:bi,depthBuffer:!1,stencilBuffer:!1});let E=s===!0&&x.some((L)=>L.needsDepthTexture===!0);if(E!==(a.depthTexture!==null)){if(E===!0&&c===null){if(c=new rs(g,b),r===!0)c.format=Gi,c.type=Os}a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E}for(let L=0;L<x.length;L++){let R=x[L];if(R.setSize)R.setSize(g,b);if(E&&R.needsDepthTexture===!0&&R.setDepthTexture)R.setDepthTexture(c)}},this.begin=function(A,g){if(p)return!1;if(A.toneMapping===yi&&x.length===0)return!1;if(v=g,g!==null){let{width:b,height:E}=g;if(a.width!==b||a.height!==E)this.setSize(b,E)}if(M===!1)A.setRenderTarget(a);return f=A.toneMapping,A.toneMapping=yi,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=f,p=!0;let g=performance.now(),b=(g-T)/1e3;T=g;let E=a,L=o;for(let R=0;R<x.length;R++){let B=x[R];if(B.enabled===!1)continue;if(B.render(A,L,E,b),B.needsSwap!==!1)E=L,L=L===o?l:o}if(_!==A.outputColorSpace||y!==A.toneMapping){if(_=A.outputColorSpace,y=A.toneMapping,u.defines={},ut.getTransfer(_)===Pt)u.defines.SRGB_TRANSFER="";let R=iv[y];if(R)u.defines[R]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,A.setRenderTarget(v),A.render(d,m),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var K0=new _n,j0=new rs(1,1),Q0=new tl(1),ep=new qo,tp=new $h,np=new el,R0=[],I0=[],L0=new Float32Array(16),P0=new Float32Array(9),D0=new Float32Array(4);function Ur(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=R0[s];if(r===void 0)r=new Float32Array(s),R0[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function cn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function hn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function xl(e,t){let n=I0[t];if(n===void 0)n=new Int32Array(t),I0[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function rv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function av(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(cn(n,t))return;e.uniform2fv(this.addr,t),hn(n,t)}}function ov(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(cn(n,t))return;e.uniform3fv(this.addr,t),hn(n,t)}}function lv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(cn(n,t))return;e.uniform4fv(this.addr,t),hn(n,t)}}function cv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(cn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hn(n,t)}else{if(cn(n,i))return;D0.set(i),e.uniformMatrix2fv(this.addr,!1,D0),hn(n,i)}}function hv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(cn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hn(n,t)}else{if(cn(n,i))return;P0.set(i),e.uniformMatrix3fv(this.addr,!1,P0),hn(n,i)}}function uv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(cn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hn(n,t)}else{if(cn(n,i))return;L0.set(i),e.uniformMatrix4fv(this.addr,!1,L0),hn(n,i)}}function dv(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function fv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(cn(n,t))return;e.uniform2iv(this.addr,t),hn(n,t)}}function pv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(cn(n,t))return;e.uniform3iv(this.addr,t),hn(n,t)}}function mv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(cn(n,t))return;e.uniform4iv(this.addr,t),hn(n,t)}}function gv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function _v(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(cn(n,t))return;e.uniform2uiv(this.addr,t),hn(n,t)}}function xv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(cn(n,t))return;e.uniform3uiv(this.addr,t),hn(n,t)}}function vv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(cn(n,t))return;e.uniform4uiv(this.addr,t),hn(n,t)}}function vl(e){if(e.version===0)e.compareFunction=Hh,e.needsUpdate=!0;return e}function yv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=vl(j0);else r=K0;n.setTexture2D(t||r,s)}function Mv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||tp,s)}function bv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=vl(Q0);else r=np;n.setTextureCube(t||r,s)}function Sv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||ep,s)}function wv(e){switch(e){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return _v;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Sv}}function Tv(e,t){e.uniform1fv(this.addr,t)}function Av(e,t){let n=Ur(t,this.size,2);e.uniform2fv(this.addr,n)}function Ev(e,t){let n=Ur(t,this.size,3);e.uniform3fv(this.addr,n)}function Cv(e,t){let n=Ur(t,this.size,4);e.uniform4fv(this.addr,n)}function Rv(e,t){let n=Ur(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Iv(e,t){let n=Ur(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Lv(e,t){let n=Ur(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Pv(e,t){e.uniform1iv(this.addr,t)}function Dv(e,t){e.uniform2iv(this.addr,t)}function Nv(e,t){e.uniform3iv(this.addr,t)}function Uv(e,t){e.uniform4iv(this.addr,t)}function Fv(e,t){e.uniform1uiv(this.addr,t)}function Ov(e,t){e.uniform2uiv(this.addr,t)}function Bv(e,t){e.uniform3uiv(this.addr,t)}function zv(e,t){e.uniform4uiv(this.addr,t)}function kv(e,t,n){let i=this.cache,s=t.length,r=xl(n,s);if(!cn(i,r))e.uniform1iv(this.addr,r),hn(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=vl(j0);else a=K0;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Hv(e,t,n){let i=this.cache,s=t.length,r=xl(n,s);if(!cn(i,r))e.uniform1iv(this.addr,r),hn(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||tp,r[a])}function Gv(e,t,n){let i=this.cache,s=t.length,r=xl(n,s);if(!cn(i,r))e.uniform1iv(this.addr,r),hn(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=vl(Q0);else a=np;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function Vv(e,t,n){let i=this.cache,s=t.length,r=xl(n,s);if(!cn(i,r))e.uniform1iv(this.addr,r),hn(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||ep,r[a])}function Wv(e){switch(e){case 5126:return Tv;case 35664:return Av;case 35665:return Ev;case 35666:return Cv;case 35674:return Rv;case 35675:return Iv;case 35676:return Lv;case 5124:case 35670:return Pv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Ov;case 36295:return Bv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Vv}}class ip{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wv(t.type)}}class sp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wv(t.type)}}class rp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Mu=/(\w+)(\])?(\[|\.)?/g;function N0(e,t){e.seq.push(t),e.map[t.id]=t}function Xv(e,t,n){let i=e.name,s=i.length;Mu.lastIndex=0;while(!0){let r=Mu.exec(i),a=Mu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){N0(n,c===void 0?new ip(o,e,t):new sp(o,e,t));break}else{let u=n.map[o];if(u===void 0)u=new rp(o),N0(n,u);n=u}}}class Ea{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Xv(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function U0(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var qv=37297,Zv=0;function $v(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var F0=new Ke;function Yv(e){ut._getMatrix(F0,ut.workingColorSpace,e);let t=`mat3( ${F0.elements.map((n)=>n.toFixed(4))} )`;switch(ut.getTransfer(e)){case Bh:return[t,"LinearTransferOETF"];case Pt:return[t,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function O0(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+$v(e.getShaderSource(t),o)}else return r}function Jv(e,t){let n=Yv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kv={[qc]:"Linear",[Zc]:"Reinhard",[$c]:"Cineon",[Yc]:"ACESFilmic",[Kc]:"AgX",[jc]:"Neutral",[Jc]:"Custom"};function jv(e,t){let n=Kv[t];if(n===void 0)return Ze("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var pl=new U;function Qv(){ut.getLuminanceCoefficients(pl);let e=pl.x.toFixed(4),t=pl.y.toFixed(4),n=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ey(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function ty(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function ny(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Aa(e){return e!==""}function B0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function z0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(e){return e.replace(iy,sy)}function sy(e,t){let n=st[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Su(n)}var ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k0(e){return e.replace(ry,ay)}function ay(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function H0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var oy={[fa]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function ly(e){return oy[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cy={[ns]:"ENVMAP_MODE_REFRACTION"};function hy(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return cy[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uy={[qf]:"ENVMAP_BLENDING_MULTIPLY",[Zf]:"ENVMAP_BLENDING_MIX",[$f]:"ENVMAP_BLENDING_ADD"};function dy(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return uy[e.combine]||"ENVMAP_BLENDING_NONE"}function fy(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=ly(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hy(n),u=dy(n),d=ey(n),m=ty(r),_=s.createProgram(),y,p,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Aa).join(`
`),y.length>0)y+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Aa).join(`
`),p.length>0)p+=`
`}else y=[H0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[H0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==yi?"#define TONE_MAPPING":"",n.toneMapping!==yi?st.tonemapping_pars_fragment:"",n.toneMapping!==yi?jv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Jv("linearToOutputTexel",n.outputColorSpace),Qv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Aa).join(`
`);if(a=Su(a),a=B0(a,n),a=z0(a,n),o=Su(o),o=B0(o,n),o=z0(o,n),a=k0(a),o=k0(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",n.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let v=f+y+a,x=f+p+o,M=U0(s,s.VERTEX_SHADER,v),T=U0(s,s.FRAGMENT_SHADER,x);if(s.attachShader(_,M),s.attachShader(_,T),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function A(L){if(e.debug.checkShaderErrors){let R=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(T)||"",F=R.trim(),X=B.trim(),j=O.trim(),z=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,M,T);else{let Z=O0(s,M,"vertex"),K=O0(s,T,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+Z+`
`+K)}else if(F!=="")Ze("WebGLProgram: Program Info Log:",F);else if(X===""||j==="")ee=!1;if(ee)L.diagnostics={runnable:z,programLog:F,vertexShader:{log:X,prefix:y},fragmentShader:{log:j,prefix:p}}}s.deleteShader(M),s.deleteShader(T),g=new Ea(s,_),b=ny(s,_)}let g;this.getUniforms=function(){if(g===void 0)A(this);return g};let b;this.getAttributes=function(){if(b===void 0)A(this);return b};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(E===!1)E=s.getProgramParameter(_,qv);return E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Zv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=T,this}var py=0;class ap{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new op(e),t.set(e,n);return n}}class op{constructor(e){this.id=py++,this.code=e,this.usedTimes=0}}function my(e){return e===zs||e===Vo||e===Wo}function gy(e,t,n,i,s,r){let a=new Zo,o=new ap,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function _(g,b,E,L,R,B){let O=L.fog,F=R.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=t.get(g.envMap||X,j),ee=d[g.type],Z=i.precision;if(g.precision!==null){if(Z=i.getMaxPrecision(g.precision),Z!==g.precision)Ze("WebGLProgram.getParameters:",g.precision,"not supported, using",Z,"instead.")}let K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ee=K!==void 0?K.length:0,we=0;if(F.morphAttributes.position!==void 0)we=1;if(F.morphAttributes.normal!==void 0)we=2;if(F.morphAttributes.color!==void 0)we=3;let Q,ae,Le,ke;if(ee){let ye=Ti[ee];Q=ye.vertexShader,ae=ye.fragmentShader}else{Q=g.vertexShader,ae=g.fragmentShader;let ye=o.getVertexShaderStage(g),at=o.getFragmentShaderStage(g);o.update(g,ye,at),Le=ye.id,ke=at.id}let Be=e.getRenderTarget(),Te=e.state.buffers.depth.getReversed(),gt=R.isInstancedMesh===!0,it=R.isBatchedMesh===!0,We=!!g.map,ft=!!g.matcap,ie=!!z,ce=ie&&z.isPMREMTexture===!0,ue=!!g.aoMap,Ae=!!g.lightMap,Ce=!!g.bumpMap&&g.wireframe===!1,He=!!g.normalMap,Oe=!!g.displacementMap,ot=!!g.emissiveMap,rt=!!g.metalnessMap,yt=!!g.roughnessMap,D=g.anisotropy>0,an=g.clearcoat>0,tt=g.diffuseRoughness>0,en=g.dispersion>0,me=g.retroreflectivity>0,Tt=g.iridescence>0,Xe=g.sheen>0,Je=g.transmission>0,on=D&&!!g.anisotropyMap,C=an&&!!g.clearcoatMap,S=an&&!!g.clearcoatNormalMap,k=an&&!!g.clearcoatRoughnessMap,re=tt&&!!g.diffuseRoughnessMap,te=Tt&&!!g.iridescenceMap,he=Tt&&!!g.iridescenceThicknessMap,ge=Xe&&!!g.sheenColorMap,q=Xe&&!!g.sheenRoughnessMap,J=!!g.specularMap,fe=!!g.specularColorMap,Ge=!!g.specularIntensityMap,I=Je&&!!g.transmissionMap,Y=Je&&!!g.thicknessMap,se=!!g.gradientMap,le=!!g.alphaMap,ve=g.alphaTest>0,be=!!g.alphaHash,Re=!!g.extensions,de=yi;if(g.toneMapped){if(Be===null||Be.isXRRenderTarget===!0)de=e.toneMapping}let nt=ce?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Fe={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:Q,fragmentShader:ae,defines:g.defines,customVertexShaderID:Le,customFragmentShaderID:ke,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Z,batching:it,batchingColor:it&&R._colorsTexture!==null,instancing:gt,instancingColor:gt&&R.instanceColor!==null,instancingMorph:gt&&R.morphTexture!==null,outputColorSpace:Be===null?e.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:We,matcap:ft,envMap:ie,envMapMode:ie&&z.mapping,envMapPMREM:ce,envMapMaxLod:ce?nt.length-1:null,envMapSize:ce?nt[0].width:null,aoMap:ue,lightMap:Ae,bumpMap:Ce,normalMap:He,displacementMap:Oe,emissiveMap:ot,normalMapObjectSpace:He&&g.normalMapType===i0,normalMapTangentSpace:He&&g.normalMapType===Fh,packedNormalMap:He&&g.normalMapType===Fh&&my(g.normalMap.format),metalnessMap:rt,roughnessMap:yt,anisotropy:D,anisotropyMap:on,clearcoat:an,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:tt,diffuseRoughnessMap:re,dispersion:en,retroreflection:me,iridescence:Tt,iridescenceMap:te,iridescenceThicknessMap:he,sheen:Xe,sheenColorMap:ge,sheenRoughnessMap:q,specularMap:J,specularColorMap:fe,specularIntensityMap:Ge,transmission:Je,transmissionMap:I,thicknessMap:Y,gradientMap:se,opaque:g.transparent===!1&&g.blending===pa&&g.alphaToCoverage===!1,alphaMap:le,alphaTest:ve,alphaHash:be,combine:g.combine,mapUv:We&&m(g.map.channel),aoMapUv:ue&&m(g.aoMap.channel),lightMapUv:Ae&&m(g.lightMap.channel),bumpMapUv:Ce&&m(g.bumpMap.channel),normalMapUv:He&&m(g.normalMap.channel),displacementMapUv:Oe&&m(g.displacementMap.channel),emissiveMapUv:ot&&m(g.emissiveMap.channel),metalnessMapUv:rt&&m(g.metalnessMap.channel),roughnessMapUv:yt&&m(g.roughnessMap.channel),anisotropyMapUv:on&&m(g.anisotropyMap.channel),clearcoatMapUv:C&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:te&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:he&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:q&&m(g.sheenRoughnessMap.channel),specularMapUv:J&&m(g.specularMap.channel),specularColorMapUv:fe&&m(g.specularColorMap.channel),specularIntensityMapUv:Ge&&m(g.specularIntensityMap.channel),transmissionMapUv:I&&m(g.transmissionMap.channel),thicknessMapUv:Y&&m(g.thicknessMap.channel),alphaMapUv:le&&m(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(He||D),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(We||le),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&He===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:we,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter((ye)=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:de,decodeVideoTexture:We&&g.map.isVideoTexture===!0&&ut.getTransfer(g.map.colorSpace)===Pt,decodeVideoTextureEmissive:ot&&g.emissiveMap.isVideoTexture===!0&&ut.getTransfer(g.emissiveMap.colorSpace)===Pt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===xn,flipSided:g.side===zn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Re&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&g.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function y(g){let b=[];if(g.shaderID)b.push(g.shaderID);else b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let E in g.defines)b.push(E),b.push(g.defines[E]);if(g.isRawShaderMaterial===!1)p(b,g),f(b,g);return b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function f(g,b){if(a.disableAll(),b.instancing)a.enable(0);if(b.instancingColor)a.enable(1);if(b.instancingMorph)a.enable(2);if(b.matcap)a.enable(3);if(b.envMap)a.enable(4);if(b.normalMapObjectSpace)a.enable(5);if(b.normalMapTangentSpace)a.enable(6);if(b.clearcoat)a.enable(7);if(b.iridescence)a.enable(8);if(b.alphaTest)a.enable(9);if(b.vertexColors)a.enable(10);if(b.vertexAlphas)a.enable(11);if(b.vertexUv1s)a.enable(12);if(b.vertexUv2s)a.enable(13);if(b.vertexUv3s)a.enable(14);if(b.vertexTangents)a.enable(15);if(b.anisotropy)a.enable(16);if(b.alphaHash)a.enable(17);if(b.batching)a.enable(18);if(b.dispersion)a.enable(19);if(b.retroreflection)a.enable(24);if(b.diffuseRoughness)a.enable(25);if(b.batchingColor)a.enable(20);if(b.gradientMap)a.enable(21);if(b.packedNormalMap)a.enable(22);if(b.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);if(b.numLightProbeGrids>0)a.enable(22);if(b.hasPositionAttribute)a.enable(23);g.push(a.mask)}function v(g){let b=d[g.type],E;if(b){let L=Ti[b];E=v0.clone(L.uniforms)}else E=g.uniforms;return E}function x(g,b){let E=h.get(b);if(E!==void 0)++E.usedTimes;else E=new fy(e,b,g,s),c.push(E),h.set(b,E);return E}function M(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:v,acquireProgram:x,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:A}}function _y(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function xy(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function G0(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function V0(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let m=0;if(d.isInstancedMesh)m+=2;if(d.isSkinnedMesh)m+=1;return m}function o(d,m,_,y,p,f){let v=e[t];if(v===void 0)v={id:d.id,object:d,geometry:m,material:_,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:f},e[t]=v;else v.id=d.id,v.object=d,v.geometry=m,v.material=_,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=p,v.group=f;return t++,v}function l(d,m,_,y,p,f,v){if(v.reversedDepth===!0)p=-p;let x=o(d,m,_,y,p,f);if(_.transmission>0)i.push(x);else if(_.transparent===!0)s.push(x);else n.push(x)}function c(d,m,_,y,p,f){let v=o(d,m,_,y,p,f);if(_.transmission>0)i.unshift(v);else if(_.transparent===!0)s.unshift(v);else n.unshift(v)}function h(d,m){if(n.length>1)n.sort(d||xy);if(i.length>1)i.sort(m||G0);if(s.length>1)s.sort(m||G0)}function u(){for(let d=t,m=e.length;d<m;d++){let _=e[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function vy(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new V0,e.set(i,[a]);else if(s>=r.length)a=new V0,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function yy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new U,color:new je};break;case"SpotLight":n={position:new U,direction:new U,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new je,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new je,groundColor:new je};break;case"RectAreaLight":n={color:new je,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function My(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var by=0;function Sy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function wy(e){let t=new yy,n=My(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Ct,a=new Ct;function o(c){let h=0,u=0,d=0,m=0,_=0,y=0,p=0,f=0,v=0,x=0,M=0,T=0,A=0,g=0,b=0,E=0;c.sort(Sy);for(let R=0,B=c.length;R<B;R++){let O=c[R],{color:F,intensity:X,distance:j}=O,z=null;if(O.shadow&&O.shadow.map)if(O.shadow.map.texture.format===zs)z=O.shadow.map.texture;else z=O.shadow.map.depthTexture||O.shadow.map.texture;if(O.isAmbientLight)h+=F.r*X,u+=F.g*X,d+=F.b*X;else if(O.isSunLight){let ee=t.get(O);if(ee.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Z=O.shadow,K=n.get(O);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[_]=K,i.sunShadowMap[_]=z;let Ee=Z.getViewportCount();for(let we=0;we<Ee;we++)i.sunShadowMatrix[y+we]=Z.getMatrix(we),i.sunShadowCascade[y+we]=Z._cascadeData[we];y+=Ee,_++}i.sun[m]=ee,m++}else if(O.isDirectionalLight){let ee=t.get(O);if(ee.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Z=O.shadow,K=n.get(O);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,i.directionalShadow[p]=K,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=O.shadow.matrix,T++}i.directional[p]=ee,p++}else if(O.isSpotLight){let ee=t.get(O);ee.position.setFromMatrixPosition(O.matrixWorld),ee.color.copy(F).multiplyScalar(X),ee.distance=j,ee.coneCos=Math.cos(O.angle),ee.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ee.decay=O.decay,i.spot[v]=ee;let Z=O.shadow;if(O.map){if(i.spotLightMap[b]=O.map,b++,Z.updateMatrices(O),O.castShadow)E++}if(i.spotLightMatrix[v]=Z.matrix,O.castShadow){let K=n.get(O);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=z,g++}v++}else if(O.isRectAreaLight){let ee=t.get(O);ee.color.copy(F).multiplyScalar(X),ee.halfWidth.set(O.width*.5,0,0),ee.halfHeight.set(0,O.height*.5,0),i.rectArea[x]=ee,x++}else if(O.isPointLight){let ee=t.get(O);if(ee.color.copy(O.color).multiplyScalar(O.intensity),ee.distance=O.distance,ee.decay=O.decay,O.castShadow){let Z=O.shadow,K=n.get(O);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,K.shadowCameraNear=Z.camera.near,K.shadowCameraFar=Z.camera.far,i.pointShadow[f]=K,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=O.shadow.matrix,A++}i.point[f]=ee,f++}else if(O.isHemisphereLight){let ee=t.get(O);ee.skyColor.copy(O.color).multiplyScalar(X),ee.groundColor.copy(O.groundColor).multiplyScalar(X),i.hemi[M]=ee,M++}}if(x>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2;else i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;if(L.sunLength!==m||L.directionalLength!==p||L.pointLength!==f||L.spotLength!==v||L.rectAreaLength!==x||L.hemiLength!==M||L.numSunShadows!==_||L.numDirectionalShadows!==T||L.numPointShadows!==A||L.numSpotShadows!==g||L.numSpotMaps!==b)i.sun.length=m,i.directional.length=p,i.spot.length=v,i.rectArea.length=x,i.point.length=f,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,L.sunLength=m,L.directionalLength=p,L.pointLength=f,L.spotLength=v,L.rectAreaLength=x,L.hemiLength=M,L.numSunShadows=_,L.numDirectionalShadows=T,L.numPointShadows=A,L.numSpotShadows=g,L.numSpotMaps=b,i.version=by++}function l(c,h){let u=0,d=0,m=0,_=0,y=0,p=0,f=h.matrixWorldInverse;for(let v=0,x=c.length;v<x;v++){let M=c[v];if(M.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),u++}else if(M.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),d++}else if(M.isSpotLight){let T=i.spot[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),_++}else if(M.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=i.point[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),m++}else if(M.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:i}}function W0(e){let t=new wy(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ty(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new W0(e),t.set(s,[o]);else if(r>=a.length)o=new W0(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ey=`uniform sampler2D shadow_pass;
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
}`,Cy=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ry=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],X0=new Ct,Ta=new U,bu=new U;function Iy(e,t,n){let i=new Ds,s=new pe,r=new pe,a=new Gt,o=new su,l=new ru,c={},h=n.maxTextureSize,u={[Rr]:zn,[zn]:Rr,[xn]:xn},d=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Ay,fragmentShader:Ey}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new Jt;_.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new bt(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let f=this.type;this.render=function(A,g,b){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;if(this.type===No)Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa;let E=e.getRenderTarget(),L=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),B=e.state;if(B.setBlending(Us),B.buffers.depth.getReversed()===!0)B.buffers.color.setClear(0,0,0,0);else B.buffers.color.setClear(1,1,1,1);B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=f!==this.type;if(O)g.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((X)=>X.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,X=A.length;F<X;F++){let j=A[F],z=j.shadow;if(z===void 0){Ze("WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ee=z.getFrameExtents();if(s.multiply(ee),r.copy(z.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,z.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,z.mapSize.y=r.y}let Z=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Z,z.map===null||O===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===Cr){if(j.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ei(s.x,s.y,{format:zs,type:bi,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),z.map.texture.name=j.name+".shadowMap",z.map.depthTexture=new rs(s.x,s.y,Mi),z.map.depthTexture.name=j.name+".shadowMapDepth",z.map.depthTexture.format=Bs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xn,z.map.depthTexture.magFilter=Xn}else{if(j.isPointLight)z.map=new _l(s.x),z.map.depthTexture=new tl(s.x,is);else z.map=new ei(s.x,s.y),z.map.depthTexture=new rs(s.x,s.y,is);if(z.map.depthTexture.name=j.name+".shadowMap",z.map.depthTexture.format=Bs,this.type===fa)z.map.depthTexture.compareFunction=Z?kh:zh,z.map.depthTexture.minFilter=Qn,z.map.depthTexture.magFilter=Qn;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xn,z.map.depthTexture.magFilter=Xn}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(j.isPointLight!==!0)z.updateMatrices(j,b);let Ee=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let we=0;we<K;we++){let Q=z.getCamera(we);if(j.isPointLight){let{camera:ae,matrix:Le}=z,ke=j.distance||ae.far;if(ke!==ae.far)ae.far=ke,ae.updateProjectionMatrix();Ta.setFromMatrixPosition(j.matrixWorld),ae.position.copy(Ta),bu.copy(ae.position),bu.add(Cy[we]),ae.up.copy(Ry[we]),ae.lookAt(bu),ae.updateMatrixWorld(),Le.makeTranslation(-Ta.x,-Ta.y,-Ta.z),X0.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),z._frustum.setFromProjectionMatrix(X0,ae.coordinateSystem,ae.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,we),e.clear();else{if(we===0)e.setRenderTarget(z.map),e.clear();let ae=z.getViewport(we);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),B.viewport(a)}i=z.getFrustum(we),M(g,b,Q,j,Ee,this.type)}if(z.isPointLightShadow!==!0&&this.type===Cr)v(z,b);z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(E,L,R)};function v(A,g){let b=t.update(y);if(d.defines.VSM_SAMPLES!==A.blurSamples)d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new ei(s.x,s.y,{format:zs,type:bi});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(g,null,b,d,y,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(g,null,b,m,y,null)}function x(A,g,b,E){let L=null,R=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)L=R;else if(L=b.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=L.uuid,O=g.uuid,F=c[B];if(F===void 0)F={},c[B]=F;let X=F[O];if(X===void 0)X=L.clone(),F[O]=X,g.addEventListener("dispose",T);L=X}if(L.visible=g.visible,L.wireframe=g.wireframe,E===Cr)L.side=g.shadowSide!==null?g.shadowSide:g.side;else L.side=g.shadowSide!==null?g.shadowSide:u[g.side];if(L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let B=e.properties.get(L);B.light=b}return L}function M(A,g,b,E,L,R){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&R===Cr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let F=t.update(A),X=A.material;if(Array.isArray(X)){let j=F.groups;for(let z=0,ee=j.length;z<ee;z++){let Z=j[z],K=X[Z.materialIndex];if(K&&K.visible){let Ee=x(A,K,E,R);A.onBeforeShadow(e,A,g,b,F,Ee,Z),e.renderBufferDirect(b,null,F,Ee,A,Z),A.onAfterShadow(e,A,g,b,F,Ee,Z)}}}else if(X.visible){let j=x(A,X,E,R);A.onBeforeShadow(e,A,g,b,F,j,null),e.renderBufferDirect(b,null,F,j,A,null),A.onAfterShadow(e,A,g,b,F,j,null)}}}let O=A.children;for(let F=0,X=O.length;F<X;F++)M(O[F],g,b,E,L,R)}function T(A){A.target.removeEventListener("dispose",T);for(let b in c){let E=c[b],L=A.target.uuid;if(L in E)E[L].dispose(),delete E[L]}}}function Ly(e,t){function n(){let I=!1,Y=new Gt,se=null,le=new Gt(0,0,0,0);return{setMask:function(ve){if(se!==ve&&!I)e.colorMask(ve,ve,ve,ve),se=ve},setLocked:function(ve){I=ve},setClear:function(ve,be,Re,de,nt){if(nt===!0)ve*=de,be*=de,Re*=de;if(Y.set(ve,be,Re,de),le.equals(Y)===!1)e.clearColor(ve,be,Re,de),le.copy(Y)},reset:function(){I=!1,se=null,le.set(-1,0,0,0)}}}function i(){let I=!1,Y=!1,se=null,le=null,ve=null;return{setReversed:function(be){if(Y!==be){let Re=t.get("EXT_clip_control");if(be)Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT);else Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT);Y=be;let de=ve;ve=null,this.setClear(de)}},getReversed:function(){return Y},setTest:function(be){if(be)Te(e.DEPTH_TEST);else gt(e.DEPTH_TEST)},setMask:function(be){if(se!==be&&!I)e.depthMask(be),se=be},setFunc:function(be){if(Y)be=d0[be];if(le!==be){switch(be){case zf:e.depthFunc(e.NEVER);break;case kf:e.depthFunc(e.ALWAYS);break;case Hf:e.depthFunc(e.LESS);break;case Xc:e.depthFunc(e.LEQUAL);break;case Gf:e.depthFunc(e.EQUAL);break;case Vf:e.depthFunc(e.GEQUAL);break;case Wf:e.depthFunc(e.GREATER);break;case Xf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=be}},setLocked:function(be){I=be},setClear:function(be){if(ve!==be){if(ve=be,Y)be=1-be;e.clearDepth(be)}},reset:function(){I=!1,se=null,le=null,ve=null,Y=!1}}}function s(){let I=!1,Y=null,se=null,le=null,ve=null,be=null,Re=null,de=null,nt=null;return{setTest:function(Fe){if(!I)if(Fe)Te(e.STENCIL_TEST);else gt(e.STENCIL_TEST)},setMask:function(Fe){if(Y!==Fe&&!I)e.stencilMask(Fe),Y=Fe},setFunc:function(Fe,ye,at){if(se!==Fe||le!==ye||ve!==at)e.stencilFunc(Fe,ye,at),se=Fe,le=ye,ve=at},setOp:function(Fe,ye,at){if(be!==Fe||Re!==ye||de!==at)e.stencilOp(Fe,ye,at),be=Fe,Re=ye,de=at},setLocked:function(Fe){I=Fe},setClear:function(Fe){if(nt!==Fe)e.clearStencil(Fe),nt=Fe},reset:function(){I=!1,Y=null,se=null,le=null,ve=null,be=null,Re=null,de=null,nt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,_=[],y=null,p=!1,f=null,v=null,x=null,M=null,T=null,A=null,g=null,b=new je(0,0,0),E=0,L=!1,R=null,B=null,O=null,F=null,X=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,Z=e.getParameter(e.VERSION);if(Z.indexOf("WebGL")!==-1)ee=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=ee>=1;else if(Z.indexOf("OpenGL ES")!==-1)ee=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=ee>=2;let K=null,Ee={},we=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),ae=new Gt().fromArray(we),Le=new Gt().fromArray(Q);function ke(I,Y,se,le){let ve=new Uint8Array(4),be=e.createTexture();e.bindTexture(I,be),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<se;Re++)if(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texImage3D(Y,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,ve);else e.texImage2D(Y+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ve);return be}let Be={};Be[e.TEXTURE_2D]=ke(e.TEXTURE_2D,e.TEXTURE_2D,1),Be[e.TEXTURE_CUBE_MAP]=ke(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[e.TEXTURE_2D_ARRAY]=ke(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Be[e.TEXTURE_3D]=ke(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(e.DEPTH_TEST),a.setFunc(Xc),He(!1),Oe(Hc),Te(e.CULL_FACE),Ae(Us);function Te(I){if(h[I]!==!0)e.enable(I),h[I]=!0}function gt(I){if(h[I]!==!1)e.disable(I),h[I]=!1}function it(I,Y){if(I===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===Y&&d[e.READ_FRAMEBUFFER]===Y)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Y),d[e.DRAW_FRAMEBUFFER]=Y,d[e.READ_FRAMEBUFFER]=Y,!0}if(d[I]===Y)return!1;return e.bindFramebuffer(I,Y),d[I]=Y,!0}function We(I){if(I===e.FRAMEBUFFER)I=e.DRAW_FRAMEBUFFER;return d[I]||null}function ft(I,Y){let se=_,le=!1;if(I){if(se=m.get(Y),se===void 0)se=[],m.set(Y,se);let ve=I.textures;if(se.length!==ve.length||se[0]!==e.COLOR_ATTACHMENT0){for(let be=0,Re=ve.length;be<Re;be++)se[be]=e.COLOR_ATTACHMENT0+be;se.length=ve.length,le=!0}}else if(se[0]!==e.BACK)se[0]=e.BACK,le=!0;if(le)e.drawBuffers(se)}function ie(I){if(y!==I)return e.useProgram(I),y=I,!0;return!1}let ce={[Ir]:e.FUNC_ADD,[yf]:e.FUNC_SUBTRACT,[Mf]:e.FUNC_REVERSE_SUBTRACT};ce[bf]=e.MIN,ce[Sf]=e.MAX;let ue={[wf]:e.ZERO,[Tf]:e.ONE,[Af]:e.SRC_COLOR,[Cf]:e.SRC_ALPHA,[Nf]:e.SRC_ALPHA_SATURATE,[Pf]:e.DST_COLOR,[If]:e.DST_ALPHA,[Ef]:e.ONE_MINUS_SRC_COLOR,[Rf]:e.ONE_MINUS_SRC_ALPHA,[Df]:e.ONE_MINUS_DST_COLOR,[Lf]:e.ONE_MINUS_DST_ALPHA,[Uf]:e.CONSTANT_COLOR,[Ff]:e.ONE_MINUS_CONSTANT_COLOR,[Of]:e.CONSTANT_ALPHA,[Bf]:e.ONE_MINUS_CONSTANT_ALPHA};function Ae(I,Y,se,le,ve,be,Re,de,nt,Fe){if(I===Us){if(p===!0)gt(e.BLEND),p=!1;return}if(p===!1)Te(e.BLEND),p=!0;if(I!==vf){if(I!==f||Fe!==L){if(v!==Ir||T!==Ir)e.blendEquation(e.FUNC_ADD),v=Ir,T=Ir;if(Fe)switch(I){case pa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Gc:e.blendFunc(e.ONE,e.ONE);break;case Vc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Wc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:qe("WebGLState: Invalid blending: ",I);break}else switch(I){case pa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Gc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Vc:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",I);break}x=null,M=null,A=null,g=null,b.set(0,0,0),E=0,f=I,L=Fe}return}if(ve=ve||Y,be=be||se,Re=Re||le,Y!==v||ve!==T)e.blendEquationSeparate(ce[Y],ce[ve]),v=Y,T=ve;if(se!==x||le!==M||be!==A||Re!==g)e.blendFuncSeparate(ue[se],ue[le],ue[be],ue[Re]),x=se,M=le,A=be,g=Re;if(de.equals(b)===!1||nt!==E)e.blendColor(de.r,de.g,de.b,nt),b.copy(de),E=nt;f=I,L=!1}function Ce(I,Y){I.side===xn?gt(e.CULL_FACE):Te(e.CULL_FACE);let se=I.side===zn;if(Y)se=!se;He(se),I.blending===pa&&I.transparent===!1?Ae(Us):Ae(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let le=I.stencilWrite;if(o.setTest(le),le)o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass);rt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Te(e.SAMPLE_ALPHA_TO_COVERAGE):gt(e.SAMPLE_ALPHA_TO_COVERAGE)}function He(I){if(R!==I){if(I)e.frontFace(e.CW);else e.frontFace(e.CCW);R=I}}function Oe(I){if(I!==_f){if(Te(e.CULL_FACE),I!==B)if(I===Hc)e.cullFace(e.BACK);else if(I===xf)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else gt(e.CULL_FACE);B=I}function ot(I){if(I!==O){if(z)e.lineWidth(I);O=I}}function rt(I,Y,se){if(I){if(Te(e.POLYGON_OFFSET_FILL),F!==Y||X!==se){if(F=Y,X=se,a.getReversed())Y=-Y,se=-se;e.polygonOffset(Y,se)}}else gt(e.POLYGON_OFFSET_FILL)}function yt(I){if(I)Te(e.SCISSOR_TEST);else gt(e.SCISSOR_TEST)}function D(I){if(I===void 0)I=e.TEXTURE0+j-1;if(K!==I)e.activeTexture(I),K=I}function an(I,Y,se){if(se===void 0)if(K===null)se=e.TEXTURE0+j-1;else se=K;let le=Ee[se];if(le===void 0)le={type:void 0,texture:void 0},Ee[se]=le;if(le.type!==I||le.texture!==Y){if(K!==se)e.activeTexture(se),K=se;e.bindTexture(I,Y||Be[I]),le.type=I,le.texture=Y}}function tt(){let I=Ee[K];if(I!==void 0&&I.type!==void 0)e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0}function en(){try{e.compressedTexImage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function me(){try{e.compressedTexImage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function Tt(){try{e.texSubImage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function Xe(){try{e.texSubImage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function Je(){try{e.compressedTexSubImage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function on(){try{e.compressedTexSubImage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function C(){try{e.texStorage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function S(){try{e.texStorage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function k(){try{e.texImage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function re(){try{e.texImage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function te(I){if(u[I]!==void 0)return u[I];else return e.getParameter(I)}function he(I,Y){if(u[I]!==Y)e.pixelStorei(I,Y),u[I]=Y}function ge(I){if(ae.equals(I)===!1)e.scissor(I.x,I.y,I.z,I.w),ae.copy(I)}function q(I){if(Le.equals(I)===!1)e.viewport(I.x,I.y,I.z,I.w),Le.copy(I)}function J(I,Y){let se=c.get(Y);if(se===void 0)se=new WeakMap,c.set(Y,se);let le=se.get(I);if(le===void 0)le=e.getUniformBlockIndex(Y,I.name),e.uniformBlockBinding(Y,le,le),se.set(I,le)}function fe(I,Y,se){let ve=c.get(Y).get(I);if(l[ve]!==se)e.bindBufferBase(e.UNIFORM_BUFFER,ve,se),l[ve]=se}function Ge(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,Ee={},d={},l={},m=new WeakMap,_=[],y=null,p=!1,f=null,v=null,x=null,M=null,T=null,A=null,g=null,b=new je(0,0,0),E=0,L=!1,R=null,B=null,O=null,F=null,X=null,ae.set(0,0,e.canvas.width,e.canvas.height),Le.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:gt,bindFramebuffer:it,getBoundFramebuffer:We,drawBuffers:ft,useProgram:ie,setBlending:Ae,setMaterial:Ce,setFlipSided:He,setCullFace:Oe,setLineWidth:ot,setPolygonOffset:rt,setScissorTest:yt,activeTexture:D,bindTexture:an,unbindTexture:tt,compressedTexImage2D:en,compressedTexImage3D:me,texImage2D:k,texImage3D:re,pixelStorei:he,getParameter:te,updateUBOMapping:J,uniformBlockBinding:fe,texStorage2D:C,texStorage3D:S,texSubImage2D:Tt,texSubImage3D:Xe,compressedTexSubImage2D:Je,compressedTexSubImage3D:on,scissor:ge,viewport:q,reset:Ge}}function Py(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u=new Set,d,m=new WeakMap,_=new Set,y=new FinalizationRegistry((C)=>_.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function f(C,S){return p?new OffscreenCanvas(C,S):ca("canvas")}function v(C,S,k){let re=1,te=on(C);if(te.width>k||te.height>k)re=k/Math.max(te.width,te.height);if(re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let he=Math.floor(re*te.width),ge=Math.floor(re*te.height);if(d===void 0)d=f(he,ge);let q=S?f(he,ge):d;return q.width=he,q.height=ge,q.getContext("2d").drawImage(C,0,0,he,ge),Ze("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+ge+")."),q}else{if("data"in C)Ze("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+").");return C}return C}function x(C){if(C.type===Mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function M(C){e.generateMipmap(C)}function T(C){if(C.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function A(C,S,k,re,te,he=!1){if(C!==null){if(e[C]!==void 0)return e[C];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ge;if(re){if(ge=t.get("EXT_texture_norm16"),!ge)Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let q=S;if(S===e.RED){if(k===e.FLOAT)q=e.R32F;if(k===e.HALF_FLOAT)q=e.R16F;if(k===e.UNSIGNED_BYTE)q=e.R8;if(k===e.UNSIGNED_SHORT&&ge)q=ge.R16_EXT;if(k===e.SHORT&&ge)q=ge.R16_SNORM_EXT}if(S===e.RED_INTEGER){if(k===e.UNSIGNED_BYTE)q=e.R8UI;if(k===e.UNSIGNED_SHORT)q=e.R16UI;if(k===e.UNSIGNED_INT)q=e.R32UI;if(k===e.BYTE)q=e.R8I;if(k===e.SHORT)q=e.R16I;if(k===e.INT)q=e.R32I}if(S===e.RG){if(k===e.FLOAT)q=e.RG32F;if(k===e.HALF_FLOAT)q=e.RG16F;if(k===e.UNSIGNED_BYTE)q=e.RG8;if(k===e.UNSIGNED_SHORT&&ge)q=ge.RG16_EXT;if(k===e.SHORT&&ge)q=ge.RG16_SNORM_EXT}if(S===e.RG_INTEGER){if(k===e.UNSIGNED_BYTE)q=e.RG8UI;if(k===e.UNSIGNED_SHORT)q=e.RG16UI;if(k===e.UNSIGNED_INT)q=e.RG32UI;if(k===e.BYTE)q=e.RG8I;if(k===e.SHORT)q=e.RG16I;if(k===e.INT)q=e.RG32I}if(S===e.RGB_INTEGER){if(k===e.UNSIGNED_BYTE)q=e.RGB8UI;if(k===e.UNSIGNED_SHORT)q=e.RGB16UI;if(k===e.UNSIGNED_INT)q=e.RGB32UI;if(k===e.BYTE)q=e.RGB8I;if(k===e.SHORT)q=e.RGB16I;if(k===e.INT)q=e.RGB32I}if(S===e.RGBA_INTEGER){if(k===e.UNSIGNED_BYTE)q=e.RGBA8UI;if(k===e.UNSIGNED_SHORT)q=e.RGBA16UI;if(k===e.UNSIGNED_INT)q=e.RGBA32UI;if(k===e.BYTE)q=e.RGBA8I;if(k===e.SHORT)q=e.RGBA16I;if(k===e.INT)q=e.RGBA32I}if(S===e.RGB){if(k===e.UNSIGNED_SHORT&&ge)q=ge.RGB16_EXT;if(k===e.SHORT&&ge)q=ge.RGB16_SNORM_EXT;if(k===e.UNSIGNED_INT_5_9_9_9_REV)q=e.RGB9_E5;if(k===e.UNSIGNED_INT_10F_11F_11F_REV)q=e.R11F_G11F_B10F}if(S===e.RGBA){let J=he?Bh:ut.getTransfer(te);if(k===e.FLOAT)q=e.RGBA32F;if(k===e.HALF_FLOAT)q=e.RGBA16F;if(k===e.UNSIGNED_BYTE)q=J===Pt?e.SRGB8_ALPHA8:e.RGBA8;if(k===e.UNSIGNED_SHORT&&ge)q=ge.RGBA16_EXT;if(k===e.SHORT&&ge)q=ge.RGBA16_SNORM_EXT;if(k===e.UNSIGNED_SHORT_4_4_4_4)q=e.RGBA4;if(k===e.UNSIGNED_SHORT_5_5_5_1)q=e.RGB5_A1}if(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)t.get("EXT_color_buffer_float");return q}function g(C,S){let k;if(C){if(S===null||S===is||S===Os)k=e.DEPTH24_STENCIL8;else if(S===Mi)k=e.DEPTH32F_STENCIL8;else if(S===_a)k=e.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===is||S===Os)k=e.DEPTH_COMPONENT24;else if(S===Mi)k=e.DEPTH_COMPONENT32F;else if(S===_a)k=e.DEPTH_COMPONENT16;return k}function b(C,S){if(x(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xn&&C.minFilter!==Qn)return Math.log2(Math.max(S.width,S.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return S.mipmaps.length;else return 1}function E(C){let S=new WeakRef(C);i.get(C).__ref=S,_.add(S),y.register(C,S,S)}function L(C){let S=i.get(C).__ref;if(S===void 0)return;_.delete(S),y.unregister(S)}function R(C){O(C.target)}function B(C){F(C.target)}function O(C){if(C.removeEventListener("dispose",R),L(C),j(C),C.isVideoTexture)h.delete(C);if(C.isHTMLTexture)u.delete(C)}function F(C){C.removeEventListener("dispose",B),L(C),ee(C)}function X(){for(let C of _){let S=C.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)F(S);else O(S)}_.clear(),u.clear()}function j(C){let S=i.get(C);if(S.__webglInit===void 0)return;let k=C.source,re=m.get(k);if(re){let te=re[S.__cacheKey];if(te.usedTimes--,te.usedTimes===0)z(C);if(Object.keys(re).length===0)m.delete(k)}i.remove(C)}function z(C){let S=i.get(C);e.deleteTexture(S.__webglTexture);let k=C.source,re=m.get(k);delete re[S.__cacheKey],a.memory.textures--}function ee(C){let S=i.get(C);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C)O(k);if(C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let he=0;he<S.__webglFramebuffer[te].length;he++)e.deleteFramebuffer(S.__webglFramebuffer[te][he]);else e.deleteFramebuffer(S.__webglFramebuffer[te]);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)e.deleteFramebuffer(S.__webglFramebuffer[te]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)e.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let te=0;te<S.__webglColorRenderbuffer.length;te++)if(S.__webglColorRenderbuffer[te])e.deleteRenderbuffer(S.__webglColorRenderbuffer[te])}if(S.__webglDepthRenderbuffer)e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=C.textures;for(let te=0,he=re.length;te<he;te++){let ge=i.get(re[te]);if(ge.__webglTexture)e.deleteTexture(ge.__webglTexture),a.memory.textures--;i.remove(re[te])}i.remove(C)}let Z=0;function K(){Z=0}function Ee(){return Z}function we(C){Z=C}function Q(){let C=Z;if(C>=s.maxTextures)Ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures);return Z+=1,C}function ae(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Le(C,S){let k=i.get(C);if(C.isVideoTexture)Xe(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let re=C.image;if(re===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(k,C,S);return}}else if(C.isExternalTexture)k.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+S)}function ke(C,S){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Ae(k,C,S);return}else if(C.isExternalTexture)k.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+S)}function Be(C,S){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Ae(k,C,S);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+S)}function Te(C,S){let k=i.get(C);if(C.version>0&&k.__version!==C.version){Ce(k,C,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+S)}let gt={[Uo]:e.REPEAT,[Fo]:e.CLAMP_TO_EDGE,[Oo]:e.MIRRORED_REPEAT},it={[Xn]:e.NEAREST,[Bo]:e.NEAREST_MIPMAP_NEAREST,[Qc]:e.NEAREST_MIPMAP_LINEAR,[Qn]:e.LINEAR,[Yf]:e.LINEAR_MIPMAP_NEAREST,[Lr]:e.LINEAR_MIPMAP_LINEAR},We={[s0]:e.NEVER,[Hh]:e.ALWAYS,[r0]:e.LESS,[zh]:e.LEQUAL,[a0]:e.EQUAL,[kh]:e.GEQUAL,[o0]:e.GREATER,[l0]:e.NOTEQUAL};function ft(C,S){let{magFilter:k,minFilter:re}=S;if(S.type===Mi&&S.format!==Bs&&S.format!==Gi&&t.has("OES_texture_float_linear")===!1){if(k!==Xn||re!==Xn&&re!==Bo)vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");k=Xn,re=re!==Xn&&re!==Qn&&S.mipmaps.length>0?Bo:Xn}if(e.texParameteri(C,e.TEXTURE_WRAP_S,gt[S.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,gt[S.wrapT]),C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texParameteri(C,e.TEXTURE_WRAP_R,gt[S.wrapR]);if(e.texParameteri(C,e.TEXTURE_MAG_FILTER,it[k]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,it[re]),S.compareFunction)e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,We[S.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Xn)return;if(S.minFilter!==Qc&&S.minFilter!==Lr)return;if(S.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let te=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ie(C,S){let k=!1;if(C.__webglInit===void 0)C.__webglInit=!0,S.addEventListener("dispose",R),E(S);let re=S.source,te=m.get(re);if(te===void 0)te={},m.set(re,te);let he=ae(S);if(he!==C.__cacheKey){if(te[he]===void 0)te[he]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,k=!0;te[he].usedTimes++;let ge=te[C.__cacheKey];if(ge!==void 0){if(te[C.__cacheKey].usedTimes--,ge.usedTimes===0)z(S)}C.__cacheKey=he,C.__webglTexture=te[he].texture}return k}function ce(C,S,k){return Math.floor(Math.floor(C/k)/S)}function ue(C,S,k,re){let he=C.updateRanges;if(he.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,k,re,S.data);else{he.sort((Ge,I)=>Ge.start-I.start);let ge=0;for(let Ge=1;Ge<he.length;Ge++){let I=he[ge],Y=he[Ge],se=I.start+I.count,le=ce(Y.start,S.width,4),ve=ce(I.start,S.width,4);if(Y.start<=se+1&&le===ve&&ce(Y.start+Y.count-1,S.width,4)===le)I.count=Math.max(I.count,Y.start+Y.count-I.start);else++ge,he[ge]=Y}he.length=ge+1;let q=n.getParameter(e.UNPACK_ROW_LENGTH),J=n.getParameter(e.UNPACK_SKIP_PIXELS),fe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let Ge=0,I=he.length;Ge<I;Ge++){let Y=he[Ge],se=Math.floor(Y.start/4),le=Math.ceil(Y.count/4),ve=se%S.width,be=Math.floor(se/S.width),Re=le,de=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(e.UNPACK_SKIP_ROWS,be),n.texSubImage2D(e.TEXTURE_2D,0,ve,be,Re,1,k,re,S.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,J),n.pixelStorei(e.UNPACK_SKIP_ROWS,fe)}}function Ae(C,S,k){let re=e.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)re=e.TEXTURE_2D_ARRAY;if(S.isData3DTexture)re=e.TEXTURE_3D;let te=ie(C,S),he=S.source;n.bindTexture(re,C.__webglTexture,e.TEXTURE0+k);let ge=i.get(he);if(he.version!==ge.__version||te===!0){if(n.activeTexture(e.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let de=ut.getPrimaries(ut.workingColorSpace),nt=S.colorSpace===ks?null:ut.getPrimaries(S.colorSpace),Fe=S.colorSpace===ks||de===nt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let J=v(S.image,!1,s.maxTextureSize);J=Je(S,J);let fe=r.convert(S.format,S.colorSpace),Ge=r.convert(S.type),I=A(S.internalFormat,fe,Ge,S.normalized,S.colorSpace,S.isVideoTexture);ft(re,S);let Y,se=S.mipmaps,le=S.isVideoTexture!==!0,ve=ge.__version===void 0||te===!0,be=he.dataReady,Re=b(S,J);if(S.isDepthTexture){if(I=g(S.format===Gi,S.type),ve)if(le)n.texStorage2D(e.TEXTURE_2D,1,I,J.width,J.height);else n.texImage2D(e.TEXTURE_2D,0,I,J.width,J.height,0,fe,Ge,null)}else if(S.isDataTexture)if(se.length>0){if(le&&ve)n.texStorage2D(e.TEXTURE_2D,Re,I,se[0].width,se[0].height);for(let de=0,nt=se.length;de<nt;de++)if(Y=se[de],le){if(be)n.texSubImage2D(e.TEXTURE_2D,de,0,0,Y.width,Y.height,fe,Ge,Y.data)}else n.texImage2D(e.TEXTURE_2D,de,I,Y.width,Y.height,0,fe,Ge,Y.data);S.generateMipmaps=!1}else if(le){if(ve)n.texStorage2D(e.TEXTURE_2D,Re,I,J.width,J.height);if(be)ue(S,J,fe,Ge)}else n.texImage2D(e.TEXTURE_2D,0,I,J.width,J.height,0,fe,Ge,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(le&&ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Re,I,se[0].width,se[0].height,J.depth);for(let de=0,nt=se.length;de<nt;de++)if(Y=se[de],S.format!==Hi)if(fe!==null)if(le){if(be)if(S.layerUpdates.size>0){let Fe=yu(Y.width,Y.height,S.format,S.type);for(let ye of S.layerUpdates){let at=Y.data.subarray(ye*Fe/Y.data.BYTES_PER_ELEMENT,(ye+1)*Fe/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,ye,Y.width,Y.height,1,fe,at)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,Y.width,Y.height,J.depth,fe,Y.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,I,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(le){if(be)n.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,Y.width,Y.height,J.depth,fe,Ge,Y.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,de,I,Y.width,Y.height,J.depth,0,fe,Ge,Y.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(le&&ve)n.texStorage2D(e.TEXTURE_2D,Re,I,se[0].width,se[0].height);for(let de=0,nt=se.length;de<nt;de++)if(Y=se[de],S.format!==Hi)if(fe!==null)if(le){if(be)n.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,Y.width,Y.height,fe,Y.data)}else n.compressedTexImage2D(e.TEXTURE_2D,de,I,Y.width,Y.height,0,Y.data);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(le){if(be)n.texSubImage2D(e.TEXTURE_2D,de,0,0,Y.width,Y.height,fe,Ge,Y.data)}else n.texImage2D(e.TEXTURE_2D,de,I,Y.width,Y.height,0,fe,Ge,Y.data)}else if(S.isDataArrayTexture)if(le){if(ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Re,I,J.width,J.height,J.depth);if(be)if(S.layerUpdates.size>0){let de=yu(J.width,J.height,S.format,S.type);for(let nt of S.layerUpdates){let Fe=J.data.subarray(nt*de/J.data.BYTES_PER_ELEMENT,(nt+1)*de/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,nt,J.width,J.height,1,fe,Ge,Fe)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,fe,Ge,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,fe,Ge,J.data);else if(S.isData3DTexture)if(le){if(ve)n.texStorage3D(e.TEXTURE_3D,Re,I,J.width,J.height,J.depth);if(be)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,fe,Ge,J.data)}else n.texImage3D(e.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,fe,Ge,J.data);else if(S.isFramebufferTexture){if(ve)if(le)n.texStorage2D(e.TEXTURE_2D,Re,I,J.width,J.height);else{let de=J.width,nt=J.height;for(let Fe=0;Fe<Re;Fe++)n.texImage2D(e.TEXTURE_2D,Fe,I,de,nt,0,fe,Ge,null),de>>=1,nt>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let de=e.canvas;if(de.getAttribute("content")!=="drawable")de.setAttribute("content","drawable");if(!J.hasAttribute("drawable"))J.setAttribute("drawable","");if(J.parentNode!==de){de.appendChild(J),u.add(S),de.onpaint=(at)=>{let tn=at.changedElements;for(let Kn of u)if(tn.includes(Kn.image))Kn.needsUpdate=!0},de.requestPaint();return}let nt;try{nt=de.getElementImageDefaultSize(J)}catch(at){if(at.name!=="InvalidStateError")throw at;de.requestPaint();return}let Fe=Math.ceil(nt.width),ye=Math.ceil(nt.height);if(Fe===0||ye===0)return;if(ve||C.__width!==Fe||C.__height!==ye)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Fe,ye,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=Fe,C.__height=ye;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,J,{width:Fe,height:ye}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(le&&ve){let de=on(se[0]);n.texStorage2D(e.TEXTURE_2D,Re,I,de.width,de.height)}for(let de=0,nt=se.length;de<nt;de++)if(Y=se[de],le){if(be)n.texSubImage2D(e.TEXTURE_2D,de,0,0,fe,Ge,Y)}else n.texImage2D(e.TEXTURE_2D,de,I,fe,Ge,Y);S.generateMipmaps=!1}else if(le){if(ve){let de=on(J);n.texStorage2D(e.TEXTURE_2D,Re,I,de.width,de.height)}if(be)n.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,Ge,J)}else n.texImage2D(e.TEXTURE_2D,0,I,fe,Ge,J);if(x(S)&&S.mipmapsAutoUpdate===!0)M(re);if(ge.__version=he.version,S.onUpdate)S.onUpdate(S)}C.__version=S.version}function Ce(C,S,k){if(S.image.length!==6)return;let re=ie(C,S),te=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+k);let he=i.get(te);if(te.version!==he.__version||re===!0){n.activeTexture(e.TEXTURE0+k);let ge=ut.getPrimaries(ut.workingColorSpace),q=S.colorSpace===ks?null:ut.getPrimaries(S.colorSpace),J=S.colorSpace===ks||ge===q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let fe=S.isCompressedTexture||S.image[0].isCompressedTexture,Ge=S.image[0]&&S.image[0].isDataTexture,I=[];for(let ye=0;ye<6;ye++){if(!fe&&!Ge)I[ye]=v(S.image[ye],!0,s.maxCubemapSize);else I[ye]=Ge?S.image[ye].image:S.image[ye];I[ye]=Je(S,I[ye])}let Y=I[0],se=r.convert(S.format,S.colorSpace),le=r.convert(S.type),ve=A(S.internalFormat,se,le,S.normalized,S.colorSpace),be=S.isVideoTexture!==!0,Re=he.__version===void 0||re===!0,de=te.dataReady,nt=b(S,Y);ft(e.TEXTURE_CUBE_MAP,S);let Fe;if(S.isDepthTexture){if(ve=g(S.format===Gi,S.type),Re)if(be)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ve,Y.width,Y.height);else for(let ye=0;ye<6;ye++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,Y.width,Y.height,0,se,le,null)}else if(fe){if(be&&Re)n.texStorage2D(e.TEXTURE_CUBE_MAP,nt,ve,Y.width,Y.height);for(let ye=0;ye<6;ye++){Fe=I[ye].mipmaps;for(let at=0;at<Fe.length;at++){let tn=Fe[at];if(S.format!==Hi)if(se!==null)if(be){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at,0,0,tn.width,tn.height,se,tn.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at,ve,tn.width,tn.height,0,tn.data);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at,0,0,tn.width,tn.height,se,le,tn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at,ve,tn.width,tn.height,0,se,le,tn.data)}}}else{if(Fe=S.mipmaps,be&&Re){if(Fe.length>0)nt++;let ye=on(I[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,nt,ve,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ge){if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,I[ye].width,I[ye].height,se,le,I[ye].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,I[ye].width,I[ye].height,0,se,le,I[ye].data);for(let at=0;at<Fe.length;at++){let Kn=Fe[at].image[ye].image;if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at+1,0,0,Kn.width,Kn.height,se,le,Kn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at+1,ve,Kn.width,Kn.height,0,se,le,Kn.data)}}else{if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se,le,I[ye])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,se,le,I[ye]);for(let at=0;at<Fe.length;at++){let tn=Fe[at];if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at+1,0,0,se,le,tn.image[ye])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,at+1,ve,se,le,tn.image[ye])}}}if(x(S)&&S.mipmapsAutoUpdate===!0)M(e.TEXTURE_CUBE_MAP);if(he.__version=te.version,S.onUpdate)S.onUpdate(S)}C.__version=S.version}function He(C,S,k,re,te,he){let ge=r.convert(k.format,k.colorSpace),q=r.convert(k.type),J=A(k.internalFormat,ge,q,k.normalized,k.colorSpace),fe=i.get(S),Ge=i.get(k);if(Ge.__renderTarget=S,!fe.__hasExternalTextures){let I=Math.max(1,S.width>>he),Y=Math.max(1,S.height>>he);if(te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY)n.texImage3D(te,he,J,I,Y,S.depth,0,ge,q,null);else n.texImage2D(te,he,J,I,Y,0,ge,q,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,C),Tt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,te,Ge.__webglTexture,0,me(S));else if(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,re,te,Ge.__webglTexture,he);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(C,S,k){if(e.bindRenderbuffer(e.RENDERBUFFER,C),S.depthBuffer){let re=S.depthTexture,te=re&&re.isDepthTexture?re.type:null,he=g(S.stencilBuffer,te),ge=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Tt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(S),he,S.width,S.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,me(S),he,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,he,S.width,S.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ge,e.RENDERBUFFER,C)}else{let re=S.textures;for(let te=0;te<re.length;te++){let he=re[te],ge=r.convert(he.format,he.colorSpace),q=r.convert(he.type),J=A(he.internalFormat,ge,q,he.normalized,he.colorSpace);if(Tt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(S),J,S.width,S.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,me(S),J,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,J,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ot(C,S,k){let re=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(S.depthTexture);te.__renderTarget=S;let he=re?S.depthTexture.image[0]:S.depthTexture.image;if(!te.__webglTexture||he.width!==S.width||he.height!==S.height)he.width=S.width,he.height=S.height,S.depthTexture.needsUpdate=!0;if(re)Te(S.depthTexture,0);else Le(S.depthTexture,0);let ge=te.__webglTexture,q=me(S),J=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,fe=S.depthTexture.format===Gi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===Bs)if(Tt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,J,ge,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,fe,J,ge,0);else if(S.depthTexture.format===Gi)if(Tt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,J,ge,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,fe,J,ge,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(C){let S=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(re){let te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=re}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let re=0;re<6;re++)ot(S.__webglFramebuffer[re],C,re);else if(C.texture.mipmaps.length>0)ot(S.__webglFramebuffer[0],C,0);else ot(S.__webglFramebuffer,C,0);else if(k){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=e.createRenderbuffer(),Oe(S.__webglDepthbuffer[re],C,!1);else{let te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,he)}}else{if(C.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),Oe(S.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,he)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function yt(C,S,k){let re=i.get(C);if(S!==void 0)He(re.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(k!==void 0)rt(C)}function D(C){let S=C.texture,k=i.get(C),re=i.get(S);C.addEventListener("dispose",B),E(C);let te=C.textures,he=C.isWebGLCubeRenderTarget===!0,ge=te.length>1;if(!ge){if(re.__webglTexture===void 0)re.__webglTexture=e.createTexture();re.__version=S.version,a.memory.textures++}if(he){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(S.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let J=0;J<S.mipmaps.length;J++)k.__webglFramebuffer[q][J]=e.createFramebuffer()}else k.__webglFramebuffer[q]=e.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<S.mipmaps.length;q++)k.__webglFramebuffer[q]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(ge)for(let q=0,J=te.length;q<J;q++){let fe=i.get(te[q]);if(fe.__webglTexture===void 0)fe.__webglTexture=e.createTexture(),a.memory.textures++}if(C.samples>0&&Tt(C)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<te.length;q++){let J=te[q];k.__webglColorRenderbuffer[q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let fe=r.convert(J.format,J.colorSpace),Ge=r.convert(J.type),I=A(J.internalFormat,fe,Ge,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),Y=me(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,I,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+q,e.RENDERBUFFER,k.__webglColorRenderbuffer[q])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer)k.__webglDepthRenderbuffer=e.createRenderbuffer(),Oe(k.__webglDepthRenderbuffer,C,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(he){n.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),ft(e.TEXTURE_CUBE_MAP,S);for(let q=0;q<6;q++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)He(k.__webglFramebuffer[q][J],C,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else He(k.__webglFramebuffer[q],C,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);if(x(S))M(e.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}else if(ge){for(let q=0,J=te.length;q<J;q++){let fe=te[q],Ge=i.get(fe),I=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)I=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(I,Ge.__webglTexture),ft(I,fe),He(k.__webglFramebuffer,C,fe,e.COLOR_ATTACHMENT0+q,I,0),x(fe))M(I)}n.unbindTexture()}else{let q=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)q=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(q,re.__webglTexture),ft(q,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)He(k.__webglFramebuffer[J],C,S,e.COLOR_ATTACHMENT0,q,J);else He(k.__webglFramebuffer,C,S,e.COLOR_ATTACHMENT0,q,0);if(x(S))M(q);else if(S.mipmaps.length>0)e.texParameteri(q,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}if(C.depthBuffer)rt(C)}function an(C){let S=C.textures;for(let k=0,re=S.length;k<re;k++){let te=S[k];if(x(te)&&te.mipmapsAutoUpdate===!0){let he=T(C),ge=i.get(te).__webglTexture;n.bindTexture(he,ge),M(he),n.unbindTexture()}}}let tt=[];function en(C){if(C.samples>0){if(Tt(C)===!1){let{textures:S,width:k,height:re}=C,te=e.COLOR_BUFFER_BIT,he=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=i.get(C),q=S.length>1;if(q)for(let fe=0;fe<S.length;fe++)n.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<S.length;fe++){if(C.resolveDepthBuffer){if(C.depthBuffer)te|=e.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)te|=e.STENCIL_BUFFER_BIT}if(q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let Ge=i.get(S[fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ge,0)}if(e.blitFramebuffer(0,0,k,re,0,0,k,re,te,e.NEAREST),l===!0){if(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)tt.push(he);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),q)for(let fe=0;fe<S.length;fe++){n.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let Ge=i.get(S[fe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,Ge,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function me(C){return Math.min(s.maxSamples,C.samples)}function Tt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Xe(C){let S=a.render.frame;if(h.get(C)!==S)h.set(C,S),C.update()}function Je(C,S){let{colorSpace:k,format:re,type:te}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return S;if(k!==Oh&&k!==ks)if(ut.getTransfer(k)===Pt){if(re!==Hi||te!==fi)Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else qe("WebGLTextures: Unsupported texture color space:",k);return S}function on(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)c.width=C.displayWidth,c.height=C.displayHeight;else c.width=C.width,c.height=C.height;return c}this.allocateTextureUnit=Q,this.resetTextureUnits=K,this.getTextureUnits=Ee,this.setTextureUnits=we,this.setTexture2D=Le,this.setTexture2DArray=ke,this.setTexture3D=Be,this.setTextureCube=Te,this.rebindTextures=yt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=an,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=He,this.useMultisampledRTT=Tt,this.dispose=X}function Dy(e,t){function n(i,s=ks){let r,a=ut.getTransfer(s);if(i===fi)return e.UNSIGNED_BYTE;if(i===th)return e.UNSIGNED_SHORT_4_4_4_4;if(i===nh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===jf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Qf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jf)return e.BYTE;if(i===Kf)return e.SHORT;if(i===_a)return e.UNSIGNED_SHORT;if(i===eh)return e.INT;if(i===is)return e.UNSIGNED_INT;if(i===Mi)return e.FLOAT;if(i===bi)return e.HALF_FLOAT;if(i===e0)return e.ALPHA;if(i===t0)return e.RGB;if(i===Hi)return e.RGBA;if(i===Bs)return e.DEPTH_COMPONENT;if(i===Gi)return e.DEPTH_STENCIL;if(i===n0)return e.RED;if(i===ih)return e.RED_INTEGER;if(i===zs)return e.RG;if(i===sh)return e.RG_INTEGER;if(i===rh)return e.RGBA_INTEGER;if(i===zo||i===ko||i===Ho||i===Go)if(a===Pt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ah||i===oh||i===lh||i===ch)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ah)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hh||i===uh||i===dh||i===fh||i===ph||i===Vo||i===mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hh||i===uh)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fh)return r.COMPRESSED_R11_EAC;if(i===ph)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vo)return r.COMPRESSED_RG11_EAC;if(i===mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gh||i===_h||i===xh||i===vh||i===yh||i===Mh||i===bh||i===Sh||i===wh||i===Th||i===Ah||i===Eh||i===Ch||i===Rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_h)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Th)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ah)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ch)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ih||i===Lh||i===Ph)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ih)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dh||i===Nh||i===Wo||i===Uh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Os)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uy=`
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

}`;class lp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nl(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Zi({vertexShader:Ny,fragmentShader:Uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Si(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cp extends Vi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,m=null,_=typeof XRWebGLBinding<"u",y=new lp,p={},f=t.getContextAttributes(),v=null,x=null,M=[],T=[],A=new pe,g=null,b=null,E=new Bn;E.viewport=new Gt;let L=new Bn;L.viewport=new Gt;let R=[E,L],B=new _u,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ae=M[Q];if(ae===void 0)ae=new va,M[Q]=ae;return ae.getTargetRaySpace()},this.getControllerGrip=function(Q){let ae=M[Q];if(ae===void 0)ae=new va,M[Q]=ae;return ae.getGripSpace()},this.getHand=function(Q){let ae=M[Q];if(ae===void 0)ae=new va,M[Q]=ae;return ae.getHandSpace()};function X(Q){let ae=T.indexOf(Q.inputSource);if(ae===-1)return;let Le=M[ae];if(Le!==void 0)Le.update(Q.inputSource,Q.frame,l||r),Le.dispatchEvent({type:Q.type,data:Q.inputSource})}function j(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",z);for(let Q=0;Q<M.length;Q++){let ae=T[Q];if(ae===null)continue;T[Q]=null,M[Q].disconnect(ae)}O=null,F=null,y.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(v),d=null,u=null,h=null,i=null,x=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(A.width,A.height,!1),b!==null){let Q=b.camera;Q.fov=b.fov,Q.zoom=b.zoom,Q.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(s=Q,n.isPresenting===!0)Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(a=Q,n.isPresenting===!0)Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",j),i.addEventListener("inputsourceschange",z),f.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(A),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Le={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Le),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ei(d.framebufferWidth,d.framebufferHeight,{format:Hi,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le=null,ke=null,Be=null;if(f.depth)Be=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=f.stencil?Gi:Bs,ke=f.stencil?Os:is;let Te={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Te),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new ei(u.textureWidth,u.textureHeight,{format:Hi,type:fi,depthTexture:new rs(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),we.setContext(i),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function z(Q){for(let ae=0;ae<Q.removed.length;ae++){let Le=Q.removed[ae],ke=T.indexOf(Le);if(ke>=0)T[ke]=null,M[ke].disconnect(Le)}for(let ae=0;ae<Q.added.length;ae++){let Le=Q.added[ae],ke=T.indexOf(Le);if(ke===-1){for(let Te=0;Te<M.length;Te++)if(Te>=T.length){T.push(Le),ke=Te;break}else if(T[Te]===null){T[Te]=Le,ke=Te;break}if(ke===-1)break}let Be=M[ke];if(Be)Be.connect(Le)}}function ee(Q,ae){if(ae===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(ae.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let{near:ae,far:Le}=Q;if(y.texture!==null){if(y.depthNear>0)ae=y.depthNear;if(y.depthFar>0)Le=y.depthFar}if(B.near=L.near=E.near=ae,B.far=L.far=E.far=Le,O!==B.near||F!==B.far)i.updateRenderState({depthNear:B.near,depthFar:B.far}),O=B.near,F=B.far;B.layers.mask=Q.layers.mask|6,E.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let ke=Q.parent,Be=B.cameras;ee(B,ke);for(let Te=0;Te<Be.length;Te++)ee(Be[Te],ke);if(B.projectionMatrix.copy(E.projectionMatrix),B.projectionMatrixInverse.copy(E.projectionMatrixInverse),b===null&&Q.isPerspectiveCamera)b={camera:Q,fov:Q.fov,zoom:Q.zoom};Z(Q,B,ke)};function Z(Q,ae,Le){if(Le===null)Q.matrix.copy(ae.matrixWorld);else Q.matrix.copy(Le.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ae.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ae.projectionMatrix),Q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=Lo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return B},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(Q){if(o=Q,u!==null)u.fixedFoveation=Q;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=Q},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(B)},this.getCameraTexture=function(Q){return p[Q]};let K=null;function Ee(Q,ae){if(c=ae.getViewerPose(l||r),m=ae,c!==null){let Le=c.views;if(d!==null)e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x);let ke=!1;if(Le.length!==B.cameras.length)B.cameras.length=0,ke=!0;for(let it=0;it<Le.length;it++){let We=Le[it],ft=null;if(d!==null)ft=d.getViewport(We);else{let ce=h.getViewSubImage(u,We);if(ft=ce.viewport,it===0)e.setRenderTargetTextures(x,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(x)}let ie=R[it];if(ie===void 0)ie=new Bn,ie.layers.enable(it),ie.viewport=new Gt,R[it]=ie;if(ie.matrix.fromArray(We.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(We.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ft.x,ft.y,ft.width,ft.height),it===0)B.matrix.copy(ie.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);if(ke===!0)B.cameras.push(ie)}let Be=i.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let it=h.getDepthInformation(Le[0]);if(it&&it.isValid&&it.texture)y.init(it,i.renderState)}if(Be&&Be.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let it=0;it<Le.length;it++){let We=Le[it].camera;if(We){let ft=p[We];if(!ft)ft=new nl,p[We]=ft;let ie=h.getCameraImage(We);ft.sourceTexture=ie}}}}for(let Le=0;Le<M.length;Le++){let ke=T[Le],Be=M[Le];if(ke!==null&&Be!==void 0)Be.update(ke,ae,l||r)}if(K)K(Q,ae);if(ae.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ae});m=null}let we=new q0;we.setAnimationLoop(Ee),this.setAnimationLoop=function(Q){K=Q},this.dispose=function(){}}}var Fy=new Ct,hp=new Ke;hp.set(-1,0,0,0,1,0,0,0,1);function Oy(e,t){function n(p,f){if(p.matrixAutoUpdate===!0)p.updateMatrix();f.value.copy(p.matrix)}function i(p,f){if(f.color.getRGB(p.fogColor.value,nu(e)),f.isFog)p.fogNear.value=f.near,p.fogFar.value=f.far;else if(f.isFogExp2)p.fogDensity.value=f.density}function s(p,f,v,x,M){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(p,f);else if(f.isMeshLambertMaterial){if(r(p,f),f.envMap)p.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(p,f),u(p,f);else if(f.isMeshPhongMaterial){if(r(p,f),h(p,f),f.envMap)p.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(p,f),d(p,f),f.isMeshPhysicalMaterial)m(p,f,M)}else if(f.isMeshMatcapMaterial)r(p,f),_(p,f);else if(f.isMeshDepthMaterial)r(p,f);else if(f.isMeshDistanceMaterial)r(p,f),y(p,f);else if(f.isMeshNormalMaterial)r(p,f);else if(f.isLineBasicMaterial){if(a(p,f),f.isLineDashedMaterial)o(p,f)}else if(f.isPointsMaterial)l(p,f,v,x);else if(f.isSpriteMaterial)c(p,f);else if(f.isShadowMaterial)p.color.value.copy(f.color),p.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(p,f){if(p.opacity.value=f.opacity,f.color)p.diffuse.value.copy(f.color);if(f.emissive)p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.bumpMap){if(p.bumpMap.value=f.bumpMap,n(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===zn)p.bumpScale.value*=-1}if(f.normalMap){if(p.normalMap.value=f.normalMap,n(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===zn)p.normalScale.value.negate()}if(f.displacementMap)p.displacementMap.value=f.displacementMap,n(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias;if(f.emissiveMap)p.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,p.emissiveMapTransform);if(f.specularMap)p.specularMap.value=f.specularMap,n(f.specularMap,p.specularMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest;let v=t.get(f),{envMap:x,envMapRotation:M}=v;if(x){if(p.envMap.value=x,p.envMapRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(hp);p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio}if(f.lightMap)p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,p.lightMapTransform);if(f.aoMap)p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,p.aoMapTransform)}function a(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map)p.map.value=f.map,n(f.map,p.mapTransform)}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,v,x){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*v,p.scale.value=x*.5,f.map)p.map.value=f.map,n(f.map,p.uvTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function c(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){if(f.gradientMap)p.gradientMap.value=f.gradientMap}function d(p,f){if(p.metalness.value=f.metalness,f.metalnessMap)p.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=f.roughness,f.roughnessMap)p.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,p.roughnessMapTransform);if(f.envMap)p.envMapIntensity.value=f.envMapIntensity}function m(p,f,v){if(p.ior.value=f.ior,f.diffuseRoughness>0){if(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(f.sheen>0){if(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)p.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,p.sheenColorMapTransform);if(f.sheenRoughnessMap)p.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)p.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,p.clearcoatMapTransform);if(f.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(p.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zn)p.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)p.dispersion.value=f.dispersion;if(f.retroreflectivity>0)p.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)p.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,p.iridescenceMapTransform);if(f.iridescenceThicknessMap)p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(f.transmission>0){if(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap)p.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=f.thickness,f.thicknessMap)p.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)p.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap)p.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,p.specularColorMapTransform);if(f.specularIntensityMap)p.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,p.specularIntensityMapTransform)}function _(p,f){if(f.matcap)p.matcap.value=f.matcap}function y(p,f){let v=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function By(e,t,n,i){let s={},r={};function a(v,x){let M=x.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,x){let M=s[v.id];if(M===void 0)_(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p);let T=x.program;i.updateUBOMapping(v,T);let A=t.render.frame;if(r[v.id]!==A)c(v),r[v.id]=A}function l(v){let x=e.createBuffer(),{__size:M,usage:T}=v;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,M,T),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function c(v){let x=s[v.id],{uniforms:M,__cache:T}=v;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let A=0,g=M.length;A<g;A++){let b=M[A];if(Array.isArray(b))for(let E=0,L=b.length;E<L;E++)h(b[E],A,E,T);else h(b,A,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(v,x,M,T){if(d(v,x,M,T)===!0){let{__offset:A,value:g}=v;if(Array.isArray(g)){let b=0;for(let E=0;E<g.length;E++){let L=g[E],R=y(L,!0);u(L,v.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,v.__data)}}function u(v,x,M){if(typeof v==="number"||typeof v==="boolean")x[M]=v;else if(v.isMatrix3)x[M]=v.elements[0],x[M+1]=v.elements[1],x[M+2]=v.elements[2],x[M+3]=0,x[M+4]=v.elements[3],x[M+5]=v.elements[4],x[M+6]=v.elements[5],x[M+7]=0,x[M+8]=v.elements[6],x[M+9]=v.elements[7],x[M+10]=v.elements[8],x[M+11]=0;else if(ArrayBuffer.isView(v))x.set(v.subarray(0,x.length-M),M);else v.toArray(x,M)}function d(v,x,M,T){let A=v.value,g=x+"_"+M;if(Array.isArray(A)){if(T[g]===void 0)T[g]=[];let b=T[g],E=!1;for(let L=0;L<A.length;L++)if(m(A[L],b,L)===!0)E=!0;return E}return m(A,T,g)}function m(v,x,M){if(x[M]===void 0){if(typeof v==="number"||typeof v==="boolean")x[M]=v;else if(ArrayBuffer.isView(v))x[M]=v.slice();else x[M]=v.clone();return!0}else{let T=x[M];if(typeof v==="number"||typeof v==="boolean"){if(T!==v)return x[M]=v,!0}else if(ArrayBuffer.isView(v))return!0;else if(T.equals(v)===!1)return T.copy(v),!0}return!1}function _(v){let x=v.uniforms,M=0,T=16;for(let g=0,b=x.length;g<b;g++){let E=Array.isArray(x[g])?x[g]:[x[g]];for(let L=0,R=E.length;L<R;L++){let B=E[L],O=Array.isArray(B.value)?B.value:[B.value],F=Array.isArray(x[g])||Array.isArray(B.value),X=M;for(let z=0,ee=O.length;z<ee;z++){let Z=O[z],K=y(Z,F),Ee=M%T,we=Ee%K.boundary,Q=Ee+we;if(M+=we,Q!==0&&T-Q<K.storage)M+=T-Q;if(z===0)X=M;M+=K.storage}let j=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new j((M-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let A=M%T;if(A>0)M+=T-A;return v.__size=M,v.__cache={},this}function y(v,x){let M={boundary:0,storage:0};if(typeof v==="number"||typeof v==="boolean")M.boundary=4,M.storage=4;else if(v.isVector2)M.boundary=8,M.storage=8;else if(v.isVector3||v.isColor)M.boundary=16,M.storage=12;else if(v.isVector4)M.boundary=16,M.storage=16;else if(v.isMatrix3)M.boundary=16,M.storage=48;else if(v.isMatrix4)M.boundary=16,M.storage=64;else if(v.isTexture)Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(v))M.boundary=16,M.storage=v.byteLength;else Ze("WebGLRenderer: Unsupported uniform value type.",v);if(x===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function p(v){let x=v.target;x.removeEventListener("dispose",p),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let v in s)e.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var zy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function ky(){if(wi===null)wi=new Ko(zy,16,16,zs,bi),wi.name="DFG_LUT",wi.minFilter=Qn,wi.magFilter=Qn,wi.wrapS=Fo,wi.wrapT=Fo,wi.generateMipmaps=!1,wi.needsUpdate=!0;return wi}class Tu{constructor(e={}){let{canvas:t=c0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let _=d,y=new Set([rh,sh,ih]),p=new Set([fi,is,_a,Os,th,nh]),f=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,T=null,A=[],g=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,R=null,B=null,O=null,F=null;this._outputColorSpace=Hs;let X=0,j=0,z=null,ee=-1,Z=null,K=new Gt,Ee=new Gt,we=null,Q=new je(0),ae=0,{width:Le,height:ke}=t,Be=1,Te=null,gt=null,it=new Gt(0,0,Le,ke),We=new Gt(0,0,Le,ke),ft=!1,ie=new Ds,ce=new Qo,ue=!1,Ae=!1,Ce=new Ct,He=new U,Oe=new Gt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function yt(){return z===null?Be:1}let D=n;function an(w,P){return t.getContext(w,P)}let tt,en,me,Tt,Xe,Je,on,C,S,k,re,te,he,ge,q,J,fe,Ge,I,Y,se,le,ve;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${gf}`);if(t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),D===null){if(D=an("webgl2",w),D===null)if(an("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(w){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),qe("WebGLRenderer: "+w.message),w}function be(){if(tt=new Kx(D),tt.init(),se=new Dy(D,tt),en=new kx(D,tt,e,se),me=new Ly(D,tt),en.reversedDepthBuffer&&u)me.buffers.depth.setReversed(!0);B=D.createFramebuffer(),O=D.createFramebuffer(),F=D.createFramebuffer(),Tt=new ev(D),Xe=new _y,Je=new Py(D,tt,me,Xe,en,se,Tt),on=new Jx(E),C=new Qg(D),le=new Bx(D,C),S=new jx(D,C,Tt,le),k=new nv(D,S,C,le,Tt),Ge=new tv(D,en,Je),q=new Hx(Xe),re=new gy(E,on,tt,en,le,q),te=new Oy(E,Xe),he=new vy,ge=new Ty(tt),fe=new Ox(E,on,me,k,m,o),J=new Iy(E,k,en),ve=new By(D,Tt,en,me),I=new zx(D,tt,Tt),Y=new Qx(D,tt,Tt),Tt.programs=re.programs,E.capabilities=en,E.extensions=tt,E.properties=Xe,E.renderLists=he,E.shadowMap=J,E.state=me,E.info=Tt}if(_!==fi)b=new sv(_,t.width,t.height,a,i,s);let Re=new cp(E,D);this.xr=Re,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=tt.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=tt.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(w){if(w===void 0||w===Be)return;Be=w,this.setSize(Le,ke,!1)},this.getSize=function(w){return w.set(Le,ke)},this.setSize=function(w,P,V=!0){if(Re.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Le=w,ke=P,t.width=Math.floor(w*Be),t.height=Math.floor(P*Be),V===!0)t.style.width=w+"px",t.style.height=P+"px";if(b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,w,P)},this.getDrawingBufferSize=function(w){return w.set(Le*Be,ke*Be).floor()},this.setDrawingBufferSize=function(w,P,V){if(Le=w,ke=P,Be=V,t.width=Math.floor(w*V),t.height=Math.floor(P*V),b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,w,P)},this.setEffects=function(w){if(_===fi){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let P=0;P<w.length;P++)if(w[P].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(K)},this.getViewport=function(w){return w.copy(it)},this.setViewport=function(w,P,V,H){if(w.isVector4)it.set(w.x,w.y,w.z,w.w);else it.set(w,P,V,H);me.viewport(K.copy(it).multiplyScalar(yt()).round())},this.getScissor=function(w){return w.copy(We)},this.setScissor=function(w,P,V,H){if(w.isVector4)We.set(w.x,w.y,w.z,w.w);else We.set(w,P,V,H);me.scissor(Ee.copy(We).multiplyScalar(yt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(w){me.setScissorTest(ft=w)},this.setOpaqueSort=function(w){Te=w},this.setTransparentSort=function(w){gt=w},this.getClearColor=function(w){return w.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(w=!0,P=!0,V=!0){let H=0;if(w){let G=!1;if(z!==null){let _e=z.texture.format;G=y.has(_e)}if(G){let _e=z.texture.type,De=p.has(_e),xe=fe.getClearColor(),Se=fe.getClearAlpha(),{r:Ve,g:$e,b:ht}=xe;if(De)f[0]=Ve,f[1]=$e,f[2]=ht,f[3]=Se,D.clearBufferuiv(D.COLOR,0,f);else v[0]=Ve,v[1]=$e,v[2]=ht,v[3]=Se,D.clearBufferiv(D.COLOR,0,v)}else H|=D.COLOR_BUFFER_BIT}if(P)H|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(V)H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(H!==0)D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),R=w},this.dispose=function(){if(t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),b!==null)b.dispose();fe.dispose(),he.dispose(),ge.dispose(),Je.dispose(),Xe.dispose(),on.dispose(),k.dispose(),S.dispose(),le.dispose(),ve.dispose(),re.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Sd),Re.removeEventListener("sessionend",wd),ws.stop()};function de(w){w.preventDefault(),Wh("WebGLRenderer: Context Lost."),L=!0}function nt(){Wh("WebGLRenderer: Context Restored."),L=!1;let w=Tt.autoReset,P=J.enabled,V=J.autoUpdate,H=J.needsUpdate,G=J.type;be(),Tt.autoReset=w,J.enabled=P,J.autoUpdate=V,J.needsUpdate=H,J.type=G}function Fe(w){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ye(w){let P=w.target;P.removeEventListener("dispose",ye),at(P)}function at(w){tn(w),Xe.remove(w)}function tn(w){let P=Xe.get(w).programs;if(P!==void 0){if(P.forEach(function(V){re.releaseProgram(V)}),w.isShaderMaterial||w.isNodeMaterial)re.releaseShaderCache(w)}}this.renderBufferDirect=function(w,P,V,H,G,_e){if(P===null)P=ot;let De=G.isMesh&&G.matrixWorld.determinantAffine()<0,xe=Fm(w,P,V,H,G);me.setMaterial(H,De);let Se=V.index,Ve=1;if(H.wireframe===!0){if(Se=S.getWireframeAttribute(V),Se===void 0)return;Ve=2}let $e=V.drawRange,ht=V.attributes.position,Ue=$e.start*Ve,lt=($e.start+$e.count)*Ve;if(_e!==null)Ue=Math.max(Ue,_e.start*Ve),lt=Math.min(lt,(_e.start+_e.count)*Ve);if(Se!==null)Ue=Math.max(Ue,0),lt=Math.min(lt,Se.count);else if(ht!==void 0&&ht!==null)Ue=Math.max(Ue,0),lt=Math.min(lt,ht.count);let Yt=lt-Ue;if(Yt<0||Yt===1/0)return;le.setup(G,H,xe,V,Se);let Bt,Lt=I;if(Se!==null)Bt=C.get(Se),Lt=Y,Lt.setIndex(Bt);if(G.isMesh)if(H.wireframe===!0)me.setLineWidth(H.wireframeLinewidth*yt()),Lt.setMode(D.LINES);else Lt.setMode(D.TRIANGLES);else if(G.isLine){let bn=H.linewidth;if(bn===void 0)bn=1;if(me.setLineWidth(bn*yt()),G.isLineSegments)Lt.setMode(D.LINES);else if(G.isLineLoop)Lt.setMode(D.LINE_LOOP);else Lt.setMode(D.LINE_STRIP)}else if(G.isPoints)Lt.setMode(D.POINTS);else if(G.isSprite)Lt.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(!tt.get("WEBGL_multi_draw")){let{_multiDrawStarts:bn,_multiDrawCounts:Ne,_multiDrawCount:Dn}=G,Mt=Se?C.get(Se).bytesPerElement:1,Ts=Xe.get(H).currentProgram.getUniforms();for(let Sn=0;Sn<Dn;Sn++)Ts.setValue(D,"_gl_DrawID",Sn),Lt.render(bn[Sn]/Mt,Ne[Sn])}else Lt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)Lt.renderInstances(Ue,Yt,G.count);else if(V.isInstancedBufferGeometry){let bn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ne=Math.min(V.instanceCount,bn);Lt.renderInstances(Ue,Yt,Ne)}else Lt.render(Ue,Yt)};function Kn(w,P,V,H){if(R!==null&&w.isNodeMaterial)R.setObject(H,w);if(ue===!0)q.setState(w,V,!1);if(w.transparent===!0&&w.side===xn&&w.forceSinglePass===!1)w.side=zn,w.needsUpdate=!0,jr(w,P,H),w.side=Rr,w.needsUpdate=!0,jr(w,P,H),w.side=xn;else jr(w,P,H)}this.compile=function(w,P,V=null){if(V===null)V=w;if(R!==null)R.renderStart(w,P,V);if(T=ge.get(V),T.init(P),g.push(T),V.traverseVisible(function(G){if(G.isLight&&G.layers.test(P.layers)){if(T.pushLight(G),G.castShadow)T.pushShadow(G)}}),w!==V)w.traverseVisible(function(G){if(G.isLight&&G.layers.test(P.layers)){if(T.pushLight(G),G.castShadow)T.pushShadow(G)}});if(T.setupLights(),R!==null)R.updateLights(T.state.lightsArray);if(Ae=this.localClippingEnabled,ue=q.init(this.clippingPlanes,Ae),ue===!0)q.setGlobalState(this.clippingPlanes,P);if(R!==null)J.render(T.state.shadowsArray,V,P);let H=new Set;if(w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _e=G.material;if(_e)if(Array.isArray(_e))for(let De=0;De<_e.length;De++){let xe=_e[De];Kn(xe,V,P,G),H.add(xe)}else Kn(_e,V,P,G),H.add(_e)}),T=g.pop(),R!==null)R.renderEnd();return H},this.compileAsync=function(w,P,V=null){let H=this.compile(w,P,V);return new Promise((G)=>{function _e(){if(H.forEach(function(De){let Se=Xe.get(De).currentProgram;if(Se===void 0||Se.isReady())H.delete(De)}),H.size===0){G(w);return}setTimeout(_e,10)}if(tt.get("KHR_parallel_shader_compile")!==null)_e();else setTimeout(_e,10)})};let ic=null;function Nm(w){if(ic)ic(w)}function Sd(){ws.stop()}function wd(){ws.start()}let ws=new q0;if(ws.setAnimationLoop(Nm),typeof self<"u")ws.setContext(self);this.setAnimationLoop=function(w){ic=w,Re.setAnimationLoop(w),w===null?ws.stop():ws.start()},Re.addEventListener("sessionstart",Sd),Re.addEventListener("sessionend",wd),this.render=function(w,P){if(P!==void 0&&P.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(R!==null)R.renderStart(w,P);let V=Re.enabled===!0&&Re.isPresenting===!0,H=b!==null&&(z===null||V)&&b.begin(E,z);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(P.parent===null&&P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(Re.enabled===!0&&Re.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(Re.cameraAutoUpdate===!0)Re.updateCamera(P);P=Re.getCamera()}if(w.isScene===!0)w.onBeforeRender(E,w,P,z);if(T=ge.get(w,g.length),T.init(P),T.state.textureUnits=Je.getTextureUnits(),g.push(T),Ce.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera)ce.setFromArrayCamera(P);else ie.setFromProjectionMatrix(Ce,Vh,P.reversedDepth);if(Ae=this.localClippingEnabled,ue=q.init(this.clippingPlanes,Ae),M=he.get(w,A.length),M.init(),A.push(M),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let De=E.xr.getDepthSensingMesh();if(De!==null)sc(De,P,-1/0,E.sortObjects)}if(sc(w,P,0,E.sortObjects),M.finish(),R!==null)R.updateLights(T.state.lightsArray);if(E.sortObjects===!0)M.sort(Te,gt);if(rt=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,rt)fe.addToRenderList(M,w);if(this.info.autoReset===!0)this.info.reset();if(ue===!0)q.beginShadows();let G=T.state.shadowsArray;if(J.render(G,w,P),ue===!0)q.endShadows();if((H&&b.hasRenderPass())===!1){let De=M.opaque,xe=M.transmissive;if(T.setupLights(),P.isArrayCamera){let Se=P.cameras;if(xe.length>0)for(let Ve=0,$e=Se.length;Ve<$e;Ve++){let ht=Se[Ve];Ad(De,xe,w,ht)}if(rt)fe.render(w);for(let Ve=0,$e=Se.length;Ve<$e;Ve++){let ht=Se[Ve];Td(M,w,ht,ht.viewport)}}else{if(xe.length>0)Ad(De,xe,w,P);if(rt)fe.render(w);Td(M,w,P)}}if(z!==null&&j===0)Je.updateMultisampleRenderTarget(z),Je.updateRenderTargetMipmap(z);if(H)b.end(E);if(w.isScene===!0)w.onAfterRender(E,w,P);if(le.resetDefaultState(),ee=-1,Z=null,g.pop(),g.length>0){if(T=g[g.length-1],Je.setTextureUnits(T.state.textureUnits),ue===!0)q.setGlobalState(E.clippingPlanes,T.state.camera)}else T=null;if(A.pop(),A.length>0)M=A[A.length-1];else M=null;if(R!==null)R.renderEnd()};function sc(w,P,V,H){if(w.visible===!1)return;if(w.layers.test(P.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(P)}else if(w.isLight){if(T.pushLight(w),w.castShadow)T.pushShadow(w)}else if(w.isSprite){let De=P.isArrayCamera?ce:ie;if(!w.frustumCulled||w.intersectsFrustum(De)){if(H)Oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);let xe=k.update(w),Se=w.material;if(Se.visible)M.push(w,xe,Se,V,Oe.z,null,P)}}else if(w.isMesh||w.isLine||w.isPoints){let De=P.isArrayCamera?ce:ie;if(!w.frustumCulled||w.intersectsFrustum(De)){let xe=k.update(w),Se=w.material;if(H){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();Oe.copy(w.boundingSphere.center)}else{if(xe.boundingSphere===null)xe.computeBoundingSphere();Oe.copy(xe.boundingSphere.center)}Oe.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)}if(Array.isArray(Se)){let Ve=xe.groups;for(let $e=0,ht=Ve.length;$e<ht;$e++){let Ue=Ve[$e],lt=Se[Ue.materialIndex];if(lt&&lt.visible)M.push(w,xe,lt,V,Oe.z,Ue,P)}}else if(Se.visible)M.push(w,xe,Se,V,Oe.z,null,P)}}}let _e=w.children;for(let De=0,xe=_e.length;De<xe;De++)sc(_e[De],P,V,H)}function Td(w,P,V,H){let{opaque:G,transmissive:_e,transparent:De}=w;if(T.setupLightsView(V),ue===!0)q.setGlobalState(E.clippingPlanes,V);if(H)me.viewport(K.copy(H));if(G.length>0)Ja(G,P,V);if(_e.length>0)Ja(_e,P,V);if(De.length>0)Ja(De,P,V);me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ad(w,P,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Ue=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new ei(1,1,{generateMipmaps:!0,type:Ue?bi:fi,minFilter:Lr,samples:Math.max(4,en.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let _e=T.state.transmissionRenderTarget[H.id],De=H.viewport||K;_e.setSize(De.z*E.transmissionResolutionScale,De.w*E.transmissionResolutionScale);let xe=E.getRenderTarget(),Se=E.getActiveCubeFace(),Ve=E.getActiveMipmapLevel();if(E.setRenderTarget(_e),E.getClearColor(Q),ae=E.getClearAlpha(),ae<1)E.setClearColor(16777215,.5);if(E.clear(),rt)fe.render(V);let $e=E.toneMapping;E.toneMapping=yi;let ht=H.viewport;if(H.viewport!==void 0)H.viewport=void 0;if(T.setupLightsView(H),ue===!0)q.setGlobalState(E.clippingPlanes,H);if(Ja(w,V,H),Je.updateMultisampleRenderTarget(_e),Je.updateRenderTargetMipmap(_e),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let lt=0,Yt=P.length;lt<Yt;lt++){let Bt=P[lt],{object:Lt,geometry:bn,material:Ne,group:Dn}=Bt;if(Ne.side===xn&&Lt.layers.test(H.layers)){let Mt=Ne.side;Ne.side=zn,Ne.needsUpdate=!0,Ed(Lt,V,H,bn,Ne,Dn),Ne.side=Mt,Ne.needsUpdate=!0,Ue=!0}}if(Ue===!0)Je.updateMultisampleRenderTarget(_e),Je.updateRenderTargetMipmap(_e)}if(E.setRenderTarget(xe,Se,Ve),E.setClearColor(Q,ae),ht!==void 0)H.viewport=ht;E.toneMapping=$e}function Ja(w,P,V){let H=P.isScene===!0?P.overrideMaterial:null;for(let G=0,_e=w.length;G<_e;G++){let De=w[G],{object:xe,geometry:Se,group:Ve}=De,$e=De.material;if($e.allowOverride===!0&&H!==null)$e=H;if(xe.layers.test(V.layers))Ed(xe,P,V,Se,$e,Ve)}}function Ed(w,P,V,H,G,_e){if(R!==null&&G.isNodeMaterial)R.setObject(w,G);if(w.onBeforeRender(E,P,V,H,G,_e),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(E,P,V,H,w,_e),G.transparent===!0&&G.side===xn&&G.forceSinglePass===!1)G.side=zn,G.needsUpdate=!0,E.renderBufferDirect(V,P,H,G,w,_e),G.side=Rr,G.needsUpdate=!0,E.renderBufferDirect(V,P,H,G,w,_e),G.side=xn;else E.renderBufferDirect(V,P,H,G,w,_e);w.onAfterRender(E,P,V,H,G,_e)}function Cd(w){let P=0;for(let V of w)if(V.texture!==null)P++;return P}function jr(w,P,V){if(P.isScene!==!0)P=ot;let H=Xe.get(w),G=T.state.lights,_e=T.state.shadowsArray,De=G.state.version,xe=re.getParameters(w,G.state,_e,P,V,T.state.lightProbeGridArray),Se=re.getProgramCacheKey(xe),Ve=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?P.environment:null,H.fog=P.fog;let $e=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(H.envMap=on.get(w.envMap||H.environment,$e),H.envMapRotation=H.environment!==null&&w.envMap===null?P.environmentRotation:w.envMapRotation,Ve===void 0)w.addEventListener("dispose",ye),Ve=new Map,H.programs=Ve,H.programVariants=new Map;let ht=Ve.get(Se);if(ht!==void 0){if(H.currentProgram===ht&&H.lightsStateVersion===De)return Id(w,xe),ht}else{if(xe.uniforms=re.getUniforms(w),R!==null&&w.isNodeMaterial)R.build(w,V,xe);w.onBeforeCompile(xe,E),ht=re.acquireProgram(xe,Se),Ve.set(Se,ht),H.uniforms=xe.uniforms}let Ue=H.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Ue.clippingPlanes=q.uniform;if(Id(w,xe),H.needsLights=Bm(w),H.lightsStateVersion=De,H.needsLights)Ue.ambientLightColor.value=G.state.ambient,Ue.sunLights.value=G.state.sun,Ue.sunLightShadows.value=G.state.sunShadow,Ue.directionalLights.value=G.state.directional,Ue.directionalLightShadows.value=G.state.directionalShadow,Ue.spotLights.value=G.state.spot,Ue.spotLightShadows.value=G.state.spotShadow,Ue.rectAreaLights.value=G.state.rectArea,Ue.ltc_1.value=G.state.rectAreaLTC1,Ue.ltc_2.value=G.state.rectAreaLTC2,Ue.pointLights.value=G.state.point,Ue.pointLightShadows.value=G.state.pointShadow,Ue.hemisphereLights.value=G.state.hemi,Ue.sunShadowMatrix.value=G.state.sunShadowMatrix,Ue.sunShadowCascade.value=G.state.sunShadowCascade,Ue.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ue.spotLightMatrix.value=G.state.spotLightMatrix,Ue.spotLightMap.value=G.state.spotLightMap,Ue.pointShadowMatrix.value=G.state.pointShadowMatrix;return H.numLightProbeGrids=Cd(T.state.lightProbeGridArray),H.currentProgram=ht,H.uniformsList=null,ht}function Um(w,P,V,H,G){let _e=Xe.get(w),De=_e.currentProgram.id+","+H+","+G,xe=_e.programVariants.get(De);if(xe===void 0)xe=jr(w,P,V),_e.programVariants.set(De,xe);else _e.currentProgram=xe,_e.uniformsList=null,_e.outputColorSpace=H,_e.toneMapping=G;return xe}function Rd(w){if(w.uniformsList===null){let P=w.currentProgram.getUniforms();w.uniformsList=Ea.seqWithValue(P.seq,w.uniforms)}return w.uniformsList}function Id(w,P){let V=Xe.get(w);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Fm(w,P,V,H,G){if(P.isScene!==!0)P=ot;Je.resetTextureUnits();let _e=P.fog,De=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?P.environment:null,xe=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ut.workingColorSpace,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ve=on.get(H.envMap||De,Se),$e=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ht=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ue=!!V.morphAttributes.position,lt=!!V.morphAttributes.normal,Yt=!!V.morphAttributes.color,Bt=yi;if(H.toneMapped){if(z===null||z.isXRRenderTarget===!0)Bt=E.toneMapping}let Lt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,bn=Lt!==void 0?Lt.length:0,Ne=Xe.get(H),Dn=T.state.lights;if(ue===!0){if(Ae===!0||w!==Z){let Ht=w===Z&&H.id===ee;q.setState(H,w,Ht)}}let Mt=!1,Ts=!1;if(H.version===Ne.__version){if(Ne.needsLights&&Ne.lightsStateVersion!==Dn.state.version)Mt=!0;else if(G.isBatchedMesh&&Ne.batching===!1)Mt=!0;else if(!G.isBatchedMesh&&Ne.batching===!0)Mt=!0;else if(G.isBatchedMesh&&Ne.batchingColor===!0&&G._colorsTexture===null)Mt=!0;else if(G.isBatchedMesh&&Ne.batchingColor===!1&&G._colorsTexture!==null)Mt=!0;else if(G.isInstancedMesh&&Ne.instancing===!1)Mt=!0;else if(!G.isInstancedMesh&&Ne.instancing===!0)Mt=!0;else if(G.isSkinnedMesh&&Ne.skinning===!1)Mt=!0;else if(!G.isSkinnedMesh&&Ne.skinning===!0)Mt=!0;else if(G.isInstancedMesh&&Ne.instancingColor===!0&&G.instanceColor===null)Mt=!0;else if(G.isInstancedMesh&&Ne.instancingColor===!1&&G.instanceColor!==null)Mt=!0;else if(G.isInstancedMesh&&Ne.instancingMorph===!0&&G.morphTexture===null)Mt=!0;else if(G.isInstancedMesh&&Ne.instancingMorph===!1&&G.morphTexture!==null)Mt=!0;else if(Ne.envMap!==Ve)Mt=!0;else if(H.fog===!0&&Ne.fog!==_e)Mt=!0;else if(Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==q.numPlanes||Ne.numIntersection!==q.numIntersection))Mt=!0;else if(Ne.vertexAlphas!==$e)Mt=!0;else if(Ne.vertexTangents!==ht)Mt=!0;else if(Ne.morphTargets!==Ue)Mt=!0;else if(Ne.morphNormals!==lt)Mt=!0;else if(Ne.morphColors!==Yt)Mt=!0;else if(Ne.morphTargetsCount!==bn)Mt=!0;else if(Ne.numLightProbeGrids!==Cd(T.state.lightProbeGridArray))Mt=!0;else if(Ne.outputColorSpace!==xe||Ne.toneMapping!==Bt)Ts=!0}else Mt=!0,Ne.__version=H.version;let Sn=Ne.currentProgram;if(Mt===!0||Ts===!0){if(Sn=Ts===!0?Um(H,P,G,xe,Bt):jr(H,P,G),R&&H.isNodeMaterial)R.onUpdateProgram(H,Sn,Ne)}let Ka=!1,Ji=!1,As=!1,_t=Sn.getUniforms(),dn=Ne.uniforms;if(me.useProgram(Sn.program))Ka=!0,Ji=!0,As=!0;if(H.id!==ee)ee=H.id,Ji=!0;if(Ka||Z!==w){if(me.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();_t.setValue(D,"projectionMatrix",w.projectionMatrix),_t.setValue(D,"viewMatrix",w.matrixWorldInverse);let ln=_t.map.cameraPosition;if(ln!==void 0)ln.setValue(D,He.setFromMatrixPosition(w.matrixWorld));if(en.logarithmicDepthBuffer)_t.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)_t.setValue(D,"isOrthographic",w.isOrthographicCamera===!0);if(Z!==w)Z=w,Ji=!0,As=!0}if(Ne.needsLights){if(Dn.state.sunShadowMap.length>0)_t.setValue(D,"sunShadowMap",Dn.state.sunShadowMap,Je);if(Dn.state.directionalShadowMap.length>0)_t.setValue(D,"directionalShadowMap",Dn.state.directionalShadowMap,Je);if(Dn.state.spotShadowMap.length>0)_t.setValue(D,"spotShadowMap",Dn.state.spotShadowMap,Je);if(Dn.state.pointShadowMap.length>0)_t.setValue(D,"pointShadowMap",Dn.state.pointShadowMap,Je)}if(G.isSkinnedMesh){_t.setOptional(D,G,"bindMatrix"),_t.setOptional(D,G,"bindMatrixInverse");let Ht=G.skeleton;if(Ht){if(Ht.boneTexture===null)Ht.computeBoneTexture();_t.setValue(D,"boneTexture",Ht.boneTexture,Je)}}if(G.isBatchedMesh){if(_t.setOptional(D,G,"batchingTexture"),_t.setValue(D,"batchingTexture",G._matricesTexture,Je),_t.setOptional(D,G,"batchingIdTexture"),_t.setValue(D,"batchingIdTexture",G._indirectTexture,Je),_t.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null)_t.setValue(D,"batchingColorTexture",G._colorsTexture,Je)}let ai=V.morphAttributes;if(ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)Ge.update(G,V,Sn);if(Ji||Ne.receiveShadow!==G.receiveShadow)Ne.receiveShadow=G.receiveShadow,_t.setValue(D,"receiveShadow",G.receiveShadow);if((H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&P.environment!==null)dn.envMapIntensity.value=P.environmentIntensity;if(dn.dfgLUT!==void 0)dn.dfgLUT.value=ky();if(Ji){if(_t.setValue(D,"toneMappingExposure",E.toneMappingExposure),Ne.needsLights)Om(dn,As);if(_e&&H.fog===!0)te.refreshFogUniforms(dn,_e);if(te.refreshMaterialUniforms(dn,H,Be,ke,T.state.transmissionRenderTarget[w.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Ht=x,ln=0;for(let mi of T.state.lightProbeGridArray){if(mi.texture===null)continue;Ht.textures[ln]=mi.texture,Ht.min[ln]=mi.boundingBox.min,Ht.max[ln]=mi.boundingBox.max,Ht.resolution[ln]=mi.resolution,Ht.intensity[ln]=mi.intensity,ln++}for(let mi in Ht)Ht[mi].length=ln;dn.probesSH.value=Ht.textures,dn.probesMin.value=Ht.min,dn.probesMax.value=Ht.max,dn.probesResolution.value=Ht.resolution,dn.probesIntensity.value=Ht.intensity}Ea.upload(D,Rd(Ne),dn,Je)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0)Ea.upload(D,Rd(Ne),dn,Je),H.uniformsNeedUpdate=!1;if(H.isSpriteMaterial)_t.setValue(D,"center",G.center);if(_t.setValue(D,"modelViewMatrix",G.modelViewMatrix),_t.setValue(D,"normalMatrix",G.normalMatrix),_t.setValue(D,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let Ht=H.uniformsGroups;for(let ln=0,mi=Ht.length;ln<mi;ln++){let Pd=Ht[ln];ve.update(Pd,Sn),ve.bind(Pd,Sn)}}return Sn}function Om(w,P){w.ambientLightColor.needsUpdate=P,w.sunLights.needsUpdate=P,w.sunLightShadows.needsUpdate=P,w.directionalLights.needsUpdate=P,w.directionalLightShadows.needsUpdate=P,w.pointLights.needsUpdate=P,w.pointLightShadows.needsUpdate=P,w.spotLights.needsUpdate=P,w.spotLightShadows.needsUpdate=P,w.rectAreaLights.needsUpdate=P,w.hemisphereLights.needsUpdate=P}function Bm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(w,P,V){let H=Xe.get(w);if(H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1)H.__useRenderToTexture=!1;Xe.get(w.texture).__webglTexture=P,Xe.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,P){let V=Xe.get(w);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(w,P=0,V=0){z=w,X=P,j=V;let H=null,G=!1,_e=!1;if(w){let xe=Xe.get(w);if(xe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(D.FRAMEBUFFER,xe.__webglFramebuffer),K.copy(w.viewport),Ee.copy(w.scissor),we=w.scissorTest,me.viewport(K),me.scissor(Ee),me.setScissorTest(we),ee=-1;return}else if(xe.__webglFramebuffer===void 0)Je.setupRenderTarget(w);else if(xe.__hasExternalTextures)Je.rebindTextures(w,Xe.get(w.texture).__webglTexture,Xe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let $e=w.depthTexture;if(xe.__boundDepthTexture!==$e){if($e!==null&&Xe.has($e)&&(w.width!==$e.image.width||w.height!==$e.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(w)}}let Se=w.texture;if(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)_e=!0;let Ve=Xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(Ve[P]))H=Ve[P][V];else H=Ve[P];G=!0}else if(w.samples>0&&Je.useMultisampledRTT(w)===!1)H=Xe.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(Ve))H=Ve[V];else H=Ve;K.copy(w.viewport),Ee.copy(w.scissor),we=w.scissorTest}else K.copy(it).multiplyScalar(Be).round(),Ee.copy(We).multiplyScalar(Be).round(),we=ft;if(V!==0)H=B;if(me.bindFramebuffer(D.FRAMEBUFFER,H))me.drawBuffers(w,H);if(me.viewport(K),me.scissor(Ee),me.setScissorTest(we),G){let xe=Xe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,xe.__webglTexture,V)}else if(_e){let xe=P;for(let Se=0;Se<w.textures.length;Se++){let Ve=Xe.get(w.textures[Se]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Se,Ve.__webglTexture,V,xe)}}else if(w!==null&&V!==0){let xe=Xe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xe.__webglTexture,V)}ee=-1};function Ld(w){let P=Xe.get(w);if(P.__readFormat!==w.format||P.__readType!==w.type)P.__readFormat=w.format,P.__readType=w.type,P.__formatReadable=en.textureFormatReadable(w.format),P.__typeReadable=en.textureTypeReadable(w.type);return P}if(this.readRenderTargetPixels=function(w,P,V,H,G,_e,De,xe=0){if(!(w&&w.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0)Se=Se[De];if(Array.isArray(Se))Se=Se[0];if(Se){let Ve=me.getBoundFramebuffer(D.READ_FRAMEBUFFER);me.bindFramebuffer(D.READ_FRAMEBUFFER,Se);try{let $e=w.textures[xe],{format:ht,type:Ue}=$e;if(w.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+xe);let lt=Ld($e);if(lt.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(P>=0&&P<=w.width-H&&(V>=0&&V<=w.height-G))D.readPixels(P,V,H,G,se.convert(ht),se.convert(Ue),_e)}finally{me.bindFramebuffer(D.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,P,V,H,G,_e,De,xe=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0)Se=Se[De];if(Array.isArray(Se))Se=Se[0];if(Se)if(P>=0&&P<=w.width-H&&(V>=0&&V<=w.height-G)){let Ve=me.getBoundFramebuffer(D.READ_FRAMEBUFFER);me.bindFramebuffer(D.READ_FRAMEBUFFER,Se);let $e=w.textures[xe],{format:ht,type:Ue}=$e;if(w.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+xe);let lt=Ld($e);if(lt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Yt),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),D.readPixels(P,V,H,G,se.convert(ht),se.convert(Ue),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(D.READ_FRAMEBUFFER,Ve);let Bt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await u0(D,Bt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Yt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Yt),D.deleteSync(Bt),_e}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,P=null,V=0){let H=Math.pow(2,-V),G=Math.floor(w.image.width*H),_e=Math.floor(w.image.height*H),De=P!==null?P.x:0,xe=P!==null?P.y:0;Je.setTexture2D(w,0),me.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,De,xe,G,_e),me.unbindTexture()},this.copyTextureToTexture=function(w,P,V=null,H=null,G=0,_e=0){let De,xe,Se,Ve,$e,ht,Ue,lt,Yt,Bt=w.isCompressedTexture?w.mipmaps[_e]:w.image;if(V!==null)De=V.max.x-V.min.x,xe=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,Ve=V.min.x,$e=V.min.y,ht=V.isBox3?V.min.z:0;else{let _t=Math.pow(2,-G);if(De=Math.floor(w.width*_t),xe=Math.floor(w.height*_t),w.isDataArrayTexture)Se=Bt.depth;else if(w.isData3DTexture)Se=Math.floor(Bt.depth*_t);else Se=1;Ve=0,$e=0,ht=0}if(H!==null)Ue=H.x,lt=H.y,Yt=H.z;else Ue=0,lt=0,Yt=0;let Lt=se.convert(P.format),bn=se.convert(P.type),Ne;if(P.isData3DTexture)Je.setTexture3D(P,0),Ne=D.TEXTURE_3D;else if(P.isDataArrayTexture||P.isCompressedArrayTexture)Je.setTexture2DArray(P,0),Ne=D.TEXTURE_2D_ARRAY;else Je.setTexture2D(P,0),Ne=D.TEXTURE_2D;me.activeTexture(D.TEXTURE0),me.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),me.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),me.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let Dn=me.getParameter(D.UNPACK_ROW_LENGTH),Mt=me.getParameter(D.UNPACK_IMAGE_HEIGHT),Ts=me.getParameter(D.UNPACK_SKIP_PIXELS),Sn=me.getParameter(D.UNPACK_SKIP_ROWS),Ka=me.getParameter(D.UNPACK_SKIP_IMAGES);me.pixelStorei(D.UNPACK_ROW_LENGTH,Bt.width),me.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bt.height),me.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),me.pixelStorei(D.UNPACK_SKIP_ROWS,$e),me.pixelStorei(D.UNPACK_SKIP_IMAGES,ht);let Ji=w.isDataArrayTexture||w.isData3DTexture,As=P.isDataArrayTexture||P.isData3DTexture;if(w.isDepthTexture){let _t=Xe.get(w),dn=Xe.get(P),ai=Xe.get(_t.__renderTarget),Ht=Xe.get(dn.__renderTarget);me.bindFramebuffer(D.READ_FRAMEBUFFER,ai.__webglFramebuffer),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let ln=0;ln<Se;ln++){if(Ji)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xe.get(w).__webglTexture,G,ht+ln),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xe.get(P).__webglTexture,_e,Yt+ln);D.blitFramebuffer(Ve,$e,Ve+De,$e+xe,Ue,lt,Ue+De,lt+xe,D.DEPTH_BUFFER_BIT,D.NEAREST)}me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Xe.has(w)){let _t=Xe.get(w),dn=Xe.get(P);me.bindFramebuffer(D.READ_FRAMEBUFFER,O),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,F);for(let ai=0;ai<Se;ai++){if(Ji)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.__webglTexture,G,ht+ai);else D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,G);if(As)D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,_e,Yt+ai);else D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,_e);if(G!==0)D.blitFramebuffer(Ve,$e,Ve+De,$e+xe,Ue,lt,Ue+De,lt+xe,D.COLOR_BUFFER_BIT,D.NEAREST);else if(As)D.copyTexSubImage3D(Ne,_e,Ue,lt,Yt+ai,Ve,$e,De,xe);else D.copyTexSubImage2D(Ne,_e,Ue,lt,Ve,$e,De,xe)}me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(As)if(w.isDataTexture||w.isData3DTexture)D.texSubImage3D(Ne,_e,Ue,lt,Yt,De,xe,Se,Lt,bn,Bt.data);else if(P.isCompressedArrayTexture)D.compressedTexSubImage3D(Ne,_e,Ue,lt,Yt,Bt.width,Bt.height,Se,Lt,Bt.data);else D.texSubImage3D(Ne,_e,Ue,lt,Yt,De,xe,Se,Lt,bn,Bt);else if(w.isDataTexture)D.texSubImage2D(D.TEXTURE_2D,_e,Ue,lt,De,xe,Lt,bn,Bt.data);else if(w.isCompressedTexture)D.compressedTexSubImage2D(D.TEXTURE_2D,_e,Ue,lt,Bt.width,Bt.height,Lt,Bt.data);else D.texSubImage2D(D.TEXTURE_2D,_e,Ue,lt,De,xe,Lt,bn,Bt);if(me.pixelStorei(D.UNPACK_ROW_LENGTH,Dn),me.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mt),me.pixelStorei(D.UNPACK_SKIP_PIXELS,Ts),me.pixelStorei(D.UNPACK_SKIP_ROWS,Sn),me.pixelStorei(D.UNPACK_SKIP_IMAGES,Ka),_e===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0)D.generateMipmap(Ne);me.unbindTexture()},this.initRenderTarget=function(w){if(Xe.get(w).__webglFramebuffer===void 0)Je.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)Je.setTextureCube(w,0);else if(w.isData3DTexture)Je.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)Je.setTexture2DArray(w,0);else Je.setTexture2D(w,0);me.unbindTexture()},this.resetState=function(){X=0,j=0,z=null,me.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}var Hy={ballon:{shape:"rund",thick:1,most:0,bevel:24,fps:0,border:0,skin:"ballon"},spielzeug:{shape:"rund",thick:1,most:0,bevel:30,fps:0,border:0,skin:"spielzeug"},knete:{shape:"rund",thick:.95,most:0,bevel:46,fps:0,border:0,skin:"knete"},holz:{shape:20,thick:.5,most:58,bevel:20,fps:0,border:0,edge:"#d9a566",skin:"holz"},papier:{shape:4,thick:1,most:7,bevel:3,fps:0,border:15,edge:"#fffdf7",skin:"papier"}},Kt=Hy.ballon;var cs={value:new U(-.35,.75,.55).normalize()},Gy=`
float ffHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ffNoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(ffHash(i), ffHash(i + vec3(1,0,0)), f.x), mix(ffHash(i + vec3(0,1,0)), ffHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(ffHash(i + vec3(0,0,1)), ffHash(i + vec3(1,0,1)), f.x), mix(ffHash(i + vec3(0,1,1)), ffHash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`,Vy={knete:"float ffBump(vec3 p) { vec3 q = p + 14.0 * vec3(ffNoise(p * 0.02), ffNoise(p * 0.02 + 7.0), 0.0); return 5.0 * ffNoise(p * 0.028) + 2.2 * ffNoise(p * 0.075 + 3.0) + 0.35 * sin(length(q.xy - floor(q.xy / 150.0 + 0.5) * 150.0) * 0.62) * smoothstep(0.45, 0.7, ffNoise(p * 0.018 + 11.0)); }",holz:"float ffBump(vec3 p) { return 0.8 * ffNoise(vec3(p.x * 0.012, p.y * 0.22, p.z * 0.05)); }",papier:"float ffBump(vec3 p) { return 0.55 * ffNoise(p * 0.16) + 0.3 * ffNoise(p * 0.42); }"},Wy={holz:"{ float g = ffNoise(vec3(vObj.x * 0.006, vObj.y * 0.085, vObj.z * 0.03) + 4.0), r = 0.5 + 0.5 * sin(vObj.y * 0.16 + 9.0 * g + 2.0 * ffNoise(vObj * 0.01)); diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.80, 0.68, 0.54), vec3(1.04, 1.0, 0.94), smoothstep(0.1, 0.75, r)), 0.62 * vK); }",knete:"diffuseColor.rgb *= mix(1.0, 0.93 + 0.12 * ffNoise(vObj * 0.03), vK);"},Xy={ballon:`{ vec3 v = normalize(vViewPosition), r = reflect(-v, normal); float fres = pow(1.0 - max(0.0, dot(normal, v)), 2.5);
    outgoingLight += vK * (vec3(1.0, 0.98, 0.94) * smoothstep(0.35, 1.0, dot(r, normalize(ffSun + vec3(0.0, 0.0, 0.35)))) * 0.17 + vec3(0.75, 0.87, 1.0) * fres * smoothstep(-0.4, 0.6, normal.y) * 0.2); outgoingLight *= 1.0 + vK * 0.05; }`,spielzeug:`{ vec3 v = normalize(vViewPosition), r = reflect(-v, normal); float fres = pow(1.0 - max(0.0, dot(normal, v)), 3.0);
    float box = smoothstep(0.52, 0.60, r.y) * smoothstep(0.62, 0.50, abs(r.x - 0.35 * ffSun.x)) * smoothstep(-0.2, 0.05, r.z);
    float sky = smoothstep(-0.15, 0.9, r.y);
    outgoingLight += vK * (vec3(1.0) * box * 0.34 + vec3(0.72, 0.86, 1.0) * sky * (0.05 + 0.34 * fres)); outgoingLight *= 1.0 + vK * 0.05; }`,knete:"{ vec3 v = normalize(vViewPosition); float wrapped = 0.5 + 0.5 * dot(normal, normalize(ffSun + vec3(0.0, 0.0, 0.35))); outgoingLight = mix(outgoingLight, diffuseColor.rgb * (0.42 + 0.72 * wrapped) + 0.05 * pow(1.0 - max(0.0, dot(normal, v)), 2.0), 0.75 * vK); }",holz:"",papier:""},qy="outgoingLight = mix(outgoingLight, diffuseColor.rgb * (0.86 + 0.3 * pow(max(0.0, dot(normal, normalize(vViewPosition))), 1.5)) + 0.05, 0.92 * vK);";function yl(e,t,n=!1){let i=Kt,s=e.onBeforeCompile,r={ballon:[3158064,48],spielzeug:[6316128,90],knete:[657930,12],holz:[1447446,22],papier:[0,1]}[i.skin];e.specular.setHex(r[0]),e.shininess=r[1],e.onBeforeCompile=(o,l)=>{s.call(e,o,l),o.uniforms.ffK=t,o.uniforms.ffSun=cs,o.vertexShader=`uniform float ffK;
varying vec3 vObj;
varying float vK;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position; vK = ffK;`);let c=Vy[i.skin];o.fragmentShader=`uniform vec3 ffSun;
varying vec3 vObj;
varying float vK;
`+Gy+(c??"")+`
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(Wy[i.skin]??"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(c?"{ vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx); float h = ffBump(vObj), det = dot(dx, r1), hx = dFdx(h), hy = dFdy(h); normal = normalize(abs(det) * normal - vK * sign(det) * (hx * r1 + hy * r2)); }":"")).replace("#include <opaque_fragment>",(n?qy:Xy[i.skin])+`
#include <opaque_fragment>`)};let a=i.skin+n+s.toString();e.customProgramCacheKey=()=>a}var wt={},up=()=>{for(let e of Object.keys(wt))delete wt[e]};var{sin:W,cos:St,abs:$n,min:Ut,max:dt,floor:us,atan2:fs,PI:ii}=Math,fn=2*ii,Or=(e)=>dt(0,Ut(1,e)),Hn=(e)=>{let t=Or(e);return t*t*(3-2*t)},Ye=(e,t,n)=>e+(t-e)*n,Cn=(e)=>fs(W(e),St(e)),Ie=(e,t,n)=>Hn((e-t)/(n-t)),Nn=(e)=>{let t=Or(e);return 4*t*(1-t)},Qe=(e,t=0)=>{let n=W(e*127.1+t*311.7+1.7)*43758.5453;return n-us(n)},Nt=(e,t,n,i,s,r=0)=>e.position.set(Ye(t.x,i,n),Ye(t.y,s,n),r*n),sn=(e,t,n)=>e.scale.setScalar(Ye(1,n,t)),Vt=(e,t={})=>new Dt({color:e,specular:4473924,shininess:60,side:xn,transparent:t.opacity!==void 0,opacity:t.opacity??1,depthWrite:t.opacity===void 0,emissive:t.glow??0}),jt=(e,t,n,i=0,s=0,r=0)=>{let a=new bt(t,n);return a.position.set(i,s,r),a.frustumCulled=!1,e.add(a),a},Zy=(e,t)=>{let n=new os;for(let i=0;i<t;i++){let s=ii/2+i*fn/t;n[i?"lineTo":"moveTo"](St(s)*e(i),W(s)*e(i))}return n},gp={depth:.35,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:2,curveSegments:10},Ru=()=>new ls(Zy((e)=>e%2?.5:1,10),gp).translate(0,0,-.17);function $y(){let e=new os;return e.moveTo(0,-1),e.bezierCurveTo(-1.7,.1,-1,1.2,0,.4),e.bezierCurveTo(1,1.2,1.7,.1,0,-1),new ls(e,gp).translate(0,0,-.17)}var Sl=[15020589,16747039,16765471,2332234,3112416,5980100,16083888];class Un{n;mesh;at=new An;constructor(e,t,n,i,s){this.n=i;this.mesh=new jo(t,n,i),this.mesh.frustumCulled=!1;for(let r=0;r<i;r++)if(this.set(r,0,0,0,0),s)this.mesh.setColorAt(r,new je(s[r%s.length]));e.add(this.mesh)}set(e,t,n,i,s,r=0,a=0,o=0,l=s){this.at.position.set(t,n,i),this.at.rotation.set(r,a,o),this.at.scale.set(dt(s,1e-4),dt(l,1e-4),dt(s,1e-4)),this.at.updateMatrix(),this.mesh.setMatrixAt(e,this.at.matrix),this.mesh.instanceMatrix.needsUpdate=!0}}var Yn=(e=14)=>new Xs(1,e,dt(8,e-4)),Yy=(e,t)=>new Un(e,Yn(18),new Dt({color:12577023,specular:16777215,shininess:120,transparent:!0,opacity:.45,depthWrite:!1}),t),Js=(e,t,n=15659508)=>new Un(e,Yn(10),new Dt({color:n,specular:0,transparent:!0,opacity:.85}),t),Au=(e,t)=>new Un(e,new qn(1,.55,.08),new Dt({specular:2236962}),t,Sl),Fr=(e,t,n=[16765471,16773536,16757504])=>new Un(e,Ru(),new Dt({emissive:5587985,shininess:80}),t,n),Eu=(e,t,n,i,s,r,a=1)=>{for(let o=0;o<e.n;o++){let l=Qe(o,4)*3,c=t-l,h=260+160*Qe(o),u=s-r,d=s-dt(0,c)*h%u;e.set(o,(Qe(o,1)-.5)*i*2+40*W(c*2+o),d,(Qe(o,2)-.4)*500,c>0?n*20*a:0,c*3+o,c*2,o)}},Ks=(e,t,n,i,s,r,a,o,l=0,c=e.n)=>{for(let h=l;h<l+c;h++){let u=Qe(h)*fn,d=Qe(h,1),m=a*(.45+.55*Qe(h,2)),_=t>0&&t<1.5?1-t/1.5:0;e.set(h,i+St(u)*m*t,s+(.3+d)*m*t-420*t*t,r+W(u)*m*t*.7,n*o*_,t*4+h,t*5,h)}};function Ml(e,t,n){let i=e.figures[t],s=new Map,r=(a)=>{let o=a.userData.rough;if(!o)return a;let l=s.get(a);if(!l){l=new Jt;for(let[c,h]of Object.entries(a.attributes))l.setAttribute(c,h);l.setIndex(o),s.set(a,l)}return l};return Array.from({length:n},()=>{let a=i.clone(!0),o=[],l=new zt,c=(h,u)=>h.children.forEach((d,m)=>{o.push([d,u.children[m]]),c(d,u.children[m])});return c(i,a),a.traverse((h)=>{if(h.frustumCulled=!1,h instanceof bt)h.geometry=r(h.geometry)}),a.position.set(0,0,0),a.rotation.set(0,0,0),a.scale.setScalar(1),l.add(a),e.place.add(l),{group:l,pose(){for(let[h,u]of o)u.position.copy(h.position),u.quaternion.copy(h.quaternion),u.scale.copy(h.scale)}}})}var hs=.5,Ai=(e,t,n,i,s,r,a=0,o=0,l=0,c=hs)=>{e.rotation.order="YZX",e.position.set(Ye(t.x,i,n),Ye(t.y,s+4,n),r*n),e.rotation.set(l*n,Cn(a)*n,Cn(o)*n),sn(e,n,c)},kn={from:-520,to:-160,h:200},ds=640,Jy=(e)=>(t,n)=>{let s=e*(t<1.2?t*t/2.4:t-.6),r=us((n+1250+s)/2500),a=(n+1250+s)%2500-1250,{from:o,to:l,h:c}=kn;if(!r)return{x:a,way:s,height:0,pitch:0,air:0,down:-1,turns:r};let h=(a-l)/(ds-l),u=h>0&&h<1,d=a<o||a>ds?0:a<l?c*(a-o)/(l-o):c*(1-h)+330*Nn(h),m=a<o||a>ds?0:a<l?fs(c,l-o):Ye(.5,-.3,Hn(h));return{x:a,way:s,height:d,pitch:m,air:u?h:0,down:a>ds&&a<ds+500?(a-ds)/e:-1,turns:r}},dp=(e)=>{let t=new zt,n=new os;n.moveTo(kn.from,0),n.lineTo(kn.to,kn.h),n.lineTo(kn.to,0),jt(t,new ls(n,{depth:330,bevelEnabled:!1}),Vt(16747039),0,0,-165);let s=fs(kn.h,kn.to-kn.from),r=Math.hypot(kn.h,kn.to-kn.from);for(let a=0;a<4;a++){let o=(a+.5)/4,l=jt(t,new qn(r/9,4,323.4),Vt(16777215),Ye(kn.from,kn.to,o),kn.h*o+3,0);l.rotation.z=s}return e.add(t),t},Ky=(e,t,n,i,s)=>{let r=jt(e,Yn(24),Vt(t,{glow:new je(t).multiplyScalar(.12).getHex()}),n,i);return r.scale.set(s,s*1.18,s),r},_p={fisch:[{name:"Runde"},{name:"Kuss mit Blasen",moves:{0:(e,t,n,i)=>{let s=t%5.2,r=Ie(s,.2,1.7)*(1-Ie(s,4,5.2)),a=Ie(s,1.9,2.3)*(1-Ie(s,3,3.5));Nt(e,i,n,i.x*(1-r),i.y+25*W(t*2),380*r),e.rotation.set(0,n*(1.12*r+.12*W(t*3)),n*.06*W(t*2.4));let o=Ye(.8,.72,r);e.scale.set(Ye(1,o,n),Ye(1,o*(1+.12*a),n),Ye(1,o*(1+.2*a),n))}},props:(e)=>{let t=Yy(e.place,46);return(n,i)=>{for(let s=0;s<t.n;s++){let r=n%5.2-1.9-Qe(s,3)*1.1,a=Qe(s)*fn,o=(30+210*Qe(s,1))*r,l=r>0?Ut(1,r*5)*(1-Ie(r,1.7,2.1)):0;t.set(s,St(a)*o+20*W(n*4+s),-20+W(a)*o*.7+110*r*r,620+260*r,i*l*(12+42*Qe(s,2)))}}}},{name:"Delfinsprung",moves:{0:(e,t,n,i)=>{let r=us(t/2.7),a=r%2?1:-1,o=t%2.7/2.7,l=Ut(1,t/.6),c=a*Ye(-620,620,o),h=-760+1150*Nn(o),u=fs(4600*(1-2*o),1240);if(Nt(e,i,n*l,c,h,0),e.rotation.set(0,n*l*(a<0?0:ii),n*l*Cn((a<0?-u:u)+(r%3===2?fn*Hn((o-.25)/.5):0))),a>0)e.rotation.z=n*l*Cn(u);sn(e,n,.62)}},props:(e)=>{let t=[0,1].map((i)=>{let s=new os;s.moveTo(-1100,-500);for(let r=-1100;r<=1100;r+=25)s.lineTo(r,26*W(r/70+i*1.6));return s.lineTo(1100,-500),jt(e.place,new ls(s,{depth:20,bevelEnabled:!1}),Vt([3121120,5882866][i],{opacity:.72}),0,-400,i?160:-160)}),n=new Un(e.place,Yn(8),Vt(10477823),60);return(i,s)=>{t.forEach((c,h)=>{c.position.x=(h?1:-1)*220*W(i*.7)*s,c.position.y=-900+500*s+10*W(i*2+h)});let r=2.7,a=us(i/r),o=a%2?1:-1,l=i%r;Ks(n,l-.28,s,o*-480,-400,60,620,20,0,30),Ks(n,l-2.35,s,o*480,-400,60,620,20,30,30)}}},{name:"Schwarm",moves:{0:(e,t,n,i)=>{let s=t*.85,r=Ut(1,t);Nt(e,i,n*r,-430*W(s),40+120*W(s*2),-330*(1-St(s))),e.rotation.y=n*r*-fs(330*W(s),430*St(s)),sn(e,n,.68)}},props:(e)=>{let t=Ml(e,0,7);return(n,i)=>t.forEach((s,r)=>{let a=(n-.95-r*.22)*.85,o=Ie(n,.6+r*.15,1.6+r*.15),l=(r%3-1)*170;s.pose(),s.group.position.set(-430*W(a)+40*W(r*2.1),40+120*W(a*2)+l+20*W(n*3+r),-330*(1-St(a))-60+60*(r%2)),s.group.rotation.y=-fs(330*W(a),430*St(a)),s.group.scale.setScalar(dt(1e-4,i*o*(.2+.05*(r%3))))})}}],schmetterling:[{name:"Rundflug"},{name:"Blumenwiese",moves:{0:(e,t,n,i)=>{let r=us(t/2.6),a=t%2.6/2.6,o=Hn(a/.55),l=(d)=>[-480,40,520,-200][(d+4)%4],c=(d)=>[20,120,-10,60][(d+4)%4],h=Ie(a,.55,.65)*(1-Ie(a,.9,1)),u=Ye(r?l(r-1):i.x,l(r),o);Nt(e,i,n*Ut(1,t),u,Ye(r?c(r-1):i.y,c(r),o)+180*Nn(a/.55)+14*W(t*7)*(1-h),120),e.rotation.set(-n*.35,n*.5*W(t*1.3),-n*.35*Nn(a/.55)*Math.sign(l(r)-l(r-1))),sn(e,n,.42),wt.wings=Ye(.5+.75*W(t*13),1.15+.12*W(t*3),h)}},props:(e)=>{let t=[-480,40,520,-200].map((n,i)=>{let s=new zt,r=[430,530,400,470][i],a=new zt;jt(s,new Zn(11,15,r,8),Vt(3843669),0,r/2);for(let o of[-1,1]){let l=jt(s,Yn(12),Vt(5747007),o*52,r*.35);l.scale.set(58,20,14),l.rotation.z=o*.5}for(let o=0;o<8;o++){let l=o*fn/8,c=jt(a,Yn(14),Vt([16083888,16765471,15020589,5980100][i]),St(l)*66,W(l)*66);c.scale.set(46,28,16),c.rotation.z=l}return jt(a,Yn(16),Vt([16765471,16747039,16765471,16765471][i]),0,0,14).scale.setScalar(38),a.position.y=r,s.add(a),s.position.set(n,-600,0),e.place.add(s),{g:s,head:a}});return(n,i)=>t.forEach(({g:s,head:r},a)=>{let o=Ie(n,a*.15,.9+a*.15);s.scale.setScalar(dt(1e-4,i*o)),s.rotation.z=.05*W(n*1.7+a*2),r.rotation.z=.15*W(n*1.2+a)})}},{name:"Glitzerspirale",moves:{0:(e,t,n,i)=>{let[s,r]=fp(t);Nt(e,i,n*Ut(1,t),s,r,60),e.rotation.set(-n*.3,n*.6*W(t*2.1),n*Cn(-.5*W(t*2.1+.7))),sn(e,n,.5),wt.wings=.45+.7*W(t*12)}},props:(e)=>{let t=Fr(e.place,90,[16765471,16083888,5882866,16777215,10212140]);return(n,i)=>{for(let s=0;s<t.n;s++){let a=(n*1+s/t.n*2.6)%2.6,o=n-a,[l,c]=fp(o);t.set(s,l+(Qe(s)-.5)*90,c+(Qe(s,1)-.5)*90-60*a*a,0,o>.9?i*44*(1-a/2.6)*(.6+.4*W(n*12+s)):0,0,n*3+s,n+s)}}}},{name:"Viele Schmetterlinge",moves:{0:(e,t,n,i)=>{Nt(e,i,n,40*W(t),30*W(t*1.7)+15*W(t*8),-120),e.rotation.set(-n*.35,n*.4*W(t*.9),0),sn(e,n,.62),wt.wings=.5+.7*W(t*9)}},props:(e)=>{let t=Ml(e,0,9);return(n,i)=>t.forEach((s,r)=>{let a=n*(.7+.05*r)*(r%2?1:-1)+r*fn/9,o=Ie(n,.5+r*.12,1.8+r*.12);s.pose(),s.group.position.set(St(a)*590*o,W(a)*390*o+24*W(n*6+r),60+130*W(a+r)),s.group.rotation.set(-.3,.5*W(n+r),.5*St(a)),s.group.scale.setScalar(dt(1e-4,i*o*(.15+.05*(r%3))))})}}],katze:[{name:"Hüpfen"},{name:"Kopfball",moves:{0:(e,t,n,i)=>{let r=t%1.15/1.15,a=dt(0,1-$n(r<.5?r:r-1)*9),o=Ut(1,t);Nt(e,i,n,0,i.y-60,-60),e.rotation.y=n*.18*W(t*1.4),e.scale.set(Ye(1,.72*(1+.05*a),n),Ye(1,.72*(1-.08*a*o),n),Ye(1,.72,n)),wt.nod=.09*W(t*ii/1.15),wt.look=.22*W(t*1.4)},1:(e,t,n,i)=>{let r=t%1.15/1.15,a=Hn(t/1.1),o=70*W(t*ii/1.15);Nt(e,i,n*a,o,215+330*Nn(r),40),e.rotation.z=n*Cn(-t*3),sn(e,n,.8)}},props:(e)=>{let t=Fr(e.place,24);return(n,i)=>Ks(t,n<1.15?-1:n%1.15,i,0,190,80,420,20)}},{name:"Ballfangen",moves:{0:(e,t,n,i)=>{let r=us(t/2.8),a=t%2.8,o=r%2?1:-1,l=Or((a-1.2)/.8),c=Ye(r?-o*430:0,o*430,Hn(l)),h=Ie(a,.6,1.1)*(1-Ie(a,1.15,1.3)),u=h*.07*W(a*26),d=dt(0,1-$n(a-2.05)*6);Nt(e,i,n,c,i.y-40+330*Nn(l),-60),e.rotation.set(0,n*o*(.75+.1*W(t*2)),n*(u-o*.3*(l-.5)*Nn(l)*2)),e.scale.set(Ye(1,.62*(1+.08*(h+d)),n),Ye(1,.62*(1-.16*h-.12*d+.08*Nn(l)),n),Ye(1,.62,n)),wt.nod=.05*W(t*5),wt.look=o*.15},1:(e,t,n,i)=>{let r=us(t/2.8),a=t%2.8,o=r%2?1:-1,l=Hn(a/1.6),c=r?-o*640:i.x,h=Ye(c,o*640,l);Nt(e,i,n,h,-330+60*$n(W(a*5))*(1-l),190),e.rotation.z=n*Cn(-(h-i.x)/100),sn(e,n,.8)}}},{name:"Schnurren",moves:{0:(e,t,n,i)=>{let s=Ie(t,0,1.6);Nt(e,i,n,0,i.y-180*s+6*W(t*30)*s,330*s),e.rotation.set(0,n*.25*W(t*.9),n*.07*W(t*1.3)),e.scale.set(Ye(1,.8+.012*W(t*6),n),Ye(1,.8-.012*W(t*6),n),Ye(1,.8,n)),wt.nod=.22*W(t*1.3),wt.look=.3*W(t*.65)},1:(e,t,n,i)=>{Nt(e,i,n,-640+40*W(t),i.y-30,0),e.rotation.z=-n*.4*W(t)}},props:(e)=>{let t=new Un(e.place,$y(),Vt(16777215,{glow:2228232}),22,[15020589,16083888,16740241]);return(n,i)=>{for(let s=0;s<t.n;s++){let a=n-1-s/t.n*3.4,o=a>0?a%3.4/3.4:0;t.set(s,(Qe(s)-.5)*1250+40*W(a*2+s),-420+1050*o,120*Qe(s,3),a>0?i*(26+34*Qe(s,2))*Ut(1,o*6)*(1-Ie(o,.8,1)):0,0,.7*W(a*2.4+s),.2*W(a*3+s))}}}}],dino:[{name:"Spaziergang"},{name:"Stampfen",moves:{1:(e,t,n,i)=>{let[s,r]=Cu(t);Nt(e,i,n,60+6*W(t*60)*r,i.y-20+70*s,0),e.rotation.set(0,n*(.32+.1*W(t)),n*-.34*s),e.scale.set(Ye(1,.86*(1+.05*r),n),Ye(1,.86*(1-.09*r),n),Ye(1,.86,n)),wt.walk=.5*s},0:(e,t,n,i)=>{let s=Cu(t)[1];Nt(e,i,n,i.x,i.y+70*s),sn(e,n,1+.1*s)},2:(e,t,n)=>{let i=Cu(t)[1];e.position.y+=n*90*i,e.rotation.z=n*(.1*W(t*2)+.5*i*W(t*30))}},props:(e)=>{let t=Js(e.place,26,14272416),n=new Un(e.place,new Ws(1),new Dt({specular:0}),12,[9075304,11047802,7299669]);return(i,s)=>{let r=i<1.35?-1:(i-1.35)%1.9;for(let a=0;a<t.n;a++){let o=a/t.n*fn,l=r>=0?dt(0,1-r/1.1):0;t.set(a,-100+St(o)*(210+420*r),-470+60*r+14*W(o),60+W(o)*170,s*l*(26+34*Qe(a))*Ut(1,.4+r*4))}for(let a=0;a<n.n;a++){let o=(a/n.n-.46)*1500,l=r>=0?dt(0,(560+260*Qe(a))*r-1050*r*r):0;n.set(a,o,-520+l,130+60*Qe(a,2),s*(13+16*Qe(a,1)),r*5*(l?1:0)+a,a,a)}}}},{name:"Blätterschmaus",moves:{1:(e,t,n,i)=>{let s=t%6,r=Ie(s,.5,1.4)*(1-Ie(s,2.1,2.8)),a=Ie(s,2.6,3)*(1-Ie(s,4.6,5)),o=Ie(s,4.7,5)*(1-Ie(s,5.8,6));Nt(e,i,n,170-20*r,i.y-10+80*o*$n(W(t*9)),-30),e.rotation.set(0,n*(.22+.15*o*W(t*9)),n*(.38*r+.035*a*W(t*15))),sn(e,n,.88),wt.walk=o*1.2},2:(e,t,n,i)=>{let s=t%6,r=Ie(s,1.5,2.2),a=Ie(s,4.8,5.8),o=dt(.02,1-r+a);Nt(e,i,n,i.x-40,i.y+60*r*(1-a)),e.rotation.z=n*(.12*W(t*2)+.3*W(t*28)*Ie(s,1.3,1.5)*(1-r)),e.scale.setScalar(Ye(1,1.25*o,n))}},props:(e)=>{let t=new Un(e.place,Yn(10),Vt(3843669),22);return(n,i)=>{let s=n%6-1.7;for(let r=0;r<t.n;r++){let a=s-1.4*r/t.n,o=a>0&&a<.9?1-a:0;t.set(r,-590+(Qe(r)-.5)*420*a,-210+260*a*Qe(r,1)-560*a*a,120,i*o*17,r,0,a*6,i*o*7)}}}},{name:"Dinokinder",moves:{1:(e,t,n,i)=>{let[s,r,a]=pp(t);Nt(e,i,n,s,i.y+26+12*$n(W(t*6)),r),e.rotation.y=n*a,sn(e,n,.62)}},props:(e)=>{let t=Ml(e,1,4);return(n,i)=>t.forEach((s,r)=>{let[a,o,l]=pp(dt(0,n-1.5-r*.85)),c=Ie(n,.6+r*.25,1.6+r*.25);s.pose(),s.group.position.set(a,-450+46*$n(W(n*7+r*1.3)),o),s.group.rotation.y=l,s.group.scale.setScalar(dt(1e-4,i*c*.25))})}}],rakete:[{name:"Start",moves:{8:(e,t,n,i)=>{let r=t%6.4,a=Ie(r,0,.5)*(1-Ie(r,1.5,1.8)),o=r<1.5?0:(r-1.5)**2*420,l=Ie(r,4.3,6.1),c=r<4.2?Ut(i.y+o,1500):Ye(-1500,i.y,l);Nt(e,i,n,i.x+7*a*W(t*55),c),e.rotation.y=n*Cn(dt(0,Ut(r,6.1)-1.5)*fn/4.6),sn(e,n,.86),wt.fire=r<1.5?.25*a:.7*(1-l)}},props:(e)=>{let t=Js(e.place,44);return(n,i)=>{let s=n%6.4;for(let r=0;r<t.n;r++){let a=.3+r/t.n*1.9,o=s-a,l=Qe(r)*fn,c=o>0?Ut(1,o*4)*(1-Ie(o,.9,1.9)):0;t.set(r,St(l)*(60+380*o),-520+70*Qe(r,1)+90*o,120+W(l)*160,i*c*(44+60*Qe(r,2)))}}}},{name:"Mondlandung",moves:{0:(e,t,n,i)=>{Nt(e,i,n*Ie(t,0,1.4),-260,-640,-80),sn(e,n*Ie(t,0,1.4),3.1),e.rotation.z=n*.03*W(t)},8:(e,t,n,i)=>{let s=(t-.6)%6.5,r=Ie(s,0,2.2),a=s>2.5&&s<4.6?Nn((s-2.5)%.7/.7)*90:0,o=Ie(s,4.7,6.5);Nt(e,i,n*Ut(1,t),Ye(Ye(620,-260,r),900,o*o),Ye(Ye(780,60,r)+a,1100,o*o),60),e.rotation.z=n*(.35*W(ii*r)-.75*o),e.rotation.y=n*.5*W(t),sn(e,n,.42),wt.fire=s<2.2?.3:o>0?.8:-.75},...Object.fromEntries([1,2,3,4,5,6,7].map((e)=>[e,mp(e)]))},props:(e)=>{let t=new zt,n=Js(e.place,16,15195339);jt(t,new Zn(5,5,190,8),Vt(14673130),0,95);let i=jt(t,new qn(110,66,5),Vt(15020589),57,155),s=jt(t,Ru(),Vt(16765471),57,155,6);return s.scale.set(22,22,10),t.position.set(-20,-215,90),t.rotation.z=-.22,e.place.add(t),(r,a)=>{let o=(r-.6)%6.5,l=Ie(o,2.7,3.2)*(1-Ie(o,6.1,6.5));t.scale.setScalar(dt(1e-4,a*l)),i.rotation.y=s.rotation.y=.25*W(r*5);for(let c=0;c<n.n;c++){let h=o-2,u=c/n.n*fn,d=h>0&&h<1?1-h:0;n.set(c,-260+St(u)*(70+280*h),-195+30*h,90+W(u)*120,a*d*30)}}}},{name:"Sternenflug",moves:{8:(e,t,n,i)=>{Nt(e,i,n,130*W(t*.9),60*W(t*1.3),0),e.rotation.order="ZXY",e.rotation.set(-n*1.02,n*Cn(t*.8+fn*Hn((t%4-2.4)/1.2)),-n*.4*St(t*.9)),sn(e,n,.62),wt.fire=.5},...Object.fromEntries([0,1,2,3,4,5,6,7].map((e)=>[e,(t,n,i,s)=>{let r=Ie(n,.2,1.4);t.position.set(s.x*(1+1.4*i*r),s.y*(1+1.4*i*r),-i*200*r),sn(t,i,1-.7*r)}]))},props:(e)=>{let t=Fr(e.place,80,[16765471,16777215,16770688,10476799]);return(n,i)=>{for(let s=0;s<t.n;s++){let r=(n*.75+Qe(s,3))%1,a=Qe(s)*fn,o=260+700*Qe(s,1);t.set(s,St(a)*o,W(a)*o*.75,-3600+5e3*r,i*Ie(n,.4,1.6)*(12+16*Qe(s,2))*Ut(1,r*5),0,0,s+n)}}}},{name:"Planetenrunde",moves:{1:(e,t,n,i)=>{let s=Ie(t,0,1.5);Nt(e,i,n*s,0,0,-150),sn(e,n*s,1.9),e.rotation.set(n*.15*W(t),n*.3*W(t*.8),n*.1*W(t*.6))},8:(e,t,n,i)=>{let s=t*1.5*Ut(1,t/2)+ii/2,r=560*St(s),a=430*W(s),o=Ut(1,t);Nt(e,i,n*o,r,150*St(s),-150+a),e.rotation.order="ZYX",e.rotation.set(0,n*Cn(t*1.5),n*o*(W(s)>0?1:-1)*1.35*Hn($n(W(s))*2.5)),sn(e,n,.34),wt.fire=.6},...Object.fromEntries([0,2,3,4,5,6,7].map((e)=>[e,mp(e)]))},props:(e)=>{let t=Fr(e.place,40,[16747039,16765471,16777215]);return(n,i)=>{for(let s=0;s<t.n;s++){let r=n-.12-s*.028,a=r*1.5*Ut(1,r/2)+ii/2;t.set(s,560*St(a),150*St(a),-150+430*W(a),r>1.2?i*17*(1-s/t.n):0,0,0,s)}}}}],eis:[{name:"Hüpfen"},{name:"Kugeln jonglieren",moves:{1:(e,t,n,i)=>{Nt(e,i,n,0,i.y-30,-120),e.rotation.y=n*.12*W(t*1.2),e.scale.set(Ye(1,.66,n),Ye(1,.66*(1+.03*W(t*9)),n),Ye(1,.66,n));let s=Hn(t/.8),r=2.4,a=[[610,440],[970,440],[790,300]];wt.scoops=a.map(([o,l],c)=>{let h=(t+c*r/3)%r/r,u=h<.5?h*2:(h-.5)*2,d=h<.5?Ye(560,1020,u):Ye(1020,560,u),m=h<.5?440-640*Nn(u):430-330*Nn(u);return[s*(d-o),s*(l-m)]}),wt.scoops.push([s*0,s*(40+500*Nn(t%1.2/1.2))])}}},{name:"Streuselregen",moves:{1:(e,t,n,i)=>{let s=$n(W(t*4));Nt(e,i,n,0,i.y-30+55*s,-100),e.rotation.y=n*Cn(t*1.7),e.scale.set(Ye(1,.78*(1+.04*(.5-s)),n),Ye(1,.78*(1-.08*(.5-s)),n),Ye(1,.78,n))},2:(e,t,n,i)=>{Nt(e,i,n,i.x,i.y+130*$n(W(t*4+1))),e.rotation.y=n*Cn(-t*3)}},props:(e)=>{let t=new Un(e.place,new Zn(.28,.28,1.7,8),new Dt({shininess:80}),110,Sl);return(n,i)=>Eu(t,n,i,850,700,-480,1.15)}},{name:"Turm bis zum Himmel",moves:{1:(e,t,n,i)=>{Nt(e,i,n*Ie(t,0,1),0,i.y-40,-150),e.rotation.z=n*.03*W(t*2.6),sn(e,n*Ie(t,0,1),.5),wt.scoops=[[0,0],[0,0],[0,0],[0,jy(t).top]]}},props:(e)=>{let t=[16083888,10212140,16774096,5882866,16747039].map((n)=>{let i=new zt;jt(i,Yn(26),Vt(n)).scale.set(86,78,86);for(let s=0;s<9;s++)jt(i,Yn(12),Vt(n),St(s*fn/9)*74,-44,W(s*fn/9)*74).scale.set(26,20,26);return e.place.add(i),i});return(n,i)=>{let s=n%8.5;t.forEach((r,a)=>{let o=Or((s-1.2-a*.65)/.55),l=Or((s-6.6+a*.1)/.8),c=25+a*100,h=Ye(900,c,o*o)+12*W((s-1.75-a*.65)*22)*(o===1?Math.exp(-(s-1.75-a*.65)*5):0),u=.05*W(n*2.6)*a;r.position.set(u*160+(a%2?1:-1)*900*l,h+300*Nn(l)-500*l*l,-150),r.scale.setScalar(dt(1e-4,i*(o>0&&l<1?1:0))),r.rotation.z=-u})}}}],bagger:[{name:"Runde mit Graben"},{name:"Schatz",own:(e,t,n,i)=>(Ai(e,i,n,-230,0,-20,.18),{way:0,job:t<.5?0:(t-.5)%6}),props:(e)=>{let t=jt(e.place,Yn(22),new Dt({color:9067060,specular:0}),250,-6,30);t.scale.set(190,60,130);let n=new Un(e.place,new Ws(1),new Dt({specular:0}),26,[9067060,7292199,11039813]),i=jt(e.place,Ru(),Vt(16761856,{glow:5583616})),s=Fr(e.place,40);return(r,a)=>{let o=r<.5?0:(r-.5)%6,l=Or((o-2.1)/1.1);t.scale.set(190*a,dt(.01,60*a*(1-.25*Ie(o,1.2,2)+.25*Ie(o,5,6))),130*a),Ks(n,o-1.5,a,250,40,60,480,20);let c=40+420*Hn(l)+16*W(r*4),h=Ie(o,2.1,2.4)*(1-Ie(o,5.4,5.9));i.position.set(300,c,60),i.rotation.y=Cn(r*3),i.scale.setScalar(dt(1e-4,a*h*95)),Ks(s,o-2.9,a,300,470,60,620,26)}}},{name:"Baggertanz",own:(e,t,n,i)=>{let s=$n(W(t*3.6)),r=Ut(1,t);return Ai(e,i,n,130*W(t*.9),55*s*r,-120,.3*W(t*1.8),.07*W(t*3.6)*r,0,.56),wt.turn=Cn(Hn((t%4-2)/2)*fn),{way:260*W(t*.9),job:1.2+1.7*(.5-.5*St(t*3.6))}},props:(e)=>{let t=Au(e.place,90);return(n,i)=>Eu(t,n,i,900,1e3,0,1.3)}},{name:"Erdberg",own:(e,t,n,i)=>(Ai(e,i,n,-60+30*W(t*.4),0,60,.35),{way:30*W(t*.4),job:t<.4?0:(t-.4)%6}),props:(e)=>{let t=jt(e.place,new as(1,1,18),new Dt({color:10119742,specular:0}),330,0,-330),n=new Un(e.place,new Ws(1),new Dt({specular:0}),40,[9067060,7292199,11039813]),i=new zt;return jt(i,new Zn(5,5,130,8),Vt(16777215),0,65),jt(i,new qn(80,48,4),Vt(15020589),42,106),e.place.add(i),(s,r)=>{let a=dt(0,s-.4-4),o=Ut(4,us(a/6)+Ie(a%6,0,.8)-(a<=0?1:0)+1),l=90+75*o,c=150+45*o,h=s<.4?-1:(s-.4)%6-3.6;t.scale.set(dt(.01,c*r),dt(.01,l*r),dt(.01,c*r)),t.position.y=l*r/2,i.position.set(330,l-12,-330),i.scale.setScalar(dt(1e-4,r*Ie(s,1,1.6))),i.rotation.z=.08*W(s*3);for(let u=0;u<n.n;u++){let d=h-Qe(u)*.7,m=d>0&&d<.85?1:0;n.set(u,330+(Qe(u,1)-.5)*190,dt(l*.6,430-620*d*d),-300+(Qe(u,2)-.5)*130,r*m*(10+14*Qe(u,3)),u,d*6,u)}}}}],feuerwehr:[{name:"Runde mit Leiter"},{name:"Feuer löschen",own:(e,t,n,i)=>{let s=Ie(t,0,1.4);return Ai(e,i,n,Ye(i.x*.5,-390,s),0,0,.12),{way:(Ye(i.x*.5,-390,s)-i.x*.5)/hs,job:t<1.2?0:Ut(2,t-1.2)}},props:(e)=>{let t=new zt;for(let r=0;r<6;r++)jt(t,new Zn(20,20,230,10),Vt(9067060),0,24+(r>2?34:0),(r%3-1)*50).rotation.set(0,r>2?.8:-.4,ii/2);t.position.set(430,0,0),e.place.add(t);let n=new Un(e.place,new as(1,2.2,10),new qi({transparent:!0,opacity:.9}),22,[16734751,16747039,16765471]),i=new Un(e.place,Yn(8),Vt(7325951,{opacity:.9}),90),s=Js(e.place,18);return(r,a)=>{let o=r%9,l=Ie(o,2.8,5.6),c=(1-l)*Ie(o,0,.6)+Ie(o,8.2,9),h=Ie(o,2,2.3)*(1-Ie(o,6.4,6.8));t.scale.setScalar(dt(1e-4,a));for(let y=0;y<n.n;y++){let p=y*2.4,f=95*Math.sqrt(y/n.n),v=(150-f)*(.75+.35*W(r*11+y*1.9))*c;n.set(y,430+St(p)*f,60+v*.9,W(p)*f*.7+30,a*44*c*(1-f/190),0,0,.12*W(r*7+y),a*dt(0,v))}let u=-330,d=545,m=420,_=70;for(let y=0;y<i.n;y++){let p=(r*1.25+y/i.n)%1;i.set(y,Ye(u,m,p)+26*(Qe(y)-.5)*p,Ye(d,_,p)+210*Nn(p)*.8,30+60*(Qe(y,1)-.5)*p,a*h*(9+12*p))}for(let y=0;y<s.n;y++){let p=(r*.55+y/s.n)%1;s.set(y,430+110*(Qe(y)-.5)+60*p,90+420*p,30,a*Nn(l)*1*(30+60*p)*(1-p)+a*Ie(o,5,5.6)*(1-Ie(o,6.6,7.4))*40*(1-p))}}}},{name:"Regenbogen",own:(e,t,n,i)=>(Ai(e,i,n,0,5*$n(W(t*8)),90,.1*W(t)),{way:0,job:Ut(2,t)}),props:(e)=>{let t=Sl.map((i,s)=>jt(e.place,new Dr(760-s*34,17.5,8,72,ii),Vt(i,{opacity:.85,glow:new je(i).multiplyScalar(.25).getHex()}),0,-40,-420)),n=new Un(e.place,Yn(8),Vt(7325951,{opacity:.9}),120);return(i,s)=>{t.forEach((r,a)=>{let o=s*Ie(i,1.8+a*.12,2.9+a*.12);r.scale.setScalar(dt(1e-4,o))});for(let r=0;r<n.n;r++){let a=(i*.7+r/n.n)%1,o=(Qe(r)-.5)*1.5,l=Ie(i,1.4,2);n.set(r,60+620*W(o)*a,540+700*a-1150*a*a,90+260*(Qe(r,1)-.5)*a,s*l*14*(1-.4*a))}}}},{name:"Einsatz über den Hügel",track:4}],rennwagen:[{name:"Rundkurs"},{name:"Schanze mit Schraube",own:(e,t,n,i)=>{let s=bl(t,i.x*hs),r=s.turns;if(Ai(e,i,n,s.x,s.height,0,0,s.pitch,r%2?0:Cn(fn*Hn(s.air))),r%2&&s.air)e.rotation.z=n*Cn(s.pitch+fn*Hn(s.air));return{way:s.way/hs,job:0}},props:(e)=>{let t=dp(e.place),n=Au(e.place,60),i=Js(e.place,16);return(s,r)=>{t.scale.setScalar(dt(1e-4,r*Ie(s,1,1.6)));let a=e.homes[2],o=bl(s,a.x*hs);Ks(n,o.down<0?-1:o.down+.02,r,ds,60,80,720,24);for(let l=0;l<i.n;l++){let c=l/i.n*fn,h=o.down,u=h>=0&&h<.5?1-h*2:0;i.set(l,ds+St(c)*(60+500*h),20,40+W(c)*(60+300*h),r*u*40)}}}},{name:"Donuts",own:(e,t,n,i)=>{let s=Ut(1,t),r=t*2.6*Ut(1,t/2);return Ai(e,i,n,170*W(r)*s,0,-230-150*St(r)*s,r+.75,0,.05,.52),{way:t*900,job:0}},props:(e)=>{let t=Js(e.place,60);return(n,i)=>{for(let s=0;s<t.n;s++){let r=(n*.7+s/t.n)%1,a=n-r/.7,o=a*2.6*Ut(1,dt(0,a)/2)+.75;t.set(s,170*W(o-.75)-St(o)*170+170*(Qe(s)-.5),24+130*r*Qe(s,1),-230-150*St(o-.75)+W(o)*170,a>.4?i*(24+80*r)*(1-r):0)}}}},{name:"Rennen gegen zwei",track:0,props:(e)=>{let t=Ml(e,2,2),n=e.figures[2],i=["gbr","brg"];t.forEach((r,a)=>r.group.traverse((o)=>{if(o instanceof bt&&o.material instanceof Dt){let l=o.material,c=l.userData;l.userData={};let h=l.clone();l.userData=c,h.onBeforeCompile=(u,d)=>{l.onBeforeCompile(u,d),u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = diffuseColor.${i[a]};`)},h.customProgramCacheKey=()=>i[a]+l.onBeforeCompile.toString(),o.material=h}}));let s=[];return(r,a)=>{let o=new An;if(o.position.copy(n.position),o.quaternion.copy(n.quaternion),o.scale.copy(n.scale),s.length&&s[s.length-1].t>r)s.length=0;s.push({t:r,p:o});while(s.length>240)s.shift();t.forEach((l,c)=>{let h=.85+c*.8+.2*W(r*1.1+c*2),u=s.findLast((d)=>d.t<=r-h)??s[0];l.pose(),l.group.position.copy(u.p.position),l.group.quaternion.copy(u.p.quaternion),l.group.scale.copy(u.p.scale).multiplyScalar(dt(1e-4,a*Ie(r,.8+c*.4,1.6+c*.4))),l.group.translateZ((c?1:-1)*78*a)})}}}],auto:[{name:"Rundkurs"},{name:"Ballonfahrt",own:(e,t,n,i)=>{let s=Qy(t);return Ai(e,i,n,220*W(t*.5)*s,125*s+20*W(t*1.6)*s,-60,.35*W(t*.7),.09*W(t*1.3)*s,0,.5),{way:t*90,job:0}},props:(e)=>{let t=new zt,n=Array.from({length:9},(i,s)=>{let r=s*2.4,a=s?62*Math.sqrt(s):0,o=St(r)*a,l=350+62*W(r)*Math.sqrt(s)*.8+(s?0:60),c=50*W(s*1.7),h=Ky(t,Sl[s%7],o,l,62),u=Math.hypot(o,l-60),d=jt(t,new Zn(1.6,1.6,u,5),Vt(16777215),o/2,l/2,c/2);return h.position.z=c,d.rotation.z=-fs(o,l),h});return e.place.add(t),(i,s)=>{let r=e.figures[2];t.position.set(r.position.x,r.position.y+295*s,r.position.z),t.rotation.z=.08*W(i*1.1),t.scale.setScalar(dt(1e-4,s*Ie(i,.1,1))),n.forEach((a,o)=>{a.rotation.z=.1*W(i*2+o)})}}},{name:"Hüpfauto",own:(e,t,n,i)=>{let s=Ut(1,t),r=t*4.4,a=$n(W(r));return Ai(e,i,n,60*W(t),90*a*s,0,.5*W(t*1.1),.2*W(r)*s,0,.6),{way:220*W(t),job:0}},props:(e)=>{let t=Au(e.place,80),n=Js(e.place,12);return(i,s)=>{Eu(t,i,s,900,1e3,0,1.3);let r=i*4.4/ii%1;for(let a=0;a<n.n;a++){let o=a%2?1:-1;n.set(a,60*W(i)+o*(170+(120+120*Qe(a))*r),18+50*r*Qe(a,1),60+120*(Qe(a,2)-.5),i>.8?s*26*(1-r):0)}}}},{name:"Sprung über die Schanze",own:(e,t,n,i)=>{let s=bl(t,i.x*hs);return Ai(e,i,n,s.x,s.height,0,0,s.pitch),{way:s.way/hs,job:0}},props:(e)=>{let t=dp(e.place),n=jt(e.place,new Dr(250,20,12,48),Vt(16765471,{glow:4469504}),240,500,0),i=Fr(e.place,40);return n.rotation.y=ii/2-.35,(s,r)=>{t.scale.setScalar(dt(1e-4,r*Ie(s,1,1.6)));let a=bl(s,e.homes[2].x*hs),o=a.turns?1-Ut(1,$n(a.x-240)/260):0;n.scale.setScalar(dt(1e-4,r*Ie(s,1.2,2)*(1+.1*o))),Ks(i,a.turns&&a.x>240&&a.x<1200?(a.x-240)/800:-1,r,240,480,60,560,26)}}}]},bl=Jy(900);function fp(e){let t=e*2.1;return[St(t)*(330+190*W(e*.6)),W(t)*(250+90*W(e*.6))]}function Cu(e){let t=(e+.55)%1.9;return[Ie(t,.3,1.3)*(1-Ie(t,1.6,1.9))*Ut(1,e*2),e<1.35?0:Math.exp(-((e-1.35)%1.9)*7)]}function pp(e){let t=e*.62;return[-470*W(t)+40,-300*(1-St(t)),-fs(300*W(t),470*St(t))]}function mp(e){return(t,n,i)=>{sn(t,i,1+.22*W(n*3+e*1.7)),t.rotation.z=i*.4*W(n+e)}}function jy(e){let t=e%8.5;return{top:Ie(t,.7,1.2)*(1-Ie(t,6.9,7.6))*(1085+12*W(e*5))}}function Qy(e){let t=e%11;return Ie(t,.9,3.4)*(1-Ie(t,9,11))}var{sin:oe,cos:Rn,abs:Ra,PI:si}=Math,vn=(e)=>Math.atan2(oe(e),Rn(e)),pn=(e,t)=>Array.from({length:t-e+1},(n,i)=>e+i),wl=(e,t,n,i,s,r=.75)=>(a,o,l,c)=>{let h=o*i;a.position.set(c.x+e*l*t*oe(h),c.y+l*s*oe(h*2),-l*n*(1-Rn(h))),a.rotation.y=l*e*Math.atan2(n*oe(h),t*Rn(h)),a.scale.setScalar(1-(1-r)*l)},Iu=(e,t)=>(n,i,s,r)=>{let a=1200+2*t,o=(r.y+600+t+i*e)%a-600-t;n.position.set(r.x+s*22*oe(i*2+r.x),r.y+s*(o-r.y),0)},_s=(e,t,n)=>(i,s,r,a)=>{let o=Ra(oe(s*t));i.position.set(a.x,a.y+r*e*o,0),i.rotation.y=r*n*oe(s*t/2),i.scale.set(1+r*.05*(.5-o),1-r*.09*(.5-o),1)},Ci=(e,t,n=0)=>(i,s,r)=>{i.rotation.z=r*e*oe(s*t-n)*Math.min(1,s)},ms=(e)=>(t,n,i)=>{t.rotation.y=i*vn(n*e)},Lu=(e)=>(t,n,i)=>{t.rotation.z=i*vn(n*e)},Ll=(e,t,n)=>{e.rotation.z=n*(wt.nod??.1*oe(t*2)),e.rotation.y=n*(wt.look??.45*oe(t*1.1))},eM=(e)=>(t,n,i,s)=>{t.position.x=s.x+i*e*oe(n*.5)},xp=(e,t,n)=>{e.scale.setScalar(1+n*.09*oe(t*2.2))},Tl=(e,t=0)=>(n,i,s)=>{n.rotation.y=s*e*(wt.wings??.5+.75*oe(i*7-t))*Math.min(1,i)},ps=(e)=>(t,n,i)=>{t.rotation.z=i*.35*oe(n*6+e)*Math.min(1,n)*(wt.walk??1)},Al=(e)=>(t,n,i)=>{let s=wt.scoops?.[e];if(s)t.position.x+=i*s[0],t.position.y+=i*s[1]},pi=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Ri=()=>{},Ei=(e,t,n,i,s={})=>({at:e,move:Ri,drive:{speed:t,base:n,...s},parts:i,puffs:s.puffs}),El=4,tM=(e)=>e?pi(e.job/1.3)*(1-pi((e.job-2.7)/1.3)):0,gs=(e)=>(t,n,i,s,r)=>{t.rotation.z=i*vn(-(r?.way??0)/e)},Ca=(e)=>(t,n,i,s,r)=>{t.rotation.z=i*e*tM(r)},Cl=(e,t,n)=>{e.scale.y=1+n*.35*Ra(oe(t*6))},pt=(e,t,n,i,s=112)=>({areas:[e,t],box:!0,pair:!0,depth:28,z:s,at:n,move:gs(i)}),nM=new U(1,.2,0).normalize(),iM=6;function Rl(e){let t=e?.job??0,n=(i,s)=>pi((t-i)/(s-i));return{boom:-.2*n(0,1)+.5*n(1.8,2.8)-.3*n(5,6),stick:.3*n(0,.9)-.55*n(.9,1.9)+.25*n(5,6),bucket:-.5*n(1,2)+1.3*n(3.6,4.3)-.8*n(5,6),turn:-.75*n(2.6,3.6)+.75*n(4.5,5.7)}}var sM=(e,t,n)=>{let i=(e.userData.mid??0)*n;e.rotation.z=t,e.position.x+=i*oe(t),e.position.y+=i*(1-Rn(t))},rM=(e,t,n,i)=>{let s=Math.max(0,Math.min(1,(t%2.8-.7)/1.3)),r=Math.floor(t/2.8)%2?1:-1,a=1-.3*n;e.position.set(i.x,i.y+n*1050*s*(1-s),0),e.rotation.y=-n*.35,e.scale.setScalar(a),sM(e,n*vn(r*2*si*pi(s)),a)},aM=(e,t,n,i)=>{let s=Ra(oe(t*4.2)),r=1-.25*n;e.position.set(i.x+n*230*oe(t*1.4),i.y+n*80*s,0),e.rotation.set(0,n*.75*oe(t*2.1),n*.14*oe(t*4.2)),e.scale.set(r*(1+n*.06*(.5-s)),r*(1-n*.14*(.5-s)),r)},oM=(e,t,n,i)=>{let s=pi(t%6/1.8)*(1-pi((t%6-4)/1.8)),r=Math.min(1,t);e.position.set(i.x*(1-.5*n*s),i.y-n*s*i.y*.3,n*(620*s-500*r)),e.rotation.set(n*.12*s*oe(t*3),n*.8*oe(t*1.9),n*.1*oe(t*2.7)*s)},lM=(e,t,n,i)=>{let s=t*1.2;e.position.set(i.x*(1-n*Math.min(1,t))+n*420*oe(s),i.y+n*50*Ra(oe(t*4)),-n*420*(1-Rn(s))),e.rotation.y=n*vn(t*2.6),e.scale.setScalar(1-.35*n)},cM=(e,t,n,i)=>{let s=(i.x+1500+(Math.floor(t/3.4)+pi((t%3.4-.9)/2.2))*3e3)%3e3-1500,r=t%3.4<.9?oe(t%3.4/.9*si):0;e.position.set(i.x+n*(s-i.x)-n*70*r,i.y+n*30*Ra(oe(t*9)),0),e.rotation.set(0,-n*.4,n*(.1*r-.05)),e.scale.setScalar(1-.28*n)},Pl=(e,t,n,i,s=.5)=>(r,a,o,l)=>{let c=a*n,h=Math.min(1,a/1.5);r.rotation.order="YZX",r.position.set(l.x*(1-o*h)+o*e*oe(c),l.y+o*h*i*oe(c*2),-o*(150+t*(1-Rn(c)))),r.rotation.set(-o*h*.45,o*Math.atan2(t*oe(c),e*Rn(c)),o*h*.25*Rn(c*2)),r.scale.setScalar(1-(1-s)*o)},Dl=(e,t)=>(n,i,s,r)=>{let a=i*i/(i+1)*e,l=(r.x+1500+a)%3e3-1500;n.position.set(r.x+s*(l-r.x),r.y+s*t*l/1500,-200*s),n.rotation.set(s*.12*oe(i),-s*.3,s*Math.atan2(t,1500)),n.scale.setScalar(1-.45*s)},hM=[Pl(620,480,.9,60),Dl(620,0),Pl(420,700,1.1,130),Dl(520,260)],Il=(e,t,n)=>(i,s,r,a)=>{let o=(a.x+1400+e*s*s/(s+1))%2800-1400;i.position.set(a.x+r*(o-a.x),a.y-r*(60+t*oe(s*2)),-170*r),i.rotation.set(0,-r*.3,r*n*oe(s*2+.6))},vp=[rM,aM,oM,lM,cM];function yp(e,t,n){if(!t||e.stay)return e.move;let i=e.others??vp;return i[(t-1+n)%i.length]}var Mp=(e,t,n)=>{e.scale.setScalar(1+n*.05*oe(t*2.2))},bp=(e,t,n)=>{e.rotation.set(n*.16*oe(t*1.1),n*.3*oe(t*.8),0)},Sp=(e,t,n)=>{e.rotation.z=-n*vn(t*.32),e.scale.setScalar(1+n*.07*oe(t*2.2-.9))},Ft=(e)=>({light:!0,stay:!0,move:Mp,parts:[{areas:[e],only:"first",depth:74,glow:!0,move:bp},{areas:[e],only:"rest",depth:20,glow:!0,move:Sp}]}),Wt=(e,t)=>({stay:!0,move:eM(t),parts:[{areas:[e],depth:60}]}),Xt=(e,t,n,i={})=>({at:i.pivot,stay:i.stay,move:n,parts:[{areas:e,depth:t,...i}]}),wp=[20,1040,1560,150],Tp={auto:[10,800,200,90],zug:[20,1056,1560,134],gueterzug:[20,1056,1560,134],rennen:[20,350,1560,50]},Ap={fisch:[{move:wl(-1,330,450,.9,45),parts:[{areas:[4,5,6,7,8,9,11],solid:[6,7,8,9,11],depth:185,ink:[0],black:[0],wave:30},{areas:[3],depth:26,at:[1130,600],under:[6,8],wave:60,move:(e,t,n)=>{e.rotation.y=n*.65*oe(t*7)*Math.min(1,t)}},{areas:[10],depth:16,pair:!0,z:168,at:[600,605],move:(e,t,n)=>{e.rotation.y=-n*e.userData.side*(.55+.4*oe(t*5))*Math.min(1,t)}}]},...pn(12,16).map((e)=>Xt([e],30,Iu(90+e*37%70,60),{stay:!0}))],schmetterling:[{at:[800,640],move:(e,t,n,i)=>{e.position.set(i.x+n*260*oe(t*.8),i.y+n*(110*oe(t*1.6)+18*oe(t*7)),-n*250*(1-Rn(t*.8))),e.rotation.set(-n*.45,n*.6*oe(t*.8),-n*.2*oe(t*.8)),e.scale.setScalar(1-.25*n)},parts:[{areas:[2,8,10],depth:18,z:-6,at:[795,640],move:Tl(1,.7)},{areas:[3,9,11],depth:18,z:-6,at:[805,640],move:Tl(-1,.7)},{areas:[0,4,6],depth:20,z:6,at:[795,560],under:[2],move:Tl(1)},{areas:[1,5,7],depth:20,z:6,at:[805,560],under:[3],move:Tl(-1)},{areas:[12,13,14,15],depth:78,ink:[0,1,2],black:[0,1,2,3]}]}],katze:[{at:[800,1090],move:_s(70,3,.7),ground:[1128,270],parts:[{areas:[1],depth:52,at:[1060,890],move:Ci(.35,4)},{areas:[2,3],depth:175,under:[13,14]},{areas:[13],depth:75,z:110,at:[660,1080]},{areas:[14],depth:75,z:110,at:[940,1080]},{areas:pn(4,12),solid:pn(8,12),depth:215,z:40,at:[800,700],ink:[0,1],black:[0,1],move:Ll}]},Xt([15,16],115,(e,t,n,i)=>{let s=560*(1-Rn(t*.8));e.position.set(i.x+n*s,i.y,n*330*Math.min(1,t)),e.rotation.z=n*vn(-s/120)})],dino:[Ft(0),{at:[780,1080],move:wl(-1,260,420,.7,14,.8),ground:[1085,400],parts:[{areas:[2,3,4,5,6,9,10,13,14,15,16],solid:[9,10,13,14,15,16],depth:185,under:[11,12],ink:[0],black:[0,1]},{areas:[11],depth:62,z:105,at:[565,850],ink:[2],move:ps(0)},{areas:[12],depth:62,z:105,at:[925,860],ink:[3],move:ps(si)},{areas:[7],depth:62,z:-105,at:[680,840],under:[11],move:ps(si)},{areas:[8],depth:62,z:-105,at:[1040,840],under:[12],move:ps(0)}]},Xt([17],25,Ci(.15,2),{ink:[1],pivot:[210,1130]})],haus:[Ft(0),Wt(1,160),{at:[830,1020],move:_s(60,3.4,.55),parts:[{areas:pn(3,9),depth:130,ink:[0],black:[0]}]},Xt(pn(10,14),90,Ci(.12,1.7),{solid:pn(11,14),pivot:[260,1040]}),Xt(pn(16,21),24,Ci(.3,3),{ink:[1],pivot:[1370,1160]})],auto:[Ft(0),Wt(1,-170),{at:[815,1020],move:Ri,drive:{speed:720,base:630},puffs:[225,860],parts:[{areas:[11,12,13,14,19],box:!0,depth:132,cut:[15,16],ink:[0,1]},{areas:[8,9,10],box:!0,depth:100,on:0,at:[815,640],under:[11]},pt(15,17,[500,890],130),pt(16,18,[1130,890],130)]}],bagger:[Ft(0),{at:[540,1030],move:Ri,drive:{speed:430,base:420,work:iM,surface:"dirt",lane:0},puffs:[294,520],parts:[{areas:[3,4,5,6],box:!0,pair:!0,depth:42,z:88},{areas:[7,8,9,10,11,12],box:!0,depth:105,at:[540,860],cut:[13,16],ink:[0],move:(e,t,n,i,s)=>{e.rotation.y=n*vn(Rl(s).turn+(wt.turn??0))}},{areas:[13,16,17],box:!0,depth:32,on:1,at:[812,802],under:[14],move:(e,t,n,i,s)=>{e.rotation.z=n*Rl(s).boom}},{areas:[14,18],box:!0,depth:26,on:2,at:[1043,346],under:[17],move:(e,t,n,i,s)=>{e.rotation.z=n*Rl(s).stick}},{areas:[15],box:!0,depth:70,on:3,at:[1184,756],ink:[1],under:[14,18],move:(e,t,n,i,s)=>{e.rotation.z=n*Rl(s).bucket}}]}],radlader:[Ft(0),Wt(1,150),{at:[800,1005],move:Ri,drive:{speed:520,base:510,work:El,surface:"dirt",lane:0},puffs:[312,520],parts:[{areas:[3,4,5,6,7,14],box:!0,depth:105,cut:[10,11],under:[8],ink:[0]},{areas:[8],box:!0,pair:!0,depth:14,z:78,at:[850,730],under:[11,9],move:Ca(.75)},{areas:[9],box:!0,depth:150,on:1,at:[1140,870],move:Ca(-.35)},pt(10,12,[370,870],138),pt(11,13,[880,870],138)]}],kipper:[Ft(0),Wt(1,-150),{at:[790,1005],move:Ri,drive:{speed:560,base:820,work:El},puffs:[1075,455],parts:[{areas:[3,9,10,11],box:!0,depth:110,cut:[12,13,14],ink:[0]},{areas:[4,5,6,7,8],box:!0,depth:125,at:[330,800],under:[12,13],move:Ca(.62)},pt(12,15,[400,895],112),pt(13,16,[665,895],112),pt(14,17,[1225,895],112)]}],mischer:[Ft(0),Wt(1,150),{at:[790,1005],move:Ri,drive:{speed:480,base:840},puffs:[1075,455],parts:[{areas:[3,4,5,6,10,11,12,13],box:!0,depth:105,cut:[14,15,16],under:[7],ink:[0]},{areas:[7,8,9],bare:!0,depth:205,at:[605,560],under:[10],move:(e,t,n)=>{e.quaternion.setFromAxisAngle(nM,n*vn(t*2.2))}},pt(14,17,[380,895],112),pt(15,18,[640,895],112),pt(16,19,[1225,895],112)]}],kran:[Ft(0),Wt(1,130),{at:[670,1030],move:(e,t,n)=>{e.scale.setScalar(1-.1*n)},others:[.35,-.5,.7].map((e)=>(t,n,i)=>{t.rotation.y=i*e*oe(n*.6),t.scale.setScalar(1-.15*i)}),parts:[{areas:[3,4],box:!0,depth:50,ink:[0],under:[8]},{areas:[5,6,7,8,9],box:!0,depth:45,at:[670,330],ink:[1],move:(e,t,n)=>{e.rotation.y=n*.85*oe(t*.7)}},{areas:[10,11],box:!0,depth:85,on:1,at:[1235,325],ink:[2,3],move:(e,t,n,i)=>{e.position.x=i.x-n*190*(1-Rn(t*.9)),e.rotation.z=n*.12*oe(t*2.3)*Math.min(1,t)}}]}],walze:[Ft(0),Wt(1,-150),{at:[760,1005],move:Ri,drive:{speed:240,base:670,lane:0},puffs:[1030,480],parts:[{areas:[3,4,5,6,7,8,14],box:!0,depth:100,cut:[9,11],ink:[0,1]},{areas:[9,10],box:!0,pair:!0,depth:32,z:105,at:[430,850],move:gs(155)},{areas:[11,12,13],box:!0,depth:145,at:[1100,835],move:gs(172)}]}],traktor:[Ft(0),{at:[760,1007],move:Ri,drive:{speed:380,base:650,surface:"dirt",lane:0},puffs:[1031,388],parts:[{areas:[3,4,5,6,7,8,9,10],box:!0,depth:95,cut:[11,12],ink:[0]},{areas:[11,13,15],box:!0,pair:!0,depth:40,z:125,at:[470,800],move:gs(208)},pt(12,14,[1120,885],122,105)]}],feuerwehr:[Wt(0,150),Ft(1),{at:[780,1007],move:Ri,drive:{speed:700,base:820,work:El},parts:[{areas:[4,5,6,7,8,9,10,11,13],box:!0,depth:120,cut:[14,15],ink:[1]},{areas:[3],box:!0,depth:60,at:[190,460],ink:[0],move:Ca(.6)},{areas:[12],box:!0,depth:70,at:[1180,480],move:Cl},pt(14,16,[370,890],118),pt(15,17,[1190,890],118)]}],zug:[Ft(0),{at:[810,1e3],move:Ri,drive:{speed:560,base:750,surface:"rail"},puffs:[1080,310],parts:[{areas:[4,5,6,7,8,9,10,11,12,13,14],box:!0,depth:110,cut:[15,16,19,20],ink:[0]},pt(15,17,[400,870],130),pt(16,18,[700,870],130),pt(19,21,[960,910],90),pt(20,22,[1155,910],90)]}],flugzeug:[Ft(0),Wt(1,-220),Wt(2,200),Wt(3,-180),{at:[820,610],move:(e,t,n,i)=>{let s=t%7,r=2*si*pi((s-1.5)/4);e.position.set(i.x+n*(300*oe(r)+40*oe(t)),i.y+n*(250*(1-Rn(r))-200*Math.min(1,t)+18*oe(t*3)),-n*250),e.rotation.set(0,-n*.35,n*vn(r)),e.scale.setScalar(1-.45*n)},others:hM,parts:[{areas:[4,5,6,8,9,10,11,12],solid:[5,6,8,9,10,11,12],depth:125,ink:[0],under:[13,7]},{areas:[13],box:!0,pair:!0,depth:9,z:70,at:[1010,655],move:(e,t,n)=>{e.rotation.x=-n*e.userData.side*1.15}},{areas:[7],box:!0,pair:!0,depth:7,z:25,at:[350,600],move:(e,t,n)=>{e.rotation.x=-n*e.userData.side*1.1}},{areas:[14,15,16],depth:26,at:[1412,620],move:(e,t,n)=>{e.rotation.x=n*vn(t*17)}}]}],rennwagen:[Ft(0),Wt(1,-160),Ei([740,1005],1050,795,[{areas:[5,8,9,10],box:!0,depth:82,cut:[11,12],ink:[0],under:[6]},{areas:[3,4],depth:78,on:0,at:[740,690],under:[5,10]},{areas:[6],box:!0,depth:138,on:0,at:[250,640],under:[5]},{areas:[7],box:!0,depth:142,on:0,at:[1400,905]},pt(11,13,[335,865],140,122),pt(12,14,[1130,865],140,122)],{surface:"race",chase:0})],rennen:[Ft(0),Wt(1,120),Xt([4,5],14,Ci(.1,3),{pivot:[620,330],stay:!0}),Xt([6,7],14,Ci(.1,3,1),{pivot:[1070,330],stay:!0}),...[[8,430,670,1,-1.2],[18,1110,880,1.05,0],[28,480,1130,1.1,1.2]].map(([e,t,n,i,s],r)=>Ei([t,n],900,375*i,[{areas:[e+1,e+2,e+3,e+4,e+5],box:!0,depth:44,cut:[e+6,e+7]},{areas:[e],box:!0,depth:28,on:0,at:[t+20*i,n-150*i],under:[e+1]},pt(e+6,e+8,[t-190*i,n-66*i],66*i,58),pt(e+7,e+9,[t+185*i,n-66*i],66*i,58)],{surface:"race",lane:s,chase:r*2.1}))],polizei:[Ft(0),Wt(1,-160),Ei([800,1005],900,730,[{areas:[5,6,7,8,9,10,11],box:!0,depth:125,cut:[12,13],ink:[0,1]},{areas:[3,4],box:!0,depth:95,at:[742,440],move:Cl},pt(12,14,[440,880],126),pt(13,15,[1170,880],126)],{puffs:[165,870]})],krankenwagen:[Ft(0),Wt(1,140),Ei([790,1005],820,780,[{areas:[4,5,6,7,8,9,10,11],box:!0,depth:125,cut:[12,13],ink:[0]},{areas:[3],box:!0,depth:80,at:[865,350],move:Cl},pt(12,14,[400,885],122),pt(13,15,[1180,885],122)])],bus:[Ft(0),Wt(1,-150),Ei([675,1005],560,510,[{areas:pn(3,12),box:!0,depth:130,cut:[13,14],ink:[0]},pt(13,15,[420,885],122),pt(14,16,[930,885],122)],{puffs:[125,860]})],motorrad:[Ft(0),Wt(1,-150),Ei([795,1005],950,830,[{areas:[3,5],box:!0,depth:34,at:[380,850],under:[7,8,9,10,11,12,16],move:gs(155)},{areas:[4,6],box:!0,depth:30,at:[1210,850],under:[7],move:gs(155)},{areas:[7],box:!0,pair:!0,depth:8,z:46,under:[13,15,12]},{areas:[8,9,10,11],box:!0,depth:44,under:[16,12]},{areas:[12,13],box:!0,depth:56,under:[14,15,16]},{areas:[14],depth:95,under:[15,17,18,12]},{areas:[15],pair:!0,depth:26,z:78},{areas:[16],pair:!0,depth:32,z:66},{areas:[17,18],depth:88,move:(e,t,n)=>{e.rotation.z=n*.06*oe(t*1.7)}}],{lean:1,puffs:[290,880]})],monstertruck:[Ft(0),Wt(1,-140),Ei([785,1005],620,730,[{areas:[3],box:!0,depth:70,under:[10,11],dark:!0},{areas:[4,5,6,7,8,9],box:!0,depth:120,at:[785,640],under:[10,11],ink:[0,1],move:(e,t,n)=>{e.rotation.z=n*.03*oe(t*3)}},{areas:[10,12],box:!0,pair:!0,depth:62,z:170,at:[420,790],move:gs(215)},{areas:[11,13],box:!0,pair:!0,depth:62,z:170,at:[1150,790],move:gs(215)}],{surface:"dirt",lane:0,puffs:[317,320]})],muellauto:[Ft(0),Wt(1,130),Ei([760,1005],520,795,[{areas:[3,4,6,8,9,10,11],box:!0,depth:115,cut:[13,14,15],ink:[0]},{areas:[5,7],box:!0,depth:112,at:[330,290],move:Ca(-.95)},{areas:[12],box:!0,depth:40,at:[1135,470],move:Cl},pt(13,16,[420,895],112),pt(14,17,[680,895],112),pt(15,18,[1215,895],112)],{work:El})],gueterzug:[Ft(0),Wt(1,160),...[[90,5,8],[590,14,17]].map(([e,t,n])=>Ei([e+200,1e3],480,220,[{areas:[n,n+1],box:!0,depth:84,cut:[n+2,n+3]},t===5?{areas:[5,6,7],depth:78,under:[8]}:{areas:[14,15,16],box:!0,depth:60,under:[17]},pt(n+2,n+4,[e+90,940],60,90),pt(n+3,n+5,[e+310,940],60,90)],{surface:"rail",size:1.15})),Ei([1300,1e3],480,260,[{areas:[23,24,25,26,27,28,29,30],box:!0,depth:88,cut:[31,32,33]},pt(31,34,[1170,935],65,92),pt(32,35,[1300,935],65,92),pt(33,36,[1430,935],65,92)],{surface:"rail",size:1.15,puffs:[1385,540]})],hubschrauber:[Ft(0),Wt(1,200),Wt(2,-220),Wt(3,180),{at:[787,600],move:Pl(480,260,.7,50,.62),others:[Dl(480,0),Pl(420,500,.9,110,.65),Dl(420,280)],parts:[{areas:[7,8,9,10,11,12],solid:[9,10,11,12],depth:170,under:[13,14,15,16]},{areas:[4],box:!0,pair:!0,depth:12,z:105},{areas:[5,6],box:!0,pair:!0,depth:10,z:95,under:[4]},{areas:[13,14],box:!0,depth:26,at:[787,252],move:(e,t,n)=>{e.rotation.y=n*vn(t*15),e.scale.y=1-.65*n}},{areas:[15,16],box:!0,depth:8,z:34,at:[180,340],move:(e,t,n)=>{e.rotation.z=n*vn(t*19)}}]}],schildkroete:[Ft(0),Wt(1,150),{at:[760,1040],move:wl(1,300,380,.45,0,.75),parts:[{areas:[3,7,8,9,10,11,12,13],solid:[7,8,9,10,11,12,13],depth:220,under:[6,14,15]},{areas:[6,16,17],solid:[6],depth:85,at:[1040,800],ink:[0],black:[0],under:[7,8],move:(e,t,n)=>{e.rotation.z=n*.12*oe(t*1.7),e.position.x-=n*90*pi(oe(t*.7)*3-2)}},{areas:[14],depth:50,z:120,at:[530,870],ink:[1],move:ps(0)},{areas:[15],depth:50,z:120,at:[810,870],ink:[2],move:ps(si)},{areas:[4],depth:50,z:-120,at:[405,860],under:[14,8],move:ps(si)},{areas:[5],depth:50,z:-120,at:[925,860],under:[15,8],move:ps(0)}]}],pinguin:[Ft(0),{at:[770,1100],move:(e,t,n,i)=>{e.position.set(i.x+n*260*oe(t*.7),i.y,-n*200),e.rotation.set(0,n*.7*Rn(t*.7)*Math.min(1,t),n*.13*oe(t*5)*Math.min(1,t)),e.scale.setScalar(1-.12*n)},parts:[{areas:[8,9,10,11,12,13,14,15,16,17,18],solid:[8,13,16,17,18],depth:200,black:[0,1],under:[6,7]},{areas:[4],depth:45,z:60,under:[8],move:(e,t,n)=>{e.position.y+=n*45*Math.max(0,oe(t*5))*Math.min(1,t)}},{areas:[5],depth:45,z:60,under:[8],move:(e,t,n)=>{e.position.y+=n*45*Math.max(0,-oe(t*5))*Math.min(1,t)}},{areas:[6],depth:32,at:[545,590],under:[8],move:(e,t,n)=>{e.rotation.z=-n*(.4+.35*oe(t*5))*Math.min(1,t)}},{areas:[7],depth:32,at:[995,590],under:[8],move:(e,t,n)=>{e.rotation.z=n*(.4+.35*oe(t*5))*Math.min(1,t)}}]},Xt([19],45,(e,t,n,i)=>{let s=Math.max(0,t%3-1)/2;e.position.set(i.x,i.y+n*1300*s*(1-s),150*n),e.rotation.z=n*vn(2*si*pi(s))},{black:[2],stay:!0})],eule:[{...Xt([0],110,xp,{stay:!0,glow:!0}),light:!0},...pn(1,5).map((e)=>Xt([e],22,ms(.8+e*.2),{stay:!0})),{at:[800,660],move:(e,t,n,i)=>{let s=t*.8,r=Math.min(1,t);e.position.set(i.x+n*420*oe(s),i.y+n*r*(90+60*oe(s*2)+22*oe(t*7)),-n*350*(1-Rn(s))),e.rotation.set(0,n*.8*oe(s),-n*.25*Rn(s)*r),e.scale.setScalar(1-.25*n)},parts:[{areas:[11,12,13,14,15,16,17,18,19],solid:[11,17],depth:170,ink:[0,1],black:[0,1]},{areas:[9],depth:34,z:-10,at:[590,560],under:[11],move:(e,t,n)=>{e.rotation.z=-n*(.8+.7*oe(t*7))*Math.min(1,t)}},{areas:[10],depth:34,z:-10,at:[1010,560],under:[11],move:(e,t,n)=>{e.rotation.z=n*(.8+.7*oe(t*7))*Math.min(1,t)}}]}],roboter:[Ft(0),Xt([1],40,ms(1.4),{stay:!0}),{at:[800,1090],move:(e,t,n,i)=>{e.position.set(i.x+n*200*oe(t*.8),i.y,-n*250),e.rotation.y=n*.7*oe(t*1.3)},parts:[{areas:[13,14,19,20,21,22,23],box:!0,depth:120,ink:[1],under:[15]},{areas:[3,4,15,16,17,18,24,25],box:!0,depth:105,at:[800,480],ink:[0],black:[0,1],move:(e,t,n)=>{let i=Math.floor(t/1.2),s=pi(t%1.2/.35),r=[0,.7,0,-.7,0,2*si];e.rotation.y=n*vn(r[i%6]%(2*si)+(r[(i+1)%6]-r[i%6]%(2*si))*s)}},{areas:[5,6],box:!0,depth:50,at:[450,600],under:[14],move:(e,t,n)=>{e.rotation.x=n*1.1*oe(t*4)*Math.min(1,t)}},{areas:[7,8],box:!0,depth:50,at:[1150,600],under:[14],move:(e,t,n)=>{e.rotation.x=-n*1.1*oe(t*4)*Math.min(1,t)}},{areas:[9,11],box:!0,depth:60,at:[665,880],under:[14],move:(e,t,n)=>{e.rotation.x=-n*.4*oe(t*4)*Math.min(1,t)}},{areas:[10,12],box:!0,depth:60,at:[935,880],under:[14],move:(e,t,n)=>{e.rotation.x=n*.4*oe(t*4)*Math.min(1,t)}}]}],marienkaefer:[Xt([1,2,3,4,5,6,7,8],40,Lu(.6),{pivot:[270,260]}),{at:[800,660],move:(e,t,n,i)=>{e.position.set(i.x+n*330*oe(t*.8),i.y+n*(150*oe(t*1.3)+12*oe(t*19)),-n*420*Math.min(1,t)),e.rotation.set(-n*.6,n*.35*oe(t*.8),-n*.45*oe(t*.8+.4))},parts:[{areas:[9,10,19,20],depth:90,z:-20,ink:[0,1,2,3,4],black:[0,1,2,3],under:[11,12],dark:!0},{areas:[11,13,14,15],depth:85,z:30,at:[800,350],move:(e,t,n)=>{let i=Math.min(1,t)*n;e.rotation.z=-i*(.55+.12*oe(t*24)),e.rotation.y=-i*.35}},{areas:[12,16,17,18],depth:85,z:30,at:[800,350],move:(e,t,n)=>{let i=Math.min(1,t)*n;e.rotation.z=i*(.55+.12*oe(t*24)),e.rotation.y=i*.35}}]}],krake:[{at:[800,560],move:(e,t,n,i)=>{e.position.set(i.x+n*160*oe(t*.7),i.y+n*(50+80*oe(t*1.8)),-n*250),e.rotation.y=n*.6*oe(t*.9)},parts:[{areas:[7,8,9,10,11,12,13,14],depth:190,ink:[0],black:[0,1],move:(e,t,n)=>{let i=n*.07*oe(t*3.6);e.scale.x=1+i,e.scale.y=1-i}},...[[1,600,640,1],[2,660,665,1],[3,750,670,1],[4,1e3,640,-1],[5,940,665,-1],[6,850,670,-1]].map(([e,t,n,i],s)=>({areas:[e],depth:48,z:-20,at:[t,n],under:[7],move:(r,a,o)=>{r.rotation.z=o*i*.28*oe(a*3.6-s%3*.7)*Math.min(1,a),r.rotation.y=o*.3*oe(a*2+s)}}))]},...pn(15,19).map((e)=>Xt([e],30,Iu(90+e*37%70,60),{stay:!0}))],rakete:[Xt([0,1,2,3],110,Ci(.3,.8)),Xt([4,5],80,Ll,{solid:[4]}),...pn(6,11).map((e)=>Xt([e],24,ms(1.2+e*.17))),{at:[800,620],move:(e,t,n,i)=>{Iu(1,720)(e,420*t*t/(t+1),n,i),e.position.x=i.x,e.rotation.y=n*vn(t*1.4)},others:[(e,t,n,i)=>{let s=t*1.1*Math.min(1,t/2);e.position.set(i.x+n*520*(Rn(s)-1)*.9+n*450,i.y*(1-n)+n*330*oe(s),-n*900),e.rotation.z=n*vn(s),e.rotation.y=0,e.scale.setScalar(1-.35*n)},(e,t,n,i)=>{let r=(1700+700*t*t/(t+1.5))%3400-1700;e.position.set(i.x+n*r*.6,i.y+n*r*.8,-n*300),e.rotation.z=-n*.6435,e.scale.setScalar(1-.3*n)}],parts:[{areas:[12,13],depth:110,at:[800,935],move:(e,t,n)=>{e.scale.y=1+n*((wt.fire??0)+.18*oe(t*23)+.12*oe(t*37))}},{areas:[14,15],depth:26,z:-4},{areas:[14],depth:26,pair:!0,at:[800,800],move:(e,t,n)=>{e.rotation.y=n*e.userData.side*si/2}},{areas:pn(16,20),depth:185,ink:[0]}]}],boot:[Ft(0),Wt(1,-170),{at:[795,960],move:Il(300,14,.07),others:[Il(420,26,.16),Il(220,40,.24),Il(560,12,.05)],parts:[{areas:pn(2,11),solid:[2,7,8,9,10,11],depth:110,cut:[12,13]}]},Xt([12,13],40,(e,t,n)=>{e.scale.y=1+n*.06*oe(t*2)},{pivot:[800,1200],stay:!0})],blume:[{at:[800,1080],move:Ci(.08,1.6),parts:[{areas:[1,2,3],depth:24,ink:[0,1]},{areas:pn(4,12),solid:[12],depth:80,z:30,at:[800,400],ink:[2],black:[0,1],move:(e,t,n)=>{e.rotation.z=n*.5*oe(t*1.6),e.rotation.y=n*.4*oe(t*.9)}}]},Xt([13,14],60,Ci(.18,2.1,1),{solid:[14],pivot:[235,1090]}),Xt(pn(15,18),55,wl(-1,420,420,1.5,120,1),{ink:[3],black:[2]})],eis:[{light:!0,stay:!0,at:[300,300],move:Mp,parts:[{areas:[0],depth:80,glow:!0,move:bp},{areas:pn(1,8),under:[10,12,15,16],depth:22,glow:!0,move:Sp}]},{at:[790,1090],move:_s(80,3.2,1.1),ground:[1096,260],parts:[{areas:[9],depth:26,z:-70,at:[950,480],under:[11]},{areas:[10],depth:170,at:[610,440],under:[12,13,15,16],move:Al(0)},{areas:[11],depth:170,at:[970,440],under:[12,13,15,16],move:Al(1)},{areas:[12,13],depth:185,z:26,at:[790,300],under:[14,15,16],move:Al(2)},{areas:[14],depth:58,z:26,at:[790,85],ink:[0],move:Al(3)},{areas:[15,19,20,21],depth:290},{areas:[16],depth:300,z:0},{areas:[17],depth:40},{areas:[18],depth:200}]},{at:[1370,1090],move:_s(120,4.1,.9),ground:[1096,130],parts:[{areas:[23,24,25],depth:128}]}],schneemann:[{at:[1325,1050],move:ms(1),parts:[{areas:pn(1,5),depth:90}]},{at:[700,1130],move:_s(70,3,.8),parts:[{areas:[6,7,9,10,15,16,17,18],depth:170,ink:[0,1]},{areas:[8,11,12,13,14],depth:110,z:40,at:[700,480],ink:[2],black:[0,1],move:Ll}]},{at:[225,1040],move:_s(110,4.3,1),parts:[{areas:[19,20,21],depth:75}]}],formen:[Xt([0,1,2],150,ms(1)),Xt([3,4],110,ms(-1.2)),Xt([5,6],90,Lu(.9)),Xt([7,8],90,ms(1.3)),Xt([9,10],120,xp),Xt(pn(11,17),70,Lu(-.8),{pivot:[1300,860]})]},uM=[_s(90,3,.8),ms(1.1),Ci(.35,2.4),_s(60,4,1.2),Ll],Ep=(e,t)=>{let n=[...uM,...vp];return n[(t+e*3)%n.length]};var yn=(e)=>Math.round(e*10)/10;function N(e,t,n,i=n,s=0){let r=s*Math.PI/180,a=yn(Math.cos(r)*n),o=yn(Math.sin(r)*n);return`M${yn(e-a)} ${yn(t-o)}A${n} ${i} ${s} 1 1 ${yn(e+a)} ${yn(t+o)}A${n} ${i} ${s} 1 1 ${yn(e-a)} ${yn(t-o)}Z`}var ne=(e,t,n,i,s=0)=>s?`M${e+s} ${t}h${n-2*s}a${s} ${s} 0 0 1 ${s} ${s}v${i-2*s}a${s} ${s} 0 0 1 ${-s} ${s}h${2*s-n}a${s} ${s} 0 0 1 ${-s} ${-s}v${2*s-i}a${s} ${s} 0 0 1 ${s} ${-s}Z`:`M${e} ${t}h${n}v${i}h${-n}Z`;function un(e,t,n,i=.5,s=5){return Array.from({length:s*2},(r,a)=>{let o=-Math.PI/2+a*Math.PI/s,l=a%2?n*i:n;return`${a?"L":"M"}${yn(e+Math.cos(o)*l)} ${yn(t+Math.sin(o)*l)}`}).join("")+"Z"}var js=(e,t,n)=>`M${e} ${t+n}C${e-n*1.7} ${t-n*.1} ${e-n} ${t-n*1.2} ${e} ${t-n*.4}C${e+n} ${t-n*1.2} ${e+n*1.7} ${t-n*.1} ${e} ${t+n}Z`;function Ip(e,t,n,i,s,r){let a=n*Math.PI/180,o=s-i,l=(c,h)=>`${yn(e+Math.cos(a)*(i+o*c)-Math.sin(a)*r*h)} ${yn(t+Math.sin(a)*(i+o*c)+Math.cos(a)*r*h)}`;return`M${l(0,0)}C${l(0,.75)} ${l(.12,1)} ${l(.35,.95)}C${l(.6,.85)} ${l(.98,.65)} ${l(1,0)}C${l(.98,-.65)} ${l(.6,-.85)} ${l(.35,-.95)}C${l(.12,-1)} ${l(0,-.75)} ${l(0,0)}Z`}var dM=8,Ot=(e,t,n)=>N(e,t,yn(n*.84))+Br(dM,(i)=>Ip(e,t,i+22.5,n*1.08,n*1.6,n*.21)).join(""),qt=(e,t,n)=>`M${e-1.5*n} ${t+.6*n}a${.6*n} ${.6*n} 0 0 1 ${.1*n} ${-1.2*n}a${.9*n} ${.9*n} 0 0 1 ${1.7*n} ${-.4*n}a${.75*n} ${.75*n} 0 0 1 ${1.1*n} ${1.6*n}Z`,Br=(e,t)=>Array.from({length:e},(n,i)=>t(i*360/e)),Nl=(e,t,n,i)=>[yn(e+Math.cos(i*Math.PI/180)*n),yn(t+Math.sin(i*Math.PI/180)*n)],fM=(e)=>e.replace(/(-?[\d.]+) (-?[\d.]+)/g,(t,n,i)=>`${1600-Number(n)} ${i}`),In=(e,t,n,...i)=>[...i.map((s)=>N(s,e,t)),...i.map((s)=>N(s,e,n))],Cp=["M560 590C430 640 330 620 280 540C250 490 190 520 200 580C220 720 420 780 620 690Z","M600 640C540 780 440 850 330 840C270 835 260 900 320 920C480 960 660 860 720 690Z","M700 660C690 820 640 920 560 980C510 1020 560 1080 620 1050C740 990 800 850 800 680Z"],pM=(e,t,n,i)=>e.replace(/(-?[\d.]+) (-?[\d.]+)/g,(s,r,a)=>`${yn(t+Number(r)*i)} ${yn(n+Number(a)*i)}`),Pu=(e,t,n)=>[N(e+20*n,t-185*n,46*n),...["M-300 -70C-300 -130 -250 -145 -190 -150L-70 -155C-30 -165 0 -170 30 -165L110 -165C200 -150 290 -120 325 -75C335 -50 320 -35 295 -35L-280 -35C-295 -40 -300 -50 -300 -70Z","M-345 -245L-195 -245L-195 -205L-225 -205L-220 -145L-265 -140L-272 -205L-345 -205Z","M250 -60L370 -60L370 -22L250 -22Z","M-90 -95L240 -95L275 -62L-90 -62Z"].map((i)=>pM(i,e,t,n)),N(e-60*n,t-112*n,32*n),...In(t-66*n,66*n,30*n,e-190*n,e+185*n)],Rp=(e)=>[ne(e,730,400,170,14),ne(e+385,860,95,26,8),...In(940,60,26,e+90,e+310)],Ii={leer:{name:"Leeres Blatt",areas:[]},"leer-2":{name:"Zweites leeres Blatt",areas:[]},bagger:{name:"Bagger",areas:[Ot(210,200,100),"M0 1015C400 985 900 1035 1600 1000V1200H0Z","M1270 1012C1300 900 1370 850 1430 850S1560 920 1590 1002Z",ne(220,880,640,150,75),N(305,955,46),N(540,955,46),N(775,955,46),ne(430,835,220,50,10),"M230 620H510V840H200V660C200 635 210 620 230 620Z",ne(270,530,48,95,8),"M500 420H690L760 640V840H500Z","M535 462H668L718 630V690H535Z","M755 745H860V840H755Z","M775 805L985 330C1000 295 1045 285 1075 315L1100 345L1045 400L1022 388L855 830Z","M1005 330L1078 298L1218 745L1150 778Z","M1130 752L1235 728C1268 800 1255 885 1190 925L1025 905L1058 862L1112 850Z",N(812,802,24),N(1043,346,22),N(1184,756,20)],ink:["M235 690H470M235 740H470M235 790H470","M1025 905L1000 930M1080 912L1062 940M1135 919L1122 947"]},radlader:{name:"Radlader",areas:[Ot(1370,210,105),qt(330,200,80),"M0 1005H1600V1200H0Z","M250 620H560V870H240C215 870 205 850 205 820V670C205 635 220 620 250 620Z","M540 400H810V870H540Z",ne(510,350,330,55,18),ne(578,440,196,210,12),"M790 690H985V870H790Z","M850 690L1160 835L1130 905L820 760Z","M1115 790L1185 765L1215 925H1420L1395 990H1160C1110 935 1095 860 1115 790Z",...In(870,138,62,370,880),ne(290,530,44,95,8)],ink:["M240 690H480M240 735H460"]},kipper:{name:"Kipplaster",areas:[Ot(200,190,95),qt(1330,210,85),"M0 1005H1600V1200H0Z",ne(230,810,1150,70,10),"M250 490C330 380 440 330 520 350C600 280 720 300 770 350C860 340 930 410 960 490Z","M170 480H1020L965 800H320Z","M370 540H430L470 745H415Z","M590 540H650V745H590Z","M820 540H880L845 745H790Z","M1050 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1050Z","M1090 512H1225C1245 512 1255 522 1265 545L1310 655H1090Z",N(1368,765,25,32),...In(895,112,48,400,665,1225)],ink:["M1090 710H1150"]},mischer:{name:"Betonmischer",areas:[Ot(1400,190,95),qt(330,170,75),"M0 1005H1600V1200H0Z",ne(200,810,1180,70,10),"M205 610L262 635L165 800L105 770Z",ne(850,690,90,125),"M300 700H400V815H300Z","M245 570C235 500 285 440 360 430L740 318C860 300 960 400 960 540S880 775 770 765L400 745C315 735 255 660 245 570Z","M470 398L560 371C640 500 650 640 600 756L515 751C560 630 550 510 470 398Z","M700 330L775 316C875 450 885 640 800 764L725 761C795 620 795 470 700 330Z","M170 370H330L300 490H215Z","M1050 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1050Z","M1090 512H1225C1245 512 1255 522 1265 545L1310 655H1090Z",N(1368,765,25,32),...In(895,112,48,380,640,1225)],ink:["M1090 710H1150"]},kran:{name:"Kran",areas:[Ot(1400,130,80),qt(260,640,85),"M0 1010C400 980 1000 1030 1600 1000V1200H0Z",ne(520,940,300,90,12),ne(620,330,100,612),"M635 250L670 90L705 250Z","M250 250H1500L1470 330H250Z",ne(270,328,150,140,10),ne(722,328,125,130,14),ne(752,352,72,62,8),ne(1130,690,210,180,8),"M1165 640H1305L1290 692H1180Z",ne(1040,880,400,145),ne(1090,920,80,105),ne(1240,920,130,60)],ink:["M620 440L720 540L620 640L720 740L620 840L720 940M620 540H720M620 640H720M620 740H720M620 840H720","M340 330L420 250L500 330L580 250L660 330L740 250L820 330L900 250L980 330L1060 250L1140 330L1220 250L1300 330L1380 250L1450 330M670 90L1200 250M670 90L330 250","M1235 330V640","M1130 750H1340M1130 810H1340M1200 690V750M1270 750V810M1200 810V870"]},walze:{name:"Straßenwalze",areas:[Ot(220,190,95),qt(1280,230,90),"M0 1005H1600V1200H0Z",ne(400,360,36,290),ne(720,360,36,260),ne(340,310,470,62,22),"M480 480C480 460 540 460 545 480L560 580H650V650H480Z","M300 640H700L770 590H1000C1040 590 1060 620 1060 660V860H300Z",ne(820,640,180,90,10),...In(850,155,68,430),N(1100,835,172),N(1100,835,110),N(1100,835,44),ne(1010,490,40,105,8)],ink:["M850 640V730M890 640V730M930 640V730M970 640V730","M640 560L690 510M665 485L715 535"]},traktor:{name:"Traktor",areas:[Ot(1370,200,110),"M0 760C300 640 600 740 900 690S1400 640 1600 720V1010H0Z","M0 1005H1600V1200H0Z","M420 330H740L770 600V820H400V560Z",ne(370,280,420,58,20),"M455 375H700L722 590H440Z","M755 560H1170C1220 560 1245 590 1245 640V820H755Z",ne(1190,620,56,150,8),ne(1010,400,42,162,8),N(1140,620,26),"M830 640H1080V730H830Z",N(470,800,208),N(1120,885,122),N(470,800,105),N(1120,885,55),N(470,800,34)],ink:["M870 640V730M920 640V730M970 640V730M1020 640V730"]},feuerwehr:{name:"Feuerwehrauto",areas:[qt(320,180,80),Ot(1390,180,90),"M0 1005H1600V1200H0Z","M160 390H1060V460H160Z","M150 480H1020V880H150Z",ne(200,530,220,200,10),ne(460,530,220,200,10),ne(720,530,220,200,10),ne(150,770,870,56),"M1010 480H1290C1330 480 1350 500 1365 540L1410 700V880H1010Z","M1050 525H1160V680H1050Z","M1195 525H1285C1305 525 1315 535 1322 555L1362 680H1195Z","M1130 480V440C1130 415 1230 415 1230 440V480Z",N(1372,770,26,32),...In(890,118,50,370,1190)],ink:["M230 390V460M300 390V460M370 390V460M440 390V460M510 390V460M580 390V460M650 390V460M720 390V460M790 390V460M860 390V460M930 390V460M1000 390V460","M200 580H420M200 630H420M200 680H420M460 580H680M460 630H680M460 680H680M720 580H940M720 630H940M720 680H940"]},zug:{name:"Dampflok",areas:[Ot(1400,190,100),"M0 800C300 690 700 780 1000 740S1400 700 1600 780V1000H0Z",ne(-20,1e3,1640,44),"M0 1044H1600V1200H0Z","M1010 330H1150L1115 520H1045Z","M780 520C780 430 900 430 900 520Z",ne(540,510,680,270,60),ne(660,510,50,270),ne(950,510,50,270),ne(250,330,320,450),ne(205,270,410,66,24),ne(310,390,200,170,14),ne(230,775,1020,80,10),"M1240 790H1320L1420 985H1240Z",N(1225,645,34,62),...In(870,130,58,400,700),...In(910,90,38,960,1155)],ink:["M1275 800V985M1320 830V985M1365 890V985"]},flugzeug:{name:"Flugzeug",areas:[Ot(220,210,110),qt(1330,260,95),qt(330,960,95),qt(1180,1030,80),"M330 560L200 330H320L500 540Z","M240 560C360 510 700 480 1000 480C1220 480 1380 540 1400 620C1390 700 1220 740 1000 740C700 740 380 700 240 560Z","M1180 497C1290 515 1370 560 1396 605H1230C1200 605 1180 590 1180 560Z","M270 575L150 640H290L420 620Z",N(560,595,34),N(690,590,34),N(820,587,34),N(950,586,34),N(1080,588,34),"M940 650L640 900H780L1090 660Z",N(1405,620,32),N(1418,510,22,85),N(1418,730,22,85)],ink:["M1250 690C1290 690 1320 675 1335 655"]},rennwagen:{name:"Rennwagen",areas:[Ot(230,200,100),qt(1290,230,95),"M0 1005H1600V1200H0Z",N(740,610,92),"M752 560H824C838 590 838 625 826 652H752Z","M170 830C170 740 230 700 330 695L560 680C620 660 690 650 760 655L900 660C1100 690 1300 750 1450 850C1465 880 1450 910 1420 910H230C190 910 170 880 170 830Z","M90 500H380V575H325L335 700H240L230 575H90Z",ne(1310,880,220,54,16),"M620 790H1240C1300 810 1350 835 1385 862H620Z",N(500,790,66),"M900 662C1000 675 1090 700 1170 735L960 740Z",...In(865,140,64,335,1130)],ink:["M485 770L505 752V828"]},rennen:{name:"Autorennen",areas:[Ot(1440,120,75),qt(230,130,60),ne(0,290,1600,130),ne(0,420,1600,780),"M610 60H630V330H610Z","M630 65C690 40 740 95 800 70V190C740 215 690 160 630 185Z","M1060 60H1080V330H1060Z","M1080 65C1140 40 1190 95 1250 70V190C1190 215 1140 160 1080 185Z",...Pu(430,670,1),...Pu(1110,880,1.05),...Pu(480,1130,1.1)]},polizei:{name:"Polizeiauto",areas:[Ot(230,200,100),qt(1280,200,90),"M0 1005H1600V1200H0Z",ne(660,385,80,60,12),ne(745,385,80,60,12),"M170 880C160 770 190 700 310 680L450 650L590 475C610 450 640 435 680 435H920C965 435 1000 450 1030 480L1200 655C1340 670 1430 715 1440 880Z","M530 640L640 500C650 488 665 482 680 482H755V640Z","M800 640V482H915C945 482 970 490 990 510L1120 640Z","M168 770H1425C1436 800 1440 840 1440 880H170C166 840 164 800 168 770Z",un(780,715,48),N(1375,740,34,26),N(205,740,22,34),...In(880,126,56,440,1170)],ink:["M778 482V860","M830 690H890"]},krankenwagen:{name:"Krankenwagen",areas:[Ot(220,170,90),qt(1340,220,85),"M0 1005H1600V1200H0Z",ne(800,285,130,70,14),"M150 370C150 350 160 340 180 340H980V880H150Z","M980 450H1190C1235 450 1260 470 1280 510L1355 675C1405 690 1425 715 1425 765V880H980Z","M1030 500H1180C1205 500 1220 510 1230 532L1290 665H1030Z",ne(150,740,830,60),"M530 420H620V505H705V595H620V680H530V595H445V505H530Z",ne(220,420,150,130,16),ne(770,420,150,130,16),N(1380,775,26,32),...In(885,122,54,400,1180)],ink:["M1030 725H1090"]},bus:{name:"Bus",areas:[Ot(200,160,85),qt(1290,160,75),"M0 1005H1600V1200H0Z","M130 380C130 330 160 300 210 300H1340C1400 300 1430 330 1440 390L1470 700V880H130Z",ne(190,370,190,190,20),ne(415,370,190,190,20),ne(640,370,190,190,20),ne(865,370,190,190,20),ne(1100,370,140,470,16),"M1285 370H1385L1412 610H1285Z","M130 640H1100V720H130Z",N(1430,780,26,34),N(150,790,20,34),...In(885,122,54,420,930)],ink:["M1170 370V840"]},motorrad:{name:"Motorrad",areas:[Ot(230,200,100),qt(1330,210,85),"M0 1005H1600V1200H0Z",N(380,850,155),N(1210,850,155),N(380,850,88),N(1210,850,88),"M970 540L1020 520L1240 845L1190 865Z",ne(300,860,470,50,22),"M480 690L960 640L900 850L780 930H640L540 850L390 870L370 830Z",N(740,800,82),"M270 640C330 600 440 620 560 660H680L660 730H440C360 730 300 700 270 640Z","M640 660C680 560 830 530 950 570L1000 660L900 730H700Z",N(1050,600,52),"M560 660C520 520 580 400 690 365L790 400C810 490 770 580 690 665Z","M700 430L765 410L880 500L1000 490L1005 540L865 560L715 500Z","M560 640H700L830 740L780 900H850V940H700V900L725 765L570 725Z",N(745,280,102),"M765 230H845C856 265 855 300 842 335H765Z"]},monstertruck:{name:"Monstertruck",areas:[Ot(210,180,95),qt(1360,190,80),"M0 1005H1600V1200H0Z",ne(330,640,900,70,16),"M150 460C150 440 165 430 185 430H590L690 270C700 255 715 250 735 250H960C985 250 1000 260 1015 280L1130 435C1290 445 1420 480 1430 560V660H150Z","M655 430L735 300H825V430Z","M870 430V300H950L1045 430Z","M180 600C300 480 360 600 470 510C520 600 640 480 720 560C800 500 900 520 1040 560C900 590 800 640 700 610C600 650 500 610 420 630C330 610 260 640 180 600Z",N(1390,560,28,34),ne(300,330,34,100),...In(790,215,96,420,1150)],ink:["M850 450V640","M890 480H940"]},muellauto:{name:"Müllauto",areas:[Ot(1410,190,90),qt(1130,170,65),"M0 1005H1600V1200H0Z",ne(200,810,1180,70,10),"M330 330C330 290 360 270 400 270H980V810H330Z","M330 290L330 810H170L110 730V480L230 330C260 300 290 290 330 290Z",ne(395,340,520,70,12),"M150 520L270 480V640H150Z",js(655,590,100),"M1020 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1020Z","M1070 512H1225C1245 512 1255 522 1265 545L1310 655H1070Z",N(1368,765,25,32),ne(1090,420,90,50,12),...In(895,112,48,420,680,1215)],ink:["M1070 710H1130"]},gueterzug:{name:"Güterzug",areas:[Ot(230,180,95),qt(800,210,90),"M0 700C260 560 500 640 800 600S1300 540 1600 640V1000H0Z",ne(-20,1e3,1640,44),"M0 1044H1600V1200H0Z",N(170,700,72),N(290,680,84),N(410,700,70),...Rp(90),ne(610,560,110,200,10),ne(735,600,110,160,10),ne(860,540,110,220,10),...Rp(590),"M1340 560H1430L1415 690H1355Z",ne(1240,670,260,200,44),ne(1090,510,180,370),ne(1065,460,230,60,22),ne(1125,565,110,110,12),ne(1080,855,440,44,10),"M1490 890H1540L1590 985H1500Z",N(1498,750,24,40),...In(935,65,28,1170,1300,1430)]},hubschrauber:{name:"Hubschrauber",areas:[Ot(1400,190,95),qt(1e3,120,60),qt(1280,1010,95),qt(300,1050,75),ne(420,880,720,40,20),ne(560,800,34,90),ne(920,800,34,90),ne(765,270,44,120),"M620 500L160 440L130 330H210L280 420L700 430Z","M480 600C480 450 620 380 800 380C1000 380 1130 480 1150 640C1160 760 1060 820 900 820H700C560 820 480 730 480 600Z","M880 440C1010 450 1090 530 1100 650H880Z",ne(620,470,190,160,24),"M500 690H1140C1120 730 1100 755 1070 775H545C525 750 510 725 500 690Z","M300 230H1275C1295 230 1295 275 1275 275H300C280 275 280 230 300 230Z",N(787,252,40),"M155 330L175 200C185 190 200 195 200 210L190 335L215 470C210 485 195 485 185 475Z",N(180,340,26)]},schildkroete:{name:"Schildkröte",areas:[Ot(1370,200,105),qt(300,220,85),"M0 1000C300 970 900 1020 1600 985V1200H0Z","M190 830L60 880L200 900Z",ne(330,830,150,200,60),ne(850,830,150,200,60),"M1000 780C1060 640 1090 520 1220 500C1360 490 1430 580 1410 680C1390 780 1260 800 1190 800C1150 860 1080 900 1000 890Z","M170 860C180 580 380 390 620 390S1060 580 1070 860Z","M140 830H1100C1130 830 1130 910 1100 910H140C110 910 110 830 140 830Z","M530 480H710L780 620L710 760H530L460 620Z","M480 455L500 485L425 620H255C300 540 380 480 480 455Z","M760 455L740 485L815 620H985C940 540 860 480 760 455Z","M425 655L500 790V820H200C205 760 220 700 240 655Z","M815 655L740 790V820H1040C1035 760 1020 700 1000 655Z",ne(450,850,160,210,60),ne(730,850,160,210,60),N(1280,600,42),N(1210,690,28,20)],ink:["M1290 710C1330 720 1360 710 1385 690","M490 1030V1055M530 1035V1058M570 1030V1055","M770 1030V1055M810 1035V1058M850 1030V1055"],black:[N(1292,602,20)]},pinguin:{name:"Pinguin",areas:[Ot(270,220,95),"M0 960C300 900 600 980 900 940S1400 910 1600 960V1200H0Z","M1130 940L1240 620L1330 740L1420 560L1560 930Z","M1175 810L1240 620L1310 713L1270 780L1230 750Z",N(650,1085,125,48),N(890,1085,125,48),"M530 560C420 620 350 760 380 880C450 860 530 780 560 700Z","M1010 560C1120 620 1190 760 1160 880C1090 860 1010 780 980 700Z","M770 200C930 200 1010 310 1010 450C1060 560 1080 700 1060 850C1040 1010 930 1080 770 1080S500 1010 480 850C460 700 480 560 530 450C530 310 610 200 770 200Z","M770 560C900 560 970 680 960 830C950 970 880 1040 770 1040S590 970 580 830C570 680 640 560 770 560Z","M770 345C800 270 940 280 940 400C940 490 860 520 770 520S600 490 600 400C600 280 740 270 770 345Z",N(695,385,40,46),N(845,385,40,46),"M700 445H840L770 515Z","M530 510C650 570 890 570 1010 510L1030 590C880 650 660 650 510 590Z","M870 590L960 565L1010 790L910 810Z","M590 260C600 130 680 90 770 90S940 130 950 260Z",ne(560,230,420,66,32),N(770,80,48),"M120 1090C200 1000 330 1000 400 1080L460 1030V1150L400 1105C330 1180 200 1175 120 1090Z"],black:[N(702,392,19),N(838,392,19),N(190,1075,12)]},eule:{name:"Eule",areas:[N(1350,230,130),un(230,180,55),un(480,100,38),un(1130,110,34),un(1480,520,40),un(150,560,36),"M-20 960C400 920 1000 980 1620 930V1030C1000 1070 400 1020 -20 1050Z","M1250 940C1290 820 1400 780 1500 800C1480 900 1390 960 1250 940Z","M150 1040C180 1130 280 1170 380 1140C350 1060 260 1020 150 1040Z","M560 520C400 540 280 700 330 920C450 900 560 820 610 700Z","M1040 520C1200 540 1320 700 1270 920C1150 900 1040 820 990 700Z","M800 270C900 270 980 240 1060 150C1100 260 1080 340 1070 420C1130 600 1100 940 800 960C500 940 470 600 530 420C520 340 500 260 540 150C620 240 700 270 800 270Z","M800 600C920 600 980 700 960 800C940 890 880 930 800 930S660 890 640 800C620 700 680 600 800 600Z",N(670,440,130),N(930,440,130),N(670,440,78),N(930,440,78),"M750 510H850L800 620Z",N(690,960,70,34),N(910,960,70,34)],ink:["M710 700C730 730 770 730 790 700C810 730 850 730 870 700","M700 790C725 820 770 820 795 790C815 820 865 820 890 790"],black:[N(680,445,38),N(920,445,38)]},roboter:{name:"Roboter",areas:[Ot(230,230,110),un(1370,250,95),"M0 1030H1600V1200H0Z",ne(785,90,30,130),N(800,85,46),"M500 560H410C350 560 320 600 320 650V790H400V670C400 650 410 640 430 640H500Z",N(360,830,68),"M1100 560H1190C1250 560 1280 600 1280 650V790H1200V670C1200 650 1190 640 1170 640H1100Z",N(1240,830,68),ne(610,880,110,160),ne(880,880,110,160),ne(560,1010,190,80,34),ne(850,1010,190,80,34),ne(740,460,120,80),ne(490,520,620,380,50),ne(580,200,440,280,60),N(700,320,62),N(900,320,62),ne(690,405,220,42,16),ne(560,590,250,170,24),N(900,640,44),N(1010,640,44),js(955,770,58),ne(560,800,250,50,20),ne(535,280,46,120,12),ne(1019,280,46,120,12)],ink:["M745 405V447M800 405V447M855 405V447","M590 690L640 640L690 710L740 630L780 680"],black:[N(705,325,26),N(895,325,26)]},marienkaefer:{name:"Marienkäfer",areas:["M0 1040C300 960 600 1080 900 1010S1400 980 1600 1040V1200H0Z",N(270,260,70),...Br(6,(e)=>N(...Nl(270,260,105,e),52)),N(270,260,58),N(800,660,300,330),"M620 380C600 230 700 170 800 170S1000 230 980 380C900 330 700 330 620 380Z","M795 345C520 350 430 580 470 760C510 920 680 1000 795 1000Z","M805 345C1080 350 1170 580 1130 760C1090 920 920 1000 805 1000Z",N(650,500,58),N(570,700,58),N(700,850,58),N(950,500,58),N(1030,700,58),N(900,850,58),N(725,265,34,42),N(875,265,34,42)],ink:["M730 180C710 110 660 80 610 80","M870 180C890 110 940 80 990 80","M750 325C775 345 825 345 850 325","M490 540L360 480L310 510M462 700H320L280 740M520 850L400 920L390 970","M1110 540L1240 480L1290 510M1138 700H1280L1320 740M1080 850L1200 920L1210 970"],black:[N(610,80,16),N(990,80,16),N(730,272,15),N(870,272,15)]},krake:{name:"Krake",areas:["M0 1090C300 1040 600 1120 900 1080S1400 1050 1600 1100V1200H0Z",...Cp,...Cp.map(fM),"M800 150C1020 150 1110 320 1080 510C1065 640 1000 710 800 710S535 640 520 510C490 320 580 150 800 150Z",N(690,430,72,84),N(910,430,72,84),N(620,560,36,24),N(980,560,36,24),N(700,260,38),N(810,225,28),N(900,280,34),N(180,330,44),N(260,200,28),N(1410,300,48),N(1330,170,26),N(1450,160,20)],ink:["M730 580C760 630 840 630 870 580"],black:[N(700,445,32),N(900,445,32)]},fisch:{name:"Fisch",areas:["M0 1040C260 960 460 1090 800 1030S1340 970 1600 1050V1200H0Z","M180 1090C120 960 240 900 180 760C300 880 220 960 270 1090Z","M1390 1090C1330 950 1450 860 1400 700C1530 850 1440 950 1490 1090Z","M1080 600C1220 470 1330 380 1430 350C1390 500 1390 700 1430 850C1330 820 1220 730 1080 600Z","M560 370C640 220 860 190 990 260C950 330 960 390 1000 450Z","M640 820C680 930 800 970 890 930C860 870 870 830 900 780Z","M240 600C360 360 640 310 840 370C980 410 1100 510 1170 600C1100 690 980 790 840 830C640 890 360 840 240 600Z","M800 361C850 520 850 680 800 841L840 830C980 790 1100 690 1170 600C1100 510 980 410 840 370Z","M960 420C1000 540 1000 660 960 780C1050 730 1120 670 1170 600C1120 530 1050 470 960 420Z","M240 600C290 500 360 440 440 400C530 520 530 690 440 800C360 760 290 700 240 600Z","M590 610C660 520 760 540 780 620C760 710 660 720 590 610Z",N(385,545,48),N(190,330,42),N(270,210,30),N(160,130,22),N(1240,180,34),N(1330,100,22)],ink:["M262 640C310 670 350 668 385 640"],black:[N(375,548,20)]},schmetterling:{name:"Schmetterling",areas:["M780 560C700 300 430 90 220 180C60 260 160 600 400 640C560 660 700 620 780 560Z","M820 560C900 300 1170 90 1380 180C1540 260 1440 600 1200 640C1040 660 900 620 820 560Z","M780 610C640 620 380 700 340 880C310 1060 520 1120 640 1020C730 940 780 760 780 610Z","M820 610C960 620 1220 700 1260 880C1290 1060 1080 1120 960 1020C870 940 820 760 820 610Z",N(360,350,105,90,30),N(1240,350,105,90,-30),N(570,470,70,50,35),N(1030,470,70,50,-35),js(520,880,75),js(1080,880,75),N(660,740,44),N(940,740,44),"M800 440C860 440 862 560 852 700C842 860 826 980 800 1010C774 980 758 860 748 700C738 560 740 440 800 440Z","M752 600H848L853 700H747Z","M753 800H847L836 890H764Z",N(800,380,88)],ink:["M760 304C740 200 690 140 620 130","M840 304C860 200 910 140 980 130","M762 405C785 435 815 435 838 405"],black:[N(618,130,17),N(982,130,17),N(768,365,12),N(832,365,12)]},katze:{name:"Katze",areas:["M0 1000H1600V1200H0Z","M1060 960C1300 1000 1440 860 1390 690C1360 590 1250 600 1260 690C1275 790 1200 850 1040 820Z","M560 1080C500 880 580 660 800 660S1100 880 1040 1080Z",N(800,930,130,150),"M480 430C440 270 450 150 480 100C580 130 660 200 700 270Z","M1120 430C1160 270 1150 150 1120 100C1020 130 940 200 900 270Z","M520 330C505 250 505 200 515 170C570 195 610 235 635 275Z","M1080 330C1095 250 1095 200 1085 170C1030 195 990 235 965 275Z","M800 220C1010 220 1150 340 1150 490C1150 650 1000 750 800 750S450 650 450 490C450 340 590 220 800 220Z","M750 223C770 290 780 320 800 350C820 320 830 290 850 223Z",N(650,460,62,72),N(950,460,62,72),"M755 555H845C845 595 820 610 800 615C780 610 755 595 755 555Z",N(660,1080,110,62),N(940,1080,110,62),N(250,990,120),"M150 925C220 950 300 1020 330 1080L275 1107C250 1040 190 980 130 985Z"],ink:["M800 615V650C780 690 720 690 700 655M800 650C820 690 880 690 900 655","M600 590L400 560M600 625L410 650M1000 590L1200 560M1000 625L1190 650","M630 1060V1100M690 1060V1100M910 1060V1100M970 1060V1100"],black:[N(655,468,26,44),N(945,468,26,44)]},dino:{name:"Dinosaurier",areas:[Ot(1330,210,100),"M0 960C300 880 620 940 900 930S1400 880 1600 950V1200H0Z","M560 620L590 480L690 560Z","M680 560L740 410L830 520Z","M820 520L910 390L980 520Z","M970 520L1080 430L1110 570Z","M1100 570L1210 520L1210 660Z",ne(620,820,120,250,40),ne(980,820,120,250,40),"M330 220C430 190 530 250 530 360C530 500 540 560 600 580C760 480 1000 480 1130 610C1220 700 1330 790 1500 770C1420 900 1240 930 1120 890C960 960 720 960 580 880C430 800 390 660 390 480C300 500 190 470 180 390C170 300 250 240 330 220Z","M610 860C740 930 960 930 1090 860C1020 800 960 780 850 780S690 800 610 860Z",ne(500,830,130,260,40),ne(860,840,130,250,40),N(720,650,52),N(870,620,60),N(1010,690,48),N(375,310,38),"M170 1130C120 1010 150 930 210 860C270 930 300 1010 250 1130Z"],ink:["M205 415C260 435 310 430 350 405","M210 900V1130","M530 1060V1090M565 1060V1090M600 1060V1090","M890 1060V1090M925 1060V1090M960 1060V1090"],black:[N(368,314,17),N(228,335,8)]},haus:{name:"Haus",areas:[Ot(1390,200,110),qt(330,220,90),"M0 900C360 820 700 880 1000 860S1420 840 1600 900V1200H0Z",ne(1e3,230,100,240),ne(480,540,700,480),"M400 560L830 200L1260 560Z",N(830,420,62),ne(740,720,180,300,20),ne(550,640,140,150),ne(970,640,140,150),ne(225,780,70,260),"M260 380C400 380 440 520 400 600C470 700 400 830 260 830S50 700 120 600C80 520 120 380 260 380Z",N(190,600,34),N(310,540,34),N(290,710,34),"M740 1020H920L1010 1200H650Z",...Br(5,(e)=>N(...Nl(1370,960,48,e),34)),N(1370,960,30)],ink:["M620 640V790M550 715H690M1040 640V790M970 715H1110","M1370 1042V1160M1370 1120C1400 1080 1430 1080 1450 1090C1440 1120 1410 1140 1370 1120"],black:[N(885,870,13)]},auto:{name:"Auto",areas:[Ot(230,220,100),qt(1150,210,100),"M0 760C260 560 520 720 760 700S1300 560 1600 740V900H0Z",ne(0,900,1600,300),ne(120,1060,220,40),ne(520,1060,220,40),ne(920,1060,220,40),ne(1320,1060,220,40),"M420 640L560 400C575 375 600 360 640 360H960C1000 360 1020 375 1040 400L1180 640Z","M510 630L620 440H770V630Z","M820 630V440H970L1080 630Z","M240 880C220 740 260 650 400 630H1180C1310 650 1390 700 1390 880Z","M240 880H1390V800H236Z",N(1330,735,40,46),N(275,735,26,42),N(500,890,130),N(1130,890,130),un(500,890,78),un(1130,890,78),un(700,725,52)],ink:["M795 640V800","M850 700H910"]},rakete:{name:"Rakete",areas:[N(280,290,150),N(230,240,34),N(340,330,44),N(250,370,24),N(1330,850,130),"M1130 905C1090 870 1180 820 1330 790S1590 770 1560 820S1480 890 1330 920S1160 940 1130 905Z",un(1240,230,80),un(1450,440,48),un(200,720,56),un(420,1010,70),un(1130,1080,44),un(560,140,40),"M700 940C640 1040 720 1090 800 1180C880 1090 960 1040 900 940Z","M745 940C720 1000 760 1040 800 1090C840 1040 880 1000 855 940Z","M640 640C520 700 480 820 490 960L680 890Z","M960 640C1080 700 1120 820 1110 960L920 890Z","M800 90C960 230 1000 420 980 620C970 740 940 850 900 930H700C660 850 630 740 620 620C600 420 640 230 800 90Z","M800 90C880 160 930 245 957 330H643C670 245 720 160 800 90Z",N(800,480,95),N(800,480,62),"M622 660H978C972 710 962 750 950 790H650C638 750 628 710 622 660Z"],ink:["M800 830V930"]},boot:{name:"Segelboot",areas:[Ot(240,230,115),qt(1280,250,95),"M770 150V760H730V150Z","M790 180C1010 330 1130 520 1160 740H790Z","M710 270C560 400 460 560 430 740H710Z","M790 560H1109C1130 610 1150 670 1160 740H790Z","M750 60L890 110L750 160Z","M300 790H1290C1250 930 1160 1010 1080 1040H500C410 1010 330 930 300 790Z","M300 790H1290C1280 825 1268 855 1254 880H334C318 855 308 825 300 790Z",N(560,955,40),N(790,955,40),N(1020,955,40),"M0 980C130 920 200 920 320 980S520 1040 640 980S840 920 960 980S1160 1040 1280 980S1480 920 1600 980V1200H0Z","M0 1100C130 1050 200 1050 320 1100S520 1150 640 1100S840 1050 960 1100S1160 1150 1280 1100S1480 1050 1600 1100V1200H0Z"],ink:["M1240 520C1280 470 1320 470 1350 510C1380 470 1420 470 1460 520"]},blume:{name:"Blume",areas:["M0 1030C300 950 700 1010 1000 990S1400 960 1600 1030V1200H0Z","M780 640H820C830 800 830 950 825 1080H775C770 950 770 800 780 640Z","M780 930C660 760 480 760 380 800C440 940 620 1010 780 930Z","M820 860C940 690 1120 690 1220 730C1160 870 980 940 820 860Z",...Br(8,(e)=>N(...Nl(800,400,205,e),125,82,e)),N(800,400,125),"M210 1090C190 980 200 900 230 850H260C250 920 250 1000 260 1090Z","M120 700C160 720 190 710 235 640C280 710 310 720 350 700C370 830 320 880 235 880S100 830 120 700Z",N(1370,560,92,60,-20),N(1350,490,70,42,60),N(1290,580,46),"M1370 505L1420 525L1405 620L1350 615Z"],ink:["M770 920C650 850 540 820 450 820","M830 850C950 780 1060 750 1150 750","M765 430C785 455 815 455 835 430","M1262 545C1240 510 1220 505 1200 510M1285 535C1275 500 1260 485 1240 480"],black:[N(762,385,13),N(838,385,13),N(1278,575,8)]},eis:{name:"Eisbecher",areas:[N(300,300,110),...Br(8,(e)=>Ip(300,300,e+22.5,141,210,27)),"M1010 60L1080 85L960 480L890 460Z",N(610,440,175),N(970,440,175),N(790,300,185),"M605 300C610 150 700 100 790 100S970 150 975 300C955 350 915 350 900 305C885 380 825 380 805 315C785 370 725 370 710 310C690 350 625 350 605 300Z",N(790,85,58),"M400 520H1180C1160 740 1020 850 790 850S420 740 400 520Z","M370 480H1210V560H370Z","M750 845H830V1010H750Z","M560 1090C580 1020 690 1000 790 1000S1000 1020 1020 1090Z",js(790,690,70),N(600,660,34),N(980,660,34),ne(0,1090,1600,110),"M1240 1090C1230 1000 1290 950 1370 950S1510 1000 1500 1090Z","M1240 1020C1210 930 1300 860 1370 860S1530 930 1500 1020C1470 1050 1440 1050 1420 1020C1400 1050 1340 1050 1320 1020C1300 1050 1270 1050 1240 1020Z",N(1370,840,34)],ink:["M795 32C800 0 830 -10 860 -10"]},schneemann:{name:"Schneemann",areas:["M0 940C300 860 600 930 900 910S1350 880 1600 940V1200H0Z",ne(1290,900,70,150),"M1325 480L1530 920H1120Z","M1325 330L1490 680H1160Z","M1325 200L1440 450H1210Z",un(1325,190,56),N(700,910,245,225),N(700,600,180,165),N(700,370,135),"M560 470C650 520 750 520 840 470L860 540C750 590 650 590 540 540Z","M780 545L870 520L920 720L830 740Z","M590 110H810V270H590Z","M590 215H810V270H590Z",ne(520,260,360,48,20),"M700 370L870 405L700 425Z",N(700,640,22),N(700,720,22),N(700,850,26),N(700,960,26),ne(130,850,190,190),"M205 850H245V1040H205Z","M225 850C160 850 130 790 170 770S225 810 225 850C225 810 240 750 280 770S290 850 225 850Z"],ink:["M545 560L350 420M430 478L410 390M430 478L340 480","M865 560L1060 430M975 487L1000 400M975 487L1065 495","M640 440C670 475 730 475 750 450"],black:[N(652,350,15),N(748,350,15)]},formen:{name:"Formen",areas:[N(300,310,200),N(300,310,125),N(300,310,55),ne(600,110,400,400,40),ne(700,210,200,200,24),un(1300,320,230),un(1300,325,105),"M300 640L530 1060H70Z","M300 800L400 990H200Z",js(800,860,210),js(800,850,95),...Br(6,(e)=>N(...Nl(1300,860,135,e),85)),N(1300,860,70)]}};var Fu=xt/2-1005,mM=.33,Lp=5600,Du=2050,Nu=520;function Uu(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"));let s=new ss(i);return s.colorSpace=Hs,s.anisotropy=8,s}var mn=(e,t,n,i,s,r)=>{e.fillStyle=t,e.fillRect(n,i,s,r)},gM={road(e){mn(e,"#50545e",0,0,256,256),mn(e,"#f4f1e8",10,0,8,256),mn(e,"#f4f1e8",238,0,8,256),mn(e,"#f4f1e8",124,50,8,156)},race(e){mn(e,"#474b55",0,0,256,256);for(let t of[0,238])for(let n=0;n<4;n++)mn(e,n%2?"#f7f4ec":"#d8322c",t,n*64,18,64);for(let t of[88,164])mn(e,"#c9ccd2",t,70,4,116)},dirt(e){mn(e,"#b98a5a",0,0,256,256),mn(e,"#a27547",40,0,52,256),mn(e,"#a27547",164,0,52,256);for(let t=0;t<40;t++)mn(e,t%2?"#cda274":"#94683d",t*71%250,t*113%250,6,6)},rail(e){mn(e,"#a89c8e",0,0,256,256);for(let t=0;t<60;t++)mn(e,t%2?"#bdb2a5":"#8f8478",t*71%250,t*113%250,8,8);for(let t=0;t<4;t++)mn(e,"#7a5233",14,16+t*64,228,30);for(let t of[52,192])mn(e,"#59606b",t,0,12,256),mn(e,"#dfe4ea",t+3,0,5,256)}};class Ou{track;group=new zt;grow=[];fade=[];bare;constructor(e,t,n,i,s=!1){this.track=e;this.group.position.y=Fu,this.ground(n,i),this.bare=s;let r=t==="rail"?e.width*.68:e.width,a=Math.max(1,Math.round(e.len/r));if(s){this.trees(r),this.group.traverse((c)=>{c.frustumCulled=!1});return}let o=Uu(256,256,gM[t]);o.wrapS=o.wrapT=Uo,this.layer(new bt(this.ribbon(r,a),new Dt({map:o,side:xn,specular:526344})),2);let l=this.sides(r);if(l)this.layer(new bt(l,new Dt({color:e.bank?10254930:12173e3,side:xn,specular:0})),1);if(t==="race")this.line(r);if(!e.bank)this.pillars(r);this.trees(r),this.group.traverse((c)=>{c.frustumCulled=!1})}layer(e,t){let n=e.material;n.transparent=!0,e.renderOrder=t-10,e.receiveShadow=!0,this.fade.push(n),this.group.add(e)}ground(e,[t,n,i,s]){let r=Uu(i,s,(o)=>{o.drawImage(e,t,n,i,s,0,0,i,s);let l=o.getImageData(0,0,i,s).data,c=0,h=0;for(let u=0;u<l.length;u+=164)if(h++,Math.min(l[u],l[u+1],l[u+2])>238)c++;if(c>h*.75)o.globalCompositeOperation="multiply",mn(o,"#a9d67c",0,0,i,s)});r.wrapS=r.wrapT=Oo,r.repeat.set(Lp/i,(Du+Nu)/s/1.4);let a=new bt(new Si(Lp,Du+Nu),new Dt({map:r,specular:0}));a.rotation.x=-Math.PI/2,a.position.z=(Nu-Du)/2,this.layer(a,0)}edges(e){let t=this.track.points,n=t.length-1;return t.map((i,s)=>{let r=t[s<n?s+1:this.track.loop?1:n],a=t[s>0?s-1:this.track.loop?n-1:0],o=r.x-a.x,l=r.z-a.z,c=Math.hypot(o,l)*2/e;return{l:[i.x+l/c,i.z-o/c],r:[i.x-l/c,i.z+o/c],h:i.h+2}})}ribbon(e,t){let n=[],i=[],s=[],r=[],a=this.edges(e);return a.forEach(({l:o,r:l,h:c},h)=>{if(n.push(o[0],c,o[1],l[0],c,l[1]),i.push(0,h/(a.length-1)*t,1,h/(a.length-1)*t),s.push(0,1,0,0,1,0),h){let u=h*2;r.push(u-2,u-1,u,u-1,u+1,u)}}),Pp(n,s,r,i)}sides(e){let t=[],n=[],i=[],s=this.edges(e),{bank:r}=this.track;for(let a of["l","r"])s.forEach((o,l)=>{let c=s[l+1];if(!c||Math.max(o.h,c.h)<5)return;let h=t.length/3,u=(d)=>r?0:Math.max(0,d-34);t.push(o[a][0],o.h-1,o[a][1],c[a][0],c.h-1,c[a][1],o[a][0],u(o.h),o[a][1],c[a][0],u(c.h),c[a][1]);for(let d=0;d<4;d++)n.push(0,.3,.95);i.push(h,h+2,h+1,h+1,h+2,h+3)});return t.length?Pp(t,n,i):null}line(e){let t=Uu(256,64,(r)=>{for(let a=0;a<32;a++)mn(r,(a+(a>>4))%2?"#1d1f25":"#ffffff",a%16*16,(a>>4)*32,16,32)}),n=this.track.pose(this.track.start+330,40),i=new bt(new Si(e*.86,e*.2),new Dt({map:t,specular:0})),s=new zt;i.rotation.set(-Math.PI/2,0,Math.PI/2),this.layer(i,3),s.position.set(n.x,n.h+5,n.z),s.rotation.y=n.yaw,s.add(i),this.group.add(s)}pillars(e){let{points:t}=this.track,n=t.filter((i)=>i.h>90);for(let i=8;i<n.length;i+=14){let s=n[i];if(t.some((l)=>l.h<20&&Math.hypot(l.x-s.x,l.z-s.z)<e*.78))continue;let r=new zt,a=new bt(new qn(34,s.h-30,e*.6),new Dt({color:10725813}));a.castShadow=a.receiveShadow=!0,a.position.y=(s.h-30)/2,r.add(a),r.position.set(s.x,0,s.z);let o=this.track.pose(t.indexOf(s)/(t.length-1)*this.track.len,40);r.rotation.y=o.yaw,this.grow.push(r),this.group.add(r)}}trees(e){let t=new as(1,1,9),n=new Zn(1,1,1,7),i=new Dt({color:9067060}),s=[3119692,5747007,2064984].map((r)=>new Dt({color:r,specular:0}));for(let r=0;r<46;r++){let a=(r*.618034%1-.5)*3900,o=-230-r*.754878%1*1700,l=130+r*37%90;if(this.bare?o>-760:this.track.points.some((u)=>Math.hypot(u.x-a,u.z-o)<e/2+95||u.z<o&&o-u.z<230&&Math.abs(u.x-a)<60))continue;let c=new zt,h=(u,d,m,_,y)=>{let p=new bt(u,d);p.scale.set(m,_,m),p.position.y=y,p.castShadow=!0,c.add(p)};h(n,i,l*.08,l*.4,l*.2),h(t,s[r%3],l*.36,l*.65,l*.6),h(t,s[r%3],l*.26,l*.5,l*.92),c.position.set(a,0,o),this.grow.push(c),this.group.add(c)}}frame(e,t){this.group.rotation.x=mM*e;for(let n of this.fade)n.opacity=Math.min(1,e*1.6);this.grow.forEach((n,i)=>{if(n.scale.setScalar(Math.max(.001,e)),n.children.length>1)n.rotation.z=.03*Math.sin(t*1.6+i)})}}function Pp(e,t,n,i){let s=new Jt;if(s.setAttribute("position",new Zt(new Float32Array(e),3)),s.setAttribute("normal",new Zt(new Float32Array(t),3)),i)s.setAttribute("uv",new Zt(new Float32Array(i),2));return s.setIndex(n),s}function Bu(e,t){let n=new bt(new ya(1,28),new qi({color:1053466,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.scale.set(e,t,1),n.position.y=4,n.renderOrder=-5,n}var Li="#fffdf7",It=192,Hu=30,_M=(e)=>[1,3,5].map((t)=>parseInt(e.slice(t,t+2),16)),zu=(e,t,n)=>`rgb(${e.map((i)=>Math.round(i+(t-i)*n)).join()})`;function xM(e){let t=(n)=>{let i=(n+e*12/Hu)%12;return Math.round(255*(.55-.43*Math.max(-1,Math.min(i-3,9-i,1))))};return[t(0),t(8),t(4)]}function ku(e,t,n,i){for(let s of[-It,0,It])for(let r of[-It,0,It])e.save(),e.translate(t+s,n+r),i(),e.restore()}function vM(e,t){let n=document.createElement("canvas");n.width=n.height=It;let i=n.getContext("2d"),s=zu(t,255,.5),r=zu(t,0,.24),a=zu(t,0,0),o=20+e,l=()=>(o=o*16807%2147483647)/2147483647;if(i.fillStyle=a,e!==1)i.fillRect(0,0,It,It);i.lineCap="round";let c=(h,u)=>{let d=It/h;for(let m=0;m<h*h;m++){let _=Math.floor(m/h);ku(i,(m%h+(_%2?.75:.25))*d,(_+.5)*d,()=>u(m))}};switch(e){case 1:for(let h=0;h<It;h+=3)for(let u=0;u<It;u+=3)if(l()<.78)i.fillStyle=l()<.25?r:a,i.fillRect(u,h,3,3);break;case 2:for(let h=0;h<620;h++){i.fillStyle=["#fff",s,r][Math.floor(l()*3)];let u=l()*It,d=l()*It,m=2+l()*4,_=l()*3;ku(i,u,d,()=>{i.rotate(_),i.fillRect(-m/2,-m/2,m,m)})}break;case 3:i.fillStyle=s,c(4,()=>{i.beginPath(),i.arc(0,0,13,0,7),i.fill()});break;case 4:i.strokeStyle=s,i.lineWidth=17,i.lineCap="butt";for(let h=-It;h<=It*2;h+=It/4)i.beginPath(),i.moveTo(h-20,-20),i.lineTo(h+It+20,It+20),i.stroke();break;case 5:i.fillStyle=s,c(4,()=>{i.beginPath();for(let h=0;h<10;h++){let u=-Math.PI/2+h*Math.PI/5,d=h%2?8:18;i.lineTo(Math.cos(u)*d,Math.sin(u)*d)}i.fill()});break;case 6:i.fillStyle=s,c(4,()=>{i.beginPath(),i.moveTo(0,15),i.bezierCurveTo(-27,-3,-14,-20,0,-7),i.bezierCurveTo(14,-20,27,-3,0,15),i.fill()});break;case 7:{let h=It/6;for(let u=0;u<36;u++)if((u+Math.floor(u/6))%2)i.fillStyle=s,i.fillRect(u%6*h,Math.floor(u/6)*h,h,h);break}case 8:i.strokeStyle=s,i.lineWidth=11;for(let h=0;h<=It;h+=It/4){i.beginPath();for(let u=-12;u<=It+12;u+=4)i.lineTo(u,h+Math.sin(u/It*Math.PI*4)*11);i.stroke()}break;case 9:i.lineWidth=3;for(let h=0;h<520;h++){i.strokeStyle=[s,r,a][h%3];let u=l()*It,d=l()*It,m=l()*12-6;ku(i,u,d,()=>{i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(m/3,12,m,22),i.stroke()})}break;case 10:{let h=It/6,u=It/3;i.fillStyle=s;for(let d=0;d<6;d++){i.fillRect(0,d*h,It,5);for(let m=0;m<3;m++)i.fillRect(m*u+(d%2?u/2:0),d*h,5,h)}break}case 11:{let h=It/4;i.lineWidth=5,i.strokeStyle=s;for(let u=9;u>=-1;u--)for(let d=-1;d<=4;d++)i.beginPath(),i.arc((d+(u&1?1:.5))*h,u*h/2,h/2,0,Math.PI),i.fillStyle=u&1?a:r,i.fill(),i.stroke();break}}return n}var Dp=new Map;function Gu(e,t,n=0){let i=`${e}/${t}/${t===Gn?n:0}`,s=Dp.get(i);if(!s)Dp.set(i,s=vM(e,t===Gn?xM(n):_M(Ki[t])));return s}var Np=new Map;function Up(e,t,n,i=0){if(t===oi)return Li;let s=`${t}/${n}/${n===Gn?i:0}`,r=Np.get(s);if(!r)Np.set(s,r=e.createPattern(Gu(t,n,i),"repeat"));return r}var yM=640,MM=12;class Qs{name;size;loop;bank;points;len;start;width;constructor(e,t,n,i,s=!0,r=[0,0]){this.name=e;this.size=t;this.loop=n;this.bank=s;let a=new ba(i.map(([h,u,d])=>new U(h,d??0,u)),n);a.arcLengthDivisions=2e3,this.len=a.getLength();let o=Math.round(this.len/MM);this.points=a.getSpacedPoints(o).map((h)=>({x:h.x,h:Math.max(0,h.y),z:h.z})),this.width=yM*t;let l=0,c=1/0;for(let h=0;h<o;h++){let u=this.points[h],d=Math.hypot(u.x-r[0],u.z-r[1]);if(d<c&&this.points[h+1].x>u.x)c=d,l=h}this.start=l*this.len/o}at(e){let t=this.points.length-1,n=(this.loop?(e%this.len+this.len)%this.len:e)/this.len*t,i=Math.max(0,Math.min(t-1,Math.floor(n))),s=this.points[i],r=this.points[i+1],a=n-i;return{x:s.x+(r.x-s.x)*a,h:s.h+(r.h-s.h)*a,z:s.z+(r.z-s.z)*a}}pose(e,t,n=0){let i=this.loop?e:(e%this.len+this.len)%this.len,s=this.at(i-t/2),r=this.at(i+t/2),a=this.at(i),o=r.x-s.x,l=r.z-s.z,c=Math.hypot(o,l),h=Math.atan2((r.x-a.x)*(a.z-s.z)-(r.z-a.z)*(a.x-s.x),(r.x-a.x)*(a.x-s.x)+(r.z-a.z)*(a.z-s.z));return{x:(s.x+r.x)/4+a.x/2-l/c*n,h:(s.h+r.h)/2,z:(s.z+r.z)/4+a.z/2+o/c*n,yaw:Math.atan2(-l,o),pitch:Math.atan2(r.h-s.h,c),bend:h/(t/2)}}}var Fp=(e,t)=>Array.from({length:e},(n,i)=>t(i*2*Math.PI/e)),{sin:er,cos:zr,abs:Vu,PI:Ia}=Math,Op=(e,t,n,i)=>Array.from({length:9},(s,r)=>[e+i*n*er(r*Ia/8),t-n*zr(r*Ia/8)]),Ul=[new Qs("Rundkurs",.5,!0,Fp(24,(e)=>[800*Math.sign(er(e))*Vu(er(e))**.8,-640+540*Math.sign(zr(e))*Vu(zr(e))**.8])),new Qs("S-Kurve",.52,!1,[[-1700,-500],[-1100,-560],[-650,-250],[-150,-130],[350,-420],[700,-900],[1200,-1e3],[1800,-850]]),new Qs("Acht mit Brücke",.42,!0,Fp(40,(e)=>{let t=Vu(e-Ia);return[870*er(e),-560-410*er(2*e),t<1.2?168*(1+zr(t/1.2*Ia)):0]}),!1,[-400,-210]),new Qs("Serpentinen",.43,!1,[[-1900,-1650],[-1200,-1650],[-300,-1650],[300,-1650],...Op(620,-1265,385,1),[200,-880],[-200,-880],...Op(-560,-495,385,-1),[-150,-110],[500,-110],[1e3,-110],[1500,-110]]),new Qs("Hügel",.52,!1,Array.from({length:17},(e,t)=>{let n=-1600+t*200,i=Math.max(-1,Math.min(1,n/1e3));return[n,-420-160*zr(n/700),125*(1+zr(i*Ia))]})),new Qs("Weite Kurve",.6,!1,[[-2e3,-1500],[-1600,-1080],[-1050,-620],[-500,-300],[0,-170],[500,-230],[1050,-520],[1600,-960],[2050,-1450]])],bM=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function SM(e,t,n){if(t.work){let s=e.len/t.speed,r=t.work+s,a=n%r;return{dist:(Math.floor(n/r)+bM((a-t.work)/s))*e.len,job:Math.min(a,t.work)}}let i=n<1.4?n*n/2.8:n-.7;return{dist:t.speed*i+(t.chase===void 0?0:130*(er(n*.8+t.chase)-er(t.chase))*Math.min(1,n/3)),job:0}}function Bp(e,t,n,i,s,r){let a=t.size*(n.size??1),{dist:o,job:l}=SM(t,n,i),c=t.pose(t.start+r.x*a+o,n.base*a,n.surface==="rail"?0:(n.lane??1)*t.width/4);return e.rotation.order="YZX",e.position.set(r.x+s*(c.x-r.x),r.y+s*(c.h+4-r.y),s*c.z),e.rotation.set(-s*(n.lean??0)*Math.max(-.0022,Math.min(.0022,c.bend))*300,s*c.yaw,s*c.pitch),e.scale.setScalar(1+s*(a-1)),{way:o/a,job:l}}var{sin:La,cos:Ol,PI:xs}=Math,et=6,zp=35,Pa=9,kp="#2f2c36",ze=Math.ceil(vt/et),Et=Math.ceil(xt/et),wM=30,TM=14;function gn(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n.getContext("2d",{willReadFrequently:e<=ze})}function Hr(e){let t=gn(ze,Et),n=new Uint8Array(ze*Et);t.scale(1/et,1/et),e(t);let i=t.getImageData(0,0,ze,Et).data,s=ze,r=Et,a=0,o=0;for(let l=0;l<n.length;l++)if(n[l]=i[l*4+3]){let c=l%ze,h=(l-c)/ze;if(c<s)s=c;if(c>a)a=c;if(h<r)r=h;o=h}return{alpha:n,x:s,y:r,w:a-s+1,h:o-r+1}}var kr=6;function Hp(e,t,n,i,s){let r=i*s,a=new Float32Array(r),o=new Float32Array(r).fill(kr*kr),l=new Float32Array(r),c=new Float32Array(r);for(let d=0;d<s;d++)for(let m=0;m<i;m++){let _=m+t,y=d+n;a[d*i+m]=(_>=0&&y>=0&&_<ze&&y<Et?e[y*ze+_]:0)-127.5}let h=(d,m,_,y)=>{let p=_-d,f=y-m,v=p*p+f*f||1e-9,x=Math.min(i-1,Math.floor(Math.max(d,_))+kr),M=Math.min(s-1,Math.floor(Math.max(m,y))+kr);for(let T=Math.max(0,Math.ceil(Math.min(m,y))-kr);T<=M;T++)for(let A=Math.max(0,Math.ceil(Math.min(d,_))-kr);A<=x;A++){let g=Math.max(0,Math.min(1,((A-d)*p+(T-m)*f)/v)),b=d+g*p,E=m+g*f,L=(A-b)**2+(T-E)**2,R=T*i+A;if(L<o[R])o[R]=L,l[R]=b,c[R]=E}},u=[];for(let d=0;d<s-1;d++)for(let m=0;m<i-1;m++){let _=d*i+m,y=a[_],p=a[_+1],f=a[_+i+1],v=a[_+i];if(y>0===p>0&&p>0===f>0&&f>0===v>0)continue;if(u.length=0,y>0!==p>0)u.push(m+y/(y-p),d);if(p>0!==f>0)u.push(m+1,d+p/(p-f));if(f>0!==v>0)u.push(m+v/(v-f),d+1);if(v>0!==y>0)u.push(m,d+y/(y-v));for(let x=0;x+3<u.length;x+=4)h(u[x],u[x+1],u[x+2],u[x+3])}for(let d=0;d<r;d++)o[d]=Math.sqrt(o[d])*et*(a[d]>0?1:-1);return{far:o,ex:l,ey:c}}function Wu(e,t,n,i){let s=t*n,r=new Float32Array(s),a=[],{far:o}=e,l=1e-6;for(let f=1;f<n-1;f++)for(let v=1;v<t-1;v++)if(o[f*t+v]>0)a.push(f*t+v);let c=Int32Array.from(a);for(let f=0;f<260;f++){let v=0;for(let x=0;x<c.length;x++){let M=c[x],T=1.9*((r[M-1]+r[M+1]+r[M-t]+r[M+t]+1)/4-r[M]);if(r[M]+=T,T>v)v=T}if(f>40&&v<.02)break}for(let f of r)if(f>l)l=f;let h=new Float32Array(s),u=new Uint8Array(s),d=2.2*et;for(let f of a)if(o[f]>=d)h[f]=r[f]/o[f],u[f]=1;let m=[];for(let f=1;f<n-1;f++)for(let v=1;v<t-1;v++){let x=f*t+v;if(o[x]<d&&o[x]>-3*et)m.push(x)}for(let f=0;f<8;f++){let v=[];for(let x of m){let M=0,T=0;for(let A of[x-1,x+1,x-t,x+t,x-t-1,x-t+1,x+t-1,x+t+1])if(u[A])M+=h[A],T++;if(T)v.push([x,M/T])}for(let[x,M]of v)h[x]=M,u[x]=1}for(let f of m)r[f]=o[f]*(u[f]?h[f]:Math.max(.4,r[f]/Math.max(et/2,o[f])));let _=new Float32Array(s);for(let f=0;f<s;f++)_[f]=o[f]<-3*et?-.02:Math.sign(r[f])*Math.pow(Math.abs(r[f])/l,1.24);for(let f=0;f<2;f++){let v=_;_=v.slice();for(let x of m)_[x]=(v[x]*4+v[x-1]+v[x+1]+v[x-t]+v[x+t])/8}let y={z:r,nx:new Float32Array(s),ny:new Float32Array(s),nz:new Float32Array(s).fill(1)},p=i*i;for(let f=0;f<s;f++)r[f]=o[f]>0?Math.sqrt(Math.max(0,_[f])*p):0;for(let f=1;f<n-1;f++)for(let v=1;v<t-1;v++){let x=f*t+v;if(o[x]<-1.5*et)continue;let M=(_[x+1]-_[x-1])*p/(4*et),T=(_[x+t]-_[x-t])*p/(4*et),A=Math.hypot(M,T,r[x])||1;y.nx[x]=-M/A,y.ny[x]=T/A,y.nz[x]=r[x]/A}return y}function AM(e,t,n,i,s,r){let a=t*n,o={z:new Float32Array(a),nx:new Float32Array(a),ny:new Float32Array(a),nz:new Float32Array(a).fill(1)},{far:l}=e;for(let c=1;c<n-1;c++)for(let h=1;h<t-1;h++){let u=c*t+h,d=1-Math.max(0,Math.min(1,l[u]/r));if(o.z[u]=i+(s-i)*Math.sqrt(1-d*d),!d||l[u]<-1.5*et)continue;let m=l[u+1]-l[u-1],_=l[u+t]-l[u-t],y=Math.hypot(m,_);if(y<.001)continue;let p=d*Math.min(1,y/et);o.nx[u]=-m/y*p,o.ny[u]=_/y*p,o.nz[u]=Math.sqrt(1-p*p)}return o}class Vp{x0;y0;nx;ny;px;py;pos=[];normal=[];uv=[];index=[];rough=[];constructor(e,t,n,i,s,r){this.x0=e;this.y0=t;this.nx=n;this.ny=i;this.px=s;this.py=r}add(e,{far:t,ex:n,ey:i},s,r,a){let{nx:o,ny:l,x0:c,y0:h}=this,u=new Int32Array(o*l).fill(-1),d=Boolean(Kt.border),m=(v)=>{if(u[v]>=0)return u[v];let x=v%o,M=(v-x)/o,T=e.z[v];if(t[v]<=0){if(T=s,t[v]>-1.5*et&&!d)x=n[v],M=i[v]}u[v]=this.pos.length/3;for(let A of[1,-1])this.pos.push((c+x+.5)*et-this.px,this.py-(h+M+.5)*et,T*A),this.normal.push(e.nx[v],e.ny[v],e.nz[v]*A),this.uv.push((x+.5)/o,1-(M+.5)/l);return u[v]},_=(v,x,M,T)=>{let A=m(x),g=m(M),b=m(T);v.push(A,g,b,A+1,b+1,g+1)},y=(v,x)=>{let M=v+c,T=x+h;return v>=0&&x>=0&&v<o&&x<l&&M>=0&&T>=0&&M<ze&&T<Et&&r[T*ze+M]>0&&(d||t[x*o+v]<-et)},p=(v,x,M)=>{let T=Math.min(o-1,v+M),A=Math.min(l-1,x+M),g=Boolean(a);if(a){for(let b=x;b<=A&&g;b++)for(let E=v;E<=T;E++)if(!a(b*o+E)){g=!1;break}}if(g)return!1;for(let b=x;b<=A;b++)for(let E=v;E<=T;E++)if(t[b*o+E]>0)return!0;if(r){for(let b=x-1;b<=A+1;b++)for(let E=v-1;E<=T+1;E++)if(y(E,b))return!0}return!1},f=(v,x)=>{for(let M=0;M<l-1;M+=x)for(let T=0;T<o-1;T+=x)if(p(T,M,x)){let A=Math.min(o-1,T+x),g=Math.min(l-1,M+x),b=M*o+T,E=M*o+A,L=g*o+T,R=g*o+A;if(+(t[b]>0)+ +(t[R]>0)>+(t[E]>0)+ +(t[L]>0))_(v,b,L,R),_(v,b,R,E);else _(v,b,L,E),_(v,E,L,R)}};f(this.index,1),f(this.rough,3)}geometry(){let e=new Jt;return e.setAttribute("position",new Zt(new Float32Array(this.pos),3)),e.setAttribute("normal",new Zt(new Float32Array(this.normal),3)),e.setAttribute("uv",new Zt(new Float32Array(this.uv),2)),e.setIndex(this.index),e.userData.rough=this.rough,e}}var EM=(e)=>[(e.x+e.w/2)*et,(e.y+e.h/2)*et];function CM(e,t,[n,i],s){let r=t.x-3,a=t.y-3,o=t.w+6,l=t.h+6,c=gn(o*et,l*et);if(c.translate(-r*et,-a*et),e.shape.paint(c,Pa),c.globalCompositeOperation="source-in",c.drawImage(s,0,0),e.shape.rim)c.globalCompositeOperation="darken",e.shape.rim(c),c.globalCompositeOperation="destination-in",e.shape.paint(c,Pa);if(e.shape.under)c.globalCompositeOperation="source-atop",c.fillStyle=e.shape.dark?kp:Xu(e.shape,s),e.shape.under(c);if(e.shape.trim)c.globalCompositeOperation="source-atop",c.strokeStyle=Xu(e.shape,s),e.shape.trim(c);if(RM(c,e.shape.flat),e.shape.cut)c.globalCompositeOperation=e.walls?"source-atop":"destination-out",c.fillStyle=kp,e.shape.cut(c);let h=new zt,u=new zt;u.add(h),u.userData.side=1;let d={group:u,body:h,at:{x:0,y:0},z:e.z,move:e.move,time:{value:0},bend:{value:0},k:{value:0},wave:e.wave};if(Kt.border){let R=gn(c.canvas.width,c.canvas.height);for(let B=0;B<16;B++)R.drawImage(c.canvas,Ol(B*xs/8)*Kt.border,La(B*xs/8)*Kt.border);R.globalCompositeOperation="source-in",R.fillStyle="#fffdf7",R.fillRect(0,0,R.canvas.width,R.canvas.height),c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="destination-over",c.drawImage(R.canvas,0,0)}let m=Kt.most?Math.min(Kt.most,e.depth*Kt.thick):e.depth*Kt.thick,_=new ss(c.canvas);_.colorSpace=Hs,_.anisotropy=4;let y=new Dt({map:_,alphaTest:.5,specular:e.walls?1118481:3158064,shininess:e.walls?35:48});if(e.walls&&!Kt.bevel)return yl(y,d.k),h.add(new bt(LM(r*et-n,i-a*et,o*et,l*et,e.depth),y),Gp(e.walls,e.depth,n,i,s,d.k)),d;let f=e.walls||Kt.shape!=="rund",v=Hp(f?t.alpha:Hr(e.shape.flat).alpha,r,a,o,l),x=new Vp(r,a,o,l,n,i),M=0;if(f){let R=e.walls?Math.min(Kt.bevel,m*.8):Kt.shape;M=e.walls?m-R:0,x.add(AM(v,o,l,M,m,R),v,M,t.alpha)}else if(e.shape.inner){let R=Hp(Hr(e.shape.solid).alpha,r,a,o,l),B=Wu(R,o,l,m),O=Wu(v,o,l,Math.min(m,20));x.add(O,v,0,t.alpha,(F)=>R.far[F]>0&&B.z[F]>O.z[F]+4),x.add(B,R,0)}else x.add(Wu(v,o,l,m),v,0,t.alpha);let T=x.geometry(),{time:A,bend:g}=d,b=new ss(IM(c.canvas,e.shape,[r*et,a*et]));b.colorSpace=Hs,b.anisotropy=4,y.userData.side=b;let E=Kt.edge&&Zp(Kt.edge).map((R)=>R.toFixed(4)).join(", ");y.onBeforeCompile=(R)=>{R.uniforms.time=A,R.uniforms.bend=g,R.uniforms.sideMap={value:b},R.fragmentShader=`uniform sampler2D sideMap;
varying float vFront, vNz;
`+R.fragmentShader.replace("#include <map_fragment>",`vec4 skin = mix(texture2D(sideMap, vMapUv), texture2D(map, vMapUv), smoothstep(0.80, 0.97, vFront));
`+(E?`skin.rgb = mix(texture2D(map, vMapUv).rgb, vec3(${E}), (1.0 - smoothstep(0.45, 0.62, vNz)) * vK);
`:"")+"diffuseColor *= skin;").replace("#include <opaque_fragment>",`float rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
outgoingLight *= 1.0 - `+(Kt.edge?"0.0":"0.45")+` * smoothstep(0.72, 1.0, rim) * (1.0 - smoothstep(0.80, 0.97, vFront));
#include <opaque_fragment>`),R.vertexShader=`uniform float time, bend;
varying float vFront, vNz;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vNz = abs(normal.z);
vFront = abs(dot(normalize((modelViewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz), normalize((modelViewMatrix * vec4(position, 1.0)).xyz)));
transformed.z += bend * uv.x * uv.x * sin(time * 6.0 - uv.x * 4.0);`)},yl(y,d.k,e.glow);let L=new bt(T,y);if(L.userData.glow=e.glow,h.add(L),e.walls)h.add(Gp(e.walls,M,n,i,s,d.k));return d}function RM(e,t){let n=e.canvas.width,i=e.canvas.height,s=gn(n,i),{e:r,f:a}=e.getTransform();for(let c=0;c<8;c++)s.drawImage(e.canvas,Ol(c*xs/4)*5,La(c*xs/4)*5);let o=gn(n,i),l=gn(n,i);l.translate(r,a),t(l);for(let c=0;c<8;c++)o.drawImage(l.canvas,Ol(c*xs/4)*5,La(c*xs/4)*5);s.globalCompositeOperation="destination-in",s.drawImage(o.canvas,0,0),e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="destination-over",e.drawImage(s.canvas,0,0),e.restore();for(let c of[s,o,l])c.canvas.width=c.canvas.height=0}function IM(e,t,[n,i]){let{width:s,height:r}=e,a=gn(s,r),o=gn(s,r),l=Array.from({length:8},(h,u)=>[Ol(u*xs/4),La(u*xs/4)]);a.drawImage(e,0,0),a.globalCompositeOperation="destination-in";for(let[h,u]of l)a.drawImage(e,h*18,u*18);if(t.lines)a.globalCompositeOperation="destination-out",a.translate(-n,-i),t.lines(a,14),a.setTransform(1,0,0,1,0,0);if(t.inner){let h=gn(s,r),u=gn(s,r);u.translate(-n,-i),t.solid(u);for(let[m,_]of l)h.drawImage(u.canvas,m*8,_*8);u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="destination-in";let d=gn(s,r);d.drawImage(u.canvas,0,0);for(let[m,_]of l)u.drawImage(d.canvas,m*14,_*14);h.globalCompositeOperation="destination-out",h.drawImage(u.canvas,0,0),a.globalCompositeOperation="destination-out",a.drawImage(h.canvas,0,0)}o.drawImage(a.canvas,0,0),o.globalCompositeOperation="destination-over";for(let h of[5,10,15,20,28,36])for(let[u,d]of l)o.drawImage(a.canvas,u*h,d*h);o.drawImage(e,0,0);let c=a;c.globalCompositeOperation="copy",c.drawImage(e,0,0),c.globalCompositeOperation="source-over";for(let[h,u]of l)c.drawImage(e,h*4,u*4);if(o.globalCompositeOperation="destination-in",o.drawImage(c.canvas,0,0),t.lines)c.globalCompositeOperation="copy",c.fillStyle="rgba(0,0,0,0)",c.fillRect(0,0,s,r),c.globalCompositeOperation="source-over",c.translate(-n,-i),t.lines(c,Pa+2),c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-in",c.drawImage(e,0,0),o.globalCompositeOperation="source-over",o.drawImage(c.canvas,0,0);return a.canvas.width=a.canvas.height=0,o.canvas}function LM(e,t,n,i,s){let r=new Jt,a=(o)=>[e,t,o,e+n,t,o,e,t-i,o,e+n,t-i,o];return r.setAttribute("position",new Zt(new Float32Array([...a(s),...a(-s)]),3)),r.setAttribute("normal",new Zt(new Float32Array([...Array(4).fill([0,0,1]),...Array(4).fill([0,0,-1])].flat()),3)),r.setAttribute("uv",new Zt(new Float32Array([0,1,1,1,0,0,1,0,0,1,1,1,0,0,1,0]),2)),r.setIndex([0,2,1,1,2,3,4,5,6,5,7,6]),r}var Wp=(e)=>Math.abs(e[0]-38)+Math.abs(e[1]-34)+Math.abs(e[2]-43)<26,Fl=null;function Xp(e){if(Fl?.picture!==e){let t=gn(ze,Et);t.drawImage(e,0,0,vt/et,xt/et),Fl={picture:e,px:e.getContext("2d").getImageData(0,0,vt,xt).data,coarse:t.getImageData(0,0,ze,Et).data}}return Fl}function Xu(e,t){let n=Hr(e.flat).alpha,i=e.under?Hr(e.under).alpha:null,{coarse:s}=Xp(t),r=new Map;for(let o=0;o<n.length;o++)if(n[o]>200&&!i?.[o]){let l=[s[o*4],s[o*4+1],s[o*4+2]];if(Wp(l))continue;let c=l[0]>>5<<6|l[1]>>5<<3|l[2]>>5,h=r.get(c);if(h)h.n++;else r.set(c,{n:1,c:l})}let a=[...r.values()].sort((o,l)=>l.n-o.n)[0];return a?`rgb(${a.c.join()})`:Li}var qp=(e)=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Zp=(e)=>[1,3,5].map((t)=>qp(parseInt(e.slice(t,t+2),16)/255));function Gp(e,t,n,i,s,r){let a=[],o=[],l=[],c=Xp(s).px,h=Kt.edge&&Zp(Kt.edge),u=(_,y,p,f)=>{if(h)return h;let v=[255,253,247];for(let x of[13,20,28,38]){let M=Math.round(_+p*x),T=Math.round(y+f*x);if(M<0||T<0||M>=vt||T>=xt)break;let A=(T*vt+M)*4;if(v=[c[A],c[A+1],c[A+2]],!Wp(v))break}return v.map((x)=>qp(x/255))};for(let _ of e){let y=document.createElementNS("http://www.w3.org/2000/svg","path");y.setAttribute("d",_);let p=y.getTotalLength(),f=Math.max(8,Math.round(p/12)),v=Array.from({length:f},(g,b)=>y.getPointAtLength(b*p/f)),x=0;v.forEach((g,b)=>{let E=v[(b+1)%f];x+=g.x*E.y-E.x*g.y});let M=x>0?1:-1,T=v.map((g,b)=>{let E=v[(b+1)%f],L=Math.hypot(E.x-g.x,E.y-g.y)||1;return[-(E.y-g.y)/L*M,(E.x-g.x)/L*M]}),A=(g,b)=>{let[E,L]=T[g],[R,B]=T[(b+f)%f];if(E*R+L*B<.75)return[-E,L];let O=Math.hypot(E+R,L+B);return[-(E+R)/O,(L+B)/O]};v.forEach((g,b)=>{let E=v[(b+1)%f],L=Math.hypot(E.x-g.x,E.y-g.y);if(L<.01)return;let R=-(E.y-g.y)/L*M,B=(E.x-g.x)/L*M,O=u((g.x+E.x)/2,(g.y+E.y)/2,R,B),F=4.5,X=g.x-R*F-n,j=i-g.y+B*F,z=E.x-R*F-n,ee=i-E.y+B*F;a.push(X,j,t,X,j,-t,z,ee,t,z,ee,t,X,j,-t,z,ee,-t);let Z=A(b,b-1),K=A(b,b+1);for(let Ee of[Z,Z,K,K,Z,K])o.push(Ee[0],Ee[1],0),l.push(...O)})}let d=new Jt;d.setAttribute("position",new Zt(new Float32Array(a),3)),d.setAttribute("normal",new Zt(new Float32Array(o),3)),d.setAttribute("color",new Zt(new Float32Array(l),3));let m=new Dt({vertexColors:!0,side:xn,specular:1118481});return m.onBeforeCompile=(_)=>{_.fragmentShader=_.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},yl(m,r),new bt(d,m)}function PM(e,t){let n=gn(128,128),i=n.createRadialGradient(64,64,12,64,64,64);for(let[r,a]of[[0,1],[.3,.72],[.55,.28],[.8,.07],[1,0]])i.addColorStop(r,`rgba(255,255,255,${a})`);n.fillStyle=i,n.fillRect(0,0,128,128);let s=new bt(new Si(t*6,t*6),new qi({map:new ss(n.canvas),color:e,transparent:!0,depthWrite:!1}));return s.renderOrder=-20,s.frustumCulled=!1,s}var $p=5;function DM(e,t,n,i){let s=(t*.7+i/$p)%1;e.position.set(e.userData.x-s*130,e.userData.y+s*120,0),e.scale.setScalar(Math.max(.001,n*Math.min(1,t)*52*Math.sin(Math.PI*Math.sqrt(s))))}function NM(e,t,n,i,s,r,a){let o=new zt,l=n.map((x)=>Hr((M)=>x.shape.paint(M,Pa))),[c,h]=e??EM(l[0]),u=[],d=[],m=[];n.forEach((x,M)=>{let T=d[M]=x.at??[c,h],A=x.on===void 0?null:m[x.on],[g,b]=x.on===void 0?[c,h]:d[x.on],E=m[M]=CM(x,l[M],T,i);if(E.at={x:T[0]-g,y:b-T[1]},(A?.group??o).add(E.group),u.push(E),!x.pair)return;let L=E.group.clone();L.userData={side:-1},(A?.group??o).add(L),u.push({...E,group:L,body:L.children[0],z:-E.z})});let _=Math.min(...l.map((x)=>x.y)),y=Math.max(...l.map((x)=>x.y+x.h));o.userData.mid=h-(_+y)/2*et;let p=s?Array.from({length:$p},()=>{let x=new bt(new Xs(1,14,10),new Dt({color:14673128}));return x.userData={x:s[0]-c,y:h-s[1]},x}):[];if(p.length)o.add(...p);let f=r&&Bu((Math.max(...l.map((x)=>x.x+x.w))-Math.min(...l.map((x)=>x.x)))*et*.5,Math.max(...n.map((x)=>x.depth+Math.abs(x.z)))*1.15);if(f)o.add(f);let v=a&&Bu(1,1);if(v)v.rotation.x=0,v.frustumCulled=!1;return o.traverse((x)=>{if(x.frustumCulled=!1,x instanceof bt&&x!==f&&x!==v)x.castShadow=x.receiveShadow=!x.userData.glow}),{group:o,home:{x:c-vt/2,y:xt/2-h-(r?Fu:0)},move:t,bits:u,puffs:p,drive:r,shade:f,blot:v,ground:a?xt/2-a[0]:0,wide:a?.[1]??0}}function UM(e,t){let n=Ii[e],i=(s,r=[])=>r.map((a)=>new Path2D(s[a]));return t.parts.map((s)=>{let r=(p)=>s.only?s.areas.map((f)=>{let[v,...x]=n.areas[f].split(/(?=M)/);return new Path2D(s.only==="first"?v:x.join(""))}):p,a=r(i(n.areas,s.areas)),o=r(i(n.areas,s.solid??s.areas)),l=i(n.ink,s.ink),c=i(n.black,s.black),h=i(n.areas,s.cut),u=i(n.areas,s.under),d=(p,f)=>{p.fillStyle=Li;for(let v of f)p.fill(v)},m=(p,f)=>{d(p,f),p.strokeStyle=Li,p.lineWidth=Pa,p.lineJoin="round";for(let v of f)p.stroke(v)},_={paint(p,f){d(p,[...a,...c]),p.strokeStyle=Li,p.lineWidth=f,p.lineJoin=p.lineCap="round";for(let v of[...a,...l])p.stroke(v)},flat:(p)=>m(p,a),solid:(p)=>m(p,o)};if(_.inner=Boolean(s.solid)&&!s.box,l.length)_.lines=(p,f)=>{p.strokeStyle=Li,p.lineWidth=f,p.lineCap="round";for(let v of l)p.stroke(v)};let y=(p,f)=>{p.strokeStyle=p.fillStyle,p.lineWidth=13;for(let v of f)p.fill(v),p.stroke(v)};if(h.length)_.cut=s.box?(p)=>y(p,h):(p)=>d(p,h);if(u.length)_.under=(p)=>y(p,u);if(_.dark=s.dark,s.bare)_.trim=(p)=>{p.lineWidth=26,p.stroke(a[0])};return{shape:_,depth:s.depth,z:s.z??0,at:s.at,wave:s.wave??0,move:s.move,pair:s.pair,on:s.on,glow:s.glow,walls:s.box?s.areas.map((p)=>n.areas[p]):void 0}})}function FM(e){let t=gn(ze,Et),n=[1,3,5].map((l)=>parseInt(Li.slice(l,l+2),16));t.drawImage(e,0,0,vt/et,xt/et);let i=t.getImageData(0,0,ze,Et).data,s=new Uint8Array(ze*Et),r=(l)=>i[l*4+3]>127?n.reduce((c,h,u)=>c+Math.abs(i[l*4+u]-h),0):0,a=(l)=>r(l)>45;for(let l=0;l<Et;l++)for(let c=0;c<ze;c++)if(a(l*ze+c))for(let h=Math.max(0,l-1);h<=Math.min(Et-1,l+1);h++)for(let u=Math.max(0,c-1);u<=Math.min(ze-1,c+1);u++)s[h*ze+u]=1;let o=[];for(let l=0;l<s.length;l++)if(s[l]){let c=[l];s[l]=0;for(let h=0;h<c.length;h++){let u=c[h],d=u%ze;for(let m of[d>0?u-1:-1,d<ze-1?u+1:-1,u-ze,u+ze])if(m>=0&&m<s.length&&s[m])s[m]=0,c.push(m)}if(c.length>=wM)o.push(c)}return o.sort((l,c)=>c.length-l.length).slice(0,TM).map((l)=>{let c=new Uint8Array(ze*Et);for(let p of l)c[p]=1;let h=new Uint8Array(ze*Et);for(let p of l){let f=p%ze,v=(p-f)/ze;for(let x=Math.max(0,v-1);x<=Math.min(Et-1,v+1);x++)for(let M=Math.max(0,f-1);M<=Math.min(ze-1,f+1);M++)h[x*ze+M]++}let u=(p)=>{let f=gn(ze,Et),v=f.createImageData(ze,Et);for(let x=0;x<h.length;x++)if(h[x])v.data.set([...n,p(x)],x*4);return f.putImageData(v,0,0),(x)=>x.drawImage(f.canvas,0,0,ze*et,Et*et)},d=u((p)=>h[p]*255/9),m=u(()=>255),_=gn(ze,Et),y=_.createImageData(ze,Et);for(let p of l){let f=p,v=!1;for(let x=-3;x<=3;x++)for(let M=-3;M<=3;M++){let T=p%ze+M,A=Math.floor(p/ze)+x,g=A*ze+T;if(T<0||A<0||T>=ze||A>=Et||!c[g]){if(Math.abs(M)<3&&Math.abs(x)<3)v=!0}else if(r(g)>r(f))f=g}if(v){for(let x of[p,p-1,p+1,p-ze,p+ze])if(x>=0&&x<c.length&&(x===p||!c[x]))y.data.set([...i.slice(f*4,f*4+3),255],x*4)}}return _.putImageData(y,0,0),{shape:{paint:d,flat:d,solid:d,wipe:m,rim:(p)=>{p.drawImage(_.canvas,0,0,ze*et,Et*et)}},depth:Math.min(130,14+Math.sqrt(l.length)*et*.22),z:0,wave:0}})}function OM(e,t){let{alpha:n}=Hr(t),i=gn(ze,Et);i.drawImage(e.canvas,0,0,ze,Et);let s=i.getImageData(0,0,ze,Et),r=s.data,a=r.slice(),o=(h,u)=>{let d=u*ze+h;return h>=0&&u>=0&&h<ze&&u<Et&&!n[d]&&a[d*4]+a[d*4+1]+a[d*4+2]<230},l=(h,u)=>!n[u*ze+h]&&(!o(h,u)||(o(h-4,u)||o(h+4,u))&&(o(h,u-4)||o(h,u+4))),c=(h,u)=>Math.abs(a[h*4]-a[u*4])+Math.abs(a[h*4+1]-a[u*4+1])+Math.abs(a[h*4+2]-a[u*4+2]);for(let h=0;h<Et;h++){let u=h*ze,d=[];for(let m=0;m<ze;m++)if(l(m,h))d.push(m);if(!d.length){if(h){for(let m=0;m<ze;m++)if(n[u+m])r.copyWithin((u+m)*4,(u+m-ze)*4,(u+m-ze)*4+3)}continue}for(let m=0;m<=d.length;m++){let _=d[m-1]??d[0],y=d[m]??d[m-1],p=m?_+1:0,f=m<d.length?y:ze;if(p>=f)continue;if(c(u+_,u+y)>60){let v=(x)=>d.filter((M)=>c(u+M,u+x)<60).length;if(v(_)<v(y))_=y;else y=_}for(let v=p;v<f;v++)if(n[u+v])for(let x=0;x<3;x++){let M=y>_?(v-_)/(y-_):0;r[(u+v)*4+x]=r[(u+_)*4+x]*(1-M)+r[(u+y)*4+x]*M}}}for(let h=0;h<n.length;h++)if(!n[h])r[h*4+3]=0;i.putImageData(s,0,0),e.drawImage(i.canvas,0,0,ze*et,Et*et)}class qu{page=gn(vt,xt);view=document.createElement("canvas");gl=null;scene=new $o;camera=new Bn(zp,vt/xt,100,6e3);ambient=new dl(16777215);sun=new Sa(16777215);fill=new Sa(16777215);halo=null;bodies=[];track=Ul[0];stage=null;show=null;props=null;from=0;stopAt=0;last=0;layers=[this.page.canvas,this.view];constructor(){this.camera.position.z=xt/2/Math.tan(zp*Math.PI/360),this.fill.position.set(0,300,1e3),this.sun.castShadow=!0;let{camera:e,mapSize:t}=this.sun.shadow;e.left=-1500,e.right=1500,e.top=1300,e.bottom=-1300,e.near=200,e.far=6e3,t.set(2048,2048),this.sun.shadow.normalBias=5,this.sun.shadow.bias=-6e-4,this.sun.shadow.radius=3,this.scene.add(this.ambient,this.sun,this.fill),this.hide()}renderer(){let e=new Tu({canvas:this.view,alpha:!0,antialias:!0,powerPreference:"high-performance"});return e.shadowMap.enabled=!0,e.shadowMap.type=No,e}sharp=2;slow=0;pace(e){if(e>200)return;if(this.slow=Math.max(0,this.slow+(e>24?1:-.5)),this.slow>45&&this.sharp>1.2)this.sharp=Math.max(1.2,this.sharp-.4),this.slow=0}warm(){if(this.from||this.gl)return;try{this.gl=this.renderer(),this.gl.setSize(64,48,!1),this.gl.render(this.scene,this.camera)}catch{}}get running(){return this.from>0&&!this.stopAt}start(e,t,n){this.clear();try{this.gl??=this.renderer()}catch{return}let i=Ap[e],s=_p[e],r=this.show=s?s[n%s.length]:null,a=i?i.map((l,c)=>({at:l.at,move:r?r.moves?.[c]??l.move:yp(l,n,c),ground:l.ground,puffs:l.puffs,drive:l.drive,pieces:UM(e,l)})):FM(t).map((l,c)=>({at:void 0,ground:void 0,puffs:void 0,drive:void 0,move:Ep(n,c),pieces:[l]}));if(!a.length)return;this.bodies=a.map((l)=>NM(l.at,l.move,l.pieces,t,l.puffs,l.drive,l.ground)),this.daylight(i?.findIndex((l)=>l.light)??-1,a.map((l)=>l.pieces),t),Fl=null;let o=a.find((l)=>l.drive)?.drive;if(this.track=Ul[(r?r.track??0:n)%Ul.length],o)this.scene.add((this.stage=new Ou(this.track,o.surface??"road",t,Tp[e]??wp,Boolean(r?.own))).group);for(let l of this.bodies)if((l.drive?this.stage.group:this.scene).add(l.group),l.blot)this.scene.add(l.blot);if(r?.props){let l=new zt;(o?this.stage.group:this.scene).add(l),this.props={group:l,frame:r.props({figures:this.bodies.map((c)=>c.group),homes:this.bodies.map((c)=>c.home),place:l})}}this.page.drawImage(t,0,0);for(let l of a)for(let c of l.pieces)(c.shape.wipe??c.shape.paint)(this.page,13);if(i)OM(this.page,(l)=>{for(let c of a)for(let h of c.pieces)h.shape.paint(l,30)});this.from=this.last=performance.now(),this.frame(this.from),this.from=this.last=performance.now();for(let l of this.layers)l.hidden=!1}daylight(e,t,n){let i=this.bodies[e];if(this.sun.color.set(16777215),!i)cs.value.set(-.45,1,.55);else{cs.value.set(i.home.x/620,1,.3);let s=new je(Xu(t[e][0].shape,n)),{r,g:a,b:o}=s;if(Math.min(r,a,o)>.8)s.set(16773296);this.sun.color.lerp(s,.25).multiplyScalar(1/Math.max(this.sun.color.r,this.sun.color.g,this.sun.color.b)),this.halo={mesh:PM(s.lerp(new je(16777215),.25),i.wide||100),of:i},this.scene.add(this.halo.mesh)}cs.value.normalize(),this.sun.position.copy(cs.value).multiplyScalar(2800)}stop(){if(this.running)this.stopAt=performance.now()}clear(){for(let e of[...this.bodies.map((t)=>t.group),...this.bodies.flatMap((t)=>t.blot?[t.blot]:[]),...this.props?[this.props.group]:[],...this.stage?[this.stage.group]:[],...this.halo?[this.halo.mesh]:[]])e.traverse((t)=>{if(t instanceof bt){let n=t;n.geometry.dispose(),n.material.map?.dispose(),n.material.userData.side?.dispose(),n.material.dispose()}}),e.removeFromParent();this.stage=this.props=this.show=this.halo=null,this.bodies=[],this.from=this.stopAt=0,this.hide()}hide(){for(let e of this.layers)e.hidden=!0}frame(e){if(!this.from||!this.gl)return;if(!this.stopAt&&e-this.from<1500&&e-this.last>60)this.from+=e-this.last-60;if(this.gl&&e>this.from+1500)this.pace(e-this.last);this.last=e;let t=this.stopAt?(e-this.stopAt)/800:0;if(t>=1)return this.clear();let n=(c)=>{let h=Math.max(0,Math.min(1,c));return h*h*(3-2*h)},i=((this.stopAt||e)-this.from)/1e3,s=n(i/1.1)*(1-n(t)),r=Kt.fps?Math.floor(Math.max(0,i-1.1)*Kt.fps)/Kt.fps:Math.max(0,i-1.1);this.ambient.intensity=Math.PI*(1-.5*s),this.sun.intensity=Math.PI*.72*s,this.fill.intensity=Math.PI*.2*s,this.sun.shadow.intensity=.75*s,this.stage?.frame(s,r);for(let c of this.bodies){c.group.position.set(c.home.x,c.home.y,0),up();let h=c.drive&&(this.show?.own?this.show.own(c.group,r,s,c.home):Bp(c.group,this.track,c.drive,r,s,c.home));if(!h)c.move(c.group,r,s,c.home);if(c.shade)c.shade.material.opacity=.2*s;if(c.blot){let u=Math.max(0,c.group.position.y-c.home.y),d=c.group.scale.x/(1+u/500),m=c.group.position.z,_=1903/(1903-m),y=-cs.value.x/cs.value.y;c.blot.position.set(c.group.position.x+y*(c.wide*.35*d+u*.5),c.ground+(_-1)*90*Math.sign(m),m-230*d),c.blot.scale.set(c.wide*d*(1+.3*Math.abs(y)),34*d,1),c.blot.material.opacity=.26*s/(1+u/160)}for(let[u,d]of c.bits.entries())d.group.position.set(d.at.x,d.at.y,d.z*s+(1-s)*3*u*d.group.userData.side),d.body.scale.z=Math.max(.01,s),d.move?.(d.group,r,s,d.at,h),d.k.value=s,d.time.value=r,d.bend.value=d.wave*s*Math.min(1,r);c.puffs.forEach((u,d)=>DM(u,r,s,d))}if(this.halo){let{mesh:c,of:h}=this.halo,u=h.group;c.position.set(u.position.x,u.position.y,u.position.z-90),c.scale.setScalar(u.scale.x*(1+.06*La(r*2.2-.5))),c.material.opacity=.75*s}this.props?.frame(r,s);let a=this.view.clientWidth,o=this.view.clientHeight,l=Math.min(this.sharp,devicePixelRatio);if(a&&(this.view.width!==Math.floor(a*l)||this.view.height!==Math.floor(o*l)))this.gl.setPixelRatio(l),this.gl.setSize(a,o,!1);this.gl.render(this.scene,this.camera)}}var vs=window,Yp=vs.ffPort??vs.webkit?.messageHandlers?.fingerfarben,Jp=Boolean(vs.ffPort),rn=Boolean(Yp),Kp=vs.ffOwned??[],Zu=new Set,Gr=()=>Kp,Bl=(e)=>(Zu.add(e),()=>Zu.delete(e));if(rn)vs.ffOwnedChanged=(e)=>{Kp=e;for(let t of Zu)t()};async function Da(e,t){try{return await Yp.postMessage(e)}catch{return t}}var jp=()=>Da({do:"offers"},[]),Qp=(e)=>Da({do:"buy",id:e},"failed"),em=()=>Da({do:"restore"},!1),tm=()=>vs.ffSaved??"";function nm(e){if(vs.ffKeep)return vs.ffKeep(e);return Da({do:"save",text:e},null),!0}async function $u(e,t){let n=await new Promise((i,s)=>{let r=new FileReader;r.onload=()=>i(r.result),r.onerror=s,r.readAsDataURL(e)});return Da({do:"share",name:t,data:n.slice(n.indexOf(",")+1)},!1)}var zl=!rn||navigator.language.toLowerCase().startsWith("de"),Pe=(e,t)=>zl?e:t,ys=Pe("Fingerfarben","Finger Paint Pals"),BM=["Smooth","Crayon","Glitter","Dots","Stripes","Stars","Hearts","Plaid","Waves","Fur","Bricks","Scales"],sm=(e,t)=>Pe(t,BM[e]),zM={leer:"Blank page","leer-2":"Second blank page",bagger:"Excavator",radlader:"Wheel loader",kipper:"Dump truck",mischer:"Cement mixer",kran:"Crane",walze:"Road roller",traktor:"Tractor",feuerwehr:"Fire truck",zug:"Steam train",flugzeug:"Airplane",rennwagen:"Race car",rennen:"Car race",polizei:"Police car",krankenwagen:"Ambulance",bus:"Bus",motorrad:"Motorcycle",monstertruck:"Monster truck",muellauto:"Garbage truck",gueterzug:"Freight train",hubschrauber:"Helicopter",schildkroete:"Turtle",pinguin:"Penguin",eule:"Owl",roboter:"Robot",marienkaefer:"Ladybug",krake:"Octopus",fisch:"Fish",schmetterling:"Butterfly",katze:"Cat",dino:"Dinosaur",haus:"House",auto:"Car",rakete:"Rocket",boot:"Sailboat",blume:"Flower",eis:"Ice cream",schneemann:"Snowman",formen:"Shapes"},kl=(e,t)=>Pe(t,zM[e]);var Vr=960,Hl=720,Yu=60;function rm(e){let t=document.createElement("canvas"),n=t.getContext("2d");if(!("MediaRecorder"in window)||!t.captureStream)return null;t.width=Vr,t.height=Hl+Yu;let i=["video/mp4;codecs=avc1","video/mp4","video/webm"].find((l)=>MediaRecorder.isTypeSupported(l));if(!i)return null;let s=()=>{n.fillStyle="#fffdf7",n.fillRect(0,0,Vr,Hl);for(let l of e())if(!l.hidden&&l.width)n.drawImage(l,0,0,Vr,Vr*xt/vt);n.fillStyle="#33454d",n.fillRect(0,Hl,Vr,Yu),n.fillStyle="#fff",n.font="600 28px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(`${Pe("Gemalt mit","Painted with")} ${ys}`,Vr/2,Hl+Yu/2)};s();let r=t.captureStream(30),a=[],o;try{o=new MediaRecorder(r,{mimeType:i,videoBitsPerSecond:4e6}),o.start()}catch{return null}return o.ondataavailable=(l)=>{if(l.data.size)a.push(l.data)},{frame:s,name:`${ys}.${i.startsWith("video/mp4")?"mp4":"webm"}`,stop:()=>new Promise((l)=>{let c=()=>{for(let h of r.getTracks())h.stop();l(a.length?new Blob(a,{type:i.split(";")[0]}):null)};if(o.state==="inactive")return c();o.onstop=c,o.onerror=c,o.stop()})}}var Ku=document,Ju=document.documentElement,kM=rn&&!Jp||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0,HM=5,ri=!1,am=!1,Gl=null,Qu=()=>ri,Na=-1/0,om=()=>Boolean(Ku.fullscreenElement||Ku.webkitFullscreenElement);function lm(){if(kM||om()||performance.now()-Na<1200)return;Na=performance.now();try{if(Ju.requestFullscreen)Ju.requestFullscreen({navigationUI:"hide"}).catch(()=>{Na=-1/0});else Ju.webkitRequestFullscreen?.()}catch{}}async function GM(){if(Gl||!("wakeLock"in navigator))return;try{let e=await navigator.wakeLock.request("screen");Gl=e,e.addEventListener("release",()=>{Gl=null})}catch{}}var ju=()=>history.state?.lock??0;function cm(){try{if(ju()<HM)history.pushState({lock:ju()+1},"")}catch{}}function ed(){if(!ri)return;lm(),cm(),GM()}function Vl(){ri=!0,document.body.classList.add("locked"),ed()}function td(){if(ri=!1,document.body.classList.remove("locked"),Gl?.release().catch(()=>{}),Na=-1/0,Ku.fullscreenElement)document.exitFullscreen().catch(()=>{})}var hm=0;for(let e of["touchstart","touchend","touchcancel"])document.addEventListener(e,(t)=>{hm=t.touches.length},{passive:!0,capture:!0});for(let e of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(e,()=>{if(Na=-1/0,ri&&!om())setTimeout(()=>{if(ri&&!hm)lm()},60)});addEventListener("popstate",()=>{if(ri&&ju()===0)cm()});var VM=(e)=>{if(ri&&e.cancelable&&!e.target?.closest?.(".dialog, #picker, #start"))e.preventDefault()};for(let e of["touchstart","touchmove","touchend"])document.addEventListener(e,VM,{passive:!1});for(let e of["contextmenu","selectstart","dragstart","gesturestart","gesturechange","dblclick"])document.addEventListener(e,(t)=>{if(ri)t.preventDefault()},{passive:!1});window.addEventListener("wheel",(e)=>{if(ri&&e.ctrlKey)e.preventDefault()},{passive:!1});window.addEventListener("keydown",(e)=>{if(ri&&(e.ctrlKey||e.metaKey||e.altKey||/^(F\d+|Backspace|Browser.*)$/.test(e.key)))e.preventDefault()});var um=window.navigation;um?.addEventListener("navigate",(e)=>{let t=e;if(!t.destination.sameDocument&&t.downloadRequest===null&&t.navigationType!=="traverse"&&new URL(t.destination.url).origin===location.origin)am=!0});if(um)addEventListener("beforeunload",(e)=>{if(ri&&!am)e.preventDefault()});function tr(e=vt,t=xt){let n=document.createElement("canvas");return n.width=e,n.height=t,n.getContext("2d")}var WM=Qa*2;function Ua(e,t){let n=Ii[t];e.lineJoin=e.lineCap="round",e.lineWidth=10,e.strokeStyle=e.fillStyle="#26222b";for(let i of n.areas){let s=new Path2D(i);e.globalCompositeOperation="destination-out",e.fill(s),e.globalCompositeOperation="source-over",e.stroke(s)}for(let i of n.ink??[])e.stroke(new Path2D(i));for(let i of n.black??[])e.fill(new Path2D(i))}var Wl=rn?2:1;class Xl{paint=tr();lines=tr(vt*Wl,xt*Wl);base=tr();scratch=tr();masks=new Map;areas=[];strokes=[];drawn=new Map;layers=[this.paint.canvas,this.lines.canvas];sheet="leer";constructor(){this.lines.scale(Wl,Wl),this.open("leer",[])}open(e,t){this.sheet=e,this.areas=Ii[e].areas.map((n)=>new Path2D(n)),this.masks.clear(),this.lines.clearRect(0,0,vt,xt),Ua(this.lines,e),this.base.fillStyle=Li,this.base.fillRect(0,0,vt,xt),this.strokes=t,this.redraw()}get(e){return this.strokes.findLast((t)=>t.id===e)}add(e){let t=this.strokes.findIndex((n)=>n.id===e.id);if(t>=0)this.strokes[t]=e;else this.strokes.push(e);this.drawn.delete(e.id),this.draw(e),this.bake()}remove(e){let t=this.strokes.findIndex((n)=>n.id===e);if(t<0)return;this.strokes.splice(t,1),this.redraw()}region(e,t){return this.areas.findLastIndex((n)=>this.base.isPointInPath(n,e,t))}redraw(){this.paint.drawImage(this.base.canvas,0,0),this.drawn.clear();for(let e of this.strokes)this.draw(e);this.bake()}bake(){while(this.strokes.length>WM&&this.strokes[0].done){let e=this.strokes.shift();this.render(this.base,e,0,0),this.drawn.delete(e.id)}}draw(e){let t=this.drawn.get(e.id)??{n:0,way:0};if(t.n>=e.pts.length)return;let n=this.render(this.paint,e,t.n,t.way);this.drawn.set(e.id,{n:e.pts.length,way:n})}render(e,t,n,i){let s=t.pts,r=cr[t.size]/2,a=Math.max(0,n-4),o=vt,l=xt,c=0,h=0;for(let f=a;f<s.length;f+=2)o=Math.min(o,s[f]),c=Math.max(c,s[f]),l=Math.min(l,s[f+1]),h=Math.max(h,s[f+1]);o=Math.max(0,Math.floor(o-r-2)),l=Math.max(0,Math.floor(l-r-2));let u=Math.min(vt,Math.ceil(c+r+2))-o,d=Math.min(xt,Math.ceil(h+r+2))-l,m=this.areas.length&&t.region!==hr?this.scratch:e,_=u>0&&d>0;if(m.save(),m!==e)m.beginPath(),m.rect(o,l,Math.max(0,u),Math.max(0,d)),m.clip(),m.clearRect(o,l,u,d);m.lineJoin=m.lineCap="round",m.lineWidth=r*2;let y=t.color===Gn&&t.tex!==oi,p=()=>{m.strokeStyle=Up(m,t.tex,t.color,Math.floor(i/45)%Hu)};if(p(),m.beginPath(),n===0){if(m.moveTo(s[0],s[1]),m.lineTo(s[0],s[1]),y)m.stroke(),m.beginPath()}for(let f=Math.max(2,n);f<s.length;f+=2){let v=s[f-2],x=s[f-1],M=s[f],T=s[f+1],A=f>2?(s[f-4]+v)/2:v,g=f>2?(s[f-3]+x)/2:x;if(m.moveTo(A,g),m.quadraticCurveTo(v,x,(v+M)/2,(x+T)/2),m.lineTo(M,T),i+=Math.hypot(M-v,T-x),y)m.stroke(),m.beginPath(),p()}if(!y)m.stroke();if(m!==e&&_){let f=this.mask(t.region);m.globalCompositeOperation="destination-in",m.drawImage(f.g.canvas,f.x,f.y),e.drawImage(m.canvas,o,l,u,d,o,l,u,d)}return m.restore(),i}mask(e){let t=this.masks.get(e);if(t)return t;let n=tr(),i=this.areas[e];if(i)n.fill(i);else n.fillRect(0,0,vt,xt);n.globalCompositeOperation="destination-out";for(let s of this.areas.slice(i?e+1:0))n.fill(s);if(this.masks.set(e,t={g:n,x:0,y:0}),i){let s=n.getImageData(0,0,vt,xt).data,r=vt,a=xt,o=-1,l=-1;for(let d=3,m=0;d<s.length;d+=4,m++)if(s[d]){let _=m%vt,y=(m-_)/vt;if(_<r)r=_;if(_>o)o=_;if(y<a)a=y;l=y}let c=Math.max(1,o-r+1),h=Math.max(1,l-a+1),u=tr(c,h);u.drawImage(n.canvas,-r,-a),n.canvas.width=n.canvas.height=0,this.masks.set(e,t={g:u,x:r,y:a})}return t}picture(){let e=tr();for(let t of this.layers)e.drawImage(t,0,0,vt,xt);return e.canvas}}var dm=2300,XM=(e)=>{let t="";for(let n=0;n<e.length;n++)t+=String.fromCharCode(dm+e[n]-(n>1?e[n-2]:0));return t},qM=(e)=>{let t=[];for(let n=0;n<e.length;n++)t.push(e.charCodeAt(n)-dm+(n>1?t[n-2]:0));return t},nd=(e)=>e.ink.map(([t,n,i,s,r,a])=>({id:t,tex:n,color:i,size:s,region:r,pts:qM(a),done:!0}));class id{write;fresh;arts=new Map;last="";constructor(e,t){this.write=e;this.fresh=t}get list(){return[...this.arts.values()].sort((e,t)=>t.at-e.at)}load(e){let t;try{t=JSON.parse(e)}catch{return}if(Array.isArray(t)){for(let[s,r]of t.entries())if(Array.isArray(r)&&li.includes(r[0])&&Array.isArray(r[1]))this.put(this.fresh(),r[0],r[1],"",s);return}let{arts:n,last:i}=t??{};if(!Array.isArray(n))return;for(let s of n)if(s&&typeof s.id==="string"&&li.includes(s.sheet)&&Array.isArray(s.ink))this.arts.set(s.id,s);this.last=typeof i==="string"?i:""}put(e,t,n,i,s=Date.now()){if(!n.length){this.arts.delete(e);return}this.arts.set(e,{id:e,sheet:t,at:s,thumb:i,ink:n.map((r)=>[r.id,r.tex,r.color,r.size,r.region,XM(r.pts)])})}save(){return this.write(JSON.stringify({v:2,last:this.last,arts:[...this.arts.values()]}))}}var ZM=["leer","leer-2","bagger","feuerwehr","rennwagen","dino","katze","fisch","rakete","eis","auto","schmetterling"],ql="fingerfarben.",Fa=`${ql}alles`,Oa=[{id:`${ql}baustelle`,name:"Baustelle und Kraftpakete",en:"Building Site and Big Trucks",sheets:["radlader","kipper","mischer","kran","walze","traktor","muellauto","monstertruck","gueterzug"]},{id:`${ql}unterwegs`,name:"Unterwegs",en:"On the Go",sheets:["rennen","polizei","krankenwagen","bus","motorrad","hubschrauber","zug","flugzeug","boot"]},{id:`${ql}tiere`,name:"Tiere und mehr",en:"Animals and More",sheets:["schildkroete","pinguin","eule","marienkaefer","krake","roboter","haus","blume","schneemann","formen"]}];function sd(e){let t=new Set(e),n=new Set(ZM);if(t.has(Fa))return[...li];for(let i of Oa)if(t.has(i.id))for(let s of i.sheets)n.add(s);return li.filter((i)=>n.has(i))}var $M={bagger:46,radlader:48,kipper:44,mischer:45,walze:42,traktor:38,feuerwehr:50,rennwagen:92,rennen:96,polizei:64,krankenwagen:60,bus:44,motorrad:78,monstertruck:40,muellauto:45,auto:62,zug:36,gueterzug:34,hubschrauber:30,flugzeug:70,boot:40},YM=["feuerwehr","polizei","krankenwagen"],Qt=null,Ba=null,za=null,Ms=(()=>{try{return localStorage.getItem("ff-sound")!=="0"}catch{return!0}})(),fm=()=>Ms;function pm(){Ms=!Ms;try{localStorage.setItem("ff-sound",Ms?"1":"0")}catch{}if(!Ms)Wr()}function mm(){if(!rn||!Ms)return;if(!Qt)Qt=new AudioContext,Ba=Qt.createGain(),Ba.gain.value=.5,Ba.connect(Qt.destination);if(Qt.state!=="running")Qt.resume().catch(()=>{})}function rd(e,t,n,i,s="sine"){let r=Qt.createOscillator(),a=Qt.createGain();r.type=s,r.frequency.value=e,a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(i,t+.02),a.gain.exponentialRampToValueAtTime(8e-4,t+n),r.connect(a).connect(Ba),r.start(t),r.stop(t+n+.05)}function gm(e){if(!Qt||!Ms||Qt.state!=="running")return;Wr();let t=Qt.currentTime;[523,659,784,1047,1319].forEach((c,h)=>rd(c,t+h*.09,.7,.16));let n=$M[e];if(!n)return;let i=Qt.createGain(),s=Qt.createBiquadFilter(),r=Qt.createOscillator(),a=Qt.createOscillator(),o=Qt.createGain(),l=Qt.createGain();if(s.type="lowpass",s.frequency.value=n*7,r.type="sawtooth",r.frequency.setValueAtTime(n*.8,t),r.frequency.linearRampToValueAtTime(n*1.15,t+3),a.frequency.value=n/5,o.gain.value=.35,l.gain.value=.6,a.connect(o).connect(l.gain),r.connect(s).connect(l).connect(i).connect(Ba),i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(.22,t+1.4),r.start(t),a.start(t),za={gain:i,nodes:[r,a]},YM.includes(e))for(let c=0;c<6;c++)rd(c%2?440:587,t+1.2+c*.45,.5,.09,"triangle")}function Wr(){if(!Qt||!za)return;let{gain:e,nodes:t}=za,n=Qt.currentTime;za=null,e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(0,n,.12);for(let i of t)i.stop(n+.7)}function _m(){if(za)Wr();if(!Qt||!Ms||Qt.state!=="running")return;[784,659,523].forEach((e,t)=>rd(e,Qt.currentTime+t*.08,.35,.1))}var KM=zl?`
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
  <p>Questions? You’ll find the developer’s contact details on the app’s App Store page.</p>`,jM=zl?`
  <h2>iPad richtig sperren</h2>
  <p>Mit dem Geführten Zugriff bleibt Ihr Kind beim Malen und kann die App nicht verlassen. Einmal einrichten, dann sind es zwei Handgriffe:</p>
  <ol><li>Einstellungen → Bedienungshilfen → Geführter Zugriff einschalten, dort einen Code festlegen.</li>
  <li>${ys} öffnen, dann die obere Taste (oder Home-Taste) dreimal drücken und auf „Starten“ tippen.</li>
  <li>Beenden: wieder dreimal drücken und Code eingeben.</li></ol>
  <p>Das stoppt auch die Wischgesten mit vier und fünf Fingern, die beim Malen sonst die App wechseln.</p>`:`
  <h2>Lock this iPad</h2>
  <p>Guided Access keeps your child in the painting and stops them from leaving the app. Set it up once, then it takes two steps:</p>
  <ol><li>Go to Settings → Accessibility → Guided Access, turn it on and set a passcode.</li>
  <li>Open ${ys}, press the top button (or Home button) three times and tap “Start”.</li>
  <li>To end it, press three times again and enter the passcode.</li></ol>
  <p>This also stops the four and five finger swipes that would otherwise switch apps while painting.</p>`,QM=`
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
  <p>iPad: in Safari „Teilen“ → „Zum Home-Bildschirm“ und das Spiel von dort öffnen.</p>`,ad=0,vm=(e)=>{if(e>ad)ad=e},ym=!1,od=null,ld=0;function $i(){clearTimeout(ld),od?.remove(),od=null}function ka(e){let t=nr(`<p></p><button class="main">${Pe("Gut","OK")}</button>`,20);t.querySelector("p").textContent=e,t.querySelector("button").onclick=$i}function nr(e,t){$i();let n=document.createElement("section");n.className="dialog",n.innerHTML=`<div role="dialog" aria-modal="true">${e}</div>`;let i=()=>{clearTimeout(ld),ld=window.setTimeout($i,t*1e3)};return n.addEventListener("pointerdown",i),n.addEventListener("keydown",i),i(),document.querySelector("#app").append(n),n.querySelector("button")?.focus(),od=n}function hd(e=$i){let t=nr(`${rn?jM:QM}<button class="main">${Pe("Fertig","Done")}</button>`,300);if(t.firstElementChild.classList.add("guide"),!rn)t.querySelector(".count").textContent=`Dieses Gerät kann laut Browser ${navigator.maxTouchPoints||0} Finger gleichzeitig. Bisher beim Malen angekommen: ${ad}.`;t.querySelector("button").onclick=e}var Mm=Pe("Für Erwachsene","For grown-ups"),eb=Pe("Weiter malen","Keep painting"),xm=()=>fm()?Pe("Ton ausschalten","Turn sound off"):Pe("Ton einschalten","Turn sound on");function cd(e){let t=nr(rn?`<h2>${Mm}</h2>
    ${e.shop?`<button data-do="shop">${Pe("Mehr Bilder","More pictures")}</button>`:""}<button data-do="film">${Pe("Als Video teilen","Share as a video")}</button>
    <button data-do="save">${Pe("Bild speichern oder teilen","Save or share picture")}</button><button data-do="clear">${Pe("Dieses Blatt leeren","Clear this page")}</button>${e.tidy?`<button data-do="tidy">${Pe("Alte Bilder löschen","Delete old pictures")}</button>`:""}
    <button data-do="sound">${xm()}</button><button data-do="guide">${Pe("iPad richtig sperren","Lock this iPad")}</button>
    <button data-do="privacy">${Pe("Datenschutz","Privacy")}</button><button data-do="close" class="main">${eb}</button>`:`<h2>Für Erwachsene</h2>
    <button data-do="save">Bild speichern</button><button data-do="clear">Dieses Blatt leeren</button>${e.tidy?'<button data-do="tidy">Alte Bilder löschen</button>':""}
    <button data-do="guide">Tablet richtig sperren</button><button data-do="free">Dieses Tablet entsperren</button>
    <button data-do="mode">Allein oder zusammen malen</button>
    <button data-do="quit">${ym?"Malen beenden":"Auf allen Tablets beenden"}</button><button data-do="close" class="main">Weiter malen</button>`,45),n="";t.onclick=(i)=>{let s=i.target.closest("button"),r=s?.dataset.do;if(!s||!r)return;if((r==="clear"||r==="quit")&&n!==r){n=r,s.textContent=r==="clear"?Pe("Wirklich leeren? Noch einmal tippen","Really clear it? Tap again"):"Wirklich beenden? Noch einmal tippen",s.classList.add("sure");return}if(r==="sound"){pm(),s.textContent=xm();return}if(r==="privacy"){let a=nr(`${KM}<button class="main">${Pe("Fertig","Done")}</button>`,300);a.firstElementChild.classList.add("guide"),a.querySelector("button").onclick=()=>cd(e);return}if(r==="guide")return hd(()=>cd(e));if($i(),r!=="close")e[r]?.()}}function bm(e,t){ym=t;let n=6+Math.floor(Math.random()*4),i=6+Math.floor(Math.random()*4),s=String(n*i),r=nr(`<h2>${Mm}</h2><p class="sum">${n} × ${i} = <output>?</output></p>
    <div class="keys">${[1,2,3,4,5,6,7,8,9].map((l)=>`<button>${l}</button>`).join("")}<button data-back class="wide">${Pe("Zurück zum Malen","Back to painting")}</button><button>0</button></div>`,15),a="",o=(l)=>{if(a+=l,r.querySelector("output").textContent=a,a.length<s.length)return;if(a===s)cd(e);else $i()};r.onclick=(l)=>{let c=l.target.closest("button");if(!c)return;if("back"in c.dataset)$i();else o(c.textContent)},r.onkeydown=(l)=>{if(/^\d$/.test(l.key))o(l.key)}}function tb(e){let t=document.createElement("canvas"),n=t.getContext("2d");return t.width=vt/10,t.height=xt/10,n.scale(.1,.1),Ua(n,e),t}async function Sm(){let e=Oa.reduce((o,l)=>o+l.sheets.length,0),t=nr(`<h2>${Pe("Mehr Bilder","More pictures")}</h2><p>${Pe("Einmal zahlen, für immer behalten. Kein Abo.","Pay once, keep them forever. No subscription.")}</p>
    ${Oa.map((o)=>`<article data-pack="${o.id}"><div class="thumbs"></div><b>${Pe(o.name,o.en)}</b><small>${o.sheets.length} ${Pe("Bilder","pictures")}</small><button data-buy="${o.id}" disabled>…</button></article>`).join("")}
    <article data-pack="${Fa}"><b>${Pe("Alles","Everything")}</b><small>${Pe(`Alle ${e} Bilder und alle künftigen Pakete`,`All ${e} pictures and every future pack`)}</small><button data-buy="${Fa}" disabled>…</button></article>
    <p class="state" role="status"></p>
    <button data-restore>${Pe("Käufe wiederherstellen","Restore purchases")}</button><button class="main" data-close>${Pe("Zurück zum Malen","Back to painting")}</button>`,180);t.firstElementChild.classList.add("shop");for(let o of Oa)t.querySelector(`[data-pack="${o.id}"] .thumbs`).append(...o.sheets.map(tb));let n=t.querySelector(".state"),i=[],s=!1,r=()=>{let o=Gr();for(let l of t.querySelectorAll("[data-buy]")){let c=l.dataset.buy,h=o.includes(c)||o.includes(Fa),u=i.find((d)=>d.id===c)?.price;l.textContent=h?Pe("Gekauft","Purchased"):u??"–",l.disabled=h||!u||s}},a=Bl(()=>{if(t.isConnected)r();else a()});if(t.onclick=async(o)=>{let l=o.target.closest("button");if(!l||s)return;if("close"in l.dataset)return a(),$i();if(s=!0,r(),"restore"in l.dataset)n.textContent=Pe("Käufe werden gesucht …","Looking for purchases …"),n.textContent=!await em()?Pe("Das hat nicht geklappt. Bitte später noch einmal versuchen.","That didn’t work. Please try again later."):Gr().length?Pe("Käufe sind wieder da.","Your purchases are back."):Pe("Mit diesem Apple-Konto wurde noch nichts gekauft.","Nothing has been purchased with this Apple Account yet.");else{n.textContent="";let c=await Qp(l.dataset.buy);n.textContent={ok:Pe("Danke! Die neuen Bilder liegen im Bilderbuch.","Thank you! The new pictures are in the picture book."),pending:Pe("Der Kauf wartet noch auf Freigabe in der Familie.","This purchase is waiting for approval from your family."),cancelled:"",failed:Pe("Der Kauf hat nicht geklappt. Es wurde nichts freigeschaltet.","The purchase didn’t go through. Nothing was unlocked.")}[c]}s=!1,r()},r(),i=await jp(),!i.length)n.textContent=Pe("Der App Store ist gerade nicht erreichbar. Zum Kaufen braucht das iPad Internet.","The App Store can’t be reached right now. The iPad needs internet to buy pictures.");r()}var jl=Gn+1,nb=4e3,ib=2500,ir=(e)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,sr={undo:ir('<path d="M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3"/>'),sheets:ir('<path d="M21 12.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h7.5M3 15l4.5-4.5 4 4 2.5-2 1.5 1.2"/><circle cx="15.5" cy="8.3" r="1.5"/><path d="M18.5 15v7M15 18.5h7" stroke-width="2.4"/>'),lock:ir('<rect x="5" y="11" width="14" height="10" rx="2"/><path class="shut" d="M8 11V7a4 4 0 0 1 8 0v4"/><path class="free" d="M8 11V7a4 4 0 0 1 7.500-2"/>'),wand:ir('<path d="m4 20 10-10M12 8l4 4M17 2v4M15 4h4M20 10v4M18 12h4M8 3v3M6.500 4.500h3"/>'),inside:ir('<path d="M7 9c2-2 2 7 4 5s1-8 3-7 1 9 3 7" stroke="#e5322d" stroke-width="3"/><circle cx="12" cy="12" r="9.500"/>'),across:ir('<circle cx="12" cy="12" r="7"/><path d="M2 8c4-6 3 13 7 8s1-14 5-12 0 16 4 14 2-8 4-9" stroke="#e5322d" stroke-width="3"/>'),eraser:ir('<path d="m4 15 9-9a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3l-7 7H8zM9 10l7 7M8 20h13"/>')},Zl=(e,t,n,i)=>`<g transform="translate(${e} ${t}) scale(${n})">${[[22,46,"#ff8a1f"],[38,26,"#ffd21f"],[58,21,"#9bd32c"],[76,32,"#2f7de0"],[86,60,"#f56bb0"]].map(([s,r,a])=>`<circle cx="${s}" cy="${r}" r="9" fill="${a}"/>`).join("")}<path d="M36 70c0-16 10-25 22-25s20 9 20 22-10 21-22 21-20-6-20-18z" fill="${i}"/></g>`,Za={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},$a=(e,t="abcdefghijkmnpqrstuvwxyz23456789")=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join(""),Yr=new URLSearchParams(location.search),Pi=Yr.get("watch")==="1",pd=Yr.get("pid")??Yr.get("partyPid")??Za.get("ff-pid")??$a(14);if(!Yr.has("pid")&&!Yr.has("partyPid"))Za.set("ff-pid",pd);var sb=Pi?"tv"+$a(10):pd,Ya=document.createElement("div");Ya.id="app";Ya.innerHTML=`
  <nav id="inks" aria-label="${Pe("Farben","Colors")}">${[...Ki.map((e,t)=>t),Gn,jl].map((e)=>`<button data-color="${e}" aria-label="${e===Gn?Pe("Regenbogen","Rainbow"):e===jl?Pe("Jeder Finger eine andere Farbe","A different color for every finger"):`${Pe("Farbe","Color")} ${e+1}`}" style="${e<Gn?`background:${Ki[e]}`:""}"></button>`).join("")}
    <button data-free="0" class="tool" aria-label="${Pe("In den Formen malen","Paint inside the shapes")}">${sr.inside}</button><button data-free="1" class="tool" aria-label="${Pe("Frei über alles malen","Paint anywhere")}">${sr.across}</button>
    <button data-undo class="tool" aria-label="${Pe("Rückgängig","Undo")}">${sr.undo}</button><button data-lock class="tool" aria-label="${Pe("Für Erwachsene: gedrückt halten","For grown-ups: press and hold")}">${sr.lock}</button>
    <button data-sheets class="tool big" aria-label="${Pe("Bilder: neu anfangen oder weitermalen","Pictures: start new or continue")}">${sr.sheets}</button></nav>
  <main id="board"><div id="sheet"></div></main>
  <nav id="kit" aria-label="${Pe("Muster und Pinsel","Patterns and brushes")}">${rc.map((e,t)=>`<button data-tex="${t}" aria-label="${sm(t,e)}"></button>`).join("")}
    ${cr.map((e,t)=>`<button data-size="${t}" class="tool" aria-label="${Pe("Pinsel","Brush")} ${t+1}"><i style="--s:${[18,38,66][t]}%"></i></button>`).join("")}<button data-tex="${oi}" class="tool" aria-label="${Pe("Radierer","Eraser")}">${sr.eraser}</button>
    <button data-play class="tool big" aria-label="${Pe("Lebendig machen","Bring it to life")}" aria-pressed="false">${sr.wand}</button></nav>
  <div id="net" role="status" hidden>Keine Verbindung. Weitermalen geht trotzdem.</div>
  <section id="picker" hidden></section>
  <section id="start" ${Pi?"hidden":""}><div><button id="solo"><svg viewBox="0 0 100 100" aria-hidden="true">${Zl(0,0,1,"#e5322d")}</svg><b>Allein</b></button>
    <button id="team"><svg viewBox="0 0 100 100" aria-hidden="true">${Zl(24,-4,.52,"#23964a")}${Zl(-2,44,.52,"#e5322d")}${Zl(48,44,.52,"#5b3fc4")}</svg><b>Zusammen</b></button></div>
    <button id="help">Für Eltern: Tablet richtig sperren</button></section>`;document.body.append(Ya);document.body.classList.toggle("tv",Pi);document.body.classList.toggle("app",rn);document.documentElement.lang=Pe("de","en");var Pn=(e)=>Ya.querySelector(e),rr=Pn("#board"),md=Pn("#sheet"),Ln=Pn("#picker"),mt=new Xl,On=new qu;md.append(...mt.layers,...On.layers);var Xr=0,qr=0,gd=1,_d=Za.get("ff-free")==="1";function Ha(){for(let e of Ya.querySelectorAll("[data-color],[data-tex],[data-size],[data-free]")){let t=e.dataset,n=t.color?+t.color===Xr&&qr!==oi:t.tex?+t.tex===qr:t.free?t.free==="1"===_d:+t.size===gd;if(e.setAttribute("aria-pressed",String(n)),t.tex&&+t.tex!==oi){let i=document.createElement("canvas"),s=i.getContext("2d");i.width=i.height=96;for(let r=0;r<4;r++)s.drawImage(Gu(+t.tex,Xr===jl?[0,2,6,8][r]:Xr,r*8),r*24,0,24,96,r*24,0,24,96);e.replaceChildren(i)}}}function wm(e){let t=e.dataset;if(bs&&!Ln.contains(e))return;if(t.color){if(Xr=+t.color,qr===oi)qr=0;Ha()}else if(t.tex)qr=+t.tex,Ha();else if(t.size)gd=+t.size,Ha();else if(t.free)_d=t.free==="1",Za.set("ff-free",t.free),Ha();else if("undo"in t)nc(),Jn({t:"undo"});else if("play"in t){if(Va(xd,!Ss),!Jn({t:"play",on:!Ss}))Xa()}else if("sheets"in t)qa();else if("shut"in t)Yi=!1,Ln.hidden=!0;else if(t.art){if(Yi)ub(e,t.art);else if(Ln.hidden=!0,t.art!==ar)Lm(Mn.arts.get(t.art))}else if(t.sheet){if(Yi=!1,Ln.hidden=!0,kt)Ql(t.sheet);else if(t.sheet!==mt.sheet)tc(t.sheet)}}for(let e of[Pn("#inks"),Pn("#kit"),Ln])e.addEventListener("pointerdown",(t)=>{let n=t.target.closest("button");if(!n||e===Ln)return;if("lock"in n.dataset)cb(n,t.pointerId);else wm(n)}),e.addEventListener("click",(t)=>{let n=t.target.closest("button");if(n&&(e===Ln||t.detail===0))if("lock"in n.dataset)Em();else wm(n)});var bs=0,xd=6e3,rb=5e3,ab=7e3,ob=1200;function Va(e,t=!1){clearTimeout(bs),bs=window.setTimeout(Xa,e),document.body.classList.add("busy"),document.body.classList.toggle("loading",t)}function Xa(){clearTimeout(bs),bs=0,document.body.classList.remove("busy","loading")}var Ss=!1,Jl=0;function vd(e,t=0){if(Ss=e,e&&kt)bd({t:"solo",wand:!0});if(e){for(let i of Fn.values())mt.draw(i),i.done=!0;Fn.clear(),Va(xd,!0);let n=++Jl;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(n!==Jl)return;if(On.start(mt.sheet,mt.picture(),t),Pn("[data-play]").setAttribute("aria-pressed",String(On.running)),On.running)Va(ja[mt.sheet]?ab:rb),gm(mt.sheet);else Xa()}));return}if(Jl++,On.running)Va(ob),_m();else Xa();On.stop(),Pn("[data-play]").setAttribute("aria-pressed","false")}function yd(){document.body.classList.toggle("blank",!Ii[mt.sheet].areas.length),Ss=!1,Wr(),Jl++,Xa(),On.clear(),Pn("[data-play]").setAttribute("aria-pressed","false")}var Em=()=>Qu()?bm({clear:()=>void Jn({t:"clear"}),save:()=>mt.picture().toBlob((e)=>{if(!e)return;if(rn)return void $u(e,`${ys} ${kl(mt.sheet,Ii[mt.sheet].name)}.png`);let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=`fingerfarben-${mt.sheet}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}),free:td,tidy:kt?()=>{if(Yi=!0,qa(),!Mn.arts.size)Yi=!1,qa()}:void 0,shop:Sm,film:lb,quit:()=>{if($r==="solo"||!Jn({t:"quit"}))Cm()},mode:()=>{Pn("#start").hidden=!1}},$r==="solo"):Vl(),Tm=8e3,Kl=null;function lb(){if(Kl)return;if(Ss||On.running)Jn({t:"play",on:!1}),vd(!1),On.clear();Jn({t:"play",on:!0});let e=performance.now(),t=setInterval(()=>{if(!On.running){if(performance.now()-e>xd)clearInterval(t),ka(Pe("Erst etwas malen, dann klappt das Video.","Paint something first, then you can make a video."));return}clearInterval(t);let n=Kl=rm(()=>[...mt.layers,...On.layers]);if(!n)return ka(Pe("Auf diesem Gerät lässt sich leider kein Video aufnehmen.","Sorry, this device can’t record a video."));Va(Tm+1e3),setTimeout(async()=>{Kl=null;let i=await n.stop();if(!i||!await $u(i,n.name))ka(Pe("Das Video hat nicht geklappt. Bitte noch einmal versuchen.","The video didn’t work. Please try again."))},Tm)},50)}function cb(e,t){if(!Qu())return Vl();e.classList.add("holding");let n=(s)=>{if(s&&s.pointerId!==t)return;clearTimeout(i),e.classList.remove("holding"),removeEventListener("pointerup",n),removeEventListener("pointercancel",n)},i=setTimeout(()=>{n(),Em()},ib);addEventListener("pointerup",n),addEventListener("pointercancel",n)}function Cm(){if(Pi)return;td();let e=[...document.body.children].map((t)=>t.shadowRoot?.querySelector("#yes")).find(Boolean);if(e)e.click();else location.href="/"}var Md={};function Rm(){for(let e of Ln.querySelectorAll("[data-sheet]")){let t=(Md[e.dataset.sheet]??0)-(e.dataset.sheet===mt.sheet?1:0);e.querySelector("span").textContent="●".repeat(Math.max(0,Math.min(6,t))),e.setAttribute("aria-pressed",String(e.dataset.sheet===mt.sheet))}}var hb='<svg class="plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';function qa(){or(),Ln.replaceChildren();let e=(n,i)=>{let s=document.createElement("h2"),r=document.createElement("div");return s.textContent=n,r.className=i,Ln.append(s,r),r},t=document.createElement("button");if(t.dataset.shut="",t.className="shut-book",t.setAttribute("aria-label",Pe("Weiter malen","Keep painting")),t.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',Ln.append(t),Ln.classList.toggle("trash",Yi),kt&&Mn.arts.size){let n=e(Yi?Pe("Welches Bild löschen?","Delete which picture?"):Pe("Meine Bilder","My pictures"),"mine");for(let i of Mn.list){let s=document.createElement("button"),r=new Image;s.dataset.art=i.id,s.setAttribute("aria-label",kl(i.sheet,Ii[i.sheet].name)),s.setAttribute("aria-pressed",String(i.id===ar)),r.src=i.thumb||=Im(i),r.alt="",r.draggable=!1,s.append(r),n.append(s)}}if(!Yi){let n=e(kt?Pe("Neues Bild","New picture"):Pe("Bild aussuchen","Choose a picture"),"fresh");for(let i of rn?sd(Gr()):li){if(kt&&i==="leer-2")continue;let s=document.createElement("button"),r=document.createElement("canvas"),a=r.getContext("2d");if(s.dataset.sheet=i,s.setAttribute("aria-label",kl(i,Ii[i].name)),r.width=vt/4,r.height=xt/4,a.scale(.25,.25),Ua(a,i),s.append(r,document.createElement("span")),i==="leer")s.insertAdjacentHTML("beforeend",hb);n.append(s)}if(!kt)Rm()}Ln.hidden=!1,Ln.scrollTop=0}var Mn=new id((e)=>{if(rn)return nm(e);try{return localStorage.setItem("ff-solo",e),!0}catch{return!1}},()=>$a(10)),ar="",Jr=!1,ud=!1,Yi=!1;function Im(e){let t=document.createElement("canvas"),n=t.getContext("2d");t.width=280,t.height=210;let i=mt;if(e)i=new Xl,i.open(e.sheet,nd(e));return n.imageSmoothingQuality="high",n.drawImage(i.picture(),0,0,280,210),t.toDataURL("image/jpeg",.72)}function or(){if(!kt)return;if(nc(),!Jr)return;Jr=!1,Mn.put(ar,mt.sheet,kt.take(mt.sheet),Im()),Mn.last=ar;let e=Mn.save();if(!e&&!ud)ka(Pe("Der Speicher ist voll. Bitte im Bereich für Erwachsene alte Bilder löschen, sonst geht Neues verloren.","Storage is full. Please delete some old pictures in the grown-ups area, or new ones will be lost."));ud=!e}function Lm(e){or(),ar=Mn.last=e.id,Mn.save(),kt.lay(ec,e.sheet,nd(e)),tc(e.sheet),Jr=!1}function Ql(e){or(),ar=$a(10),kt.lay(ec,e,[]),tc(e),Jr=!1}function ub(e,t){if(!e.classList.contains("sure")){for(let n of Ln.querySelectorAll(".sure"))n.classList.remove("sure");e.classList.add("sure");return}if(Mn.arts.delete(t),Mn.save(),ud=!1,t===ar)Jr=!1,Ql(mt.sheet);if(!Mn.arts.size)Yi=!1;qa()}var lr=null,Zr=!1,Kr=new Map,$r=Pi?"team":null,kt=null,ec={pid:pd,room:"SOLO",name:"",watch:!1,send:(e)=>Pm(JSON.parse(e))},bd=(e)=>{if(lr?.readyState===1)lr.send(JSON.stringify(e))},Wa={pid:"screen",room:"SOLO",name:"",watch:!0,send:(e)=>{let t=JSON.parse(e);if(t.t!=="who"&&t.t!=="quit"&&t.t!=="mirror")bd({t:"mirror",m:t})}};function dd(e){if(Pn("#start").hidden=!0,Vl(),$r===e)return;if($r==="solo")or();if($r=e,kt=null,Md={},e==="solo"){if(Pn("#net").hidden=!0,kt=new hc("SOLO",Date.now,15e4),kt.join(ec),lr?.close(),!Mn.arts.size)Mn.load(rn?tm():Za.get("ff-solo")??"");let t=Mn.arts.get(Mn.last)??Mn.list[0];if(t)Lm(t);else Ql("leer");return}tc(mt.sheet)}var Jn=(e)=>{if(kt){if(e.t==="begin"||e.t==="more"||e.t==="undo"||e.t==="clear")Jr=!0;return kt.receive(ec,JSON.stringify(e)),!0}if(lr?.readyState!==1)return!1;return lr.send(JSON.stringify(e)),!0};function tc(e){nc(),Fn.clear(),Kr.clear(),Zr=!1,mt.open(e,[]),yd(),Jn({t:"open",sheet:e})}function nc(){if(!Zr||!kt&&lr?.readyState!==1)return;for(let[e,t]of Kr){if(t.sent<0)Jn({t:"begin",stroke:{...t.s,done:!1}});else if(t.sent<t.s.pts.length)Jn({t:"more",id:e,pts:t.s.pts.slice(t.sent)});if(t.sent=t.s.pts.length,t.s.done)Jn({t:"end",id:e}),Kr.delete(e)}}function Pm(e){if(e.t==="quit")return Cm();if(e.t==="mirror"){if(!kt)return;if(kt.conns.has(Wa))kt.leave(Wa);if(e.on)kt.join(Wa);return}if(e.t==="who")return Md=e.count,Rm();if(e.t==="sheet"){if(!Pi&&e.sheet!==mt.sheet)return;if(Zr&&!Pi)Kr.clear(),Fn.clear();mt.open(e.sheet,e.strokes),yd();for(let n of Kr.values())n.sent=-1,mt.add(n.s);Zr=!0;return}if(!Zr)return;if(e.t==="play")return vd(e.on,e.variant);if(e.t==="begin")return mt.add(e.stroke);if(e.t==="undo")return mt.remove(e.id);let t=mt.get(e.id);if(!t)return;if(e.t==="end")t.done=!0;else{for(let n of e.pts)t.pts.push(n);mt.draw(t)}}function Dm(){let e=(Yr.get("name")??"").slice(0,14),t=lr=new WebSocket(`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws/fingerfarben?${new URLSearchParams({pid:sb,name:e,...Pi?{watch:"1"}:{}})}`);t.onopen=()=>{if(Pn("#net").hidden=!0,!Pi&&$r==="team")Jn({t:"open",sheet:mt.sheet});if(kt)bd({t:"solo",wand:Ss})},t.onmessage=(n)=>{let i=JSON.parse(n.data);if(!kt||i.t==="quit"||i.t==="mirror")Pm(i)},t.onclose=()=>{if(kt?.conns.has(Wa))kt.leave(Wa);if(!kt)Zr=!1,Pn("#net").hidden=!1;setTimeout(Dm,1500)}}var Fn=new Map,db=$a(8),fb=0,Ga=md.getBoundingClientRect(),fd=()=>{Ga=md.getBoundingClientRect()};new ResizeObserver(fd).observe(rr);var $l=(e)=>[Math.round((e.clientX-Ga.left)/Ga.width*vt),Math.round((e.clientY-Ga.top)/Ga.height*xt)];function Yl(e,t,n,i){let s=new Set([...Fn.values()].map((l)=>l.color)),r=Ki.map((l,c)=>c).filter((l)=>!s.has(l)),a=r.length?r:Ki.map((l,c)=>c),o={id:`${db}-${fb++}`,tex:qr,size:gd,color:Xr===jl?a[Math.floor(Math.random()*a.length)]:Xr,region:_d?hr:mt.region(t,n),...i&&{tex:i.tex,size:i.size,color:i.color,region:i.region},pts:[t,n],done:!1};Fn.set(e,o),Kr.set(o.id,{s:o,sent:-1}),mt.add(o)}if(!Pi){let e=()=>{if(bs)return!1;if(On.running)return Jn({t:"play",on:!1}),vd(!1),!1;if(Ss)Jn({t:"play",on:!1});return fd(),!0},t=(s,r)=>{for(let a of r){let o=Fn.get(s);if(!o)return;let[l,c]=$l(a),h=o.pts.length;if(Math.hypot(l-o.pts[h-2],c-o.pts[h-1])<5)continue;if(o.pts.push(l,c),o.pts.length>=nb)mt.draw(o),o.done=!0,Yl(s,l,c,o)}},n=(s)=>{let r=Fn.get(s);if(r)mt.draw(r),r.done=!0,Fn.delete(s)},i=(s)=>{if(s.cancelable)s.preventDefault();let r=[...s.touches].filter((l)=>rr.contains(l.target)&&l.touchType!=="stylus"),a=new Set(r.map((l)=>"f"+l.identifier));if(s.type==="touchend")for(let l of s.changedTouches)t("f"+l.identifier,[l]);for(let l of[...Fn.keys()])if(typeof l==="string"&&!a.has(l))n(l);if(s.type==="touchend"||s.type==="touchcancel")return;let o=s.type==="touchstart"?new Set([...s.changedTouches].map((l)=>l.identifier)):null;for(let l of r){let c="f"+l.identifier;if(Fn.has(c))t(c,[l]);else if(o?.has(l.identifier)){if(!e())return;Yl(c,...$l(l))}else if(!bs&&!Ss&&!On.running)fd(),Yl(c,...$l(l))}};for(let s of["touchstart","touchmove","touchend","touchcancel"])rr.addEventListener(s,i,{passive:!1});rr.addEventListener("pointerdown",(s)=>{if(s.button>0||s.pointerType==="touch"||!e())return;try{rr.setPointerCapture(s.pointerId)}catch{}Yl(s.pointerId,...$l(s))}),rr.addEventListener("pointermove",(s)=>{if(!Fn.has(s.pointerId))return;let r=s.getCoalescedEvents?.()??[];t(s.pointerId,r.length?r:[s])});for(let s of["pointerup","pointercancel","lostpointercapture"])rr.addEventListener(s,(r)=>n(r.pointerId));for(let s of["touchstart","touchmove"])addEventListener(s,(r)=>vm(r.touches.length),{passive:!0});for(let s of["pointerup","touchend","click"])addEventListener(s,()=>{if(!Fn.size)ed()});for(let s of["pointerup","click"])Pn("#solo").addEventListener(s,()=>dd("solo")),Pn("#team").addEventListener(s,()=>dd("team"));document.addEventListener("visibilitychange",()=>{if(document.hidden)or()}),addEventListener("pagehide",or),Pn("#help").addEventListener("click",()=>hd())}var Am=0;requestAnimationFrame(function e(t){for(let n of Fn.values())mt.draw(n);if(On.frame(performance.now()),Kl?.frame(),t-Am>40)Am=t,nc();requestAnimationFrame(e)});Ha();yd();if(rn){dd("solo"),Bl(()=>{if(!Ln.hidden)qa();if(!sd(Gr()).includes(mt.sheet))Ql("leer")});for(let e of["pointerdown","pointerup"])addEventListener(e,mm,{capture:!0});document.addEventListener("visibilitychange",()=>{if(document.hidden)Wr()}),setTimeout(()=>On.warm(),600),setInterval(()=>{if(!Fn.size&&!bs)or()},15e3)}else Dm();
