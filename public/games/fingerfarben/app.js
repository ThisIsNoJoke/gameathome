var Dt=1600,Lt=1200,zr=["#e5322d","#ff8a1f","#ffd21f","#9bd32c","#23964a","#1fb8b0","#2f7de0","#5b3fc4","#f56bb0","#8a5230","#f4bd94","#2b2b33"],bi=zr.length,sa=[26,60,120],wc=["Glatt","Wachsmalstift","Glitzer","Punkte","Streifen","Sterne","Herzen","Karo","Wellen","Fell","Mauer","Schuppen"],Bi=wc.length,zi=["leer","leer-2","bagger","radlader","kipper","mischer","kran","walze","traktor","feuerwehr","zug","flugzeug","rennwagen","rennen","polizei","krankenwagen","bus","motorrad","monstertruck","muellauto","gueterzug","hubschrauber","marienkaefer","krake","fisch","schmetterling","katze","dino","schildkroete","pinguin","eule","roboter","haus","auto","rakete","boot","blume","eis","schneemann","formen"],Tc=6,so={bagger:5,radlader:3,kipper:3,mischer:3,walze:3,kran:3,traktor:4,muellauto:3,feuerwehr:5,zug:3,flugzeug:4,rennwagen:4,rennen:3,polizei:3,krankenwagen:3,bus:3,motorrad:3,monstertruck:3,gueterzug:3,hubschrauber:3,auto:5,schildkroete:3,pinguin:3,eule:3,roboter:3,marienkaefer:3,krake:3,fisch:5,schmetterling:4,katze:4,dino:4,haus:3,rakete:4,boot:3,blume:3,eis:4,schneemann:3,formen:3},Vd=60,aa=-2,c0=40,u0=2e4,Ec=4e5;var p2=20,ao=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n;function Cc(e,t){if(!Array.isArray(e)||!e.length||e.length%2||e.length>t)return null;if(!e.every((n)=>typeof n==="number"&&Number.isFinite(n)))return null;return e.map((n,i)=>Math.round(Math.max(-100,Math.min((i%2?Lt:Dt)+100,n))))}function Ac(e){if(!e||typeof e!=="object")return null;let t=e,n=Cc(t.pts,u0);if(!n||!Wd(t.id))return null;if(!ao(t.tex,0,Bi)||!ao(t.color,0,bi)||!ao(t.size,0,sa.length-1)||!ao(t.region,aa,Vd))return null;return{id:t.id,tex:t.tex,color:t.color,size:t.size,region:t.region,pts:n,done:t.done===!0}}var Wd=(e)=>typeof e==="string"&&/^[a-z0-9]{4,12}-\d{1,9}$/.test(e);function m2(e){if(!e||typeof e!=="object")return null;let t=e;if(t.t==="play")return ao(t.variant,0,Tc-1)?{t:"play",on:t.on===!0,variant:t.variant}:null;if(t.t==="begin"){let i=Ac(t.stroke);return i&&{t:"begin",stroke:i}}if(t.t==="sheet"){if(!zi.includes(t.sheet)||!Array.isArray(t.strokes))return null;let i=Ec,r=t.strokes.map(Ac).filter((s)=>!!s&&(i-=s.pts.length)>=0);return{t:"sheet",sheet:t.sheet,strokes:r}}if(!Wd(t.id))return null;if(t.t==="end"||t.t==="undo")return{t:t.t,id:t.id};let n=t.t==="more"&&Cc(t.pts,u0);return n?{t:"more",id:t.id,pts:n}:null}var h0=({id:e,tex:t,color:n,size:i,region:r,pts:s,done:a})=>({id:e,tex:t,color:n,size:i,region:r,pts:s,done:a});class Rc{code;now;maxSheet;random;conns=new Map;sheets=new Map;emptyAt=0;solos=new Set;star=null;live=null;constructor(e,t=Date.now,n=Ec,i=Math.random){this.code=e;this.now=t;this.maxSheet=n;this.random=i}join(e){if(this.conns.set(e,null),!e.watch)return;this.show(e,this.busiest()??"leer"),this.direct(!0)}leave(e){if(this.finish(e),this.conns.delete(e),this.solos.delete(e),!this.conns.size)this.emptyAt=this.now();this.who()}receive(e,t){let n;try{n=JSON.parse(typeof t==="string"?t:new TextDecoder().decode(t))}catch{return}if(!n||typeof n!=="object"||e.watch||!this.conns.has(e))return;if(n.t==="quit")return this.cast({t:"quit"});if(n.t==="solo"){if(this.finish(e),this.conns.set(e,null),this.solos.add(e),n.wand===!0)this.star=e;return this.who()}if(n.t==="mirror"){let a=e===this.live&&m2(n.m);if(a){for(let o of this.conns.keys())if(o.watch)o.send(JSON.stringify(a))}return}if(n.t==="open"){if(!zi.includes(n.sheet))return;return this.solos.delete(e),this.finish(e),this.show(e,n.sheet),this.who()}let i=this.conns.get(e);if(!i)return;let r=this.sheet(i);if(n.t==="begin")return this.begin(e,i,r,n.stroke);if(n.t==="play")return this.play(i,n.on===!0);if(n.t==="undo"){this.play(i,!1);let a=r.strokes.findLastIndex((l)=>l.pid===e.pid&&l.done);if(a<0||a<r.strokes.length-c0)return;let[o]=r.strokes.splice(a,1);return r.numbers-=o.pts.length,this.cast({t:"undo",id:o.id},i)}if(n.t==="clear")return this.play(i,!1),this.sheets.delete(i),this.cast({t:"sheet",sheet:i,strokes:[]},i);let s=r.strokes.findLast((a)=>a.id===n.id&&a.by===e&&!a.done);if(!s)return;if(n.t==="end")s.done=!0,this.cast({t:"end",id:s.id},i,e);else if(n.t==="more"){let a=Cc(n.pts,u0-s.pts.length);if(!a)return;for(let o of a)s.pts.push(o);r.numbers+=a.length,this.cast({t:"more",id:s.id,pts:a},i,e),this.trim(r)}}next(e,t){if(t.variant<0)return 0;let n=Array.from({length:so[e]??Tc},(r,s)=>s);t.seen.push(t.variant);let i=n.filter((r)=>!t.seen.includes(r));if(!i.length)t.seen=[t.variant],i=n.filter((r)=>r!==t.variant);return i[Math.floor(this.random()*i.length)]}play(e,t){let n=this.sheet(e);if(n.playing===t)return;if(n.playing=t,t)n.variant=this.next(e,n);this.cast({t:"play",on:t,variant:Math.max(0,n.variant)},e)}take(e){return(this.sheets.get(e)?.strokes??[]).map(h0)}lay(e,t,n){let i=this.sheet(t);i.strokes=[],i.numbers=0,i.playing=!1;for(let r of n){this.begin(e,t,i,r);for(let s of i.strokes.slice(-1))s.done=!0}this.cast({t:"sheet",sheet:t,strokes:i.strokes.map(h0)},t,e)}begin(e,t,n,i){let r=Ac(i);if(!r)return;let s=n.strokes.findIndex((o)=>o.id===r.id);if(s>=0&&n.strokes[s].pid!==e.pid)return;if(n.strokes.filter((o)=>o.by===e&&!o.done).length>=p2)return;let a={...r,done:!1,pid:e.pid,by:e};if(s>=0)n.numbers-=n.strokes[s].pts.length,n.strokes[s]=a;else n.strokes.push(a);n.numbers+=a.pts.length,this.cast({t:"begin",stroke:h0(a)},t,e),this.trim(n)}trim(e){while(e.numbers>this.maxSheet&&e.strokes[0]?.done)e.numbers-=e.strokes.shift().pts.length}sheet(e){let t=this.sheets.get(e);if(!t)this.sheets.set(e,t={strokes:[],numbers:0,playing:!1,variant:-1,seen:[]});return t}show(e,t){let n=this.sheet(t);if(!this.count()[t])n.playing=!1;if(this.conns.set(e,t),e.send(JSON.stringify({t:"sheet",sheet:t,strokes:n.strokes.map(h0)})),n.playing)e.send(JSON.stringify({t:"play",on:!0,variant:Math.max(0,n.variant)}))}finish(e){let t=this.conns.get(e);if(!t)return;for(let n of this.sheet(t).strokes)if(n.by===e&&!n.done)n.done=!0,this.cast({t:"end",id:n.id},t,e)}count(){let e={};for(let[t,n]of this.conns)if(n&&!t.watch)e[n]=(e[n]??0)+1;return e}busiest(){return Object.entries(this.count()).sort((e,t)=>t[1]-e[1])[0]?.[0]??null}who(){this.cast({t:"who",count:this.count()});let e=this.busiest(),t=this.count();if(e){for(let[n,i]of this.conns)if(n.watch&&(t[i]??0)<t[e])this.show(n,e)}this.direct()}direct(e=!1){let t=[...this.conns.keys()].filter((i)=>i.watch);if(!this.star||!this.solos.has(this.star))this.star=[...this.solos].at(-1)??null;let n=t.length&&!this.busiest()?this.star:null;if(n===this.live&&!e)return;if(this.live&&this.live!==n)this.live.send(JSON.stringify({t:"mirror",on:!1}));if(this.live=n,!n)return;for(let i of t)this.conns.set(i,null);n.send(JSON.stringify({t:"mirror",on:!0}))}cast(e,t,n){let i=JSON.stringify(e);for(let[r,s]of this.conns)if(r!==n&&(!t||s===t))r.send(i)}}var Tp="188";var Ep=0,au=1,Ap=2;var vo=1,V0=2,wa=3,Ta=0,pi=1,An=2,Rs=0,Mo=1,ou=2,lu=3,cu=4,Cp=5;var Ea=100,Rp=101,Ip=102,Pp=103,Lp=104,Dp=200,Np=201,Up=202,Fp=203,Op=204,Bp=205,zp=206,kp=207,Hp=208,Gp=209,Vp=210,Wp=211,Xp=212,Zp=213,qp=214,$p=0,Yp=1,Jp=2,uu=3,Kp=4,jp=5,Qp=6,e1=7,t1=0,n1=1,i1=2,ir=0,hu=1,fu=2,du=3,pu=4,mu=5,gu=6,xu=7;var Is=301,Wr=302,So=303,wo=304,W0=1e3,X0=1001,Z0=1002,vi=1003,q0=1004;var bu=1005;var Ci=1006,r1=1007;var Aa=1008;var Xi=1009,s1=1010,a1=1011,To=1012,yu=1013,Xr=1014,rr=1015,sr=1016,_u=1017,vu=1018,Ps=1020,o1=35902,l1=35899,c1=1021,u1=1022,Ar=1023,Ls=1026,Cr=1027,h1=1028,Mu=1029,Ds=1030,Su=1031;var wu=1033,$0=33776,Y0=33777,J0=33778,K0=33779,Tu=35840,Eu=35841,Au=35842,Cu=35843,Ru=36196,Iu=37492,Pu=37496,Lu=37488,Du=37489,j0=37490,Nu=37491,Uu=37808,Fu=37809,Ou=37810,Bu=37811,zu=37812,ku=37813,Hu=37814,Gu=37815,Vu=37816,Wu=37817,Xu=37818,Zu=37819,qu=37820,$u=37821,Yu=36492,Ju=36494,Ku=36495,ju=36283,Qu=36284,Q0=36285,eh=36286;var th=0,f1=1,Ns="",Us="srgb",nh="srgb-linear",ih="linear",Jt="srgb";var d1=512,p1=513,m1=514,rh=515,g1=516,x1=517,sh=518,ah=519;var oh="300 es",lh=2e3;function g2(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var x2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")x2.Float16Array=Float16Array;function b2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xo(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function b1(){let e=xo("canvas");return e.style.display="block",e}var Xd={},Ma=null;function ch(...e){let t="THREE."+e.shift();if(Ma)Ma("log",t,...e);else console.log(t,...e)}function y1(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function it(...e){e=y1(e);let t="THREE."+e.shift();if(Ma)Ma("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function nt(...e){e=y1(e);let t="THREE."+e.shift();if(Ma)Ma("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function nr(...e){let t=e.join(" ");if(t in Xd)return;Xd[t]=!0,it(...e)}function _1(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var v1={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Rr{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);if(r!==-1)i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}}var Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,k0=180/Math.PI;function Ca(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[e&255]+Zn[e>>8&255]+Zn[e>>16&255]+Zn[e>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[n&63|128]+Zn[n>>8&255]+"-"+Zn[n>>16&255]+Zn[n>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function vt(e,t,n){return Math.max(t,Math.min(n,e))}function y2(e,t){return(e%t+t)%t}function Pc(e,t,n){return(1-n)*e+n*t}function el(e){return Math.pow(2,Math.floor(Math.log2(e)))}function uh(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _2(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=uh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function v2(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=uh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class _e{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*i+e.x,this.y=r*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,s,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],f=r[s+0],h=r[s+1],d=r[s+2],g=r[s+3];if(u!==g||o!==f||l!==h||c!==d){let y=o*f+l*h+c*d+u*g;if(y<0)f=-f,h=-h,d=-d,g=-g,y=-y;let m=1-a;if(y<.9995){let p=Math.acos(y),v=Math.sin(p);m=Math.sin(m*p)/v,a=Math.sin(a*p)/v,o=o*m+f*a,l=l*m+h*a,c=c*m+d*a,u=u*m+g*a}else{o=o*m+f*a,l=l*m+h*a,c=c*m+d*a,u=u*m+g*a;let p=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=p,l*=p,c*=p,u*=p}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,s){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=r[s],f=r[s+1],h=r[s+2],d=r[s+3];return e[t]=a*d+c*u+o*h-l*f,e[t+1]=o*d+c*f+l*u-a*h,e[t+2]=l*d+c*h+a*f-o*u,e[t+3]=c*d-a*u-o*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:r,_order:s}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),u=a(r/2),f=o(n/2),h=o(i/2),d=o(r/2);switch(s){case"XYZ":this._x=f*c*u+l*h*d,this._y=l*h*u-f*c*d,this._z=l*c*d+f*h*u,this._w=l*c*u-f*h*d;break;case"YXZ":this._x=f*c*u+l*h*d,this._y=l*h*u-f*c*d,this._z=l*c*d-f*h*u,this._w=l*c*u+f*h*d;break;case"ZXY":this._x=f*c*u-l*h*d,this._y=l*h*u+f*c*d,this._z=l*c*d+f*h*u,this._w=l*c*u-f*h*d;break;case"ZYX":this._x=f*c*u-l*h*d,this._y=l*h*u+f*c*d,this._z=l*c*d-f*h*u,this._w=l*c*u+f*h*d;break;case"YZX":this._x=f*c*u+l*h*d,this._y=l*h*u+f*c*d,this._z=l*c*d-f*h*u,this._w=l*c*u-f*h*d;break;case"XZY":this._x=f*c*u-l*h*d,this._y=l*h*u-f*c*d,this._z=l*c*d+f*h*u,this._w=l*c*u+f*h*d;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+s)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],f=n+a+u;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(c-o)*h,this._y=(r-l)*h,this._z=(s-i)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(c-o)/h,this._x=.25*h,this._y=(i+s)/h,this._z=(r+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(r-l)/h,this._x=(i+s)/h,this._y=.25*h,this._z=(o+c)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(s-i)/h,this._x=(r+l)/h,this._y=(o+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:r,_w:s}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+s*a+i*l-r*o,this._y=i*c+s*o+r*a-n*l,this._z=r*c+s*l+n*o-i*a,this._w=s*c-n*a-i*o-r*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:r,_w:s}=e,a=this.dot(e);if(a<0)n=-n,i=-i,r=-r,s=-s,a=-a;let o=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:r,y:s,z:a,w:o}=e,l=2*(s*i-a*n),c=2*(a*t-r*i),u=2*(r*n-s*t);return this.x=t+o*l+s*u-a*c,this.y=n+o*c+a*l-r*u,this.z=i+o*u+r*c-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:r}=e,{x:s,y:a,z:o}=t;return this.x=i*o-r*a,this.y=r*s-n*o,this.z=n*a-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Lc=new U,Zd=new Zi;class lt{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,s,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,r,s,a,o,l)}set(e,t,n,i,r,s,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=r,c[5]=o,c[6]=n,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,s=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],f=n[2],h=n[5],d=n[8],g=i[0],y=i[3],m=i[6],p=i[1],v=i[4],_=i[7],M=i[2],E=i[5],A=i[8];return r[0]=s*g+a*p+o*M,r[3]=s*y+a*v+o*E,r[6]=s*m+a*_+o*A,r[1]=l*g+c*p+u*M,r[4]=l*y+c*v+u*E,r[7]=l*m+c*_+u*A,r[2]=f*g+h*p+d*M,r[5]=f*y+h*v+d*E,r[8]=f*m+h*_+d*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*s*c-t*a*l-n*r*c+n*a*o+i*r*l-i*s*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=c*s-a*l,f=a*o-c*r,h=l*r-s*o,d=t*u+n*f+i*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return e[0]=u*g,e[1]=(i*l-c*n)*g,e[2]=(a*n-i*s)*g,e[3]=f*g,e[4]=(c*t-i*o)*g,e[5]=(i*r-a*t)*g,e[6]=h*g,e[7]=(n*o-l*t)*g,e[8]=(s*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,s,a){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*s+l*a)+s+e,-i*l,i*o,-i*(-l*s+o*a)+a+t,0,0,1),this}scale(e,t){return nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Dc=new lt,qd=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M2(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,s,a){if(this.enabled===!1||s===a||!s||!a)return r;if(this.spaces[s].transfer==="srgb")r.r=Er(r.r),r.g=Er(r.g),r.b=Er(r.b);if(this.spaces[s].primaries!==this.spaces[a].primaries)r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")r.r=va(r.r),r.g=va(r.g),r.b=va(r.b);return r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){if(r==="")return"linear";return this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:qd,fromXYZ:$d,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:qd,fromXYZ:$d,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Tt=M2();function Er(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function va(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var oa;class hh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(oa===void 0)oa=xo("canvas");oa.width=e.width,oa.height=e.height;let i=oa.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=oa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=Er(r[s]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Er(t[n]/255)*255);else t[n]=Er(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var S2=0;class Eo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S2++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,a=i.length;s<a;s++)if(i[s].isDataTexture)r.push(Nc(i[s].image));else r.push(Nc(i[s]))}else r=Nc(i);n.url=r}if(!t)e.images[this.uuid]=n;return n}}function Nc(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return hh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return it("Texture: Unable to serialize Texture."),{}}var w2=0,Uc=new U;class On extends Rr{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,n=1001,i=1001,r=1006,s=1008,a=1023,o=1009,l=On.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w2++}),this.uuid=Ca(),this.name="",this.source=new Eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=300;On.DEFAULT_ANISOTROPY=1;class an{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=vt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,s=.01,a=.1,o=e.elements,l=o[0],c=o[4],u=o[8],f=o[1],h=o[5],d=o[9],g=o[2],y=o[6],m=o[10];if(Math.abs(c-f)<.01&&Math.abs(u-g)<.01&&Math.abs(d-y)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+g)<.1&&Math.abs(d+y)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(h+1)/2,M=(m+1)/2,E=(c+f)/4,A=(u+g)/4,b=(d+y)/4;if(v>_&&v>M)if(v<.01)n=0,i=.707106781,r=.707106781;else n=Math.sqrt(v),i=E/n,r=A/n;else if(_>M)if(_<.01)n=.707106781,i=0,r=.707106781;else i=Math.sqrt(_),n=E/i,r=b/i;else if(M<.01)n=.707106781,i=.707106781,r=0;else r=Math.sqrt(M),n=A/r,i=b/r;return this.set(n,i,r,t),this}let p=Math.sqrt((y-d)*(y-d)+(u-g)*(u-g)+(f-c)*(f-c));if(Math.abs(p)<.001)p=1;return this.x=(y-d)/p,this.y=(u-g)/p,this.z=(f-c)/p,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fh extends Rr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new On({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++){let a=this.textures[r],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Eo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends fh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class tl extends On{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dh extends On{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ft{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,s,a,o,l,c,u,f,h,d,g,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,r,s,a,o,l,c,u,f,h,d,g,y)}set(e,t,n,i,r,s,a,o,l,c,u,f,h,d,g,y){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=s,m[9]=a,m[13]=o,m[2]=l,m[6]=c,m[10]=u,m[14]=f,m[3]=h,m[7]=d,m[11]=g,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ft().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/la.setFromMatrixColumn(e,0).length(),r=1/la.setFromMatrixColumn(e,1).length(),s=1/la.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:r}=e,s=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=s*c,h=s*u,d=a*c,g=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=h+d*l,t[5]=f-g*l,t[9]=-a*o,t[2]=g-f*l,t[6]=d+h*l,t[10]=s*o}else if(e.order==="YXZ"){let f=o*c,h=o*u,d=l*c,g=l*u;t[0]=f+g*a,t[4]=d*a-h,t[8]=s*l,t[1]=s*u,t[5]=s*c,t[9]=-a,t[2]=h*a-d,t[6]=g+f*a,t[10]=s*o}else if(e.order==="ZXY"){let f=o*c,h=o*u,d=l*c,g=l*u;t[0]=f-g*a,t[4]=-s*u,t[8]=d+h*a,t[1]=h+d*a,t[5]=s*c,t[9]=g-f*a,t[2]=-s*l,t[6]=a,t[10]=s*o}else if(e.order==="ZYX"){let f=s*c,h=s*u,d=a*c,g=a*u;t[0]=o*c,t[4]=d*l-h,t[8]=f*l+g,t[1]=o*u,t[5]=g*l+f,t[9]=h*l-d,t[2]=-l,t[6]=a*o,t[10]=s*o}else if(e.order==="YZX"){let f=s*o,h=s*l,d=a*o,g=a*l;t[0]=o*c,t[4]=g-f*u,t[8]=d*u+h,t[1]=u,t[5]=s*c,t[9]=-a*c,t[2]=-l*c,t[6]=h*u+d,t[10]=f-g*u}else if(e.order==="XZY"){let f=s*o,h=s*l,d=a*o,g=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=f*u+g,t[5]=s*c,t[9]=h*u-d,t[2]=d*u-h,t[6]=a*c,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T2,e,E2)}lookAt(e,t,n){let i=this.elements;if(yi.subVectors(e,t),yi.lengthSq()===0)yi.z=1;if(yi.normalize(),kr.crossVectors(n,yi),kr.lengthSq()===0){if(Math.abs(n.z)===1)yi.x+=1e-4;else yi.z+=1e-4;yi.normalize(),kr.crossVectors(n,yi)}return kr.normalize(),f0.crossVectors(yi,kr),i[0]=kr.x,i[4]=f0.x,i[8]=yi.x,i[1]=kr.y,i[5]=f0.y,i[9]=yi.y,i[2]=kr.z,i[6]=f0.z,i[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,s=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],f=n[9],h=n[13],d=n[2],g=n[6],y=n[10],m=n[14],p=n[3],v=n[7],_=n[11],M=n[15],E=i[0],A=i[4],b=i[8],S=i[12],C=i[1],L=i[5],I=i[9],V=i[13],z=i[2],O=i[6],K=i[10],ie=i[14],W=i[3],se=i[7],Q=i[11],ne=i[15];return r[0]=s*E+a*C+o*z+l*W,r[4]=s*A+a*L+o*O+l*se,r[8]=s*b+a*I+o*K+l*Q,r[12]=s*S+a*V+o*ie+l*ne,r[1]=c*E+u*C+f*z+h*W,r[5]=c*A+u*L+f*O+h*se,r[9]=c*b+u*I+f*K+h*Q,r[13]=c*S+u*V+f*ie+h*ne,r[2]=d*E+g*C+y*z+m*W,r[6]=d*A+g*L+y*O+m*se,r[10]=d*b+g*I+y*K+m*Q,r[14]=d*S+g*V+y*ie+m*ne,r[3]=p*E+v*C+_*z+M*W,r[7]=p*A+v*L+_*O+M*se,r[11]=p*b+v*I+_*K+M*Q,r[15]=p*S+v*V+_*ie+M*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],s=e[1],a=e[5],o=e[9],l=e[13],c=e[2],u=e[6],f=e[10],h=e[14],d=e[3],g=e[7],y=e[11],m=e[15],p=o*h-l*f,v=a*h-l*u,_=a*f-o*u,M=s*h-l*c,E=s*f-o*c,A=s*u-a*c;return t*(g*p-y*v+m*_)-n*(d*p-y*M+m*E)+i*(d*v-g*M+m*A)-r*(d*_-g*E+y*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],s=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(s*c-a*l)-n*(r*c-a*o)+i*(r*l-s*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=e[9],f=e[10],h=e[11],d=e[12],g=e[13],y=e[14],m=e[15],p=t*a-n*s,v=t*o-i*s,_=t*l-r*s,M=n*o-i*a,E=n*l-r*a,A=i*l-r*o,b=c*g-u*d,S=c*y-f*d,C=c*m-h*d,L=u*y-f*g,I=u*m-h*g,V=f*m-h*y,z=p*V-v*I+_*L+M*C-E*S+A*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/z;return e[0]=(a*V-o*I+l*L)*O,e[1]=(i*I-n*V-r*L)*O,e[2]=(g*A-y*E+m*M)*O,e[3]=(f*E-u*A-h*M)*O,e[4]=(o*C-s*V-l*S)*O,e[5]=(t*V-i*C+r*S)*O,e[6]=(y*_-d*A-m*v)*O,e[7]=(c*A-f*_+h*v)*O,e[8]=(s*I-a*C+l*b)*O,e[9]=(n*C-t*I-r*b)*O,e[10]=(d*E-g*_+m*p)*O,e[11]=(u*_-c*E-h*p)*O,e[12]=(a*S-s*L-o*b)*O,e[13]=(t*L-n*S+i*b)*O,e[14]=(g*v-d*M-y*p)*O,e[15]=(c*M-u*v+f*p)*O,this}scale(e){let t=this.elements,{x:n,y:i,z:r}=e;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,{x:s,y:a,z:o}=e,l=r*s,c=r*a;return this.set(l*s+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*s,0,l*o-i*a,c*o+i*s,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,s){return this.set(1,n,r,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:r,_y:s,_z:a,_w:o}=t,l=r+r,c=s+s,u=a+a,f=r*l,h=r*c,d=r*u,g=s*c,y=s*u,m=a*u,p=o*l,v=o*c,_=o*u,{x:M,y:E,z:A}=n;return i[0]=(1-(g+m))*M,i[1]=(h+_)*M,i[2]=(d-v)*M,i[3]=0,i[4]=(h-_)*E,i[5]=(1-(f+m))*E,i[6]=(y+p)*E,i[7]=0,i[8]=(d+v)*A,i[9]=(y-p)*A,i[10]=(1-(f+g))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let s=la.set(i[0],i[1],i[2]).length(),a=la.set(i[4],i[5],i[6]).length(),o=la.set(i[8],i[9],i[10]).length();if(r<0)s=-s;ki.copy(this);let l=1/s,c=1/a,u=1/o;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=c,ki.elements[5]*=c,ki.elements[6]*=c,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,t.setFromRotationMatrix(ki),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,s,a=2e3,o=!1){let l=this.elements,c=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i),d,g;if(o)d=r/(s-r),g=s*r/(s-r);else if(a===2e3)d=-(s+r)/(s-r),g=-2*s*r/(s-r);else if(a===2001)d=-s/(s-r),g=-s*r/(s-r);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,s,a=2e3,o=!1){let l=this.elements,c=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i),d,g;if(o)d=1/(s-r),g=s/(s-r);else if(a===2e3)d=-2/(s-r),g=-(s+r)/(s-r);else if(a===2001)d=-1/(s-r),g=-r/(s-r);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var la=new U,ki=new Ft,T2=new U(0,0,0),E2=new U(1,1,1),kr=new U,f0=new U,yi=new U,Yd=new Ft,Jd=new Zi;class Wi{constructor(e=0,t=0,n=0,i=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],s=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],f=i[6],h=i[10];switch(t){case"XYZ":if(this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-s,r);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-vt(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,r),this._z=0;break;case"ZXY":if(this._x=Math.asin(vt(f,-1,1)),Math.abs(f)<.9999999)this._y=Math.atan2(-u,h),this._z=Math.atan2(-s,l);else this._y=0,this._z=Math.atan2(o,r);break;case"ZYX":if(this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999)this._x=Math.atan2(f,h),this._z=Math.atan2(o,r);else this._x=0,this._z=Math.atan2(-s,l);break;case"YZX":if(this._z=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-vt(s,-1,1)),Math.abs(s)<.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(a,r);else this._x=Math.atan2(-c,h),this._y=0;break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class nl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var A2=0,Kd=new U,ca=new Zi,_r=new Ft,d0=new U,oo=new U,C2=new U,R2=new Zi,jd=new U(1,0,0),Qd=new U(0,1,0),ep=new U(0,0,1),tp={type:"added"},I2={type:"removed"},ua={type:"childadded",child:null},Fc={type:"childremoved",child:null},Oc=!0,Bc=!0;class vn extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A2++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();let e=new U,t=new Wi,n=new Zi,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new lt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=Oc,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ca.setFromAxisAngle(e,t),this.quaternion.multiply(ca),this}rotateOnWorldAxis(e,t){return ca.setFromAxisAngle(e,t),this.quaternion.premultiply(ca),this}rotateX(e){return this.rotateOnAxis(jd,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(ep,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jd,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)d0.copy(e);else d0.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)_r.lookAt(oo,d0,this.up);else _r.lookAt(d0,oo,this.up);if(this.quaternion.setFromRotationMatrix(_r),i)_r.extractRotation(i.matrixWorld),ca.setFromRotationMatrix(_r),this.quaternion.premultiply(ca.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return nt("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tp),ua.child=e,this.dispatchEvent(ua),ua.child=null;else nt("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(I2),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),_r.multiply(e.parent.matrixWorld);return e.applyMatrix4(_r),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tp),ua.child=e,this.dispatchEvent(ua),ua.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,C2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,R2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function r(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(r(e.materials,this.material[o]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(r(e.animations,o))}}if(t){let a=s(e.geometries),o=s(e.materials),l=s(e.textures),c=s(e.images),u=s(e.shapes),f=s(e.skeletons),h=s(e.animations),d=s(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(f.length>0)n.skeletons=f;if(h.length>0)n.animations=h;if(d.length>0)n.nodes=d}return n.object=i,n;function s(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=e}}vn.DEFAULT_UP=new U(0,1,0);class Wt extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}var P2={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,r=null,s=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let g of e.hand.values()){let y=t.getJointPose(g,n),m=this._getHandJoint(l,g);if(y!==null)m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius;m.visible=y!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=c.position.distanceTo(u.position),h=.02,d=.005;if(l.inputState.pinching&&f>h+d)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&f<=h-d)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(r=t.getPose(e.gripSpace,n),r!==null){if(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity);else o.hasLinearVelocity=!1;if(r.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null)i=r;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(P2)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=r!==null;if(l!==null)l.visible=s!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var M1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},vs={h:0,s:0,l:0};function zc(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class ot{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Tt.workingColorSpace){if(e=y2(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=zc(s,r,e+.3333333333333333),this.g=zc(s,r,e),this.b=zc(s,r,e-.3333333333333333)}return Tt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(r){if(r===void 0)return;if(parseFloat(r)<1)it("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);else if(s===6)return this.setHex(parseInt(r,16),t);else it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=M1[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else it("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Tt.workingToColorSpace(qn.copy(this),e),Math.round(vt(qn.r*255,0,255))*65536+Math.round(vt(qn.g*255,0,255))*256+Math.round(vt(qn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(qn.copy(this),t);let{r:n,g:i,b:r}=qn,s=Math.max(n,i,r),a=Math.min(n,i,r),o,l,c=(a+s)/2;if(a===s)o=0,l=0;else{let u=s-a;switch(l=c<=.5?u/(s+a):u/(2-s-a),s){case n:o=(i-r)/u+(i<r?6:0);break;case i:o=(r-n)/u+2;break;case r:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e="srgb"){Tt.workingToColorSpace(qn.copy(this),e);let{r:t,g:n,b:i}=qn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Hi),e.getHSL(vs),Hi.s===0)Hi.h=vs.h;if(vs.s===0)vs.h=Hi.h;let n=Pc(Hi.h,vs.h,t),i=Pc(Hi.s,vs.s,t),r=Pc(Hi.l,vs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var qn=new ot;ot.NAMES=M1;class il extends vn{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Gi=new U,vr=new U,kc=new U,Mr=new U,ha=new U,fa=new U,np=new U,Hc=new U,Gc=new U,Vc=new U,Wc=new an,Xc=new an,Zc=new an;class Tr{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Gi.subVectors(e,t),i.cross(Gi);let r=i.lengthSq();if(r>0)return i.multiplyScalar(1/Math.sqrt(r));return i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Gi.subVectors(i,t),vr.subVectors(n,t),kc.subVectors(e,t);let s=Gi.dot(Gi),a=Gi.dot(vr),o=Gi.dot(kc),l=vr.dot(vr),c=vr.dot(kc),u=s*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,h=(l*o-a*c)*f,d=(s*c-a*o)*f;return r.set(1-h-d,d,h)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Mr)===null)return!1;return Mr.x>=0&&Mr.y>=0&&Mr.x+Mr.y<=1}static getInterpolation(e,t,n,i,r,s,a,o){if(this.getBarycoord(e,t,n,i,Mr)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(r,Mr.x),o.addScaledVector(s,Mr.y),o.addScaledVector(a,Mr.z),o}static getInterpolatedAttribute(e,t,n,i,r,s){return Wc.setScalar(0),Xc.setScalar(0),Zc.setScalar(0),Wc.fromBufferAttribute(e,t),Xc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(Wc,r.x),s.addScaledVector(Xc,r.y),s.addScaledVector(Zc,r.z),s}static isFrontFacing(e,t,n,i){return Gi.subVectors(n,t),vr.subVectors(e,t),Gi.cross(vr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),Gi.cross(vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Tr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Tr.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Tr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,s,a;ha.subVectors(i,n),fa.subVectors(r,n),Hc.subVectors(e,n);let o=ha.dot(Hc),l=fa.dot(Hc);if(o<=0&&l<=0)return t.copy(n);Gc.subVectors(e,i);let c=ha.dot(Gc),u=fa.dot(Gc);if(c>=0&&u<=c)return t.copy(i);let f=o*u-c*l;if(f<=0&&o>=0&&c<=0&&o-c>0)return s=o/(o-c),t.copy(n).addScaledVector(ha,s);Vc.subVectors(e,r);let h=ha.dot(Vc),d=fa.dot(Vc);if(d>=0&&h<=d)return t.copy(r);let g=h*l-o*d;if(g<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(fa,a);let y=c*d-h*u;if(y<=0&&u-c>=0&&h-d>=0)return np.subVectors(r,i),a=(u-c)/(u-c+(h-d)),t.copy(i).addScaledVector(np,a);let m=1/(y+g+f);return s=g*m,a=f*m,t.copy(n).addScaledVector(ha,s).addScaledVector(fa,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ir{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,a=r.count;s<a;s++){if(e.isMesh===!0)e.getVertexPosition(s,Vi);else Vi.fromBufferAttribute(r,s);Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();p0.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();p0.copy(n.boundingBox)}p0.applyMatrix4(e.matrixWorld),this.union(p0)}}let i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(lo),m0.subVectors(this.max,lo),da.subVectors(e.a,lo),pa.subVectors(e.b,lo),ma.subVectors(e.c,lo),!qc(L2,da,pa,ma,m0))return!1;Hr.subVectors(pa,da),Gr.subVectors(ma,pa),Ms.subVectors(da,ma);let t=[0,-Hr.z,Hr.y,0,-Gr.z,Gr.y,0,-Ms.z,Ms.y,Hr.z,0,-Hr.x,Gr.z,0,-Gr.x,Ms.z,0,-Ms.x,-Hr.y,Hr.x,0,-Gr.y,Gr.x,0,-Ms.y,Ms.x,0];if(!qc(t,da,pa,ma,m0))return!1;return g0.crossVectors(Hr,Gr),t=[g0.x,g0.y,g0.z],qc(t,da,pa,ma,m0)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sr),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Sr=[new U,new U,new U,new U,new U,new U,new U,new U],Vi=new U,p0=new Ir,da=new U,pa=new U,ma=new U,Hr=new U,Gr=new U,Ms=new U,lo=new U,m0=new U,g0=new U,Ss=new U,L2=[1,0,0,0,1,0,0,0,1];function qc(e,t,n,i,r){for(let s=0,a=e.length-3;s<=a;s+=3){Ss.fromArray(e,s);let o=r.x*Math.abs(Ss.x)+r.y*Math.abs(Ss.y)+r.z*Math.abs(Ss.z),l=t.dot(Ss),c=n.dot(Ss),u=i.dot(Ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var _n=new U,x0=new _e,D2=0;class Xt extends Rr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?uh(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)x0.fromBufferAttribute(this,t),x0.applyMatrix3(e),this.setXY(t,x0.x,x0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_2(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):v2(e,this.array)}}class rl extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class sl extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Zt extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var N2=new Ir,co=new U,$c=new U;class Fs{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else N2.setFromPoints(e).getCenter(n);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(co,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else $c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add($c)),this.expandByPoint(co.copy(e.center).sub($c));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var U2=0,Ai=new Ft,Yc=new vn,ga=new U,_i=new Ir,uo=new Ir,Qi=new U,b0=new U,y0=new U;class hn extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(g2(e)?sl:rl)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,n){return Ai.makeTranslation(e,t,n),this.applyMatrix4(Ai),this}scale(e,t,n){return Ai.makeScale(e,t,n),this.applyMatrix4(Ai),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}if(e.length>t.count)it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Ir;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];if(_i.setFromBufferAttribute(r),this.morphTargetsRelative)b0.addVectors(this.boundingBox.min,_i.min),y0.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(b0),this.boundingBox.expandByPoint(y0);else this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Fs;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let a=t[r];if(uo.setFromBufferAttribute(a),this.morphTargetsRelative)b0.addVectors(_i.min,uo.min),y0.addVectors(_i.max,uo.max),_i.expandByPoint(b0),_i.expandByPoint(y0);else _i.expandByPoint(uo.min),_i.expandByPoint(uo.max)}_i.getCenter(n);let i=0;for(let r=0,s=e.count;r<s;r++)Qi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Qi));if(t)for(let r=0,s=t.length;r<s;r++){let a=t[r],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Qi.fromBufferAttribute(a,l),o)ga.fromBufferAttribute(e,l),Qi.add(ga);i=Math.max(i,n.distanceToSquared(Qi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:r}=t,s=this.getAttribute("tangent");if(s===void 0||s.count!==n.count)s=new Xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",s);let a=[],o=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)a[S]=new U,o[S]=new U;let c=new U,u=new U,f=new U,h=new _e,d=new _e,g=new _e,y=new U,m=new U;function p(S,C,L){l[S]=l[C]=l[L]=1,c.fromBufferAttribute(n,S),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,L),h.fromBufferAttribute(r,S),d.fromBufferAttribute(r,C),g.fromBufferAttribute(r,L),u.sub(c),f.sub(c),d.sub(h),g.sub(h);let I=1/(d.x*g.y-g.x*d.y);if(!isFinite(I))return;y.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(I),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),a[S].add(y),a[C].add(y),a[L].add(y),o[S].add(m),o[C].add(m),o[L].add(m)}let v=this.groups;if(v.length===0)v=[{start:0,count:e.count}];for(let S=0,C=v.length;S<C;++S){let L=v[S],{start:I,count:V}=L;for(let z=I,O=Math.min(e.count,I+V);z<O;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new U,M=new U,E=new U,A=new U;function b(S){E.fromBufferAttribute(i,S),A.copy(E);let C=a[S];if(_.copy(C),_.sub(E.multiplyScalar(E.dot(C))).normalize(),_.lengthSq()===0){if(Math.abs(A.x)<.9)_.set(1,0,0);else _.set(0,1,0);_.crossVectors(A,_).normalize()}M.crossVectors(A,C);let I=M.dot(o[S])<0?-1:1;s.setXYZW(S,_.x,_.y,_.z,I)}for(let S=0,C=n.count;S<C;++S)if(l[S])b(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,u=new U;if(e)for(let f=0,h=e.count;f<h;f+=3){let d=e.getX(f+0),g=e.getX(f+1),y=e.getX(f+2);i.fromBufferAttribute(t,d),r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),c.subVectors(s,r),u.subVectors(i,r),c.cross(u),a.fromBufferAttribute(n,d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),c.subVectors(s,r),u.subVectors(i,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qi.fromBufferAttribute(e,t),Qi.normalize(),e.setXYZ(t,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:u}=a,f=new l.constructor(o.length*c),h=0,d=0;for(let g=0,y=o.length;g<y;g++){if(a.isInterleavedBufferAttribute)h=o[g]*a.data.stride+a.offset;else h=o[g]*c;for(let m=0;m<c;m++)f[d++]=l[h++]}return new Xt(f,c,u)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new hn,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let o=[],l=r[a];for(let c=0,u=l.length;c<u;c++){let f=l[c],h=e(f,n);o.push(h)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,o=s.length;a<o;a++){let l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,f=l.length;u<f;u++){let h=l[u];c.push(h.toJSON(e.data))}if(c.length>0)i[o]=c,r=!0}if(r)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;if(s.length>0)e.data.groups=JSON.parse(JSON.stringify(s));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],u=r[l];for(let f=0,h=u.length;f<h;f++)c.push(u[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,c=s.length;l<c;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Jc=new U,F2=new U,O2=new lt;class tr{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Jc.subVectors(n,t).cross(F2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Jc),r=this.normal.dot(i);if(r===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/r;if(n===!0&&(s<0||s>1))return null;return t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||O2.getNormalMatrix(e),i=this.coplanarPoint(Jc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var B2=0;class Os extends Rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B2++}),this.uuid=Ca(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((r)=>r.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(r){let s=[];for(let a in r){let o=r[a];delete o.metadata,s.push(o)}return s}if(t){let r=i(e.textures),s=i(e.images);if(r.length>0)n.textures=r;if(s.length>0)n.images=s}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new ot().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new tr().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new _e().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var wr=new U,Kc=new U,_0=new U,v0=new U;class ph{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wr.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return wr.copy(this.origin).addScaledVector(this.direction,t),wr.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Kc.copy(e).add(t).multiplyScalar(.5),_0.copy(t).sub(e).normalize(),v0.copy(this.origin).sub(Kc);let r=e.distanceTo(t)*.5,s=-this.direction.dot(_0),a=v0.dot(this.direction),o=-v0.dot(_0),l=v0.lengthSq(),c=Math.abs(1-s*s),u,f,h,d;if(c>0)if(u=s*o-a,f=s*a-o,d=r*c,u>=0)if(f>=-d)if(f<=d){let g=1/c;u*=g,f*=g,h=u*(u+s*f+2*a)+f*(s*u+f+2*o)+l}else f=r,u=Math.max(0,-(s*f+a)),h=-u*u+f*(f+2*o)+l;else f=-r,u=Math.max(0,-(s*f+a)),h=-u*u+f*(f+2*o)+l;else if(f<=-d)u=Math.max(0,-(-s*r+a)),f=u>0?-r:Math.min(Math.max(-r,-o),r),h=-u*u+f*(f+2*o)+l;else if(f<=d)u=0,f=Math.min(Math.max(-r,-o),r),h=f*(f+2*o)+l;else u=Math.max(0,-(s*r+a)),f=u>0?r:Math.min(Math.max(-r,-o),r),h=-u*u+f*(f+2*o)+l;else f=s>0?-r:r,u=Math.max(0,-(s*f+a)),h=-u*u+f*(f+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Kc).addScaledVector(_0,f);return h}intersectSphere(e,t){if(e.radius<0)return null;wr.subVectors(e.center,this.origin);let n=wr.dot(this.direction),i=wr.dot(wr)-n*n,r=e.radius*e.radius;if(i>r)return null;let s=Math.sqrt(r-i),a=n-s,o=n+s;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,r,s,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;if(l>=0)n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l;else n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l;if(c>=0)r=(e.min.y-f.y)*c,s=(e.max.y-f.y)*c;else r=(e.max.y-f.y)*c,s=(e.min.y-f.y)*c;if(n>s||r>i)return null;if(r>n||isNaN(n))n=r;if(s<i||isNaN(i))i=s;if(u>=0)a=(e.min.z-f.z)*u,o=(e.max.z-f.z)*u;else a=(e.max.z-f.z)*u,o=(e.min.z-f.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,wr)!==null}intersectTriangle(e,t,n,i,r){let s=this.origin,a=this.direction,{x:o,y:l,z:c}=a,u=e.x-s.x,f=e.y-s.y,h=e.z-s.z,d=t.x-s.x,g=t.y-s.y,y=t.z-s.z,m=n.x-s.x,p=n.y-s.y,v=n.z-s.z,_=Math.abs(o),M=Math.abs(l),E=Math.abs(c),A,b,S,C,L,I,V,z,O,K,ie,W;if(_>=M&&_>=E)if(S=o,I=u,O=d,W=m,o>=0)A=l,b=c,C=f,L=h,V=g,z=y,K=p,ie=v;else A=c,b=l,C=h,L=f,V=y,z=g,K=v,ie=p;else if(M>=E)if(S=l,I=f,O=g,W=p,l>=0)A=c,b=o,C=h,L=u,V=y,z=d,K=v,ie=m;else A=o,b=c,C=u,L=h,V=d,z=y,K=m,ie=v;else if(S=c,I=h,O=y,W=v,c>=0)A=o,b=l,C=u,L=f,V=d,z=g,K=m,ie=p;else A=l,b=o,C=f,L=u,V=g,z=d,K=p,ie=m;if(S===0)return null;let se=A/S,Q=b/S,ne=1/S,Ue=C-se*I,Le=L-Q*I,re=V-se*O,he=z-Q*O,ze=K-se*W,Ye=ie-Q*W,qe=ze*he-Ye*re,De=Ue*Ye-Le*ze,It=re*Le-he*Ue;if(i){if(qe<0||De<0||It<0)return null}else if((qe<0||De<0||It<0)&&(qe>0||De>0||It>0))return null;let mt=qe+De+It;if(mt===0)return null;let Qe=ne*(qe*I+De*O+It*W);if(mt>0?Qe<0:Qe>0)return null;return this.at(Qe/mt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class li extends Os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var ip=new Ft,ws=new ph,M0=new Fs,rp=new U,S0=new U,w0=new U,T0=new U,sp=new U,ap=new U,op=new U,E0=new _e,A0=new _e,C0=new _e,jc=new an,R0=new an,lp=new U,I0=new U;class St extends vn{constructor(e=new hn,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],s=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){R0.setScalar(0);for(let l=0,c=s.length;l<c;l++){let u=o[l];if(u===0)continue;if(jc.fromBufferAttribute(s[l],t),a)R0.addScaledVector(jc,u);else R0.addScaledVector(jc.sub(n),u)}n.add(R0)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(M0.copy(n.boundingSphere),M0.applyMatrix4(r),ws.copy(e.ray).recast(e.near),M0.containsPoint(ws.origin)===!1){if(ws.intersectSphere(M0,rp)===null)return;if(ws.origin.distanceToSquared(rp)>(e.far-e.near)**2)return}if(ip.copy(r).invert(),ws.copy(e.ray).applyMatrix4(ip),n.boundingBox!==null){if(ws.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ws)}_computeIntersections(e,t,n){let i,r=this.geometry,s=this.material,a=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,{groups:f,drawRange:h}=r;if(a!==null)if(Array.isArray(s))for(let d=0,g=f.length;d<g;d++){let y=f[d],m=s[y.materialIndex],p=Math.max(y.start,h.start),v=Math.min(a.count,Math.min(y.start+y.count,h.start+h.count));for(let _=p,M=v;_<M;_+=3){let E=a.getX(_),A=a.getX(_+1),b=a.getX(_+2);if(i=P0(this,m,e,n,l,c,u,E,A,b),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let d=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let y=d,m=g;y<m;y+=3){let p=a.getX(y),v=a.getX(y+1),_=a.getX(y+2);if(i=P0(this,s,e,n,l,c,u,p,v,_),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(s))for(let d=0,g=f.length;d<g;d++){let y=f[d],m=s[y.materialIndex],p=Math.max(y.start,h.start),v=Math.min(o.count,Math.min(y.start+y.count,h.start+h.count));for(let _=p,M=v;_<M;_+=3){let E=_,A=_+1,b=_+2;if(i=P0(this,m,e,n,l,c,u,E,A,b),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let d=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let y=d,m=g;y<m;y+=3){let p=y,v=y+1,_=y+2;if(i=P0(this,s,e,n,l,c,u,p,v,_),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function z2(e,t,n,i,r,s,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,s,r,!0,o);else l=i.intersectTriangle(r,s,a,t.side===0,o);if(l===null)return null;I0.copy(o),I0.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(I0);if(c<n.near||c>n.far)return null;return{distance:c,point:I0.clone(),object:e}}function P0(e,t,n,i,r,s,a,o,l,c){e.getVertexAttribute("position",o,S0),e.getVertexAttribute("position",l,w0),e.getVertexAttribute("position",c,T0);let u=z2(e,t,n,i,S0,w0,T0,lp);if(u){let f=new U;if(Tr.getBarycoord(lp,S0,w0,T0,f),r)e.getVertexAttribute("uv",o,E0),e.getVertexAttribute("uv",l,A0),e.getVertexAttribute("uv",c,C0),u.uv=new _e().addScaledVector(E0,f.x).addScaledVector(A0,f.y).addScaledVector(C0,f.z);if(s)e.getVertexAttribute("uv1",o,E0),e.getVertexAttribute("uv1",l,A0),e.getVertexAttribute("uv1",c,C0),u.uv1=new _e().addScaledVector(E0,f.x).addScaledVector(A0,f.y).addScaledVector(C0,f.z);if(a){if(e.getVertexAttribute("normal",o,sp),e.getVertexAttribute("normal",l,ap),e.getVertexAttribute("normal",c,op),u.normal=new U().addScaledVector(sp,f.x).addScaledVector(ap,f.y).addScaledVector(op,f.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let h={a:o,b:l,c,normal:new U,materialIndex:0};Tr.getNormal(S0,w0,T0,h.normal),u.face=h,u.barycoord=f}return u}class al extends On{constructor(e=null,t=1,n=1,i,r,s,a,o,l=1003,c=1003,u,f){super(null,s,a,o,l,c,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class H0 extends Xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var xa=new Ft,cp=new Ft,L0=[],up=new Ir,k2=new Ft,ho=new St,fo=new Fs;class ol extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new H0(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,k2)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Ir;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xa),up.copy(e.boundingBox).applyMatrix4(xa),this.boundingBox.union(up)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Fs;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xa),fo.copy(e.boundingSphere).applyMatrix4(xa),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,s=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)===!1)return;for(let r=0;r<i;r++){this.getMatrixAt(r,xa),cp.multiplyMatrices(n,xa),ho.matrixWorld=cp,ho.raycast(e,L0);for(let s=0,a=L0.length;s<a;s++){let o=L0[s];o.instanceId=r,o.object=this,t.push(o)}L0.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new H0(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new al(new Float32Array(i*this.count),i,this.count,1028,1015);let r=this.morphTexture.source.data.data,s=0;for(let l=0;l<n.length;l++)s+=n[l];let a=this.geometry.morphTargetsRelative?1:1-s,o=i*e;return r[o]=a,r.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Ts=new Fs,H2=new _e(.5,.5),D0=new U;class As{constructor(e=new tr,t=new tr,n=new tr,i=new tr,r=new tr,s=new tr){this.planes=[e,t,n,i,r,s]}set(e,t,n,i,r,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],f=r[6],h=r[7],d=r[8],g=r[9],y=r[10],m=r[11],p=r[12],v=r[13],_=r[14],M=r[15];if(i[0].setComponents(l-s,h-c,m-d,M-p).normalize(),i[1].setComponents(l+s,h+c,m+d,M+p).normalize(),i[2].setComponents(l+a,h+u,m+g,M+v).normalize(),i[3].setComponents(l-a,h-u,m-g,M-v).normalize(),n)i[4].setComponents(o,f,y,_).normalize(),i[5].setComponents(l-o,h-f,m-y,M-_).normalize();else if(i[4].setComponents(l-o,h-f,m-y,M-_).normalize(),t===2e3)i[5].setComponents(l+o,h+f,m+y,M+_).normalize();else if(t===2001)i[5].setComponents(o,f,y,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=H2.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(D0.x=i.normal.x>0?e.max.x:e.min.x,D0.y=i.normal.y>0?e.max.y:e.min.y,D0.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(D0)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var hp=new Ft;class ll{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];if(hp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0)n[i]=new As;n[i].setFromProjectionMatrix(hp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new As;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new ll().copy(this)}}class cl extends On{constructor(e=[],t=301,n,i,r,s,a,o,l,c){super(e,t,n,i,r,s,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ar extends On{constructor(e,t,n,i,r,s,a,o,l){super(e,t,n,i,r,s,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zr extends On{constructor(e,t,n=1014,i,r,s,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,s,a,o,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ul extends Zr{constructor(e,t=1014,n=301,i,r,s=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,i,r,s,a,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class hl extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $n extends hn{constructor(e=1,t=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};let a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let o=[],l=[],c=[],u=[],f=0,h=0;d("z","y","x",-1,-1,n,t,e,s,r,0),d("z","y","x",1,-1,n,t,-e,s,r,1),d("x","z","y",1,1,e,n,t,i,s,2),d("x","z","y",1,-1,e,n,-t,i,s,3),d("x","y","z",1,-1,e,t,n,i,r,4),d("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(u,2));function d(g,y,m,p,v,_,M,E,A,b,S){let C=_/A,L=M/b,I=_/2,V=M/2,z=E/2,O=A+1,K=b+1,ie=0,W=0,se=new U;for(let Q=0;Q<K;Q++){let ne=Q*L-V;for(let Ue=0;Ue<O;Ue++){let Le=Ue*C-I;se[g]=Le*p,se[y]=ne*v,se[m]=z,l.push(se.x,se.y,se.z),se[g]=0,se[y]=0,se[m]=E>0?1:-1,c.push(se.x,se.y,se.z),u.push(Ue/A),u.push(1-Q/b),ie+=1}}for(let Q=0;Q<b;Q++)for(let ne=0;ne<A;ne++){let Ue=f+ne+O*Q,Le=f+ne+O*(Q+1),re=f+(ne+1)+O*(Q+1),he=f+(ne+1)+O*Q;o.push(Ue,Le,he),o.push(Le,re,he),W+=6}a.addGroup(h,W,S),h+=W,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Bs extends hn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],s=[],a=[],o=[],l=new U,c=new _e;s.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let h=n+u/t*i;l.x=e*Math.cos(h),l.y=e*Math.sin(h),s.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(s[f]/e+1)/2,c.y=(s[f+1]/e+1)/2,o.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Bn extends hn{constructor(e=1,t=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),r=Math.floor(r);let c=[],u=[],f=[],h=[],d=0,g=[],y=n/2,m=0;if(p(),s===!1){if(e>0)v(!0);if(t>0)v(!1)}this.setIndex(c),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(h,2));function p(){let _=new U,M=new U,E=0,A=(t-e)/n;for(let b=0;b<=r;b++){let S=[],C=b/r,L=C*(t-e)+e;for(let I=0;I<=i;I++){let V=I/i,z=V*o+a,O=Math.sin(z),K=Math.cos(z);M.x=L*O,M.y=-C*n+y,M.z=L*K,u.push(M.x,M.y,M.z),_.set(O,A,K).normalize(),f.push(_.x,_.y,_.z),h.push(V,1-C),S.push(d++)}g.push(S)}for(let b=0;b<i;b++)for(let S=0;S<r;S++){let C=g[S][b],L=g[S+1][b],I=g[S+1][b+1],V=g[S][b+1];if(e>0||S!==0)c.push(C,L,V),E+=3;if(t>0||S!==r-1)c.push(L,I,V),E+=3}l.addGroup(m,E,0),m+=E}function v(_){let M=d,E=new _e,A=new U,b=0,S=_===!0?e:t,C=_===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,y*C,0),f.push(0,C,0),h.push(.5,.5),d++;let L=d;for(let I=0;I<=i;I++){let z=I/i*o+a,O=Math.cos(z),K=Math.sin(z);A.x=S*K,A.y=y*C,A.z=S*O,u.push(A.x,A.y,A.z),f.push(0,C,0),E.x=O*.5+.5,E.y=K*.5*C+.5,h.push(E.x,E.y),d++}for(let I=0;I<i;I++){let V=M+I,z=L+I;if(_===!0)c.push(z,z+1,V);else c.push(z+1,z,V);b+=3}l.addGroup(m,b,_===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ii extends Bn{constructor(e=1,t=1,n=32,i=1,r=!1,s=0,a=Math.PI*2){super(0,e,t,n,i,r,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(e){return new Ii(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Co extends hn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],s=[];if(a(i),l(n),c(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(s,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(p){let v=new U,_=new U,M=new U;for(let E=0;E<t.length;E+=3)h(t[E+0],v),h(t[E+1],_),h(t[E+2],M),o(v,_,M,p)}function o(p,v,_,M){let E=M+1,A=[];for(let b=0;b<=E;b++){A[b]=[];let S=p.clone().lerp(_,b/E),C=v.clone().lerp(_,b/E),L=E-b;for(let I=0;I<=L;I++)if(I===0&&b===E)A[b][I]=S;else A[b][I]=S.clone().lerp(C,I/L)}for(let b=0;b<E;b++)for(let S=0;S<2*(E-b)-1;S++){let C=Math.floor(S/2);if(S%2===0)f(A[b][C+1]),f(A[b+1][C]),f(A[b][C]);else f(A[b][C+1]),f(A[b+1][C+1]),f(A[b+1][C])}}function l(p){let v=new U;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(p),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function c(){let p=new U;for(let v=0;v<r.length;v+=3){p.x=r[v+0],p.y=r[v+1],p.z=r[v+2];let _=y(p)/2/Math.PI+.5,M=m(p)/Math.PI+.5;s.push(_,1-M)}d(),u()}function u(){for(let p=0;p<s.length;p+=6){let v=s[p+0],_=s[p+2],M=s[p+4],E=Math.max(v,_,M),A=Math.min(v,_,M);if(E>.9&&A<.1){if(v<.2)s[p+0]+=1;if(_<.2)s[p+2]+=1;if(M<.2)s[p+4]+=1}}}function f(p){r.push(p.x,p.y,p.z)}function h(p,v){let _=p*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function d(){let p=new U,v=new U,_=new U,M=new U,E=new _e,A=new _e,b=new _e;for(let S=0,C=0;S<r.length;S+=9,C+=6){p.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(s[C+0],s[C+1]),A.set(s[C+2],s[C+3]),b.set(s[C+4],s[C+5]),M.copy(p).add(v).add(_).divideScalar(3);let L=y(M);g(E,C+0,p,L),g(A,C+2,v,L),g(b,C+4,_,L)}}function g(p,v,_,M){if(M<0&&p.x===1)s[v]=p.x-1;if(_.x===0&&_.z===0)s[v]=M/2/Math.PI+.5}function y(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.vertices,e.indices,e.radius,e.detail)}}class Pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,s;if(t)s=t;else s=e*n[r-1];let a=0,o=r-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-s,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===s)return i/(r-1);let c=n[i],f=n[i+1]-c,h=(s-c)/f;return(i+h)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;if(i<0)i=0;if(r>1)r=1;let s=this.getPoint(i),a=this.getPoint(r),o=t||(s.isVector2?new _e:new U);return o.copy(a).sub(s).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],s=[],a=new U,o=new Ft;for(let h=0;h<=e;h++){let d=h/e;i[h]=this.getTangentAt(d,new U)}r[0]=new U,s[0]=new U;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(u<=l)l=u,n.set(0,1,0);if(f<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),s[h]=s[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(vt(i[h-1].dot(i[h]),-1,1));r[h].applyMatrix4(o.makeRotationAxis(a,d))}s[h].crossVectors(i[h],r[h])}if(t===!0){let h=Math.acos(vt(r[0].dot(r[e]),-1,1));if(h/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0)h=-h;for(let d=1;d<=e;d++)r[d].applyMatrix4(o.makeRotationAxis(i[d],h*d)),s[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ro extends Pi{constructor(e=0,t=0,n=1,i=1,r=0,s=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new _e){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;while(r<0)r+=i;while(r>i)r-=i;if(r<Number.EPSILON)if(s)r=0;else r=i;if(this.aClockwise===!0&&!s)if(r===i)r=-i;else r=r-i;let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=o-this.aX,h=l-this.aY;o=f*c-h*u+this.aX,l=f*u+h*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class mh extends Ro{constructor(e,t,n,i,r,s){super(e,t,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function gh(){let e=0,t=0,n=0,i=0;function r(s,a,o,l){e=s,t=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,r(a,o,h,d)},calc:function(s){let a=s*s,o=a*s;return e+t*s+n*a+i*o}}}var fp=new U,dp=new U,Qc=new gh,eu=new gh,tu=new gh;class Io extends Pi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,s=(r-(this.closed?0:1))*e,a=Math.floor(s),o=s-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r;else if(o===0&&a===r-1)a=r-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%r];else dp.subVectors(i[0],i[1]).add(i[0]),l=dp;let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r)c=i[(a+2)%r];else fp.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=fp;if(this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(f),h),y=Math.pow(f.distanceToSquared(c),h);if(g<1e-4)g=1;if(d<1e-4)d=g;if(y<1e-4)y=g;Qc.initNonuniformCatmullRom(l.x,u.x,f.x,c.x,d,g,y),eu.initNonuniformCatmullRom(l.y,u.y,f.y,c.y,d,g,y),tu.initNonuniformCatmullRom(l.z,u.z,f.z,c.z,d,g,y)}else if(this.curveType==="catmullrom")Qc.initCatmullRom(l.x,u.x,f.x,c.x,this.tension),eu.initCatmullRom(l.y,u.y,f.y,c.y,this.tension),tu.initCatmullRom(l.z,u.z,f.z,c.z,this.tension);return n.set(Qc.calc(o),eu.calc(o),tu.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function pp(e,t,n,i,r){let s=(i-t)*.5,a=(r-n)*.5,o=e*e,l=e*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*e+n}function G2(e,t){let n=1-e;return n*n*t}function V2(e,t){return 2*(1-e)*e*t}function W2(e,t){return e*e*t}function mo(e,t,n,i){return G2(e,t)+V2(e,n)+W2(e,i)}function X2(e,t){let n=1-e;return n*n*n*t}function Z2(e,t){let n=1-e;return 3*n*n*e*t}function q2(e,t){return 3*(1-e)*e*e*t}function $2(e,t){return e*e*e*t}function go(e,t,n,i,r){return X2(e,t)+Z2(e,n)+q2(e,i)+$2(e,r)}class fl extends Pi{constructor(e=new _e,t=new _e,n=new _e,i=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new _e){let n=t,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(go(e,i.x,r.x,s.x,a.x),go(e,i.y,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xh extends Pi{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(go(e,i.x,r.x,s.x,a.x),go(e,i.y,r.y,s.y,a.y),go(e,i.z,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dl extends Pi{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bh extends Pi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pl extends Pi{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(mo(e,i.x,r.x,s.x),mo(e,i.y,r.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yh extends Pi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(mo(e,i.x,r.x,s.x),mo(e,i.y,r.y,s.y),mo(e,i.z,r.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ml extends Pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,i=this.points,r=(i.length-1)*e,s=Math.floor(r),a=r-s,o=i[s===0?s:s-1],l=i[s],c=i[s>i.length-2?i.length-1:s+1],u=i[s>i.length-3?i.length-1:s+2];return n.set(pp(a,o.x,l.x,c.x,u.x),pp(a,o.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new _e().fromArray(i))}return this}}var iu=Object.freeze({__proto__:null,ArcCurve:mh,CatmullRomCurve3:Io,CubicBezierCurve:fl,CubicBezierCurve3:xh,EllipseCurve:Ro,LineCurve:dl,LineCurve3:bh,QuadraticBezierCurve:pl,QuadraticBezierCurve3:yh,SplineCurve:ml});class _h extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new iu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;while(r<i.length){if(i[r]>=n){let s=i[r]-n,a=this.curves[r],o=a.getLength(),l=o===0?0:1-s/o;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let s=r[i],a=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new iu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class G0 extends _h{constructor(e){if(super(),this.type="Path",this.currentPoint=new _e,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dl(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new pl(this.currentPoint.clone(),new _e(e,t),new _e(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,s){let a=new fl(this.currentPoint.clone(),new _e(e,t),new _e(n,i),new _e(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ml(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,s){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,r,s),this}absarc(e,t,n,i,r,s){return this.absellipse(e,t,n,n,i,r,s),this}ellipse(e,t,n,i,r,s,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,r,s,a,o),this}absellipse(e,t,n,i,r,s,a,o){let l=new Ro(e,t,n,i,r,s,a,o);if(this.curves.length>0){let u=l.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class qr extends G0{constructor(e){super(e),this.uuid=Ca(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new G0().fromJSON(i))}return this}}function Y2(e,t,n=2){let i=t&&t.length,r=i?t[0]*n:e.length,s=S1(e,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i)s=ex(e,t,s,n);if(e.length>80*n){o=e[0],l=e[1];let u=o,f=l;for(let h=n;h<r;h+=n){let d=e[h],g=e[h+1];if(d<o)o=d;if(g<l)l=g;if(d>u)u=d;if(g>f)f=g}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return bo(s,a,n,o,l,c,0),a}function S1(e,t,n,i,r){let s;if(r===hx(e,t,n,i)>0)for(let a=t;a<n;a+=i)s=mp(a/i|0,e[a],e[a+1],s);else for(let a=n-i;a>=t;a-=i)s=mp(a/i|0,e[a],e[a+1],s);if(s&&Sa(s,s.next))_o(s),s=s.next;return s}function Cs(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Sa(n,n.next)||dn(n.prev,n,n.next)===0)){if(_o(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function bo(e,t,n,i,r,s,a){if(!e)return;if(!a&&s)sx(e,i,r,s);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(s?K2(e,i,r,s):J2(e)){t.push(l.i,e.i,c.i),_o(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)bo(Cs(e),t,n,i,r,s,1);else if(a===1)e=j2(Cs(e),t),bo(e,t,n,i,r,s,2);else if(a===2)Q2(e,t,n,i,r,s);break}}}function J2(e){let t=e.prev,n=e,i=e.next;if(dn(t,n,i)>=0)return!1;let r=t.x,s=n.x,a=i.x,o=t.y,l=n.y,c=i.y,u=Math.min(r,s,a),f=Math.min(o,l,c),h=Math.max(r,s,a),d=Math.max(o,l,c),g=i.next;while(g!==t){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&po(r,o,s,l,a,c,g.x,g.y)&&dn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function K2(e,t,n,i){let r=e.prev,s=e,a=e.next;if(dn(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,f=s.y,h=a.y,d=Math.min(o,l,c),g=Math.min(u,f,h),y=Math.max(o,l,c),m=Math.max(u,f,h),p=ru(d,g,t,n,i),v=ru(y,m,t,n,i),{prevZ:_,nextZ:M}=e;while(_&&_.z>=p&&M&&M.z<=v){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&po(o,u,l,f,c,h,_.x,_.y)&&dn(_.prev,_,_.next)>=0)return!1;if(_=_.prevZ,M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&po(o,u,l,f,c,h,M.x,M.y)&&dn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(_&&_.z>=p){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&po(o,u,l,f,c,h,_.x,_.y)&&dn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}while(M&&M.z<=v){if(M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&po(o,u,l,f,c,h,M.x,M.y)&&dn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function j2(e,t){let n=e;do{let i=n.prev,r=n.next.next;if(!Sa(i,r)&&T1(i,n,n.next,r)&&yo(i,r)&&yo(r,i))t.push(i.i,n.i,r.i),_o(n),_o(n.next),n=e=r;n=n.next}while(n!==e);return Cs(n)}function Q2(e,t,n,i,r,s){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&lx(a,o)){let l=E1(a,o);a=Cs(a,a.next),l=Cs(l,l.next),bo(a,t,n,i,r,s,0),bo(l,t,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==e)}function ex(e,t,n,i){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*i,l=s<a-1?t[s+1]*i:e.length,c=S1(e,o,l,i,!1);if(c===c.next)c.steiner=!0;r.push(ox(c))}r.sort(tx);for(let s=0;s<r.length;s++)n=nx(r[s],n);return n}function tx(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),r=(t.next.y-t.y)/(t.next.x-t.x);n=i-r}}return n}function nx(e,t){let n=ix(e,t);if(!n)return t;let i=E1(n,e);return Cs(i,i.next),Cs(n,n.next)}function ix(e,t){let n=t,{x:i,y:r}=e,s=-1/0,a;if(Sa(e,n))return n;do{if(Sa(e,n.next))return n.next;else if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let f=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>s){if(s=f,a=n.x<n.next.x?n:n.next,f===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&w1(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){let f=Math.abs(r-n.y)/(i-n.x);if(yo(n,e)&&(f<u||f===u&&(n.x>a.x||n.x===a.x&&rx(a,n))))a=n,u=f}n=n.next}while(n!==o);return a}function rx(e,t){return dn(e.prev,e,t.prev)<0&&dn(t.next,e,e.next)<0}function sx(e,t,n,i){let r=e;do{if(r.z===0)r.z=ru(r.x,r.y,t,n,i);r.prevZ=r.prev,r.nextZ=r.next,r=r.next}while(r!==e);r.prevZ.nextZ=null,r.prevZ=null,ax(r)}function ax(e){let t,n=1;do{let i=e,r;e=null;let s=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))r=i,i=i.nextZ,o--;else r=a,a=a.nextZ,l--;if(s)s.nextZ=r;else e=r;r.prevZ=s,s=r}i=a}s.nextZ=null,n*=2}while(t>1);return e}function ru(e,t,n,i,r){return e=(e-n)*r|0,t=(t-i)*r|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function ox(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function w1(e,t,n,i,r,s,a,o){return(r-a)*(t-o)>=(e-a)*(s-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function po(e,t,n,i,r,s,a,o){return!(e===a&&t===o)&&w1(e,t,n,i,r,s,a,o)}function lx(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!cx(e,t)&&(yo(e,t)&&yo(t,e)&&ux(e,t)&&(dn(e.prev,e,t.prev)||dn(e,t.prev,t))||Sa(e,t)&&dn(e.prev,e,e.next)>0&&dn(t.prev,t,t.next)>0)}function dn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sa(e,t){return e.x===t.x&&e.y===t.y}function T1(e,t,n,i){let r=U0(dn(e,t,n)),s=U0(dn(e,t,i)),a=U0(dn(n,i,e)),o=U0(dn(n,i,t));if(r!==s&&a!==o)return!0;if(r===0&&N0(e,n,t))return!0;if(s===0&&N0(e,i,t))return!0;if(a===0&&N0(n,e,i))return!0;if(o===0&&N0(n,t,i))return!0;return!1}function N0(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function U0(e){return e>0?1:e<0?-1:0}function cx(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&T1(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function yo(e,t){return dn(e.prev,e,e.next)<0?dn(e,t,e.next)>=0&&dn(e,e.prev,t)>=0:dn(e,t,e.prev)<0||dn(e,e.next,t)<0}function ux(e,t){let n=e,i=!1,r=(e.x+t.x)/2,s=(e.y+t.y)/2;do{if(n.y>s!==n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function E1(e,t){let n=su(e.i,e.x,e.y),i=su(t.i,t.x,t.y),r=e.next,s=t.prev;return e.next=t,t.prev=e,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function mp(e,t,n,i){let r=su(e,t,n);if(!i)r.prev=r,r.next=r;else r.next=i.next,r.prev=i,i.next.prev=r,i.next=r;return r}function _o(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function su(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hx(e,t,n,i){let r=0;for(let s=t,a=n-i;s<n;s+=i)r+=(e[a]-e[s])*(e[s+1]+e[a+1]),a=s;return r}class A1{static triangulate(e,t,n=2){return Y2(e,t,n)}}class Es{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Es.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];gp(e),xp(n,e);let s=e.length;t.forEach(gp);for(let o=0;o<t.length;o++)i.push(s),s+=t[o].length,xp(n,t[o]);let a=A1.triangulate(n,i);for(let o=0;o<a.length;o+=3)r.push(a.slice(o,o+3));return r}}function gp(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function xp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class $r extends hn{constructor(e=new qr([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];s(l)}this.setAttribute("position",new Zt(i,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function s(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:h-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:fx,v,_=!1,M,E,A,b;if(m){v=m.getSpacedPoints(c),_=!0,f=!1;let le=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(c,le),E=new U,A=new U,b=new U}if(!f)y=0,h=0,d=0,g=0;let S=a.extractPoints(l),{shape:C,holes:L}=S;if(!Es.isClockWise(C))C=C.reverse();for(let le=0,me=L.length;le<me;le++){let xe=L[le];if(Es.isClockWise(xe))L[le]=xe.reverse()}function V(le){let Ne=le[0];for(let Fe=1;Fe<=le.length;Fe++){let Je=Fe%le.length,Ze=le[Je],yt=Ze.x-Ne.x,xt=Ze.y-Ne.y,Nt=yt*yt+xt*xt,N=Math.max(Math.abs(Ze.x),Math.abs(Ze.y),Math.abs(Ne.x),Math.abs(Ne.y)),wn=10000000000000001e-36*N*N;if(Nt<=wn){le.splice(Je,1),Fe--;continue}Ne=Ze}}V(C),L.forEach(V);let z=L.length,O=C;for(let le=0;le<z;le++){let me=L[le];C=C.concat(me)}function K(le,me,xe){if(!me)nt("ExtrudeGeometry: vec does not exist");return le.clone().addScaledVector(me,xe)}let ie=C.length;function W(le,me,xe){let Ne,Fe,Je,Ze=le.x-me.x,yt=le.y-me.y,xt=xe.x-le.x,Nt=xe.y-le.y,N=Ze*Ze+yt*yt,wn=Ze*Nt-yt*xt;if(Math.abs(wn)>Number.EPSILON){let ht=Math.sqrt(N),bn=Math.sqrt(xt*xt+Nt*Nt),ve=me.x-yt/ht,Ht=me.y+Ze/ht,tt=xe.x-Nt/bn,at=xe.y+xt/bn,Tn=((tt-ve)*Nt-(at-Ht)*xt)/(Ze*Nt-yt*xt);Ne=ve+Ze*Tn-le.x,Fe=Ht+yt*Tn-le.y;let R=Ne*Ne+Fe*Fe;if(R<=2)return new _e(Ne,Fe);else Je=Math.sqrt(R/2)}else{let ht=!1;if(Ze>Number.EPSILON){if(xt>Number.EPSILON)ht=!0}else if(Ze<-Number.EPSILON){if(xt<-Number.EPSILON)ht=!0}else if(Math.sign(yt)===Math.sign(Nt))ht=!0;if(ht)Ne=-yt,Fe=Ze,Je=Math.sqrt(N);else Ne=Ze,Fe=yt,Je=Math.sqrt(N/2)}return new _e(Ne/Je,Fe/Je)}let se=[];for(let le=0,me=O.length,xe=me-1,Ne=le+1;le<me;le++,xe++,Ne++){if(xe===me)xe=0;if(Ne===me)Ne=0;se[le]=W(O[le],O[xe],O[Ne])}let Q=[],ne,Ue=se.concat();for(let le=0,me=z;le<me;le++){let xe=L[le];ne=[];for(let Ne=0,Fe=xe.length,Je=Fe-1,Ze=Ne+1;Ne<Fe;Ne++,Je++,Ze++){if(Je===Fe)Je=0;if(Ze===Fe)Ze=0;ne[Ne]=W(xe[Ne],xe[Je],xe[Ze])}Q.push(ne),Ue=Ue.concat(ne)}let Le;if(y===0)Le=Es.triangulateShape(O,L);else{let le=[],me=[];for(let xe=0;xe<y;xe++){let Ne=xe/y,Fe=h*Math.cos(Ne*Math.PI/2),Je=d*Math.sin(Ne*Math.PI/2)+g;for(let Ze=0,yt=O.length;Ze<yt;Ze++){let xt=K(O[Ze],se[Ze],Je);if(De(xt.x,xt.y,-Fe),Ne===0)le.push(xt)}for(let Ze=0,yt=z;Ze<yt;Ze++){let xt=L[Ze];ne=Q[Ze];let Nt=[];for(let N=0,wn=xt.length;N<wn;N++){let ht=K(xt[N],ne[N],Je);if(De(ht.x,ht.y,-Fe),Ne===0)Nt.push(ht)}if(Ne===0)me.push(Nt)}}Le=Es.triangulateShape(le,me)}let re=Le.length,he=d+g;for(let le=0;le<ie;le++){let me=f?K(C[le],Ue[le],he):C[le];if(!_)De(me.x,me.y,0);else A.copy(M.normals[0]).multiplyScalar(me.x),E.copy(M.binormals[0]).multiplyScalar(me.y),b.copy(v[0]).add(A).add(E),De(b.x,b.y,b.z)}for(let le=1;le<=c;le++)for(let me=0;me<ie;me++){let xe=f?K(C[me],Ue[me],he):C[me];if(!_)De(xe.x,xe.y,u/c*le);else A.copy(M.normals[le]).multiplyScalar(xe.x),E.copy(M.binormals[le]).multiplyScalar(xe.y),b.copy(v[le]).add(A).add(E),De(b.x,b.y,b.z)}for(let le=y-1;le>=0;le--){let me=le/y,xe=h*Math.cos(me*Math.PI/2),Ne=d*Math.sin(me*Math.PI/2)+g;for(let Fe=0,Je=O.length;Fe<Je;Fe++){let Ze=K(O[Fe],se[Fe],Ne);De(Ze.x,Ze.y,u+xe)}for(let Fe=0,Je=L.length;Fe<Je;Fe++){let Ze=L[Fe];ne=Q[Fe];for(let yt=0,xt=Ze.length;yt<xt;yt++){let Nt=K(Ze[yt],ne[yt],Ne);if(!_)De(Nt.x,Nt.y,u+xe);else De(Nt.x,Nt.y+v[c-1].y,v[c-1].x+xe)}}}ze(),Ye();function ze(){let le=i.length/3;if(f){let me=0,xe=ie*me;for(let Ne=0;Ne<re;Ne++){let Fe=Le[Ne];It(Fe[2]+xe,Fe[1]+xe,Fe[0]+xe)}me=c+y*2,xe=ie*me;for(let Ne=0;Ne<re;Ne++){let Fe=Le[Ne];It(Fe[0]+xe,Fe[1]+xe,Fe[2]+xe)}}else{for(let me=0;me<re;me++){let xe=Le[me];It(xe[2],xe[1],xe[0])}for(let me=0;me<re;me++){let xe=Le[me];It(xe[0]+ie*c,xe[1]+ie*c,xe[2]+ie*c)}}n.addGroup(le,i.length/3-le,0)}function Ye(){let le=i.length/3,me=0;qe(O,me),me+=O.length;for(let xe=0,Ne=L.length;xe<Ne;xe++){let Fe=L[xe];qe(Fe,me),me+=Fe.length}n.addGroup(le,i.length/3-le,1)}function qe(le,me){let xe=le.length;while(--xe>=0){let Ne=xe,Fe=xe-1;if(Fe<0)Fe=le.length-1;for(let Je=0,Ze=c+y*2;Je<Ze;Je++){let yt=ie*Je,xt=ie*(Je+1),Nt=me+Ne+yt,N=me+Fe+yt,wn=me+Fe+xt,ht=me+Ne+xt;mt(Nt,N,wn,ht)}}}function De(le,me,xe){o.push(le),o.push(me),o.push(xe)}function It(le,me,xe){Qe(le),Qe(me),Qe(xe);let Ne=i.length/3,Fe=p.generateTopUV(n,i,Ne-3,Ne-2,Ne-1);Ct(Fe[0]),Ct(Fe[1]),Ct(Fe[2])}function mt(le,me,xe,Ne){Qe(le),Qe(me),Qe(Ne),Qe(me),Qe(xe),Qe(Ne);let Fe=i.length/3,Je=p.generateSideWallUV(n,i,Fe-6,Fe-3,Fe-2,Fe-1);Ct(Je[0]),Ct(Je[1]),Ct(Je[3]),Ct(Je[1]),Ct(Je[2]),Ct(Je[3])}function Qe(le){i.push(o[le*3+0]),i.push(o[le*3+1]),i.push(o[le*3+2])}function Ct(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new iu[i.type]().fromJSON(i);return new $r(n,e.options)}}var fx={generateTopUV:function(e,t,n,i,r){let s=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[r*3],u=t[r*3+1];return[new _e(s,a),new _e(o,l),new _e(c,u)]},generateSideWallUV:function(e,t,n,i,r,s){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[r*3],d=t[r*3+1],g=t[r*3+2],y=t[s*3],m=t[s*3+1],p=t[s*3+2];if(Math.abs(o-u)<Math.abs(a-c))return[new _e(a,1-l),new _e(c,1-f),new _e(h,1-g),new _e(y,1-p)];else return[new _e(o,1-l),new _e(u,1-f),new _e(d,1-g),new _e(m,1-p)]}};function dx(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let s=e[i];n.shapes.push(s.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Po extends Co{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Po(e.radius,e.detail)}}class or extends Co{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new or(e.radius,e.detail)}}class Mi extends hn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,s=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=e/a,f=t/o,h=[],d=[],g=[],y=[];for(let m=0;m<c;m++){let p=m*f-s;for(let v=0;v<l;v++){let _=v*u-r;d.push(_,-p,0),g.push(0,0,1),y.push(v/a),y.push(1-m/o)}}for(let m=0;m<o;m++)for(let p=0;p<a;p++){let v=p+l*m,_=p+l*(m+1),M=p+1+l*(m+1),E=p+1+l*m;h.push(v,_,E),h.push(_,M,E)}this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ci extends hn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(s+a,Math.PI),l=0,c=[],u=new U,f=new U,h=[],d=[],g=[],y=[];for(let m=0;m<=n;m++){let p=[],v=m/n,_=s+v*a,M=e*Math.cos(_),E=Math.sqrt(e*e-M*M),A=0;if(m===0&&s===0)A=.5/t;else if(m===n&&o===Math.PI)A=-.5/t;for(let b=0;b<=t;b++){let S=b/t,C=i+S*r;u.x=-E*Math.cos(C),u.y=M,u.z=E*Math.sin(C),d.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),y.push(S+A,1-v),p.push(l++)}c.push(p)}for(let m=0;m<n;m++)for(let p=0;p<t;p++){let v=c[m][p+1],_=c[m][p],M=c[m+1][p],E=c[m+1][p+1];if(m!==0||s>0)h.push(v,_,E);if(m!==n-1||o<Math.PI)h.push(_,M,E)}this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Yr extends hn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,s=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:s,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],u=[],f=new U,h=new U,d=new U;for(let g=0;g<=n;g++){let y=s+g/n*a;for(let m=0;m<=i;m++){let p=m/i*r;h.x=(e+t*Math.cos(y))*Math.cos(p),h.y=(e+t*Math.cos(y))*Math.sin(p),h.z=t*Math.sin(y),l.push(h.x,h.y,h.z),f.x=e*Math.cos(p),f.y=e*Math.sin(p),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),u.push(m/i),u.push(g/n)}}for(let g=1;g<=n;g++)for(let y=1;y<=i;y++){let m=(i+1)*g+y-1,p=(i+1)*(g-1)+y-1,v=(i+1)*(g-1)+y,_=(i+1)*g+y;o.push(m,p,_),o.push(p,v,_)}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function zs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];if(bp(r))if(r.isRenderTargetTexture)it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=r.clone();else if(Array.isArray(r))if(bp(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[n][i]=s}else t[n][i]=r.slice();else t[n][i]=r}}return t}function Yn(e){let t={};for(let n=0;n<e.length;n++){let i=zs(e[n]);for(let r in i)t[r]=i[r]}return t}function bp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function px(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Tt.workingColorSpace}var C1={clone:zs,merge:Yn},mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pr extends Os{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mx,this.fragmentShader=gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=px(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;if(s&&s.isTexture)t.uniforms[i]={type:"t",value:s.toJSON(e).uuid};else if(s&&s.isColor)t.uniforms[i]={type:"c",value:s.getHex()};else if(s&&s.isVector2)t.uniforms[i]={type:"v2",value:s.toArray()};else if(s&&s.isVector3)t.uniforms[i]={type:"v3",value:s.toArray()};else if(s&&s.isVector4)t.uniforms[i]={type:"v4",value:s.toArray()};else if(s&&s.isMatrix3)t.uniforms[i]={type:"m3",value:s.toArray()};else if(s&&s.isMatrix4)t.uniforms[i]={type:"m4",value:s.toArray()};else t.uniforms[i]={value:s}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ot().setHex(i.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new an().fromArray(i.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Mh extends Pr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bt extends Os{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ot(16777215),this.specular=new ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sh extends Os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wh extends Os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ba(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function F0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class ks{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let s;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}s=t.length;break t}if(!(e>=r)){let a=t[1];if(e<a)n=2,r=a;for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=t[--n-1],e>=r)break e}s=n,n=0;break t}break n}while(n<s){let a=n+s>>>1;if(e<t[a])s=a;else n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)t[s]=n[r+s];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Th extends ks{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,s=e+1,a=i[r],o=i[s];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,a=2*t-n;break;case 2402:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,o=2*n-t;break;case 2402:s=1,o=n+i[1]-i[0];break;default:s=e-1,o=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,h=this._weightNext,d=(n-t)/(i-t),g=d*d,y=g*d,m=-f*y+2*f*g-f*d,p=(1+f)*y+(-1.5-2*f)*g+(-.5+f)*d+1,v=(-1-h)*y+(1.5+h)*g+.5*d,_=h*y-h*g;for(let M=0;M!==a;++M)r[M]=m*s[c+M]+p*s[l+M]+v*s[o+M]+_*s[u+M];return r}}class Eh extends ks{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),u=1-c;for(let f=0;f!==a;++f)r[f]=s[l+f]*u+s[o+f]*c;return r}}class Ah extends ks{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ch extends ks{interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let d=(n-t)/(i-t),g=1-d;for(let y=0;y!==a;++y)r[y]=s[l+y]*g+s[o+y]*d;return r}let f=a*2,h=e-1;for(let d=0;d!==a;++d){let g=s[l+d],y=s[o+d],m=h*f+d*2,p=u[m],v=u[m+1],_=e*f+d*2,M=c[_],E=c[_+1],A=bx(n,t,p,M,i);r[d]=R1(A,g,v,E,y)}return r}}function R1(e,t,n,i,r){let s=1-e;return s*s*s*t+3*s*s*e*n+3*s*e*e*i+e*e*e*r}function xx(e,t,n,i,r){let s=1-e;return 3*s*s*(n-t)+6*s*e*(i-n)+3*e*e*(r-i)}function bx(e,t,n,i,r){let s=(e-t)/(r-t);for(let a=0;a<8;a++){let o=R1(s,t,n,i,r)-e;if(Math.abs(o)<1e-10)break;let l=xx(s,t,n,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}class Li{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ba(t,this.TimeBufferType),this.values=ba(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(F0(e.settings))n.settings={inTangents:ba(e.settings.inTangents,Array),outTangents:ba(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ch(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(F0(this.settings))yp(this.settings.inTangents,e),yp(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(F0(this.settings))_p(this.settings.inTangents,e),_p(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,r=0,s=i-1;while(r!==i&&n[r]<e)++r;while(s!==-1&&n[s]>t)--s;if(++s,r!==0||s!==i){if(r>=s)s=Math.max(s,1),r=s-1;let a=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*a,s*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)nt("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,r=n.length;if(r===0)nt("KeyframeTrack: Track is empty.",this),e=!1;let s=null;for(let a=0;a!==r;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){nt("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(s!==null&&s>o){nt("KeyframeTrack: Out of order keys.",this,a,o,s),e=!1;break}s=o}if(i!==void 0){if(b2(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,r=e.length-1,s=1;for(let a=1;a<r;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let u=a*n,f=u-n,h=u+n;for(let d=0;d!==n;++d){let g=t[u+d];if(g!==t[f+d]||g!==t[h+d]){o=!0;break}}}else o=!0;if(o){if(a!==s){e[s]=e[a];let u=a*n,f=s*n;for(let h=0;h!==n;++h)t[f+h]=t[u+h]}++s}}if(r>0){e[s]=e[r];for(let a=r*n,o=s*n,l=0;l!==n;++l)t[o+l]=t[a+l];++s}if(s!==e.length)this.times=e.slice(0,s),this.values=t.slice(0,s*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,F0(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function yp(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function _p(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=2301;class Hs extends Li{constructor(e,t,n){super(e,t,n)}}Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=2300;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class Rh extends Li{constructor(e,t,n,i){super(e,t,n,i)}}Rh.prototype.ValueTypeName="color";class Ih extends Li{constructor(e,t,n,i){super(e,t,n,i)}}Ih.prototype.ValueTypeName="number";class Ph extends ks{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Zi.slerpFlat(r,0,s,l-a,s,l,o);return r}}class gl extends Li{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ph(this.times,this.values,this.getValueSize(),e)}}gl.prototype.ValueTypeName="quaternion";gl.prototype.InterpolantFactoryMethodSmooth=void 0;class Gs extends Li{constructor(e,t,n){super(e,t,n)}}Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=2300;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Lh extends Li{constructor(e,t,n,i){super(e,t,n,i)}}Lh.prototype.ValueTypeName="vector";class Dh{constructor(e,t,n){let i=this,r=!1,s=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,r===!1){if(i.onStart!==void 0)i.onStart(c,s,a)}r=!0},this.itemEnd=function(c){if(s++,i.onProgress!==void 0)i.onProgress(c,s,a);if(s===a){if(r=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let h=l[u],d=l[u+1];if(h.global)h.lastIndex=0;if(h.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var I1=new Dh;class Nh{constructor(e){if(this.manager=e!==void 0?e:I1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Nh.DEFAULT_MATERIAL_NAME="__DEFAULT";class xl extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var nu=new Ft,vp=new U,Mp=new U;class Uh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(vp),Mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){nu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,s=i?i.z/r.x:1,a=i?i.w/r.y:1,o=i?i.x/r.x:0,l=i?i.y/r.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*s,0,0,.5*s+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1);else t.set(.5*s,0,0,.5*s+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1);t.multiply(nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var O0=new U,B0=new Zi,er=new U;class bl extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(O0,B0,er),er.x===1&&er.y===1&&er.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(O0,B0,er.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(O0,B0,er),er.x===1&&er.y===1&&er.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(O0,B0,er.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Vr=new U,Sp=new _e,wp=new _e;class di extends bl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=k0*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return k0*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vr.x,Vr.y).multiplyScalar(-e/Vr.z),Vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vr.x,Vr.y).multiplyScalar(-e/Vr.z)}getViewSize(e,t){return this.getViewBounds(e,Sp,wp),t.subVectors(wp,Sp)}setViewOffset(e,t,n,i,r,s){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=s;r+=s.offsetX*i/o,t-=s.offsetY*n/l,i*=s.width/o,n*=s.height/l}let a=this.filmOffset;if(a!==0)r+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class yl extends bl{constructor(e=-1,t=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,s){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,s=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class P1 extends Uh{constructor(){super(new yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lo extends xl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new P1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class _l extends xl{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}var ya=-90,_a=1;class Do extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new di(ya,_a,e,t);i.layers=this.layers,this.add(i);let r=new di(ya,_a,e,t);r.layers=this.layers,this.add(r);let s=new di(ya,_a,e,t);s.layers=this.layers,this.add(s);let a=new di(ya,_a,e,t);a.layers=this.layers,this.add(a);let o=new di(ya,_a,e,t);o.layers=this.layers,this.add(o);let l=new di(ya,_a,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,s,a,o]=t;for(let l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[r,s,a,o,l,c]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(e.isWebGLRenderer===!0)y=e.state.buffers.depth.getReversed();else y=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,1,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,2,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),y&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(u,f,h),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}}class Fh extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Oh="\\[\\]\\.:\\/",yx=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",_x="[^"+Oh.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Mx=/(WCOD+)?/.source.replace("WCOD",_x),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Tx=new RegExp("^"+vx+Mx+Sx+wx+"$"),Ex=["material","materials","bones","map"],z0=["__proto__","constructor","prototype"];class L1{constructor(e,t,n){let i=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Gt{constructor(e,t,n){this.path=t,this.parsedPath=n||Gt.parseTrackName(t),this.node=Gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Gt(e,t,n);else return new Gt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yx,"")}static parseTrackName(e){let t=Tx.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);if(Ex.indexOf(r)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=r}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let s=0;s<r.length;s++){let a=r[s];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:r}=t;if(!e)e=Gt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(z0.includes(n)||z0.includes(t.objectIndex)||z0.includes(i)||z0.includes(r)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[i];if(s===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[r]!==void 0)r=e.morphTargetDictionary[r]}if(s[r]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else if(s.fromArray!==void 0&&s.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=s;else if(Array.isArray(s))o=this.BindingType.EntireArray,this.resolvedProperty=s;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Gt.Composite=L1;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EM=new Float32Array(1);class D1{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}}function zh(e,t,n,i){let r=Ax(i);switch(n){case 1021:return e*t;case 1028:return e*t/r.components*r.byteLength;case 1029:return e*t/r.components*r.byteLength;case 1030:return e*t*2/r.components*r.byteLength;case 1031:return e*t*2/r.components*r.byteLength;case 1022:return e*t*3/r.components*r.byteLength;case 1023:return e*t*4/r.components*r.byteLength;case 1033:return e*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ax(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)it("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function tm(){let e=null,t=!1,n=null,i=null;function r(s,a){i=e.requestAnimationFrame(r),n(s,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(r),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function Cx(e){let t=new WeakMap;function n(l,c){let{array:u,usage:f}=l,h=u.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=e.HALF_FLOAT;else if(u instanceof Uint16Array)g=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=e.SHORT;else if(u instanceof Uint32Array)g=e.UNSIGNED_INT;else if(u instanceof Int32Array)g=e.INT;else if(u instanceof Int8Array)g=e.BYTE;else if(u instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let{array:f,updateRanges:h}=c;if(e.bindBuffer(u,l),h.length===0)e.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let g=1;g<h.length;g++){let y=h[d],m=h[g];if(m.start<=y.start+y.count+1)y.count=Math.max(y.count,m.start+m.count-y.start);else++d,h[d]=m}h.length=d+1;for(let g=0,y=h.length;g<y;g++){let m=h[g];e.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=t.get(l);if(!f||f.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ix=`#ifdef USE_ALPHAHASH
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
#endif`,Px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ux=`#ifdef USE_AOMAP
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
#endif`,Fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ox=`#ifdef USE_BATCHING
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
#endif`,Bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gx=`#ifdef USE_IRIDESCENCE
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
#endif`,Vx=`#ifdef USE_BUMPMAP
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jx=`#define PI 3.141592653589793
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
} // validated`,Qx=`vec3 transformedNormal = objectNormal;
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
#endif`,eb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ib=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rb="gl_FragColor = linearToOutputTexel( gl_FragColor );",sb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ab=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lb=`#ifdef USE_ENVMAP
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
#endif`,cb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ub=`#ifdef USE_ENVMAP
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
#endif`,hb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,db=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mb=`#ifdef USE_GRADIENTMAP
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
}`,gb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_b=`#ifdef USE_ANISOTROPY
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
#endif`,vb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tb=`PhysicalMaterial material;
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
#endif`,Eb=`uniform sampler2D dfgLUT;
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
}`,Ab=`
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
#endif`,Cb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ib=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Db=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ub=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ob=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bb=`#if defined( USE_POINTS_UV )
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
#endif`,zb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wb=`#ifdef USE_MORPHTARGETS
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
#endif`,Xb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kb=`#ifdef USE_NORMALMAP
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
#endif`,jb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dy=`float getShadowMask() {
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
}`,py=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,my=`#ifdef USE_SKINNING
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
#endif`,gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,by=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ry=`uniform sampler2D t2D;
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform float backgroundBlurriness;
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`#include <common>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
}`,Fy=`#define DISTANCE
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
}`,Oy=`#define DISTANCE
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`uniform float scale;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Gy=`#include <common>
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Wy=`#define LAMBERT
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
}`,Xy=`#define LAMBERT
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
}`,Zy=`#define MATCAP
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
}`,qy=`#define MATCAP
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
}`,$y=`#define NORMAL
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
}`,Yy=`#define NORMAL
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
}`,Jy=`#define PHONG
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
}`,Ky=`#define PHONG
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
}`,jy=`#define STANDARD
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
}`,Qy=`#define STANDARD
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
}`,e3=`#define TOON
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
}`,t3=`#define TOON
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
}`,n3=`uniform float size;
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
}`,i3=`uniform vec3 diffuse;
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
}`,r3=`#include <common>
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
}`,s3=`uniform vec3 color;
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
}`,a3=`uniform float rotation;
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
}`,o3=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Rx,alphahash_pars_fragment:Ix,alphamap_fragment:Px,alphamap_pars_fragment:Lx,alphatest_fragment:Dx,alphatest_pars_fragment:Nx,aomap_fragment:Ux,aomap_pars_fragment:Fx,batching_pars_vertex:Ox,batching_vertex:Bx,begin_vertex:zx,beginnormal_vertex:kx,bsdfs:Hx,iridescence_fragment:Gx,bumpmap_pars_fragment:Vx,clipping_planes_fragment:Wx,clipping_planes_pars_fragment:Xx,clipping_planes_pars_vertex:Zx,clipping_planes_vertex:qx,color_fragment:$x,color_pars_fragment:Yx,color_pars_vertex:Jx,color_vertex:Kx,common:jx,defaultnormal_vertex:Qx,displacementmap_pars_vertex:eb,displacementmap_vertex:tb,emissivemap_fragment:nb,emissivemap_pars_fragment:ib,colorspace_fragment:rb,colorspace_pars_fragment:sb,envmap_fragment:ab,envmap_common_pars_fragment:ob,envmap_pars_fragment:lb,envmap_pars_vertex:cb,envmap_physical_pars_fragment:_b,envmap_vertex:ub,fog_vertex:hb,fog_pars_vertex:fb,fog_fragment:db,fog_pars_fragment:pb,gradientmap_pars_fragment:mb,lightmap_pars_fragment:gb,lights_lambert_fragment:xb,lights_lambert_pars_fragment:bb,lights_pars_begin:yb,lights_toon_fragment:vb,lights_toon_pars_fragment:Mb,lights_phong_fragment:Sb,lights_phong_pars_fragment:wb,lights_physical_fragment:Tb,lights_physical_pars_fragment:Eb,lights_fragment_begin:Ab,lights_fragment_maps:Cb,lights_fragment_end:Rb,lightprobes_pars_fragment:Ib,logdepthbuf_fragment:Pb,logdepthbuf_pars_fragment:Lb,logdepthbuf_pars_vertex:Db,logdepthbuf_vertex:Nb,map_fragment:Ub,map_pars_fragment:Fb,map_particle_fragment:Ob,map_particle_pars_fragment:Bb,metalnessmap_fragment:zb,metalnessmap_pars_fragment:kb,morphinstance_vertex:Hb,morphcolor_vertex:Gb,morphnormal_vertex:Vb,morphtarget_pars_vertex:Wb,morphtarget_vertex:Xb,normal_fragment_begin:Zb,normal_fragment_maps:qb,normal_pars_fragment:$b,normal_pars_vertex:Yb,normal_vertex:Jb,normalmap_pars_fragment:Kb,clearcoat_normal_fragment_begin:jb,clearcoat_normal_fragment_maps:Qb,clearcoat_pars_fragment:ey,iridescence_pars_fragment:ty,opaque_fragment:ny,packing:iy,premultiplied_alpha_fragment:ry,project_vertex:sy,dithering_fragment:ay,dithering_pars_fragment:oy,roughnessmap_fragment:ly,roughnessmap_pars_fragment:cy,shadowmap_pars_fragment:uy,shadowmap_pars_vertex:hy,shadowmap_vertex:fy,shadowmask_pars_fragment:dy,skinbase_vertex:py,skinning_pars_vertex:my,skinning_vertex:gy,skinnormal_vertex:xy,specularmap_fragment:by,specularmap_pars_fragment:yy,tonemapping_fragment:_y,tonemapping_pars_fragment:vy,transmission_fragment:My,transmission_pars_fragment:Sy,uv_pars_fragment:wy,uv_pars_vertex:Ty,uv_vertex:Ey,worldpos_vertex:Ay,background_vert:Cy,background_frag:Ry,backgroundCube_vert:Iy,backgroundCube_frag:Py,cube_vert:Ly,cube_frag:Dy,depth_vert:Ny,depth_frag:Uy,distance_vert:Fy,distance_frag:Oy,equirect_vert:By,equirect_frag:zy,linedashed_vert:ky,linedashed_frag:Hy,meshbasic_vert:Gy,meshbasic_frag:Vy,meshlambert_vert:Wy,meshlambert_frag:Xy,meshmatcap_vert:Zy,meshmatcap_frag:qy,meshnormal_vert:$y,meshnormal_frag:Yy,meshphong_vert:Jy,meshphong_frag:Ky,meshphysical_vert:jy,meshphysical_frag:Qy,meshtoon_vert:e3,meshtoon_frag:t3,points_vert:n3,points_frag:i3,shadow_vert:r3,shadow_frag:s3,sprite_vert:a3,sprite_frag:o3};class Tl extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new cl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $n(5,5,5),r=new Pr({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pi,blending:Rs});r.uniforms.tEquirect.value=t;let s=new St(i,r),a=t.minFilter;if(t.minFilter===Aa)t.minFilter=Ci;return new Do(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(r)}}class Vh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Do(1,10,null),this._boxMesh=new St(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Is||e.mapping===Wr){if(this._cubemapMaterial===null)this._cubemapMaterial=U1(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=N1(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=U1(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=N1(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Sl(e,t,n){return new Tl(e,{minFilter:Aa,generateMipmaps:t,type:sr,colorSpace:nh,depthBuffer:n})}function Ra(e,t,n){return new Pr({name:e,uniforms:t,vertexShader:gt.cube_vert,fragmentShader:n,side:pi,blending:Rs,depthTest:!1,depthWrite:!1})}function N1(e){return Ra(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function U1(e){return Ra(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var l3=256,F1=256,c3=512;class nm{constructor(e){this._cubeMapGenerator=new Vh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,s=Math.min(Math.max(el(6/r),16),l3),a=Math.min(2*s,F1),o=2/a,l=2/s,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);if(n!==null&&n.width!==s)n.dispose(),n=null;if(n===null)n=Sl(s,!1,!1),n.texture.minFilter=Ci;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=u3();let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=s>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Is||e.mapping===Wr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(el(i),F1),c3);if(this._sourceTarget!==null&&this._sourceTarget.width!==r)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Sl(r,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function u3(){return Ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},cr={basic:{uniforms:Yn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Yn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Yn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Yn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Yn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ot(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Yn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Yn([Re.points,Re.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Yn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Yn([Re.common,Re.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Yn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Yn([Re.sprite,Re.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Yn([Re.common,Re.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Yn([Re.lights,Re.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};cr.physical={uniforms:Yn([cr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var vl={r:0,b:0,g:0},h3=new Ft,im=new lt;im.set(-1,0,0,0,1,0,0,0,1);function f3(e,t,n,i,r,s){let a=new ot(0),o=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,g=null;function y(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let b=A.mapping;if((b===Is||b===Wr||b===So||b===wo)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=m(E);else A=t.get(A)}return A}function m(E){let A=E.background,b=d.get(E);if(b===void 0)b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(E,b);let S=E.backgroundBlurriness;if(b.texture!==A||b.version!==A.pmremVersion||b.blurriness!==S){let C=A.image;if(!(C&&(A.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;if(g===null)g=new nm(e);if(b.renderTarget=g.fromTexture(A,S,b.renderTarget),b.texture!==A){if(b.texture!==null)b.texture.removeEventListener("dispose",b.onTextureDispose);A.addEventListener("dispose",b.onTextureDispose),b.texture=A}b.version=A.pmremVersion,b.blurriness=S}return b.renderTarget.texture}function p(E){let A=!1,b=y(E);if(b===null)_(a,o);else if(b&&b.isColor)_(b,1),A=!0;let S=e.xr.getEnvironmentBlendMode();if(S==="additive")n.buffers.color.setClear(0,0,0,1,s);else if(S==="alpha-blend")n.buffers.color.setClear(0,0,0,0,s);if(e.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function v(E,A){let b=y(A);if(b&&b.isCubeTexture){if(c===void 0)c=new St(new $n(1,1,1),new Pr({name:"BackgroundCubeMaterial",uniforms:zs(cr.backgroundCube.uniforms),vertexShader:cr.backgroundCube.vertexShader,fragmentShader:cr.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h3.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(im);if(c.material.toneMapped=Tt.getTransfer(b.colorSpace)!==Jt,u!==b||f!==b.version||h!==e.toneMapping)c.material.needsUpdate=!0,u=b,f=b.version,h=e.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(b&&b.isTexture){if(l===void 0)l=new St(new Mi(2,2),new Pr({name:"BackgroundMaterial",uniforms:zs(cr.background.uniforms),vertexShader:cr.background.vertexShader,fragmentShader:cr.background.fragmentShader,side:Ta,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(b.colorSpace)!==Jt,b.matrixAutoUpdate===!0)b.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(b.matrix),u!==b||f!==b.version||h!==e.toneMapping)l.material.needsUpdate=!0,u=b,f=b.version,h=e.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function _(E,A){E.getRGB(vl,vh(e)),n.buffers.color.setClear(vl.r,vl.g,vl.b,A,s)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(d=new WeakMap,g!==null)g.dispose(),g=null}return{getClearColor:function(){return a},setClearColor:function(E,A=1){a.set(E),o=A,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,_(a,o)},render:p,addToRenderList:v,dispose:M}}function d3(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(I,V,z,O,K){let ie=!1,W=f(I,O,z,V);if(s!==W)s=W,c(s.object);if(ie=d(I,O,z,K),ie)g(I,O,z,K);if(K!==null)t.update(K,e.ELEMENT_ARRAY_BUFFER);if(ie||a){if(a=!1,M(I,V,z,O),K!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(K).buffer)}}function l(){return e.createVertexArray()}function c(I){return e.bindVertexArray(I)}function u(I){return e.deleteVertexArray(I)}function f(I,V,z,O){let K=O.wireframe===!0,ie=i[V.id];if(ie===void 0)ie={},i[V.id]=ie;let W=I.isInstancedMesh===!0?I.id:0,se=ie[W];if(se===void 0)se={},ie[W]=se;let Q=se[z.id];if(Q===void 0)Q={},se[z.id]=Q;let ne=Q[K];if(ne===void 0)ne=h(l()),Q[K]=ne;return ne}function h(I){let V=[],z=[],O=[];for(let K=0;K<n;K++)V[K]=0,z[K]=0,O[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:z,attributeDivisors:O,object:I,attributes:{},index:null}}function d(I,V,z,O){let K=s.attributes,ie=V.attributes,W=0,se=z.getAttributes();for(let Q in se)if(se[Q].location>=0){let Ue=K[Q],Le=ie[Q];if(Le===void 0){if(Q==="instanceMatrix"&&I.instanceMatrix)Le=I.instanceMatrix;if(Q==="instanceColor"&&I.instanceColor)Le=I.instanceColor}if(Ue===void 0)return!0;if(Ue.attribute!==Le)return!0;if(Le&&Ue.data!==Le.data)return!0;W++}if(s.attributesNum!==W)return!0;if(s.index!==O)return!0;return!1}function g(I,V,z,O){let K={},ie=V.attributes,W=0,se=z.getAttributes();for(let Q in se)if(se[Q].location>=0){let Ue=ie[Q];if(Ue===void 0){if(Q==="instanceMatrix"&&I.instanceMatrix)Ue=I.instanceMatrix;if(Q==="instanceColor"&&I.instanceColor)Ue=I.instanceColor}let Le={};if(Le.attribute=Ue,Ue&&Ue.data)Le.data=Ue.data;K[Q]=Le,W++}s.attributes=K,s.attributesNum=W,s.index=O}function y(){let I=s.newAttributes;for(let V=0,z=I.length;V<z;V++)I[V]=0}function m(I){p(I,0)}function p(I,V){let z=s.newAttributes,O=s.enabledAttributes,K=s.attributeDivisors;if(z[I]=1,O[I]===0)e.enableVertexAttribArray(I),O[I]=1;if(K[I]!==V)e.vertexAttribDivisor(I,V),K[I]=V}function v(){let I=s.newAttributes,V=s.enabledAttributes;for(let z=0,O=V.length;z<O;z++)if(V[z]!==I[z])e.disableVertexAttribArray(z),V[z]=0}function _(I,V,z,O,K,ie,W){if(W===!0)e.vertexAttribIPointer(I,V,z,K,ie);else e.vertexAttribPointer(I,V,z,O,K,ie)}function M(I,V,z,O){y();let K=O.attributes,ie=z.getAttributes(),W=V.defaultAttributeValues;for(let se in ie){let Q=ie[se];if(Q.location>=0){let ne=K[se];if(ne===void 0){if(se==="instanceMatrix"&&I.instanceMatrix)ne=I.instanceMatrix;if(se==="instanceColor"&&I.instanceColor)ne=I.instanceColor}if(ne!==void 0){let Ue=ne.normalized,Le=ne.itemSize,re=t.get(ne);if(re===void 0)continue;let{buffer:he,type:ze,bytesPerElement:Ye}=re,qe=ze===e.INT||ze===e.UNSIGNED_INT||ne.gpuType===yu;if(ne.isInterleavedBufferAttribute){let De=ne.data,It=De.isInterleavedBuffer===!0?De.stride:De.itemSize,mt=ne.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let Qe=0;Qe<Q.locationSize;Qe++)p(Q.location+Qe,De.meshPerAttribute);if(I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=De.meshPerAttribute*De.count}else for(let Qe=0;Qe<Q.locationSize;Qe++)m(Q.location+Qe);e.bindBuffer(e.ARRAY_BUFFER,he);for(let Qe=0;Qe<Q.locationSize;Qe++)_(Q.location+Qe,Le/Q.locationSize,ze,Ue,It*Ye,(mt+Le/Q.locationSize*Qe)*Ye,qe)}else{if(ne.isInstancedBufferAttribute){for(let De=0;De<Q.locationSize;De++)p(Q.location+De,ne.meshPerAttribute);if(I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=ne.meshPerAttribute*ne.count}else for(let De=0;De<Q.locationSize;De++)m(Q.location+De);e.bindBuffer(e.ARRAY_BUFFER,he);for(let De=0;De<Q.locationSize;De++)_(Q.location+De,Le/Q.locationSize,ze,Ue,Le*Ye,Le/Q.locationSize*De*Ye,qe)}}else if(W!==void 0){let Ue=W[se];if(Ue!==void 0)switch(Ue.length){case 2:e.vertexAttrib2fv(Q.location,Ue);break;case 3:e.vertexAttrib3fv(Q.location,Ue);break;case 4:e.vertexAttrib4fv(Q.location,Ue);break;default:e.vertexAttrib1fv(Q.location,Ue)}}}}v()}function E(){C();for(let I in i){let V=i[I];for(let z in V){let O=V[z];for(let K in O){let ie=O[K];for(let W in ie)u(ie[W].object),delete ie[W];delete O[K]}}delete i[I]}}function A(I){if(i[I.id]===void 0)return;let V=i[I.id];for(let z in V){let O=V[z];for(let K in O){let ie=O[K];for(let W in ie)u(ie[W].object),delete ie[W];delete O[K]}}delete i[I.id]}function b(I){for(let V in i){let z=i[V];for(let O in z){let K=z[O];if(K[I.id]===void 0)continue;let ie=K[I.id];for(let W in ie)u(ie[W].object),delete ie[W];delete K[I.id]}}}function S(I){for(let V in i){let z=i[V],O=I.isInstancedMesh===!0?I.id:0,K=z[O];if(K===void 0)continue;for(let ie in K){let W=K[ie];for(let se in W)u(W[se].object),delete W[se];delete K[ie]}if(delete z[O],Object.keys(z).length===0)delete i[V]}}function C(){if(L(),a=!0,s===r)return;s=r,c(s.object)}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function p3(e,t,n){let i;function r(l){i=l}function s(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){if(u===0)return;e.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function m3(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){if(b!==Ar&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(b){let S=b===sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(b!==Xi&&b!==rr&&!S&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}if(b==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)it("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:E,samples:A}}function g3(e){let t=this,n=null,i=0,r=!1,s=!1,a=new tr,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){n=u(f,h,0)},this.setState=function(f,h,d){let{clippingPlanes:g,clipIntersection:y,clipShadows:m}=f,p=e.get(f);if(!r||g===null||g.length===0||s&&!m)if(s)u(null);else c();else{let v=s?0:i,_=v*4,M=p.clippingState||null;l.value=M,M=u(g,h,_,d);for(let E=0;E!==_;++E)M[E]=n[E];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(f,h,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,v=h.matrixWorldInverse;if(o.getNormalMatrix(v),m===null||m.length<p)m=new Float32Array(p);for(let _=0,M=d;_!==y;++_,M+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var O1=256,x3=3,b3=20,rm=256,sm=16,y3=3,_3=new U,v3=new ot;class wl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:s=256,position:a=_3}=r,o=this._renderer;this._setSize(s);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:f,autoClearDepth:h,autoClearStencil:d}=o,g=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)e.background=o.getClearColor(v3);let y=new Do(n,i,c);if(y.position.copy(a),y.update(o,e),o.autoClear=u,o.autoClearColor=f,o.autoClearDepth=h,o.autoClearStencil=d,e.background=g,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(O1,el(e))}_fromTexture(e,t){if(e.mapping===Is||e.mapping===Wr)this._setSize(e.image.length===0?O1:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sl(e,!1,!1),n=Math.log2(e)-x3;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Sl(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=M3(),this._integrationMaterial=S3();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sm);for(let s=0;s<=n;s++){let a=wl.lodToRoughness(s,n);if(s>n-y3)r.roughness.value=a,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(rm*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=w3();let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function M3(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rm}u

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
	`)}function S3(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sm}},`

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
	`)}function w3(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b3}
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
	`)}function T3(e){let t=new WeakMap,n=new WeakMap,i=null;function r(h,d=!1){if(h===null||h===void 0)return null;if(d)return a(h);return s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===So||d===wo)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new Tl(g.height);return y.fromEquirectangularTexture(e,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===So||d===wo,y=d===Is||d===Wr;if(g||y){let m=n.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p){if(i===null)i=new wl(e);return m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let v=h.image;if(g&&v&&v.height>0||y&&v&&l(v)){if(i===null)i=new wl(e);return m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",u),m.texture}else return null}}}return h}function o(h,d){if(d===So)h.mapping=Is;else if(d===wo)h.mapping=Wr;return h}function l(h){let d=0,g=6;for(let y=0;y<g;y++)if(h[y]!==void 0)d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=t.get(d);if(g!==void 0)t.delete(d),g.dispose()}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=n.get(d);if(g!==void 0)n.delete(d),g.dispose()}function f(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:r,dispose:f}}function E3(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let r=e.getExtension(i);return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);if(r===null)nr("WebGLRenderer: "+i+" extension not supported.");return r}}}function A3(e,t,n,i){let r={},s=new WeakMap,a=new FinalizationRegistry((g)=>delete r[g]);function o(g){l(g.target)}function l(g){if(g.index!==null)t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let y=s.get(g);if(y)t.remove(y),s.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,y){if(r[y.id]!==void 0)return y;return y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function u(g){let y=g.attributes;for(let m in y)t.update(y[m],e.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,M=new(m.count>=65535?sl:rl)(Math.ceil(v/3)*6,1),E=M.array;if(y!==null){let b=y.array;p=y.version;for(let S=0,C=0;S<v;S+=3){let L=b[S+0],I=b[S+1],V=b[S+2];E[C++]=L,E[C++]=I,E[C++]=I,E[C++]=V,E[C++]=V,E[C++]=L}}else{p=m.version;for(let b=0,S=0;b<v;b+=3){let C=b+0,L=b+1,I=b+2;E[S++]=C,E[S++]=L,E[S++]=L,E[S++]=I,E[S++]=I,E[S++]=C}}M.version=p;let A=s.get(g);if(A)t.remove(A);s.set(g,M)}function h(g){let y=s.get(g);if(y){let m=g.index;if(m!==null){if(y.version<m.version)f(g)}}else f(g);return s.get(g)}function d(){for(let g in r){let y=r[g].deref();if(y!==void 0)l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function C3(e,t,n){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){e.drawElements(i,h,s,f*a),n.update(h,i,1)}function c(f,h,d){if(d===0)return;e.drawElementsInstanced(i,h,s,f*a,d),n.update(h,i,d)}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let y=0;for(let m=0;m<d;m++)y+=h[m];n.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function R3(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(s/3);break;case e.LINES:n.lines+=o*(s/2);break;case e.LINE_STRIP:n.lines+=o*(s-1);break;case e.LINE_LOOP:n.lines+=o*s;break;case e.POINTS:n.points+=o*s;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function I3(e,t,n){let i=new WeakMap,r=new an;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let C=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",C)};if(h!==void 0)h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;if(d===!0)_=1;if(g===!0)_=2;if(y===!0)_=3;let M=o.attributes.position.count*_,E=1;if(M>t.maxTextureSize)E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize;let A=new Float32Array(M*E*4*f),b=new tl(A,M,E,f);b.type=rr,b.needsUpdate=!0;let S=_*4;for(let L=0;L<f;L++){let I=m[L],V=p[L],z=v[L],O=M*E*4*L;for(let K=0;K<I.count;K++){let ie=K*S;if(d===!0)r.fromBufferAttribute(I,K),A[O+ie+0]=r.x,A[O+ie+1]=r.y,A[O+ie+2]=r.z,A[O+ie+3]=0;if(g===!0)r.fromBufferAttribute(V,K),A[O+ie+4]=r.x,A[O+ie+5]=r.y,A[O+ie+6]=r.z,A[O+ie+7]=0;if(y===!0)r.fromBufferAttribute(z,K),A[O+ie+8]=r.x,A[O+ie+9]=r.y,A[O+ie+10]=r.z,A[O+ie+11]=z.itemSize===4?r.w:1}}h={count:f,texture:b,size:new _e(M,E)},i.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:s}}function P3(e,t,n,i,r){let s=new WeakMap;function a(c){let u=r.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==u)t.update(h),s.set(h,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(s.get(c)!==u){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);s.set(c,u)}}if(c.isSkinnedMesh){let d=c.skeleton;if(s.get(d)!==u)d.update(),s.set(d,u)}return h}function o(){s=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var L3={[hu]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[pu]:"ACES_FILMIC_TONE_MAPPING",[gu]:"AGX_TONE_MAPPING",[xu]:"NEUTRAL_TONE_MAPPING",[mu]:"CUSTOM_TONE_MAPPING"};function D3(e,t,n,i,r,s){let a=new Ri(t,n,{type:e,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new hn;u.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new Mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new St(u,f),d=new yl(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,v=null,_=[],M=!1,E=performance.now();this.setSize=function(A,b){if(a.setSize(A,b),o!==null)o.setSize(A,b);if(l!==null)l.setSize(A,b);for(let S=0;S<_.length;S++){let C=_[S];if(C.setSize)C.setSize(A,b)}},this.setEffects=function(A){_=A,M=_.length>0&&_[0].isRenderPass===!0;let{width:b,height:S}=a;if(_.length>0&&o===null)o=new Ri(b,S,{type:sr,depthBuffer:!1,stencilBuffer:!1}),l=new Ri(b,S,{type:sr,depthBuffer:!1,stencilBuffer:!1});let C=r===!0&&_.some((L)=>L.needsDepthTexture===!0);if(C!==(a.depthTexture!==null)){if(C===!0&&c===null){if(c=new Zr(b,S),s===!0)c.format=Cr,c.type=Ps}a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C}for(let L=0;L<_.length;L++){let I=_[L];if(I.setSize)I.setSize(b,S);if(C&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(A,b){if(m)return!1;if(A.toneMapping===ir&&_.length===0)return!1;if(v=b,b!==null){let{width:S,height:C}=b;if(a.width!==S||a.height!==C)this.setSize(S,C)}if(M===!1)A.setRenderTarget(a);return p=A.toneMapping,A.toneMapping=ir,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=p,m=!0;let b=performance.now(),S=(b-E)/1e3;E=b;let C=a,L=o;for(let I=0;I<_.length;I++){let V=_[I];if(V.enabled===!1)continue;if(V.render(A,L,C,S),V.needsSwap!==!1)C=L,L=L===o?l:o}if(g!==A.outputColorSpace||y!==A.toneMapping){if(g=A.outputColorSpace,y=A.toneMapping,f.defines={},Tt.getTransfer(g)===Jt)f.defines.SRGB_TRANSFER="";let I=L3[y];if(I)f.defines[I]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,A.setRenderTarget(v),A.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),f.dispose()}}var am=new On,om=new Zr(1,1),lm=new ul(1),cm=new tl,um=new dh,hm=new cl,B1=[],z1=[],k1=new Float32Array(16),H1=new Float32Array(9),G1=new Float32Array(4);function Ia(e,t,n){let i=e[0];if(i<=0||i>0)return e;let r=t*n,s=B1[r];if(s===void 0)s=new Float32Array(r),B1[r]=s;if(t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(s,o)}return s}function Cn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Rn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function El(e,t){let n=z1[t];if(n===void 0)n=new Int32Array(t),z1[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function N3(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function U3(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Cn(n,t))return;e.uniform2fv(this.addr,t),Rn(n,t)}}function F3(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Cn(n,t))return;e.uniform3fv(this.addr,t),Rn(n,t)}}function O3(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Cn(n,t))return;e.uniform4fv(this.addr,t),Rn(n,t)}}function B3(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Cn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rn(n,t)}else{if(Cn(n,i))return;G1.set(i),e.uniformMatrix2fv(this.addr,!1,G1),Rn(n,i)}}function z3(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Cn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rn(n,t)}else{if(Cn(n,i))return;H1.set(i),e.uniformMatrix3fv(this.addr,!1,H1),Rn(n,i)}}function k3(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Cn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rn(n,t)}else{if(Cn(n,i))return;k1.set(i),e.uniformMatrix4fv(this.addr,!1,k1),Rn(n,i)}}function H3(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function G3(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Cn(n,t))return;e.uniform2iv(this.addr,t),Rn(n,t)}}function V3(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Cn(n,t))return;e.uniform3iv(this.addr,t),Rn(n,t)}}function W3(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Cn(n,t))return;e.uniform4iv(this.addr,t),Rn(n,t)}}function X3(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Z3(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Cn(n,t))return;e.uniform2uiv(this.addr,t),Rn(n,t)}}function q3(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Cn(n,t))return;e.uniform3uiv(this.addr,t),Rn(n,t)}}function $3(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Cn(n,t))return;e.uniform4uiv(this.addr,t),Rn(n,t)}}function Al(e){if(e.version===0)e.compareFunction=ah,e.needsUpdate=!0;return e}function Y3(e,t,n){let i=this.cache,r=n.allocateTextureUnit();if(i[0]!==r)e.uniform1i(this.addr,r),i[0]=r;let s;if(this.type===e.SAMPLER_2D_SHADOW)s=Al(om);else s=am;n.setTexture2D(t||s,r)}function J3(e,t,n){let i=this.cache,r=n.allocateTextureUnit();if(i[0]!==r)e.uniform1i(this.addr,r),i[0]=r;n.setTexture3D(t||um,r)}function K3(e,t,n){let i=this.cache,r=n.allocateTextureUnit();if(i[0]!==r)e.uniform1i(this.addr,r),i[0]=r;let s;if(this.type===e.SAMPLER_CUBE_SHADOW)s=Al(lm);else s=hm;n.setTextureCube(t||s,r)}function j3(e,t,n){let i=this.cache,r=n.allocateTextureUnit();if(i[0]!==r)e.uniform1i(this.addr,r),i[0]=r;n.setTexture2DArray(t||cm,r)}function Q3(e){switch(e){case 5126:return N3;case 35664:return U3;case 35665:return F3;case 35666:return O3;case 35674:return B3;case 35675:return z3;case 35676:return k3;case 5124:case 35670:return H3;case 35667:case 35671:return G3;case 35668:case 35672:return V3;case 35669:case 35673:return W3;case 5125:return X3;case 36294:return Z3;case 36295:return q3;case 36296:return $3;case 35678:case 36198:case 36298:case 36306:case 35682:return Y3;case 35679:case 36299:case 36307:return J3;case 35680:case 36300:case 36308:case 36293:return K3;case 36289:case 36303:case 36311:case 36292:return j3}}function e_(e,t){e.uniform1fv(this.addr,t)}function t_(e,t){let n=Ia(t,this.size,2);e.uniform2fv(this.addr,n)}function n_(e,t){let n=Ia(t,this.size,3);e.uniform3fv(this.addr,n)}function i_(e,t){let n=Ia(t,this.size,4);e.uniform4fv(this.addr,n)}function r_(e,t){let n=Ia(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function s_(e,t){let n=Ia(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function a_(e,t){let n=Ia(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function o_(e,t){e.uniform1iv(this.addr,t)}function l_(e,t){e.uniform2iv(this.addr,t)}function c_(e,t){e.uniform3iv(this.addr,t)}function u_(e,t){e.uniform4iv(this.addr,t)}function h_(e,t){e.uniform1uiv(this.addr,t)}function f_(e,t){e.uniform2uiv(this.addr,t)}function d_(e,t){e.uniform3uiv(this.addr,t)}function p_(e,t){e.uniform4uiv(this.addr,t)}function m_(e,t,n){let i=this.cache,r=t.length,s=El(n,r);if(!Cn(i,s))e.uniform1iv(this.addr,s),Rn(i,s);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Al(om);else a=am;for(let o=0;o!==r;++o)n.setTexture2D(t[o]||a,s[o])}function g_(e,t,n){let i=this.cache,r=t.length,s=El(n,r);if(!Cn(i,s))e.uniform1iv(this.addr,s),Rn(i,s);for(let a=0;a!==r;++a)n.setTexture3D(t[a]||um,s[a])}function x_(e,t,n){let i=this.cache,r=t.length,s=El(n,r);if(!Cn(i,s))e.uniform1iv(this.addr,s),Rn(i,s);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Al(lm);else a=hm;for(let o=0;o!==r;++o)n.setTextureCube(t[o]||a,s[o])}function b_(e,t,n){let i=this.cache,r=t.length,s=El(n,r);if(!Cn(i,s))e.uniform1iv(this.addr,s),Rn(i,s);for(let a=0;a!==r;++a)n.setTexture2DArray(t[a]||cm,s[a])}function y_(e){switch(e){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return r_;case 35675:return s_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return u_;case 5125:return h_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return b_}}class fm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q3(t.type)}}class dm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y_(t.type)}}class pm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let a=i[r];a.setValue(e,t[a.id],n)}}}var kh=/(\w+)(\])?(\[|\.)?/g;function V1(e,t){e.seq.push(t),e.map[t.id]=t}function __(e,t,n){let i=e.name,r=i.length;kh.lastIndex=0;while(!0){let s=kh.exec(i),a=kh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===r){V1(n,c===void 0?new fm(o,e,t):new dm(o,e,t));break}else{let f=n.map[o];if(f===void 0)f=new pm(o),V1(n,f);n=f}}}class Fo{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let a=e.getActiveUniform(t,s),o=e.getUniformLocation(t,a.name);__(a,o,this)}let i=[],r=[];for(let s of this.seq)if(s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(s);else r.push(s);if(i.length>0)this.seq=i.concat(r)}setValue(e,t,n,i){let r=this.map[t];if(r!==void 0)r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,s=t.length;r!==s;++r){let a=t[r],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let s=e[i];if(s.id in t)n.push(s)}return n}}function W1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var v_=37297,M_=0;function S_(e,t){let n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var X1=new lt;function w_(e){Tt._getMatrix(X1,Tt.workingColorSpace,e);let t=`mat3( ${X1.elements.map((n)=>n.toFixed(4))} )`;switch(Tt.getTransfer(e)){case ih:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Z1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+S_(e.getShaderSource(t),o)}else return s}function T_(e,t){let n=w_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var E_={[hu]:"Linear",[fu]:"Reinhard",[du]:"Cineon",[pu]:"ACESFilmic",[gu]:"AgX",[xu]:"Neutral",[mu]:"Custom"};function A_(e,t){let n=E_[t];if(n===void 0)return it("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ml=new U;function C_(){Tt.getLuminanceCoefficients(Ml);let e=Ml.x.toFixed(4),t=Ml.y.toFixed(4),n=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function R_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function I_(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function P_(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=e.getActiveAttrib(t,r),a=s.name,o=1;if(s.type===e.FLOAT_MAT2)o=2;if(s.type===e.FLOAT_MAT3)o=3;if(s.type===e.FLOAT_MAT4)o=4;n[a]={type:s.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Uo(e){return e!==""}function q1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(e){return e.replace(L_,D_)}function D_(e,t){let n=gt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gh(n)}var N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Y1(e){return e.replace(N_,U_)}function U_(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function J1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var F_={[vo]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function O_(e){return F_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B_={[Wr]:"ENVMAP_MODE_REFRACTION"};function z_(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return B_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var k_={[t1]:"ENVMAP_BLENDING_MULTIPLY",[n1]:"ENVMAP_BLENDING_MIX",[i1]:"ENVMAP_BLENDING_ADD"};function H_(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return k_[e.combine]||"ENVMAP_BLENDING_NONE"}function G_(e,t,n,i){let r=e.getContext(),{defines:s,vertexShader:a,fragmentShader:o}=n,l=O_(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=z_(n),f=H_(n),h=R_(n),d=I_(s),g=r.createProgram(),y,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Uo).join(`
`),y.length>0)y+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Uo).join(`
`),m.length>0)m+=`
`}else y=[J1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),m=[J1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ir?"#define TONE_MAPPING":"",n.toneMapping!==ir?gt.tonemapping_pars_fragment:"",n.toneMapping!==ir?A_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,T_("linearToOutputTexel",n.outputColorSpace),C_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Uo).join(`
`);if(a=Gh(a),a=q1(a,n),a=$1(a,n),o=Gh(o),o=q1(o,n),o=$1(o,n),a=Y1(a),o=Y1(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",n.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let v=p+y+a,_=p+m+o,M=W1(r,r.VERTEX_SHADER,v),E=W1(r,r.FRAGMENT_SHADER,_);if(r.attachShader(g,M),r.attachShader(g,E),n.index0AttributeName!==void 0)r.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)r.bindAttribLocation(g,0,"position");r.linkProgram(g);function A(L){if(e.debug.checkShaderErrors){let I=r.getProgramInfoLog(g)||"",V=r.getShaderInfoLog(M)||"",z=r.getShaderInfoLog(E)||"",O=I.trim(),K=V.trim(),ie=z.trim(),W=!0,se=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(r,g,M,E);else{let Q=Z1(r,M,"vertex"),ne=Z1(r,E,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+Q+`
`+ne)}else if(O!=="")it("WebGLProgram: Program Info Log:",O);else if(K===""||ie==="")se=!1;if(se)L.diagnostics={runnable:W,programLog:O,vertexShader:{log:K,prefix:y},fragmentShader:{log:ie,prefix:m}}}r.deleteShader(M),r.deleteShader(E),b=new Fo(r,g),S=P_(r,g)}let b;this.getUniforms=function(){if(b===void 0)A(this);return b};let S;this.getAttributes=function(){if(S===void 0)A(this);return S};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=r.getProgramParameter(g,v_);return C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=M_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}var V_=0;class mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new gm(e),t.set(e,n);return n}}class gm{constructor(e){this.id=V_++,this.code=e,this.usedTimes=0}}function W_(e){return e===Ds||e===j0||e===Q0}function X_(e,t,n,i,r,s){let a=new nl,o=new mm,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){if(l.add(b),b===0)return"uv";return`uv${b}`}function g(b,S,C,L,I,V){let z=L.fog,O=I.geometry,K=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,ie=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,W=t.get(b.envMap||K,ie),se=h[b.type],Q=i.precision;if(b.precision!==null){if(Q=i.getMaxPrecision(b.precision),Q!==b.precision)it("WebGLProgram.getParameters:",b.precision,"not supported, using",Q,"instead.")}let ne=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ue=ne!==void 0?ne.length:0,Le=0;if(O.morphAttributes.position!==void 0)Le=1;if(O.morphAttributes.normal!==void 0)Le=2;if(O.morphAttributes.color!==void 0)Le=3;let re,he,ze,Ye;if(se){let Ce=cr[se];re=Ce.vertexShader,he=Ce.fragmentShader}else{re=b.vertexShader,he=b.fragmentShader;let Ce=o.getVertexShaderStage(b),bt=o.getFragmentShaderStage(b);o.update(b,Ce,bt),ze=Ce.id,Ye=bt.id}let qe=e.getRenderTarget(),De=e.state.buffers.depth.getReversed(),It=I.isInstancedMesh===!0,mt=I.isBatchedMesh===!0,Qe=!!b.map,Ct=!!b.matcap,le=!!W,me=le&&W.isPMREMTexture===!0,xe=!!b.aoMap,Ne=!!b.lightMap,Fe=!!b.bumpMap&&b.wireframe===!1,Je=!!b.normalMap,Ze=!!b.displacementMap,yt=!!b.emissiveMap,xt=!!b.metalnessMap,Nt=!!b.roughnessMap,N=b.anisotropy>0,wn=b.clearcoat>0,ht=b.diffuseRoughness>0,bn=b.dispersion>0,ve=b.retroreflectivity>0,Ht=b.iridescence>0,tt=b.sheen>0,at=b.transmission>0,Tn=N&&!!b.anisotropyMap,R=wn&&!!b.clearcoatMap,w=wn&&!!b.clearcoatNormalMap,X=wn&&!!b.clearcoatRoughnessMap,ue=ht&&!!b.diffuseRoughnessMap,ae=Ht&&!!b.iridescenceMap,ge=Ht&&!!b.iridescenceThicknessMap,Me=tt&&!!b.sheenColorMap,j=tt&&!!b.sheenRoughnessMap,te=!!b.specularMap,ye=!!b.specularColorMap,Ke=!!b.specularIntensityMap,P=at&&!!b.transmissionMap,ee=at&&!!b.thicknessMap,ce=!!b.gradientMap,de=!!b.alphaMap,Ae=b.alphaTest>0,Ie=!!b.alphaHash,Oe=!!b.extensions,be=ir;if(b.toneMapped){if(qe===null||qe.isXRRenderTarget===!0)be=e.toneMapping}let pt=me?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,We={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:re,fragmentShader:he,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:Ye,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:Q,batching:mt,batchingColor:mt&&I._colorsTexture!==null,instancing:It,instancingColor:It&&I.instanceColor!==null,instancingMorph:It&&I.morphTexture!==null,outputColorSpace:qe===null?e.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Qe,matcap:Ct,envMap:le,envMapMode:le&&W.mapping,envMapPMREM:me,envMapMaxLod:me?pt.length-1:null,envMapSize:me?pt[0].width:null,aoMap:xe,lightMap:Ne,bumpMap:Fe,normalMap:Je,displacementMap:Ze,emissiveMap:yt,normalMapObjectSpace:Je&&b.normalMapType===f1,normalMapTangentSpace:Je&&b.normalMapType===th,packedNormalMap:Je&&b.normalMapType===th&&W_(b.normalMap.format),metalnessMap:xt,roughnessMap:Nt,anisotropy:N,anisotropyMap:Tn,clearcoat:wn,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:ht,diffuseRoughnessMap:ue,dispersion:bn,retroreflection:ve,iridescence:Ht,iridescenceMap:ae,iridescenceThicknessMap:ge,sheen:tt,sheenColorMap:Me,sheenRoughnessMap:j,specularMap:te,specularColorMap:ye,specularIntensityMap:Ke,transmission:at,transmissionMap:P,thicknessMap:ee,gradientMap:ce,opaque:b.transparent===!1&&b.blending===Mo&&b.alphaToCoverage===!1,alphaMap:de,alphaTest:Ae,alphaHash:Ie,combine:b.combine,mapUv:Qe&&d(b.map.channel),aoMapUv:xe&&d(b.aoMap.channel),lightMapUv:Ne&&d(b.lightMap.channel),bumpMapUv:Fe&&d(b.bumpMap.channel),normalMapUv:Je&&d(b.normalMap.channel),displacementMapUv:Ze&&d(b.displacementMap.channel),emissiveMapUv:yt&&d(b.emissiveMap.channel),metalnessMapUv:xt&&d(b.metalnessMap.channel),roughnessMapUv:Nt&&d(b.roughnessMap.channel),anisotropyMapUv:Tn&&d(b.anisotropyMap.channel),clearcoatMapUv:R&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(b.sheenRoughnessMap.channel),specularMapUv:te&&d(b.specularMap.channel),specularColorMapUv:ye&&d(b.specularColorMap.channel),specularIntensityMapUv:Ke&&d(b.specularIntensityMap.channel),transmissionMapUv:P&&d(b.transmissionMap.channel),thicknessMapUv:ee&&d(b.thicknessMap.channel),alphaMapUv:de&&d(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Je||N),vertexNormals:!!O.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Qe||de),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||O.attributes.normal===void 0&&Je===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:De,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Le,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter((Ce)=>Ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:be,decodeVideoTexture:Qe&&b.map.isVideoTexture===!0&&Tt.getTransfer(b.map.colorSpace)===Jt,decodeVideoTextureEmissive:yt&&b.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(b.emissiveMap.colorSpace)===Jt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===An,flipSided:b.side===pi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Oe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&b.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function y(b){let S=[];if(b.shaderID)S.push(b.shaderID);else S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let C in b.defines)S.push(C),S.push(b.defines[C]);if(b.isRawShaderMaterial===!1)m(S,b),p(S,b);return S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function p(b,S){if(a.disableAll(),S.instancing)a.enable(0);if(S.instancingColor)a.enable(1);if(S.instancingMorph)a.enable(2);if(S.matcap)a.enable(3);if(S.envMap)a.enable(4);if(S.normalMapObjectSpace)a.enable(5);if(S.normalMapTangentSpace)a.enable(6);if(S.clearcoat)a.enable(7);if(S.iridescence)a.enable(8);if(S.alphaTest)a.enable(9);if(S.vertexColors)a.enable(10);if(S.vertexAlphas)a.enable(11);if(S.vertexUv1s)a.enable(12);if(S.vertexUv2s)a.enable(13);if(S.vertexUv3s)a.enable(14);if(S.vertexTangents)a.enable(15);if(S.anisotropy)a.enable(16);if(S.alphaHash)a.enable(17);if(S.batching)a.enable(18);if(S.dispersion)a.enable(19);if(S.retroreflection)a.enable(24);if(S.diffuseRoughness)a.enable(25);if(S.batchingColor)a.enable(20);if(S.gradientMap)a.enable(21);if(S.packedNormalMap)a.enable(22);if(S.vertexNormals)a.enable(23);if(b.push(a.mask),a.disableAll(),S.fog)a.enable(0);if(S.useFog)a.enable(1);if(S.flatShading)a.enable(2);if(S.logarithmicDepthBuffer)a.enable(3);if(S.reversedDepthBuffer)a.enable(4);if(S.skinning)a.enable(5);if(S.morphTargets)a.enable(6);if(S.morphNormals)a.enable(7);if(S.morphColors)a.enable(8);if(S.premultipliedAlpha)a.enable(9);if(S.shadowMapEnabled)a.enable(10);if(S.doubleSided)a.enable(11);if(S.flipSided)a.enable(12);if(S.useDepthPacking)a.enable(13);if(S.dithering)a.enable(14);if(S.transmission)a.enable(15);if(S.sheen)a.enable(16);if(S.opaque)a.enable(17);if(S.pointsUvs)a.enable(18);if(S.decodeVideoTexture)a.enable(19);if(S.decodeVideoTextureEmissive)a.enable(20);if(S.alphaToCoverage)a.enable(21);if(S.numLightProbeGrids>0)a.enable(22);if(S.hasPositionAttribute)a.enable(23);b.push(a.mask)}function v(b){let S=h[b.type],C;if(S){let L=cr[S];C=C1.clone(L.uniforms)}else C=b.uniforms;return C}function _(b,S){let C=u.get(S);if(C!==void 0)++C.usedTimes;else C=new G_(e,S,b,r),c.push(C),u.set(S,C);return C}function M(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function E(b){o.remove(b)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:A}}function Z_(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function r(a,o,l){e.get(a)[o]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function q_(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function K1(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function j1(){let e=[],t=0,n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function a(h){let d=0;if(h.isInstancedMesh)d+=2;if(h.isSkinnedMesh)d+=1;return d}function o(h,d,g,y,m,p){let v=e[t];if(v===void 0)v={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:p},e[t]=v;else v.id=h.id,v.object=h,v.geometry=d,v.material=g,v.materialVariant=a(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=m,v.group=p;return t++,v}function l(h,d,g,y,m,p,v){if(v.reversedDepth===!0)m=-m;let _=o(h,d,g,y,m,p);if(g.transmission>0)i.push(_);else if(g.transparent===!0)r.push(_);else n.push(_)}function c(h,d,g,y,m,p){let v=o(h,d,g,y,m,p);if(g.transmission>0)i.unshift(v);else if(g.transparent===!0)r.unshift(v);else n.unshift(v)}function u(h,d){if(n.length>1)n.sort(h||q_);if(i.length>1)i.sort(d||K1);if(r.length>1)r.sort(d||K1)}function f(){for(let h=t,d=e.length;h<d;h++){let g=e[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function $_(){let e=new WeakMap;function t(i,r){let s=e.get(i),a;if(s===void 0)a=new j1,e.set(i,[a]);else if(r>=s.length)a=new j1,s.push(a);else a=s[r];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Y_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new U,color:new ot};break;case"SpotLight":n={position:new U,direction:new U,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new ot,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":n={color:new ot,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function J_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var K_=0;function j_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Q_(e){let t=new Y_,n=J_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new U,s=new Ft,a=new Ft;function o(c){let u=0,f=0,h=0,d=0,g=0,y=0,m=0,p=0,v=0,_=0,M=0,E=0,A=0,b=0,S=0,C=0;c.sort(j_);for(let I=0,V=c.length;I<V;I++){let z=c[I],{color:O,intensity:K,distance:ie}=z,W=null;if(z.shadow&&z.shadow.map)if(z.shadow.map.texture.format===Ds)W=z.shadow.map.texture;else W=z.shadow.map.depthTexture||z.shadow.map.texture;if(z.isAmbientLight)u+=O.r*K,f+=O.g*K,h+=O.b*K;else if(z.isSunLight){let se=t.get(z);if(se.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Q=z.shadow,ne=n.get(z);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[g]=ne,i.sunShadowMap[g]=W;let Ue=Q.getViewportCount();for(let Le=0;Le<Ue;Le++)i.sunShadowMatrix[y+Le]=Q.getMatrix(Le),i.sunShadowCascade[y+Le]=Q._cascadeData[Le];y+=Ue,g++}i.sun[d]=se,d++}else if(z.isDirectionalLight){let se=t.get(z);if(se.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Q=z.shadow,ne=n.get(z);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,i.directionalShadow[m]=ne,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=z.shadow.matrix,E++}i.directional[m]=se,m++}else if(z.isSpotLight){let se=t.get(z);se.position.setFromMatrixPosition(z.matrixWorld),se.color.copy(O).multiplyScalar(K),se.distance=ie,se.coneCos=Math.cos(z.angle),se.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),se.decay=z.decay,i.spot[v]=se;let Q=z.shadow;if(z.map){if(i.spotLightMap[S]=z.map,S++,Q.updateMatrices(z),z.castShadow)C++}if(i.spotLightMatrix[v]=Q.matrix,z.castShadow){let ne=n.get(z);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,i.spotShadow[v]=ne,i.spotShadowMap[v]=W,b++}v++}else if(z.isRectAreaLight){let se=t.get(z);se.color.copy(O).multiplyScalar(K),se.halfWidth.set(z.width*.5,0,0),se.halfHeight.set(0,z.height*.5,0),i.rectArea[_]=se,_++}else if(z.isPointLight){let se=t.get(z);if(se.color.copy(z.color).multiplyScalar(z.intensity),se.distance=z.distance,se.decay=z.decay,z.castShadow){let Q=z.shadow,ne=n.get(z);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,ne.shadowCameraNear=Q.camera.near,ne.shadowCameraFar=Q.camera.far,i.pointShadow[p]=ne,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=z.shadow.matrix,A++}i.point[p]=se,p++}else if(z.isHemisphereLight){let se=t.get(z);se.skyColor.copy(z.color).multiplyScalar(K),se.groundColor.copy(z.groundColor).multiplyScalar(K),i.hemi[M]=se,M++}}if(_>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2;else i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let L=i.hash;if(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==_||L.hemiLength!==M||L.numSunShadows!==g||L.numDirectionalShadows!==E||L.numPointShadows!==A||L.numSpotShadows!==b||L.numSpotMaps!==S)i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=_,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,L.sunLength=d,L.directionalLength=m,L.pointLength=p,L.spotLength=v,L.rectAreaLength=_,L.hemiLength=M,L.numSunShadows=g,L.numDirectionalShadows=E,L.numPointShadows=A,L.numSpotShadows=b,L.numSpotMaps=S,i.version=K_++}function l(c,u){let f=0,h=0,d=0,g=0,y=0,m=0,p=u.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let M=c[v];if(M.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),f++}else if(M.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),h++}else if(M.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),a.identity(),s.copy(M.matrixWorld),s.premultiply(p),a.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Q1(e){let t=new Q_(e),n=[],i=[],r=[];function s(f){u.camera=f,n.length=0,i.length=0,r.length=0}function a(f){if(f.isLightProbeGrid)r.push(f);else n.push(f)}function o(f){i.push(f)}function l(){t.setup(n),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(n,f)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ev(e){let t=new WeakMap;function n(r,s=0){let a=t.get(r),o;if(a===void 0)o=new Q1(e),t.set(r,[o]);else if(s>=a.length)o=new Q1(e),a.push(o);else o=a[s];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`,iv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],rv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],em=new Ft,No=new U,Hh=new U;function sv(e,t,n){let i=new As,r=new _e,s=new _e,a=new an,o=new Sh,l=new wh,c={},u=n.maxTextureSize,f={[Ta]:pi,[pi]:Ta,[An]:An},h=new Pr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:tv,fragmentShader:nv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new hn;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new St(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo;let p=this.type;this.render=function(A,b,S){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(A.length===0)return;if(this.type===V0)it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vo;let C=e.getRenderTarget(),L=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),V=e.state;if(V.setBlending(Rs),V.buffers.depth.getReversed()===!0)V.buffers.color.setClear(0,0,0,0);else V.buffers.color.setClear(1,1,1,1);V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=p!==this.type;if(z)b.traverse(function(O){if(O.material)if(Array.isArray(O.material))O.material.forEach((K)=>K.needsUpdate=!0);else O.material.needsUpdate=!0});for(let O=0,K=A.length;O<K;O++){let ie=A[O],W=ie.shadow;if(W===void 0){it("WebGLShadowMap:",ie,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let se=W.getFrameExtents();if(r.multiply(se),s.copy(W.mapSize),r.x>u||r.y>u){if(r.x>u)s.x=Math.floor(u/se.x),r.x=s.x*se.x,W.mapSize.x=s.x;if(r.y>u)s.y=Math.floor(u/se.y),r.y=s.y*se.y,W.mapSize.y=s.y}let Q=e.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Q,W.map===null||z===!0){if(W.map!==null){if(W.map.depthTexture!==null)W.map.depthTexture.dispose(),W.map.depthTexture=null;W.map.dispose()}if(this.type===wa){if(ie.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ri(r.x,r.y,{format:Ds,type:sr,minFilter:Ci,magFilter:Ci,generateMipmaps:!1}),W.map.texture.name=ie.name+".shadowMap",W.map.depthTexture=new Zr(r.x,r.y,rr),W.map.depthTexture.name=ie.name+".shadowMapDepth",W.map.depthTexture.format=Ls,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=vi,W.map.depthTexture.magFilter=vi}else{if(ie.isPointLight)W.map=new Tl(r.x),W.map.depthTexture=new ul(r.x,Xr);else W.map=new Ri(r.x,r.y),W.map.depthTexture=new Zr(r.x,r.y,Xr);if(W.map.depthTexture.name=ie.name+".shadowMap",W.map.depthTexture.format=Ls,this.type===vo)W.map.depthTexture.compareFunction=Q?sh:rh,W.map.depthTexture.minFilter=Ci,W.map.depthTexture.magFilter=Ci;else W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=vi,W.map.depthTexture.magFilter=vi}W.camera.updateProjectionMatrix()}if(W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y))W.map.setSize(r.x,r.y);let ne=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();if(ie.isPointLight!==!0)W.updateMatrices(ie,S);let Ue=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let Le=0;Le<ne;Le++){let re=W.getCamera(Le);if(ie.isPointLight){let{camera:he,matrix:ze}=W,Ye=ie.distance||he.far;if(Ye!==he.far)he.far=Ye,he.updateProjectionMatrix();No.setFromMatrixPosition(ie.matrixWorld),he.position.copy(No),Hh.copy(he.position),Hh.add(iv[Le]),he.up.copy(rv[Le]),he.lookAt(Hh),he.updateMatrixWorld(),ze.makeTranslation(-No.x,-No.y,-No.z),em.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),W._frustum.setFromProjectionMatrix(em,he.coordinateSystem,he.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)e.setRenderTarget(W.map,Le),e.clear();else{if(Le===0)e.setRenderTarget(W.map),e.clear();let he=W.getViewport(Le);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),V.viewport(a)}i=W.getFrustum(Le),M(b,S,re,ie,Ue,this.type)}if(W.isPointLightShadow!==!0&&this.type===wa)v(W,S);W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(C,L,I)};function v(A,b){let S=t.update(y);if(h.defines.VSM_SAMPLES!==A.blurSamples)h.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Ri(r.x,r.y,{format:Ds,type:sr});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(b,null,S,h,y,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(b,null,S,d,y,null)}function _(A,b,S,C){let L=null,I=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)L=I;else if(L=S.isPointLight===!0?l:o,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let V=L.uuid,z=b.uuid,O=c[V];if(O===void 0)O={},c[V]=O;let K=O[z];if(K===void 0)K=L.clone(),O[z]=K,b.addEventListener("dispose",E);L=K}if(L.visible=b.visible,L.wireframe=b.wireframe,C===wa)L.side=b.shadowSide!==null?b.shadowSide:b.side;else L.side=b.shadowSide!==null?b.shadowSide:f[b.side];if(L.alphaMap=b.alphaMap,L.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,L.map=b.map,L.clipShadows=b.clipShadows,L.clippingPlanes=b.clippingPlanes,L.clipIntersection=b.clipIntersection,L.displacementMap=b.displacementMap,L.displacementScale=b.displacementScale,L.displacementBias=b.displacementBias,L.wireframeLinewidth=b.wireframeLinewidth,L.linewidth=b.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let V=e.properties.get(L);V.light=S}return L}function M(A,b,S,C,L,I){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&I===wa)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let O=t.update(A),K=A.material;if(Array.isArray(K)){let ie=O.groups;for(let W=0,se=ie.length;W<se;W++){let Q=ie[W],ne=K[Q.materialIndex];if(ne&&ne.visible){let Ue=_(A,ne,C,I);A.onBeforeShadow(e,A,b,S,O,Ue,Q),e.renderBufferDirect(S,null,O,Ue,A,Q),A.onAfterShadow(e,A,b,S,O,Ue,Q)}}}else if(K.visible){let ie=_(A,K,C,I);A.onBeforeShadow(e,A,b,S,O,ie,null),e.renderBufferDirect(S,null,O,ie,A,null),A.onAfterShadow(e,A,b,S,O,ie,null)}}}let z=A.children;for(let O=0,K=z.length;O<K;O++)M(z[O],b,S,C,L,I)}function E(A){A.target.removeEventListener("dispose",E);for(let S in c){let C=c[S],L=A.target.uuid;if(L in C)C[L].dispose(),delete C[L]}}}function av(e,t){function n(){let P=!1,ee=new an,ce=null,de=new an(0,0,0,0);return{setMask:function(Ae){if(ce!==Ae&&!P)e.colorMask(Ae,Ae,Ae,Ae),ce=Ae},setLocked:function(Ae){P=Ae},setClear:function(Ae,Ie,Oe,be,pt){if(pt===!0)Ae*=be,Ie*=be,Oe*=be;if(ee.set(Ae,Ie,Oe,be),de.equals(ee)===!1)e.clearColor(Ae,Ie,Oe,be),de.copy(ee)},reset:function(){P=!1,ce=null,de.set(-1,0,0,0)}}}function i(){let P=!1,ee=!1,ce=null,de=null,Ae=null;return{setReversed:function(Ie){if(ee!==Ie){let Oe=t.get("EXT_clip_control");if(Ie)Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT);else Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);ee=Ie;let be=Ae;Ae=null,this.setClear(be)}},getReversed:function(){return ee},setTest:function(Ie){if(Ie)De(e.DEPTH_TEST);else It(e.DEPTH_TEST)},setMask:function(Ie){if(ce!==Ie&&!P)e.depthMask(Ie),ce=Ie},setFunc:function(Ie){if(ee)Ie=v1[Ie];if(de!==Ie){switch(Ie){case $p:e.depthFunc(e.NEVER);break;case Yp:e.depthFunc(e.ALWAYS);break;case Jp:e.depthFunc(e.LESS);break;case uu:e.depthFunc(e.LEQUAL);break;case Kp:e.depthFunc(e.EQUAL);break;case jp:e.depthFunc(e.GEQUAL);break;case Qp:e.depthFunc(e.GREATER);break;case e1:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}de=Ie}},setLocked:function(Ie){P=Ie},setClear:function(Ie){if(Ae!==Ie){if(Ae=Ie,ee)Ie=1-Ie;e.clearDepth(Ie)}},reset:function(){P=!1,ce=null,de=null,Ae=null,ee=!1}}}function r(){let P=!1,ee=null,ce=null,de=null,Ae=null,Ie=null,Oe=null,be=null,pt=null;return{setTest:function(We){if(!P)if(We)De(e.STENCIL_TEST);else It(e.STENCIL_TEST)},setMask:function(We){if(ee!==We&&!P)e.stencilMask(We),ee=We},setFunc:function(We,Ce,bt){if(ce!==We||de!==Ce||Ae!==bt)e.stencilFunc(We,Ce,bt),ce=We,de=Ce,Ae=bt},setOp:function(We,Ce,bt){if(Ie!==We||Oe!==Ce||be!==bt)e.stencilOp(We,Ce,bt),Ie=We,Oe=Ce,be=bt},setLocked:function(We){P=We},setClear:function(We){if(pt!==We)e.clearStencil(We),pt=We},reset:function(){P=!1,ee=null,ce=null,de=null,Ae=null,Ie=null,Oe=null,be=null,pt=null}}}let s=new n,a=new i,o=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,g=[],y=null,m=!1,p=null,v=null,_=null,M=null,E=null,A=null,b=null,S=new ot(0,0,0),C=0,L=!1,I=null,V=null,z=null,O=null,K=null,ie=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,se=0,Q=e.getParameter(e.VERSION);if(Q.indexOf("WebGL")!==-1)se=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=se>=1;else if(Q.indexOf("OpenGL ES")!==-1)se=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=se>=2;let ne=null,Ue={},Le=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),he=new an().fromArray(Le),ze=new an().fromArray(re);function Ye(P,ee,ce,de){let Ae=new Uint8Array(4),Ie=e.createTexture();e.bindTexture(P,Ie),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Oe=0;Oe<ce;Oe++)if(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texImage3D(ee,0,e.RGBA,1,1,de,0,e.RGBA,e.UNSIGNED_BYTE,Ae);else e.texImage2D(ee+Oe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ae);return Ie}let qe={};qe[e.TEXTURE_2D]=Ye(e.TEXTURE_2D,e.TEXTURE_2D,1),qe[e.TEXTURE_CUBE_MAP]=Ye(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[e.TEXTURE_2D_ARRAY]=Ye(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),qe[e.TEXTURE_3D]=Ye(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),De(e.DEPTH_TEST),a.setFunc(uu),Je(!1),Ze(au),De(e.CULL_FACE),Ne(Rs);function De(P){if(u[P]!==!0)e.enable(P),u[P]=!0}function It(P){if(u[P]!==!1)e.disable(P),u[P]=!1}function mt(P,ee){if(P===e.FRAMEBUFFER){if(h[e.DRAW_FRAMEBUFFER]===ee&&h[e.READ_FRAMEBUFFER]===ee)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,ee),h[e.DRAW_FRAMEBUFFER]=ee,h[e.READ_FRAMEBUFFER]=ee,!0}if(h[P]===ee)return!1;return e.bindFramebuffer(P,ee),h[P]=ee,!0}function Qe(P){if(P===e.FRAMEBUFFER)P=e.DRAW_FRAMEBUFFER;return h[P]||null}function Ct(P,ee){let ce=g,de=!1;if(P){if(ce=d.get(ee),ce===void 0)ce=[],d.set(ee,ce);let Ae=P.textures;if(ce.length!==Ae.length||ce[0]!==e.COLOR_ATTACHMENT0){for(let Ie=0,Oe=Ae.length;Ie<Oe;Ie++)ce[Ie]=e.COLOR_ATTACHMENT0+Ie;ce.length=Ae.length,de=!0}}else if(ce[0]!==e.BACK)ce[0]=e.BACK,de=!0;if(de)e.drawBuffers(ce)}function le(P){if(y!==P)return e.useProgram(P),y=P,!0;return!1}let me={[Ea]:e.FUNC_ADD,[Rp]:e.FUNC_SUBTRACT,[Ip]:e.FUNC_REVERSE_SUBTRACT};me[Pp]=e.MIN,me[Lp]=e.MAX;let xe={[Dp]:e.ZERO,[Np]:e.ONE,[Up]:e.SRC_COLOR,[Op]:e.SRC_ALPHA,[Vp]:e.SRC_ALPHA_SATURATE,[Hp]:e.DST_COLOR,[zp]:e.DST_ALPHA,[Fp]:e.ONE_MINUS_SRC_COLOR,[Bp]:e.ONE_MINUS_SRC_ALPHA,[Gp]:e.ONE_MINUS_DST_COLOR,[kp]:e.ONE_MINUS_DST_ALPHA,[Wp]:e.CONSTANT_COLOR,[Xp]:e.ONE_MINUS_CONSTANT_COLOR,[Zp]:e.CONSTANT_ALPHA,[qp]:e.ONE_MINUS_CONSTANT_ALPHA};function Ne(P,ee,ce,de,Ae,Ie,Oe,be,pt,We){if(P===Rs){if(m===!0)It(e.BLEND),m=!1;return}if(m===!1)De(e.BLEND),m=!0;if(P!==Cp){if(P!==p||We!==L){if(v!==Ea||E!==Ea)e.blendEquation(e.FUNC_ADD),v=Ea,E=Ea;if(We)switch(P){case Mo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ou:e.blendFunc(e.ONE,e.ONE);break;case lu:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case cu:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:nt("WebGLState: Invalid blending: ",P);break}else switch(P){case Mo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ou:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case lu:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",P);break}_=null,M=null,A=null,b=null,S.set(0,0,0),C=0,p=P,L=We}return}if(Ae=Ae||ee,Ie=Ie||ce,Oe=Oe||de,ee!==v||Ae!==E)e.blendEquationSeparate(me[ee],me[Ae]),v=ee,E=Ae;if(ce!==_||de!==M||Ie!==A||Oe!==b)e.blendFuncSeparate(xe[ce],xe[de],xe[Ie],xe[Oe]),_=ce,M=de,A=Ie,b=Oe;if(be.equals(S)===!1||pt!==C)e.blendColor(be.r,be.g,be.b,pt),S.copy(be),C=pt;p=P,L=!1}function Fe(P,ee){P.side===An?It(e.CULL_FACE):De(e.CULL_FACE);let ce=P.side===pi;if(ee)ce=!ce;Je(ce),P.blending===Mo&&P.transparent===!1?Ne(Rs):Ne(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);let de=P.stencilWrite;if(o.setTest(de),de)o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);xt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?De(e.SAMPLE_ALPHA_TO_COVERAGE):It(e.SAMPLE_ALPHA_TO_COVERAGE)}function Je(P){if(I!==P){if(P)e.frontFace(e.CW);else e.frontFace(e.CCW);I=P}}function Ze(P){if(P!==Ep){if(De(e.CULL_FACE),P!==V)if(P===au)e.cullFace(e.BACK);else if(P===Ap)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else It(e.CULL_FACE);V=P}function yt(P){if(P!==z){if(W)e.lineWidth(P);z=P}}function xt(P,ee,ce){if(P){if(De(e.POLYGON_OFFSET_FILL),O!==ee||K!==ce){if(O=ee,K=ce,a.getReversed())ee=-ee,ce=-ce;e.polygonOffset(ee,ce)}}else It(e.POLYGON_OFFSET_FILL)}function Nt(P){if(P)De(e.SCISSOR_TEST);else It(e.SCISSOR_TEST)}function N(P){if(P===void 0)P=e.TEXTURE0+ie-1;if(ne!==P)e.activeTexture(P),ne=P}function wn(P,ee,ce){if(ce===void 0)if(ne===null)ce=e.TEXTURE0+ie-1;else ce=ne;let de=Ue[ce];if(de===void 0)de={type:void 0,texture:void 0},Ue[ce]=de;if(de.type!==P||de.texture!==ee){if(ne!==ce)e.activeTexture(ce),ne=ce;e.bindTexture(P,ee||qe[P]),de.type=P,de.texture=ee}}function ht(){let P=Ue[ne];if(P!==void 0&&P.type!==void 0)e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function bn(){try{e.compressedTexImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function ve(){try{e.compressedTexImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function Ht(){try{e.texSubImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function tt(){try{e.texSubImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function at(){try{e.compressedTexSubImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function Tn(){try{e.compressedTexSubImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function R(){try{e.texStorage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function w(){try{e.texStorage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function X(){try{e.texImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function ue(){try{e.texImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function ae(P){if(f[P]!==void 0)return f[P];else return e.getParameter(P)}function ge(P,ee){if(f[P]!==ee)e.pixelStorei(P,ee),f[P]=ee}function Me(P){if(he.equals(P)===!1)e.scissor(P.x,P.y,P.z,P.w),he.copy(P)}function j(P){if(ze.equals(P)===!1)e.viewport(P.x,P.y,P.z,P.w),ze.copy(P)}function te(P,ee){let ce=c.get(ee);if(ce===void 0)ce=new WeakMap,c.set(ee,ce);let de=ce.get(P);if(de===void 0)de=e.getUniformBlockIndex(ee,P.name),e.uniformBlockBinding(ee,de,de),ce.set(P,de)}function ye(P,ee,ce){let Ae=c.get(ee).get(P);if(l[Ae]!==ce)e.bindBufferBase(e.UNIFORM_BUFFER,Ae,ce),l[Ae]=ce}function Ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},f={},ne=null,Ue={},h={},l={},d=new WeakMap,g=[],y=null,m=!1,p=null,v=null,_=null,M=null,E=null,A=null,b=null,S=new ot(0,0,0),C=0,L=!1,I=null,V=null,z=null,O=null,K=null,he.set(0,0,e.canvas.width,e.canvas.height),ze.set(0,0,e.canvas.width,e.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:De,disable:It,bindFramebuffer:mt,getBoundFramebuffer:Qe,drawBuffers:Ct,useProgram:le,setBlending:Ne,setMaterial:Fe,setFlipSided:Je,setCullFace:Ze,setLineWidth:yt,setPolygonOffset:xt,setScissorTest:Nt,activeTexture:N,bindTexture:wn,unbindTexture:ht,compressedTexImage2D:bn,compressedTexImage3D:ve,texImage2D:X,texImage3D:ue,pixelStorei:ge,getParameter:ae,updateUBOMapping:te,uniformBlockBinding:ye,texStorage2D:R,texStorage3D:w,texSubImage2D:Ht,texSubImage3D:tt,compressedTexSubImage2D:at,compressedTexSubImage3D:Tn,scissor:Me,viewport:j,reset:Ke}}function ov(e,t,n,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap,f=new Set,h,d=new WeakMap,g=new Set,y=new FinalizationRegistry((R)=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function p(R,w){return m?new OffscreenCanvas(R,w):xo("canvas")}function v(R,w,X){let ue=1,ae=Tn(R);if(ae.width>X||ae.height>X)ue=X/Math.max(ae.width,ae.height);if(ue<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(ue*ae.width),Me=Math.floor(ue*ae.height);if(h===void 0)h=p(ge,Me);let j=w?p(ge,Me):h;return j.width=ge,j.height=Me,j.getContext("2d").drawImage(R,0,0,ge,Me),it("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ge+"x"+Me+")."),j}else{if("data"in R)it("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+").");return R}return R}function _(R){if(R.type===rr&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return R.generateMipmaps}function M(R){e.generateMipmap(R)}function E(R){if(R.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function A(R,w,X,ue,ae,ge=!1){if(R!==null){if(e[R]!==void 0)return e[R];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Me;if(ue){if(Me=t.get("EXT_texture_norm16"),!Me)it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let j=w;if(w===e.RED){if(X===e.FLOAT)j=e.R32F;if(X===e.HALF_FLOAT)j=e.R16F;if(X===e.UNSIGNED_BYTE)j=e.R8;if(X===e.UNSIGNED_SHORT&&Me)j=Me.R16_EXT;if(X===e.SHORT&&Me)j=Me.R16_SNORM_EXT}if(w===e.RED_INTEGER){if(X===e.UNSIGNED_BYTE)j=e.R8UI;if(X===e.UNSIGNED_SHORT)j=e.R16UI;if(X===e.UNSIGNED_INT)j=e.R32UI;if(X===e.BYTE)j=e.R8I;if(X===e.SHORT)j=e.R16I;if(X===e.INT)j=e.R32I}if(w===e.RG){if(X===e.FLOAT)j=e.RG32F;if(X===e.HALF_FLOAT)j=e.RG16F;if(X===e.UNSIGNED_BYTE)j=e.RG8;if(X===e.UNSIGNED_SHORT&&Me)j=Me.RG16_EXT;if(X===e.SHORT&&Me)j=Me.RG16_SNORM_EXT}if(w===e.RG_INTEGER){if(X===e.UNSIGNED_BYTE)j=e.RG8UI;if(X===e.UNSIGNED_SHORT)j=e.RG16UI;if(X===e.UNSIGNED_INT)j=e.RG32UI;if(X===e.BYTE)j=e.RG8I;if(X===e.SHORT)j=e.RG16I;if(X===e.INT)j=e.RG32I}if(w===e.RGB_INTEGER){if(X===e.UNSIGNED_BYTE)j=e.RGB8UI;if(X===e.UNSIGNED_SHORT)j=e.RGB16UI;if(X===e.UNSIGNED_INT)j=e.RGB32UI;if(X===e.BYTE)j=e.RGB8I;if(X===e.SHORT)j=e.RGB16I;if(X===e.INT)j=e.RGB32I}if(w===e.RGBA_INTEGER){if(X===e.UNSIGNED_BYTE)j=e.RGBA8UI;if(X===e.UNSIGNED_SHORT)j=e.RGBA16UI;if(X===e.UNSIGNED_INT)j=e.RGBA32UI;if(X===e.BYTE)j=e.RGBA8I;if(X===e.SHORT)j=e.RGBA16I;if(X===e.INT)j=e.RGBA32I}if(w===e.RGB){if(X===e.UNSIGNED_SHORT&&Me)j=Me.RGB16_EXT;if(X===e.SHORT&&Me)j=Me.RGB16_SNORM_EXT;if(X===e.UNSIGNED_INT_5_9_9_9_REV)j=e.RGB9_E5;if(X===e.UNSIGNED_INT_10F_11F_11F_REV)j=e.R11F_G11F_B10F}if(w===e.RGBA){let te=ge?ih:Tt.getTransfer(ae);if(X===e.FLOAT)j=e.RGBA32F;if(X===e.HALF_FLOAT)j=e.RGBA16F;if(X===e.UNSIGNED_BYTE)j=te===Jt?e.SRGB8_ALPHA8:e.RGBA8;if(X===e.UNSIGNED_SHORT&&Me)j=Me.RGBA16_EXT;if(X===e.SHORT&&Me)j=Me.RGBA16_SNORM_EXT;if(X===e.UNSIGNED_SHORT_4_4_4_4)j=e.RGBA4;if(X===e.UNSIGNED_SHORT_5_5_5_1)j=e.RGB5_A1}if(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)t.get("EXT_color_buffer_float");return j}function b(R,w){let X;if(R){if(w===null||w===Xr||w===Ps)X=e.DEPTH24_STENCIL8;else if(w===rr)X=e.DEPTH32F_STENCIL8;else if(w===To)X=e.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(w===null||w===Xr||w===Ps)X=e.DEPTH_COMPONENT24;else if(w===rr)X=e.DEPTH_COMPONENT32F;else if(w===To)X=e.DEPTH_COMPONENT16;return X}function S(R,w){if(_(R)===!0||R.isFramebufferTexture&&R.minFilter!==vi&&R.minFilter!==Ci)return Math.log2(Math.max(w.width,w.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return w.mipmaps.length;else return 1}function C(R){let w=new WeakRef(R);i.get(R).__ref=w,g.add(w),y.register(R,w,w)}function L(R){let w=i.get(R).__ref;if(w===void 0)return;g.delete(w),y.unregister(w)}function I(R){z(R.target)}function V(R){O(R.target)}function z(R){if(R.removeEventListener("dispose",I),L(R),ie(R),R.isVideoTexture)u.delete(R);if(R.isHTMLTexture)f.delete(R)}function O(R){R.removeEventListener("dispose",V),L(R),se(R)}function K(){for(let R of g){let w=R.deref();if(w===void 0)continue;if(w.isRenderTarget===!0)O(w);else z(w)}g.clear(),f.clear()}function ie(R){let w=i.get(R);if(w.__webglInit===void 0)return;let X=R.source,ue=d.get(X);if(ue){let ae=ue[w.__cacheKey];if(ae.usedTimes--,ae.usedTimes===0)W(R);if(Object.keys(ue).length===0)d.delete(X)}i.remove(R)}function W(R){let w=i.get(R);e.deleteTexture(w.__webglTexture);let X=R.source,ue=d.get(X);delete ue[w.__cacheKey],a.memory.textures--}function se(R){let w=i.get(R);if(w.__depthDisposeCallback)w.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R)z(X);if(R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let ge=0;ge<w.__webglFramebuffer[ae].length;ge++)e.deleteFramebuffer(w.__webglFramebuffer[ae][ge]);else e.deleteFramebuffer(w.__webglFramebuffer[ae]);if(w.__webglDepthbuffer)e.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)e.deleteFramebuffer(w.__webglFramebuffer[ae]);else e.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer)e.deleteRenderbuffer(w.__webglDepthbuffer);if(w.__webglMultisampledFramebuffer)e.deleteFramebuffer(w.__webglMultisampledFramebuffer);if(w.__webglColorRenderbuffer){for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)if(w.__webglColorRenderbuffer[ae])e.deleteRenderbuffer(w.__webglColorRenderbuffer[ae])}if(w.__webglDepthRenderbuffer)e.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ue=R.textures;for(let ae=0,ge=ue.length;ae<ge;ae++){let Me=i.get(ue[ae]);if(Me.__webglTexture)e.deleteTexture(Me.__webglTexture),a.memory.textures--;i.remove(ue[ae])}i.remove(R)}let Q=0;function ne(){Q=0}function Ue(){return Q}function Le(R){Q=R}function re(){let R=Q;if(R>=r.maxTextures)it("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures);return Q+=1,R}function he(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ze(R,w){let X=i.get(R);if(R.isVideoTexture)tt(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let ue=R.image;if(ue===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(X,R,w);return}}else if(R.isExternalTexture)X.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+w)}function Ye(R,w){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){Ne(X,R,w);return}else if(R.isExternalTexture)X.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+w)}function qe(R,w){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){Ne(X,R,w);return}n.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+w)}function De(R,w){let X=i.get(R);if(R.version>0&&X.__version!==R.version){Fe(X,R,w);return}n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+w)}let It={[W0]:e.REPEAT,[X0]:e.CLAMP_TO_EDGE,[Z0]:e.MIRRORED_REPEAT},mt={[vi]:e.NEAREST,[q0]:e.NEAREST_MIPMAP_NEAREST,[bu]:e.NEAREST_MIPMAP_LINEAR,[Ci]:e.LINEAR,[r1]:e.LINEAR_MIPMAP_NEAREST,[Aa]:e.LINEAR_MIPMAP_LINEAR},Qe={[d1]:e.NEVER,[ah]:e.ALWAYS,[p1]:e.LESS,[rh]:e.LEQUAL,[m1]:e.EQUAL,[sh]:e.GEQUAL,[g1]:e.GREATER,[x1]:e.NOTEQUAL};function Ct(R,w){let{magFilter:X,minFilter:ue}=w;if(w.type===rr&&w.format!==Ls&&w.format!==Cr&&t.has("OES_texture_float_linear")===!1){if(X!==vi||ue!==vi&&ue!==q0)nr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");X=vi,ue=ue!==vi&&ue!==Ci&&w.mipmaps.length>0?q0:vi}if(e.texParameteri(R,e.TEXTURE_WRAP_S,It[w.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,It[w.wrapT]),R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texParameteri(R,e.TEXTURE_WRAP_R,It[w.wrapR]);if(e.texParameteri(R,e.TEXTURE_MAG_FILTER,mt[X]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,mt[ue]),w.compareFunction)e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Qe[w.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===vi)return;if(w.minFilter!==bu&&w.minFilter!==Aa)return;if(w.type===rr&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ae=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function le(R,w){let X=!1;if(R.__webglInit===void 0)R.__webglInit=!0,w.addEventListener("dispose",I),C(w);let ue=w.source,ae=d.get(ue);if(ae===void 0)ae={},d.set(ue,ae);let ge=he(w);if(ge!==R.__cacheKey){if(ae[ge]===void 0)ae[ge]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,X=!0;ae[ge].usedTimes++;let Me=ae[R.__cacheKey];if(Me!==void 0){if(ae[R.__cacheKey].usedTimes--,Me.usedTimes===0)W(w)}R.__cacheKey=ge,R.__webglTexture=ae[ge].texture}return X}function me(R,w,X){return Math.floor(Math.floor(R/X)/w)}function xe(R,w,X,ue){let ge=R.updateRanges;if(ge.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,w.width,w.height,X,ue,w.data);else{ge.sort((Ke,P)=>Ke.start-P.start);let Me=0;for(let Ke=1;Ke<ge.length;Ke++){let P=ge[Me],ee=ge[Ke],ce=P.start+P.count,de=me(ee.start,w.width,4),Ae=me(P.start,w.width,4);if(ee.start<=ce+1&&de===Ae&&me(ee.start+ee.count-1,w.width,4)===de)P.count=Math.max(P.count,ee.start+ee.count-P.start);else++Me,ge[Me]=ee}ge.length=Me+1;let j=n.getParameter(e.UNPACK_ROW_LENGTH),te=n.getParameter(e.UNPACK_SKIP_PIXELS),ye=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,w.width);for(let Ke=0,P=ge.length;Ke<P;Ke++){let ee=ge[Ke],ce=Math.floor(ee.start/4),de=Math.ceil(ee.count/4),Ae=ce%w.width,Ie=Math.floor(ce/w.width),Oe=de,be=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ie),n.texSubImage2D(e.TEXTURE_2D,0,Ae,Ie,Oe,1,X,ue,w.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,j),n.pixelStorei(e.UNPACK_SKIP_PIXELS,te),n.pixelStorei(e.UNPACK_SKIP_ROWS,ye)}}function Ne(R,w,X){let ue=e.TEXTURE_2D;if(w.isDataArrayTexture||w.isCompressedArrayTexture)ue=e.TEXTURE_2D_ARRAY;if(w.isData3DTexture)ue=e.TEXTURE_3D;let ae=le(R,w),ge=w.source;n.bindTexture(ue,R.__webglTexture,e.TEXTURE0+X);let Me=i.get(ge);if(ge.version!==Me.__version||ae===!0){if(n.activeTexture(e.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let be=Tt.getPrimaries(Tt.workingColorSpace),pt=w.colorSpace===Ns?null:Tt.getPrimaries(w.colorSpace),We=w.colorSpace===Ns||be===pt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}n.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment);let te=v(w.image,!1,r.maxTextureSize);te=at(w,te);let ye=s.convert(w.format,w.colorSpace),Ke=s.convert(w.type),P=A(w.internalFormat,ye,Ke,w.normalized,w.colorSpace,w.isVideoTexture);Ct(ue,w);let ee,ce=w.mipmaps,de=w.isVideoTexture!==!0,Ae=Me.__version===void 0||ae===!0,Ie=ge.dataReady,Oe=S(w,te);if(w.isDepthTexture){if(P=b(w.format===Cr,w.type),Ae)if(de)n.texStorage2D(e.TEXTURE_2D,1,P,te.width,te.height);else n.texImage2D(e.TEXTURE_2D,0,P,te.width,te.height,0,ye,Ke,null)}else if(w.isDataTexture)if(ce.length>0){if(de&&Ae)n.texStorage2D(e.TEXTURE_2D,Oe,P,ce[0].width,ce[0].height);for(let be=0,pt=ce.length;be<pt;be++)if(ee=ce[be],de){if(Ie)n.texSubImage2D(e.TEXTURE_2D,be,0,0,ee.width,ee.height,ye,Ke,ee.data)}else n.texImage2D(e.TEXTURE_2D,be,P,ee.width,ee.height,0,ye,Ke,ee.data);w.generateMipmaps=!1}else if(de){if(Ae)n.texStorage2D(e.TEXTURE_2D,Oe,P,te.width,te.height);if(Ie)xe(w,te,ye,Ke)}else n.texImage2D(e.TEXTURE_2D,0,P,te.width,te.height,0,ye,Ke,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){if(de&&Ae)n.texStorage3D(e.TEXTURE_2D_ARRAY,Oe,P,ce[0].width,ce[0].height,te.depth);for(let be=0,pt=ce.length;be<pt;be++)if(ee=ce[be],w.format!==Ar)if(ye!==null)if(de){if(Ie)if(w.layerUpdates.size>0){let We=zh(ee.width,ee.height,w.format,w.type);for(let Ce of w.layerUpdates){let bt=ee.data.subarray(Ce*We/ee.data.BYTES_PER_ELEMENT,(Ce+1)*We/ee.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,be,0,0,Ce,ee.width,ee.height,1,ye,bt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,be,0,0,0,ee.width,ee.height,te.depth,ye,ee.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,be,P,ee.width,ee.height,te.depth,0,ee.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(de){if(Ie)n.texSubImage3D(e.TEXTURE_2D_ARRAY,be,0,0,0,ee.width,ee.height,te.depth,ye,Ke,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,be,P,ee.width,ee.height,te.depth,0,ye,Ke,ee.data);if(w.layerUpdates.size>0)w.clearLayerUpdates()}else{if(de&&Ae)n.texStorage2D(e.TEXTURE_2D,Oe,P,ce[0].width,ce[0].height);for(let be=0,pt=ce.length;be<pt;be++)if(ee=ce[be],w.format!==Ar)if(ye!==null)if(de){if(Ie)n.compressedTexSubImage2D(e.TEXTURE_2D,be,0,0,ee.width,ee.height,ye,ee.data)}else n.compressedTexImage2D(e.TEXTURE_2D,be,P,ee.width,ee.height,0,ee.data);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(de){if(Ie)n.texSubImage2D(e.TEXTURE_2D,be,0,0,ee.width,ee.height,ye,Ke,ee.data)}else n.texImage2D(e.TEXTURE_2D,be,P,ee.width,ee.height,0,ye,Ke,ee.data)}else if(w.isDataArrayTexture)if(de){if(Ae)n.texStorage3D(e.TEXTURE_2D_ARRAY,Oe,P,te.width,te.height,te.depth);if(Ie)if(w.layerUpdates.size>0){let be=zh(te.width,te.height,w.format,w.type);for(let pt of w.layerUpdates){let We=te.data.subarray(pt*be/te.data.BYTES_PER_ELEMENT,(pt+1)*be/te.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,pt,te.width,te.height,1,ye,Ke,We)}w.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ye,Ke,te.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,P,te.width,te.height,te.depth,0,ye,Ke,te.data);else if(w.isData3DTexture)if(de){if(Ae)n.texStorage3D(e.TEXTURE_3D,Oe,P,te.width,te.height,te.depth);if(Ie)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ye,Ke,te.data)}else n.texImage3D(e.TEXTURE_3D,0,P,te.width,te.height,te.depth,0,ye,Ke,te.data);else if(w.isFramebufferTexture){if(Ae)if(de)n.texStorage2D(e.TEXTURE_2D,Oe,P,te.width,te.height);else{let be=te.width,pt=te.height;for(let We=0;We<Oe;We++)n.texImage2D(e.TEXTURE_2D,We,P,be,pt,0,ye,Ke,null),be>>=1,pt>>=1}}else if(w.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let be=e.canvas;if(be.getAttribute("content")!=="drawable")be.setAttribute("content","drawable");if(!te.hasAttribute("drawable"))te.setAttribute("drawable","");if(te.parentNode!==be){be.appendChild(te),f.add(w),be.onpaint=(bt)=>{let yn=bt.changedElements;for(let Ei of f)if(yn.includes(Ei.image))Ei.needsUpdate=!0},be.requestPaint();return}let pt;try{pt=be.getElementImageDefaultSize(te)}catch(bt){if(bt.name!=="InvalidStateError")throw bt;be.requestPaint();return}let We=Math.ceil(pt.width),Ce=Math.ceil(pt.height);if(We===0||Ce===0)return;if(Ae||R.__width!==We||R.__height!==Ce)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,We,Ce,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=We,R.__height=Ce;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,te,{width:We,height:Ce}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ce.length>0){if(de&&Ae){let be=Tn(ce[0]);n.texStorage2D(e.TEXTURE_2D,Oe,P,be.width,be.height)}for(let be=0,pt=ce.length;be<pt;be++)if(ee=ce[be],de){if(Ie)n.texSubImage2D(e.TEXTURE_2D,be,0,0,ye,Ke,ee)}else n.texImage2D(e.TEXTURE_2D,be,P,ye,Ke,ee);w.generateMipmaps=!1}else if(de){if(Ae){let be=Tn(te);n.texStorage2D(e.TEXTURE_2D,Oe,P,be.width,be.height)}if(Ie)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ye,Ke,te)}else n.texImage2D(e.TEXTURE_2D,0,P,ye,Ke,te);if(_(w)&&w.mipmapsAutoUpdate===!0)M(ue);if(Me.__version=ge.version,w.onUpdate)w.onUpdate(w)}R.__version=w.version}function Fe(R,w,X){if(w.image.length!==6)return;let ue=le(R,w),ae=w.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+X);let ge=i.get(ae);if(ae.version!==ge.__version||ue===!0){n.activeTexture(e.TEXTURE0+X);let Me=Tt.getPrimaries(Tt.workingColorSpace),j=w.colorSpace===Ns?null:Tt.getPrimaries(w.colorSpace),te=w.colorSpace===Ns||Me===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ye=w.isCompressedTexture||w.image[0].isCompressedTexture,Ke=w.image[0]&&w.image[0].isDataTexture,P=[];for(let Ce=0;Ce<6;Ce++){if(!ye&&!Ke)P[Ce]=v(w.image[Ce],!0,r.maxCubemapSize);else P[Ce]=Ke?w.image[Ce].image:w.image[Ce];P[Ce]=at(w,P[Ce])}let ee=P[0],ce=s.convert(w.format,w.colorSpace),de=s.convert(w.type),Ae=A(w.internalFormat,ce,de,w.normalized,w.colorSpace),Ie=w.isVideoTexture!==!0,Oe=ge.__version===void 0||ue===!0,be=ae.dataReady,pt=S(w,ee);Ct(e.TEXTURE_CUBE_MAP,w);let We;if(w.isDepthTexture){if(Ae=b(w.format===Cr,w.type),Oe)if(Ie)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ae,ee.width,ee.height);else for(let Ce=0;Ce<6;Ce++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,ee.width,ee.height,0,ce,de,null)}else if(ye){if(Ie&&Oe)n.texStorage2D(e.TEXTURE_CUBE_MAP,pt,Ae,ee.width,ee.height);for(let Ce=0;Ce<6;Ce++){We=P[Ce].mipmaps;for(let bt=0;bt<We.length;bt++){let yn=We[bt];if(w.format!==Ar)if(ce!==null)if(Ie){if(be)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt,0,0,yn.width,yn.height,ce,yn.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt,Ae,yn.width,yn.height,0,yn.data);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ie){if(be)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt,0,0,yn.width,yn.height,ce,de,yn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt,Ae,yn.width,yn.height,0,ce,de,yn.data)}}}else{if(We=w.mipmaps,Ie&&Oe){if(We.length>0)pt++;let Ce=Tn(P[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,pt,Ae,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Ke){if(Ie){if(be)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,P[Ce].width,P[Ce].height,ce,de,P[Ce].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,P[Ce].width,P[Ce].height,0,ce,de,P[Ce].data);for(let bt=0;bt<We.length;bt++){let Ei=We[bt].image[Ce].image;if(Ie){if(be)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt+1,0,0,Ei.width,Ei.height,ce,de,Ei.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt+1,Ae,Ei.width,Ei.height,0,ce,de,Ei.data)}}else{if(Ie){if(be)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ce,de,P[Ce])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,ce,de,P[Ce]);for(let bt=0;bt<We.length;bt++){let yn=We[bt];if(Ie){if(be)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt+1,0,0,ce,de,yn.image[Ce])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt+1,Ae,ce,de,yn.image[Ce])}}}if(_(w)&&w.mipmapsAutoUpdate===!0)M(e.TEXTURE_CUBE_MAP);if(ge.__version=ae.version,w.onUpdate)w.onUpdate(w)}R.__version=w.version}function Je(R,w,X,ue,ae,ge){let Me=s.convert(X.format,X.colorSpace),j=s.convert(X.type),te=A(X.internalFormat,Me,j,X.normalized,X.colorSpace),ye=i.get(w),Ke=i.get(X);if(Ke.__renderTarget=w,!ye.__hasExternalTextures){let P=Math.max(1,w.width>>ge),ee=Math.max(1,w.height>>ge);if(ae===e.TEXTURE_3D||ae===e.TEXTURE_2D_ARRAY)n.texImage3D(ae,ge,te,P,ee,w.depth,0,Me,j,null);else n.texImage2D(ae,ge,te,P,ee,0,Me,j,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,R),Ht(w))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,ae,Ke.__webglTexture,0,ve(w));else if(ae===e.TEXTURE_2D||ae>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ue,ae,Ke.__webglTexture,ge);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ze(R,w,X){if(e.bindRenderbuffer(e.RENDERBUFFER,R),w.depthBuffer){let ue=w.depthTexture,ae=ue&&ue.isDepthTexture?ue.type:null,ge=b(w.stencilBuffer,ae),Me=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Ht(w))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(w),ge,w.width,w.height);else if(X)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(w),ge,w.width,w.height);else e.renderbufferStorage(e.RENDERBUFFER,ge,w.width,w.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Me,e.RENDERBUFFER,R)}else{let ue=w.textures;for(let ae=0;ae<ue.length;ae++){let ge=ue[ae],Me=s.convert(ge.format,ge.colorSpace),j=s.convert(ge.type),te=A(ge.internalFormat,Me,j,ge.normalized,ge.colorSpace);if(Ht(w))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(w),te,w.width,w.height);else if(X)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(w),te,w.width,w.height);else e.renderbufferStorage(e.RENDERBUFFER,te,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function yt(R,w,X){let ue=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(w.depthTexture);ae.__renderTarget=w;let ge=ue?w.depthTexture.image[0]:w.depthTexture.image;if(!ae.__webglTexture||ge.width!==w.width||ge.height!==w.height)ge.width=w.width,ge.height=w.height,w.depthTexture.needsUpdate=!0;if(ue)De(w.depthTexture,0);else ze(w.depthTexture,0);let Me=ae.__webglTexture,j=ve(w),te=ue?e.TEXTURE_CUBE_MAP_POSITIVE_X+X:e.TEXTURE_2D,ye=w.depthTexture.format===Cr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ls)if(Ht(w))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ye,te,Me,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,ye,te,Me,0);else if(w.depthTexture.format===Cr)if(Ht(w))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ye,te,Me,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,ye,te,Me,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(R){let w=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ue=R.depthTexture;if(w.__depthDisposeCallback)w.__depthDisposeCallback();if(ue){let ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",ae)};ue.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=ue}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ue=0;ue<6;ue++)yt(w.__webglFramebuffer[ue],R,ue);else if(R.texture.mipmaps.length>0)yt(w.__webglFramebuffer[0],R,0);else yt(w.__webglFramebuffer,R,0);else if(X){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=e.createRenderbuffer(),Ze(w.__webglDepthbuffer[ue],R,!1);else{let ae=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer[ue];e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,ge)}}else{if(R.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer);if(w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),Ze(w.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,ge)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Nt(R,w,X){let ue=i.get(R);if(w!==void 0)Je(ue.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(X!==void 0)xt(R)}function N(R){let w=R.texture,X=i.get(R),ue=i.get(w);R.addEventListener("dispose",V),C(R);let ae=R.textures,ge=R.isWebGLCubeRenderTarget===!0,Me=ae.length>1;if(!Me){if(ue.__webglTexture===void 0)ue.__webglTexture=e.createTexture();ue.__version=w.version,a.memory.textures++}if(ge){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let te=0;te<w.mipmaps.length;te++)X.__webglFramebuffer[j][te]=e.createFramebuffer()}else X.__webglFramebuffer[j]=e.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)X.__webglFramebuffer[j]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(Me)for(let j=0,te=ae.length;j<te;j++){let ye=i.get(ae[j]);if(ye.__webglTexture===void 0)ye.__webglTexture=e.createTexture(),a.memory.textures++}if(R.samples>0&&Ht(R)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<ae.length;j++){let te=ae[j];X.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let ye=s.convert(te.format,te.colorSpace),Ke=s.convert(te.type),P=A(te.internalFormat,ye,Ke,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),ee=ve(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,P,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,X.__webglColorRenderbuffer[j])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer)X.__webglDepthRenderbuffer=e.createRenderbuffer(),Ze(X.__webglDepthRenderbuffer,R,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ge){n.bindTexture(e.TEXTURE_CUBE_MAP,ue.__webglTexture),Ct(e.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)Je(X.__webglFramebuffer[j][te],R,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,te);else Je(X.__webglFramebuffer[j],R,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);if(_(w))M(e.TEXTURE_CUBE_MAP);else if(w.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,w.mipmaps.length-1);n.unbindTexture()}else if(Me){for(let j=0,te=ae.length;j<te;j++){let ye=ae[j],Ke=i.get(ye),P=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)P=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(P,Ke.__webglTexture),Ct(P,ye),Je(X.__webglFramebuffer,R,ye,e.COLOR_ATTACHMENT0+j,P,0),_(ye))M(P)}n.unbindTexture()}else{let j=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)j=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(j,ue.__webglTexture),Ct(j,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)Je(X.__webglFramebuffer[te],R,w,e.COLOR_ATTACHMENT0,j,te);else Je(X.__webglFramebuffer,R,w,e.COLOR_ATTACHMENT0,j,0);if(_(w))M(j);else if(w.mipmaps.length>0)e.texParameteri(j,e.TEXTURE_MAX_LEVEL,w.mipmaps.length-1);n.unbindTexture()}if(R.depthBuffer)xt(R)}function wn(R){let w=R.textures;for(let X=0,ue=w.length;X<ue;X++){let ae=w[X];if(_(ae)&&ae.mipmapsAutoUpdate===!0){let ge=E(R),Me=i.get(ae).__webglTexture;n.bindTexture(ge,Me),M(ge),n.unbindTexture()}}}let ht=[];function bn(R){if(R.samples>0){if(Ht(R)===!1){let{textures:w,width:X,height:ue}=R,ae=e.COLOR_BUFFER_BIT,ge=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Me=i.get(R),j=w.length>1;if(j)for(let ye=0;ye<w.length;ye++)n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ye=0;ye<w.length;ye++){if(R.resolveDepthBuffer){if(R.depthBuffer)ae|=e.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)ae|=e.STENCIL_BUFFER_BIT}if(j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let Ke=i.get(w[ye]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ke,0)}if(e.blitFramebuffer(0,0,X,ue,0,0,X,ue,ae,e.NEAREST),l===!0){if(ht.length=0,ht.push(e.COLOR_ATTACHMENT0+ye),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)ht.push(ge);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ht)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let ye=0;ye<w.length;ye++){n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let Ke=i.get(w[ye]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,Ke,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}}function ve(R){return Math.min(r.maxSamples,R.samples)}function Ht(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function tt(R){let w=a.render.frame;if(u.get(R)!==w)u.set(R,w),R.update()}function at(R,w){let{colorSpace:X,format:ue,type:ae}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return w;if(X!==nh&&X!==Ns)if(Tt.getTransfer(X)===Jt){if(ue!==Ar||ae!==Xi)it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else nt("WebGLTextures: Unsupported texture color space:",X);return w}function Tn(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)c.width=R.displayWidth,c.height=R.displayHeight;else c.width=R.width,c.height=R.height;return c}this.allocateTextureUnit=re,this.resetTextureUnits=ne,this.getTextureUnits=Ue,this.setTextureUnits=Le,this.setTexture2D=ze,this.setTexture2DArray=Ye,this.setTexture3D=qe,this.setTextureCube=De,this.rebindTextures=Nt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=wn,this.updateMultisampleRenderTarget=bn,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=Ht,this.dispose=K}function lv(e,t){function n(i,r=Ns){let s,a=Tt.getTransfer(r);if(i===Xi)return e.UNSIGNED_BYTE;if(i===_u)return e.UNSIGNED_SHORT_4_4_4_4;if(i===vu)return e.UNSIGNED_SHORT_5_5_5_1;if(i===o1)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===l1)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===s1)return e.BYTE;if(i===a1)return e.SHORT;if(i===To)return e.UNSIGNED_SHORT;if(i===yu)return e.INT;if(i===Xr)return e.UNSIGNED_INT;if(i===rr)return e.FLOAT;if(i===sr)return e.HALF_FLOAT;if(i===c1)return e.ALPHA;if(i===u1)return e.RGB;if(i===Ar)return e.RGBA;if(i===Ls)return e.DEPTH_COMPONENT;if(i===Cr)return e.DEPTH_STENCIL;if(i===h1)return e.RED;if(i===Mu)return e.RED_INTEGER;if(i===Ds)return e.RG;if(i===Su)return e.RG_INTEGER;if(i===wu)return e.RGBA_INTEGER;if(i===$0||i===Y0||i===J0||i===K0)if(a===Jt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$0)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Y0)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===J0)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===K0)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$0)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Y0)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===J0)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===K0)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tu||i===Eu||i===Au||i===Cu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Tu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Au)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ru||i===Iu||i===Pu||i===Lu||i===Du||i===j0||i===Nu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ru||i===Iu)return a===Jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Pu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lu)return s.COMPRESSED_R11_EAC;if(i===Du)return s.COMPRESSED_SIGNED_R11_EAC;if(i===j0)return s.COMPRESSED_RG11_EAC;if(i===Nu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uu||i===Fu||i===Ou||i===Bu||i===zu||i===ku||i===Hu||i===Gu||i===Vu||i===Wu||i===Xu||i===Zu||i===qu||i===$u)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Uu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ou)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ku)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qu)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$u)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yu||i===Ju||i===Ku)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Yu)return a===Jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ju)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ku)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ju||i===Qu||i===Q0||i===eh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ju)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Qu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Q0)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ps)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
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

}`;class xm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hl(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Pr({vertexShader:cv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Mi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bm extends Rr{constructor(e,t){super();let n=this,i=null,r=1,s=null,a="local-floor",o=1,l=null,c=null,u=null,f=null,h=null,d=null,g=typeof XRWebGLBinding<"u",y=new xm,m={},p=t.getContextAttributes(),v=null,_=null,M=[],E=[],A=new _e,b=null,S=null,C=new di;C.viewport=new an;let L=new di;L.viewport=new an;let I=[C,L],V=new Fh,z=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let he=M[re];if(he===void 0)he=new Ao,M[re]=he;return he.getTargetRaySpace()},this.getControllerGrip=function(re){let he=M[re];if(he===void 0)he=new Ao,M[re]=he;return he.getGripSpace()},this.getHand=function(re){let he=M[re];if(he===void 0)he=new Ao,M[re]=he;return he.getHandSpace()};function K(re){let he=E.indexOf(re.inputSource);if(he===-1)return;let ze=M[he];if(ze!==void 0)ze.update(re.inputSource,re.frame,l||s),ze.dispatchEvent({type:re.type,data:re.inputSource})}function ie(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",ie),i.removeEventListener("inputsourceschange",W);for(let re=0;re<M.length;re++){let he=E[re];if(he===null)continue;E[re]=null,M[re].disconnect(he)}z=null,O=null,y.reset();for(let re in m)delete m[re];if(e.setRenderTarget(v),h=null,f=null,u=null,i=null,_=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(A.width,A.height,!1),S!==null){let re=S.camera;re.fov=S.fov,re.zoom=S.zoom,re.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){if(r=re,n.isPresenting===!0)it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){if(a=re,n.isPresenting===!0)it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){if(u===null&&g)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(re){if(i=re,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",ie),i.addEventListener("inputsourceschange",W),p.xrCompatible!==!0)await t.makeXRCompatible();if(b=e.getPixelRatio(),e.getSize(A),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ze={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,t,ze),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new Ri(h.framebufferWidth,h.framebufferHeight,{format:Ar,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ze=null,Ye=null,qe=null;if(p.depth)qe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=p.stencil?Cr:Ls,Ye=p.stencil?Ps:Xr;let De={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(De),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Ri(f.textureWidth,f.textureHeight,{format:Ar,type:Xi,depthTexture:new Zr(f.textureWidth,f.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await i.requestReferenceSpace(a),Le.setContext(i),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function W(re){for(let he=0;he<re.removed.length;he++){let ze=re.removed[he],Ye=E.indexOf(ze);if(Ye>=0)E[Ye]=null,M[Ye].disconnect(ze)}for(let he=0;he<re.added.length;he++){let ze=re.added[he],Ye=E.indexOf(ze);if(Ye===-1){for(let De=0;De<M.length;De++)if(De>=E.length){E.push(ze),Ye=De;break}else if(E[De]===null){E[De]=ze,Ye=De;break}if(Ye===-1)break}let qe=M[Ye];if(qe)qe.connect(ze)}}function se(re,he){if(he===null)re.matrixWorld.copy(re.matrix);else re.matrixWorld.multiplyMatrices(he.matrixWorld,re.matrix);re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(i===null)return;let{near:he,far:ze}=re;if(y.texture!==null){if(y.depthNear>0)he=y.depthNear;if(y.depthFar>0)ze=y.depthFar}if(V.near=L.near=C.near=he,V.far=L.far=C.far=ze,z!==V.near||O!==V.far)i.updateRenderState({depthNear:V.near,depthFar:V.far}),z=V.near,O=V.far;V.layers.mask=re.layers.mask|6,C.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;let Ye=re.parent,qe=V.cameras;se(V,Ye);for(let De=0;De<qe.length;De++)se(qe[De],Ye);if(V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),S===null&&re.isPerspectiveCamera)S={camera:re,fov:re.fov,zoom:re.zoom};Q(re,V,Ye)};function Q(re,he,ze){if(ze===null)re.matrix.copy(he.matrixWorld);else re.matrix.copy(ze.matrixWorld),re.matrix.invert(),re.matrix.multiply(he.matrixWorld);if(re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(he.projectionMatrix),re.projectionMatrixInverse.copy(he.projectionMatrixInverse),re.isPerspectiveCamera)re.fov=k0*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1}this.getCamera=function(){return V},this.getFoveation=function(){if(f===null&&h===null)return;return o},this.setFoveation=function(re){if(o=re,f!==null)f.fixedFoveation=re;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=re},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(V)},this.getCameraTexture=function(re){return m[re]};let ne=null;function Ue(re,he){if(c=he.getViewerPose(l||s),d=he,c!==null){let ze=c.views;if(h!==null)e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_);let Ye=!1;if(ze.length!==V.cameras.length)V.cameras.length=0,Ye=!0;for(let mt=0;mt<ze.length;mt++){let Qe=ze[mt],Ct=null;if(h!==null)Ct=h.getViewport(Qe);else{let me=u.getViewSubImage(f,Qe);if(Ct=me.viewport,mt===0)e.setRenderTargetTextures(_,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(_)}let le=I[mt];if(le===void 0)le=new di,le.layers.enable(mt),le.viewport=new an,I[mt]=le;if(le.matrix.fromArray(Qe.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Qe.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),mt===0)V.matrix.copy(le.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale);if(Ye===!0)V.cameras.push(le)}let qe=i.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let mt=u.getDepthInformation(ze[0]);if(mt&&mt.isValid&&mt.texture)y.init(mt,i.renderState)}if(qe&&qe.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let mt=0;mt<ze.length;mt++){let Qe=ze[mt].camera;if(Qe){let Ct=m[Qe];if(!Ct)Ct=new hl,m[Qe]=Ct;let le=u.getCameraImage(Qe);Ct.sourceTexture=le}}}}for(let ze=0;ze<M.length;ze++){let Ye=E[ze],qe=M[ze];if(Ye!==null&&qe!==void 0)qe.update(Ye,he,l||s)}if(ne)ne(re,he);if(he.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:he});d=null}let Le=new tm;Le.setAnimationLoop(Ue),this.setAnimationLoop=function(re){ne=re},this.dispose=function(){}}}var hv=new Ft,ym=new lt;ym.set(-1,0,0,0,1,0,0,0,1);function fv(e,t){function n(m,p){if(m.matrixAutoUpdate===!0)m.updateMatrix();p.value.copy(m.matrix)}function i(m,p){if(p.color.getRGB(m.fogColor.value,vh(e)),p.isFog)m.fogNear.value=p.near,m.fogFar.value=p.far;else if(p.isFogExp2)m.fogDensity.value=p.density}function r(m,p,v,_,M){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)s(m,p);else if(p.isMeshLambertMaterial){if(s(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)s(m,p),f(m,p);else if(p.isMeshPhongMaterial){if(s(m,p),u(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(s(m,p),h(m,p),p.isMeshPhysicalMaterial)d(m,p,M)}else if(p.isMeshMatcapMaterial)s(m,p),g(m,p);else if(p.isMeshDepthMaterial)s(m,p);else if(p.isMeshDistanceMaterial)s(m,p),y(m,p);else if(p.isMeshNormalMaterial)s(m,p);else if(p.isLineBasicMaterial){if(a(m,p),p.isLineDashedMaterial)o(m,p)}else if(p.isPointsMaterial)l(m,p,v,_);else if(p.isSpriteMaterial)c(m,p);else if(p.isShadowMaterial)m.color.value.copy(p.color),m.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function s(m,p){if(m.opacity.value=p.opacity,p.color)m.diffuse.value.copy(p.color);if(p.emissive)m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.bumpMap){if(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pi)m.bumpScale.value*=-1}if(p.normalMap){if(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pi)m.normalScale.value.negate()}if(p.displacementMap)m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias;if(p.emissiveMap)m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform);if(p.specularMap)m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest;let v=t.get(p),{envMap:_,envMapRotation:M}=v;if(_){if(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(ym);m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio}if(p.lightMap)m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform);if(p.aoMap)m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform)}function a(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map)m.map.value=p.map,n(p.map,m.mapTransform)}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map)m.map.value=p.map,n(p.map,m.uvTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function c(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){if(p.gradientMap)m.gradientMap.value=p.gradientMap}function h(m,p){if(m.metalness.value=p.metalness,p.metalnessMap)m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=p.roughness,p.roughnessMap)m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform);if(p.envMap)m.envMapIntensity.value=p.envMapIntensity}function d(m,p,v){if(m.ior.value=p.ior,p.diffuseRoughness>0){if(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(p.sheen>0){if(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform);if(p.sheenRoughnessMap)m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform);if(p.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pi)m.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)m.dispersion.value=p.dispersion;if(p.retroreflectivity>0)m.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform);if(p.iridescenceThicknessMap)m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(p.transmission>0){if(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap)m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=p.thickness,p.thicknessMap)m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap)m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform);if(p.specularIntensityMap)m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform)}function g(m,p){if(p.matcap)m.matcap.value=p.matcap}function y(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function dv(e,t,n,i){let r={},s={};function a(v,_){let M=_.program;i.uniformBlockBinding(v,M,r[v.id])}function o(v,_){let M=r[v.id];if(M===void 0)g(v),M=l(v),r[v.id]=M,v.addEventListener("dispose",m);let E=_.program;i.updateUBOMapping(v,E);let A=t.render.frame;if(s[v.id]!==A)c(v),s[v.id]=A}function l(v){let _=e.createBuffer(),{__size:M,usage:E}=v;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,M,E),e.bindBuffer(e.UNIFORM_BUFFER,null),_}function c(v){let _=r[v.id],{uniforms:M,__cache:E}=v;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let A=0,b=M.length;A<b;A++){let S=M[A];if(Array.isArray(S))for(let C=0,L=S.length;C<L;C++)u(S[C],A,C,E);else u(S,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(v,_,M,E){if(h(v,_,M,E)===!0){let{__offset:A,value:b}=v;if(Array.isArray(b)){let S=0;for(let C=0;C<b.length;C++){let L=b[C],I=y(L,!0);f(L,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,v.__data)}}function f(v,_,M){if(typeof v==="number"||typeof v==="boolean")_[M]=v;else if(v.isMatrix3)_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0;else if(ArrayBuffer.isView(v))_.set(v.subarray(0,_.length-M),M);else v.toArray(_,M)}function h(v,_,M,E){let A=v.value,b=_+"_"+M;if(Array.isArray(A)){if(E[b]===void 0)E[b]=[];let S=E[b],C=!1;for(let L=0;L<A.length;L++)if(d(A[L],S,L)===!0)C=!0;return C}return d(A,E,b)}function d(v,_,M){if(_[M]===void 0){if(typeof v==="number"||typeof v==="boolean")_[M]=v;else if(ArrayBuffer.isView(v))_[M]=v.slice();else _[M]=v.clone();return!0}else{let E=_[M];if(typeof v==="number"||typeof v==="boolean"){if(E!==v)return _[M]=v,!0}else if(ArrayBuffer.isView(v))return!0;else if(E.equals(v)===!1)return E.copy(v),!0}return!1}function g(v){let _=v.uniforms,M=0,E=16;for(let b=0,S=_.length;b<S;b++){let C=Array.isArray(_[b])?_[b]:[_[b]];for(let L=0,I=C.length;L<I;L++){let V=C[L],z=Array.isArray(V.value)?V.value:[V.value],O=Array.isArray(_[b])||Array.isArray(V.value),K=M;for(let W=0,se=z.length;W<se;W++){let Q=z[W],ne=y(Q,O),Ue=M%E,Le=Ue%ne.boundary,re=Ue+Le;if(M+=Le,re!==0&&E-re<ne.storage)M+=E-re;if(W===0)K=M;M+=ne.storage}let ie=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new ie((M-K)/Float32Array.BYTES_PER_ELEMENT),V.__offset=K}}let A=M%E;if(A>0)M+=E-A;return v.__size=M,v.__cache={},this}function y(v,_){let M={boundary:0,storage:0};if(typeof v==="number"||typeof v==="boolean")M.boundary=4,M.storage=4;else if(v.isVector2)M.boundary=8,M.storage=8;else if(v.isVector3||v.isColor)M.boundary=16,M.storage=12;else if(v.isVector4)M.boundary=16,M.storage=16;else if(v.isMatrix3)M.boundary=16,M.storage=48;else if(v.isMatrix4)M.boundary=16,M.storage=64;else if(v.isTexture)it("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(v))M.boundary=16,M.storage=v.byteLength;else it("WebGLRenderer: Unsupported uniform value type.",v);if(_===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function m(v){let _=v.target;_.removeEventListener("dispose",m),e.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let v in r)e.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:p}}var pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),lr=null;function mv(){if(lr===null)lr=new al(pv,16,16,Ds,sr),lr.name="DFG_LUT",lr.minFilter=Ci,lr.magFilter=Ci,lr.wrapS=X0,lr.wrapT=X0,lr.generateMipmaps=!1,lr.needsUpdate=!0;return lr}class Wh{constructor(e={}){let{canvas:t=b1(),context:n=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Xi}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=s;let g=h,y=new Set([wu,Su,Mu]),m=new Set([Xi,Xr,To,Ps,_u,vu]),p=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,E=null,A=[],b=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,I=null,V=null,z=null,O=null;this._outputColorSpace=Us;let K=0,ie=0,W=null,se=-1,Q=null,ne=new an,Ue=new an,Le=null,re=new ot(0),he=0,{width:ze,height:Ye}=t,qe=1,De=null,It=null,mt=new an(0,0,ze,Ye),Qe=new an(0,0,ze,Ye),Ct=!1,le=new As,me=new ll,xe=!1,Ne=!1,Fe=new Ft,Je=new U,Ze=new an,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Nt(){return W===null?qe:1}let N=n;function wn(T,D){return t.getContext(T,D)}let ht,bn,ve,Ht,tt,at,Tn,R,w,X,ue,ae,ge,Me,j,te,ye,Ke,P,ee,ce,de,Ae;try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Tp}`);if(t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",We,!1),N===null){if(N=wn("webgl2",T),N===null)if(wn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(T){throw t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",We,!1),nt("WebGLRenderer: "+T.message),T}function Ie(){if(ht=new E3(N),ht.init(),ce=new lv(N,ht),bn=new m3(N,ht,e,ce),ve=new av(N,ht),bn.reversedDepthBuffer&&f)ve.buffers.depth.setReversed(!0);V=N.createFramebuffer(),z=N.createFramebuffer(),O=N.createFramebuffer(),Ht=new R3(N),tt=new Z_,at=new ov(N,ht,ve,tt,bn,ce,Ht),Tn=new T3(C),R=new Cx(N),de=new d3(N,R),w=new A3(N,R,Ht,de),X=new P3(N,w,R,de,Ht),Ke=new I3(N,bn,at),j=new g3(tt),ue=new X_(C,Tn,ht,bn,de,j),ae=new fv(C,tt),ge=new $_,Me=new ev(ht),ye=new f3(C,Tn,ve,X,d,o),te=new sv(C,X,bn),Ae=new dv(N,Ht,bn,ve),P=new p3(N,ht,Ht),ee=new C3(N,ht,Ht),Ht.programs=ue.programs,C.capabilities=bn,C.extensions=ht,C.properties=tt,C.renderLists=ge,C.shadowMap=te,C.state=ve,C.info=Ht}if(g!==Xi)S=new D3(g,t.width,t.height,a,i,r);let Oe=new bm(C,N);this.xr=Oe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=ht.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=ht.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return qe},this.setPixelRatio=function(T){if(T===void 0||T===qe)return;qe=T,this.setSize(ze,Ye,!1)},this.getSize=function(T){return T.set(ze,Ye)},this.setSize=function(T,D,Y=!0){if(Oe.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ze=T,Ye=D,t.width=Math.floor(T*qe),t.height=Math.floor(D*qe),Y===!0)t.style.width=T+"px",t.style.height=D+"px";if(S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(ze*qe,Ye*qe).floor()},this.setDrawingBufferSize=function(T,D,Y){if(ze=T,Ye=D,qe=Y,t.width=Math.floor(T*Y),t.height=Math.floor(D*Y),S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,T,D)},this.setEffects=function(T){if(g===Xi){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let D=0;D<T.length;D++)if(T[D].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ne)},this.getViewport=function(T){return T.copy(mt)},this.setViewport=function(T,D,Y,Z){if(T.isVector4)mt.set(T.x,T.y,T.z,T.w);else mt.set(T,D,Y,Z);ve.viewport(ne.copy(mt).multiplyScalar(Nt()).round())},this.getScissor=function(T){return T.copy(Qe)},this.setScissor=function(T,D,Y,Z){if(T.isVector4)Qe.set(T.x,T.y,T.z,T.w);else Qe.set(T,D,Y,Z);ve.scissor(Ue.copy(Qe).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(T){ve.setScissorTest(Ct=T)},this.setOpaqueSort=function(T){De=T},this.setTransparentSort=function(T){It=T},this.getClearColor=function(T){return T.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,Y=!0){let Z=0;if(T){let q=!1;if(W!==null){let Se=W.texture.format;q=y.has(Se)}if(q){let Se=W.texture.type,He=m.has(Se),we=ye.getClearColor(),Pe=ye.getClearAlpha(),{r:je,g:rt,b:wt}=we;if(He)p[0]=je,p[1]=rt,p[2]=wt,p[3]=Pe,N.clearBufferuiv(N.COLOR,0,p);else v[0]=je,v[1]=rt,v[2]=wt,v[3]=Pe,N.clearBufferiv(N.COLOR,0,v)}else Z|=N.COLOR_BUFFER_BIT}if(D)Z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Y)Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(Z!==0)N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){if(t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",We,!1),S!==null)S.dispose();ye.dispose(),ge.dispose(),Me.dispose(),at.dispose(),tt.dispose(),Tn.dispose(),X.dispose(),w.dispose(),de.dispose(),Ae.dispose(),ue.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Dd),Oe.removeEventListener("sessionend",Nd),bs.stop()};function be(T){T.preventDefault(),ch("WebGLRenderer: Context Lost."),L=!0}function pt(){ch("WebGLRenderer: Context Restored."),L=!1;let T=Ht.autoReset,D=te.enabled,Y=te.autoUpdate,Z=te.needsUpdate,q=te.type;Ie(),Ht.autoReset=T,te.enabled=D,te.autoUpdate=Y,te.needsUpdate=Z,te.type=q}function We(T){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ce(T){let D=T.target;D.removeEventListener("dispose",Ce),bt(D)}function bt(T){yn(T),tt.remove(T)}function yn(T){let D=tt.get(T).programs;if(D!==void 0){if(D.forEach(function(Y){ue.releaseProgram(Y)}),T.isShaderMaterial||T.isNodeMaterial)ue.releaseShaderCache(T)}}this.renderBufferDirect=function(T,D,Y,Z,q,Se){if(D===null)D=yt;let He=q.isMesh&&q.matrixWorld.determinantAffine()<0,we=h2(T,D,Y,Z,q);ve.setMaterial(Z,He);let Pe=Y.index,je=1;if(Z.wireframe===!0){if(Pe=w.getWireframeAttribute(Y),Pe===void 0)return;je=2}let rt=Y.drawRange,wt=Y.attributes.position,Ve=rt.start*je,_t=(rt.start+rt.count)*je;if(Se!==null)Ve=Math.max(Ve,Se.start*je),_t=Math.min(_t,(Se.start+Se.count)*je);if(Pe!==null)Ve=Math.max(Ve,0),_t=Math.min(_t,Pe.count);else if(wt!==void 0&&wt!==null)Ve=Math.max(Ve,0),_t=Math.min(_t,wt.count);let pn=_t-Ve;if(pn<0||pn===1/0)return;de.setup(q,Z,we,Y,Pe);let nn,Yt=P;if(Pe!==null)nn=R.get(Pe),Yt=ee,Yt.setIndex(nn);if(q.isMesh)if(Z.wireframe===!0)ve.setLineWidth(Z.wireframeLinewidth*Nt()),Yt.setMode(N.LINES);else Yt.setMode(N.TRIANGLES);else if(q.isLine){let Wn=Z.linewidth;if(Wn===void 0)Wn=1;if(ve.setLineWidth(Wn*Nt()),q.isLineSegments)Yt.setMode(N.LINES);else if(q.isLineLoop)Yt.setMode(N.LINE_LOOP);else Yt.setMode(N.LINE_STRIP)}else if(q.isPoints)Yt.setMode(N.POINTS);else if(q.isSprite)Yt.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(!ht.get("WEBGL_multi_draw")){let{_multiDrawStarts:Wn,_multiDrawCounts:Ge,_multiDrawCount:oi}=q,Ut=Pe?R.get(Pe).bytesPerElement:1,ys=tt.get(Z).currentProgram.getUniforms();for(let Xn=0;Xn<oi;Xn++)ys.setValue(N,"_gl_DrawID",Xn),Yt.render(Wn[Xn]/Ut,Ge[Xn])}else Yt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Yt.renderInstances(Ve,pn,q.count);else if(Y.isInstancedBufferGeometry){let Wn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ge=Math.min(Y.instanceCount,Wn);Yt.renderInstances(Ve,pn,Ge)}else Yt.render(Ve,pn)};function Ei(T,D,Y,Z){if(I!==null&&T.isNodeMaterial)I.setObject(Z,T);if(xe===!0)j.setState(T,Y,!1);if(T.transparent===!0&&T.side===An&&T.forceSinglePass===!1)T.side=pi,T.needsUpdate=!0,ro(T,D,Z),T.side=Ta,T.needsUpdate=!0,ro(T,D,Z),T.side=An;else ro(T,D,Z)}this.compile=function(T,D,Y=null){if(Y===null)Y=T;if(I!==null)I.renderStart(T,D,Y);if(E=Me.get(Y),E.init(D),b.push(E),Y.traverseVisible(function(q){if(q.isLight&&q.layers.test(D.layers)){if(E.pushLight(q),q.castShadow)E.pushShadow(q)}}),T!==Y)T.traverseVisible(function(q){if(q.isLight&&q.layers.test(D.layers)){if(E.pushLight(q),q.castShadow)E.pushShadow(q)}});if(E.setupLights(),I!==null)I.updateLights(E.state.lightsArray);if(Ne=this.localClippingEnabled,xe=j.init(this.clippingPlanes,Ne),xe===!0)j.setGlobalState(this.clippingPlanes,D);if(I!==null)te.render(E.state.shadowsArray,Y,D);let Z=new Set;if(T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Se=q.material;if(Se)if(Array.isArray(Se))for(let He=0;He<Se.length;He++){let we=Se[He];Ei(we,Y,D,q),Z.add(we)}else Ei(Se,Y,D,q),Z.add(Se)}),E=b.pop(),I!==null)I.renderEnd();return Z},this.compileAsync=function(T,D,Y=null){let Z=this.compile(T,D,Y);return new Promise((q)=>{function Se(){if(Z.forEach(function(He){let Pe=tt.get(He).currentProgram;if(Pe===void 0||Pe.isReady())Z.delete(He)}),Z.size===0){q(T);return}setTimeout(Se,10)}if(ht.get("KHR_parallel_shader_compile")!==null)Se();else setTimeout(Se,10)})};let Mc=null;function c2(T){if(Mc)Mc(T)}function Dd(){bs.stop()}function Nd(){bs.start()}let bs=new tm;if(bs.setAnimationLoop(c2),typeof self<"u")bs.setContext(self);this.setAnimationLoop=function(T){Mc=T,Oe.setAnimationLoop(T),T===null?bs.stop():bs.start()},Oe.addEventListener("sessionstart",Dd),Oe.addEventListener("sessionend",Nd),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(I!==null)I.renderStart(T,D);let Y=Oe.enabled===!0&&Oe.isPresenting===!0,Z=S!==null&&(W===null||Y)&&S.begin(C,W);if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(Oe.enabled===!0&&Oe.isPresenting===!0&&(S===null||S.isCompositing()===!1)){if(Oe.cameraAutoUpdate===!0)Oe.updateCamera(D);D=Oe.getCamera()}if(T.isScene===!0)T.onBeforeRender(C,T,D,W);if(E=Me.get(T,b.length),E.init(D),E.state.textureUnits=at.getTextureUnits(),b.push(E),Fe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)me.setFromArrayCamera(D);else le.setFromProjectionMatrix(Fe,lh,D.reversedDepth);if(Ne=this.localClippingEnabled,xe=j.init(this.clippingPlanes,Ne),M=ge.get(T,A.length),M.init(),A.push(M),this.info.render.frame++,Oe.enabled===!0&&Oe.isPresenting===!0){let He=C.xr.getDepthSensingMesh();if(He!==null)Sc(He,D,-1/0,C.sortObjects)}if(Sc(T,D,0,C.sortObjects),M.finish(),I!==null)I.updateLights(E.state.lightsArray);if(C.sortObjects===!0)M.sort(De,It);if(xt=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,xt)ye.addToRenderList(M,T);if(this.info.autoReset===!0)this.info.reset();if(xe===!0)j.beginShadows();let q=E.state.shadowsArray;if(te.render(q,T,D),xe===!0)j.endShadows();if((Z&&S.hasRenderPass())===!1){let He=M.opaque,we=M.transmissive;if(E.setupLights(),D.isArrayCamera){let Pe=D.cameras;if(we.length>0)for(let je=0,rt=Pe.length;je<rt;je++){let wt=Pe[je];Fd(He,we,T,wt)}if(xt)ye.render(T);for(let je=0,rt=Pe.length;je<rt;je++){let wt=Pe[je];Ud(M,T,wt,wt.viewport)}}else{if(we.length>0)Fd(He,we,T,D);if(xt)ye.render(T);Ud(M,T,D)}}if(W!==null&&ie===0)at.updateMultisampleRenderTarget(W),at.updateRenderTargetMipmap(W);if(Z)S.end(C);if(T.isScene===!0)T.onAfterRender(C,T,D);if(de.resetDefaultState(),se=-1,Q=null,b.pop(),b.length>0){if(E=b[b.length-1],at.setTextureUnits(E.state.textureUnits),xe===!0)j.setGlobalState(C.clippingPlanes,E.state.camera)}else E=null;if(A.pop(),A.length>0)M=A[A.length-1];else M=null;if(I!==null)I.renderEnd()};function Sc(T,D,Y,Z){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(D)}else if(T.isLight){if(E.pushLight(T),T.castShadow)E.pushShadow(T)}else if(T.isSprite){let He=D.isArrayCamera?me:le;if(!T.frustumCulled||T.intersectsFrustum(He)){if(Z)Ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Fe);let we=X.update(T),Pe=T.material;if(Pe.visible)M.push(T,we,Pe,Y,Ze.z,null,D)}}else if(T.isMesh||T.isLine||T.isPoints){let He=D.isArrayCamera?me:le;if(!T.frustumCulled||T.intersectsFrustum(He)){let we=X.update(T),Pe=T.material;if(Z){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();Ze.copy(T.boundingSphere.center)}else{if(we.boundingSphere===null)we.computeBoundingSphere();Ze.copy(we.boundingSphere.center)}Ze.applyMatrix4(T.matrixWorld).applyMatrix4(Fe)}if(Array.isArray(Pe)){let je=we.groups;for(let rt=0,wt=je.length;rt<wt;rt++){let Ve=je[rt],_t=Pe[Ve.materialIndex];if(_t&&_t.visible)M.push(T,we,_t,Y,Ze.z,Ve,D)}}else if(Pe.visible)M.push(T,we,Pe,Y,Ze.z,null,D)}}}let Se=T.children;for(let He=0,we=Se.length;He<we;He++)Sc(Se[He],D,Y,Z)}function Ud(T,D,Y,Z){let{opaque:q,transmissive:Se,transparent:He}=T;if(E.setupLightsView(Y),xe===!0)j.setGlobalState(C.clippingPlanes,Y);if(Z)ve.viewport(ne.copy(Z));if(q.length>0)o0(q,D,Y);if(Se.length>0)o0(Se,D,Y);if(He.length>0)o0(He,D,Y);ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Fd(T,D,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){let Ve=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new Ri(1,1,{generateMipmaps:!0,type:Ve?sr:Xi,minFilter:Aa,samples:Math.max(4,bn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let Se=E.state.transmissionRenderTarget[Z.id],He=Z.viewport||ne;Se.setSize(He.z*C.transmissionResolutionScale,He.w*C.transmissionResolutionScale);let we=C.getRenderTarget(),Pe=C.getActiveCubeFace(),je=C.getActiveMipmapLevel();if(C.setRenderTarget(Se),C.getClearColor(re),he=C.getClearAlpha(),he<1)C.setClearColor(16777215,.5);if(C.clear(),xt)ye.render(Y);let rt=C.toneMapping;C.toneMapping=ir;let wt=Z.viewport;if(Z.viewport!==void 0)Z.viewport=void 0;if(E.setupLightsView(Z),xe===!0)j.setGlobalState(C.clippingPlanes,Z);if(o0(T,Y,Z),at.updateMultisampleRenderTarget(Se),at.updateRenderTargetMipmap(Se),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let _t=0,pn=D.length;_t<pn;_t++){let nn=D[_t],{object:Yt,geometry:Wn,material:Ge,group:oi}=nn;if(Ge.side===An&&Yt.layers.test(Z.layers)){let Ut=Ge.side;Ge.side=pi,Ge.needsUpdate=!0,Od(Yt,Y,Z,Wn,Ge,oi),Ge.side=Ut,Ge.needsUpdate=!0,Ve=!0}}if(Ve===!0)at.updateMultisampleRenderTarget(Se),at.updateRenderTargetMipmap(Se)}if(C.setRenderTarget(we,Pe,je),C.setClearColor(re,he),wt!==void 0)Z.viewport=wt;C.toneMapping=rt}function o0(T,D,Y){let Z=D.isScene===!0?D.overrideMaterial:null;for(let q=0,Se=T.length;q<Se;q++){let He=T[q],{object:we,geometry:Pe,group:je}=He,rt=He.material;if(rt.allowOverride===!0&&Z!==null)rt=Z;if(we.layers.test(Y.layers))Od(we,D,Y,Pe,rt,je)}}function Od(T,D,Y,Z,q,Se){if(I!==null&&q.isNodeMaterial)I.setObject(T,q);if(T.onBeforeRender(C,D,Y,Z,q,Se),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(C,D,Y,Z,T,Se),q.transparent===!0&&q.side===An&&q.forceSinglePass===!1)q.side=pi,q.needsUpdate=!0,C.renderBufferDirect(Y,D,Z,q,T,Se),q.side=Ta,q.needsUpdate=!0,C.renderBufferDirect(Y,D,Z,q,T,Se),q.side=An;else C.renderBufferDirect(Y,D,Z,q,T,Se);T.onAfterRender(C,D,Y,Z,q,Se)}function Bd(T){let D=0;for(let Y of T)if(Y.texture!==null)D++;return D}function ro(T,D,Y){if(D.isScene!==!0)D=yt;let Z=tt.get(T),q=E.state.lights,Se=E.state.shadowsArray,He=q.state.version,we=ue.getParameters(T,q.state,Se,D,Y,E.state.lightProbeGridArray),Pe=ue.getProgramCacheKey(we),je=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?D.environment:null,Z.fog=D.fog;let rt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;if(Z.envMap=Tn.get(T.envMap||Z.environment,rt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,je===void 0)T.addEventListener("dispose",Ce),je=new Map,Z.programs=je,Z.programVariants=new Map;let wt=je.get(Pe);if(wt!==void 0){if(Z.currentProgram===wt&&Z.lightsStateVersion===He)return kd(T,we),wt}else{if(we.uniforms=ue.getUniforms(T),I!==null&&T.isNodeMaterial)I.build(T,Y,we);T.onBeforeCompile(we,C),wt=ue.acquireProgram(we,Pe),je.set(Pe,wt),Z.uniforms=we.uniforms}let Ve=Z.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)Ve.clippingPlanes=j.uniform;if(kd(T,we),Z.needsLights=d2(T),Z.lightsStateVersion=He,Z.needsLights)Ve.ambientLightColor.value=q.state.ambient,Ve.sunLights.value=q.state.sun,Ve.sunLightShadows.value=q.state.sunShadow,Ve.directionalLights.value=q.state.directional,Ve.directionalLightShadows.value=q.state.directionalShadow,Ve.spotLights.value=q.state.spot,Ve.spotLightShadows.value=q.state.spotShadow,Ve.rectAreaLights.value=q.state.rectArea,Ve.ltc_1.value=q.state.rectAreaLTC1,Ve.ltc_2.value=q.state.rectAreaLTC2,Ve.pointLights.value=q.state.point,Ve.pointLightShadows.value=q.state.pointShadow,Ve.hemisphereLights.value=q.state.hemi,Ve.sunShadowMatrix.value=q.state.sunShadowMatrix,Ve.sunShadowCascade.value=q.state.sunShadowCascade,Ve.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ve.spotLightMatrix.value=q.state.spotLightMatrix,Ve.spotLightMap.value=q.state.spotLightMap,Ve.pointShadowMatrix.value=q.state.pointShadowMatrix;return Z.numLightProbeGrids=Bd(E.state.lightProbeGridArray),Z.currentProgram=wt,Z.uniformsList=null,wt}function u2(T,D,Y,Z,q){let Se=tt.get(T),He=Se.currentProgram.id+","+Z+","+q,we=Se.programVariants.get(He);if(we===void 0)we=ro(T,D,Y),Se.programVariants.set(He,we);else Se.currentProgram=we,Se.uniformsList=null,Se.outputColorSpace=Z,Se.toneMapping=q;return we}function zd(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=Fo.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function kd(T,D){let Y=tt.get(T);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function h2(T,D,Y,Z,q){if(D.isScene!==!0)D=yt;at.resetTextureUnits();let Se=D.fog,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?D.environment:null,we=W===null?C.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Tt.workingColorSpace,Pe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,je=Tn.get(Z.envMap||He,Pe),rt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,wt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ve=!!Y.morphAttributes.position,_t=!!Y.morphAttributes.normal,pn=!!Y.morphAttributes.color,nn=ir;if(Z.toneMapped){if(W===null||W.isXRRenderTarget===!0)nn=C.toneMapping}let Yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Wn=Yt!==void 0?Yt.length:0,Ge=tt.get(Z),oi=E.state.lights;if(xe===!0){if(Ne===!0||T!==Q){let sn=T===Q&&Z.id===se;j.setState(Z,T,sn)}}let Ut=!1,ys=!1;if(Z.version===Ge.__version){if(Ge.needsLights&&Ge.lightsStateVersion!==oi.state.version)Ut=!0;else if(q.isBatchedMesh&&Ge.batching===!1)Ut=!0;else if(!q.isBatchedMesh&&Ge.batching===!0)Ut=!0;else if(q.isBatchedMesh&&Ge.batchingColor===!0&&q._colorsTexture===null)Ut=!0;else if(q.isBatchedMesh&&Ge.batchingColor===!1&&q._colorsTexture!==null)Ut=!0;else if(q.isInstancedMesh&&Ge.instancing===!1)Ut=!0;else if(!q.isInstancedMesh&&Ge.instancing===!0)Ut=!0;else if(q.isSkinnedMesh&&Ge.skinning===!1)Ut=!0;else if(!q.isSkinnedMesh&&Ge.skinning===!0)Ut=!0;else if(q.isInstancedMesh&&Ge.instancingColor===!0&&q.instanceColor===null)Ut=!0;else if(q.isInstancedMesh&&Ge.instancingColor===!1&&q.instanceColor!==null)Ut=!0;else if(q.isInstancedMesh&&Ge.instancingMorph===!0&&q.morphTexture===null)Ut=!0;else if(q.isInstancedMesh&&Ge.instancingMorph===!1&&q.morphTexture!==null)Ut=!0;else if(Ge.envMap!==je)Ut=!0;else if(Z.fog===!0&&Ge.fog!==Se)Ut=!0;else if(Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==j.numPlanes||Ge.numIntersection!==j.numIntersection))Ut=!0;else if(Ge.vertexAlphas!==rt)Ut=!0;else if(Ge.vertexTangents!==wt)Ut=!0;else if(Ge.morphTargets!==Ve)Ut=!0;else if(Ge.morphNormals!==_t)Ut=!0;else if(Ge.morphColors!==pn)Ut=!0;else if(Ge.morphTargetsCount!==Wn)Ut=!0;else if(Ge.numLightProbeGrids!==Bd(E.state.lightProbeGridArray))Ut=!0;else if(Ge.outputColorSpace!==we||Ge.toneMapping!==nn)ys=!0}else Ut=!0,Ge.__version=Z.version;let Xn=Ge.currentProgram;if(Ut===!0||ys===!0){if(Xn=ys===!0?u2(Z,D,q,we,nn):ro(Z,D,q),I&&Z.isNodeMaterial)I.onUpdateProgram(Z,Xn,Ge)}let l0=!1,Br=!1,_s=!1,Pt=Xn.getUniforms(),Ln=Ge.uniforms;if(ve.useProgram(Xn.program))l0=!0,Br=!0,_s=!0;if(Z.id!==se)se=Z.id,Br=!0;if(l0||Q!==T){if(ve.buffers.depth.getReversed()&&T.reversedDepth!==!0)T._reversedDepth=!0,T.updateProjectionMatrix();Pt.setValue(N,"projectionMatrix",T.projectionMatrix),Pt.setValue(N,"viewMatrix",T.matrixWorldInverse);let En=Pt.map.cameraPosition;if(En!==void 0)En.setValue(N,Je.setFromMatrixPosition(T.matrixWorld));if(bn.logarithmicDepthBuffer)Pt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)Pt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0);if(Q!==T)Q=T,Br=!0,_s=!0}if(Ge.needsLights){if(oi.state.sunShadowMap.length>0)Pt.setValue(N,"sunShadowMap",oi.state.sunShadowMap,at);if(oi.state.directionalShadowMap.length>0)Pt.setValue(N,"directionalShadowMap",oi.state.directionalShadowMap,at);if(oi.state.spotShadowMap.length>0)Pt.setValue(N,"spotShadowMap",oi.state.spotShadowMap,at);if(oi.state.pointShadowMap.length>0)Pt.setValue(N,"pointShadowMap",oi.state.pointShadowMap,at)}if(q.isSkinnedMesh){Pt.setOptional(N,q,"bindMatrix"),Pt.setOptional(N,q,"bindMatrixInverse");let sn=q.skeleton;if(sn){if(sn.boneTexture===null)sn.computeBoneTexture();Pt.setValue(N,"boneTexture",sn.boneTexture,at)}}if(q.isBatchedMesh){if(Pt.setOptional(N,q,"batchingTexture"),Pt.setValue(N,"batchingTexture",q._matricesTexture,at),Pt.setOptional(N,q,"batchingIdTexture"),Pt.setValue(N,"batchingIdTexture",q._indirectTexture,at),Pt.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null)Pt.setValue(N,"batchingColorTexture",q._colorsTexture,at)}let Oi=Y.morphAttributes;if(Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)Ke.update(q,Y,Xn);if(Br||Ge.receiveShadow!==q.receiveShadow)Ge.receiveShadow=q.receiveShadow,Pt.setValue(N,"receiveShadow",q.receiveShadow);if((Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&D.environment!==null)Ln.envMapIntensity.value=D.environmentIntensity;if(Ln.dfgLUT!==void 0)Ln.dfgLUT.value=mv();if(Br){if(Pt.setValue(N,"toneMappingExposure",C.toneMappingExposure),Ge.needsLights)f2(Ln,_s);if(Se&&Z.fog===!0)ae.refreshFogUniforms(Ln,Se);if(ae.refreshMaterialUniforms(Ln,Z,qe,Ye,E.state.transmissionRenderTarget[T.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let sn=_,En=0;for(let ji of E.state.lightProbeGridArray){if(ji.texture===null)continue;sn.textures[En]=ji.texture,sn.min[En]=ji.boundingBox.min,sn.max[En]=ji.boundingBox.max,sn.resolution[En]=ji.resolution,sn.intensity[En]=ji.intensity,En++}for(let ji in sn)sn[ji].length=En;Ln.probesSH.value=sn.textures,Ln.probesMin.value=sn.min,Ln.probesMax.value=sn.max,Ln.probesResolution.value=sn.resolution,Ln.probesIntensity.value=sn.intensity}Fo.upload(N,zd(Ge),Ln,at)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0)Fo.upload(N,zd(Ge),Ln,at),Z.uniformsNeedUpdate=!1;if(Z.isSpriteMaterial)Pt.setValue(N,"center",q.center);if(Pt.setValue(N,"modelViewMatrix",q.modelViewMatrix),Pt.setValue(N,"normalMatrix",q.normalMatrix),Pt.setValue(N,"modelMatrix",q.matrixWorld),Z.uniformsGroups!==void 0){let sn=Z.uniformsGroups;for(let En=0,ji=sn.length;En<ji;En++){let Gd=sn[En];Ae.update(Gd,Xn),Ae.bind(Gd,Xn)}}return Xn}function f2(T,D){T.ambientLightColor.needsUpdate=D,T.sunLights.needsUpdate=D,T.sunLightShadows.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function d2(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,D,Y){let Z=tt.get(T);if(Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1)Z.__useRenderToTexture=!1;tt.get(T.texture).__webglTexture=D,tt.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let Y=tt.get(T);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,Y=0){W=T,K=D,ie=Y;let Z=null,q=!1,Se=!1;if(T){let we=tt.get(T);if(we.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(N.FRAMEBUFFER,we.__webglFramebuffer),ne.copy(T.viewport),Ue.copy(T.scissor),Le=T.scissorTest,ve.viewport(ne),ve.scissor(Ue),ve.setScissorTest(Le),se=-1;return}else if(we.__webglFramebuffer===void 0)at.setupRenderTarget(T);else if(we.__hasExternalTextures)at.rebindTextures(T,tt.get(T.texture).__webglTexture,tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let rt=T.depthTexture;if(we.__boundDepthTexture!==rt){if(rt!==null&&tt.has(rt)&&(T.width!==rt.image.width||T.height!==rt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(T)}}let Pe=T.texture;if(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)Se=!0;let je=tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(je[D]))Z=je[D][Y];else Z=je[D];q=!0}else if(T.samples>0&&at.useMultisampledRTT(T)===!1)Z=tt.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(je))Z=je[Y];else Z=je;ne.copy(T.viewport),Ue.copy(T.scissor),Le=T.scissorTest}else ne.copy(mt).multiplyScalar(qe).round(),Ue.copy(Qe).multiplyScalar(qe).round(),Le=Ct;if(Y!==0)Z=V;if(ve.bindFramebuffer(N.FRAMEBUFFER,Z))ve.drawBuffers(T,Z);if(ve.viewport(ne),ve.scissor(Ue),ve.setScissorTest(Le),q){let we=tt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,we.__webglTexture,Y)}else if(Se){let we=D;for(let Pe=0;Pe<T.textures.length;Pe++){let je=tt.get(T.textures[Pe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Pe,je.__webglTexture,Y,we)}}else if(T!==null&&Y!==0){let we=tt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,we.__webglTexture,Y)}se=-1};function Hd(T){let D=tt.get(T);if(D.__readFormat!==T.format||D.__readType!==T.type)D.__readFormat=T.format,D.__readType=T.type,D.__formatReadable=bn.textureFormatReadable(T.format),D.__typeReadable=bn.textureTypeReadable(T.type);return D}if(this.readRenderTargetPixels=function(T,D,Y,Z,q,Se,He,we=0){if(!(T&&T.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0)Pe=Pe[He];if(Array.isArray(Pe))Pe=Pe[0];if(Pe){let je=ve.getBoundFramebuffer(N.READ_FRAMEBUFFER);ve.bindFramebuffer(N.READ_FRAMEBUFFER,Pe);try{let rt=T.textures[we],{format:wt,type:Ve}=rt;if(T.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+we);let _t=Hd(rt);if(_t.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=T.width-Z&&(Y>=0&&Y<=T.height-q))N.readPixels(D,Y,Z,q,ce.convert(wt),ce.convert(Ve),Se)}finally{ve.bindFramebuffer(N.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(T,D,Y,Z,q,Se,He,we=0){if(!(T&&T.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0)Pe=Pe[He];if(Array.isArray(Pe))Pe=Pe[0];if(Pe)if(D>=0&&D<=T.width-Z&&(Y>=0&&Y<=T.height-q)){let je=ve.getBoundFramebuffer(N.READ_FRAMEBUFFER);ve.bindFramebuffer(N.READ_FRAMEBUFFER,Pe);let rt=T.textures[we],{format:wt,type:Ve}=rt;if(T.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+we);let _t=Hd(rt);if(_t.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pn),N.bufferData(N.PIXEL_PACK_BUFFER,Se.byteLength,N.STREAM_READ),N.readPixels(D,Y,Z,q,ce.convert(wt),ce.convert(Ve),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(N.READ_FRAMEBUFFER,je);let nn=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _1(N,nn,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pn),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Se),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(pn),N.deleteSync(nn),Se}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,Y=0){let Z=Math.pow(2,-Y),q=Math.floor(T.image.width*Z),Se=Math.floor(T.image.height*Z),He=D!==null?D.x:0,we=D!==null?D.y:0;at.setTexture2D(T,0),ve.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,He,we,q,Se),ve.unbindTexture()},this.copyTextureToTexture=function(T,D,Y=null,Z=null,q=0,Se=0){let He,we,Pe,je,rt,wt,Ve,_t,pn,nn=T.isCompressedTexture?T.mipmaps[Se]:T.image;if(Y!==null)He=Y.max.x-Y.min.x,we=Y.max.y-Y.min.y,Pe=Y.isBox3?Y.max.z-Y.min.z:1,je=Y.min.x,rt=Y.min.y,wt=Y.isBox3?Y.min.z:0;else{let Pt=Math.pow(2,-q);if(He=Math.floor(T.width*Pt),we=Math.floor(T.height*Pt),T.isDataArrayTexture)Pe=nn.depth;else if(T.isData3DTexture)Pe=Math.floor(nn.depth*Pt);else Pe=1;je=0,rt=0,wt=0}if(Z!==null)Ve=Z.x,_t=Z.y,pn=Z.z;else Ve=0,_t=0,pn=0;let Yt=ce.convert(D.format),Wn=ce.convert(D.type),Ge;if(D.isData3DTexture)at.setTexture3D(D,0),Ge=N.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)at.setTexture2DArray(D,0),Ge=N.TEXTURE_2D_ARRAY;else at.setTexture2D(D,0),Ge=N.TEXTURE_2D;ve.activeTexture(N.TEXTURE0),ve.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),ve.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ve.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let oi=ve.getParameter(N.UNPACK_ROW_LENGTH),Ut=ve.getParameter(N.UNPACK_IMAGE_HEIGHT),ys=ve.getParameter(N.UNPACK_SKIP_PIXELS),Xn=ve.getParameter(N.UNPACK_SKIP_ROWS),l0=ve.getParameter(N.UNPACK_SKIP_IMAGES);ve.pixelStorei(N.UNPACK_ROW_LENGTH,nn.width),ve.pixelStorei(N.UNPACK_IMAGE_HEIGHT,nn.height),ve.pixelStorei(N.UNPACK_SKIP_PIXELS,je),ve.pixelStorei(N.UNPACK_SKIP_ROWS,rt),ve.pixelStorei(N.UNPACK_SKIP_IMAGES,wt);let Br=T.isDataArrayTexture||T.isData3DTexture,_s=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let Pt=tt.get(T),Ln=tt.get(D),Oi=tt.get(Pt.__renderTarget),sn=tt.get(Ln.__renderTarget);ve.bindFramebuffer(N.READ_FRAMEBUFFER,Oi.__webglFramebuffer),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let En=0;En<Pe;En++){if(Br)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tt.get(T).__webglTexture,q,wt+En),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tt.get(D).__webglTexture,Se,pn+En);N.blitFramebuffer(je,rt,je+He,rt+we,Ve,_t,Ve+He,_t+we,N.DEPTH_BUFFER_BIT,N.NEAREST)}ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||tt.has(T)){let Pt=tt.get(T),Ln=tt.get(D);ve.bindFramebuffer(N.READ_FRAMEBUFFER,z),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let Oi=0;Oi<Pe;Oi++){if(Br)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.__webglTexture,q,wt+Oi);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pt.__webglTexture,q);if(_s)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ln.__webglTexture,Se,pn+Oi);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ln.__webglTexture,Se);if(q!==0)N.blitFramebuffer(je,rt,je+He,rt+we,Ve,_t,Ve+He,_t+we,N.COLOR_BUFFER_BIT,N.NEAREST);else if(_s)N.copyTexSubImage3D(Ge,Se,Ve,_t,pn+Oi,je,rt,He,we);else N.copyTexSubImage2D(Ge,Se,Ve,_t,je,rt,He,we)}ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(_s)if(T.isDataTexture||T.isData3DTexture)N.texSubImage3D(Ge,Se,Ve,_t,pn,He,we,Pe,Yt,Wn,nn.data);else if(D.isCompressedArrayTexture)N.compressedTexSubImage3D(Ge,Se,Ve,_t,pn,nn.width,nn.height,Pe,Yt,nn.data);else N.texSubImage3D(Ge,Se,Ve,_t,pn,He,we,Pe,Yt,Wn,nn);else if(T.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,Se,Ve,_t,He,we,Yt,Wn,nn.data);else if(T.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,Se,Ve,_t,nn.width,nn.height,Yt,nn.data);else N.texSubImage2D(N.TEXTURE_2D,Se,Ve,_t,He,we,Yt,Wn,nn);if(ve.pixelStorei(N.UNPACK_ROW_LENGTH,oi),ve.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ut),ve.pixelStorei(N.UNPACK_SKIP_PIXELS,ys),ve.pixelStorei(N.UNPACK_SKIP_ROWS,Xn),ve.pixelStorei(N.UNPACK_SKIP_IMAGES,l0),Se===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)N.generateMipmap(Ge);ve.unbindTexture()},this.initRenderTarget=function(T){if(tt.get(T).__webglFramebuffer===void 0)at.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)at.setTextureCube(T,0);else if(T.isData3DTexture)at.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)at.setTexture2DArray(T,0);else at.setTexture2D(T,0);ve.unbindTexture()},this.resetState=function(){K=0,ie=0,W=null,ve.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return lh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}var ft={},_m=()=>{for(let e of Object.keys(ft))delete ft[e]};var{sin:J,cos:Ot,abs:Si,min:jt,max:Et,floor:Kr,atan2:Qr,PI:Di}=Math,Dn=2*Di,La=(e)=>Et(0,jt(1,e)),gi=(e)=>{let t=La(e);return t*t*(3-2*t)},st=(e,t,n)=>e+(t-e)*n,Jn=(e)=>Qr(J(e),Ot(e)),Be=(e,t,n)=>gi((e-t)/(n-t)),ui=(e)=>{let t=La(e);return 4*t*(1-t)},ct=(e,t=0)=>{let n=J(e*127.1+t*311.7+1.7)*43758.5453;return n-Kr(n)},Kt=(e,t,n,i,r,s=0)=>e.position.set(st(t.x,i,n),st(t.y,r,n),s*n),Mn=(e,t,n)=>e.scale.setScalar(st(1,n,t)),on=(e,t={})=>new Bt({color:e,specular:4473924,shininess:60,side:An,transparent:t.opacity!==void 0,opacity:t.opacity??1,depthWrite:t.opacity===void 0,emissive:t.glow??0}),mn=(e,t,n,i=0,r=0,s=0)=>{let a=new St(t,n);return a.position.set(i,r,s),a.frustumCulled=!1,e.add(a),a},gv=(e,t)=>{let n=new qr;for(let i=0;i<t;i++){let r=Di/2+i*Dn/t;n[i?"lineTo":"moveTo"](Ot(r)*e(i),J(r)*e(i))}return n},Tm={depth:.35,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:2,curveSegments:10},Na=()=>new $r(gv((e)=>e%2?.5:1,10),Tm).translate(0,0,-.17);function Rl(){let e=new qr;return e.moveTo(0,-1),e.bezierCurveTo(-1.7,.1,-1,1.2,0,.4),e.bezierCurveTo(1,1.2,1.7,.1,0,-1),new $r(e,Tm).translate(0,0,-.17)}var es=[15020589,16747039,16765471,2332234,3112416,5980100,16083888];class qt{n;mesh;at=new vn;constructor(e,t,n,i,r){this.n=i;this.mesh=new ol(t,n,i),this.mesh.frustumCulled=!1;for(let s=0;s<i;s++)if(this.set(s,0,0,0,0),r)this.mesh.setColorAt(s,new ot(r[s%r.length]));e.add(this.mesh)}set(e,t,n,i,r,s=0,a=0,o=0,l=r){this.at.position.set(t,n,i),this.at.rotation.set(s,a,o),this.at.scale.set(Et(r,1e-4),Et(l,1e-4),Et(r,1e-4)),this.at.updateMatrix(),this.mesh.setMatrixAt(e,this.at.matrix),this.mesh.instanceMatrix.needsUpdate=!0}}var wi=(e=14)=>new ci(1,e,Et(8,e-4)),xv=(e,t)=>new qt(e,wi(18),new Bt({color:12577023,specular:16777215,shininess:120,transparent:!0,opacity:.45,depthWrite:!1}),t),Vs=(e,t,n=15659508)=>new qt(e,wi(10),new Bt({color:n,specular:0,transparent:!0,opacity:.85}),t),Xh=(e,t)=>new qt(e,new $n(1,.55,.08),new Bt({specular:2236962}),t,es),Pa=(e,t,n=[16765471,16773536,16757504])=>new qt(e,Na(),new Bt({emissive:5587985,shininess:80}),t,n),Zh=(e,t,n,i,r,s,a=1)=>{for(let o=0;o<e.n;o++){let l=ct(o,4)*3,c=t-l,u=260+160*ct(o),f=r-s,h=r-Et(0,c)*u%f;e.set(o,(ct(o,1)-.5)*i*2+40*J(c*2+o),h,(ct(o,2)-.4)*500,c>0?n*20*a:0,c*3+o,c*2,o)}},Ws=(e,t,n,i,r,s,a,o,l=0,c=e.n)=>{for(let u=l;u<l+c;u++){let f=ct(u)*Dn,h=ct(u,1),d=a*(.45+.55*ct(u,2)),g=t>0&&t<1.5?1-t/1.5:0;e.set(u,i+Ot(f)*d*t,r+(.3+h)*d*t-420*t*t,s+J(f)*d*t*.7,n*o*g,t*4+u,t*5,u)}};function Da(e,t,n){let i=e.figures[t],r=new Map,s=(a)=>{let o=a.userData.rough;if(!o)return a;let l=r.get(a);if(!l){l=new hn;for(let[c,u]of Object.entries(a.attributes))l.setAttribute(c,u);l.setIndex(o),r.set(a,l)}return l};return Array.from({length:n},()=>{let a=i.clone(!0),o=[],l=new Wt,c=(u,f)=>u.children.forEach((h,d)=>{o.push([h,f.children[d]]),c(h,f.children[d])});return c(i,a),a.traverse((u)=>{if(u.frustumCulled=!1,u instanceof St)u.geometry=s(u.geometry)}),a.position.set(0,0,0),a.rotation.set(0,0,0),a.scale.setScalar(1),l.add(a),e.place.add(l),{group:l,pose(){for(let[u,f]of o)f.position.copy(u.position),f.quaternion.copy(u.quaternion),f.scale.copy(u.scale)}}})}var Jr=.5,ur=(e,t,n,i,r,s,a=0,o=0,l=0,c=Jr)=>{e.rotation.order="YZX",e.position.set(st(t.x,i,n),st(t.y,r+4,n),s*n),e.rotation.set(l*n,Jn(a)*n,Jn(o)*n),Mn(e,n,c)},mi={from:-520,to:-160,h:200},jr=640,bv=(e)=>(t,n)=>{let r=e*(t<1.2?t*t/2.4:t-.6),s=Kr((n+1250+r)/2500),a=(n+1250+r)%2500-1250,{from:o,to:l,h:c}=mi;if(!s)return{x:a,way:r,height:0,pitch:0,air:0,down:-1,turns:s};let u=(a-l)/(jr-l),f=u>0&&u<1,h=a<o||a>jr?0:a<l?c*(a-o)/(l-o):c*(1-u)+330*ui(u),d=a<o||a>jr?0:a<l?Qr(c,l-o):st(.5,-.3,gi(u));return{x:a,way:r,height:h,pitch:d,air:f?u:0,down:a>jr&&a<jr+500?(a-jr)/e:-1,turns:s}},vm=(e)=>{let t=new Wt,n=new qr;n.moveTo(mi.from,0),n.lineTo(mi.to,mi.h),n.lineTo(mi.to,0),mn(t,new $r(n,{depth:330,bevelEnabled:!1}),on(16747039),0,0,-165);let r=Qr(mi.h,mi.to-mi.from),s=Math.hypot(mi.h,mi.to-mi.from);for(let a=0;a<4;a++){let o=(a+.5)/4,l=mn(t,new $n(s/9,4,323.4),on(16777215),st(mi.from,mi.to,o),mi.h*o+3,0);l.rotation.z=r}return e.add(t),t},yv=(e,t,n,i,r)=>{let s=mn(e,wi(24),on(t,{glow:new ot(t).multiplyScalar(.12).getHex()}),n,i);return s.scale.set(r,r*1.18,r),s},Em={fisch:[{name:"Runde"},{name:"Kuss mit Blasen",moves:{0:(e,t,n,i)=>{let r=t%5.2,s=Be(r,.2,1.7)*(1-Be(r,4,5.2)),a=Be(r,1.9,2.3)*(1-Be(r,3,3.5));Kt(e,i,n,i.x*(1-s),i.y+25*J(t*2),380*s),e.rotation.set(0,n*(1.12*s+.12*J(t*3)),n*.06*J(t*2.4));let o=st(.8,.72,s);e.scale.set(st(1,o,n),st(1,o*(1+.12*a),n),st(1,o*(1+.2*a),n))}},props:(e)=>{let t=xv(e.place,46);return(n,i)=>{for(let r=0;r<t.n;r++){let s=n%5.2-1.9-ct(r,3)*1.1,a=ct(r)*Dn,o=(30+210*ct(r,1))*s,l=s>0?jt(1,s*5)*(1-Be(s,1.7,2.1)):0;t.set(r,Ot(a)*o+20*J(n*4+r),-20+J(a)*o*.7+110*s*s,620+260*s,i*l*(12+42*ct(r,2)))}}}},{name:"Delfinsprung",moves:{0:(e,t,n,i)=>{let s=Kr(t/2.7),a=s%2?1:-1,o=t%2.7/2.7,l=jt(1,t/.6),c=a*st(-620,620,o),u=-760+1150*ui(o),f=Qr(4600*(1-2*o),1240);if(Kt(e,i,n*l,c,u,0),e.rotation.set(0,n*l*(a<0?0:Di),n*l*Jn((a<0?-f:f)+(s%3===2?Dn*gi((o-.25)/.5):0))),a>0)e.rotation.z=n*l*Jn(f);Mn(e,n,.62)}},props:(e)=>{let t=[0,1].map((i)=>{let r=new qr;r.moveTo(-1100,-500);for(let s=-1100;s<=1100;s+=25)r.lineTo(s,26*J(s/70+i*1.6));return r.lineTo(1100,-500),mn(e.place,new $r(r,{depth:20,bevelEnabled:!1}),on([3121120,5882866][i],{opacity:.72}),0,-400,i?160:-160)}),n=new qt(e.place,wi(8),on(10477823),60);return(i,r)=>{t.forEach((c,u)=>{c.position.x=(u?1:-1)*220*J(i*.7)*r,c.position.y=-900+500*r+10*J(i*2+u)});let s=2.7,a=Kr(i/s),o=a%2?1:-1,l=i%s;Ws(n,l-.28,r,o*-480,-400,60,620,20,0,30),Ws(n,l-2.35,r,o*480,-400,60,620,20,30,30)}}},{name:"Schwarm",moves:{0:(e,t,n,i)=>{let r=t*.85,s=jt(1,t);Kt(e,i,n*s,-430*J(r),40+120*J(r*2),-330*(1-Ot(r))),e.rotation.y=n*s*-Qr(330*J(r),430*Ot(r)),Mn(e,n,.68)}},props:(e)=>{let t=Da(e,0,7);return(n,i)=>t.forEach((r,s)=>{let a=(n-.95-s*.22)*.85,o=Be(n,.6+s*.15,1.6+s*.15),l=(s%3-1)*170;r.pose(),r.group.position.set(-430*J(a)+40*J(s*2.1),40+120*J(a*2)+l+20*J(n*3+s),-330*(1-Ot(a))-60+60*(s%2)),r.group.rotation.y=-Qr(330*J(a),430*Ot(a)),r.group.scale.setScalar(Et(1e-4,i*o*(.2+.05*(s%3))))})}}],schmetterling:[{name:"Rundflug"},{name:"Blumenwiese",moves:{0:(e,t,n,i)=>{let s=Kr(t/2.6),a=t%2.6/2.6,o=gi(a/.55),l=(h)=>[-480,40,520,-200][(h+4)%4],c=(h)=>[20,120,-10,60][(h+4)%4],u=Be(a,.55,.65)*(1-Be(a,.9,1)),f=st(s?l(s-1):i.x,l(s),o);Kt(e,i,n*jt(1,t),f,st(s?c(s-1):i.y,c(s),o)+180*ui(a/.55)+14*J(t*7)*(1-u),120),e.rotation.set(-n*.35,n*.5*J(t*1.3),-n*.35*ui(a/.55)*Math.sign(l(s)-l(s-1))),Mn(e,n,.42),ft.wings=st(.5+.75*J(t*13),1.15+.12*J(t*3),u)}},props:(e)=>{let t=[-480,40,520,-200].map((n,i)=>{let r=new Wt,s=[430,530,400,470][i],a=new Wt;mn(r,new Bn(11,15,s,8),on(3843669),0,s/2);for(let o of[-1,1]){let l=mn(r,wi(12),on(5747007),o*52,s*.35);l.scale.set(58,20,14),l.rotation.z=o*.5}for(let o=0;o<8;o++){let l=o*Dn/8,c=mn(a,wi(14),on([16083888,16765471,15020589,5980100][i]),Ot(l)*66,J(l)*66);c.scale.set(46,28,16),c.rotation.z=l}return mn(a,wi(16),on([16765471,16747039,16765471,16765471][i]),0,0,14).scale.setScalar(38),a.position.y=s,r.add(a),r.position.set(n,-600,0),e.place.add(r),{g:r,head:a}});return(n,i)=>t.forEach(({g:r,head:s},a)=>{let o=Be(n,a*.15,.9+a*.15);r.scale.setScalar(Et(1e-4,i*o)),r.rotation.z=.05*J(n*1.7+a*2),s.rotation.z=.15*J(n*1.2+a)})}},{name:"Glitzerspirale",moves:{0:(e,t,n,i)=>{let[r,s]=Mm(t);Kt(e,i,n*jt(1,t),r,s,60),e.rotation.set(-n*.3,n*.6*J(t*2.1),n*Jn(-.5*J(t*2.1+.7))),Mn(e,n,.5),ft.wings=.45+.7*J(t*12)}},props:(e)=>{let t=Pa(e.place,90,[16765471,16083888,5882866,16777215,10212140]);return(n,i)=>{for(let r=0;r<t.n;r++){let a=(n*1+r/t.n*2.6)%2.6,o=n-a,[l,c]=Mm(o);t.set(r,l+(ct(r)-.5)*90,c+(ct(r,1)-.5)*90-60*a*a,0,o>.9?i*44*(1-a/2.6)*(.6+.4*J(n*12+r)):0,0,n*3+r,n+r)}}}},{name:"Viele Schmetterlinge",moves:{0:(e,t,n,i)=>{Kt(e,i,n,40*J(t),30*J(t*1.7)+15*J(t*8),-120),e.rotation.set(-n*.35,n*.4*J(t*.9),0),Mn(e,n,.62),ft.wings=.5+.7*J(t*9)}},props:(e)=>{let t=Da(e,0,9);return(n,i)=>t.forEach((r,s)=>{let a=n*(.7+.05*s)*(s%2?1:-1)+s*Dn/9,o=Be(n,.5+s*.12,1.8+s*.12);r.pose(),r.group.position.set(Ot(a)*590*o,J(a)*390*o+24*J(n*6+s),60+130*J(a+s)),r.group.rotation.set(-.3,.5*J(n+s),.5*Ot(a)),r.group.scale.setScalar(Et(1e-4,i*o*(.15+.05*(s%3))))})}}],katze:[{name:"Hüpfen"},{name:"Kopfball",moves:{0:(e,t,n,i)=>{let s=t%1.15/1.15,a=Et(0,1-Si(s<.5?s:s-1)*9),o=jt(1,t);Kt(e,i,n,0,i.y-60,-60),e.rotation.y=n*.18*J(t*1.4),e.scale.set(st(1,.72*(1+.05*a),n),st(1,.72*(1-.08*a*o),n),st(1,.72,n)),ft.nod=.09*J(t*Di/1.15),ft.look=.22*J(t*1.4)},1:(e,t,n,i)=>{let s=t%1.15/1.15,a=gi(t/1.1),o=70*J(t*Di/1.15);Kt(e,i,n*a,o,215+330*ui(s),40),e.rotation.z=n*Jn(-t*3),Mn(e,n,.8)}},props:(e)=>{let t=Pa(e.place,24);return(n,i)=>Ws(t,n<1.15?-1:n%1.15,i,0,190,80,420,20)}},{name:"Ballfangen",moves:{0:(e,t,n,i)=>{let s=Kr(t/2.8),a=t%2.8,o=s%2?1:-1,l=La((a-1.2)/.8),c=st(s?-o*430:0,o*430,gi(l)),u=Be(a,.6,1.1)*(1-Be(a,1.15,1.3)),f=u*.07*J(a*26),h=Et(0,1-Si(a-2.05)*6);Kt(e,i,n,c,i.y-40+330*ui(l),-60),e.rotation.set(0,n*o*(.75+.1*J(t*2)),n*(f-o*.3*(l-.5)*ui(l)*2)),e.scale.set(st(1,.62*(1+.08*(u+h)),n),st(1,.62*(1-.16*u-.12*h+.08*ui(l)),n),st(1,.62,n)),ft.nod=.05*J(t*5),ft.look=o*.15},1:(e,t,n,i)=>{let s=Kr(t/2.8),a=t%2.8,o=s%2?1:-1,l=gi(a/1.6),c=s?-o*640:i.x,u=st(c,o*640,l);Kt(e,i,n,u,-330+60*Si(J(a*5))*(1-l),190),e.rotation.z=n*Jn(-(u-i.x)/100),Mn(e,n,.8)}}},{name:"Schnurren",moves:{0:(e,t,n,i)=>{let r=Be(t,0,1.6);Kt(e,i,n,0,i.y-180*r+6*J(t*30)*r,330*r),e.rotation.set(0,n*.25*J(t*.9),n*.07*J(t*1.3)),e.scale.set(st(1,.8+.012*J(t*6),n),st(1,.8-.012*J(t*6),n),st(1,.8,n)),ft.nod=.22*J(t*1.3),ft.look=.3*J(t*.65)},1:(e,t,n,i)=>{Kt(e,i,n,-640+40*J(t),i.y-30,0),e.rotation.z=-n*.4*J(t)}},props:(e)=>{let t=new qt(e.place,Rl(),on(16777215,{glow:2228232}),22,[15020589,16083888,16740241]);return(n,i)=>{for(let r=0;r<t.n;r++){let a=n-1-r/t.n*3.4,o=a>0?a%3.4/3.4:0;t.set(r,(ct(r)-.5)*1250+40*J(a*2+r),-420+1050*o,120*ct(r,3),a>0?i*(26+34*ct(r,2))*jt(1,o*6)*(1-Be(o,.8,1)):0,0,.7*J(a*2.4+r),.2*J(a*3+r))}}}}],dino:[{name:"Spaziergang"},{name:"Stampfen",moves:{1:(e,t,n,i)=>{let[r,s]=qh(t);Kt(e,i,n,60+6*J(t*60)*s,i.y-20+70*r,0),e.rotation.set(0,n*(.32+.1*J(t)),n*-.34*r),e.scale.set(st(1,.86*(1+.05*s),n),st(1,.86*(1-.09*s),n),st(1,.86,n)),ft.walk=.5*r},0:(e,t,n,i)=>{let r=qh(t)[1];Kt(e,i,n,i.x,i.y+70*r),Mn(e,n,1+.1*r)},2:(e,t,n)=>{let i=qh(t)[1];e.position.y+=n*90*i,e.rotation.z=n*(.1*J(t*2)+.5*i*J(t*30))}},props:(e)=>{let t=Vs(e.place,26,14272416),n=new qt(e.place,new or(1),new Bt({specular:0}),12,[9075304,11047802,7299669]);return(i,r)=>{let s=i<1.35?-1:(i-1.35)%1.9;for(let a=0;a<t.n;a++){let o=a/t.n*Dn,l=s>=0?Et(0,1-s/1.1):0;t.set(a,-100+Ot(o)*(210+420*s),-470+60*s+14*J(o),60+J(o)*170,r*l*(26+34*ct(a))*jt(1,.4+s*4))}for(let a=0;a<n.n;a++){let o=(a/n.n-.46)*1500,l=s>=0?Et(0,(560+260*ct(a))*s-1050*s*s):0;n.set(a,o,-520+l,130+60*ct(a,2),r*(13+16*ct(a,1)),s*5*(l?1:0)+a,a,a)}}}},{name:"Blätterschmaus",moves:{1:(e,t,n,i)=>{let r=t%6,s=Be(r,.5,1.4)*(1-Be(r,2.1,2.8)),a=Be(r,2.6,3)*(1-Be(r,4.6,5)),o=Be(r,4.7,5)*(1-Be(r,5.8,6));Kt(e,i,n,170-20*s,i.y-10+80*o*Si(J(t*9)),-30),e.rotation.set(0,n*(.22+.15*o*J(t*9)),n*(.38*s+.035*a*J(t*15))),Mn(e,n,.88),ft.walk=o*1.2},2:(e,t,n,i)=>{let r=t%6,s=Be(r,1.5,2.2),a=Be(r,4.8,5.8),o=Et(.02,1-s+a);Kt(e,i,n,i.x-40,i.y+60*s*(1-a)),e.rotation.z=n*(.12*J(t*2)+.3*J(t*28)*Be(r,1.3,1.5)*(1-s)),e.scale.setScalar(st(1,1.25*o,n))}},props:(e)=>{let t=new qt(e.place,wi(10),on(3843669),22);return(n,i)=>{let r=n%6-1.7;for(let s=0;s<t.n;s++){let a=r-1.4*s/t.n,o=a>0&&a<.9?1-a:0;t.set(s,-590+(ct(s)-.5)*420*a,-210+260*a*ct(s,1)-560*a*a,120,i*o*17,s,0,a*6,i*o*7)}}}},{name:"Dinokinder",moves:{1:(e,t,n,i)=>{let[r,s,a]=Sm(t);Kt(e,i,n,r,i.y+26+12*Si(J(t*6)),s),e.rotation.y=n*a,Mn(e,n,.62)}},props:(e)=>{let t=Da(e,1,4);return(n,i)=>t.forEach((r,s)=>{let[a,o,l]=Sm(Et(0,n-1.5-s*.85)),c=Be(n,.6+s*.25,1.6+s*.25);r.pose(),r.group.position.set(a,-450+46*Si(J(n*7+s*1.3)),o),r.group.rotation.y=l,r.group.scale.setScalar(Et(1e-4,i*c*.25))})}}],rakete:[{name:"Start",moves:{8:(e,t,n,i)=>{let s=t%6.4,a=Be(s,0,.5)*(1-Be(s,1.5,1.8)),o=s<1.5?0:(s-1.5)**2*420,l=Be(s,4.3,6.1),c=s<4.2?jt(i.y+o,1500):st(-1500,i.y,l);Kt(e,i,n,i.x+7*a*J(t*55),c),e.rotation.y=n*Jn(Et(0,jt(s,6.1)-1.5)*Dn/4.6),Mn(e,n,.86),ft.fire=s<1.5?.25*a:.7*(1-l)}},props:(e)=>{let t=Vs(e.place,44);return(n,i)=>{let r=n%6.4;for(let s=0;s<t.n;s++){let a=.3+s/t.n*1.9,o=r-a,l=ct(s)*Dn,c=o>0?jt(1,o*4)*(1-Be(o,.9,1.9)):0;t.set(s,Ot(l)*(60+380*o),-520+70*ct(s,1)+90*o,120+J(l)*160,i*c*(44+60*ct(s,2)))}}}},{name:"Mondlandung",moves:{0:(e,t,n,i)=>{Kt(e,i,n*Be(t,0,1.4),-260,-640,-80),Mn(e,n*Be(t,0,1.4),3.1),e.rotation.z=n*.03*J(t)},8:(e,t,n,i)=>{let r=(t-.6)%6.5,s=Be(r,0,2.2),a=r>2.5&&r<4.6?ui((r-2.5)%.7/.7)*90:0,o=Be(r,4.7,6.5);Kt(e,i,n*jt(1,t),st(st(620,-260,s),900,o*o),st(st(780,60,s)+a,1100,o*o),60),e.rotation.z=n*(.35*J(Di*s)-.75*o),e.rotation.y=n*.5*J(t),Mn(e,n,.42),ft.fire=r<2.2?.3:o>0?.8:-.75},...Object.fromEntries([1,2,3,4,5,6,7].map((e)=>[e,wm(e)]))},props:(e)=>{let t=new Wt,n=Vs(e.place,16,15195339);mn(t,new Bn(5,5,190,8),on(14673130),0,95);let i=mn(t,new $n(110,66,5),on(15020589),57,155),r=mn(t,Na(),on(16765471),57,155,6);return r.scale.set(22,22,10),t.position.set(-20,-215,90),t.rotation.z=-.22,e.place.add(t),(s,a)=>{let o=(s-.6)%6.5,l=Be(o,2.7,3.2)*(1-Be(o,6.1,6.5));t.scale.setScalar(Et(1e-4,a*l)),i.rotation.y=r.rotation.y=.25*J(s*5);for(let c=0;c<n.n;c++){let u=o-2,f=c/n.n*Dn,h=u>0&&u<1?1-u:0;n.set(c,-260+Ot(f)*(70+280*u),-195+30*u,90+J(f)*120,a*h*30)}}}},{name:"Sternenflug",moves:{8:(e,t,n,i)=>{Kt(e,i,n,130*J(t*.9),60*J(t*1.3),0),e.rotation.order="ZXY",e.rotation.set(-n*1.02,n*Jn(t*.8+Dn*gi((t%4-2.4)/1.2)),-n*.4*Ot(t*.9)),Mn(e,n,.62),ft.fire=.5},...Object.fromEntries([0,1,2,3,4,5,6,7].map((e)=>[e,(t,n,i,r)=>{let s=Be(n,.2,1.4);t.position.set(r.x*(1+1.4*i*s),r.y*(1+1.4*i*s),-i*200*s),Mn(t,i,1-.7*s)}]))},props:(e)=>{let t=Pa(e.place,80,[16765471,16777215,16770688,10476799]);return(n,i)=>{for(let r=0;r<t.n;r++){let s=(n*.75+ct(r,3))%1,a=ct(r)*Dn,o=260+700*ct(r,1);t.set(r,Ot(a)*o,J(a)*o*.75,-3600+5e3*s,i*Be(n,.4,1.6)*(12+16*ct(r,2))*jt(1,s*5),0,0,r+n)}}}},{name:"Planetenrunde",moves:{1:(e,t,n,i)=>{let r=Be(t,0,1.5);Kt(e,i,n*r,0,0,-150),Mn(e,n*r,1.9),e.rotation.set(n*.15*J(t),n*.3*J(t*.8),n*.1*J(t*.6))},8:(e,t,n,i)=>{let r=t*1.5*jt(1,t/2)+Di/2,s=560*Ot(r),a=430*J(r),o=jt(1,t);Kt(e,i,n*o,s,150*Ot(r),-150+a),e.rotation.order="ZYX",e.rotation.set(0,n*Jn(t*1.5),n*o*(J(r)>0?1:-1)*1.35*gi(Si(J(r))*2.5)),Mn(e,n,.34),ft.fire=.6},...Object.fromEntries([0,2,3,4,5,6,7].map((e)=>[e,wm(e)]))},props:(e)=>{let t=Pa(e.place,40,[16747039,16765471,16777215]);return(n,i)=>{for(let r=0;r<t.n;r++){let s=n-.12-r*.028,a=s*1.5*jt(1,s/2)+Di/2;t.set(r,560*Ot(a),150*Ot(a),-150+430*J(a),s>1.2?i*17*(1-r/t.n):0,0,0,r)}}}}],eis:[{name:"Hüpfen"},{name:"Kugeln jonglieren",moves:{1:(e,t,n,i)=>{Kt(e,i,n,0,i.y-30,-120),e.rotation.y=n*.12*J(t*1.2),e.scale.set(st(1,.66,n),st(1,.66*(1+.03*J(t*9)),n),st(1,.66,n));let r=gi(t/.8),s=2.4,a=[[610,440],[970,440],[790,300]];ft.scoops=a.map(([o,l],c)=>{let u=(t+c*s/3)%s/s,f=u<.5?u*2:(u-.5)*2,h=u<.5?st(560,1020,f):st(1020,560,f),d=u<.5?440-640*ui(f):430-330*ui(f);return[r*(h-o),r*(l-d)]}),ft.scoops.push([r*0,r*(40+500*ui(t%1.2/1.2))])}}},{name:"Streuselregen",moves:{1:(e,t,n,i)=>{let r=Si(J(t*4));Kt(e,i,n,0,i.y-30+55*r,-100),e.rotation.y=n*Jn(t*1.7),e.scale.set(st(1,.78*(1+.04*(.5-r)),n),st(1,.78*(1-.08*(.5-r)),n),st(1,.78,n))},2:(e,t,n,i)=>{Kt(e,i,n,i.x,i.y+130*Si(J(t*4+1))),e.rotation.y=n*Jn(-t*3)}},props:(e)=>{let t=new qt(e.place,new Bn(.28,.28,1.7,8),new Bt({shininess:80}),110,es);return(n,i)=>Zh(t,n,i,850,700,-480,1.15)}},{name:"Turm bis zum Himmel",moves:{1:(e,t,n,i)=>{Kt(e,i,n*Be(t,0,1),0,i.y-40,-150),e.rotation.z=n*.03*J(t*2.6),Mn(e,n*Be(t,0,1),.5),ft.scoops=[[0,0],[0,0],[0,0],[0,_v(t).top]]}},props:(e)=>{let t=[16083888,10212140,16774096,5882866,16747039].map((n)=>{let i=new Wt;mn(i,wi(26),on(n)).scale.set(86,78,86);for(let r=0;r<9;r++)mn(i,wi(12),on(n),Ot(r*Dn/9)*74,-44,J(r*Dn/9)*74).scale.set(26,20,26);return e.place.add(i),i});return(n,i)=>{let r=n%8.5;t.forEach((s,a)=>{let o=La((r-1.2-a*.65)/.55),l=La((r-6.6+a*.1)/.8),c=25+a*100,u=st(900,c,o*o)+12*J((r-1.75-a*.65)*22)*(o===1?Math.exp(-(r-1.75-a*.65)*5):0),f=.05*J(n*2.6)*a;s.position.set(f*160+(a%2?1:-1)*900*l,u+300*ui(l)-500*l*l,-150),s.scale.setScalar(Et(1e-4,i*(o>0&&l<1?1:0))),s.rotation.z=-f})}}}],bagger:[{name:"Runde mit Graben"},{name:"Schatz",own:(e,t,n,i)=>(ur(e,i,n,-230,0,-20,.18),{way:0,job:t<.5?0:(t-.5)%6}),props:(e)=>{let t=mn(e.place,wi(22),new Bt({color:9067060,specular:0}),250,-6,30);t.scale.set(190,60,130);let n=new qt(e.place,new or(1),new Bt({specular:0}),26,[9067060,7292199,11039813]),i=mn(e.place,Na(),on(16761856,{glow:5583616})),r=Pa(e.place,40);return(s,a)=>{let o=s<.5?0:(s-.5)%6,l=La((o-2.1)/1.1);t.scale.set(190*a,Et(.01,60*a*(1-.25*Be(o,1.2,2)+.25*Be(o,5,6))),130*a),Ws(n,o-1.5,a,250,40,60,480,20);let c=40+420*gi(l)+16*J(s*4),u=Be(o,2.1,2.4)*(1-Be(o,5.4,5.9));i.position.set(300,c,60),i.rotation.y=Jn(s*3),i.scale.setScalar(Et(1e-4,a*u*95)),Ws(r,o-2.9,a,300,470,60,620,26)}}},{name:"Baggertanz",own:(e,t,n,i)=>{let r=Si(J(t*3.6)),s=jt(1,t);return ur(e,i,n,130*J(t*.9),55*r*s,-120,.3*J(t*1.8),.07*J(t*3.6)*s,0,.56),ft.turn=Jn(gi((t%4-2)/2)*Dn),{way:260*J(t*.9),job:1.2+1.7*(.5-.5*Ot(t*3.6))}},props:(e)=>{let t=Xh(e.place,90);return(n,i)=>Zh(t,n,i,900,1e3,0,1.3)}},{name:"Erdberg",own:(e,t,n,i)=>(ur(e,i,n,-60+30*J(t*.4),0,60,.35),{way:30*J(t*.4),job:t<.4?0:(t-.4)%6}),props:(e)=>{let t=mn(e.place,new Ii(1,1,18),new Bt({color:10119742,specular:0}),330,0,-330),n=new qt(e.place,new or(1),new Bt({specular:0}),40,[9067060,7292199,11039813]),i=new Wt;return mn(i,new Bn(5,5,130,8),on(16777215),0,65),mn(i,new $n(80,48,4),on(15020589),42,106),e.place.add(i),(r,s)=>{let a=Et(0,r-.4-4),o=jt(4,Kr(a/6)+Be(a%6,0,.8)-(a<=0?1:0)+1),l=90+75*o,c=150+45*o,u=r<.4?-1:(r-.4)%6-3.6;t.scale.set(Et(.01,c*s),Et(.01,l*s),Et(.01,c*s)),t.position.y=l*s/2,i.position.set(330,l-12,-330),i.scale.setScalar(Et(1e-4,s*Be(r,1,1.6))),i.rotation.z=.08*J(r*3);for(let f=0;f<n.n;f++){let h=u-ct(f)*.7,d=h>0&&h<.85?1:0;n.set(f,330+(ct(f,1)-.5)*190,Et(l*.6,430-620*h*h),-300+(ct(f,2)-.5)*130,s*d*(10+14*ct(f,3)),f,h*6,f)}}}}],feuerwehr:[{name:"Runde mit Leiter"},{name:"Feuer löschen",own:(e,t,n,i)=>{let r=Be(t,0,1.4);return ur(e,i,n,st(i.x*.5,-390,r),0,0,.12),{way:(st(i.x*.5,-390,r)-i.x*.5)/Jr,job:t<1.2?0:jt(2,t-1.2)}},props:(e)=>{let t=new Wt;for(let s=0;s<6;s++)mn(t,new Bn(20,20,230,10),on(9067060),0,24+(s>2?34:0),(s%3-1)*50).rotation.set(0,s>2?.8:-.4,Di/2);t.position.set(430,0,0),e.place.add(t);let n=new qt(e.place,new Ii(1,2.2,10),new li({transparent:!0,opacity:.9}),22,[16734751,16747039,16765471]),i=new qt(e.place,wi(8),on(7325951,{opacity:.9}),90),r=Vs(e.place,18);return(s,a)=>{let o=s%9,l=Be(o,2.8,5.6),c=(1-l)*Be(o,0,.6)+Be(o,8.2,9),u=Be(o,2,2.3)*(1-Be(o,6.4,6.8));t.scale.setScalar(Et(1e-4,a));for(let y=0;y<n.n;y++){let m=y*2.4,p=95*Math.sqrt(y/n.n),v=(150-p)*(.75+.35*J(s*11+y*1.9))*c;n.set(y,430+Ot(m)*p,60+v*.9,J(m)*p*.7+30,a*44*c*(1-p/190),0,0,.12*J(s*7+y),a*Et(0,v))}let f=-330,h=545,d=420,g=70;for(let y=0;y<i.n;y++){let m=(s*1.25+y/i.n)%1;i.set(y,st(f,d,m)+26*(ct(y)-.5)*m,st(h,g,m)+210*ui(m)*.8,30+60*(ct(y,1)-.5)*m,a*u*(9+12*m))}for(let y=0;y<r.n;y++){let m=(s*.55+y/r.n)%1;r.set(y,430+110*(ct(y)-.5)+60*m,90+420*m,30,a*ui(l)*1*(30+60*m)*(1-m)+a*Be(o,5,5.6)*(1-Be(o,6.6,7.4))*40*(1-m))}}}},{name:"Regenbogen",own:(e,t,n,i)=>(ur(e,i,n,0,5*Si(J(t*8)),90,.1*J(t)),{way:0,job:jt(2,t)}),props:(e)=>{let t=es.map((i,r)=>mn(e.place,new Yr(760-r*34,17.5,8,72,Di),on(i,{opacity:.85,glow:new ot(i).multiplyScalar(.25).getHex()}),0,-40,-420)),n=new qt(e.place,wi(8),on(7325951,{opacity:.9}),120);return(i,r)=>{t.forEach((s,a)=>{let o=r*Be(i,1.8+a*.12,2.9+a*.12);s.scale.setScalar(Et(1e-4,o))});for(let s=0;s<n.n;s++){let a=(i*.7+s/n.n)%1,o=(ct(s)-.5)*1.5,l=Be(i,1.4,2);n.set(s,60+620*J(o)*a,540+700*a-1150*a*a,90+260*(ct(s,1)-.5)*a,r*l*14*(1-.4*a))}}}},{name:"Einsatz über den Hügel",track:4}],rennwagen:[{name:"Rundkurs"},{name:"Schanze mit Schraube",own:(e,t,n,i)=>{let r=Cl(t,i.x*Jr),s=r.turns;if(ur(e,i,n,r.x,r.height,0,0,r.pitch,s%2?0:Jn(Dn*gi(r.air))),s%2&&r.air)e.rotation.z=n*Jn(r.pitch+Dn*gi(r.air));return{way:r.way/Jr,job:0}},props:(e)=>{let t=vm(e.place),n=Xh(e.place,60),i=Vs(e.place,16);return(r,s)=>{t.scale.setScalar(Et(1e-4,s*Be(r,1,1.6)));let a=e.homes[2],o=Cl(r,a.x*Jr);Ws(n,o.down<0?-1:o.down+.02,s,jr,60,80,720,24);for(let l=0;l<i.n;l++){let c=l/i.n*Dn,u=o.down,f=u>=0&&u<.5?1-u*2:0;i.set(l,jr+Ot(c)*(60+500*u),20,40+J(c)*(60+300*u),s*f*40)}}}},{name:"Donuts",own:(e,t,n,i)=>{let r=jt(1,t),s=t*2.6*jt(1,t/2);return ur(e,i,n,170*J(s)*r,0,-230-150*Ot(s)*r,s+.75,0,.05,.52),{way:t*900,job:0}},props:(e)=>{let t=Vs(e.place,60);return(n,i)=>{for(let r=0;r<t.n;r++){let s=(n*.7+r/t.n)%1,a=n-s/.7,o=a*2.6*jt(1,Et(0,a)/2)+.75;t.set(r,170*J(o-.75)-Ot(o)*170+170*(ct(r)-.5),24+130*s*ct(r,1),-230-150*Ot(o-.75)+J(o)*170,a>.4?i*(24+80*s)*(1-s):0)}}}},{name:"Rennen gegen zwei",track:0,props:(e)=>{let t=Da(e,2,2),n=e.figures[2],i=["gbr","brg"];t.forEach((s,a)=>s.group.traverse((o)=>{if(o instanceof St&&o.material instanceof Bt){let l=o.material,c=l.userData;l.userData={};let u=l.clone();l.userData=c,u.onBeforeCompile=(f,h)=>{l.onBeforeCompile(f,h),f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = diffuseColor.${i[a]};`)},u.customProgramCacheKey=()=>i[a]+l.onBeforeCompile.toString(),o.material=u}}));let r=[];return(s,a)=>{let o=new vn;if(o.position.copy(n.position),o.quaternion.copy(n.quaternion),o.scale.copy(n.scale),r.length&&r[r.length-1].t>s)r.length=0;r.push({t:s,p:o});while(r.length>240)r.shift();t.forEach((l,c)=>{let u=.85+c*.8+.2*J(s*1.1+c*2),f=r.findLast((h)=>h.t<=s-u)??r[0];l.pose(),l.group.position.copy(f.p.position),l.group.quaternion.copy(f.p.quaternion),l.group.scale.copy(f.p.scale).multiplyScalar(Et(1e-4,a*Be(s,.8+c*.4,1.6+c*.4))),l.group.translateZ((c?1:-1)*78*a)})}}}],auto:[{name:"Rundkurs"},{name:"Ballonfahrt",own:(e,t,n,i)=>{let r=vv(t);return ur(e,i,n,220*J(t*.5)*r,125*r+20*J(t*1.6)*r,-60,.35*J(t*.7),.09*J(t*1.3)*r,0,.5),{way:t*90,job:0}},props:(e)=>{let t=new Wt,n=Array.from({length:9},(i,r)=>{let s=r*2.4,a=r?62*Math.sqrt(r):0,o=Ot(s)*a,l=350+62*J(s)*Math.sqrt(r)*.8+(r?0:60),c=50*J(r*1.7),u=yv(t,es[r%7],o,l,62),f=Math.hypot(o,l-60),h=mn(t,new Bn(1.6,1.6,f,5),on(16777215),o/2,l/2,c/2);return u.position.z=c,h.rotation.z=-Qr(o,l),u});return e.place.add(t),(i,r)=>{let s=e.figures[2];t.position.set(s.position.x,s.position.y+295*r,s.position.z),t.rotation.z=.08*J(i*1.1),t.scale.setScalar(Et(1e-4,r*Be(i,.1,1))),n.forEach((a,o)=>{a.rotation.z=.1*J(i*2+o)})}}},{name:"Hüpfauto",own:(e,t,n,i)=>{let r=jt(1,t),s=t*4.4,a=Si(J(s));return ur(e,i,n,60*J(t),90*a*r,0,.5*J(t*1.1),.2*J(s)*r,0,.6),{way:220*J(t),job:0}},props:(e)=>{let t=Xh(e.place,80),n=Vs(e.place,12);return(i,r)=>{Zh(t,i,r,900,1e3,0,1.3);let s=i*4.4/Di%1;for(let a=0;a<n.n;a++){let o=a%2?1:-1;n.set(a,60*J(i)+o*(170+(120+120*ct(a))*s),18+50*s*ct(a,1),60+120*(ct(a,2)-.5),i>.8?r*26*(1-s):0)}}}},{name:"Sprung über die Schanze",own:(e,t,n,i)=>{let r=Cl(t,i.x*Jr);return ur(e,i,n,r.x,r.height,0,0,r.pitch),{way:r.way/Jr,job:0}},props:(e)=>{let t=vm(e.place),n=mn(e.place,new Yr(250,20,12,48),on(16765471,{glow:4469504}),240,500,0),i=Pa(e.place,40);return n.rotation.y=Di/2-.35,(r,s)=>{t.scale.setScalar(Et(1e-4,s*Be(r,1,1.6)));let a=Cl(r,e.homes[2].x*Jr),o=a.turns?1-jt(1,Si(a.x-240)/260):0;n.scale.setScalar(Et(1e-4,s*Be(r,1.2,2)*(1+.1*o))),Ws(i,a.turns&&a.x>240&&a.x<1200?(a.x-240)/800:-1,s,240,480,60,560,26)}}}]},Cl=bv(900);function Mm(e){let t=e*2.1;return[Ot(t)*(330+190*J(e*.6)),J(t)*(250+90*J(e*.6))]}function qh(e){let t=(e+.55)%1.9;return[Be(t,.3,1.3)*(1-Be(t,1.6,1.9))*jt(1,e*2),e<1.35?0:Math.exp(-((e-1.35)%1.9)*7)]}function Sm(e){let t=e*.62;return[-470*J(t)+40,-300*(1-Ot(t)),-Qr(300*J(t),470*Ot(t))]}function wm(e){return(t,n,i)=>{Mn(t,i,1+.22*J(n*3+e*1.7)),t.rotation.z=i*.4*J(n+e)}}function _v(e){let t=e%8.5;return{top:Be(t,.7,1.2)*(1-Be(t,6.9,7.6))*(1085+12*J(e*5))}}function vv(e){let t=e%11;return Be(t,.9,3.4)*(1-Be(t,9,11))}var{sin:k,cos:At,abs:kt,min:fn,max:et,floor:jn,atan2:Fa,PI:pe,hypot:Ua}=Math,zn=2*pe,$h=(e)=>et(0,fn(1,e)),Qt=(e)=>{let t=$h(e);return t*t*(3-2*t)},B=(e,t,n)=>e+(t-e)*n,Xs=(e)=>Fa(k(e),At(e)),G=(e,t,n)=>Qt((e-t)/(n-t)),Te=(e,t,n,i=.4)=>G(e,t,t+i)*(1-G(e,n-i,n)),hr=(e)=>{let t=$h(e);return 4*t*(1-t)},zt=(e,t=0)=>{let n=k(e*127.1+t*311.7+1.7)*43758.5453;return n-jn(n)},Kn=30;class Il{at=[];constructor(e,t,n=.35,i=[]){let r=jn((e[e.length-1][0]+2)*Kn)+2,s=jn(n*Kn);for(let a=0;a<t;a++){let o=new Float32Array(r),l=i[a]??0,c=e.map((u)=>l=u[a+1]??l);for(let u=0,f=0;u<r;u++){let h=u/Kn;while(f<e.length-1&&e[f+1][0]<=h)f++;let d=e[f],g=e[f+1];o[u]=!g||h<d[0]?c[f]:B(c[f],c[f+1],(h-d[0])/(g[0]-d[0]||1))}for(let u=0;s>0&&u<2;u++){let f=o;o=new Float32Array(r);for(let h=0;h<r;h++){let d=0,g=fn(s,h,r-1-h);for(let y=h-g;y<=h+g;y++)d+=f[y];o[h]=d/(2*g+1)}}this.at.push(o)}}get(e,t){let n=this.at[t],i=et(0,fn(n.length-1.001,e*Kn)),r=jn(i);return B(n[r],n[r+1],i-r)}speed(e,t){return(this.get(e+.05,t)-this.get(e-.05,t))/.1}}var x={box:new $n(1,1,1),ball:new ci(1,16,12),cyl:new Bn(1,1,1,14),cone:new Ii(1,1,14),roof:new Bn(1,1,1,3).rotateX(pe/2).rotateZ(pe),pyramid:new Ii(1,1,4).rotateY(pe/4),ring:new Yr(1,.22,10,26),rock:new Po(1,0),gem:new or(1),star:Na(),heart:Rl()},Mv=(e={})=>new Bt({vertexColors:!0,specular:3355443,shininess:40,side:An,...e});function ei(e,t){let n=[],i=[],r=[],s=[],a=new Ft,o=new U,l=new Ft;for(let[u,f,h=0,d=0,g=0,y=1,m=y,p=y,v=0,_=0,M=0]of e){let E=n.length/3,A=u.attributes.position,b=u.attributes.normal,S=new ot(f);a.compose(new U(h,d,g),new Zi().setFromEuler(new Wi(v,_,M)),new U(y,m,p)),l.copy(a).invert().transpose();for(let C=0;C<A.count;C++)o.fromBufferAttribute(A,C).applyMatrix4(a),n.push(o.x,o.y,o.z),o.fromBufferAttribute(b,C).transformDirection(l),i.push(o.x,o.y,o.z),r.push(S.r,S.g,S.b);if(u.index)for(let C=0;C<u.index.count;C++)s.push(E+u.index.getX(C));else for(let C=0;C<A.count;C++)s.push(E+C)}let c=new hn;return c.setAttribute("position",new Xt(new Float32Array(n),3)),c.setAttribute("normal",new Xt(new Float32Array(i),3)),c.setAttribute("color",new Xt(new Float32Array(r),3)),c.setIndex(s),new St(c,Mv(t))}var Qn=(...e)=>{let t=new Wt;if(e.length)t.add(...e);return t},H=(e,t)=>Qn(ei(e,t)),qi=2303533,Sv=[16042404,10183744,15050872,16242619],wv={cow:{c:16777215,b:qi,s:1.5,ears:"flap",snout:16102837,tail:"thin",extra:"horn"},sheep:{c:4866104,b:16775920,s:1.1,ears:"flap",extra:"wool",tail:"puff"},pig:{c:16230584,s:1.05,ears:"up",snout:15171477,tail:"curl"},cat:{c:16751164,b:16777215,s:.72,ears:"up",tail:"thin"},dog:{c:11037500,b:7028512,s:.85,ears:"flap",snout:15255456,tail:"thin"},duck:{c:16767034,s:.6,legs:2,beak:16747039,tail:"puff"},hen:{c:16777215,s:.65,legs:2,beak:16757279,tail:"bush",extra:"comb"},rabbit:{c:14274500,s:.62,ears:"long",tail:"puff"},mouse:{c:10134445,s:.45,ears:"round",tail:"thin"},fox:{c:15758891,b:16777215,s:.8,ears:"up",tail:"bush"},horse:{c:10115886,b:4072469,s:1.55,ears:"up",snout:13145192,tail:"bush",extra:"mane"},bear:{c:9067060,s:1.4,ears:"round",snout:14265986,tail:"puff"},frog:{c:5226314,s:.55},croc:{c:4169293,s:1.2,extra:"jaw",tail:"bush"},hedgehog:{c:14267786,b:6965812,s:.55,extra:"spike"},bird:{c:4165608,s:.45,legs:2,beak:16757279,tail:"bush"},monkey:{c:9065008,b:15779738,s:.85,ears:"round",snout:15779738,tail:"curl"},lion:{c:15905857,b:11887901,s:1.3,ears:"round",snout:16769968,tail:"thin",extra:"mane"}};function Ee(e,t){let n=wv[e],i=t??n.c,r=n.b??i,s=n.legs===2,a=s?26:e==="croc"||e==="hedgehog"||e==="frog"?14:34,o=[],l=[],c=Qn(),u=n.extra==="wool"||n.extra==="spike"?r:i;if(o.push([x.ball,u,0,a+22,0,e==="croc"?62:42,27,25]),e==="cow")for(let[y,m,p]of[[-14,42,19],[14,26,21],[-22,24,-19],[12,44,-17]])o.push([x.ball,r,y,a-12+m,p,14,11,7]);else if(n.b&&!n.extra)o.push([x.ball,r,12,a+14,0,30,18,21]);if(n.extra==="wool")for(let y=0;y<16;y++)o.push([x.ball,r,34*At(y*2.4)*(.5+.5*zt(y)),a+24+20*k(y*1.7),20*k(y*2.4),17]);if(n.extra==="spike")for(let y=0;y<26;y++){let m=zt(y)*pe-pe/2,p=zt(y,1)*1.9-1.2;o.push([x.cone,5059620,34*p-4,a+22+24*At(m),24*k(m),4,20,4,m,0,.3])}if(n.tail==="puff")o.push([x.ball,n.extra==="wool"?r:i===16777215?16777215:e==="duck"?i:16777215,-42,a+28,0,11]);if(n.tail==="curl")o.push([x.ring,i,-46,a+32,0,9,9,9,0,.4,0]);let f=n.beak?24:25;if(l.push([x.ball,n.extra==="wool"?i:i,0,0,0,f,f*.95,f*.9]),n.extra==="mane"&&e==="lion")l.push([x.ball,r,-11,0,0,22,36,34]);if(n.extra==="mane"&&e==="horse")for(let y=0;y<5;y++)l.push([x.ball,r,-18-y*5,20-y*13,0,9,13,7]);if(n.snout)l.push([x.ball,n.snout,e==="horse"?25:20,-8,0,e==="horse"?20:13,11,13]);else if(!n.beak&&e!=="frog"&&e!=="croc")l.push([x.ball,n.b&&!n.extra?r:i,18,-7,0,12,9,11]);if(n.beak)l.push([x.cone,n.beak,f+7,-3,0,8,20,9,0,0,-pe/2]);else if(e!=="croc")l.push([x.ball,e==="pig"||e==="cow"?10177114:qi,e==="horse"?44:31,-4,0,4,3.4,5]);if(e==="croc")l.push([x.box,i,34,0,0,62,12,30],[x.box,i,34,-14,0,58,9,28,0,0,-.22],...[0,1,2,3].flatMap((y)=>[[x.cone,16777215,18+y*13,-9,12,4,9,4,pe],[x.cone,16777215,18+y*13,-9,-12,4,9,4,pe]]));for(let y of[-1,1]){if(l.push([x.ball,16777215,12,8+(e==="frog"?12:0),y*13,8,9,7],[x.ball,qi,17,8+(e==="frog"?12:0),y*15,4.6,5.6,4.6]),n.ears==="up")l.push([x.cone,i,-6,27,y*13,9,20,7]);if(n.ears==="long")l.push([x.ball,i,-8,40,y*9,7,25,5]);if(n.ears==="round")l.push([x.ball,i,-6,21,y*19,e==="mouse"?14:9,e==="mouse"?14:9,5]);if(n.ears==="flap")l.push([x.ball,e==="cow"?qi:r===16775920?i:r,-7,8,y*26,7,e==="dog"?17:7,12]);if(n.extra==="horn")l.push([x.cone,15326400,-2,28,y*12,5,15,5])}if(n.extra==="comb")l.push([x.ball,15020589,-2,24,0,11,8,3],[x.ball,15020589,20,-14,0,4,8,3]);let h=Qn(ei(l));if(h.position.set(s?30:e==="croc"?58:42,a+(s?48:e==="horse"?66:e==="croc"||e==="frog"?26:44),0),e==="horse")o.push([x.cyl,i,36,a+44,0,15,50,13,0,0,-.5]);c.add(ei(o),h);let d=(s?[[0,11],[0,-11]]:[[24,14],[-24,14],[24,-14],[-24,-14]]).map(([y,m],p)=>{let v=Qn(ei([[x.cyl,n.beak??(e==="cow"?16777215:i),0,-a/2,0,s?3.5:7.5,a,s?3.5:7.5],[x.ball,n.beak??qi,s?5:2,-a+3,0,s?9:9,4,8]]));return v.position.set(y,a,m),v.userData.phase=p%3?0:pe,v});if(c.add(...d),n.tail==="thin"||n.tail==="bush"){let y=Qn(ei(n.tail==="thin"?[[x.cyl,i,-12,12,0,3.5,34,3.5,0,0,.8],[x.ball,n.b??i,-25,25,0,6]]:[[x.ball,e==="hen"||e==="bird"||e==="croc"?i:n.b&&e==="horse"?r:i,e==="croc"?-34:-18,e==="croc"?-8:6,0,e==="croc"?42:24,e==="croc"?9:11,e==="croc"?11:9,0,0,e==="horse"?.9:e==="croc"?0:-.5]]));y.position.set(e==="croc"?-50:-36,a+26,0),c.add(y),c.userData.tail=y}if(e==="bird"||e==="hen"||e==="duck"){let y=[1,-1].map((m)=>{let p=Qn(ei([[x.ball,new ot(i).multiplyScalar(.85).getHex(),-6,0,m*12,24,5,15]]));return p.position.set(0,a+28,m*20),p.userData.side=m,p});c.add(...y),c.userData.wings=y}let g=Qn(c);return c.scale.setScalar(n.s),Object.assign(g.userData,{legs:d,head:h,tail:c.userData.tail,wings:c.userData.wings,walker:!0,tall:(a+78)*n.s}),g}function dt(e,t={}){let n=Qn(),i=Sv[t.skin??0],r=t.hair??5913122,s=t.hatColor??e,a=t.dress?i:3890060,o=[[x.ball,i,0,0,0,21,22,20],[x.ball,r,-5,6,0,21,20,21.5],[x.ball,i,20,-3,0,4]];for(let h of[-1,1])o.push([x.ball,qi,18,3,h*8,3,4,3]);if(o.push([x.ball,12731709,18.5,-9,0,3,2.2,6]),t.mask)o.push([x.box,qi,13,3,0,14,9,38],[x.ball,16777215,20,3,8,3.4],[x.ball,16777215,20,3,-8,3.4]);if(t.hat==="cap"||t.hat==="police")o.push([x.ball,s,-2,11,0,23,15,23],[x.box,t.hat==="police"?qi:s,20,10,0,22,4,28]);if(t.hat==="helmet")o.push([x.ball,s,-2,7,0,25,22,25],[x.cyl,s,0,6,0,30,4,28]);if(t.hat==="straw")o.push([x.cyl,15320170,0,14,0,38,4,38],[x.cyl,15320170,-1,24,0,20,18,20]);if(t.hat==="crown")o.push([x.cyl,16761856,-1,22,0,16,10,16],...[0,1,2,3,4].map((h)=>[x.cone,16761856,14*At(h*zn/5),32,14*k(h*zn/5),5,13,5]));if(t.hat==="pirate")o.push([x.ball,qi,-2,17,0,22,14,34],[x.ball,16777215,16,20,0,5]);if(t.hat==="cook")o.push([x.cyl,16777215,-1,22,0,17,18,17],[x.ball,16777215,-1,36,0,22,14,22]);let l=Qn(ei(o));l.position.y=96,n.add(ei(t.dress?[[x.cone,e,0,48,0,27,62,24]]:[[x.cyl,e,0,56,0,16,38,17],[x.ball,e,0,74,0,16,8,17],[x.ball,a,0,38,0,16,9,17]]),l);let c=[1,-1].map((h)=>{let d=Qn(ei([[x.cyl,a,0,-17,0,6.5,34,6.5],[x.ball,qi,4,-34,0,11,5,7]]));return d.position.set(0,38,h*8.5),d.userData.phase=h>0?0:pe,d}),u=[1,-1].map((h)=>{let d=Qn(ei([[x.cyl,e,0,-13,0,5.5,28,5.5],[x.ball,i,0,-30,0,7]]));return d.position.set(0,74,h*21),d.userData.side=h,d});n.add(...c,...u);let f=Qn(n);return n.scale.setScalar(t.big??1),Object.assign(f.userData,{legs:c,arms:u,head:l,walker:!0,tall:128*(t.big??1)}),f}var Xe=(e)=>dt(es[e%7],{big:.8,skin:e%4,hair:[5913122,15251530,2303533,11884074][e%4],dress:e%3===1}),ts=(e=260,t=0)=>H([[x.cyl,9067060,0,e*.25,0,e*.06,e*.5,e*.06],[x.ball,3843669,0,e*.72,0,e*.3],[x.ball,5027936,-e*.17,e*.58,e*.05,e*.21],[x.ball,3119692,e*.18,e*.6,0,e*.22],...t?Array.from({length:9},(n,i)=>[x.ball,t,e*.3*At(i*2.4)*.9,e*(.52+.33*zt(i)),e*.24,e*.035]):[]]),Ni=(e=16769704,t=14172975,n=260,i=180)=>H([[x.box,e,0,i/2,0,n,i,n*.7],[x.roof,t,0,i+n*.16,0,n*.67,n*.33,n*.82],[x.box,9065008,0,i*.27,n*.355,n*.2,i*.54,6],...[-1,1].flatMap((r)=>[[x.box,16777215,r*n*.32,i*.6,n*.352,n*.2,i*.3,5],[x.box,9425909,r*n*.32,i*.6,n*.36,n*.16,i*.23,5]]),[x.box,11031098,n*.26,i+n*.32,0,n*.1,n*.2,n*.1]]),Am=()=>H([[x.box,12728875,0,105,0,330,210,230],[x.roof,7166541,0,265,0,222,112,270],[x.box,16777215,0,75,116,130,150,5],[x.box,9186080,0,72,119,114,140,5],[x.box,16777215,0,72,122,8,160,3,0,0,.65],[x.box,16777215,0,72,122,8,160,3,0,0,-.65],[x.box,16777215,0,185,117,46,40,5]]),Oa=(e,t,n,i)=>H([[x.box,e,0,120,0,360,240,200],[x.box,t,0,248,0,390,22,226],[x.box,4016983,0,70,101,90,140,5],...[-125,125].flatMap((r)=>[60,160].map((s)=>[x.box,9425909,r,s+20,101,60,50,5])),[x.cyl,16777215,0,292,60,48,12,48,pe/2],...n==="cross"?[[x.box,i,0,292,70,60,20,8],[x.box,i,0,292,70,20,60,8]]:[[n==="star"?x.star:n==="heart"?x.heart:x.cone,i,0,292,70,30,30,12]]]);var Yh=(e=13208139)=>H([[x.box,e,0,30,0,60,60,60],[x.box,9067060,0,30,31,60,9,3,0,0,.78],[x.box,9067060,0,57,31,62,8,4],[x.box,9067060,0,4,31,62,8,4]]),Lr=(e=15020589,t=16765471)=>H([[x.box,e,0,30,0,64,60,60],[x.box,t,0,30,0,12,62,62],[x.box,t,0,30,0,66,62,12],[x.ring,t,-12,68,0,11,11,11,0,.5,.5],[x.ring,t,12,68,0,11,11,11,0,.5,-.5]]),Cm=()=>H([[x.cyl,15319642,0,42,0,42,62,42,pe/2],[x.ring,13212214,0,42,32,24,24,6],[x.ring,13212214,0,42,32,11,11,6]]),Ba=(e=1,t=9277334)=>H([[x.rock,t,0,34*e,0,60*e,46*e,50*e,.3,.7,0],[x.rock,t,38*e,18*e,14*e,30*e,24*e,30*e,1,.2,0]]),ns=(e=15020589,t=24)=>{let n=H([[x.ball,e,0,0,0,t],[x.ring,16777215,0,0,0,t*.86,t*.86,t*.6]]);return n.userData.tall=t*2,n},Dr=(e=16083888,t=80)=>H([[x.cyl,3843669,0,t/2,0,3.5,t,3.5],[x.ball,5747007,12,t*.35,0,14,5,6,0,0,.5],...Array.from({length:6},(n,i)=>[x.ball,e,15*At(i*zn/6),t+15*k(i*zn/6),0,11,11,5]),[x.ball,16765471,0,t,4,10,10,6]]);var Rm=(e=200)=>H([...Array.from({length:6},(t,n)=>[x.box,n%2?16777215:15020589,-e/2+(n+.5)*e/6,62,0,e/6,20,8]),[x.box,8094604,-e*.4,31,0,8,62,8],[x.box,8094604,e*.4,31,0,8,62,8]]),Pl=(e=4)=>H([...Array.from({length:e+1},(t,n)=>[x.box,12159578,(n-e/2)*60,34,0,11,68,9]),[x.box,13607020,0,50,5,e*60,9,5],[x.box,13607020,0,26,5,e*60,9,5]]),$i=(e=150,t=5092590)=>H([[x.cyl,t,0,5,0,e,6,e*.6],[x.ball,5747007,e*.4,9,e*.15,20,3,14],[x.ball,5747007,-e*.5,9,-e*.1,16,3,12]]),Nr=(e=9082531)=>H([[x.ball,e,0,0,0,90,58,50],[x.ball,e,-85,-14,0,62,42,40],[x.ball,e,85,-12,0,66,44,40]]),za=(e=15020589,t=420,n=330)=>H([[x.box,e,0,n/2,-t/2,22,n,22],[x.box,e,0,n/2,t/2,22,n,22],...Array.from({length:14},(i,r)=>[x.box,(r+(r>>3))%2?qi:16777215,0,n-12+r%2*24,-t/2+(jn(r/2)+.5)*t/7,14,24,t/7])]),ka=()=>H([[x.cyl,16761856,0,66,0,26,40,26],[x.ball,16761856,0,46,0,26,18,26],[x.cyl,16761856,0,24,0,6,30,6],[x.cyl,9067060,0,7,0,24,14,24],[x.ring,16761856,30,66,0,13],[x.ring,16761856,-30,66,0,13]]),Im=()=>H([[x.box,16765471,0,60,0,110,120,110],[x.box,14673130,-110,40,0,110,80,110],[x.box,13666890,110,28,0,110,56,110]]),Ur=()=>H([[x.cyl,16102864,0,28,0,60,56,60],[x.cyl,16776168,0,60,0,62,12,62],[x.cyl,16102864,0,84,0,38,40,38],[x.cyl,16776168,0,106,0,40,9,40],...[0,1,2,3].flatMap((e)=>[[x.cyl,es[e],22*At(e*pe/2),124,22*k(e*pe/2),4,30,4],[x.ball,16757279,22*At(e*pe/2),144,22*k(e*pe/2),5,9,5]])]),Jh=()=>H([[x.box,9065008,0,34,0,120,66,76],[x.cyl,11036732,0,68,0,38,120,38,0,0,pe/2],[x.box,16761856,0,58,40,24,30,6],[x.box,16761856,-46,50,0,9,100,80],[x.box,16761856,46,50,0,9,100,80]]),Ll=()=>H([[x.ball,15782538,0,0,0,190,50,90],[x.cyl,11036732,20,120,0,11,180,11,0,0,-.12],...Array.from({length:6},(e,t)=>[x.ball,3843669,32+62*At(t*zn/6),205-12*kt(At(t*zn/6)),44*k(t*zn/6),66,9,20,0,-t*zn/6,-.25]),[x.ball,7028512,26,196,16,12],[x.ball,7028512,42,192,14,12]]),Kh=(e=16747039)=>H([[x.roof,e,0,66,0,130,132,170],[x.cone,5913122,0,45,86,34,90,3]]);var Pm=(e=240)=>H([[x.box,5092590,0,4,-650,e,4,1900],[x.box,12577023,-e*.2,7,-200,9,2,90],[x.box,12577023,e*.2,7,90,9,2,120],[x.box,12577023,0,7,-500,9,2,140]]);function Tv(e){let t=document.createElement("canvas"),n=t.getContext("2d");t.width=t.height=160,n.fillStyle="#fff",n.strokeStyle="#23262d",n.lineWidth=7,n.lineJoin=n.lineCap="round",n.beginPath(),n.arc(80,68,60,.75*pe,.42*pe+0),n.lineTo(64,154),n.closePath(),n.fill(),n.stroke(),n.textAlign="center",n.textBaseline="middle";let i=(o,l,c=92)=>{n.fillStyle=l,n.font=`900 ${c}px system-ui, sans-serif`,n.fillText(o,80,72)},r=(o,l)=>{n.save(),n.translate(40,28),n.scale(3.3333333333333335,3.3333333333333335),n.fillStyle=l,n.fill(new Path2D(o)),n.restore()},s=(o,l)=>{n.save(),n.translate(40,28),n.scale(3.3333333333333335,3.3333333333333335),n.strokeStyle=l,n.lineWidth=3,n.stroke(new Path2D(o)),n.restore()};if(e==="!")i("!","#e5322d");else if(e==="?")i("?","#2f7de0");else if(e==="zzz")i("Zz","#5b3fc4",62);else if(e==="heart")r("M12 21C5 15 1 11 1 7a5.500 5.500 0 0 1 11-1.500A5.500 5.500 0 0 1 23 7c0 4-4 8-11 14z","#e5322d");else if(e==="star")r("M12 1l3.300 7 7.700.900-5.700 5.200 1.600 7.600L12 18l-6.900 3.700 1.600-7.600L1 8.900 8.700 8z","#ffc400");else if(e==="note")r("M9 4l11-2v14a3.500 3 0 1 1-2.500-2.900V7L11.500 8v11a3.500 3 0 1 1-2.500-2.900z","#23964a");else if(e==="fire")r("M12 1c1 5 7 7 7 14a7 7 0 0 1-14 0c0-3 2-5 3-7 1 2 2 3 3 3 1-3 0-6 1-10z","#ff6a1f"),r("M12 13c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z","#ffd21f");else if(e==="drop")r("M12 1c4 6 8 10 8 14a8 8 0 0 1-16 0c0-4 4-8 8-14z","#2f9fe0");else if(e==="ok")s("M4 13l6 6L21 5","#23964a");else if(e==="sad"||e==="sick")r("M12 1a11 11 0 1 0 .01 0z",e==="sick"?"#9bd37a":"#ffd21f"),r("M7.500 8a1.500 1.800 0 1 0 .01 0zM16.500 8a1.500 1.800 0 1 0 .01 0z","#23262d"),n.save(),n.translate(40,28),n.scale(3.3333333333333335,3.3333333333333335),n.lineWidth=1.8,n.strokeStyle="#23262d",n.stroke(new Path2D("M7 18c2.500-4 7.500-4 10 0")),n.restore();else if(e==="food")r("M12 7c4-4 10-1 9 6-1 6-5 10-7 10-1 0-1-.500-2-.500S11 23 10 23C8 23 4 19 3 13 2 6 8 3 12 7z","#e5322d"),s("M12 6c0-2 1-4 3-5","#8a5230");else if(e==="gift")r("M3 9h18v13H3z","#e5322d"),r("M10 6h4v16h-4zM2 8h20v4H2z","#ffd21f");else if(e==="home")r("M12 2L1 12h3v10h16V12h3z","#2f7de0"),r("M9.500 14h5v8h-5z","#fff");else if(e==="cat")r("M3 2l5 4h8l5-4v11a9 9 0 0 1-18 0z","#ff8a1f"),r("M8 10a1.500 2 0 1 0 .01 0zM16 10a1.500 2 0 1 0 .01 0z","#23262d");let a=new St(new Mi(1,1).translate(.1,.45,0),new li({map:new ar(t),transparent:!0,depthTest:!1}));return a.renderOrder=50,a}class Lm{cast;star;wheels;floor;unit;root;ticks=[];drives=new Map;acts=new Map;constructor(e,t,n,i,r){this.cast=e;this.star=t;this.wheels=n;this.floor=i;this.unit=r;this.root=e.place}get hero(){return this.cast.figures[this.star]}each(e){this.ticks.push(e)}tick(e,t){for(let n of this.ticks)n(e,t)}put(e,t,n={}){let i=new Il(t,3,n.soft??.3),r=t[0][0],s=e.userData,a=(n.s??1)*this.unit*(this.wheels&&s.walker?1.4:1),o=s.legs??[],l=s.arms??[],c=n.yaw??0,u=null;if(!this.wheels)u=new St(new Bs(1,20),new li({color:1053466,transparent:!0,depthWrite:!1,opacity:.2})),u.renderOrder=-6,this.root.add(u);let f=this.facing(i,t,n.face??1,n.soft??.3);return this.root.add(e),this.each((h,d)=>{let g=h-r,y=n.hard||r<=0?1:g<=0?0:fn(1.12,Qt(g/.3)*1.12)-.12*Qt((g-.3)/.15),m=n.gone===void 0?1:1-G(h,n.gone,n.gone+.35),p=Ua(i.speed(h,0),i.speed(h,1))/this.unit,v=fn(1,p/60),_=n.hop?n.hop*kt(k(h*pe*(n.beat??2)))*(n.beat?1:et(v,.001)):s.walker?4*v*kt(k(h*10)):0;if(e.visible=g>=0||n.hard===!0,e.position.set(i.get(h,0),this.floor+i.get(h,2)+_*this.unit,i.get(h,1)),e.scale.setScalar(et(1e-4,a*d*y*m)),e.rotation.set(0,n.fix||!s.walker?c:f(h)+c,n.tilt?n.tilt(h):0),n.roll)e.rotation.z=-(i.get(h,0)-t[0][1])/n.roll;for(let E of o)E.rotation.z=.6*v*k(h*10+E.userData.phase);let M=s.cheer?.some(([E,A])=>h>E&&h<A);for(let E of l)E.rotation.z=M?pe-.3+.35*k(h*12):-.6*v*k(h*10+(E.userData.side>0?0:pe)),E.rotation.x=M?-.35*E.userData.side:0;if(M)e.position.y+=22*kt(k(h*7))*this.unit;for(let E of s.wings??[])E.rotation.x=-E.userData.side*(i.get(h,2)>12?.6*k(h*18):.9);if(s.head)s.head.rotation.z=.06*k(h*2.3+r);if(s.tail)s.tail.rotation.y=.5*k(h*(v?9:4)+r);if(u){let E=et(0,i.get(h,2))/this.unit;u.position.set(e.position.x,this.floor,i.get(h,1)-3),u.scale.set(et(1e-4,34*a*d*y*m),7*a,1),u.visible=e.visible&&!!s.walker&&E<60}}),e}facing(e,t,n,i,r=[],s=0,a=0){let o=jn((t[t.length-1][0]+2)*Kn)+2,l=new Float32Array(o),c=n<0?pe:0;for(let h=0;h<o;h++){let d=h/Kn,g=e.speed(d,0),y=e.speed(d,1);if(Ua(g,y)>25&&d>a){let m=r.some(([_,M])=>d>=_&&d<=M),p=Fa(-y,g)+s,v=Xs(p-c);c+=m&&kt(v)>pe/2?Xs(v+pe):v}l[h]=c}let u=jn(et(.12,i)*Kn),f=new Float32Array(o);for(let h=0;h<o;h++){let d=0,g=fn(u,h,o-1-h);for(let y=h-g;y<=h+g;y++)d+=l[y];f[h]=d/(2*g+1)}return(h)=>{let d=et(0,fn(o-1.001,h*Kn)),g=jn(d);return B(f[g],f[g+1],d-g)}}drive(e,t={}){let n=t.i??this.star,i=this.cast.figures[n],r=this.cast.homes[n],s=t.s??.5,a=[[0,r.x*s,0],...e],o=new Il(a,2,t.soft??.45),l=[...t.back??[],...Ev(a)],c=this.facing.bind(this),u=Ua(a[1][1]-a[0][1],a[1][2])<420?a[1][0]+.3:0,f=c(o,a,1,.4,l,0,u),h=a[a.length-1][0],d=h-fn(3,(h-a[a.length-2][0])*.7),g=f(d),y=g-(kt(Xs(g))>2.4?Xs(g-pe):Xs(g)),m=(_)=>B(f(_),y,G(_,d,fn(h,d+1.2))),p=jn((a[a.length-1][0]+2)*Kn)+2,v=new Float32Array(p);for(let _=1;_<p;_++){let M=_/Kn,E=Ua(o.get(M,0)-o.get(M-1/Kn,0),o.get(M,1)-o.get(M-1/Kn,1));v[_]=v[_-1]+(o.speed(M,0)*Math.cos(m(M))-o.speed(M,1)*k(m(M))<0?-E:E)}this.drives.set(i,(_,M,E,A)=>{if(t.mood)Object.assign(ft,t.mood(M));let b=t.h?.(M)??0,S=et(0,fn(p-1,M*Kn)),C=Ua(o.speed(M,0),o.speed(M,1));return _.rotation.order="YZX",_.position.set(B(A.x,o.get(M,0),E),B(A.y,b+4+fn(1,C/200)*2.5*kt(k(M*17)),E),o.get(M,1)*E),_.rotation.set((t.roll?.(M)??0)*E,Xs(m(M)+(t.yaw??0))*E,Xs(t.pitch?.(M)??0)*E),_.scale.setScalar(B(1,s,E)),{way:v[jn(S)]/s,job:t.job?.(M)??0}})}go(e,t={}){let n=t.i??this.star,i=this.cast.homes[n],r=e[0][0]>0?[[0,0,0,0],...e]:e,s=new Il(r,3,t.soft??.35),a=t.face??0,o=t.s??.55,l=jn((r[r.length-1][0]+2)*Kn)+2,c=new Float32Array(l),u=0;for(let d=0;d<l;d++){let g=s.speed(d/Kn,0);if(kt(g)>40)u=a?Math.sign(g)===a?0:pe:Math.sign(g)*.65;c[d]=u}let f=9,h=(d)=>{let g=jn(et(0,fn(l-1,d*Kn))),y=0,m=0;for(let p=et(0,g-f);p<=fn(l-1,g+f);p++)y+=c[p],m++;return y/m};this.acts.set(n,(d,g,y)=>{if(t.mood)Object.assign(ft,t.mood(g));let m=fn(1,Ua(s.speed(g,0),s.speed(g,1))/120),p=t.hop?t.hop*kt(k(g*pe*(t.beat??2)))*(t.beat?1:m):0;if(ft.walk===void 0)ft.walk=m;d.position.set(i.x+y*s.get(g,0),i.y+y*(s.get(g,1)+p),y*s.get(g,2)),d.rotation.set((t.lean?.(g)??0)*y,y*(h(g)+(t.turn?.(g)??0)),y*(t.tilt?.(g)??0)),d.scale.setScalar(B(1,o*(t.size?.(g)??1),y*Qt(g/.8+.2)))})}at(e,t,n=0,i=this.star){let r=this.cast.figures[i];return()=>{let s=At(r.rotation.y),a=k(r.rotation.y);return[r.position.x+e*s+n*a,r.position.y+t,r.position.z-e*a+n*s]}}carry(e,t,n,i,r,s={}){let a=this.cast.figures[s.i??this.star],o=this.at(t,n,s.dz,s.i??this.star),l=(s.s??1)*this.unit*(this.wheels&&e.userData.walker?1.4:1);return this.root.add(e),this.each((c,u)=>{e.visible=c>i&&c<r,e.position.set(...o(c)),e.rotation.set(0,a.rotation.y+(s.yaw??0),s.tilt?.(c)??0),e.scale.setScalar(et(1e-4,u*l*G(c,i,i+(i>0?.15:.01))));for(let f of e.userData.legs??[])f.rotation.z=0}),e}act(e,t){this.acts.set(e,t)}twin(e=this.star){let[t]=Da(this.cast,e,1),n=t.group;return this.each(()=>t.pose()),n}cheer(e,t,n){(e.userData.cheer??=[]).push([t,n])}where(e,t){return typeof e==="function"?e(t):e instanceof vn?[e.position.x,e.position.y,e.position.z]:[e[0],e[1]+this.floor,e[2]??0]}say(e,t,n,i,r,s=0){let a=Tv(t),o=r??(e instanceof vn?(e.userData.tall??120)*e.scale.x+12:0);this.root.add(a),this.each((l,c)=>{let[u,f,h]=this.where(e,l),d=e instanceof vn&&r===void 0?(e.userData.tall??120)*this.unit*((e.scale.x||1)/this.unit)+10:o;a.visible=l>n&&l<i,a.position.set(u+s,f+d,h+30),a.rotation.x=this.wheels?-.33*c:0;let g=Te(l,n,i,.25);a.scale.setScalar(et(1e-4,c*175*this.unit*g*(1+.05*k(l*8))))})}swarm(e,t,n){let i=(r)=>new Bt(r);if(e==="smoke")return new qt(this.root,new ci(1,10,7),i({color:n??15659508,specular:0,transparent:!0,opacity:.8}),t);if(e==="bubble")return new qt(this.root,new ci(1,16,12),i({color:12577023,specular:16777215,shininess:120,transparent:!0,opacity:.45,depthWrite:!1}),t);if(e==="drop")return new qt(this.root,new ci(1,8,6),i({color:n??7325951,transparent:!0,opacity:.9}),t);if(e==="snow")return new qt(this.root,new ci(1,8,6),i({color:16777215,emissive:5596791}),t);if(e==="dirt")return new qt(this.root,new or(1),i({specular:0}),t,n?[n]:[9067060,7292199,11039813]);if(e==="leaf")return new qt(this.root,new ci(1,8,6).scale(1,.5,.2),i({specular:0}),t,n?[n]:[3843669,10212140,16757279]);if(e==="corn")return new qt(this.root,new ci(1,8,6),i({}),t,[n??16765471]);if(e==="coin")return new qt(this.root,new Bn(1,1,.25,14),i({shininess:90,emissive:4467968}),t,[16761856]);if(e==="heart")return new qt(this.root,Rl(),i({emissive:2228232}),t,[15020589,16083888,16740241]);if(e==="star")return new qt(this.root,Na(),i({emissive:5587985,shininess:80}),t,n?[n]:[16765471,16773536,16757504]);return new qt(this.root,new $n(1,.55,.08),i({specular:2236962}),t,es)}burst(e,t,n="star",i=26,r=420,s=20,a){let o=this.swarm(n,i,a),l=this.unit,c=!0;this.each((u,f)=>{let h=u-t;if(h<-.1||h>1.8){if(c)for(let m=0;m<i;m++)o.set(m,0,0,0,0);c=!1;return}c=!0;let[d,g,y]=this.where(e,t);for(let m=0;m<i;m++){let p=zt(m)*zn,v=zt(m,1),_=r*l*(.45+.55*zt(m,2)),M=h>0&&h<1.5?1-h/1.5:0;o.set(m,d+At(p)*_*h,g+(.3+v)*_*h-420*l*h*h,y+k(p)*_*h*.7,f*s*l*M,h*4+m,h*5,m)}})}puff(e,t,n,i,r=34,s=220,a=18,o=50){let l=this.swarm("smoke",a,i),c=this.unit;this.each((f,h)=>{for(let d=0;d<a;d++){let g=t+d/a*1.6+1.6*jn((f-t-d/a*1.6)/1.6),y=(f-g)/1.6;if(!(g>=t&&g<n&&y>=0&&y<1)){l.set(d,0,0,0,0);continue}let[p,v,_]=this.where(e,g);l.set(d,p+(zt(d)-.5)*2*o*c*(.4+y),v+s*c*y,_+(zt(d,1)-.5)*o*c,h*r*c*(.4+y)*(1-y*y))}})}fire(e,t,n,i,r=16){let s=new qt(this.root,new Ii(1,2.2,9),new li({transparent:!0,opacity:.92}),r,[16734751,16747039,16765471]),a=this.unit;this.each((o,l)=>{let c=$h(i(o)),[u,f,h]=this.where(e,o);for(let d=0;d<r;d++){let g=d*2.4,y=t*a*Math.sqrt(d/r),m=n*a*(1-.6*d/r)*(.75+.3*k(o*11+d*1.9))*c;s.set(d,u+At(g)*y,f+m*.5,h+k(g)*y*.6+10,l*t*a*.42*c,0,0,.12*k(o*7+d),l*m*.5)}})}jet(e,t,n,i,r="drop",s=13,a=120,o,l=60){let c=this.swarm(r,l,o),f=this.unit;this.each((h,d)=>{for(let g=0;g<l;g++){let y=n+g/l*.8+.8*jn((h-n-g/l*.8)/.8),m=(h-y)/.8;if(!(y>=n&&y<i&&m>=0&&m<1)){c.set(g,0,0,0,0);continue}let p=this.where(e,h),v=this.where(t,h),_=26*f*m;c.set(g,B(p[0],v[0],m)+(zt(g)-.5)*_,B(p[1],v[1],m)+a*f*hr(m),B(p[2],v[2],m)+(zt(g,1)-.5)*_,d*s*f*(.7+.6*m),g,m*6,g)}})}rain(e,t,n,i=80,r=12,s=[0,900,800]){let a=this.swarm(e,i),o=e==="drop"?900:e==="snow"?170:300,l=s[2],c=l/o;this.each((u,f)=>{for(let h=0;h<i;h++){let d=zt(h,4)*c,g=t+d+c*jn((u-t-d)/c),y=(u-g)/c;if(!(g>=t&&g<n&&y>=0&&y<1)){a.set(h,0,0,0,0);continue}a.set(h,s[0]+(zt(h,1)-.5)*2*s[1]+(e==="drop"?0:34*k(u*2+h)),this.floor+l*(1-y),(s[3]??0)+(zt(h,2)-.5)*420,f*r*this.unit,e==="drop"?0:u*3+h,e==="drop"?0:u*2,h*(e==="drop"?0:1),e==="drop"?f*r*2.6*this.unit:void 0)}})}float(e,t,n,i,r=10,s=22,a=130){let o=this.swarm(t,r),c=this.unit;this.each((u,f)=>{for(let h=0;h<r;h++){let d=n+h/r*1.9+1.9*jn((u-n-h/r*1.9)/1.9),g=(u-d)/1.9;if(!(d>=n&&d<i&&g>=0&&g<1)){o.set(h,0,0,0,0);continue}let[y,m,p]=this.where(e,u);o.set(h,y+((zt(h)-.5)*120+20*k(g*7+h))*c,m+(a+230*g)*c,p+40,f*s*c*fn(1,g*6)*(1-G(g,.75,1)),0,.6*k(g*6+h),.2*k(g*5+h))}})}night(e,t,n=.72){let i=(o,l)=>{let c=new St(new Mi(o,l),new li({color:726080,transparent:!0,opacity:0,depthWrite:!1}));return c.renderOrder=-6,this.root.add(c),c},r=[i(14e3,9e3)];if(this.wheels)r[0].position.set(0,0,-2020),r.push(i(9e3,2560)),r[1].rotation.x=-pe/2,r[1].position.set(0,9,-760);else r[0].position.z=-420;let s=this.swarm("star",34,16773536),a=this.cast.sun;this.each((o,l)=>{let c=Te(o,e,t,1.2);for(let u of r)u.material.opacity=n*l*c,u.visible=c>.01;for(let u=0;u<s.n;u++)s.set(u,(zt(u)-.5)*(this.wheels?4300:1900),this.wheels?900+900*zt(u,1):60+560*zt(u,1),this.wheels?-1950:-330,l*c*(this.wheels?26:13)*(.7+.5*k(o*3+u*2)),0,0,u);if(a!==void 0&&a>=0)this.cast.figures[a].position.y-=1300*c*l})}}function Ev(e){let t=[],n=1;for(let i=1;i<e.length;i++){let r=e[i-1],s=e[i],a=s[1]-r[1];if(i===1&&a<0){t.push([r[0]-.4,s[0]+.4]);continue}if(kt(a)<5||kt(s[2]-r[2])>kt(a))continue;if(Math.sign(a)===n)continue;if(kt(a)<520&&kt(s[2]-r[2])<130)t.push([r[0]-.4,s[0]+.4]);else n=Math.sign(a)}return t}function Ha(e,t,n,i){let r=null,s={name:t,long:n,props:(a)=>{let o=r=new Lm(a,e.star,Boolean(e.wheels),e.floor??0,e.unit??1);return i(o),a.place.traverse((l)=>{if(l.frustumCulled=!1,l instanceof St){let c=l.material;l.castShadow=l.receiveShadow=!c.transparent&&!(c instanceof li)}}),(l,c)=>o.tick(l,c)}};if(e.wheels)s.own=(a,o,l,c)=>r.drives.get(a)?.(a,o,l,c)??Av(a,l,c);return s.act=(a)=>r?.acts.get(a),s}var Av=(e,t,n)=>(e.position.set(n.x,n.y,-300*t),e.scale.setScalar(B(1,.5,t)),{way:0,job:0}),hi=(...e)=>(t)=>{for(let[n,i]of e)if(t>n&&t<i+1.3)return t<i?fn(2,t-n):2.7+t-i;return 0},Dl=(e,t)=>(n)=>n>e&&n<t?(n-e)%6:0;var qs=(e)=>({star:e,wheels:!0}),is=(e=16747039)=>dt(e,{hat:"helmet",hatColor:16765471}),rs=(e,t=120,n=80)=>H([[x.ball,e,0,0,0,t,n,t*.7],[x.ball,e,t*.6,-4,0,t*.55,n*.6,t*.5],[x.ball,e,-t*.6,-4,0,t*.6,n*.55,t*.5]]),ti=(e,t,n,i,r,s=0,a=!1)=>(e.root.add(t),e.each((o,l)=>{let c=et(1e-4,l*r(o));t.position.set(n,s,i),t.scale.set(a?l:c,c,a?l:c)}),t),Cv=(e,t,n,i)=>Array.from({length:n},(r,s)=>[e+s%8*75,t+Math.floor(s/8)*80]),ss=(e)=>(t,n,i)=>Ha(e,t,n,i),Nl=ss(qs(1)),jh=ss(qs(2)),Qh=ss(qs(2)),ef=ss(qs(2)),tf=ss(qs(2)),Ul=ss(qs(1)),nf=ss(qs(2)),rf=ss({star:2,floor:-430,unit:1.25}),Fm={bagger:[Nl("Ein Teich für die Enten",16,(e)=>{e.drive([[1,-260,0],[16,-260,0]],{job:Dl(1.2,13.2),yaw:.15});let t=ti(e,$i(190),270,10,(i)=>G(i,3,12));t.position.y=0;for(let i of[2.8,8.8])e.burst([270,40,40],i,"dirt",24,430,18);e.jet([270,620,0],[270,20,0],10,13,"drop",12,0);let n=e.put(Ee("duck"),[[11,1e3,120],[13.6,330,40,8]],{s:1.5,face:-1});for(let i=0;i<3;i++)e.put(Ee("duck"),[[11.4+i*.3,1050+i*60,130],[14+i*.3,400+i*50,60,8]],{s:.8,face:-1});e.say(n,"?",11.4,12.8),e.say(n,"heart",13.8,16),e.burst([330,30,60],13.6,"drop",20,300,12)}),Nl("Der Hund sucht seinen Knochen",15,(e)=>{e.drive([[4,Rv,0],[6,-250,0],[15,-250,0]],{job:Dl(6,12),yaw:.12});let t=e.put(Ee("dog"),[[0,900,80],[2,330,90],[3,230,90],[4,380,90],[6,560,60],[11,560,60],[12.2,330,90],[15,330,90]],{s:1.3,face:-1}),n=H([[x.cyl,16775920,0,0,0,9,80,9,0,0,Math.PI/2],...[[-40,9],[-40,-9],[40,9],[40,-9]].map(([i,r])=>[x.ball,16775920,i,r])].map((i)=>i.length===4?[...i,0,13]:i));e.put(n,[[9.3,260,60,20],[10,260,60,360],[10.7,270,60,300],[11.6,290,90,20],[12.4,385,100,60],[15,385,100,60]],{tilt:(i)=>i<11.5?i*7:0,hard:!1}),e.say(t,"?",1.5,4),e.say(t,"sad",4.4,6.5),e.say(t,"heart",12.6,15),e.burst([260,30,40],8.6,"dirt",26,460,18),e.burst([260,380,60],9.9,"star")}),Nl("Ein Baum wird gepflanzt",16,(e)=>{e.drive([[1,-250,0],[8,-250,0],[10,-600,60],[16,-600,60]],{job:Dl(1,7),yaw:.12,back:[[8,10.4]]}),ti(e,rs(7292199,90,14),260,20,(n)=>G(n,3,4.5)*(1-G(n,11,12))),e.burst([260,30,40],2.6,"dirt");let t=e.put(is(),[[6,1e3,60],[9.6,420,50],[16,420,50]],{face:-1});e.put(ts(90),[[6,960,60,40],[9.6,370,50,40],[10.3,260,30,0],[16,260,30]],{gone:13,hard:!0}),ti(e,ts(330,15020589),260,28,(n)=>.27+.73*G(n,13,14.6)).visible=!0,e.each((n)=>{let i=e.root.children.at(-1)}),e.jet((n)=>[t.position.x-20,90,60+0*n],[270,20,40],10.8,12.8,"drop",9,70),e.burst([260,260,40],14.2,"leaf"),e.cheer(t,14,16),e.put(Ee("bird"),[[13.6,-900,0,700],[15.2,230,60,330],[16,230,60,330]],{s:1.4})}),Nl("Der Igel zieht um",14,(e)=>{e.drive([[2.4,-170,0],[4,-170,0],[10,-170,0],[11,-100,0],[14,-100,0]],{job:(i)=>i<5?0:i<7?i-5:i<9?2.8:0,yaw:.1});let t=e.put(Ee("hedgehog"),[[0,330,60],[6,330,60],[9,330,60],[13,590,60]],{s:1.7,gone:12.8,face:-1});e.put(rs(13204271,110,60),[[0,340,0]],{}),e.say(t,"!",2.2,4.4),e.burst([340,40,40],2.6,"leaf");let n=e.put(is(3112416),[[4,-900,160],[6.4,160,170],[9,190,150],[12.4,440,150]]);e.say(n,"heart",6.6,8.6),e.put(H([[x.ball,11887901,0,20,0,110,90,80],[x.ball,3810325,-40,26,60,40,42,22]]),[[8,590,-10]],{}),e.say([610,170,40],"home",9.6,13.5),e.each((i)=>{if(i>12.4)t.position.y=0})})],radlader:[jh("Steine auf der Straße",15,(e)=>{e.drive([[1,Ga(e),0],[3.4,40,0],[5,40,0],[7.4,320,-520],[9,320,-520],[12,800,-200],[15,1500,0]],{job:hi([3.6,8.4])});for(let[n,i]of[370,460,540].entries())e.put(Ba(.75+n*.12),[[0,i,n*40-40]],{gone:3.7});e.burst([400,30,30],3.7,"dirt",24,380,16,9277334),e.carry(Ba(.8),270,200,3.8,9,{s:1}),e.put(rs(9277334,130,90),[[9,620,-640]],{}),e.puff([620,20,-600],8.8,9.8,13222584);let t=e.put(Zs(3112416),[[0,1050,0],[1.5,760,0],[9.5,760,0],[12,-200,60],[14,-1500,60]],{s:1.2,face:-1});e.say(t,"sad",1.8,5,190),e.say(t,"heart",9.4,12,190)}),jh("Ein Hügel zum Rodeln",16,(e)=>{e.drive([[2,-420,120],[4,60,0],[5.4,-260,40],[7.4,60,0],[8.8,-260,40],[10.4,-560,120],[16,-560,120]],{job:hi([1.8,4.2],[5.6,7.6]),back:[[4.2,5.6],[7.6,10.6]]}),ti(e,rs(16777215,260,230),470,-60,(t)=>.25+.4*G(t,4,4.8)+.35*G(t,7.4,8.2)),e.puff([400,60,0],3.9,4.8,16777215),e.puff([400,100,0],7.3,8.2,16777215),e.rain("snow",0,16,90,9);for(let t=0;t<3;t++){let n=9.4+t*1.3,i=Xe(t);e.put(i,[[n-1.2,1e3,-20],[n,640,-40,30],[n+1,480,0,215],[n+1.5,470,40,215],[n+2.5,190-t*60,160,0],[16,190-t*60,160]],{face:-1,soft:.15}),e.cheer(i,n+1.6,16)}}),jh("Sand für den Spielplatz",15,(e)=>{e.drive([[.6,Ga(e),0],[3.2,60,0],[6,60,0],[7.6,-420,60],[15,-420,60]],{job:hi([.2,3.4]),back:[[6,8]]}),e.put(H([[x.box,12159578,0,12,0,360,24,210],[x.box,15983549,0,16,0,334,24,186]]),[[0,480,30]]),e.carry(rs(15782538,80,46),255,250,.4,3.6,{s:.9}),e.jet((i)=>e.at(270,230)(i),[460,30,30],3.2,4.6,"corn",14,20,15782538),ti(e,rs(15782538,130,90),480,10,(i)=>G(i,3.6,5)*(1-.45*G(i,8,10)));let t=e.put(Xe(0),[[5.6,1e3,60],[8,400,100]],{face:-1}),n=e.put(Xe(4),[[6,1050,60],[8.6,590,110]],{face:-1});e.say(t,"heart",8.4,10.4),e.put(Nm(),[[10.4,490,60]],{}),e.burst([490,160,90],10.5,"star"),e.cheer(t,10.6,15),e.cheer(n,10.6,15)})],kipper:[Qh("Schluss mit der Pfütze",14,(e)=>{let t=e.put(Xe(1),[[0,700,80],[1.6,480,80],[4,520,90],[9.6,520,90],[12.4,-300,110],[14,-500,110]],{face:-1});e.put($i(170,9071178),[[0,330,20]],{gone:6}),e.say(t,"sad",1.6,4),e.drive([[1.4,-500,0],[2.4,-500,0],[2.9,-520,0],[4.6,640,-30],[5,640,-30],[9,640,-30],[11,1500,-30]],{job:hi([5,7.6])}),e.jet((n)=>e.at(-320,190)(n),[310,10,20],5.7,7.4,"dirt",16,10),ti(e,rs(11039813,170,26),320,10,(n)=>G(n,6,7.6)),e.puff([320,20,20],6,7.8,14272416),e.cheer(t,8,9.4);for(let n=0;n<4;n++)e.put(Dr([16083888,16765471,15020589,5980100][n],70),[[10+n*.3,230+n*65,-20,14]])}),Qh("Ladung voller Bälle",14,(e)=>{let t=[0,1,2].map((n)=>e.put(Xe(n+2),[[.6+n*.3,1e3,100],[2.8,-700+n*110,120],[14,-700+n*110,120]],{face:1}));e.drive([[1.5,260,0],[3.4,100,0],[9.6,100,0],[12,1500,0]],{job:hi([3.6,6.6]),back:[[1.5,3.8]]}),e.say(t[1],"?",2.6,3.8);for(let n=0;n<16;n++){let i=4.5+n*.12,r=-330-290*zt(n),s=160*zt(n,1)-30;e.put(ns([15020589,16765471,3112416,2332234,16083888][n%5],26),[[i,-190,0,210],[i+.5,-280-60*zt(n),s/2,60],[i+.9,r+60,s,150*zt(n,3)+30],[i+1.4,r,s,26],[14,r-60,s,26]],{roll:26,soft:.1})}for(let[n,i]of t.entries())e.cheer(i,5.4+n*.2,14);e.rain("party",9,14,60,13)}),Qh("Stein für Stein eine Burg",16,(e)=>{e.drive([[1.4,260,0],[3,180,0],[6.4,180,0],[8.4,560,-200],[16,760,-260]],{job:hi([3,5.2]),back:[[1.4,3.3]]}),e.jet((r)=>e.at(-320,200)(r),[-220,20,40],3.8,5.2,"dirt",26,10,10132901,26),ti(e,rs(10132901,120,70),-230,60,(r)=>G(r,4,5.4)*(1-G(r,7.4,11)));let t=e.put(is(),[[5,-1e3,90],[6.8,-420,100],[8,-300,90],[9,-430,110],[10,-300,90],[11,-470,110],[16,-470,130]]);e.put(is(3112416),[[5.4,-1100,60],[7.2,-80,130],[8.4,-240,110],[9.6,-60,120],[16,-40,140]]),e.each(()=>{});let n=Nm();ti(e,n,-250,0,(r)=>2.1*G(r,7.4,11.4)),e.puff([-250,30,40],7.4,11,14277081,44);let i=e.put(dt(5980100,{hat:"crown",hatColor:16761856}),[[11.8,-250,80,0],[16,-250,80,0]],{});e.say(i,"heart",12.4,15.6),e.burst([-250,380,60],11.5,"star",40,560,26),e.cheer(t,12,16)})],mischer:[ef("Eine Rutsche für den Spielplatz",15,(e)=>{e.drive([[1.4,300,0],[3.2,180,0],[7,180,0],[9.4,1500,0]],{back:[[1.4,3.5]]}),e.jet((n)=>e.at(-330,120)(n),[-300,10,30],3.6,6.6,"drop",17,0,12172996),ti(e,H([[x.cyl,12830926,0,6,0,200,14,120]]),-330,20,(n)=>G(n,3.8,6.6),0);let t=e.put(is(),[[2.6,-1e3,120],[4.6,-560,120],[7.2,-480,130],[15,-620,140]]);e.put(Iv(),[[7.8,-330,20,10]],{s:1.25}),e.burst([-330,260,60],7.9,"star");for(let n=0;n<3;n++){let i=8.8+n*1.3,r=Xe(n);e.put(r,[[i-.9,700,90],[i+.6,-210,60,10],[i+1.5,-235,30,200],[i+1.8,-300,30,205],[i+2.6,-505,40,12],[15,-610+n*80,170,0]],{face:-1,soft:.12}),e.cheer(r,i+1.8,i+2.8)}e.cheer(t,12,15)}),ef("Pfoten im Beton",14,(e)=>{e.drive([[1.2,330,0],[2.8,220,0],[5.4,220,0],[6.6,420,0],[14,420,0]],{back:[[1.2,3.1]]}),e.jet((i)=>e.at(-330,120)(i),[-250,10,30],3,5.4,"drop",17,0,12172996),ti(e,H([[x.box,12830926,0,6,0,560,12,230]]),-380,40,(i)=>G(i,3.2,5.4));let t=e.put(Ee("cat"),[[6,100,40],[7,-80,40,0],[10,-640,60,8],[11,-800,60],[14,-800,60]],{s:1.5,face:-1}),n=e.put(is(),[[5,-80,190],[6,-80,190],[10,-420,210],[14,-480,210]],{face:-1});for(let i=0;i<11;i++)e.put(Lv(),[[7.4+i*.25,-120-i*46,30+i%2*34,13]],{s:1.2});e.say(n,"!",7.6,9.4),e.say(t,"?",10.6,12.2),e.say(n,"heart",11.4,14)}),ef("Upps, das ist ja Eis!",14,(e)=>{let t=[0,1,2].map((n)=>e.put(Xe(n),[[.8+n*.4,-1e3,120],[3.4+n*.3,-620+n*105,150],[14,-620+n*105,150]]));e.drive([[1.4,320,0],[3,210,0],[14,210,0]],{back:[[1.4,3.4]]}),e.put(H([[x.cone,15315818,0,95,0,100,190,100,Math.PI],[x.box,9067060,0,20,0,150,40,120]]),[[2,-160,20]]),e.jet((n)=>e.at(-330,120)(n),[-150,200,30],3.8,7.4,"drop",20,40,16361673),[16083888,16774096,10212140].forEach((n,i)=>ti(e,H([[x.ball,n,0,0,0,105-i*20,78-i*10,95-i*20]]),-160,20,(r)=>G(r,4.4+i*.9,5.4+i*.9),215+i*85)),e.say(t[1],"?",3.6,5),e.burst([-160,420,40],7.4,"star"),e.put(ns(15020589,24),[[7.3,-160,40,800],[7.9,-160,40,465]],{soft:.05});for(let n of t)e.cheer(n,7.6,14),e.say(n,"heart",8.4,11);e.rain("party",8,14,70,12)})],walze:[tf("Holperstraße wird glatt",14,(e)=>{e.drive([[1,Ga(e),0],[5.6,560,0],[6.4,560,0],[9,60,-420],[14,60,-420]],{h:(t)=>t>1&&t<5?7*Math.abs(k(t*9)):0,back:[[6.4,9.5]]});for(let t=0;t<9;t++){let n=60+t*80;e.put(Ba(.42),[[0,n,t%3*50-30]],{gone:et(1.4,1+t*.5)}),e.puff([n,6,20],1.4+t*.5,1.9+t*.5,14272416,26,90,6)}ti(e,H([[x.box,5264478,0,3,0,1700,6,240],...Array.from({length:9},(t,n)=>[x.box,16052712,-760+n*190,7,0,90,3,11])]),0,40,(t)=>G(t,5.6,7));for(let t=0;t<3;t++){let n=Xe(t);e.put(Nv(n,t),[[7.6+t*.7,-1e3,60+t*40],[10.4+t*.7,300,60+t*40],[13,1200,60+t*40]],{hard:!1})}}),tf("Pizzateig für die Riesen",15,(e)=>{let t=e.put(dt(16777215,{hat:"cook"}),[[0,700,160],[1.6,560,170],[15,560,170]],{face:-1});ti(e,H([[x.ball,16179891,0,0,0,120,100,110]]),330,30,(n)=>1-G(n,3,4.6)),ti(e,H([[x.cyl,16179891,0,6,0,290,14,200]]),330,40,(n)=>G(n,3,5.4)),e.drive([[1.4,Ga(e),0],[4.4,430,0],[6.4,-480,0],[15,-480,0]],{back:[[4.4,6.8]],h:(n)=>22*Te(n,3,5.4)}),e.say(t,"ok",5.6,7.4),ti(e,H([[x.cyl,14172975,0,12,0,255,8,172]]),330,40,(n)=>G(n,7,8)),e.jet([330,640,40],[330,20,40],8,9.6,"corn",12,0,16770688);for(let n=0;n<9;n++)e.put(H([[x.cyl,n%3?12072234:3843669,0,20,0,n%3?32:18,8,n%3?32:18]]),[[9+n*.12,330+190*Math.cos(n*2.4)*Math.sqrt(n/9),40+130*k(n*2.4)*Math.sqrt(n/9),500],[9.5+n*.12,330+190*Math.cos(n*2.4)*Math.sqrt(n/9),40+130*k(n*2.4)*Math.sqrt(n/9),0]],{soft:.05});for(let n=0;n<4;n++){let i=Xe(n);e.put(i,[[9.6+n*.2,1e3,0],[12,[40,200,620,460][n],[150,230,60,250][n]]],{face:-1}),e.say(i,"food",12.2+n*.2,14.6),e.cheer(i,13,15)}}),tf("Musik wird platt",13,(e)=>{let t=[0,1,2,3,4].map((n)=>{let i=40+n*120;return e.put(H([[x.cyl,[15020589,3112416,2332234,16757279,16083888][n],0,34,0,22,68,22],[x.cyl,14673130,0,69,0,20,4,20]]),[[0,i,40]],{gone:1.7+n*.75,hard:!0}),e.put(H([[x.cyl,[15020589,3112416,2332234,16757279,16083888][n],0,4,0,40,7,40],[x.cyl,14673130,0,8,0,32,3,32]]),[[1.8+n*.75,i,40]]),e.burst([i,40,60],1.8+n*.75,"star",14,330,17),i});e.drive([[.8,Ga(e),0],[5.6,560,0],[6.2,560,0],[8.6,-380,-80],[13,-380,-80]],{back:[[6.2,9]],h:(n)=>t.reduce((i,r,s)=>i+14*Te(n,1.6+s*.75,2.1+s*.75,.2),0)+12*Math.abs(k(n*6))*G(n,9,9.6)});for(let n=0;n<4;n++){let i=Xe(n+1);e.put(i,[[6.6+n*.2,1e3,120],[8.8+n*.1,60+n*170,150]],{face:-1,hop:26,beat:1.9}),e.say(i,"note",9+n*.4,13),e.cheer(i,9.4,13)}})],kran:[rf("Das Haus bekommt ein Dach",15,(e)=>{let t=(s)=>({jib:0,cart:G(s,1,3)-G(s,5.4,7.4),drop:120*G(s,3,4.2)-220*G(s,4.8,5.8)+80*G(s,7.4,8.6)-170*G(s,9.6,10.8)});e.go([[0,0,0],[15,0,0]],{s:.86,mood:t});let n=H([[x.roof,14172975,0,0,0,245,100,130]]);e.root.add(n),e.each((s,a)=>{let[o,l]=sf(e,t,s,1),c=G(s,8.6,9.2);n.visible=s>4.4,n.position.set(B(o,440,c),B(l-215,-222,c),70),n.scale.setScalar(et(1e-4,a*G(s,4.4,4.8)*1.05))});let i=e.put(is(),[[0,-40,60],[4.6,-40,60],[7.4,170,60],[15,170,60]]);e.say(i,"ok",4.2,5.6),e.say(i,"heart",11,13),e.burst([440,230,120],9.2,"star"),e.puff([540,260,60],11,15,16777215,26,200,10,12),[dt(16083888,{dress:!0,hair:15251530}),dt(3112416),Xe(3)].forEach((s,a)=>{e.put(s,[[10+a*.3,-900,60],[13,60-a*110,90]]),e.cheer(s,13.2,15)})}),rf("Die Katze will nicht herunter",14,(e)=>{let t=(r)=>({jib:0,cart:.62*G(r,2.6,5)-.3*G(r,7.2,9),drop:125*G(r,7.6,9.6)-60*G(r,11.4,13)});e.go([[0,0,0],[14,0,0]],{s:.86,mood:t}),e.put(ts(300),[[0,60,-30]]);let n=e.put(Ee("cat"),[[0,60,60,330],[14,60,60,330]],{s:1.25}),i=e.put(dt(16083888,{dress:!0,hair:15251530,big:.85}),[[.4,900,110],[2.4,420,120],[14,420,120]],{face:-1});e.each((r)=>{let[s,a]=sf(e,t,r),o=G(r,5.6,6.4),l=G(r,10,11);n.position.set(B(B(60,s,o),330,l),B(B(-100,a,o)+80*(4*o*(1-o)),-430,l)+280*l*(1-l),B(60,120,l)),n.rotation.y=0}),e.say(n,"sad",1.4,4.4),e.say(i,"!",2.6,4.4),e.say(n,"heart",11.4,14),e.float(i,"heart",11.2,14),e.cheer(i,10.8,14)}),rf("Kran-Karussell",14,(e)=>{let t=(i)=>{let r=2*Math.PI*2*Qt((i-4.8)/5.4);return Math.atan2(k(r),Math.cos(r))},n=(i)=>({cart:.2,jib:t(i),drop:120*G(i,2,3.4)-200*G(i,4,5)+200*G(i,10.2,11.2)});e.go([[0,0,0],[14,0,0]],{s:.86,mood:n}),[0,1,2].forEach((i)=>{let r=e.put(Xe(i),[[.4+i*.3,-900,60],[2.8+i*.2,60+i*80,90],[3.6,200+i*50,80,30]],{gone:3.6});e.say(r,"!",2.2,3.4);let s=Xe(i);e.root.add(s),e.each((a,o)=>{let[l,c]=sf(e,n,a),u=t(a),f=l-e.hero.position.x+(i-1)*58;s.visible=a>3.7&&a<11.5,s.position.set(e.hero.position.x+f*Math.cos(u),c,-f*k(u)),s.rotation.y=u,s.scale.setScalar(o*1.15),(s.userData.arms??[]).forEach((h)=>{h.rotation.z=Math.PI-.3+.35*k(a*12)})}),e.put(Xe(i),[[11.5,300+i*70,100,40],[12.2,260+i*120,120,0],[14,260+i*120,120]],{hop:30,beat:2})}),e.rain("party",5,12,60,11),e.rain("star",11.4,14,24,14)})],traktor:[Ul("Vom Korn zum Brot",18,(e)=>{let t=Cv(-560,-120,32,0);e.drive([[.5,Dm(e),60],[1.6,700,60],[3,760,-160],[6.6,-760,-160],[8,-1300,0],[10,-900,60],[11.6,-460,60],[18,-460,60]],{}),t.forEach(([i,r])=>{let s=3.2+(700-i)/1500*3.7;e.put(H([[x.cyl,14264634,0,40,0,4,80,4],[x.ball,16766822,0,86,0,9,24,9],[x.cyl,14264634,16,36,6,4,72,4],[x.ball,16766822,16,78,6,9,24,9],[x.cyl,14264634,-16,34,3,4,68,4],[x.ball,16766822,-16,74,3,9,24,9]]),[[0,i,r]],{gone:s,tilt:(a)=>.08*k(a*2+i)})}),e.jet((i)=>e.at(-150,150)(i),(i)=>e.at(-330,20)(i),3.2,6.6,"corn",9,60,16766822),[-420,-60,330].forEach((i,r)=>e.put(Cm(),[[4.2+(330-i)/380,i,-80]],{s:1.05}));let n=e.put(dt(3112416,{hat:"straw"}),[[7.6,1e3,120],[9.6,260,130],[18,260,130]],{face:-1});e.put(Ni(16771524,10115630,250,160),[[9.6,560,-120]]),e.puff([625,270,-110],10.4,13,16777215,26,160,10,10),e.say(n,"?",10,11.4),e.put(H([[x.ball,13208127,0,34,0,90,44,48],...[-40,0,40].map((i)=>[x.box,15780234,i,70,10,9,9,50,0,.5,0])]),[[13,420,80],[13.8,340,150,60],[18,340,150,40]],{s:.9}),e.burst([380,90,160],13.2,"star"),e.say(n,"food",13.6,17),[0,1].forEach((i)=>{let r=Xe(i);e.put(r,[[12.4,-1e3,170],[15,40+i*110,180]]),e.cheer(r,15.2,18)})}),Ul("Kuh Frieda ist ausgebüxt",15,(e)=>{let t=Ee("cow");e.put(Am(),[[0,620,-420]],{s:.95}),e.put(t,[[0,420,40],[3.8,420,40],[4.6,420,40],[8,420,40],[12.4,560,-190],[13,600,-250],[15,600,-250]],{face:-1,s:1.05});let n=e.put(dt(15020589,{hat:"straw"}),[[3,-60,170],[4.6,230,170],[5.6,300,120],[8,330,120],[12.6,440,-130],[15,430,-120]],{});e.drive([[1.4,-120,0],[2,-120,0],[15,-120,0]],{}),e.say(t,"food",.6,2.6),e.say(e.at(0,380),"!",1.8,3.6),e.say(n,"?",4.4,6),e.put(H([[x.ball,5747007,0,0,0,26,20,18],[x.ball,3843669,14,9,0,20,18,14]]),[[5.4,335,125,70],[8,365,120,75],[12.4,480,-140,75],[13.4,545,-205,40]],{gone:14}),e.say(t,"heart",6.6,9.2),e.float([600,100,-200],"heart",13,15);for(let i of[0,1])e.put(Pl(3),[[13.4+i*.2,380+i*420,-140]],{})}),Ul("Karotten für die Hasen",16,(e)=>{e.drive([[.6,Dm(e),-40],[2,-900,-60],[3.4,-700,60],[8,900,60],[9.6,1500,0]],{});let t=Array.from({length:9},(n,i)=>-520+i*125);ti(e,H([[x.box,9067060,0,6,0,1200,14,110]]),0,80,(n)=>.02+.98*G(n,.4,1.4)),e.jet((n)=>e.at(-240,90)(n),(n)=>e.at(-330,10)(n),3.6,7.6,"dirt",11,40),e.put(Dv(),[[7.4,-900,40,640],[9,-200,40,640],[11,500,40,640],[12.4,1200,40,640]],{s:1.2}),e.rain("drop",8.6,11.2,70,6,[0,620,600,80]),t.forEach((n,i)=>{let r=9.4+i*.16;e.put(H([[x.cone,16747039,0,6,0,17,60,17,Math.PI],...[-.4,0,.4].map((s)=>[x.ball,3843669,s*34,58,0,6,28,6,0,0,-s])]),i%3===1?[[r,n,80],[13,n,80],[13.4,n+20,120,60],[16,n+20,120,50]]:[[r,n,80]],{})}),[1,4,7].forEach((n,i)=>{let r=e.put(Ee("rabbit"),[[11+i*.3,-1e3+i*900,170],[12.8,t[n]-50,150],[16,t[n]-50,150]],{s:1.4,hop:50});e.say(r,"food",11.4+i*.3,13),e.say(r,"heart",13.6+i*.3,16)})}),Ul("Das Auto steckt im Matsch",14,(e)=>{e.put($i(190,8016435),[[0,560,30]],{});let t=e.put(Zs(16083888),[[0,560,30,-8],[7,560,30,-8],[10,60,60,0],[12,60,60],[14,900,160]],{s:1.2,tilt:(i)=>.1*(1-G(i,7,8))+.05*k(i*25)*Te(i,1,3)});e.burst([480,20,40],1.4,"dirt"),e.burst([480,20,40],2.4,"dirt"),e.say(t,"sad",1.6,4,190),e.drive([[2.6,60,0],[3.6,60,0],[5,90,0],[6.6,90,0],[10,-420,30],[14,-420,30]],{back:[[6.4,10.4]],roll:(i)=>.02*k(i*30)*Te(i,6.6,8)});let n=H([[x.cyl,15320170,0,0,0,4,1,4,0,0,Math.PI/2]]);e.root.add(n),e.each((i,r)=>{let s=e.hero.position.x+215,a=t.position.x-130;n.visible=i>5.6&&i<10.6,n.position.set((s+a)/2,70,35),n.scale.set(et(1,Math.abs(a-s))*r,r,r)}),e.puff((i)=>e.at(-180,10)(i),6.6,9,12159578),e.burst([420,30,40],7.4,"dirt",30),e.say(t,"heart",10.6,13.6,190),e.float(e.at(0,260),"heart",10.8,13)})],muellauto:[nf("Blitzeblanke Straße",15,(e)=>{let t=[-260,40,340].map((i,r)=>{let s=2.6+r*2.6;e.put(Um([2332234,3112416,16757279][r]),[[0,i,150]],{tilt:(a)=>.06*k(a*22)*Te(a,s-.6,s+.4)});for(let a=0;a<3;a++)e.put(H([[x.ball,5989488,0,0,0,24,28,22],[x.cone,5989488,0,30,0,9,18,9]]),[[0,i-60+a*55,190,26],[s+a*.2,i-60+a*55,190,26],[s+.45+a*.2,i-20,60,330],[s+.9+a*.2,i-10,-30,170]],{gone:s+.75+a*.2,soft:.05});return i});e.drive([[1,Ga(e),0],[2.2,t[0]+330,-20],[4.2,t[0]+330,-20],[4.9,t[1]+330,-20],[6.8,t[1]+330,-20],[7.5,t[2]+330,-20],[9.6,t[2]+330,-20],[12,1600,-20]],{job:hi([2,3.6],[4.7,6.2],[7.3,8.9]),back:[[1,2.5]]});let n=e.put(is(),[[1.6,-480,210],[2.6,-360,220],[4.4,-360,220],[5.2,-60,220],[7,-60,220],[7.8,240,220],[15,240,220]]);e.say(n,"ok",10,12),e.burst([40,60,150],10.4,"star",40,620,24);for(let i=0;i<3;i++){let r=Xe(i);e.put(r,[[10.4,-1e3,190],[12.6,-320+i*150,230]]),e.cheer(r,12.6,15)}}),nf("Der verlorene Teddy",15,(e)=>{let t=()=>{let i=Ee("bear");return i.userData.walker=!1,i},n=e.put(dt(16083888,{dress:!0,hair:15251530,big:.85}),[[0,900,160],[2.4,420,170],[8,420,170],[9.6,180,180],[15,180,180]],{face:-1});e.put(Um(2332234),[[0,-330,80]]),e.put(t(),[[0,-330,80,110],[1.6,-330,80,110],[2,-200,50,330],[2.4,-120,0,190]],{s:.5,gone:2.3,soft:.05}),e.drive([[1,240,0],[1.4,210,0],[5,210,0],[15,210,0]],{job:hi([.6,2.4],[5.2,9]),back:[[.4,1.8]]}),e.say(n,"sad",2.4,5),e.say(e.at(60,380),"!",4.2,5.6),e.burst((i)=>e.at(-330,160)(i),6.2,"party",20,300,14),e.put(t(),[[6.4,-120,30,180],[6.9,-200,120,320],[7.5,-240,170,0],[8.4,-240,170,0],[9.6,110,190,0],[10.2,130,190,60],[15,130,190,60]],{s:.62,soft:.1}),e.say(n,"heart",10,14.6),e.float(n,"heart",10,15),e.cheer(n,10.6,15)}),nf("Aus Alt wird Neu",15,(e)=>{e.put(Oa(14674146,2332234,"heart",2332234),[[0,-470,-260]],{s:1.05}),e.drive([[1.2,240,0],[3,150,-60],[7,150,-60],[9.4,900,0],[11,1600,0]],{job:hi([3,6]),back:[[1.2,3.4]]}),e.jet((t)=>e.at(-330,160)(t),[-460,90,-120],3.8,6,"star",15,90,void 0,26);for(let t=0;t<7;t++)e.puff([-560,280,-230],6+t*.01,9,[16777215,13626111][t%2],26,200,3);e.say([-470,330,-120],"star",7,9),[0,1,2].forEach((t)=>{let n=9+t*.7,i=-300+t*230;e.put([Lr(3112416),Pv(),ns(15020589,46)][t],[[n,-470,-110,40],[n+.8,i,60,t===2?180:60],[n+1.4,i,110,t===2?46:0]],{s:t===1?1:1.1}),e.burst([i,90,130],n+1.4,"star",16);let r=Xe(t+1);e.put(r,[[n,1e3,150],[n+2.2,i+90,160]],{face:-1}),e.cheer(r,n+2.3,15)})})]},Rv=-130;function sf(e,t,n,i=0){let r=e.hero.position,s=t(n);return[r.x+.86*(565-380*(s.cart??0)),r.y+.86*(375-(s.drop??0))]}function Dm(e){return e.cast.homes[1].x*.5}function Ga(e){return e.cast.homes[2].x*.5}function Zs(e){let t=H([[x.box,e,0,52,0,230,46,104],[x.ball,e,0,78,0,76,48,50],[x.box,10476789,6,92,0,104,26,84],...[[-68,50],[68,50],[-68,-50],[68,-50]].map(([n,i])=>[x.cyl,2830134,n,28,i,28,18,28,Math.PI/2]),...[[-68,60],[68,60]].map(([n,i])=>[x.cyl,14673130,n,28,i,14,4,14,Math.PI/2]),[x.ball,16774064,114,56,34,9],[x.ball,16774064,114,56,-34,9]]);return t.userData.walker=!0,t.userData.legs=[],t.userData.tall=130,t}function Nm(){return H([[x.box,14927237,0,38,0,120,76,70],...[-62,62].flatMap((e)=>[[x.cyl,14927237,e,54,0,26,108,26],[x.cone,15020589,e,128,0,32,44,32]]),[x.cyl,14927237,0,78,-6,24,90,24],[x.cone,3112416,0,142,-6,30,44,30],[x.box,7031339,0,22,36,30,44,4]])}function Iv(){return H([[x.box,15020589,90,100,0,9,200,9],[x.box,15020589,90,100,44,9,200,9],...[30,65,100,135].map((e)=>[x.box,16777215,90,e,22,6,6,44]),[x.box,16765471,60,164,22,80,9,66],[x.box,3112416,-60,90,22,232,9,60,0,0,.66],[x.box,1925048,-60,98,52,232,22,6,0,0,.66],[x.box,1925048,-60,98,-8,232,22,6,0,0,.66]])}function Pv(){return H([[x.box,15020589,0,150,0,180,10,10],...[-85,85].flatMap((e)=>[[x.box,15020589,e,75,24,9,158,9,.3],[x.box,15020589,e,75,-24,9,158,9,-.3]]),[x.box,16765471,0,40,0,60,7,26],[x.box,14540253,-26,95,0,3,110,3],[x.box,14540253,26,95,0,3,110,3]])}function Um(e){return H([[x.box,e,0,52,0,66,96,60],[x.box,e,0,104,0,76,11,70],[x.cyl,2303533,-26,10,0,10,72,10,Math.PI/2]])}function Lv(){return H([[x.ball,8160139,0,0,0,9,2,8],...[-7,0,7].map((e)=>[x.ball,8160139,-12,0,e,4,2,3.5])])}function Dv(){return H([[x.ball,9082531,0,0,0,90,58,50],[x.ball,9082531,-85,-14,0,62,42,40],[x.ball,9082531,85,-12,0,66,44,40]])}function Nv(e,t){let n=H([[x.box,[15020589,3112416,2332234][t%3],0,16,0,90,6,20],[x.cyl,14673130,42,55,0,3.5,84,3.5],[x.box,2303533,42,96,0,6,6,46],...[-42,42].map((i)=>[x.cyl,2303533,i,11,0,11,7,11,Math.PI/2])]);return e.position.y=18,n.add(e),n.userData.walker=!0,n.userData.tall=130,n}var Ti=(e)=>(t,n,i)=>Ha(e,t,n,i),Yi=(e)=>({star:e,wheels:!0}),Vm={star:4,floor:-560,unit:1.25},Fl=Ti(Yi(2)),af=Ti(Yi(1)),Ol=Ti(Vm),of=Ti(Yi(2)),lf=Ti(Yi(4)),cf=Ti(Yi(2)),uf=Ti(Yi(2)),hf=Ti(Yi(2)),ff=Ti(Yi(2)),df=Ti(Yi(2)),pf=Ti(Yi(4)),mf=Ti(Vm),Bl=Ti(Yi(2)),zl=()=>dt(15020589,{hat:"helmet",hatColor:15020589}),kl=()=>dt(3104696,{hat:"police",hatColor:2311308}),Om=()=>dt(16777215,{hair:2303533}),fr=(e=16083888)=>dt(e,{dress:!0,hair:15251530}),In=(e,t=e.star)=>e.cast.homes[t].x*.5,as=(e,t=0,n=210)=>e.put(H([[x.box,5264478,0,2,0,3400,3,n],...Array.from({length:18},(i,r)=>[x.box,16052712,-1620+r*190,4,0,90,2,10])]),[[0,0,t]]),Va=(e,t=0,n=150)=>e.put(H([[x.box,11050126,0,2,0,3400,3,n+70],...Array.from({length:48},(i,r)=>[x.box,8016435,-1660+r*70,4,0,26,4,n+40]),...[-1,1].map((i)=>[x.box,14673130,0,8,i*n/2,3400,6,9])]),[[0,0,t]]),Hl=(e,t=8176218)=>e.put(H([[x.ball,t,0,-90,0,1300,130,380]]),[[0,0,-60]],{s:.8}),Uv=()=>H([[x.box,12173e3,0,20,0,620,40,150],[x.box,16765471,0,41,66,620,3,12],[x.box,7166541,0,230,-20,460,16,150],[x.cyl,7166541,-190,130,-40,8,190,8],[x.cyl,7166541,190,130,-40,8,190,8]]),Bm=()=>H([[x.cyl,10134445,0,90,0,5,180,5],[x.cyl,2332234,0,196,0,38,6,38,pe/2],[x.cyl,16765471,0,196,4,28,4,28,pe/2],[x.box,9067060,110,36,0,130,9,40],[x.box,9067060,65,18,0,8,36,36],[x.box,9067060,155,18,0,8,36,36]]),Fv=(e,t,n,i,r=99)=>{e.put(H([[x.cyl,5857387,0,80,0,6,160,6],[x.box,2303533,0,200,0,44,110,30]]),[[0,t,n]]),[[16726832,232],[4054106,168]].forEach(([s,a],o)=>{let l=H([[x.ball,s,0,0,0,16]],{emissive:s});e.root.add(l),e.each((c,u)=>{l.position.set(t,a,n+14);let f=(c>i&&c<r)===Boolean(o);l.scale.setScalar(u*(f?1:.35))})})},Ov=()=>H([[x.ball,13215082,0,26,0,30,28,26],[x.cone,13215082,0,58,0,12,20,12],[x.star,16761856,0,26,26,14,14,6]]),zm=()=>H([[x.box,16042404,0,0,0,40,14,5,0,0,.6],[x.box,16042404,0,0,1,40,14,5,0,0,-.6]]);var Bv=(e)=>H([[x.ball,e,0,150,0,95,48,70],[x.ball,16777215,0,140,6,40,50,66],...[-70,0,70].map((t)=>[x.cyl,16777215,t*.6,95,0,1.6,110,1.6,0,0,t/160])]),km=(e=150)=>H([[x.box,16747039,0,e*.42,0,330,16,240,0,0,Fa(e,310)],[x.box,14249232,120,e*.36,0,18,e*.8,200],...[-90,0,90].map((t)=>[x.box,16777215,t,e*.42+t*e/310+9,0,36,3,236,0,0,Fa(e,310)])]),zv=(e,t,n)=>(i)=>{let r=(i-e)/(t-e);return r>0&&r<1?n*4*r*(1-r):0},kv=(e,t,n=.4)=>(i)=>i>e-.35&&i<t?i<e?n*G(i,e-.35,e):B(n,-n,Qt((i-e)/(t-e))):i>=t?-n*(1-G(i,t,t+.2)):0,Wm={feuerwehr:[Fl("Das Haus brennt",16,(e)=>{e.put(Ni(16769704,14172975,330,240),[[0,470,-90]]);let t=(s)=>G(s,.2,1.4)*(1-G(s,6,9.6));e.fire([400,170,60],60,170,t),e.fire([560,260,40],70,200,t),e.puff([500,330,20],.6,7,4869975,60,420,26),e.puff([480,240,40],7.4,11,16777215,60,340,24);let n=e.put(fr(),[[0,330,180],[12.5,330,180],[16,200,190]],{face:-1,s:.9});e.say(n,"fire",.8,3.6),e.cheer(n,10.4,16),e.drive([[1,-1500,0],[1.1,-1500,0],[3.8,-260,0],[16,-260,0]],{job:hi([4,11]),soft:.3}),e.jet((s)=>e.at(60,545)(s),(s)=>[B(400,560,.5+.5*k(s*1.6)),220,60],5.2,9.8,"drop",16,120,void 0,80);let i=e.put(zl(),[[4.4,-40,130],[6,180,170],[16,180,170]]);e.say(i,"ok",10,12);let r=e.put(Ee("cat"),[[10.4,470,60,0],[12,380,200],[16,280,210]],{face:-1,s:1.1});e.say(r,"heart",12.4,15.6)}),Fl("Rettet das Kätzchen",15,(e)=>{e.put(ts(430),[[0,330,-30]]);let t=e.put(Ee("cat"),[[0,300,90,330],[7,300,90,330],[8.4,210,90,330],[9,150,90,330],[11.4,60,120,0],[12.4,190,170,0],[15,190,170]],{s:1.05,face:-1});e.say(t,"sad",.4,3.4),e.say(t,"cat",4.4,6.6);let n=e.put(fr(5980100),[[0,700,160],[1.4,420,170],[12,420,170],[12.8,300,170],[15,300,170]],{face:-1,s:.9});e.say(n,"!",1.4,3.4),e.drive([[2.4,In(e),0],[4.4,60,0],[15,60,0]],{job:hi([4.6,9.4])});let i=e.put(zl(),[[5.6,-150,90,260],[7.2,130,90,400],[8.6,130,90,400],[11,-60,120,60],[11.6,-40,140,0],[15,-40,150]]);e.say(i,"ok",7.4,8.8),e.say(n,"heart",12.6,15),e.float(t,"heart",12.6,15),e.cheer(n,9.4,12)}),Fl("Der Elefant muss duschen",14,(e)=>{let t=Hm(),n=(s)=>s<6;e.put(t,[[0,520,30],[14,520,30]],{face:-1,s:1.1});let i=Array.from({length:12},(s,a)=>{let o=H([[x.ball,7292199,0,0,0,24,18,12]]);return e.root.add(o),e.each((l,c)=>{o.position.set(520+(zt(a)-.5)*250,90+150*zt(a,1),105),o.scale.setScalar(et(1e-4,c*(1-G(l,4.6+a*.2,5.4+a*.2))))}),o});e.say(t,"sad",.6,3),e.drive([[1.6,-340,0],[2.6,-240,0],[14,-240,0]],{job:hi([2,9])}),e.jet((s)=>e.at(60,545)(s),(s)=>[520+90*k(s*2),200,60],3.8,8.4,"drop",17,150,void 0,90),e.float([520,100,90],"bubble",4.4,10,18,34),e.say(t,"note",7,9),e.jet([395,190,100],(s)=>e.at(60,260)(s),9.4,12,"drop",14,220);let r=e.put(zl(),[[3,-30,150],[4.4,180,180],[14,180,180]]);e.say(r,"!",9.6,11),e.say(t,"heart",11.6,14),e.cheer(r,11.4,14)}),Fl("Fest bei der Feuerwehr",14,(e)=>{e.put(Oa(15029052,9186080,"flame",16738847),[[0,420,-300]],{s:1.15}),e.drive([[1,In(e),0],[2.6,-120,0],[14,-120,0]],{job:hi([5.4,12])});let t=[0,1,2,3].map((i)=>e.put(Xe(i),[[1.6+i*.4,1e3,120],[4+i*.3,180+i*110,150],[14,180+i*110,150]],{face:-1}));e.put(Ur(),[[4.6,80,170]],{s:1.2}),e.say(t[0],"food",4.8,6.4);let n=e.put(zl(),[[3,-340,150],[4.4,-30,170],[14,-30,170]]);e.say(n,"star",6.6,8.4),e.jet((i)=>e.at(60,545)(i),[600,40,-40],7,12,"drop",13,420,void 0,80);for(let[i,r]of t.entries())e.cheer(r,7.4,14),e.say(r,"note",9+i*.5,11+i*.5);e.rain("party",8,14,80,13)})],zug:[af("Alle einsteigen!",16,(e)=>{Va(e),e.put(Uv(),[[0,330,-230]]),e.put(Ni(16112032,12076335,230,150),[[0,420,-420]]),e.drive([[1,-1500,0],[1.05,-1500,0],[4.4,120,0],[9,120,0],[12.6,1700,0]],{soft:.3}),e.puff((i)=>e.at(135,350)(i),1.2,12.6,15988215,44,240,20,20),[dt(3112416),fr(),Xe(3),Xe(5)].forEach((i,r)=>{let s=180+r*95;e.put(i,[[0,s,-190,42],[5+r*.4,s,-190,42],[6.2+r*.4,0,-120,60]],{gone:6.1+r*.4}),e.say(i,r?"note":"?",1.4+r*.3,3.4+r*.3)});let t=e.put(dt(2311308,{hat:"police",hatColor:12072234}),[[4.6,560,-190,42],[16,560,-190,42]],{face:-1});e.say(t,"!",7.8,9.2);let n=e.put(fr(16747039),[[9.4,1e3,-190,42],[11,420,-190,42],[16,420,-190,42]],{face:-1});e.say(n,"sad",11.4,13),e.say(t,"ok",13.4,15.6),e.cheer(t,9.2,11)}),af("Eine Kuh auf den Schienen",15,(e)=>{Va(e);let t=e.put(Ee("cow"),[[0,560,0],[9,560,0],[11.4,420,230],[15,420,230]],{face:-1,s:1.1});e.drive([[1,In(e),0],[2.6,120,0],[10.6,120,0],[13.4,1600,0]],{}),e.puff((i)=>e.at(135,350)(i),.4,13.4,15988215,40,240,20,20),e.say(t,"food",.8,2.6),e.say(e.at(-120,360),"!",2.8,4.4),e.say(t,"?",4.4,6);let n=e.put(dt(3104696,{hat:"cap",hatColor:2311308}),[[4.6,0,150],[6.6,360,160],[11,200,220],[15,200,220]]);e.put(H([[x.ball,5747007,0,0,0,34,26,24],...[0,1,2].map((i)=>[x.ball,16765471,i*16-16,20,14,8])]),[[6.8,420,150,80],[9,420,150,80],[11,290,250,60],[15,330,250,30]]),e.say(t,"heart",7,9),e.say(n,"ok",10,12),e.cheer(n,12,15)}),af("Der Zirkus kommt",16,(e)=>{Va(e),e.put(Kh(15020589),[[0,560,-420]],{s:2.1}),e.put(Kh(16765471),[[0,230,-480]],{s:1.4}),e.drive([[.6,-1500,0],[.65,-1500,0],[4.6,-200,0],[16,-200,0]],{soft:.3}),e.puff((r)=>e.at(135,350)(r),.8,6,15988215,40,240,20,20);let t=e.put(Ee("lion"),[[5,-300,130],[7.4,160,170],[16,160,170]]),n=e.put(Hm(),[[5.8,-400,110],[9,430,70],[16,430,70]],{s:.95}),i=e.put(Ee("monkey"),[[6.4,-200,160],[8.6,300,230],[16,300,230]],{hop:30,s:1.2});e.say(t,"note",7.6,9.6),e.put(H([[x.ring,16761856,0,120,0,92,92,60,0,pe/2]]),[[9,0,190]]),e.fire([0,205,190],40,60,(r)=>Te(r,9.2,15),8),e.each((r)=>{if(r>10){let s=Math.min(1,(r-10.4)/1.1),a=Math.min(1,(r-12.6)/1.1);t.position.x=s>0?B(160,-190,Qt(s))+(a>0?350*Qt(a):0):160,t.position.y=210*(et(0,4*s*(1-s))+(a>0?4*a*(1-a):0)),t.rotation.y=a>0?0:pe}}),e.jet((r)=>[n.position.x+125,200,90+0*r],(r)=>[n.position.x+160,320,100+0*r],9.4,13,"star",15,240,void 0,26),[0,1,2].forEach((r)=>{let s=e.put(Xe(r+3),[[9+r*.3,-1e3,240],[11.4+r*.3,-480+r*110,260],[16,-480+r*110,260]]);e.cheer(s,11.8,16)}),e.rain("party",11,16,70,13)})],flugzeug:[Ol("Päckchen vom Himmel",15,(e)=>{Hl(e),e.put(Ni(16769704,14172975,210,140),[[0,-470,-80,40]],{}),e.go([[0,0,0],[3,1700,160,-150],[3.05,-1700,160,-150],[8,1700,160,-150],[15,1700,160,-150]],{s:.42,face:1,soft:.02});let t=[0,1,2].map((n)=>e.put(Xe(n),[[.6+n*.2,-400,60,25],[3,-140+n*190,110,20],[15,-140+n*190,110,20]],{face:1}));e.say(t[1],"?",3,4.6),e.say(t[0],"!",4.4,5.6),t.forEach((n,i)=>{let r=5.1+i*.45,s=-50+i*190;e.put(Lr([15020589,3112416,2332234][i]),[[r,s-60,60,600],[r+4,s,130,24],[15,s,130,24]],{s:.9,tilt:(a)=>.25*k(a*3+i)*(1-G(a,r+3.6,r+4)),gone:11+i*.2}),e.put(Bv([16765471,16083888,5882866][i]),[[r,s-60,60,620],[r+4,s,130,60]],{s:.9,gone:r+4}),e.cheer(n,r+4.2,15),e.put([Ee("bear"),ns(15020589,34),Zs(16765471)][i],[[11.1+i*.2,s+10,150,60],[15,s+10,150,i===1?50:20]],{s:.55}),e.burst([s,70,160],11.1+i*.2),e.say(n,"heart",11.8+i*.3,14.6)})}),Ol("Das Flugzeug malt ein Herz",14,(e)=>{let t=(u)=>{let f=u*2*pe-pe/2*0;return[330*Math.pow(k(f),3)*1.25,270*(.8125*At(f)-.3125*At(2*f)-.125*At(3*f)-.0625*At(4*f))+40]},r=(u)=>{let f=t(et(0,fn(1,(u-2.6)/6.800000000000001))),[h,d]=[e.cast.homes[4].x,e.cast.homes[4].y],g=G(u,.6,2.6),y=G(u,9.4,12);return[B(B(h,f[0],g),1700,y),B(B(d,f[1],g),700,y)]};e.act(4,(u,f,h)=>{let[d,g]=r(f),[y,m]=r(f+.06),p=f>2.6&&f<12?Fa(m-g,y-d):0,v=e.cast.homes[4];u.position.set(B(v.x,d,h),B(v.y,g,h),60*h);let _=G(f,2.3000000000000003,2.8000000000000003)*(1-G(f,11.8,12));u.rotation.set(0,0,h*Math.atan2(k(p),At(p))*_),u.scale.setScalar(B(1,.3,h*G(f,0,1.4)))});let s=90,a=Array.from({length:s},(u,f)=>t(f/s)),o=H([[x.ball,16777215,0,0,0,1]]);a.forEach(([u,f],h)=>{if(h%2)return;let d=H([[x.ball,16748467,0,0,0,30],[x.ball,16757707,18,10,0,22]]);e.root.add(d),e.each((g,y)=>{d.position.set(u,f,-20);let m=2.6+6.800000000000001*h/s+.25;d.scale.setScalar(et(1e-4,y*G(g,m,m+.4)*(1+.12*k(g*4)*G(g,9.4,10.4))))})}),Hl(e,9424491);let l=e.put(fr(),[[1,-900,100,20],[4,-130,120,20],[14,-130,120,20]]),c=e.put(dt(3112416),[[1.4,900,100,20],[4,90,120,20],[14,90,120,20]],{face:-1});e.say(l,"!",5,6.6),e.say(l,"heart",10,13),e.say(c,"heart",10.6,13.6),e.cheer(l,10,14),e.cheer(c,10.4,14)}),Ol("Durch das Gewitter",15,(e)=>{let t=[-620,-200,240,640].map((n,i)=>e.put(Nr(7305864),[[.6+i*.2,n,-160-i*20,640-i%2*90],[6.6,n+60,-160,640-i%2*90],[8.4,n+(i<2?-1200:1200),-160,760]],{s:1.7}));e.rain("drop",1.2,6.8,90,7,[0,850,1e3,60]),e.night(.8,7,.35),[2.6,4.2,5.4].forEach((n,i)=>{let r=H([[x.box,16773754,0,60,0,26,130,8,0,0,.4],[x.box,16773754,-8,-40,0,26,130,8,0,0,-.35],[x.cone,16773754,6,-130,0,22,90,8,pe,0,.4]],{emissive:10061824});e.root.add(r),e.each((s,a)=>{let o=s-n;r.visible=o>0&&o<.35&&k(o*60)>-.4,r.position.set([-420,330,-60][i],200,-80),r.scale.setScalar(a*1.6)})}),e.go([[0,0,0],[2,-60,-40,60],[6.6,40,-60,60],[8.6,0,40,60],[12,160,110,60],[15,220,120,60]],{s:.5,face:1,mood:()=>({}),tilt:(n)=>.22*k(n*5.3)*Te(n,1.4,6.8)+.1*G(n,7,8)*(1-G(n,11,12)),lean:(n)=>.2*k(n*4.1)*Te(n,1.4,6.8)}),e.say(e.at(120,100),"sad",2.2,4.4),e.say(e.at(120,100),"heart",8.6,11.4),[15020589,16747039,16765471,2332234,3112416,5980100].forEach((n,i)=>{let r=H([[x.ring,n,0,0,0,1]]);r.children[0].scale.set(690-i*42,690-i*42,60),e.root.add(r),e.each((s,a)=>{r.position.set(0,-560,-260),r.scale.setScalar(et(1e-4,a*G(s,8+i*.14,9.4+i*.14)))})}),e.rain("star",10,15,24,14)}),Ol("Landung auf der Insel",15,(e)=>{e.put(H([[x.box,4171494,0,-70,0,2600,150,400]]),[[0,0,-60]],{s:.8}),e.put(Ll(),[[0,380,40,10]],{s:2.5});let t=e.put(dt(16747039,{hair:9065008}),[[0,260,140,100],[11,260,140,100]],{face:-1,gone:11.4});e.say(t,"sad",.8,3),e.cheer(t,3,8.6),e.say(t,"!",3.2,5),e.go([[0,0,0],[2.4,1700,180,-200],[2.45,-1700,180,-100],[4.6,-560,100,40],[7.6,-190,-330,100],[11.6,-190,-330,100],[13.4,500,100,60],[15,1700,420,0]],{s:.46,face:1,soft:.02,tilt:(i)=>-.22*Te(i,5,7.6)+.3*G(i,11.8,12.6)}),e.burst([-120,40,160],7.3,"drop",40,520,18),e.puff([-190,10,150],7.2,9,15005183,30,90),e.put(Wv(),[[9,260,160,100],[11,20,170,40]],{face:-1,gone:11}),e.say([80,380,150],"heart",11.6,14.4);let n=e.put(Ee("monkey"),[[11.6,520,120,100],[15,460,140,95]],{face:-1});e.cheer(n,12,15),e.say(n,"heart",12.4,15)})],rennwagen:[of("Schildkröte gewinnt",15,(e)=>{as(e,40,380),e.put(za(2332234,460),[[0,560,40]]);let t=Gl();e.put(t,[[0,-420,180],[1.6,-420,180],[11.6,640,150],[15,680,150]],{s:1.5}),e.say(t,"ok",.4,1.6),e.drive([[1.4,In(e),-40],[3,250,-40],[12.6,250,-40],[13.6,480,-40],[15,500,-40]],{}),e.puff((n)=>e.at(-200,20)(n),1.4,2.8,14540253,36),e.say(e.at(0,250),"zzz",4,10.4),e.say(t,"note",5,8),e.burst([620,160,140],11.5,"star",36,560,24),e.say(e.at(0,250),"!",11.8,13.4),e.put(ka(),[[12.2,640,220,0]],{s:1.3}),[0,1,2].forEach((n)=>{let i=e.put(Xe(n),[[9+n*.2,1e3,-230],[11,300+n*120,-230],[15,300+n*120,-230]],{face:-1});e.cheer(i,11.4,15)}),e.rain("party",11.8,15,60,13,[500,450,800])}),of("Boxenstopp",14,(e)=>{as(e,0,300),e.drive([[1,In(e),0],[2.6,0,0],[8.6,0,0],[10.2,1500,0],[10.25,-1500,0],[12.4,0,0],[14,60,0]],{soft:.02,h:(t)=>26*Te(t,3.6,7.6,.3)}),e.puff((t)=>e.at(-150,20)(t),1.6,3.6,5593955,40),e.say(e.at(0,250),"sad",1.8,3.4),[[-220,150],[-60,180],[150,150],[260,170]].forEach(([t,n],i)=>{let r=e.put(dt([15020589,16765471,3112416,2332234][i],{hat:"helmet",hatColor:16777215}),[[2.4+i*.1,t*2.6,330],[3.6,t,n],[7.6,t,n],[8.6,t*1.6,230],[14,t*1.6,230]],{face:t>0?-1:1});e.burst([t*.8,40,120],4.2+i*.4,"star",12,300,12),e.cheer(r,9,14)}),[-170,190].forEach((t,n)=>{e.put(Gm(),[[4+n,t,130,40],[4.6+n,t*2.2,230,40],[6,t*3,240,40]],{roll:40,gone:6}),e.put(Gm(),[[5+n*.6,t*2.4,230,40],[6+n*.6,t,130,40]],{roll:40,gone:6.4+n*.6})}),e.puff((t)=>e.at(-190,20)(t),8.6,10,15658734,46,140,22),e.rain("party",12,14,60,13)}),of("Siegerehrung",14,(e)=>{as(e,-40,320),e.put(za(15020589,420),[[0,420,-40]]);let t=[2332234,16757279].map((i,r)=>e.put(Zs(i),[[0,-520-r*60,-150+r*190],[1.4,-520-r*60,-150+r*190],[5+r*.5,700,-150+r*190],[7.4,1600,-150+r*190]],{s:1.2}));e.drive([[1.2,In(e),-40],[3,200,-40],[4.4,620,-40],[6.6,130,-330],[7.6,-330,-60],[14,-330,-60]],{}),e.burst([440,200,40],3.7,"party",60,640,18),e.put(Im(),[[7.4,330,-40]],{s:1.2});let n=dt(15020589,{hat:"helmet",hatColor:16777215});e.put(n,[[7.6,-200,110],[9,210,90,0],[9.6,330,-20,145],[14,330,-20,145]]),[0,1].forEach((i)=>e.put(dt([2332234,16757279][i],{hat:"helmet",hatColor:16777215}),[[8+i*.2,900,60],[9.6,200+i*260,-20,95-i*28],[14,200+i*260,-20,95-i*28]],{face:-1})),e.put(ka(),[[10.2,330,40,330],[14,330,40,330]],{s:.9}),e.cheer(n,10.2,14),e.burst([330,400,60],10.3,"star",40,600,24),e.jet([200,230,60],[420,260,60],10.8,12.8,"drop",10,200,16773568),e.rain("party",10.4,14,90,14)})],rennen:[lf("Wer ist zuerst am Ziel?",14,(e)=>{as(e,0,560),e.put(za(15020589,640),[[0,520,0]]),Fv(e,-560,-330,1.6),[[4,-190,[-420,-200,60,420]],[5,0,[-330,-300,140,300]],[6,190,[-440,-120,-40,480]]].forEach(([t,n,i])=>{let r=i;e.drive([[1,r[0],n],[1.7,r[0],n],[3.4,r[1],n],[5.4,r[2],n],[7,r[3],n],[7.8,900+r[3],n],[9,1700,n],[9.05,-1500,n],[11,-300+r[3]*.4,n],[14,-300+r[3]*.4,n]],{i:t,s:.95,soft:.12}),e.puff(e.at(-180,20,0,t),1.7,3,14540253,30)}),[0,1,2,3].forEach((t)=>{let n=e.put(Xe(t),[[.2,-200+t*170,-350]]);e.cheer(n,1.8+t*.3,14)}),e.burst([520,200,60],7.1,"star",40,600,24),e.put(ka(),[[11.4,120,330,0]],{s:1.4}),e.rain("party",11.2,14,80,14)}),lf("Freunde helfen",15,(e)=>{as(e,0,560),e.put(za(2332234,640),[[0,620,0]]),e.drive([[1,-200,0],[2.6,20,0],[8,20,0],[11.4,560,0],[15,620,0]],{i:5,s:.95}),e.puff(e.at(60,60,0,5),2.4,8,4869975,34,220),e.say(e.at(0,170,0,5),"sad",2.8,5),e.burst([20,60,60],2.5,"star",14),e.drive([[1,-200,-190],[3,420,-190],[4.2,420,-190],[6.8,-420,0],[8,-365,0],[11.4,175,0],[15,235,0]],{i:4,s:.95,back:[[3.8,7.4]]}),e.drive([[1,-300,190],[3.2,300,190],[4.6,300,190],[8,300,190],[11.4,760,190],[15,780,190]],{i:6,s:.95}),e.say(e.at(0,170,0,4),"!",3.2,4.4),e.say(e.at(0,170,0,4),"ok",7.2,8.6),e.say(e.at(0,170,0,5),"heart",10.4,14),e.rain("heart",11,15,30,20),[0,1,2].forEach((t)=>e.cheer(e.put(Xe(t+1),[[.2,-100+t*200,-350]]),10.6,15))}),lf("Eine Entenfamilie quert die Bahn",14,(e)=>{as(e,0,560),[[4,-190,0],[5,0,60],[6,190,-40]].forEach(([n,i,r])=>{e.drive([[1,-420+r,i],[2.8,-230+r,i],[9.6,-230+r,i],[12,1700,i]],{i:n,s:.95}),e.puff(e.at(-150,20,0,n),2.3,3.2,14540253,30),e.say(e.at(0,170,0,n),n===5?"!":"heart",n===5?2.6:5,n===5?4.4:8)});let t=e.put(Ee("duck"),[[0,330,-420],[2,330,-380],[8.6,260,380],[14,240,400]],{s:1.6});for(let n=0;n<4;n++)e.put(Ee("duck"),[[0,330,-480-n*40],[2.4+n*.35,330,-380],[9+n*.35,280,330-n*8],[14,290+n*60,330]],{s:.85,hop:14});e.say(t,"note",4.4,7),e.say(t,"heart",9.4,13),e.rain("star",10,14,24,14)})],polizei:[cf("Haltet den Dieb!",16,(e)=>{e.put(Oa(15852226,9075285,"star",16761856),[[0,500,-330]]);let t=dt(2303533,{mask:!0,hat:"cap"}),n=Ov();e.put(t,[[.4,480,-190],[1.6,420,140],[4,-600,150],[5.6,-860,130],[7,-820,40],[9.4,60,170],[9.8,60,170],[12.4,60,170],[14.2,300,-120],[16,330,-150]],{face:-1}),e.each((s,a)=>{e.root.add(n),n.position.set(t.position.x+(s<9.6?-40:0)*Math.sign(At(t.rotation.y)),s<9.6?110:0,t.position.z+(s<9.6?0:60)),n.scale.setScalar(a*1.2*G(s,.3,.6))}),e.say(t,"!",.8,2),e.drive([[2.4,In(e),0],[4.4,-420,60],[6.4,-900,-200],[8,-500,-120],[9.2,-230,60],[16,-230,60]],{}),e.say(e.at(0,330),"!",2,3.6),e.put(Rm(260),[[7.6,330,150]],{}),e.say(t,"sad",9.8,12);let i=e.put(kl(),[[9.6,-120,180],[10.6,-30,190],[12.4,-30,190],[14.4,190,-60],[16,220,-90]]);e.say(i,"star",10.8,12.6);let r=e.put(fr(),[[11,1e3,200],[13,200,220],[16,200,220]],{face:-1});e.cheer(r,13.2,16),e.say(r,"heart",13.4,16)}),cf("Wo ist Mama?",15,(e)=>{let t=e.put(Xe(3),[[0,280,130],[5.4,280,130],[6.4,130,110]],{gone:6.4,face:-1});e.say(t,"sad",.4,3.6),e.drive([[1.6,In(e)-100,0],[3,-60,0],[7,-60,0],[9.4,1500,-60],[9.45,-1500,-60],[11.4,-260,0],[15,-260,0]],{soft:.02});let n=e.put(kl(),[[3.4,30,120],[4.4,180,150],[5.6,180,150],[6.6,60,110]],{gone:6.6});e.say(n,"?",3.8,5.4),e.say(t,"home",4.4,6),e.put(Ni(13625087,3112416,280,190),[[9.5,460,-160]]);let i=e.put(fr(15020589),[[9.6,460,0],[12.4,300,150],[15,300,150]],{s:1.05,face:-1});e.say(i,"?",9.8,11);let r=e.put(Xe(3),[[11.6,-120,130],[13,210,160],[15,210,160]]);e.say(i,"heart",12.4,15),e.float([260,100,160],"heart",12.8,15,12,26),e.put(kl(),[[11.8,-190,150],[15,-110,170]]),e.cheer(r,13.2,15)}),cf("Schutzmann und Schulkinder",14,(e)=>{as(e,-10,260),e.put(H(Array.from({length:5},(i,r)=>[x.box,16777215,r*34-68,5,0,20,3,250])),[[0,330,-10]]),e.drive([[1,In(e)-100,-10],[2.2,-240,-10],[14,-240,-10]],{});let t=e.put(kl(),[[2.4,-100,120],[4,200,20],[9.6,200,20],[11,60,190],[14,60,190]]),n=e.put(Zs(16757279),[[2,1200,-40],[3.8,700,-40],[9.8,700,-40],[12,-100,40],[14,-1400,60]],{face:-1,s:1.2});e.say(t,"!",3.8,5.4),e.say(n,"ok",4.6,6.6);for(let i=0;i<5;i++){let r=4.8+i*.5,s=e.put(Xe(i),[[.4,260+i*60,-330],[r,300+i*12,-200],[r+3.4,320,230],[r+5,200+i*90,280],[14,200+i*90,280]],{hop:i%2?20:0});e.cheer(s,r+5.2,14)}e.say(t,"heart",11.4,14),e.float(t,"star",11.4,14)})],krankenwagen:[uf("Knie aufgeschlagen",15,(e)=>{let t=dt(2332234,{big:.85}),n=Gv();e.put(n,[[0,900,120,0],[1.6,420,130,0],[15,440,130,0]],{tilt:(r)=>1.4*G(r,1.4,1.8),face:-1}),e.put(t,[[0,890,120,20],[1.6,400,130,60],[2,330,140,0],[15,320,140,0]],{face:-1,tilt:(r)=>1.2*Te(r,1.6,6.6,.3)}),e.burst([400,50,140],1.7,"star",14),e.say(t,"sad",2.2,5.6,130),e.drive([[2.4,-1500,0],[2.45,-1500,0],[4.6,-170,0],[11,-170,0],[13.4,1500,0]],{soft:.25});let i=e.put(Om(),[[5,-20,120],[6.2,230,150],[10.6,230,150],[11.4,60,120]],{gone:11.4});e.put(zm(),[[6.6,300,180,160],[7.4,318,178,62],[15,318,178,40]],{s:.9}),e.burst([318,60,180],7.4,"heart",14,300,16),e.say(t,"ok",7.6,9.4),e.say(i,"heart",8.8,10.6),e.cheer(t,9.4,12.6),e.say(t,"heart",11.4,14.6)}),uf("Ein Baby kommt zur Welt",16,(e)=>{e.put(Ni(16769704,14172975,240,170),[[0,330,-230]],{gone:8});let t=e.put(dt(5980100,{dress:!0,hair:9065008}),[[.4,330,-90],[2,260,110],[5.6,200,110]],{gone:5.6,face:-1}),n=e.put(dt(3112416),[[.8,400,-90],[2,370,120],[5.8,220,110]],{gone:5.8,face:-1});e.say(n,"!",1.4,3.6),e.say(t,"heart",2.6,4.4),e.drive([[1.4,-500,0],[3.4,-100,0],[6,-100,0],[8,1500,-30],[8.05,-1500,-30],[10.4,-330,0],[16,-330,0]],{soft:.02}),e.put(Oa(16777215,10476789,"cross",15020589),[[8.2,380,-280]],{s:1.15}),e.say([380,420,-160],"star",11,12.6);let i=e.put(dt(5980100,{dress:!0,hair:9065008}),[[12.4,370,-120],[14,280,120],[16,280,120]],{face:-1}),r=e.put(dt(3112416),[[12.6,400,-120],[14,420,120],[16,420,120]],{face:-1});e.put(H([[x.ball,16777215,0,0,0,34,20,20],[x.ball,16042404,-26,8,4,15],[x.ball,16083888,6,0,8,26,16,16]]),[[12.7,330,-80,90],[14,245,150,92],[16,245,150,92]],{s:1.2}),e.float([330,120,130],"heart",13.2,16,14,26),e.cheer(r,14,16),e.rain("party",13.6,16,60,12)}),uf("Teddy-Klinik",14,(e)=>{e.drive([[1,In(e),-40],[2.4,-230,-40],[14,-230,-40]],{}),[[Ee("bear"),.95],[Ee("rabbit"),1.7],[Ee("dog"),1.3]].forEach(([i,r],s)=>{let a=160+s*190;e.put(i,[[.6+s*.4,1e3,90],[3.4+s*.3,a,110],[9.6+s*.4,a,110],[13,a+60,170],[14,a+60,170]],{face:-1,s:r,hop:6}),e.say(i,"sick",3+s*.3,5.4+s),e.put(zm(),[[5.6+s*1.1,a-20,170,190],[6.2+s*1.1,a-20,165,90],[9.4,a-20,165,90]],{s:.9,gone:9.4}),e.burst([a,100,160],6.2+s*1.1,"star",16,340,15),e.say(i,"heart",9+s*.4,12)});let n=e.put(Om(),[[2.8,-60,130],[4.6,60,170],[6.2,60,170],[6.8,250,190],[7.4,250,190],[8,430,190],[8.8,430,190],[10.6,40,200],[14,40,200]]);e.cheer(n,11,14),e.say(n,"ok",9.4,11),e.float([350,120,120],"heart",10,14,14)})],bus:[hf("Ausflug in den Zoo",17,(e)=>{e.put(Bm(),[[0,230,-190]],{gone:7.4});let t=[0,1,2,3].map((r)=>e.put(Xe(r),[[.2,260+r*80,120],[3+r*.4,260+r*80,120],[4+r*.4,110,90]],{gone:4+r*.4,face:-1}));e.say(t[1],"?",.6,2.2),e.drive([[1,-420,0],[2.6,-180,0],[5.8,-180,0],[7.8,1500,0],[7.85,-1500,0],[10,-300,0],[17,-300,0]],{soft:.02}),e.put(za(2332234,300,280),[[8,160,-240]],{yaw:pe/2});for(let r=0;r<2;r++)e.put(Pl(5),[[8,240+r*340,-30]]);e.put(Hv(),[[8,330,-170]],{s:1.3,face:-1});let n=e.put(Ee("lion"),[[8,600,-130]],{face:-1}),i=e.put(Ee("monkey"),[[8,480,-110]],{hop:40,beat:1.4,face:-1});e.say(n,"note",11.4,13),e.say(i,"food",13,15),[0,1,2,3].forEach((r)=>{let s=e.put(Xe(r),[[10.6+r*.35,10,90],[12.4+r*.35,190+r*120,90+r%2*40],[17,190+r*120,90+r%2*40]]);e.cheer(s,13+r*.2,17),e.say(s,"heart",13.4+r*.7,15.4+r*.6)})}),hf("Oma schafft es noch",14,(e)=>{e.put(Bm(),[[0,160,-190]]);let t=dt(11897558,{dress:!0,hair:15329774});e.put(t,[[0,1e3,130],[6.4,330,130],[8.4,330,130],[10,100,100]],{face:-1,gone:10}),e.drive([[1,-420,0],[2.4,-230,0],[4,-230,0],[4.8,-130,0],[10.6,-130,0],[14,1600,0]],{}),e.say(t,"!",2.4,4.6),e.say(e.at(130,320),"ok",5.2,7);let n=e.put(Xe(0),[[5.6,100,90],[7,270,140],[8.6,270,140],[10,130,110]],{gone:10});e.put(H([[x.box,12731709,0,26,0,60,44,30],[x.ring,9186080,0,52,0,14]]),[[0,1050,150],[6.4,390,150],[7.6,390,150],[8.4,300,160,20],[10,160,130,20]],{gone:10}),e.say(t,"heart",7.4,9.6),e.float([200,60,120],"heart",8,10.4),e.float(e.at(100,200),"heart",10.6,13.6,14)}),hf("Der singende Bus",13,(e)=>{as(e,0,230),e.drive([[1,In(e),0],[4,160,0],[7,-240,0],[10,160,0],[13,0,0]],{back:[[4,7.4]],h:(n)=>16*kt(k(n*5))*G(n,1,2),pitch:(n)=>.05*k(n*5)*G(n,1,2)});for(let n=0;n<6;n++)e.say(e.at(-200+n*80,330+n%2*50),"note",1.4+n*1.2,4+n*1.5);[[Ee("cat"),-520,1.4],[Ee("dog"),-330,1.3],[Ee("pig"),380,1.1],[Ee("frog"),560,1.8]].forEach(([n,i,r],s)=>{e.put(n,[[2+s*.4,Math.sign(i)*1e3,190],[4.4+s*.3,i,220],[13,i,220]],{face:-Math.sign(i),s:r,hop:34,beat:1.6}),e.say(n,"note",6+s*.8,9+s)}),e.rain("party",6,13,80,13)})],motorrad:[ff("Pizza-Express",15,(e)=>{e.put(Ni(16773328,2332234,250,170),[[0,-500,-260]],{gone:6.6});let t=(i=0)=>H([[x.box,16777215,0,10,0,74,16,74],[x.cyl,15020589,0,19,0,26+i,3,26+i]]);e.put(t(),[[.4,-330,40,130],[1.4,In(e)-130,0,190]],{gone:1.5,soft:.1}),e.carry(t(),-140,180,1.5,9.6),e.say([-470,300,-100],"food",.3,2),e.drive([[1.8,In(e),0],[2.6,In(e),0],[4.4,800,-60],[5.6,1500,-60],[5.65,-1500,-60],[7.8,-180,0],[11.6,-180,0],[14,1500,0]],{soft:.02}),e.puff((i)=>e.at(-200,30)(i),2.6,4.4,14540253,26),e.put(Ni(13625087,14172975,300,200),[[5.7,480,-180]]);let n=[fr(),Xe(2),Xe(3)].map((i,r)=>e.put(i,[[7.6+r*.3,480,-40],[9,210+r*130,130],[15,210+r*130,130]],{face:-1}));e.say(n[1],"food",8,9.6),e.put(t(14),[[9.6,-240,40,190],[10.4,60,130,330],[11,210,170,110],[15,210,170,105]],{soft:.08,s:1.2});for(let i of n)e.cheer(i,11.2,15);e.say(n[0],"heart",11.4,14.4),e.say(e.at(60,420),"ok",11,12.4)}),ff("Sprung über die Schlucht",13,(e)=>{e.put(Pm(330),[[0,180,0]]),e.put(km(150),[[0,-190,0]]),[0,1,2,3].forEach((t)=>{let n=e.put(Xe(t),[[.3,520+t%2*90,130+t*40]],{face:-1});if(e.cheer(n,5.6+t*.1,13),t===1)e.say(n,"?",1.4,3)}),e.drive([[1.2,-640,0],[3,-640,0],[4.3,-330,0],[4.8,-50,0],[5.9,470,-30],[7.4,880,-220],[8.8,420,-330],[10,200,-210],[11.4,400,-60],[13,410,-60]],{soft:.12,back:[[0,1.6]],h:(t)=>t<4.8?150*G(t,4.35,4.85):t<5.9?150*(1-(t-4.8)/1.1)+zv(4.8,5.9,220)(t):0,pitch:kv(4.8,5.9,.45)}),e.puff((t)=>e.at(-180,10)(t),3,4.3,14540253,34),e.burst([470,20,40],5.95,"dirt"),e.burst([200,420,60],5.3,"star",26),e.burst([400,300,60],10.6,"party",50,600,16),e.say(e.at(40,420),"heart",10.8,13)}),ff("Der Hund darf mit",14,(e)=>{let t=e.put(Ee("dog"),[[0,380,90],[4.4,380,90],[5.2,230,60],[5.8,60,20,200]],{face:-1,s:1.05,gone:5.8});e.say(t,"sad",.4,2.8),e.drive([[1,In(e)-80,0],[2.4,40,0],[6.4,40,0],[8.6,900,-300],[10,200,-520],[11.6,-500,-200],[12.6,-200,60],[14,0,60]],{roll:(i)=>.12*k(i*2)*Te(i,6.6,12)}),e.say(e.at(40,420),"?",2.8,4.2),e.say(t,"heart",3.8,5.4);let n=e.carry(Ee("dog"),-150,200,5.9,99,{s:.75});e.say(n,"note",7.4,10,130),e.puff((i)=>e.at(-200,20)(i),6.4,12,15262421,24),e.float(e.at(-60,300),"heart",11.6,14,14),e.put($i(130),[[0,560,-120]]);for(let i=0;i<6;i++)e.put(Dr([16083888,16765471,15020589][i%3]),[[0,-560+i*210,i%2?200:-60]])})],monstertruck:[df("Der Autostapel",13,(e)=>{let t=[15020589,3112416,16757279,2332234].map((n,i)=>{let r=40+i*175,s=4+i*.32,a=Zs(n);return e.root.add(a),a.userData.walker=!1,e.each((o,l)=>{let c=G(o,s,s+.12);a.position.set(r,0,30*(i%2)),a.rotation.y=i%2?pe:0,a.scale.set(l*1.05*(1+.15*c),l*1.05*(1-.62*c),l*1.05*(1+.15*c))}),e.burst([r,70,90],s,"star",14,380,15),r});e.put(km(110),[[0,-290,0]]),e.drive([[1.2,-720,0],[2.6,-720,0],[3.7,-200,0],[5.4,620,0],[6.6,1100,-200],[8.6,300,-430],[10,-620,-90],[11.6,-400,60],[13,-390,60]],{soft:.14,back:[[0,1.6]],h:(n)=>110*G(n,3.4,3.8)*(1-G(n,5.2,5.6))+26*kt(k(n*9.8))*Te(n,3.9,5.3,.1),pitch:(n)=>.3*Te(n,3.2,3.9,.2)+.14*k(n*9.8)*Te(n,3.9,5.3,.1)-.3*Te(n,5.2,5.8,.2)+.45*Te(n,11,12.6,.4)}),e.puff((n)=>e.at(-200,10)(n),2.6,3.6,12159578,44),e.burst([640,20,40],5.6,"dirt",26,460,20),[0,1,2,3].forEach((n)=>e.cheer(e.put(Xe(n),[[.3,-80+n*190,250]]),4+n*.1,13)),e.rain("party",10.6,13,60,13)}),df("Matschbad",14,(e)=>{e.put($i(330,8016435),[[0,180,20]]);let t=[0,1].map((n)=>e.put(Ee("pig"),[[0,60+n*260,60+n*40],[2.6,60+n*260,60+n*40],[3.6,40+n*400,200],[14,40+n*400,210]],{face:n?-1:1,s:1.05}));e.say(t[0],"heart",.6,2.2),e.say(t[1],"!",2.2,3.4),e.drive([[2,-420,0],[3.4,180,0],[4.4,500,-40],[6,700,-240],[8,0,-260],[9.2,-380,-60],[10.4,160,20],[14,160,20]],{}),[3.1,3.7,10,10.5].forEach((n,i)=>e.burst([120+i*40,30,60],n,"dirt",34,620,24,7292199));for(let n=0;n<14;n++){let i=H([[x.ball,7292199,0,0,0,24,18,10]]);e.root.add(i);let r=e.at((zt(n)-.5)*330,110+150*zt(n,1),80);e.each((s,a)=>{i.position.set(...r(s)),i.scale.setScalar(et(1e-4,a*G(s,3.2+n*.1,3.6+n*.1)*(1-G(s,11.6+n*.05,12.4))))})}e.put(Nr(),[[10.6,-900,40,620],[11.6,160,40,620],[14,200,40,620]],{s:1.4}),e.rain("drop",11.4,13.4,70,7,[160,190,600,60]),e.say(t[0],"note",5,7.4),e.say(t[1],"note",7,9.4),e.say(e.at(40,380),"heart",12.6,14)}),df("Rettung auf den Berg",14,(e)=>{e.put(H([[x.ball,9407104,0,0,0,430,300,260],[x.ball,10722706,-210,0,60,260,150,190]]),[[0,430,-160]]);let t=e.put(Ee("sheep"),[[0,440,-20,300],[8,440,-20,300],[8.6,330,10,380]],{face:-1,s:1.15,gone:8.7});e.say(t,"sad",.6,4),e.drive([[2,-430,60],[3.4,-160,60],[4.6,40,70],[7,250,70],[9,250,70],[11.4,-330,100],[14,-330,100]],{back:[[8.8,11.8]],h:(i)=>190*G(i,4.2,6.8)*(1-G(i,9.2,10.8)),pitch:(i)=>.42*Te(i,4,10.6,.8),roll:(i)=>.03*k(i*13)*Te(i,4,7)}),e.puff((i)=>e.at(-200,10)(i),4,7,13219738,36),e.say(e.at(40,390),"!",2,3.4);let n=e.carry(Ee("sheep"),-170,190,8.8,12,{s:.95});e.put(Ee("sheep"),[[12,-430,150,120],[12.6,-120,190,0],[14,-60,200]],{s:1.15}),e.put(Ee("sheep"),[[10.4,900,200],[13,160,210]],{face:-1,s:1.15}),e.float([40,100,200],"heart",12.8,14,14,28)})],gueterzug:[pf("Der verlorene Wagen",15,(e)=>{Va(e,0,90);let t=0,n=4,i=3,r=2,s=1,a=(l,c)=>e.drive(l,{i:c,s:s*.95});a([[1,400,t],[4.4,740,t],[5.6,740,t],[8.2,250,t],[9,250,t],[12,1700,t]],n),a([[1,-20,t],[4.4,320,t],[5.6,320,t],[8.2,-170,t],[9,-170,t],[12,1280,t]],i),a([[1,-480,t],[2.2,-520,t],[8.4,-590,t],[9,-590,t],[12,860,t]],r),e.say(e.at(0,190,0,r),"sad",2.6,5),e.burst([-250,60,60],2,"star",14),e.say(e.at(0,260,0,n),"!",4.6,6),e.burst([-380,60,60],8.3,"star",26),e.say(e.at(0,190,0,r),"heart",8.6,11),e.puff(e.at(75,330,0,n),.4,12,15988215,32,220,18,14);let o=e.put(Ee("dog"),[[2.4,-1e3,170],[4.4,-640,170],[9,-640,170],[15,300,190]],{s:1.2});e.say(o,"note",5.4,7.6),e.say(o,"heart",12.4,15)}),pf("Obst für den Markt",15,(e)=>{Va(e,-60,90),[2,3,4].forEach((i,r)=>e.drive([[1,[-400,0,400][r],-60],[2,[-420,0,420][r],-60],[10,[-420,0,420][r],-60],[13,[-420,0,420][r]+1700,-60]],{i,s:.95})),e.puff(e.at(75,330,0,4),.4,13,15988215,30,200,16,14);let t=H([[x.box,12159578,0,40,0,240,80,80],...[0,1,2,3,4].map((i)=>[x.box,i%2?16777215:15020589,-96+i*48,210,10,48,14,130,.25]),[x.cyl,9067060,-110,120,-30,6,180,6],[x.cyl,9067060,110,120,-30,6,180,6]]);e.put(t,[[.4,60,170]],{});let n=e.put(dt(2332234,{hat:"straw"}),[[2,-700,130],[3.6,-330,90],[9.4,-200,150],[15,-130,180]]);for(let i=0;i<12;i++){let r=4+i*.36,s=[15020589,10212140,16747039,16765471][i%4];e.put(H([[x.ball,s,0,0,0,24],[x.box,7031339,0,26,0,4,12,4]]),[[r,-430+i%3*60,-20,190],[r+.5,-180,80,370],[r+1,-20+i%6*34,180+(i>5?20:0),i>5?128:100],[15,-20+i%6*34,180+(i>5?20:0),i>5?128:100]],{soft:.05})}e.say(n,"ok",8.8,10.4),[0,1,2].forEach((i)=>{let r=e.put(Xe(i+1),[[9+i*.3,1e3,220],[11.4+i*.2,210+i*120,240],[15,210+i*120,240]],{face:-1});e.say(r,"food",11.4+i*.5,14.6),e.cheer(r,12.6,15)})}),pf("Durch den Tunnel",14,(e)=>{Va(e,0,90),e.put(H([[x.ball,8367706,0,0,-40,330,330,250],[x.ball,7315020,210,0,-90,240,220,200],[x.cyl,2303533,-318,100,0,128,30,128,0,0,pe/2],[x.ring,12173e3,-330,100,0,130,130,60,0,pe/2]]),[[0,480,0]]),[2,3,4].forEach((n,i)=>{let r=[-840,-420,0][i];e.drive([[1.6,[-400,0,330][i]-260,0],[2.4,[-400,0,330][i]-300,0],[6.4,700+r,0],[7.4,1100+r,0],[7.45,-2200+r,0],[11.4,200+r,0],[14,260+r,0]],{i:n,s:.95,soft:.02}),e.each((s)=>{let a=e.cast.figures[n];a.visible=!(a.position.x>230&&s<7.45)})}),e.puff(e.at(75,330,0,4),.4,5,15988215,30,200,16,14),e.puff([480,330,60],5,8,15988215,36,240,16);let t=e.put(Ee("rabbit"),[[0,60,200],[5.8,60,200],[6.4,60,200],[14,60,210]],{s:1.7});e.say(t,"?",5.6,8),e.say(t,"!",9,10.6),e.say(t,"heart",11.6,14),e.puff(e.at(75,330,0,4),7.6,14,15988215,30,200,16,14),e.rain("star",11.4,14,24,14)})],hubschrauber:[mf("Rettung vom Meer",15,(e)=>{e.put(H([[x.box,4171494,0,-40,0,2600,230,400]]),[[0,0,-60]],{s:.8});let t=dt(16747039),n=H([[x.ring,15020589,0,0,0,46,46,60,pe/2],[x.ring,16777215,0,1,0,45,45,20,pe/2]]);e.put(n,[[0,240,90,95],[7.4,240,90,95],[9.6,240,90,520]],{tilt:(r)=>.1*k(r*2),gone:9.4,s:1.2}),e.put(t,[[0,240,90,55],[7.4,240,90,55],[9.6,240,90,480]],{face:-1,gone:9.4}),e.say(t,"sad",.8,3.4),e.cheer(t,3.4,6.4),e.go([[1.6,-160,60,0],[4.4,240,170,60],[10,240,170,60],[12.6,-200,60,60],[15,-240,40,60]],{s:.5,face:1,tilt:(r)=>-.12*Te(r,2,4.2)}),Xv(e,[240,90],5,9.6),e.say(e.at(60,130),"heart",10.4,14);let i=Vv();e.put(i,[[.5,-900,120,60],[4,60,130,60],[7,460,130,60],[10,-200,130,60],[15,600,130,60]],{}),e.say(i,"?",10,12),e.burst([240,100,120],7.6,"drop",26,420,14)}),mf("Das Kalb kommt nach Hause",15,(e)=>{Hl(e,9424491),e.put(Ba(3.2,10130827),[[0,520,-80,30]]);let t=Ee("cow"),n=e.put(Ee("cow"),[[0,-470,90,20],[15,-470,90,20]],{s:1.25});e.put(t,[[0,500,20,250],[5.4,500,20,250],[7,500,40,470],[10.4,-220,80,420],[12.2,-220,100,20],[13.4,-300,110,20],[15,-300,110,20]],{face:-1,s:.8}),e.say(t,"sad",.6,3.6),e.say(n,"sad",1.6,4),e.go([[1.4,60,60,0],[3.8,480,330,20],[5.4,480,330,20],[7,480,370,20],[10.4,-240,320,20],[12.4,-240,320,20],[14,160,330,-40],[15,300,330,-60]],{s:.42,face:1});let i=H([[x.ring,16747039,0,0,0,62,62,90,0,pe/2]]);e.root.add(i),e.each((r,s)=>{i.visible=r>5&&r<12.3,i.position.set(t.position.x,t.position.y+55,t.position.z),i.scale.setScalar(s*1)}),Zv(e,t,5,12.3),e.say(n,"heart",12.4,15),e.float([-380,60,110],"heart",12.6,15,14,26)}),mf("Konfetti über der Stadt",14,(e)=>{Hl(e,10134445),[-560,-300,330,580].forEach((n,i)=>e.put(Ni([16769704,13625087,16765144,14217416][i],[14172975,3112416,5980100,2332234][i],170,130+i%2*90),[[0,n,-120,30]]));let t=[0,1,2,3].map((n)=>e.put(Xe(n),[[.6+n*.3,[-560,-300,330,580][n],20,25],[3.4,-220+n*145,110,20],[14,-220+n*145,110,20]]));e.say(t[1],"!",3,4.6),e.go([[2,-400,160,-40],[5,420,230,-40],[8,-420,250,-40],[11,380,230,-40],[14,0,210,-40]],{s:.45,face:1}),e.jet((n)=>e.at(0,-70)(n),(n)=>{let[i]=e.at(0,0)(n);return[i-60,-480,100]},3,12,"star",14,20,void 0,60),e.rain("party",3.6,14,110,11),e.put(Ur(),[[8.6,0,160,15]],{s:1.1}),e.burst([0,90,170],8.7),t.forEach((n,i)=>{e.cheer(n,5+i*.2,14),e.say(n,i%2?"note":"heart",9+i*.4,12)})})],auto:[Bl("Picknick am See",16,(e)=>{e.drive([[1,In(e),0],[3.6,1500,-40],[3.65,-1500,-40],[6,-330,0],[16,-330,0]],{soft:.02}),e.put($i(230),[[3.7,420,-150]]),e.put(ts(330,15020589),[[3.7,90,-260]]),e.put(H([...Array.from({length:16},(n,i)=>[x.box,(i+(i>>2))%2?16777215:15020589,i%4*60-90,4,(i>>2)*42-63,60,4,42])]),[[7.4,180,110]],{s:1.15}),[dt(3112416),fr(),Xe(0),Xe(3)].forEach((n,i)=>{e.put(n,[[6.6+i*.35,-120,110],[8.8+i*.3,[30,340,120,260][i],[90,90,210,210][i]],[16,[30,340,120,260][i],[90,90,210,210][i]]]),e.say(n,i?"food":"heart",9.8+i*.5,12+i*.4)}),e.put(Ur(),[[9.4,180,110]],{s:.75});for(let n=0;n<6;n++){let i=Ee("mouse",5910306);e.put(i,[[11+n*.25,900,220],[13+n*.25,230+n*6,130],[16,760,240+n*4]],{s:.8,face:-1})}e.say([240,130,130],"!",13,14.4);let t=e.put(Ee("duck"),[[3.8,360,-120,8],[9,520,-140,8],[16,380,-110,8]],{s:1.3});e.say(t,"note",6.4,8.4)}),Bl("Autowäsche",14,(e)=>{for(let n=0;n<12;n++){let i=H([[x.ball,8016435,0,0,0,28,20,10]]);e.root.add(i);let r=e.at((zt(n)-.5)*330,90+110*zt(n,1),78);e.each((s,a)=>{i.position.set(...r(s)),i.scale.setScalar(et(1e-4,a*G(s,0,.4)*(1-G(s,4.6+n*.12,5.4+n*.12))))})}e.say(e.at(0,290),"sad",.5,2.2),e.put(H([[x.box,3112416,0,200,-170,90,400,26],[x.box,3112416,0,200,170,90,400,26],[x.box,16765471,0,410,0,110,50,370]]),[[0,330,0]],{});let t=[-1,1].map((n)=>{let i=H(Array.from({length:14},(r,s)=>[x.box,[15020589,5882866,16777215][s%3],34*At(s*.9),150,34*k(s*.9),26,260,9,0,-s*.9]));return e.root.add(i),e.each((r,s)=>{i.position.set(330,0,n*125),i.rotation.y=r*7*Te(r,2.6,8),i.scale.setScalar(s)}),i});e.drive([[2,In(e),0],[4,250,0],[7.4,420,0],[9.4,200,60],[14,120,60]],{back:[[7.4,9.8]]}),e.jet([330,400,0],[330,60,60],3,8,"drop",13,0),e.float([330,60,120],"bubble",3.4,9.6,26,40,40),e.burst(e.at(0,200,60),9.6,"star",40,560,24),e.say(e.at(0,290),"heart",10,13),e.float(e.at(0,120),"star",9.8,14,12,24,100)}),Bl("Die Umzugskiste",14,(e)=>{e.put(Ni(13625087,3112416,280,190),[[4.7,480,-200]]);let t=e.carry(H([[x.box,13208139,0,30,0,120,60,80],[x.box,15020589,-20,84,0,70,50,60],[x.cyl,2332234,40,90,0,20,60,20],[x.ball,3843669,40,136,0,36,30,30],[x.box,16765471,-20,124,0,40,32,40]]),0,208,0,9,{tilt:(r)=>.08*k(r*6)*Te(r,1.4,6.6)});e.drive([[1.2,In(e),0],[4.4,1500,-40],[4.45,-1500,-40],[6.8,-260,0],[14,-260,0]],{soft:.02,h:(r)=>8*kt(k(r*8))*Te(r,1.4,6.6)});let n=[dt(16747039),fr()].map((r,s)=>e.put(r,[[7.2+s*.3,-90,110],[8.8,60+s*80,130],[11,280+s*130,120],[14,280+s*130,120]]));[Yh(),Yh(15020589),ts(110)].forEach((r,s)=>e.put(r,[[8.8+s*.4,-250,0,220],[9.3+s*.4,-20,60,360],[10+s*.4,330+s*110,20,0],[14,330+s*110,20,0]],{soft:.05}));let i=e.put(Xe(4),[[10.6,1e3,200],[12.4,560,190],[14,560,190]],{face:-1});e.put(Ur(),[[12.4,510,200]],{s:.6}),e.say(i,"heart",12.4,14),e.cheer(n[0],12.4,14),e.cheer(n[1],12.4,14),e.say(n[1],"home",11.2,13)}),Bl("Auto fährt ins Weltall",14,(e)=>{e.night(4.4,12.6,.7),e.drive([[2,In(e),0],[2.6,-60,0],[14,40,0]],{h:(i)=>330*G(i,3,5.4)*(1-G(i,11.4,13.4))+18*k(i*2)*Te(i,4,12),pitch:(i)=>.3*Te(i,3,5.6,.8)+.1*k(i*1.6)*Te(i,5,12),roll:(i)=>.1*k(i*1.3)*Te(i,5,12),yaw:0}),e.jet((i)=>e.at(-190,60)(i),(i)=>e.at(-420,-60)(i),2.8,11.6,"star",20,0,16747039,40),e.puff((i)=>e.at(-120,0)(i),2.6,4.2,16777215,60),e.say(e.at(0,290),"!",2,3.2);let t=H([[x.ball,16181168,0,0,0,130],[x.ball,14929806,-40,40,100,26,26,14],[x.ball,14929806,50,-20,100,34,34,14]],{emissive:6707760});e.put(t,[[5,480,-100,560],[12.4,380,-100,580]],{gone:12.4});let n=e.put(Ee("frog",8314986),[[5.6,460,20,690],[12.2,370,20,705]],{s:1.9,face:-1,gone:12.2});e.say(n,"heart",6.6,9),e.say(e.at(0,290),"heart",8.4,10.6),e.rain("star",5,12,40,14,[0,900,1e3,-100])})]};function Hm(){let e=H([[x.ball,10135477,0,150,0,120,92,84],[x.ball,10135477,110,196,0,66,66,60],[x.ball,8688804,92,200,62,16,58,48,0,.4],[x.ball,8688804,92,200,-62,16,58,48,0,-.4],...[0,1,2,3,4,5].map((t)=>[x.ball,10135477,166+t*7,176-t*25+(t>3?(t-3)*14:0),0,21-t*1.6]),[x.ball,16777215,158,214,24,9],[x.ball,2303533,164,214,26,5.5],[x.ball,16777215,158,214,-24,9],[x.ball,2303533,164,214,-26,5.5],[x.cone,16776168,150,154,24,8,36,8,0,0,-2],[x.cone,16776168,150,154,-24,8,36,8,0,0,-2],...[[-62,44],[62,44],[-62,-44],[62,-44]].map(([t,n])=>[x.cyl,9280427,t,42,n,27,86,27])]);return e.userData.walker=!0,e.userData.tall=280,e}function Hv(){let e=H([[x.ball,15909198,0,130,0,62,40,34],[x.cyl,15909198,58,230,0,15,200,15,0,0,-.18],[x.ball,15909198,84,332,0,32,20,20],[x.ball,16769968,108,326,0,16,12,14],...[-9,9].flatMap((t)=>[[x.cyl,9065008,76,358,t,3,26,3],[x.ball,9065008,76,372,t,6],[x.ball,2303533,100,338,t*1.7,5]]),...Array.from({length:12},(t,n)=>[x.ball,11035692,n<7?(n-3)*17:42+(n-7)*7,n<7?130+n%3*14-10:180+(n-7)*32,n<7?32:13,9,9,4]),...[[-34,18],[34,18],[-34,-18],[34,-18]].map(([t,n])=>[x.cyl,15909198,t,50,n,8,104,8])]);return e.userData.tall=390,e.userData.walker=!0,e}function Gl(){let e=H([[x.ball,4169293,0,34,0,58,40,46],[x.cyl,15325600,0,24,0,60,10,48],[x.ball,10212140,70,44,0,21,19,18],[x.ball,2303533,84,50,10,4],[x.ball,2303533,84,50,-10,4],...[[-34,30],[34,30],[-34,-30],[34,-30]].map(([t,n])=>[x.ball,10212140,t,10,n,16,12,12]),...[0,1,2,3,4].map((t)=>[x.ball,2849336,28*At(t*1.257),60,24*k(t*1.257),13,8,12])]);return e.userData.walker=!0,e.userData.tall=90,e}function Gm(){return H([[x.cyl,2303533,0,0,0,40,34,40,pe/2],[x.cyl,14673130,0,0,2,20,34,20,pe/2],[x.box,15020589,0,0,20,34,6,4]])}function Gv(){return H([[x.box,15020589,0,16,0,90,6,20],[x.cyl,14673130,42,55,0,3.5,84,3.5],[x.box,2303533,42,96,0,6,6,46],[x.cyl,2303533,42,11,0,11,7,11,pe/2],[x.cyl,2303533,-42,11,0,11,7,11,pe/2]])}function Vv(){let e=H([[x.cone,5992326,0,40,0,42,90,9,0,0,-.35]]);return e.userData.walker=!0,e.userData.tall=90,e}var Wv=()=>dt(16747039,{hair:9065008});function Xv(e,[t,n],i,r){let s=H([[x.cyl,16777215,0,0,0,4,1,4]]);e.root.add(s),e.each((a,o)=>{let[l,c]=e.at(0,-60)(a),u=B(c,e.floor+150,G(a,i,i+2))+(c-e.floor-150)*G(a,r-2.2,r),f=(c+u)/2;s.visible=a>i&&a<r,s.position.set((l+t)/2,f,n),s.scale.set(o,et(1,c-u)*o,o)})}function Zv(e,t,n,i){let r=H([[x.cyl,16777215,0,0,0,4,1,4]]);e.root.add(r),e.each((s,a)=>{let[o,l,c]=e.at(0,-60)(s),u=t.position.y+100;r.visible=s>n&&s<i,r.position.set((o+t.position.x)/2,(l+u)/2,(c+t.position.z)/2),r.rotation.z=Math.atan2(t.position.x-o,l-u),r.scale.set(a,et(1,Math.hypot(l-u,o-t.position.x))*a,a)})}var kn=(e,t,n=1.5)=>(i,r,s)=>Ha({star:e,floor:t,unit:n},i,r,s),gf=kn(2,-440),xf=kn(1,-500),bf=kn(6,-330),yf=kn(2,-490),_f=kn(1,-470),vf=kn(0,-520),Mf=kn(0,-520),Sf=kn(0,-580),wf=kn(0,-490),Tf=kn(1,-480),Ef=kn(2,-440,1.3),Af=kn(8,-580),Cf=kn(2,-330,1.3),Rf=kn(0,-480),If=kn(1,-490),Pf=kn(1,-530),Lf=kn(0,-560);var Ji=(e,t,n,i,r,s,a)=>(e.root.add(t),e.each((o,l)=>{if(t.position.set(n,e.floor+i,r),t.scale.setScalar(et(1e-4,l*s(o))),a)t.rotation.z=a(o)}),t),qv=(e=15020589)=>H([[x.ball,e,0,0,0,24],[x.box,7031339,0,26,0,4,13,4],[x.ball,5747007,10,29,0,11,5,6]]),Xm=(e=180,t=3119692)=>H(Array.from({length:6},(n,i)=>[x.ball,t,12*k(i*1.4),e*(i+.5)/6,0,13,e/9,6])),Df=(e=16083888)=>H([[x.cyl,e,0,40,0,11,80,11],[x.cyl,e,26,66,0,8,60,8,0,0,-.7],[x.cyl,e,-26,56,0,8,60,8,0,0,.7],[x.ball,e,46,86,0,13],[x.ball,e,-46,76,0,13],[x.ball,e,0,82,0,15]]),$v=()=>{let e=Qn(ei([[x.ball,16233160,0,10,0,74,34,60]]));e.position.set(0,20,-40);let t=H([[x.ball,15899317,0,14,0,78,22,62]]);return t.add(e),t.userData.head=void 0,{o:t,top:e}},Yv=()=>H([[x.ball,15332863,0,0,0,170,150,120],[x.cyl,13822202,0,20,110,58,60,62,pe/2],[x.cyl,2307663,0,18,142,42,6,46,pe/2],...[40,85,120].map((e)=>[x.ring,12902389,0,e,0,167.45*Math.sqrt(1-(e/150)**2),118.2*Math.sqrt(1-(e/150)**2),9,pe/2])]);var Jv=()=>H([[x.ball,12174546,0,0,0,120,30,90],[x.ball,10479871,0,24,0,56,48,48],[x.ball,8314986,0,32,10,26,30,24],[x.ball,2303533,10,38,32,5],[x.ball,2303533,-10,38,32,5],...Array.from({length:8},(e,t)=>[x.ball,[16765471,15020589][t%2],104*At(t*zn/8),-4,78*k(t*zn/8),11])],{emissive:1118481}),Kv=()=>H([[x.ball,14275267,0,-240,0,900,300,300],...[-420,-120,210,480].map((e,t)=>[x.ball,12432804,e,24-kt(e)*.07,180,60+t*8,14,26])]);var qm={schildkroete:[gf("Wettlauf mit dem Hasen",16,(e)=>{e.put(H([[x.box,15020589,0,120,0,9,240,9],...[0,1,2,3,4,5].map((n)=>[x.box,n%2?2303533:16777215,26+n%3*36,212-(n>2?36:0),0,36,36,5])]),[[0,620,-40]]);let t=e.put(Ee("rabbit"),[[0,-560,110],[1.4,-560,110],[3.4,200,110],[13,200,110],[15,420,120]],{s:1.6,hop:60});e.go([[0,-260,0],[1.4,-260,0,40],[12,440,0,40],[16,460,0,40]],{s:.4,face:1}),e.say(t,"note",.3,1.6),e.say(t,"zzz",4.2,11.6),e.each((n)=>{if(n>3.8&&n<12.4)t.rotation.z=1.3*Te(n,3.8,12.4,.4)}),e.say(e.at(120,330),"ok",6,8),e.burst([620,200,60],12,"star",36,420,20),e.say(t,"!",12.6,14),e.put(ka(),[[12.8,470,170,0]],{s:1.1}),e.rain("party",12.4,16,60,9),e.say(e.at(120,330),"heart",13.4,16)}),gf("Die kleinen Schildkröten schlüpfen",15,(e)=>{e.go([[1,-160,0,0],[15,-170,0,0]],{s:.42,face:1,mood:(n)=>({walk:Te(n,.4,1.6)})}),e.put(H([[x.ball,15257493,0,-6,0,190,40,80]]),[[0,330,20]]);let t=e.at(130,280);for(let n=0;n<4;n++){let i=220+n*74,r=4+n*1.1;e.put(H([[x.ball,16775920,0,34,0,26,36,26]]),[[0,i,60,20]],{gone:r,hard:!0,tilt:(a)=>.3*k(a*24)*Te(a,r-1.2,r+.2,.3)}),e.burst([i,60,80],r,"party",12,260,9);let s=e.put(Gl(),[[r,i,70,10],[r+1.4,i,80,0],[11+n*.2,i+20,120],[14,-60+n*110,170],[15,-40+n*110,170]],{s:.5});e.say(s,"heart",r+.5,r+2.2)}e.say(t,"?",2.2,3.8),e.say(t,"heart",8.6,11.4),e.float([330,60,80],"heart",9,13,14)}),gf("Taxi für die Maus",14,(e)=>{e.put($i(330),[[0,60,-30]],{s:1});let t=e.put(Ee("mouse"),[[0,-470,120],[2.6,-470,120]],{s:1.7,gone:3});e.say(t,"sad",.4,2.6),e.go([[0,-260,0,0],[2.8,-260,0,0],[9.6,330,0,0],[14,340,0,0]],{s:.4,face:1});let n=e.carry(Ee("mouse"),-30,262,3,10,{s:1.4});e.say(n,"note",4.6,7.6,160),e.burst([-300,160,60],3,"star",14),e.jet(e.at(-240,40),e.at(-330,20),4,9.4,"drop",8,40,void 0,26);let i=e.put(Ee("mouse"),[[10,330,90,170],[10.8,470,130,0],[14,470,130]],{s:1.7}),r=e.put(Ee("mouse",14268832),[[8.4,900,130],[10.4,570,140],[14,570,140]],{face:-1,s:1.7});e.say(i,"heart",11,14),e.say(r,"heart",11.4,14),e.float([600,40,140],"heart",11.4,14,10)})],pinguin:[xf("Angeln am Eisloch",15,(e)=>{e.go([[1.2,-190,0,0],[15,-190,0,0]],{s:.5}),e.act(2,(i,r,s,a)=>{let o=Math.max(0,Math.min(1,(r-7)/1.4)),l=r>8.4?1:0;i.position.set(B(a.x,B(250,-20,o)-20*l,s*G(r,0,1)),B(a.y,r<7?-900:B(-600,-260,Qt(o))+330*hr(o),s*G(r,0,1)),150*s),i.rotation.z=s*(r<8.4?2*pe*o+.2*k(r*12):.25*k(r*9)*(1-G(r,11,12))),i.scale.setScalar(B(1,et(.01,.75*(1-G(r,12,12.6))),s))}),e.put(H([[x.cyl,16777215,0,3,0,150,6,62],[x.cyl,3112416,0,6,0,126,6,50]]),[[.6,250,60]]);let t=Ji(e,H([[x.cyl,9065008,90,60,0,5,250,5,0,0,-1],[x.cyl,16777215,195,0,0,1.6,270,1.6]]),20,150,120,(i)=>.95*G(i,1.4,1.8)*(1-G(i,8.6,9)),(i)=>-.12*kt(k(i*9))*Te(i,5.2,7.2)+.5*Te(i,7,8.6));e.say(e.at(80,430),"zzz",2.6,4.8),e.say(e.at(80,430),"!",5.2,6.8),e.burst([250,20,90],7,"drop",30,430,13),e.say(e.at(80,430),"food",8.8,11.6),e.say(e.at(80,430),"heart",12.4,15);let n=e.put(Ee("bird"),[[9.4,900,40,500],[11.4,420,90,260],[12,390,100,0],[15,380,100,0]],{s:1.8,face:-1});e.say(n,"?",11.6,13.4)}),xf("Rutschpartie",14,(e)=>{e.act(2,(i,r,s,a)=>{i.position.set(a.x-1100*s,a.y,0)}),e.put(H([[x.ball,15923711,0,0,0,560,330,160]]),[[0,-470,-170]],{s:.86});let t=(i)=>et(0,330*Math.sqrt(et(0,1-((i+470)/640)**2))-20),n=[0,1].map(()=>e.twin());e.act(1,(i,r,s,a)=>{let o=r<3?B(-60,-430,Qt(r/2.8)):B(-430,560,Qt((r-3.4)/2.6)),l=r<6.4?t(o):0,c=Te(r,3.2,7,.4),u=r<7?o:B(560,200,Qt((r-7)/1.6));i.position.set(B(a.x,u,s),B(a.y,-490+l+60*c,s),40*s),i.rotation.set(0,s*.5*(1-c),s*(-1.45*c-.35*c*(1-G(r,5,6)))),i.scale.setScalar(B(1,.42,s))}),n.forEach((i,r)=>{e.root.add(i),e.each((s,a)=>{let o=s-5-r*1.4,l=o<0?-430:B(-430,520-r*150,Qt(o/2.4)),c=Te(o,-.1,3.2,.4);i.visible=o>-1.6,i.position.set(l,-490+(o<3?t(l):0)+45*c,90+r*60),i.rotation.z=-1.7*c,i.scale.setScalar(et(1e-4,a*.3*G(o,-1.6,-1.2)))})}),e.puff(e.at(-80,-20),3.6,6.2,16777215,26,90),e.burst([560,20,80],6,"snow",40,480,16),e.rain("snow",0,14,70,7),e.say(e.at(60,380),"!",2.2,3.3),e.say(e.at(60,380),"heart",8.6,12),e.float([360,60,100],"star",10,14,14)}),xf("Ein Iglu im Schneesturm",15,(e)=>{e.act(2,(n,i,r,s)=>{n.position.set(s.x-1100*r,s.y,0)}),e.rain("snow",0,9.4,150,9),e.go([[1,-330,0,0],[2.6,0,0,60],[4.2,-330,0,20],[5.8,0,0,60],[8,-330,0,0],[15,-330,0,0]],{s:.42});let t=Yv();Ji(e,t,330,0,-20,(n)=>1.2*(.02+.34*G(n,2.4,3)+.64*G(n,5.6,6.6))),[2.6,5.8].forEach((n)=>e.puff([330,40,90],n,n+.9,16777215,40,120));for(let n=0;n<3;n++){let i=Ee(["rabbit","fox","bear"][n]);e.put(i,[[4.6+n*.6,1e3,150],[7.6+n*.7,380,170],[8.8+n*.7,330,60]],{face:-1,s:[1.4,1.1,.95][n],gone:8.7+n*.7}),e.say(i,"sad",5.4+n*.6,7.2+n*.6)}e.say([330,330,60],"heart",11,15),e.say(e.at(60,400),"home",10.6,13),e.float([330,240,80],"heart",11.4,15,14),e.puff([400,220,-20],11,15,16777215,20,160,10,10)})],eule:[bf("Gutenachtgeschichte",15,(e)=>{e.night(0,15,.78),e.go([[1,-260,0,0],[15,-260,0,0]],{s:.42});let t=H([[x.box,15020589,0,0,0,170,9,116],[x.box,16776168,-42,9,0,78,12,106,0,0,.14],[x.box,16776168,42,9,0,78,12,106,0,0,-.14]]);t.rotation.x=.9,e.root.add(t),e.each((i,r)=>{t.position.set(-270,e.floor+70,200),t.scale.setScalar(et(1e-4,r*1.2*G(i,1,1.5)))}),[[Ee("mouse"),1.8],[Ee("rabbit"),1.3],[Ee("hedgehog"),1.5]].forEach(([i,r],s)=>{e.put(i,[[.8+s*.4,1e3,60],[3+s*.4,40+s*190,110],[15,40+s*190,110]],{face:-1,s:r,tilt:(a)=>.5*G(a,11+s*.6,12+s*.6)}),e.say(i,"zzz",11.4+s*.6,15)}),["star","cat","heart"].forEach((i,r)=>e.say(e.at(150+r*60,230+r*60),i,3.6+r*2.2,5.8+r*2.2)),e.say(e.at(120,240),"ok",12.6,14.6),e.rain("star",3.6,10,20,10)}),bf("Das Glühwürmchen hat sich verirrt",15,(e)=>{e.night(0,15,.78);let t=H([[x.ball,16773754,-16,0,0,26,21,21],[x.ball,5916210,14,0,0,18,15,15],[x.ball,16777215,22,6,12,5],[x.ball,14676991,0,20,0,24,7,15,0,0,.5]],{emissive:8944144});e.put(t,[[0,560,160,90],[3,480,160,60],[5,420,160,90],[6.4,280,160,330],[10.6,-330,160,520],[12,-420,160,420],[15,-420,160,420]],{s:1.3}),e.say(t,"sad",.6,3.2,40),e.go([[1.4,0,0,0],[3.6,250,60,60],[6,160,60,60],[10,-330,180,60],[12,-120,60,60],[15,-100,40,60]],{s:.4}),e.say(e.at(100,220),"?",3.6,5.2),e.say(e.at(100,220),"home",5.6,7.4);for(let n=0;n<9;n++){let i=H([[x.ball,16773754,0,0,0,19]],{emissive:10062368});e.root.add(i),e.each((r,s)=>{let a=n*zn/9+r*.9;i.position.set(-420+170*At(a),e.floor+430+110*k(a),120+50*k(a*2)),i.scale.setScalar(et(1e-4,s*G(r,9+n*.12,9.6+n*.12)*(.8+.4*k(r*7+n))))})}e.say(t,"heart",12,15,50),e.float([-420,260,150],"heart",12,15,10)}),bf("Sterne putzen",14,(e)=>{e.night(0,14,.78);let t=[1,2,3,4,5].map((i)=>e.cast.homes[i]);e.act(6,(i,r,s,a)=>{let o=fn(4.999,et(0,(r-1)/2)),l=Math.floor(o),c=Qt((o-l)/.6),u=l?t[l-1]:a,f=t[l],h=G(r,11.2,13),d=B(B(u.x,f.x,c),0,h),g=B(B(u.y,f.y-120,c),-60,h);i.position.set(B(a.x,d,s),B(a.y,g,s),60*s),i.rotation.set(0,s*.3*k(r),s*.1*k(r*6)),i.scale.setScalar(B(1,.3,s*G(r,0,1)))}),t.forEach((i,r)=>{let s=2.4+r*2;e.act(r+1,(a,o,l)=>{let c=G(o,s,s+.6);a.scale.setScalar(1+l*c*(.9+.3*k(o*4+r))),a.rotation.z=l*.5*k(o*1.5+r)}),e.burst([i.x,i.y-e.floor,60],s,"star",20,300,13),e.float([i.x,i.y-e.floor-90,60],"bubble",s-.6,s+.5,8,18,20)});let n=e.put(Ee("mouse"),[[2,900,60],[4.6,520,90],[14,520,90]],{s:1.8,face:-1});e.say(n,"star",6,8.4),e.say(n,"heart",11.6,14),e.rain("star",11.4,14,30,12)})],roboter:[yf("Der Roboter backt einen Kuchen",15,(e)=>{e.go([[1,-330,0,-40],[15,-330,0,-40]],{s:.46}),e.put(H([[x.box,12159578,0,88,0,420,16,120],[x.box,9067060,-180,42,0,18,84,90],[x.box,9067060,180,42,0,18,84,90]]),[[0,280,60]]),e.put(H([[x.ball,10476789,0,40,0,72,52,60],[x.cyl,16777215,0,56,0,74,9,62]]),[[.8,170,90,140]],{gone:8}),[[16775920,2],[15020589,2.7],[16765471,3.4],[9065008,4.1]].forEach(([t,n],i)=>{e.put(H([[x.ball,t,0,0,0,24,30,24]]),[[n,-130,100,330],[n+.5,20,100,520],[n+.9,170,90,240]],{gone:n+.8,soft:.05,tilt:(r)=>r*8}),e.burst([170,220,110],n+.95,i?"party":"snow",14,260,10)}),e.puff([170,240,110],5,8,16777215,34,200),e.say(e.at(160,420),"!",6,7.6),e.put(Ur(),[[8.1,280,90,142]],{s:1.15}),e.burst([280,330,130],8.2,"star",34,420,18),[0,1,2].forEach((t)=>{let n=e.put(Xe(t),[[8.4+t*.3,1e3,180],[10.8+t*.2,110+t*170,200],[15,110+t*170,200]],{face:-1});e.say(n,"food",11+t*.4,13.4),e.cheer(n,13,15)}),e.say(e.at(160,420),"heart",12,15),e.rain("party",11,15,60,9)}),yf("Oh nein, die Batterie ist leer",14,(e)=>{e.act(2,(i,r,s,a)=>{let o=G(r,2.4,3.6)*(1-G(r,9.4,9.8)),l=G(r,9.8,10.2);i.position.set(B(a.x,-200,s),a.y+s*90*l*kt(k(r*5)),0),i.rotation.set(0,s*(l*2*pe*Qt((r-10.4)/1.6)),s*(.22*o+.05*k(r*8)*Te(r,.6,2.6))),i.scale.setScalar(B(1,.52,s))}),e.say(e.at(150,480),"zzz",3.6,6.4);let t=e.put(Xe(0),[[3.4,1e3,120],[6,330,150],[8.6,40,170],[9.4,210,170],[14,210,170]],{face:-1,s:1.15});e.say(t,"?",5.8,7.2);let n=H([[x.cyl,2332234,0,0,0,30,90,30],[x.cyl,16765471,0,38,0,31,18,31],[x.cyl,14673130,0,50,0,12,12,12]]);e.put(n,[[3.4,940,150,120],[6,270,180,120],[8.6,-20,190,130],[9,-110,160,220]],{gone:9.1,s:1}),e.burst([-180,260,160],9.3,"star",40,560,22),e.say(e.at(150,480),"heart",11.8,14),e.cheer(t,9.8,14),e.say(t,"note",10.4,12.4),e.rain("star",9.6,14,24,12)}),yf("Der Roboter gießt die Blumen",14,(e)=>{e.go([[1,-420,0,-40],[3,-420,0,-40],[9,200,0,-40],[14,170,0,-40]],{s:.44});let t=H([[x.cyl,3112416,0,0,0,40,70,40],[x.cyl,3112416,60,16,0,9,90,9,0,0,-.9],[x.ring,1925048,-46,6,0,26,30,26]]);e.carry(t,190,210,1.4,10,{dz:90,s:.8,tilt:()=>-.35}),e.jet(e.at(270,230,90),e.at(330,20,90),2.8,9.4,"drop",8,30,void 0,40);for(let n=0;n<8;n++){let i=-150+n*100,r=3.4+n*.75,s=Dr([16083888,16765471,15020589,5980100,16747039][n%5],120);Ji(e,s,i,0,110,(a)=>.25+1.15*G(a,r,r+.8),(a)=>B(.7,.06*k(a*2+n),G(a,r,r+.8)))}["bird","bird"].forEach((n,i)=>e.put(Ee("bird",[4165608,15020589][i]),[[9+i*.4,-900,60,560],[11.4+i*.3,60+i*300,130,230],[14,120+i*300,130,250]],{s:1.7})),e.say(e.at(150,420),"heart",10.4,14),e.float([250,100,130],"heart",10.6,14,14)})],marienkaefer:[_f("Hilfe, Blattläuse!",14,(e)=>{let t=Dr(16777215,130);Ji(e,t,330,0,0,(i)=>2.4+.5*G(i,9,10),(i)=>B(.35,.04*k(i*2),G(i,7.6,9))),Array.from({length:6},(i,r)=>[300+26*k(r*2),60+r*42]).forEach(([i,r],s)=>{let a=2.8+s*.75,o=H([[x.ball,10212140,0,0,0,17,14,14],[x.ball,2303533,9,5,9,4]]);e.root.add(o),e.each((l,c)=>{let u=G(l,a,a+.8);o.position.set(i-700*u,e.floor+r+260*hr(u),70),o.scale.setScalar(et(1e-4,c*(1+.15*k(l*9+s))*(1-G(l,a+.6,a+.9))))}),e.burst([i,r,90],a,"star",8,240,10)}),e.say([330,380,60],"sad",.4,2.6),e.act(1,(i,r,s,a)=>{let o=fn(5,et(0,(r-2.6)/.75)),l=B(120,60+o*42,1),c=G(r,1,2.6)*(1-G(r,7.8,9.4));i.position.set(B(a.x,B(-260,150,c),s),B(a.y,B(60,e.floor+l+60,c)+10*k(r*18),s),60*s),i.rotation.set(-.4*s,0,s*-.35*c),i.scale.setScalar(B(1,.32,s))}),e.say([330,420,60],"heart",9.6,14),e.float([330,260,60],"heart",9.8,14,14),e.say(e.at(80,170),"ok",9.4,11.4)}),_f("Verstecken spielen",15,(e)=>{let t=[[-480,-20],[20,-30],[470,-20]];t.forEach(([i],r)=>e.put(H([[x.cyl,16775920,0,70,0,26,140,26],[x.ball,[15020589,16747039,5980100][r],0,150,0,110,66,80],...[[-50,180],[10,200],[60,172]].map(([s,a])=>[x.ball,16777215,s,a,52,16,16,9])]),[[0,i,40]],{s:1.1})),[Ee("frog"),Ee("mouse"),Ee("hedgehog")].forEach((i,r)=>{let s=5+r*2.6,a=t[r][0];e.put(i,[[0,a,-40,0],[s,a,-40,0],[s+.5,a+90,120,60],[s+.9,a+100,140,0],[15,a+100,140,0]],{s:1.8,face:-1}),e.say(i,"!",s+.4,s+1.6),e.say(i,"note",13,15)}),e.act(1,(i,r,s,a)=>{let o=r<4?-1:r<6.6?0:r<9.2?1:2,l=o<0?0:Qt((r-4-o*2.6)/1),c=o<0?0:o?t[o-1][0]:0,u=o<0?0:B(c,t[o][0],l);i.position.set(B(a.x,B(u,0,G(r,12,13)),s),B(a.y,60+14*k(r*15),s),60*s),i.rotation.set(-.4*s,0,.1*k(r*3)*s),i.scale.setScalar(B(1,.34,s))}),e.say(e.at(80,170),"?",1.4,3.8),e.say(e.at(80,170),"heart",12.6,15),e.rain("star",12.6,15,24,12)}),_f("Die Raupe wird ein Falter",16,(e)=>{e.put(H([[x.cyl,9067060,0,330,0,14,700,14,0,0,pe/2],[x.ball,5747007,-200,370,0,80,30,24,0,0,.4],[x.ball,5747007,260,366,0,80,30,24,0,0,-.4]]),[[0,330,0]],{s:.75});let t=H([...Array.from({length:5},(r,s)=>[x.ball,s%2?10212140:5747007,-s*34,26+8*(s%2),0,25]),[x.ball,16765471,34,36,0,30],[x.ball,2303533,50,44,16,5],[x.ball,2303533,50,44,-16,5]]);e.put(t,[[0,900,60],[2.6,260,60],[4.4,260,60,330],[5,260,20,330]],{gone:5.2,s:1.1,yaw:pe}),e.say(t,"food",1.4,3,90),e.put(H([[x.ball,14272410,0,0,0,42,78,40],...[-40,-12,16,44].map((r)=>[x.ring,12560499,0,r,0,38-kt(r)*.4,38-kt(r)*.4,22,pe/2])]),[[5.1,260,40,250]],{gone:10.4,tilt:(r)=>.1*k(r*2)+.24*k(r*22)*Te(r,8.8,10.4)}),e.night(6,8.6,.6),e.act(1,(r,s,a,o)=>{r.position.set(B(o.x,-300+50*k(s),a),B(o.y,20+40*k(s*1.7)+10*k(s*18),a),60*a),r.rotation.set(-.4*a,.3*a,-.1*a),r.scale.setScalar(B(1,.32,a))}),e.say(e.at(80,170),"?",5.6,7.4),e.say(e.at(80,170),"!",9,10.4),e.burst([260,260,80],10.4,"star",40,480,20);let n=Qn(ei([[x.ball,5913122,0,0,0,13,60,13],[x.ball,5913122,0,62,0,17]])),i=[1,-1].map((r)=>{let s=Qn(ei([[x.ball,16747039,r*66,34,0,66,52,6],[x.ball,16765471,r*54,-34,0,50,42,6],[x.ball,3112416,r*76,38,5,22,20,5]]));return n.add(s),s});e.root.add(n),e.each((r,s)=>{let a=G(r,11.2,15.5);n.visible=r>10.4,n.position.set(260-560*a,e.floor+330+300*hr(a)*1+20*k(r*5),120),n.scale.setScalar(et(1e-4,s*1.25*G(r,10.4,11))),i.forEach((o,l)=>{o.rotation.y=(l?1:-1)*(.5+.6*k(r*11))})}),e.say(e.at(80,170),"heart",12,16)})],krake:[vf("Der Krake und die Schatztruhe",15,(e)=>{let t=Jh();e.put(t,[[0,380,40]],{s:1.5}),[Xm(),Xm(240,5747007),Df(),Df(16747039)].forEach((i,r)=>e.put(i,[[0,[-640,-560,640,-420][r],[-60,0,-40,60][r]]],{s:1,tilt:(s)=>.1*k(s*1.6+r)})),e.go([[0,0,0,-60],[1,-260,-60,0],[4,-40,-120,40],[10,-40,-120,40],[15,-120,-40,40]],{s:.45,tilt:(i)=>.12*k(i*16)*Te(i,4.4,7)}),e.say(e.at(150,260),"?",1.8,3.6),e.say(e.at(150,260),"!",4.8,6.8),e.burst([380,160,100],7.2,"coin",44,520,20),e.burst([380,160,100],7.3,"star",34,620,24),e.float([380,80,100],"bubble",7,13,18,26);let n=H([[x.cyl,16761856,0,0,0,40,26,40],...Array.from({length:6},(i,r)=>[x.cone,16761856,36*At(r*zn/6),28,36*k(r*zn/6),11,34,11]),[x.ball,15020589,0,2,40,9]]);e.root.add(n),e.each((i,r)=>{let s=Qt((i-8)/1.4),[a,o,l]=e.at(0,235)(i);n.visible=i>7.4,n.position.set(B(380,a,s),B(e.floor+250,o,s)+200*hr(s),B(80,l+20,s)),n.scale.setScalar(r*2)}),e.say(e.at(170,260),"heart",10.4,14.6);for(let i=0;i<5;i++)e.put(Oo([16747039,16765471,5882866][i%3]),[[8+i*.3,1e3,60,200+i*60],[11+i*.3,360+i*60,90,330+i%2*90],[15,200+i*80,90,300+i%2*110]],{s:1,yaw:pe})}),vf("Unterwasser-Orchester",14,(e)=>{e.go([[1,0,-20,-40],[14,0,-20,-40]],{s:.5,tilt:(i)=>.09*k(i*6),size:(i)=>1+.04*k(i*12)});let t=[-330,-200,210,340].map((i,r)=>{e.put(H([[x.cyl,[15020589,3112416,16765471,2332234][r],0,44,0,62,88,62],[x.cyl,16776168,0,90,0,60,6,60]]),[[.4+r*.2,i,110]],{tilt:(s)=>.06*k(s*12+r*1.6)});for(let s=0;s<6;s++)e.burst([i,150,130],2+s*1.5+r*.37,"bubble",7,200,13);return i});[[Oo(16747039),-600,260,1.4],[Gl(),600,0,1.3],[Oo(5980100),560,330,1.3],[Zm(),-560,0,1.3]].forEach(([i,r,s,a],o)=>{e.put(i,[[1.6+o*.6,Math.sign(r)*1100,90,s],[4+o*.5,r,100,s],[14,r,100,s]],{s:a,hop:40,beat:1.9,yaw:o===1?pe:o===2?pe:0}),e.say(i,"note",5+o*.7,8+o*.7,170),e.say(i,"note",9.4+o*.5,12.6,170)});for(let i=0;i<4;i++)e.say(e.at(-200+i*140,280+i%2*60),"note",2.4+i*2,4.8+i*2);e.float([0,60,40],"bubble",1,14,24,24)}),vf("Tinte gegen den Hai",14,(e)=>{let t=[0,1,2].map((i)=>e.put(Oo([16747039,16765471,16083888][i]),[[0,60+i*90,90,160+i%2*80],[2.6,60+i*80,90,160+i%2*80],[4.2,-470+i*70,60,140+i%2*90],[10,-470+i*70,60,140+i%2*90],[13,-100+i*160,110,160+i%2*80],[14,-90+i*160,110,160+i%2*80]],{s:1.1,yaw:0}));e.say(t[1],"!",2.2,3.8,90);let n=jv();e.put(n,[[1.4,1200,20,330],[5,380,40,260],[6.8,330,40,260],[7.2,340,40,260],[9.6,1400,20,420]],{s:.95,yaw:pe,soft:.2}),e.each((i)=>{n.rotation.y=i>7.6?0:pe}),e.go([[1,-330,0,-20],[4.4,-160,-30,40],[14,-170,-30,40]],{s:.46}),e.say(e.at(150,260),"!",4.4,6),e.puff((i)=>[e.hero.position.x+330+0*i,e.floor+220,110],5.8,8.2,2761552,120,60,26,150),e.say(n,"?",6.8,8,190),e.say(e.at(150,260),"ok",8.6,10.4),e.float([-60,200,100],"heart",11.6,14,14),t.forEach((i,r)=>e.say(i,"heart",11+r*.4,14,90)),e.float([0,0,0],"bubble",0,14,20,22,0)})],fisch:[Mf("Perle in der Muschel",14,(e)=>{let{o:t,top:n}=$v();e.put(t,[[0,-330,80]],{s:1.5}),e.each((r)=>{n.rotation.x=-1*Te(r,5,12.6,.8)});let i=H([[x.ball,16776693,0,0,0,30]],{shininess:120,specular:16777215});Ji(e,i,-330,70,100,(r)=>1.3*Te(r,5.2,12.4,.5)),e.go([[0,0,0,0],[1.2,260,40,0],[3.8,20,-90,60],[9,20,-90,60],[11,330,60,60],[14,300,80,60]],{s:.42,face:-1,tilt:(r)=>.14*k(r*10)*Te(r,3.8,5)}),e.say(e.at(-60,150),"?",2.6,4.4),e.burst([-330,160,120],5.6,"star",34,420,18),e.float([-330,60,120],"bubble",5,12.6,20,22),e.say(e.at(-60,150),"star",6.2,8.4),e.say([-330,220,100],"heart",8.4,11),[0,1,2].forEach((r)=>e.put(Df([16083888,16747039,16765471][r]),[[0,[-650,520,640][r],-20+r*20]],{s:1.1})),e.put(Zm(),[[7,1e3,130],[10,130,150],[14,60,150]],{s:1.3})}),Mf("Rettung aus dem Netz",15,(e)=>{let t=H([...Array.from({length:9},(i,r)=>[x.box,8022602,-160+r*40,130,0,4,270,4]),...Array.from({length:7},(i,r)=>[x.box,8022602,0,10+r*42,0,330,4,4]),[x.cyl,8022602,0,560,0,4,620,4]]);e.put(t,[[0,330,90,60],[9,330,90,60],[12,330,90,1100]],{});let n=[0,1,2].map((i)=>e.put(Oo([5882866,16083888,16765471][i]),[[0,250+i*70,60,120+i*60],[7.6,250+i*70,60,120+i*60],[9.4+i*.3,-60-i*150,110,140+i*90],[15,-80-i*150,110,140+i*90]],{s:1.1,hop:0}));e.say(n[1],"sad",.6,3.4,90),e.go([[0,0,0,0],[1.4,-200,60,0],[3.6,130,-60,120],[7.6,130,-60,120],[10,-330,90,60],[15,-330,90,60]],{s:.38,face:-1,tilt:(i)=>.25*k(i*13)*Te(i,4,7.4)}),e.say(e.at(-40,150),"!",2.2,3.8);for(let i=0;i<4;i++)e.burst([210,120+i*40,130],4.4+i*.8,"dirt",10,240,9,8022602);e.burst([250,200,130],7.5,"star",30,460,18),n.forEach((i,r)=>e.say(i,"heart",10+r*.4,14,90)),e.float([-150,160,100],"heart",10.4,15,14),e.float([300,0,60],"bubble",0,9,18,20)}),Mf("Putzerfische",14,(e)=>{let t=H([[x.ball,4158389,0,0,0,330,170,150],[x.ball,14674677,60,-60,0,270,116,140],[x.ball,4158389,-330,70,0,90,40,26,0,0,-.5],[x.ball,4158389,-390,130,0,30,70,90],[x.ball,16777215,210,10,130,22],[x.ball,2303533,218,10,144,13],[x.ball,2303533,280,-46,60,60,5,60]]);e.put(t,[[0,-1500,-120,330],[3.4,-60,-120,330],[10.6,-60,-120,330],[14,160,-120,350]],{s:.86});for(let n=0;n<9;n++){let i=4.4+n*.6,r=H([[x.ball,7319103,0,0,0,30,24,12],[x.ball,5081644,14,10,4,18,14,10]]);e.root.add(r),e.each((s,a)=>{r.position.set(t.position.x-200+n%5*90,t.position.y+60-46*(n%3),80),r.scale.setScalar(et(1e-4,a*(1-G(s,i,i+.5))))}),e.burst([-260+n%5*90,390-46*(n%3),130],i,"bubble",10,220,14)}e.act(0,(n,i,r,s)=>{let a=et(0,(i-4)/.6),o=fn(8,Math.floor(a)),l=fn(8,o+1),c=Qt(a-o),u=(d)=>-230+d%5*90,f=(d)=>-140-46*(d%3),h=G(i,2.4,4)*(1-G(i,10,11.4));n.position.set(B(s.x,B(430,B(u(o),u(l),c)+130,h),r),B(s.y,B(-160,B(f(o),f(l),c),h),r),230*r),n.rotation.y=.2*k(i*3)*r,n.scale.setScalar(B(1,.28,r))}),e.say(t,"sad",2.4,4.2,200),e.say(t,"heart",10.4,13.6,200),e.jet((n)=>[t.position.x+60,t.position.y+140+0*n,-60],(n)=>[t.position.x+60,t.position.y+420+0*n,-60],10.8,13,"drop",13,60)})],schmetterling:[Sf("Tanz der Schmetterlinge",14,(e)=>{let t=(r)=>({wings:.5+.7*k(r*11)});e.act(0,(r,s,a,o)=>{Object.assign(Nf(),t(s));let l=s*1.5,c=G(s,3.4,5),u=B(-200,210*At(l),c),f=B(20,60+170*k(l),c);r.position.set(B(o.x,u,a),B(o.y,f,a),40*a),r.rotation.set(-.35*a,.4*a*k(s),.3*a*At(l)*c),r.scale.setScalar(B(1,.36,a))});let n=e.twin();e.root.add(n),e.each((r,s)=>{let a=r*1.5+pe,o=G(r,3.4,5),l=G(r,1,3.2);n.visible=r>.8,n.position.set(B(B(1100,230,l),210*At(a),o),B(B(300,40,l),60+170*k(a),o),60),n.rotation.set(-.35,.4*k(r+1),.3*At(a)*o),n.scale.setScalar(s*.3)}),e.float((r)=>[0*r,-60,40],"heart",5,12,18,22),e.say([-200,780,60],"heart",2.4,4.2);for(let r=0;r<7;r++)e.put(Dr([16083888,16765471,15020589,5980100][r%4],90+r%3*30),[[.2+r*.1,-640+r*210,60]],{s:1.1,tilt:(s)=>.1*k(s*2+r)});[0,1,2,3].map(()=>e.twin()).forEach((r,s)=>{e.root.add(r),e.each((a,o)=>{let l=a*1.2+s*pe/2;r.visible=a>10,r.position.set(330*At(l)+0,80+230*k(l),90),r.rotation.set(-.35,0,.4*At(l)),r.scale.setScalar(et(1e-4,o*.13*G(a,10+s*.2,10.6+s*.2)))})})}),Sf("Schutz vor dem Regen",14,(e)=>{e.put(H([[x.cyl,16775920,0,110,0,44,220,40],[x.ball,15020589,0,240,0,230,120,130],...[[-120,290],[0,330],[110,296],[-40,262]].map(([n,i])=>[x.ball,16777215,n,i,90,26,26,14])]),[[0,260,-20]],{s:1.15}),e.put(Nr(),[[.6,-900,-60,780],[3,-160,-60,780],[9,260,-60,780],[11.4,1300,-60,800]],{s:1.9}),e.rain("drop",2.4,9.8,110,7,[0,850,1e3,-60]),e.act(0,(n,i,r,s)=>{let a=G(i,2.6,4.6),o=G(i,10.6,12),l=B(B(-260,170,a),-160,o),c=B(B(60,-420,a),120,o);Object.assign(Nf(),{wings:B(.5+.7*k(i*11),1.1+.06*k(i*3),a*(1-o))}),n.position.set(B(s.x,l,r),B(s.y,c,r),130*r),n.rotation.set(-.3*r,.3*r,.1*k(i*5)*r),n.scale.setScalar(B(1,.28,r))}),e.say(e.at(60,130),"!",1.8,3.2),[[Ee("frog"),330,1.5],[Ee("mouse"),440,1.6],[Ee("hedgehog"),60,1.4]].forEach(([n,i,r],s)=>{e.put(n,[[3+s*.6,s===2?-1e3:1e3,90],[5.4+s*.5,i,110],[14,i+(s===2?-170:60),130]],{face:-1,s:r,hop:s?0:60}),e.say(n,"heart",7+s*.5,9.4),e.say(n,"note",11.8+s*.3,14)}),[15020589,16747039,16765471,2332234,3112416,5980100].forEach((n,i)=>{let r=H([[x.ring,n,0,0,0,680-i*40,680-i*40,60]]);e.root.add(r),e.each((s,a)=>{r.position.set(-60,-620,-300),r.scale.setScalar(et(1e-4,a*G(s,10.4+i*.1,11.6+i*.1)))})})}),Sf("Der Frosch und der Falter",13,(e)=>{e.put($i(300),[[0,330,0]]);let t=e.put(Ee("frog"),[[0,330,70,14],[4.4,330,70,14],[5,150,80,330],[5.6,20,90,0],[7,20,90,0],[7.6,200,80,300],[8.2,340,70,14],[13,340,70,14]],{s:3,face:-1,soft:.08});e.say(t,"food",1.4,3.6),e.burst([340,20,90],8.2,"drop",34,430,13),e.act(0,(n,i,r,s)=>{let a=Te(i,4.6,6,.3);Object.assign(Nf(),{wings:.5+.7*k(i*(9+8*a))}),n.position.set(B(s.x,-120+90*k(i*1.1)-60*a,r),B(s.y,-40+60*k(i*2)+330*a+160*G(i,9.4,10.4)-330*G(i,10.6,11.6),r),100*r),n.rotation.set(-.3*r,.5*r*k(i),-.2*a*r),n.scale.setScalar(B(1,.34,r))}),e.say(e.at(60,150),"!",4.4,5.8),e.say(t,"?",6,7.4),e.say(t,"sad",8.6,10),e.put(qv(),[[10,-200,120,700],[11.4,160,120,60],[13,200,120,50]],{s:1.5}),e.say(t,"heart",11.4,13),e.say(e.at(60,150),"heart",11.6,13)})],katze:[wf("Wer hat die Milch getrunken?",14,(e)=>{e.go([[1,-230,0,-40],[3,-230,0,-40],[4.4,40,0,-20],[9,40,0,-20],[10.4,-200,0,-40],[14,-200,0,-40]],{s:.46,hop:40,mood:(i)=>({nod:-.2*Te(i,4.8,8.6)+.05*k(i*9)*Te(i,4.8,8.6)})});let t=H([[x.cyl,3112416,0,22,0,84,44,60],[x.cyl,14673130,0,44,0,76,4,54]]);e.put(t,[[0,300,90]],{s:1.1}),Ji(e,H([[x.cyl,16777215,0,0,0,74,5,52]]),300,50,92,(i)=>1.7*(1-.9*G(i,5,8.6))),e.say(e.at(120,430),"food",1.4,3.6),e.burst([290,70,130],6,"drop",12,220,9,16777215),e.burst([290,70,130],7.2,"drop",12,220,9,16777215);let n=e.put(Ee("mouse"),[[8.6,1e3,130],[11,440,140],[14,440,140]],{face:-1,s:1.9});e.say(n,"?",11,12.4),e.say(e.at(120,430),"heart",9.4,11.4),e.put(H([[x.cone,16767050,0,26,0,60,52,34],[x.ball,14726442,10,20,26,9,9,4]]),[[12.2,330,170,0]],{s:1}),e.say(n,"heart",12.6,14),e.act(1,(i,r,s,a)=>{i.position.set(a.x-120*s,a.y,0),i.scale.setScalar(B(1,.7,s))})}),wf("Das Wollknäuel",14,(e)=>{let t=[];for(let i=0;i<46;i++)t.push([-420+860*(i/45),44+34*k(i*.8)]);t.forEach(([i,r],s)=>{let a=1.8+s*.11,[o,l]=t[fn(45,s+1)],c=Math.hypot(o-i,l-r)+6;Ji(e,H([[x.cyl,15020589,0,0,0,6,c,6]]),(i+o)/2,(r+l)/2,130,(u)=>1.1*G(u,a,a+.15)*(1-G(u,11.6-s*.03,12-s*.03)),()=>Math.atan2(l-r,o-i)-pe/2)}),e.act(1,(i,r,s,a)=>{let o=G(r,1.4,7),l=G(r,10.6,12.4),c=B(B(-430,460,o),180,l);i.position.set(B(a.x,c,s),B(a.y,-430+60*kt(k(r*5))*Te(r,1.4,7),s),150*s),i.rotation.z=-c/70*s,i.scale.setScalar(B(1,.75,s))}),e.go([[1.2,-480,0,-40],[2.2,-480,0,-40],[6.4,150,0,-40],[8,150,0,-40],[10,-60,0,-40],[14,-60,0,-40]],{s:.46,hop:90,turn:(i)=>2*pe*Qt((i-7.4)/1.6)}),e.each((i,r)=>{}),e.say(e.at(120,430),"!",1.4,2.8),e.say(e.at(120,430),"?",8.8,10.4);let n=e.put(dt(11897558,{dress:!0,hair:15329774}),[[8,-1e3,90],[10.4,-430,120],[14,-430,120]],{s:1.2});e.say(n,"ok",10.6,12),e.say(n,"heart",12.4,14),e.float(e.at(0,200),"heart",12,14,12)}),wf("Freundschaft mit dem Hund",15,(e)=>{let t=e.put(Ee("dog"),[[.4,1100,90],[2.8,520,100],[4.6,520,100],[6.4,420,100],[15,400,100]],{s:2.2,face:-1});e.go([[0,-100,0,-40],[3,-100,0,-40],[3.8,-260,0,-40],[7,-260,0,-40],[9,-120,0,-40],[15,-120,0,-40]],{s:.46,hop:60,tilt:(n)=>.05*k(n*40)*Te(n,3,4.4)}),e.say(t,"note",1.2,2.8),e.say(e.at(120,430),"!",3,4.6),e.say(t,"sad",4.8,6.2),e.act(1,(n,i,r,s)=>{let a=G(i,6,7.4),o=i>8.4?(i-8.4)%2.2/1.1:-1,l=o<0?B(700,330,a):o<1?B(330,20,o):B(20,330,o-1),c=o<0?0:260*hr(o%1);n.position.set(B(s.x,l,r),B(s.y,-430+c,r),170*r),n.rotation.z=-l/70*r,n.scale.setScalar(B(1,.62,r))}),e.say(t,"heart",7.2,9),e.say(e.at(120,430),"heart",9.6,12),e.float([170,100,100],"heart",11,15,16),e.rain("star",12,15,20,12)})],dino:[Tf("Vulkan!",15,(e)=>{e.put(H([[x.cone,8018504,0,170,0,330,360,170],[x.cyl,16738847,0,336,0,60,26,34],[x.ball,16738847,-40,270,90,26,80,14,0,0,-.4],[x.ball,16747039,50,250,96,22,90,14,0,0,.5]]),[[0,480,-160]],{s:.86,tilt:(n)=>.012*k(n*40)*Te(n,1.6,8)}),e.puff([480,470,-150],.4,14,5593955,60,330,24),[2.2,3.6,5,6.4].forEach((n)=>e.burst([480,460,-120],n,"dirt",26,560,20,16738847));let t=[0,1,2].map(()=>e.twin());e.go([[1.6,40,0,-40],[2.6,40,0,-40],[6.6,-300,0,-40],[15,-330,0,-40]],{s:.46,face:-1,tilt:(n)=>.03*k(n*30)*Te(n,2,4)}),t.forEach((n,i)=>{e.root.add(n),e.each((r,s)=>{let a=B(330-i*110,40-i*130,G(r,3+i*.3,7+i*.4));n.position.set(a,-480+26*kt(k(r*9+i))*Te(r,3,7.6),120+i*20),n.scale.setScalar(s*.16)})}),e.say(e.at(-200,420),"!",1.8,3.4),e.put(Nr(),[[7.4,1300,-120,760],[9.2,470,-120,720],[13.4,470,-120,720]],{s:1.7}),e.rain("drop",9,12.6,90,7,[470,330,640,-100]),e.puff([480,440,-100],9.6,13,16777215,60,260,20),e.say(e.at(-200,420),"heart",11.6,15),e.float([-60,100,120],"heart",12,15,14),e.act(2,(n,i,r)=>{n.scale.setScalar(1-.4*r)})}),Tf("Das Ei im Nest",15,(e)=>{e.put(H([[x.ring,10119996,0,26,0,110,70,130,pe/2],[x.ring,12159578,0,44,0,104,66,90,pe/2]]),[[0,380,60]],{s:1.1}),e.put(H([[x.ball,16774096,0,76,0,58,78,58],[x.ball,4177754,24,100,44,15],[x.ball,4177754,-22,60,50,17],[x.ball,4177754,4,126,38,11]]),[[0,380,80,30]],{s:1.05,gone:8.6,hard:!0,tilt:(n)=>.2*k(n*20)*(Te(n,4.4,5.4)+Te(n,6.6,8.8))}),e.go([[1,-230,0,-40],[15,-230,0,-40]],{s:.5,face:1,turn:(n)=>pe*0+0*n}),e.say(e.at(120,460),"?",4.6,6.2),e.say([380,260,60],"zzz",.8,3.4),e.night(1,4,.55),e.burst([380,130,120],8.6,"snow",26,420,16),e.burst([380,130,120],8.7,"star",30,520,20);let t=e.twin();e.root.add(t),e.each((n,i)=>{t.visible=n>8.6,t.position.set(B(380,180,G(n,10.4,12.4)),-480+60*(1-G(n,10.4,11))+40*kt(k(n*6))*Te(n,9,14),130),t.scale.setScalar(et(1e-4,i*.22*G(n,8.6,9.1)))}),e.say([330,300,120],"heart",9.6,12),e.say(e.at(120,460),"heart",10.8,15),e.float([120,80,130],"heart",12,15,16),e.act(2,(n,i,r)=>{n.scale.setScalar(1-.4*r)})}),Tf("Fußball mit dem Dino",14,(e)=>{let t=H([[x.box,16777215,0,270,0,12,12,260],[x.box,16777215,0,135,126,12,270,12],[x.box,16777215,0,135,-126,12,270,12],...Array.from({length:6},(r,s)=>[x.box,14673130,60,135,-105+s*42,3,270,3]),...Array.from({length:6},(r,s)=>[x.box,14673130,60,20+s*46,0,3,3,250])]);e.put(t,[[0,-640,20]],{s:.9,yaw:pe}),e.go([[0,260,0,-40],[14,260,0,-40]],{s:.46,face:-1,mood:(r)=>({walk:Te(r,2.6,3.4)+Te(r,6.6,7.4)+Te(r,10,13)}),tilt:(r)=>.16*(Te(r,2.6,3.4)+Te(r,6.6,7.4))});let n=e.put(Xe(0),[[0,-520,110],[3,-520,110],[3.6,-520,60],[6.6,-520,60],[7.2,-520,170],[14,-500,170]],{s:1.2,hop:10}),i=ns(16777215,34);e.put(i,[[0,60,120,34],[3,60,120,34],[3.8,-470,80,130],[4.6,-240,130,34],[5.6,60,130,34],[7,60,130,34],[7.8,-660,30,170],[8.4,-650,40,34],[14,-650,40,34]],{roll:34,soft:.06,s:1}),e.say(n,"ok",3.8,5.4),e.say(e.at(-200,430),"!",5.4,6.6),e.burst([-640,200,60],7.8,"star",40,560,20),e.cheer(n,8.6,14),e.say(e.at(-200,430),"star",8.4,10.6),[1,2,3].forEach((r)=>{let s=e.put(Xe(r),[[8+r*.2,-1e3,170],[10.4+r*.2,-330+r*130,200],[14,-330+r*130,200]],{s:1.1});e.cheer(s,10.8,14)}),e.rain("party",8.6,14,70,9),e.act(2,(r,s,a)=>{r.scale.setScalar(1-.6*a)})})],haus:[Ef("Der Osterhase war da",14,(e)=>{e.go([[0,0,0,0],[14,0,0,0]],{s:.92});let t=e.put(Ee("rabbit"),[[.4,-1e3,170],[2.6,-430,170],[3.4,-430,170],[4.6,40,190],[5.4,40,190],[6.6,470,170],[7.4,470,170],[9,1100,150]],{s:2,hop:80});[[-430,15020589,3],[-370,16765471,3.2],[60,3112416,5],[120,16083888,5.2],[480,2332234,7],[540,16747039,7.2]].forEach(([n,i,r])=>e.put(H([[x.ball,i,0,34,0,26,34,26],[x.ring,16777215,0,34,0,25,25,20,pe/2]]),[[r,n,160]],{s:.95,gone:10.6+(n+430)/700})),e.say(t,"note",1.6,3),e.say(t,"ok",7.2,8.4),[0,1].forEach((n)=>{let i=e.put(Xe(n),[[8.6+n*.3,30,120],[10.4+n*.3,n?460:-380,200],[12.6,n?200:-160,220],[14,n?180:-120,220]],{s:1.15,face:n?1:-1});e.say(i,"!",9.6+n*.3,11),e.cheer(i,12,14),e.say(i,"heart",12,14)}),e.rain("star",11.6,14,24,10)}),Ef("Regen, Sonne, Regenbogen",14,(e)=>{e.go([[0,0,0,0],[14,0,0,0]],{s:.92}),e.put(Nr(),[[.4,-1200,40,800],[2.4,-200,40,800],[7.4,200,40,800],[9.6,1400,40,820]],{s:2.2}),e.rain("drop",2,8,130,7,[0,800,860,130]),e.night(1.4,8,.35),e.put(H([[x.cyl,5092590,0,3,0,150,5,44]]),[[3.4,330,190]],{});let t=dt(16765471,{hat:"cap",hatColor:16765471,big:.85});e.put(t,[[4,30,120],[6,280,190],[14,320,190]],{hop:70,beat:1.3,s:1.3});for(let n=0;n<6;n++)e.burst([310,10,200],6.4+n*.77,"drop",12,260,9);e.say(t,"heart",6.4,8.6),[15020589,16747039,16765471,2332234,3112416,5980100].forEach((n,i)=>{let r=H([[x.ring,n,0,0,0,760-i*38,760-i*38,50]]);e.root.add(r),e.each((s,a)=>{r.position.set(0,-480,-330),r.scale.setScalar(et(1e-4,a*G(s,8.8+i*.12,10.2+i*.12)))})}),e.act(4,(n,i,r)=>{n.rotation.z=.2*r*k(i*3),n.scale.setScalar(1+r*1.1*G(i,9,11))}),e.say(t,"star",10.6,13),e.put(Ee("bird"),[[10,900,80,560],[12,200,120,660],[14,60,60,640]],{s:1.6,face:-1})}),Ef("Geburtstag im Garten",15,(e)=>{e.go([[0,0,0,0],[15,0,0,0]],{s:.92,tilt:(n)=>.02*k(n*6)*Te(n,10,15),size:(n)=>1+.02*k(n*12)*Te(n,10,15)}),e.put(H([[x.box,12159578,0,80,0,330,14,110],[x.box,9067060,-140,38,0,16,76,80],[x.box,9067060,140,38,0,16,76,80]]),[[.6,330,140]]);let t=e.put(Xe(1),[[1,30,120],[2.6,330,80],[15,330,80]],{s:1.15});e.put(Ur(),[[3,330,150,112]],{s:.95}),[Ee("cat"),Ee("dog"),Xe(0),Xe(3),Ee("bear")].forEach((n,i)=>{let r=i%2?1:-1,s=[-330,600,-190,510,-480][i];if(e.put(n,[[3.6+i*.5,r*1100,190],[6+i*.5,s,210],[15,s,210]],{s:[1.6,1.5,1.1,1.1,1.1][i],face:-r}),e.put(Lr([15020589,3112416,2332234,16083888,5980100][i],16765471),[[3.6+i*.5,r*1100-r*60,220,60],[6+i*.5,s-r*60,230,60],[7.6+i*.3,60+i*60,240,0],[15,60+i*60,240,0]],{s:.75}),n.userData.arms)e.cheer(n,9.6,15);e.say(n,"note",9+i*.4,12)});for(let n=0;n<6;n++)Ji(e,H([[x.ball,[15020589,16765471,3112416,2332234,16083888,16747039][n],0,0,0,44,54,44],[x.cyl,16777215,0,-110,0,2,120,2]]),-230+n*92,640+30*k(n*2),130,(i)=>G(i,1.6+n*.2,2+n*.2),(i)=>.12*k(i*2+n));e.say(t,"gift",7.6,9.4),e.cheer(t,9.4,15),e.say(t,"heart",12,15),e.rain("party",9.4,15,90,9)})],rakete:[Af("Besuch vom Ufo",14,(e)=>{e.night(.4,13.4,.6);let t=Jv();e.put(t,[[1.4,1200,60,1e3],[4,330,60,680],[9.4,330,60,680],[11.4,330,60,700],[14,200,60,760]],{s:1.05,tilt:(n)=>.1*k(n*2.4)}),e.act(8,(n,i,r,s)=>{Uf(.35),n.position.set(B(s.x,-300+20*k(i),r),B(s.y,30*k(i*1.6)+40,r),0),n.rotation.set(0,.3*r*k(i),r*(-.16+.05*k(i*2))),n.scale.setScalar(B(1,.44,r))}),e.say([-180,960,40],"?",3,4.6),e.say(t,"note",4.4,6,130),e.jet([260,640,80],[-190,560,80],6,7.4,"star",14,60,8314986,40),e.put(Lr(5980100),[[6.2,250,120,640],[8,-150,120,520],[14,-150,120,520]],{s:.9,gone:9}),e.burst([-150,560,150],9.1,"star",44,560,22),e.say([-150,760,60],"heart",9.6,12.6),e.say(t,"heart",10,13,130),e.rain("star",9,14,40,14)}),Af("Einen Stern reparieren",14,(e)=>{e.night(.4,13.4,.6);let t=H([[x.star,16765471,0,0,0,120,120,90]],{emissive:3352064});e.put(t,[[0,150,40,1100],[2.4,150,40,330],[6.4,150,40,330],[9.6,150,40,840],[14,150,40,840]],{s:1,tilt:(n)=>B(.5,0,G(n,6,8))+.1*k(n*2),soft:.2}),e.burst([150,240,80],2.3,"star",20,380,14),e.say(t,"sad",2.6,4.6,160),e.act(8,(n,i,r,s)=>{Uf(.3+.5*Te(i,6.6,9.6));let a=G(i,2.6,4.8),o=G(i,6.4,9.6);n.position.set(B(s.x,B(-330,-130,a),r),B(s.y,B(60,-300,a)+540*o,r),60*r),n.rotation.set(0,.4*r*k(i),r*-.25*a),n.scale.setScalar(B(1,.4,r))}),e.put(H([[x.box,16042404,0,0,0,96,32,12,0,0,.5],[x.box,16042404,0,0,2,96,32,12,0,0,-.5]]),[[5,-30,120,330],[5.8,150,110,330],[9.6,150,110,840],[14,150,110,840]],{s:.9}),e.burst([150,340,120],5.9,"heart",20,360,15),e.each((n)=>{t.children[0].material?.emissive.setRGB(.1+.6*G(n,9.4,10.4),.08+.48*G(n,9.4,10.4),.05)}),e.burst([150,840,80],9.8,"star",44,640,22),e.say(t,"heart",10.4,14,170)}),Af("Picknick auf dem Mond",15,(e)=>{e.night(.2,14.4,.72),e.put(Kv(),[[.6,0,-40]],{s:.95}),e.act(8,(s,a,o,l)=>{let c=G(a,1,3.8);Uf(.6*(1-c)-.7*c),s.position.set(B(l.x,B(-200,-380,c),o),B(l.y,B(520,-210,c),o),20*o),s.rotation.set(0,0,.2*o*(1-c)),s.scale.setScalar(B(1,.44,o))}),e.puff([-380,80,60],3,4.6,15195339,50,60,20,130);let t=(s)=>{let a=dt(16777215,{skin:0});return a.add(ei([[x.ball,12577023,0,98,0,34,34,34]],{transparent:!0,opacity:.45}),ei([[x.box,s,-22,66,0,16,40,34]])),a},n=e.put(t(15020589),[[4.4,-330,130,60],[6.8,-20,150,50],[15,-20,150,50]],{s:1.35,hop:70}),i=e.put(t(3112416),[[5,-330,130,60],[8,290,150,40],[15,290,150,40]],{s:1.35,hop:70,face:-1});e.put(Ur(),[[8.4,140,170,40]],{s:.95}),e.say(n,"food",8.6,10.4);let r=e.put(Ee("mouse",8314986),[[9.4,640,60,0],[11.4,440,170,30],[15,440,170,30]],{face:-1,s:1.9});e.say(r,"?",10.6,12),e.say(i,"heart",12,14.6),e.say(r,"heart",12.6,15),e.cheer(n,12,15),e.rain("star",9,15,26,14)})],boot:[Cf("Pirat Rotbart sucht den Schatz",16,(e)=>{e.act(2,(r,s,a,o)=>{let l=B(-420,0,G(s,.6,5.4));r.position.set(B(o.x,l,a),o.y-a*(130-12*k(s*2)),-170*a),r.rotation.set(0,-.2*a,.07*a*k(s*1.8)),r.scale.setScalar(B(1,.6,a))}),e.put(Ll(),[[0,480,-120,0]],{s:1.35});let t=dt(15020589,{hat:"pirate"});e.carry(t,60,90,.4,6.2,{s:1.2,dz:60}),e.say(t,"!",2.4,4.4,200);let n=e.put(dt(15020589,{hat:"pirate"}),[[6.2,150,20,120],[7,280,20,160],[7.6,330,20,60],[16,330,20,60]],{s:1.2,soft:.12});for(let r=0;r<5;r++)e.burst([440,80,40],7.8+r*.5,"dirt",12,280,12,14729076);e.put(Jh(),[[10.2,470,30,60]],{s:1}),e.burst([470,170,80],10.8,"coin",44,480,17),e.burst([470,170,80],11,"star",26,520,18),e.cheer(n,10.6,16),e.say(n,"heart",12,15);let i=e.put(Ee("monkey"),[[8.4,560,-20,280],[12.4,560,-20,280],[13.2,620,40,50],[16,600,50,50]],{s:1.4,face:-1});e.say(i,"food",9,11),e.say(i,"note",13.4,16)}),Cf("Der Wal spritzt",14,(e)=>{e.act(2,(n,i,r,s)=>{let a=Te(i,5,10.6,1);n.position.set(B(s.x,B(-430,140,G(i,.6,4.4)),r),s.y-r*(130-14*k(i*2))+230*a*r,-170*r),n.rotation.set(0,-.2*r,r*(.09*k(i*1.8))),n.scale.setScalar(B(1,.5,r))});let t=H([[x.ball,4158389,0,0,0,330,150,130],[x.ball,14674677,50,-50,20,270,100,118],[x.ball,4158389,-330,90,0,80,36,26,0,0,-.7],[x.ball,4158389,-380,150,0,34,60,90],[x.ball,16777215,220,10,112,20],[x.ball,2303533,228,10,124,12]]);e.put(t,[[0,150,-210,-420],[4.4,150,-210,-420],[6,150,-210,-60],[10,150,-210,-60],[11.6,150,-210,-420]],{s:1}),e.jet([370,110,-120],[380,640,-120],6,9.8,"drop",16,160,void 0,70),e.say(e.at(100,420),"!",5,6.6),e.say([400,220,0],"heart",7,9.6),e.say(e.at(100,420),"heart",8.4,10.6),e.burst([150,40,-60],11.2,"drop",44,560,17),[0,1,2].forEach((n)=>{let i=e.put(Ee("bird",9413557),[[1+n*.5,-1e3,-60,560+n*60],[6+n*.5,-200+n*90,-60,660+n*40],[13,1100,-60,700]],{s:1.5})}),e.rain("star",9,14,20,11)}),Cf("Sturm auf hoher See",15,(e)=>{e.night(.8,9.4,.5),[-560,-150,270,660].forEach((i,r)=>e.put(Nr(6253176),[[.3+r*.2,i,-120,860-r%2*70],[8.6,i+60,-120,860-r%2*70],[10.6,i+(r<2?-1300:1300),-120,900]],{s:1.9})),e.rain("drop",1.2,8.8,130,7,[0,850,900,-20]),[3,5.2,7].forEach((i,r)=>{let s=H([[x.box,16773754,0,60,0,26,130,8,0,0,.4],[x.box,16773754,-8,-40,0,26,130,8,0,0,-.35],[x.cone,16773754,6,-130,0,22,90,8,pe,0,.4]],{emissive:10061824});e.root.add(s),e.each((a,o)=>{let l=a-i;s.visible=l>0&&l<.35&&k(l*60)>-.4,s.position.set([-420,430,-100][r],220,-140),s.scale.setScalar(o*1.5)})});let t=(i)=>Te(i,1,9,1.4);e.act(2,(i,r,s,a)=>{i.position.set(B(a.x,-170+130*G(r,9,13),s),a.y-s*(130-(14+66*t(r))*k(r*2.3)),-170*s),i.rotation.set(0,-.2*s,s*(.06+.32*t(r))*k(r*2.3+.8)),i.scale.setScalar(B(1,.56,s))}),e.act(3,(i,r,s)=>{i.scale.y=1+s*(.06+.3*t(r))*k(r*2.3)});for(let i=0;i<5;i++)e.burst([-200+130*(i%2),60,-40],2+i*1.35,"drop",26,430,12);e.say(e.at(100,460),"sad",2.4,4.6),e.put(H([[x.cyl,16777215,0,90,0,44,180,44],[x.cyl,15020589,0,60,0,47,40,47],[x.cyl,15020589,0,140,0,43,40,43],[x.cyl,16770688,0,205,0,30,44,30],[x.cone,15020589,0,250,0,44,46,44],[x.rock,9277334,0,0,0,120,44,70]],{emissive:1118464}),[[.4,520,-150,0]],{s:1.3});let n=H([[x.cone,16774832,0,-230,0,90,460,40]],{transparent:!0,opacity:.5,emissive:8944176,depthWrite:!1});e.root.add(n),e.each((i,r)=>{n.position.set(520,e.floor+355,-120),n.rotation.z=-pe/2+.35*k(i*1.3)-.1,n.scale.setScalar(et(1e-4,r*1.2*Te(i,4,9.6,.6)))}),e.say(e.at(100,460),"ok",7,8.8),e.say(e.at(100,460),"heart",11,14.6),e.rain("star",10.6,15,24,11)})],blume:[Rf("Vom Samen zur Blume",16,(e)=>{let t=(r)=>r<.8?1-G(r,0,.8)*.99:.01+.99*(.25*G(r,6.6,7.6)+.75*G(r,9.6,11.4));e.act(0,(r,s,a,o)=>{r.position.set(o.x,o.y,0),r.rotation.z=.05*a*k(s*2),r.scale.setScalar(B(1,et(.005,t(s)),a))}),e.act(1,(r,s,a)=>{r.scale.setScalar(B(1,et(.01,G(s,10.4,11.6)),a))}),e.act(2,(r,s,a,o)=>{let l=G(s,11.4,13.4);r.position.set(B(o.x,B(900,330+30*k(s*2),l),a),B(o.y,200+40*k(s*3),a),120*a)});let n=e.put(Xe(1),[[.8,-1e3,130],[2.6,-230,150],[4.4,-230,150],[5,-330,150],[16,-330,150]],{s:1.35});e.put(H([[x.ball,5913122,0,0,0,14,19,12]]),[[2.8,-180,160,90],[3.4,-60,130,160],[4,0,110,0]],{gone:4.1,s:1.4,soft:.05}),e.put(H([[x.ball,9067060,0,0,0,90,26,34]]),[[4.2,0,90]],{});let i=H([[x.cyl,3112416,0,0,0,40,70,40],[x.cyl,3112416,60,16,0,9,90,9,0,0,-.9],[x.ring,1925048,-46,6,0,26,30,26]]);e.put(i,[[4.8,-260,170,170],[7,-250,170,170]],{s:.9,gone:7,tilt:()=>-.4}),e.jet([-150,190,180],[0,30,120],5.2,6.8,"drop",9,50),e.night(7.8,9.8,.5),e.say(n,"zzz",8,9.4),e.say(n,"!",10.4,11.8),e.cheer(n,11.6,16),e.burst([0,640,60],11.3,"star",40,560,20),e.say(n,"heart",12.4,15.6),e.float([0,420,80],"heart",12,16,14)}),Rf("Honig für den Bären",15,(e)=>{e.act(0,(i,r,s,a)=>{i.position.set(B(a.x,-230,s),a.y,0),i.rotation.z=.05*s*k(r*2),i.scale.setScalar(B(1,.72,s))});let t=H([[x.ball,15775290,0,0,0,90,60,70],[x.ball,15050026,0,50,0,74,44,58],[x.ball,15775290,0,90,0,50,34,40],[x.ball,15050026,0,-48,0,74,40,58],[x.ball,3810325,0,-10,66,22,22,9]]);e.put(t,[[.4,430,-20,420]],{s:1,tilt:(i)=>.04*k(i*2)}),e.put(H([[x.cyl,9067060,260,380,-30,40,800,40],[x.cyl,9067060,140,480,-20,15,300,15,0,0,pe/2],[x.ball,3843669,250,720,-30,230,130,60]]),[[.2,430,-40]],{s:.72}),e.act(2,(i,r,s,a)=>{let o=r%3/3,l=o<.5?Qt(o*2.4):1-Qt((o-.5)*2.4),c=B(-190,400,r<9.4?l:.6),u=B(330,-20,r<9.4?l:.4)+60*hr(l);i.position.set(B(a.x,c,s),B(a.y,u,s),130*s),i.rotation.y=s*(o<.5?pe:0),i.scale.setScalar(B(1,.6,s))}),e.float((i)=>[-190+0*i,280,60],"star",.8,9,10,13,0);let n=e.put(Ee("bear"),[[4.6,-1100,150],[7.4,130,170],[15,130,170]],{s:1.7});e.say(n,"food",7,9),e.put(H([[x.cyl,16757279,0,34,0,44,68,44],[x.cyl,16777215,0,36,0,45,30,45],[x.cyl,15020589,0,72,0,47,12,47]]),[[9.4,430,90,260],[10.6,290,170,0],[15,290,170,0]],{s:1.1}),e.burst([290,60,190],10.6,"star"),e.say(n,"heart",11,15),e.float([150,200,170],"heart",11.4,15,14)}),Rf("Die traurige Tulpe",14,(e)=>{e.act(1,(t,n,i,r)=>{let s=G(n,8.4,9.8);t.position.set(B(r.x,-430,i),r.y,60*i),t.rotation.z=i*(B(.6,0,s)*G(n,0,.8)+.06*k(n*2)),t.scale.setScalar(1+i*.7*s)}),e.say([-300,470,80],"sad",.8,3.4),e.act(0,(t,n,i,r)=>{t.position.set(B(r.x,170,i),r.y,0),t.rotation.z=i*(.12*Te(n,3,8.6)+.04*k(n*2)),t.scale.setScalar(B(1,.8,i))}),e.say([20,960,60],"?",3,4.6),e.act(2,(t,n,i,r)=>{let s=G(n,3.6,5.4),a=G(n,9.4,11);t.position.set(B(r.x,B(B(560,-330,s),-260,a),i),B(r.y,B(B(120,-90,s),60,a)+26*k(n*4),i),140*i),t.rotation.y=0,t.scale.setScalar(B(1,.7,i))}),e.say(e.at(-500,300),"!",5.4,6.6),e.put(Nr(12174546),[[5.4,-1200,40,640],[6.6,-430,40,620],[9,-430,40,620],[10.6,-1300,40,660]],{s:1.1}),e.rain("drop",6.4,8.8,60,7,[-430,130,560,60]),e.burst([-430,330,100],9.6,"star",34,460,18),e.say([-300,620,80],"heart",10,13.6),e.say([20,960,60],"heart",10.6,13.6);for(let t=0;t<6;t++)Ji(e,Dr([16083888,16765471,5980100][t%3],80),-260+t*170,0,150,(n)=>1.3*G(n,10.4+t*.2,11+t*.2),(n)=>.1*k(n*2+t));e.rain("heart",10.6,14,20,12)})],eis:[If("Der Eiswagen klingelt",14,(e)=>{let t=H([[x.box,16773365,0,130,0,330,190,150],[x.box,16083888,0,60,0,334,50,154],[x.box,10476789,40,160,76,170,80,5],...[0,1,2,3,4].map((n)=>[x.box,n%2?16777215:15020589,-28+n*36,212,96,36,9,50,.4]),[x.cone,15315818,-80,270,0,34,84,34,pe],[x.ball,16083888,-80,326,0,42],...[-100,100].flatMap((n)=>[[x.cyl,2303533,n,34,70,36,22,36,pe/2],[x.cyl,16777215,n,34,78,17,14,17,pe/2]])]);e.put(t,[[0,-1300,-30],[3,-400,-30],[14,-400,-30]],{s:1}),e.go([[1,150,0,-120],[14,150,0,-120]],{s:.36,hop:30,beat:1.2}),e.go([[1,90,0,0],[14,90,0,0]],{i:2,s:.7});for(let n=0;n<3;n++)e.say([-330+n*60,470,60],"note",1+n*.8,3+n*.8);[0,1,2,3].forEach((n)=>{let i=e.put(Xe(n),[[2.4+n*.3,1100,170],[5+n*.3,-120+n*150,190],[14,-120+n*150,190]],{face:-1,s:1.2});e.say(i,"food",5+n*.3,6.8+n*.4);let r=7+n*.8;e.put(H([[x.cone,15315818,0,0,0,20,54,20,pe],[x.ball,[16083888,10212140,16774096,9065008][n],0,36,0,27]]),[[r,-330,90,170],[r+.6,-120+n*150-60,160,330],[r+1.1,-120+n*150-40,210,110],[14,-120+n*150-40,210,110]],{s:1.15,soft:.06}),e.say(i,"heart",r+1.4,13.6),e.cheer(i,11.6,14)}),e.rain("party",10.4,14,60,9)}),If("Oh nein, es schmilzt!",14,(e)=>{let t=(r)=>Te(r,1.4,8.4,1.4);e.act(0,(r,s,a,o)=>{r.position.set(o.x+a*60*t(s),o.y-a*60*t(s),0),r.scale.setScalar(1+a*(.55*t(s)+.04*k(s*3)))}),e.act(1,(r,s,a,o)=>{let l=t(s);r.position.set(B(o.x,60,a),o.y,-60*a),r.scale.set(B(1,.58*(1+.16*l),a),B(1,.58*(1-.26*l)*(1+.02*k(s*5)),a),B(1,.58,a)),r.rotation.z=.04*a*k(s*2.2)*l}),Ji(e,H([[x.cyl,16361673,0,3,0,190,6,60]]),60,0,90,(r)=>1.3*G(r,3,7)*(1-G(r,10,11.4))),e.jet([60,470,90],[60,10,110],2.6,8,"drop",10,0,16361673,26),e.say([240,660,40],"sad",3,5);let n=e.put(Xe(0),[[4.4,1100,150],[7,380,170],[14,380,170]],{face:-1,s:1.35});e.say(n,"!",6.4,7.8);let i=H([[x.cyl,9067060,0,0,0,7,460,7],...Array.from({length:8},(r,s)=>[x.ball,s%2?16777215:3112416,130*At(s*zn/8),214,60*k(s*zn/8),104,34,62]),[x.ball,15020589,0,254,0,16]]);e.put(i,[[7.4,330,60,300],[8.6,60,40,480],[14,60,40,480]],{s:1.2}),e.put(Lr(12577023,16777215),[[9.4,250,180]],{s:.9}),e.rain("snow",9,12.4,60,8,[60,260,620,40]),e.say([260,560,60],"heart",10.4,14),e.cheer(n,9.6,14),e.say(n,"food",11.4,14),e.act(2,(r,s,a,o)=>{r.position.set(o.x,o.y,0),r.scale.setScalar(B(1,.7,a))})}),If("Ein Berg für den Eisbären",14,(e)=>{e.act(2,(n,i,r,s)=>{n.position.set(s.x,s.y+r*40*kt(k(i*4))*Te(i,9,14),0),n.scale.setScalar(B(1,.75,r))}),e.act(1,(n,i,r,s)=>{let a=G(i,6,10);n.position.set(B(s.x,170,r),s.y,-60*r),n.scale.setScalar(B(1,.5*(1-.7*a),r)),n.rotation.z=.05*r*k(i*18)*Te(i,6,10)});let t=e.put(Ee("bear",16777215),[[.6,-1200,80],[4,-200,100],[5.4,-130,100],[14,-140,100]],{s:2.4});e.say(t,"food",3,5.2);for(let n=0;n<6;n++)e.burst([60,200,120],6+n*.66,n%2?"snow":"party",12,280,11);e.say(t,"heart",9.8,12),e.each((n)=>{t.scale.x*=1+.18*G(n,6,10)}),e.say([240,260,60],"?",10,11.4),e.rain("snow",10.4,14,90,9),[16083888,16774096,10212140].forEach((n,i)=>e.put(H([[x.ball,n,0,0,0,80,62,70]]),[[11.4+i*.4,400,70,900],[11.9+i*.4,400,70,60+i*86],[14,400,70,60+i*86]],{s:1.05,soft:.04})),e.say(t,"note",12.4,14)})],schneemann:[Pf("Der Schneemann sucht seine Nase",15,(e)=>{e.rain("snow",0,15,60,7),e.go([[0,0,0,0],[3,0,0,-60],[4.4,-60,0,-60],[8.6,-60,0,-60],[15,-60,0,-60]],{s:.5,hop:40,turn:(i)=>.4*k(i*2.4)*Te(i,3.2,8)});let t=e.put(Ee("rabbit"),[[.4,1100,120],[2.2,130,130],[3,130,130],[5.4,520,110],[9.4,520,110],[11.6,150,130],[15,150,130]],{s:2.2,hop:70,face:-1}),n=H([[x.cone,16747039,0,0,0,17,90,17,0,0,pe/2]]);e.root.add(n),e.each((i,r)=>{let s=G(i,2.4,2.9),a=G(i,11.8,12.6);n.visible=i>2.3&&i<12.8,n.position.set(B(B(40,t.position.x+(At(t.rotation.y)>0?60:-60),s),20,a),B(B(-160,t.position.y+95,s),-160,a)+60*hr(a),150),n.scale.setScalar(r*1)}),e.say(e.at(150,480),"?",3.6,5.4),e.say(t,"food",5.6,7.4),e.say(e.at(150,480),"sad",7,9.2),e.say(t,"sad",9.4,11),e.say(e.at(150,480),"heart",12.8,15),e.put(H([[x.cone,16747039,0,6,0,17,60,17,pe],[x.ball,3843669,0,58,0,14,28,10]]),[[13,300,150,40]],{s:1.4}),e.say(t,"heart",13.4,15),e.go([[0,0,0,0],[15,0,0,0]],{i:2,s:.8}),e.go([[0,0,0,0],[15,0,0,0]],{i:0})}),Pf("Weihnachtsabend",16,(e)=>{e.night(.6,16.5,.62),e.rain("snow",0,16,90,7),e.act(0,(i,r,s,a)=>{i.position.set(B(a.x,430,s),a.y,0),i.rotation.y=.3*s*k(r*.8),i.scale.setScalar(1-.1*s)});for(let i=0;i<14;i++){let r=90+i*48,s=200-i*12;Ji(e,H([[x.ball,[15020589,16765471,5882866,16083888][i%4],0,0,0,17]],{emissive:4469538}),430+s*.8*k(i*2.1),r,130,(a)=>G(a,2+i*.18,2.3+i*.18)*(1+.25*k(a*6+i*2)))}e.go([[1,-160,0,-40],[16,-170,0,-40]],{s:.48}),e.say(e.at(150,460),"star",2.4,4.6);let t=H([[x.box,12726314,0,40,0,210,60,90],[x.box,12726314,-90,90,0,30,70,90],[x.cyl,16761856,0,6,40,5,240,5,0,0,pe/2],[x.cyl,16761856,0,6,-40,5,240,5,0,0,pe/2],[x.ball,9067060,-50,100,0,50,54,42],[x.ball,15020589,30,100,0,36,44,34],[x.ball,16042404,34,158,0,24],[x.ball,16777215,46,142,0,24,26,24],[x.cone,15020589,26,196,0,23,46,23]]),n=[[5,-1300,-60,520],[8,200,-60,760],[10,1400,-60,620]];e.put(t,n,{s:1,tilt:()=>.1}),[0,1].forEach((i)=>e.put(Ee("horse",9067060),n.map(([r,s,a,o])=>[r,s+260+i*170,a,o+26+i*10]),{s:.8})),e.jet((i)=>[t.position.x-130,t.position.y+20+0*i,-60],(i)=>[t.position.x-420,t.position.y-60+0*i,-60],5.2,9.8,"star",13,20,void 0,40),[0,1,2].forEach((i)=>{e.put(Lr([15020589,3112416,2332234][i]),[[7.4+i*.4,60+i*130,0,700],[9.8+i*.4,60+i*110,170,0],[16,60+i*110,170,0]],{s:.95}),e.burst([60+i*110,60,190],9.8+i*.4,"star",12);let r=e.put(Xe(i),[[10.2+i*.3,-1100,200],[12.6+i*.3,0+i*120,230],[16,0+i*120,230]],{s:1.2});e.cheer(r,13,16),e.say(r,i?"heart":"gift",13+i*.3,15.6)}),e.go([[0,0,0,0],[16,0,0,0]],{i:2,s:.8})}),Pf("Schneeballschlacht",13,(e)=>{e.rain("snow",0,13,50,7),e.go([[1,-330,0,-40],[13,-330,0,-40]],{s:.48,tilt:(n)=>.1*k(n*5)*Te(n,2,10)}),e.put(H([[x.ball,16777215,0,0,0,150,80,50],[x.ball,16777215,110,0,0,110,66,46],[x.ball,16777215,-110,0,0,110,66,46]]),[[.4,380,190]],{s:.9});let t=[0,1,2].map((n)=>e.put(Xe(n),[[.2+n*.2,1100,60],[1.8+n*.2,280+n*120,90],[13,280+n*120,90]],{face:-1,s:1.3,hop:40,beat:.9+n*.13}));for(let n=0;n<12;n++){let i=2.6+n*.6,r=n%2,s=n%3,a=r?-200:280+s*120,o=r?280+s*120:-250;if(e.put(H([[x.ball,16777215,0,0,0,27]]),[[i,a,130,r?330:120],[i+.35,(a+o)/2,140,430],[i+.7,o,140,r?130:260]],{gone:i+.62,soft:.05}),e.burst([o,r?130:260,150],i+.7,"snow",14,300,12),r)e.say(t[s],"!",i+.7,i+1.4)}e.say(e.at(150,460),"note",4,6.4),e.say(e.at(150,460),"heart",10.4,13),t.forEach((n,i)=>{e.cheer(n,10.4,13),e.say(n,"heart",10.6+i*.3,13)}),e.go([[0,0,0,0],[13,0,0,0]],{i:2,s:.6}),e.act(0,(n,i,r,s)=>{n.position.set(s.x,s.y,-200*r),n.scale.setScalar(1-.3*r)})})],formen:[Lf("Die Formen bauen ein Haus",14,(e)=>{[[-560,380,.7,2],[0,-250,1.35,3],[560,400,.6,7.4],[0,135,1.55,4.2],[0,-230,.42,5.4],[480,-400,.75,6.4]].forEach(([i,r,s,a],o)=>e.act(o,(l,c,u,f)=>{let h=Qt((c-a)/1.2),d=G(c,9,10);l.position.set(B(f.x,i,h*u),B(f.y,r,h*u)+u*160*hr((c-a)/1.2)+u*d*14*k(c*6+o),u*(o===4?210:40*h)),l.rotation.z=u*(2*pe*h*(h<1?1:0)+(o===0||o===2?.2*k(c*2)*h:0)),l.scale.setScalar(B(1,s*(o<3&&o!==1?1+.06*k(c*4):1),h*u))})),e.burst([0,720,120],5.5,"star",30,460,18);let n=[0,1].map((i)=>e.put(Xe(i),[[8+i*.3,i?1100:-1100,180],[10.4,i?260:-300,210],[14,i?260:-300,210]],{face:i?-1:1,s:1.3}));e.say(n[0],"home",10.4,12.4),e.say(n[1],"heart",11,13.6),e.cheer(n[0],11.6,14),e.cheer(n[1],11.6,14),e.rain("party",10.6,14,60,9)}),Lf("Die Formen-Eisenbahn",14,(e)=>{let t=[0,340,640,930,1210,1480],n=[1,3,2,4,5,0],i=(s)=>s<9.4?B(420,420,0)+(s>4?1:0)*0:0;n.forEach((s,a)=>e.act(s,(o,l,c,u)=>{let f=Qt((l-.6-a*.3)/1.4),h=l<3.6?0:(l-3.6)**2*60/(1+(l-3.6)*.12),g=((560-t[a]*.72+h+1450)%2900+2900)%2900-1450;o.position.set(B(u.x,g,f*c),B(u.y,-330+22*kt(k(l*7+a))*G(l,3.6,4.4),f*c),c*60*f),o.rotation.z=c*(s===0||s===5?-h/90:.04*k(l*7+a)),o.scale.setScalar(B(1,.62,f*c))})),e.put(H([[x.box,8016435,0,0,0,2600,9,26],...Array.from({length:24},(s,a)=>[x.box,5857387,-1250+a*108,-10,10,26,12,50])]),[[.4,0,60,70]],{s:.8}),e.puff((s)=>{let a=e.cast.figures[1].position;return[a.x+60,a.y+130+0*s,60]},2.4,14,16777215,26,200,18,12),e.say((s)=>{let a=e.cast.figures[1].position;return[a.x+100,a.y+130+0*s,80]},"note",2.4,4.6),[0,1,2].map((s)=>e.put(Xe(s),[[1+s*.3,-1100,200],[3.4+s*.3,-260+s*230,230],[14,-260+s*230,230]],{s:1.3})).forEach((s,a)=>{e.cheer(s,4.6+a*.3,14),e.say(s,"heart",8+a,10.6+a)})}),Lf("Das Formen-Gesicht",13,(e)=>{let t=[[-230,210,1],[230,210,.9],[0,500,.75],[0,0,.75],[0,-250,1.15],[-430,430,.8]],n=H([[x.ball,16769162,0,0,0,560,530,40]]);e.root.add(n),e.each((i,r)=>{n.position.set(0,60,-130),n.scale.setScalar(et(1e-4,r*.96*G(i,.6,1.8))),n.rotation.z=.05*k(i*3)*G(i,6,7)}),t.forEach(([i,r,s],a)=>e.act(a,(o,l,c,u)=>{let f=1.6+a*.55,h=Qt((l-f)/1),d=a<2?1-.85*et(Te(l,6.6,7,.15),Te(l,8.8,9.2,.15),a?Te(l,10.6,11.4,.2):0):1,g=.05*k(l*3)*G(l,6,7),[y,m]=[i*At(g)-(r-60)*k(g),i*k(g)+(r-60)*At(g)+60];o.position.set(B(u.x,y,h*c),B(u.y,m,h*c),c*60*h),o.rotation.z=c*(g+2*pe*(h<1?h:0));let p=B(1,s,h*c)*(a===4?1+.12*kt(k(l*6))*Te(l,7,12)*c:1);o.scale.set(p,p*B(1,d,c),p)})),e.say([430,900,90],"!",5.4,6.8),e.say([430,900,90],"heart",8,10.4),e.say([430,900,90],"note",10.6,12.8),e.rain("star",7,13,30,12)})]},Nf=()=>ft,Uf=(e)=>{ft.fire=e};function Oo(e){let t=H([[x.ball,e,0,0,0,52,34,20],[x.cone,e,-62,0,0,30,44,8,0,0,-pe/2],[x.ball,e,-4,34,0,24,13,4],[x.ball,16777215,28,9,15,10],[x.ball,2303533,32,9,22,5.5],[x.ball,16777215,0,0,0,9,33,21]]);return t.userData.tall=60,t}function Zm(){let e=H([[x.ball,15020589,0,44,0,62,36,42],...[-1,1].flatMap((t)=>[[x.ball,15020589,t*84,74,10,24,19,13],[x.cyl,15020589,t*66,56,6,7,40,7,0,0,-t*.8],[x.cyl,15020589,t*18,82,14,4,26,4],[x.ball,16777215,t*18,98,14,11],[x.ball,2303533,t*18,98,24,5.5],...[0,1,2].map((n)=>[x.cyl,12854304,t*(40+n*16),16,n*12-12,4,38,4,0,0,t*.5])])]);return e.userData.tall=120,e}function jv(){let e=H([[x.ball,5992326,0,0,0,230,82,76],[x.ball,15331317,20,-26,0,190,58,66],[x.cone,5992326,-10,100,0,50,110,10,0,0,.35],[x.cone,5992326,-250,44,0,34,140,10,0,0,.7],[x.cone,5992326,-244,-36,0,28,100,10,0,0,2.4],[x.ball,16777215,140,24,58,15],[x.ball,2303533,146,24,68,8],[x.ball,9186080,170,-30,30,44,15,40],...[0,1,2,3,4].map((t)=>[x.cone,16777215,140+t*15,-22,62-t*5,7,18,5,pe])]);return e.userData.tall=180,e}var dr=(e,...t)=>t.map((n)=>{let i=Em[e]?.find((r)=>r.name===n);if(!i)throw Error(`${e}: ${n} fehlt`);return i}),Qv={...Fm,...Wm,...qm},e4={bagger:dr("bagger","Schatz"),feuerwehr:dr("feuerwehr","Regenbogen"),rennwagen:dr("rennwagen","Schanze mit Schraube"),auto:dr("auto","Ballonfahrt"),fisch:dr("fisch","Delfinsprung","Schwarm"),schmetterling:dr("schmetterling","Blumenwiese"),katze:dr("katze","Ballfangen"),dino:dr("dino","Dinokinder"),rakete:dr("rakete","Mondlandung"),eis:dr("eis","Turm bis zum Himmel")},Ff=Object.fromEntries(Object.entries(Qv).map(([e,t])=>[e,[...t,...e4[e]??[]]])),Of=(e,t)=>Ff[e]?.[t]?.long??8;var t4={ballon:{shape:"rund",thick:1,most:0,bevel:24,fps:0,border:0,skin:"ballon"},spielzeug:{shape:"rund",thick:1,most:0,bevel:30,fps:0,border:0,skin:"spielzeug"},knete:{shape:"rund",thick:.95,most:0,bevel:46,fps:0,border:0,skin:"knete"},holz:{shape:20,thick:.5,most:58,bevel:20,fps:0,border:0,edge:"#d9a566",skin:"holz"},papier:{shape:4,thick:1,most:7,bevel:3,fps:0,border:15,edge:"#fffdf7",skin:"papier"}},gn=t4.ballon;var os={value:new U(-.35,.75,.55).normalize()},n4=`
float ffHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ffNoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(ffHash(i), ffHash(i + vec3(1,0,0)), f.x), mix(ffHash(i + vec3(0,1,0)), ffHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(ffHash(i + vec3(0,0,1)), ffHash(i + vec3(1,0,1)), f.x), mix(ffHash(i + vec3(0,1,1)), ffHash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`,i4={knete:"float ffBump(vec3 p) { vec3 q = p + 14.0 * vec3(ffNoise(p * 0.02), ffNoise(p * 0.02 + 7.0), 0.0); return 5.0 * ffNoise(p * 0.028) + 2.2 * ffNoise(p * 0.075 + 3.0) + 0.35 * sin(length(q.xy - floor(q.xy / 150.0 + 0.5) * 150.0) * 0.62) * smoothstep(0.45, 0.7, ffNoise(p * 0.018 + 11.0)); }",holz:"float ffBump(vec3 p) { return 0.8 * ffNoise(vec3(p.x * 0.012, p.y * 0.22, p.z * 0.05)); }",papier:"float ffBump(vec3 p) { return 0.55 * ffNoise(p * 0.16) + 0.3 * ffNoise(p * 0.42); }"},r4={holz:"{ float g = ffNoise(vec3(vObj.x * 0.006, vObj.y * 0.085, vObj.z * 0.03) + 4.0), r = 0.5 + 0.5 * sin(vObj.y * 0.16 + 9.0 * g + 2.0 * ffNoise(vObj * 0.01)); diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.80, 0.68, 0.54), vec3(1.04, 1.0, 0.94), smoothstep(0.1, 0.75, r)), 0.62 * vK); }",knete:"diffuseColor.rgb *= mix(1.0, 0.93 + 0.12 * ffNoise(vObj * 0.03), vK);"},s4={ballon:`{ vec3 v = normalize(vViewPosition), r = reflect(-v, normal); float fres = pow(1.0 - max(0.0, dot(normal, v)), 2.5);
    outgoingLight += vK * (vec3(1.0, 0.98, 0.94) * smoothstep(0.35, 1.0, dot(r, normalize(ffSun + vec3(0.0, 0.0, 0.35)))) * 0.17 + vec3(0.75, 0.87, 1.0) * fres * smoothstep(-0.4, 0.6, normal.y) * 0.2); outgoingLight *= 1.0 + vK * 0.05; }`,spielzeug:`{ vec3 v = normalize(vViewPosition), r = reflect(-v, normal); float fres = pow(1.0 - max(0.0, dot(normal, v)), 3.0);
    float box = smoothstep(0.52, 0.60, r.y) * smoothstep(0.62, 0.50, abs(r.x - 0.35 * ffSun.x)) * smoothstep(-0.2, 0.05, r.z);
    float sky = smoothstep(-0.15, 0.9, r.y);
    outgoingLight += vK * (vec3(1.0) * box * 0.34 + vec3(0.72, 0.86, 1.0) * sky * (0.05 + 0.34 * fres)); outgoingLight *= 1.0 + vK * 0.05; }`,knete:"{ vec3 v = normalize(vViewPosition); float wrapped = 0.5 + 0.5 * dot(normal, normalize(ffSun + vec3(0.0, 0.0, 0.35))); outgoingLight = mix(outgoingLight, diffuseColor.rgb * (0.42 + 0.72 * wrapped) + 0.05 * pow(1.0 - max(0.0, dot(normal, v)), 2.0), 0.75 * vK); }",holz:"",papier:""},a4="outgoingLight = mix(outgoingLight, diffuseColor.rgb * (0.86 + 0.3 * pow(max(0.0, dot(normal, normalize(vViewPosition))), 1.5)) + 0.05, 0.92 * vK);";function Vl(e,t,n=!1){let i=gn,r=e.onBeforeCompile,s={ballon:[3158064,48],spielzeug:[6316128,90],knete:[657930,12],holz:[1447446,22],papier:[0,1]}[i.skin];e.specular.setHex(s[0]),e.shininess=s[1],e.onBeforeCompile=(o,l)=>{r.call(e,o,l),o.uniforms.ffK=t,o.uniforms.ffSun=os,o.vertexShader=`uniform float ffK;
varying vec3 vObj;
varying float vK;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position; vK = ffK;`);let c=i4[i.skin];o.fragmentShader=`uniform vec3 ffSun;
varying vec3 vObj;
varying float vK;
`+n4+(c??"")+`
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(r4[i.skin]??"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(c?"{ vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx); float h = ffBump(vObj), det = dot(dx, r1), hx = dFdx(h), hy = dFdy(h); normal = normalize(abs(det) * normal - vK * sign(det) * (hx * r1 + hy * r2)); }":"")).replace("#include <opaque_fragment>",(n?a4:s4[i.skin])+`
#include <opaque_fragment>`)};let a=i.skin+n+r.toString();e.customProgramCacheKey=()=>a}var{sin:fe,cos:ni,abs:zo,PI:Ui}=Math,Hn=(e)=>Math.atan2(fe(e),ni(e)),Nn=(e,t)=>Array.from({length:t-e+1},(n,i)=>e+i),Wl=(e,t,n,i,r,s=.75)=>(a,o,l,c)=>{let u=o*i;a.position.set(c.x+e*l*t*fe(u),c.y+l*r*fe(u*2),-l*n*(1-ni(u))),a.rotation.y=l*e*Math.atan2(n*fe(u),t*ni(u)),a.scale.setScalar(1-(1-s)*l)},Bf=(e,t)=>(n,i,r,s)=>{let a=1200+2*t,o=(s.y+600+t+i*e)%a-600-t;n.position.set(s.x+r*22*fe(i*2+s.x),s.y+r*(o-s.y),0)},hs=(e,t,n)=>(i,r,s,a)=>{let o=zo(fe(r*t));i.position.set(a.x,a.y+s*e*o,0),i.rotation.y=s*n*fe(r*t/2),i.scale.set(1+s*.05*(.5-o),1-s*.09*(.5-o),1)},mr=(e,t,n=0)=>(i,r,s)=>{i.rotation.z=s*e*fe(r*t-n)*Math.min(1,r)},cs=(e)=>(t,n,i)=>{t.rotation.y=i*Hn(n*e)},zf=(e)=>(t,n,i)=>{t.rotation.z=i*Hn(n*e)},Kl=(e,t,n)=>{e.rotation.z=n*(ft.nod??.1*fe(t*2)),e.rotation.y=n*(ft.look??.45*fe(t*1.1))},o4=(e)=>(t,n,i,r)=>{t.position.x=r.x+i*e*fe(n*.5)},$m=(e,t,n)=>{e.scale.setScalar(1+n*.09*fe(t*2.2))},Xl=(e,t=0)=>(n,i,r)=>{n.rotation.y=r*e*(ft.wings??.5+.75*fe(i*7-t))*Math.min(1,i)},ls=(e)=>(t,n,i)=>{t.rotation.z=i*.35*fe(n*6+e)*Math.min(1,n)*(ft.walk??1)},Zl=(e)=>(t,n,i)=>{let r=ft.scoops?.[e];if(r)t.position.x+=i*r[0],t.position.y+=i*r[1]},Ki=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},gr=()=>{},pr=(e,t,n,i,r={})=>({at:e,move:gr,drive:{speed:t,base:n,...r},parts:i,puffs:r.puffs}),ql=4,l4=(e)=>e?Ki(e.job/1.3)*(1-Ki((e.job-2.7)/1.3)):0,us=(e)=>(t,n,i,r,s)=>{t.rotation.z=i*Hn(-(s?.way??0)/e)},Bo=(e)=>(t,n,i,r,s)=>{t.rotation.z=i*e*l4(s)},$l=(e,t,n)=>{e.scale.y=1+n*.35*zo(fe(t*6))},Rt=(e,t,n,i,r=112)=>({areas:[e,t],box:!0,pair:!0,depth:28,z:r,at:n,move:us(i)}),c4=new U(1,.2,0).normalize(),u4=6;function Yl(e){let t=e?.job??0,n=(i,r)=>Ki((t-i)/(r-i));return{boom:-.2*n(0,1)+.5*n(1.8,2.8)-.3*n(5,6),stick:.3*n(0,.9)-.55*n(.9,1.9)+.25*n(5,6),bucket:-.5*n(1,2)+1.3*n(3.6,4.3)-.8*n(5,6),turn:-.75*n(2.6,3.6)+.75*n(4.5,5.7)}}var h4=(e,t,n)=>{let i=(e.userData.mid??0)*n;e.rotation.z=t,e.position.x+=i*fe(t),e.position.y+=i*(1-ni(t))},f4=(e,t,n,i)=>{let r=Math.max(0,Math.min(1,(t%2.8-.7)/1.3)),s=Math.floor(t/2.8)%2?1:-1,a=1-.3*n;e.position.set(i.x,i.y+n*1050*r*(1-r),0),e.rotation.y=-n*.35,e.scale.setScalar(a),h4(e,n*Hn(s*2*Ui*Ki(r)),a)},d4=(e,t,n,i)=>{let r=zo(fe(t*4.2)),s=1-.25*n;e.position.set(i.x+n*230*fe(t*1.4),i.y+n*80*r,0),e.rotation.set(0,n*.75*fe(t*2.1),n*.14*fe(t*4.2)),e.scale.set(s*(1+n*.06*(.5-r)),s*(1-n*.14*(.5-r)),s)},p4=(e,t,n,i)=>{let r=Ki(t%6/1.8)*(1-Ki((t%6-4)/1.8)),s=Math.min(1,t);e.position.set(i.x*(1-.5*n*r),i.y-n*r*i.y*.3,n*(620*r-500*s)),e.rotation.set(n*.12*r*fe(t*3),n*.8*fe(t*1.9),n*.1*fe(t*2.7)*r)},m4=(e,t,n,i)=>{let r=t*1.2;e.position.set(i.x*(1-n*Math.min(1,t))+n*420*fe(r),i.y+n*50*zo(fe(t*4)),-n*420*(1-ni(r))),e.rotation.y=n*Hn(t*2.6),e.scale.setScalar(1-.35*n)},g4=(e,t,n,i)=>{let r=(i.x+1500+(Math.floor(t/3.4)+Ki((t%3.4-.9)/2.2))*3e3)%3e3-1500,s=t%3.4<.9?fe(t%3.4/.9*Ui):0;e.position.set(i.x+n*(r-i.x)-n*70*s,i.y+n*30*zo(fe(t*9)),0),e.rotation.set(0,-n*.4,n*(.1*s-.05)),e.scale.setScalar(1-.28*n)},jl=(e,t,n,i,r=.5)=>(s,a,o,l)=>{let c=a*n,u=Math.min(1,a/1.5);s.rotation.order="YZX",s.position.set(l.x*(1-o*u)+o*e*fe(c),l.y+o*u*i*fe(c*2),-o*(150+t*(1-ni(c)))),s.rotation.set(-o*u*.45,o*Math.atan2(t*fe(c),e*ni(c)),o*u*.25*ni(c*2)),s.scale.setScalar(1-(1-r)*o)},Ql=(e,t)=>(n,i,r,s)=>{let a=i*i/(i+1)*e,l=(s.x+1500+a)%3e3-1500;n.position.set(s.x+r*(l-s.x),s.y+r*t*l/1500,-200*r),n.rotation.set(r*.12*fe(i),-r*.3,r*Math.atan2(t,1500)),n.scale.setScalar(1-.45*r)},x4=[jl(620,480,.9,60),Ql(620,0),jl(420,700,1.1,130),Ql(520,260)],Jl=(e,t,n)=>(i,r,s,a)=>{let o=(a.x+1400+e*r*r/(r+1))%2800-1400;i.position.set(a.x+s*(o-a.x),a.y-s*(60+t*fe(r*2)),-170*s),i.rotation.set(0,-s*.3,s*n*fe(r*2+.6))},Ym=[f4,d4,p4,m4,g4];function Jm(e,t,n){if(!t||e.stay)return e.move;let i=e.others??Ym;return i[(t-1+n)%i.length]}var Km=(e,t,n)=>{e.scale.setScalar(1+n*.05*fe(t*2.2))},jm=(e,t,n)=>{e.rotation.set(n*.16*fe(t*1.1),n*.3*fe(t*.8),0)},Qm=(e,t,n)=>{e.rotation.z=-n*Hn(t*.32),e.scale.setScalar(1+n*.07*fe(t*2.2-.9))},en=(e)=>({light:!0,stay:!0,move:Km,parts:[{areas:[e],only:"first",depth:74,glow:!0,move:jm},{areas:[e],only:"rest",depth:20,glow:!0,move:Qm}]}),ln=(e,t)=>({stay:!0,move:o4(t),parts:[{areas:[e],depth:60}]}),cn=(e,t,n,i={})=>({at:i.pivot,stay:i.stay,move:n,parts:[{areas:e,depth:t,...i}]}),eg=[20,1040,1560,150],tg={auto:[10,800,200,90],zug:[20,1056,1560,134],gueterzug:[20,1056,1560,134],rennen:[20,350,1560,50]},ng={fisch:[{move:Wl(-1,330,450,.9,45),parts:[{areas:[4,5,6,7,8,9,11],solid:[6,7,8,9,11],depth:185,ink:[0],black:[0],wave:30},{areas:[3],depth:26,at:[1130,600],under:[6,8],wave:60,move:(e,t,n)=>{e.rotation.y=n*.65*fe(t*7)*Math.min(1,t)}},{areas:[10],depth:16,pair:!0,z:168,at:[600,605],move:(e,t,n)=>{e.rotation.y=-n*e.userData.side*(.55+.4*fe(t*5))*Math.min(1,t)}}]},...Nn(12,16).map((e)=>cn([e],30,Bf(90+e*37%70,60),{stay:!0}))],schmetterling:[{at:[800,640],move:(e,t,n,i)=>{e.position.set(i.x+n*260*fe(t*.8),i.y+n*(110*fe(t*1.6)+18*fe(t*7)),-n*250*(1-ni(t*.8))),e.rotation.set(-n*.45,n*.6*fe(t*.8),-n*.2*fe(t*.8)),e.scale.setScalar(1-.25*n)},parts:[{areas:[2,8,10],depth:18,z:-6,at:[795,640],move:Xl(1,.7)},{areas:[3,9,11],depth:18,z:-6,at:[805,640],move:Xl(-1,.7)},{areas:[0,4,6],depth:20,z:6,at:[795,560],under:[2],move:Xl(1)},{areas:[1,5,7],depth:20,z:6,at:[805,560],under:[3],move:Xl(-1)},{areas:[12,13,14,15],depth:78,ink:[0,1,2],black:[0,1,2,3]}]}],katze:[{at:[800,1090],move:hs(70,3,.7),ground:[1128,270],parts:[{areas:[1],depth:52,at:[1060,890],move:mr(.35,4)},{areas:[2,3],depth:175,under:[13,14]},{areas:[13],depth:75,z:110,at:[660,1080]},{areas:[14],depth:75,z:110,at:[940,1080]},{areas:Nn(4,12),solid:Nn(8,12),depth:215,z:40,at:[800,700],ink:[0,1],black:[0,1],move:Kl}]},cn([15,16],115,(e,t,n,i)=>{let r=560*(1-ni(t*.8));e.position.set(i.x+n*r,i.y,n*330*Math.min(1,t)),e.rotation.z=n*Hn(-r/120)})],dino:[en(0),{at:[780,1080],move:Wl(-1,260,420,.7,14,.8),ground:[1085,400],parts:[{areas:[2,3,4,5,6,9,10,13,14,15,16],solid:[9,10,13,14,15,16],depth:185,under:[11,12],ink:[0],black:[0,1]},{areas:[11],depth:62,z:105,at:[565,850],ink:[2],move:ls(0)},{areas:[12],depth:62,z:105,at:[925,860],ink:[3],move:ls(Ui)},{areas:[7],depth:62,z:-105,at:[680,840],under:[11],move:ls(Ui)},{areas:[8],depth:62,z:-105,at:[1040,840],under:[12],move:ls(0)}]},cn([17],25,mr(.15,2),{ink:[1],pivot:[210,1130]})],haus:[en(0),ln(1,160),{at:[830,1020],move:hs(60,3.4,.55),parts:[{areas:Nn(3,9),depth:130,ink:[0],black:[0]}]},cn(Nn(10,14),90,mr(.12,1.7),{solid:Nn(11,14),pivot:[260,1040]}),cn(Nn(16,21),24,mr(.3,3),{ink:[1],pivot:[1370,1160]})],auto:[en(0),ln(1,-170),{at:[815,1020],move:gr,drive:{speed:720,base:630},puffs:[225,860],parts:[{areas:[11,12,13,14,19],box:!0,depth:132,cut:[15,16],ink:[0,1]},{areas:[8,9,10],box:!0,depth:100,on:0,at:[815,640],under:[11]},Rt(15,17,[500,890],130),Rt(16,18,[1130,890],130)]}],bagger:[en(0),{at:[540,1030],move:gr,drive:{speed:430,base:420,work:u4,surface:"dirt",lane:0},puffs:[294,520],parts:[{areas:[3,4,5,6],box:!0,pair:!0,depth:42,z:88},{areas:[7,8,9,10,11,12],box:!0,depth:105,at:[540,860],cut:[13,16],ink:[0],move:(e,t,n,i,r)=>{e.rotation.y=n*Hn(Yl(r).turn+(ft.turn??0))}},{areas:[13,16,17],box:!0,depth:32,on:1,at:[812,802],under:[14],move:(e,t,n,i,r)=>{e.rotation.z=n*Yl(r).boom}},{areas:[14,18],box:!0,depth:26,on:2,at:[1043,346],under:[17],move:(e,t,n,i,r)=>{e.rotation.z=n*Yl(r).stick}},{areas:[15],box:!0,depth:70,on:3,at:[1184,756],ink:[1],under:[14,18],move:(e,t,n,i,r)=>{e.rotation.z=n*Yl(r).bucket}}]}],radlader:[en(0),ln(1,150),{at:[800,1005],move:gr,drive:{speed:520,base:510,work:ql,surface:"dirt",lane:0},puffs:[312,520],parts:[{areas:[3,4,5,6,7,14],box:!0,depth:105,cut:[10,11],under:[8],ink:[0]},{areas:[8],box:!0,pair:!0,depth:14,z:78,at:[850,730],under:[11,9],move:Bo(.75)},{areas:[9],box:!0,depth:150,on:1,at:[1140,870],move:Bo(-.35)},Rt(10,12,[370,870],138),Rt(11,13,[880,870],138)]}],kipper:[en(0),ln(1,-150),{at:[790,1005],move:gr,drive:{speed:560,base:820,work:ql},puffs:[1075,455],parts:[{areas:[3,9,10,11],box:!0,depth:110,cut:[12,13,14],ink:[0]},{areas:[4,5,6,7,8],box:!0,depth:125,at:[330,800],under:[12,13],move:Bo(.62)},Rt(12,15,[400,895],112),Rt(13,16,[665,895],112),Rt(14,17,[1225,895],112)]}],mischer:[en(0),ln(1,150),{at:[790,1005],move:gr,drive:{speed:480,base:840},puffs:[1075,455],parts:[{areas:[3,4,5,6,10,11,12,13],box:!0,depth:105,cut:[14,15,16],under:[7],ink:[0]},{areas:[7,8,9],bare:!0,depth:205,at:[605,560],under:[10],move:(e,t,n)=>{e.quaternion.setFromAxisAngle(c4,n*Hn(t*2.2))}},Rt(14,17,[380,895],112),Rt(15,18,[640,895],112),Rt(16,19,[1225,895],112)]}],kran:[en(0),ln(1,130),{at:[670,1030],move:(e,t,n)=>{e.scale.setScalar(1-.1*n)},others:[.35,-.5,.7].map((e)=>(t,n,i)=>{t.rotation.y=i*e*fe(n*.6),t.scale.setScalar(1-.15*i)}),parts:[{areas:[3,4],box:!0,depth:50,ink:[0],under:[8]},{areas:[5,6,7,8,9],box:!0,depth:45,at:[670,330],ink:[1],move:(e,t,n)=>{e.rotation.y=n*(ft.jib??.85*fe(t*.7))}},{areas:[10,11],box:!0,depth:85,on:1,at:[1235,325],ink:[2,3],move:(e,t,n,i)=>{e.position.x=i.x-n*380*(ft.cart??(1-ni(t*.9))/2),e.position.y=i.y-n*(ft.drop??0),e.rotation.z=n*(ft.cart===void 0?.12:.05)*fe(t*2.3)*Math.min(1,t)}}]}],walze:[en(0),ln(1,-150),{at:[760,1005],move:gr,drive:{speed:240,base:670,lane:0},puffs:[1030,480],parts:[{areas:[3,4,5,6,7,8,14],box:!0,depth:100,cut:[9,11],ink:[0,1]},{areas:[9,10],box:!0,pair:!0,depth:32,z:105,at:[430,850],move:us(155)},{areas:[11,12,13],box:!0,depth:145,at:[1100,835],move:us(172)}]}],traktor:[en(0),{at:[760,1007],move:gr,drive:{speed:380,base:650,surface:"dirt",lane:0},puffs:[1031,388],parts:[{areas:[3,4,5,6,7,8,9,10],box:!0,depth:95,cut:[11,12],ink:[0]},{areas:[11,13,15],box:!0,pair:!0,depth:40,z:125,at:[470,800],move:us(208)},Rt(12,14,[1120,885],122,105)]}],feuerwehr:[ln(0,150),en(1),{at:[780,1007],move:gr,drive:{speed:700,base:820,work:ql},parts:[{areas:[4,5,6,7,8,9,10,11,13],box:!0,depth:120,cut:[14,15],ink:[1]},{areas:[3],box:!0,depth:60,at:[190,460],ink:[0],move:Bo(.6)},{areas:[12],box:!0,depth:70,at:[1180,480],move:$l},Rt(14,16,[370,890],118),Rt(15,17,[1190,890],118)]}],zug:[en(0),{at:[810,1e3],move:gr,drive:{speed:560,base:750,surface:"rail"},puffs:[1080,310],parts:[{areas:[4,5,6,7,8,9,10,11,12,13,14],box:!0,depth:110,cut:[15,16,19,20],ink:[0]},Rt(15,17,[400,870],130),Rt(16,18,[700,870],130),Rt(19,21,[960,910],90),Rt(20,22,[1155,910],90)]}],flugzeug:[en(0),ln(1,-220),ln(2,200),ln(3,-180),{at:[820,610],move:(e,t,n,i)=>{let r=t%7,s=2*Ui*Ki((r-1.5)/4);e.position.set(i.x+n*(300*fe(s)+40*fe(t)),i.y+n*(250*(1-ni(s))-200*Math.min(1,t)+18*fe(t*3)),-n*250),e.rotation.set(0,-n*.35,n*Hn(s)),e.scale.setScalar(1-.45*n)},others:x4,parts:[{areas:[4,5,6,8,9,10,11,12],solid:[5,6,8,9,10,11,12],depth:125,ink:[0],under:[13,7]},{areas:[13],box:!0,pair:!0,depth:9,z:70,at:[1010,655],move:(e,t,n)=>{e.rotation.x=-n*e.userData.side*1.15}},{areas:[7],box:!0,pair:!0,depth:7,z:25,at:[350,600],move:(e,t,n)=>{e.rotation.x=-n*e.userData.side*1.1}},{areas:[14,15,16],depth:26,at:[1412,620],move:(e,t,n)=>{e.rotation.x=n*Hn(t*17)}}]}],rennwagen:[en(0),ln(1,-160),pr([740,1005],1050,795,[{areas:[5,8,9,10],box:!0,depth:82,cut:[11,12],ink:[0],under:[6]},{areas:[3,4],depth:78,on:0,at:[740,690],under:[5,10]},{areas:[6],box:!0,depth:138,on:0,at:[250,640],under:[5]},{areas:[7],box:!0,depth:142,on:0,at:[1400,905]},Rt(11,13,[335,865],140,122),Rt(12,14,[1130,865],140,122)],{surface:"race",chase:0})],rennen:[en(0),ln(1,120),cn([4,5],14,mr(.1,3),{pivot:[620,330],stay:!0}),cn([6,7],14,mr(.1,3,1),{pivot:[1070,330],stay:!0}),...[[8,430,670,1,-1.2],[18,1110,880,1.05,0],[28,480,1130,1.1,1.2]].map(([e,t,n,i,r],s)=>pr([t,n],900,375*i,[{areas:[e+1,e+2,e+3,e+4,e+5],box:!0,depth:44,cut:[e+6,e+7]},{areas:[e],box:!0,depth:28,on:0,at:[t+20*i,n-150*i],under:[e+1]},Rt(e+6,e+8,[t-190*i,n-66*i],66*i,58),Rt(e+7,e+9,[t+185*i,n-66*i],66*i,58)],{surface:"race",lane:r,chase:s*2.1}))],polizei:[en(0),ln(1,-160),pr([800,1005],900,730,[{areas:[5,6,7,8,9,10,11],box:!0,depth:125,cut:[12,13],ink:[0,1]},{areas:[3,4],box:!0,depth:95,at:[742,440],move:$l},Rt(12,14,[440,880],126),Rt(13,15,[1170,880],126)],{puffs:[165,870]})],krankenwagen:[en(0),ln(1,140),pr([790,1005],820,780,[{areas:[4,5,6,7,8,9,10,11],box:!0,depth:125,cut:[12,13],ink:[0]},{areas:[3],box:!0,depth:80,at:[865,350],move:$l},Rt(12,14,[400,885],122),Rt(13,15,[1180,885],122)])],bus:[en(0),ln(1,-150),pr([675,1005],560,510,[{areas:Nn(3,12),box:!0,depth:130,cut:[13,14],ink:[0]},Rt(13,15,[420,885],122),Rt(14,16,[930,885],122)],{puffs:[125,860]})],motorrad:[en(0),ln(1,-150),pr([795,1005],950,830,[{areas:[3,5],box:!0,depth:34,at:[380,850],under:[7,8,9,10,11,12,16],move:us(155)},{areas:[4,6],box:!0,depth:30,at:[1210,850],under:[7],move:us(155)},{areas:[7],box:!0,pair:!0,depth:8,z:46,under:[13,15,12]},{areas:[8,9,10,11],box:!0,depth:44,under:[16,12]},{areas:[12,13],box:!0,depth:56,under:[14,15,16]},{areas:[14],depth:95,under:[15,17,18,12]},{areas:[15],pair:!0,depth:26,z:78},{areas:[16],pair:!0,depth:32,z:66},{areas:[17,18],depth:88,move:(e,t,n)=>{e.rotation.z=n*.06*fe(t*1.7)}}],{lean:1,puffs:[290,880]})],monstertruck:[en(0),ln(1,-140),pr([785,1005],620,730,[{areas:[3],box:!0,depth:70,under:[10,11],dark:!0},{areas:[4,5,6,7,8,9],box:!0,depth:120,at:[785,640],under:[10,11],ink:[0,1],move:(e,t,n)=>{e.rotation.z=n*.03*fe(t*3)}},{areas:[10,12],box:!0,pair:!0,depth:62,z:170,at:[420,790],move:us(215)},{areas:[11,13],box:!0,pair:!0,depth:62,z:170,at:[1150,790],move:us(215)}],{surface:"dirt",lane:0,puffs:[317,320]})],muellauto:[en(0),ln(1,130),pr([760,1005],520,795,[{areas:[3,4,6,8,9,10,11],box:!0,depth:115,cut:[13,14,15],ink:[0]},{areas:[5,7],box:!0,depth:112,at:[330,290],move:Bo(-.95)},{areas:[12],box:!0,depth:40,at:[1135,470],move:$l},Rt(13,16,[420,895],112),Rt(14,17,[680,895],112),Rt(15,18,[1215,895],112)],{work:ql})],gueterzug:[en(0),ln(1,160),...[[90,5,8],[590,14,17]].map(([e,t,n])=>pr([e+200,1e3],480,220,[{areas:[n,n+1],box:!0,depth:84,cut:[n+2,n+3]},t===5?{areas:[5,6,7],depth:78,under:[8]}:{areas:[14,15,16],box:!0,depth:60,under:[17]},Rt(n+2,n+4,[e+90,940],60,90),Rt(n+3,n+5,[e+310,940],60,90)],{surface:"rail",size:1.15})),pr([1300,1e3],480,260,[{areas:[23,24,25,26,27,28,29,30],box:!0,depth:88,cut:[31,32,33]},Rt(31,34,[1170,935],65,92),Rt(32,35,[1300,935],65,92),Rt(33,36,[1430,935],65,92)],{surface:"rail",size:1.15,puffs:[1385,540]})],hubschrauber:[en(0),ln(1,200),ln(2,-220),ln(3,180),{at:[787,600],move:jl(480,260,.7,50,.62),others:[Ql(480,0),jl(420,500,.9,110,.65),Ql(420,280)],parts:[{areas:[7,8,9,10,11,12],solid:[9,10,11,12],depth:170,under:[13,14,15,16]},{areas:[4],box:!0,pair:!0,depth:12,z:105},{areas:[5,6],box:!0,pair:!0,depth:10,z:95,under:[4]},{areas:[13,14],box:!0,depth:26,at:[787,252],move:(e,t,n)=>{e.rotation.y=n*Hn(t*15),e.scale.y=1-.65*n}},{areas:[15,16],box:!0,depth:8,z:34,at:[180,340],move:(e,t,n)=>{e.rotation.z=n*Hn(t*19)}}]}],schildkroete:[en(0),ln(1,150),{at:[760,1040],move:Wl(1,300,380,.45,0,.75),parts:[{areas:[3,7,8,9,10,11,12,13],solid:[7,8,9,10,11,12,13],depth:220,under:[6,14,15]},{areas:[6,16,17],solid:[6],depth:85,at:[1040,800],ink:[0],black:[0],under:[7,8],move:(e,t,n)=>{e.rotation.z=n*.12*fe(t*1.7),e.position.x-=n*90*Ki(fe(t*.7)*3-2)}},{areas:[14],depth:50,z:120,at:[530,870],ink:[1],move:ls(0)},{areas:[15],depth:50,z:120,at:[810,870],ink:[2],move:ls(Ui)},{areas:[4],depth:50,z:-120,at:[405,860],under:[14,8],move:ls(Ui)},{areas:[5],depth:50,z:-120,at:[925,860],under:[15,8],move:ls(0)}]}],pinguin:[en(0),{at:[770,1100],move:(e,t,n,i)=>{e.position.set(i.x+n*260*fe(t*.7),i.y,-n*200),e.rotation.set(0,n*.7*ni(t*.7)*Math.min(1,t),n*.13*fe(t*5)*Math.min(1,t)),e.scale.setScalar(1-.12*n)},parts:[{areas:[8,9,10,11,12,13,14,15,16,17,18],solid:[8,13,16,17,18],depth:200,black:[0,1],under:[6,7]},{areas:[4],depth:45,z:60,under:[8],move:(e,t,n)=>{e.position.y+=n*45*Math.max(0,fe(t*5))*Math.min(1,t)}},{areas:[5],depth:45,z:60,under:[8],move:(e,t,n)=>{e.position.y+=n*45*Math.max(0,-fe(t*5))*Math.min(1,t)}},{areas:[6],depth:32,at:[545,590],under:[8],move:(e,t,n)=>{e.rotation.z=-n*(.4+.35*fe(t*5))*Math.min(1,t)}},{areas:[7],depth:32,at:[995,590],under:[8],move:(e,t,n)=>{e.rotation.z=n*(.4+.35*fe(t*5))*Math.min(1,t)}}]},cn([19],45,(e,t,n,i)=>{let r=Math.max(0,t%3-1)/2;e.position.set(i.x,i.y+n*1300*r*(1-r),150*n),e.rotation.z=n*Hn(2*Ui*Ki(r))},{black:[2],stay:!0})],eule:[{...cn([0],110,$m,{stay:!0,glow:!0}),light:!0},...Nn(1,5).map((e)=>cn([e],22,cs(.8+e*.2),{stay:!0})),{at:[800,660],move:(e,t,n,i)=>{let r=t*.8,s=Math.min(1,t);e.position.set(i.x+n*420*fe(r),i.y+n*s*(90+60*fe(r*2)+22*fe(t*7)),-n*350*(1-ni(r))),e.rotation.set(0,n*.8*fe(r),-n*.25*ni(r)*s),e.scale.setScalar(1-.25*n)},parts:[{areas:[11,12,13,14,15,16,17,18,19],solid:[11,17],depth:170,ink:[0,1],black:[0,1]},{areas:[9],depth:34,z:-10,at:[590,560],under:[11],move:(e,t,n)=>{e.rotation.z=-n*(.8+.7*fe(t*7))*Math.min(1,t)}},{areas:[10],depth:34,z:-10,at:[1010,560],under:[11],move:(e,t,n)=>{e.rotation.z=n*(.8+.7*fe(t*7))*Math.min(1,t)}}]}],roboter:[en(0),cn([1],40,cs(1.4),{stay:!0}),{at:[800,1090],move:(e,t,n,i)=>{e.position.set(i.x+n*200*fe(t*.8),i.y,-n*250),e.rotation.y=n*.7*fe(t*1.3)},parts:[{areas:[13,14,19,20,21,22,23],box:!0,depth:120,ink:[1],under:[15]},{areas:[3,4,15,16,17,18,24,25],box:!0,depth:105,at:[800,480],ink:[0],black:[0,1],move:(e,t,n)=>{let i=Math.floor(t/1.2),r=Ki(t%1.2/.35),s=[0,.7,0,-.7,0,2*Ui];e.rotation.y=n*Hn(s[i%6]%(2*Ui)+(s[(i+1)%6]-s[i%6]%(2*Ui))*r)}},{areas:[5,6],box:!0,depth:50,at:[450,600],under:[14],move:(e,t,n)=>{e.rotation.x=n*1.1*fe(t*4)*Math.min(1,t)}},{areas:[7,8],box:!0,depth:50,at:[1150,600],under:[14],move:(e,t,n)=>{e.rotation.x=-n*1.1*fe(t*4)*Math.min(1,t)}},{areas:[9,11],box:!0,depth:60,at:[665,880],under:[14],move:(e,t,n)=>{e.rotation.x=-n*.4*fe(t*4)*Math.min(1,t)}},{areas:[10,12],box:!0,depth:60,at:[935,880],under:[14],move:(e,t,n)=>{e.rotation.x=n*.4*fe(t*4)*Math.min(1,t)}}]}],marienkaefer:[cn([1,2,3,4,5,6,7,8],40,zf(.6),{pivot:[270,260]}),{at:[800,660],move:(e,t,n,i)=>{e.position.set(i.x+n*330*fe(t*.8),i.y+n*(150*fe(t*1.3)+12*fe(t*19)),-n*420*Math.min(1,t)),e.rotation.set(-n*.6,n*.35*fe(t*.8),-n*.45*fe(t*.8+.4))},parts:[{areas:[9,10,19,20],depth:90,z:-20,ink:[0,1,2,3,4],black:[0,1,2,3],under:[11,12],dark:!0},{areas:[11,13,14,15],depth:85,z:30,at:[800,350],move:(e,t,n)=>{let i=Math.min(1,t)*n;e.rotation.z=-i*(.55+.12*fe(t*24)),e.rotation.y=-i*.35}},{areas:[12,16,17,18],depth:85,z:30,at:[800,350],move:(e,t,n)=>{let i=Math.min(1,t)*n;e.rotation.z=i*(.55+.12*fe(t*24)),e.rotation.y=i*.35}}]}],krake:[{at:[800,560],move:(e,t,n,i)=>{e.position.set(i.x+n*160*fe(t*.7),i.y+n*(50+80*fe(t*1.8)),-n*250),e.rotation.y=n*.6*fe(t*.9)},parts:[{areas:[7,8,9,10,11,12,13,14],depth:190,ink:[0],black:[0,1],move:(e,t,n)=>{let i=n*.07*fe(t*3.6);e.scale.x=1+i,e.scale.y=1-i}},...[[1,600,640,1],[2,660,665,1],[3,750,670,1],[4,1e3,640,-1],[5,940,665,-1],[6,850,670,-1]].map(([e,t,n,i],r)=>({areas:[e],depth:48,z:-20,at:[t,n],under:[7],move:(s,a,o)=>{s.rotation.z=o*i*.28*fe(a*3.6-r%3*.7)*Math.min(1,a),s.rotation.y=o*.3*fe(a*2+r)}}))]},...Nn(15,19).map((e)=>cn([e],30,Bf(90+e*37%70,60),{stay:!0}))],rakete:[cn([0,1,2,3],110,mr(.3,.8)),cn([4,5],80,Kl,{solid:[4]}),...Nn(6,11).map((e)=>cn([e],24,cs(1.2+e*.17))),{at:[800,620],move:(e,t,n,i)=>{Bf(1,720)(e,420*t*t/(t+1),n,i),e.position.x=i.x,e.rotation.y=n*Hn(t*1.4)},others:[(e,t,n,i)=>{let r=t*1.1*Math.min(1,t/2);e.position.set(i.x+n*520*(ni(r)-1)*.9+n*450,i.y*(1-n)+n*330*fe(r),-n*900),e.rotation.z=n*Hn(r),e.rotation.y=0,e.scale.setScalar(1-.35*n)},(e,t,n,i)=>{let s=(1700+700*t*t/(t+1.5))%3400-1700;e.position.set(i.x+n*s*.6,i.y+n*s*.8,-n*300),e.rotation.z=-n*.6435,e.scale.setScalar(1-.3*n)}],parts:[{areas:[12,13],depth:110,at:[800,935],move:(e,t,n)=>{e.scale.y=1+n*((ft.fire??0)+.18*fe(t*23)+.12*fe(t*37))}},{areas:[14,15],depth:26,z:-4},{areas:[14],depth:26,pair:!0,at:[800,800],move:(e,t,n)=>{e.rotation.y=n*e.userData.side*Ui/2}},{areas:Nn(16,20),depth:185,ink:[0]}]}],boot:[en(0),ln(1,-170),{at:[795,960],move:Jl(300,14,.07),others:[Jl(420,26,.16),Jl(220,40,.24),Jl(560,12,.05)],parts:[{areas:Nn(2,11),solid:[2,7,8,9,10,11],depth:110,cut:[12,13]}]},cn([12,13],40,(e,t,n)=>{e.scale.y=1+n*.06*fe(t*2)},{pivot:[800,1200],stay:!0})],blume:[{at:[800,1080],move:mr(.08,1.6),parts:[{areas:[1,2,3],depth:24,ink:[0,1]},{areas:Nn(4,12),solid:[12],depth:80,z:30,at:[800,400],ink:[2],black:[0,1],move:(e,t,n)=>{e.rotation.z=n*.5*fe(t*1.6),e.rotation.y=n*.4*fe(t*.9)}}]},cn([13,14],60,mr(.18,2.1,1),{solid:[14],pivot:[235,1090]}),cn(Nn(15,18),55,Wl(-1,420,420,1.5,120,1),{ink:[3],black:[2]})],eis:[{light:!0,stay:!0,at:[300,300],move:Km,parts:[{areas:[0],depth:80,glow:!0,move:jm},{areas:Nn(1,8),under:[10,12,15,16],depth:22,glow:!0,move:Qm}]},{at:[790,1090],move:hs(80,3.2,1.1),ground:[1096,260],parts:[{areas:[9],depth:26,z:-70,at:[950,480],under:[11]},{areas:[10],depth:170,at:[610,440],under:[12,13,15,16],move:Zl(0)},{areas:[11],depth:170,at:[970,440],under:[12,13,15,16],move:Zl(1)},{areas:[12,13],depth:185,z:26,at:[790,300],under:[14,15,16],move:Zl(2)},{areas:[14],depth:58,z:26,at:[790,85],ink:[0],move:Zl(3)},{areas:[15,19,20,21],depth:290},{areas:[16],depth:300,z:0},{areas:[17],depth:40},{areas:[18],depth:200}]},{at:[1370,1090],move:hs(120,4.1,.9),ground:[1096,130],parts:[{areas:[23,24,25],depth:128}]}],schneemann:[{at:[1325,1050],move:cs(1),parts:[{areas:Nn(1,5),depth:90}]},{at:[700,1130],move:hs(70,3,.8),parts:[{areas:[6,7,9,10,15,16,17,18],depth:170,ink:[0,1]},{areas:[8,11,12,13,14],depth:110,z:40,at:[700,480],ink:[2],black:[0,1],move:Kl}]},{at:[225,1040],move:hs(110,4.3,1),parts:[{areas:[19,20,21],depth:75}]}],formen:[cn([0,1,2],150,cs(1)),cn([3,4],110,cs(-1.2)),cn([5,6],90,zf(.9)),cn([7,8],90,cs(1.3)),cn([9,10],120,$m),cn(Nn(11,17),70,zf(-.8),{pivot:[1300,860]})]},b4=[hs(90,3,.8),cs(1.1),mr(.35,2.4),hs(60,4,1.2),Kl],ig=(e,t)=>{let n=[...b4,...Ym];return n[(t+e*3)%n.length]};var Gn=(e)=>Math.round(e*10)/10;function F(e,t,n,i=n,r=0){let s=r*Math.PI/180,a=Gn(Math.cos(s)*n),o=Gn(Math.sin(s)*n);return`M${Gn(e-a)} ${Gn(t-o)}A${n} ${i} ${r} 1 1 ${Gn(e+a)} ${Gn(t+o)}A${n} ${i} ${r} 1 1 ${Gn(e-a)} ${Gn(t-o)}Z`}var oe=(e,t,n,i,r=0)=>r?`M${e+r} ${t}h${n-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${i-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${2*r-n}a${r} ${r} 0 0 1 ${-r} ${-r}v${2*r-i}a${r} ${r} 0 0 1 ${r} ${-r}Z`:`M${e} ${t}h${n}v${i}h${-n}Z`;function Pn(e,t,n,i=.5,r=5){return Array.from({length:r*2},(s,a)=>{let o=-Math.PI/2+a*Math.PI/r,l=a%2?n*i:n;return`${a?"L":"M"}${Gn(e+Math.cos(o)*l)} ${Gn(t+Math.sin(o)*l)}`}).join("")+"Z"}var $s=(e,t,n)=>`M${e} ${t+n}C${e-n*1.7} ${t-n*.1} ${e-n} ${t-n*1.2} ${e} ${t-n*.4}C${e+n} ${t-n*1.2} ${e+n*1.7} ${t-n*.1} ${e} ${t+n}Z`;function ag(e,t,n,i,r,s){let a=n*Math.PI/180,o=r-i,l=(c,u)=>`${Gn(e+Math.cos(a)*(i+o*c)-Math.sin(a)*s*u)} ${Gn(t+Math.sin(a)*(i+o*c)+Math.cos(a)*s*u)}`;return`M${l(0,0)}C${l(0,.75)} ${l(.12,1)} ${l(.35,.95)}C${l(.6,.85)} ${l(.98,.65)} ${l(1,0)}C${l(.98,-.65)} ${l(.6,-.85)} ${l(.35,-.95)}C${l(.12,-1)} ${l(0,-.75)} ${l(0,0)}Z`}var y4=8,tn=(e,t,n)=>F(e,t,Gn(n*.84))+Wa(y4,(i)=>ag(e,t,i+22.5,n*1.08,n*1.6,n*.21)).join(""),un=(e,t,n)=>`M${e-1.5*n} ${t+.6*n}a${.6*n} ${.6*n} 0 0 1 ${.1*n} ${-1.2*n}a${.9*n} ${.9*n} 0 0 1 ${1.7*n} ${-.4*n}a${.75*n} ${.75*n} 0 0 1 ${1.1*n} ${1.6*n}Z`,Wa=(e,t)=>Array.from({length:e},(n,i)=>t(i*360/e)),ec=(e,t,n,i)=>[Gn(e+Math.cos(i*Math.PI/180)*n),Gn(t+Math.sin(i*Math.PI/180)*n)],_4=(e)=>e.replace(/(-?[\d.]+) (-?[\d.]+)/g,(t,n,i)=>`${1600-Number(n)} ${i}`),ii=(e,t,n,...i)=>[...i.map((r)=>F(r,e,t)),...i.map((r)=>F(r,e,n))],rg=["M560 590C430 640 330 620 280 540C250 490 190 520 200 580C220 720 420 780 620 690Z","M600 640C540 780 440 850 330 840C270 835 260 900 320 920C480 960 660 860 720 690Z","M700 660C690 820 640 920 560 980C510 1020 560 1080 620 1050C740 990 800 850 800 680Z"],v4=(e,t,n,i)=>e.replace(/(-?[\d.]+) (-?[\d.]+)/g,(r,s,a)=>`${Gn(t+Number(s)*i)} ${Gn(n+Number(a)*i)}`),kf=(e,t,n)=>[F(e+20*n,t-185*n,46*n),...["M-300 -70C-300 -130 -250 -145 -190 -150L-70 -155C-30 -165 0 -170 30 -165L110 -165C200 -150 290 -120 325 -75C335 -50 320 -35 295 -35L-280 -35C-295 -40 -300 -50 -300 -70Z","M-345 -245L-195 -245L-195 -205L-225 -205L-220 -145L-265 -140L-272 -205L-345 -205Z","M250 -60L370 -60L370 -22L250 -22Z","M-90 -95L240 -95L275 -62L-90 -62Z"].map((i)=>v4(i,e,t,n)),F(e-60*n,t-112*n,32*n),...ii(t-66*n,66*n,30*n,e-190*n,e+185*n)],sg=(e)=>[oe(e,730,400,170,14),oe(e+385,860,95,26,8),...ii(940,60,26,e+90,e+310)],xr={leer:{name:"Leeres Blatt",areas:[]},"leer-2":{name:"Zweites leeres Blatt",areas:[]},bagger:{name:"Bagger",areas:[tn(210,200,100),"M0 1015C400 985 900 1035 1600 1000V1200H0Z","M1270 1012C1300 900 1370 850 1430 850S1560 920 1590 1002Z",oe(220,880,640,150,75),F(305,955,46),F(540,955,46),F(775,955,46),oe(430,835,220,50,10),"M230 620H510V840H200V660C200 635 210 620 230 620Z",oe(270,530,48,95,8),"M500 420H690L760 640V840H500Z","M535 462H668L718 630V690H535Z","M755 745H860V840H755Z","M775 805L985 330C1000 295 1045 285 1075 315L1100 345L1045 400L1022 388L855 830Z","M1005 330L1078 298L1218 745L1150 778Z","M1130 752L1235 728C1268 800 1255 885 1190 925L1025 905L1058 862L1112 850Z",F(812,802,24),F(1043,346,22),F(1184,756,20)],ink:["M235 690H470M235 740H470M235 790H470","M1025 905L1000 930M1080 912L1062 940M1135 919L1122 947"]},radlader:{name:"Radlader",areas:[tn(1370,210,105),un(330,200,80),"M0 1005H1600V1200H0Z","M250 620H560V870H240C215 870 205 850 205 820V670C205 635 220 620 250 620Z","M540 400H810V870H540Z",oe(510,350,330,55,18),oe(578,440,196,210,12),"M790 690H985V870H790Z","M850 690L1160 835L1130 905L820 760Z","M1115 790L1185 765L1215 925H1420L1395 990H1160C1110 935 1095 860 1115 790Z",...ii(870,138,62,370,880),oe(290,530,44,95,8)],ink:["M240 690H480M240 735H460"]},kipper:{name:"Kipplaster",areas:[tn(200,190,95),un(1330,210,85),"M0 1005H1600V1200H0Z",oe(230,810,1150,70,10),"M250 490C330 380 440 330 520 350C600 280 720 300 770 350C860 340 930 410 960 490Z","M170 480H1020L965 800H320Z","M370 540H430L470 745H415Z","M590 540H650V745H590Z","M820 540H880L845 745H790Z","M1050 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1050Z","M1090 512H1225C1245 512 1255 522 1265 545L1310 655H1090Z",F(1368,765,25,32),...ii(895,112,48,400,665,1225)],ink:["M1090 710H1150"]},mischer:{name:"Betonmischer",areas:[tn(1400,190,95),un(330,170,75),"M0 1005H1600V1200H0Z",oe(200,810,1180,70,10),"M205 610L262 635L165 800L105 770Z",oe(850,690,90,125),"M300 700H400V815H300Z","M245 570C235 500 285 440 360 430L740 318C860 300 960 400 960 540S880 775 770 765L400 745C315 735 255 660 245 570Z","M470 398L560 371C640 500 650 640 600 756L515 751C560 630 550 510 470 398Z","M700 330L775 316C875 450 885 640 800 764L725 761C795 620 795 470 700 330Z","M170 370H330L300 490H215Z","M1050 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1050Z","M1090 512H1225C1245 512 1255 522 1265 545L1310 655H1090Z",F(1368,765,25,32),...ii(895,112,48,380,640,1225)],ink:["M1090 710H1150"]},kran:{name:"Kran",areas:[tn(1400,130,80),un(260,640,85),"M0 1010C400 980 1000 1030 1600 1000V1200H0Z",oe(520,940,300,90,12),oe(620,330,100,612),"M635 250L670 90L705 250Z","M250 250H1500L1470 330H250Z",oe(270,328,150,140,10),oe(722,328,125,130,14),oe(752,352,72,62,8),oe(1130,690,210,180,8),"M1165 640H1305L1290 692H1180Z",oe(1040,880,400,145),oe(1090,920,80,105),oe(1240,920,130,60)],ink:["M620 440L720 540L620 640L720 740L620 840L720 940M620 540H720M620 640H720M620 740H720M620 840H720","M340 330L420 250L500 330L580 250L660 330L740 250L820 330L900 250L980 330L1060 250L1140 330L1220 250L1300 330L1380 250L1450 330M670 90L1200 250M670 90L330 250","M1235 330V640","M1130 750H1340M1130 810H1340M1200 690V750M1270 750V810M1200 810V870"]},walze:{name:"Straßenwalze",areas:[tn(220,190,95),un(1280,230,90),"M0 1005H1600V1200H0Z",oe(400,360,36,290),oe(720,360,36,260),oe(340,310,470,62,22),"M480 480C480 460 540 460 545 480L560 580H650V650H480Z","M300 640H700L770 590H1000C1040 590 1060 620 1060 660V860H300Z",oe(820,640,180,90,10),...ii(850,155,68,430),F(1100,835,172),F(1100,835,110),F(1100,835,44),oe(1010,490,40,105,8)],ink:["M850 640V730M890 640V730M930 640V730M970 640V730","M640 560L690 510M665 485L715 535"]},traktor:{name:"Traktor",areas:[tn(1370,200,110),"M0 760C300 640 600 740 900 690S1400 640 1600 720V1010H0Z","M0 1005H1600V1200H0Z","M420 330H740L770 600V820H400V560Z",oe(370,280,420,58,20),"M455 375H700L722 590H440Z","M755 560H1170C1220 560 1245 590 1245 640V820H755Z",oe(1190,620,56,150,8),oe(1010,400,42,162,8),F(1140,620,26),"M830 640H1080V730H830Z",F(470,800,208),F(1120,885,122),F(470,800,105),F(1120,885,55),F(470,800,34)],ink:["M870 640V730M920 640V730M970 640V730M1020 640V730"]},feuerwehr:{name:"Feuerwehrauto",areas:[un(320,180,80),tn(1390,180,90),"M0 1005H1600V1200H0Z","M160 390H1060V460H160Z","M150 480H1020V880H150Z",oe(200,530,220,200,10),oe(460,530,220,200,10),oe(720,530,220,200,10),oe(150,770,870,56),"M1010 480H1290C1330 480 1350 500 1365 540L1410 700V880H1010Z","M1050 525H1160V680H1050Z","M1195 525H1285C1305 525 1315 535 1322 555L1362 680H1195Z","M1130 480V440C1130 415 1230 415 1230 440V480Z",F(1372,770,26,32),...ii(890,118,50,370,1190)],ink:["M230 390V460M300 390V460M370 390V460M440 390V460M510 390V460M580 390V460M650 390V460M720 390V460M790 390V460M860 390V460M930 390V460M1000 390V460","M200 580H420M200 630H420M200 680H420M460 580H680M460 630H680M460 680H680M720 580H940M720 630H940M720 680H940"]},zug:{name:"Dampflok",areas:[tn(1400,190,100),"M0 800C300 690 700 780 1000 740S1400 700 1600 780V1000H0Z",oe(-20,1e3,1640,44),"M0 1044H1600V1200H0Z","M1010 330H1150L1115 520H1045Z","M780 520C780 430 900 430 900 520Z",oe(540,510,680,270,60),oe(660,510,50,270),oe(950,510,50,270),oe(250,330,320,450),oe(205,270,410,66,24),oe(310,390,200,170,14),oe(230,775,1020,80,10),"M1240 790H1320L1420 985H1240Z",F(1225,645,34,62),...ii(870,130,58,400,700),...ii(910,90,38,960,1155)],ink:["M1275 800V985M1320 830V985M1365 890V985"]},flugzeug:{name:"Flugzeug",areas:[tn(220,210,110),un(1330,260,95),un(330,960,95),un(1180,1030,80),"M330 560L200 330H320L500 540Z","M240 560C360 510 700 480 1000 480C1220 480 1380 540 1400 620C1390 700 1220 740 1000 740C700 740 380 700 240 560Z","M1180 497C1290 515 1370 560 1396 605H1230C1200 605 1180 590 1180 560Z","M270 575L150 640H290L420 620Z",F(560,595,34),F(690,590,34),F(820,587,34),F(950,586,34),F(1080,588,34),"M940 650L640 900H780L1090 660Z",F(1405,620,32),F(1418,510,22,85),F(1418,730,22,85)],ink:["M1250 690C1290 690 1320 675 1335 655"]},rennwagen:{name:"Rennwagen",areas:[tn(230,200,100),un(1290,230,95),"M0 1005H1600V1200H0Z",F(740,610,92),"M752 560H824C838 590 838 625 826 652H752Z","M170 830C170 740 230 700 330 695L560 680C620 660 690 650 760 655L900 660C1100 690 1300 750 1450 850C1465 880 1450 910 1420 910H230C190 910 170 880 170 830Z","M90 500H380V575H325L335 700H240L230 575H90Z",oe(1310,880,220,54,16),"M620 790H1240C1300 810 1350 835 1385 862H620Z",F(500,790,66),"M900 662C1000 675 1090 700 1170 735L960 740Z",...ii(865,140,64,335,1130)],ink:["M485 770L505 752V828"]},rennen:{name:"Autorennen",areas:[tn(1440,120,75),un(230,130,60),oe(0,290,1600,130),oe(0,420,1600,780),"M610 60H630V330H610Z","M630 65C690 40 740 95 800 70V190C740 215 690 160 630 185Z","M1060 60H1080V330H1060Z","M1080 65C1140 40 1190 95 1250 70V190C1190 215 1140 160 1080 185Z",...kf(430,670,1),...kf(1110,880,1.05),...kf(480,1130,1.1)]},polizei:{name:"Polizeiauto",areas:[tn(230,200,100),un(1280,200,90),"M0 1005H1600V1200H0Z",oe(660,385,80,60,12),oe(745,385,80,60,12),"M170 880C160 770 190 700 310 680L450 650L590 475C610 450 640 435 680 435H920C965 435 1000 450 1030 480L1200 655C1340 670 1430 715 1440 880Z","M530 640L640 500C650 488 665 482 680 482H755V640Z","M800 640V482H915C945 482 970 490 990 510L1120 640Z","M168 770H1425C1436 800 1440 840 1440 880H170C166 840 164 800 168 770Z",Pn(780,715,48),F(1375,740,34,26),F(205,740,22,34),...ii(880,126,56,440,1170)],ink:["M778 482V860","M830 690H890"]},krankenwagen:{name:"Krankenwagen",areas:[tn(220,170,90),un(1340,220,85),"M0 1005H1600V1200H0Z",oe(800,285,130,70,14),"M150 370C150 350 160 340 180 340H980V880H150Z","M980 450H1190C1235 450 1260 470 1280 510L1355 675C1405 690 1425 715 1425 765V880H980Z","M1030 500H1180C1205 500 1220 510 1230 532L1290 665H1030Z",oe(150,740,830,60),"M530 420H620V505H705V595H620V680H530V595H445V505H530Z",oe(220,420,150,130,16),oe(770,420,150,130,16),F(1380,775,26,32),...ii(885,122,54,400,1180)],ink:["M1030 725H1090"]},bus:{name:"Bus",areas:[tn(200,160,85),un(1290,160,75),"M0 1005H1600V1200H0Z","M130 380C130 330 160 300 210 300H1340C1400 300 1430 330 1440 390L1470 700V880H130Z",oe(190,370,190,190,20),oe(415,370,190,190,20),oe(640,370,190,190,20),oe(865,370,190,190,20),oe(1100,370,140,470,16),"M1285 370H1385L1412 610H1285Z","M130 640H1100V720H130Z",F(1430,780,26,34),F(150,790,20,34),...ii(885,122,54,420,930)],ink:["M1170 370V840"]},motorrad:{name:"Motorrad",areas:[tn(230,200,100),un(1330,210,85),"M0 1005H1600V1200H0Z",F(380,850,155),F(1210,850,155),F(380,850,88),F(1210,850,88),"M970 540L1020 520L1240 845L1190 865Z",oe(300,860,470,50,22),"M480 690L960 640L900 850L780 930H640L540 850L390 870L370 830Z",F(740,800,82),"M270 640C330 600 440 620 560 660H680L660 730H440C360 730 300 700 270 640Z","M640 660C680 560 830 530 950 570L1000 660L900 730H700Z",F(1050,600,52),"M560 660C520 520 580 400 690 365L790 400C810 490 770 580 690 665Z","M700 430L765 410L880 500L1000 490L1005 540L865 560L715 500Z","M560 640H700L830 740L780 900H850V940H700V900L725 765L570 725Z",F(745,280,102),"M765 230H845C856 265 855 300 842 335H765Z"]},monstertruck:{name:"Monstertruck",areas:[tn(210,180,95),un(1360,190,80),"M0 1005H1600V1200H0Z",oe(330,640,900,70,16),"M150 460C150 440 165 430 185 430H590L690 270C700 255 715 250 735 250H960C985 250 1000 260 1015 280L1130 435C1290 445 1420 480 1430 560V660H150Z","M655 430L735 300H825V430Z","M870 430V300H950L1045 430Z","M180 600C300 480 360 600 470 510C520 600 640 480 720 560C800 500 900 520 1040 560C900 590 800 640 700 610C600 650 500 610 420 630C330 610 260 640 180 600Z",F(1390,560,28,34),oe(300,330,34,100),...ii(790,215,96,420,1150)],ink:["M850 450V640","M890 480H940"]},muellauto:{name:"Müllauto",areas:[tn(1410,190,90),un(1130,170,65),"M0 1005H1600V1200H0Z",oe(200,810,1180,70,10),"M330 330C330 290 360 270 400 270H980V810H330Z","M330 290L330 810H170L110 730V480L230 330C260 300 290 290 330 290Z",oe(395,340,520,70,12),"M150 520L270 480V640H150Z",$s(655,590,100),"M1020 470H1240C1275 470 1295 490 1312 530L1365 660C1395 668 1408 690 1408 720V860H1020Z","M1070 512H1225C1245 512 1255 522 1265 545L1310 655H1070Z",F(1368,765,25,32),oe(1090,420,90,50,12),...ii(895,112,48,420,680,1215)],ink:["M1070 710H1130"]},gueterzug:{name:"Güterzug",areas:[tn(230,180,95),un(800,210,90),"M0 700C260 560 500 640 800 600S1300 540 1600 640V1000H0Z",oe(-20,1e3,1640,44),"M0 1044H1600V1200H0Z",F(170,700,72),F(290,680,84),F(410,700,70),...sg(90),oe(610,560,110,200,10),oe(735,600,110,160,10),oe(860,540,110,220,10),...sg(590),"M1340 560H1430L1415 690H1355Z",oe(1240,670,260,200,44),oe(1090,510,180,370),oe(1065,460,230,60,22),oe(1125,565,110,110,12),oe(1080,855,440,44,10),"M1490 890H1540L1590 985H1500Z",F(1498,750,24,40),...ii(935,65,28,1170,1300,1430)]},hubschrauber:{name:"Hubschrauber",areas:[tn(1400,190,95),un(1e3,120,60),un(1280,1010,95),un(300,1050,75),oe(420,880,720,40,20),oe(560,800,34,90),oe(920,800,34,90),oe(765,270,44,120),"M620 500L160 440L130 330H210L280 420L700 430Z","M480 600C480 450 620 380 800 380C1000 380 1130 480 1150 640C1160 760 1060 820 900 820H700C560 820 480 730 480 600Z","M880 440C1010 450 1090 530 1100 650H880Z",oe(620,470,190,160,24),"M500 690H1140C1120 730 1100 755 1070 775H545C525 750 510 725 500 690Z","M300 230H1275C1295 230 1295 275 1275 275H300C280 275 280 230 300 230Z",F(787,252,40),"M155 330L175 200C185 190 200 195 200 210L190 335L215 470C210 485 195 485 185 475Z",F(180,340,26)]},schildkroete:{name:"Schildkröte",areas:[tn(1370,200,105),un(300,220,85),"M0 1000C300 970 900 1020 1600 985V1200H0Z","M190 830L60 880L200 900Z",oe(330,830,150,200,60),oe(850,830,150,200,60),"M1000 780C1060 640 1090 520 1220 500C1360 490 1430 580 1410 680C1390 780 1260 800 1190 800C1150 860 1080 900 1000 890Z","M170 860C180 580 380 390 620 390S1060 580 1070 860Z","M140 830H1100C1130 830 1130 910 1100 910H140C110 910 110 830 140 830Z","M530 480H710L780 620L710 760H530L460 620Z","M480 455L500 485L425 620H255C300 540 380 480 480 455Z","M760 455L740 485L815 620H985C940 540 860 480 760 455Z","M425 655L500 790V820H200C205 760 220 700 240 655Z","M815 655L740 790V820H1040C1035 760 1020 700 1000 655Z",oe(450,850,160,210,60),oe(730,850,160,210,60),F(1280,600,42),F(1210,690,28,20)],ink:["M1290 710C1330 720 1360 710 1385 690","M490 1030V1055M530 1035V1058M570 1030V1055","M770 1030V1055M810 1035V1058M850 1030V1055"],black:[F(1292,602,20)]},pinguin:{name:"Pinguin",areas:[tn(270,220,95),"M0 960C300 900 600 980 900 940S1400 910 1600 960V1200H0Z","M1130 940L1240 620L1330 740L1420 560L1560 930Z","M1175 810L1240 620L1310 713L1270 780L1230 750Z",F(650,1085,125,48),F(890,1085,125,48),"M530 560C420 620 350 760 380 880C450 860 530 780 560 700Z","M1010 560C1120 620 1190 760 1160 880C1090 860 1010 780 980 700Z","M770 200C930 200 1010 310 1010 450C1060 560 1080 700 1060 850C1040 1010 930 1080 770 1080S500 1010 480 850C460 700 480 560 530 450C530 310 610 200 770 200Z","M770 560C900 560 970 680 960 830C950 970 880 1040 770 1040S590 970 580 830C570 680 640 560 770 560Z","M770 345C800 270 940 280 940 400C940 490 860 520 770 520S600 490 600 400C600 280 740 270 770 345Z",F(695,385,40,46),F(845,385,40,46),"M700 445H840L770 515Z","M530 510C650 570 890 570 1010 510L1030 590C880 650 660 650 510 590Z","M870 590L960 565L1010 790L910 810Z","M590 260C600 130 680 90 770 90S940 130 950 260Z",oe(560,230,420,66,32),F(770,80,48),"M120 1090C200 1000 330 1000 400 1080L460 1030V1150L400 1105C330 1180 200 1175 120 1090Z"],black:[F(702,392,19),F(838,392,19),F(190,1075,12)]},eule:{name:"Eule",areas:[F(1350,230,130),Pn(230,180,55),Pn(480,100,38),Pn(1130,110,34),Pn(1480,520,40),Pn(150,560,36),"M-20 960C400 920 1000 980 1620 930V1030C1000 1070 400 1020 -20 1050Z","M1250 940C1290 820 1400 780 1500 800C1480 900 1390 960 1250 940Z","M150 1040C180 1130 280 1170 380 1140C350 1060 260 1020 150 1040Z","M560 520C400 540 280 700 330 920C450 900 560 820 610 700Z","M1040 520C1200 540 1320 700 1270 920C1150 900 1040 820 990 700Z","M800 270C900 270 980 240 1060 150C1100 260 1080 340 1070 420C1130 600 1100 940 800 960C500 940 470 600 530 420C520 340 500 260 540 150C620 240 700 270 800 270Z","M800 600C920 600 980 700 960 800C940 890 880 930 800 930S660 890 640 800C620 700 680 600 800 600Z",F(670,440,130),F(930,440,130),F(670,440,78),F(930,440,78),"M750 510H850L800 620Z",F(690,960,70,34),F(910,960,70,34)],ink:["M710 700C730 730 770 730 790 700C810 730 850 730 870 700","M700 790C725 820 770 820 795 790C815 820 865 820 890 790"],black:[F(680,445,38),F(920,445,38)]},roboter:{name:"Roboter",areas:[tn(230,230,110),Pn(1370,250,95),"M0 1030H1600V1200H0Z",oe(785,90,30,130),F(800,85,46),"M500 560H410C350 560 320 600 320 650V790H400V670C400 650 410 640 430 640H500Z",F(360,830,68),"M1100 560H1190C1250 560 1280 600 1280 650V790H1200V670C1200 650 1190 640 1170 640H1100Z",F(1240,830,68),oe(610,880,110,160),oe(880,880,110,160),oe(560,1010,190,80,34),oe(850,1010,190,80,34),oe(740,460,120,80),oe(490,520,620,380,50),oe(580,200,440,280,60),F(700,320,62),F(900,320,62),oe(690,405,220,42,16),oe(560,590,250,170,24),F(900,640,44),F(1010,640,44),$s(955,770,58),oe(560,800,250,50,20),oe(535,280,46,120,12),oe(1019,280,46,120,12)],ink:["M745 405V447M800 405V447M855 405V447","M590 690L640 640L690 710L740 630L780 680"],black:[F(705,325,26),F(895,325,26)]},marienkaefer:{name:"Marienkäfer",areas:["M0 1040C300 960 600 1080 900 1010S1400 980 1600 1040V1200H0Z",F(270,260,70),...Wa(6,(e)=>F(...ec(270,260,105,e),52)),F(270,260,58),F(800,660,300,330),"M620 380C600 230 700 170 800 170S1000 230 980 380C900 330 700 330 620 380Z","M795 345C520 350 430 580 470 760C510 920 680 1000 795 1000Z","M805 345C1080 350 1170 580 1130 760C1090 920 920 1000 805 1000Z",F(650,500,58),F(570,700,58),F(700,850,58),F(950,500,58),F(1030,700,58),F(900,850,58),F(725,265,34,42),F(875,265,34,42)],ink:["M730 180C710 110 660 80 610 80","M870 180C890 110 940 80 990 80","M750 325C775 345 825 345 850 325","M490 540L360 480L310 510M462 700H320L280 740M520 850L400 920L390 970","M1110 540L1240 480L1290 510M1138 700H1280L1320 740M1080 850L1200 920L1210 970"],black:[F(610,80,16),F(990,80,16),F(730,272,15),F(870,272,15)]},krake:{name:"Krake",areas:["M0 1090C300 1040 600 1120 900 1080S1400 1050 1600 1100V1200H0Z",...rg,...rg.map(_4),"M800 150C1020 150 1110 320 1080 510C1065 640 1000 710 800 710S535 640 520 510C490 320 580 150 800 150Z",F(690,430,72,84),F(910,430,72,84),F(620,560,36,24),F(980,560,36,24),F(700,260,38),F(810,225,28),F(900,280,34),F(180,330,44),F(260,200,28),F(1410,300,48),F(1330,170,26),F(1450,160,20)],ink:["M730 580C760 630 840 630 870 580"],black:[F(700,445,32),F(900,445,32)]},fisch:{name:"Fisch",areas:["M0 1040C260 960 460 1090 800 1030S1340 970 1600 1050V1200H0Z","M180 1090C120 960 240 900 180 760C300 880 220 960 270 1090Z","M1390 1090C1330 950 1450 860 1400 700C1530 850 1440 950 1490 1090Z","M1080 600C1220 470 1330 380 1430 350C1390 500 1390 700 1430 850C1330 820 1220 730 1080 600Z","M560 370C640 220 860 190 990 260C950 330 960 390 1000 450Z","M640 820C680 930 800 970 890 930C860 870 870 830 900 780Z","M240 600C360 360 640 310 840 370C980 410 1100 510 1170 600C1100 690 980 790 840 830C640 890 360 840 240 600Z","M800 361C850 520 850 680 800 841L840 830C980 790 1100 690 1170 600C1100 510 980 410 840 370Z","M960 420C1000 540 1000 660 960 780C1050 730 1120 670 1170 600C1120 530 1050 470 960 420Z","M240 600C290 500 360 440 440 400C530 520 530 690 440 800C360 760 290 700 240 600Z","M590 610C660 520 760 540 780 620C760 710 660 720 590 610Z",F(385,545,48),F(190,330,42),F(270,210,30),F(160,130,22),F(1240,180,34),F(1330,100,22)],ink:["M262 640C310 670 350 668 385 640"],black:[F(375,548,20)]},schmetterling:{name:"Schmetterling",areas:["M780 560C700 300 430 90 220 180C60 260 160 600 400 640C560 660 700 620 780 560Z","M820 560C900 300 1170 90 1380 180C1540 260 1440 600 1200 640C1040 660 900 620 820 560Z","M780 610C640 620 380 700 340 880C310 1060 520 1120 640 1020C730 940 780 760 780 610Z","M820 610C960 620 1220 700 1260 880C1290 1060 1080 1120 960 1020C870 940 820 760 820 610Z",F(360,350,105,90,30),F(1240,350,105,90,-30),F(570,470,70,50,35),F(1030,470,70,50,-35),$s(520,880,75),$s(1080,880,75),F(660,740,44),F(940,740,44),"M800 440C860 440 862 560 852 700C842 860 826 980 800 1010C774 980 758 860 748 700C738 560 740 440 800 440Z","M752 600H848L853 700H747Z","M753 800H847L836 890H764Z",F(800,380,88)],ink:["M760 304C740 200 690 140 620 130","M840 304C860 200 910 140 980 130","M762 405C785 435 815 435 838 405"],black:[F(618,130,17),F(982,130,17),F(768,365,12),F(832,365,12)]},katze:{name:"Katze",areas:["M0 1000H1600V1200H0Z","M1060 960C1300 1000 1440 860 1390 690C1360 590 1250 600 1260 690C1275 790 1200 850 1040 820Z","M560 1080C500 880 580 660 800 660S1100 880 1040 1080Z",F(800,930,130,150),"M480 430C440 270 450 150 480 100C580 130 660 200 700 270Z","M1120 430C1160 270 1150 150 1120 100C1020 130 940 200 900 270Z","M520 330C505 250 505 200 515 170C570 195 610 235 635 275Z","M1080 330C1095 250 1095 200 1085 170C1030 195 990 235 965 275Z","M800 220C1010 220 1150 340 1150 490C1150 650 1000 750 800 750S450 650 450 490C450 340 590 220 800 220Z","M750 223C770 290 780 320 800 350C820 320 830 290 850 223Z",F(650,460,62,72),F(950,460,62,72),"M755 555H845C845 595 820 610 800 615C780 610 755 595 755 555Z",F(660,1080,110,62),F(940,1080,110,62),F(250,990,120),"M150 925C220 950 300 1020 330 1080L275 1107C250 1040 190 980 130 985Z"],ink:["M800 615V650C780 690 720 690 700 655M800 650C820 690 880 690 900 655","M600 590L400 560M600 625L410 650M1000 590L1200 560M1000 625L1190 650","M630 1060V1100M690 1060V1100M910 1060V1100M970 1060V1100"],black:[F(655,468,26,44),F(945,468,26,44)]},dino:{name:"Dinosaurier",areas:[tn(1330,210,100),"M0 960C300 880 620 940 900 930S1400 880 1600 950V1200H0Z","M560 620L590 480L690 560Z","M680 560L740 410L830 520Z","M820 520L910 390L980 520Z","M970 520L1080 430L1110 570Z","M1100 570L1210 520L1210 660Z",oe(620,820,120,250,40),oe(980,820,120,250,40),"M330 220C430 190 530 250 530 360C530 500 540 560 600 580C760 480 1000 480 1130 610C1220 700 1330 790 1500 770C1420 900 1240 930 1120 890C960 960 720 960 580 880C430 800 390 660 390 480C300 500 190 470 180 390C170 300 250 240 330 220Z","M610 860C740 930 960 930 1090 860C1020 800 960 780 850 780S690 800 610 860Z",oe(500,830,130,260,40),oe(860,840,130,250,40),F(720,650,52),F(870,620,60),F(1010,690,48),F(375,310,38),"M170 1130C120 1010 150 930 210 860C270 930 300 1010 250 1130Z"],ink:["M205 415C260 435 310 430 350 405","M210 900V1130","M530 1060V1090M565 1060V1090M600 1060V1090","M890 1060V1090M925 1060V1090M960 1060V1090"],black:[F(368,314,17),F(228,335,8)]},haus:{name:"Haus",areas:[tn(1390,200,110),un(330,220,90),"M0 900C360 820 700 880 1000 860S1420 840 1600 900V1200H0Z",oe(1e3,230,100,240),oe(480,540,700,480),"M400 560L830 200L1260 560Z",F(830,420,62),oe(740,720,180,300,20),oe(550,640,140,150),oe(970,640,140,150),oe(225,780,70,260),"M260 380C400 380 440 520 400 600C470 700 400 830 260 830S50 700 120 600C80 520 120 380 260 380Z",F(190,600,34),F(310,540,34),F(290,710,34),"M740 1020H920L1010 1200H650Z",...Wa(5,(e)=>F(...ec(1370,960,48,e),34)),F(1370,960,30)],ink:["M620 640V790M550 715H690M1040 640V790M970 715H1110","M1370 1042V1160M1370 1120C1400 1080 1430 1080 1450 1090C1440 1120 1410 1140 1370 1120"],black:[F(885,870,13)]},auto:{name:"Auto",areas:[tn(230,220,100),un(1150,210,100),"M0 760C260 560 520 720 760 700S1300 560 1600 740V900H0Z",oe(0,900,1600,300),oe(120,1060,220,40),oe(520,1060,220,40),oe(920,1060,220,40),oe(1320,1060,220,40),"M420 640L560 400C575 375 600 360 640 360H960C1000 360 1020 375 1040 400L1180 640Z","M510 630L620 440H770V630Z","M820 630V440H970L1080 630Z","M240 880C220 740 260 650 400 630H1180C1310 650 1390 700 1390 880Z","M240 880H1390V800H236Z",F(1330,735,40,46),F(275,735,26,42),F(500,890,130),F(1130,890,130),Pn(500,890,78),Pn(1130,890,78),Pn(700,725,52)],ink:["M795 640V800","M850 700H910"]},rakete:{name:"Rakete",areas:[F(280,290,150),F(230,240,34),F(340,330,44),F(250,370,24),F(1330,850,130),"M1130 905C1090 870 1180 820 1330 790S1590 770 1560 820S1480 890 1330 920S1160 940 1130 905Z",Pn(1240,230,80),Pn(1450,440,48),Pn(200,720,56),Pn(420,1010,70),Pn(1130,1080,44),Pn(560,140,40),"M700 940C640 1040 720 1090 800 1180C880 1090 960 1040 900 940Z","M745 940C720 1000 760 1040 800 1090C840 1040 880 1000 855 940Z","M640 640C520 700 480 820 490 960L680 890Z","M960 640C1080 700 1120 820 1110 960L920 890Z","M800 90C960 230 1000 420 980 620C970 740 940 850 900 930H700C660 850 630 740 620 620C600 420 640 230 800 90Z","M800 90C880 160 930 245 957 330H643C670 245 720 160 800 90Z",F(800,480,95),F(800,480,62),"M622 660H978C972 710 962 750 950 790H650C638 750 628 710 622 660Z"],ink:["M800 830V930"]},boot:{name:"Segelboot",areas:[tn(240,230,115),un(1280,250,95),"M770 150V760H730V150Z","M790 180C1010 330 1130 520 1160 740H790Z","M710 270C560 400 460 560 430 740H710Z","M790 560H1109C1130 610 1150 670 1160 740H790Z","M750 60L890 110L750 160Z","M300 790H1290C1250 930 1160 1010 1080 1040H500C410 1010 330 930 300 790Z","M300 790H1290C1280 825 1268 855 1254 880H334C318 855 308 825 300 790Z",F(560,955,40),F(790,955,40),F(1020,955,40),"M0 980C130 920 200 920 320 980S520 1040 640 980S840 920 960 980S1160 1040 1280 980S1480 920 1600 980V1200H0Z","M0 1100C130 1050 200 1050 320 1100S520 1150 640 1100S840 1050 960 1100S1160 1150 1280 1100S1480 1050 1600 1100V1200H0Z"],ink:["M1240 520C1280 470 1320 470 1350 510C1380 470 1420 470 1460 520"]},blume:{name:"Blume",areas:["M0 1030C300 950 700 1010 1000 990S1400 960 1600 1030V1200H0Z","M780 640H820C830 800 830 950 825 1080H775C770 950 770 800 780 640Z","M780 930C660 760 480 760 380 800C440 940 620 1010 780 930Z","M820 860C940 690 1120 690 1220 730C1160 870 980 940 820 860Z",...Wa(8,(e)=>F(...ec(800,400,205,e),125,82,e)),F(800,400,125),"M210 1090C190 980 200 900 230 850H260C250 920 250 1000 260 1090Z","M120 700C160 720 190 710 235 640C280 710 310 720 350 700C370 830 320 880 235 880S100 830 120 700Z",F(1370,560,92,60,-20),F(1350,490,70,42,60),F(1290,580,46),"M1370 505L1420 525L1405 620L1350 615Z"],ink:["M770 920C650 850 540 820 450 820","M830 850C950 780 1060 750 1150 750","M765 430C785 455 815 455 835 430","M1262 545C1240 510 1220 505 1200 510M1285 535C1275 500 1260 485 1240 480"],black:[F(762,385,13),F(838,385,13),F(1278,575,8)]},eis:{name:"Eisbecher",areas:[F(300,300,110),...Wa(8,(e)=>ag(300,300,e+22.5,141,210,27)),"M1010 60L1080 85L960 480L890 460Z",F(610,440,175),F(970,440,175),F(790,300,185),"M605 300C610 150 700 100 790 100S970 150 975 300C955 350 915 350 900 305C885 380 825 380 805 315C785 370 725 370 710 310C690 350 625 350 605 300Z",F(790,85,58),"M400 520H1180C1160 740 1020 850 790 850S420 740 400 520Z","M370 480H1210V560H370Z","M750 845H830V1010H750Z","M560 1090C580 1020 690 1000 790 1000S1000 1020 1020 1090Z",$s(790,690,70),F(600,660,34),F(980,660,34),oe(0,1090,1600,110),"M1240 1090C1230 1000 1290 950 1370 950S1510 1000 1500 1090Z","M1240 1020C1210 930 1300 860 1370 860S1530 930 1500 1020C1470 1050 1440 1050 1420 1020C1400 1050 1340 1050 1320 1020C1300 1050 1270 1050 1240 1020Z",F(1370,840,34)],ink:["M795 32C800 0 830 -10 860 -10"]},schneemann:{name:"Schneemann",areas:["M0 940C300 860 600 930 900 910S1350 880 1600 940V1200H0Z",oe(1290,900,70,150),"M1325 480L1530 920H1120Z","M1325 330L1490 680H1160Z","M1325 200L1440 450H1210Z",Pn(1325,190,56),F(700,910,245,225),F(700,600,180,165),F(700,370,135),"M560 470C650 520 750 520 840 470L860 540C750 590 650 590 540 540Z","M780 545L870 520L920 720L830 740Z","M590 110H810V270H590Z","M590 215H810V270H590Z",oe(520,260,360,48,20),"M700 370L870 405L700 425Z",F(700,640,22),F(700,720,22),F(700,850,26),F(700,960,26),oe(130,850,190,190),"M205 850H245V1040H205Z","M225 850C160 850 130 790 170 770S225 810 225 850C225 810 240 750 280 770S290 850 225 850Z"],ink:["M545 560L350 420M430 478L410 390M430 478L340 480","M865 560L1060 430M975 487L1000 400M975 487L1065 495","M640 440C670 475 730 475 750 450"],black:[F(652,350,15),F(748,350,15)]},formen:{name:"Formen",areas:[F(300,310,200),F(300,310,125),F(300,310,55),oe(600,110,400,400,40),oe(700,210,200,200,24),Pn(1300,320,230),Pn(1300,325,105),"M300 640L530 1060H70Z","M300 800L400 990H200Z",$s(800,860,210),$s(800,850,95),...Wa(6,(e)=>F(...ec(1300,860,135,e),85)),F(1300,860,70)]}};var Wf=Lt/2-1005,M4=.33,og=5600,Hf=2050,Gf=520;function Vf(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"));let r=new ar(i);return r.colorSpace=Us,r.anisotropy=8,r}var Un=(e,t,n,i,r,s)=>{e.fillStyle=t,e.fillRect(n,i,r,s)},S4={road(e){Un(e,"#50545e",0,0,256,256),Un(e,"#f4f1e8",10,0,8,256),Un(e,"#f4f1e8",238,0,8,256),Un(e,"#f4f1e8",124,50,8,156)},race(e){Un(e,"#474b55",0,0,256,256);for(let t of[0,238])for(let n=0;n<4;n++)Un(e,n%2?"#f7f4ec":"#d8322c",t,n*64,18,64);for(let t of[88,164])Un(e,"#c9ccd2",t,70,4,116)},dirt(e){Un(e,"#b98a5a",0,0,256,256),Un(e,"#a27547",40,0,52,256),Un(e,"#a27547",164,0,52,256);for(let t=0;t<40;t++)Un(e,t%2?"#cda274":"#94683d",t*71%250,t*113%250,6,6)},rail(e){Un(e,"#a89c8e",0,0,256,256);for(let t=0;t<60;t++)Un(e,t%2?"#bdb2a5":"#8f8478",t*71%250,t*113%250,8,8);for(let t=0;t<4;t++)Un(e,"#7a5233",14,16+t*64,228,30);for(let t of[52,192])Un(e,"#59606b",t,0,12,256),Un(e,"#dfe4ea",t+3,0,5,256)}};class Xf{track;group=new Wt;grow=[];fade=[];bare;constructor(e,t,n,i,r=!1){this.track=e;this.group.position.y=Wf,this.ground(n,i),this.bare=r;let s=t==="rail"?e.width*.68:e.width,a=Math.max(1,Math.round(e.len/s));if(r){this.trees(s),this.group.traverse((c)=>{c.frustumCulled=!1});return}let o=Vf(256,256,S4[t]);o.wrapS=o.wrapT=W0,this.layer(new St(this.ribbon(s,a),new Bt({map:o,side:An,specular:526344})),2);let l=this.sides(s);if(l)this.layer(new St(l,new Bt({color:e.bank?10254930:12173e3,side:An,specular:0})),1);if(t==="race")this.line(s);if(!e.bank)this.pillars(s);this.trees(s),this.group.traverse((c)=>{c.frustumCulled=!1})}layer(e,t){let n=e.material;n.transparent=!0,e.renderOrder=t-10,e.receiveShadow=!0,this.fade.push(n),this.group.add(e)}ground(e,[t,n,i,r]){let s=Vf(i,r,(o)=>{o.drawImage(e,t,n,i,r,0,0,i,r);let l=o.getImageData(0,0,i,r).data,c=0,u=0;for(let f=0;f<l.length;f+=164)if(u++,Math.min(l[f],l[f+1],l[f+2])>238)c++;if(c>u*.75)o.globalCompositeOperation="multiply",Un(o,"#a9d67c",0,0,i,r)});s.wrapS=s.wrapT=Z0,s.repeat.set(og/i,(Hf+Gf)/r/1.4);let a=new St(new Mi(og,Hf+Gf),new Bt({map:s,specular:0}));a.rotation.x=-Math.PI/2,a.position.z=(Gf-Hf)/2,this.layer(a,0)}edges(e){let t=this.track.points,n=t.length-1;return t.map((i,r)=>{let s=t[r<n?r+1:this.track.loop?1:n],a=t[r>0?r-1:this.track.loop?n-1:0],o=s.x-a.x,l=s.z-a.z,c=Math.hypot(o,l)*2/e;return{l:[i.x+l/c,i.z-o/c],r:[i.x-l/c,i.z+o/c],h:i.h+2}})}ribbon(e,t){let n=[],i=[],r=[],s=[],a=this.edges(e);return a.forEach(({l:o,r:l,h:c},u)=>{if(n.push(o[0],c,o[1],l[0],c,l[1]),i.push(0,u/(a.length-1)*t,1,u/(a.length-1)*t),r.push(0,1,0,0,1,0),u){let f=u*2;s.push(f-2,f-1,f,f-1,f+1,f)}}),lg(n,r,s,i)}sides(e){let t=[],n=[],i=[],r=this.edges(e),{bank:s}=this.track;for(let a of["l","r"])r.forEach((o,l)=>{let c=r[l+1];if(!c||Math.max(o.h,c.h)<5)return;let u=t.length/3,f=(h)=>s?0:Math.max(0,h-34);t.push(o[a][0],o.h-1,o[a][1],c[a][0],c.h-1,c[a][1],o[a][0],f(o.h),o[a][1],c[a][0],f(c.h),c[a][1]);for(let h=0;h<4;h++)n.push(0,.3,.95);i.push(u,u+2,u+1,u+1,u+2,u+3)});return t.length?lg(t,n,i):null}line(e){let t=Vf(256,64,(s)=>{for(let a=0;a<32;a++)Un(s,(a+(a>>4))%2?"#1d1f25":"#ffffff",a%16*16,(a>>4)*32,16,32)}),n=this.track.pose(this.track.start+330,40),i=new St(new Mi(e*.86,e*.2),new Bt({map:t,specular:0})),r=new Wt;i.rotation.set(-Math.PI/2,0,Math.PI/2),this.layer(i,3),r.position.set(n.x,n.h+5,n.z),r.rotation.y=n.yaw,r.add(i),this.group.add(r)}pillars(e){let{points:t}=this.track,n=t.filter((i)=>i.h>90);for(let i=8;i<n.length;i+=14){let r=n[i];if(t.some((l)=>l.h<20&&Math.hypot(l.x-r.x,l.z-r.z)<e*.78))continue;let s=new Wt,a=new St(new $n(34,r.h-30,e*.6),new Bt({color:10725813}));a.castShadow=a.receiveShadow=!0,a.position.y=(r.h-30)/2,s.add(a),s.position.set(r.x,0,r.z);let o=this.track.pose(t.indexOf(r)/(t.length-1)*this.track.len,40);s.rotation.y=o.yaw,this.grow.push(s),this.group.add(s)}}trees(e){let t=new Ii(1,1,9),n=new Bn(1,1,1,7),i=new Bt({color:9067060}),r=[3119692,5747007,2064984].map((s)=>new Bt({color:s,specular:0}));for(let s=0;s<46;s++){let a=(s*.618034%1-.5)*3900,o=-230-s*.754878%1*1700,l=130+s*37%90;if(this.bare?o>-760:this.track.points.some((f)=>Math.hypot(f.x-a,f.z-o)<e/2+95||f.z<o&&o-f.z<230&&Math.abs(f.x-a)<60))continue;let c=new Wt,u=(f,h,d,g,y)=>{let m=new St(f,h);m.scale.set(d,g,d),m.position.y=y,m.castShadow=!0,c.add(m)};u(n,i,l*.08,l*.4,l*.2),u(t,r[s%3],l*.36,l*.65,l*.6),u(t,r[s%3],l*.26,l*.5,l*.92),c.position.set(a,0,o),this.grow.push(c),this.group.add(c)}}frame(e,t){this.group.rotation.x=M4*e;for(let n of this.fade)n.opacity=Math.min(1,e*1.6);this.grow.forEach((n,i)=>{if(n.scale.setScalar(Math.max(.001,e)),n.children.length>1)n.rotation.z=.03*Math.sin(t*1.6+i)})}}function lg(e,t,n,i){let r=new hn;if(r.setAttribute("position",new Xt(new Float32Array(e),3)),r.setAttribute("normal",new Xt(new Float32Array(t),3)),i)r.setAttribute("uv",new Xt(new Float32Array(i),2));return r.setIndex(n),r}function Zf(e,t){let n=new St(new Bs(1,28),new li({color:1053466,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.scale.set(e,t,1),n.position.y=4,n.renderOrder=-5,n}var br="#fffdf7",$t=192,Yf=30,w4=(e)=>[1,3,5].map((t)=>parseInt(e.slice(t,t+2),16)),qf=(e,t,n)=>`rgb(${e.map((i)=>Math.round(i+(t-i)*n)).join()})`;function T4(e){let t=(n)=>{let i=(n+e*12/Yf)%12;return Math.round(255*(.55-.43*Math.max(-1,Math.min(i-3,9-i,1))))};return[t(0),t(8),t(4)]}function $f(e,t,n,i){for(let r of[-$t,0,$t])for(let s of[-$t,0,$t])e.save(),e.translate(t+r,n+s),i(),e.restore()}function E4(e,t){let n=document.createElement("canvas");n.width=n.height=$t;let i=n.getContext("2d"),r=qf(t,255,.5),s=qf(t,0,.24),a=qf(t,0,0),o=20+e,l=()=>(o=o*16807%2147483647)/2147483647;if(i.fillStyle=a,e!==1)i.fillRect(0,0,$t,$t);i.lineCap="round";let c=(u,f)=>{let h=$t/u;for(let d=0;d<u*u;d++){let g=Math.floor(d/u);$f(i,(d%u+(g%2?.75:.25))*h,(g+.5)*h,()=>f(d))}};switch(e){case 1:for(let u=0;u<$t;u+=3)for(let f=0;f<$t;f+=3)if(l()<.78)i.fillStyle=l()<.25?s:a,i.fillRect(f,u,3,3);break;case 2:for(let u=0;u<620;u++){i.fillStyle=["#fff",r,s][Math.floor(l()*3)];let f=l()*$t,h=l()*$t,d=2+l()*4,g=l()*3;$f(i,f,h,()=>{i.rotate(g),i.fillRect(-d/2,-d/2,d,d)})}break;case 3:i.fillStyle=r,c(4,()=>{i.beginPath(),i.arc(0,0,13,0,7),i.fill()});break;case 4:i.strokeStyle=r,i.lineWidth=17,i.lineCap="butt";for(let u=-$t;u<=$t*2;u+=$t/4)i.beginPath(),i.moveTo(u-20,-20),i.lineTo(u+$t+20,$t+20),i.stroke();break;case 5:i.fillStyle=r,c(4,()=>{i.beginPath();for(let u=0;u<10;u++){let f=-Math.PI/2+u*Math.PI/5,h=u%2?8:18;i.lineTo(Math.cos(f)*h,Math.sin(f)*h)}i.fill()});break;case 6:i.fillStyle=r,c(4,()=>{i.beginPath(),i.moveTo(0,15),i.bezierCurveTo(-27,-3,-14,-20,0,-7),i.bezierCurveTo(14,-20,27,-3,0,15),i.fill()});break;case 7:{let u=$t/6;for(let f=0;f<36;f++)if((f+Math.floor(f/6))%2)i.fillStyle=r,i.fillRect(f%6*u,Math.floor(f/6)*u,u,u);break}case 8:i.strokeStyle=r,i.lineWidth=11;for(let u=0;u<=$t;u+=$t/4){i.beginPath();for(let f=-12;f<=$t+12;f+=4)i.lineTo(f,u+Math.sin(f/$t*Math.PI*4)*11);i.stroke()}break;case 9:i.lineWidth=3;for(let u=0;u<520;u++){i.strokeStyle=[r,s,a][u%3];let f=l()*$t,h=l()*$t,d=l()*12-6;$f(i,f,h,()=>{i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(d/3,12,d,22),i.stroke()})}break;case 10:{let u=$t/6,f=$t/3;i.fillStyle=r;for(let h=0;h<6;h++){i.fillRect(0,h*u,$t,5);for(let d=0;d<3;d++)i.fillRect(d*f+(h%2?f/2:0),h*u,5,u)}break}case 11:{let u=$t/4;i.lineWidth=5,i.strokeStyle=r;for(let f=9;f>=-1;f--)for(let h=-1;h<=4;h++)i.beginPath(),i.arc((h+(f&1?1:.5))*u,f*u/2,u/2,0,Math.PI),i.fillStyle=f&1?a:s,i.fill(),i.stroke();break}}return n}var cg=new Map;function Jf(e,t,n=0){let i=`${e}/${t}/${t===bi?n:0}`,r=cg.get(i);if(!r)cg.set(i,r=E4(e,t===bi?T4(n):w4(zr[t])));return r}var ug=new Map;function hg(e,t,n,i=0){if(t===Bi)return br;let r=`${t}/${n}/${n===bi?i:0}`,s=ug.get(r);if(!s)ug.set(r,s=e.createPattern(Jf(t,n,i),"repeat"));return s}var A4=640,C4=12;class Ys{name;size;loop;bank;points;len;start;width;constructor(e,t,n,i,r=!0,s=[0,0]){this.name=e;this.size=t;this.loop=n;this.bank=r;let a=new Io(i.map(([u,f,h])=>new U(u,h??0,f)),n);a.arcLengthDivisions=2e3,this.len=a.getLength();let o=Math.round(this.len/C4);this.points=a.getSpacedPoints(o).map((u)=>({x:u.x,h:Math.max(0,u.y),z:u.z})),this.width=A4*t;let l=0,c=1/0;for(let u=0;u<o;u++){let f=this.points[u],h=Math.hypot(f.x-s[0],f.z-s[1]);if(h<c&&this.points[u+1].x>f.x)c=h,l=u}this.start=l*this.len/o}at(e){let t=this.points.length-1,n=(this.loop?(e%this.len+this.len)%this.len:e)/this.len*t,i=Math.max(0,Math.min(t-1,Math.floor(n))),r=this.points[i],s=this.points[i+1],a=n-i;return{x:r.x+(s.x-r.x)*a,h:r.h+(s.h-r.h)*a,z:r.z+(s.z-r.z)*a}}pose(e,t,n=0){let i=this.loop?e:(e%this.len+this.len)%this.len,r=this.at(i-t/2),s=this.at(i+t/2),a=this.at(i),o=s.x-r.x,l=s.z-r.z,c=Math.hypot(o,l),u=Math.atan2((s.x-a.x)*(a.z-r.z)-(s.z-a.z)*(a.x-r.x),(s.x-a.x)*(a.x-r.x)+(s.z-a.z)*(a.z-r.z));return{x:(r.x+s.x)/4+a.x/2-l/c*n,h:(r.h+s.h)/2,z:(r.z+s.z)/4+a.z/2+o/c*n,yaw:Math.atan2(-l,o),pitch:Math.atan2(s.h-r.h,c),bend:u/(t/2)}}}var fg=(e,t)=>Array.from({length:e},(n,i)=>t(i*2*Math.PI/e)),{sin:Js,cos:Xa,abs:Kf,PI:ko}=Math,dg=(e,t,n,i)=>Array.from({length:9},(r,s)=>[e+i*n*Js(s*ko/8),t-n*Xa(s*ko/8)]),tc=[new Ys("Rundkurs",.5,!0,fg(24,(e)=>[800*Math.sign(Js(e))*Kf(Js(e))**.8,-640+540*Math.sign(Xa(e))*Kf(Xa(e))**.8])),new Ys("S-Kurve",.52,!1,[[-1700,-500],[-1100,-560],[-650,-250],[-150,-130],[350,-420],[700,-900],[1200,-1e3],[1800,-850]]),new Ys("Acht mit Brücke",.42,!0,fg(40,(e)=>{let t=Kf(e-ko);return[870*Js(e),-560-410*Js(2*e),t<1.2?168*(1+Xa(t/1.2*ko)):0]}),!1,[-400,-210]),new Ys("Serpentinen",.43,!1,[[-1900,-1650],[-1200,-1650],[-300,-1650],[300,-1650],...dg(620,-1265,385,1),[200,-880],[-200,-880],...dg(-560,-495,385,-1),[-150,-110],[500,-110],[1e3,-110],[1500,-110]]),new Ys("Hügel",.52,!1,Array.from({length:17},(e,t)=>{let n=-1600+t*200,i=Math.max(-1,Math.min(1,n/1e3));return[n,-420-160*Xa(n/700),125*(1+Xa(i*ko))]})),new Ys("Weite Kurve",.6,!1,[[-2e3,-1500],[-1600,-1080],[-1050,-620],[-500,-300],[0,-170],[500,-230],[1050,-520],[1600,-960],[2050,-1450]])],R4=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function I4(e,t,n){if(t.work){let r=e.len/t.speed,s=t.work+r,a=n%s;return{dist:(Math.floor(n/s)+R4((a-t.work)/r))*e.len,job:Math.min(a,t.work)}}let i=n<1.4?n*n/2.8:n-.7;return{dist:t.speed*i+(t.chase===void 0?0:130*(Js(n*.8+t.chase)-Js(t.chase))*Math.min(1,n/3)),job:0}}function pg(e,t,n,i,r,s){let a=t.size*(n.size??1),{dist:o,job:l}=I4(t,n,i),c=t.pose(t.start+s.x*a+o,n.base*a,n.surface==="rail"?0:(n.lane??1)*t.width/4);return e.rotation.order="YZX",e.position.set(s.x+r*(c.x-s.x),s.y+r*(c.h+4-s.y),r*c.z),e.rotation.set(-r*(n.lean??0)*Math.max(-.0022,Math.min(.0022,c.bend))*300,r*c.yaw,r*c.pitch),e.scale.setScalar(1+r*(a-1)),{way:o/a,job:l}}var{sin:Ho,cos:ic,PI:fs}=Math,ut=6,mg=35,Go=9,gg="#2f2c36",$e=Math.ceil(Dt/ut),Vt=Math.ceil(Lt/ut),P4=30,L4=14;function Fn(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n.getContext("2d",{willReadFrequently:e<=$e})}function qa(e){let t=Fn($e,Vt),n=new Uint8Array($e*Vt);t.scale(1/ut,1/ut),e(t);let i=t.getImageData(0,0,$e,Vt).data,r=$e,s=Vt,a=0,o=0;for(let l=0;l<n.length;l++)if(n[l]=i[l*4+3]){let c=l%$e,u=(l-c)/$e;if(c<r)r=c;if(c>a)a=c;if(u<s)s=u;o=u}return{alpha:n,x:r,y:s,w:a-r+1,h:o-s+1}}var Za=6;function xg(e,t,n,i,r){let s=i*r,a=new Float32Array(s),o=new Float32Array(s).fill(Za*Za),l=new Float32Array(s),c=new Float32Array(s);for(let h=0;h<r;h++)for(let d=0;d<i;d++){let g=d+t,y=h+n;a[h*i+d]=(g>=0&&y>=0&&g<$e&&y<Vt?e[y*$e+g]:0)-127.5}let u=(h,d,g,y)=>{let m=g-h,p=y-d,v=m*m+p*p||1e-9,_=Math.min(i-1,Math.floor(Math.max(h,g))+Za),M=Math.min(r-1,Math.floor(Math.max(d,y))+Za);for(let E=Math.max(0,Math.ceil(Math.min(d,y))-Za);E<=M;E++)for(let A=Math.max(0,Math.ceil(Math.min(h,g))-Za);A<=_;A++){let b=Math.max(0,Math.min(1,((A-h)*m+(E-d)*p)/v)),S=h+b*m,C=d+b*p,L=(A-S)**2+(E-C)**2,I=E*i+A;if(L<o[I])o[I]=L,l[I]=S,c[I]=C}},f=[];for(let h=0;h<r-1;h++)for(let d=0;d<i-1;d++){let g=h*i+d,y=a[g],m=a[g+1],p=a[g+i+1],v=a[g+i];if(y>0===m>0&&m>0===p>0&&p>0===v>0)continue;if(f.length=0,y>0!==m>0)f.push(d+y/(y-m),h);if(m>0!==p>0)f.push(d+1,h+m/(m-p));if(p>0!==v>0)f.push(d+v/(v-p),h+1);if(v>0!==y>0)f.push(d,h+y/(y-v));for(let _=0;_+3<f.length;_+=4)u(f[_],f[_+1],f[_+2],f[_+3])}for(let h=0;h<s;h++)o[h]=Math.sqrt(o[h])*ut*(a[h]>0?1:-1);return{far:o,ex:l,ey:c}}function jf(e,t,n,i){let r=t*n,s=new Float32Array(r),a=[],{far:o}=e,l=1e-6;for(let p=1;p<n-1;p++)for(let v=1;v<t-1;v++)if(o[p*t+v]>0)a.push(p*t+v);let c=Int32Array.from(a);for(let p=0;p<260;p++){let v=0;for(let _=0;_<c.length;_++){let M=c[_],E=1.9*((s[M-1]+s[M+1]+s[M-t]+s[M+t]+1)/4-s[M]);if(s[M]+=E,E>v)v=E}if(p>40&&v<.02)break}for(let p of s)if(p>l)l=p;let u=new Float32Array(r),f=new Uint8Array(r),h=2.2*ut;for(let p of a)if(o[p]>=h)u[p]=s[p]/o[p],f[p]=1;let d=[];for(let p=1;p<n-1;p++)for(let v=1;v<t-1;v++){let _=p*t+v;if(o[_]<h&&o[_]>-3*ut)d.push(_)}for(let p=0;p<8;p++){let v=[];for(let _ of d){let M=0,E=0;for(let A of[_-1,_+1,_-t,_+t,_-t-1,_-t+1,_+t-1,_+t+1])if(f[A])M+=u[A],E++;if(E)v.push([_,M/E])}for(let[_,M]of v)u[_]=M,f[_]=1}for(let p of d)s[p]=o[p]*(f[p]?u[p]:Math.max(.4,s[p]/Math.max(ut/2,o[p])));let g=new Float32Array(r);for(let p=0;p<r;p++)g[p]=o[p]<-3*ut?-.02:Math.sign(s[p])*Math.pow(Math.abs(s[p])/l,1.24);for(let p=0;p<2;p++){let v=g;g=v.slice();for(let _ of d)g[_]=(v[_]*4+v[_-1]+v[_+1]+v[_-t]+v[_+t])/8}let y={z:s,nx:new Float32Array(r),ny:new Float32Array(r),nz:new Float32Array(r).fill(1)},m=i*i;for(let p=0;p<r;p++)s[p]=o[p]>0?Math.sqrt(Math.max(0,g[p])*m):0;for(let p=1;p<n-1;p++)for(let v=1;v<t-1;v++){let _=p*t+v;if(o[_]<-1.5*ut)continue;let M=(g[_+1]-g[_-1])*m/(4*ut),E=(g[_+t]-g[_-t])*m/(4*ut),A=Math.hypot(M,E,s[_])||1;y.nx[_]=-M/A,y.ny[_]=E/A,y.nz[_]=s[_]/A}return y}function D4(e,t,n,i,r,s){let a=t*n,o={z:new Float32Array(a),nx:new Float32Array(a),ny:new Float32Array(a),nz:new Float32Array(a).fill(1)},{far:l}=e;for(let c=1;c<n-1;c++)for(let u=1;u<t-1;u++){let f=c*t+u,h=1-Math.max(0,Math.min(1,l[f]/s));if(o.z[f]=i+(r-i)*Math.sqrt(1-h*h),!h||l[f]<-1.5*ut)continue;let d=l[f+1]-l[f-1],g=l[f+t]-l[f-t],y=Math.hypot(d,g);if(y<.001)continue;let m=h*Math.min(1,y/ut);o.nx[f]=-d/y*m,o.ny[f]=g/y*m,o.nz[f]=Math.sqrt(1-m*m)}return o}class yg{x0;y0;nx;ny;px;py;pos=[];normal=[];uv=[];index=[];rough=[];constructor(e,t,n,i,r,s){this.x0=e;this.y0=t;this.nx=n;this.ny=i;this.px=r;this.py=s}add(e,{far:t,ex:n,ey:i},r,s,a){let{nx:o,ny:l,x0:c,y0:u}=this,f=new Int32Array(o*l).fill(-1),h=Boolean(gn.border),d=(v)=>{if(f[v]>=0)return f[v];let _=v%o,M=(v-_)/o,E=e.z[v];if(t[v]<=0){if(E=r,t[v]>-1.5*ut&&!h)_=n[v],M=i[v]}f[v]=this.pos.length/3;for(let A of[1,-1])this.pos.push((c+_+.5)*ut-this.px,this.py-(u+M+.5)*ut,E*A),this.normal.push(e.nx[v],e.ny[v],e.nz[v]*A),this.uv.push((_+.5)/o,1-(M+.5)/l);return f[v]},g=(v,_,M,E)=>{let A=d(_),b=d(M),S=d(E);v.push(A,b,S,A+1,S+1,b+1)},y=(v,_)=>{let M=v+c,E=_+u;return v>=0&&_>=0&&v<o&&_<l&&M>=0&&E>=0&&M<$e&&E<Vt&&s[E*$e+M]>0&&(h||t[_*o+v]<-ut)},m=(v,_,M)=>{let E=Math.min(o-1,v+M),A=Math.min(l-1,_+M),b=Boolean(a);if(a){for(let S=_;S<=A&&b;S++)for(let C=v;C<=E;C++)if(!a(S*o+C)){b=!1;break}}if(b)return!1;for(let S=_;S<=A;S++)for(let C=v;C<=E;C++)if(t[S*o+C]>0)return!0;if(s){for(let S=_-1;S<=A+1;S++)for(let C=v-1;C<=E+1;C++)if(y(C,S))return!0}return!1},p=(v,_)=>{for(let M=0;M<l-1;M+=_)for(let E=0;E<o-1;E+=_)if(m(E,M,_)){let A=Math.min(o-1,E+_),b=Math.min(l-1,M+_),S=M*o+E,C=M*o+A,L=b*o+E,I=b*o+A;if(+(t[S]>0)+ +(t[I]>0)>+(t[C]>0)+ +(t[L]>0))g(v,S,L,I),g(v,S,I,C);else g(v,S,L,C),g(v,C,L,I)}};p(this.index,1),p(this.rough,3)}geometry(){let e=new hn;return e.setAttribute("position",new Xt(new Float32Array(this.pos),3)),e.setAttribute("normal",new Xt(new Float32Array(this.normal),3)),e.setAttribute("uv",new Xt(new Float32Array(this.uv),2)),e.setIndex(this.index),e.userData.rough=this.rough,e}}var N4=(e)=>[(e.x+e.w/2)*ut,(e.y+e.h/2)*ut];function U4(e,t,[n,i],r){let s=t.x-3,a=t.y-3,o=t.w+6,l=t.h+6,c=Fn(o*ut,l*ut);if(c.translate(-s*ut,-a*ut),e.shape.paint(c,Go),c.globalCompositeOperation="source-in",c.drawImage(r,0,0),e.shape.rim)c.globalCompositeOperation="darken",e.shape.rim(c),c.globalCompositeOperation="destination-in",e.shape.paint(c,Go);if(e.shape.under)c.globalCompositeOperation="source-atop",c.fillStyle=e.shape.dark?gg:Qf(e.shape,r),e.shape.under(c);if(e.shape.trim)c.globalCompositeOperation="source-atop",c.strokeStyle=Qf(e.shape,r),e.shape.trim(c);if(F4(c,e.shape.flat),e.shape.cut)c.globalCompositeOperation=e.walls?"source-atop":"destination-out",c.fillStyle=gg,e.shape.cut(c);let u=new Wt,f=new Wt;f.add(u),f.userData.side=1;let h={group:f,body:u,at:{x:0,y:0},z:e.z,move:e.move,time:{value:0},bend:{value:0},k:{value:0},wave:e.wave};if(gn.border){let I=Fn(c.canvas.width,c.canvas.height);for(let V=0;V<16;V++)I.drawImage(c.canvas,ic(V*fs/8)*gn.border,Ho(V*fs/8)*gn.border);I.globalCompositeOperation="source-in",I.fillStyle="#fffdf7",I.fillRect(0,0,I.canvas.width,I.canvas.height),c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="destination-over",c.drawImage(I.canvas,0,0)}let d=gn.most?Math.min(gn.most,e.depth*gn.thick):e.depth*gn.thick,g=new ar(c.canvas);g.colorSpace=Us,g.anisotropy=4;let y=new Bt({map:g,alphaTest:.5,specular:e.walls?1118481:3158064,shininess:e.walls?35:48});if(e.walls&&!gn.bevel)return Vl(y,h.k),u.add(new St(B4(s*ut-n,i-a*ut,o*ut,l*ut,e.depth),y),bg(e.walls,e.depth,n,i,r,h.k)),h;let p=e.walls||gn.shape!=="rund",v=xg(p?t.alpha:qa(e.shape.flat).alpha,s,a,o,l),_=new yg(s,a,o,l,n,i),M=0;if(p){let I=e.walls?Math.min(gn.bevel,d*.8):gn.shape;M=e.walls?d-I:0,_.add(D4(v,o,l,M,d,I),v,M,t.alpha)}else if(e.shape.inner){let I=xg(qa(e.shape.solid).alpha,s,a,o,l),V=jf(I,o,l,d),z=jf(v,o,l,Math.min(d,20));_.add(z,v,0,t.alpha,(O)=>I.far[O]>0&&V.z[O]>z.z[O]+4),_.add(V,I,0)}else _.add(jf(v,o,l,d),v,0,t.alpha);let E=_.geometry(),{time:A,bend:b}=h,S=new ar(O4(c.canvas,e.shape,[s*ut,a*ut]));S.colorSpace=Us,S.anisotropy=4,y.userData.side=S;let C=gn.edge&&Sg(gn.edge).map((I)=>I.toFixed(4)).join(", ");y.onBeforeCompile=(I)=>{I.uniforms.time=A,I.uniforms.bend=b,I.uniforms.sideMap={value:S},I.fragmentShader=`uniform sampler2D sideMap;
varying float vFront, vNz;
`+I.fragmentShader.replace("#include <map_fragment>",`vec4 skin = mix(texture2D(sideMap, vMapUv), texture2D(map, vMapUv), smoothstep(0.80, 0.97, vFront));
`+(C?`skin.rgb = mix(texture2D(map, vMapUv).rgb, vec3(${C}), (1.0 - smoothstep(0.45, 0.62, vNz)) * vK);
`:"")+"diffuseColor *= skin;").replace("#include <opaque_fragment>",`float rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
outgoingLight *= 1.0 - `+(gn.edge?"0.0":"0.45")+` * smoothstep(0.72, 1.0, rim) * (1.0 - smoothstep(0.80, 0.97, vFront));
#include <opaque_fragment>`),I.vertexShader=`uniform float time, bend;
varying float vFront, vNz;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vNz = abs(normal.z);
vFront = abs(dot(normalize((modelViewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz), normalize((modelViewMatrix * vec4(position, 1.0)).xyz)));
transformed.z += bend * uv.x * uv.x * sin(time * 6.0 - uv.x * 4.0);`)},Vl(y,h.k,e.glow);let L=new St(E,y);if(L.userData.glow=e.glow,u.add(L),e.walls)u.add(bg(e.walls,M,n,i,r,h.k));return h}function F4(e,t){let n=e.canvas.width,i=e.canvas.height,r=Fn(n,i),{e:s,f:a}=e.getTransform();for(let c=0;c<8;c++)r.drawImage(e.canvas,ic(c*fs/4)*5,Ho(c*fs/4)*5);let o=Fn(n,i),l=Fn(n,i);l.translate(s,a),t(l);for(let c=0;c<8;c++)o.drawImage(l.canvas,ic(c*fs/4)*5,Ho(c*fs/4)*5);r.globalCompositeOperation="destination-in",r.drawImage(o.canvas,0,0),e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="destination-over",e.drawImage(r.canvas,0,0),e.restore();for(let c of[r,o,l])c.canvas.width=c.canvas.height=0}function O4(e,t,[n,i]){let{width:r,height:s}=e,a=Fn(r,s),o=Fn(r,s),l=Array.from({length:8},(u,f)=>[ic(f*fs/4),Ho(f*fs/4)]);a.drawImage(e,0,0),a.globalCompositeOperation="destination-in";for(let[u,f]of l)a.drawImage(e,u*18,f*18);if(t.lines)a.globalCompositeOperation="destination-out",a.translate(-n,-i),t.lines(a,14),a.setTransform(1,0,0,1,0,0);if(t.inner){let u=Fn(r,s),f=Fn(r,s);f.translate(-n,-i),t.solid(f);for(let[d,g]of l)u.drawImage(f.canvas,d*8,g*8);f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="destination-in";let h=Fn(r,s);h.drawImage(f.canvas,0,0);for(let[d,g]of l)f.drawImage(h.canvas,d*14,g*14);u.globalCompositeOperation="destination-out",u.drawImage(f.canvas,0,0),a.globalCompositeOperation="destination-out",a.drawImage(u.canvas,0,0)}o.drawImage(a.canvas,0,0),o.globalCompositeOperation="destination-over";for(let u of[5,10,15,20,28,36])for(let[f,h]of l)o.drawImage(a.canvas,f*u,h*u);o.drawImage(e,0,0);let c=a;c.globalCompositeOperation="copy",c.drawImage(e,0,0),c.globalCompositeOperation="source-over";for(let[u,f]of l)c.drawImage(e,u*4,f*4);if(o.globalCompositeOperation="destination-in",o.drawImage(c.canvas,0,0),t.lines)c.globalCompositeOperation="copy",c.fillStyle="rgba(0,0,0,0)",c.fillRect(0,0,r,s),c.globalCompositeOperation="source-over",c.translate(-n,-i),t.lines(c,Go+2),c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-in",c.drawImage(e,0,0),o.globalCompositeOperation="source-over",o.drawImage(c.canvas,0,0);return a.canvas.width=a.canvas.height=0,o.canvas}function B4(e,t,n,i,r){let s=new hn,a=(o)=>[e,t,o,e+n,t,o,e,t-i,o,e+n,t-i,o];return s.setAttribute("position",new Xt(new Float32Array([...a(r),...a(-r)]),3)),s.setAttribute("normal",new Xt(new Float32Array([...Array(4).fill([0,0,1]),...Array(4).fill([0,0,-1])].flat()),3)),s.setAttribute("uv",new Xt(new Float32Array([0,1,1,1,0,0,1,0,0,1,1,1,0,0,1,0]),2)),s.setIndex([0,2,1,1,2,3,4,5,6,5,7,6]),s}var _g=(e)=>Math.abs(e[0]-38)+Math.abs(e[1]-34)+Math.abs(e[2]-43)<26,nc=null;function vg(e){if(nc?.picture!==e){let t=Fn($e,Vt);t.drawImage(e,0,0,Dt/ut,Lt/ut),nc={picture:e,px:e.getContext("2d").getImageData(0,0,Dt,Lt).data,coarse:t.getImageData(0,0,$e,Vt).data}}return nc}function Qf(e,t){let n=qa(e.flat).alpha,i=e.under?qa(e.under).alpha:null,{coarse:r}=vg(t),s=new Map;for(let o=0;o<n.length;o++)if(n[o]>200&&!i?.[o]){let l=[r[o*4],r[o*4+1],r[o*4+2]];if(_g(l))continue;let c=l[0]>>5<<6|l[1]>>5<<3|l[2]>>5,u=s.get(c);if(u)u.n++;else s.set(c,{n:1,c:l})}let a=[...s.values()].sort((o,l)=>l.n-o.n)[0];return a?`rgb(${a.c.join()})`:br}var Mg=(e)=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Sg=(e)=>[1,3,5].map((t)=>Mg(parseInt(e.slice(t,t+2),16)/255));function bg(e,t,n,i,r,s){let a=[],o=[],l=[],c=vg(r).px,u=gn.edge&&Sg(gn.edge),f=(g,y,m,p)=>{if(u)return u;let v=[255,253,247];for(let _ of[13,20,28,38]){let M=Math.round(g+m*_),E=Math.round(y+p*_);if(M<0||E<0||M>=Dt||E>=Lt)break;let A=(E*Dt+M)*4;if(v=[c[A],c[A+1],c[A+2]],!_g(v))break}return v.map((_)=>Mg(_/255))};for(let g of e){let y=document.createElementNS("http://www.w3.org/2000/svg","path");y.setAttribute("d",g);let m=y.getTotalLength(),p=Math.max(8,Math.round(m/12)),v=Array.from({length:p},(b,S)=>y.getPointAtLength(S*m/p)),_=0;v.forEach((b,S)=>{let C=v[(S+1)%p];_+=b.x*C.y-C.x*b.y});let M=_>0?1:-1,E=v.map((b,S)=>{let C=v[(S+1)%p],L=Math.hypot(C.x-b.x,C.y-b.y)||1;return[-(C.y-b.y)/L*M,(C.x-b.x)/L*M]}),A=(b,S)=>{let[C,L]=E[b],[I,V]=E[(S+p)%p];if(C*I+L*V<.75)return[-C,L];let z=Math.hypot(C+I,L+V);return[-(C+I)/z,(L+V)/z]};v.forEach((b,S)=>{let C=v[(S+1)%p],L=Math.hypot(C.x-b.x,C.y-b.y);if(L<.01)return;let I=-(C.y-b.y)/L*M,V=(C.x-b.x)/L*M,z=f((b.x+C.x)/2,(b.y+C.y)/2,I,V),O=4.5,K=b.x-I*O-n,ie=i-b.y+V*O,W=C.x-I*O-n,se=i-C.y+V*O;a.push(K,ie,t,K,ie,-t,W,se,t,W,se,t,K,ie,-t,W,se,-t);let Q=A(S,S-1),ne=A(S,S+1);for(let Ue of[Q,Q,ne,ne,Q,ne])o.push(Ue[0],Ue[1],0),l.push(...z)})}let h=new hn;h.setAttribute("position",new Xt(new Float32Array(a),3)),h.setAttribute("normal",new Xt(new Float32Array(o),3)),h.setAttribute("color",new Xt(new Float32Array(l),3));let d=new Bt({vertexColors:!0,side:An,specular:1118481});return d.onBeforeCompile=(g)=>{g.fragmentShader=g.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},Vl(d,s),new St(h,d)}function z4(e,t){let n=Fn(128,128),i=n.createRadialGradient(64,64,12,64,64,64);for(let[s,a]of[[0,1],[.3,.72],[.55,.28],[.8,.07],[1,0]])i.addColorStop(s,`rgba(255,255,255,${a})`);n.fillStyle=i,n.fillRect(0,0,128,128);let r=new St(new Mi(t*6,t*6),new li({map:new ar(n.canvas),color:e,transparent:!0,depthWrite:!1}));return r.renderOrder=-20,r.frustumCulled=!1,r}var wg=5;function k4(e,t,n,i){let r=(t*.7+i/wg)%1;e.position.set(e.userData.x-r*130,e.userData.y+r*120,0),e.scale.setScalar(Math.max(.001,n*Math.min(1,t)*52*Math.sin(Math.PI*Math.sqrt(r))))}function H4(e,t,n,i,r,s,a){let o=new Wt,l=n.map((_)=>qa((M)=>_.shape.paint(M,Go))),[c,u]=e??N4(l[0]),f=[],h=[],d=[];n.forEach((_,M)=>{let E=h[M]=_.at??[c,u],A=_.on===void 0?null:d[_.on],[b,S]=_.on===void 0?[c,u]:h[_.on],C=d[M]=U4(_,l[M],E,i);if(C.at={x:E[0]-b,y:S-E[1]},(A?.group??o).add(C.group),f.push(C),!_.pair)return;let L=C.group.clone();L.userData={side:-1},(A?.group??o).add(L),f.push({...C,group:L,body:L.children[0],z:-C.z})});let g=Math.min(...l.map((_)=>_.y)),y=Math.max(...l.map((_)=>_.y+_.h));o.userData.mid=u-(g+y)/2*ut;let m=r?Array.from({length:wg},()=>{let _=new St(new ci(1,14,10),new Bt({color:14673128}));return _.userData={x:r[0]-c,y:u-r[1]},_}):[];if(m.length)o.add(...m);let p=s&&Zf((Math.max(...l.map((_)=>_.x+_.w))-Math.min(...l.map((_)=>_.x)))*ut*.5,Math.max(...n.map((_)=>_.depth+Math.abs(_.z)))*1.15);if(p)o.add(p);let v=a&&Zf(1,1);if(v)v.rotation.x=0,v.frustumCulled=!1;return o.traverse((_)=>{if(_.frustumCulled=!1,_ instanceof St&&_!==p&&_!==v)_.castShadow=_.receiveShadow=!_.userData.glow}),{group:o,home:{x:c-Dt/2,y:Lt/2-u-(s?Wf:0)},move:t,bits:f,puffs:m,drive:s,shade:p,blot:v,ground:a?Lt/2-a[0]:0,wide:a?.[1]??0}}function G4(e,t){let n=xr[e],i=(r,s=[])=>s.map((a)=>new Path2D(r[a]));return t.parts.map((r)=>{let s=(m)=>r.only?r.areas.map((p)=>{let[v,..._]=n.areas[p].split(/(?=M)/);return new Path2D(r.only==="first"?v:_.join(""))}):m,a=s(i(n.areas,r.areas)),o=s(i(n.areas,r.solid??r.areas)),l=i(n.ink,r.ink),c=i(n.black,r.black),u=i(n.areas,r.cut),f=i(n.areas,r.under),h=(m,p)=>{m.fillStyle=br;for(let v of p)m.fill(v)},d=(m,p)=>{h(m,p),m.strokeStyle=br,m.lineWidth=Go,m.lineJoin="round";for(let v of p)m.stroke(v)},g={paint(m,p){h(m,[...a,...c]),m.strokeStyle=br,m.lineWidth=p,m.lineJoin=m.lineCap="round";for(let v of[...a,...l])m.stroke(v)},flat:(m)=>d(m,a),solid:(m)=>d(m,o)};if(g.inner=Boolean(r.solid)&&!r.box,l.length)g.lines=(m,p)=>{m.strokeStyle=br,m.lineWidth=p,m.lineCap="round";for(let v of l)m.stroke(v)};let y=(m,p)=>{m.strokeStyle=m.fillStyle,m.lineWidth=13;for(let v of p)m.fill(v),m.stroke(v)};if(u.length)g.cut=r.box?(m)=>y(m,u):(m)=>h(m,u);if(f.length)g.under=(m)=>y(m,f);if(g.dark=r.dark,r.bare)g.trim=(m)=>{m.lineWidth=26,m.stroke(a[0])};return{shape:g,depth:r.depth,z:r.z??0,at:r.at,wave:r.wave??0,move:r.move,pair:r.pair,on:r.on,glow:r.glow,walls:r.box?r.areas.map((m)=>n.areas[m]):void 0}})}function V4(e){let t=Fn($e,Vt),n=[1,3,5].map((l)=>parseInt(br.slice(l,l+2),16));t.drawImage(e,0,0,Dt/ut,Lt/ut);let i=t.getImageData(0,0,$e,Vt).data,r=new Uint8Array($e*Vt),s=(l)=>i[l*4+3]>127?n.reduce((c,u,f)=>c+Math.abs(i[l*4+f]-u),0):0,a=(l)=>s(l)>45;for(let l=0;l<Vt;l++)for(let c=0;c<$e;c++)if(a(l*$e+c))for(let u=Math.max(0,l-1);u<=Math.min(Vt-1,l+1);u++)for(let f=Math.max(0,c-1);f<=Math.min($e-1,c+1);f++)r[u*$e+f]=1;let o=[];for(let l=0;l<r.length;l++)if(r[l]){let c=[l];r[l]=0;for(let u=0;u<c.length;u++){let f=c[u],h=f%$e;for(let d of[h>0?f-1:-1,h<$e-1?f+1:-1,f-$e,f+$e])if(d>=0&&d<r.length&&r[d])r[d]=0,c.push(d)}if(c.length>=P4)o.push(c)}return o.sort((l,c)=>c.length-l.length).slice(0,L4).map((l)=>{let c=new Uint8Array($e*Vt);for(let m of l)c[m]=1;let u=new Uint8Array($e*Vt);for(let m of l){let p=m%$e,v=(m-p)/$e;for(let _=Math.max(0,v-1);_<=Math.min(Vt-1,v+1);_++)for(let M=Math.max(0,p-1);M<=Math.min($e-1,p+1);M++)u[_*$e+M]++}let f=(m)=>{let p=Fn($e,Vt),v=p.createImageData($e,Vt);for(let _=0;_<u.length;_++)if(u[_])v.data.set([...n,m(_)],_*4);return p.putImageData(v,0,0),(_)=>_.drawImage(p.canvas,0,0,$e*ut,Vt*ut)},h=f((m)=>u[m]*255/9),d=f(()=>255),g=Fn($e,Vt),y=g.createImageData($e,Vt);for(let m of l){let p=m,v=!1;for(let _=-3;_<=3;_++)for(let M=-3;M<=3;M++){let E=m%$e+M,A=Math.floor(m/$e)+_,b=A*$e+E;if(E<0||A<0||E>=$e||A>=Vt||!c[b]){if(Math.abs(M)<3&&Math.abs(_)<3)v=!0}else if(s(b)>s(p))p=b}if(v){for(let _ of[m,m-1,m+1,m-$e,m+$e])if(_>=0&&_<c.length&&(_===m||!c[_]))y.data.set([...i.slice(p*4,p*4+3),255],_*4)}}return g.putImageData(y,0,0),{shape:{paint:h,flat:h,solid:h,wipe:d,rim:(m)=>{m.drawImage(g.canvas,0,0,$e*ut,Vt*ut)}},depth:Math.min(130,14+Math.sqrt(l.length)*ut*.22),z:0,wave:0}})}function W4(e,t){let{alpha:n}=qa(t),i=Fn($e,Vt);i.drawImage(e.canvas,0,0,$e,Vt);let r=i.getImageData(0,0,$e,Vt),s=r.data,a=s.slice(),o=(u,f)=>{let h=f*$e+u;return u>=0&&f>=0&&u<$e&&f<Vt&&!n[h]&&a[h*4]+a[h*4+1]+a[h*4+2]<230},l=(u,f)=>!n[f*$e+u]&&(!o(u,f)||(o(u-4,f)||o(u+4,f))&&(o(u,f-4)||o(u,f+4))),c=(u,f)=>Math.abs(a[u*4]-a[f*4])+Math.abs(a[u*4+1]-a[f*4+1])+Math.abs(a[u*4+2]-a[f*4+2]);for(let u=0;u<Vt;u++){let f=u*$e,h=[];for(let d=0;d<$e;d++)if(l(d,u))h.push(d);if(!h.length){if(u){for(let d=0;d<$e;d++)if(n[f+d])s.copyWithin((f+d)*4,(f+d-$e)*4,(f+d-$e)*4+3)}continue}for(let d=0;d<=h.length;d++){let g=h[d-1]??h[0],y=h[d]??h[d-1],m=d?g+1:0,p=d<h.length?y:$e;if(m>=p)continue;if(c(f+g,f+y)>60){let v=(_)=>h.filter((M)=>c(f+M,f+_)<60).length;if(v(g)<v(y))g=y;else y=g}for(let v=m;v<p;v++)if(n[f+v])for(let _=0;_<3;_++){let M=y>g?(v-g)/(y-g):0;s[(f+v)*4+_]=s[(f+g)*4+_]*(1-M)+s[(f+y)*4+_]*M}}}for(let u=0;u<n.length;u++)if(!n[u])s[u*4+3]=0;i.putImageData(r,0,0),e.drawImage(i.canvas,0,0,$e*ut,Vt*ut)}class ed{page=Fn(Dt,Lt);view=document.createElement("canvas");gl=null;scene=new il;camera=new di(mg,Dt/Lt,100,6e3);ambient=new _l(16777215);sun=new Lo(16777215);fill=new Lo(16777215);halo=null;bodies=[];track=tc[0];stage=null;show=null;props=null;from=0;stopAt=0;last=0;layers=[this.page.canvas,this.view];constructor(){this.camera.position.z=Lt/2/Math.tan(mg*Math.PI/360),this.fill.position.set(0,300,1e3),this.sun.castShadow=!0;let{camera:e,mapSize:t}=this.sun.shadow;e.left=-1500,e.right=1500,e.top=1300,e.bottom=-1300,e.near=200,e.far=6e3,t.set(2048,2048),this.sun.shadow.normalBias=5,this.sun.shadow.bias=-6e-4,this.sun.shadow.radius=3,this.scene.add(this.ambient,this.sun,this.fill),this.hide()}renderer(){let e=new Wh({canvas:this.view,alpha:!0,antialias:!0,powerPreference:"high-performance"});return e.shadowMap.enabled=!0,e.shadowMap.type=V0,e}sharp=2;slow=0;pace(e){if(e>200)return;if(this.slow=Math.max(0,this.slow+(e>24?1:-.5)),this.slow>45&&this.sharp>1.2)this.sharp=Math.max(1.2,this.sharp-.4),this.slow=0}warm(){if(this.from||this.gl)return;try{this.gl=this.renderer(),this.gl.setSize(64,48,!1),this.gl.render(this.scene,this.camera)}catch{}}get running(){return this.from>0&&!this.stopAt}start(e,t,n){this.clear();try{this.gl??=this.renderer()}catch{return}let i=ng[e],r=Ff[e],s=this.show=r?r[n%r.length]:null,a=i?i.map((l,c)=>({at:l.at,move:s?.act?(u,f,h,d,g)=>(s.act(c)??l.move)(u,f,h,d,g):s?s.moves?.[c]??l.move:Jm(l,n,c),ground:l.ground,puffs:l.puffs,drive:l.drive,pieces:G4(e,l)})):V4(t).map((l,c)=>({at:void 0,ground:void 0,puffs:void 0,drive:void 0,move:ig(n,c),pieces:[l]}));if(!a.length)return;this.bodies=a.map((l)=>H4(l.at,l.move,l.pieces,t,l.puffs,l.drive,l.ground)),this.daylight(i?.findIndex((l)=>l.light)??-1,a.map((l)=>l.pieces),t),nc=null;let o=a.find((l)=>l.drive)?.drive;if(this.track=tc[(s?s.track??0:n)%tc.length],o)this.scene.add((this.stage=new Xf(this.track,o.surface??"road",t,tg[e]??eg,Boolean(s?.own))).group);for(let l of this.bodies)if((l.drive?this.stage.group:this.scene).add(l.group),l.blot)this.scene.add(l.blot);if(s?.props){let l=new Wt;(o?this.stage.group:this.scene).add(l),this.props={group:l,frame:s.props({figures:this.bodies.map((c)=>c.group),homes:this.bodies.map((c)=>c.home),place:l,sun:e==="eule"||e==="rakete"?-1:i?.findIndex((c)=>c.light)??-1})}}this.page.drawImage(t,0,0);for(let l of a)for(let c of l.pieces)(c.shape.wipe??c.shape.paint)(this.page,13);if(i)W4(this.page,(l)=>{for(let c of a)for(let u of c.pieces)u.shape.paint(l,30)});this.from=this.last=performance.now(),this.frame(this.from),this.from=this.last=performance.now();for(let l of this.layers)l.hidden=!1}daylight(e,t,n){let i=this.bodies[e];if(this.sun.color.set(16777215),!i)os.value.set(-.45,1,.55);else{os.value.set(i.home.x/620,1,.3);let r=new ot(Qf(t[e][0].shape,n)),{r:s,g:a,b:o}=r;if(Math.min(s,a,o)>.8)r.set(16773296);this.sun.color.lerp(r,.25).multiplyScalar(1/Math.max(this.sun.color.r,this.sun.color.g,this.sun.color.b)),this.halo={mesh:z4(r.lerp(new ot(16777215),.25),i.wide||100),of:i},this.scene.add(this.halo.mesh)}os.value.normalize(),this.sun.position.copy(os.value).multiplyScalar(2800)}stop(){if(this.running)this.stopAt=performance.now()}clear(){for(let e of[...this.bodies.map((t)=>t.group),...this.bodies.flatMap((t)=>t.blot?[t.blot]:[]),...this.props?[this.props.group]:[],...this.stage?[this.stage.group]:[],...this.halo?[this.halo.mesh]:[]])e.traverse((t)=>{if(t instanceof St){let n=t;n.geometry.dispose(),n.material.map?.dispose(),n.material.userData.side?.dispose(),n.material.dispose()}}),e.removeFromParent();this.stage=this.props=this.show=this.halo=null,this.bodies=[],this.from=this.stopAt=0,this.hide()}hide(){for(let e of this.layers)e.hidden=!0}frame(e){if(!this.from||!this.gl)return;if(!this.stopAt&&e-this.from<1500&&e-this.last>60)this.from+=e-this.last-60;if(this.gl&&e>this.from+1500)this.pace(e-this.last);this.last=e;let t=this.stopAt?(e-this.stopAt)/800:0;if(t>=1)return this.clear();let n=(c)=>{let u=Math.max(0,Math.min(1,c));return u*u*(3-2*u)},i=((this.stopAt||e)-this.from)/1e3,r=n(i/1.1)*(1-n(t)),s=gn.fps?Math.floor(Math.max(0,i-1.1)*gn.fps)/gn.fps:Math.max(0,i-1.1);this.ambient.intensity=Math.PI*(1-.5*r),this.sun.intensity=Math.PI*.72*r,this.fill.intensity=Math.PI*.2*r,this.sun.shadow.intensity=.75*r,this.stage?.frame(r,s);for(let c of this.bodies){c.group.position.set(c.home.x,c.home.y,0),_m();let u=c.drive&&(this.show?.own?this.show.own(c.group,s,r,c.home):pg(c.group,this.track,c.drive,s,r,c.home));if(!u)c.move(c.group,s,r,c.home);if(c.shade)c.shade.material.opacity=.2*r;if(c.blot){let f=Math.max(0,c.group.position.y-c.home.y),h=c.group.scale.x/(1+f/500),d=c.group.position.z,g=1903/(1903-d),y=-os.value.x/os.value.y;c.blot.position.set(c.group.position.x+y*(c.wide*.35*h+f*.5),c.ground+(g-1)*90*Math.sign(d),d-230*h),c.blot.scale.set(c.wide*h*(1+.3*Math.abs(y)),34*h,1),c.blot.material.opacity=.26*r/(1+f/160)}for(let[f,h]of c.bits.entries())h.group.position.set(h.at.x,h.at.y,h.z*r+(1-r)*3*f*h.group.userData.side),h.body.scale.z=Math.max(.01,r),h.move?.(h.group,s,r,h.at,u),h.k.value=r,h.time.value=s,h.bend.value=h.wave*r*Math.min(1,s);c.puffs.forEach((f,h)=>k4(f,s,r,h))}if(this.props?.frame(s,r),this.halo){let{mesh:c,of:u}=this.halo,f=u.group;c.position.set(f.position.x,f.position.y,f.position.z-90),c.scale.setScalar(f.scale.x*(1+.06*Ho(s*2.2-.5))),c.material.opacity=.75*r}let a=this.view.clientWidth,o=this.view.clientHeight,l=Math.min(this.sharp,devicePixelRatio);if(a&&(this.view.width!==Math.floor(a*l)||this.view.height!==Math.floor(o*l)))this.gl.setPixelRatio(l),this.gl.setSize(a,o,!1);this.gl.render(this.scene,this.camera)}}var ds=window,Tg=ds.ffPort??ds.webkit?.messageHandlers?.fingerfarben,Eg=Boolean(ds.ffPort),Sn=Boolean(Tg),Ag=ds.ffOwned??[],td=new Set,$a=()=>Ag,rc=(e)=>(td.add(e),()=>td.delete(e));if(Sn)ds.ffOwnedChanged=(e)=>{Ag=e;for(let t of td)t()};async function Vo(e,t){try{return await Tg.postMessage(e)}catch{return t}}var Cg=()=>Vo({do:"offers"},[]),Rg=(e)=>Vo({do:"buy",id:e},"failed"),Ig=()=>Vo({do:"restore"},!1),Pg=()=>ds.ffSaved??"";function Lg(e){if(ds.ffKeep)return ds.ffKeep(e);return Vo({do:"save",text:e},null),!0}async function nd(e,t){let n=await new Promise((i,r)=>{let s=new FileReader;s.onload=()=>i(s.result),s.onerror=r,s.readAsDataURL(e)});return Vo({do:"share",name:t,data:n.slice(n.indexOf(",")+1)},!1)}var sc=!Sn||navigator.language.toLowerCase().startsWith("de"),ke=(e,t)=>sc?e:t,ps=ke("Fingerfarben","Finger Paint Pals"),X4=["Smooth","Crayon","Glitter","Dots","Stripes","Stars","Hearts","Plaid","Waves","Fur","Bricks","Scales"],Ng=(e,t)=>ke(t,X4[e]),Z4={leer:"Blank page","leer-2":"Second blank page",bagger:"Excavator",radlader:"Wheel loader",kipper:"Dump truck",mischer:"Cement mixer",kran:"Crane",walze:"Road roller",traktor:"Tractor",feuerwehr:"Fire truck",zug:"Steam train",flugzeug:"Airplane",rennwagen:"Race car",rennen:"Car race",polizei:"Police car",krankenwagen:"Ambulance",bus:"Bus",motorrad:"Motorcycle",monstertruck:"Monster truck",muellauto:"Garbage truck",gueterzug:"Freight train",hubschrauber:"Helicopter",schildkroete:"Turtle",pinguin:"Penguin",eule:"Owl",roboter:"Robot",marienkaefer:"Ladybug",krake:"Octopus",fisch:"Fish",schmetterling:"Butterfly",katze:"Cat",dino:"Dinosaur",haus:"House",auto:"Car",rakete:"Rocket",boot:"Sailboat",blume:"Flower",eis:"Ice cream",schneemann:"Snowman",formen:"Shapes"},ac=(e,t)=>ke(t,Z4[e]);var Ya=960,oc=720,id=60;function Ug(e){let t=document.createElement("canvas"),n=t.getContext("2d");if(!("MediaRecorder"in window)||!t.captureStream)return null;t.width=Ya,t.height=oc+id;let i=["video/mp4;codecs=avc1","video/mp4","video/webm"].find((l)=>MediaRecorder.isTypeSupported(l));if(!i)return null;let r=()=>{n.fillStyle="#fffdf7",n.fillRect(0,0,Ya,oc);for(let l of e())if(!l.hidden&&l.width)n.drawImage(l,0,0,Ya,Ya*Lt/Dt);n.fillStyle="#33454d",n.fillRect(0,oc,Ya,id),n.fillStyle="#fff",n.font="600 28px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(`${ke("Gemalt mit","Painted with")} ${ps}`,Ya/2,oc+id/2)};r();let s=t.captureStream(30),a=[],o;try{o=new MediaRecorder(s,{mimeType:i,videoBitsPerSecond:4e6}),o.start()}catch{return null}return o.ondataavailable=(l)=>{if(l.data.size)a.push(l.data)},{frame:r,name:`${ps}.${i.startsWith("video/mp4")?"mp4":"webm"}`,stop:()=>new Promise((l)=>{let c=()=>{for(let u of s.getTracks())u.stop();l(a.length?new Blob(a,{type:i.split(";")[0]}):null)};if(o.state==="inactive")return c();o.onstop=c,o.onerror=c,o.stop()})}}var sd=document,rd=document.documentElement,q4=Sn&&!Eg||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0,$4=5,Fi=!1,Fg=!1,lc=null,od=()=>Fi,Wo=-1/0,Og=()=>Boolean(sd.fullscreenElement||sd.webkitFullscreenElement);function Bg(){if(q4||Og()||performance.now()-Wo<1200)return;Wo=performance.now();try{if(rd.requestFullscreen)rd.requestFullscreen({navigationUI:"hide"}).catch(()=>{Wo=-1/0});else rd.webkitRequestFullscreen?.()}catch{}}async function Y4(){if(lc||!("wakeLock"in navigator))return;try{let e=await navigator.wakeLock.request("screen");lc=e,e.addEventListener("release",()=>{lc=null})}catch{}}var ad=()=>history.state?.lock??0;function zg(){try{if(ad()<$4)history.pushState({lock:ad()+1},"")}catch{}}function ld(){if(!Fi)return;Bg(),zg(),Y4()}function cc(){Fi=!0,document.body.classList.add("locked"),ld()}function cd(){if(Fi=!1,document.body.classList.remove("locked"),lc?.release().catch(()=>{}),Wo=-1/0,sd.fullscreenElement)document.exitFullscreen().catch(()=>{})}var kg=0;for(let e of["touchstart","touchend","touchcancel"])document.addEventListener(e,(t)=>{kg=t.touches.length},{passive:!0,capture:!0});for(let e of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(e,()=>{if(Wo=-1/0,Fi&&!Og())setTimeout(()=>{if(Fi&&!kg)Bg()},60)});addEventListener("popstate",()=>{if(Fi&&ad()===0)zg()});var J4=(e)=>{if(Fi&&e.cancelable&&!e.target?.closest?.(".dialog, #picker, #start"))e.preventDefault()};for(let e of["touchstart","touchmove","touchend"])document.addEventListener(e,J4,{passive:!1});for(let e of["contextmenu","selectstart","dragstart","gesturestart","gesturechange","dblclick"])document.addEventListener(e,(t)=>{if(Fi)t.preventDefault()},{passive:!1});window.addEventListener("wheel",(e)=>{if(Fi&&e.ctrlKey)e.preventDefault()},{passive:!1});window.addEventListener("keydown",(e)=>{if(Fi&&(e.ctrlKey||e.metaKey||e.altKey||/^(F\d+|Backspace|Browser.*)$/.test(e.key)))e.preventDefault()});var Hg=window.navigation;Hg?.addEventListener("navigate",(e)=>{let t=e;if(!t.destination.sameDocument&&t.downloadRequest===null&&t.navigationType!=="traverse"&&new URL(t.destination.url).origin===location.origin)Fg=!0});if(Hg)addEventListener("beforeunload",(e)=>{if(Fi&&!Fg)e.preventDefault()});function Ks(e=Dt,t=Lt){let n=document.createElement("canvas");return n.width=e,n.height=t,n.getContext("2d")}var K4=c0*2;function Xo(e,t){let n=xr[t];e.lineJoin=e.lineCap="round",e.lineWidth=10,e.strokeStyle=e.fillStyle="#26222b";for(let i of n.areas){let r=new Path2D(i);e.globalCompositeOperation="destination-out",e.fill(r),e.globalCompositeOperation="source-over",e.stroke(r)}for(let i of n.ink??[])e.stroke(new Path2D(i));for(let i of n.black??[])e.fill(new Path2D(i))}var uc=Sn?2:1;class hc{paint=Ks();lines=Ks(Dt*uc,Lt*uc);base=Ks();scratch=Ks();masks=new Map;areas=[];strokes=[];drawn=new Map;layers=[this.paint.canvas,this.lines.canvas];sheet="leer";constructor(){this.lines.scale(uc,uc),this.open("leer",[])}open(e,t){this.sheet=e,this.areas=xr[e].areas.map((n)=>new Path2D(n)),this.masks.clear(),this.lines.clearRect(0,0,Dt,Lt),Xo(this.lines,e),this.base.fillStyle=br,this.base.fillRect(0,0,Dt,Lt),this.strokes=t,this.redraw()}get(e){return this.strokes.findLast((t)=>t.id===e)}add(e){let t=this.strokes.findIndex((n)=>n.id===e.id);if(t>=0)this.strokes[t]=e;else this.strokes.push(e);this.drawn.delete(e.id),this.draw(e),this.bake()}remove(e){let t=this.strokes.findIndex((n)=>n.id===e);if(t<0)return;this.strokes.splice(t,1),this.redraw()}region(e,t){return this.areas.findLastIndex((n)=>this.base.isPointInPath(n,e,t))}redraw(){this.paint.drawImage(this.base.canvas,0,0),this.drawn.clear();for(let e of this.strokes)this.draw(e);this.bake()}bake(){while(this.strokes.length>K4&&this.strokes[0].done){let e=this.strokes.shift();this.render(this.base,e,0,0),this.drawn.delete(e.id)}}draw(e){let t=this.drawn.get(e.id)??{n:0,way:0};if(t.n>=e.pts.length)return;let n=this.render(this.paint,e,t.n,t.way);this.drawn.set(e.id,{n:e.pts.length,way:n})}render(e,t,n,i){let r=t.pts,s=sa[t.size]/2,a=Math.max(0,n-4),o=Dt,l=Lt,c=0,u=0;for(let p=a;p<r.length;p+=2)o=Math.min(o,r[p]),c=Math.max(c,r[p]),l=Math.min(l,r[p+1]),u=Math.max(u,r[p+1]);o=Math.max(0,Math.floor(o-s-2)),l=Math.max(0,Math.floor(l-s-2));let f=Math.min(Dt,Math.ceil(c+s+2))-o,h=Math.min(Lt,Math.ceil(u+s+2))-l,d=this.areas.length&&t.region!==aa?this.scratch:e,g=f>0&&h>0;if(d.save(),d!==e)d.beginPath(),d.rect(o,l,Math.max(0,f),Math.max(0,h)),d.clip(),d.clearRect(o,l,f,h);d.lineJoin=d.lineCap="round",d.lineWidth=s*2;let y=t.color===bi&&t.tex!==Bi,m=()=>{d.strokeStyle=hg(d,t.tex,t.color,Math.floor(i/45)%Yf)};if(m(),d.beginPath(),n===0){if(d.moveTo(r[0],r[1]),d.lineTo(r[0],r[1]),y)d.stroke(),d.beginPath()}for(let p=Math.max(2,n);p<r.length;p+=2){let v=r[p-2],_=r[p-1],M=r[p],E=r[p+1],A=p>2?(r[p-4]+v)/2:v,b=p>2?(r[p-3]+_)/2:_;if(d.moveTo(A,b),d.quadraticCurveTo(v,_,(v+M)/2,(_+E)/2),d.lineTo(M,E),i+=Math.hypot(M-v,E-_),y)d.stroke(),d.beginPath(),m()}if(!y)d.stroke();if(d!==e&&g){let p=this.mask(t.region);d.globalCompositeOperation="destination-in",d.drawImage(p.g.canvas,p.x,p.y),e.drawImage(d.canvas,o,l,f,h,o,l,f,h)}return d.restore(),i}mask(e){let t=this.masks.get(e);if(t)return t;let n=Ks(),i=this.areas[e];if(i)n.fill(i);else n.fillRect(0,0,Dt,Lt);n.globalCompositeOperation="destination-out";for(let r of this.areas.slice(i?e+1:0))n.fill(r);if(this.masks.set(e,t={g:n,x:0,y:0}),i){let r=n.getImageData(0,0,Dt,Lt).data,s=Dt,a=Lt,o=-1,l=-1;for(let h=3,d=0;h<r.length;h+=4,d++)if(r[h]){let g=d%Dt,y=(d-g)/Dt;if(g<s)s=g;if(g>o)o=g;if(y<a)a=y;l=y}let c=Math.max(1,o-s+1),u=Math.max(1,l-a+1),f=Ks(c,u);f.drawImage(n.canvas,-s,-a),n.canvas.width=n.canvas.height=0,this.masks.set(e,t={g:f,x:s,y:a})}return t}picture(){let e=Ks();for(let t of this.layers)e.drawImage(t,0,0,Dt,Lt);return e.canvas}}var Gg=2300,j4=(e)=>{let t="";for(let n=0;n<e.length;n++)t+=String.fromCharCode(Gg+e[n]-(n>1?e[n-2]:0));return t},Q4=(e)=>{let t=[];for(let n=0;n<e.length;n++)t.push(e.charCodeAt(n)-Gg+(n>1?t[n-2]:0));return t},ud=(e)=>e.ink.map(([t,n,i,r,s,a])=>({id:t,tex:n,color:i,size:r,region:s,pts:Q4(a),done:!0}));class hd{write;fresh;arts=new Map;last="";constructor(e,t){this.write=e;this.fresh=t}get list(){return[...this.arts.values()].sort((e,t)=>t.at-e.at)}load(e){let t;try{t=JSON.parse(e)}catch{return}if(Array.isArray(t)){for(let[r,s]of t.entries())if(Array.isArray(s)&&zi.includes(s[0])&&Array.isArray(s[1]))this.put(this.fresh(),s[0],s[1],"",r);return}let{arts:n,last:i}=t??{};if(!Array.isArray(n))return;for(let r of n)if(r&&typeof r.id==="string"&&zi.includes(r.sheet)&&Array.isArray(r.ink))this.arts.set(r.id,r);this.last=typeof i==="string"?i:""}put(e,t,n,i,r=Date.now()){if(!n.length){this.arts.delete(e);return}this.arts.set(e,{id:e,sheet:t,at:r,thumb:i,ink:n.map((s)=>[s.id,s.tex,s.color,s.size,s.region,j4(s.pts)])})}save(){return this.write(JSON.stringify({v:2,last:this.last,arts:[...this.arts.values()]}))}}var eM=["leer","leer-2","bagger","feuerwehr","rennwagen","dino","katze","fisch","rakete","eis","auto","schmetterling"],fc="fingerfarben.",Zo=`${fc}alles`,qo=[{id:`${fc}baustelle`,name:"Baustelle und Kraftpakete",en:"Building Site and Big Trucks",sheets:["radlader","kipper","mischer","kran","walze","traktor","muellauto","monstertruck","gueterzug"]},{id:`${fc}unterwegs`,name:"Unterwegs",en:"On the Go",sheets:["rennen","polizei","krankenwagen","bus","motorrad","hubschrauber","zug","flugzeug","boot"]},{id:`${fc}tiere`,name:"Tiere und mehr",en:"Animals and More",sheets:["schildkroete","pinguin","eule","marienkaefer","krake","roboter","haus","blume","schneemann","formen"]}];function fd(e){let t=new Set(e),n=new Set(eM);if(t.has(Zo))return[...zi];for(let i of qo)if(t.has(i.id))for(let r of i.sheets)n.add(r);return zi.filter((i)=>n.has(i))}var tM={bagger:46,radlader:48,kipper:44,mischer:45,walze:42,traktor:38,feuerwehr:50,rennwagen:92,rennen:96,polizei:64,krankenwagen:60,bus:44,motorrad:78,monstertruck:40,muellauto:45,auto:62,zug:36,gueterzug:34,hubschrauber:30,flugzeug:70,boot:40},nM=["feuerwehr","polizei","krankenwagen"],xn=null,$o=null,Yo=null,ms=(()=>{try{return localStorage.getItem("ff-sound")!=="0"}catch{return!0}})(),Vg=()=>ms;function Wg(){ms=!ms;try{localStorage.setItem("ff-sound",ms?"1":"0")}catch{}if(!ms)Ja()}function Xg(){if(!Sn||!ms)return;if(!xn)xn=new AudioContext,$o=xn.createGain(),$o.gain.value=.5,$o.connect(xn.destination);if(xn.state!=="running")xn.resume().catch(()=>{})}function dd(e,t,n,i,r="sine"){let s=xn.createOscillator(),a=xn.createGain();s.type=r,s.frequency.value=e,a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(i,t+.02),a.gain.exponentialRampToValueAtTime(8e-4,t+n),s.connect(a).connect($o),s.start(t),s.stop(t+n+.05)}function Zg(e){if(!xn||!ms||xn.state!=="running")return;Ja();let t=xn.currentTime;[523,659,784,1047,1319].forEach((c,u)=>dd(c,t+u*.09,.7,.16));let n=tM[e];if(!n)return;let i=xn.createGain(),r=xn.createBiquadFilter(),s=xn.createOscillator(),a=xn.createOscillator(),o=xn.createGain(),l=xn.createGain();if(r.type="lowpass",r.frequency.value=n*7,s.type="sawtooth",s.frequency.setValueAtTime(n*.8,t),s.frequency.linearRampToValueAtTime(n*1.15,t+3),a.frequency.value=n/5,o.gain.value=.35,l.gain.value=.6,a.connect(o).connect(l.gain),s.connect(r).connect(l).connect(i).connect($o),i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(.22,t+1.4),s.start(t),a.start(t),Yo={gain:i,nodes:[s,a]},nM.includes(e))for(let c=0;c<6;c++)dd(c%2?440:587,t+1.2+c*.45,.5,.09,"triangle")}function Ja(){if(!xn||!Yo)return;let{gain:e,nodes:t}=Yo,n=xn.currentTime;Yo=null,e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(0,n,.12);for(let i of t)i.stop(n+.7)}function qg(){if(Yo)Ja();if(!xn||!ms||xn.state!=="running")return;[784,659,523].forEach((e,t)=>dd(e,xn.currentTime+t*.08,.35,.1))}var rM=sc?`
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
  <p>Questions? You’ll find the developer’s contact details on the app’s App Store page.</p>`,sM=sc?`
  <h2>iPad richtig sperren</h2>
  <p>Mit dem Geführten Zugriff bleibt Ihr Kind beim Malen und kann die App nicht verlassen. Einmal einrichten, dann sind es zwei Handgriffe:</p>
  <ol><li>Einstellungen → Bedienungshilfen → Geführter Zugriff einschalten, dort einen Code festlegen.</li>
  <li>${ps} öffnen, dann die obere Taste (oder Home-Taste) dreimal drücken und auf „Starten“ tippen.</li>
  <li>Beenden: wieder dreimal drücken und Code eingeben.</li></ol>
  <p>Das stoppt auch die Wischgesten mit vier und fünf Fingern, die beim Malen sonst die App wechseln.</p>`:`
  <h2>Lock this iPad</h2>
  <p>Guided Access keeps your child in the painting and stops them from leaving the app. Set it up once, then it takes two steps:</p>
  <ol><li>Go to Settings → Accessibility → Guided Access, turn it on and set a passcode.</li>
  <li>Open ${ps}, press the top button (or Home button) three times and tap “Start”.</li>
  <li>To end it, press three times again and enter the passcode.</li></ol>
  <p>This also stops the four and five finger swipes that would otherwise switch apps while painting.</p>`,aM=`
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
  <p>iPad: in Safari „Teilen“ → „Zum Home-Bildschirm“ und das Spiel von dort öffnen.</p>`,pd=0,Yg=(e)=>{if(e>pd)pd=e},Jg=!1,md=null,gd=0;function Fr(){clearTimeout(gd),md?.remove(),md=null}function Jo(e){let t=js(`<p></p><button class="main">${ke("Gut","OK")}</button>`,20);t.querySelector("p").textContent=e,t.querySelector("button").onclick=Fr}function js(e,t){Fr();let n=document.createElement("section");n.className="dialog",n.innerHTML=`<div role="dialog" aria-modal="true">${e}</div>`;let i=()=>{clearTimeout(gd),gd=window.setTimeout(Fr,t*1e3)};return n.addEventListener("pointerdown",i),n.addEventListener("keydown",i),i(),document.querySelector("#app").append(n),n.querySelector("button")?.focus(),md=n}function bd(e=Fr){let t=js(`${Sn?sM:aM}<button class="main">${ke("Fertig","Done")}</button>`,300);if(t.firstElementChild.classList.add("guide"),!Sn)t.querySelector(".count").textContent=`Dieses Gerät kann laut Browser ${navigator.maxTouchPoints||0} Finger gleichzeitig. Bisher beim Malen angekommen: ${pd}.`;t.querySelector("button").onclick=e}var Kg=ke("Für Erwachsene","For grown-ups"),oM=ke("Weiter malen","Keep painting"),$g=()=>Vg()?ke("Ton ausschalten","Turn sound off"):ke("Ton einschalten","Turn sound on");function xd(e){let t=js(Sn?`<h2>${Kg}</h2>
    ${e.shop?`<button data-do="shop">${ke("Mehr Bilder","More pictures")}</button>`:""}<button data-do="film">${ke("Als Video teilen","Share as a video")}</button>
    <button data-do="save">${ke("Bild speichern oder teilen","Save or share picture")}</button><button data-do="clear">${ke("Dieses Blatt leeren","Clear this page")}</button>${e.tidy?`<button data-do="tidy">${ke("Alte Bilder löschen","Delete old pictures")}</button>`:""}
    <button data-do="sound">${$g()}</button><button data-do="guide">${ke("iPad richtig sperren","Lock this iPad")}</button>
    <button data-do="privacy">${ke("Datenschutz","Privacy")}</button><button data-do="close" class="main">${oM}</button>`:`<h2>Für Erwachsene</h2>
    <button data-do="save">Bild speichern</button><button data-do="clear">Dieses Blatt leeren</button>${e.tidy?'<button data-do="tidy">Alte Bilder löschen</button>':""}
    <button data-do="guide">Tablet richtig sperren</button><button data-do="free">Dieses Tablet entsperren</button>
    <button data-do="mode">Allein oder zusammen malen</button>
    <button data-do="quit">${Jg?"Malen beenden":"Auf allen Tablets beenden"}</button><button data-do="close" class="main">Weiter malen</button>`,45),n="";t.onclick=(i)=>{let r=i.target.closest("button"),s=r?.dataset.do;if(!r||!s)return;if((s==="clear"||s==="quit")&&n!==s){n=s,r.textContent=s==="clear"?ke("Wirklich leeren? Noch einmal tippen","Really clear it? Tap again"):"Wirklich beenden? Noch einmal tippen",r.classList.add("sure");return}if(s==="sound"){Wg(),r.textContent=$g();return}if(s==="privacy"){let a=js(`${rM}<button class="main">${ke("Fertig","Done")}</button>`,300);a.firstElementChild.classList.add("guide"),a.querySelector("button").onclick=()=>xd(e);return}if(s==="guide")return bd(()=>xd(e));if(Fr(),s!=="close")e[s]?.()}}function jg(e,t){Jg=t;let n=6+Math.floor(Math.random()*4),i=6+Math.floor(Math.random()*4),r=String(n*i),s=js(`<h2>${Kg}</h2><p class="sum">${n} × ${i} = <output>?</output></p>
    <div class="keys">${[1,2,3,4,5,6,7,8,9].map((l)=>`<button>${l}</button>`).join("")}<button data-back class="wide">${ke("Zurück zum Malen","Back to painting")}</button><button>0</button></div>`,15),a="",o=(l)=>{if(a+=l,s.querySelector("output").textContent=a,a.length<r.length)return;if(a===r)xd(e);else Fr()};s.onclick=(l)=>{let c=l.target.closest("button");if(!c)return;if("back"in c.dataset)Fr();else o(c.textContent)},s.onkeydown=(l)=>{if(/^\d$/.test(l.key))o(l.key)}}function lM(e){let t=document.createElement("canvas"),n=t.getContext("2d");return t.width=Dt/10,t.height=Lt/10,n.scale(.1,.1),Xo(n,e),t}async function Qg(){let e=qo.reduce((o,l)=>o+l.sheets.length,0),t=js(`<h2>${ke("Mehr Bilder","More pictures")}</h2><p>${ke("Einmal zahlen, für immer behalten. Kein Abo.","Pay once, keep them forever. No subscription.")}</p>
    ${qo.map((o)=>`<article data-pack="${o.id}"><div class="thumbs"></div><b>${ke(o.name,o.en)}</b><small>${o.sheets.length} ${ke("Bilder","pictures")}</small><button data-buy="${o.id}" disabled>…</button></article>`).join("")}
    <article data-pack="${Zo}"><b>${ke("Alles","Everything")}</b><small>${ke(`Alle ${e} Bilder und alle künftigen Pakete`,`All ${e} pictures and every future pack`)}</small><button data-buy="${Zo}" disabled>…</button></article>
    <p class="state" role="status"></p>
    <button data-restore>${ke("Käufe wiederherstellen","Restore purchases")}</button><button class="main" data-close>${ke("Zurück zum Malen","Back to painting")}</button>`,180);t.firstElementChild.classList.add("shop");for(let o of qo)t.querySelector(`[data-pack="${o.id}"] .thumbs`).append(...o.sheets.map(lM));let n=t.querySelector(".state"),i=[],r=!1,s=()=>{let o=$a();for(let l of t.querySelectorAll("[data-buy]")){let c=l.dataset.buy,u=o.includes(c)||o.includes(Zo),f=i.find((h)=>h.id===c)?.price;l.textContent=u?ke("Gekauft","Purchased"):f??"–",l.disabled=u||!f||r}},a=rc(()=>{if(t.isConnected)s();else a()});if(t.onclick=async(o)=>{let l=o.target.closest("button");if(!l||r)return;if("close"in l.dataset)return a(),Fr();if(r=!0,s(),"restore"in l.dataset)n.textContent=ke("Käufe werden gesucht …","Looking for purchases …"),n.textContent=!await Ig()?ke("Das hat nicht geklappt. Bitte später noch einmal versuchen.","That didn’t work. Please try again later."):$a().length?ke("Käufe sind wieder da.","Your purchases are back."):ke("Mit diesem Apple-Konto wurde noch nichts gekauft.","Nothing has been purchased with this Apple Account yet.");else{n.textContent="";let c=await Rg(l.dataset.buy);n.textContent={ok:ke("Danke! Die neuen Bilder liegen im Bilderbuch.","Thank you! The new pictures are in the picture book."),pending:ke("Der Kauf wartet noch auf Freigabe in der Familie.","This purchase is waiting for approval from your family."),cancelled:"",failed:ke("Der Kauf hat nicht geklappt. Es wurde nichts freigeschaltet.","The purchase didn’t go through. Nothing was unlocked.")}[c]}r=!1,s()},s(),i=await Cg(),!i.length)n.textContent=ke("Der App Store ist gerade nicht erreichbar. Zum Kaufen braucht das iPad Internet.","The App Store can’t be reached right now. The iPad needs internet to buy pictures.");s()}var xc=bi+1,cM=4e3,uM=2500,Qs=(e)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,ea={undo:Qs('<path d="M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3"/>'),sheets:Qs('<path d="M21 12.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h7.5M3 15l4.5-4.5 4 4 2.5-2 1.5 1.2"/><circle cx="15.5" cy="8.3" r="1.5"/><path d="M18.5 15v7M15 18.5h7" stroke-width="2.4"/>'),lock:Qs('<rect x="5" y="11" width="14" height="10" rx="2"/><path class="shut" d="M8 11V7a4 4 0 0 1 8 0v4"/><path class="free" d="M8 11V7a4 4 0 0 1 7.500-2"/>'),wand:Qs('<path d="m4 20 10-10M12 8l4 4M17 2v4M15 4h4M20 10v4M18 12h4M8 3v3M6.500 4.500h3"/>'),inside:Qs('<path d="M7 9c2-2 2 7 4 5s1-8 3-7 1 9 3 7" stroke="#e5322d" stroke-width="3"/><circle cx="12" cy="12" r="9.500"/>'),across:Qs('<circle cx="12" cy="12" r="7"/><path d="M2 8c4-6 3 13 7 8s1-14 5-12 0 16 4 14 2-8 4-9" stroke="#e5322d" stroke-width="3"/>'),eraser:Qs('<path d="m4 15 9-9a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3l-7 7H8zM9 10l7 7M8 20h13"/>')},dc=(e,t,n,i)=>`<g transform="translate(${e} ${t}) scale(${n})">${[[22,46,"#ff8a1f"],[38,26,"#ffd21f"],[58,21,"#9bd32c"],[76,32,"#2f7de0"],[86,60,"#f56bb0"]].map(([r,s,a])=>`<circle cx="${r}" cy="${s}" r="9" fill="${a}"/>`).join("")}<path d="M36 70c0-16 10-25 22-25s20 9 20 22-10 21-22 21-20-6-20-18z" fill="${i}"/></g>`,r0={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},s0=(e,t="abcdefghijkmnpqrstuvwxyz23456789")=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join(""),to=new URLSearchParams(location.search),yr=to.get("watch")==="1",wd=to.get("pid")??to.get("partyPid")??r0.get("ff-pid")??s0(14);if(!to.has("pid")&&!to.has("partyPid"))r0.set("ff-pid",wd);var hM=yr?"tv"+s0(10):wd,a0=document.createElement("div");a0.id="app";a0.innerHTML=`
  <nav id="inks" aria-label="${ke("Farben","Colors")}">${[...zr.map((e,t)=>t),bi,xc].map((e)=>`<button data-color="${e}" aria-label="${e===bi?ke("Regenbogen","Rainbow"):e===xc?ke("Jeder Finger eine andere Farbe","A different color for every finger"):`${ke("Farbe","Color")} ${e+1}`}" style="${e<bi?`background:${zr[e]}`:""}"></button>`).join("")}
    <button data-free="0" class="tool" aria-label="${ke("In den Formen malen","Paint inside the shapes")}">${ea.inside}</button><button data-free="1" class="tool" aria-label="${ke("Frei über alles malen","Paint anywhere")}">${ea.across}</button>
    <button data-undo class="tool" aria-label="${ke("Rückgängig","Undo")}">${ea.undo}</button><button data-lock class="tool" aria-label="${ke("Für Erwachsene: gedrückt halten","For grown-ups: press and hold")}">${ea.lock}</button>
    <button data-sheets class="tool big" aria-label="${ke("Bilder: neu anfangen oder weitermalen","Pictures: start new or continue")}">${ea.sheets}</button></nav>
  <main id="board"><div id="sheet"></div></main>
  <nav id="kit" aria-label="${ke("Muster und Pinsel","Patterns and brushes")}">${wc.map((e,t)=>`<button data-tex="${t}" aria-label="${Ng(t,e)}"></button>`).join("")}
    ${sa.map((e,t)=>`<button data-size="${t}" class="tool" aria-label="${ke("Pinsel","Brush")} ${t+1}"><i style="--s:${[18,38,66][t]}%"></i></button>`).join("")}<button data-tex="${Bi}" class="tool" aria-label="${ke("Radierer","Eraser")}">${ea.eraser}</button>
    <button data-play class="tool big" aria-label="${ke("Lebendig machen","Bring it to life")}" aria-pressed="false">${ea.wand}</button></nav>
  <div id="net" role="status" hidden>Keine Verbindung. Weitermalen geht trotzdem.</div>
  <section id="picker" hidden></section>
  <section id="start" ${yr?"hidden":""}><div><button id="solo"><svg viewBox="0 0 100 100" aria-hidden="true">${dc(0,0,1,"#e5322d")}</svg><b>Allein</b></button>
    <button id="team"><svg viewBox="0 0 100 100" aria-hidden="true">${dc(24,-4,.52,"#23964a")}${dc(-2,44,.52,"#e5322d")}${dc(48,44,.52,"#5b3fc4")}</svg><b>Zusammen</b></button></div>
    <button id="help">Für Eltern: Tablet richtig sperren</button></section>`;document.body.append(a0);document.body.classList.toggle("tv",yr);document.body.classList.toggle("app",Sn);document.documentElement.lang=ke("de","en");var ai=(e)=>a0.querySelector(e),ta=ai("#board"),Td=ai("#sheet"),ri=ai("#picker"),Mt=new hc,si=new ed;Td.append(...Mt.layers,...si.layers);var Ka=0,ja=0,Ed=1,Ad=r0.get("ff-free")==="1";function Ko(){for(let e of a0.querySelectorAll("[data-color],[data-tex],[data-size],[data-free]")){let t=e.dataset,n=t.color?+t.color===Ka&&ja!==Bi:t.tex?+t.tex===ja:t.free?t.free==="1"===Ad:+t.size===Ed;if(e.setAttribute("aria-pressed",String(n)),t.tex&&+t.tex!==Bi){let i=document.createElement("canvas"),r=i.getContext("2d");i.width=i.height=96;for(let s=0;s<4;s++)r.drawImage(Jf(+t.tex,Ka===xc?[0,2,6,8][s]:Ka,s*8),s*24,0,24,96,s*24,0,24,96);e.replaceChildren(i)}}}function e2(e){let t=e.dataset;if(gs&&!ri.contains(e))return;if(t.color){if(Ka=+t.color,ja===Bi)ja=0;Ko()}else if(t.tex)ja=+t.tex,Ko();else if(t.size)Ed=+t.size,Ko();else if(t.free)Ad=t.free==="1",r0.set("ff-free",t.free),Ko();else if("undo"in t)vc(),xi({t:"undo"});else if("play"in t){if(e0(Cd,!xs),!xi({t:"play",on:!xs}))n0()}else if("sheets"in t)i0();else if("shut"in t)Or=!1,ri.hidden=!0;else if(t.art){if(Or)yM(e,t.art);else if(ri.hidden=!0,t.art!==na)a2(Vn.arts.get(t.art))}else if(t.sheet){if(Or=!1,ri.hidden=!0,rn)bc(t.sheet);else if(t.sheet!==Mt.sheet)_c(t.sheet)}}for(let e of[ai("#inks"),ai("#kit"),ri])e.addEventListener("pointerdown",(t)=>{let n=t.target.closest("button");if(!n||e===ri)return;if("lock"in n.dataset)xM(n,t.pointerId);else e2(n)}),e.addEventListener("click",(t)=>{let n=t.target.closest("button");if(n&&(e===ri||t.detail===0))if("lock"in n.dataset)n2();else e2(n)});var gs=0,Cd=6e3,fM=5e3,dM=8e3,pM=1200,mM=1200;function e0(e,t=!1){clearTimeout(gs),gs=window.setTimeout(n0,e),document.body.classList.add("busy"),document.body.classList.toggle("loading",t)}function n0(){clearTimeout(gs),gs=0,document.body.classList.remove("busy","loading")}var xs=!1,jo=0,yd=0,_d=0;function Rd(e,t=0){if(xs=e,e)yd=t;if(clearTimeout(_d),e&&rn)Ld({t:"solo",wand:!0});if(e){for(let i of fi.values())Mt.draw(i),i.done=!0;fi.clear(),e0(Cd,!0);let n=++jo;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(n!==jo)return;if(si.start(Mt.sheet,Mt.picture(),t),ai("[data-play]").setAttribute("aria-pressed",String(si.running)),!si.running)return n0();if(e0(so[Mt.sheet]?dM:fM),Zg(Mt.sheet),so[Mt.sheet])_d=window.setTimeout(()=>{if(n===jo&&si.running)xi({t:"play",on:!1})},Of(Mt.sheet,yd)*1e3+mM)}));return}if(jo++,si.running)e0(pM),qg();else n0();si.stop(),ai("[data-play]").setAttribute("aria-pressed","false")}function Id(){document.body.classList.toggle("blank",!xr[Mt.sheet].areas.length),xs=!1,clearTimeout(_d),Ja(),jo++,n0(),si.clear(),ai("[data-play]").setAttribute("aria-pressed","false")}var n2=()=>od()?jg({clear:()=>void xi({t:"clear"}),save:()=>Mt.picture().toBlob((e)=>{if(!e)return;if(Sn)return void nd(e,`${ps} ${ac(Mt.sheet,xr[Mt.sheet].name)}.png`);let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=`fingerfarben-${Mt.sheet}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}),free:cd,tidy:rn?()=>{if(Or=!0,i0(),!Vn.arts.size)Or=!1,i0()}:void 0,shop:Qg,film:gM,quit:()=>{if(eo==="solo"||!xi({t:"quit"}))i2()},mode:()=>{ai("#start").hidden=!1}},eo==="solo"):cc(),gc=null;function gM(){if(gc)return;if(xs||si.running)xi({t:"play",on:!1}),Rd(!1),si.clear();xi({t:"play",on:!0});let e=performance.now(),t=setInterval(()=>{if(!si.running){if(performance.now()-e>Cd)clearInterval(t),Jo(ke("Erst etwas malen, dann klappt das Video.","Paint something first, then you can make a video."));return}clearInterval(t);let n=gc=Ug(()=>[...Mt.layers,...si.layers]);if(!n)return Jo(ke("Auf diesem Gerät lässt sich leider kein Video aufnehmen.","Sorry, this device can’t record a video."));let i=Of(Mt.sheet,yd)*1e3+600;e0(i+1e3),setTimeout(async()=>{gc=null;let r=await n.stop();if(!r||!await nd(r,n.name))Jo(ke("Das Video hat nicht geklappt. Bitte noch einmal versuchen.","The video didn’t work. Please try again."))},i)},50)}function xM(e,t){if(!od())return cc();e.classList.add("holding");let n=(r)=>{if(r&&r.pointerId!==t)return;clearTimeout(i),e.classList.remove("holding"),removeEventListener("pointerup",n),removeEventListener("pointercancel",n)},i=setTimeout(()=>{n(),n2()},uM);addEventListener("pointerup",n),addEventListener("pointercancel",n)}function i2(){if(yr)return;cd();let e=[...document.body.children].map((t)=>t.shadowRoot?.querySelector("#yes")).find(Boolean);if(e)e.click();else location.href="/"}var Pd={};function r2(){for(let e of ri.querySelectorAll("[data-sheet]")){let t=(Pd[e.dataset.sheet]??0)-(e.dataset.sheet===Mt.sheet?1:0);e.querySelector("span").textContent="●".repeat(Math.max(0,Math.min(6,t))),e.setAttribute("aria-pressed",String(e.dataset.sheet===Mt.sheet))}}var bM='<svg class="plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';function i0(){ia(),ri.replaceChildren();let e=(n,i)=>{let r=document.createElement("h2"),s=document.createElement("div");return r.textContent=n,s.className=i,ri.append(r,s),s},t=document.createElement("button");if(t.dataset.shut="",t.className="shut-book",t.setAttribute("aria-label",ke("Weiter malen","Keep painting")),t.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',ri.append(t),ri.classList.toggle("trash",Or),rn&&Vn.arts.size){let n=e(Or?ke("Welches Bild löschen?","Delete which picture?"):ke("Meine Bilder","My pictures"),"mine");for(let i of Vn.list){let r=document.createElement("button"),s=new Image;r.dataset.art=i.id,r.setAttribute("aria-label",ac(i.sheet,xr[i.sheet].name)),r.setAttribute("aria-pressed",String(i.id===na)),s.src=i.thumb||=s2(i),s.alt="",s.draggable=!1,r.append(s),n.append(r)}}if(!Or){let n=e(rn?ke("Neues Bild","New picture"):ke("Bild aussuchen","Choose a picture"),"fresh");for(let i of Sn?fd($a()):zi){if(rn&&i==="leer-2")continue;let r=document.createElement("button"),s=document.createElement("canvas"),a=s.getContext("2d");if(r.dataset.sheet=i,r.setAttribute("aria-label",ac(i,xr[i].name)),s.width=Dt/4,s.height=Lt/4,a.scale(.25,.25),Xo(a,i),r.append(s,document.createElement("span")),i==="leer")r.insertAdjacentHTML("beforeend",bM);n.append(r)}if(!rn)r2()}ri.hidden=!1,ri.scrollTop=0}var Vn=new hd((e)=>{if(Sn)return Lg(e);try{return localStorage.setItem("ff-solo",e),!0}catch{return!1}},()=>s0(10)),na="",no=!1,vd=!1,Or=!1;function s2(e){let t=document.createElement("canvas"),n=t.getContext("2d");t.width=280,t.height=210;let i=Mt;if(e)i=new hc,i.open(e.sheet,ud(e));return n.imageSmoothingQuality="high",n.drawImage(i.picture(),0,0,280,210),t.toDataURL("image/jpeg",.72)}function ia(){if(!rn)return;if(vc(),!no)return;no=!1,Vn.put(na,Mt.sheet,rn.take(Mt.sheet),s2()),Vn.last=na;let e=Vn.save();if(!e&&!vd)Jo(ke("Der Speicher ist voll. Bitte im Bereich für Erwachsene alte Bilder löschen, sonst geht Neues verloren.","Storage is full. Please delete some old pictures in the grown-ups area, or new ones will be lost."));vd=!e}function a2(e){ia(),na=Vn.last=e.id,Vn.save(),rn.lay(yc,e.sheet,ud(e)),_c(e.sheet),no=!1}function bc(e){ia(),na=s0(10),rn.lay(yc,e,[]),_c(e),no=!1}function yM(e,t){if(!e.classList.contains("sure")){for(let n of ri.querySelectorAll(".sure"))n.classList.remove("sure");e.classList.add("sure");return}if(Vn.arts.delete(t),Vn.save(),vd=!1,t===na)no=!1,bc(Mt.sheet);if(!Vn.arts.size)Or=!1;i0()}var ra=null,Qa=!1,io=new Map,eo=yr?"team":null,rn=null,yc={pid:wd,room:"SOLO",name:"",watch:!1,send:(e)=>o2(JSON.parse(e))},Ld=(e)=>{if(ra?.readyState===1)ra.send(JSON.stringify(e))},t0={pid:"screen",room:"SOLO",name:"",watch:!0,send:(e)=>{let t=JSON.parse(e);if(t.t!=="who"&&t.t!=="quit"&&t.t!=="mirror")Ld({t:"mirror",m:t})}};function Md(e){if(ai("#start").hidden=!0,cc(),eo===e)return;if(eo==="solo")ia();if(eo=e,rn=null,Pd={},e==="solo"){if(ai("#net").hidden=!0,rn=new Rc("SOLO",Date.now,15e4),rn.join(yc),ra?.close(),!Vn.arts.size)Vn.load(Sn?Pg():r0.get("ff-solo")??"");let t=Vn.arts.get(Vn.last)??Vn.list[0];if(t)a2(t);else bc("leer");return}_c(Mt.sheet)}var xi=(e)=>{if(rn){if(e.t==="begin"||e.t==="more"||e.t==="undo"||e.t==="clear")no=!0;return rn.receive(yc,JSON.stringify(e)),!0}if(ra?.readyState!==1)return!1;return ra.send(JSON.stringify(e)),!0};function _c(e){vc(),fi.clear(),io.clear(),Qa=!1,Mt.open(e,[]),Id(),xi({t:"open",sheet:e})}function vc(){if(!Qa||!rn&&ra?.readyState!==1)return;for(let[e,t]of io){if(t.sent<0)xi({t:"begin",stroke:{...t.s,done:!1}});else if(t.sent<t.s.pts.length)xi({t:"more",id:e,pts:t.s.pts.slice(t.sent)});if(t.sent=t.s.pts.length,t.s.done)xi({t:"end",id:e}),io.delete(e)}}function o2(e){if(e.t==="quit")return i2();if(e.t==="mirror"){if(!rn)return;if(rn.conns.has(t0))rn.leave(t0);if(e.on)rn.join(t0);return}if(e.t==="who")return Pd=e.count,r2();if(e.t==="sheet"){if(!yr&&e.sheet!==Mt.sheet)return;if(Qa&&!yr)io.clear(),fi.clear();Mt.open(e.sheet,e.strokes),Id();for(let n of io.values())n.sent=-1,Mt.add(n.s);Qa=!0;return}if(!Qa)return;if(e.t==="play")return Rd(e.on,e.variant);if(e.t==="begin")return Mt.add(e.stroke);if(e.t==="undo")return Mt.remove(e.id);let t=Mt.get(e.id);if(!t)return;if(e.t==="end")t.done=!0;else{for(let n of e.pts)t.pts.push(n);Mt.draw(t)}}function l2(){let e=(to.get("name")??"").slice(0,14),t=ra=new WebSocket(`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws/fingerfarben?${new URLSearchParams({pid:hM,name:e,...yr?{watch:"1"}:{}})}`);t.onopen=()=>{if(ai("#net").hidden=!0,!yr&&eo==="team")xi({t:"open",sheet:Mt.sheet});if(rn)Ld({t:"solo",wand:xs})},t.onmessage=(n)=>{let i=JSON.parse(n.data);if(!rn||i.t==="quit"||i.t==="mirror")o2(i)},t.onclose=()=>{if(rn?.conns.has(t0))rn.leave(t0);if(!rn)Qa=!1,ai("#net").hidden=!1;setTimeout(l2,1500)}}var fi=new Map,_M=s0(8),vM=0,Qo=Td.getBoundingClientRect(),Sd=()=>{Qo=Td.getBoundingClientRect()};new ResizeObserver(Sd).observe(ta);var pc=(e)=>[Math.round((e.clientX-Qo.left)/Qo.width*Dt),Math.round((e.clientY-Qo.top)/Qo.height*Lt)];function mc(e,t,n,i){let r=new Set([...fi.values()].map((l)=>l.color)),s=zr.map((l,c)=>c).filter((l)=>!r.has(l)),a=s.length?s:zr.map((l,c)=>c),o={id:`${_M}-${vM++}`,tex:ja,size:Ed,color:Ka===xc?a[Math.floor(Math.random()*a.length)]:Ka,region:Ad?aa:Mt.region(t,n),...i&&{tex:i.tex,size:i.size,color:i.color,region:i.region},pts:[t,n],done:!1};fi.set(e,o),io.set(o.id,{s:o,sent:-1}),Mt.add(o)}if(!yr){let e=()=>{if(gs)return!1;if(si.running)return xi({t:"play",on:!1}),Rd(!1),!1;if(xs)xi({t:"play",on:!1});return Sd(),!0},t=(r,s)=>{for(let a of s){let o=fi.get(r);if(!o)return;let[l,c]=pc(a),u=o.pts.length;if(Math.hypot(l-o.pts[u-2],c-o.pts[u-1])<5)continue;if(o.pts.push(l,c),o.pts.length>=cM)Mt.draw(o),o.done=!0,mc(r,l,c,o)}},n=(r)=>{let s=fi.get(r);if(s)Mt.draw(s),s.done=!0,fi.delete(r)},i=(r)=>{if(r.cancelable)r.preventDefault();let s=[...r.touches].filter((l)=>ta.contains(l.target)&&l.touchType!=="stylus"),a=new Set(s.map((l)=>"f"+l.identifier));if(r.type==="touchend")for(let l of r.changedTouches)t("f"+l.identifier,[l]);for(let l of[...fi.keys()])if(typeof l==="string"&&!a.has(l))n(l);if(r.type==="touchend"||r.type==="touchcancel")return;let o=r.type==="touchstart"?new Set([...r.changedTouches].map((l)=>l.identifier)):null;for(let l of s){let c="f"+l.identifier;if(fi.has(c))t(c,[l]);else if(o?.has(l.identifier)){if(!e())return;mc(c,...pc(l))}else if(!gs&&!xs&&!si.running)Sd(),mc(c,...pc(l))}};for(let r of["touchstart","touchmove","touchend","touchcancel"])ta.addEventListener(r,i,{passive:!1});ta.addEventListener("pointerdown",(r)=>{if(r.button>0||r.pointerType==="touch"||!e())return;try{ta.setPointerCapture(r.pointerId)}catch{}mc(r.pointerId,...pc(r))}),ta.addEventListener("pointermove",(r)=>{if(!fi.has(r.pointerId))return;let s=r.getCoalescedEvents?.()??[];t(r.pointerId,s.length?s:[r])});for(let r of["pointerup","pointercancel","lostpointercapture"])ta.addEventListener(r,(s)=>n(s.pointerId));for(let r of["touchstart","touchmove"])addEventListener(r,(s)=>Yg(s.touches.length),{passive:!0});for(let r of["pointerup","touchend","click"])addEventListener(r,()=>{if(!fi.size)ld()});for(let r of["pointerup","click"])ai("#solo").addEventListener(r,()=>Md("solo")),ai("#team").addEventListener(r,()=>Md("team"));document.addEventListener("visibilitychange",()=>{if(document.hidden)ia()}),addEventListener("pagehide",ia),ai("#help").addEventListener("click",()=>bd())}var t2=0;requestAnimationFrame(function e(t){for(let n of fi.values())Mt.draw(n);if(si.frame(performance.now()),gc?.frame(),t-t2>40)t2=t,vc();requestAnimationFrame(e)});Ko();Id();if(Sn){Md("solo"),rc(()=>{if(!ri.hidden)i0();if(!fd($a()).includes(Mt.sheet))bc("leer")});for(let e of["pointerdown","pointerup"])addEventListener(e,Xg,{capture:!0});document.addEventListener("visibilitychange",()=>{if(document.hidden)Ja()}),setTimeout(()=>si.warm(),600),setInterval(()=>{if(!fi.size&&!gs)ia()},15e3)}else l2();
