var xd="188";var _d=0,ac=1,vd=2;var us=1,yd=2,ir=3,sr=0,pn=1,_t=2,Si=0,Zr=1,an=2,oc=3,lc=4,Md=5;var rr=100,Sd=101,bd=102,Ed=103,Td=104,wd=200,Ad=201,Rd=202,Cd=203,Id=204,Pd=205,Ld=206,Dd=207,Nd=208,Ud=209,Fd=210,Od=211,Bd=212,zd=213,Hd=214,Gd=0,kd=1,Wd=2,cc=3,Vd=4,Xd=5,qd=6,Yd=7,Zd=0,$d=1,Jd=2,ci=0,$r=1,Jr=2,Kr=3,ds=4,Qr=5,jr=6,ea=7;var fs=301,Hi=302,ta=303,na=304,mo=1000,go=1001,Kd=1002,Cn=1003,xo=1004;var hc=1005;var Tn=1006,Qd=1007;var Gi=1008;var Jn=1009,jd=1010,ef=1011,ia=1012,uc=1013,ki=1014,On=1015,jt=1016,dc=1017,fc=1018,ps=1020,tf=35902,nf=35899,sf=1021,rf=1022,Kn=1023,ms=1026,bi=1027,af=1028,pc=1029,gs=1030,mc=1031;var gc=1033,_o=33776,vo=33777,yo=33778,Mo=33779,xc=35840,_c=35841,vc=35842,yc=35843,Mc=36196,Sc=37492,bc=37496,Ec=37488,Tc=37489,So=37490,wc=37491,Ac=37808,Rc=37809,Cc=37810,Ic=37811,Pc=37812,Lc=37813,Dc=37814,Nc=37815,Uc=37816,Fc=37817,Oc=37818,Bc=37819,zc=37820,Hc=37821,Gc=36492,kc=36494,Wc=36495,Vc=36283,Xc=36284,bo=36285,qc=36286;var Yc=0,of=1,xs="",ar="srgb",Zc="srgb-linear",$c="linear",wt="srgb";var lf=512,cf=513,hf=514,Jc=515,uf=516,df=517,Kc=518,Qc=519;var or=35048;var jc="300 es",eh=2000;function Mm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Sm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Sm.Float16Array=Float16Array;function bm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function kr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ff(){let e=kr("canvas");return e.style.display="block",e}var Pu={},js=null;function Wr(...e){let t="THREE."+e.shift();if(js)js("log",t,...e);else console.log(t,...e)}function pf(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ze(...e){e=pf(e);let t="THREE."+e.shift();if(js)js("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Ye(...e){e=pf(e);let t="THREE."+e.shift();if(js)js("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Fn(...e){let t=e.join(" ");if(t in Pu)return;Pu[t]=!0,Ze(...e)}function mf(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var gf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ei{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lu=1234567,Br=Math.PI/180,er=180/Math.PI;function Ti(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[n&63|128]+dn[n>>8&255]+"-"+dn[n>>16&255]+dn[n>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function at(e,t,n){return Math.max(t,Math.min(n,e))}function th(e,t){return(e%t+t)%t}function Em(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Tm(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function zr(e,t,n){return(1-n)*e+n*t}function wm(e,t,n,i){return zr(e,t,1-Math.exp(-n*i))}function Am(e,t=1){return t-Math.abs(th(e,t*2)-t)}function Rm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Cm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Im(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Pm(e,t){return e+Math.random()*(t-e)}function Lm(e){return e*(0.5-Math.random())}function Dm(e){if(e!==void 0)Lu=e;let t=Lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nm(e){return e*Br}function Um(e){return e*er}function Fm(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Om(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function sa(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Bm(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),g=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*p,l*g,o*c);break;case"YXY":e.set(l*g,o*h,l*p,o*c);break;case"ZYZ":e.set(l*p,l*g,o*h,o*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Eo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Eo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function ih(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Eo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var In={DEG2RAD:Br,RAD2DEG:er,generateUUID:Ti,clamp:at,euclideanModulo:th,mapLinear:Em,inverseLerp:Tm,lerp:zr,damp:wm,pingpong:Am,smoothstep:Rm,smootherstep:Cm,randInt:Im,randFloat:Pm,randFloatSpread:Lm,seededRandom:Dm,degToRad:Nm,radToDeg:Um,isPowerOfTwo:Fm,ceilPowerOfTwo:Om,floorPowerOfTwo:sa,setQuaternionFromProperEuler:Bm,normalize:ih,denormalize:nh};class ae{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],g=s[r+2],p=s[r+3];if(h!==p||o!==d||l!==u||c!==g){let _=o*d+l*u+c*g+h*p;if(_<0)d=-d,u=-u,g=-g,p=-p,_=-_;let m=1-a;if(_<0.9995){let f=Math.acos(_),M=Math.sin(f);m=Math.sin(m*f)/M,a=Math.sin(a*f)/M,o=o*m+d*a,l=l*m+u*a,c=c*m+g*a,h=h*m+p*a}else{o=o*m+d*a,l=l*m+u*a,c=c*m+g*a,h=h*m+p*a;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],g=s[r+3];return e[t]=a*g+c*h+o*u-l*d,e[t+1]=o*g+c*d+l*h-a*u,e[t+2]=l*g+c*u+a*d-o*h,e[t+3]=c*g-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h-d*u*g;break;case"YXZ":this._x=d*c*h+l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h+d*u*g;break;case"ZXY":this._x=d*c*h-l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h-d*u*g;break;case"ZYX":this._x=d*c*h-l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h+d*u*g;break;case"YZX":this._x=d*c*h+l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h-d*u*g;break;case"XZY":this._x=d*c*h-l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h+d*u*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Il.copy(this).projectOnVector(e),this.sub(Il)}reflect(e){return this.sub(Il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Il=new L,Du=new mn;class et{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],g=n[8],p=i[0],_=i[3],m=i[6],f=i[1],M=i[4],S=i[7],y=i[2],b=i[5],w=i[8];return s[0]=r*p+a*f+o*y,s[3]=r*_+a*M+o*b,s[6]=r*m+a*S+o*w,s[1]=l*p+c*f+h*y,s[4]=l*_+c*M+h*b,s[7]=l*m+c*S+h*w,s[2]=d*p+u*f+g*y,s[5]=d*_+u*M+g*b,s[8]=d*m+u*S+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,g=t*h+n*d+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return e[0]=h*p,e[1]=(i*l-c*n)*p,e[2]=(a*n-i*r)*p,e[3]=d*p,e[4]=(c*t-i*o)*p,e[5]=(i*s-a*t)*p,e[6]=u*p,e[7]=(n*o-l*t)*p,e[8]=(r*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Pl=new et,Nu=new et().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Uu=new et().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function zm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var dt=zm();function Mi(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Qs(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ns;class sh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ns===void 0)Ns=kr("canvas");Ns.width=e.width,Ns.height=e.height;let i=Ns.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Mi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Mi(t[n]/255)*255);else t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Hm=0;class ra{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ll(i[r].image));else s.push(Ll(i[r]))}else s=Ll(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ll(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return sh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Ze("Texture: Unable to serialize Texture."),{}}var Gm=0,Dl=new L;class rn extends Ei{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=rn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ti(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=300;rn.DEFAULT_ANISOTROPY=1;class Pt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],g=o[9],p=o[2],_=o[6],m=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-p)<0.01&&Math.abs(g-_)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+p)<0.1&&Math.abs(g+_)<0.1&&Math.abs(l+u+m-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,S=(u+1)/2,y=(m+1)/2,b=(c+d)/4,w=(h+p)/4,x=(g+_)/4;if(M>S&&M>y)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=b/n,s=w/n;else if(S>y)if(S<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(S),n=b/i,s=x/i;else if(y<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(y),n=w/s,i=x/s;return this.set(n,i,s,t),this}let f=Math.sqrt((_-g)*(_-g)+(h-p)*(h-p)+(d-c)*(d-c));if(Math.abs(f)<0.001)f=1;return this.x=(_-g)/f,this.y=(h-p)/f,this.z=(d-c)/f,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rh extends Ei{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new rn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ra(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yt extends rh{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class To extends rn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ah extends rn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class xt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,g,p,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,g,p,_)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,g,p,_){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=l,m[6]=c,m[10]=h,m[14]=d,m[3]=u,m[7]=g,m[11]=p,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Us.setFromMatrixColumn(e,0).length(),s=1/Us.setFromMatrixColumn(e,1).length(),r=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,g=a*c,p=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+g*l,t[5]=d-p*l,t[9]=-a*o,t[2]=p-d*l,t[6]=g+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,g=l*c,p=l*h;t[0]=d+p*a,t[4]=g*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-g,t[6]=p+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,g=l*c,p=l*h;t[0]=d-p*a,t[4]=-r*h,t[8]=g+u*a,t[1]=u+g*a,t[5]=r*c,t[9]=p-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,g=a*c,p=a*h;t[0]=o*c,t[4]=g*l-u,t[8]=d*l+p,t[1]=o*h,t[5]=p*l+d,t[9]=u*l-g,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,g=a*o,p=a*l;t[0]=o*c,t[4]=p-d*h,t[8]=g*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+g,t[10]=d-p*h}else if(e.order==="XZY"){let d=r*o,u=r*l,g=a*o,p=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+p,t[5]=r*c,t[9]=u*h-g,t[2]=g*h-u,t[6]=a*c,t[10]=p*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(km,e,Wm)}lookAt(e,t,n){let i=this.elements;if(An.subVectors(e,t),An.lengthSq()===0)An.z=1;if(An.normalize(),Fi.crossVectors(n,An),Fi.lengthSq()===0){if(Math.abs(n.z)===1)An.x+=0.0001;else An.z+=0.0001;An.normalize(),Fi.crossVectors(n,An)}return Fi.normalize(),Na.crossVectors(An,Fi),i[0]=Fi.x,i[4]=Na.x,i[8]=An.x,i[1]=Fi.y,i[5]=Na.y,i[9]=An.y,i[2]=Fi.z,i[6]=Na.z,i[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],g=n[2],p=n[6],_=n[10],m=n[14],f=n[3],M=n[7],S=n[11],y=n[15],b=i[0],w=i[4],x=i[8],v=i[12],A=i[1],F=i[5],C=i[9],z=i[13],P=i[2],I=i[6],k=i[10],W=i[14],H=i[3],G=i[7],D=i[11],O=i[15];return s[0]=r*b+a*A+o*P+l*H,s[4]=r*w+a*F+o*I+l*G,s[8]=r*x+a*C+o*k+l*D,s[12]=r*v+a*z+o*W+l*O,s[1]=c*b+h*A+d*P+u*H,s[5]=c*w+h*F+d*I+u*G,s[9]=c*x+h*C+d*k+u*D,s[13]=c*v+h*z+d*W+u*O,s[2]=g*b+p*A+_*P+m*H,s[6]=g*w+p*F+_*I+m*G,s[10]=g*x+p*C+_*k+m*D,s[14]=g*v+p*z+_*W+m*O,s[3]=f*b+M*A+S*P+y*H,s[7]=f*w+M*F+S*I+y*G,s[11]=f*x+M*C+S*k+y*D,s[15]=f*v+M*z+S*W+y*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],g=e[3],p=e[7],_=e[11],m=e[15],f=o*u-l*d,M=a*u-l*h,S=a*d-o*h,y=r*u-l*c,b=r*d-o*c,w=r*h-a*c;return t*(p*f-_*M+m*S)-n*(g*f-_*y+m*b)+i*(g*M-p*y+m*w)-s*(g*S-p*b+_*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],g=e[12],p=e[13],_=e[14],m=e[15],f=t*a-n*r,M=t*o-i*r,S=t*l-s*r,y=n*o-i*a,b=n*l-s*a,w=i*l-s*o,x=c*p-h*g,v=c*_-d*g,A=c*m-u*g,F=h*_-d*p,C=h*m-u*p,z=d*m-u*_,P=f*z-M*C+S*F+y*A-b*v+w*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/P;return e[0]=(a*z-o*C+l*F)*I,e[1]=(i*C-n*z-s*F)*I,e[2]=(p*w-_*b+m*y)*I,e[3]=(d*b-h*w-u*y)*I,e[4]=(o*A-r*z-l*v)*I,e[5]=(t*z-i*A+s*v)*I,e[6]=(_*S-g*w-m*M)*I,e[7]=(c*w-d*S+u*M)*I,e[8]=(r*C-a*A+l*x)*I,e[9]=(n*A-t*C-s*x)*I,e[10]=(g*b-p*S+m*f)*I,e[11]=(h*S-c*b-u*f)*I,e[12]=(a*v-r*F-o*x)*I,e[13]=(t*F-n*v+i*x)*I,e[14]=(p*M-g*y-_*f)*I,e[15]=(c*y-h*M+d*f)*I,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,g=s*h,p=r*c,_=r*h,m=a*h,f=o*l,M=o*c,S=o*h,{x:y,y:b,z:w}=n;return i[0]=(1-(p+m))*y,i[1]=(u+S)*y,i[2]=(g-M)*y,i[3]=0,i[4]=(u-S)*b,i[5]=(1-(d+m))*b,i[6]=(_+f)*b,i[7]=0,i[8]=(g+M)*w,i[9]=(_-f)*w,i[10]=(1-(d+p))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Us.set(i[0],i[1],i[2]).length(),a=Us.set(i[4],i[5],i[6]).length(),o=Us.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Xn.copy(this);let l=1/r,c=1/a,h=1/o;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=c,Xn.elements[5]*=c,Xn.elements[6]*=c,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),g,p;if(o)g=s/(r-s),p=r*s/(r-s);else if(a===2000)g=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===2001)g=-r/(r-s),p=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),g,p;if(o)g=1/(r-s),p=r/(r-s);else if(a===2000)g=-2/(r-s),p=-(r+s)/(r-s);else if(a===2001)g=-1/(r-s),p=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Us=new L,Xn=new xt,km=new L(0,0,0),Wm=new L(1,1,1),Fi=new L,Na=new L,An=new L,Fu=new xt,Ou=new mn;class $n{constructor(e=0,t=0,n=0,i=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(at(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(at(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(at(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-at(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class wo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Vm=0,Bu=new L,Fs=new mn,gi=new xt,Ua=new L,Rr=new L,Xm=new L,qm=new mn,zu=new L(1,0,0),Hu=new L(0,1,0),Gu=new L(0,0,1),ku={type:"added"},Ym={type:"removed"},Os={type:"childadded",child:null},Nl={type:"childremoved",child:null},Ul=!0,Fl=!0;class Et extends Ei{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();let e=new L,t=new $n,n=new mn,i=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xt},normalMatrix:{value:new et}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Ul,this.matrixWorldAutoUpdate=Fl,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(Hu,e)}rotateZ(e){return this.rotateOnAxis(Gu,e)}translateOnAxis(e,t){return Bu.copy(e).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(Hu,e)}translateZ(e){return this.translateOnAxis(Gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Ua.copy(e);else Ua.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)gi.lookAt(Rr,Ua,this.up);else gi.lookAt(Ua,Rr,this.up);if(this.quaternion.setFromRotationMatrix(gi),i)gi.extractRotation(i.matrixWorld),Fs.setFromRotationMatrix(gi),this.quaternion.premultiply(Fs.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Ye("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ku),Os.child=e,this.dispatchEvent(Os),Os.child=null;else Ye("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ym),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld);return e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ku),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),g=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(g.length>0)n.nodes=g}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ul=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fl=e}}Et.DEFAULT_UP=new L(0,1,0);class It extends Et{constructor(){super();this.isGroup=!0,this.type="Group"}}var Zm={type:"move"};class aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let p of e.hand.values()){let _=t.getJointPose(p,n),m=this._getHandJoint(l,p);if(_!==null)m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius;m.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,g=0.005;if(l.inputState.pinching&&d>u+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Zm)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},is={h:0,s:0,l:0};function Ol(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class de{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=th(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ol(r,s,e+0.3333333333333333),this.g=Ol(r,s,e),this.b=Ol(r,s,e-0.3333333333333333)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ze("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=xf[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Ze("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return dt.workingToColorSpace(fn.copy(this),e),Math.round(at(fn.r*255,0,255))*65536+Math.round(at(fn.g*255,0,255))*256+Math.round(at(fn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(fn.copy(this),t);let{r:n,g:i,b:s}=fn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e="srgb"){dt.workingToColorSpace(fn.copy(this),e);let{r:t,g:n,b:i}=fn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(qn),e.getHSL(is),qn.s===0)qn.h=is.h;if(is.s===0)is.h=qn.h;let n=zr(qn.h,is.h,t),i=zr(qn.s,is.s,t),s=zr(qn.l,is.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var fn=new de;de.NAMES=xf;class oa{constructor(e,t=0.00025){this.isFogExp2=!0,this.name="",this.color=new de(e),this.density=t}clone(){return new oa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class la extends Et{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Yn=new L,xi=new L,Bl=new L,_i=new L,Bs=new L,zs=new L,Wu=new L,zl=new L,Hl=new L,Gl=new L,kl=new Pt,Wl=new Pt,Vl=new Pt;class li{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yn.subVectors(e,t),i.cross(Yn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Yn.subVectors(i,t),xi.subVectors(n,t),Bl.subVectors(e,t);let r=Yn.dot(Yn),a=Yn.dot(xi),o=Yn.dot(Bl),l=xi.dot(xi),c=xi.dot(Bl),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,g=(r*c-a*o)*d;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,_i)===null)return!1;return _i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,_i)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,_i.x),o.addScaledVector(r,_i.y),o.addScaledVector(a,_i.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return kl.setScalar(0),Wl.setScalar(0),Vl.setScalar(0),kl.fromBufferAttribute(e,t),Wl.fromBufferAttribute(e,n),Vl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(kl,s.x),r.addScaledVector(Wl,s.y),r.addScaledVector(Vl,s.z),r}static isFrontFacing(e,t,n,i){return Yn.subVectors(n,t),xi.subVectors(e,t),Yn.cross(xi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Yn.cross(xi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return li.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Bs.subVectors(i,n),zs.subVectors(s,n),zl.subVectors(e,n);let o=Bs.dot(zl),l=zs.dot(zl);if(o<=0&&l<=0)return t.copy(n);Hl.subVectors(e,i);let c=Bs.dot(Hl),h=zs.dot(Hl);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Bs,r);Gl.subVectors(e,s);let u=Bs.dot(Gl),g=zs.dot(Gl);if(g>=0&&u<=g)return t.copy(s);let p=u*l-o*g;if(p<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(zs,a);let _=c*g-u*h;if(_<=0&&h-c>=0&&u-g>=0)return Wu.subVectors(s,i),a=(h-c)/(h-c+(u-g)),t.copy(i).addScaledVector(Wu,a);let m=1/(_+p+d);return r=p*m,a=d*m,t.copy(n).addScaledVector(Bs,r).addScaledVector(zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Qn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Zn);else Zn.fromBufferAttribute(s,r);Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Fa.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Fa.copy(n.boundingBox)}Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Cr),Oa.subVectors(this.max,Cr),Hs.subVectors(e.a,Cr),Gs.subVectors(e.b,Cr),ks.subVectors(e.c,Cr),!Xl($m,Hs,Gs,ks,Oa))return!1;Oi.subVectors(Gs,Hs),Bi.subVectors(ks,Gs),ss.subVectors(Hs,ks);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ss.z,ss.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ss.z,0,-ss.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ss.y,ss.x,0];if(!Xl(t,Hs,Gs,ks,Oa))return!1;return Ba.crossVectors(Oi,Bi),t=[Ba.x,Ba.y,Ba.z],Xl(t,Hs,Gs,ks,Oa)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Zn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var vi=[new L,new L,new L,new L,new L,new L,new L,new L],Zn=new L,Fa=new Qn,Hs=new L,Gs=new L,ks=new L,Oi=new L,Bi=new L,ss=new L,Cr=new L,Oa=new L,Ba=new L,rs=new L,$m=[1,0,0,0,1,0,0,0,1];function Xl(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){rs.fromArray(e,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=n.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qt=new L,za=new ae,Jm=0;class Ut extends Ei{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Eo(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ih(e,this.array)}}class ca extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ha extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Be extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Km=new Qn,Ir=new L,ql=new L;class hi{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Km.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Ir,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(ql)),this.expandByPoint(Ir.copy(e.center).sub(ql));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Qm=0,Un=new xt,Yl=new Et,Ws=new L,Rn=new Qn,Pr=new Qn,ri=new L,Ha=new L,Ga=new L;class gt extends Ei{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Mm(e))?ha:ca)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Qn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Rn.setFromBufferAttribute(s),this.morphTargetsRelative)Ha.addVectors(this.boundingBox.min,Rn.min),Ga.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ha),this.boundingBox.expandByPoint(Ga);else this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new hi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Pr.setFromBufferAttribute(a),this.morphTargetsRelative)Ha.addVectors(Rn.min,Pr.min),Ga.addVectors(Rn.max,Pr.max),Rn.expandByPoint(Ha),Rn.expandByPoint(Ga);else Rn.expandByPoint(Pr.min),Rn.expandByPoint(Pr.max)}Rn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)ri.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ri));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(ri.fromBufferAttribute(a,l),o)Ws.fromBufferAttribute(e,l),ri.add(Ws);i=Math.max(i,n.distanceToSquared(ri))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new L,o[v]=new L;let c=new L,h=new L,d=new L,u=new ae,g=new ae,p=new ae,_=new L,m=new L;function f(v,A,F){l[v]=l[A]=l[F]=1,c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,F),u.fromBufferAttribute(s,v),g.fromBufferAttribute(s,A),p.fromBufferAttribute(s,F),h.sub(c),d.sub(c),g.sub(u),p.sub(u);let C=1/(g.x*p.y-p.x*g.y);if(!isFinite(C))return;_.copy(h).multiplyScalar(p.y).addScaledVector(d,-g.y).multiplyScalar(C),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-p.x).multiplyScalar(C),a[v].add(_),a[A].add(_),a[F].add(_),o[v].add(m),o[A].add(m),o[F].add(m)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let v=0,A=M.length;v<A;++v){let F=M[v],{start:C,count:z}=F;for(let P=C,I=Math.min(e.count,C+z);P<I;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new L,y=new L,b=new L,w=new L;function x(v){b.fromBufferAttribute(i,v),w.copy(b);let A=a[v];if(S.copy(A),S.sub(b.multiplyScalar(b.dot(A))).normalize(),S.lengthSq()===0){if(Math.abs(w.x)<0.9)S.set(1,0,0);else S.set(0,1,0);S.crossVectors(w,S).normalize()}y.crossVectors(w,A);let C=y.dot(o[v])<0?-1:1;r.setXYZW(v,S.x,S.y,S.z,C)}for(let v=0,A=n.count;v<A;++v)if(l[v])x(v);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new L,s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),p=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),a.add(c),o.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ri.fromBufferAttribute(e,t),ri.normalize(),e.setXYZ(t,ri.x,ri.y,ri.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,g=0;for(let p=0,_=o.length;p<_;p++){if(a.isInterleavedBufferAttribute)u=o[p]*a.data.stride+a.offset;else u=o[p]*c;for(let m=0;m<c;m++)d[g++]=l[u++]}return new Ut(d,c,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new gt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ao{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=Vu(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=Vu(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Vu(e){if(e.buffer._uuid===void 0)e.buffer._uuid=Ti();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var vn=new L;class tr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Eo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new tr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ih(e,this.data.array)}}var Zl=new L,jm=new L,e0=new et;class oi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Zl.subVectors(n,t).cross(jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Zl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||e0.getNormalMatrix(e),i=this.coplanarPoint(Zl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var t0=0;class jn extends Ei{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new de().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new oi().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ae().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class ua extends jn{constructor(e){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Vs,Lr=new L,Xs=new L,qs=new L,Ys=new ae,Dr=new ae,_f=new xt,ka=new L,Nr=new L,Wa=new L,Xu=new ae,$l=new ae,qu=new ae;class Ro extends Et{constructor(e=new ua){super();if(this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new gt;let t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new Ao(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new tr(n,3,0,!1)),Vs.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new ae(0.5,0.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){if(e.camera===null)Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Xs.setFromMatrixScale(this.matrixWorld),_f.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Xs.multiplyScalar(-qs.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;Va(ka.set(-0.5,-0.5,0),qs,r,Xs,i,s),Va(Nr.set(0.5,-0.5,0),qs,r,Xs,i,s),Va(Wa.set(0.5,0.5,0),qs,r,Xs,i,s),Xu.set(0,0),$l.set(1,0),qu.set(1,1);let a=e.ray.intersectTriangle(ka,Nr,Wa,!1,Lr);if(a===null){if(Va(Nr.set(-0.5,0.5,0),qs,r,Xs,i,s),$l.set(0,1),a=e.ray.intersectTriangle(ka,Wa,Nr,!1,Lr),a===null)return}let o=e.ray.origin.distanceTo(Lr);if(o<e.near||o>e.far)return;t.push({distance:o,point:Lr.clone(),uv:li.getInterpolation(Lr,ka,Nr,Wa,Xu,$l,qu,new ae),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Va(e,t,n,i,s,r){if(Ys.subVectors(e,n).addScalar(0.5).multiply(i),s!==void 0)Dr.x=r*Ys.x-s*Ys.y,Dr.y=s*Ys.x+r*Ys.y;else Dr.copy(Ys);e.copy(t),e.x+=Dr.x,e.y+=Dr.y,e.applyMatrix4(_f)}var yi=new L,Jl=new L,Xa=new L,qa=new L;class Co{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Jl.copy(e).add(t).multiplyScalar(0.5),Xa.copy(t).sub(e).normalize(),qa.copy(this.origin).sub(Jl);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Xa),a=qa.dot(this.direction),o=-qa.dot(Xa),l=qa.lengthSq(),c=Math.abs(1-r*r),h,d,u,g;if(c>0)if(h=r*o-a,d=r*a-o,g=s*c,h>=0)if(d>=-g)if(d<=g){let p=1/c;h*=p,d*=p,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-g)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=g)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Jl).addScaledVector(Xa,d);return u}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),i=yi.dot(yi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,g=t.x-r.x,p=t.y-r.y,_=t.z-r.z,m=n.x-r.x,f=n.y-r.y,M=n.z-r.z,S=Math.abs(o),y=Math.abs(l),b=Math.abs(c),w,x,v,A,F,C,z,P,I,k,W,H;if(S>=y&&S>=b)if(v=o,C=h,I=g,H=m,o>=0)w=l,x=c,A=d,F=u,z=p,P=_,k=f,W=M;else w=c,x=l,A=u,F=d,z=_,P=p,k=M,W=f;else if(y>=b)if(v=l,C=d,I=p,H=f,l>=0)w=c,x=o,A=u,F=h,z=_,P=g,k=M,W=m;else w=o,x=c,A=h,F=u,z=g,P=_,k=m,W=M;else if(v=c,C=u,I=_,H=M,c>=0)w=o,x=l,A=h,F=d,z=g,P=p,k=m,W=f;else w=l,x=o,A=d,F=h,z=p,P=g,k=f,W=m;if(v===0)return null;let G=w/v,D=x/v,O=1/v,K=A-G*C,te=F-D*C,q=z-G*I,re=P-D*I,fe=k-G*H,Re=W-D*H,Le=fe*re-Re*q,_e=K*Re-te*fe,tt=q*te-re*K;if(i){if(Le<0||_e<0||tt<0)return null}else if((Le<0||_e<0||tt<0)&&(Le>0||_e>0||tt>0))return null;let nt=Le+_e+tt;if(nt===0)return null;let Z=O*(Le*C+_e*I+tt*H);if(nt>0?Z<0:Z>0)return null;return this.at(Z/nt,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ft extends jn{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Yu=new xt,as=new Co,Ya=new hi,Zu=new L,Za=new L,$a=new L,Ja=new L,$u=new L,Ju=new L,Ku=new L,Ka=new ae,Qa=new ae,ja=new ae,Kl=new Pt,eo=new Pt,Qu=new L,to=new L;class it extends Et{constructor(e=new gt,t=new Ft){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){eo.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(Kl.fromBufferAttribute(r[l],t),a)eo.addScaledVector(Kl,h);else eo.addScaledVector(Kl.sub(n),h)}n.add(eo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),as.copy(e.ray).recast(e.near),Ya.containsPoint(as.origin)===!1){if(as.intersectSphere(Ya,Zu)===null)return;if(as.origin.distanceToSquared(Zu)>(e.far-e.near)**2)return}if(Yu.copy(s).invert(),as.copy(e.ray).applyMatrix4(Yu),n.boundingBox!==null){if(as.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,as)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let g=0,p=d.length;g<p;g++){let _=d[g],m=r[_.materialIndex],f=Math.max(_.start,u.start),M=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let S=f,y=M;S<y;S+=3){let b=a.getX(S),w=a.getX(S+1),x=a.getX(S+2);if(i=no(this,m,e,n,l,c,h,b,w,x),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),p=Math.min(a.count,u.start+u.count);for(let _=g,m=p;_<m;_+=3){let f=a.getX(_),M=a.getX(_+1),S=a.getX(_+2);if(i=no(this,r,e,n,l,c,h,f,M,S),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,p=d.length;g<p;g++){let _=d[g],m=r[_.materialIndex],f=Math.max(_.start,u.start),M=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let S=f,y=M;S<y;S+=3){let b=S,w=S+1,x=S+2;if(i=no(this,m,e,n,l,c,h,b,w,x),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),p=Math.min(o.count,u.start+u.count);for(let _=g,m=p;_<m;_+=3){let f=_,M=_+1,S=_+2;if(i=no(this,r,e,n,l,c,h,f,M,S),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function n0(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;to.copy(o),to.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(to);if(c<n.near||c>n.far)return null;return{distance:c,point:to.clone(),object:e}}function no(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Za),e.getVertexAttribute("position",l,$a),e.getVertexAttribute("position",c,Ja);let h=n0(e,t,n,i,Za,$a,Ja,Qu);if(h){let d=new L;if(li.getBarycoord(Qu,Za,$a,Ja,d),s)e.getVertexAttribute("uv",o,Ka),e.getVertexAttribute("uv",l,Qa),e.getVertexAttribute("uv",c,ja),h.uv=new ae().addScaledVector(Ka,d.x).addScaledVector(Qa,d.y).addScaledVector(ja,d.z);if(r)e.getVertexAttribute("uv1",o,Ka),e.getVertexAttribute("uv1",l,Qa),e.getVertexAttribute("uv1",c,ja),h.uv1=new ae().addScaledVector(Ka,d.x).addScaledVector(Qa,d.y).addScaledVector(ja,d.z);if(a){if(e.getVertexAttribute("normal",o,$u),e.getVertexAttribute("normal",l,Ju),e.getVertexAttribute("normal",c,Ku),h.normal=new L().addScaledVector($u,d.x).addScaledVector(Ju,d.y).addScaledVector(Ku,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new L,materialIndex:0};li.getNormal(Za,$a,Ja,u.normal),h.face=u,h.barycoord=d}return h}class lr extends rn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vr extends Ut{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Zs=new xt,ju=new xt,io=[],ed=new Qn,i0=new xt,Ur=new it,Fr=new hi;class en extends it{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,i0)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Qn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),ed.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new hi;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Fr.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Zs),ju.multiplyMatrices(n,Zs),Ur.matrixWorld=ju,Ur.raycast(e,io);for(let r=0,a=io.length;r<a;r++){let o=io[r];o.instanceId=s,o.object=this,t.push(o)}io.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new lr(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var os=new hi,s0=new ae(0.5,0.5),so=new L;class cs{constructor(e=new oi,t=new oi,n=new oi,i=new oi,s=new oi,r=new oi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],g=s[8],p=s[9],_=s[10],m=s[11],f=s[12],M=s[13],S=s[14],y=s[15];if(i[0].setComponents(l-r,u-c,m-g,y-f).normalize(),i[1].setComponents(l+r,u+c,m+g,y+f).normalize(),i[2].setComponents(l+a,u+h,m+p,y+M).normalize(),i[3].setComponents(l-a,u-h,m-p,y-M).normalize(),n)i[4].setComponents(o,d,_,S).normalize(),i[5].setComponents(l-o,u-d,m-_,y-S).normalize();else if(i[4].setComponents(l-o,u-d,m-_,y-S).normalize(),t===2000)i[5].setComponents(l+o,u+d,m+_,y+S).normalize();else if(t===2001)i[5].setComponents(o,d,_,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=s0.distanceTo(e.center);return os.radius=0.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(so.x=i.normal.x>0?e.max.x:e.min.x,so.y=i.normal.y>0?e.max.y:e.min.y,so.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var td=new xt;class Io{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(td.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new cs;n[i].setFromProjectionMatrix(td,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new cs;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Io().copy(this)}}class oh extends jn{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var nd=new xt,nc=new Co,ro=new hi,ao=new L;class cr extends Et{constructor(e=new gt,t=new oh){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(ro.copy(n.boundingSphere),ro.applyMatrix4(i),ro.radius+=s,e.ray.intersectsSphere(ro)===!1)return;nd.copy(i).invert(),nc.copy(e.ray).applyMatrix4(nd);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let g=d,p=u;g<p;g++){let _=l.getX(g);ao.fromBufferAttribute(h,_),id(ao,_,o,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let g=d,p=u;g<p;g++)ao.fromBufferAttribute(h,g),id(ao,g,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function id(e,t,n,i,s,r,a){let o=nc.distanceSqToPoint(e);if(o<n){let l=new L;nc.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Po extends rn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hr extends rn{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wi extends rn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Lo extends Wi{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Do extends rn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class je extends gt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2));function g(p,_,m,f,M,S,y,b,w,x,v){let A=S/w,F=y/x,C=S/2,z=y/2,P=b/2,I=w+1,k=x+1,W=0,H=0,G=new L;for(let D=0;D<k;D++){let O=D*F-z;for(let K=0;K<I;K++){let te=K*A-C;G[p]=te*f,G[_]=O*M,G[m]=P,l.push(G.x,G.y,G.z),G[p]=0,G[_]=0,G[m]=b>0?1:-1,c.push(G.x,G.y,G.z),h.push(K/w),h.push(1-D/x),W+=1}}for(let D=0;D<x;D++)for(let O=0;O<w;O++){let K=d+O+I*D,te=d+O+I*(D+1),q=d+(O+1)+I*(D+1),re=d+(O+1)+I*D;o.push(K,te,re),o.push(te,q,re),H+=6}a.addGroup(u,H,v),u+=H,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wi extends gt{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],o=[],l=[],c=t/2,h=Math.PI/2*e,d=t,u=2*h+d,g=n*2+s,p=i+1,_=new L,m=new L;for(let f=0;f<=g;f++){let M=0,S=0,y=0,b=0;if(f<=n){let v=f/n,A=v*Math.PI/2;S=-c-e*Math.cos(A),y=e*Math.sin(A),b=-e*Math.cos(A),M=v*h}else if(f<=n+s){let v=(f-n)/s;S=-c+v*t,y=e,b=0,M=h+v*d}else{let v=(f-n-s)/n,A=v*Math.PI/2;S=c+e*Math.sin(A),y=e*Math.cos(A),b=e*Math.sin(A),M=h+d+v*h}let w=Math.max(0,Math.min(1,M/u)),x=0;if(f===0)x=-0.5/i;else if(f===g)x=0.5/i;for(let v=0;v<=i;v++){let A=v/i,F=A*Math.PI*2,C=Math.sin(F),z=Math.cos(F);m.x=-y*z,m.y=S,m.z=y*C,a.push(m.x,m.y,m.z),_.set(-y*z,b,y*C),_.normalize(),o.push(_.x,_.y,_.z),l.push(A+x,w)}if(f>0){let v=(f-1)*p;for(let A=0;A<i;A++){let F=v+A,C=v+A+1,z=f*p+A,P=f*p+A+1;r.push(F,C,z),r.push(C,P,z)}}}this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ei extends gt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new L,c=new ae;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qe extends gt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],g=0,p=[],_=n/2,m=0;if(f(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(c),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(u,2));function f(){let S=new L,y=new L,b=0,w=(t-e)/n;for(let x=0;x<=s;x++){let v=[],A=x/s,F=A*(t-e)+e;for(let C=0;C<=i;C++){let z=C/i,P=z*o+a,I=Math.sin(P),k=Math.cos(P);y.x=F*I,y.y=-A*n+_,y.z=F*k,h.push(y.x,y.y,y.z),S.set(I,w,k).normalize(),d.push(S.x,S.y,S.z),u.push(z,1-A),v.push(g++)}p.push(v)}for(let x=0;x<i;x++)for(let v=0;v<s;v++){let A=p[v][x],F=p[v+1][x],C=p[v+1][x+1],z=p[v][x+1];if(e>0||v!==0)c.push(A,F,z),b+=3;if(t>0||v!==s-1)c.push(F,C,z),b+=3}l.addGroup(m,b,0),m+=b}function M(S){let y=g,b=new ae,w=new L,x=0,v=S===!0?e:t,A=S===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,_*A,0),d.push(0,A,0),u.push(0.5,0.5),g++;let F=g;for(let C=0;C<=i;C++){let P=C/i*o+a,I=Math.cos(P),k=Math.sin(P);w.x=v*k,w.y=_*A,w.z=v*I,h.push(w.x,w.y,w.z),d.push(0,A,0),b.x=I*0.5+0.5,b.y=k*0.5*A+0.5,u.push(b.x,b.y),g++}for(let C=0;C<i;C++){let z=y+C,P=F+C;if(S===!0)c.push(P,P+1,z);else c.push(P+1,P,z);x+=3}l.addGroup(m,x,S===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zt extends qe{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Zt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ur extends gt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(s.slice(),3)),this.setAttribute("uv",new Be(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let M=new L,S=new L,y=new L;for(let b=0;b<t.length;b+=3)u(t[b+0],M),u(t[b+1],S),u(t[b+2],y),o(M,S,y,f)}function o(f,M,S,y){let b=y+1,w=[];for(let x=0;x<=b;x++){w[x]=[];let v=f.clone().lerp(S,x/b),A=M.clone().lerp(S,x/b),F=b-x;for(let C=0;C<=F;C++)if(C===0&&x===b)w[x][C]=v;else w[x][C]=v.clone().lerp(A,C/F)}for(let x=0;x<b;x++)for(let v=0;v<2*(b-x)-1;v++){let A=Math.floor(v/2);if(v%2===0)d(w[x][A+1]),d(w[x+1][A]),d(w[x][A]);else d(w[x][A+1]),d(w[x+1][A+1]),d(w[x+1][A])}}function l(f){let M=new L;for(let S=0;S<s.length;S+=3)M.x=s[S+0],M.y=s[S+1],M.z=s[S+2],M.normalize().multiplyScalar(f),s[S+0]=M.x,s[S+1]=M.y,s[S+2]=M.z}function c(){let f=new L;for(let M=0;M<s.length;M+=3){f.x=s[M+0],f.y=s[M+1],f.z=s[M+2];let S=_(f)/2/Math.PI+0.5,y=m(f)/Math.PI+0.5;r.push(S,1-y)}g(),h()}function h(){for(let f=0;f<r.length;f+=6){let M=r[f+0],S=r[f+2],y=r[f+4],b=Math.max(M,S,y),w=Math.min(M,S,y);if(b>0.9&&w<0.1){if(M<0.2)r[f+0]+=1;if(S<0.2)r[f+2]+=1;if(y<0.2)r[f+4]+=1}}}function d(f){s.push(f.x,f.y,f.z)}function u(f,M){let S=f*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function g(){let f=new L,M=new L,S=new L,y=new L,b=new ae,w=new ae,x=new ae;for(let v=0,A=0;v<s.length;v+=9,A+=6){f.set(s[v+0],s[v+1],s[v+2]),M.set(s[v+3],s[v+4],s[v+5]),S.set(s[v+6],s[v+7],s[v+8]),b.set(r[A+0],r[A+1]),w.set(r[A+2],r[A+3]),x.set(r[A+4],r[A+5]),y.copy(f).add(M).add(S).divideScalar(3);let F=_(y);p(b,A+0,f,F),p(w,A+2,M,F),p(x,A+4,S,F)}}function p(f,M,S,y){if(y<0&&f.x===1)r[M]=f.x-1;if(S.x===0&&S.z===0)r[M]=y/2/Math.PI+0.5}function _(f){return Math.atan2(f.z,-f.x)}function m(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ur(e.vertices,e.indices,e.radius,e.detail)}}class Bn extends ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bn(e.radius,e.detail)}}class zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new ae:new L);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],s=[],r=[],a=new L,o=new xt;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new L)}s[0]=new L,r[0]=new L;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(at(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,g))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(at(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let g=1;g<=e;g++)s[g].applyMatrix4(o.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class da extends zn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new ae){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class lh extends da{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function ch(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,g=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,g*=h,s(a,o,u,g)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var sd=new L,rd=new L,Ql=new ch,jl=new ch,ec=new ch;class hh extends zn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else rd.subVectors(i[0],i[1]).add(i[0]),l=rd;let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else sd.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=sd;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,g=Math.pow(l.distanceToSquared(h),u),p=Math.pow(h.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(c),u);if(p<0.0001)p=1;if(g<0.0001)g=p;if(_<0.0001)_=p;Ql.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,g,p,_),jl.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,g,p,_),ec.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,g,p,_)}else if(this.curveType==="catmullrom")Ql.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),jl.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),ec.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(Ql.calc(o),jl.calc(o),ec.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ad(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function r0(e,t){let n=1-e;return n*n*t}function a0(e,t){return 2*(1-e)*e*t}function o0(e,t){return e*e*t}function Hr(e,t,n,i){return r0(e,t)+a0(e,n)+o0(e,i)}function l0(e,t){let n=1-e;return n*n*n*t}function c0(e,t){let n=1-e;return 3*n*n*e*t}function h0(e,t){return 3*(1-e)*e*e*t}function u0(e,t){return e*e*e*t}function Gr(e,t,n,i,s){return l0(e,t)+c0(e,n)+h0(e,i)+u0(e,s)}class No extends zn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Gr(e,i.x,s.x,r.x,a.x),Gr(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uh extends zn{constructor(e=new L,t=new L,n=new L,i=new L){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Gr(e,i.x,s.x,r.x,a.x),Gr(e,i.y,s.y,r.y,a.y),Gr(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Uo extends zn{constructor(e=new ae,t=new ae){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dh extends zn{constructor(e=new L,t=new L){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fo extends zn{constructor(e=new ae,t=new ae,n=new ae){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Hr(e,i.x,s.x,r.x),Hr(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fh extends zn{constructor(e=new L,t=new L,n=new L){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Hr(e,i.x,s.x,r.x),Hr(e,i.y,s.y,r.y),Hr(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Oo extends zn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(ad(a,o.x,l.x,c.x,h.x),ad(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var ic=Object.freeze({__proto__:null,ArcCurve:lh,CatmullRomCurve3:hh,CubicBezierCurve:No,CubicBezierCurve3:uh,EllipseCurve:da,LineCurve:Uo,LineCurve3:dh,QuadraticBezierCurve:Fo,QuadraticBezierCurve3:fh,SplineCurve:Oo});class ph extends zn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ic[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class po extends ph{constructor(e){super();if(this.type="Path",this.currentPoint=new ae,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Fo(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new No(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Oo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new da(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vi extends po{constructor(e){super(e);this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new po().fromJSON(i))}return this}}function d0(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=vf(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=x0(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,d=l;for(let u=n;u<s;u+=n){let g=e[u],p=e[u+1];if(g<o)o=g;if(p<l)l=p;if(g>h)h=g;if(p>d)d=p}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Xr(r,a,n,o,l,c,0),a}function vf(e,t,n,i,s){let r;if(s===R0(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=od(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=od(a/i|0,e[a],e[a+1],r);if(r&&nr(r,r.next))Yr(r),r=r.next;return r}function hs(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(nr(n,n.next)||Bt(n.prev,n,n.next)===0)){if(Yr(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Xr(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)S0(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?p0(e,i,s,r):f0(e)){t.push(l.i,e.i,c.i),Yr(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)Xr(hs(e),t,n,i,s,r,1);else if(a===1)e=m0(hs(e),t),Xr(e,t,n,i,s,r,2);else if(a===2)g0(e,t,n,i,s,r);break}}}function f0(e){let t=e.prev,n=e,i=e.next;if(Bt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),g=Math.max(o,l,c),p=i.next;while(p!==t){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=g&&Or(s,o,r,l,a,c,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function p0(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Bt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,g=Math.min(o,l,c),p=Math.min(h,d,u),_=Math.max(o,l,c),m=Math.max(h,d,u),f=sc(g,p,t,n,i),M=sc(_,m,t,n,i),{prevZ:S,nextZ:y}=e;while(S&&S.z>=f&&y&&y.z<=M){if(S.x>=g&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Or(o,h,l,d,c,u,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;if(S=S.prevZ,y.x>=g&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Or(o,h,l,d,c,u,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}while(S&&S.z>=f){if(S.x>=g&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Or(o,h,l,d,c,u,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}while(y&&y.z<=M){if(y.x>=g&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Or(o,h,l,d,c,u,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function m0(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!nr(i,s)&&Mf(i,n,n.next,s)&&qr(i,s)&&qr(s,i))t.push(i.i,n.i,s.i),Yr(n),Yr(n.next),n=e=s;n=n.next}while(n!==e);return hs(n)}function g0(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&T0(a,o)){let l=Sf(a,o);a=hs(a,a.next),l=hs(l,l.next),Xr(a,t,n,i,s,r,0),Xr(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function x0(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=vf(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(E0(c))}s.sort(_0);for(let r=0;r<s.length;r++)n=v0(s[r],n);return n}function _0(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function v0(e,t){let n=y0(e,t);if(!n)return t;let i=Sf(n,e);return hs(i,i.next),hs(n,n.next)}function y0(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(nr(e,n))return n;do{if(nr(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&yf(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(qr(n,e)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&M0(a,n))))a=n,h=d}n=n.next}while(n!==o);return a}function M0(e,t){return Bt(e.prev,e,t.prev)<0&&Bt(t.next,e,e.next)<0}function S0(e,t,n,i){let s=e;do{if(s.z===0)s.z=sc(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,b0(s)}function b0(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function sc(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function E0(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function yf(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Or(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&yf(e,t,n,i,s,r,a,o)}function T0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!w0(e,t)&&(qr(e,t)&&qr(t,e)&&A0(e,t)&&(Bt(e.prev,e,t.prev)||Bt(e,t.prev,t))||nr(e,t)&&Bt(e.prev,e,e.next)>0&&Bt(t.prev,t,t.next)>0)}function Bt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function nr(e,t){return e.x===t.x&&e.y===t.y}function Mf(e,t,n,i){let s=lo(Bt(e,t,n)),r=lo(Bt(e,t,i)),a=lo(Bt(n,i,e)),o=lo(Bt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&oo(e,n,t))return!0;if(r===0&&oo(e,i,t))return!0;if(a===0&&oo(n,e,i))return!0;if(o===0&&oo(n,t,i))return!0;return!1}function oo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function lo(e){return e>0?1:e<0?-1:0}function w0(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Mf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function qr(e,t){return Bt(e.prev,e,e.next)<0?Bt(e,t,e.next)>=0&&Bt(e,e.prev,t)>=0:Bt(e,t,e.prev)<0||Bt(e,e.next,t)<0}function A0(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Sf(e,t){let n=rc(e.i,e.x,e.y),i=rc(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function od(e,t,n,i){let s=rc(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Yr(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function rc(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R0(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class bf{static triangulate(e,t,n=2){return d0(e,t,n)}}class ls{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return ls.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];ld(e),cd(n,e);let r=e.length;t.forEach(ld);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,cd(n,t[o]);let a=bf.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function ld(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function cd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Xi extends gt{constructor(e=new Vi([new ae(0.5,0.5),new ae(-0.5,0.5),new ae(-0.5,-0.5),new ae(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new Be(i,3)),this.setAttribute("uv",new Be(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,g=t.bevelSize!==void 0?t.bevelSize:u-0.1,p=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,f=t.UVGenerator!==void 0?t.UVGenerator:C0,M,S=!1,y,b,w,x;if(m){M=m.getSpacedPoints(c),S=!0,d=!1;let J=m.isCatmullRomCurve3?m.closed:!1;y=m.computeFrenetFrames(c,J),b=new L,w=new L,x=new L}if(!d)_=0,u=0,g=0,p=0;let v=a.extractPoints(l),{shape:A,holes:F}=v;if(!ls.isClockWise(A))A=A.reverse();for(let J=0,ne=F.length;J<ne;J++){let ie=F[J];if(ls.isClockWise(ie))F[J]=ie.reverse()}function z(J){let pe=J[0];for(let be=1;be<=J.length;be++){let De=be%J.length,Fe=J[De],st=Fe.x-pe.x,Je=Fe.y-pe.y,Ge=st*st+Je*Je,U=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(pe.x),Math.abs(pe.y)),Xe=0.000000000000000000010000000000000001*U*U;if(Ge<=Xe){J.splice(De,1),be--;continue}pe=Fe}}z(A),F.forEach(z);let P=F.length,I=A;for(let J=0;J<P;J++){let ne=F[J];A=A.concat(ne)}function k(J,ne,ie){if(!ne)Ye("ExtrudeGeometry: vec does not exist");return J.clone().addScaledVector(ne,ie)}let W=A.length;function H(J,ne,ie){let pe,be,De,Fe=J.x-ne.x,st=J.y-ne.y,Je=ie.x-J.x,Ge=ie.y-J.y,U=Fe*Fe+st*st,Xe=Fe*Ge-st*Je;if(Math.abs(Xe)>Number.EPSILON){let Ie=Math.sqrt(U),ft=Math.sqrt(Je*Je+Ge*Ge),he=ne.x-st/Ie,ot=ne.y+Fe/Ie,He=ie.x-Ge/ft,$e=ie.y+Je/ft,Ht=((He-he)*Ge-($e-ot)*Je)/(Fe*Ge-st*Je);pe=he+Fe*Ht-J.x,be=ot+st*Ht-J.y;let R=pe*pe+be*be;if(R<=2)return new ae(pe,be);else De=Math.sqrt(R/2)}else{let Ie=!1;if(Fe>Number.EPSILON){if(Je>Number.EPSILON)Ie=!0}else if(Fe<-Number.EPSILON){if(Je<-Number.EPSILON)Ie=!0}else if(Math.sign(st)===Math.sign(Ge))Ie=!0;if(Ie)pe=-st,be=Fe,De=Math.sqrt(U);else pe=Fe,be=st,De=Math.sqrt(U/2)}return new ae(pe/De,be/De)}let G=[];for(let J=0,ne=I.length,ie=ne-1,pe=J+1;J<ne;J++,ie++,pe++){if(ie===ne)ie=0;if(pe===ne)pe=0;G[J]=H(I[J],I[ie],I[pe])}let D=[],O,K=G.concat();for(let J=0,ne=P;J<ne;J++){let ie=F[J];O=[];for(let pe=0,be=ie.length,De=be-1,Fe=pe+1;pe<be;pe++,De++,Fe++){if(De===be)De=0;if(Fe===be)Fe=0;O[pe]=H(ie[pe],ie[De],ie[Fe])}D.push(O),K=K.concat(O)}let te;if(_===0)te=ls.triangulateShape(I,F);else{let J=[],ne=[];for(let ie=0;ie<_;ie++){let pe=ie/_,be=u*Math.cos(pe*Math.PI/2),De=g*Math.sin(pe*Math.PI/2)+p;for(let Fe=0,st=I.length;Fe<st;Fe++){let Je=k(I[Fe],G[Fe],De);if(_e(Je.x,Je.y,-be),pe===0)J.push(Je)}for(let Fe=0,st=P;Fe<st;Fe++){let Je=F[Fe];O=D[Fe];let Ge=[];for(let U=0,Xe=Je.length;U<Xe;U++){let Ie=k(Je[U],O[U],De);if(_e(Ie.x,Ie.y,-be),pe===0)Ge.push(Ie)}if(pe===0)ne.push(Ge)}}te=ls.triangulateShape(J,ne)}let q=te.length,re=g+p;for(let J=0;J<W;J++){let ne=d?k(A[J],K[J],re):A[J];if(!S)_e(ne.x,ne.y,0);else w.copy(y.normals[0]).multiplyScalar(ne.x),b.copy(y.binormals[0]).multiplyScalar(ne.y),x.copy(M[0]).add(w).add(b),_e(x.x,x.y,x.z)}for(let J=1;J<=c;J++)for(let ne=0;ne<W;ne++){let ie=d?k(A[ne],K[ne],re):A[ne];if(!S)_e(ie.x,ie.y,h/c*J);else w.copy(y.normals[J]).multiplyScalar(ie.x),b.copy(y.binormals[J]).multiplyScalar(ie.y),x.copy(M[J]).add(w).add(b),_e(x.x,x.y,x.z)}for(let J=_-1;J>=0;J--){let ne=J/_,ie=u*Math.cos(ne*Math.PI/2),pe=g*Math.sin(ne*Math.PI/2)+p;for(let be=0,De=I.length;be<De;be++){let Fe=k(I[be],G[be],pe);_e(Fe.x,Fe.y,h+ie)}for(let be=0,De=F.length;be<De;be++){let Fe=F[be];O=D[be];for(let st=0,Je=Fe.length;st<Je;st++){let Ge=k(Fe[st],O[st],pe);if(!S)_e(Ge.x,Ge.y,h+ie);else _e(Ge.x,Ge.y+M[c-1].y,M[c-1].x+ie)}}}fe(),Re();function fe(){let J=i.length/3;if(d){let ne=0,ie=W*ne;for(let pe=0;pe<q;pe++){let be=te[pe];tt(be[2]+ie,be[1]+ie,be[0]+ie)}ne=c+_*2,ie=W*ne;for(let pe=0;pe<q;pe++){let be=te[pe];tt(be[0]+ie,be[1]+ie,be[2]+ie)}}else{for(let ne=0;ne<q;ne++){let ie=te[ne];tt(ie[2],ie[1],ie[0])}for(let ne=0;ne<q;ne++){let ie=te[ne];tt(ie[0]+W*c,ie[1]+W*c,ie[2]+W*c)}}n.addGroup(J,i.length/3-J,0)}function Re(){let J=i.length/3,ne=0;Le(I,ne),ne+=I.length;for(let ie=0,pe=F.length;ie<pe;ie++){let be=F[ie];Le(be,ne),ne+=be.length}n.addGroup(J,i.length/3-J,1)}function Le(J,ne){let ie=J.length;while(--ie>=0){let pe=ie,be=ie-1;if(be<0)be=J.length-1;for(let De=0,Fe=c+_*2;De<Fe;De++){let st=W*De,Je=W*(De+1),Ge=ne+pe+st,U=ne+be+st,Xe=ne+be+Je,Ie=ne+pe+Je;nt(Ge,U,Xe,Ie)}}}function _e(J,ne,ie){o.push(J),o.push(ne),o.push(ie)}function tt(J,ne,ie){Z(J),Z(ne),Z(ie);let pe=i.length/3,be=f.generateTopUV(n,i,pe-3,pe-2,pe-1);me(be[0]),me(be[1]),me(be[2])}function nt(J,ne,ie,pe){Z(J),Z(ne),Z(pe),Z(ne),Z(ie),Z(pe);let be=i.length/3,De=f.generateSideWallUV(n,i,be-6,be-3,be-2,be-1);me(De[0]),me(De[1]),me(De[3]),me(De[1]),me(De[2]),me(De[3])}function Z(J){i.push(o[J*3+0]),i.push(o[J*3+1]),i.push(o[J*3+2])}function me(J){s.push(J.x),s.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return I0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new ic[i.type]().fromJSON(i);return new Xi(n,e.options)}}var C0={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ae(r,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],g=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new ae(a,1-l),new ae(c,1-d),new ae(u,1-p),new ae(_,1-f)];else return[new ae(o,1-l),new ae(h,1-d),new ae(g,1-p),new ae(m,1-f)]}};function I0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class kt extends ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new kt(e.radius,e.detail)}}class fa extends gt{constructor(e=[new ae(0,-0.5),new ae(0.5,0),new ae(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=at(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,h=new L,d=new ae,u=new L,g=new L,p=new L,_=0,m=0;for(let f=0;f<=e.length-1;f++)switch(f){case 0:_=e[f+1].x-e[f].x,m=e[f+1].y-e[f].y,u.x=m*1,u.y=-_,u.z=m*0,p.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:p.normalize(),o.push(p.x,p.y,p.z);break;default:_=e[f+1].x-e[f].x,m=e[f+1].y-e[f].y,u.x=m*1,u.y=-_,u.z=m*0,g.copy(u),u.x+=p.x,u.y+=p.y,u.z+=p.z,u.normalize(),o.push(u.x,u.y,u.z),p.copy(g)}for(let f=0;f<=t;f++){let M=n+f*c*i,S=Math.sin(M),y=Math.cos(M);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*S,h.y=e[b].y,h.z=e[b].x*y,r.push(h.x,h.y,h.z),d.x=f/t,d.y=b/(e.length-1),a.push(d.x,d.y);let w=o[3*b+0]*S,x=o[3*b+1],v=o[3*b+0]*y;l.push(w,x,v)}}for(let f=0;f<t;f++)for(let M=0;M<e.length-1;M++){let S=M+f*e.length,y=S,b=S+e.length,w=S+e.length+1,x=S+1;s.push(y,b,x),s.push(w,x,b)}this.setIndex(s),this.setAttribute("position",new Be(r,3)),this.setAttribute("uv",new Be(a,2)),this.setAttribute("normal",new Be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.points,e.segments,e.phiStart,e.phiLength)}}class _s extends ur{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t);this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _s(e.radius,e.detail)}}class gn extends gt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],g=[],p=[],_=[];for(let m=0;m<c;m++){let f=m*d-r;for(let M=0;M<l;M++){let S=M*h-s;g.push(S,-f,0),p.push(0,0,1),_.push(M/a),_.push(1-m/o)}}for(let m=0;m<o;m++)for(let f=0;f<a;f++){let M=f+l*m,S=f+l*(m+1),y=f+1+l*(m+1),b=f+1+l*m;u.push(M,S,b),u.push(S,y,b)}this.setIndex(u),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(p,3)),this.setAttribute("uv",new Be(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.width,e.height,e.widthSegments,e.heightSegments)}}class pa extends gt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],h=e,d=(t-e)/i,u=new L,g=new ae;for(let p=0;p<=i;p++){for(let _=0;_<=n;_++){let m=s+_/n*r;u.x=h*Math.cos(m),u.y=h*Math.sin(m),o.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,c.push(g.x,g.y)}h+=d}for(let p=0;p<i;p++){let _=p*(n+1);for(let m=0;m<n;m++){let f=m+_,M=f,S=f+n+1,y=f+n+2,b=f+1;a.push(M,S,b),a.push(S,y,b)}}this.setIndex(a),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class At extends gt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new L,d=new L,u=[],g=[],p=[],_=[];for(let m=0;m<=n;m++){let f=[],M=m/n,S=r+M*a,y=e*Math.cos(S),b=Math.sqrt(e*e-y*y),w=0;if(m===0&&r===0)w=0.5/t;else if(m===n&&o===Math.PI)w=-0.5/t;for(let x=0;x<=t;x++){let v=x/t,A=i+v*s;h.x=-b*Math.cos(A),h.y=y,h.z=b*Math.sin(A),g.push(h.x,h.y,h.z),d.copy(h).normalize(),p.push(d.x,d.y,d.z),_.push(v+w,1-M),f.push(l++)}c.push(f)}for(let m=0;m<n;m++)for(let f=0;f<t;f++){let M=c[m][f+1],S=c[m][f],y=c[m+1][f],b=c[m+1][f+1];if(m!==0||r>0)u.push(M,S,b);if(m!==n-1||o<Math.PI)u.push(S,y,b)}this.setIndex(u),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(p,3)),this.setAttribute("uv",new Be(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class on extends gt{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new L,u=new L,g=new L;for(let p=0;p<=n;p++){let _=r+p/n*a;for(let m=0;m<=i;m++){let f=m/i*s;u.x=(e+t*Math.cos(_))*Math.cos(f),u.y=(e+t*Math.cos(_))*Math.sin(f),u.z=t*Math.sin(_),l.push(u.x,u.y,u.z),d.x=e*Math.cos(f),d.y=e*Math.sin(f),g.subVectors(u,d).normalize(),c.push(g.x,g.y,g.z),h.push(m/i),h.push(p/n)}}for(let p=1;p<=n;p++)for(let _=1;_<=i;_++){let m=(i+1)*p+_-1,f=(i+1)*(p-1)+_-1,M=(i+1)*(p-1)+_,S=(i+1)*p+_;o.push(m,f,S),o.push(f,M,S)}this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function vs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(hd(s))if(s.isRenderTargetTexture)Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(hd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function xn(e){let t={};for(let n=0;n<e.length;n++){let i=vs(e[n]);for(let s in i)t[s]=i[s]}return t}function hd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function P0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return dt.workingColorSpace}var Ai={clone:vs,merge:xn},L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class St extends jn{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=P0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new de().setHex(i.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new et().fromArray(i.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class ma extends St{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ht extends jn{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pn extends ht{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bo extends jn{constructor(e){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new de(16777215),this.specular=new de(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zo extends jn{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gh extends jn{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xh extends jn{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function $s(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function co(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class ys{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class _h extends ys{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),p=g*g,_=p*g,m=-d*_+2*d*p-d*g,f=(1+d)*_+(-1.5-2*d)*p+(-0.5+d)*g+1,M=(-1-u)*_+(1.5+u)*p+0.5*g,S=u*_-u*p;for(let y=0;y!==a;++y)s[y]=m*r[c+y]+f*r[l+y]+M*r[o+y]+S*r[h+y];return s}}class vh extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class yh extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Mh extends ys{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let g=(n-t)/(i-t),p=1-g;for(let _=0;_!==a;++_)s[_]=r[l+_]*p+r[o+_]*g;return s}let d=a*2,u=e-1;for(let g=0;g!==a;++g){let p=r[l+g],_=r[o+g],m=u*d+g*2,f=h[m],M=h[m+1],S=e*d+g*2,y=c[S],b=c[S+1],w=U0(n,t,f,y,i);s[g]=Ef(w,p,M,b,_)}return s}}function Ef(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function N0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function U0(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Ef(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=N0(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Hn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(co(e.settings))n.settings={inTangents:$s(e.settings.inTangents,Array),outTangents:$s(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mh(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(co(this.settings))ud(this.settings.inTangents,e),ud(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(co(this.settings))dd(this.settings.inTangents,e),dd(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Ye("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Ye("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Ye("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Ye("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(bm(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Ye("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let g=0;g!==n;++g){let p=t[h+g];if(p!==t[d+g]||p!==t[u+g]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,co(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function ud(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function dd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=2301;class Ms extends Hn{constructor(e,t,n){super(e,t,n)}}Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=2300;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;class Sh extends Hn{constructor(e,t,n,i){super(e,t,n,i)}}Sh.prototype.ValueTypeName="color";class bh extends Hn{constructor(e,t,n,i){super(e,t,n,i)}}bh.prototype.ValueTypeName="number";class Eh extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)mn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Ho extends Hn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}}Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;class Ss extends Hn{constructor(e,t,n){super(e,t,n)}}Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=2300;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;class Th extends Hn{constructor(e,t,n,i){super(e,t,n,i)}}Th.prototype.ValueTypeName="vector";class wh{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],g=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Tf=new wh;class Ah{constructor(e){if(this.manager=e!==void 0?e:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ah.DEFAULT_MATERIAL_NAME="__DEFAULT";class Go extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ko extends Go{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var tc=new xt,fd=new L,pd=new L;class Rh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var ho=new L,uo=new mn,ai=new L;class Wo extends Et{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(ho,uo,ai),ai.x===1&&ai.y===1&&ai.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ho,uo,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(ho,uo,ai),ai.x===1&&ai.y===1&&ai.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ho,uo,ai.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var zi=new L,md=new ae,gd=new ae;class En extends Wo{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Br*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Br*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,md,gd),t.subVectors(gd,md)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Br*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class dr extends Wo{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class wf extends Rh{constructor(){super(new dr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Vo extends Go{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new wf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var Js=-90,Ks=1;class ga extends Et{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new En(Js,Ks,e,t);i.layers=this.layers,this.add(i);let s=new En(Js,Ks,e,t);s.layers=this.layers,this.add(s);let r=new En(Js,Ks,e,t);r.layers=this.layers,this.add(r);let a=new En(Js,Ks,e,t);a.layers=this.layers,this.add(a);let o=new En(Js,Ks,e,t);o.layers=this.layers,this.add(o);let l=new En(Js,Ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(e.isWebGLRenderer===!0)_=e.state.buffers.depth.getReversed();else _=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=p,e.setRenderTarget(n,5,i),_&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ch extends En{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Xo{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=F0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function F0(){if(this._document.hidden===!1)this.reset()}var Ih="\\[\\]\\.:\\/",O0=new RegExp("["+Ih+"]","g"),Ph="[^"+Ih+"]",B0="[^"+Ih.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",Ph),H0=/(WCOD+)?/.source.replace("WCOD",B0),G0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),k0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),W0=new RegExp("^"+z0+H0+G0+k0+"$"),V0=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"];class Af{constructor(e,t,n){let i=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Tt{constructor(e,t,n){this.path=t,this.parsedPath=n||Tt.parseTrackName(t),this.node=Tt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Tt(e,t,n);else return new Tt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(e){let t=W0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(V0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Tt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(n)||fo.includes(t.objectIndex)||fo.includes(i)||fo.includes(s)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Tt.Composite=Af;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m1=new Float32Array(1);class Rf{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Lh(e,t,n,i){let s=X0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function X0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Ze("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Jf(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function $0(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=e.HALF_FLOAT;else if(h instanceof Uint16Array)p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let g=0;for(let p=1;p<u.length;p++){let _=u[g],m=u[p];if(m.start<=_.start+_.count+1)_.count=Math.max(_.count,m.start+m.count-_.start);else++g,u[g]=m}u.length=g+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];e.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vg=`#define PI 3.141592653589793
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
} // validated`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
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
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gg=`#ifdef USE_ANISOTROPY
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qg=`PhysicalMaterial material;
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
#endif`,Yg=`uniform sampler2D dfgLUT;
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
}`,Zg=`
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cx=`#if defined( USE_MORPHCOLORS )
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
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nx=`float getShadowMask() {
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
}`,Ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform float backgroundBlurriness;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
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
}`,n_=`#if DEPTH_PACKING == 3200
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
}`,i_=`#define DISTANCE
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
}`,s_=`#define DISTANCE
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`uniform float scale;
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#define LAMBERT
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
}`,d_=`#define LAMBERT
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
}`,f_=`#define MATCAP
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
}`,p_=`#define MATCAP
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
}`,m_=`#define NORMAL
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
}`,g_=`#define NORMAL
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
}`,x_=`#define PHONG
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
}`,__=`#define PHONG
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
}`,v_=`#define STANDARD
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
}`,y_=`#define STANDARD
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
}`,M_=`#define TOON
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
}`,S_=`#define TOON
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
}`,b_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,A_=`uniform float rotation;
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
}`,R_=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:J0,alphahash_pars_fragment:K0,alphamap_fragment:Q0,alphamap_pars_fragment:j0,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:ag,beginnormal_vertex:og,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:fg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:xg,color_vertex:_g,common:vg,defaultnormal_vertex:yg,displacementmap_pars_vertex:Mg,displacementmap_vertex:Sg,emissivemap_fragment:bg,emissivemap_pars_fragment:Eg,colorspace_fragment:Tg,colorspace_pars_fragment:wg,envmap_fragment:Ag,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Cg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Gg,envmap_vertex:Pg,fog_vertex:Lg,fog_pars_vertex:Dg,fog_fragment:Ng,fog_pars_fragment:Ug,gradientmap_pars_fragment:Fg,lightmap_pars_fragment:Og,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:zg,lights_pars_begin:Hg,lights_toon_fragment:kg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Xg,lights_physical_fragment:qg,lights_physical_pars_fragment:Yg,lights_fragment_begin:Zg,lights_fragment_maps:$g,lights_fragment_end:Jg,lightprobes_pars_fragment:Kg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:tx,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ax,metalnessmap_pars_fragment:ox,morphinstance_vertex:lx,morphcolor_vertex:cx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:dx,normal_fragment_begin:fx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:xx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:Sx,opaque_fragment:bx,packing:Ex,premultiplied_alpha_fragment:Tx,project_vertex:wx,dithering_fragment:Ax,dithering_pars_fragment:Rx,roughnessmap_fragment:Cx,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Px,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Nx,skinbase_vertex:Ux,skinning_pars_vertex:Fx,skinning_vertex:Ox,skinnormal_vertex:Bx,specularmap_fragment:zx,specularmap_pars_fragment:Hx,tonemapping_fragment:Gx,tonemapping_pars_fragment:kx,transmission_fragment:Wx,transmission_pars_fragment:Vx,uv_pars_fragment:Xx,uv_pars_vertex:qx,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:$x,background_frag:Jx,backgroundCube_vert:Kx,backgroundCube_frag:Qx,cube_vert:jx,cube_frag:e_,depth_vert:t_,depth_frag:n_,distance_vert:i_,distance_frag:s_,equirect_vert:r_,equirect_frag:a_,linedashed_vert:o_,linedashed_frag:l_,meshbasic_vert:c_,meshbasic_frag:h_,meshlambert_vert:u_,meshlambert_frag:d_,meshmatcap_vert:f_,meshmatcap_frag:p_,meshnormal_vert:m_,meshnormal_frag:g_,meshphong_vert:x_,meshphong_frag:__,meshphysical_vert:v_,meshphysical_frag:y_,meshtoon_vert:M_,meshtoon_frag:S_,points_vert:b_,points_frag:E_,shadow_vert:T_,shadow_frag:w_,sprite_vert:A_,sprite_frag:R_};class $o extends Yt{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Po(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new je(5,5,5),s=new St({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Si});s.uniforms.tEquirect.value=t;let r=new it(i,s),a=t.minFilter;if(t.minFilter===Gi)t.minFilter=Tn;return new ga(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Fh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ga(1,10,null),this._boxMesh=new it(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===fs||e.mapping===Hi){if(this._cubemapMaterial===null)this._cubemapMaterial=If(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Cf(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=If(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Cf(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Zo(e,t,n){return new $o(e,{minFilter:Gi,generateMipmaps:t,type:jt,colorSpace:Zc,depthBuffer:n})}function pr(e,t,n){return new St({name:e,uniforms:t,vertexShader:lt.cube_vert,fragmentShader:n,side:pn,blending:Si,depthTest:!1,depthWrite:!1})}function Cf(e){return pr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function If(e){return pr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C_=256,Pf=256,I_=512;class Kf{constructor(e){this._cubeMapGenerator=new Fh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(sa(6/s),16),C_),a=Math.min(2*r,Pf),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Zo(r,!1,!1),n.texture.minFilter=Tn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=P_();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===fs||e.mapping===Hi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(sa(i),Pf),I_);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Zo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function P_(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new ae(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},di={basic:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:xn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:xn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new de(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:xn([we.points,we.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:xn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:xn([we.common,we.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:xn([we.sprite,we.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:xn([we.common,we.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:xn([we.lights,we.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};di.physical={uniforms:xn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var qo={r:0,b:0,g:0},L_=new xt,Qf=new et;Qf.set(-1,0,0,0,1,0,0,0,1);function D_(e,t,n,i,s,r){let a=new de(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,g=new WeakMap,p=null;function _(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let x=w.mapping;if((x===fs||x===Hi||x===ta||x===na)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=m(b);else w=t.get(w)}return w}function m(b){let w=b.background,x=g.get(b);if(x===void 0)x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},g.set(b,x);let v=b.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==v){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(p===null)p=new Kf(e);if(x.renderTarget=p.fromTexture(w,v,x.renderTarget),x.texture!==w){if(x.texture!==null)x.texture.removeEventListener("dispose",x.onTextureDispose);w.addEventListener("dispose",x.onTextureDispose),x.texture=w}x.version=w.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function f(b){let w=!1,x=_(b);if(x===null)S(a,o);else if(x&&x.isColor)S(x,1),w=!0;let v=e.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||w)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(b,w){let x=_(w);if(x&&x.isCubeTexture){if(c===void 0)c=new it(new je(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:vs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,A,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Qf);if(c.material.toneMapped=dt.getTransfer(x.colorSpace)!==wt,h!==x||d!==x.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=x,d=x.version,u=e.toneMapping;c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new it(new gn(2,2),new St({name:"BackgroundMaterial",uniforms:vs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=dt.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),h!==x||d!==x.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=x,d=x.version,u=e.toneMapping;l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)}}function S(b,w){b.getRGB(qo,mh(e)),n.buffers.color.setClear(qo.r,qo.g,qo.b,w,r)}function y(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,p!==null)p.dispose(),p=null}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,S(a,o)},render:f,addToRenderList:M,dispose:y}}function N_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(C,z,P,I,k){let W=!1,H=d(C,I,P,z);if(r!==H)r=H,c(r.object);if(W=g(C,I,P,k),W)p(C,I,P,k);if(k!==null)t.update(k,e.ELEMENT_ARRAY_BUFFER);if(W||a){if(a=!1,y(C,z,P,I),k!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer)}}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function h(C){return e.deleteVertexArray(C)}function d(C,z,P,I){let k=I.wireframe===!0,W=i[z.id];if(W===void 0)W={},i[z.id]=W;let H=C.isInstancedMesh===!0?C.id:0,G=W[H];if(G===void 0)G={},W[H]=G;let D=G[P.id];if(D===void 0)D={},G[P.id]=D;let O=D[k];if(O===void 0)O=u(l()),D[k]=O;return O}function u(C){let z=[],P=[],I=[];for(let k=0;k<n;k++)z[k]=0,P[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:P,attributeDivisors:I,object:C,attributes:{},index:null}}function g(C,z,P,I){let k=r.attributes,W=z.attributes,H=0,G=P.getAttributes();for(let D in G)if(G[D].location>=0){let K=k[D],te=W[D];if(te===void 0){if(D==="instanceMatrix"&&C.instanceMatrix)te=C.instanceMatrix;if(D==="instanceColor"&&C.instanceColor)te=C.instanceColor}if(K===void 0)return!0;if(K.attribute!==te)return!0;if(te&&K.data!==te.data)return!0;H++}if(r.attributesNum!==H)return!0;if(r.index!==I)return!0;return!1}function p(C,z,P,I){let k={},W=z.attributes,H=0,G=P.getAttributes();for(let D in G)if(G[D].location>=0){let K=W[D];if(K===void 0){if(D==="instanceMatrix"&&C.instanceMatrix)K=C.instanceMatrix;if(D==="instanceColor"&&C.instanceColor)K=C.instanceColor}let te={};if(te.attribute=K,K&&K.data)te.data=K.data;k[D]=te,H++}r.attributes=k,r.attributesNum=H,r.index=I}function _(){let C=r.newAttributes;for(let z=0,P=C.length;z<P;z++)C[z]=0}function m(C){f(C,0)}function f(C,z){let P=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;if(P[C]=1,I[C]===0)e.enableVertexAttribArray(C),I[C]=1;if(k[C]!==z)e.vertexAttribDivisor(C,z),k[C]=z}function M(){let C=r.newAttributes,z=r.enabledAttributes;for(let P=0,I=z.length;P<I;P++)if(z[P]!==C[P])e.disableVertexAttribArray(P),z[P]=0}function S(C,z,P,I,k,W,H){if(H===!0)e.vertexAttribIPointer(C,z,P,k,W);else e.vertexAttribPointer(C,z,P,I,k,W)}function y(C,z,P,I){_();let k=I.attributes,W=P.getAttributes(),H=z.defaultAttributeValues;for(let G in W){let D=W[G];if(D.location>=0){let O=k[G];if(O===void 0){if(G==="instanceMatrix"&&C.instanceMatrix)O=C.instanceMatrix;if(G==="instanceColor"&&C.instanceColor)O=C.instanceColor}if(O!==void 0){let K=O.normalized,te=O.itemSize,q=t.get(O);if(q===void 0)continue;let{buffer:re,type:fe,bytesPerElement:Re}=q,Le=fe===e.INT||fe===e.UNSIGNED_INT||O.gpuType===uc;if(O.isInterleavedBufferAttribute){let _e=O.data,tt=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,nt=O.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Z=0;Z<D.locationSize;Z++)f(D.location+Z,_e.meshPerAttribute);if(C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=_e.meshPerAttribute*_e.count}else for(let Z=0;Z<D.locationSize;Z++)m(D.location+Z);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Z=0;Z<D.locationSize;Z++)S(D.location+Z,te/D.locationSize,fe,K,tt*Re,(nt+te/D.locationSize*Z)*Re,Le)}else{if(O.isInstancedBufferAttribute){for(let _e=0;_e<D.locationSize;_e++)f(D.location+_e,O.meshPerAttribute);if(C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=O.meshPerAttribute*O.count}else for(let _e=0;_e<D.locationSize;_e++)m(D.location+_e);e.bindBuffer(e.ARRAY_BUFFER,re);for(let _e=0;_e<D.locationSize;_e++)S(D.location+_e,te/D.locationSize,fe,K,te*Re,te/D.locationSize*_e*Re,Le)}}else if(H!==void 0){let K=H[G];if(K!==void 0)switch(K.length){case 2:e.vertexAttrib2fv(D.location,K);break;case 3:e.vertexAttrib3fv(D.location,K);break;case 4:e.vertexAttrib4fv(D.location,K);break;default:e.vertexAttrib1fv(D.location,K)}}}}M()}function b(){A();for(let C in i){let z=i[C];for(let P in z){let I=z[P];for(let k in I){let W=I[k];for(let H in W)h(W[H].object),delete W[H];delete I[k]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let z=i[C.id];for(let P in z){let I=z[P];for(let k in I){let W=I[k];for(let H in W)h(W[H].object),delete W[H];delete I[k]}}delete i[C.id]}function x(C){for(let z in i){let P=i[z];for(let I in P){let k=P[I];if(k[C.id]===void 0)continue;let W=k[C.id];for(let H in W)h(W[H].object),delete W[H];delete k[C.id]}}}function v(C){for(let z in i){let P=i[z],I=C.isInstancedMesh===!0?C.id:0,k=P[I];if(k===void 0)continue;for(let W in k){let H=k[W];for(let G in H)h(H[G].object),delete H[G];delete k[W]}if(delete P[I],Object.keys(P).length===0)delete i[z]}}function A(){if(F(),a=!0,r===s)return;r=s,c(r.object)}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:F,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function U_(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){if(x!==Kn&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(x){let v=x===jt&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(x!==Jn&&x!==On&&!v&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(x){if(x==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";x="mediump"}if(x==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:w}}function O_(e){let t=this,n=null,i=0,s=!1,r=!1,a=new oi,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||i!==0||s;return s=u,i=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,g){let{clippingPlanes:p,clipIntersection:_,clipShadows:m}=d,f=e.get(d);if(!s||p===null||p.length===0||r&&!m)if(r)h(null);else c();else{let M=r?0:i,S=M*4,y=f.clippingState||null;l.value=y,y=h(p,u,S,g);for(let b=0;b!==S;++b)y[b]=n[b];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,g,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let f=g+_*4,M=u.matrixWorldInverse;if(o.getNormalMatrix(M),m===null||m.length<f)m=new Float32Array(f);for(let S=0,y=g;S!==_;++S,y+=4)a.copy(d[S]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Lf=256,B_=3,z_=20,jf=256,ep=16,H_=3,G_=new L,k_=new de;class fr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=G_}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:g}=o,p=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,p===null)e.background=o.getClearColor(k_);let _=new ga(n,i,c);if(_.position.copy(a),_.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=g,e.background=p,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lf,sa(e))}_fromTexture(e,t){if(e.mapping===fs||e.mapping===Hi)this._setSize(e.image.length===0?Lf:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zo(e,!1,!1),n=Math.log2(e)-B_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Zo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=W_(),this._integrationMaterial=V_();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ep);for(let r=0;r<=n;r++){let a=fr.lodToRoughness(r,n);if(r>n-H_)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(jf*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=X_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function W_(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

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
	`)}function V_(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ep}},`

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
	`)}function X_(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z_}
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
	`)}function q_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,g=!1){if(u===null||u===void 0)return null;if(g)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===ta||g===na)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new $o(p.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,p=g===ta||g===na,_=g===fs||g===Hi;if(p||_){let m=n.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f){if(i===null)i=new fr(e);return m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),m.texture}else if(m!==void 0)return m.texture;else{let M=u.image;if(p&&M&&M.height>0||_&&M&&l(M)){if(i===null)i=new fr(e);return m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),u.addEventListener("dispose",h),m.texture}else return null}}}return u}function o(u,g){if(g===ta)u.mapping=fs;else if(g===na)u.mapping=Hi;return u}function l(u){let g=0,p=6;for(let _=0;_<p;_++)if(u[_]!==void 0)g++;return g===p}function c(u){let g=u.target;g.removeEventListener("dispose",c);let p=t.get(g);if(p!==void 0)t.delete(g),p.dispose()}function h(u){let g=u.target;g.removeEventListener("dispose",h);let p=n.get(g);if(p!==void 0)n.delete(g),p.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function Y_(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Fn("WebGLRenderer: "+i+" extension not supported.");return s}}}function Z_(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((p)=>delete s[p]);function o(p){l(p.target)}function l(p){if(p.index!==null)t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);if(_)t.remove(_),r.delete(p);if(i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0)delete p._maxInstanceCount;n.memory.geometries--}function c(p,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++,_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],e.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,f=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,y=new(m.count>=65535?ha:ca)(Math.ceil(M/3)*6,1),b=y.array;if(_!==null){let x=_.array;f=_.version;for(let v=0,A=0;v<M;v+=3){let F=x[v+0],C=x[v+1],z=x[v+2];b[A++]=F,b[A++]=C,b[A++]=C,b[A++]=z,b[A++]=z,b[A++]=F}}else{f=m.version;for(let x=0,v=0;x<M;x+=3){let A=x+0,F=x+1,C=x+2;b[v++]=A,b[v++]=F,b[v++]=F,b[v++]=C,b[v++]=C,b[v++]=A}}y.version=f;let w=r.get(p);if(w)t.remove(w);r.set(p,y)}function u(p){let _=r.get(p);if(_){let m=p.index;if(m!==null){if(_.version<m.version)d(p)}}else d(p);return r.get(p)}function g(){for(let p in s){let _=s[p].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function $_(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,g){if(g===0)return;e.drawElementsInstanced(i,u,r,d*a,g),n.update(u,i,g)}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let _=0;for(let m=0;m<g;m++)_+=u[m];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function J_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function K_(e,t,n){let i=new WeakMap,s=new Pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let A=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",A)};if(u!==void 0)u.texture.dispose();let g=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;if(g===!0)S=1;if(p===!0)S=2;if(_===!0)S=3;let y=o.attributes.position.count*S,b=1;if(y>t.maxTextureSize)b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize;let w=new Float32Array(y*b*4*d),x=new To(w,y,b,d);x.type=On,x.needsUpdate=!0;let v=S*4;for(let F=0;F<d;F++){let C=m[F],z=f[F],P=M[F],I=y*b*4*F;for(let k=0;k<C.count;k++){let W=k*v;if(g===!0)s.fromBufferAttribute(C,k),w[I+W+0]=s.x,w[I+W+1]=s.y,w[I+W+2]=s.z,w[I+W+3]=0;if(p===!0)s.fromBufferAttribute(z,k),w[I+W+4]=s.x,w[I+W+5]=s.y,w[I+W+6]=s.z,w[I+W+7]=0;if(_===!0)s.fromBufferAttribute(P,k),w[I+W+8]=s.x,w[I+W+9]=s.y,w[I+W+10]=s.z,w[I+W+11]=P.itemSize===4?s.w:1}}u={count:d,texture:x,size:new ae(y,b)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];let p=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function Q_(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==h)g.update(),r.set(g,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var j_={[$r]:"LINEAR_TONE_MAPPING",[Jr]:"REINHARD_TONE_MAPPING",[Kr]:"CINEON_TONE_MAPPING",[ds]:"ACES_FILMIC_TONE_MAPPING",[jr]:"AGX_TONE_MAPPING",[ea]:"NEUTRAL_TONE_MAPPING",[Qr]:"CUSTOM_TONE_MAPPING"};function ev(e,t,n,i,s,r){let a=new Yt(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new gt;h.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Be([0,2,0,0,2,0],2));let d=new ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new it(h,d),g=new dr(-1,1,1,-1,0,1),p=null,_=null,m=!1,f,M=null,S=[],y=!1,b=performance.now();this.setSize=function(w,x){if(a.setSize(w,x),o!==null)o.setSize(w,x);if(l!==null)l.setSize(w,x);for(let v=0;v<S.length;v++){let A=S[v];if(A.setSize)A.setSize(w,x)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let{width:x,height:v}=a;if(S.length>0&&o===null)o=new Yt(x,v,{type:jt,depthBuffer:!1,stencilBuffer:!1}),l=new Yt(x,v,{type:jt,depthBuffer:!1,stencilBuffer:!1});let A=s===!0&&S.some((F)=>F.needsDepthTexture===!0);if(A!==(a.depthTexture!==null)){if(A===!0&&c===null){if(c=new Wi(x,v),r===!0)c.format=bi,c.type=ps}a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A}for(let F=0;F<S.length;F++){let C=S[F];if(C.setSize)C.setSize(x,v);if(A&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(w,x){if(m)return!1;if(w.toneMapping===ci&&S.length===0)return!1;if(M=x,x!==null){let{width:v,height:A}=x;if(a.width!==v||a.height!==A)this.setSize(v,A)}if(y===!1)w.setRenderTarget(a);return f=w.toneMapping,w.toneMapping=ci,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=f,m=!0;let x=performance.now(),v=(x-b)/1000;b=x;let A=a,F=o;for(let C=0;C<S.length;C++){let z=S[C];if(z.enabled===!1)continue;if(z.render(w,F,A,v),z.needsSwap!==!1)A=F,F=F===o?l:o}if(p!==w.outputColorSpace||_!==w.toneMapping){if(p=w.outputColorSpace,_=w.toneMapping,d.defines={},dt.getTransfer(p)===wt)d.defines.SRGB_TRANSFER="";let C=j_[_];if(C)d.defines[C]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(M),w.render(u,g),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var tp=new rn,np=new Wi(1,1),ip=new Lo(1),sp=new To,rp=new ah,ap=new Po,Df=[],Nf=[],Uf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function mr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Df[s];if(r===void 0)r=new Float32Array(s),Df[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Jt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Kt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Jo(e,t){let n=Nf[t];if(n===void 0)n=new Int32Array(t),Nf[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function tv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function nv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Jt(n,t))return;e.uniform2fv(this.addr,t),Kt(n,t)}}function iv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Jt(n,t))return;e.uniform3fv(this.addr,t),Kt(n,t)}}function sv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Jt(n,t))return;e.uniform4fv(this.addr,t),Kt(n,t)}}function rv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Jt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Kt(n,t)}else{if(Jt(n,i))return;Of.set(i),e.uniformMatrix2fv(this.addr,!1,Of),Kt(n,i)}}function av(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Jt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Kt(n,t)}else{if(Jt(n,i))return;Ff.set(i),e.uniformMatrix3fv(this.addr,!1,Ff),Kt(n,i)}}function ov(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Jt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Kt(n,t)}else{if(Jt(n,i))return;Uf.set(i),e.uniformMatrix4fv(this.addr,!1,Uf),Kt(n,i)}}function lv(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function cv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Jt(n,t))return;e.uniform2iv(this.addr,t),Kt(n,t)}}function hv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Jt(n,t))return;e.uniform3iv(this.addr,t),Kt(n,t)}}function uv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Jt(n,t))return;e.uniform4iv(this.addr,t),Kt(n,t)}}function dv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function fv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Jt(n,t))return;e.uniform2uiv(this.addr,t),Kt(n,t)}}function pv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Jt(n,t))return;e.uniform3uiv(this.addr,t),Kt(n,t)}}function mv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Jt(n,t))return;e.uniform4uiv(this.addr,t),Kt(n,t)}}function Ko(e){if(e.version===0)e.compareFunction=Qc,e.needsUpdate=!0;return e}function gv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Ko(np);else r=tp;n.setTexture2D(t||r,s)}function xv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||rp,s)}function _v(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Ko(ip);else r=ap;n.setTextureCube(t||r,s)}function vv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||sp,s)}function yv(e){switch(e){case 5126:return tv;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return av;case 35676:return ov;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return dv;case 36294:return fv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return vv}}function Mv(e,t){e.uniform1fv(this.addr,t)}function Sv(e,t){let n=mr(t,this.size,2);e.uniform2fv(this.addr,n)}function bv(e,t){let n=mr(t,this.size,3);e.uniform3fv(this.addr,n)}function Ev(e,t){let n=mr(t,this.size,4);e.uniform4fv(this.addr,n)}function Tv(e,t){let n=mr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wv(e,t){let n=mr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Av(e,t){let n=mr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Rv(e,t){e.uniform1iv(this.addr,t)}function Cv(e,t){e.uniform2iv(this.addr,t)}function Iv(e,t){e.uniform3iv(this.addr,t)}function Pv(e,t){e.uniform4iv(this.addr,t)}function Lv(e,t){e.uniform1uiv(this.addr,t)}function Dv(e,t){e.uniform2uiv(this.addr,t)}function Nv(e,t){e.uniform3uiv(this.addr,t)}function Uv(e,t){e.uniform4uiv(this.addr,t)}function Fv(e,t,n){let i=this.cache,s=t.length,r=Jo(n,s);if(!Jt(i,r))e.uniform1iv(this.addr,r),Kt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Ko(np);else a=tp;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Ov(e,t,n){let i=this.cache,s=t.length,r=Jo(n,s);if(!Jt(i,r))e.uniform1iv(this.addr,r),Kt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||rp,r[a])}function Bv(e,t,n){let i=this.cache,s=t.length,r=Jo(n,s);if(!Jt(i,r))e.uniform1iv(this.addr,r),Kt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Ko(ip);else a=ap;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function zv(e,t,n){let i=this.cache,s=t.length,r=Jo(n,s);if(!Jt(i,r))e.uniform1iv(this.addr,r),Kt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||sp,r[a])}function Hv(e){switch(e){case 5126:return Mv;case 35664:return Sv;case 35665:return bv;case 35666:return Ev;case 35674:return Tv;case 35675:return wv;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Iv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Nv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}}class op{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yv(t.type)}}class lp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hv(t.type)}}class cp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Dh=/(\w+)(\])?(\[|\.)?/g;function Bf(e,t){e.seq.push(t),e.map[t.id]=t}function Gv(e,t,n){let i=e.name,s=i.length;Dh.lastIndex=0;while(!0){let r=Dh.exec(i),a=Dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Bf(n,c===void 0?new op(o,e,t):new lp(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new cp(o),Bf(n,d);n=d}}}class va{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Gv(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function zf(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var kv=37297,Wv=0;function Vv(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Hf=new et;function Xv(e){dt._getMatrix(Hf,dt.workingColorSpace,e);let t=`mat3( ${Hf.elements.map((n)=>n.toFixed(4))} )`;switch(dt.getTransfer(e)){case $c:return[t,"LinearTransferOETF"];case wt:return[t,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Gf(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Vv(e.getShaderSource(t),o)}else return r}function qv(e,t){let n=Xv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yv={[$r]:"Linear",[Jr]:"Reinhard",[Kr]:"Cineon",[ds]:"ACESFilmic",[jr]:"AgX",[ea]:"Neutral",[Qr]:"Custom"};function Zv(e,t){let n=Yv[t];if(n===void 0)return Ze("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Yo=new L;function $v(){dt.getLuminanceCoefficients(Yo);let e=Yo.x.toFixed(4),t=Yo.y.toFixed(4),n=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Jv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Kv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Qv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function _a(e){return e!==""}function kf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(e){return e.replace(jv,ey)}function ey(e,t){let n=lt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uh(n)}var ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(e){return e.replace(ty,ny)}function ny(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var iy={[us]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function sy(e){return iy[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ry={[Hi]:"ENVMAP_MODE_REFRACTION"};function ay(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return ry[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oy={[Zd]:"ENVMAP_BLENDING_MULTIPLY",[$d]:"ENVMAP_BLENDING_MIX",[Jd]:"ENVMAP_BLENDING_ADD"};function ly(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return oy[e.combine]||"ENVMAP_BLENDING_NONE"}function cy(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=sy(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ay(n),d=ly(n),u=Jv(n),g=Kv(r),p=s.createProgram(),_,m,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(_a).join(`
`),_.length>0)_+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(_a).join(`
`),m.length>0)m+=`
`}else _=[Xf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),m=[Xf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ci?"#define TONE_MAPPING":"",n.toneMapping!==ci?lt.tonemapping_pars_fragment:"",n.toneMapping!==ci?Zv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,qv("linearToOutputTexel",n.outputColorSpace),$v(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(_a).join(`
`);if(a=Uh(a),a=kf(a,n),a=Wf(a,n),o=Uh(o),o=kf(o,n),o=Wf(o,n),a=Vf(a),o=Vf(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",n.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let M=f+_+a,S=f+m+o,y=zf(s,s.VERTEX_SHADER,M),b=zf(s,s.FRAGMENT_SHADER,S);if(s.attachShader(p,y),s.attachShader(p,b),n.index0AttributeName!==void 0)s.bindAttribLocation(p,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(p,0,"position");s.linkProgram(p);function w(F){if(e.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(b)||"",I=C.trim(),k=z.trim(),W=P.trim(),H=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,p,y,b);else{let D=Gf(s,y,"vertex"),O=Gf(s,b,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+I+`
`+D+`
`+O)}else if(I!=="")Ze("WebGLProgram: Program Info Log:",I);else if(k===""||W==="")G=!1;if(G)F.diagnostics={runnable:H,programLog:I,vertexShader:{log:k,prefix:_},fragmentShader:{log:W,prefix:m}}}s.deleteShader(y),s.deleteShader(b),x=new va(s,p),v=Qv(s,p)}let x;this.getUniforms=function(){if(x===void 0)w(this);return x};let v;this.getAttributes=function(){if(v===void 0)w(this);return v};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(p,kv);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Wv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}var hy=0;class hp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new up(e),t.set(e,n);return n}}class up{constructor(e){this.id=hy++,this.code=e,this.usedTimes=0}}function uy(e){return e===gs||e===So||e===bo}function dy(e,t,n,i,s,r){let a=new wo,o=new hp,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){if(l.add(x),x===0)return"uv";return`uv${x}`}function p(x,v,A,F,C,z){let P=F.fog,I=C.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?F.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||k,W),G=u[x.type],D=i.precision;if(x.precision!==null){if(D=i.getMaxPrecision(x.precision),D!==x.precision)Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead.")}let O=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=O!==void 0?O.length:0,te=0;if(I.morphAttributes.position!==void 0)te=1;if(I.morphAttributes.normal!==void 0)te=2;if(I.morphAttributes.color!==void 0)te=3;let q,re,fe,Re;if(G){let Te=di[G];q=Te.vertexShader,re=Te.fragmentShader}else{q=x.vertexShader,re=x.fragmentShader;let Te=o.getVertexShaderStage(x),ct=o.getFragmentShaderStage(x);o.update(x,Te,ct),fe=Te.id,Re=ct.id}let Le=e.getRenderTarget(),_e=e.state.buffers.depth.getReversed(),tt=C.isInstancedMesh===!0,nt=C.isBatchedMesh===!0,Z=!!x.map,me=!!x.matcap,J=!!H,ne=J&&H.isPMREMTexture===!0,ie=!!x.aoMap,pe=!!x.lightMap,be=!!x.bumpMap&&x.wireframe===!1,De=!!x.normalMap,Fe=!!x.displacementMap,st=!!x.emissiveMap,Je=!!x.metalnessMap,Ge=!!x.roughnessMap,U=x.anisotropy>0,Xe=x.clearcoat>0,Ie=x.diffuseRoughness>0,ft=x.dispersion>0,he=x.retroreflectivity>0,ot=x.iridescence>0,He=x.sheen>0,$e=x.transmission>0,Ht=U&&!!x.anisotropyMap,R=Xe&&!!x.clearcoatMap,E=Xe&&!!x.clearcoatNormalMap,V=Xe&&!!x.clearcoatRoughnessMap,ce=Ie&&!!x.diffuseRoughnessMap,oe=ot&&!!x.iridescenceMap,ge=ot&&!!x.iridescenceThicknessMap,ye=He&&!!x.sheenColorMap,j=He&&!!x.sheenRoughnessMap,se=!!x.specularMap,ve=!!x.specularColorMap,ke=!!x.specularIntensityMap,N=$e&&!!x.transmissionMap,ee=$e&&!!x.thicknessMap,le=!!x.gradientMap,ue=!!x.alphaMap,Ee=x.alphaTest>0,Ae=!!x.alphaHash,Pe=!!x.extensions,xe=ci;if(x.toneMapped){if(Le===null||Le.isXRRenderTarget===!0)xe=e.toneMapping}let rt=ne?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ze={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:q,fragmentShader:re,defines:x.defines,customVertexShaderID:fe,customFragmentShaderID:Re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:nt,batchingColor:nt&&C._colorsTexture!==null,instancing:tt,instancingColor:tt&&C.instanceColor!==null,instancingMorph:tt&&C.morphTexture!==null,outputColorSpace:Le===null?e.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Z,matcap:me,envMap:J,envMapMode:J&&H.mapping,envMapPMREM:ne,envMapMaxLod:ne?rt.length-1:null,envMapSize:ne?rt[0].width:null,aoMap:ie,lightMap:pe,bumpMap:be,normalMap:De,displacementMap:Fe,emissiveMap:st,normalMapObjectSpace:De&&x.normalMapType===of,normalMapTangentSpace:De&&x.normalMapType===Yc,packedNormalMap:De&&x.normalMapType===Yc&&uy(x.normalMap.format),metalnessMap:Je,roughnessMap:Ge,anisotropy:U,anisotropyMap:Ht,clearcoat:Xe,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:Ie,diffuseRoughnessMap:ce,dispersion:ft,retroreflection:he,iridescence:ot,iridescenceMap:oe,iridescenceThicknessMap:ge,sheen:He,sheenColorMap:ye,sheenRoughnessMap:j,specularMap:se,specularColorMap:ve,specularIntensityMap:ke,transmission:$e,transmissionMap:N,thicknessMap:ee,gradientMap:le,opaque:x.transparent===!1&&x.blending===Zr&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:Ee,alphaHash:Ae,combine:x.combine,mapUv:Z&&g(x.map.channel),aoMapUv:ie&&g(x.aoMap.channel),lightMapUv:pe&&g(x.lightMap.channel),bumpMapUv:be&&g(x.bumpMap.channel),normalMapUv:De&&g(x.normalMap.channel),displacementMapUv:Fe&&g(x.displacementMap.channel),emissiveMapUv:st&&g(x.emissiveMap.channel),metalnessMapUv:Je&&g(x.metalnessMap.channel),roughnessMapUv:Ge&&g(x.roughnessMap.channel),anisotropyMapUv:Ht&&g(x.anisotropyMap.channel),clearcoatMapUv:R&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&g(x.sheenRoughnessMap.channel),specularMapUv:se&&g(x.specularMap.channel),specularColorMapUv:ve&&g(x.specularColorMap.channel),specularIntensityMapUv:ke&&g(x.specularIntensityMap.channel),transmissionMapUv:N&&g(x.transmissionMap.channel),thicknessMapUv:ee&&g(x.thicknessMap.channel),alphaMapUv:ue&&g(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(De||U),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Z||ue),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&De===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:te,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter((Te)=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:xe,decodeVideoTexture:Z&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:st&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_t,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Pe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&x.extensions.multiDraw===!0||nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function _(x){let v=[];if(x.shaderID)v.push(x.shaderID);else v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID);if(x.defines!==void 0)for(let A in x.defines)v.push(A),v.push(x.defines[A]);if(x.isRawShaderMaterial===!1)m(v,x),f(v,x);return v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function f(x,v){if(a.disableAll(),v.instancing)a.enable(0);if(v.instancingColor)a.enable(1);if(v.instancingMorph)a.enable(2);if(v.matcap)a.enable(3);if(v.envMap)a.enable(4);if(v.normalMapObjectSpace)a.enable(5);if(v.normalMapTangentSpace)a.enable(6);if(v.clearcoat)a.enable(7);if(v.iridescence)a.enable(8);if(v.alphaTest)a.enable(9);if(v.vertexColors)a.enable(10);if(v.vertexAlphas)a.enable(11);if(v.vertexUv1s)a.enable(12);if(v.vertexUv2s)a.enable(13);if(v.vertexUv3s)a.enable(14);if(v.vertexTangents)a.enable(15);if(v.anisotropy)a.enable(16);if(v.alphaHash)a.enable(17);if(v.batching)a.enable(18);if(v.dispersion)a.enable(19);if(v.retroreflection)a.enable(24);if(v.diffuseRoughness)a.enable(25);if(v.batchingColor)a.enable(20);if(v.gradientMap)a.enable(21);if(v.packedNormalMap)a.enable(22);if(v.vertexNormals)a.enable(23);if(x.push(a.mask),a.disableAll(),v.fog)a.enable(0);if(v.useFog)a.enable(1);if(v.flatShading)a.enable(2);if(v.logarithmicDepthBuffer)a.enable(3);if(v.reversedDepthBuffer)a.enable(4);if(v.skinning)a.enable(5);if(v.morphTargets)a.enable(6);if(v.morphNormals)a.enable(7);if(v.morphColors)a.enable(8);if(v.premultipliedAlpha)a.enable(9);if(v.shadowMapEnabled)a.enable(10);if(v.doubleSided)a.enable(11);if(v.flipSided)a.enable(12);if(v.useDepthPacking)a.enable(13);if(v.dithering)a.enable(14);if(v.transmission)a.enable(15);if(v.sheen)a.enable(16);if(v.opaque)a.enable(17);if(v.pointsUvs)a.enable(18);if(v.decodeVideoTexture)a.enable(19);if(v.decodeVideoTextureEmissive)a.enable(20);if(v.alphaToCoverage)a.enable(21);if(v.numLightProbeGrids>0)a.enable(22);if(v.hasPositionAttribute)a.enable(23);x.push(a.mask)}function M(x){let v=u[x.type],A;if(v){let F=di[v];A=Ai.clone(F.uniforms)}else A=x.uniforms;return A}function S(x,v){let A=h.get(v);if(A!==void 0)++A.usedTimes;else A=new cy(e,v,x,s),c.push(A),h.set(v,A);return A}function y(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:w}}function fy(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function py(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function qf(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Yf(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let g=0;if(u.isInstancedMesh)g+=2;if(u.isSkinnedMesh)g+=1;return g}function o(u,g,p,_,m,f){let M=e[t];if(M===void 0)M={id:u.id,object:u,geometry:g,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:f},e[t]=M;else M.id=u.id,M.object=u,M.geometry=g,M.material=p,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=f;return t++,M}function l(u,g,p,_,m,f,M){if(M.reversedDepth===!0)m=-m;let S=o(u,g,p,_,m,f);if(p.transmission>0)i.push(S);else if(p.transparent===!0)s.push(S);else n.push(S)}function c(u,g,p,_,m,f){let M=o(u,g,p,_,m,f);if(p.transmission>0)i.unshift(M);else if(p.transparent===!0)s.unshift(M);else n.unshift(M)}function h(u,g){if(n.length>1)n.sort(u||py);if(i.length>1)i.sort(g||qf);if(s.length>1)s.sort(g||qf)}function d(){for(let u=t,g=e.length;u<g;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function my(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Yf,e.set(i,[a]);else if(s>=r.length)a=new Yf,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function gy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new L,color:new de};break;case"SpotLight":n={position:new L,direction:new L,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new L,color:new de,distance:0,decay:0};break;case"HemisphereLight":n={direction:new L,skyColor:new de,groundColor:new de};break;case"RectAreaLight":n={color:new de,position:new L,halfWidth:new L,halfHeight:new L};break}return e[t.id]=n,n}}}function xy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var _y=0;function vy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function yy(e){let t=new gy,n=xy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new xt,a=new xt;function o(c){let h=0,d=0,u=0,g=0,p=0,_=0,m=0,f=0,M=0,S=0,y=0,b=0,w=0,x=0,v=0,A=0;c.sort(vy);for(let C=0,z=c.length;C<z;C++){let P=c[C],{color:I,intensity:k,distance:W}=P,H=null;if(P.shadow&&P.shadow.map)if(P.shadow.map.texture.format===gs)H=P.shadow.map.texture;else H=P.shadow.map.depthTexture||P.shadow.map.texture;if(P.isAmbientLight)h+=I.r*k,d+=I.g*k,u+=I.b*k;else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let D=P.shadow,O=n.get(P);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[p]=O,i.sunShadowMap[p]=H;let K=D.getViewportCount();for(let te=0;te<K;te++)i.sunShadowMatrix[_+te]=D.getMatrix(te),i.sunShadowCascade[_+te]=D._cascadeData[te];_+=K,p++}i.sun[g]=G,g++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let D=P.shadow,O=n.get(P);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,i.directionalShadow[m]=O,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=P.shadow.matrix,b++}i.directional[m]=G,m++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(I).multiplyScalar(k),G.distance=W,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[M]=G;let D=P.shadow;if(P.map){if(i.spotLightMap[v]=P.map,v++,D.updateMatrices(P),P.castShadow)A++}if(i.spotLightMatrix[M]=D.matrix,P.castShadow){let O=n.get(P);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,i.spotShadow[M]=O,i.spotShadowMap[M]=H,x++}M++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(I).multiplyScalar(k),G.halfWidth.set(P.width*0.5,0,0),G.halfHeight.set(0,P.height*0.5,0),i.rectArea[S]=G,S++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let D=P.shadow,O=n.get(P);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,O.shadowCameraNear=D.camera.near,O.shadowCameraFar=D.camera.far,i.pointShadow[f]=O,i.pointShadowMap[f]=H,i.pointShadowMatrix[f]=P.shadow.matrix,w++}i.point[f]=G,f++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(k),G.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[y]=G,y++}}if(S>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2;else i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let F=i.hash;if(F.sunLength!==g||F.directionalLength!==m||F.pointLength!==f||F.spotLength!==M||F.rectAreaLength!==S||F.hemiLength!==y||F.numSunShadows!==p||F.numDirectionalShadows!==b||F.numPointShadows!==w||F.numSpotShadows!==x||F.numSpotMaps!==v)i.sun.length=g,i.directional.length=m,i.spot.length=M,i.rectArea.length=S,i.point.length=f,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+v-A,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=A,F.sunLength=g,F.directionalLength=m,F.pointLength=f,F.spotLength=M,F.rectAreaLength=S,F.hemiLength=y,F.numSunShadows=p,F.numDirectionalShadows=b,F.numPointShadows=w,F.numSpotShadows=x,F.numSpotMaps=v,i.version=_y++}function l(c,h){let d=0,u=0,g=0,p=0,_=0,m=0,f=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let y=c[M];if(y.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(f),d++}else if(y.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),u++}else if(y.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),p++}else if(y.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),b.halfWidth.set(y.width*0.5,0,0),b.halfHeight.set(0,y.height*0.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let b=i.point[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),g++}else if(y.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function Zf(e){let t=new yy(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function My(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Zf(e),t.set(s,[o]);else if(r>=a.length)o=new Zf(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`,Ey=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Ty=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],$f=new xt,xa=new L,Nh=new L;function wy(e,t,n){let i=new cs,s=new ae,r=new ae,a=new Pt,o=new gh,l=new xh,c={},h=n.maxTextureSize,d={[sr]:pn,[pn]:sr,[_t]:_t},u=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Sy,fragmentShader:by}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let p=new gt;p.setAttribute("position",new Ut(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new it(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let f=this.type;this.render=function(w,x,v){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(w.length===0)return;if(this.type===yd)Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us;let A=e.getRenderTarget(),F=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),z=e.state;if(z.setBlending(Si),z.buffers.depth.getReversed()===!0)z.buffers.color.setClear(0,0,0,0);else z.buffers.color.setClear(1,1,1,1);z.buffers.depth.setTest(!0),z.setScissorTest(!1);let P=f!==this.type;if(P)x.traverse(function(I){if(I.material)if(Array.isArray(I.material))I.material.forEach((k)=>k.needsUpdate=!0);else I.material.needsUpdate=!0});for(let I=0,k=w.length;I<k;I++){let W=w[I],H=W.shadow;if(H===void 0){Ze("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let G=H.getFrameExtents();if(s.multiply(G),r.copy(H.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/G.x),s.x=r.x*G.x,H.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/G.y),s.y=r.y*G.y,H.mapSize.y=r.y}let D=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=D,H.map===null||P===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===ir){if(W.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Yt(s.x,s.y,{format:gs,type:jt,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Wi(s.x,s.y,On),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=ms,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Cn,H.map.depthTexture.magFilter=Cn}else{if(W.isPointLight)H.map=new $o(s.x),H.map.depthTexture=new Lo(s.x,ki);else H.map=new Yt(s.x,s.y),H.map.depthTexture=new Wi(s.x,s.y,ki);if(H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=ms,this.type===us)H.map.depthTexture.compareFunction=D?Kc:Jc,H.map.depthTexture.minFilter=Tn,H.map.depthTexture.magFilter=Tn;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Cn,H.map.depthTexture.magFilter=Cn}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y))H.map.setSize(s.x,s.y);let O=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(W.isPointLight!==!0)H.updateMatrices(W,v);let K=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let te=0;te<O;te++){let q=H.getCamera(te);if(W.isPointLight){let{camera:re,matrix:fe}=H,Re=W.distance||re.far;if(Re!==re.far)re.far=Re,re.updateProjectionMatrix();xa.setFromMatrixPosition(W.matrixWorld),re.position.copy(xa),Nh.copy(re.position),Nh.add(Ey[te]),re.up.copy(Ty[te]),re.lookAt(Nh),re.updateMatrixWorld(),fe.makeTranslation(-xa.x,-xa.y,-xa.z),$f.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),H._frustum.setFromProjectionMatrix($f,re.coordinateSystem,re.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,te),e.clear();else{if(te===0)e.setRenderTarget(H.map),e.clear();let re=H.getViewport(te);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),z.viewport(a)}i=H.getFrustum(te),y(x,v,q,W,K,this.type)}if(H.isPointLightShadow!==!0&&this.type===ir)M(H,v);H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(A,F,C)};function M(w,x){let v=t.update(_);if(u.defines.VSM_SAMPLES!==w.blurSamples)u.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new Yt(s.x,s.y,{format:gs,type:jt});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(x,null,v,u,_,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(x,null,v,g,_,null)}function S(w,x,v,A){let F=null,C=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)F=C;else if(F=v.isPointLight===!0?l:o,e.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=F.uuid,P=x.uuid,I=c[z];if(I===void 0)I={},c[z]=I;let k=I[P];if(k===void 0)k=F.clone(),I[P]=k,x.addEventListener("dispose",b);F=k}if(F.visible=x.visible,F.wireframe=x.wireframe,A===ir)F.side=x.shadowSide!==null?x.shadowSide:x.side;else F.side=x.shadowSide!==null?x.shadowSide:d[x.side];if(F.alphaMap=x.alphaMap,F.alphaTest=x.alphaToCoverage===!0?0.5:x.alphaTest,F.map=x.map,F.clipShadows=x.clipShadows,F.clippingPlanes=x.clippingPlanes,F.clipIntersection=x.clipIntersection,F.displacementMap=x.displacementMap,F.displacementScale=x.displacementScale,F.displacementBias=x.displacementBias,F.wireframeLinewidth=x.wireframeLinewidth,F.linewidth=x.linewidth,v.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let z=e.properties.get(F);z.light=v}return F}function y(w,x,v,A,F,C){if(w.visible===!1)return;if(w.layers.test(F)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&C===ir)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let I=t.update(w),k=w.material;if(Array.isArray(k)){let W=I.groups;for(let H=0,G=W.length;H<G;H++){let D=W[H],O=k[D.materialIndex];if(O&&O.visible){let K=S(w,O,A,C);w.onBeforeShadow(e,w,x,v,I,K,D),e.renderBufferDirect(v,null,I,K,w,D),w.onAfterShadow(e,w,x,v,I,K,D)}}}else if(k.visible){let W=S(w,k,A,C);w.onBeforeShadow(e,w,x,v,I,W,null),e.renderBufferDirect(v,null,I,W,w,null),w.onAfterShadow(e,w,x,v,I,W,null)}}}let P=w.children;for(let I=0,k=P.length;I<k;I++)y(P[I],x,v,A,F,C)}function b(w){w.target.removeEventListener("dispose",b);for(let v in c){let A=c[v],F=w.target.uuid;if(F in A)A[F].dispose(),delete A[F]}}}function Ay(e,t){function n(){let N=!1,ee=new Pt,le=null,ue=new Pt(0,0,0,0);return{setMask:function(Ee){if(le!==Ee&&!N)e.colorMask(Ee,Ee,Ee,Ee),le=Ee},setLocked:function(Ee){N=Ee},setClear:function(Ee,Ae,Pe,xe,rt){if(rt===!0)Ee*=xe,Ae*=xe,Pe*=xe;if(ee.set(Ee,Ae,Pe,xe),ue.equals(ee)===!1)e.clearColor(Ee,Ae,Pe,xe),ue.copy(ee)},reset:function(){N=!1,le=null,ue.set(-1,0,0,0)}}}function i(){let N=!1,ee=!1,le=null,ue=null,Ee=null;return{setReversed:function(Ae){if(ee!==Ae){let Pe=t.get("EXT_clip_control");if(Ae)Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT);else Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);ee=Ae;let xe=Ee;Ee=null,this.setClear(xe)}},getReversed:function(){return ee},setTest:function(Ae){if(Ae)_e(e.DEPTH_TEST);else tt(e.DEPTH_TEST)},setMask:function(Ae){if(le!==Ae&&!N)e.depthMask(Ae),le=Ae},setFunc:function(Ae){if(ee)Ae=gf[Ae];if(ue!==Ae){switch(Ae){case Gd:e.depthFunc(e.NEVER);break;case kd:e.depthFunc(e.ALWAYS);break;case Wd:e.depthFunc(e.LESS);break;case cc:e.depthFunc(e.LEQUAL);break;case Vd:e.depthFunc(e.EQUAL);break;case Xd:e.depthFunc(e.GEQUAL);break;case qd:e.depthFunc(e.GREATER);break;case Yd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=Ae}},setLocked:function(Ae){N=Ae},setClear:function(Ae){if(Ee!==Ae){if(Ee=Ae,ee)Ae=1-Ae;e.clearDepth(Ae)}},reset:function(){N=!1,le=null,ue=null,Ee=null,ee=!1}}}function s(){let N=!1,ee=null,le=null,ue=null,Ee=null,Ae=null,Pe=null,xe=null,rt=null;return{setTest:function(ze){if(!N)if(ze)_e(e.STENCIL_TEST);else tt(e.STENCIL_TEST)},setMask:function(ze){if(ee!==ze&&!N)e.stencilMask(ze),ee=ze},setFunc:function(ze,Te,ct){if(le!==ze||ue!==Te||Ee!==ct)e.stencilFunc(ze,Te,ct),le=ze,ue=Te,Ee=ct},setOp:function(ze,Te,ct){if(Ae!==ze||Pe!==Te||xe!==ct)e.stencilOp(ze,Te,ct),Ae=ze,Pe=Te,xe=ct},setLocked:function(ze){N=ze},setClear:function(ze){if(rt!==ze)e.clearStencil(ze),rt=ze},reset:function(){N=!1,ee=null,le=null,ue=null,Ee=null,Ae=null,Pe=null,xe=null,rt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},g=new WeakMap,p=[],_=null,m=!1,f=null,M=null,S=null,y=null,b=null,w=null,x=null,v=new de(0,0,0),A=0,F=!1,C=null,z=null,P=null,I=null,k=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,G=0,D=e.getParameter(e.VERSION);if(D.indexOf("WebGL")!==-1)G=parseFloat(/^WebGL (\d)/.exec(D)[1]),H=G>=1;else if(D.indexOf("OpenGL ES")!==-1)G=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),H=G>=2;let O=null,K={},te=e.getParameter(e.SCISSOR_BOX),q=e.getParameter(e.VIEWPORT),re=new Pt().fromArray(te),fe=new Pt().fromArray(q);function Re(N,ee,le,ue){let Ee=new Uint8Array(4),Ae=e.createTexture();e.bindTexture(N,Ae),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Pe=0;Pe<le;Pe++)if(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)e.texImage3D(ee,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,Ee);else e.texImage2D(ee+Pe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ee);return Ae}let Le={};Le[e.TEXTURE_2D]=Re(e.TEXTURE_2D,e.TEXTURE_2D,1),Le[e.TEXTURE_CUBE_MAP]=Re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[e.TEXTURE_2D_ARRAY]=Re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Le[e.TEXTURE_3D]=Re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(e.DEPTH_TEST),a.setFunc(cc),De(!1),Fe(ac),_e(e.CULL_FACE),pe(Si);function _e(N){if(h[N]!==!0)e.enable(N),h[N]=!0}function tt(N){if(h[N]!==!1)e.disable(N),h[N]=!1}function nt(N,ee){if(N===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===ee&&u[e.READ_FRAMEBUFFER]===ee)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,ee),u[e.DRAW_FRAMEBUFFER]=ee,u[e.READ_FRAMEBUFFER]=ee,!0}if(u[N]===ee)return!1;return e.bindFramebuffer(N,ee),u[N]=ee,!0}function Z(N){if(N===e.FRAMEBUFFER)N=e.DRAW_FRAMEBUFFER;return u[N]||null}function me(N,ee){let le=p,ue=!1;if(N){if(le=g.get(ee),le===void 0)le=[],g.set(ee,le);let Ee=N.textures;if(le.length!==Ee.length||le[0]!==e.COLOR_ATTACHMENT0){for(let Ae=0,Pe=Ee.length;Ae<Pe;Ae++)le[Ae]=e.COLOR_ATTACHMENT0+Ae;le.length=Ee.length,ue=!0}}else if(le[0]!==e.BACK)le[0]=e.BACK,ue=!0;if(ue)e.drawBuffers(le)}function J(N){if(_!==N)return e.useProgram(N),_=N,!0;return!1}let ne={[rr]:e.FUNC_ADD,[Sd]:e.FUNC_SUBTRACT,[bd]:e.FUNC_REVERSE_SUBTRACT};ne[Ed]=e.MIN,ne[Td]=e.MAX;let ie={[wd]:e.ZERO,[Ad]:e.ONE,[Rd]:e.SRC_COLOR,[Id]:e.SRC_ALPHA,[Fd]:e.SRC_ALPHA_SATURATE,[Nd]:e.DST_COLOR,[Ld]:e.DST_ALPHA,[Cd]:e.ONE_MINUS_SRC_COLOR,[Pd]:e.ONE_MINUS_SRC_ALPHA,[Ud]:e.ONE_MINUS_DST_COLOR,[Dd]:e.ONE_MINUS_DST_ALPHA,[Od]:e.CONSTANT_COLOR,[Bd]:e.ONE_MINUS_CONSTANT_COLOR,[zd]:e.CONSTANT_ALPHA,[Hd]:e.ONE_MINUS_CONSTANT_ALPHA};function pe(N,ee,le,ue,Ee,Ae,Pe,xe,rt,ze){if(N===Si){if(m===!0)tt(e.BLEND),m=!1;return}if(m===!1)_e(e.BLEND),m=!0;if(N!==Md){if(N!==f||ze!==F){if(M!==rr||b!==rr)e.blendEquation(e.FUNC_ADD),M=rr,b=rr;if(ze)switch(N){case Zr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case an:e.blendFunc(e.ONE,e.ONE);break;case oc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case lc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ye("WebGLState: Invalid blending: ",N);break}else switch(N){case Zr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case an:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case oc:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",N);break}S=null,y=null,w=null,x=null,v.set(0,0,0),A=0,f=N,F=ze}return}if(Ee=Ee||ee,Ae=Ae||le,Pe=Pe||ue,ee!==M||Ee!==b)e.blendEquationSeparate(ne[ee],ne[Ee]),M=ee,b=Ee;if(le!==S||ue!==y||Ae!==w||Pe!==x)e.blendFuncSeparate(ie[le],ie[ue],ie[Ae],ie[Pe]),S=le,y=ue,w=Ae,x=Pe;if(xe.equals(v)===!1||rt!==A)e.blendColor(xe.r,xe.g,xe.b,rt),v.copy(xe),A=rt;f=N,F=!1}function be(N,ee){N.side===_t?tt(e.CULL_FACE):_e(e.CULL_FACE);let le=N.side===pn;if(ee)le=!le;De(le),N.blending===Zr&&N.transparent===!1?pe(Si):pe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ue=N.stencilWrite;if(o.setTest(ue),ue)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);Je(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):tt(e.SAMPLE_ALPHA_TO_COVERAGE)}function De(N){if(C!==N){if(N)e.frontFace(e.CW);else e.frontFace(e.CCW);C=N}}function Fe(N){if(N!==_d){if(_e(e.CULL_FACE),N!==z)if(N===ac)e.cullFace(e.BACK);else if(N===vd)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else tt(e.CULL_FACE);z=N}function st(N){if(N!==P){if(H)e.lineWidth(N);P=N}}function Je(N,ee,le){if(N){if(_e(e.POLYGON_OFFSET_FILL),I!==ee||k!==le){if(I=ee,k=le,a.getReversed())ee=-ee,le=-le;e.polygonOffset(ee,le)}}else tt(e.POLYGON_OFFSET_FILL)}function Ge(N){if(N)_e(e.SCISSOR_TEST);else tt(e.SCISSOR_TEST)}function U(N){if(N===void 0)N=e.TEXTURE0+W-1;if(O!==N)e.activeTexture(N),O=N}function Xe(N,ee,le){if(le===void 0)if(O===null)le=e.TEXTURE0+W-1;else le=O;let ue=K[le];if(ue===void 0)ue={type:void 0,texture:void 0},K[le]=ue;if(ue.type!==N||ue.texture!==ee){if(O!==le)e.activeTexture(le),O=le;e.bindTexture(N,ee||Le[N]),ue.type=N,ue.texture=ee}}function Ie(){let N=K[O];if(N!==void 0&&N.type!==void 0)e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function ft(){try{e.compressedTexImage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function he(){try{e.compressedTexImage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function ot(){try{e.texSubImage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function He(){try{e.texSubImage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function $e(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function Ht(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function R(){try{e.texStorage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function E(){try{e.texStorage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function V(){try{e.texImage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function ce(){try{e.texImage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function oe(N){if(d[N]!==void 0)return d[N];else return e.getParameter(N)}function ge(N,ee){if(d[N]!==ee)e.pixelStorei(N,ee),d[N]=ee}function ye(N){if(re.equals(N)===!1)e.scissor(N.x,N.y,N.z,N.w),re.copy(N)}function j(N){if(fe.equals(N)===!1)e.viewport(N.x,N.y,N.z,N.w),fe.copy(N)}function se(N,ee){let le=c.get(ee);if(le===void 0)le=new WeakMap,c.set(ee,le);let ue=le.get(N);if(ue===void 0)ue=e.getUniformBlockIndex(ee,N.name),e.uniformBlockBinding(ee,ue,ue),le.set(N,ue)}function ve(N,ee,le){let Ee=c.get(ee).get(N);if(l[Ee]!==le)e.bindBufferBase(e.UNIFORM_BUFFER,Ee,le),l[Ee]=le}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},O=null,K={},u={},l={},g=new WeakMap,p=[],_=null,m=!1,f=null,M=null,S=null,y=null,b=null,w=null,x=null,v=new de(0,0,0),A=0,F=!1,C=null,z=null,P=null,I=null,k=null,re.set(0,0,e.canvas.width,e.canvas.height),fe.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:tt,bindFramebuffer:nt,getBoundFramebuffer:Z,drawBuffers:me,useProgram:J,setBlending:pe,setMaterial:be,setFlipSided:De,setCullFace:Fe,setLineWidth:st,setPolygonOffset:Je,setScissorTest:Ge,activeTexture:U,bindTexture:Xe,unbindTexture:Ie,compressedTexImage2D:ft,compressedTexImage3D:he,texImage2D:V,texImage3D:ce,pixelStorei:ge,getParameter:oe,updateUBOMapping:se,uniformBlockBinding:ve,texStorage2D:R,texStorage3D:E,texSubImage2D:ot,texSubImage3D:He,compressedTexSubImage2D:$e,compressedTexSubImage3D:Ht,scissor:ye,viewport:j,reset:ke}}function Ry(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,d=new Set,u,g=new WeakMap,p=new Set,_=new FinalizationRegistry((R)=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function f(R,E){return m?new OffscreenCanvas(R,E):kr("canvas")}function M(R,E,V){let ce=1,oe=Ht(R);if(oe.width>V||oe.height>V)ce=V/Math.max(oe.width,oe.height);if(ce<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(ce*oe.width),ye=Math.floor(ce*oe.height);if(u===void 0)u=f(ge,ye);let j=E?f(ge,ye):u;return j.width=ge,j.height=ye,j.getContext("2d").drawImage(R,0,0,ge,ye),Ze("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ge+"x"+ye+")."),j}else{if("data"in R)Ze("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+").");return R}return R}function S(R){if(R.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return R.generateMipmaps}function y(R){e.generateMipmap(R)}function b(R){if(R.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function w(R,E,V,ce,oe,ge=!1){if(R!==null){if(e[R]!==void 0)return e[R];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ye;if(ce){if(ye=t.get("EXT_texture_norm16"),!ye)Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let j=E;if(E===e.RED){if(V===e.FLOAT)j=e.R32F;if(V===e.HALF_FLOAT)j=e.R16F;if(V===e.UNSIGNED_BYTE)j=e.R8;if(V===e.UNSIGNED_SHORT&&ye)j=ye.R16_EXT;if(V===e.SHORT&&ye)j=ye.R16_SNORM_EXT}if(E===e.RED_INTEGER){if(V===e.UNSIGNED_BYTE)j=e.R8UI;if(V===e.UNSIGNED_SHORT)j=e.R16UI;if(V===e.UNSIGNED_INT)j=e.R32UI;if(V===e.BYTE)j=e.R8I;if(V===e.SHORT)j=e.R16I;if(V===e.INT)j=e.R32I}if(E===e.RG){if(V===e.FLOAT)j=e.RG32F;if(V===e.HALF_FLOAT)j=e.RG16F;if(V===e.UNSIGNED_BYTE)j=e.RG8;if(V===e.UNSIGNED_SHORT&&ye)j=ye.RG16_EXT;if(V===e.SHORT&&ye)j=ye.RG16_SNORM_EXT}if(E===e.RG_INTEGER){if(V===e.UNSIGNED_BYTE)j=e.RG8UI;if(V===e.UNSIGNED_SHORT)j=e.RG16UI;if(V===e.UNSIGNED_INT)j=e.RG32UI;if(V===e.BYTE)j=e.RG8I;if(V===e.SHORT)j=e.RG16I;if(V===e.INT)j=e.RG32I}if(E===e.RGB_INTEGER){if(V===e.UNSIGNED_BYTE)j=e.RGB8UI;if(V===e.UNSIGNED_SHORT)j=e.RGB16UI;if(V===e.UNSIGNED_INT)j=e.RGB32UI;if(V===e.BYTE)j=e.RGB8I;if(V===e.SHORT)j=e.RGB16I;if(V===e.INT)j=e.RGB32I}if(E===e.RGBA_INTEGER){if(V===e.UNSIGNED_BYTE)j=e.RGBA8UI;if(V===e.UNSIGNED_SHORT)j=e.RGBA16UI;if(V===e.UNSIGNED_INT)j=e.RGBA32UI;if(V===e.BYTE)j=e.RGBA8I;if(V===e.SHORT)j=e.RGBA16I;if(V===e.INT)j=e.RGBA32I}if(E===e.RGB){if(V===e.UNSIGNED_SHORT&&ye)j=ye.RGB16_EXT;if(V===e.SHORT&&ye)j=ye.RGB16_SNORM_EXT;if(V===e.UNSIGNED_INT_5_9_9_9_REV)j=e.RGB9_E5;if(V===e.UNSIGNED_INT_10F_11F_11F_REV)j=e.R11F_G11F_B10F}if(E===e.RGBA){let se=ge?$c:dt.getTransfer(oe);if(V===e.FLOAT)j=e.RGBA32F;if(V===e.HALF_FLOAT)j=e.RGBA16F;if(V===e.UNSIGNED_BYTE)j=se===wt?e.SRGB8_ALPHA8:e.RGBA8;if(V===e.UNSIGNED_SHORT&&ye)j=ye.RGBA16_EXT;if(V===e.SHORT&&ye)j=ye.RGBA16_SNORM_EXT;if(V===e.UNSIGNED_SHORT_4_4_4_4)j=e.RGBA4;if(V===e.UNSIGNED_SHORT_5_5_5_1)j=e.RGB5_A1}if(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)t.get("EXT_color_buffer_float");return j}function x(R,E){let V;if(R){if(E===null||E===ki||E===ps)V=e.DEPTH24_STENCIL8;else if(E===On)V=e.DEPTH32F_STENCIL8;else if(E===ia)V=e.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(E===null||E===ki||E===ps)V=e.DEPTH_COMPONENT24;else if(E===On)V=e.DEPTH_COMPONENT32F;else if(E===ia)V=e.DEPTH_COMPONENT16;return V}function v(R,E){if(S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Cn&&R.minFilter!==Tn)return Math.log2(Math.max(E.width,E.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return E.mipmaps.length;else return 1}function A(R){let E=new WeakRef(R);i.get(R).__ref=E,p.add(E),_.register(R,E,E)}function F(R){let E=i.get(R).__ref;if(E===void 0)return;p.delete(E),_.unregister(E)}function C(R){P(R.target)}function z(R){I(R.target)}function P(R){if(R.removeEventListener("dispose",C),F(R),W(R),R.isVideoTexture)h.delete(R);if(R.isHTMLTexture)d.delete(R)}function I(R){R.removeEventListener("dispose",z),F(R),G(R)}function k(){for(let R of p){let E=R.deref();if(E===void 0)continue;if(E.isRenderTarget===!0)I(E);else P(E)}p.clear(),d.clear()}function W(R){let E=i.get(R);if(E.__webglInit===void 0)return;let V=R.source,ce=g.get(V);if(ce){let oe=ce[E.__cacheKey];if(oe.usedTimes--,oe.usedTimes===0)H(R);if(Object.keys(ce).length===0)g.delete(V)}i.remove(R)}function H(R){let E=i.get(R);e.deleteTexture(E.__webglTexture);let V=R.source,ce=g.get(V);delete ce[E.__cacheKey],a.memory.textures--}function G(R){let E=i.get(R);if(E.__depthDisposeCallback)E.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R)P(V);if(R.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(E.__webglFramebuffer[oe]))for(let ge=0;ge<E.__webglFramebuffer[oe].length;ge++)e.deleteFramebuffer(E.__webglFramebuffer[oe][ge]);else e.deleteFramebuffer(E.__webglFramebuffer[oe]);if(E.__webglDepthbuffer)e.deleteRenderbuffer(E.__webglDepthbuffer[oe])}else{if(Array.isArray(E.__webglFramebuffer))for(let oe=0;oe<E.__webglFramebuffer.length;oe++)e.deleteFramebuffer(E.__webglFramebuffer[oe]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer)e.deleteRenderbuffer(E.__webglDepthbuffer);if(E.__webglMultisampledFramebuffer)e.deleteFramebuffer(E.__webglMultisampledFramebuffer);if(E.__webglColorRenderbuffer){for(let oe=0;oe<E.__webglColorRenderbuffer.length;oe++)if(E.__webglColorRenderbuffer[oe])e.deleteRenderbuffer(E.__webglColorRenderbuffer[oe])}if(E.__webglDepthRenderbuffer)e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ce=R.textures;for(let oe=0,ge=ce.length;oe<ge;oe++){let ye=i.get(ce[oe]);if(ye.__webglTexture)e.deleteTexture(ye.__webglTexture),a.memory.textures--;i.remove(ce[oe])}i.remove(R)}let D=0;function O(){D=0}function K(){return D}function te(R){D=R}function q(){let R=D;if(R>=s.maxTextures)Ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures);return D+=1,R}function re(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function fe(R,E){let V=i.get(R);if(R.isVideoTexture)He(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let ce=R.image;if(ce===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(V,R,E);return}}else if(R.isExternalTexture)V.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+E)}function Re(R,E){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){pe(V,R,E);return}else if(R.isExternalTexture)V.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+E)}function Le(R,E){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){pe(V,R,E);return}n.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+E)}function _e(R,E){let V=i.get(R);if(R.version>0&&V.__version!==R.version){be(V,R,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+E)}let tt={[mo]:e.REPEAT,[go]:e.CLAMP_TO_EDGE,[Kd]:e.MIRRORED_REPEAT},nt={[Cn]:e.NEAREST,[xo]:e.NEAREST_MIPMAP_NEAREST,[hc]:e.NEAREST_MIPMAP_LINEAR,[Tn]:e.LINEAR,[Qd]:e.LINEAR_MIPMAP_NEAREST,[Gi]:e.LINEAR_MIPMAP_LINEAR},Z={[lf]:e.NEVER,[Qc]:e.ALWAYS,[cf]:e.LESS,[Jc]:e.LEQUAL,[hf]:e.EQUAL,[Kc]:e.GEQUAL,[uf]:e.GREATER,[df]:e.NOTEQUAL};function me(R,E){let{magFilter:V,minFilter:ce}=E;if(E.type===On&&E.format!==ms&&E.format!==bi&&t.has("OES_texture_float_linear")===!1){if(V!==Cn||ce!==Cn&&ce!==xo)Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");V=Cn,ce=ce!==Cn&&ce!==Tn&&E.mipmaps.length>0?xo:Cn}if(e.texParameteri(R,e.TEXTURE_WRAP_S,tt[E.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,tt[E.wrapT]),R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texParameteri(R,e.TEXTURE_WRAP_R,tt[E.wrapR]);if(e.texParameteri(R,e.TEXTURE_MAG_FILTER,nt[V]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,nt[ce]),E.compareFunction)e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Z[E.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Cn)return;if(E.minFilter!==hc&&E.minFilter!==Gi)return;if(E.type===On&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let oe=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function J(R,E){let V=!1;if(R.__webglInit===void 0)R.__webglInit=!0,E.addEventListener("dispose",C),A(E);let ce=E.source,oe=g.get(ce);if(oe===void 0)oe={},g.set(ce,oe);let ge=re(E);if(ge!==R.__cacheKey){if(oe[ge]===void 0)oe[ge]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,V=!0;oe[ge].usedTimes++;let ye=oe[R.__cacheKey];if(ye!==void 0){if(oe[R.__cacheKey].usedTimes--,ye.usedTimes===0)H(E)}R.__cacheKey=ge,R.__webglTexture=oe[ge].texture}return V}function ne(R,E,V){return Math.floor(Math.floor(R/V)/E)}function ie(R,E,V,ce){let ge=R.updateRanges;if(ge.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,V,ce,E.data);else{ge.sort((ke,N)=>ke.start-N.start);let ye=0;for(let ke=1;ke<ge.length;ke++){let N=ge[ye],ee=ge[ke],le=N.start+N.count,ue=ne(ee.start,E.width,4),Ee=ne(N.start,E.width,4);if(ee.start<=le+1&&ue===Ee&&ne(ee.start+ee.count-1,E.width,4)===ue)N.count=Math.max(N.count,ee.start+ee.count-N.start);else++ye,ge[ye]=ee}ge.length=ye+1;let j=n.getParameter(e.UNPACK_ROW_LENGTH),se=n.getParameter(e.UNPACK_SKIP_PIXELS),ve=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let ke=0,N=ge.length;ke<N;ke++){let ee=ge[ke],le=Math.floor(ee.start/4),ue=Math.ceil(ee.count/4),Ee=le%E.width,Ae=Math.floor(le/E.width),Pe=ue,xe=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ae),n.texSubImage2D(e.TEXTURE_2D,0,Ee,Ae,Pe,1,V,ce,E.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,j),n.pixelStorei(e.UNPACK_SKIP_PIXELS,se),n.pixelStorei(e.UNPACK_SKIP_ROWS,ve)}}function pe(R,E,V){let ce=e.TEXTURE_2D;if(E.isDataArrayTexture||E.isCompressedArrayTexture)ce=e.TEXTURE_2D_ARRAY;if(E.isData3DTexture)ce=e.TEXTURE_3D;let oe=J(R,E),ge=E.source;n.bindTexture(ce,R.__webglTexture,e.TEXTURE0+V);let ye=i.get(ge);if(ge.version!==ye.__version||oe===!0){if(n.activeTexture(e.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let xe=dt.getPrimaries(dt.workingColorSpace),rt=E.colorSpace===xs?null:dt.getPrimaries(E.colorSpace),ze=E.colorSpace===xs||xe===rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment);let se=M(E.image,!1,s.maxTextureSize);se=$e(E,se);let ve=r.convert(E.format,E.colorSpace),ke=r.convert(E.type),N=w(E.internalFormat,ve,ke,E.normalized,E.colorSpace,E.isVideoTexture);me(ce,E);let ee,le=E.mipmaps,ue=E.isVideoTexture!==!0,Ee=ye.__version===void 0||oe===!0,Ae=ge.dataReady,Pe=v(E,se);if(E.isDepthTexture){if(N=x(E.format===bi,E.type),Ee)if(ue)n.texStorage2D(e.TEXTURE_2D,1,N,se.width,se.height);else n.texImage2D(e.TEXTURE_2D,0,N,se.width,se.height,0,ve,ke,null)}else if(E.isDataTexture)if(le.length>0){if(ue&&Ee)n.texStorage2D(e.TEXTURE_2D,Pe,N,le[0].width,le[0].height);for(let xe=0,rt=le.length;xe<rt;xe++)if(ee=le[xe],ue){if(Ae)n.texSubImage2D(e.TEXTURE_2D,xe,0,0,ee.width,ee.height,ve,ke,ee.data)}else n.texImage2D(e.TEXTURE_2D,xe,N,ee.width,ee.height,0,ve,ke,ee.data);E.generateMipmaps=!1}else if(ue){if(Ee)n.texStorage2D(e.TEXTURE_2D,Pe,N,se.width,se.height);if(Ae)ie(E,se,ve,ke)}else n.texImage2D(e.TEXTURE_2D,0,N,se.width,se.height,0,ve,ke,se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){if(ue&&Ee)n.texStorage3D(e.TEXTURE_2D_ARRAY,Pe,N,le[0].width,le[0].height,se.depth);for(let xe=0,rt=le.length;xe<rt;xe++)if(ee=le[xe],E.format!==Kn)if(ve!==null)if(ue){if(Ae)if(E.layerUpdates.size>0){let ze=Lh(ee.width,ee.height,E.format,E.type);for(let Te of E.layerUpdates){let ct=ee.data.subarray(Te*ze/ee.data.BYTES_PER_ELEMENT,(Te+1)*ze/ee.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,Te,ee.width,ee.height,1,ve,ct)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,0,ee.width,ee.height,se.depth,ve,ee.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,xe,N,ee.width,ee.height,se.depth,0,ee.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(Ae)n.texSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,0,ee.width,ee.height,se.depth,ve,ke,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,xe,N,ee.width,ee.height,se.depth,0,ve,ke,ee.data);if(E.layerUpdates.size>0)E.clearLayerUpdates()}else{if(ue&&Ee)n.texStorage2D(e.TEXTURE_2D,Pe,N,le[0].width,le[0].height);for(let xe=0,rt=le.length;xe<rt;xe++)if(ee=le[xe],E.format!==Kn)if(ve!==null)if(ue){if(Ae)n.compressedTexSubImage2D(e.TEXTURE_2D,xe,0,0,ee.width,ee.height,ve,ee.data)}else n.compressedTexImage2D(e.TEXTURE_2D,xe,N,ee.width,ee.height,0,ee.data);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(Ae)n.texSubImage2D(e.TEXTURE_2D,xe,0,0,ee.width,ee.height,ve,ke,ee.data)}else n.texImage2D(e.TEXTURE_2D,xe,N,ee.width,ee.height,0,ve,ke,ee.data)}else if(E.isDataArrayTexture)if(ue){if(Ee)n.texStorage3D(e.TEXTURE_2D_ARRAY,Pe,N,se.width,se.height,se.depth);if(Ae)if(E.layerUpdates.size>0){let xe=Lh(se.width,se.height,E.format,E.type);for(let rt of E.layerUpdates){let ze=se.data.subarray(rt*xe/se.data.BYTES_PER_ELEMENT,(rt+1)*xe/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,rt,se.width,se.height,1,ve,ke,ze)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,ke,se.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,N,se.width,se.height,se.depth,0,ve,ke,se.data);else if(E.isData3DTexture)if(ue){if(Ee)n.texStorage3D(e.TEXTURE_3D,Pe,N,se.width,se.height,se.depth);if(Ae)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,ke,se.data)}else n.texImage3D(e.TEXTURE_3D,0,N,se.width,se.height,se.depth,0,ve,ke,se.data);else if(E.isFramebufferTexture){if(Ee)if(ue)n.texStorage2D(e.TEXTURE_2D,Pe,N,se.width,se.height);else{let xe=se.width,rt=se.height;for(let ze=0;ze<Pe;ze++)n.texImage2D(e.TEXTURE_2D,ze,N,xe,rt,0,ve,ke,null),xe>>=1,rt>>=1}}else if(E.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let xe=e.canvas;if(xe.getAttribute("content")!=="drawable")xe.setAttribute("content","drawable");if(!se.hasAttribute("drawable"))se.setAttribute("drawable","");if(se.parentNode!==xe){xe.appendChild(se),d.add(E),xe.onpaint=(ct)=>{let Xt=ct.changedElements;for(let Nn of d)if(Xt.includes(Nn.image))Nn.needsUpdate=!0},xe.requestPaint();return}let rt;try{rt=xe.getElementImageDefaultSize(se)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;xe.requestPaint();return}let ze=Math.ceil(rt.width),Te=Math.ceil(rt.height);if(ze===0||Te===0)return;if(Ee||R.__width!==ze||R.__height!==Te)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ze,Te,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=ze,R.__height=Te;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,se,{width:ze,height:Te}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(le.length>0){if(ue&&Ee){let xe=Ht(le[0]);n.texStorage2D(e.TEXTURE_2D,Pe,N,xe.width,xe.height)}for(let xe=0,rt=le.length;xe<rt;xe++)if(ee=le[xe],ue){if(Ae)n.texSubImage2D(e.TEXTURE_2D,xe,0,0,ve,ke,ee)}else n.texImage2D(e.TEXTURE_2D,xe,N,ve,ke,ee);E.generateMipmaps=!1}else if(ue){if(Ee){let xe=Ht(se);n.texStorage2D(e.TEXTURE_2D,Pe,N,xe.width,xe.height)}if(Ae)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ve,ke,se)}else n.texImage2D(e.TEXTURE_2D,0,N,ve,ke,se);if(S(E)&&E.mipmapsAutoUpdate===!0)y(ce);if(ye.__version=ge.version,E.onUpdate)E.onUpdate(E)}R.__version=E.version}function be(R,E,V){if(E.image.length!==6)return;let ce=J(R,E),oe=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+V);let ge=i.get(oe);if(oe.version!==ge.__version||ce===!0){n.activeTexture(e.TEXTURE0+V);let ye=dt.getPrimaries(dt.workingColorSpace),j=E.colorSpace===xs?null:dt.getPrimaries(E.colorSpace),se=E.colorSpace===xs||ye===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ve=E.isCompressedTexture||E.image[0].isCompressedTexture,ke=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Te=0;Te<6;Te++){if(!ve&&!ke)N[Te]=M(E.image[Te],!0,s.maxCubemapSize);else N[Te]=ke?E.image[Te].image:E.image[Te];N[Te]=$e(E,N[Te])}let ee=N[0],le=r.convert(E.format,E.colorSpace),ue=r.convert(E.type),Ee=w(E.internalFormat,le,ue,E.normalized,E.colorSpace),Ae=E.isVideoTexture!==!0,Pe=ge.__version===void 0||ce===!0,xe=oe.dataReady,rt=v(E,ee);me(e.TEXTURE_CUBE_MAP,E);let ze;if(E.isDepthTexture){if(Ee=x(E.format===bi,E.type),Pe)if(Ae)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ee,ee.width,ee.height);else for(let Te=0;Te<6;Te++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,ee.width,ee.height,0,le,ue,null)}else if(ve){if(Ae&&Pe)n.texStorage2D(e.TEXTURE_CUBE_MAP,rt,Ee,ee.width,ee.height);for(let Te=0;Te<6;Te++){ze=N[Te].mipmaps;for(let ct=0;ct<ze.length;ct++){let Xt=ze[ct];if(E.format!==Kn)if(le!==null)if(Ae){if(xe)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,0,0,Xt.width,Xt.height,le,Xt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,Ee,Xt.width,Xt.height,0,Xt.data);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ae){if(xe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,0,0,Xt.width,Xt.height,le,ue,Xt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,Ee,Xt.width,Xt.height,0,le,ue,Xt.data)}}}else{if(ze=E.mipmaps,Ae&&Pe){if(ze.length>0)rt++;let Te=Ht(N[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,rt,Ee,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(ke){if(Ae){if(xe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,N[Te].width,N[Te].height,le,ue,N[Te].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,N[Te].width,N[Te].height,0,le,ue,N[Te].data);for(let ct=0;ct<ze.length;ct++){let Nn=ze[ct].image[Te].image;if(Ae){if(xe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,0,0,Nn.width,Nn.height,le,ue,Nn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,Ee,Nn.width,Nn.height,0,le,ue,Nn.data)}}else{if(Ae){if(xe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,le,ue,N[Te])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,le,ue,N[Te]);for(let ct=0;ct<ze.length;ct++){let Xt=ze[ct];if(Ae){if(xe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,0,0,le,ue,Xt.image[Te])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,Ee,le,ue,Xt.image[Te])}}}if(S(E)&&E.mipmapsAutoUpdate===!0)y(e.TEXTURE_CUBE_MAP);if(ge.__version=oe.version,E.onUpdate)E.onUpdate(E)}R.__version=E.version}function De(R,E,V,ce,oe,ge){let ye=r.convert(V.format,V.colorSpace),j=r.convert(V.type),se=w(V.internalFormat,ye,j,V.normalized,V.colorSpace),ve=i.get(E),ke=i.get(V);if(ke.__renderTarget=E,!ve.__hasExternalTextures){let N=Math.max(1,E.width>>ge),ee=Math.max(1,E.height>>ge);if(oe===e.TEXTURE_3D||oe===e.TEXTURE_2D_ARRAY)n.texImage3D(oe,ge,se,N,ee,E.depth,0,ye,j,null);else n.texImage2D(oe,ge,se,N,ee,0,ye,j,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,R),ot(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,oe,ke.__webglTexture,0,he(E));else if(oe===e.TEXTURE_2D||oe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ce,oe,ke.__webglTexture,ge);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Fe(R,E,V){if(e.bindRenderbuffer(e.RENDERBUFFER,R),E.depthBuffer){let ce=E.depthTexture,oe=ce&&ce.isDepthTexture?ce.type:null,ge=x(E.stencilBuffer,oe),ye=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ot(E))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(E),ge,E.width,E.height);else if(V)e.renderbufferStorageMultisample(e.RENDERBUFFER,he(E),ge,E.width,E.height);else e.renderbufferStorage(e.RENDERBUFFER,ge,E.width,E.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,R)}else{let ce=E.textures;for(let oe=0;oe<ce.length;oe++){let ge=ce[oe],ye=r.convert(ge.format,ge.colorSpace),j=r.convert(ge.type),se=w(ge.internalFormat,ye,j,ge.normalized,ge.colorSpace);if(ot(E))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(E),se,E.width,E.height);else if(V)e.renderbufferStorageMultisample(e.RENDERBUFFER,he(E),se,E.width,E.height);else e.renderbufferStorage(e.RENDERBUFFER,se,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function st(R,E,V){let ce=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(E.depthTexture);oe.__renderTarget=E;let ge=ce?E.depthTexture.image[0]:E.depthTexture.image;if(!oe.__webglTexture||ge.width!==E.width||ge.height!==E.height)ge.width=E.width,ge.height=E.height,E.depthTexture.needsUpdate=!0;if(ce)_e(E.depthTexture,0);else fe(E.depthTexture,0);let ye=oe.__webglTexture,j=he(E),se=ce?e.TEXTURE_CUBE_MAP_POSITIVE_X+V:e.TEXTURE_2D,ve=E.depthTexture.format===bi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(E.depthTexture.format===ms)if(ot(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,se,ye,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,ve,se,ye,0);else if(E.depthTexture.format===bi)if(ot(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,se,ye,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,ve,se,ye,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(R){let E=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let ce=R.depthTexture;if(E.__depthDisposeCallback)E.__depthDisposeCallback();if(ce){let oe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",oe)};ce.addEventListener("dispose",oe),E.__depthDisposeCallback=oe}E.__boundDepthTexture=ce}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let ce=0;ce<6;ce++)st(E.__webglFramebuffer[ce],R,ce);else if(R.texture.mipmaps.length>0)st(E.__webglFramebuffer[0],R,0);else st(E.__webglFramebuffer,R,0);else if(V){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=e.createRenderbuffer(),Fe(E.__webglDepthbuffer[ce],R,!1);else{let oe=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=E.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,ge)}}else{if(R.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer);if(E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),Fe(E.__webglDepthbuffer,R,!1);else{let oe=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,ge)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ge(R,E,V){let ce=i.get(R);if(E!==void 0)De(ce.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(V!==void 0)Je(R)}function U(R){let E=R.texture,V=i.get(R),ce=i.get(E);R.addEventListener("dispose",z),A(R);let oe=R.textures,ge=R.isWebGLCubeRenderTarget===!0,ye=oe.length>1;if(!ye){if(ce.__webglTexture===void 0)ce.__webglTexture=e.createTexture();ce.__version=E.version,a.memory.textures++}if(ge){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let se=0;se<E.mipmaps.length;se++)V.__webglFramebuffer[j][se]=e.createFramebuffer()}else V.__webglFramebuffer[j]=e.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)V.__webglFramebuffer[j]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(ye)for(let j=0,se=oe.length;j<se;j++){let ve=i.get(oe[j]);if(ve.__webglTexture===void 0)ve.__webglTexture=e.createTexture(),a.memory.textures++}if(R.samples>0&&ot(R)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<oe.length;j++){let se=oe[j];V.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let ve=r.convert(se.format,se.colorSpace),ke=r.convert(se.type),N=w(se.internalFormat,ve,ke,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),ee=he(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,N,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,V.__webglColorRenderbuffer[j])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer)V.__webglDepthRenderbuffer=e.createRenderbuffer(),Fe(V.__webglDepthRenderbuffer,R,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ge){n.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),me(e.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)De(V.__webglFramebuffer[j][se],R,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,se);else De(V.__webglFramebuffer[j],R,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);if(S(E))y(e.TEXTURE_CUBE_MAP);else if(E.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1);n.unbindTexture()}else if(ye){for(let j=0,se=oe.length;j<se;j++){let ve=oe[j],ke=i.get(ve),N=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)N=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(N,ke.__webglTexture),me(N,ve),De(V.__webglFramebuffer,R,ve,e.COLOR_ATTACHMENT0+j,N,0),S(ve))y(N)}n.unbindTexture()}else{let j=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)j=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(j,ce.__webglTexture),me(j,E),E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)De(V.__webglFramebuffer[se],R,E,e.COLOR_ATTACHMENT0,j,se);else De(V.__webglFramebuffer,R,E,e.COLOR_ATTACHMENT0,j,0);if(S(E))y(j);else if(E.mipmaps.length>0)e.texParameteri(j,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1);n.unbindTexture()}if(R.depthBuffer)Je(R)}function Xe(R){let E=R.textures;for(let V=0,ce=E.length;V<ce;V++){let oe=E[V];if(S(oe)&&oe.mipmapsAutoUpdate===!0){let ge=b(R),ye=i.get(oe).__webglTexture;n.bindTexture(ge,ye),y(ge),n.unbindTexture()}}}let Ie=[];function ft(R){if(R.samples>0){if(ot(R)===!1){let{textures:E,width:V,height:ce}=R,oe=e.COLOR_BUFFER_BIT,ge=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=i.get(R),j=E.length>1;if(j)for(let ve=0;ve<E.length;ve++)n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ve=0;ve<E.length;ve++){if(R.resolveDepthBuffer){if(R.depthBuffer)oe|=e.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)oe|=e.STENCIL_BUFFER_BIT}if(j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);let ke=i.get(E[ve]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ke,0)}if(e.blitFramebuffer(0,0,V,ce,0,0,V,ce,oe,e.NEAREST),l===!0){if(Ie.length=0,Ie.push(e.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)Ie.push(ge);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ie)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let ve=0;ve<E.length;ve++){n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);let ke=i.get(E[ve]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.TEXTURE_2D,ke,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function he(R){return Math.min(s.maxSamples,R.samples)}function ot(R){let E=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function He(R){let E=a.render.frame;if(h.get(R)!==E)h.set(R,E),R.update()}function $e(R,E){let{colorSpace:V,format:ce,type:oe}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return E;if(V!==Zc&&V!==xs)if(dt.getTransfer(V)===wt){if(ce!==Kn||oe!==Jn)Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ye("WebGLTextures: Unsupported texture color space:",V);return E}function Ht(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)c.width=R.displayWidth,c.height=R.displayHeight;else c.width=R.width,c.height=R.height;return c}this.allocateTextureUnit=q,this.resetTextureUnits=O,this.getTextureUnits=K,this.setTextureUnits=te,this.setTexture2D=fe,this.setTexture2DArray=Re,this.setTexture3D=Le,this.setTextureCube=_e,this.rebindTextures=Ge,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=De,this.useMultisampledRTT=ot,this.dispose=k}function Cy(e,t){function n(i,s=xs){let r,a=dt.getTransfer(s);if(i===Jn)return e.UNSIGNED_BYTE;if(i===dc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===fc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===tf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===nf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===jd)return e.BYTE;if(i===ef)return e.SHORT;if(i===ia)return e.UNSIGNED_SHORT;if(i===uc)return e.INT;if(i===ki)return e.UNSIGNED_INT;if(i===On)return e.FLOAT;if(i===jt)return e.HALF_FLOAT;if(i===sf)return e.ALPHA;if(i===rf)return e.RGB;if(i===Kn)return e.RGBA;if(i===ms)return e.DEPTH_COMPONENT;if(i===bi)return e.DEPTH_STENCIL;if(i===af)return e.RED;if(i===pc)return e.RED_INTEGER;if(i===gs)return e.RG;if(i===mc)return e.RG_INTEGER;if(i===gc)return e.RGBA_INTEGER;if(i===_o||i===vo||i===yo||i===Mo)if(a===wt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xc||i===_c||i===vc||i===yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===Sc||i===bc||i===Ec||i===Tc||i===So||i===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mc||i===Sc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ec)return r.COMPRESSED_R11_EAC;if(i===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===So)return r.COMPRESSED_RG11_EAC;if(i===wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===zc||i===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ac)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===kc||i===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vc||i===Xc||i===bo||i===qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ps)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`;class dp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Do(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:Iy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new gn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fp extends Ei{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,g=null,p=typeof XRWebGLBinding<"u",_=new dp,m={},f=t.getContextAttributes(),M=null,S=null,y=[],b=[],w=new ae,x=null,v=null,A=new En;A.viewport=new Pt;let F=new En;F.viewport=new Pt;let C=[A,F],z=new Ch,P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let re=y[q];if(re===void 0)re=new aa,y[q]=re;return re.getTargetRaySpace()},this.getControllerGrip=function(q){let re=y[q];if(re===void 0)re=new aa,y[q]=re;return re.getGripSpace()},this.getHand=function(q){let re=y[q];if(re===void 0)re=new aa,y[q]=re;return re.getHandSpace()};function k(q){let re=b.indexOf(q.inputSource);if(re===-1)return;let fe=y[re];if(fe!==void 0)fe.update(q.inputSource,q.frame,l||r),fe.dispatchEvent({type:q.type,data:q.inputSource})}function W(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",H);for(let q=0;q<y.length;q++){let re=b[q];if(re===null)continue;b[q]=null,y[q].disconnect(re)}P=null,I=null,_.reset();for(let q in m)delete m[q];if(e.setRenderTarget(M),u=null,d=null,h=null,i=null,S=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(w.width,w.height,!1),v!==null){let q=v.camera;q.fov=v.fov,q.zoom=v.zoom,q.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){if(s=q,n.isPresenting===!0)Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){if(a=q,n.isPresenting===!0)Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&p)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",W),i.addEventListener("inputsourceschange",H),f.xrCompatible!==!0)await t.makeXRCompatible();if(x=e.getPixelRatio(),e.getSize(w),!(p&&("createProjectionLayer"in XRWebGLBinding.prototype))){let fe={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,fe),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Yt(u.framebufferWidth,u.framebufferHeight,{format:Kn,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let fe=null,Re=null,Le=null;if(f.depth)Le=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=f.stencil?bi:ms,Re=f.stencil?ps:ki;let _e={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(_e),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Yt(d.textureWidth,d.textureHeight,{format:Kn,type:Jn,depthTexture:new Wi(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(q){for(let re=0;re<q.removed.length;re++){let fe=q.removed[re],Re=b.indexOf(fe);if(Re>=0)b[Re]=null,y[Re].disconnect(fe)}for(let re=0;re<q.added.length;re++){let fe=q.added[re],Re=b.indexOf(fe);if(Re===-1){for(let _e=0;_e<y.length;_e++)if(_e>=b.length){b.push(fe),Re=_e;break}else if(b[_e]===null){b[_e]=fe,Re=_e;break}if(Re===-1)break}let Le=y[Re];if(Le)Le.connect(fe)}}function G(q,re){if(re===null)q.matrixWorld.copy(q.matrix);else q.matrixWorld.multiplyMatrices(re.matrixWorld,q.matrix);q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let{near:re,far:fe}=q;if(_.texture!==null){if(_.depthNear>0)re=_.depthNear;if(_.depthFar>0)fe=_.depthFar}if(z.near=F.near=A.near=re,z.far=F.far=A.far=fe,P!==z.near||I!==z.far)i.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,I=z.far;z.layers.mask=q.layers.mask|6,A.layers.mask=z.layers.mask&-5,F.layers.mask=z.layers.mask&-3;let Re=q.parent,Le=z.cameras;G(z,Re);for(let _e=0;_e<Le.length;_e++)G(Le[_e],Re);if(z.projectionMatrix.copy(A.projectionMatrix),z.projectionMatrixInverse.copy(A.projectionMatrixInverse),v===null&&q.isPerspectiveCamera)v={camera:q,fov:q.fov,zoom:q.zoom};D(q,z,Re)};function D(q,re,fe){if(fe===null)q.matrix.copy(re.matrixWorld);else q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(re.matrixWorld);if(q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse),q.isPerspectiveCamera)q.fov=er*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1}this.getCamera=function(){return z},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(q){if(o=q,d!==null)d.fixedFoveation=q;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=q},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(z)},this.getCameraTexture=function(q){return m[q]};let O=null;function K(q,re){if(c=re.getViewerPose(l||r),g=re,c!==null){let fe=c.views;if(u!==null)e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S);let Re=!1;if(fe.length!==z.cameras.length)z.cameras.length=0,Re=!0;for(let nt=0;nt<fe.length;nt++){let Z=fe[nt],me=null;if(u!==null)me=u.getViewport(Z);else{let ne=h.getViewSubImage(d,Z);if(me=ne.viewport,nt===0)e.setRenderTargetTextures(S,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(S)}let J=C[nt];if(J===void 0)J=new En,J.layers.enable(nt),J.viewport=new Pt,C[nt]=J;if(J.matrix.fromArray(Z.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Z.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(me.x,me.y,me.width,me.height),nt===0)z.matrix.copy(J.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);if(Re===!0)z.cameras.push(J)}let Le=i.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){h=n.getBinding();let nt=h.getDepthInformation(fe[0]);if(nt&&nt.isValid&&nt.texture)_.init(nt,i.renderState)}if(Le&&Le.includes("camera-access")&&p){e.state.unbindTexture(),h=n.getBinding();for(let nt=0;nt<fe.length;nt++){let Z=fe[nt].camera;if(Z){let me=m[Z];if(!me)me=new Do,m[Z]=me;let J=h.getCameraImage(Z);me.sourceTexture=J}}}}for(let fe=0;fe<y.length;fe++){let Re=b[fe],Le=y[fe];if(Re!==null&&Le!==void 0)Le.update(Re,re,l||r)}if(O)O(q,re);if(re.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:re});g=null}let te=new Jf;te.setAnimationLoop(K),this.setAnimationLoop=function(q){O=q},this.dispose=function(){}}}var Ly=new xt,pp=new et;pp.set(-1,0,0,0,1,0,0,0,1);function Dy(e,t){function n(m,f){if(m.matrixAutoUpdate===!0)m.updateMatrix();f.value.copy(m.matrix)}function i(m,f){if(f.color.getRGB(m.fogColor.value,mh(e)),f.isFog)m.fogNear.value=f.near,m.fogFar.value=f.far;else if(f.isFogExp2)m.fogDensity.value=f.density}function s(m,f,M,S,y){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(m,f);else if(f.isMeshLambertMaterial){if(r(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(m,f),d(m,f);else if(f.isMeshPhongMaterial){if(r(m,f),h(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(m,f),u(m,f),f.isMeshPhysicalMaterial)g(m,f,y)}else if(f.isMeshMatcapMaterial)r(m,f),p(m,f);else if(f.isMeshDepthMaterial)r(m,f);else if(f.isMeshDistanceMaterial)r(m,f),_(m,f);else if(f.isMeshNormalMaterial)r(m,f);else if(f.isLineBasicMaterial){if(a(m,f),f.isLineDashedMaterial)o(m,f)}else if(f.isPointsMaterial)l(m,f,M,S);else if(f.isSpriteMaterial)c(m,f);else if(f.isShadowMaterial)m.color.value.copy(f.color),m.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(m,f){if(m.opacity.value=f.opacity,f.color)m.diffuse.value.copy(f.color);if(f.emissive)m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.bumpMap){if(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===pn)m.bumpScale.value*=-1}if(f.normalMap){if(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===pn)m.normalScale.value.negate()}if(f.displacementMap)m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias;if(f.emissiveMap)m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform);if(f.specularMap)m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest;let M=t.get(f),{envMap:S,envMapRotation:y}=M;if(S){if(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(pp);m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio}if(f.lightMap)m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,m.lightMapTransform);if(f.aoMap)m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform)}function a(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map)m.map.value=f.map,n(f.map,m.mapTransform)}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,S){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=S*0.5,f.map)m.map.value=f.map,n(f.map,m.uvTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function c(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,0.0001)}function d(m,f){if(f.gradientMap)m.gradientMap.value=f.gradientMap}function u(m,f){if(m.metalness.value=f.metalness,f.metalnessMap)m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=f.roughness,f.roughnessMap)m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform);if(f.envMap)m.envMapIntensity.value=f.envMapIntensity}function g(m,f,M){if(m.ior.value=f.ior,f.diffuseRoughness>0){if(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(f.sheen>0){if(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform);if(f.sheenRoughnessMap)m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform);if(f.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pn)m.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)m.dispersion.value=f.dispersion;if(f.retroreflectivity>0)m.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform);if(f.iridescenceThicknessMap)m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(f.transmission>0){if(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap)m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=f.thickness,f.thicknessMap)m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap)m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform);if(f.specularIntensityMap)m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform)}function p(m,f){if(f.matcap)m.matcap.value=f.matcap}function _(m,f){let M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ny(e,t,n,i){let s={},r={};function a(M,S){let y=S.program;i.uniformBlockBinding(M,y,s[M.id])}function o(M,S){let y=s[M.id];if(y===void 0)p(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",m);let b=S.program;i.updateUBOMapping(M,b);let w=t.render.frame;if(r[M.id]!==w)c(M),r[M.id]=w}function l(M){let S=e.createBuffer(),{__size:y,usage:b}=M;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,y,b),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],{uniforms:y,__cache:b}=M;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let w=0,x=y.length;w<x;w++){let v=y[w];if(Array.isArray(v))for(let A=0,F=v.length;A<F;A++)h(v[A],w,A,b);else h(v,w,0,b)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(M,S,y,b){if(u(M,S,y,b)===!0){let{__offset:w,value:x}=M;if(Array.isArray(x)){let v=0;for(let A=0;A<x.length;A++){let F=x[A],C=_(F,!0);d(F,M.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,M.__data)}}function d(M,S,y){if(typeof M==="number"||typeof M==="boolean")S[y]=M;else if(M.isMatrix3)S[y]=M.elements[0],S[y+1]=M.elements[1],S[y+2]=M.elements[2],S[y+3]=0,S[y+4]=M.elements[3],S[y+5]=M.elements[4],S[y+6]=M.elements[5],S[y+7]=0,S[y+8]=M.elements[6],S[y+9]=M.elements[7],S[y+10]=M.elements[8],S[y+11]=0;else if(ArrayBuffer.isView(M))S.set(M.subarray(0,S.length-y),y);else M.toArray(S,y)}function u(M,S,y,b){let w=M.value,x=S+"_"+y;if(Array.isArray(w)){if(b[x]===void 0)b[x]=[];let v=b[x],A=!1;for(let F=0;F<w.length;F++)if(g(w[F],v,F)===!0)A=!0;return A}return g(w,b,x)}function g(M,S,y){if(S[y]===void 0){if(typeof M==="number"||typeof M==="boolean")S[y]=M;else if(ArrayBuffer.isView(M))S[y]=M.slice();else S[y]=M.clone();return!0}else{let b=S[y];if(typeof M==="number"||typeof M==="boolean"){if(b!==M)return S[y]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(b.equals(M)===!1)return b.copy(M),!0}return!1}function p(M){let S=M.uniforms,y=0,b=16;for(let x=0,v=S.length;x<v;x++){let A=Array.isArray(S[x])?S[x]:[S[x]];for(let F=0,C=A.length;F<C;F++){let z=A[F],P=Array.isArray(z.value)?z.value:[z.value],I=Array.isArray(S[x])||Array.isArray(z.value),k=y;for(let H=0,G=P.length;H<G;H++){let D=P[H],O=_(D,I),K=y%b,te=K%O.boundary,q=K+te;if(y+=te,q!==0&&b-q<O.storage)y+=b-q;if(H===0)k=y;y+=O.storage}let W=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new W((y-k)/Float32Array.BYTES_PER_ELEMENT),z.__offset=k}}let w=y%b;if(w>0)y+=b-w;return M.__size=y,M.__cache={},this}function _(M,S){let y={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")y.boundary=4,y.storage=4;else if(M.isVector2)y.boundary=8,y.storage=8;else if(M.isVector3||M.isColor)y.boundary=16,y.storage=12;else if(M.isVector4)y.boundary=16,y.storage=16;else if(M.isMatrix3)y.boundary=16,y.storage=48;else if(M.isMatrix4)y.boundary=16,y.storage=64;else if(M.isTexture)Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))y.boundary=16,y.storage=M.byteLength;else Ze("WebGLRenderer: Unsupported uniform value type.",M);if(S===!0)y.boundary=16,y.storage=Math.ceil(y.storage/16)*16;return y}function m(M){let S=M.target;S.removeEventListener("dispose",m),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:f}}var Uy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function Fy(){if(ui===null)ui=new lr(Uy,16,16,gs,jt),ui.name="DFG_LUT",ui.minFilter=Tn,ui.magFilter=Tn,ui.wrapS=go,ui.wrapT=go,ui.generateMipmaps=!1,ui.needsUpdate=!0;return ui}class Oh{constructor(e={}){let{canvas:t=ff(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Jn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let p=u,_=new Set([gc,mc,pc]),m=new Set([Jn,ki,ia,ps,dc,fc]),f=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,b=null,w=[],x=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,F=!1,C=null,z=null,P=null,I=null;this._outputColorSpace=ar;let k=0,W=0,H=null,G=-1,D=null,O=new Pt,K=new Pt,te=null,q=new de(0),re=0,{width:fe,height:Re}=t,Le=1,_e=null,tt=null,nt=new Pt(0,0,fe,Re),Z=new Pt(0,0,fe,Re),me=!1,J=new cs,ne=new Io,ie=!1,pe=!1,be=new xt,De=new L,Fe=new Pt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Ge(){return H===null?Le:1}let U=n;function Xe(T,B){return t.getContext(T,B)}let Ie,ft,he,ot,He,$e,Ht,R,E,V,ce,oe,ge,ye,j,se,ve,ke,N,ee,le,ue,Ee;try{let T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${xd}`);if(t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",ze,!1),U===null){if(U=Xe("webgl2",T),U===null)if(Xe("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(T){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),Ye("WebGLRenderer: "+T.message),T}function Ae(){if(Ie=new Y_(U),Ie.init(),le=new Cy(U,Ie),ft=new F_(U,Ie,e,le),he=new Ay(U,Ie),ft.reversedDepthBuffer&&d)he.buffers.depth.setReversed(!0);z=U.createFramebuffer(),P=U.createFramebuffer(),I=U.createFramebuffer(),ot=new J_(U),He=new fy,$e=new Ry(U,Ie,he,He,ft,le,ot),Ht=new q_(A),R=new $0(U),ue=new N_(U,R),E=new Z_(U,R,ot,ue),V=new Q_(U,E,R,ue,ot),ke=new K_(U,ft,$e),j=new O_(He),ce=new dy(A,Ht,Ie,ft,ue,j),oe=new Dy(A,He),ge=new my,ye=new My(Ie),ve=new D_(A,Ht,he,V,g,o),se=new wy(A,V,ft),Ee=new Ny(U,ot,ft,he),N=new U_(U,Ie,ot),ee=new $_(U,Ie,ot),ot.programs=ce.programs,A.capabilities=ft,A.extensions=Ie,A.properties=He,A.renderLists=ge,A.shadowMap=se,A.state=he,A.info=ot}if(p!==Jn)v=new ev(p,t.width,t.height,a,i,s);let Pe=new fp(A,U);this.xr=Pe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=Ie.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=Ie.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(T){if(T===void 0||T===Le)return;Le=T,this.setSize(fe,Re,!1)},this.getSize=function(T){return T.set(fe,Re)},this.setSize=function(T,B,Q=!0){if(Pe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}if(fe=T,Re=B,t.width=Math.floor(T*Le),t.height=Math.floor(B*Le),Q===!0)t.style.width=T+"px",t.style.height=B+"px";if(v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(fe*Le,Re*Le).floor()},this.setDrawingBufferSize=function(T,B,Q){if(fe=T,Re=B,Le=Q,t.width=Math.floor(T*Q),t.height=Math.floor(B*Q),v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,T,B)},this.setEffects=function(T){if(p===Jn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(O)},this.getViewport=function(T){return T.copy(nt)},this.setViewport=function(T,B,Q,X){if(T.isVector4)nt.set(T.x,T.y,T.z,T.w);else nt.set(T,B,Q,X);he.viewport(O.copy(nt).multiplyScalar(Ge()).round())},this.getScissor=function(T){return T.copy(Z)},this.setScissor=function(T,B,Q,X){if(T.isVector4)Z.set(T.x,T.y,T.z,T.w);else Z.set(T,B,Q,X);he.scissor(K.copy(Z).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(T){he.setScissorTest(me=T)},this.setOpaqueSort=function(T){_e=T},this.setTransparentSort=function(T){tt=T},this.getClearColor=function(T){return T.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Q=!0){let X=0;if(T){let Y=!1;if(H!==null){let Me=H.texture.format;Y=_.has(Me)}if(Y){let Me=H.texture.type,Ne=m.has(Me),Se=ve.getClearColor(),Ce=ve.getClearAlpha(),{r:We,g:Ke,b:pt}=Se;if(Ne)f[0]=We,f[1]=Ke,f[2]=pt,f[3]=Ce,U.clearBufferuiv(U.COLOR,0,f);else M[0]=We,M[1]=Ke,M[2]=pt,M[3]=Ce,U.clearBufferiv(U.COLOR,0,M)}else X|=U.COLOR_BUFFER_BIT}if(B)X|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Q)X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(X!==0)U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){if(t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),v!==null)v.dispose();ve.dispose(),ge.dispose(),ye.dispose(),$e.dispose(),He.dispose(),Ht.dispose(),V.dispose(),E.dispose(),ue.dispose(),Ee.dispose(),ce.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Mu),Pe.removeEventListener("sessionend",Su),es.stop()};function xe(T){T.preventDefault(),Wr("WebGLRenderer: Context Lost."),F=!0}function rt(){Wr("WebGLRenderer: Context Restored."),F=!1;let T=ot.autoReset,B=se.enabled,Q=se.autoUpdate,X=se.needsUpdate,Y=se.type;Ae(),ot.autoReset=T,se.enabled=B,se.autoUpdate=Q,se.needsUpdate=X,se.type=Y}function ze(T){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Te(T){let B=T.target;B.removeEventListener("dispose",Te),ct(B)}function ct(T){Xt(T),He.remove(T)}function Xt(T){let B=He.get(T).programs;if(B!==void 0){if(B.forEach(function(Q){ce.releaseProgram(Q)}),T.isShaderMaterial||T.isNodeMaterial)ce.releaseShaderCache(T)}}this.renderBufferDirect=function(T,B,Q,X,Y,Me){if(B===null)B=st;let Ne=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Se=_m(T,B,Q,X,Y);he.setMaterial(X,Ne);let Ce=Q.index,We=1;if(X.wireframe===!0){if(Ce=E.getWireframeAttribute(Q),Ce===void 0)return;We=2}let Ke=Q.drawRange,pt=Q.attributes.position,Oe=Ke.start*We,ut=(Ke.start+Ke.count)*We;if(Me!==null)Oe=Math.max(Oe,Me.start*We),ut=Math.min(ut,(Me.start+Me.count)*We);if(Ce!==null)Oe=Math.max(Oe,0),ut=Math.min(ut,Ce.count);else if(pt!==void 0&&pt!==null)Oe=Math.max(Oe,0),ut=Math.min(ut,pt.count);let Gt=ut-Oe;if(Gt<0||Gt===1/0)return;ue.setup(Y,X,Se,Q,Ce);let Ct,Rt=N;if(Ce!==null)Ct=R.get(Ce),Rt=ee,Rt.setIndex(Ct);if(Y.isMesh)if(X.wireframe===!0)he.setLineWidth(X.wireframeLinewidth*Ge()),Rt.setMode(U.LINES);else Rt.setMode(U.TRIANGLES);else if(Y.isLine){let hn=X.linewidth;if(hn===void 0)hn=1;if(he.setLineWidth(hn*Ge()),Y.isLineSegments)Rt.setMode(U.LINES);else if(Y.isLineLoop)Rt.setMode(U.LINE_LOOP);else Rt.setMode(U.LINE_STRIP)}else if(Y.isPoints)Rt.setMode(U.POINTS);else if(Y.isSprite)Rt.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(!Ie.get("WEBGL_multi_draw")){let{_multiDrawStarts:hn,_multiDrawCounts:Ue,_multiDrawCount:_n}=Y,bt=Ce?R.get(Ce).bytesPerElement:1,ts=He.get(X).currentProgram.getUniforms();for(let un=0;un<_n;un++)ts.setValue(U,"_gl_DrawID",un),Rt.render(hn[un]/bt,Ue[un])}else Rt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)Rt.renderInstances(Oe,Gt,Y.count);else if(Q.isInstancedBufferGeometry){let hn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ue=Math.min(Q.instanceCount,hn);Rt.renderInstances(Oe,Gt,Ue)}else Rt.render(Oe,Gt)};function Nn(T,B,Q,X){if(C!==null&&T.isNodeMaterial)C.setObject(X,T);if(ie===!0)j.setState(T,Q,!1);if(T.transparent===!0&&T.side===_t&&T.forceSinglePass===!1)T.side=pn,T.needsUpdate=!0,Ar(T,B,X),T.side=sr,T.needsUpdate=!0,Ar(T,B,X),T.side=_t;else Ar(T,B,X)}this.compile=function(T,B,Q=null){if(Q===null)Q=T;if(C!==null)C.renderStart(T,B,Q);if(b=ye.get(Q),b.init(B),x.push(b),Q.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(B.layers)){if(b.pushLight(Y),Y.castShadow)b.pushShadow(Y)}}),T!==Q)T.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(B.layers)){if(b.pushLight(Y),Y.castShadow)b.pushShadow(Y)}});if(b.setupLights(),C!==null)C.updateLights(b.state.lightsArray);if(pe=this.localClippingEnabled,ie=j.init(this.clippingPlanes,pe),ie===!0)j.setGlobalState(this.clippingPlanes,B);if(C!==null)se.render(b.state.shadowsArray,Q,B);let X=new Set;if(T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Ne=0;Ne<Me.length;Ne++){let Se=Me[Ne];Nn(Se,Q,B,Y),X.add(Se)}else Nn(Me,Q,B,Y),X.add(Me)}),b=x.pop(),C!==null)C.renderEnd();return X},this.compileAsync=function(T,B,Q=null){let X=this.compile(T,B,Q);return new Promise((Y)=>{function Me(){if(X.forEach(function(Ne){let Ce=He.get(Ne).currentProgram;if(Ce===void 0||Ce.isReady())X.delete(Ne)}),X.size===0){Y(T);return}setTimeout(Me,10)}if(Ie.get("KHR_parallel_shader_compile")!==null)Me();else setTimeout(Me,10)})};let Rl=null;function gm(T){if(Rl)Rl(T)}function Mu(){es.stop()}function Su(){es.start()}let es=new Jf;if(es.setAnimationLoop(gm),typeof self<"u")es.setContext(self);this.setAnimationLoop=function(T){Rl=T,Pe.setAnimationLoop(T),T===null?es.stop():es.start()},Pe.addEventListener("sessionstart",Mu),Pe.addEventListener("sessionend",Su),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(C!==null)C.renderStart(T,B);let Q=Pe.enabled===!0&&Pe.isPresenting===!0,X=v!==null&&(H===null||Q)&&v.begin(A,H);if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(B.parent===null&&B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(Pe.enabled===!0&&Pe.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(Pe.cameraAutoUpdate===!0)Pe.updateCamera(B);B=Pe.getCamera()}if(T.isScene===!0)T.onBeforeRender(A,T,B,H);if(b=ye.get(T,x.length),b.init(B),b.state.textureUnits=$e.getTextureUnits(),x.push(b),be.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera)ne.setFromArrayCamera(B);else J.setFromProjectionMatrix(be,eh,B.reversedDepth);if(pe=this.localClippingEnabled,ie=j.init(this.clippingPlanes,pe),y=ge.get(T,w.length),y.init(),w.push(y),this.info.render.frame++,Pe.enabled===!0&&Pe.isPresenting===!0){let Ne=A.xr.getDepthSensingMesh();if(Ne!==null)Cl(Ne,B,-1/0,A.sortObjects)}if(Cl(T,B,0,A.sortObjects),y.finish(),C!==null)C.updateLights(b.state.lightsArray);if(A.sortObjects===!0)y.sort(_e,tt);if(Je=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,Je)ve.addToRenderList(y,T);if(this.info.autoReset===!0)this.info.reset();if(ie===!0)j.beginShadows();let Y=b.state.shadowsArray;if(se.render(Y,T,B),ie===!0)j.endShadows();if((X&&v.hasRenderPass())===!1){let Ne=y.opaque,Se=y.transmissive;if(b.setupLights(),B.isArrayCamera){let Ce=B.cameras;if(Se.length>0)for(let We=0,Ke=Ce.length;We<Ke;We++){let pt=Ce[We];Eu(Ne,Se,T,pt)}if(Je)ve.render(T);for(let We=0,Ke=Ce.length;We<Ke;We++){let pt=Ce[We];bu(y,T,pt,pt.viewport)}}else{if(Se.length>0)Eu(Ne,Se,T,B);if(Je)ve.render(T);bu(y,T,B)}}if(H!==null&&W===0)$e.updateMultisampleRenderTarget(H),$e.updateRenderTargetMipmap(H);if(X)v.end(A);if(T.isScene===!0)T.onAfterRender(A,T,B);if(ue.resetDefaultState(),G=-1,D=null,x.pop(),x.length>0){if(b=x[x.length-1],$e.setTextureUnits(b.state.textureUnits),ie===!0)j.setGlobalState(A.clippingPlanes,b.state.camera)}else b=null;if(w.pop(),w.length>0)y=w[w.length-1];else y=null;if(C!==null)C.renderEnd()};function Cl(T,B,Q,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(B)}else if(T.isLight){if(b.pushLight(T),T.castShadow)b.pushShadow(T)}else if(T.isSprite){let Ne=B.isArrayCamera?ne:J;if(!T.frustumCulled||T.intersectsFrustum(Ne)){if(X)Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(be);let Se=V.update(T),Ce=T.material;if(Ce.visible)y.push(T,Se,Ce,Q,Fe.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Ne=B.isArrayCamera?ne:J;if(!T.frustumCulled||T.intersectsFrustum(Ne)){let Se=V.update(T),Ce=T.material;if(X){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();Fe.copy(T.boundingSphere.center)}else{if(Se.boundingSphere===null)Se.computeBoundingSphere();Fe.copy(Se.boundingSphere.center)}Fe.applyMatrix4(T.matrixWorld).applyMatrix4(be)}if(Array.isArray(Ce)){let We=Se.groups;for(let Ke=0,pt=We.length;Ke<pt;Ke++){let Oe=We[Ke],ut=Ce[Oe.materialIndex];if(ut&&ut.visible)y.push(T,Se,ut,Q,Fe.z,Oe,B)}}else if(Ce.visible)y.push(T,Se,Ce,Q,Fe.z,null,B)}}}let Me=T.children;for(let Ne=0,Se=Me.length;Ne<Se;Ne++)Cl(Me[Ne],B,Q,X)}function bu(T,B,Q,X){let{opaque:Y,transmissive:Me,transparent:Ne}=T;if(b.setupLightsView(Q),ie===!0)j.setGlobalState(A.clippingPlanes,Q);if(X)he.viewport(O.copy(X));if(Y.length>0)La(Y,B,Q);if(Me.length>0)La(Me,B,Q);if(Ne.length>0)La(Ne,B,Q);he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Eu(T,B,Q,X){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let Oe=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Yt(1,1,{generateMipmaps:!0,type:Oe?jt:Jn,minFilter:Gi,samples:Math.max(4,ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Me=b.state.transmissionRenderTarget[X.id],Ne=X.viewport||O;Me.setSize(Ne.z*A.transmissionResolutionScale,Ne.w*A.transmissionResolutionScale);let Se=A.getRenderTarget(),Ce=A.getActiveCubeFace(),We=A.getActiveMipmapLevel();if(A.setRenderTarget(Me),A.getClearColor(q),re=A.getClearAlpha(),re<1)A.setClearColor(16777215,0.5);if(A.clear(),Je)ve.render(Q);let Ke=A.toneMapping;A.toneMapping=ci;let pt=X.viewport;if(X.viewport!==void 0)X.viewport=void 0;if(b.setupLightsView(X),ie===!0)j.setGlobalState(A.clippingPlanes,X);if(La(T,Q,X),$e.updateMultisampleRenderTarget(Me),$e.updateRenderTargetMipmap(Me),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ut=0,Gt=B.length;ut<Gt;ut++){let Ct=B[ut],{object:Rt,geometry:hn,material:Ue,group:_n}=Ct;if(Ue.side===_t&&Rt.layers.test(X.layers)){let bt=Ue.side;Ue.side=pn,Ue.needsUpdate=!0,Tu(Rt,Q,X,hn,Ue,_n),Ue.side=bt,Ue.needsUpdate=!0,Oe=!0}}if(Oe===!0)$e.updateMultisampleRenderTarget(Me),$e.updateRenderTargetMipmap(Me)}if(A.setRenderTarget(Se,Ce,We),A.setClearColor(q,re),pt!==void 0)X.viewport=pt;A.toneMapping=Ke}function La(T,B,Q){let X=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Me=T.length;Y<Me;Y++){let Ne=T[Y],{object:Se,geometry:Ce,group:We}=Ne,Ke=Ne.material;if(Ke.allowOverride===!0&&X!==null)Ke=X;if(Se.layers.test(Q.layers))Tu(Se,B,Q,Ce,Ke,We)}}function Tu(T,B,Q,X,Y,Me){if(C!==null&&Y.isNodeMaterial)C.setObject(T,Y);if(T.onBeforeRender(A,B,Q,X,Y,Me),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(A,B,Q,X,T,Me),Y.transparent===!0&&Y.side===_t&&Y.forceSinglePass===!1)Y.side=pn,Y.needsUpdate=!0,A.renderBufferDirect(Q,B,X,Y,T,Me),Y.side=sr,Y.needsUpdate=!0,A.renderBufferDirect(Q,B,X,Y,T,Me),Y.side=_t;else A.renderBufferDirect(Q,B,X,Y,T,Me);T.onAfterRender(A,B,Q,X,Y,Me)}function wu(T){let B=0;for(let Q of T)if(Q.texture!==null)B++;return B}function Ar(T,B,Q){if(B.isScene!==!0)B=st;let X=He.get(T),Y=b.state.lights,Me=b.state.shadowsArray,Ne=Y.state.version,Se=ce.getParameters(T,Y.state,Me,B,Q,b.state.lightProbeGridArray),Ce=ce.getProgramCacheKey(Se),We=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Ke=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;if(X.envMap=Ht.get(T.envMap||X.environment,Ke),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,We===void 0)T.addEventListener("dispose",Te),We=new Map,X.programs=We,X.programVariants=new Map;let pt=We.get(Ce);if(pt!==void 0){if(X.currentProgram===pt&&X.lightsStateVersion===Ne)return Ru(T,Se),pt}else{if(Se.uniforms=ce.getUniforms(T),C!==null&&T.isNodeMaterial)C.build(T,Q,Se);T.onBeforeCompile(Se,A),pt=ce.acquireProgram(Se,Ce),We.set(Ce,pt),X.uniforms=Se.uniforms}let Oe=X.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)Oe.clippingPlanes=j.uniform;if(Ru(T,Se),X.needsLights=ym(T),X.lightsStateVersion=Ne,X.needsLights)Oe.ambientLightColor.value=Y.state.ambient,Oe.sunLights.value=Y.state.sun,Oe.sunLightShadows.value=Y.state.sunShadow,Oe.directionalLights.value=Y.state.directional,Oe.directionalLightShadows.value=Y.state.directionalShadow,Oe.spotLights.value=Y.state.spot,Oe.spotLightShadows.value=Y.state.spotShadow,Oe.rectAreaLights.value=Y.state.rectArea,Oe.ltc_1.value=Y.state.rectAreaLTC1,Oe.ltc_2.value=Y.state.rectAreaLTC2,Oe.pointLights.value=Y.state.point,Oe.pointLightShadows.value=Y.state.pointShadow,Oe.hemisphereLights.value=Y.state.hemi,Oe.sunShadowMatrix.value=Y.state.sunShadowMatrix,Oe.sunShadowCascade.value=Y.state.sunShadowCascade,Oe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Oe.spotLightMatrix.value=Y.state.spotLightMatrix,Oe.spotLightMap.value=Y.state.spotLightMap,Oe.pointShadowMatrix.value=Y.state.pointShadowMatrix;return X.numLightProbeGrids=wu(b.state.lightProbeGridArray),X.currentProgram=pt,X.uniformsList=null,pt}function xm(T,B,Q,X,Y){let Me=He.get(T),Ne=Me.currentProgram.id+","+X+","+Y,Se=Me.programVariants.get(Ne);if(Se===void 0)Se=Ar(T,B,Q),Me.programVariants.set(Ne,Se);else Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=X,Me.toneMapping=Y;return Se}function Au(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=va.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Ru(T,B){let Q=He.get(T);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function _m(T,B,Q,X,Y){if(B.isScene!==!0)B=st;$e.resetTextureUnits();let Me=B.fog,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,Se=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:dt.workingColorSpace,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,We=Ht.get(X.envMap||Ne,Ce),Ke=X.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pt=!!Q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Oe=!!Q.morphAttributes.position,ut=!!Q.morphAttributes.normal,Gt=!!Q.morphAttributes.color,Ct=ci;if(X.toneMapped){if(H===null||H.isXRRenderTarget===!0)Ct=A.toneMapping}let Rt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,hn=Rt!==void 0?Rt.length:0,Ue=He.get(X),_n=b.state.lights;if(ie===!0){if(pe===!0||T!==D){let Nt=T===D&&X.id===G;j.setState(X,T,Nt)}}let bt=!1,ts=!1;if(X.version===Ue.__version){if(Ue.needsLights&&Ue.lightsStateVersion!==_n.state.version)bt=!0;else if(Y.isBatchedMesh&&Ue.batching===!1)bt=!0;else if(!Y.isBatchedMesh&&Ue.batching===!0)bt=!0;else if(Y.isBatchedMesh&&Ue.batchingColor===!0&&Y._colorsTexture===null)bt=!0;else if(Y.isBatchedMesh&&Ue.batchingColor===!1&&Y._colorsTexture!==null)bt=!0;else if(Y.isInstancedMesh&&Ue.instancing===!1)bt=!0;else if(!Y.isInstancedMesh&&Ue.instancing===!0)bt=!0;else if(Y.isSkinnedMesh&&Ue.skinning===!1)bt=!0;else if(!Y.isSkinnedMesh&&Ue.skinning===!0)bt=!0;else if(Y.isInstancedMesh&&Ue.instancingColor===!0&&Y.instanceColor===null)bt=!0;else if(Y.isInstancedMesh&&Ue.instancingColor===!1&&Y.instanceColor!==null)bt=!0;else if(Y.isInstancedMesh&&Ue.instancingMorph===!0&&Y.morphTexture===null)bt=!0;else if(Y.isInstancedMesh&&Ue.instancingMorph===!1&&Y.morphTexture!==null)bt=!0;else if(Ue.envMap!==We)bt=!0;else if(X.fog===!0&&Ue.fog!==Me)bt=!0;else if(Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==j.numPlanes||Ue.numIntersection!==j.numIntersection))bt=!0;else if(Ue.vertexAlphas!==Ke)bt=!0;else if(Ue.vertexTangents!==pt)bt=!0;else if(Ue.morphTargets!==Oe)bt=!0;else if(Ue.morphNormals!==ut)bt=!0;else if(Ue.morphColors!==Gt)bt=!0;else if(Ue.morphTargetsCount!==hn)bt=!0;else if(Ue.numLightProbeGrids!==wu(b.state.lightProbeGridArray))bt=!0;else if(Ue.outputColorSpace!==Se||Ue.toneMapping!==Ct)ts=!0}else bt=!0,Ue.__version=X.version;let un=Ue.currentProgram;if(bt===!0||ts===!0){if(un=ts===!0?xm(X,B,Y,Se,Ct):Ar(X,B,Y),C&&X.isNodeMaterial)C.onUpdateProgram(X,un,Ue)}let Da=!1,Ui=!1,ns=!1,Mt=un.getUniforms(),Qt=Ue.uniforms;if(he.useProgram(un.program))Da=!0,Ui=!0,ns=!0;if(X.id!==G)G=X.id,Ui=!0;if(Da||D!==T){if(he.buffers.depth.getReversed()&&T.reversedDepth!==!0)T._reversedDepth=!0,T.updateProjectionMatrix();Mt.setValue(U,"projectionMatrix",T.projectionMatrix),Mt.setValue(U,"viewMatrix",T.matrixWorldInverse);let $t=Mt.map.cameraPosition;if($t!==void 0)$t.setValue(U,De.setFromMatrixPosition(T.matrixWorld));if(ft.logarithmicDepthBuffer)Mt.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)Mt.setValue(U,"isOrthographic",T.isOrthographicCamera===!0);if(D!==T)D=T,Ui=!0,ns=!0}if(Ue.needsLights){if(_n.state.sunShadowMap.length>0)Mt.setValue(U,"sunShadowMap",_n.state.sunShadowMap,$e);if(_n.state.directionalShadowMap.length>0)Mt.setValue(U,"directionalShadowMap",_n.state.directionalShadowMap,$e);if(_n.state.spotShadowMap.length>0)Mt.setValue(U,"spotShadowMap",_n.state.spotShadowMap,$e);if(_n.state.pointShadowMap.length>0)Mt.setValue(U,"pointShadowMap",_n.state.pointShadowMap,$e)}if(Y.isSkinnedMesh){Mt.setOptional(U,Y,"bindMatrix"),Mt.setOptional(U,Y,"bindMatrixInverse");let Nt=Y.skeleton;if(Nt){if(Nt.boneTexture===null)Nt.computeBoneTexture();Mt.setValue(U,"boneTexture",Nt.boneTexture,$e)}}if(Y.isBatchedMesh){if(Mt.setOptional(U,Y,"batchingTexture"),Mt.setValue(U,"batchingTexture",Y._matricesTexture,$e),Mt.setOptional(U,Y,"batchingIdTexture"),Mt.setValue(U,"batchingIdTexture",Y._indirectTexture,$e),Mt.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null)Mt.setValue(U,"batchingColorTexture",Y._colorsTexture,$e)}let Vn=Q.morphAttributes;if(Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)ke.update(Y,Q,un);if(Ui||Ue.receiveShadow!==Y.receiveShadow)Ue.receiveShadow=Y.receiveShadow,Mt.setValue(U,"receiveShadow",Y.receiveShadow);if((X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null)Qt.envMapIntensity.value=B.environmentIntensity;if(Qt.dfgLUT!==void 0)Qt.dfgLUT.value=Fy();if(Ui){if(Mt.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ue.needsLights)vm(Qt,ns);if(Me&&X.fog===!0)oe.refreshFogUniforms(Qt,Me);if(oe.refreshMaterialUniforms(Qt,X,Le,Re,b.state.transmissionRenderTarget[T.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Nt=S,$t=0;for(let si of b.state.lightProbeGridArray){if(si.texture===null)continue;Nt.textures[$t]=si.texture,Nt.min[$t]=si.boundingBox.min,Nt.max[$t]=si.boundingBox.max,Nt.resolution[$t]=si.resolution,Nt.intensity[$t]=si.intensity,$t++}for(let si in Nt)Nt[si].length=$t;Qt.probesSH.value=Nt.textures,Qt.probesMin.value=Nt.min,Qt.probesMax.value=Nt.max,Qt.probesResolution.value=Nt.resolution,Qt.probesIntensity.value=Nt.intensity}va.upload(U,Au(Ue),Qt,$e)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0)va.upload(U,Au(Ue),Qt,$e),X.uniformsNeedUpdate=!1;if(X.isSpriteMaterial)Mt.setValue(U,"center",Y.center);if(Mt.setValue(U,"modelViewMatrix",Y.modelViewMatrix),Mt.setValue(U,"normalMatrix",Y.normalMatrix),Mt.setValue(U,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Nt=X.uniformsGroups;for(let $t=0,si=Nt.length;$t<si;$t++){let Iu=Nt[$t];Ee.update(Iu,un),Ee.bind(Iu,un)}}return un}function vm(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function ym(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,B,Q){let X=He.get(T);if(X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1)X.__useRenderToTexture=!1;He.get(T.texture).__webglTexture=B,He.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let Q=He.get(T);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Q=0){H=T,k=B,W=Q;let X=null,Y=!1,Me=!1;if(T){let Se=He.get(T);if(Se.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(U.FRAMEBUFFER,Se.__webglFramebuffer),O.copy(T.viewport),K.copy(T.scissor),te=T.scissorTest,he.viewport(O),he.scissor(K),he.setScissorTest(te),G=-1;return}else if(Se.__webglFramebuffer===void 0)$e.setupRenderTarget(T);else if(Se.__hasExternalTextures)$e.rebindTextures(T,He.get(T.texture).__webglTexture,He.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ke=T.depthTexture;if(Se.__boundDepthTexture!==Ke){if(Ke!==null&&He.has(Ke)&&(T.width!==Ke.image.width||T.height!==Ke.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(T)}}let Ce=T.texture;if(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)Me=!0;let We=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(We[B]))X=We[B][Q];else X=We[B];Y=!0}else if(T.samples>0&&$e.useMultisampledRTT(T)===!1)X=He.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(We))X=We[Q];else X=We;O.copy(T.viewport),K.copy(T.scissor),te=T.scissorTest}else O.copy(nt).multiplyScalar(Le).round(),K.copy(Z).multiplyScalar(Le).round(),te=me;if(Q!==0)X=z;if(he.bindFramebuffer(U.FRAMEBUFFER,X))he.drawBuffers(T,X);if(he.viewport(O),he.scissor(K),he.setScissorTest(te),Y){let Se=He.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se.__webglTexture,Q)}else if(Me){let Se=B;for(let Ce=0;Ce<T.textures.length;Ce++){let We=He.get(T.textures[Ce]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ce,We.__webglTexture,Q,Se)}}else if(T!==null&&Q!==0){let Se=He.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,Q)}G=-1};function Cu(T){let B=He.get(T);if(B.__readFormat!==T.format||B.__readType!==T.type)B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=ft.textureFormatReadable(T.format),B.__typeReadable=ft.textureTypeReadable(T.type);return B}if(this.readRenderTargetPixels=function(T,B,Q,X,Y,Me,Ne,Se=0){if(!(T&&T.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0)Ce=Ce[Ne];if(Array.isArray(Ce))Ce=Ce[0];if(Ce){let We=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,Ce);try{let Ke=T.textures[Se],{format:pt,type:Oe}=Ke;if(T.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+Se);let ut=Cu(Ke);if(ut.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(B>=0&&B<=T.width-X&&(Q>=0&&Q<=T.height-Y))U.readPixels(B,Q,X,Y,le.convert(pt),le.convert(Oe),Me)}finally{he.bindFramebuffer(U.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(T,B,Q,X,Y,Me,Ne,Se=0){if(!(T&&T.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0)Ce=Ce[Ne];if(Array.isArray(Ce))Ce=Ce[0];if(Ce)if(B>=0&&B<=T.width-X&&(Q>=0&&Q<=T.height-Y)){let We=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,Ce);let Ke=T.textures[Se],{format:pt,type:Oe}=Ke;if(T.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+Se);let ut=Cu(Ke);if(ut.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.bufferData(U.PIXEL_PACK_BUFFER,Me.byteLength,U.STREAM_READ),U.readPixels(B,Q,X,Y,le.convert(pt),le.convert(Oe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(U.READ_FRAMEBUFFER,We);let Ct=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await mf(U,Ct,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Gt),U.deleteSync(Ct),Me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Q=0){let X=Math.pow(2,-Q),Y=Math.floor(T.image.width*X),Me=Math.floor(T.image.height*X),Ne=B!==null?B.x:0,Se=B!==null?B.y:0;$e.setTexture2D(T,0),he.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,Ne,Se,Y,Me),he.unbindTexture()},this.copyTextureToTexture=function(T,B,Q=null,X=null,Y=0,Me=0){let Ne,Se,Ce,We,Ke,pt,Oe,ut,Gt,Ct=T.isCompressedTexture?T.mipmaps[Me]:T.image;if(Q!==null)Ne=Q.max.x-Q.min.x,Se=Q.max.y-Q.min.y,Ce=Q.isBox3?Q.max.z-Q.min.z:1,We=Q.min.x,Ke=Q.min.y,pt=Q.isBox3?Q.min.z:0;else{let Mt=Math.pow(2,-Y);if(Ne=Math.floor(T.width*Mt),Se=Math.floor(T.height*Mt),T.isDataArrayTexture)Ce=Ct.depth;else if(T.isData3DTexture)Ce=Math.floor(Ct.depth*Mt);else Ce=1;We=0,Ke=0,pt=0}if(X!==null)Oe=X.x,ut=X.y,Gt=X.z;else Oe=0,ut=0,Gt=0;let Rt=le.convert(B.format),hn=le.convert(B.type),Ue;if(B.isData3DTexture)$e.setTexture3D(B,0),Ue=U.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)$e.setTexture2DArray(B,0),Ue=U.TEXTURE_2D_ARRAY;else $e.setTexture2D(B,0),Ue=U.TEXTURE_2D;he.activeTexture(U.TEXTURE0),he.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),he.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),he.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let _n=he.getParameter(U.UNPACK_ROW_LENGTH),bt=he.getParameter(U.UNPACK_IMAGE_HEIGHT),ts=he.getParameter(U.UNPACK_SKIP_PIXELS),un=he.getParameter(U.UNPACK_SKIP_ROWS),Da=he.getParameter(U.UNPACK_SKIP_IMAGES);he.pixelStorei(U.UNPACK_ROW_LENGTH,Ct.width),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct.height),he.pixelStorei(U.UNPACK_SKIP_PIXELS,We),he.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),he.pixelStorei(U.UNPACK_SKIP_IMAGES,pt);let Ui=T.isDataArrayTexture||T.isData3DTexture,ns=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let Mt=He.get(T),Qt=He.get(B),Vn=He.get(Mt.__renderTarget),Nt=He.get(Qt.__renderTarget);he.bindFramebuffer(U.READ_FRAMEBUFFER,Vn.__webglFramebuffer),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let $t=0;$t<Ce;$t++){if(Ui)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(T).__webglTexture,Y,pt+$t),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(B).__webglTexture,Me,Gt+$t);U.blitFramebuffer(We,Ke,We+Ne,Ke+Se,Oe,ut,Oe+Ne,ut+Se,U.DEPTH_BUFFER_BIT,U.NEAREST)}he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||He.has(T)){let Mt=He.get(T),Qt=He.get(B);he.bindFramebuffer(U.READ_FRAMEBUFFER,P),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,I);for(let Vn=0;Vn<Ce;Vn++){if(Ui)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.__webglTexture,Y,pt+Vn);else U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mt.__webglTexture,Y);if(ns)U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.__webglTexture,Me,Gt+Vn);else U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qt.__webglTexture,Me);if(Y!==0)U.blitFramebuffer(We,Ke,We+Ne,Ke+Se,Oe,ut,Oe+Ne,ut+Se,U.COLOR_BUFFER_BIT,U.NEAREST);else if(ns)U.copyTexSubImage3D(Ue,Me,Oe,ut,Gt+Vn,We,Ke,Ne,Se);else U.copyTexSubImage2D(Ue,Me,Oe,ut,We,Ke,Ne,Se)}he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ns)if(T.isDataTexture||T.isData3DTexture)U.texSubImage3D(Ue,Me,Oe,ut,Gt,Ne,Se,Ce,Rt,hn,Ct.data);else if(B.isCompressedArrayTexture)U.compressedTexSubImage3D(Ue,Me,Oe,ut,Gt,Ct.width,Ct.height,Ce,Rt,Ct.data);else U.texSubImage3D(Ue,Me,Oe,ut,Gt,Ne,Se,Ce,Rt,hn,Ct);else if(T.isDataTexture)U.texSubImage2D(U.TEXTURE_2D,Me,Oe,ut,Ne,Se,Rt,hn,Ct.data);else if(T.isCompressedTexture)U.compressedTexSubImage2D(U.TEXTURE_2D,Me,Oe,ut,Ct.width,Ct.height,Rt,Ct.data);else U.texSubImage2D(U.TEXTURE_2D,Me,Oe,ut,Ne,Se,Rt,hn,Ct);if(he.pixelStorei(U.UNPACK_ROW_LENGTH,_n),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,bt),he.pixelStorei(U.UNPACK_SKIP_PIXELS,ts),he.pixelStorei(U.UNPACK_SKIP_ROWS,un),he.pixelStorei(U.UNPACK_SKIP_IMAGES,Da),Me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0)U.generateMipmap(Ue);he.unbindTexture()},this.initRenderTarget=function(T){if(He.get(T).__webglFramebuffer===void 0)$e.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)$e.setTextureCube(T,0);else if(T.isData3DTexture)$e.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)$e.setTexture2DArray(T,0);else $e.setTexture2D(T,0);he.unbindTexture()},this.resetState=function(){k=0,W=0,H=null,he.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return eh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}var gr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Gn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var Oy=new dr(-1,1,1,-1,0,1);class mp extends gt{constructor(){super();this.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Be([0,2,0,0,2,0],2))}}var By=new mp;class bs{constructor(e){this._mesh=new it(By,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Oy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Bh extends Gn{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof St)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=Ai.clone(e.uniforms),this.material=new St({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new bs(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qo extends Gn{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class zh extends Gn{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Hh{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ae);this._width=n.width,this._height=n.height,t=new Yt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bh(gr),this.copyPass.material.blending=Si,this.timer=new Xo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(Qo!==void 0){if(r instanceof Qo)n=!0;else if(r instanceof zh)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}var ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Gh extends Gn{constructor(){super();this.isOutputPass=!0,this.uniforms=Ai.clone(ya.uniforms),this.material=new ma({name:ya.name,uniforms:this.uniforms,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader}),this._fsQuad=new bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===wt)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===$r)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Jr)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===Kr)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===ds)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===jr)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===ea)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===Qr)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var gp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new de(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Es extends Gn{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new de(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(s,r,{type:jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let h=new Yt(s,r,{type:jt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Yt(s,r,{type:jt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}let a=gp;this.highPassUniforms=Ai.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new St({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ae(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ai.clone(gr.uniforms),this.blendMaterial=new St({uniforms:this.copyUniforms,vertexShader:gr.vertexShader,fragmentShader:gr.fragmentShader,premultipliedAlpha:!0,blending:an,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new de,this._oldClearAlpha=1,this._basic=new Ft,this._fsQuad=new bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ae(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=Es.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=Es.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,l=a+o;i.push((r*a+(r+1)*o)/l),s.push(l)}return new St({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ae(0.5,0.5)},direction:{value:new ae(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new St({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Es.BlurDirectionX=new ae(1,0);Es.BlurDirectionY=new ae(0,1);function xp(e){let t=e.sampleRate,n=t*5,i=t,s=new Float32Array(n+i),r=0,a=0;for(let c=0;c<s.length;c++)r=r*0.985+(Math.random()*2-1)*0.1,s[c]=r;let o=e.createBuffer(1,n,t),l=o.getChannelData(0);for(let c=0;c<n;c++){let h=c/i;l[c]=h<1?s[c]*Math.sqrt(h)+s[n+c]*Math.sqrt(1-h):s[c],a=Math.max(a,Math.abs(l[c]))}for(let c=0;c<n;c++)l[c]/=a;return o}var zy=[[0,3,5,7,10],[0,2,3,7,8],[0,2,4,7,9]],Hy=[[45,41,48,43],[40,43,38,36],[43,47,40,45]],Gy={sled:{base:50,step:26,hum:0.07,roll:0.75,tone:210,knock:0.05},car:{base:44,step:34,hum:0.09,roll:1,tone:190,knock:0.12},tractor:{base:34,step:18,hum:0.14,roll:0.9,tone:170,knock:0.5}},ky=[262,294,330,392,440],pi=(e)=>440*2**((e-69)/12);class kh{constructor(){this.muted=!1,this.engines=new Map,this.step=0,this.mode=0,this.intense=!1}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:0.5;let n=t.createDynamicsCompressor();this.master.connect(n).connect(t.destination),this.music=t.createGain(),this.music.gain.value=0.32,this.music.connect(this.master);let i=t.createBuffer(1,t.sampleRate,t.sampleRate),s=i.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.noise=i,this.nextAt=t.currentTime+0.1,setInterval(()=>this.sequence(),60)}toggle(){if(this.muted=!this.muted,this.start(),this.master)this.master.gain.value=this.muted?0:0.5;return this.muted}tone(e,t,n,i="square",s=0.2,r=this.ctx?.currentTime,a=this.master){if(!this.ctx)return;let o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=i,o.frequency.setValueAtTime(e,r),o.frequency.exponentialRampToValueAtTime(Math.max(20,t),r+n),l.gain.setValueAtTime(s,r),l.gain.exponentialRampToValueAtTime(0.0008,r+n),o.connect(l).connect(a),o.start(r),o.stop(r+n+0.02)}hiss(e,t,n,i=this.ctx?.currentTime,s="bandpass",r=this.master){if(!this.ctx)return;let a=this.ctx.createBufferSource(),o=this.ctx.createBiquadFilter(),l=this.ctx.createGain();a.buffer=this.noise,o.type=s,o.frequency.value=e,l.gain.setValueAtTime(n,i),l.gain.exponentialRampToValueAtTime(0.0008,i+t),a.connect(o).connect(l).connect(r),a.start(i,Math.random()*0.5,t+0.02)}moo(e=0.5){let t=this.ctx,n=t.currentTime,i=1.1+Math.random()*0.7,s=95+Math.random()*45,r=t.createOscillator(),a=t.createGain();r.type="sawtooth",r.frequency.setValueAtTime(s*0.85,n),r.frequency.linearRampToValueAtTime(s*1.2,n+i*0.35),r.frequency.linearRampToValueAtTime(s*0.8,n+i),a.gain.setValueAtTime(0.001,n),a.gain.linearRampToValueAtTime(e,n+0.2),a.gain.setValueAtTime(e,n+i*0.6),a.gain.linearRampToValueAtTime(0.001,n+i);for(let[o,l,c]of[[260,620,4],[700,1050,7]]){let h=t.createBiquadFilter();h.type="bandpass",h.Q.value=c,h.frequency.setValueAtTime(o,n),h.frequency.linearRampToValueAtTime(l,n+i*0.5),r.connect(h).connect(a)}a.connect(this.master),r.start(n),r.stop(n+i+0.02)}sequence(){let e=this.ctx;if(e.state!=="running"){this.nextAt=e.currentTime+0.1;return}if(this.farm&&!this.muted&&e.currentTime>(this.mooAt??=e.currentTime+2))this.moo(0.35+Math.random()*0.3),this.mooAt=e.currentTime+4+Math.random()*8;let t=60/(this.intense?138:104)/4;while(this.nextAt<e.currentTime+0.2){let n=this.step++,i=this.nextAt,s=Math.floor(n/16),r=this.music,a=Hy[this.mode][s%4],o=zy[this.mode];if(n%4===0)this.tone(150,42,0.16,"sine",this.intense?0.9:0.4,i,r);if(n%8===4&&this.intense)this.hiss(1800,0.14,0.4,i,"bandpass",r);if(n%2)this.hiss(8000,0.04,0.14,i,"highpass",r);if([0,3,6,8,11,14].includes(n%16))this.tone(pi(a-12),pi(a-12),t*1.7,"sawtooth",0.24,i,r);let l=[0,2,4,1,3,5,2,4][(n+s*3)%8];if(n%16<12||s%2)this.tone(pi(a+12+o[l%5]+(l>4?12:0)),pi(a+12+o[l%5]),t*1.4,"triangle",0.28,i,r);this.nextAt+=t}}get running(){return this.ctx?.state==="running"}engine(e,t,{boost:n,air:i,kind:s,active:r,count:a}){if(!this.running)return;let o=this.ctx,{base:l,step:c,hum:h,roll:d,tone:u,knock:g}=Gy[s],p=this.engines.get(e);if(p&&p.kind!==s)this.stopEngine(e),p=null;if(!p){if(!r)return;let S=o.createOscillator(),y=o.createOscillator(),b=o.createOscillator(),w=o.createBufferSource(),x=o.createGain(),v=o.createGain(),A=o.createGain(),F=o.createGain(),C=o.createBiquadFilter(),z=o.createGain();S.type="triangle",y.type=b.type="sine",A.gain.value=0.5,x.gain.value=g*0.5,v.gain.value=1-g*0.5,F.gain.value=z.gain.value=0,S.detune.value=this.engines.size%5*14,S.connect(v),y.connect(A).connect(v),v.connect(F).connect(this.master),b.connect(x).connect(v.gain),w.buffer=this.rumble??=xp(o),w.loop=!0,w.playbackRate.value=0.94+this.engines.size%4*0.04,C.type="lowpass",C.Q.value=0.3,w.connect(C).connect(z).connect(this.master);let P=[S,y,b,w];for(let I of P)I.start();p={kind:s,all:P,main:S,over:y,beat:b,g:F,f:C,rg:z},this.engines.set(e,p)}let _=o.currentTime,m=Math.min(1.4,t/38),f=1/Math.sqrt(a),M=l+m*c+(n?7:0);p.main.frequency.setTargetAtTime(M,_,0.3),p.over.frequency.setTargetAtTime(M*2,_,0.3),p.beat.frequency.setTargetAtTime(M/6,_,0.3),p.g.gain.setTargetAtTime(r?h*(0.8+m*0.4)*f:0,_,0.3),p.f.frequency.setTargetAtTime(u*(0.7+m*1.1)*(n?1.6:1),_,0.3),p.rg.gain.setTargetAtTime(r?d*(0.18+m*0.5)*(i?0.35:1)*f:0,_,i?0.08:0.25)}stopEngine(e){let t=this.engines.get(e);if(!t)return;for(let n of t.all)n.stop();t.g.disconnect(),t.rg.disconnect(),this.engines.delete(e)}event(e){if(!this.ctx)return;let t=this.ctx.currentTime;switch(e.t){case"spark":{let n=ky[e.v-1]??440;this.tone(n,n,0.22,"sine",0.24),this.tone(n*1.5,n*1.5,0.12,"sine",0.07);break}case"boost":this.hiss(900,0.7,0.35),this.tone(180,720,0.45,"sawtooth",0.12);break;case"item":[0,4,9].forEach((n,i)=>this.tone(pi(72+n),pi(74+n),0.12,"square",0.1,t+i*0.05));break;case"hit":this.hiss(400,0.5,0.6),this.tone(500,60,0.6,"square",0.18);break;case"block":this.tone(1300,500,0.3,"sine",0.3);break;case"wave":this.tone(90,420,0.5,"sine",0.5),this.hiss(600,0.5,0.4);break;case"hook":this.tone(1500,260,0.3,"sawtooth",0.14);break;case"fall":this.tone(620,70,1.1,"triangle",0.28);break;case"land":this.tone(130,45,0.18,"sine",0.5);break;case"trick":this.tone(500,1500,0.25,"triangle",0.22);break;case"bump":this.hiss(260,0.13,0.4);break;case"shot":this.tone(1000,130,0.22,"square",0.13),this.hiss(1800,0.2,0.35);break;case"oil":this.tone(360,80,0.3,"sine",0.35),this.tone(260,60,0.3,"sine",0.3,t+0.13);break;case"trap":this.tone(320,160,0.2,"square",0.12);break;case"lap":[0,7,12].forEach((n,i)=>this.tone(pi(69+n),pi(69+n),0.2,"triangle",0.25,t+i*0.1));break;case"finish":[0,4,7,12,16].forEach((n,i)=>this.tone(pi(64+n),pi(64+n),0.35,"square",0.13,t+i*0.11));break;case"count":this.tone(e.v?440:880,e.v?440:880,e.v?0.2:0.6,"square",0.2);break}}}var qi=3500,Ri=26,Wh=12;class Vh{constructor(e){this.pos=new Float32Array(qi*3),this.colr=new Float32Array(qi*4),this.size=new Float32Array(qi),this.vel=new Float32Array(qi*3),this.meta=new Float32Array(qi*4),this.next=0,this.limit=qi;let t=new gt;t.setAttribute("position",new Ut(this.pos,3).setUsage(or)),t.setAttribute("aColor",new Ut(this.colr,4).setUsage(or)),t.setAttribute("aSize",new Ut(this.size,1).setUsage(or)),this.points=new cr(t,new St({transparent:!0,depthWrite:!1,blending:an,uniforms:{scale:{value:600}},vertexShader:`attribute vec4 aColor; attribute float aSize; varying vec4 c; uniform float scale;
        void main(){ c = aColor; vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; gl_PointSize = min(aSize * scale / max(-m.z, .5), 160.); }`,fragmentShader:"varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., 0., d); gl_FragColor = vec4(c.rgb * (a * a + smoothstep(.35, 0., d)) * c.a, 1.); }"})),this.points.frustumCulled=!1,this.scene=e,e.add(this.points),this.rings=[],this.beams=new Map,this.trails=new Map,this.tmp=new de,this.beam("warm",new L,new L(0,0,1),-1),this.beams.get("warm").visible=!1}setLimit(e){this.limit=Math.min(qi,e),this.next=0,this.meta.fill(0);let t=this.points.geometry;t.setDrawRange(0,this.limit);for(let n of["position","aColor","aSize"].map((i)=>t.attributes[i]))if(n.clearUpdateRanges(),this.limit<qi)n.addUpdateRange(0,this.limit*n.itemSize)}emit(e,t,n,i,s,r,a,o,l,c=0){let h=this.next;this.next=(h+1)%this.limit,this.pos.set([e,t,n],h*3),this.vel.set([i,s,r],h*3),this.tmp.set(a),this.colr.set([this.tmp.r*1.6,this.tmp.g*1.6,this.tmp.b*1.6,1],h*4),this.meta.set([o,o,c,l],h*4)}burst(e,t,n,i,{life:s=0.7,size:r=0.5,gravity:a=9,up:o=0.6}={}){for(let l=0;l<n;l++){let c=Math.random()*6.283,h=Math.random()*2-1,d=Math.sqrt(1-h*h),u=i*(0.4+Math.random()*0.6);this.emit(e.x,e.y+0.6,e.z,Math.cos(c)*d*u,(h*0.5+o)*u,Math.sin(c)*d*u,t,s*(0.5+Math.random()*0.5),r,a)}}shockwave(e,t,n=22){let i=new it(new pa(0.82,1,64).rotateX(-Math.PI/2),new Ft({color:new de(t).multiplyScalar(2.5),transparent:!0,blending:an,depthWrite:!1,side:_t}));i.position.set(e.x,e.y+0.8,e.z),this.scene.add(i),this.rings.push({m:i,t:0,radius:n})}beam(e,t,n,i){let s=this.beams.get(e);if(!s){let a=new qe(1,1,1,6,1,!0).rotateX(Math.PI/2);s=new it(a,new Ft({color:new de("#7df9ff").multiplyScalar(2.6),transparent:!0,opacity:0.8,blending:an,depthWrite:!1})),this.beams.set(e,s),this.scene.add(s)}s.position.copy(t).add(n).multiplyScalar(0.5),s.lookAt(n);let r=0.08+Math.sin(i*40)*0.03;s.scale.set(r,r,t.distanceTo(n)),s.userData.seen=i}trail(e,t,n,i){if(!this.ribbon){let c=new gt,h=[];for(let d of["position","color"])c.setAttribute(d,new Ut(new Float32Array(Wh*Ri*4*3),3).setUsage(or));for(let d=0;d<Wh*2;d++)for(let u=0;u<Ri-1;u++){let g=(d*Ri+u)*2;h.push(g,g+1,g+2,g+1,g+3,g+2)}c.setIndex(h),this.ribbon=new it(c,new Ft({vertexColors:!0,transparent:!0,blending:an,depthWrite:!1,side:_t})),this.ribbon.frustumCulled=!1,this.scene.add(this.ribbon),this.free=Array.from({length:Wh},(d,u)=>u)}let s=this.trails.get(e);if(!s){if(!this.free.length)return;s={slot:this.free.shift(),hist:[[],[]],live:!1},this.trails.set(e,s)}let r=s.live,a=this.ribbon.geometry.attributes.position,o=this.ribbon.geometry.attributes.color,l=this.tmp.set(n);if(t.forEach((c,h)=>{let d=s.hist[h];if(d[0]&&Math.hypot(d[0].x-c.x,d[0].z-c.z)>12)d.length=0;let u=d.length>=Ri?d.pop():{};u.x=c.x,u.y=c.y,u.z=c.z,u.a=i,d.unshift(u)}),s.live=s.hist.some((c)=>c.some((h)=>h.a>0)),!s.live&&!r)return;s.hist.forEach((c,h)=>{for(let d=0;d<Ri;d++){let u=c[Math.min(d,c.length-1)],g=((s.slot*2+h)*Ri+d)*2,p=s.live?0.11*(1-d/Ri):0,_=d<c.length?u.a*(1-d/Ri)**2:0;a.setXYZ(g,u.x,u.y+p,u.z),a.setXYZ(g+1,u.x,u.y-p,u.z),o.setXYZ(g,l.r*_,l.g*_,l.b*_),o.setXYZ(g+1,l.r*_,l.g*_,l.b*_)}}),a.needsUpdate=o.needsUpdate=!0}dropTrail(e){let t=this.trails.get(e);if(!t)return;let n=Ri*4*3,{position:i,color:s}=this.ribbon.geometry.attributes;for(let r of[i,s])r.array.fill(0,t.slot*n,(t.slot+1)*n),r.needsUpdate=!0;this.free.push(t.slot),this.trails.delete(e)}update(e,t){let{pos:n,vel:i,meta:s,colr:r,size:a}=this;for(let o=0;o<this.limit;o++){let l=o*4,c=o*3;if(s[l]<=0){a[o]=0;continue}s[l]-=e;let h=Math.max(0,s[l]/s[l+1]);i[c+1]-=s[l+2]*e,n[c]+=i[c]*e,n[c+1]+=i[c+1]*e,n[c+2]+=i[c+2]*e,r[l+3]=h,a[o]=s[l+3]*(0.4+0.6*h)}for(let o of["position","aColor","aSize"])this.points.geometry.attributes[o].needsUpdate=!0;if(this.rings=this.rings.filter((o)=>{if(o.t+=e/0.55,o.t>=1)return this.scene.remove(o.m),o.m.geometry.dispose(),o.m.material.dispose(),!1;return o.m.scale.setScalar(1+o.radius*(1-(1-o.t)**2)),o.m.material.opacity=1-o.t,!0}),this.ribbon)this.ribbon.visible=[...this.trails.values()].some((o)=>o.live);for(let o of this.beams.values())o.visible=o.userData.seen===t}}var Yi=(e)=>`<svg viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">${e}</svg>`,_p={turbo:Yi('<path d="M24 4c8 7 10 16 7 25H17C14 20 16 11 24 4Z" fill="#ff7a3d" stroke="#ffd9c2"/><circle cx="24" cy="18" r="4" fill="#fff"/><path d="M18 35l-3 9M24 35v9M30 35l3 9" stroke="#ffd166"/>'),bolzen:Yi('<path d="M24 4c6 5 8 11 8 18v8H16v-8c0-7 2-13 8-18Z" fill="#ffd166" stroke="#fff3cf"/><path d="M18 37v5M24 37v8M30 37v5" stroke="#ff7a3d"/>'),dreier:Yi('<path d="M24 5c4 4 5 8 5 13v7H19v-7c0-5 1-9 5-13Z" fill="#ffd166" stroke="#fff3cf"/><path d="M9 14c3 3 4 6 4 10v5H5v-5c0-4 1-7 4-10ZM39 14c3 3 4 6 4 10v5h-8v-5c0-4 1-7 4-10Z" fill="#ff7a3d" stroke="#ffd9c2"/><path d="M24 32v10M9 36v6M39 36v6" stroke="#ff7a3d"/>'),oel:Yi('<path d="M24 5c6 8 9 12 9 17a9 9 0 0 1-18 0c0-5 3-9 9-17Z" fill="#2b2440" stroke="#b79cff"/><path d="M6 39c4-5 32-5 36 0-4 5-32 5-36 0Z" fill="#2b2440" stroke="#5eead4"/>'),falle:Yi('<circle cx="24" cy="24" r="8" fill="#ff3d6e"/><path d="M24 5a19 19 0 0 1 17 11M43 28a19 19 0 0 1-13 14M20 43A19 19 0 0 1 6 29M8 14a19 19 0 0 1 8-7" stroke="#ff8fab"/>'),haken:Yi('<path d="M6 42 25 23" stroke="#7df9ff"/><path d="M22 14c8-7 18-3 19 6M34 26c-7 8-1 16-1 16M22 14l12 12" stroke="#d6fdff"/>'),welle:Yi('<circle cx="24" cy="24" r="4" fill="#c4b5fd"/><path d="M15 15a13 13 0 0 0 0 18M33 15a13 13 0 0 1 0 18" stroke="#c4b5fd"/><path d="M8 8a23 23 0 0 0 0 32M40 8a23 23 0 0 1 0 32" stroke="#8b5cf6"/>'),schild:Yi('<path d="M24 4 41 11v12c0 11-8 18-17 21C15 41 7 34 7 23V11Z" fill="#35f0a055" stroke="#8ff7cf"/><path d="m16 24 6 6 11-12" stroke="#fff"/>')},vp={turbo:"Turbo",bolzen:"Funkenbolzen",dreier:"Dreierbolzen",oel:"Ölfleck",falle:"Magnetfalle",haken:"Greifhaken",welle:"Schallwelle",schild:"Schild"};function Zi(e){return Math.atan2(Math.sin(e),Math.cos(e))}function Wy(e,t,n,i,s){return 0.5*(2*t+(n-e)*s+(2*e-5*t+4*n-i)*s*s+(3*t-e-3*n+i)*s*s*s)}function Ma(e,t,n){let i=e.length,s=e;for(let r=0;r<t;r++)s=s.map((a,o)=>{let l=0;for(let c=-n;c<=n;c++)l+=s[(o+c+i)%i];return l/(n*2+1)});return s}function Vy(e){let t=e.points,n=[];for(let m=0;m<t.length;m++){let[f,M,S,y]=[-1,0,1,2].map((b)=>t[(m+b+t.length)%t.length]);for(let b=0;b<60;b++){let w=b/60;n.push([0,1,2].map((x)=>Wy(f[x],M[x],S[x],y[x],w)))}}let i=[0];for(let m=0;m<n.length;m++){let f=n[m],M=n[(m+1)%n.length];i.push(i[m]+Math.hypot(M[0]-f[0],M[2]-f[2]))}let s=i[n.length],r=Math.round(s/3),a=[],o=[],l=[];for(let m=0,f=0;m<r;m++){let M=m/r*s;while(i[f+1]<M)f++;let S=(M-i[f])/(i[f+1]-i[f]),y=n[f],b=n[(f+1)%n.length];a.push(y[0]+(b[0]-y[0])*S),o.push(y[1]+(b[1]-y[1])*S),l.push(y[2]+(b[2]-y[2])*S)}a=Ma(a,3,3),o=Ma(o,3,5),l=Ma(l,3,3);let c=0;for(let m=0;m<r;m++)c+=Math.hypot(a[(m+1)%r]-a[m],l[(m+1)%r]-l[m]);let h=c/r,d=a.map((m,f)=>{let M=(f-1+r)%r,S=(f+1)%r;return Math.atan2(a[S]-a[M],l[S]-l[M])}),u=Ma(d.map((m,f)=>Zi(d[(f+1)%r]-d[(f-1+r)%r])/(2*h)),1,2),g=Ma(u.map((m)=>Math.max(-0.3,Math.min(0.3,m*9))),2,4),p=(m,f)=>m.map((M)=>Number(M.toFixed(f))),_=e.jumps.map(({at:m,gap:f})=>[m*c,m*c+f]);return{id:e.id,name:e.name,theme:e.theme,length:c,step:h,halfWidth:e.halfWidth,edge:e.halfWidth+3,x:p(a,3),y:p(o,3),z:p(l,3),h:p(d,5),k:p(u,5),bank:p(g,4),gaps:_,open:e.open.map(([m,f])=>[m*c,f*c]),pads:[...e.jumps.map(({at:m})=>({kind:"jump",s:m*c-5,d:0,w:e.halfWidth+3})),...e.boosts.map(({at:m,d:f})=>({kind:"boost",s:m*c,d:f,w:2.6}))],sparks:e.sparks.flatMap(({at:m,d:f,n:M,dd:S=0})=>Array.from({length:M},(y,b)=>({s:(m*c+b*6)%c,d:f+S*b})))}}function jo(e,t){return e.find(([n,i])=>t>=n&&t<=i)}function vt(e,t,n=0){let i=e.x.length,s=(t%e.length+e.length)%e.length/e.step%i,r=Math.floor(s),a=(r+1)%i,o=s-r,l=(h)=>h[r]+(h[a]-h[r])*o,c=e.h[r]+Zi(e.h[a]-e.h[r])*o;return{x:l(e.x)-Math.cos(c)*n,y:l(e.y)+l(e.bank)*n,z:l(e.z)+Math.sin(c)*n,h:c,k:l(e.k),bank:l(e.bank),slope:(e.y[a]-e.y[r])/e.step}}var el=[{id:"daemmerinseln",name:"Dämmerinseln",theme:"daemmerung",halfWidth:9,points:[[0,0,0],[0,0,80],[2,3,160],[45,8,228],[118,12,232],[165,13,180],[165,11,105],[212,8,52],[285,6,45],[330,5,-15],[308,6,-92],[232,11,-125],[158,15,-112],[92,11,-158],[28,4,-172],[-4,0,-120],[0,0,-60]],jumps:[{at:0.345,gap:17},{at:0.695,gap:17}],open:[[0.325,0.38],[0.675,0.73]],boosts:[{at:0.09,d:4},{at:0.47,d:-4},{at:0.63,d:3},{at:0.93,d:0}],sparks:[{at:0.05,d:-5,n:5},{at:0.13,d:0,n:5,dd:1},{at:0.24,d:4,n:5},{at:0.39,d:-4,n:5,dd:2},{at:0.52,d:5,n:5},{at:0.58,d:-5,n:5},{at:0.79,d:0,n:5},{at:0.87,d:-4,n:5,dd:2}]},{id:"neonhafen",name:"Neonhafen",theme:"neon",halfWidth:9,points:[[0,0,0],[0,0,85],[32,0,160],[105,3,180],[165,9,138],[165,14,62],[105,16,18],[30,16,18],[-45,16,18],[-120,13,22],[-185,9,-20],[-190,5,-95],[-135,2,-150],[-60,0,-162],[-6,0,-120],[0,0,-60]],jumps:[{at:0.52,gap:18}],open:[[0.49,0.56]],boosts:[{at:0.05,d:-4},{at:0.2,d:4},{at:0.43,d:0},{at:0.8,d:4}],sparks:[{at:0.03,d:5,n:5},{at:0.13,d:-4,n:5,dd:2},{at:0.26,d:0,n:5},{at:0.36,d:5,n:5},{at:0.47,d:-5,n:5,dd:1},{at:0.65,d:4,n:5},{at:0.76,d:-5,n:5},{at:0.92,d:0,n:5}]},{id:"polarpass",name:"Polarlicht-Pass",theme:"polar",halfWidth:8.5,points:[[0,0,0],[0,4,85],[-38,12,155],[-115,22,168],[-172,29,118],[-240,31,92],[-305,27,128],[-372,19,98],[-378,11,18],[-315,8,-42],[-232,12,-38],[-172,11,-92],[-165,5,-170],[-92,1,-212],[-18,0,-175],[0,0,-90]],jumps:[{at:0.245,gap:17},{at:0.49,gap:16}],open:[[0.22,0.28],[0.465,0.53]],boosts:[{at:0.06,d:3},{at:0.18,d:-3},{at:0.42,d:3},{at:0.56,d:-4},{at:0.9,d:0}],sparks:[{at:0.03,d:-5,n:5},{at:0.12,d:0,n:5,dd:1},{at:0.2,d:-4,n:5},{at:0.36,d:4,n:5,dd:-2},{at:0.44,d:-5,n:5},{at:0.6,d:4,n:5},{at:0.73,d:0,n:5},{at:0.84,d:-4,n:5,dd:2}]},{id:"herbstwald",name:"Herbstwald",theme:"wald",halfWidth:8,points:[[0,0,0],[0,1,90],[-22,5,170],[-82,12,215],[-152,18,195],[-192,22,132],[-252,26,92],[-325,25,108],[-385,19,62],[-378,13,-20],[-310,9,-62],[-232,9,-38],[-168,7,-68],[-150,4,-138],[-92,1,-190],[-26,0,-165],[0,0,-90]],jumps:[{at:0.445,gap:0}],open:[],boosts:[{at:0.07,d:-3},{at:0.27,d:3},{at:0.6,d:0},{at:0.91,d:3}],sparks:[{at:0.03,d:4,n:5},{at:0.12,d:-4,n:5,dd:2},{at:0.21,d:4,n:5},{at:0.33,d:0,n:5},{at:0.4,d:-4,n:5},{at:0.52,d:4,n:5,dd:-2},{at:0.67,d:-4,n:5},{at:0.76,d:0,n:5,dd:1},{at:0.86,d:-4,n:5}]},{id:"glutschlucht",name:"Glutschlucht",theme:"schlucht",halfWidth:8.5,points:[[0,0,0],[0,0,100],[28,2,180],[100,6,216],[176,11,188],[214,15,116],[282,19,84],[352,20,118],[424,17,96],[440,12,18],[386,8,-42],[304,8,-40],[236,9,-84],[222,7,-160],[150,3,-206],[66,0,-186],[10,0,-112]],jumps:[{at:0.415,gap:0}],open:[],boosts:[{at:0.06,d:3},{at:0.29,d:-3},{at:0.56,d:3},{at:0.72,d:-3},{at:0.94,d:0}],sparks:[{at:0.03,d:-4,n:5},{at:0.11,d:4,n:5,dd:-2},{at:0.2,d:-4,n:5},{at:0.33,d:0,n:5},{at:0.47,d:5,n:5},{at:0.6,d:-4,n:5,dd:2},{at:0.68,d:4,n:5},{at:0.8,d:0,n:5},{at:0.88,d:4,n:5,dd:-2}]},{id:"perlengrund",name:"Perlengrund",theme:"riff",halfWidth:9,points:[[0,0,0],[0,2,90],[-34,7,164],[-108,11,190],[-176,9,152],[-190,5,76],[-248,2,28],[-324,4,44],[-392,10,8],[-398,16,-72],[-340,19,-126],[-262,17,-112],[-196,13,-150],[-122,7,-196],[-46,2,-172],[-4,0,-96]],jumps:[{at:0.335,gap:17},{at:0.76,gap:17}],open:[[0.31,0.37],[0.735,0.8]],boosts:[{at:0.05,d:0},{at:0.21,d:4},{at:0.45,d:-4},{at:0.61,d:3},{at:0.92,d:-3}],sparks:[{at:0.08,d:4,n:5},{at:0.15,d:-5,n:5},{at:0.26,d:0,n:5,dd:1},{at:0.41,d:4,n:5},{at:0.5,d:-4,n:5,dd:2},{at:0.57,d:5,n:5},{at:0.68,d:-5,n:5},{at:0.85,d:0,n:5},{at:0.95,d:5,n:5}]},{id:"aschekrater",name:"Aschekrater",theme:"krater",halfWidth:9,points:[[0,0,0],[0,0,95],[38,3,172],[120,9,196],[192,16,156],[206,22,74],[150,26,18],[70,28,24],[-14,28,32],[-98,27,40],[-170,22,6],[-204,15,-66],[-172,9,-140],[-98,4,-178],[-30,0,-148],[-2,0,-76]],jumps:[{at:0.215,gap:16},{at:0.765,gap:17}],open:[[0.19,0.25],[0.74,0.8]],boosts:[{at:0.05,d:-4},{at:0.16,d:3},{at:0.47,d:0},{at:0.62,d:-4},{at:0.93,d:4}],sparks:[{at:0.03,d:5,n:5},{at:0.12,d:-4,n:5,dd:2},{at:0.29,d:4,n:5},{at:0.36,d:-5,n:5},{at:0.44,d:4,n:5,dd:-2},{at:0.54,d:-4,n:5},{at:0.67,d:4,n:5},{at:0.84,d:0,n:5},{at:0.9,d:-5,n:5}]},{id:"muhwiesen",name:"Muhwiesen",theme:"hof",halfWidth:8.5,points:[[0,0,0],[0,1,90],[30,3,165],[100,6,190],[165,9,150],[232,12,132],[296,12,172],[370,9,184],[424,6,126],[404,4,48],[338,3,8],[306,3,-62],[336,4,-136],[300,4,-206],[220,2,-222],[150,1,-184],[80,0,-206],[14,0,-170],[0,0,-90]],jumps:[{at:0.27,gap:0}],open:[],boosts:[{at:0.05,d:3},{at:0.19,d:-3},{at:0.46,d:3},{at:0.66,d:-3},{at:0.93,d:0}],sparks:[{at:0.03,d:-4,n:5},{at:0.1,d:4,n:5,dd:-2},{at:0.23,d:0,n:5},{at:0.35,d:4,n:5},{at:0.42,d:-4,n:5,dd:2},{at:0.54,d:4,n:5},{at:0.62,d:0,n:5},{at:0.76,d:-4,n:5,dd:2},{at:0.87,d:4,n:5}]}].map(Vy);var Xy=["#22d3ee","#f97316","#a3e635","#f43f5e","#eab308","#c084fc","#3b82f6","#f9a8d4","#10b981","#e2e8f0"],Sa=30,jE=Xy.length;var qy=[{pace:[0.5,0.58,0.62],drift:!1,items:"none",wait:1,front:!1},{pace:[0.6,0.68,0.74],drift:!1,items:"harmless",wait:3,front:!1},{pace:[0.7,0.78,0.85],drift:!1,items:"harmless",wait:2,front:!1},{pace:[0.78,0.87,0.95],drift:!0,items:"all",wait:2,front:!0},{pace:[0.86,0.95,1.04],drift:!0,items:"all",wait:1,front:!0},{pace:[0.94,1,1.08],drift:!0,items:"all",wait:0.5,front:!0}],Xh=["Kinderleicht","Sehr leicht","Leicht","Mittel","Schwer","Extrem"];var eT=qy[4],Yy=2,tT=1/(Sa*Yy);var nT=6*Sa;var qh=78,iT=2.6*Sa;var sT=25*Sa;var rT=30*Sa;var yn=(e)=>document.getElementById(e),Ci=(e,t)=>{let n=document.createElement("div");return n.className=e,t?.append(n),n},Ii=(e,t)=>{if(e.textContent!==t)e.textContent=t},yp=(e)=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,"0")}`;function Mp(e){if(e<=1)return[1,1];if(e===2)return[2,1];if(e<=4)return[2,2];if(e<=6)return[3,2];if(e<=9)return[3,3];return[4,3]}class Yh{constructor(){this.views=[],this.signature=""}layout(e,t,n){let i=e.map((s)=>`${s.mode}:${s.id}`).join()+t+n;if(i===this.signature)return;this.signature=i,yn("views").replaceChildren(),this.views=e.map((s,r)=>{let a=Ci(`view${e.length>1?" split":""}${s.mode==="chase"?"":" cam"}`,yn("views"));if(Object.assign(a.style,{left:`${r%t/t*100}%`,top:`${Math.floor(r/t)/n*100}%`,width:`${100/t}%`,height:`${100/n}%`}),a.style.setProperty("--w",`${1/t}vw`),a.style.setProperty("--h",`${1/n}vh`),s.mode!=="chase"){if(s.mode!=="board")return{};let c=e.filter((u)=>u.mode==="board"),h=c[0]===s,d={};if(a.classList.add("board"),h)a.append(d.mini=Object.assign(document.createElement("canvas"),{className:"big",width:360,height:360}));if(c.length===1||!h)d.rows=a.appendChild(document.createElement("ol"));return d}let o={box:a,note:Ci("note",a),who:Ci("who",a),lap:Ci("lap",a),place:Ci("place",a),speed:Ci("speed",a),mod:Ci("module",a)};o.cells=Ci("cells",o.mod);for(let c=0;c<5;c++)o.cells.append(document.createElement("b"));o.slot=Ci("slot",o.mod),o.mini=Object.assign(document.createElement("canvas"),{className:"mini",width:e.length>2?180:360,height:e.length>2?180:360}),a.append(o.mini);let l=document.createElement("i");return o.whoText=document.createElement("span"),o.who.append(l,o.whoText),o.swatch=l,o.lapText=document.createTextNode(""),o.lapTime=document.createElement("small"),o.lap.append(o.lapText,o.lapTime),o.placeText=document.createTextNode(""),o.placeOf=document.createElement("small"),o.place.append(o.placeText,o.placeOf),o})}update(e,t,n,i){let s=this.views[e];if(!s?.box||!t)return;Ii(s.whoText,t.name),s.swatch.style.background=t.color;let r=`${t.place}.`;if(s.placeText.data!==r)s.placeText.data=r;Ii(s.placeOf,`/ ${n.karts.length}`),s.place.style.color=["#ffd166","#e6ecff","#ffb08a"][t.place-1]??"#fff";let a=t.fin===null?`Runde ${t.lap}/${n.laps}`:"ZIEL!";if(s.lapText.data!==a)s.lapText.data=a;Ii(s.lapTime,yp(t.fin??n.time));let o=`${Math.round(Math.abs(t.v)*4.2)} km/h`;if(Ii(s.speed,o),[...s.cells.children].forEach((l,c)=>l.classList.toggle("on",c<t.sparks||Boolean(t.item))),s.item!==t.item)s.item=t.item,s.slot.innerHTML=t.item?_p[t.item]:"",s.slot.classList.toggle("full",Boolean(t.item));if(i&&!s.note.classList.contains("show"))this.note(e,"Falsche Richtung!","#ff5c7a")}note(e,t,n="#ffd166"){let i=this.views[e]?.note;if(!i)return;i.textContent=t,i.style.color=n,i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),i.onanimationend=()=>i.classList.remove("show")}center(e){let t=document.createElement("span");t.textContent=e,yn("center").replaceChildren(t),t.onanimationend=()=>t.remove()}setTrack(e){let[i,s,r,a]=[Math.min(...e.x),Math.max(...e.x),Math.min(...e.z),Math.max(...e.z)],o=308/Math.max(s-i,a-r);this.proj=(d,u)=>[180-(d-(i+s)/2)*o,180-(u-(r+a)/2)*o],this.trackMap=Object.assign(document.createElement("canvas"),{width:360,height:360});let l=this.trackMap.getContext("2d");l.beginPath(),e.x.forEach((d,u)=>l.lineTo(...this.proj(d,e.z[u]))),l.closePath(),l.lineJoin="round",l.lineWidth=17,l.strokeStyle="#0c0a1ad0",l.stroke(),l.lineWidth=8,l.strokeStyle="#ffffffcc",l.stroke();let[c,h]=this.proj(e.x[0],e.z[0]);l.fillStyle="#ff7a3d",l.fillRect(c-12,h-3,24,6)}map(e){let t=this.views.filter((i)=>i.mini);if(!t.length)return;let n=(this.mapSource??=Object.assign(document.createElement("canvas"),{width:360,height:360})).getContext("2d");n.clearRect(0,0,360,360),n.drawImage(this.trackMap,0,0);for(let i of[...e].sort((s,r)=>Number(r.bot)-Number(s.bot))){let[s,r]=this.proj(i.x,i.z);n.beginPath(),n.arc(s,r,i.bot?8:12,0,7),n.fillStyle=i.color,n.fill(),n.lineWidth=3,n.strokeStyle=i.bot?"#0c0a1a":"#fff",n.stroke()}for(let i of t){let s=i.mini.getContext("2d");s.clearRect(0,0,i.mini.width,i.mini.width),s.drawImage(this.mapSource,0,0,i.mini.width,i.mini.width)}}board(e){for(let{rows:t}of this.views){if(!t)continue;let n=[...e].sort((i,s)=>i.place-s.place);while(t.children.length<n.length)t.append(document.createElement("li"));while(t.children.length>n.length)t.lastChild.remove();n.forEach((i,s)=>{let r=t.children[s];if(Ii(r,`${i.place}. ${i.name}`),r.dataset.c!==i.color)r.dataset.c=i.color,r.style.borderColor=i.color;if(r.classList.contains("me")===i.bot)r.classList.toggle("me",!i.bot)})}}panels(e,t,n){let i=e.phase==="lobby",s=e.phase==="finished",r=e.karts.filter((o)=>!o.bot);yn("lobby").hidden=!i,yn("result").hidden=!s,yn("join").hidden=!i&&!s,document.body.classList.toggle("race",!i&&!s);let a=JSON.stringify([e.phase,e.track,e.bots,e.round,e.karts.map((o)=>[o.id,o.name,o.color,s&&o.points,s&&o.fin])]);if(a===this.panelSig)return;if(this.panelSig=a,i)yn("tracks").replaceChildren(...t.map((o,l)=>{let c=document.createElement("button");return c.type="button",c.textContent=o.name,c.className=l===e.track?"on":"",c.onclick=()=>n({type:"track",index:l}),c})),Ii(yn("bots"),`Bots: ${Xh[e.bots]}`),yn("bots").onclick=()=>n({type:"bots",level:(e.bots+1)%Xh.length}),yn("players").replaceChildren(...r.map((o)=>{let l=document.createElement("li");return l.textContent=o.name,l.style.borderColor=o.color,l})),yn("start").disabled=!r.length,Ii(yn("start"),r.length?"START":"QR-Code mit dem Handy scannen");if(s){let o=[...e.karts].sort((l,c)=>l.place-c.place);Ii(yn("resultTitle"),`${o[0].name} gewinnt!`),Ii(yn("next"),`WEITER: ${t[(e.track+1)%t.length].name}`),yn("resultRows").replaceChildren(...o.map((l)=>{let c=document.createElement("tr");c.className=l.bot?"":"me";let h=[`${l.place}.`,l.name,l.fin===null?"–":yp(l.fin),String(l.points)].map((u)=>{let g=document.createElement("td");return g.textContent=u,g}),d=document.createElement("i");return d.style.background=l.color,h[1].prepend(d),c.append(...h),c}))}}}var $i=512,tl=32;function Zy(){let e=4711,t=new Float32Array(65536).map(()=>((e=e*16807%2147483647)-1)/2147483646),n=(r,a,o,l)=>{let c=Math.floor(r),h=Math.floor(a),d=r-c,u=a-h;d=d*d*(3-2*d),u=u*u*(3-2*u);let g=(m,f)=>t[f%o*251+m%o+l&65535],p=g(c,h)+(g(c+1,h)-g(c,h))*d,_=g(c,h+1)+(g(c+1,h+1)-g(c,h+1))*d;return p+(_-p)*u},i=new Uint8Array($i*$i*4);for(let r=0,a=0;r<$i;r++)for(let o=0;o<$i;o++,a+=4){let l=o/$i*tl,c=r/$i*tl,h=[1,2,4,8].map((d,u)=>n(l*d,c*d,tl*d,u*7919));i[a]=h[0]*255,i[a+1]=(h[0]*0.5+h[1]*0.25+h[2]*0.125+h[3]*0.0625+0.03)*255,i[a+2]=(h[0]*0.5+h[1]*0.3+h[2]*0.2)*255,i[a+3]=255}let s=new lr(i,$i,$i,Kn);return s.wrapS=s.wrapT=mo,s.magFilter=Tn,s.minFilter=Gi,s.generateMipmaps=!0,s.needsUpdate=!0,s}var Ts={value:Zy()},il=`uniform sampler2D grain; vec3 grainAt(vec2 p){ return texture2D(grain, p / ${tl}.).rgb; }`,Zh=new WeakMap,nl=new WeakMap;function $y(e){let t=e.clearcoat>0||e.metalness>=0.6,n={color:e.color.clone().multiplyScalar(1-e.metalness*0.45),emissive:e.emissive,emissiveIntensity:e.emissiveIntensity,map:e.map,vertexColors:e.vertexColors,flatShading:e.flatShading,side:e.side,transparent:e.transparent,opacity:e.opacity,depthWrite:e.depthWrite,blending:e.blending,fog:e.fog},i=t?new Bo({...n,specular:"#8a8a8a",shininess:60}):new zo(n);if(Object.hasOwn(e,"onBeforeCompile"))i.onBeforeCompile=e.onBeforeCompile,i.defines={LITE:1};return i}function ba(e,t){e.traverse((n)=>{let i=n.material;if(!i)return;if(t&&i.isMeshStandardMaterial){let s=Zh.get(i);if(!s)Zh.set(i,s=$y(i)),nl.set(s,i);n.material=s}else if(!t&&nl.has(i))n.material=nl.get(i);else if(i.isShaderMaterial&&i.uniforms.grain&&Boolean(i.defines.LITE)!==t){if(t)i.defines.LITE=1;else delete i.defines.LITE;i.needsUpdate=!0}})}function Sp(e){for(let t of[e,Zh.get(e),nl.get(e)])t?.map?.dispose(),t?.dispose()}var Ea=new L;function kn(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ea.copy(t),Ea[i]=0,Ea.normalize();let c=0.5*a/(a+o),h=1-Ea.angleTo(e)/l;if(Math.sign(Ea[n])===1)return h*c;else return o/(a+o)+c+c*(1-h)}class xr extends je{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new L,l=new L,c=new L(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,p=new L,_=0.5/r;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*s,h[m+1]=c.y*Math.sign(o.y)+l.y*s,h[m+2]=c.z*Math.sign(o.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:p.set(1,0,0),u[f+0]=kn(p,l,"z","y",s,n),u[f+1]=1-kn(p,l,"y","z",s,t);break;case 1:p.set(-1,0,0),u[f+0]=1-kn(p,l,"z","y",s,n),u[f+1]=1-kn(p,l,"y","z",s,t);break;case 2:p.set(0,1,0),u[f+0]=1-kn(p,l,"x","z",s,e),u[f+1]=kn(p,l,"z","x",s,n);break;case 3:p.set(0,-1,0),u[f+0]=1-kn(p,l,"x","z",s,e),u[f+1]=1-kn(p,l,"z","x",s,n);break;case 4:p.set(0,0,1),u[f+0]=1-kn(p,l,"x","y",s,e),u[f+1]=1-kn(p,l,"y","x",s,t);break;case 5:p.set(0,0,-1),u[f+0]=kn(p,l,"x","y",s,e),u[f+1]=1-kn(p,l,"y","x",s,t);break}}static fromJSON(e){return new xr(e.width,e.height,e.depth,e.segments,e.radius)}}function Lt(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new gt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let d=e[h],u=0,g=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;if(r[p]===void 0)r[p]=[];r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==e[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;if(a[p]===void 0)a[p]=[];a[p].push(d.morphAttributes[p]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(n)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(n){let h=0,d=[];for(let u=0;u<e.length;++u){let g=e[u].index;for(let p=0;p<g.count;++p)d.push(g.getX(p)+h);h+=e[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=bp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let g=[];for(let _=0;_<a[h].length;++_)g.push(a[h][_][u]);let p=bp(g);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function bp(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0)t=h.array.constructor;if(t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?On:h.gpuType;if(s===-1)s=d;if(s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new Ut(a,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let d=l/n;for(let u=0,g=h.count;u<g;u++)for(let p=0;p<n;p++){let _=h.getComponent(u,p);o.setComponent(u+d,p,_)}}else a.set(h.array,l);l+=h.count*n}if(s!==void 0)o.gpuType=s;return o}var Jy=new Float64Array(1),pT=new Int32Array(Jy.buffer);function Tp(e,t=3.4,n=26){let i=[],s=[];for(let[a,o,l,c]of e)for(let h=0;h<n;h++){let d=h/n*Math.PI*2,u=Math.cos(d),g=Math.sin(d),p=(_)=>Math.sign(_)*Math.abs(_)**(2/t);i.push(p(u)*o,(l+c)/2+p(g)*(c-l)/2,a)}for(let a=0;a<e.length-1;a++)for(let o=0;o<n;o++){let l=a*n+o,c=a*n+(o+1)%n;s.push(l,c,l+n,c,c+n,l+n)}for(let[a,o]of[[0,!0],[e.length-1,!1]]){let[l,,c,h]=e[a],d=i.length/3;i.push(0,(c+h)/2,l);for(let u=0;u<n;u++){let g=a*n+u,p=a*n+(u+1)%n;s.push(...o?[d,p,g]:[d,g,p])}}let r=new gt;return r.setAttribute("position",new Be(i,3)),r.setIndex(s),r.computeVertexNormals(),r}var Ky=Tp([[-2.2,0.72,0.42,0.8],[-2.08,0.9,0.3,0.93],[-1.4,1,0.24,0.96],[-0.6,0.93,0.2,0.84],[0.3,0.9,0.2,0.8],[1,0.97,0.21,0.83],[1.6,0.95,0.23,0.72],[2.1,0.8,0.27,0.56],[2.34,0.55,0.32,0.46]]),Ep=Tp([[-1.95,0.08,0.8,0.86],[-1.5,0.22,0.78,1.06],[-1.05,0.27,0.76,1.22],[-0.92,0.22,0.78,1.16]],2.2,14),Qy=new At(1,18,12).scale(0.24,0.42,0.66),jy=new qe(0.4,0.4,0.3,26).rotateZ(Math.PI/2),eM=new qe(0.27,0.24,0.32,20).rotateZ(Math.PI/2),tM=new je(0.34,0.5,0.055),nM=new qe(0.98,1.08,0.46,24,1,!0,-0.72,1.44).translate(0,0,-0.86);function wp(e,{paint:t,DARK:n,CHROME:i,lit:s,std:r,glow:a,mesh:o,bake:l}){let c=r("#15161a",{roughness:0.9});e.add(o(Ky,t),o(Ep,t,-0.42),o(Ep,t,0.42)),e.add(o(new qe(0.68,0.6,0.16,24).scale(1,1,0.92),n,0,0.8,-0.28));for(let d of[-1,1]){for(let u of[1.38,-1.4])e.add(o(Qy,t,d*0.88,0.52,u));e.add(o(new je(0.07,0.24,0.1),a("#fff3d0",2.6),d*0.68,0.5,2.18)),e.add(o(new je(0.62,0.035,0.42),n,d*0.55,0.2,2.2)),e.add(o(new je(0.07,0.3,0.08),a("#ff2436",2.2),d*0.74,0.66,-2.16)),e.add(o(new je(0.05,0.3,0.3),n,d*0.6,1.02,-1.98),o(new je(0.1,0.12,0.16),t,d*1.05,0.98,0.42)),e.add(o(new qe(0.095,0.095,0.2,14).rotateX(Math.PI/2),i,d*0.3,0.4,-2.2)),e.add(o(new je(0.05,0.05,1.5),s,d*0.93,0.32,0))}e.add(o(new je(1.72,0.045,0.36),n,0,1.18,-2.02),o(new je(0.9,0.16,0.05),n,0,0.37,2.33)),e.add(o(new je(1.2,0.2,0.08),n,0,0.42,-2.18)),l(e);let h=o(nM,new Pn({color:"#cfe8f2",roughness:0.05,transparent:!0,opacity:0.3,clearcoat:1,side:_t,depthWrite:!1}),0,1,0.42);return h.rotation.x=-0.42,e.add(h),[[-1,1.38],[1,1.38],[-1,-1.4],[1,-1.4]].map(([d,u])=>{let g=new It,p=new It;p.add(o(jy,c),o(eM,n));for(let _=0;_<3;_++){let m=o(tM,i);m.rotation.x=_*Math.PI/3,p.add(m)}return l(p),g.add(p),g.position.set(d*0.95,0.4,u),e.add(g),{steer:g,spin:p,front:u>0}})}var Ln=(e,t,n)=>new je(e,t,n),iM=(()=>{let e=Ln(0.92,0.72,2,1,1,1),t=e.attributes.position;for(let n=0;n<t.count;n++)if(t.getZ(n)>0){if(t.setX(n,t.getX(n)*0.82),t.getY(n)>0)t.setY(n,0.24)}return e.computeVertexNormals(),e})(),sM=new qe(1.02,1.02,0.52,14,1,!1,-0.35,Math.PI+0.1).rotateZ(Math.PI/2);function rM(e,t,n,i,s,r,a){let o=new It;o.add(r(new qe(e*0.93,e*0.93,t,20).rotateZ(Math.PI/2),i)),o.add(r(new qe(e*0.55,e*0.55,t+0.04,14).rotateZ(Math.PI/2),s)),o.add(r(new qe(e*0.2,e*0.2,t+0.1,8).rotateZ(Math.PI/2),n));for(let l=0;l<12;l++)for(let c of[-1,1]){let h=r(Ln(t*0.52,0.09,0.13),i),d=(l+(c>0?0.5:0))/12*Math.PI*2;h.position.set(c*t*0.24,Math.cos(d)*e*0.95,Math.sin(d)*e*0.95),h.rotation.x=d,o.add(h)}return a(o),o}function Ap(e,{paint:t,DARK:n,CHROME:i,lit:s,std:r,glow:a,mesh:o,bake:l}){let c=r("#1b1a19",{roughness:0.95}),h=r("#f2c230",{roughness:0.6});e.add(o(iM,t,0,1,1.1),o(Ln(0.7,0.4,3.4),n,0,0.58,0.3),o(Ln(1.25,0.16,1.3),n,0,0.82,-0.6)),e.add(o(Ln(0.62,0.42,0.06),n,0,0.9,2.1),o(Ln(0.5,0.05,1.7),s,0,1.33,0.75)),e.add(o(Ln(0.72,0.6,0.14),n,0,1.25,-0.98),o(new on(0.26,0.04,6,16).rotateX(1.1),n,0,1.42,0.12));for(let d of[-1,1])e.add(o(Ln(0.09,1.35,0.09),i,d*0.62,1.55,-1.25)),e.add(o(sM,t,d*1,0.86,-0.95)),e.add(o(new At(0.12,10,8),a("#fff3d0",2.6),d*0.24,1.02,2.12)),e.add(o(Ln(0.16,0.16,0.06),a("#ff2436",2.2),d*0.74,1.12,-2));return e.add(o(Ln(1.33,0.09,0.09),i,0,2.22,-1.25),o(Ln(1.9,0.1,0.12),n,0,0.5,1.4)),e.add(o(new qe(0.07,0.08,1,10),i,0.36,1.7,1.2),o(new qe(0.11,0.11,0.4,10),n,0.36,1.6,1.2)),e.add(o(Ln(0.9,0.3,0.3),n,0,0.7,-1.75),o(Ln(0.12,0.1,0.5),i,0,0.5,-2.05)),l(e),[[-1,1.4],[1,1.4],[-1,-0.95],[1,-0.95]].map(([d,u])=>{let g=u>0,p=g?0.52:0.88,_=new It,m=rM(p,g?0.32:0.5,n,c,h,o,l);return _.add(m),_.position.set(d*(g?0.88:1.02),p,u),e.add(_),{steer:_,spin:m,front:g,r:p}})}var _r=5,sl=24,Ta=In.smoothstep,rl=In.lerp,aM=(e,t)=>Math.sin(e*0.013+1.3)*Math.cos(t*0.011)*9+Math.sin(e*0.031+t*0.024)*4+Math.sin(t*0.057-e*0.043)*1.6,oM={drop:0.55,wild:(e,t,n,i)=>e+aM(n,i)*Ta(t,22,90)+Ta(t,60,230)*26,blend:[6,28]};function lM(e,t,n,i){let s=1/0,r=0,a=0,o=0;for(let f=0;f<e.x.length;f+=2){let M=(e.x[f]-t)**2+(e.z[f]-n)**2;if(M<s)s=M,r=f;let S=1/(M*M+1);a+=e.y[f]*S,o+=S}let l=Math.sqrt(s),c=e.h[r],h=t-e.x[r],d=n-e.z[r],u=h*Math.sin(c)+d*Math.cos(c),g=-h*Math.cos(c)+d*Math.sin(c),_=vt(e,r*e.step+In.clamp(u,-6,6),In.clamp(g,-e.edge-5,e.edge+5)).y-i.drop-Ta(l,e.edge+1,e.edge+8)*0.8,m=i.wild(a/o,l,t,n);return{y:rl(_,m,Ta(l,e.edge+i.blend[0],e.edge+i.blend[1])),dist:l}}function Ve(e,t,n){if(e.index)e=e.toNonIndexed();e.deleteAttribute("uv");let i=new de(t),s=e.attributes.position,r=[];for(let a=0;a<s.count;a++){let o=n?n(s.getX(a),s.getY(a),s.getZ(a)):1;r.push(i.r*o,i.g*o,i.b*o)}return e.setAttribute("color",new Be(r,3)),e}function ws(e,t=!1){let n=[Ve(new qe(0.16,0.36,5,6).translate(0,2.5,0),"#4a3728")],i=6;for(let r=0;r<6;r++){let a=r*2.4+e,o=r?1.45:0,l=5+(r*1.7+e)%3.1,c=1.55+(r*0.77+e)%0.75,h=new kt(t?c*1.12:c,t?0:1),d=h.attributes.position;for(let u=0;u<d.count;u++){let g=d.getX(u),p=d.getY(u),_=d.getZ(u),m=1+Math.sin(g*5+e)*Math.cos(_*4+p*6)*0.17;d.setXYZ(u,g*m,p*m*0.85,_*m)}n.push(Ve(h.translate(Math.sin(a)*o,l,Math.cos(a)*o),"#ffffff",(u,g)=>0.5+0.5*Ta(g,3.4,8.6)))}let s=Lt(n);return s.computeVertexNormals(),s}function Rp(e=!1){let t=[Ve(new qe(0.14,0.34,3,6).translate(0,1.5,0),"#4b382b")];for(let i=0;i<6;i+=e?2:1){let s=2.35-i*0.36,r=new Zt(s,e?4.2:2.6,e?6:9,1,e),a=r.attributes.position;for(let o=0;o<a.count;o++)if(a.getY(o)<0){let l=Math.atan2(a.getX(o),a.getZ(o)),c=0.86+0.2*Math.sin(l*4.5+i*2);a.setXYZ(o,a.getX(o)*c,a.getY(o)-0.3*c,a.getZ(o)*c)}t.push(Ve(r.translate(0,3+i*1.5,0),"#ffffff",(o,l,c)=>0.45+0.55*Math.min(1,Math.hypot(o,c)/s)))}let n=Lt(t);return n.computeVertexNormals(),n}function $h(){let e=[],t=[];for(let i=0;i<6;i++){let s=i*1.05,a=Math.sin(s*3)*0.22,o=Math.cos(s*2)*0.22,l=Math.cos(s)*0.07,c=Math.sin(s)*0.07,h=0.55+i%3*0.2;e.push(a-l,0,o-c,a+l,0,o+c,a+Math.sin(s)*0.28,h,o+Math.cos(s)*0.28),t.push(0.45,0.45,0.45,0.45,0.45,0.45,1.15,1.15,1.15)}let n=new gt;return n.setAttribute("position",new Be(e,3)),n.setAttribute("normal",new Be(e.map((i,s)=>s%3===1?1:0),3)),n.setAttribute("color",new Be(t,3)),n}function cM(){let e=[],t=(i,s,r,a,o)=>e.push(Ve(new qe(0.24,0.24,i,7).rotateZ(Math.PI/2).rotateY(o?Math.PI/2:0).translate(s,r,a),"#8a5a3a"));for(let i=0;i<7;i++){let s=0.25+i*0.45;t(7.4,0,s,2.6),t(7.4,0,s,-2.6),t(5.8,3.4,s+0.22,0,1),t(5.8,-3.4,s+0.22,0,1)}let n=new qe(3.1,3.1,6.7,3,1).rotateX(Math.PI/2).rotateY(Math.PI/2).scale(1,0.62,1).translate(0,4.15,0);e.push(Ve(n,"#7a4e34"));for(let i of[-1,1])e.push(Ve(new je(8.6,0.22,4.5).rotateX(i*0.72).translate(0,4.75,i*1.65),"#4c5a4a"));return e.push(Ve(new je(0.9,3,0.9).translate(2,5.9,-0.9),"#77706c")),e.push(Ve(new je(1.3,2.3,0.2).translate(-1.4,1.2,2.85),"#3f2a1e")),Lt(e)}function vr({scene:e,track:t,bounds:n,clock:i,shape:s,color:r,roughness:a=1}){let[o,l,c,h]=n,u=o-240,g=c-240,p=Math.ceil((l-o+480)/_r),_=Math.ceil((h-c+480)/_r),m=new Float32Array((p+1)*(_+1)),f=new Float32Array(m.length),M=new Float32Array(m.length*3),S=[];for(let x=0;x<=_;x++)for(let v=0;v<=p;v++){let A=x*(p+1)+v,F=u+v*_r,C=g+x*_r,z=lM(t,F,C,s);if(m[A]=z.y,f[A]=z.dist,M.set([F,z.y,C],A*3),v<p&&x<_)S.push(A,A+p+1,A+1,A+1,A+p+1,A+p+2)}let y=new gt;y.setAttribute("position",new Ut(M,3)),y.setIndex(S),y.computeVertexNormals();let b=new ht({color:"#ffffff",roughness:a});b.onBeforeCompile=(x)=>{Object.assign(x.uniforms,{grain:Ts,time:i}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW, vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position; vUp = normal;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vW, vUp; uniform float time;
      float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      #ifdef LITE
      ${il}
      float n2(vec2 p){ return grainAt(p).r; }
      float f2(vec2 p){ return grainAt(p).b; }
      #else
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
      float f2(vec2 p){ return n2(p) * .5 + n2(p * 2.1 + 7.) * .3 + n2(p * 4.7 + 3.) * .2; }
      #endif`).replace("#include <color_fragment>",`${r}
        diffuseColor.rgb = c;`)};for(let x=0;x<_;x+=sl)for(let v=0;v<p;v+=sl){let A=new gt,F=[],C=new Qn,z=new L;for(let I of["position","normal"])A.setAttribute(I,y.attributes[I]);for(let I=x;I<Math.min(_,x+sl);I++)for(let k=v;k<Math.min(p,v+sl);k++){let W=(I*p+k)*6;for(let H=W;H<W+6;H++)F.push(S[H]),C.expandByPoint(z.fromArray(M,S[H]*3))}A.setIndex(F),A.boundingSphere=C.getBoundingSphere(new hi);let P=new it(A,b);P.receiveShadow=!0,P.userData.land=!0,P.renderOrder=5,e.add(P)}return(x,v)=>{let A=(x-u)/_r,F=(v-g)/_r,C=Math.floor(A),z=Math.floor(F);if(C<0||z<0||C>=p||z>=_)return null;let P=z*(p+1)+C,I=A-C,k=F-z;return{y:rl(rl(m[P],m[P+1],I),rl(m[P+p+1],m[P+p+2],I),k),dist:f[P]}}}function Cp({scene:e,track:t,rnd:n,clock:i,shadows:s,scatter:r,bounds:a,updates:o,theme:l}){let[c,h,d,u]=a,g=vr({scene:e,track:t,bounds:a,clock:i,shape:oM,color:`
        vec2 q = vW.xz; float patch1 = f2(q * .06), fine = f2(q * 1.3);
        vec3 grass = mix(vec3(.10, .15, .035), vec3(.24, .25, .06), fine);
        vec3 litter = mix(vec3(.26, .10, .025), vec3(.50, .25, .05), f2(q * 2.3 + 5.));
        vec3 c = mix(grass, litter, smoothstep(.42, .62, patch1 + (fine - .5) * .3));
        vec2 cell = floor(q * 3.2); float leaf = step(.86, h2(cell)) * smoothstep(.42, .3, length(fract(q * 3.2) - .5)) * smoothstep(.5, .1, fwidth(q.x) * 3.);
        c = mix(c, mix(vec3(.75, .22, .03), vec3(.85, .55, .08), h2(cell + 3.)), leaf * .85);`}),p=(C)=>[c-C+n()*(h-c+C*2),d-C+n()*(u-d+C*2)],_=[],m=[];for(let C=0;C<500&&_.length<6;C++){let[z,P]=p(10),I=g(z,P);if(I.dist<t.edge+13||I.dist>t.edge+26||_.some((H)=>Math.hypot(H.x-z,H.z-P)<90))continue;let k=t.x.map((H,G)=>[(H-z)**2+(t.z[G]-P)**2,G]).sort((H,G)=>H[0]-G[0])[0][1],W=Math.atan2(t.x[k]-z,t.z[k]-P);_.push({x:z,y:I.y-0.5,z:P,r:W,s:1.15}),m.push({x:z+Math.sin(W)*3.3+Math.cos(W)*1.5,y:I.y+1.7,z:P+Math.cos(W)*3.3-Math.sin(W)*1.5,r:W})}let f=new ht({vertexColors:!0,roughness:0.9,flatShading:!0});r(e,cM(),f,_,s),r(e,new je(1.4,1,0.1),new Ft({color:new de("#ffc36b").multiplyScalar(1.8)}),m,!1);let M=[],S=[],y=[],b=[],w=[],x=["#d9541e","#e8962a","#c23b1c","#e6b93a","#a9842b","#7f8a35"],v=["#2f5a38","#274c33","#3d6637"],A=(C)=>C[Math.floor(n()*C.length)];for(let C=0;C<14000&&M.length+S.length+y.length<1500;C++){let[z,P]=p(170),I=g(z,P);if(!I||I.dist<t.edge+4.5)continue;if(I.dist>48&&n()<0.86)continue;if(_.some((H)=>Math.hypot(H.x-z,H.z-P)<10))continue;let k=Math.sin(z*0.021)+Math.cos(P*0.027),W={x:z,y:I.y-0.25,z:P,r:n()*6.28};if(k+n()*1.4>0.95)M.push({...W,s:1.25+n()*1.1,c:A(v)});else(n()<0.5?S:y).push({...W,s:1.05+n()*0.9,c:A(x)})}let F=new ht({vertexColors:!0,roughness:0.9,flatShading:!0});r(e,Rp(),F,M,s,1/0,Rp(!0)),r(e,ws(0.4),F,S,s,1/0,ws(0.4,!0)),r(e,ws(2.1),F,y,s,1/0,ws(2.1,!0));for(let C=0;C<t.length;C+=0.55){let z=n()<0.5?-1:1,P=vt(t,C,z*(t.edge+1+n()*n()*13)),I=g(P.x,P.z);if(I.dist<t.edge+0.7)continue;if(w.push({x:P.x,y:I.y-0.05,z:P.z,r:n()*6,s:0.8+n()*1.1,c:A(["#7d8a34","#a89a3f","#5f7a35","#b9873a"])}),n()<0.035&&I.dist>t.edge+2.5)b.push({x:P.x,y:I.y,z:P.z,r:n()*6,s:0.5+n()*1.2})}r(e,$h(),new ht({vertexColors:!0,roughness:1,side:_t}),w,!1,140),r(e,new Bn(1,0).scale(1,0.65,0.8),new ht({color:"#7d7f78",roughness:0.95,flatShading:!0}),b,s,260),Jh({scene:e,track:t,rnd:n,clock:i,theme:l})}function Jh({scene:e,track:t,rnd:n,clock:i,theme:s}){let r=[],a=new L(...s.sun).normalize();for(let u=20;u<t.length;u+=34){let g=n()<0.5?-1:1,p=vt(t,u+n()*20,g*(t.edge+3+n()*9));r.push({x:p.x,y:p.y,z:p.z,w:1.6+n()*2.4})}let o=new en(new gn(1,30).translate(0,13,0),new St({transparent:!0,depthWrite:!1,blending:an,side:_t,uniforms:{time:i,c:{value:new de(s.sunColor)}},vertexShader:"varying vec2 v; varying float d; void main(){ v = uv; vec4 m = modelViewMatrix * instanceMatrix * vec4(position, 1.); d = -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 v; varying float d; uniform float time; uniform vec3 c;
      void main(){ float x = 1. - abs(v.x * 2. - 1.); gl_FragColor = vec4(c * x * x * smoothstep(0., .3, v.y) * smoothstep(1., .55, v.y) * .16 * (.8 + .2 * sin(time * .7 + v.x * 9.)) * smoothstep(4., 22., d) * smoothstep(150., 60., d), 1.); }`}),r.length),l=new Et,c=new L(0,1,0),h=new mn().setFromUnitVectors(c,new L(a.x,Math.max(0.9,a.y),a.z).normalize()),d=new mn().setFromAxisAngle(c,Math.atan2(a.x,a.z)+Math.PI/2);r.forEach((u,g)=>{l.position.set(u.x,u.y-1,u.z),l.quaternion.copy(h).multiply(d),l.scale.set(u.w,1,1),l.updateMatrix(),o.setMatrixAt(g,l.matrix)}),e.add(o)}function As(e,{count:t,colors:n,size:i,fall:s,sway:r,round:a=!1}){let o=new Float32Array(t*3),l=new Float32Array(t*3),c=new de;for(let u=0;u<t;u++)o.set([Math.random()*70,Math.random()*30,Math.random()*70],u*3),c.set(n[u%n.length]),l.set([c.r,c.g,c.b],u*3);let h=new gt;h.setAttribute("position",new Ut(o,3)),h.setAttribute("aColor",new Ut(l,3));let d=new cr(h,new St({transparent:!0,depthWrite:!1,uniforms:{time:e,scale:{value:600},size:{value:i},fall:{value:s},sway:{value:r}},vertexShader:`attribute vec3 aColor; varying vec3 vC; varying float vA, vR; uniform float time, scale, size, fall, sway;
      void main(){ vec3 b = vec3(70., 30., 70.), q = position; float k = position.x * 7. + position.z; q.y -= time * fall * (.7 + .3 * sin(k)); q.xz += sway * vec2(sin(time * .9 + k), cos(time * .7 + k * 1.3));
        q = mod(q - cameraPosition + b * .5, b) - b * .5 + cameraPosition; vec4 m = viewMatrix * vec4(q, 1.); vC = aColor; vR = time * 2.5 + k; vA = smoothstep(35., 22., -m.z) * smoothstep(1.5, 4., -m.z);
        gl_Position = projectionMatrix * m; gl_PointSize = size * scale / max(-m.z, 1.); }`,fragmentShader:a?"varying vec3 vC; varying float vA; void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard; gl_FragColor = vec4(vC, vA * (.25 + .75 * smoothstep(.55, .95, r) + smoothstep(.3, .0, length(gl_PointCoord - vec2(.35)))));  }":"varying vec3 vC; varying float vA, vR; void main(){ vec2 p = gl_PointCoord - .5; p = mat2(cos(vR), -sin(vR), sin(vR), cos(vR)) * p; p.y *= 1.4 + sin(vR * 1.3) * .7; if (length(p) > .42) discard; gl_FragColor = vec4(vC, vA); }"}));return d.frustumCulled=!1,d}var yr=Math.PI*2,Ip=In.smoothstep,hM={drop:0.45,blend:[8,34],wild:(e,t,n,i)=>e+(Math.sin(n*0.016+0.6)*Math.cos(i*0.014)*5+Math.sin(n*0.034-i*0.027)*1.6)*Ip(t,20,90)+Ip(t,110,240)*24},ti=[58,74],Mr=Math.cos(0.32),Sr=Math.sin(0.32),jh=0,uM=1,dM=2,fM=4;function Kh(e,t){let n=Math.floor((e*Mr+t*Sr)/ti[0]),i=Math.floor((t*Mr-e*Sr)/ti[1]),s=((n*2+i*3)%6+6)%6;return s===3?jh:s}function al(e,t,n,i){if(e.index)e=e.toNonIndexed();e.deleteAttribute("uv");let s=e.attributes.position,r=[],a=new de(t),o=new de(n);for(let l=0;l<s.count;l+=3){let[c,h,d]=[s.getX,s.getY,s.getZ].map((g)=>(g.call(s,l)+g.call(s,l+1)+g.call(s,l+2))/3),u=i(c,h,d)?o:a;for(let g=0;g<3;g++)r.push(u.r,u.g,u.b)}return e.setAttribute("color",new Be(r,3)),e}var Ot=(e,t,n,i,s,r,a)=>Ve(new je(e,t,n).translate(i,s,r),a),Dn=(e,t,n,i,s,r,a,o)=>new kt(e,t).scale(n,i,s).translate(r,a,o),Ji=(e)=>{let t=Lt(e);return t.computeVertexNormals(),t};function Pp(e,t,n,i=!1){let s=(l,c,h)=>Math.sin(l*2.6+1.1)*Math.cos(h*2.3+(l>0?0.6:2.4))+Math.sin(c*3+h*1.7)*0.45>0.02,r=n?0.62:2,a=n?1.95:1.8,o=[al(Dn(1,i?1:2,0.66,0.66,1.3,0,1.45,0),e,t,s),al(new qe(0.27,0.42,1,i?5:8).rotateX(n?2.25:0.85).translate(0,n?1.1:1.78,1.32),e,t,()=>!0),Ve(Dn(0.36,i?0:1,0.85,0.9,1.25,0,r,a),t),Ve(Dn(0.25,i?0:1,1,0.8,0.9,0,r-0.12,a+0.4),"#e8a99a")];for(let l of[-1,1])for(let c of[-0.8,0.8])o.push(Ot(0.24,1.3,0.26,l*0.36,0.67,c,e),Ot(0.26,0.16,0.28,l*0.36,0.08,c,"#2b2522"));if(!i){o.push(Ve(Dn(0.3,1,1,0.8,1.1,0,0.85,-0.55),"#eeb0a4"),Ot(0.07,1,0.07,0,1.15,-1.24,e),Ot(0.15,0.28,0.15,0,0.6,-1.24,t));for(let l of[-1,1])o.push(Ve(Dn(0.17,0,1.5,0.55,0.8,l*0.44,r+0.14,a-0.12),t)),o.push(Ve(new Zt(0.07,0.34,5).rotateZ(-l*0.5).translate(l*0.22,r+0.42,a-0.1),"#efe6cf")),o.push(Ot(0.08,0.11,0.08,l*0.24,r+0.12,a+0.3,"#ffffff"),Ot(0.06,0.07,0.05,l*0.255,r+0.12,a+0.35,"#0b0908"));o.push(Ve(new qe(0.09,0.15,0.22,6).translate(0,n?0.72:1.55,n?1.62:1.56),"#e0a92e"))}return Ji(o)}function Lp(e=!1){let t=[Ve(Dn(0.62,e?0:1,1,0.9,1.3,0,0.95,0),"#f1ebdd"),Ve(Dn(0.27,e?0:1,0.8,1,1.2,0,1.2,0.9),"#2c2626")];if(!e){for(let n=0;n<9;n++){let i=n*2.4;t.push(Ve(Dn(0.3,0,1,1,1,Math.sin(i)*0.42,1.1+Math.cos(n*1.7)*0.28,-0.6+n*0.15),n%2?"#fffaf0":"#e4dccb"))}t.push(Ve(Dn(0.24,0,1,0.7,1,0,1.46,0.78),"#fffaf0"));for(let n of[-1,1])t.push(Ve(Dn(0.12,0,1.7,0.5,0.8,n*0.32,1.26,0.8),"#2c2626"))}for(let n of[-1,1])for(let i of[-0.45,0.45])t.push(Ot(0.13,0.75,0.13,n*0.3,0.375,i,"#2c2626"));return Ji(t)}function pM(){let e=[Ve(Dn(0.6,1,0.85,0.8,1.35,0,0.78,0),"#eea1a0"),Ve(Dn(0.38,1,1,0.95,1,0,0.92,0.85),"#f1aaa8"),Ve(new qe(0.17,0.19,0.2,8).rotateX(Math.PI/2).translate(0,0.86,1.25),"#d97c80"),Ve(new on(0.1,0.03,4,8).translate(0,0.95,-0.84),"#e58f90")];for(let t of[-1,1]){e.push(Ve(new Zt(0.14,0.26,4).rotateX(0.5).translate(t*0.22,1.3,0.85),"#e08a8c"),Ot(0.06,0.08,0.05,t*0.17,1.03,1.19,"#1a1010"));for(let n of[-0.45,0.45])e.push(Ot(0.17,0.66,0.17,t*0.26,0.33,n,"#d98888"))}return Ji(e)}function mM(){let i=[Ot(9,5,12,0,2.5,0,"#a8321f")],s=new Vi([[-4.5,0],[4.5,0],[3.3,2.4],[0,4.1],[-3.3,2.4]].map(([r,a])=>new ae(r,a)));i.push(Ve(new Xi(s,{depth:12,bevelEnabled:!1}).translate(0,5,-6),"#a8321f"));for(let r of[-1,1])i.push(Ve(new je(2.95,0.25,13).rotateZ(-r*1.1).translate(r*4.05,6.2,0),"#59463f")),i.push(Ve(new je(4,0.25,13).rotateZ(-r*0.475).translate(r*1.72,8.35,0),"#59463f")),i.push(Ot(0.3,3.9,0.12,r*2,1.95,6.08,"#f2ece0"),Ot(0.3,5,0.12,r*4.4,2.5,6.06,"#f2ece0")),i.push(Ve(new je(0.26,5.3,0.1).rotateZ(r*0.8).translate(0,1.95,6.07),"#f2ece0"));return i.push(Ot(4.3,0.3,0.12,0,3.9,6.08,"#f2ece0"),Ot(1.7,1.7,0.14,0,6.4,6.06,"#f2ece0"),Ot(1.3,1.3,0.16,0,6.4,6.08,"#3a2016")),i.push(Ve(new qe(2,2,11,14).translate(7.6,5.5,-2),"#c4c9cc",(r,a)=>Math.floor(a/1.1)%2?1:0.86),Ve(new At(2.05,14,6,0,yr,0,Math.PI/2).translate(7.6,11,-2),"#8f989e")),Ji(i)}function gM(){let e=[Ot(0.9,0.75,2,0,1.25,1.1,"#3f8f3a"),Ot(1.2,0.5,1.5,0,1,-0.6,"#3f8f3a"),Ot(1.35,0.12,1.4,0,2.75,-0.5,"#f2ece0"),Ot(1.15,1.1,1.2,0,2.1,-0.5,"#9fc6cf"),Ot(0.12,0.9,0.12,0.3,2,1.3,"#333333")],t=(n,i,s,r)=>e.push(Ve(new qe(n,n,i,12).rotateZ(Math.PI/2).translate(s,n,r),"#1d1b1a"),Ve(new qe(n*0.5,n*0.5,i+0.06,8).rotateZ(Math.PI/2).translate(s,n,r),"#f2c230"));for(let n of[-1,1]){t(0.95,0.45,n*0.95,-0.8),t(0.55,0.3,n*0.75,1.5);for(let i of[-3.6,-6])t(0.5,0.25,n*1.1,i)}return e.push(Ot(2.3,0.2,4.6,0,1.05,-4.8,"#7a5534"),Ot(0.12,0.12,1.4,0,0.85,-2,"#333333"),Ve(Dn(1,1,1.25,0.95,2.3,0,1.9,-4.8),"#d9b34a")),Ji(e)}function xM(){let e=[Ve(new qe(0.05,0.07,2.1,4,1,!0).translate(0,1.05,0),"#4d7a2c"),Ve(new ei(0.2,6).translate(0,2.2,0.13),"#4a2a12"),Ve(new ei(0.52,9).translate(0,2.2,0.08),"#f5b81a")];for(let t of[-1,1])e.push(Ve(new ei(0.34,4).scale(1.4,0.6,1).rotateX(-1).translate(t*0.4,0.9+t*0.2,0),"#5b8f34"));return Ji(e)}var _M=()=>Ji([0,1.05,2.1].map((e)=>Ve(new gn(1,2.4,1,1).translate(0,1.2,0).rotateY(e),"#ffffff",(t,n)=>0.4+n*0.32)).concat(Ve(new Zt(0.12,0.7,4).translate(0,2.4,0),"#e8cf7a")));function Qh(e,t){let n=new ht({vertexColors:!0,roughness:0.9,flatShading:!0});return n.onBeforeCompile=(i)=>{Object.assign(i.uniforms,{time:e,headFrom:{value:t}}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float time, headFrom;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      float ph = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z, nod = smoothstep(headFrom, headFrom + .5, position.z);
      transformed.y += nod * (sin(time * 1.3 + ph) * .1 + max(0., sin(time * .37 + ph)) * .16); transformed.x += nod * sin(time * .6 + ph * 1.3) * .14;
      if (position.z < -1.1) transformed.x += sin(time * 3. + ph) * .22 * (1. - smoothstep(.6, 1.35, position.y));`)},n}function Dp({scene:e,track:t,rnd:n,clock:i,shadows:s,scatter:r,bounds:a,updates:o}){let l=vr({scene:e,track:t,bounds:a,clock:i,shape:hM,color:`
        vec2 q = vW.xz, r = vec2(q.x * ${Mr.toFixed(6)} + q.y * ${Sr.toFixed(6)}, q.y * ${Mr.toFixed(6)} - q.x * ${Sr.toFixed(6)}) / vec2(${ti[0]}., ${ti[1]}.);
        vec2 id = floor(r), f = fract(r); float kind = mod(id.x * 2. + id.y * 3., 6.), fine = f2(q * 1.2), wide = f2(q * .07);
        vec3 meadow = mix(vec3(.10, .23, .03), vec3(.23, .37, .06), fine * .6 + wide * .4), c = meadow;
        float row = f.x * ${ti[0]}., soft = 1. - smoothstep(.15, .5, fwidth(row) / 1.6), furrow = .5 + .5 * sin(row * 3.927) * soft;
        if (kind == 1.) c = mix(vec3(.50, .33, .09), vec3(.72, .53, .19), furrow * .6 + fine * .4);
        else if (kind == 2.) c = mix(vec3(.09, .10, .03), vec3(.16, .27, .04), furrow * .6 + fine * .4);
        else if (kind == 4.) c = mix(vec3(.13, .15, .03), vec3(.42, .34, .04), furrow * .5 + fine * .4);
        else if (kind == 5.) c = mix(vec3(.15, .075, .035), vec3(.30, .165, .085), furrow * .7 + fine * .3);
        vec2 e = min(f, 1. - f) * vec2(${ti[0]}., ${ti[1]}.); c = mix(meadow * .8, c, smoothstep(1., 2.4, min(e.x, e.y) + fine));`}),c=new ht({vertexColors:!0,roughness:0.9,flatShading:!0}),h=t.edge,d=(G,D,O,K)=>G.every((te)=>Math.hypot(te.x-D,te.z-O)>K),u=(G,D,O)=>{let K=vt(t,G,(n()<0.5?-1:1)*(h+D+n()*O)),te=l(K.x,K.z);return te&&te.dist>h+D-1?{x:K.x,y:te.y,z:K.z,dist:te.dist,h:K.h}:null},g=[],p=[];for(let G=0;G<300&&g.length<6;G++){let D=u(n()*t.length,17,8);if(!D||D.dist<h+16||!d(g,D.x,D.z,120))continue;let O=t.x.map((te,q)=>[(te-D.x)**2+(t.z[q]-D.z)**2,q]).sort((te,q)=>te[0]-q[0])[0][1],K=Math.atan2(t.x[O]-D.x,t.z[O]-D.z);g.push({x:D.x,y:D.y-0.6,z:D.z,r:K});for(let te=0;te<5;te++){let q=K+1.5+n()*0.5,re=9+n()*5,fe=D.x-Math.sin(q)*re,Re=D.z-Math.cos(q)*re,Le=l(fe,Re);if(Le.dist>h+4)p.push({x:fe,y:Le.y-0.05,z:Re,r:n()*yr,s:0.95+n()*0.4})}}r(e,mM(),c,g,s),r(e,pM(),Qh(i,0.6),p,s,200);let _=[[],[],[]],m=[],f=[];for(let G=0;G<900&&f.length<26;G++){let D=u(n()*t.length,7,24);if(!D||Kh(D.x,D.z)!==jh||!d(f,D.x,D.z,34)||!d(g,D.x,D.z,26))continue;f.push(D);let O=f.length%4===0,K=[];for(let te=0;te<24&&K.length<(O?8:5);te++){let q=D.x+(n()-0.5)*24,re=D.z+(n()-0.5)*24,fe=l(q,re);if(!fe||fe.dist<h+4||Kh(q,re)!==jh||!d(K,q,re,O?2.6:4.5))continue;let Re={x:q,y:fe.y-0.06,z:re,r:n()*yr,s:O?1+n()*0.3:1.05+n()*0.3};if(K.push(Re),O)m.push(Re);else _[Math.floor(n()*3)].push(Re)}}let M=Qh(i,1);[["#f4f0e8","#1d1a1a",!0],["#f3e6d0","#9a4d22",!0],["#f4f0e8","#1d1a1a",!1]].forEach(([G,D,O],K)=>r(e,Pp(G,D,O),M,_[K],s,260,Pp(G,D,O,!0))),r(e,Lp(),Qh(i,0.7),m,s,220,Lp(!0));let S=[],y=[],b=[],w=[],x=[[],[]];for(let G=0;G<5200;G++){let D=u(n()*t.length,3,30);if(!D||!d(g,D.x,D.z,15))continue;let O=Kh(D.x,D.z),K={x:D.x,y:D.y-0.05,z:D.z};if(O===fM&&S.length<420)S.push({...K,r:0.6+(n()-0.5)*0.7,s:0.9+n()*0.4});else if(O===dM&&y.length<620)y.push({...K,r:n()*3,s:0.85+n()*0.35,c:n()<0.5?"#7fae3c":"#94bd48"});else if(O===uM&&b.length<70&&D.dist>h+5&&d(b,D.x,D.z,7))b.push({...K,y:K.y+1.15,r:n()*yr})}for(let G=0;G<t.length;G+=1.1){let D=u(G,1,5);if(D)w.push({x:D.x,y:D.y-0.05,z:D.z,r:n()*6,s:0.8+n(),c:["#8fb54a","#a8bd55","#6f9a3a"][Math.floor(n()*3)]})}let[v,A,F,C]=a;for(let G=0;G<3000&&x[0].length+x[1].length<260;G++){let D=v-150+n()*(A-v+300),O=F-150+n()*(C-F+300),K=l(D,O),te=(D*Mr+O*Sr)/ti[0],q=(O*Mr-D*Sr)/ti[1],re=Math.min(Math.abs(te-Math.round(te))*ti[0],Math.abs(q-Math.round(q))*ti[1]);if(!K||K.dist<h+7||re>3&&K.dist<120||!d(g,D,O,17))continue;x[G%2].push({x:D,y:K.y-0.25,z:O,r:n()*yr,s:0.95+n()*0.7,c:["#5f9a3a","#77ad44","#4b8437","#8fb84c"][Math.floor(n()*4)]})}let z=new ht({vertexColors:!0,roughness:0.95,side:_t});r(e,xM(),z,S,!1,170),r(e,_M(),z,y,!1,170),r(e,$h(),z,w,!1,110),r(e,al(new qe(1.2,1.2,1.7,16).rotateZ(Math.PI/2),"#d8ae48","#b98a30",(G)=>Math.abs(G)>0.84),c,b,s,320),x.forEach((G,D)=>r(e,ws(0.4+D*1.7),c,G,s,1/0,ws(0.4+D*1.7,!0)));let P=[];for(let G=0;G<400&&P.length<5;G++){let D=u(n()*t.length,21,14);if(D&&D.dist>h+20&&d(g,D.x,D.z,34)&&d(P,D.x,D.z,130))P.push({x:D.x,z:D.z,o:n()*yr,r:13})}let I=new en(gM(),c,P.length),k=new Et;I.frustumCulled=!1,I.castShadow=s,k.rotation.order="YXZ",o.push((G)=>{P.forEach((D,O)=>{let K=(Le)=>{let _e=D.x+Math.sin(Le)*D.r,tt=D.z+Math.cos(Le)*D.r;return[_e,l(_e,tt).y,tt]},te=D.o+G*0.24,[q,re,fe]=K(te),Re=K(te+0.15)[1];k.position.set(q,re,fe),k.rotation.set(-Math.atan2(Re-re,D.r*0.15),te+Math.PI/2,0),k.scale.setScalar(1.15),k.updateMatrix(),I.setMatrixAt(O,k.matrix)}),I.instanceMatrix.needsUpdate=!0});let W=new it(Ji([al(new kt(9,3).scale(1,1.12,1).translate(0,16,0),"#f6f1e8","#211d1d",(G,D,O)=>Math.sin(G*0.42+1)*Math.cos(O*0.38+D*0.12)+Math.sin(D*0.4+G*0.2)*0.5>0.35),Ot(2.4,1.8,2.4,0,0.9,0,"#8a5a32"),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([G,D])=>Ot(0.09,6.5,0.09,G*1.1,4.6,D*1.1,"#5b4632")),Ve(new qe(2.7,1.5,1.6,10,1,!0).translate(0,6.6,0),"#d8574a")]),c);W.userData.moves=!0;let H=vt(t,t.length*0.16,-62);o.push((G)=>{W.position.set(H.x+Math.sin(G*0.05)*18,H.y+34+Math.sin(G*0.3)*2,H.z+Math.cos(G*0.04)*18),W.rotation.y=G*0.05}),e.add(I,W)}var ll=In.smoothstep,Rs=Math.PI*2,ol=(e={})=>new ht({vertexColors:!0,roughness:0.9,flatShading:!0,...e}),eu=([e,t,n,i],s,r)=>[e-r+s()*(t-e+r*2),n-r+s()*(i-n+r*2)];function cl(e,t,n=1){let i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=i.getZ(s),l=Math.sin(r*2.3+n)*Math.cos(o*2.7+a*1.9)+Math.sin(a*3.1+r*1.3+n*2)*0.6;i.setXYZ(s,r*(1+l*t),a,o*(1+l*t))}return e}var vM=(e)=>{let t=Math.floor(e/9),n=e/9-t;return(t+ll(n,0.45,0.95))*9},yM={drop:0.5,blend:[5,22],wild:(e,t,n,i)=>e+vM(ll(t+Math.sin(n*0.05)*9+Math.cos(i*0.043)*9,24,105)*58)+Math.sin(n*0.09)*Math.cos(i*0.08)*1.2};function MM(){let e=(n,i,s,r,a)=>Ve(new wi(n,i,3,9).translate(s,r,a),"#4f7a3d",(o,l,c)=>0.75+0.35*Math.abs(Math.sin(Math.atan2(o-s,c-a)*4.5))),t=(n,i,s)=>[Ve(new wi(0.27,0.9,3,8).rotateZ(Math.PI/2).translate(n*0.75,i,0),"#456c36"),e(0.28,s,n*1.3,i+s/2,0)];return Lt([e(0.45,4.6,0,2.5,0),...t(1,2.2,1.7),...t(-1,2.9,1.2)])}function SM(e){let t=[],n=0;for(let i=0;i<6;i++){let s=i===5?1.5:1.35-i*0.13+(i*7+e)%3*0.16,r=1.1+(i*5+e)%4*0.35;t.push(Ve(cl(new qe(s*0.9,s,r,9,1).toNonIndexed(),0.1,e+i).translate(0,n+r/2,0),["#a5482a","#c9703f","#8c3420"][i%3])),n+=r}return Lt(t)}function bM(){let e=[],t=0;for(let[n,i,s]of[[1.25,0.28,"#b5623a"],[1.02,0.16,"#8f3a22"],[0.96,0.2,"#c27a4b"],[0.9,0.13,"#9b4326"],[0.86,0.22,"#c9824f"]])e.push(Ve(cl(new qe(n*0.94,n,i,20,1).toNonIndexed(),0.09,t*9),s).translate(0,t+i/2,0)),t+=i;return Lt(e)}function Op({scene:e,track:t,rnd:n,clock:i,shadows:s,scatter:r,nearest:a,bounds:o}){let l=vr({scene:e,track:t,bounds:o,clock:i,shape:yM,color:`
        vec2 q = vW.xz; float fine = f2(q * 1.1), wide = f2(q * .05); float flatness = smoothstep(.72, .93, normalize(vUp).y);
        float b = fract(vW.y * .16 + wide * .5), t = fract(vW.y * .055 + wide * .3);
        vec3 rock = mix(vec3(.50, .16, .06), vec3(.72, .34, .15), smoothstep(.15, .5, b)); rock = mix(rock, vec3(.34, .09, .05), smoothstep(.7, .8, b)); rock = mix(rock, vec3(.80, .54, .33), smoothstep(.8, .9, t) * .7);
        rock *= .7 + .5 * f2(vec2(q.x + q.y, vW.y * .7) * .8);
        vec3 sand = mix(vec3(.62, .30, .13), vec3(.80, .48, .24), wide * .7 + fine * .4); sand *= .92 + .08 * sin(q.x * 1.7 + q.y * .9 + fine * 5.);
        vec3 c = mix(rock, sand, flatness);`}),c=ol(),h=[];for(let y=0;y<400&&h.length<26;y++){let[b,w]=eu(o,n,225),x=a(t,b,w),v=14+n()*26;if(x.dist<v*1.4+40||h.some((A)=>Math.hypot(A.x-b,A.z-w)<(A.s[0]+v)*1.2))continue;h.push({x:b,y:(l(b,w)?.y??x.y+40)-8,z:w,r:n()*Rs,s:[v,34+n()*44,v*(0.7+n()*0.5)]})}r(e,bM(),c,h,s);let d=cl(new on(t.edge+7,4.2,9,26,Math.PI).toNonIndexed(),0.06,3).scale(1,0.95,1.5);Ve(d,"#ffffff");let u=[],g=new de,p=d.attributes.position;for(let y=0;y<p.count;y+=3){g.set(["#a5482a","#c9703f","#8c3420","#d18a55"][Math.floor((p.getY(y)+40)/2.2)%4]);for(let b=0;b<3;b++)u.push(g.r,g.g,g.b)}d.setAttribute("color",new Be(u,3)),d.computeVertexNormals(),r(e,d,c,[0.13,0.5,0.78].map((y)=>{let b=vt(t,y*t.length);return{x:b.x,y:b.y-3,z:b.z,r:b.h}}),s);let _=[],m=[[],[]],f=[],M=[];for(let y=6;y<t.length;y+=2.2){let b=n()<0.5?-1:1,w=vt(t,y,b*(t.edge+3.5+n()*n()*34)),x=l(w.x,w.z);if(!x||x.dist<t.edge+3)continue;let v={x:w.x,y:x.y-0.2,z:w.z,r:n()*Rs},A=n();if(Math.abs((l(w.x+3,w.z+3)?.y??x.y)-x.y)>2.4)continue;if(A<0.2)_.push({...v,s:0.8+n()*0.8});else if(A<0.29&&x.dist>t.edge+9)m[f.length%2].push({...v,y:v.y-0.6,s:1.1+n()*1.5});else if(A<0.5)f.push({...v,s:0.5+n()*1.6,c:n()<0.5?"#a9593a":"#c47d52"});else M.push({...v,s:0.6+n()*0.9,c:["#9a8a4a","#7f7f45","#b59a58"][Math.floor(n()*3)]})}r(e,MM(),ol({flatShading:!1}),_,s),m.forEach((y,b)=>r(e,SM(b*2+1),c,y,s)),r(e,new Bn(1,0).scale(1.1,0.75,0.9),new ht({roughness:0.95,flatShading:!0}),f,s,300);let S=Lt(Array.from({length:9},(y,b)=>new Zt(0.07,1.3,3).translate(0,0.6,0).rotateZ(0.35+b%3*0.3).rotateY(b*0.7)));r(e,S,new ht({roughness:1}),M,!1,200)}var EM={drop:7,blend:[8,34],wild:(e,t,n,i)=>e-9+Math.sin(n*0.03)*Math.cos(i*0.026)*5+ll(t,45,200)*30};function Np(e){let t=[],n=(i,s,r,a,o,l,c,h)=>{let d=new L(a,1,o).normalize(),u=new L(i,s,r).addScaledVector(d,l),g=new qe(c*0.7,c,l,6).translate(0,l/2,0).applyQuaternion(new mn().setFromUnitVectors(new L(0,1,0),d)).translate(i,s,r);if(t.push(Ve(g,"#ffffff",(p,_)=>0.55+_*0.13)),h)for(let p=0;p<3;p++){let _=p*2.1+e+h;n(u.x,u.y,u.z,a+Math.sin(_)*0.75,o+Math.cos(_)*0.75,l*0.72,c*0.68,h-1)}};return n(0,0,0,0.1,0,1.3,0.3,2),Lt(t)}var TM=()=>Lt([[0,0,2.6,0.5],[0.8,0.3,1.8,0.4],[-0.6,0.6,2.1,0.42],[0.1,-0.8,1.4,0.36]].map(([e,t,n,i])=>Ve(new qe(i*1.25,i*0.75,n,9,1,!0).translate(e,n/2,t),"#ffffff",(s,r)=>0.45+r/n*0.7))),Up=(e=4)=>{let t=new kt(1,e).scale(1,0.7,1);return Ve(t,"#ffffff",(n,i,s)=>0.62+0.4*Math.abs(Math.sin(n*9+Math.sin(s*8)*1.6+i*5)))};function Fp(e){let t=new At(1,40,8,0,Math.PI,0,Math.PI/2),n=t.attributes.position;for(let i=0;i<n.count;i++){let s=n.getX(i),r=n.getY(i),a=n.getZ(i),o=Math.hypot(s,a),l=1+Math.cos(Math.atan2(s,a)*11)*0.07*o;n.setXYZ(i,s*l*1.15,r*0.42,a*l)}return t.computeVertexNormals(),e>0?t.rotateX(-e):t.scale(1,-1,1)}function Bp(e){let{scene:t,track:n,rnd:i,clock:s,shadows:r,scatter:a,bounds:o,updates:l}=e,c=vr({scene:t,track:n,bounds:o,clock:s,shape:EM,color:`
        vec2 q = vW.xz; float fine = f2(q * .8), wide = f2(q * .045);
        vec3 c = mix(vec3(.30, .30, .22), vec3(.50, .46, .32), wide); c *= .86 + .14 * sin(q.x * 1.9 + q.y * 1.1 + fine * 6.);
        c = mix(c, vec3(.07, .20, .17), smoothstep(.55, .75, f2(q * .09 + 9.)) * .75);
        vec2 w = q * .22; float k = abs(sin(w.x * 1.3 + n2(w + time * .35) * 4.) + sin(w.y * 1.5 + n2(w * 1.3 - time * .3) * 4.));
        c += vec3(.22, .50, .44) * pow(1. - clamp(k * .9, 0., 1.), 4.) * .8;`}),h=["#ff7a6b","#ff9ec7","#ffc24d","#b48cff","#5fe0c0","#ff5f8f"],d=()=>h[Math.floor(i()*h.length)],u=[[],[],[],[]],g=[],p=[];for(let O=0;O<9000&&u.flat().length<900;O++){let[K,te]=eu(o,i,60),q=c(K,te);if(!q||q.dist<3||q.dist>55&&i()<0.8)continue;if(Math.sin(K*0.055)+Math.cos(te*0.049)+i()*1.3<0.7)continue;let re=(0.8+i()*1.3)*(q.dist>n.edge+4?1.7:0.8),fe={x:K,y:q.y-0.2,z:te,r:i()*Rs,c:d()},Re=Math.floor(i()*5);if(Re<4)u[Re].push({...fe,s:re});else p.push({...fe,s:re*1.3,c:"#4d7476"})}let _=ol({roughness:0.65,side:_t,flatShading:!1});[Np(0.3),Np(1.7),TM(),Up()].forEach((O,K)=>a(t,O,_,u[K],r,1/0,K===3?Up(1):null)),a(t,new Bn(1.3,1),new ht({roughness:1,flatShading:!0}),p,r);for(let O=0;O<n.length;O+=1.5){let K=i()<0.5?-1:1,te=vt(n,O,K*(n.edge+5+i()*26)),q=c(te.x,te.z);if(!q||q.dist<n.edge+4||Math.sin(O*0.045)<-0.1)continue;g.push({x:te.x,y:q.y-0.3,z:te.z,r:i()*Rs,s:[1+i()*0.8,9+i()*15,1],c:i()<0.5?"#3f8f4a":"#6d9a3a"})}let m=Lt([0,1.1,2.2].map((O)=>new gn(0.75,1,1,10).translate(0,0.5,0.25).rotateY(O))),f=m.attributes.position;for(let O=0;O<f.count;O++){let K=f.getY(O),te=Math.sin(Math.min(1,K*1.15+0.1)*Math.PI)*0.8+0.2;f.setX(O,f.getX(O)*te),f.setZ(O,f.getZ(O)*te)}let M=new ht({roughness:0.7,side:_t});M.onBeforeCompile=(O)=>{O.uniforms.time=s,O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
uniform float time;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      float ph = instanceMatrix[3].x * .3 + instanceMatrix[3].z * .2; transformed.x += sin(time * 1.1 + ph + position.y * 3.5) * position.y * 1.1; transformed.z += cos(time * .8 + ph + position.y * 2.5) * position.y * .8;`)},a(t,m,M,g,!1);let S=Fp(0),y=Fp(0.75),b=new Pn({color:"#f7c9d6",roughness:0.35,clearcoat:0.6,side:_t}),w=[0.03,0.19,0.4,0.58,0.7,0.88].map((O,K)=>{let te=K%2?-1:1,q=vt(n,O*n.length,te*(n.edge+8));return{x:q.x,y:q.y-1.4,z:q.z,r:q.h+te*Math.PI/2,s:4.6}});a(t,S,b,w,r),a(t,y,b,w,r),a(t,new At(0.3,20,14),new Ft({color:new de("#fff3df").multiplyScalar(1.5)}),w.map((O)=>({...O,x:O.x+Math.sin(O.r)*2.2,y:O.y+0.9,z:O.z+Math.cos(O.r)*2.2})),!1),a(t,cl(new qe(1,1.5,12,9,4),0.12),new ht({color:"#4d7476",roughness:1,flatShading:!0}),w.map((O)=>({...O,x:O.x+Math.sin(O.r)*1.5,z:O.z+Math.cos(O.r)*1.5,y:O.y-7.7,s:[3,1,3]})),r);let x=new At(0.5,10,7).scale(0.34,0.62,1.25),v=new Zt(0.42,0.7,4).scale(0.3,1,1).rotateX(Math.PI/2).translate(0,0,-0.85),A=Lt([x,v]),F=9,C=16,z=new en(A,new ht({roughness:0.35,metalness:0.25}),F*C),P=Array.from({length:F},(O,K)=>({p:vt(n,(K+0.5)/F*n.length,(K%2?1:-1)*16),r:15+i()*12,v:(0.22+i()*0.12)*(K%2?1:-1),y:7+i()*6,c:["#ffb12e","#ff6b5b","#f4f7ff","#ffe14d"][K%4]})),I=Array.from({length:C},()=>[i()*0.42,(i()-0.5)*3.5,(i()-0.5)*6,i()*6]);P.forEach((O,K)=>I.forEach((te,q)=>z.setColorAt(K*C+q,new de(O.c)))),z.frustumCulled=!1;let k=new Ft({color:new de("#ff9ee6").multiplyScalar(0.8),transparent:!0,opacity:0.5,depthWrite:!1,side:_t}),W=Lt([new At(1,14,7,0,Rs,0,Math.PI/2),...Array.from({length:6},(O,K)=>new qe(0.05,0.02,2.6,4,1).translate(Math.sin(K*1.05)*0.55,-1.2,Math.cos(K*1.05)*0.55))].map((O)=>O.toNonIndexed())),H=Array.from({length:34},(O,K)=>{let te=vt(n,K/34*n.length+i()*20,(i()<0.5?-1:1)*(n.edge+5+i()*20));return{x:te.x,y:te.y+4+i()*11,z:te.z,s:0.9+i()*1.3,o:i()*Rs}}),G=new en(W,k,H.length);G.frustumCulled=!1,t.add(z,G);let D=new Et;l.push((O)=>{P.forEach((K,te)=>I.forEach(([q,re,fe,Re],Le)=>{let _e=(O*Math.abs(K.v)-q)*Math.sign(K.v)+te,tt=K.r+fe;D.position.set(K.p.x+Math.cos(_e)*tt,K.p.y+K.y+re+Math.sin(O*1.3+Re)*0.4,K.p.z+Math.sin(_e)*tt),D.rotation.set(0,Math.atan2(-Math.sin(_e)*K.v,Math.cos(_e)*K.v)+Math.sin(O*9+Re)*0.16,0),D.scale.setScalar(1.15),D.updateMatrix(),z.setMatrixAt(te*C+Le,D.matrix)})),H.forEach((K,te)=>{let q=Math.sin(O*1.6+K.o);D.position.set(K.x,K.y+Math.sin(O*0.4+K.o)*1.6,K.z),D.rotation.set(0,K.o,0),D.scale.set(K.s*(1+q*0.13),K.s*(1-q*0.16),K.s*(1+q*0.13)),D.updateMatrix(),G.setMatrixAt(te,D.matrix)}),z.instanceMatrix.needsUpdate=G.instanceMatrix.needsUpdate=!0}),Jh(e)}function zp({scene:e,track:t,rnd:n,clock:i,shadows:s,scatter:r,nearest:a,bounds:o,updates:l,theme:c}){let h=c.seaY,d=[],u=[],g=(P,I,k,W,H)=>{for(let G=0;G<W;G++){let D=G*2.4,O=Math.sqrt(G/W)*H,K=P+Math.cos(D)*O,te=I+Math.sin(D)*O,q=a(t,K,te),re=1.5+n()*1.1,fe=k-O*0.9-n()*5;if(q.dist<t.edge+re+2.5)fe=Math.min(fe,q.y-4-n()*3);if(fe<h+1)continue;let Re=0.75+n()*0.5;if(d.push({x:K,y:h-1,z:te,r:0.3,s:[re,fe-h+1,re],c:new de("#5a5054").multiplyScalar(Re)}),n()<0.06)u.push({x:K,y:fe+0.03,z:te,r:0.3,s:[re*0.8,0.12,re*0.8]})}};for(let P=0;P<t.length;P+=26){let I=vt(t,P);if(!t.gaps.some(([k,W])=>P>k-8&&P<W+8))g(I.x,I.z,I.y-3,13,6)}for(let P=12;P<t.length;P+=21){let I=n()<0.5?-1:1,k=t.edge+13+n()*20,W=vt(t,P,I*k);if(a(t,W.x,W.z).dist>t.edge+9)g(W.x,W.z,W.y+5+n()*17,30,10)}for(let P=0;P<200&&d.length<2300;P++){let[I,k]=eu(o,n,150);if(a(t,I,k).dist>50)g(I,k,4+n()*46,34,12)}let p=Ve(new qe(1,1.04,1,6).translate(0,0.5,0),"#ffffff",(P,I)=>0.45+0.65*I);r(e,p,ol({roughness:0.75,metalness:0.15}),d,s),r(e,new qe(1,1,1,6),new Ft({color:new de("#ff6a1c").multiplyScalar(1.7)}),u,!1);let _=10,m=o[3]+250,f=210,M=new qe(34,235,f,72,26,!0),S=M.attributes.position;for(let P=0;P<S.count;P++){let I=S.getX(P),k=S.getY(P),W=S.getZ(P),H=Math.atan2(I,W),G=k/f+0.5,D=(1-0.32*Math.sin(G*Math.PI))*(1+Math.sin(H*13+G*3)*0.035+Math.sin(H*5+1)*0.06);S.setXYZ(P,I*D,k+Math.sin(H*7)*5*G,W*D)}M.computeVertexNormals();let y=new St({fog:!1,side:_t,uniforms:{time:i,fogC:{value:new de(c.fog)}},vertexShader:"varying vec2 v; varying vec3 n; void main(){ v = uv; n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; varying vec3 n; uniform float time; uniform vec3 fogC;
      float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){ float x = v.x * 26. + (ns(v * vec2(18., 9.)) - .5) * 2.4 * (1.2 - v.y); float lane = step(.6, h(vec2(floor(x), 4.)));
        float w = (.10 + .16 * v.y) * lane; float s = smoothstep(w, w * .25, abs(fract(x) - .5)) * smoothstep(h(vec2(floor(x), 9.)) * .55, h(vec2(floor(x), 9.)) * .55 + .12, v.y);
        float flow = .65 + .5 * ns(vec2(x * 3., v.y * 26. + time * 1.1));
        vec3 c = mix(vec3(.09, .05, .055), vec3(.19, .10, .09), ns(v * vec2(70., 30.))) * (.6 + .5 * max(dot(normalize(n), normalize(vec3(-.5, .5, -.7))), 0.));
        c = mix(fogC * .75, c, .35 + .55 * v.y); c += vec3(1.25, .26, .03) * s * flow + vec3(1.1, .22, .03) * smoothstep(.93, 1., v.y) * .9; gl_FragColor = vec4(c, 1.); }`}),b=new it(M,y);b.position.set(_,h+f/2-12,m),e.add(b);let w=70,x=new en(new kt(2.2,0),new Ft({color:new de("#ff7a20").multiplyScalar(2.2)}),w),v=Array.from({length:w},()=>({a:n()*Rs,v:5+n()*17,up:46+n()*34,o:n()*9,s:0.5+n()})),A=26,F=new en(new kt(1,2),new ht({color:"#4a3436",roughness:1,flatShading:!0,emissive:"#7a2208",emissiveIntensity:0.35,fog:!1}),A);x.frustumCulled=F.frustumCulled=!1,e.add(x,F);let C=new Et,z=h+f-16;l.push((P)=>{v.forEach((I,k)=>{let W=(P+I.o)%9/1.1;C.position.set(_+Math.cos(I.a)*I.v*W,z+I.up*W-9*W*W,m+Math.sin(I.a)*I.v*W),C.rotation.set(W,W*2,0),C.scale.setScalar(W<8.2&&C.position.y>h?I.s:0.001),C.updateMatrix(),x.setMatrixAt(k,C.matrix)});for(let I=0;I<A;I++){let k=(I/A+P*0.012)%1,W=20+k*62;C.position.set(_+k*k*150+Math.sin(I*2.4)*W*0.45,z+8+k*190,m+Math.cos(I*2.4)*W*0.45),C.rotation.set(I,I*2+P*0.05,0),C.scale.setScalar(W*Math.min(1,k*8)*(1-ll(k,0.82,1))),C.updateMatrix(),F.setMatrixAt(I,C.matrix)}x.instanceMatrix.needsUpdate=F.instanceMatrix.needsUpdate=!0})}function hl(e,t,n){let i=1/0,s=0;for(let r=0;r<e.x.length;r+=2){let a=(e.x[r]-t)**2+(e.z[r]-n)**2;if(a<i)i=a,s=e.y[r]}return{dist:Math.sqrt(i),y:s}}var wa={value:5};function wM(e){let t=e;return()=>((t=t*16807%2147483647)-1)/2147483646}var pl=`
  float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  #ifdef LITE
  ${il}
  float noise(vec2 p){ return grainAt(p).r; }
  float fbm(vec2 p){ return grainAt(p).g; }
  #else
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
  uniform int octaves; // weniger Stufen = schneller; was fehlt, ersetzt der Mittelwert
  float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<5;i++){ if (i >= octaves) break; s += a*noise(p); p = p*2.03 + 17.; a *= .5; } return s + a - .03125; }
  #endif
`,AM={daemmerung:{top:"#28245e",mid:"#a8486f",low:"#ff9d5c",fog:"#d67f78",fogDensity:0.0021,sun:[-0.55,0.2,0.8],sunColor:"#ffd9a0",sunPower:3.2,ambient:["#b79cf0","#6b3a4c",1.5],stars:0.35,aurora:0,clouds:1,sea:0,seaA:"#7a3f72",seaB:"#ffb98a",road:"#3a3150",roadAlt:"#463a60",neonL:"#ff7a3d",neonR:"#ffd166",rail:"#ff9d5c",slab:"#2a2138",bloom:0.42,exposure:1},neon:{top:"#04030d",mid:"#1c0f45",low:"#7a1f7e",fog:"#2a1350",fogDensity:0.003,sun:[0.4,0.55,-0.6],sunColor:"#9db4ff",sunPower:1.5,ambient:["#5a4bd0","#1a0f30",1.7],stars:0.8,aurora:0,clouds:0.35,sea:1,seaA:"#070a1e",seaB:"#c026d3",road:"#141627",roadAlt:"#1b1e36",neonL:"#22d3ee",neonR:"#f0359c",rail:"#22d3ee",slab:"#10111f",bloom:0.6,exposure:1.05},polar:{top:"#030f24",mid:"#0f3350",low:"#5fa5b5",fog:"#6fa9bb",fogDensity:0.0023,sun:[0.65,0.35,0.5],sunColor:"#e3f1ff",sunPower:2.3,ambient:["#a5dcff","#41607c",1.5],stars:1,aurora:1,clouds:0.3,sea:2,seaA:"#0a3148",seaB:"#cfeef5",road:"#33506b",roadAlt:"#3d5e7c",neonL:"#5eead4",neonR:"#a78bfa",rail:"#5eead4",slab:"#25394f",bloom:0.42,exposure:1},wald:{country:!0,leaves:!0,dust:["#a8400f","#a86a10"],top:"#4f86bd",mid:"#b9cdc9",low:"#ffdf9e",fog:"#dcc592",fogDensity:0.0042,sun:[-0.6,0.34,0.62],sunColor:"#ffdca0",sunPower:4,ambient:["#cfdcf0","#6b5a30",1.35],stars:0,aurora:0,clouds:0.8,sea:null,seaA:"#000",seaB:"#000",road:"#45474a",roadAlt:"#4b4c4e",neonL:"#e9e6da",neonR:"#e9e6da",rail:"#b9bfc4",slab:"#5b5348",bloom:0.26,exposure:0.95},schlucht:{country:!0,dust:["#c98a55","#a5623a"],top:"#2f7fb8",mid:"#8fc3cf",low:"#ffd9a8",fog:"#e8b98c",fogDensity:0.0029,sun:[0.62,0.42,0.5],sunColor:"#ffe0b0",sunPower:4.4,ambient:["#bcd9f0","#9a5230",1.35],stars:0,aurora:0,clouds:0.35,sea:null,seaA:"#000",seaB:"#000",road:"#54474a",roadAlt:"#5a4c4d",neonL:"#f3e6cf",neonR:"#f3e6cf",rail:"#a87b5e",slab:"#7b4630",bloom:0.22,exposure:0.92},hof:{country:!0,tractor:!0,fence:!0,dust:["#8a6a2c","#6f4a24"],top:"#3f8fd6",mid:"#9fd0ea",low:"#e9f3e2",fog:"#cfe3d8",fogDensity:0.0031,sun:[-0.5,0.55,0.6],sunColor:"#fff0c8",sunPower:3.7,ambient:["#cfe6fa","#6f7a35",1.45],stars:0,aurora:0,clouds:0.95,sea:null,seaA:"#000",seaB:"#000",road:"#4a4a4a",roadAlt:"#505050",neonL:"#f1ede0",neonR:"#f1ede0",rail:"#a87f52",slab:"#6b4d30",bloom:0.2,exposure:0.95},riff:{top:"#8fe8ee",mid:"#1f8fae",low:"#0a4a6e",fog:"#0e5c7c",fogDensity:0.0062,sun:[0.25,0.9,0.35],sunColor:"#d9fff2",sunPower:1.9,ambient:["#7fd6e6","#1d5a63",1.25],stars:0,aurora:0,clouds:0,sea:null,seaA:"#000",seaB:"#000",road:"#1d4a5c",roadAlt:"#245a6b",neonL:"#6ff7dc",neonR:"#ff9ec7",rail:"#6ff7dc",slab:"#173a49",bloom:0.5,exposure:1},krater:{top:"#0c0709",mid:"#2f1216",low:"#a5330f",fog:"#4a1a14",fogDensity:0.0032,sun:[0.6,0.45,-0.6],sunColor:"#ffb27a",sunPower:2.4,ambient:["#8a5a5e","#c2410c",1.5],stars:0.25,aurora:0,clouds:0.7,sea:3,seaY:-11,seaA:"#1a0b09",seaB:"#ff5a12",road:"#2b2629",roadAlt:"#343034",neonL:"#ffb020",neonR:"#ff4a1c",rail:"#ff7a1c",slab:"#1d191b",bloom:0.55,exposure:1.05}},Vt=(e)=>new de(e),fl=(e,t=2)=>new Ft({color:Vt(e).multiplyScalar(t)});function RM(e){let t=new St({side:pn,depthWrite:!1,fog:!1,uniforms:{octaves:wa,grain:Ts,time:{value:0},top:{value:Vt(e.top)},mid:{value:Vt(e.mid)},low:{value:Vt(e.low)},sun:{value:new L(...e.sun).normalize()},sunColor:{value:Vt(e.sunColor)},stars:{value:e.stars},aurora:{value:e.aurora},clouds:{value:e.clouds}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .999999; }",fragmentShader:pl+`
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
      }`}),n=new it(new At(1000,48,24),t);return n.frustumCulled=!1,n.renderOrder=10,n}function CM(e,t,n){let i=new St({fog:!1,uniforms:{octaves:wa,grain:Ts,time:{value:0},a:{value:Vt(e.seaA)},b:{value:Vt(e.seaB)},fogC:{value:Vt(e.fog)},dens:{value:e.fogDensity},sun:{value:new L(...e.sun).normalize()},sunColor:{value:Vt(e.sunColor)}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`#define MODE ${e.sea??0}
`+pl+`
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
      }`}),s=new it(new ei(1500,48),i);return s.rotation.x=-Math.PI/2,s.renderOrder=5,s.position.set(t,e.seaY??-36,n),s}function Cs(e,t,{skip:n=()=>!1,from:i=0,to:s=e.length,sub:r=1}={}){let a=[],o=[],l=[],c=e.step/r,h=Math.max(1,Math.round((s-i)/c)),d=(s-i)/h;for(let g=0;g<h;g++){let p=i+g*d,_=p+d;if(n((p+_)/2))continue;for(let m=0;m<t.length-1;m++){let f=a.length/3;for(let[M,S]of[[p,t[m]],[p,t[m+1]],[_,t[m]],[_,t[m+1]]]){let y=vt(e,M,S[0]);a.push(y.x,y.y+S[1],y.z),o.push(S[0],M)}l.push(f,f+1,f+2,f+1,f+3,f+2)}}let u=new gt;return u.setAttribute("position",new Be(a,3)),u.setAttribute("aTrack",new Be(o,2)),u.setIndex(l),u.computeVertexNormals(),u}function IM(e,t,n,i){let s=new ht({color:"#ffffff",roughness:0.55,metalness:0.25});return s.onBeforeCompile=(r)=>{Object.assign(r.uniforms,{octaves:wa,grain:Ts,time:n,cA:{value:Vt(e.road)},cB:{value:Vt(e.roadAlt)},nL:{value:Vt(e.neonL)},nR:{value:Vt(e.neonR)},hw:{value:t.halfWidth},edge:{value:t.edge}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aTrack; varying vec2 vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT = aTrack;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        #define COUNTRY ${i}
        #define LEAVES ${e.leaves?"1.":"0."}
        varying vec2 vT; uniform float time, hw, edge; uniform vec3 cA, cB, nL, nR; vec3 roadGlow; float wear; ${pl}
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
totalEmissiveRadiance += roadGlow;`)},s}function PM(e,t){return new St({transparent:!0,depthWrite:!1,side:_t,blending:an,uniforms:{time:t,c:{value:Vt(e)}},vertexShader:`attribute vec2 aTrack; varying vec2 vT; varying float vUp; varying float vZ;
      void main(){ vT = aTrack; vUp = float(gl_VertexID % 2); vec4 m = modelViewMatrix * vec4(position, 1.); vZ = -m.z; gl_Position = projectionMatrix * m; }`,fragmentShader:`varying vec2 vT; varying float vUp, vZ; uniform float time; uniform vec3 c;
      void main(){ float l = smoothstep(.42, .5, abs(fract(vT.y / 2.2 + vUp * .5 - time * .8) - .5)) * smoothstep(120., 20., vZ);
        gl_FragColor = vec4(c * (.10 + l * .4), 1.) * exp(-vZ * .006); }`})}function LM(e,t){return new St({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{time:t,c:{value:Vt(e)}},vertexShader:"attribute vec2 aTrack; attribute float aSide; varying vec2 vT; varying float vS; void main(){ vT = aTrack; vS = aSide; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vT; varying float vS; uniform float time; uniform vec3 c;
      void main(){ float a = abs(vS); float f = fract(vT.y / 1.7 + a * .8 - time * 2.6);
        float ch = smoothstep(.0, .08, f) * smoothstep(.55, .47, f); float rim = smoothstep(.93, .96, a);
        gl_FragColor = vec4(c * (.35 + ch * 2.4 + rim * 2.), .5 + .5 * max(ch, rim)); }`})}function ul(e,t,n){return Math.sin(e*1.7+t*2.3)*0.5+Math.sin(t*3.1+n*1.9)*0.3+Math.sin(n*4.3+e*3.7)*0.2}function Hp(e,t,n,i,s){let r=new kt(1,t),a=r.attributes.position,o=[],[l,c,h]=[Vt(n),Vt(i),Vt(s)];for(let g=0;g<a.count;g++){let p=a.getX(g),_=a.getY(g),m=a.getZ(g),f=1+ul(p*2+e,_*2,m*2+e)*0.22;if(p*=f,m*=f,_>0)_=Math.min(_*0.35,0.05)+ul(p*3,e,m*3)*0.02;else{let M=1-0.55*Math.pow(-_,1.3);p*=M,m*=M,_=_*1.5+ul(p*6,_*5+e,m*6)*0.16}a.setXYZ(g,p,_,m)}if(r.index)r=r.toNonIndexed();r.computeVertexNormals();let d=r.attributes.position,u=r.attributes.normal;for(let g=0;g<d.count;g+=3){let p=(d.getY(g)+d.getY(g+1)+d.getY(g+2))/3,m=p>-0.06&&u.getY(g)>0.3?l.clone().multiplyScalar(0.85+Math.abs(ul(d.getX(g)*5,1,d.getZ(g)*5))*0.4):c.clone().lerp(h,(Math.sin(p*16+e)+1)/2);for(let f=0;f<3;f++)o.push(m.r,m.g,m.b)}return r.setAttribute("color",new Be(o,3)),r}function dl(e,t,n){if(e.index)e=e.toNonIndexed();e.deleteAttribute("uv");let i=Vt(t),s=[];for(let r=0;r<e.attributes.position.count;r++){let a=n?n(e.attributes.position.getY(r)):1;s.push(i.r*a,i.g*a,i.b*a)}return e.setAttribute("color",new Be(s,3)),e}var Gp={daemmerung:(e)=>{let t=(n,i,s,r,a)=>dl(new kt(e?r*1.12:r,e?0:1).translate(n,i,s),a);return Lt([dl(new qe(0.16,0.3,2.6,6).translate(0,1.3,0),"#5b3a4a"),t(0,3.4,0,1.4,"#ff7f6b"),t(0.9,2.8,0.3,0.9,"#ffa36c"),t(-0.7,2.9,-0.5,1,"#e85d75")])},polar:()=>Lt([dl(new qe(0.16,0.24,1,6).translate(0,0.5,0),"#3d3340"),...[0,1,2].map((e)=>dl(new Zt(1.5-e*0.4,1.9,7).translate(0,1.6+e*1.05,0),"#24606a",(t)=>t>1.2+e*1.05?2.6:0.8))])};function DM(){return Lt([[0,0,1,0],[0.7,0.2,0.6,0.35],[-0.6,-0.3,0.7,-0.3]].map(([e,t,n,i])=>new Zt(0.42*n,3.4*n,6).translate(0,1.4*n,0).rotateZ(-i).translate(e,0,t).toNonIndexed()))}var kp=150;function Ki(e,t,n,i,s,r=1/0,a=null){let o=new Map;for(let l of i){let c=i.length<40?"":`${Math.floor(l.x/kp)},${Math.floor(l.z/kp)}`;if(!o.has(c))o.set(c,[]);o.get(c).push(l)}for(let l of o.values())NM(e,t,n,l,s,r,a)}function NM(e,t,n,i,s,r,a){let o=new en(t,n,i.length),l=new Et;i.forEach((c,h)=>{if(l.position.set(c.x,c.y,c.z),l.rotation.set(0,c.r??0,0),Array.isArray(c.s))l.scale.set(...c.s);else l.scale.setScalar(c.s??1);if(l.updateMatrix(),o.setMatrixAt(h,l.matrix),c.c)o.setColorAt(h,Vt(c.c))}),o.castShadow=o.receiveShadow=s,o.computeBoundingSphere(),Object.assign(o.userData,{far:r,full:t,lite:a}),e.add(o)}function UM(e,t,n){let i=document.createElement("canvas");i.width=1024,i.height=160;let s=i.getContext("2d");s.fillStyle="#0a0818",s.fillRect(0,0,1024,160);for(let o=0;o<64;o++)for(let l=0;l<2;l++)if((o+l)%2)s.fillStyle="#ffffff",s.fillRect(o*16,l*12,16,12),s.fillRect(o*16,136+l*12,16,12);let r=s.createLinearGradient(200,0,824,0);r.addColorStop(0,t),r.addColorStop(1,n),s.fillStyle=r,s.font="italic 900 88px system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(e,512,84,980);let a=new hr(i);return a.colorSpace=ar,a.anisotropy=8,a}function FM(e){let t=new ht({color:"#12132a",roughness:0.35,metalness:0.6});return t.onBeforeCompile=(n)=>{Object.assign(n.uniforms,{octaves:wa,grain:Ts,time:e}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vN; varying float vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 wp = instanceMatrix * vec4(position, 1.); vP = wp.xyz; vN = normal; vSeed = instanceMatrix[3].x * .37 + instanceMatrix[3].z;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vN; varying float vSeed; uniform float time; ${pl}`).replace("#include <emissivemap_fragment>",`
        if (abs(vN.y) < .5) { vec2 uv = vec2((abs(vN.x) > .5 ? vP.z : vP.x) / 2.6, vP.y / 3.2); vec2 id = floor(uv), f = fract(uv);
          float h = hash(id + floor(vSeed)); float on = step(.6, h); float win = smoothstep(.14, .2, f.x) * smoothstep(.86, .8, f.x) * smoothstep(.25, .3, f.y) * smoothstep(.8, .74, f.y);
          float hue = hash(vec2(floor(vSeed), 3.)); vec3 wc = hue < .4 ? vec3(.2, .8, 1.) : hue < .7 ? vec3(1., .25, .7) : vec3(1., .7, .3);
          float flick = .75 + .25 * step(.02, fract(h * 37. + time * .07));
          float far = smoothstep(.9, .3, max(fwidth(uv.x), fwidth(uv.y)));
          totalEmissiveRadiance += wc * mix(.16, on * win * (.35 + h) * flick, far) * 1.1; }`)},t}function Wp(e){let n=AM[e.theme],i={value:0},s=new la;s.fog=new oa(n.fog,n.fogDensity);let r=wM(e.name.length*7919+13),a=[],o=Math.min(...e.x),l=Math.max(...e.x),c=Math.min(...e.z),h=Math.max(...e.z),d=(o+l)/2,u=(c+h)/2,g=RM(n),p=CM(n,d,u);s.add(g);let _=Boolean(n.country);if(n.sea===null)p.geometry.dispose(),p.material.dispose();else s.add(p);let[m,f,M]=n.ambient,S=new ko(m,f,M);s.add(S);let y=new Vo(n.sunColor,n.sunPower),b=new L(...n.sun).normalize();b.y=Math.max(b.y,0.55),b.normalize(),y.castShadow=!0,y.shadow.mapSize.set(2048,2048),Object.assign(y.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:260}),y.shadow.bias=-0.0006,y.shadow.normalBias=0.05,s.add(y,y.target);let w=(Z)=>jo(e.gaps,Z),x=(Z)=>w(Z)||jo(e.open,Z),v=e.edge,A=[-v,-e.halfWidth,-e.halfWidth/3,e.halfWidth/3,e.halfWidth,v].map((Z)=>[Z,0]),F=new it(Cs(e,A,{skip:w}),IM(n,e,i,_));F.receiveShadow=!0,F.renderOrder=2,s.add(F);let C=new it(Cs(e,[[v,0],[v+0.5,-0.5],[v-1.5,-1.7],[-v+1.5,-1.7],[-v-0.5,-0.5],[-v,0]],{skip:w}),new ht({color:n.slab,roughness:0.6,metalness:0.4,side:_t,flatShading:!0}));if(C.castShadow=!0,s.add(C),n.fence){let Z=new ht({color:n.rail,roughness:0.9,side:_t}),me=new it(Lt([-1,1].flatMap((J)=>[0.42,0.88].map((ne)=>Cs(e,[[J*(v+0.05),ne],[J*(v+0.05),ne+0.24]],{skip:x})))),Z);me.castShadow=!0,s.add(me)}else if(_){let Z=new ht({color:n.rail,metalness:0.75,roughness:0.42,side:_t}),me=new it(Lt([-1,1].map((J)=>{let ne=J*(v+0.15),ie=J*(v+0.02);return Cs(e,[[ne,0.5],[ie,0.58],[ie,0.68],[ne,0.76],[ie,0.84],[ie,0.94],[ne,1.02]],{skip:x})})),Z);me.castShadow=!0,s.add(me)}else for(let Z of[-1,1]){let me=Z<0?n.neonL:n.neonR,J=Z*(v+0.15);s.add(new it(Cs(e,[[J-0.13,1.15],[J,1.3],[J+0.13,1.15],[J-0.13,1.15]],{skip:x}),fl(me,1.5))),s.add(new it(Cs(e,[[J,0.1],[J,1.15]],{skip:x}),PM(me,i)))}let z=[];for(let Z=0;Z<e.length;Z+=_?6:12)if(!x(Z))for(let me of[-1,1]){let J=vt(e,Z,me*(v+0.15));z.push({x:J.x,y:J.y+0.6,z:J.z,r:J.h})}Ki(s,_?new je(0.16,1.1,0.16).translate(0,-0.2,0):new je(0.35,1.5,0.6),new ht({color:n.slab,metalness:n.fence?0:0.7,roughness:n.fence?0.9:0.3}),z,!0);for(let Z of e.pads){let me=Z.kind==="jump",J=me?e.halfWidth:Z.w,ne=me?0.05:0.04,ie=Cs(e,[[Z.d-J,ne],[Z.d,ne],[Z.d+J,ne]],{from:Z.s-3,to:Z.s+(me?5:3),sub:3}),pe=ie.attributes.aTrack;ie.setAttribute("aSide",new Be(Array.from({length:pe.count},(be,De)=>(pe.getX(De)-Z.d)/J),1)),s.add(new it(ie,LM(me?"#ffb020":"#35f0a0",i)))}let P=new on(v+1.6,0.35,8,40,Math.PI),I=new on(v+1.15,0.1,6,40,Math.PI),k=new ht({color:n.slab,metalness:0.8,roughness:0.25}),W=[0,...e.pads.filter((Z)=>Z.kind==="jump").map((Z)=>(Z.s+3)/e.length),0.16,0.42,0.6,0.84];W.slice(0,_?1:W.length).forEach((Z,me)=>{let J=vt(e,Z*e.length+(me?0:1.6)),ne=new It,ie=new it(P,k);if(ie.castShadow=!0,ne.add(ie,new it(I,fl(me%2?n.neonL:n.neonR,_?0.8:2.2))),me===0){let pe=UM("TURBO KARTEL",_?"#ffb13d":n.neonR,_?"#e8542a":n.neonL),be=new it(new gn(20,3.1),new Ft({map:pe,color:"#a8a8b4"})),De=be.clone();be.position.set(0,8.6,-0.25),be.rotation.y=Math.PI,De.position.set(0,8.6,0.25),ne.add(be,De)}ne.position.set(J.x,J.y-0.6,J.z),ne.rotation.set(0,J.h,0),s.add(ne)});let H=(Z)=>({x:o-Z+r()*(l-o+Z*2),z:c-Z+r()*(h-c+Z*2)}),G=null;if(e.theme==="polar")G=As(i,{count:900,colors:["#ffffff"],size:0.1,fall:2.2,sway:1.2});let D={scene:s,track:e,rnd:r,clock:i,shadows:!0,scatter:Ki,nearest:hl,bounds:[o,l,c,h],updates:a,theme:n};if(e.theme==="schlucht")G=As(i,{count:160,colors:["#e0a878","#c98a5a"],size:0.09,fall:0.3,sway:3}),Op(D);else if(e.theme==="riff")G=As(i,{count:420,colors:["#d8fff8","#a8f0ff"],size:0.2,fall:-1.7,sway:0.5,round:!0}),Bp(D);else if(e.theme==="krater")G=As(i,{count:420,colors:["#ff9a3c","#ff5a1c","#ffd27a"],size:0.1,fall:-1.5,sway:1.4}),zp(D);else if(e.theme==="hof")G=As(i,{count:140,colors:["#fffbe8","#f3e2a0"],size:0.09,fall:0.25,sway:2.2}),Dp(D);else if(e.theme==="wald")G=As(i,{count:260,colors:["#d9541e","#e8a02a","#c23b1c","#b98a2e"],size:0.26,fall:1.3,sway:1.6}),Cp(D);else if(e.theme==="neon"){let Z=[],me=[];for(let Je=0;Je<900&&Z.length<230;Je++){let Ge=H(260),U=9+r()*15,Xe=9+r()*15,Ie=hl(e,Ge.x,Ge.z);if(Ie.dist<v+Math.max(U,Xe)*0.75+3)continue;let ft=Ie.dist<60?38+r()*45:50+r()*120;Z.push({x:Ge.x,y:-36+ft/2,z:Ge.z,s:[U,ft,Xe]}),me.push({x:Ge.x,y:-36+ft+0.2,z:Ge.z,s:[U*1.03,0.5,Xe*1.03],c:["#22d3ee","#f0359c","#ffb020","#8b5cf6"][Je%4]})}Ki(s,new je(1,1,1),FM(i),Z,!1),Ki(s,new je(1,1,1),new Ft({color:new de(1.5,1.5,1.5)}),me,!1);let J=90,ne=new en(new je(0.9,0.5,3.4),new Ft,J),ie=Array.from({length:J},(Je,Ge)=>(ne.setColorAt(Ge,Vt(Ge%2?"#ff4d6d":"#d9f2ff").multiplyScalar(2)),{axis:Ge%2,lane:r()*700-350,y:34+Ge%4*9+r()*2,o:r()*1000,v:22+r()*18}));ne.frustumCulled=!1,s.add(ne);let pe=new xt,be=new mn,De=new L(1,1,1),Fe=new L,st=new L(0,1,0);a.push((Je)=>{ie.forEach((Ge,U)=>{let Xe=(Ge.o+Je*Ge.v)%1000-500;Fe.set(d+(Ge.axis?Xe:Ge.lane),Ge.y,u+(Ge.axis?Ge.lane:Xe)),ne.setMatrixAt(U,pe.compose(Fe,be.setFromAxisAngle(st,Ge.axis?Math.PI/2:0),De))}),ne.instanceMatrix.needsUpdate=!0})}else{let Z=e.theme==="polar",me=(U)=>[1,2,3].map((Xe)=>Z?Hp(Xe*3.3,U,"#e6f6ff","#4b6f8f","#8fc1d8"):Hp(Xe*3.3,U,"#4fae8d","#6b4257","#a8606a")),J=me(7),ne=me(4),ie=[[],[],[]],pe=[],be=[],De=[];for(let U=0;U<900&&ie.flat().length<95;U++){let Xe=H(230),Ie=9+r()*r()*46,ft=hl(e,Xe.x,Xe.z),he;if(ft.dist>Ie*1.25+v+3)he=ft.dist>140?-20+r()*60:ft.y-7+r()*9;else if(Ie<30)he=ft.y-13-r()*5;else continue;if(ie.flat().some((He)=>Math.hypot(He.x-Xe.x,He.z-Xe.z)<(He.r0+Ie)*1.05))continue;ie[U%3].push({...Xe,y:he,r0:Ie,r:r()*6.28,s:[Ie,Ie*(0.7+r()*0.4),Ie]});let ot=ft.dist<Ie*1.25+v+3;for(let He=0;He<Ie*0.75;He++){let $e=r()*6.28,Ht=Math.sqrt(r())*Ie*0.72,R={x:Xe.x+Math.sin($e)*Ht,y:he+Ie*0.02,z:Xe.z+Math.cos($e)*Ht,r:r()*6};if(r()<(Z?0.35:0.16))be.push({...R,s:(0.7+r()*1.5)*(Z&&!ot?1.9:1),c:Z?"#9fe8ff":["#ff9df0","#ffd166"][He%2]});else pe.push({...R,s:1+r()*1.1})}if(!Z&&Ie>20&&!ot&&De.length<7)De.push({x:Xe.x,y:he,z:Xe.z})}let Fe=new ht({vertexColors:!0,roughness:0.92,flatShading:!0});if(J.forEach((U,Xe)=>Ki(s,U,Fe,ie[Xe],!0,1/0,ne[Xe])),Ki(s,Gp[e.theme](),new ht({vertexColors:!0,roughness:0.85,flatShading:!0}),pe,!0,1/0,Z?null:Gp[e.theme](!0)),Ki(s,DM(),new Pn({color:"#ffffff",emissive:Z?"#2a86a8":"#7a2f6a",emissiveIntensity:0.7,roughness:0.12,metalness:0.1,clearcoat:1,flatShading:!0}),be,!0),Z){let U=[];for(let Xe=0;Xe<300&&U.length<46;Xe++){let Ie=H(170),ft=5+r()*11;if(hl(e,Ie.x,Ie.z).dist>ft+v+8)U.push({...Ie,y:4+r()*10,r:r()*6,s:[ft,50+r()*50,ft]})}Ki(s,new qe(0.12,1,1,6,5).toNonIndexed(),new Pn({color:"#a9e0f2",emissive:"#114b66",roughness:0.18,metalness:0.15,clearcoat:1,flatShading:!0}),U,!0)}let st=new ht({color:"#fff1dc",roughness:0.7,side:_t}),Je=new ht({color:"#f3d9c0",roughness:0.8,flatShading:!0}),Ge=new ht({color:"#c4475d",roughness:0.7,flatShading:!0});for(let U of De){let Xe=new It,Ie=new It,ft=new it(new qe(1.7,2.7,9,8).translate(0,4.5,0),Je),he=new it(new Zt(2.3,3,8).translate(0,10.4,0),Ge);for(let ot=0;ot<4;ot++)Ie.add(new it(new je(1.3,7,0.12).translate(0.5,4,0).rotateZ(ot*Math.PI/2),st));Ie.position.set(0,9,2.5),Xe.add(ft,he,Ie),Xe.traverse((ot)=>ot.castShadow=!0),Xe.position.set(U.x,U.y,U.z),Xe.rotation.y=r()*6,Xe.scale.setScalar(1.5),s.add(Xe),a.push((ot)=>Ie.rotation.z=ot*0.7+U.x)}}if(G)s.add(G);let O=new _s(0.62).scale(0.75,1.25,0.75),K=new en(O,new ht({color:"#ffd34d",emissive:"#ffab1a",emissiveIntensity:1.7,roughness:0.2,metalness:0.3,flatShading:!0}),e.sparks.length);K.frustumCulled=!1;let te=e.sparks.map((Z)=>vt(e,Z.s,Z.d)).map((Z)=>({...Z,y:Z.y+1.25})),q=e.sparks.map(()=>1);s.add(K);let re=new Et,fe=s.children.filter((Z)=>Z.userData.far);for(let Z of s.children)if(Z.userData.far||Z.isMesh&&Z!==g&&!Z.userData.moves&&!Z.isInstancedMesh)Z.updateMatrix(),Z.matrixAutoUpdate=!1;let Re=s.children.filter((Z)=>Z.userData.land),Le=1000,_e=120,tt=1,nt=1/0;return s.matrixWorldAutoUpdate=!1,{scene:s,theme:n,sparkPos:te,settle(){s.updateMatrixWorld()},focusSun(Z){y.target.position.copy(Z),y.position.copy(Z).addScaledVector(b,120),y.target.updateMatrixWorld(),y.updateMatrixWorld()},setPointScale(Z){if(G)G.material.uniforms.scale.value=Z},setShadows(Z){y.castShadow=Z},setDetail({noise:Z,view:me,reflections:J,lite:ne},ie){wa.value=Z;let pe=n.fogDensity*[1,1.25,1.6,2][ie];if(s.fog.density=pe,p.material.uniforms)p.material.uniforms.dens.value=pe;Le=2.1/pe*(ie?Math.min(me,0.8):me),nt=ie?2.1/pe:1/0,_e=ie>1?-1/0:ie||ne?70:120,tt=[1,0.7,0.5,0.35][ie],s.environment=J?this.envTarget.texture:null,S.intensity=M*(J?1:1.3)},setLite(Z){ba(s,Z)},followCamera(Z){g.position.copy(Z),g.updateMatrixWorld();for(let me of Re)me.visible=me.geometry.boundingSphere.center.distanceTo(Z)-me.geometry.boundingSphere.radius<nt;for(let me of fe){let J=me.boundingSphere.center.distanceTo(Z)-me.boundingSphere.radius;if(me.visible=J<Math.min(Le,me.userData.far*tt),me.userData.lite)me.geometry=J>_e?me.userData.lite:me.userData.full}},update(Z,me,J){i.value=Z,g.material.uniforms.time.value=Z,p.material.uniforms.time.value=Z;for(let ne of a)ne(Z);te.forEach((ne,ie)=>{q[ie]+=((J.has(ie)?0:1)-q[ie])*Math.min(1,me*(J.has(ie)?30:6)),re.position.set(ne.x,ne.y+Math.sin(Z*2.6+ie)*0.18,ne.z),re.rotation.y=Z*2.2+ie*0.5,re.scale.setScalar(Math.max(0.0001,q[ie])),re.updateMatrix(),K.setMatrixAt(ie,re.matrix)}),K.instanceMatrix.needsUpdate=!0},environment(Z){let me=new fr(Z),J=new la;J.add(g);let ne=me.fromScene(J,0,0.1,2000);s.add(g),s.environment=ne.texture,s.environmentIntensity=0.4,me.dispose(),this.envTarget=ne,s.traverse((ie)=>{if(ie.material?.isMeshPhysicalMaterial||ie.material?.metalness>=0.3)Object.assign(ie.material,{envMap:ne.texture,envMapIntensity:0.4})})},dispose(){this.envTarget?.dispose(),s.traverse((Z)=>{Z.geometry?.dispose(),Z.userData.full?.dispose(),Z.userData.lite?.dispose();for(let me of[Z.material].flat())if(me)Sp(me);if(Z.isInstancedMesh||Z.isLight)Z.dispose?.()})}}}var su=new Map,Xp=(e,t)=>su.get(e)??su.set(e,t()).get(e),Pi=(e,t)=>Xp(`glow${e}${t}`,()=>fl(e,t)),ln=(e,t={})=>Xp(`std${e}${JSON.stringify(t)}`,()=>new ht({color:e,roughness:0.5,...t})),qp=null,Yp=(e)=>Object.assign(e,{envMap:qp,envMapIntensity:0.4});function Zp(e){qp=e;for(let t of su.values())if(t.isMeshStandardMaterial)Yp(t)}var OM=new ht({vertexColors:!0,roughness:0.5});function tu(e){let t=[];e.updateMatrixWorld(!0);let n=e.matrixWorld.clone().invert();return e.traverse((i)=>{if(!i.isMesh||i.material.transparent)return;let s=i.geometry.clone().applyMatrix4(new xt().multiplyMatrices(n,i.matrixWorld));if(s.index)s=s.toNonIndexed();for(let h of Object.keys(s.attributes))if(!["position","normal"].includes(h)&&!(h==="color"&&i.material.vertexColors))s.deleteAttribute(h);let{r,g:a,b:o}=i.material.color,l=s.attributes.color,c=new Float32Array(s.attributes.position.count*3);for(let h=0;h<c.length;h+=3)c.set([r*(l?.getX(h/3)??1),a*(l?.getY(h/3)??1),o*(l?.getZ(h/3)??1)],h);s.setAttribute("color",new Ut(c,3)),t.push(s)}),new it(Lt(t),OM)}function ru(e){let t=new Map;for(let n of[...e.children]){if(!n.isMesh||n.userData.wing)continue;n.updateMatrix();let i=n.geometry.clone().applyMatrix4(n.matrix);if(i.index)i=i.toNonIndexed();for(let s of Object.keys(i.attributes))if(s!=="position"&&s!=="normal"&&!(s==="color"&&n.material.vertexColors))i.deleteAttribute(s);t.set(n.material,[...t.get(n.material)??[],i]),e.remove(n)}for(let[n,i]of t)e.add(new it(Lt(i),n))}var Is=ln("#1b1e2b",{metalness:0.75,roughness:0.32}),au=ln("#c9d3e6",{metalness:1,roughness:0.16}),Qe=(e,t,n=0,i=0,s=0)=>{let r=new it(e,t);return r.position.set(n,i,s),r};function BM(){let e=new Vi;e.moveTo(0,2.1),e.bezierCurveTo(0.45,2,0.6,1.2,0.72,0.5),e.bezierCurveTo(0.85,-0.2,0.95,-0.7,0.8,-1.5),e.lineTo(-0.8,-1.5),e.bezierCurveTo(-0.95,-0.7,-0.85,-0.2,-0.72,0.5),e.bezierCurveTo(-0.6,1.2,-0.45,2,0,2.1);let t=new Xi(e,{depth:0.3,bevelEnabled:!0,bevelThickness:0.14,bevelSize:0.12,bevelSegments:4,curveSegments:14});t.rotateX(Math.PI/2).translate(0,0.62,0);let n=t.attributes.position;for(let i=0;i<n.count;i++){let s=n.getZ(i),r=n.getY(i);n.setY(i,0.32+(r-0.32)*(1.15-Math.max(0,s)*0.3)+Math.max(0,s)*0.02)}return t.computeVertexNormals(),t}var zM=BM(),HM=new wi(0.24,2.3,6,14).rotateX(Math.PI/2),GM=new je(0.75,0.08,0.36),kM=new qe(0.3,0.38,0.9,18).rotateX(Math.PI/2),WM=new on(0.29,0.065,8,24),VM=new ei(0.27,20).rotateY(Math.PI),Vp=new Zt(0.25,1,14,1,!0).rotateX(-Math.PI/2).translate(0,0,-0.5),XM=new At(0.52,20,12,0,Math.PI*2,0,Math.PI/2),qM=(()=>{let e=new Vi;return e.moveTo(0,0),e.lineTo(0.85,0),e.lineTo(0.15,0.8),e.lineTo(-0.22,0.85),e.closePath(),new Xi(e,{depth:0.05,bevelEnabled:!0,bevelSize:0.02,bevelThickness:0.02,bevelSegments:1}).rotateY(-Math.PI/2)})(),nu=new At(0.1,12,10);function iu(e,t,n,i,s=1,r="#ffffff"){for(let a of[-i,i]){let o=Qe(nu,ln(r,{roughness:0.15}),a,t,n);o.scale.setScalar(s);let l=Qe(nu,ln("#0c0a18",{roughness:0.05}),a*0.96,t,n+0.055*s);l.scale.setScalar(0.62*s);let c=Qe(nu,Pi("#ffffff",1.2),a*0.96+0.025,t+0.035*s,n+0.105*s);c.scale.setScalar(0.2*s),e.add(o,l,c)}}var YM=[function(t){let n=new It;n.add(Qe(new xr(0.62,0.4,0.42,3,0.1),au,0,0.1,0)),n.add(Qe(new xr(0.86,0.68,0.66,4,0.14),ln("#eef2ff",{roughness:0.3}),0,0.66,0)),n.add(Qe(new xr(0.68,0.48,0.1,3,0.05),ln("#070a16",{roughness:0.08}),0,0.66,0.32));let i=Pi(t,2.2);for(let s of[-0.17,0.17])n.add(Qe(new je(0.1,0.17,0.02),i,s,0.71,0.38));return n.add(Qe(new je(0.22,0.045,0.02),i,0,0.53,0.38)),n.add(Qe(new qe(0.02,0.02,0.35),Is,0.2,1.15,0),Qe(new At(0.075,12,8),i,0.2,1.35,0)),n},function(t){let n=new It,i=new fa([[0,-0.25],[0.12,-0.2],[0.42,0.15],[0.52,0.5],[0.42,0.85],[0.16,1.02],[0,1.04]].map(([h,d])=>new ae(h,d)),22),s=i.attributes.position,r=[],a=new de("#fdf3e3"),o=new de("#a64fb8"),l=new de;for(let h=0;h<s.count;h++)l.copy(a).lerp(o,In.smoothstep(s.getY(h),0.35,0.85)),r.push(l.r,l.g,l.b);i.setAttribute("color",new Be(r,3)),n.add(Qe(i,ln("#fff",{vertexColors:!0})));let c=new At(0.5,10,8).scale(0.26,1,0.08).translate(0,0.45,0);for(let h=0;h<5;h++){let d=Qe(c,ln(h%2?"#5cc46a":"#3e9d5b"),0,0.98,0);d.rotation.set(-0.35-h%2*0.25,0,(h-2)*0.42,"YXZ"),n.add(d)}return iu(n,0.58,0.44,0.17,1.25),n.add(Qe(new on(0.42,0.075,8,22).rotateX(Math.PI/2),ln(t),0,0.2,0)),n},function(t){let n=new It,i=new Pn({color:t,emissive:t,emissiveIntensity:0.45,roughness:0.15,transparent:!0,opacity:0.78,clearcoat:1});n.add(Qe(new At(0.5,24,14,0,6.3,0,1.75),i,0,0.6,0)),n.add(Qe(new At(0.2,14,10),Pi("#fff3c4",1.3),0,0.72,-0.08));for(let r=0;r<7;r++){let a=r/7*6.28;n.add(Qe(new wi(0.05,0.42,3,6),i,Math.sin(a)*0.32,0.28,Math.cos(a)*0.32))}iu(n,0.62,0.45,0.17,1.1);let s=new Pn({color:"#dff6ff",roughness:0.03,transparent:!0,opacity:0.16,clearcoat:1,depthWrite:!1});return n.add(Qe(new At(0.74,24,16),s,0,0.58,0)),n},function(t){let n=new It,i=ln("#f1dfc8",{roughness:1,flatShading:!0});n.add(Qe(new kt(0.42,2),ln("#c79f7a",{roughness:1,flatShading:!0}),0,0.12,0)),n.add(Qe(new kt(0.43,2),i,0,0.72,0));for(let r=0;r<9;r++){let a=r/9*6.28;n.add(Qe(new kt(0.17,0),i,Math.sin(a)*0.36,0.38,Math.cos(a)*0.34))}iu(n,0.75,0.34,0.2,1.6,"#2a1c33");let s=new At(0.5,14,8).scale(0.9,1.1,0.06);for(let r of[-1,1]){let a=Qe(s,ln(t,{roughness:0.6}),r*0.55,0.5,-0.32);a.rotation.set(0.2,r*0.5,-r*0.7),a.userData.wing=r;let o=Qe(new Zt(0.075,0.6,5).translate(0,0.3,0),ln("#8a5f49"),r*0.15,1.08,0.05);o.rotation.set(0.35,0,-r*0.5),n.add(a,o)}return n},function(t){let n=new It,i=ln("#6e7389",{roughness:0.9,flatShading:!0});n.add(Qe(new Bn(0.46),i,0,0.12,0));let s=Qe(new Bn(0.44),i,0,0.76,0.04);s.scale.set(1.15,0.9,1),n.add(s,Qe(new je(0.78,0.15,0.26),ln("#52566b",{flatShading:!0}),0,0.93,0.32));let r=Pi(t,2.6);for(let a of[-0.19,0.19])n.add(Qe(new je(0.17,0.09,0.05),r,a,0.79,0.45));n.add(Qe(new _s(0.14),r,0,0.22,0.43));for(let a of[-1,1])n.add(Qe(new Bn(0.23),i,a*0.55,0.28,0.1));return n}];function ZM(e,t){let n=document.createElement("canvas");n.width=512,n.height=96;let i=n.getContext("2d");i.font="800 50px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=12,i.strokeStyle="#0a0818dd",i.strokeText(e,256,48,480),i.fillStyle=t,i.fillText(e,256,48,480);let s=new hr(n);s.colorSpace=ar;let r=new Ro(new ua({map:s,transparent:!0,depthWrite:!1,fog:!1}));return r.scale.set(4.6,0.86,1),r.position.y=3.3,r}function $p(e){let t=new en(new gn(4,5.2).rotateX(-Math.PI/2).translate(0,0.04,0),$M,e);return t.frustumCulled=!1,t.count=0,t}var $M=new St({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"varying vec2 v; void main(){ v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor = vec4(0., 0., .02, .55 * smoothstep(1., .25, length(v))); }"}),JM=(e)=>new St({transparent:!0,depthWrite:!1,blending:an,uniforms:{c:{value:new de(e)},time:{value:0}},vertexShader:"varying vec3 n, e, p; void main(){ vec4 m = modelViewMatrix * vec4(position, 1.); p = position; n = normalize(normalMatrix * normal); e = normalize(-m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 n, e, p; uniform vec3 c; uniform float time;
    void main(){ float f = pow(1. - abs(dot(n, e)), 2.2); float b = smoothstep(.9, 1., sin(p.y * 7. - time * 6.)); gl_FragColor = vec4(c * (f * 1.6 + b * .22 + .05), 1.); }`});function KM(e,t,n){e.add(Qe(zM,t)),e.add(Qe(new je(0.22,0.03,2.5),ln("#f7f7ff",{roughness:0.3}),0,0.79,0.2));let i=Qe(new on(0.55,0.075,8,28).rotateX(Math.PI/2),Is,0,0.8,-0.35);e.add(i,Qe(XM,Is,0,0.55,-0.35));for(let s of[-1,1]){e.add(Qe(HM,t,s*1.18,0.3,0.05)),e.add(Qe(new je(0.06,0.05,2.2),n,s*1.41,0.3,0.05));for(let a of[0.6,-0.7])e.add(Qe(GM,Is,s*0.82,0.38,a));e.add(Qe(new At(0.1,10,8),Pi("#fff6d8",2.5),s*0.3,0.45,2));let r=Qe(qM,t,s*0.86+0.02,0.62,-1.35);r.rotation.z=-s*0.28,e.add(r)}for(let s of[-1,1])e.add(Qe(kM,Is,s*0.46,0.5,-1.6),Qe(WM,au,s*0.46,0.5,-2.06),Qe(VM,n,s*0.46,0.5,-2.05));ru(e)}function Jp(e,t,n="sled"){let i=n!=="sled",s=n==="tractor",r=new It;r.rotation.order="YXZ";let a=new It;a.rotation.order="YXZ",r.add(a);let o=Yp(new Pn({color:e.color,roughness:0.4,metalness:0.1,clearcoat:0.8,clearcoatRoughness:0.08})),l=Pi(e.color,1.7),c=[];if(i)c=(s?Ap:wp)(a,{paint:o,DARK:Is,CHROME:au,lit:l,std:ln,glow:Pi,mesh:Qe,bake:ru});else KM(a,o,l);let h=[],d=new Ft({color:new de(e.color).lerp(new de("#fff"),0.25).multiplyScalar(1.7),transparent:!0,opacity:0.75,blending:an,depthWrite:!1,side:_t});for(let b of[-1,1]){let w=i?Qe(Vp,d,b*0.3,s?0.7:0.4,s?-1.95:-2.28):Qe(Vp,d,b*0.46,0.5,-2.06);h.push(w),a.add(w)}let u=YM[e.pilot](e.color);ru(u),u.position.set(0,s?1.08:i?0.72:0.86,s?-0.55:i?-0.36:-0.35),u.scale.setScalar(i?0.8:1.05),a.add(u);for(let b of c){let w=tu(b.spin);b.spin.clear(),b.spin.add(w)}let g=c.map((b)=>b.steer),p=a.children.filter((b)=>!h.includes(b)&&!g.includes(b)),_=tu(a);for(let b of g)a.remove(b);let m=g.length?tu(a):_;if(g.length)a.add(...g);if(_.visible=m.visible=!1,a.add(_),m!==_)a.add(m);let f="near";a.traverse((b)=>b.castShadow=t&&!b.material?.transparent);let M=Qe(new At(2.35,32,20),JM(e.color),0,0.7,0);M.visible=!1,a.add(M);let S=new Et;S.rotation.order="YXZ";let y=ZM(e.name,e.color);return r.add(y),{root:r,body:a,pilot:u,wheels:c,car:i,flames:h,shield:M,under:S,label:y,key:ou(e),setDetail(b){if(b===f)return;f=b;for(let w of p)w.visible=b==="near";for(let w of g)w.visible=b!=="far";m.visible=b==="mid",_.visible=b==="far"||m===_&&b==="mid"},dispose(){r.traverse((b)=>{if(b.isMesh)b.geometry.dispose();if(b.isSprite)b.material.map.dispose(),b.material.dispose()}),r.removeFromParent()}}}var ou=(e)=>`${e.color}|${e.pilot}|${e.name}`,Kp=(e,t,n)=>{let i=new en(e,t,n);return i.frustumCulled=!1,i.count=0,i};function Qp(e){let t=Kp(Lt([[new kt(0.42,1).translate(0,0,0.3),1.7],[new Zt(0.72,4.4,8).rotateX(-Math.PI/2).translate(0,0,-2),1],[new kt(0.3,1).translate(0,0.62,0),1.7],[new kt(0.3,1).translate(0,-0.62,0),1.7]].map(([n,i])=>{let s=n.index?n.toNonIndexed():n;return s.setAttribute("color",new Ut(new Float32Array(s.attributes.position.count*3).fill(i),3))})),new Ft({vertexColors:!0}),e);return t.setColorAt(0,new de("#ffffff")),t}var jp=(e)=>Kp(new gn(7.4,7.4).rotateX(-Math.PI/2),new St({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 v; varying float n; void main() { v = uv * 2. - 1.; n = float(gl_InstanceID); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; varying float n;
    void main() {
      float a = atan(v.y, v.x), r = length(v) / (.84 + .09 * sin(a * 3. + n) + .06 * sin(a * 7. - n * 2.));
      if (r > 1.) discard;
      vec3 film = .5 + .5 * cos(6.283 * (r * 1.7 + .12 * sin(a * 2.) + vec3(0., .33, .67)));
      vec3 c = mix(vec3(.02, .015, .035), film * .5, smoothstep(.55, .85, r) * smoothstep(1., .9, r) * .75);
      c += smoothstep(.2, .0, length(v - vec2(-.25, .3))) * .45;
      gl_FragColor = vec4(c, .94 * smoothstep(1., .93, r));
      #include <colorspace_fragment>
    }`}),e);function em(){let e=new It;e.add(Qe(new At(0.62,18,12),Is,0,0.8,0));let t=new It;for(let n=0;n<3;n++){let i=Qe(new on(1.05,0.07,8,26,4.6),Pi(n===1?"#ffb020":"#ff3d6e",2.4));i.rotation.set(n*1.05,n*2.1,0),t.add(i)}return t.position.y=0.8,e.add(t,Qe(new At(0.3,12,8),Pi("#ff3d6e",2.4),0,1.25,0)),e.userData.ring=t,e}var bn=(e)=>document.getElementById(e),Ls=new URLSearchParams(location.search),wn=new Yh,cn=new kh,QM=["#cfe3ff","#5eead4","#ffb020","#ff4fd8"],sn=[{name:"sparsam",pixels:520000,samples:0,post:!1,shadows:!1,noise:2,view:0.6,reflections:!1,lite:!0},{name:"niedrig",pixels:925000,samples:0,post:!1,shadows:!1,noise:3,view:0.75,reflections:!1,lite:!0},{name:"mittel",pixels:1300000,samples:2,post:!0,shadows:!1,noise:4,view:1,reflections:!1,lite:!1},{name:"hoch",pixels:3200000,samples:4,post:!0,shadows:!0,noise:5,view:1,reflections:!0,lite:!1}],bl=["eco","low","mid","high"].indexOf(Ls.get("q")),ml=(()=>{try{let e=JSON.parse(sessionStorage.getItem("kartGrafik"));return sn[e?.quality]?e:null}catch{return null}})(),jM=/smart-?tv|smarttv|tizen|web0s|webos|hbbtv|bravia|aft[a-z]|android tv|googletv|crkey|vidaa|viera/i.test(navigator.userAgent),Wt=bl>=0?bl:ml?.quality??(jM?1:2),rm=bl<0,hu=0.45,Mn=bl<0&&ml?.share>=hu&&ml.share<=1?ml.share:1,Ps=!1,mt;try{mt=new Oh({canvas:bn("gl"),antialias:!sn[Wt].post,powerPreference:"high-performance"})}catch(e){throw bn("status").textContent="Dieser Browser unterstützt kein WebGL 2. Bitte einen anderen Browser oder Laptop am TV nutzen.",e}mt.debug.checkShaderErrors=Ls.has("debug");mt.toneMapping=ds;mt.shadowMap.enabled=!0;mt.shadowMap.type=us;class am extends Gn{constructor(){super();this.needsSwap=!1}render(e,t,n){pm(n)}}var Sn=null,mi=null;function fu(){let e=sn[Wt];if(Sn?.dispose(),mi?.dispose(),Sn=mi=null,e.post){Sn=new Hh(mt,new Yt(4,4,{type:jt,samples:e.samples})),mi=new Es(new ae(4,4),0.5,0.55,0.92);let t=mi.setSize.bind(mi);mi.setSize=(n,i)=>t(Math.ceil(n/2),Math.ceil(i/2)),Sn.addPass(new am),Sn.addPass(mi),Sn.addPass(new Gh)}if(gu(),yt)om();else lm(xu)}var pu=0,mu=()=>Math.min(3,pu+(nn.length>4?2:nn.length>2?sn[Wt].lite?2:1:nn.length>1&&sn[Wt].lite?1:0));function om(){let{lite:e}=sn[Wt];if(yt.setDetail(sn[Wt],mu()),yt.setLite(e),Dt.setLimit(e?1000:1/0),document.body.classList.toggle("lite",e),Al=!0,mi)mi.strength=yt.theme.bloom}var Ds=1;function gl(){if(Sn){gu();return}Ds=Math.sqrt(Mn),bn("gl").style.width=bn("gl").style.height=`${100/Ds}%`}function gu(){if(Ds=1,bn("gl").style.width=bn("gl").style.height="",mt.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(sn[Wt].pixels*(Sn?Mn:1)/(innerWidth*innerHeight)))),mt.setSize(innerWidth,innerHeight,!1),Sn?.setPixelRatio(mt.getPixelRatio()),Sn?.setSize(innerWidth,innerHeight),!Sn)gl()}addEventListener("resize",gu);var xu=0,tn=null,yt=null,Dt=null,Ia=null,Qi=null,br=null,Al=!1,Wn=new Map,Aa=new Map,El=new Map;function lm(e){xu=e,tn=el[e];for(let t of Wn.values())t.dispose();Wn.clear(),Aa.clear(),yt?.dispose(),yt=Wp(tn),yt.environment(mt),Zp(yt.envTarget.texture),Dt=new Vh(yt.scene),Ia=$p(16),Qi=Qp(24),br=jp(24),El.clear(),yt.scene.add(Ia,Qi,br),mt.toneMappingExposure=yt.theme.exposure,om(),wn.setTrack(tn),cn.mode=e%3,cn.farm=Boolean(yt.theme.tractor)}var tm="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",cm=(e)=>Array.from({length:e},()=>tm[Math.floor(Math.random()*tm.length)]).join(""),Tl=/^[A-Z0-9]{4}$/i.test(Ls.get("room")??"")?Ls.get("room").toUpperCase():cm(4),e1="tv-"+cm(10);Ls.set("room",Tl);history.replaceState(null,"",`?${Ls}`);var Ca=0.075,xl=0.02,Er=null,ii=[],Di=null,zt=null,uu=location.host,wr=[],hm=(e)=>{if(Er?.readyState===WebSocket.OPEN)Er.send(JSON.stringify(e))};function um(){let e=new URLSearchParams({room:Tl,pid:e1,watch:"1"});Er=new WebSocket(`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws/turbo-kartel?${e}`),Er.onopen=()=>{bn("status").textContent="",ii=[],Di=null},Er.onclose=()=>{bn("status").textContent="Verbindung verloren, verbinde neu…",setTimeout(um,1500)},Er.onmessage=(t)=>{let n=JSON.parse(t.data);if(n.type==="state")t1(n)}}function t1(e){let t=performance.now()/1000,n=e.tick/e.rate,i=t-n;if(Di===null||Math.abs(i-Di)>0.5)Di=i;else Di+=(i-Di)*(i<Di?0.1:0.01);xl=Math.max(xl*0.995,Math.min(0.15,i-Di));let s=1.2/e.rate+xl;if(Ca+=(s-Ca)*(s>Ca?0.06:0.01),e.phase==="countdown"&&e.count!==zt?.count&&e.count>0&&e.count<4)wn.center(String(e.count)),cn.event({t:"count",v:e.count});if(e.phase==="countdown"&&zt?.phase!=="countdown")vu=t+1.2,f1();if(e.phase==="playing"&&zt?.phase==="countdown")wn.center("LOS!"),cn.event({t:"count",v:0});if(e.track!==xu)lm(e.track),ii=[];e.t=n,e.byId=new Map(e.karts.map((r)=>[r.id,r]));for(let r of e.events)wr.push({...r,at:n});if(wr.length>200)wr.splice(0,100);if(ii.push(e),ii.length>40)ii.shift();zt=e,cn.intense=e.phase==="playing"||e.phase==="countdown",wn.panels(e,el,hm)}function dm(){let e=`${location.protocol}//${uu}/g/turbo-kartel/pad.html?room=${Tl}`;bn("room").textContent=Tl,bn("joinUrl").textContent=e;let t=window.qrcode(0,"M");t.addData(e),t.make(),bn("qr").innerHTML=t.createSvgTag({cellSize:4,margin:0,scalable:!0})}function fm(){if(!/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname))return;fetch("/api/info").then((e)=>e.json()).then((e)=>{if(e.advertisedHost&&e.advertisedHost!==uu)uu=e.advertisedHost,dm()}).catch(()=>{})}dm();fm();setInterval(fm,15000);function n1(e){let t=ii.length-1;while(t>0&&ii[t].t>e)t--;if(t>0&&t===ii.length-1)t--;let n=ii[t],i=ii[t+1]??n,s=i===n?0:Math.max(0,Math.min(3,(e-n.t)/(i.t-n.t))),r=new Map,a=i.t-n.t||0.03333333333333333;for(let o of i.shots??[]){let l=n.shots?.find((h)=>h.id===o.id),c=1-s;r.set(o.id,l?{...o,x:o.x+(l.x-o.x)*c,y:o.y+(l.y-o.y)*c,z:o.z+(l.z-o.z)*c}:{...o,x:o.x-Math.sin(o.h)*qh*a*c,z:o.z-Math.cos(o.h)*qh*a*c})}if(Dt&&i1()){for(let[o,l]of El)if(!r.has(o))Dt.burst(l,l.c??"#ffd166",22,11,{life:0.45,size:0.4})}return El=r,i.karts.map((o)=>{let l=n.byId.get(o.id);if(!l||Math.hypot(l.x-o.x,l.z-o.z)>9)return o;let c=(d)=>l[d]+(o[d]-l[d])*s,h=o.s-l.s;if(Math.abs(h)>tn.length/2)h-=Math.sign(h)*tn.length;return{...o,x:c("x"),y:c("y"),z:c("z"),v:c("v"),spin:c("spin"),steer:c("steer"),s:l.s+h*s,h:l.h+Zi(o.h-l.h)*s}})}var i1=()=>zt?.phase==="playing",ni=new Et,s1=new de;ni.rotation.order="YXZ";function r1(e,t){let n=0;for(let i of El.values()){if(n>=24)break;if(ni.position.set(i.x,i.y,i.z),ni.rotation.set(0,i.h,e*14),ni.scale.setScalar(1),ni.updateMatrix(),Qi.setMatrixAt(n,ni.matrix),Qi.setColorAt(n++,s1.set(i.c??"#ffd166").lerp(a1,0.12)),Math.random()<t*60)Dt.emit(i.x,i.y,i.z,0,0.6,0,i.c??"#ffd166",0.4,0.9)}if(Qi.count=n,Qi.visible=n>0,n)Qi.instanceMatrix.needsUpdate=Qi.instanceColor.needsUpdate=!0;n=0;for(let i of zt.traps){if(i.s===void 0||n>=24)continue;let s=vt(tn,i.s);ni.position.set(i.x,i.y+0.07,i.z),ni.rotation.set(-Math.atan(s.slope),s.h,-Math.atan(s.bank)),ni.scale.setScalar(1),ni.updateMatrix(),br.setMatrixAt(n++,ni.matrix)}if(br.count=n,br.visible=n>0,n)br.instanceMatrix.needsUpdate=!0}var a1=new de("#ffffff"),_u=(e,t,n)=>new L(e,t,n),Ni=(e,t,n,i)=>e+(t-e)*(1-Math.exp(-n*i));function o1(e,t,n,i,s){let r=Wn.get(e.id);if(r&&r.key!==ou(e))r.dispose(),r=null;if(!r){if(r=Jp(e,!0,yt.theme.tractor?"tractor":yt.theme.country?"car":"sled"),Object.assign(r,{lean:0,yaw:0,pitch:0,roll:0,flame:0.3,trickAt:-9,phase:Math.random()*6}),sn[Wt].lite)ba(r.root,!0);yt.scene.add(r.root),Al=!0,Wn.set(e.id,r)}if(zt.phase==="lobby"){let f=vt(tn,5+t%2*1.5,(t-(n-1)/2)*Math.min(3.6,17/n));Object.assign(e,{x:f.x,y:f.y,z:f.z,h:f.h,s:5,v:0})}r.k=e;let a=vt(tn,e.s),o=e.y-(a.y+0),l=Zi(e.h-a.h);r.pitch=Ni(r.pitch,e.air?Math.max(-0.35,Math.min(0.35,-(e.y-(r.lastY??e.y))/Math.max(s,0.001)*0.018)):-Math.atan(a.slope)*Math.cos(l),10,s),r.roll=Ni(r.roll,e.air?0:-Math.atan(a.bank)*Math.cos(l),10,s),r.lastY=e.y,r.lean=Ni(r.lean,r.car?-e.steer*0.045-e.drift*0.06:e.steer*0.16+e.drift*0.2,9,s);for(let f of r.wheels)if(f.spin.rotation.x+=e.v/(f.r??0.4)*s,f.front)f.steer.rotation.y=-e.steer*0.4+e.drift*0.45;r.yaw=Ni(r.yaw,-e.drift*0.48-e.steer*0.1,8,s),r.root.position.set(e.x,e.y+(r.car?0.02:0.32+Math.sin(i*3.1+r.phase)*0.06),e.z),r.root.rotation.set(r.pitch,e.h,r.roll);let c=Math.min(1,(i-r.trickAt)/0.6);r.body.rotation.set(0,r.yaw+(e.spin>0?(1-e.spin/1.1)*Math.PI*4:0),r.lean+(c<1?c*Math.PI*2:0)),r.pilot.rotation.set(Math.sin(i*9+r.phase)*0.025,-e.steer*0.35,e.steer*0.12);for(let f of r.pilot.children)if(f.userData.wing)f.rotation.y=f.userData.wing*(0.5+Math.sin(i*22)*0.35);r.blink=e.safe&&e.spin<=0&&Math.sin(i*38)>0.4,r.flame=Ni(r.flame,e.boost>0?r.car?1.7:2.6:r.car?0.001:0.35+Math.abs(e.v)/45,12,s);for(let f of r.flames)f.scale.set(...r.car?[0.45,0.45]:e.boost>0?[1.35,1.35]:[1,1],r.flame*(0.85+Math.random()*0.3));let h=r.flame>0.02;for(let f of r.flames)f.visible=h;r.shield.visible=e.shield>0&&(e.shield>1.2||Math.sin(i*26)>-0.2),r.shield.material.uniforms.time.value=i;let d=!e.fall&&!(e.air&&tn.gaps.some(([f,M])=>e.s>f&&e.s<M)),u=[-Math.cos(a.h),Math.sin(a.h)],g=(e.x-a.x)*u[0]+(e.z-a.z)*u[1];e.d=g,r.under.position.set(e.x,a.y+a.bank*g+0.06,e.z),r.under.rotation.set(-Math.atan(a.slope),e.h,-Math.atan(a.bank)),r.under.scale.setScalar(d?Math.max(0.35,1-Math.max(0,o)*0.12):0),r.under.updateMatrix(),Ia.setMatrixAt(t,r.under.matrix);let p=[Math.sin(e.h+r.yaw),Math.cos(e.h+r.yaw)],_=[-p[1],p[0]],m=(f,M,S)=>_u(e.x-p[0]*f+_[0]*M,e.y+S,e.z-p[1]*f+_[1]*M);r.emit=(r.emit??0)+s*60;while(r.emit>=1){r.emit--;let f=e.v*0.45,M=()=>Math.random()-0.5;if(e.boost>0)for(let S of[-0.46,0.46]){let y=m(2.4,S,0.8);Dt.emit(y.x,y.y,y.z,p[0]*f+M()*3,M()*2,p[1]*f+M()*3,Math.random()<0.5?"#ffb35c":e.color,0.35,0.8)}if(e.drift&&!e.air){let S=m(1.2,e.drift*1.2,0.3),y=QM[e.lvl];for(let b=0;b<1+e.lvl;b++)Dt.emit(S.x,S.y,S.z,p[0]*f*0.6-_[0]*e.drift*5+M()*5,2+Math.random()*4.5,p[1]*f*0.6-_[1]*e.drift*5+M()*5,y,0.4,0.3+e.lvl*0.1,14)}if(r.car&&!e.air&&e.v>12&&Math.random()<(Math.abs(e.d??0)>tn.halfWidth?0.9:0.12)){let S=m(1.6,M()*1.8,0.2);Dt.emit(S.x,S.y,S.z,p[0]*f*0.7+M()*5,2+Math.random()*3,p[1]*f*0.7+M()*5,yt.theme.dust[Math.random()<0.5?0:1],0.8,0.22,6)}if(e.spin>0&&Math.random()<0.5){let S=m(0,M()*2,1.8);Dt.emit(S.x,S.y,S.z,M()*4,3,M()*4,"#ffd166",0.5,0.4)}}return Dt.trail(e.id,r.car?[m(2.2,-0.74,0.66),m(2.2,0.74,0.66)]:[m(1.5,-1.3,0.62),m(1.5,1.3,0.62)],r.car?"#ff2436":e.color,e.boost>0?1.7:r.car?0:e.v>25?0.55:0),r}function l1(e,t){let n=Wn.get(e.id);if(!n?.k)return;let i=n.root.position,s=nn.findIndex((r)=>r.mode==="chase"&&r.id===e.id);switch(e.t){case"spark":Dt.burst(i,"#ffd34d",12,7,{life:0.5,size:0.4});break;case"boost":if(s>=0)nn[s].kick=1;break;case"hit":Dt.burst(i,"#ff5c7a",40,13),Dt.burst(i,"#ffd166",25,9);break;case"block":Dt.shockwave(i,n.k.color,4),Dt.burst(i,n.k.color,25,10);break;case"shot":Dt.burst(_u(i.x+Math.sin(n.k.h)*2.4,i.y,i.z+Math.cos(n.k.h)*2.4),"#ffe2a8",12,7,{life:0.25,size:0.45});break;case"wave":Dt.shockwave(i,"#a78bfa"),Dt.shockwave(i,n.k.color,15);break;case"land":Dt.burst(i,"#dfe8ff",16,7,{up:0.15,size:0.6,gravity:3});break;case"bump":Dt.burst(i,"#ffe2a8",10,8,{life:0.35,size:0.25});break;case"trick":n.trickAt=t;break;case"finish":for(let r of["#ffd166","#ff7a3d","#5eead4","#f0359c"])Dt.burst(i,r,45,17,{life:1.6,up:1});break}if(s<0)return;if(cn.event(e),e.t==="hit"||e.t==="bump"||e.t==="land")nn[s].shake=Math.max(nn[s].shake,e.t==="hit"?1:0.35);if(e.t==="lap")wn.note(s,e.v===zt.laps?"Letzte Runde!":`Runde ${e.v}`);if(e.t==="finish")wn.note(s,`${n.k.place}. Platz!`);if(e.t==="hit")wn.note(s,e.v==="oel"?"Ausgerutscht!":"Erwischt!","#ff5c7a");if(e.t==="block")wn.note(s,"Abgewehrt!","#8ff7cf");if(e.t==="trick")wn.note(s,"Trick!","#5eead4");if(e.t==="item")wn.note(s,vp[e.v],"#ffffff")}var nn=[],ji=1,Tr=1,c1=(e,t)=>({mode:e,id:t,cam:new En(68,1,0.3,2200),yaw:null,shake:0,kick:0,y:0,roll:0,slope:0});function h1(e){let t,n=e.filter((s)=>!s.bot);if(zt.phase==="lobby")t=[["orbit","lobby"]];else if(zt.phase==="finished")t=[["winner",e.find((s)=>s.place===1)?.id]];else{t=n.map((s)=>["chase",s.id]),[ji,Tr]=Mp(t.length);for(let s=1;t.length<ji*Tr;s++)t.push(["board",`B${s}`])}if(t.length===1)ji=Tr=1;let i=nn.length;if(nn=t.map(([s,r])=>nn.find((a)=>a.mode===s&&a.id===r)??c1(s,r)),wn.layout(nn,ji,Tr),nn.length!==i)pu=0;yt.setDetail(sn[Wt],mu()),yt.setShadows(sn[Wt].shadows&&nn.length<=2)}function u1(e,t,n,i){let s=e.cam;s.aspect=i;let r=zt.karts.filter((a)=>!a.bot).length;if(e.mode==="orbit"){if(r){let a=vt(tn,5),o=a.h+Math.sin(t*0.22)*0.75,l=Math.min(22,11+r*2.2);s.position.set(a.x+Math.sin(o)*l,a.y+3.6,a.z+Math.cos(o)*l),s.lookAt(a.x,a.y+1.6,a.z),s.setViewOffset(100,100,-14,-4,100,100)}else{let a=vt(tn,t*26,Math.sin(t*0.3)*12),o=vt(tn,t*26+45);s.position.set(a.x,a.y+11+Math.sin(t*0.4)*4,a.z),s.lookAt(o.x,o.y+1,o.z),s.clearViewOffset()}s.fov=58}else{let a=Wn.get(e.id)?.k;if(!a)return;if(e.shown=a,e.mode==="winner"){let o=a.h+Math.PI+Math.sin(t*0.3)*1.2+Math.PI*0.8;s.position.set(a.x+Math.sin(o)*9,a.y+3.2,a.z+Math.cos(o)*9),s.lookAt(a.x,a.y+1.4,a.z),s.setViewOffset(100,100,-18,0,100,100),s.fov=55}else{if(e.yaw===null||Math.hypot(s.position.x-a.x,s.position.z-a.z)>30)e.yaw=a.h,e.y=a.y,e.slope=vt(tn,a.s).slope;let o=Zi(vt(tn,a.s+9).h-a.h),l=Math.abs(o)<1.2?o*0.45:0;e.yaw+=Zi(a.h+l-a.drift*0.16-e.yaw)*(1-Math.exp(-5*n)),e.y=a.fall?e.y:Ni(e.y,a.y,12,n);let c=[Math.sin(e.yaw),Math.cos(e.yaw)];e.kick=Math.max(0,e.kick-n*1.2),e.shake=Math.max(0,e.shake-n*2.2);let h=e.shake*e.shake*0.3,d=6.6+Math.abs(a.v)*0.025+e.kick*1.1,u=e.slope=Ni(e.slope,vt(tn,a.s).slope,6,n);s.position.set(a.x-c[0]*d+Math.sin(t*47)*0.5*h,e.y+3.35-u*d*0.6+Math.sin(t*61)*0.5*h,a.z-c[1]*d),s.lookAt(a.x+c[0]*7,e.y+1.3+u*6,a.z+c[1]*7),e.roll=Ni(e.roll,-a.steer*0.012-a.drift*0.03,4,n),s.rotateZ(e.roll);let g=i<1.1?80:i>2.2?56:66;e.fov=Ni(e.fov??g,g+(a.boost>0?14:0)+Math.max(0,a.v-30)*0.3,6,n),s.fov=e.fov}}s.updateProjectionMatrix()}function pm(e){let t=e?e.height:mt.domElement.height,n=Math.floor((e?e.width:mt.domElement.width)*Ds),i=Math.floor(t*Ds),s=mt.getPixelRatio();mt.setRenderTarget(e),mt.autoClear=!0,yt.settle();let r=nn.length>2,a=r||sn[Wt].lite?28:45,o=r?45:75;if(nn.forEach((l,c)=>{if(l.mode==="board")return;let h=Math.floor(n/ji),d=Math.floor(i/Tr),u=c%ji*h,g=t-(Math.floor(c/ji)+1)*d;if(e)e.viewport.set(u,g,h,d),e.scissor.set(u,g,h,d),e.scissorTest=!0,mt.setRenderTarget(e);else mt.setViewport(u/s,g/s,h/s,d/s),mt.setScissor(u/s,g/s,h/s,d/s),mt.setScissorTest(!0);let p=l.mode==="chase";for(let[f,M]of Wn){let S=M.root.position.distanceTo(l.cam.position);M.root.visible=!M.blink&&(!p||f===l.id||S>5.4),M.setDetail(S>a?"far":r?"mid":"near"),M.label.visible=p?f!==l.id&&M.k&&Math.hypot(M.k.x-l.cam.position.x,M.k.z-l.cam.position.z)<o:zt.phase==="lobby"}let _=l.mode==="orbit"||!l.shown?vt(tn,5):l.shown;yt.focusSun(_u(_.x+Math.sin(_.h)*14,_.y,_.z+Math.cos(_.h)*14)),yt.followCamera(l.cam.position);let m=d/(2*Math.tan(l.cam.fov*Math.PI/360));Dt.points.material.uniforms.scale.value=m,yt.setPointScale(m),mt.render(yt.scene,l.cam)}),e)e.viewport.set(0,0,n,i),e.scissor.set(0,0,n,i),e.scissorTest=!1;else mt.setScissorTest(!1)}var nm=performance.now()/1000,vu=0,im=0,sm=0,lu=new Map;function mm(e=performance.now()){requestAnimationFrame(mm);let t=e/1000,n=t-nm,i=Math.min(0.1,n),s=zt?.phase==="playing"||zt?.phase==="countdown";if((!s||Ps)&&n<0.027)return;nm=t;let r=performance.now();if(!zt||!ii.length||!yt)return;let a=t-Di-Ca,o=n1(a);for(let[p,_]of Wn)if(!zt.byId.has(p))_.dispose(),Wn.delete(p),Dt.dropTrail(p),cn.stopEngine(p);h1(o),o.forEach((p,_)=>o1(p,_,o.length,t,i)),Ia.count=o.length,Ia.instanceMatrix.needsUpdate=!0;while(wr.length&&wr[0].at<=a)l1(wr.shift(),t);for(let p of o){let _=Wn.get(p.id),m=p.hook&&Wn.get(p.hook);if(m)Dt.beam(p.id,_.root.position.clone().setY(_.root.position.y+0.6),m.root.position.clone().setY(m.root.position.y+0.6),t)}let l=new Set(zt.traps.map((p)=>p.id));r1(t,i);for(let p of zt.traps)if(p.s===void 0&&!Aa.has(p.id)){let _=em();if(_.position.set(p.x,p.y,p.z),sn[Wt].lite)ba(_,!0);yt.scene.add(_),Aa.set(p.id,_)}for(let[p,_]of Aa){if(l.has(p)){_.userData.ring.rotation.set(t*1.7,t*2.3,0);continue}Dt.burst(_.position,"#ff3d6e",30,11),yt.scene.remove(_),Aa.delete(p)}yt.update(t,i,new Set(zt.taken)),Dt.update(i,t);let{lite:c}=sn[Wt],h=t-im>(c?0.15:0.09),d=s&&t-sm>(c?0.12:0.06);if(h)im=t;if(d)sm=t;let u=innerWidth/ji/(innerHeight/Tr),g=o.filter((p)=>!p.bot);if(nn.forEach((p,_)=>{if(p.mode==="board")return;if(u1(p,t,i,u),p.mode==="orbit"||p.mode==="winner")return;let m=p.shown;if(!m)return;let f=p.mode==="chase"&&m.v>6&&!m.spin&&Math.cos(m.h-vt(tn,m.s).h)<-0.3;if(lu.set(p.id,f?(lu.get(p.id)??0)+i:0),h)wn.update(_,m,zt,lu.get(p.id)>0.8)}),h)for(let p of g)cn.engine(p.id,Math.abs(p.v),{boost:p.boost>0,air:p.air,kind:yt.theme.tractor?"tractor":yt.theme.country?"car":"sled",active:s&&p.fin===null,count:g.length});if(d)wn.map(o);if(h)wn.board(o);if(Al&&!(s&&zt.phase==="playing"))d1();if(Sn)Sn.render(i);else pm(null);if(Pa+=(performance.now()-r)/1000,s&&!document.hidden&&t>vu)p1(n,t);else Pa=0}function d1(){Al=!1;let e=[],t=[],n=nn[0].cam,i=mt.shadowMap.autoUpdate;yt.scene.traverse((s)=>{if(e.push([s,s.visible,s.frustumCulled]),s.visible=!0,s.frustumCulled=!1,s.userData.lite)t.push(s)}),mt.shadowMap.autoUpdate=!1,yt.settle(),mt.setRenderTarget(Sn?Sn.renderTarget1:null),mt.setViewport(0,0,2,2),mt.setScissor(0,0,2,2),mt.setScissorTest(!0),mt.render(yt.scene,n);for(let s of t)s.geometry=s.geometry===s.userData.lite?s.userData.full:s.userData.lite;mt.render(yt.scene,n),mt.setScissorTest(!1),mt.setViewport(0,0,innerWidth,innerHeight),mt.shadowMap.autoUpdate=i;for(let[s,r,a]of e)s.visible=r,s.frustumCulled=a}var Ra=[],_l=0,Pa=0,wl=0,yu=0,vl=0,yl=0,Li=null,Ml=1,cu=99;function f1(){Ra=[],_l=Pa=vl=yl=0,Li=null,Ml=1,Ps=!1}function p1(e,t){if(Ra.push(e),_l+=e,_l<1)return;let n=Ra.length,i=Ra.sort((a,o)=>a-o).slice(0,Math.max(1,Math.ceil(n*0.9))),s=i.reduce((a,o)=>a+o,0)/i.length,r=Pa/n;if(wl=Math.round(1/s),yu=Math.round(r*1000),Ra=[],_l=Pa=0,cu++,!rm||Ps)return;if(s<0.022222222222222223){if(vl=0,Li=null,++yl>=8&&Mn<Ml-0.01)Mn=Math.min(Ml,Mn*1.15),yl=0,cu=0,gl(),du();return}if(yl=0,++vl<2)return;if(vl=0,cu<5)Ml=Mn/1.15;if(r>0.02||Li&&s>Li.mean*0.93){if(Li)Mn=Li.share;if(Li=null,mu()<3)pu++;else Ps=!0;gl()}else if(Mn>hu)Li={mean:s,share:Mn},Mn=Math.max(hu,Mn*Math.max(0.6,Math.min(0.88,0.019230769230769232/s))),gl();else if(Wt>0&&(zt.phase==="countdown"||s>0.03571428571428571))Wt--,Mn=Wt?1:0.8,Li=null,vu=t+1,fu();else Ps=!0;du()}var du=()=>{try{sessionStorage.setItem("kartGrafik",JSON.stringify({quality:Wt,share:Mn}))}catch{}};setInterval(()=>{let e=Math.floor(mt.domElement.width*Ds),t=Math.floor(mt.domElement.height*Ds),n=`Grafik (Q): ${sn[Wt].name} · ${e}×${t}${wl?` · ${wl} Bilder/s · Skript ${yu} ms`:""}`,i=document.querySelector('[data-act="quality"]');if(i.textContent!==n)i.textContent=n;let s=document.querySelector('[data-act="sound"]'),r=!cn.running?"Ton an (OK oder M)":cn.muted?"Ton an (M)":"Ton aus (M)";if(s.textContent!==r)s.textContent=r},1000);var Sl={sound(){if(!cn.running)cn.start();else cn.toggle()},quality(){rm=!1,Mn=1,Ps=!1,Wt=(Wt+sn.length-1)%sn.length,du(),fu(),bn("status").textContent=`Grafik: ${sn[Wt].name}`,setTimeout(()=>bn("status").textContent="",1500)},full(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()}};for(let e of document.querySelectorAll("[data-act]"))e.onclick=()=>Sl[e.dataset.act]();cn.start();addEventListener("keydown",(e)=>{let t=e.key.toLowerCase();if(t!=="m"&&!cn.running)cn.start();if(t==="m")Sl.sound();if(t==="q")Sl.quality();if(t==="f")Sl.full()});bn("start").onclick=bn("next").onclick=()=>{cn.start(),hm({type:"start_round"})};fu();um();mm();if(Ls.has("debug"))window.__kart={sleds:Wn,renderer:mt,get scene(){return yt.scene},get bloom(){return mi},get state(){return zt},get views(){return nn},get tempo(){return{quality:Wt,share:Mn,halfRate:Ps,rate:wl,busy:yu,delay:Ca,jitter:xl}}};
