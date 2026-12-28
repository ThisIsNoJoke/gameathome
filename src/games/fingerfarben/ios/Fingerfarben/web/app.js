(()=>{var Qe=1600,je=1200,mi=["#e5322d","#ff8a1f","#ffd21f","#9bd32c","#23964a","#1fb8b0","#2f7de0","#5b3fc4","#f56bb0","#8a5230","#f4bd94","#2b2b33"],dn=mi.length,hs=[26,60,120],Mo=["Glatt","Wachsmalstift","Glitzer","Punkte","Streifen","Sterne","Herzen","Karo","Wellen","Fell","Mauer","Schuppen"],Rn=Mo.length,Qn=["leer","leer-2","bagger","radlader","kipper","mischer","kran","walze","traktor","feuerwehr","zug","flugzeug","rennwagen","rennen","polizei","krankenwagen","bus","motorrad","monstertruck","muellauto","gueterzug","hubschrauber","marienkaefer","krake","fisch","schmetterling","katze","dino","schildkroete","pinguin","eule","roboter","haus","auto","rakete","boot","blume","eis","schneemann","formen"],So=6,kh=60,us=-2,Br=40,zr=20000,bo=400000;var x0=20,$s=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n;function To(e,t){if(!Array.isArray(e)||!e.length||e.length%2||e.length>t)return null;if(!e.every((n)=>typeof n==="number"&&Number.isFinite(n)))return null;return e.map((n,i)=>Math.round(Math.max(-100,Math.min((i%2?je:Qe)+100,n))))}function Eo(e){if(!e||typeof e!=="object")return null;let t=e,n=To(t.pts,zr);if(!n||!Hh(t.id))return null;if(!$s(t.tex,0,Rn)||!$s(t.color,0,dn)||!$s(t.size,0,hs.length-1)||!$s(t.region,us,kh))return null;return{id:t.id,tex:t.tex,color:t.color,size:t.size,region:t.region,pts:n,done:t.done===!0}}var Hh=(e)=>typeof e==="string"&&/^[a-z0-9]{4,12}-\d{1,9}$/.test(e);function v0(e){if(!e||typeof e!=="object")return null;let t=e;if(t.t==="play")return $s(t.variant,0,So-1)?{t:"play",on:t.on===!0,variant:t.variant}:null;if(t.t==="begin"){let i=Eo(t.stroke);return i&&{t:"begin",stroke:i}}if(t.t==="sheet"){if(!Qn.includes(t.sheet)||!Array.isArray(t.strokes))return null;let i=bo,s=t.strokes.map(Eo).filter((r)=>!!r&&(i-=r.pts.length)>=0);return{t:"sheet",sheet:t.sheet,strokes:s}}if(!Hh(t.id))return null;if(t.t==="end"||t.t==="undo")return{t:t.t,id:t.id};let n=t.t==="more"&&To(t.pts,zr);return n?{t:"more",id:t.id,pts:n}:null}var wo=({id:e,tex:t,color:n,size:i,region:s,pts:r,done:a})=>({id:e,tex:t,color:n,size:i,region:s,pts:r,done:a});class Ao{code;now;maxSheet;random;conns=new Map;sheets=new Map;emptyAt=0;solos=new Set;star=null;live=null;constructor(e,t=Date.now,n=bo,i=Math.random){this.code=e;this.now=t;this.maxSheet=n;this.random=i}join(e){if(this.conns.set(e,null),!e.watch)return;this.show(e,this.busiest()??"leer"),this.direct(!0)}leave(e){if(this.finish(e),this.conns.delete(e),this.solos.delete(e),!this.conns.size)this.emptyAt=this.now();this.who()}receive(e,t){let n;try{n=JSON.parse(typeof t==="string"?t:new TextDecoder().decode(t))}catch{return}if(!n||typeof n!=="object"||e.watch||!this.conns.has(e))return;if(n.t==="quit")return this.cast({t:"quit"});if(n.t==="solo"){if(this.finish(e),this.conns.set(e,null),this.solos.add(e),n.wand===!0)this.star=e;return this.who()}if(n.t==="mirror"){let a=e===this.live&&v0(n.m);if(a){for(let o of this.conns.keys())if(o.watch)o.send(JSON.stringify(a))}return}if(n.t==="open"){if(!Qn.includes(n.sheet))return;return this.solos.delete(e),this.finish(e),this.show(e,n.sheet),this.who()}let i=this.conns.get(e);if(!i)return;let s=this.sheet(i);if(n.t==="begin")return this.begin(e,i,s,n.stroke);if(n.t==="play")return this.play(i,n.on===!0);if(n.t==="undo"){this.play(i,!1);let a=s.strokes.findLastIndex((l)=>l.pid===e.pid&&l.done);if(a<0||a<s.strokes.length-Br)return;let[o]=s.strokes.splice(a,1);return s.numbers-=o.pts.length,this.cast({t:"undo",id:o.id},i)}if(n.t==="clear")return this.play(i,!1),this.sheets.delete(i),this.cast({t:"sheet",sheet:i,strokes:[]},i);let r=s.strokes.findLast((a)=>a.id===n.id&&a.by===e&&!a.done);if(!r)return;if(n.t==="end")r.done=!0,this.cast({t:"end",id:r.id},i,e);else if(n.t==="more"){let a=To(n.pts,zr-r.pts.length);if(!a)return;for(let o of a)r.pts.push(o);s.numbers+=a.length,this.cast({t:"more",id:r.id,pts:a},i,e),this.trim(s)}}next(e){if(e<0||e>0&&this.random()<0.3)return 0;let t=Array.from({length:So-1},(n,i)=>i+1).filter((n)=>n!==e);return t[Math.floor(this.random()*t.length)]}play(e,t){let n=this.sheet(e);if(n.playing===t)return;if(n.playing=t,t)n.variant=this.next(n.variant);this.cast({t:"play",on:t,variant:Math.max(0,n.variant)},e)}save(){return JSON.stringify([...this.sheets].filter(([,e])=>e.strokes.length).map(([e,t])=>[e,t.strokes.map(wo)]))}restore(e,t){let n;try{n=JSON.parse(t)}catch{return}if(!Array.isArray(n))return;for(let[i,s]of n){if(!Qn.includes(i)||!Array.isArray(s))continue;let r=this.sheet(i);for(let a of s){this.begin(e,i,r,a);for(let o of r.strokes.slice(-1))o.done=!0}}}begin(e,t,n,i){let s=Eo(i);if(!s)return;let r=n.strokes.findIndex((o)=>o.id===s.id);if(r>=0&&n.strokes[r].pid!==e.pid)return;if(n.strokes.filter((o)=>o.by===e&&!o.done).length>=x0)return;let a={...s,done:!1,pid:e.pid,by:e};if(r>=0)n.numbers-=n.strokes[r].pts.length,n.strokes[r]=a;else n.strokes.push(a);n.numbers+=a.pts.length,this.cast({t:"begin",stroke:wo(a)},t,e),this.trim(n)}trim(e){while(e.numbers>this.maxSheet&&e.strokes[0]?.done)e.numbers-=e.strokes.shift().pts.length}sheet(e){let t=this.sheets.get(e);if(!t)this.sheets.set(e,t={strokes:[],numbers:0,playing:!1,variant:-1});return t}show(e,t){let n=this.sheet(t);if(!this.count()[t])n.playing=!1;if(this.conns.set(e,t),e.send(JSON.stringify({t:"sheet",sheet:t,strokes:n.strokes.map(wo)})),n.playing)e.send(JSON.stringify({t:"play",on:!0,variant:Math.max(0,n.variant)}))}finish(e){let t=this.conns.get(e);if(!t)return;for(let n of this.sheet(t).strokes)if(n.by===e&&!n.done)n.done=!0,this.cast({t:"end",id:n.id},t,e)}count(){let e={};for(let[t,n]of this.conns)if(n&&!t.watch)e[n]=(e[n]??0)+1;return e}busiest(){return Object.entries(this.count()).sort((e,t)=>t[1]-e[1])[0]?.[0]??null}who(){this.cast({t:"who",count:this.count()});let e=this.busiest(),t=this.count();if(e){for(let[n,i]of this.conns)if(n.watch&&(t[i]??0)<t[e])this.show(n,e)}this.direct()}direct(e=!1){let t=[...this.conns.keys()].filter((i)=>i.watch);if(!this.star||!this.solos.has(this.star))this.star=[...this.solos].at(-1)??null;let n=t.length&&!this.busiest()?this.star:null;if(n===this.live&&!e)return;if(this.live&&this.live!==n)this.live.send(JSON.stringify({t:"mirror",on:!1}));if(this.live=n,!n)return;for(let i of t)this.conns.set(i,null);n.send(JSON.stringify({t:"mirror",on:!0}))}cast(e,t,n){let i=JSON.stringify(e);for(let[s,r]of this.conns)if(s!==n&&(!t||r===t))s.send(i)}}var gu="188";var _u=0,tl=1,xu=2;var tr=1,vu=2,As=3,Cs=0,ln=1,sn=2,Vi=0,nr=1,nl=2,il=3,sl=4,yu=5;var Rs=100,Mu=101,Su=102,bu=103,wu=104,Eu=200,Tu=201,Au=202,Cu=203,Ru=204,Iu=205,Lu=206,Pu=207,Du=208,Nu=209,Uu=210,Fu=211,Ou=212,Bu=213,zu=214,ku=0,Hu=1,Gu=2,rl=3,Vu=4,Wu=5,Xu=6,Zu=7,qu=0,Yu=1,$u=2,Gn=0,al=1,ol=2,ll=3,cl=4,hl=5,ul=6,dl=7;var Wi=301,yi=302,ir=303,sr=304,da=1000,fa=1001,pa=1002,gn=1003,ma=1004;var fl=1005;var Mn=1006,Ju=1007;var Is=1008;var Nn=1009,Ku=1010,Qu=1011,rr=1012,pl=1013,Mi=1014,Vn=1015,Wn=1016,ml=1017,gl=1018,Xi=1020,ju=35902,ed=35899,td=1021,nd=1022,oi=1023,Zi=1026,li=1027,id=1028,_l=1029,qi=1030,xl=1031;var vl=1033,ga=33776,_a=33777,xa=33778,va=33779,yl=35840,Ml=35841,Sl=35842,bl=35843,wl=36196,El=37492,Tl=37496,Al=37488,Cl=37489,ya=37490,Rl=37491,Il=37808,Ll=37809,Pl=37810,Dl=37811,Nl=37812,Ul=37813,Fl=37814,Ol=37815,Bl=37816,zl=37817,kl=37818,Hl=37819,Gl=37820,Vl=37821,Wl=36492,Xl=36494,Zl=36495,ql=36283,Yl=36284,Ma=36285,$l=36286;var Jl=0,sd=1,Yi="",Ls="srgb",Kl="srgb-linear",Ql="linear",ht="srgb";var rd=512,ad=513,od=514,jl=515,ld=516,cd=517,ec=518,tc=519;var nc="300 es",ic=2000;function y0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var M0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")M0.Float16Array=Float16Array;function S0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function er(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function hd(){let e=er("canvas");return e.style.display="block",e}var Gh={},Ts=null;function sc(...e){let t="THREE."+e.shift();if(Ts)Ts("log",t,...e);else console.log(t,...e)}function ud(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ne(...e){e=ud(e);let t="THREE."+e.shift();if(Ts)Ts("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function De(...e){e=ud(e);let t="THREE."+e.shift();if(Ts)Ts("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Hn(...e){let t=e.join(" ");if(t in Gh)return;Gh[t]=!0,Ne(...e)}function dd(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var fd={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class ci{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Co=Math.PI/180,ua=180/Math.PI;function ar(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[e&255]+Yt[e>>8&255]+Yt[e>>16&255]+Yt[e>>24&255]+"-"+Yt[t&255]+Yt[t>>8&255]+"-"+Yt[t>>16&15|64]+Yt[t>>24&255]+"-"+Yt[n&63|128]+Yt[n>>8&255]+"-"+Yt[n>>16&255]+Yt[n>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function Ze(e,t,n){return Math.max(t,Math.min(n,e))}function b0(e,t){return(e%t+t)%t}function Ro(e,t,n){return(1-n)*e+n*t}function Sa(e){return Math.pow(2,Math.floor(Math.log2(e)))}function rc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function w0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=rc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function E0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=rc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class He{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],f=s[r+2],_=s[r+3];if(h!==_||o!==u||l!==d||c!==f){let M=o*u+l*d+c*f+h*_;if(M<0)u=-u,d=-d,f=-f,_=-_,M=-M;let g=1-a;if(M<0.9995){let p=Math.acos(M),b=Math.sin(p);g=Math.sin(g*p)/b,a=Math.sin(a*p)/b,o=o*g+u*a,l=l*g+d*a,c=c*g+f*a,h=h*g+_*a}else{o=o*g+u*a,l=l*g+d*a,c=c*g+f*a,h=h*g+_*a;let p=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=p,l*=p,c*=p,h*=p}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],f=s[r+3];return e[t]=a*f+c*h+o*d-l*u,e[t+1]=o*f+c*u+l*h-a*d,e[t+2]=l*f+c*d+a*u-o*h,e[t+3]=c*f-a*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"YXZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"ZXY":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"ZYX":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"YZX":this._x=u*c*h+l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h-u*d*f;break;case"XZY":this._x=u*c*h-l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h+u*d*f;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=n+a+h;if(u>0){let d=0.5/Math.sqrt(u+1);this._w=0.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Io.copy(this).projectOnVector(e),this.sub(Io)}reflect(e){return this.sub(Io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Io=new z,Vh=new hi;class Oe{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],f=n[8],_=i[0],M=i[3],g=i[6],p=i[1],b=i[4],E=i[7],S=i[2],T=i[5],A=i[8];return s[0]=r*_+a*p+o*S,s[3]=r*M+a*b+o*T,s[6]=r*g+a*E+o*A,s[1]=l*_+c*p+h*S,s[4]=l*M+c*b+h*T,s[7]=l*g+c*E+h*A,s[2]=u*_+d*p+f*S,s[5]=u*M+d*b+f*T,s[8]=u*g+d*E+f*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,f=t*h+n*u+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=h*_,e[1]=(i*l-c*n)*_,e[2]=(a*n-i*r)*_,e[3]=u*_,e[4]=(c*t-i*o)*_,e[5]=(i*s-a*t)*_,e[6]=d*_,e[7]=(n*o-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return Hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lo.makeScale(e,t)),this}rotate(e){return Hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lo.makeRotation(-e)),this}translate(e,t){return Hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lo.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Lo=new Oe,Wh=new Oe().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Xh=new Oe().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function T0(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Ye=T0();function ri(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Es(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var ds;class ac{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(ds===void 0)ds=er("canvas");ds.width=e.width,ds.height=e.height;let i=ds.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ri(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(ri(t[n]/255)*255);else t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var A0=0;class or{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Po(i[r].image));else s.push(Po(i[r]))}else s=Po(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Po(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return ac.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Ne("Texture: Unable to serialize Texture."),{}}var C0=0,Do=new z;class Vt extends ci{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Vt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ar(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=300;Vt.DEFAULT_ANISOTROPY=1;class xt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],f=o[9],_=o[2],M=o[6],g=o[10];if(Math.abs(c-u)<0.01&&Math.abs(h-_)<0.01&&Math.abs(f-M)<0.01){if(Math.abs(c+u)<0.1&&Math.abs(h+_)<0.1&&Math.abs(f+M)<0.1&&Math.abs(l+d+g-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,E=(d+1)/2,S=(g+1)/2,T=(c+u)/4,A=(h+_)/4,m=(f+M)/4;if(b>E&&b>S)if(b<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(b),i=T/n,s=A/n;else if(E>S)if(E<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(E),n=T/i,s=m/i;else if(S<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(S),n=A/s,i=m/s;return this.set(n,i,s,t),this}let p=Math.sqrt((M-f)*(M-f)+(h-_)*(h-_)+(u-c)*(u-c));if(Math.abs(p)<0.001)p=1;return this.x=(M-f)/p,this.y=(h-_)/p,this.z=(u-c)/p,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class oc extends ci{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Vt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new or(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends oc{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class ba extends Vt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lc extends Vt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class _t{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,u,d,f,_,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,u,d,f,_,M)}set(e,t,n,i,s,r,a,o,l,c,h,u,d,f,_,M){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=u,g[3]=d,g[7]=f,g[11]=_,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/fs.setFromMatrixColumn(e,0).length(),s=1/fs.setFromMatrixColumn(e,1).length(),r=1/fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,f=a*c,_=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=d+f*l,t[5]=u-_*l,t[9]=-a*o,t[2]=_-u*l,t[6]=f+d*l,t[10]=r*o}else if(e.order==="YXZ"){let u=o*c,d=o*h,f=l*c,_=l*h;t[0]=u+_*a,t[4]=f*a-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=d*a-f,t[6]=_+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*c,d=o*h,f=l*c,_=l*h;t[0]=u-_*a,t[4]=-r*h,t[8]=f+d*a,t[1]=d+f*a,t[5]=r*c,t[9]=_-u*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*c,d=r*h,f=a*c,_=a*h;t[0]=o*c,t[4]=f*l-d,t[8]=u*l+_,t[1]=o*h,t[5]=_*l+u,t[9]=d*l-f,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,d=r*l,f=a*o,_=a*l;t[0]=o*c,t[4]=_-u*h,t[8]=f*h+d,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+f,t[10]=u-_*h}else if(e.order==="XZY"){let u=r*o,d=r*l,f=a*o,_=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=u*h+_,t[5]=r*c,t[9]=d*h-f,t[2]=f*h-d,t[6]=a*c,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R0,e,I0)}lookAt(e,t,n){let i=this.elements;if(fn.subVectors(e,t),fn.lengthSq()===0)fn.z=1;if(fn.normalize(),gi.crossVectors(n,fn),gi.lengthSq()===0){if(Math.abs(n.z)===1)fn.x+=0.0001;else fn.z+=0.0001;fn.normalize(),gi.crossVectors(n,fn)}return gi.normalize(),kr.crossVectors(fn,gi),i[0]=gi.x,i[4]=kr.x,i[8]=fn.x,i[1]=gi.y,i[5]=kr.y,i[9]=fn.y,i[2]=gi.z,i[6]=kr.z,i[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],f=n[2],_=n[6],M=n[10],g=n[14],p=n[3],b=n[7],E=n[11],S=n[15],T=i[0],A=i[4],m=i[8],y=i[12],R=i[1],N=i[5],L=i[9],O=i[13],U=i[2],F=i[6],Z=i[10],te=i[14],H=i[3],ie=i[7],q=i[11],ee=i[15];return s[0]=r*T+a*R+o*U+l*H,s[4]=r*A+a*N+o*F+l*ie,s[8]=r*m+a*L+o*Z+l*q,s[12]=r*y+a*O+o*te+l*ee,s[1]=c*T+h*R+u*U+d*H,s[5]=c*A+h*N+u*F+d*ie,s[9]=c*m+h*L+u*Z+d*q,s[13]=c*y+h*O+u*te+d*ee,s[2]=f*T+_*R+M*U+g*H,s[6]=f*A+_*N+M*F+g*ie,s[10]=f*m+_*L+M*Z+g*q,s[14]=f*y+_*O+M*te+g*ee,s[3]=p*T+b*R+E*U+S*H,s[7]=p*A+b*N+E*F+S*ie,s[11]=p*m+b*L+E*Z+S*q,s[15]=p*y+b*O+E*te+S*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],f=e[3],_=e[7],M=e[11],g=e[15],p=o*d-l*u,b=a*d-l*h,E=a*u-o*h,S=r*d-l*c,T=r*u-o*c,A=r*h-a*c;return t*(_*p-M*b+g*E)-n*(f*p-M*S+g*T)+i*(f*b-_*S+g*A)-s*(f*E-_*T+M*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],f=e[12],_=e[13],M=e[14],g=e[15],p=t*a-n*r,b=t*o-i*r,E=t*l-s*r,S=n*o-i*a,T=n*l-s*a,A=i*l-s*o,m=c*_-h*f,y=c*M-u*f,R=c*g-d*f,N=h*M-u*_,L=h*g-d*_,O=u*g-d*M,U=p*O-b*L+E*N+S*R-T*y+A*m;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/U;return e[0]=(a*O-o*L+l*N)*F,e[1]=(i*L-n*O-s*N)*F,e[2]=(_*A-M*T+g*S)*F,e[3]=(u*T-h*A-d*S)*F,e[4]=(o*R-r*O-l*y)*F,e[5]=(t*O-i*R+s*y)*F,e[6]=(M*E-f*A-g*b)*F,e[7]=(c*A-u*E+d*b)*F,e[8]=(r*L-a*R+l*m)*F,e[9]=(n*R-t*L-s*m)*F,e[10]=(f*T-_*E+g*p)*F,e[11]=(h*E-c*T-d*p)*F,e[12]=(a*y-r*N-o*m)*F,e[13]=(t*N-n*y+i*m)*F,e[14]=(_*b-f*S-M*p)*F,e[15]=(c*S-h*b+u*p)*F,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,f=s*h,_=r*c,M=r*h,g=a*h,p=o*l,b=o*c,E=o*h,{x:S,y:T,z:A}=n;return i[0]=(1-(_+g))*S,i[1]=(d+E)*S,i[2]=(f-b)*S,i[3]=0,i[4]=(d-E)*T,i[5]=(1-(u+g))*T,i[6]=(M+p)*T,i[7]=0,i[8]=(f+b)*A,i[9]=(M-p)*A,i[10]=(1-(u+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=fs.set(i[0],i[1],i[2]).length(),a=fs.set(i[4],i[5],i[6]).length(),o=fs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;In.copy(this);let l=1/r,c=1/a,h=1/o;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=c,In.elements[5]*=c,In.elements[6]*=c,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,t.setFromRotationMatrix(In),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,_;if(o)f=s/(r-s),_=r*s/(r-s);else if(a===2000)f=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),f,_;if(o)f=1/(r-s),_=r/(r-s);else if(a===2000)f=-2/(r-s),_=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var fs=new z,In=new _t,R0=new z(0,0,0),I0=new z(1,1,1),gi=new z,kr=new z,fn=new z,Zh=new _t,qh=new hi;class ai{constructor(e=0,t=0,n=0,i=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Ze(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Ze(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qh.setFromEuler(this),this.setFromQuaternion(qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class wa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var L0=0,Yh=new z,ps=new hi,jn=new _t,Hr=new z,Js=new z,P0=new z,D0=new hi,$h=new z(1,0,0),Jh=new z(0,1,0),Kh=new z(0,0,1),Qh={type:"added"},N0={type:"removed"},ms={type:"childadded",child:null},No={type:"childremoved",child:null},Uo=!0,Fo=!0;class mn extends ci{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();let e=new z,t=new ai,n=new hi,i=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new Oe}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Uo,this.matrixWorldAutoUpdate=Fo,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(Jh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(Jh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Hr.copy(e);else Hr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)jn.lookAt(Js,Hr,this.up);else jn.lookAt(Hr,Js,this.up);if(this.quaternion.setFromRotationMatrix(jn),i)jn.extractRotation(i.matrixWorld),ps.setFromRotationMatrix(jn),this.quaternion.premultiply(ps.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return De("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qh),ms.child=e,this.dispatchEvent(ms),ms.child=null;else De("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(N0),No.child=e,this.dispatchEvent(No),No.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld);return e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qh),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,D0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo=e}}mn.DEFAULT_UP=new z(0,1,0);class nn extends mn{constructor(){super();this.isGroup=!0,this.type="Group"}}var U0={type:"move"};class lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let M=t.getJointPose(_,n),g=this._getHandJoint(l,_);if(M!==null)g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius;g.visible=M!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=0.02,f=0.005;if(l.inputState.pinching&&u>d+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(U0)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function Oo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class $e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=b0(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Oo(r,s,e+0.3333333333333333),this.g=Oo(r,s,e),this.b=Oo(r,s,e-0.3333333333333333)}return Ye.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ne("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=pd[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Ne("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ye.workingToColorSpace($t.copy(this),e),Math.round(Ze($t.r*255,0,255))*65536+Math.round(Ze($t.g*255,0,255))*256+Math.round(Ze($t.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace($t.copy(this),t);let{r:n,g:i,b:s}=$t,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e="srgb"){Ye.workingToColorSpace($t.copy(this),e);let{r:t,g:n,b:i}=$t;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Ln),e.getHSL(Oi),Ln.s===0)Ln.h=Oi.h;if(Oi.s===0)Oi.h=Ln.h;let n=Ro(Ln.h,Oi.h,t),i=Ro(Ln.s,Oi.s,t),s=Ro(Ln.l,Oi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var $t=new $e;$e.NAMES=pd;class Ea extends mn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Pn=new z,ei=new z,Bo=new z,ti=new z,gs=new z,_s=new z,jh=new z,zo=new z,ko=new z,Ho=new z,Go=new xt,Vo=new xt,Wo=new xt;class si{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Pn.subVectors(e,t),i.cross(Pn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Pn.subVectors(i,t),ei.subVectors(n,t),Bo.subVectors(e,t);let r=Pn.dot(Pn),a=Pn.dot(ei),o=Pn.dot(Bo),l=ei.dot(ei),c=ei.dot(Bo),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,f=(r*c-a*o)*u;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,ti)===null)return!1;return ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,ti)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,ti.x),o.addScaledVector(r,ti.y),o.addScaledVector(a,ti.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Go.setScalar(0),Vo.setScalar(0),Wo.setScalar(0),Go.fromBufferAttribute(e,t),Vo.fromBufferAttribute(e,n),Wo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Go,s.x),r.addScaledVector(Vo,s.y),r.addScaledVector(Wo,s.z),r}static isFrontFacing(e,t,n,i){return Pn.subVectors(n,t),ei.subVectors(e,t),Pn.cross(ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Pn.cross(ei).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return si.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;gs.subVectors(i,n),_s.subVectors(s,n),zo.subVectors(e,n);let o=gs.dot(zo),l=_s.dot(zo);if(o<=0&&l<=0)return t.copy(n);ko.subVectors(e,i);let c=gs.dot(ko),h=_s.dot(ko);if(c>=0&&h<=c)return t.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(gs,r);Ho.subVectors(e,s);let d=gs.dot(Ho),f=_s.dot(Ho);if(f>=0&&d<=f)return t.copy(s);let _=d*l-o*f;if(_<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(_s,a);let M=c*f-d*h;if(M<=0&&h-c>=0&&d-f>=0)return jh.subVectors(s,i),a=(h-c)/(h-c+(d-f)),t.copy(i).addScaledVector(jh,a);let g=1/(M+_+u);return r=_*g,a=u*g,t.copy(n).addScaledVector(gs,r).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class $i{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Dn);else Dn.fromBufferAttribute(s,r);Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Gr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Gr.copy(n.boundingBox)}Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Ks),Vr.subVectors(this.max,Ks),xs.subVectors(e.a,Ks),vs.subVectors(e.b,Ks),ys.subVectors(e.c,Ks),!Xo(F0,xs,vs,ys,Vr))return!1;_i.subVectors(vs,xs),xi.subVectors(ys,vs),Bi.subVectors(xs,ys);let t=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Bi.z,Bi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Bi.z,0,-Bi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Bi.y,Bi.x,0];if(!Xo(t,xs,vs,ys,Vr))return!1;return Wr.crossVectors(_i,xi),t=[Wr.x,Wr.y,Wr.z],Xo(t,xs,vs,ys,Vr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Dn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ni=[new z,new z,new z,new z,new z,new z,new z,new z],Dn=new z,Gr=new $i,xs=new z,vs=new z,ys=new z,_i=new z,xi=new z,Bi=new z,Ks=new z,Vr=new z,Wr=new z,zi=new z,F0=[1,0,0,0,1,0,0,0,1];function Xo(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){zi.fromArray(e,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=n.dot(zi),h=i.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var It=new z,Xr=new He,O0=0;class bt extends ci{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?rc(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):w0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):E0(e,this.array)}}class Ta extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Aa extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Lt extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var B0=new $i,Qs=new z,Zo=new z;class cr{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else B0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Qs,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(Zo)),this.expandByPoint(Qs.copy(e.center).sub(Zo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var z0=0,yn=new _t,qo=new mn,Ms=new z,pn=new $i,js=new $i,Bn=new z,Zr=new z,qr=new z;class Wt extends ci{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((y0(e))?Aa:Ta)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Oe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return qo.lookAt(e),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new $i;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(pn.setFromBufferAttribute(s),this.morphTargetsRelative)Zr.addVectors(this.boundingBox.min,pn.min),qr.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Zr),this.boundingBox.expandByPoint(qr);else this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new cr;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(js.setFromBufferAttribute(a),this.morphTargetsRelative)Zr.addVectors(pn.min,js.min),qr.addVectors(pn.max,js.max),pn.expandByPoint(Zr),pn.expandByPoint(qr);else pn.expandByPoint(js.min),pn.expandByPoint(js.max)}pn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Bn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Bn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Bn.fromBufferAttribute(a,l),o)Ms.fromBufferAttribute(e,l),Bn.add(Ms);i=Math.max(i,n.distanceToSquared(Bn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)a[y]=new z,o[y]=new z;let c=new z,h=new z,u=new z,d=new He,f=new He,_=new He,M=new z,g=new z;function p(y,R,N){l[y]=l[R]=l[N]=1,c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),d.fromBufferAttribute(s,y),f.fromBufferAttribute(s,R),_.fromBufferAttribute(s,N),h.sub(c),u.sub(c),f.sub(d),_.sub(d);let L=1/(f.x*_.y-_.x*f.y);if(!isFinite(L))return;M.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(L),a[y].add(M),a[R].add(M),a[N].add(M),o[y].add(g),o[R].add(g),o[N].add(g)}let b=this.groups;if(b.length===0)b=[{start:0,count:e.count}];for(let y=0,R=b.length;y<R;++y){let N=b[y],{start:L,count:O}=N;for(let U=L,F=Math.min(e.count,L+O);U<F;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let E=new z,S=new z,T=new z,A=new z;function m(y){T.fromBufferAttribute(i,y),A.copy(T);let R=a[y];if(E.copy(R),E.sub(T.multiplyScalar(T.dot(R))).normalize(),E.lengthSq()===0){if(Math.abs(A.x)<0.9)E.set(1,0,0);else E.set(0,1,0);E.crossVectors(A,E).normalize()}S.crossVectors(A,R);let L=S.dot(o[y])<0?-1:1;r.setXYZW(y,E.x,E.y,E.z,L)}for(let y=0,R=n.count;y<R;++y)if(l[y])m(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new z,s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),_=e.getX(u+1),M=e.getX(u+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),a.add(c),o.add(c),l.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,f=0;for(let _=0,M=o.length;_<M;_++){if(a.isInterleavedBufferAttribute)d=o[_]*a.data.stride+a.offset;else d=o[_]*c;for(let g=0;g<c;g++)u[f++]=l[d++]}return new bt(u,c,h)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Wt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Yo=new z,k0=new z,H0=new Oe;class kn{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Yo.subVectors(n,t).cross(k0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Yo),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||H0.getNormalMatrix(e),i=this.coplanarPoint(Yo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var G0=0;class Ji extends ci{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new $e().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new kn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new He().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var ii=new z,$o=new z,Yr=new z,$r=new z;class cc{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){$o.copy(e).add(t).multiplyScalar(0.5),Yr.copy(t).sub(e).normalize(),$r.copy(this.origin).sub($o);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Yr),a=$r.dot(this.direction),o=-$r.dot(Yr),l=$r.lengthSq(),c=Math.abs(1-r*r),h,u,d,f;if(c>0)if(h=r*o-a,u=r*a-o,f=s*c,h>=0)if(u>=-f)if(u<=f){let _=1/c;h*=_,u*=_,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-f)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=f)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy($o).addScaledVector(Yr,u);return d}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),i=ii.dot(ii)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h;else a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,f=t.x-r.x,_=t.y-r.y,M=t.z-r.z,g=n.x-r.x,p=n.y-r.y,b=n.z-r.z,E=Math.abs(o),S=Math.abs(l),T=Math.abs(c),A,m,y,R,N,L,O,U,F,Z,te,H;if(E>=S&&E>=T)if(y=o,L=h,F=f,H=g,o>=0)A=l,m=c,R=u,N=d,O=_,U=M,Z=p,te=b;else A=c,m=l,R=d,N=u,O=M,U=_,Z=b,te=p;else if(S>=T)if(y=l,L=u,F=_,H=p,l>=0)A=c,m=o,R=d,N=h,O=M,U=f,Z=b,te=g;else A=o,m=c,R=h,N=d,O=f,U=M,Z=g,te=b;else if(y=c,L=d,F=M,H=b,c>=0)A=o,m=l,R=h,N=u,O=f,U=_,Z=g,te=p;else A=l,m=o,R=u,N=h,O=_,U=f,Z=p,te=g;if(y===0)return null;let ie=A/y,q=m/y,ee=1/y,Ee=R-ie*L,ye=N-q*L,Q=O-ie*F,se=U-q*F,be=Z-ie*H,Le=te-q*H,Pe=be*se-Le*Q,we=Ee*Le-ye*be,nt=Q*ye-se*Ee;if(i){if(Pe<0||we<0||nt<0)return null}else if((Pe<0||we<0||nt<0)&&(Pe>0||we>0||nt>0))return null;let We=Pe+we+nt;if(We===0)return null;let ze=ee*(Pe*L+we*F+nt*H);if(We>0?ze<0:ze>0)return null;return this.at(ze/We,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hr extends Ji{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var eu=new _t,ki=new cc,Jr=new cr,tu=new z,Kr=new z,Qr=new z,jr=new z,nu=new z,iu=new z,su=new z,ea=new He,ta=new He,na=new He,Jo=new xt,ia=new xt,ru=new z,sa=new z;class Mt extends mn{constructor(e=new Wt,t=new hr){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ia.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(Jo.fromBufferAttribute(r[l],t),a)ia.addScaledVector(Jo,h);else ia.addScaledVector(Jo.sub(n),h)}n.add(ia)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),ki.copy(e.ray).recast(e.near),Jr.containsPoint(ki.origin)===!1){if(ki.intersectSphere(Jr,tu)===null)return;if(ki.origin.distanceToSquared(tu)>(e.far-e.near)**2)return}if(eu.copy(s).invert(),ki.copy(e.ray).applyMatrix4(eu),n.boundingBox!==null){if(ki.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ki)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let f=0,_=u.length;f<_;f++){let M=u[f],g=r[M.materialIndex],p=Math.max(M.start,d.start),b=Math.min(a.count,Math.min(M.start+M.count,d.start+d.count));for(let E=p,S=b;E<S;E+=3){let T=a.getX(E),A=a.getX(E+1),m=a.getX(E+2);if(i=ra(this,g,e,n,l,c,h,T,A,m),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=M.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let M=f,g=_;M<g;M+=3){let p=a.getX(M),b=a.getX(M+1),E=a.getX(M+2);if(i=ra(this,r,e,n,l,c,h,p,b,E),i)i.faceIndex=Math.floor(M/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,_=u.length;f<_;f++){let M=u[f],g=r[M.materialIndex],p=Math.max(M.start,d.start),b=Math.min(o.count,Math.min(M.start+M.count,d.start+d.count));for(let E=p,S=b;E<S;E+=3){let T=E,A=E+1,m=E+2;if(i=ra(this,g,e,n,l,c,h,T,A,m),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=M.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let M=f,g=_;M<g;M+=3){let p=M,b=M+1,E=M+2;if(i=ra(this,r,e,n,l,c,h,p,b,E),i)i.faceIndex=Math.floor(M/3),t.push(i)}}}}function V0(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;sa.copy(o),sa.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(sa);if(c<n.near||c>n.far)return null;return{distance:c,point:sa.clone(),object:e}}function ra(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Kr),e.getVertexAttribute("position",l,Qr),e.getVertexAttribute("position",c,jr);let h=V0(e,t,n,i,Kr,Qr,jr,ru);if(h){let u=new z;if(si.getBarycoord(ru,Kr,Qr,jr,u),s)e.getVertexAttribute("uv",o,ea),e.getVertexAttribute("uv",l,ta),e.getVertexAttribute("uv",c,na),h.uv=new He().addScaledVector(ea,u.x).addScaledVector(ta,u.y).addScaledVector(na,u.z);if(r)e.getVertexAttribute("uv1",o,ea),e.getVertexAttribute("uv1",l,ta),e.getVertexAttribute("uv1",c,na),h.uv1=new He().addScaledVector(ea,u.x).addScaledVector(ta,u.y).addScaledVector(na,u.z);if(a){if(e.getVertexAttribute("normal",o,nu),e.getVertexAttribute("normal",l,iu),e.getVertexAttribute("normal",c,su),h.normal=new z().addScaledVector(nu,u.x).addScaledVector(iu,u.y).addScaledVector(su,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new z,materialIndex:0};si.getNormal(Kr,Qr,jr,d.normal),h.face=d,h.barycoord=u}return h}class hc extends Vt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Hi=new cr,W0=new He(0.5,0.5),aa=new z;class Gi{constructor(e=new kn,t=new kn,n=new kn,i=new kn,s=new kn,r=new kn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],_=s[9],M=s[10],g=s[11],p=s[12],b=s[13],E=s[14],S=s[15];if(i[0].setComponents(l-r,d-c,g-f,S-p).normalize(),i[1].setComponents(l+r,d+c,g+f,S+p).normalize(),i[2].setComponents(l+a,d+h,g+_,S+b).normalize(),i[3].setComponents(l-a,d-h,g-_,S-b).normalize(),n)i[4].setComponents(o,u,M,E).normalize(),i[5].setComponents(l-o,d-u,g-M,S-E).normalize();else if(i[4].setComponents(l-o,d-u,g-M,S-E).normalize(),t===2000)i[5].setComponents(l+o,d+u,g+M,S+E).normalize();else if(t===2001)i[5].setComponents(o,u,M,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);let t=W0.distanceTo(e.center);return Hi.radius=0.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(aa.x=i.normal.x>0?e.max.x:e.min.x,aa.y=i.normal.y>0?e.max.y:e.min.y,aa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var au=new _t;class Ca{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(au.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Gi;n[i].setFromProjectionMatrix(au,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Gi;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Ca().copy(this)}}class Ra extends Vt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ps extends Vt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Si extends Vt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ia extends Si{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class La extends Vt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bi extends Wt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(h,2));function f(_,M,g,p,b,E,S,T,A,m,y){let R=E/A,N=S/m,L=E/2,O=S/2,U=T/2,F=A+1,Z=m+1,te=0,H=0,ie=new z;for(let q=0;q<Z;q++){let ee=q*N-O;for(let Ee=0;Ee<F;Ee++){let ye=Ee*R-L;ie[_]=ye*p,ie[M]=ee*b,ie[g]=U,l.push(ie.x,ie.y,ie.z),ie[_]=0,ie[M]=0,ie[g]=T>0?1:-1,c.push(ie.x,ie.y,ie.z),h.push(Ee/A),h.push(1-q/m),te+=1}}for(let q=0;q<m;q++)for(let ee=0;ee<A;ee++){let Ee=u+ee+F*q,ye=u+ee+F*(q+1),Q=u+(ee+1)+F*(q+1),se=u+(ee+1)+F*q;o.push(Ee,ye,se),o.push(ye,Q,se),H+=6}a.addGroup(d,H,y),d+=H,u+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ur extends Wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new z,c=new He;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let h=0,u=3;h<=t;h++,u+=3){let d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[u]/e+1)/2,c.y=(r[u+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(a,3)),this.setAttribute("uv",new Lt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ur(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ds extends Wt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],f=0,_=[],M=n/2,g=0;if(p(),r===!1){if(e>0)b(!0);if(t>0)b(!1)}this.setIndex(c),this.setAttribute("position",new Lt(h,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(d,2));function p(){let E=new z,S=new z,T=0,A=(t-e)/n;for(let m=0;m<=s;m++){let y=[],R=m/s,N=R*(t-e)+e;for(let L=0;L<=i;L++){let O=L/i,U=O*o+a,F=Math.sin(U),Z=Math.cos(U);S.x=N*F,S.y=-R*n+M,S.z=N*Z,h.push(S.x,S.y,S.z),E.set(F,A,Z).normalize(),u.push(E.x,E.y,E.z),d.push(O,1-R),y.push(f++)}_.push(y)}for(let m=0;m<i;m++)for(let y=0;y<s;y++){let R=_[y][m],N=_[y+1][m],L=_[y+1][m+1],O=_[y][m+1];if(e>0||y!==0)c.push(R,N,O),T+=3;if(t>0||y!==s-1)c.push(N,L,O),T+=3}l.addGroup(g,T,0),g+=T}function b(E){let S=f,T=new He,A=new z,m=0,y=E===!0?e:t,R=E===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,M*R,0),u.push(0,R,0),d.push(0.5,0.5),f++;let N=f;for(let L=0;L<=i;L++){let U=L/i*o+a,F=Math.cos(U),Z=Math.sin(U);A.x=y*Z,A.y=M*R,A.z=y*F,h.push(A.x,A.y,A.z),u.push(0,R,0),T.x=F*0.5+0.5,T.y=Z*0.5*R+0.5,d.push(T.x,T.y),f++}for(let L=0;L<i;L++){let O=S+L,U=N+L;if(E===!0)c.push(U,U+1,O);else c.push(U+1,U,O);m+=3}l.addGroup(g,m,E===!0?1:2),g+=m}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class dr extends Ds{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new dr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class uc{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new He:new z);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],s=[],r=[],a=new z,o=new _t;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new z)}s[0]=new z,r[0]=new z;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Ze(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,f))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(Ze(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)d=-d;for(let f=1;f<=e;f++)s[f].applyMatrix4(o.makeRotationAxis(i[f],d*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function dc(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var ou=new z,lu=new z,Ko=new dc,Qo=new dc,jo=new dc;class Pa extends uc{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else lu.subVectors(i[0],i[1]).add(i[0]),l=lu;let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else ou.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=ou;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,f=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(c),d);if(_<0.0001)_=1;if(f<0.0001)f=_;if(M<0.0001)M=_;Ko.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,f,_,M),Qo.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,f,_,M),jo.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,f,_,M)}else if(this.curveType==="catmullrom")Ko.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),Qo.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),jo.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(Ko.calc(o),Qo.calc(o),jo.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class wi extends Wt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,u=t/o,d=[],f=[],_=[],M=[];for(let g=0;g<c;g++){let p=g*u-r;for(let b=0;b<l;b++){let E=b*h-s;f.push(E,-p,0),_.push(0,0,1),M.push(b/a),M.push(1-g/o)}}for(let g=0;g<o;g++)for(let p=0;p<a;p++){let b=p+l*g,E=p+l*(g+1),S=p+1+l*(g+1),T=p+1+l*g;d.push(b,E,T),d.push(E,S,T)}this.setIndex(d),this.setAttribute("position",new Lt(f,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.width,e.height,e.widthSegments,e.heightSegments)}}class fr extends Wt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new z,u=new z,d=[],f=[],_=[],M=[];for(let g=0;g<=n;g++){let p=[],b=g/n,E=r+b*a,S=e*Math.cos(E),T=Math.sqrt(e*e-S*S),A=0;if(g===0&&r===0)A=0.5/t;else if(g===n&&o===Math.PI)A=-0.5/t;for(let m=0;m<=t;m++){let y=m/t,R=i+y*s;h.x=-T*Math.cos(R),h.y=S,h.z=T*Math.sin(R),f.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),M.push(y+A,1-b),p.push(l++)}c.push(p)}for(let g=0;g<n;g++)for(let p=0;p<t;p++){let b=c[g][p+1],E=c[g][p],S=c[g+1][p],T=c[g+1][p+1];if(g!==0||r>0)d.push(b,E,T);if(g!==n-1||o<Math.PI)d.push(E,S,T)}this.setIndex(d),this.setAttribute("position",new Lt(f,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ki(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(cu(s))if(s.isRenderTargetTexture)Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(cu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Jt(e){let t={};for(let n=0;n<e.length;n++){let i=Ki(e[n]);for(let s in i)t[s]=i[s]}return t}function cu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function X0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Ye.workingColorSpace}var md={clone:Ki,merge:Jt},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Ji{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=X0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(i.value);break;case"v2":this.uniforms[n].value=new He().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class pc extends ui{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class cn extends Ji{constructor(e){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mc extends Ji{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gc extends Ji{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ss(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function oa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Qi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class _c extends Qi{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),_=f*f,M=_*f,g=-u*M+2*u*_-u*f,p=(1+u)*M+(-1.5-2*u)*_+(-0.5+u)*f+1,b=(-1-d)*M+(1.5+d)*_+0.5*f,E=d*M-d*_;for(let S=0;S!==a;++S)s[S]=g*r[c+S]+p*r[l+S]+b*r[o+S]+E*r[h+S];return s}}class xc extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class vc extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class yc extends Qi{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-t)/(i-t),_=1-f;for(let M=0;M!==a;++M)s[M]=r[l+M]*_+r[o+M]*f;return s}let u=a*2,d=e-1;for(let f=0;f!==a;++f){let _=r[l+f],M=r[o+f],g=d*u+f*2,p=h[g],b=h[g+1],E=e*u+f*2,S=c[E],T=c[E+1],A=$0(n,t,p,S,i);s[f]=gd(A,_,b,T,M)}return s}}function gd(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Y0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function $0(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=gd(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=Y0(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class bn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(oa(e.settings))n.settings={inTangents:Ss(e.settings.inTangents,Array),outTangents:Ss(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yc(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(oa(this.settings))hu(this.settings.inTangents,e),hu(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(oa(this.settings))uu(this.settings.inTangents,e),uu(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)De("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)De("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){De("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){De("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(S0(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){De("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let _=t[h+f];if(_!==t[u+f]||_!==t[d+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,oa(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function hu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function uu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=2301;class ji extends bn{constructor(e,t,n){super(e,t,n)}}ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=2300;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;class Mc extends bn{constructor(e,t,n,i){super(e,t,n,i)}}Mc.prototype.ValueTypeName="color";class Sc extends bn{constructor(e,t,n,i){super(e,t,n,i)}}Sc.prototype.ValueTypeName="number";class bc extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)hi.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Da extends bn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}}Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;class es extends bn{constructor(e,t,n){super(e,t,n)}}es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=2300;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;class wc extends bn{constructor(e,t,n,i){super(e,t,n,i)}}wc.prototype.ValueTypeName="vector";class Ec{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],f=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var _d=new Ec;class Tc{constructor(e){if(this.manager=e!==void 0?e:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Na extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var el=new _t,du=new z,fu=new z;class Ac{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var la=new z,ca=new hi,zn=new z;class Ua extends mn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,zn),zn.x===1&&zn.y===1&&zn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(la,ca,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(la,ca,zn),zn.x===1&&zn.y===1&&zn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(la,ca,zn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var vi=new z,pu=new He,mu=new He;class on extends Ua{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Co*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(Co*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Co*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Fa extends Ua{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class xd extends Ac{constructor(){super(new Fa(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Oa extends Na{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new xd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ba extends Na{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}var bs=-90,ws=1;class pr extends mn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(bs,ws,e,t);i.layers=this.layers,this.add(i);let s=new on(bs,ws,e,t);s.layers=this.layers,this.add(s);let r=new on(bs,ws,e,t);r.layers=this.layers,this.add(r);let a=new on(bs,ws,e,t);a.layers=this.layers,this.add(a);let o=new on(bs,ws,e,t);o.layers=this.layers,this.add(o);let l=new on(bs,ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let M=!1;if(e.isWebGLRenderer===!0)M=e.state.buffers.depth.getReversed();else M=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),M&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),M&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Cc extends on{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Rc="\\[\\]\\.:\\/",J0=new RegExp("["+Rc+"]","g"),Ic="[^"+Rc+"]",K0="[^"+Rc.replace("\\.","")+"]",Q0=/((?:WC+[\/:])*)/.source.replace("WC",Ic),j0=/(WCOD+)?/.source.replace("WCOD",K0),ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),np=new RegExp("^"+Q0+j0+ep+tp+"$"),ip=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"];class vd{constructor(e,t,n){let i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new it(e,t,n);else return new it.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J0,"")}static parseTrackName(e){let t=np.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(ip.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=it.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(t.objectIndex)||ha.includes(i)||ha.includes(s)){De("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;De("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){De("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=vd;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jx=new Float32Array(1);class yd{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Lc(e,t,n,i){let s=sp(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function sp(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Ne("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Gd(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function rp(e){let t=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=e.HALF_FLOAT;else if(h instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=e.SHORT;else if(h instanceof Uint32Array)_=e.UNSIGNED_INT;else if(h instanceof Int32Array)_=e.INT;else if(h instanceof Int8Array)_=e.BYTE;else if(h instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let _=1;_<d.length;_++){let M=d[f],g=d[_];if(g.start<=M.start+M.count+1)M.count=Math.max(M.count,g.start+g.count-M.start);else++f,d[f]=g}d.length=f+1;for(let _=0,M=d.length;_<M;_++){let g=d[_];e.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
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
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dp=`#ifdef USE_AOMAP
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
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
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
#endif`,mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vp=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Ip=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Up="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kp=`#ifdef USE_ANISOTROPY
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`uniform sampler2D dfgLUT;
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mm=`#if defined( USE_POINTS_UV )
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
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vm=`#if defined( USE_MORPHCOLORS )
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
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wm=`float getShadowMask() {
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
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform float backgroundBlurriness;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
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
}`,dg=`#if DEPTH_PACKING == 3200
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
}`,fg=`#define DISTANCE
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
}`,pg=`#define DISTANCE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,yg=`uniform vec3 diffuse;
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
}`,Mg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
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
}`,bg=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Fg=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:ap,alphahash_pars_fragment:op,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:hp,alphatest_pars_fragment:up,aomap_fragment:dp,aomap_pars_fragment:fp,batching_pars_vertex:pp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:_p,bsdfs:xp,iridescence_fragment:vp,bumpmap_pars_fragment:yp,clipping_planes_fragment:Mp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:wp,color_fragment:Ep,color_pars_fragment:Tp,color_pars_vertex:Ap,color_vertex:Cp,common:Rp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Lp,displacementmap_vertex:Pp,emissivemap_fragment:Dp,emissivemap_pars_fragment:Np,colorspace_fragment:Up,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:Bp,envmap_pars_fragment:zp,envmap_pars_vertex:kp,envmap_physical_pars_fragment:Kp,envmap_vertex:Hp,fog_vertex:Gp,fog_pars_vertex:Vp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:Zp,lightmap_pars_fragment:qp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:$p,lights_pars_begin:Jp,lights_toon_fragment:Qp,lights_toon_pars_fragment:jp,lights_phong_fragment:em,lights_phong_pars_fragment:tm,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:am,lightprobes_pars_fragment:om,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:um,map_fragment:dm,map_pars_fragment:fm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:_m,morphinstance_vertex:xm,morphcolor_vertex:vm,morphnormal_vertex:ym,morphtarget_pars_vertex:Mm,morphtarget_vertex:Sm,normal_fragment_begin:bm,normal_fragment_maps:wm,normal_pars_fragment:Em,normal_pars_vertex:Tm,normal_vertex:Am,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Pm,opaque_fragment:Dm,packing:Nm,premultiplied_alpha_fragment:Um,project_vertex:Fm,dithering_fragment:Om,dithering_pars_fragment:Bm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:km,shadowmap_pars_fragment:Hm,shadowmap_pars_vertex:Gm,shadowmap_vertex:Vm,shadowmask_pars_fragment:Wm,skinbase_vertex:Xm,skinning_pars_vertex:Zm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:$m,specularmap_pars_fragment:Jm,tonemapping_fragment:Km,tonemapping_pars_fragment:Qm,transmission_fragment:jm,transmission_pars_fragment:eg,uv_pars_fragment:tg,uv_pars_vertex:ng,uv_vertex:ig,worldpos_vertex:sg,background_vert:rg,background_frag:ag,backgroundCube_vert:og,backgroundCube_frag:lg,cube_vert:cg,cube_frag:hg,depth_vert:ug,depth_frag:dg,distance_vert:fg,distance_frag:pg,equirect_vert:mg,equirect_frag:gg,linedashed_vert:_g,linedashed_frag:xg,meshbasic_vert:vg,meshbasic_frag:yg,meshlambert_vert:Mg,meshlambert_frag:Sg,meshmatcap_vert:bg,meshmatcap_frag:wg,meshnormal_vert:Eg,meshnormal_frag:Tg,meshphong_vert:Ag,meshphong_frag:Cg,meshphysical_vert:Rg,meshphysical_frag:Ig,meshtoon_vert:Lg,meshtoon_frag:Pg,points_vert:Dg,points_frag:Ng,shadow_vert:Ug,shadow_frag:Fg,sprite_vert:Og,sprite_frag:Bg};class Va extends Sn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ra(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bi(5,5,5),s=new ui({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Vi});s.uniforms.tEquirect.value=t;let r=new Mt(i,s),a=t.minFilter;if(t.minFilter===Is)t.minFilter=Mn;return new pr(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Uc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pr(1,10,null),this._boxMesh=new Mt(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Wi||e.mapping===yi){if(this._cubemapMaterial===null)this._cubemapMaterial=Sd(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Md(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Sd(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Md(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ha(e,t,n){return new Va(e,{minFilter:Is,generateMipmaps:t,type:Wn,colorSpace:Kl,depthBuffer:n})}function Ns(e,t,n){return new ui({name:e,uniforms:t,vertexShader:Ge.cube_vert,fragmentShader:n,side:ln,blending:Vi,depthTest:!1,depthWrite:!1})}function Md(e){return Ns(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sd(e){return Ns(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zg=256,bd=256,kg=512;class Vd{constructor(e){this._cubeMapGenerator=new Uc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Sa(6/s),16),zg),a=Math.min(2*r,bd),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ha(r,!1,!1),n.texture.minFilter=Mn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Hg();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-0.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Wi||e.mapping===yi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Sa(i),bd),kg);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ha(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Hg(){return Ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ge={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new He(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Zn={basic:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Jt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Jt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Jt([ge.points,ge.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Jt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Jt([ge.common,ge.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Jt([ge.sprite,ge.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Jt([ge.common,ge.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Jt([ge.lights,ge.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Zn.physical={uniforms:Jt([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var za={r:0,b:0,g:0},Gg=new _t,Wd=new Oe;Wd.set(-1,0,0,0,1,0,0,0,1);function Vg(e,t,n,i,s,r){let a=new $e(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,_=null;function M(T){let A=T.isScene===!0?T.background:null;if(A&&A.isTexture){let m=A.mapping;if((m===Wi||m===yi||m===ir||m===sr)&&T.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=g(T);else A=t.get(A)}return A}function g(T){let A=T.background,m=f.get(T);if(m===void 0)m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(T,m);let y=T.backgroundBlurriness;if(m.texture!==A||m.version!==A.pmremVersion||m.blurriness!==y){let R=A.image;if(!(R&&(A.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(_===null)_=new Vd(e);if(m.renderTarget=_.fromTexture(A,y,m.renderTarget),m.texture!==A){if(m.texture!==null)m.texture.removeEventListener("dispose",m.onTextureDispose);A.addEventListener("dispose",m.onTextureDispose),m.texture=A}m.version=A.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function p(T){let A=!1,m=M(T);if(m===null)E(a,o);else if(m&&m.isColor)E(m,1),A=!0;let y=e.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function b(T,A){let m=M(A);if(m&&m.isCubeTexture){if(c===void 0)c=new Mt(new bi(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Ki(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(A.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Wd);if(c.material.toneMapped=Ye.getTransfer(m.colorSpace)!==ht,h!==m||u!==m.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=m,u=m.version,d=e.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(m&&m.isTexture){if(l===void 0)l=new Mt(new wi(2,2),new ui({name:"BackgroundMaterial",uniforms:Ki(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(m.colorSpace)!==ht,m.matrixAutoUpdate===!0)m.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(m.matrix),h!==m||u!==m.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=m,u=m.version,d=e.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function E(T,A){T.getRGB(za,fc(e)),n.buffers.color.setClear(za.r,za.g,za.b,A,r)}function S(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return a},setClearColor:function(T,A=1){a.set(T),o=A,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:p,addToRenderList:b,dispose:S}}function Wg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(L,O,U,F,Z){let te=!1,H=u(L,F,U,O);if(r!==H)r=H,c(r.object);if(te=f(L,F,U,Z),te)_(L,F,U,Z);if(Z!==null)t.update(Z,e.ELEMENT_ARRAY_BUFFER);if(te||a){if(a=!1,S(L,O,U,F),Z!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer)}}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function h(L){return e.deleteVertexArray(L)}function u(L,O,U,F){let Z=F.wireframe===!0,te=i[O.id];if(te===void 0)te={},i[O.id]=te;let H=L.isInstancedMesh===!0?L.id:0,ie=te[H];if(ie===void 0)ie={},te[H]=ie;let q=ie[U.id];if(q===void 0)q={},ie[U.id]=q;let ee=q[Z];if(ee===void 0)ee=d(l()),q[Z]=ee;return ee}function d(L){let O=[],U=[],F=[];for(let Z=0;Z<n;Z++)O[Z]=0,U[Z]=0,F[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:F,object:L,attributes:{},index:null}}function f(L,O,U,F){let Z=r.attributes,te=O.attributes,H=0,ie=U.getAttributes();for(let q in ie)if(ie[q].location>=0){let Ee=Z[q],ye=te[q];if(ye===void 0){if(q==="instanceMatrix"&&L.instanceMatrix)ye=L.instanceMatrix;if(q==="instanceColor"&&L.instanceColor)ye=L.instanceColor}if(Ee===void 0)return!0;if(Ee.attribute!==ye)return!0;if(ye&&Ee.data!==ye.data)return!0;H++}if(r.attributesNum!==H)return!0;if(r.index!==F)return!0;return!1}function _(L,O,U,F){let Z={},te=O.attributes,H=0,ie=U.getAttributes();for(let q in ie)if(ie[q].location>=0){let Ee=te[q];if(Ee===void 0){if(q==="instanceMatrix"&&L.instanceMatrix)Ee=L.instanceMatrix;if(q==="instanceColor"&&L.instanceColor)Ee=L.instanceColor}let ye={};if(ye.attribute=Ee,Ee&&Ee.data)ye.data=Ee.data;Z[q]=ye,H++}r.attributes=Z,r.attributesNum=H,r.index=F}function M(){let L=r.newAttributes;for(let O=0,U=L.length;O<U;O++)L[O]=0}function g(L){p(L,0)}function p(L,O){let U=r.newAttributes,F=r.enabledAttributes,Z=r.attributeDivisors;if(U[L]=1,F[L]===0)e.enableVertexAttribArray(L),F[L]=1;if(Z[L]!==O)e.vertexAttribDivisor(L,O),Z[L]=O}function b(){let L=r.newAttributes,O=r.enabledAttributes;for(let U=0,F=O.length;U<F;U++)if(O[U]!==L[U])e.disableVertexAttribArray(U),O[U]=0}function E(L,O,U,F,Z,te,H){if(H===!0)e.vertexAttribIPointer(L,O,U,Z,te);else e.vertexAttribPointer(L,O,U,F,Z,te)}function S(L,O,U,F){M();let Z=F.attributes,te=U.getAttributes(),H=O.defaultAttributeValues;for(let ie in te){let q=te[ie];if(q.location>=0){let ee=Z[ie];if(ee===void 0){if(ie==="instanceMatrix"&&L.instanceMatrix)ee=L.instanceMatrix;if(ie==="instanceColor"&&L.instanceColor)ee=L.instanceColor}if(ee!==void 0){let Ee=ee.normalized,ye=ee.itemSize,Q=t.get(ee);if(Q===void 0)continue;let{buffer:se,type:be,bytesPerElement:Le}=Q,Pe=be===e.INT||be===e.UNSIGNED_INT||ee.gpuType===pl;if(ee.isInterleavedBufferAttribute){let we=ee.data,nt=we.isInterleavedBuffer===!0?we.stride:we.itemSize,We=ee.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let ze=0;ze<q.locationSize;ze++)p(q.location+ze,we.meshPerAttribute);if(L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=we.meshPerAttribute*we.count}else for(let ze=0;ze<q.locationSize;ze++)g(q.location+ze);e.bindBuffer(e.ARRAY_BUFFER,se);for(let ze=0;ze<q.locationSize;ze++)E(q.location+ze,ye/q.locationSize,be,Ee,nt*Le,(We+ye/q.locationSize*ze)*Le,Pe)}else{if(ee.isInstancedBufferAttribute){for(let we=0;we<q.locationSize;we++)p(q.location+we,ee.meshPerAttribute);if(L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=ee.meshPerAttribute*ee.count}else for(let we=0;we<q.locationSize;we++)g(q.location+we);e.bindBuffer(e.ARRAY_BUFFER,se);for(let we=0;we<q.locationSize;we++)E(q.location+we,ye/q.locationSize,be,Ee,ye*Le,ye/q.locationSize*we*Le,Pe)}}else if(H!==void 0){let Ee=H[ie];if(Ee!==void 0)switch(Ee.length){case 2:e.vertexAttrib2fv(q.location,Ee);break;case 3:e.vertexAttrib3fv(q.location,Ee);break;case 4:e.vertexAttrib4fv(q.location,Ee);break;default:e.vertexAttrib1fv(q.location,Ee)}}}}b()}function T(){R();for(let L in i){let O=i[L];for(let U in O){let F=O[U];for(let Z in F){let te=F[Z];for(let H in te)h(te[H].object),delete te[H];delete F[Z]}}delete i[L]}}function A(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let U in O){let F=O[U];for(let Z in F){let te=F[Z];for(let H in te)h(te[H].object),delete te[H];delete F[Z]}}delete i[L.id]}function m(L){for(let O in i){let U=i[O];for(let F in U){let Z=U[F];if(Z[L.id]===void 0)continue;let te=Z[L.id];for(let H in te)h(te[H].object),delete te[H];delete Z[L.id]}}}function y(L){for(let O in i){let U=i[O],F=L.isInstancedMesh===!0?L.id:0,Z=U[F];if(Z===void 0)continue;for(let te in Z){let H=Z[te];for(let ie in H)h(H[ie].object),delete H[ie];delete Z[te]}if(delete U[F],Object.keys(U).length===0)delete i[O]}}function R(){if(N(),a=!0,r===s)return;r=s,c(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:N,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:g,disableUnusedAttributes:b}}function Xg(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zg(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){if(m!==oi&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(m){let y=m===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(m!==Nn&&m!==Vn&&!y&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}if(m==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:S,maxSamples:T,samples:A}}function qg(e){let t=this,n=null,i=0,s=!1,r=!1,a=new kn,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let{clippingPlanes:_,clipIntersection:M,clipShadows:g}=u,p=e.get(u);if(!s||_===null||_.length===0||r&&!g)if(r)h(null);else c();else{let b=r?0:i,E=b*4,S=p.clippingState||null;l.value=S,S=h(_,d,E,f);for(let T=0;T!==E;++T)S[T]=n[T];p.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,f,_){let M=u!==null?u.length:0,g=null;if(M!==0){if(g=l.value,_!==!0||g===null){let p=f+M*4,b=d.matrixWorldInverse;if(o.getNormalMatrix(b),g===null||g.length<p)g=new Float32Array(p);for(let E=0,S=f;E!==M;++E,S+=4)a.copy(u[E]).applyMatrix4(b,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var wd=256,Yg=3,$g=20,Xd=256,Zd=16,Jg=3,Kg=new z,Qg=new $e;class Ga{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Kg}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:f}=o,_=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null)e.background=o.getClearColor(Qg);let M=new pr(n,i,c);if(M.position.copy(a),M.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=f,e.background=_,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wd,Sa(e))}_fromTexture(e,t){if(e.mapping===Wi||e.mapping===yi)this._setSize(e.image.length===0?wd:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ha(e,!1,!1),n=Math.log2(e)-Yg;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ha(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=jg(),this._integrationMaterial=e1();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Zd);for(let r=0;r<=n;r++){let a=Ga.lodToRoughness(r,n);if(r>n-Jg)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(Xd*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=t1();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function jg(){return Ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xd}u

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
	`)}function e1(){return Ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zd}},`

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
	`)}function t1(){return Ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$g}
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
	`)}function n1(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){if(d===null||d===void 0)return null;if(f)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ir||f===sr)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let M=new Va(_.height);return M.fromEquirectangularTexture(e,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===ir||f===sr,M=f===Wi||f===yi;if(_||M){let g=n.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p){if(i===null)i=new Ga(e);return g=_?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture}else if(g!==void 0)return g.texture;else{let b=d.image;if(_&&b&&b.height>0||M&&b&&l(b)){if(i===null)i=new Ga(e);return g=_?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",h),g.texture}else return null}}}return d}function o(d,f){if(f===ir)d.mapping=Wi;else if(f===sr)d.mapping=yi;return d}function l(d){let f=0,_=6;for(let M=0;M<_;M++)if(d[M]!==void 0)f++;return f===_}function c(d){let f=d.target;f.removeEventListener("dispose",c);let _=t.get(f);if(_!==void 0)t.delete(f),_.dispose()}function h(d){let f=d.target;f.removeEventListener("dispose",h);let _=n.get(f);if(_!==void 0)n.delete(f),_.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function i1(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Hn("WebGLRenderer: "+i+" extension not supported.");return s}}}function s1(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((_)=>delete s[_]);function o(_){l(_.target)}function l(_){if(_.index!==null)t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);if(M)t.remove(M),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,M){if(s[M.id]!==void 0)return M;return M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),n.memory.geometries++,M}function h(_){let M=_.attributes;for(let g in M)t.update(M[g],e.ARRAY_BUFFER)}function u(_){let M=_.index,g=_.attributes.position,p=0;if(g===void 0)return;let b=M!==null?M.count:g.count-1,S=new(g.count>=65535?Aa:Ta)(Math.ceil(b/3)*6,1),T=S.array;if(M!==null){let m=M.array;p=M.version;for(let y=0,R=0;y<b;y+=3){let N=m[y+0],L=m[y+1],O=m[y+2];T[R++]=N,T[R++]=L,T[R++]=L,T[R++]=O,T[R++]=O,T[R++]=N}}else{p=g.version;for(let m=0,y=0;m<b;m+=3){let R=m+0,N=m+1,L=m+2;T[y++]=R,T[y++]=N,T[y++]=N,T[y++]=L,T[y++]=L,T[y++]=R}}S.version=p;let A=r.get(_);if(A)t.remove(A);r.set(_,S)}function d(_){let M=r.get(_);if(M){let g=_.index;if(g!==null){if(M.version<g.version)u(_)}}else u(_);return r.get(_)}function f(){for(let _ in s){let M=s[_].deref();if(M!==void 0)l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function r1(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,f){if(f===0)return;e.drawElementsInstanced(i,d,r,u*a,f),n.update(d,i,f)}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let M=0;for(let g=0;g<f;g++)M+=d[g];n.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:De("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function o1(e,t,n){let i=new WeakMap,s=new xt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let R=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(d!==void 0)d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;if(f===!0)E=1;if(_===!0)E=2;if(M===!0)E=3;let S=o.attributes.position.count*E,T=1;if(S>t.maxTextureSize)T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize;let A=new Float32Array(S*T*4*u),m=new ba(A,S,T,u);m.type=Vn,m.needsUpdate=!0;let y=E*4;for(let N=0;N<u;N++){let L=g[N],O=p[N],U=b[N],F=S*T*4*N;for(let Z=0;Z<L.count;Z++){let te=Z*y;if(f===!0)s.fromBufferAttribute(L,Z),A[F+te+0]=s.x,A[F+te+1]=s.y,A[F+te+2]=s.z,A[F+te+3]=0;if(_===!0)s.fromBufferAttribute(O,Z),A[F+te+4]=s.x,A[F+te+5]=s.y,A[F+te+6]=s.z,A[F+te+7]=0;if(M===!0)s.fromBufferAttribute(U,Z),A[F+te+8]=s.x,A[F+te+9]=s.y,A[F+te+10]=s.z,A[F+te+11]=U.itemSize===4?s.w:1}}d={count:u,texture:m,size:new He(S,T)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function l1(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var c1={[al]:"LINEAR_TONE_MAPPING",[ol]:"REINHARD_TONE_MAPPING",[ll]:"CINEON_TONE_MAPPING",[cl]:"ACES_FILMIC_TONE_MAPPING",[ul]:"AGX_TONE_MAPPING",[dl]:"NEUTRAL_TONE_MAPPING",[hl]:"CUSTOM_TONE_MAPPING"};function h1(e,t,n,i,s,r){let a=new Sn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Wt;h.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let u=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Mt(h,u),f=new Fa(-1,1,1,-1,0,1),_=null,M=null,g=!1,p,b=null,E=[],S=!1,T=performance.now();this.setSize=function(A,m){if(a.setSize(A,m),o!==null)o.setSize(A,m);if(l!==null)l.setSize(A,m);for(let y=0;y<E.length;y++){let R=E[y];if(R.setSize)R.setSize(A,m)}},this.setEffects=function(A){E=A,S=E.length>0&&E[0].isRenderPass===!0;let{width:m,height:y}=a;if(E.length>0&&o===null)o=new Sn(m,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(m,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&E.some((N)=>N.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&c===null){if(c=new Si(m,y),r===!0)c.format=li,c.type=Xi}a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let N=0;N<E.length;N++){let L=E[N];if(L.setSize)L.setSize(m,y);if(R&&L.needsDepthTexture===!0&&L.setDepthTexture)L.setDepthTexture(c)}},this.begin=function(A,m){if(g)return!1;if(A.toneMapping===Gn&&E.length===0)return!1;if(b=m,m!==null){let{width:y,height:R}=m;if(a.width!==y||a.height!==R)this.setSize(y,R)}if(S===!1)A.setRenderTarget(a);return p=A.toneMapping,A.toneMapping=Gn,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=p,g=!0;let m=performance.now(),y=(m-T)/1000;T=m;let R=a,N=o;for(let L=0;L<E.length;L++){let O=E[L];if(O.enabled===!1)continue;if(O.render(A,N,R,y),O.needsSwap!==!1)R=N,N=N===o?l:o}if(_!==A.outputColorSpace||M!==A.toneMapping){if(_=A.outputColorSpace,M=A.toneMapping,u.defines={},Ye.getTransfer(_)===ht)u.defines.SRGB_TRANSFER="";let L=c1[M];if(L)u.defines[L]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,A.setRenderTarget(b),A.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var qd=new Vt,Yd=new Si(1,1),$d=new Ia(1),Jd=new ba,Kd=new lc,Qd=new Ra,Ed=[],Td=[],Ad=new Float32Array(16),Cd=new Float32Array(9),Rd=new Float32Array(4);function Us(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Ed[s];if(r===void 0)r=new Float32Array(s),Ed[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Dt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Nt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Wa(e,t){let n=Td[t];if(n===void 0)n=new Int32Array(t),Td[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function u1(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function d1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Dt(n,t))return;e.uniform2fv(this.addr,t),Nt(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Dt(n,t))return;e.uniform3fv(this.addr,t),Nt(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Dt(n,t))return;e.uniform4fv(this.addr,t),Nt(n,t)}}function m1(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Dt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Nt(n,t)}else{if(Dt(n,i))return;Rd.set(i),e.uniformMatrix2fv(this.addr,!1,Rd),Nt(n,i)}}function g1(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Dt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Nt(n,t)}else{if(Dt(n,i))return;Cd.set(i),e.uniformMatrix3fv(this.addr,!1,Cd),Nt(n,i)}}function _1(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Dt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Nt(n,t)}else{if(Dt(n,i))return;Ad.set(i),e.uniformMatrix4fv(this.addr,!1,Ad),Nt(n,i)}}function x1(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function v1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Dt(n,t))return;e.uniform2iv(this.addr,t),Nt(n,t)}}function y1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Dt(n,t))return;e.uniform3iv(this.addr,t),Nt(n,t)}}function M1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Dt(n,t))return;e.uniform4iv(this.addr,t),Nt(n,t)}}function S1(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function b1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Dt(n,t))return;e.uniform2uiv(this.addr,t),Nt(n,t)}}function w1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Dt(n,t))return;e.uniform3uiv(this.addr,t),Nt(n,t)}}function E1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Dt(n,t))return;e.uniform4uiv(this.addr,t),Nt(n,t)}}function Xa(e){if(e.version===0)e.compareFunction=tc,e.needsUpdate=!0;return e}function T1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Xa(Yd);else r=qd;n.setTexture2D(t||r,s)}function A1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Kd,s)}function C1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Xa($d);else r=Qd;n.setTextureCube(t||r,s)}function R1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Jd,s)}function I1(e){switch(e){case 5126:return u1;case 35664:return d1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return _1;case 5124:case 35670:return x1;case 35667:case 35671:return v1;case 35668:case 35672:return y1;case 35669:case 35673:return M1;case 5125:return S1;case 36294:return b1;case 36295:return w1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return R1}}function L1(e,t){e.uniform1fv(this.addr,t)}function P1(e,t){let n=Us(t,this.size,2);e.uniform2fv(this.addr,n)}function D1(e,t){let n=Us(t,this.size,3);e.uniform3fv(this.addr,n)}function N1(e,t){let n=Us(t,this.size,4);e.uniform4fv(this.addr,n)}function U1(e,t){let n=Us(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function F1(e,t){let n=Us(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function O1(e,t){let n=Us(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function B1(e,t){e.uniform1iv(this.addr,t)}function z1(e,t){e.uniform2iv(this.addr,t)}function k1(e,t){e.uniform3iv(this.addr,t)}function H1(e,t){e.uniform4iv(this.addr,t)}function G1(e,t){e.uniform1uiv(this.addr,t)}function V1(e,t){e.uniform2uiv(this.addr,t)}function W1(e,t){e.uniform3uiv(this.addr,t)}function X1(e,t){e.uniform4uiv(this.addr,t)}function Z1(e,t,n){let i=this.cache,s=t.length,r=Wa(n,s);if(!Dt(i,r))e.uniform1iv(this.addr,r),Nt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Xa(Yd);else a=qd;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function q1(e,t,n){let i=this.cache,s=t.length,r=Wa(n,s);if(!Dt(i,r))e.uniform1iv(this.addr,r),Nt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Kd,r[a])}function Y1(e,t,n){let i=this.cache,s=t.length,r=Wa(n,s);if(!Dt(i,r))e.uniform1iv(this.addr,r),Nt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Xa($d);else a=Qd;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function $1(e,t,n){let i=this.cache,s=t.length,r=Wa(n,s);if(!Dt(i,r))e.uniform1iv(this.addr,r),Nt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Jd,r[a])}function J1(e){switch(e){case 5126:return L1;case 35664:return P1;case 35665:return D1;case 35666:return N1;case 35674:return U1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return z1;case 35668:case 35672:return k1;case 35669:case 35673:return H1;case 5125:return G1;case 36294:return V1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return $1}}class jd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I1(t.type)}}class ef{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J1(t.type)}}class tf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Pc=/(\w+)(\])?(\[|\.)?/g;function Id(e,t){e.seq.push(t),e.map[t.id]=t}function K1(e,t,n){let i=e.name,s=i.length;Pc.lastIndex=0;while(!0){let r=Pc.exec(i),a=Pc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Id(n,c===void 0?new jd(o,e,t):new ef(o,e,t));break}else{let u=n.map[o];if(u===void 0)u=new tf(o),Id(n,u);n=u}}}class _r{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);K1(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Ld(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Q1=37297,j1=0;function e_(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Pd=new Oe;function t_(e){Ye._getMatrix(Pd,Ye.workingColorSpace,e);let t=`mat3( ${Pd.elements.map((n)=>n.toFixed(4))} )`;switch(Ye.getTransfer(e)){case Ql:return[t,"LinearTransferOETF"];case ht:return[t,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Dd(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+e_(e.getShaderSource(t),o)}else return r}function n_(e,t){let n=t_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i_={[al]:"Linear",[ol]:"Reinhard",[ll]:"Cineon",[cl]:"ACESFilmic",[ul]:"AgX",[dl]:"Neutral",[hl]:"Custom"};function s_(e,t){let n=i_[t];if(n===void 0)return Ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ka=new z;function r_(){Ye.getLuminanceCoefficients(ka);let e=ka.x.toFixed(4),t=ka.y.toFixed(4),n=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function a_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function o_(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function l_(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gr(e){return e!==""}function Nd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ud(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(e){return e.replace(c_,h_)}function h_(e,t){let n=Ge[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nc(n)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(e){return e.replace(u_,d_)}function d_(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var f_={[tr]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function p_(e){return f_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m_={[yi]:"ENVMAP_MODE_REFRACTION"};function g_(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return m_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var __={[qu]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[$u]:"ENVMAP_BLENDING_ADD"};function x_(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return __[e.combine]||"ENVMAP_BLENDING_NONE"}function v_(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=p_(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g_(n),u=x_(n),d=a_(n),f=o_(r),_=s.createProgram(),M,g,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(gr).join(`
`),M.length>0)M+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(gr).join(`
`),g.length>0)g+=`
`}else M=[Od(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),g=[Od(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Gn?"#define TONE_MAPPING":"",n.toneMapping!==Gn?Ge.tonemapping_pars_fragment:"",n.toneMapping!==Gn?s_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,n_("linearToOutputTexel",n.outputColorSpace),r_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(gr).join(`
`);if(a=Nc(a),a=Nd(a,n),a=Ud(a,n),o=Nc(o),o=Nd(o,n),o=Ud(o,n),a=Fd(a),o=Fd(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",n.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let b=p+M+a,E=p+g+o,S=Ld(s,s.VERTEX_SHADER,b),T=Ld(s,s.FRAGMENT_SHADER,E);if(s.attachShader(_,S),s.attachShader(_,T),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function A(N){if(e.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(T)||"",F=L.trim(),Z=O.trim(),te=U.trim(),H=!0,ie=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,S,T);else{let q=Dd(s,S,"vertex"),ee=Dd(s,T,"fragment");De("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+F+`
`+q+`
`+ee)}else if(F!=="")Ne("WebGLProgram: Program Info Log:",F);else if(Z===""||te==="")ie=!1;if(ie)N.diagnostics={runnable:H,programLog:F,vertexShader:{log:Z,prefix:M},fragmentShader:{log:te,prefix:g}}}s.deleteShader(S),s.deleteShader(T),m=new _r(s,_),y=l_(s,_)}let m;this.getUniforms=function(){if(m===void 0)A(this);return m};let y;this.getAttributes=function(){if(y===void 0)A(this);return y};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(_,Q1);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=j1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=T,this}var y_=0;class nf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new sf(e),t.set(e,n);return n}}class sf{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}}function M_(e){return e===qi||e===ya||e===Ma}function S_(e,t,n,i,s,r){let a=new wa,o=new nf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){if(l.add(m),m===0)return"uv";return`uv${m}`}function _(m,y,R,N,L,O){let U=N.fog,F=L.geometry,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?N.environment:null,te=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=t.get(m.envMap||Z,te),ie=d[m.type],q=i.precision;if(m.precision!==null){if(q=i.getMaxPrecision(m.precision),q!==m.precision)Ne("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead.")}let ee=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ee=ee!==void 0?ee.length:0,ye=0;if(F.morphAttributes.position!==void 0)ye=1;if(F.morphAttributes.normal!==void 0)ye=2;if(F.morphAttributes.color!==void 0)ye=3;let Q,se,be,Le;if(ie){let me=Zn[ie];Q=me.vertexShader,se=me.fragmentShader}else{Q=m.vertexShader,se=m.fragmentShader;let me=o.getVertexShaderStage(m),Ve=o.getFragmentShaderStage(m);o.update(m,me,Ve),be=me.id,Le=Ve.id}let Pe=e.getRenderTarget(),we=e.state.buffers.depth.getReversed(),nt=L.isInstancedMesh===!0,We=L.isBatchedMesh===!0,ze=!!m.map,mt=!!m.matcap,et=!!H,Tt=et&&H.isPMREMTexture===!0,Ct=!!m.aoMap,Ht=!!m.lightMap,En=!!m.bumpMap&&m.wireframe===!1,At=!!m.normalMap,Gt=!!m.displacementMap,un=!!m.emissiveMap,en=!!m.metalnessMap,Tn=!!m.roughnessMap,D=m.anisotropy>0,An=m.clearcoat>0,ot=m.diffuseRoughness>0,Ot=m.dispersion>0,fe=m.retroreflectivity>0,ft=m.iridescence>0,Ue=m.sheen>0,Be=m.transmission>0,Xt=D&&!!m.anisotropyMap,w=An&&!!m.clearcoatMap,x=An&&!!m.clearcoatNormalMap,B=An&&!!m.clearcoatRoughnessMap,ne=ot&&!!m.diffuseRoughnessMap,J=ft&&!!m.iridescenceMap,ae=ft&&!!m.iridescenceThicknessMap,he=Ue&&!!m.sheenColorMap,W=Ue&&!!m.sheenRoughnessMap,Y=!!m.specularMap,ce=!!m.specularColorMap,Re=!!m.specularIntensityMap,C=Be&&!!m.transmissionMap,X=Be&&!!m.thicknessMap,j=!!m.gradientMap,re=!!m.alphaMap,pe=m.alphaTest>0,_e=!!m.alphaHash,ve=!!m.extensions,le=Gn;if(m.toneMapped){if(Pe===null||Pe.isXRRenderTarget===!0)le=e.toneMapping}let ke=Tt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ae={shaderID:ie,shaderType:m.type,shaderName:m.name,vertexShader:Q,fragmentShader:se,defines:m.defines,customVertexShaderID:be,customFragmentShaderID:Le,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:We,batchingColor:We&&L._colorsTexture!==null,instancing:nt,instancingColor:nt&&L.instanceColor!==null,instancingMorph:nt&&L.morphTexture!==null,outputColorSpace:Pe===null?e.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ze,matcap:mt,envMap:et,envMapMode:et&&H.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?ke.length-1:null,envMapSize:Tt?ke[0].width:null,aoMap:Ct,lightMap:Ht,bumpMap:En,normalMap:At,displacementMap:Gt,emissiveMap:un,normalMapObjectSpace:At&&m.normalMapType===sd,normalMapTangentSpace:At&&m.normalMapType===Jl,packedNormalMap:At&&m.normalMapType===Jl&&M_(m.normalMap.format),metalnessMap:en,roughnessMap:Tn,anisotropy:D,anisotropyMap:Xt,clearcoat:An,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:ot,diffuseRoughnessMap:ne,dispersion:Ot,retroreflection:fe,iridescence:ft,iridescenceMap:J,iridescenceThicknessMap:ae,sheen:Ue,sheenColorMap:he,sheenRoughnessMap:W,specularMap:Y,specularColorMap:ce,specularIntensityMap:Re,transmission:Be,transmissionMap:C,thicknessMap:X,gradientMap:j,opaque:m.transparent===!1&&m.blending===nr&&m.alphaToCoverage===!1,alphaMap:re,alphaTest:pe,alphaHash:_e,combine:m.combine,mapUv:ze&&f(m.map.channel),aoMapUv:Ct&&f(m.aoMap.channel),lightMapUv:Ht&&f(m.lightMap.channel),bumpMapUv:En&&f(m.bumpMap.channel),normalMapUv:At&&f(m.normalMap.channel),displacementMapUv:Gt&&f(m.displacementMap.channel),emissiveMapUv:un&&f(m.emissiveMap.channel),metalnessMapUv:en&&f(m.metalnessMap.channel),roughnessMapUv:Tn&&f(m.roughnessMap.channel),anisotropyMapUv:Xt&&f(m.anisotropyMap.channel),clearcoatMapUv:w&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:W&&f(m.sheenRoughnessMap.channel),specularMapUv:Y&&f(m.specularMap.channel),specularColorMapUv:ce&&f(m.specularColorMap.channel),specularIntensityMapUv:Re&&f(m.specularIntensityMap.channel),transmissionMapUv:C&&f(m.transmissionMap.channel),thicknessMapUv:X&&f(m.thicknessMap.channel),alphaMapUv:re&&f(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(At||D),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(ze||re),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&At===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:ye,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter((me)=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:le,decodeVideoTexture:ze&&m.map.isVideoTexture===!0&&Ye.getTransfer(m.map.colorSpace)===ht,decodeVideoTextureEmissive:un&&m.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(m.emissiveMap.colorSpace)===ht,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===sn,flipSided:m.side===ln,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ve&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&m.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function M(m){let y=[];if(m.shaderID)y.push(m.shaderID);else y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID);if(m.defines!==void 0)for(let R in m.defines)y.push(R),y.push(m.defines[R]);if(m.isRawShaderMaterial===!1)g(y,m),p(y,m);return y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function p(m,y){if(a.disableAll(),y.instancing)a.enable(0);if(y.instancingColor)a.enable(1);if(y.instancingMorph)a.enable(2);if(y.matcap)a.enable(3);if(y.envMap)a.enable(4);if(y.normalMapObjectSpace)a.enable(5);if(y.normalMapTangentSpace)a.enable(6);if(y.clearcoat)a.enable(7);if(y.iridescence)a.enable(8);if(y.alphaTest)a.enable(9);if(y.vertexColors)a.enable(10);if(y.vertexAlphas)a.enable(11);if(y.vertexUv1s)a.enable(12);if(y.vertexUv2s)a.enable(13);if(y.vertexUv3s)a.enable(14);if(y.vertexTangents)a.enable(15);if(y.anisotropy)a.enable(16);if(y.alphaHash)a.enable(17);if(y.batching)a.enable(18);if(y.dispersion)a.enable(19);if(y.retroreflection)a.enable(24);if(y.diffuseRoughness)a.enable(25);if(y.batchingColor)a.enable(20);if(y.gradientMap)a.enable(21);if(y.packedNormalMap)a.enable(22);if(y.vertexNormals)a.enable(23);if(m.push(a.mask),a.disableAll(),y.fog)a.enable(0);if(y.useFog)a.enable(1);if(y.flatShading)a.enable(2);if(y.logarithmicDepthBuffer)a.enable(3);if(y.reversedDepthBuffer)a.enable(4);if(y.skinning)a.enable(5);if(y.morphTargets)a.enable(6);if(y.morphNormals)a.enable(7);if(y.morphColors)a.enable(8);if(y.premultipliedAlpha)a.enable(9);if(y.shadowMapEnabled)a.enable(10);if(y.doubleSided)a.enable(11);if(y.flipSided)a.enable(12);if(y.useDepthPacking)a.enable(13);if(y.dithering)a.enable(14);if(y.transmission)a.enable(15);if(y.sheen)a.enable(16);if(y.opaque)a.enable(17);if(y.pointsUvs)a.enable(18);if(y.decodeVideoTexture)a.enable(19);if(y.decodeVideoTextureEmissive)a.enable(20);if(y.alphaToCoverage)a.enable(21);if(y.numLightProbeGrids>0)a.enable(22);if(y.hasPositionAttribute)a.enable(23);m.push(a.mask)}function b(m){let y=d[m.type],R;if(y){let N=Zn[y];R=md.clone(N.uniforms)}else R=m.uniforms;return R}function E(m,y){let R=h.get(y);if(R!==void 0)++R.usedTimes;else R=new v_(e,y,m,s),c.push(R),h.set(y,R);return R}function S(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:b,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:A}}function b_(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function w_(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Bd(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function zd(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let f=0;if(d.isInstancedMesh)f+=2;if(d.isSkinnedMesh)f+=1;return f}function o(d,f,_,M,g,p){let b=e[t];if(b===void 0)b={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:g,group:p},e[t]=b;else b.id=d.id,b.object=d,b.geometry=f,b.material=_,b.materialVariant=a(d),b.groupOrder=M,b.renderOrder=d.renderOrder,b.z=g,b.group=p;return t++,b}function l(d,f,_,M,g,p,b){if(b.reversedDepth===!0)g=-g;let E=o(d,f,_,M,g,p);if(_.transmission>0)i.push(E);else if(_.transparent===!0)s.push(E);else n.push(E)}function c(d,f,_,M,g,p){let b=o(d,f,_,M,g,p);if(_.transmission>0)i.unshift(b);else if(_.transparent===!0)s.unshift(b);else n.unshift(b)}function h(d,f){if(n.length>1)n.sort(d||w_);if(i.length>1)i.sort(f||Bd);if(s.length>1)s.sort(f||Bd)}function u(){for(let d=t,f=e.length;d<f;d++){let _=e[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function E_(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new zd,e.set(i,[a]);else if(s>=r.length)a=new zd,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function T_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new $e};break;case"SpotLight":n={position:new z,direction:new z,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new $e,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":n={color:new $e,position:new z,halfWidth:new z,halfHeight:new z};break}return e[t.id]=n,n}}}function A_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var C_=0;function R_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function I_(e){let t=new T_,n=A_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new _t,a=new _t;function o(c){let h=0,u=0,d=0,f=0,_=0,M=0,g=0,p=0,b=0,E=0,S=0,T=0,A=0,m=0,y=0,R=0;c.sort(R_);for(let L=0,O=c.length;L<O;L++){let U=c[L],{color:F,intensity:Z,distance:te}=U,H=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===qi)H=U.shadow.map.texture;else H=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)h+=F.r*Z,u+=F.g*Z,d+=F.b*Z;else if(U.isSunLight){let ie=t.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,ee=n.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[_]=ee,i.sunShadowMap[_]=H;let Ee=q.getViewportCount();for(let ye=0;ye<Ee;ye++)i.sunShadowMatrix[M+ye]=q.getMatrix(ye),i.sunShadowCascade[M+ye]=q._cascadeData[ye];M+=Ee,_++}i.sun[f]=ie,f++}else if(U.isDirectionalLight){let ie=t.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,ee=n.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,i.directionalShadow[g]=ee,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=U.shadow.matrix,T++}i.directional[g]=ie,g++}else if(U.isSpotLight){let ie=t.get(U);ie.position.setFromMatrixPosition(U.matrixWorld),ie.color.copy(F).multiplyScalar(Z),ie.distance=te,ie.coneCos=Math.cos(U.angle),ie.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ie.decay=U.decay,i.spot[b]=ie;let q=U.shadow;if(U.map){if(i.spotLightMap[y]=U.map,y++,q.updateMatrices(U),U.castShadow)R++}if(i.spotLightMatrix[b]=q.matrix,U.castShadow){let ee=n.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,i.spotShadow[b]=ee,i.spotShadowMap[b]=H,m++}b++}else if(U.isRectAreaLight){let ie=t.get(U);ie.color.copy(F).multiplyScalar(Z),ie.halfWidth.set(U.width*0.5,0,0),ie.halfHeight.set(0,U.height*0.5,0),i.rectArea[E]=ie,E++}else if(U.isPointLight){let ie=t.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity),ie.distance=U.distance,ie.decay=U.decay,U.castShadow){let q=U.shadow,ee=n.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,i.pointShadow[p]=ee,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=U.shadow.matrix,A++}i.point[p]=ie,p++}else if(U.isHemisphereLight){let ie=t.get(U);ie.skyColor.copy(U.color).multiplyScalar(Z),ie.groundColor.copy(U.groundColor).multiplyScalar(Z),i.hemi[S]=ie,S++}}if(E>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2;else i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;if(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==p||N.spotLength!==b||N.rectAreaLength!==E||N.hemiLength!==S||N.numSunShadows!==_||N.numDirectionalShadows!==T||N.numPointShadows!==A||N.numSpotShadows!==m||N.numSpotMaps!==y)i.sun.length=f,i.directional.length=g,i.spot.length=b,i.rectArea.length=E,i.point.length=p,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,N.sunLength=f,N.directionalLength=g,N.pointLength=p,N.spotLength=b,N.rectAreaLength=E,N.hemiLength=S,N.numSunShadows=_,N.numDirectionalShadows=T,N.numPointShadows=A,N.numSpotShadows=m,N.numSpotMaps=y,i.version=C_++}function l(c,h){let u=0,d=0,f=0,_=0,M=0,g=0,p=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let S=c[b];if(S.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),u++}else if(S.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(S.isSpotLight){let T=i.spot[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),_++}else if(S.isRectAreaLight){let T=i.rectArea[M];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(S.width*0.5,0,0),T.halfHeight.set(0,S.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function kd(e){let t=new I_(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function L_(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new kd(e),t.set(s,[o]);else if(r>=a.length)o=new kd(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`,N_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],U_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Hd=new _t,mr=new z,Dc=new z;function F_(e,t,n){let i=new Gi,s=new He,r=new He,a=new xt,o=new mc,l=new gc,c={},h=n.maxTextureSize,u={[Cs]:ln,[ln]:Cs,[sn]:sn},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:P_,fragmentShader:D_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Wt;_.setAttribute("position",new bt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new Mt(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let p=this.type;this.render=function(A,m,y){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(A.length===0)return;if(this.type===vu)Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr;let R=e.getRenderTarget(),N=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;if(O.setBlending(Vi),O.buffers.depth.getReversed()===!0)O.buffers.color.setClear(0,0,0,0);else O.buffers.color.setClear(1,1,1,1);O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=p!==this.type;if(U)m.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((Z)=>Z.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,Z=A.length;F<Z;F++){let te=A[F],H=te.shadow;if(H===void 0){Ne("WebGLShadowMap:",te,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ie=H.getFrameExtents();if(s.multiply(ie),r.copy(H.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,H.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,H.mapSize.y=r.y}let q=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||U===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===As){if(te.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Sn(s.x,s.y,{format:qi,type:Wn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),H.map.texture.name=te.name+".shadowMap",H.map.depthTexture=new Si(s.x,s.y,Vn),H.map.depthTexture.name=te.name+".shadowMapDepth",H.map.depthTexture.format=Zi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=gn,H.map.depthTexture.magFilter=gn}else{if(te.isPointLight)H.map=new Va(s.x),H.map.depthTexture=new Ia(s.x,Mi);else H.map=new Sn(s.x,s.y),H.map.depthTexture=new Si(s.x,s.y,Mi);if(H.map.depthTexture.name=te.name+".shadowMap",H.map.depthTexture.format=Zi,this.type===tr)H.map.depthTexture.compareFunction=q?ec:jl,H.map.depthTexture.minFilter=Mn,H.map.depthTexture.magFilter=Mn;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=gn,H.map.depthTexture.magFilter=gn}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y))H.map.setSize(s.x,s.y);let ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(te.isPointLight!==!0)H.updateMatrices(te,y);let Ee=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let ye=0;ye<ee;ye++){let Q=H.getCamera(ye);if(te.isPointLight){let{camera:se,matrix:be}=H,Le=te.distance||se.far;if(Le!==se.far)se.far=Le,se.updateProjectionMatrix();mr.setFromMatrixPosition(te.matrixWorld),se.position.copy(mr),Dc.copy(se.position),Dc.add(N_[ye]),se.up.copy(U_[ye]),se.lookAt(Dc),se.updateMatrixWorld(),be.makeTranslation(-mr.x,-mr.y,-mr.z),Hd.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Hd,se.coordinateSystem,se.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,ye),e.clear();else{if(ye===0)e.setRenderTarget(H.map),e.clear();let se=H.getViewport(ye);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),O.viewport(a)}i=H.getFrustum(ye),S(m,y,Q,te,Ee,this.type)}if(H.isPointLightShadow!==!0&&this.type===As)b(H,y);H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,e.setRenderTarget(R,N,L)};function b(A,m){let y=t.update(M);if(d.defines.VSM_SAMPLES!==A.blurSamples)d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Sn(s.x,s.y,{format:qi,type:Wn});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(m,null,y,d,M,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(m,null,y,f,M,null)}function E(A,m,y,R){let N=null,L=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)N=L;else if(N=y.isPointLight===!0?l:o,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let O=N.uuid,U=m.uuid,F=c[O];if(F===void 0)F={},c[O]=F;let Z=F[U];if(Z===void 0)Z=N.clone(),F[U]=Z,m.addEventListener("dispose",T);N=Z}if(N.visible=m.visible,N.wireframe=m.wireframe,R===As)N.side=m.shadowSide!==null?m.shadowSide:m.side;else N.side=m.shadowSide!==null?m.shadowSide:u[m.side];if(N.alphaMap=m.alphaMap,N.alphaTest=m.alphaToCoverage===!0?0.5:m.alphaTest,N.map=m.map,N.clipShadows=m.clipShadows,N.clippingPlanes=m.clippingPlanes,N.clipIntersection=m.clipIntersection,N.displacementMap=m.displacementMap,N.displacementScale=m.displacementScale,N.displacementBias=m.displacementBias,N.wireframeLinewidth=m.wireframeLinewidth,N.linewidth=m.linewidth,y.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let O=e.properties.get(N);O.light=y}return N}function S(A,m,y,R,N,L){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&L===As)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let F=t.update(A),Z=A.material;if(Array.isArray(Z)){let te=F.groups;for(let H=0,ie=te.length;H<ie;H++){let q=te[H],ee=Z[q.materialIndex];if(ee&&ee.visible){let Ee=E(A,ee,R,L);A.onBeforeShadow(e,A,m,y,F,Ee,q),e.renderBufferDirect(y,null,F,Ee,A,q),A.onAfterShadow(e,A,m,y,F,Ee,q)}}}else if(Z.visible){let te=E(A,Z,R,L);A.onBeforeShadow(e,A,m,y,F,te,null),e.renderBufferDirect(y,null,F,te,A,null),A.onAfterShadow(e,A,m,y,F,te,null)}}}let U=A.children;for(let F=0,Z=U.length;F<Z;F++)S(U[F],m,y,R,N,L)}function T(A){A.target.removeEventListener("dispose",T);for(let y in c){let R=c[y],N=A.target.uuid;if(N in R)R[N].dispose(),delete R[N]}}}function O_(e,t){function n(){let C=!1,X=new xt,j=null,re=new xt(0,0,0,0);return{setMask:function(pe){if(j!==pe&&!C)e.colorMask(pe,pe,pe,pe),j=pe},setLocked:function(pe){C=pe},setClear:function(pe,_e,ve,le,ke){if(ke===!0)pe*=le,_e*=le,ve*=le;if(X.set(pe,_e,ve,le),re.equals(X)===!1)e.clearColor(pe,_e,ve,le),re.copy(X)},reset:function(){C=!1,j=null,re.set(-1,0,0,0)}}}function i(){let C=!1,X=!1,j=null,re=null,pe=null;return{setReversed:function(_e){if(X!==_e){let ve=t.get("EXT_clip_control");if(_e)ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT);else ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT);X=_e;let le=pe;pe=null,this.setClear(le)}},getReversed:function(){return X},setTest:function(_e){if(_e)we(e.DEPTH_TEST);else nt(e.DEPTH_TEST)},setMask:function(_e){if(j!==_e&&!C)e.depthMask(_e),j=_e},setFunc:function(_e){if(X)_e=fd[_e];if(re!==_e){switch(_e){case ku:e.depthFunc(e.NEVER);break;case Hu:e.depthFunc(e.ALWAYS);break;case Gu:e.depthFunc(e.LESS);break;case rl:e.depthFunc(e.LEQUAL);break;case Vu:e.depthFunc(e.EQUAL);break;case Wu:e.depthFunc(e.GEQUAL);break;case Xu:e.depthFunc(e.GREATER);break;case Zu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}re=_e}},setLocked:function(_e){C=_e},setClear:function(_e){if(pe!==_e){if(pe=_e,X)_e=1-_e;e.clearDepth(_e)}},reset:function(){C=!1,j=null,re=null,pe=null,X=!1}}}function s(){let C=!1,X=null,j=null,re=null,pe=null,_e=null,ve=null,le=null,ke=null;return{setTest:function(Ae){if(!C)if(Ae)we(e.STENCIL_TEST);else nt(e.STENCIL_TEST)},setMask:function(Ae){if(X!==Ae&&!C)e.stencilMask(Ae),X=Ae},setFunc:function(Ae,me,Ve){if(j!==Ae||re!==me||pe!==Ve)e.stencilFunc(Ae,me,Ve),j=Ae,re=me,pe=Ve},setOp:function(Ae,me,Ve){if(_e!==Ae||ve!==me||le!==Ve)e.stencilOp(Ae,me,Ve),_e=Ae,ve=me,le=Ve},setLocked:function(Ae){C=Ae},setClear:function(Ae){if(ke!==Ae)e.clearStencil(Ae),ke=Ae},reset:function(){C=!1,X=null,j=null,re=null,pe=null,_e=null,ve=null,le=null,ke=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,_=[],M=null,g=!1,p=null,b=null,E=null,S=null,T=null,A=null,m=null,y=new $e(0,0,0),R=0,N=!1,L=null,O=null,U=null,F=null,Z=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ie=0,q=e.getParameter(e.VERSION);if(q.indexOf("WebGL")!==-1)ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=ie>=1;else if(q.indexOf("OpenGL ES")!==-1)ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=ie>=2;let ee=null,Ee={},ye=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),se=new xt().fromArray(ye),be=new xt().fromArray(Q);function Le(C,X,j,re){let pe=new Uint8Array(4),_e=e.createTexture();e.bindTexture(C,_e),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ve=0;ve<j;ve++)if(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texImage3D(X,0,e.RGBA,1,1,re,0,e.RGBA,e.UNSIGNED_BYTE,pe);else e.texImage2D(X+ve,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,pe);return _e}let Pe={};Pe[e.TEXTURE_2D]=Le(e.TEXTURE_2D,e.TEXTURE_2D,1),Pe[e.TEXTURE_CUBE_MAP]=Le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[e.TEXTURE_2D_ARRAY]=Le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Pe[e.TEXTURE_3D]=Le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(e.DEPTH_TEST),a.setFunc(rl),At(!1),Gt(tl),we(e.CULL_FACE),Ht(Vi);function we(C){if(h[C]!==!0)e.enable(C),h[C]=!0}function nt(C){if(h[C]!==!1)e.disable(C),h[C]=!1}function We(C,X){if(C===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===X&&d[e.READ_FRAMEBUFFER]===X)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,X),d[e.DRAW_FRAMEBUFFER]=X,d[e.READ_FRAMEBUFFER]=X,!0}if(d[C]===X)return!1;return e.bindFramebuffer(C,X),d[C]=X,!0}function ze(C){if(C===e.FRAMEBUFFER)C=e.DRAW_FRAMEBUFFER;return d[C]||null}function mt(C,X){let j=_,re=!1;if(C){if(j=f.get(X),j===void 0)j=[],f.set(X,j);let pe=C.textures;if(j.length!==pe.length||j[0]!==e.COLOR_ATTACHMENT0){for(let _e=0,ve=pe.length;_e<ve;_e++)j[_e]=e.COLOR_ATTACHMENT0+_e;j.length=pe.length,re=!0}}else if(j[0]!==e.BACK)j[0]=e.BACK,re=!0;if(re)e.drawBuffers(j)}function et(C){if(M!==C)return e.useProgram(C),M=C,!0;return!1}let Tt={[Rs]:e.FUNC_ADD,[Mu]:e.FUNC_SUBTRACT,[Su]:e.FUNC_REVERSE_SUBTRACT};Tt[bu]=e.MIN,Tt[wu]=e.MAX;let Ct={[Eu]:e.ZERO,[Tu]:e.ONE,[Au]:e.SRC_COLOR,[Ru]:e.SRC_ALPHA,[Uu]:e.SRC_ALPHA_SATURATE,[Du]:e.DST_COLOR,[Lu]:e.DST_ALPHA,[Cu]:e.ONE_MINUS_SRC_COLOR,[Iu]:e.ONE_MINUS_SRC_ALPHA,[Nu]:e.ONE_MINUS_DST_COLOR,[Pu]:e.ONE_MINUS_DST_ALPHA,[Fu]:e.CONSTANT_COLOR,[Ou]:e.ONE_MINUS_CONSTANT_COLOR,[Bu]:e.CONSTANT_ALPHA,[zu]:e.ONE_MINUS_CONSTANT_ALPHA};function Ht(C,X,j,re,pe,_e,ve,le,ke,Ae){if(C===Vi){if(g===!0)nt(e.BLEND),g=!1;return}if(g===!1)we(e.BLEND),g=!0;if(C!==yu){if(C!==p||Ae!==N){if(b!==Rs||T!==Rs)e.blendEquation(e.FUNC_ADD),b=Rs,T=Rs;if(Ae)switch(C){case nr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case nl:e.blendFunc(e.ONE,e.ONE);break;case il:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case sl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:De("WebGLState: Invalid blending: ",C);break}else switch(C){case nr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case nl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case il:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",C);break}E=null,S=null,A=null,m=null,y.set(0,0,0),R=0,p=C,N=Ae}return}if(pe=pe||X,_e=_e||j,ve=ve||re,X!==b||pe!==T)e.blendEquationSeparate(Tt[X],Tt[pe]),b=X,T=pe;if(j!==E||re!==S||_e!==A||ve!==m)e.blendFuncSeparate(Ct[j],Ct[re],Ct[_e],Ct[ve]),E=j,S=re,A=_e,m=ve;if(le.equals(y)===!1||ke!==R)e.blendColor(le.r,le.g,le.b,ke),y.copy(le),R=ke;p=C,N=!1}function En(C,X){C.side===sn?nt(e.CULL_FACE):we(e.CULL_FACE);let j=C.side===ln;if(X)j=!j;At(j),C.blending===nr&&C.transparent===!1?Ht(Vi):Ht(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let re=C.stencilWrite;if(o.setTest(re),re)o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);en(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?we(e.SAMPLE_ALPHA_TO_COVERAGE):nt(e.SAMPLE_ALPHA_TO_COVERAGE)}function At(C){if(L!==C){if(C)e.frontFace(e.CW);else e.frontFace(e.CCW);L=C}}function Gt(C){if(C!==_u){if(we(e.CULL_FACE),C!==O)if(C===tl)e.cullFace(e.BACK);else if(C===xu)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else nt(e.CULL_FACE);O=C}function un(C){if(C!==U){if(H)e.lineWidth(C);U=C}}function en(C,X,j){if(C){if(we(e.POLYGON_OFFSET_FILL),F!==X||Z!==j){if(F=X,Z=j,a.getReversed())X=-X,j=-j;e.polygonOffset(X,j)}}else nt(e.POLYGON_OFFSET_FILL)}function Tn(C){if(C)we(e.SCISSOR_TEST);else nt(e.SCISSOR_TEST)}function D(C){if(C===void 0)C=e.TEXTURE0+te-1;if(ee!==C)e.activeTexture(C),ee=C}function An(C,X,j){if(j===void 0)if(ee===null)j=e.TEXTURE0+te-1;else j=ee;let re=Ee[j];if(re===void 0)re={type:void 0,texture:void 0},Ee[j]=re;if(re.type!==C||re.texture!==X){if(ee!==j)e.activeTexture(j),ee=j;e.bindTexture(C,X||Pe[C]),re.type=C,re.texture=X}}function ot(){let C=Ee[ee];if(C!==void 0&&C.type!==void 0)e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function Ot(){try{e.compressedTexImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function fe(){try{e.compressedTexImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function ft(){try{e.texSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Ue(){try{e.texSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function Be(){try{e.compressedTexSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Xt(){try{e.compressedTexSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function w(){try{e.texStorage2D(...arguments)}catch(C){De("WebGLState:",C)}}function x(){try{e.texStorage3D(...arguments)}catch(C){De("WebGLState:",C)}}function B(){try{e.texImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function ne(){try{e.texImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function J(C){if(u[C]!==void 0)return u[C];else return e.getParameter(C)}function ae(C,X){if(u[C]!==X)e.pixelStorei(C,X),u[C]=X}function he(C){if(se.equals(C)===!1)e.scissor(C.x,C.y,C.z,C.w),se.copy(C)}function W(C){if(be.equals(C)===!1)e.viewport(C.x,C.y,C.z,C.w),be.copy(C)}function Y(C,X){let j=c.get(X);if(j===void 0)j=new WeakMap,c.set(X,j);let re=j.get(C);if(re===void 0)re=e.getUniformBlockIndex(X,C.name),e.uniformBlockBinding(X,re,re),j.set(C,re)}function ce(C,X,j){let pe=c.get(X).get(C);if(l[pe]!==j)e.bindBufferBase(e.UNIFORM_BUFFER,pe,j),l[pe]=j}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,Ee={},d={},l={},f=new WeakMap,_=[],M=null,g=!1,p=null,b=null,E=null,S=null,T=null,A=null,m=null,y=new $e(0,0,0),R=0,N=!1,L=null,O=null,U=null,F=null,Z=null,se.set(0,0,e.canvas.width,e.canvas.height),be.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:nt,bindFramebuffer:We,getBoundFramebuffer:ze,drawBuffers:mt,useProgram:et,setBlending:Ht,setMaterial:En,setFlipSided:At,setCullFace:Gt,setLineWidth:un,setPolygonOffset:en,setScissorTest:Tn,activeTexture:D,bindTexture:An,unbindTexture:ot,compressedTexImage2D:Ot,compressedTexImage3D:fe,texImage2D:B,texImage3D:ne,pixelStorei:ae,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:ce,texStorage2D:w,texStorage3D:x,texSubImage2D:ft,texSubImage3D:Ue,compressedTexSubImage2D:Be,compressedTexSubImage3D:Xt,scissor:he,viewport:W,reset:Re}}function B_(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,u=new Set,d,f=new WeakMap,_=new Set,M=new FinalizationRegistry((w)=>_.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function p(w,x){return g?new OffscreenCanvas(w,x):er("canvas")}function b(w,x,B){let ne=1,J=Xt(w);if(J.width>B||J.height>B)ne=B/Math.max(J.width,J.height);if(ne<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ae=Math.floor(ne*J.width),he=Math.floor(ne*J.height);if(d===void 0)d=p(ae,he);let W=x?p(ae,he):d;return W.width=ae,W.height=he,W.getContext("2d").drawImage(w,0,0,ae,he),Ne("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ae+"x"+he+")."),W}else{if("data"in w)Ne("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+").");return w}return w}function E(w){if(w.type===Vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return w.generateMipmaps}function S(w){e.generateMipmap(w)}function T(w){if(w.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function A(w,x,B,ne,J,ae=!1){if(w!==null){if(e[w]!==void 0)return e[w];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let he;if(ne){if(he=t.get("EXT_texture_norm16"),!he)Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let W=x;if(x===e.RED){if(B===e.FLOAT)W=e.R32F;if(B===e.HALF_FLOAT)W=e.R16F;if(B===e.UNSIGNED_BYTE)W=e.R8;if(B===e.UNSIGNED_SHORT&&he)W=he.R16_EXT;if(B===e.SHORT&&he)W=he.R16_SNORM_EXT}if(x===e.RED_INTEGER){if(B===e.UNSIGNED_BYTE)W=e.R8UI;if(B===e.UNSIGNED_SHORT)W=e.R16UI;if(B===e.UNSIGNED_INT)W=e.R32UI;if(B===e.BYTE)W=e.R8I;if(B===e.SHORT)W=e.R16I;if(B===e.INT)W=e.R32I}if(x===e.RG){if(B===e.FLOAT)W=e.RG32F;if(B===e.HALF_FLOAT)W=e.RG16F;if(B===e.UNSIGNED_BYTE)W=e.RG8;if(B===e.UNSIGNED_SHORT&&he)W=he.RG16_EXT;if(B===e.SHORT&&he)W=he.RG16_SNORM_EXT}if(x===e.RG_INTEGER){if(B===e.UNSIGNED_BYTE)W=e.RG8UI;if(B===e.UNSIGNED_SHORT)W=e.RG16UI;if(B===e.UNSIGNED_INT)W=e.RG32UI;if(B===e.BYTE)W=e.RG8I;if(B===e.SHORT)W=e.RG16I;if(B===e.INT)W=e.RG32I}if(x===e.RGB_INTEGER){if(B===e.UNSIGNED_BYTE)W=e.RGB8UI;if(B===e.UNSIGNED_SHORT)W=e.RGB16UI;if(B===e.UNSIGNED_INT)W=e.RGB32UI;if(B===e.BYTE)W=e.RGB8I;if(B===e.SHORT)W=e.RGB16I;if(B===e.INT)W=e.RGB32I}if(x===e.RGBA_INTEGER){if(B===e.UNSIGNED_BYTE)W=e.RGBA8UI;if(B===e.UNSIGNED_SHORT)W=e.RGBA16UI;if(B===e.UNSIGNED_INT)W=e.RGBA32UI;if(B===e.BYTE)W=e.RGBA8I;if(B===e.SHORT)W=e.RGBA16I;if(B===e.INT)W=e.RGBA32I}if(x===e.RGB){if(B===e.UNSIGNED_SHORT&&he)W=he.RGB16_EXT;if(B===e.SHORT&&he)W=he.RGB16_SNORM_EXT;if(B===e.UNSIGNED_INT_5_9_9_9_REV)W=e.RGB9_E5;if(B===e.UNSIGNED_INT_10F_11F_11F_REV)W=e.R11F_G11F_B10F}if(x===e.RGBA){let Y=ae?Ql:Ye.getTransfer(J);if(B===e.FLOAT)W=e.RGBA32F;if(B===e.HALF_FLOAT)W=e.RGBA16F;if(B===e.UNSIGNED_BYTE)W=Y===ht?e.SRGB8_ALPHA8:e.RGBA8;if(B===e.UNSIGNED_SHORT&&he)W=he.RGBA16_EXT;if(B===e.SHORT&&he)W=he.RGBA16_SNORM_EXT;if(B===e.UNSIGNED_SHORT_4_4_4_4)W=e.RGBA4;if(B===e.UNSIGNED_SHORT_5_5_5_1)W=e.RGB5_A1}if(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)t.get("EXT_color_buffer_float");return W}function m(w,x){let B;if(w){if(x===null||x===Mi||x===Xi)B=e.DEPTH24_STENCIL8;else if(x===Vn)B=e.DEPTH32F_STENCIL8;else if(x===rr)B=e.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(x===null||x===Mi||x===Xi)B=e.DEPTH_COMPONENT24;else if(x===Vn)B=e.DEPTH_COMPONENT32F;else if(x===rr)B=e.DEPTH_COMPONENT16;return B}function y(w,x){if(E(w)===!0||w.isFramebufferTexture&&w.minFilter!==gn&&w.minFilter!==Mn)return Math.log2(Math.max(x.width,x.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return x.mipmaps.length;else return 1}function R(w){let x=new WeakRef(w);i.get(w).__ref=x,_.add(x),M.register(w,x,x)}function N(w){let x=i.get(w).__ref;if(x===void 0)return;_.delete(x),M.unregister(x)}function L(w){U(w.target)}function O(w){F(w.target)}function U(w){if(w.removeEventListener("dispose",L),N(w),te(w),w.isVideoTexture)h.delete(w);if(w.isHTMLTexture)u.delete(w)}function F(w){w.removeEventListener("dispose",O),N(w),ie(w)}function Z(){for(let w of _){let x=w.deref();if(x===void 0)continue;if(x.isRenderTarget===!0)F(x);else U(x)}_.clear(),u.clear()}function te(w){let x=i.get(w);if(x.__webglInit===void 0)return;let B=w.source,ne=f.get(B);if(ne){let J=ne[x.__cacheKey];if(J.usedTimes--,J.usedTimes===0)H(w);if(Object.keys(ne).length===0)f.delete(B)}i.remove(w)}function H(w){let x=i.get(w);e.deleteTexture(x.__webglTexture);let B=w.source,ne=f.get(B);delete ne[x.__cacheKey],a.memory.textures--}function ie(w){let x=i.get(w);if(x.__depthDisposeCallback)x.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w)U(B);if(w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let ae=0;ae<x.__webglFramebuffer[J].length;ae++)e.deleteFramebuffer(x.__webglFramebuffer[J][ae]);else e.deleteFramebuffer(x.__webglFramebuffer[J]);if(x.__webglDepthbuffer)e.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)e.deleteFramebuffer(x.__webglFramebuffer[J]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer)e.deleteRenderbuffer(x.__webglDepthbuffer);if(x.__webglMultisampledFramebuffer)e.deleteFramebuffer(x.__webglMultisampledFramebuffer);if(x.__webglColorRenderbuffer){for(let J=0;J<x.__webglColorRenderbuffer.length;J++)if(x.__webglColorRenderbuffer[J])e.deleteRenderbuffer(x.__webglColorRenderbuffer[J])}if(x.__webglDepthRenderbuffer)e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ne=w.textures;for(let J=0,ae=ne.length;J<ae;J++){let he=i.get(ne[J]);if(he.__webglTexture)e.deleteTexture(he.__webglTexture),a.memory.textures--;i.remove(ne[J])}i.remove(w)}let q=0;function ee(){q=0}function Ee(){return q}function ye(w){q=w}function Q(){let w=q;if(w>=s.maxTextures)Ne("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures);return q+=1,w}function se(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function be(w,x){let B=i.get(w);if(w.isVideoTexture)Ue(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let ne=w.image;if(ne===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(B,w,x);return}}else if(w.isExternalTexture)B.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+x)}function Le(w,x){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){Ht(B,w,x);return}else if(w.isExternalTexture)B.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+x)}function Pe(w,x){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){Ht(B,w,x);return}n.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+x)}function we(w,x){let B=i.get(w);if(w.version>0&&B.__version!==w.version){En(B,w,x);return}n.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+x)}let nt={[da]:e.REPEAT,[fa]:e.CLAMP_TO_EDGE,[pa]:e.MIRRORED_REPEAT},We={[gn]:e.NEAREST,[ma]:e.NEAREST_MIPMAP_NEAREST,[fl]:e.NEAREST_MIPMAP_LINEAR,[Mn]:e.LINEAR,[Ju]:e.LINEAR_MIPMAP_NEAREST,[Is]:e.LINEAR_MIPMAP_LINEAR},ze={[rd]:e.NEVER,[tc]:e.ALWAYS,[ad]:e.LESS,[jl]:e.LEQUAL,[od]:e.EQUAL,[ec]:e.GEQUAL,[ld]:e.GREATER,[cd]:e.NOTEQUAL};function mt(w,x){let{magFilter:B,minFilter:ne}=x;if(x.type===Vn&&x.format!==Zi&&x.format!==li&&t.has("OES_texture_float_linear")===!1){if(B!==gn||ne!==gn&&ne!==ma)Hn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");B=gn,ne=ne!==gn&&ne!==Mn&&x.mipmaps.length>0?ma:gn}if(e.texParameteri(w,e.TEXTURE_WRAP_S,nt[x.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,nt[x.wrapT]),w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)e.texParameteri(w,e.TEXTURE_WRAP_R,nt[x.wrapR]);if(e.texParameteri(w,e.TEXTURE_MAG_FILTER,We[B]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,We[ne]),x.compareFunction)e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,ze[x.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===gn)return;if(x.minFilter!==fl&&x.minFilter!==Is)return;if(x.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function et(w,x){let B=!1;if(w.__webglInit===void 0)w.__webglInit=!0,x.addEventListener("dispose",L),R(x);let ne=x.source,J=f.get(ne);if(J===void 0)J={},f.set(ne,J);let ae=se(x);if(ae!==w.__cacheKey){if(J[ae]===void 0)J[ae]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,B=!0;J[ae].usedTimes++;let he=J[w.__cacheKey];if(he!==void 0){if(J[w.__cacheKey].usedTimes--,he.usedTimes===0)H(x)}w.__cacheKey=ae,w.__webglTexture=J[ae].texture}return B}function Tt(w,x,B){return Math.floor(Math.floor(w/B)/x)}function Ct(w,x,B,ne){let ae=w.updateRanges;if(ae.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,B,ne,x.data);else{ae.sort((Re,C)=>Re.start-C.start);let he=0;for(let Re=1;Re<ae.length;Re++){let C=ae[he],X=ae[Re],j=C.start+C.count,re=Tt(X.start,x.width,4),pe=Tt(C.start,x.width,4);if(X.start<=j+1&&re===pe&&Tt(X.start+X.count-1,x.width,4)===re)C.count=Math.max(C.count,X.start+X.count-C.start);else++he,ae[he]=X}ae.length=he+1;let W=n.getParameter(e.UNPACK_ROW_LENGTH),Y=n.getParameter(e.UNPACK_SKIP_PIXELS),ce=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let Re=0,C=ae.length;Re<C;Re++){let X=ae[Re],j=Math.floor(X.start/4),re=Math.ceil(X.count/4),pe=j%x.width,_e=Math.floor(j/x.width),ve=re,le=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,pe),n.pixelStorei(e.UNPACK_SKIP_ROWS,_e),n.texSubImage2D(e.TEXTURE_2D,0,pe,_e,ve,1,B,ne,x.data)}w.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,W),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Y),n.pixelStorei(e.UNPACK_SKIP_ROWS,ce)}}function Ht(w,x,B){let ne=e.TEXTURE_2D;if(x.isDataArrayTexture||x.isCompressedArrayTexture)ne=e.TEXTURE_2D_ARRAY;if(x.isData3DTexture)ne=e.TEXTURE_3D;let J=et(w,x),ae=x.source;n.bindTexture(ne,w.__webglTexture,e.TEXTURE0+B);let he=i.get(ae);if(ae.version!==he.__version||J===!0){if(n.activeTexture(e.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let le=Ye.getPrimaries(Ye.workingColorSpace),ke=x.colorSpace===Yi?null:Ye.getPrimaries(x.colorSpace),Ae=x.colorSpace===Yi||le===ke?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let Y=b(x.image,!1,s.maxTextureSize);Y=Be(x,Y);let ce=r.convert(x.format,x.colorSpace),Re=r.convert(x.type),C=A(x.internalFormat,ce,Re,x.normalized,x.colorSpace,x.isVideoTexture);mt(ne,x);let X,j=x.mipmaps,re=x.isVideoTexture!==!0,pe=he.__version===void 0||J===!0,_e=ae.dataReady,ve=y(x,Y);if(x.isDepthTexture){if(C=m(x.format===li,x.type),pe)if(re)n.texStorage2D(e.TEXTURE_2D,1,C,Y.width,Y.height);else n.texImage2D(e.TEXTURE_2D,0,C,Y.width,Y.height,0,ce,Re,null)}else if(x.isDataTexture)if(j.length>0){if(re&&pe)n.texStorage2D(e.TEXTURE_2D,ve,C,j[0].width,j[0].height);for(let le=0,ke=j.length;le<ke;le++)if(X=j[le],re){if(_e)n.texSubImage2D(e.TEXTURE_2D,le,0,0,X.width,X.height,ce,Re,X.data)}else n.texImage2D(e.TEXTURE_2D,le,C,X.width,X.height,0,ce,Re,X.data);x.generateMipmaps=!1}else if(re){if(pe)n.texStorage2D(e.TEXTURE_2D,ve,C,Y.width,Y.height);if(_e)Ct(x,Y,ce,Re)}else n.texImage2D(e.TEXTURE_2D,0,C,Y.width,Y.height,0,ce,Re,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){if(re&&pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,ve,C,j[0].width,j[0].height,Y.depth);for(let le=0,ke=j.length;le<ke;le++)if(X=j[le],x.format!==oi)if(ce!==null)if(re){if(_e)if(x.layerUpdates.size>0){let Ae=Lc(X.width,X.height,x.format,x.type);for(let me of x.layerUpdates){let Ve=X.data.subarray(me*Ae/X.data.BYTES_PER_ELEMENT,(me+1)*Ae/X.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,me,X.width,X.height,1,ce,Ve)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,X.width,X.height,Y.depth,ce,X.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,le,C,X.width,X.height,Y.depth,0,X.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(re){if(_e)n.texSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,X.width,X.height,Y.depth,ce,Re,X.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,le,C,X.width,X.height,Y.depth,0,ce,Re,X.data);if(x.layerUpdates.size>0)x.clearLayerUpdates()}else{if(re&&pe)n.texStorage2D(e.TEXTURE_2D,ve,C,j[0].width,j[0].height);for(let le=0,ke=j.length;le<ke;le++)if(X=j[le],x.format!==oi)if(ce!==null)if(re){if(_e)n.compressedTexSubImage2D(e.TEXTURE_2D,le,0,0,X.width,X.height,ce,X.data)}else n.compressedTexImage2D(e.TEXTURE_2D,le,C,X.width,X.height,0,X.data);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(re){if(_e)n.texSubImage2D(e.TEXTURE_2D,le,0,0,X.width,X.height,ce,Re,X.data)}else n.texImage2D(e.TEXTURE_2D,le,C,X.width,X.height,0,ce,Re,X.data)}else if(x.isDataArrayTexture)if(re){if(pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,ve,C,Y.width,Y.height,Y.depth);if(_e)if(x.layerUpdates.size>0){let le=Lc(Y.width,Y.height,x.format,x.type);for(let ke of x.layerUpdates){let Ae=Y.data.subarray(ke*le/Y.data.BYTES_PER_ELEMENT,(ke+1)*le/Y.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ke,Y.width,Y.height,1,ce,Re,Ae)}x.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ce,Re,Y.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,C,Y.width,Y.height,Y.depth,0,ce,Re,Y.data);else if(x.isData3DTexture)if(re){if(pe)n.texStorage3D(e.TEXTURE_3D,ve,C,Y.width,Y.height,Y.depth);if(_e)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ce,Re,Y.data)}else n.texImage3D(e.TEXTURE_3D,0,C,Y.width,Y.height,Y.depth,0,ce,Re,Y.data);else if(x.isFramebufferTexture){if(pe)if(re)n.texStorage2D(e.TEXTURE_2D,ve,C,Y.width,Y.height);else{let le=Y.width,ke=Y.height;for(let Ae=0;Ae<ve;Ae++)n.texImage2D(e.TEXTURE_2D,Ae,C,le,ke,0,ce,Re,null),le>>=1,ke>>=1}}else if(x.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let le=e.canvas;if(le.getAttribute("content")!=="drawable")le.setAttribute("content","drawable");if(!Y.hasAttribute("drawable"))Y.setAttribute("drawable","");if(Y.parentNode!==le){le.appendChild(Y),u.add(x),le.onpaint=(Ve)=>{let Rt=Ve.changedElements;for(let vn of u)if(Rt.includes(vn.image))vn.needsUpdate=!0},le.requestPaint();return}let ke;try{ke=le.getElementImageDefaultSize(Y)}catch(Ve){if(Ve.name!=="InvalidStateError")throw Ve;le.requestPaint();return}let Ae=Math.ceil(ke.width),me=Math.ceil(ke.height);if(Ae===0||me===0)return;if(pe||w.__width!==Ae||w.__height!==me)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ae,me,0,e.RGBA,e.UNSIGNED_BYTE,null),w.__width=Ae,w.__height=me;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,Y,{width:Ae,height:me}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(j.length>0){if(re&&pe){let le=Xt(j[0]);n.texStorage2D(e.TEXTURE_2D,ve,C,le.width,le.height)}for(let le=0,ke=j.length;le<ke;le++)if(X=j[le],re){if(_e)n.texSubImage2D(e.TEXTURE_2D,le,0,0,ce,Re,X)}else n.texImage2D(e.TEXTURE_2D,le,C,ce,Re,X);x.generateMipmaps=!1}else if(re){if(pe){let le=Xt(Y);n.texStorage2D(e.TEXTURE_2D,ve,C,le.width,le.height)}if(_e)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,Re,Y)}else n.texImage2D(e.TEXTURE_2D,0,C,ce,Re,Y);if(E(x)&&x.mipmapsAutoUpdate===!0)S(ne);if(he.__version=ae.version,x.onUpdate)x.onUpdate(x)}w.__version=x.version}function En(w,x,B){if(x.image.length!==6)return;let ne=et(w,x),J=x.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+B);let ae=i.get(J);if(J.version!==ae.__version||ne===!0){n.activeTexture(e.TEXTURE0+B);let he=Ye.getPrimaries(Ye.workingColorSpace),W=x.colorSpace===Yi?null:Ye.getPrimaries(x.colorSpace),Y=x.colorSpace===Yi||he===W?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ce=x.isCompressedTexture||x.image[0].isCompressedTexture,Re=x.image[0]&&x.image[0].isDataTexture,C=[];for(let me=0;me<6;me++){if(!ce&&!Re)C[me]=b(x.image[me],!0,s.maxCubemapSize);else C[me]=Re?x.image[me].image:x.image[me];C[me]=Be(x,C[me])}let X=C[0],j=r.convert(x.format,x.colorSpace),re=r.convert(x.type),pe=A(x.internalFormat,j,re,x.normalized,x.colorSpace),_e=x.isVideoTexture!==!0,ve=ae.__version===void 0||ne===!0,le=J.dataReady,ke=y(x,X);mt(e.TEXTURE_CUBE_MAP,x);let Ae;if(x.isDepthTexture){if(pe=m(x.format===li,x.type),ve)if(_e)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,pe,X.width,X.height);else for(let me=0;me<6;me++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,pe,X.width,X.height,0,j,re,null)}else if(ce){if(_e&&ve)n.texStorage2D(e.TEXTURE_CUBE_MAP,ke,pe,X.width,X.height);for(let me=0;me<6;me++){Ae=C[me].mipmaps;for(let Ve=0;Ve<Ae.length;Ve++){let Rt=Ae[Ve];if(x.format!==oi)if(j!==null)if(_e){if(le)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve,0,0,Rt.width,Rt.height,j,Rt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve,pe,Rt.width,Rt.height,0,Rt.data);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(_e){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve,0,0,Rt.width,Rt.height,j,re,Rt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve,pe,Rt.width,Rt.height,0,j,re,Rt.data)}}}else{if(Ae=x.mipmaps,_e&&ve){if(Ae.length>0)ke++;let me=Xt(C[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ke,pe,me.width,me.height)}for(let me=0;me<6;me++)if(Re){if(_e){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,C[me].width,C[me].height,j,re,C[me].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,pe,C[me].width,C[me].height,0,j,re,C[me].data);for(let Ve=0;Ve<Ae.length;Ve++){let vn=Ae[Ve].image[me].image;if(_e){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve+1,0,0,vn.width,vn.height,j,re,vn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve+1,pe,vn.width,vn.height,0,j,re,vn.data)}}else{if(_e){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,j,re,C[me])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,pe,j,re,C[me]);for(let Ve=0;Ve<Ae.length;Ve++){let Rt=Ae[Ve];if(_e){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve+1,0,0,j,re,Rt.image[me])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve+1,pe,j,re,Rt.image[me])}}}if(E(x)&&x.mipmapsAutoUpdate===!0)S(e.TEXTURE_CUBE_MAP);if(ae.__version=J.version,x.onUpdate)x.onUpdate(x)}w.__version=x.version}function At(w,x,B,ne,J,ae){let he=r.convert(B.format,B.colorSpace),W=r.convert(B.type),Y=A(B.internalFormat,he,W,B.normalized,B.colorSpace),ce=i.get(x),Re=i.get(B);if(Re.__renderTarget=x,!ce.__hasExternalTextures){let C=Math.max(1,x.width>>ae),X=Math.max(1,x.height>>ae);if(J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY)n.texImage3D(J,ae,Y,C,X,x.depth,0,he,W,null);else n.texImage2D(J,ae,Y,C,X,0,he,W,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,w),ft(x))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ne,J,Re.__webglTexture,0,fe(x));else if(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ne,J,Re.__webglTexture,ae);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Gt(w,x,B){if(e.bindRenderbuffer(e.RENDERBUFFER,w),x.depthBuffer){let ne=x.depthTexture,J=ne&&ne.isDepthTexture?ne.type:null,ae=m(x.stencilBuffer,J),he=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ft(x))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(x),ae,x.width,x.height);else if(B)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(x),ae,x.width,x.height);else e.renderbufferStorage(e.RENDERBUFFER,ae,x.width,x.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,he,e.RENDERBUFFER,w)}else{let ne=x.textures;for(let J=0;J<ne.length;J++){let ae=ne[J],he=r.convert(ae.format,ae.colorSpace),W=r.convert(ae.type),Y=A(ae.internalFormat,he,W,ae.normalized,ae.colorSpace);if(ft(x))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(x),Y,x.width,x.height);else if(B)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(x),Y,x.width,x.height);else e.renderbufferStorage(e.RENDERBUFFER,Y,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function un(w,x,B){let ne=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(x.depthTexture);J.__renderTarget=x;let ae=ne?x.depthTexture.image[0]:x.depthTexture.image;if(!J.__webglTexture||ae.width!==x.width||ae.height!==x.height)ae.width=x.width,ae.height=x.height,x.depthTexture.needsUpdate=!0;if(ne)we(x.depthTexture,0);else be(x.depthTexture,0);let he=J.__webglTexture,W=fe(x),Y=ne?e.TEXTURE_CUBE_MAP_POSITIVE_X+B:e.TEXTURE_2D,ce=x.depthTexture.format===li?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===Zi)if(ft(x))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,Y,he,0,W);else e.framebufferTexture2D(e.FRAMEBUFFER,ce,Y,he,0);else if(x.depthTexture.format===li)if(ft(x))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,Y,he,0,W);else e.framebufferTexture2D(e.FRAMEBUFFER,ce,Y,he,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(w){let x=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let ne=w.depthTexture;if(x.__depthDisposeCallback)x.__depthDisposeCallback();if(ne){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",J)};ne.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=ne}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let ne=0;ne<6;ne++)un(x.__webglFramebuffer[ne],w,ne);else if(w.texture.mipmaps.length>0)un(x.__webglFramebuffer[0],w,0);else un(x.__webglFramebuffer,w,0);else if(B){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=e.createRenderbuffer(),Gt(x.__webglDepthbuffer[ne],w,!1);else{let J=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer[ne];e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,ae)}}else{if(w.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer);if(x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),Gt(x.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,ae)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Tn(w,x,B){let ne=i.get(w);if(x!==void 0)At(ne.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(B!==void 0)en(w)}function D(w){let x=w.texture,B=i.get(w),ne=i.get(x);w.addEventListener("dispose",O),R(w);let J=w.textures,ae=w.isWebGLCubeRenderTarget===!0,he=J.length>1;if(!he){if(ne.__webglTexture===void 0)ne.__webglTexture=e.createTexture();ne.__version=x.version,a.memory.textures++}if(ae){B.__webglFramebuffer=[];for(let W=0;W<6;W++)if(x.mipmaps.length>0){B.__webglFramebuffer[W]=[];for(let Y=0;Y<x.mipmaps.length;Y++)B.__webglFramebuffer[W][Y]=e.createFramebuffer()}else B.__webglFramebuffer[W]=e.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let W=0;W<x.mipmaps.length;W++)B.__webglFramebuffer[W]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(he)for(let W=0,Y=J.length;W<Y;W++){let ce=i.get(J[W]);if(ce.__webglTexture===void 0)ce.__webglTexture=e.createTexture(),a.memory.textures++}if(w.samples>0&&ft(w)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let W=0;W<J.length;W++){let Y=J[W];B.__webglColorRenderbuffer[W]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[W]);let ce=r.convert(Y.format,Y.colorSpace),Re=r.convert(Y.type),C=A(Y.internalFormat,ce,Re,Y.normalized,Y.colorSpace,w.isXRRenderTarget===!0),X=fe(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,X,C,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.RENDERBUFFER,B.__webglColorRenderbuffer[W])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer)B.__webglDepthRenderbuffer=e.createRenderbuffer(),Gt(B.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ae){n.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),mt(e.TEXTURE_CUBE_MAP,x);for(let W=0;W<6;W++)if(x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)At(B.__webglFramebuffer[W][Y],w,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+W,Y);else At(B.__webglFramebuffer[W],w,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);if(E(x))S(e.TEXTURE_CUBE_MAP);else if(x.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}else if(he){for(let W=0,Y=J.length;W<Y;W++){let ce=J[W],Re=i.get(ce),C=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)C=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(C,Re.__webglTexture),mt(C,ce),At(B.__webglFramebuffer,w,ce,e.COLOR_ATTACHMENT0+W,C,0),E(ce))S(C)}n.unbindTexture()}else{let W=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)W=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(W,ne.__webglTexture),mt(W,x),x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)At(B.__webglFramebuffer[Y],w,x,e.COLOR_ATTACHMENT0,W,Y);else At(B.__webglFramebuffer,w,x,e.COLOR_ATTACHMENT0,W,0);if(E(x))S(W);else if(x.mipmaps.length>0)e.texParameteri(W,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}if(w.depthBuffer)en(w)}function An(w){let x=w.textures;for(let B=0,ne=x.length;B<ne;B++){let J=x[B];if(E(J)&&J.mipmapsAutoUpdate===!0){let ae=T(w),he=i.get(J).__webglTexture;n.bindTexture(ae,he),S(ae),n.unbindTexture()}}}let ot=[];function Ot(w){if(w.samples>0){if(ft(w)===!1){let{textures:x,width:B,height:ne}=w,J=e.COLOR_BUFFER_BIT,ae=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=i.get(w),W=x.length>1;if(W)for(let ce=0;ce<x.length;ce++)n.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<x.length;ce++){if(w.resolveDepthBuffer){if(w.depthBuffer)J|=e.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)J|=e.STENCIL_BUFFER_BIT}if(W){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let Re=i.get(x[ce]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Re,0)}if(e.blitFramebuffer(0,0,B,ne,0,0,B,ne,J,e.NEAREST),l===!0){if(ot.length=0,ot.push(e.COLOR_ATTACHMENT0+ce),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)ot.push(ae);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ot)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),W)for(let ce=0;ce<x.length;ce++){n.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let Re=i.get(x[ce]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,Re,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function fe(w){return Math.min(s.maxSamples,w.samples)}function ft(w){let x=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ue(w){let x=a.render.frame;if(h.get(w)!==x)h.set(w,x),w.update()}function Be(w,x){let{colorSpace:B,format:ne,type:J}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return x;if(B!==Kl&&B!==Yi)if(Ye.getTransfer(B)===ht){if(ne!==oi||J!==Nn)Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else De("WebGLTextures: Unsupported texture color space:",B);return x}function Xt(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)c.width=w.displayWidth,c.height=w.displayHeight;else c.width=w.width,c.height=w.height;return c}this.allocateTextureUnit=Q,this.resetTextureUnits=ee,this.getTextureUnits=Ee,this.setTextureUnits=ye,this.setTexture2D=be,this.setTexture2DArray=Le,this.setTexture3D=Pe,this.setTextureCube=we,this.rebindTextures=Tn,this.setupRenderTarget=D,this.updateRenderTargetMipmap=An,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ft,this.dispose=Z}function z_(e,t){function n(i,s=Yi){let r,a=Ye.getTransfer(s);if(i===Nn)return e.UNSIGNED_BYTE;if(i===ml)return e.UNSIGNED_SHORT_4_4_4_4;if(i===gl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ju)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ed)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ku)return e.BYTE;if(i===Qu)return e.SHORT;if(i===rr)return e.UNSIGNED_SHORT;if(i===pl)return e.INT;if(i===Mi)return e.UNSIGNED_INT;if(i===Vn)return e.FLOAT;if(i===Wn)return e.HALF_FLOAT;if(i===td)return e.ALPHA;if(i===nd)return e.RGB;if(i===oi)return e.RGBA;if(i===Zi)return e.DEPTH_COMPONENT;if(i===li)return e.DEPTH_STENCIL;if(i===id)return e.RED;if(i===_l)return e.RED_INTEGER;if(i===qi)return e.RG;if(i===xl)return e.RG_INTEGER;if(i===vl)return e.RGBA_INTEGER;if(i===ga||i===_a||i===xa||i===va)if(a===ht)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yl||i===Ml||i===Sl||i===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wl||i===El||i===Tl||i===Al||i===Cl||i===ya||i===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wl||i===El)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Al)return r.COMPRESSED_R11_EAC;if(i===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ya)return r.COMPRESSED_RG11_EAC;if(i===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Il||i===Ll||i===Pl||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Hl||i===Gl||i===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Il)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ll)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ul)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ol)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===Xl||i===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wl)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===Yl||i===Ma||i===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Xi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`;class rf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new ui({vertexShader:k_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new wi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class af extends ci{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,f=null,_=typeof XRWebGLBinding<"u",M=new rf,g={},p=t.getContextAttributes(),b=null,E=null,S=[],T=[],A=new He,m=null,y=null,R=new on;R.viewport=new xt;let N=new on;N.viewport=new xt;let L=[R,N],O=new Cc,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let se=S[Q];if(se===void 0)se=new lr,S[Q]=se;return se.getTargetRaySpace()},this.getControllerGrip=function(Q){let se=S[Q];if(se===void 0)se=new lr,S[Q]=se;return se.getGripSpace()},this.getHand=function(Q){let se=S[Q];if(se===void 0)se=new lr,S[Q]=se;return se.getHandSpace()};function Z(Q){let se=T.indexOf(Q.inputSource);if(se===-1)return;let be=S[se];if(be!==void 0)be.update(Q.inputSource,Q.frame,l||r),be.dispatchEvent({type:Q.type,data:Q.inputSource})}function te(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",te),i.removeEventListener("inputsourceschange",H);for(let Q=0;Q<S.length;Q++){let se=T[Q];if(se===null)continue;T[Q]=null,S[Q].disconnect(se)}U=null,F=null,M.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(b),d=null,u=null,h=null,i=null,E=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(m),e.setSize(A.width,A.height,!1),y!==null){let Q=y.camera;Q.fov=y.fov,Q.zoom=y.zoom,Q.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(s=Q,n.isPresenting===!0)Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(a=Q,n.isPresenting===!0)Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",te),i.addEventListener("inputsourceschange",H),p.xrCompatible!==!0)await t.makeXRCompatible();if(m=e.getPixelRatio(),e.getSize(A),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let be={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Sn(d.framebufferWidth,d.framebufferHeight,{format:oi,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be=null,Le=null,Pe=null;if(p.depth)Pe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=p.stencil?li:Zi,Le=p.stencil?Xi:Mi;let we={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(we),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Sn(u.textureWidth,u.textureHeight,{format:oi,type:Nn,depthTexture:new Si(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),ye.setContext(i),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function H(Q){for(let se=0;se<Q.removed.length;se++){let be=Q.removed[se],Le=T.indexOf(be);if(Le>=0)T[Le]=null,S[Le].disconnect(be)}for(let se=0;se<Q.added.length;se++){let be=Q.added[se],Le=T.indexOf(be);if(Le===-1){for(let we=0;we<S.length;we++)if(we>=T.length){T.push(be),Le=we;break}else if(T[we]===null){T[we]=be,Le=we;break}if(Le===-1)break}let Pe=S[Le];if(Pe)Pe.connect(be)}}function ie(Q,se){if(se===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(se.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let{near:se,far:be}=Q;if(M.texture!==null){if(M.depthNear>0)se=M.depthNear;if(M.depthFar>0)be=M.depthFar}if(O.near=N.near=R.near=se,O.far=N.far=R.far=be,U!==O.near||F!==O.far)i.updateRenderState({depthNear:O.near,depthFar:O.far}),U=O.near,F=O.far;O.layers.mask=Q.layers.mask|6,R.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let Le=Q.parent,Pe=O.cameras;ie(O,Le);for(let we=0;we<Pe.length;we++)ie(Pe[we],Le);if(O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),y===null&&Q.isPerspectiveCamera)y={camera:Q,fov:Q.fov,zoom:Q.zoom};q(Q,O,Le)};function q(Q,se,be){if(be===null)Q.matrix.copy(se.matrixWorld);else Q.matrix.copy(be.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(se.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(se.projectionMatrix),Q.projectionMatrixInverse.copy(se.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=ua*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return O},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(Q){if(o=Q,u!==null)u.fixedFoveation=Q;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=Q},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(O)},this.getCameraTexture=function(Q){return g[Q]};let ee=null;function Ee(Q,se){if(c=se.getViewerPose(l||r),f=se,c!==null){let be=c.views;if(d!==null)e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E);let Le=!1;if(be.length!==O.cameras.length)O.cameras.length=0,Le=!0;for(let We=0;We<be.length;We++){let ze=be[We],mt=null;if(d!==null)mt=d.getViewport(ze);else{let Tt=h.getViewSubImage(u,ze);if(mt=Tt.viewport,We===0)e.setRenderTargetTextures(E,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(E)}let et=L[We];if(et===void 0)et=new on,et.layers.enable(We),et.viewport=new xt,L[We]=et;if(et.matrix.fromArray(ze.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ze.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(mt.x,mt.y,mt.width,mt.height),We===0)O.matrix.copy(et.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale);if(Le===!0)O.cameras.push(et)}let Pe=i.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let We=h.getDepthInformation(be[0]);if(We&&We.isValid&&We.texture)M.init(We,i.renderState)}if(Pe&&Pe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let We=0;We<be.length;We++){let ze=be[We].camera;if(ze){let mt=g[ze];if(!mt)mt=new La,g[ze]=mt;let et=h.getCameraImage(ze);mt.sourceTexture=et}}}}for(let be=0;be<S.length;be++){let Le=T[be],Pe=S[be];if(Le!==null&&Pe!==void 0)Pe.update(Le,se,l||r)}if(ee)ee(Q,se);if(se.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:se});f=null}let ye=new Gd;ye.setAnimationLoop(Ee),this.setAnimationLoop=function(Q){ee=Q},this.dispose=function(){}}}var G_=new _t,of=new Oe;of.set(-1,0,0,0,1,0,0,0,1);function V_(e,t){function n(g,p){if(g.matrixAutoUpdate===!0)g.updateMatrix();p.value.copy(g.matrix)}function i(g,p){if(p.color.getRGB(g.fogColor.value,fc(e)),p.isFog)g.fogNear.value=p.near,g.fogFar.value=p.far;else if(p.isFogExp2)g.fogDensity.value=p.density}function s(g,p,b,E,S){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(g,p);else if(p.isMeshLambertMaterial){if(r(g,p),p.envMap)g.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(g,p),u(g,p);else if(p.isMeshPhongMaterial){if(r(g,p),h(g,p),p.envMap)g.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(g,p),d(g,p),p.isMeshPhysicalMaterial)f(g,p,S)}else if(p.isMeshMatcapMaterial)r(g,p),_(g,p);else if(p.isMeshDepthMaterial)r(g,p);else if(p.isMeshDistanceMaterial)r(g,p),M(g,p);else if(p.isMeshNormalMaterial)r(g,p);else if(p.isLineBasicMaterial){if(a(g,p),p.isLineDashedMaterial)o(g,p)}else if(p.isPointsMaterial)l(g,p,b,E);else if(p.isSpriteMaterial)c(g,p);else if(p.isShadowMaterial)g.color.value.copy(p.color),g.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(g,p){if(g.opacity.value=p.opacity,p.color)g.diffuse.value.copy(p.color);if(p.emissive)g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)g.map.value=p.map,n(p.map,g.mapTransform);if(p.alphaMap)g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform);if(p.bumpMap){if(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln)g.bumpScale.value*=-1}if(p.normalMap){if(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln)g.normalScale.value.negate()}if(p.displacementMap)g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias;if(p.emissiveMap)g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform);if(p.specularMap)g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform);if(p.alphaTest>0)g.alphaTest.value=p.alphaTest;let b=t.get(p),{envMap:E,envMapRotation:S}=b;if(E){if(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(of);g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio}if(p.lightMap)g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform);if(p.aoMap)g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform)}function a(g,p){if(g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map)g.map.value=p.map,n(p.map,g.mapTransform)}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,E){if(g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=E*0.5,p.map)g.map.value=p.map,n(p.map,g.uvTransform);if(p.alphaMap)g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform);if(p.alphaTest>0)g.alphaTest.value=p.alphaTest}function c(g,p){if(g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map)g.map.value=p.map,n(p.map,g.mapTransform);if(p.alphaMap)g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform);if(p.alphaTest>0)g.alphaTest.value=p.alphaTest}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,0.0001)}function u(g,p){if(p.gradientMap)g.gradientMap.value=p.gradientMap}function d(g,p){if(g.metalness.value=p.metalness,p.metalnessMap)g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=p.roughness,p.roughnessMap)g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform);if(p.envMap)g.envMapIntensity.value=p.envMapIntensity}function f(g,p,b){if(g.ior.value=p.ior,p.diffuseRoughness>0){if(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(p.sheen>0){if(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform);if(p.sheenRoughnessMap)g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform);if(p.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln)g.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)g.dispersion.value=p.dispersion;if(p.retroreflectivity>0)g.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform);if(p.iridescenceThicknessMap)g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(p.transmission>0){if(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap)g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=p.thickness,p.thicknessMap)g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap)g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform);if(p.specularIntensityMap)g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform)}function _(g,p){if(p.matcap)g.matcap.value=p.matcap}function M(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W_(e,t,n,i){let s={},r={};function a(b,E){let S=E.program;i.uniformBlockBinding(b,S,s[b.id])}function o(b,E){let S=s[b.id];if(S===void 0)_(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",g);let T=E.program;i.updateUBOMapping(b,T);let A=t.render.frame;if(r[b.id]!==A)c(b),r[b.id]=A}function l(b){let E=e.createBuffer(),{__size:S,usage:T}=b;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,S,T),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],{uniforms:S,__cache:T}=b;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let A=0,m=S.length;A<m;A++){let y=S[A];if(Array.isArray(y))for(let R=0,N=y.length;R<N;R++)h(y[R],A,R,T);else h(y,A,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(b,E,S,T){if(d(b,E,S,T)===!0){let{__offset:A,value:m}=b;if(Array.isArray(m)){let y=0;for(let R=0;R<m.length;R++){let N=m[R],L=M(N,!0);u(N,b.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,b.__data)}}function u(b,E,S){if(typeof b==="number"||typeof b==="boolean")E[S]=b;else if(b.isMatrix3)E[S]=b.elements[0],E[S+1]=b.elements[1],E[S+2]=b.elements[2],E[S+3]=0,E[S+4]=b.elements[3],E[S+5]=b.elements[4],E[S+6]=b.elements[5],E[S+7]=0,E[S+8]=b.elements[6],E[S+9]=b.elements[7],E[S+10]=b.elements[8],E[S+11]=0;else if(ArrayBuffer.isView(b))E.set(b.subarray(0,E.length-S),S);else b.toArray(E,S)}function d(b,E,S,T){let A=b.value,m=E+"_"+S;if(Array.isArray(A)){if(T[m]===void 0)T[m]=[];let y=T[m],R=!1;for(let N=0;N<A.length;N++)if(f(A[N],y,N)===!0)R=!0;return R}return f(A,T,m)}function f(b,E,S){if(E[S]===void 0){if(typeof b==="number"||typeof b==="boolean")E[S]=b;else if(ArrayBuffer.isView(b))E[S]=b.slice();else E[S]=b.clone();return!0}else{let T=E[S];if(typeof b==="number"||typeof b==="boolean"){if(T!==b)return E[S]=b,!0}else if(ArrayBuffer.isView(b))return!0;else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function _(b){let E=b.uniforms,S=0,T=16;for(let m=0,y=E.length;m<y;m++){let R=Array.isArray(E[m])?E[m]:[E[m]];for(let N=0,L=R.length;N<L;N++){let O=R[N],U=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(E[m])||Array.isArray(O.value),Z=S;for(let H=0,ie=U.length;H<ie;H++){let q=U[H],ee=M(q,F),Ee=S%T,ye=Ee%ee.boundary,Q=Ee+ye;if(S+=ye,Q!==0&&T-Q<ee.storage)S+=T-Q;if(H===0)Z=S;S+=ee.storage}let te=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new te((S-Z)/Float32Array.BYTES_PER_ELEMENT),O.__offset=Z}}let A=S%T;if(A>0)S+=T-A;return b.__size=S,b.__cache={},this}function M(b,E){let S={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")S.boundary=4,S.storage=4;else if(b.isVector2)S.boundary=8,S.storage=8;else if(b.isVector3||b.isColor)S.boundary=16,S.storage=12;else if(b.isVector4)S.boundary=16,S.storage=16;else if(b.isMatrix3)S.boundary=16,S.storage=48;else if(b.isMatrix4)S.boundary=16,S.storage=64;else if(b.isTexture)Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(b))S.boundary=16,S.storage=b.byteLength;else Ne("WebGLRenderer: Unsupported uniform value type.",b);if(E===!0)S.boundary=16,S.storage=Math.ceil(S.storage/16)*16;return S}function g(b){let E=b.target;E.removeEventListener("dispose",g),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let b in s)e.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function Z_(){if(Xn===null)Xn=new hc(X_,16,16,qi,Wn),Xn.name="DFG_LUT",Xn.minFilter=Mn,Xn.magFilter=Mn,Xn.wrapS=fa,Xn.wrapT=fa,Xn.generateMipmaps=!1,Xn.needsUpdate=!0;return Xn}class Za{constructor(e={}){let{canvas:t=hd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Nn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let _=d,M=new Set([vl,xl,_l]),g=new Set([Nn,Mi,rr,Xi,ml,gl]),p=new Uint32Array(4),b=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,T=null,A=[],m=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,L=null,O=null,U=null,F=null;this._outputColorSpace=Ls;let Z=0,te=0,H=null,ie=-1,q=null,ee=new xt,Ee=new xt,ye=null,Q=new $e(0),se=0,{width:be,height:Le}=t,Pe=1,we=null,nt=null,We=new xt(0,0,be,Le),ze=new xt(0,0,be,Le),mt=!1,et=new Gi,Tt=new Ca,Ct=!1,Ht=!1,En=new _t,At=new z,Gt=new xt,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},en=!1;function Tn(){return H===null?Pe:1}let D=n;function An(v,P){return t.getContext(v,P)}let ot,Ot,fe,ft,Ue,Be,Xt,w,x,B,ne,J,ae,he,W,Y,ce,Re,C,X,j,re,pe;try{let v={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${gu}`);if(t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),D===null){if(D=An("webgl2",v),D===null)if(An("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(v){throw t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),De("WebGLRenderer: "+v.message),v}function _e(){if(ot=new i1(D),ot.init(),j=new z_(D,ot),Ot=new Zg(D,ot,e,j),fe=new O_(D,ot),Ot.reversedDepthBuffer&&u)fe.buffers.depth.setReversed(!0);O=D.createFramebuffer(),U=D.createFramebuffer(),F=D.createFramebuffer(),ft=new a1(D),Ue=new b_,Be=new B_(D,ot,fe,Ue,Ot,j,ft),Xt=new n1(R),w=new rp(D),re=new Wg(D,w),x=new s1(D,w,ft,re),B=new l1(D,x,w,re,ft),Re=new o1(D,Ot,Be),W=new qg(Ue),ne=new S_(R,Xt,ot,Ot,re,W),J=new V_(R,Ue),ae=new E_,he=new L_(ot),ce=new Vg(R,Xt,fe,B,f,o),Y=new F_(R,B,Ot),pe=new W_(D,ft,Ot,fe),C=new Xg(D,ot,ft),X=new r1(D,ot,ft),ft.programs=ne.programs,R.capabilities=Ot,R.extensions=ot,R.properties=Ue,R.renderLists=ae,R.shadowMap=Y,R.state=fe,R.info=ft}if(_!==Nn)y=new h1(_,t.width,t.height,a,i,s);let ve=new af(R,D);this.xr=ve,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=ot.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=ot.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(v){if(v===void 0||v===Pe)return;Pe=v,this.setSize(be,Le,!1)},this.getSize=function(v){return v.set(be,Le)},this.setSize=function(v,P,V=!0){if(ve.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}if(be=v,Le=P,t.width=Math.floor(v*Pe),t.height=Math.floor(P*Pe),V===!0)t.style.width=v+"px",t.style.height=P+"px";if(y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(be*Pe,Le*Pe).floor()},this.setDrawingBufferSize=function(v,P,V){if(be=v,Le=P,Pe=V,t.width=Math.floor(v*V),t.height=Math.floor(P*V),y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,v,P)},this.setEffects=function(v){if(_===Nn){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ee)},this.getViewport=function(v){return v.copy(We)},this.setViewport=function(v,P,V,k){if(v.isVector4)We.set(v.x,v.y,v.z,v.w);else We.set(v,P,V,k);fe.viewport(ee.copy(We).multiplyScalar(Tn()).round())},this.getScissor=function(v){return v.copy(ze)},this.setScissor=function(v,P,V,k){if(v.isVector4)ze.set(v.x,v.y,v.z,v.w);else ze.set(v,P,V,k);fe.scissor(Ee.copy(ze).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(v){fe.setScissorTest(mt=v)},this.setOpaqueSort=function(v){we=v},this.setTransparentSort=function(v){nt=v},this.getClearColor=function(v){return v.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,V=!0){let k=0;if(v){let G=!1;if(H!==null){let ue=H.texture.format;G=M.has(ue)}if(G){let ue=H.texture.type,Me=g.has(ue),de=ce.getClearColor(),xe=ce.getClearAlpha(),{r:Ie,g:Fe,b:qe}=de;if(Me)p[0]=Ie,p[1]=Fe,p[2]=qe,p[3]=xe,D.clearBufferuiv(D.COLOR,0,p);else b[0]=Ie,b[1]=Fe,b[2]=qe,b[3]=xe,D.clearBufferiv(D.COLOR,0,b)}else k|=D.COLOR_BUFFER_BIT}if(P)k|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(V)k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(k!==0)D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),L=v},this.dispose=function(){if(t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),y!==null)y.dispose();ce.dispose(),ae.dispose(),he.dispose(),Be.dispose(),Ue.dispose(),Xt.dispose(),B.dispose(),x.dispose(),re.dispose(),pe.dispose(),ne.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Ih),ve.removeEventListener("sessionend",Lh),Ni.stop()};function le(v){v.preventDefault(),sc("WebGLRenderer: Context Lost."),N=!0}function ke(){sc("WebGLRenderer: Context Restored."),N=!1;let v=ft.autoReset,P=Y.enabled,V=Y.autoUpdate,k=Y.needsUpdate,G=Y.type;_e(),ft.autoReset=v,Y.enabled=P,Y.autoUpdate=V,Y.needsUpdate=k,Y.type=G}function Ae(v){De("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function me(v){let P=v.target;P.removeEventListener("dispose",me),Ve(P)}function Ve(v){Rt(v),Ue.remove(v)}function Rt(v){let P=Ue.get(v).programs;if(P!==void 0){if(P.forEach(function(V){ne.releaseProgram(V)}),v.isShaderMaterial||v.isNodeMaterial)ne.releaseShaderCache(v)}}this.renderBufferDirect=function(v,P,V,k,G,ue){if(P===null)P=un;let Me=G.isMesh&&G.matrixWorld.determinantAffine()<0,de=m0(v,P,V,k,G);fe.setMaterial(k,Me);let xe=V.index,Ie=1;if(k.wireframe===!0){if(xe=x.getWireframeAttribute(V),xe===void 0)return;Ie=2}let Fe=V.drawRange,qe=V.attributes.position,Te=Fe.start*Ie,Xe=(Fe.start+Fe.count)*Ie;if(ue!==null)Te=Math.max(Te,ue.start*Ie),Xe=Math.min(Xe,(ue.start+ue.count)*Ie);if(xe!==null)Te=Math.max(Te,0),Xe=Math.min(Xe,xe.count);else if(qe!==void 0&&qe!==null)Te=Math.max(Te,0),Xe=Math.min(Xe,qe.count);let St=Xe-Te;if(St<0||St===1/0)return;re.setup(G,k,de,V,xe);let pt,ct=C;if(xe!==null)pt=w.get(xe),ct=X,ct.setIndex(pt);if(G.isMesh)if(k.wireframe===!0)fe.setLineWidth(k.wireframeLinewidth*Tn()),ct.setMode(D.LINES);else ct.setMode(D.TRIANGLES);else if(G.isLine){let Zt=k.linewidth;if(Zt===void 0)Zt=1;if(fe.setLineWidth(Zt*Tn()),G.isLineSegments)ct.setMode(D.LINES);else if(G.isLineLoop)ct.setMode(D.LINE_LOOP);else ct.setMode(D.LINE_STRIP)}else if(G.isPoints)ct.setMode(D.POINTS);else if(G.isSprite)ct.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(!ot.get("WEBGL_multi_draw")){let{_multiDrawStarts:Zt,_multiDrawCounts:Se,_multiDrawCount:tn}=G,tt=xe?w.get(xe).bytesPerElement:1,Ui=Ue.get(k).currentProgram.getUniforms();for(let qt=0;qt<tn;qt++)Ui.setValue(D,"_gl_DrawID",qt),ct.render(Zt[qt]/tt,Se[qt])}else ct.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)ct.renderInstances(Te,St,G.count);else if(V.isInstancedBufferGeometry){let Zt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Se=Math.min(V.instanceCount,Zt);ct.renderInstances(Te,St,Se)}else ct.render(Te,St)};function vn(v,P,V,k){if(L!==null&&v.isNodeMaterial)L.setObject(k,v);if(Ct===!0)W.setState(v,V,!1);if(v.transparent===!0&&v.side===sn&&v.forceSinglePass===!1)v.side=ln,v.needsUpdate=!0,Ys(v,P,k),v.side=Cs,v.needsUpdate=!0,Ys(v,P,k),v.side=sn;else Ys(v,P,k)}this.compile=function(v,P,V=null){if(V===null)V=v;if(L!==null)L.renderStart(v,P,V);if(T=he.get(V),T.init(P),m.push(T),V.traverseVisible(function(G){if(G.isLight&&G.layers.test(P.layers)){if(T.pushLight(G),G.castShadow)T.pushShadow(G)}}),v!==V)v.traverseVisible(function(G){if(G.isLight&&G.layers.test(P.layers)){if(T.pushLight(G),G.castShadow)T.pushShadow(G)}});if(T.setupLights(),L!==null)L.updateLights(T.state.lightsArray);if(Ht=this.localClippingEnabled,Ct=W.init(this.clippingPlanes,Ht),Ct===!0)W.setGlobalState(this.clippingPlanes,P);if(L!==null)Y.render(T.state.shadowsArray,V,P);let k=new Set;if(v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ue=G.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){let de=ue[Me];vn(de,V,P,G),k.add(de)}else vn(ue,V,P,G),k.add(ue)}),T=m.pop(),L!==null)L.renderEnd();return k},this.compileAsync=function(v,P,V=null){let k=this.compile(v,P,V);return new Promise((G)=>{function ue(){if(k.forEach(function(Me){let xe=Ue.get(Me).currentProgram;if(xe===void 0||xe.isReady())k.delete(Me)}),k.size===0){G(v);return}setTimeout(ue,10)}if(ot.get("KHR_parallel_shader_compile")!==null)ue();else setTimeout(ue,10)})};let vo=null;function f0(v){if(vo)vo(v)}function Ih(){Ni.stop()}function Lh(){Ni.start()}let Ni=new Gd;if(Ni.setAnimationLoop(f0),typeof self<"u")Ni.setContext(self);this.setAnimationLoop=function(v){vo=v,ve.setAnimationLoop(v),v===null?Ni.stop():Ni.start()},ve.addEventListener("sessionstart",Ih),ve.addEventListener("sessionend",Lh),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(L!==null)L.renderStart(v,P);let V=ve.enabled===!0&&ve.isPresenting===!0,k=y!==null&&(H===null||V)&&y.begin(R,H);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(P.parent===null&&P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(ve.enabled===!0&&ve.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(ve.cameraAutoUpdate===!0)ve.updateCamera(P);P=ve.getCamera()}if(v.isScene===!0)v.onBeforeRender(R,v,P,H);if(T=he.get(v,m.length),T.init(P),T.state.textureUnits=Be.getTextureUnits(),m.push(T),En.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera)Tt.setFromArrayCamera(P);else et.setFromProjectionMatrix(En,ic,P.reversedDepth);if(Ht=this.localClippingEnabled,Ct=W.init(this.clippingPlanes,Ht),S=ae.get(v,A.length),S.init(),A.push(S),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let Me=R.xr.getDepthSensingMesh();if(Me!==null)yo(Me,P,-1/0,R.sortObjects)}if(yo(v,P,0,R.sortObjects),S.finish(),L!==null)L.updateLights(T.state.lightsArray);if(R.sortObjects===!0)S.sort(we,nt);if(en=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,en)ce.addToRenderList(S,v);if(this.info.autoReset===!0)this.info.reset();if(Ct===!0)W.beginShadows();let G=T.state.shadowsArray;if(Y.render(G,v,P),Ct===!0)W.endShadows();if((k&&y.hasRenderPass())===!1){let Me=S.opaque,de=S.transmissive;if(T.setupLights(),P.isArrayCamera){let xe=P.cameras;if(de.length>0)for(let Ie=0,Fe=xe.length;Ie<Fe;Ie++){let qe=xe[Ie];Dh(Me,de,v,qe)}if(en)ce.render(v);for(let Ie=0,Fe=xe.length;Ie<Fe;Ie++){let qe=xe[Ie];Ph(S,v,qe,qe.viewport)}}else{if(de.length>0)Dh(Me,de,v,P);if(en)ce.render(v);Ph(S,v,P)}}if(H!==null&&te===0)Be.updateMultisampleRenderTarget(H),Be.updateRenderTargetMipmap(H);if(k)y.end(R);if(v.isScene===!0)v.onAfterRender(R,v,P);if(re.resetDefaultState(),ie=-1,q=null,m.pop(),m.length>0){if(T=m[m.length-1],Be.setTextureUnits(T.state.textureUnits),Ct===!0)W.setGlobalState(R.clippingPlanes,T.state.camera)}else T=null;if(A.pop(),A.length>0)S=A[A.length-1];else S=null;if(L!==null)L.renderEnd()};function yo(v,P,V,k){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(P)}else if(v.isLight){if(T.pushLight(v),v.castShadow)T.pushShadow(v)}else if(v.isSprite){let Me=P.isArrayCamera?Tt:et;if(!v.frustumCulled||v.intersectsFrustum(Me)){if(k)Gt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(En);let de=B.update(v),xe=v.material;if(xe.visible)S.push(v,de,xe,V,Gt.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let Me=P.isArrayCamera?Tt:et;if(!v.frustumCulled||v.intersectsFrustum(Me)){let de=B.update(v),xe=v.material;if(k){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Gt.copy(v.boundingSphere.center)}else{if(de.boundingSphere===null)de.computeBoundingSphere();Gt.copy(de.boundingSphere.center)}Gt.applyMatrix4(v.matrixWorld).applyMatrix4(En)}if(Array.isArray(xe)){let Ie=de.groups;for(let Fe=0,qe=Ie.length;Fe<qe;Fe++){let Te=Ie[Fe],Xe=xe[Te.materialIndex];if(Xe&&Xe.visible)S.push(v,de,Xe,V,Gt.z,Te,P)}}else if(xe.visible)S.push(v,de,xe,V,Gt.z,null,P)}}}let ue=v.children;for(let Me=0,de=ue.length;Me<de;Me++)yo(ue[Me],P,V,k)}function Ph(v,P,V,k){let{opaque:G,transmissive:ue,transparent:Me}=v;if(T.setupLightsView(V),Ct===!0)W.setGlobalState(R.clippingPlanes,V);if(k)fe.viewport(ee.copy(k));if(G.length>0)Fr(G,P,V);if(ue.length>0)Fr(ue,P,V);if(Me.length>0)Fr(Me,P,V);fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Dh(v,P,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Te=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new Sn(1,1,{generateMipmaps:!0,type:Te?Wn:Nn,minFilter:Is,samples:Math.max(4,Ot.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let ue=T.state.transmissionRenderTarget[k.id],Me=k.viewport||ee;ue.setSize(Me.z*R.transmissionResolutionScale,Me.w*R.transmissionResolutionScale);let de=R.getRenderTarget(),xe=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();if(R.setRenderTarget(ue),R.getClearColor(Q),se=R.getClearAlpha(),se<1)R.setClearColor(16777215,0.5);if(R.clear(),en)ce.render(V);let Fe=R.toneMapping;R.toneMapping=Gn;let qe=k.viewport;if(k.viewport!==void 0)k.viewport=void 0;if(T.setupLightsView(k),Ct===!0)W.setGlobalState(R.clippingPlanes,k);if(Fr(v,V,k),Be.updateMultisampleRenderTarget(ue),Be.updateRenderTargetMipmap(ue),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Xe=0,St=P.length;Xe<St;Xe++){let pt=P[Xe],{object:ct,geometry:Zt,material:Se,group:tn}=pt;if(Se.side===sn&&ct.layers.test(k.layers)){let tt=Se.side;Se.side=ln,Se.needsUpdate=!0,Nh(ct,V,k,Zt,Se,tn),Se.side=tt,Se.needsUpdate=!0,Te=!0}}if(Te===!0)Be.updateMultisampleRenderTarget(ue),Be.updateRenderTargetMipmap(ue)}if(R.setRenderTarget(de,xe,Ie),R.setClearColor(Q,se),qe!==void 0)k.viewport=qe;R.toneMapping=Fe}function Fr(v,P,V){let k=P.isScene===!0?P.overrideMaterial:null;for(let G=0,ue=v.length;G<ue;G++){let Me=v[G],{object:de,geometry:xe,group:Ie}=Me,Fe=Me.material;if(Fe.allowOverride===!0&&k!==null)Fe=k;if(de.layers.test(V.layers))Nh(de,P,V,xe,Fe,Ie)}}function Nh(v,P,V,k,G,ue){if(L!==null&&G.isNodeMaterial)L.setObject(v,G);if(v.onBeforeRender(R,P,V,k,G,ue),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(R,P,V,k,v,ue),G.transparent===!0&&G.side===sn&&G.forceSinglePass===!1)G.side=ln,G.needsUpdate=!0,R.renderBufferDirect(V,P,k,G,v,ue),G.side=Cs,G.needsUpdate=!0,R.renderBufferDirect(V,P,k,G,v,ue),G.side=sn;else R.renderBufferDirect(V,P,k,G,v,ue);v.onAfterRender(R,P,V,k,G,ue)}function Uh(v){let P=0;for(let V of v)if(V.texture!==null)P++;return P}function Ys(v,P,V){if(P.isScene!==!0)P=un;let k=Ue.get(v),G=T.state.lights,ue=T.state.shadowsArray,Me=G.state.version,de=ne.getParameters(v,G.state,ue,P,V,T.state.lightProbeGridArray),xe=ne.getProgramCacheKey(de),Ie=k.programs;k.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,k.fog=P.fog;let Fe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(k.envMap=Xt.get(v.envMap||k.environment,Fe),k.envMapRotation=k.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Ie===void 0)v.addEventListener("dispose",me),Ie=new Map,k.programs=Ie,k.programVariants=new Map;let qe=Ie.get(xe);if(qe!==void 0){if(k.currentProgram===qe&&k.lightsStateVersion===Me)return Oh(v,de),qe}else{if(de.uniforms=ne.getUniforms(v),L!==null&&v.isNodeMaterial)L.build(v,V,de);v.onBeforeCompile(de,R),qe=ne.acquireProgram(de,xe),Ie.set(xe,qe),k.uniforms=de.uniforms}let Te=k.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)Te.clippingPlanes=W.uniform;if(Oh(v,de),k.needsLights=_0(v),k.lightsStateVersion=Me,k.needsLights)Te.ambientLightColor.value=G.state.ambient,Te.sunLights.value=G.state.sun,Te.sunLightShadows.value=G.state.sunShadow,Te.directionalLights.value=G.state.directional,Te.directionalLightShadows.value=G.state.directionalShadow,Te.spotLights.value=G.state.spot,Te.spotLightShadows.value=G.state.spotShadow,Te.rectAreaLights.value=G.state.rectArea,Te.ltc_1.value=G.state.rectAreaLTC1,Te.ltc_2.value=G.state.rectAreaLTC2,Te.pointLights.value=G.state.point,Te.pointLightShadows.value=G.state.pointShadow,Te.hemisphereLights.value=G.state.hemi,Te.sunShadowMatrix.value=G.state.sunShadowMatrix,Te.sunShadowCascade.value=G.state.sunShadowCascade,Te.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Te.spotLightMatrix.value=G.state.spotLightMatrix,Te.spotLightMap.value=G.state.spotLightMap,Te.pointShadowMatrix.value=G.state.pointShadowMatrix;return k.numLightProbeGrids=Uh(T.state.lightProbeGridArray),k.currentProgram=qe,k.uniformsList=null,qe}function p0(v,P,V,k,G){let ue=Ue.get(v),Me=ue.currentProgram.id+","+k+","+G,de=ue.programVariants.get(Me);if(de===void 0)de=Ys(v,P,V),ue.programVariants.set(Me,de);else ue.currentProgram=de,ue.uniformsList=null,ue.outputColorSpace=k,ue.toneMapping=G;return de}function Fh(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=_r.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function Oh(v,P){let V=Ue.get(v);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function m0(v,P,V,k,G){if(P.isScene!==!0)P=un;Be.resetTextureUnits();let ue=P.fog,Me=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?P.environment:null,de=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ye.workingColorSpace,xe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ie=Xt.get(k.envMap||Me,xe),Fe=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qe=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Te=!!V.morphAttributes.position,Xe=!!V.morphAttributes.normal,St=!!V.morphAttributes.color,pt=Gn;if(k.toneMapped){if(H===null||H.isXRRenderTarget===!0)pt=R.toneMapping}let ct=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Zt=ct!==void 0?ct.length:0,Se=Ue.get(k),tn=T.state.lights;if(Ct===!0){if(Ht===!0||v!==q){let gt=v===q&&k.id===ie;W.setState(k,v,gt)}}let tt=!1,Ui=!1;if(k.version===Se.__version){if(Se.needsLights&&Se.lightsStateVersion!==tn.state.version)tt=!0;else if(G.isBatchedMesh&&Se.batching===!1)tt=!0;else if(!G.isBatchedMesh&&Se.batching===!0)tt=!0;else if(G.isBatchedMesh&&Se.batchingColor===!0&&G._colorsTexture===null)tt=!0;else if(G.isBatchedMesh&&Se.batchingColor===!1&&G._colorsTexture!==null)tt=!0;else if(G.isInstancedMesh&&Se.instancing===!1)tt=!0;else if(!G.isInstancedMesh&&Se.instancing===!0)tt=!0;else if(G.isSkinnedMesh&&Se.skinning===!1)tt=!0;else if(!G.isSkinnedMesh&&Se.skinning===!0)tt=!0;else if(G.isInstancedMesh&&Se.instancingColor===!0&&G.instanceColor===null)tt=!0;else if(G.isInstancedMesh&&Se.instancingColor===!1&&G.instanceColor!==null)tt=!0;else if(G.isInstancedMesh&&Se.instancingMorph===!0&&G.morphTexture===null)tt=!0;else if(G.isInstancedMesh&&Se.instancingMorph===!1&&G.morphTexture!==null)tt=!0;else if(Se.envMap!==Ie)tt=!0;else if(k.fog===!0&&Se.fog!==ue)tt=!0;else if(Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==W.numPlanes||Se.numIntersection!==W.numIntersection))tt=!0;else if(Se.vertexAlphas!==Fe)tt=!0;else if(Se.vertexTangents!==qe)tt=!0;else if(Se.morphTargets!==Te)tt=!0;else if(Se.morphNormals!==Xe)tt=!0;else if(Se.morphColors!==St)tt=!0;else if(Se.morphTargetsCount!==Zt)tt=!0;else if(Se.numLightProbeGrids!==Uh(T.state.lightProbeGridArray))tt=!0;else if(Se.outputColorSpace!==de||Se.toneMapping!==pt)Ui=!0}else tt=!0,Se.__version=k.version;let qt=Se.currentProgram;if(tt===!0||Ui===!0){if(qt=Ui===!0?p0(k,P,G,de,pt):Ys(k,P,G),L&&k.isNodeMaterial)L.onUpdateProgram(k,qt,Se)}let Or=!1,pi=!1,Fi=!1,Ke=qt.getUniforms(),Bt=Se.uniforms;if(fe.useProgram(qt.program))Or=!0,pi=!0,Fi=!0;if(k.id!==ie)ie=k.id,pi=!0;if(Or||q!==v){if(fe.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();Ke.setValue(D,"projectionMatrix",v.projectionMatrix),Ke.setValue(D,"viewMatrix",v.matrixWorldInverse);let Pt=Ke.map.cameraPosition;if(Pt!==void 0)Pt.setValue(D,At.setFromMatrixPosition(v.matrixWorld));if(Ot.logarithmicDepthBuffer)Ke.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)Ke.setValue(D,"isOrthographic",v.isOrthographicCamera===!0);if(q!==v)q=v,pi=!0,Fi=!0}if(Se.needsLights){if(tn.state.sunShadowMap.length>0)Ke.setValue(D,"sunShadowMap",tn.state.sunShadowMap,Be);if(tn.state.directionalShadowMap.length>0)Ke.setValue(D,"directionalShadowMap",tn.state.directionalShadowMap,Be);if(tn.state.spotShadowMap.length>0)Ke.setValue(D,"spotShadowMap",tn.state.spotShadowMap,Be);if(tn.state.pointShadowMap.length>0)Ke.setValue(D,"pointShadowMap",tn.state.pointShadowMap,Be)}if(G.isSkinnedMesh){Ke.setOptional(D,G,"bindMatrix"),Ke.setOptional(D,G,"bindMatrixInverse");let gt=G.skeleton;if(gt){if(gt.boneTexture===null)gt.computeBoneTexture();Ke.setValue(D,"boneTexture",gt.boneTexture,Be)}}if(G.isBatchedMesh){if(Ke.setOptional(D,G,"batchingTexture"),Ke.setValue(D,"batchingTexture",G._matricesTexture,Be),Ke.setOptional(D,G,"batchingIdTexture"),Ke.setValue(D,"batchingIdTexture",G._indirectTexture,Be),Ke.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null)Ke.setValue(D,"batchingColorTexture",G._colorsTexture,Be)}let Cn=V.morphAttributes;if(Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)Re.update(G,V,qt);if(pi||Se.receiveShadow!==G.receiveShadow)Se.receiveShadow=G.receiveShadow,Ke.setValue(D,"receiveShadow",G.receiveShadow);if((k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&P.environment!==null)Bt.envMapIntensity.value=P.environmentIntensity;if(Bt.dfgLUT!==void 0)Bt.dfgLUT.value=Z_();if(pi){if(Ke.setValue(D,"toneMappingExposure",R.toneMappingExposure),Se.needsLights)g0(Bt,Fi);if(ue&&k.fog===!0)J.refreshFogUniforms(Bt,ue);if(J.refreshMaterialUniforms(Bt,k,Pe,Le,T.state.transmissionRenderTarget[v.id]),Se.needsLights&&Se.numLightProbeGrids>0){let gt=E,Pt=0;for(let On of T.state.lightProbeGridArray){if(On.texture===null)continue;gt.textures[Pt]=On.texture,gt.min[Pt]=On.boundingBox.min,gt.max[Pt]=On.boundingBox.max,gt.resolution[Pt]=On.resolution,gt.intensity[Pt]=On.intensity,Pt++}for(let On in gt)gt[On].length=Pt;Bt.probesSH.value=gt.textures,Bt.probesMin.value=gt.min,Bt.probesMax.value=gt.max,Bt.probesResolution.value=gt.resolution,Bt.probesIntensity.value=gt.intensity}_r.upload(D,Fh(Se),Bt,Be)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0)_r.upload(D,Fh(Se),Bt,Be),k.uniformsNeedUpdate=!1;if(k.isSpriteMaterial)Ke.setValue(D,"center",G.center);if(Ke.setValue(D,"modelViewMatrix",G.modelViewMatrix),Ke.setValue(D,"normalMatrix",G.normalMatrix),Ke.setValue(D,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let gt=k.uniformsGroups;for(let Pt=0,On=gt.length;Pt<On;Pt++){let zh=gt[Pt];pe.update(zh,qt),pe.bind(zh,qt)}}return qt}function g0(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function _0(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(v,P,V){let k=Ue.get(v);if(k.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1)k.__useRenderToTexture=!1;Ue.get(v.texture).__webglTexture=P,Ue.get(v.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let V=Ue.get(v);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,V=0){H=v,Z=P,te=V;let k=null,G=!1,ue=!1;if(v){let de=Ue.get(v);if(de.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(D.FRAMEBUFFER,de.__webglFramebuffer),ee.copy(v.viewport),Ee.copy(v.scissor),ye=v.scissorTest,fe.viewport(ee),fe.scissor(Ee),fe.setScissorTest(ye),ie=-1;return}else if(de.__webglFramebuffer===void 0)Be.setupRenderTarget(v);else if(de.__hasExternalTextures)Be.rebindTextures(v,Ue.get(v.texture).__webglTexture,Ue.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Fe=v.depthTexture;if(de.__boundDepthTexture!==Fe){if(Fe!==null&&Ue.has(Fe)&&(v.width!==Fe.image.width||v.height!==Fe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(v)}}let xe=v.texture;if(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)ue=!0;let Ie=Ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Ie[P]))k=Ie[P][V];else k=Ie[P];G=!0}else if(v.samples>0&&Be.useMultisampledRTT(v)===!1)k=Ue.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Ie))k=Ie[V];else k=Ie;ee.copy(v.viewport),Ee.copy(v.scissor),ye=v.scissorTest}else ee.copy(We).multiplyScalar(Pe).round(),Ee.copy(ze).multiplyScalar(Pe).round(),ye=mt;if(V!==0)k=O;if(fe.bindFramebuffer(D.FRAMEBUFFER,k))fe.drawBuffers(v,k);if(fe.viewport(ee),fe.scissor(Ee),fe.setScissorTest(ye),G){let de=Ue.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,de.__webglTexture,V)}else if(ue){let de=P;for(let xe=0;xe<v.textures.length;xe++){let Ie=Ue.get(v.textures[xe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+xe,Ie.__webglTexture,V,de)}}else if(v!==null&&V!==0){let de=Ue.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,V)}ie=-1};function Bh(v){let P=Ue.get(v);if(P.__readFormat!==v.format||P.__readType!==v.type)P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=Ot.textureFormatReadable(v.format),P.__typeReadable=Ot.textureTypeReadable(v.type);return P}if(this.readRenderTargetPixels=function(v,P,V,k,G,ue,Me,de=0){if(!(v&&v.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Me!==void 0)xe=xe[Me];if(Array.isArray(xe))xe=xe[0];if(xe){let Ie=fe.getBoundFramebuffer(D.READ_FRAMEBUFFER);fe.bindFramebuffer(D.READ_FRAMEBUFFER,xe);try{let Fe=v.textures[de],{format:qe,type:Te}=Fe;if(v.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+de);let Xe=Bh(Fe);if(Xe.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(P>=0&&P<=v.width-k&&(V>=0&&V<=v.height-G))D.readPixels(P,V,k,G,j.convert(qe),j.convert(Te),ue)}finally{fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(v,P,V,k,G,ue,Me,de=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Me!==void 0)xe=xe[Me];if(Array.isArray(xe))xe=xe[0];if(xe)if(P>=0&&P<=v.width-k&&(V>=0&&V<=v.height-G)){let Ie=fe.getBoundFramebuffer(D.READ_FRAMEBUFFER);fe.bindFramebuffer(D.READ_FRAMEBUFFER,xe);let Fe=v.textures[de],{format:qe,type:Te}=Fe;if(v.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+de);let Xe=Bh(Fe);if(Xe.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,St),D.bufferData(D.PIXEL_PACK_BUFFER,ue.byteLength,D.STREAM_READ),D.readPixels(P,V,k,G,j.convert(qe),j.convert(Te),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ie);let pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await dd(D,pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,St),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ue),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(St),D.deleteSync(pt),ue}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,V=0){let k=Math.pow(2,-V),G=Math.floor(v.image.width*k),ue=Math.floor(v.image.height*k),Me=P!==null?P.x:0,de=P!==null?P.y:0;Be.setTexture2D(v,0),fe.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,Me,de,G,ue),fe.unbindTexture()},this.copyTextureToTexture=function(v,P,V=null,k=null,G=0,ue=0){let Me,de,xe,Ie,Fe,qe,Te,Xe,St,pt=v.isCompressedTexture?v.mipmaps[ue]:v.image;if(V!==null)Me=V.max.x-V.min.x,de=V.max.y-V.min.y,xe=V.isBox3?V.max.z-V.min.z:1,Ie=V.min.x,Fe=V.min.y,qe=V.isBox3?V.min.z:0;else{let Ke=Math.pow(2,-G);if(Me=Math.floor(v.width*Ke),de=Math.floor(v.height*Ke),v.isDataArrayTexture)xe=pt.depth;else if(v.isData3DTexture)xe=Math.floor(pt.depth*Ke);else xe=1;Ie=0,Fe=0,qe=0}if(k!==null)Te=k.x,Xe=k.y,St=k.z;else Te=0,Xe=0,St=0;let ct=j.convert(P.format),Zt=j.convert(P.type),Se;if(P.isData3DTexture)Be.setTexture3D(P,0),Se=D.TEXTURE_3D;else if(P.isDataArrayTexture||P.isCompressedArrayTexture)Be.setTexture2DArray(P,0),Se=D.TEXTURE_2D_ARRAY;else Be.setTexture2D(P,0),Se=D.TEXTURE_2D;fe.activeTexture(D.TEXTURE0),fe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),fe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),fe.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let tn=fe.getParameter(D.UNPACK_ROW_LENGTH),tt=fe.getParameter(D.UNPACK_IMAGE_HEIGHT),Ui=fe.getParameter(D.UNPACK_SKIP_PIXELS),qt=fe.getParameter(D.UNPACK_SKIP_ROWS),Or=fe.getParameter(D.UNPACK_SKIP_IMAGES);fe.pixelStorei(D.UNPACK_ROW_LENGTH,pt.width),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pt.height),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,Ie),fe.pixelStorei(D.UNPACK_SKIP_ROWS,Fe),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,qe);let pi=v.isDataArrayTexture||v.isData3DTexture,Fi=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let Ke=Ue.get(v),Bt=Ue.get(P),Cn=Ue.get(Ke.__renderTarget),gt=Ue.get(Bt.__renderTarget);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Cn.__webglFramebuffer),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Pt=0;Pt<xe;Pt++){if(pi)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.get(v).__webglTexture,G,qe+Pt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.get(P).__webglTexture,ue,St+Pt);D.blitFramebuffer(Ie,Fe,Ie+Me,Fe+de,Te,Xe,Te+Me,Xe+de,D.DEPTH_BUFFER_BIT,D.NEAREST)}fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||Ue.has(v)){let Ke=Ue.get(v),Bt=Ue.get(P);fe.bindFramebuffer(D.READ_FRAMEBUFFER,U),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,F);for(let Cn=0;Cn<xe;Cn++){if(pi)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ke.__webglTexture,G,qe+Cn);else D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ke.__webglTexture,G);if(Fi)D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.__webglTexture,ue,St+Cn);else D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Bt.__webglTexture,ue);if(G!==0)D.blitFramebuffer(Ie,Fe,Ie+Me,Fe+de,Te,Xe,Te+Me,Xe+de,D.COLOR_BUFFER_BIT,D.NEAREST);else if(Fi)D.copyTexSubImage3D(Se,ue,Te,Xe,St+Cn,Ie,Fe,Me,de);else D.copyTexSubImage2D(Se,ue,Te,Xe,Ie,Fe,Me,de)}fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Fi)if(v.isDataTexture||v.isData3DTexture)D.texSubImage3D(Se,ue,Te,Xe,St,Me,de,xe,ct,Zt,pt.data);else if(P.isCompressedArrayTexture)D.compressedTexSubImage3D(Se,ue,Te,Xe,St,pt.width,pt.height,xe,ct,pt.data);else D.texSubImage3D(Se,ue,Te,Xe,St,Me,de,xe,ct,Zt,pt);else if(v.isDataTexture)D.texSubImage2D(D.TEXTURE_2D,ue,Te,Xe,Me,de,ct,Zt,pt.data);else if(v.isCompressedTexture)D.compressedTexSubImage2D(D.TEXTURE_2D,ue,Te,Xe,pt.width,pt.height,ct,pt.data);else D.texSubImage2D(D.TEXTURE_2D,ue,Te,Xe,Me,de,ct,Zt,pt);if(fe.pixelStorei(D.UNPACK_ROW_LENGTH,tn),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,tt),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,Ui),fe.pixelStorei(D.UNPACK_SKIP_ROWS,qt),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,Or),ue===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0)D.generateMipmap(Se);fe.unbindTexture()},this.initRenderTarget=function(v){if(Ue.get(v).__webglFramebuffer===void 0)Be.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)Be.setTextureCube(v,0);else if(v.isData3DTexture)Be.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)Be.setTexture2DArray(v,0);else Be.setTexture2D(v,0);fe.unbindTexture()},this.resetState=function(){Z=0,te=0,H=null,fe.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ic}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}var{sin:oe,cos:Kt,abs:vr,PI:Un}=Math,rn=(e)=>Math.atan2(oe(e),Kt(e)),wt=(e,t)=>Array.from({length:t-e+1},(n,i)=>e+i),qa=(e,t,n,i,s,r=0.75)=>(a,o,l,c)=>{let h=o*i;a.position.set(c.x+e*l*t*oe(h),c.y+l*s*oe(h*2),-l*n*(1-Kt(h))),a.rotation.y=l*e*Math.atan2(n*oe(h),t*Kt(h)),a.scale.setScalar(1-(1-r)*l)},Fc=(e,t)=>(n,i,s,r)=>{let a=1200+2*t,o=(r.y+600+t+i*e)%a-600-t;n.position.set(r.x+s*22*oe(i*2+r.x),r.y+s*(o-r.y),0)},Ci=(e,t,n)=>(i,s,r,a)=>{let o=vr(oe(s*t));i.position.set(a.x,a.y+r*e*o,0),i.rotation.y=r*n*oe(s*t/2),i.scale.set(1+r*0.05*(0.5-o),1-r*0.09*(0.5-o),1)},Yn=(e,t,n=0)=>(i,s,r)=>{i.rotation.z=r*e*oe(s*t-n)*Math.min(1,s)},Ti=(e)=>(t,n,i)=>{t.rotation.y=i*rn(n*e)},Ya=(e)=>(t,n,i)=>{t.rotation.z=i*rn(n*e)},ja=(e,t,n)=>{e.rotation.z=n*0.1*oe(t*2),e.rotation.y=n*0.45*oe(t*1.1)},q_=(e)=>(t,n,i,s)=>{t.position.x=s.x+i*e*oe(n*0.5)},Oc=(e,t,n)=>{e.scale.setScalar(1+n*0.09*oe(t*2.2))},lf=(e)=>(t,n,i)=>{t.rotation.y=i*e*(0.5+0.75*oe(n*7))*Math.min(1,n)},Ei=(e)=>(t,n,i)=>{t.rotation.z=i*0.35*oe(n*6+e)*Math.min(1,n)},Fn=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},$n=()=>{},qn=(e,t,n,i,s={})=>({at:e,move:$n,drive:{speed:t,base:n,...s},parts:i,puffs:s.puffs}),$a=4,Y_=(e)=>e?Fn(e.job/1.3)*(1-Fn((e.job-2.7)/1.3)):0,Ai=(e)=>(t,n,i,s,r)=>{t.rotation.z=i*rn(-(r?.way??0)/e)},xr=(e)=>(t,n,i,s,r)=>{t.rotation.z=i*e*Y_(r)},Ja=(e,t,n)=>{e.scale.y=1+n*0.35*vr(oe(t*6))},Je=(e,t,n,i,s=112)=>({areas:[e,t],box:!0,pair:!0,depth:28,z:s,at:n,move:Ai(i)}),$_=new z(1,0.2,0).normalize(),J_=6;function Ka(e){let t=e?.job??0,n=(i,s)=>Fn((t-i)/(s-i));return{boom:-0.2*n(0,1)+0.5*n(1.8,2.8)-0.3*n(5,6),stick:0.3*n(0,0.9)-0.55*n(0.9,1.9)+0.25*n(5,6),bucket:-0.5*n(1,2)+1.3*n(3.6,4.3)-0.8*n(5,6),turn:-0.75*n(2.6,3.6)+0.75*n(4.5,5.7)}}var K_=(e,t,n)=>{let i=(e.userData.mid??0)*n;e.rotation.z=t,e.position.x+=i*oe(t),e.position.y+=i*(1-Kt(t))},Q_=(e,t,n,i)=>{let s=Math.max(0,Math.min(1,(t%2.8-0.7)/1.3)),r=Math.floor(t/2.8)%2?1:-1,a=1-0.3*n;e.position.set(i.x,i.y+n*1050*s*(1-s),0),e.rotation.y=-n*0.35,e.scale.setScalar(a),K_(e,n*rn(r*2*Un*Fn(s)),a)},j_=(e,t,n,i)=>{let s=vr(oe(t*4.2)),r=1-0.25*n;e.position.set(i.x+n*230*oe(t*1.4),i.y+n*80*s,0),e.rotation.set(0,n*0.75*oe(t*2.1),n*0.14*oe(t*4.2)),e.scale.set(r*(1+n*0.06*(0.5-s)),r*(1-n*0.14*(0.5-s)),r)},ex=(e,t,n,i)=>{let s=Fn(t%6/1.8)*(1-Fn((t%6-4)/1.8)),r=Math.min(1,t);e.position.set(i.x*(1-0.5*n*s),i.y-n*s*i.y*0.3,n*(620*s-500*r)),e.rotation.set(n*0.12*s*oe(t*3),n*0.8*oe(t*1.9),n*0.1*oe(t*2.7)*s)},tx=(e,t,n,i)=>{let s=t*1.2;e.position.set(i.x*(1-n*Math.min(1,t))+n*420*oe(s),i.y+n*50*vr(oe(t*4)),-n*420*(1-Kt(s))),e.rotation.y=n*rn(t*2.6),e.scale.setScalar(1-0.35*n)},nx=(e,t,n,i)=>{let s=(i.x+1500+(Math.floor(t/3.4)+Fn((t%3.4-0.9)/2.2))*3000)%3000-1500,r=t%3.4<0.9?oe(t%3.4/0.9*Un):0;e.position.set(i.x+n*(s-i.x)-n*70*r,i.y+n*30*vr(oe(t*9)),0),e.rotation.set(0,-n*0.4,n*(0.1*r-0.05)),e.scale.setScalar(1-0.28*n)},eo=(e,t,n,i,s=0.5)=>(r,a,o,l)=>{let c=a*n,h=Math.min(1,a/1.5);r.rotation.order="YZX",r.position.set(l.x*(1-o*h)+o*e*oe(c),l.y+o*h*i*oe(c*2),-o*(150+t*(1-Kt(c)))),r.rotation.set(-o*h*0.45,o*Math.atan2(t*oe(c),e*Kt(c)),o*h*0.25*Kt(c*2)),r.scale.setScalar(1-(1-s)*o)},to=(e,t)=>(n,i,s,r)=>{let a=i*i/(i+1)*e,l=(r.x+1500+a)%3000-1500;n.position.set(r.x+s*(l-r.x),r.y+s*t*l/1500,-200*s),n.rotation.set(s*0.12*oe(i),-s*0.3,s*Math.atan2(t,1500)),n.scale.setScalar(1-0.45*s)},ix=[eo(620,480,0.9,60),to(620,0),eo(420,700,1.1,130),to(520,260)],Qa=(e,t,n)=>(i,s,r,a)=>{let o=(a.x+1400+e*s*s/(s+1))%2800-1400;i.position.set(a.x+r*(o-a.x),a.y-r*(60+t*oe(s*2)),-170*r),i.rotation.set(0,-r*0.3,r*n*oe(s*2+0.6))},cf=[Q_,j_,ex,tx,nx];function hf(e,t,n){if(!t||e.stay)return e.move;let i=e.others??cf;return i[(t-1+n)%i.length]}var ut=(e)=>({stay:!0,move:Oc,parts:[{areas:[e],depth:70}]}),vt=(e,t)=>({stay:!0,move:q_(t),parts:[{areas:[e],depth:60}]}),dt=(e,t,n,i={})=>({at:i.pivot,stay:i.stay,move:n,parts:[{areas:e,depth:t,...i}]}),uf=[20,1040,1560,150],df={auto:[10,800,200,90],zug:[20,1056,1560,134],gueterzug:[20,1056,1560,134],rennen:[20,350,1560,50]},ff={fisch:[dt(wt(3,11),170,qa(-1,330,450,0.9,45),{solid:wt(6,11),ink:[0],black:[0],wave:95}),...wt(12,16).map((e)=>dt([e],30,Fc(90+e*37%70,60),{stay:!0}))],schmetterling:[{at:[800,640],move:(e,t,n,i)=>{e.position.set(i.x+n*260*oe(t*0.8),i.y+n*(110*oe(t*1.6)+18*oe(t*7)),-n*250*(1-Kt(t*0.8))),e.rotation.set(-n*0.45,n*0.6*oe(t*0.8),-n*0.2*oe(t*0.8)),e.scale.setScalar(1-0.25*n)},parts:[{areas:[0,2,4,6,8,10],depth:14,at:[795,600],move:lf(1)},{areas:[1,3,5,7,9,11],depth:14,at:[805,600],move:lf(-1)},{areas:[12,13,14,15],depth:60,ink:[0,1,2],black:[0,1,2,3]}]}],katze:[{at:[800,1090],move:Ci(70,3,0.7),parts:[{areas:[1],depth:40,at:[1060,890],move:Yn(0.35,4)},{areas:[2,3,13,14],depth:130,ink:[2]},{areas:wt(4,12),solid:wt(8,12),depth:150,z:40,at:[800,700],ink:[0,1],black:[0,1],move:ja}]},dt([15,16],115,(e,t,n,i)=>{let s=560*(1-Kt(t*0.8));e.position.set(i.x+n*s,i.y,n*330*Math.min(1,t)),e.rotation.z=n*rn(-s/120)})],dino:[ut(0),{move:qa(-1,260,420,0.7,14,0.8),parts:[{areas:[2,3,4,5,6,9,10,13,14,15,16],solid:[9,10,13,14,15,16],depth:160,cut:[11,12],ink:[0],black:[0,1]},{areas:[11],depth:50,z:85,at:[565,850],ink:[2],move:Ei(0)},{areas:[12],depth:50,z:85,at:[925,860],ink:[3],move:Ei(Un)},{areas:[7],depth:50,z:-85,at:[680,840],move:Ei(Un)},{areas:[8],depth:50,z:-85,at:[1040,840],move:Ei(0)}]},dt([17],25,Yn(0.15,2),{ink:[1],pivot:[210,1130]})],haus:[ut(0),vt(1,160),{at:[830,1020],move:Ci(60,3.4,0.55),parts:[{areas:wt(3,9),depth:130,ink:[0],black:[0]}]},dt(wt(10,14),90,Yn(0.12,1.7),{solid:wt(11,14),pivot:[260,1040]}),dt(wt(16,21),24,Yn(0.3,3),{ink:[1],pivot:[1370,1160]})],auto:[ut(0),vt(1,-170),{at:[815,1020],move:$n,drive:{speed:720,base:630},puffs:[225,860],parts:[{areas:[8,9,10,11,12,13,14,19],box:!0,depth:125,cut:[15,16],ink:[0,1]},Je(15,17,[500,890],130),Je(16,18,[1130,890],130)]}],bagger:[ut(0),{at:[540,1030],move:$n,drive:{speed:430,base:420,work:J_,surface:"dirt",lane:0},puffs:[294,520],parts:[{areas:[3,4,5,6],box:!0,pair:!0,depth:42,z:88},{areas:[7,8,9,10,11,12],box:!0,depth:105,at:[540,860],cut:[13,16],ink:[0],move:(e,t,n,i,s)=>{e.rotation.y=n*Ka(s).turn}},{areas:[13,16,17],box:!0,depth:32,on:1,at:[812,802],under:[14],move:(e,t,n,i,s)=>{e.rotation.z=n*Ka(s).boom}},{areas:[14,18],box:!0,depth:26,on:2,at:[1043,346],under:[17],move:(e,t,n,i,s)=>{e.rotation.z=n*Ka(s).stick}},{areas:[15],box:!0,depth:70,on:3,at:[1184,756],ink:[1],under:[14,18],move:(e,t,n,i,s)=>{e.rotation.z=n*Ka(s).bucket}}]}],radlader:[ut(0),vt(1,150),{at:[800,1005],move:$n,drive:{speed:520,base:510,work:$a,surface:"dirt",lane:0},puffs:[312,520],parts:[{areas:[3,4,5,6,7,14],box:!0,depth:105,cut:[10,11],under:[8],ink:[0]},{areas:[8],box:!0,pair:!0,depth:14,z:78,at:[850,730],under:[11,9],move:xr(0.75)},{areas:[9],box:!0,depth:150,on:1,at:[1140,870],move:xr(-0.35)},Je(10,12,[370,870],138),Je(11,13,[880,870],138)]}],kipper:[ut(0),vt(1,-150),{at:[790,1005],move:$n,drive:{speed:560,base:820,work:$a},puffs:[1075,455],parts:[{areas:[3,9,10,11],box:!0,depth:110,cut:[12,13,14],ink:[0]},{areas:[4,5,6,7,8],box:!0,depth:125,at:[330,800],under:[12,13],move:xr(0.62)},Je(12,15,[400,895],112),Je(13,16,[665,895],112),Je(14,17,[1225,895],112)]}],mischer:[ut(0),vt(1,150),{at:[790,1005],move:$n,drive:{speed:480,base:840},puffs:[1075,455],parts:[{areas:[3,4,5,6,10,11,12,13],box:!0,depth:105,cut:[14,15,16],under:[7],ink:[0]},{areas:[7,8,9],bare:!0,depth:205,at:[605,560],under:[10],move:(e,t,n)=>{e.quaternion.setFromAxisAngle($_,n*rn(t*2.2))}},Je(14,17,[380,895],112),Je(15,18,[640,895],112),Je(16,19,[1225,895],112)]}],kran:[ut(0),vt(1,130),{at:[670,1030],move:(e,t,n)=>{e.scale.setScalar(1-0.1*n)},others:[0.35,-0.5,0.7].map((e)=>(t,n,i)=>{t.rotation.y=i*e*oe(n*0.6),t.scale.setScalar(1-0.15*i)}),parts:[{areas:[3,4],box:!0,depth:50,ink:[0],under:[8]},{areas:[5,6,7,8,9],box:!0,depth:45,at:[670,330],ink:[1],move:(e,t,n)=>{e.rotation.y=n*0.85*oe(t*0.7)}},{areas:[10,11],box:!0,depth:85,on:1,at:[1235,325],ink:[2,3],move:(e,t,n,i)=>{e.position.x=i.x-n*190*(1-Kt(t*0.9)),e.rotation.z=n*0.12*oe(t*2.3)*Math.min(1,t)}}]}],walze:[ut(0),vt(1,-150),{at:[760,1005],move:$n,drive:{speed:240,base:670,lane:0},puffs:[1030,480],parts:[{areas:[3,4,5,6,7,8,14],box:!0,depth:100,cut:[9,11],ink:[0,1]},{areas:[9,10],box:!0,pair:!0,depth:32,z:105,at:[430,850],move:Ai(155)},{areas:[11,12,13],box:!0,depth:145,at:[1100,835],move:Ai(172)}]}],traktor:[ut(0),{at:[760,1007],move:$n,drive:{speed:380,base:650,surface:"dirt",lane:0},puffs:[1031,388],parts:[{areas:[3,4,5,6,7,8,9,10],box:!0,depth:95,cut:[11,12],ink:[0]},{areas:[11,13,15],box:!0,pair:!0,depth:40,z:125,at:[470,800],move:Ai(208)},Je(12,14,[1120,885],122,105)]}],feuerwehr:[vt(0,150),ut(1),{at:[780,1007],move:$n,drive:{speed:700,base:820,work:$a},parts:[{areas:[4,5,6,7,8,9,10,11,13],box:!0,depth:120,cut:[14,15],ink:[1]},{areas:[3],box:!0,depth:60,at:[190,460],ink:[0],move:xr(0.6)},{areas:[12],box:!0,depth:70,at:[1180,480],move:Ja},Je(14,16,[370,890],118),Je(15,17,[1190,890],118)]}],zug:[ut(0),{at:[810,1000],move:$n,drive:{speed:560,base:750,surface:"rail"},puffs:[1080,310],parts:[{areas:[4,5,6,7,8,9,10,11,12,13,14],box:!0,depth:110,cut:[15,16,19,20],ink:[0]},Je(15,17,[400,870],130),Je(16,18,[700,870],130),Je(19,21,[960,910],90),Je(20,22,[1155,910],90)]}],flugzeug:[ut(0),vt(1,-220),vt(2,200),vt(3,-180),{at:[820,610],move:(e,t,n,i)=>{let s=t%7,r=2*Un*Fn((s-1.5)/4);e.position.set(i.x+n*(300*oe(r)+40*oe(t)),i.y+n*(250*(1-Kt(r))-200*Math.min(1,t)+18*oe(t*3)),-n*250),e.rotation.set(0,-n*0.35,n*rn(r)),e.scale.setScalar(1-0.45*n)},others:ix,parts:[{areas:[4,5,6,8,9,10,11,12],solid:[5,6,8,9,10,11,12],depth:125,ink:[0],under:[13,7]},{areas:[13],box:!0,pair:!0,depth:9,z:70,at:[1010,655],move:(e,t,n)=>{e.rotation.x=-n*e.userData.side*1.15}},{areas:[7],box:!0,pair:!0,depth:7,z:25,at:[350,600],move:(e,t,n)=>{e.rotation.x=-n*e.userData.side*1.1}},{areas:[14,15,16],depth:26,at:[1412,620],move:(e,t,n)=>{e.rotation.x=n*rn(t*17)}}]}],rennwagen:[ut(0),vt(1,-160),qn([740,1005],1050,795,[{areas:[5,6,7,8,9,10],box:!0,depth:78,cut:[11,12],ink:[0]},{areas:[3,4],box:!0,depth:48,on:0,at:[740,690],under:[5,10]},Je(11,13,[335,865],140,122),Je(12,14,[1130,865],140,122)],{surface:"race",chase:0})],rennen:[ut(0),vt(1,120),dt([4,5],14,Yn(0.1,3),{pivot:[620,330],stay:!0}),dt([6,7],14,Yn(0.1,3,1),{pivot:[1070,330],stay:!0}),...[[8,430,670,1,-1.2],[18,1110,880,1.05,0],[28,480,1130,1.1,1.2]].map(([e,t,n,i,s],r)=>qn([t,n],900,375*i,[{areas:[e+1,e+2,e+3,e+4,e+5],box:!0,depth:44,cut:[e+6,e+7]},{areas:[e],box:!0,depth:28,on:0,at:[t+20*i,n-150*i],under:[e+1]},Je(e+6,e+8,[t-190*i,n-66*i],66*i,58),Je(e+7,e+9,[t+185*i,n-66*i],66*i,58)],{surface:"race",lane:s,chase:r*2.1}))],polizei:[ut(0),vt(1,-160),qn([800,1005],900,730,[{areas:[5,6,7,8,9,10,11],box:!0,depth:125,cut:[12,13],ink:[0,1]},{areas:[3,4],box:!0,depth:95,at:[742,440],move:Ja},Je(12,14,[440,880],126),Je(13,15,[1170,880],126)],{puffs:[165,870]})],krankenwagen:[ut(0),vt(1,140),qn([790,1005],820,780,[{areas:[4,5,6,7,8,9,10,11],box:!0,depth:125,cut:[12,13],ink:[0]},{areas:[3],box:!0,depth:80,at:[865,350],move:Ja},Je(12,14,[400,885],122),Je(13,15,[1180,885],122)])],bus:[ut(0),vt(1,-150),qn([675,1005],560,510,[{areas:wt(3,12),box:!0,depth:130,cut:[13,14],ink:[0]},Je(13,15,[420,885],122),Je(14,16,[930,885],122)],{puffs:[125,860]})],motorrad:[ut(0),vt(1,-150),qn([795,1005],950,830,[{areas:[3,5],box:!0,depth:34,at:[380,850],under:[7,8,9,10,11,12,16],move:Ai(155)},{areas:[4,6],box:!0,depth:30,at:[1210,850],under:[7],move:Ai(155)},{areas:[7],box:!0,pair:!0,depth:8,z:46,under:[13,15,12]},{areas:[8,9,10,11],box:!0,depth:44,under:[16,12]},{areas:[12,13],box:!0,depth:56,under:[14,15,16]},{areas:[14],depth:95,under:[15,17,18,12]},{areas:[15],pair:!0,depth:26,z:78},{areas:[16],pair:!0,depth:32,z:66},{areas:[17,18],depth:88,move:(e,t,n)=>{e.rotation.z=n*0.06*oe(t*1.7)}}],{lean:1,puffs:[290,880]})],monstertruck:[ut(0),vt(1,-140),qn([785,1005],620,730,[{areas:[3],box:!0,depth:70,under:[10,11],dark:!0},{areas:[4,5,6,7,8,9],box:!0,depth:120,at:[785,640],under:[10,11],ink:[0,1],move:(e,t,n)=>{e.rotation.z=n*0.03*oe(t*3)}},{areas:[10,12],box:!0,pair:!0,depth:62,z:170,at:[420,790],move:Ai(215)},{areas:[11,13],box:!0,pair:!0,depth:62,z:170,at:[1150,790],move:Ai(215)}],{surface:"dirt",lane:0,puffs:[317,320]})],muellauto:[ut(0),vt(1,130),qn([760,1005],520,795,[{areas:[3,4,6,8,9,10,11],box:!0,depth:115,cut:[13,14,15],ink:[0]},{areas:[5,7],box:!0,depth:112,at:[330,290],move:xr(-0.95)},{areas:[12],box:!0,depth:40,at:[1135,470],move:Ja},Je(13,16,[420,895],112),Je(14,17,[680,895],112),Je(15,18,[1215,895],112)],{work:$a})],gueterzug:[ut(0),vt(1,160),...[[90,5,8],[590,14,17]].map(([e,t,n])=>qn([e+200,1000],480,220,[{areas:[n,n+1],box:!0,depth:84,cut:[n+2,n+3]},t===5?{areas:[5,6,7],depth:78,under:[8]}:{areas:[14,15,16],box:!0,depth:60,under:[17]},Je(n+2,n+4,[e+90,940],60,90),Je(n+3,n+5,[e+310,940],60,90)],{surface:"rail",size:1.15})),qn([1300,1000],480,260,[{areas:[23,24,25,26,27,28,29,30],box:!0,depth:88,cut:[31,32,33]},Je(31,34,[1170,935],65,92),Je(32,35,[1300,935],65,92),Je(33,36,[1430,935],65,92)],{surface:"rail",size:1.15,puffs:[1385,540]})],hubschrauber:[ut(0),vt(1,200),vt(2,-220),vt(3,180),{at:[787,600],move:eo(480,260,0.7,50,0.62),others:[to(480,0),eo(420,500,0.9,110,0.65),to(420,280)],parts:[{areas:[7,8,9,10,11,12],solid:[9,10,11,12],depth:170,under:[13,14,15,16]},{areas:[4],box:!0,pair:!0,depth:12,z:105},{areas:[5,6],box:!0,pair:!0,depth:10,z:95,under:[4]},{areas:[13,14],box:!0,depth:26,at:[787,252],move:(e,t,n)=>{e.rotation.y=n*rn(t*15),e.scale.y=1-0.65*n}},{areas:[15,16],box:!0,depth:8,z:34,at:[180,340],move:(e,t,n)=>{e.rotation.z=n*rn(t*19)}}]}],schildkroete:[ut(0),vt(1,150),{at:[760,1040],move:qa(1,300,380,0.45,0,0.75),parts:[{areas:[3,7,8,9,10,11,12,13],solid:[7,8,9,10,11,12,13],depth:220,under:[6,14,15]},{areas:[6,16,17],solid:[6],depth:85,at:[1040,800],ink:[0],black:[0],under:[7,8],move:(e,t,n)=>{e.rotation.z=n*0.12*oe(t*1.7),e.position.x-=n*90*Fn(oe(t*0.7)*3-2)}},{areas:[14],depth:50,z:120,at:[530,870],ink:[1],move:Ei(0)},{areas:[15],depth:50,z:120,at:[810,870],ink:[2],move:Ei(Un)},{areas:[4],depth:50,z:-120,at:[405,860],under:[14,8],move:Ei(Un)},{areas:[5],depth:50,z:-120,at:[925,860],under:[15,8],move:Ei(0)}]}],pinguin:[ut(0),{at:[770,1100],move:(e,t,n,i)=>{e.position.set(i.x+n*260*oe(t*0.7),i.y,-n*200),e.rotation.set(0,n*0.7*Kt(t*0.7)*Math.min(1,t),n*0.13*oe(t*5)*Math.min(1,t)),e.scale.setScalar(1-0.12*n)},parts:[{areas:[8,9,10,11,12,13,14,15,16,17,18],solid:[8,13,16,17,18],depth:200,black:[0,1],under:[6,7]},{areas:[4],depth:45,z:60,under:[8],move:(e,t,n)=>{e.position.y+=n*45*Math.max(0,oe(t*5))*Math.min(1,t)}},{areas:[5],depth:45,z:60,under:[8],move:(e,t,n)=>{e.position.y+=n*45*Math.max(0,-oe(t*5))*Math.min(1,t)}},{areas:[6],depth:32,at:[545,590],under:[8],move:(e,t,n)=>{e.rotation.z=-n*(0.4+0.35*oe(t*5))*Math.min(1,t)}},{areas:[7],depth:32,at:[995,590],under:[8],move:(e,t,n)=>{e.rotation.z=n*(0.4+0.35*oe(t*5))*Math.min(1,t)}}]},dt([19],45,(e,t,n,i)=>{let s=Math.max(0,t%3-1)/2;e.position.set(i.x,i.y+n*1300*s*(1-s),150*n),e.rotation.z=n*rn(2*Un*Fn(s))},{black:[2],stay:!0})],eule:[dt([0],110,Oc,{stay:!0}),...wt(1,5).map((e)=>dt([e],22,Ti(0.8+e*0.2),{stay:!0})),{at:[800,660],move:(e,t,n,i)=>{let s=t*0.8,r=Math.min(1,t);e.position.set(i.x+n*420*oe(s),i.y+n*r*(90+60*oe(s*2)+22*oe(t*7)),-n*350*(1-Kt(s))),e.rotation.set(0,n*0.8*oe(s),-n*0.25*Kt(s)*r),e.scale.setScalar(1-0.25*n)},parts:[{areas:[11,12,13,14,15,16,17,18,19],solid:[11,17],depth:170,ink:[0,1],black:[0,1]},{areas:[9],depth:34,z:-10,at:[590,560],under:[11],move:(e,t,n)=>{e.rotation.z=-n*(0.8+0.7*oe(t*7))*Math.min(1,t)}},{areas:[10],depth:34,z:-10,at:[1010,560],under:[11],move:(e,t,n)=>{e.rotation.z=n*(0.8+0.7*oe(t*7))*Math.min(1,t)}}]}],roboter:[ut(0),dt([1],40,Ti(1.4),{stay:!0}),{at:[800,1090],move:(e,t,n,i)=>{e.position.set(i.x+n*200*oe(t*0.8),i.y,-n*250),e.rotation.y=n*0.7*oe(t*1.3)},parts:[{areas:[13,14,19,20,21,22,23],box:!0,depth:120,ink:[1],under:[15]},{areas:[3,4,15,16,17,18,24,25],box:!0,depth:105,at:[800,480],ink:[0],black:[0,1],move:(e,t,n)=>{let i=Math.floor(t/1.2),s=Fn(t%1.2/0.35),r=[0,0.7,0,-0.7,0,2*Un];e.rotation.y=n*rn(r[i%6]%(2*Un)+(r[(i+1)%6]-r[i%6]%(2*Un))*s)}},{areas:[5,6],box:!0,depth:50,at:[450,600],under:[14],move:(e,t,n)=>{e.rotation.x=n*1.1*oe(t*4)*Math.min(1,t)}},{areas:[7,8],box:!0,depth:50,at:[1150,600],under:[14],move:(e,t,n)=>{e.rotation.x=-n*1.1*oe(t*4)*Math.min(1,t)}},{areas:[9,11],box:!0,depth:60,at:[665,880],under:[14],move:(e,t,n)=>{e.rotation.x=-n*0.4*oe(t*4)*Math.min(1,t)}},{areas:[10,12],box:!0,depth:60,at:[935,880],under:[14],move:(e,t,n)=>{e.rotation.x=n*0.4*oe(t*4)*Math.min(1,t)}}]}],marienkaefer:[dt([1,2,3,4,5,6,7,8],40,Ya(0.6),{pivot:[270,260]}),{at:[800,660],move:(e,t,n,i)=>{e.position.set(i.x+n*330*oe(t*0.8),i.y+n*(150*oe(t*1.3)+12*oe(t*19)),-n*420*Math.min(1,t)),e.rotation.set(-n*0.6,n*0.35*oe(t*0.8),-n*0.45*oe(t*0.8+0.4))},parts:[{areas:[9,10,19,20],depth:90,z:-20,ink:[0,1,2,3,4],black:[0,1,2,3],under:[11,12],dark:!0},{areas:[11,13,14,15],depth:85,z:30,at:[800,350],move:(e,t,n)=>{let i=Math.min(1,t)*n;e.rotation.z=-i*(0.55+0.12*oe(t*24)),e.rotation.y=-i*0.35}},{areas:[12,16,17,18],depth:85,z:30,at:[800,350],move:(e,t,n)=>{let i=Math.min(1,t)*n;e.rotation.z=i*(0.55+0.12*oe(t*24)),e.rotation.y=i*0.35}}]}],krake:[{at:[800,560],move:(e,t,n,i)=>{e.position.set(i.x+n*160*oe(t*0.7),i.y+n*(50+80*oe(t*1.8)),-n*250),e.rotation.y=n*0.6*oe(t*0.9)},parts:[{areas:[7,8,9,10,11,12,13,14],depth:190,ink:[0],black:[0,1],move:(e,t,n)=>{let i=n*0.07*oe(t*3.6);e.scale.x=1+i,e.scale.y=1-i}},...[[1,600,640,1],[2,660,665,1],[3,750,670,1],[4,1000,640,-1],[5,940,665,-1],[6,850,670,-1]].map(([e,t,n,i],s)=>({areas:[e],depth:48,z:-20,at:[t,n],under:[7],move:(r,a,o)=>{r.rotation.z=o*i*0.28*oe(a*3.6-s%3*0.7)*Math.min(1,a),r.rotation.y=o*0.3*oe(a*2+s)}}))]},...wt(15,19).map((e)=>dt([e],30,Fc(90+e*37%70,60),{stay:!0}))],rakete:[dt([0,1,2,3],110,Yn(0.3,0.8)),dt([4,5],80,ja,{solid:[4]}),...wt(6,11).map((e)=>dt([e],24,Ti(1.2+e*0.17))),{at:[800,620],move:(e,t,n,i)=>{Fc(1,720)(e,420*t*t/(t+1),n,i),e.position.x=i.x,e.rotation.y=n*rn(t*1.4)},others:[(e,t,n,i)=>{let s=t*1.1*Math.min(1,t/2);e.position.set(i.x+n*520*(Kt(s)-1)*0.9+n*450,i.y*(1-n)+n*330*oe(s),-n*900),e.rotation.z=n*rn(s),e.rotation.y=0,e.scale.setScalar(1-0.35*n)},(e,t,n,i)=>{let r=(1700+700*t*t/(t+1.5))%3400-1700;e.position.set(i.x+n*r*0.6,i.y+n*r*0.8,-n*300),e.rotation.z=-n*0.6435,e.scale.setScalar(1-0.3*n)}],parts:[{areas:[12,13],depth:50,at:[800,935],move:(e,t,n)=>{e.scale.y=1+n*(0.18*oe(t*23)+0.12*oe(t*37))}},{areas:wt(14,20),solid:wt(16,20),depth:150,ink:[0]}]}],boot:[ut(0),vt(1,-170),{at:[795,960],move:Qa(300,14,0.07),others:[Qa(420,26,0.16),Qa(220,40,0.24),Qa(560,12,0.05)],parts:[{areas:wt(2,11),solid:[2,7,8,9,10,11],depth:110,cut:[12,13]}]},dt([12,13],40,(e,t,n)=>{e.scale.y=1+n*0.06*oe(t*2)},{pivot:[800,1200],stay:!0})],blume:[{at:[800,1080],move:Yn(0.08,1.6),parts:[{areas:[1,2,3],depth:24,ink:[0,1]},{areas:wt(4,12),solid:[12],depth:80,z:30,at:[800,400],ink:[2],black:[0,1],move:(e,t,n)=>{e.rotation.z=n*0.5*oe(t*1.6),e.rotation.y=n*0.4*oe(t*0.9)}}]},dt([13,14],60,Yn(0.18,2.1,1),{solid:[14],pivot:[235,1090]}),dt(wt(15,18),55,qa(-1,420,420,1.5,120,1),{ink:[3],black:[2]})],eis:[dt(wt(0,8),50,Ya(0.7),{solid:[0],pivot:[300,300]}),{at:[790,1090],move:Ci(80,3.2,1.1),parts:[{areas:[...wt(9,21)],depth:150,ink:[0]}]},{at:[1370,1090],move:Ci(120,4.1,0.9),parts:[{areas:[23,24,25],depth:85}]}],schneemann:[{at:[1325,1050],move:Ti(1),parts:[{areas:wt(1,5),depth:90}]},{at:[700,1130],move:Ci(70,3,0.8),parts:[{areas:[6,7,9,10,15,16,17,18],depth:170,ink:[0,1]},{areas:[8,11,12,13,14],depth:110,z:40,at:[700,480],ink:[2],black:[0,1],move:ja}]},{at:[225,1040],move:Ci(110,4.3,1),parts:[{areas:[19,20,21],depth:75}]}],formen:[dt([0,1,2],150,Ti(1)),dt([3,4],110,Ti(-1.2)),dt([5,6],90,Ya(0.9)),dt([7,8],90,Ti(1.3)),dt([9,10],120,Oc),dt(wt(11,17),70,Ya(-0.8),{pivot:[1300,860]})]},sx=[Ci(90,3,0.8),Ti(1.1),Yn(0.35,2.4),Ci(60,4,1.2),ja],pf=(e,t)=>{let n=[...sx,...cf];return n[(t+e*3)%n.length]};var hn=(e)=>Math.round(e*10)/10;function I(e,t,n,i=n,s=0){let r=s*Math.PI/180,a=hn(Math.cos(r)*n),o=hn(Math.sin(r)*n);return`M${hn(e-a)} ${hn(t-o)}A${n} ${i} ${s} 1 1 ${hn(e+a)} ${hn(t+o)}A${n} ${i} ${s} 1 1 ${hn(e-a)} ${hn(t-o)}Z`}var K=(e,t,n,i,s=0)=>s?`M${e+s} ${t}h${n-2*s}a${s} ${s} 0 0 1 ${s} ${s}v${i-2*s}a${s} ${s} 0 0 1 ${-s} ${s}h${2*s-n}a${s} ${s} 0 0 1 ${-s} ${-s}v${2*s-i}a${s} ${s} 0 0 1 ${s} ${-s}Z`:`M${e} ${t}h${n}v${i}h${-n}Z`;function Ut(e,t,n,i=0.5,s=5){return Array.from({length:s*2},(r,a)=>{let o=-Math.PI/2+a*Math.PI/s,l=a%2?n*i:n;return`${a?"L":"M"}${hn(e+Math.cos(o)*l)} ${hn(t+Math.sin(o)*l)}`}).join("")+"Z"}var ts=(e,t,n)=>`M${e} ${t+n}C${e-n*1.7} ${t-n*0.1} ${e-n} ${t-n*1.2} ${e} ${t-n*0.4}C${e+n} ${t-n*1.2} ${e+n*1.7} ${t-n*0.1} ${e} ${t+n}Z`,yt=(e,t,n)=>`M${e-1.5*n} ${t+0.6*n}a${0.6*n} ${0.6*n} 0 0 1 ${0.1*n} ${-1.2*n}a${0.9*n} ${0.9*n} 0 0 1 ${1.7*n} ${-0.4*n}a${0.75*n} ${0.75*n} 0 0 1 ${1.1*n} ${1.6*n}Z`,yr=(e,t)=>Array.from({length:e},(n,i)=>t(i*360/e)),Mr=(e,t,n,i)=>[hn(e+Math.cos(i*Math.PI/180)*n),hn(t+Math.sin(i*Math.PI/180)*n)],rx=(e)=>e.replace(/(-?[\d.]+) (-?[\d.]+)/g,(t,n,i)=>`${1600-Number(n)} ${i}`),Qt=(e,t,n,...i)=>[...i.map((s)=>I(s,e,t)),...i.map((s)=>I(s,e,n))],mf=["M560 590C430 640 330 620 280 540C250 490 190 520 200 580C220 720 420 780 620 690Z","M600 640C540 780 440 850 330 840C270 835 260 900 320 920C480 960 660 860 720 690Z","M700 660C690 820 640 920 560 980C510 1020 560 1080 620 1050C740 990 800 850 800 680Z"],ax=(e,t,n,i)=>e.replace(/(-?[\d.]+) (-?[\d.]+)/g,(s,r,a)=>`${hn(t+Number(r)*i)} ${hn(n+Number(a)*i)}`),Bc=(e,t,n)=>[I(e+20*n,t-185*n,46*n),...["M-300 -70C-300 -130 -250 -145 -190 -150L-70 -155C-30 -165 0 -170 30 -165L110 -165C200 -150 290 -120 325 -75C335 -50 320 -35 295 -35L-280 -35C-295 -40 -300 -50 -300 -70Z","M-345 -245L-195 -245L-195 -205L-225 -205L-220 -145L-265 -140L-272 -205L-345 -205Z","M250 -60L370 -60L370 -22L250 -22Z","M-90 -95L240 -95L275 -62L-90 -62Z"].map((i)=>ax(i,e,t,n)),I(e-60*n,t-112*n,32*n),...Qt(t-66*n,66*n,30*n,e-190*n,e+185*n)],gf=(e)=>[K(e,730,400,170,14),K(e+385,860,95,26,8),...Qt(940,60,26,e+90,e+310)],di={leer:{name:"Leeres Blatt",areas:[]},"leer-2":{name:"Zweites leeres Blatt",areas:[]},bagger:{name:"Bagger",areas:[I(210,200,100),"M0 1015C400 985 900 1035 1600 1000V1200H0Z","M1270 1012C1300 900 1370 850 1430 850S1560 920 1590 1002Z",K(220,880,640,150,75),I(305,955,46),I(540,955,46),I(775,955,46),K(430,835,220,50,10),"M230 620H510V840H200V660C200 635 210 620 230 620Z",K(270,530,48,95,8),"M500 420H690L760 640V840H500Z","M535 462H668L718 630V690H535Z","M755 745H860V840H755Z","M775 805L985 330C1000 295 1045 285 1075 315L1100 345L1045 400L1022 388L855 830Z","M1005 330L1078 298L1218 745L1150 778Z","M1130 752L1235 728C1268 800 1255 885 1190 925L1025 905L1058 862L1112 850Z",I(812,802,24),I(1043,346,22),I(1184,756,20)],ink:["M235 690H470M235 740H470M235 790H470","M1025 905L1000 930M1080 912L1062 940M1135 919L1122 947"]},radlader:{name:"Radlader",areas:[I(1370,210,105),yt(330,200,80),"M0 1005H1600V1200H0Z","M250 620H560V870H240C215 870 205 850 205 820V670C205 635 220 620 250 620Z","M540 400H810V870H540Z",K(510,350,330,55,18),K(578,440,196,210,12),"M790 690H985V870H790Z","M850 690L1160 835L1130 905L820 760Z","M1115 790L1185 765L1215 925H1420L1395 990H1160C1110 935 1095 860 1115 790Z",...Qt(870,138,62,370,880),K(290,530,44,95,8)],ink:["M240 690H480M240 735H460"]},kipper:{name:"Kipplaster",areas:[I(200,190,95),yt(1330,210,85),"M0 1005H1600V1200H0Z",K(230,810,1150,70,10),"M250 490C330 380 440 330 520 350C600 280 720 300 770 350C860 340 930 410 960 490Z","M170 480H1020L965 800H320Z","M370 540H430L470 745H415Z","M590 540H650V745H590Z","M820 540H880L845 745H790Z","M1050 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1050Z","M1090 512H1225C1245 512 1255 522 1265 545L1310 655H1090Z",I(1368,765,25,32),...Qt(895,112,48,400,665,1225)],ink:["M1090 710H1150"]},mischer:{name:"Betonmischer",areas:[I(1400,190,95),yt(330,170,75),"M0 1005H1600V1200H0Z",K(200,810,1180,70,10),"M205 610L262 635L165 800L105 770Z",K(850,690,90,125),"M300 700H400V815H300Z","M245 570C235 500 285 440 360 430L740 318C860 300 960 400 960 540S880 775 770 765L400 745C315 735 255 660 245 570Z","M470 398L560 371C640 500 650 640 600 756L515 751C560 630 550 510 470 398Z","M700 330L775 316C875 450 885 640 800 764L725 761C795 620 795 470 700 330Z","M170 370H330L300 490H215Z","M1050 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1050Z","M1090 512H1225C1245 512 1255 522 1265 545L1310 655H1090Z",I(1368,765,25,32),...Qt(895,112,48,380,640,1225)],ink:["M1090 710H1150"]},kran:{name:"Kran",areas:[I(1400,130,80),yt(260,640,85),"M0 1010C400 980 1000 1030 1600 1000V1200H0Z",K(520,940,300,90,12),K(620,330,100,612),"M635 250L670 90L705 250Z","M250 250H1500L1470 330H250Z",K(270,328,150,140,10),K(722,328,125,130,14),K(752,352,72,62,8),K(1130,690,210,180,8),"M1165 640H1305L1290 692H1180Z",K(1040,880,400,145),K(1090,920,80,105),K(1240,920,130,60)],ink:["M620 440L720 540L620 640L720 740L620 840L720 940M620 540H720M620 640H720M620 740H720M620 840H720","M340 330L420 250L500 330L580 250L660 330L740 250L820 330L900 250L980 330L1060 250L1140 330L1220 250L1300 330L1380 250L1450 330M670 90L1200 250M670 90L330 250","M1235 330V640","M1130 750H1340M1130 810H1340M1200 690V750M1270 750V810M1200 810V870"]},walze:{name:"Straßenwalze",areas:[I(220,190,95),yt(1280,230,90),"M0 1005H1600V1200H0Z",K(400,360,36,290),K(720,360,36,260),K(340,310,470,62,22),"M480 480C480 460 540 460 545 480L560 580H650V650H480Z","M300 640H700L770 590H1000C1040 590 1060 620 1060 660V860H300Z",K(820,640,180,90,10),...Qt(850,155,68,430),I(1100,835,172),I(1100,835,110),I(1100,835,44),K(1010,490,40,105,8)],ink:["M850 640V730M890 640V730M930 640V730M970 640V730","M640 560L690 510M665 485L715 535"]},traktor:{name:"Traktor",areas:[I(1370,200,110),"M0 760C300 640 600 740 900 690S1400 640 1600 720V1010H0Z","M0 1005H1600V1200H0Z","M420 330H740L770 600V820H400V560Z",K(370,280,420,58,20),"M455 375H700L722 590H440Z","M755 560H1170C1220 560 1245 590 1245 640V820H755Z",K(1190,620,56,150,8),K(1010,400,42,162,8),I(1140,620,26),"M830 640H1080V730H830Z",I(470,800,208),I(1120,885,122),I(470,800,105),I(1120,885,55),I(470,800,34)],ink:["M870 640V730M920 640V730M970 640V730M1020 640V730"]},feuerwehr:{name:"Feuerwehrauto",areas:[yt(320,180,80),I(1390,180,90),"M0 1005H1600V1200H0Z","M160 390H1060V460H160Z","M150 480H1020V880H150Z",K(200,530,220,200,10),K(460,530,220,200,10),K(720,530,220,200,10),K(150,770,870,56),"M1010 480H1290C1330 480 1350 500 1365 540L1410 700V880H1010Z","M1050 525H1160V680H1050Z","M1195 525H1285C1305 525 1315 535 1322 555L1362 680H1195Z","M1130 480V440C1130 415 1230 415 1230 440V480Z",I(1372,770,26,32),...Qt(890,118,50,370,1190)],ink:["M230 390V460M300 390V460M370 390V460M440 390V460M510 390V460M580 390V460M650 390V460M720 390V460M790 390V460M860 390V460M930 390V460M1000 390V460","M200 580H420M200 630H420M200 680H420M460 580H680M460 630H680M460 680H680M720 580H940M720 630H940M720 680H940"]},zug:{name:"Dampflok",areas:[I(1400,190,100),"M0 800C300 690 700 780 1000 740S1400 700 1600 780V1000H0Z",K(-20,1000,1640,44),"M0 1044H1600V1200H0Z","M1010 330H1150L1115 520H1045Z","M780 520C780 430 900 430 900 520Z",K(540,510,680,270,60),K(660,510,50,270),K(950,510,50,270),K(250,330,320,450),K(205,270,410,66,24),K(310,390,200,170,14),K(230,775,1020,80,10),"M1240 790H1320L1420 985H1240Z",I(1225,645,34,62),...Qt(870,130,58,400,700),...Qt(910,90,38,960,1155)],ink:["M1275 800V985M1320 830V985M1365 890V985"]},flugzeug:{name:"Flugzeug",areas:[I(220,210,110),yt(1330,260,95),yt(330,960,95),yt(1180,1030,80),"M330 560L200 330H320L500 540Z","M240 560C360 510 700 480 1000 480C1220 480 1380 540 1400 620C1390 700 1220 740 1000 740C700 740 380 700 240 560Z","M1180 497C1290 515 1370 560 1396 605H1230C1200 605 1180 590 1180 560Z","M270 575L150 640H290L420 620Z",I(560,595,34),I(690,590,34),I(820,587,34),I(950,586,34),I(1080,588,34),"M940 650L640 900H780L1090 660Z",I(1405,620,32),I(1418,510,22,85),I(1418,730,22,85)],ink:["M1250 690C1290 690 1320 675 1335 655"]},rennwagen:{name:"Rennwagen",areas:[I(230,200,100),yt(1290,230,95),"M0 1005H1600V1200H0Z",I(740,610,92),"M752 560H824C838 590 838 625 826 652H752Z","M170 830C170 740 230 700 330 695L560 680C620 660 690 650 760 655L900 660C1100 690 1300 750 1450 850C1465 880 1450 910 1420 910H230C190 910 170 880 170 830Z","M90 500H380V575H325L335 700H240L230 575H90Z",K(1310,880,220,54,16),"M620 790H1240C1300 810 1350 835 1385 862H620Z",I(500,790,66),"M900 662C1000 675 1090 700 1170 735L960 740Z",...Qt(865,140,64,335,1130)],ink:["M485 770L505 752V828"]},rennen:{name:"Autorennen",areas:[I(1440,120,75),yt(230,130,60),K(0,290,1600,130),K(0,420,1600,780),"M610 60H630V330H610Z","M630 65C690 40 740 95 800 70V190C740 215 690 160 630 185Z","M1060 60H1080V330H1060Z","M1080 65C1140 40 1190 95 1250 70V190C1190 215 1140 160 1080 185Z",...Bc(430,670,1),...Bc(1110,880,1.05),...Bc(480,1130,1.1)]},polizei:{name:"Polizeiauto",areas:[I(230,200,100),yt(1280,200,90),"M0 1005H1600V1200H0Z",K(660,385,80,60,12),K(745,385,80,60,12),"M170 880C160 770 190 700 310 680L450 650L590 475C610 450 640 435 680 435H920C965 435 1000 450 1030 480L1200 655C1340 670 1430 715 1440 880Z","M530 640L640 500C650 488 665 482 680 482H755V640Z","M800 640V482H915C945 482 970 490 990 510L1120 640Z","M168 770H1425C1436 800 1440 840 1440 880H170C166 840 164 800 168 770Z",Ut(780,715,48),I(1375,740,34,26),I(205,740,22,34),...Qt(880,126,56,440,1170)],ink:["M778 482V860","M830 690H890"]},krankenwagen:{name:"Krankenwagen",areas:[I(220,170,90),yt(1340,220,85),"M0 1005H1600V1200H0Z",K(800,285,130,70,14),"M150 370C150 350 160 340 180 340H980V880H150Z","M980 450H1190C1235 450 1260 470 1280 510L1355 675C1405 690 1425 715 1425 765V880H980Z","M1030 500H1180C1205 500 1220 510 1230 532L1290 665H1030Z",K(150,740,830,60),"M530 420H620V505H705V595H620V680H530V595H445V505H530Z",K(220,420,150,130,16),K(770,420,150,130,16),I(1380,775,26,32),...Qt(885,122,54,400,1180)],ink:["M1030 725H1090"]},bus:{name:"Bus",areas:[I(200,160,85),yt(1290,160,75),"M0 1005H1600V1200H0Z","M130 380C130 330 160 300 210 300H1340C1400 300 1430 330 1440 390L1470 700V880H130Z",K(190,370,190,190,20),K(415,370,190,190,20),K(640,370,190,190,20),K(865,370,190,190,20),K(1100,370,140,470,16),"M1285 370H1385L1412 610H1285Z","M130 640H1100V720H130Z",I(1430,780,26,34),I(150,790,20,34),...Qt(885,122,54,420,930)],ink:["M1170 370V840"]},motorrad:{name:"Motorrad",areas:[I(230,200,100),yt(1330,210,85),"M0 1005H1600V1200H0Z",I(380,850,155),I(1210,850,155),I(380,850,88),I(1210,850,88),"M970 540L1020 520L1240 845L1190 865Z",K(300,860,470,50,22),"M480 690L960 640L900 850L780 930H640L540 850L390 870L370 830Z",I(740,800,82),"M270 640C330 600 440 620 560 660H680L660 730H440C360 730 300 700 270 640Z","M640 660C680 560 830 530 950 570L1000 660L900 730H700Z",I(1050,600,52),"M560 660C520 520 580 400 690 365L790 400C810 490 770 580 690 665Z","M700 430L765 410L880 500L1000 490L1005 540L865 560L715 500Z","M560 640H700L830 740L780 900H850V940H700V900L725 765L570 725Z",I(745,280,102),"M765 230H845C856 265 855 300 842 335H765Z"]},monstertruck:{name:"Monstertruck",areas:[I(210,180,95),yt(1360,190,80),"M0 1005H1600V1200H0Z",K(330,640,900,70,16),"M150 460C150 440 165 430 185 430H590L690 270C700 255 715 250 735 250H960C985 250 1000 260 1015 280L1130 435C1290 445 1420 480 1430 560V660H150Z","M655 430L735 300H825V430Z","M870 430V300H950L1045 430Z","M180 600C300 480 360 600 470 510C520 600 640 480 720 560C800 500 900 520 1040 560C900 590 800 640 700 610C600 650 500 610 420 630C330 610 260 640 180 600Z",I(1390,560,28,34),K(300,330,34,100),...Qt(790,215,96,420,1150)],ink:["M850 450V640","M890 480H940"]},muellauto:{name:"Müllauto",areas:[I(1410,190,90),yt(1130,170,65),"M0 1005H1600V1200H0Z",K(200,810,1180,70,10),"M330 330C330 290 360 270 400 270H980V810H330Z","M330 290L330 810H170L110 730V480L230 330C260 300 290 290 330 290Z",K(395,340,520,70,12),"M150 520L270 480V640H150Z",ts(655,590,100),"M1020 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1020Z","M1070 512H1225C1245 512 1255 522 1265 545L1310 655H1070Z",I(1368,765,25,32),K(1090,420,90,50,12),...Qt(895,112,48,420,680,1215)],ink:["M1070 710H1130"]},gueterzug:{name:"Güterzug",areas:[I(230,180,95),yt(800,210,90),"M0 700C260 560 500 640 800 600S1300 540 1600 640V1000H0Z",K(-20,1000,1640,44),"M0 1044H1600V1200H0Z",I(170,700,72),I(290,680,84),I(410,700,70),...gf(90),K(610,560,110,200,10),K(735,600,110,160,10),K(860,540,110,220,10),...gf(590),"M1340 560H1430L1415 690H1355Z",K(1240,670,260,200,44),K(1090,510,180,370),K(1065,460,230,60,22),K(1125,565,110,110,12),K(1080,855,440,44,10),"M1490 890H1540L1590 985H1500Z",I(1498,750,24,40),...Qt(935,65,28,1170,1300,1430)]},hubschrauber:{name:"Hubschrauber",areas:[I(1400,190,95),yt(1000,120,60),yt(1280,1010,95),yt(300,1050,75),K(420,880,720,40,20),K(560,800,34,90),K(920,800,34,90),K(765,270,44,120),"M620 500L160 440L130 330H210L280 420L700 430Z","M480 600C480 450 620 380 800 380C1000 380 1130 480 1150 640C1160 760 1060 820 900 820H700C560 820 480 730 480 600Z","M880 440C1010 450 1090 530 1100 650H880Z",K(620,470,190,160,24),"M500 690H1140C1120 730 1100 755 1070 775H545C525 750 510 725 500 690Z","M300 230H1275C1295 230 1295 275 1275 275H300C280 275 280 230 300 230Z",I(787,252,40),"M155 330L175 200C185 190 200 195 200 210L190 335L215 470C210 485 195 485 185 475Z",I(180,340,26)]},schildkroete:{name:"Schildkröte",areas:[I(1370,200,105),yt(300,220,85),"M0 1000C300 970 900 1020 1600 985V1200H0Z","M190 830L60 880L200 900Z",K(330,830,150,200,60),K(850,830,150,200,60),"M1000 780C1060 640 1090 520 1220 500C1360 490 1430 580 1410 680C1390 780 1260 800 1190 800C1150 860 1080 900 1000 890Z","M170 860C180 580 380 390 620 390S1060 580 1070 860Z","M140 830H1100C1130 830 1130 910 1100 910H140C110 910 110 830 140 830Z","M530 480H710L780 620L710 760H530L460 620Z","M480 455L500 485L425 620H255C300 540 380 480 480 455Z","M760 455L740 485L815 620H985C940 540 860 480 760 455Z","M425 655L500 790V820H200C205 760 220 700 240 655Z","M815 655L740 790V820H1040C1035 760 1020 700 1000 655Z",K(450,850,160,210,60),K(730,850,160,210,60),I(1280,600,42),I(1210,690,28,20)],ink:["M1290 710C1330 720 1360 710 1385 690","M490 1030V1055M530 1035V1058M570 1030V1055","M770 1030V1055M810 1035V1058M850 1030V1055"],black:[I(1292,602,20)]},pinguin:{name:"Pinguin",areas:[I(270,220,95),"M0 960C300 900 600 980 900 940S1400 910 1600 960V1200H0Z","M1130 940L1240 620L1330 740L1420 560L1560 930Z","M1175 810L1240 620L1310 713L1270 780L1230 750Z",I(650,1085,125,48),I(890,1085,125,48),"M530 560C420 620 350 760 380 880C450 860 530 780 560 700Z","M1010 560C1120 620 1190 760 1160 880C1090 860 1010 780 980 700Z","M770 200C930 200 1010 310 1010 450C1060 560 1080 700 1060 850C1040 1010 930 1080 770 1080S500 1010 480 850C460 700 480 560 530 450C530 310 610 200 770 200Z","M770 560C900 560 970 680 960 830C950 970 880 1040 770 1040S590 970 580 830C570 680 640 560 770 560Z","M770 345C800 270 940 280 940 400C940 490 860 520 770 520S600 490 600 400C600 280 740 270 770 345Z",I(695,385,40,46),I(845,385,40,46),"M700 445H840L770 515Z","M530 510C650 570 890 570 1010 510L1030 590C880 650 660 650 510 590Z","M870 590L960 565L1010 790L910 810Z","M590 260C600 130 680 90 770 90S940 130 950 260Z",K(560,230,420,66,32),I(770,80,48),"M120 1090C200 1000 330 1000 400 1080L460 1030V1150L400 1105C330 1180 200 1175 120 1090Z"],black:[I(702,392,19),I(838,392,19),I(190,1075,12)]},eule:{name:"Eule",areas:[I(1350,230,130),Ut(230,180,55),Ut(480,100,38),Ut(1130,110,34),Ut(1480,520,40),Ut(150,560,36),"M-20 960C400 920 1000 980 1620 930V1030C1000 1070 400 1020 -20 1050Z","M1250 940C1290 820 1400 780 1500 800C1480 900 1390 960 1250 940Z","M150 1040C180 1130 280 1170 380 1140C350 1060 260 1020 150 1040Z","M560 520C400 540 280 700 330 920C450 900 560 820 610 700Z","M1040 520C1200 540 1320 700 1270 920C1150 900 1040 820 990 700Z","M800 270C900 270 980 240 1060 150C1100 260 1080 340 1070 420C1130 600 1100 940 800 960C500 940 470 600 530 420C520 340 500 260 540 150C620 240 700 270 800 270Z","M800 600C920 600 980 700 960 800C940 890 880 930 800 930S660 890 640 800C620 700 680 600 800 600Z",I(670,440,130),I(930,440,130),I(670,440,78),I(930,440,78),"M750 510H850L800 620Z",I(690,960,70,34),I(910,960,70,34)],ink:["M710 700C730 730 770 730 790 700C810 730 850 730 870 700","M700 790C725 820 770 820 795 790C815 820 865 820 890 790"],black:[I(680,445,38),I(920,445,38)]},roboter:{name:"Roboter",areas:[I(230,230,110),Ut(1370,250,95),"M0 1030H1600V1200H0Z",K(785,90,30,130),I(800,85,46),"M500 560H410C350 560 320 600 320 650V790H400V670C400 650 410 640 430 640H500Z",I(360,830,68),"M1100 560H1190C1250 560 1280 600 1280 650V790H1200V670C1200 650 1190 640 1170 640H1100Z",I(1240,830,68),K(610,880,110,160),K(880,880,110,160),K(560,1010,190,80,34),K(850,1010,190,80,34),K(740,460,120,80),K(490,520,620,380,50),K(580,200,440,280,60),I(700,320,62),I(900,320,62),K(690,405,220,42,16),K(560,590,250,170,24),I(900,640,44),I(1010,640,44),ts(955,770,58),K(560,800,250,50,20),K(535,280,46,120,12),K(1019,280,46,120,12)],ink:["M745 405V447M800 405V447M855 405V447","M590 690L640 640L690 710L740 630L780 680"],black:[I(705,325,26),I(895,325,26)]},marienkaefer:{name:"Marienkäfer",areas:["M0 1040C300 960 600 1080 900 1010S1400 980 1600 1040V1200H0Z",I(270,260,70),...yr(6,(e)=>I(...Mr(270,260,105,e),52)),I(270,260,58),I(800,660,300,330),"M620 380C600 230 700 170 800 170S1000 230 980 380C900 330 700 330 620 380Z","M795 345C520 350 430 580 470 760C510 920 680 1000 795 1000Z","M805 345C1080 350 1170 580 1130 760C1090 920 920 1000 805 1000Z",I(650,500,58),I(570,700,58),I(700,850,58),I(950,500,58),I(1030,700,58),I(900,850,58),I(725,265,34,42),I(875,265,34,42)],ink:["M730 180C710 110 660 80 610 80","M870 180C890 110 940 80 990 80","M750 325C775 345 825 345 850 325","M490 540L360 480L310 510M462 700H320L280 740M520 850L400 920L390 970","M1110 540L1240 480L1290 510M1138 700H1280L1320 740M1080 850L1200 920L1210 970"],black:[I(610,80,16),I(990,80,16),I(730,272,15),I(870,272,15)]},krake:{name:"Krake",areas:["M0 1090C300 1040 600 1120 900 1080S1400 1050 1600 1100V1200H0Z",...mf,...mf.map(rx),"M800 150C1020 150 1110 320 1080 510C1065 640 1000 710 800 710S535 640 520 510C490 320 580 150 800 150Z",I(690,430,72,84),I(910,430,72,84),I(620,560,36,24),I(980,560,36,24),I(700,260,38),I(810,225,28),I(900,280,34),I(180,330,44),I(260,200,28),I(1410,300,48),I(1330,170,26),I(1450,160,20)],ink:["M730 580C760 630 840 630 870 580"],black:[I(700,445,32),I(900,445,32)]},fisch:{name:"Fisch",areas:["M0 1040C260 960 460 1090 800 1030S1340 970 1600 1050V1200H0Z","M180 1090C120 960 240 900 180 760C300 880 220 960 270 1090Z","M1390 1090C1330 950 1450 860 1400 700C1530 850 1440 950 1490 1090Z","M1080 600C1220 470 1330 380 1430 350C1390 500 1390 700 1430 850C1330 820 1220 730 1080 600Z","M560 370C640 220 860 190 990 260C950 330 960 390 1000 450Z","M640 820C680 930 800 970 890 930C860 870 870 830 900 780Z","M240 600C360 360 640 310 840 370C980 410 1100 510 1170 600C1100 690 980 790 840 830C640 890 360 840 240 600Z","M800 361C850 520 850 680 800 841L840 830C980 790 1100 690 1170 600C1100 510 980 410 840 370Z","M960 420C1000 540 1000 660 960 780C1050 730 1120 670 1170 600C1120 530 1050 470 960 420Z","M240 600C290 500 360 440 440 400C530 520 530 690 440 800C360 760 290 700 240 600Z","M590 610C660 520 760 540 780 620C760 710 660 720 590 610Z",I(385,545,48),I(190,330,42),I(270,210,30),I(160,130,22),I(1240,180,34),I(1330,100,22)],ink:["M262 640C310 670 350 668 385 640"],black:[I(375,548,20)]},schmetterling:{name:"Schmetterling",areas:["M780 560C700 300 430 90 220 180C60 260 160 600 400 640C560 660 700 620 780 560Z","M820 560C900 300 1170 90 1380 180C1540 260 1440 600 1200 640C1040 660 900 620 820 560Z","M780 610C640 620 380 700 340 880C310 1060 520 1120 640 1020C730 940 780 760 780 610Z","M820 610C960 620 1220 700 1260 880C1290 1060 1080 1120 960 1020C870 940 820 760 820 610Z",I(360,350,105,90,30),I(1240,350,105,90,-30),I(570,470,70,50,35),I(1030,470,70,50,-35),ts(520,880,75),ts(1080,880,75),I(660,740,44),I(940,740,44),"M800 440C860 440 862 560 852 700C842 860 826 980 800 1010C774 980 758 860 748 700C738 560 740 440 800 440Z","M752 600H848L853 700H747Z","M753 800H847L836 890H764Z",I(800,380,88)],ink:["M760 304C740 200 690 140 620 130","M840 304C860 200 910 140 980 130","M762 405C785 435 815 435 838 405"],black:[I(618,130,17),I(982,130,17),I(768,365,12),I(832,365,12)]},katze:{name:"Katze",areas:["M0 1000H1600V1200H0Z","M1060 960C1300 1000 1440 860 1390 690C1360 590 1250 600 1260 690C1275 790 1200 850 1040 820Z","M560 1080C500 880 580 660 800 660S1100 880 1040 1080Z",I(800,930,130,150),"M480 430C440 270 450 150 480 100C580 130 660 200 700 270Z","M1120 430C1160 270 1150 150 1120 100C1020 130 940 200 900 270Z","M520 330C505 250 505 200 515 170C570 195 610 235 635 275Z","M1080 330C1095 250 1095 200 1085 170C1030 195 990 235 965 275Z","M800 220C1010 220 1150 340 1150 490C1150 650 1000 750 800 750S450 650 450 490C450 340 590 220 800 220Z","M750 223C770 290 780 320 800 350C820 320 830 290 850 223Z",I(650,460,62,72),I(950,460,62,72),"M755 555H845C845 595 820 610 800 615C780 610 755 595 755 555Z",I(660,1080,110,62),I(940,1080,110,62),I(250,990,120),"M150 925C220 950 300 1020 330 1080L275 1107C250 1040 190 980 130 985Z"],ink:["M800 615V650C780 690 720 690 700 655M800 650C820 690 880 690 900 655","M600 590L400 560M600 625L410 650M1000 590L1200 560M1000 625L1190 650","M630 1060V1100M690 1060V1100M910 1060V1100M970 1060V1100"],black:[I(655,468,26,44),I(945,468,26,44)]},dino:{name:"Dinosaurier",areas:[I(1330,210,100),"M0 960C300 880 620 940 900 930S1400 880 1600 950V1200H0Z","M560 620L590 480L690 560Z","M680 560L740 410L830 520Z","M820 520L910 390L980 520Z","M970 520L1080 430L1110 570Z","M1100 570L1210 520L1210 660Z",K(620,820,120,250,40),K(980,820,120,250,40),"M330 220C430 190 530 250 530 360C530 500 540 560 600 580C760 480 1000 480 1130 610C1220 700 1330 790 1500 770C1420 900 1240 930 1120 890C960 960 720 960 580 880C430 800 390 660 390 480C300 500 190 470 180 390C170 300 250 240 330 220Z","M610 860C740 930 960 930 1090 860C1020 800 960 780 850 780S690 800 610 860Z",K(500,830,130,260,40),K(860,840,130,250,40),I(720,650,52),I(870,620,60),I(1010,690,48),I(375,310,38),"M170 1130C120 1010 150 930 210 860C270 930 300 1010 250 1130Z"],ink:["M205 415C260 435 310 430 350 405","M210 900V1130","M530 1060V1090M565 1060V1090M600 1060V1090","M890 1060V1090M925 1060V1090M960 1060V1090"],black:[I(368,314,17),I(228,335,8)]},haus:{name:"Haus",areas:[I(1390,200,110),yt(330,220,90),"M0 900C360 820 700 880 1000 860S1420 840 1600 900V1200H0Z",K(1000,230,100,240),K(480,540,700,480),"M400 560L830 200L1260 560Z",I(830,420,62),K(740,720,180,300,20),K(550,640,140,150),K(970,640,140,150),K(225,780,70,260),"M260 380C400 380 440 520 400 600C470 700 400 830 260 830S50 700 120 600C80 520 120 380 260 380Z",I(190,600,34),I(310,540,34),I(290,710,34),"M740 1020H920L1010 1200H650Z",...yr(5,(e)=>I(...Mr(1370,960,48,e),34)),I(1370,960,30)],ink:["M620 640V790M550 715H690M1040 640V790M970 715H1110","M1370 1042V1160M1370 1120C1400 1080 1430 1080 1450 1090C1440 1120 1410 1140 1370 1120"],black:[I(885,870,13)]},auto:{name:"Auto",areas:[I(230,220,100),yt(1150,210,100),"M0 760C260 560 520 720 760 700S1300 560 1600 740V900H0Z",K(0,900,1600,300),K(120,1060,220,40),K(520,1060,220,40),K(920,1060,220,40),K(1320,1060,220,40),"M420 640L560 400C575 375 600 360 640 360H960C1000 360 1020 375 1040 400L1180 640Z","M510 630L620 440H770V630Z","M820 630V440H970L1080 630Z","M240 880C220 740 260 650 400 630H1180C1310 650 1390 700 1390 880Z","M240 880H1390V800H236Z",I(1330,735,40,46),I(275,735,26,42),I(500,890,130),I(1130,890,130),Ut(500,890,78),Ut(1130,890,78),Ut(700,725,52)],ink:["M795 640V800","M850 700H910"]},rakete:{name:"Rakete",areas:[I(280,290,150),I(230,240,34),I(340,330,44),I(250,370,24),I(1330,850,130),"M1130 905C1090 870 1180 820 1330 790S1590 770 1560 820S1480 890 1330 920S1160 940 1130 905Z",Ut(1240,230,80),Ut(1450,440,48),Ut(200,720,56),Ut(420,1010,70),Ut(1130,1080,44),Ut(560,140,40),"M700 940C640 1040 720 1090 800 1180C880 1090 960 1040 900 940Z","M745 940C720 1000 760 1040 800 1090C840 1040 880 1000 855 940Z","M640 640C520 700 480 820 490 960L680 890Z","M960 640C1080 700 1120 820 1110 960L920 890Z","M800 90C960 230 1000 420 980 620C970 740 940 850 900 930H700C660 850 630 740 620 620C600 420 640 230 800 90Z","M800 90C880 160 930 245 957 330H643C670 245 720 160 800 90Z",I(800,480,95),I(800,480,62),"M622 660H978C972 710 962 750 950 790H650C638 750 628 710 622 660Z"],ink:["M800 830V930"]},boot:{name:"Segelboot",areas:[I(240,230,115),yt(1280,250,95),"M770 150V760H730V150Z","M790 180C1010 330 1130 520 1160 740H790Z","M710 270C560 400 460 560 430 740H710Z","M790 560H1109C1130 610 1150 670 1160 740H790Z","M750 60L890 110L750 160Z","M300 790H1290C1250 930 1160 1010 1080 1040H500C410 1010 330 930 300 790Z","M300 790H1290C1280 825 1268 855 1254 880H334C318 855 308 825 300 790Z",I(560,955,40),I(790,955,40),I(1020,955,40),"M0 980C130 920 200 920 320 980S520 1040 640 980S840 920 960 980S1160 1040 1280 980S1480 920 1600 980V1200H0Z","M0 1100C130 1050 200 1050 320 1100S520 1150 640 1100S840 1050 960 1100S1160 1150 1280 1100S1480 1050 1600 1100V1200H0Z"],ink:["M1240 520C1280 470 1320 470 1350 510C1380 470 1420 470 1460 520"]},blume:{name:"Blume",areas:["M0 1030C300 950 700 1010 1000 990S1400 960 1600 1030V1200H0Z","M780 640H820C830 800 830 950 825 1080H775C770 950 770 800 780 640Z","M780 930C660 760 480 760 380 800C440 940 620 1010 780 930Z","M820 860C940 690 1120 690 1220 730C1160 870 980 940 820 860Z",...yr(8,(e)=>I(...Mr(800,400,205,e),125,82,e)),I(800,400,125),"M210 1090C190 980 200 900 230 850H260C250 920 250 1000 260 1090Z","M120 700C160 720 190 710 235 640C280 710 310 720 350 700C370 830 320 880 235 880S100 830 120 700Z",I(1370,560,92,60,-20),I(1350,490,70,42,60),I(1290,580,46),"M1370 505L1420 525L1405 620L1350 615Z"],ink:["M770 920C650 850 540 820 450 820","M830 850C950 780 1060 750 1150 750","M765 430C785 455 815 455 835 430","M1262 545C1240 510 1220 505 1200 510M1285 535C1275 500 1260 485 1240 480"],black:[I(762,385,13),I(838,385,13),I(1278,575,8)]},eis:{name:"Eisbecher",areas:[I(300,300,90),...yr(8,(e)=>I(...Mr(300,300,150,e),44,22,e)),"M1010 60L1080 85L960 480L890 460Z",I(610,440,175),I(970,440,175),I(790,300,185),"M605 300C610 150 700 100 790 100S970 150 975 300C955 350 915 350 900 305C885 380 825 380 805 315C785 370 725 370 710 310C690 350 625 350 605 300Z",I(790,85,58),"M400 520H1180C1160 740 1020 850 790 850S420 740 400 520Z","M370 480H1210V560H370Z","M750 845H830V1010H750Z","M560 1090C580 1020 690 1000 790 1000S1000 1020 1020 1090Z",ts(790,690,70),I(600,660,34),I(980,660,34),K(0,1090,1600,110),"M1240 1090C1230 1000 1290 950 1370 950S1510 1000 1500 1090Z","M1240 1020C1210 930 1300 860 1370 860S1530 930 1500 1020C1470 1050 1440 1050 1420 1020C1400 1050 1340 1050 1320 1020C1300 1050 1270 1050 1240 1020Z",I(1370,840,34)],ink:["M795 32C800 0 830 -10 860 -10"]},schneemann:{name:"Schneemann",areas:["M0 940C300 860 600 930 900 910S1350 880 1600 940V1200H0Z",K(1290,900,70,150),"M1325 480L1530 920H1120Z","M1325 330L1490 680H1160Z","M1325 200L1440 450H1210Z",Ut(1325,190,56),I(700,910,245,225),I(700,600,180,165),I(700,370,135),"M560 470C650 520 750 520 840 470L860 540C750 590 650 590 540 540Z","M780 545L870 520L920 720L830 740Z","M590 110H810V270H590Z","M590 215H810V270H590Z",K(520,260,360,48,20),"M700 370L870 405L700 425Z",I(700,640,22),I(700,720,22),I(700,850,26),I(700,960,26),K(130,850,190,190),"M205 850H245V1040H205Z","M225 850C160 850 130 790 170 770S225 810 225 850C225 810 240 750 280 770S290 850 225 850Z"],ink:["M545 560L350 420M430 478L410 390M430 478L340 480","M865 560L1060 430M975 487L1000 400M975 487L1065 495","M640 440C670 475 730 475 750 450"],black:[I(652,350,15),I(748,350,15)]},formen:{name:"Formen",areas:[I(300,310,200),I(300,310,125),I(300,310,55),K(600,110,400,400,40),K(700,210,200,200,24),Ut(1300,320,230),Ut(1300,325,105),"M300 640L530 1060H70Z","M300 800L400 990H200Z",ts(800,860,210),ts(800,850,95),...yr(6,(e)=>I(...Mr(1300,860,135,e),85)),I(1300,860,70)]}};var Gc=je/2-1005,ox=0.33,_f=5600,zc=2050,kc=520;function Hc(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"));let s=new Ps(i);return s.colorSpace=Ls,s.anisotropy=8,s}var zt=(e,t,n,i,s,r)=>{e.fillStyle=t,e.fillRect(n,i,s,r)},lx={road(e){zt(e,"#50545e",0,0,256,256),zt(e,"#f4f1e8",10,0,8,256),zt(e,"#f4f1e8",238,0,8,256),zt(e,"#f4f1e8",124,50,8,156)},race(e){zt(e,"#474b55",0,0,256,256);for(let t of[0,238])for(let n=0;n<4;n++)zt(e,n%2?"#f7f4ec":"#d8322c",t,n*64,18,64);for(let t of[88,164])zt(e,"#c9ccd2",t,70,4,116)},dirt(e){zt(e,"#b98a5a",0,0,256,256),zt(e,"#a27547",40,0,52,256),zt(e,"#a27547",164,0,52,256);for(let t=0;t<40;t++)zt(e,t%2?"#cda274":"#94683d",t*71%250,t*113%250,6,6)},rail(e){zt(e,"#a89c8e",0,0,256,256);for(let t=0;t<60;t++)zt(e,t%2?"#bdb2a5":"#8f8478",t*71%250,t*113%250,8,8);for(let t=0;t<4;t++)zt(e,"#7a5233",14,16+t*64,228,30);for(let t of[52,192])zt(e,"#59606b",t,0,12,256),zt(e,"#dfe4ea",t+3,0,5,256)}};class Vc{track;group=new nn;grow=[];fade=[];constructor(e,t,n,i){this.track=e;this.group.position.y=Gc,this.ground(n,i);let s=t==="rail"?e.width*0.68:e.width,r=Math.max(1,Math.round(e.len/s)),a=Hc(256,256,lx[t]);a.wrapS=a.wrapT=da,this.layer(new Mt(this.ribbon(s,r),new cn({map:a,side:sn,specular:526344})),2);let o=this.sides(s);if(o)this.layer(new Mt(o,new cn({color:e.bank?10254930:12173000,side:sn,specular:0})),1);if(t==="race")this.line(s);if(!e.bank)this.pillars(s);this.trees(s),this.group.traverse((l)=>{l.frustumCulled=!1})}layer(e,t){let n=e.material;n.transparent=!0,e.renderOrder=t-10,this.fade.push(n),this.group.add(e)}ground(e,[t,n,i,s]){let r=Hc(i,s,(o)=>{o.drawImage(e,t,n,i,s,0,0,i,s);let l=o.getImageData(0,0,i,s).data,c=0,h=0;for(let u=0;u<l.length;u+=164)if(h++,Math.min(l[u],l[u+1],l[u+2])>238)c++;if(c>h*0.75)o.globalCompositeOperation="multiply",zt(o,"#a9d67c",0,0,i,s)});r.wrapS=r.wrapT=pa,r.repeat.set(_f/i,(zc+kc)/s/1.4);let a=new Mt(new wi(_f,zc+kc),new cn({map:r,specular:0}));a.rotation.x=-Math.PI/2,a.position.z=(kc-zc)/2,this.layer(a,0)}edges(e){let t=this.track.points,n=t.length-1;return t.map((i,s)=>{let r=t[s<n?s+1:this.track.loop?1:n],a=t[s>0?s-1:this.track.loop?n-1:0],o=r.x-a.x,l=r.z-a.z,c=Math.hypot(o,l)*2/e;return{l:[i.x+l/c,i.z-o/c],r:[i.x-l/c,i.z+o/c],h:i.h+2}})}ribbon(e,t){let n=[],i=[],s=[],r=[],a=this.edges(e);return a.forEach(({l:o,r:l,h:c},h)=>{if(n.push(o[0],c,o[1],l[0],c,l[1]),i.push(0,h/(a.length-1)*t,1,h/(a.length-1)*t),s.push(0,1,0,0,1,0),h){let u=h*2;r.push(u-2,u-1,u,u-1,u+1,u)}}),xf(n,s,r,i)}sides(e){let t=[],n=[],i=[],s=this.edges(e),{bank:r}=this.track;for(let a of["l","r"])s.forEach((o,l)=>{let c=s[l+1];if(!c||Math.max(o.h,c.h)<5)return;let h=t.length/3,u=(d)=>r?0:Math.max(0,d-34);t.push(o[a][0],o.h-1,o[a][1],c[a][0],c.h-1,c[a][1],o[a][0],u(o.h),o[a][1],c[a][0],u(c.h),c[a][1]);for(let d=0;d<4;d++)n.push(0,0.3,0.95);i.push(h,h+2,h+1,h+1,h+2,h+3)});return t.length?xf(t,n,i):null}line(e){let t=Hc(256,64,(r)=>{for(let a=0;a<32;a++)zt(r,(a+(a>>4))%2?"#1d1f25":"#ffffff",a%16*16,(a>>4)*32,16,32)}),n=this.track.pose(this.track.start+330,40),i=new Mt(new wi(e*0.86,e*0.2),new cn({map:t,specular:0})),s=new nn;i.rotation.set(-Math.PI/2,0,Math.PI/2),this.layer(i,3),s.position.set(n.x,n.h+5,n.z),s.rotation.y=n.yaw,s.add(i),this.group.add(s)}pillars(e){let{points:t}=this.track,n=t.filter((i)=>i.h>90);for(let i=8;i<n.length;i+=14){let s=n[i];if(t.some((l)=>l.h<20&&Math.hypot(l.x-s.x,l.z-s.z)<e*0.78))continue;let r=new nn,a=new Mt(new bi(34,s.h-30,e*0.6),new cn({color:10725813}));a.position.y=(s.h-30)/2,r.add(a),r.position.set(s.x,0,s.z);let o=this.track.pose(t.indexOf(s)/(t.length-1)*this.track.len,40);r.rotation.y=o.yaw,this.grow.push(r),this.group.add(r)}}trees(e){let t=new dr(1,1,9),n=new Ds(1,1,1,7),i=new cn({color:9067060}),s=[3119692,5747007,2064984].map((r)=>new cn({color:r,specular:0}));for(let r=0;r<46;r++){let a=(r*0.618034%1-0.5)*3900,o=-230-r*0.754878%1*1700,l=130+r*37%90;if(this.track.points.some((u)=>Math.hypot(u.x-a,u.z-o)<e/2+95||u.z<o&&o-u.z<230&&Math.abs(u.x-a)<60))continue;let c=new nn,h=(u,d,f,_,M)=>{let g=new Mt(u,d);g.scale.set(f,_,f),g.position.y=M,c.add(g)};h(n,i,l*0.08,l*0.4,l*0.2),h(t,s[r%3],l*0.36,l*0.65,l*0.6),h(t,s[r%3],l*0.26,l*0.5,l*0.92),c.position.set(a,0,o),this.grow.push(c),this.group.add(c)}}frame(e,t){this.group.rotation.x=ox*e;for(let n of this.fade)n.opacity=Math.min(1,e*1.6);this.grow.forEach((n,i)=>{if(n.scale.setScalar(Math.max(0.001,e)),n.children.length>1)n.rotation.z=0.03*Math.sin(t*1.6+i)})}}function xf(e,t,n,i){let s=new Wt;if(s.setAttribute("position",new bt(new Float32Array(e),3)),s.setAttribute("normal",new bt(new Float32Array(t),3)),i)s.setAttribute("uv",new bt(new Float32Array(i),2));return s.setIndex(n),s}function vf(e,t){let n=new Mt(new ur(1,28),new hr({color:1053466,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.scale.set(e,t,1),n.position.y=4,n.renderOrder=-5,n}var Ri="#fffdf7",lt=192,Zc=30,cx=(e)=>[1,3,5].map((t)=>parseInt(e.slice(t,t+2),16)),Wc=(e,t,n)=>`rgb(${e.map((i)=>Math.round(i+(t-i)*n)).join()})`;function hx(e){let t=(n)=>{let i=(n+e*12/Zc)%12;return Math.round(255*(0.55-0.43*Math.max(-1,Math.min(i-3,9-i,1))))};return[t(0),t(8),t(4)]}function Xc(e,t,n,i){for(let s of[-lt,0,lt])for(let r of[-lt,0,lt])e.save(),e.translate(t+s,n+r),i(),e.restore()}function ux(e,t){let n=document.createElement("canvas");n.width=n.height=lt;let i=n.getContext("2d"),s=Wc(t,255,0.5),r=Wc(t,0,0.24),a=Wc(t,0,0),o=20+e,l=()=>(o=o*16807%2147483647)/2147483647;if(i.fillStyle=a,e!==1)i.fillRect(0,0,lt,lt);i.lineCap="round";let c=(h,u)=>{let d=lt/h;for(let f=0;f<h*h;f++){let _=Math.floor(f/h);Xc(i,(f%h+(_%2?0.75:0.25))*d,(_+0.5)*d,()=>u(f))}};switch(e){case 1:for(let h=0;h<lt;h+=3)for(let u=0;u<lt;u+=3)if(l()<0.78)i.fillStyle=l()<0.25?r:a,i.fillRect(u,h,3,3);break;case 2:for(let h=0;h<620;h++){i.fillStyle=["#fff",s,r][Math.floor(l()*3)];let u=l()*lt,d=l()*lt,f=2+l()*4,_=l()*3;Xc(i,u,d,()=>{i.rotate(_),i.fillRect(-f/2,-f/2,f,f)})}break;case 3:i.fillStyle=s,c(4,()=>{i.beginPath(),i.arc(0,0,13,0,7),i.fill()});break;case 4:i.strokeStyle=s,i.lineWidth=17,i.lineCap="butt";for(let h=-lt;h<=lt*2;h+=lt/4)i.beginPath(),i.moveTo(h-20,-20),i.lineTo(h+lt+20,lt+20),i.stroke();break;case 5:i.fillStyle=s,c(4,()=>{i.beginPath();for(let h=0;h<10;h++){let u=-Math.PI/2+h*Math.PI/5,d=h%2?8:18;i.lineTo(Math.cos(u)*d,Math.sin(u)*d)}i.fill()});break;case 6:i.fillStyle=s,c(4,()=>{i.beginPath(),i.moveTo(0,15),i.bezierCurveTo(-27,-3,-14,-20,0,-7),i.bezierCurveTo(14,-20,27,-3,0,15),i.fill()});break;case 7:{let h=lt/6;for(let u=0;u<36;u++)if((u+Math.floor(u/6))%2)i.fillStyle=s,i.fillRect(u%6*h,Math.floor(u/6)*h,h,h);break}case 8:i.strokeStyle=s,i.lineWidth=11;for(let h=0;h<=lt;h+=lt/4){i.beginPath();for(let u=-12;u<=lt+12;u+=4)i.lineTo(u,h+Math.sin(u/lt*Math.PI*4)*11);i.stroke()}break;case 9:i.lineWidth=3;for(let h=0;h<520;h++){i.strokeStyle=[s,r,a][h%3];let u=l()*lt,d=l()*lt,f=l()*12-6;Xc(i,u,d,()=>{i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(f/3,12,f,22),i.stroke()})}break;case 10:{let h=lt/6,u=lt/3;i.fillStyle=s;for(let d=0;d<6;d++){i.fillRect(0,d*h,lt,5);for(let f=0;f<3;f++)i.fillRect(f*u+(d%2?u/2:0),d*h,5,h)}break}case 11:{let h=lt/4;i.lineWidth=5,i.strokeStyle=s;for(let u=9;u>=-1;u--)for(let d=-1;d<=4;d++)i.beginPath(),i.arc((d+(u&1?1:0.5))*h,u*h/2,h/2,0,Math.PI),i.fillStyle=u&1?a:r,i.fill(),i.stroke();break}}return n}var yf=new Map;function qc(e,t,n=0){let i=`${e}/${t}/${t===dn?n:0}`,s=yf.get(i);if(!s)yf.set(i,s=ux(e,t===dn?hx(n):cx(mi[t])));return s}var Mf=new Map;function Sf(e,t,n,i=0){if(t===Rn)return Ri;let s=`${t}/${n}/${n===dn?i:0}`,r=Mf.get(s);if(!r)Mf.set(s,r=e.createPattern(qc(t,n,i),"repeat"));return r}var dx=640,fx=12;class ns{name;size;loop;bank;points;len;start;width;constructor(e,t,n,i,s=!0,r=[0,0]){this.name=e;this.size=t;this.loop=n;this.bank=s;let a=new Pa(i.map(([h,u,d])=>new z(h,d??0,u)),n);a.arcLengthDivisions=2000,this.len=a.getLength();let o=Math.round(this.len/fx);this.points=a.getSpacedPoints(o).map((h)=>({x:h.x,h:Math.max(0,h.y),z:h.z})),this.width=dx*t;let l=0,c=1/0;for(let h=0;h<o;h++){let u=this.points[h],d=Math.hypot(u.x-r[0],u.z-r[1]);if(d<c&&this.points[h+1].x>u.x)c=d,l=h}this.start=l*this.len/o}at(e){let t=this.points.length-1,n=(this.loop?(e%this.len+this.len)%this.len:e)/this.len*t,i=Math.max(0,Math.min(t-1,Math.floor(n))),s=this.points[i],r=this.points[i+1],a=n-i;return{x:s.x+(r.x-s.x)*a,h:s.h+(r.h-s.h)*a,z:s.z+(r.z-s.z)*a}}pose(e,t,n=0){let i=this.loop?e:(e%this.len+this.len)%this.len,s=this.at(i-t/2),r=this.at(i+t/2),a=this.at(i),o=r.x-s.x,l=r.z-s.z,c=Math.hypot(o,l),h=Math.atan2((r.x-a.x)*(a.z-s.z)-(r.z-a.z)*(a.x-s.x),(r.x-a.x)*(a.x-s.x)+(r.z-a.z)*(a.z-s.z));return{x:(s.x+r.x)/4+a.x/2-l/c*n,h:(s.h+r.h)/2,z:(s.z+r.z)/4+a.z/2+o/c*n,yaw:Math.atan2(-l,o),pitch:Math.atan2(r.h-s.h,c),bend:h/(t/2)}}}var bf=(e,t)=>Array.from({length:e},(n,i)=>t(i*2*Math.PI/e)),{sin:is,cos:Fs,abs:Yc,PI:Sr}=Math,wf=(e,t,n,i)=>Array.from({length:9},(s,r)=>[e+i*n*is(r*Sr/8),t-n*Fs(r*Sr/8)]),no=[new ns("Rundkurs",0.5,!0,bf(24,(e)=>[800*Math.sign(is(e))*Yc(is(e))**0.8,-640+540*Math.sign(Fs(e))*Yc(Fs(e))**0.8])),new ns("S-Kurve",0.52,!1,[[-1700,-500],[-1100,-560],[-650,-250],[-150,-130],[350,-420],[700,-900],[1200,-1000],[1800,-850]]),new ns("Acht mit Brücke",0.42,!0,bf(40,(e)=>{let t=Yc(e-Sr);return[870*is(e),-560-410*is(2*e),t<1.2?168*(1+Fs(t/1.2*Sr)):0]}),!1,[-400,-210]),new ns("Serpentinen",0.43,!1,[[-1900,-1650],[-1200,-1650],[-300,-1650],[300,-1650],...wf(620,-1265,385,1),[200,-880],[-200,-880],...wf(-560,-495,385,-1),[-150,-110],[500,-110],[1000,-110],[1500,-110]]),new ns("Hügel",0.52,!1,Array.from({length:17},(e,t)=>{let n=-1600+t*200,i=Math.max(-1,Math.min(1,n/1000));return[n,-420-160*Fs(n/700),125*(1+Fs(i*Sr))]})),new ns("Weite Kurve",0.6,!1,[[-2000,-1500],[-1600,-1080],[-1050,-620],[-500,-300],[0,-170],[500,-230],[1050,-520],[1600,-960],[2050,-1450]])],px=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function mx(e,t,n){if(t.work){let s=e.len/t.speed,r=t.work+s,a=n%r;return{dist:(Math.floor(n/r)+px((a-t.work)/s))*e.len,job:Math.min(a,t.work)}}let i=n<1.4?n*n/2.8:n-0.7;return{dist:t.speed*i+(t.chase===void 0?0:130*(is(n*0.8+t.chase)-is(t.chase))*Math.min(1,n/3)),job:0}}function Ef(e,t,n,i,s,r){let a=t.size*(n.size??1),{dist:o,job:l}=mx(t,n,i),c=t.pose(t.start+r.x*a+o,n.base*a,n.surface==="rail"?0:(n.lane??1)*t.width/4);return e.rotation.order="YZX",e.position.set(r.x+s*(c.x-r.x),r.y+s*(c.h+4-r.y),s*c.z),e.rotation.set(-s*(n.lean??0)*Math.max(-0.0022,Math.min(0.0022,c.bend))*300,s*c.yaw,s*c.pitch),e.scale.setScalar(1+s*(a-1)),{way:o/a,job:l}}var rt=6,Tf=35,$c=9,Af="#2f2c36",Ce=Math.ceil(Qe/rt),st=Math.ceil(je/rt),gx=30,_x=14;function Ii(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n.getContext("2d",{willReadFrequently:e<=Ce})}function Os(e){let t=Ii(Ce,st),n=new Uint8Array(Ce*st);t.scale(1/rt,1/rt),e(t);let i=t.getImageData(0,0,Ce,st).data,s=Ce,r=st,a=0,o=0;for(let l=0;l<n.length;l++)if(n[l]=i[l*4+3]){let c=l%Ce,h=(l-c)/Ce;if(c<s)s=c;if(c>a)a=c;if(h<r)r=h;o=h}return{alpha:n,x:s,y:r,w:a-s+1,h:o-r+1}}function Cf(e,t,n,i,s,r){let a=new Uint8Array(i*s),o=[],l=new Float32Array(i*s),c=0.000001;for(let u=1;u<s-1;u++)for(let d=1;d<i-1;d++){let f=d+t,_=u+n;if(f>=0&&_>=0&&f<Ce&&_<st&&e[_*Ce+f]>127)a[u*i+d]=1,o.push(u*i+d)}let h=Int32Array.from(o);for(let u=0;u<260;u++)for(let d=0;d<h.length;d++){let f=h[d];l[f]+=1.9*((l[f-1]+l[f+1]+l[f-i]+l[f+i]+1)/4-l[f])}for(let u of l)if(u>c)c=u;for(let u=0;u<l.length;u++)l[u]=Math.pow(Math.max(0,l[u])/c,0.62)*r;for(let u=0;u<3;u++){let d=l;l=d.slice();for(let f=1;f<s-1;f++)for(let _=1;_<i-1;_++){let M=f*i+_;if(a[M])l[M]=(d[M]*4+d[M-1]+d[M+1]+d[M-i]+d[M+i])/8}}return l}var xx=(e)=>[(e.x+e.w/2)*rt,(e.y+e.h/2)*rt];function vx(e,t,[n,i],s){let r=t.x-3,a=t.y-3,o=t.w+6,l=t.h+6,c=Ii(o*rt,l*rt);if(c.translate(-r*rt,-a*rt),e.shape.paint(c,$c),c.globalCompositeOperation="source-in",c.drawImage(s,0,0),e.shape.rim)c.globalCompositeOperation="darken",e.shape.rim(c),c.globalCompositeOperation="destination-in",e.shape.paint(c,$c);if(e.shape.under)c.globalCompositeOperation="source-atop",c.fillStyle=e.shape.dark?Af:Rf(e.shape,s),e.shape.under(c);if(e.shape.trim)c.globalCompositeOperation="source-atop",c.strokeStyle=Rf(e.shape,s),e.shape.trim(c);if(e.shape.cut)c.globalCompositeOperation=e.walls?"source-atop":"destination-out",c.fillStyle=Af,e.shape.cut(c);let h=new nn,u=new nn;u.add(h),u.userData.side=1;let d={group:u,body:h,at:{x:0,y:0},z:e.z,move:e.move,time:{value:0},bend:{value:0},wave:e.wave},f=new Ps(c.canvas);f.colorSpace=Ls,f.anisotropy=4;let _=new cn({map:f,alphaTest:0.5,specular:e.walls?1118481:2763306,shininess:35});if(e.walls)return h.add(new Mt(yx(r*rt-n,i-a*rt,o*rt,l*rt,e.depth),_),Mx(e.walls,e.depth,n,i,s)),d;let M=Cf(Os(e.shape.flat).alpha,r,a,o,l,Math.min(e.depth,20)),g=Cf(Os(e.shape.solid).alpha,r,a,o,l,e.depth),p=o*l,b=new Float32Array(p*6),E=new Float32Array(p*4),S=[];for(let R=0;R<l;R++)for(let N=0;N<o;N++){let L=R*o+N,O=Math.max(M[L],g[L]);for(let[U,F]of[[L,1],[L+p,-1]])b.set([(r+N+0.5)*rt-n,i-(a+R+0.5)*rt,O*F],U*3),E.set([(N+0.5)/o,1-(R+0.5)/l],U*2)}let T=(R,N)=>{for(let L=N-1;L<=N+2;L++)for(let O=R-1;O<=R+2;O++)if(O>=0&&L>=0&&O<Ce&&L<st&&t.alpha[L*Ce+O])return!0;return!1};for(let R=0;R<l-1;R++)for(let N=0;N<o-1;N++)if(T(N+r,R+a)){let L=R*o+N,O=L+1,U=L+o,F=U+1;S.push(L,U,O,O,U,F,L+p,O+p,U+p,O+p,F+p,U+p)}let A=new Wt;A.setAttribute("position",new bt(b,3)),A.setAttribute("uv",new bt(E,2)),A.setIndex(S),A.computeVertexNormals();let{time:m,bend:y}=d;return _.onBeforeCompile=(R)=>{R.uniforms.time=m,R.uniforms.bend=y,R.vertexShader=`uniform float time, bend;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z += bend * uv.x * uv.x * sin(time * 6.0 - uv.x * 4.0);`)},h.add(new Mt(A,_)),d}function yx(e,t,n,i,s){let r=new Wt,a=(o)=>[e,t,o,e+n,t,o,e,t-i,o,e+n,t-i,o];return r.setAttribute("position",new bt(new Float32Array([...a(s),...a(-s)]),3)),r.setAttribute("normal",new bt(new Float32Array([...Array(4).fill([0,0,1]),...Array(4).fill([0,0,-1])].flat()),3)),r.setAttribute("uv",new bt(new Float32Array([0,1,1,1,0,0,1,0,0,1,1,1,0,0,1,0]),2)),r.setIndex([0,2,1,1,2,3,4,5,6,5,7,6]),r}var If=(e)=>Math.abs(e[0]-38)+Math.abs(e[1]-34)+Math.abs(e[2]-43)<26,io=null;function Lf(e){if(io?.picture!==e){let t=Ii(Ce,st);t.drawImage(e,0,0,Qe/rt,je/rt),io={picture:e,px:e.getContext("2d").getImageData(0,0,Qe,je).data,coarse:t.getImageData(0,0,Ce,st).data}}return io}function Rf(e,t){let n=Os(e.flat).alpha,i=e.under?Os(e.under).alpha:null,{coarse:s}=Lf(t),r=new Map;for(let o=0;o<n.length;o++)if(n[o]>200&&!i?.[o]){let l=[s[o*4],s[o*4+1],s[o*4+2]];if(If(l))continue;let c=l[0]>>5<<6|l[1]>>5<<3|l[2]>>5,h=r.get(c);if(h)h.n++;else r.set(c,{n:1,c:l})}let a=[...r.values()].sort((o,l)=>l.n-o.n)[0];return a?`rgb(${a.c.join()})`:Ri}function Mx(e,t,n,i,s){let r=[],a=[],o=[],l=Lf(s).px,c=(d,f,_,M)=>{let g=[255,253,247];for(let p of[13,20,28,38]){let b=Math.round(d+_*p),E=Math.round(f+M*p);if(b<0||E<0||b>=Qe||E>=je)break;let S=(E*Qe+b)*4;if(g=[l[S],l[S+1],l[S+2]],!If(g))break}return g.map((p)=>{let b=p/255;return b<=0.04045?b/12.92:((b+0.055)/1.055)**2.4})};for(let d of e){let f=document.createElementNS("http://www.w3.org/2000/svg","path");f.setAttribute("d",d);let _=f.getTotalLength(),M=Math.max(8,Math.round(_/12)),g=Array.from({length:M},(E,S)=>f.getPointAtLength(S*_/M)),p=0;g.forEach((E,S)=>{let T=g[(S+1)%M];p+=E.x*T.y-T.x*E.y});let b=p>0?1:-1;g.forEach((E,S)=>{let T=g[(S+1)%M],A=Math.hypot(T.x-E.x,T.y-E.y);if(A<0.01)return;let m=-(T.y-E.y)/A*b,y=(T.x-E.x)/A*b,R=c((E.x+T.x)/2,(E.y+T.y)/2,m,y),N=3,L=E.x-m*N-n,O=i-E.y+y*N,U=T.x-m*N-n,F=i-T.y+y*N;r.push(L,O,t,L,O,-t,U,F,t,U,F,t,L,O,-t,U,F,-t);for(let Z=0;Z<6;Z++)a.push(-m,y,0),o.push(...R)})}let h=new Wt;h.setAttribute("position",new bt(new Float32Array(r),3)),h.setAttribute("normal",new bt(new Float32Array(a),3)),h.setAttribute("color",new bt(new Float32Array(o),3));let u=new cn({vertexColors:!0,side:sn,specular:1118481});return u.onBeforeCompile=(d)=>{d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},new Mt(h,u)}var Pf=5;function Sx(e,t,n,i){let s=(t*0.7+i/Pf)%1;e.position.set(e.userData.x-s*130,e.userData.y+s*120,0),e.scale.setScalar(Math.max(0.001,n*Math.min(1,t)*52*Math.sin(Math.PI*Math.sqrt(s))))}function bx(e,t,n,i,s,r){let a=new nn,o=n.map((p)=>Os((b)=>p.shape.paint(b,$c))),[l,c]=e??xx(o[0]),h=[],u=[],d=[];n.forEach((p,b)=>{let E=u[b]=p.at??[l,c],S=p.on===void 0?null:d[p.on],[T,A]=p.on===void 0?[l,c]:u[p.on],m=d[b]=vx(p,o[b],E,i);if(m.at={x:E[0]-T,y:A-E[1]},(S?.group??a).add(m.group),h.push(m),!p.pair)return;let y=m.group.clone();y.userData={side:-1},(S?.group??a).add(y),h.push({...m,group:y,body:y.children[0],z:-m.z})});let f=Math.min(...o.map((p)=>p.y)),_=Math.max(...o.map((p)=>p.y+p.h));a.userData.mid=c-(f+_)/2*rt;let M=s?Array.from({length:Pf},()=>{let p=new Mt(new fr(1,14,10),new cn({color:14673128}));return p.userData={x:s[0]-l,y:c-s[1]},p}):[];if(M.length)a.add(...M);let g=r&&vf((Math.max(...o.map((p)=>p.x+p.w))-Math.min(...o.map((p)=>p.x)))*rt*0.5,Math.max(...n.map((p)=>p.depth+Math.abs(p.z)))*1.15);if(g)a.add(g);return a.traverse((p)=>{p.frustumCulled=!1}),{group:a,home:{x:l-Qe/2,y:je/2-c-(r?Gc:0)},move:t,bits:h,puffs:M,drive:r,shade:g}}function wx(e,t){let n=di[e],i=(s,r=[])=>r.map((a)=>new Path2D(s[a]));return t.parts.map((s)=>{let r=i(n.areas,s.areas),a=i(n.areas,s.solid??s.areas),o=i(n.ink,s.ink),l=i(n.black,s.black),c=i(n.areas,s.cut),h=i(n.areas,s.under),u=(_,M)=>{_.fillStyle=Ri;for(let g of M)_.fill(g)},d={paint(_,M){u(_,[...r,...l]),_.strokeStyle=Ri,_.lineWidth=M,_.lineJoin=_.lineCap="round";for(let g of[...r,...o])_.stroke(g)},flat:(_)=>u(_,r),solid:(_)=>u(_,a)},f=(_,M)=>{_.strokeStyle=_.fillStyle,_.lineWidth=13;for(let g of M)_.fill(g),_.stroke(g)};if(c.length)d.cut=s.box?(_)=>f(_,c):(_)=>u(_,c);if(h.length)d.under=(_)=>f(_,h);if(d.dark=s.dark,s.bare)d.trim=(_)=>{_.lineWidth=26,_.stroke(r[0])};return{shape:d,depth:s.depth,z:s.z??0,at:s.at,wave:s.wave??0,move:s.move,pair:s.pair,on:s.on,walls:s.box?s.areas.map((_)=>n.areas[_]):void 0}})}function Ex(e){let t=Ii(Ce,st),n=[1,3,5].map((l)=>parseInt(Ri.slice(l,l+2),16));t.drawImage(e,0,0,Qe/rt,je/rt);let i=t.getImageData(0,0,Ce,st).data,s=new Uint8Array(Ce*st),r=(l)=>i[l*4+3]>127?n.reduce((c,h,u)=>c+Math.abs(i[l*4+u]-h),0):0,a=(l)=>r(l)>45;for(let l=0;l<st;l++)for(let c=0;c<Ce;c++)if(a(l*Ce+c))for(let h=Math.max(0,l-1);h<=Math.min(st-1,l+1);h++)for(let u=Math.max(0,c-1);u<=Math.min(Ce-1,c+1);u++)s[h*Ce+u]=1;let o=[];for(let l=0;l<s.length;l++)if(s[l]){let c=[l];s[l]=0;for(let h=0;h<c.length;h++){let u=c[h],d=u%Ce;for(let f of[d>0?u-1:-1,d<Ce-1?u+1:-1,u-Ce,u+Ce])if(f>=0&&f<s.length&&s[f])s[f]=0,c.push(f)}if(c.length>=gx)o.push(c)}return o.sort((l,c)=>c.length-l.length).slice(0,_x).map((l)=>{let c=new Uint8Array(Ce*st);for(let p of l)c[p]=1;let h=new Uint8Array(Ce*st);for(let p of l){let b=p%Ce,E=(p-b)/Ce;for(let S=Math.max(0,E-1);S<=Math.min(st-1,E+1);S++)for(let T=Math.max(0,b-1);T<=Math.min(Ce-1,b+1);T++)h[S*Ce+T]++}let u=(p)=>{let b=Ii(Ce,st),E=b.createImageData(Ce,st);for(let S=0;S<h.length;S++)if(h[S])E.data.set([...n,p(S)],S*4);return b.putImageData(E,0,0),(S)=>S.drawImage(b.canvas,0,0,Ce*rt,st*rt)},d=u((p)=>h[p]*255/9),f=u(()=>255),_=u((p)=>h[p]===9?255:0),M=Ii(Ce,st),g=M.createImageData(Ce,st);for(let p of l){let b=p,E=!1;for(let S=-3;S<=3;S++)for(let T=-3;T<=3;T++){let A=p%Ce+T,m=Math.floor(p/Ce)+S,y=m*Ce+A;if(A<0||m<0||A>=Ce||m>=st||!c[y]){if(Math.abs(T)<3&&Math.abs(S)<3)E=!0}else if(r(y)>r(b))b=y}if(E){for(let S of[p,p-1,p+1,p-Ce,p+Ce])if(S>=0&&S<c.length&&(S===p||!c[S]))g.data.set([...i.slice(b*4,b*4+3),255],S*4)}}return M.putImageData(g,0,0),{shape:{paint:d,flat:_,solid:_,wipe:f,rim:(p)=>{p.drawImage(M.canvas,0,0,Ce*rt,st*rt)}},depth:Math.min(130,14+Math.sqrt(l.length)*rt*0.22),z:0,wave:0}})}function Tx(e,t){let{alpha:n}=Os(t),i=Ii(Ce,st);i.drawImage(e.canvas,0,0,Ce,st);let s=i.getImageData(0,0,Ce,st),r=s.data,a=r.slice(),o=(h,u)=>{let d=u*Ce+h;return h>=0&&u>=0&&h<Ce&&u<st&&!n[d]&&a[d*4]+a[d*4+1]+a[d*4+2]<230},l=(h,u)=>!n[u*Ce+h]&&(!o(h,u)||(o(h-4,u)||o(h+4,u))&&(o(h,u-4)||o(h,u+4))),c=(h,u)=>Math.abs(a[h*4]-a[u*4])+Math.abs(a[h*4+1]-a[u*4+1])+Math.abs(a[h*4+2]-a[u*4+2]);for(let h=0;h<st;h++){let u=h*Ce,d=[];for(let f=0;f<Ce;f++)if(l(f,h))d.push(f);if(!d.length){if(h){for(let f=0;f<Ce;f++)if(n[u+f])r.copyWithin((u+f)*4,(u+f-Ce)*4,(u+f-Ce)*4+3)}continue}for(let f=0;f<=d.length;f++){let _=d[f-1]??d[0],M=d[f]??d[f-1],g=f?_+1:0,p=f<d.length?M:Ce;if(g>=p)continue;if(c(u+_,u+M)>60){let b=(E)=>d.filter((S)=>c(u+S,u+E)<60).length;if(b(_)<b(M))_=M;else M=_}for(let b=g;b<p;b++)if(n[u+b])for(let E=0;E<3;E++){let S=M>_?(b-_)/(M-_):0;r[(u+b)*4+E]=r[(u+_)*4+E]*(1-S)+r[(u+M)*4+E]*S}}}for(let h=0;h<n.length;h++)if(!n[h])r[h*4+3]=0;i.putImageData(s,0,0),e.drawImage(i.canvas,0,0,Ce*rt,st*rt)}class Jc{page=Ii(Qe,je);view=document.createElement("canvas");gl=null;scene=new Ea;camera=new on(Tf,Qe/je,100,6000);ambient=new Ba(16777215);sun=new Oa(16777215);bodies=[];track=no[0];stage=null;from=0;stopAt=0;last=0;layers=[this.page.canvas,this.view];constructor(){this.camera.position.z=je/2/Math.tan(Tf*Math.PI/360),this.sun.position.set(-0.5,1,1),this.scene.add(this.ambient,this.sun),this.hide()}warm(){if(this.from||this.gl)return;try{this.gl=new Za({canvas:this.view,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.gl.setSize(64,48,!1),this.gl.render(this.scene,this.camera)}catch{}}get running(){return this.from>0&&!this.stopAt}start(e,t,n){this.clear();try{this.gl??=new Za({canvas:this.view,alpha:!0,antialias:!0})}catch{return}let i=ff[e],s=i?i.map((a,o)=>({at:a.at,move:hf(a,n,o),puffs:a.puffs,drive:a.drive,pieces:wx(e,a)})):Ex(t).map((a,o)=>({at:void 0,puffs:void 0,drive:void 0,move:pf(n,o),pieces:[a]}));if(!s.length)return;this.bodies=s.map((a)=>bx(a.at,a.move,a.pieces,t,a.puffs,a.drive)),io=null;let r=s.find((a)=>a.drive)?.drive;if(this.track=no[n%no.length],r)this.scene.add((this.stage=new Vc(this.track,r.surface??"road",t,df[e]??uf)).group);for(let a of this.bodies)(a.drive?this.stage.group:this.scene).add(a.group);this.page.drawImage(t,0,0);for(let a of s)for(let o of a.pieces)(o.shape.wipe??o.shape.paint)(this.page,13);if(i)Tx(this.page,(a)=>{for(let o of s)for(let l of o.pieces)l.shape.paint(a,30)});this.from=this.last=performance.now(),this.frame(this.from),this.from=this.last=performance.now();for(let a of this.layers)a.hidden=!1}stop(){if(this.running)this.stopAt=performance.now()}clear(){for(let e of[...this.bodies.map((t)=>t.group),...this.stage?[this.stage.group]:[]])e.traverse((t)=>{if(t instanceof Mt){let n=t;n.geometry.dispose(),n.material.map?.dispose(),n.material.dispose()}}),e.removeFromParent();this.stage=null,this.bodies=[],this.from=this.stopAt=0,this.hide()}hide(){for(let e of this.layers)e.hidden=!0}frame(e){if(!this.from||!this.gl)return;if(!this.stopAt&&e-this.from<1500&&e-this.last>60)this.from+=e-this.last-60;this.last=e;let t=this.stopAt?(e-this.stopAt)/800:0;if(t>=1)return this.clear();let n=(c)=>{let h=Math.max(0,Math.min(1,c));return h*h*(3-2*h)},i=((this.stopAt||e)-this.from)/1000,s=n(i/1.1)*(1-n(t)),r=Math.max(0,i-1.1);this.ambient.intensity=Math.PI*(1-0.4*s),this.sun.intensity=Math.PI*0.62*s,this.stage?.frame(s,r);for(let c of this.bodies){c.group.position.set(c.home.x,c.home.y,0);let h=c.drive&&Ef(c.group,this.track,c.drive,r,s,c.home);if(!h)c.move(c.group,r,s,c.home);if(c.shade)c.shade.material.opacity=0.32*s;for(let[u,d]of c.bits.entries())d.group.position.set(d.at.x,d.at.y,d.z*s+(1-s)*3*u*d.group.userData.side),d.body.scale.z=Math.max(0.01,s),d.move?.(d.group,r,s,d.at,h),d.time.value=r,d.bend.value=d.wave*s*Math.min(1,r);c.puffs.forEach((u,d)=>Sx(u,r,s,d))}let a=this.view.clientWidth,o=this.view.clientHeight,l=Math.min(2,devicePixelRatio);if(a&&(this.view.width!==Math.floor(a*l)||this.view.height!==Math.floor(o*l)))this.gl.setPixelRatio(l),this.gl.setSize(a,o,!1);this.gl.render(this.scene,this.camera)}}var Bs=960,so=720,Kc=60;function Df(e){let t=document.createElement("canvas"),n=t.getContext("2d");if(!("MediaRecorder"in window)||!t.captureStream)return null;t.width=Bs,t.height=so+Kc;let i=["video/mp4;codecs=avc1","video/mp4","video/webm"].find((l)=>MediaRecorder.isTypeSupported(l));if(!i)return null;let s=()=>{n.fillStyle="#fffdf7",n.fillRect(0,0,Bs,so);for(let l of e())if(!l.hidden&&l.width)n.drawImage(l,0,0,Bs,Bs*je/Qe);n.fillStyle="#33454d",n.fillRect(0,so,Bs,Kc),n.fillStyle="#fff",n.font="600 28px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("Gemalt mit Fingerfarben",Bs/2,so+Kc/2)};s();let r=t.captureStream(30),a=[],o;try{o=new MediaRecorder(r,{mimeType:i,videoBitsPerSecond:4000000}),o.start()}catch{return null}return o.ondataavailable=(l)=>{if(l.data.size)a.push(l.data)},{frame:s,name:`Fingerfarben.${i.startsWith("video/mp4")?"mp4":"webm"}`,stop:()=>new Promise((l)=>{let c=()=>{for(let h of r.getTracks())h.stop();l(a.length?new Blob(a,{type:i.split(";")[0]}):null)};if(o.state==="inactive")return c();o.onstop=c,o.onerror=c,o.stop()})}}var ro=window,Nf=ro.webkit?.messageHandlers?.fingerfarben,kt=Boolean(Nf),Uf=ro.ffOwned??[],Qc=new Set,zs=()=>Uf,ao=(e)=>(Qc.add(e),()=>Qc.delete(e));if(kt)ro.ffOwnedChanged=(e)=>{Uf=e;for(let t of Qc)t()};async function br(e,t){try{return await Nf.postMessage(e)}catch{return t}}var Ff=()=>br({do:"offers"},[]),Of=(e)=>br({do:"buy",id:e},"failed"),Bf=()=>br({do:"restore"},!1),zf=()=>ro.ffSaved??"",kf=(e)=>void br({do:"save",text:e},null);async function jc(e,t){let n=await new Promise((i,s)=>{let r=new FileReader;r.onload=()=>i(r.result),r.onerror=s,r.readAsDataURL(e)});return br({do:"share",name:t,data:n.slice(n.indexOf(",")+1)},!1)}var th=document,eh=document.documentElement,Ax=kt||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0,Cx=5,wn=!1,Gf=!1,oo=null,ih=()=>wn,wr=-1/0,Vf=()=>Boolean(th.fullscreenElement||th.webkitFullscreenElement);function Wf(){if(Ax||Vf()||performance.now()-wr<1200)return;wr=performance.now();try{if(eh.requestFullscreen)eh.requestFullscreen({navigationUI:"hide"}).catch(()=>{wr=-1/0});else eh.webkitRequestFullscreen?.()}catch{}}async function Rx(){if(oo||!("wakeLock"in navigator))return;try{let e=await navigator.wakeLock.request("screen");oo=e,e.addEventListener("release",()=>{oo=null})}catch{}}var nh=()=>history.state?.lock??0;function Xf(){if(nh()<Cx)history.pushState({lock:nh()+1},"")}function sh(){if(!wn)return;Wf(),Xf(),Rx()}function lo(){wn=!0,document.body.classList.add("locked"),sh()}function rh(){if(wn=!1,document.body.classList.remove("locked"),oo?.release().catch(()=>{}),wr=-1/0,th.fullscreenElement)document.exitFullscreen().catch(()=>{})}var Zf=0;for(let e of["touchstart","touchend","touchcancel"])document.addEventListener(e,(t)=>{Zf=t.touches.length},{passive:!0,capture:!0});for(let e of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(e,()=>{if(wr=-1/0,wn&&!Vf())setTimeout(()=>{if(wn&&!Zf)Wf()},60)});addEventListener("popstate",()=>{if(wn&&nh()===0)Xf()});var Ix=(e)=>{if(wn&&e.cancelable&&!e.target?.closest?.(".dialog, #picker, #start"))e.preventDefault()};for(let e of["touchstart","touchmove","touchend"])document.addEventListener(e,Ix,{passive:!1});for(let e of["contextmenu","selectstart","dragstart","gesturestart","gesturechange","dblclick"])document.addEventListener(e,(t)=>{if(wn)t.preventDefault()},{passive:!1});window.addEventListener("wheel",(e)=>{if(wn&&e.ctrlKey)e.preventDefault()},{passive:!1});window.addEventListener("keydown",(e)=>{if(wn&&(e.ctrlKey||e.metaKey||e.altKey||/^(F\d+|Backspace|Browser.*)$/.test(e.key)))e.preventDefault()});var qf=window.navigation;qf?.addEventListener("navigate",(e)=>{let t=e;if(!t.destination.sameDocument&&t.downloadRequest===null&&t.navigationType!=="traverse"&&new URL(t.destination.url).origin===location.origin)Gf=!0});if(qf)addEventListener("beforeunload",(e)=>{if(wn&&!Gf)e.preventDefault()});function ss(e=Qe,t=je){let n=document.createElement("canvas");return n.width=e,n.height=t,n.getContext("2d")}var Lx=Br*2;function Er(e,t){let n=di[t];e.lineJoin=e.lineCap="round",e.lineWidth=10,e.strokeStyle=e.fillStyle="#26222b";for(let i of n.areas){let s=new Path2D(i);e.globalCompositeOperation="destination-out",e.fill(s),e.globalCompositeOperation="source-over",e.stroke(s)}for(let i of n.ink??[])e.stroke(new Path2D(i));for(let i of n.black??[])e.fill(new Path2D(i))}var co=kt?2:1;class ah{paint=ss();lines=ss(Qe*co,je*co);base=ss();scratch=ss();masks=new Map;areas=[];strokes=[];drawn=new Map;layers=[this.paint.canvas,this.lines.canvas];sheet="leer";constructor(){this.lines.scale(co,co),this.open("leer",[])}open(e,t){this.sheet=e,this.areas=di[e].areas.map((n)=>new Path2D(n)),this.masks.clear(),this.lines.clearRect(0,0,Qe,je),Er(this.lines,e),this.base.fillStyle=Ri,this.base.fillRect(0,0,Qe,je),this.strokes=t,this.redraw()}get(e){return this.strokes.findLast((t)=>t.id===e)}add(e){let t=this.strokes.findIndex((n)=>n.id===e.id);if(t>=0)this.strokes[t]=e;else this.strokes.push(e);this.drawn.delete(e.id),this.draw(e),this.bake()}remove(e){let t=this.strokes.findIndex((n)=>n.id===e);if(t<0)return;this.strokes.splice(t,1),this.redraw()}region(e,t){return this.areas.findLastIndex((n)=>this.base.isPointInPath(n,e,t))}redraw(){this.paint.drawImage(this.base.canvas,0,0),this.drawn.clear();for(let e of this.strokes)this.draw(e);this.bake()}bake(){while(this.strokes.length>Lx&&this.strokes[0].done){let e=this.strokes.shift();this.render(this.base,e,0,0),this.drawn.delete(e.id)}}draw(e){let t=this.drawn.get(e.id)??{n:0,way:0};if(t.n>=e.pts.length)return;let n=this.render(this.paint,e,t.n,t.way);this.drawn.set(e.id,{n:e.pts.length,way:n})}render(e,t,n,i){let s=t.pts,r=hs[t.size]/2,a=Math.max(0,n-4),o=Qe,l=je,c=0,h=0;for(let p=a;p<s.length;p+=2)o=Math.min(o,s[p]),c=Math.max(c,s[p]),l=Math.min(l,s[p+1]),h=Math.max(h,s[p+1]);o=Math.max(0,Math.floor(o-r-2)),l=Math.max(0,Math.floor(l-r-2));let u=Math.min(Qe,Math.ceil(c+r+2))-o,d=Math.min(je,Math.ceil(h+r+2))-l,f=this.areas.length&&t.region!==us?this.scratch:e,_=u>0&&d>0;if(f.save(),f!==e)f.beginPath(),f.rect(o,l,Math.max(0,u),Math.max(0,d)),f.clip(),f.clearRect(o,l,u,d);f.lineJoin=f.lineCap="round",f.lineWidth=r*2;let M=t.color===dn&&t.tex!==Rn,g=()=>{f.strokeStyle=Sf(f,t.tex,t.color,Math.floor(i/45)%Zc)};if(g(),f.beginPath(),n===0){if(f.moveTo(s[0],s[1]),f.lineTo(s[0],s[1]),M)f.stroke(),f.beginPath()}for(let p=Math.max(2,n);p<s.length;p+=2){let b=s[p-2],E=s[p-1],S=s[p],T=s[p+1],A=p>2?(s[p-4]+b)/2:b,m=p>2?(s[p-3]+E)/2:E;if(f.moveTo(A,m),f.quadraticCurveTo(b,E,(b+S)/2,(E+T)/2),f.lineTo(S,T),i+=Math.hypot(S-b,T-E),M)f.stroke(),f.beginPath(),g()}if(!M)f.stroke();if(f!==e&&_){let p=this.mask(t.region);f.globalCompositeOperation="destination-in",f.drawImage(p.g.canvas,p.x,p.y),e.drawImage(f.canvas,o,l,u,d,o,l,u,d)}return f.restore(),i}mask(e){let t=this.masks.get(e);if(t)return t;let n=ss(),i=this.areas[e];if(i)n.fill(i);else n.fillRect(0,0,Qe,je);n.globalCompositeOperation="destination-out";for(let s of this.areas.slice(i?e+1:0))n.fill(s);if(this.masks.set(e,t={g:n,x:0,y:0}),i){let s=n.getImageData(0,0,Qe,je).data,r=Qe,a=je,o=-1,l=-1;for(let d=3,f=0;d<s.length;d+=4,f++)if(s[d]){let _=f%Qe,M=(f-_)/Qe;if(_<r)r=_;if(_>o)o=_;if(M<a)a=M;l=M}let c=Math.max(1,o-r+1),h=Math.max(1,l-a+1),u=ss(c,h);u.drawImage(n.canvas,-r,-a),n.canvas.width=n.canvas.height=0,this.masks.set(e,t={g:u,x:r,y:a})}return t}picture(){let e=ss();for(let t of this.layers)e.drawImage(t,0,0,Qe,je);return e.canvas}}var Px=["leer","leer-2","bagger","feuerwehr","rennwagen","dino","katze","fisch","rakete","eis","auto","schmetterling"],ho="fingerfarben.",Tr=`${ho}alles`,Ar=[{id:`${ho}baustelle`,name:"Baustelle und Kraftpakete",sheets:["radlader","kipper","mischer","kran","walze","traktor","muellauto","monstertruck","gueterzug"]},{id:`${ho}unterwegs`,name:"Unterwegs",sheets:["rennen","polizei","krankenwagen","bus","motorrad","hubschrauber","zug","flugzeug","boot"]},{id:`${ho}tiere`,name:"Tiere und mehr",sheets:["schildkroete","pinguin","eule","marienkaefer","krake","roboter","haus","blume","schneemann","formen"]}];function oh(e){let t=new Set(e),n=new Set(Px);if(t.has(Tr))return[...Qn];for(let i of Ar)if(t.has(i.id))for(let s of i.sheets)n.add(s);return Qn.filter((i)=>n.has(i))}var Dx={bagger:46,radlader:48,kipper:44,mischer:45,walze:42,traktor:38,feuerwehr:50,rennwagen:92,rennen:96,polizei:64,krankenwagen:60,bus:44,motorrad:78,monstertruck:40,muellauto:45,auto:62,zug:36,gueterzug:34,hubschrauber:30,flugzeug:70,boot:40},Nx=["feuerwehr","polizei","krankenwagen"],Et=null,Cr=null,Rr=null,Li=(()=>{try{return localStorage.getItem("ff-sound")!=="0"}catch{return!0}})(),ch=()=>Li;function Yf(){Li=!Li;try{localStorage.setItem("ff-sound",Li?"1":"0")}catch{}if(!Li)ks()}function $f(){if(!kt||!Li)return;if(!Et)Et=new AudioContext,Cr=Et.createGain(),Cr.gain.value=0.5,Cr.connect(Et.destination);if(Et.state!=="running")Et.resume().catch(()=>{})}function lh(e,t,n,i,s="sine"){let r=Et.createOscillator(),a=Et.createGain();r.type=s,r.frequency.value=e,a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(i,t+0.02),a.gain.exponentialRampToValueAtTime(0.0008,t+n),r.connect(a).connect(Cr),r.start(t),r.stop(t+n+0.05)}function Jf(e){if(!Et||!Li||Et.state!=="running")return;ks();let t=Et.currentTime;[523,659,784,1047,1319].forEach((c,h)=>lh(c,t+h*0.09,0.7,0.16));let n=Dx[e];if(!n)return;let i=Et.createGain(),s=Et.createBiquadFilter(),r=Et.createOscillator(),a=Et.createOscillator(),o=Et.createGain(),l=Et.createGain();if(s.type="lowpass",s.frequency.value=n*7,r.type="sawtooth",r.frequency.setValueAtTime(n*0.8,t),r.frequency.linearRampToValueAtTime(n*1.15,t+3),a.frequency.value=n/5,o.gain.value=0.35,l.gain.value=0.6,a.connect(o).connect(l.gain),r.connect(s).connect(l).connect(i).connect(Cr),i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(0.22,t+1.4),r.start(t),a.start(t),Rr={gain:i,nodes:[r,a]},Nx.includes(e))for(let c=0;c<6;c++)lh(c%2?440:587,t+1.2+c*0.45,0.5,0.09,"triangle")}function ks(){if(!Et||!Rr)return;let{gain:e,nodes:t}=Rr,n=Et.currentTime;Rr=null,e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(0,n,0.12);for(let i of t)i.stop(n+0.7)}function Kf(){if(Rr)ks();if(!Et||!Li||Et.state!=="running")return;[784,659,523].forEach((e,t)=>lh(e,Et.currentTime+t*0.08,0.35,0.1))}var Fx=`
  <h2>iPad richtig sperren</h2>
  <p>Mit dem Geführten Zugriff bleibt Ihr Kind beim Malen und kann die App nicht verlassen. Einmal einrichten, dann sind es zwei Handgriffe:</p>
  <ol><li>Einstellungen → Bedienungshilfen → Geführter Zugriff einschalten, dort einen Code festlegen.</li>
  <li>Fingerfarben öffnen, dann die obere Taste (oder Home-Taste) dreimal drücken und auf „Starten“ tippen.</li>
  <li>Beenden: wieder dreimal drücken und Code eingeben.</li></ol>
  <p>Das stoppt auch die Wischgesten mit vier und fünf Fingern, die beim Malen sonst die App wechseln.</p>`,Ox=`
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
  <p>iPad: in Safari „Teilen“ → „Zum Home-Bildschirm“ und das Spiel von dort öffnen.</p>`,hh=0,Qf=(e)=>{if(e>hh)hh=e},jf=!1,uh=null,dh=0;function fi(){clearTimeout(dh),uh?.remove(),uh=null}function uo(e){let t=Hs('<p></p><button class="main">Gut</button>',20);t.querySelector("p").textContent=e,t.querySelector("button").onclick=fi}function Hs(e,t){fi();let n=document.createElement("section");n.className="dialog",n.innerHTML=`<div role="dialog" aria-modal="true">${e}</div>`;let i=()=>{clearTimeout(dh),dh=window.setTimeout(fi,t*1000)};return n.addEventListener("pointerdown",i),n.addEventListener("keydown",i),i(),document.querySelector("#app").append(n),n.querySelector("button")?.focus(),uh=n}function fh(e=fi){let t=Hs(`${kt?Fx:Ox}<button class="main">Fertig</button>`,300);if(t.firstElementChild.classList.add("guide"),!kt)t.querySelector(".count").textContent=`Dieses Gerät kann laut Browser ${navigator.maxTouchPoints||0} Finger gleichzeitig. Bisher beim Malen angekommen: ${hh}.`;t.querySelector("button").onclick=e}function e0(e){let t=Hs(kt?`<h2>Für Erwachsene</h2>
    <button data-do="shop">Mehr Bilder</button><button data-do="film">Als Video teilen</button>
    <button data-do="save">Bild speichern oder teilen</button><button data-do="clear">Dieses Blatt leeren</button>
    <button data-do="sound">Ton ${ch()?"ausschalten":"einschalten"}</button><button data-do="guide">iPad richtig sperren</button><button data-do="close" class="main">Weiter malen</button>`:`<h2>Für Erwachsene</h2>
    <button data-do="save">Bild speichern</button><button data-do="clear">Dieses Blatt leeren</button>
    <button data-do="guide">Tablet richtig sperren</button><button data-do="free">Dieses Tablet entsperren</button>
    <button data-do="mode">Allein oder zusammen malen</button>
    <button data-do="quit">${jf?"Malen beenden":"Auf allen Tablets beenden"}</button><button data-do="close" class="main">Weiter malen</button>`,45),n="";t.onclick=(i)=>{let s=i.target.closest("button"),r=s?.dataset.do;if(!s||!r)return;if((r==="clear"||r==="quit")&&n!==r){n=r,s.textContent=r==="clear"?"Wirklich leeren? Noch einmal tippen":"Wirklich beenden? Noch einmal tippen",s.classList.add("sure");return}if(r==="sound"){Yf(),s.textContent=`Ton ${ch()?"ausschalten":"einschalten"}`;return}if(r==="guide")return fh(()=>e0(e));if(fi(),r!=="close")e[r]()}}function t0(e,t){jf=t;let n=6+Math.floor(Math.random()*4),i=6+Math.floor(Math.random()*4),s=String(n*i),r=Hs(`<h2>Für Erwachsene</h2><p class="sum">${n} × ${i} = <output>?</output></p>
    <div class="keys">${[1,2,3,4,5,6,7,8,9].map((l)=>`<button>${l}</button>`).join("")}<button data-back class="wide">Zurück zum Malen</button><button>0</button></div>`,15),a="",o=(l)=>{if(a+=l,r.querySelector("output").textContent=a,a.length<s.length)return;if(a===s)e0(e);else fi()};r.onclick=(l)=>{let c=l.target.closest("button");if(!c)return;if("back"in c.dataset)fi();else o(c.textContent)},r.onkeydown=(l)=>{if(/^\d$/.test(l.key))o(l.key)}}function Bx(e){let t=document.createElement("canvas"),n=t.getContext("2d");return t.width=Qe/10,t.height=je/10,n.scale(0.1,0.1),Er(n,e),t}async function n0(){let e=Ar.reduce((o,l)=>o+l.sheets.length,0),t=Hs(`<h2>Mehr Bilder</h2><p>Einmal zahlen, für immer behalten. Kein Abo.</p>
    ${Ar.map((o)=>`<article data-pack="${o.id}"><div class="thumbs"></div><b>${o.name}</b><small>${o.sheets.length} Bilder</small><button data-buy="${o.id}" disabled>…</button></article>`).join("")}
    <article data-pack="${Tr}"><b>Alles</b><small>Alle ${e} Bilder und alle künftigen Pakete</small><button data-buy="${Tr}" disabled>…</button></article>
    <p class="state" role="status"></p>
    <button data-restore>Käufe wiederherstellen</button><button class="main" data-close>Zurück zum Malen</button>`,180);t.firstElementChild.classList.add("shop");for(let o of Ar)t.querySelector(`[data-pack="${o.id}"] .thumbs`).append(...o.sheets.map(Bx));let n=t.querySelector(".state"),i=[],s=!1,r=()=>{let o=zs();for(let l of t.querySelectorAll("[data-buy]")){let c=l.dataset.buy,h=o.includes(c)||o.includes(Tr),u=i.find((d)=>d.id===c)?.price;l.textContent=h?"Gekauft":u??"–",l.disabled=h||!u||s}},a=ao(()=>{if(t.isConnected)r();else a()});if(t.onclick=async(o)=>{let l=o.target.closest("button");if(!l||s)return;if("close"in l.dataset)return a(),fi();if(s=!0,r(),"restore"in l.dataset)n.textContent="Käufe werden gesucht …",n.textContent=!await Bf()?"Das hat nicht geklappt. Bitte später noch einmal versuchen.":zs().length?"Käufe sind wieder da.":"Mit diesem Apple-Konto wurde noch nichts gekauft.";else{n.textContent="";let c=await Of(l.dataset.buy);n.textContent={ok:"Danke! Die neuen Bilder liegen im Bilderbuch.",pending:"Der Kauf wartet noch auf Freigabe in der Familie.",cancelled:"",failed:"Der Kauf hat nicht geklappt. Es wurde nichts freigeschaltet."}[c]}s=!1,r()},r(),i=await Ff(),!i.length)n.textContent="Der App Store ist gerade nicht erreichbar. Zum Kaufen braucht das iPad Internet.";r()}var go=dn+1,zx=4000,kx=2500,rs=(e)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,as={undo:rs('<path d="M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3"/>'),sheets:rs('<rect x="7" y="3" width="14" height="14" rx="2"/><path d="M17 17v4H3V7h4M10 13l3-3 2 2 3-4"/>'),lock:rs('<rect x="5" y="11" width="14" height="10" rx="2"/><path class="shut" d="M8 11V7a4 4 0 0 1 8 0v4"/><path class="free" d="M8 11V7a4 4 0 0 1 7.500-2"/>'),wand:rs('<path d="m4 20 10-10M12 8l4 4M17 2v4M15 4h4M20 10v4M18 12h4M8 3v3M6.500 4.500h3"/>'),inside:rs('<path d="M7 9c2-2 2 7 4 5s1-8 3-7 1 9 3 7" stroke="#e5322d" stroke-width="3"/><circle cx="12" cy="12" r="9.500"/>'),across:rs('<circle cx="12" cy="12" r="7"/><path d="M2 8c4-6 3 13 7 8s1-14 5-12 0 16 4 14 2-8 4-9" stroke="#e5322d" stroke-width="3"/>'),eraser:rs('<path d="m4 15 9-9a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3l-7 7H8zM9 10l7 7M8 20h13"/>')},fo=(e,t,n,i)=>`<g transform="translate(${e} ${t}) scale(${n})">${[[22,46,"#ff8a1f"],[38,26,"#ffd21f"],[58,21,"#9bd32c"],[76,32,"#2f7de0"],[86,60,"#f56bb0"]].map(([s,r,a])=>`<circle cx="${s}" cy="${r}" r="9" fill="${a}"/>`).join("")}<path d="M36 70c0-16 10-25 22-25s20 9 20 22-10 21-22 21-20-6-20-18z" fill="${i}"/></g>`,qs={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},vh=(e,t="abcdefghijkmnpqrstuvwxyz23456789")=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join(""),ls=new URLSearchParams(location.search),Kn=ls.get("watch")==="1",yh=ls.get("pid")??ls.get("partyPid")??qs.get("ff-pid")??vh(14);if(!ls.has("pid")&&!ls.has("partyPid"))qs.set("ff-pid",yh);var Hx=Kn?"tv"+vh(10):yh,i0=(ls.get("room")??"").toUpperCase(),Gx=/^[A-Z0-9]{4}$/.test(i0)?i0:"MALE",Ur=document.createElement("div");Ur.id="app";Ur.innerHTML=`
  <nav id="inks" aria-label="Farben">${[...mi.map((e,t)=>t),dn,go].map((e)=>`<button data-color="${e}" aria-label="${e===dn?"Regenbogen":e===go?"Jeder Finger eine andere Farbe":`Farbe ${e+1}`}" style="${e<dn?`background:${mi[e]}`:""}"></button>`).join("")}
    <button data-free="0" class="tool" aria-label="In den Formen malen">${as.inside}</button><button data-free="1" class="tool" aria-label="Frei über alles malen">${as.across}</button>
    <button data-sheets class="tool" aria-label="Bild aussuchen">${as.sheets}</button><button data-lock class="tool" aria-label="Für Erwachsene: gedrückt halten">${as.lock}</button></nav>
  <main id="board"><div id="sheet"></div></main>
  <nav id="kit" aria-label="Muster und Pinsel">${Mo.map((e,t)=>`<button data-tex="${t}" aria-label="${e}"></button>`).join("")}
    ${hs.map((e,t)=>`<button data-size="${t}" class="tool" aria-label="Pinsel ${t+1}"><i style="--s:${[18,38,66][t]}%"></i></button>`).join("")}<button data-tex="${Rn}" class="tool" aria-label="Radierer">${as.eraser}</button><button data-undo class="tool" aria-label="Rückgängig">${as.undo}</button><button data-play class="tool" aria-label="Lebendig machen" aria-pressed="false">${as.wand}</button></nav>
  <div id="net" role="status" hidden>Keine Verbindung. Weitermalen geht trotzdem.</div>
  <section id="picker" hidden></section>
  <section id="start" ${Kn?"hidden":""}><div><button id="solo"><svg viewBox="0 0 100 100" aria-hidden="true">${fo(0,0,1,"#e5322d")}</svg><b>Allein</b></button>
    <button id="team"><svg viewBox="0 0 100 100" aria-hidden="true">${fo(24,-4,0.52,"#23964a")}${fo(-2,44,0.52,"#e5322d")}${fo(48,44,0.52,"#5b3fc4")}</svg><b>Zusammen</b></button></div>
    <button id="help">Für Eltern: Tablet richtig sperren</button></section>`;document.body.append(Ur);document.body.classList.toggle("tv",Kn);document.body.classList.toggle("app",kt);var jt=(e)=>Ur.querySelector(e),os=jt("#board"),Mh=jt("#sheet"),Jn=jt("#picker"),at=new ah,an=new Jc;Mh.append(...at.layers,...an.layers);var Gs=0,Vs=0,Sh=1,bh=qs.get("ff-free")==="1";function Ir(){for(let e of Ur.querySelectorAll("[data-color],[data-tex],[data-size],[data-free]")){let t=e.dataset,n=t.color?+t.color===Gs&&Vs!==Rn:t.tex?+t.tex===Vs:t.free?t.free==="1"===bh:+t.size===Sh;if(e.setAttribute("aria-pressed",String(n)),t.tex&&+t.tex!==Rn){let i=document.createElement("canvas"),s=i.getContext("2d");i.width=i.height=96;for(let r=0;r<4;r++)s.drawImage(qc(+t.tex,Gs===go?[0,2,6,8][r]:Gs,r*8),r*24,0,24,96,r*24,0,24,96);e.replaceChildren(i)}}}function s0(e){let t=e.dataset;if(Pi&&!t.sheet)return;if(t.color){if(Gs=+t.color,Vs===Rn)Vs=0;Ir()}else if(t.tex)Vs=+t.tex,Ir();else if(t.size)Sh=+t.size,Ir();else if(t.free)bh=t.free==="1",qs.set("ff-free",t.free),Ir();else if("undo"in t)xo(),xn({t:"undo"});else if("play"in t){if(Pr(wh,!Di),!xn({t:"play",on:!Di}))Nr()}else if("sheets"in t)h0();else if(t.sheet){if(Jn.hidden=!0,t.sheet!==at.sheet)Rh(t.sheet)}}for(let e of[jt("#inks"),jt("#kit"),Jn])e.addEventListener("pointerdown",(t)=>{let n=t.target.closest("button");if(!n||e===Jn)return;if("lock"in n.dataset)Zx(n,t.pointerId);else s0(n)}),e.addEventListener("click",(t)=>{let n=t.target.closest("button");if(n&&(e===Jn||t.detail===0))if("lock"in n.dataset)o0();else s0(n)});var Pi=0,wh=6000,Vx=5000,Wx=1200;function Pr(e,t=!1){clearTimeout(Pi),Pi=window.setTimeout(Nr,e),document.body.classList.add("busy"),document.body.classList.toggle("loading",t)}function Nr(){clearTimeout(Pi),Pi=0,document.body.classList.remove("busy","loading")}var Di=!1,po=0;function Eh(e,t=0){if(Di=e,e&&Ft)Ch({t:"solo",wand:!0});if(e){for(let i of _n.values())at.draw(i),i.done=!0;_n.clear(),Pr(wh,!0);let n=++po;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(n!==po)return;if(an.start(at.sheet,at.picture(),t),jt("[data-play]").setAttribute("aria-pressed",String(an.running)),an.running)Pr(Vx),Jf(at.sheet);else Nr()}));return}if(po++,an.running)Pr(Wx),Kf();else Nr();an.stop(),jt("[data-play]").setAttribute("aria-pressed","false")}function Th(){document.body.classList.toggle("blank",!di[at.sheet].areas.length),Di=!1,ks(),po++,Nr(),an.clear(),jt("[data-play]").setAttribute("aria-pressed","false")}var o0=()=>ih()?t0({clear:()=>void xn({t:"clear"}),save:()=>at.picture().toBlob((e)=>{if(!e)return;if(kt)return void jc(e,`Fingerfarben ${di[at.sheet].name}.png`);let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=`fingerfarben-${at.sheet}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),60000)}),free:rh,shop:n0,film:Xx,quit:()=>{if(Xs==="solo"||!xn({t:"quit"}))l0()},mode:()=>{jt("#start").hidden=!1}},Xs==="solo"):lo(),r0=8000,mo=null;function Xx(){if(mo)return;if(Di||an.running)xn({t:"play",on:!1}),Eh(!1),an.clear();xn({t:"play",on:!0});let e=performance.now(),t=setInterval(()=>{if(!an.running){if(performance.now()-e>wh)clearInterval(t),uo("Erst etwas malen, dann klappt das Video.");return}clearInterval(t);let n=mo=Df(()=>[...at.layers,...an.layers]);if(!n)return uo("Auf diesem Gerät lässt sich leider kein Video aufnehmen.");Pr(r0+1000),setTimeout(async()=>{mo=null;let i=await n.stop();if(!i||!await jc(i,n.name))uo("Das Video hat nicht geklappt. Bitte noch einmal versuchen.")},r0)},50)}function Zx(e,t){if(!ih())return lo();e.classList.add("holding");let n=(s)=>{if(s&&s.pointerId!==t)return;clearTimeout(i),e.classList.remove("holding"),removeEventListener("pointerup",n),removeEventListener("pointercancel",n)},i=setTimeout(()=>{n(),o0()},kx);addEventListener("pointerup",n),addEventListener("pointercancel",n)}function l0(){if(Kn)return;rh();let e=[...document.body.children].map((t)=>t.shadowRoot?.querySelector("#yes")).find(Boolean);if(e)e.click();else location.href="/"}var Ah={};function c0(){for(let e of Jn.querySelectorAll("[data-sheet]")){let t=(Ah[e.dataset.sheet]??0)-(e.dataset.sheet===at.sheet?1:0);e.querySelector("span").textContent="●".repeat(Math.max(0,Math.min(6,t))),e.setAttribute("aria-pressed",String(e.dataset.sheet===at.sheet))}}function h0(){if(!Jn.childElementCount)for(let e of kt?oh(zs()):Qn){let t=document.createElement("button"),n=document.createElement("canvas"),i=n.getContext("2d");t.dataset.sheet=e,t.setAttribute("aria-label",di[e].name),n.width=Qe/4,n.height=je/4,i.scale(0.25,0.25),Er(i,e),t.append(n,document.createElement("span")),Jn.append(t)}c0(),Jn.hidden=!1}var cs=null,Ws=!1,Zs=new Map,Xs=Kn?"team":null,Ft=null,gh={pid:yh,room:"SOLO",name:"",watch:!1,send:(e)=>u0(JSON.parse(e))},Ch=(e)=>{if(cs?.readyState===1)cs.send(JSON.stringify(e))},Dr={pid:"screen",room:"SOLO",name:"",watch:!0,send:(e)=>{let t=JSON.parse(e);if(t.t!=="who"&&t.t!=="quit"&&t.t!=="mirror")Ch({t:"mirror",m:t})}},_o=()=>{if(Ft){xo();let e=Ft.save();if(kt)kf(e);else qs.set("ff-solo",e)}};function _h(e){if(jt("#start").hidden=!0,lo(),Xs===e)return;if(Xs==="solo")_o();if(Xs=e,Ft=null,Ah={},e==="solo")jt("#net").hidden=!0,Ft=new Ao("SOLO",Date.now,150000),Ft.restore(gh,kt?zf():qs.get("ff-solo")??""),Ft.join(gh),cs?.close();Rh(at.sheet)}var xn=(e)=>{if(Ft)return Ft.receive(gh,JSON.stringify(e)),!0;if(cs?.readyState!==1)return!1;return cs.send(JSON.stringify(e)),!0};function Rh(e){xo(),_n.clear(),Zs.clear(),Ws=!1,at.open(e,[]),Th(),xn({t:"open",sheet:e})}function xo(){if(!Ws||!Ft&&cs?.readyState!==1)return;for(let[e,t]of Zs){if(t.sent<0)xn({t:"begin",stroke:{...t.s,done:!1}});else if(t.sent<t.s.pts.length)xn({t:"more",id:e,pts:t.s.pts.slice(t.sent)});if(t.sent=t.s.pts.length,t.s.done)xn({t:"end",id:e}),Zs.delete(e)}}function u0(e){if(e.t==="quit")return l0();if(e.t==="mirror"){if(!Ft)return;if(Ft.conns.has(Dr))Ft.leave(Dr);if(e.on)Ft.join(Dr);return}if(e.t==="who")return Ah=e.count,c0();if(e.t==="sheet"){if(!Kn&&e.sheet!==at.sheet)return;if(Ws&&!Kn)Zs.clear(),_n.clear();at.open(e.sheet,e.strokes),Th();for(let n of Zs.values())n.sent=-1,at.add(n.s);Ws=!0;return}if(!Ws)return;if(e.t==="play")return Eh(e.on,e.variant);if(e.t==="begin")return at.add(e.stroke);if(e.t==="undo")return at.remove(e.id);let t=at.get(e.id);if(!t)return;if(e.t==="end")t.done=!0;else{for(let n of e.pts)t.pts.push(n);at.draw(t)}}function d0(){let e=(ls.get("name")??"").slice(0,14),t=cs=new WebSocket(`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws/fingerfarben?${new URLSearchParams({room:Gx,pid:Hx,name:e,...Kn?{watch:"1"}:{}})}`);t.onopen=()=>{if(jt("#net").hidden=!0,!Kn&&Xs==="team")xn({t:"open",sheet:at.sheet});if(Ft)Ch({t:"solo",wand:Di})},t.onmessage=(n)=>{let i=JSON.parse(n.data);if(!Ft||i.t==="quit"||i.t==="mirror")u0(i)},t.onclose=()=>{if(Ft?.conns.has(Dr))Ft.leave(Dr);if(!Ft)Ws=!1,jt("#net").hidden=!1;setTimeout(d0,1500)}}var _n=new Map,qx=vh(8),Yx=0,Lr=Mh.getBoundingClientRect(),xh=()=>{Lr=Mh.getBoundingClientRect()};new ResizeObserver(xh).observe(os);var ph=(e)=>[Math.round((e.clientX-Lr.left)/Lr.width*Qe),Math.round((e.clientY-Lr.top)/Lr.height*je)];function mh(e,t,n,i){let s=new Set([..._n.values()].map((l)=>l.color)),r=mi.map((l,c)=>c).filter((l)=>!s.has(l)),a=r.length?r:mi.map((l,c)=>c),o={id:`${qx}-${Yx++}`,tex:Vs,size:Sh,color:Gs===go?a[Math.floor(Math.random()*a.length)]:Gs,region:bh?us:at.region(t,n),...i&&{tex:i.tex,size:i.size,color:i.color,region:i.region},pts:[t,n],done:!1};_n.set(e,o),Zs.set(o.id,{s:o,sent:-1}),at.add(o)}if(!Kn){os.addEventListener("pointerdown",(t)=>{if(t.button>0)return;if(Pi)return;if(an.running){xn({t:"play",on:!1}),Eh(!1);return}if(Di)xn({t:"play",on:!1});if(xh(),t.pointerType!=="touch")try{os.setPointerCapture(t.pointerId)}catch{}mh(t.pointerId,...ph(t))}),os.addEventListener("pointermove",(t)=>{if(!_n.has(t.pointerId)){if(t.pointerType!=="touch"||Pi||Di||an.running)return;return xh(),mh(t.pointerId,...ph(t))}let n=t.getCoalescedEvents?.()??[];for(let i of n.length?n:[t]){let s=_n.get(t.pointerId),[r,a]=ph(i),o=s.pts.length;if(Math.hypot(r-s.pts[o-2],a-s.pts[o-1])<5)continue;if(s.pts.push(r,a),s.pts.length>=zx)at.draw(s),s.done=!0,mh(t.pointerId,r,a,s)}});let e=(t)=>{let n=_n.get(t.pointerId);if(n)at.draw(n),n.done=!0,_n.delete(t.pointerId)};os.addEventListener("pointerup",e),os.addEventListener("pointercancel",e),os.addEventListener("lostpointercapture",(t)=>{if(t.pointerType!=="touch")e(t)});for(let t of["touchstart","touchmove"])addEventListener(t,(n)=>Qf(n.touches.length),{passive:!0});for(let t of["pointerup","touchend","click"])addEventListener(t,()=>{if(!_n.size)sh()});for(let t of["pointerup","click"])jt("#solo").addEventListener(t,()=>_h("solo")),jt("#team").addEventListener(t,()=>_h("team"));document.addEventListener("visibilitychange",()=>{if(document.hidden)_o()}),addEventListener("pagehide",_o),jt("#help").addEventListener("click",()=>fh())}var a0=0;requestAnimationFrame(function e(t){for(let n of _n.values())at.draw(n);if(an.frame(performance.now()),mo?.frame(),t-a0>40)a0=t,xo();requestAnimationFrame(e)});Ir();Th();if(kt){_h("solo"),ao(()=>{if(Jn.replaceChildren(),!Jn.hidden)h0();if(!oh(zs()).includes(at.sheet))Rh("leer")});for(let e of["pointerdown","pointerup"])addEventListener(e,$f,{capture:!0});document.addEventListener("visibilitychange",()=>{if(document.hidden)ks()}),setTimeout(()=>an.warm(),600),setInterval(()=>{if(!_n.size&&!Pi)_o()},15000)}else d0();})();
