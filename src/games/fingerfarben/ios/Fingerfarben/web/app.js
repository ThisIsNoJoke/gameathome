(()=>{var Mt=1600,xt=1200,Vi=["#e5322d","#ff8a1f","#ffd21f","#9bd32c","#23964a","#1fb8b0","#2f7de0","#5b3fc4","#f56bb0","#8a5230","#f4bd94","#2b2b33"],Fn=Vi.length,Qs=[26,60,120],Ll=["Glatt","Wachsmalstift","Glitzer","Punkte","Streifen","Sterne","Herzen","Karo","Wellen","Fell","Mauer","Schuppen"],ni=Ll.length,Ei=["leer","leer-2","bagger","radlader","kipper","mischer","kran","walze","traktor","feuerwehr","zug","flugzeug","rennwagen","rennen","polizei","krankenwagen","bus","motorrad","monstertruck","muellauto","gueterzug","hubschrauber","marienkaefer","krake","fisch","schmetterling","katze","dino","schildkroete","pinguin","eule","roboter","haus","auto","rakete","boot","blume","eis","schneemann","formen"],Pl=6,La={bagger:4,feuerwehr:4,rennwagen:4,dino:4,katze:4,fisch:4,rakete:4,eis:4,auto:4,schmetterling:4},hd=60,er=-2,Pa=40,Da=2e4,Dl=4e5;var am=20,kr=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n;function Fl(e,t){if(!Array.isArray(e)||!e.length||e.length%2||e.length>t)return null;if(!e.every((n)=>typeof n==="number"&&Number.isFinite(n)))return null;return e.map((n,i)=>Math.round(Math.max(-100,Math.min((i%2?xt:Mt)+100,n))))}function Ul(e){if(!e||typeof e!=="object")return null;let t=e,n=Fl(t.pts,Da);if(!n||!ud(t.id))return null;if(!kr(t.tex,0,ni)||!kr(t.color,0,Fn)||!kr(t.size,0,Qs.length-1)||!kr(t.region,er,hd))return null;return{id:t.id,tex:t.tex,color:t.color,size:t.size,region:t.region,pts:n,done:t.done===!0}}var ud=(e)=>typeof e==="string"&&/^[a-z0-9]{4,12}-\d{1,9}$/.test(e);function om(e){if(!e||typeof e!=="object")return null;let t=e;if(t.t==="play")return kr(t.variant,0,Pl-1)?{t:"play",on:t.on===!0,variant:t.variant}:null;if(t.t==="begin"){let i=Ul(t.stroke);return i&&{t:"begin",stroke:i}}if(t.t==="sheet"){if(!Ei.includes(t.sheet)||!Array.isArray(t.strokes))return null;let i=Dl,s=t.strokes.map(Ul).filter((r)=>!!r&&(i-=r.pts.length)>=0);return{t:"sheet",sheet:t.sheet,strokes:s}}if(!ud(t.id))return null;if(t.t==="end"||t.t==="undo")return{t:t.t,id:t.id};let n=t.t==="more"&&Fl(t.pts,Da);return n?{t:"more",id:t.id,pts:n}:null}var Nl=({id:e,tex:t,color:n,size:i,region:s,pts:r,done:a})=>({id:e,tex:t,color:n,size:i,region:s,pts:r,done:a});class Ol{code;now;maxSheet;random;conns=new Map;sheets=new Map;emptyAt=0;solos=new Set;star=null;live=null;constructor(e,t=Date.now,n=Dl,i=Math.random){this.code=e;this.now=t;this.maxSheet=n;this.random=i}join(e){if(this.conns.set(e,null),!e.watch)return;this.show(e,this.busiest()??"leer"),this.direct(!0)}leave(e){if(this.finish(e),this.conns.delete(e),this.solos.delete(e),!this.conns.size)this.emptyAt=this.now();this.who()}receive(e,t){let n;try{n=JSON.parse(typeof t==="string"?t:new TextDecoder().decode(t))}catch{return}if(!n||typeof n!=="object"||e.watch||!this.conns.has(e))return;if(n.t==="quit")return this.cast({t:"quit"});if(n.t==="solo"){if(this.finish(e),this.conns.set(e,null),this.solos.add(e),n.wand===!0)this.star=e;return this.who()}if(n.t==="mirror"){let a=e===this.live&&om(n.m);if(a){for(let o of this.conns.keys())if(o.watch)o.send(JSON.stringify(a))}return}if(n.t==="open"){if(!Ei.includes(n.sheet))return;return this.solos.delete(e),this.finish(e),this.show(e,n.sheet),this.who()}let i=this.conns.get(e);if(!i)return;let s=this.sheet(i);if(n.t==="begin")return this.begin(e,i,s,n.stroke);if(n.t==="play")return this.play(i,n.on===!0);if(n.t==="undo"){this.play(i,!1);let a=s.strokes.findLastIndex((l)=>l.pid===e.pid&&l.done);if(a<0||a<s.strokes.length-Pa)return;let[o]=s.strokes.splice(a,1);return s.numbers-=o.pts.length,this.cast({t:"undo",id:o.id},i)}if(n.t==="clear")return this.play(i,!1),this.sheets.delete(i),this.cast({t:"sheet",sheet:i,strokes:[]},i);let r=s.strokes.findLast((a)=>a.id===n.id&&a.by===e&&!a.done);if(!r)return;if(n.t==="end")r.done=!0,this.cast({t:"end",id:r.id},i,e);else if(n.t==="more"){let a=Fl(n.pts,Da-r.pts.length);if(!a)return;for(let o of a)r.pts.push(o);s.numbers+=a.length,this.cast({t:"more",id:r.id,pts:a},i,e),this.trim(s)}}next(e,t){if(t.variant<0)return 0;let n=Array.from({length:La[e]??Pl},(s,r)=>r);t.seen.push(t.variant);let i=n.filter((s)=>!t.seen.includes(s));if(!i.length)t.seen=[t.variant],i=n.filter((s)=>s!==t.variant);return i[Math.floor(this.random()*i.length)]}play(e,t){let n=this.sheet(e);if(n.playing===t)return;if(n.playing=t,t)n.variant=this.next(e,n);this.cast({t:"play",on:t,variant:Math.max(0,n.variant)},e)}save(){return JSON.stringify([...this.sheets].filter(([,e])=>e.strokes.length).map(([e,t])=>[e,t.strokes.map(Nl)]))}restore(e,t){let n;try{n=JSON.parse(t)}catch{return}if(!Array.isArray(n))return;for(let[i,s]of n){if(!Ei.includes(i)||!Array.isArray(s))continue;let r=this.sheet(i);for(let a of s){this.begin(e,i,r,a);for(let o of r.strokes.slice(-1))o.done=!0}}}begin(e,t,n,i){let s=Ul(i);if(!s)return;let r=n.strokes.findIndex((o)=>o.id===s.id);if(r>=0&&n.strokes[r].pid!==e.pid)return;if(n.strokes.filter((o)=>o.by===e&&!o.done).length>=am)return;let a={...s,done:!1,pid:e.pid,by:e};if(r>=0)n.numbers-=n.strokes[r].pts.length,n.strokes[r]=a;else n.strokes.push(a);n.numbers+=a.pts.length,this.cast({t:"begin",stroke:Nl(a)},t,e),this.trim(n)}trim(e){while(e.numbers>this.maxSheet&&e.strokes[0]?.done)e.numbers-=e.strokes.shift().pts.length}sheet(e){let t=this.sheets.get(e);if(!t)this.sheets.set(e,t={strokes:[],numbers:0,playing:!1,variant:-1,seen:[]});return t}show(e,t){let n=this.sheet(t);if(!this.count()[t])n.playing=!1;if(this.conns.set(e,t),e.send(JSON.stringify({t:"sheet",sheet:t,strokes:n.strokes.map(Nl)})),n.playing)e.send(JSON.stringify({t:"play",on:!0,variant:Math.max(0,n.variant)}))}finish(e){let t=this.conns.get(e);if(!t)return;for(let n of this.sheet(t).strokes)if(n.by===e&&!n.done)n.done=!0,this.cast({t:"end",id:n.id},t,e)}count(){let e={};for(let[t,n]of this.conns)if(n&&!t.watch)e[n]=(e[n]??0)+1;return e}busiest(){return Object.entries(this.count()).sort((e,t)=>t[1]-e[1])[0]?.[0]??null}who(){this.cast({t:"who",count:this.count()});let e=this.busiest(),t=this.count();if(e){for(let[n,i]of this.conns)if(n.watch&&(t[i]??0)<t[e])this.show(n,e)}this.direct()}direct(e=!1){let t=[...this.conns.keys()].filter((i)=>i.watch);if(!this.star||!this.solos.has(this.star))this.star=[...this.solos].at(-1)??null;let n=t.length&&!this.busiest()?this.star:null;if(n===this.live&&!e)return;if(this.live&&this.live!==n)this.live.send(JSON.stringify({t:"mirror",on:!1}));if(this.live=n,!n)return;for(let i of t)this.conns.set(i,null);n.send(JSON.stringify({t:"mirror",on:!0}))}cast(e,t,n){let i=JSON.stringify(e);for(let[s,r]of this.conns)if(s!==n&&(!t||r===t))s.send(i)}}var Zd="188";var qd=0,pc=1,$d=2;var ea=1,Yd=2,xr=3,vr=0,Pn=1,mn=2,Ts=0,ta=1,mc=2,gc=3,_c=4,Jd=5;var yr=100,Kd=101,jd=102,Qd=103,ef=104,tf=200,nf=201,sf=202,rf=203,af=204,of=205,lf=206,cf=207,hf=208,uf=209,df=210,ff=211,pf=212,mf=213,gf=214,_f=0,xf=1,vf=2,xc=3,yf=4,Mf=5,bf=6,Sf=7,wf=0,Tf=1,Ef=2,pi=0,vc=1,yc=2,Mc=3,bc=4,Sc=5,wc=6,Tc=7;var Es=301,$i=302,na=303,ia=304,uo=1e3,fo=1001,po=1002,zn=1003,mo=1004;var Ec=1005;var $n=1006,Af=1007;var Mr=1008;var oi=1009,Cf=1010,Rf=1011,sa=1012,Ac=1013,Yi=1014,mi=1015,gi=1016,Cc=1017,Rc=1018,As=1020,If=35902,Lf=35899,Pf=1021,Df=1022,Ui=1023,Cs=1026,Fi=1027,Nf=1028,Ic=1029,Rs=1030,Lc=1031;var Pc=1033,go=33776,_o=33777,xo=33778,vo=33779,Dc=35840,Nc=35841,Uc=35842,Fc=35843,Oc=36196,Bc=37492,zc=37496,kc=37488,Hc=37489,yo=37490,Gc=37491,Vc=37808,Wc=37809,Xc=37810,Zc=37811,qc=37812,$c=37813,Yc=37814,Jc=37815,Kc=37816,jc=37817,Qc=37818,eh=37819,th=37820,nh=37821,ih=36492,sh=36494,rh=36495,ah=36283,oh=36284,Mo=36285,lh=36286;var ch=0,Uf=1,Is="",Ls="srgb",hh="srgb-linear",uh="linear",Pt="srgb";var Ff=512,Of=513,Bf=514,dh=515,zf=516,kf=517,fh=518,ph=519;var mh="300 es",gh=2e3;function lm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var cm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")cm.Float16Array=Float16Array;function hm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Jr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Hf(){let e=Jr("canvas");return e.style.display="block",e}var dd={},gr=null;function _h(...e){let t="THREE."+e.shift();if(gr)gr("log",t,...e);else console.log(t,...e)}function Gf(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ze(...e){e=Gf(e);let t="THREE."+e.shift();if(gr)gr("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Xe(...e){e=Gf(e);let t="THREE."+e.shift();if(gr)gr("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function fi(...e){let t=e.join(" ");if(t in dd)return;dd[t]=!0,Ze(...e)}function Vf(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Wf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Oi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bl=Math.PI/180,lo=180/Math.PI;function br(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[e&255]+xn[e>>8&255]+xn[e>>16&255]+xn[e>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[n&63|128]+xn[n>>8&255]+"-"+xn[n>>16&255]+xn[n>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function lt(e,t,n){return Math.max(t,Math.min(n,e))}function um(e,t){return(e%t+t)%t}function zl(e,t,n){return(1-n)*e+n*t}function bo(e){return Math.pow(2,Math.floor(Math.log2(e)))}function xh(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dm(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=xh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function fm(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=xh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class pe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],f=s[r+2],_=s[r+3];if(h!==_||o!==u||l!==d||c!==f){let x=o*u+l*d+c*f+h*_;if(x<0)u=-u,d=-d,f=-f,_=-_,x=-x;let g=1-a;if(x<.9995){let p=Math.acos(x),w=Math.sin(p);g=Math.sin(g*p)/w,a=Math.sin(a*p)/w,o=o*g+u*a,l=l*g+d*a,c=c*g+f*a,h=h*g+_*a}else{o=o*g+u*a,l=l*g+d*a,c=c*g+f*a,h=h*g+_*a;let p=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=p,l*=p,c*=p,h*=p}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],f=s[r+3];return e[t]=a*f+c*h+o*d-l*u,e[t+1]=o*f+c*u+l*h-a*d,e[t+2]=l*f+c*d+a*u-o*h,e[t+3]=c*f-a*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"YXZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"ZXY":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"ZYX":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"YZX":this._x=u*c*h+l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h-u*d*f;break;case"XZY":this._x=u*c*h-l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h+u*d*f;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var kl=new O,fd=new Bi;class Je{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],f=n[8],_=i[0],x=i[3],g=i[6],p=i[1],w=i[4],v=i[7],M=i[2],T=i[5],E=i[8];return s[0]=r*_+a*p+o*M,s[3]=r*x+a*w+o*T,s[6]=r*g+a*v+o*E,s[1]=l*_+c*p+h*M,s[4]=l*x+c*w+h*T,s[7]=l*g+c*v+h*E,s[2]=u*_+d*p+f*M,s[5]=u*x+d*w+f*T,s[8]=u*g+d*v+f*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,f=t*h+n*u+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=h*_,e[1]=(i*l-c*n)*_,e[2]=(a*n-i*r)*_,e[3]=u*_,e[4]=(c*t-i*o)*_,e[5]=(i*s-a*t)*_,e[6]=d*_,e[7]=(n*o-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hl.makeScale(e,t)),this}rotate(e){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hl.makeRotation(-e)),this}translate(e,t){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hl.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Hl=new Je,pd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:pd,fromXYZ:md,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:pd,fromXYZ:md,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ht=pm();function Di(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function mr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var tr;class vh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(tr===void 0)tr=Jr("canvas");tr.width=e.width,tr.height=e.height;let i=tr.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Di(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Di(t[n]/255)*255);else t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var mm=0;class ra{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Gl(i[r].image));else s.push(Gl(i[r]))}else s=Gl(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Gl(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return vh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Ze("Texture: Unable to serialize Texture."),{}}var gm=0,Vl=new O;class pn extends Oi{constructor(e=pn.DEFAULT_IMAGE,t=pn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=pn.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=br(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=300;pn.DEFAULT_ANISOTROPY=1;class Ht{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],f=o[9],_=o[2],x=o[6],g=o[10];if(Math.abs(c-u)<.01&&Math.abs(h-_)<.01&&Math.abs(f-x)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+_)<.1&&Math.abs(f+x)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,v=(d+1)/2,M=(g+1)/2,T=(c+u)/4,E=(h+_)/4,m=(f+x)/4;if(w>v&&w>M)if(w<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(w),i=T/n,s=E/n;else if(v>M)if(v<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(v),n=T/i,s=m/i;else if(M<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(M),n=E/s,i=m/s;return this.set(n,i,s,t),this}let p=Math.sqrt((x-f)*(x-f)+(h-_)*(h-_)+(u-c)*(u-c));if(Math.abs(p)<.001)p=1;return this.x=(x-f)/p,this.y=(h-_)/p,this.z=(u-c)/p,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yh extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new pn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ra(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends yh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class So extends pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mh extends pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ct{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,u,d,f,_,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,u,d,f,_,x)}set(e,t,n,i,s,r,a,o,l,c,h,u,d,f,_,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=u,g[3]=d,g[7]=f,g[11]=_,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/nr.setFromMatrixColumn(e,0).length(),s=1/nr.setFromMatrixColumn(e,1).length(),r=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,f=a*c,_=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=d+f*l,t[5]=u-_*l,t[9]=-a*o,t[2]=_-u*l,t[6]=f+d*l,t[10]=r*o}else if(e.order==="YXZ"){let u=o*c,d=o*h,f=l*c,_=l*h;t[0]=u+_*a,t[4]=f*a-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=d*a-f,t[6]=_+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*c,d=o*h,f=l*c,_=l*h;t[0]=u-_*a,t[4]=-r*h,t[8]=f+d*a,t[1]=d+f*a,t[5]=r*c,t[9]=_-u*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*c,d=r*h,f=a*c,_=a*h;t[0]=o*c,t[4]=f*l-d,t[8]=u*l+_,t[1]=o*h,t[5]=_*l+u,t[9]=d*l-f,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,d=r*l,f=a*o,_=a*l;t[0]=o*c,t[4]=_-u*h,t[8]=f*h+d,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+f,t[10]=u-_*h}else if(e.order==="XZY"){let u=r*o,d=r*l,f=a*o,_=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=u*h+_,t[5]=r*c,t[9]=d*h-f,t[2]=f*h-d,t[6]=a*c,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_m,e,xm)}lookAt(e,t,n){let i=this.elements;if(On.subVectors(e,t),On.lengthSq()===0)On.z=1;if(On.normalize(),Wi.crossVectors(n,On),Wi.lengthSq()===0){if(Math.abs(n.z)===1)On.x+=1e-4;else On.z+=1e-4;On.normalize(),Wi.crossVectors(n,On)}return Wi.normalize(),Na.crossVectors(On,Wi),i[0]=Wi.x,i[4]=Na.x,i[8]=On.x,i[1]=Wi.y,i[5]=Na.y,i[9]=On.y,i[2]=Wi.z,i[6]=Na.z,i[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],f=n[2],_=n[6],x=n[10],g=n[14],p=n[3],w=n[7],v=n[11],M=n[15],T=i[0],E=i[4],m=i[8],S=i[12],C=i[1],F=i[5],P=i[9],G=i[13],L=i[2],D=i[6],H=i[10],Z=i[14],B=i[3],Q=i[7],q=i[11],j=i[15];return s[0]=r*T+a*C+o*L+l*B,s[4]=r*E+a*F+o*D+l*Q,s[8]=r*m+a*P+o*H+l*q,s[12]=r*S+a*G+o*Z+l*j,s[1]=c*T+h*C+u*L+d*B,s[5]=c*E+h*F+u*D+d*Q,s[9]=c*m+h*P+u*H+d*q,s[13]=c*S+h*G+u*Z+d*j,s[2]=f*T+_*C+x*L+g*B,s[6]=f*E+_*F+x*D+g*Q,s[10]=f*m+_*P+x*H+g*q,s[14]=f*S+_*G+x*Z+g*j,s[3]=p*T+w*C+v*L+M*B,s[7]=p*E+w*F+v*D+M*Q,s[11]=p*m+w*P+v*H+M*q,s[15]=p*S+w*G+v*Z+M*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],f=e[3],_=e[7],x=e[11],g=e[15],p=o*d-l*u,w=a*d-l*h,v=a*u-o*h,M=r*d-l*c,T=r*u-o*c,E=r*h-a*c;return t*(_*p-x*w+g*v)-n*(f*p-x*M+g*T)+i*(f*w-_*M+g*E)-s*(f*v-_*T+x*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],f=e[12],_=e[13],x=e[14],g=e[15],p=t*a-n*r,w=t*o-i*r,v=t*l-s*r,M=n*o-i*a,T=n*l-s*a,E=i*l-s*o,m=c*_-h*f,S=c*x-u*f,C=c*g-d*f,F=h*x-u*_,P=h*g-d*_,G=u*g-d*x,L=p*G-w*P+v*F+M*C-T*S+E*m;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return e[0]=(a*G-o*P+l*F)*D,e[1]=(i*P-n*G-s*F)*D,e[2]=(_*E-x*T+g*M)*D,e[3]=(u*T-h*E-d*M)*D,e[4]=(o*C-r*G-l*S)*D,e[5]=(t*G-i*C+s*S)*D,e[6]=(x*v-f*E-g*w)*D,e[7]=(c*E-u*v+d*w)*D,e[8]=(r*P-a*C+l*m)*D,e[9]=(n*C-t*P-s*m)*D,e[10]=(f*T-_*v+g*p)*D,e[11]=(h*v-c*T-d*p)*D,e[12]=(a*S-r*F-o*m)*D,e[13]=(t*F-n*S+i*m)*D,e[14]=(_*w-f*M-x*p)*D,e[15]=(c*M-h*w+u*p)*D,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,f=s*h,_=r*c,x=r*h,g=a*h,p=o*l,w=o*c,v=o*h,{x:M,y:T,z:E}=n;return i[0]=(1-(_+g))*M,i[1]=(d+v)*M,i[2]=(f-w)*M,i[3]=0,i[4]=(d-v)*T,i[5]=(1-(u+g))*T,i[6]=(x+p)*T,i[7]=0,i[8]=(f+w)*E,i[9]=(x-p)*E,i[10]=(1-(u+_))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=nr.set(i[0],i[1],i[2]).length(),a=nr.set(i[4],i[5],i[6]).length(),o=nr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ii.copy(this);let l=1/r,c=1/a,h=1/o;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=c,ii.elements[5]*=c,ii.elements[6]*=c,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,t.setFromRotationMatrix(ii),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,_;if(o)f=s/(r-s),_=r*s/(r-s);else if(a===2e3)f=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),f,_;if(o)f=1/(r-s),_=r/(r-s);else if(a===2e3)f=-2/(r-s),_=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var nr=new O,ii=new Ct,_m=new O(0,0,0),xm=new O(1,1,1),Wi=new O,Na=new O,On=new O,gd=new Ct,_d=new Bi;class Ni{constructor(e=0,t=0,n=0,i=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-lt(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-lt(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class wo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var vm=0,xd=new O,ir=new Bi,Ai=new Ct,Ua=new O,Hr=new O,ym=new O,Mm=new Bi,vd=new O(1,0,0),yd=new O(0,1,0),Md=new O(0,0,1),bd={type:"added"},bm={type:"removed"},sr={type:"childadded",child:null},Wl={type:"childremoved",child:null},Xl=!0,Zl=!0;class yn extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();let e=new O,t=new Ni,n=new Bi,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Je}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=Xl,this.matrixWorldAutoUpdate=Zl,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(vd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(Md,e)}translateOnAxis(e,t){return xd.copy(e).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(Md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Ua.copy(e);else Ua.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ai.lookAt(Hr,Ua,this.up);else Ai.lookAt(Ua,Hr,this.up);if(this.quaternion.setFromRotationMatrix(Ai),i)Ai.extractRotation(i.matrixWorld),ir.setFromRotationMatrix(Ai),this.quaternion.premultiply(ir.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Xe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bd),sr.child=e,this.dispatchEvent(sr),sr.child=null;else Xe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(bm),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld);return e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bd),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl=e}}yn.DEFAULT_UP=new O(0,1,0);class Bt extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}var Sm={type:"move"};class aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,n),g=this._getHandJoint(l,_);if(x!==null)g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius;g.visible=x!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,f=.005;if(l.inputState.pinching&&u>d+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Sm)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},_s={h:0,s:0,l:0};function ql(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class tt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=um(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ql(r,s,e+.3333333333333333),this.g=ql(r,s,e),this.b=ql(r,s,e-.3333333333333333)}return ht.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ze("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Xf[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Ze("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ht.workingToColorSpace(vn.copy(this),e),Math.round(lt(vn.r*255,0,255))*65536+Math.round(lt(vn.g*255,0,255))*256+Math.round(lt(vn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(vn.copy(this),t);let{r:n,g:i,b:s}=vn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e="srgb"){ht.workingToColorSpace(vn.copy(this),e);let{r:t,g:n,b:i}=vn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(si),e.getHSL(_s),si.s===0)si.h=_s.h;if(_s.s===0)_s.h=si.h;let n=zl(si.h,_s.h,t),i=zl(si.s,_s.s,t),s=zl(si.l,_s.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var vn=new tt;tt.NAMES=Xf;class To extends yn{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var ri=new O,Ci=new O,$l=new O,Ri=new O,rr=new O,ar=new O,Sd=new O,Yl=new O,Jl=new O,Kl=new O,jl=new Ht,Ql=new Ht,ec=new Ht;class Pi{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ri.subVectors(e,t),i.cross(ri);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ri.subVectors(i,t),Ci.subVectors(n,t),$l.subVectors(e,t);let r=ri.dot(ri),a=ri.dot(Ci),o=ri.dot($l),l=Ci.dot(Ci),c=Ci.dot($l),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,f=(r*c-a*o)*u;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Ri)===null)return!1;return Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Ri)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Ri.x),o.addScaledVector(r,Ri.y),o.addScaledVector(a,Ri.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return jl.setScalar(0),Ql.setScalar(0),ec.setScalar(0),jl.fromBufferAttribute(e,t),Ql.fromBufferAttribute(e,n),ec.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(jl,s.x),r.addScaledVector(Ql,s.y),r.addScaledVector(ec,s.z),r}static isFrontFacing(e,t,n,i){return ri.subVectors(n,t),Ci.subVectors(e,t),ri.cross(Ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ri.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Pi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;rr.subVectors(i,n),ar.subVectors(s,n),Yl.subVectors(e,n);let o=rr.dot(Yl),l=ar.dot(Yl);if(o<=0&&l<=0)return t.copy(n);Jl.subVectors(e,i);let c=rr.dot(Jl),h=ar.dot(Jl);if(c>=0&&h<=c)return t.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(rr,r);Kl.subVectors(e,s);let d=rr.dot(Kl),f=ar.dot(Kl);if(f>=0&&d<=f)return t.copy(s);let _=d*l-o*f;if(_<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(ar,a);let x=c*f-d*h;if(x<=0&&h-c>=0&&d-f>=0)return Sd.subVectors(s,i),a=(h-c)/(h-c+(d-f)),t.copy(i).addScaledVector(Sd,a);let g=1/(x+_+u);return r=_*g,a=u*g,t.copy(n).addScaledVector(rr,r).addScaledVector(ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class zi{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,ai);else ai.fromBufferAttribute(s,r);ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Fa.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Fa.copy(n.boundingBox)}Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Gr),Oa.subVectors(this.max,Gr),or.subVectors(e.a,Gr),lr.subVectors(e.b,Gr),cr.subVectors(e.c,Gr),!tc(wm,or,lr,cr,Oa))return!1;Xi.subVectors(lr,or),Zi.subVectors(cr,lr),xs.subVectors(or,cr);let t=[0,-Xi.z,Xi.y,0,-Zi.z,Zi.y,0,-xs.z,xs.y,Xi.z,0,-Xi.x,Zi.z,0,-Zi.x,xs.z,0,-xs.x,-Xi.y,Xi.x,0,-Zi.y,Zi.x,0,-xs.y,xs.x,0];if(!tc(t,or,lr,cr,Oa))return!1;return Ba.crossVectors(Xi,Zi),t=[Ba.x,Ba.y,Ba.z],tc(t,or,lr,cr,Oa)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Ii=[new O,new O,new O,new O,new O,new O,new O,new O],ai=new O,Fa=new zi,or=new O,lr=new O,cr=new O,Xi=new O,Zi=new O,xs=new O,Gr=new O,Oa=new O,Ba=new O,vs=new O,wm=[1,0,0,0,1,0,0,0,1];function tc(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){vs.fromArray(e,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=t.dot(vs),c=n.dot(vs),h=i.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qt=new O,za=new pe,Tm=0;class Zt extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?xh(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fm(e,this.array)}}class Eo extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ao extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Rt extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Em=new zi,Vr=new O,nc=new O;class Ps{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Em.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(nc)),this.expandByPoint(Vr.copy(e.center).sub(nc));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Am=0,qn=new Ct,ic=new yn,hr=new O,Bn=new zi,Wr=new zi,hi=new O,ka=new O,Ha=new O;class $t extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(lm(e)?Ao:Eo)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return ic.lookAt(e),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new zi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Bn.setFromBufferAttribute(s),this.morphTargetsRelative)ka.addVectors(this.boundingBox.min,Bn.min),Ha.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(ka),this.boundingBox.expandByPoint(Ha);else this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ps;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Wr.setFromBufferAttribute(a),this.morphTargetsRelative)ka.addVectors(Bn.min,Wr.min),Ha.addVectors(Bn.max,Wr.max),Bn.expandByPoint(ka),Bn.expandByPoint(Ha);else Bn.expandByPoint(Wr.min),Bn.expandByPoint(Wr.max)}Bn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)hi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(hi));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(hi.fromBufferAttribute(a,l),o)hr.fromBufferAttribute(e,l),hi.add(hr);i=Math.max(i,n.distanceToSquared(hi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)a[S]=new O,o[S]=new O;let c=new O,h=new O,u=new O,d=new pe,f=new pe,_=new pe,x=new O,g=new O;function p(S,C,F){l[S]=l[C]=l[F]=1,c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,F),d.fromBufferAttribute(s,S),f.fromBufferAttribute(s,C),_.fromBufferAttribute(s,F),h.sub(c),u.sub(c),f.sub(d),_.sub(d);let P=1/(f.x*_.y-_.x*f.y);if(!isFinite(P))return;x.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(P),a[S].add(x),a[C].add(x),a[F].add(x),o[S].add(g),o[C].add(g),o[F].add(g)}let w=this.groups;if(w.length===0)w=[{start:0,count:e.count}];for(let S=0,C=w.length;S<C;++S){let F=w[S],{start:P,count:G}=F;for(let L=P,D=Math.min(e.count,P+G);L<D;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new O,M=new O,T=new O,E=new O;function m(S){T.fromBufferAttribute(i,S),E.copy(T);let C=a[S];if(v.copy(C),v.sub(T.multiplyScalar(T.dot(C))).normalize(),v.lengthSq()===0){if(Math.abs(E.x)<.9)v.set(1,0,0);else v.set(0,1,0);v.crossVectors(E,v).normalize()}M.crossVectors(E,C);let P=M.dot(o[S])<0?-1:1;r.setXYZW(S,v.x,v.y,v.z,P)}for(let S=0,C=n.count;S<C;++S)if(l[S])m(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new O,s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),_=e.getX(u+1),x=e.getX(u+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),a.add(c),o.add(c),l.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hi.fromBufferAttribute(e,t),hi.normalize(),e.setXYZ(t,hi.x,hi.y,hi.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,f=0;for(let _=0,x=o.length;_<x;_++){if(a.isInterleavedBufferAttribute)d=o[_]*a.data.stride+a.offset;else d=o[_]*c;for(let g=0;g<c;g++)u[f++]=l[d++]}return new Zt(u,c,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new $t,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var sc=new O,Cm=new O,Rm=new Je;class di{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=sc.subVectors(n,t).cross(Cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(sc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rm.getNormalMatrix(e),i=this.coplanarPoint(sc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Im=0;class Ds extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=br(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new tt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new di().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new pe().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Li=new O,rc=new O,Ga=new O,Va=new O;class bh{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){rc.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),Va.copy(this.origin).sub(rc);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Ga),a=Va.dot(this.direction),o=-Va.dot(Ga),l=Va.lengthSq(),c=Math.abs(1-r*r),h,u,d,f;if(c>0)if(h=r*o-a,u=r*a-o,f=s*c,h>=0)if(u>=-f)if(u<=f){let _=1/c;h*=_,u*=_,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-f)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=f)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(rc).addScaledVector(Ga,u);return d}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),i=Li.dot(Li)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h;else a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,f=t.x-r.x,_=t.y-r.y,x=t.z-r.z,g=n.x-r.x,p=n.y-r.y,w=n.z-r.z,v=Math.abs(o),M=Math.abs(l),T=Math.abs(c),E,m,S,C,F,P,G,L,D,H,Z,B;if(v>=M&&v>=T)if(S=o,P=h,D=f,B=g,o>=0)E=l,m=c,C=u,F=d,G=_,L=x,H=p,Z=w;else E=c,m=l,C=d,F=u,G=x,L=_,H=w,Z=p;else if(M>=T)if(S=l,P=u,D=_,B=p,l>=0)E=c,m=o,C=d,F=h,G=x,L=f,H=w,Z=g;else E=o,m=c,C=h,F=d,G=f,L=x,H=g,Z=w;else if(S=c,P=d,D=x,B=w,c>=0)E=o,m=l,C=h,F=u,G=f,L=_,H=g,Z=p;else E=l,m=o,C=u,F=h,G=_,L=f,H=p,Z=g;if(S===0)return null;let Q=E/S,q=m/S,j=1/S,Re=C-Q*P,we=F-q*P,ee=G-Q*D,ae=L-q*D,Le=H-Q*B,ze=Z-q*B,Be=Le*ae-ze*ee,Te=Re*ze-we*Le,pt=ee*we-ae*Re;if(i){if(Be<0||Te<0||pt<0)return null}else if((Be<0||Te<0||pt<0)&&(Be>0||Te>0||pt>0))return null;let et=Be+Te+pt;if(et===0)return null;let Ve=j*(Be*P+Te*D+pt*B);if(et>0?Ve<0:Ve>0)return null;return this.at(Ve/et,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ns extends Ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var wd=new Ct,ys=new bh,Wa=new Ps,Td=new O,Xa=new O,Za=new O,qa=new O,Ed=new O,Ad=new O,Cd=new O,$a=new pe,Ya=new pe,Ja=new pe,ac=new Ht,Ka=new Ht,Rd=new O,ja=new O;class Et extends yn{constructor(e=new $t,t=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ka.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(ac.fromBufferAttribute(r[l],t),a)Ka.addScaledVector(ac,h);else Ka.addScaledVector(ac.sub(n),h)}n.add(Ka)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),ys.copy(e.ray).recast(e.near),Wa.containsPoint(ys.origin)===!1){if(ys.intersectSphere(Wa,Td)===null)return;if(ys.origin.distanceToSquared(Td)>(e.far-e.near)**2)return}if(wd.copy(s).invert(),ys.copy(e.ray).applyMatrix4(wd),n.boundingBox!==null){if(ys.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ys)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let f=0,_=u.length;f<_;f++){let x=u[f],g=r[x.materialIndex],p=Math.max(x.start,d.start),w=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let v=p,M=w;v<M;v+=3){let T=a.getX(v),E=a.getX(v+1),m=a.getX(v+2);if(i=Qa(this,g,e,n,l,c,h,T,E,m),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let x=f,g=_;x<g;x+=3){let p=a.getX(x),w=a.getX(x+1),v=a.getX(x+2);if(i=Qa(this,r,e,n,l,c,h,p,w,v),i)i.faceIndex=Math.floor(x/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,_=u.length;f<_;f++){let x=u[f],g=r[x.materialIndex],p=Math.max(x.start,d.start),w=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let v=p,M=w;v<M;v+=3){let T=v,E=v+1,m=v+2;if(i=Qa(this,g,e,n,l,c,h,T,E,m),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let x=f,g=_;x<g;x+=3){let p=x,w=x+1,v=x+2;if(i=Qa(this,r,e,n,l,c,h,p,w,v),i)i.faceIndex=Math.floor(x/3),t.push(i)}}}}function Lm(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;ja.copy(o),ja.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ja);if(c<n.near||c>n.far)return null;return{distance:c,point:ja.clone(),object:e}}function Qa(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Xa),e.getVertexAttribute("position",l,Za),e.getVertexAttribute("position",c,qa);let h=Lm(e,t,n,i,Xa,Za,qa,Rd);if(h){let u=new O;if(Pi.getBarycoord(Rd,Xa,Za,qa,u),s)e.getVertexAttribute("uv",o,$a),e.getVertexAttribute("uv",l,Ya),e.getVertexAttribute("uv",c,Ja),h.uv=new pe().addScaledVector($a,u.x).addScaledVector(Ya,u.y).addScaledVector(Ja,u.z);if(r)e.getVertexAttribute("uv1",o,$a),e.getVertexAttribute("uv1",l,Ya),e.getVertexAttribute("uv1",c,Ja),h.uv1=new pe().addScaledVector($a,u.x).addScaledVector(Ya,u.y).addScaledVector(Ja,u.z);if(a){if(e.getVertexAttribute("normal",o,Ed),e.getVertexAttribute("normal",l,Ad),e.getVertexAttribute("normal",c,Cd),h.normal=new O().addScaledVector(Ed,u.x).addScaledVector(Ad,u.y).addScaledVector(Cd,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new O,materialIndex:0};Pi.getNormal(Xa,Za,qa,d.normal),h.face=d,h.barycoord=u}return h}class Co extends pn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class co extends Zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var ur=new Ct,Id=new Ct,eo=[],Ld=new zi,Pm=new Ct,Xr=new Et,Zr=new Ps;class Ro extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new co(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Pm)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new zi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Ld.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ps;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Zr.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,ur),Id.multiplyMatrices(n,ur),Xr.matrixWorld=Id,Xr.raycast(e,eo);for(let r=0,a=eo.length;r<a;r++){let o=eo[r];o.instanceId=s,o.object=this,t.push(o)}eo.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new co(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Co(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Ms=new Ps,Dm=new pe(.5,.5),to=new O;class Ss{constructor(e=new di,t=new di,n=new di,i=new di,s=new di,r=new di){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],_=s[9],x=s[10],g=s[11],p=s[12],w=s[13],v=s[14],M=s[15];if(i[0].setComponents(l-r,d-c,g-f,M-p).normalize(),i[1].setComponents(l+r,d+c,g+f,M+p).normalize(),i[2].setComponents(l+a,d+h,g+_,M+w).normalize(),i[3].setComponents(l-a,d-h,g-_,M-w).normalize(),n)i[4].setComponents(o,u,x,v).normalize(),i[5].setComponents(l-o,d-u,g-x,M-v).normalize();else if(i[4].setComponents(l-o,d-u,g-x,M-v).normalize(),t===2e3)i[5].setComponents(l+o,d+u,g+x,M+v).normalize();else if(t===2001)i[5].setComponents(o,u,x,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=Dm.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(to.x=i.normal.x>0?e.max.x:e.min.x,to.y=i.normal.y>0?e.max.y:e.min.y,to.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(to)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Pd=new Ct;class Io{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Pd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ss;n[i].setFromProjectionMatrix(Pd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ss;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Io().copy(this)}}class Lo extends pn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Us extends pn{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ji extends pn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Po extends Ji{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Do extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kn extends $t{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2));function f(_,x,g,p,w,v,M,T,E,m,S){let C=v/E,F=M/m,P=v/2,G=M/2,L=T/2,D=E+1,H=m+1,Z=0,B=0,Q=new O;for(let q=0;q<H;q++){let j=q*F-G;for(let Re=0;Re<D;Re++){let we=Re*C-P;Q[_]=we*p,Q[x]=j*w,Q[g]=L,l.push(Q.x,Q.y,Q.z),Q[_]=0,Q[x]=0,Q[g]=T>0?1:-1,c.push(Q.x,Q.y,Q.z),h.push(Re/E),h.push(1-q/m),Z+=1}}for(let q=0;q<m;q++)for(let j=0;j<E;j++){let Re=u+j+D*q,we=u+j+D*(q+1),ee=u+(j+1)+D*(q+1),ae=u+(j+1)+D*q;o.push(Re,we,ae),o.push(we,ee,ae),B+=6}a.addGroup(d,B,S),d+=B,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class oa extends $t{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new O,c=new pe;r.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[u]/e+1)/2,c.y=(r[u+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Hn extends $t{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],f=0,_=[],x=n/2,g=0;if(p(),r===!1){if(e>0)w(!0);if(t>0)w(!1)}this.setIndex(c),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(d,2));function p(){let v=new O,M=new O,T=0,E=(t-e)/n;for(let m=0;m<=s;m++){let S=[],C=m/s,F=C*(t-e)+e;for(let P=0;P<=i;P++){let G=P/i,L=G*o+a,D=Math.sin(L),H=Math.cos(L);M.x=F*D,M.y=-C*n+x,M.z=F*H,h.push(M.x,M.y,M.z),v.set(D,E,H).normalize(),u.push(v.x,v.y,v.z),d.push(G,1-C),S.push(f++)}_.push(S)}for(let m=0;m<i;m++)for(let S=0;S<s;S++){let C=_[S][m],F=_[S+1][m],P=_[S+1][m+1],G=_[S][m+1];if(e>0||S!==0)c.push(C,F,G),T+=3;if(t>0||S!==s-1)c.push(F,P,G),T+=3}l.addGroup(g,T,0),g+=T}function w(v){let M=f,T=new pe,E=new O,m=0,S=v===!0?e:t,C=v===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,x*C,0),u.push(0,C,0),d.push(.5,.5),f++;let F=f;for(let P=0;P<=i;P++){let L=P/i*o+a,D=Math.cos(L),H=Math.sin(L);E.x=S*H,E.y=x*C,E.z=S*D,h.push(E.x,E.y,E.z),u.push(0,C,0),T.x=D*.5+.5,T.y=H*.5*C+.5,d.push(T.x,T.y),f++}for(let P=0;P<i;P++){let G=M+P,L=F+P;if(v===!0)c.push(L,L+1,G);else c.push(L+1,L,G);m+=3}l.addGroup(g,m,v===!0?1:2),g+=m}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ki extends Hn{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Ki(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class No extends $t{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(s.slice(),3)),this.setAttribute("uv",new Rt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(p){let w=new O,v=new O,M=new O;for(let T=0;T<t.length;T+=3)d(t[T+0],w),d(t[T+1],v),d(t[T+2],M),o(w,v,M,p)}function o(p,w,v,M){let T=M+1,E=[];for(let m=0;m<=T;m++){E[m]=[];let S=p.clone().lerp(v,m/T),C=w.clone().lerp(v,m/T),F=T-m;for(let P=0;P<=F;P++)if(P===0&&m===T)E[m][P]=S;else E[m][P]=S.clone().lerp(C,P/F)}for(let m=0;m<T;m++)for(let S=0;S<2*(T-m)-1;S++){let C=Math.floor(S/2);if(S%2===0)u(E[m][C+1]),u(E[m+1][C]),u(E[m][C]);else u(E[m][C+1]),u(E[m+1][C+1]),u(E[m+1][C])}}function l(p){let w=new O;for(let v=0;v<s.length;v+=3)w.x=s[v+0],w.y=s[v+1],w.z=s[v+2],w.normalize().multiplyScalar(p),s[v+0]=w.x,s[v+1]=w.y,s[v+2]=w.z}function c(){let p=new O;for(let w=0;w<s.length;w+=3){p.x=s[w+0],p.y=s[w+1],p.z=s[w+2];let v=x(p)/2/Math.PI+.5,M=g(p)/Math.PI+.5;r.push(v,1-M)}f(),h()}function h(){for(let p=0;p<r.length;p+=6){let w=r[p+0],v=r[p+2],M=r[p+4],T=Math.max(w,v,M),E=Math.min(w,v,M);if(T>.9&&E<.1){if(w<.2)r[p+0]+=1;if(v<.2)r[p+2]+=1;if(M<.2)r[p+4]+=1}}}function u(p){s.push(p.x,p.y,p.z)}function d(p,w){let v=p*3;w.x=e[v+0],w.y=e[v+1],w.z=e[v+2]}function f(){let p=new O,w=new O,v=new O,M=new O,T=new pe,E=new pe,m=new pe;for(let S=0,C=0;S<s.length;S+=9,C+=6){p.set(s[S+0],s[S+1],s[S+2]),w.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),T.set(r[C+0],r[C+1]),E.set(r[C+2],r[C+3]),m.set(r[C+4],r[C+5]),M.copy(p).add(w).add(v).divideScalar(3);let F=x(M);_(T,C+0,p,F),_(E,C+2,w,F),_(m,C+4,v,F)}}function _(p,w,v,M){if(M<0&&p.x===1)r[w]=p.x-1;if(v.x===0&&v.z===0)r[w]=M/2/Math.PI+.5}function x(p){return Math.atan2(p.z,-p.x)}function g(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new No(e.vertices,e.indices,e.radius,e.detail)}}class Jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new pe:new O);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],s=[],r=[],a=new O,o=new Ct;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new O)}s[0]=new O,r[0]=new O;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(lt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,f))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(lt(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)d=-d;for(let f=1;f<=e;f++)s[f].applyMatrix4(o.makeRotationAxis(i[f],d*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class la extends Jn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new pe){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Sh extends la{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function wh(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Dd=new O,Nd=new O,oc=new wh,lc=new wh,cc=new wh;class ca extends Jn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Nd.subVectors(i[0],i[1]).add(i[0]),l=Nd;let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Dd.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Dd;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(c),d);if(_<1e-4)_=1;if(f<1e-4)f=_;if(x<1e-4)x=_;oc.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,f,_,x),lc.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,f,_,x),cc.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,f,_,x)}else if(this.curveType==="catmullrom")oc.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),lc.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),cc.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(oc.calc(o),lc.calc(o),cc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ud(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function Nm(e,t){let n=1-e;return n*n*t}function Um(e,t){return 2*(1-e)*e*t}function Fm(e,t){return e*e*t}function $r(e,t,n,i){return Nm(e,t)+Um(e,n)+Fm(e,i)}function Om(e,t){let n=1-e;return n*n*n*t}function Bm(e,t){let n=1-e;return 3*n*n*e*t}function zm(e,t){return 3*(1-e)*e*e*t}function km(e,t){return e*e*e*t}function Yr(e,t,n,i,s){return Om(e,t)+Bm(e,n)+zm(e,i)+km(e,s)}class Uo extends Jn{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Yr(e,i.x,s.x,r.x,a.x),Yr(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Th extends Jn{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Yr(e,i.x,s.x,r.x,a.x),Yr(e,i.y,s.y,r.y,a.y),Yr(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fo extends Jn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eh extends Jn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Oo extends Jn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set($r(e,i.x,s.x,r.x),$r(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ah extends Jn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set($r(e,i.x,s.x,r.x),$r(e,i.y,s.y,r.y),$r(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bo extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Ud(a,o.x,l.x,c.x,h.x),Ud(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}}var uc=Object.freeze({__proto__:null,ArcCurve:Sh,CatmullRomCurve3:ca,CubicBezierCurve:Uo,CubicBezierCurve3:Th,EllipseCurve:la,LineCurve:Fo,LineCurve3:Eh,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:Ah,SplineCurve:Bo});class Ch extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new uc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class ho extends Ch{constructor(e){if(super(),this.type="Path",this.currentPoint=new pe,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fo(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Oo(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new Uo(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new la(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ji extends ho{constructor(e){super(e),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ho().fromJSON(i))}return this}}function Hm(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Zf(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Zm(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,u=l;for(let d=n;d<s;d+=n){let f=e[d],_=e[d+1];if(f<o)o=f;if(_<l)l=_;if(f>h)h=f;if(_>u)u=_}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Kr(r,a,n,o,l,c,0),a}function Zf(e,t,n,i,s){let r;if(s===ig(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Fd(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Fd(a/i|0,e[a],e[a+1],r);if(r&&_r(r,r.next))Qr(r),r=r.next;return r}function ws(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(_r(n,n.next)||Xt(n.prev,n,n.next)===0)){if(Qr(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Kr(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Km(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?Vm(e,i,s,r):Gm(e)){t.push(l.i,e.i,c.i),Qr(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)Kr(ws(e),t,n,i,s,r,1);else if(a===1)e=Wm(ws(e),t),Kr(e,t,n,i,s,r,2);else if(a===2)Xm(e,t,n,i,s,r);break}}}function Gm(e){let t=e.prev,n=e,i=e.next;if(Xt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),_=i.next;while(_!==t){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&qr(s,o,r,l,a,c,_.x,_.y)&&Xt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Vm(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Xt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),_=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),p=dc(f,_,t,n,i),w=dc(x,g,t,n,i),{prevZ:v,nextZ:M}=e;while(v&&v.z>=p&&M&&M.z<=w){if(v.x>=f&&v.x<=x&&v.y>=_&&v.y<=g&&v!==s&&v!==a&&qr(o,h,l,u,c,d,v.x,v.y)&&Xt(v.prev,v,v.next)>=0)return!1;if(v=v.prevZ,M.x>=f&&M.x<=x&&M.y>=_&&M.y<=g&&M!==s&&M!==a&&qr(o,h,l,u,c,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(v&&v.z>=p){if(v.x>=f&&v.x<=x&&v.y>=_&&v.y<=g&&v!==s&&v!==a&&qr(o,h,l,u,c,d,v.x,v.y)&&Xt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}while(M&&M.z<=w){if(M.x>=f&&M.x<=x&&M.y>=_&&M.y<=g&&M!==s&&M!==a&&qr(o,h,l,u,c,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Wm(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!_r(i,s)&&$f(i,n,n.next,s)&&jr(i,s)&&jr(s,i))t.push(i.i,n.i,s.i),Qr(n),Qr(n.next),n=e=s;n=n.next}while(n!==e);return ws(n)}function Xm(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&eg(a,o)){let l=Yf(a,o);a=ws(a,a.next),l=ws(l,l.next),Kr(a,t,n,i,s,r,0),Kr(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Zm(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=Zf(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(Qm(c))}s.sort(qm);for(let r=0;r<s.length;r++)n=$m(s[r],n);return n}function qm(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function $m(e,t){let n=Ym(e,t);if(!n)return t;let i=Yf(n,e);return ws(i,i.next),ws(n,n.next)}function Ym(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(_r(e,n))return n;do{if(_r(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,a=n.x<n.next.x?n:n.next,u===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&qf(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(jr(n,e)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&Jm(a,n))))a=n,h=u}n=n.next}while(n!==o);return a}function Jm(e,t){return Xt(e.prev,e,t.prev)<0&&Xt(t.next,e,e.next)<0}function Km(e,t,n,i){let s=e;do{if(s.z===0)s.z=dc(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,jm(s)}function jm(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function dc(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Qm(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function qf(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function qr(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&qf(e,t,n,i,s,r,a,o)}function eg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!tg(e,t)&&(jr(e,t)&&jr(t,e)&&ng(e,t)&&(Xt(e.prev,e,t.prev)||Xt(e,t.prev,t))||_r(e,t)&&Xt(e.prev,e,e.next)>0&&Xt(t.prev,t,t.next)>0)}function Xt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function _r(e,t){return e.x===t.x&&e.y===t.y}function $f(e,t,n,i){let s=io(Xt(e,t,n)),r=io(Xt(e,t,i)),a=io(Xt(n,i,e)),o=io(Xt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&no(e,n,t))return!0;if(r===0&&no(e,i,t))return!0;if(a===0&&no(n,e,i))return!0;if(o===0&&no(n,t,i))return!0;return!1}function no(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function io(e){return e>0?1:e<0?-1:0}function tg(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&$f(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function jr(e,t){return Xt(e.prev,e,e.next)<0?Xt(e,t,e.next)>=0&&Xt(e,e.prev,t)>=0:Xt(e,t,e.prev)<0||Xt(e,e.next,t)<0}function ng(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Yf(e,t){let n=fc(e.i,e.x,e.y),i=fc(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Fd(e,t,n,i){let s=fc(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Qr(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function fc(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ig(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Jf{static triangulate(e,t,n=2){return Hm(e,t,n)}}class bs{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return bs.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Od(e),Bd(n,e);let r=e.length;t.forEach(Od);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Bd(n,t[o]);let a=Jf.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Od(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Bd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Qi extends $t{constructor(e=new ji([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new Rt(i,3)),this.setAttribute("uv",new Rt(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:sg,w,v=!1,M,T,E,m;if(g){w=g.getSpacedPoints(c),v=!0,u=!1;let ie=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(c,ie),T=new O,E=new O,m=new O}if(!u)x=0,d=0,f=0,_=0;let S=a.extractPoints(l),{shape:C,holes:F}=S;if(!bs.isClockWise(C))C=C.reverse();for(let ie=0,le=F.length;ie<le;ie++){let ue=F[ie];if(bs.isClockWise(ue))F[ie]=ue.reverse()}function G(ie){let Ee=ie[0];for(let Ae=1;Ae<=ie.length;Ae++){let ke=Ae%ie.length,Fe=ie[ke],at=Fe.x-Ee.x,it=Fe.y-Ee.y,gt=at*at+it*it,U=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Ee.x),Math.abs(Ee.y)),nn=10000000000000001e-36*U*U;if(gt<=nn){ie.splice(ke,1),Ae--;continue}Ee=Fe}}G(C),F.forEach(G);let L=F.length,D=C;for(let ie=0;ie<L;ie++){let le=F[ie];C=C.concat(le)}function H(ie,le,ue){if(!le)Xe("ExtrudeGeometry: vec does not exist");return ie.clone().addScaledVector(le,ue)}let Z=C.length;function B(ie,le,ue){let Ee,Ae,ke,Fe=ie.x-le.x,at=ie.y-le.y,it=ue.x-ie.x,gt=ue.y-ie.y,U=Fe*Fe+at*at,nn=Fe*gt-at*it;if(Math.abs(nn)>Number.EPSILON){let je=Math.sqrt(U),Kt=Math.sqrt(it*it+gt*gt),me=le.x-at/je,wt=le.y+Fe/je,We=ue.x-gt/Kt,Ye=ue.y+it/Kt,sn=((We-me)*gt-(Ye-wt)*it)/(Fe*gt-at*it);Ee=me+Fe*sn-ie.x,Ae=wt+at*sn-ie.y;let A=Ee*Ee+Ae*Ae;if(A<=2)return new pe(Ee,Ae);else ke=Math.sqrt(A/2)}else{let je=!1;if(Fe>Number.EPSILON){if(it>Number.EPSILON)je=!0}else if(Fe<-Number.EPSILON){if(it<-Number.EPSILON)je=!0}else if(Math.sign(at)===Math.sign(gt))je=!0;if(je)Ee=-at,Ae=Fe,ke=Math.sqrt(U);else Ee=Fe,Ae=at,ke=Math.sqrt(U/2)}return new pe(Ee/ke,Ae/ke)}let Q=[];for(let ie=0,le=D.length,ue=le-1,Ee=ie+1;ie<le;ie++,ue++,Ee++){if(ue===le)ue=0;if(Ee===le)Ee=0;Q[ie]=B(D[ie],D[ue],D[Ee])}let q=[],j,Re=Q.concat();for(let ie=0,le=L;ie<le;ie++){let ue=F[ie];j=[];for(let Ee=0,Ae=ue.length,ke=Ae-1,Fe=Ee+1;Ee<Ae;Ee++,ke++,Fe++){if(ke===Ae)ke=0;if(Fe===Ae)Fe=0;j[Ee]=B(ue[Ee],ue[ke],ue[Fe])}q.push(j),Re=Re.concat(j)}let we;if(x===0)we=bs.triangulateShape(D,F);else{let ie=[],le=[];for(let ue=0;ue<x;ue++){let Ee=ue/x,Ae=d*Math.cos(Ee*Math.PI/2),ke=f*Math.sin(Ee*Math.PI/2)+_;for(let Fe=0,at=D.length;Fe<at;Fe++){let it=H(D[Fe],Q[Fe],ke);if(Te(it.x,it.y,-Ae),Ee===0)ie.push(it)}for(let Fe=0,at=L;Fe<at;Fe++){let it=F[Fe];j=q[Fe];let gt=[];for(let U=0,nn=it.length;U<nn;U++){let je=H(it[U],j[U],ke);if(Te(je.x,je.y,-Ae),Ee===0)gt.push(je)}if(Ee===0)le.push(gt)}}we=bs.triangulateShape(ie,le)}let ee=we.length,ae=f+_;for(let ie=0;ie<Z;ie++){let le=u?H(C[ie],Re[ie],ae):C[ie];if(!v)Te(le.x,le.y,0);else E.copy(M.normals[0]).multiplyScalar(le.x),T.copy(M.binormals[0]).multiplyScalar(le.y),m.copy(w[0]).add(E).add(T),Te(m.x,m.y,m.z)}for(let ie=1;ie<=c;ie++)for(let le=0;le<Z;le++){let ue=u?H(C[le],Re[le],ae):C[le];if(!v)Te(ue.x,ue.y,h/c*ie);else E.copy(M.normals[ie]).multiplyScalar(ue.x),T.copy(M.binormals[ie]).multiplyScalar(ue.y),m.copy(w[ie]).add(E).add(T),Te(m.x,m.y,m.z)}for(let ie=x-1;ie>=0;ie--){let le=ie/x,ue=d*Math.cos(le*Math.PI/2),Ee=f*Math.sin(le*Math.PI/2)+_;for(let Ae=0,ke=D.length;Ae<ke;Ae++){let Fe=H(D[Ae],Q[Ae],Ee);Te(Fe.x,Fe.y,h+ue)}for(let Ae=0,ke=F.length;Ae<ke;Ae++){let Fe=F[Ae];j=q[Ae];for(let at=0,it=Fe.length;at<it;at++){let gt=H(Fe[at],j[at],Ee);if(!v)Te(gt.x,gt.y,h+ue);else Te(gt.x,gt.y+w[c-1].y,w[c-1].x+ue)}}}Le(),ze();function Le(){let ie=i.length/3;if(u){let le=0,ue=Z*le;for(let Ee=0;Ee<ee;Ee++){let Ae=we[Ee];pt(Ae[2]+ue,Ae[1]+ue,Ae[0]+ue)}le=c+x*2,ue=Z*le;for(let Ee=0;Ee<ee;Ee++){let Ae=we[Ee];pt(Ae[0]+ue,Ae[1]+ue,Ae[2]+ue)}}else{for(let le=0;le<ee;le++){let ue=we[le];pt(ue[2],ue[1],ue[0])}for(let le=0;le<ee;le++){let ue=we[le];pt(ue[0]+Z*c,ue[1]+Z*c,ue[2]+Z*c)}}n.addGroup(ie,i.length/3-ie,0)}function ze(){let ie=i.length/3,le=0;Be(D,le),le+=D.length;for(let ue=0,Ee=F.length;ue<Ee;ue++){let Ae=F[ue];Be(Ae,le),le+=Ae.length}n.addGroup(ie,i.length/3-ie,1)}function Be(ie,le){let ue=ie.length;while(--ue>=0){let Ee=ue,Ae=ue-1;if(Ae<0)Ae=ie.length-1;for(let ke=0,Fe=c+x*2;ke<Fe;ke++){let at=Z*ke,it=Z*(ke+1),gt=le+Ee+at,U=le+Ae+at,nn=le+Ae+it,je=le+Ee+it;et(gt,U,nn,je)}}}function Te(ie,le,ue){o.push(ie),o.push(le),o.push(ue)}function pt(ie,le,ue){Ve(ie),Ve(le),Ve(ue);let Ee=i.length/3,Ae=p.generateTopUV(n,i,Ee-3,Ee-2,Ee-1);dt(Ae[0]),dt(Ae[1]),dt(Ae[2])}function et(ie,le,ue,Ee){Ve(ie),Ve(le),Ve(Ee),Ve(le),Ve(ue),Ve(Ee);let Ae=i.length/3,ke=p.generateSideWallUV(n,i,Ae-6,Ae-3,Ae-2,Ae-1);dt(ke[0]),dt(ke[1]),dt(ke[3]),dt(ke[1]),dt(ke[2]),dt(ke[3])}function Ve(ie){i.push(o[ie*3+0]),i.push(o[ie*3+1]),i.push(o[ie*3+2])}function dt(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new uc[i.type]().fromJSON(i);return new Qi(n,e.options)}}var sg={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],_=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new pe(a,1-l),new pe(c,1-u),new pe(d,1-_),new pe(x,1-p)];else return[new pe(o,1-l),new pe(h,1-u),new pe(f,1-_),new pe(g,1-p)]}};function rg(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Fs extends No{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fs(e.radius,e.detail)}}class es extends $t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,u=t/o,d=[],f=[],_=[],x=[];for(let g=0;g<c;g++){let p=g*u-r;for(let w=0;w<l;w++){let v=w*h-s;f.push(v,-p,0),_.push(0,0,1),x.push(w/a),x.push(1-g/o)}}for(let g=0;g<o;g++)for(let p=0;p<a;p++){let w=p+l*g,v=p+l*(g+1),M=p+1+l*(g+1),T=p+1+l*g;d.push(w,v,T),d.push(v,M,T)}this.setIndex(d),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.width,e.height,e.widthSegments,e.heightSegments)}}class Os extends $t{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new O,u=new O,d=[],f=[],_=[],x=[];for(let g=0;g<=n;g++){let p=[],w=g/n,v=r+w*a,M=e*Math.cos(v),T=Math.sqrt(e*e-M*M),E=0;if(g===0&&r===0)E=.5/t;else if(g===n&&o===Math.PI)E=-.5/t;for(let m=0;m<=t;m++){let S=m/t,C=i+S*s;h.x=-T*Math.cos(C),h.y=M,h.z=T*Math.sin(C),f.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),x.push(S+E,1-w),p.push(l++)}c.push(p)}for(let g=0;g<n;g++)for(let p=0;p<t;p++){let w=c[g][p+1],v=c[g][p],M=c[g+1][p],T=c[g+1][p+1];if(g!==0||r>0)d.push(w,v,T);if(g!==n-1||o<Math.PI)d.push(v,M,T)}this.setIndex(d),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Sr extends $t{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new O,d=new O,f=new O;for(let _=0;_<=n;_++){let x=r+_/n*a;for(let g=0;g<=i;g++){let p=g/i*s;d.x=(e+t*Math.cos(x))*Math.cos(p),d.y=(e+t*Math.cos(x))*Math.sin(p),d.z=t*Math.sin(x),l.push(d.x,d.y,d.z),u.x=e*Math.cos(p),u.y=e*Math.sin(p),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),h.push(g/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){let g=(i+1)*_+x-1,p=(i+1)*(_-1)+x-1,w=(i+1)*(_-1)+x,v=(i+1)*_+x;o.push(g,p,v),o.push(p,w,v)}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Bs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(zd(s))if(s.isRenderTargetTexture)Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(zd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Mn(e){let t={};for(let n=0;n<e.length;n++){let i=Bs(e[n]);for(let s in i)t[s]=i[s]}return t}function zd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ag(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Rh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ht.workingColorSpace}var Kf={clone:Bs,merge:Mn},og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ki extends Ds{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=og,this.fragmentShader=lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(i.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Ih extends ki{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Dt extends Ds{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new tt(16777215),this.specular=new tt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lh extends Ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ph extends Ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function dr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function so(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class zs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Dh extends zs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),_=f*f,x=_*f,g=-u*x+2*u*_-u*f,p=(1+u)*x+(-1.5-2*u)*_+(-.5+u)*f+1,w=(-1-d)*x+(1.5+d)*_+.5*f,v=d*x-d*_;for(let M=0;M!==a;++M)s[M]=g*r[c+M]+p*r[l+M]+w*r[o+M]+v*r[h+M];return s}}class Nh extends zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class Uh extends zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Fh extends zs{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-t)/(i-t),_=1-f;for(let x=0;x!==a;++x)s[x]=r[l+x]*_+r[o+x]*f;return s}let u=a*2,d=e-1;for(let f=0;f!==a;++f){let _=r[l+f],x=r[o+f],g=d*u+f*2,p=h[g],w=h[g+1],v=e*u+f*2,M=c[v],T=c[v+1],E=hg(n,t,p,M,i);s[f]=jf(E,_,w,T,x)}return s}}function jf(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function cg(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function hg(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=jf(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=cg(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Kn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(so(e.settings))n.settings={inTangents:dr(e.settings.inTangents,Array),outTangents:dr(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fh(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(so(this.settings))kd(this.settings.inTangents,e),kd(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(so(this.settings))Hd(this.settings.inTangents,e),Hd(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Xe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Xe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Xe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Xe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(hm(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let _=t[h+f];if(_!==t[u+f]||_!==t[d+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,so(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function kd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Hd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=2301;class ks extends Kn{constructor(e,t,n){super(e,t,n)}}ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=2300;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Oh extends Kn{constructor(e,t,n,i){super(e,t,n,i)}}Oh.prototype.ValueTypeName="color";class Bh extends Kn{constructor(e,t,n,i){super(e,t,n,i)}}Bh.prototype.ValueTypeName="number";class zh extends zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Bi.slerpFlat(s,0,r,l-a,r,l,o);return s}}class zo extends Kn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new zh(this.times,this.values,this.getValueSize(),e)}}zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;class Hs extends Kn{constructor(e,t,n){super(e,t,n)}}Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=2300;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class kh extends Kn{constructor(e,t,n,i){super(e,t,n,i)}}kh.prototype.ValueTypeName="vector";class Hh{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],f=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Qf=new Hh;class Gh{constructor(e){if(this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Gh.DEFAULT_MATERIAL_NAME="__DEFAULT";class ko extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var hc=new Ct,Gd=new O,Vd=new O;class Vh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1);t.multiply(hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var ro=new O,ao=new Bi,ui=new O;class Ho extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(ro,ao,ui),ui.x===1&&ui.y===1&&ui.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ro,ao,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(ro,ao,ui),ui.x===1&&ui.y===1&&ui.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ro,ao,ui.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var qi=new O,Wd=new pe,Xd=new pe;class Ln extends Ho{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,Xd),t.subVectors(Xd,Wd)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Go extends Ho{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class e0 extends Vh{constructor(){super(new Go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vo extends ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new e0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Wo extends ko{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}var fr=-90,pr=1;class ha extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ln(fr,pr,e,t);i.layers=this.layers,this.add(i);let s=new Ln(fr,pr,e,t);s.layers=this.layers,this.add(s);let r=new Ln(fr,pr,e,t);r.layers=this.layers,this.add(r);let a=new Ln(fr,pr,e,t);a.layers=this.layers,this.add(a);let o=new Ln(fr,pr,e,t);o.layers=this.layers,this.add(o);let l=new Ln(fr,pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(e.isWebGLRenderer===!0)x=e.state.buffers.depth.getReversed();else x=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),x&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Wh extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Xh="\\[\\]\\.:\\/",ug=new RegExp("["+Xh+"]","g"),Zh="[^"+Xh+"]",dg="[^"+Xh.replace("\\.","")+"]",fg=/((?:WC+[\/:])*)/.source.replace("WC",Zh),pg=/(WCOD+)?/.source.replace("WCOD",dg),mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),_g=new RegExp("^"+fg+pg+mg+gg+"$"),xg=["material","materials","bones","map"],oo=["__proto__","constructor","prototype"];class t0{constructor(e,t,n){let i=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Tt{constructor(e,t,n){this.path=t,this.parsedPath=n||Tt.parseTrackName(t),this.node=Tt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Tt(e,t,n);else return new Tt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(e){let t=_g.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(xg.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Tt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(oo.includes(n)||oo.includes(t.objectIndex)||oo.includes(i)||oo.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Tt.Composite=t0;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RM=new Float32Array(1);class n0{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function qh(e,t,n,i){let s=vg(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vg(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Ze("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function w0(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function yg(e){let t=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=e.HALF_FLOAT;else if(h instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=e.SHORT;else if(h instanceof Uint32Array)_=e.UNSIGNED_INT;else if(h instanceof Int32Array)_=e.INT;else if(h instanceof Int8Array)_=e.BYTE;else if(h instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let _=1;_<d.length;_++){let x=d[f],g=d[_];if(g.start<=x.start+x.count+1)x.count=Math.max(x.count,g.start+g.count-x.start);else++f,d[f]=g}d.length=f+1;for(let _=0,x=d.length;_<x;_++){let g=d[_];e.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,Sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rg=`#ifdef USE_BATCHING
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
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ng=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,Xg=`vec3 transformedNormal = objectNormal;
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
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o1=`#ifdef USE_GRADIENTMAP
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
}`,l1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d1=`#ifdef USE_ANISOTROPY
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
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_1=`PhysicalMaterial material;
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
#endif`,x1=`uniform sampler2D dfgLUT;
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
}`,v1=`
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,L1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N1=`#if defined( USE_MORPHCOLORS )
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
#endif`,U1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`#ifdef USE_MORPHTARGETS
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
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V1=`#ifdef USE_NORMALMAP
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
#endif`,W1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r_=`float getShadowMask() {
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
}`,a_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,l_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,h_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#ifdef USE_TRANSMISSION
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M_=`uniform sampler2D t2D;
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform float backgroundBlurriness;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`#include <common>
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
}`,A_=`#if DEPTH_PACKING == 3200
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
}`,C_=`#define DISTANCE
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
}`,R_=`#define DISTANCE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`uniform float scale;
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
}`,D_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,U_=`uniform vec3 diffuse;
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
}`,F_=`#define LAMBERT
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
}`,O_=`#define LAMBERT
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
}`,B_=`#define MATCAP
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
}`,z_=`#define MATCAP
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
}`,k_=`#define NORMAL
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
}`,H_=`#define NORMAL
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
}`,G_=`#define PHONG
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
}`,V_=`#define PHONG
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
}`,W_=`#define STANDARD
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
}`,X_=`#define STANDARD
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
}`,Z_=`#define TOON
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
}`,q_=`#define TOON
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
}`,$_=`uniform float size;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,K_=`uniform vec3 color;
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
}`,j_=`uniform float rotation;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Mg,alphahash_pars_fragment:bg,alphamap_fragment:Sg,alphamap_pars_fragment:wg,alphatest_fragment:Tg,alphatest_pars_fragment:Eg,aomap_fragment:Ag,aomap_pars_fragment:Cg,batching_pars_vertex:Rg,batching_vertex:Ig,begin_vertex:Lg,beginnormal_vertex:Pg,bsdfs:Dg,iridescence_fragment:Ng,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:Bg,clipping_planes_vertex:zg,color_fragment:kg,color_pars_fragment:Hg,color_pars_vertex:Gg,color_vertex:Vg,common:Wg,defaultnormal_vertex:Xg,displacementmap_pars_vertex:Zg,displacementmap_vertex:qg,emissivemap_fragment:$g,emissivemap_pars_fragment:Yg,colorspace_fragment:Jg,colorspace_pars_fragment:Kg,envmap_fragment:jg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:e1,envmap_pars_vertex:t1,envmap_physical_pars_fragment:d1,envmap_vertex:n1,fog_vertex:i1,fog_pars_vertex:s1,fog_fragment:r1,fog_pars_fragment:a1,gradientmap_pars_fragment:o1,lightmap_pars_fragment:l1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:h1,lights_pars_begin:u1,lights_toon_fragment:f1,lights_toon_pars_fragment:p1,lights_phong_fragment:m1,lights_phong_pars_fragment:g1,lights_physical_fragment:_1,lights_physical_pars_fragment:x1,lights_fragment_begin:v1,lights_fragment_maps:y1,lights_fragment_end:M1,lightprobes_pars_fragment:b1,logdepthbuf_fragment:S1,logdepthbuf_pars_fragment:w1,logdepthbuf_pars_vertex:T1,logdepthbuf_vertex:E1,map_fragment:A1,map_pars_fragment:C1,map_particle_fragment:R1,map_particle_pars_fragment:I1,metalnessmap_fragment:L1,metalnessmap_pars_fragment:P1,morphinstance_vertex:D1,morphcolor_vertex:N1,morphnormal_vertex:U1,morphtarget_pars_vertex:F1,morphtarget_vertex:O1,normal_fragment_begin:B1,normal_fragment_maps:z1,normal_pars_fragment:k1,normal_pars_vertex:H1,normal_vertex:G1,normalmap_pars_fragment:V1,clearcoat_normal_fragment_begin:W1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:Z1,iridescence_pars_fragment:q1,opaque_fragment:$1,packing:Y1,premultiplied_alpha_fragment:J1,project_vertex:K1,dithering_fragment:j1,dithering_pars_fragment:Q1,roughnessmap_fragment:e_,roughnessmap_pars_fragment:t_,shadowmap_pars_fragment:n_,shadowmap_pars_vertex:i_,shadowmap_vertex:s_,shadowmask_pars_fragment:r_,skinbase_vertex:a_,skinning_pars_vertex:o_,skinning_vertex:l_,skinnormal_vertex:c_,specularmap_fragment:h_,specularmap_pars_fragment:u_,tonemapping_fragment:d_,tonemapping_pars_fragment:f_,transmission_fragment:p_,transmission_pars_fragment:m_,uv_pars_fragment:g_,uv_pars_vertex:__,uv_vertex:x_,worldpos_vertex:v_,background_vert:y_,background_frag:M_,backgroundCube_vert:b_,backgroundCube_frag:S_,cube_vert:w_,cube_frag:T_,depth_vert:E_,depth_frag:A_,distance_vert:C_,distance_frag:R_,equirect_vert:I_,equirect_frag:L_,linedashed_vert:P_,linedashed_frag:D_,meshbasic_vert:N_,meshbasic_frag:U_,meshlambert_vert:F_,meshlambert_frag:O_,meshmatcap_vert:B_,meshmatcap_frag:z_,meshnormal_vert:k_,meshnormal_frag:H_,meshphong_vert:G_,meshphong_frag:V_,meshphysical_vert:W_,meshphysical_frag:X_,meshtoon_vert:Z_,meshtoon_frag:q_,points_vert:$_,points_frag:Y_,shadow_vert:J_,shadow_frag:K_,sprite_vert:j_,sprite_frag:Q_};class Yo extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Lo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new kn(5,5,5),s=new ki({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Ts});s.uniforms.tEquirect.value=t;let r=new Et(i,s),a=t.minFilter;if(t.minFilter===Mr)t.minFilter=$n;return new ha(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Kh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ha(1,10,null),this._boxMesh=new Et(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Es||e.mapping===$i){if(this._cubemapMaterial===null)this._cubemapMaterial=s0(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=i0(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=s0(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=i0(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function qo(e,t,n){return new Yo(e,{minFilter:Mr,generateMipmaps:t,type:gi,colorSpace:hh,depthBuffer:n})}function wr(e,t,n){return new ki({name:e,uniforms:t,vertexShader:nt.cube_vert,fragmentShader:n,side:Pn,blending:Ts,depthTest:!1,depthWrite:!1})}function i0(e){return wr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function s0(e){return wr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ex=256,r0=256,tx=512;class T0{constructor(e){this._cubeMapGenerator=new Kh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(bo(6/s),16),ex),a=Math.min(2*r,r0),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=qo(r,!1,!1),n.texture.minFilter=$n;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=nx();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Es||e.mapping===$i?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(bo(i),r0),tx);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=qo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function nx(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},xi={basic:{uniforms:Mn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Mn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Mn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Mn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Mn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new tt(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Mn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Mn([Me.points,Me.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Mn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Mn([Me.common,Me.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Mn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Mn([Me.sprite,Me.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Mn([Me.common,Me.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Mn([Me.lights,Me.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};xi.physical={uniforms:Mn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Xo={r:0,b:0,g:0},ix=new Ct,E0=new Je;E0.set(-1,0,0,0,1,0,0,0,1);function sx(e,t,n,i,s,r){let a=new tt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,_=null;function x(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let m=E.mapping;if((m===Es||m===$i||m===na||m===ia)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=g(T);else E=t.get(E)}return E}function g(T){let E=T.background,m=f.get(T);if(m===void 0)m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(T,m);let S=T.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==S){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;if(_===null)_=new T0(e);if(m.renderTarget=_.fromTexture(E,S,m.renderTarget),m.texture!==E){if(m.texture!==null)m.texture.removeEventListener("dispose",m.onTextureDispose);E.addEventListener("dispose",m.onTextureDispose),m.texture=E}m.version=E.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function p(T){let E=!1,m=x(T);if(m===null)v(a,o);else if(m&&m.isColor)v(m,1),E=!0;let S=e.xr.getEnvironmentBlendMode();if(S==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(S==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function w(T,E){let m=x(E);if(m&&m.isCubeTexture){if(c===void 0)c=new Et(new kn(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:Bs(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(E0);if(c.material.toneMapped=ht.getTransfer(m.colorSpace)!==Pt,h!==m||u!==m.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=m,u=m.version,d=e.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(m&&m.isTexture){if(l===void 0)l=new Et(new es(2,2),new ki({name:"BackgroundMaterial",uniforms:Bs(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ht.getTransfer(m.colorSpace)!==Pt,m.matrixAutoUpdate===!0)m.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(m.matrix),h!==m||u!==m.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=m,u=m.version,d=e.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function v(T,E){T.getRGB(Xo,Rh(e)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,E,r)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,v(a,o)},render:p,addToRenderList:w,dispose:M}}function rx(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(P,G,L,D,H){let Z=!1,B=u(P,D,L,G);if(r!==B)r=B,c(r.object);if(Z=f(P,D,L,H),Z)_(P,D,L,H);if(H!==null)t.update(H,e.ELEMENT_ARRAY_BUFFER);if(Z||a){if(a=!1,M(P,G,L,D),H!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer)}}function l(){return e.createVertexArray()}function c(P){return e.bindVertexArray(P)}function h(P){return e.deleteVertexArray(P)}function u(P,G,L,D){let H=D.wireframe===!0,Z=i[G.id];if(Z===void 0)Z={},i[G.id]=Z;let B=P.isInstancedMesh===!0?P.id:0,Q=Z[B];if(Q===void 0)Q={},Z[B]=Q;let q=Q[L.id];if(q===void 0)q={},Q[L.id]=q;let j=q[H];if(j===void 0)j=d(l()),q[H]=j;return j}function d(P){let G=[],L=[],D=[];for(let H=0;H<n;H++)G[H]=0,L[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:L,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,G,L,D){let H=r.attributes,Z=G.attributes,B=0,Q=L.getAttributes();for(let q in Q)if(Q[q].location>=0){let Re=H[q],we=Z[q];if(we===void 0){if(q==="instanceMatrix"&&P.instanceMatrix)we=P.instanceMatrix;if(q==="instanceColor"&&P.instanceColor)we=P.instanceColor}if(Re===void 0)return!0;if(Re.attribute!==we)return!0;if(we&&Re.data!==we.data)return!0;B++}if(r.attributesNum!==B)return!0;if(r.index!==D)return!0;return!1}function _(P,G,L,D){let H={},Z=G.attributes,B=0,Q=L.getAttributes();for(let q in Q)if(Q[q].location>=0){let Re=Z[q];if(Re===void 0){if(q==="instanceMatrix"&&P.instanceMatrix)Re=P.instanceMatrix;if(q==="instanceColor"&&P.instanceColor)Re=P.instanceColor}let we={};if(we.attribute=Re,Re&&Re.data)we.data=Re.data;H[q]=we,B++}r.attributes=H,r.attributesNum=B,r.index=D}function x(){let P=r.newAttributes;for(let G=0,L=P.length;G<L;G++)P[G]=0}function g(P){p(P,0)}function p(P,G){let L=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;if(L[P]=1,D[P]===0)e.enableVertexAttribArray(P),D[P]=1;if(H[P]!==G)e.vertexAttribDivisor(P,G),H[P]=G}function w(){let P=r.newAttributes,G=r.enabledAttributes;for(let L=0,D=G.length;L<D;L++)if(G[L]!==P[L])e.disableVertexAttribArray(L),G[L]=0}function v(P,G,L,D,H,Z,B){if(B===!0)e.vertexAttribIPointer(P,G,L,H,Z);else e.vertexAttribPointer(P,G,L,D,H,Z)}function M(P,G,L,D){x();let H=D.attributes,Z=L.getAttributes(),B=G.defaultAttributeValues;for(let Q in Z){let q=Z[Q];if(q.location>=0){let j=H[Q];if(j===void 0){if(Q==="instanceMatrix"&&P.instanceMatrix)j=P.instanceMatrix;if(Q==="instanceColor"&&P.instanceColor)j=P.instanceColor}if(j!==void 0){let Re=j.normalized,we=j.itemSize,ee=t.get(j);if(ee===void 0)continue;let{buffer:ae,type:Le,bytesPerElement:ze}=ee,Be=Le===e.INT||Le===e.UNSIGNED_INT||j.gpuType===Ac;if(j.isInterleavedBufferAttribute){let Te=j.data,pt=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,et=j.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ve=0;Ve<q.locationSize;Ve++)p(q.location+Ve,Te.meshPerAttribute);if(P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=Te.meshPerAttribute*Te.count}else for(let Ve=0;Ve<q.locationSize;Ve++)g(q.location+Ve);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let Ve=0;Ve<q.locationSize;Ve++)v(q.location+Ve,we/q.locationSize,Le,Re,pt*ze,(et+we/q.locationSize*Ve)*ze,Be)}else{if(j.isInstancedBufferAttribute){for(let Te=0;Te<q.locationSize;Te++)p(q.location+Te,j.meshPerAttribute);if(P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=j.meshPerAttribute*j.count}else for(let Te=0;Te<q.locationSize;Te++)g(q.location+Te);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let Te=0;Te<q.locationSize;Te++)v(q.location+Te,we/q.locationSize,Le,Re,we*ze,we/q.locationSize*Te*ze,Be)}}else if(B!==void 0){let Re=B[Q];if(Re!==void 0)switch(Re.length){case 2:e.vertexAttrib2fv(q.location,Re);break;case 3:e.vertexAttrib3fv(q.location,Re);break;case 4:e.vertexAttrib4fv(q.location,Re);break;default:e.vertexAttrib1fv(q.location,Re)}}}}w()}function T(){C();for(let P in i){let G=i[P];for(let L in G){let D=G[L];for(let H in D){let Z=D[H];for(let B in Z)h(Z[B].object),delete Z[B];delete D[H]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;let G=i[P.id];for(let L in G){let D=G[L];for(let H in D){let Z=D[H];for(let B in Z)h(Z[B].object),delete Z[B];delete D[H]}}delete i[P.id]}function m(P){for(let G in i){let L=i[G];for(let D in L){let H=L[D];if(H[P.id]===void 0)continue;let Z=H[P.id];for(let B in Z)h(Z[B].object),delete Z[B];delete H[P.id]}}}function S(P){for(let G in i){let L=i[G],D=P.isInstancedMesh===!0?P.id:0,H=L[D];if(H===void 0)continue;for(let Z in H){let B=H[Z];for(let Q in B)h(B[Q].object),delete B[Q];delete H[Z]}if(delete L[D],Object.keys(L).length===0)delete i[G]}}function C(){if(F(),a=!0,r===s)return;r=s,c(r.object)}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:F,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function ax(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ox(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){if(m!==Ui&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(m){let S=m===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(m!==oi&&m!==mi&&!S&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}if(m==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:M,maxSamples:T,samples:E}}function lx(e){let t=this,n=null,i=0,s=!1,r=!1,a=new di,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let{clippingPlanes:_,clipIntersection:x,clipShadows:g}=u,p=e.get(u);if(!s||_===null||_.length===0||r&&!g)if(r)h(null);else c();else{let w=r?0:i,v=w*4,M=p.clippingState||null;l.value=M,M=h(_,d,v,f);for(let T=0;T!==v;++T)M[T]=n[T];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,f,_){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,_!==!0||g===null){let p=f+x*4,w=d.matrixWorldInverse;if(o.getNormalMatrix(w),g===null||g.length<p)g=new Float32Array(p);for(let v=0,M=f;v!==x;++v,M+=4)a.copy(u[v]).applyMatrix4(w,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var a0=256,cx=3,hx=20,A0=256,C0=16,ux=3,dx=new O,fx=new tt;class $o{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=dx}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:f}=o,_=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null)e.background=o.getClearColor(fx);let x=new ha(n,i,c);if(x.position.copy(a),x.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=f,e.background=_,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(a0,bo(e))}_fromTexture(e,t){if(e.mapping===Es||e.mapping===$i)this._setSize(e.image.length===0?a0:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qo(e,!1,!1),n=Math.log2(e)-cx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=qo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=px(),this._integrationMaterial=mx();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/C0);for(let r=0;r<=n;r++){let a=$o.lodToRoughness(r,n);if(r>n-ux)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(A0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=gx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function px(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${A0}u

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
	`)}function mx(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:C0}},`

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
	`)}function gx(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hx}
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
	`)}function _x(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){if(d===null||d===void 0)return null;if(f)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===na||f===ia)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let x=new Yo(_.height);return x.fromEquirectangularTexture(e,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===na||f===ia,x=f===Es||f===$i;if(_||x){let g=n.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p){if(i===null)i=new $o(e);return g=_?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture}else if(g!==void 0)return g.texture;else{let w=d.image;if(_&&w&&w.height>0||x&&w&&l(w)){if(i===null)i=new $o(e);return g=_?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",h),g.texture}else return null}}}return d}function o(d,f){if(f===na)d.mapping=Es;else if(f===ia)d.mapping=$i;return d}function l(d){let f=0,_=6;for(let x=0;x<_;x++)if(d[x]!==void 0)f++;return f===_}function c(d){let f=d.target;f.removeEventListener("dispose",c);let _=t.get(f);if(_!==void 0)t.delete(f),_.dispose()}function h(d){let f=d.target;f.removeEventListener("dispose",h);let _=n.get(f);if(_!==void 0)n.delete(f),_.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function xx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)fi("WebGLRenderer: "+i+" extension not supported.");return s}}}function vx(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((_)=>delete s[_]);function o(_){l(_.target)}function l(_){if(_.index!==null)t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let x=r.get(_);if(x)t.remove(x),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++,x}function h(_){let x=_.attributes;for(let g in x)t.update(x[g],e.ARRAY_BUFFER)}function u(_){let x=_.index,g=_.attributes.position,p=0;if(g===void 0)return;let w=x!==null?x.count:g.count-1,M=new(g.count>=65535?Ao:Eo)(Math.ceil(w/3)*6,1),T=M.array;if(x!==null){let m=x.array;p=x.version;for(let S=0,C=0;S<w;S+=3){let F=m[S+0],P=m[S+1],G=m[S+2];T[C++]=F,T[C++]=P,T[C++]=P,T[C++]=G,T[C++]=G,T[C++]=F}}else{p=g.version;for(let m=0,S=0;m<w;m+=3){let C=m+0,F=m+1,P=m+2;T[S++]=C,T[S++]=F,T[S++]=F,T[S++]=P,T[S++]=P,T[S++]=C}}M.version=p;let E=r.get(_);if(E)t.remove(E);r.set(_,M)}function d(_){let x=r.get(_);if(x){let g=_.index;if(g!==null){if(x.version<g.version)u(_)}}else u(_);return r.get(_)}function f(){for(let _ in s){let x=s[_].deref();if(x!==void 0)l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function yx(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,f){if(f===0)return;e.drawElementsInstanced(i,d,r,u*a,f),n.update(d,i,f)}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function bx(e,t,n){let i=new WeakMap,s=new Ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",C)};if(d!==void 0)d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],v=0;if(f===!0)v=1;if(_===!0)v=2;if(x===!0)v=3;let M=o.attributes.position.count*v,T=1;if(M>t.maxTextureSize)T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize;let E=new Float32Array(M*T*4*u),m=new So(E,M,T,u);m.type=mi,m.needsUpdate=!0;let S=v*4;for(let F=0;F<u;F++){let P=g[F],G=p[F],L=w[F],D=M*T*4*F;for(let H=0;H<P.count;H++){let Z=H*S;if(f===!0)s.fromBufferAttribute(P,H),E[D+Z+0]=s.x,E[D+Z+1]=s.y,E[D+Z+2]=s.z,E[D+Z+3]=0;if(_===!0)s.fromBufferAttribute(G,H),E[D+Z+4]=s.x,E[D+Z+5]=s.y,E[D+Z+6]=s.z,E[D+Z+7]=0;if(x===!0)s.fromBufferAttribute(L,H),E[D+Z+8]=s.x,E[D+Z+9]=s.y,E[D+Z+10]=s.z,E[D+Z+11]=L.itemSize===4?s.w:1}}d={count:u,texture:m,size:new pe(M,T)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function Sx(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var wx={[vc]:"LINEAR_TONE_MAPPING",[yc]:"REINHARD_TONE_MAPPING",[Mc]:"CINEON_TONE_MAPPING",[bc]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Tc]:"NEUTRAL_TONE_MAPPING",[Sc]:"CUSTOM_TONE_MAPPING"};function Tx(e,t,n,i,s,r){let a=new Yn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $t;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let u=new Ih({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Et(h,u),f=new Go(-1,1,1,-1,0,1),_=null,x=null,g=!1,p,w=null,v=[],M=!1,T=performance.now();this.setSize=function(E,m){if(a.setSize(E,m),o!==null)o.setSize(E,m);if(l!==null)l.setSize(E,m);for(let S=0;S<v.length;S++){let C=v[S];if(C.setSize)C.setSize(E,m)}},this.setEffects=function(E){v=E,M=v.length>0&&v[0].isRenderPass===!0;let{width:m,height:S}=a;if(v.length>0&&o===null)o=new Yn(m,S,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(m,S,{type:gi,depthBuffer:!1,stencilBuffer:!1});let C=s===!0&&v.some((F)=>F.needsDepthTexture===!0);if(C!==(a.depthTexture!==null)){if(C===!0&&c===null){if(c=new Ji(m,S),r===!0)c.format=Fi,c.type=As}a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C}for(let F=0;F<v.length;F++){let P=v[F];if(P.setSize)P.setSize(m,S);if(C&&P.needsDepthTexture===!0&&P.setDepthTexture)P.setDepthTexture(c)}},this.begin=function(E,m){if(g)return!1;if(E.toneMapping===pi&&v.length===0)return!1;if(w=m,m!==null){let{width:S,height:C}=m;if(a.width!==S||a.height!==C)this.setSize(S,C)}if(M===!1)E.setRenderTarget(a);return p=E.toneMapping,E.toneMapping=pi,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=p,g=!0;let m=performance.now(),S=(m-T)/1e3;T=m;let C=a,F=o;for(let P=0;P<v.length;P++){let G=v[P];if(G.enabled===!1)continue;if(G.render(E,F,C,S),G.needsSwap!==!1)C=F,F=F===o?l:o}if(_!==E.outputColorSpace||x!==E.toneMapping){if(_=E.outputColorSpace,x=E.toneMapping,u.defines={},ht.getTransfer(_)===Pt)u.defines.SRGB_TRANSFER="";let P=wx[x];if(P)u.defines[P]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(w),E.render(d,f),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var R0=new pn,I0=new Ji(1,1),L0=new Po(1),P0=new So,D0=new Mh,N0=new Lo,o0=[],l0=[],c0=new Float32Array(16),h0=new Float32Array(9),u0=new Float32Array(4);function Tr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=o0[s];if(r===void 0)r=new Float32Array(s),o0[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function an(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function on(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Jo(e,t){let n=l0[t];if(n===void 0)n=new Int32Array(t),l0[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Ex(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Ax(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(an(n,t))return;e.uniform2fv(this.addr,t),on(n,t)}}function Cx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(an(n,t))return;e.uniform3fv(this.addr,t),on(n,t)}}function Rx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(an(n,t))return;e.uniform4fv(this.addr,t),on(n,t)}}function Ix(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(an(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),on(n,t)}else{if(an(n,i))return;u0.set(i),e.uniformMatrix2fv(this.addr,!1,u0),on(n,i)}}function Lx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(an(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),on(n,t)}else{if(an(n,i))return;h0.set(i),e.uniformMatrix3fv(this.addr,!1,h0),on(n,i)}}function Px(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(an(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),on(n,t)}else{if(an(n,i))return;c0.set(i),e.uniformMatrix4fv(this.addr,!1,c0),on(n,i)}}function Dx(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Nx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(an(n,t))return;e.uniform2iv(this.addr,t),on(n,t)}}function Ux(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(an(n,t))return;e.uniform3iv(this.addr,t),on(n,t)}}function Fx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(an(n,t))return;e.uniform4iv(this.addr,t),on(n,t)}}function Ox(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Bx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(an(n,t))return;e.uniform2uiv(this.addr,t),on(n,t)}}function zx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(an(n,t))return;e.uniform3uiv(this.addr,t),on(n,t)}}function kx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(an(n,t))return;e.uniform4uiv(this.addr,t),on(n,t)}}function Ko(e){if(e.version===0)e.compareFunction=ph,e.needsUpdate=!0;return e}function Hx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Ko(I0);else r=R0;n.setTexture2D(t||r,s)}function Gx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||D0,s)}function Vx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Ko(L0);else r=N0;n.setTextureCube(t||r,s)}function Wx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||P0,s)}function Xx(e){switch(e){case 5126:return Ex;case 35664:return Ax;case 35665:return Cx;case 35666:return Rx;case 35674:return Ix;case 35675:return Lx;case 35676:return Px;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Wx}}function Zx(e,t){e.uniform1fv(this.addr,t)}function qx(e,t){let n=Tr(t,this.size,2);e.uniform2fv(this.addr,n)}function $x(e,t){let n=Tr(t,this.size,3);e.uniform3fv(this.addr,n)}function Yx(e,t){let n=Tr(t,this.size,4);e.uniform4fv(this.addr,n)}function Jx(e,t){let n=Tr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Kx(e,t){let n=Tr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function jx(e,t){let n=Tr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Qx(e,t){e.uniform1iv(this.addr,t)}function ev(e,t){e.uniform2iv(this.addr,t)}function tv(e,t){e.uniform3iv(this.addr,t)}function nv(e,t){e.uniform4iv(this.addr,t)}function iv(e,t){e.uniform1uiv(this.addr,t)}function sv(e,t){e.uniform2uiv(this.addr,t)}function rv(e,t){e.uniform3uiv(this.addr,t)}function av(e,t){e.uniform4uiv(this.addr,t)}function ov(e,t,n){let i=this.cache,s=t.length,r=Jo(n,s);if(!an(i,r))e.uniform1iv(this.addr,r),on(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Ko(I0);else a=R0;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function lv(e,t,n){let i=this.cache,s=t.length,r=Jo(n,s);if(!an(i,r))e.uniform1iv(this.addr,r),on(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||D0,r[a])}function cv(e,t,n){let i=this.cache,s=t.length,r=Jo(n,s);if(!an(i,r))e.uniform1iv(this.addr,r),on(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Ko(L0);else a=N0;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function hv(e,t,n){let i=this.cache,s=t.length,r=Jo(n,s);if(!an(i,r))e.uniform1iv(this.addr,r),on(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||P0,r[a])}function uv(e){switch(e){case 5126:return Zx;case 35664:return qx;case 35665:return $x;case 35666:return Yx;case 35674:return Jx;case 35675:return Kx;case 35676:return jx;case 5124:case 35670:return Qx;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}class U0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xx(t.type)}}class F0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uv(t.type)}}class O0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var $h=/(\w+)(\])?(\[|\.)?/g;function d0(e,t){e.seq.push(t),e.map[t.id]=t}function dv(e,t,n){let i=e.name,s=i.length;$h.lastIndex=0;while(!0){let r=$h.exec(i),a=$h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){d0(n,c===void 0?new U0(o,e,t):new F0(o,e,t));break}else{let u=n.map[o];if(u===void 0)u=new O0(o),d0(n,u);n=u}}}class fa{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);dv(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function f0(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var fv=37297,pv=0;function mv(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var p0=new Je;function gv(e){ht._getMatrix(p0,ht.workingColorSpace,e);let t=`mat3( ${p0.elements.map((n)=>n.toFixed(4))} )`;switch(ht.getTransfer(e)){case uh:return[t,"LinearTransferOETF"];case Pt:return[t,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function m0(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+mv(e.getShaderSource(t),o)}else return r}function _v(e,t){let n=gv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xv={[vc]:"Linear",[yc]:"Reinhard",[Mc]:"Cineon",[bc]:"ACESFilmic",[wc]:"AgX",[Tc]:"Neutral",[Sc]:"Custom"};function vv(e,t){let n=xv[t];if(n===void 0)return Ze("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Zo=new O;function yv(){ht.getLuminanceCoefficients(Zo);let e=Zo.x.toFixed(4),t=Zo.y.toFixed(4),n=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Mv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function bv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Sv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function da(e){return e!==""}function g0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(e){return e.replace(wv,Tv)}function Tv(e,t){let n=nt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(n)}var Ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x0(e){return e.replace(Ev,Av)}function Av(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function v0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Cv={[ea]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function Rv(e){return Cv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iv={[$i]:"ENVMAP_MODE_REFRACTION"};function Lv(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Iv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pv={[wf]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[Ef]:"ENVMAP_BLENDING_ADD"};function Dv(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Pv[e.combine]||"ENVMAP_BLENDING_NONE"}function Nv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Rv(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lv(n),u=Dv(n),d=Mv(n),f=bv(r),_=s.createProgram(),x,g,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(da).join(`
`),x.length>0)x+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(da).join(`
`),g.length>0)g+=`
`}else x=[v0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),g=[v0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==pi?"#define TONE_MAPPING":"",n.toneMapping!==pi?nt.tonemapping_pars_fragment:"",n.toneMapping!==pi?vv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,_v("linearToOutputTexel",n.outputColorSpace),yv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(da).join(`
`);if(a=Jh(a),a=g0(a,n),a=_0(a,n),o=Jh(o),o=g0(o,n),o=_0(o,n),a=x0(a),o=x0(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",n.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let w=p+x+a,v=p+g+o,M=f0(s,s.VERTEX_SHADER,w),T=f0(s,s.FRAGMENT_SHADER,v);if(s.attachShader(_,M),s.attachShader(_,T),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function E(F){if(e.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(T)||"",D=P.trim(),H=G.trim(),Z=L.trim(),B=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,M,T);else{let q=m0(s,M,"vertex"),j=m0(s,T,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+q+`
`+j)}else if(D!=="")Ze("WebGLProgram: Program Info Log:",D);else if(H===""||Z==="")Q=!1;if(Q)F.diagnostics={runnable:B,programLog:D,vertexShader:{log:H,prefix:x},fragmentShader:{log:Z,prefix:g}}}s.deleteShader(M),s.deleteShader(T),m=new fa(s,_),S=Sv(s,_)}let m;this.getUniforms=function(){if(m===void 0)E(this);return m};let S;this.getAttributes=function(){if(S===void 0)E(this);return S};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=s.getProgramParameter(_,fv);return C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=T,this}var Uv=0;class B0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new z0(e),t.set(e,n);return n}}class z0{constructor(e){this.id=Uv++,this.code=e,this.usedTimes=0}}function Fv(e){return e===Rs||e===yo||e===Mo}function Ov(e,t,n,i,s,r){let a=new wo,o=new B0,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){if(l.add(m),m===0)return"uv";return`uv${m}`}function _(m,S,C,F,P,G){let L=F.fog,D=P.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?F.environment:null,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=t.get(m.envMap||H,Z),Q=d[m.type],q=i.precision;if(m.precision!==null){if(q=i.getMaxPrecision(m.precision),q!==m.precision)Ze("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead.")}let j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Re=j!==void 0?j.length:0,we=0;if(D.morphAttributes.position!==void 0)we=1;if(D.morphAttributes.normal!==void 0)we=2;if(D.morphAttributes.color!==void 0)we=3;let ee,ae,Le,ze;if(Q){let ye=xi[Q];ee=ye.vertexShader,ae=ye.fragmentShader}else{ee=m.vertexShader,ae=m.fragmentShader;let ye=o.getVertexShaderStage(m),st=o.getFragmentShaderStage(m);o.update(m,ye,st),Le=ye.id,ze=st.id}let Be=e.getRenderTarget(),Te=e.state.buffers.depth.getReversed(),pt=P.isInstancedMesh===!0,et=P.isBatchedMesh===!0,Ve=!!m.map,dt=!!m.matcap,ie=!!B,le=ie&&B.isPMREMTexture===!0,ue=!!m.aoMap,Ee=!!m.lightMap,Ae=!!m.bumpMap&&m.wireframe===!1,ke=!!m.normalMap,Fe=!!m.displacementMap,at=!!m.emissiveMap,it=!!m.metalnessMap,gt=!!m.roughnessMap,U=m.anisotropy>0,nn=m.clearcoat>0,je=m.diffuseRoughness>0,Kt=m.dispersion>0,me=m.retroreflectivity>0,wt=m.iridescence>0,We=m.sheen>0,Ye=m.transmission>0,sn=U&&!!m.anisotropyMap,A=nn&&!!m.clearcoatMap,y=nn&&!!m.clearcoatNormalMap,z=nn&&!!m.clearcoatRoughnessMap,re=je&&!!m.diffuseRoughnessMap,te=wt&&!!m.iridescenceMap,he=wt&&!!m.iridescenceThicknessMap,ge=We&&!!m.sheenColorMap,Y=We&&!!m.sheenRoughnessMap,K=!!m.specularMap,fe=!!m.specularColorMap,He=!!m.specularIntensityMap,R=Ye&&!!m.transmissionMap,J=Ye&&!!m.thicknessMap,se=!!m.gradientMap,oe=!!m.alphaMap,ve=m.alphaTest>0,be=!!m.alphaHash,Ce=!!m.extensions,de=pi;if(m.toneMapped){if(Be===null||Be.isXRRenderTarget===!0)de=e.toneMapping}let Qe=le?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ue={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:ee,fragmentShader:ae,defines:m.defines,customVertexShaderID:Le,customFragmentShaderID:ze,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:et,batchingColor:et&&P._colorsTexture!==null,instancing:pt,instancingColor:pt&&P.instanceColor!==null,instancingMorph:pt&&P.morphTexture!==null,outputColorSpace:Be===null?e.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ve,matcap:dt,envMap:ie,envMapMode:ie&&B.mapping,envMapPMREM:le,envMapMaxLod:le?Qe.length-1:null,envMapSize:le?Qe[0].width:null,aoMap:ue,lightMap:Ee,bumpMap:Ae,normalMap:ke,displacementMap:Fe,emissiveMap:at,normalMapObjectSpace:ke&&m.normalMapType===Uf,normalMapTangentSpace:ke&&m.normalMapType===ch,packedNormalMap:ke&&m.normalMapType===ch&&Fv(m.normalMap.format),metalnessMap:it,roughnessMap:gt,anisotropy:U,anisotropyMap:sn,clearcoat:nn,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:je,diffuseRoughnessMap:re,dispersion:Kt,retroreflection:me,iridescence:wt,iridescenceMap:te,iridescenceThicknessMap:he,sheen:We,sheenColorMap:ge,sheenRoughnessMap:Y,specularMap:K,specularColorMap:fe,specularIntensityMap:He,transmission:Ye,transmissionMap:R,thicknessMap:J,gradientMap:se,opaque:m.transparent===!1&&m.blending===ta&&m.alphaToCoverage===!1,alphaMap:oe,alphaTest:ve,alphaHash:be,combine:m.combine,mapUv:Ve&&f(m.map.channel),aoMapUv:ue&&f(m.aoMap.channel),lightMapUv:Ee&&f(m.lightMap.channel),bumpMapUv:Ae&&f(m.bumpMap.channel),normalMapUv:ke&&f(m.normalMap.channel),displacementMapUv:Fe&&f(m.displacementMap.channel),emissiveMapUv:at&&f(m.emissiveMap.channel),metalnessMapUv:it&&f(m.metalnessMap.channel),roughnessMapUv:gt&&f(m.roughnessMap.channel),anisotropyMapUv:sn&&f(m.anisotropyMap.channel),clearcoatMapUv:A&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(m.sheenRoughnessMap.channel),specularMapUv:K&&f(m.specularMap.channel),specularColorMapUv:fe&&f(m.specularColorMap.channel),specularIntensityMapUv:He&&f(m.specularIntensityMap.channel),transmissionMapUv:R&&f(m.transmissionMap.channel),thicknessMapUv:J&&f(m.thicknessMap.channel),alphaMapUv:oe&&f(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ke||U),vertexNormals:!!D.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Ve||oe),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||D.attributes.normal===void 0&&ke===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:we,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter((ye)=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:de,decodeVideoTexture:Ve&&m.map.isVideoTexture===!0&&ht.getTransfer(m.map.colorSpace)===Pt,decodeVideoTextureEmissive:at&&m.emissiveMap.isVideoTexture===!0&&ht.getTransfer(m.emissiveMap.colorSpace)===Pt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===mn,flipSided:m.side===Pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ce&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&m.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function x(m){let S=[];if(m.shaderID)S.push(m.shaderID);else S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID);if(m.defines!==void 0)for(let C in m.defines)S.push(C),S.push(m.defines[C]);if(m.isRawShaderMaterial===!1)g(S,m),p(S,m);return S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function p(m,S){if(a.disableAll(),S.instancing)a.enable(0);if(S.instancingColor)a.enable(1);if(S.instancingMorph)a.enable(2);if(S.matcap)a.enable(3);if(S.envMap)a.enable(4);if(S.normalMapObjectSpace)a.enable(5);if(S.normalMapTangentSpace)a.enable(6);if(S.clearcoat)a.enable(7);if(S.iridescence)a.enable(8);if(S.alphaTest)a.enable(9);if(S.vertexColors)a.enable(10);if(S.vertexAlphas)a.enable(11);if(S.vertexUv1s)a.enable(12);if(S.vertexUv2s)a.enable(13);if(S.vertexUv3s)a.enable(14);if(S.vertexTangents)a.enable(15);if(S.anisotropy)a.enable(16);if(S.alphaHash)a.enable(17);if(S.batching)a.enable(18);if(S.dispersion)a.enable(19);if(S.retroreflection)a.enable(24);if(S.diffuseRoughness)a.enable(25);if(S.batchingColor)a.enable(20);if(S.gradientMap)a.enable(21);if(S.packedNormalMap)a.enable(22);if(S.vertexNormals)a.enable(23);if(m.push(a.mask),a.disableAll(),S.fog)a.enable(0);if(S.useFog)a.enable(1);if(S.flatShading)a.enable(2);if(S.logarithmicDepthBuffer)a.enable(3);if(S.reversedDepthBuffer)a.enable(4);if(S.skinning)a.enable(5);if(S.morphTargets)a.enable(6);if(S.morphNormals)a.enable(7);if(S.morphColors)a.enable(8);if(S.premultipliedAlpha)a.enable(9);if(S.shadowMapEnabled)a.enable(10);if(S.doubleSided)a.enable(11);if(S.flipSided)a.enable(12);if(S.useDepthPacking)a.enable(13);if(S.dithering)a.enable(14);if(S.transmission)a.enable(15);if(S.sheen)a.enable(16);if(S.opaque)a.enable(17);if(S.pointsUvs)a.enable(18);if(S.decodeVideoTexture)a.enable(19);if(S.decodeVideoTextureEmissive)a.enable(20);if(S.alphaToCoverage)a.enable(21);if(S.numLightProbeGrids>0)a.enable(22);if(S.hasPositionAttribute)a.enable(23);m.push(a.mask)}function w(m){let S=d[m.type],C;if(S){let F=xi[S];C=Kf.clone(F.uniforms)}else C=m.uniforms;return C}function v(m,S){let C=h.get(S);if(C!==void 0)++C.usedTimes;else C=new Nv(e,S,m,s),c.push(C),h.set(S,C);return C}function M(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:w,acquireProgram:v,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function Bv(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function zv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function y0(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function M0(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let f=0;if(d.isInstancedMesh)f+=2;if(d.isSkinnedMesh)f+=1;return f}function o(d,f,_,x,g,p){let w=e[t];if(w===void 0)w={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},e[t]=w;else w.id=d.id,w.object=d,w.geometry=f,w.material=_,w.materialVariant=a(d),w.groupOrder=x,w.renderOrder=d.renderOrder,w.z=g,w.group=p;return t++,w}function l(d,f,_,x,g,p,w){if(w.reversedDepth===!0)g=-g;let v=o(d,f,_,x,g,p);if(_.transmission>0)i.push(v);else if(_.transparent===!0)s.push(v);else n.push(v)}function c(d,f,_,x,g,p){let w=o(d,f,_,x,g,p);if(_.transmission>0)i.unshift(w);else if(_.transparent===!0)s.unshift(w);else n.unshift(w)}function h(d,f){if(n.length>1)n.sort(d||zv);if(i.length>1)i.sort(f||y0);if(s.length>1)s.sort(f||y0)}function u(){for(let d=t,f=e.length;d<f;d++){let _=e[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function kv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new M0,e.set(i,[a]);else if(s>=r.length)a=new M0,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Hv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new tt};break;case"SpotLight":n={position:new O,direction:new O,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new tt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":n={color:new tt,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function Gv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Vv=0;function Wv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Xv(e){let t=new Hv,n=Gv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Ct,a=new Ct;function o(c){let h=0,u=0,d=0,f=0,_=0,x=0,g=0,p=0,w=0,v=0,M=0,T=0,E=0,m=0,S=0,C=0;c.sort(Wv);for(let P=0,G=c.length;P<G;P++){let L=c[P],{color:D,intensity:H,distance:Z}=L,B=null;if(L.shadow&&L.shadow.map)if(L.shadow.map.texture.format===Rs)B=L.shadow.map.texture;else B=L.shadow.map.depthTexture||L.shadow.map.texture;if(L.isAmbientLight)h+=D.r*H,u+=D.g*H,d+=D.b*H;else if(L.isSunLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,j=n.get(L);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[_]=j,i.sunShadowMap[_]=B;let Re=q.getViewportCount();for(let we=0;we<Re;we++)i.sunShadowMatrix[x+we]=q.getMatrix(we),i.sunShadowCascade[x+we]=q._cascadeData[we];x+=Re,_++}i.sun[f]=Q,f++}else if(L.isDirectionalLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,j=n.get(L);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=L.shadow.matrix,T++}i.directional[g]=Q,g++}else if(L.isSpotLight){let Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(D).multiplyScalar(H),Q.distance=Z,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,i.spot[w]=Q;let q=L.shadow;if(L.map){if(i.spotLightMap[S]=L.map,S++,q.updateMatrices(L),L.castShadow)C++}if(i.spotLightMatrix[w]=q.matrix,L.castShadow){let j=n.get(L);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.spotShadow[w]=j,i.spotShadowMap[w]=B,m++}w++}else if(L.isRectAreaLight){let Q=t.get(L);Q.color.copy(D).multiplyScalar(H),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=Q,v++}else if(L.isPointLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let q=L.shadow,j=n.get(L);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,i.pointShadow[p]=j,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=L.shadow.matrix,E++}i.point[p]=Q,p++}else if(L.isHemisphereLight){let Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(H),Q.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[M]=Q,M++}}if(v>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2;else i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let F=i.hash;if(F.sunLength!==f||F.directionalLength!==g||F.pointLength!==p||F.spotLength!==w||F.rectAreaLength!==v||F.hemiLength!==M||F.numSunShadows!==_||F.numDirectionalShadows!==T||F.numPointShadows!==E||F.numSpotShadows!==m||F.numSpotMaps!==S)i.sun.length=f,i.directional.length=g,i.spot.length=w,i.rectArea.length=v,i.point.length=p,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,F.sunLength=f,F.directionalLength=g,F.pointLength=p,F.spotLength=w,F.rectAreaLength=v,F.hemiLength=M,F.numSunShadows=_,F.numDirectionalShadows=T,F.numPointShadows=E,F.numSpotShadows=m,F.numSpotMaps=S,i.version=Vv++}function l(c,h){let u=0,d=0,f=0,_=0,x=0,g=0,p=h.matrixWorldInverse;for(let w=0,v=c.length;w<v;w++){let M=c[w];if(M.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(M.isSpotLight){let T=i.spot[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),_++}else if(M.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function b0(e){let t=new Xv(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zv(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new b0(e),t.set(s,[o]);else if(r>=a.length)o=new b0(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$v=`uniform sampler2D shadow_pass;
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
}`,Yv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Jv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],S0=new Ct,ua=new O,Yh=new O;function Kv(e,t,n){let i=new Ss,s=new pe,r=new pe,a=new Ht,o=new Lh,l=new Ph,c={},h=n.maxTextureSize,u={[vr]:Pn,[Pn]:vr,[mn]:mn},d=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:qv,fragmentShader:$v}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new $t;_.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Et(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let p=this.type;this.render=function(E,m,S){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(E.length===0)return;if(this.type===Yd)Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea;let C=e.getRenderTarget(),F=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),G=e.state;if(G.setBlending(Ts),G.buffers.depth.getReversed()===!0)G.buffers.color.setClear(0,0,0,0);else G.buffers.color.setClear(1,1,1,1);G.buffers.depth.setTest(!0),G.setScissorTest(!1);let L=p!==this.type;if(L)m.traverse(function(D){if(D.material)if(Array.isArray(D.material))D.material.forEach((H)=>H.needsUpdate=!0);else D.material.needsUpdate=!0});for(let D=0,H=E.length;D<H;D++){let Z=E[D],B=Z.shadow;if(B===void 0){Ze("WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Q=B.getFrameExtents();if(s.multiply(Q),r.copy(B.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y}let q=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||L===!0){if(B.map!==null){if(B.map.depthTexture!==null)B.map.depthTexture.dispose(),B.map.depthTexture=null;B.map.dispose()}if(this.type===xr){if(Z.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Yn(s.x,s.y,{format:Rs,type:gi,minFilter:$n,magFilter:$n,generateMipmaps:!1}),B.map.texture.name=Z.name+".shadowMap",B.map.depthTexture=new Ji(s.x,s.y,mi),B.map.depthTexture.name=Z.name+".shadowMapDepth",B.map.depthTexture.format=Cs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=zn,B.map.depthTexture.magFilter=zn}else{if(Z.isPointLight)B.map=new Yo(s.x),B.map.depthTexture=new Po(s.x,Yi);else B.map=new Yn(s.x,s.y),B.map.depthTexture=new Ji(s.x,s.y,Yi);if(B.map.depthTexture.name=Z.name+".shadowMap",B.map.depthTexture.format=Cs,this.type===ea)B.map.depthTexture.compareFunction=q?fh:dh,B.map.depthTexture.minFilter=$n,B.map.depthTexture.magFilter=$n;else B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=zn,B.map.depthTexture.magFilter=zn}B.camera.updateProjectionMatrix()}if(B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y))B.map.setSize(s.x,s.y);let j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();if(Z.isPointLight!==!0)B.updateMatrices(Z,S);let Re=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let we=0;we<j;we++){let ee=B.getCamera(we);if(Z.isPointLight){let{camera:ae,matrix:Le}=B,ze=Z.distance||ae.far;if(ze!==ae.far)ae.far=ze,ae.updateProjectionMatrix();ua.setFromMatrixPosition(Z.matrixWorld),ae.position.copy(ua),Yh.copy(ae.position),Yh.add(Yv[we]),ae.up.copy(Jv[we]),ae.lookAt(Yh),ae.updateMatrixWorld(),Le.makeTranslation(-ua.x,-ua.y,-ua.z),S0.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),B._frustum.setFromProjectionMatrix(S0,ae.coordinateSystem,ae.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,we),e.clear();else{if(we===0)e.setRenderTarget(B.map),e.clear();let ae=B.getViewport(we);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),G.viewport(a)}i=B.getFrustum(we),M(m,S,ee,Z,Re,this.type)}if(B.isPointLightShadow!==!0&&this.type===xr)w(B,S);B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,e.setRenderTarget(C,F,P)};function w(E,m){let S=t.update(x);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new Yn(s.x,s.y,{format:Rs,type:gi});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(m,null,S,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(m,null,S,f,x,null)}function v(E,m,S,C){let F=null,P=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)F=P;else if(F=S.isPointLight===!0?l:o,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let G=F.uuid,L=m.uuid,D=c[G];if(D===void 0)D={},c[G]=D;let H=D[L];if(H===void 0)H=F.clone(),D[L]=H,m.addEventListener("dispose",T);F=H}if(F.visible=m.visible,F.wireframe=m.wireframe,C===xr)F.side=m.shadowSide!==null?m.shadowSide:m.side;else F.side=m.shadowSide!==null?m.shadowSide:u[m.side];if(F.alphaMap=m.alphaMap,F.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,F.map=m.map,F.clipShadows=m.clipShadows,F.clippingPlanes=m.clippingPlanes,F.clipIntersection=m.clipIntersection,F.displacementMap=m.displacementMap,F.displacementScale=m.displacementScale,F.displacementBias=m.displacementBias,F.wireframeLinewidth=m.wireframeLinewidth,F.linewidth=m.linewidth,S.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let G=e.properties.get(F);G.light=S}return F}function M(E,m,S,C,F,P){if(E.visible===!1)return;if(E.layers.test(F)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&P===xr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let D=t.update(E),H=E.material;if(Array.isArray(H)){let Z=D.groups;for(let B=0,Q=Z.length;B<Q;B++){let q=Z[B],j=H[q.materialIndex];if(j&&j.visible){let Re=v(E,j,C,P);E.onBeforeShadow(e,E,m,S,D,Re,q),e.renderBufferDirect(S,null,D,Re,E,q),E.onAfterShadow(e,E,m,S,D,Re,q)}}}else if(H.visible){let Z=v(E,H,C,P);E.onBeforeShadow(e,E,m,S,D,Z,null),e.renderBufferDirect(S,null,D,Z,E,null),E.onAfterShadow(e,E,m,S,D,Z,null)}}}let L=E.children;for(let D=0,H=L.length;D<H;D++)M(L[D],m,S,C,F,P)}function T(E){E.target.removeEventListener("dispose",T);for(let S in c){let C=c[S],F=E.target.uuid;if(F in C)C[F].dispose(),delete C[F]}}}function jv(e,t){function n(){let R=!1,J=new Ht,se=null,oe=new Ht(0,0,0,0);return{setMask:function(ve){if(se!==ve&&!R)e.colorMask(ve,ve,ve,ve),se=ve},setLocked:function(ve){R=ve},setClear:function(ve,be,Ce,de,Qe){if(Qe===!0)ve*=de,be*=de,Ce*=de;if(J.set(ve,be,Ce,de),oe.equals(J)===!1)e.clearColor(ve,be,Ce,de),oe.copy(J)},reset:function(){R=!1,se=null,oe.set(-1,0,0,0)}}}function i(){let R=!1,J=!1,se=null,oe=null,ve=null;return{setReversed:function(be){if(J!==be){let Ce=t.get("EXT_clip_control");if(be)Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT);else Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);J=be;let de=ve;ve=null,this.setClear(de)}},getReversed:function(){return J},setTest:function(be){if(be)Te(e.DEPTH_TEST);else pt(e.DEPTH_TEST)},setMask:function(be){if(se!==be&&!R)e.depthMask(be),se=be},setFunc:function(be){if(J)be=Wf[be];if(oe!==be){switch(be){case _f:e.depthFunc(e.NEVER);break;case xf:e.depthFunc(e.ALWAYS);break;case vf:e.depthFunc(e.LESS);break;case xc:e.depthFunc(e.LEQUAL);break;case yf:e.depthFunc(e.EQUAL);break;case Mf:e.depthFunc(e.GEQUAL);break;case bf:e.depthFunc(e.GREATER);break;case Sf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=be}},setLocked:function(be){R=be},setClear:function(be){if(ve!==be){if(ve=be,J)be=1-be;e.clearDepth(be)}},reset:function(){R=!1,se=null,oe=null,ve=null,J=!1}}}function s(){let R=!1,J=null,se=null,oe=null,ve=null,be=null,Ce=null,de=null,Qe=null;return{setTest:function(Ue){if(!R)if(Ue)Te(e.STENCIL_TEST);else pt(e.STENCIL_TEST)},setMask:function(Ue){if(J!==Ue&&!R)e.stencilMask(Ue),J=Ue},setFunc:function(Ue,ye,st){if(se!==Ue||oe!==ye||ve!==st)e.stencilFunc(Ue,ye,st),se=Ue,oe=ye,ve=st},setOp:function(Ue,ye,st){if(be!==Ue||Ce!==ye||de!==st)e.stencilOp(Ue,ye,st),be=Ue,Ce=ye,de=st},setLocked:function(Ue){R=Ue},setClear:function(Ue){if(Qe!==Ue)e.clearStencil(Ue),Qe=Ue},reset:function(){R=!1,J=null,se=null,oe=null,ve=null,be=null,Ce=null,de=null,Qe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,_=[],x=null,g=!1,p=null,w=null,v=null,M=null,T=null,E=null,m=null,S=new tt(0,0,0),C=0,F=!1,P=null,G=null,L=null,D=null,H=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,q=e.getParameter(e.VERSION);if(q.indexOf("WebGL")!==-1)Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=Q>=1;else if(q.indexOf("OpenGL ES")!==-1)Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=Q>=2;let j=null,Re={},we=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),ae=new Ht().fromArray(we),Le=new Ht().fromArray(ee);function ze(R,J,se,oe){let ve=new Uint8Array(4),be=e.createTexture();e.bindTexture(R,be),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ce=0;Ce<se;Ce++)if(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texImage3D(J,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,ve);else e.texImage2D(J+Ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ve);return be}let Be={};Be[e.TEXTURE_2D]=ze(e.TEXTURE_2D,e.TEXTURE_2D,1),Be[e.TEXTURE_CUBE_MAP]=ze(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[e.TEXTURE_2D_ARRAY]=ze(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Be[e.TEXTURE_3D]=ze(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(e.DEPTH_TEST),a.setFunc(xc),ke(!1),Fe(pc),Te(e.CULL_FACE),Ee(Ts);function Te(R){if(h[R]!==!0)e.enable(R),h[R]=!0}function pt(R){if(h[R]!==!1)e.disable(R),h[R]=!1}function et(R,J){if(R===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===J&&d[e.READ_FRAMEBUFFER]===J)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,J),d[e.DRAW_FRAMEBUFFER]=J,d[e.READ_FRAMEBUFFER]=J,!0}if(d[R]===J)return!1;return e.bindFramebuffer(R,J),d[R]=J,!0}function Ve(R){if(R===e.FRAMEBUFFER)R=e.DRAW_FRAMEBUFFER;return d[R]||null}function dt(R,J){let se=_,oe=!1;if(R){if(se=f.get(J),se===void 0)se=[],f.set(J,se);let ve=R.textures;if(se.length!==ve.length||se[0]!==e.COLOR_ATTACHMENT0){for(let be=0,Ce=ve.length;be<Ce;be++)se[be]=e.COLOR_ATTACHMENT0+be;se.length=ve.length,oe=!0}}else if(se[0]!==e.BACK)se[0]=e.BACK,oe=!0;if(oe)e.drawBuffers(se)}function ie(R){if(x!==R)return e.useProgram(R),x=R,!0;return!1}let le={[yr]:e.FUNC_ADD,[Kd]:e.FUNC_SUBTRACT,[jd]:e.FUNC_REVERSE_SUBTRACT};le[Qd]=e.MIN,le[ef]=e.MAX;let ue={[tf]:e.ZERO,[nf]:e.ONE,[sf]:e.SRC_COLOR,[af]:e.SRC_ALPHA,[df]:e.SRC_ALPHA_SATURATE,[hf]:e.DST_COLOR,[lf]:e.DST_ALPHA,[rf]:e.ONE_MINUS_SRC_COLOR,[of]:e.ONE_MINUS_SRC_ALPHA,[uf]:e.ONE_MINUS_DST_COLOR,[cf]:e.ONE_MINUS_DST_ALPHA,[ff]:e.CONSTANT_COLOR,[pf]:e.ONE_MINUS_CONSTANT_COLOR,[mf]:e.CONSTANT_ALPHA,[gf]:e.ONE_MINUS_CONSTANT_ALPHA};function Ee(R,J,se,oe,ve,be,Ce,de,Qe,Ue){if(R===Ts){if(g===!0)pt(e.BLEND),g=!1;return}if(g===!1)Te(e.BLEND),g=!0;if(R!==Jd){if(R!==p||Ue!==F){if(w!==yr||T!==yr)e.blendEquation(e.FUNC_ADD),w=yr,T=yr;if(Ue)switch(R){case ta:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case mc:e.blendFunc(e.ONE,e.ONE);break;case gc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case _c:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Xe("WebGLState: Invalid blending: ",R);break}else switch(R){case ta:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case mc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case gc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",R);break}v=null,M=null,E=null,m=null,S.set(0,0,0),C=0,p=R,F=Ue}return}if(ve=ve||J,be=be||se,Ce=Ce||oe,J!==w||ve!==T)e.blendEquationSeparate(le[J],le[ve]),w=J,T=ve;if(se!==v||oe!==M||be!==E||Ce!==m)e.blendFuncSeparate(ue[se],ue[oe],ue[be],ue[Ce]),v=se,M=oe,E=be,m=Ce;if(de.equals(S)===!1||Qe!==C)e.blendColor(de.r,de.g,de.b,Qe),S.copy(de),C=Qe;p=R,F=!1}function Ae(R,J){R.side===mn?pt(e.CULL_FACE):Te(e.CULL_FACE);let se=R.side===Pn;if(J)se=!se;ke(se),R.blending===ta&&R.transparent===!1?Ee(Ts):Ee(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let oe=R.stencilWrite;if(o.setTest(oe),oe)o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);it(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Te(e.SAMPLE_ALPHA_TO_COVERAGE):pt(e.SAMPLE_ALPHA_TO_COVERAGE)}function ke(R){if(P!==R){if(R)e.frontFace(e.CW);else e.frontFace(e.CCW);P=R}}function Fe(R){if(R!==qd){if(Te(e.CULL_FACE),R!==G)if(R===pc)e.cullFace(e.BACK);else if(R===$d)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else pt(e.CULL_FACE);G=R}function at(R){if(R!==L){if(B)e.lineWidth(R);L=R}}function it(R,J,se){if(R){if(Te(e.POLYGON_OFFSET_FILL),D!==J||H!==se){if(D=J,H=se,a.getReversed())J=-J,se=-se;e.polygonOffset(J,se)}}else pt(e.POLYGON_OFFSET_FILL)}function gt(R){if(R)Te(e.SCISSOR_TEST);else pt(e.SCISSOR_TEST)}function U(R){if(R===void 0)R=e.TEXTURE0+Z-1;if(j!==R)e.activeTexture(R),j=R}function nn(R,J,se){if(se===void 0)if(j===null)se=e.TEXTURE0+Z-1;else se=j;let oe=Re[se];if(oe===void 0)oe={type:void 0,texture:void 0},Re[se]=oe;if(oe.type!==R||oe.texture!==J){if(j!==se)e.activeTexture(se),j=se;e.bindTexture(R,J||Be[R]),oe.type=R,oe.texture=J}}function je(){let R=Re[j];if(R!==void 0&&R.type!==void 0)e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function Kt(){try{e.compressedTexImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function me(){try{e.compressedTexImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function wt(){try{e.texSubImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function We(){try{e.texSubImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function Ye(){try{e.compressedTexSubImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function sn(){try{e.compressedTexSubImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function A(){try{e.texStorage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function y(){try{e.texStorage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function z(){try{e.texImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function re(){try{e.texImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function te(R){if(u[R]!==void 0)return u[R];else return e.getParameter(R)}function he(R,J){if(u[R]!==J)e.pixelStorei(R,J),u[R]=J}function ge(R){if(ae.equals(R)===!1)e.scissor(R.x,R.y,R.z,R.w),ae.copy(R)}function Y(R){if(Le.equals(R)===!1)e.viewport(R.x,R.y,R.z,R.w),Le.copy(R)}function K(R,J){let se=c.get(J);if(se===void 0)se=new WeakMap,c.set(J,se);let oe=se.get(R);if(oe===void 0)oe=e.getUniformBlockIndex(J,R.name),e.uniformBlockBinding(J,oe,oe),se.set(R,oe)}function fe(R,J,se){let ve=c.get(J).get(R);if(l[ve]!==se)e.bindBufferBase(e.UNIFORM_BUFFER,ve,se),l[ve]=se}function He(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,Re={},d={},l={},f=new WeakMap,_=[],x=null,g=!1,p=null,w=null,v=null,M=null,T=null,E=null,m=null,S=new tt(0,0,0),C=0,F=!1,P=null,G=null,L=null,D=null,H=null,ae.set(0,0,e.canvas.width,e.canvas.height),Le.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:pt,bindFramebuffer:et,getBoundFramebuffer:Ve,drawBuffers:dt,useProgram:ie,setBlending:Ee,setMaterial:Ae,setFlipSided:ke,setCullFace:Fe,setLineWidth:at,setPolygonOffset:it,setScissorTest:gt,activeTexture:U,bindTexture:nn,unbindTexture:je,compressedTexImage2D:Kt,compressedTexImage3D:me,texImage2D:z,texImage3D:re,pixelStorei:he,getParameter:te,updateUBOMapping:K,uniformBlockBinding:fe,texStorage2D:A,texStorage3D:y,texSubImage2D:wt,texSubImage3D:We,compressedTexSubImage2D:Ye,compressedTexSubImage3D:sn,scissor:ge,viewport:Y,reset:He}}function Qv(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u=new Set,d,f=new WeakMap,_=new Set,x=new FinalizationRegistry((A)=>_.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function p(A,y){return g?new OffscreenCanvas(A,y):Jr("canvas")}function w(A,y,z){let re=1,te=sn(A);if(te.width>z||te.height>z)re=z/Math.max(te.width,te.height);if(re<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let he=Math.floor(re*te.width),ge=Math.floor(re*te.height);if(d===void 0)d=p(he,ge);let Y=y?p(he,ge):d;return Y.width=he,Y.height=ge,Y.getContext("2d").drawImage(A,0,0,he,ge),Ze("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+ge+")."),Y}else{if("data"in A)Ze("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+").");return A}return A}function v(A){if(A.type===mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function M(A){e.generateMipmap(A)}function T(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function E(A,y,z,re,te,he=!1){if(A!==null){if(e[A]!==void 0)return e[A];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ge;if(re){if(ge=t.get("EXT_texture_norm16"),!ge)Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Y=y;if(y===e.RED){if(z===e.FLOAT)Y=e.R32F;if(z===e.HALF_FLOAT)Y=e.R16F;if(z===e.UNSIGNED_BYTE)Y=e.R8;if(z===e.UNSIGNED_SHORT&&ge)Y=ge.R16_EXT;if(z===e.SHORT&&ge)Y=ge.R16_SNORM_EXT}if(y===e.RED_INTEGER){if(z===e.UNSIGNED_BYTE)Y=e.R8UI;if(z===e.UNSIGNED_SHORT)Y=e.R16UI;if(z===e.UNSIGNED_INT)Y=e.R32UI;if(z===e.BYTE)Y=e.R8I;if(z===e.SHORT)Y=e.R16I;if(z===e.INT)Y=e.R32I}if(y===e.RG){if(z===e.FLOAT)Y=e.RG32F;if(z===e.HALF_FLOAT)Y=e.RG16F;if(z===e.UNSIGNED_BYTE)Y=e.RG8;if(z===e.UNSIGNED_SHORT&&ge)Y=ge.RG16_EXT;if(z===e.SHORT&&ge)Y=ge.RG16_SNORM_EXT}if(y===e.RG_INTEGER){if(z===e.UNSIGNED_BYTE)Y=e.RG8UI;if(z===e.UNSIGNED_SHORT)Y=e.RG16UI;if(z===e.UNSIGNED_INT)Y=e.RG32UI;if(z===e.BYTE)Y=e.RG8I;if(z===e.SHORT)Y=e.RG16I;if(z===e.INT)Y=e.RG32I}if(y===e.RGB_INTEGER){if(z===e.UNSIGNED_BYTE)Y=e.RGB8UI;if(z===e.UNSIGNED_SHORT)Y=e.RGB16UI;if(z===e.UNSIGNED_INT)Y=e.RGB32UI;if(z===e.BYTE)Y=e.RGB8I;if(z===e.SHORT)Y=e.RGB16I;if(z===e.INT)Y=e.RGB32I}if(y===e.RGBA_INTEGER){if(z===e.UNSIGNED_BYTE)Y=e.RGBA8UI;if(z===e.UNSIGNED_SHORT)Y=e.RGBA16UI;if(z===e.UNSIGNED_INT)Y=e.RGBA32UI;if(z===e.BYTE)Y=e.RGBA8I;if(z===e.SHORT)Y=e.RGBA16I;if(z===e.INT)Y=e.RGBA32I}if(y===e.RGB){if(z===e.UNSIGNED_SHORT&&ge)Y=ge.RGB16_EXT;if(z===e.SHORT&&ge)Y=ge.RGB16_SNORM_EXT;if(z===e.UNSIGNED_INT_5_9_9_9_REV)Y=e.RGB9_E5;if(z===e.UNSIGNED_INT_10F_11F_11F_REV)Y=e.R11F_G11F_B10F}if(y===e.RGBA){let K=he?uh:ht.getTransfer(te);if(z===e.FLOAT)Y=e.RGBA32F;if(z===e.HALF_FLOAT)Y=e.RGBA16F;if(z===e.UNSIGNED_BYTE)Y=K===Pt?e.SRGB8_ALPHA8:e.RGBA8;if(z===e.UNSIGNED_SHORT&&ge)Y=ge.RGBA16_EXT;if(z===e.SHORT&&ge)Y=ge.RGBA16_SNORM_EXT;if(z===e.UNSIGNED_SHORT_4_4_4_4)Y=e.RGBA4;if(z===e.UNSIGNED_SHORT_5_5_5_1)Y=e.RGB5_A1}if(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)t.get("EXT_color_buffer_float");return Y}function m(A,y){let z;if(A){if(y===null||y===Yi||y===As)z=e.DEPTH24_STENCIL8;else if(y===mi)z=e.DEPTH32F_STENCIL8;else if(y===sa)z=e.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===Yi||y===As)z=e.DEPTH_COMPONENT24;else if(y===mi)z=e.DEPTH_COMPONENT32F;else if(y===sa)z=e.DEPTH_COMPONENT16;return z}function S(A,y){if(v(A)===!0||A.isFramebufferTexture&&A.minFilter!==zn&&A.minFilter!==$n)return Math.log2(Math.max(y.width,y.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return y.mipmaps.length;else return 1}function C(A){let y=new WeakRef(A);i.get(A).__ref=y,_.add(y),x.register(A,y,y)}function F(A){let y=i.get(A).__ref;if(y===void 0)return;_.delete(y),x.unregister(y)}function P(A){L(A.target)}function G(A){D(A.target)}function L(A){if(A.removeEventListener("dispose",P),F(A),Z(A),A.isVideoTexture)h.delete(A);if(A.isHTMLTexture)u.delete(A)}function D(A){A.removeEventListener("dispose",G),F(A),Q(A)}function H(){for(let A of _){let y=A.deref();if(y===void 0)continue;if(y.isRenderTarget===!0)D(y);else L(y)}_.clear(),u.clear()}function Z(A){let y=i.get(A);if(y.__webglInit===void 0)return;let z=A.source,re=f.get(z);if(re){let te=re[y.__cacheKey];if(te.usedTimes--,te.usedTimes===0)B(A);if(Object.keys(re).length===0)f.delete(z)}i.remove(A)}function B(A){let y=i.get(A);e.deleteTexture(y.__webglTexture);let z=A.source,re=f.get(z);delete re[y.__cacheKey],a.memory.textures--}function Q(A){let y=i.get(A);if(y.__depthDisposeCallback)y.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A)L(z);if(A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(y.__webglFramebuffer[te]))for(let he=0;he<y.__webglFramebuffer[te].length;he++)e.deleteFramebuffer(y.__webglFramebuffer[te][he]);else e.deleteFramebuffer(y.__webglFramebuffer[te]);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer[te])}else{if(Array.isArray(y.__webglFramebuffer))for(let te=0;te<y.__webglFramebuffer.length;te++)e.deleteFramebuffer(y.__webglFramebuffer[te]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)e.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let te=0;te<y.__webglColorRenderbuffer.length;te++)if(y.__webglColorRenderbuffer[te])e.deleteRenderbuffer(y.__webglColorRenderbuffer[te])}if(y.__webglDepthRenderbuffer)e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let re=A.textures;for(let te=0,he=re.length;te<he;te++){let ge=i.get(re[te]);if(ge.__webglTexture)e.deleteTexture(ge.__webglTexture),a.memory.textures--;i.remove(re[te])}i.remove(A)}let q=0;function j(){q=0}function Re(){return q}function we(A){q=A}function ee(){let A=q;if(A>=s.maxTextures)Ze("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return q+=1,A}function ae(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Le(A,y){let z=i.get(A);if(A.isVideoTexture)We(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let re=A.image;if(re===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(z,A,y);return}}else if(A.isExternalTexture)z.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+y)}function ze(A,y){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Ee(z,A,y);return}else if(A.isExternalTexture)z.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+y)}function Be(A,y){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Ee(z,A,y);return}n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+y)}function Te(A,y){let z=i.get(A);if(A.version>0&&z.__version!==A.version){Ae(z,A,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+y)}let pt={[uo]:e.REPEAT,[fo]:e.CLAMP_TO_EDGE,[po]:e.MIRRORED_REPEAT},et={[zn]:e.NEAREST,[mo]:e.NEAREST_MIPMAP_NEAREST,[Ec]:e.NEAREST_MIPMAP_LINEAR,[$n]:e.LINEAR,[Af]:e.LINEAR_MIPMAP_NEAREST,[Mr]:e.LINEAR_MIPMAP_LINEAR},Ve={[Ff]:e.NEVER,[ph]:e.ALWAYS,[Of]:e.LESS,[dh]:e.LEQUAL,[Bf]:e.EQUAL,[fh]:e.GEQUAL,[zf]:e.GREATER,[kf]:e.NOTEQUAL};function dt(A,y){let{magFilter:z,minFilter:re}=y;if(y.type===mi&&y.format!==Cs&&y.format!==Fi&&t.has("OES_texture_float_linear")===!1){if(z!==zn||re!==zn&&re!==mo)fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");z=zn,re=re!==zn&&re!==$n&&y.mipmaps.length>0?mo:zn}if(e.texParameteri(A,e.TEXTURE_WRAP_S,pt[y.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,pt[y.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,pt[y.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,et[z]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,et[re]),y.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,Ve[y.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===zn)return;if(y.minFilter!==Ec&&y.minFilter!==Mr)return;if(y.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let te=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ie(A,y){let z=!1;if(A.__webglInit===void 0)A.__webglInit=!0,y.addEventListener("dispose",P),C(y);let re=y.source,te=f.get(re);if(te===void 0)te={},f.set(re,te);let he=ae(y);if(he!==A.__cacheKey){if(te[he]===void 0)te[he]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,z=!0;te[he].usedTimes++;let ge=te[A.__cacheKey];if(ge!==void 0){if(te[A.__cacheKey].usedTimes--,ge.usedTimes===0)B(y)}A.__cacheKey=he,A.__webglTexture=te[he].texture}return z}function le(A,y,z){return Math.floor(Math.floor(A/z)/y)}function ue(A,y,z,re){let he=A.updateRanges;if(he.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,z,re,y.data);else{he.sort((He,R)=>He.start-R.start);let ge=0;for(let He=1;He<he.length;He++){let R=he[ge],J=he[He],se=R.start+R.count,oe=le(J.start,y.width,4),ve=le(R.start,y.width,4);if(J.start<=se+1&&oe===ve&&le(J.start+J.count-1,y.width,4)===oe)R.count=Math.max(R.count,J.start+J.count-R.start);else++ge,he[ge]=J}he.length=ge+1;let Y=n.getParameter(e.UNPACK_ROW_LENGTH),K=n.getParameter(e.UNPACK_SKIP_PIXELS),fe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let He=0,R=he.length;He<R;He++){let J=he[He],se=Math.floor(J.start/4),oe=Math.ceil(J.count/4),ve=se%y.width,be=Math.floor(se/y.width),Ce=oe,de=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(e.UNPACK_SKIP_ROWS,be),n.texSubImage2D(e.TEXTURE_2D,0,ve,be,Ce,1,z,re,y.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Y),n.pixelStorei(e.UNPACK_SKIP_PIXELS,K),n.pixelStorei(e.UNPACK_SKIP_ROWS,fe)}}function Ee(A,y,z){let re=e.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)re=e.TEXTURE_2D_ARRAY;if(y.isData3DTexture)re=e.TEXTURE_3D;let te=ie(A,y),he=y.source;n.bindTexture(re,A.__webglTexture,e.TEXTURE0+z);let ge=i.get(he);if(he.version!==ge.__version||te===!0){if(n.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let de=ht.getPrimaries(ht.workingColorSpace),Qe=y.colorSpace===Is?null:ht.getPrimaries(y.colorSpace),Ue=y.colorSpace===Is||de===Qe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let K=w(y.image,!1,s.maxTextureSize);K=Ye(y,K);let fe=r.convert(y.format,y.colorSpace),He=r.convert(y.type),R=E(y.internalFormat,fe,He,y.normalized,y.colorSpace,y.isVideoTexture);dt(re,y);let J,se=y.mipmaps,oe=y.isVideoTexture!==!0,ve=ge.__version===void 0||te===!0,be=he.dataReady,Ce=S(y,K);if(y.isDepthTexture){if(R=m(y.format===Fi,y.type),ve)if(oe)n.texStorage2D(e.TEXTURE_2D,1,R,K.width,K.height);else n.texImage2D(e.TEXTURE_2D,0,R,K.width,K.height,0,fe,He,null)}else if(y.isDataTexture)if(se.length>0){if(oe&&ve)n.texStorage2D(e.TEXTURE_2D,Ce,R,se[0].width,se[0].height);for(let de=0,Qe=se.length;de<Qe;de++)if(J=se[de],oe){if(be)n.texSubImage2D(e.TEXTURE_2D,de,0,0,J.width,J.height,fe,He,J.data)}else n.texImage2D(e.TEXTURE_2D,de,R,J.width,J.height,0,fe,He,J.data);y.generateMipmaps=!1}else if(oe){if(ve)n.texStorage2D(e.TEXTURE_2D,Ce,R,K.width,K.height);if(be)ue(y,K,fe,He)}else n.texImage2D(e.TEXTURE_2D,0,R,K.width,K.height,0,fe,He,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(oe&&ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,R,se[0].width,se[0].height,K.depth);for(let de=0,Qe=se.length;de<Qe;de++)if(J=se[de],y.format!==Ui)if(fe!==null)if(oe){if(be)if(y.layerUpdates.size>0){let Ue=qh(J.width,J.height,y.format,y.type);for(let ye of y.layerUpdates){let st=J.data.subarray(ye*Ue/J.data.BYTES_PER_ELEMENT,(ye+1)*Ue/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,ye,J.width,J.height,1,fe,st)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,K.depth,fe,J.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,R,J.width,J.height,K.depth,0,J.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(be)n.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,K.depth,fe,He,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,de,R,J.width,J.height,K.depth,0,fe,He,J.data);if(y.layerUpdates.size>0)y.clearLayerUpdates()}else{if(oe&&ve)n.texStorage2D(e.TEXTURE_2D,Ce,R,se[0].width,se[0].height);for(let de=0,Qe=se.length;de<Qe;de++)if(J=se[de],y.format!==Ui)if(fe!==null)if(oe){if(be)n.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,J.width,J.height,fe,J.data)}else n.compressedTexImage2D(e.TEXTURE_2D,de,R,J.width,J.height,0,J.data);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(be)n.texSubImage2D(e.TEXTURE_2D,de,0,0,J.width,J.height,fe,He,J.data)}else n.texImage2D(e.TEXTURE_2D,de,R,J.width,J.height,0,fe,He,J.data)}else if(y.isDataArrayTexture)if(oe){if(ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,R,K.width,K.height,K.depth);if(be)if(y.layerUpdates.size>0){let de=qh(K.width,K.height,y.format,y.type);for(let Qe of y.layerUpdates){let Ue=K.data.subarray(Qe*de/K.data.BYTES_PER_ELEMENT,(Qe+1)*de/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Qe,K.width,K.height,1,fe,He,Ue)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,fe,He,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,R,K.width,K.height,K.depth,0,fe,He,K.data);else if(y.isData3DTexture)if(oe){if(ve)n.texStorage3D(e.TEXTURE_3D,Ce,R,K.width,K.height,K.depth);if(be)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,fe,He,K.data)}else n.texImage3D(e.TEXTURE_3D,0,R,K.width,K.height,K.depth,0,fe,He,K.data);else if(y.isFramebufferTexture){if(ve)if(oe)n.texStorage2D(e.TEXTURE_2D,Ce,R,K.width,K.height);else{let de=K.width,Qe=K.height;for(let Ue=0;Ue<Ce;Ue++)n.texImage2D(e.TEXTURE_2D,Ue,R,de,Qe,0,fe,He,null),de>>=1,Qe>>=1}}else if(y.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let de=e.canvas;if(de.getAttribute("content")!=="drawable")de.setAttribute("content","drawable");if(!K.hasAttribute("drawable"))K.setAttribute("drawable","");if(K.parentNode!==de){de.appendChild(K),u.add(y),de.onpaint=(st)=>{let jt=st.changedElements;for(let Zn of u)if(jt.includes(Zn.image))Zn.needsUpdate=!0},de.requestPaint();return}let Qe;try{Qe=de.getElementImageDefaultSize(K)}catch(st){if(st.name!=="InvalidStateError")throw st;de.requestPaint();return}let Ue=Math.ceil(Qe.width),ye=Math.ceil(Qe.height);if(Ue===0||ye===0)return;if(ve||A.__width!==Ue||A.__height!==ye)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ue,ye,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=Ue,A.__height=ye;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,K,{width:Ue,height:ye}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(oe&&ve){let de=sn(se[0]);n.texStorage2D(e.TEXTURE_2D,Ce,R,de.width,de.height)}for(let de=0,Qe=se.length;de<Qe;de++)if(J=se[de],oe){if(be)n.texSubImage2D(e.TEXTURE_2D,de,0,0,fe,He,J)}else n.texImage2D(e.TEXTURE_2D,de,R,fe,He,J);y.generateMipmaps=!1}else if(oe){if(ve){let de=sn(K);n.texStorage2D(e.TEXTURE_2D,Ce,R,de.width,de.height)}if(be)n.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,He,K)}else n.texImage2D(e.TEXTURE_2D,0,R,fe,He,K);if(v(y)&&y.mipmapsAutoUpdate===!0)M(re);if(ge.__version=he.version,y.onUpdate)y.onUpdate(y)}A.__version=y.version}function Ae(A,y,z){if(y.image.length!==6)return;let re=ie(A,y),te=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+z);let he=i.get(te);if(te.version!==he.__version||re===!0){n.activeTexture(e.TEXTURE0+z);let ge=ht.getPrimaries(ht.workingColorSpace),Y=y.colorSpace===Is?null:ht.getPrimaries(y.colorSpace),K=y.colorSpace===Is||ge===Y?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let fe=y.isCompressedTexture||y.image[0].isCompressedTexture,He=y.image[0]&&y.image[0].isDataTexture,R=[];for(let ye=0;ye<6;ye++){if(!fe&&!He)R[ye]=w(y.image[ye],!0,s.maxCubemapSize);else R[ye]=He?y.image[ye].image:y.image[ye];R[ye]=Ye(y,R[ye])}let J=R[0],se=r.convert(y.format,y.colorSpace),oe=r.convert(y.type),ve=E(y.internalFormat,se,oe,y.normalized,y.colorSpace),be=y.isVideoTexture!==!0,Ce=he.__version===void 0||re===!0,de=te.dataReady,Qe=S(y,J);dt(e.TEXTURE_CUBE_MAP,y);let Ue;if(y.isDepthTexture){if(ve=m(y.format===Fi,y.type),Ce)if(be)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let ye=0;ye<6;ye++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,J.width,J.height,0,se,oe,null)}else if(fe){if(be&&Ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,ve,J.width,J.height);for(let ye=0;ye<6;ye++){Ue=R[ye].mipmaps;for(let st=0;st<Ue.length;st++){let jt=Ue[st];if(y.format!==Ui)if(se!==null)if(be){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st,0,0,jt.width,jt.height,se,jt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st,ve,jt.width,jt.height,0,jt.data);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st,0,0,jt.width,jt.height,se,oe,jt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st,ve,jt.width,jt.height,0,se,oe,jt.data)}}}else{if(Ue=y.mipmaps,be&&Ce){if(Ue.length>0)Qe++;let ye=sn(R[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,ve,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(He){if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,R[ye].width,R[ye].height,se,oe,R[ye].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,R[ye].width,R[ye].height,0,se,oe,R[ye].data);for(let st=0;st<Ue.length;st++){let Zn=Ue[st].image[ye].image;if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st+1,0,0,Zn.width,Zn.height,se,oe,Zn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st+1,ve,Zn.width,Zn.height,0,se,oe,Zn.data)}}else{if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se,oe,R[ye])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,se,oe,R[ye]);for(let st=0;st<Ue.length;st++){let jt=Ue[st];if(be){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st+1,0,0,se,oe,jt.image[ye])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st+1,ve,se,oe,jt.image[ye])}}}if(v(y)&&y.mipmapsAutoUpdate===!0)M(e.TEXTURE_CUBE_MAP);if(he.__version=te.version,y.onUpdate)y.onUpdate(y)}A.__version=y.version}function ke(A,y,z,re,te,he){let ge=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),K=E(z.internalFormat,ge,Y,z.normalized,z.colorSpace),fe=i.get(y),He=i.get(z);if(He.__renderTarget=y,!fe.__hasExternalTextures){let R=Math.max(1,y.width>>he),J=Math.max(1,y.height>>he);if(te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY)n.texImage3D(te,he,K,R,J,y.depth,0,ge,Y,null);else n.texImage2D(te,he,K,R,J,0,ge,Y,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),wt(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,te,He.__webglTexture,0,me(y));else if(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,re,te,He.__webglTexture,he);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Fe(A,y,z){if(e.bindRenderbuffer(e.RENDERBUFFER,A),y.depthBuffer){let re=y.depthTexture,te=re&&re.isDepthTexture?re.type:null,he=m(y.stencilBuffer,te),ge=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(wt(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(y),he,y.width,y.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,me(y),he,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,he,y.width,y.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ge,e.RENDERBUFFER,A)}else{let re=y.textures;for(let te=0;te<re.length;te++){let he=re[te],ge=r.convert(he.format,he.colorSpace),Y=r.convert(he.type),K=E(he.internalFormat,ge,Y,he.normalized,he.colorSpace);if(wt(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(y),K,y.width,y.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,me(y),K,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,K,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function at(A,y,z){let re=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(y.depthTexture);te.__renderTarget=y;let he=re?y.depthTexture.image[0]:y.depthTexture.image;if(!te.__webglTexture||he.width!==y.width||he.height!==y.height)he.width=y.width,he.height=y.height,y.depthTexture.needsUpdate=!0;if(re)Te(y.depthTexture,0);else Le(y.depthTexture,0);let ge=te.__webglTexture,Y=me(y),K=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,fe=y.depthTexture.format===Fi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===Cs)if(wt(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,K,ge,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,fe,K,ge,0);else if(y.depthTexture.format===Fi)if(wt(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,K,ge,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,fe,K,ge,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(A){let y=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let re=A.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(re){let te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=re}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let re=0;re<6;re++)at(y.__webglFramebuffer[re],A,re);else if(A.texture.mipmaps.length>0)at(y.__webglFramebuffer[0],A,0);else at(y.__webglFramebuffer,A,0);else if(z){y.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[re]),y.__webglDepthbuffer[re]===void 0)y.__webglDepthbuffer[re]=e.createRenderbuffer(),Fe(y.__webglDepthbuffer[re],A,!1);else{let te=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,he)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Fe(y.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,he)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function gt(A,y,z){let re=i.get(A);if(y!==void 0)ke(re.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(z!==void 0)it(A)}function U(A){let y=A.texture,z=i.get(A),re=i.get(y);A.addEventListener("dispose",G),C(A);let te=A.textures,he=A.isWebGLCubeRenderTarget===!0,ge=te.length>1;if(!ge){if(re.__webglTexture===void 0)re.__webglTexture=e.createTexture();re.__version=y.version,a.memory.textures++}if(he){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let K=0;K<y.mipmaps.length;K++)z.__webglFramebuffer[Y][K]=e.createFramebuffer()}else z.__webglFramebuffer[Y]=e.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)z.__webglFramebuffer[Y]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(ge)for(let Y=0,K=te.length;Y<K;Y++){let fe=i.get(te[Y]);if(fe.__webglTexture===void 0)fe.__webglTexture=e.createTexture(),a.memory.textures++}if(A.samples>0&&wt(A)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<te.length;Y++){let K=te[Y];z.__webglColorRenderbuffer[Y]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);let fe=r.convert(K.format,K.colorSpace),He=r.convert(K.type),R=E(K.internalFormat,fe,He,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),J=me(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,J,R,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)z.__webglDepthRenderbuffer=e.createRenderbuffer(),Fe(z.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(he){n.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),dt(e.TEXTURE_CUBE_MAP,y);for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)ke(z.__webglFramebuffer[Y][K],A,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else ke(z.__webglFramebuffer[Y],A,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);if(v(y))M(e.TEXTURE_CUBE_MAP);else if(y.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}else if(ge){for(let Y=0,K=te.length;Y<K;Y++){let fe=te[Y],He=i.get(fe),R=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)R=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(R,He.__webglTexture),dt(R,fe),ke(z.__webglFramebuffer,A,fe,e.COLOR_ATTACHMENT0+Y,R,0),v(fe))M(R)}n.unbindTexture()}else{let Y=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)Y=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Y,re.__webglTexture),dt(Y,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)ke(z.__webglFramebuffer[K],A,y,e.COLOR_ATTACHMENT0,Y,K);else ke(z.__webglFramebuffer,A,y,e.COLOR_ATTACHMENT0,Y,0);if(v(y))M(Y);else if(y.mipmaps.length>0)e.texParameteri(Y,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)it(A)}function nn(A){let y=A.textures;for(let z=0,re=y.length;z<re;z++){let te=y[z];if(v(te)&&te.mipmapsAutoUpdate===!0){let he=T(A),ge=i.get(te).__webglTexture;n.bindTexture(he,ge),M(he),n.unbindTexture()}}}let je=[];function Kt(A){if(A.samples>0){if(wt(A)===!1){let{textures:y,width:z,height:re}=A,te=e.COLOR_BUFFER_BIT,he=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=i.get(A),Y=y.length>1;if(Y)for(let fe=0;fe<y.length;fe++)n.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<y.length;fe++){if(A.resolveDepthBuffer){if(A.depthBuffer)te|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)te|=e.STENCIL_BUFFER_BIT}if(Y){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let He=i.get(y[fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,He,0)}if(e.blitFramebuffer(0,0,z,re,0,0,z,re,te,e.NEAREST),l===!0){if(je.length=0,je.push(e.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)je.push(he);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,je)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Y)for(let fe=0;fe<y.length;fe++){n.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let He=i.get(y[fe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,He,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function me(A){return Math.min(s.maxSamples,A.samples)}function wt(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function We(A){let y=a.render.frame;if(h.get(A)!==y)h.set(A,y),A.update()}function Ye(A,y){let{colorSpace:z,format:re,type:te}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return y;if(z!==hh&&z!==Is)if(ht.getTransfer(z)===Pt){if(re!==Ui||te!==oi)Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Xe("WebGLTextures: Unsupported texture color space:",z);return y}function sn(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=ee,this.resetTextureUnits=j,this.getTextureUnits=Re,this.setTextureUnits=we,this.setTexture2D=Le,this.setTexture2DArray=ze,this.setTexture3D=Be,this.setTextureCube=Te,this.rebindTextures=gt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=nn,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=wt,this.dispose=H}function ey(e,t){function n(i,s=Is){let r,a=ht.getTransfer(s);if(i===oi)return e.UNSIGNED_BYTE;if(i===Cc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===If)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Lf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cf)return e.BYTE;if(i===Rf)return e.SHORT;if(i===sa)return e.UNSIGNED_SHORT;if(i===Ac)return e.INT;if(i===Yi)return e.UNSIGNED_INT;if(i===mi)return e.FLOAT;if(i===gi)return e.HALF_FLOAT;if(i===Pf)return e.ALPHA;if(i===Df)return e.RGB;if(i===Ui)return e.RGBA;if(i===Cs)return e.DEPTH_COMPONENT;if(i===Fi)return e.DEPTH_STENCIL;if(i===Nf)return e.RED;if(i===Ic)return e.RED_INTEGER;if(i===Rs)return e.RG;if(i===Lc)return e.RG_INTEGER;if(i===Pc)return e.RGBA_INTEGER;if(i===go||i===_o||i===xo||i===vo)if(a===Pt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dc||i===Nc||i===Uc||i===Fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oc||i===Bc||i===zc||i===kc||i===Hc||i===yo||i===Gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oc||i===Bc)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===kc)return r.COMPRESSED_R11_EAC;if(i===Hc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===yo)return r.COMPRESSED_RG11_EAC;if(i===Gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vc||i===Wc||i===Xc||i===Zc||i===qc||i===$c||i===Yc||i===Jc||i===Kc||i===jc||i===Qc||i===eh||i===th||i===nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$c)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===th)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ih||i===sh||i===rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ih)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ah||i===oh||i===Mo||i===lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ah)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===As)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`;class k0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Do(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new ki({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new es(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H0 extends Oi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,f=null,_=typeof XRWebGLBinding<"u",x=new k0,g={},p=t.getContextAttributes(),w=null,v=null,M=[],T=[],E=new pe,m=null,S=null,C=new Ln;C.viewport=new Ht;let F=new Ln;F.viewport=new Ht;let P=[C,F],G=new Wh,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ae=M[ee];if(ae===void 0)ae=new aa,M[ee]=ae;return ae.getTargetRaySpace()},this.getControllerGrip=function(ee){let ae=M[ee];if(ae===void 0)ae=new aa,M[ee]=ae;return ae.getGripSpace()},this.getHand=function(ee){let ae=M[ee];if(ae===void 0)ae=new aa,M[ee]=ae;return ae.getHandSpace()};function H(ee){let ae=T.indexOf(ee.inputSource);if(ae===-1)return;let Le=M[ae];if(Le!==void 0)Le.update(ee.inputSource,ee.frame,l||r),Le.dispatchEvent({type:ee.type,data:ee.inputSource})}function Z(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",B);for(let ee=0;ee<M.length;ee++){let ae=T[ee];if(ae===null)continue;T[ee]=null,M[ee].disconnect(ae)}L=null,D=null,x.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(w),d=null,u=null,h=null,i=null,v=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(m),e.setSize(E.width,E.height,!1),S!==null){let ee=S.camera;ee.fov=S.fov,ee.zoom=S.zoom,ee.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){if(s=ee,n.isPresenting===!0)Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){if(a=ee,n.isPresenting===!0)Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",B),p.xrCompatible!==!0)await t.makeXRCompatible();if(m=e.getPixelRatio(),e.getSize(E),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Le={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Le),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Yn(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le=null,ze=null,Be=null;if(p.depth)Be=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=p.stencil?Fi:Cs,ze=p.stencil?As:Yi;let Te={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Te),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Yn(u.textureWidth,u.textureHeight,{format:Ui,type:oi,depthTexture:new Ji(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),we.setContext(i),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(ee){for(let ae=0;ae<ee.removed.length;ae++){let Le=ee.removed[ae],ze=T.indexOf(Le);if(ze>=0)T[ze]=null,M[ze].disconnect(Le)}for(let ae=0;ae<ee.added.length;ae++){let Le=ee.added[ae],ze=T.indexOf(Le);if(ze===-1){for(let Te=0;Te<M.length;Te++)if(Te>=T.length){T.push(Le),ze=Te;break}else if(T[Te]===null){T[Te]=Le,ze=Te;break}if(ze===-1)break}let Be=M[ze];if(Be)Be.connect(Le)}}function Q(ee,ae){if(ae===null)ee.matrixWorld.copy(ee.matrix);else ee.matrixWorld.multiplyMatrices(ae.matrixWorld,ee.matrix);ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let{near:ae,far:Le}=ee;if(x.texture!==null){if(x.depthNear>0)ae=x.depthNear;if(x.depthFar>0)Le=x.depthFar}if(G.near=F.near=C.near=ae,G.far=F.far=C.far=Le,L!==G.near||D!==G.far)i.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,D=G.far;G.layers.mask=ee.layers.mask|6,C.layers.mask=G.layers.mask&-5,F.layers.mask=G.layers.mask&-3;let ze=ee.parent,Be=G.cameras;Q(G,ze);for(let Te=0;Te<Be.length;Te++)Q(Be[Te],ze);if(G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),S===null&&ee.isPerspectiveCamera)S={camera:ee,fov:ee.fov,zoom:ee.zoom};q(ee,G,ze)};function q(ee,ae,Le){if(Le===null)ee.matrix.copy(ae.matrixWorld);else ee.matrix.copy(Le.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ae.matrixWorld);if(ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ae.projectionMatrixInverse),ee.isPerspectiveCamera)ee.fov=lo*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1}this.getCamera=function(){return G},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(ee){if(o=ee,u!==null)u.fixedFoveation=ee;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=ee},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(G)},this.getCameraTexture=function(ee){return g[ee]};let j=null;function Re(ee,ae){if(c=ae.getViewerPose(l||r),f=ae,c!==null){let Le=c.views;if(d!==null)e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v);let ze=!1;if(Le.length!==G.cameras.length)G.cameras.length=0,ze=!0;for(let et=0;et<Le.length;et++){let Ve=Le[et],dt=null;if(d!==null)dt=d.getViewport(Ve);else{let le=h.getViewSubImage(u,Ve);if(dt=le.viewport,et===0)e.setRenderTargetTextures(v,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(v)}let ie=P[et];if(ie===void 0)ie=new Ln,ie.layers.enable(et),ie.viewport=new Ht,P[et]=ie;if(ie.matrix.fromArray(Ve.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Ve.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(dt.x,dt.y,dt.width,dt.height),et===0)G.matrix.copy(ie.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale);if(ze===!0)G.cameras.push(ie)}let Be=i.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let et=h.getDepthInformation(Le[0]);if(et&&et.isValid&&et.texture)x.init(et,i.renderState)}if(Be&&Be.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let et=0;et<Le.length;et++){let Ve=Le[et].camera;if(Ve){let dt=g[Ve];if(!dt)dt=new Do,g[Ve]=dt;let ie=h.getCameraImage(Ve);dt.sourceTexture=ie}}}}for(let Le=0;Le<M.length;Le++){let ze=T[Le],Be=M[Le];if(ze!==null&&Be!==void 0)Be.update(ze,ae,l||r)}if(j)j(ee,ae);if(ae.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ae});f=null}let we=new w0;we.setAnimationLoop(Re),this.setAnimationLoop=function(ee){j=ee},this.dispose=function(){}}}var iy=new Ct,G0=new Je;G0.set(-1,0,0,0,1,0,0,0,1);function sy(e,t){function n(g,p){if(g.matrixAutoUpdate===!0)g.updateMatrix();p.value.copy(g.matrix)}function i(g,p){if(p.color.getRGB(g.fogColor.value,Rh(e)),p.isFog)g.fogNear.value=p.near,g.fogFar.value=p.far;else if(p.isFogExp2)g.fogDensity.value=p.density}function s(g,p,w,v,M){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(g,p);else if(p.isMeshLambertMaterial){if(r(g,p),p.envMap)g.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(g,p),u(g,p);else if(p.isMeshPhongMaterial){if(r(g,p),h(g,p),p.envMap)g.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(g,p),d(g,p),p.isMeshPhysicalMaterial)f(g,p,M)}else if(p.isMeshMatcapMaterial)r(g,p),_(g,p);else if(p.isMeshDepthMaterial)r(g,p);else if(p.isMeshDistanceMaterial)r(g,p),x(g,p);else if(p.isMeshNormalMaterial)r(g,p);else if(p.isLineBasicMaterial){if(a(g,p),p.isLineDashedMaterial)o(g,p)}else if(p.isPointsMaterial)l(g,p,w,v);else if(p.isSpriteMaterial)c(g,p);else if(p.isShadowMaterial)g.color.value.copy(p.color),g.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(g,p){if(g.opacity.value=p.opacity,p.color)g.diffuse.value.copy(p.color);if(p.emissive)g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)g.map.value=p.map,n(p.map,g.mapTransform);if(p.alphaMap)g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform);if(p.bumpMap){if(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pn)g.bumpScale.value*=-1}if(p.normalMap){if(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pn)g.normalScale.value.negate()}if(p.displacementMap)g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias;if(p.emissiveMap)g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform);if(p.specularMap)g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform);if(p.alphaTest>0)g.alphaTest.value=p.alphaTest;let w=t.get(p),{envMap:v,envMapRotation:M}=w;if(v){if(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(G0);g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio}if(p.lightMap)g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform);if(p.aoMap)g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform)}function a(g,p){if(g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map)g.map.value=p.map,n(p.map,g.mapTransform)}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,v){if(g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=v*.5,p.map)g.map.value=p.map,n(p.map,g.uvTransform);if(p.alphaMap)g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform);if(p.alphaTest>0)g.alphaTest.value=p.alphaTest}function c(g,p){if(g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map)g.map.value=p.map,n(p.map,g.mapTransform);if(p.alphaMap)g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform);if(p.alphaTest>0)g.alphaTest.value=p.alphaTest}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){if(p.gradientMap)g.gradientMap.value=p.gradientMap}function d(g,p){if(g.metalness.value=p.metalness,p.metalnessMap)g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=p.roughness,p.roughnessMap)g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform);if(p.envMap)g.envMapIntensity.value=p.envMapIntensity}function f(g,p,w){if(g.ior.value=p.ior,p.diffuseRoughness>0){if(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(p.sheen>0){if(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform);if(p.sheenRoughnessMap)g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform);if(p.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pn)g.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)g.dispersion.value=p.dispersion;if(p.retroreflectivity>0)g.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform);if(p.iridescenceThicknessMap)g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(p.transmission>0){if(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap)g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=p.thickness,p.thicknessMap)g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap)g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform);if(p.specularIntensityMap)g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform)}function _(g,p){if(p.matcap)g.matcap.value=p.matcap}function x(g,p){let w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ry(e,t,n,i){let s={},r={};function a(w,v){let M=v.program;i.uniformBlockBinding(w,M,s[w.id])}function o(w,v){let M=s[w.id];if(M===void 0)_(w),M=l(w),s[w.id]=M,w.addEventListener("dispose",g);let T=v.program;i.updateUBOMapping(w,T);let E=t.render.frame;if(r[w.id]!==E)c(w),r[w.id]=E}function l(w){let v=e.createBuffer(),{__size:M,usage:T}=w;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,M,T),e.bindBuffer(e.UNIFORM_BUFFER,null),v}function c(w){let v=s[w.id],{uniforms:M,__cache:T}=w;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let E=0,m=M.length;E<m;E++){let S=M[E];if(Array.isArray(S))for(let C=0,F=S.length;C<F;C++)h(S[C],E,C,T);else h(S,E,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(w,v,M,T){if(d(w,v,M,T)===!0){let{__offset:E,value:m}=w;if(Array.isArray(m)){let S=0;for(let C=0;C<m.length;C++){let F=m[C],P=x(F,!0);u(F,w.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,w.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,w.__data)}}function u(w,v,M){if(typeof w==="number"||typeof w==="boolean")v[M]=w;else if(w.isMatrix3)v[M]=w.elements[0],v[M+1]=w.elements[1],v[M+2]=w.elements[2],v[M+3]=0,v[M+4]=w.elements[3],v[M+5]=w.elements[4],v[M+6]=w.elements[5],v[M+7]=0,v[M+8]=w.elements[6],v[M+9]=w.elements[7],v[M+10]=w.elements[8],v[M+11]=0;else if(ArrayBuffer.isView(w))v.set(w.subarray(0,v.length-M),M);else w.toArray(v,M)}function d(w,v,M,T){let E=w.value,m=v+"_"+M;if(Array.isArray(E)){if(T[m]===void 0)T[m]=[];let S=T[m],C=!1;for(let F=0;F<E.length;F++)if(f(E[F],S,F)===!0)C=!0;return C}return f(E,T,m)}function f(w,v,M){if(v[M]===void 0){if(typeof w==="number"||typeof w==="boolean")v[M]=w;else if(ArrayBuffer.isView(w))v[M]=w.slice();else v[M]=w.clone();return!0}else{let T=v[M];if(typeof w==="number"||typeof w==="boolean"){if(T!==w)return v[M]=w,!0}else if(ArrayBuffer.isView(w))return!0;else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function _(w){let v=w.uniforms,M=0,T=16;for(let m=0,S=v.length;m<S;m++){let C=Array.isArray(v[m])?v[m]:[v[m]];for(let F=0,P=C.length;F<P;F++){let G=C[F],L=Array.isArray(G.value)?G.value:[G.value],D=Array.isArray(v[m])||Array.isArray(G.value),H=M;for(let B=0,Q=L.length;B<Q;B++){let q=L[B],j=x(q,D),Re=M%T,we=Re%j.boundary,ee=Re+we;if(M+=we,ee!==0&&T-ee<j.storage)M+=T-ee;if(B===0)H=M;M+=j.storage}let Z=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new Z((M-H)/Float32Array.BYTES_PER_ELEMENT),G.__offset=H}}let E=M%T;if(E>0)M+=T-E;return w.__size=M,w.__cache={},this}function x(w,v){let M={boundary:0,storage:0};if(typeof w==="number"||typeof w==="boolean")M.boundary=4,M.storage=4;else if(w.isVector2)M.boundary=8,M.storage=8;else if(w.isVector3||w.isColor)M.boundary=16,M.storage=12;else if(w.isVector4)M.boundary=16,M.storage=16;else if(w.isMatrix3)M.boundary=16,M.storage=48;else if(w.isMatrix4)M.boundary=16,M.storage=64;else if(w.isTexture)Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(w))M.boundary=16,M.storage=w.byteLength;else Ze("WebGLRenderer: Unsupported uniform value type.",w);if(v===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function g(w){let v=w.target;v.removeEventListener("dispose",g),e.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let w in s)e.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:p}}var ay=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function oy(){if(_i===null)_i=new Co(ay,16,16,Rs,gi),_i.name="DFG_LUT",_i.minFilter=$n,_i.magFilter=$n,_i.wrapS=fo,_i.wrapT=fo,_i.generateMipmaps=!1,_i.needsUpdate=!0;return _i}class jo{constructor(e={}){let{canvas:t=Hf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=oi}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let _=d,x=new Set([Pc,Lc,Ic]),g=new Set([oi,Yi,sa,As,Cc,Rc]),p=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,T=null,E=[],m=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,P=null,G=null,L=null,D=null;this._outputColorSpace=Ls;let H=0,Z=0,B=null,Q=-1,q=null,j=new Ht,Re=new Ht,we=null,ee=new tt(0),ae=0,{width:Le,height:ze}=t,Be=1,Te=null,pt=null,et=new Ht(0,0,Le,ze),Ve=new Ht(0,0,Le,ze),dt=!1,ie=new Ss,le=new Io,ue=!1,Ee=!1,Ae=new Ct,ke=new O,Fe=new Ht,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function gt(){return B===null?Be:1}let U=n;function nn(b,N){return t.getContext(b,N)}let je,Kt,me,wt,We,Ye,sn,A,y,z,re,te,he,ge,Y,K,fe,He,R,J,se,oe,ve;try{let b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Zd}`);if(t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),U===null){if(U=nn("webgl2",b),U===null)if(nn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(b){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Xe("WebGLRenderer: "+b.message),b}function be(){if(je=new xx(U),je.init(),se=new ey(U,je),Kt=new ox(U,je,e,se),me=new jv(U,je),Kt.reversedDepthBuffer&&u)me.buffers.depth.setReversed(!0);G=U.createFramebuffer(),L=U.createFramebuffer(),D=U.createFramebuffer(),wt=new Mx(U),We=new Bv,Ye=new Qv(U,je,me,We,Kt,se,wt),sn=new _x(C),A=new yg(U),oe=new rx(U,A),y=new vx(U,A,wt,oe),z=new Sx(U,y,A,oe,wt),He=new bx(U,Kt,Ye),Y=new lx(We),re=new Ov(C,sn,je,Kt,oe,Y),te=new sy(C,We),he=new kv,ge=new Zv(je),fe=new sx(C,sn,me,z,f,o),K=new Kv(C,z,Kt),ve=new ry(U,wt,Kt,me),R=new ax(U,je,wt),J=new yx(U,je,wt),wt.programs=re.programs,C.capabilities=Kt,C.extensions=je,C.properties=We,C.renderLists=he,C.shadowMap=K,C.state=me,C.info=wt}if(_!==oi)S=new Tx(_,t.width,t.height,a,i,s);let Ce=new H0(C,U);this.xr=Ce,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=je.get("WEBGL_lose_context");if(b)b.loseContext()},this.forceContextRestore=function(){let b=je.get("WEBGL_lose_context");if(b)b.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(b){if(b===void 0||b===Be)return;Be=b,this.setSize(Le,ze,!1)},this.getSize=function(b){return b.set(Le,ze)},this.setSize=function(b,N,W=!0){if(Ce.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Le=b,ze=N,t.width=Math.floor(b*Be),t.height=Math.floor(N*Be),W===!0)t.style.width=b+"px",t.style.height=N+"px";if(S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Le*Be,ze*Be).floor()},this.setDrawingBufferSize=function(b,N,W){if(Le=b,ze=N,Be=W,t.width=Math.floor(b*W),t.height=Math.floor(N*W),S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,b,N)},this.setEffects=function(b){if(_===oi){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(j)},this.getViewport=function(b){return b.copy(et)},this.setViewport=function(b,N,W,k){if(b.isVector4)et.set(b.x,b.y,b.z,b.w);else et.set(b,N,W,k);me.viewport(j.copy(et).multiplyScalar(gt()).round())},this.getScissor=function(b){return b.copy(Ve)},this.setScissor=function(b,N,W,k){if(b.isVector4)Ve.set(b.x,b.y,b.z,b.w);else Ve.set(b,N,W,k);me.scissor(Re.copy(Ve).multiplyScalar(gt()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(b){me.setScissorTest(dt=b)},this.setOpaqueSort=function(b){Te=b},this.setTransparentSort=function(b){pt=b},this.getClearColor=function(b){return b.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,W=!0){let k=0;if(b){let V=!1;if(B!==null){let _e=B.texture.format;V=x.has(_e)}if(V){let _e=B.texture.type,Pe=g.has(_e),xe=fe.getClearColor(),Se=fe.getClearAlpha(),{r:Ge,g:qe,b:ct}=xe;if(Pe)p[0]=Ge,p[1]=qe,p[2]=ct,p[3]=Se,U.clearBufferuiv(U.COLOR,0,p);else w[0]=Ge,w[1]=qe,w[2]=ct,w[3]=Se,U.clearBufferiv(U.COLOR,0,w)}else k|=U.COLOR_BUFFER_BIT}if(N)k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(W)k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(k!==0)U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),P=b},this.dispose=function(){if(t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),S!==null)S.dispose();fe.dispose(),he.dispose(),ge.dispose(),Ye.dispose(),We.dispose(),sn.dispose(),z.dispose(),y.dispose(),oe.dispose(),ve.dispose(),re.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",ed),Ce.removeEventListener("sessionend",td),ps.stop()};function de(b){b.preventDefault(),_h("WebGLRenderer: Context Lost."),F=!0}function Qe(){_h("WebGLRenderer: Context Restored."),F=!1;let b=wt.autoReset,N=K.enabled,W=K.autoUpdate,k=K.needsUpdate,V=K.type;be(),wt.autoReset=b,K.enabled=N,K.autoUpdate=W,K.needsUpdate=k,K.type=V}function Ue(b){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ye(b){let N=b.target;N.removeEventListener("dispose",ye),st(N)}function st(b){jt(b),We.remove(b)}function jt(b){let N=We.get(b).programs;if(N!==void 0){if(N.forEach(function(W){re.releaseProgram(W)}),b.isShaderMaterial||b.isNodeMaterial)re.releaseShaderCache(b)}}this.renderBufferDirect=function(b,N,W,k,V,_e){if(N===null)N=at;let Pe=V.isMesh&&V.matrixWorld.determinantAffine()<0,xe=im(b,N,W,k,V);me.setMaterial(k,Pe);let Se=W.index,Ge=1;if(k.wireframe===!0){if(Se=y.getWireframeAttribute(W),Se===void 0)return;Ge=2}let qe=W.drawRange,ct=W.attributes.position,Ne=qe.start*Ge,ot=(qe.start+qe.count)*Ge;if(_e!==null)Ne=Math.max(Ne,_e.start*Ge),ot=Math.min(ot,(_e.start+_e.count)*Ge);if(Se!==null)Ne=Math.max(Ne,0),ot=Math.min(ot,Se.count);else if(ct!==void 0&&ct!==null)Ne=Math.max(Ne,0),ot=Math.min(ot,ct.count);let qt=ot-Ne;if(qt<0||qt===1/0)return;oe.setup(V,k,xe,W,Se);let Ot,Lt=R;if(Se!==null)Ot=A.get(Se),Lt=J,Lt.setIndex(Ot);if(V.isMesh)if(k.wireframe===!0)me.setLineWidth(k.wireframeLinewidth*gt()),Lt.setMode(U.LINES);else Lt.setMode(U.TRIANGLES);else if(V.isLine){let gn=k.linewidth;if(gn===void 0)gn=1;if(me.setLineWidth(gn*gt()),V.isLineSegments)Lt.setMode(U.LINES);else if(V.isLineLoop)Lt.setMode(U.LINE_LOOP);else Lt.setMode(U.LINE_STRIP)}else if(V.isPoints)Lt.setMode(U.POINTS);else if(V.isSprite)Lt.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(!je.get("WEBGL_multi_draw")){let{_multiDrawStarts:gn,_multiDrawCounts:De,_multiDrawCount:An}=V,_t=Se?A.get(Se).bytesPerElement:1,ms=We.get(k).currentProgram.getUniforms();for(let _n=0;_n<An;_n++)ms.setValue(U,"_gl_DrawID",_n),Lt.render(gn[_n]/_t,De[_n])}else Lt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)Lt.renderInstances(Ne,qt,V.count);else if(W.isInstancedBufferGeometry){let gn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,De=Math.min(W.instanceCount,gn);Lt.renderInstances(Ne,qt,De)}else Lt.render(Ne,qt)};function Zn(b,N,W,k){if(P!==null&&b.isNodeMaterial)P.setObject(k,b);if(ue===!0)Y.setState(b,W,!1);if(b.transparent===!0&&b.side===mn&&b.forceSinglePass===!1)b.side=Pn,b.needsUpdate=!0,zr(b,N,k),b.side=vr,b.needsUpdate=!0,zr(b,N,k),b.side=mn;else zr(b,N,k)}this.compile=function(b,N,W=null){if(W===null)W=b;if(P!==null)P.renderStart(b,N,W);if(T=ge.get(W),T.init(N),m.push(T),W.traverseVisible(function(V){if(V.isLight&&V.layers.test(N.layers)){if(T.pushLight(V),V.castShadow)T.pushShadow(V)}}),b!==W)b.traverseVisible(function(V){if(V.isLight&&V.layers.test(N.layers)){if(T.pushLight(V),V.castShadow)T.pushShadow(V)}});if(T.setupLights(),P!==null)P.updateLights(T.state.lightsArray);if(Ee=this.localClippingEnabled,ue=Y.init(this.clippingPlanes,Ee),ue===!0)Y.setGlobalState(this.clippingPlanes,N);if(P!==null)K.render(T.state.shadowsArray,W,N);let k=new Set;if(b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _e=V.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let xe=_e[Pe];Zn(xe,W,N,V),k.add(xe)}else Zn(_e,W,N,V),k.add(_e)}),T=m.pop(),P!==null)P.renderEnd();return k},this.compileAsync=function(b,N,W=null){let k=this.compile(b,N,W);return new Promise((V)=>{function _e(){if(k.forEach(function(Pe){let Se=We.get(Pe).currentProgram;if(Se===void 0||Se.isReady())k.delete(Pe)}),k.size===0){V(b);return}setTimeout(_e,10)}if(je.get("KHR_parallel_shader_compile")!==null)_e();else setTimeout(_e,10)})};let Rl=null;function tm(b){if(Rl)Rl(b)}function ed(){ps.stop()}function td(){ps.start()}let ps=new w0;if(ps.setAnimationLoop(tm),typeof self<"u")ps.setContext(self);this.setAnimationLoop=function(b){Rl=b,Ce.setAnimationLoop(b),b===null?ps.stop():ps.start()},Ce.addEventListener("sessionstart",ed),Ce.addEventListener("sessionend",td),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(P!==null)P.renderStart(b,N);let W=Ce.enabled===!0&&Ce.isPresenting===!0,k=S!==null&&(B===null||W)&&S.begin(C,B);if(b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(N.parent===null&&N.matrixWorldAutoUpdate===!0)N.updateMatrixWorld();if(Ce.enabled===!0&&Ce.isPresenting===!0&&(S===null||S.isCompositing()===!1)){if(Ce.cameraAutoUpdate===!0)Ce.updateCamera(N);N=Ce.getCamera()}if(b.isScene===!0)b.onBeforeRender(C,b,N,B);if(T=ge.get(b,m.length),T.init(N),T.state.textureUnits=Ye.getTextureUnits(),m.push(T),Ae.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera)le.setFromArrayCamera(N);else ie.setFromProjectionMatrix(Ae,gh,N.reversedDepth);if(Ee=this.localClippingEnabled,ue=Y.init(this.clippingPlanes,Ee),M=he.get(b,E.length),M.init(),E.push(M),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Pe=C.xr.getDepthSensingMesh();if(Pe!==null)Il(Pe,N,-1/0,C.sortObjects)}if(Il(b,N,0,C.sortObjects),M.finish(),P!==null)P.updateLights(T.state.lightsArray);if(C.sortObjects===!0)M.sort(Te,pt);if(it=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,it)fe.addToRenderList(M,b);if(this.info.autoReset===!0)this.info.reset();if(ue===!0)Y.beginShadows();let V=T.state.shadowsArray;if(K.render(V,b,N),ue===!0)Y.endShadows();if((k&&S.hasRenderPass())===!1){let Pe=M.opaque,xe=M.transmissive;if(T.setupLights(),N.isArrayCamera){let Se=N.cameras;if(xe.length>0)for(let Ge=0,qe=Se.length;Ge<qe;Ge++){let ct=Se[Ge];id(Pe,xe,b,ct)}if(it)fe.render(b);for(let Ge=0,qe=Se.length;Ge<qe;Ge++){let ct=Se[Ge];nd(M,b,ct,ct.viewport)}}else{if(xe.length>0)id(Pe,xe,b,N);if(it)fe.render(b);nd(M,b,N)}}if(B!==null&&Z===0)Ye.updateMultisampleRenderTarget(B),Ye.updateRenderTargetMipmap(B);if(k)S.end(C);if(b.isScene===!0)b.onAfterRender(C,b,N);if(oe.resetDefaultState(),Q=-1,q=null,m.pop(),m.length>0){if(T=m[m.length-1],Ye.setTextureUnits(T.state.textureUnits),ue===!0)Y.setGlobalState(C.clippingPlanes,T.state.camera)}else T=null;if(E.pop(),E.length>0)M=E[E.length-1];else M=null;if(P!==null)P.renderEnd()};function Il(b,N,W,k){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD){if(b.autoUpdate===!0)b.update(N)}else if(b.isLight){if(T.pushLight(b),b.castShadow)T.pushShadow(b)}else if(b.isSprite){let Pe=N.isArrayCamera?le:ie;if(!b.frustumCulled||b.intersectsFrustum(Pe)){if(k)Fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ae);let xe=z.update(b),Se=b.material;if(Se.visible)M.push(b,xe,Se,W,Fe.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let Pe=N.isArrayCamera?le:ie;if(!b.frustumCulled||b.intersectsFrustum(Pe)){let xe=z.update(b),Se=b.material;if(k){if(b.boundingSphere!==void 0){if(b.boundingSphere===null)b.computeBoundingSphere();Fe.copy(b.boundingSphere.center)}else{if(xe.boundingSphere===null)xe.computeBoundingSphere();Fe.copy(xe.boundingSphere.center)}Fe.applyMatrix4(b.matrixWorld).applyMatrix4(Ae)}if(Array.isArray(Se)){let Ge=xe.groups;for(let qe=0,ct=Ge.length;qe<ct;qe++){let Ne=Ge[qe],ot=Se[Ne.materialIndex];if(ot&&ot.visible)M.push(b,xe,ot,W,Fe.z,Ne,N)}}else if(Se.visible)M.push(b,xe,Se,W,Fe.z,null,N)}}}let _e=b.children;for(let Pe=0,xe=_e.length;Pe<xe;Pe++)Il(_e[Pe],N,W,k)}function nd(b,N,W,k){let{opaque:V,transmissive:_e,transparent:Pe}=b;if(T.setupLightsView(W),ue===!0)Y.setGlobalState(C.clippingPlanes,W);if(k)me.viewport(j.copy(k));if(V.length>0)Ra(V,N,W);if(_e.length>0)Ra(_e,N,W);if(Pe.length>0)Ra(Pe,N,W);me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function id(b,N,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Ne=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new Yn(1,1,{generateMipmaps:!0,type:Ne?gi:oi,minFilter:Mr,samples:Math.max(4,Kt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let _e=T.state.transmissionRenderTarget[k.id],Pe=k.viewport||j;_e.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);let xe=C.getRenderTarget(),Se=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();if(C.setRenderTarget(_e),C.getClearColor(ee),ae=C.getClearAlpha(),ae<1)C.setClearColor(16777215,.5);if(C.clear(),it)fe.render(W);let qe=C.toneMapping;C.toneMapping=pi;let ct=k.viewport;if(k.viewport!==void 0)k.viewport=void 0;if(T.setupLightsView(k),ue===!0)Y.setGlobalState(C.clippingPlanes,k);if(Ra(b,W,k),Ye.updateMultisampleRenderTarget(_e),Ye.updateRenderTargetMipmap(_e),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ot=0,qt=N.length;ot<qt;ot++){let Ot=N[ot],{object:Lt,geometry:gn,material:De,group:An}=Ot;if(De.side===mn&&Lt.layers.test(k.layers)){let _t=De.side;De.side=Pn,De.needsUpdate=!0,sd(Lt,W,k,gn,De,An),De.side=_t,De.needsUpdate=!0,Ne=!0}}if(Ne===!0)Ye.updateMultisampleRenderTarget(_e),Ye.updateRenderTargetMipmap(_e)}if(C.setRenderTarget(xe,Se,Ge),C.setClearColor(ee,ae),ct!==void 0)k.viewport=ct;C.toneMapping=qe}function Ra(b,N,W){let k=N.isScene===!0?N.overrideMaterial:null;for(let V=0,_e=b.length;V<_e;V++){let Pe=b[V],{object:xe,geometry:Se,group:Ge}=Pe,qe=Pe.material;if(qe.allowOverride===!0&&k!==null)qe=k;if(xe.layers.test(W.layers))sd(xe,N,W,Se,qe,Ge)}}function sd(b,N,W,k,V,_e){if(P!==null&&V.isNodeMaterial)P.setObject(b,V);if(b.onBeforeRender(C,N,W,k,V,_e),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(C,N,W,k,b,_e),V.transparent===!0&&V.side===mn&&V.forceSinglePass===!1)V.side=Pn,V.needsUpdate=!0,C.renderBufferDirect(W,N,k,V,b,_e),V.side=vr,V.needsUpdate=!0,C.renderBufferDirect(W,N,k,V,b,_e),V.side=mn;else C.renderBufferDirect(W,N,k,V,b,_e);b.onAfterRender(C,N,W,k,V,_e)}function rd(b){let N=0;for(let W of b)if(W.texture!==null)N++;return N}function zr(b,N,W){if(N.isScene!==!0)N=at;let k=We.get(b),V=T.state.lights,_e=T.state.shadowsArray,Pe=V.state.version,xe=re.getParameters(b,V.state,_e,N,W,T.state.lightProbeGridArray),Se=re.getProgramCacheKey(xe),Ge=k.programs;k.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;if(k.envMap=sn.get(b.envMap||k.environment,qe),k.envMapRotation=k.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ge===void 0)b.addEventListener("dispose",ye),Ge=new Map,k.programs=Ge,k.programVariants=new Map;let ct=Ge.get(Se);if(ct!==void 0){if(k.currentProgram===ct&&k.lightsStateVersion===Pe)return od(b,xe),ct}else{if(xe.uniforms=re.getUniforms(b),P!==null&&b.isNodeMaterial)P.build(b,W,xe);b.onBeforeCompile(xe,C),ct=re.acquireProgram(xe,Se),Ge.set(Se,ct),k.uniforms=xe.uniforms}let Ne=k.uniforms;if(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)Ne.clippingPlanes=Y.uniform;if(od(b,xe),k.needsLights=rm(b),k.lightsStateVersion=Pe,k.needsLights)Ne.ambientLightColor.value=V.state.ambient,Ne.sunLights.value=V.state.sun,Ne.sunLightShadows.value=V.state.sunShadow,Ne.directionalLights.value=V.state.directional,Ne.directionalLightShadows.value=V.state.directionalShadow,Ne.spotLights.value=V.state.spot,Ne.spotLightShadows.value=V.state.spotShadow,Ne.rectAreaLights.value=V.state.rectArea,Ne.ltc_1.value=V.state.rectAreaLTC1,Ne.ltc_2.value=V.state.rectAreaLTC2,Ne.pointLights.value=V.state.point,Ne.pointLightShadows.value=V.state.pointShadow,Ne.hemisphereLights.value=V.state.hemi,Ne.sunShadowMatrix.value=V.state.sunShadowMatrix,Ne.sunShadowCascade.value=V.state.sunShadowCascade,Ne.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ne.spotLightMatrix.value=V.state.spotLightMatrix,Ne.spotLightMap.value=V.state.spotLightMap,Ne.pointShadowMatrix.value=V.state.pointShadowMatrix;return k.numLightProbeGrids=rd(T.state.lightProbeGridArray),k.currentProgram=ct,k.uniformsList=null,ct}function nm(b,N,W,k,V){let _e=We.get(b),Pe=_e.currentProgram.id+","+k+","+V,xe=_e.programVariants.get(Pe);if(xe===void 0)xe=zr(b,N,W),_e.programVariants.set(Pe,xe);else _e.currentProgram=xe,_e.uniformsList=null,_e.outputColorSpace=k,_e.toneMapping=V;return xe}function ad(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=fa.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function od(b,N){let W=We.get(b);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function im(b,N,W,k,V){if(N.isScene!==!0)N=at;Ye.resetTextureUnits();let _e=N.fog,Pe=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,xe=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ht.workingColorSpace,Se=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ge=sn.get(k.envMap||Pe,Se),qe=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ct=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ne=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,qt=!!W.morphAttributes.color,Ot=pi;if(k.toneMapped){if(B===null||B.isXRRenderTarget===!0)Ot=C.toneMapping}let Lt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,gn=Lt!==void 0?Lt.length:0,De=We.get(k),An=T.state.lights;if(ue===!0){if(Ee===!0||b!==q){let kt=b===q&&k.id===Q;Y.setState(k,b,kt)}}let _t=!1,ms=!1;if(k.version===De.__version){if(De.needsLights&&De.lightsStateVersion!==An.state.version)_t=!0;else if(V.isBatchedMesh&&De.batching===!1)_t=!0;else if(!V.isBatchedMesh&&De.batching===!0)_t=!0;else if(V.isBatchedMesh&&De.batchingColor===!0&&V._colorsTexture===null)_t=!0;else if(V.isBatchedMesh&&De.batchingColor===!1&&V._colorsTexture!==null)_t=!0;else if(V.isInstancedMesh&&De.instancing===!1)_t=!0;else if(!V.isInstancedMesh&&De.instancing===!0)_t=!0;else if(V.isSkinnedMesh&&De.skinning===!1)_t=!0;else if(!V.isSkinnedMesh&&De.skinning===!0)_t=!0;else if(V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null)_t=!0;else if(V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null)_t=!0;else if(V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null)_t=!0;else if(V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null)_t=!0;else if(De.envMap!==Ge)_t=!0;else if(k.fog===!0&&De.fog!==_e)_t=!0;else if(De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Y.numPlanes||De.numIntersection!==Y.numIntersection))_t=!0;else if(De.vertexAlphas!==qe)_t=!0;else if(De.vertexTangents!==ct)_t=!0;else if(De.morphTargets!==Ne)_t=!0;else if(De.morphNormals!==ot)_t=!0;else if(De.morphColors!==qt)_t=!0;else if(De.morphTargetsCount!==gn)_t=!0;else if(De.numLightProbeGrids!==rd(T.state.lightProbeGridArray))_t=!0;else if(De.outputColorSpace!==xe||De.toneMapping!==Ot)ms=!0}else _t=!0,De.__version=k.version;let _n=De.currentProgram;if(_t===!0||ms===!0){if(_n=ms===!0?nm(k,N,V,xe,Ot):zr(k,N,V),P&&k.isNodeMaterial)P.onUpdateProgram(k,_n,De)}let Ia=!1,Gi=!1,gs=!1,mt=_n.getUniforms(),hn=De.uniforms;if(me.useProgram(_n.program))Ia=!0,Gi=!0,gs=!0;if(k.id!==Q)Q=k.id,Gi=!0;if(Ia||q!==b){if(me.buffers.depth.getReversed()&&b.reversedDepth!==!0)b._reversedDepth=!0,b.updateProjectionMatrix();mt.setValue(U,"projectionMatrix",b.projectionMatrix),mt.setValue(U,"viewMatrix",b.matrixWorldInverse);let rn=mt.map.cameraPosition;if(rn!==void 0)rn.setValue(U,ke.setFromMatrixPosition(b.matrixWorld));if(Kt.logarithmicDepthBuffer)mt.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2));if(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)mt.setValue(U,"isOrthographic",b.isOrthographicCamera===!0);if(q!==b)q=b,Gi=!0,gs=!0}if(De.needsLights){if(An.state.sunShadowMap.length>0)mt.setValue(U,"sunShadowMap",An.state.sunShadowMap,Ye);if(An.state.directionalShadowMap.length>0)mt.setValue(U,"directionalShadowMap",An.state.directionalShadowMap,Ye);if(An.state.spotShadowMap.length>0)mt.setValue(U,"spotShadowMap",An.state.spotShadowMap,Ye);if(An.state.pointShadowMap.length>0)mt.setValue(U,"pointShadowMap",An.state.pointShadowMap,Ye)}if(V.isSkinnedMesh){mt.setOptional(U,V,"bindMatrix"),mt.setOptional(U,V,"bindMatrixInverse");let kt=V.skeleton;if(kt){if(kt.boneTexture===null)kt.computeBoneTexture();mt.setValue(U,"boneTexture",kt.boneTexture,Ye)}}if(V.isBatchedMesh){if(mt.setOptional(U,V,"batchingTexture"),mt.setValue(U,"batchingTexture",V._matricesTexture,Ye),mt.setOptional(U,V,"batchingIdTexture"),mt.setValue(U,"batchingIdTexture",V._indirectTexture,Ye),mt.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null)mt.setValue(U,"batchingColorTexture",V._colorsTexture,Ye)}let ti=W.morphAttributes;if(ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)He.update(V,W,_n);if(Gi||De.receiveShadow!==V.receiveShadow)De.receiveShadow=V.receiveShadow,mt.setValue(U,"receiveShadow",V.receiveShadow);if((k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null)hn.envMapIntensity.value=N.environmentIntensity;if(hn.dfgLUT!==void 0)hn.dfgLUT.value=oy();if(Gi){if(mt.setValue(U,"toneMappingExposure",C.toneMappingExposure),De.needsLights)sm(hn,gs);if(_e&&k.fog===!0)te.refreshFogUniforms(hn,_e);if(te.refreshMaterialUniforms(hn,k,Be,ze,T.state.transmissionRenderTarget[b.id]),De.needsLights&&De.numLightProbeGrids>0){let kt=v,rn=0;for(let ci of T.state.lightProbeGridArray){if(ci.texture===null)continue;kt.textures[rn]=ci.texture,kt.min[rn]=ci.boundingBox.min,kt.max[rn]=ci.boundingBox.max,kt.resolution[rn]=ci.resolution,kt.intensity[rn]=ci.intensity,rn++}for(let ci in kt)kt[ci].length=rn;hn.probesSH.value=kt.textures,hn.probesMin.value=kt.min,hn.probesMax.value=kt.max,hn.probesResolution.value=kt.resolution,hn.probesIntensity.value=kt.intensity}fa.upload(U,ad(De),hn,Ye)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0)fa.upload(U,ad(De),hn,Ye),k.uniformsNeedUpdate=!1;if(k.isSpriteMaterial)mt.setValue(U,"center",V.center);if(mt.setValue(U,"modelViewMatrix",V.modelViewMatrix),mt.setValue(U,"normalMatrix",V.normalMatrix),mt.setValue(U,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let kt=k.uniformsGroups;for(let rn=0,ci=kt.length;rn<ci;rn++){let cd=kt[rn];ve.update(cd,_n),ve.bind(cd,_n)}}return _n}function sm(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function rm(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(b,N,W){let k=We.get(b);if(k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1)k.__useRenderToTexture=!1;We.get(b.texture).__webglTexture=N,We.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let W=We.get(b);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,W=0){B=b,H=N,Z=W;let k=null,V=!1,_e=!1;if(b){let xe=We.get(b);if(xe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(U.FRAMEBUFFER,xe.__webglFramebuffer),j.copy(b.viewport),Re.copy(b.scissor),we=b.scissorTest,me.viewport(j),me.scissor(Re),me.setScissorTest(we),Q=-1;return}else if(xe.__webglFramebuffer===void 0)Ye.setupRenderTarget(b);else if(xe.__hasExternalTextures)Ye.rebindTextures(b,We.get(b.texture).__webglTexture,We.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let qe=b.depthTexture;if(xe.__boundDepthTexture!==qe){if(qe!==null&&We.has(qe)&&(b.width!==qe.image.width||b.height!==qe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(b)}}let Se=b.texture;if(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)_e=!0;let Ge=We.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget){if(Array.isArray(Ge[N]))k=Ge[N][W];else k=Ge[N];V=!0}else if(b.samples>0&&Ye.useMultisampledRTT(b)===!1)k=We.get(b).__webglMultisampledFramebuffer;else if(Array.isArray(Ge))k=Ge[W];else k=Ge;j.copy(b.viewport),Re.copy(b.scissor),we=b.scissorTest}else j.copy(et).multiplyScalar(Be).round(),Re.copy(Ve).multiplyScalar(Be).round(),we=dt;if(W!==0)k=G;if(me.bindFramebuffer(U.FRAMEBUFFER,k))me.drawBuffers(b,k);if(me.viewport(j),me.scissor(Re),me.setScissorTest(we),V){let xe=We.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,W)}else if(_e){let xe=N;for(let Se=0;Se<b.textures.length;Se++){let Ge=We.get(b.textures[Se]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Se,Ge.__webglTexture,W,xe)}}else if(b!==null&&W!==0){let xe=We.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,W)}Q=-1};function ld(b){let N=We.get(b);if(N.__readFormat!==b.format||N.__readType!==b.type)N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=Kt.textureFormatReadable(b.format),N.__typeReadable=Kt.textureTypeReadable(b.type);return N}if(this.readRenderTargetPixels=function(b,N,W,k,V,_e,Pe,xe=0){if(!(b&&b.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=We.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0)Se=Se[Pe];if(Array.isArray(Se))Se=Se[0];if(Se){let Ge=me.getBoundFramebuffer(U.READ_FRAMEBUFFER);me.bindFramebuffer(U.READ_FRAMEBUFFER,Se);try{let qe=b.textures[xe],{format:ct,type:Ne}=qe;if(b.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+xe);let ot=ld(qe);if(ot.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(N>=0&&N<=b.width-k&&(W>=0&&W<=b.height-V))U.readPixels(N,W,k,V,se.convert(ct),se.convert(Ne),_e)}finally{me.bindFramebuffer(U.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,N,W,k,V,_e,Pe,xe=0){if(!(b&&b.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=We.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0)Se=Se[Pe];if(Array.isArray(Se))Se=Se[0];if(Se)if(N>=0&&N<=b.width-k&&(W>=0&&W<=b.height-V)){let Ge=me.getBoundFramebuffer(U.READ_FRAMEBUFFER);me.bindFramebuffer(U.READ_FRAMEBUFFER,Se);let qe=b.textures[xe],{format:ct,type:Ne}=qe;if(b.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+xe);let ot=ld(qe);if(ot.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,qt),U.bufferData(U.PIXEL_PACK_BUFFER,_e.byteLength,U.STREAM_READ),U.readPixels(N,W,k,V,se.convert(ct),se.convert(Ne),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(U.READ_FRAMEBUFFER,Ge);let Ot=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Vf(U,Ot,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_e),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(qt),U.deleteSync(Ot),_e}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,W=0){let k=Math.pow(2,-W),V=Math.floor(b.image.width*k),_e=Math.floor(b.image.height*k),Pe=N!==null?N.x:0,xe=N!==null?N.y:0;Ye.setTexture2D(b,0),me.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Pe,xe,V,_e),me.unbindTexture()},this.copyTextureToTexture=function(b,N,W=null,k=null,V=0,_e=0){let Pe,xe,Se,Ge,qe,ct,Ne,ot,qt,Ot=b.isCompressedTexture?b.mipmaps[_e]:b.image;if(W!==null)Pe=W.max.x-W.min.x,xe=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Ge=W.min.x,qe=W.min.y,ct=W.isBox3?W.min.z:0;else{let mt=Math.pow(2,-V);if(Pe=Math.floor(b.width*mt),xe=Math.floor(b.height*mt),b.isDataArrayTexture)Se=Ot.depth;else if(b.isData3DTexture)Se=Math.floor(Ot.depth*mt);else Se=1;Ge=0,qe=0,ct=0}if(k!==null)Ne=k.x,ot=k.y,qt=k.z;else Ne=0,ot=0,qt=0;let Lt=se.convert(N.format),gn=se.convert(N.type),De;if(N.isData3DTexture)Ye.setTexture3D(N,0),De=U.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)Ye.setTexture2DArray(N,0),De=U.TEXTURE_2D_ARRAY;else Ye.setTexture2D(N,0),De=U.TEXTURE_2D;me.activeTexture(U.TEXTURE0),me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),me.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let An=me.getParameter(U.UNPACK_ROW_LENGTH),_t=me.getParameter(U.UNPACK_IMAGE_HEIGHT),ms=me.getParameter(U.UNPACK_SKIP_PIXELS),_n=me.getParameter(U.UNPACK_SKIP_ROWS),Ia=me.getParameter(U.UNPACK_SKIP_IMAGES);me.pixelStorei(U.UNPACK_ROW_LENGTH,Ot.width),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ot.height),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Ge),me.pixelStorei(U.UNPACK_SKIP_ROWS,qe),me.pixelStorei(U.UNPACK_SKIP_IMAGES,ct);let Gi=b.isDataArrayTexture||b.isData3DTexture,gs=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let mt=We.get(b),hn=We.get(N),ti=We.get(mt.__renderTarget),kt=We.get(hn.__renderTarget);me.bindFramebuffer(U.READ_FRAMEBUFFER,ti.__webglFramebuffer),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let rn=0;rn<Se;rn++){if(Gi)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.get(b).__webglTexture,V,ct+rn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.get(N).__webglTexture,_e,qt+rn);U.blitFramebuffer(Ge,qe,Ge+Pe,qe+xe,Ne,ot,Ne+Pe,ot+xe,U.DEPTH_BUFFER_BIT,U.NEAREST)}me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||We.has(b)){let mt=We.get(b),hn=We.get(N);me.bindFramebuffer(U.READ_FRAMEBUFFER,L),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,D);for(let ti=0;ti<Se;ti++){if(Gi)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.__webglTexture,V,ct+ti);else U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,V);if(gs)U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hn.__webglTexture,_e,qt+ti);else U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hn.__webglTexture,_e);if(V!==0)U.blitFramebuffer(Ge,qe,Ge+Pe,qe+xe,Ne,ot,Ne+Pe,ot+xe,U.COLOR_BUFFER_BIT,U.NEAREST);else if(gs)U.copyTexSubImage3D(De,_e,Ne,ot,qt+ti,Ge,qe,Pe,xe);else U.copyTexSubImage2D(De,_e,Ne,ot,Ge,qe,Pe,xe)}me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(gs)if(b.isDataTexture||b.isData3DTexture)U.texSubImage3D(De,_e,Ne,ot,qt,Pe,xe,Se,Lt,gn,Ot.data);else if(N.isCompressedArrayTexture)U.compressedTexSubImage3D(De,_e,Ne,ot,qt,Ot.width,Ot.height,Se,Lt,Ot.data);else U.texSubImage3D(De,_e,Ne,ot,qt,Pe,xe,Se,Lt,gn,Ot);else if(b.isDataTexture)U.texSubImage2D(U.TEXTURE_2D,_e,Ne,ot,Pe,xe,Lt,gn,Ot.data);else if(b.isCompressedTexture)U.compressedTexSubImage2D(U.TEXTURE_2D,_e,Ne,ot,Ot.width,Ot.height,Lt,Ot.data);else U.texSubImage2D(U.TEXTURE_2D,_e,Ne,ot,Pe,xe,Lt,gn,Ot);if(me.pixelStorei(U.UNPACK_ROW_LENGTH,An),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t),me.pixelStorei(U.UNPACK_SKIP_PIXELS,ms),me.pixelStorei(U.UNPACK_SKIP_ROWS,_n),me.pixelStorei(U.UNPACK_SKIP_IMAGES,Ia),_e===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0)U.generateMipmap(De);me.unbindTexture()},this.initRenderTarget=function(b){if(We.get(b).__webglFramebuffer===void 0)Ye.setupRenderTarget(b)},this.initTexture=function(b){if(b.isCubeTexture)Ye.setTextureCube(b,0);else if(b.isData3DTexture)Ye.setTexture3D(b,0);else if(b.isDataArrayTexture||b.isCompressedArrayTexture)Ye.setTexture2DArray(b,0);else Ye.setTexture2D(b,0);me.unbindTexture()},this.resetState=function(){H=0,Z=0,B=null,me.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}var bt={},V0=()=>{for(let e of Object.keys(bt))delete bt[e]};var{sin:X,cos:vt,abs:Gn,min:Ut,max:ut,floor:ns,atan2:ss,PI:jn}=Math,un=2*jn,Ar=(e)=>ut(0,Ut(1,e)),Nn=(e)=>{let t=Ar(e);return t*t*(3-2*t)},$e=(e,t,n)=>e+(t-e)*n,bn=(e)=>ss(X(e),vt(e)),Ie=(e,t,n)=>Nn((e-t)/(n-t)),Cn=(e)=>{let t=Ar(e);return 4*t*(1-t)},Ke=(e,t=0)=>{let n=X(e*127.1+t*311.7+1.7)*43758.5453;return n-ns(n)},Nt=(e,t,n,i,s,r=0)=>e.position.set($e(t.x,i,n),$e(t.y,s,n),r*n),en=(e,t,n)=>e.scale.setScalar($e(1,n,t)),Gt=(e,t={})=>new Dt({color:e,specular:4473924,shininess:60,side:mn,transparent:t.opacity!==void 0,opacity:t.opacity??1,depthWrite:t.opacity===void 0,emissive:t.glow??0}),Yt=(e,t,n,i=0,s=0,r=0)=>{let a=new Et(t,n);return a.position.set(i,s,r),a.frustumCulled=!1,e.add(a),a},ly=(e,t)=>{let n=new ji;for(let i=0;i<t;i++){let s=jn/2+i*un/t;n[i?"lineTo":"moveTo"](vt(s)*e(i),X(s)*e(i))}return n},$0={depth:.35,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:2,curveSegments:10},tu=()=>new Qi(ly((e)=>e%2?.5:1,10),$0).translate(0,0,-.17);function cy(){let e=new ji;return e.moveTo(0,-1),e.bezierCurveTo(-1.7,.1,-1,1.2,0,.4),e.bezierCurveTo(1,1.2,1.7,.1,0,-1),new Qi(e,$0).translate(0,0,-.17)}var tl=[15020589,16747039,16765471,2332234,3112416,5980100,16083888];class Rn{n;mesh;at=new yn;constructor(e,t,n,i,s){this.n=i;this.mesh=new Ro(t,n,i),this.mesh.frustumCulled=!1;for(let r=0;r<i;r++)if(this.set(r,0,0,0,0),s)this.mesh.setColorAt(r,new tt(s[r%s.length]));e.add(this.mesh)}set(e,t,n,i,s,r=0,a=0,o=0,l=s){this.at.position.set(t,n,i),this.at.rotation.set(r,a,o),this.at.scale.set(ut(s,1e-4),ut(l,1e-4),ut(s,1e-4)),this.at.updateMatrix(),this.mesh.setMatrixAt(e,this.at.matrix),this.mesh.instanceMatrix.needsUpdate=!0}}var Vn=(e=14)=>new Os(1,e,ut(8,e-4)),hy=(e,t)=>new Rn(e,Vn(18),new Dt({color:12577023,specular:16777215,shininess:120,transparent:!0,opacity:.45,depthWrite:!1}),t),Gs=(e,t,n=15659508)=>new Rn(e,Vn(10),new Dt({color:n,specular:0,transparent:!0,opacity:.85}),t),jh=(e,t)=>new Rn(e,new kn(1,.55,.08),new Dt({specular:2236962}),t,tl),Er=(e,t,n=[16765471,16773536,16757504])=>new Rn(e,tu(),new Dt({emissive:5587985,shininess:80}),t,n),Qh=(e,t,n,i,s,r,a=1)=>{for(let o=0;o<e.n;o++){let l=Ke(o,4)*3,c=t-l,h=260+160*Ke(o),u=s-r,d=s-ut(0,c)*h%u;e.set(o,(Ke(o,1)-.5)*i*2+40*X(c*2+o),d,(Ke(o,2)-.4)*500,c>0?n*20*a:0,c*3+o,c*2,o)}},Vs=(e,t,n,i,s,r,a,o,l=0,c=e.n)=>{for(let h=l;h<l+c;h++){let u=Ke(h)*un,d=Ke(h,1),f=a*(.45+.55*Ke(h,2)),_=t>0&&t<1.5?1-t/1.5:0;e.set(h,i+vt(u)*f*t,s+(.3+d)*f*t-420*t*t,r+X(u)*f*t*.7,n*o*_,t*4+h,t*5,h)}};function Qo(e,t,n){let i=e.figures[t],s=new Map,r=(a)=>{let o=a.userData.rough;if(!o)return a;let l=s.get(a);if(!l){l=new $t;for(let[c,h]of Object.entries(a.attributes))l.setAttribute(c,h);l.setIndex(o),s.set(a,l)}return l};return Array.from({length:n},()=>{let a=i.clone(!0),o=[],l=new Bt,c=(h,u)=>h.children.forEach((d,f)=>{o.push([d,u.children[f]]),c(d,u.children[f])});return c(i,a),a.traverse((h)=>{if(h.frustumCulled=!1,h instanceof Et)h.geometry=r(h.geometry)}),a.position.set(0,0,0),a.rotation.set(0,0,0),a.scale.setScalar(1),l.add(a),e.place.add(l),{group:l,pose(){for(let[h,u]of o)u.position.copy(h.position),u.quaternion.copy(h.quaternion),u.scale.copy(h.scale)}}})}var ts=.5,vi=(e,t,n,i,s,r,a=0,o=0,l=0,c=ts)=>{e.rotation.order="YZX",e.position.set($e(t.x,i,n),$e(t.y,s+4,n),r*n),e.rotation.set(l*n,bn(a)*n,bn(o)*n),en(e,n,c)},Dn={from:-520,to:-160,h:200},is=640,uy=(e)=>(t,n)=>{let s=e*(t<1.2?t*t/2.4:t-.6),r=ns((n+1250+s)/2500),a=(n+1250+s)%2500-1250,{from:o,to:l,h:c}=Dn;if(!r)return{x:a,way:s,height:0,pitch:0,air:0,down:-1,turns:r};let h=(a-l)/(is-l),u=h>0&&h<1,d=a<o||a>is?0:a<l?c*(a-o)/(l-o):c*(1-h)+330*Cn(h),f=a<o||a>is?0:a<l?ss(c,l-o):$e(.5,-.3,Nn(h));return{x:a,way:s,height:d,pitch:f,air:u?h:0,down:a>is&&a<is+500?(a-is)/e:-1,turns:r}},W0=(e)=>{let t=new Bt,n=new ji;n.moveTo(Dn.from,0),n.lineTo(Dn.to,Dn.h),n.lineTo(Dn.to,0),Yt(t,new Qi(n,{depth:330,bevelEnabled:!1}),Gt(16747039),0,0,-165);let s=ss(Dn.h,Dn.to-Dn.from),r=Math.hypot(Dn.h,Dn.to-Dn.from);for(let a=0;a<4;a++){let o=(a+.5)/4,l=Yt(t,new kn(r/9,4,323.4),Gt(16777215),$e(Dn.from,Dn.to,o),Dn.h*o+3,0);l.rotation.z=s}return e.add(t),t},dy=(e,t,n,i,s)=>{let r=Yt(e,Vn(24),Gt(t,{glow:new tt(t).multiplyScalar(.12).getHex()}),n,i);return r.scale.set(s,s*1.18,s),r},Y0={fisch:[{name:"Runde"},{name:"Kuss mit Blasen",moves:{0:(e,t,n,i)=>{let s=t%5.2,r=Ie(s,.2,1.7)*(1-Ie(s,4,5.2)),a=Ie(s,1.9,2.3)*(1-Ie(s,3,3.5));Nt(e,i,n,i.x*(1-r),i.y+25*X(t*2),380*r),e.rotation.set(0,n*(1.12*r+.12*X(t*3)),n*.06*X(t*2.4));let o=$e(.8,.72,r);e.scale.set($e(1,o,n),$e(1,o*(1+.12*a),n),$e(1,o*(1+.2*a),n))}},props:(e)=>{let t=hy(e.place,46);return(n,i)=>{for(let s=0;s<t.n;s++){let r=n%5.2-1.9-Ke(s,3)*1.1,a=Ke(s)*un,o=(30+210*Ke(s,1))*r,l=r>0?Ut(1,r*5)*(1-Ie(r,1.7,2.1)):0;t.set(s,vt(a)*o+20*X(n*4+s),-20+X(a)*o*.7+110*r*r,620+260*r,i*l*(12+42*Ke(s,2)))}}}},{name:"Delfinsprung",moves:{0:(e,t,n,i)=>{let r=ns(t/2.7),a=r%2?1:-1,o=t%2.7/2.7,l=Ut(1,t/.6),c=a*$e(-620,620,o),h=-760+1150*Cn(o),u=ss(4600*(1-2*o),1240);if(Nt(e,i,n*l,c,h,0),e.rotation.set(0,n*l*(a<0?0:jn),n*l*bn((a<0?-u:u)+(r%3===2?un*Nn((o-.25)/.5):0))),a>0)e.rotation.z=n*l*bn(u);en(e,n,.62)}},props:(e)=>{let t=[0,1].map((i)=>{let s=new ji;s.moveTo(-1100,-500);for(let r=-1100;r<=1100;r+=25)s.lineTo(r,26*X(r/70+i*1.6));return s.lineTo(1100,-500),Yt(e.place,new Qi(s,{depth:20,bevelEnabled:!1}),Gt([3121120,5882866][i],{opacity:.72}),0,-400,i?160:-160)}),n=new Rn(e.place,Vn(8),Gt(10477823),60);return(i,s)=>{t.forEach((c,h)=>{c.position.x=(h?1:-1)*220*X(i*.7)*s,c.position.y=-900+500*s+10*X(i*2+h)});let r=2.7,a=ns(i/r),o=a%2?1:-1,l=i%r;Vs(n,l-.28,s,o*-480,-400,60,620,20,0,30),Vs(n,l-2.35,s,o*480,-400,60,620,20,30,30)}}},{name:"Schwarm",moves:{0:(e,t,n,i)=>{let s=t*.85,r=Ut(1,t);Nt(e,i,n*r,-430*X(s),40+120*X(s*2),-330*(1-vt(s))),e.rotation.y=n*r*-ss(330*X(s),430*vt(s)),en(e,n,.68)}},props:(e)=>{let t=Qo(e,0,7);return(n,i)=>t.forEach((s,r)=>{let a=(n-.95-r*.22)*.85,o=Ie(n,.6+r*.15,1.6+r*.15),l=(r%3-1)*170;s.pose(),s.group.position.set(-430*X(a)+40*X(r*2.1),40+120*X(a*2)+l+20*X(n*3+r),-330*(1-vt(a))-60+60*(r%2)),s.group.rotation.y=-ss(330*X(a),430*vt(a)),s.group.scale.setScalar(ut(1e-4,i*o*(.2+.05*(r%3))))})}}],schmetterling:[{name:"Rundflug"},{name:"Blumenwiese",moves:{0:(e,t,n,i)=>{let r=ns(t/2.6),a=t%2.6/2.6,o=Nn(a/.55),l=(d)=>[-480,40,520,-200][(d+4)%4],c=(d)=>[20,120,-10,60][(d+4)%4],h=Ie(a,.55,.65)*(1-Ie(a,.9,1)),u=$e(r?l(r-1):i.x,l(r),o);Nt(e,i,n*Ut(1,t),u,$e(r?c(r-1):i.y,c(r),o)+180*Cn(a/.55)+14*X(t*7)*(1-h),120),e.rotation.set(-n*.35,n*.5*X(t*1.3),-n*.35*Cn(a/.55)*Math.sign(l(r)-l(r-1))),en(e,n,.42),bt.wings=$e(.5+.75*X(t*13),1.15+.12*X(t*3),h)}},props:(e)=>{let t=[-480,40,520,-200].map((n,i)=>{let s=new Bt,r=[430,530,400,470][i],a=new Bt;Yt(s,new Hn(11,15,r,8),Gt(3843669),0,r/2);for(let o of[-1,1]){let l=Yt(s,Vn(12),Gt(5747007),o*52,r*.35);l.scale.set(58,20,14),l.rotation.z=o*.5}for(let o=0;o<8;o++){let l=o*un/8,c=Yt(a,Vn(14),Gt([16083888,16765471,15020589,5980100][i]),vt(l)*66,X(l)*66);c.scale.set(46,28,16),c.rotation.z=l}return Yt(a,Vn(16),Gt([16765471,16747039,16765471,16765471][i]),0,0,14).scale.setScalar(38),a.position.y=r,s.add(a),s.position.set(n,-600,0),e.place.add(s),{g:s,head:a}});return(n,i)=>t.forEach(({g:s,head:r},a)=>{let o=Ie(n,a*.15,.9+a*.15);s.scale.setScalar(ut(1e-4,i*o)),s.rotation.z=.05*X(n*1.7+a*2),r.rotation.z=.15*X(n*1.2+a)})}},{name:"Glitzerspirale",moves:{0:(e,t,n,i)=>{let[s,r]=X0(t);Nt(e,i,n*Ut(1,t),s,r,60),e.rotation.set(-n*.3,n*.6*X(t*2.1),n*bn(-.5*X(t*2.1+.7))),en(e,n,.5),bt.wings=.45+.7*X(t*12)}},props:(e)=>{let t=Er(e.place,90,[16765471,16083888,5882866,16777215,10212140]);return(n,i)=>{for(let s=0;s<t.n;s++){let a=(n*1+s/t.n*2.6)%2.6,o=n-a,[l,c]=X0(o);t.set(s,l+(Ke(s)-.5)*90,c+(Ke(s,1)-.5)*90-60*a*a,0,o>.9?i*44*(1-a/2.6)*(.6+.4*X(n*12+s)):0,0,n*3+s,n+s)}}}},{name:"Viele Schmetterlinge",moves:{0:(e,t,n,i)=>{Nt(e,i,n,40*X(t),30*X(t*1.7)+15*X(t*8),-120),e.rotation.set(-n*.35,n*.4*X(t*.9),0),en(e,n,.62),bt.wings=.5+.7*X(t*9)}},props:(e)=>{let t=Qo(e,0,9);return(n,i)=>t.forEach((s,r)=>{let a=n*(.7+.05*r)*(r%2?1:-1)+r*un/9,o=Ie(n,.5+r*.12,1.8+r*.12);s.pose(),s.group.position.set(vt(a)*590*o,X(a)*390*o+24*X(n*6+r),60+130*X(a+r)),s.group.rotation.set(-.3,.5*X(n+r),.5*vt(a)),s.group.scale.setScalar(ut(1e-4,i*o*(.15+.05*(r%3))))})}}],katze:[{name:"Hüpfen"},{name:"Kopfball",moves:{0:(e,t,n,i)=>{let r=t%1.15/1.15,a=ut(0,1-Gn(r<.5?r:r-1)*9),o=Ut(1,t);Nt(e,i,n,0,i.y-60,-60),e.rotation.y=n*.18*X(t*1.4),e.scale.set($e(1,.72*(1+.05*a),n),$e(1,.72*(1-.08*a*o),n),$e(1,.72,n)),bt.nod=.09*X(t*jn/1.15),bt.look=.22*X(t*1.4)},1:(e,t,n,i)=>{let r=t%1.15/1.15,a=Nn(t/1.1),o=70*X(t*jn/1.15);Nt(e,i,n*a,o,215+330*Cn(r),40),e.rotation.z=n*bn(-t*3),en(e,n,.8)}},props:(e)=>{let t=Er(e.place,24);return(n,i)=>Vs(t,n<1.15?-1:n%1.15,i,0,190,80,420,20)}},{name:"Ballfangen",moves:{0:(e,t,n,i)=>{let r=ns(t/2.8),a=t%2.8,o=r%2?1:-1,l=Ar((a-1.2)/.8),c=$e(r?-o*430:0,o*430,Nn(l)),h=Ie(a,.6,1.1)*(1-Ie(a,1.15,1.3)),u=h*.07*X(a*26),d=ut(0,1-Gn(a-2.05)*6);Nt(e,i,n,c,i.y-40+330*Cn(l),-60),e.rotation.set(0,n*o*(.75+.1*X(t*2)),n*(u-o*.3*(l-.5)*Cn(l)*2)),e.scale.set($e(1,.62*(1+.08*(h+d)),n),$e(1,.62*(1-.16*h-.12*d+.08*Cn(l)),n),$e(1,.62,n)),bt.nod=.05*X(t*5),bt.look=o*.15},1:(e,t,n,i)=>{let r=ns(t/2.8),a=t%2.8,o=r%2?1:-1,l=Nn(a/1.6),c=r?-o*640:i.x,h=$e(c,o*640,l);Nt(e,i,n,h,-330+60*Gn(X(a*5))*(1-l),190),e.rotation.z=n*bn(-(h-i.x)/100),en(e,n,.8)}}},{name:"Schnurren",moves:{0:(e,t,n,i)=>{let s=Ie(t,0,1.6);Nt(e,i,n,0,i.y-180*s+6*X(t*30)*s,330*s),e.rotation.set(0,n*.25*X(t*.9),n*.07*X(t*1.3)),e.scale.set($e(1,.8+.012*X(t*6),n),$e(1,.8-.012*X(t*6),n),$e(1,.8,n)),bt.nod=.22*X(t*1.3),bt.look=.3*X(t*.65)},1:(e,t,n,i)=>{Nt(e,i,n,-640+40*X(t),i.y-30,0),e.rotation.z=-n*.4*X(t)}},props:(e)=>{let t=new Rn(e.place,cy(),Gt(16777215,{glow:2228232}),22,[15020589,16083888,16740241]);return(n,i)=>{for(let s=0;s<t.n;s++){let a=n-1-s/t.n*3.4,o=a>0?a%3.4/3.4:0;t.set(s,(Ke(s)-.5)*1250+40*X(a*2+s),-420+1050*o,120*Ke(s,3),a>0?i*(26+34*Ke(s,2))*Ut(1,o*6)*(1-Ie(o,.8,1)):0,0,.7*X(a*2.4+s),.2*X(a*3+s))}}}}],dino:[{name:"Spaziergang"},{name:"Stampfen",moves:{1:(e,t,n,i)=>{let[s,r]=eu(t);Nt(e,i,n,60+6*X(t*60)*r,i.y-20+70*s,0),e.rotation.set(0,n*(.32+.1*X(t)),n*-.34*s),e.scale.set($e(1,.86*(1+.05*r),n),$e(1,.86*(1-.09*r),n),$e(1,.86,n)),bt.walk=.5*s},0:(e,t,n,i)=>{let s=eu(t)[1];Nt(e,i,n,i.x,i.y+70*s),en(e,n,1+.1*s)},2:(e,t,n)=>{let i=eu(t)[1];e.position.y+=n*90*i,e.rotation.z=n*(.1*X(t*2)+.5*i*X(t*30))}},props:(e)=>{let t=Gs(e.place,26,14272416),n=new Rn(e.place,new Fs(1),new Dt({specular:0}),12,[9075304,11047802,7299669]);return(i,s)=>{let r=i<1.35?-1:(i-1.35)%1.9;for(let a=0;a<t.n;a++){let o=a/t.n*un,l=r>=0?ut(0,1-r/1.1):0;t.set(a,-100+vt(o)*(210+420*r),-470+60*r+14*X(o),60+X(o)*170,s*l*(26+34*Ke(a))*Ut(1,.4+r*4))}for(let a=0;a<n.n;a++){let o=(a/n.n-.46)*1500,l=r>=0?ut(0,(560+260*Ke(a))*r-1050*r*r):0;n.set(a,o,-520+l,130+60*Ke(a,2),s*(13+16*Ke(a,1)),r*5*(l?1:0)+a,a,a)}}}},{name:"Blätterschmaus",moves:{1:(e,t,n,i)=>{let s=t%6,r=Ie(s,.5,1.4)*(1-Ie(s,2.1,2.8)),a=Ie(s,2.6,3)*(1-Ie(s,4.6,5)),o=Ie(s,4.7,5)*(1-Ie(s,5.8,6));Nt(e,i,n,170-20*r,i.y-10+80*o*Gn(X(t*9)),-30),e.rotation.set(0,n*(.22+.15*o*X(t*9)),n*(.38*r+.035*a*X(t*15))),en(e,n,.88),bt.walk=o*1.2},2:(e,t,n,i)=>{let s=t%6,r=Ie(s,1.5,2.2),a=Ie(s,4.8,5.8),o=ut(.02,1-r+a);Nt(e,i,n,i.x-40,i.y+60*r*(1-a)),e.rotation.z=n*(.12*X(t*2)+.3*X(t*28)*Ie(s,1.3,1.5)*(1-r)),e.scale.setScalar($e(1,1.25*o,n))}},props:(e)=>{let t=new Rn(e.place,Vn(10),Gt(3843669),22);return(n,i)=>{let s=n%6-1.7;for(let r=0;r<t.n;r++){let a=s-1.4*r/t.n,o=a>0&&a<.9?1-a:0;t.set(r,-590+(Ke(r)-.5)*420*a,-210+260*a*Ke(r,1)-560*a*a,120,i*o*17,r,0,a*6,i*o*7)}}}},{name:"Dinokinder",moves:{1:(e,t,n,i)=>{let[s,r,a]=Z0(t);Nt(e,i,n,s,i.y+26+12*Gn(X(t*6)),r),e.rotation.y=n*a,en(e,n,.62)}},props:(e)=>{let t=Qo(e,1,4);return(n,i)=>t.forEach((s,r)=>{let[a,o,l]=Z0(ut(0,n-1.5-r*.85)),c=Ie(n,.6+r*.25,1.6+r*.25);s.pose(),s.group.position.set(a,-450+46*Gn(X(n*7+r*1.3)),o),s.group.rotation.y=l,s.group.scale.setScalar(ut(1e-4,i*c*.25))})}}],rakete:[{name:"Start",moves:{8:(e,t,n,i)=>{let r=t%6.4,a=Ie(r,0,.5)*(1-Ie(r,1.5,1.8)),o=r<1.5?0:(r-1.5)**2*420,l=Ie(r,4.3,6.1),c=r<4.2?Ut(i.y+o,1500):$e(-1500,i.y,l);Nt(e,i,n,i.x+7*a*X(t*55),c),e.rotation.y=n*bn(ut(0,Ut(r,6.1)-1.5)*un/4.6),en(e,n,.86),bt.fire=r<1.5?.25*a:.7*(1-l)}},props:(e)=>{let t=Gs(e.place,44);return(n,i)=>{let s=n%6.4;for(let r=0;r<t.n;r++){let a=.3+r/t.n*1.9,o=s-a,l=Ke(r)*un,c=o>0?Ut(1,o*4)*(1-Ie(o,.9,1.9)):0;t.set(r,vt(l)*(60+380*o),-520+70*Ke(r,1)+90*o,120+X(l)*160,i*c*(44+60*Ke(r,2)))}}}},{name:"Mondlandung",moves:{0:(e,t,n,i)=>{Nt(e,i,n*Ie(t,0,1.4),-260,-640,-80),en(e,n*Ie(t,0,1.4),3.1),e.rotation.z=n*.03*X(t)},8:(e,t,n,i)=>{let s=(t-.6)%6.5,r=Ie(s,0,2.2),a=s>2.5&&s<4.6?Cn((s-2.5)%.7/.7)*90:0,o=Ie(s,4.7,6.5);Nt(e,i,n*Ut(1,t),$e($e(620,-260,r),900,o*o),$e($e(780,60,r)+a,1100,o*o),60),e.rotation.z=n*(.35*X(jn*r)-.75*o),e.rotation.y=n*.5*X(t),en(e,n,.42),bt.fire=s<2.2?.3:o>0?.8:-.75},...Object.fromEntries([1,2,3,4,5,6,7].map((e)=>[e,q0(e)]))},props:(e)=>{let t=new Bt,n=Gs(e.place,16,15195339);Yt(t,new Hn(5,5,190,8),Gt(14673130),0,95);let i=Yt(t,new kn(110,66,5),Gt(15020589),57,155),s=Yt(t,tu(),Gt(16765471),57,155,6);return s.scale.set(22,22,10),t.position.set(-20,-215,90),t.rotation.z=-.22,e.place.add(t),(r,a)=>{let o=(r-.6)%6.5,l=Ie(o,2.7,3.2)*(1-Ie(o,6.1,6.5));t.scale.setScalar(ut(1e-4,a*l)),i.rotation.y=s.rotation.y=.25*X(r*5);for(let c=0;c<n.n;c++){let h=o-2,u=c/n.n*un,d=h>0&&h<1?1-h:0;n.set(c,-260+vt(u)*(70+280*h),-195+30*h,90+X(u)*120,a*d*30)}}}},{name:"Sternenflug",moves:{8:(e,t,n,i)=>{Nt(e,i,n,130*X(t*.9),60*X(t*1.3),0),e.rotation.order="ZXY",e.rotation.set(-n*1.02,n*bn(t*.8+un*Nn((t%4-2.4)/1.2)),-n*.4*vt(t*.9)),en(e,n,.62),bt.fire=.5},...Object.fromEntries([0,1,2,3,4,5,6,7].map((e)=>[e,(t,n,i,s)=>{let r=Ie(n,.2,1.4);t.position.set(s.x*(1+1.4*i*r),s.y*(1+1.4*i*r),-i*200*r),en(t,i,1-.7*r)}]))},props:(e)=>{let t=Er(e.place,80,[16765471,16777215,16770688,10476799]);return(n,i)=>{for(let s=0;s<t.n;s++){let r=(n*.75+Ke(s,3))%1,a=Ke(s)*un,o=260+700*Ke(s,1);t.set(s,vt(a)*o,X(a)*o*.75,-3600+5e3*r,i*Ie(n,.4,1.6)*(12+16*Ke(s,2))*Ut(1,r*5),0,0,s+n)}}}},{name:"Planetenrunde",moves:{1:(e,t,n,i)=>{let s=Ie(t,0,1.5);Nt(e,i,n*s,0,0,-150),en(e,n*s,1.9),e.rotation.set(n*.15*X(t),n*.3*X(t*.8),n*.1*X(t*.6))},8:(e,t,n,i)=>{let s=t*1.5*Ut(1,t/2)+jn/2,r=560*vt(s),a=430*X(s),o=Ut(1,t);Nt(e,i,n*o,r,150*vt(s),-150+a),e.rotation.order="ZYX",e.rotation.set(0,n*bn(t*1.5),n*o*(X(s)>0?1:-1)*1.35*Nn(Gn(X(s))*2.5)),en(e,n,.34),bt.fire=.6},...Object.fromEntries([0,2,3,4,5,6,7].map((e)=>[e,q0(e)]))},props:(e)=>{let t=Er(e.place,40,[16747039,16765471,16777215]);return(n,i)=>{for(let s=0;s<t.n;s++){let r=n-.12-s*.028,a=r*1.5*Ut(1,r/2)+jn/2;t.set(s,560*vt(a),150*vt(a),-150+430*X(a),r>1.2?i*17*(1-s/t.n):0,0,0,s)}}}}],eis:[{name:"Hüpfen"},{name:"Kugeln jonglieren",moves:{1:(e,t,n,i)=>{Nt(e,i,n,0,i.y-30,-120),e.rotation.y=n*.12*X(t*1.2),e.scale.set($e(1,.66,n),$e(1,.66*(1+.03*X(t*9)),n),$e(1,.66,n));let s=Nn(t/.8),r=2.4,a=[[610,440],[970,440],[790,300]];bt.scoops=a.map(([o,l],c)=>{let h=(t+c*r/3)%r/r,u=h<.5?h*2:(h-.5)*2,d=h<.5?$e(560,1020,u):$e(1020,560,u),f=h<.5?440-640*Cn(u):430-330*Cn(u);return[s*(d-o),s*(l-f)]}),bt.scoops.push([s*0,s*(40+500*Cn(t%1.2/1.2))])}}},{name:"Streuselregen",moves:{1:(e,t,n,i)=>{let s=Gn(X(t*4));Nt(e,i,n,0,i.y-30+55*s,-100),e.rotation.y=n*bn(t*1.7),e.scale.set($e(1,.78*(1+.04*(.5-s)),n),$e(1,.78*(1-.08*(.5-s)),n),$e(1,.78,n))},2:(e,t,n,i)=>{Nt(e,i,n,i.x,i.y+130*Gn(X(t*4+1))),e.rotation.y=n*bn(-t*3)}},props:(e)=>{let t=new Rn(e.place,new Hn(.28,.28,1.7,8),new Dt({shininess:80}),110,tl);return(n,i)=>Qh(t,n,i,850,700,-480,1.15)}},{name:"Turm bis zum Himmel",moves:{1:(e,t,n,i)=>{Nt(e,i,n*Ie(t,0,1),0,i.y-40,-150),e.rotation.z=n*.03*X(t*2.6),en(e,n*Ie(t,0,1),.5),bt.scoops=[[0,0],[0,0],[0,0],[0,fy(t).top]]}},props:(e)=>{let t=[16083888,10212140,16774096,5882866,16747039].map((n)=>{let i=new Bt;Yt(i,Vn(26),Gt(n)).scale.set(86,78,86);for(let s=0;s<9;s++)Yt(i,Vn(12),Gt(n),vt(s*un/9)*74,-44,X(s*un/9)*74).scale.set(26,20,26);return e.place.add(i),i});return(n,i)=>{let s=n%8.5;t.forEach((r,a)=>{let o=Ar((s-1.2-a*.65)/.55),l=Ar((s-6.6+a*.1)/.8),c=25+a*100,h=$e(900,c,o*o)+12*X((s-1.75-a*.65)*22)*(o===1?Math.exp(-(s-1.75-a*.65)*5):0),u=.05*X(n*2.6)*a;r.position.set(u*160+(a%2?1:-1)*900*l,h+300*Cn(l)-500*l*l,-150),r.scale.setScalar(ut(1e-4,i*(o>0&&l<1?1:0))),r.rotation.z=-u})}}}],bagger:[{name:"Runde mit Graben"},{name:"Schatz",own:(e,t,n,i)=>(vi(e,i,n,-230,0,-20,.18),{way:0,job:t<.5?0:(t-.5)%6}),props:(e)=>{let t=Yt(e.place,Vn(22),new Dt({color:9067060,specular:0}),250,-6,30);t.scale.set(190,60,130);let n=new Rn(e.place,new Fs(1),new Dt({specular:0}),26,[9067060,7292199,11039813]),i=Yt(e.place,tu(),Gt(16761856,{glow:5583616})),s=Er(e.place,40);return(r,a)=>{let o=r<.5?0:(r-.5)%6,l=Ar((o-2.1)/1.1);t.scale.set(190*a,ut(.01,60*a*(1-.25*Ie(o,1.2,2)+.25*Ie(o,5,6))),130*a),Vs(n,o-1.5,a,250,40,60,480,20);let c=40+420*Nn(l)+16*X(r*4),h=Ie(o,2.1,2.4)*(1-Ie(o,5.4,5.9));i.position.set(300,c,60),i.rotation.y=bn(r*3),i.scale.setScalar(ut(1e-4,a*h*95)),Vs(s,o-2.9,a,300,470,60,620,26)}}},{name:"Baggertanz",own:(e,t,n,i)=>{let s=Gn(X(t*3.6)),r=Ut(1,t);return vi(e,i,n,130*X(t*.9),55*s*r,-120,.3*X(t*1.8),.07*X(t*3.6)*r,0,.56),bt.turn=bn(Nn((t%4-2)/2)*un),{way:260*X(t*.9),job:1.2+1.7*(.5-.5*vt(t*3.6))}},props:(e)=>{let t=jh(e.place,90);return(n,i)=>Qh(t,n,i,900,1e3,0,1.3)}},{name:"Erdberg",own:(e,t,n,i)=>(vi(e,i,n,-60+30*X(t*.4),0,60,.35),{way:30*X(t*.4),job:t<.4?0:(t-.4)%6}),props:(e)=>{let t=Yt(e.place,new Ki(1,1,18),new Dt({color:10119742,specular:0}),330,0,-330),n=new Rn(e.place,new Fs(1),new Dt({specular:0}),40,[9067060,7292199,11039813]),i=new Bt;return Yt(i,new Hn(5,5,130,8),Gt(16777215),0,65),Yt(i,new kn(80,48,4),Gt(15020589),42,106),e.place.add(i),(s,r)=>{let a=ut(0,s-.4-4),o=Ut(4,ns(a/6)+Ie(a%6,0,.8)-(a<=0?1:0)+1),l=90+75*o,c=150+45*o,h=s<.4?-1:(s-.4)%6-3.6;t.scale.set(ut(.01,c*r),ut(.01,l*r),ut(.01,c*r)),t.position.y=l*r/2,i.position.set(330,l-12,-330),i.scale.setScalar(ut(1e-4,r*Ie(s,1,1.6))),i.rotation.z=.08*X(s*3);for(let u=0;u<n.n;u++){let d=h-Ke(u)*.7,f=d>0&&d<.85?1:0;n.set(u,330+(Ke(u,1)-.5)*190,ut(l*.6,430-620*d*d),-300+(Ke(u,2)-.5)*130,r*f*(10+14*Ke(u,3)),u,d*6,u)}}}}],feuerwehr:[{name:"Runde mit Leiter"},{name:"Feuer löschen",own:(e,t,n,i)=>{let s=Ie(t,0,1.4);return vi(e,i,n,$e(i.x*.5,-390,s),0,0,.12),{way:($e(i.x*.5,-390,s)-i.x*.5)/ts,job:t<1.2?0:Ut(2,t-1.2)}},props:(e)=>{let t=new Bt;for(let r=0;r<6;r++)Yt(t,new Hn(20,20,230,10),Gt(9067060),0,24+(r>2?34:0),(r%3-1)*50).rotation.set(0,r>2?.8:-.4,jn/2);t.position.set(430,0,0),e.place.add(t);let n=new Rn(e.place,new Ki(1,2.2,10),new Ns({transparent:!0,opacity:.9}),22,[16734751,16747039,16765471]),i=new Rn(e.place,Vn(8),Gt(7325951,{opacity:.9}),90),s=Gs(e.place,18);return(r,a)=>{let o=r%9,l=Ie(o,2.8,5.6),c=(1-l)*Ie(o,0,.6)+Ie(o,8.2,9),h=Ie(o,2,2.3)*(1-Ie(o,6.4,6.8));t.scale.setScalar(ut(1e-4,a));for(let x=0;x<n.n;x++){let g=x*2.4,p=95*Math.sqrt(x/n.n),w=(150-p)*(.75+.35*X(r*11+x*1.9))*c;n.set(x,430+vt(g)*p,60+w*.9,X(g)*p*.7+30,a*44*c*(1-p/190),0,0,.12*X(r*7+x),a*ut(0,w))}let u=-330,d=545,f=420,_=70;for(let x=0;x<i.n;x++){let g=(r*1.25+x/i.n)%1;i.set(x,$e(u,f,g)+26*(Ke(x)-.5)*g,$e(d,_,g)+210*Cn(g)*.8,30+60*(Ke(x,1)-.5)*g,a*h*(9+12*g))}for(let x=0;x<s.n;x++){let g=(r*.55+x/s.n)%1;s.set(x,430+110*(Ke(x)-.5)+60*g,90+420*g,30,a*Cn(l)*1*(30+60*g)*(1-g)+a*Ie(o,5,5.6)*(1-Ie(o,6.6,7.4))*40*(1-g))}}}},{name:"Regenbogen",own:(e,t,n,i)=>(vi(e,i,n,0,5*Gn(X(t*8)),90,.1*X(t)),{way:0,job:Ut(2,t)}),props:(e)=>{let t=tl.map((i,s)=>Yt(e.place,new Sr(760-s*34,17.5,8,72,jn),Gt(i,{opacity:.85,glow:new tt(i).multiplyScalar(.25).getHex()}),0,-40,-420)),n=new Rn(e.place,Vn(8),Gt(7325951,{opacity:.9}),120);return(i,s)=>{t.forEach((r,a)=>{let o=s*Ie(i,1.8+a*.12,2.9+a*.12);r.scale.setScalar(ut(1e-4,o))});for(let r=0;r<n.n;r++){let a=(i*.7+r/n.n)%1,o=(Ke(r)-.5)*1.5,l=Ie(i,1.4,2);n.set(r,60+620*X(o)*a,540+700*a-1150*a*a,90+260*(Ke(r,1)-.5)*a,s*l*14*(1-.4*a))}}}},{name:"Einsatz über den Hügel",track:4}],rennwagen:[{name:"Rundkurs"},{name:"Schanze mit Schraube",own:(e,t,n,i)=>{let s=el(t,i.x*ts),r=s.turns;if(vi(e,i,n,s.x,s.height,0,0,s.pitch,r%2?0:bn(un*Nn(s.air))),r%2&&s.air)e.rotation.z=n*bn(s.pitch+un*Nn(s.air));return{way:s.way/ts,job:0}},props:(e)=>{let t=W0(e.place),n=jh(e.place,60),i=Gs(e.place,16);return(s,r)=>{t.scale.setScalar(ut(1e-4,r*Ie(s,1,1.6)));let a=e.homes[2],o=el(s,a.x*ts);Vs(n,o.down<0?-1:o.down+.02,r,is,60,80,720,24);for(let l=0;l<i.n;l++){let c=l/i.n*un,h=o.down,u=h>=0&&h<.5?1-h*2:0;i.set(l,is+vt(c)*(60+500*h),20,40+X(c)*(60+300*h),r*u*40)}}}},{name:"Donuts",own:(e,t,n,i)=>{let s=Ut(1,t),r=t*2.6*Ut(1,t/2);return vi(e,i,n,170*X(r)*s,0,-230-150*vt(r)*s,r+.75,0,.05,.52),{way:t*900,job:0}},props:(e)=>{let t=Gs(e.place,60);return(n,i)=>{for(let s=0;s<t.n;s++){let r=(n*.7+s/t.n)%1,a=n-r/.7,o=a*2.6*Ut(1,ut(0,a)/2)+.75;t.set(s,170*X(o-.75)-vt(o)*170+170*(Ke(s)-.5),24+130*r*Ke(s,1),-230-150*vt(o-.75)+X(o)*170,a>.4?i*(24+80*r)*(1-r):0)}}}},{name:"Rennen gegen zwei",track:0,props:(e)=>{let t=Qo(e,2,2),n=e.figures[2],i=["gbr","brg"];t.forEach((r,a)=>r.group.traverse((o)=>{if(o instanceof Et&&o.material instanceof Dt){let l=o.material,c=l.userData;l.userData={};let h=l.clone();l.userData=c,h.onBeforeCompile=(u,d)=>{l.onBeforeCompile(u,d),u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = diffuseColor.${i[a]};`)},h.customProgramCacheKey=()=>i[a]+l.onBeforeCompile.toString(),o.material=h}}));let s=[];return(r,a)=>{let o=new yn;if(o.position.copy(n.position),o.quaternion.copy(n.quaternion),o.scale.copy(n.scale),s.length&&s[s.length-1].t>r)s.length=0;s.push({t:r,p:o});while(s.length>240)s.shift();t.forEach((l,c)=>{let h=.85+c*.8+.2*X(r*1.1+c*2),u=s.findLast((d)=>d.t<=r-h)??s[0];l.pose(),l.group.position.copy(u.p.position),l.group.quaternion.copy(u.p.quaternion),l.group.scale.copy(u.p.scale).multiplyScalar(ut(1e-4,a*Ie(r,.8+c*.4,1.6+c*.4))),l.group.translateZ((c?1:-1)*78*a)})}}}],auto:[{name:"Rundkurs"},{name:"Ballonfahrt",own:(e,t,n,i)=>{let s=py(t);return vi(e,i,n,220*X(t*.5)*s,125*s+20*X(t*1.6)*s,-60,.35*X(t*.7),.09*X(t*1.3)*s,0,.5),{way:t*90,job:0}},props:(e)=>{let t=new Bt,n=Array.from({length:9},(i,s)=>{let r=s*2.4,a=s?62*Math.sqrt(s):0,o=vt(r)*a,l=350+62*X(r)*Math.sqrt(s)*.8+(s?0:60),c=50*X(s*1.7),h=dy(t,tl[s%7],o,l,62),u=Math.hypot(o,l-60),d=Yt(t,new Hn(1.6,1.6,u,5),Gt(16777215),o/2,l/2,c/2);return h.position.z=c,d.rotation.z=-ss(o,l),h});return e.place.add(t),(i,s)=>{let r=e.figures[2];t.position.set(r.position.x,r.position.y+295*s,r.position.z),t.rotation.z=.08*X(i*1.1),t.scale.setScalar(ut(1e-4,s*Ie(i,.1,1))),n.forEach((a,o)=>{a.rotation.z=.1*X(i*2+o)})}}},{name:"Hüpfauto",own:(e,t,n,i)=>{let s=Ut(1,t),r=t*4.4,a=Gn(X(r));return vi(e,i,n,60*X(t),90*a*s,0,.5*X(t*1.1),.2*X(r)*s,0,.6),{way:220*X(t),job:0}},props:(e)=>{let t=jh(e.place,80),n=Gs(e.place,12);return(i,s)=>{Qh(t,i,s,900,1e3,0,1.3);let r=i*4.4/jn%1;for(let a=0;a<n.n;a++){let o=a%2?1:-1;n.set(a,60*X(i)+o*(170+(120+120*Ke(a))*r),18+50*r*Ke(a,1),60+120*(Ke(a,2)-.5),i>.8?s*26*(1-r):0)}}}},{name:"Sprung über die Schanze",own:(e,t,n,i)=>{let s=el(t,i.x*ts);return vi(e,i,n,s.x,s.height,0,0,s.pitch),{way:s.way/ts,job:0}},props:(e)=>{let t=W0(e.place),n=Yt(e.place,new Sr(250,20,12,48),Gt(16765471,{glow:4469504}),240,500,0),i=Er(e.place,40);return n.rotation.y=jn/2-.35,(s,r)=>{t.scale.setScalar(ut(1e-4,r*Ie(s,1,1.6)));let a=el(s,e.homes[2].x*ts),o=a.turns?1-Ut(1,Gn(a.x-240)/260):0;n.scale.setScalar(ut(1e-4,r*Ie(s,1.2,2)*(1+.1*o))),Vs(i,a.turns&&a.x>240&&a.x<1200?(a.x-240)/800:-1,r,240,480,60,560,26)}}}]},el=uy(900);function X0(e){let t=e*2.1;return[vt(t)*(330+190*X(e*.6)),X(t)*(250+90*X(e*.6))]}function eu(e){let t=(e+.55)%1.9;return[Ie(t,.3,1.3)*(1-Ie(t,1.6,1.9))*Ut(1,e*2),e<1.35?0:Math.exp(-((e-1.35)%1.9)*7)]}function Z0(e){let t=e*.62;return[-470*X(t)+40,-300*(1-vt(t)),-ss(300*X(t),470*vt(t))]}function q0(e){return(t,n,i)=>{en(t,i,1+.22*X(n*3+e*1.7)),t.rotation.z=i*.4*X(n+e)}}function fy(e){let t=e%8.5;return{top:Ie(t,.7,1.2)*(1-Ie(t,6.9,7.6))*(1085+12*X(e*5))}}function py(e){let t=e%11;return Ie(t,.9,3.4)*(1-Ie(t,9,11))}var{sin:ce,cos:wn,abs:ma,PI:Qn}=Math,Sn=(e)=>Math.atan2(ce(e),wn(e)),dn=(e,t)=>Array.from({length:t-e+1},(n,i)=>e+i),nl=(e,t,n,i,s,r=.75)=>(a,o,l,c)=>{let h=o*i;a.position.set(c.x+e*l*t*ce(h),c.y+l*s*ce(h*2),-l*n*(1-wn(h))),a.rotation.y=l*e*Math.atan2(n*ce(h),t*wn(h)),a.scale.setScalar(1-(1-r)*l)},nu=(e,t)=>(n,i,s,r)=>{let a=1200+2*t,o=(r.y+600+t+i*e)%a-600-t;n.position.set(r.x+s*22*ce(i*2+r.x),r.y+s*(o-r.y),0)},ls=(e,t,n)=>(i,s,r,a)=>{let o=ma(ce(s*t));i.position.set(a.x,a.y+r*e*o,0),i.rotation.y=r*n*ce(s*t/2),i.scale.set(1+r*.05*(.5-o),1-r*.09*(.5-o),1)},Mi=(e,t,n=0)=>(i,s,r)=>{i.rotation.z=r*e*ce(s*t-n)*Math.min(1,s)},as=(e)=>(t,n,i)=>{t.rotation.y=i*Sn(n*e)},il=(e)=>(t,n,i)=>{t.rotation.z=i*Sn(n*e)},hl=(e,t,n)=>{e.rotation.z=n*(bt.nod??.1*ce(t*2)),e.rotation.y=n*(bt.look??.45*ce(t*1.1))},my=(e)=>(t,n,i,s)=>{t.position.x=s.x+i*e*ce(n*.5)},iu=(e,t,n)=>{e.scale.setScalar(1+n*.09*ce(t*2.2))},sl=(e,t=0)=>(n,i,s)=>{n.rotation.y=s*e*(bt.wings??.5+.75*ce(i*7-t))*Math.min(1,i)},rs=(e)=>(t,n,i)=>{t.rotation.z=i*.35*ce(n*6+e)*Math.min(1,n)*(bt.walk??1)},rl=(e)=>(t,n,i)=>{let s=bt.scoops?.[e];if(s)t.position.x+=i*s[0],t.position.y+=i*s[1]},li=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},bi=()=>{},yi=(e,t,n,i,s={})=>({at:e,move:bi,drive:{speed:t,base:n,...s},parts:i,puffs:s.puffs}),al=4,gy=(e)=>e?li(e.job/1.3)*(1-li((e.job-2.7)/1.3)):0,os=(e)=>(t,n,i,s,r)=>{t.rotation.z=i*Sn(-(r?.way??0)/e)},pa=(e)=>(t,n,i,s,r)=>{t.rotation.z=i*e*gy(r)},ol=(e,t,n)=>{e.scale.y=1+n*.35*ma(ce(t*6))},ft=(e,t,n,i,s=112)=>({areas:[e,t],box:!0,pair:!0,depth:28,z:s,at:n,move:os(i)}),_y=new O(1,.2,0).normalize(),xy=6;function ll(e){let t=e?.job??0,n=(i,s)=>li((t-i)/(s-i));return{boom:-.2*n(0,1)+.5*n(1.8,2.8)-.3*n(5,6),stick:.3*n(0,.9)-.55*n(.9,1.9)+.25*n(5,6),bucket:-.5*n(1,2)+1.3*n(3.6,4.3)-.8*n(5,6),turn:-.75*n(2.6,3.6)+.75*n(4.5,5.7)}}var vy=(e,t,n)=>{let i=(e.userData.mid??0)*n;e.rotation.z=t,e.position.x+=i*ce(t),e.position.y+=i*(1-wn(t))},yy=(e,t,n,i)=>{let s=Math.max(0,Math.min(1,(t%2.8-.7)/1.3)),r=Math.floor(t/2.8)%2?1:-1,a=1-.3*n;e.position.set(i.x,i.y+n*1050*s*(1-s),0),e.rotation.y=-n*.35,e.scale.setScalar(a),vy(e,n*Sn(r*2*Qn*li(s)),a)},My=(e,t,n,i)=>{let s=ma(ce(t*4.2)),r=1-.25*n;e.position.set(i.x+n*230*ce(t*1.4),i.y+n*80*s,0),e.rotation.set(0,n*.75*ce(t*2.1),n*.14*ce(t*4.2)),e.scale.set(r*(1+n*.06*(.5-s)),r*(1-n*.14*(.5-s)),r)},by=(e,t,n,i)=>{let s=li(t%6/1.8)*(1-li((t%6-4)/1.8)),r=Math.min(1,t);e.position.set(i.x*(1-.5*n*s),i.y-n*s*i.y*.3,n*(620*s-500*r)),e.rotation.set(n*.12*s*ce(t*3),n*.8*ce(t*1.9),n*.1*ce(t*2.7)*s)},Sy=(e,t,n,i)=>{let s=t*1.2;e.position.set(i.x*(1-n*Math.min(1,t))+n*420*ce(s),i.y+n*50*ma(ce(t*4)),-n*420*(1-wn(s))),e.rotation.y=n*Sn(t*2.6),e.scale.setScalar(1-.35*n)},wy=(e,t,n,i)=>{let s=(i.x+1500+(Math.floor(t/3.4)+li((t%3.4-.9)/2.2))*3e3)%3e3-1500,r=t%3.4<.9?ce(t%3.4/.9*Qn):0;e.position.set(i.x+n*(s-i.x)-n*70*r,i.y+n*30*ma(ce(t*9)),0),e.rotation.set(0,-n*.4,n*(.1*r-.05)),e.scale.setScalar(1-.28*n)},ul=(e,t,n,i,s=.5)=>(r,a,o,l)=>{let c=a*n,h=Math.min(1,a/1.5);r.rotation.order="YZX",r.position.set(l.x*(1-o*h)+o*e*ce(c),l.y+o*h*i*ce(c*2),-o*(150+t*(1-wn(c)))),r.rotation.set(-o*h*.45,o*Math.atan2(t*ce(c),e*wn(c)),o*h*.25*wn(c*2)),r.scale.setScalar(1-(1-s)*o)},dl=(e,t)=>(n,i,s,r)=>{let a=i*i/(i+1)*e,l=(r.x+1500+a)%3e3-1500;n.position.set(r.x+s*(l-r.x),r.y+s*t*l/1500,-200*s),n.rotation.set(s*.12*ce(i),-s*.3,s*Math.atan2(t,1500)),n.scale.setScalar(1-.45*s)},Ty=[ul(620,480,.9,60),dl(620,0),ul(420,700,1.1,130),dl(520,260)],cl=(e,t,n)=>(i,s,r,a)=>{let o=(a.x+1400+e*s*s/(s+1))%2800-1400;i.position.set(a.x+r*(o-a.x),a.y-r*(60+t*ce(s*2)),-170*r),i.rotation.set(0,-r*.3,r*n*ce(s*2+.6))},J0=[yy,My,by,Sy,wy];function K0(e,t,n){if(!t||e.stay)return e.move;let i=e.others??J0;return i[(t-1+n)%i.length]}var Ft=(e)=>({stay:!0,move:iu,parts:[{areas:[e],depth:70}]}),Vt=(e,t)=>({stay:!0,move:my(t),parts:[{areas:[e],depth:60}]}),zt=(e,t,n,i={})=>({at:i.pivot,stay:i.stay,move:n,parts:[{areas:e,depth:t,...i}]}),j0=[20,1040,1560,150],Q0={auto:[10,800,200,90],zug:[20,1056,1560,134],gueterzug:[20,1056,1560,134],rennen:[20,350,1560,50]},ep={fisch:[{move:nl(-1,330,450,.9,45),parts:[{areas:[4,5,6,7,8,9,11],solid:[6,7,8,9,11],depth:185,ink:[0],black:[0],wave:30},{areas:[3],depth:26,at:[1130,600],under:[6,8],wave:60,move:(e,t,n)=>{e.rotation.y=n*.65*ce(t*7)*Math.min(1,t)}},{areas:[10],depth:16,pair:!0,z:168,at:[600,605],move:(e,t,n)=>{e.rotation.y=-n*e.userData.side*(.55+.4*ce(t*5))*Math.min(1,t)}}]},...dn(12,16).map((e)=>zt([e],30,nu(90+e*37%70,60),{stay:!0}))],schmetterling:[{at:[800,640],move:(e,t,n,i)=>{e.position.set(i.x+n*260*ce(t*.8),i.y+n*(110*ce(t*1.6)+18*ce(t*7)),-n*250*(1-wn(t*.8))),e.rotation.set(-n*.45,n*.6*ce(t*.8),-n*.2*ce(t*.8)),e.scale.setScalar(1-.25*n)},parts:[{areas:[2,8,10],depth:18,z:-6,at:[795,640],move:sl(1,.7)},{areas:[3,9,11],depth:18,z:-6,at:[805,640],move:sl(-1,.7)},{areas:[0,4,6],depth:20,z:6,at:[795,560],under:[2],move:sl(1)},{areas:[1,5,7],depth:20,z:6,at:[805,560],under:[3],move:sl(-1)},{areas:[12,13,14,15],depth:78,ink:[0,1,2],black:[0,1,2,3]}]}],katze:[{at:[800,1090],move:ls(70,3,.7),ground:[1128,270],parts:[{areas:[1],depth:52,at:[1060,890],move:Mi(.35,4)},{areas:[2,3],depth:175,under:[13,14]},{areas:[13],depth:75,z:110,at:[660,1080]},{areas:[14],depth:75,z:110,at:[940,1080]},{areas:dn(4,12),solid:dn(8,12),depth:215,z:40,at:[800,700],ink:[0,1],black:[0,1],move:hl}]},zt([15,16],115,(e,t,n,i)=>{let s=560*(1-wn(t*.8));e.position.set(i.x+n*s,i.y,n*330*Math.min(1,t)),e.rotation.z=n*Sn(-s/120)})],dino:[Ft(0),{at:[780,1080],move:nl(-1,260,420,.7,14,.8),ground:[1085,400],parts:[{areas:[2,3,4,5,6,9,10,13,14,15,16],solid:[9,10,13,14,15,16],depth:185,under:[11,12],ink:[0],black:[0,1]},{areas:[11],depth:62,z:105,at:[565,850],ink:[2],move:rs(0)},{areas:[12],depth:62,z:105,at:[925,860],ink:[3],move:rs(Qn)},{areas:[7],depth:62,z:-105,at:[680,840],under:[11],move:rs(Qn)},{areas:[8],depth:62,z:-105,at:[1040,840],under:[12],move:rs(0)}]},zt([17],25,Mi(.15,2),{ink:[1],pivot:[210,1130]})],haus:[Ft(0),Vt(1,160),{at:[830,1020],move:ls(60,3.4,.55),parts:[{areas:dn(3,9),depth:130,ink:[0],black:[0]}]},zt(dn(10,14),90,Mi(.12,1.7),{solid:dn(11,14),pivot:[260,1040]}),zt(dn(16,21),24,Mi(.3,3),{ink:[1],pivot:[1370,1160]})],auto:[Ft(0),Vt(1,-170),{at:[815,1020],move:bi,drive:{speed:720,base:630},puffs:[225,860],parts:[{areas:[11,12,13,14,19],box:!0,depth:132,cut:[15,16],ink:[0,1]},{areas:[8,9,10],box:!0,depth:100,on:0,at:[815,640],under:[11]},ft(15,17,[500,890],130),ft(16,18,[1130,890],130)]}],bagger:[Ft(0),{at:[540,1030],move:bi,drive:{speed:430,base:420,work:xy,surface:"dirt",lane:0},puffs:[294,520],parts:[{areas:[3,4,5,6],box:!0,pair:!0,depth:42,z:88},{areas:[7,8,9,10,11,12],box:!0,depth:105,at:[540,860],cut:[13,16],ink:[0],move:(e,t,n,i,s)=>{e.rotation.y=n*Sn(ll(s).turn+(bt.turn??0))}},{areas:[13,16,17],box:!0,depth:32,on:1,at:[812,802],under:[14],move:(e,t,n,i,s)=>{e.rotation.z=n*ll(s).boom}},{areas:[14,18],box:!0,depth:26,on:2,at:[1043,346],under:[17],move:(e,t,n,i,s)=>{e.rotation.z=n*ll(s).stick}},{areas:[15],box:!0,depth:70,on:3,at:[1184,756],ink:[1],under:[14,18],move:(e,t,n,i,s)=>{e.rotation.z=n*ll(s).bucket}}]}],radlader:[Ft(0),Vt(1,150),{at:[800,1005],move:bi,drive:{speed:520,base:510,work:al,surface:"dirt",lane:0},puffs:[312,520],parts:[{areas:[3,4,5,6,7,14],box:!0,depth:105,cut:[10,11],under:[8],ink:[0]},{areas:[8],box:!0,pair:!0,depth:14,z:78,at:[850,730],under:[11,9],move:pa(.75)},{areas:[9],box:!0,depth:150,on:1,at:[1140,870],move:pa(-.35)},ft(10,12,[370,870],138),ft(11,13,[880,870],138)]}],kipper:[Ft(0),Vt(1,-150),{at:[790,1005],move:bi,drive:{speed:560,base:820,work:al},puffs:[1075,455],parts:[{areas:[3,9,10,11],box:!0,depth:110,cut:[12,13,14],ink:[0]},{areas:[4,5,6,7,8],box:!0,depth:125,at:[330,800],under:[12,13],move:pa(.62)},ft(12,15,[400,895],112),ft(13,16,[665,895],112),ft(14,17,[1225,895],112)]}],mischer:[Ft(0),Vt(1,150),{at:[790,1005],move:bi,drive:{speed:480,base:840},puffs:[1075,455],parts:[{areas:[3,4,5,6,10,11,12,13],box:!0,depth:105,cut:[14,15,16],under:[7],ink:[0]},{areas:[7,8,9],bare:!0,depth:205,at:[605,560],under:[10],move:(e,t,n)=>{e.quaternion.setFromAxisAngle(_y,n*Sn(t*2.2))}},ft(14,17,[380,895],112),ft(15,18,[640,895],112),ft(16,19,[1225,895],112)]}],kran:[Ft(0),Vt(1,130),{at:[670,1030],move:(e,t,n)=>{e.scale.setScalar(1-.1*n)},others:[.35,-.5,.7].map((e)=>(t,n,i)=>{t.rotation.y=i*e*ce(n*.6),t.scale.setScalar(1-.15*i)}),parts:[{areas:[3,4],box:!0,depth:50,ink:[0],under:[8]},{areas:[5,6,7,8,9],box:!0,depth:45,at:[670,330],ink:[1],move:(e,t,n)=>{e.rotation.y=n*.85*ce(t*.7)}},{areas:[10,11],box:!0,depth:85,on:1,at:[1235,325],ink:[2,3],move:(e,t,n,i)=>{e.position.x=i.x-n*190*(1-wn(t*.9)),e.rotation.z=n*.12*ce(t*2.3)*Math.min(1,t)}}]}],walze:[Ft(0),Vt(1,-150),{at:[760,1005],move:bi,drive:{speed:240,base:670,lane:0},puffs:[1030,480],parts:[{areas:[3,4,5,6,7,8,14],box:!0,depth:100,cut:[9,11],ink:[0,1]},{areas:[9,10],box:!0,pair:!0,depth:32,z:105,at:[430,850],move:os(155)},{areas:[11,12,13],box:!0,depth:145,at:[1100,835],move:os(172)}]}],traktor:[Ft(0),{at:[760,1007],move:bi,drive:{speed:380,base:650,surface:"dirt",lane:0},puffs:[1031,388],parts:[{areas:[3,4,5,6,7,8,9,10],box:!0,depth:95,cut:[11,12],ink:[0]},{areas:[11,13,15],box:!0,pair:!0,depth:40,z:125,at:[470,800],move:os(208)},ft(12,14,[1120,885],122,105)]}],feuerwehr:[Vt(0,150),Ft(1),{at:[780,1007],move:bi,drive:{speed:700,base:820,work:al},parts:[{areas:[4,5,6,7,8,9,10,11,13],box:!0,depth:120,cut:[14,15],ink:[1]},{areas:[3],box:!0,depth:60,at:[190,460],ink:[0],move:pa(.6)},{areas:[12],box:!0,depth:70,at:[1180,480],move:ol},ft(14,16,[370,890],118),ft(15,17,[1190,890],118)]}],zug:[Ft(0),{at:[810,1e3],move:bi,drive:{speed:560,base:750,surface:"rail"},puffs:[1080,310],parts:[{areas:[4,5,6,7,8,9,10,11,12,13,14],box:!0,depth:110,cut:[15,16,19,20],ink:[0]},ft(15,17,[400,870],130),ft(16,18,[700,870],130),ft(19,21,[960,910],90),ft(20,22,[1155,910],90)]}],flugzeug:[Ft(0),Vt(1,-220),Vt(2,200),Vt(3,-180),{at:[820,610],move:(e,t,n,i)=>{let s=t%7,r=2*Qn*li((s-1.5)/4);e.position.set(i.x+n*(300*ce(r)+40*ce(t)),i.y+n*(250*(1-wn(r))-200*Math.min(1,t)+18*ce(t*3)),-n*250),e.rotation.set(0,-n*.35,n*Sn(r)),e.scale.setScalar(1-.45*n)},others:Ty,parts:[{areas:[4,5,6,8,9,10,11,12],solid:[5,6,8,9,10,11,12],depth:125,ink:[0],under:[13,7]},{areas:[13],box:!0,pair:!0,depth:9,z:70,at:[1010,655],move:(e,t,n)=>{e.rotation.x=-n*e.userData.side*1.15}},{areas:[7],box:!0,pair:!0,depth:7,z:25,at:[350,600],move:(e,t,n)=>{e.rotation.x=-n*e.userData.side*1.1}},{areas:[14,15,16],depth:26,at:[1412,620],move:(e,t,n)=>{e.rotation.x=n*Sn(t*17)}}]}],rennwagen:[Ft(0),Vt(1,-160),yi([740,1005],1050,795,[{areas:[5,8,9,10],box:!0,depth:82,cut:[11,12],ink:[0],under:[6]},{areas:[3,4],depth:78,on:0,at:[740,690],under:[5,10]},{areas:[6],box:!0,depth:138,on:0,at:[250,640],under:[5]},{areas:[7],box:!0,depth:142,on:0,at:[1400,905]},ft(11,13,[335,865],140,122),ft(12,14,[1130,865],140,122)],{surface:"race",chase:0})],rennen:[Ft(0),Vt(1,120),zt([4,5],14,Mi(.1,3),{pivot:[620,330],stay:!0}),zt([6,7],14,Mi(.1,3,1),{pivot:[1070,330],stay:!0}),...[[8,430,670,1,-1.2],[18,1110,880,1.05,0],[28,480,1130,1.1,1.2]].map(([e,t,n,i,s],r)=>yi([t,n],900,375*i,[{areas:[e+1,e+2,e+3,e+4,e+5],box:!0,depth:44,cut:[e+6,e+7]},{areas:[e],box:!0,depth:28,on:0,at:[t+20*i,n-150*i],under:[e+1]},ft(e+6,e+8,[t-190*i,n-66*i],66*i,58),ft(e+7,e+9,[t+185*i,n-66*i],66*i,58)],{surface:"race",lane:s,chase:r*2.1}))],polizei:[Ft(0),Vt(1,-160),yi([800,1005],900,730,[{areas:[5,6,7,8,9,10,11],box:!0,depth:125,cut:[12,13],ink:[0,1]},{areas:[3,4],box:!0,depth:95,at:[742,440],move:ol},ft(12,14,[440,880],126),ft(13,15,[1170,880],126)],{puffs:[165,870]})],krankenwagen:[Ft(0),Vt(1,140),yi([790,1005],820,780,[{areas:[4,5,6,7,8,9,10,11],box:!0,depth:125,cut:[12,13],ink:[0]},{areas:[3],box:!0,depth:80,at:[865,350],move:ol},ft(12,14,[400,885],122),ft(13,15,[1180,885],122)])],bus:[Ft(0),Vt(1,-150),yi([675,1005],560,510,[{areas:dn(3,12),box:!0,depth:130,cut:[13,14],ink:[0]},ft(13,15,[420,885],122),ft(14,16,[930,885],122)],{puffs:[125,860]})],motorrad:[Ft(0),Vt(1,-150),yi([795,1005],950,830,[{areas:[3,5],box:!0,depth:34,at:[380,850],under:[7,8,9,10,11,12,16],move:os(155)},{areas:[4,6],box:!0,depth:30,at:[1210,850],under:[7],move:os(155)},{areas:[7],box:!0,pair:!0,depth:8,z:46,under:[13,15,12]},{areas:[8,9,10,11],box:!0,depth:44,under:[16,12]},{areas:[12,13],box:!0,depth:56,under:[14,15,16]},{areas:[14],depth:95,under:[15,17,18,12]},{areas:[15],pair:!0,depth:26,z:78},{areas:[16],pair:!0,depth:32,z:66},{areas:[17,18],depth:88,move:(e,t,n)=>{e.rotation.z=n*.06*ce(t*1.7)}}],{lean:1,puffs:[290,880]})],monstertruck:[Ft(0),Vt(1,-140),yi([785,1005],620,730,[{areas:[3],box:!0,depth:70,under:[10,11],dark:!0},{areas:[4,5,6,7,8,9],box:!0,depth:120,at:[785,640],under:[10,11],ink:[0,1],move:(e,t,n)=>{e.rotation.z=n*.03*ce(t*3)}},{areas:[10,12],box:!0,pair:!0,depth:62,z:170,at:[420,790],move:os(215)},{areas:[11,13],box:!0,pair:!0,depth:62,z:170,at:[1150,790],move:os(215)}],{surface:"dirt",lane:0,puffs:[317,320]})],muellauto:[Ft(0),Vt(1,130),yi([760,1005],520,795,[{areas:[3,4,6,8,9,10,11],box:!0,depth:115,cut:[13,14,15],ink:[0]},{areas:[5,7],box:!0,depth:112,at:[330,290],move:pa(-.95)},{areas:[12],box:!0,depth:40,at:[1135,470],move:ol},ft(13,16,[420,895],112),ft(14,17,[680,895],112),ft(15,18,[1215,895],112)],{work:al})],gueterzug:[Ft(0),Vt(1,160),...[[90,5,8],[590,14,17]].map(([e,t,n])=>yi([e+200,1e3],480,220,[{areas:[n,n+1],box:!0,depth:84,cut:[n+2,n+3]},t===5?{areas:[5,6,7],depth:78,under:[8]}:{areas:[14,15,16],box:!0,depth:60,under:[17]},ft(n+2,n+4,[e+90,940],60,90),ft(n+3,n+5,[e+310,940],60,90)],{surface:"rail",size:1.15})),yi([1300,1e3],480,260,[{areas:[23,24,25,26,27,28,29,30],box:!0,depth:88,cut:[31,32,33]},ft(31,34,[1170,935],65,92),ft(32,35,[1300,935],65,92),ft(33,36,[1430,935],65,92)],{surface:"rail",size:1.15,puffs:[1385,540]})],hubschrauber:[Ft(0),Vt(1,200),Vt(2,-220),Vt(3,180),{at:[787,600],move:ul(480,260,.7,50,.62),others:[dl(480,0),ul(420,500,.9,110,.65),dl(420,280)],parts:[{areas:[7,8,9,10,11,12],solid:[9,10,11,12],depth:170,under:[13,14,15,16]},{areas:[4],box:!0,pair:!0,depth:12,z:105},{areas:[5,6],box:!0,pair:!0,depth:10,z:95,under:[4]},{areas:[13,14],box:!0,depth:26,at:[787,252],move:(e,t,n)=>{e.rotation.y=n*Sn(t*15),e.scale.y=1-.65*n}},{areas:[15,16],box:!0,depth:8,z:34,at:[180,340],move:(e,t,n)=>{e.rotation.z=n*Sn(t*19)}}]}],schildkroete:[Ft(0),Vt(1,150),{at:[760,1040],move:nl(1,300,380,.45,0,.75),parts:[{areas:[3,7,8,9,10,11,12,13],solid:[7,8,9,10,11,12,13],depth:220,under:[6,14,15]},{areas:[6,16,17],solid:[6],depth:85,at:[1040,800],ink:[0],black:[0],under:[7,8],move:(e,t,n)=>{e.rotation.z=n*.12*ce(t*1.7),e.position.x-=n*90*li(ce(t*.7)*3-2)}},{areas:[14],depth:50,z:120,at:[530,870],ink:[1],move:rs(0)},{areas:[15],depth:50,z:120,at:[810,870],ink:[2],move:rs(Qn)},{areas:[4],depth:50,z:-120,at:[405,860],under:[14,8],move:rs(Qn)},{areas:[5],depth:50,z:-120,at:[925,860],under:[15,8],move:rs(0)}]}],pinguin:[Ft(0),{at:[770,1100],move:(e,t,n,i)=>{e.position.set(i.x+n*260*ce(t*.7),i.y,-n*200),e.rotation.set(0,n*.7*wn(t*.7)*Math.min(1,t),n*.13*ce(t*5)*Math.min(1,t)),e.scale.setScalar(1-.12*n)},parts:[{areas:[8,9,10,11,12,13,14,15,16,17,18],solid:[8,13,16,17,18],depth:200,black:[0,1],under:[6,7]},{areas:[4],depth:45,z:60,under:[8],move:(e,t,n)=>{e.position.y+=n*45*Math.max(0,ce(t*5))*Math.min(1,t)}},{areas:[5],depth:45,z:60,under:[8],move:(e,t,n)=>{e.position.y+=n*45*Math.max(0,-ce(t*5))*Math.min(1,t)}},{areas:[6],depth:32,at:[545,590],under:[8],move:(e,t,n)=>{e.rotation.z=-n*(.4+.35*ce(t*5))*Math.min(1,t)}},{areas:[7],depth:32,at:[995,590],under:[8],move:(e,t,n)=>{e.rotation.z=n*(.4+.35*ce(t*5))*Math.min(1,t)}}]},zt([19],45,(e,t,n,i)=>{let s=Math.max(0,t%3-1)/2;e.position.set(i.x,i.y+n*1300*s*(1-s),150*n),e.rotation.z=n*Sn(2*Qn*li(s))},{black:[2],stay:!0})],eule:[zt([0],110,iu,{stay:!0}),...dn(1,5).map((e)=>zt([e],22,as(.8+e*.2),{stay:!0})),{at:[800,660],move:(e,t,n,i)=>{let s=t*.8,r=Math.min(1,t);e.position.set(i.x+n*420*ce(s),i.y+n*r*(90+60*ce(s*2)+22*ce(t*7)),-n*350*(1-wn(s))),e.rotation.set(0,n*.8*ce(s),-n*.25*wn(s)*r),e.scale.setScalar(1-.25*n)},parts:[{areas:[11,12,13,14,15,16,17,18,19],solid:[11,17],depth:170,ink:[0,1],black:[0,1]},{areas:[9],depth:34,z:-10,at:[590,560],under:[11],move:(e,t,n)=>{e.rotation.z=-n*(.8+.7*ce(t*7))*Math.min(1,t)}},{areas:[10],depth:34,z:-10,at:[1010,560],under:[11],move:(e,t,n)=>{e.rotation.z=n*(.8+.7*ce(t*7))*Math.min(1,t)}}]}],roboter:[Ft(0),zt([1],40,as(1.4),{stay:!0}),{at:[800,1090],move:(e,t,n,i)=>{e.position.set(i.x+n*200*ce(t*.8),i.y,-n*250),e.rotation.y=n*.7*ce(t*1.3)},parts:[{areas:[13,14,19,20,21,22,23],box:!0,depth:120,ink:[1],under:[15]},{areas:[3,4,15,16,17,18,24,25],box:!0,depth:105,at:[800,480],ink:[0],black:[0,1],move:(e,t,n)=>{let i=Math.floor(t/1.2),s=li(t%1.2/.35),r=[0,.7,0,-.7,0,2*Qn];e.rotation.y=n*Sn(r[i%6]%(2*Qn)+(r[(i+1)%6]-r[i%6]%(2*Qn))*s)}},{areas:[5,6],box:!0,depth:50,at:[450,600],under:[14],move:(e,t,n)=>{e.rotation.x=n*1.1*ce(t*4)*Math.min(1,t)}},{areas:[7,8],box:!0,depth:50,at:[1150,600],under:[14],move:(e,t,n)=>{e.rotation.x=-n*1.1*ce(t*4)*Math.min(1,t)}},{areas:[9,11],box:!0,depth:60,at:[665,880],under:[14],move:(e,t,n)=>{e.rotation.x=-n*.4*ce(t*4)*Math.min(1,t)}},{areas:[10,12],box:!0,depth:60,at:[935,880],under:[14],move:(e,t,n)=>{e.rotation.x=n*.4*ce(t*4)*Math.min(1,t)}}]}],marienkaefer:[zt([1,2,3,4,5,6,7,8],40,il(.6),{pivot:[270,260]}),{at:[800,660],move:(e,t,n,i)=>{e.position.set(i.x+n*330*ce(t*.8),i.y+n*(150*ce(t*1.3)+12*ce(t*19)),-n*420*Math.min(1,t)),e.rotation.set(-n*.6,n*.35*ce(t*.8),-n*.45*ce(t*.8+.4))},parts:[{areas:[9,10,19,20],depth:90,z:-20,ink:[0,1,2,3,4],black:[0,1,2,3],under:[11,12],dark:!0},{areas:[11,13,14,15],depth:85,z:30,at:[800,350],move:(e,t,n)=>{let i=Math.min(1,t)*n;e.rotation.z=-i*(.55+.12*ce(t*24)),e.rotation.y=-i*.35}},{areas:[12,16,17,18],depth:85,z:30,at:[800,350],move:(e,t,n)=>{let i=Math.min(1,t)*n;e.rotation.z=i*(.55+.12*ce(t*24)),e.rotation.y=i*.35}}]}],krake:[{at:[800,560],move:(e,t,n,i)=>{e.position.set(i.x+n*160*ce(t*.7),i.y+n*(50+80*ce(t*1.8)),-n*250),e.rotation.y=n*.6*ce(t*.9)},parts:[{areas:[7,8,9,10,11,12,13,14],depth:190,ink:[0],black:[0,1],move:(e,t,n)=>{let i=n*.07*ce(t*3.6);e.scale.x=1+i,e.scale.y=1-i}},...[[1,600,640,1],[2,660,665,1],[3,750,670,1],[4,1e3,640,-1],[5,940,665,-1],[6,850,670,-1]].map(([e,t,n,i],s)=>({areas:[e],depth:48,z:-20,at:[t,n],under:[7],move:(r,a,o)=>{r.rotation.z=o*i*.28*ce(a*3.6-s%3*.7)*Math.min(1,a),r.rotation.y=o*.3*ce(a*2+s)}}))]},...dn(15,19).map((e)=>zt([e],30,nu(90+e*37%70,60),{stay:!0}))],rakete:[zt([0,1,2,3],110,Mi(.3,.8)),zt([4,5],80,hl,{solid:[4]}),...dn(6,11).map((e)=>zt([e],24,as(1.2+e*.17))),{at:[800,620],move:(e,t,n,i)=>{nu(1,720)(e,420*t*t/(t+1),n,i),e.position.x=i.x,e.rotation.y=n*Sn(t*1.4)},others:[(e,t,n,i)=>{let s=t*1.1*Math.min(1,t/2);e.position.set(i.x+n*520*(wn(s)-1)*.9+n*450,i.y*(1-n)+n*330*ce(s),-n*900),e.rotation.z=n*Sn(s),e.rotation.y=0,e.scale.setScalar(1-.35*n)},(e,t,n,i)=>{let r=(1700+700*t*t/(t+1.5))%3400-1700;e.position.set(i.x+n*r*.6,i.y+n*r*.8,-n*300),e.rotation.z=-n*.6435,e.scale.setScalar(1-.3*n)}],parts:[{areas:[12,13],depth:110,at:[800,935],move:(e,t,n)=>{e.scale.y=1+n*((bt.fire??0)+.18*ce(t*23)+.12*ce(t*37))}},{areas:[14,15],depth:26,z:-4},{areas:[14],depth:26,pair:!0,at:[800,800],move:(e,t,n)=>{e.rotation.y=n*e.userData.side*Qn/2}},{areas:dn(16,20),depth:185,ink:[0]}]}],boot:[Ft(0),Vt(1,-170),{at:[795,960],move:cl(300,14,.07),others:[cl(420,26,.16),cl(220,40,.24),cl(560,12,.05)],parts:[{areas:dn(2,11),solid:[2,7,8,9,10,11],depth:110,cut:[12,13]}]},zt([12,13],40,(e,t,n)=>{e.scale.y=1+n*.06*ce(t*2)},{pivot:[800,1200],stay:!0})],blume:[{at:[800,1080],move:Mi(.08,1.6),parts:[{areas:[1,2,3],depth:24,ink:[0,1]},{areas:dn(4,12),solid:[12],depth:80,z:30,at:[800,400],ink:[2],black:[0,1],move:(e,t,n)=>{e.rotation.z=n*.5*ce(t*1.6),e.rotation.y=n*.4*ce(t*.9)}}]},zt([13,14],60,Mi(.18,2.1,1),{solid:[14],pivot:[235,1090]}),zt(dn(15,18),55,nl(-1,420,420,1.5,120,1),{ink:[3],black:[2]})],eis:[zt(dn(0,8),50,il(.7),{solid:[0],pivot:[300,300]}),{at:[790,1090],move:ls(80,3.2,1.1),ground:[1096,260],parts:[{areas:[9],depth:26,z:-70,at:[950,480],under:[11]},{areas:[10],depth:170,at:[610,440],under:[12,13,15,16],move:rl(0)},{areas:[11],depth:170,at:[970,440],under:[12,13,15,16],move:rl(1)},{areas:[12,13],depth:185,z:26,at:[790,300],under:[14,15,16],move:rl(2)},{areas:[14],depth:58,z:26,at:[790,85],ink:[0],move:rl(3)},{areas:[15,19,20,21],depth:290},{areas:[16],depth:300,z:0},{areas:[17],depth:40},{areas:[18],depth:200}]},{at:[1370,1090],move:ls(120,4.1,.9),ground:[1096,130],parts:[{areas:[23,24,25],depth:128}]}],schneemann:[{at:[1325,1050],move:as(1),parts:[{areas:dn(1,5),depth:90}]},{at:[700,1130],move:ls(70,3,.8),parts:[{areas:[6,7,9,10,15,16,17,18],depth:170,ink:[0,1]},{areas:[8,11,12,13,14],depth:110,z:40,at:[700,480],ink:[2],black:[0,1],move:hl}]},{at:[225,1040],move:ls(110,4.3,1),parts:[{areas:[19,20,21],depth:75}]}],formen:[zt([0,1,2],150,as(1)),zt([3,4],110,as(-1.2)),zt([5,6],90,il(.9)),zt([7,8],90,as(1.3)),zt([9,10],120,iu),zt(dn(11,17),70,il(-.8),{pivot:[1300,860]})]},Ey=[ls(90,3,.8),as(1.1),Mi(.35,2.4),ls(60,4,1.2),hl],tp=(e,t)=>{let n=[...Ey,...J0];return n[(t+e*3)%n.length]};var Un=(e)=>Math.round(e*10)/10;function I(e,t,n,i=n,s=0){let r=s*Math.PI/180,a=Un(Math.cos(r)*n),o=Un(Math.sin(r)*n);return`M${Un(e-a)} ${Un(t-o)}A${n} ${i} ${s} 1 1 ${Un(e+a)} ${Un(t+o)}A${n} ${i} ${s} 1 1 ${Un(e-a)} ${Un(t-o)}Z`}var ne=(e,t,n,i,s=0)=>s?`M${e+s} ${t}h${n-2*s}a${s} ${s} 0 0 1 ${s} ${s}v${i-2*s}a${s} ${s} 0 0 1 ${-s} ${s}h${2*s-n}a${s} ${s} 0 0 1 ${-s} ${-s}v${2*s-i}a${s} ${s} 0 0 1 ${s} ${-s}Z`:`M${e} ${t}h${n}v${i}h${-n}Z`;function ln(e,t,n,i=.5,s=5){return Array.from({length:s*2},(r,a)=>{let o=-Math.PI/2+a*Math.PI/s,l=a%2?n*i:n;return`${a?"L":"M"}${Un(e+Math.cos(o)*l)} ${Un(t+Math.sin(o)*l)}`}).join("")+"Z"}var Ws=(e,t,n)=>`M${e} ${t+n}C${e-n*1.7} ${t-n*.1} ${e-n} ${t-n*1.2} ${e} ${t-n*.4}C${e+n} ${t-n*1.2} ${e+n*1.7} ${t-n*.1} ${e} ${t+n}Z`,Wt=(e,t,n)=>`M${e-1.5*n} ${t+.6*n}a${.6*n} ${.6*n} 0 0 1 ${.1*n} ${-1.2*n}a${.9*n} ${.9*n} 0 0 1 ${1.7*n} ${-.4*n}a${.75*n} ${.75*n} 0 0 1 ${1.1*n} ${1.6*n}Z`,ga=(e,t)=>Array.from({length:e},(n,i)=>t(i*360/e)),_a=(e,t,n,i)=>[Un(e+Math.cos(i*Math.PI/180)*n),Un(t+Math.sin(i*Math.PI/180)*n)],Ay=(e)=>e.replace(/(-?[\d.]+) (-?[\d.]+)/g,(t,n,i)=>`${1600-Number(n)} ${i}`),Tn=(e,t,n,...i)=>[...i.map((s)=>I(s,e,t)),...i.map((s)=>I(s,e,n))],np=["M560 590C430 640 330 620 280 540C250 490 190 520 200 580C220 720 420 780 620 690Z","M600 640C540 780 440 850 330 840C270 835 260 900 320 920C480 960 660 860 720 690Z","M700 660C690 820 640 920 560 980C510 1020 560 1080 620 1050C740 990 800 850 800 680Z"],Cy=(e,t,n,i)=>e.replace(/(-?[\d.]+) (-?[\d.]+)/g,(s,r,a)=>`${Un(t+Number(r)*i)} ${Un(n+Number(a)*i)}`),su=(e,t,n)=>[I(e+20*n,t-185*n,46*n),...["M-300 -70C-300 -130 -250 -145 -190 -150L-70 -155C-30 -165 0 -170 30 -165L110 -165C200 -150 290 -120 325 -75C335 -50 320 -35 295 -35L-280 -35C-295 -40 -300 -50 -300 -70Z","M-345 -245L-195 -245L-195 -205L-225 -205L-220 -145L-265 -140L-272 -205L-345 -205Z","M250 -60L370 -60L370 -22L250 -22Z","M-90 -95L240 -95L275 -62L-90 -62Z"].map((i)=>Cy(i,e,t,n)),I(e-60*n,t-112*n,32*n),...Tn(t-66*n,66*n,30*n,e-190*n,e+185*n)],ip=(e)=>[ne(e,730,400,170,14),ne(e+385,860,95,26,8),...Tn(940,60,26,e+90,e+310)],Hi={leer:{name:"Leeres Blatt",areas:[]},"leer-2":{name:"Zweites leeres Blatt",areas:[]},bagger:{name:"Bagger",areas:[I(210,200,100),"M0 1015C400 985 900 1035 1600 1000V1200H0Z","M1270 1012C1300 900 1370 850 1430 850S1560 920 1590 1002Z",ne(220,880,640,150,75),I(305,955,46),I(540,955,46),I(775,955,46),ne(430,835,220,50,10),"M230 620H510V840H200V660C200 635 210 620 230 620Z",ne(270,530,48,95,8),"M500 420H690L760 640V840H500Z","M535 462H668L718 630V690H535Z","M755 745H860V840H755Z","M775 805L985 330C1000 295 1045 285 1075 315L1100 345L1045 400L1022 388L855 830Z","M1005 330L1078 298L1218 745L1150 778Z","M1130 752L1235 728C1268 800 1255 885 1190 925L1025 905L1058 862L1112 850Z",I(812,802,24),I(1043,346,22),I(1184,756,20)],ink:["M235 690H470M235 740H470M235 790H470","M1025 905L1000 930M1080 912L1062 940M1135 919L1122 947"]},radlader:{name:"Radlader",areas:[I(1370,210,105),Wt(330,200,80),"M0 1005H1600V1200H0Z","M250 620H560V870H240C215 870 205 850 205 820V670C205 635 220 620 250 620Z","M540 400H810V870H540Z",ne(510,350,330,55,18),ne(578,440,196,210,12),"M790 690H985V870H790Z","M850 690L1160 835L1130 905L820 760Z","M1115 790L1185 765L1215 925H1420L1395 990H1160C1110 935 1095 860 1115 790Z",...Tn(870,138,62,370,880),ne(290,530,44,95,8)],ink:["M240 690H480M240 735H460"]},kipper:{name:"Kipplaster",areas:[I(200,190,95),Wt(1330,210,85),"M0 1005H1600V1200H0Z",ne(230,810,1150,70,10),"M250 490C330 380 440 330 520 350C600 280 720 300 770 350C860 340 930 410 960 490Z","M170 480H1020L965 800H320Z","M370 540H430L470 745H415Z","M590 540H650V745H590Z","M820 540H880L845 745H790Z","M1050 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1050Z","M1090 512H1225C1245 512 1255 522 1265 545L1310 655H1090Z",I(1368,765,25,32),...Tn(895,112,48,400,665,1225)],ink:["M1090 710H1150"]},mischer:{name:"Betonmischer",areas:[I(1400,190,95),Wt(330,170,75),"M0 1005H1600V1200H0Z",ne(200,810,1180,70,10),"M205 610L262 635L165 800L105 770Z",ne(850,690,90,125),"M300 700H400V815H300Z","M245 570C235 500 285 440 360 430L740 318C860 300 960 400 960 540S880 775 770 765L400 745C315 735 255 660 245 570Z","M470 398L560 371C640 500 650 640 600 756L515 751C560 630 550 510 470 398Z","M700 330L775 316C875 450 885 640 800 764L725 761C795 620 795 470 700 330Z","M170 370H330L300 490H215Z","M1050 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1050Z","M1090 512H1225C1245 512 1255 522 1265 545L1310 655H1090Z",I(1368,765,25,32),...Tn(895,112,48,380,640,1225)],ink:["M1090 710H1150"]},kran:{name:"Kran",areas:[I(1400,130,80),Wt(260,640,85),"M0 1010C400 980 1000 1030 1600 1000V1200H0Z",ne(520,940,300,90,12),ne(620,330,100,612),"M635 250L670 90L705 250Z","M250 250H1500L1470 330H250Z",ne(270,328,150,140,10),ne(722,328,125,130,14),ne(752,352,72,62,8),ne(1130,690,210,180,8),"M1165 640H1305L1290 692H1180Z",ne(1040,880,400,145),ne(1090,920,80,105),ne(1240,920,130,60)],ink:["M620 440L720 540L620 640L720 740L620 840L720 940M620 540H720M620 640H720M620 740H720M620 840H720","M340 330L420 250L500 330L580 250L660 330L740 250L820 330L900 250L980 330L1060 250L1140 330L1220 250L1300 330L1380 250L1450 330M670 90L1200 250M670 90L330 250","M1235 330V640","M1130 750H1340M1130 810H1340M1200 690V750M1270 750V810M1200 810V870"]},walze:{name:"Straßenwalze",areas:[I(220,190,95),Wt(1280,230,90),"M0 1005H1600V1200H0Z",ne(400,360,36,290),ne(720,360,36,260),ne(340,310,470,62,22),"M480 480C480 460 540 460 545 480L560 580H650V650H480Z","M300 640H700L770 590H1000C1040 590 1060 620 1060 660V860H300Z",ne(820,640,180,90,10),...Tn(850,155,68,430),I(1100,835,172),I(1100,835,110),I(1100,835,44),ne(1010,490,40,105,8)],ink:["M850 640V730M890 640V730M930 640V730M970 640V730","M640 560L690 510M665 485L715 535"]},traktor:{name:"Traktor",areas:[I(1370,200,110),"M0 760C300 640 600 740 900 690S1400 640 1600 720V1010H0Z","M0 1005H1600V1200H0Z","M420 330H740L770 600V820H400V560Z",ne(370,280,420,58,20),"M455 375H700L722 590H440Z","M755 560H1170C1220 560 1245 590 1245 640V820H755Z",ne(1190,620,56,150,8),ne(1010,400,42,162,8),I(1140,620,26),"M830 640H1080V730H830Z",I(470,800,208),I(1120,885,122),I(470,800,105),I(1120,885,55),I(470,800,34)],ink:["M870 640V730M920 640V730M970 640V730M1020 640V730"]},feuerwehr:{name:"Feuerwehrauto",areas:[Wt(320,180,80),I(1390,180,90),"M0 1005H1600V1200H0Z","M160 390H1060V460H160Z","M150 480H1020V880H150Z",ne(200,530,220,200,10),ne(460,530,220,200,10),ne(720,530,220,200,10),ne(150,770,870,56),"M1010 480H1290C1330 480 1350 500 1365 540L1410 700V880H1010Z","M1050 525H1160V680H1050Z","M1195 525H1285C1305 525 1315 535 1322 555L1362 680H1195Z","M1130 480V440C1130 415 1230 415 1230 440V480Z",I(1372,770,26,32),...Tn(890,118,50,370,1190)],ink:["M230 390V460M300 390V460M370 390V460M440 390V460M510 390V460M580 390V460M650 390V460M720 390V460M790 390V460M860 390V460M930 390V460M1000 390V460","M200 580H420M200 630H420M200 680H420M460 580H680M460 630H680M460 680H680M720 580H940M720 630H940M720 680H940"]},zug:{name:"Dampflok",areas:[I(1400,190,100),"M0 800C300 690 700 780 1000 740S1400 700 1600 780V1000H0Z",ne(-20,1e3,1640,44),"M0 1044H1600V1200H0Z","M1010 330H1150L1115 520H1045Z","M780 520C780 430 900 430 900 520Z",ne(540,510,680,270,60),ne(660,510,50,270),ne(950,510,50,270),ne(250,330,320,450),ne(205,270,410,66,24),ne(310,390,200,170,14),ne(230,775,1020,80,10),"M1240 790H1320L1420 985H1240Z",I(1225,645,34,62),...Tn(870,130,58,400,700),...Tn(910,90,38,960,1155)],ink:["M1275 800V985M1320 830V985M1365 890V985"]},flugzeug:{name:"Flugzeug",areas:[I(220,210,110),Wt(1330,260,95),Wt(330,960,95),Wt(1180,1030,80),"M330 560L200 330H320L500 540Z","M240 560C360 510 700 480 1000 480C1220 480 1380 540 1400 620C1390 700 1220 740 1000 740C700 740 380 700 240 560Z","M1180 497C1290 515 1370 560 1396 605H1230C1200 605 1180 590 1180 560Z","M270 575L150 640H290L420 620Z",I(560,595,34),I(690,590,34),I(820,587,34),I(950,586,34),I(1080,588,34),"M940 650L640 900H780L1090 660Z",I(1405,620,32),I(1418,510,22,85),I(1418,730,22,85)],ink:["M1250 690C1290 690 1320 675 1335 655"]},rennwagen:{name:"Rennwagen",areas:[I(230,200,100),Wt(1290,230,95),"M0 1005H1600V1200H0Z",I(740,610,92),"M752 560H824C838 590 838 625 826 652H752Z","M170 830C170 740 230 700 330 695L560 680C620 660 690 650 760 655L900 660C1100 690 1300 750 1450 850C1465 880 1450 910 1420 910H230C190 910 170 880 170 830Z","M90 500H380V575H325L335 700H240L230 575H90Z",ne(1310,880,220,54,16),"M620 790H1240C1300 810 1350 835 1385 862H620Z",I(500,790,66),"M900 662C1000 675 1090 700 1170 735L960 740Z",...Tn(865,140,64,335,1130)],ink:["M485 770L505 752V828"]},rennen:{name:"Autorennen",areas:[I(1440,120,75),Wt(230,130,60),ne(0,290,1600,130),ne(0,420,1600,780),"M610 60H630V330H610Z","M630 65C690 40 740 95 800 70V190C740 215 690 160 630 185Z","M1060 60H1080V330H1060Z","M1080 65C1140 40 1190 95 1250 70V190C1190 215 1140 160 1080 185Z",...su(430,670,1),...su(1110,880,1.05),...su(480,1130,1.1)]},polizei:{name:"Polizeiauto",areas:[I(230,200,100),Wt(1280,200,90),"M0 1005H1600V1200H0Z",ne(660,385,80,60,12),ne(745,385,80,60,12),"M170 880C160 770 190 700 310 680L450 650L590 475C610 450 640 435 680 435H920C965 435 1000 450 1030 480L1200 655C1340 670 1430 715 1440 880Z","M530 640L640 500C650 488 665 482 680 482H755V640Z","M800 640V482H915C945 482 970 490 990 510L1120 640Z","M168 770H1425C1436 800 1440 840 1440 880H170C166 840 164 800 168 770Z",ln(780,715,48),I(1375,740,34,26),I(205,740,22,34),...Tn(880,126,56,440,1170)],ink:["M778 482V860","M830 690H890"]},krankenwagen:{name:"Krankenwagen",areas:[I(220,170,90),Wt(1340,220,85),"M0 1005H1600V1200H0Z",ne(800,285,130,70,14),"M150 370C150 350 160 340 180 340H980V880H150Z","M980 450H1190C1235 450 1260 470 1280 510L1355 675C1405 690 1425 715 1425 765V880H980Z","M1030 500H1180C1205 500 1220 510 1230 532L1290 665H1030Z",ne(150,740,830,60),"M530 420H620V505H705V595H620V680H530V595H445V505H530Z",ne(220,420,150,130,16),ne(770,420,150,130,16),I(1380,775,26,32),...Tn(885,122,54,400,1180)],ink:["M1030 725H1090"]},bus:{name:"Bus",areas:[I(200,160,85),Wt(1290,160,75),"M0 1005H1600V1200H0Z","M130 380C130 330 160 300 210 300H1340C1400 300 1430 330 1440 390L1470 700V880H130Z",ne(190,370,190,190,20),ne(415,370,190,190,20),ne(640,370,190,190,20),ne(865,370,190,190,20),ne(1100,370,140,470,16),"M1285 370H1385L1412 610H1285Z","M130 640H1100V720H130Z",I(1430,780,26,34),I(150,790,20,34),...Tn(885,122,54,420,930)],ink:["M1170 370V840"]},motorrad:{name:"Motorrad",areas:[I(230,200,100),Wt(1330,210,85),"M0 1005H1600V1200H0Z",I(380,850,155),I(1210,850,155),I(380,850,88),I(1210,850,88),"M970 540L1020 520L1240 845L1190 865Z",ne(300,860,470,50,22),"M480 690L960 640L900 850L780 930H640L540 850L390 870L370 830Z",I(740,800,82),"M270 640C330 600 440 620 560 660H680L660 730H440C360 730 300 700 270 640Z","M640 660C680 560 830 530 950 570L1000 660L900 730H700Z",I(1050,600,52),"M560 660C520 520 580 400 690 365L790 400C810 490 770 580 690 665Z","M700 430L765 410L880 500L1000 490L1005 540L865 560L715 500Z","M560 640H700L830 740L780 900H850V940H700V900L725 765L570 725Z",I(745,280,102),"M765 230H845C856 265 855 300 842 335H765Z"]},monstertruck:{name:"Monstertruck",areas:[I(210,180,95),Wt(1360,190,80),"M0 1005H1600V1200H0Z",ne(330,640,900,70,16),"M150 460C150 440 165 430 185 430H590L690 270C700 255 715 250 735 250H960C985 250 1000 260 1015 280L1130 435C1290 445 1420 480 1430 560V660H150Z","M655 430L735 300H825V430Z","M870 430V300H950L1045 430Z","M180 600C300 480 360 600 470 510C520 600 640 480 720 560C800 500 900 520 1040 560C900 590 800 640 700 610C600 650 500 610 420 630C330 610 260 640 180 600Z",I(1390,560,28,34),ne(300,330,34,100),...Tn(790,215,96,420,1150)],ink:["M850 450V640","M890 480H940"]},muellauto:{name:"Müllauto",areas:[I(1410,190,90),Wt(1130,170,65),"M0 1005H1600V1200H0Z",ne(200,810,1180,70,10),"M330 330C330 290 360 270 400 270H980V810H330Z","M330 290L330 810H170L110 730V480L230 330C260 300 290 290 330 290Z",ne(395,340,520,70,12),"M150 520L270 480V640H150Z",Ws(655,590,100),"M1020 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1020Z","M1070 512H1225C1245 512 1255 522 1265 545L1310 655H1070Z",I(1368,765,25,32),ne(1090,420,90,50,12),...Tn(895,112,48,420,680,1215)],ink:["M1070 710H1130"]},gueterzug:{name:"Güterzug",areas:[I(230,180,95),Wt(800,210,90),"M0 700C260 560 500 640 800 600S1300 540 1600 640V1000H0Z",ne(-20,1e3,1640,44),"M0 1044H1600V1200H0Z",I(170,700,72),I(290,680,84),I(410,700,70),...ip(90),ne(610,560,110,200,10),ne(735,600,110,160,10),ne(860,540,110,220,10),...ip(590),"M1340 560H1430L1415 690H1355Z",ne(1240,670,260,200,44),ne(1090,510,180,370),ne(1065,460,230,60,22),ne(1125,565,110,110,12),ne(1080,855,440,44,10),"M1490 890H1540L1590 985H1500Z",I(1498,750,24,40),...Tn(935,65,28,1170,1300,1430)]},hubschrauber:{name:"Hubschrauber",areas:[I(1400,190,95),Wt(1e3,120,60),Wt(1280,1010,95),Wt(300,1050,75),ne(420,880,720,40,20),ne(560,800,34,90),ne(920,800,34,90),ne(765,270,44,120),"M620 500L160 440L130 330H210L280 420L700 430Z","M480 600C480 450 620 380 800 380C1000 380 1130 480 1150 640C1160 760 1060 820 900 820H700C560 820 480 730 480 600Z","M880 440C1010 450 1090 530 1100 650H880Z",ne(620,470,190,160,24),"M500 690H1140C1120 730 1100 755 1070 775H545C525 750 510 725 500 690Z","M300 230H1275C1295 230 1295 275 1275 275H300C280 275 280 230 300 230Z",I(787,252,40),"M155 330L175 200C185 190 200 195 200 210L190 335L215 470C210 485 195 485 185 475Z",I(180,340,26)]},schildkroete:{name:"Schildkröte",areas:[I(1370,200,105),Wt(300,220,85),"M0 1000C300 970 900 1020 1600 985V1200H0Z","M190 830L60 880L200 900Z",ne(330,830,150,200,60),ne(850,830,150,200,60),"M1000 780C1060 640 1090 520 1220 500C1360 490 1430 580 1410 680C1390 780 1260 800 1190 800C1150 860 1080 900 1000 890Z","M170 860C180 580 380 390 620 390S1060 580 1070 860Z","M140 830H1100C1130 830 1130 910 1100 910H140C110 910 110 830 140 830Z","M530 480H710L780 620L710 760H530L460 620Z","M480 455L500 485L425 620H255C300 540 380 480 480 455Z","M760 455L740 485L815 620H985C940 540 860 480 760 455Z","M425 655L500 790V820H200C205 760 220 700 240 655Z","M815 655L740 790V820H1040C1035 760 1020 700 1000 655Z",ne(450,850,160,210,60),ne(730,850,160,210,60),I(1280,600,42),I(1210,690,28,20)],ink:["M1290 710C1330 720 1360 710 1385 690","M490 1030V1055M530 1035V1058M570 1030V1055","M770 1030V1055M810 1035V1058M850 1030V1055"],black:[I(1292,602,20)]},pinguin:{name:"Pinguin",areas:[I(270,220,95),"M0 960C300 900 600 980 900 940S1400 910 1600 960V1200H0Z","M1130 940L1240 620L1330 740L1420 560L1560 930Z","M1175 810L1240 620L1310 713L1270 780L1230 750Z",I(650,1085,125,48),I(890,1085,125,48),"M530 560C420 620 350 760 380 880C450 860 530 780 560 700Z","M1010 560C1120 620 1190 760 1160 880C1090 860 1010 780 980 700Z","M770 200C930 200 1010 310 1010 450C1060 560 1080 700 1060 850C1040 1010 930 1080 770 1080S500 1010 480 850C460 700 480 560 530 450C530 310 610 200 770 200Z","M770 560C900 560 970 680 960 830C950 970 880 1040 770 1040S590 970 580 830C570 680 640 560 770 560Z","M770 345C800 270 940 280 940 400C940 490 860 520 770 520S600 490 600 400C600 280 740 270 770 345Z",I(695,385,40,46),I(845,385,40,46),"M700 445H840L770 515Z","M530 510C650 570 890 570 1010 510L1030 590C880 650 660 650 510 590Z","M870 590L960 565L1010 790L910 810Z","M590 260C600 130 680 90 770 90S940 130 950 260Z",ne(560,230,420,66,32),I(770,80,48),"M120 1090C200 1000 330 1000 400 1080L460 1030V1150L400 1105C330 1180 200 1175 120 1090Z"],black:[I(702,392,19),I(838,392,19),I(190,1075,12)]},eule:{name:"Eule",areas:[I(1350,230,130),ln(230,180,55),ln(480,100,38),ln(1130,110,34),ln(1480,520,40),ln(150,560,36),"M-20 960C400 920 1000 980 1620 930V1030C1000 1070 400 1020 -20 1050Z","M1250 940C1290 820 1400 780 1500 800C1480 900 1390 960 1250 940Z","M150 1040C180 1130 280 1170 380 1140C350 1060 260 1020 150 1040Z","M560 520C400 540 280 700 330 920C450 900 560 820 610 700Z","M1040 520C1200 540 1320 700 1270 920C1150 900 1040 820 990 700Z","M800 270C900 270 980 240 1060 150C1100 260 1080 340 1070 420C1130 600 1100 940 800 960C500 940 470 600 530 420C520 340 500 260 540 150C620 240 700 270 800 270Z","M800 600C920 600 980 700 960 800C940 890 880 930 800 930S660 890 640 800C620 700 680 600 800 600Z",I(670,440,130),I(930,440,130),I(670,440,78),I(930,440,78),"M750 510H850L800 620Z",I(690,960,70,34),I(910,960,70,34)],ink:["M710 700C730 730 770 730 790 700C810 730 850 730 870 700","M700 790C725 820 770 820 795 790C815 820 865 820 890 790"],black:[I(680,445,38),I(920,445,38)]},roboter:{name:"Roboter",areas:[I(230,230,110),ln(1370,250,95),"M0 1030H1600V1200H0Z",ne(785,90,30,130),I(800,85,46),"M500 560H410C350 560 320 600 320 650V790H400V670C400 650 410 640 430 640H500Z",I(360,830,68),"M1100 560H1190C1250 560 1280 600 1280 650V790H1200V670C1200 650 1190 640 1170 640H1100Z",I(1240,830,68),ne(610,880,110,160),ne(880,880,110,160),ne(560,1010,190,80,34),ne(850,1010,190,80,34),ne(740,460,120,80),ne(490,520,620,380,50),ne(580,200,440,280,60),I(700,320,62),I(900,320,62),ne(690,405,220,42,16),ne(560,590,250,170,24),I(900,640,44),I(1010,640,44),Ws(955,770,58),ne(560,800,250,50,20),ne(535,280,46,120,12),ne(1019,280,46,120,12)],ink:["M745 405V447M800 405V447M855 405V447","M590 690L640 640L690 710L740 630L780 680"],black:[I(705,325,26),I(895,325,26)]},marienkaefer:{name:"Marienkäfer",areas:["M0 1040C300 960 600 1080 900 1010S1400 980 1600 1040V1200H0Z",I(270,260,70),...ga(6,(e)=>I(..._a(270,260,105,e),52)),I(270,260,58),I(800,660,300,330),"M620 380C600 230 700 170 800 170S1000 230 980 380C900 330 700 330 620 380Z","M795 345C520 350 430 580 470 760C510 920 680 1000 795 1000Z","M805 345C1080 350 1170 580 1130 760C1090 920 920 1000 805 1000Z",I(650,500,58),I(570,700,58),I(700,850,58),I(950,500,58),I(1030,700,58),I(900,850,58),I(725,265,34,42),I(875,265,34,42)],ink:["M730 180C710 110 660 80 610 80","M870 180C890 110 940 80 990 80","M750 325C775 345 825 345 850 325","M490 540L360 480L310 510M462 700H320L280 740M520 850L400 920L390 970","M1110 540L1240 480L1290 510M1138 700H1280L1320 740M1080 850L1200 920L1210 970"],black:[I(610,80,16),I(990,80,16),I(730,272,15),I(870,272,15)]},krake:{name:"Krake",areas:["M0 1090C300 1040 600 1120 900 1080S1400 1050 1600 1100V1200H0Z",...np,...np.map(Ay),"M800 150C1020 150 1110 320 1080 510C1065 640 1000 710 800 710S535 640 520 510C490 320 580 150 800 150Z",I(690,430,72,84),I(910,430,72,84),I(620,560,36,24),I(980,560,36,24),I(700,260,38),I(810,225,28),I(900,280,34),I(180,330,44),I(260,200,28),I(1410,300,48),I(1330,170,26),I(1450,160,20)],ink:["M730 580C760 630 840 630 870 580"],black:[I(700,445,32),I(900,445,32)]},fisch:{name:"Fisch",areas:["M0 1040C260 960 460 1090 800 1030S1340 970 1600 1050V1200H0Z","M180 1090C120 960 240 900 180 760C300 880 220 960 270 1090Z","M1390 1090C1330 950 1450 860 1400 700C1530 850 1440 950 1490 1090Z","M1080 600C1220 470 1330 380 1430 350C1390 500 1390 700 1430 850C1330 820 1220 730 1080 600Z","M560 370C640 220 860 190 990 260C950 330 960 390 1000 450Z","M640 820C680 930 800 970 890 930C860 870 870 830 900 780Z","M240 600C360 360 640 310 840 370C980 410 1100 510 1170 600C1100 690 980 790 840 830C640 890 360 840 240 600Z","M800 361C850 520 850 680 800 841L840 830C980 790 1100 690 1170 600C1100 510 980 410 840 370Z","M960 420C1000 540 1000 660 960 780C1050 730 1120 670 1170 600C1120 530 1050 470 960 420Z","M240 600C290 500 360 440 440 400C530 520 530 690 440 800C360 760 290 700 240 600Z","M590 610C660 520 760 540 780 620C760 710 660 720 590 610Z",I(385,545,48),I(190,330,42),I(270,210,30),I(160,130,22),I(1240,180,34),I(1330,100,22)],ink:["M262 640C310 670 350 668 385 640"],black:[I(375,548,20)]},schmetterling:{name:"Schmetterling",areas:["M780 560C700 300 430 90 220 180C60 260 160 600 400 640C560 660 700 620 780 560Z","M820 560C900 300 1170 90 1380 180C1540 260 1440 600 1200 640C1040 660 900 620 820 560Z","M780 610C640 620 380 700 340 880C310 1060 520 1120 640 1020C730 940 780 760 780 610Z","M820 610C960 620 1220 700 1260 880C1290 1060 1080 1120 960 1020C870 940 820 760 820 610Z",I(360,350,105,90,30),I(1240,350,105,90,-30),I(570,470,70,50,35),I(1030,470,70,50,-35),Ws(520,880,75),Ws(1080,880,75),I(660,740,44),I(940,740,44),"M800 440C860 440 862 560 852 700C842 860 826 980 800 1010C774 980 758 860 748 700C738 560 740 440 800 440Z","M752 600H848L853 700H747Z","M753 800H847L836 890H764Z",I(800,380,88)],ink:["M760 304C740 200 690 140 620 130","M840 304C860 200 910 140 980 130","M762 405C785 435 815 435 838 405"],black:[I(618,130,17),I(982,130,17),I(768,365,12),I(832,365,12)]},katze:{name:"Katze",areas:["M0 1000H1600V1200H0Z","M1060 960C1300 1000 1440 860 1390 690C1360 590 1250 600 1260 690C1275 790 1200 850 1040 820Z","M560 1080C500 880 580 660 800 660S1100 880 1040 1080Z",I(800,930,130,150),"M480 430C440 270 450 150 480 100C580 130 660 200 700 270Z","M1120 430C1160 270 1150 150 1120 100C1020 130 940 200 900 270Z","M520 330C505 250 505 200 515 170C570 195 610 235 635 275Z","M1080 330C1095 250 1095 200 1085 170C1030 195 990 235 965 275Z","M800 220C1010 220 1150 340 1150 490C1150 650 1000 750 800 750S450 650 450 490C450 340 590 220 800 220Z","M750 223C770 290 780 320 800 350C820 320 830 290 850 223Z",I(650,460,62,72),I(950,460,62,72),"M755 555H845C845 595 820 610 800 615C780 610 755 595 755 555Z",I(660,1080,110,62),I(940,1080,110,62),I(250,990,120),"M150 925C220 950 300 1020 330 1080L275 1107C250 1040 190 980 130 985Z"],ink:["M800 615V650C780 690 720 690 700 655M800 650C820 690 880 690 900 655","M600 590L400 560M600 625L410 650M1000 590L1200 560M1000 625L1190 650","M630 1060V1100M690 1060V1100M910 1060V1100M970 1060V1100"],black:[I(655,468,26,44),I(945,468,26,44)]},dino:{name:"Dinosaurier",areas:[I(1330,210,100),"M0 960C300 880 620 940 900 930S1400 880 1600 950V1200H0Z","M560 620L590 480L690 560Z","M680 560L740 410L830 520Z","M820 520L910 390L980 520Z","M970 520L1080 430L1110 570Z","M1100 570L1210 520L1210 660Z",ne(620,820,120,250,40),ne(980,820,120,250,40),"M330 220C430 190 530 250 530 360C530 500 540 560 600 580C760 480 1000 480 1130 610C1220 700 1330 790 1500 770C1420 900 1240 930 1120 890C960 960 720 960 580 880C430 800 390 660 390 480C300 500 190 470 180 390C170 300 250 240 330 220Z","M610 860C740 930 960 930 1090 860C1020 800 960 780 850 780S690 800 610 860Z",ne(500,830,130,260,40),ne(860,840,130,250,40),I(720,650,52),I(870,620,60),I(1010,690,48),I(375,310,38),"M170 1130C120 1010 150 930 210 860C270 930 300 1010 250 1130Z"],ink:["M205 415C260 435 310 430 350 405","M210 900V1130","M530 1060V1090M565 1060V1090M600 1060V1090","M890 1060V1090M925 1060V1090M960 1060V1090"],black:[I(368,314,17),I(228,335,8)]},haus:{name:"Haus",areas:[I(1390,200,110),Wt(330,220,90),"M0 900C360 820 700 880 1000 860S1420 840 1600 900V1200H0Z",ne(1e3,230,100,240),ne(480,540,700,480),"M400 560L830 200L1260 560Z",I(830,420,62),ne(740,720,180,300,20),ne(550,640,140,150),ne(970,640,140,150),ne(225,780,70,260),"M260 380C400 380 440 520 400 600C470 700 400 830 260 830S50 700 120 600C80 520 120 380 260 380Z",I(190,600,34),I(310,540,34),I(290,710,34),"M740 1020H920L1010 1200H650Z",...ga(5,(e)=>I(..._a(1370,960,48,e),34)),I(1370,960,30)],ink:["M620 640V790M550 715H690M1040 640V790M970 715H1110","M1370 1042V1160M1370 1120C1400 1080 1430 1080 1450 1090C1440 1120 1410 1140 1370 1120"],black:[I(885,870,13)]},auto:{name:"Auto",areas:[I(230,220,100),Wt(1150,210,100),"M0 760C260 560 520 720 760 700S1300 560 1600 740V900H0Z",ne(0,900,1600,300),ne(120,1060,220,40),ne(520,1060,220,40),ne(920,1060,220,40),ne(1320,1060,220,40),"M420 640L560 400C575 375 600 360 640 360H960C1000 360 1020 375 1040 400L1180 640Z","M510 630L620 440H770V630Z","M820 630V440H970L1080 630Z","M240 880C220 740 260 650 400 630H1180C1310 650 1390 700 1390 880Z","M240 880H1390V800H236Z",I(1330,735,40,46),I(275,735,26,42),I(500,890,130),I(1130,890,130),ln(500,890,78),ln(1130,890,78),ln(700,725,52)],ink:["M795 640V800","M850 700H910"]},rakete:{name:"Rakete",areas:[I(280,290,150),I(230,240,34),I(340,330,44),I(250,370,24),I(1330,850,130),"M1130 905C1090 870 1180 820 1330 790S1590 770 1560 820S1480 890 1330 920S1160 940 1130 905Z",ln(1240,230,80),ln(1450,440,48),ln(200,720,56),ln(420,1010,70),ln(1130,1080,44),ln(560,140,40),"M700 940C640 1040 720 1090 800 1180C880 1090 960 1040 900 940Z","M745 940C720 1000 760 1040 800 1090C840 1040 880 1000 855 940Z","M640 640C520 700 480 820 490 960L680 890Z","M960 640C1080 700 1120 820 1110 960L920 890Z","M800 90C960 230 1000 420 980 620C970 740 940 850 900 930H700C660 850 630 740 620 620C600 420 640 230 800 90Z","M800 90C880 160 930 245 957 330H643C670 245 720 160 800 90Z",I(800,480,95),I(800,480,62),"M622 660H978C972 710 962 750 950 790H650C638 750 628 710 622 660Z"],ink:["M800 830V930"]},boot:{name:"Segelboot",areas:[I(240,230,115),Wt(1280,250,95),"M770 150V760H730V150Z","M790 180C1010 330 1130 520 1160 740H790Z","M710 270C560 400 460 560 430 740H710Z","M790 560H1109C1130 610 1150 670 1160 740H790Z","M750 60L890 110L750 160Z","M300 790H1290C1250 930 1160 1010 1080 1040H500C410 1010 330 930 300 790Z","M300 790H1290C1280 825 1268 855 1254 880H334C318 855 308 825 300 790Z",I(560,955,40),I(790,955,40),I(1020,955,40),"M0 980C130 920 200 920 320 980S520 1040 640 980S840 920 960 980S1160 1040 1280 980S1480 920 1600 980V1200H0Z","M0 1100C130 1050 200 1050 320 1100S520 1150 640 1100S840 1050 960 1100S1160 1150 1280 1100S1480 1050 1600 1100V1200H0Z"],ink:["M1240 520C1280 470 1320 470 1350 510C1380 470 1420 470 1460 520"]},blume:{name:"Blume",areas:["M0 1030C300 950 700 1010 1000 990S1400 960 1600 1030V1200H0Z","M780 640H820C830 800 830 950 825 1080H775C770 950 770 800 780 640Z","M780 930C660 760 480 760 380 800C440 940 620 1010 780 930Z","M820 860C940 690 1120 690 1220 730C1160 870 980 940 820 860Z",...ga(8,(e)=>I(..._a(800,400,205,e),125,82,e)),I(800,400,125),"M210 1090C190 980 200 900 230 850H260C250 920 250 1000 260 1090Z","M120 700C160 720 190 710 235 640C280 710 310 720 350 700C370 830 320 880 235 880S100 830 120 700Z",I(1370,560,92,60,-20),I(1350,490,70,42,60),I(1290,580,46),"M1370 505L1420 525L1405 620L1350 615Z"],ink:["M770 920C650 850 540 820 450 820","M830 850C950 780 1060 750 1150 750","M765 430C785 455 815 455 835 430","M1262 545C1240 510 1220 505 1200 510M1285 535C1275 500 1260 485 1240 480"],black:[I(762,385,13),I(838,385,13),I(1278,575,8)]},eis:{name:"Eisbecher",areas:[I(300,300,90),...ga(8,(e)=>I(..._a(300,300,150,e),44,22,e)),"M1010 60L1080 85L960 480L890 460Z",I(610,440,175),I(970,440,175),I(790,300,185),"M605 300C610 150 700 100 790 100S970 150 975 300C955 350 915 350 900 305C885 380 825 380 805 315C785 370 725 370 710 310C690 350 625 350 605 300Z",I(790,85,58),"M400 520H1180C1160 740 1020 850 790 850S420 740 400 520Z","M370 480H1210V560H370Z","M750 845H830V1010H750Z","M560 1090C580 1020 690 1000 790 1000S1000 1020 1020 1090Z",Ws(790,690,70),I(600,660,34),I(980,660,34),ne(0,1090,1600,110),"M1240 1090C1230 1000 1290 950 1370 950S1510 1000 1500 1090Z","M1240 1020C1210 930 1300 860 1370 860S1530 930 1500 1020C1470 1050 1440 1050 1420 1020C1400 1050 1340 1050 1320 1020C1300 1050 1270 1050 1240 1020Z",I(1370,840,34)],ink:["M795 32C800 0 830 -10 860 -10"]},schneemann:{name:"Schneemann",areas:["M0 940C300 860 600 930 900 910S1350 880 1600 940V1200H0Z",ne(1290,900,70,150),"M1325 480L1530 920H1120Z","M1325 330L1490 680H1160Z","M1325 200L1440 450H1210Z",ln(1325,190,56),I(700,910,245,225),I(700,600,180,165),I(700,370,135),"M560 470C650 520 750 520 840 470L860 540C750 590 650 590 540 540Z","M780 545L870 520L920 720L830 740Z","M590 110H810V270H590Z","M590 215H810V270H590Z",ne(520,260,360,48,20),"M700 370L870 405L700 425Z",I(700,640,22),I(700,720,22),I(700,850,26),I(700,960,26),ne(130,850,190,190),"M205 850H245V1040H205Z","M225 850C160 850 130 790 170 770S225 810 225 850C225 810 240 750 280 770S290 850 225 850Z"],ink:["M545 560L350 420M430 478L410 390M430 478L340 480","M865 560L1060 430M975 487L1000 400M975 487L1065 495","M640 440C670 475 730 475 750 450"],black:[I(652,350,15),I(748,350,15)]},formen:{name:"Formen",areas:[I(300,310,200),I(300,310,125),I(300,310,55),ne(600,110,400,400,40),ne(700,210,200,200,24),ln(1300,320,230),ln(1300,325,105),"M300 640L530 1060H70Z","M300 800L400 990H200Z",Ws(800,860,210),Ws(800,850,95),...ga(6,(e)=>I(..._a(1300,860,135,e),85)),I(1300,860,70)]}};var lu=xt/2-1005,Ry=.33,sp=5600,ru=2050,au=520;function ou(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"));let s=new Us(i);return s.colorSpace=Ls,s.anisotropy=8,s}var fn=(e,t,n,i,s,r)=>{e.fillStyle=t,e.fillRect(n,i,s,r)},Iy={road(e){fn(e,"#50545e",0,0,256,256),fn(e,"#f4f1e8",10,0,8,256),fn(e,"#f4f1e8",238,0,8,256),fn(e,"#f4f1e8",124,50,8,156)},race(e){fn(e,"#474b55",0,0,256,256);for(let t of[0,238])for(let n=0;n<4;n++)fn(e,n%2?"#f7f4ec":"#d8322c",t,n*64,18,64);for(let t of[88,164])fn(e,"#c9ccd2",t,70,4,116)},dirt(e){fn(e,"#b98a5a",0,0,256,256),fn(e,"#a27547",40,0,52,256),fn(e,"#a27547",164,0,52,256);for(let t=0;t<40;t++)fn(e,t%2?"#cda274":"#94683d",t*71%250,t*113%250,6,6)},rail(e){fn(e,"#a89c8e",0,0,256,256);for(let t=0;t<60;t++)fn(e,t%2?"#bdb2a5":"#8f8478",t*71%250,t*113%250,8,8);for(let t=0;t<4;t++)fn(e,"#7a5233",14,16+t*64,228,30);for(let t of[52,192])fn(e,"#59606b",t,0,12,256),fn(e,"#dfe4ea",t+3,0,5,256)}};class cu{track;group=new Bt;grow=[];fade=[];bare;constructor(e,t,n,i,s=!1){this.track=e;this.group.position.y=lu,this.ground(n,i),this.bare=s;let r=t==="rail"?e.width*.68:e.width,a=Math.max(1,Math.round(e.len/r));if(s){this.trees(r),this.group.traverse((c)=>{c.frustumCulled=!1});return}let o=ou(256,256,Iy[t]);o.wrapS=o.wrapT=uo,this.layer(new Et(this.ribbon(r,a),new Dt({map:o,side:mn,specular:526344})),2);let l=this.sides(r);if(l)this.layer(new Et(l,new Dt({color:e.bank?10254930:12173e3,side:mn,specular:0})),1);if(t==="race")this.line(r);if(!e.bank)this.pillars(r);this.trees(r),this.group.traverse((c)=>{c.frustumCulled=!1})}layer(e,t){let n=e.material;n.transparent=!0,e.renderOrder=t-10,this.fade.push(n),this.group.add(e)}ground(e,[t,n,i,s]){let r=ou(i,s,(o)=>{o.drawImage(e,t,n,i,s,0,0,i,s);let l=o.getImageData(0,0,i,s).data,c=0,h=0;for(let u=0;u<l.length;u+=164)if(h++,Math.min(l[u],l[u+1],l[u+2])>238)c++;if(c>h*.75)o.globalCompositeOperation="multiply",fn(o,"#a9d67c",0,0,i,s)});r.wrapS=r.wrapT=po,r.repeat.set(sp/i,(ru+au)/s/1.4);let a=new Et(new es(sp,ru+au),new Dt({map:r,specular:0}));a.rotation.x=-Math.PI/2,a.position.z=(au-ru)/2,this.layer(a,0)}edges(e){let t=this.track.points,n=t.length-1;return t.map((i,s)=>{let r=t[s<n?s+1:this.track.loop?1:n],a=t[s>0?s-1:this.track.loop?n-1:0],o=r.x-a.x,l=r.z-a.z,c=Math.hypot(o,l)*2/e;return{l:[i.x+l/c,i.z-o/c],r:[i.x-l/c,i.z+o/c],h:i.h+2}})}ribbon(e,t){let n=[],i=[],s=[],r=[],a=this.edges(e);return a.forEach(({l:o,r:l,h:c},h)=>{if(n.push(o[0],c,o[1],l[0],c,l[1]),i.push(0,h/(a.length-1)*t,1,h/(a.length-1)*t),s.push(0,1,0,0,1,0),h){let u=h*2;r.push(u-2,u-1,u,u-1,u+1,u)}}),rp(n,s,r,i)}sides(e){let t=[],n=[],i=[],s=this.edges(e),{bank:r}=this.track;for(let a of["l","r"])s.forEach((o,l)=>{let c=s[l+1];if(!c||Math.max(o.h,c.h)<5)return;let h=t.length/3,u=(d)=>r?0:Math.max(0,d-34);t.push(o[a][0],o.h-1,o[a][1],c[a][0],c.h-1,c[a][1],o[a][0],u(o.h),o[a][1],c[a][0],u(c.h),c[a][1]);for(let d=0;d<4;d++)n.push(0,.3,.95);i.push(h,h+2,h+1,h+1,h+2,h+3)});return t.length?rp(t,n,i):null}line(e){let t=ou(256,64,(r)=>{for(let a=0;a<32;a++)fn(r,(a+(a>>4))%2?"#1d1f25":"#ffffff",a%16*16,(a>>4)*32,16,32)}),n=this.track.pose(this.track.start+330,40),i=new Et(new es(e*.86,e*.2),new Dt({map:t,specular:0})),s=new Bt;i.rotation.set(-Math.PI/2,0,Math.PI/2),this.layer(i,3),s.position.set(n.x,n.h+5,n.z),s.rotation.y=n.yaw,s.add(i),this.group.add(s)}pillars(e){let{points:t}=this.track,n=t.filter((i)=>i.h>90);for(let i=8;i<n.length;i+=14){let s=n[i];if(t.some((l)=>l.h<20&&Math.hypot(l.x-s.x,l.z-s.z)<e*.78))continue;let r=new Bt,a=new Et(new kn(34,s.h-30,e*.6),new Dt({color:10725813}));a.position.y=(s.h-30)/2,r.add(a),r.position.set(s.x,0,s.z);let o=this.track.pose(t.indexOf(s)/(t.length-1)*this.track.len,40);r.rotation.y=o.yaw,this.grow.push(r),this.group.add(r)}}trees(e){let t=new Ki(1,1,9),n=new Hn(1,1,1,7),i=new Dt({color:9067060}),s=[3119692,5747007,2064984].map((r)=>new Dt({color:r,specular:0}));for(let r=0;r<46;r++){let a=(r*.618034%1-.5)*3900,o=-230-r*.754878%1*1700,l=130+r*37%90;if(this.bare?o>-760:this.track.points.some((u)=>Math.hypot(u.x-a,u.z-o)<e/2+95||u.z<o&&o-u.z<230&&Math.abs(u.x-a)<60))continue;let c=new Bt,h=(u,d,f,_,x)=>{let g=new Et(u,d);g.scale.set(f,_,f),g.position.y=x,c.add(g)};h(n,i,l*.08,l*.4,l*.2),h(t,s[r%3],l*.36,l*.65,l*.6),h(t,s[r%3],l*.26,l*.5,l*.92),c.position.set(a,0,o),this.grow.push(c),this.group.add(c)}}frame(e,t){this.group.rotation.x=Ry*e;for(let n of this.fade)n.opacity=Math.min(1,e*1.6);this.grow.forEach((n,i)=>{if(n.scale.setScalar(Math.max(.001,e)),n.children.length>1)n.rotation.z=.03*Math.sin(t*1.6+i)})}}function rp(e,t,n,i){let s=new $t;if(s.setAttribute("position",new Zt(new Float32Array(e),3)),s.setAttribute("normal",new Zt(new Float32Array(t),3)),i)s.setAttribute("uv",new Zt(new Float32Array(i),2));return s.setIndex(n),s}function hu(e,t){let n=new Et(new oa(1,28),new Ns({color:1053466,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.scale.set(e,t,1),n.position.y=4,n.renderOrder=-5,n}var cs="#fffdf7",It=192,fu=30,Ly=(e)=>[1,3,5].map((t)=>parseInt(e.slice(t,t+2),16)),uu=(e,t,n)=>`rgb(${e.map((i)=>Math.round(i+(t-i)*n)).join()})`;function Py(e){let t=(n)=>{let i=(n+e*12/fu)%12;return Math.round(255*(.55-.43*Math.max(-1,Math.min(i-3,9-i,1))))};return[t(0),t(8),t(4)]}function du(e,t,n,i){for(let s of[-It,0,It])for(let r of[-It,0,It])e.save(),e.translate(t+s,n+r),i(),e.restore()}function Dy(e,t){let n=document.createElement("canvas");n.width=n.height=It;let i=n.getContext("2d"),s=uu(t,255,.5),r=uu(t,0,.24),a=uu(t,0,0),o=20+e,l=()=>(o=o*16807%2147483647)/2147483647;if(i.fillStyle=a,e!==1)i.fillRect(0,0,It,It);i.lineCap="round";let c=(h,u)=>{let d=It/h;for(let f=0;f<h*h;f++){let _=Math.floor(f/h);du(i,(f%h+(_%2?.75:.25))*d,(_+.5)*d,()=>u(f))}};switch(e){case 1:for(let h=0;h<It;h+=3)for(let u=0;u<It;u+=3)if(l()<.78)i.fillStyle=l()<.25?r:a,i.fillRect(u,h,3,3);break;case 2:for(let h=0;h<620;h++){i.fillStyle=["#fff",s,r][Math.floor(l()*3)];let u=l()*It,d=l()*It,f=2+l()*4,_=l()*3;du(i,u,d,()=>{i.rotate(_),i.fillRect(-f/2,-f/2,f,f)})}break;case 3:i.fillStyle=s,c(4,()=>{i.beginPath(),i.arc(0,0,13,0,7),i.fill()});break;case 4:i.strokeStyle=s,i.lineWidth=17,i.lineCap="butt";for(let h=-It;h<=It*2;h+=It/4)i.beginPath(),i.moveTo(h-20,-20),i.lineTo(h+It+20,It+20),i.stroke();break;case 5:i.fillStyle=s,c(4,()=>{i.beginPath();for(let h=0;h<10;h++){let u=-Math.PI/2+h*Math.PI/5,d=h%2?8:18;i.lineTo(Math.cos(u)*d,Math.sin(u)*d)}i.fill()});break;case 6:i.fillStyle=s,c(4,()=>{i.beginPath(),i.moveTo(0,15),i.bezierCurveTo(-27,-3,-14,-20,0,-7),i.bezierCurveTo(14,-20,27,-3,0,15),i.fill()});break;case 7:{let h=It/6;for(let u=0;u<36;u++)if((u+Math.floor(u/6))%2)i.fillStyle=s,i.fillRect(u%6*h,Math.floor(u/6)*h,h,h);break}case 8:i.strokeStyle=s,i.lineWidth=11;for(let h=0;h<=It;h+=It/4){i.beginPath();for(let u=-12;u<=It+12;u+=4)i.lineTo(u,h+Math.sin(u/It*Math.PI*4)*11);i.stroke()}break;case 9:i.lineWidth=3;for(let h=0;h<520;h++){i.strokeStyle=[s,r,a][h%3];let u=l()*It,d=l()*It,f=l()*12-6;du(i,u,d,()=>{i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(f/3,12,f,22),i.stroke()})}break;case 10:{let h=It/6,u=It/3;i.fillStyle=s;for(let d=0;d<6;d++){i.fillRect(0,d*h,It,5);for(let f=0;f<3;f++)i.fillRect(f*u+(d%2?u/2:0),d*h,5,h)}break}case 11:{let h=It/4;i.lineWidth=5,i.strokeStyle=s;for(let u=9;u>=-1;u--)for(let d=-1;d<=4;d++)i.beginPath(),i.arc((d+(u&1?1:.5))*h,u*h/2,h/2,0,Math.PI),i.fillStyle=u&1?a:r,i.fill(),i.stroke();break}}return n}var ap=new Map;function pu(e,t,n=0){let i=`${e}/${t}/${t===Fn?n:0}`,s=ap.get(i);if(!s)ap.set(i,s=Dy(e,t===Fn?Py(n):Ly(Vi[t])));return s}var op=new Map;function lp(e,t,n,i=0){if(t===ni)return cs;let s=`${t}/${n}/${n===Fn?i:0}`,r=op.get(s);if(!r)op.set(s,r=e.createPattern(pu(t,n,i),"repeat"));return r}var Ny=640,Uy=12;class Xs{name;size;loop;bank;points;len;start;width;constructor(e,t,n,i,s=!0,r=[0,0]){this.name=e;this.size=t;this.loop=n;this.bank=s;let a=new ca(i.map(([h,u,d])=>new O(h,d??0,u)),n);a.arcLengthDivisions=2e3,this.len=a.getLength();let o=Math.round(this.len/Uy);this.points=a.getSpacedPoints(o).map((h)=>({x:h.x,h:Math.max(0,h.y),z:h.z})),this.width=Ny*t;let l=0,c=1/0;for(let h=0;h<o;h++){let u=this.points[h],d=Math.hypot(u.x-r[0],u.z-r[1]);if(d<c&&this.points[h+1].x>u.x)c=d,l=h}this.start=l*this.len/o}at(e){let t=this.points.length-1,n=(this.loop?(e%this.len+this.len)%this.len:e)/this.len*t,i=Math.max(0,Math.min(t-1,Math.floor(n))),s=this.points[i],r=this.points[i+1],a=n-i;return{x:s.x+(r.x-s.x)*a,h:s.h+(r.h-s.h)*a,z:s.z+(r.z-s.z)*a}}pose(e,t,n=0){let i=this.loop?e:(e%this.len+this.len)%this.len,s=this.at(i-t/2),r=this.at(i+t/2),a=this.at(i),o=r.x-s.x,l=r.z-s.z,c=Math.hypot(o,l),h=Math.atan2((r.x-a.x)*(a.z-s.z)-(r.z-a.z)*(a.x-s.x),(r.x-a.x)*(a.x-s.x)+(r.z-a.z)*(a.z-s.z));return{x:(s.x+r.x)/4+a.x/2-l/c*n,h:(s.h+r.h)/2,z:(s.z+r.z)/4+a.z/2+o/c*n,yaw:Math.atan2(-l,o),pitch:Math.atan2(r.h-s.h,c),bend:h/(t/2)}}}var cp=(e,t)=>Array.from({length:e},(n,i)=>t(i*2*Math.PI/e)),{sin:Zs,cos:Cr,abs:mu,PI:xa}=Math,hp=(e,t,n,i)=>Array.from({length:9},(s,r)=>[e+i*n*Zs(r*xa/8),t-n*Cr(r*xa/8)]),fl=[new Xs("Rundkurs",.5,!0,cp(24,(e)=>[800*Math.sign(Zs(e))*mu(Zs(e))**.8,-640+540*Math.sign(Cr(e))*mu(Cr(e))**.8])),new Xs("S-Kurve",.52,!1,[[-1700,-500],[-1100,-560],[-650,-250],[-150,-130],[350,-420],[700,-900],[1200,-1e3],[1800,-850]]),new Xs("Acht mit Brücke",.42,!0,cp(40,(e)=>{let t=mu(e-xa);return[870*Zs(e),-560-410*Zs(2*e),t<1.2?168*(1+Cr(t/1.2*xa)):0]}),!1,[-400,-210]),new Xs("Serpentinen",.43,!1,[[-1900,-1650],[-1200,-1650],[-300,-1650],[300,-1650],...hp(620,-1265,385,1),[200,-880],[-200,-880],...hp(-560,-495,385,-1),[-150,-110],[500,-110],[1e3,-110],[1500,-110]]),new Xs("Hügel",.52,!1,Array.from({length:17},(e,t)=>{let n=-1600+t*200,i=Math.max(-1,Math.min(1,n/1e3));return[n,-420-160*Cr(n/700),125*(1+Cr(i*xa))]})),new Xs("Weite Kurve",.6,!1,[[-2e3,-1500],[-1600,-1080],[-1050,-620],[-500,-300],[0,-170],[500,-230],[1050,-520],[1600,-960],[2050,-1450]])],Fy=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Oy(e,t,n){if(t.work){let s=e.len/t.speed,r=t.work+s,a=n%r;return{dist:(Math.floor(n/r)+Fy((a-t.work)/s))*e.len,job:Math.min(a,t.work)}}let i=n<1.4?n*n/2.8:n-.7;return{dist:t.speed*i+(t.chase===void 0?0:130*(Zs(n*.8+t.chase)-Zs(t.chase))*Math.min(1,n/3)),job:0}}function up(e,t,n,i,s,r){let a=t.size*(n.size??1),{dist:o,job:l}=Oy(t,n,i),c=t.pose(t.start+r.x*a+o,n.base*a,n.surface==="rail"?0:(n.lane??1)*t.width/4);return e.rotation.order="YZX",e.position.set(r.x+s*(c.x-r.x),r.y+s*(c.h+4-r.y),s*c.z),e.rotation.set(-s*(n.lean??0)*Math.max(-.0022,Math.min(.0022,c.bend))*300,s*c.yaw,s*c.pitch),e.scale.setScalar(1+s*(a-1)),{way:o/a,job:l}}var{sin:By,cos:zy,PI:dp}=Math,At=6,fp=35,gu=9,pp="#2f2c36",Oe=Math.ceil(Mt/At),St=Math.ceil(xt/At),ky=30,Hy=14;function Si(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n.getContext("2d",{willReadFrequently:e<=Oe})}function Rr(e){let t=Si(Oe,St),n=new Uint8Array(Oe*St);t.scale(1/At,1/At),e(t);let i=t.getImageData(0,0,Oe,St).data,s=Oe,r=St,a=0,o=0;for(let l=0;l<n.length;l++)if(n[l]=i[l*4+3]){let c=l%Oe,h=(l-c)/Oe;if(c<s)s=c;if(c>a)a=c;if(h<r)r=h;o=h}return{alpha:n,x:s,y:r,w:a-s+1,h:o-r+1}}function mp(e,t,n,i,s,r){let a=new Uint8Array(i*s),o=[],l=new Float32Array(i*s),c=1e-6;for(let u=1;u<s-1;u++)for(let d=1;d<i-1;d++){let f=d+t,_=u+n;if(f>=0&&_>=0&&f<Oe&&_<St&&e[_*Oe+f]>127)a[u*i+d]=1,o.push(u*i+d)}let h=Int32Array.from(o);for(let u=0;u<260;u++)for(let d=0;d<h.length;d++){let f=h[d];l[f]+=1.9*((l[f-1]+l[f+1]+l[f-i]+l[f+i]+1)/4-l[f])}for(let u of l)if(u>c)c=u;for(let u=0;u<l.length;u++)l[u]=Math.pow(Math.max(0,l[u])/c,.62)*r;for(let u=0;u<3;u++){let d=l;l=d.slice();for(let f=1;f<s-1;f++)for(let _=1;_<i-1;_++){let x=f*i+_;if(a[x])l[x]=(d[x]*4+d[x-1]+d[x+1]+d[x-i]+d[x+i])/8}}return l}var Gy=(e)=>[(e.x+e.w/2)*At,(e.y+e.h/2)*At];function Vy(e,t,[n,i],s){let r=t.x-3,a=t.y-3,o=t.w+6,l=t.h+6,c=Si(o*At,l*At);if(c.translate(-r*At,-a*At),e.shape.paint(c,gu),c.globalCompositeOperation="source-in",c.drawImage(s,0,0),e.shape.rim)c.globalCompositeOperation="darken",e.shape.rim(c),c.globalCompositeOperation="destination-in",e.shape.paint(c,gu);if(e.shape.under)c.globalCompositeOperation="source-atop",c.fillStyle=e.shape.dark?pp:gp(e.shape,s),e.shape.under(c);if(e.shape.trim)c.globalCompositeOperation="source-atop",c.strokeStyle=gp(e.shape,s),e.shape.trim(c);if(e.shape.cut)c.globalCompositeOperation=e.walls?"source-atop":"destination-out",c.fillStyle=pp,e.shape.cut(c);let h=new Bt,u=new Bt;u.add(h),u.userData.side=1;let d={group:u,body:h,at:{x:0,y:0},z:e.z,move:e.move,time:{value:0},bend:{value:0},wave:e.wave},f=new Us(c.canvas);f.colorSpace=Ls,f.anisotropy=4;let _=new Dt({map:f,alphaTest:.5,specular:e.walls?1118481:3158064,shininess:e.walls?35:48});if(e.walls)return h.add(new Et(Xy(r*At-n,i-a*At,o*At,l*At,e.depth),_),Zy(e.walls,e.depth,n,i,s)),d;let x=mp(Rr(e.shape.flat).alpha,r,a,o,l,Math.min(e.depth,20)),g=mp(Rr(e.shape.solid).alpha,r,a,o,l,e.depth),p=o*l,w=new Float32Array(p*6),v=new Float32Array(p*4),M=[];for(let L=0;L<l;L++)for(let D=0;D<o;D++){let H=L*o+D,Z=Math.max(x[H],g[H]);for(let[B,Q]of[[H,1],[H+p,-1]])w.set([(r+D+.5)*At-n,i-(a+L+.5)*At,Z*Q],B*3),v.set([(D+.5)/o,1-(L+.5)/l],B*2)}let T=(L,D)=>{for(let H=D-1;H<=D+2;H++)for(let Z=L-1;Z<=L+2;Z++)if(Z>=0&&H>=0&&Z<Oe&&H<St&&t.alpha[H*Oe+Z])return!0;return!1};for(let L=0;L<l-1;L++)for(let D=0;D<o-1;D++)if(T(D+r,L+a)){let H=L*o+D,Z=H+1,B=H+o,Q=B+1;M.push(H,B,Z,Z,B,Q,H+p,Z+p,B+p,Z+p,Q+p,B+p)}let E=new $t;E.setAttribute("position",new Zt(w,3)),E.setAttribute("uv",new Zt(v,2)),E.setIndex(M),E.computeVertexNormals();let m=[],S=3,C=(L,D)=>{for(let H=D-1;H<=D+S+1;H++)for(let Z=L-1;Z<=L+S+1;Z++)if(Z>=0&&H>=0&&Z<Oe&&H<St&&t.alpha[H*Oe+Z])return!0;return!1};for(let L=0;L<l-1;L+=S)for(let D=0;D<o-1;D+=S)if(C(D+r,L+a)){let H=Math.min(o-1,D+S),Z=Math.min(l-1,L+S),B=L*o+D,Q=L*o+H,q=Z*o+D,j=Z*o+H;m.push(B,q,Q,Q,q,j,B+p,Q+p,q+p,Q+p,j+p,q+p)}E.userData.rough=m;let{time:F,bend:P}=d,G=new Us(Wy(c.canvas));return G.colorSpace=Ls,G.anisotropy=4,_.userData.side=G,_.onBeforeCompile=(L)=>{L.uniforms.time=F,L.uniforms.bend=P,L.uniforms.sideMap={value:G},L.fragmentShader=`uniform sampler2D sideMap;
varying float vFront;
`+L.fragmentShader.replace("#include <map_fragment>",`vec4 skin = mix(texture2D(sideMap, vMapUv), texture2D(map, vMapUv), smoothstep(0.80, 0.97, vFront));
diffuseColor *= skin;`).replace("#include <opaque_fragment>",`float rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
outgoingLight *= 1.0 - 0.55 * smoothstep(0.72, 1.0, rim) * (1.0 - smoothstep(0.80, 0.97, vFront));
#include <opaque_fragment>`),L.vertexShader=`uniform float time, bend;
varying float vFront;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFront = abs(dot(normalize((modelViewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz), normalize((modelViewMatrix * vec4(position, 1.0)).xyz)));
transformed.z += bend * uv.x * uv.x * sin(time * 6.0 - uv.x * 4.0);`)},h.add(new Et(E,_)),d}function Wy(e){let{width:t,height:n}=e,i=Si(t,n),s=Si(t,n),r=Array.from({length:8},(o,l)=>[zy(l*dp/4),By(l*dp/4)]);i.drawImage(e,0,0),i.globalCompositeOperation="destination-in";for(let[o,l]of r)i.drawImage(e,o*13,l*13);s.drawImage(i.canvas,0,0),s.globalCompositeOperation="destination-over";for(let o of[5,10,15])for(let[l,c]of r)s.drawImage(i.canvas,l*o,c*o);s.drawImage(e,0,0);let a=i;a.globalCompositeOperation="copy",a.drawImage(e,0,0),a.globalCompositeOperation="source-over";for(let[o,l]of r)a.drawImage(e,o*4,l*4);return s.globalCompositeOperation="destination-in",s.drawImage(a.canvas,0,0),i.canvas.width=i.canvas.height=0,s.canvas}function Xy(e,t,n,i,s){let r=new $t,a=(o)=>[e,t,o,e+n,t,o,e,t-i,o,e+n,t-i,o];return r.setAttribute("position",new Zt(new Float32Array([...a(s),...a(-s)]),3)),r.setAttribute("normal",new Zt(new Float32Array([...Array(4).fill([0,0,1]),...Array(4).fill([0,0,-1])].flat()),3)),r.setAttribute("uv",new Zt(new Float32Array([0,1,1,1,0,0,1,0,0,1,1,1,0,0,1,0]),2)),r.setIndex([0,2,1,1,2,3,4,5,6,5,7,6]),r}var _p=(e)=>Math.abs(e[0]-38)+Math.abs(e[1]-34)+Math.abs(e[2]-43)<26,pl=null;function xp(e){if(pl?.picture!==e){let t=Si(Oe,St);t.drawImage(e,0,0,Mt/At,xt/At),pl={picture:e,px:e.getContext("2d").getImageData(0,0,Mt,xt).data,coarse:t.getImageData(0,0,Oe,St).data}}return pl}function gp(e,t){let n=Rr(e.flat).alpha,i=e.under?Rr(e.under).alpha:null,{coarse:s}=xp(t),r=new Map;for(let o=0;o<n.length;o++)if(n[o]>200&&!i?.[o]){let l=[s[o*4],s[o*4+1],s[o*4+2]];if(_p(l))continue;let c=l[0]>>5<<6|l[1]>>5<<3|l[2]>>5,h=r.get(c);if(h)h.n++;else r.set(c,{n:1,c:l})}let a=[...r.values()].sort((o,l)=>l.n-o.n)[0];return a?`rgb(${a.c.join()})`:cs}function Zy(e,t,n,i,s){let r=[],a=[],o=[],l=xp(s).px,c=(d,f,_,x)=>{let g=[255,253,247];for(let p of[13,20,28,38]){let w=Math.round(d+_*p),v=Math.round(f+x*p);if(w<0||v<0||w>=Mt||v>=xt)break;let M=(v*Mt+w)*4;if(g=[l[M],l[M+1],l[M+2]],!_p(g))break}return g.map((p)=>{let w=p/255;return w<=.04045?w/12.92:((w+.055)/1.055)**2.4})};for(let d of e){let f=document.createElementNS("http://www.w3.org/2000/svg","path");f.setAttribute("d",d);let _=f.getTotalLength(),x=Math.max(8,Math.round(_/12)),g=Array.from({length:x},(v,M)=>f.getPointAtLength(M*_/x)),p=0;g.forEach((v,M)=>{let T=g[(M+1)%x];p+=v.x*T.y-T.x*v.y});let w=p>0?1:-1;g.forEach((v,M)=>{let T=g[(M+1)%x],E=Math.hypot(T.x-v.x,T.y-v.y);if(E<.01)return;let m=-(T.y-v.y)/E*w,S=(T.x-v.x)/E*w,C=c((v.x+T.x)/2,(v.y+T.y)/2,m,S),F=3,P=v.x-m*F-n,G=i-v.y+S*F,L=T.x-m*F-n,D=i-T.y+S*F;r.push(P,G,t,P,G,-t,L,D,t,L,D,t,P,G,-t,L,D,-t);for(let H=0;H<6;H++)a.push(-m,S,0),o.push(...C)})}let h=new $t;h.setAttribute("position",new Zt(new Float32Array(r),3)),h.setAttribute("normal",new Zt(new Float32Array(a),3)),h.setAttribute("color",new Zt(new Float32Array(o),3));let u=new Dt({vertexColors:!0,side:mn,specular:1118481});return u.onBeforeCompile=(d)=>{d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},new Et(h,u)}var vp=5;function qy(e,t,n,i){let s=(t*.7+i/vp)%1;e.position.set(e.userData.x-s*130,e.userData.y+s*120,0),e.scale.setScalar(Math.max(.001,n*Math.min(1,t)*52*Math.sin(Math.PI*Math.sqrt(s))))}function $y(e,t,n,i,s,r,a){let o=new Bt,l=n.map((v)=>Rr((M)=>v.shape.paint(M,gu))),[c,h]=e??Gy(l[0]),u=[],d=[],f=[];n.forEach((v,M)=>{let T=d[M]=v.at??[c,h],E=v.on===void 0?null:f[v.on],[m,S]=v.on===void 0?[c,h]:d[v.on],C=f[M]=Vy(v,l[M],T,i);if(C.at={x:T[0]-m,y:S-T[1]},(E?.group??o).add(C.group),u.push(C),!v.pair)return;let F=C.group.clone();F.userData={side:-1},(E?.group??o).add(F),u.push({...C,group:F,body:F.children[0],z:-C.z})});let _=Math.min(...l.map((v)=>v.y)),x=Math.max(...l.map((v)=>v.y+v.h));o.userData.mid=h-(_+x)/2*At;let g=s?Array.from({length:vp},()=>{let v=new Et(new Os(1,14,10),new Dt({color:14673128}));return v.userData={x:s[0]-c,y:h-s[1]},v}):[];if(g.length)o.add(...g);let p=r&&hu((Math.max(...l.map((v)=>v.x+v.w))-Math.min(...l.map((v)=>v.x)))*At*.5,Math.max(...n.map((v)=>v.depth+Math.abs(v.z)))*1.15);if(p)o.add(p);let w=a&&hu(1,1);if(w)w.rotation.x=0,w.frustumCulled=!1;return o.traverse((v)=>{v.frustumCulled=!1}),{group:o,home:{x:c-Mt/2,y:xt/2-h-(r?lu:0)},move:t,bits:u,puffs:g,drive:r,shade:p,blot:w,ground:a?xt/2-a[0]:0,wide:a?.[1]??0}}function Yy(e,t){let n=Hi[e],i=(s,r=[])=>r.map((a)=>new Path2D(s[a]));return t.parts.map((s)=>{let r=i(n.areas,s.areas),a=i(n.areas,s.solid??s.areas),o=i(n.ink,s.ink),l=i(n.black,s.black),c=i(n.areas,s.cut),h=i(n.areas,s.under),u=(_,x)=>{_.fillStyle=cs;for(let g of x)_.fill(g)},d={paint(_,x){u(_,[...r,...l]),_.strokeStyle=cs,_.lineWidth=x,_.lineJoin=_.lineCap="round";for(let g of[...r,...o])_.stroke(g)},flat:(_)=>u(_,r),solid:(_)=>u(_,a)},f=(_,x)=>{_.strokeStyle=_.fillStyle,_.lineWidth=13;for(let g of x)_.fill(g),_.stroke(g)};if(c.length)d.cut=s.box?(_)=>f(_,c):(_)=>u(_,c);if(h.length)d.under=(_)=>f(_,h);if(d.dark=s.dark,s.bare)d.trim=(_)=>{_.lineWidth=26,_.stroke(r[0])};return{shape:d,depth:s.depth,z:s.z??0,at:s.at,wave:s.wave??0,move:s.move,pair:s.pair,on:s.on,walls:s.box?s.areas.map((_)=>n.areas[_]):void 0}})}function Jy(e){let t=Si(Oe,St),n=[1,3,5].map((l)=>parseInt(cs.slice(l,l+2),16));t.drawImage(e,0,0,Mt/At,xt/At);let i=t.getImageData(0,0,Oe,St).data,s=new Uint8Array(Oe*St),r=(l)=>i[l*4+3]>127?n.reduce((c,h,u)=>c+Math.abs(i[l*4+u]-h),0):0,a=(l)=>r(l)>45;for(let l=0;l<St;l++)for(let c=0;c<Oe;c++)if(a(l*Oe+c))for(let h=Math.max(0,l-1);h<=Math.min(St-1,l+1);h++)for(let u=Math.max(0,c-1);u<=Math.min(Oe-1,c+1);u++)s[h*Oe+u]=1;let o=[];for(let l=0;l<s.length;l++)if(s[l]){let c=[l];s[l]=0;for(let h=0;h<c.length;h++){let u=c[h],d=u%Oe;for(let f of[d>0?u-1:-1,d<Oe-1?u+1:-1,u-Oe,u+Oe])if(f>=0&&f<s.length&&s[f])s[f]=0,c.push(f)}if(c.length>=ky)o.push(c)}return o.sort((l,c)=>c.length-l.length).slice(0,Hy).map((l)=>{let c=new Uint8Array(Oe*St);for(let p of l)c[p]=1;let h=new Uint8Array(Oe*St);for(let p of l){let w=p%Oe,v=(p-w)/Oe;for(let M=Math.max(0,v-1);M<=Math.min(St-1,v+1);M++)for(let T=Math.max(0,w-1);T<=Math.min(Oe-1,w+1);T++)h[M*Oe+T]++}let u=(p)=>{let w=Si(Oe,St),v=w.createImageData(Oe,St);for(let M=0;M<h.length;M++)if(h[M])v.data.set([...n,p(M)],M*4);return w.putImageData(v,0,0),(M)=>M.drawImage(w.canvas,0,0,Oe*At,St*At)},d=u((p)=>h[p]*255/9),f=u(()=>255),_=u((p)=>h[p]===9?255:0),x=Si(Oe,St),g=x.createImageData(Oe,St);for(let p of l){let w=p,v=!1;for(let M=-3;M<=3;M++)for(let T=-3;T<=3;T++){let E=p%Oe+T,m=Math.floor(p/Oe)+M,S=m*Oe+E;if(E<0||m<0||E>=Oe||m>=St||!c[S]){if(Math.abs(T)<3&&Math.abs(M)<3)v=!0}else if(r(S)>r(w))w=S}if(v){for(let M of[p,p-1,p+1,p-Oe,p+Oe])if(M>=0&&M<c.length&&(M===p||!c[M]))g.data.set([...i.slice(w*4,w*4+3),255],M*4)}}return x.putImageData(g,0,0),{shape:{paint:d,flat:_,solid:_,wipe:f,rim:(p)=>{p.drawImage(x.canvas,0,0,Oe*At,St*At)}},depth:Math.min(130,14+Math.sqrt(l.length)*At*.22),z:0,wave:0}})}function Ky(e,t){let{alpha:n}=Rr(t),i=Si(Oe,St);i.drawImage(e.canvas,0,0,Oe,St);let s=i.getImageData(0,0,Oe,St),r=s.data,a=r.slice(),o=(h,u)=>{let d=u*Oe+h;return h>=0&&u>=0&&h<Oe&&u<St&&!n[d]&&a[d*4]+a[d*4+1]+a[d*4+2]<230},l=(h,u)=>!n[u*Oe+h]&&(!o(h,u)||(o(h-4,u)||o(h+4,u))&&(o(h,u-4)||o(h,u+4))),c=(h,u)=>Math.abs(a[h*4]-a[u*4])+Math.abs(a[h*4+1]-a[u*4+1])+Math.abs(a[h*4+2]-a[u*4+2]);for(let h=0;h<St;h++){let u=h*Oe,d=[];for(let f=0;f<Oe;f++)if(l(f,h))d.push(f);if(!d.length){if(h){for(let f=0;f<Oe;f++)if(n[u+f])r.copyWithin((u+f)*4,(u+f-Oe)*4,(u+f-Oe)*4+3)}continue}for(let f=0;f<=d.length;f++){let _=d[f-1]??d[0],x=d[f]??d[f-1],g=f?_+1:0,p=f<d.length?x:Oe;if(g>=p)continue;if(c(u+_,u+x)>60){let w=(v)=>d.filter((M)=>c(u+M,u+v)<60).length;if(w(_)<w(x))_=x;else x=_}for(let w=g;w<p;w++)if(n[u+w])for(let v=0;v<3;v++){let M=x>_?(w-_)/(x-_):0;r[(u+w)*4+v]=r[(u+_)*4+v]*(1-M)+r[(u+x)*4+v]*M}}}for(let h=0;h<n.length;h++)if(!n[h])r[h*4+3]=0;i.putImageData(s,0,0),e.drawImage(i.canvas,0,0,Oe*At,St*At)}class _u{page=Si(Mt,xt);view=document.createElement("canvas");gl=null;scene=new To;camera=new Ln(fp,Mt/xt,100,6e3);ambient=new Wo(16777215);sun=new Vo(16777215);bodies=[];track=fl[0];stage=null;show=null;props=null;from=0;stopAt=0;last=0;layers=[this.page.canvas,this.view];constructor(){this.camera.position.z=xt/2/Math.tan(fp*Math.PI/360),this.sun.position.set(-.5,1,1),this.scene.add(this.ambient,this.sun),this.hide()}warm(){if(this.from||this.gl)return;try{this.gl=new jo({canvas:this.view,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.gl.setSize(64,48,!1),this.gl.render(this.scene,this.camera)}catch{}}get running(){return this.from>0&&!this.stopAt}start(e,t,n){this.clear();try{this.gl??=new jo({canvas:this.view,alpha:!0,antialias:!0})}catch{return}let i=ep[e],s=Y0[e],r=this.show=s?s[n%s.length]:null,a=i?i.map((l,c)=>({at:l.at,move:r?r.moves?.[c]??l.move:K0(l,n,c),ground:l.ground,puffs:l.puffs,drive:l.drive,pieces:Yy(e,l)})):Jy(t).map((l,c)=>({at:void 0,ground:void 0,puffs:void 0,drive:void 0,move:tp(n,c),pieces:[l]}));if(!a.length)return;this.bodies=a.map((l)=>$y(l.at,l.move,l.pieces,t,l.puffs,l.drive,l.ground)),pl=null;let o=a.find((l)=>l.drive)?.drive;if(this.track=fl[(r?r.track??0:n)%fl.length],o)this.scene.add((this.stage=new cu(this.track,o.surface??"road",t,Q0[e]??j0,Boolean(r?.own))).group);for(let l of this.bodies)if((l.drive?this.stage.group:this.scene).add(l.group),l.blot)this.scene.add(l.blot);if(r?.props){let l=new Bt;(o?this.stage.group:this.scene).add(l),this.props={group:l,frame:r.props({figures:this.bodies.map((c)=>c.group),homes:this.bodies.map((c)=>c.home),place:l})}}this.page.drawImage(t,0,0);for(let l of a)for(let c of l.pieces)(c.shape.wipe??c.shape.paint)(this.page,13);if(i)Ky(this.page,(l)=>{for(let c of a)for(let h of c.pieces)h.shape.paint(l,30)});this.from=this.last=performance.now(),this.frame(this.from),this.from=this.last=performance.now();for(let l of this.layers)l.hidden=!1}stop(){if(this.running)this.stopAt=performance.now()}clear(){for(let e of[...this.bodies.map((t)=>t.group),...this.bodies.flatMap((t)=>t.blot?[t.blot]:[]),...this.props?[this.props.group]:[],...this.stage?[this.stage.group]:[]])e.traverse((t)=>{if(t instanceof Et){let n=t;n.geometry.dispose(),n.material.map?.dispose(),n.material.userData.side?.dispose(),n.material.dispose()}}),e.removeFromParent();this.stage=this.props=this.show=null,this.bodies=[],this.from=this.stopAt=0,this.hide()}hide(){for(let e of this.layers)e.hidden=!0}frame(e){if(!this.from||!this.gl)return;if(!this.stopAt&&e-this.from<1500&&e-this.last>60)this.from+=e-this.last-60;this.last=e;let t=this.stopAt?(e-this.stopAt)/800:0;if(t>=1)return this.clear();let n=(c)=>{let h=Math.max(0,Math.min(1,c));return h*h*(3-2*h)},i=((this.stopAt||e)-this.from)/1e3,s=n(i/1.1)*(1-n(t)),r=Math.max(0,i-1.1);this.ambient.intensity=Math.PI*(1-.4*s),this.sun.intensity=Math.PI*.62*s,this.stage?.frame(s,r);for(let c of this.bodies){c.group.position.set(c.home.x,c.home.y,0),V0();let h=c.drive&&(this.show?.own?this.show.own(c.group,r,s,c.home):up(c.group,this.track,c.drive,r,s,c.home));if(!h)c.move(c.group,r,s,c.home);if(c.shade)c.shade.material.opacity=.32*s;if(c.blot){let u=Math.max(0,c.group.position.y-c.home.y),d=c.group.scale.x/(1+u/500),f=c.group.position.z,_=1903/(1903-f);c.blot.position.set(c.group.position.x,c.ground+(_-1)*90*Math.sign(f),f-230*d),c.blot.scale.set(c.wide*d,34*d,1),c.blot.material.opacity=.26*s/(1+u/160)}for(let[u,d]of c.bits.entries())d.group.position.set(d.at.x,d.at.y,d.z*s+(1-s)*3*u*d.group.userData.side),d.body.scale.z=Math.max(.01,s),d.move?.(d.group,r,s,d.at,h),d.time.value=r,d.bend.value=d.wave*s*Math.min(1,r);c.puffs.forEach((u,d)=>qy(u,r,s,d))}this.props?.frame(r,s);let a=this.view.clientWidth,o=this.view.clientHeight,l=Math.min(2,devicePixelRatio);if(a&&(this.view.width!==Math.floor(a*l)||this.view.height!==Math.floor(o*l)))this.gl.setPixelRatio(l),this.gl.setSize(a,o,!1);this.gl.render(this.scene,this.camera)}}var ml=window,yp=ml.webkit?.messageHandlers?.fingerfarben,tn=Boolean(yp),Mp=ml.ffOwned??[],xu=new Set,vu=()=>Mp,bp=(e)=>(xu.add(e),()=>xu.delete(e));if(tn)ml.ffOwnedChanged=(e)=>{Mp=e;for(let t of xu)t()};async function Sp(e,t){try{return await yp.postMessage(e)}catch{return t}}var wp=()=>ml.ffSaved??"",Tp=(e)=>void Sp({do:"save",text:e},null);async function yu(e,t){let n=await new Promise((i,s)=>{let r=new FileReader;r.onload=()=>i(r.result),r.onerror=s,r.readAsDataURL(e)});return Sp({do:"share",name:t,data:n.slice(n.indexOf(",")+1)},!1)}var gl=!tn||navigator.language.toLowerCase().startsWith("de"),rt=(e,t)=>gl?e:t,hs=rt("Fingerfarben","Finger Paint Pals"),jy=["Smooth","Crayon","Glitter","Dots","Stripes","Stars","Hearts","Plaid","Waves","Fur","Bricks","Scales"],Ap=(e,t)=>rt(t,jy[e]),Qy={leer:"Blank page","leer-2":"Second blank page",bagger:"Excavator",radlader:"Wheel loader",kipper:"Dump truck",mischer:"Cement mixer",kran:"Crane",walze:"Road roller",traktor:"Tractor",feuerwehr:"Fire truck",zug:"Steam train",flugzeug:"Airplane",rennwagen:"Race car",rennen:"Car race",polizei:"Police car",krankenwagen:"Ambulance",bus:"Bus",motorrad:"Motorcycle",monstertruck:"Monster truck",muellauto:"Garbage truck",gueterzug:"Freight train",hubschrauber:"Helicopter",schildkroete:"Turtle",pinguin:"Penguin",eule:"Owl",roboter:"Robot",marienkaefer:"Ladybug",krake:"Octopus",fisch:"Fish",schmetterling:"Butterfly",katze:"Cat",dino:"Dinosaur",haus:"House",auto:"Car",rakete:"Rocket",boot:"Sailboat",blume:"Flower",eis:"Ice cream",schneemann:"Snowman",formen:"Shapes"},Mu=(e,t)=>rt(t,Qy[e]);var Ir=960,_l=720,bu=60;function Cp(e){let t=document.createElement("canvas"),n=t.getContext("2d");if(!("MediaRecorder"in window)||!t.captureStream)return null;t.width=Ir,t.height=_l+bu;let i=["video/mp4;codecs=avc1","video/mp4","video/webm"].find((l)=>MediaRecorder.isTypeSupported(l));if(!i)return null;let s=()=>{n.fillStyle="#fffdf7",n.fillRect(0,0,Ir,_l);for(let l of e())if(!l.hidden&&l.width)n.drawImage(l,0,0,Ir,Ir*xt/Mt);n.fillStyle="#33454d",n.fillRect(0,_l,Ir,bu),n.fillStyle="#fff",n.font="600 28px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(`${rt("Gemalt mit","Painted with")} ${hs}`,Ir/2,_l+bu/2)};s();let r=t.captureStream(30),a=[],o;try{o=new MediaRecorder(r,{mimeType:i,videoBitsPerSecond:4e6}),o.start()}catch{return null}return o.ondataavailable=(l)=>{if(l.data.size)a.push(l.data)},{frame:s,name:`${hs}.${i.startsWith("video/mp4")?"mp4":"webm"}`,stop:()=>new Promise((l)=>{let c=()=>{for(let h of r.getTracks())h.stop();l(a.length?new Blob(a,{type:i.split(";")[0]}):null)};if(o.state==="inactive")return c();o.onstop=c,o.onerror=c,o.stop()})}}var wu=document,Su=document.documentElement,eM=tn||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0,tM=5,ei=!1,Rp=!1,xl=null,Eu=()=>ei,va=-1/0,Ip=()=>Boolean(wu.fullscreenElement||wu.webkitFullscreenElement);function Lp(){if(eM||Ip()||performance.now()-va<1200)return;va=performance.now();try{if(Su.requestFullscreen)Su.requestFullscreen({navigationUI:"hide"}).catch(()=>{va=-1/0});else Su.webkitRequestFullscreen?.()}catch{}}async function nM(){if(xl||!("wakeLock"in navigator))return;try{let e=await navigator.wakeLock.request("screen");xl=e,e.addEventListener("release",()=>{xl=null})}catch{}}var Tu=()=>history.state?.lock??0;function Pp(){if(Tu()<tM)history.pushState({lock:Tu()+1},"")}function Au(){if(!ei)return;Lp(),Pp(),nM()}function vl(){ei=!0,document.body.classList.add("locked"),Au()}function Cu(){if(ei=!1,document.body.classList.remove("locked"),xl?.release().catch(()=>{}),va=-1/0,wu.fullscreenElement)document.exitFullscreen().catch(()=>{})}var Dp=0;for(let e of["touchstart","touchend","touchcancel"])document.addEventListener(e,(t)=>{Dp=t.touches.length},{passive:!0,capture:!0});for(let e of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(e,()=>{if(va=-1/0,ei&&!Ip())setTimeout(()=>{if(ei&&!Dp)Lp()},60)});addEventListener("popstate",()=>{if(ei&&Tu()===0)Pp()});var iM=(e)=>{if(ei&&e.cancelable&&!e.target?.closest?.(".dialog, #picker, #start"))e.preventDefault()};for(let e of["touchstart","touchmove","touchend"])document.addEventListener(e,iM,{passive:!1});for(let e of["contextmenu","selectstart","dragstart","gesturestart","gesturechange","dblclick"])document.addEventListener(e,(t)=>{if(ei)t.preventDefault()},{passive:!1});window.addEventListener("wheel",(e)=>{if(ei&&e.ctrlKey)e.preventDefault()},{passive:!1});window.addEventListener("keydown",(e)=>{if(ei&&(e.ctrlKey||e.metaKey||e.altKey||/^(F\d+|Backspace|Browser.*)$/.test(e.key)))e.preventDefault()});var Np=window.navigation;Np?.addEventListener("navigate",(e)=>{let t=e;if(!t.destination.sameDocument&&t.downloadRequest===null&&t.navigationType!=="traverse"&&new URL(t.destination.url).origin===location.origin)Rp=!0});if(Np)addEventListener("beforeunload",(e)=>{if(ei&&!Rp)e.preventDefault()});function qs(e=Mt,t=xt){let n=document.createElement("canvas");return n.width=e,n.height=t,n.getContext("2d")}var sM=Pa*2;function Ru(e,t){let n=Hi[t];e.lineJoin=e.lineCap="round",e.lineWidth=10,e.strokeStyle=e.fillStyle="#26222b";for(let i of n.areas){let s=new Path2D(i);e.globalCompositeOperation="destination-out",e.fill(s),e.globalCompositeOperation="source-over",e.stroke(s)}for(let i of n.ink??[])e.stroke(new Path2D(i));for(let i of n.black??[])e.fill(new Path2D(i))}var yl=tn?2:1;class Iu{paint=qs();lines=qs(Mt*yl,xt*yl);base=qs();scratch=qs();masks=new Map;areas=[];strokes=[];drawn=new Map;layers=[this.paint.canvas,this.lines.canvas];sheet="leer";constructor(){this.lines.scale(yl,yl),this.open("leer",[])}open(e,t){this.sheet=e,this.areas=Hi[e].areas.map((n)=>new Path2D(n)),this.masks.clear(),this.lines.clearRect(0,0,Mt,xt),Ru(this.lines,e),this.base.fillStyle=cs,this.base.fillRect(0,0,Mt,xt),this.strokes=t,this.redraw()}get(e){return this.strokes.findLast((t)=>t.id===e)}add(e){let t=this.strokes.findIndex((n)=>n.id===e.id);if(t>=0)this.strokes[t]=e;else this.strokes.push(e);this.drawn.delete(e.id),this.draw(e),this.bake()}remove(e){let t=this.strokes.findIndex((n)=>n.id===e);if(t<0)return;this.strokes.splice(t,1),this.redraw()}region(e,t){return this.areas.findLastIndex((n)=>this.base.isPointInPath(n,e,t))}redraw(){this.paint.drawImage(this.base.canvas,0,0),this.drawn.clear();for(let e of this.strokes)this.draw(e);this.bake()}bake(){while(this.strokes.length>sM&&this.strokes[0].done){let e=this.strokes.shift();this.render(this.base,e,0,0),this.drawn.delete(e.id)}}draw(e){let t=this.drawn.get(e.id)??{n:0,way:0};if(t.n>=e.pts.length)return;let n=this.render(this.paint,e,t.n,t.way);this.drawn.set(e.id,{n:e.pts.length,way:n})}render(e,t,n,i){let s=t.pts,r=Qs[t.size]/2,a=Math.max(0,n-4),o=Mt,l=xt,c=0,h=0;for(let p=a;p<s.length;p+=2)o=Math.min(o,s[p]),c=Math.max(c,s[p]),l=Math.min(l,s[p+1]),h=Math.max(h,s[p+1]);o=Math.max(0,Math.floor(o-r-2)),l=Math.max(0,Math.floor(l-r-2));let u=Math.min(Mt,Math.ceil(c+r+2))-o,d=Math.min(xt,Math.ceil(h+r+2))-l,f=this.areas.length&&t.region!==er?this.scratch:e,_=u>0&&d>0;if(f.save(),f!==e)f.beginPath(),f.rect(o,l,Math.max(0,u),Math.max(0,d)),f.clip(),f.clearRect(o,l,u,d);f.lineJoin=f.lineCap="round",f.lineWidth=r*2;let x=t.color===Fn&&t.tex!==ni,g=()=>{f.strokeStyle=lp(f,t.tex,t.color,Math.floor(i/45)%fu)};if(g(),f.beginPath(),n===0){if(f.moveTo(s[0],s[1]),f.lineTo(s[0],s[1]),x)f.stroke(),f.beginPath()}for(let p=Math.max(2,n);p<s.length;p+=2){let w=s[p-2],v=s[p-1],M=s[p],T=s[p+1],E=p>2?(s[p-4]+w)/2:w,m=p>2?(s[p-3]+v)/2:v;if(f.moveTo(E,m),f.quadraticCurveTo(w,v,(w+M)/2,(v+T)/2),f.lineTo(M,T),i+=Math.hypot(M-w,T-v),x)f.stroke(),f.beginPath(),g()}if(!x)f.stroke();if(f!==e&&_){let p=this.mask(t.region);f.globalCompositeOperation="destination-in",f.drawImage(p.g.canvas,p.x,p.y),e.drawImage(f.canvas,o,l,u,d,o,l,u,d)}return f.restore(),i}mask(e){let t=this.masks.get(e);if(t)return t;let n=qs(),i=this.areas[e];if(i)n.fill(i);else n.fillRect(0,0,Mt,xt);n.globalCompositeOperation="destination-out";for(let s of this.areas.slice(i?e+1:0))n.fill(s);if(this.masks.set(e,t={g:n,x:0,y:0}),i){let s=n.getImageData(0,0,Mt,xt).data,r=Mt,a=xt,o=-1,l=-1;for(let d=3,f=0;d<s.length;d+=4,f++)if(s[d]){let _=f%Mt,x=(f-_)/Mt;if(_<r)r=_;if(_>o)o=_;if(x<a)a=x;l=x}let c=Math.max(1,o-r+1),h=Math.max(1,l-a+1),u=qs(c,h);u.drawImage(n.canvas,-r,-a),n.canvas.width=n.canvas.height=0,this.masks.set(e,t={g:u,x:r,y:a})}return t}picture(){let e=qs();for(let t of this.layers)e.drawImage(t,0,0,Mt,xt);return e.canvas}}var rM=["leer","leer-2","bagger","feuerwehr","rennwagen","dino","katze","fisch","rakete","eis","auto","schmetterling"],Ml="fingerfarben.",aM=`${Ml}alles`,oM=[{id:`${Ml}baustelle`,name:"Baustelle und Kraftpakete",en:"Building Site and Big Trucks",sheets:["radlader","kipper","mischer","kran","walze","traktor","muellauto","monstertruck","gueterzug"]},{id:`${Ml}unterwegs`,name:"Unterwegs",en:"On the Go",sheets:["rennen","polizei","krankenwagen","bus","motorrad","hubschrauber","zug","flugzeug","boot"]},{id:`${Ml}tiere`,name:"Tiere und mehr",en:"Animals and More",sheets:["schildkroete","pinguin","eule","marienkaefer","krake","roboter","haus","blume","schneemann","formen"]}];function Lu(e){let t=new Set(e),n=new Set(rM);if(t.has(aM))return[...Ei];for(let i of oM)if(t.has(i.id))for(let s of i.sheets)n.add(s);return Ei.filter((i)=>n.has(i))}var lM={bagger:46,radlader:48,kipper:44,mischer:45,walze:42,traktor:38,feuerwehr:50,rennwagen:92,rennen:96,polizei:64,krankenwagen:60,bus:44,motorrad:78,monstertruck:40,muellauto:45,auto:62,zug:36,gueterzug:34,hubschrauber:30,flugzeug:70,boot:40},cM=["feuerwehr","polizei","krankenwagen"],Jt=null,ya=null,Ma=null,us=(()=>{try{return localStorage.getItem("ff-sound")!=="0"}catch{return!0}})(),Up=()=>us;function Fp(){us=!us;try{localStorage.setItem("ff-sound",us?"1":"0")}catch{}if(!us)Lr()}function Op(){if(!tn||!us)return;if(!Jt)Jt=new AudioContext,ya=Jt.createGain(),ya.gain.value=.5,ya.connect(Jt.destination);if(Jt.state!=="running")Jt.resume().catch(()=>{})}function Pu(e,t,n,i,s="sine"){let r=Jt.createOscillator(),a=Jt.createGain();r.type=s,r.frequency.value=e,a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(i,t+.02),a.gain.exponentialRampToValueAtTime(8e-4,t+n),r.connect(a).connect(ya),r.start(t),r.stop(t+n+.05)}function Bp(e){if(!Jt||!us||Jt.state!=="running")return;Lr();let t=Jt.currentTime;[523,659,784,1047,1319].forEach((c,h)=>Pu(c,t+h*.09,.7,.16));let n=lM[e];if(!n)return;let i=Jt.createGain(),s=Jt.createBiquadFilter(),r=Jt.createOscillator(),a=Jt.createOscillator(),o=Jt.createGain(),l=Jt.createGain();if(s.type="lowpass",s.frequency.value=n*7,r.type="sawtooth",r.frequency.setValueAtTime(n*.8,t),r.frequency.linearRampToValueAtTime(n*1.15,t+3),a.frequency.value=n/5,o.gain.value=.35,l.gain.value=.6,a.connect(o).connect(l.gain),r.connect(s).connect(l).connect(i).connect(ya),i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(.22,t+1.4),r.start(t),a.start(t),Ma={gain:i,nodes:[r,a]},cM.includes(e))for(let c=0;c<6;c++)Pu(c%2?440:587,t+1.2+c*.45,.5,.09,"triangle")}function Lr(){if(!Jt||!Ma)return;let{gain:e,nodes:t}=Ma,n=Jt.currentTime;Ma=null,e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(0,n,.12);for(let i of t)i.stop(n+.7)}function zp(){if(Ma)Lr();if(!Jt||!us||Jt.state!=="running")return;[784,659,523].forEach((e,t)=>Pu(e,Jt.currentTime+t*.08,.35,.1))}var uM=gl?`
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
  <p>Questions? You’ll find the developer’s contact details on the app’s App Store page.</p>`,dM=gl?`
  <h2>iPad richtig sperren</h2>
  <p>Mit dem Geführten Zugriff bleibt Ihr Kind beim Malen und kann die App nicht verlassen. Einmal einrichten, dann sind es zwei Handgriffe:</p>
  <ol><li>Einstellungen → Bedienungshilfen → Geführter Zugriff einschalten, dort einen Code festlegen.</li>
  <li>${hs} öffnen, dann die obere Taste (oder Home-Taste) dreimal drücken und auf „Starten“ tippen.</li>
  <li>Beenden: wieder dreimal drücken und Code eingeben.</li></ol>
  <p>Das stoppt auch die Wischgesten mit vier und fünf Fingern, die beim Malen sonst die App wechseln.</p>`:`
  <h2>Lock this iPad</h2>
  <p>Guided Access keeps your child in the painting and stops them from leaving the app. Set it up once, then it takes two steps:</p>
  <ol><li>Go to Settings → Accessibility → Guided Access, turn it on and set a passcode.</li>
  <li>Open ${hs}, press the top button (or Home button) three times and tap “Start”.</li>
  <li>To end it, press three times again and enter the passcode.</li></ol>
  <p>This also stops the four and five finger swipes that would otherwise switch apps while painting.</p>`,fM=`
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
  <p>iPad: in Safari „Teilen“ → „Zum Home-Bildschirm“ und das Spiel von dort öffnen.</p>`,Du=0,Hp=(e)=>{if(e>Du)Du=e},Gp=!1,Nu=null,Uu=0;function $s(){clearTimeout(Uu),Nu?.remove(),Nu=null}function bl(e){let t=ba(`<p></p><button class="main">${rt("Gut","OK")}</button>`,20);t.querySelector("p").textContent=e,t.querySelector("button").onclick=$s}function ba(e,t){$s();let n=document.createElement("section");n.className="dialog",n.innerHTML=`<div role="dialog" aria-modal="true">${e}</div>`;let i=()=>{clearTimeout(Uu),Uu=window.setTimeout($s,t*1e3)};return n.addEventListener("pointerdown",i),n.addEventListener("keydown",i),i(),document.querySelector("#app").append(n),n.querySelector("button")?.focus(),Nu=n}function Ou(e=$s){let t=ba(`${tn?dM:fM}<button class="main">${rt("Fertig","Done")}</button>`,300);if(t.firstElementChild.classList.add("guide"),!tn)t.querySelector(".count").textContent=`Dieses Gerät kann laut Browser ${navigator.maxTouchPoints||0} Finger gleichzeitig. Bisher beim Malen angekommen: ${Du}.`;t.querySelector("button").onclick=e}var Vp=rt("Für Erwachsene","For grown-ups"),pM=rt("Weiter malen","Keep painting"),kp=()=>Up()?rt("Ton ausschalten","Turn sound off"):rt("Ton einschalten","Turn sound on");function Fu(e){let t=ba(tn?`<h2>${Vp}</h2>
    ${e.shop?`<button data-do="shop">${rt("Mehr Bilder","More pictures")}</button>`:""}<button data-do="film">${rt("Als Video teilen","Share as a video")}</button>
    <button data-do="save">${rt("Bild speichern oder teilen","Save or share picture")}</button><button data-do="clear">${rt("Dieses Blatt leeren","Clear this page")}</button>
    <button data-do="sound">${kp()}</button><button data-do="guide">${rt("iPad richtig sperren","Lock this iPad")}</button>
    <button data-do="privacy">${rt("Datenschutz","Privacy")}</button><button data-do="close" class="main">${pM}</button>`:`<h2>Für Erwachsene</h2>
    <button data-do="save">Bild speichern</button><button data-do="clear">Dieses Blatt leeren</button>
    <button data-do="guide">Tablet richtig sperren</button><button data-do="free">Dieses Tablet entsperren</button>
    <button data-do="mode">Allein oder zusammen malen</button>
    <button data-do="quit">${Gp?"Malen beenden":"Auf allen Tablets beenden"}</button><button data-do="close" class="main">Weiter malen</button>`,45),n="";t.onclick=(i)=>{let s=i.target.closest("button"),r=s?.dataset.do;if(!s||!r)return;if((r==="clear"||r==="quit")&&n!==r){n=r,s.textContent=r==="clear"?rt("Wirklich leeren? Noch einmal tippen","Really clear it? Tap again"):"Wirklich beenden? Noch einmal tippen",s.classList.add("sure");return}if(r==="sound"){Fp(),s.textContent=kp();return}if(r==="privacy"){let a=ba(`${uM}<button class="main">${rt("Fertig","Done")}</button>`,300);a.firstElementChild.classList.add("guide"),a.querySelector("button").onclick=()=>Fu(e);return}if(r==="guide")return Ou(()=>Fu(e));if($s(),r!=="close")e[r]?.()}}function Wp(e,t){Gp=t;let n=6+Math.floor(Math.random()*4),i=6+Math.floor(Math.random()*4),s=String(n*i),r=ba(`<h2>${Vp}</h2><p class="sum">${n} × ${i} = <output>?</output></p>
    <div class="keys">${[1,2,3,4,5,6,7,8,9].map((l)=>`<button>${l}</button>`).join("")}<button data-back class="wide">${rt("Zurück zum Malen","Back to painting")}</button><button>0</button></div>`,15),a="",o=(l)=>{if(a+=l,r.querySelector("output").textContent=a,a.length<s.length)return;if(a===s)Fu(e);else $s()};r.onclick=(l)=>{let c=l.target.closest("button");if(!c)return;if("back"in c.dataset)$s();else o(c.textContent)},r.onkeydown=(l)=>{if(/^\d$/.test(l.key))o(l.key)}}var Xp=null;var El=Fn+1,mM=4e3,gM=2500,Ys=(e)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,Js={undo:Ys('<path d="M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3"/>'),sheets:Ys('<rect x="7" y="3" width="14" height="14" rx="2"/><path d="M17 17v4H3V7h4M10 13l3-3 2 2 3-4"/>'),lock:Ys('<rect x="5" y="11" width="14" height="10" rx="2"/><path class="shut" d="M8 11V7a4 4 0 0 1 8 0v4"/><path class="free" d="M8 11V7a4 4 0 0 1 7.500-2"/>'),wand:Ys('<path d="m4 20 10-10M12 8l4 4M17 2v4M15 4h4M20 10v4M18 12h4M8 3v3M6.500 4.500h3"/>'),inside:Ys('<path d="M7 9c2-2 2 7 4 5s1-8 3-7 1 9 3 7" stroke="#e5322d" stroke-width="3"/><circle cx="12" cy="12" r="9.500"/>'),across:Ys('<circle cx="12" cy="12" r="7"/><path d="M2 8c4-6 3 13 7 8s1-14 5-12 0 16 4 14 2-8 4-9" stroke="#e5322d" stroke-width="3"/>'),eraser:Ys('<path d="m4 15 9-9a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3l-7 7H8zM9 10l7 7M8 20h13"/>')},Sl=(e,t,n,i)=>`<g transform="translate(${e} ${t}) scale(${n})">${[[22,46,"#ff8a1f"],[38,26,"#ffd21f"],[58,21,"#9bd32c"],[76,32,"#2f7de0"],[86,60,"#f56bb0"]].map(([s,r,a])=>`<circle cx="${s}" cy="${r}" r="9" fill="${a}"/>`).join("")}<path d="M36 70c0-16 10-25 22-25s20 9 20 22-10 21-22 21-20-6-20-18z" fill="${i}"/></g>`,Br={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},Vu=(e,t="abcdefghijkmnpqrstuvwxyz23456789")=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join(""),Fr=new URLSearchParams(location.search),Ti=Fr.get("watch")==="1",Wu=Fr.get("pid")??Fr.get("partyPid")??Br.get("ff-pid")??Vu(14);if(!Fr.has("pid")&&!Fr.has("partyPid"))Br.set("ff-pid",Wu);var _M=Ti?"tv"+Vu(10):Wu,Ca=document.createElement("div");Ca.id="app";Ca.innerHTML=`
  <nav id="inks" aria-label="${rt("Farben","Colors")}">${[...Vi.map((e,t)=>t),Fn,El].map((e)=>`<button data-color="${e}" aria-label="${e===Fn?rt("Regenbogen","Rainbow"):e===El?rt("Jeder Finger eine andere Farbe","A different color for every finger"):`${rt("Farbe","Color")} ${e+1}`}" style="${e<Fn?`background:${Vi[e]}`:""}"></button>`).join("")}
    <button data-free="0" class="tool" aria-label="${rt("In den Formen malen","Paint inside the shapes")}">${Js.inside}</button><button data-free="1" class="tool" aria-label="${rt("Frei über alles malen","Paint anywhere")}">${Js.across}</button>
    <button data-sheets class="tool" aria-label="${rt("Bild aussuchen","Choose a picture")}">${Js.sheets}</button><button data-lock class="tool" aria-label="${rt("Für Erwachsene: gedrückt halten","For grown-ups: press and hold")}">${Js.lock}</button></nav>
  <main id="board"><div id="sheet"></div></main>
  <nav id="kit" aria-label="${rt("Muster und Pinsel","Patterns and brushes")}">${Ll.map((e,t)=>`<button data-tex="${t}" aria-label="${Ap(t,e)}"></button>`).join("")}
    ${Qs.map((e,t)=>`<button data-size="${t}" class="tool" aria-label="${rt("Pinsel","Brush")} ${t+1}"><i style="--s:${[18,38,66][t]}%"></i></button>`).join("")}<button data-tex="${ni}" class="tool" aria-label="${rt("Radierer","Eraser")}">${Js.eraser}</button><button data-undo class="tool" aria-label="${rt("Rückgängig","Undo")}">${Js.undo}</button><button data-play class="tool" aria-label="${rt("Lebendig machen","Bring it to life")}" aria-pressed="false">${Js.wand}</button></nav>
  <div id="net" role="status" hidden>Keine Verbindung. Weitermalen geht trotzdem.</div>
  <section id="picker" hidden></section>
  <section id="start" ${Ti?"hidden":""}><div><button id="solo"><svg viewBox="0 0 100 100" aria-hidden="true">${Sl(0,0,1,"#e5322d")}</svg><b>Allein</b></button>
    <button id="team"><svg viewBox="0 0 100 100" aria-hidden="true">${Sl(24,-4,.52,"#23964a")}${Sl(-2,44,.52,"#e5322d")}${Sl(48,44,.52,"#5b3fc4")}</svg><b>Zusammen</b></button></div>
    <button id="help">Für Eltern: Tablet richtig sperren</button></section>`;document.body.append(Ca);document.body.classList.toggle("tv",Ti);document.body.classList.toggle("app",tn);document.documentElement.lang=rt("de","en");var En=(e)=>Ca.querySelector(e),Ks=En("#board"),Xu=En("#sheet"),wi=En("#picker"),yt=new Iu,In=new _u;Xu.append(...yt.layers,...In.layers);var Pr=0,Dr=0,Zu=1,qu=Br.get("ff-free")==="1";function Sa(){for(let e of Ca.querySelectorAll("[data-color],[data-tex],[data-size],[data-free]")){let t=e.dataset,n=t.color?+t.color===Pr&&Dr!==ni:t.tex?+t.tex===Dr:t.free?t.free==="1"===qu:+t.size===Zu;if(e.setAttribute("aria-pressed",String(n)),t.tex&&+t.tex!==ni){let i=document.createElement("canvas"),s=i.getContext("2d");i.width=i.height=96;for(let r=0;r<4;r++)s.drawImage(pu(+t.tex,Pr===El?[0,2,6,8][r]:Pr,r*8),r*24,0,24,96,r*24,0,24,96);e.replaceChildren(i)}}}function Zp(e){let t=e.dataset;if(ds&&!t.sheet)return;if(t.color){if(Pr=+t.color,Dr===ni)Dr=0;Sa()}else if(t.tex)Dr=+t.tex,Sa();else if(t.size)Zu=+t.size,Sa();else if(t.free)qu=t.free==="1",Br.set("ff-free",t.free),Sa();else if("undo"in t)Cl(),Xn({t:"undo"});else if("play"in t){if(Ta($u,!fs),!Xn({t:"play",on:!fs}))Aa()}else if("sheets"in t)jp();else if(t.sheet){if(wi.hidden=!0,t.sheet!==yt.sheet)Qu(t.sheet)}}for(let e of[En("#inks"),En("#kit"),wi])e.addEventListener("pointerdown",(t)=>{let n=t.target.closest("button");if(!n||e===wi)return;if("lock"in n.dataset)bM(n,t.pointerId);else Zp(n)}),e.addEventListener("click",(t)=>{let n=t.target.closest("button");if(n&&(e===wi||t.detail===0))if("lock"in n.dataset)Yp();else Zp(n)});var ds=0,$u=6e3,xM=5e3,vM=7e3,yM=1200;function Ta(e,t=!1){clearTimeout(ds),ds=window.setTimeout(Aa,e),document.body.classList.add("busy"),document.body.classList.toggle("loading",t)}function Aa(){clearTimeout(ds),ds=0,document.body.classList.remove("busy","loading")}var fs=!1,wl=0;function Yu(e,t=0){if(fs=e,e&&cn)ju({t:"solo",wand:!0});if(e){for(let i of Wn.values())yt.draw(i),i.done=!0;Wn.clear(),Ta($u,!0);let n=++wl;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(n!==wl)return;if(In.start(yt.sheet,yt.picture(),t),En("[data-play]").setAttribute("aria-pressed",String(In.running)),In.running)Ta(La[yt.sheet]?vM:xM),Bp(yt.sheet);else Aa()}));return}if(wl++,In.running)Ta(yM),zp();else Aa();In.stop(),En("[data-play]").setAttribute("aria-pressed","false")}function Ju(){document.body.classList.toggle("blank",!Hi[yt.sheet].areas.length),fs=!1,Lr(),wl++,Aa(),In.clear(),En("[data-play]").setAttribute("aria-pressed","false")}var Yp=()=>Eu()?Wp({clear:()=>void Xn({t:"clear"}),save:()=>yt.picture().toBlob((e)=>{if(!e)return;if(tn)return void yu(e,`${hs} ${Mu(yt.sheet,Hi[yt.sheet].name)}.png`);let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=`fingerfarben-${yt.sheet}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}),free:Cu,shop:Xp,film:MM,quit:()=>{if(Ur==="solo"||!Xn({t:"quit"}))Jp()},mode:()=>{En("#start").hidden=!1}},Ur==="solo"):vl(),qp=8e3,Tl=null;function MM(){if(Tl)return;if(fs||In.running)Xn({t:"play",on:!1}),Yu(!1),In.clear();Xn({t:"play",on:!0});let e=performance.now(),t=setInterval(()=>{if(!In.running){if(performance.now()-e>$u)clearInterval(t),bl(rt("Erst etwas malen, dann klappt das Video.","Paint something first, then you can make a video."));return}clearInterval(t);let n=Tl=Cp(()=>[...yt.layers,...In.layers]);if(!n)return bl(rt("Auf diesem Gerät lässt sich leider kein Video aufnehmen.","Sorry, this device can’t record a video."));Ta(qp+1e3),setTimeout(async()=>{Tl=null;let i=await n.stop();if(!i||!await yu(i,n.name))bl(rt("Das Video hat nicht geklappt. Bitte noch einmal versuchen.","The video didn’t work. Please try again."))},qp)},50)}function bM(e,t){if(!Eu())return vl();e.classList.add("holding");let n=(s)=>{if(s&&s.pointerId!==t)return;clearTimeout(i),e.classList.remove("holding"),removeEventListener("pointerup",n),removeEventListener("pointercancel",n)},i=setTimeout(()=>{n(),Yp()},gM);addEventListener("pointerup",n),addEventListener("pointercancel",n)}function Jp(){if(Ti)return;Cu();let e=[...document.body.children].map((t)=>t.shadowRoot?.querySelector("#yes")).find(Boolean);if(e)e.click();else location.href="/"}var Ku={};function Kp(){for(let e of wi.querySelectorAll("[data-sheet]")){let t=(Ku[e.dataset.sheet]??0)-(e.dataset.sheet===yt.sheet?1:0);e.querySelector("span").textContent="●".repeat(Math.max(0,Math.min(6,t))),e.setAttribute("aria-pressed",String(e.dataset.sheet===yt.sheet))}}function jp(){if(!wi.childElementCount)for(let e of tn?Lu(vu()):Ei){let t=document.createElement("button"),n=document.createElement("canvas"),i=n.getContext("2d");t.dataset.sheet=e,t.setAttribute("aria-label",Mu(e,Hi[e].name)),n.width=Mt/4,n.height=xt/4,i.scale(.25,.25),Ru(i,e),t.append(n,document.createElement("span")),wi.append(t)}Kp(),wi.hidden=!1}var js=null,Nr=!1,Or=new Map,Ur=Ti?"team":null,cn=null,ku={pid:Wu,room:"SOLO",name:"",watch:!1,send:(e)=>Qp(JSON.parse(e))},ju=(e)=>{if(js?.readyState===1)js.send(JSON.stringify(e))},Ea={pid:"screen",room:"SOLO",name:"",watch:!0,send:(e)=>{let t=JSON.parse(e);if(t.t!=="who"&&t.t!=="quit"&&t.t!=="mirror")ju({t:"mirror",m:t})}},Al=()=>{if(cn){Cl();let e=cn.save();if(tn)Tp(e);else Br.set("ff-solo",e)}};function Hu(e){if(En("#start").hidden=!0,vl(),Ur===e)return;if(Ur==="solo")Al();if(Ur=e,cn=null,Ku={},e==="solo")En("#net").hidden=!0,cn=new Ol("SOLO",Date.now,15e4),cn.restore(ku,tn?wp():Br.get("ff-solo")??""),cn.join(ku),js?.close();Qu(yt.sheet)}var Xn=(e)=>{if(cn)return cn.receive(ku,JSON.stringify(e)),!0;if(js?.readyState!==1)return!1;return js.send(JSON.stringify(e)),!0};function Qu(e){Cl(),Wn.clear(),Or.clear(),Nr=!1,yt.open(e,[]),Ju(),Xn({t:"open",sheet:e})}function Cl(){if(!Nr||!cn&&js?.readyState!==1)return;for(let[e,t]of Or){if(t.sent<0)Xn({t:"begin",stroke:{...t.s,done:!1}});else if(t.sent<t.s.pts.length)Xn({t:"more",id:e,pts:t.s.pts.slice(t.sent)});if(t.sent=t.s.pts.length,t.s.done)Xn({t:"end",id:e}),Or.delete(e)}}function Qp(e){if(e.t==="quit")return Jp();if(e.t==="mirror"){if(!cn)return;if(cn.conns.has(Ea))cn.leave(Ea);if(e.on)cn.join(Ea);return}if(e.t==="who")return Ku=e.count,Kp();if(e.t==="sheet"){if(!Ti&&e.sheet!==yt.sheet)return;if(Nr&&!Ti)Or.clear(),Wn.clear();yt.open(e.sheet,e.strokes),Ju();for(let n of Or.values())n.sent=-1,yt.add(n.s);Nr=!0;return}if(!Nr)return;if(e.t==="play")return Yu(e.on,e.variant);if(e.t==="begin")return yt.add(e.stroke);if(e.t==="undo")return yt.remove(e.id);let t=yt.get(e.id);if(!t)return;if(e.t==="end")t.done=!0;else{for(let n of e.pts)t.pts.push(n);yt.draw(t)}}function em(){let e=(Fr.get("name")??"").slice(0,14),t=js=new WebSocket(`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws/fingerfarben?${new URLSearchParams({pid:_M,name:e,...Ti?{watch:"1"}:{}})}`);t.onopen=()=>{if(En("#net").hidden=!0,!Ti&&Ur==="team")Xn({t:"open",sheet:yt.sheet});if(cn)ju({t:"solo",wand:fs})},t.onmessage=(n)=>{let i=JSON.parse(n.data);if(!cn||i.t==="quit"||i.t==="mirror")Qp(i)},t.onclose=()=>{if(cn?.conns.has(Ea))cn.leave(Ea);if(!cn)Nr=!1,En("#net").hidden=!1;setTimeout(em,1500)}}var Wn=new Map,SM=Vu(8),wM=0,wa=Xu.getBoundingClientRect(),Gu=()=>{wa=Xu.getBoundingClientRect()};new ResizeObserver(Gu).observe(Ks);var Bu=(e)=>[Math.round((e.clientX-wa.left)/wa.width*Mt),Math.round((e.clientY-wa.top)/wa.height*xt)];function zu(e,t,n,i){let s=new Set([...Wn.values()].map((l)=>l.color)),r=Vi.map((l,c)=>c).filter((l)=>!s.has(l)),a=r.length?r:Vi.map((l,c)=>c),o={id:`${SM}-${wM++}`,tex:Dr,size:Zu,color:Pr===El?a[Math.floor(Math.random()*a.length)]:Pr,region:qu?er:yt.region(t,n),...i&&{tex:i.tex,size:i.size,color:i.color,region:i.region},pts:[t,n],done:!1};Wn.set(e,o),Or.set(o.id,{s:o,sent:-1}),yt.add(o)}if(!Ti){Ks.addEventListener("pointerdown",(t)=>{if(t.button>0)return;if(ds)return;if(In.running){Xn({t:"play",on:!1}),Yu(!1);return}if(fs)Xn({t:"play",on:!1});if(Gu(),t.pointerType!=="touch")try{Ks.setPointerCapture(t.pointerId)}catch{}zu(t.pointerId,...Bu(t))}),Ks.addEventListener("pointermove",(t)=>{if(!Wn.has(t.pointerId)){if(t.pointerType!=="touch"||ds||fs||In.running)return;return Gu(),zu(t.pointerId,...Bu(t))}let n=t.getCoalescedEvents?.()??[];for(let i of n.length?n:[t]){let s=Wn.get(t.pointerId),[r,a]=Bu(i),o=s.pts.length;if(Math.hypot(r-s.pts[o-2],a-s.pts[o-1])<5)continue;if(s.pts.push(r,a),s.pts.length>=mM)yt.draw(s),s.done=!0,zu(t.pointerId,r,a,s)}});let e=(t)=>{let n=Wn.get(t.pointerId);if(n)yt.draw(n),n.done=!0,Wn.delete(t.pointerId)};Ks.addEventListener("pointerup",e),Ks.addEventListener("pointercancel",e),Ks.addEventListener("lostpointercapture",(t)=>{if(t.pointerType!=="touch")e(t)});for(let t of["touchstart","touchmove"])addEventListener(t,(n)=>Hp(n.touches.length),{passive:!0});for(let t of["pointerup","touchend","click"])addEventListener(t,()=>{if(!Wn.size)Au()});for(let t of["pointerup","click"])En("#solo").addEventListener(t,()=>Hu("solo")),En("#team").addEventListener(t,()=>Hu("team"));document.addEventListener("visibilitychange",()=>{if(document.hidden)Al()}),addEventListener("pagehide",Al),En("#help").addEventListener("click",()=>Ou())}var $p=0;requestAnimationFrame(function e(t){for(let n of Wn.values())yt.draw(n);if(In.frame(performance.now()),Tl?.frame(),t-$p>40)$p=t,Cl();requestAnimationFrame(e)});Sa();Ju();if(tn){Hu("solo"),bp(()=>{if(wi.replaceChildren(),!wi.hidden)jp();if(!Lu(vu()).includes(yt.sheet))Qu("leer")});for(let e of["pointerdown","pointerup"])addEventListener(e,Op,{capture:!0});document.addEventListener("visibilitychange",()=>{if(document.hidden)Lr()}),setTimeout(()=>In.warm(),600),setInterval(()=>{if(!Wn.size&&!ds)Al()},15e3)}else em();})();
