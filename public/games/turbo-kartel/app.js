var du="188";var fu=0,_l=1,pu=2;var ki=1,mu=2,Ns=3,Ds=0,sn=1,gt=2,li=0,br=1,Kt=2,xl=3,vl=4,gu=5;var Us=100,_u=101,xu=102,vu=103,yu=104,Mu=200,Su=201,bu=202,Eu=203,Tu=204,wu=205,Au=206,Ru=207,Cu=208,Iu=209,Pu=210,Lu=211,Nu=212,Du=213,Uu=214,Fu=0,Ou=1,Bu=2,yl=3,zu=4,Hu=5,Gu=6,ku=7,Wu=0,Vu=1,Xu=2,Zn=0,Er=1,Tr=2,wr=3,Wi=4,Ar=5,Rr=6,Cr=7;var Vi=301,Ti=302,Ir=303,Pr=304,qu=1000,ka=1001,Yu=1002,gn=1003,Wa=1004;var Ml=1005;var Tn=1006,Zu=1007;var Fs=1008;var zn=1009,Ju=1010,$u=1011,Lr=1012,Sl=1013,wi=1014,wn=1015,Zt=1016,bl=1017,El=1018,Xi=1020,Ku=35902,Qu=35899,ju=1021,ed=1022,ci=1023,qi=1026,hi=1027,td=1028,Tl=1029,Yi=1030,wl=1031;var Al=1033,Va=33776,Xa=33777,qa=33778,Ya=33779,Rl=35840,Cl=35841,Il=35842,Pl=35843,Ll=36196,Nl=37492,Dl=37496,Ul=37488,Fl=37489,Za=37490,Ol=37491,Bl=37808,zl=37809,Hl=37810,Gl=37811,kl=37812,Wl=37813,Vl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,Jl=37819,$l=37820,Kl=37821,Ql=36492,jl=36494,ec=36495,tc=36283,nc=36284,Ja=36285,ic=36286;var sc=0,nd=1,Zi="",Os="srgb",rc="srgb-linear",ac="linear",vt="srgb";var id=512,sd=513,rd=514,oc=515,ad=516,od=517,lc=518,cc=519;var Nr=35048;var hc="300 es",uc=2000;function jf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var ep={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")ep.Float16Array=Float16Array;function tp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function _r(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ld(){let e=_r("canvas");return e.style.display="block",e}var wh={},Cs=null;function xr(...e){let t="THREE."+e.shift();if(Cs)Cs("log",t,...e);else console.log(t,...e)}function cd(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function We(...e){e=cd(e);let t="THREE."+e.shift();if(Cs)Cs("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function He(...e){e=cd(e);let t="THREE."+e.shift();if(Cs)Cs("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function En(...e){let t=e.join(" ");if(t in wh)return;wh[t]=!0,We(...e)}function hd(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var ud={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class ui{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ah=1234567,fr=Math.PI/180,Is=180/Math.PI;function di(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[n&63|128]+tn[n>>8&255]+"-"+tn[n>>16&255]+tn[n>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function je(e,t,n){return Math.max(t,Math.min(n,e))}function dc(e,t){return(e%t+t)%t}function np(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function ip(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function pr(e,t,n){return(1-n)*e+n*t}function sp(e,t,n,i){return pr(e,t,1-Math.exp(-n*i))}function rp(e,t=1){return t-Math.abs(dc(e,t*2)-t)}function ap(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function op(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function lp(e,t){return e+Math.floor(Math.random()*(t-e+1))}function cp(e,t){return e+Math.random()*(t-e)}function hp(e){return e*(0.5-Math.random())}function up(e){if(e!==void 0)Ah=e;let t=Ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dp(e){return e*fr}function fp(e){return e*Is}function pp(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function mp(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Dr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function gp(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),g=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*m,l*g,o*c);break;case"YXY":e.set(l*g,o*h,l*m,o*c);break;case"ZYZ":e.set(l*m,l*g,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $a(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fc(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=$a(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function pc(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=$a(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Hn={DEG2RAD:fr,RAD2DEG:Is,generateUUID:di,clamp:je,euclideanModulo:dc,mapLinear:np,inverseLerp:ip,lerp:pr,damp:sp,pingpong:rp,smoothstep:ap,smootherstep:op,randInt:lp,randFloat:cp,randFloatSpread:hp,seededRandom:up,degToRad:dp,radToDeg:fp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:Dr,setQuaternionFromProperEuler:gp,normalize:pc,denormalize:fc};class re{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],g=s[r+2],m=s[r+3];if(h!==m||o!==d||l!==u||c!==g){let x=o*d+l*u+c*g+h*m;if(x<0)d=-d,u=-u,g=-g,m=-m,x=-x;let p=1-a;if(x<0.9995){let f=Math.acos(x),E=Math.sin(f);p=Math.sin(p*f)/E,a=Math.sin(a*f)/E,o=o*p+d*a,l=l*p+u*a,c=c*p+g*a,h=h*p+m*a}else{o=o*p+d*a,l=l*p+u*a,c=c*p+g*a,h=h*p+m*a;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],g=s[r+3];return e[t]=a*g+c*h+o*u-l*d,e[t+1]=o*g+c*d+l*h-a*u,e[t+2]=l*g+c*u+a*d-o*h,e[t+3]=c*g-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h-d*u*g;break;case"YXZ":this._x=d*c*h+l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h+d*u*g;break;case"ZXY":this._x=d*c*h-l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h-d*u*g;break;case"ZYX":this._x=d*c*h-l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h+d*u*g;break;case"YZX":this._x=d*c*h+l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h-d*u*g;break;case"XZY":this._x=d*c*h-l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h+d*u*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Go.copy(this).projectOnVector(e),this.sub(Go)}reflect(e){return this.sub(Go.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Go=new N,Rh=new rn;class Je{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],g=n[8],m=i[0],x=i[3],p=i[6],f=i[1],E=i[4],S=i[7],y=i[2],T=i[5],w=i[8];return s[0]=r*m+a*f+o*y,s[3]=r*x+a*E+o*T,s[6]=r*p+a*S+o*w,s[1]=l*m+c*f+h*y,s[4]=l*x+c*E+h*T,s[7]=l*p+c*S+h*w,s[2]=d*m+u*f+g*y,s[5]=d*x+u*E+g*T,s[8]=d*p+u*S+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,g=t*h+n*d+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=h*m,e[1]=(i*l-c*n)*m,e[2]=(a*n-i*r)*m,e[3]=d*m,e[4]=(c*t-i*o)*m,e[5]=(i*s-a*t)*m,e[6]=u*m,e[7]=(n*o-l*t)*m,e[8]=(r*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return En("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ko.makeScale(e,t)),this}rotate(e){return En("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ko.makeRotation(-e)),this}translate(e,t){return En("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ko.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var ko=new Je,Ch=new Je().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Ih=new Je().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function _p(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Ch,fromXYZ:Ih,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Ch,fromXYZ:Ih,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var at=_p();function ai(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Rs(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var hs;class mc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(hs===void 0)hs=_r("canvas");hs.width=e.width,hs.height=e.height;let i=hs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ai(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(ai(t[n]/255)*255);else t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var xp=0;class Ur{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Wo(i[r].image));else s.push(Wo(i[r]))}else s=Wo(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Wo(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return mc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return We("Texture: Unable to serialize Texture."),{}}var vp=0,Vo=new N;class $t extends ui{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=$t.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=di(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=300;$t.DEFAULT_ANISOTROPY=1;class bt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],g=o[9],m=o[2],x=o[6],p=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-m)<0.01&&Math.abs(g-x)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+m)<0.1&&Math.abs(g+x)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,S=(u+1)/2,y=(p+1)/2,T=(c+d)/4,w=(h+m)/4,_=(g+x)/4;if(E>S&&E>y)if(E<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(E),i=T/n,s=w/n;else if(S>y)if(S<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(S),n=T/i,s=_/i;else if(y<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(y),n=w/s,i=_/s;return this.set(n,i,s,t),this}let f=Math.sqrt((x-g)*(x-g)+(h-m)*(h-m)+(d-c)*(d-c));if(Math.abs(f)<0.001)f=1;return this.x=(x-g)/f,this.y=(h-m)/f,this.z=(d-c)/f,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gc extends ui{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new $t({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zt extends gc{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Ka extends $t{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _c extends $t{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ft{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,g,m,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,g,m,x)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,g,m,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=h,p[14]=d,p[3]=u,p[7]=g,p[11]=m,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/us.setFromMatrixColumn(e,0).length(),s=1/us.setFromMatrixColumn(e,1).length(),r=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,g=a*c,m=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+g*l,t[5]=d-m*l,t[9]=-a*o,t[2]=m-d*l,t[6]=g+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,g=l*c,m=l*h;t[0]=d+m*a,t[4]=g*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-g,t[6]=m+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,g=l*c,m=l*h;t[0]=d-m*a,t[4]=-r*h,t[8]=g+u*a,t[1]=u+g*a,t[5]=r*c,t[9]=m-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,g=a*c,m=a*h;t[0]=o*c,t[4]=g*l-u,t[8]=d*l+m,t[1]=o*h,t[5]=m*l+d,t[9]=u*l-g,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,g=a*o,m=a*l;t[0]=o*c,t[4]=m-d*h,t[8]=g*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+g,t[10]=d-m*h}else if(e.order==="XZY"){let d=r*o,u=r*l,g=a*o,m=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+m,t[5]=r*c,t[9]=u*h-g,t[2]=g*h-u,t[6]=a*c,t[10]=m*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yp,e,Mp)}lookAt(e,t,n){let i=this.elements;if(pn.subVectors(e,t),pn.lengthSq()===0)pn.z=1;if(pn.normalize(),Mi.crossVectors(n,pn),Mi.lengthSq()===0){if(Math.abs(n.z)===1)pn.x+=0.0001;else pn.z+=0.0001;pn.normalize(),Mi.crossVectors(n,pn)}return Mi.normalize(),la.crossVectors(pn,Mi),i[0]=Mi.x,i[4]=la.x,i[8]=pn.x,i[1]=Mi.y,i[5]=la.y,i[9]=pn.y,i[2]=Mi.z,i[6]=la.z,i[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],g=n[2],m=n[6],x=n[10],p=n[14],f=n[3],E=n[7],S=n[11],y=n[15],T=i[0],w=i[4],_=i[8],v=i[12],R=i[1],D=i[5],C=i[9],B=i[13],P=i[2],I=i[6],G=i[10],V=i[14],O=i[3],K=i[7],q=i[11],H=i[15];return s[0]=r*T+a*R+o*P+l*O,s[4]=r*w+a*D+o*I+l*K,s[8]=r*_+a*C+o*G+l*q,s[12]=r*v+a*B+o*V+l*H,s[1]=c*T+h*R+d*P+u*O,s[5]=c*w+h*D+d*I+u*K,s[9]=c*_+h*C+d*G+u*q,s[13]=c*v+h*B+d*V+u*H,s[2]=g*T+m*R+x*P+p*O,s[6]=g*w+m*D+x*I+p*K,s[10]=g*_+m*C+x*G+p*q,s[14]=g*v+m*B+x*V+p*H,s[3]=f*T+E*R+S*P+y*O,s[7]=f*w+E*D+S*I+y*K,s[11]=f*_+E*C+S*G+y*q,s[15]=f*v+E*B+S*V+y*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],g=e[3],m=e[7],x=e[11],p=e[15],f=o*u-l*d,E=a*u-l*h,S=a*d-o*h,y=r*u-l*c,T=r*d-o*c,w=r*h-a*c;return t*(m*f-x*E+p*S)-n*(g*f-x*y+p*T)+i*(g*E-m*y+p*w)-s*(g*S-m*T+x*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],g=e[12],m=e[13],x=e[14],p=e[15],f=t*a-n*r,E=t*o-i*r,S=t*l-s*r,y=n*o-i*a,T=n*l-s*a,w=i*l-s*o,_=c*m-h*g,v=c*x-d*g,R=c*p-u*g,D=h*x-d*m,C=h*p-u*m,B=d*p-u*x,P=f*B-E*C+S*D+y*R-T*v+w*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/P;return e[0]=(a*B-o*C+l*D)*I,e[1]=(i*C-n*B-s*D)*I,e[2]=(m*w-x*T+p*y)*I,e[3]=(d*T-h*w-u*y)*I,e[4]=(o*R-r*B-l*v)*I,e[5]=(t*B-i*R+s*v)*I,e[6]=(x*S-g*w-p*E)*I,e[7]=(c*w-d*S+u*E)*I,e[8]=(r*C-a*R+l*_)*I,e[9]=(n*R-t*C-s*_)*I,e[10]=(g*T-m*S+p*f)*I,e[11]=(h*S-c*T-u*f)*I,e[12]=(a*v-r*D-o*_)*I,e[13]=(t*D-n*v+i*_)*I,e[14]=(m*E-g*y-x*f)*I,e[15]=(c*y-h*E+d*f)*I,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,g=s*h,m=r*c,x=r*h,p=a*h,f=o*l,E=o*c,S=o*h,{x:y,y:T,z:w}=n;return i[0]=(1-(m+p))*y,i[1]=(u+S)*y,i[2]=(g-E)*y,i[3]=0,i[4]=(u-S)*T,i[5]=(1-(d+p))*T,i[6]=(x+f)*T,i[7]=0,i[8]=(g+E)*w,i[9]=(x-f)*w,i[10]=(1-(d+m))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=us.set(i[0],i[1],i[2]).length(),a=us.set(i[4],i[5],i[6]).length(),o=us.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Un.copy(this);let l=1/r,c=1/a,h=1/o;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=c,Un.elements[5]*=c,Un.elements[6]*=c,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,t.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),g,m;if(o)g=s/(r-s),m=r*s/(r-s);else if(a===2000)g=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===2001)g=-r/(r-s),m=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),g,m;if(o)g=1/(r-s),m=r/(r-s);else if(a===2000)g=-2/(r-s),m=-(r+s)/(r-s);else if(a===2001)g=-1/(r-s),m=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var us=new N,Un=new ft,yp=new N(0,0,0),Mp=new N(1,1,1),Mi=new N,la=new N,pn=new N,Ph=new ft,Lh=new rn;class oi{constructor(e=0,t=0,n=0,i=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(je(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-je(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(je(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(je(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class Qa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Sp=0,Nh=new N,ds=new rn,ti=new ft,ca=new N,ir=new N,bp=new N,Ep=new rn,Dh=new N(1,0,0),Uh=new N(0,1,0),Fh=new N(0,0,1),Oh={type:"added"},Tp={type:"removed"},fs={type:"childadded",child:null},Xo={type:"childremoved",child:null},qo=!0,Yo=!0;class wt extends ui{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();let e=new N,t=new oi,n=new rn,i=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ft},normalMatrix:{value:new Je}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=qo,this.matrixWorldAutoUpdate=Yo,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(Dh,e)}rotateY(e){return this.rotateOnAxis(Uh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Nh.copy(e).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dh,e)}translateY(e){return this.translateOnAxis(Uh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ca.copy(e);else ca.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ti.lookAt(ir,ca,this.up);else ti.lookAt(ca,ir,this.up);if(this.quaternion.setFromRotationMatrix(ti),i)ti.extractRotation(i.matrixWorld),ds.setFromRotationMatrix(ti),this.quaternion.premultiply(ds.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return He("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oh),fs.child=e,this.dispatchEvent(fs),fs.child=null;else He("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tp),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld);return e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oh),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),g=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(g.length>0)n.nodes=g}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yo=e}}wt.DEFAULT_UP=new N(0,1,0);class Rt extends wt{constructor(){super();this.isGroup=!0,this.type="Group"}}var wp={type:"move"};class Fr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let m of e.hand.values()){let x=t.getJointPose(m,n),p=this._getHandJoint(l,m);if(x!==null)p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius;p.visible=x!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,g=0.005;if(l.inputState.pinching&&d>u+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(wp)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Di={h:0,s:0,l:0};function Zo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Te{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=dc(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Zo(r,s,e+0.3333333333333333),this.g=Zo(r,s,e),this.b=Zo(r,s,e-0.3333333333333333)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=dd[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else We("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return at.workingToColorSpace(nn.copy(this),e),Math.round(je(nn.r*255,0,255))*65536+Math.round(je(nn.g*255,0,255))*256+Math.round(je(nn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(nn.copy(this),t);let{r:n,g:i,b:s}=nn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e="srgb"){at.workingToColorSpace(nn.copy(this),e);let{r:t,g:n,b:i}=nn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Fn),e.getHSL(Di),Fn.s===0)Fn.h=Di.h;if(Di.s===0)Di.h=Fn.h;let n=pr(Fn.h,Di.h,t),i=pr(Fn.s,Di.s,t),s=pr(Fn.l,Di.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var nn=new Te;Te.NAMES=dd;class Or{constructor(e,t=0.00025){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new Or(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Br extends wt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var On=new N,ni=new N,Jo=new N,ii=new N,ps=new N,ms=new N,Bh=new N,$o=new N,Ko=new N,Qo=new N,jo=new bt,el=new bt,tl=new bt;class Yn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),On.subVectors(e,t),i.cross(On);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){On.subVectors(i,t),ni.subVectors(n,t),Jo.subVectors(e,t);let r=On.dot(On),a=On.dot(ni),o=On.dot(Jo),l=ni.dot(ni),c=ni.dot(Jo),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,g=(r*c-a*o)*d;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,ii)===null)return!1;return ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,ii)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,ii.x),o.addScaledVector(r,ii.y),o.addScaledVector(a,ii.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return jo.setScalar(0),el.setScalar(0),tl.setScalar(0),jo.fromBufferAttribute(e,t),el.fromBufferAttribute(e,n),tl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(jo,s.x),r.addScaledVector(el,s.y),r.addScaledVector(tl,s.z),r}static isFrontFacing(e,t,n,i){return On.subVectors(n,t),ni.subVectors(e,t),On.cross(ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),On.cross(ni).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Yn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;ps.subVectors(i,n),ms.subVectors(s,n),$o.subVectors(e,n);let o=ps.dot($o),l=ms.dot($o);if(o<=0&&l<=0)return t.copy(n);Ko.subVectors(e,i);let c=ps.dot(Ko),h=ms.dot(Ko);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(ps,r);Qo.subVectors(e,s);let u=ps.dot(Qo),g=ms.dot(Qo);if(g>=0&&u<=g)return t.copy(s);let m=u*l-o*g;if(m<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ms,a);let x=c*g-u*h;if(x<=0&&h-c>=0&&u-g>=0)return Bh.subVectors(s,i),a=(h-c)/(h-c+(u-g)),t.copy(i).addScaledVector(Bh,a);let p=1/(x+m+d);return r=m*p,a=d*p,t.copy(n).addScaledVector(ps,r).addScaledVector(ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Bn);else Bn.fromBufferAttribute(s,r);Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();ha.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ha.copy(n.boundingBox)}ha.applyMatrix4(e.matrixWorld),this.union(ha)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(sr),ua.subVectors(this.max,sr),gs.subVectors(e.a,sr),_s.subVectors(e.b,sr),xs.subVectors(e.c,sr),!nl(Ap,gs,_s,xs,ua))return!1;Si.subVectors(_s,gs),bi.subVectors(xs,_s),Ui.subVectors(gs,xs);let t=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Ui.z,Ui.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Ui.z,0,-Ui.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Ui.y,Ui.x,0];if(!nl(t,gs,_s,xs,ua))return!1;return da.crossVectors(Si,bi),t=[da.x,da.y,da.z],nl(t,gs,_s,xs,ua)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Bn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var si=[new N,new N,new N,new N,new N,new N,new N,new N],Bn=new N,ha=new fi,gs=new N,_s=new N,xs=new N,Si=new N,bi=new N,Ui=new N,sr=new N,ua=new N,da=new N,Fi=new N,Ap=[1,0,0,0,1,0,0,0,1];function nl(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Fi.fromArray(e,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=t.dot(Fi),c=n.dot(Fi),h=i.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bt=new N,fa=new re,Rp=0;class Ct extends ui{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?$a(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pc(e,this.array)}}class zr extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hr extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Oe extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Cp=new fi,rr=new N,il=new N;class Ai{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Cp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(il)),this.expandByPoint(rr.copy(e.center).sub(il));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Ip=0,bn=new ft,sl=new wt,vs=new N,mn=new fi,ar=new fi,Vn=new N,pa=new N,ma=new N;class ht extends ui{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((jf(e))?Hr:zr)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new fi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(mn.setFromBufferAttribute(s),this.morphTargetsRelative)pa.addVectors(this.boundingBox.min,mn.min),ma.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(pa),this.boundingBox.expandByPoint(ma);else this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ai;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(ar.setFromBufferAttribute(a),this.morphTargetsRelative)pa.addVectors(mn.min,ar.min),ma.addVectors(mn.max,ar.max),mn.expandByPoint(pa),mn.expandByPoint(ma);else mn.expandByPoint(ar.min),mn.expandByPoint(ar.max)}mn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Vn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Vn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Vn.fromBufferAttribute(a,l),o)vs.fromBufferAttribute(e,l),Vn.add(vs);i=Math.max(i,n.distanceToSquared(Vn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new N,o[v]=new N;let c=new N,h=new N,d=new N,u=new re,g=new re,m=new re,x=new N,p=new N;function f(v,R,D){l[v]=l[R]=l[D]=1,c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),u.fromBufferAttribute(s,v),g.fromBufferAttribute(s,R),m.fromBufferAttribute(s,D),h.sub(c),d.sub(c),g.sub(u),m.sub(u);let C=1/(g.x*m.y-m.x*g.y);if(!isFinite(C))return;x.copy(h).multiplyScalar(m.y).addScaledVector(d,-g.y).multiplyScalar(C),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-m.x).multiplyScalar(C),a[v].add(x),a[R].add(x),a[D].add(x),o[v].add(p),o[R].add(p),o[D].add(p)}let E=this.groups;if(E.length===0)E=[{start:0,count:e.count}];for(let v=0,R=E.length;v<R;++v){let D=E[v],{start:C,count:B}=D;for(let P=C,I=Math.min(e.count,C+B);P<I;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new N,y=new N,T=new N,w=new N;function _(v){T.fromBufferAttribute(i,v),w.copy(T);let R=a[v];if(S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),S.lengthSq()===0){if(Math.abs(w.x)<0.9)S.set(1,0,0);else S.set(0,1,0);S.crossVectors(w,S).normalize()}y.crossVectors(w,R);let C=y.dot(o[v])<0?-1:1;r.setXYZW(v,S.x,S.y,S.z,C)}for(let v=0,R=n.count;v<R;++v)if(l[v])_(v);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new N,s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),m=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),a.add(c),o.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vn.fromBufferAttribute(e,t),Vn.normalize(),e.setXYZ(t,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,g=0;for(let m=0,x=o.length;m<x;m++){if(a.isInterleavedBufferAttribute)u=o[m]*a.data.stride+a.offset;else u=o[m]*c;for(let p=0;p<c;p++)d[g++]=l[u++]}return new Ct(d,c,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new ht,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ja{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=zh(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=zh(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function zh(e){if(e.buffer._uuid===void 0)e.buffer._uuid=di();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var hn=new N;class Ps{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?$a(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new Ps(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pc(e,this.data.array)}}var rl=new N,Pp=new N,Lp=new Je;class qn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=rl.subVectors(n,t).cross(Pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(rl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lp.getNormalMatrix(e),i=this.coplanarPoint(rl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Np=0;class pi extends ui{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=di(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Te().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new qn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new re().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Gr extends pi{constructor(e){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var ys,or=new N,Ms=new N,Ss=new N,bs=new re,lr=new re,fd=new ft,ga=new N,cr=new N,_a=new N,Hh=new re,al=new re,Gh=new re;class eo extends wt{constructor(e=new Gr){super();if(this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new ht;let t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new ja(t,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Ps(n,3,0,!1)),ys.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=ys,this.material=e,this.center=new re(0.5,0.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){if(e.camera===null)He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Ms.setFromMatrixScale(this.matrixWorld),fd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Ms.multiplyScalar(-Ss.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;xa(ga.set(-0.5,-0.5,0),Ss,r,Ms,i,s),xa(cr.set(0.5,-0.5,0),Ss,r,Ms,i,s),xa(_a.set(0.5,0.5,0),Ss,r,Ms,i,s),Hh.set(0,0),al.set(1,0),Gh.set(1,1);let a=e.ray.intersectTriangle(ga,cr,_a,!1,or);if(a===null){if(xa(cr.set(-0.5,0.5,0),Ss,r,Ms,i,s),al.set(0,1),a=e.ray.intersectTriangle(ga,_a,cr,!1,or),a===null)return}let o=e.ray.origin.distanceTo(or);if(o<e.near||o>e.far)return;t.push({distance:o,point:or.clone(),uv:Yn.getInterpolation(or,ga,cr,_a,Hh,al,Gh,new re),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function xa(e,t,n,i,s,r){if(bs.subVectors(e,n).addScalar(0.5).multiply(i),s!==void 0)lr.x=r*bs.x-s*bs.y,lr.y=s*bs.x+r*bs.y;else lr.copy(bs);e.copy(t),e.x+=lr.x,e.y+=lr.y,e.applyMatrix4(fd)}var ri=new N,ol=new N,va=new N,ya=new N;class to{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){ol.copy(e).add(t).multiplyScalar(0.5),va.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(ol);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(va),a=ya.dot(this.direction),o=-ya.dot(va),l=ya.lengthSq(),c=Math.abs(1-r*r),h,d,u,g;if(c>0)if(h=r*o-a,d=r*a-o,g=s*c,h>=0)if(d>=-g)if(d<=g){let m=1/c;h*=m,d*=m,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-g)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=g)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(ol).addScaledVector(va,d);return u}intersectSphere(e,t){if(e.radius<0)return null;ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),i=ri.dot(ri)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,g=t.x-r.x,m=t.y-r.y,x=t.z-r.z,p=n.x-r.x,f=n.y-r.y,E=n.z-r.z,S=Math.abs(o),y=Math.abs(l),T=Math.abs(c),w,_,v,R,D,C,B,P,I,G,V,O;if(S>=y&&S>=T)if(v=o,C=h,I=g,O=p,o>=0)w=l,_=c,R=d,D=u,B=m,P=x,G=f,V=E;else w=c,_=l,R=u,D=d,B=x,P=m,G=E,V=f;else if(y>=T)if(v=l,C=d,I=m,O=f,l>=0)w=c,_=o,R=u,D=h,B=x,P=g,G=E,V=p;else w=o,_=c,R=h,D=u,B=g,P=x,G=p,V=E;else if(v=c,C=u,I=x,O=E,c>=0)w=o,_=l,R=h,D=d,B=g,P=m,G=p,V=f;else w=l,_=o,R=d,D=h,B=m,P=g,G=f,V=p;if(v===0)return null;let K=w/v,q=_/v,H=1/v,te=R-K*C,oe=D-q*C,Y=B-K*I,z=P-q*I,le=G-K*O,he=V-q*O,fe=le*z-he*Y,ue=te*he-oe*le,Ve=Y*oe-z*te;if(i){if(fe<0||ue<0||Ve<0)return null}else if((fe<0||ue<0||Ve<0)&&(fe>0||ue>0||Ve>0))return null;let Ge=fe+ue+Ve;if(Ge===0)return null;let De=H*(fe*C+ue*I+Ve*O);if(Ge>0?De<0:De>0)return null;return this.at(De/Ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It extends pi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var kh=new ft,Oi=new to,Ma=new Ai,Wh=new N,Sa=new N,ba=new N,Ea=new N,Vh=new N,Xh=new N,qh=new N,Ta=new re,wa=new re,Aa=new re,ll=new bt,Ra=new bt,Yh=new N,Ca=new N;class it extends wt{constructor(e=new ht,t=new It){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ra.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(ll.fromBufferAttribute(r[l],t),a)Ra.addScaledVector(ll,h);else Ra.addScaledVector(ll.sub(n),h)}n.add(Ra)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Oi.copy(e.ray).recast(e.near),Ma.containsPoint(Oi.origin)===!1){if(Oi.intersectSphere(Ma,Wh)===null)return;if(Oi.origin.distanceToSquared(Wh)>(e.far-e.near)**2)return}if(kh.copy(s).invert(),Oi.copy(e.ray).applyMatrix4(kh),n.boundingBox!==null){if(Oi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Oi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let g=0,m=d.length;g<m;g++){let x=d[g],p=r[x.materialIndex],f=Math.max(x.start,u.start),E=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let S=f,y=E;S<y;S+=3){let T=a.getX(S),w=a.getX(S+1),_=a.getX(S+2);if(i=Ia(this,p,e,n,l,c,h,T,w,_),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let x=g,p=m;x<p;x+=3){let f=a.getX(x),E=a.getX(x+1),S=a.getX(x+2);if(i=Ia(this,r,e,n,l,c,h,f,E,S),i)i.faceIndex=Math.floor(x/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,m=d.length;g<m;g++){let x=d[g],p=r[x.materialIndex],f=Math.max(x.start,u.start),E=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let S=f,y=E;S<y;S+=3){let T=S,w=S+1,_=S+2;if(i=Ia(this,p,e,n,l,c,h,T,w,_),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let x=g,p=m;x<p;x+=3){let f=x,E=x+1,S=x+2;if(i=Ia(this,r,e,n,l,c,h,f,E,S),i)i.faceIndex=Math.floor(x/3),t.push(i)}}}}function Dp(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Ca.copy(o),Ca.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ca);if(c<n.near||c>n.far)return null;return{distance:c,point:Ca.clone(),object:e}}function Ia(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Sa),e.getVertexAttribute("position",l,ba),e.getVertexAttribute("position",c,Ea);let h=Dp(e,t,n,i,Sa,ba,Ea,Yh);if(h){let d=new N;if(Yn.getBarycoord(Yh,Sa,ba,Ea,d),s)e.getVertexAttribute("uv",o,Ta),e.getVertexAttribute("uv",l,wa),e.getVertexAttribute("uv",c,Aa),h.uv=new re().addScaledVector(Ta,d.x).addScaledVector(wa,d.y).addScaledVector(Aa,d.z);if(r)e.getVertexAttribute("uv1",o,Ta),e.getVertexAttribute("uv1",l,wa),e.getVertexAttribute("uv1",c,Aa),h.uv1=new re().addScaledVector(Ta,d.x).addScaledVector(wa,d.y).addScaledVector(Aa,d.z);if(a){if(e.getVertexAttribute("normal",o,Vh),e.getVertexAttribute("normal",l,Xh),e.getVertexAttribute("normal",c,qh),h.normal=new N().addScaledVector(Vh,d.x).addScaledVector(Xh,d.y).addScaledVector(qh,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new N,materialIndex:0};Yn.getNormal(Sa,ba,Ea,u.normal),h.face=u,h.barycoord=d}return h}class no extends $t{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vr extends Ct{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Es=new ft,Zh=new ft,Pa=[],Jh=new fi,Up=new ft,hr=new it,ur=new Ai;class _n extends it{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Up)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new fi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),Jh.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ai;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),ur.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Es),Zh.multiplyMatrices(n,Es),hr.matrixWorld=Zh,hr.raycast(e,Pa);for(let r=0,a=Pa.length;r<a;r++){let o=Pa[r];o.instanceId=s,o.object=this,t.push(o)}Pa.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new no(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Bi=new Ai,Fp=new re(0.5,0.5),La=new N;class Hi{constructor(e=new qn,t=new qn,n=new qn,i=new qn,s=new qn,r=new qn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],g=s[8],m=s[9],x=s[10],p=s[11],f=s[12],E=s[13],S=s[14],y=s[15];if(i[0].setComponents(l-r,u-c,p-g,y-f).normalize(),i[1].setComponents(l+r,u+c,p+g,y+f).normalize(),i[2].setComponents(l+a,u+h,p+m,y+E).normalize(),i[3].setComponents(l-a,u-h,p-m,y-E).normalize(),n)i[4].setComponents(o,d,x,S).normalize(),i[5].setComponents(l-o,u-d,p-x,y-S).normalize();else if(i[4].setComponents(l-o,u-d,p-x,y-S).normalize(),t===2000)i[5].setComponents(l+o,u+d,p+x,y+S).normalize();else if(t===2001)i[5].setComponents(o,d,x,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);let t=Fp.distanceTo(e.center);return Bi.radius=0.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(La.x=i.normal.x>0?e.max.x:e.min.x,La.y=i.normal.y>0?e.max.y:e.min.y,La.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var $h=new ft;class io{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if($h.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Hi;n[i].setFromProjectionMatrix($h,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Hi;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new io().copy(this)}}class xc extends pi{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Kh=new ft,fl=new to,Na=new Ai,Da=new N;class Bs extends wt{constructor(e=new ht,t=new xc){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Na.copy(n.boundingSphere),Na.applyMatrix4(i),Na.radius+=s,e.ray.intersectsSphere(Na)===!1)return;Kh.copy(i).invert(),fl.copy(e.ray).applyMatrix4(Kh);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let g=d,m=u;g<m;g++){let x=l.getX(g);Da.fromBufferAttribute(h,x),Qh(Da,x,o,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let g=d,m=u;g<m;g++)Da.fromBufferAttribute(h,g),Qh(Da,g,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Qh(e,t,n,i,s,r,a){let o=fl.distanceSqToPoint(e);if(o<n){let l=new N;fl.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class so extends $t{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zs extends $t{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ri extends $t{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ro extends Ri{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ao extends $t{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class st extends ht{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2));function g(m,x,p,f,E,S,y,T,w,_,v){let R=S/w,D=y/_,C=S/2,B=y/2,P=T/2,I=w+1,G=_+1,V=0,O=0,K=new N;for(let q=0;q<G;q++){let H=q*D-B;for(let te=0;te<I;te++){let oe=te*R-C;K[m]=oe*f,K[x]=H*E,K[p]=P,l.push(K.x,K.y,K.z),K[m]=0,K[x]=0,K[p]=T>0?1:-1,c.push(K.x,K.y,K.z),h.push(te/w),h.push(1-q/_),V+=1}}for(let q=0;q<_;q++)for(let H=0;H<w;H++){let te=d+H+I*q,oe=d+H+I*(q+1),Y=d+(H+1)+I*(q+1),z=d+(H+1)+I*q;o.push(te,oe,z),o.push(oe,Y,z),O+=6}a.addGroup(u,O,v),u+=O,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new st(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class mi extends ht{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],o=[],l=[],c=t/2,h=Math.PI/2*e,d=t,u=2*h+d,g=n*2+s,m=i+1,x=new N,p=new N;for(let f=0;f<=g;f++){let E=0,S=0,y=0,T=0;if(f<=n){let v=f/n,R=v*Math.PI/2;S=-c-e*Math.cos(R),y=e*Math.sin(R),T=-e*Math.cos(R),E=v*h}else if(f<=n+s){let v=(f-n)/s;S=-c+v*t,y=e,T=0,E=h+v*d}else{let v=(f-n-s)/n,R=v*Math.PI/2;S=c+e*Math.sin(R),y=e*Math.cos(R),T=e*Math.sin(R),E=h+d+v*h}let w=Math.max(0,Math.min(1,E/u)),_=0;if(f===0)_=-0.5/i;else if(f===g)_=0.5/i;for(let v=0;v<=i;v++){let R=v/i,D=R*Math.PI*2,C=Math.sin(D),B=Math.cos(D);p.x=-y*B,p.y=S,p.z=y*C,a.push(p.x,p.y,p.z),x.set(-y*B,T,y*C),x.normalize(),o.push(x.x,x.y,x.z),l.push(R+_,w)}if(f>0){let v=(f-1)*m;for(let R=0;R<i;R++){let D=v+R,C=v+R+1,B=f*m+R,P=f*m+R+1;r.push(D,C,B),r.push(C,P,B)}}}this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ji extends ht{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new N,c=new re;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class lt extends ht{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],g=0,m=[],x=n/2,p=0;if(f(),r===!1){if(e>0)E(!0);if(t>0)E(!1)}this.setIndex(c),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(u,2));function f(){let S=new N,y=new N,T=0,w=(t-e)/n;for(let _=0;_<=s;_++){let v=[],R=_/s,D=R*(t-e)+e;for(let C=0;C<=i;C++){let B=C/i,P=B*o+a,I=Math.sin(P),G=Math.cos(P);y.x=D*I,y.y=-R*n+x,y.z=D*G,h.push(y.x,y.y,y.z),S.set(I,w,G).normalize(),d.push(S.x,S.y,S.z),u.push(B,1-R),v.push(g++)}m.push(v)}for(let _=0;_<i;_++)for(let v=0;v<s;v++){let R=m[v][_],D=m[v+1][_],C=m[v+1][_+1],B=m[v][_+1];if(e>0||v!==0)c.push(R,D,B),T+=3;if(t>0||v!==s-1)c.push(D,C,B),T+=3}l.addGroup(p,T,0),p+=T}function E(S){let y=g,T=new re,w=new N,_=0,v=S===!0?e:t,R=S===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,x*R,0),d.push(0,R,0),u.push(0.5,0.5),g++;let D=g;for(let C=0;C<=i;C++){let P=C/i*o+a,I=Math.cos(P),G=Math.sin(P);w.x=v*G,w.y=x*R,w.z=v*I,h.push(w.x,w.y,w.z),d.push(0,R,0),T.x=I*0.5+0.5,T.y=G*0.5*R+0.5,u.push(T.x,T.y),g++}for(let C=0;C<i;C++){let B=y+C,P=D+C;if(S===!0)c.push(P,P+1,B);else c.push(P+1,P,B);_+=3}l.addGroup(p,_,S===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class un extends lt{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new un(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hs extends ht{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(s.slice(),3)),this.setAttribute("uv",new Oe(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let E=new N,S=new N,y=new N;for(let T=0;T<t.length;T+=3)u(t[T+0],E),u(t[T+1],S),u(t[T+2],y),o(E,S,y,f)}function o(f,E,S,y){let T=y+1,w=[];for(let _=0;_<=T;_++){w[_]=[];let v=f.clone().lerp(S,_/T),R=E.clone().lerp(S,_/T),D=T-_;for(let C=0;C<=D;C++)if(C===0&&_===T)w[_][C]=v;else w[_][C]=v.clone().lerp(R,C/D)}for(let _=0;_<T;_++)for(let v=0;v<2*(T-_)-1;v++){let R=Math.floor(v/2);if(v%2===0)d(w[_][R+1]),d(w[_+1][R]),d(w[_][R]);else d(w[_][R+1]),d(w[_+1][R+1]),d(w[_+1][R])}}function l(f){let E=new N;for(let S=0;S<s.length;S+=3)E.x=s[S+0],E.y=s[S+1],E.z=s[S+2],E.normalize().multiplyScalar(f),s[S+0]=E.x,s[S+1]=E.y,s[S+2]=E.z}function c(){let f=new N;for(let E=0;E<s.length;E+=3){f.x=s[E+0],f.y=s[E+1],f.z=s[E+2];let S=x(f)/2/Math.PI+0.5,y=p(f)/Math.PI+0.5;r.push(S,1-y)}g(),h()}function h(){for(let f=0;f<r.length;f+=6){let E=r[f+0],S=r[f+2],y=r[f+4],T=Math.max(E,S,y),w=Math.min(E,S,y);if(T>0.9&&w<0.1){if(E<0.2)r[f+0]+=1;if(S<0.2)r[f+2]+=1;if(y<0.2)r[f+4]+=1}}}function d(f){s.push(f.x,f.y,f.z)}function u(f,E){let S=f*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function g(){let f=new N,E=new N,S=new N,y=new N,T=new re,w=new re,_=new re;for(let v=0,R=0;v<s.length;v+=9,R+=6){f.set(s[v+0],s[v+1],s[v+2]),E.set(s[v+3],s[v+4],s[v+5]),S.set(s[v+6],s[v+7],s[v+8]),T.set(r[R+0],r[R+1]),w.set(r[R+2],r[R+3]),_.set(r[R+4],r[R+5]),y.copy(f).add(E).add(S).divideScalar(3);let D=x(y);m(T,R+0,f,D),m(w,R+2,E,D),m(_,R+4,S,D)}}function m(f,E,S,y){if(y<0&&f.x===1)r[E]=f.x-1;if(S.x===0&&S.z===0)r[E]=y/2/Math.PI+0.5}function x(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.vertices,e.indices,e.radius,e.detail)}}class An extends Hs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new An(e.radius,e.detail)}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new re:new N);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],s=[],r=[],a=new N,o=new ft;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new N)}s[0]=new N,r[0]=new N;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,g))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(je(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let g=1;g<=e;g++)s[g].applyMatrix4(o.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class kr extends Rn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new re){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class vc extends kr{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function yc(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,g=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,g*=h,s(a,o,u,g)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var jh=new N,eu=new N,cl=new yc,hl=new yc,ul=new yc;class Mc extends Rn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else eu.subVectors(i[0],i[1]).add(i[0]),l=eu;let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else jh.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=jh;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,g=Math.pow(l.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(c),u);if(m<0.0001)m=1;if(g<0.0001)g=m;if(x<0.0001)x=m;cl.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,g,m,x),hl.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,g,m,x),ul.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,g,m,x)}else if(this.curveType==="catmullrom")cl.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),hl.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),ul.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(cl.calc(o),hl.calc(o),ul.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function tu(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function Op(e,t){let n=1-e;return n*n*t}function Bp(e,t){return 2*(1-e)*e*t}function zp(e,t){return e*e*t}function mr(e,t,n,i){return Op(e,t)+Bp(e,n)+zp(e,i)}function Hp(e,t){let n=1-e;return n*n*n*t}function Gp(e,t){let n=1-e;return 3*n*n*e*t}function kp(e,t){return 3*(1-e)*e*e*t}function Wp(e,t){return e*e*e*t}function gr(e,t,n,i,s){return Hp(e,t)+Gp(e,n)+kp(e,i)+Wp(e,s)}class oo extends Rn{constructor(e=new re,t=new re,n=new re,i=new re){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new re){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(gr(e,i.x,s.x,r.x,a.x),gr(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sc extends Rn{constructor(e=new N,t=new N,n=new N,i=new N){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(gr(e,i.x,s.x,r.x,a.x),gr(e,i.y,s.y,r.y,a.y),gr(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lo extends Rn{constructor(e=new re,t=new re){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bc extends Rn{constructor(e=new N,t=new N){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class co extends Rn{constructor(e=new re,t=new re,n=new re){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(mr(e,i.x,s.x,r.x),mr(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ec extends Rn{constructor(e=new N,t=new N,n=new N){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(mr(e,i.x,s.x,r.x),mr(e,i.y,s.y,r.y),mr(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ho extends Rn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(tu(a,o.x,l.x,c.x,h.x),tu(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new re().fromArray(i))}return this}}var pl=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:Mc,CubicBezierCurve:oo,CubicBezierCurve3:Sc,EllipseCurve:kr,LineCurve:lo,LineCurve3:bc,QuadraticBezierCurve:co,QuadraticBezierCurve3:Ec,SplineCurve:ho});class Tc extends Rn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new pl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Ga extends Tc{constructor(e){super();if(this.type="Path",this.currentPoint=new re,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lo(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new co(this.currentPoint.clone(),new re(e,t),new re(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new oo(this.currentPoint.clone(),new re(e,t),new re(n,i),new re(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ho(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new kr(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Gs extends Ga{constructor(e){super(e);this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ga().fromJSON(i))}return this}}function Vp(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=pd(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Jp(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,d=l;for(let u=n;u<s;u+=n){let g=e[u],m=e[u+1];if(g<o)o=g;if(m<l)l=m;if(g>h)h=g;if(m>d)d=m}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return yr(r,a,n,o,l,c,0),a}function pd(e,t,n,i,s){let r;if(s===am(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=nu(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=nu(a/i|0,e[a],e[a+1],r);if(r&&Ls(r,r.next))Sr(r),r=r.next;return r}function Gi(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Ls(n,n.next)||At(n.prev,n,n.next)===0)){if(Sr(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function yr(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)em(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?qp(e,i,s,r):Xp(e)){t.push(l.i,e.i,c.i),Sr(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)yr(Gi(e),t,n,i,s,r,1);else if(a===1)e=Yp(Gi(e),t),yr(e,t,n,i,s,r,2);else if(a===2)Zp(e,t,n,i,s,r);break}}}function Xp(e){let t=e.prev,n=e,i=e.next;if(At(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),g=Math.max(o,l,c),m=i.next;while(m!==t){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=g&&dr(s,o,r,l,a,c,m.x,m.y)&&At(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qp(e,t,n,i){let s=e.prev,r=e,a=e.next;if(At(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,g=Math.min(o,l,c),m=Math.min(h,d,u),x=Math.max(o,l,c),p=Math.max(h,d,u),f=ml(g,m,t,n,i),E=ml(x,p,t,n,i),{prevZ:S,nextZ:y}=e;while(S&&S.z>=f&&y&&y.z<=E){if(S.x>=g&&S.x<=x&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&dr(o,h,l,d,c,u,S.x,S.y)&&At(S.prev,S,S.next)>=0)return!1;if(S=S.prevZ,y.x>=g&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&dr(o,h,l,d,c,u,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.nextZ}while(S&&S.z>=f){if(S.x>=g&&S.x<=x&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&dr(o,h,l,d,c,u,S.x,S.y)&&At(S.prev,S,S.next)>=0)return!1;S=S.prevZ}while(y&&y.z<=E){if(y.x>=g&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&dr(o,h,l,d,c,u,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Yp(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Ls(i,s)&&gd(i,n,n.next,s)&&Mr(i,s)&&Mr(s,i))t.push(i.i,n.i,s.i),Sr(n),Sr(n.next),n=e=s;n=n.next}while(n!==e);return Gi(n)}function Zp(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&im(a,o)){let l=_d(a,o);a=Gi(a,a.next),l=Gi(l,l.next),yr(a,t,n,i,s,r,0),yr(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Jp(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=pd(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(nm(c))}s.sort($p);for(let r=0;r<s.length;r++)n=Kp(s[r],n);return n}function $p(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function Kp(e,t){let n=Qp(e,t);if(!n)return t;let i=_d(n,e);return Gi(i,i.next),Gi(n,n.next)}function Qp(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(Ls(e,n))return n;do{if(Ls(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&md(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(Mr(n,e)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&jp(a,n))))a=n,h=d}n=n.next}while(n!==o);return a}function jp(e,t){return At(e.prev,e,t.prev)<0&&At(t.next,e,e.next)<0}function em(e,t,n,i){let s=e;do{if(s.z===0)s.z=ml(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,tm(s)}function tm(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function ml(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function nm(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function md(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function dr(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&md(e,t,n,i,s,r,a,o)}function im(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!sm(e,t)&&(Mr(e,t)&&Mr(t,e)&&rm(e,t)&&(At(e.prev,e,t.prev)||At(e,t.prev,t))||Ls(e,t)&&At(e.prev,e,e.next)>0&&At(t.prev,t,t.next)>0)}function At(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ls(e,t){return e.x===t.x&&e.y===t.y}function gd(e,t,n,i){let s=Fa(At(e,t,n)),r=Fa(At(e,t,i)),a=Fa(At(n,i,e)),o=Fa(At(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&Ua(e,n,t))return!0;if(r===0&&Ua(e,i,t))return!0;if(a===0&&Ua(n,e,i))return!0;if(o===0&&Ua(n,t,i))return!0;return!1}function Ua(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Fa(e){return e>0?1:e<0?-1:0}function sm(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&gd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Mr(e,t){return At(e.prev,e,e.next)<0?At(e,t,e.next)>=0&&At(e,e.prev,t)>=0:At(e,t,e.prev)<0||At(e,e.next,t)<0}function rm(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function _d(e,t){let n=gl(e.i,e.x,e.y),i=gl(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function nu(e,t,n,i){let s=gl(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Sr(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function gl(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function am(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class xd{static triangulate(e,t,n=2){return Vp(e,t,n)}}class zi{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return zi.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];iu(e),su(n,e);let r=e.length;t.forEach(iu);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,su(n,t[o]);let a=xd.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function iu(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function su(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class ks extends ht{constructor(e=new Gs([new re(0.5,0.5),new re(-0.5,0.5),new re(-0.5,-0.5),new re(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new Oe(i,3)),this.setAttribute("uv",new Oe(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,g=t.bevelSize!==void 0?t.bevelSize:u-0.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,f=t.UVGenerator!==void 0?t.UVGenerator:om,E,S=!1,y,T,w,_;if(p){E=p.getSpacedPoints(c),S=!0,d=!1;let ne=p.isCatmullRomCurve3?p.closed:!1;y=p.computeFrenetFrames(c,ne),T=new N,w=new N,_=new N}if(!d)x=0,u=0,g=0,m=0;let v=a.extractPoints(l),{shape:R,holes:D}=v;if(!zi.isClockWise(R))R=R.reverse();for(let ne=0,se=D.length;ne<se;ne++){let j=D[ne];if(zi.isClockWise(j))D[ne]=j.reverse()}function B(ne){let de=ne[0];for(let me=1;me<=ne.length;me++){let Pe=me%ne.length,Ce=ne[Pe],Ye=Ce.x-de.x,$e=Ce.y-de.y,ct=Ye*Ye+$e*$e,U=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(de.x),Math.abs(de.y)),Gt=0.000000000000000000010000000000000001*U*U;if(ct<=Gt){ne.splice(Pe,1),me--;continue}de=Ce}}B(R),D.forEach(B);let P=D.length,I=R;for(let ne=0;ne<P;ne++){let se=D[ne];R=R.concat(se)}function G(ne,se,j){if(!se)He("ExtrudeGeometry: vec does not exist");return ne.clone().addScaledVector(se,j)}let V=R.length;function O(ne,se,j){let de,me,Pe,Ce=ne.x-se.x,Ye=ne.y-se.y,$e=j.x-ne.x,ct=j.y-ne.y,U=Ce*Ce+Ye*Ye,Gt=Ce*ct-Ye*$e;if(Math.abs(Gt)>Number.EPSILON){let Ke=Math.sqrt(U),Nt=Math.sqrt($e*$e+ct*ct),ve=se.x-Ye/Ke,_t=se.y+Ce/Ke,ke=j.x-ct/Nt,Ze=j.y+$e/Nt,kt=((ke-ve)*ct-(Ze-_t)*$e)/(Ce*ct-Ye*$e);de=ve+Ce*kt-ne.x,me=_t+Ye*kt-ne.y;let A=de*de+me*me;if(A<=2)return new re(de,me);else Pe=Math.sqrt(A/2)}else{let Ke=!1;if(Ce>Number.EPSILON){if($e>Number.EPSILON)Ke=!0}else if(Ce<-Number.EPSILON){if($e<-Number.EPSILON)Ke=!0}else if(Math.sign(Ye)===Math.sign(ct))Ke=!0;if(Ke)de=-Ye,me=Ce,Pe=Math.sqrt(U);else de=Ce,me=Ye,Pe=Math.sqrt(U/2)}return new re(de/Pe,me/Pe)}let K=[];for(let ne=0,se=I.length,j=se-1,de=ne+1;ne<se;ne++,j++,de++){if(j===se)j=0;if(de===se)de=0;K[ne]=O(I[ne],I[j],I[de])}let q=[],H,te=K.concat();for(let ne=0,se=P;ne<se;ne++){let j=D[ne];H=[];for(let de=0,me=j.length,Pe=me-1,Ce=de+1;de<me;de++,Pe++,Ce++){if(Pe===me)Pe=0;if(Ce===me)Ce=0;H[de]=O(j[de],j[Pe],j[Ce])}q.push(H),te=te.concat(H)}let oe;if(x===0)oe=zi.triangulateShape(I,D);else{let ne=[],se=[];for(let j=0;j<x;j++){let de=j/x,me=u*Math.cos(de*Math.PI/2),Pe=g*Math.sin(de*Math.PI/2)+m;for(let Ce=0,Ye=I.length;Ce<Ye;Ce++){let $e=G(I[Ce],K[Ce],Pe);if(ue($e.x,$e.y,-me),de===0)ne.push($e)}for(let Ce=0,Ye=P;Ce<Ye;Ce++){let $e=D[Ce];H=q[Ce];let ct=[];for(let U=0,Gt=$e.length;U<Gt;U++){let Ke=G($e[U],H[U],Pe);if(ue(Ke.x,Ke.y,-me),de===0)ct.push(Ke)}if(de===0)se.push(ct)}}oe=zi.triangulateShape(ne,se)}let Y=oe.length,z=g+m;for(let ne=0;ne<V;ne++){let se=d?G(R[ne],te[ne],z):R[ne];if(!S)ue(se.x,se.y,0);else w.copy(y.normals[0]).multiplyScalar(se.x),T.copy(y.binormals[0]).multiplyScalar(se.y),_.copy(E[0]).add(w).add(T),ue(_.x,_.y,_.z)}for(let ne=1;ne<=c;ne++)for(let se=0;se<V;se++){let j=d?G(R[se],te[se],z):R[se];if(!S)ue(j.x,j.y,h/c*ne);else w.copy(y.normals[ne]).multiplyScalar(j.x),T.copy(y.binormals[ne]).multiplyScalar(j.y),_.copy(E[ne]).add(w).add(T),ue(_.x,_.y,_.z)}for(let ne=x-1;ne>=0;ne--){let se=ne/x,j=u*Math.cos(se*Math.PI/2),de=g*Math.sin(se*Math.PI/2)+m;for(let me=0,Pe=I.length;me<Pe;me++){let Ce=G(I[me],K[me],de);ue(Ce.x,Ce.y,h+j)}for(let me=0,Pe=D.length;me<Pe;me++){let Ce=D[me];H=q[me];for(let Ye=0,$e=Ce.length;Ye<$e;Ye++){let ct=G(Ce[Ye],H[Ye],de);if(!S)ue(ct.x,ct.y,h+j);else ue(ct.x,ct.y+E[c-1].y,E[c-1].x+j)}}}le(),he();function le(){let ne=i.length/3;if(d){let se=0,j=V*se;for(let de=0;de<Y;de++){let me=oe[de];Ve(me[2]+j,me[1]+j,me[0]+j)}se=c+x*2,j=V*se;for(let de=0;de<Y;de++){let me=oe[de];Ve(me[0]+j,me[1]+j,me[2]+j)}}else{for(let se=0;se<Y;se++){let j=oe[se];Ve(j[2],j[1],j[0])}for(let se=0;se<Y;se++){let j=oe[se];Ve(j[0]+V*c,j[1]+V*c,j[2]+V*c)}}n.addGroup(ne,i.length/3-ne,0)}function he(){let ne=i.length/3,se=0;fe(I,se),se+=I.length;for(let j=0,de=D.length;j<de;j++){let me=D[j];fe(me,se),se+=me.length}n.addGroup(ne,i.length/3-ne,1)}function fe(ne,se){let j=ne.length;while(--j>=0){let de=j,me=j-1;if(me<0)me=ne.length-1;for(let Pe=0,Ce=c+x*2;Pe<Ce;Pe++){let Ye=V*Pe,$e=V*(Pe+1),ct=se+de+Ye,U=se+me+Ye,Gt=se+me+$e,Ke=se+de+$e;Ge(ct,U,Gt,Ke)}}}function ue(ne,se,j){o.push(ne),o.push(se),o.push(j)}function Ve(ne,se,j){De(ne),De(se),De(j);let de=i.length/3,me=f.generateTopUV(n,i,de-3,de-2,de-1);et(me[0]),et(me[1]),et(me[2])}function Ge(ne,se,j,de){De(ne),De(se),De(de),De(se),De(j),De(de);let me=i.length/3,Pe=f.generateSideWallUV(n,i,me-6,me-3,me-2,me-1);et(Pe[0]),et(Pe[1]),et(Pe[3]),et(Pe[1]),et(Pe[2]),et(Pe[3])}function De(ne){i.push(o[ne*3+0]),i.push(o[ne*3+1]),i.push(o[ne*3+2])}function et(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lm(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new pl[i.type]().fromJSON(i);return new ks(n,e.options)}}var om={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new re(r,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],g=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],f=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new re(a,1-l),new re(c,1-d),new re(u,1-m),new re(x,1-f)];else return[new re(o,1-l),new re(h,1-d),new re(g,1-m),new re(p,1-f)]}};function lm(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class an extends Hs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new an(e.radius,e.detail)}}class Wr extends ht{constructor(e=[new re(0,-0.5),new re(0.5,0),new re(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=je(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,h=new N,d=new re,u=new N,g=new N,m=new N,x=0,p=0;for(let f=0;f<=e.length-1;f++)switch(f){case 0:x=e[f+1].x-e[f].x,p=e[f+1].y-e[f].y,u.x=p*1,u.y=-x,u.z=p*0,m.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:m.normalize(),o.push(m.x,m.y,m.z);break;default:x=e[f+1].x-e[f].x,p=e[f+1].y-e[f].y,u.x=p*1,u.y=-x,u.z=p*0,g.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),o.push(u.x,u.y,u.z),m.copy(g)}for(let f=0;f<=t;f++){let E=n+f*c*i,S=Math.sin(E),y=Math.cos(E);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*S,h.y=e[T].y,h.z=e[T].x*y,r.push(h.x,h.y,h.z),d.x=f/t,d.y=T/(e.length-1),a.push(d.x,d.y);let w=o[3*T+0]*S,_=o[3*T+1],v=o[3*T+0]*y;l.push(w,_,v)}}for(let f=0;f<t;f++)for(let E=0;E<e.length-1;E++){let S=E+f*e.length,y=S,T=S+e.length,w=S+e.length+1,_=S+1;s.push(y,T,_),s.push(w,_,T)}this.setIndex(s),this.setAttribute("position",new Oe(r,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.points,e.segments,e.phiStart,e.phiLength)}}class $i extends Hs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t);this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $i(e.radius,e.detail)}}class xn extends ht{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],g=[],m=[],x=[];for(let p=0;p<c;p++){let f=p*d-r;for(let E=0;E<l;E++){let S=E*h-s;g.push(S,-f,0),m.push(0,0,1),x.push(E/a),x.push(1-p/o)}}for(let p=0;p<o;p++)for(let f=0;f<a;f++){let E=f+l*p,S=f+l*(p+1),y=f+1+l*(p+1),T=f+1+l*p;u.push(E,S,T),u.push(S,y,T)}this.setIndex(u),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(m,3)),this.setAttribute("uv",new Oe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vr extends ht{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],h=e,d=(t-e)/i,u=new N,g=new re;for(let m=0;m<=i;m++){for(let x=0;x<=n;x++){let p=s+x/n*r;u.x=h*Math.cos(p),u.y=h*Math.sin(p),o.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,c.push(g.x,g.y)}h+=d}for(let m=0;m<i;m++){let x=m*(n+1);for(let p=0;p<n;p++){let f=p+x,E=f,S=f+n+1,y=f+n+2,T=f+1;a.push(E,S,T),a.push(S,y,T)}}this.setIndex(a),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Tt extends ht{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new N,d=new N,u=[],g=[],m=[],x=[];for(let p=0;p<=n;p++){let f=[],E=p/n,S=r+E*a,y=e*Math.cos(S),T=Math.sqrt(e*e-y*y),w=0;if(p===0&&r===0)w=0.5/t;else if(p===n&&o===Math.PI)w=-0.5/t;for(let _=0;_<=t;_++){let v=_/t,R=i+v*s;h.x=-T*Math.cos(R),h.y=y,h.z=T*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),m.push(d.x,d.y,d.z),x.push(v+w,1-E),f.push(l++)}c.push(f)}for(let p=0;p<n;p++)for(let f=0;f<t;f++){let E=c[p][f+1],S=c[p][f],y=c[p+1][f],T=c[p+1][f+1];if(p!==0||r>0)u.push(E,S,T);if(p!==n-1||o<Math.PI)u.push(S,y,T)}this.setIndex(u),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(m,3)),this.setAttribute("uv",new Oe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vn extends ht{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new N,u=new N,g=new N;for(let m=0;m<=n;m++){let x=r+m/n*a;for(let p=0;p<=i;p++){let f=p/i*s;u.x=(e+t*Math.cos(x))*Math.cos(f),u.y=(e+t*Math.cos(x))*Math.sin(f),u.z=t*Math.sin(x),l.push(u.x,u.y,u.z),d.x=e*Math.cos(f),d.y=e*Math.sin(f),g.subVectors(u,d).normalize(),c.push(g.x,g.y,g.z),h.push(p/i),h.push(m/n)}}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){let p=(i+1)*m+x-1,f=(i+1)*(m-1)+x-1,E=(i+1)*(m-1)+x,S=(i+1)*m+x;o.push(p,f,S),o.push(f,E,S)}this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ki(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(ru(s))if(s.isRenderTargetTexture)We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(ru(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function on(e){let t={};for(let n=0;n<e.length;n++){let i=Ki(e[n]);for(let s in i)t[s]=i[s]}return t}function ru(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function wc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return at.workingColorSpace}var gi={clone:Ki,merge:on},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pt extends pi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(i.value);break;case"v2":this.uniforms[n].value=new re().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Xr extends pt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class dt extends pi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yn extends dt{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return En('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){En('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ac extends pi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rc extends pi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ts(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Oa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Qi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Cc extends Qi{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),m=g*g,x=m*g,p=-d*x+2*d*m-d*g,f=(1+d)*x+(-1.5-2*d)*m+(-0.5+d)*g+1,E=(-1-u)*x+(1.5+u)*m+0.5*g,S=u*x-u*m;for(let y=0;y!==a;++y)s[y]=p*r[c+y]+f*r[l+y]+E*r[o+y]+S*r[h+y];return s}}class Ic extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class Pc extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Lc extends Qi{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let g=(n-t)/(i-t),m=1-g;for(let x=0;x!==a;++x)s[x]=r[l+x]*m+r[o+x]*g;return s}let d=a*2,u=e-1;for(let g=0;g!==a;++g){let m=r[l+g],x=r[o+g],p=u*d+g*2,f=h[p],E=h[p+1],S=e*d+g*2,y=c[S],T=c[S+1],w=fm(n,t,f,y,i);s[g]=vd(w,m,E,T,x)}return s}}function vd(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function dm(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function fm(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=vd(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=dm(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Cn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Oa(e.settings))n.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lc(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Oa(this.settings))au(this.settings.inTangents,e),au(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Oa(this.settings))ou(this.settings.inTangents,e),ou(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)He("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)He("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){He("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){He("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(tp(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){He("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let g=0;g!==n;++g){let m=t[h+g];if(m!==t[d+g]||m!==t[u+g]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Oa(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function au(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function ou(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=2301;class ji extends Cn{constructor(e,t,n){super(e,t,n)}}ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=2300;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;class Nc extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}Nc.prototype.ValueTypeName="color";class Dc extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}Dc.prototype.ValueTypeName="number";class Uc extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)rn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class uo extends Cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}}uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;class es extends Cn{constructor(e,t,n){super(e,t,n)}}es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=2300;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;class Fc extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}Fc.prototype.ValueTypeName="vector";class Oc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],g=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var yd=new Oc;class Bc{constructor(e){if(this.manager=e!==void 0?e:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";class fo extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class po extends fo{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var dl=new ft,lu=new N,cu=new N;class zc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lu.setFromMatrixPosition(e.matrixWorld),t.position.copy(lu),cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Ba=new N,za=new rn,Xn=new N;class mo extends wt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,za,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ba,za,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Ba,za,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ba,za,Xn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Ei=new N,hu=new re,uu=new re;class fn extends mo{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(fr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,hu,uu),t.subVectors(uu,hu)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ws extends mo{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Md extends zc{constructor(){super(new Ws(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class go extends fo{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Md}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var ws=-90,As=1;class qr extends wt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new fn(ws,As,e,t);i.layers=this.layers,this.add(i);let s=new fn(ws,As,e,t);s.layers=this.layers,this.add(s);let r=new fn(ws,As,e,t);r.layers=this.layers,this.add(r);let a=new fn(ws,As,e,t);a.layers=this.layers,this.add(a);let o=new fn(ws,As,e,t);o.layers=this.layers,this.add(o);let l=new fn(ws,As,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(e.isWebGLRenderer===!0)x=e.state.buffers.depth.getReversed();else x=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,i),x&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hc extends fn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class _o{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=pm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function pm(){if(this._document.hidden===!1)this.reset()}var Gc="\\[\\]\\.:\\/",mm=new RegExp("["+Gc+"]","g"),kc="[^"+Gc+"]",gm="[^"+Gc.replace("\\.","")+"]",_m=/((?:WC+[\/:])*)/.source.replace("WC",kc),xm=/(WCOD+)?/.source.replace("WCOD",gm),vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),Mm=new RegExp("^"+_m+xm+vm+ym+"$"),Sm=["material","materials","bones","map"],Ha=["__proto__","constructor","prototype"];class Sd{constructor(e,t,n){let i=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class xt{constructor(e,t,n){this.path=t,this.parsedPath=n||xt.parseTrackName(t),this.node=xt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new xt(e,t,n);else return new xt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mm,"")}static parseTrackName(e){let t=Mm.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Sm.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=xt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ha.includes(n)||Ha.includes(t.objectIndex)||Ha.includes(i)||Ha.includes(s)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;He("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}xt.Composite=Sd;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);class bd{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Wc(e,t,n,i){let s=bm(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function bm(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)We("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Xd(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Am(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let g=0;for(let m=1;m<u.length;m++){let x=u[g],p=u[m];if(p.start<=x.start+x.count+1)x.count=Math.max(x.count,p.start+p.count-x.start);else++g,u[g]=p}u.length=g+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];e.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ANISOTROPY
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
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
#endif`,T0=`uniform sampler2D dfgLUT;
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
}`,w0=`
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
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
#endif`,k0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dg=`float getShadowMask() {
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rg=`uniform sampler2D t2D;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform float backgroundBlurriness;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,Vg=`#define LAMBERT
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define NORMAL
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,e_=`#define TOON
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
}`,t_=`uniform float size;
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#include <common>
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
}`,s_=`uniform vec3 color;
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
}`,r_=`uniform float rotation;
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
}`,a_=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Rm,alphahash_pars_fragment:Cm,alphamap_fragment:Im,alphamap_pars_fragment:Pm,alphatest_fragment:Lm,alphatest_pars_fragment:Nm,aomap_fragment:Dm,aomap_pars_fragment:Um,batching_pars_vertex:Fm,batching_vertex:Om,begin_vertex:Bm,beginnormal_vertex:zm,bsdfs:Hm,iridescence_fragment:Gm,bumpmap_pars_fragment:km,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:qm,color_fragment:Ym,color_pars_fragment:Zm,color_pars_vertex:Jm,color_vertex:$m,common:Km,defaultnormal_vertex:Qm,displacementmap_pars_vertex:jm,displacementmap_vertex:e0,emissivemap_fragment:t0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:a0,envmap_pars_fragment:o0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:v0,envmap_vertex:c0,fog_vertex:h0,fog_pars_vertex:u0,fog_fragment:d0,fog_pars_fragment:f0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:_0,lights_pars_begin:x0,lights_toon_fragment:y0,lights_toon_pars_fragment:M0,lights_phong_fragment:S0,lights_phong_pars_fragment:b0,lights_physical_fragment:E0,lights_physical_pars_fragment:T0,lights_fragment_begin:w0,lights_fragment_maps:A0,lights_fragment_end:R0,lightprobes_pars_fragment:C0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:L0,logdepthbuf_vertex:N0,map_fragment:D0,map_pars_fragment:U0,map_particle_fragment:F0,map_particle_pars_fragment:O0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:z0,morphinstance_vertex:H0,morphcolor_vertex:G0,morphnormal_vertex:k0,morphtarget_pars_vertex:W0,morphtarget_vertex:V0,normal_fragment_begin:X0,normal_fragment_maps:q0,normal_pars_fragment:Y0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:eg,opaque_fragment:tg,packing:ng,premultiplied_alpha_fragment:ig,project_vertex:sg,dithering_fragment:rg,dithering_pars_fragment:ag,roughnessmap_fragment:og,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:hg,shadowmap_vertex:ug,shadowmask_pars_fragment:dg,skinbase_vertex:fg,skinning_pars_vertex:pg,skinning_vertex:mg,skinnormal_vertex:gg,specularmap_fragment:_g,specularmap_pars_fragment:xg,tonemapping_fragment:vg,tonemapping_pars_fragment:yg,transmission_fragment:Mg,transmission_pars_fragment:Sg,uv_pars_fragment:bg,uv_pars_vertex:Eg,uv_vertex:Tg,worldpos_vertex:wg,background_vert:Ag,background_frag:Rg,backgroundCube_vert:Cg,backgroundCube_frag:Ig,cube_vert:Pg,cube_frag:Lg,depth_vert:Ng,depth_frag:Dg,distance_vert:Ug,distance_frag:Fg,equirect_vert:Og,equirect_frag:Bg,linedashed_vert:zg,linedashed_frag:Hg,meshbasic_vert:Gg,meshbasic_frag:kg,meshlambert_vert:Wg,meshlambert_frag:Vg,meshmatcap_vert:Xg,meshmatcap_frag:qg,meshnormal_vert:Yg,meshnormal_frag:Zg,meshphong_vert:Jg,meshphong_frag:$g,meshphysical_vert:Kg,meshphysical_frag:Qg,meshtoon_vert:jg,meshtoon_frag:e_,points_vert:t_,points_frag:n_,shadow_vert:i_,shadow_frag:s_,sprite_vert:r_,sprite_frag:a_};class Mo extends zt{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new so(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new st(5,5,5),s=new pt({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:li});s.uniforms.tEquirect.value=t;let r=new it(i,s),a=t.minFilter;if(t.minFilter===Fs)t.minFilter=Tn;return new qr(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Yc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qr(1,10,null),this._boxMesh=new it(new st(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Vi||e.mapping===Ti){if(this._cubemapMaterial===null)this._cubemapMaterial=Td(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Ed(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Td(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Ed(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function yo(e,t,n){return new Mo(e,{minFilter:Fs,generateMipmaps:t,type:Zt,colorSpace:rc,depthBuffer:n})}function Xs(e,t,n){return new pt({name:e,uniforms:t,vertexShader:tt.cube_vert,fragmentShader:n,side:sn,blending:li,depthTest:!1,depthWrite:!1})}function Ed(e){return Xs(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Td(e){return Xs(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var o_=256,wd=256,l_=512;class qd{constructor(e){this._cubeMapGenerator=new Yc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Dr(6/s),16),o_),a=Math.min(2*r,wd),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=yo(r,!1,!1),n.texture.minFilter=Tn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=c_();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Vi||e.mapping===Ti?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Dr(i),wd),l_);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=yo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function c_(){return Xs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new re(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},$n={basic:{uniforms:on([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:on([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:on([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:on([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:on([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Te(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:on([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:on([we.points,we.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:on([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:on([we.common,we.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:on([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:on([we.sprite,we.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:on([we.common,we.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:on([we.lights,we.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};$n.physical={uniforms:on([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var xo={r:0,b:0,g:0},h_=new ft,Yd=new Je;Yd.set(-1,0,0,0,1,0,0,0,1);function u_(e,t,n,i,s,r){let a=new Te(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,g=new WeakMap,m=null;function x(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let _=w.mapping;if((_===Vi||_===Ti||_===Ir||_===Pr)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=p(T);else w=t.get(w)}return w}function p(T){let w=T.background,_=g.get(T);if(_===void 0)_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},g.set(T,_);let v=T.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==v){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(m===null)m=new qd(e);if(_.renderTarget=m.fromTexture(w,v,_.renderTarget),_.texture!==w){if(_.texture!==null)_.texture.removeEventListener("dispose",_.onTextureDispose);w.addEventListener("dispose",_.onTextureDispose),_.texture=w}_.version=w.pmremVersion,_.blurriness=v}return _.renderTarget.texture}function f(T){let w=!1,_=x(T);if(_===null)S(a,o);else if(_&&_.isColor)S(_,1),w=!0;let v=e.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||w)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function E(T,w){let _=x(w);if(_&&_.isCubeTexture){if(c===void 0)c=new it(new st(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:Ki($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Yd);if(c.material.toneMapped=at.getTransfer(_.colorSpace)!==vt,h!==_||d!==_.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=_,d=_.version,u=e.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(_&&_.isTexture){if(l===void 0)l=new it(new xn(2,2),new pt({name:"BackgroundMaterial",uniforms:Ki($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=at.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0)_.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(_.matrix),h!==_||d!==_.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=_,d=_.version,u=e.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function S(T,w){T.getRGB(xo,wc(e)),n.buffers.color.setClear(xo.r,xo.g,xo.b,w,r)}function y(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,m!==null)m.dispose(),m=null}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:f,addToRenderList:E,dispose:y}}function d_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(C,B,P,I,G){let V=!1,O=d(C,I,P,B);if(r!==O)r=O,c(r.object);if(V=g(C,I,P,G),V)m(C,I,P,G);if(G!==null)t.update(G,e.ELEMENT_ARRAY_BUFFER);if(V||a){if(a=!1,y(C,B,P,I),G!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer)}}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function h(C){return e.deleteVertexArray(C)}function d(C,B,P,I){let G=I.wireframe===!0,V=i[B.id];if(V===void 0)V={},i[B.id]=V;let O=C.isInstancedMesh===!0?C.id:0,K=V[O];if(K===void 0)K={},V[O]=K;let q=K[P.id];if(q===void 0)q={},K[P.id]=q;let H=q[G];if(H===void 0)H=u(l()),q[G]=H;return H}function u(C){let B=[],P=[],I=[];for(let G=0;G<n;G++)B[G]=0,P[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:P,attributeDivisors:I,object:C,attributes:{},index:null}}function g(C,B,P,I){let G=r.attributes,V=B.attributes,O=0,K=P.getAttributes();for(let q in K)if(K[q].location>=0){let te=G[q],oe=V[q];if(oe===void 0){if(q==="instanceMatrix"&&C.instanceMatrix)oe=C.instanceMatrix;if(q==="instanceColor"&&C.instanceColor)oe=C.instanceColor}if(te===void 0)return!0;if(te.attribute!==oe)return!0;if(oe&&te.data!==oe.data)return!0;O++}if(r.attributesNum!==O)return!0;if(r.index!==I)return!0;return!1}function m(C,B,P,I){let G={},V=B.attributes,O=0,K=P.getAttributes();for(let q in K)if(K[q].location>=0){let te=V[q];if(te===void 0){if(q==="instanceMatrix"&&C.instanceMatrix)te=C.instanceMatrix;if(q==="instanceColor"&&C.instanceColor)te=C.instanceColor}let oe={};if(oe.attribute=te,te&&te.data)oe.data=te.data;G[q]=oe,O++}r.attributes=G,r.attributesNum=O,r.index=I}function x(){let C=r.newAttributes;for(let B=0,P=C.length;B<P;B++)C[B]=0}function p(C){f(C,0)}function f(C,B){let P=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;if(P[C]=1,I[C]===0)e.enableVertexAttribArray(C),I[C]=1;if(G[C]!==B)e.vertexAttribDivisor(C,B),G[C]=B}function E(){let C=r.newAttributes,B=r.enabledAttributes;for(let P=0,I=B.length;P<I;P++)if(B[P]!==C[P])e.disableVertexAttribArray(P),B[P]=0}function S(C,B,P,I,G,V,O){if(O===!0)e.vertexAttribIPointer(C,B,P,G,V);else e.vertexAttribPointer(C,B,P,I,G,V)}function y(C,B,P,I){x();let G=I.attributes,V=P.getAttributes(),O=B.defaultAttributeValues;for(let K in V){let q=V[K];if(q.location>=0){let H=G[K];if(H===void 0){if(K==="instanceMatrix"&&C.instanceMatrix)H=C.instanceMatrix;if(K==="instanceColor"&&C.instanceColor)H=C.instanceColor}if(H!==void 0){let te=H.normalized,oe=H.itemSize,Y=t.get(H);if(Y===void 0)continue;let{buffer:z,type:le,bytesPerElement:he}=Y,fe=le===e.INT||le===e.UNSIGNED_INT||H.gpuType===Sl;if(H.isInterleavedBufferAttribute){let ue=H.data,Ve=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Ge=H.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let De=0;De<q.locationSize;De++)f(q.location+De,ue.meshPerAttribute);if(C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=ue.meshPerAttribute*ue.count}else for(let De=0;De<q.locationSize;De++)p(q.location+De);e.bindBuffer(e.ARRAY_BUFFER,z);for(let De=0;De<q.locationSize;De++)S(q.location+De,oe/q.locationSize,le,te,Ve*he,(Ge+oe/q.locationSize*De)*he,fe)}else{if(H.isInstancedBufferAttribute){for(let ue=0;ue<q.locationSize;ue++)f(q.location+ue,H.meshPerAttribute);if(C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=H.meshPerAttribute*H.count}else for(let ue=0;ue<q.locationSize;ue++)p(q.location+ue);e.bindBuffer(e.ARRAY_BUFFER,z);for(let ue=0;ue<q.locationSize;ue++)S(q.location+ue,oe/q.locationSize,le,te,oe*he,oe/q.locationSize*ue*he,fe)}}else if(O!==void 0){let te=O[K];if(te!==void 0)switch(te.length){case 2:e.vertexAttrib2fv(q.location,te);break;case 3:e.vertexAttrib3fv(q.location,te);break;case 4:e.vertexAttrib4fv(q.location,te);break;default:e.vertexAttrib1fv(q.location,te)}}}}E()}function T(){R();for(let C in i){let B=i[C];for(let P in B){let I=B[P];for(let G in I){let V=I[G];for(let O in V)h(V[O].object),delete V[O];delete I[G]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let B=i[C.id];for(let P in B){let I=B[P];for(let G in I){let V=I[G];for(let O in V)h(V[O].object),delete V[O];delete I[G]}}delete i[C.id]}function _(C){for(let B in i){let P=i[B];for(let I in P){let G=P[I];if(G[C.id]===void 0)continue;let V=G[C.id];for(let O in V)h(V[O].object),delete V[O];delete G[C.id]}}}function v(C){for(let B in i){let P=i[B],I=C.isInstancedMesh===!0?C.id:0,G=P[I];if(G===void 0)continue;for(let V in G){let O=G[V];for(let K in O)h(O[K].object),delete O[K];delete G[V]}if(delete P[I],Object.keys(P).length===0)delete i[B]}}function R(){if(D(),a=!0,r===s)return;r=s,c(r.object)}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:E}}function f_(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function p_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){if(_!==ci&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(_){let v=_===Zt&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(_!==zn&&_!==wn&&!v&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}if(_==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:w}}function m_(e){let t=this,n=null,i=0,s=!1,r=!1,a=new qn,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||i!==0||s;return s=u,i=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,g){let{clippingPlanes:m,clipIntersection:x,clipShadows:p}=d,f=e.get(d);if(!s||m===null||m.length===0||r&&!p)if(r)h(null);else c();else{let E=r?0:i,S=E*4,y=f.clippingState||null;l.value=y,y=h(m,u,S,g);for(let T=0;T!==S;++T)y[T]=n[T];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,g,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let f=g+x*4,E=u.matrixWorldInverse;if(o.getNormalMatrix(E),p===null||p.length<f)p=new Float32Array(f);for(let S=0,y=g;S!==x;++S,y+=4)a.copy(d[S]).applyMatrix4(E,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Ad=256,g_=3,__=20,Zd=256,Jd=16,x_=3,v_=new N,y_=new Te;class Vs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=v_}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:g}=o,m=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,m===null)e.background=o.getClearColor(y_);let x=new qr(n,i,c);if(x.position.copy(a),x.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=g,e.background=m,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ad,Dr(e))}_fromTexture(e,t){if(e.mapping===Vi||e.mapping===Ti)this._setSize(e.image.length===0?Ad:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yo(e,!1,!1),n=Math.log2(e)-g_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=yo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=M_(),this._integrationMaterial=S_();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Jd);for(let r=0;r<=n;r++){let a=Vs.lodToRoughness(r,n);if(r>n-x_)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(Zd*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=b_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function M_(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zd}u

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
	`)}function S_(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jd}},`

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
	`)}function b_(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${__}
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
	`)}function E_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,g=!1){if(u===null||u===void 0)return null;if(g)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Ir||g===Pr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Mo(m.height);return x.fromEquirectangularTexture(e,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,m=g===Ir||g===Pr,x=g===Vi||g===Ti;if(m||x){let p=n.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f){if(i===null)i=new Vs(e);return p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let E=u.image;if(m&&E&&E.height>0||x&&E&&l(E)){if(i===null)i=new Vs(e);return p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture}else return null}}}return u}function o(u,g){if(g===Ir)u.mapping=Vi;else if(g===Pr)u.mapping=Ti;return u}function l(u){let g=0,m=6;for(let x=0;x<m;x++)if(u[x]!==void 0)g++;return g===m}function c(u){let g=u.target;g.removeEventListener("dispose",c);let m=t.get(g);if(m!==void 0)t.delete(g),m.dispose()}function h(u){let g=u.target;g.removeEventListener("dispose",h);let m=n.get(g);if(m!==void 0)n.delete(g),m.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function T_(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)En("WebGLRenderer: "+i+" extension not supported.");return s}}}function w_(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((m)=>delete s[m]);function o(m){l(m.target)}function l(m){if(m.index!==null)t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);if(x)t.remove(x),r.delete(m);if(i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0)delete m._maxInstanceCount;n.memory.geometries--}function c(m,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++,x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],e.ARRAY_BUFFER)}function d(m){let x=m.index,p=m.attributes.position,f=0;if(p===void 0)return;let E=x!==null?x.count:p.count-1,y=new(p.count>=65535?Hr:zr)(Math.ceil(E/3)*6,1),T=y.array;if(x!==null){let _=x.array;f=x.version;for(let v=0,R=0;v<E;v+=3){let D=_[v+0],C=_[v+1],B=_[v+2];T[R++]=D,T[R++]=C,T[R++]=C,T[R++]=B,T[R++]=B,T[R++]=D}}else{f=p.version;for(let _=0,v=0;_<E;_+=3){let R=_+0,D=_+1,C=_+2;T[v++]=R,T[v++]=D,T[v++]=D,T[v++]=C,T[v++]=C,T[v++]=R}}y.version=f;let w=r.get(m);if(w)t.remove(w);r.set(m,y)}function u(m){let x=r.get(m);if(x){let p=m.index;if(p!==null){if(x.version<p.version)d(m)}}else d(m);return r.get(m)}function g(){for(let m in s){let x=s[m].deref();if(x!==void 0)l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function A_(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,g){if(g===0)return;e.drawElementsInstanced(i,u,r,d*a,g),n.update(u,i,g)}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let x=0;for(let p=0;p<g;p++)x+=u[p];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function R_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function C_(e,t,n){let i=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(u!==void 0)u.texture.dispose();let g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;if(g===!0)S=1;if(m===!0)S=2;if(x===!0)S=3;let y=o.attributes.position.count*S,T=1;if(y>t.maxTextureSize)T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize;let w=new Float32Array(y*T*4*d),_=new Ka(w,y,T,d);_.type=wn,_.needsUpdate=!0;let v=S*4;for(let D=0;D<d;D++){let C=p[D],B=f[D],P=E[D],I=y*T*4*D;for(let G=0;G<C.count;G++){let V=G*v;if(g===!0)s.fromBufferAttribute(C,G),w[I+V+0]=s.x,w[I+V+1]=s.y,w[I+V+2]=s.z,w[I+V+3]=0;if(m===!0)s.fromBufferAttribute(B,G),w[I+V+4]=s.x,w[I+V+5]=s.y,w[I+V+6]=s.z,w[I+V+7]=0;if(x===!0)s.fromBufferAttribute(P,G),w[I+V+8]=s.x,w[I+V+9]=s.y,w[I+V+10]=s.z,w[I+V+11]=P.itemSize===4?s.w:1}}u={count:d,texture:_,size:new re(y,T)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];let m=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function I_(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==h)g.update(),r.set(g,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var P_={[Er]:"LINEAR_TONE_MAPPING",[Tr]:"REINHARD_TONE_MAPPING",[wr]:"CINEON_TONE_MAPPING",[Wi]:"ACES_FILMIC_TONE_MAPPING",[Rr]:"AGX_TONE_MAPPING",[Cr]:"NEUTRAL_TONE_MAPPING",[Ar]:"CUSTOM_TONE_MAPPING"};function L_(e,t,n,i,s,r){let a=new zt(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ht;h.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let d=new Xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new it(h,d),g=new Ws(-1,1,1,-1,0,1),m=null,x=null,p=!1,f,E=null,S=[],y=!1,T=performance.now();this.setSize=function(w,_){if(a.setSize(w,_),o!==null)o.setSize(w,_);if(l!==null)l.setSize(w,_);for(let v=0;v<S.length;v++){let R=S[v];if(R.setSize)R.setSize(w,_)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let{width:_,height:v}=a;if(S.length>0&&o===null)o=new zt(_,v,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),l=new zt(_,v,{type:Zt,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&S.some((D)=>D.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&c===null){if(c=new Ri(_,v),r===!0)c.format=hi,c.type=Xi}a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let D=0;D<S.length;D++){let C=S[D];if(C.setSize)C.setSize(_,v);if(R&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(w,_){if(p)return!1;if(w.toneMapping===Zn&&S.length===0)return!1;if(E=_,_!==null){let{width:v,height:R}=_;if(a.width!==v||a.height!==R)this.setSize(v,R)}if(y===!1)w.setRenderTarget(a);return f=w.toneMapping,w.toneMapping=Zn,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=f,p=!0;let _=performance.now(),v=(_-T)/1000;T=_;let R=a,D=o;for(let C=0;C<S.length;C++){let B=S[C];if(B.enabled===!1)continue;if(B.render(w,D,R,v),B.needsSwap!==!1)R=D,D=D===o?l:o}if(m!==w.outputColorSpace||x!==w.toneMapping){if(m=w.outputColorSpace,x=w.toneMapping,d.defines={},at.getTransfer(m)===vt)d.defines.SRGB_TRANSFER="";let C=P_[x];if(C)d.defines[C]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(E),w.render(u,g),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var $d=new $t,Kd=new Ri(1,1),Qd=new ro(1),jd=new Ka,ef=new _c,tf=new so,Rd=[],Cd=[],Id=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function qs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Rd[s];if(r===void 0)r=new Float32Array(s),Rd[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Vt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Xt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function So(e,t){let n=Cd[t];if(n===void 0)n=new Int32Array(t),Cd[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function N_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function D_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Vt(n,t))return;e.uniform2fv(this.addr,t),Xt(n,t)}}function U_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Vt(n,t))return;e.uniform3fv(this.addr,t),Xt(n,t)}}function F_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Vt(n,t))return;e.uniform4fv(this.addr,t),Xt(n,t)}}function O_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Vt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Xt(n,t)}else{if(Vt(n,i))return;Ld.set(i),e.uniformMatrix2fv(this.addr,!1,Ld),Xt(n,i)}}function B_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Vt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Xt(n,t)}else{if(Vt(n,i))return;Pd.set(i),e.uniformMatrix3fv(this.addr,!1,Pd),Xt(n,i)}}function z_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Vt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Xt(n,t)}else{if(Vt(n,i))return;Id.set(i),e.uniformMatrix4fv(this.addr,!1,Id),Xt(n,i)}}function H_(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function G_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Vt(n,t))return;e.uniform2iv(this.addr,t),Xt(n,t)}}function k_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Vt(n,t))return;e.uniform3iv(this.addr,t),Xt(n,t)}}function W_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Vt(n,t))return;e.uniform4iv(this.addr,t),Xt(n,t)}}function V_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function X_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Vt(n,t))return;e.uniform2uiv(this.addr,t),Xt(n,t)}}function q_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Vt(n,t))return;e.uniform3uiv(this.addr,t),Xt(n,t)}}function Y_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Vt(n,t))return;e.uniform4uiv(this.addr,t),Xt(n,t)}}function bo(e){if(e.version===0)e.compareFunction=cc,e.needsUpdate=!0;return e}function Z_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=bo(Kd);else r=$d;n.setTexture2D(t||r,s)}function J_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||ef,s)}function $_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=bo(Qd);else r=tf;n.setTextureCube(t||r,s)}function K_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||jd,s)}function Q_(e){switch(e){case 5126:return N_;case 35664:return D_;case 35665:return U_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return H_;case 35667:case 35671:return G_;case 35668:case 35672:return k_;case 35669:case 35673:return W_;case 5125:return V_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return K_}}function j_(e,t){e.uniform1fv(this.addr,t)}function ex(e,t){let n=qs(t,this.size,2);e.uniform2fv(this.addr,n)}function tx(e,t){let n=qs(t,this.size,3);e.uniform3fv(this.addr,n)}function nx(e,t){let n=qs(t,this.size,4);e.uniform4fv(this.addr,n)}function ix(e,t){let n=qs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sx(e,t){let n=qs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rx(e,t){let n=qs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ax(e,t){e.uniform1iv(this.addr,t)}function ox(e,t){e.uniform2iv(this.addr,t)}function lx(e,t){e.uniform3iv(this.addr,t)}function cx(e,t){e.uniform4iv(this.addr,t)}function hx(e,t){e.uniform1uiv(this.addr,t)}function ux(e,t){e.uniform2uiv(this.addr,t)}function dx(e,t){e.uniform3uiv(this.addr,t)}function fx(e,t){e.uniform4uiv(this.addr,t)}function px(e,t,n){let i=this.cache,s=t.length,r=So(n,s);if(!Vt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=bo(Kd);else a=$d;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function mx(e,t,n){let i=this.cache,s=t.length,r=So(n,s);if(!Vt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||ef,r[a])}function gx(e,t,n){let i=this.cache,s=t.length,r=So(n,s);if(!Vt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=bo(Qd);else a=tf;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function _x(e,t,n){let i=this.cache,s=t.length,r=So(n,s);if(!Vt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||jd,r[a])}function xx(e){switch(e){case 5126:return j_;case 35664:return ex;case 35665:return tx;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return dx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return _x}}class nf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q_(t.type)}}class sf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xx(t.type)}}class rf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Vc=/(\w+)(\])?(\[|\.)?/g;function Nd(e,t){e.seq.push(t),e.map[t.id]=t}function vx(e,t,n){let i=e.name,s=i.length;Vc.lastIndex=0;while(!0){let r=Vc.exec(i),a=Vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Nd(n,c===void 0?new nf(o,e,t):new sf(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new rf(o),Nd(n,d);n=d}}}class Jr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);vx(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Dd(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var yx=37297,Mx=0;function Sx(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Ud=new Je;function bx(e){at._getMatrix(Ud,at.workingColorSpace,e);let t=`mat3( ${Ud.elements.map((n)=>n.toFixed(4))} )`;switch(at.getTransfer(e)){case ac:return[t,"LinearTransferOETF"];case vt:return[t,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Fd(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Sx(e.getShaderSource(t),o)}else return r}function Ex(e,t){let n=bx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tx={[Er]:"Linear",[Tr]:"Reinhard",[wr]:"Cineon",[Wi]:"ACESFilmic",[Rr]:"AgX",[Cr]:"Neutral",[Ar]:"Custom"};function wx(e,t){let n=Tx[t];if(n===void 0)return We("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var vo=new N;function Ax(){at.getLuminanceCoefficients(vo);let e=vo.x.toFixed(4),t=vo.y.toFixed(4),n=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Rx(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function Cx(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Ix(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Zr(e){return e!==""}function Od(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(e){return e.replace(Px,Lx)}function Lx(e,t){let n=tt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qc(n)}var Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(e){return e.replace(Nx,Dx)}function Dx(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Ux={[ki]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function Fx(e){return Ux[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ox={[Ti]:"ENVMAP_MODE_REFRACTION"};function Bx(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Ox[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zx={[Wu]:"ENVMAP_BLENDING_MULTIPLY",[Vu]:"ENVMAP_BLENDING_MIX",[Xu]:"ENVMAP_BLENDING_ADD"};function Hx(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return zx[e.combine]||"ENVMAP_BLENDING_NONE"}function Gx(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Fx(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bx(n),d=Hx(n),u=Rx(n),g=Cx(r),m=s.createProgram(),x,p,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Zr).join(`
`),x.length>0)x+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Zr).join(`
`),p.length>0)p+=`
`}else x=[Hd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),p=[Hd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Zn?"#define TONE_MAPPING":"",n.toneMapping!==Zn?tt.tonemapping_pars_fragment:"",n.toneMapping!==Zn?wx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Ex("linearToOutputTexel",n.outputColorSpace),Ax(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Zr).join(`
`);if(a=qc(a),a=Od(a,n),a=Bd(a,n),o=qc(o),o=Od(o,n),o=Bd(o,n),a=zd(a),o=zd(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",n.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let E=f+x+a,S=f+p+o,y=Dd(s,s.VERTEX_SHADER,E),T=Dd(s,s.FRAGMENT_SHADER,S);if(s.attachShader(m,y),s.attachShader(m,T),n.index0AttributeName!==void 0)s.bindAttribLocation(m,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(m,0,"position");s.linkProgram(m);function w(D){if(e.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(T)||"",I=C.trim(),G=B.trim(),V=P.trim(),O=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,m,y,T);else{let q=Fd(s,y,"vertex"),H=Fd(s,T,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+I+`
`+q+`
`+H)}else if(I!=="")We("WebGLProgram: Program Info Log:",I);else if(G===""||V==="")K=!1;if(K)D.diagnostics={runnable:O,programLog:I,vertexShader:{log:G,prefix:x},fragmentShader:{log:V,prefix:p}}}s.deleteShader(y),s.deleteShader(T),_=new Jr(s,m),v=Ix(s,m)}let _;this.getUniforms=function(){if(_===void 0)w(this);return _};let v;this.getAttributes=function(){if(v===void 0)w(this);return v};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(m,yx);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}var kx=0;class af{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new of(e),t.set(e,n);return n}}class of{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}}function Wx(e){return e===Yi||e===Za||e===Ja}function Vx(e,t,n,i,s,r){let a=new Qa,o=new af,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){if(l.add(_),_===0)return"uv";return`uv${_}`}function m(_,v,R,D,C,B){let P=D.fog,I=C.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||G,V),K=u[_.type],q=i.precision;if(_.precision!==null){if(q=i.getMaxPrecision(_.precision),q!==_.precision)We("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead.")}let H=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,te=H!==void 0?H.length:0,oe=0;if(I.morphAttributes.position!==void 0)oe=1;if(I.morphAttributes.normal!==void 0)oe=2;if(I.morphAttributes.color!==void 0)oe=3;let Y,z,le,he;if(K){let Ee=$n[K];Y=Ee.vertexShader,z=Ee.fragmentShader}else{Y=_.vertexShader,z=_.fragmentShader;let Ee=o.getVertexShaderStage(_),nt=o.getFragmentShaderStage(_);o.update(_,Ee,nt),le=Ee.id,he=nt.id}let fe=e.getRenderTarget(),ue=e.state.buffers.depth.getReversed(),Ve=C.isInstancedMesh===!0,Ge=C.isBatchedMesh===!0,De=!!_.map,et=!!_.matcap,ne=!!O,se=ne&&O.isPMREMTexture===!0,j=!!_.aoMap,de=!!_.lightMap,me=!!_.bumpMap&&_.wireframe===!1,Pe=!!_.normalMap,Ce=!!_.displacementMap,Ye=!!_.emissiveMap,$e=!!_.metalnessMap,ct=!!_.roughnessMap,U=_.anisotropy>0,Gt=_.clearcoat>0,Ke=_.diffuseRoughness>0,Nt=_.dispersion>0,ve=_.retroreflectivity>0,_t=_.iridescence>0,ke=_.sheen>0,Ze=_.transmission>0,kt=U&&!!_.anisotropyMap,A=Gt&&!!_.clearcoatMap,M=Gt&&!!_.clearcoatNormalMap,k=Gt&&!!_.clearcoatRoughnessMap,ce=Ke&&!!_.diffuseRoughnessMap,ie=_t&&!!_.iridescenceMap,ge=_t&&!!_.iridescenceThicknessMap,ye=ke&&!!_.sheenColorMap,J=ke&&!!_.sheenRoughnessMap,ee=!!_.specularMap,xe=!!_.specularColorMap,Be=!!_.specularIntensityMap,L=Ze&&!!_.transmissionMap,Q=Ze&&!!_.thicknessMap,ae=!!_.gradientMap,pe=!!_.alphaMap,be=_.alphaTest>0,Ae=!!_.alphaHash,Ie=!!_.extensions,_e=Zn;if(_.toneMapped){if(fe===null||fe.isXRRenderTarget===!0)_e=e.toneMapping}let Qe=se?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Fe={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:z,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:he,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Ge,batchingColor:Ge&&C._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&C.instanceColor!==null,instancingMorph:Ve&&C.morphTexture!==null,outputColorSpace:fe===null?e.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:De,matcap:et,envMap:ne,envMapMode:ne&&O.mapping,envMapPMREM:se,envMapMaxLod:se?Qe.length-1:null,envMapSize:se?Qe[0].width:null,aoMap:j,lightMap:de,bumpMap:me,normalMap:Pe,displacementMap:Ce,emissiveMap:Ye,normalMapObjectSpace:Pe&&_.normalMapType===nd,normalMapTangentSpace:Pe&&_.normalMapType===sc,packedNormalMap:Pe&&_.normalMapType===sc&&Wx(_.normalMap.format),metalnessMap:$e,roughnessMap:ct,anisotropy:U,anisotropyMap:kt,clearcoat:Gt,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Ke,diffuseRoughnessMap:ce,dispersion:Nt,retroreflection:ve,iridescence:_t,iridescenceMap:ie,iridescenceThicknessMap:ge,sheen:ke,sheenColorMap:ye,sheenRoughnessMap:J,specularMap:ee,specularColorMap:xe,specularIntensityMap:Be,transmission:Ze,transmissionMap:L,thicknessMap:Q,gradientMap:ae,opaque:_.transparent===!1&&_.blending===br&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:be,alphaHash:Ae,combine:_.combine,mapUv:De&&g(_.map.channel),aoMapUv:j&&g(_.aoMap.channel),lightMapUv:de&&g(_.lightMap.channel),bumpMapUv:me&&g(_.bumpMap.channel),normalMapUv:Pe&&g(_.normalMap.channel),displacementMapUv:Ce&&g(_.displacementMap.channel),emissiveMapUv:Ye&&g(_.emissiveMap.channel),metalnessMapUv:$e&&g(_.metalnessMap.channel),roughnessMapUv:ct&&g(_.roughnessMap.channel),anisotropyMapUv:kt&&g(_.anisotropyMap.channel),clearcoatMapUv:A&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(_.sheenRoughnessMap.channel),specularMapUv:ee&&g(_.specularMap.channel),specularColorMapUv:xe&&g(_.specularColorMap.channel),specularIntensityMapUv:Be&&g(_.specularIntensityMap.channel),transmissionMapUv:L&&g(_.transmissionMap.channel),thicknessMapUv:Q&&g(_.thicknessMap.channel),alphaMapUv:pe&&g(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Pe||U),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(De||pe),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:oe,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter((Ee)=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:_e,decodeVideoTexture:De&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:Ye&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===gt,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ie&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&_.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function x(_){let v=[];if(_.shaderID)v.push(_.shaderID);else v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID);if(_.defines!==void 0)for(let R in _.defines)v.push(R),v.push(_.defines[R]);if(_.isRawShaderMaterial===!1)p(v,_),f(v,_);return v.push(_.customProgramCacheKey),v.join()}function p(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function f(_,v){if(a.disableAll(),v.instancing)a.enable(0);if(v.instancingColor)a.enable(1);if(v.instancingMorph)a.enable(2);if(v.matcap)a.enable(3);if(v.envMap)a.enable(4);if(v.normalMapObjectSpace)a.enable(5);if(v.normalMapTangentSpace)a.enable(6);if(v.clearcoat)a.enable(7);if(v.iridescence)a.enable(8);if(v.alphaTest)a.enable(9);if(v.vertexColors)a.enable(10);if(v.vertexAlphas)a.enable(11);if(v.vertexUv1s)a.enable(12);if(v.vertexUv2s)a.enable(13);if(v.vertexUv3s)a.enable(14);if(v.vertexTangents)a.enable(15);if(v.anisotropy)a.enable(16);if(v.alphaHash)a.enable(17);if(v.batching)a.enable(18);if(v.dispersion)a.enable(19);if(v.retroreflection)a.enable(24);if(v.diffuseRoughness)a.enable(25);if(v.batchingColor)a.enable(20);if(v.gradientMap)a.enable(21);if(v.packedNormalMap)a.enable(22);if(v.vertexNormals)a.enable(23);if(_.push(a.mask),a.disableAll(),v.fog)a.enable(0);if(v.useFog)a.enable(1);if(v.flatShading)a.enable(2);if(v.logarithmicDepthBuffer)a.enable(3);if(v.reversedDepthBuffer)a.enable(4);if(v.skinning)a.enable(5);if(v.morphTargets)a.enable(6);if(v.morphNormals)a.enable(7);if(v.morphColors)a.enable(8);if(v.premultipliedAlpha)a.enable(9);if(v.shadowMapEnabled)a.enable(10);if(v.doubleSided)a.enable(11);if(v.flipSided)a.enable(12);if(v.useDepthPacking)a.enable(13);if(v.dithering)a.enable(14);if(v.transmission)a.enable(15);if(v.sheen)a.enable(16);if(v.opaque)a.enable(17);if(v.pointsUvs)a.enable(18);if(v.decodeVideoTexture)a.enable(19);if(v.decodeVideoTextureEmissive)a.enable(20);if(v.alphaToCoverage)a.enable(21);if(v.numLightProbeGrids>0)a.enable(22);if(v.hasPositionAttribute)a.enable(23);_.push(a.mask)}function E(_){let v=u[_.type],R;if(v){let D=$n[v];R=gi.clone(D.uniforms)}else R=_.uniforms;return R}function S(_,v){let R=h.get(v);if(R!==void 0)++R.usedTimes;else R=new Gx(e,v,_,s),c.push(R),h.set(v,R);return R}function y(_){if(--_.usedTimes===0){let v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:E,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function Xx(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function qx(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Gd(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function kd(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let g=0;if(u.isInstancedMesh)g+=2;if(u.isSkinnedMesh)g+=1;return g}function o(u,g,m,x,p,f){let E=e[t];if(E===void 0)E={id:u.id,object:u,geometry:g,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:f},e[t]=E;else E.id=u.id,E.object=u,E.geometry=g,E.material=m,E.materialVariant=a(u),E.groupOrder=x,E.renderOrder=u.renderOrder,E.z=p,E.group=f;return t++,E}function l(u,g,m,x,p,f,E){if(E.reversedDepth===!0)p=-p;let S=o(u,g,m,x,p,f);if(m.transmission>0)i.push(S);else if(m.transparent===!0)s.push(S);else n.push(S)}function c(u,g,m,x,p,f){let E=o(u,g,m,x,p,f);if(m.transmission>0)i.unshift(E);else if(m.transparent===!0)s.unshift(E);else n.unshift(E)}function h(u,g){if(n.length>1)n.sort(u||qx);if(i.length>1)i.sort(g||Gd);if(s.length>1)s.sort(g||Gd)}function d(){for(let u=t,g=e.length;u<g;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Yx(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new kd,e.set(i,[a]);else if(s>=r.length)a=new kd,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Zx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new N,color:new Te};break;case"SpotLight":n={position:new N,direction:new N,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new Te,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":n={color:new Te,position:new N,halfWidth:new N,halfHeight:new N};break}return e[t.id]=n,n}}}function Jx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var $x=0;function Kx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Qx(e){let t=new Zx,n=Jx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ft,a=new ft;function o(c){let h=0,d=0,u=0,g=0,m=0,x=0,p=0,f=0,E=0,S=0,y=0,T=0,w=0,_=0,v=0,R=0;c.sort(Kx);for(let C=0,B=c.length;C<B;C++){let P=c[C],{color:I,intensity:G,distance:V}=P,O=null;if(P.shadow&&P.shadow.map)if(P.shadow.map.texture.format===Yi)O=P.shadow.map.texture;else O=P.shadow.map.depthTexture||P.shadow.map.texture;if(P.isAmbientLight)h+=I.r*G,d+=I.g*G,u+=I.b*G;else if(P.isSunLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,H=n.get(P);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=H,i.sunShadowMap[m]=O;let te=q.getViewportCount();for(let oe=0;oe<te;oe++)i.sunShadowMatrix[x+oe]=q.getMatrix(oe),i.sunShadowCascade[x+oe]=q._cascadeData[oe];x+=te,m++}i.sun[g]=K,g++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,H=n.get(P);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=P.shadow.matrix,T++}i.directional[p]=K,p++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(I).multiplyScalar(G),K.distance=V,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,i.spot[E]=K;let q=P.shadow;if(P.map){if(i.spotLightMap[v]=P.map,v++,q.updateMatrices(P),P.castShadow)R++}if(i.spotLightMatrix[E]=q.matrix,P.castShadow){let H=n.get(P);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.spotShadow[E]=H,i.spotShadowMap[E]=O,_++}E++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(I).multiplyScalar(G),K.halfWidth.set(P.width*0.5,0,0),K.halfHeight.set(0,P.height*0.5,0),i.rectArea[S]=K,S++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let q=P.shadow,H=n.get(P);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,i.pointShadow[f]=H,i.pointShadowMap[f]=O,i.pointShadowMatrix[f]=P.shadow.matrix,w++}i.point[f]=K,f++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(G),K.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[y]=K,y++}}if(S>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2;else i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let D=i.hash;if(D.sunLength!==g||D.directionalLength!==p||D.pointLength!==f||D.spotLength!==E||D.rectAreaLength!==S||D.hemiLength!==y||D.numSunShadows!==m||D.numDirectionalShadows!==T||D.numPointShadows!==w||D.numSpotShadows!==_||D.numSpotMaps!==v)i.sun.length=g,i.directional.length=p,i.spot.length=E,i.rectArea.length=S,i.point.length=f,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+v-R,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=R,D.sunLength=g,D.directionalLength=p,D.pointLength=f,D.spotLength=E,D.rectAreaLength=S,D.hemiLength=y,D.numSunShadows=m,D.numDirectionalShadows=T,D.numPointShadows=w,D.numSpotShadows=_,D.numSpotMaps=v,i.version=$x++}function l(c,h){let d=0,u=0,g=0,m=0,x=0,p=0,f=h.matrixWorldInverse;for(let E=0,S=c.length;E<S;E++){let y=c[E];if(y.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),d++}else if(y.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),u++}else if(y.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),m++}else if(y.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(y.width*0.5,0,0),T.halfHeight.set(0,y.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let T=i.point[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),g++}else if(y.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:i}}function Wd(e){let t=new Qx(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jx(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Wd(e),t.set(s,[o]);else if(r>=a.length)o=new Wd(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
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
}`,nv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],iv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Vd=new ft,Yr=new N,Xc=new N;function sv(e,t,n){let i=new Hi,s=new re,r=new re,a=new bt,o=new Ac,l=new Rc,c={},h=n.maxTextureSize,d={[Ds]:sn,[sn]:Ds,[gt]:gt},u=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:ev,fragmentShader:tv}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let m=new ht;m.setAttribute("position",new Ct(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new it(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ki;let f=this.type;this.render=function(w,_,v){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(w.length===0)return;if(this.type===mu)We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ki;let R=e.getRenderTarget(),D=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),B=e.state;if(B.setBlending(li),B.buffers.depth.getReversed()===!0)B.buffers.color.setClear(0,0,0,0);else B.buffers.color.setClear(1,1,1,1);B.buffers.depth.setTest(!0),B.setScissorTest(!1);let P=f!==this.type;if(P)_.traverse(function(I){if(I.material)if(Array.isArray(I.material))I.material.forEach((G)=>G.needsUpdate=!0);else I.material.needsUpdate=!0});for(let I=0,G=w.length;I<G;I++){let V=w[I],O=V.shadow;if(O===void 0){We("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let K=O.getFrameExtents();if(s.multiply(K),r.copy(O.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/K.x),s.x=r.x*K.x,O.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/K.y),s.y=r.y*K.y,O.mapSize.y=r.y}let q=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||P===!0){if(O.map!==null){if(O.map.depthTexture!==null)O.map.depthTexture.dispose(),O.map.depthTexture=null;O.map.dispose()}if(this.type===Ns){if(V.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new zt(s.x,s.y,{format:Yi,type:Zt,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Ri(s.x,s.y,wn),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=qi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=gn,O.map.depthTexture.magFilter=gn}else{if(V.isPointLight)O.map=new Mo(s.x),O.map.depthTexture=new ro(s.x,wi);else O.map=new zt(s.x,s.y),O.map.depthTexture=new Ri(s.x,s.y,wi);if(O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=qi,this.type===ki)O.map.depthTexture.compareFunction=q?lc:oc,O.map.depthTexture.minFilter=Tn,O.map.depthTexture.magFilter=Tn;else O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=gn,O.map.depthTexture.magFilter=gn}O.camera.updateProjectionMatrix()}if(O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y))O.map.setSize(s.x,s.y);let H=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();if(V.isPointLight!==!0)O.updateMatrices(V,v);let te=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let oe=0;oe<H;oe++){let Y=O.getCamera(oe);if(V.isPointLight){let{camera:z,matrix:le}=O,he=V.distance||z.far;if(he!==z.far)z.far=he,z.updateProjectionMatrix();Yr.setFromMatrixPosition(V.matrixWorld),z.position.copy(Yr),Xc.copy(z.position),Xc.add(nv[oe]),z.up.copy(iv[oe]),z.lookAt(Xc),z.updateMatrixWorld(),le.makeTranslation(-Yr.x,-Yr.y,-Yr.z),Vd.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Vd,z.coordinateSystem,z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,oe),e.clear();else{if(oe===0)e.setRenderTarget(O.map),e.clear();let z=O.getViewport(oe);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),B.viewport(a)}i=O.getFrustum(oe),y(_,v,Y,V,te,this.type)}if(O.isPointLightShadow!==!0&&this.type===Ns)E(O,v);O.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(R,D,C)};function E(w,_){let v=t.update(x);if(u.defines.VSM_SAMPLES!==w.blurSamples)u.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new zt(s.x,s.y,{format:Yi,type:Zt});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(_,null,v,u,x,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(_,null,v,g,x,null)}function S(w,_,v,R){let D=null,C=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)D=C;else if(D=v.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=D.uuid,P=_.uuid,I=c[B];if(I===void 0)I={},c[B]=I;let G=I[P];if(G===void 0)G=D.clone(),I[P]=G,_.addEventListener("dispose",T);D=G}if(D.visible=_.visible,D.wireframe=_.wireframe,R===Ns)D.side=_.shadowSide!==null?_.shadowSide:_.side;else D.side=_.shadowSide!==null?_.shadowSide:d[_.side];if(D.alphaMap=_.alphaMap,D.alphaTest=_.alphaToCoverage===!0?0.5:_.alphaTest,D.map=_.map,D.clipShadows=_.clipShadows,D.clippingPlanes=_.clippingPlanes,D.clipIntersection=_.clipIntersection,D.displacementMap=_.displacementMap,D.displacementScale=_.displacementScale,D.displacementBias=_.displacementBias,D.wireframeLinewidth=_.wireframeLinewidth,D.linewidth=_.linewidth,v.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let B=e.properties.get(D);B.light=v}return D}function y(w,_,v,R,D,C){if(w.visible===!1)return;if(w.layers.test(D)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&C===Ns)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let I=t.update(w),G=w.material;if(Array.isArray(G)){let V=I.groups;for(let O=0,K=V.length;O<K;O++){let q=V[O],H=G[q.materialIndex];if(H&&H.visible){let te=S(w,H,R,C);w.onBeforeShadow(e,w,_,v,I,te,q),e.renderBufferDirect(v,null,I,te,w,q),w.onAfterShadow(e,w,_,v,I,te,q)}}}else if(G.visible){let V=S(w,G,R,C);w.onBeforeShadow(e,w,_,v,I,V,null),e.renderBufferDirect(v,null,I,V,w,null),w.onAfterShadow(e,w,_,v,I,V,null)}}}let P=w.children;for(let I=0,G=P.length;I<G;I++)y(P[I],_,v,R,D,C)}function T(w){w.target.removeEventListener("dispose",T);for(let v in c){let R=c[v],D=w.target.uuid;if(D in R)R[D].dispose(),delete R[D]}}}function rv(e,t){function n(){let L=!1,Q=new bt,ae=null,pe=new bt(0,0,0,0);return{setMask:function(be){if(ae!==be&&!L)e.colorMask(be,be,be,be),ae=be},setLocked:function(be){L=be},setClear:function(be,Ae,Ie,_e,Qe){if(Qe===!0)be*=_e,Ae*=_e,Ie*=_e;if(Q.set(be,Ae,Ie,_e),pe.equals(Q)===!1)e.clearColor(be,Ae,Ie,_e),pe.copy(Q)},reset:function(){L=!1,ae=null,pe.set(-1,0,0,0)}}}function i(){let L=!1,Q=!1,ae=null,pe=null,be=null;return{setReversed:function(Ae){if(Q!==Ae){let Ie=t.get("EXT_clip_control");if(Ae)Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT);else Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT);Q=Ae;let _e=be;be=null,this.setClear(_e)}},getReversed:function(){return Q},setTest:function(Ae){if(Ae)ue(e.DEPTH_TEST);else Ve(e.DEPTH_TEST)},setMask:function(Ae){if(ae!==Ae&&!L)e.depthMask(Ae),ae=Ae},setFunc:function(Ae){if(Q)Ae=ud[Ae];if(pe!==Ae){switch(Ae){case Fu:e.depthFunc(e.NEVER);break;case Ou:e.depthFunc(e.ALWAYS);break;case Bu:e.depthFunc(e.LESS);break;case yl:e.depthFunc(e.LEQUAL);break;case zu:e.depthFunc(e.EQUAL);break;case Hu:e.depthFunc(e.GEQUAL);break;case Gu:e.depthFunc(e.GREATER);break;case ku:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=Ae}},setLocked:function(Ae){L=Ae},setClear:function(Ae){if(be!==Ae){if(be=Ae,Q)Ae=1-Ae;e.clearDepth(Ae)}},reset:function(){L=!1,ae=null,pe=null,be=null,Q=!1}}}function s(){let L=!1,Q=null,ae=null,pe=null,be=null,Ae=null,Ie=null,_e=null,Qe=null;return{setTest:function(Fe){if(!L)if(Fe)ue(e.STENCIL_TEST);else Ve(e.STENCIL_TEST)},setMask:function(Fe){if(Q!==Fe&&!L)e.stencilMask(Fe),Q=Fe},setFunc:function(Fe,Ee,nt){if(ae!==Fe||pe!==Ee||be!==nt)e.stencilFunc(Fe,Ee,nt),ae=Fe,pe=Ee,be=nt},setOp:function(Fe,Ee,nt){if(Ae!==Fe||Ie!==Ee||_e!==nt)e.stencilOp(Fe,Ee,nt),Ae=Fe,Ie=Ee,_e=nt},setLocked:function(Fe){L=Fe},setClear:function(Fe){if(Qe!==Fe)e.clearStencil(Fe),Qe=Fe},reset:function(){L=!1,Q=null,ae=null,pe=null,be=null,Ae=null,Ie=null,_e=null,Qe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},g=new WeakMap,m=[],x=null,p=!1,f=null,E=null,S=null,y=null,T=null,w=null,_=null,v=new Te(0,0,0),R=0,D=!1,C=null,B=null,P=null,I=null,G=null,V=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,q=e.getParameter(e.VERSION);if(q.indexOf("WebGL")!==-1)K=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=K>=1;else if(q.indexOf("OpenGL ES")!==-1)K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=K>=2;let H=null,te={},oe=e.getParameter(e.SCISSOR_BOX),Y=e.getParameter(e.VIEWPORT),z=new bt().fromArray(oe),le=new bt().fromArray(Y);function he(L,Q,ae,pe){let be=new Uint8Array(4),Ae=e.createTexture();e.bindTexture(L,Ae),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ie=0;Ie<ae;Ie++)if(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)e.texImage3D(Q,0,e.RGBA,1,1,pe,0,e.RGBA,e.UNSIGNED_BYTE,be);else e.texImage2D(Q+Ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,be);return Ae}let fe={};fe[e.TEXTURE_2D]=he(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=he(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=he(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=he(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(e.DEPTH_TEST),a.setFunc(yl),Pe(!1),Ce(_l),ue(e.CULL_FACE),de(li);function ue(L){if(h[L]!==!0)e.enable(L),h[L]=!0}function Ve(L){if(h[L]!==!1)e.disable(L),h[L]=!1}function Ge(L,Q){if(L===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===Q&&u[e.READ_FRAMEBUFFER]===Q)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Q),u[e.DRAW_FRAMEBUFFER]=Q,u[e.READ_FRAMEBUFFER]=Q,!0}if(u[L]===Q)return!1;return e.bindFramebuffer(L,Q),u[L]=Q,!0}function De(L){if(L===e.FRAMEBUFFER)L=e.DRAW_FRAMEBUFFER;return u[L]||null}function et(L,Q){let ae=m,pe=!1;if(L){if(ae=g.get(Q),ae===void 0)ae=[],g.set(Q,ae);let be=L.textures;if(ae.length!==be.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let Ae=0,Ie=be.length;Ae<Ie;Ae++)ae[Ae]=e.COLOR_ATTACHMENT0+Ae;ae.length=be.length,pe=!0}}else if(ae[0]!==e.BACK)ae[0]=e.BACK,pe=!0;if(pe)e.drawBuffers(ae)}function ne(L){if(x!==L)return e.useProgram(L),x=L,!0;return!1}let se={[Us]:e.FUNC_ADD,[_u]:e.FUNC_SUBTRACT,[xu]:e.FUNC_REVERSE_SUBTRACT};se[vu]=e.MIN,se[yu]=e.MAX;let j={[Mu]:e.ZERO,[Su]:e.ONE,[bu]:e.SRC_COLOR,[Tu]:e.SRC_ALPHA,[Pu]:e.SRC_ALPHA_SATURATE,[Cu]:e.DST_COLOR,[Au]:e.DST_ALPHA,[Eu]:e.ONE_MINUS_SRC_COLOR,[wu]:e.ONE_MINUS_SRC_ALPHA,[Iu]:e.ONE_MINUS_DST_COLOR,[Ru]:e.ONE_MINUS_DST_ALPHA,[Lu]:e.CONSTANT_COLOR,[Nu]:e.ONE_MINUS_CONSTANT_COLOR,[Du]:e.CONSTANT_ALPHA,[Uu]:e.ONE_MINUS_CONSTANT_ALPHA};function de(L,Q,ae,pe,be,Ae,Ie,_e,Qe,Fe){if(L===li){if(p===!0)Ve(e.BLEND),p=!1;return}if(p===!1)ue(e.BLEND),p=!0;if(L!==gu){if(L!==f||Fe!==D){if(E!==Us||T!==Us)e.blendEquation(e.FUNC_ADD),E=Us,T=Us;if(Fe)switch(L){case br:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Kt:e.blendFunc(e.ONE,e.ONE);break;case xl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case vl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:He("WebGLState: Invalid blending: ",L);break}else switch(L){case br:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Kt:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case xl:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vl:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",L);break}S=null,y=null,w=null,_=null,v.set(0,0,0),R=0,f=L,D=Fe}return}if(be=be||Q,Ae=Ae||ae,Ie=Ie||pe,Q!==E||be!==T)e.blendEquationSeparate(se[Q],se[be]),E=Q,T=be;if(ae!==S||pe!==y||Ae!==w||Ie!==_)e.blendFuncSeparate(j[ae],j[pe],j[Ae],j[Ie]),S=ae,y=pe,w=Ae,_=Ie;if(_e.equals(v)===!1||Qe!==R)e.blendColor(_e.r,_e.g,_e.b,Qe),v.copy(_e),R=Qe;f=L,D=!1}function me(L,Q){L.side===gt?Ve(e.CULL_FACE):ue(e.CULL_FACE);let ae=L.side===sn;if(Q)ae=!ae;Pe(ae),L.blending===br&&L.transparent===!1?de(li):de(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let pe=L.stencilWrite;if(o.setTest(pe),pe)o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);$e(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):Ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(L){if(C!==L){if(L)e.frontFace(e.CW);else e.frontFace(e.CCW);C=L}}function Ce(L){if(L!==fu){if(ue(e.CULL_FACE),L!==B)if(L===_l)e.cullFace(e.BACK);else if(L===pu)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ve(e.CULL_FACE);B=L}function Ye(L){if(L!==P){if(O)e.lineWidth(L);P=L}}function $e(L,Q,ae){if(L){if(ue(e.POLYGON_OFFSET_FILL),I!==Q||G!==ae){if(I=Q,G=ae,a.getReversed())Q=-Q,ae=-ae;e.polygonOffset(Q,ae)}}else Ve(e.POLYGON_OFFSET_FILL)}function ct(L){if(L)ue(e.SCISSOR_TEST);else Ve(e.SCISSOR_TEST)}function U(L){if(L===void 0)L=e.TEXTURE0+V-1;if(H!==L)e.activeTexture(L),H=L}function Gt(L,Q,ae){if(ae===void 0)if(H===null)ae=e.TEXTURE0+V-1;else ae=H;let pe=te[ae];if(pe===void 0)pe={type:void 0,texture:void 0},te[ae]=pe;if(pe.type!==L||pe.texture!==Q){if(H!==ae)e.activeTexture(ae),H=ae;e.bindTexture(L,Q||fe[L]),pe.type=L,pe.texture=Q}}function Ke(){let L=te[H];if(L!==void 0&&L.type!==void 0)e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function Nt(){try{e.compressedTexImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function ve(){try{e.compressedTexImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function _t(){try{e.texSubImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function ke(){try{e.texSubImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function Ze(){try{e.compressedTexSubImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function kt(){try{e.compressedTexSubImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function A(){try{e.texStorage2D(...arguments)}catch(L){He("WebGLState:",L)}}function M(){try{e.texStorage3D(...arguments)}catch(L){He("WebGLState:",L)}}function k(){try{e.texImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function ce(){try{e.texImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function ie(L){if(d[L]!==void 0)return d[L];else return e.getParameter(L)}function ge(L,Q){if(d[L]!==Q)e.pixelStorei(L,Q),d[L]=Q}function ye(L){if(z.equals(L)===!1)e.scissor(L.x,L.y,L.z,L.w),z.copy(L)}function J(L){if(le.equals(L)===!1)e.viewport(L.x,L.y,L.z,L.w),le.copy(L)}function ee(L,Q){let ae=c.get(Q);if(ae===void 0)ae=new WeakMap,c.set(Q,ae);let pe=ae.get(L);if(pe===void 0)pe=e.getUniformBlockIndex(Q,L.name),e.uniformBlockBinding(Q,pe,pe),ae.set(L,pe)}function xe(L,Q,ae){let be=c.get(Q).get(L);if(l[be]!==ae)e.bindBufferBase(e.UNIFORM_BUFFER,be,ae),l[be]=ae}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},H=null,te={},u={},l={},g=new WeakMap,m=[],x=null,p=!1,f=null,E=null,S=null,y=null,T=null,w=null,_=null,v=new Te(0,0,0),R=0,D=!1,C=null,B=null,P=null,I=null,G=null,z.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Ve,bindFramebuffer:Ge,getBoundFramebuffer:De,drawBuffers:et,useProgram:ne,setBlending:de,setMaterial:me,setFlipSided:Pe,setCullFace:Ce,setLineWidth:Ye,setPolygonOffset:$e,setScissorTest:ct,activeTexture:U,bindTexture:Gt,unbindTexture:Ke,compressedTexImage2D:Nt,compressedTexImage3D:ve,texImage2D:k,texImage3D:ce,pixelStorei:ge,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:xe,texStorage2D:A,texStorage3D:M,texSubImage2D:_t,texSubImage3D:ke,compressedTexSubImage2D:Ze,compressedTexSubImage3D:kt,scissor:ye,viewport:J,reset:Be}}function av(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,d=new Set,u,g=new WeakMap,m=new Set,x=new FinalizationRegistry((A)=>m.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function f(A,M){return p?new OffscreenCanvas(A,M):_r("canvas")}function E(A,M,k){let ce=1,ie=kt(A);if(ie.width>k||ie.height>k)ce=k/Math.max(ie.width,ie.height);if(ce<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ge=Math.floor(ce*ie.width),ye=Math.floor(ce*ie.height);if(u===void 0)u=f(ge,ye);let J=M?f(ge,ye):u;return J.width=ge,J.height=ye,J.getContext("2d").drawImage(A,0,0,ge,ye),We("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ge+"x"+ye+")."),J}else{if("data"in A)We("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return A}return A}function S(A){if(A.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function y(A){e.generateMipmap(A)}function T(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function w(A,M,k,ce,ie,ge=!1){if(A!==null){if(e[A]!==void 0)return e[A];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ye;if(ce){if(ye=t.get("EXT_texture_norm16"),!ye)We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let J=M;if(M===e.RED){if(k===e.FLOAT)J=e.R32F;if(k===e.HALF_FLOAT)J=e.R16F;if(k===e.UNSIGNED_BYTE)J=e.R8;if(k===e.UNSIGNED_SHORT&&ye)J=ye.R16_EXT;if(k===e.SHORT&&ye)J=ye.R16_SNORM_EXT}if(M===e.RED_INTEGER){if(k===e.UNSIGNED_BYTE)J=e.R8UI;if(k===e.UNSIGNED_SHORT)J=e.R16UI;if(k===e.UNSIGNED_INT)J=e.R32UI;if(k===e.BYTE)J=e.R8I;if(k===e.SHORT)J=e.R16I;if(k===e.INT)J=e.R32I}if(M===e.RG){if(k===e.FLOAT)J=e.RG32F;if(k===e.HALF_FLOAT)J=e.RG16F;if(k===e.UNSIGNED_BYTE)J=e.RG8;if(k===e.UNSIGNED_SHORT&&ye)J=ye.RG16_EXT;if(k===e.SHORT&&ye)J=ye.RG16_SNORM_EXT}if(M===e.RG_INTEGER){if(k===e.UNSIGNED_BYTE)J=e.RG8UI;if(k===e.UNSIGNED_SHORT)J=e.RG16UI;if(k===e.UNSIGNED_INT)J=e.RG32UI;if(k===e.BYTE)J=e.RG8I;if(k===e.SHORT)J=e.RG16I;if(k===e.INT)J=e.RG32I}if(M===e.RGB_INTEGER){if(k===e.UNSIGNED_BYTE)J=e.RGB8UI;if(k===e.UNSIGNED_SHORT)J=e.RGB16UI;if(k===e.UNSIGNED_INT)J=e.RGB32UI;if(k===e.BYTE)J=e.RGB8I;if(k===e.SHORT)J=e.RGB16I;if(k===e.INT)J=e.RGB32I}if(M===e.RGBA_INTEGER){if(k===e.UNSIGNED_BYTE)J=e.RGBA8UI;if(k===e.UNSIGNED_SHORT)J=e.RGBA16UI;if(k===e.UNSIGNED_INT)J=e.RGBA32UI;if(k===e.BYTE)J=e.RGBA8I;if(k===e.SHORT)J=e.RGBA16I;if(k===e.INT)J=e.RGBA32I}if(M===e.RGB){if(k===e.UNSIGNED_SHORT&&ye)J=ye.RGB16_EXT;if(k===e.SHORT&&ye)J=ye.RGB16_SNORM_EXT;if(k===e.UNSIGNED_INT_5_9_9_9_REV)J=e.RGB9_E5;if(k===e.UNSIGNED_INT_10F_11F_11F_REV)J=e.R11F_G11F_B10F}if(M===e.RGBA){let ee=ge?ac:at.getTransfer(ie);if(k===e.FLOAT)J=e.RGBA32F;if(k===e.HALF_FLOAT)J=e.RGBA16F;if(k===e.UNSIGNED_BYTE)J=ee===vt?e.SRGB8_ALPHA8:e.RGBA8;if(k===e.UNSIGNED_SHORT&&ye)J=ye.RGBA16_EXT;if(k===e.SHORT&&ye)J=ye.RGBA16_SNORM_EXT;if(k===e.UNSIGNED_SHORT_4_4_4_4)J=e.RGBA4;if(k===e.UNSIGNED_SHORT_5_5_5_1)J=e.RGB5_A1}if(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)t.get("EXT_color_buffer_float");return J}function _(A,M){let k;if(A){if(M===null||M===wi||M===Xi)k=e.DEPTH24_STENCIL8;else if(M===wn)k=e.DEPTH32F_STENCIL8;else if(M===Lr)k=e.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===wi||M===Xi)k=e.DEPTH_COMPONENT24;else if(M===wn)k=e.DEPTH_COMPONENT32F;else if(M===Lr)k=e.DEPTH_COMPONENT16;return k}function v(A,M){if(S(A)===!0||A.isFramebufferTexture&&A.minFilter!==gn&&A.minFilter!==Tn)return Math.log2(Math.max(M.width,M.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return M.mipmaps.length;else return 1}function R(A){let M=new WeakRef(A);i.get(A).__ref=M,m.add(M),x.register(A,M,M)}function D(A){let M=i.get(A).__ref;if(M===void 0)return;m.delete(M),x.unregister(M)}function C(A){P(A.target)}function B(A){I(A.target)}function P(A){if(A.removeEventListener("dispose",C),D(A),V(A),A.isVideoTexture)h.delete(A);if(A.isHTMLTexture)d.delete(A)}function I(A){A.removeEventListener("dispose",B),D(A),K(A)}function G(){for(let A of m){let M=A.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)I(M);else P(M)}m.clear(),d.clear()}function V(A){let M=i.get(A);if(M.__webglInit===void 0)return;let k=A.source,ce=g.get(k);if(ce){let ie=ce[M.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)O(A);if(Object.keys(ce).length===0)g.delete(k)}i.remove(A)}function O(A){let M=i.get(A);e.deleteTexture(M.__webglTexture);let k=A.source,ce=g.get(k);delete ce[M.__cacheKey],a.memory.textures--}function K(A){let M=i.get(A);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A)P(k);if(A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let ge=0;ge<M.__webglFramebuffer[ie].length;ge++)e.deleteFramebuffer(M.__webglFramebuffer[ie][ge]);else e.deleteFramebuffer(M.__webglFramebuffer[ie]);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)e.deleteFramebuffer(M.__webglFramebuffer[ie]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)e.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)if(M.__webglColorRenderbuffer[ie])e.deleteRenderbuffer(M.__webglColorRenderbuffer[ie])}if(M.__webglDepthRenderbuffer)e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ce=A.textures;for(let ie=0,ge=ce.length;ie<ge;ie++){let ye=i.get(ce[ie]);if(ye.__webglTexture)e.deleteTexture(ye.__webglTexture),a.memory.textures--;i.remove(ce[ie])}i.remove(A)}let q=0;function H(){q=0}function te(){return q}function oe(A){q=A}function Y(){let A=q;if(A>=s.maxTextures)We("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return q+=1,A}function z(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function le(A,M){let k=i.get(A);if(A.isVideoTexture)ke(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let ce=A.image;if(ce===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{de(k,A,M);return}}else if(A.isExternalTexture)k.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+M)}function he(A,M){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){de(k,A,M);return}else if(A.isExternalTexture)k.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+M)}function fe(A,M){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){de(k,A,M);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+M)}function ue(A,M){let k=i.get(A);if(A.version>0&&k.__version!==A.version){me(k,A,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+M)}let Ve={[qu]:e.REPEAT,[ka]:e.CLAMP_TO_EDGE,[Yu]:e.MIRRORED_REPEAT},Ge={[gn]:e.NEAREST,[Wa]:e.NEAREST_MIPMAP_NEAREST,[Ml]:e.NEAREST_MIPMAP_LINEAR,[Tn]:e.LINEAR,[Zu]:e.LINEAR_MIPMAP_NEAREST,[Fs]:e.LINEAR_MIPMAP_LINEAR},De={[id]:e.NEVER,[cc]:e.ALWAYS,[sd]:e.LESS,[oc]:e.LEQUAL,[rd]:e.EQUAL,[lc]:e.GEQUAL,[ad]:e.GREATER,[od]:e.NOTEQUAL};function et(A,M){let{magFilter:k,minFilter:ce}=M;if(M.type===wn&&M.format!==qi&&M.format!==hi&&t.has("OES_texture_float_linear")===!1){if(k!==gn||ce!==gn&&ce!==Wa)En("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");k=gn,ce=ce!==gn&&ce!==Tn&&M.mipmaps.length>0?Wa:gn}if(e.texParameteri(A,e.TEXTURE_WRAP_S,Ve[M.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,Ve[M.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,Ve[M.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,Ge[k]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,Ge[ce]),M.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,De[M.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===gn)return;if(M.minFilter!==Ml&&M.minFilter!==Fs)return;if(M.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let ie=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ne(A,M){let k=!1;if(A.__webglInit===void 0)A.__webglInit=!0,M.addEventListener("dispose",C),R(M);let ce=M.source,ie=g.get(ce);if(ie===void 0)ie={},g.set(ce,ie);let ge=z(M);if(ge!==A.__cacheKey){if(ie[ge]===void 0)ie[ge]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,k=!0;ie[ge].usedTimes++;let ye=ie[A.__cacheKey];if(ye!==void 0){if(ie[A.__cacheKey].usedTimes--,ye.usedTimes===0)O(M)}A.__cacheKey=ge,A.__webglTexture=ie[ge].texture}return k}function se(A,M,k){return Math.floor(Math.floor(A/k)/M)}function j(A,M,k,ce){let ge=A.updateRanges;if(ge.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,k,ce,M.data);else{ge.sort((Be,L)=>Be.start-L.start);let ye=0;for(let Be=1;Be<ge.length;Be++){let L=ge[ye],Q=ge[Be],ae=L.start+L.count,pe=se(Q.start,M.width,4),be=se(L.start,M.width,4);if(Q.start<=ae+1&&pe===be&&se(Q.start+Q.count-1,M.width,4)===pe)L.count=Math.max(L.count,Q.start+Q.count-L.start);else++ye,ge[ye]=Q}ge.length=ye+1;let J=n.getParameter(e.UNPACK_ROW_LENGTH),ee=n.getParameter(e.UNPACK_SKIP_PIXELS),xe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let Be=0,L=ge.length;Be<L;Be++){let Q=ge[Be],ae=Math.floor(Q.start/4),pe=Math.ceil(Q.count/4),be=ae%M.width,Ae=Math.floor(ae/M.width),Ie=pe,_e=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,be),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ae),n.texSubImage2D(e.TEXTURE_2D,0,be,Ae,Ie,1,k,ce,M.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,J),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(e.UNPACK_SKIP_ROWS,xe)}}function de(A,M,k){let ce=e.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)ce=e.TEXTURE_2D_ARRAY;if(M.isData3DTexture)ce=e.TEXTURE_3D;let ie=ne(A,M),ge=M.source;n.bindTexture(ce,A.__webglTexture,e.TEXTURE0+k);let ye=i.get(ge);if(ge.version!==ye.__version||ie===!0){if(n.activeTexture(e.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let _e=at.getPrimaries(at.workingColorSpace),Qe=M.colorSpace===Zi?null:at.getPrimaries(M.colorSpace),Fe=M.colorSpace===Zi||_e===Qe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=E(M.image,!1,s.maxTextureSize);ee=Ze(M,ee);let xe=r.convert(M.format,M.colorSpace),Be=r.convert(M.type),L=w(M.internalFormat,xe,Be,M.normalized,M.colorSpace,M.isVideoTexture);et(ce,M);let Q,ae=M.mipmaps,pe=M.isVideoTexture!==!0,be=ye.__version===void 0||ie===!0,Ae=ge.dataReady,Ie=v(M,ee);if(M.isDepthTexture){if(L=_(M.format===hi,M.type),be)if(pe)n.texStorage2D(e.TEXTURE_2D,1,L,ee.width,ee.height);else n.texImage2D(e.TEXTURE_2D,0,L,ee.width,ee.height,0,xe,Be,null)}else if(M.isDataTexture)if(ae.length>0){if(pe&&be)n.texStorage2D(e.TEXTURE_2D,Ie,L,ae[0].width,ae[0].height);for(let _e=0,Qe=ae.length;_e<Qe;_e++)if(Q=ae[_e],pe){if(Ae)n.texSubImage2D(e.TEXTURE_2D,_e,0,0,Q.width,Q.height,xe,Be,Q.data)}else n.texImage2D(e.TEXTURE_2D,_e,L,Q.width,Q.height,0,xe,Be,Q.data);M.generateMipmaps=!1}else if(pe){if(be)n.texStorage2D(e.TEXTURE_2D,Ie,L,ee.width,ee.height);if(Ae)j(M,ee,xe,Be)}else n.texImage2D(e.TEXTURE_2D,0,L,ee.width,ee.height,0,xe,Be,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(pe&&be)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,L,ae[0].width,ae[0].height,ee.depth);for(let _e=0,Qe=ae.length;_e<Qe;_e++)if(Q=ae[_e],M.format!==ci)if(xe!==null)if(pe){if(Ae)if(M.layerUpdates.size>0){let Fe=Wc(Q.width,Q.height,M.format,M.type);for(let Ee of M.layerUpdates){let nt=Q.data.subarray(Ee*Fe/Q.data.BYTES_PER_ELEMENT,(Ee+1)*Fe/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,_e,0,0,Ee,Q.width,Q.height,1,xe,nt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,_e,0,0,0,Q.width,Q.height,ee.depth,xe,Q.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,_e,L,Q.width,Q.height,ee.depth,0,Q.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pe){if(Ae)n.texSubImage3D(e.TEXTURE_2D_ARRAY,_e,0,0,0,Q.width,Q.height,ee.depth,xe,Be,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,_e,L,Q.width,Q.height,ee.depth,0,xe,Be,Q.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(pe&&be)n.texStorage2D(e.TEXTURE_2D,Ie,L,ae[0].width,ae[0].height);for(let _e=0,Qe=ae.length;_e<Qe;_e++)if(Q=ae[_e],M.format!==ci)if(xe!==null)if(pe){if(Ae)n.compressedTexSubImage2D(e.TEXTURE_2D,_e,0,0,Q.width,Q.height,xe,Q.data)}else n.compressedTexImage2D(e.TEXTURE_2D,_e,L,Q.width,Q.height,0,Q.data);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pe){if(Ae)n.texSubImage2D(e.TEXTURE_2D,_e,0,0,Q.width,Q.height,xe,Be,Q.data)}else n.texImage2D(e.TEXTURE_2D,_e,L,Q.width,Q.height,0,xe,Be,Q.data)}else if(M.isDataArrayTexture)if(pe){if(be)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,L,ee.width,ee.height,ee.depth);if(Ae)if(M.layerUpdates.size>0){let _e=Wc(ee.width,ee.height,M.format,M.type);for(let Qe of M.layerUpdates){let Fe=ee.data.subarray(Qe*_e/ee.data.BYTES_PER_ELEMENT,(Qe+1)*_e/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Qe,ee.width,ee.height,1,xe,Be,Fe)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,Be,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,L,ee.width,ee.height,ee.depth,0,xe,Be,ee.data);else if(M.isData3DTexture)if(pe){if(be)n.texStorage3D(e.TEXTURE_3D,Ie,L,ee.width,ee.height,ee.depth);if(Ae)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,Be,ee.data)}else n.texImage3D(e.TEXTURE_3D,0,L,ee.width,ee.height,ee.depth,0,xe,Be,ee.data);else if(M.isFramebufferTexture){if(be)if(pe)n.texStorage2D(e.TEXTURE_2D,Ie,L,ee.width,ee.height);else{let _e=ee.width,Qe=ee.height;for(let Fe=0;Fe<Ie;Fe++)n.texImage2D(e.TEXTURE_2D,Fe,L,_e,Qe,0,xe,Be,null),_e>>=1,Qe>>=1}}else if(M.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let _e=e.canvas;if(_e.getAttribute("content")!=="drawable")_e.setAttribute("content","drawable");if(!ee.hasAttribute("drawable"))ee.setAttribute("drawable","");if(ee.parentNode!==_e){_e.appendChild(ee),d.add(M),_e.onpaint=(nt)=>{let Ot=nt.changedElements;for(let Sn of d)if(Ot.includes(Sn.image))Sn.needsUpdate=!0},_e.requestPaint();return}let Qe;try{Qe=_e.getElementImageDefaultSize(ee)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;_e.requestPaint();return}let Fe=Math.ceil(Qe.width),Ee=Math.ceil(Qe.height);if(Fe===0||Ee===0)return;if(be||A.__width!==Fe||A.__height!==Ee)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Fe,Ee,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=Fe,A.__height=Ee;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ee,{width:Fe,height:Ee}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ae.length>0){if(pe&&be){let _e=kt(ae[0]);n.texStorage2D(e.TEXTURE_2D,Ie,L,_e.width,_e.height)}for(let _e=0,Qe=ae.length;_e<Qe;_e++)if(Q=ae[_e],pe){if(Ae)n.texSubImage2D(e.TEXTURE_2D,_e,0,0,xe,Be,Q)}else n.texImage2D(e.TEXTURE_2D,_e,L,xe,Be,Q);M.generateMipmaps=!1}else if(pe){if(be){let _e=kt(ee);n.texStorage2D(e.TEXTURE_2D,Ie,L,_e.width,_e.height)}if(Ae)n.texSubImage2D(e.TEXTURE_2D,0,0,0,xe,Be,ee)}else n.texImage2D(e.TEXTURE_2D,0,L,xe,Be,ee);if(S(M)&&M.mipmapsAutoUpdate===!0)y(ce);if(ye.__version=ge.version,M.onUpdate)M.onUpdate(M)}A.__version=M.version}function me(A,M,k){if(M.image.length!==6)return;let ce=ne(A,M),ie=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+k);let ge=i.get(ie);if(ie.version!==ge.__version||ce===!0){n.activeTexture(e.TEXTURE0+k);let ye=at.getPrimaries(at.workingColorSpace),J=M.colorSpace===Zi?null:at.getPrimaries(M.colorSpace),ee=M.colorSpace===Zi||ye===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let xe=M.isCompressedTexture||M.image[0].isCompressedTexture,Be=M.image[0]&&M.image[0].isDataTexture,L=[];for(let Ee=0;Ee<6;Ee++){if(!xe&&!Be)L[Ee]=E(M.image[Ee],!0,s.maxCubemapSize);else L[Ee]=Be?M.image[Ee].image:M.image[Ee];L[Ee]=Ze(M,L[Ee])}let Q=L[0],ae=r.convert(M.format,M.colorSpace),pe=r.convert(M.type),be=w(M.internalFormat,ae,pe,M.normalized,M.colorSpace),Ae=M.isVideoTexture!==!0,Ie=ge.__version===void 0||ce===!0,_e=ie.dataReady,Qe=v(M,Q);et(e.TEXTURE_CUBE_MAP,M);let Fe;if(M.isDepthTexture){if(be=_(M.format===hi,M.type),Ie)if(Ae)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,be,Q.width,Q.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,Q.width,Q.height,0,ae,pe,null)}else if(xe){if(Ae&&Ie)n.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,be,Q.width,Q.height);for(let Ee=0;Ee<6;Ee++){Fe=L[Ee].mipmaps;for(let nt=0;nt<Fe.length;nt++){let Ot=Fe[nt];if(M.format!==ci)if(ae!==null)if(Ae){if(_e)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,Ot.width,Ot.height,ae,Ot.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,be,Ot.width,Ot.height,0,Ot.data);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ae){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,Ot.width,Ot.height,ae,pe,Ot.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,be,Ot.width,Ot.height,0,ae,pe,Ot.data)}}}else{if(Fe=M.mipmaps,Ae&&Ie){if(Fe.length>0)Qe++;let Ee=kt(L[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,be,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Be){if(Ae){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,L[Ee].width,L[Ee].height,ae,pe,L[Ee].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,L[Ee].width,L[Ee].height,0,ae,pe,L[Ee].data);for(let nt=0;nt<Fe.length;nt++){let Sn=Fe[nt].image[Ee].image;if(Ae){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,Sn.width,Sn.height,ae,pe,Sn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,be,Sn.width,Sn.height,0,ae,pe,Sn.data)}}else{if(Ae){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ae,pe,L[Ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,ae,pe,L[Ee]);for(let nt=0;nt<Fe.length;nt++){let Ot=Fe[nt];if(Ae){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,ae,pe,Ot.image[Ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,be,ae,pe,Ot.image[Ee])}}}if(S(M)&&M.mipmapsAutoUpdate===!0)y(e.TEXTURE_CUBE_MAP);if(ge.__version=ie.version,M.onUpdate)M.onUpdate(M)}A.__version=M.version}function Pe(A,M,k,ce,ie,ge){let ye=r.convert(k.format,k.colorSpace),J=r.convert(k.type),ee=w(k.internalFormat,ye,J,k.normalized,k.colorSpace),xe=i.get(M),Be=i.get(k);if(Be.__renderTarget=M,!xe.__hasExternalTextures){let L=Math.max(1,M.width>>ge),Q=Math.max(1,M.height>>ge);if(ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)n.texImage3D(ie,ge,ee,L,Q,M.depth,0,ye,J,null);else n.texImage2D(ie,ge,ee,L,Q,0,ye,J,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),_t(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,ie,Be.__webglTexture,0,ve(M));else if(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ce,ie,Be.__webglTexture,ge);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(A,M,k){if(e.bindRenderbuffer(e.RENDERBUFFER,A),M.depthBuffer){let ce=M.depthTexture,ie=ce&&ce.isDepthTexture?ce.type:null,ge=_(M.stencilBuffer,ie),ye=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(_t(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(M),ge,M.width,M.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(M),ge,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,ge,M.width,M.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,A)}else{let ce=M.textures;for(let ie=0;ie<ce.length;ie++){let ge=ce[ie],ye=r.convert(ge.format,ge.colorSpace),J=r.convert(ge.type),ee=w(ge.internalFormat,ye,J,ge.normalized,ge.colorSpace);if(_t(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(M),ee,M.width,M.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(M),ee,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,ee,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ye(A,M,k){let ce=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(M.depthTexture);ie.__renderTarget=M;let ge=ce?M.depthTexture.image[0]:M.depthTexture.image;if(!ie.__webglTexture||ge.width!==M.width||ge.height!==M.height)ge.width=M.width,ge.height=M.height,M.depthTexture.needsUpdate=!0;if(ce)ue(M.depthTexture,0);else le(M.depthTexture,0);let ye=ie.__webglTexture,J=ve(M),ee=ce?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,xe=M.depthTexture.format===hi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===qi)if(_t(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,ee,ye,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,xe,ee,ye,0);else if(M.depthTexture.format===hi)if(_t(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,ee,ye,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,xe,ee,ye,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(A){let M=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ce=A.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(ce){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ce.removeEventListener("dispose",ie)};ce.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=ce}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let ce=0;ce<6;ce++)Ye(M.__webglFramebuffer[ce],A,ce);else if(A.texture.mipmaps.length>0)Ye(M.__webglFramebuffer[0],A,0);else Ye(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]===void 0)M.__webglDepthbuffer[ce]=e.createRenderbuffer(),Ce(M.__webglDepthbuffer[ce],A,!1);else{let ie=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,ge)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Ce(M.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,ge)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ct(A,M,k){let ce=i.get(A);if(M!==void 0)Pe(ce.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(k!==void 0)$e(A)}function U(A){let M=A.texture,k=i.get(A),ce=i.get(M);A.addEventListener("dispose",B),R(A);let ie=A.textures,ge=A.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(!ye){if(ce.__webglTexture===void 0)ce.__webglTexture=e.createTexture();ce.__version=M.version,a.memory.textures++}if(ge){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let ee=0;ee<M.mipmaps.length;ee++)k.__webglFramebuffer[J][ee]=e.createFramebuffer()}else k.__webglFramebuffer[J]=e.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[J]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(ye)for(let J=0,ee=ie.length;J<ee;J++){let xe=i.get(ie[J]);if(xe.__webglTexture===void 0)xe.__webglTexture=e.createTexture(),a.memory.textures++}if(A.samples>0&&_t(A)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<ie.length;J++){let ee=ie[J];k.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let xe=r.convert(ee.format,ee.colorSpace),Be=r.convert(ee.type),L=w(ee.internalFormat,xe,Be,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),Q=ve(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,L,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,k.__webglColorRenderbuffer[J])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)k.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(k.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ge){n.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),et(e.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)Pe(k.__webglFramebuffer[J][ee],A,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else Pe(k.__webglFramebuffer[J],A,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);if(S(M))y(e.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}else if(ye){for(let J=0,ee=ie.length;J<ee;J++){let xe=ie[J],Be=i.get(xe),L=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)L=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(L,Be.__webglTexture),et(L,xe),Pe(k.__webglFramebuffer,A,xe,e.COLOR_ATTACHMENT0+J,L,0),S(xe))y(L)}n.unbindTexture()}else{let J=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)J=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(J,ce.__webglTexture),et(J,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)Pe(k.__webglFramebuffer[ee],A,M,e.COLOR_ATTACHMENT0,J,ee);else Pe(k.__webglFramebuffer,A,M,e.COLOR_ATTACHMENT0,J,0);if(S(M))y(J);else if(M.mipmaps.length>0)e.texParameteri(J,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)$e(A)}function Gt(A){let M=A.textures;for(let k=0,ce=M.length;k<ce;k++){let ie=M[k];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let ge=T(A),ye=i.get(ie).__webglTexture;n.bindTexture(ge,ye),y(ge),n.unbindTexture()}}}let Ke=[];function Nt(A){if(A.samples>0){if(_t(A)===!1){let{textures:M,width:k,height:ce}=A,ie=e.COLOR_BUFFER_BIT,ge=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=i.get(A),J=M.length>1;if(J)for(let xe=0;xe<M.length;xe++)n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(A.resolveDepthBuffer){if(A.depthBuffer)ie|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)ie|=e.STENCIL_BUFFER_BIT}if(J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);let Be=i.get(M[xe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Be,0)}if(e.blitFramebuffer(0,0,k,ce,0,0,k,ce,ie,e.NEAREST),l===!0){if(Ke.length=0,Ke.push(e.COLOR_ATTACHMENT0+xe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)Ke.push(ge);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ke)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let xe=0;xe<M.length;xe++){n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);let Be=i.get(M[xe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,Be,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function ve(A){return Math.min(s.maxSamples,A.samples)}function _t(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ke(A){let M=a.render.frame;if(h.get(A)!==M)h.set(A,M),A.update()}function Ze(A,M){let{colorSpace:k,format:ce,type:ie}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return M;if(k!==rc&&k!==Zi)if(at.getTransfer(k)===vt){if(ce!==ci||ie!==zn)We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else He("WebGLTextures: Unsupported texture color space:",k);return M}function kt(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.getTextureUnits=te,this.setTextureUnits=oe,this.setTexture2D=le,this.setTexture2DArray=he,this.setTexture3D=fe,this.setTextureCube=ue,this.rebindTextures=ct,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=_t,this.dispose=G}function ov(e,t){function n(i,s=Zi){let r,a=at.getTransfer(s);if(i===zn)return e.UNSIGNED_BYTE;if(i===bl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===El)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ku)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Qu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ju)return e.BYTE;if(i===$u)return e.SHORT;if(i===Lr)return e.UNSIGNED_SHORT;if(i===Sl)return e.INT;if(i===wi)return e.UNSIGNED_INT;if(i===wn)return e.FLOAT;if(i===Zt)return e.HALF_FLOAT;if(i===ju)return e.ALPHA;if(i===ed)return e.RGB;if(i===ci)return e.RGBA;if(i===qi)return e.DEPTH_COMPONENT;if(i===hi)return e.DEPTH_STENCIL;if(i===td)return e.RED;if(i===Tl)return e.RED_INTEGER;if(i===Yi)return e.RG;if(i===wl)return e.RG_INTEGER;if(i===Al)return e.RGBA_INTEGER;if(i===Va||i===Xa||i===qa||i===Ya)if(a===vt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Cl||i===Il||i===Pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Nl||i===Dl||i===Ul||i===Fl||i===Za||i===Ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ll||i===Nl)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ul)return r.COMPRESSED_R11_EAC;if(i===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Za)return r.COMPRESSED_RG11_EAC;if(i===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bl||i===zl||i===Hl||i===Gl||i===kl||i===Wl||i===Vl||i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===$l||i===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ql||i===jl||i===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ql)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===nc||i===Ja||i===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Xi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`;class lf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ao(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new xn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cf extends ui{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,g=null,m=typeof XRWebGLBinding<"u",x=new lf,p={},f=t.getContextAttributes(),E=null,S=null,y=[],T=[],w=new re,_=null,v=null,R=new fn;R.viewport=new bt;let D=new fn;D.viewport=new bt;let C=[R,D],B=new Hc,P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let z=y[Y];if(z===void 0)z=new Fr,y[Y]=z;return z.getTargetRaySpace()},this.getControllerGrip=function(Y){let z=y[Y];if(z===void 0)z=new Fr,y[Y]=z;return z.getGripSpace()},this.getHand=function(Y){let z=y[Y];if(z===void 0)z=new Fr,y[Y]=z;return z.getHandSpace()};function G(Y){let z=T.indexOf(Y.inputSource);if(z===-1)return;let le=y[z];if(le!==void 0)le.update(Y.inputSource,Y.frame,l||r),le.dispatchEvent({type:Y.type,data:Y.inputSource})}function V(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",O);for(let Y=0;Y<y.length;Y++){let z=T[Y];if(z===null)continue;T[Y]=null,y[Y].disconnect(z)}P=null,I=null,x.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(E),u=null,d=null,h=null,i=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(w.width,w.height,!1),v!==null){let Y=v.camera;Y.fov=v.fov,Y.zoom=v.zoom,Y.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){if(s=Y,n.isPresenting===!0)We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){if(a=Y,n.isPresenting===!0)We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&m)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",V),i.addEventListener("inputsourceschange",O),f.xrCompatible!==!0)await t.makeXRCompatible();if(_=e.getPixelRatio(),e.getSize(w),!(m&&("createProjectionLayer"in XRWebGLBinding.prototype))){let le={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new zt(u.framebufferWidth,u.framebufferHeight,{format:ci,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let le=null,he=null,fe=null;if(f.depth)fe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=f.stencil?hi:qi,he=f.stencil?Xi:wi;let ue={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(ue),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new zt(d.textureWidth,d.textureHeight,{format:ci,type:zn,depthTexture:new Ri(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(Y){for(let z=0;z<Y.removed.length;z++){let le=Y.removed[z],he=T.indexOf(le);if(he>=0)T[he]=null,y[he].disconnect(le)}for(let z=0;z<Y.added.length;z++){let le=Y.added[z],he=T.indexOf(le);if(he===-1){for(let ue=0;ue<y.length;ue++)if(ue>=T.length){T.push(le),he=ue;break}else if(T[ue]===null){T[ue]=le,he=ue;break}if(he===-1)break}let fe=y[he];if(fe)fe.connect(le)}}function K(Y,z){if(z===null)Y.matrixWorld.copy(Y.matrix);else Y.matrixWorld.multiplyMatrices(z.matrixWorld,Y.matrix);Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let{near:z,far:le}=Y;if(x.texture!==null){if(x.depthNear>0)z=x.depthNear;if(x.depthFar>0)le=x.depthFar}if(B.near=D.near=R.near=z,B.far=D.far=R.far=le,P!==B.near||I!==B.far)i.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,I=B.far;B.layers.mask=Y.layers.mask|6,R.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;let he=Y.parent,fe=B.cameras;K(B,he);for(let ue=0;ue<fe.length;ue++)K(fe[ue],he);if(B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),v===null&&Y.isPerspectiveCamera)v={camera:Y,fov:Y.fov,zoom:Y.zoom};q(Y,B,he)};function q(Y,z,le){if(le===null)Y.matrix.copy(z.matrixWorld);else Y.matrix.copy(le.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(z.matrixWorld);if(Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(z.projectionMatrix),Y.projectionMatrixInverse.copy(z.projectionMatrixInverse),Y.isPerspectiveCamera)Y.fov=Is*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1}this.getCamera=function(){return B},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(Y){if(o=Y,d!==null)d.fixedFoveation=Y;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=Y},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(B)},this.getCameraTexture=function(Y){return p[Y]};let H=null;function te(Y,z){if(c=z.getViewerPose(l||r),g=z,c!==null){let le=c.views;if(u!==null)e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S);let he=!1;if(le.length!==B.cameras.length)B.cameras.length=0,he=!0;for(let Ge=0;Ge<le.length;Ge++){let De=le[Ge],et=null;if(u!==null)et=u.getViewport(De);else{let se=h.getViewSubImage(d,De);if(et=se.viewport,Ge===0)e.setRenderTargetTextures(S,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(S)}let ne=C[Ge];if(ne===void 0)ne=new fn,ne.layers.enable(Ge),ne.viewport=new bt,C[Ge]=ne;if(ne.matrix.fromArray(De.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(De.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(et.x,et.y,et.width,et.height),Ge===0)B.matrix.copy(ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);if(he===!0)B.cameras.push(ne)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let Ge=h.getDepthInformation(le[0]);if(Ge&&Ge.isValid&&Ge.texture)x.init(Ge,i.renderState)}if(fe&&fe.includes("camera-access")&&m){e.state.unbindTexture(),h=n.getBinding();for(let Ge=0;Ge<le.length;Ge++){let De=le[Ge].camera;if(De){let et=p[De];if(!et)et=new ao,p[De]=et;let ne=h.getCameraImage(De);et.sourceTexture=ne}}}}for(let le=0;le<y.length;le++){let he=T[le],fe=y[le];if(he!==null&&fe!==void 0)fe.update(he,z,l||r)}if(H)H(Y,z);if(z.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:z});g=null}let oe=new Xd;oe.setAnimationLoop(te),this.setAnimationLoop=function(Y){H=Y},this.dispose=function(){}}}var hv=new ft,hf=new Je;hf.set(-1,0,0,0,1,0,0,0,1);function uv(e,t){function n(p,f){if(p.matrixAutoUpdate===!0)p.updateMatrix();f.value.copy(p.matrix)}function i(p,f){if(f.color.getRGB(p.fogColor.value,wc(e)),f.isFog)p.fogNear.value=f.near,p.fogFar.value=f.far;else if(f.isFogExp2)p.fogDensity.value=f.density}function s(p,f,E,S,y){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(p,f);else if(f.isMeshLambertMaterial){if(r(p,f),f.envMap)p.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(p,f),d(p,f);else if(f.isMeshPhongMaterial){if(r(p,f),h(p,f),f.envMap)p.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(p,f),u(p,f),f.isMeshPhysicalMaterial)g(p,f,y)}else if(f.isMeshMatcapMaterial)r(p,f),m(p,f);else if(f.isMeshDepthMaterial)r(p,f);else if(f.isMeshDistanceMaterial)r(p,f),x(p,f);else if(f.isMeshNormalMaterial)r(p,f);else if(f.isLineBasicMaterial){if(a(p,f),f.isLineDashedMaterial)o(p,f)}else if(f.isPointsMaterial)l(p,f,E,S);else if(f.isSpriteMaterial)c(p,f);else if(f.isShadowMaterial)p.color.value.copy(f.color),p.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(p,f){if(p.opacity.value=f.opacity,f.color)p.diffuse.value.copy(f.color);if(f.emissive)p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.bumpMap){if(p.bumpMap.value=f.bumpMap,n(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===sn)p.bumpScale.value*=-1}if(f.normalMap){if(p.normalMap.value=f.normalMap,n(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===sn)p.normalScale.value.negate()}if(f.displacementMap)p.displacementMap.value=f.displacementMap,n(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias;if(f.emissiveMap)p.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,p.emissiveMapTransform);if(f.specularMap)p.specularMap.value=f.specularMap,n(f.specularMap,p.specularMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest;let E=t.get(f),{envMap:S,envMapRotation:y}=E;if(S){if(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(hf);p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio}if(f.lightMap)p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,p.lightMapTransform);if(f.aoMap)p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,p.aoMapTransform)}function a(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map)p.map.value=f.map,n(f.map,p.mapTransform)}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,E,S){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*E,p.scale.value=S*0.5,f.map)p.map.value=f.map,n(f.map,p.uvTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function c(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,0.0001)}function d(p,f){if(f.gradientMap)p.gradientMap.value=f.gradientMap}function u(p,f){if(p.metalness.value=f.metalness,f.metalnessMap)p.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=f.roughness,f.roughnessMap)p.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,p.roughnessMapTransform);if(f.envMap)p.envMapIntensity.value=f.envMapIntensity}function g(p,f,E){if(p.ior.value=f.ior,f.diffuseRoughness>0){if(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(f.sheen>0){if(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)p.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,p.sheenColorMapTransform);if(f.sheenRoughnessMap)p.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)p.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,p.clearcoatMapTransform);if(f.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(p.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn)p.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)p.dispersion.value=f.dispersion;if(f.retroreflectivity>0)p.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)p.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,p.iridescenceMapTransform);if(f.iridescenceThicknessMap)p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(f.transmission>0){if(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap)p.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=f.thickness,f.thicknessMap)p.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)p.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap)p.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,p.specularColorMapTransform);if(f.specularIntensityMap)p.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,p.specularIntensityMapTransform)}function m(p,f){if(f.matcap)p.matcap.value=f.matcap}function x(p,f){let E=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dv(e,t,n,i){let s={},r={};function a(E,S){let y=S.program;i.uniformBlockBinding(E,y,s[E.id])}function o(E,S){let y=s[E.id];if(y===void 0)m(E),y=l(E),s[E.id]=y,E.addEventListener("dispose",p);let T=S.program;i.updateUBOMapping(E,T);let w=t.render.frame;if(r[E.id]!==w)c(E),r[E.id]=w}function l(E){let S=e.createBuffer(),{__size:y,usage:T}=E;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,y,T),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function c(E){let S=s[E.id],{uniforms:y,__cache:T}=E;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let w=0,_=y.length;w<_;w++){let v=y[w];if(Array.isArray(v))for(let R=0,D=v.length;R<D;R++)h(v[R],w,R,T);else h(v,w,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(E,S,y,T){if(u(E,S,y,T)===!0){let{__offset:w,value:_}=E;if(Array.isArray(_)){let v=0;for(let R=0;R<_.length;R++){let D=_[R],C=x(D,!0);d(D,E.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,E.__data)}}function d(E,S,y){if(typeof E==="number"||typeof E==="boolean")S[y]=E;else if(E.isMatrix3)S[y]=E.elements[0],S[y+1]=E.elements[1],S[y+2]=E.elements[2],S[y+3]=0,S[y+4]=E.elements[3],S[y+5]=E.elements[4],S[y+6]=E.elements[5],S[y+7]=0,S[y+8]=E.elements[6],S[y+9]=E.elements[7],S[y+10]=E.elements[8],S[y+11]=0;else if(ArrayBuffer.isView(E))S.set(E.subarray(0,S.length-y),y);else E.toArray(S,y)}function u(E,S,y,T){let w=E.value,_=S+"_"+y;if(Array.isArray(w)){if(T[_]===void 0)T[_]=[];let v=T[_],R=!1;for(let D=0;D<w.length;D++)if(g(w[D],v,D)===!0)R=!0;return R}return g(w,T,_)}function g(E,S,y){if(S[y]===void 0){if(typeof E==="number"||typeof E==="boolean")S[y]=E;else if(ArrayBuffer.isView(E))S[y]=E.slice();else S[y]=E.clone();return!0}else{let T=S[y];if(typeof E==="number"||typeof E==="boolean"){if(T!==E)return S[y]=E,!0}else if(ArrayBuffer.isView(E))return!0;else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function m(E){let S=E.uniforms,y=0,T=16;for(let _=0,v=S.length;_<v;_++){let R=Array.isArray(S[_])?S[_]:[S[_]];for(let D=0,C=R.length;D<C;D++){let B=R[D],P=Array.isArray(B.value)?B.value:[B.value],I=Array.isArray(S[_])||Array.isArray(B.value),G=y;for(let O=0,K=P.length;O<K;O++){let q=P[O],H=x(q,I),te=y%T,oe=te%H.boundary,Y=te+oe;if(y+=oe,Y!==0&&T-Y<H.storage)y+=T-Y;if(O===0)G=y;y+=H.storage}let V=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new V((y-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}let w=y%T;if(w>0)y+=T-w;return E.__size=y,E.__cache={},this}function x(E,S){let y={boundary:0,storage:0};if(typeof E==="number"||typeof E==="boolean")y.boundary=4,y.storage=4;else if(E.isVector2)y.boundary=8,y.storage=8;else if(E.isVector3||E.isColor)y.boundary=16,y.storage=12;else if(E.isVector4)y.boundary=16,y.storage=16;else if(E.isMatrix3)y.boundary=16,y.storage=48;else if(E.isMatrix4)y.boundary=16,y.storage=64;else if(E.isTexture)We("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(E))y.boundary=16,y.storage=E.byteLength;else We("WebGLRenderer: Unsupported uniform value type.",E);if(S===!0)y.boundary=16,y.storage=Math.ceil(y.storage/16)*16;return y}function p(E){let S=E.target;S.removeEventListener("dispose",p),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let E in s)e.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:f}}var fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function pv(){if(Jn===null)Jn=new no(fv,16,16,Yi,Zt),Jn.name="DFG_LUT",Jn.minFilter=Tn,Jn.magFilter=Tn,Jn.wrapS=ka,Jn.wrapT=ka,Jn.generateMipmaps=!1,Jn.needsUpdate=!0;return Jn}class Zc{constructor(e={}){let{canvas:t=ld(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=zn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let m=u,x=new Set([Al,wl,Tl]),p=new Set([zn,wi,Lr,Xi,bl,El]),f=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,T=null,w=[],_=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,C=null,B=null,P=null,I=null;this._outputColorSpace=Os;let G=0,V=0,O=null,K=-1,q=null,H=new bt,te=new bt,oe=null,Y=new Te(0),z=0,{width:le,height:he}=t,fe=1,ue=null,Ve=null,Ge=new bt(0,0,le,he),De=new bt(0,0,le,he),et=!1,ne=new Hi,se=new io,j=!1,de=!1,me=new ft,Pe=new N,Ce=new bt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function ct(){return O===null?fe:1}let U=n;function Gt(b,F){return t.getContext(b,F)}let Ke,Nt,ve,_t,ke,Ze,kt,A,M,k,ce,ie,ge,ye,J,ee,xe,Be,L,Q,ae,pe,be;try{let b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${du}`);if(t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),U===null){if(U=Gt("webgl2",b),U===null)if(Gt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(b){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),He("WebGLRenderer: "+b.message),b}function Ae(){if(Ke=new T_(U),Ke.init(),ae=new ov(U,Ke),Nt=new p_(U,Ke,e,ae),ve=new rv(U,Ke),Nt.reversedDepthBuffer&&d)ve.buffers.depth.setReversed(!0);B=U.createFramebuffer(),P=U.createFramebuffer(),I=U.createFramebuffer(),_t=new R_(U),ke=new Xx,Ze=new av(U,Ke,ve,ke,Nt,ae,_t),kt=new E_(R),A=new Am(U),pe=new d_(U,A),M=new w_(U,A,_t,pe),k=new I_(U,M,A,pe,_t),Be=new C_(U,Nt,Ze),J=new m_(ke),ce=new Vx(R,kt,Ke,Nt,pe,J),ie=new uv(R,ke),ge=new Yx,ye=new jx(Ke),xe=new u_(R,kt,ve,k,g,o),ee=new sv(R,k,Nt),be=new dv(U,_t,Nt,ve),L=new f_(U,Ke,_t),Q=new A_(U,Ke,_t),_t.programs=ce.programs,R.capabilities=Nt,R.extensions=Ke,R.properties=ke,R.renderLists=ge,R.shadowMap=ee,R.state=ve,R.info=_t}if(m!==zn)v=new L_(m,t.width,t.height,a,i,s);let Ie=new cf(R,U);this.xr=Ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=Ke.get("WEBGL_lose_context");if(b)b.loseContext()},this.forceContextRestore=function(){let b=Ke.get("WEBGL_lose_context");if(b)b.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(b){if(b===void 0||b===fe)return;fe=b,this.setSize(le,he,!1)},this.getSize=function(b){return b.set(le,he)},this.setSize=function(b,F,Z=!0){if(Ie.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}if(le=b,he=F,t.width=Math.floor(b*fe),t.height=Math.floor(F*fe),Z===!0)t.style.width=b+"px",t.style.height=F+"px";if(v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(le*fe,he*fe).floor()},this.setDrawingBufferSize=function(b,F,Z){if(le=b,he=F,fe=Z,t.width=Math.floor(b*Z),t.height=Math.floor(F*Z),v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,b,F)},this.setEffects=function(b){if(m===zn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(H)},this.getViewport=function(b){return b.copy(Ge)},this.setViewport=function(b,F,Z,W){if(b.isVector4)Ge.set(b.x,b.y,b.z,b.w);else Ge.set(b,F,Z,W);ve.viewport(H.copy(Ge).multiplyScalar(ct()).round())},this.getScissor=function(b){return b.copy(De)},this.setScissor=function(b,F,Z,W){if(b.isVector4)De.set(b.x,b.y,b.z,b.w);else De.set(b,F,Z,W);ve.scissor(te.copy(De).multiplyScalar(ct()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(b){ve.setScissorTest(et=b)},this.setOpaqueSort=function(b){ue=b},this.setTransparentSort=function(b){Ve=b},this.getClearColor=function(b){return b.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,Z=!0){let W=0;if(b){let X=!1;if(O!==null){let Me=O.texture.format;X=x.has(Me)}if(X){let Me=O.texture.type,Le=p.has(Me),Se=xe.getClearColor(),Re=xe.getClearAlpha(),{r:ze,g:Xe,b:ot}=Se;if(Le)f[0]=ze,f[1]=Xe,f[2]=ot,f[3]=Re,U.clearBufferuiv(U.COLOR,0,f);else E[0]=ze,E[1]=Xe,E[2]=ot,E[3]=Re,U.clearBufferiv(U.COLOR,0,E)}else W|=U.COLOR_BUFFER_BIT}if(F)W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Z)W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),C=b},this.dispose=function(){if(t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),v!==null)v.dispose();xe.dispose(),ge.dispose(),ye.dispose(),Ze.dispose(),ke.dispose(),kt.dispose(),k.dispose(),M.dispose(),pe.dispose(),be.dispose(),ce.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",gh),Ie.removeEventListener("sessionend",_h),Pi.stop()};function _e(b){b.preventDefault(),xr("WebGLRenderer: Context Lost."),D=!0}function Qe(){xr("WebGLRenderer: Context Restored."),D=!1;let b=_t.autoReset,F=ee.enabled,Z=ee.autoUpdate,W=ee.needsUpdate,X=ee.type;Ae(),_t.autoReset=b,ee.enabled=F,ee.autoUpdate=Z,ee.needsUpdate=W,ee.type=X}function Fe(b){He("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ee(b){let F=b.target;F.removeEventListener("dispose",Ee),nt(F)}function nt(b){Ot(b),ke.remove(b)}function Ot(b){let F=ke.get(b).programs;if(F!==void 0){if(F.forEach(function(Z){ce.releaseProgram(Z)}),b.isShaderMaterial||b.isNodeMaterial)ce.releaseShaderCache(b)}}this.renderBufferDirect=function(b,F,Z,W,X,Me){if(F===null)F=Ye;let Le=X.isMesh&&X.matrixWorld.determinantAffine()<0,Se=$f(b,F,Z,W,X);ve.setMaterial(W,Le);let Re=Z.index,ze=1;if(W.wireframe===!0){if(Re=M.getWireframeAttribute(Z),Re===void 0)return;ze=2}let Xe=Z.drawRange,ot=Z.attributes.position,Ue=Xe.start*ze,rt=(Xe.start+Xe.count)*ze;if(Me!==null)Ue=Math.max(Ue,Me.start*ze),rt=Math.min(rt,(Me.start+Me.count)*ze);if(Re!==null)Ue=Math.max(Ue,0),rt=Math.min(rt,Re.count);else if(ot!==void 0&&ot!==null)Ue=Math.max(Ue,0),rt=Math.min(rt,ot.count);let Pt=rt-Ue;if(Pt<0||Pt===1/0)return;pe.setup(X,W,Se,Z,Re);let St,Mt=L;if(Re!==null)St=A.get(Re),Mt=Q,Mt.setIndex(St);if(X.isMesh)if(W.wireframe===!0)ve.setLineWidth(W.wireframeLinewidth*ct()),Mt.setMode(U.LINES);else Mt.setMode(U.TRIANGLES);else if(X.isLine){let jt=W.linewidth;if(jt===void 0)jt=1;if(ve.setLineWidth(jt*ct()),X.isLineSegments)Mt.setMode(U.LINES);else if(X.isLineLoop)Mt.setMode(U.LINE_LOOP);else Mt.setMode(U.LINE_STRIP)}else if(X.isPoints)Mt.setMode(U.POINTS);else if(X.isSprite)Mt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(!Ke.get("WEBGL_multi_draw")){let{_multiDrawStarts:jt,_multiDrawCounts:Ne,_multiDrawCount:cn}=X,mt=Re?A.get(Re).bytesPerElement:1,Li=ke.get(W).currentProgram.getUniforms();for(let en=0;en<cn;en++)Li.setValue(U,"_gl_DrawID",en),Mt.render(jt[en]/mt,Ne[en])}else Mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)Mt.renderInstances(Ue,Pt,X.count);else if(Z.isInstancedBufferGeometry){let jt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ne=Math.min(Z.instanceCount,jt);Mt.renderInstances(Ue,Pt,Ne)}else Mt.render(Ue,Pt)};function Sn(b,F,Z,W){if(C!==null&&b.isNodeMaterial)C.setObject(W,b);if(j===!0)J.setState(b,Z,!1);if(b.transparent===!0&&b.side===gt&&b.forceSinglePass===!1)b.side=sn,b.needsUpdate=!0,nr(b,F,W),b.side=Ds,b.needsUpdate=!0,nr(b,F,W),b.side=gt;else nr(b,F,W)}this.compile=function(b,F,Z=null){if(Z===null)Z=b;if(C!==null)C.renderStart(b,F,Z);if(T=ye.get(Z),T.init(F),_.push(T),Z.traverseVisible(function(X){if(X.isLight&&X.layers.test(F.layers)){if(T.pushLight(X),X.castShadow)T.pushShadow(X)}}),b!==Z)b.traverseVisible(function(X){if(X.isLight&&X.layers.test(F.layers)){if(T.pushLight(X),X.castShadow)T.pushShadow(X)}});if(T.setupLights(),C!==null)C.updateLights(T.state.lightsArray);if(de=this.localClippingEnabled,j=J.init(this.clippingPlanes,de),j===!0)J.setGlobalState(this.clippingPlanes,F);if(C!==null)ee.render(T.state.shadowsArray,Z,F);let W=new Set;if(b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Me=X.material;if(Me)if(Array.isArray(Me))for(let Le=0;Le<Me.length;Le++){let Se=Me[Le];Sn(Se,Z,F,X),W.add(Se)}else Sn(Me,Z,F,X),W.add(Me)}),T=_.pop(),C!==null)C.renderEnd();return W},this.compileAsync=function(b,F,Z=null){let W=this.compile(b,F,Z);return new Promise((X)=>{function Me(){if(W.forEach(function(Le){let Re=ke.get(Le).currentProgram;if(Re===void 0||Re.isReady())W.delete(Le)}),W.size===0){X(b);return}setTimeout(Me,10)}if(Ke.get("KHR_parallel_shader_compile")!==null)Me();else setTimeout(Me,10)})};let zo=null;function Zf(b){if(zo)zo(b)}function gh(){Pi.stop()}function _h(){Pi.start()}let Pi=new Xd;if(Pi.setAnimationLoop(Zf),typeof self<"u")Pi.setContext(self);this.setAnimationLoop=function(b){zo=b,Ie.setAnimationLoop(b),b===null?Pi.stop():Pi.start()},Ie.addEventListener("sessionstart",gh),Ie.addEventListener("sessionend",_h),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(C!==null)C.renderStart(b,F);let Z=Ie.enabled===!0&&Ie.isPresenting===!0,W=v!==null&&(O===null||Z)&&v.begin(R,O);if(b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(Ie.enabled===!0&&Ie.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(Ie.cameraAutoUpdate===!0)Ie.updateCamera(F);F=Ie.getCamera()}if(b.isScene===!0)b.onBeforeRender(R,b,F,O);if(T=ye.get(b,_.length),T.init(F),T.state.textureUnits=Ze.getTextureUnits(),_.push(T),me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera)se.setFromArrayCamera(F);else ne.setFromProjectionMatrix(me,uc,F.reversedDepth);if(de=this.localClippingEnabled,j=J.init(this.clippingPlanes,de),y=ge.get(b,w.length),y.init(),w.push(y),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();if(Le!==null)Ho(Le,F,-1/0,R.sortObjects)}if(Ho(b,F,0,R.sortObjects),y.finish(),C!==null)C.updateLights(T.state.lightsArray);if(R.sortObjects===!0)y.sort(ue,Ve);if($e=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,$e)xe.addToRenderList(y,b);if(this.info.autoReset===!0)this.info.reset();if(j===!0)J.beginShadows();let X=T.state.shadowsArray;if(ee.render(X,b,F),j===!0)J.endShadows();if((W&&v.hasRenderPass())===!1){let Le=y.opaque,Se=y.transmissive;if(T.setupLights(),F.isArrayCamera){let Re=F.cameras;if(Se.length>0)for(let ze=0,Xe=Re.length;ze<Xe;ze++){let ot=Re[ze];vh(Le,Se,b,ot)}if($e)xe.render(b);for(let ze=0,Xe=Re.length;ze<Xe;ze++){let ot=Re[ze];xh(y,b,ot,ot.viewport)}}else{if(Se.length>0)vh(Le,Se,b,F);if($e)xe.render(b);xh(y,b,F)}}if(O!==null&&V===0)Ze.updateMultisampleRenderTarget(O),Ze.updateRenderTargetMipmap(O);if(W)v.end(R);if(b.isScene===!0)b.onAfterRender(R,b,F);if(pe.resetDefaultState(),K=-1,q=null,_.pop(),_.length>0){if(T=_[_.length-1],Ze.setTextureUnits(T.state.textureUnits),j===!0)J.setGlobalState(R.clippingPlanes,T.state.camera)}else T=null;if(w.pop(),w.length>0)y=w[w.length-1];else y=null;if(C!==null)C.renderEnd()};function Ho(b,F,Z,W){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD){if(b.autoUpdate===!0)b.update(F)}else if(b.isLight){if(T.pushLight(b),b.castShadow)T.pushShadow(b)}else if(b.isSprite){let Le=F.isArrayCamera?se:ne;if(!b.frustumCulled||b.intersectsFrustum(Le)){if(W)Ce.setFromMatrixPosition(b.matrixWorld).applyMatrix4(me);let Se=k.update(b),Re=b.material;if(Re.visible)y.push(b,Se,Re,Z,Ce.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let Le=F.isArrayCamera?se:ne;if(!b.frustumCulled||b.intersectsFrustum(Le)){let Se=k.update(b),Re=b.material;if(W){if(b.boundingSphere!==void 0){if(b.boundingSphere===null)b.computeBoundingSphere();Ce.copy(b.boundingSphere.center)}else{if(Se.boundingSphere===null)Se.computeBoundingSphere();Ce.copy(Se.boundingSphere.center)}Ce.applyMatrix4(b.matrixWorld).applyMatrix4(me)}if(Array.isArray(Re)){let ze=Se.groups;for(let Xe=0,ot=ze.length;Xe<ot;Xe++){let Ue=ze[Xe],rt=Re[Ue.materialIndex];if(rt&&rt.visible)y.push(b,Se,rt,Z,Ce.z,Ue,F)}}else if(Re.visible)y.push(b,Se,Re,Z,Ce.z,null,F)}}}let Me=b.children;for(let Le=0,Se=Me.length;Le<Se;Le++)Ho(Me[Le],F,Z,W)}function xh(b,F,Z,W){let{opaque:X,transmissive:Me,transparent:Le}=b;if(T.setupLightsView(Z),j===!0)J.setGlobalState(R.clippingPlanes,Z);if(W)ve.viewport(H.copy(W));if(X.length>0)aa(X,F,Z);if(Me.length>0)aa(Me,F,Z);if(Le.length>0)aa(Le,F,Z);ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function vh(b,F,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let Ue=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new zt(1,1,{generateMipmaps:!0,type:Ue?Zt:zn,minFilter:Fs,samples:Math.max(4,Nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Me=T.state.transmissionRenderTarget[W.id],Le=W.viewport||H;Me.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),Re=R.getActiveCubeFace(),ze=R.getActiveMipmapLevel();if(R.setRenderTarget(Me),R.getClearColor(Y),z=R.getClearAlpha(),z<1)R.setClearColor(16777215,0.5);if(R.clear(),$e)xe.render(Z);let Xe=R.toneMapping;R.toneMapping=Zn;let ot=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(T.setupLightsView(W),j===!0)J.setGlobalState(R.clippingPlanes,W);if(aa(b,Z,W),Ze.updateMultisampleRenderTarget(Me),Ze.updateRenderTargetMipmap(Me),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let rt=0,Pt=F.length;rt<Pt;rt++){let St=F[rt],{object:Mt,geometry:jt,material:Ne,group:cn}=St;if(Ne.side===gt&&Mt.layers.test(W.layers)){let mt=Ne.side;Ne.side=sn,Ne.needsUpdate=!0,yh(Mt,Z,W,jt,Ne,cn),Ne.side=mt,Ne.needsUpdate=!0,Ue=!0}}if(Ue===!0)Ze.updateMultisampleRenderTarget(Me),Ze.updateRenderTargetMipmap(Me)}if(R.setRenderTarget(Se,Re,ze),R.setClearColor(Y,z),ot!==void 0)W.viewport=ot;R.toneMapping=Xe}function aa(b,F,Z){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,Me=b.length;X<Me;X++){let Le=b[X],{object:Se,geometry:Re,group:ze}=Le,Xe=Le.material;if(Xe.allowOverride===!0&&W!==null)Xe=W;if(Se.layers.test(Z.layers))yh(Se,F,Z,Re,Xe,ze)}}function yh(b,F,Z,W,X,Me){if(C!==null&&X.isNodeMaterial)C.setObject(b,X);if(b.onBeforeRender(R,F,Z,W,X,Me),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(R,F,Z,W,b,Me),X.transparent===!0&&X.side===gt&&X.forceSinglePass===!1)X.side=sn,X.needsUpdate=!0,R.renderBufferDirect(Z,F,W,X,b,Me),X.side=Ds,X.needsUpdate=!0,R.renderBufferDirect(Z,F,W,X,b,Me),X.side=gt;else R.renderBufferDirect(Z,F,W,X,b,Me);b.onAfterRender(R,F,Z,W,X,Me)}function Mh(b){let F=0;for(let Z of b)if(Z.texture!==null)F++;return F}function nr(b,F,Z){if(F.isScene!==!0)F=Ye;let W=ke.get(b),X=T.state.lights,Me=T.state.shadowsArray,Le=X.state.version,Se=ce.getParameters(b,X.state,Me,F,Z,T.state.lightProbeGridArray),Re=ce.getProgramCacheKey(Se),ze=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Xe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;if(W.envMap=kt.get(b.envMap||W.environment,Xe),W.envMapRotation=W.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,ze===void 0)b.addEventListener("dispose",Ee),ze=new Map,W.programs=ze,W.programVariants=new Map;let ot=ze.get(Re);if(ot!==void 0){if(W.currentProgram===ot&&W.lightsStateVersion===Le)return bh(b,Se),ot}else{if(Se.uniforms=ce.getUniforms(b),C!==null&&b.isNodeMaterial)C.build(b,Z,Se);b.onBeforeCompile(Se,R),ot=ce.acquireProgram(Se,Re),ze.set(Re,ot),W.uniforms=Se.uniforms}let Ue=W.uniforms;if(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)Ue.clippingPlanes=J.uniform;if(bh(b,Se),W.needsLights=Qf(b),W.lightsStateVersion=Le,W.needsLights)Ue.ambientLightColor.value=X.state.ambient,Ue.sunLights.value=X.state.sun,Ue.sunLightShadows.value=X.state.sunShadow,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.sunShadowMatrix.value=X.state.sunShadowMatrix,Ue.sunShadowCascade.value=X.state.sunShadowCascade,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix;return W.numLightProbeGrids=Mh(T.state.lightProbeGridArray),W.currentProgram=ot,W.uniformsList=null,ot}function Jf(b,F,Z,W,X){let Me=ke.get(b),Le=Me.currentProgram.id+","+W+","+X,Se=Me.programVariants.get(Le);if(Se===void 0)Se=nr(b,F,Z),Me.programVariants.set(Le,Se);else Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=W,Me.toneMapping=X;return Se}function Sh(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=Jr.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function bh(b,F){let Z=ke.get(b);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function $f(b,F,Z,W,X){if(F.isScene!==!0)F=Ye;Ze.resetTextureUnits();let Me=F.fog,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,Se=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:at.workingColorSpace,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,ze=kt.get(W.envMap||Le,Re),Xe=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ot=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ue=!!Z.morphAttributes.position,rt=!!Z.morphAttributes.normal,Pt=!!Z.morphAttributes.color,St=Zn;if(W.toneMapped){if(O===null||O.isXRRenderTarget===!0)St=R.toneMapping}let Mt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,jt=Mt!==void 0?Mt.length:0,Ne=ke.get(W),cn=T.state.lights;if(j===!0){if(de===!0||b!==q){let Et=b===q&&W.id===K;J.setState(W,b,Et)}}let mt=!1,Li=!1;if(W.version===Ne.__version){if(Ne.needsLights&&Ne.lightsStateVersion!==cn.state.version)mt=!0;else if(X.isBatchedMesh&&Ne.batching===!1)mt=!0;else if(!X.isBatchedMesh&&Ne.batching===!0)mt=!0;else if(X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null)mt=!0;else if(X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null)mt=!0;else if(X.isInstancedMesh&&Ne.instancing===!1)mt=!0;else if(!X.isInstancedMesh&&Ne.instancing===!0)mt=!0;else if(X.isSkinnedMesh&&Ne.skinning===!1)mt=!0;else if(!X.isSkinnedMesh&&Ne.skinning===!0)mt=!0;else if(X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null)mt=!0;else if(X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null)mt=!0;else if(X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null)mt=!0;else if(X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null)mt=!0;else if(Ne.envMap!==ze)mt=!0;else if(W.fog===!0&&Ne.fog!==Me)mt=!0;else if(Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==J.numPlanes||Ne.numIntersection!==J.numIntersection))mt=!0;else if(Ne.vertexAlphas!==Xe)mt=!0;else if(Ne.vertexTangents!==ot)mt=!0;else if(Ne.morphTargets!==Ue)mt=!0;else if(Ne.morphNormals!==rt)mt=!0;else if(Ne.morphColors!==Pt)mt=!0;else if(Ne.morphTargetsCount!==jt)mt=!0;else if(Ne.numLightProbeGrids!==Mh(T.state.lightProbeGridArray))mt=!0;else if(Ne.outputColorSpace!==Se||Ne.toneMapping!==St)Li=!0}else mt=!0,Ne.__version=W.version;let en=Ne.currentProgram;if(mt===!0||Li===!0){if(en=Li===!0?Jf(W,F,X,Se,St):nr(W,F,X),C&&W.isNodeMaterial)C.onUpdateProgram(W,en,Ne)}let oa=!1,yi=!1,Ni=!1,ut=en.getUniforms(),Yt=Ne.uniforms;if(ve.useProgram(en.program))oa=!0,yi=!0,Ni=!0;if(W.id!==K)K=W.id,yi=!0;if(oa||q!==b){if(ve.buffers.depth.getReversed()&&b.reversedDepth!==!0)b._reversedDepth=!0,b.updateProjectionMatrix();ut.setValue(U,"projectionMatrix",b.projectionMatrix),ut.setValue(U,"viewMatrix",b.matrixWorldInverse);let Wt=ut.map.cameraPosition;if(Wt!==void 0)Wt.setValue(U,Pe.setFromMatrixPosition(b.matrixWorld));if(Nt.logarithmicDepthBuffer)ut.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)ut.setValue(U,"isOrthographic",b.isOrthographicCamera===!0);if(q!==b)q=b,yi=!0,Ni=!0}if(Ne.needsLights){if(cn.state.sunShadowMap.length>0)ut.setValue(U,"sunShadowMap",cn.state.sunShadowMap,Ze);if(cn.state.directionalShadowMap.length>0)ut.setValue(U,"directionalShadowMap",cn.state.directionalShadowMap,Ze);if(cn.state.spotShadowMap.length>0)ut.setValue(U,"spotShadowMap",cn.state.spotShadowMap,Ze);if(cn.state.pointShadowMap.length>0)ut.setValue(U,"pointShadowMap",cn.state.pointShadowMap,Ze)}if(X.isSkinnedMesh){ut.setOptional(U,X,"bindMatrix"),ut.setOptional(U,X,"bindMatrixInverse");let Et=X.skeleton;if(Et){if(Et.boneTexture===null)Et.computeBoneTexture();ut.setValue(U,"boneTexture",Et.boneTexture,Ze)}}if(X.isBatchedMesh){if(ut.setOptional(U,X,"batchingTexture"),ut.setValue(U,"batchingTexture",X._matricesTexture,Ze),ut.setOptional(U,X,"batchingIdTexture"),ut.setValue(U,"batchingIdTexture",X._indirectTexture,Ze),ut.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null)ut.setValue(U,"batchingColorTexture",X._colorsTexture,Ze)}let Dn=Z.morphAttributes;if(Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)Be.update(X,Z,en);if(yi||Ne.receiveShadow!==X.receiveShadow)Ne.receiveShadow=X.receiveShadow,ut.setValue(U,"receiveShadow",X.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null)Yt.envMapIntensity.value=F.environmentIntensity;if(Yt.dfgLUT!==void 0)Yt.dfgLUT.value=pv();if(yi){if(ut.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights)Kf(Yt,Ni);if(Me&&W.fog===!0)ie.refreshFogUniforms(Yt,Me);if(ie.refreshMaterialUniforms(Yt,W,fe,he,T.state.transmissionRenderTarget[b.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Et=S,Wt=0;for(let Wn of T.state.lightProbeGridArray){if(Wn.texture===null)continue;Et.textures[Wt]=Wn.texture,Et.min[Wt]=Wn.boundingBox.min,Et.max[Wt]=Wn.boundingBox.max,Et.resolution[Wt]=Wn.resolution,Et.intensity[Wt]=Wn.intensity,Wt++}for(let Wn in Et)Et[Wn].length=Wt;Yt.probesSH.value=Et.textures,Yt.probesMin.value=Et.min,Yt.probesMax.value=Et.max,Yt.probesResolution.value=Et.resolution,Yt.probesIntensity.value=Et.intensity}Jr.upload(U,Sh(Ne),Yt,Ze)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Jr.upload(U,Sh(Ne),Yt,Ze),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)ut.setValue(U,"center",X.center);if(ut.setValue(U,"modelViewMatrix",X.modelViewMatrix),ut.setValue(U,"normalMatrix",X.normalMatrix),ut.setValue(U,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Et=W.uniformsGroups;for(let Wt=0,Wn=Et.length;Wt<Wn;Wt++){let Th=Et[Wt];be.update(Th,en),be.bind(Th,en)}}return en}function Kf(b,F){b.ambientLightColor.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Qf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,F,Z){let W=ke.get(b);if(W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;ke.get(b.texture).__webglTexture=F,ke.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let Z=ke.get(b);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,Z=0){O=b,G=F,V=Z;let W=null,X=!1,Me=!1;if(b){let Se=ke.get(b);if(Se.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(U.FRAMEBUFFER,Se.__webglFramebuffer),H.copy(b.viewport),te.copy(b.scissor),oe=b.scissorTest,ve.viewport(H),ve.scissor(te),ve.setScissorTest(oe),K=-1;return}else if(Se.__webglFramebuffer===void 0)Ze.setupRenderTarget(b);else if(Se.__hasExternalTextures)Ze.rebindTextures(b,ke.get(b.texture).__webglTexture,ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Xe=b.depthTexture;if(Se.__boundDepthTexture!==Xe){if(Xe!==null&&ke.has(Xe)&&(b.width!==Xe.image.width||b.height!==Xe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(b)}}let Re=b.texture;if(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)Me=!0;let ze=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget){if(Array.isArray(ze[F]))W=ze[F][Z];else W=ze[F];X=!0}else if(b.samples>0&&Ze.useMultisampledRTT(b)===!1)W=ke.get(b).__webglMultisampledFramebuffer;else if(Array.isArray(ze))W=ze[Z];else W=ze;H.copy(b.viewport),te.copy(b.scissor),oe=b.scissorTest}else H.copy(Ge).multiplyScalar(fe).round(),te.copy(De).multiplyScalar(fe).round(),oe=et;if(Z!==0)W=B;if(ve.bindFramebuffer(U.FRAMEBUFFER,W))ve.drawBuffers(b,W);if(ve.viewport(H),ve.scissor(te),ve.setScissorTest(oe),X){let Se=ke.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,Z)}else if(Me){let Se=F;for(let Re=0;Re<b.textures.length;Re++){let ze=ke.get(b.textures[Re]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Re,ze.__webglTexture,Z,Se)}}else if(b!==null&&Z!==0){let Se=ke.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,Z)}K=-1};function Eh(b){let F=ke.get(b);if(F.__readFormat!==b.format||F.__readType!==b.type)F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=Nt.textureFormatReadable(b.format),F.__typeReadable=Nt.textureTypeReadable(b.type);return F}if(this.readRenderTargetPixels=function(b,F,Z,W,X,Me,Le,Se=0){if(!(b&&b.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0)Re=Re[Le];if(Array.isArray(Re))Re=Re[0];if(Re){let ze=ve.getBoundFramebuffer(U.READ_FRAMEBUFFER);ve.bindFramebuffer(U.READ_FRAMEBUFFER,Re);try{let Xe=b.textures[Se],{format:ot,type:Ue}=Xe;if(b.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+Se);let rt=Eh(Xe);if(rt.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(F>=0&&F<=b.width-W&&(Z>=0&&Z<=b.height-X))U.readPixels(F,Z,W,X,ae.convert(ot),ae.convert(Ue),Me)}finally{ve.bindFramebuffer(U.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(b,F,Z,W,X,Me,Le,Se=0){if(!(b&&b.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0)Re=Re[Le];if(Array.isArray(Re))Re=Re[0];if(Re)if(F>=0&&F<=b.width-W&&(Z>=0&&Z<=b.height-X)){let ze=ve.getBoundFramebuffer(U.READ_FRAMEBUFFER);ve.bindFramebuffer(U.READ_FRAMEBUFFER,Re);let Xe=b.textures[Se],{format:ot,type:Ue}=Xe;if(b.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+Se);let rt=Eh(Xe);if(rt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.bufferData(U.PIXEL_PACK_BUFFER,Me.byteLength,U.STREAM_READ),U.readPixels(F,Z,W,X,ae.convert(ot),ae.convert(Ue),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(U.READ_FRAMEBUFFER,ze);let St=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await hd(U,St,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Pt),U.deleteSync(St),Me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(b.image.width*W),Me=Math.floor(b.image.height*W),Le=F!==null?F.x:0,Se=F!==null?F.y:0;Ze.setTexture2D(b,0),ve.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Le,Se,X,Me),ve.unbindTexture()},this.copyTextureToTexture=function(b,F,Z=null,W=null,X=0,Me=0){let Le,Se,Re,ze,Xe,ot,Ue,rt,Pt,St=b.isCompressedTexture?b.mipmaps[Me]:b.image;if(Z!==null)Le=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,Xe=Z.min.y,ot=Z.isBox3?Z.min.z:0;else{let ut=Math.pow(2,-X);if(Le=Math.floor(b.width*ut),Se=Math.floor(b.height*ut),b.isDataArrayTexture)Re=St.depth;else if(b.isData3DTexture)Re=Math.floor(St.depth*ut);else Re=1;ze=0,Xe=0,ot=0}if(W!==null)Ue=W.x,rt=W.y,Pt=W.z;else Ue=0,rt=0,Pt=0;let Mt=ae.convert(F.format),jt=ae.convert(F.type),Ne;if(F.isData3DTexture)Ze.setTexture3D(F,0),Ne=U.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)Ze.setTexture2DArray(F,0),Ne=U.TEXTURE_2D_ARRAY;else Ze.setTexture2D(F,0),Ne=U.TEXTURE_2D;ve.activeTexture(U.TEXTURE0),ve.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),ve.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ve.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let cn=ve.getParameter(U.UNPACK_ROW_LENGTH),mt=ve.getParameter(U.UNPACK_IMAGE_HEIGHT),Li=ve.getParameter(U.UNPACK_SKIP_PIXELS),en=ve.getParameter(U.UNPACK_SKIP_ROWS),oa=ve.getParameter(U.UNPACK_SKIP_IMAGES);ve.pixelStorei(U.UNPACK_ROW_LENGTH,St.width),ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St.height),ve.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),ve.pixelStorei(U.UNPACK_SKIP_ROWS,Xe),ve.pixelStorei(U.UNPACK_SKIP_IMAGES,ot);let yi=b.isDataArrayTexture||b.isData3DTexture,Ni=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let ut=ke.get(b),Yt=ke.get(F),Dn=ke.get(ut.__renderTarget),Et=ke.get(Yt.__renderTarget);ve.bindFramebuffer(U.READ_FRAMEBUFFER,Dn.__webglFramebuffer),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Wt=0;Wt<Re;Wt++){if(yi)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.get(b).__webglTexture,X,ot+Wt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.get(F).__webglTexture,Me,Pt+Wt);U.blitFramebuffer(ze,Xe,ze+Le,Xe+Se,Ue,rt,Ue+Le,rt+Se,U.DEPTH_BUFFER_BIT,U.NEAREST)}ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||ke.has(b)){let ut=ke.get(b),Yt=ke.get(F);ve.bindFramebuffer(U.READ_FRAMEBUFFER,P),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,I);for(let Dn=0;Dn<Re;Dn++){if(yi)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.__webglTexture,X,ot+Dn);else U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ut.__webglTexture,X);if(Ni)U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.__webglTexture,Me,Pt+Dn);else U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yt.__webglTexture,Me);if(X!==0)U.blitFramebuffer(ze,Xe,ze+Le,Xe+Se,Ue,rt,Ue+Le,rt+Se,U.COLOR_BUFFER_BIT,U.NEAREST);else if(Ni)U.copyTexSubImage3D(Ne,Me,Ue,rt,Pt+Dn,ze,Xe,Le,Se);else U.copyTexSubImage2D(Ne,Me,Ue,rt,ze,Xe,Le,Se)}ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Ni)if(b.isDataTexture||b.isData3DTexture)U.texSubImage3D(Ne,Me,Ue,rt,Pt,Le,Se,Re,Mt,jt,St.data);else if(F.isCompressedArrayTexture)U.compressedTexSubImage3D(Ne,Me,Ue,rt,Pt,St.width,St.height,Re,Mt,St.data);else U.texSubImage3D(Ne,Me,Ue,rt,Pt,Le,Se,Re,Mt,jt,St);else if(b.isDataTexture)U.texSubImage2D(U.TEXTURE_2D,Me,Ue,rt,Le,Se,Mt,jt,St.data);else if(b.isCompressedTexture)U.compressedTexSubImage2D(U.TEXTURE_2D,Me,Ue,rt,St.width,St.height,Mt,St.data);else U.texSubImage2D(U.TEXTURE_2D,Me,Ue,rt,Le,Se,Mt,jt,St);if(ve.pixelStorei(U.UNPACK_ROW_LENGTH,cn),ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt),ve.pixelStorei(U.UNPACK_SKIP_PIXELS,Li),ve.pixelStorei(U.UNPACK_SKIP_ROWS,en),ve.pixelStorei(U.UNPACK_SKIP_IMAGES,oa),Me===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0)U.generateMipmap(Ne);ve.unbindTexture()},this.initRenderTarget=function(b){if(ke.get(b).__webglFramebuffer===void 0)Ze.setupRenderTarget(b)},this.initTexture=function(b){if(b.isCubeTexture)Ze.setTextureCube(b,0);else if(b.isData3DTexture)Ze.setTexture3D(b,0);else if(b.isDataArrayTexture||b.isCompressedArrayTexture)Ze.setTexture2DArray(b,0);else Ze.setTexture2D(b,0);ve.unbindTexture()},this.resetState=function(){G=0,V=0,O=null,ve.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return uc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}var Ys={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class In{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var mv=new Ws(-1,1,1,-1,0,1);class uf extends ht{constructor(){super();this.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Oe([0,2,0,0,2,0],2))}}var gv=new uf;class ns{constructor(e){this._mesh=new it(gv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,mv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Jc extends In{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof pt)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=gi.clone(e.uniforms),this.material=new pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new ns(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Eo extends In{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class $c extends In{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Kc{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new re);this._width=n.width,this._height=n.height,t=new zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jc(Ys),this.copyPass.material.blending=li,this.timer=new _o}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(Eo!==void 0){if(r instanceof Eo)n=!0;else if(r instanceof $c)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}var $r={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Qc extends In{constructor(){super();this.isOutputPass=!0,this.uniforms=gi.clone($r.uniforms),this.material=new Xr({name:$r.name,uniforms:this.uniforms,vertexShader:$r.vertexShader,fragmentShader:$r.fragmentShader}),this._fsQuad=new ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===vt)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===Er)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Tr)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===wr)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===Wi)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===Rr)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===Cr)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===Ar)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var df={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class is extends In{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(s,r,{type:Zt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let h=new zt(s,r,{type:Zt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new zt(s,r,{type:Zt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}let a=df;this.highPassUniforms=gi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new pt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new re(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gi.clone(Ys.uniforms),this.blendMaterial=new pt({uniforms:this.copyUniforms,vertexShader:Ys.vertexShader,fragmentShader:Ys.fragmentShader,premultipliedAlpha:!0,blending:Kt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new It,this._fsQuad=new ns(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new re(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=is.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=is.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,l=a+o;i.push((r*a+(r+1)*o)/l),s.push(l)}return new pt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new re(0.5,0.5)},direction:{value:new re(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}is.BlurDirectionX=new re(1,0);is.BlurDirectionY=new re(0,1);var _v=[[0,3,5,7,10],[0,2,3,7,8],[0,2,4,7,9]],xv=[[45,41,48,43],[40,43,38,36],[43,47,40,45]],Kn=(e)=>440*2**((e-69)/12);class jc{constructor(){this.muted=!1,this.engines=new Map,this.step=0,this.mode=0,this.intense=!1}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:0.5;let n=t.createDynamicsCompressor();this.master.connect(n).connect(t.destination),this.music=t.createGain(),this.music.gain.value=0.32,this.music.connect(this.master);let i=t.createBuffer(1,t.sampleRate,t.sampleRate),s=i.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.noise=i,this.nextAt=t.currentTime+0.1,setInterval(()=>this.sequence(),60)}toggle(){if(this.muted=!this.muted,this.start(),this.master)this.master.gain.value=this.muted?0:0.5;return this.muted}tone(e,t,n,i="square",s=0.2,r=this.ctx?.currentTime,a=this.master){if(!this.ctx)return;let o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=i,o.frequency.setValueAtTime(e,r),o.frequency.exponentialRampToValueAtTime(Math.max(20,t),r+n),l.gain.setValueAtTime(s,r),l.gain.exponentialRampToValueAtTime(0.0008,r+n),o.connect(l).connect(a),o.start(r),o.stop(r+n+0.02)}hiss(e,t,n,i=this.ctx?.currentTime,s="bandpass",r=this.master){if(!this.ctx)return;let a=this.ctx.createBufferSource(),o=this.ctx.createBiquadFilter(),l=this.ctx.createGain();a.buffer=this.noise,o.type=s,o.frequency.value=e,l.gain.setValueAtTime(n,i),l.gain.exponentialRampToValueAtTime(0.0008,i+t),a.connect(o).connect(l).connect(r),a.start(i,Math.random()*0.5,t+0.02)}sequence(){let e=this.ctx;if(e.state!=="running"){this.nextAt=e.currentTime+0.1;return}let t=60/(this.intense?138:104)/4;while(this.nextAt<e.currentTime+0.2){let n=this.step++,i=this.nextAt,s=Math.floor(n/16),r=this.music,a=xv[this.mode][s%4],o=_v[this.mode];if(n%4===0)this.tone(150,42,0.16,"sine",this.intense?0.9:0.4,i,r);if(n%8===4&&this.intense)this.hiss(1800,0.14,0.4,i,"bandpass",r);if(n%2)this.hiss(8000,0.04,0.14,i,"highpass",r);if([0,3,6,8,11,14].includes(n%16))this.tone(Kn(a-12),Kn(a-12),t*1.7,"sawtooth",0.24,i,r);let l=[0,2,4,1,3,5,2,4][(n+s*3)%8];if(n%16<12||s%2)this.tone(Kn(a+12+o[l%5]+(l>4?12:0)),Kn(a+12+o[l%5]),t*1.4,"triangle",0.28,i,r);this.nextAt+=t}}engine(e,t,n,i,s){if(!this.ctx)return;let r=this.engines.get(e);if(!r){if(!i)return;let l=this.ctx.createOscillator(),c=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter(),d=this.ctx.createGain();l.type="sawtooth",c.type="triangle",h.type="lowpass",d.gain.value=0,l.connect(h),c.connect(h),h.connect(d).connect(this.master),l.start(),c.start(),r={o:l,o2:c,f:h,g:d},this.engines.set(e,r)}let a=this.ctx.currentTime,o=58+t*3.1+(n?45:0);r.o.frequency.setTargetAtTime(o,a,0.08),r.o2.frequency.setTargetAtTime(o*1.505,a,0.08),r.f.frequency.setTargetAtTime(280+t*22+(n?900:0),a,0.1),r.g.gain.setTargetAtTime(i?0.07/Math.sqrt(s):0,a,0.1)}stopEngine(e){let t=this.engines.get(e);if(!t)return;t.o.stop(),t.o2.stop(),t.g.disconnect(),this.engines.delete(e)}event(e){if(!this.ctx)return;let t=this.ctx.currentTime;switch(e.t){case"spark":this.tone(700+e.v*130,1100+e.v*160,0.1,"triangle",0.22);break;case"boost":this.hiss(900,0.7,0.35),this.tone(180,720,0.45,"sawtooth",0.12);break;case"item":[0,4,9].forEach((n,i)=>this.tone(Kn(72+n),Kn(74+n),0.12,"square",0.1,t+i*0.05));break;case"hit":this.hiss(400,0.5,0.6),this.tone(500,60,0.6,"square",0.18);break;case"block":this.tone(1300,500,0.3,"sine",0.3);break;case"wave":this.tone(90,420,0.5,"sine",0.5),this.hiss(600,0.5,0.4);break;case"hook":this.tone(1500,260,0.3,"sawtooth",0.14);break;case"fall":this.tone(620,70,1.1,"triangle",0.28);break;case"land":this.tone(130,45,0.18,"sine",0.5);break;case"trick":this.tone(500,1500,0.25,"triangle",0.22);break;case"bump":this.hiss(260,0.13,0.4);break;case"trap":this.tone(320,160,0.2,"square",0.12);break;case"lap":[0,7,12].forEach((n,i)=>this.tone(Kn(69+n),Kn(69+n),0.2,"triangle",0.25,t+i*0.1));break;case"finish":[0,4,7,12,16].forEach((n,i)=>this.tone(Kn(64+n),Kn(64+n),0.35,"square",0.13,t+i*0.11));break;case"count":this.tone(e.v?440:880,e.v?440:880,e.v?0.2:0.6,"square",0.2);break}}}var ss=3500;class eh{constructor(e){this.pos=new Float32Array(ss*3),this.colr=new Float32Array(ss*4),this.size=new Float32Array(ss),this.vel=new Float32Array(ss*3),this.meta=new Float32Array(ss*4),this.next=0;let t=new ht;t.setAttribute("position",new Ct(this.pos,3).setUsage(Nr)),t.setAttribute("aColor",new Ct(this.colr,4).setUsage(Nr)),t.setAttribute("aSize",new Ct(this.size,1).setUsage(Nr)),this.points=new Bs(t,new pt({transparent:!0,depthWrite:!1,blending:Kt,uniforms:{scale:{value:600}},vertexShader:`attribute vec4 aColor; attribute float aSize; varying vec4 c; uniform float scale;
        void main(){ c = aColor; vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; gl_PointSize = min(aSize * scale / max(-m.z, .5), 160.); }`,fragmentShader:"varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., 0., d); gl_FragColor = vec4(c.rgb * (a * a + smoothstep(.35, 0., d)) * c.a, 1.); }"})),this.points.frustumCulled=!1,this.scene=e,e.add(this.points),this.rings=[],this.beams=new Map,this.trails=new Map,this.tmp=new Te}emit(e,t,n,i,s,r,a,o,l,c=0){let h=this.next;this.next=(h+1)%ss,this.pos.set([e,t,n],h*3),this.vel.set([i,s,r],h*3),this.tmp.set(a),this.colr.set([this.tmp.r*1.6,this.tmp.g*1.6,this.tmp.b*1.6,1],h*4),this.meta.set([o,o,c,l],h*4)}burst(e,t,n,i,{life:s=0.7,size:r=0.5,gravity:a=9,up:o=0.6}={}){for(let l=0;l<n;l++){let c=Math.random()*6.283,h=Math.random()*2-1,d=Math.sqrt(1-h*h),u=i*(0.4+Math.random()*0.6);this.emit(e.x,e.y+0.6,e.z,Math.cos(c)*d*u,(h*0.5+o)*u,Math.sin(c)*d*u,t,s*(0.5+Math.random()*0.5),r,a)}}shockwave(e,t,n=22){let i=new it(new Vr(0.82,1,64).rotateX(-Math.PI/2),new It({color:new Te(t).multiplyScalar(2.5),transparent:!0,blending:Kt,depthWrite:!1,side:gt}));i.position.set(e.x,e.y+0.8,e.z),this.scene.add(i),this.rings.push({m:i,t:0,radius:n})}beam(e,t,n,i){let s=this.beams.get(e);if(!s){let a=new lt(1,1,1,6,1,!0).rotateX(Math.PI/2);s=new it(a,new It({color:new Te("#7df9ff").multiplyScalar(2.6),transparent:!0,opacity:0.8,blending:Kt,depthWrite:!1})),this.beams.set(e,s),this.scene.add(s)}s.position.copy(t).add(n).multiplyScalar(0.5),s.lookAt(n);let r=0.08+Math.sin(i*40)*0.03;s.scale.set(r,r,t.distanceTo(n)),s.userData.seen=i}trail(e,t,n,i){let r=this.trails.get(e);if(!r){let c=new ht,h=[];c.setAttribute("position",new Ct(new Float32Array(312),3)),c.setAttribute("color",new Ct(new Float32Array(312),3));for(let u=0;u<2;u++)for(let g=0;g<25;g++){let m=(u*26+g)*2;h.push(m,m+1,m+2,m+1,m+3,m+2)}c.setIndex(h);let d=new it(c,new It({vertexColors:!0,transparent:!0,blending:Kt,depthWrite:!1,side:gt}));d.frustumCulled=!1,this.scene.add(d),r={m:d,hist:[[],[]]},this.trails.set(e,r)}let a=r.m.geometry.attributes.position,o=r.m.geometry.attributes.color,l=this.tmp.set(n);t.forEach((c,h)=>{let d=r.hist[h];if(d[0]&&Math.hypot(d[0].x-c.x,d[0].z-c.z)>12)d.length=0;d.unshift({x:c.x,y:c.y,z:c.z,a:i}),d.length=Math.min(d.length,26);for(let u=0;u<26;u++){let g=d[Math.min(u,d.length-1)],m=(h*26+u)*2,x=0.11*(1-u/26),p=u<d.length?g.a*(1-u/26)**2:0;a.setXYZ(m,g.x,g.y+x,g.z),a.setXYZ(m+1,g.x,g.y-x,g.z),o.setXYZ(m,l.r*p,l.g*p,l.b*p),o.setXYZ(m+1,l.r*p,l.g*p,l.b*p)}}),a.needsUpdate=o.needsUpdate=!0}dropTrail(e){let t=this.trails.get(e);if(!t)return;this.scene.remove(t.m),t.m.geometry.dispose(),t.m.material.dispose(),this.trails.delete(e)}update(e,t){let{pos:n,vel:i,meta:s,colr:r,size:a}=this;for(let o=0;o<ss;o++){let l=o*4,c=o*3;if(s[l]<=0){a[o]=0;continue}s[l]-=e;let h=Math.max(0,s[l]/s[l+1]);i[c+1]-=s[l+2]*e,n[c]+=i[c]*e,n[c+1]+=i[c+1]*e,n[c+2]+=i[c+2]*e,r[l+3]=h,a[o]=s[l+3]*(0.4+0.6*h)}for(let o of["position","aColor","aSize"])this.points.geometry.attributes[o].needsUpdate=!0;this.rings=this.rings.filter((o)=>{if(o.t+=e/0.55,o.t>=1)return this.scene.remove(o.m),o.m.geometry.dispose(),o.m.material.dispose(),!1;return o.m.scale.setScalar(1+o.radius*(1-(1-o.t)**2)),o.m.material.opacity=1-o.t,!0});for(let o of this.beams.values())o.visible=o.userData.seen===t}}var Kr=(e)=>`<svg viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">${e}</svg>`,ff={turbo:Kr('<path d="M24 4c8 7 10 16 7 25H17C14 20 16 11 24 4Z" fill="#ff7a3d" stroke="#ffd9c2"/><circle cx="24" cy="18" r="4" fill="#fff"/><path d="M18 35l-3 9M24 35v9M30 35l3 9" stroke="#ffd166"/>'),falle:Kr('<circle cx="24" cy="24" r="8" fill="#ff3d6e"/><path d="M24 5a19 19 0 0 1 17 11M43 28a19 19 0 0 1-13 14M20 43A19 19 0 0 1 6 29M8 14a19 19 0 0 1 8-7" stroke="#ff8fab"/>'),haken:Kr('<path d="M6 42 25 23" stroke="#7df9ff"/><path d="M22 14c8-7 18-3 19 6M34 26c-7 8-1 16-1 16M22 14l12 12" stroke="#d6fdff"/>'),welle:Kr('<circle cx="24" cy="24" r="4" fill="#c4b5fd"/><path d="M15 15a13 13 0 0 0 0 18M33 15a13 13 0 0 1 0 18" stroke="#c4b5fd"/><path d="M8 8a23 23 0 0 0 0 32M40 8a23 23 0 0 1 0 32" stroke="#8b5cf6"/>'),schild:Kr('<path d="M24 4 41 11v12c0 11-8 18-17 21C15 41 7 34 7 23V11Z" fill="#35f0a055" stroke="#8ff7cf"/><path d="m16 24 6 6 11-12" stroke="#fff"/>')},pf={turbo:"Turbo",falle:"Magnetfalle",haken:"Greifhaken",welle:"Schallwelle",schild:"Schild"};function rs(e){return Math.atan2(Math.sin(e),Math.cos(e))}function vv(e,t,n,i,s){return 0.5*(2*t+(n-e)*s+(2*e-5*t+4*n-i)*s*s+(3*t-e-3*n+i)*s*s*s)}function Qr(e,t,n){let i=e.length,s=e;for(let r=0;r<t;r++)s=s.map((a,o)=>{let l=0;for(let c=-n;c<=n;c++)l+=s[(o+c+i)%i];return l/(n*2+1)});return s}function yv(e){let t=e.points,n=[];for(let p=0;p<t.length;p++){let[f,E,S,y]=[-1,0,1,2].map((T)=>t[(p+T+t.length)%t.length]);for(let T=0;T<60;T++){let w=T/60;n.push([0,1,2].map((_)=>vv(f[_],E[_],S[_],y[_],w)))}}let i=[0];for(let p=0;p<n.length;p++){let f=n[p],E=n[(p+1)%n.length];i.push(i[p]+Math.hypot(E[0]-f[0],E[2]-f[2]))}let s=i[n.length],r=Math.round(s/3),a=[],o=[],l=[];for(let p=0,f=0;p<r;p++){let E=p/r*s;while(i[f+1]<E)f++;let S=(E-i[f])/(i[f+1]-i[f]),y=n[f],T=n[(f+1)%n.length];a.push(y[0]+(T[0]-y[0])*S),o.push(y[1]+(T[1]-y[1])*S),l.push(y[2]+(T[2]-y[2])*S)}a=Qr(a,3,3),o=Qr(o,3,5),l=Qr(l,3,3);let c=0;for(let p=0;p<r;p++)c+=Math.hypot(a[(p+1)%r]-a[p],l[(p+1)%r]-l[p]);let h=c/r,d=a.map((p,f)=>{let E=(f-1+r)%r,S=(f+1)%r;return Math.atan2(a[S]-a[E],l[S]-l[E])}),u=Qr(d.map((p,f)=>rs(d[(f+1)%r]-d[(f-1+r)%r])/(2*h)),1,2),g=Qr(u.map((p)=>Math.max(-0.3,Math.min(0.3,p*9))),2,4),m=(p,f)=>p.map((E)=>Number(E.toFixed(f))),x=e.jumps.map(({at:p,gap:f})=>[p*c,p*c+f]);return{id:e.id,name:e.name,theme:e.theme,length:c,step:h,halfWidth:e.halfWidth,edge:e.halfWidth+3,x:m(a,3),y:m(o,3),z:m(l,3),h:m(d,5),k:m(u,5),bank:m(g,4),gaps:x,open:e.open.map(([p,f])=>[p*c,f*c]),pads:[...e.jumps.map(({at:p})=>({kind:"jump",s:p*c-5,d:0,w:e.halfWidth+3})),...e.boosts.map(({at:p,d:f})=>({kind:"boost",s:p*c,d:f,w:2.6}))],sparks:e.sparks.flatMap(({at:p,d:f,n:E,dd:S=0})=>Array.from({length:E},(y,T)=>({s:(p*c+T*6)%c,d:f+S*T})))}}function To(e,t){return e.find(([n,i])=>t>=n&&t<=i)}function yt(e,t,n=0){let i=e.x.length,s=(t%e.length+e.length)%e.length/e.step%i,r=Math.floor(s),a=(r+1)%i,o=s-r,l=(h)=>h[r]+(h[a]-h[r])*o,c=e.h[r]+rs(e.h[a]-e.h[r])*o;return{x:l(e.x)-Math.cos(c)*n,y:l(e.y)+l(e.bank)*n,z:l(e.z)+Math.sin(c)*n,h:c,k:l(e.k),bank:l(e.bank),slope:(e.y[a]-e.y[r])/e.step}}var wo=[{id:"daemmerinseln",name:"Dämmerinseln",theme:"daemmerung",halfWidth:9,points:[[0,0,0],[0,0,80],[2,3,160],[45,8,228],[118,12,232],[165,13,180],[165,11,105],[212,8,52],[285,6,45],[330,5,-15],[308,6,-92],[232,11,-125],[158,15,-112],[92,11,-158],[28,4,-172],[-4,0,-120],[0,0,-60]],jumps:[{at:0.345,gap:17},{at:0.695,gap:17}],open:[[0.325,0.38],[0.675,0.73]],boosts:[{at:0.09,d:4},{at:0.47,d:-4},{at:0.63,d:3},{at:0.93,d:0}],sparks:[{at:0.05,d:-5,n:5},{at:0.13,d:0,n:5,dd:1},{at:0.24,d:4,n:5},{at:0.39,d:-4,n:5,dd:2},{at:0.52,d:5,n:5},{at:0.58,d:-5,n:5},{at:0.79,d:0,n:5},{at:0.87,d:-4,n:5,dd:2}]},{id:"neonhafen",name:"Neonhafen",theme:"neon",halfWidth:9,points:[[0,0,0],[0,0,85],[32,0,160],[105,3,180],[165,9,138],[165,14,62],[105,16,18],[30,16,18],[-45,16,18],[-120,13,22],[-185,9,-20],[-190,5,-95],[-135,2,-150],[-60,0,-162],[-6,0,-120],[0,0,-60]],jumps:[{at:0.52,gap:18}],open:[[0.49,0.56]],boosts:[{at:0.05,d:-4},{at:0.2,d:4},{at:0.43,d:0},{at:0.8,d:4}],sparks:[{at:0.03,d:5,n:5},{at:0.13,d:-4,n:5,dd:2},{at:0.26,d:0,n:5},{at:0.36,d:5,n:5},{at:0.47,d:-5,n:5,dd:1},{at:0.65,d:4,n:5},{at:0.76,d:-5,n:5},{at:0.92,d:0,n:5}]},{id:"polarpass",name:"Polarlicht-Pass",theme:"polar",halfWidth:8.5,points:[[0,0,0],[0,4,85],[-38,12,155],[-115,22,168],[-172,29,118],[-240,31,92],[-305,27,128],[-372,19,98],[-378,11,18],[-315,8,-42],[-232,12,-38],[-172,11,-92],[-165,5,-170],[-92,1,-212],[-18,0,-175],[0,0,-90]],jumps:[{at:0.245,gap:17},{at:0.49,gap:16}],open:[[0.22,0.28],[0.465,0.53]],boosts:[{at:0.06,d:3},{at:0.18,d:-3},{at:0.42,d:3},{at:0.56,d:-4},{at:0.9,d:0}],sparks:[{at:0.03,d:-5,n:5},{at:0.12,d:0,n:5,dd:1},{at:0.2,d:-4,n:5},{at:0.36,d:4,n:5,dd:-2},{at:0.44,d:-5,n:5},{at:0.6,d:4,n:5},{at:0.73,d:0,n:5},{at:0.84,d:-4,n:5,dd:2}]},{id:"herbstwald",name:"Herbstwald",theme:"wald",halfWidth:8,points:[[0,0,0],[0,1,90],[-22,5,170],[-82,12,215],[-152,18,195],[-192,22,132],[-252,26,92],[-325,25,108],[-385,19,62],[-378,13,-20],[-310,9,-62],[-232,9,-38],[-168,7,-68],[-150,4,-138],[-92,1,-190],[-26,0,-165],[0,0,-90]],jumps:[{at:0.445,gap:0}],open:[],boosts:[{at:0.07,d:-3},{at:0.27,d:3},{at:0.6,d:0},{at:0.91,d:3}],sparks:[{at:0.03,d:4,n:5},{at:0.12,d:-4,n:5,dd:2},{at:0.21,d:4,n:5},{at:0.33,d:0,n:5},{at:0.4,d:-4,n:5},{at:0.52,d:4,n:5,dd:-2},{at:0.67,d:-4,n:5},{at:0.76,d:0,n:5,dd:1},{at:0.86,d:-4,n:5}]},{id:"glutschlucht",name:"Glutschlucht",theme:"schlucht",halfWidth:8.5,points:[[0,0,0],[0,0,100],[28,2,180],[100,6,216],[176,11,188],[214,15,116],[282,19,84],[352,20,118],[424,17,96],[440,12,18],[386,8,-42],[304,8,-40],[236,9,-84],[222,7,-160],[150,3,-206],[66,0,-186],[10,0,-112]],jumps:[{at:0.415,gap:0}],open:[],boosts:[{at:0.06,d:3},{at:0.29,d:-3},{at:0.56,d:3},{at:0.72,d:-3},{at:0.94,d:0}],sparks:[{at:0.03,d:-4,n:5},{at:0.11,d:4,n:5,dd:-2},{at:0.2,d:-4,n:5},{at:0.33,d:0,n:5},{at:0.47,d:5,n:5},{at:0.6,d:-4,n:5,dd:2},{at:0.68,d:4,n:5},{at:0.8,d:0,n:5},{at:0.88,d:4,n:5,dd:-2}]},{id:"perlengrund",name:"Perlengrund",theme:"riff",halfWidth:9,points:[[0,0,0],[0,2,90],[-34,7,164],[-108,11,190],[-176,9,152],[-190,5,76],[-248,2,28],[-324,4,44],[-392,10,8],[-398,16,-72],[-340,19,-126],[-262,17,-112],[-196,13,-150],[-122,7,-196],[-46,2,-172],[-4,0,-96]],jumps:[{at:0.335,gap:17},{at:0.76,gap:17}],open:[[0.31,0.37],[0.735,0.8]],boosts:[{at:0.05,d:0},{at:0.21,d:4},{at:0.45,d:-4},{at:0.61,d:3},{at:0.92,d:-3}],sparks:[{at:0.08,d:4,n:5},{at:0.15,d:-5,n:5},{at:0.26,d:0,n:5,dd:1},{at:0.41,d:4,n:5},{at:0.5,d:-4,n:5,dd:2},{at:0.57,d:5,n:5},{at:0.68,d:-5,n:5},{at:0.85,d:0,n:5},{at:0.95,d:5,n:5}]},{id:"aschekrater",name:"Aschekrater",theme:"krater",halfWidth:9,points:[[0,0,0],[0,0,95],[38,3,172],[120,9,196],[192,16,156],[206,22,74],[150,26,18],[70,28,24],[-14,28,32],[-98,27,40],[-170,22,6],[-204,15,-66],[-172,9,-140],[-98,4,-178],[-30,0,-148],[-2,0,-76]],jumps:[{at:0.215,gap:16},{at:0.765,gap:17}],open:[[0.19,0.25],[0.74,0.8]],boosts:[{at:0.05,d:-4},{at:0.16,d:3},{at:0.47,d:0},{at:0.62,d:-4},{at:0.93,d:4}],sparks:[{at:0.03,d:5,n:5},{at:0.12,d:-4,n:5,dd:2},{at:0.29,d:4,n:5},{at:0.36,d:-5,n:5},{at:0.44,d:4,n:5,dd:-2},{at:0.54,d:-4,n:5},{at:0.67,d:4,n:5},{at:0.84,d:0,n:5},{at:0.9,d:-5,n:5}]}].map(yv);var Mv=["#22d3ee","#f97316","#a3e635","#f43f5e","#eab308","#c084fc","#3b82f6","#f9a8d4","#10b981","#e2e8f0"],th=30,h1=Mv.length;var Sv=[{pace:[0.5,0.58,0.62],drift:!1,items:"none",wait:1,front:!1},{pace:[0.6,0.68,0.74],drift:!1,items:"harmless",wait:3,front:!1},{pace:[0.7,0.78,0.85],drift:!1,items:"harmless",wait:2,front:!1},{pace:[0.78,0.87,0.95],drift:!0,items:"all",wait:2,front:!0},{pace:[0.86,0.95,1.04],drift:!0,items:"all",wait:1,front:!0},{pace:[0.94,1,1.08],drift:!0,items:"all",wait:0.5,front:!0}],nh=["Kinderleicht","Sehr leicht","Leicht","Mittel","Schwer","Extrem"];var u1=Sv[4],bv=2,d1=1/(th*bv);var f1=6*th;var p1=30*th;var dn=(e)=>document.getElementById(e),Qn=(e,t)=>{let n=document.createElement("div");return n.className=e,t?.append(n),n},_i=(e,t)=>{if(e.textContent!==t)e.textContent=t},mf=(e)=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,"0")}`;function gf(e){if(e<=1)return[1,1];if(e===2)return[2,1];if(e<=4)return[2,2];if(e<=6)return[3,2];if(e<=9)return[3,3];return[4,3]}class ih{constructor(){this.views=[],this.signature=""}layout(e,t,n){let i=e.map((s)=>`${s.mode}:${s.id}`).join()+t+n;if(i===this.signature)return;this.signature=i,dn("views").replaceChildren(),this.views=e.map((s,r)=>{let a=Qn(`view${e.length>1?" split":""}${s.mode==="chase"?"":" cam"}`,dn("views"));if(Object.assign(a.style,{left:`${r%t/t*100}%`,top:`${Math.floor(r/t)/n*100}%`,width:`${100/t}%`,height:`${100/n}%`}),s.mode!=="chase")return{tag:s.mode==="watch"?Qn("tag",a):null};let o={box:a,note:Qn("note",a),who:Qn("who",a),lap:Qn("lap",a),place:Qn("place",a),speed:Qn("speed",a),mod:Qn("module",a)};o.cells=Qn("cells",o.mod);for(let c=0;c<5;c++)o.cells.append(document.createElement("b"));o.slot=Qn("slot",o.mod),o.mini=Object.assign(document.createElement("canvas"),{className:"mini",width:360,height:360}),a.append(o.mini);let l=document.createElement("i");return o.whoText=document.createElement("span"),o.who.append(l,o.whoText),o.swatch=l,o.lapText=document.createTextNode(""),o.lapTime=document.createElement("small"),o.lap.append(o.lapText,o.lapTime),o.placeText=document.createTextNode(""),o.placeOf=document.createElement("small"),o.place.append(o.placeText,o.placeOf),o})}update(e,t,n,i){let s=this.views[e];if(!s||!t)return;if(!s.box){if(s.tag)_i(s.tag,`Live: ${t.name}`);return}_i(s.whoText,t.name),s.swatch.style.background=t.color;let r=`${t.place}.`;if(s.placeText.data!==r)s.placeText.data=r;_i(s.placeOf,`/ ${n.karts.length}`),s.place.style.color=["#ffd166","#e6ecff","#ffb08a"][t.place-1]??"#fff";let a=t.fin===null?`Runde ${t.lap}/${n.laps}`:"ZIEL!";if(s.lapText.data!==a)s.lapText.data=a;_i(s.lapTime,mf(t.fin??n.time));let o=`${Math.round(Math.abs(t.v)*4.2)} km/h`;if(_i(s.speed,o),[...s.cells.children].forEach((l,c)=>l.classList.toggle("on",c<t.sparks||Boolean(t.item))),s.item!==t.item)s.item=t.item,s.slot.innerHTML=t.item?ff[t.item]:"",s.slot.classList.toggle("full",Boolean(t.item));if(i&&!s.note.classList.contains("show"))this.note(e,"Falsche Richtung!","#ff5c7a")}note(e,t,n="#ffd166"){let i=this.views[e]?.note;if(!i)return;i.textContent=t,i.style.color=n,i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),i.onanimationend=()=>i.classList.remove("show")}center(e){let t=document.createElement("span");t.textContent=e,dn("center").replaceChildren(t),t.onanimationend=()=>t.remove()}setTrack(e){let[i,s,r,a]=[Math.min(...e.x),Math.max(...e.x),Math.min(...e.z),Math.max(...e.z)],o=308/Math.max(s-i,a-r);this.proj=(l,c)=>[180-(l-(i+s)/2)*o,180-(c-(r+a)/2)*o],this.track=e}map(e){let t=this.views.filter((r)=>r.mini);if(!t.length)return;let n=(this.mapSource??=Object.assign(document.createElement("canvas"),{width:360,height:360})).getContext("2d");n.clearRect(0,0,360,360),n.beginPath(),this.track.x.forEach((r,a)=>n.lineTo(...this.proj(r,this.track.z[a]))),n.closePath(),n.lineJoin="round",n.lineWidth=17,n.strokeStyle="#0c0a1ad0",n.stroke(),n.lineWidth=8,n.strokeStyle="#ffffffcc",n.stroke();let[i,s]=this.proj(this.track.x[0],this.track.z[0]);n.fillStyle="#ff7a3d",n.fillRect(i-12,s-3,24,6);for(let r of[...e].sort((a,o)=>Number(o.bot)-Number(a.bot))){let[a,o]=this.proj(r.x,r.z);n.beginPath(),n.arc(a,o,r.bot?8:12,0,7),n.fillStyle=r.color,n.fill(),n.lineWidth=3,n.strokeStyle=r.bot?"#0c0a1a":"#fff",n.stroke()}for(let r of t){let a=r.mini.getContext("2d");a.clearRect(0,0,360,360),a.drawImage(this.mapSource,0,0)}}panels(e,t,n){let i=e.phase==="lobby",s=e.phase==="finished",r=e.karts.filter((o)=>!o.bot);dn("lobby").hidden=!i,dn("result").hidden=!s,dn("join").hidden=!i&&!s,document.body.classList.toggle("race",!i&&!s);let a=JSON.stringify([e.phase,e.track,e.bots,e.round,e.karts.map((o)=>[o.id,o.name,o.color,s&&o.points,s&&o.fin])]);if(a===this.panelSig)return;if(this.panelSig=a,i)dn("tracks").replaceChildren(...t.map((o,l)=>{let c=document.createElement("button");return c.type="button",c.textContent=o.name,c.className=l===e.track?"on":"",c.onclick=()=>n({type:"track",index:l}),c})),_i(dn("bots"),`Bots: ${nh[e.bots]}`),dn("bots").onclick=()=>n({type:"bots",level:(e.bots+1)%nh.length}),dn("players").replaceChildren(...r.map((o)=>{let l=document.createElement("li");return l.textContent=o.name,l.style.borderColor=o.color,l})),dn("start").disabled=!r.length,_i(dn("start"),r.length?"START":"QR-Code mit dem Handy scannen");if(s){let o=[...e.karts].sort((l,c)=>l.place-c.place);_i(dn("resultTitle"),`${o[0].name} gewinnt!`),_i(dn("next"),`WEITER: ${t[(e.track+1)%t.length].name}`),dn("resultRows").replaceChildren(...o.map((l)=>{let c=document.createElement("tr");c.className=l.bot?"":"me";let h=[`${l.place}.`,l.name,l.fin===null?"–":mf(l.fin),String(l.points)].map((u)=>{let g=document.createElement("td");return g.textContent=u,g}),d=document.createElement("i");return d.style.background=l.color,h[1].prepend(d),c.append(...h),c}))}}}var jr=new N;function Pn(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;jr.copy(t),jr[i]=0,jr.normalize();let c=0.5*a/(a+o),h=1-jr.angleTo(e)/l;if(Math.sign(jr[n])===1)return h*c;else return o/(a+o)+c+c*(1-h)}class Zs extends st{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new N,l=new N,c=new N(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,m=new N,x=0.5/r;for(let p=0,f=0;p<h.length;p+=3,f+=2)switch(o.fromArray(h,p),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[p+0]=c.x*Math.sign(o.x)+l.x*s,h[p+1]=c.y*Math.sign(o.y)+l.y*s,h[p+2]=c.z*Math.sign(o.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:m.set(1,0,0),u[f+0]=Pn(m,l,"z","y",s,n),u[f+1]=1-Pn(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),u[f+0]=1-Pn(m,l,"z","y",s,n),u[f+1]=1-Pn(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),u[f+0]=1-Pn(m,l,"x","z",s,e),u[f+1]=Pn(m,l,"z","x",s,n);break;case 3:m.set(0,-1,0),u[f+0]=1-Pn(m,l,"x","z",s,e),u[f+1]=1-Pn(m,l,"z","x",s,n);break;case 4:m.set(0,0,1),u[f+0]=1-Pn(m,l,"x","y",s,e),u[f+1]=1-Pn(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),u[f+0]=Pn(m,l,"x","y",s,e),u[f+1]=1-Pn(m,l,"y","x",s,t);break}}static fromJSON(e){return new Zs(e.width,e.height,e.depth,e.segments,e.radius)}}function Ht(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new ht;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let d=e[h],u=0,g=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;if(r[m]===void 0)r[m]=[];r[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==e[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;if(a[m]===void 0)a[m]=[];a[m].push(d.morphAttributes[m]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(n)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(n){let h=0,d=[];for(let u=0;u<e.length;++u){let g=e[u].index;for(let m=0;m<g.count;++m)d.push(g.getX(m)+h);h+=e[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=_f(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let g=[];for(let x=0;x<a[h].length;++x)g.push(a[h][x][u]);let m=_f(g);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function _f(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0)t=h.array.constructor;if(t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?wn:h.gpuType;if(s===-1)s=d;if(s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new Ct(a,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let d=l/n;for(let u=0,g=h.count;u<g;u++)for(let m=0;m<n;m++){let x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(h.array,l);l+=h.count*n}if(s!==void 0)o.gpuType=s;return o}var Ev=new Float64Array(1),S1=new Int32Array(Ev.buffer);function vf(e,t=3.4,n=26){let i=[],s=[];for(let[a,o,l,c]of e)for(let h=0;h<n;h++){let d=h/n*Math.PI*2,u=Math.cos(d),g=Math.sin(d),m=(x)=>Math.sign(x)*Math.abs(x)**(2/t);i.push(m(u)*o,(l+c)/2+m(g)*(c-l)/2,a)}for(let a=0;a<e.length-1;a++)for(let o=0;o<n;o++){let l=a*n+o,c=a*n+(o+1)%n;s.push(l,c,l+n,c,c+n,l+n)}for(let[a,o]of[[0,!0],[e.length-1,!1]]){let[l,,c,h]=e[a],d=i.length/3;i.push(0,(c+h)/2,l);for(let u=0;u<n;u++){let g=a*n+u,m=a*n+(u+1)%n;s.push(...o?[d,m,g]:[d,g,m])}}let r=new ht;return r.setAttribute("position",new Oe(i,3)),r.setIndex(s),r.computeVertexNormals(),r}var Tv=vf([[-2.2,0.72,0.42,0.8],[-2.08,0.9,0.3,0.93],[-1.4,1,0.24,0.96],[-0.6,0.93,0.2,0.84],[0.3,0.9,0.2,0.8],[1,0.97,0.21,0.83],[1.6,0.95,0.23,0.72],[2.1,0.8,0.27,0.56],[2.34,0.55,0.32,0.46]]),xf=vf([[-1.95,0.08,0.8,0.86],[-1.5,0.22,0.78,1.06],[-1.05,0.27,0.76,1.22],[-0.92,0.22,0.78,1.16]],2.2,14),wv=new Tt(1,18,12).scale(0.24,0.42,0.66),Av=new lt(0.4,0.4,0.3,26).rotateZ(Math.PI/2),Rv=new lt(0.27,0.24,0.32,20).rotateZ(Math.PI/2),Cv=new st(0.34,0.5,0.055),Iv=new lt(0.98,1.08,0.46,24,1,!0,-0.72,1.44).translate(0,0,-0.86);function yf(e,{paint:t,DARK:n,CHROME:i,lit:s,std:r,glow:a,mesh:o,bake:l}){let c=r("#15161a",{roughness:0.9});e.add(o(Tv,t),o(xf,t,-0.42),o(xf,t,0.42)),e.add(o(new lt(0.68,0.6,0.16,24).scale(1,1,0.92),n,0,0.8,-0.28));for(let d of[-1,1]){for(let u of[1.38,-1.4])e.add(o(wv,t,d*0.88,0.52,u));e.add(o(new st(0.07,0.24,0.1),a("#fff3d0",2.6),d*0.68,0.5,2.18)),e.add(o(new st(0.62,0.035,0.42),n,d*0.55,0.2,2.2)),e.add(o(new st(0.07,0.3,0.08),a("#ff2436",2.2),d*0.74,0.66,-2.16)),e.add(o(new st(0.05,0.3,0.3),n,d*0.6,1.02,-1.98),o(new st(0.1,0.12,0.16),t,d*1.05,0.98,0.42)),e.add(o(new lt(0.095,0.095,0.2,14).rotateX(Math.PI/2),i,d*0.3,0.4,-2.2)),e.add(o(new st(0.05,0.05,1.5),s,d*0.93,0.32,0))}e.add(o(new st(1.72,0.045,0.36),n,0,1.18,-2.02),o(new st(0.9,0.16,0.05),n,0,0.37,2.33)),e.add(o(new st(1.2,0.2,0.08),n,0,0.42,-2.18)),l(e);let h=o(Iv,new yn({color:"#cfe8f2",roughness:0.05,transparent:!0,opacity:0.3,clearcoat:1,side:gt,depthWrite:!1}),0,1,0.42);return h.rotation.x=-0.42,e.add(h),[[-1,1.38],[1,1.38],[-1,-1.4],[1,-1.4]].map(([d,u])=>{let g=new Rt,m=new Rt;m.add(o(Av,c),o(Rv,n));for(let x=0;x<3;x++){let p=o(Cv,i);p.rotation.x=x*Math.PI/3,m.add(p)}return l(m),g.add(m),g.position.set(d*0.95,0.4,u),e.add(g),{steer:g,spin:m,front:u>0}})}var Js=5,ea=Hn.smoothstep,Ao=Hn.lerp,Pv=(e,t)=>Math.sin(e*0.013+1.3)*Math.cos(t*0.011)*9+Math.sin(e*0.031+t*0.024)*4+Math.sin(t*0.057-e*0.043)*1.6,Lv={drop:0.55,wild:(e,t,n,i)=>e+Pv(n,i)*ea(t,22,90)+ea(t,60,230)*26,blend:[6,28]};function Nv(e,t,n,i){let s=1/0,r=0,a=0,o=0;for(let f=0;f<e.x.length;f+=2){let E=(e.x[f]-t)**2+(e.z[f]-n)**2;if(E<s)s=E,r=f;let S=1/(E*E+1);a+=e.y[f]*S,o+=S}let l=Math.sqrt(s),c=e.h[r],h=t-e.x[r],d=n-e.z[r],u=h*Math.sin(c)+d*Math.cos(c),g=-h*Math.cos(c)+d*Math.sin(c),x=yt(e,r*e.step+Hn.clamp(u,-6,6),Hn.clamp(g,-e.edge-5,e.edge+5)).y-i.drop-ea(l,e.edge+1,e.edge+8)*0.8,p=i.wild(a/o,l,t,n);return{y:Ao(x,p,ea(l,e.edge+i.blend[0],e.edge+i.blend[1])),dist:l}}function qt(e,t,n){if(e.index)e=e.toNonIndexed();e.deleteAttribute("uv");let i=new Te(t),s=e.attributes.position,r=[];for(let a=0;a<s.count;a++){let o=n?n(s.getX(a),s.getY(a),s.getZ(a)):1;r.push(i.r*o,i.g*o,i.b*o)}return e.setAttribute("color",new Oe(r,3)),e}function Mf(e){let t=[qt(new lt(0.16,0.36,5,6).translate(0,2.5,0),"#4a3728")],n=6;for(let s=0;s<6;s++){let r=s*2.4+e,a=s?1.45:0,o=5+(s*1.7+e)%3.1,l=1.55+(s*0.77+e)%0.75,c=new an(l,1),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=h.getX(d),g=h.getY(d),m=h.getZ(d),x=1+Math.sin(u*5+e)*Math.cos(m*4+g*6)*0.17;h.setXYZ(d,u*x,g*x*0.85,m*x)}t.push(qt(c.translate(Math.sin(r)*a,o,Math.cos(r)*a),"#ffffff",(d,u)=>0.5+0.5*ea(u,3.4,8.6)))}let i=Ht(t);return i.computeVertexNormals(),i}function Dv(){let e=[qt(new lt(0.14,0.34,3,6).translate(0,1.5,0),"#4b382b")];for(let n=0;n<6;n++){let i=2.35-n*0.36,s=new un(i,2.6,9,1),r=s.attributes.position;for(let a=0;a<r.count;a++)if(r.getY(a)<0){let o=Math.atan2(r.getX(a),r.getZ(a)),l=0.86+0.2*Math.sin(o*4.5+n*2);r.setXYZ(a,r.getX(a)*l,r.getY(a)-0.3*l,r.getZ(a)*l)}e.push(qt(s.translate(0,3+n*1.5,0),"#ffffff",(a,o,l)=>0.45+0.55*Math.min(1,Math.hypot(a,l)/i)))}let t=Ht(e);return t.computeVertexNormals(),t}function Uv(){let e=[],t=[];for(let i=0;i<6;i++){let s=i*1.05,a=Math.sin(s*3)*0.22,o=Math.cos(s*2)*0.22,l=Math.cos(s)*0.07,c=Math.sin(s)*0.07,h=0.55+i%3*0.2;e.push(a-l,0,o-c,a+l,0,o+c,a+Math.sin(s)*0.28,h,o+Math.cos(s)*0.28),t.push(0.45,0.45,0.45,0.45,0.45,0.45,1.15,1.15,1.15)}let n=new ht;return n.setAttribute("position",new Oe(e,3)),n.setAttribute("normal",new Oe(e.map((i,s)=>s%3===1?1:0),3)),n.setAttribute("color",new Oe(t,3)),n}function Fv(){let e=[],t=(i,s,r,a,o)=>e.push(qt(new lt(0.24,0.24,i,7).rotateZ(Math.PI/2).rotateY(o?Math.PI/2:0).translate(s,r,a),"#8a5a3a"));for(let i=0;i<7;i++){let s=0.25+i*0.45;t(7.4,0,s,2.6),t(7.4,0,s,-2.6),t(5.8,3.4,s+0.22,0,1),t(5.8,-3.4,s+0.22,0,1)}let n=new lt(3.1,3.1,6.7,3,1).rotateX(Math.PI/2).rotateY(Math.PI/2).scale(1,0.62,1).translate(0,4.15,0);e.push(qt(n,"#7a4e34"));for(let i of[-1,1])e.push(qt(new st(8.6,0.22,4.5).rotateX(i*0.72).translate(0,4.75,i*1.65),"#4c5a4a"));return e.push(qt(new st(0.9,3,0.9).translate(2,5.9,-0.9),"#77706c")),e.push(qt(new st(1.3,2.3,0.2).translate(-1.4,1.2,2.85),"#3f2a1e")),Ht(e)}function Ro({scene:e,track:t,bounds:n,clock:i,shape:s,color:r,roughness:a=1}){let[o,l,c,h]=n,u=o-240,g=c-240,m=Math.ceil((l-o+480)/Js),x=Math.ceil((h-c+480)/Js),p=new Float32Array((m+1)*(x+1)),f=new Float32Array(p.length),E=new Float32Array(p.length*3),S=[];for(let v=0;v<=x;v++)for(let R=0;R<=m;R++){let D=v*(m+1)+R,C=u+R*Js,B=g+v*Js,P=Nv(t,C,B,s);if(p[D]=P.y,f[D]=P.dist,E.set([C,P.y,B],D*3),R<m&&v<x)S.push(D,D+m+1,D+1,D+1,D+m+1,D+m+2)}let y=new ht;y.setAttribute("position",new Ct(E,3)),y.setIndex(S),y.computeVertexNormals();let T=new dt({color:"#ffffff",roughness:a});T.onBeforeCompile=(v)=>{v.uniforms.time=i,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW, vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position; vUp = normal;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vW, vUp; uniform float time;
      float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
      float f2(vec2 p){ return n2(p) * .5 + n2(p * 2.1 + 7.) * .3 + n2(p * 4.7 + 3.) * .2; }`).replace("#include <color_fragment>",`${r}
        diffuseColor.rgb = c;`)};let w=new it(y,T);return w.receiveShadow=!0,e.add(w),(v,R)=>{let D=(v-u)/Js,C=(R-g)/Js,B=Math.floor(D),P=Math.floor(C);if(B<0||P<0||B>=m||P>=x)return null;let I=P*(m+1)+B,G=D-B,V=C-P;return{y:Ao(Ao(p[I],p[I+1],G),Ao(p[I+m+1],p[I+m+2],G),V),dist:f[I]}}}function Sf({scene:e,track:t,rnd:n,clock:i,shadows:s,scatter:r,bounds:a,updates:o,theme:l}){let[c,h,d,u]=a,g=Ro({scene:e,track:t,bounds:a,clock:i,shape:Lv,color:`
        vec2 q = vW.xz; float patch1 = f2(q * .06), fine = f2(q * 1.3);
        vec3 grass = mix(vec3(.10, .15, .035), vec3(.24, .25, .06), fine);
        vec3 litter = mix(vec3(.26, .10, .025), vec3(.50, .25, .05), f2(q * 2.3 + 5.));
        vec3 c = mix(grass, litter, smoothstep(.42, .62, patch1 + (fine - .5) * .3));
        vec2 cell = floor(q * 3.2); float leaf = step(.86, h2(cell)) * smoothstep(.42, .3, length(fract(q * 3.2) - .5)) * smoothstep(.5, .1, fwidth(q.x) * 3.);
        c = mix(c, mix(vec3(.75, .22, .03), vec3(.85, .55, .08), h2(cell + 3.)), leaf * .85);`}),m=(C)=>[c-C+n()*(h-c+C*2),d-C+n()*(u-d+C*2)],x=[],p=[];for(let C=0;C<500&&x.length<6;C++){let[B,P]=m(10),I=g(B,P);if(I.dist<t.edge+13||I.dist>t.edge+26||x.some((O)=>Math.hypot(O.x-B,O.z-P)<90))continue;let G=t.x.map((O,K)=>[(O-B)**2+(t.z[K]-P)**2,K]).sort((O,K)=>O[0]-K[0])[0][1],V=Math.atan2(t.x[G]-B,t.z[G]-P);x.push({x:B,y:I.y-0.5,z:P,r:V,s:1.15}),p.push({x:B+Math.sin(V)*3.3+Math.cos(V)*1.5,y:I.y+1.7,z:P+Math.cos(V)*3.3-Math.sin(V)*1.5,r:V})}let f=new dt({vertexColors:!0,roughness:0.9,flatShading:!0});r(e,Fv(),f,x,s),r(e,new st(1.4,1,0.1),new It({color:new Te("#ffc36b").multiplyScalar(1.8)}),p,!1);let E=[],S=[],y=[],T=[],w=[],_=["#d9541e","#e8962a","#c23b1c","#e6b93a","#a9842b","#7f8a35"],v=["#2f5a38","#274c33","#3d6637"],R=(C)=>C[Math.floor(n()*C.length)];for(let C=0;C<14000&&E.length+S.length+y.length<1500;C++){let[B,P]=m(170),I=g(B,P);if(!I||I.dist<t.edge+4.5)continue;if(I.dist>48&&n()<0.86)continue;if(x.some((O)=>Math.hypot(O.x-B,O.z-P)<10))continue;let G=Math.sin(B*0.021)+Math.cos(P*0.027),V={x:B,y:I.y-0.25,z:P,r:n()*6.28};if(G+n()*1.4>0.95)E.push({...V,s:1.25+n()*1.1,c:R(v)});else(n()<0.5?S:y).push({...V,s:1.05+n()*0.9,c:R(_)})}let D=new dt({vertexColors:!0,roughness:0.9,flatShading:!0});r(e,Dv(),D,E,s),r(e,Mf(0.4),D,S,s),r(e,Mf(2.1),D,y,s);for(let C=0;C<t.length;C+=0.55){let B=n()<0.5?-1:1,P=yt(t,C,B*(t.edge+1+n()*n()*13)),I=g(P.x,P.z);if(I.dist<t.edge+0.7)continue;if(w.push({x:P.x,y:I.y-0.05,z:P.z,r:n()*6,s:0.8+n()*1.1,c:R(["#7d8a34","#a89a3f","#5f7a35","#b9873a"])}),n()<0.035&&I.dist>t.edge+2.5)T.push({x:P.x,y:I.y,z:P.z,r:n()*6,s:0.5+n()*1.2})}r(e,Uv(),new dt({vertexColors:!0,roughness:1,side:gt}),w,!1),r(e,new An(1,0).scale(1,0.65,0.8),new dt({color:"#7d7f78",roughness:0.95,flatShading:!0}),T,s),sh({scene:e,track:t,rnd:n,clock:i,theme:l})}function sh({scene:e,track:t,rnd:n,clock:i,theme:s}){let r=[],a=new N(...s.sun).normalize();for(let u=20;u<t.length;u+=34){let g=n()<0.5?-1:1,m=yt(t,u+n()*20,g*(t.edge+3+n()*9));r.push({x:m.x,y:m.y,z:m.z,w:1.6+n()*2.4})}let o=new _n(new xn(1,30).translate(0,13,0),new pt({transparent:!0,depthWrite:!1,blending:Kt,side:gt,uniforms:{time:i,c:{value:new Te(s.sunColor)}},vertexShader:"varying vec2 v; varying float d; void main(){ v = uv; vec4 m = modelViewMatrix * instanceMatrix * vec4(position, 1.); d = -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 v; varying float d; uniform float time; uniform vec3 c;
      void main(){ float x = 1. - abs(v.x * 2. - 1.); gl_FragColor = vec4(c * x * x * smoothstep(0., .3, v.y) * smoothstep(1., .55, v.y) * .16 * (.8 + .2 * sin(time * .7 + v.x * 9.)) * smoothstep(4., 22., d) * smoothstep(150., 60., d), 1.); }`}),r.length),l=new wt,c=new N(0,1,0),h=new rn().setFromUnitVectors(c,new N(a.x,Math.max(0.9,a.y),a.z).normalize()),d=new rn().setFromAxisAngle(c,Math.atan2(a.x,a.z)+Math.PI/2);r.forEach((u,g)=>{l.position.set(u.x,u.y-1,u.z),l.quaternion.copy(h).multiply(d),l.scale.set(u.w,1,1),l.updateMatrix(),o.setMatrixAt(g,l.matrix)}),e.add(o)}function $s(e,{count:t,colors:n,size:i,fall:s,sway:r,round:a=!1}){let o=new Float32Array(t*3),l=new Float32Array(t*3),c=new Te;for(let u=0;u<t;u++)o.set([Math.random()*70,Math.random()*30,Math.random()*70],u*3),c.set(n[u%n.length]),l.set([c.r,c.g,c.b],u*3);let h=new ht;h.setAttribute("position",new Ct(o,3)),h.setAttribute("aColor",new Ct(l,3));let d=new Bs(h,new pt({transparent:!0,depthWrite:!1,uniforms:{time:e,scale:{value:600},size:{value:i},fall:{value:s},sway:{value:r}},vertexShader:`attribute vec3 aColor; varying vec3 vC; varying float vA, vR; uniform float time, scale, size, fall, sway;
      void main(){ vec3 b = vec3(70., 30., 70.), q = position; float k = position.x * 7. + position.z; q.y -= time * fall * (.7 + .3 * sin(k)); q.xz += sway * vec2(sin(time * .9 + k), cos(time * .7 + k * 1.3));
        q = mod(q - cameraPosition + b * .5, b) - b * .5 + cameraPosition; vec4 m = viewMatrix * vec4(q, 1.); vC = aColor; vR = time * 2.5 + k; vA = smoothstep(35., 22., -m.z) * smoothstep(1.5, 4., -m.z);
        gl_Position = projectionMatrix * m; gl_PointSize = size * scale / max(-m.z, 1.); }`,fragmentShader:a?"varying vec3 vC; varying float vA; void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard; gl_FragColor = vec4(vC, vA * (.25 + .75 * smoothstep(.55, .95, r) + smoothstep(.3, .0, length(gl_PointCoord - vec2(.35)))));  }":"varying vec3 vC; varying float vA, vR; void main(){ vec2 p = gl_PointCoord - .5; p = mat2(cos(vR), -sin(vR), sin(vR), cos(vR)) * p; p.y *= 1.4 + sin(vR * 1.3) * .7; if (length(p) > .42) discard; gl_FragColor = vec4(vC, vA); }"}));return d.frustumCulled=!1,d}var Io=Hn.smoothstep,as=Math.PI*2,Co=(e={})=>new dt({vertexColors:!0,roughness:0.9,flatShading:!0,...e}),rh=([e,t,n,i],s,r)=>[e-r+s()*(t-e+r*2),n-r+s()*(i-n+r*2)];function Po(e,t,n=1){let i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=i.getZ(s),l=Math.sin(r*2.3+n)*Math.cos(o*2.7+a*1.9)+Math.sin(a*3.1+r*1.3+n*2)*0.6;i.setXYZ(s,r*(1+l*t),a,o*(1+l*t))}return e}var Ov=(e)=>{let t=Math.floor(e/9),n=e/9-t;return(t+Io(n,0.45,0.95))*9},Bv={drop:0.5,blend:[5,22],wild:(e,t,n,i)=>e+Ov(Io(t+Math.sin(n*0.05)*9+Math.cos(i*0.043)*9,24,105)*58)+Math.sin(n*0.09)*Math.cos(i*0.08)*1.2};function zv(){let e=(n,i,s,r,a)=>qt(new mi(n,i,3,9).translate(s,r,a),"#4f7a3d",(o,l,c)=>0.75+0.35*Math.abs(Math.sin(Math.atan2(o-s,c-a)*4.5))),t=(n,i,s)=>[qt(new mi(0.27,0.9,3,8).rotateZ(Math.PI/2).translate(n*0.75,i,0),"#456c36"),e(0.28,s,n*1.3,i+s/2,0)];return Ht([e(0.45,4.6,0,2.5,0),...t(1,2.2,1.7),...t(-1,2.9,1.2)])}function Hv(e){let t=[],n=0;for(let i=0;i<6;i++){let s=i===5?1.5:1.35-i*0.13+(i*7+e)%3*0.16,r=1.1+(i*5+e)%4*0.35;t.push(qt(Po(new lt(s*0.9,s,r,9,1).toNonIndexed(),0.1,e+i).translate(0,n+r/2,0),["#a5482a","#c9703f","#8c3420"][i%3])),n+=r}return Ht(t)}function Gv(){let e=[],t=0;for(let[n,i,s]of[[1.25,0.28,"#b5623a"],[1.02,0.16,"#8f3a22"],[0.96,0.2,"#c27a4b"],[0.9,0.13,"#9b4326"],[0.86,0.22,"#c9824f"]])e.push(qt(Po(new lt(n*0.94,n,i,20,1).toNonIndexed(),0.09,t*9),s).translate(0,t+i/2,0)),t+=i;return Ht(e)}function Tf({scene:e,track:t,rnd:n,clock:i,shadows:s,scatter:r,nearest:a,bounds:o}){let l=Ro({scene:e,track:t,bounds:o,clock:i,shape:Bv,color:`
        vec2 q = vW.xz; float fine = f2(q * 1.1), wide = f2(q * .05); float flatness = smoothstep(.72, .93, normalize(vUp).y);
        float b = fract(vW.y * .16 + wide * .5), t = fract(vW.y * .055 + wide * .3);
        vec3 rock = mix(vec3(.50, .16, .06), vec3(.72, .34, .15), smoothstep(.15, .5, b)); rock = mix(rock, vec3(.34, .09, .05), smoothstep(.7, .8, b)); rock = mix(rock, vec3(.80, .54, .33), smoothstep(.8, .9, t) * .7);
        rock *= .7 + .5 * f2(vec2(q.x + q.y, vW.y * .7) * .8);
        vec3 sand = mix(vec3(.62, .30, .13), vec3(.80, .48, .24), wide * .7 + fine * .4); sand *= .92 + .08 * sin(q.x * 1.7 + q.y * .9 + fine * 5.);
        vec3 c = mix(rock, sand, flatness);`}),c=Co(),h=[];for(let y=0;y<400&&h.length<26;y++){let[T,w]=rh(o,n,225),_=a(t,T,w),v=14+n()*26;if(_.dist<v*1.4+40||h.some((R)=>Math.hypot(R.x-T,R.z-w)<(R.s[0]+v)*1.2))continue;h.push({x:T,y:(l(T,w)?.y??_.y+40)-8,z:w,r:n()*as,s:[v,34+n()*44,v*(0.7+n()*0.5)]})}r(e,Gv(),c,h,s);let d=Po(new vn(t.edge+7,4.2,9,26,Math.PI).toNonIndexed(),0.06,3).scale(1,0.95,1.5);qt(d,"#ffffff");let u=[],g=new Te,m=d.attributes.position;for(let y=0;y<m.count;y+=3){g.set(["#a5482a","#c9703f","#8c3420","#d18a55"][Math.floor((m.getY(y)+40)/2.2)%4]);for(let T=0;T<3;T++)u.push(g.r,g.g,g.b)}d.setAttribute("color",new Oe(u,3)),d.computeVertexNormals(),r(e,d,c,[0.13,0.5,0.78].map((y)=>{let T=yt(t,y*t.length);return{x:T.x,y:T.y-3,z:T.z,r:T.h}}),s);let x=[],p=[[],[]],f=[],E=[];for(let y=6;y<t.length;y+=2.2){let T=n()<0.5?-1:1,w=yt(t,y,T*(t.edge+3.5+n()*n()*34)),_=l(w.x,w.z);if(!_||_.dist<t.edge+3)continue;let v={x:w.x,y:_.y-0.2,z:w.z,r:n()*as},R=n();if(Math.abs((l(w.x+3,w.z+3)?.y??_.y)-_.y)>2.4)continue;if(R<0.2)x.push({...v,s:0.8+n()*0.8});else if(R<0.29&&_.dist>t.edge+9)p[f.length%2].push({...v,y:v.y-0.6,s:1.1+n()*1.5});else if(R<0.5)f.push({...v,s:0.5+n()*1.6,c:n()<0.5?"#a9593a":"#c47d52"});else E.push({...v,s:0.6+n()*0.9,c:["#9a8a4a","#7f7f45","#b59a58"][Math.floor(n()*3)]})}r(e,zv(),Co({flatShading:!1}),x,s),p.forEach((y,T)=>r(e,Hv(T*2+1),c,y,s)),r(e,new An(1,0).scale(1.1,0.75,0.9),new dt({roughness:0.95,flatShading:!0}),f,s);let S=Ht(Array.from({length:9},(y,T)=>new un(0.07,1.3,3).translate(0,0.6,0).rotateZ(0.35+T%3*0.3).rotateY(T*0.7)));r(e,S,new dt({roughness:1}),E,!1)}var kv={drop:7,blend:[8,34],wild:(e,t,n,i)=>e-9+Math.sin(n*0.03)*Math.cos(i*0.026)*5+Io(t,45,200)*30};function bf(e){let t=[],n=(i,s,r,a,o,l,c,h)=>{let d=new N(a,1,o).normalize(),u=new N(i,s,r).addScaledVector(d,l),g=new lt(c*0.7,c,l,6).translate(0,l/2,0).applyQuaternion(new rn().setFromUnitVectors(new N(0,1,0),d)).translate(i,s,r);if(t.push(qt(g,"#ffffff",(m,x)=>0.55+x*0.13)),h)for(let m=0;m<3;m++){let x=m*2.1+e+h;n(u.x,u.y,u.z,a+Math.sin(x)*0.75,o+Math.cos(x)*0.75,l*0.72,c*0.68,h-1)}};return n(0,0,0,0.1,0,1.3,0.3,2),Ht(t)}var Wv=()=>Ht([[0,0,2.6,0.5],[0.8,0.3,1.8,0.4],[-0.6,0.6,2.1,0.42],[0.1,-0.8,1.4,0.36]].map(([e,t,n,i])=>qt(new lt(i*1.25,i*0.75,n,9,1,!0).translate(e,n/2,t),"#ffffff",(s,r)=>0.45+r/n*0.7))),Vv=()=>{let e=new an(1,4).scale(1,0.7,1);return qt(e,"#ffffff",(t,n,i)=>0.62+0.4*Math.abs(Math.sin(t*9+Math.sin(i*8)*1.6+n*5)))};function Ef(e){let t=new Tt(1,40,8,0,Math.PI,0,Math.PI/2),n=t.attributes.position;for(let i=0;i<n.count;i++){let s=n.getX(i),r=n.getY(i),a=n.getZ(i),o=Math.hypot(s,a),l=1+Math.cos(Math.atan2(s,a)*11)*0.07*o;n.setXYZ(i,s*l*1.15,r*0.42,a*l)}return t.computeVertexNormals(),e>0?t.rotateX(-e):t.scale(1,-1,1)}function wf(e){let{scene:t,track:n,rnd:i,clock:s,shadows:r,scatter:a,bounds:o,updates:l}=e,c=Ro({scene:t,track:n,bounds:o,clock:s,shape:kv,color:`
        vec2 q = vW.xz; float fine = f2(q * .8), wide = f2(q * .045);
        vec3 c = mix(vec3(.30, .30, .22), vec3(.50, .46, .32), wide); c *= .86 + .14 * sin(q.x * 1.9 + q.y * 1.1 + fine * 6.);
        c = mix(c, vec3(.07, .20, .17), smoothstep(.55, .75, f2(q * .09 + 9.)) * .75);
        vec2 w = q * .22; float k = abs(sin(w.x * 1.3 + n2(w + time * .35) * 4.) + sin(w.y * 1.5 + n2(w * 1.3 - time * .3) * 4.));
        c += vec3(.22, .50, .44) * pow(1. - clamp(k * .9, 0., 1.), 4.) * .8;`}),h=["#ff7a6b","#ff9ec7","#ffc24d","#b48cff","#5fe0c0","#ff5f8f"],d=()=>h[Math.floor(i()*h.length)],u=[[],[],[],[]],g=[],m=[];for(let H=0;H<9000&&u.flat().length<900;H++){let[te,oe]=rh(o,i,60),Y=c(te,oe);if(!Y||Y.dist<3||Y.dist>55&&i()<0.8)continue;if(Math.sin(te*0.055)+Math.cos(oe*0.049)+i()*1.3<0.7)continue;let z=(0.8+i()*1.3)*(Y.dist>n.edge+4?1.7:0.8),le={x:te,y:Y.y-0.2,z:oe,r:i()*as,c:d()},he=Math.floor(i()*5);if(he<4)u[he].push({...le,s:z});else m.push({...le,s:z*1.3,c:"#4d7476"})}let x=Co({roughness:0.65,side:gt,flatShading:!1});[bf(0.3),bf(1.7),Wv(),Vv()].forEach((H,te)=>a(t,H,x,u[te],r)),a(t,new An(1.3,1),new dt({roughness:1,flatShading:!0}),m,r);for(let H=0;H<n.length;H+=1.5){let te=i()<0.5?-1:1,oe=yt(n,H,te*(n.edge+5+i()*26)),Y=c(oe.x,oe.z);if(!Y||Y.dist<n.edge+4||Math.sin(H*0.045)<-0.1)continue;g.push({x:oe.x,y:Y.y-0.3,z:oe.z,r:i()*as,s:[1+i()*0.8,9+i()*15,1],c:i()<0.5?"#3f8f4a":"#6d9a3a"})}let p=Ht([0,1.1,2.2].map((H)=>new xn(0.75,1,1,10).translate(0,0.5,0.25).rotateY(H))),f=p.attributes.position;for(let H=0;H<f.count;H++){let te=f.getY(H),oe=Math.sin(Math.min(1,te*1.15+0.1)*Math.PI)*0.8+0.2;f.setX(H,f.getX(H)*oe),f.setZ(H,f.getZ(H)*oe)}let E=new dt({roughness:0.7,side:gt});E.onBeforeCompile=(H)=>{H.uniforms.time=s,H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
uniform float time;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      float ph = instanceMatrix[3].x * .3 + instanceMatrix[3].z * .2; transformed.x += sin(time * 1.1 + ph + position.y * 3.5) * position.y * 1.1; transformed.z += cos(time * .8 + ph + position.y * 2.5) * position.y * .8;`)},a(t,p,E,g,!1);let S=Ef(0),y=Ef(0.75),T=new yn({color:"#f7c9d6",roughness:0.35,clearcoat:0.6,side:gt}),w=[0.03,0.19,0.4,0.58,0.7,0.88].map((H,te)=>{let oe=te%2?-1:1,Y=yt(n,H*n.length,oe*(n.edge+8));return{x:Y.x,y:Y.y-1.4,z:Y.z,r:Y.h+oe*Math.PI/2,s:4.6}});a(t,S,T,w,r),a(t,y,T,w,r),a(t,new Tt(0.3,20,14),new It({color:new Te("#fff3df").multiplyScalar(1.5)}),w.map((H)=>({...H,x:H.x+Math.sin(H.r)*2.2,y:H.y+0.9,z:H.z+Math.cos(H.r)*2.2})),!1),a(t,Po(new lt(1,1.5,12,9,4),0.12),new dt({color:"#4d7476",roughness:1,flatShading:!0}),w.map((H)=>({...H,x:H.x+Math.sin(H.r)*1.5,z:H.z+Math.cos(H.r)*1.5,y:H.y-7.7,s:[3,1,3]})),r);let _=new Tt(0.5,10,7).scale(0.34,0.62,1.25),v=new un(0.42,0.7,4).scale(0.3,1,1).rotateX(Math.PI/2).translate(0,0,-0.85),R=Ht([_,v]),D=9,C=16,B=new _n(R,new dt({roughness:0.35,metalness:0.25}),D*C),P=Array.from({length:D},(H,te)=>({p:yt(n,(te+0.5)/D*n.length,(te%2?1:-1)*16),r:15+i()*12,v:(0.22+i()*0.12)*(te%2?1:-1),y:7+i()*6,c:["#ffb12e","#ff6b5b","#f4f7ff","#ffe14d"][te%4]})),I=Array.from({length:C},()=>[i()*0.42,(i()-0.5)*3.5,(i()-0.5)*6,i()*6]);P.forEach((H,te)=>I.forEach((oe,Y)=>B.setColorAt(te*C+Y,new Te(H.c)))),B.frustumCulled=!1;let G=new It({color:new Te("#ff9ee6").multiplyScalar(0.8),transparent:!0,opacity:0.5,depthWrite:!1,side:gt}),V=Ht([new Tt(1,14,7,0,as,0,Math.PI/2),...Array.from({length:6},(H,te)=>new lt(0.05,0.02,2.6,4,1).translate(Math.sin(te*1.05)*0.55,-1.2,Math.cos(te*1.05)*0.55))].map((H)=>H.toNonIndexed())),O=Array.from({length:34},(H,te)=>{let oe=yt(n,te/34*n.length+i()*20,(i()<0.5?-1:1)*(n.edge+5+i()*20));return{x:oe.x,y:oe.y+4+i()*11,z:oe.z,s:0.9+i()*1.3,o:i()*as}}),K=new _n(V,G,O.length);K.frustumCulled=!1,t.add(B,K);let q=new wt;l.push((H)=>{P.forEach((te,oe)=>I.forEach(([Y,z,le,he],fe)=>{let ue=(H*Math.abs(te.v)-Y)*Math.sign(te.v)+oe,Ve=te.r+le;q.position.set(te.p.x+Math.cos(ue)*Ve,te.p.y+te.y+z+Math.sin(H*1.3+he)*0.4,te.p.z+Math.sin(ue)*Ve),q.rotation.set(0,Math.atan2(-Math.sin(ue)*te.v,Math.cos(ue)*te.v)+Math.sin(H*9+he)*0.16,0),q.scale.setScalar(1.15),q.updateMatrix(),B.setMatrixAt(oe*C+fe,q.matrix)})),O.forEach((te,oe)=>{let Y=Math.sin(H*1.6+te.o);q.position.set(te.x,te.y+Math.sin(H*0.4+te.o)*1.6,te.z),q.rotation.set(0,te.o,0),q.scale.set(te.s*(1+Y*0.13),te.s*(1-Y*0.16),te.s*(1+Y*0.13)),q.updateMatrix(),K.setMatrixAt(oe,q.matrix)}),B.instanceMatrix.needsUpdate=K.instanceMatrix.needsUpdate=!0}),sh(e)}function Af({scene:e,track:t,rnd:n,clock:i,shadows:s,scatter:r,nearest:a,bounds:o,updates:l,theme:c}){let h=c.seaY,d=[],u=[],g=(P,I,G,V,O)=>{for(let K=0;K<V;K++){let q=K*2.4,H=Math.sqrt(K/V)*O,te=P+Math.cos(q)*H,oe=I+Math.sin(q)*H,Y=a(t,te,oe),z=1.5+n()*1.1,le=G-H*0.9-n()*5;if(Y.dist<t.edge+z+2.5)le=Math.min(le,Y.y-4-n()*3);if(le<h+1)continue;let he=0.75+n()*0.5;if(d.push({x:te,y:h-1,z:oe,r:0.3,s:[z,le-h+1,z],c:new Te("#5a5054").multiplyScalar(he)}),n()<0.06)u.push({x:te,y:le+0.03,z:oe,r:0.3,s:[z*0.8,0.12,z*0.8]})}};for(let P=0;P<t.length;P+=26){let I=yt(t,P);if(!t.gaps.some(([G,V])=>P>G-8&&P<V+8))g(I.x,I.z,I.y-3,13,6)}for(let P=12;P<t.length;P+=21){let I=n()<0.5?-1:1,G=t.edge+13+n()*20,V=yt(t,P,I*G);if(a(t,V.x,V.z).dist>t.edge+9)g(V.x,V.z,V.y+5+n()*17,30,10)}for(let P=0;P<200&&d.length<2300;P++){let[I,G]=rh(o,n,150);if(a(t,I,G).dist>50)g(I,G,4+n()*46,34,12)}let m=qt(new lt(1,1.04,1,6).translate(0,0.5,0),"#ffffff",(P,I)=>0.45+0.65*I);r(e,m,Co({roughness:0.75,metalness:0.15}),d,s),r(e,new lt(1,1,1,6),new It({color:new Te("#ff6a1c").multiplyScalar(1.7)}),u,!1);let x=10,p=o[3]+250,f=210,E=new lt(34,235,f,72,26,!0),S=E.attributes.position;for(let P=0;P<S.count;P++){let I=S.getX(P),G=S.getY(P),V=S.getZ(P),O=Math.atan2(I,V),K=G/f+0.5,q=(1-0.32*Math.sin(K*Math.PI))*(1+Math.sin(O*13+K*3)*0.035+Math.sin(O*5+1)*0.06);S.setXYZ(P,I*q,G+Math.sin(O*7)*5*K,V*q)}E.computeVertexNormals();let y=new pt({fog:!1,side:gt,uniforms:{time:i,fogC:{value:new Te(c.fog)}},vertexShader:"varying vec2 v; varying vec3 n; void main(){ v = uv; n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; varying vec3 n; uniform float time; uniform vec3 fogC;
      float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){ float x = v.x * 26. + (ns(v * vec2(18., 9.)) - .5) * 2.4 * (1.2 - v.y); float lane = step(.6, h(vec2(floor(x), 4.)));
        float w = (.10 + .16 * v.y) * lane; float s = smoothstep(w, w * .25, abs(fract(x) - .5)) * smoothstep(h(vec2(floor(x), 9.)) * .55, h(vec2(floor(x), 9.)) * .55 + .12, v.y);
        float flow = .65 + .5 * ns(vec2(x * 3., v.y * 26. + time * 1.1));
        vec3 c = mix(vec3(.09, .05, .055), vec3(.19, .10, .09), ns(v * vec2(70., 30.))) * (.6 + .5 * max(dot(normalize(n), normalize(vec3(-.5, .5, -.7))), 0.));
        c = mix(fogC * .75, c, .35 + .55 * v.y); c += vec3(1.25, .26, .03) * s * flow + vec3(1.1, .22, .03) * smoothstep(.93, 1., v.y) * .9; gl_FragColor = vec4(c, 1.); }`}),T=new it(E,y);T.position.set(x,h+f/2-12,p),e.add(T);let w=70,_=new _n(new an(2.2,0),new It({color:new Te("#ff7a20").multiplyScalar(2.2)}),w),v=Array.from({length:w},()=>({a:n()*as,v:5+n()*17,up:46+n()*34,o:n()*9,s:0.5+n()})),R=26,D=new _n(new an(1,2),new dt({color:"#4a3436",roughness:1,flatShading:!0,emissive:"#7a2208",emissiveIntensity:0.35,fog:!1}),R);_.frustumCulled=D.frustumCulled=!1,e.add(_,D);let C=new wt,B=h+f-16;l.push((P)=>{v.forEach((I,G)=>{let V=(P+I.o)%9/1.1;C.position.set(x+Math.cos(I.a)*I.v*V,B+I.up*V-9*V*V,p+Math.sin(I.a)*I.v*V),C.rotation.set(V,V*2,0),C.scale.setScalar(V<8.2&&C.position.y>h?I.s:0.001),C.updateMatrix(),_.setMatrixAt(G,C.matrix)});for(let I=0;I<R;I++){let G=(I/R+P*0.012)%1,V=20+G*62;C.position.set(x+G*G*150+Math.sin(I*2.4)*V*0.45,B+8+G*190,p+Math.cos(I*2.4)*V*0.45),C.rotation.set(I,I*2+P*0.05,0),C.scale.setScalar(V*Math.min(1,G*8)*(1-Io(G,0.82,1))),C.updateMatrix(),D.setMatrixAt(I,C.matrix)}_.instanceMatrix.needsUpdate=D.instanceMatrix.needsUpdate=!0})}function Lo(e,t,n){let i=1/0,s=0;for(let r=0;r<e.x.length;r+=2){let a=(e.x[r]-t)**2+(e.z[r]-n)**2;if(a<i)i=a,s=e.y[r]}return{dist:Math.sqrt(i),y:s}}function Xv(e){let t=e;return()=>((t=t*16807%2147483647)-1)/2147483646}var Fo=`
  float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<5;i++){ s += a*noise(p); p = p*2.03 + 17.; a *= .5; } return s; }
`,qv={daemmerung:{top:"#28245e",mid:"#a8486f",low:"#ff9d5c",fog:"#d67f78",fogDensity:0.0021,sun:[-0.55,0.2,0.8],sunColor:"#ffd9a0",sunPower:3.2,ambient:["#b79cf0","#6b3a4c",1.5],stars:0.35,aurora:0,clouds:1,sea:0,seaA:"#7a3f72",seaB:"#ffb98a",road:"#3a3150",roadAlt:"#463a60",neonL:"#ff7a3d",neonR:"#ffd166",rail:"#ff9d5c",slab:"#2a2138",bloom:0.42,exposure:1},neon:{top:"#04030d",mid:"#1c0f45",low:"#7a1f7e",fog:"#2a1350",fogDensity:0.003,sun:[0.4,0.55,-0.6],sunColor:"#9db4ff",sunPower:1.5,ambient:["#5a4bd0","#1a0f30",1.7],stars:0.8,aurora:0,clouds:0.35,sea:1,seaA:"#070a1e",seaB:"#c026d3",road:"#141627",roadAlt:"#1b1e36",neonL:"#22d3ee",neonR:"#f0359c",rail:"#22d3ee",slab:"#10111f",bloom:0.6,exposure:1.05},polar:{top:"#030f24",mid:"#0f3350",low:"#5fa5b5",fog:"#6fa9bb",fogDensity:0.0023,sun:[0.65,0.35,0.5],sunColor:"#e3f1ff",sunPower:2.3,ambient:["#a5dcff","#41607c",1.5],stars:1,aurora:1,clouds:0.3,sea:2,seaA:"#0a3148",seaB:"#cfeef5",road:"#33506b",roadAlt:"#3d5e7c",neonL:"#5eead4",neonR:"#a78bfa",rail:"#5eead4",slab:"#25394f",bloom:0.42,exposure:1},wald:{country:!0,leaves:!0,dust:["#a8400f","#a86a10"],top:"#4f86bd",mid:"#b9cdc9",low:"#ffdf9e",fog:"#dcc592",fogDensity:0.0042,sun:[-0.6,0.34,0.62],sunColor:"#ffdca0",sunPower:4,ambient:["#cfdcf0","#6b5a30",1.35],stars:0,aurora:0,clouds:0.8,sea:null,seaA:"#000",seaB:"#000",road:"#45474a",roadAlt:"#4b4c4e",neonL:"#e9e6da",neonR:"#e9e6da",rail:"#b9bfc4",slab:"#5b5348",bloom:0.26,exposure:0.95},schlucht:{country:!0,dust:["#c98a55","#a5623a"],top:"#2f7fb8",mid:"#8fc3cf",low:"#ffd9a8",fog:"#e8b98c",fogDensity:0.0029,sun:[0.62,0.42,0.5],sunColor:"#ffe0b0",sunPower:4.4,ambient:["#bcd9f0","#9a5230",1.35],stars:0,aurora:0,clouds:0.35,sea:null,seaA:"#000",seaB:"#000",road:"#54474a",roadAlt:"#5a4c4d",neonL:"#f3e6cf",neonR:"#f3e6cf",rail:"#a87b5e",slab:"#7b4630",bloom:0.22,exposure:0.92},riff:{top:"#8fe8ee",mid:"#1f8fae",low:"#0a4a6e",fog:"#0e5c7c",fogDensity:0.0062,sun:[0.25,0.9,0.35],sunColor:"#d9fff2",sunPower:1.9,ambient:["#7fd6e6","#1d5a63",1.25],stars:0,aurora:0,clouds:0,sea:null,seaA:"#000",seaB:"#000",road:"#1d4a5c",roadAlt:"#245a6b",neonL:"#6ff7dc",neonR:"#ff9ec7",rail:"#6ff7dc",slab:"#173a49",bloom:0.5,exposure:1},krater:{top:"#0c0709",mid:"#2f1216",low:"#a5330f",fog:"#4a1a14",fogDensity:0.0032,sun:[0.6,0.45,-0.6],sunColor:"#ffb27a",sunPower:2.4,ambient:["#8a5a5e","#c2410c",1.5],stars:0.25,aurora:0,clouds:0.7,sea:3,seaY:-11,seaA:"#1a0b09",seaB:"#ff5a12",road:"#2b2629",roadAlt:"#343034",neonL:"#ffb020",neonR:"#ff4a1c",rail:"#ff7a1c",slab:"#1d191b",bloom:0.55,exposure:1.05}},Dt=(e)=>new Te(e),Uo=(e,t=2)=>new It({color:Dt(e).multiplyScalar(t)});function Yv(e){let t=new pt({side:sn,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{time:{value:0},top:{value:Dt(e.top)},mid:{value:Dt(e.mid)},low:{value:Dt(e.low)},sun:{value:new N(...e.sun).normalize()},sunColor:{value:Dt(e.sunColor)},stars:{value:e.stars},aurora:{value:e.aurora},clouds:{value:e.clouds}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Fo+`
      varying vec3 vDir; uniform float time, stars, aurora, clouds; uniform vec3 top, mid, low, sun, sunColor;
      void main(){
        vec3 d = normalize(vDir); float y = max(d.y, 0.);
        vec3 c = mix(low, mid, smoothstep(0., .22, y)); c = mix(c, top, smoothstep(.15, .7, y));
        float sd = max(dot(d, sun), 0.);
        c += sunColor * (pow(sd, 6.) * .16 + pow(sd, 60.) * .4 + smoothstep(.9985, .9992, sd) * 1.6);
        vec2 suv = vec2(atan(d.x, d.z) * 60., d.y * 95.); vec2 cell = floor(suv);
        float r = hash(cell); float tw = .6 + .4 * sin(time * 2. + r * 90.);
        c += stars * tw * step(.965, r) * smoothstep(.32, .0, length(fract(suv) - .5)) * smoothstep(.12, .5, y) * 1.4;
        if (clouds > 0.) { vec2 cuv = d.xz / (d.y + .16) * .9 + time * .006;
          float n = smoothstep(.48, .85, fbm(cuv * 1.7)); float lit = fbm(cuv * 1.7 + sun.xz * .25);
          c = mix(c, mix(low * 1.05, sunColor, clamp((n - lit) * 1.2 + .3, 0., 1.)), n * clouds * smoothstep(.02, .2, y) * .7); }
        if (aurora > 0.) { float a = atan(d.x, d.z);
          for (int i = 0; i < 3; i++) { float f = float(i);
            float wave = fbm(vec2(a * 2.2 + f * 5., time * .05 + f)) * .5 + .12 + f * .1;
            float band = smoothstep(wave - .015, wave, y) * exp(-(y - wave) * 7.);
            float rays = .45 + .55 * noise(vec2(a * 46. + f * 9., time * .35));
            c += mix(vec3(.12, 1., .62), vec3(.6, .25, 1.), clamp((y - wave) * 4. + f * .2, 0., 1.)) * band * rays * .75; } }
        gl_FragColor = vec4(c, 1.);
      }`}),n=new it(new Tt(1000,48,24),t);return n.frustumCulled=!1,n.renderOrder=-10,n}function Zv(e,t,n){let i=new pt({fog:!1,uniforms:{time:{value:0},a:{value:Dt(e.seaA)},b:{value:Dt(e.seaB)},fogC:{value:Dt(e.fog)},dens:{value:e.fogDensity},sun:{value:new N(...e.sun).normalize()},sunColor:{value:Dt(e.sunColor)}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`#define MODE ${e.sea??0}
`+Fo+`
      varying vec3 vW; uniform float time, dens; uniform vec3 a, b, fogC, sun, sunColor;
      void main(){
        vec2 p = vW.xz; vec3 c; vec3 view = normalize(cameraPosition - vW);
        #if MODE == 0
          vec2 q = p * .011 + vec2(time * .012, time * .004);
          float w = fbm(q + fbm(q * 1.6 + time * .01)); float w2 = fbm(q + sun.xz * .12 + fbm(q * 1.6 + time * .01));
          c = mix(a, b, smoothstep(.25, .75, w)); c += sunColor * clamp((w - w2) * 2.2, 0., 1.) * .8;
        #elif MODE == 1
          float e = .8; vec2 q = p * .09;
          float h0 = fbm(q + time * .25), hx = fbm(q + vec2(e, 0) * .3 + time * .25), hz = fbm(q + vec2(0, e) * .3 + time * .25);
          vec3 n = normalize(vec3((h0 - hx) * 1.1, 1., (h0 - hz) * 1.1)); vec3 r = reflect(-view, n);
          float f = pow(1. - max(dot(view, n), 0.), 3.);
          c = a + b * f * .5; float streak = pow(noise(vec2(r.x * 14., r.z * 3.)), 5.);
          c += mix(vec3(.05, .8, 1.), vec3(1., .15, .7), noise(p * .012)) * streak * f * 1.6;
          c += sunColor * pow(max(dot(r, sun), 0.), 90.) * .8;
        #elif MODE == 3
          vec2 q = p * .03 + vec2(time * .012, time * .02); float w = fbm(q + fbm(q * 1.5 - time * .015));
          float vein = 1. - smoothstep(.0, .09, abs(w - .47)); float pool = smoothstep(.56, .72, w);
          c = a * (.6 + fbm(p * .3)) + b * .10; c += b * (vein * 2.6 + pool * 2.) * (.8 + .2 * sin(time + p.x * .05)); c += vec3(1., .75, .25) * pow(vein, 5.) * .9;
        #else
          vec2 q = p * .035; float w = fbm(q * .8 + time * .008); float crack = abs(fbm(q * 1.9) - .5);
          float ice = smoothstep(.44, .5, w);
          c = mix(a + vec3(0., .12, .1) * fbm(q * 3. + time * .1), b * (.72 + .3 * fbm(q * 5.)), ice);
          c = mix(c, a * 1.7, ice * (1. - smoothstep(.0, .018, crack)) * .7);
        #endif
        float dist = length(cameraPosition - vW); float fg = 1. - exp(-dens * dens * dist * dist * .8);
        gl_FragColor = vec4(mix(c, fogC, clamp(fg, 0., 1.) * ${e.sea===3?"0.7":"1."}), 1.);
      }`}),s=new it(new Ji(1500,48),i);return s.rotation.x=-Math.PI/2,s.position.set(t,e.seaY??-36,n),s}function Ks(e,t,{skip:n=()=>!1,from:i=0,to:s=e.length,sub:r=2}={}){let a=[],o=[],l=[],c=e.step/r,h=Math.max(1,Math.round((s-i)/c)),d=(s-i)/h;for(let g=0;g<h;g++){let m=i+g*d,x=m+d;if(n((m+x)/2))continue;for(let p=0;p<t.length-1;p++){let f=a.length/3;for(let[E,S]of[[m,t[p]],[m,t[p+1]],[x,t[p]],[x,t[p+1]]]){let y=yt(e,E,S[0]);a.push(y.x,y.y+S[1],y.z),o.push(S[0],E)}l.push(f,f+1,f+2,f+1,f+3,f+2)}}let u=new ht;return u.setAttribute("position",new Oe(a,3)),u.setAttribute("aTrack",new Oe(o,2)),u.setIndex(l),u.computeVertexNormals(),u}function Jv(e,t,n,i){let s=new dt({color:"#ffffff",roughness:0.55,metalness:0.25});return s.onBeforeCompile=(r)=>{Object.assign(r.uniforms,{time:n,cA:{value:Dt(e.road)},cB:{value:Dt(e.roadAlt)},nL:{value:Dt(e.neonL)},nR:{value:Dt(e.neonR)},hw:{value:t.halfWidth},edge:{value:t.edge}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aTrack; varying vec2 vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT = aTrack;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        #define COUNTRY ${i}
        #define LEAVES ${e.leaves?"1.":"0."}
        varying vec2 vT; uniform float time, hw, edge; uniform vec3 cA, cB, nL, nR; vec3 roadGlow; float wear; ${Fo}
        float band(float x, float c, float w){ float f = fwidth(x) + .001; return smoothstep(w + f, w - f, abs(x - c)); }`).replace("#include <color_fragment>",`
        float d = vT.x, s = vT.y, ad = abs(d); vec3 side = d < 0. ? nL : nR;
        vec2 tile = vec2(d / 3., s / 6.); tile.x += .5 * mod(floor(tile.y), 2.); vec2 id = floor(tile), tf = fract(tile);
        vec2 fw = fwidth(tile) + .001; float seam = max(1. - smoothstep(.0, .012 + fw.x, min(tf.x, 1. - tf.x)), 1. - smoothstep(0., .006 + fw.y, min(tf.y, 1. - tf.y)));
        wear = hash(id); vec3 c = mix(cA, cB, wear) * (.85 + .3 * fbm(vT * .7)); c *= 1. - .45 * seam * smoothstep(.6, .1, max(fw.x, fw.y));
        float sh = smoothstep(hw - .05, hw + .05, ad);
        float st = fract((s + ad * 1.4) / 4.); float sf = fwidth((s + ad * 1.4) / 4.) + .001;
        float stripe = smoothstep(.5 - sf, .5 + sf, st) * (1. - smoothstep(1. - sf, 1., st));
        c = mix(c, mix(vec3(.05), side * .55, stripe), sh);
        roadGlow = side * (band(ad, hw, .13) * 1.9 + band(ad, edge - .15, .1) * 1.5);
        float run = exp(-fract(s / 60. - time * .55) * 7.); roadGlow += side * band(ad, hw, .22) * run * 2.6;
        float dash = step(fract(s / 9.), .45) * band(ad, hw / 3., .09); c = mix(c, vec3(.85), dash * .75);
        if (s < 3.2) { vec2 q = floor(vec2(d, s) / 1.05); float ch = mod(q.x + q.y, 2.); c = mix(vec3(.03), vec3(.95), ch); roadGlow *= .3; }
        if (COUNTRY) {
          float grain = noise(vT * 9.), patches = fbm(vT * vec2(.35, .09));
          c = cA * (.62 + .22 * grain + .5 * patches); wear = .8;
          float line = band(d, 2.7, .75) + band(d, -2.7, .75); c *= 1. - .22 * line * fbm(vec2(d * 2., s * .05)); // Fahrspuren
          float worn = .55 + .45 * smoothstep(.3, .55, fbm(vT * 1.6));
          c = mix(c, vec3(.82, .80, .74), (band(ad, hw - .35, .1) + step(fract(s / 9.), .5) * band(d, 0., .09)) * worn);
          vec3 gravel = mix(vec3(.24, .19, .12), vec3(.46, .38, .26), noise(vT * 7.)); float lf = hash(floor(vT * 2.6));
          gravel = mix(gravel, mix(vec3(.62, .2, .04), vec3(.75, .48, .1), fract(lf * 91.)), step(.72, lf) * LEAVES);
          c = mix(c, gravel, smoothstep(hw - .1, hw + .35, ad + (noise(vT * 1.7) - .5) * .5));
          roadGlow = vec3(0.);
          if (s < 3.2) { vec2 q = floor(vec2(d, s) / 1.05); c = mix(vec3(.05), vec3(.9), mod(q.x + q.y, 2.)); }
        }
        diffuseColor.rgb = c;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = .28 + .4 * wear;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += roadGlow;`)},s}function $v(e,t){return new pt({transparent:!0,depthWrite:!1,side:gt,blending:Kt,uniforms:{time:t,c:{value:Dt(e)}},vertexShader:`attribute vec2 aTrack; varying vec2 vT; varying float vUp; varying float vZ;
      void main(){ vT = aTrack; vUp = float(gl_VertexID % 2); vec4 m = modelViewMatrix * vec4(position, 1.); vZ = -m.z; gl_Position = projectionMatrix * m; }`,fragmentShader:`varying vec2 vT; varying float vUp, vZ; uniform float time; uniform vec3 c;
      void main(){ float l = smoothstep(.42, .5, abs(fract(vT.y / 2.2 + vUp * .5 - time * .8) - .5)) * smoothstep(120., 20., vZ);
        gl_FragColor = vec4(c * (.10 + l * .4), 1.) * exp(-vZ * .006); }`})}function Kv(e,t){return new pt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{time:t,c:{value:Dt(e)}},vertexShader:"attribute vec2 aTrack; attribute float aSide; varying vec2 vT; varying float vS; void main(){ vT = aTrack; vS = aSide; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vT; varying float vS; uniform float time; uniform vec3 c;
      void main(){ float a = abs(vS); float f = fract(vT.y / 1.7 + a * .8 - time * 2.6);
        float ch = smoothstep(.0, .08, f) * smoothstep(.55, .47, f); float rim = smoothstep(.93, .96, a);
        gl_FragColor = vec4(c * (.35 + ch * 2.4 + rim * 2.), .5 + .5 * max(ch, rim)); }`})}function No(e,t,n){return Math.sin(e*1.7+t*2.3)*0.5+Math.sin(t*3.1+n*1.9)*0.3+Math.sin(n*4.3+e*3.7)*0.2}function Rf(e,t,n,i){let s=new an(1,7),r=s.attributes.position,a=[],[o,l,c]=[Dt(t),Dt(n),Dt(i)];for(let u=0;u<r.count;u++){let g=r.getX(u),m=r.getY(u),x=r.getZ(u),p=1+No(g*2+e,m*2,x*2+e)*0.22;if(g*=p,x*=p,m>0)m=Math.min(m*0.35,0.05)+No(g*3,e,x*3)*0.02;else{let f=1-0.55*Math.pow(-m,1.3);g*=f,x*=f,m=m*1.5+No(g*6,m*5+e,x*6)*0.16}r.setXYZ(u,g,m,x)}if(s.index)s=s.toNonIndexed();s.computeVertexNormals();let h=s.attributes.position,d=s.attributes.normal;for(let u=0;u<h.count;u+=3){let g=(h.getY(u)+h.getY(u+1)+h.getY(u+2))/3,x=g>-0.06&&d.getY(u)>0.3?o.clone().multiplyScalar(0.85+Math.abs(No(h.getX(u)*5,1,h.getZ(u)*5))*0.4):l.clone().lerp(c,(Math.sin(g*16+e)+1)/2);for(let p=0;p<3;p++)a.push(x.r,x.g,x.b)}return s.setAttribute("color",new Oe(a,3)),s}function Do(e,t,n){if(e.index)e=e.toNonIndexed();e.deleteAttribute("uv");let i=Dt(t),s=[];for(let r=0;r<e.attributes.position.count;r++){let a=n?n(e.attributes.position.getY(r)):1;s.push(i.r*a,i.g*a,i.b*a)}return e.setAttribute("color",new Oe(s,3)),e}var Qv={daemmerung:()=>{let e=(t,n,i,s,r)=>Do(new an(s,1).translate(t,n,i),r);return Ht([Do(new lt(0.16,0.3,2.6,6).translate(0,1.3,0),"#5b3a4a"),e(0,3.4,0,1.4,"#ff7f6b"),e(0.9,2.8,0.3,0.9,"#ffa36c"),e(-0.7,2.9,-0.5,1,"#e85d75")])},polar:()=>Ht([Do(new lt(0.16,0.24,1,6).translate(0,0.5,0),"#3d3340"),...[0,1,2].map((e)=>Do(new un(1.5-e*0.4,1.9,7).translate(0,1.6+e*1.05,0),"#24606a",(t)=>t>1.2+e*1.05?2.6:0.8))])};function jv(){return Ht([[0,0,1,0],[0.7,0.2,0.6,0.35],[-0.6,-0.3,0.7,-0.3]].map(([e,t,n,i])=>new un(0.42*n,3.4*n,6).translate(0,1.4*n,0).rotateZ(-i).translate(e,0,t).toNonIndexed()))}function Ci(e,t,n,i,s){if(!i.length)return null;let r=new _n(t,n,i.length),a=new wt;return i.forEach((o,l)=>{if(a.position.set(o.x,o.y,o.z),a.rotation.set(0,o.r??0,0),Array.isArray(o.s))a.scale.set(...o.s);else a.scale.setScalar(o.s??1);if(a.updateMatrix(),r.setMatrixAt(l,a.matrix),o.c)r.setColorAt(l,Dt(o.c))}),r.castShadow=r.receiveShadow=s,r.computeBoundingSphere(),e.add(r),r}function ey(e,t,n){let i=document.createElement("canvas");i.width=1024,i.height=160;let s=i.getContext("2d");s.fillStyle="#0a0818",s.fillRect(0,0,1024,160);for(let o=0;o<64;o++)for(let l=0;l<2;l++)if((o+l)%2)s.fillStyle="#ffffff",s.fillRect(o*16,l*12,16,12),s.fillRect(o*16,136+l*12,16,12);let r=s.createLinearGradient(200,0,824,0);r.addColorStop(0,t),r.addColorStop(1,n),s.fillStyle=r,s.font="italic 900 88px system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(e,512,84,980);let a=new zs(i);return a.colorSpace=Os,a.anisotropy=8,a}function ty(e){let t=new dt({color:"#12132a",roughness:0.35,metalness:0.6});return t.onBeforeCompile=(n)=>{n.uniforms.time=e,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vN; varying float vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 wp = instanceMatrix * vec4(position, 1.); vP = wp.xyz; vN = normal; vSeed = instanceMatrix[3].x * .37 + instanceMatrix[3].z;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vN; varying float vSeed; uniform float time; ${Fo}`).replace("#include <emissivemap_fragment>",`
        if (abs(vN.y) < .5) { vec2 uv = vec2((abs(vN.x) > .5 ? vP.z : vP.x) / 2.6, vP.y / 3.2); vec2 id = floor(uv), f = fract(uv);
          float h = hash(id + floor(vSeed)); float on = step(.6, h); float win = smoothstep(.14, .2, f.x) * smoothstep(.86, .8, f.x) * smoothstep(.25, .3, f.y) * smoothstep(.8, .74, f.y);
          float hue = hash(vec2(floor(vSeed), 3.)); vec3 wc = hue < .4 ? vec3(.2, .8, 1.) : hue < .7 ? vec3(1., .25, .7) : vec3(1., .7, .3);
          float flick = .75 + .25 * step(.02, fract(h * 37. + time * .07));
          float far = smoothstep(.9, .3, max(fwidth(uv.x), fwidth(uv.y)));
          totalEmissiveRadiance += wc * mix(.16, on * win * (.35 + h) * flick, far) * 1.1; }`)},t}function Cf(e,{shadows:t}){let n=qv[e.theme],i={value:0},s=new Br;s.fog=new Or(n.fog,n.fogDensity);let r=Xv(e.name.length*7919+13),a=[],o=Math.min(...e.x),l=Math.max(...e.x),c=Math.min(...e.z),h=Math.max(...e.z),d=(o+l)/2,u=(c+h)/2,g=Yv(n),m=Zv(n,d,u);s.add(g);let x=Boolean(n.country);if(n.sea===null)m.geometry.dispose(),m.material.dispose();else s.add(m);let[p,f,E]=n.ambient;s.add(new po(p,f,E));let S=new go(n.sunColor,n.sunPower),y=new N(...n.sun).normalize();y.y=Math.max(y.y,0.55),y.normalize(),S.castShadow=t,S.shadow.mapSize.set(2048,2048),Object.assign(S.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:260}),S.shadow.bias=-0.0006,S.shadow.normalBias=0.05,s.add(S,S.target);let T=(z)=>To(e.gaps,z),w=(z)=>T(z)||To(e.open,z),_=e.edge,v=[-_,-e.halfWidth,-e.halfWidth/3,e.halfWidth/3,e.halfWidth,_].map((z)=>[z,0]),R=new it(Ks(e,v,{skip:T}),Jv(n,e,i,x));R.receiveShadow=!0,s.add(R);let D=new it(Ks(e,[[_,0],[_+0.5,-0.5],[_-1.5,-1.7],[-_+1.5,-1.7],[-_-0.5,-0.5],[-_,0]],{skip:T}),new dt({color:n.slab,roughness:0.6,metalness:0.4,side:gt,flatShading:!0}));if(D.castShadow=t,s.add(D),x){let z=new dt({color:n.rail,metalness:0.75,roughness:0.42,side:gt});for(let le of[-1,1]){let he=le*(_+0.15),fe=le*(_+0.02),ue=new it(Ks(e,[[he,0.5],[fe,0.58],[fe,0.68],[he,0.76],[fe,0.84],[fe,0.94],[he,1.02]],{skip:w}),z);ue.castShadow=t,s.add(ue)}}else for(let z of[-1,1]){let le=z<0?n.neonL:n.neonR,he=z*(_+0.15);s.add(new it(Ks(e,[[he-0.13,1.15],[he,1.3],[he+0.13,1.15],[he-0.13,1.15]],{skip:w}),Uo(le,1.5))),s.add(new it(Ks(e,[[he,0.1],[he,1.15]],{skip:w}),$v(le,i)))}let C=[];for(let z=0;z<e.length;z+=x?6:12)if(!w(z))for(let le of[-1,1]){let he=yt(e,z,le*(_+0.15));C.push({x:he.x,y:he.y+0.6,z:he.z,r:he.h})}Ci(s,x?new st(0.16,1.1,0.16).translate(0,-0.2,0):new st(0.35,1.5,0.6),new dt({color:n.slab,metalness:0.7,roughness:0.3}),C,t);for(let z of e.pads){let le=z.kind==="jump",he=le?e.halfWidth:z.w,fe=le?0.05:0.04,ue=Ks(e,[[z.d-he,fe],[z.d,fe],[z.d+he,fe]],{from:z.s-3,to:z.s+(le?5:3),sub:3}),Ve=ue.attributes.aTrack;ue.setAttribute("aSide",new Oe(Array.from({length:Ve.count},(Ge,De)=>(Ve.getX(De)-z.d)/he),1)),s.add(new it(ue,Kv(le?"#ffb020":"#35f0a0",i)))}let B=new vn(_+1.6,0.35,8,40,Math.PI),P=new vn(_+1.15,0.1,6,40,Math.PI),I=new dt({color:n.slab,metalness:0.8,roughness:0.25}),G=[0,...e.pads.filter((z)=>z.kind==="jump").map((z)=>(z.s+3)/e.length),0.16,0.42,0.6,0.84];G.slice(0,x?1:G.length).forEach((z,le)=>{let he=yt(e,z*e.length+(le?0:1.6)),fe=new Rt,ue=new it(B,I);if(ue.castShadow=t,fe.add(ue,new it(P,Uo(le%2?n.neonL:n.neonR,x?0.8:2.2))),le===0){let Ve=ey("TURBO KARTEL",x?"#ffb13d":n.neonR,x?"#e8542a":n.neonL),Ge=new it(new xn(20,3.1),new It({map:Ve,color:"#a8a8b4"})),De=Ge.clone();Ge.position.set(0,8.6,-0.25),Ge.rotation.y=Math.PI,De.position.set(0,8.6,0.25),fe.add(Ge,De)}fe.position.set(he.x,he.y-0.6,he.z),fe.rotation.set(0,he.h,0),s.add(fe)});let V=(z)=>({x:o-z+r()*(l-o+z*2),z:c-z+r()*(h-c+z*2)}),O=null;if(e.theme==="polar")O=$s(i,{count:900,colors:["#ffffff"],size:0.1,fall:2.2,sway:1.2});let K={scene:s,track:e,rnd:r,clock:i,shadows:t,scatter:Ci,nearest:Lo,bounds:[o,l,c,h],updates:a,theme:n};if(e.theme==="schlucht")O=$s(i,{count:160,colors:["#e0a878","#c98a5a"],size:0.09,fall:0.3,sway:3}),Tf(K);else if(e.theme==="riff")O=$s(i,{count:420,colors:["#d8fff8","#a8f0ff"],size:0.2,fall:-1.7,sway:0.5,round:!0}),wf(K);else if(e.theme==="krater")O=$s(i,{count:420,colors:["#ff9a3c","#ff5a1c","#ffd27a"],size:0.1,fall:-1.5,sway:1.4}),Af(K);else if(e.theme==="wald")O=$s(i,{count:260,colors:["#d9541e","#e8a02a","#c23b1c","#b98a2e"],size:0.26,fall:1.3,sway:1.6}),Sf(K);else if(e.theme==="neon"){let z=[],le=[];for(let se=0;se<900&&z.length<230;se++){let j=V(260),de=9+r()*15,me=9+r()*15,Pe=Lo(e,j.x,j.z);if(Pe.dist<_+Math.max(de,me)*0.75+3)continue;let Ce=Pe.dist<60?38+r()*45:50+r()*120;z.push({x:j.x,y:-36+Ce/2,z:j.z,s:[de,Ce,me]}),le.push({x:j.x,y:-36+Ce+0.2,z:j.z,s:[de*1.03,0.5,me*1.03],c:["#22d3ee","#f0359c","#ffb020","#8b5cf6"][se%4]})}Ci(s,new st(1,1,1),ty(i),z,!1),Ci(s,new st(1,1,1),new It({color:new Te(1.5,1.5,1.5)}),le,!1);let he=90,fe=new _n(new st(0.9,0.5,3.4),new It,he),ue=Array.from({length:he},(se,j)=>(fe.setColorAt(j,Dt(j%2?"#ff4d6d":"#d9f2ff").multiplyScalar(2)),{axis:j%2,lane:r()*700-350,y:34+j%4*9+r()*2,o:r()*1000,v:22+r()*18}));fe.frustumCulled=!1,s.add(fe);let Ve=new ft,Ge=new rn,De=new N(1,1,1),et=new N,ne=new N(0,1,0);a.push((se)=>{ue.forEach((j,de)=>{let me=(j.o+se*j.v)%1000-500;et.set(d+(j.axis?me:j.lane),j.y,u+(j.axis?j.lane:me)),fe.setMatrixAt(de,Ve.compose(et,Ge.setFromAxisAngle(ne,j.axis?Math.PI/2:0),De))}),fe.instanceMatrix.needsUpdate=!0})}else{let z=e.theme==="polar",le=[1,2,3].map((se)=>z?Rf(se*3.3,"#e6f6ff","#4b6f8f","#8fc1d8"):Rf(se*3.3,"#4fae8d","#6b4257","#a8606a")),he=[[],[],[]],fe=[],ue=[],Ve=[];for(let se=0;se<900&&he.flat().length<95;se++){let j=V(230),de=9+r()*r()*46,me=Lo(e,j.x,j.z),Pe;if(me.dist>de*1.25+_+3)Pe=me.dist>140?-20+r()*60:me.y-7+r()*9;else if(de<30)Pe=me.y-13-r()*5;else continue;if(he.flat().some((Ye)=>Math.hypot(Ye.x-j.x,Ye.z-j.z)<(Ye.r0+de)*1.05))continue;he[se%3].push({...j,y:Pe,r0:de,r:r()*6.28,s:[de,de*(0.7+r()*0.4),de]});let Ce=me.dist<de*1.25+_+3;for(let Ye=0;Ye<de*0.75;Ye++){let $e=r()*6.28,ct=Math.sqrt(r())*de*0.72,U={x:j.x+Math.sin($e)*ct,y:Pe+de*0.02,z:j.z+Math.cos($e)*ct,r:r()*6};if(r()<(z?0.35:0.16))ue.push({...U,s:(0.7+r()*1.5)*(z&&!Ce?1.9:1),c:z?"#9fe8ff":["#ff9df0","#ffd166"][Ye%2]});else fe.push({...U,s:1+r()*1.1})}if(!z&&de>20&&!Ce&&Ve.length<7)Ve.push({x:j.x,y:Pe,z:j.z})}let Ge=new dt({vertexColors:!0,roughness:0.92,flatShading:!0});if(le.forEach((se,j)=>Ci(s,se,Ge,he[j],t)),Ci(s,Qv[e.theme](),new dt({vertexColors:!0,roughness:0.85,flatShading:!0}),fe,t),Ci(s,jv(),new yn({color:"#ffffff",emissive:z?"#2a86a8":"#7a2f6a",emissiveIntensity:0.7,roughness:0.12,metalness:0.1,clearcoat:1,flatShading:!0}),ue,t),z){let se=[];for(let j=0;j<300&&se.length<46;j++){let de=V(170),me=5+r()*11;if(Lo(e,de.x,de.z).dist>me+_+8)se.push({...de,y:4+r()*10,r:r()*6,s:[me,50+r()*50,me]})}Ci(s,new lt(0.12,1,1,6,5).toNonIndexed(),new yn({color:"#a9e0f2",emissive:"#114b66",roughness:0.18,metalness:0.15,clearcoat:1,flatShading:!0}),se,t)}let De=new dt({color:"#fff1dc",roughness:0.7,side:gt}),et=new dt({color:"#f3d9c0",roughness:0.8,flatShading:!0}),ne=new dt({color:"#c4475d",roughness:0.7,flatShading:!0});for(let se of Ve){let j=new Rt,de=new Rt,me=new it(new lt(1.7,2.7,9,8).translate(0,4.5,0),et),Pe=new it(new un(2.3,3,8).translate(0,10.4,0),ne);for(let Ce=0;Ce<4;Ce++)de.add(new it(new st(1.3,7,0.12).translate(0.5,4,0).rotateZ(Ce*Math.PI/2),De));de.position.set(0,9,2.5),j.add(me,Pe,de),j.traverse((Ce)=>Ce.castShadow=t),j.position.set(se.x,se.y,se.z),j.rotation.y=r()*6,j.scale.setScalar(1.5),s.add(j),a.push((Ce)=>de.rotation.z=Ce*0.7+se.x)}}if(O)s.add(O);let q=new $i(0.62).scale(0.75,1.25,0.75),H=new _n(q,new dt({color:"#ffd34d",emissive:"#ffab1a",emissiveIntensity:1.7,roughness:0.2,metalness:0.3,flatShading:!0}),e.sparks.length);H.frustumCulled=!1;let te=e.sparks.map((z)=>yt(e,z.s,z.d)).map((z)=>({...z,y:z.y+1.25})),oe=e.sparks.map(()=>1);s.add(H);let Y=new wt;return{scene:s,theme:n,sparkPos:te,focusSun(z){S.target.position.copy(z),S.position.copy(z).addScaledVector(y,120)},setPointScale(z){if(O)O.material.uniforms.scale.value=z},setShadows(z){S.castShadow=z},followCamera(z){g.position.copy(z)},update(z,le,he){i.value=z,g.material.uniforms.time.value=z,m.material.uniforms.time.value=z;for(let fe of a)fe(z);te.forEach((fe,ue)=>{oe[ue]+=((he.has(ue)?0:1)-oe[ue])*Math.min(1,le*(he.has(ue)?30:6)),Y.position.set(fe.x,fe.y+Math.sin(z*2.6+ue)*0.18,fe.z),Y.rotation.y=z*2.2+ue*0.5,Y.scale.setScalar(Math.max(0.0001,oe[ue])),Y.updateMatrix(),H.setMatrixAt(ue,Y.matrix)}),H.instanceMatrix.needsUpdate=!0},environment(z){let le=new Vs(z),he=new Br;he.add(g);let fe=le.fromScene(he,0,0.1,2000);s.add(g),s.environment=fe.texture,s.environmentIntensity=0.4,le.dispose(),this.envTarget=fe},dispose(){this.envTarget?.dispose(),s.traverse((z)=>{z.geometry?.dispose();for(let le of[z.material].flat())le?.map?.dispose(),le?.dispose();if(z.isInstancedMesh||z.isLight)z.dispose?.()})}}}var If=new Map,Lf=(e,t)=>If.get(e)??If.set(e,t()).get(e),xi=(e,t)=>Lf(`glow${e}${t}`,()=>Uo(e,t)),Qt=(e,t={})=>Lf(`std${e}${JSON.stringify(t)}`,()=>new dt({color:e,roughness:0.5,...t}));function lh(e){let t=new Map;for(let n of[...e.children]){if(!n.isMesh||n.userData.wing)continue;n.updateMatrix();let i=n.geometry.clone().applyMatrix4(n.matrix);if(i.index)i=i.toNonIndexed();for(let s of Object.keys(i.attributes))if(s!=="position"&&s!=="normal"&&!(s==="color"&&n.material.vertexColors))i.deleteAttribute(s);t.set(n.material,[...t.get(n.material)??[],i]),e.remove(n)}for(let[n,i]of t)e.add(new it(Ht(i),n))}var os=Qt("#1b1e2b",{metalness:0.75,roughness:0.32}),ch=Qt("#c9d3e6",{metalness:1,roughness:0.16}),qe=(e,t,n=0,i=0,s=0)=>{let r=new it(e,t);return r.position.set(n,i,s),r};function ny(){let e=new Gs;e.moveTo(0,2.1),e.bezierCurveTo(0.45,2,0.6,1.2,0.72,0.5),e.bezierCurveTo(0.85,-0.2,0.95,-0.7,0.8,-1.5),e.lineTo(-0.8,-1.5),e.bezierCurveTo(-0.95,-0.7,-0.85,-0.2,-0.72,0.5),e.bezierCurveTo(-0.6,1.2,-0.45,2,0,2.1);let t=new ks(e,{depth:0.3,bevelEnabled:!0,bevelThickness:0.14,bevelSize:0.12,bevelSegments:4,curveSegments:14});t.rotateX(Math.PI/2).translate(0,0.62,0);let n=t.attributes.position;for(let i=0;i<n.count;i++){let s=n.getZ(i),r=n.getY(i);n.setY(i,0.32+(r-0.32)*(1.15-Math.max(0,s)*0.3)+Math.max(0,s)*0.02)}return t.computeVertexNormals(),t}var iy=ny(),sy=new mi(0.24,2.3,6,14).rotateX(Math.PI/2),ry=new st(0.75,0.08,0.36),ay=new lt(0.3,0.38,0.9,18).rotateX(Math.PI/2),oy=new vn(0.29,0.065,8,24),ly=new Ji(0.27,20).rotateY(Math.PI),Pf=new un(0.25,1,14,1,!0).rotateX(-Math.PI/2).translate(0,0,-0.5),cy=new Tt(0.52,20,12,0,Math.PI*2,0,Math.PI/2),hy=(()=>{let e=new Gs;return e.moveTo(0,0),e.lineTo(0.85,0),e.lineTo(0.15,0.8),e.lineTo(-0.22,0.85),e.closePath(),new ks(e,{depth:0.05,bevelEnabled:!0,bevelSize:0.02,bevelThickness:0.02,bevelSegments:1}).rotateY(-Math.PI/2)})(),ah=new Tt(0.1,12,10);function oh(e,t,n,i,s=1,r="#ffffff"){for(let a of[-i,i]){let o=qe(ah,Qt(r,{roughness:0.15}),a,t,n);o.scale.setScalar(s);let l=qe(ah,Qt("#0c0a18",{roughness:0.05}),a*0.96,t,n+0.055*s);l.scale.setScalar(0.62*s);let c=qe(ah,xi("#ffffff",1.2),a*0.96+0.025,t+0.035*s,n+0.105*s);c.scale.setScalar(0.2*s),e.add(o,l,c)}}var uy=[function(t){let n=new Rt;n.add(qe(new Zs(0.62,0.4,0.42,3,0.1),ch,0,0.1,0)),n.add(qe(new Zs(0.86,0.68,0.66,4,0.14),Qt("#eef2ff",{roughness:0.3}),0,0.66,0)),n.add(qe(new Zs(0.68,0.48,0.1,3,0.05),Qt("#070a16",{roughness:0.08}),0,0.66,0.32));let i=xi(t,2.2);for(let s of[-0.17,0.17])n.add(qe(new st(0.1,0.17,0.02),i,s,0.71,0.38));return n.add(qe(new st(0.22,0.045,0.02),i,0,0.53,0.38)),n.add(qe(new lt(0.02,0.02,0.35),os,0.2,1.15,0),qe(new Tt(0.075,12,8),i,0.2,1.35,0)),n},function(t){let n=new Rt,i=new Wr([[0,-0.25],[0.12,-0.2],[0.42,0.15],[0.52,0.5],[0.42,0.85],[0.16,1.02],[0,1.04]].map(([h,d])=>new re(h,d)),22),s=i.attributes.position,r=[],a=new Te("#fdf3e3"),o=new Te("#a64fb8"),l=new Te;for(let h=0;h<s.count;h++)l.copy(a).lerp(o,Hn.smoothstep(s.getY(h),0.35,0.85)),r.push(l.r,l.g,l.b);i.setAttribute("color",new Oe(r,3)),n.add(qe(i,Qt("#fff",{vertexColors:!0})));let c=new Tt(0.5,10,8).scale(0.26,1,0.08).translate(0,0.45,0);for(let h=0;h<5;h++){let d=qe(c,Qt(h%2?"#5cc46a":"#3e9d5b"),0,0.98,0);d.rotation.set(-0.35-h%2*0.25,0,(h-2)*0.42,"YXZ"),n.add(d)}return oh(n,0.58,0.44,0.17,1.25),n.add(qe(new vn(0.42,0.075,8,22).rotateX(Math.PI/2),Qt(t),0,0.2,0)),n},function(t){let n=new Rt,i=new yn({color:t,emissive:t,emissiveIntensity:0.45,roughness:0.15,transparent:!0,opacity:0.78,clearcoat:1});n.add(qe(new Tt(0.5,24,14,0,6.3,0,1.75),i,0,0.6,0)),n.add(qe(new Tt(0.2,14,10),xi("#fff3c4",1.3),0,0.72,-0.08));for(let r=0;r<7;r++){let a=r/7*6.28;n.add(qe(new mi(0.05,0.42,3,6),i,Math.sin(a)*0.32,0.28,Math.cos(a)*0.32))}oh(n,0.62,0.45,0.17,1.1);let s=new yn({color:"#dff6ff",roughness:0.03,transparent:!0,opacity:0.16,clearcoat:1,depthWrite:!1});return n.add(qe(new Tt(0.74,24,16),s,0,0.58,0)),n},function(t){let n=new Rt,i=Qt("#f1dfc8",{roughness:1,flatShading:!0});n.add(qe(new an(0.42,2),Qt("#c79f7a",{roughness:1,flatShading:!0}),0,0.12,0)),n.add(qe(new an(0.43,2),i,0,0.72,0));for(let r=0;r<9;r++){let a=r/9*6.28;n.add(qe(new an(0.17,0),i,Math.sin(a)*0.36,0.38,Math.cos(a)*0.34))}oh(n,0.75,0.34,0.2,1.6,"#2a1c33");let s=new Tt(0.5,14,8).scale(0.9,1.1,0.06);for(let r of[-1,1]){let a=qe(s,Qt(t,{roughness:0.6}),r*0.55,0.5,-0.32);a.rotation.set(0.2,r*0.5,-r*0.7),a.userData.wing=r;let o=qe(new un(0.075,0.6,5).translate(0,0.3,0),Qt("#8a5f49"),r*0.15,1.08,0.05);o.rotation.set(0.35,0,-r*0.5),n.add(a,o)}return n},function(t){let n=new Rt,i=Qt("#6e7389",{roughness:0.9,flatShading:!0});n.add(qe(new An(0.46),i,0,0.12,0));let s=qe(new An(0.44),i,0,0.76,0.04);s.scale.set(1.15,0.9,1),n.add(s,qe(new st(0.78,0.15,0.26),Qt("#52566b",{flatShading:!0}),0,0.93,0.32));let r=xi(t,2.6);for(let a of[-0.19,0.19])n.add(qe(new st(0.17,0.09,0.05),r,a,0.79,0.45));n.add(qe(new $i(0.14),r,0,0.22,0.43));for(let a of[-1,1])n.add(qe(new An(0.23),i,a*0.55,0.28,0.1));return n}];function dy(e,t){let n=document.createElement("canvas");n.width=512,n.height=96;let i=n.getContext("2d");i.font="800 50px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=12,i.strokeStyle="#0a0818dd",i.strokeText(e,256,48,480),i.fillStyle=t,i.fillText(e,256,48,480);let s=new zs(n);s.colorSpace=Os;let r=new eo(new Gr({map:s,transparent:!0,depthWrite:!1,fog:!1}));return r.scale.set(4.6,0.86,1),r.position.y=3.3,r}var fy=new pt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"varying vec2 v; void main(){ v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor = vec4(0., 0., .02, .55 * smoothstep(1., .25, length(v))); }"}),py=(e)=>new pt({transparent:!0,depthWrite:!1,blending:Kt,uniforms:{c:{value:new Te(e)},time:{value:0}},vertexShader:"varying vec3 n, e, p; void main(){ vec4 m = modelViewMatrix * vec4(position, 1.); p = position; n = normalize(normalMatrix * normal); e = normalize(-m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 n, e, p; uniform vec3 c; uniform float time;
    void main(){ float f = pow(1. - abs(dot(n, e)), 2.2); float b = smoothstep(.9, 1., sin(p.y * 7. - time * 6.)); gl_FragColor = vec4(c * (f * 1.6 + b * .22 + .05), 1.); }`});function my(e,t,n){e.add(qe(iy,t)),e.add(qe(new st(0.22,0.03,2.5),Qt("#f7f7ff",{roughness:0.3}),0,0.79,0.2));let i=qe(new vn(0.55,0.075,8,28).rotateX(Math.PI/2),os,0,0.8,-0.35);e.add(i,qe(cy,os,0,0.55,-0.35));for(let s of[-1,1]){e.add(qe(sy,t,s*1.18,0.3,0.05)),e.add(qe(new st(0.06,0.05,2.2),n,s*1.41,0.3,0.05));for(let a of[0.6,-0.7])e.add(qe(ry,os,s*0.82,0.38,a));e.add(qe(new Tt(0.1,10,8),xi("#fff6d8",2.5),s*0.3,0.45,2));let r=qe(hy,t,s*0.86+0.02,0.62,-1.35);r.rotation.z=-s*0.28,e.add(r)}for(let s of[-1,1])e.add(qe(ay,os,s*0.46,0.5,-1.6),qe(oy,ch,s*0.46,0.5,-2.06),qe(ly,n,s*0.46,0.5,-2.05));lh(e)}function Nf(e,t,n=!1){let i=new Rt;i.rotation.order="YXZ";let s=new Rt;s.rotation.order="YXZ",i.add(s);let r=new yn({color:e.color,roughness:0.4,metalness:0.1,clearcoat:0.8,clearcoatRoughness:0.08}),a=xi(e.color,1.7),o=[];if(n)o=yf(s,{paint:r,DARK:os,CHROME:ch,lit:a,std:Qt,glow:xi,mesh:qe,bake:lh});else my(s,r,a);let l=[],c=new It({color:new Te(e.color).lerp(new Te("#fff"),0.25).multiplyScalar(1.7),transparent:!0,opacity:0.75,blending:Kt,depthWrite:!1,side:gt});for(let m of[-1,1]){let x=n?qe(Pf,c,m*0.3,0.4,-2.28):qe(Pf,c,m*0.46,0.5,-2.06);l.push(x),s.add(x)}let h=uy[e.pilot](e.color);lh(h),h.position.set(0,n?0.72:0.86,n?-0.36:-0.35),h.scale.setScalar(n?0.8:1.05),s.add(h),s.traverse((m)=>m.castShadow=t&&!m.material?.transparent);let d=qe(new Tt(2.35,32,20),py(e.color),0,0.7,0);d.visible=!1,s.add(d);let u=qe(new xn(4,5.2).rotateX(-Math.PI/2),fy,0,0.04,0);u.rotation.order="YXZ";let g=dy(e.name,e.color);return i.add(g),{root:i,body:s,pilot:h,wheels:o,car:n,flames:l,shield:d,under:u,label:g,key:hh(e),dispose(){i.traverse((m)=>{if(m.isMesh)m.geometry.dispose();if(m.isSprite)m.material.map.dispose(),m.material.dispose()}),i.removeFromParent(),u.removeFromParent()}}}var hh=(e)=>`${e.color}|${e.pilot}|${e.name}`;function Df(){let e=new Rt;e.add(qe(new Tt(0.62,18,12),os,0,0.8,0));let t=new Rt;for(let n=0;n<3;n++){let i=qe(new vn(1.05,0.07,8,26,4.6),xi(n===1?"#ffb020":"#ff3d6e",2.4));i.rotation.set(n*1.05,n*2.1,0),t.add(i)}return t.position.y=0.8,e.add(t,qe(new Tt(0.3,12,8),xi("#ff3d6e",2.4),0,1.25,0)),e.userData.ring=t,e}var kn=(e)=>document.getElementById(e),tr=new URLSearchParams(location.search),Mn=new ih,Ln=new jc,gy=0.075,_y=["#cfe3ff","#5eead4","#ffb020","#ff4fd8"],ra=[{name:"niedrig",ratio:0.66,post:!1,shadows:!1},{name:"mittel",ratio:1,post:!0,shadows:!1},{name:"hoch",ratio:1.5,post:!0,shadows:!0}],dh=["low","mid","high"].indexOf(tr.get("q")),vi=dh>=0?dh:2,Of=dh<0,Lt;try{Lt=new Zc({canvas:kn("gl"),antialias:!0,powerPreference:"high-performance"})}catch(e){throw kn("status").textContent="Dieser Browser unterstützt kein WebGL 2. Bitte einen anderen Browser oder Laptop am TV nutzen.",e}Lt.toneMapping=Wi;Lt.shadowMap.type=ki;class Bf extends In{constructor(){super();this.needsSwap=!1}render(e,t,n){qf(n)}}var jn=null,Oo=null;function ph(){let e=ra[vi];if(Lt.setPixelRatio(Math.min(devicePixelRatio,e.ratio)*(e.ratio<1?e.ratio:1)),Lt.shadowMap.enabled=e.shadows,jn?.dispose(),jn=null,e.post)jn=new Kc(Lt,new zt(4,4,{type:Zt,samples:4})),Oo=new is(new re(4,4),0.5,0.55,0.92),jn.addPass(new Bf),jn.addPass(Oo),jn.addPass(new Qc);zf(),Hf(mh)}function zf(){Lt.setSize(innerWidth,innerHeight,!1),jn?.setPixelRatio(Lt.getPixelRatio()),jn?.setSize(innerWidth,innerHeight)}addEventListener("resize",zf);var mh=0,ln=null,Jt=null,Ut=null,Nn=new Map,na=new Map;function Hf(e){mh=e,ln=wo[e];for(let t of Nn.values())t.dispose();if(Nn.clear(),na.clear(),Jt?.dispose(),Jt=Cf(ln,{shadows:ra[vi].shadows}),Jt.environment(Lt),Ut=new eh(Jt.scene),Lt.toneMappingExposure=Jt.theme.exposure,Oo)Oo.strength=Jt.theme.bloom;Mn.setTrack(ln),Ln.mode=e%3}var Uf="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Gf=(e)=>Array.from({length:e},()=>Uf[Math.floor(Math.random()*Uf.length)]).join(""),Bo=/^[A-Z0-9]{4}$/i.test(tr.get("room")??"")?tr.get("room").toUpperCase():Gf(4),xy="tv-"+Gf(10);tr.set("room",Bo);history.replaceState(null,"",`?${tr}`);var Qs=null,ei=[],ls=null,Ft=null,fh=location.host,er=[],kf=(e)=>{if(Qs?.readyState===WebSocket.OPEN)Qs.send(JSON.stringify(e))};function Wf(){let e=new URLSearchParams({room:Bo,pid:xy,watch:"1"});Qs=new WebSocket(`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws/turbo-kartel?${e}`),Qs.onopen=()=>{kn("status").textContent="",ei=[],ls=null},Qs.onclose=()=>{kn("status").textContent="Verbindung verloren, verbinde neu…",setTimeout(Wf,1500)},Qs.onmessage=(t)=>{let n=JSON.parse(t.data);if(n.type==="state")vy(n)}}function vy(e){let t=performance.now()/1000,n=e.tick/e.rate,i=t-n;if(ls=ls===null||Math.abs(i-ls)>0.5?i:ls+(i-ls)*0.05,e.phase==="countdown"&&e.count!==Ft?.count&&e.count>0&&e.count<4)Mn.center(String(e.count)),Ln.event({t:"count",v:e.count});if(e.phase==="playing"&&Ft?.phase==="countdown")Mn.center("LOS!"),Ln.event({t:"count",v:0});if(e.track!==mh)Hf(e.track),ei=[];e.t=n,e.byId=new Map(e.karts.map((s)=>[s.id,s]));for(let s of e.events)er.push({...s,at:n});if(er.length>200)er.splice(0,100);if(ei.push(e),ei.length>40)ei.shift();Ft=e,Ln.intense=e.phase==="playing"||e.phase==="countdown",Mn.panels(e,wo,kf)}function Vf(){let e=`${location.protocol}//${fh}/g/turbo-kartel/pad.html?room=${Bo}`;kn("room").textContent=Bo,kn("joinUrl").textContent=e;let t=window.qrcode(0,"M");t.addData(e),t.make(),kn("qr").innerHTML=t.createSvgTag({cellSize:4,margin:0,scalable:!0})}function Xf(){if(!/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname))return;fetch("/api/info").then((e)=>e.json()).then((e)=>{if(e.advertisedHost&&e.advertisedHost!==fh)fh=e.advertisedHost,Vf()}).catch(()=>{})}Vf();Xf();setInterval(Xf,15000);function yy(e){let t=ei.length-1;while(t>0&&ei[t].t>e)t--;let n=ei[t],i=ei[t+1]??n,s=i===n?0:Math.max(0,Math.min(1,(e-n.t)/(i.t-n.t)));return i.karts.map((r)=>{let a=n.byId.get(r.id);if(!a||Math.hypot(a.x-r.x,a.z-r.z)>9)return r;let o=(c)=>a[c]+(r[c]-a[c])*s,l=r.s-a.s;if(Math.abs(l)>ln.length/2)l-=Math.sign(l)*ln.length;return{...r,x:o("x"),y:o("y"),z:o("z"),v:o("v"),spin:o("spin"),steer:o("steer"),s:a.s+l*s,h:a.h+rs(r.h-a.h)*s}})}var ia=(e,t,n)=>new N(e,t,n),cs=(e,t,n,i)=>e+(t-e)*(1-Math.exp(-n*i));function My(e,t,n,i,s){let r=Nn.get(e.id);if(r&&r.key!==hh(e))r.dispose(),r=null;if(!r)r=Nf(e,ra[vi].shadows,Jt.theme.country),Object.assign(r,{lean:0,yaw:0,pitch:0,roll:0,flame:0.3,trickAt:-9,phase:Math.random()*6}),Jt.scene.add(r.root,r.under),Nn.set(e.id,r);if(Ft.phase==="lobby"){let x=yt(ln,5+t%2*1.5,(t-(n-1)/2)*Math.min(3.6,17/n));Object.assign(e,{x:x.x,y:x.y,z:x.z,h:x.h,s:5,v:0})}r.k=e;let a=yt(ln,e.s),o=e.y-(a.y+0),l=rs(e.h-a.h);r.pitch=cs(r.pitch,e.air?Math.max(-0.35,Math.min(0.35,-(e.y-(r.lastY??e.y))/Math.max(s,0.001)*0.018)):-Math.atan(a.slope)*Math.cos(l),10,s),r.roll=cs(r.roll,e.air?0:-Math.atan(a.bank)*Math.cos(l),10,s),r.lastY=e.y,r.lean=cs(r.lean,r.car?-e.steer*0.045-e.drift*0.06:e.steer*0.16+e.drift*0.2,9,s);for(let x of r.wheels)if(x.spin.rotation.x+=e.v/0.4*s,x.front)x.steer.rotation.y=-e.steer*0.4+e.drift*0.45;r.yaw=cs(r.yaw,-e.drift*0.48-e.steer*0.1,8,s),r.root.position.set(e.x,e.y+(r.car?0.02:0.32+Math.sin(i*3.1+r.phase)*0.06),e.z),r.root.rotation.set(r.pitch,e.h,r.roll);let c=Math.min(1,(i-r.trickAt)/0.6);r.body.rotation.set(0,r.yaw+(e.spin>0?(1-e.spin/1.1)*Math.PI*4:0),r.lean+(c<1?c*Math.PI*2:0)),r.pilot.rotation.set(Math.sin(i*9+r.phase)*0.025,-e.steer*0.35,e.steer*0.12);for(let x of r.pilot.children)if(x.userData.wing)x.rotation.y=x.userData.wing*(0.5+Math.sin(i*22)*0.35);r.blink=e.safe&&e.spin<=0&&Math.sin(i*38)>0.4,r.flame=cs(r.flame,e.boost>0?r.car?1.7:2.6:r.car?0.001:0.35+Math.abs(e.v)/45,12,s);for(let x of r.flames)x.scale.set(...r.car?[0.45,0.45]:e.boost>0?[1.35,1.35]:[1,1],r.flame*(0.85+Math.random()*0.3));r.shield.visible=e.shield>0&&(e.shield>1.2||Math.sin(i*26)>-0.2),r.shield.material.uniforms.time.value=i,r.under.visible=!e.fall&&!(e.air&&ln.gaps.some(([x,p])=>e.s>x&&e.s<p));let h=[-Math.cos(a.h),Math.sin(a.h)],d=(e.x-a.x)*h[0]+(e.z-a.z)*h[1];e.d=d,r.under.position.set(e.x,a.y+a.bank*d+0.06,e.z),r.under.rotation.set(-Math.atan(a.slope),e.h,-Math.atan(a.bank)),r.under.scale.setScalar(Math.max(0.35,1-Math.max(0,o)*0.12));let u=[Math.sin(e.h+r.yaw),Math.cos(e.h+r.yaw)],g=[-u[1],u[0]],m=(x,p,f)=>ia(e.x-u[0]*x+g[0]*p,e.y+f,e.z-u[1]*x+g[1]*p);r.emit=(r.emit??0)+s*60;while(r.emit>=1){r.emit--;let x=e.v*0.45,p=()=>Math.random()-0.5;if(e.boost>0)for(let f of[-0.46,0.46]){let E=m(2.4,f,0.8);Ut.emit(E.x,E.y,E.z,u[0]*x+p()*3,p()*2,u[1]*x+p()*3,Math.random()<0.5?"#ffb35c":e.color,0.35,0.8)}if(e.drift&&!e.air){let f=m(1.2,e.drift*1.2,0.3),E=_y[e.lvl];for(let S=0;S<1+e.lvl;S++)Ut.emit(f.x,f.y,f.z,u[0]*x*0.6-g[0]*e.drift*5+p()*5,2+Math.random()*4.5,u[1]*x*0.6-g[1]*e.drift*5+p()*5,E,0.4,0.3+e.lvl*0.1,14)}if(r.car&&!e.air&&e.v>12&&Math.random()<(Math.abs(e.d??0)>ln.halfWidth?0.9:0.12)){let f=m(1.6,p()*1.8,0.2);Ut.emit(f.x,f.y,f.z,u[0]*x*0.7+p()*5,2+Math.random()*3,u[1]*x*0.7+p()*5,Jt.theme.dust[Math.random()<0.5?0:1],0.8,0.22,6)}if(e.spin>0&&Math.random()<0.5){let f=m(0,p()*2,1.8);Ut.emit(f.x,f.y,f.z,p()*4,3,p()*4,"#ffd166",0.5,0.4)}}return Ut.trail(e.id,r.car?[m(2.2,-0.74,0.66),m(2.2,0.74,0.66)]:[m(1.5,-1.3,0.62),m(1.5,1.3,0.62)],r.car?"#ff2436":e.color,e.boost>0?1.7:r.car?0:e.v>25?0.55:0),r}function Sy(e,t){let n=Nn.get(e.id);if(!n?.k)return;let i=n.root.position,s=Gn.findIndex((r)=>r.mode==="chase"&&r.id===e.id);switch(e.t){case"spark":Ut.burst(i,"#ffd34d",12,7,{life:0.5,size:0.4});break;case"boost":if(s>=0)Gn[s].kick=1;break;case"hit":Ut.burst(i,"#ff5c7a",40,13),Ut.burst(i,"#ffd166",25,9);break;case"block":Ut.shockwave(i,n.k.color,4),Ut.burst(i,n.k.color,25,10);break;case"wave":Ut.shockwave(i,"#a78bfa"),Ut.shockwave(i,n.k.color,15);break;case"land":Ut.burst(i,"#dfe8ff",16,7,{up:0.15,size:0.6,gravity:3});break;case"bump":Ut.burst(i,"#ffe2a8",10,8,{life:0.35,size:0.25});break;case"trick":n.trickAt=t;break;case"finish":for(let r of["#ffd166","#ff7a3d","#5eead4","#f0359c"])Ut.burst(i,r,45,17,{life:1.6,up:1});break}if(s<0)return;if(Ln.event(e),e.t==="hit"||e.t==="bump"||e.t==="land")Gn[s].shake=Math.max(Gn[s].shake,e.t==="hit"?1:0.35);if(e.t==="lap")Mn.note(s,e.v===Ft.laps?"Letzte Runde!":`Runde ${e.v}`);if(e.t==="finish")Mn.note(s,`${n.k.place}. Platz!`);if(e.t==="hit")Mn.note(s,"Erwischt!","#ff5c7a");if(e.t==="block")Mn.note(s,"Abgewehrt!","#8ff7cf");if(e.t==="trick")Mn.note(s,"Trick!","#5eead4");if(e.t==="item")Mn.note(s,pf[e.v],"#ffffff")}var Gn=[],Ii=1,js=1,by=(e,t)=>({mode:e,id:t,cam:new fn(68,1,0.3,2200),yaw:null,shake:0,kick:0,y:0});function Ey(e){let t,n=e.filter((i)=>!i.bot);if(Ft.phase==="lobby")t=[["orbit","lobby"]];else if(Ft.phase==="finished")t=[["winner",e.find((i)=>i.place===1)?.id]];else{t=n.map((i)=>["chase",i.id]),[Ii,js]=gf(t.length);for(let i=1;t.length<Ii*js;i++)t.push(["watch",`P${i}`])}if(t.length===1)Ii=js=1;Gn=t.map(([i,s])=>Gn.find((r)=>r.mode===i&&r.id===s)??by(i,s)),Mn.layout(Gn,Ii,js),Jt.setShadows(ra[vi].shadows&&Gn.length<=2)}function Ty(e,t,n,i){let s=e.cam;s.aspect=i;let r=Ft.karts.filter((a)=>!a.bot).length;if(e.mode==="orbit"){if(r){let a=yt(ln,5),o=a.h+Math.sin(t*0.22)*0.75,l=Math.min(22,11+r*2.2);s.position.set(a.x+Math.sin(o)*l,a.y+3.6,a.z+Math.cos(o)*l),s.lookAt(a.x,a.y+1.6,a.z),s.setViewOffset(100,100,-14,-4,100,100)}else{let a=yt(ln,t*26,Math.sin(t*0.3)*12),o=yt(ln,t*26+45);s.position.set(a.x,a.y+11+Math.sin(t*0.4)*4,a.z),s.lookAt(o.x,o.y+1,o.z),s.clearViewOffset()}s.fov=58}else{let a=e.mode==="watch"?Ft.karts.find((l)=>l.place===Number(e.id.slice(1)))?.id:e.id,o=Nn.get(a)?.k;if(!o)return;if(e.shown=o,e.mode==="winner"){let l=o.h+Math.PI+Math.sin(t*0.3)*1.2+Math.PI*0.8;s.position.set(o.x+Math.sin(l)*9,o.y+3.2,o.z+Math.cos(l)*9),s.lookAt(o.x,o.y+1.4,o.z),s.setViewOffset(100,100,-18,0,100,100),s.fov=55}else if(e.mode==="watch"){let l=yt(ln,o.s+16,Math.sin(t*0.25)*7);if(l.y+=5.5,!e.pos||e.pos.distanceTo(ia(l.x,l.y,l.z))>60)e.pos=ia(l.x,l.y,l.z);e.pos.lerp(ia(l.x,l.y,l.z),1-Math.exp(-3*n)),s.position.copy(e.pos),s.lookAt(o.x,o.y+1,o.z),s.fov=55}else{if(e.yaw===null||Math.hypot(s.position.x-o.x,s.position.z-o.z)>30)e.yaw=o.h,e.y=o.y;e.yaw+=rs(o.h-o.drift*0.16-e.yaw)*(1-Math.exp(-7.5*n)),e.y=o.fall?e.y:cs(e.y,o.y,12,n);let l=[Math.sin(e.yaw),Math.cos(e.yaw)];e.kick=Math.max(0,e.kick-n*1.2),e.shake=Math.max(0,e.shake-n*2.2);let c=e.shake*e.shake*0.5,h=6.6+Math.abs(o.v)*0.025+e.kick*1.1,d=yt(ln,o.s).slope;s.position.set(o.x-l[0]*h+(Math.random()-0.5)*c,e.y+3.35-d*h*0.6+(Math.random()-0.5)*c,o.z-l[1]*h),s.lookAt(o.x+l[0]*7,e.y+1.3+d*6,o.z+l[1]*7),s.rotateZ(-o.steer*0.018-o.drift*0.03);let u=i<1.1?80:i>2.2?56:66;e.fov=cs(e.fov??u,u+(o.boost>0?14:0)+Math.max(0,o.v-30)*0.3,6,n),s.fov=e.fov}}s.updateProjectionMatrix()}function qf(e){let t=e?e.width:Lt.domElement.width,n=e?e.height:Lt.domElement.height,i=Lt.getPixelRatio();if(Lt.setRenderTarget(e),Lt.autoClear=!0,Gn.forEach((s,r)=>{let a=Math.floor(t/Ii),o=Math.floor(n/js),l=r%Ii*a,c=n-(Math.floor(r/Ii)+1)*o;if(e)e.viewport.set(l,c,a,o),e.scissor.set(l,c,a,o),e.scissorTest=!0,Lt.setRenderTarget(e);else Lt.setViewport(l/i,c/i,a/i,o/i),Lt.setScissor(l/i,c/i,a/i,o/i),Lt.setScissorTest(!0);let h=s.mode==="chase";for(let[g,m]of Nn)m.root.visible=!m.blink&&(!h||g===s.id||m.root.position.distanceTo(s.cam.position)>5.4),m.label.visible=h?g!==s.id&&m.k&&Math.hypot(m.k.x-s.cam.position.x,m.k.z-s.cam.position.z)<75:Ft.phase==="lobby";let d=s.mode==="orbit"||!s.shown?yt(ln,5):s.shown;Jt.focusSun(ia(d.x+Math.sin(d.h)*14,d.y,d.z+Math.cos(d.h)*14)),Jt.followCamera(s.cam.position);let u=o/(2*Math.tan(s.cam.fov*Math.PI/360));Ut.points.material.uniforms.scale.value=u,Jt.setPointScale(u),Lt.render(Jt.scene,s.cam)}),e)e.viewport.set(0,0,t,n),e.scissor.set(0,0,t,n),e.scissorTest=!1;else Lt.setScissorTest(!1)}var Ff=performance.now()/1000,ta=0,uh=new Map;function Yf(){requestAnimationFrame(Yf);let e=performance.now()/1000,t=e-Ff,n=Math.min(0.1,t);if(Ff=e,!Ft||!ei.length||!Jt)return;let i=e-ls-gy,s=yy(i);for(let[c,h]of Nn)if(!Ft.byId.has(c))h.dispose(),Nn.delete(c),Ut.dropTrail(c),Ln.stopEngine(c);Ey(s),s.forEach((c,h)=>My(c,h,s.length,e,n));while(er.length&&er[0].at<=i)Sy(er.shift(),e);for(let c of s){let h=Nn.get(c.id),d=c.hook&&Nn.get(c.hook);if(d)Ut.beam(c.id,h.root.position.clone().setY(h.root.position.y+0.6),d.root.position.clone().setY(d.root.position.y+0.6),e)}let r=new Set(Ft.traps.map((c)=>c.id));for(let c of Ft.traps)if(!na.has(c.id)){let h=Df();h.position.set(c.x,c.y,c.z),Jt.scene.add(h),na.set(c.id,h)}for(let[c,h]of na){if(r.has(c)){h.userData.ring.rotation.set(e*1.7,e*2.3,0);continue}Ut.burst(h.position,"#ff3d6e",30,11),Jt.scene.remove(h),na.delete(c)}Jt.update(e,n,new Set(Ft.taken)),Ut.update(n,e);let a=innerWidth/Ii/(innerHeight/js),o=s.filter((c)=>!c.bot);Gn.forEach((c,h)=>{if(Ty(c,e,n,a),c.mode==="orbit"||c.mode==="winner")return;let d=c.shown;if(!d)return;let u=c.mode==="chase"&&d.v>6&&!d.spin&&Math.cos(d.h-yt(ln,d.s).h)<-0.3;uh.set(c.id,u?(uh.get(c.id)??0)+n:0),Mn.update(h,d,Ft,uh.get(c.id)>0.8)});for(let c of o)Ln.engine(c.id,Math.abs(c.v),c.boost>0,Ft.phase==="playing"||Ft.phase==="countdown",o.length);let l=Ft.phase==="playing"||Ft.phase==="countdown";if(l)Mn.map(s);if(jn)jn.render(n);else qf(null);if(Of&&l&&vi>0&&!document.hidden&&t<1){if(ta=t>0.027777777777777776?ta+t:Math.max(0,ta-t*2),ta>3)ta=0,vi--,ph()}}var sa={sound(){if(!Ln.ctx)Ln.start();else Ln.toggle();document.querySelector('[data-act="sound"]').textContent=Ln.muted?"Ton an (M)":"Ton aus (M)"},quality(){Of=!1,vi=(vi+2)%3,ph(),kn("status").textContent=`Grafik: ${ra[vi].name}`,setTimeout(()=>kn("status").textContent="",1500)},full(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()}};for(let e of document.querySelectorAll("[data-act]"))e.onclick=()=>sa[e.dataset.act]();addEventListener("keydown",(e)=>{let t=e.key.toLowerCase();if(t==="m")sa.sound();if(t==="q")sa.quality();if(t==="f")sa.full()});kn("start").onclick=kn("next").onclick=()=>{if(!Ln.ctx)sa.sound();kf({type:"start_round"})};ph();Wf();Yf();if(tr.has("debug"))window.__kart={sleds:Nn,renderer:Lt,get state(){return Ft},get views(){return Gn}};
